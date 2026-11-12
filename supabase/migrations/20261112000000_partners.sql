-- Parceiros (pastores que vendem o Pregue Melhor por um link próprio, com
-- preço diferente e comissão por venda). A configuração de cada parceiro
-- (preço, comissão, wallet do Asaas) mora em src/services/billing/partners.ts;
-- aqui ficam só as marcações de "de quem foi a venda".

-- A conta (cliente) fica atrelada ao parceiro: a renovação do mês seguinte
-- continua no preço do parceiro e com a comissão dele.
alter table public.profiles
  add column if not exists partner_code text;

-- Cada pagamento grava o parceiro, a comissão devida e se ela já foi
-- repassada na hora pelo split do Asaas (false = pagar manualmente).
alter table public.pending_purchases
  add column if not exists partner_code text,
  add column if not exists partner_commission numeric(10, 2),
  add column if not exists partner_split boolean not null default false;

create index if not exists pending_purchases_partner_idx
  on public.pending_purchases (partner_code)
  where partner_code is not null;
