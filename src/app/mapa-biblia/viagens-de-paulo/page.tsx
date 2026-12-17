import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_LIST_CLASS,
  SectionChips,
  StudyCard,
  StudyLinkCard,
  StudyText,
  Teachings,
} from "@/components/bible-map/study-parts";
import { JOURNEYS, LETTERS } from "@/lib/bible-map/journeys-data";
import { PAUL_INTRO, PAUL_LIFE } from "@/lib/bible-map/paul-world";
import { PAUL_TEACHINGS } from "@/lib/bible-map/teachings-journeys";

// Viagens de Paulo: as quatro viagens (cada uma abre ./[id]), os
// ensinamentos, a vida dele e as cartas.
export default function ViagensDePauloPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className={MAIN_LIST_CLASS}>
        <ListHeader title="Viagens de Paulo">
          Quatro viagens, cidade por cidade: o que aconteceu, o que simboliza e o que ensina para a
          vida.
        </ListHeader>
        <SectionChips
          label="Seções"
          items={[
            { id: "viagens", title: "As viagens" },
            { id: "ensinamentos", title: "Ensinamentos" },
            { id: "vida", title: "A vida dele" },
            { id: "cartas", title: "As cartas" },
          ]}
        />
        <StudyText title="Um homem entre três mundos" paragraphs={PAUL_INTRO} />
        <ol id="viagens" className="flex scroll-mt-4 flex-col gap-3">
          {JOURNEYS.map((journey) => (
            <li key={journey.id} className="grid">
              <StudyLinkCard
                href={`/mapa-biblia/viagens-de-paulo/${journey.id}`}
                image={`/mapa/viagens-de-paulo/${journey.id}.webp`}
                title={journey.title}
                kicker={`${journey.date} · ${journey.stops.length} paradas`}
                summary={journey.theme}
                cta="Ver o mapa e as cidades →"
              />
            </li>
          ))}
        </ol>
        <div id="ensinamentos" className="scroll-mt-4">
          <Teachings teachings={PAUL_TEACHINGS} />
        </div>
        <div id="vida" className="scroll-mt-4">
          <StudyCard title="A vida dele em ordem">
            <p className="text-sm text-muted">Datas aproximadas.</p>
            <ol className="flex flex-col gap-2">
              {PAUL_LIFE.map(([date, event]) => (
                <li key={date} className="flex gap-3 text-foreground">
                  <span className="w-20 shrink-0 text-sm font-semibold tabular-nums text-accent">
                    {date}
                  </span>
                  <span>{event}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/mapa-biblia/personagens/paulo"
              className="text-sm font-semibold text-primary"
            >
              Conhecer o personagem Paulo →
            </Link>
          </StudyCard>
        </div>
        <div id="cartas" className="scroll-mt-4">
          <StudyCard title="As 13 cartas na ordem em que foram escritas">
            <p className="text-sm text-muted">
              Ordem, datas e lugares aproximados. Toque em uma carta para abrir o estudo.
            </p>
            <ol className="flex flex-col divide-y divide-card-border">
              {LETTERS.map((letter) => (
                <li key={letter.slug} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/mapa-biblia/livros/${letter.slug}`}
                    className="flex flex-col gap-0.5"
                  >
                    <span className="font-bold text-primary">{letter.name} →</span>
                    <span className="text-xs font-semibold text-accent">
                      {letter.date} · {letter.from}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground">
                      {letter.reason}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </StudyCard>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
