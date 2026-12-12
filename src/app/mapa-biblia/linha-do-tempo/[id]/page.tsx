import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import { getVersesByRefs } from "@/services/database";
import { TIMELINE_ERAS, TIMELINE_EVENTS } from "@/lib/bible-map/timeline-data";
import { TIMELINE_STORIES } from "@/lib/bible-map/timeline-stories";

// Página de estudo de um evento da Linha do Tempo: a história inteira,
// pontos principais, personagens, versículo-chave (ACF) e o que
// aprendemos — tudo aqui, sem depender da Bíblia Guiada.
export default async function TimelineEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = TIMELINE_EVENTS.findIndex((e) => e.id === id);
  const event = TIMELINE_EVENTS[index];
  const story = TIMELINE_STORIES[id];
  if (!event || !story) notFound();

  const era = TIMELINE_ERAS.find((e) => e.id === event.era);
  const previous = TIMELINE_EVENTS[index - 1];
  const next = TIMELINE_EVENTS[index + 1];

  let verseText: string | undefined;
  try {
    const verses = await getVersesByRefs([event.verse]);
    verseText = verses.get(`${event.verse.book}.${event.verse.chapter}.${event.verse.verse}`);
  } catch (error) {
    // Sem o texto, mostra só a referência — a página não cai.
    console.error("[MAPA] falha ao buscar versículo do evento:", error);
  }

  return (
    <>
      <AppHeader backHref="/mapa-biblia/linha-do-tempo" />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-6 lg:max-w-2xl lg:pb-10">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-card-border">
          <Image
            src={`/mapa/linha-do-tempo/${event.id}.webp`}
            alt={event.title}
            fill
            priority
            sizes="(min-width: 1024px) 672px, 100vw"
            className="object-cover"
          />
        </div>

        <header className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">
            {String(index + 1).padStart(2, "0")} · {era?.title} · {event.date}
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{event.title}</h1>
          <p className="text-muted">{event.summary}</p>
          <span className="text-sm text-muted">
            <span className="font-semibold text-foreground">Onde está na Bíblia:</span>{" "}
            {story.passage}
          </span>
        </header>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-foreground">A história</h2>
          {story.story.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="leading-relaxed text-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <blockquote className="flex flex-col gap-1 rounded-2xl border-l-4 border-accent bg-accent-soft/50 px-4 py-3">
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">
            Versículo-chave
          </span>
          {verseText && <p className="italic leading-relaxed text-foreground">“{verseText}”</p>}
          <span className="text-sm font-semibold text-foreground">{event.verse.label} (ACF)</span>
        </blockquote>

        <section className="flex flex-col gap-3 rounded-2xl border border-card-border bg-card p-4">
          <h2 className="text-lg font-bold text-foreground">Pontos principais</h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-foreground">
            {event.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted">
              Personagens
            </span>
            <div className="flex flex-wrap gap-1.5">
              {event.people.map((person) => (
                <span
                  key={person}
                  className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-foreground"
                >
                  {person}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-card-border bg-card p-4">
          <h2 className="text-lg font-bold text-foreground">O que aprendemos</h2>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-foreground">
            {story.lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </section>

        <nav aria-label="Outros eventos" className="grid grid-cols-2 gap-3">
          {previous ? (
            <Link
              href={`/mapa-biblia/linha-do-tempo/${previous.id}`}
              className="flex flex-col gap-0.5 rounded-2xl border border-card-border bg-card p-3"
            >
              <span className="text-xs text-muted">← Anterior</span>
              <span className="text-sm font-semibold text-foreground">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/mapa-biblia/linha-do-tempo/${next.id}`}
              className="flex flex-col items-end gap-0.5 rounded-2xl border border-card-border bg-card p-3 text-right"
            >
              <span className="text-xs text-muted">Próximo →</span>
              <span className="text-sm font-semibold text-foreground">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </main>
      <BottomNav />
    </>
  );
}
