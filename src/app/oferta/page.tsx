import type { Metadata } from "next";
import { OfertaView } from "./OfertaView";

// Página de oferta pública (landing de anúncio). O corpo e o CSS ficam em
// content.html/content.css e são renderizados por OfertaView, que a página
// de parceiro (/p/<codigo>) reaproveita com outros preços.
export const metadata: Metadata = {
  title: "Pregue Melhor — Prepare sua pregação em minutos",
  description: "Página de oferta do Pregue Melhor, o app de preparação de pregação com IA.",
};

export default function OfertaPage() {
  return <OfertaView />;
}
