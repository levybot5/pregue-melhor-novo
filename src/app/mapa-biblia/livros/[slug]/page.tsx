import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  KeyVerse,
  MAIN_STUDY_CLASS,
  PanoramaNotes,
  PreviousNext,
  StudyCard,
  StudyHeader,
  StudyImage,
  StudyText,
} from "@/components/bible-map/study-parts";
import { BIBLE_BOOKS } from "@/lib/bible/books-data";
import { BOOK_STUDIES, groupOfBook } from "@/lib/bible-map/books-data";
import { PANORAMA_AT } from "@/lib/bible-map/panorama-at";
import { PANORAMA_NT } from "@/lib/bible-map/panorama-nt";

const navItem = (index: number) => {
  const book = BIBLE_BOOKS[index];
  return book && { href: `/mapa-biblia/livros/${book.slug}`, title: book.name };
};

export default async function LivroPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = BIBLE_BOOKS.findIndex((b) => b.slug === slug);
  const book = BIBLE_BOOKS[index];
  if (!book) notFound();
  const study = BOOK_STUDIES[book.slug];
  const panorama = PANORAMA_AT[book.slug] ?? PANORAMA_NT[book.slug];

  return (
    <>
      <AppHeader backHref="/mapa-biblia/livros" />
      <main className={MAIN_STUDY_CLASS}>
        <StudyImage
          src={`/mapa/livros/${book.slug}.webp`}
          alt={`Ilustração do livro de ${book.name}`}
          priority
        />
        <StudyHeader
          kicker={`Livro ${index + 1} de 66 · ${groupOfBook(book.slug)?.title}`}
          title={book.name}
          summary={study.summary}
          facts={[
            ["Tema", study.theme],
            ["Autor", study.author],
            ["Quando foi escrito", study.date],
            ["Capítulos", String(book.chapters)],
          ]}
        />
        <StudyText title="Sobre o livro" paragraphs={study.about} />
        <StudyText title="O mundo daquela época" paragraphs={panorama.context} />
        <KeyVerse verse={study.verse} />
        <StudyCard title="Como o livro se divide">
          <ol className="flex flex-col gap-2">
            {study.outline.map(([chapters, subject]) => (
              <li key={chapters + subject} className="flex gap-3 text-foreground">
                <span className="w-20 shrink-0 whitespace-nowrap font-semibold tabular-nums text-accent">
                  {chapters}
                </span>
                <span>{subject}</span>
              </li>
            ))}
          </ol>
        </StudyCard>
        <PanoramaNotes panorama={panorama} />
        <StudyCard title="Jesus neste livro">
          <p className="leading-relaxed text-foreground">{study.christ}</p>
        </StudyCard>
        <StudyCard title="Ideia para pregar">
          <p className="leading-relaxed text-foreground">{study.preach}</p>
        </StudyCard>
        <PreviousNext
          label="Outros livros"
          previous={navItem(index - 1)}
          next={navItem(index + 1)}
        />
      </main>
      <BottomNav />
    </>
  );
}
