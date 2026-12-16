import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_LIST_CLASS,
  NotesCard,
  SectionChips,
  StudyCard,
  StudyImage,
  StudyText,
} from "@/components/bible-map/study-parts";
import { KINGDOMS, PROPHET_GROUPS } from "@/lib/bible-map/kings-data";
import { EMPIRES, GODS, JUDGMENT_NOTE, KINGS_CONTEXT } from "@/lib/bible-map/kings-panorama";

// Profetas e Reis: todos os reis em ordem, com a avaliação que a própria
// Bíblia faz, e os profetas por época. O estudo inteiro cabe nesta página.
export default function ReisEProfetasPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className={MAIN_LIST_CLASS}>
        <ListHeader title="Profetas e Reis">
          Os reis de Israel e Judá em ordem, como a Bíblia avalia cada um e quais profetas
          falaram naquele tempo.
        </ListHeader>
        <SectionChips
          label="Seções"
          items={[{ id: "panorama", title: "Panorama" }, ...KINGDOMS, { id: "profetas", title: "Profetas" }]}
        />
        <p className="text-xs text-muted">
          Datas aproximadas. Alguns reinados se sobrepõem porque pai e filho governaram juntos.
        </p>

        <section id="panorama" className="flex scroll-mt-4 flex-col gap-4">
          <StudyText title="O mundo dos reis" paragraphs={KINGS_CONTEXT} />
          <NotesCard
            title="Os deuses que disputavam o povo"
            intro="Quem eram os ídolos citados em Reis e por que atraíam tanta gente."
            notes={GODS}
          />
          <NotesCard title="Os impérios ao redor" notes={EMPIRES} />
          <StudyCard title="Como a Bíblia avalia cada rei">
            <p className="leading-relaxed text-foreground">{JUDGMENT_NOTE}</p>
          </StudyCard>
        </section>

        {KINGDOMS.map((kingdom, kingdomIndex) => (
          <section key={kingdom.id} id={kingdom.id} className="flex scroll-mt-4 flex-col gap-4">
            <StudyImage
              src={`/mapa/reis-e-profetas/${kingdom.id}.webp`}
              alt=""
              priority={kingdomIndex === 0}
            />
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-bold text-foreground">{kingdom.title}</h2>
              <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                {kingdom.span}
              </span>
              <p className="text-foreground">{kingdom.intro}</p>
            </div>
            <ol className="flex flex-col gap-3">
              {kingdom.kings.map((king, i) => (
                <li
                  key={king.name}
                  className="flex flex-col gap-1.5 rounded-2xl border border-card-border bg-card p-4"
                >
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-base font-bold text-foreground">
                      {i + 1}. {king.name}
                    </h3>
                    <span className="text-xs font-semibold text-accent">{king.date}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">{king.text}</p>
                  <p className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-foreground">
                    <span className="font-semibold">A avaliação da Bíblia:</span> {king.judgment}
                  </p>
                  {king.hidden && (
                    <p className="text-sm leading-relaxed text-foreground">
                      <span className="font-semibold">O que pouca gente percebe:</span>{" "}
                      {king.hidden}
                    </p>
                  )}
                  {king.prophets && (
                    <p className="text-sm text-muted">
                      <span className="font-semibold text-foreground">Profetas da época:</span>{" "}
                      {king.prophets}
                    </p>
                  )}
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-foreground">Na Bíblia:</span>{" "}
                    {king.passage}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="profetas" className="flex scroll-mt-4 flex-col gap-4">
          <StudyImage src="/mapa/reis-e-profetas/profetas.webp" alt="" />
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-foreground">Profetas</h2>
            <p className="text-foreground">
              Homens e mulheres que falaram em nome de Deus a reis e ao povo, muitas vezes sem
              serem ouvidos.
            </p>
          </div>
          {PROPHET_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-3">
              <h3 className="border-b border-card-border pb-2 text-lg font-bold text-foreground">
                {group.title}
              </h3>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.prophets.map((prophet) => (
                  <li
                    key={prophet.name}
                    className="flex flex-col gap-1 rounded-2xl border border-card-border bg-card p-4"
                  >
                    <h4 className="text-base font-bold text-foreground">{prophet.name}</h4>
                    <span className="text-xs font-semibold text-accent">{prophet.date}</span>
                    <p className="text-sm leading-relaxed text-foreground">{prophet.message}</p>
                    <p className="text-sm text-muted">
                      <span className="font-semibold text-foreground">Falou a:</span>{" "}
                      {prophet.audience}
                    </p>
                    {prophet.link && (
                      <Link
                        href={prophet.link.href}
                        className="text-sm font-semibold text-primary"
                      >
                        {prophet.link.label} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </main>
      <BottomNav />
    </>
  );
}
