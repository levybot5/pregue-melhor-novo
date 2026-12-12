import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { DEVICE_ID_COOKIE } from "@/services/billing/device";
import { REFERRAL_COOKIE } from "@/services/billing/referral";
import { PARTNER_COOKIE, PARTNER_CODE_RE } from "@/services/billing/partners";

// Cadastro é obrigatório antes de QUALQUER acesso ao app — inclusive
// as 6 ferramentas de IA e a Home. O trial (3 gerações grátis) agora é
// por conta (auth.uid(), ver services/billing/trial.ts), não mais por
// device_id/cookie. Por isso o modelo de gate virou o oposto de antes:
// em vez de listar rotas protegidas, listamos as poucas rotas
// PÚBLICAS — tudo que não estiver aqui exige sessão.
const PUBLIC_PATHS = [
  "/entrar",
  "/cadastrar",
  "/esqueci-senha",
  "/redefinir-senha",
  "/privacidade",
  // Página institucional simples (o que é o app + como usamos o login com
  // Google), usada como "página inicial" na verificação de marca do Google.
  "/sobre",
  // Página de oferta (landing de anúncio) — movida do Artifact avulso pra
  // dentro do app, precisa ficar acessível sem login.
  "/oferta",
  // Checkout direto, sem exigir cadastro antes (a compra nasce presa
  // ao device_id e vira dono de conta só depois de pagar — ver
  // createHostedCheckout/createPixPurchase em services/billing).
  "/planos",
  "/planos/pagar",
  // Volta do pagamento (Pix direto antigo ou checkout hospedado) —
  // é aqui que quem pagou sem conta cria o acesso (AsaasSignupForm.tsx).
  "/planos/retorno",
];

const PUBLIC_API_PREFIXES = ["/api/webhooks", "/api/auth/callback", "/api/cron"];

const AUTH_PATHS = ["/entrar", "/cadastrar"];

const DEVICE_ID_MAX_AGE_SECONDS = 60 * 60 * 24 * 400; // ~400 dias (máximo aceito por navegadores)

// Programa de indicação: ?ref=<user_id> de um link compartilhado vira
// o cookie REFERRAL_COOKIE (primeiro toque, nunca sobrescrito) — lido
// só depois, no momento do cadastro real (signUp() em
// services/auth/index.ts). Não precisa ficar visível no request desta
// mesma navegação (ao contrário do device_id, que o trial lê na
// hora), só precisa sobreviver até o cadastro acontecer.
const REFERRAL_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 dias de janela de atribuição
const PARTNER_MAX_AGE_SECONDS = 60 * 60 * 24 * 60; // 60 dias de janela de atribuição do parceiro
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Renomeado de middleware.ts para proxy.ts no Next.js 16 (mesma função).
// Responsabilidades: renovar a sessão a cada navegação, garantir o
// device_id (cookie HttpOnly, nunca localStorage — ainda usado pelo
// checkout, mas não mais pelo trial) e bloquear o acesso a tudo que
// não estiver em PUBLIC_PATHS antes de renderizar. Isso é só a camada
// de UX — cada Server Action/página também reverifica sessão e trial,
// porque um matcher mal configurado não pode ser a única proteção (ver
// services de auth, database e billing).
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Grava no request (visível para Server Components/Actions desta
  // mesma requisição) — o Set-Cookie real na response só é aplicado no
  // final, via finishWithDeviceCookie(), porque a sincronização de
  // sessão do Supabase abaixo pode recriar `response` mais de uma vez
  // (perderíamos o cookie se só o setássemos aqui).
  const existingDeviceId = request.cookies.get(DEVICE_ID_COOKIE)?.value;
  const deviceId = existingDeviceId ?? crypto.randomUUID();
  if (!existingDeviceId) {
    request.cookies.set(DEVICE_ID_COOKIE, deviceId);
    response = NextResponse.next({ request });
  }

  // Primeiro toque: só grava se ainda não existir cookie nenhum e o
  // valor parecer um id de usuário de verdade (formato uuid) — um "ref"
  // malformado ou ausente simplesmente não vira cookie, sem erro.
  const refParam = request.nextUrl.searchParams.get("ref");
  const shouldSetReferralCookie =
    !request.cookies.get(REFERRAL_COOKIE)?.value && refParam !== null && UUID_RE.test(refParam);

  // Link de parceiro (pastor que vende o app): /p/<codigo> ou ?p=<codigo>
  // em qualquer página. Vale o ÚLTIMO link tocado; se o código não
  // existir, resolvePartner() simplesmente ignora e o preço é o normal.
  const partnerFromPath = request.nextUrl.pathname.match(/^\/p\/([a-z0-9-]+)\/?$/)?.[1];
  const partnerParam = partnerFromPath ?? request.nextUrl.searchParams.get("p");
  const partnerCode = partnerParam ? partnerParam.toLowerCase() : null;
  const shouldSetPartnerCookie =
    partnerCode !== null &&
    PARTNER_CODE_RE.test(partnerCode) &&
    request.cookies.get(PARTNER_COOKIE)?.value !== partnerCode;

  function finishWithDeviceCookie(res: NextResponse): NextResponse {
    if (shouldSetPartnerCookie) {
      res.cookies.set(PARTNER_COOKIE, partnerCode!, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: PARTNER_MAX_AGE_SECONDS,
      });
    }
    if (!existingDeviceId) {
      res.cookies.set(DEVICE_ID_COOKIE, deviceId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: DEVICE_ID_MAX_AGE_SECONDS,
      });
    }
    if (shouldSetReferralCookie) {
      res.cookies.set(REFERRAL_COOKIE, refParam!, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: REFERRAL_MAX_AGE_SECONDS,
      });
    }
    return res;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return finishWithDeviceCookie(response);
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const isAuthenticated = Boolean(data?.claims);

  const { pathname } = request.nextUrl;
  const isPublic =
    PUBLIC_PATHS.includes(pathname) ||
    // Página de vendas de parceiro (/p/<codigo>), pública como a /oferta.
    pathname.startsWith("/p/") ||
    PUBLIC_API_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const isAuthPath = AUTH_PATHS.includes(pathname);

  if (!isPublic && !isAuthenticated) {
    // /cadastrar, não /entrar: quem chega pela primeira vez raramente
    // já tem conta — "Entrar" pressupõe credencial existente e confunde
    // visitante novo. A tela de cadastro já linka pra "Já possui uma
    // conta? Entrar" pra quem precisar.
    const redirectUrl = new URL("/cadastrar", request.url);
    // Repassa fbclid/utm_* (e qualquer outro parâmetro) da URL
    // original — sem isso, quem clica num anúncio e cai aqui pela
    // primeira vez (o caso mais comum: visitante novo, sem cookie
    // ainda) perdia o fbclid neste redirect antes do pixel do
    // Facebook (MetaPixel.tsx) ter a chance de gravar o cookie _fbc.
    request.nextUrl.searchParams.forEach((value, key) => {
      redirectUrl.searchParams.set(key, value);
    });
    redirectUrl.searchParams.set("redirectTo", pathname);
    return finishWithDeviceCookie(NextResponse.redirect(redirectUrl));
  }

  if (isAuthPath && isAuthenticated) {
    return finishWithDeviceCookie(NextResponse.redirect(new URL("/", request.url)));
  }

  return finishWithDeviceCookie(response);
}

export const config = {
  matcher: [
    // "brand" e "home" excluídos pelo mesmo motivo: o otimizador de
    // imagem do Next (/_next/image) busca o arquivo original em
    // /brand/... e /home/... por baixo dos panos — sem essa exceção,
    // esse fetch interno caía no gate de auth (AuthLogo quebrou antes
    // por isso; agora as capas dos cards da home fariam o mesmo).
    // "videos/" excluído pelo mesmo motivo: os vídeos de demonstração da
    // página de oferta (pública, sem login) ficam em public/videos/ —
    // sem essa exceção, o <video> pedia o arquivo e caía no gate de auth
    // (a tag recebia o HTML do redirect pro /cadastrar em vez do vídeo,
    // e por isso nunca tocava — nem manualmente, nem em autoplay).
    // "images/" pelo mesmo motivo: imagens promocionais da página de
    // oferta (public/images/).
    // "mapa/" pelo mesmo motivo: ilustrações do Mapa da Bíblia
    // (public/mapa/), passadas pelo otimizador de imagem do Next.
    // "google<hash>.html" pelo mesmo motivo: arquivo de verificação de
    // domínio do Google Search Console (exigido pela verificação de marca
    // do login com Google), buscado sem sessão.
    "/((?!_next/static|_next/image|favicon.ico|icon$|icon-192|icon-512|apple-icon|manifest.webmanifest|sw.js|brand/|home/|videos/|images/|mapa/|google[a-z0-9]+\\.html$).*)",
  ],
};
