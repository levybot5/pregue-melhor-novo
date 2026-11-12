import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/services/auth";
import { getProfile } from "@/services/database";
import {
  getCurrentSubscription,
  getDaysUntilExpiry,
  getReferralCount,
  REFERRAL_BONUS_DAYS,
  PLANS,
  isPlanId,
  type SubscriptionStatus,
} from "@/services/billing";
import { resolvePartner, planPriceFor } from "@/services/billing/partners";
import { DeleteAccountButton } from "./DeleteAccountButton";
import { EditNameForm } from "./EditNameForm";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import { WhatsappIcon } from "@/components/icons";

const SUPPORT_WHATSAPP_URL = "https://wa.me/5591982486230?text=Quero%20suporte%20no%20Pregue%20Melhor";

const STATUS_LABELS: Record<SubscriptionStatus, string> = {
  active: "Ativa",
  inactive: "Inativa",
  past_due: "Pagamento pendente",
  cancelled: "Cancelada",
};

function formatDate(iso: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export default async function ContaPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/entrar?redirectTo=/conta");
  }

  const [profile, subscription, referralCount] = await Promise.all([
    getProfile(user.id),
    getCurrentSubscription(user.id),
    getReferralCount(user.id),
  ]);
  const isActive = subscription?.status === "active";
  const isPastDue = subscription?.status === "past_due";
  const daysUntilExpiry = getDaysUntilExpiry(subscription);
  const planId = subscription && isPlanId(subscription.plan) ? subscription.plan : null;
  // Cliente de parceiro mostra o preço dele (ver partners.ts).
  const partner = await resolvePartner(user.id);
  const planValueLabel = planId
    ? `R$${planPriceFor(planId, partner).toFixed(2).replace(".", ",")} / ${PLANS[planId].days} dias`
    : `R$${planPriceFor("mensal", partner)}/mês`;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pregue-melhor-novo-gules.vercel.app";
  const referralLink = `${siteUrl}/cadastrar?ref=${user.id}`;
  const referralWhatsappText =
    `Ei! Eu uso o Pregue Melhor pra preparar minhas pregações e tá me ajudando muito. ` +
    `Se cadastra por esse link que a gente ganha ${REFERRAL_BONUS_DAYS} dias grátis de Pro cada um: ${referralLink}`;
  const referralWhatsappUrl = `https://wa.me/?text=${encodeURIComponent(referralWhatsappText)}`;

  return (
    <>
      <AppHeader backHref="/" />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-6 lg:pb-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Minha Conta</h1>
        <p className="text-muted">{user.email}</p>
      </header>

      <EditNameForm initialName={profile?.name ?? null} />

      <section className="flex flex-col gap-3 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
          Assinatura
        </h2>

        {subscription ? (
          <div className="flex flex-col gap-2 text-foreground">
            <div className="flex items-center justify-between">
              <span className="text-muted">Plano</span>
              <span className="font-medium">Pregue Melhor Pro</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Valor</span>
              <span className="font-medium">{planValueLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Status</span>
              <span className="font-medium">{STATUS_LABELS[subscription.status]}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Vence em</span>
              <span className="font-medium">
                {formatDate(subscription.current_period_end)}
                {daysUntilExpiry !== null && daysUntilExpiry >= 0 && (
                  <span className="text-muted"> ({daysUntilExpiry} dias)</span>
                )}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-foreground">Você ainda não tem uma assinatura.</p>
        )}

        {isPastDue && (
          <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
            Não conseguimos confirmar seu último pagamento. Sua Biblioteca continua
            disponível normalmente, mas gerar conteúdo novo pode estar bloqueado.
          </p>
        )}

        {isActive ? (
          <>
            <p className="text-sm text-muted">
              Pix não renova sozinho — quando estiver perto de vencer, é só pagar de novo
              pra continuar com acesso.
            </p>
            <Link
              href="/planos"
              className="flex min-h-[48px] items-center justify-center rounded-2xl border border-card-border px-5 font-semibold text-foreground"
            >
              Renovar com Pix
            </Link>
          </>
        ) : (
          <>
            <p className="text-foreground">Sua assinatura não está ativa.</p>
            <Link
              href="/planos"
              className="flex min-h-[48px] items-center justify-center rounded-2xl bg-primary px-5 font-semibold text-primary-foreground"
            >
              Reativar Pregue Melhor Pro
            </Link>
          </>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
          Indique um amigo
        </h2>
        <p className="text-foreground">
          Chame outro pregador pelo WhatsApp. Quando ele assinar, vocês dois ganham{" "}
          <strong>{REFERRAL_BONUS_DAYS} dias grátis</strong> de Pro.
        </p>
        {referralCount > 0 && (
          <p className="text-sm text-muted">
            Você já indicou {referralCount}{" "}
            {referralCount === 1 ? "pessoa que assinou" : "pessoas que assinaram"}.
          </p>
        )}
        <a
          href={referralWhatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-primary px-5 font-semibold text-primary-foreground"
        >
          <WhatsappIcon className="h-4 w-4" />
          Indicar pelo WhatsApp
        </a>
      </section>

      <a
        href={SUPPORT_WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-[48px] items-center justify-center rounded-2xl border border-card-border bg-card px-5 font-semibold text-foreground"
      >
        Falar com o suporte
      </a>

      <Link
        href="/"
        className="text-sm font-medium text-muted underline underline-offset-4"
      >
        Voltar para o início
      </Link>

      <DeleteAccountButton />
      </main>
      <BottomNav />
    </>
  );
}
