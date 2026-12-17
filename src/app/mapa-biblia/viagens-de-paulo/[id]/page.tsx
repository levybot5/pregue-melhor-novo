import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { JourneyMap } from "@/components/bible-map/JourneyMap";
import {
  BulletList,
  KeyVerse,
  MAIN_STUDY_CLASS,
  PreviousNext,
  StudyCard,
  StudyHeader,
  StudyImage,
  StudyLinkCard,
  StudyText,
  Teachings,
} from "@/components/bible-map/study-parts";
import { BottomNav } from "@/components/home/BottomNav";
import { JOURNEYS, stopCity } from "@/lib/bible-map/journeys-data";
import { JOURNEY_TEACHINGS } from "@/lib/bible-map/teachings-journeys";

const navItem = (index: number) => {
  const journey = JOURNEYS[index];
  return journey && { href: `/mapa-biblia/viagens-de-paulo/${journey.id}`, title: journey.title };
};

export default async function ViagemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = JOURNEYS.findIndex((j) => j.id === id);
  const journey = JOURNEYS[index];
  if (!journey) notFound();

  return (
    <>
      <AppHeader backHref="/mapa-biblia/viagens-de-paulo" />
      <main className={MAIN_STUDY_CLASS}>
        <StudyImage
          src={`/mapa/viagens-de-paulo/${journey.id}.webp`}
          alt={journey.title}
          priority
        />
        <StudyHeader
          kicker={journey.theme}
          title={journey.title}
          summary={journey.summary}
          facts={[
            ["Quando", journey.date],
            ["Distância aproximada", journey.distance.replace(/^cerca de /, "")],
            ["Onde está na Bíblia", journey.passage],
            ["Companheiros", journey.companions],
          ]}
        />
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-foreground">O mapa da viagem</h2>
          <JourneyMap journey={journey} />
          <p className="text-xs text-muted">
            Toque em uma cidade para abrir o estudo dela. O traçado entre as paradas é aproximado.
          </p>
        </section>
        <StudyText title="Por que esta viagem aconteceu" paragraphs={journey.background} />
        <StudyText title="A história" paragraphs={journey.story} />
        <KeyVerse verse={journey.verse} />
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-foreground">Cidade por cidade</h2>
          <ol className="flex flex-col gap-3">
            {journey.stops.map((stop, i) => (
              <li key={stop.city} className="grid">
                <StudyLinkCard
                  href={`/mapa-biblia/viagens-de-paulo/${journey.id}/${stop.city}`}
                  image={`/mapa/cidades/${stop.city}.webp`}
                  title={`${i + 1}. ${stopCity(stop).name}`}
                  kicker={stop.passage}
                  summary={stop.text}
                  cta="Ver o ensinamento →"
                />
              </li>
            ))}
          </ol>
        </section>
        <Teachings teachings={JOURNEY_TEACHINGS[journey.id]} />
        <StudyText title={journey.aftermath.title} paragraphs={journey.aftermath.paragraphs} />
        <StudyCard title="O que aprendemos">
          <BulletList items={journey.lessons} />
        </StudyCard>
        <PreviousNext
          label="Outras viagens"
          previous={navItem(index - 1)}
          next={navItem(index + 1)}
        />
      </main>
      <BottomNav />
    </>
  );
}
