import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_LIST_CLASS,
  SectionChips,
  StudyImage,
  StudyLinkCard,
} from "@/components/bible-map/study-parts";
import { KINGDOMS, PROPHET_GROUPS } from "@/lib/bible-map/kings-data";
import { KING_STUDIES } from "@/lib/bible-map/kings-studies";
import { KINGS_TEACHINGS } from "@/lib/bible-map/kings-panorama";

const PROPHET_COUNT = PROPHET_GROUPS.reduce((total, g) => total + g.prophets.length, 0);

// Profetas e Reis: cartões na ordem em que reinaram; cada rei abre
// ./[rei], e os ensinamentos da época ficam em ./ensinamentos.
export default function ReisEProfetasPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia" />
      <main className={MAIN_LIST_CLASS}>
        <ListHeader title="Profetas e Reis">
          Primeiro um só reino. Depois, dois: Judá, no sul, e Israel, no norte. Toque em um rei
          para ver a história e o ensinamento.
        </ListHeader>
        <SectionChips
          label="Seções"
          items={[
            { id: "reino-unido", title: "Reino Unido" },
            { id: "juda", title: "Judá" },
            { id: "israel", title: "Israel" },
            { id: "profetas", title: "Profetas" },
          ]}
        />
        <div className="grid">
          <StudyLinkCard
            href="/mapa-biblia/reis-e-profetas/ensinamentos"
            image="/mapa/linha-do-tempo/elias.webp"
            title="Comece por aqui"
            kicker={`${KINGS_TEACHINGS.length} ensinamentos`}
            summary="Os ídolos, os altares e o livro perdido: o que o tempo dos reis ensina para hoje."
          />
        </div>

        {KINGDOMS.map((kingdom) => (
          <section key={kingdom.id} id={kingdom.id} className="flex scroll-mt-4 flex-col gap-3">
            <SectionIntro
              title={kingdom.title}
              count={`${kingdom.kings.length} reis`}
              image={`/mapa/reis-e-profetas/${kingdom.id}.webp`}
            >
              {kingdom.intro}
            </SectionIntro>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {kingdom.kings.map((king, i) => (
                <li key={king.id} className="grid">
                  <StudyLinkCard
                    href={`/mapa-biblia/reis-e-profetas/${king.id}`}
                    image={`/mapa/reis-e-profetas/${king.id}.webp`}
                    title={`${i + 1}. ${king.name}`}
                    kicker={king.date}
                    summary={KING_STUDIES[king.id].summary}
                  />
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="profetas" className="flex scroll-mt-4 flex-col gap-4">
          <SectionIntro
            title="Profetas"
            count={`${PROPHET_COUNT} profetas`}
            image="/mapa/reis-e-profetas/profetas.webp"
          >
            Homens e mulheres que falaram em nome de Deus a reis e ao povo, muitas vezes sem serem
            ouvidos.
          </SectionIntro>
          {PROPHET_GROUPS.map((group) => (
            <div key={group.id} className="flex flex-col gap-3">
              <h3 className="text-base font-bold text-foreground">{group.title}</h3>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.prophets.map((prophet) => (
                  <li key={prophet.name} className="grid">
                    <StudyLinkCard
                      href={prophet.href}
                      image={prophet.image}
                      title={prophet.name}
                      kicker={`Falou a: ${prophet.audience}`}
                      summary={prophet.message}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <p className="text-xs text-muted">
          Datas aproximadas. Alguns reinados se sobrepõem porque pai e filho governaram juntos.
        </p>
      </main>
      <BottomNav />
    </>
  );
}

function SectionIntro({
  title,
  count,
  image,
  children,
}: {
  title: string;
  count: string;
  image: string;
  children: string;
}) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-3 border-b border-card-border pb-2">
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
        <span className="shrink-0 text-sm font-semibold text-accent">{count}</span>
      </div>
      <StudyImage src={image} alt="" />
      <p className="leading-relaxed text-foreground">{children}</p>
    </>
  );
}
