"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

// Bumpar essa string a cada atualização que mereça avisar de novo —
// só isso já faz o popup voltar a aparecer pra quem já viu a anterior
// (guardado por chave, não por "já viu algum popup alguma vez").
const UPDATE_KEY = "update-seen-2026-12-17-mapa-da-biblia";

// Mesmo padrão de InstallPwaBanner: leitura de localStorage via
// useSyncExternalStore, não setState em efeito — servidor sempre
// "já visto" (nunca mostra no SSR, sem flash nem mismatch de
// hidratação); só o client, depois de montar, pode saber o real.
function noopSubscribe() {
  return () => {};
}

function getSeenSnapshot(): boolean {
  try {
    return localStorage.getItem(UPDATE_KEY) === "1";
  } catch {
    return true;
  }
}

function getServerSeenSnapshot(): boolean {
  return true;
}

export function UpdateAnnouncementModal() {
  const seen = useSyncExternalStore(noopSubscribe, getSeenSnapshot, getServerSeenSnapshot);
  const [dismissed, setDismissed] = useState(false);

  const visible = !seen && !dismissed;

  function handleDismiss() {
    setDismissed(true);
    try {
      localStorage.setItem(UPDATE_KEY, "1");
    } catch {
      // sem problema não persistir — só volta a aparecer na próxima visita.
    }
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 px-4 pb-6 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-title"
        className="flex max-h-[calc(100dvh-3rem)] w-full max-w-sm flex-col overflow-y-auto rounded-2xl border border-card-border bg-card"
      >
        <div className="relative aspect-[16/9] w-full shrink-0">
          <Image
            src="/home/mapa-biblia.webp"
            alt=""
            fill
            sizes="384px"
            className="object-cover object-[center_45%]"
          />
        </div>
        <div className="flex flex-col gap-4 p-5">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-accent">O aplicativo foi atualizado</span>
            <h2 id="update-title" className="text-xl font-bold text-foreground">
              Chegou o Mapa da Bíblia
            </h2>
          </div>

          <p className="leading-relaxed text-foreground">
            Os 66 livros, 32 personagens, 42 reis e as viagens de Paulo, tudo com ilustração. Em
            cada um, você entende a cena, o que ela simboliza e a sabedoria para a vida e para a
            sua pregação.
          </p>

          <div className="flex flex-col gap-1">
            <Link
              href="/mapa-biblia"
              onClick={handleDismiss}
              className="flex min-h-[48px] items-center justify-center rounded-2xl bg-primary px-5 font-semibold text-primary-foreground"
            >
              Abrir o Mapa da Bíblia
            </Link>
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[44px] text-sm font-medium text-muted"
            >
              Agora não
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
