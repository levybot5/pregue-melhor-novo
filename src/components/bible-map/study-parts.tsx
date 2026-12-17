import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getVersesByRefs } from "@/services/database";
import type { MapVerse, Teaching } from "@/lib/bible-map/types";

// Peças comuns das páginas de estudo do Mapa da Bíblia (livros,
// personagens, reis e viagens), no mesmo visual da Linha do Tempo.

export const MAIN_LIST_CLASS =
  "mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-6 lg:max-w-3xl lg:pb-10";
export const MAIN_STUDY_CLASS =
  "mx-auto flex w-full max-w-xl flex-1 flex-col gap-6 px-4 pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-6 lg:max-w-2xl lg:pb-10";

export function ListHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
      <p className="text-muted">{children}</p>
    </header>
  );
}

// Atalhos para as seções da mesma página.
export function SectionChips({
  label,
  items,
}: {
  label: string;
  items: { id: string; title: string }[];
}) {
  return (
    <nav aria-label={label} className="-mx-4 overflow-x-auto px-4">
      <ul className="flex w-max gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block whitespace-nowrap rounded-full border border-card-border bg-card px-3 py-1.5 text-sm font-medium text-foreground"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function StudyImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-card-border">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 768px, 100vw"
        className="object-cover"
      />
    </div>
  );
}

export function StudyHeader({
  kicker,
  title,
  summary,
  facts,
}: {
  kicker: string;
  title: string;
  summary: string;
  facts: [string, string][];
}) {
  return (
    <header className="flex flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-accent">{kicker}</span>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
      <p className="text-muted">{summary}</p>
      {facts.map(([label, value]) => (
        <span key={label} className="text-sm text-muted">
          <span className="font-semibold text-foreground">{label}:</span> {value}
        </span>
      ))}
    </header>
  );
}

export function StudyText({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-bold text-foreground">{title}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="leading-relaxed text-foreground">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export function StudyCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-card-border bg-card p-4">
      <h2 className="text-lg font-bold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 text-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Ensinamentos: a cena contada, o que ela simboliza e a sabedoria.
export function Teachings({ teachings }: { teachings: Teaching[] }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-bold text-foreground">
        {teachings.length === 1 ? "O ensinamento" : "Os ensinamentos"}
      </h2>
      {teachings.map(([title, reference, scene, symbol, wisdom]) => (
        <article
          key={title}
          className="flex flex-col gap-4 rounded-2xl border border-card-border bg-card p-4"
        >
          <header className="flex flex-col gap-0.5">
            <h3 className="text-lg font-bold leading-snug text-foreground">{title}</h3>
            <span className="text-sm text-muted">{reference}</span>
          </header>
          <TeachingPart label="A cena" text={scene} />
          <TeachingPart label="O que isso simboliza" text={symbol} />
          <div className="flex flex-col gap-1 rounded-xl bg-accent-soft p-4">
            <h4 className="text-sm font-bold text-foreground">Sabedoria</h4>
            <p className="text-lg font-medium leading-relaxed text-foreground">{wisdom}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function TeachingPart({ label, text }: { label: string; text: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h4 className="text-sm font-bold text-accent">{label}</h4>
      <p className="leading-relaxed text-foreground">{text}</p>
    </div>
  );
}

// Versículo-chave com o texto da ACF vindo do banco. Sem o texto, mostra
// só a referência — a página não cai.
export async function KeyVerse({ verse }: { verse: MapVerse }) {
  let text: string | undefined;
  try {
    const verses = await getVersesByRefs([verse]);
    text = verses.get(`${verse.book}.${verse.chapter}.${verse.verse}`);
  } catch (error) {
    console.error("[MAPA] falha ao buscar versículo-chave:", error);
  }

  return (
    <blockquote className="flex flex-col gap-1 rounded-2xl border-l-4 border-accent bg-accent-soft/50 px-4 py-3">
      <span className="text-xs font-semibold uppercase tracking-wide text-accent">
        Versículo-chave
      </span>
      {text && <p className="italic leading-relaxed text-foreground">“{text}”</p>}
      <span className="text-sm font-semibold text-foreground">{verse.label} (ACF)</span>
    </blockquote>
  );
}

type NavItem = { href: string; title: string };

export function PreviousNext({
  label,
  previous,
  next,
}: {
  label: string;
  previous?: NavItem;
  next?: NavItem;
}) {
  return (
    <nav aria-label={label} className="grid grid-cols-2 gap-3">
      {previous ? (
        <Link
          href={previous.href}
          className="flex flex-col gap-0.5 rounded-2xl border border-card-border bg-card p-3"
        >
          <span className="text-xs text-muted">← Anterior</span>
          <span className="text-sm font-semibold text-foreground">{previous.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={next.href}
          className="flex flex-col items-end gap-0.5 rounded-2xl border border-card-border bg-card p-3 text-right"
        >
          <span className="text-xs text-muted">Próximo →</span>
          <span className="text-sm font-semibold text-foreground">{next.title}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

// Card de lista com a ilustração à esquerda.
export function StudyLinkCard({
  href,
  image,
  title,
  kicker,
  summary,
  cta,
}: {
  href: string;
  image: string;
  title: string;
  kicker: string;
  summary: string;
  cta?: string;
}) {
  return (
    <Link
      href={href}
      className="flex min-h-28 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm transition-colors hover:border-accent/60"
    >
      <div className="relative w-28 shrink-0 sm:w-36">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 640px) 176px, 112px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-3">
        <h3 className="text-base font-bold text-foreground">{title}</h3>
        <span className="text-xs font-semibold text-accent">{kicker}</span>
        <p className="text-sm leading-snug text-foreground">{summary}</p>
        {cta && <span className="text-sm font-semibold text-primary">{cta}</span>}
      </div>
    </Link>
  );
}
