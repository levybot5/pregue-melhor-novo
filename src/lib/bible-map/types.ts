// Referência de um versículo no banco (ACF) + como ela aparece na tela.
// O texto do versículo nunca mora nos arquivos de dados: vem do banco.
export type MapVerse = { book: string; chapter: number; verse: number; label: string };

// Um ensinamento completo, para quem nunca leu a história:
// [título, onde está na Bíblia, a cena, o que ela simboliza, a sabedoria].
export type Teaching = [
  title: string,
  reference: string,
  scene: string,
  symbol: string,
  wisdom: string,
];
