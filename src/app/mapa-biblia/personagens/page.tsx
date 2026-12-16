import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_LIST_CLASS,
  SectionChips,
  StudyLinkCard,
} from "@/components/bible-map/study-parts";
import { CHARACTER_GROUPS, CHARACTERS } from "@/lib/bible-map/characters-data";

// Personagens Bíblicos: lista por época; cada um abre ./[id].
export default function PersonagensPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className={MAIN_LIST_CLASS}>
        <ListHeader title="Personagens Bíblicos">
          {CHARACTERS.length} histórias, com as forças, as lutas e o que cada uma nos ensina.
        </ListHeader>
        <SectionChips label="Épocas" items={CHARACTER_GROUPS} />

        {CHARACTER_GROUPS.map((group) => (
          <section key={group.id} id={group.id} className="flex scroll-mt-4 flex-col gap-3">
            <h2 className="border-b border-card-border pb-2 text-lg font-bold text-foreground">
              {group.title}
            </h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CHARACTERS.filter((c) => c.group === group.id).map((character) => (
                <li key={character.id} className="grid">
                  <StudyLinkCard
                    href={`/mapa-biblia/personagens/${character.id}`}
                    image={`/mapa/personagens/${character.id}.webp`}
                    title={character.name}
                    kicker={character.role}
                    summary={character.summary}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <BottomNav />
    </>
  );
}
