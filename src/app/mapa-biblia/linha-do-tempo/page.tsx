import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import { getVersesByRefs } from "@/services/database";
import { TIMELINE_ERAS, TIMELINE_EVENTS } from "@/lib/bible-map/timeline-data";

// O conteúdo é fixo; só o texto dos versículos vem do banco (ACF).
export default async function LinhaDoTempoPage() {
  let verses = new Map<string, string>();
  try {
    verses = await getVersesByRefs(TIMELINE_EVENTS.map((e) => e.verse));
  } catch (error) {
    // Sem o texto, cada evento mostra só a referência — a página não cai.
    console.error("[MAPA] falha ao buscar versículos da linha do tempo:", error);
  }

  // Número de cada evento na ordem geral da linha do tempo (01, 02...).
  const positionById = new Map(TIMELINE_EVENTS.map((e, i) => [e.id, i + 1]));

  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-6 lg:max-w-3xl lg:pb-10">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Linha do Tempo Bíblica
          </h1>
          <p className="text-muted">
            Os grandes momentos da história bíblica, em ordem, da Criação à nova criação. Toque em
            uma época para ir direto a ela.
          </p>
        </header>

        <nav aria-label="Épocas" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex w-max gap-2">
            {TIMELINE_ERAS.map((era) => (
              <li key={era.id}>
                <a
                  href={`#${era.id}`}
                  className="block whitespace-nowrap rounded-full border border-card-border bg-card px-3 py-1.5 text-sm font-medium text-foreground"
                >
                  {era.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-muted">
          Datas aproximadas, seguindo a cronologia bíblica tradicional.
        </p>

        {TIMELINE_ERAS.map((era) => {
          const events = TIMELINE_EVENTS.filter((e) => e.era === era.id);
          if (events.length === 0) return null;

          return (
            <section key={era.id} id={era.id} className="flex scroll-mt-4 flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3 border-b border-card-border pb-2">
                <h2 className="text-lg font-bold text-foreground">{era.title}</h2>
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {era.span}
                </span>
              </div>

              <ol className="relative flex flex-col gap-4 border-l-2 border-accent/30 pl-5">
                {events.map((event) => {
                  const ref = event.verse;
                  const text = verses.get(`${ref.book}.${ref.chapter}.${ref.verse}`);

                  return (
                    <li key={event.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-5 h-4 w-4 rounded-full border-2 border-accent bg-background"
                      />
                      <article className="flex flex-col gap-3 rounded-2xl border border-card-border bg-card p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-col gap-0.5">
                            <h3 className="text-base font-bold text-foreground">{event.title}</h3>
                            <span className="text-xs font-semibold text-accent">{event.date}</span>
                          </div>
                          <span className="text-lg font-bold tabular-nums text-muted/60">
                            {String(positionById.get(event.id) ?? 0).padStart(2, "0")}
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed text-foreground">{event.summary}</p>

                        <details className="group">
                          <summary className="cursor-pointer list-none text-sm font-semibold text-primary">
                            <span className="group-open:hidden">Ver detalhes</span>
                            <span className="hidden group-open:inline">Esconder detalhes</span>
                          </summary>
                          <div className="mt-3 flex flex-col gap-3">
                            <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-foreground">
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
                          </div>
                        </details>

                        <blockquote className="flex flex-col gap-1 rounded-xl border-l-4 border-accent bg-accent-soft/50 px-3 py-2">
                          {text && <p className="text-sm italic text-foreground">“{text}”</p>}
                          <Link
                            href={`/biblia-completa/${ref.book}/${ref.chapter}`}
                            className="text-xs font-semibold text-primary underline underline-offset-2"
                          >
                            {ref.label} · ler na Bíblia Guiada
                          </Link>
                        </blockquote>
                      </article>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </main>
      <BottomNav />
    </>
  );
}
