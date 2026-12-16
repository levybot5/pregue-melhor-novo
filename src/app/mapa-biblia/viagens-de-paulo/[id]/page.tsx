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
  StudyText,
} from "@/components/bible-map/study-parts";
import { BottomNav } from "@/components/home/BottomNav";
import { JOURNEYS } from "@/lib/bible-map/journeys-data";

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
          kicker={journey.date}
          title={journey.title}
          summary={journey.summary}
          facts={[
            ["Onde está na Bíblia", journey.passage],
            ["Companheiros", journey.companions],
          ]}
        />
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-foreground">O mapa da viagem</h2>
          <JourneyMap journey={journey} />
          <p className="text-xs text-muted">
            Os números seguem as paradas abaixo. O traçado entre elas é aproximado.
          </p>
          <ol className="flex flex-col gap-3">
            {journey.stops.map((stop, i) => (
              <li key={stop.place} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-800 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-bold text-foreground">{stop.place}</h3>
                  <span className="text-xs font-semibold text-accent">{stop.passage}</span>
                  <p className="text-sm leading-relaxed text-foreground">{stop.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <StudyText title="A história" paragraphs={journey.story} />
        <KeyVerse verse={journey.verse} />
        <StudyCard title="Cartas desta época">
          <p className="leading-relaxed text-foreground">{journey.letters}</p>
        </StudyCard>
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
