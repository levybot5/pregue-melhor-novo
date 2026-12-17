"use client";

import { useEffect, useState } from "react";
import { getUnsubscribedEmailAction, switchAccountAction } from "@/app/actions";

// Mostra em qual conta a pessoa está nas telas que pedem assinatura.
// Achado real: assinante entrou em uma segunda conta, criada com o
// e-mail digitado errado, e achou que o plano tinha sumido. Não aparece
// para quem está sem login nem para quem já tem plano ativo.
export function AccountHint() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getUnsubscribedEmailAction()
      .then((value) => {
        if (!cancelled) setEmail(value);
      })
      // É só um aviso: sem ele, a tela continua funcionando.
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!email) return null;

  return (
    <form
      action={switchAccountAction}
      className="flex flex-col items-center rounded-2xl border border-card-border bg-card px-4 pb-1 pt-3 text-center"
    >
      <p className="text-sm text-muted">
        Você está na conta <strong className="wrap-anywhere text-foreground">{email}</strong>. Já
        tem plano em outro e-mail?
      </p>
      <button
        type="submit"
        className="min-h-[44px] px-4 text-sm font-semibold text-primary underline underline-offset-4"
      >
        Trocar de conta
      </button>
    </form>
  );
}
