import { isPlanId, DEFAULT_PLAN_ID } from "@/services/billing/pricing";
import { getCurrentUser } from "@/services/auth";
import { resolvePartner, planPriceFor } from "@/services/billing/partners";
import { PagarForm } from "./PagarForm";

export default async function PagarPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  const planId = isPlanId(plan) ? plan : DEFAULT_PLAN_ID;

  // Preço de parceiro (link de pastor) só para exibir; o valor cobrado é
  // sempre recalculado no servidor em createPixPurchase.
  const user = await getCurrentUser();
  const partner = await resolvePartner(user?.id ?? null);
  const planPrice = planPriceFor(planId, partner);

  return <PagarForm planId={planId} planPrice={planPrice} />;
}
