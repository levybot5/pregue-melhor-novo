import { BIBLE_BOOKS, type BibleBook } from "@/lib/bible/books-data";
import { BOOKS_AT } from "./books-at";
import { BOOKS_NT } from "./books-nt";
import type { MapVerse } from "./types";

// Mapa dos Livros (Mapa da Bíblia): nome, ordem e número de capítulos vêm
// de BIBLE_BOOKS; aqui ficam só os grupos e o estudo de cada livro.
export type BookStudy = {
  author: string;
  date: string;
  theme: string;
  summary: string;
  about: string[];
  // [capítulos, assunto]. Livro de um capítulo só usa "v. 1–9".
  outline: [string, string][];
  // Como o livro aponta para Jesus.
  christ: string;
  // Ideia central para pregar.
  preach: string;
  verse: MapVerse;
};

export type BookGroup = {
  id: string;
  title: string;
  description: string;
  // Slug do primeiro e do último livro do grupo, na ordem da Bíblia.
  first: string;
  last: string;
  color: string;
};

export const BOOK_GROUPS: BookGroup[] = [
  {
    id: "pentateuco",
    title: "Pentateuco",
    description: "Os cinco livros da Lei: origens, aliança e caminhada.",
    first: "genesis",
    last: "deuteronomio",
    color: "bg-amber-600",
  },
  {
    id: "historicos",
    title: "Históricos",
    description: "Da conquista de Canaã ao retorno do exílio.",
    first: "josue",
    last: "ester",
    color: "bg-orange-700",
  },
  {
    id: "poeticos",
    title: "Poéticos e Sabedoria",
    description: "Oração, sofrimento, sabedoria e amor.",
    first: "jo",
    last: "cantares",
    color: "bg-rose-600",
  },
  {
    id: "profetas-maiores",
    title: "Profetas Maiores",
    description: "Os livros proféticos mais longos, com Lamentações.",
    first: "isaias",
    last: "daniel",
    color: "bg-violet-600",
  },
  {
    id: "profetas-menores",
    title: "Profetas Menores",
    description: "Doze livros mais curtos, não menos importantes.",
    first: "oseias",
    last: "malaquias",
    color: "bg-indigo-600",
  },
  {
    id: "evangelhos",
    title: "Evangelhos",
    description: "A vida, a morte e a ressurreição de Jesus em quatro retratos.",
    first: "mateus",
    last: "joao",
    color: "bg-blue-600",
  },
  {
    id: "historico-nt",
    title: "História da Igreja",
    description: "De Jerusalém a Roma, no poder do Espírito.",
    first: "atos",
    last: "atos",
    color: "bg-sky-700",
  },
  {
    id: "cartas-paulo",
    title: "Cartas de Paulo",
    description: "Treze cartas a igrejas e a pessoas.",
    first: "romanos",
    last: "filemom",
    color: "bg-teal-700",
  },
  {
    id: "cartas-gerais",
    title: "Hebreus e Cartas Gerais",
    description: "Mensagens para cristãos sob pressão.",
    first: "hebreus",
    last: "judas",
    color: "bg-emerald-700",
  },
  {
    id: "profecia-nt",
    title: "Profecia",
    description: "A vitória final de Cristo.",
    first: "apocalipse",
    last: "apocalipse",
    color: "bg-red-700",
  },
];

export const BOOK_STUDIES: Record<string, BookStudy> = { ...BOOKS_AT, ...BOOKS_NT };

const indexOfBook = (slug: string) => BIBLE_BOOKS.findIndex((b) => b.slug === slug);

export function booksOfGroup(group: BookGroup): BibleBook[] {
  return BIBLE_BOOKS.slice(indexOfBook(group.first), indexOfBook(group.last) + 1);
}

export function groupOfBook(slug: string): BookGroup | undefined {
  const index = indexOfBook(slug);
  return BOOK_GROUPS.find((g) => index >= indexOfBook(g.first) && index <= indexOfBook(g.last));
}
