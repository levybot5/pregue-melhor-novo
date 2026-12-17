import { CITIES, type City } from "./cities-data";
import type { MapVerse } from "./types";

// Viagens de Paulo (Mapa da Bíblia). Texto autoral do Pregue Melhor;
// datas aproximadas. A rota segue os lugares citados em Atos; o traçado
// entre um ponto e outro é esquemático.
export type JourneyStop = {
  // Chave de CITIES; também é o endereço da página da parada.
  city: string;
  passage: string;
  // Uma linha, para a lista.
  text: string;
  // O que aconteceu ali nesta viagem.
  story: string[];
  // Onde o nome fica em relação ao número no mapa.
  label?: "left" | "right" | "top" | "bottom";
  // Desloca o número no mapa quando duas cidades ficam muito próximas.
  nudge?: [number, number];
  // Pontos de passagem antes de chegar aqui (só no traçado): mar ou cidades
  // já visitadas no caminho de volta.
  via?: [number, number][];
};

export type Journey = {
  id: string;
  title: string;
  theme: string;
  date: string;
  distance: string;
  passage: string;
  companions: string;
  summary: string;
  // Por que esta viagem aconteceu e o que estava em jogo.
  background: string[];
  story: string[];
  stops: JourneyStop[];
  // Volta para casa depois da última parada, só no traçado.
  returnPath?: [number, number][];
  aftermath: { title: string; paragraphs: string[] };
  lessons: string[];
  verse: MapVerse;
};

export const stopCity = (stop: JourneyStop): City => CITIES[stop.city];

// Traçado completo da rota, em [longitude, latitude].
export function journeyRoute(journey: Journey): [number, number][] {
  return [
    ...journey.stops.flatMap((stop) => [...(stop.via ?? []), stopCity(stop).at]),
    ...(journey.returnPath ?? []),
  ];
}

const ANTIOQUIA: [number, number] = [36.16, 36.2];

export const JOURNEYS: Journey[] = [
  {
    id: "primeira",
    title: "Primeira viagem",
    theme: "A porta da fé se abre aos gentios",
    date: "c. 46–48 d.C.",
    distance: "cerca de 2.200 km, por mar e a pé",
    passage: "Atos 13–14",
    companions: "Barnabé e João Marcos (até Perge)",
    summary: "De Antioquia a Chipre e às montanhas da Ásia Menor, abrindo a porta da fé aos gentios.",
    background: [
      "Já tinham se passado mais de dez anos desde o encontro no caminho de Damasco. Saulo tinha vivido um tempo na Arábia, escapado de Damasco em um cesto e passado anos quase esquecido em Tarso. Foi Barnabé quem o buscou e o levou para Antioquia.",
      "Até ali, o evangelho tinha se espalhado principalmente porque a perseguição empurrava os cristãos. Esta é a primeira vez que uma igreja, de propósito, escolhe pessoas e as envia. E envia os melhores que tinha.",
      "Viajar era possível por causa de Roma. As estradas eram boas, o mar tinha poucos piratas, e o grego era entendido em quase todo lugar. O mesmo império que crucificou Jesus construiu os caminhos por onde a notícia andou.",
    ],
    story: [
      "A igreja de Antioquia orava e jejuava quando o Espírito Santo pediu que separassem Barnabé e Saulo. A viagem nasceu em um culto, e não em uma reunião de planejamento.",
      "Começaram por Chipre, terra de Barnabé, e atravessaram a ilha de ponta a ponta. Em Pafos, um governador romano creu. Dali em diante, Lucas passa a escrever Paulo e Barnabé, e não mais Barnabé e Saulo. A liderança mudou de mãos, e Barnabé não disputou.",
      "No continente, João Marcos voltou para casa. Os dois subiram as montanhas e seguiram um padrão: primeiro a sinagoga, depois os gentios, depois o conflito. Foram expulsos de uma cidade, fugiram de outra e, em Listra, Paulo foi apedrejado.",
      "Chegando a Derbe, o caminho curto para casa estava à frente. Eles voltaram por onde tinham sido perseguidos, animaram os novos irmãos e deixaram líderes em cada igreja. Só então navegaram para Antioquia e contaram tudo o que Deus tinha feito.",
    ],
    stops: [
      {
        city: "antioquia-da-siria",
        passage: "Atos 13:1–3",
        text: "A igreja ora, impõe as mãos e envia os seus melhores líderes.",
        label: "top",
        story: [
          "Cinco profetas e mestres lideravam a igreja. Enquanto serviam ao Senhor e jejuavam, veio a direção do Espírito Santo: separar Barnabé e Saulo. Não houve detalhes, nem rota, nem prazo.",
          "A igreja jejuou, orou, impôs as mãos e os deixou ir. O gesto dizia: vocês vão em nosso lugar, e nós vamos com vocês.",
        ],
      },
      {
        city: "salamina",
        passage: "Atos 13:4–5",
        text: "Primeira parada: as sinagogas da ilha de Barnabé.",
        label: "right",
        story: [
          "Desembarcaram depois de uma travessia de cerca de duzentos quilômetros e foram direto às sinagogas. Esse seria o método de Paulo em quase todas as cidades: começar por quem já conhecia as Escrituras e esperava o Messias.",
          "João Marcos estava com eles como auxiliar. Lucas não registra nenhum resultado em Salamina. Nem toda parada tem uma história de vitória para contar.",
        ],
      },
      {
        city: "pafos",
        passage: "Atos 13:6–12",
        text: "O procônsul Sérgio Paulo crê, apesar da oposição do mágico Elimas.",
        label: "bottom",
        story: [
          "O governador romano, descrito como homem prudente, quis ouvir a Palavra. Elimas, o seu conselheiro, tentou afastá-lo da fé. Paulo, cheio do Espírito, anunciou que ele ficaria cego por algum tempo.",
          "A escuridão caiu sobre o mágico, e o procônsul creu. Lucas faz questão de dizer o que mais o impressionou: a doutrina do Senhor, e não só o milagre.",
        ],
      },
      {
        city: "perge",
        passage: "Atos 13:13",
        text: "João Marcos deixa o grupo e volta para Jerusalém.",
        label: "right",
        story: [
          "Lucas conta a saída de Marcos em meia frase, sem explicar. Mais tarde saberemos que Paulo considerou aquilo um abandono (Atos 15:38).",
          "Os dois que ficaram encararam a subida das montanhas. Paulo diz aos gálatas que lhes pregou por causa de uma fraqueza da carne (Gálatas 4:13). Alguns estudiosos imaginam que ele adoeceu nesse litoral úmido e procurou o ar mais seco das alturas.",
        ],
      },
      {
        city: "antioquia-da-pisidia",
        passage: "Atos 13:14–52",
        text: "O primeiro grande sermão de Paulo e a virada para os gentios.",
        label: "right",
        story: [
          "No sábado, depois da leitura da Lei e dos Profetas, convidaram os visitantes a falar. Paulo contou a história de Israel, do Egito até Davi, e chegou a Jesus: morto, sepultado e ressuscitado. Por Ele se anuncia o perdão que a Lei não conseguia dar.",
          "No sábado seguinte, quase toda a cidade apareceu. A inveja falou mais alto, e vieram os insultos. Paulo e Barnabé declararam que se voltariam para os gentios, que se alegraram. Foram expulsos, mas a Palavra já tinha corrido pela região.",
        ],
      },
      {
        city: "iconio",
        passage: "Atos 14:1–7",
        text: "A cidade se divide, e eles fogem de um apedrejamento.",
        label: "right",
        story: [
          "Falaram de tal modo que uma grande multidão creu, tanto de judeus como de gregos. Mesmo com a oposição, ficaram ali bastante tempo, falando com ousadia.",
          "Quando souberam de um plano para apedrejá-los, saíram. Coragem não é ficar em todo lugar a qualquer preço. Eles sabiam a hora de resistir e a hora de partir.",
        ],
      },
      {
        city: "listra",
        passage: "Atos 14:8–20",
        text: "De deuses a apedrejados no mesmo lugar.",
        label: "left",
        nudge: [-4, 4],
        story: [
          "Paulo viu um homem que nunca tinha andado e percebeu que ele tinha fé. Mandou que se levantasse, e ele saltou. A multidão gritou, na língua local, que os deuses tinham descido. O sacerdote de Júpiter trouxe touros enfeitados para o sacrifício.",
          "Os dois rasgaram as roupas e correram para o meio do povo: somos homens como vocês. Pouco depois, adversários vindos de outras cidades viraram a multidão. Paulo foi apedrejado e arrastado para fora como morto.",
          "Os discípulos o rodearam, ele se levantou e entrou de novo na cidade. No dia seguinte, andou cerca de cem quilômetros até Derbe.",
        ],
      },
      {
        city: "derbe",
        passage: "Atos 14:20–23",
        text: "Muitos discípulos e a decisão de voltar pelo caminho difícil.",
        label: "right",
        story: [
          "É a única cidade da viagem em que não há registro de perseguição. Muitos se tornaram discípulos.",
          "Dali eles deram meia-volta. Passaram por Listra, Icônio e Antioquia, as cidades que os tinham expulsado, para dizer aos irmãos que por muitas tribulações nos importa entrar no reino de Deus. Em cada igreja, escolheram presbíteros com oração e jejum.",
        ],
      },
      {
        city: "atalia",
        passage: "Atos 14:24–28",
        text: "O porto da volta e o relatório à igreja que enviou.",
        label: "bottom",
        nudge: [-5, 4],
        via: [[32.34, 37.58], [32.48, 37.87], [31.19, 38.31], [30.85, 36.96]],
        story: [
          "Pregaram em Perge, onde na ida não há registro de pregação, e desceram até o porto. Navegaram para Antioquia, de onde tinham sido entregues à graça de Deus.",
          "Reuniram a igreja e contaram o que Deus tinha feito por meio deles e como tinha aberto aos gentios a porta da fé. O sujeito da frase é Deus, e não os missionários.",
        ],
      },
    ],
    returnPath: [[31.5, 35.9], ANTIOQUIA],
    aftermath: {
      title: "O que veio depois: o Concílio de Jerusalém",
      paragraphs: [
        "Alguns ensinavam que, sem a circuncisão, ninguém podia ser salvo. Paulo e Barnabé discutiram com eles e subiram a Jerusalém. Pedro lembrou a casa de Cornélio, e Tiago concluiu que não deviam pesar sobre os gentios que se convertiam (Atos 15).",
        "A carta aos Gálatas trata desse mesmo assunto. Muitos estudiosos pensam que ela foi escrita nessa época, para as igrejas que acabamos de visitar. Outros a colocam alguns anos mais tarde.",
      ],
    },
    lessons: [
      "Missão nasce em uma igreja que ora.",
      "Voltar para cuidar é tão importante quanto chegar para pregar.",
      "Há pessoas que Deus usa abrindo a porta para outras, como Barnabé.",
    ],
    verse: { book: "atos", chapter: 14, verse: 27, label: "Atos 14:27" },
  },
  {
    id: "segunda",
    title: "Segunda viagem",
    theme: "O evangelho entra na Europa",
    date: "c. 49–52 d.C.",
    distance: "cerca de 4.500 km",
    passage: "Atos 15:36 a 18:22",
    companions: "Silas, Timóteo, Lucas e, depois, Áquila e Priscila",
    summary: "O evangelho entra na Europa: Filipos, Tessalônica, Atenas e Corinto.",
    background: [
      "A viagem começa com uma briga. Barnabé queria levar João Marcos de novo, e Paulo não aceitou. O desentendimento foi tão forte que os dois amigos se separaram (Atos 15:39). Lucas não esconde nem diz quem estava certo.",
      "De uma equipe, saíram duas. Barnabé foi com Marcos para Chipre, e Paulo escolheu Silas, líder de Jerusalém e, como ele, cidadão romano.",
      "O plano era simples: visitar as igrejas já plantadas. O que aconteceu foi outra coisa. Duas portas fechadas e uma visão mudaram a história do Ocidente.",
    ],
    story: [
      "Paulo e Silas foram por terra, passando pela Síria e pela Cilícia. Em Listra, convidaram Timóteo. Tentaram ir para a Ásia, e o Espírito não deixou. Tentaram a Bitínia, e o Espírito de Jesus não permitiu. Sobrou descer até o mar.",
      "Em Trôade, Paulo viu um homem da Macedônia pedindo: passa e ajuda-nos. Em dois dias estavam do outro lado. Em Filipos, uma comerciante creu, uma escrava foi liberta, e os missionários acabaram açoitados e presos. À meia-noite, cantavam. Um terremoto abriu as portas, e o carcereiro fez a pergunta que atravessa os séculos: que é necessário que eu faça para me salvar?",
      "Em Tessalônica houve tumulto. Em Bereia, gente que examinava as Escrituras. Em Atenas, Paulo ficou revoltado com a cidade cheia de ídolos e falou no conselho dos filósofos.",
      "Chegou a Corinto em fraqueza, em temor e em grande tremor, como ele mesmo conta (1 Coríntios 2:3). Ali encontrou Áquila e Priscila, trabalhou com as mãos e ouviu de Deus que não temesse, porque Ele tinha muito povo naquela cidade. Ficou um ano e meio.",
    ],
    stops: [
      {
        city: "antioquia-da-siria",
        passage: "Atos 15:36–41",
        text: "Uma separação dolorosa e uma nova equipe.",
        label: "top",
        story: [
          "Paulo propôs a Barnabé visitar de novo os irmãos. Barnabé queria dar outra chance a João Marcos, seu parente. Paulo achava que quem tinha largado a obra não devia ir.",
          "Nenhum dos dois cedeu. Barnabé partiu com Marcos. Paulo escolheu Silas, e os irmãos o recomendaram à graça do Senhor.",
        ],
      },
      {
        city: "derbe",
        passage: "Atos 16:1",
        text: "De volta às igrejas da primeira viagem.",
        label: "bottom",
        nudge: [3, 4],
        story: [
          "Desta vez Paulo chega por terra, atravessando os Portões da Cilícia, uma passagem estreita nas montanhas do Tauro, por onde também passou o exército de Alexandre.",
          "Ele leva as decisões do concílio de Jerusalém: os gentios não precisavam se tornar judeus para serem salvos. Era uma notícia de alívio.",
        ],
      },
      {
        city: "listra",
        passage: "Atos 16:1–5",
        text: "Timóteo entra na equipe, na cidade em que Paulo foi apedrejado.",
        label: "top",
        story: [
          "Timóteo tinha bom testemunho dos irmãos. Por causa dos judeus da região, que sabiam que o pai dele era grego, Paulo o circuncidou.",
          "Parece contradição, porque o concílio tinha acabado de dizer que a circuncisão não era necessária para a salvação. Não era por salvação. Era para que Timóteo pudesse entrar nas sinagogas sem escândalo.",
        ],
      },
      {
        city: "troade",
        passage: "Atos 16:6–11",
        text: "Duas portas fechadas e a visão do homem da Macedônia.",
        label: "left",
        story: [
          "Depois de centenas de quilômetros sem permissão para pregar onde queriam, chegaram ao mar. À noite, Paulo teve a visão. O grupo conversou e concluiu que Deus os chamava para lá.",
          "O texto diz \"concluindo\". Houve visão, e houve também conversa e decisão em equipe.",
        ],
      },
      {
        city: "filipos",
        passage: "Atos 16:12–40",
        text: "Lídia, uma escrava liberta, o louvor à meia-noite e o carcereiro.",
        label: "right",
        story: [
          "Em um sábado, à beira do rio, Deus abriu o coração de Lídia, vendedora de púrpura. Ela foi batizada com a sua casa e insistiu para que se hospedassem com ela.",
          "Uma jovem escrava que adivinhava os seguia gritando. Quando Paulo expulsou o espírito, os donos perderam a renda e os arrastaram ao tribunal. Foram açoitados com varas e presos com os pés no tronco.",
          "Perto da meia-noite, oravam e cantavam, e os outros presos escutavam. Veio o terremoto. O carcereiro ia se matar, porque pagaria com a vida pela fuga, mas ninguém tinha saído. Naquela noite, ele lavou as feridas deles, e eles batizaram a sua família.",
        ],
      },
      {
        city: "tessalonica",
        passage: "Atos 17:1–9",
        text: "Três sábados na sinagoga e um tumulto na cidade.",
        label: "top",
        nudge: [-3, -5],
        story: [
          "Paulo argumentou com base nas Escrituras que o Cristo tinha de padecer e ressuscitar. Alguns judeus creram, com muitos gregos e várias mulheres de posição.",
          "Os opositores juntaram desocupados da praça, atacaram a casa de Jasom e gritaram que aqueles homens tinham alvoroçado o mundo. À noite, os irmãos mandaram Paulo e Silas embora.",
        ],
      },
      {
        city: "bereia",
        passage: "Atos 17:10–15",
        text: "Gente que examinava as Escrituras todos os dias.",
        label: "bottom",
        nudge: [-5, 3],
        story: [
          "Os judeus de Bereia receberam a Palavra de boa vontade e conferiam todos os dias se era mesmo assim. Muitos creram.",
          "Os adversários vieram de Tessalônica, a uns setenta quilômetros, só para agitar a multidão. Paulo foi levado até o mar. Silas e Timóteo ficaram.",
        ],
      },
      {
        city: "atenas",
        passage: "Atos 17:16–34",
        text: "O Deus desconhecido anunciado aos filósofos.",
        label: "bottom",
        nudge: [5, 3],
        story: [
          "Enquanto esperava os amigos, o espírito de Paulo se comovia em si mesmo, vendo a cidade entregue à idolatria. Ele conversava na sinagoga e na praça com quem aparecesse.",
          "Alguns o chamaram de paroleiro. Levado ao Areópago, começou por algo que tinha visto: um altar ao Deus desconhecido. Falou do Criador que não mora em templos feitos por mãos e que não está longe de cada um de nós.",
          "Quando falou em ressurreição, uns zombaram, outros adiaram. Alguns creram, entre eles Dionísio, membro do conselho, e uma mulher chamada Dâmaris.",
        ],
      },
      {
        city: "corinto",
        passage: "Atos 18:1–18",
        text: "Um ano e meio de trabalho, tendas e coragem renovada.",
        label: "bottom",
        nudge: [-5, 3],
        story: [
          "Paulo conheceu Áquila e Priscila, judeus expulsos de Roma pelo imperador Cláudio. Tinham a mesma profissão e foram morar e trabalhar juntos. Quando a sinagoga o rejeitou, ele passou a ensinar na casa ao lado, de Justo. Crispo, o chefe da sinagoga, creu com toda a família.",
          "À noite, o Senhor lhe disse em visão: não temas, mas fala. Levado diante do procônsul Gálio, nem precisou se defender: o romano não quis saber de questões da lei judaica.",
        ],
      },
      {
        city: "efeso",
        passage: "Atos 18:19–21",
        text: "Uma visita rápida e uma promessa de voltar.",
        label: "right",
        story: [
          "Paulo falou na sinagoga, e pediram que ficasse. Ele não aceitou, mas disse que voltaria, se Deus quisesse. Deixou ali Áquila e Priscila.",
          "Foi uma boa decisão. Os dois encontraram Apolo, pregador brilhante, mas com ensino incompleto, e o chamaram em particular para explicar melhor o caminho de Deus (Atos 18:26).",
        ],
      },
      {
        city: "cesareia",
        passage: "Atos 18:22",
        text: "Desembarque, saudação à igreja e volta a Antioquia.",
        label: "left",
        via: [[26.9, 36.9], [28.4, 35.8], [31.5, 34.2]],
        story: [
          "Ele desembarca, sobe para saudar a igreja, provavelmente em Jerusalém, e desce a Antioquia. Lucas resume mais de mil quilômetros em um versículo.",
          "Três anos antes, tinha saído para visitar igrejas na Ásia Menor. Voltou deixando comunidades cristãs na Europa.",
        ],
      },
    ],
    returnPath: [ANTIOQUIA],
    aftermath: {
      title: "As cartas desta viagem",
      paragraphs: [
        "De Corinto, Paulo escreveu 1 e 2 Tessalonicenses, com notícias, saudade e respostas sobre a volta de Jesus. Estão entre os textos mais antigos do Novo Testamento, de cerca de vinte anos depois da cruz.",
        "As igrejas de Filipos e Corinto receberiam cartas mais tarde. Filipenses é cheia de carinho. As de Corinto mostram uma igreja cheia de dons e de problemas.",
      ],
    },
    lessons: [
      "Uma porta fechada pode ser direção de Deus.",
      "O evangelho junta pessoas que a sociedade separa.",
      "Até os fortes chegam com medo a algumas cidades.",
    ],
    verse: { book: "atos", chapter: 16, verse: 9, label: "Atos 16:9" },
  },
  {
    id: "terceira",
    title: "Terceira viagem",
    theme: "Ficar, formar e se despedir",
    date: "c. 53–57 d.C.",
    distance: "cerca de 4.300 km",
    passage: "Atos 18:23 a 21:17",
    companions: "Timóteo, Tito, Lucas, Erasto, Gaio, Aristarco e outros",
    summary: "Cerca de três anos em Éfeso e uma despedida emocionada rumo a Jerusalém.",
    background: [
      "As duas primeiras viagens foram de avanço. Esta é de profundidade. Paulo passa mais tempo em uma cidade do que em toda a primeira viagem.",
      "Nero tinha acabado de se tornar imperador, em 54 d.C., e os primeiros anos dele foram tranquilos. As igrejas cresciam e, com elas, os problemas: divisões em Corinto, mestres que exigiam a Lei e acusações contra o próprio Paulo.",
      "Um projeto atravessa a viagem toda: a oferta para os cristãos pobres de Jerusalém. Para Paulo, não era só ajuda. Era a prova de que judeus e gentios formavam um só povo.",
    ],
    story: [
      "Paulo atravessou a Galácia e a Frígia fortalecendo os discípulos e chegou a Éfeso. Encontrou doze homens que só conheciam o batismo de João, e eles receberam o Espírito Santo. Ensinou três meses na sinagoga e dois anos na escola de Tirano. A Palavra se espalhou por toda a província.",
      "Houve milagres e muita oposição. Praticantes de magia queimaram os livros. Os ourives, vendo cair a venda das imagens de Diana, encheram o teatro, e a multidão gritou por quase duas horas. A maioria nem sabia por que estava ali.",
      "Depois vieram a Macedônia e a Grécia, as cartas aos coríntios e aos romanos e uma trama que mudou o caminho da volta. Em Trôade, um rapaz dormiu durante o sermão, caiu da janela e foi restaurado.",
      "Em Mileto, Paulo se despediu dos líderes de Éfeso. Disse que o Espírito lhe avisava de prisões em cada cidade e que, mesmo assim, iria. Choraram e o abraçaram. Em Jerusalém, foi preso no Templo.",
    ],
    stops: [
      {
        city: "antioquia-da-siria",
        passage: "Atos 18:23",
        text: "A última partida da igreja que o enviou.",
        label: "top",
        story: [
          "Depois de algum tempo, Paulo partiu mais uma vez, a pé, pela Galácia e pela Frígia. Era a terceira vez que visitava várias daquelas igrejas.",
          "Pelo relato de Atos, ele não voltou mais a Antioquia. Ninguém ali sabia que era a despedida.",
        ],
      },
      {
        city: "efeso",
        passage: "Atos 19",
        text: "Quase três anos de ensino, até o tumulto no teatro.",
        label: "right",
        nudge: [4, -4],
        story: [
          "Paulo ensinava todos os dias na escola de Tirano. Alguns manuscritos antigos dizem que era das onze às quatro, o horário do descanso, quando a sala ficava vazia. De manhã, fazia tendas. À tarde, formava discípulos.",
          "Por esse trabalho nasceram igrejas que ele nem visitou, como a de Colossos, fundada por Epafras. As sete igrejas do Apocalipse ficavam nessa mesma província.",
          "Quando Demétrio agitou os artesãos, o teatro se encheu. Paulo queria entrar, e os amigos não deixaram. Foi o escrivão da cidade quem acalmou o povo e disse que havia tribunais para isso.",
        ],
      },
      {
        city: "filipos",
        passage: "Atos 20:1–6",
        text: "De volta à Macedônia, entre lágrimas e boas notícias.",
        label: "top",
        via: [[26.2, 38.6], [25.9, 39.7]],
        story: [
          "Paulo seguiu para a Macedônia angustiado, esperando notícias de Corinto. Tito chegou e contou que a igreja tinha se arrependido. Dali saiu 2 Coríntios, a carta em que ele mais abre o coração.",
          "Na volta, passou a Páscoa em Filipos e embarcou depois dos dias dos pães ázimos. Lucas volta a escrever \"nós\".",
        ],
      },
      {
        city: "corinto",
        passage: "Atos 20:2–3",
        text: "Três meses de inverno, em que nasce a carta aos Romanos.",
        label: "left",
        story: [
          "Paulo passou o inverno na Grécia, hospedado por Gaio. Ditou a Tércio a carta aos Romanos. Febe, que servia na igreja de Cencreia, o porto ao lado, é recomendada na carta, e por isso se entende que foi ela quem a levou.",
          "Ia navegar direto para a Síria, mas descobriu uma trama para matá-lo. Mudou o plano e voltou por terra, pela Macedônia.",
        ],
      },
      {
        city: "troade",
        passage: "Atos 20:6–12",
        text: "Um sermão até meia-noite, uma queda e um recomeço.",
        label: "left",
        via: [[22.94, 40.64], [24.28, 41.01]],
        story: [
          "No primeiro dia da semana, reuniram-se para partir o pão. Paulo ia embora no dia seguinte e falou até meia-noite. Havia muitas lâmpadas no andar de cima.",
          "Êutico, sentado na janela, adormeceu e caiu do terceiro andar. Foi levantado morto. Paulo se inclinou, o abraçou e disse que a vida estava nele. Subiram, comeram e conversaram até o dia clarear.",
        ],
      },
      {
        city: "mileto",
        passage: "Atos 20:13–38",
        text: "A despedida dos líderes de Éfeso.",
        label: "left",
        nudge: [-4, 4],
        via: [[26.1, 38.6], [26.8, 37.8]],
        story: [
          "Enquanto o grupo foi de navio, Paulo fez sozinho, a pé, os cerca de trinta quilômetros de Trôade a Assôs. Talvez precisasse de silêncio.",
          "Em Mileto, chamou os presbíteros. É o único discurso de Atos dirigido só a cristãos. Ele lembra a própria vida entre eles, entrega a igreja aos seus cuidados e avisa sobre lobos. Depois se ajoelha e ora com todos.",
          "Houve muito choro e abraços. O que mais doeu foi ouvir que não veriam mais o seu rosto.",
        ],
      },
      {
        city: "patara",
        passage: "Atos 21:1–2",
        text: "Troca de navio, rumo à Fenícia.",
        label: "bottom",
        via: [[27.2, 36.8], [28.3, 36.5]],
        story: [
          "Lucas escreve que eles se arrancaram dos irmãos, uma palavra forte. Passaram pelas ilhas de Cós e Rodes, famosa pelo Colosso, a estátua gigante que tinha caído por causa de um terremoto mais de dois séculos antes.",
          "Em Pátara acharam um navio que ia direto à Fenícia e embarcaram.",
        ],
      },
      {
        city: "tiro",
        passage: "Atos 21:3–6",
        text: "Sete dias com os discípulos e uma oração na praia.",
        label: "right",
        via: [[32.0, 34.2]],
        story: [
          "Enquanto o navio descarregava, procuraram os discípulos e ficaram sete dias. Os irmãos, pelo Espírito, diziam a Paulo que não subisse a Jerusalém.",
          "Na despedida, todos foram com mulheres e filhos até fora da cidade, ajoelharam-se na praia e oraram.",
        ],
      },
      {
        city: "cesareia",
        passage: "Atos 21:8–14",
        text: "Ágabo amarra as próprias mãos com o cinto de Paulo.",
        label: "left",
        nudge: [-4, 0],
        story: [
          "Hospedaram-se na casa de Filipe, o evangelista, um dos sete escolhidos com Estêvão. Ele tinha quatro filhas que profetizavam.",
          "O profeta Ágabo tomou o cinto de Paulo, amarrou os próprios pés e mãos e disse que assim fariam com o dono. Todos choraram e pediram que ele não fosse. Ele respondeu que lhe partiam o coração e que estava pronto até para morrer. Então disseram: faça-se a vontade do Senhor.",
        ],
      },
      {
        city: "jerusalem",
        passage: "Atos 21:15 a 23:35",
        text: "A oferta entregue, o Templo e a prisão.",
        label: "right",
        story: [
          "Os irmãos o receberam com alegria, mas Tiago contou de um boato: Paulo ensinaria judeus a abandonar Moisés. Para desfazer isso, ele aceitou participar de um rito de purificação no Templo.",
          "Alguns judeus da Ásia o viram e gritaram que ele tinha levado gregos ao lugar santo. A cidade se alvoroçou, e o arrastaram para fora. Soldados romanos o salvaram do linchamento.",
          "Da escada da fortaleza, ele pediu para falar e contou a sua conversão em aramaico. À noite, o Senhor apareceu e disse que ele também testificaria em Roma. Mais de quarenta homens juraram matá-lo, e um sobrinho descobriu o plano.",
        ],
      },
    ],
    aftermath: {
      title: "As cartas desta viagem",
      paragraphs: [
        "De Éfeso saiu 1 Coríntios. Da Macedônia, 2 Coríntios. De Corinto, Romanos. Em cerca de dois anos, entre tumultos e estradas, Paulo escreveu três das maiores cartas do Novo Testamento.",
        "Havia outras que se perderam. Ele cita uma carta anterior aos coríntios (1 Coríntios 5:9) e outra escrita com muitas lágrimas (2 Coríntios 2:4).",
      ],
    },
    lessons: [
      "Ficar e ensinar com paciência também é obra missionária.",
      "Líderes também choram, têm medo e precisam de amigos.",
      "Obedecer a Deus às vezes é caminhar na direção do sofrimento.",
    ],
    verse: { book: "atos", chapter: 20, verse: 24, label: "Atos 20:24" },
  },
  {
    id: "roma",
    title: "Viagem a Roma",
    theme: "Preso, e mesmo assim livre",
    date: "c. 59–62 d.C.",
    distance: "cerca de 3.600 km, quase tudo por mar",
    passage: "Atos 27–28",
    companions: "Lucas e Aristarco",
    summary: "Preso, em meio a tempestade e naufrágio, Paulo chega ao coração do império.",
    background: [
      "Paulo passou dois anos preso em Cesareia. Falou diante de dois governadores, Félix e Festo, e do rei Agripa. Todos viram que não havia crime, e ninguém o soltou.",
      "Para não ser entregue a uma emboscada em Jerusalém, ele usou um direito de cidadão: apelo para César. Agripa comentou que ele poderia ter sido solto se não tivesse apelado (Atos 26:32). Mas era assim que Deus o levaria a Roma.",
      "O relato do capítulo 27 é um dos melhores textos antigos sobre navegação. Marinheiros e estudiosos modernos refizeram a rota e confirmaram ventos, profundidades e o tempo de deriva.",
    ],
    story: [
      "Entregue ao centurião Júlio, Paulo embarcou com Lucas e Aristarco. Em Mirra, passaram para um navio de trigo. O vento atrasou tudo, e chegaram a Creta fora da época segura. Paulo avisou do perigo, e não lhe deram ouvidos.",
      "Um tufão chamado Euroaquilão os arrastou. Durante catorze dias não viram sol nem estrelas. Jogaram ao mar a carga e os equipamentos, e toda a esperança de se salvarem se foi. Paulo se levantou e disse que um anjo de Deus tinha estado com ele: ninguém morreria, só o navio se perderia.",
      "Antes do amanhecer do último dia, ele tomou o pão, deu graças diante de todos e comeu. Os 276 se animaram. O navio encalhou e se partiu. Uns nadaram, outros foram em tábuas, e todos chegaram vivos a Malta.",
      "Três meses depois, seguiram para a Itália. Irmãos vieram encontrá-lo na estrada. Em Roma, vigiado por um soldado, Paulo recebeu quem o procurava durante dois anos e anunciou o reino de Deus com toda a liberdade.",
    ],
    stops: [
      {
        city: "cesareia",
        passage: "Atos 27:1–2",
        text: "O embarque de um preso que apelou para César.",
        label: "left",
        story: [
          "Paulo foi entregue com outros presos a Júlio, da coorte augusta. Provavelmente alguns deles iam para morrer nas arenas. Lucas e Aristarco conseguiram lugar no navio.",
          "Depois de dois anos parado, ele finalmente vai para a cidade que sonhava visitar. Só que não do jeito que tinha planejado.",
        ],
      },
      {
        city: "sidom",
        passage: "Atos 27:3",
        text: "Um centurião bondoso e os cuidados dos amigos.",
        label: "left",
        story: [
          "No dia seguinte, o navio parou em Sidom, e Júlio permitiu que Paulo fosse ver os amigos e receber cuidados.",
          "É um detalhe pequeno no meio de um capítulo enorme, e Lucas quis guardá-lo.",
        ],
      },
      {
        city: "mirra",
        passage: "Atos 27:4–6",
        text: "O navio de trigo que ia para a Itália.",
        label: "top",
        via: [[34.8, 35.9], [32.5, 35.8]],
        story: [
          "Com vento contrário, navegaram protegidos por Chipre e pela costa. Em Mirra, o centurião achou um navio de Alexandria que ia para a Itália e os passou para ele.",
          "Era um cargueiro grande, sem cabines. Os passageiros viviam no convés, expostos ao tempo.",
        ],
      },
      {
        city: "bons-portos",
        passage: "Atos 27:7–13",
        text: "O conselho de Paulo é ignorado.",
        label: "bottom",
        via: [[27.3, 36.6], [26.5, 35.1]],
        story: [
          "Chegaram com dificuldade a Bons Portos. O outono avançava. Paulo, que já tinha sofrido três naufrágios (2 Coríntios 11:25), avisou que haveria perda da carga e de vidas.",
          "O centurião confiou mais no piloto e no dono. Queriam um porto melhor, a poucas horas dali. Soprou um vento suave, e pareceu que estavam certos.",
        ],
      },
      {
        city: "malta",
        passage: "Atos 27:14 a 28:10",
        text: "Catorze dias de tempestade, um naufrágio e uma ilha acolhedora.",
        label: "left",
        story: [
          "Os marinheiros passaram cordas por baixo do casco para o navio não se abrir. À meia-noite do décimo quarto dia, sentiram terra perto. Alguns tentaram fugir no bote, e Paulo disse ao centurião que, se eles não ficassem, ninguém se salvaria. Os soldados cortaram as cordas do bote.",
          "De manhã, o navio bateu em um banco de areia. Os soldados queriam matar os presos para ninguém escapar, mas Júlio impediu, por causa de Paulo. Todos chegaram à praia.",
          "Chovia e fazia frio. O povo acendeu uma fogueira. Uma víbora se prendeu na mão de Paulo, e ele a sacudiu no fogo, sem sofrer mal algum. Depois orou pelo pai de Públio, que foi curado, e os outros doentes da ilha também vieram.",
        ],
      },
      {
        city: "siracusa",
        passage: "Atos 28:11–12",
        text: "Três dias de parada na Sicília.",
        label: "right",
        nudge: [3, 2],
        story: [
          "Passados três meses de inverno, embarcaram em outro navio de Alexandria e pararam três dias em Siracusa.",
          "Lucas não diz que Paulo pregou ali. Uma tradição antiga da cidade liga o começo da igreja local à sua passagem.",
        ],
      },
      {
        city: "regio",
        passage: "Atos 28:13",
        text: "À espera do vento sul para atravessar o estreito.",
        label: "right",
        nudge: [3, -3],
        story: [
          "Costearam até Régio. Um dia depois, soprou o vento sul, e em dois dias fizeram mais de trezentos quilômetros.",
          "Depois de tantas semanas lutando contra o vento, agora ele empurra.",
        ],
      },
      {
        city: "puteoli",
        passage: "Atos 28:13–14",
        text: "Irmãos inesperados e uma semana de comunhão.",
        label: "right",
        story: [
          "Desembarcaram no grande porto da Itália e acharam irmãos, que pediram que ficassem sete dias. O centurião permitiu.",
          "Dali em diante, o caminho era por terra, pela Via Ápia, com mais de duzentos quilômetros até a capital.",
        ],
      },
      {
        city: "roma",
        passage: "Atos 28:15–31",
        text: "Dois anos preso em casa, pregando sem impedimento.",
        label: "right",
        story: [
          "Os irmãos de Roma saíram ao encontro dele na estrada. Ao vê-los, Paulo deu graças a Deus e tomou ânimo.",
          "Três dias depois, chamou os líderes judeus e explicou por que estava preso: pela esperança de Israel. Uns creram, outros não. Por dois anos inteiros, recebeu em casa todos os que o procuravam.",
        ],
      },
    ],
    aftermath: {
      title: "Depois de Atos: as últimas cartas e a morte",
      paragraphs: [
        "Da prisão saíram Efésios, Filipenses, Colossenses e Filemom, segundo a posição tradicional. São as chamadas cartas da prisão, e a palavra alegria está em quase todas as páginas de Filipenses.",
        "A Bíblia não conta o fim. Pela tradição antiga, Paulo foi solto por volta de 62, viajou mais um pouco, talvez até a Espanha, e escreveu 1 Timóteo e Tito. Depois do incêndio de Roma, no ano 64, Nero pôs a culpa nos cristãos. Preso de novo, Paulo escreveu 2 Timóteo, a sua despedida.",
        "Por ser cidadão romano, não podia ser crucificado. A tradição diz que foi decapitado na estrada de Óstia, por volta de 67 d.C. A Basílica de São Paulo Fora dos Muros fica no lugar lembrado como o seu túmulo.",
      ],
    },
    lessons: [
      "Deus cumpre a promessa, mesmo quando o navio não chega inteiro.",
      "Em uma crise, uma pessoa que confia em Deus pode dar coragem a todas.",
      "Chegar de um jeito diferente do sonhado ainda é chegar.",
    ],
    verse: { book: "atos", chapter: 27, verse: 25, label: "Atos 27:25" },
  },
];

// As treze cartas na ordem aproximada em que foram escritas.
export type Letter = { slug: string; name: string; date: string; from: string; reason: string };

export const LETTERS: Letter[] = [
  { slug: "galatas", name: "Gálatas", date: "c. 48–55", from: "Antioquia ou Éfeso", reason: "Mestres exigiam a Lei para a salvação. Paulo defende a graça." },
  { slug: "1tessalonicenses", name: "1 Tessalonicenses", date: "c. 50–51", from: "Corinto", reason: "Alegria pela firmeza da igreja e consolo sobre os que morreram." },
  { slug: "2tessalonicenses", name: "2 Tessalonicenses", date: "c. 51–52", from: "Corinto", reason: "Um boato dizia que o Dia do Senhor já tinha chegado." },
  { slug: "1corintios", name: "1 Coríntios", date: "c. 55", from: "Éfeso", reason: "Divisões, imoralidade e dúvidas sobre dons e ressurreição." },
  { slug: "2corintios", name: "2 Coríntios", date: "c. 56", from: "Macedônia", reason: "Reconciliação com a igreja e defesa do seu ministério." },
  { slug: "romanos", name: "Romanos", date: "c. 57", from: "Corinto", reason: "Apresentar o evangelho a uma igreja que ele queria visitar." },
  { slug: "efesios", name: "Efésios", date: "c. 60–62", from: "Prisão, em Roma", reason: "Mostrar quem a Igreja é em Cristo." },
  { slug: "colossenses", name: "Colossenses", date: "c. 60–62", from: "Prisão, em Roma", reason: "Um ensino misturado diminuía a pessoa de Cristo." },
  { slug: "filemom", name: "Filemom", date: "c. 60–62", from: "Prisão, em Roma", reason: "Pedir que um escravo fugitivo fosse recebido como irmão." },
  { slug: "filipenses", name: "Filipenses", date: "c. 61–62", from: "Prisão, em Roma", reason: "Agradecer uma oferta e falar de alegria e unidade." },
  { slug: "1timoteo", name: "1 Timóteo", date: "c. 62–64", from: "Macedônia", reason: "Orientar um jovem pastor em Éfeso." },
  { slug: "tito", name: "Tito", date: "c. 62–64", from: "Lugar incerto", reason: "Organizar as igrejas de Creta." },
  { slug: "2timoteo", name: "2 Timóteo", date: "c. 64–67", from: "Última prisão, em Roma", reason: "A despedida: guarda a fé e vem depressa." },
];
