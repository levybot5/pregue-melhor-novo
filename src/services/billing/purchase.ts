import "server-only";
import { headers } from "next/headers";
import { getSupabaseAdminClient } from "@/services/database/admin-client";
import { getCurrentUser } from "@/services/auth";
import { getOrCreateDeviceId } from "./device";
import {
  createAsaasCustomer,
  createPixPayment,
  getPixQrCode,
  createHostedCheckout as createAsaasHostedCheckout,
} from "./providers/asaas";
import { recordSubscriptionEvent, type SubscriptionStatusValue } from "./subscription-events";
import { grantKitAccess } from "./kit";
import { grantEbookAccess } from "./ebook";
import { grantReferralRewardIfEligible } from "./referral";
import { resolvePartner, planPriceFor, partnerCommissionFor } from "./partners";
import {
  PLANS,
  KIT_PRICE,
  KIT_LABEL,
  EBOOK_PRICE,
  EBOOK_LABEL,
  PRO_PRICE,
  isPlanId,
  type PlanId,
} from "./pricing";

// Ponto único que a UI chama para iniciar um pagamento ou reivindicar
// uma compra já paga. Nada fora de src/services/billing deve importar
// diretamente de ./providers/asaas — nem a UI, nem as Server Actions
// das páginas de checkout.

export type PaymentMethod = "pix" | "credit_card";

export type PendingPurchaseRow = {
  id: string;
  device_id: string;
  // null = checkout hospedado ainda sem pagamento confirmado (só
  // sabemos Pix ou Cartão quando o webhook conta, ver
  // createHostedCheckout/asaas-webhook-sync.ts).
  payment_method: PaymentMethod | null;
  provider_customer_id: string | null;
  provider_payment_id: string | null;
  provider_subscription_id: string | null;
  provider_checkout_id: string | null;
  amount: number;
  status: "pending" | "paid" | "expired" | "cancelled";
  plan_id: PlanId | null;
  duration_days: number | null;
  includes_kit: boolean;
  // includes_ebook: comprado junto (order bump, com ou sem plano).
  // is_ebook_only: compra avulsa dentro da Academia, sem plano nenhum
  // — activateSubscriptionFromPurchase nunca deve tocar em
  // subscriptions pra essas (ver comentário lá).
  includes_ebook: boolean;
  is_ebook_only: boolean;
  paid_at: string | null;
  access_expires_at: string | null;
  claimed_by_user_id: string | null;
  claimed_at: string | null;
  created_at: string;
  fbc: string | null;
  fbp: string | null;
  // Capturados na hora da compra (navegador de quem está comprando) —
  // o webhook (Asaas chamando a gente) não tem acesso a isso, então
  // precisam vir gravados de antes pra Conversions API usar depois
  // (ver services/marketing/meta-capi.ts e o achado de qualidade de
  // correspondência 4.6/10 no Gerenciador de Eventos da Meta).
  client_ip: string | null;
  client_user_agent: string | null;
  // Parceiro de quem foi a venda (ver partners.ts) — nulos fora dele.
  partner_code?: string | null;
  partner_commission?: number | null;
  partner_split?: boolean;
};

// x-forwarded-for pode vir "ip1, ip2, ip3" (proxies encadeados) — o
// primeiro é sempre o cliente real. Nunca lança: telemetria não pode
// derrubar uma compra.
async function getRequestMeta(): Promise<{ ip: string | null; userAgent: string | null }> {
  try {
    const store = await headers();
    const forwardedFor = store.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : null;
    const userAgent = store.get("user-agent");
    return { ip: ip || null, userAgent: userAgent || null };
  } catch {
    return { ip: null, userAgent: null };
  }
}

async function insertPendingPurchase(
  paymentMethod: PaymentMethod | null,
  deviceId: string,
  claimedByUserId: string | null,
  options?: {
    amount?: number;
    planId?: PlanId;
    durationDays?: number;
    includesKit?: boolean;
    includesEbook?: boolean;
    isEbookOnly?: boolean;
    fbc?: string;
    fbp?: string;
    partnerCode?: string;
    partnerCommission?: number;
  },
): Promise<PendingPurchaseRow> {
  const { ip, userAgent } = await getRequestMeta();
  const admin = getSupabaseAdminClient();
  const { data, error } = await admin
    .from("pending_purchases")
    .insert({
      device_id: deviceId,
      payment_method: paymentMethod,
      amount: options?.amount ?? PRO_PRICE,
      plan_id: options?.planId ?? null,
      duration_days: options?.durationDays ?? null,
      includes_kit: options?.includesKit ?? false,
      includes_ebook: options?.includesEbook ?? false,
      is_ebook_only: options?.isEbookOnly ?? false,
      claimed_by_user_id: claimedByUserId,
      fbc: options?.fbc ?? null,
      fbp: options?.fbp ?? null,
      client_ip: ip,
      client_user_agent: userAgent,
      // Só entram quando há parceiro: assim, mesmo antes da migration de
      // parceiros rodar, nenhuma compra normal depende das colunas novas.
      ...(options?.partnerCode
        ? {
            partner_code: options.partnerCode,
            partner_commission: options.partnerCommission ?? 0,
          }
        : {}),
    })
    .select()
    .single();

  if (error) throw error;
  return data as PendingPurchaseRow;
}

export type PixPurchaseInput = {
  name: string;
  cpfCnpj: string;
  email?: string;
  planId: PlanId;
  includeKit: boolean;
  includeEbook?: boolean;
  // Cookies do Facebook Pixel (_fbc/_fbp), lidos no navegador na hora
  // do checkout — ver PagarForm.tsx. Guardados na compra pra o webhook
  // conseguir mandar pra Conversions API depois, quando o PIX
  // confirmar (a pessoa já pode ter saído do site nesse momento).
  fbc?: string;
  fbp?: string;
};

export type PixPurchaseResult = {
  purchaseId: string;
  qrCodeBase64: string;
  copyPaste: string;
  expirationDate: string;
};

// O formulário (PagarForm.tsx) já valida nome/CPF antes de chamar a
// action, mas Server Actions são endpoints públicos — quem chamar
// createPixPurchaseAction() diretamente (sem passar pelo form) pula
// essa validação do cliente. Revalida aqui, no servidor, antes de
// gastar uma chamada à API da Asaas com dado inválido.
export class InvalidPixPurchaseInputError extends Error {}

const PIX_NAME_MAX_LENGTH = 100;

function validatePixPurchaseInput(input: { name: string; cpfCnpj: string }): void {
  const name = input.name.trim();
  if (name.length < 3) {
    throw new InvalidPixPurchaseInputError("Digite seu nome completo.");
  }
  if (name.length > PIX_NAME_MAX_LENGTH) {
    throw new InvalidPixPurchaseInputError(`Use um nome com até ${PIX_NAME_MAX_LENGTH} caracteres.`);
  }

  const digits = input.cpfCnpj.replace(/\D/g, "");
  if (digits.length !== 11 && digits.length !== 14) {
    throw new InvalidPixPurchaseInputError("Digite um CPF ou CNPJ válido.");
  }
}

// Cobrança PIX DIRETA (nunca Pix Automático — item 21 do pedido): só
// pede nome + CPF (exigência mínima da Asaas para criar um cliente),
// sem endereço nem celular — o QR code e o copia-e-cola aparecem na
// nossa própria tela. Se o visitante já estiver logado, a compra já
// nasce vinculada à conta (item 14: não pede cadastro de novo depois).
export async function createPixPurchase(input: PixPurchaseInput): Promise<PixPurchaseResult> {
  validatePixPurchaseInput(input);
  if (!isPlanId(input.planId)) {
    throw new InvalidPixPurchaseInputError("Plano inválido.");
  }

  const plan = PLANS[input.planId];
  const deviceId = await getOrCreateDeviceId();
  const user = await getCurrentUser();

  // Preço e comissão de parceiro são sempre decididos aqui no servidor
  // (conta atrelada ou cookie do link) — nunca vêm do navegador.
  const partner = await resolvePartner(user?.id ?? null);
  const planPrice = planPriceFor(plan.id, partner);
  const commission = partnerCommissionFor(plan.id, partner);

  const extras =
    (input.includeKit ? KIT_PRICE : 0) + (input.includeEbook ? EBOOK_PRICE : 0);
  const amount = Math.round((planPrice + extras) * 100) / 100;
  const extraLabels = [
    input.includeKit ? KIT_LABEL : null,
    input.includeEbook ? EBOOK_LABEL : null,
  ].filter(Boolean);
  const description =
    extraLabels.length > 0
      ? `Pregue Melhor Pro ${plan.label} + ${extraLabels.join(" + ")} — ${plan.days} dias de acesso`
      : `Pregue Melhor Pro ${plan.label} — ${plan.days} dias de acesso`;

  const purchase = await insertPendingPurchase("pix", deviceId, user?.id ?? null, {
    amount,
    planId: plan.id,
    durationDays: plan.days,
    includesKit: input.includeKit,
    includesEbook: input.includeEbook,
    fbc: input.fbc,
    fbp: input.fbp,
    ...(partner && commission > 0
      ? { partnerCode: partner.code, partnerCommission: commission }
      : {}),
  });

  const customer = await createAsaasCustomer({
    name: input.name,
    cpfCnpj: input.cpfCnpj,
    email: input.email,
    externalReference: purchase.id,
  });

  // Com a conta Asaas do parceiro configurada, a comissão é repassada
  // sozinha na hora do pagamento (split). Se o Asaas recusar o split (ex.:
  // wallet ainda não aprovada), a venda NÃO pode travar: cobra sem split e
  // a comissão fica marcada como "a pagar manualmente".
  const wantsSplit = Boolean(partner?.walletId && commission > 0);
  let payment;
  let splitApplied = false;
  if (wantsSplit) {
    try {
      payment = await createPixPayment({
        customerId: customer.id,
        value: amount,
        externalReference: purchase.id,
        description,
        split: [{ walletId: partner!.walletId!, fixedValue: commission }],
      });
      splitApplied = true;
    } catch (error) {
      console.error(
        `[PARTNER] split recusado pelo Asaas (parceiro ${partner!.code}), cobrando sem split:`,
        error,
      );
    }
  }
  if (!payment) {
    payment = await createPixPayment({
      customerId: customer.id,
      value: amount,
      externalReference: purchase.id,
      description,
    });
  }

  const admin = getSupabaseAdminClient();
  const { error: updateError } = await admin
    .from("pending_purchases")
    .update({
      provider_customer_id: customer.id,
      provider_payment_id: payment.id,
      ...(splitApplied ? { partner_split: true } : {}),
    })
    .eq("id", purchase.id);
  if (updateError) throw updateError;

  const qrCode = await getPixQrCode(payment.id);

  return {
    purchaseId: purchase.id,
    qrCodeBase64: qrCode.encodedImage,
    copyPaste: qrCode.payload,
    expirationDate: qrCode.expirationDate,
  };
}

export type HostedCheckoutInput = {
  planId: PlanId;
  includeKit: boolean;
  includeEbook?: boolean;
  fbc?: string;
  fbp?: string;
};

export type HostedCheckoutResult = {
  purchaseId: string;
  checkoutUrl: string;
};

// Checkout HOSPEDADO da Asaas (Pix + Cartão, cobrança única — ver
// providers/asaas/checkouts.ts): a pessoa nem precisa estar logada
// (item "direto pro checkout"), a compra nasce vinculada ao
// device_id e só é reivindicada por uma conta depois que o pagamento
// confirma, mesmo mecanismo que o Pix direto já usa (claimPendingPurchase).
// payment_method nasce nulo aqui de propósito — só a Asaas sabe qual
// forma a pessoa escolheu, e só depois que ela realmente pagar.
export async function createHostedCheckout(
  input: HostedCheckoutInput,
): Promise<HostedCheckoutResult> {
  if (!isPlanId(input.planId)) {
    throw new InvalidPixPurchaseInputError("Plano inválido.");
  }

  const plan = PLANS[input.planId];
  const extras =
    (input.includeKit ? KIT_PRICE : 0) + (input.includeEbook ? EBOOK_PRICE : 0);
  const amount = Math.round((plan.price + extras) * 100) / 100;
  const extraLabels = [
    input.includeKit ? KIT_LABEL : null,
    input.includeEbook ? EBOOK_LABEL : null,
  ].filter(Boolean);
  const description =
    extraLabels.length > 0
      ? `Pregue Melhor Pro ${plan.label} + ${extraLabels.join(" + ")} — ${plan.days} dias de acesso`
      : `Pregue Melhor Pro ${plan.label} — ${plan.days} dias de acesso`;

  const appUrl = process.env.APP_URL;
  if (!appUrl) {
    throw new Error("Asaas não configurado: defina APP_URL em .env.local");
  }

  const deviceId = await getOrCreateDeviceId();
  const user = await getCurrentUser();

  const purchase = await insertPendingPurchase(null, deviceId, user?.id ?? null, {
    amount,
    planId: plan.id,
    durationDays: plan.days,
    includesKit: input.includeKit,
    includesEbook: input.includeEbook,
    fbc: input.fbc,
    fbp: input.fbp,
  });

  const checkout = await createAsaasHostedCheckout({
    value: amount,
    description,
    externalReference: purchase.id,
    successUrl: `${appUrl}/planos/retorno?purchase=${purchase.id}`,
    cancelUrl: `${appUrl}/planos/pagar?plan=${plan.id}`,
    expiredUrl: `${appUrl}/planos/pagar?plan=${plan.id}`,
  });

  const admin = getSupabaseAdminClient();
  const { error } = await admin
    .from("pending_purchases")
    .update({ provider_checkout_id: checkout.id })
    .eq("id", purchase.id);
  if (error) throw error;

  return { purchaseId: purchase.id, checkoutUrl: checkout.link };
}

export type EbookPurchaseInput = {
  name: string;
  cpfCnpj: string;
  email?: string;
  fbc?: string;
  fbp?: string;
};

// Ebook AVULSO, sem plano nenhum — comprado de dentro da Academia por
// quem já é assinante (ou não). is_ebook_only=true é o que impede
// activateSubscriptionFromPurchase de mexer em subscriptions pra essa
// compra (ver comentário lá). Mesmo padrão de cobrança do Pix direto
// (nome+CPF só).
export async function createEbookOnlyPurchase(input: EbookPurchaseInput): Promise<PixPurchaseResult> {
  validatePixPurchaseInput(input);

  const deviceId = await getOrCreateDeviceId();
  const user = await getCurrentUser();

  const purchase = await insertPendingPurchase("pix", deviceId, user?.id ?? null, {
    amount: EBOOK_PRICE,
    includesEbook: true,
    isEbookOnly: true,
    fbc: input.fbc,
    fbp: input.fbp,
  });

  const customer = await createAsaasCustomer({
    name: input.name,
    cpfCnpj: input.cpfCnpj,
    email: input.email,
    externalReference: purchase.id,
  });

  const payment = await createPixPayment({
    customerId: customer.id,
    value: EBOOK_PRICE,
    externalReference: purchase.id,
    description: `${EBOOK_LABEL} (PDF) — acesso permanente`,
  });

  const admin = getSupabaseAdminClient();
  const { error: updateError } = await admin
    .from("pending_purchases")
    .update({ provider_customer_id: customer.id, provider_payment_id: payment.id })
    .eq("id", purchase.id);
  if (updateError) throw updateError;

  const qrCode = await getPixQrCode(payment.id);

  return {
    purchaseId: purchase.id,
    qrCodeBase64: qrCode.encodedImage,
    copyPaste: qrCode.payload,
    expirationDate: qrCode.expirationDate,
  };
}

export type PurchaseStatusResult = {
  status: PendingPurchaseRow["status"];
  claimedByCurrentUser: boolean;
  needsAccount: boolean;
};

// Usado pela tela de espera do PIX (polling) e pelo retorno do
// checkout de cartão. Só revela o estado de uma compra para quem tem
// o mesmo device_id que a criou, ou para o usuário que já a
// reivindicou — nunca para qualquer id adivinhado (item 13).
export async function getPurchaseStatus(purchaseId: string): Promise<PurchaseStatusResult | null> {
  const purchase = await fetchOwnedPurchase(purchaseId);
  if (!purchase) return null;

  const user = await getCurrentUser();
  const claimedByCurrentUser = Boolean(user && purchase.claimed_by_user_id === user.id);

  return {
    status: purchase.status,
    claimedByCurrentUser,
    needsAccount: purchase.status === "paid" && !purchase.claimed_by_user_id,
  };
}

async function fetchOwnedPurchase(purchaseId: string): Promise<PendingPurchaseRow | null> {
  const admin = getSupabaseAdminClient();
  const { data, error } = await admin
    .from("pending_purchases")
    .select()
    .eq("id", purchaseId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;

  const purchase = data as PendingPurchaseRow;
  const deviceId = await getOrCreateDeviceId();
  const user = await getCurrentUser();
  const ownedByDevice = purchase.device_id === deviceId;
  const ownedByUser = Boolean(user && purchase.claimed_by_user_id === user.id);

  // Não vaza o estado de uma compra de outro dispositivo/conta — quem
  // não é dono só recebe "não encontrada", igual a getContentById().
  if (!ownedByDevice && !ownedByUser) return null;
  return purchase;
}

export type ClaimPurchaseResult = { success: true } | { success: false; message: string };

// Vincula uma compra PAGA à conta do usuário logado — no máximo uma
// vez (item 13: reutilizar o mesmo pagamento pra outra conta nunca é
// permitido). Chamada logo após cadastro/login quando havia uma compra
// pendente de vínculo, ou automaticamente pelo webhook quando a compra
// já nasceu vinculada (usuário já estava logado ao pagar).
export async function claimPendingPurchase(purchaseId: string): Promise<ClaimPurchaseResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, message: "Você precisa entrar para vincular este pagamento." };
  }

  const admin = getSupabaseAdminClient();
  const { data, error } = await admin
    .from("pending_purchases")
    .select()
    .eq("id", purchaseId)
    .maybeSingle();
  if (error) throw error;
  const purchase = data as PendingPurchaseRow | null;

  if (!purchase) {
    return { success: false, message: "Pagamento não encontrado." };
  }
  if (purchase.claimed_by_user_id === user.id) {
    // Já vinculada a este mesmo usuário — normalmente idempotente (ex.:
    // duplo clique). Mas o vínculo (claimed_by_user_id) e a ativação de
    // fato (upsert em subscriptions) são dois passos separados — se o
    // segundo falhou antes (ex.: erro de banco), a pessoa fica com a
    // compra "vinculada" mas sem Pro. Detecta esse caso e tenta ativar
    // de novo; só pula quando já existe uma assinatura ativa de
    // verdade, pra nunca somar 30 dias duas vezes na mesma compra.
    // Exceção: compra com ebook sempre tenta de novo mesmo já ativa —
    // é assinante comprando o ebook à parte, sem isso o grant nunca
    // rodaria (activateSubscriptionFromPurchase é idempotente pro
    // grant, e não mexe em subscriptions quando is_ebook_only).
    const { data: existingSub } = await admin
      .from("subscriptions")
      .select("status")
      .eq("user_id", user.id)
      .maybeSingle();
    if (existingSub?.status !== "active" || purchase.includes_ebook) {
      await activateSubscriptionFromPurchase(purchase);
    }
    return { success: true };
  }
  if (purchase.claimed_by_user_id) {
    return { success: false, message: "Este pagamento já foi vinculado a outra conta." };
  }
  if (purchase.status !== "paid") {
    return { success: false, message: "Ainda estamos confirmando seu pagamento." };
  }

  const deviceId = await getOrCreateDeviceId();
  if (purchase.device_id !== deviceId) {
    return { success: false, message: "Este pagamento pertence a outro dispositivo." };
  }

  const { error: claimError } = await admin
    .from("pending_purchases")
    .update({ claimed_by_user_id: user.id, claimed_at: new Date().toISOString() })
    .eq("id", purchase.id)
    .is("claimed_by_user_id", null); // guarda extra contra corrida: só atualiza se ainda não tinha dono
  if (claimError) throw claimError;

  await activateSubscriptionFromPurchase({ ...purchase, claimed_by_user_id: user.id });

  return { success: true };
}

// Rede de segurança pro caso real (visto em produção): a pessoa paga o
// Pix, mas a aba onde ficava esperando a confirmação morre antes de
// redirecionar pra /planos/retorno — comum no Android, que mata abas
// em segundo plano pra liberar memória enquanto a pessoa está no app
// do banco. Se ela então simplesmente abre o site de novo e cadastra
// pelo caminho comum (/cadastrar), sem isso o pagamento ficava órfão
// pra sempre (pago, mas nunca vinculado a nenhuma conta). Chamada logo
// após QUALQUER cadastro bem-sucedido (ver signUpAction) — encontra a
// compra paga e ainda sem dono do MESMO device_id (o cookie sobrevive
// à aba morrer, só não sobrevive a limpar dados do navegador ou trocar
// de aparelho/app) e vincula sozinha, sem exigir purchaseId nenhum.
// Nunca lança: cadastro tem que ter sucesso mesmo que isto falhe.
export async function claimAnyPendingPurchaseForDevice(userId: string): Promise<void> {
  try {
    const deviceId = await getOrCreateDeviceId();
    const admin = getSupabaseAdminClient();

    const { data: purchase, error } = await admin
      .from("pending_purchases")
      .select()
      .eq("device_id", deviceId)
      .eq("status", "paid")
      .is("claimed_by_user_id", null)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    if (!purchase) return;

    const { error: claimError } = await admin
      .from("pending_purchases")
      .update({ claimed_by_user_id: userId, claimed_at: new Date().toISOString() })
      .eq("id", purchase.id)
      .is("claimed_by_user_id", null); // mesma guarda contra corrida do claimPendingPurchase
    if (claimError) throw claimError;

    await activateSubscriptionFromPurchase({
      ...(purchase as PendingPurchaseRow),
      claimed_by_user_id: userId,
    });
  } catch (error) {
    console.error("[PURCHASE] falha ao vincular compra orfa por device_id (não bloqueia o cadastro):", error);
  }
}

// Ativa/renova a assinatura em `subscriptions` (fonte única de verdade
// de "é Pro" — item 15) a partir de uma pending_purchase já paga E já
// vinculada a um usuário. Chamada em dois pontos: aqui em
// claimPendingPurchase(), e pelo webhook quando a compra já nasceu
// pré-vinculada (usuário logado no momento da compra).
export async function activateSubscriptionFromPurchase(
  purchase: PendingPurchaseRow,
  cardCurrentPeriodEnd?: string,
): Promise<void> {
  if (!purchase.claimed_by_user_id) return;

  const admin = getSupabaseAdminClient();
  const now = new Date();
  const userId = purchase.claimed_by_user_id;

  // Ebook é independente do plano — concedido antes de qualquer coisa,
  // pra rodar mesmo nas compras avulsas (is_ebook_only) que não têm
  // plano nenhum. Idempotente (upsert com ignoreDuplicates).
  if (purchase.includes_ebook) {
    await grantEbookAccess(admin, userId);
  }

  // Compra avulsa do ebook, sem plano — nunca mexe em subscriptions
  // (senão criaria/sobrescreveria uma assinatura "pro" pra quem só
  // quis o ebook). Nada mais a fazer aqui.
  if (purchase.is_ebook_only) return;

  // Linhas antigas (antes da migration de Trimestral) e compras de
  // cartão sempre têm duration_days null — 30 reproduz exatamente o
  // comportamento de antes.
  const accessDays = purchase.duration_days ?? 30;

  // Busca sempre (não só no ramo Pix, como antes) — precisamos do
  // status anterior pra saber se isto é uma ativação nova ou uma
  // renovação, só pra fins de trilha de auditoria (subscription_events,
  // usada pelo painel /admin). Não muda nada no cálculo de datas.
  const { data: existing } = await admin
    .from("subscriptions")
    .select("status, current_period_end")
    .eq("user_id", userId)
    .maybeSingle();

  let currentPeriodEnd: string;
  if (purchase.duration_days != null) {
    // Compra de duração fixa (Trimestral/Anual) — Pix direto ou
    // checkout hospedado (Pix OU Cartão ali, tanto faz: nenhum dos
    // dois é assinatura recorrente de verdade, então os dois somam
    // dias fixos). Só o ramo "else" abaixo (cardCurrentPeriodEnd) é
    // pra assinatura recorrente de cartão de verdade — hoje sem uso.
    //
    // Renovar antes de vencer nunca faz perder os dias que sobravam
    // (item 8 do pedido): a base é o maior entre "agora" e o
    // vencimento atual, e só depois somamos os dias da compra —
    // funciona igual pra Mensal, Trimestral, ou trocar de um pro
    // outro, sem nenhum caso especial.
    const existingEnd = existing?.current_period_end
      ? new Date(existing.current_period_end as string)
      : null;
    const base = existingEnd && existingEnd > now ? existingEnd : now;
    const newEnd = new Date(base.getTime() + accessDays * 24 * 60 * 60 * 1000);
    currentPeriodEnd = newEnd.toISOString();
  } else {
    // Cartão: a Asaas é quem manda no calendário de cobrança — o
    // webhook já buscou o nextDueDate real da assinatura na API antes
    // de chamar esta função.
    currentPeriodEnd = cardCurrentPeriodEnd ?? new Date(now.getTime() + accessDays * 24 * 60 * 60 * 1000).toISOString();
  }

  const { error } = await admin.from("subscriptions").upsert(
    {
      user_id: userId,
      // Fallback "pro" preserva o texto de exibição de linhas antigas
      // (de antes de existir plan_id) e de compras via cartão.
      plan: purchase.plan_id ?? "pro",
      status: "active",
      payment_method: purchase.payment_method,
      provider: "asaas",
      provider_subscription_id: purchase.provider_subscription_id,
      current_period_start: purchase.paid_at ?? now.toISOString(),
      current_period_end: currentPeriodEnd,
    },
    { onConflict: "user_id" },
  );
  if (error) throw error;

  // Kit é independente do ciclo de assinatura, mas nasce do MESMO
  // pagamento — concedido aqui (não só no webhook) porque este é o
  // único ponto por onde TODA ativação passa, inclusive quando o
  // pagamento aconteceu sem conta e foi reivindicado depois em
  // claimPendingPurchase(). Idempotente (upsert com ignoreDuplicates),
  // seguro chamar de novo em qualquer retry.
  if (purchase.includes_kit) {
    await grantKitAccess(admin, userId);
  }

  // Bônus de indicação: só dispara em pagamento real (este é o único
  // caminho por onde toda ativação de compra passa) — nunca em grant
  // manual, que nem passa por aqui.
  await grantReferralRewardIfEligible(admin, userId);

  // Atrela a conta ao parceiro de quem foi a venda (só na primeira vez):
  // é isso que mantém o preço e a comissão dele nas renovações. Nunca
  // bloqueia a ativação.
  if (purchase.partner_code) {
    const { error: partnerError } = await admin
      .from("profiles")
      .update({ partner_code: purchase.partner_code })
      .eq("id", userId)
      .is("partner_code", null);
    if (partnerError) {
      console.error("[PARTNER] falha ao atrelar conta ao parceiro (não bloqueia):", partnerError);
    }
  }

  const previousStatus = (existing?.status as SubscriptionStatusValue | undefined) ?? null;
  await recordSubscriptionEvent(admin, {
    userId,
    eventType: previousStatus === "active" ? "renewed" : "activated",
    previousStatus,
    newStatus: "active",
    paymentMethod: purchase.payment_method,
    amount: purchase.amount,
    occurredAt: now.toISOString(),
  });
}
