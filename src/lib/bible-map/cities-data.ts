import type { StudyNote } from "./types";

// Cidades das Viagens de Paulo: como era cada lugar no século I. A mesma
// cidade aparece em mais de uma viagem; o que aconteceu ali em cada
// viagem fica em journeys-data.ts. Texto autoral do Pregue Melhor.
export type City = {
  name: string;
  // Nome curto que cabe no mapa.
  short: string;
  today: string;
  // [longitude, latitude] do sítio antigo.
  at: [number, number];
  // A cidade no tempo de Paulo.
  city: string[];
  // Deuses, templos e crenças do lugar.
  religion: string;
  symbols: StudyNote[];
};

export const CITIES: Record<string, City> = {
  "antioquia-da-siria": {
    name: "Antioquia da Síria",
    short: "Antioquia",
    today: "Antakya, na Turquia",
    at: [36.16, 36.2],
    city: [
      "Era a terceira maior cidade do império, atrás apenas de Roma e Alexandria. Ficava no encontro das rotas entre o Mediterrâneo e o Oriente, com gregos, sírios, romanos e uma grande comunidade judaica.",
      "A avenida principal, com colunas dos dois lados, tinha sido melhorada com dinheiro de Herodes, o Grande. Foi nessa cidade misturada que os seguidores de Jesus receberam pela primeira vez o nome de cristãos (Atos 11:26).",
    ],
    religion:
      "A poucos quilômetros ficava Dafne, um bosque dedicado a Apolo, famoso em todo o império pela beleza e pela imoralidade. A deusa Tique, a Sorte, era a protetora da cidade.",
    symbols: [
      ["O nome cristão", "Provavelmente nasceu como apelido, dado por gente de fora: os do partido de Cristo. O apelido virou identidade."],
      ["Uma mesa de cinco nomes", "Atos 13:1 lista líderes de origens diferentes: um de Chipre, um chamado Níger, um de Cirene, um criado com Herodes e Saulo. A igreja já mostrava o que o evangelho fazia."],
    ],
  },
  salamina: {
    name: "Salamina",
    short: "Salamina",
    today: "Ruínas perto de Famagusta, em Chipre",
    at: [33.9, 35.18],
    city: [
      "Era o principal porto do leste de Chipre e a maior cidade da ilha. Tinha mais de uma sinagoga, sinal de que muitos judeus viviam ali. A ilha era famosa pelas minas de cobre. O próprio nome do metal, em latim, vem de Chipre.",
      "Era a terra de Barnabé, um levita que tinha vendido um campo para ajudar a igreja de Jerusalém (Atos 4:36–37).",
    ],
    religion:
      "O templo mais importante da cidade era o de Zeus Salamínio. Na ilha toda, o culto principal era o de Afrodite.",
    symbols: [
      ["Começar em casa", "A primeira viagem missionária começa na terra natal de um dos missionários."],
      ["Túmulo de Barnabé", "Segundo a tradição, ele voltou a Chipre e foi morto em Salamina. Um mosteiro com o seu nome fica perto das ruínas."],
    ],
  },
  pafos: {
    name: "Pafos",
    short: "Pafos",
    today: "Paphos, em Chipre",
    at: [32.41, 34.76],
    city: [
      "Era a capital romana da ilha, onde morava o procônsul. Lucas usa exatamente esse título para Sérgio Paulo, e é o correto: Chipre era governada por procônsules desde 22 a.C.",
      "Era comum que autoridades romanas tivessem em casa adivinhos e astrólogos como conselheiros. Elimas, o mágico judeu, ocupava esse lugar e tinha muito a perder com a chegada de Paulo.",
    ],
    religion:
      "Perto dali ficava um dos maiores santuários de Afrodite do mundo antigo. Segundo o mito, a deusa tinha nascido da espuma do mar naquela costa. A deusa era representada por uma pedra em forma de cone, e não por uma estátua.",
    symbols: [
      ["Cegueira de Elimas", "O homem que dizia enxergar o futuro precisa de alguém que o leve pela mão. Paulo tinha vivido a mesma coisa em Damasco."],
      ["Saulo, também chamado Paulo", "É aqui que Atos troca o nome (Atos 13:9). Não foi Deus que o mudou: ele tinha os dois, um judeu e um romano, e passa a usar o que abria portas entre os gentios."],
    ],
  },
  perge: {
    name: "Perge",
    short: "Perge",
    today: "Ruínas perto de Antália, na Turquia",
    at: [30.85, 36.96],
    city: [
      "Cidade importante da Panfília, perto do litoral quente e úmido. Ruas com colunas, teatro e estádio ainda podem ser visitados. Dela partia a estrada que subia as montanhas do Tauro.",
      "Essa subida era temida. Havia rios que enchiam de repente e assaltantes nas passagens. Paulo talvez se lembre dela quando fala em perigos de rios e perigos de salteadores (2 Coríntios 11:26).",
    ],
    religion:
      "A deusa local era Ártemis de Perge, com um templo famoso e sacerdotisas que pediam ofertas pela região.",
    symbols: [
      ["A desistência de Marcos", "Ninguém sabe o motivo: medo, saudade, doença ou discordância. Anos depois, Paulo escreve que ele lhe é muito útil (2 Timóteo 4:11). Uma desistência não precisou ser a palavra final."],
    ],
  },
  "antioquia-da-pisidia": {
    name: "Antioquia da Pisídia",
    short: "Antioquia (Pisídia)",
    today: "Ruínas perto de Yalvaç, na Turquia",
    at: [31.19, 38.31],
    city: [
      "Ficava a mais de mil metros de altitude. Augusto a transformou em colônia romana e assentou ali soldados aposentados. Era uma pequena Roma no meio da Ásia Menor, ligada por uma estrada militar.",
      "Arqueólogos acharam na região inscrições com o nome da família dos Sérgios Paulos. Alguns estudiosos sugerem que o procônsul convertido em Chipre indicou a cidade a Paulo, porque tinha parentes ali. É uma hipótese, mas explicaria a escolha de uma rota tão difícil.",
    ],
    religion:
      "O maior prédio da cidade era o templo do imperador Augusto. Também se adorava Men, um deus da lua, em um santuário no alto do morro.",
    symbols: [
      ["Sacudir o pó dos pés", "Judeus faziam isso ao sair de terra pagã. Paulo e Barnabé fazem o gesto contra quem rejeitou a mensagem, conforme Jesus ensinou."],
      ["Luz dos gentios", "Paulo aplica à missão o que Isaías 49:6 disse do Servo. A igreja continua a obra de Cristo."],
    ],
  },
  iconio: {
    name: "Icônio",
    short: "Icônio",
    today: "Konya, na Turquia",
    at: [32.48, 37.87],
    city: [
      "Cidade antiga no meio de uma planície fértil, em um cruzamento de estradas. Era um centro de comércio de trigo, frutas e lã.",
      "É o cenário dos Atos de Paulo e Tecla, um livro do século II que não faz parte da Bíblia. Ali está a única descrição física antiga de Paulo: baixo, careca, de pernas tortas, sobrancelhas unidas e cheio de graça. Não há como confirmar, mas mostra como era lembrado.",
    ],
    religion:
      "Adorava-se Cibele, a grande mãe da Frígia, e o imperador Cláudio, que deu à cidade um novo nome. Havia até uma lenda local sobre um dilúvio.",
    symbols: [
      ["Cidade dividida", "Atos 14:4 diz que parte ficou com os judeus e parte com os apóstolos. O evangelho une, mas também revela de que lado cada um está."],
    ],
  },
  listra: {
    name: "Listra",
    short: "Listra",
    today: "Colina perto de Hatunsaray, na Turquia",
    at: [32.34, 37.58],
    city: [
      "Colônia romana pequena, longe dos grandes centros. O povo falava licaônico, uma língua que Paulo e Barnabé não entendiam. Por isso demoraram a perceber o que estava acontecendo quando a multidão começou a gritar.",
      "Ali morava Timóteo, filho de mãe judia e pai grego, com a avó Loide e a mãe Eunice (2 Timóteo 1:5).",
    ],
    religion:
      "Uma lenda daquela região, contada pelo poeta Ovídio, dizia que Zeus e Hermes visitaram a terra disfarçados e ninguém os recebeu, a não ser um casal de velhos. O castigo foi um dilúvio. Inscrições achadas perto de Listra juntam esses dois deuses. O povo não queria errar de novo.",
    symbols: [
      ["Zeus e Hermes", "Barnabé foi tomado por Zeus, o chefe, e Paulo por Hermes, o mensageiro, porque era ele quem falava. Na ACF aparecem com os nomes romanos, Júpiter e Mercúrio."],
      ["Rasgar as vestes", "Gesto judaico diante de uma blasfêmia. Os apóstolos recusam com horror aquilo que muitos líderes desejariam."],
    ],
  },
  derbe: {
    name: "Derbe",
    short: "Derbe",
    today: "Colina de Kerti Hüyük, na Turquia",
    at: [33.36, 37.35],
    city: [
      "Última parada da primeira viagem, na borda da província. Durante séculos ninguém soube onde ficava. Em 1956, uma inscrição com o nome da cidade apontou o lugar.",
      "Dali havia uma estrada curta para Tarso, a casa de Paulo, e depois para Antioquia. Ele preferiu voltar pelo caminho onde tinha sido perseguido, para cuidar dos novos irmãos.",
    ],
    religion: "Cidade simples, com os cultos comuns do interior da Ásia Menor e do império.",
    symbols: [
      ["O caminho mais longo", "A decisão de voltar mostra que Paulo não contava só conversões. Ele queria igrejas com líderes (Atos 14:23)."],
      ["Gaio de Derbe", "Um convertido dali aparece anos depois na equipe de Paulo (Atos 20:4)."],
    ],
  },
  atalia: {
    name: "Atália",
    short: "Atália",
    today: "Antália, na Turquia",
    at: [30.7, 36.88],
    city: [
      "Porto fundado pelo rei Átalo II, de Pérgamo, de quem recebeu o nome. Era a saída para o mar de toda a região montanhosa.",
      "Hoje é um grande centro de turismo, e o porto antigo, em forma de ferradura, continua lá.",
    ],
    religion: "Zeus, Atena e Apolo estavam entre os deuses cultuados na cidade.",
    symbols: [
      ["A volta para prestar contas", "De Atália, eles navegam até Antioquia, reúnem a igreja e contam o que Deus fez. Quem é enviado também presta relatório."],
    ],
  },
  troade: {
    name: "Trôade",
    short: "Trôade",
    today: "Ruínas perto de Dalyan, na Turquia",
    at: [26.16, 39.75],
    city: [
      "Porto movimentado e colônia romana, era a ponte entre a Ásia e a Europa. Ficava a cerca de vinte quilômetros das ruínas de Troia, a cidade da guerra cantada por Homero.",
      "Nessa região, Alexandre, o Grande, tinha desembarcado para levar a cultura grega ao Oriente. Paulo faz o caminho contrário: leva para a Europa uma mensagem que veio do Oriente.",
    ],
    religion: "O santuário de Apolo Esminteu ficava perto. Roma dizia descender de Eneias, herói de Troia.",
    symbols: [
      ["O \"nós\" de Atos", "Em Atos 16:10, o texto passa de \"eles\" para \"nós\". Muitos entendem que foi ali que Lucas entrou na equipe."],
      ["O homem da macedônia", "Na visão, quem pede ajuda é um homem. Em Filipos, quem primeiro crê é uma mulher, e de origem asiática."],
    ],
  },
  filipos: {
    name: "Filipos",
    short: "Filipos",
    today: "Ruínas perto de Kavala, na Grécia",
    at: [24.28, 41.01],
    city: [
      "Recebeu o nome de Filipe II, pai de Alexandre, que tomou a cidade por causa das minas de ouro. Em 42 a.C., na planície ao lado, Marco Antônio e Otaviano venceram os assassinos de Júlio César.",
      "Depois da batalha, virou colônia de veteranos. Os moradores tinham orgulho de ser cidadãos romanos, vestiam-se e falavam como romanos. Por isso Paulo lhes escreve que a nossa cidade está nos céus (Filipenses 3:20).",
    ],
    religion:
      "Havia culto ao imperador e a deuses gregos, trácios e egípcios. A jovem escrava tinha, no texto grego, um \"espírito de píton\": a píton era a serpente ligada ao oráculo de Apolo, em Delfos.",
    symbols: [
      ["Púrpura de Lídia", "Era tinta cara, usada por gente rica. A primeira pessoa convertida na Europa, pelo relato de Atos, era uma empresária, e a casa dela virou igreja."],
      ["Beira do rio", "Quando não havia sinagoga, os judeus se reuniam junto à água. Isso indica que a comunidade judaica ali era bem pequena."],
    ],
  },
  tessalonica: {
    name: "Tessalônica",
    short: "Tessalônica",
    today: "Salônica, na Grécia",
    at: [22.94, 40.64],
    city: [
      "Capital da Macedônia, com porto e atravessada pela Via Egnátia, a estrada que ligava Roma ao Oriente. O nome vem de uma meia-irmã de Alexandre.",
      "Lucas chama os magistrados de politarcas. O título não aparecia em nenhum autor grego conhecido, e houve quem o acusasse de erro. Depois, inscrições da própria cidade mostraram que era exatamente esse o nome do cargo.",
    ],
    religion:
      "Cultuava-se Dionísio, Serápis e Cabiro, um herói assassinado que, segundo se cria, voltaria para ajudar o povo. Havia também um templo ao imperador.",
    symbols: [
      ["Outro rei, Jesus", "A acusação (Atos 17:7) era política. Chamar alguém de Senhor e falar da sua vinda usava palavras próprias da visita de um imperador."],
      ["Jasom pagou a fiança", "Um anfitrião, de quem quase nada sabemos, foi arrastado para o tribunal no lugar de Paulo."],
    ],
  },
  bereia: {
    name: "Bereia",
    short: "Bereia",
    today: "Veria, na Grécia",
    at: [22.2, 40.52],
    city: [
      "Cidade tranquila ao pé das montanhas, fora da estrada principal. O escritor romano Cícero a chamou de lugar afastado. Era um bom refúgio para quem fugia de Tessalônica à noite.",
    ],
    religion: "Centro do culto ao imperador na Macedônia, com deuses gregos tradicionais.",
    symbols: [
      ["Examinar as Escrituras", "O verbo grego era usado para investigação em tribunal. Eles ouviram com boa vontade e conferiram. As duas coisas andam juntas."],
      ["Nobreza", "Lucas chama de nobres os que conferem o pregador, e não os que concordam sem pensar."],
    ],
  },
  atenas: {
    name: "Atenas",
    short: "Atenas",
    today: "Atenas, na Grécia",
    at: [23.73, 37.98],
    city: [
      "O auge político tinha passado havia séculos, mas era ainda a capital da cultura. O Partenon já tinha quase quinhentos anos quando Paulo chegou. Jovens ricos de todo o império iam estudar ali.",
      "Epicureus ensinavam que os deuses não se importavam com a gente e que a morte era o fim. Estoicos falavam de uma razão divina em todas as coisas e de aceitar o destino. Paulo conversa com os dois grupos na praça.",
    ],
    religion:
      "Havia estátuas e altares em todo canto. O viajante Pausânias confirma que existiam altares a deuses desconhecidos. Uma história antiga contava que Epimênides, de Creta, mandou erguer altares sem nome durante uma peste.",
    symbols: [
      ["Areópago", "A colina de Ares, deus da guerra, e também o conselho que julgava assuntos de religião. Quatro séculos antes, Sócrates tinha sido condenado na cidade sob a acusação de trazer novos deuses."],
      ["Citando poetas", "\"Pois somos também sua geração\" é uma linha de Arato, poeta da terra de Paulo. Ele usa o que o público conhecia para chegar à ressurreição."],
    ],
  },
  corinto: {
    name: "Corinto",
    short: "Corinto",
    today: "Antiga Corinto, na Grécia",
    at: [22.88, 37.91],
    city: [
      "Ficava em uma faixa estreita de terra entre dois mares. Barcos pequenos eram arrastados por uma pista de pedra para não dar a volta na Grécia. Roma tinha destruído a cidade em 146 a.C., e Júlio César a refundou em 44 a.C., com muitos ex-escravos. Era rica, nova e competitiva.",
      "Uma inscrição achada em Delfos cita o procônsul Gálio e permite datar a sua chegada por volta de 51 d.C. É um dos pontos mais firmes da cronologia de Paulo. A plataforma do tribunal, o bema, ainda está de pé.",
    ],
    religion:
      "Havia templos de Apolo, de Afrodite, no alto do rochedo, e de Asclépio, deus da cura. Os templos tinham salas de jantar, o que explica a pergunta sobre comer carne oferecida a ídolos. A fama das mil prostitutas sagradas vem de um autor antigo, fala da cidade anterior e é discutida hoje.",
    symbols: [
      ["Espelho", "Corinto fabricava espelhos de bronze polido. Ver como por espelho, em enigma (1 Coríntios 13:12), era imagem do dia a dia."],
      ["Coroa que murcha", "Perto dali aconteciam os Jogos Ístmicos, e o prêmio era uma coroa de folhas. Paulo fala de uma que não se estraga (1 Coríntios 9:25)."],
    ],
  },
  efeso: {
    name: "Éfeso",
    short: "Éfeso",
    today: "Ruínas perto de Selçuk, na Turquia",
    at: [27.34, 37.94],
    city: [
      "Principal cidade da província da Ásia, com talvez duzentos mil moradores. Uma avenida larga levava do porto ao teatro, onde cabiam cerca de vinte e cinco mil pessoas. É o teatro do tumulto de Atos 19, e ainda está lá.",
      "Era também a capital dos livros de magia. As \"letras efésias\" eram fórmulas usadas em amuletos no mundo todo. Os livros queimados valiam cinquenta mil moedas de prata, o salário de um trabalhador por mais de cem anos.",
    ],
    religion:
      "O templo de Ártemis, que os romanos chamavam de Diana, era uma das sete maravilhas do mundo e funcionava também como banco. Dizia-se que a imagem tinha caído do céu. Peregrinos compravam miniaturas de prata, e era disso que vivia o ourives Demétrio.",
    symbols: [
      ["Armadura de Deus", "Para uma cidade com medo de espíritos, Paulo escreve que Cristo está acima de todo nome e dá armadura, e não amuleto (Efésios 6)."],
      ["Sete filhos de Ceva", "Usaram o nome de Jesus como fórmula mágica e fugiram feridos. O nome não funciona sem relação."],
    ],
  },
  cesareia: {
    name: "Cesareia",
    short: "Cesareia",
    today: "Cesareia Marítima, em Israel",
    at: [34.89, 32.5],
    city: [
      "Herodes, o Grande, construiu a cidade do zero e fez um dos maiores portos artificiais do mundo, com concreto que endurecia debaixo da água. Era a sede do governo romano da Judeia.",
      "Em 1961, acharam ali uma pedra com o nome de Pôncio Pilatos. Foi também a cidade de Cornélio, o primeiro gentio a receber o Espírito (Atos 10).",
    ],
    religion:
      "O templo de Roma e de Augusto dominava a vista de quem chegava de navio. Judeus e gregos viviam em tensão, e foi ali que começou o conflito que levou à guerra do ano 66.",
    symbols: [
      ["Dois anos parado", "Paulo ficou preso ali porque o governador Félix esperava suborno (Atos 24:26). Muitos estudiosos pensam que Lucas usou esse tempo para reunir testemunhos para o seu Evangelho."],
      ["Apelo para César", "O direito romano, e não um milagre, o levou a Roma. Deus também conduz por caminhos comuns."],
    ],
  },
  mileto: {
    name: "Mileto",
    short: "Mileto",
    today: "Ruínas perto de Balat, na Turquia",
    at: [27.28, 37.53],
    city: [
      "Terra de Tales, lembrado como o primeiro filósofo grego. Tinha quatro portos. Hoje a cidade está a quilômetros do mar, porque o rio encheu a baía de terra.",
      "Paulo evitou entrar em Éfeso porque tinha pressa e chamou os líderes até ali, uma viagem de uns cinquenta quilômetros.",
    ],
    religion:
      "Perto ficava Dídima, um grande oráculo de Apolo. No teatro há uma inscrição que marca o lugar dos judeus, chamados também de tementes a Deus.",
    symbols: [
      ["Dar e receber", "\"Mais bem-aventurada coisa é dar do que receber\" (Atos 20:35). É uma frase de Jesus que não está em nenhum dos Evangelhos."],
      ["Lobos", "Paulo avisa que o perigo viria de fora e também do meio deles. As cartas a Timóteo mostram que aconteceu."],
    ],
  },
  patara: {
    name: "Pátara",
    short: "Pátara",
    today: "Ruínas perto de Gelemiş, na Turquia",
    at: [29.31, 36.26],
    city: [
      "Porto principal da Lícia e um dos poucos bons daquela costa. A região tinha uma liga de cidades com assembleia e votos, e o prédio onde se reuniam foi restaurado.",
      "Segundo a tradição, ali nasceu, no século III, Nicolau, o bispo que deu origem à figura do Papai Noel.",
    ],
    religion: "Tinha um oráculo de Apolo, que, pelo costume, respondia só nos meses de inverno.",
    symbols: [
      ["Troca de navio", "Deixaram a embarcação que parava em todo porto e tomaram outra que cortava direto o mar. A pressa tinha motivo: chegar a Jerusalém no Pentecostes."],
    ],
  },
  tiro: {
    name: "Tiro",
    short: "Tiro",
    today: "Sour, no Líbano",
    at: [35.2, 33.27],
    city: [
      "Cidade dos fenícios, famosa pela púrpura tirada de caramujos do mar. Foi do rei Hirão, de Tiro, que vieram madeira e artesãos para o Templo de Salomão.",
      "Ficava em uma ilha, até que Alexandre construiu um aterro para conquistá-la, em 332 a.C. O aterro juntou areia, e a ilha virou península.",
    ],
    religion: "O deus da cidade era Melcarte, e o culto a Baal levado a Israel por Jezabel veio dessa costa.",
    symbols: [
      ["Famílias na praia", "Homens, mulheres e crianças acompanham Paulo e se ajoelham na areia. É uma das poucas cenas da Bíblia com uma igreja inteira e os seus filhos."],
      ["De inimiga a acolhedora", "Os profetas falaram duro contra Tiro. Agora há discípulos nela."],
    ],
  },
  jerusalem: {
    name: "Jerusalém",
    short: "Jerusalém",
    today: "Jerusalém",
    at: [35.23, 31.78],
    city: [
      "Nas festas, a cidade se enchia de peregrinos, e soldados romanos vigiavam o pátio do alto da fortaleza Antônia. Era um tempo de tensão. Poucos anos depois, em 66, começou a guerra, e em 70 o Templo foi destruído.",
      "Uma mureta separava o pátio dos gentios. Placas em grego avisavam que o estrangeiro que passasse seria responsável pela própria morte. Uma delas foi achada em 1871. Foi esse o crime de que acusaram Paulo, sem prova.",
    ],
    religion:
      "Fariseus, saduceus e sacerdotes dividiam a liderança. Os saduceus não criam em ressurreição nem em anjos, e Paulo aproveita essa diferença ao se defender no conselho (Atos 23:6–8).",
    symbols: [
      ["Parede de separação", "Da prisão, Paulo escreve que Cristo derrubou a parede que separava (Efésios 2:14). Ele foi preso por causa dela."],
      ["A oferta dos gentios", "Igrejas pobres da Grécia mandaram dinheiro para a igreja-mãe. Era ajuda e também sinal de um só povo."],
    ],
  },
  sidom: {
    name: "Sidom",
    short: "Sidom",
    today: "Saida, no Líbano",
    at: [35.37, 33.56],
    city: [
      "Irmã mais velha de Tiro, conhecida pelo vidro soprado, uma novidade da época que espalhou copos e frascos pelo império.",
      "Jesus passou por essa região e elogiou a fé de uma mulher dali (Mateus 15:21–28).",
    ],
    religion: "O principal deus era Esmum, deus da cura. Jezabel era filha de um rei dos sidônios.",
    symbols: [
      ["A bondade do centurião", "Júlio deixa o preso visitar amigos. Nos relatos do Novo Testamento, os centuriões quase sempre aparecem de forma positiva."],
    ],
  },
  mirra: {
    name: "Mirra",
    short: "Mirra",
    today: "Demre, na Turquia",
    at: [29.98, 36.26],
    city: [
      "Porto onde paravam os navios que levavam trigo do Egito para Roma. A capital dependia desse trigo, distribuído de graça a uma parte do povo, e por isso o governo protegia esses navios.",
      "Um navio assim podia passar de quarenta metros. O de Paulo levava 276 pessoas (Atos 27:37).",
    ],
    religion: "A deusa Ártemis Elêutera era a protetora. A cidade tem túmulos escavados no alto da rocha.",
    symbols: [
      ["Navio de trigo", "O pão de Roma seguia no mesmo barco que o homem que falava do Pão da vida. No fim, o trigo foi jogado ao mar, e a mensagem chegou."],
    ],
  },
  "bons-portos": {
    name: "Bons Portos, em Creta",
    short: "Creta",
    today: "Kali Limenes, na ilha de Creta, na Grécia",
    at: [24.8, 34.93],
    city: [
      "Enseada pequena, aberta para os ventos, ruim para passar o inverno. A navegação era arriscada depois de meados de setembro e parava em novembro. Lucas diz que o jejum já tinha passado (Atos 27:9). Era o Dia da Expiação, entre setembro e outubro.",
      "Creta foi o berço dos minoicos, uma das civilizações mais antigas da Europa. Mais tarde, Paulo deixou Tito cuidando das igrejas da ilha.",
    ],
    religion: "Os cretenses diziam que Zeus tinha nascido ali e também morrido ali, e por isso os outros gregos os chamavam de mentirosos (Tito 1:12).",
    symbols: [
      ["A voz da maioria", "O piloto, o dono do navio e a maioria votaram por seguir. O preso estava certo. O vento sul suave parecia confirmar o erro deles."],
    ],
  },
  malta: {
    name: "Malta",
    short: "Malta",
    today: "Ilha de Malta",
    at: [14.4, 35.95],
    city: [
      "Ilha pequena entre a Sicília e a África, colonizada por fenícios. Quando Atos chama os moradores de bárbaros, quer dizer apenas que não falavam grego. Lucas elogia a humanidade deles.",
      "Públio é chamado de \"o principal da ilha\". Inscrições encontradas em Malta usam esse mesmo título. Hoje, o local lembrado pelo naufrágio se chama Baía de São Paulo.",
    ],
    religion:
      "Ao ver a víbora, o povo pensou que a Justiça não o deixava viver (Atos 28:4). A Justiça era uma deusa, Dice, que perseguia criminosos. Quando ele não morreu, passaram a chamá-lo de deus.",
    symbols: [
      ["Víbora na fogueira", "Paulo acaba de salvar a todos e está juntando lenha, como um qualquer. É servindo que ele é picado, e o veneno não tem a última palavra."],
      ["Quatro âncoras", "Lançadas da popa à noite, enquanto esperavam o dia (Atos 27:29). Às vezes a fé é só não ser arrastado até clarear."],
    ],
  },
  siracusa: {
    name: "Siracusa",
    short: "Siracusa",
    today: "Siracusa, na Sicília, na Itália",
    at: [15.29, 37.06],
    city: [
      "Fundada por gregos no século VIII a.C., foi rival de Atenas e a cidade de Arquimedes. Cícero a chamou de a maior e mais bela das cidades gregas.",
    ],
    religion:
      "O templo de Atena, com as suas colunas, existe até hoje: foi transformado na catedral da cidade. As colunas antigas continuam nas paredes.",
    symbols: [
      ["Um templo que mudou de dono", "Onde se adorava Atena passou a se anunciar Cristo. A cidade guarda na pedra a mudança que Paulo começou a ver."],
    ],
  },
  regio: {
    name: "Régio",
    short: "Régio",
    today: "Reggio Calabria, na Itália",
    at: [15.65, 38.11],
    city: [
      "Fica no estreito entre a Itália e a Sicília, com correntes fortes. Os navios esperavam o vento certo para passar.",
      "Na mitologia grega, era ali que viviam Cila e Caríbdis, o monstro e o redemoinho que engoliam marinheiros.",
    ],
    religion:
      "O navio tinha na proa a imagem de Castor e Pólux, gêmeos tidos como protetores dos marinheiros (Atos 28:11).",
    symbols: [
      ["Os gêmeos na proa", "Lucas registra o detalhe sem comentar. O leitor sabe quem, de fato, protegeu aquela viagem."],
    ],
  },
  puteoli: {
    name: "Putéoli",
    short: "Putéoli",
    today: "Pozzuoli, na Itália",
    at: [14.12, 40.82],
    city: [
      "Era o grande porto de trigo da Itália. A chegada da frota do Egito era uma festa. Dali se via o Vesúvio, que vinte anos depois enterraria Pompeia.",
      "Já havia cristãos na cidade antes de Paulo. Ninguém sabe quem levou o evangelho até lá. Comerciantes e escravos anônimos chegaram antes do apóstolo.",
    ],
    religion:
      "Um dos primeiros templos de Serápis, deus egípcio, na Itália ficava ali. Perto estava Cumas, com a caverna da Sibila, a profetisa mais famosa dos romanos.",
    symbols: [
      ["Sete dias com os irmãos", "Um preso em viagem ganha uma semana de comunhão. A igreja aparece onde ele não esperava."],
    ],
  },
  roma: {
    name: "Roma",
    short: "Roma",
    today: "Roma, na Itália",
    at: [12.5, 41.9],
    city: [
      "Tinha perto de um milhão de habitantes, e talvez um terço deles era de escravos. Palácios de mármore ficavam ao lado de prédios de aluguel de cinco andares, onde incêndios e desabamentos eram comuns. O imperador era Nero.",
      "Paulo vivia em casa alugada, preso por uma corrente a um soldado que se revezava com outros. Foi assim que o evangelho ficou conhecido em toda a guarda pretoriana (Filipenses 1:13).",
    ],
    religion:
      "Roma aceitava quase todos os deuses, desde que se honrasse também o imperador. Dizer \"César é Senhor\" era lealdade política. Dizer \"Jesus é Senhor\" passou a ser perigoso.",
    symbols: [
      ["Via Ápia", "Irmãos andaram mais de sessenta quilômetros para encontrá-lo na Praça de Ápio. Quando os viu, Paulo tomou ânimo (Atos 28:15). Até ele precisava disso."],
      ["Sem impedimento", "É a última palavra de Atos em grego. O livro não conta a morte de Paulo, porque a história não é sobre ele."],
    ],
  },
};
