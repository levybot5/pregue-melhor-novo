import Image from "next/image";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import { TIMELINE_ERAS, TIMELINE_EVENTS } from "@/lib/bible-map/timeline-data";

// Lista da Linha do Tempo: cada evento abre a própria página de estudo
// (./[id]) com a história completa — a pessoa estuda tudo aqui, sem
// precisar ir para a Bíblia Guiada.
export default function LinhaDoTempoPage() {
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
            A história da Bíblia em ordem, da Criação à nova criação. Toque em
            um evento para estudar a história completa.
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
            <section
              key={era.id}
              id={era.id}
              className="flex scroll-mt-4 flex-col gap-3"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-card-border pb-2">
                <h2 className="text-lg font-bold text-foreground">
                  {era.title}
                </h2>
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {era.span}
                </span>
              </div>

              <ol className="relative flex flex-col gap-4 border-l-2 border-accent/30 pl-5">
                {events.map((event) => (
                  <li key={event.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-5 h-4 w-4 rounded-full border-2 border-accent bg-background"
                    />
                    <Link
                      href={`/mapa-biblia/linha-do-tempo/${event.id}`}
                      className="flex overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm transition-colors hover:border-accent/60"
                    >
                      <div className="relative w-28 shrink-0 sm:w-44">
                        <Image
                          src={`/mapa/linha-do-tempo/${event.id}.webp`}
                          alt=""
                          fill
                          sizes="(min-width: 640px) 176px, 112px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex flex-col gap-0.5">
                            <h3 className="text-base font-bold text-foreground">
                              {event.title}
                            </h3>
                            <span className="text-xs font-semibold text-accent">
                              {event.date}
                            </span>
                          </div>
                          <span className="text-lg font-bold tabular-nums text-muted/60">
                            {String(positionById.get(event.id) ?? 0).padStart(
                              2,
                              "0",
                            )}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-foreground">
                          {event.summary}
                        </p>
                        <span className="text-sm font-semibold text-primary">
                          Ler a história completa →
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </main>
      <BottomNav />
    </>
  );
}
