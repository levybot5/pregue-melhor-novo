// Referência de um versículo no banco (ACF) + como ela aparece na tela.
// O texto do versículo nunca mora nos arquivos de dados: vem do banco.
export type MapVerse = { book: string; chapter: number; verse: number; label: string };

// [título, explicação]
export type StudyNote = [string, string];

// Estudo aprofundado de um livro ou personagem.
export type Panorama = {
  // O mundo da época: história, costumes e religiões ao redor.
  context: string[];
  // O lado que pouca gente vê.
  hidden: StudyNote[];
  // Símbolos e o que significam.
  symbols: StudyNote[];
};
