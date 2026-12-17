import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/home/BottomNav";
import {
  ListHeader,
  MAIN_STUDY_CLASS,
  StudyCard,
  StudyImage,
  Teachings,
} from "@/components/bible-map/study-parts";
import { JUDGMENT_NOTE, KINGS_TEACHINGS } from "@/lib/bible-map/kings-panorama";

// Os ensinamentos da época dos reis, comuns a todos eles.
export default function EnsinamentosDosReisPage() {
  return (
    <>
      <AppHeader backHref="/mapa-biblia/reis-e-profetas" />
      <main className={MAIN_STUDY_CLASS}>
        <StudyImage src="/mapa/linha-do-tempo/elias.webp" alt="" priority />
        <ListHeader title="O que o tempo dos reis ensina">
          Antes de conhecer cada rei, veja o que estava em jogo no coração do povo.
        </ListHeader>
        <Teachings teachings={KINGS_TEACHINGS} />
        <StudyCard title="Como a Bíblia avalia cada rei">
          <p className="leading-relaxed text-foreground">{JUDGMENT_NOTE}</p>
        </StudyCard>
      </main>
      <BottomNav />
    </>
  );
}
