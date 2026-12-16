import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_LIST_CLASS,
  SectionChips,
  StudyLinkCard,
} from "@/components/bible-map/study-parts";
import { BOOK_GROUPS, BOOK_STUDIES, booksOfGroup } from "@/lib/bible-map/books-data";

// Mapa dos Livros: os 66 livros por grupo; cada um abre a própria página
// de estudo (./[slug]).
export default function MapaDosLivrosPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className={MAIN_LIST_CLASS}>
        <ListHeader title="Mapa dos Livros">
          Os 66 livros da Bíblia, organizados por grupo. Toque em um livro para ver o resumo, a
          estrutura e uma ideia para pregar.
        </ListHeader>
        <SectionChips label="Grupos de livros" items={BOOK_GROUPS} />

        {BOOK_GROUPS.map((group) => {
          const books = booksOfGroup(group);
          return (
            <section key={group.id} id={group.id} className="flex scroll-mt-4 flex-col gap-3">
              <div className="flex flex-col gap-0.5 border-b border-card-border pb-2">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                    <span aria-hidden="true" className={`h-3 w-3 rounded-full ${group.color}`} />
                    {group.title}
                  </h2>
                  <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-accent">
                    {books.length} {books.length === 1 ? "livro" : "livros"}
                  </span>
                </div>
                <p className="text-sm text-muted">{group.description}</p>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {books.map((book) => {
                  const study = BOOK_STUDIES[book.slug];
                  return (
                    <li key={book.slug} className="grid">
                      <StudyLinkCard
                        href={`/mapa-biblia/livros/${book.slug}`}
                        image={`/mapa/livros/${book.slug}.webp`}
                        title={book.name}
                        kicker={study.theme}
                        summary={study.summary}
                      />
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </main>
      <BottomNav />
    </>
  );
}
