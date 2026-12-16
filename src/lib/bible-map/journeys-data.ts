import type { MapVerse } from "./types";

// Viagens de Paulo (Mapa da Bíblia). Texto autoral do Pregue Melhor;
// datas aproximadas. A rota segue os lugares citados em Atos; o traçado
// entre um ponto e outro é esquemático.
export type JourneyStop = {
  place: string;
  // [longitude, latitude] do sítio antigo.
  at: [number, number];
  passage: string;
  text: string;
  // Desloca o número no mapa quando duas cidades ficam muito próximas.
  nudge?: [number, number];
  // Pontos de passagem antes de chegar aqui (só no traçado): mar ou cidades
  // já visitadas no caminho de volta.
  via?: [number, number][];
};

export type Journey = {
  id: string;
  title: string;
  date: string;
  passage: string;
  companions: string;
  summary: string;
  story: string[];
  stops: JourneyStop[];
  // Pontos depois da última parada listada (volta para casa), só no traçado.
  returnPath?: [number, number][];
  letters: string;
  lessons: string[];
  verse: MapVerse;
};

const ANTIOQUIA: [number, number] = [36.16, 36.2];

export const JOURNEYS: Journey[] = [
  {
    id: "primeira",
    title: "Primeira viagem",
    date: "c. 46–48 d.C.",
    passage: "Atos 13–14",
    companions: "Barnabé e João Marcos (até Perge)",
    summary: "De Antioquia a Chipre e ao sul da Ásia Menor, abrindo a porta da fé aos gentios.",
    story: [
      "A igreja de Antioquia orava e jejuava quando o Espírito Santo pediu que separassem Barnabé e Saulo. A viagem não nasceu de um plano de expansão, mas de um culto.",
      "Eles passaram por Chipre, terra de Barnabé, e subiram as montanhas da Ásia Menor. João Marcos voltou no meio do caminho. Nas sinagogas, alguns creram e outros se enfureceram, e Paulo passou a se dirigir também aos gentios.",
      "Em Listra, a multidão quis adorá-los como deuses e, pouco depois, apedrejou Paulo e o largou como morto. Ele se levantou e, no dia seguinte, seguiu viagem. Na volta, passaram pelas mesmas cidades para fortalecer os irmãos.",
    ],
    stops: [
      { place: "Antioquia da Síria", at: ANTIOQUIA, passage: "Atos 13:1–3", text: "A igreja ora, impõe as mãos e envia." },
      { place: "Salamina, em Chipre", at: [33.9, 35.18], passage: "Atos 13:5", text: "Pregam nas sinagogas da ilha." },
      { place: "Pafos, em Chipre", at: [32.41, 34.76], passage: "Atos 13:6–12", text: "O governador Sérgio Paulo crê, apesar da oposição do mágico Elimas." },
      { place: "Perge", at: [30.85, 36.96], passage: "Atos 13:13", text: "João Marcos deixa o grupo e volta para Jerusalém." },
      { place: "Antioquia da Pisídia", at: [31.19, 38.31], passage: "Atos 13:14–52", text: "Grande sermão na sinagoga. Muitos gentios creem, e os missionários são expulsos." },
      { place: "Icônio", at: [32.48, 37.87], passage: "Atos 14:1–6", text: "A cidade se divide, e eles fogem de um apedrejamento." },
      { place: "Listra", at: [32.34, 37.58], passage: "Atos 14:8–20", text: "Um homem coxo anda. Paulo é apedrejado e sobrevive.", nudge: [-5, 5] },
      { place: "Derbe", at: [33.36, 37.35], passage: "Atos 14:20–21", text: "Muitos discípulos. Dali, eles voltam pelo mesmo caminho, animando as igrejas." },
      { place: "Atália", at: [30.7, 36.88], passage: "Atos 14:25–26", text: "Porto de onde navegam de volta para Antioquia.", nudge: [-8, 4], via: [[32.34, 37.58], [32.48, 37.87], [31.19, 38.31], [30.85, 36.96]] },
    ],
    returnPath: [[31.5, 35.9], ANTIOQUIA],
    letters: "Gálatas pode ter sido escrita pouco depois desta viagem, para igrejas desta região.",
    lessons: [
      "Missão nasce em uma igreja que ora.",
      "Voltar para cuidar é tão importante quanto chegar para pregar.",
      "Aplauso e pedrada podem vir da mesma multidão.",
    ],
    verse: { book: "atos", chapter: 13, verse: 2, label: "Atos 13:2" },
  },
  {
    id: "segunda",
    title: "Segunda viagem",
    date: "c. 49–52 d.C.",
    passage: "Atos 15:36 a 18:22",
    companions: "Silas, Timóteo e Lucas",
    summary: "O evangelho entra na Europa: Filipos, Tessalônica, Atenas e Corinto.",
    story: [
      "Paulo e Barnabé discordaram sobre levar João Marcos de novo e se separaram. Paulo seguiu com Silas, por terra, visitando as igrejas. Em Listra, Timóteo se juntou a eles.",
      "Duas vezes o Espírito fechou o caminho que eles queriam tomar. Em Trôade, Paulo teve a visão de um homem da Macedônia pedindo ajuda, e o grupo atravessou o mar. Em Filipos, Lídia creu, e Paulo e Silas foram açoitados e presos. À meia-noite, cantavam; um terremoto abriu as portas, e o carcereiro se converteu com toda a casa.",
      "Vieram Tessalônica, Bereia e Atenas, onde Paulo falou do Deus desconhecido. Em Corinto, ficou um ano e meio, fazendo tendas com Áquila e Priscila e formando uma igreja.",
    ],
    stops: [
      { place: "Antioquia da Síria", at: ANTIOQUIA, passage: "Atos 15:36–41", text: "Paulo parte com Silas; Barnabé vai a Chipre com Marcos." },
      { place: "Derbe", at: [33.36, 37.35], passage: "Atos 16:1", text: "Visita às igrejas da primeira viagem.", nudge: [4, 5] },
      { place: "Listra", at: [32.34, 37.58], passage: "Atos 16:1–3", text: "Timóteo entra na equipe." },
      { place: "Trôade", at: [26.16, 39.75], passage: "Atos 16:8–10", text: "A visão do homem da Macedônia. Lucas passa a acompanhar o grupo." },
      { place: "Filipos", at: [24.28, 41.01], passage: "Atos 16:12–40", text: "Lídia, a prisão, o louvor à meia-noite e o carcereiro." },
      { place: "Tessalônica", at: [22.94, 40.64], passage: "Atos 17:1–9", text: "Três sábados na sinagoga e um tumulto na cidade." },
      { place: "Bereia", at: [22.2, 40.52], passage: "Atos 17:10–14", text: "Examinavam todos os dias as Escrituras para conferir o que ouviam.", nudge: [-5, 5] },
      { place: "Atenas", at: [23.73, 37.98], passage: "Atos 17:15–34", text: "O discurso no Areópago sobre o Deus desconhecido.", nudge: [6, 3] },
      { place: "Corinto", at: [22.88, 37.91], passage: "Atos 18:1–17", text: "Dezoito meses de trabalho com Áquila e Priscila.", nudge: [-5, 4] },
      { place: "Éfeso", at: [27.34, 37.94], passage: "Atos 18:19–21", text: "Parada rápida, com a promessa de voltar." },
      { place: "Cesareia", at: [34.89, 32.5], passage: "Atos 18:22", text: "Desembarca, saúda a igreja e sobe de volta a Antioquia.", via: [[26.9, 36.9], [28.4, 35.8], [31.5, 34.2]] },
    ],
    returnPath: [ANTIOQUIA],
    letters: "1 e 2 Tessalonicenses, escritas de Corinto.",
    lessons: [
      "Uma porta fechada pode ser direção de Deus.",
      "Louvar na prisão também é pregar.",
      "Servos de Deus podem discordar, e Deus continua trabalhando. Anos depois, Paulo pediu a ajuda de Marcos.",
    ],
    verse: { book: "atos", chapter: 16, verse: 9, label: "Atos 16:9" },
  },
  {
    id: "terceira",
    title: "Terceira viagem",
    date: "c. 53–57 d.C.",
    passage: "Atos 18:23 a 21:17",
    companions: "Timóteo, Tito, Lucas, Erasto e outros",
    summary: "Cerca de três anos em Éfeso e uma despedida emocionada rumo a Jerusalém.",
    story: [
      "Paulo atravessou a Ásia Menor fortalecendo os discípulos e chegou a Éfeso, uma das maiores cidades do império. Ali ensinou todos os dias na escola de Tirano, e a Palavra se espalhou por toda a província.",
      "Gente que praticava magia queimou os próprios livros. A venda de imagens da deusa Diana caiu, e o ourives Demétrio provocou um tumulto que encheu o teatro. Paulo seguiu para a Macedônia e para a Grécia, organizando a oferta para os pobres de Jerusalém.",
      "Na volta, em Trôade, pregou até a meia-noite, e o jovem Êutico caiu da janela e foi restaurado à vida. Em Mileto, despediu-se dos presbíteros de Éfeso com lágrimas, sabendo que o esperavam prisões em Jerusalém.",
    ],
    stops: [
      { place: "Antioquia da Síria", at: ANTIOQUIA, passage: "Atos 18:23", text: "Parte por terra, pela Galácia e pela Frígia." },
      { place: "Éfeso", at: [27.34, 37.94], passage: "Atos 19", text: "Base da viagem por cerca de três anos, até o tumulto dos ourives.", nudge: [5, -4] },
      { place: "Filipos", at: [24.28, 41.01], passage: "Atos 20:1–6", text: "Encoraja as igrejas da Macedônia, na ida e na volta.", via: [[26.2, 38.6], [25.9, 39.7]] },
      { place: "Corinto", at: [22.88, 37.91], passage: "Atos 20:2–3", text: "Três meses na Grécia, quando escreve aos romanos." },
      { place: "Trôade", at: [26.16, 39.75], passage: "Atos 20:6–12", text: "Êutico cai da janela e é restaurado.", via: [[22.94, 40.64], [24.28, 41.01]] },
      { place: "Mileto", at: [27.28, 37.53], passage: "Atos 20:17–38", text: "A despedida dos presbíteros de Éfeso.", nudge: [-5, 5], via: [[26.1, 38.6], [26.8, 37.8]] },
      { place: "Pátara", at: [29.31, 36.26], passage: "Atos 21:1–2", text: "Troca de navio, rumo à Fenícia.", via: [[27.2, 36.8], [28.3, 36.5]] },
      { place: "Tiro", at: [35.2, 33.27], passage: "Atos 21:3–6", text: "Os discípulos oram de joelhos na praia.", nudge: [4, -4], via: [[32.0, 34.2]] },
      { place: "Cesareia", at: [34.89, 32.5], passage: "Atos 21:8–14", text: "Na casa de Filipe, Ágabo avisa sobre a prisão.", nudge: [-6, 0] },
      { place: "Jerusalém", at: [35.23, 31.78], passage: "Atos 21:15–36", text: "Chega com a oferta e é preso no Templo." },
    ],
    letters: "1 e 2 Coríntios (de Éfeso e da Macedônia) e Romanos (de Corinto).",
    lessons: [
      "Ficar e ensinar com paciência também é obra missionária.",
      "Quando o evangelho entra, mexe até com o bolso da cidade.",
      "Amar a igreja inclui saber se despedir e confiá-la a Deus.",
    ],
    verse: { book: "atos", chapter: 20, verse: 24, label: "Atos 20:24" },
  },
  {
    id: "roma",
    title: "Viagem a Roma",
    date: "c. 59–62 d.C.",
    passage: "Atos 27–28",
    companions: "Lucas e Aristarco",
    summary: "Preso, em meio a tempestade e naufrágio, Paulo chega ao coração do império.",
    story: [
      "Depois de dois anos preso em Cesareia, Paulo usou o seu direito de cidadão romano e apelou para César. Embarcou como prisioneiro, sob a guarda do centurião Júlio. Em Creta, avisou que seguir viagem era perigoso, mas não o ouviram.",
      "Veio um vento violento, e durante catorze dias o navio ficou à deriva. Quando todos perderam a esperança, Paulo contou que um anjo lhe garantira a vida dos duzentos e setenta e seis a bordo. Ele deu graças e partiu o pão diante de todos.",
      "O navio se quebrou perto de Malta, e todos chegaram vivos à praia. Três meses depois, seguiram para Roma. Ali, em uma casa alugada e vigiado por um soldado, Paulo recebeu quem o procurava e pregou por dois anos, sem impedimento.",
    ],
    stops: [
      { place: "Cesareia", at: [34.89, 32.5], passage: "Atos 27:1–2", text: "Embarca como prisioneiro que apelou para César." },
      { place: "Sidom", at: [35.37, 33.56], passage: "Atos 27:3", text: "O centurião permite que ele visite os amigos." },
      { place: "Mirra", at: [29.98, 36.26], passage: "Atos 27:5–6", text: "Passam para um navio de Alexandria que ia à Itália.", via: [[34.8, 35.9], [32.5, 35.8]] },
      { place: "Bons Portos, em Creta", at: [24.8, 34.93], passage: "Atos 27:8–12", text: "Paulo avisa do perigo, mas decidem continuar.", via: [[27.3, 36.6], [26.5, 35.1]] },
      { place: "Malta", at: [14.4, 35.95], passage: "Atos 27:39 a 28:10", text: "Naufrágio, a víbora e a cura do pai de Públio." },
      { place: "Siracusa", at: [15.29, 37.06], passage: "Atos 28:12", text: "Três dias de parada na Sicília.", nudge: [4, 2] },
      { place: "Régio", at: [15.65, 38.11], passage: "Atos 28:13", text: "Esperam o vento sul para continuar.", nudge: [5, -2] },
      { place: "Putéoli", at: [14.12, 40.82], passage: "Atos 28:13–14", text: "Encontram irmãos e ficam com eles sete dias." },
      { place: "Roma", at: [12.5, 41.9], passage: "Atos 28:16–31", text: "Dois anos de prisão domiciliar, pregando com liberdade." },
    ],
    letters: "Efésios, Filipenses, Colossenses e Filemom, tradicionalmente ligadas a esta prisão.",
    lessons: [
      "Deus cumpre a promessa, mesmo quando o navio não chega inteiro.",
      "Em uma crise, uma pessoa que confia em Deus pode dar coragem a todas.",
      "O pregador pode estar preso; a Palavra, não.",
    ],
    verse: { book: "atos", chapter: 27, verse: 25, label: "Atos 27:25" },
  },
];
