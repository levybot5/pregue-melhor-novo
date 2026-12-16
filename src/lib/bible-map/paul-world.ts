import type { StudyNote } from "./types";

// O mundo de Paulo: pano de fundo das quatro viagens e linha da vida.
// Texto autoral do Pregue Melhor; datas aproximadas.

export const PAUL_INTRO = [
  "Em cerca de trinta anos, a notícia de um crucificado saiu de uma província distante e chegou à capital do império. Boa parte dessa história passa por um homem que tinha jurado acabar com ela.",
  "Paulo nasceu entre três mundos. Era judeu de formação rigorosa, falava e escrevia em grego e tinha cidadania romana. Deus usou os três. Aqui você acompanha as viagens por dentro: as cidades, os deuses, os medos e as pessoas do caminho.",
];

export const PAUL_WORLD: StudyNote[] = [
  [
    "Estradas e mar",
    "Roma ligou o império com estradas de pedra, marcos de distância e postos de parada. A pé, fazia-se de 25 a 30 quilômetros por dia. De navio era mais rápido e mais perigoso: entre novembro e março, quase ninguém navegava.",
  ],
  [
    "Uma língua em comum",
    "Alexandre tinha espalhado o grego três séculos antes. Paulo podia falar em Antioquia, Atenas ou Roma e ser entendido. As Escrituras já estavam traduzidas para o grego, e é essa tradução que ele mais cita.",
  ],
  [
    "A sinagoga",
    "Havia comunidades judaicas em quase toda cidade grande. Ali estavam judeus que conheciam a promessa e gentios que admiravam o Deus de Israel. Foi dessa porta que saíram os primeiros convertidos e também os primeiros opositores.",
  ],
  [
    "Muitos deuses em cada esquina",
    "Cada cidade tinha o seu protetor. Havia deuses para a colheita, o parto, a viagem e o comércio. Cultos de mistério, como os de Ísis e Dionísio, prometiam proteção e vida após a morte. Dizer que só um é Deus ofendia a cidade inteira.",
  ],
  [
    "César é Senhor",
    "Templos do imperador ficavam no centro das cidades. Ele era chamado de senhor, salvador e filho de um deus. Quando Paulo usa essas palavras para Jesus, todos entendiam o tamanho da afirmação.",
  ],
  [
    "Ser cidadão romano",
    "Uma minoria tinha esse direito. O cidadão não podia ser açoitado sem julgamento nem crucificado, e podia apelar ao imperador. Paulo só usa o direito quando isso ajuda a missão ou protege os irmãos.",
  ],
  [
    "A igreja nas casas",
    "Não havia templos cristãos. Reuniam-se em salas de casas ou em andares alugados, com vinte a quarenta pessoas. Senhor e escravo comiam à mesma mesa, algo que quase não se via em outro lugar.",
  ],
  [
    "Como nascia uma carta",
    "Paulo ditava a um escrevente, como Tércio, que assina em Romanos 16:22. O papiro era caro. No fim, ele escrevia uma saudação com a própria mão. Não havia correio para o povo: um amigo levava a carta, lia em voz alta e explicava.",
  ],
];

// [data, acontecimento]
export const PAUL_LIFE: [string, string][] = [
  ["c. 5 d.C.", "Nasce em Tarso, na Cilícia, cidadão romano e da tribo de Benjamim."],
  ["c. 20–30", "Estuda em Jerusalém com o mestre Gamaliel."],
  ["c. 33–34", "Aprova a morte de Estêvão e persegue a Igreja. Encontra Jesus no caminho de Damasco."],
  ["c. 34–37", "Arábia e Damasco. Foge em um cesto e visita Pedro em Jerusalém por quinze dias."],
  ["c. 37–45", "Anos quase sem registro, na Síria e na Cilícia. Barnabé o busca em Tarso."],
  ["c. 46–48", "Primeira viagem missionária."],
  ["c. 49", "Concílio de Jerusalém: os gentios não precisam se tornar judeus."],
  ["c. 49–52", "Segunda viagem. O evangelho chega à Europa."],
  ["c. 53–57", "Terceira viagem. Quase três anos em Éfeso."],
  ["c. 57–59", "Preso em Jerusalém e levado a Cesareia, onde espera dois anos."],
  ["c. 59–60", "Viagem a Roma, tempestade e naufrágio em Malta."],
  ["c. 60–62", "Prisão domiciliar em Roma e as cartas da prisão."],
  ["c. 62–67", "Segundo a tradição: solto, novas viagens, nova prisão e morte no tempo de Nero."],
];
