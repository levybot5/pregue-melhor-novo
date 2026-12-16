import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";

// Mapa da Bíblia: entrada das ferramentas visuais de estudo. As que ainda
// não existem aparecem como "Em breve" (sem link), na ordem em que vão
// sendo lançadas.
type MapTool = {
  title: string;
  description: string;
  href: string | null;
  color: string;
  icon: ReactNode;
};

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-6 w-6",
  "aria-hidden": true,
};

const TOOLS: MapTool[] = [
  {
    title: "Linha do Tempo Bíblica",
    description: "Os grandes eventos da Bíblia, da Criação ao Apocalipse.",
    href: "/mapa-biblia/linha-do-tempo",
    color: "bg-blue-600",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "Mapa dos Livros",
    description: "Os 66 livros organizados, com o resumo de cada um.",
    href: "/mapa-biblia/livros",
    color: "bg-emerald-600",
    icon: (
      <svg {...svgProps}>
        <path d="M2 5a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v15a2 2 0 0 0-2-2H2z" />
        <path d="M22 5a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v15a2 2 0 0 1 2-2h8z" />
      </svg>
    ),
  },
  {
    title: "Personagens Bíblicos",
    description: "Quem foram as principais figuras da Bíblia.",
    href: "/mapa-biblia/personagens",
    color: "bg-violet-600",
    icon: (
      <svg {...svgProps}>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
        <path d="M18 14a6.5 6.5 0 0 1 3.5 6" />
      </svg>
    ),
  },
  {
    title: "Profetas e Reis",
    description: "Os líderes de Israel e Judá e os profetas de cada época.",
    href: "/mapa-biblia/reis-e-profetas",
    color: "bg-amber-500",
    icon: (
      <svg {...svgProps}>
        <path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" />
      </svg>
    ),
  },
  {
    title: "Viagens de Paulo",
    description: "As jornadas missionárias do apóstolo e suas cartas.",
    href: "/mapa-biblia/viagens-de-paulo",
    color: "bg-rose-600",
    icon: (
      <svg {...svgProps}>
        <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z" />
        <path d="M9 4v14M15 6v14" />
      </svg>
    ),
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
          {TOOLS.map((tool) => {
            const content = (
              <>
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${tool.color}`}
                >
                  {tool.icon}
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-2 font-semibold text-foreground">
                    {tool.title}
                    {!tool.href && (
                      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
                        Em breve
                      </span>
                    )}
                  </span>
                  <span className="text-sm text-muted">{tool.description}</span>
                </span>
              </>
            );

            return tool.href ? (
              <Link
                key={tool.title}
                href={tool.href}
                className="flex items-center gap-4 rounded-2xl border border-card-border bg-card p-4 shadow-sm transition-colors hover:border-accent/60"
              >
                {content}
              </Link>
            ) : (
              <div
                key={tool.title}
                aria-disabled="true"
                className="flex items-center gap-4 rounded-2xl border border-card-border bg-card p-4 opacity-60"
              >
                {content}
              </div>
            );
          })}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
