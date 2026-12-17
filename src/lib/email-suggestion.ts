// Percebe erro de digitação no provedor do e-mail ("gmailail.comr") e
// sugere o certo. Achado real: assinante criou uma segunda conta com o
// e-mail errado, caiu no teste grátis e achou que o plano tinha sumido.
// É só uma sugestão: quem chama deixa a pessoa confirmar o que digitou.
const PROVIDERS = ["gmail", "hotmail", "outlook", "yahoo", "icloud"];

// Provedores de verdade com nome parecido com os de cima.
const REAL_LOOKALIKES = ["mail", "email", "ymail", "fmail", "rocketmail"];

// hotmail, outlook e yahoo existem com final de vários países.
const COUNTRY_ENDING = /^(com|com\.[a-z]{2}|co\.[a-z]{2}|[a-z]{2})$/;
const WRONG_ENDINGS = ["co", "cm", "om", "br"];

// Distância de edição em que trocar duas letras vizinhas conta como um erro.
function distance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

function fixEnding(provider: string, ending: string): string {
  if (provider === "gmail" || provider === "icloud") return "com";
  if (COUNTRY_ENDING.test(ending) && !WRONG_ENDINGS.includes(ending)) return ending;
  return ending.includes("br") ? "com.br" : "com";
}

// Devolve o e-mail corrigido, ou null quando não há nada a sugerir.
export function suggestEmail(email: string): string | null {
  const trimmed = email.trim();
  const at = trimmed.lastIndexOf("@");
  const domain = trimmed.slice(at + 1).toLowerCase();
  const dot = domain.indexOf(".");
  if (at < 1 || dot < 1) return null;

  const name = domain.slice(0, dot);
  if (REAL_LOOKALIKES.includes(name)) return null;
  const provider =
    PROVIDERS.find((p) => name.startsWith(p)) ?? PROVIDERS.find((p) => distance(name, p) === 1);
  if (!provider) return null;

  const fixed = `${provider}.${fixEnding(provider, domain.slice(dot + 1))}`;
  return fixed === domain ? null : `${trimmed.slice(0, at)}@${fixed}`;
}
