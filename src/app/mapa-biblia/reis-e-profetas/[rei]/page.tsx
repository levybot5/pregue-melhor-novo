import Link from "next/link";
import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  MAIN_STUDY_CLASS,
  PreviousNext,
  StudyCard,
  StudyHeader,
  StudyImage,
  StudyText,
  Teachings,
} from "@/components/bible-map/study-parts";
import { CHARACTERS } from "@/lib/bible-map/characters-data";
import { ALL_KINGS } from "@/lib/bible-map/kings-data";
import { KING_STUDIES } from "@/lib/bible-map/kings-studies";

const navItem = (index: number) => {
  const item = ALL_KINGS[index];
  return (
    item && { href: `/mapa-biblia/reis-e-profetas/${item.king.id}`, title: item.king.name }
  );
};

export default async function ReiPage({ params }: { params: Promise<{ rei: string }> }) {
  const { rei } = await params;
  const index = ALL_KINGS.findIndex(({ king }) => king.id === rei);
  if (index === -1) notFound();
  const { king, kingdom, position } = ALL_KINGS[index];
  const study = KING_STUDIES[king.id];
  // Davi e Salomão também têm página completa em Personagens.
  const hasCharacterPage = CHARACTERS.some((c) => c.id === king.id);

  const facts: [string, string][] = [
    ["Reinou", king.date],
    ["Onde está na Bíblia", king.passage],
  ];
  if (king.prophets) facts.push(["Profetas da época", king.prophets]);

  return (
    <>
      <AppHeader backHref={`/mapa-biblia/reis-e-profetas#${kingdom.id}`} />
      <main className={MAIN_STUDY_CLASS}>
        <StudyImage
          src={`/mapa/reis-e-profetas/${king.id}.webp`}
          alt={`Ilustração de ${king.name}`}
          priority
        />
        <StudyHeader
          kicker={`${kingdom.title} · ${position} de ${kingdom.kings.length}`}
          title={king.name}
          summary={study.summary}
          facts={facts}
        />
        <StudyText title="A história" paragraphs={[king.text]} />
        <StudyCard title="Como a Bíblia o avalia">
          <p className="leading-relaxed text-foreground">{king.judgment}</p>
        </StudyCard>
        <Teachings teachings={[study.teaching]} />
        {hasCharacterPage && (
          <Link
            href={`/mapa-biblia/personagens/${king.id}`}
            className="font-semibold text-primary"
          >
            Ver o estudo completo de {king.name} →
          </Link>
        )}
        <PreviousNext
          label="Outros reis"
          previous={navItem(index - 1)}
          next={navItem(index + 1)}
        />
      </main>
      <BottomNav />
    </>
  );
}
