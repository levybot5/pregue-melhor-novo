import "server-only";
import { cookies } from "next/headers";
import { getSupabaseAdminClient } from "@/services/database/admin-client";
import { PLANS, type PlanId } from "./pricing";

// Parceiros: pastores que vendem o Pregue Melhor por um link próprio
// (/p/<code> ou qualquer página com ?p=<code>), com preço próprio e uma
// comissão fixa por pagamento — inclusive nas renovações, porque a conta
// fica atrelada ao parceiro (profiles.partner_code).
//
// Só Mensal e Trimestral têm preço de parceiro; qualquer outro plano
// (Anual, legado) cai no preço normal e sem comissão.
export type PartnerPlanId = "mensal" | "trimestral";

export type Partner = {
  code: string;
  name: string;
  prices: Record<PartnerPlanId, number>;
  // Quanto do preço acima vai pro parceiro, por pagamento.
  commission: Record<PartnerPlanId, number>;
  // Wallet da conta Asaas do parceiro. Com ela, o Asaas repassa a
  // comissão sozinho na hora do pagamento (split). Sem ela (conta ainda
  // não aberta), a venda fica marcada e o repasse é manual.
  walletId: string | null;
};

export const PARTNERS: Record<string, Partner> = {
  // Exemplo (descomentar e preencher quando o parceiro estiver definido):
  // "pastor-fulano": {
  //   code: "pastor-fulano",
  //   name: "Pastor Fulano",
  //   prices: { mensal: 15, trimestral: 30 },
  //   commission: { mensal: 5, trimestral: 10 },
  //   walletId: null,
  // },
};

// Cookie gravado pelo proxy.ts no primeiro toque num link de parceiro.
export const PARTNER_COOKIE = "pm_partner";
export const PARTNER_CODE_RE = /^[a-z0-9-]{2,40}$/;

export function getPartner(code: string | null | undefined): Partner | null {
  if (!code || !PARTNER_CODE_RE.test(code)) return null;
  return PARTNERS[code] ?? null;
}

function isPartnerPlan(planId: PlanId): planId is PartnerPlanId {
  return planId === "mensal" || planId === "trimestral";
}

export function planPriceFor(planId: PlanId, partner: Partner | null): number {
  if (partner && isPartnerPlan(planId)) return partner.prices[planId];
  return PLANS[planId].price;
}

export function partnerCommissionFor(planId: PlanId, partner: Partner | null): number {
  if (partner && isPartnerPlan(planId)) return partner.commission[planId];
  return 0;
}

// Quem é o parceiro de quem está comprando agora:
//  1. conta já atrelada a um parceiro (renovação) → sempre o dele;
//  2. senão, o cookie do último link de parceiro tocado — mas só para
//     quem ainda não é cliente (conta que já assina por outro caminho não
//     vira cliente de parceiro só por clicar num link depois).
// Nunca lança: qualquer falha cai no preço normal.
export async function resolvePartner(userId: string | null): Promise<Partner | null> {
  try {
    if (userId) {
      const admin = getSupabaseAdminClient();
      const { data: profile } = await admin
        .from("profiles")
        .select("partner_code")
        .eq("id", userId)
        .maybeSingle();
      const linked = getPartner(profile?.partner_code as string | null | undefined);
      if (linked) return linked;

      const { data: sub } = await admin
        .from("subscriptions")
        .select("user_id")
        .eq("user_id", userId)
        .maybeSingle();
      if (sub) return null;
    }

    const store = await cookies();
    return getPartner(store.get(PARTNER_COOKIE)?.value);
  } catch (error) {
    console.error("[PARTNER] falha ao resolver parceiro (segue com preço normal):", error);
    return null;
  }
}
