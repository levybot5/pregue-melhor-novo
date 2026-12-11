// Linha do Tempo Bíblica (Mapa da Bíblia). Texto autoral do Pregue Melhor;
// datas aproximadas seguem a cronologia tradicional (conservadora) e são
// sempre indicativas. O texto do versículo NÃO mora aqui: vem da ACF no
// banco (getVersesByRefs), pela referência de cada evento.

export type TimelineEra = {
  id: string;
  title: string;
  span: string;
};

export type TimelineEvent = {
  id: string;
  era: string;
  title: string;
  date: string;
  summary: string;
  details: string[];
  people: string[];
  verse: { book: string; chapter: number; verse: number; label: string };
};

export const TIMELINE_ERAS: TimelineEra[] = [
  { id: "origens", title: "Origens", span: "Gênesis 1–11" },
  { id: "patriarcas", title: "Patriarcas", span: "c. 2100–1800 a.C." },
  { id: "exodo", title: "Êxodo e Lei", span: "c. 1450–1400 a.C." },
  { id: "conquista", title: "Conquista e Juízes", span: "c. 1400–1050 a.C." },
  { id: "reino-unido", title: "Reino Unido", span: "c. 1050–930 a.C." },
  { id: "reino-dividido", title: "Reino Dividido", span: "c. 930–586 a.C." },
  { id: "exilio", title: "Exílio e Retorno", span: "c. 605–430 a.C." },
  { id: "silencio", title: "Entre os Testamentos", span: "c. 430–5 a.C." },
  { id: "jesus", title: "Vida de Jesus", span: "c. 5 a.C.–30 d.C." },
  { id: "igreja", title: "Igreja Primitiva", span: "c. 30–95 d.C." },
  { id: "consumacao", title: "Consumação", span: "Promessa futura" },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "criacao",
    era: "origens",
    title: "Criação",
    date: "No princípio",
    summary:
      "Deus cria todas as coisas pela Sua palavra e forma o ser humano à Sua imagem, para viver em comunhão com Ele.",
    details: [
      "Tudo vem do nada pela ordem de Deus: Ele fala e acontece.",
      "A criação é chamada de \"muito boa\": ordem, beleza e propósito.",
      "O homem e a mulher recebem a missão de cuidar da terra.",
      "O sétimo dia é separado como descanso.",
    ],
    people: ["Deus", "Adão", "Eva"],
    verse: { book: "genesis", chapter: 1, verse: 1, label: "Gênesis 1:1" },
  },
  {
    id: "queda",
    era: "origens",
    title: "A Queda",
    date: "Início da história humana",
    summary:
      "Adão e Eva desobedecem a Deus no Éden. O pecado entra no mundo, mas Deus já anuncia a vitória de um descendente da mulher.",
    details: [
      "A serpente lança dúvida sobre o que Deus tinha dito.",
      "A desobediência traz vergonha, culpa e separação.",
      "Gênesis 3:15 é chamado de primeiro anúncio do evangelho.",
    ],
    people: ["Adão", "Eva", "A serpente"],
    verse: { book: "genesis", chapter: 3, verse: 15, label: "Gênesis 3:15" },
  },
  {
    id: "diluvio",
    era: "origens",
    title: "O Dilúvio",
    date: "Antes de Abraão",
    summary:
      "A maldade cresce sobre a terra e Deus envia o dilúvio, mas preserva Noé e sua família na arca e faz aliança com a criação.",
    details: [
      "Noé obedece e constrói a arca durante anos de espera.",
      "O juízo vem, mas a graça também: uma família é guardada.",
      "O arco-íris vira sinal da aliança de Deus com toda a terra.",
    ],
    people: ["Noé", "Sem", "Cam", "Jafé"],
    verse: { book: "genesis", chapter: 6, verse: 8, label: "Gênesis 6:8" },
  },
  {
    id: "babel",
    era: "origens",
    title: "Torre de Babel",
    date: "Após o dilúvio",
    summary:
      "A humanidade tenta fazer um nome para si mesma construindo uma torre. Deus confunde as línguas e espalha os povos.",
    details: [
      "O problema não é a obra, é o orgulho de querer chegar ao céu sem Deus.",
      "Daqui surgem as nações listadas em Gênesis 10.",
      "Em Pentecostes, Deus fará o caminho inverso: une línguas pelo Espírito.",
    ],
    people: ["Os povos da terra"],
    verse: { book: "genesis", chapter: 11, verse: 9, label: "Gênesis 11:9" },
  },
  {
    id: "abraao",
    era: "patriarcas",
    title: "Chamado de Abraão",
    date: "c. 2090 a.C.",
    summary:
      "Deus chama Abrão para deixar Ur e promete fazer dele uma grande nação, por meio da qual todas as famílias da terra seriam abençoadas.",
    details: [
      "Ele sai sem saber para onde ia: a fé começa na obediência.",
      "A promessa envolve terra, descendência e bênção para o mundo.",
      "Paulo o apresenta como o pai de todos os que creem.",
    ],
    people: ["Abraão", "Sara", "Ló"],
    verse: { book: "genesis", chapter: 12, verse: 2, label: "Gênesis 12:2" },
  },
  {
    id: "isaque-jaco",
    era: "patriarcas",
    title: "Isaque e Jacó",
    date: "c. 2000–1900 a.C.",
    summary:
      "A promessa passa para Isaque, o filho esperado, e depois para Jacó, que é transformado por Deus e recebe o nome de Israel.",
    details: [
      "Isaque nasce quando humanamente já era impossível.",
      "Jacó foge, sonha com a escada em Betel e luta com Deus em Peniel.",
      "Os doze filhos de Jacó dão origem às doze tribos.",
    ],
    people: ["Isaque", "Rebeca", "Jacó", "Esaú"],
    verse: { book: "genesis", chapter: 28, verse: 15, label: "Gênesis 28:15" },
  },
  {
    id: "jose",
    era: "patriarcas",
    title: "José no Egito",
    date: "c. 1900–1800 a.C.",
    summary:
      "Vendido pelos irmãos, José passa pela escravidão e pela prisão até governar o Egito e salvar sua família da fome.",
    details: [
      "Deus estava com José em cada lugar, até no pior deles.",
      "O perdão aos irmãos é um dos momentos mais bonitos de Gênesis.",
      "A família de Jacó se muda para o Egito, onde vira um povo.",
    ],
    people: ["José", "Jacó", "Os irmãos de José", "Faraó"],
    verse: { book: "genesis", chapter: 50, verse: 20, label: "Gênesis 50:20" },
  },
  {
    id: "exodo",
    era: "exodo",
    title: "Moisés e o Êxodo",
    date: "c. 1446 a.C.",
    summary:
      "Depois de séculos de escravidão, Deus levanta Moisés, envia as pragas e liberta Israel pelo mar Vermelho.",
    details: [
      "Na sarça ardente, Deus se apresenta como \"EU SOU\".",
      "A Páscoa marca a libertação: o sangue do cordeiro protege as casas.",
      "A travessia do mar vira o grande retrato da salvação no Antigo Testamento.",
    ],
    people: ["Moisés", "Arão", "Miriã", "Faraó"],
    verse: { book: "exodo", chapter: 14, verse: 14, label: "Êxodo 14:14" },
  },
  {
    id: "sinai",
    era: "exodo",
    title: "A Lei no Sinai",
    date: "c. 1446 a.C.",
    summary:
      "No monte Sinai, Deus faz aliança com Israel, entrega os Dez Mandamentos e as instruções para o tabernáculo.",
    details: [
      "A lei vem depois da libertação: Deus salva primeiro, depois ensina a viver.",
      "O tabernáculo mostra Deus habitando no meio do Seu povo.",
      "Os sacrifícios apontam para o sacrifício definitivo de Cristo.",
    ],
    people: ["Moisés", "Arão", "O povo de Israel"],
    verse: { book: "exodo", chapter: 20, verse: 3, label: "Êxodo 20:3" },
  },
  {
    id: "deserto",
    era: "exodo",
    title: "Quarenta anos no deserto",
    date: "c. 1446–1406 a.C.",
    summary:
      "Por incredulidade, a geração que saiu do Egito não entra em Canaã. Deus sustenta o povo no deserto com maná, água e direção.",
    details: [
      "Os espias voltam com medo, e o povo prefere crer no medo.",
      "Josué e Calebe são os únicos daquela geração que entram na terra.",
      "Deuteronômio é a despedida de Moisés para a nova geração.",
    ],
    people: ["Moisés", "Josué", "Calebe"],
    verse: { book: "deuteronomio", chapter: 8, verse: 2, label: "Deuteronômio 8:2" },
  },
  {
    id: "conquista",
    era: "conquista",
    title: "Conquista de Canaã",
    date: "c. 1406–1375 a.C.",
    summary:
      "Sob a liderança de Josué, Israel atravessa o Jordão, vê as muralhas de Jericó caírem e recebe a terra prometida.",
    details: [
      "O Jordão se abre como o mar se abriu para Moisés.",
      "Raabe, uma estrangeira, é salva pela fé e entra na genealogia de Jesus.",
      "A terra é repartida entre as tribos.",
    ],
    people: ["Josué", "Raabe", "Calebe"],
    verse: { book: "josue", chapter: 1, verse: 9, label: "Josué 1:9" },
  },
  {
    id: "juizes",
    era: "conquista",
    title: "Período dos Juízes",
    date: "c. 1375–1050 a.C.",
    summary:
      "Israel vive um ciclo de esquecer a Deus, sofrer opressão, clamar e ser liberto por juízes que Deus levanta.",
    details: [
      "O ciclo se repete: pecado, opressão, clamor, livramento.",
      "Débora, Gideão e Sansão são alguns dos juízes.",
      "O livro termina mostrando o caos de um povo sem direção.",
    ],
    people: ["Débora", "Gideão", "Sansão"],
    verse: { book: "juizes", chapter: 21, verse: 25, label: "Juízes 21:25" },
  },
  {
    id: "rute",
    era: "conquista",
    title: "Rute e Boaz",
    date: "Tempo dos juízes",
    summary:
      "Em meio a um tempo escuro, uma moabita fiel escolhe o Deus de Israel e se torna bisavó do rei Davi.",
    details: [
      "A lealdade de Rute a Noemi é um retrato do amor que permanece.",
      "Boaz age como resgatador, figura de Cristo que resgata o Seu povo.",
      "Deus inclui uma estrangeira na linhagem do Messias.",
    ],
    people: ["Rute", "Noemi", "Boaz"],
    verse: { book: "rute", chapter: 1, verse: 16, label: "Rute 1:16" },
  },
  {
    id: "samuel-saul",
    era: "reino-unido",
    title: "Samuel e o rei Saul",
    date: "c. 1050 a.C.",
    summary:
      "Samuel, o último juiz, unge Saul como primeiro rei a pedido do povo. Saul começa bem, mas desobedece e é rejeitado.",
    details: [
      "Israel pede um rei \"como as outras nações\".",
      "Saul prefere agradar o povo a obedecer a Deus.",
      "Obedecer vale mais do que qualquer sacrifício.",
    ],
    people: ["Samuel", "Saul", "Ana"],
    verse: { book: "1samuel", chapter: 15, verse: 22, label: "1 Samuel 15:22" },
  },
  {
    id: "davi",
    era: "reino-unido",
    title: "O reinado de Davi",
    date: "c. 1010–970 a.C.",
    summary:
      "O pastor de Belém vence Golias, torna-se rei, faz de Jerusalém a capital e recebe a promessa de um trono eterno.",
    details: [
      "Deus olha o coração, não a aparência.",
      "Davi peca gravemente com Bate-Seba, mas se arrepende de verdade (Salmo 51).",
      "A promessa a Davi se cumpre em Jesus, o Filho de Davi.",
    ],
    people: ["Davi", "Golias", "Jônatas", "Natã", "Bate-Seba"],
    verse: { book: "2samuel", chapter: 7, verse: 16, label: "2 Samuel 7:16" },
  },
  {
    id: "salomao",
    era: "reino-unido",
    title: "Salomão e o Templo",
    date: "c. 970–930 a.C.",
    summary:
      "Salomão pede sabedoria, constrói o Templo em Jerusalém e leva Israel ao seu auge, mas no fim seu coração se desvia.",
    details: [
      "O pedido por sabedoria agrada a Deus.",
      "O Templo se torna o centro da adoração de Israel.",
      "Os muitos casamentos com estrangeiras levam à idolatria.",
    ],
    people: ["Salomão", "A rainha de Sabá"],
    verse: { book: "1reis", chapter: 3, verse: 9, label: "1 Reis 3:9" },
  },
  {
    id: "divisao",
    era: "reino-dividido",
    title: "O reino se divide",
    date: "c. 930 a.C.",
    summary:
      "Depois de Salomão, as dez tribos do norte se separam. Surgem dois reinos: Israel, ao norte, e Judá, ao sul.",
    details: [
      "Roboão ouve maus conselhos e endurece com o povo.",
      "Jeroboão cria bezerros de ouro para o povo não ir a Jerusalém.",
      "Judá mantém a linhagem de Davi.",
    ],
    people: ["Roboão", "Jeroboão"],
    verse: { book: "1reis", chapter: 12, verse: 19, label: "1 Reis 12:19" },
  },
  {
    id: "elias",
    era: "reino-dividido",
    title: "Elias e os profetas",
    date: "c. 870–790 a.C.",
    summary:
      "Em tempos de idolatria, Deus levanta profetas. Elias enfrenta os profetas de Baal no monte Carmelo e Eliseu continua sua obra.",
    details: [
      "O fogo cai do céu e o povo reconhece: o Senhor é Deus.",
      "Depois da vitória, Elias se esconde com medo, e Deus o restaura.",
      "Os profetas chamam o povo de volta à aliança.",
    ],
    people: ["Elias", "Eliseu", "Acabe", "Jezabel"],
    verse: { book: "1reis", chapter: 18, verse: 21, label: "1 Reis 18:21" },
  },
  {
    id: "queda-israel",
    era: "reino-dividido",
    title: "Queda de Israel (norte)",
    date: "722 a.C.",
    summary:
      "Depois de muitos avisos dos profetas, o reino do norte cai diante da Assíria e o povo é levado cativo.",
    details: [
      "Nenhum rei do norte é aprovado por Deus.",
      "Amós e Oséias tinham chamado o povo ao arrependimento.",
      "A Bíblia explica a queda como fruto da infidelidade à aliança.",
    ],
    people: ["Oséias (rei)", "Salmaneser"],
    verse: { book: "2reis", chapter: 17, verse: 13, label: "2 Reis 17:13" },
  },
  {
    id: "exilio",
    era: "exilio",
    title: "Exílio na Babilônia",
    date: "605–586 a.C.",
    summary:
      "Judá também se afasta de Deus. Nabucodonosor destrói Jerusalém e o Templo, e o povo é levado para a Babilônia.",
    details: [
      "Jeremias chora pela cidade e anuncia o juízo e a esperança.",
      "No exílio, Deus manda o povo buscar a paz da cidade onde estava.",
      "A promessa: depois de setenta anos, haveria volta.",
    ],
    people: ["Jeremias", "Nabucodonosor", "Ezequiel"],
    verse: { book: "jeremias", chapter: 29, verse: 11, label: "Jeremias 29:11" },
  },
  {
    id: "daniel",
    era: "exilio",
    title: "Daniel na Babilônia",
    date: "c. 605–536 a.C.",
    summary:
      "Daniel e seus amigos permanecem fiéis num império pagão. Deus os livra da fornalha e da cova dos leões.",
    details: [
      "Fidelidade a Deus mesmo trabalhando para um rei estrangeiro.",
      "As visões de Daniel mostram que Deus governa sobre os impérios.",
      "Um reino que não será destruído: o Reino de Deus.",
    ],
    people: ["Daniel", "Sadraque", "Mesaque", "Abede-Nego"],
    verse: { book: "daniel", chapter: 2, verse: 44, label: "Daniel 2:44" },
  },
  {
    id: "retorno",
    era: "exilio",
    title: "Retorno e reconstrução",
    date: "538–430 a.C.",
    summary:
      "O rei Ciro permite a volta dos judeus. Com Zorobabel, Esdras e Neemias, o Templo e os muros de Jerusalém são reconstruídos.",
    details: [
      "Ageu e Zacarias animam o povo a terminar o Templo.",
      "Esdras ensina a Lei e o povo volta a ouvir a Palavra.",
      "Neemias reconstrói os muros em 52 dias, apesar da oposição.",
    ],
    people: ["Ciro", "Zorobabel", "Esdras", "Neemias"],
    verse: { book: "neemias", chapter: 8, verse: 10, label: "Neemias 8:10" },
  },
  {
    id: "ester",
    era: "exilio",
    title: "Ester na Pérsia",
    date: "c. 480 a.C.",
    summary:
      "Uma jovem judia se torna rainha da Pérsia e arrisca a própria vida para salvar seu povo de um plano de extermínio.",
    details: [
      "O nome de Deus não aparece no livro, mas o cuidado de Deus está em tudo.",
      "Mordecai lembra Ester de que ela chegou ao trono para aquele momento.",
      "A festa de Purim celebra esse livramento até hoje.",
    ],
    people: ["Ester", "Mordecai", "Hamã", "Assuero"],
    verse: { book: "ester", chapter: 4, verse: 14, label: "Ester 4:14" },
  },
  {
    id: "silencio",
    era: "silencio",
    title: "Os 400 anos entre os Testamentos",
    date: "c. 430–5 a.C.",
    summary:
      "Depois de Malaquias, não surgem novos livros proféticos. Gregos e romanos dominam a região enquanto o povo espera o Messias.",
    details: [
      "O grego se espalha e o Antigo Testamento é traduzido para essa língua.",
      "Surgem as sinagogas, os fariseus e os saduceus.",
      "Roma constrói estradas e traz uma paz que facilitaria a pregação do evangelho.",
    ],
    people: ["Os macabeus", "Herodes, o Grande"],
    verse: { book: "malaquias", chapter: 4, verse: 2, label: "Malaquias 4:2" },
  },
  {
    id: "nascimento",
    era: "jesus",
    title: "Nascimento de Jesus",
    date: "c. 5 a.C.",
    summary:
      "O Filho de Deus nasce em Belém, de uma virgem, cumprindo as promessas feitas desde Gênesis.",
    details: [
      "Nasce na cidade de Davi, como Miquéias tinha anunciado.",
      "Os primeiros a ouvir a notícia são pastores simples.",
      "Deus se faz homem para salvar o homem.",
    ],
    people: ["Jesus", "Maria", "José", "Os pastores", "Os magos"],
    verse: { book: "lucas", chapter: 2, verse: 11, label: "Lucas 2:11" },
  },
  {
    id: "ministerio",
    era: "jesus",
    title: "Ministério de Jesus",
    date: "c. 27–30 d.C.",
    summary:
      "Jesus é batizado, chama os doze discípulos, ensina, cura e anuncia que o Reino de Deus chegou.",
    details: [
      "O Sermão do Monte resume a vida no Reino.",
      "As parábolas revelam o Reino a quem tem ouvidos para ouvir.",
      "Os milagres mostram quem Ele é: Senhor sobre doença, natureza e morte.",
    ],
    people: ["Jesus", "João Batista", "Os doze discípulos"],
    verse: { book: "marcos", chapter: 1, verse: 15, label: "Marcos 1:15" },
  },
  {
    id: "cruz",
    era: "jesus",
    title: "A crucificação",
    date: "c. 30 d.C.",
    summary:
      "Na semana da Páscoa, Jesus é traído, julgado e crucificado. Ele entrega a vida como o Cordeiro de Deus pelos pecados.",
    details: [
      "A última ceia mostra o sentido da cruz: corpo entregue e sangue derramado.",
      "O véu do Templo se rasga: o caminho até Deus está aberto.",
      "\"Está consumado\": a obra da salvação foi concluída.",
    ],
    people: ["Jesus", "Pedro", "Judas", "Pilatos"],
    verse: { book: "joao", chapter: 19, verse: 30, label: "João 19:30" },
  },
  {
    id: "ressurreicao",
    era: "jesus",
    title: "Ressurreição e ascensão",
    date: "c. 30 d.C.",
    summary:
      "Ao terceiro dia, Jesus ressuscita. Aparece aos discípulos, envia a Igreja ao mundo e sobe aos céus.",
    details: [
      "As primeiras testemunhas do túmulo vazio são mulheres.",
      "A Grande Comissão: fazer discípulos de todas as nações.",
      "A ressurreição é o centro da fé cristã.",
    ],
    people: ["Jesus", "Maria Madalena", "Tomé", "Pedro"],
    verse: { book: "mateus", chapter: 28, verse: 6, label: "Mateus 28:6" },
  },
  {
    id: "pentecostes",
    era: "igreja",
    title: "Pentecostes",
    date: "c. 30 d.C.",
    summary:
      "O Espírito Santo desce sobre os discípulos em Jerusalém. Pedro prega e quase três mil pessoas se convertem.",
    details: [
      "Cada um ouve as grandezas de Deus na própria língua.",
      "Nasce a Igreja: ensino, comunhão, partir do pão e oração.",
      "O evangelho começa a sair de Jerusalém para o mundo.",
    ],
    people: ["Pedro", "Os apóstolos"],
    verse: { book: "atos", chapter: 2, verse: 4, label: "Atos 2:4" },
  },
  {
    id: "paulo",
    era: "igreja",
    title: "Paulo e as viagens missionárias",
    date: "c. 34–67 d.C.",
    summary:
      "O perseguidor Saulo encontra Jesus no caminho de Damasco e se torna Paulo, apóstolo que leva o evangelho às nações.",
    details: [
      "Três viagens missionárias e uma última viagem, preso, até Roma.",
      "Igrejas são plantadas por toda a Ásia Menor e a Grécia.",
      "Suas cartas formam boa parte do Novo Testamento.",
    ],
    people: ["Paulo", "Barnabé", "Silas", "Timóteo", "Lucas"],
    verse: { book: "romanos", chapter: 1, verse: 16, label: "Romanos 1:16" },
  },
  {
    id: "nova-criacao",
    era: "consumacao",
    title: "Volta de Cristo e nova criação",
    date: "Promessa futura",
    summary:
      "João recebe a revelação do fim: Cristo volta, o mal é vencido e Deus faz novos céus e nova terra.",
    details: [
      "O livro de Apocalipse foi escrito para encorajar uma igreja perseguida.",
      "O Cordeiro que foi morto é quem vence.",
      "A história que começou num jardim termina numa cidade com Deus no meio do Seu povo.",
    ],
    people: ["Jesus", "João"],
    verse: { book: "apocalipse", chapter: 21, verse: 5, label: "Apocalipse 21:5" },
  },
];
