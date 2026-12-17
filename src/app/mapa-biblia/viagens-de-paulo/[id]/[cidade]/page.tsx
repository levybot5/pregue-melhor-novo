import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { JourneyMap } from "@/components/bible-map/JourneyMap";
import {
  MAIN_STUDY_CLASS,
  PreviousNext,
  StudyHeader,
  StudyImage,
  StudyText,
  Teachings,
} from "@/components/bible-map/study-parts";
import { BottomNav } from "@/components/home/BottomNav";
import { JOURNEYS, stopCity } from "@/lib/bible-map/journeys-data";
import { STOP_TEACHINGS } from "@/lib/bible-map/teachings-journeys";

// Uma parada de uma viagem: o que aconteceu ali e o que ensina.
export default async function CidadePage({
  params,
}: {
  params: Promise<{ id: string; cidade: string }>;
}) {
  const { id, cidade } = await params;
  const journey = JOURNEYS.find((j) => j.id === id);
  const index = journey?.stops.findIndex((s) => s.city === cidade) ?? -1;
  const stop = journey?.stops[index];
  if (!journey || !stop) notFound();
  const city = stopCity(stop);
  const base = `/mapa-biblia/viagens-de-paulo/${journey.id}`;

  const navItem = (position: number) => {
    const other = journey.stops[position];
    return other && { href: `${base}/${other.city}`, title: stopCity(other).name };
  };

  return (
    <>
      <AppHeader backHref={base} />
      <main className={MAIN_STUDY_CLASS}>
        <StudyImage
          src={`/mapa/cidades/${stop.city}.webp`}
          alt={`Ilustração de ${city.name}`}
          priority
        />
        <StudyHeader
          kicker={`${journey.title} · Parada ${index + 1} de ${journey.stops.length}`}
          title={city.name}
          summary={stop.text}
          facts={[
            ["Na Bíblia", stop.passage],
            ["Hoje", city.today],
          ]}
        />
        <StudyText title="O que aconteceu aqui" paragraphs={stop.story} />
        <Teachings teachings={STOP_TEACHINGS[journey.id][stop.city]} />
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-foreground">Onde fica</h2>
          <JourneyMap journey={journey} current={stop.city} />
        </section>
        <PreviousNext
          label="Outras paradas"
          previous={navItem(index - 1)}
          next={navItem(index + 1)}
        />
      </main>
      <BottomNav />
    </>
  );
}
