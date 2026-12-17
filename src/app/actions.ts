"use server";

import { redirect } from "next/navigation";
import { signOut, getCurrentUser } from "@/services/auth";
import { isSubscriptionActive } from "@/services/billing/subscription";
import { addFavorite, removeFavorite, type FavoriteContentType } from "@/services/database";

export async function signOutAction() {
  await signOut();
  redirect("/");
}

// Sai da conta atual e vai direto para o login (ver AccountHint).
export async function switchAccountAction() {
  await signOut();
  redirect("/entrar");
}

// E-mail da conta aberta, só quando ela não tem plano ativo.
export async function getUnsubscribedEmailAction(): Promise<string | null> {
  const user = await getCurrentUser();
  if (!user?.email || (await isSubscriptionActive(user.id))) return null;
  return user.email;
}

export type ToggleFavoriteResult = { favorited: boolean } | { error: string };

// Compartilhada por Pregações Prontas e Esboços Prontos — não há IA
// nem consumo de geração envolvidos, só grava/apaga a relação de
// favorito do usuário atual.
export async function toggleFavoriteAction(
  contentType: FavoriteContentType,
  contentId: string,
  currentlyFavorited: boolean,
): Promise<ToggleFavoriteResult> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Você precisa entrar para favoritar." };
  }

  try {
    if (currentlyFavorited) {
      await removeFavorite(contentType, contentId);
    } else {
      await addFavorite(contentType, contentId);
    }
    return { favorited: !currentlyFavorited };
  } catch (error) {
    console.error("Falha ao favoritar:", error);
    return { error: "Não foi possível atualizar o favorito agora." };
  }
}
