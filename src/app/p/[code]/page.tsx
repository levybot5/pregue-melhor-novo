import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPartner } from "@/services/billing/partners";
import { OfertaView } from "@/app/oferta/OfertaView";

// Página de vendas de parceiro: a mesma página de oferta, com os preços do
// parceiro. O cookie de atribuição é gravado pelo proxy.ts ao entrar aqui,
// então quem clicar em "Assinar" já cai no checkout com o preço dele.
export const metadata: Metadata = {
  title: "Pregue Melhor — Prepare sua pregação em minutos",
  description: "Pregue Melhor, o app de preparação de pregação com IA.",
  robots: { index: false, follow: false },
};

export default async function PartnerOfertaPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const partner = getPartner(code.toLowerCase());
  if (!partner) notFound();

  return <OfertaView prices={partner.prices} />;
}
