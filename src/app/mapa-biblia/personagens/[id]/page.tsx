import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  BulletList,
  KeyVerse,
  MAIN_STUDY_CLASS,
  PanoramaNotes,
  PreviousNext,
  StudyCard,
  StudyHeader,
  StudyImage,
  StudyText,
} from "@/components/bible-map/study-parts";
import { CHARACTERS } from "@/lib/bible-map/characters-data";
import { PANORAMA_CHARACTERS } from "@/lib/bible-map/panorama-characters";

const navItem = (index: number) => {
  const character = CHARACTERS[index];
  return character && { href: `/mapa-biblia/personagens/${character.id}`, title: character.name };
};

export default async function PersonagemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = CHARACTERS.findIndex((c) => c.id === id);
  const character = CHARACTERS[index];
  if (!character) notFound();
  const panorama = PANORAMA_CHARACTERS[character.id];
  // "Pontos fortes" e "Lutas" não cabem para falar de Jesus.
  const isJesus = character.id === "jesus";

  return (
    <>
      <AppHeader backHref="/mapa-biblia/personagens" />
      <main className={MAIN_STUDY_CLASS}>
        <StudyImage
          src={`/mapa/personagens/${character.id}.webp`}
          alt={character.name}
          priority
        />
        <StudyHeader
          kicker={character.role}
          title={character.name}
          summary={character.summary}
          facts={[["Onde está na Bíblia", character.passage]]}
        />
        <StudyText title="A história" paragraphs={character.story} />
        <StudyText title="O mundo daquela época" paragraphs={panorama.context} />
        <KeyVerse verse={character.verse} />
        <PanoramaNotes panorama={panorama} />
        <div className="grid gap-3 sm:grid-cols-2">
          <StudyCard title={isJesus ? "Como Ele viveu" : "Pontos fortes"}>
            <BulletList items={character.strengths} />
          </StudyCard>
          <StudyCard title={isJesus ? "O que Ele enfrentou" : "Lutas"}>
            <BulletList items={character.struggles} />
          </StudyCard>
        </div>
        <StudyCard title="O que aprendemos">
          <BulletList items={character.lessons} />
        </StudyCard>
        <PreviousNext
          label="Outros personagens"
          previous={navItem(index - 1)}
          next={navItem(index + 1)}
        />
      </main>
      <BottomNav />
    </>
  );
}
