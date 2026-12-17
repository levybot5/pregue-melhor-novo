import Image from "next/image";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";

// Mapa da Bíblia: entrada das ferramentas visuais de estudo.
const TOOLS = [
  {
    title: "Linha do Tempo Bíblica",
    description: "Os grandes eventos da Bíblia, da Criação ao Apocalipse.",
    href: "/mapa-biblia/linha-do-tempo",
    image: "/mapa/linha-do-tempo/criacao.webp",
  },
  {
    title: "Mapa dos Livros",
    description: "Os 66 livros, com o resumo e os ensinamentos de cada um.",
    href: "/mapa-biblia/livros",
    image: "/mapa/livros/genesis.webp",
  },
  {
    title: "Personagens Bíblicos",
    description: "32 histórias, com a cena, o símbolo e a sabedoria.",
    href: "/mapa-biblia/personagens",
    image: "/mapa/personagens/davi.webp",
  },
  {
    title: "Profetas e Reis",
    description: "Os 42 reis em ordem e os profetas que falaram com eles.",
    href: "/mapa-biblia/reis-e-profetas",
    image: "/mapa/reis-e-profetas/juda.webp",
  },
  {
    title: "Viagens de Paulo",
    description: "As quatro viagens no mapa, cidade por cidade, e as cartas.",
    href: "/mapa-biblia/viagens-de-paulo",
    image: "/mapa/viagens-de-paulo/roma.webp",
  },
];

export default function MapaBibliaPage() {
  return (
    <>
      <AppHeader backHref="/" />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-6 lg:max-w-3xl lg:pb-10">
        <header className="relative overflow-hidden rounded-2xl bg-header">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/home/mapa-biblia.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
              className="object-cover object-[center_45%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-4">
            <h1 className="text-2xl font-bold tracking-tight text-white">Mapa da Bíblia</h1>
            <p className="text-sm text-white/80">
              Entenda a Bíblia de forma visual: a história em ordem, os livros, as pessoas e os
              lugares.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="flex min-h-28 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm transition-colors hover:border-accent/60"
            >
              <span className="relative w-28 shrink-0 sm:w-32">
                <Image src={tool.image} alt="" fill sizes="128px" className="object-cover" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-4">
                <span className="font-semibold text-foreground">{tool.title}</span>
                <span className="text-sm text-muted">{tool.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
