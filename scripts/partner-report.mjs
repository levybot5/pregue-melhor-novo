// Relatório de vendas de um parceiro (comissões a pagar).
// Uso: node scripts/partner-report.mjs <codigo> [AAAA-MM]
//   ex.: node scripts/partner-report.mjs pastor-fulano 2026-11
// Lê .env.local (precisa de NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY).
import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const [code, month] = process.argv.slice(2);
if (!code) {
  console.error("Uso: node scripts/partner-report.mjs <codigo> [AAAA-MM]");
  process.exit(1);
}

const env = Object.fromEntries(
  fs
    .readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")];
    }),
);
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

let query = sb
  .from("pending_purchases")
  .select("paid_at, amount, plan_id, partner_commission, partner_split, claimed_by_user_id")
  .eq("partner_code", code)
  .eq("status", "paid")
  .order("paid_at", { ascending: true });

if (month) {
  const [y, m] = month.split("-").map(Number);
  const start = new Date(Date.UTC(y, m - 1, 1)).toISOString();
  const end = new Date(Date.UTC(y, m, 1)).toISOString();
  query = query.gte("paid_at", start).lt("paid_at", end);
}

const { data, error } = await query;
if (error) throw error;

let total = 0;
let manual = 0;
for (const p of data) {
  const c = Number(p.partner_commission ?? 0);
  total += c;
  if (!p.partner_split) manual += c;
  console.log(
    `${(p.paid_at ?? "").slice(0, 10)}  ${String(p.plan_id).padEnd(10)}  pago R$${Number(p.amount).toFixed(2)}  comissão R$${c.toFixed(2)}  ${p.partner_split ? "repassada (split)" : "A PAGAR MANUAL"}`,
  );
}
console.log("---");
console.log(`${data.length} venda(s)${month ? ` em ${month}` : ""}`);
console.log(`Comissão total: R$${total.toFixed(2)}`);
console.log(`Ainda a pagar manualmente: R$${manual.toFixed(2)}`);
