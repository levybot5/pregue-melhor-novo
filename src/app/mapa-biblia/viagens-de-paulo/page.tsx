import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_LIST_CLASS,
  StudyLinkCard,
} from "@/components/bible-map/study-parts";
import { JOURNEYS } from "@/lib/bible-map/journeys-data";

// Viagens de Paulo: lista das quatro viagens; cada uma abre ./[id].
export default function ViagensDePauloPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className={MAIN_LIST_CLASS}>
        <ListHeader title="Viagens de Paulo">
          As três viagens missionárias e a viagem a Roma, com o mapa da rota, cada parada e as
          cartas de cada época.
        </ListHeader>
        <ol className="flex flex-col gap-3">
          {JOURNEYS.map((journey) => (
            <li key={journey.id} className="grid">
              <StudyLinkCard
                href={`/mapa-biblia/viagens-de-paulo/${journey.id}`}
                image={`/mapa/viagens-de-paulo/${journey.id}.webp`}
                title={journey.title}
                kicker={`${journey.date} · ${journey.passage}`}
                summary={journey.summary}
                cta="Ver o mapa e a história →"
              />
            </li>
          ))}
        </ol>
      </main>
      <BottomNav />
    </>
  );
}
