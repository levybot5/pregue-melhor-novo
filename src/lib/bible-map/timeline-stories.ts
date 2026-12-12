// História completa de cada evento da Linha do Tempo (página de estudo
// /mapa-biblia/linha-do-tempo/[id]). Texto autoral do Pregue Melhor,
// recontando o relato bíblico com palavras próprias.

export type TimelineStory = {
  // Onde o relato está na Bíblia (só referência, sem link).
  passage: string;
  // A história contada, em parágrafos.
  story: string[];
  // O que aprendemos com o evento — aplicação para a vida e a pregação.
  lessons: string[];
};

export const TIMELINE_STORIES: Record<string, TimelineStory> = {
  criacao: {
    passage: "Gênesis 1–2",
    story: [
      "Antes de existir qualquer coisa, Deus já existia. A Bíblia começa sem explicar a origem de Deus, porque Ele não teve origem: Ele é o ponto de partida de tudo. A terra estava sem forma e vazia, coberta de trevas, e o Espírito de Deus pairava sobre as águas.",
      "Então Deus falou. \"Haja luz\", e houve luz. Em seis dias, Deus foi dando forma e enchendo a criação: separou a luz das trevas, as águas de cima das de baixo, fez aparecer a terra seca, as plantas, o sol, a lua e as estrelas, os peixes, as aves e os animais. Ao fim de cada etapa, Ele via que aquilo era bom.",
      "No sexto dia veio o ponto alto: Deus criou o ser humano à Sua imagem e semelhança. Formou Adão do pó da terra, soprou nele o fôlego de vida e o colocou no jardim do Éden para cultivá-lo e guardá-lo. Como não era bom que o homem estivesse só, Deus formou a mulher, Eva, e a trouxe até ele. Ali nasceu a primeira família.",
      "Olhando para tudo o que tinha feito, Deus viu que era muito bom. No sétimo dia, Ele descansou, não por cansaço, mas para mostrar que a obra estava completa, e abençoou e santificou aquele dia.",
    ],
    lessons: [
      "Nada existe por acaso: o mundo tem um Criador e um propósito.",
      "Todo ser humano carrega a imagem de Deus, e por isso tem valor e dignidade.",
      "Fomos criados para viver em comunhão com Deus, cuidando do que Ele nos confiou.",
    ],
  },
  queda: {
    passage: "Gênesis 3",
    story: [
      "No Éden, Adão e Eva tinham tudo: a presença de Deus, alimento com fartura e liberdade. Havia uma única ordem: não comer da árvore do conhecimento do bem e do mal, porque no dia em que comessem, morreriam.",
      "A serpente se aproximou de Eva com uma pergunta: \"É assim que Deus disse?\". Aos poucos, colocou dúvida na palavra de Deus e no Seu caráter, sugerindo que Ele estava escondendo algo bom deles. Eva olhou para o fruto, achou-o desejável, comeu e deu também a Adão, que comeu com ela.",
      "Na mesma hora os olhos deles se abriram, mas não para a glória que esperavam: perceberam que estavam nus e sentiram vergonha. Quando ouviram Deus andando no jardim, se esconderam. Deus chamou: \"Onde estás?\". Adão culpou a mulher, e a mulher culpou a serpente.",
      "Vieram as consequências: dor, trabalho pesado, conflito e a morte. Mas, antes de tirá-los do jardim, Deus fez duas coisas cheias de graça: prometeu que um descendente da mulher esmagaria a cabeça da serpente e os vestiu com peles de animais. Desde o primeiro pecado, Deus já anunciava a salvação.",
    ],
    lessons: [
      "O pecado quase sempre começa com uma dúvida sobre a bondade de Deus.",
      "Esconder-se e culpar os outros não resolve a culpa; só Deus pode cobri-la.",
      "Mesmo no juízo, Deus abre um caminho de esperança.",
    ],
  },
  diluvio: {
    passage: "Gênesis 6–9",
    story: [
      "As gerações passaram e a maldade humana se multiplicou. A Bíblia diz que toda a imaginação do coração do homem era continuamente má e que a terra estava cheia de violência. Deus se entristeceu por ter feito o homem.",
      "Em meio a tudo isso, havia um homem diferente: Noé, que andava com Deus. Deus lhe revelou que traria um dilúvio sobre a terra e mandou construir uma arca de madeira, com medidas exatas, para salvar sua família e um casal de cada espécie de animal. Noé obedeceu, mesmo sem nunca ter visto algo parecido.",
      "Quando tudo ficou pronto, Noé, sua mulher, seus três filhos e as noras entraram, e o próprio Deus fechou a porta. Choveu quarenta dias e quarenta noites, e as águas cobriram a terra por meses. Do lado de fora, tudo foi destruído; dentro da arca, a vida foi preservada.",
      "Quando as águas baixaram, Noé saiu e a primeira coisa que fez foi adorar a Deus com um altar. Deus fez então uma aliança: nunca mais destruiria a terra com um dilúvio, e colocou o arco nas nuvens como sinal dessa promessa.",
    ],
    lessons: [
      "Deus leva o pecado a sério, mas sempre oferece um lugar de salvação.",
      "Obedecer quando ninguém entende é uma marca da verdadeira fé.",
      "As promessas de Deus continuam de pé, geração após geração.",
    ],
  },
  babel: {
    passage: "Gênesis 11:1–9",
    story: [
      "Depois do dilúvio, os descendentes de Noé se multiplicaram, e toda a terra falava a mesma língua. Ao chegarem a uma planície na terra de Sinar, decidiram construir uma cidade e uma torre cujo topo chegasse aos céus.",
      "O motivo estava na própria fala deles: \"Façamos para nós um nome, para que não sejamos espalhados\". Deus tinha mandado a humanidade encher a terra, mas eles queriam se concentrar num só lugar e conquistar glória por conta própria.",
      "O Senhor desceu para ver a cidade e confundiu a língua deles, de modo que um não entendia o outro. A obra parou, e os povos foram espalhados por toda a terra. Por isso a cidade foi chamada Babel, que lembra a palavra \"confusão\".",
      "Logo depois desse relato, a Bíblia apresenta a genealogia que leva até Abrão. Enquanto os homens tentavam fazer um nome para si, Deus estava preparando o homem a quem Ele mesmo daria um grande nome.",
    ],
    lessons: [
      "O orgulho humano sempre tenta chegar ao céu sem Deus, e sempre falha.",
      "Nome e honra verdadeiros vêm de Deus, não das nossas conquistas.",
      "Em Pentecostes, Deus reúne de novo os povos, agora pela pregação do evangelho.",
    ],
  },
  abraao: {
    passage: "Gênesis 12–22",
    story: [
      "Abrão morava em Ur dos caldeus, numa família que servia a outros deuses. Um dia, Deus o chamou: \"Sai da tua terra, da tua parentela e da casa de teu pai, para a terra que eu te mostrarei\". Com o chamado veio a promessa: Deus faria dele uma grande nação, engrandeceria o seu nome e, nele, todas as famílias da terra seriam abençoadas.",
      "Abrão tinha setenta e cinco anos e sua mulher, Sarai, era estéril. Mesmo assim, ele partiu. Chegou a Canaã, levantou altares ao Senhor e passou a viver como peregrino. Deus renovou a promessa várias vezes, mostrando as estrelas do céu e dizendo que assim seria a sua descendência. Abrão creu, e isso lhe foi imputado como justiça.",
      "A espera foi longa e cheia de tropeços: houve medo no Egito e a tentativa de cumprir a promessa do próprio jeito, com Agar e Ismael. Ainda assim, Deus mudou seu nome para Abraão, \"pai de muitas nações\", e o de Sarai para Sara. Aos cem anos de Abraão, nasceu Isaque, o filho prometido.",
      "Anos depois veio a maior prova: Deus pediu que Abraão oferecesse Isaque em sacrifício. Abraão obedeceu, crendo que Deus proveria. No último instante, Deus o deteve e providenciou um carneiro no lugar do menino. Aquele monte ficou conhecido como \"o Senhor proverá\".",
    ],
    lessons: [
      "Fé é obedecer a Deus mesmo sem ver o caminho inteiro.",
      "Deus cumpre as Suas promessas no tempo Dele, não no nosso.",
      "O Senhor provê o sacrifício: um retrato do que Deus faria em Jesus.",
    ],
  },
  "isaque-jaco": {
    passage: "Gênesis 24–36",
    story: [
      "Isaque cresceu como herdeiro da promessa. Abraão enviou seu servo para buscar uma esposa entre os seus parentes, e Deus guiou o servo até Rebeca, que aceitou deixar sua casa e se casar com Isaque. Por anos ela também foi estéril, até que Deus ouviu a oração de Isaque e ela ficou grávida de gêmeos: Esaú e Jacó.",
      "Esaú era caçador e o preferido do pai; Jacó era tranquilo e o preferido da mãe. Jacó comprou a primogenitura de Esaú por um prato de comida e, mais tarde, com a ajuda de Rebeca, enganou o pai já cego para receber a bênção. Com medo da vingança do irmão, fugiu para a casa do tio Labão.",
      "No caminho, dormindo com uma pedra como travesseiro, Jacó sonhou com uma escada que ligava a terra ao céu, com anjos subindo e descendo, e ouviu Deus confirmar a ele a promessa feita a Abraão. Chamou o lugar de Betel, \"casa de Deus\". Na casa de Labão, o enganador foi enganado: trabalhou anos, casou-se com Lia e Raquel e teve muitos filhos.",
      "Na volta para casa, ainda com medo de Esaú, Jacó lutou a noite inteira com um homem enviado por Deus e não o soltou sem ser abençoado. Saiu dali mancando e com um novo nome: Israel. Depois se reconciliou com Esaú. Seus doze filhos dariam origem às doze tribos de Israel.",
    ],
    lessons: [
      "Deus continua Sua promessa mesmo por meio de famílias imperfeitas.",
      "O Senhor nos encontra até quando estamos fugindo.",
      "Às vezes Deus nos transforma por meio da luta e nos deixa marcas para lembrarmos Dele.",
    ],
  },
  jose: {
    passage: "Gênesis 37–50",
    story: [
      "José era o filho preferido de Jacó e ganhou dele uma túnica especial. Também teve sonhos em que seus irmãos se curvavam diante dele. Cheios de inveja, os irmãos o jogaram numa cisterna e depois o venderam como escravo para comerciantes que iam para o Egito. Ao pai, disseram que uma fera o tinha matado.",
      "No Egito, José foi comprado por Potifar, um oficial de Faraó. Deus estava com ele, e tudo prosperava em suas mãos. Mas a mulher de Potifar tentou seduzi-lo e, como ele recusou, o acusou falsamente. José foi parar na prisão. Lá também Deus estava com ele, e José interpretou os sonhos de dois servos do rei.",
      "Anos depois, Faraó teve sonhos que ninguém sabia explicar. José foi chamado e, dando glória a Deus, revelou que viriam sete anos de fartura seguidos de sete anos de fome. Faraó o colocou como governador de todo o Egito para preparar o país. Aos trinta anos, o escravo e prisioneiro se tornou o segundo homem mais poderoso do império.",
      "Quando a fome chegou, os irmãos de José foram ao Egito comprar comida e se curvaram diante dele sem reconhecê-lo. Depois de prová-los, José se revelou chorando e os perdoou. A família inteira se mudou para o Egito. Ao fim, José resumiu toda a sua história: os irmãos tinham planejado o mal, mas Deus o transformou em bem para salvar muitas vidas.",
    ],
    lessons: [
      "Deus está presente mesmo nos lugares mais injustos e escuros.",
      "A fidelidade no pouco prepara para o muito.",
      "O perdão quebra ciclos de ódio e abre caminho para a restauração.",
    ],
  },
  exodo: {
    passage: "Êxodo 1–15",
    story: [
      "Séculos depois de José, os descendentes de Jacó tinham se multiplicado no Egito. Um novo Faraó, com medo deles, os escravizou e mandou matar os meninos hebreus. Um desses meninos foi escondido pela mãe num cesto no rio Nilo e acabou sendo criado pela filha de Faraó: era Moisés.",
      "Já adulto, Moisés matou um egípcio que espancava um hebreu e fugiu para o deserto, onde viveu quarenta anos como pastor. Ali Deus lhe apareceu numa sarça que ardia sem se consumir. Revelou Seu nome, \"EU SOU O QUE SOU\", e o enviou de volta ao Egito para libertar o povo.",
      "Moisés e seu irmão Arão foram a Faraó com a ordem de Deus: \"Deixa ir o meu povo\". Faraó endureceu o coração, e Deus enviou dez pragas sobre o Egito. Na última, o anjo da morte passou pela terra, mas poupou as casas cujas portas estavam marcadas com o sangue de um cordeiro. Essa noite ficou conhecida como a Páscoa, e Faraó finalmente deixou o povo sair.",
      "Pouco depois, Faraó se arrependeu e perseguiu os hebreus com seu exército até o mar Vermelho. Encurralado, o povo entrou em pânico. Moisés disse: \"O Senhor pelejará por vós\". Deus abriu o mar, Israel atravessou em terra seca e as águas voltaram sobre os egípcios. Do outro lado, Moisés e Miriã cantaram louvando a Deus pela libertação.",
    ],
    lessons: [
      "Deus ouve o clamor do Seu povo e age no tempo certo.",
      "A salvação vem pelo sangue do cordeiro, como Jesus, o Cordeiro de Deus.",
      "Quando não há saída, o Senhor abre caminho onde não existe caminho.",
    ],
  },
  sinai: {
    passage: "Êxodo 19–40",
    story: [
      "Três meses depois de sair do Egito, o povo acampou diante do monte Sinai. Deus disse a Moisés que Israel seria a Sua propriedade particular, um reino de sacerdotes e uma nação santa. O monte se cobriu de fumaça, houve trovões e relâmpagos, e o povo tremeu diante da presença de Deus.",
      "Ali Deus entregou os Dez Mandamentos, começando com as palavras \"Eu sou o Senhor teu Deus, que te tirei da terra do Egito\". Antes de pedir obediência, Ele lembrou o que já tinha feito por eles. Depois vieram leis sobre a adoração, a justiça e a vida em comunidade.",
      "Enquanto Moisés estava no monte, o povo perdeu a paciência e pediu a Arão um deus que pudessem ver. Fizeram um bezerro de ouro e o adoraram. Moisés desceu, quebrou as tábuas da lei e intercedeu pelo povo. Deus perdoou, renovou a aliança e escreveu de novo os mandamentos.",
      "Deus também deu as instruções para construir o tabernáculo, uma tenda onde Ele habitaria no meio do povo. Ali seriam oferecidos sacrifícios pelos pecados. Quando a obra ficou pronta, a glória do Senhor encheu o tabernáculo.",
    ],
    lessons: [
      "Deus primeiro salva e depois ensina como viver como povo salvo.",
      "A idolatria é trocar o Deus invisível por algo que podemos controlar.",
      "Deus deseja habitar no meio do Seu povo, e em Cristo Ele veio habitar entre nós.",
    ],
  },
  deserto: {
    passage: "Números 13–14; Deuteronômio 8",
    story: [
      "Do Sinai, o povo seguiu em direção a Canaã. Moisés enviou doze espias para observar a terra. Eles voltaram com frutos enormes e confirmaram que a terra era boa, mas dez deles espalharam medo: as cidades eram fortificadas e os moradores pareciam gigantes. Só Josué e Calebe disseram que, com Deus, era possível conquistar.",
      "O povo ouviu o medo e chorou a noite inteira, querendo até escolher outro líder e voltar ao Egito. Por causa dessa incredulidade, Deus declarou que aquela geração não entraria na terra. Os israelitas ficariam quarenta anos no deserto, um ano para cada dia de espionagem.",
      "Mesmo nesse tempo de disciplina, Deus não abandonou o povo. Todos os dias havia maná no chão, água saiu da rocha, a nuvem os guiava de dia e a coluna de fogo à noite. As roupas e as sandálias deles não se gastaram.",
      "No fim dos quarenta anos, com uma nova geração diante da terra prometida, Moisés fez seus últimos discursos, registrados em Deuteronômio. Lembrou ao povo que Deus os tinha conduzido no deserto para humilhá-los, prová-los e ensinar que o homem não vive só de pão, mas de toda palavra que sai da boca do Senhor.",
    ],
    lessons: [
      "A incredulidade pode atrasar o que Deus já preparou para nós.",
      "No deserto, Deus disciplina, mas também sustenta cada dia.",
      "Vivemos da Palavra de Deus, não apenas do que é visível.",
    ],
  },
  conquista: {
    passage: "Josué 1–24",
    story: [
      "Moisés morreu e Josué assumiu a liderança. Deus lhe disse para ser forte e corajoso, meditar na Lei dia e noite e não temer, porque o Senhor estaria com ele por onde andasse. Josué enviou dois espias a Jericó, e eles foram escondidos por Raabe, uma mulher da cidade que creu no Deus de Israel.",
      "Para entrar na terra, o povo precisava atravessar o rio Jordão em época de cheia. Quando os sacerdotes que carregavam a arca molharam os pés na água, o rio parou, e Israel passou em terra seca, assim como seus pais tinham passado pelo mar Vermelho.",
      "A primeira cidade foi Jericó, cercada de muralhas. Deus deu uma estratégia estranha: marchar ao redor da cidade uma vez por dia durante seis dias e, no sétimo, sete vezes, tocar as trombetas e gritar. O povo obedeceu, e as muralhas caíram. Raabe e sua família foram salvas.",
      "Seguiram-se outras batalhas, com vitórias quando o povo obedecia e derrotas quando havia pecado no meio dele, como em Ai. A terra foi repartida entre as tribos. No fim da vida, Josué reuniu o povo e o desafiou a escolher a quem serviria, declarando: \"Eu e a minha casa serviremos ao Senhor\".",
    ],
    lessons: [
      "A coragem para avançar vem da presença de Deus, não da nossa força.",
      "As vitórias de Deus às vezes vêm por caminhos que parecem não fazer sentido.",
      "Cada geração e cada família precisa escolher servir ao Senhor.",
    ],
  },
  juizes: {
    passage: "Juízes 2–21",
    story: [
      "Depois da morte de Josué, surgiu uma geração que não conhecia o Senhor nem as obras que Ele tinha feito. O povo passou a adorar os deuses dos cananeus. Então Deus permitiu que povos vizinhos os oprimissem.",
      "Quando a opressão ficava insuportável, o povo clamava a Deus, e Ele levantava um juiz, um libertador, para salvá-los. Enquanto o juiz vivia, havia paz. Quando morria, o povo voltava a se corromper, ainda mais do que antes. Esse ciclo se repete várias vezes no livro.",
      "Entre os juízes estão Débora, profetisa que liderou Israel com sabedoria e coragem; Gideão, um homem medroso que Deus usou com apenas trezentos soldados para vencer os midianitas; e Sansão, dono de uma força extraordinária, mas fraco diante das próprias paixões.",
      "Os últimos capítulos mostram o fundo do poço: idolatria, violência e guerra entre as próprias tribos. O livro termina com uma frase que resume a época: naqueles dias não havia rei em Israel, e cada um fazia o que parecia certo aos seus olhos.",
    ],
    lessons: [
      "Uma geração que não conhece a Deus por si mesma se desvia rapidamente.",
      "Deus responde ao clamor do arrependimento, mesmo depois de muitas quedas.",
      "Quando cada um faz o que acha certo, o resultado é caos; precisamos de um Rei.",
    ],
  },
  rute: {
    passage: "Rute 1–4",
    story: [
      "Na época dos juízes, houve fome em Israel, e Elimeleque se mudou de Belém para Moabe com a esposa, Noemi, e os dois filhos. Lá os filhos se casaram com moabitas, Orfa e Rute. Com o tempo, morreram Elimeleque e os dois filhos, e Noemi ficou sozinha com as noras.",
      "Noemi decidiu voltar para Belém e pediu que as noras ficassem em sua terra. Orfa voltou, mas Rute se agarrou à sogra e disse: \"Aonde quer que tu fores, irei eu; o teu povo é o meu povo, o teu Deus é o meu Deus\". As duas chegaram a Belém no início da colheita da cevada.",
      "Para sustentar a casa, Rute foi colher as espigas que sobravam nos campos e foi parar justamente no campo de Boaz, um parente rico de Elimeleque. Boaz soube da fidelidade de Rute à sogra, a tratou com bondade e mandou que deixassem espigas de propósito para ela.",
      "Orientada por Noemi, Rute pediu a Boaz que agisse como resgatador da família. Boaz resolveu a questão publicamente, na porta da cidade, e se casou com Rute. Eles tiveram um filho, Obede, avô do rei Davi. A estrangeira fiel entrou na linhagem do Messias.",
    ],
    lessons: [
      "Deus trabalha nos detalhes do dia a dia, até no campo onde vamos colher.",
      "A lealdade e o amor que permanecem são preciosos para Deus.",
      "Boaz, o resgatador, aponta para Cristo, que nos resgata e nos dá um lar.",
    ],
  },
  "samuel-saul": {
    passage: "1 Samuel 1–15",
    story: [
      "Ana era estéril e chorava diante de Deus no santuário de Siló. Prometeu que, se tivesse um filho, o entregaria ao Senhor. Deus ouviu, e nasceu Samuel. Ainda menino, ele foi levado para servir com o sacerdote Eli. Certa noite, Deus o chamou pelo nome, e Samuel respondeu: \"Fala, porque o teu servo ouve\".",
      "Samuel cresceu como profeta e juiz de Israel. Já idoso, o povo lhe pediu um rei para ser como as outras nações. Samuel ficou triste, mas Deus disse que não era Samuel que estava sendo rejeitado, e sim o próprio Deus. Mesmo assim, mandou atender ao pedido.",
      "O escolhido foi Saul, alto e de boa aparência. No começo ele foi humilde e venceu batalhas. Mas logo passou a agir por conta própria: ofereceu um sacrifício que não lhe cabia, por impaciência, e depois desobedeceu a uma ordem clara de Deus na guerra contra os amalequitas, guardando o melhor do despojo.",
      "Quando Samuel o confrontou, Saul disse que tinha guardado os animais para sacrificar a Deus. Samuel respondeu que obedecer é melhor do que sacrificar. Por ter rejeitado a palavra do Senhor, Saul foi rejeitado como rei, e Deus começou a preparar outro.",
    ],
    lessons: [
      "Orações sinceras e entregues a Deus são ouvidas.",
      "Pedir o que todo mundo tem pode ser uma forma de rejeitar a direção de Deus.",
      "Deus não quer sacrifícios no lugar de obediência.",
    ],
  },
  davi: {
    passage: "1 Samuel 16 – 2 Samuel 24",
    story: [
      "Deus enviou Samuel a Belém, à casa de Jessé, para ungir o novo rei. Os filhos mais velhos passaram, mas Deus disse que o homem vê a aparência e o Senhor vê o coração. O escolhido foi o mais novo, Davi, que estava cuidando das ovelhas.",
      "Pouco depois, o gigante filisteu Golias desafiava o exército de Israel e ninguém tinha coragem de enfrentá-lo. Davi, ainda jovem, foi ao combate com uma funda e cinco pedras, dizendo que ia em nome do Senhor dos Exércitos. Com uma pedra, derrubou o gigante.",
      "Saul ficou com inveja e perseguiu Davi por anos. Mesmo tendo duas chances de matar o rei, Davi não levantou a mão contra o ungido do Senhor. Depois da morte de Saul, Davi se tornou rei, conquistou Jerusalém e levou a arca para lá. Deus prometeu que da sua descendência viria um trono que duraria para sempre.",
      "No auge do reinado, Davi cometeu adultério com Bate-Seba e mandou matar o marido dela, Urias. O profeta Natã o confrontou, e Davi se arrependeu de coração; o Salmo 51 nasceu desse momento. Ele colheu consequências duras na família, mas ficou conhecido como um homem segundo o coração de Deus.",
    ],
    lessons: [
      "Deus escolhe pelo coração, não pela aparência ou posição.",
      "Gigantes caem quando enfrentados em nome do Senhor.",
      "Até grandes servos caem, mas o arrependimento verdadeiro encontra perdão.",
    ],
  },
  salomao: {
    passage: "1 Reis 1–11",
    story: [
      "Davi passou o trono a seu filho Salomão. No início do reinado, Deus apareceu a Salomão em sonho e disse: \"Pede o que queres que eu te dê\". Salomão pediu um coração sábio para governar o povo com justiça. Deus se agradou e lhe deu sabedoria, e também riquezas e honra, que ele não tinha pedido.",
      "A sabedoria de Salomão ficou famosa no caso das duas mulheres que disputavam um bebê: ao propor dividir a criança, ele revelou quem era a verdadeira mãe. Reis e rainhas, como a rainha de Sabá, vinham de longe para ouvi-lo. Muitos dos Provérbios vêm dele.",
      "Salomão construiu o Templo em Jerusalém, o sonho de seu pai. Na inauguração, orou diante de todo o povo reconhecendo que nem os céus podiam conter a Deus, quanto mais aquela casa. A glória do Senhor encheu o Templo.",
      "Com o tempo, porém, Salomão se casou com muitas mulheres estrangeiras, e elas desviaram seu coração para outros deuses. Ele chegou a construir altares para ídolos. Deus anunciou que, por isso, o reino seria dividido depois da sua morte.",
    ],
    lessons: [
      "Sabedoria para servir bem vale mais do que riqueza.",
      "Começar bem não garante terminar bem; é preciso guardar o coração.",
      "Pequenas concessões, repetidas, podem afastar até o mais sábio de Deus.",
    ],
  },
  divisao: {
    passage: "1 Reis 12–14",
    story: [
      "Quando Salomão morreu, seu filho Roboão foi a Siquém para ser coroado. O povo, cansado dos pesados impostos e trabalhos do reinado anterior, pediu que ele aliviasse o fardo.",
      "Os conselheiros mais velhos aconselharam Roboão a ouvir o povo e servi-lo. Os jovens que cresceram com ele aconselharam o contrário: endurecer ainda mais. Roboão seguiu os jovens e respondeu com dureza.",
      "As dez tribos do norte se rebelaram e fizeram de Jeroboão o seu rei. Formou-se o reino de Israel, ao norte, enquanto Judá e Benjamim permaneceram com Roboão, formando o reino de Judá, ao sul, com capital em Jerusalém.",
      "Com medo de que o povo voltasse a Jerusalém para adorar no Templo, Jeroboão fez dois bezerros de ouro, um em Betel e outro em Dã, e disse: \"Eis aqui teus deuses\". Esse pecado marcaria o reino do norte por toda a sua história.",
    ],
    lessons: [
      "Liderança que não ouve e não serve divide o povo.",
      "Escolher conselhos pela conveniência, e não pela sabedoria, traz ruína.",
      "Mudar a adoração por medo de perder o controle leva à idolatria.",
    ],
  },
  elias: {
    passage: "1 Reis 17 – 2 Reis 13",
    story: [
      "No reino do norte, o rei Acabe e sua esposa Jezabel promoveram o culto a Baal. Deus enviou o profeta Elias, que anunciou uma seca de anos. Durante esse tempo, Deus sustentou Elias com corvos junto a um ribeiro e depois por meio de uma viúva pobre em Sarepta, cuja farinha e azeite não acabaram.",
      "Depois de três anos e meio, Elias desafiou os quatrocentos e cinquenta profetas de Baal no monte Carmelo. Perguntou ao povo até quando ficariam em dúvida entre dois caminhos. Cada lado prepararia um sacrifício, e o Deus que respondesse com fogo seria o verdadeiro Deus. Os profetas de Baal gritaram o dia todo, sem resposta.",
      "Elias encharcou seu altar com água e orou de forma simples. Fogo caiu do céu e consumiu tudo, até a água. O povo se prostrou dizendo: \"Só o Senhor é Deus\". Logo depois, voltou a chover.",
      "Ameaçado por Jezabel, Elias fugiu e pediu para morrer. Deus cuidou dele, deu comida e descanso e falou com ele numa voz mansa e delicada. Elias foi levado ao céu num redemoinho, e seu discípulo Eliseu continuou a obra com o dobro do seu espírito.",
    ],
    lessons: [
      "Não dá para servir a Deus e a outros deuses ao mesmo tempo.",
      "Deus sustenta Seus servos de formas inesperadas.",
      "Depois de grandes vitórias também vem o cansaço, e Deus cuida de nós nele.",
    ],
  },
  "queda-israel": {
    passage: "2 Reis 17",
    story: [
      "Ao longo de cerca de duzentos anos, o reino do norte teve dezenove reis, e nenhum deles é aprovado por Deus na Bíblia. Golpes, assassinatos e idolatria se repetiram de uma dinastia para outra.",
      "Deus não ficou calado. Enviou profetas como Amós, que denunciou a injustiça contra os pobres, e Oséias, que mostrou a infidelidade do povo como a de uma esposa adúltera, a quem Deus ainda queria de volta. Os avisos se repetiram, mas o povo endureceu o coração.",
      "A Assíria, o grande império da época, cercou Samaria, a capital, por três anos. Em 722 a.C., a cidade caiu. Grande parte do povo foi levada cativa e espalhada por outras terras, e estrangeiros foram trazidos para ocupar a região.",
      "A Bíblia explica com clareza o motivo: o povo pecou contra o Senhor, adorou outros deuses e rejeitou os avisos dos profetas. Dessa mistura de povos surgiram mais tarde os samaritanos, que aparecem nos Evangelhos.",
    ],
    lessons: [
      "A paciência de Deus é grande, mas tem um limite.",
      "Ignorar repetidamente a voz de Deus endurece o coração.",
      "As escolhas espirituais de um povo trazem consequências históricas.",
    ],
  },
  exilio: {
    passage: "2 Reis 24–25; Jeremias",
    story: [
      "O reino de Judá durou mais tempo que o do norte e teve alguns reis fiéis, como Ezequias e Josias, que fizeram reformas e voltaram a ensinar a Lei. Mas, no geral, Judá seguiu o mesmo caminho de idolatria.",
      "O profeta Jeremias passou décadas chamando o povo ao arrependimento e anunciando que, se não mudasse, a Babilônia viria. Foi ridicularizado, preso e jogado numa cisterna. Os falsos profetas diziam que estava tudo bem.",
      "Nabucodonosor, rei da Babilônia, invadiu Judá em ondas a partir de 605 a.C., levando jovens nobres e depois milhares de pessoas. Em 586 a.C., Jerusalém foi destruída, os muros derrubados e o Templo de Salomão queimado. O povo foi levado para o exílio.",
      "Ainda assim, Deus deu esperança. Por meio de Jeremias, mandou o povo construir casas, plantar e buscar a paz da cidade onde estavam. Prometeu que, depois de setenta anos, os traria de volta, porque Seus planos para eles eram de paz, e não de mal.",
    ],
    lessons: [
      "Deus avisa muitas vezes antes de disciplinar.",
      "A disciplina de Deus não é o fim da história, mas o caminho da restauração.",
      "É possível servir a Deus e ser bênção mesmo longe de casa.",
    ],
  },
  daniel: {
    passage: "Daniel 1–12",
    story: [
      "Entre os primeiros jovens levados para a Babilônia estavam Daniel, Hananias, Misael e Azarias, que receberam nomes babilônicos: Beltessazar, Sadraque, Mesaque e Abede-Nego. Foram escolhidos para servir no palácio, mas decidiram não se contaminar com a comida do rei. Deus os honrou com saúde e sabedoria.",
      "Nabucodonosor teve um sonho com uma grande estátua de vários metais, destruída por uma pedra. Daniel, depois de orar com os amigos, revelou o sonho e o significado: reinos humanos viriam e passariam, mas Deus levantaria um reino que jamais seria destruído.",
      "Mais tarde, os três amigos se recusaram a se curvar diante de uma estátua de ouro e foram lançados numa fornalha aquecida sete vezes mais. O rei viu quatro homens andando no fogo, e eles saíram sem nem cheiro de fumaça. Já idoso, sob o rei Dario, Daniel continuou orando três vezes ao dia mesmo com a proibição e foi lançado na cova dos leões. Deus fechou a boca dos leões.",
      "Daniel também recebeu visões sobre os impérios que viriam e sobre o Filho do Homem, que receberia um reino eterno. Jesus usaria esse título para falar de si mesmo.",
    ],
    lessons: [
      "Dá para ser fiel a Deus trabalhando num ambiente que não O conhece.",
      "Deus não nos livra sempre do fogo, mas está conosco no fogo.",
      "Os reinos deste mundo passam; o Reino de Deus permanece.",
    ],
  },
  retorno: {
    passage: "Esdras; Neemias; Ageu",
    story: [
      "Em 539 a.C., a Babilônia caiu diante dos persas. No ano seguinte, o rei Ciro publicou um decreto permitindo que os judeus voltassem a Jerusalém para reconstruir o Templo, exatamente como os profetas tinham anunciado.",
      "Um primeiro grupo voltou liderado por Zorobabel. Lançaram os alicerces do Templo com louvor e choro, mas a oposição dos vizinhos e o desânimo pararam a obra por anos. Os profetas Ageu e Zacarias animaram o povo, e o Templo foi concluído em 516 a.C.",
      "Décadas depois, Esdras, sacerdote e escriba, voltou com outro grupo para ensinar a Lei de Deus. Mais tarde, Neemias, copeiro do rei persa, soube que os muros de Jerusalém continuavam derrubados. Chorou, orou e pediu permissão para reconstruí-los.",
      "Mesmo com zombaria e ameaças, trabalhando com uma mão na obra e outra na arma, o povo reconstruiu os muros em cinquenta e dois dias. Depois, Esdras leu a Lei em voz alta diante de todos, o povo chorou ao ouvir, e Neemias disse que não se entristecessem, porque a alegria do Senhor era a força deles.",
    ],
    lessons: [
      "Deus cumpre Suas promessas, até as que parecem esquecidas.",
      "Desânimo e oposição são enfrentados com oração e trabalho.",
      "Reconstruir a vida começa por voltar a ouvir a Palavra.",
    ],
  },
  ester: {
    passage: "Ester 1–10",
    story: [
      "Nem todos os judeus voltaram para Jerusalém; muitos continuaram espalhados pelo Império Persa. Em Susã, a capital, vivia Ester, uma jovem órfã criada pelo primo Mordecai. O rei Assuero procurava uma nova rainha, e Ester foi escolhida, sem revelar que era judia.",
      "Hamã, o homem mais poderoso depois do rei, odiava Mordecai porque ele não se curvava diante dele. Para se vingar, convenceu o rei a publicar um decreto que mandava exterminar todos os judeus do império num dia marcado.",
      "Mordecai pediu que Ester intercedesse pelo povo. Ir ao rei sem ser chamada podia custar a vida. Mordecai disse que, se ela ficasse calada, o livramento viria de outro lugar, e perguntou: quem sabe se não foi para um momento como este que ela chegou ao trono? Ester pediu que o povo jejuasse e decidiu ir, dizendo: \"Se perecer, pereci\".",
      "O rei a recebeu. Em dois banquetes, Ester revelou o plano de Hamã, que acabou enforcado na forca que tinha preparado para Mordecai. Um novo decreto permitiu que os judeus se defendessem, e o povo foi salvo. A festa de Purim nasceu para lembrar esse livramento.",
    ],
    lessons: [
      "Deus age nos bastidores, mesmo quando Seu nome não aparece.",
      "Posição e influência são dadas para servir ao propósito de Deus.",
      "Coragem é fazer o que é certo mesmo correndo riscos.",
    ],
  },
  silencio: {
    passage: "Malaquias 3–4 (último profeta)",
    story: [
      "Malaquias foi o último profeta do Antigo Testamento. Ele confrontou um povo que oferecia sacrifícios de qualquer jeito e terminou com uma promessa: Deus enviaria um mensageiro, como Elias, para preparar o caminho do Senhor. Depois disso, por cerca de quatrocentos anos, não surgiram novos livros proféticos.",
      "Nesse período, o mundo mudou muito. Alexandre, o Grande, conquistou a região, e a língua e a cultura gregas se espalharam. As Escrituras hebraicas foram traduzidas para o grego, na versão chamada Septuaginta, que seria muito usada pelos primeiros cristãos.",
      "Houve perseguição e resistência: um rei grego profanou o Templo, e os judeus, liderados pela família dos macabeus, se revoltaram e o purificaram, origem da festa de Hanucá. Mais tarde, Roma dominou a região e colocou Herodes como rei da Judeia.",
      "Também surgiram as sinagogas e grupos religiosos como os fariseus e os saduceus. Roma construiu estradas e trouxe certa paz ao império. Sem saber, o mundo estava sendo preparado para a chegada do Messias e para a rápida expansão do evangelho.",
    ],
    lessons: [
      "O silêncio de Deus não significa ausência de Deus.",
      "Deus prepara a história nos bastidores para cumprir Suas promessas.",
      "Esperar com fé também é obediência.",
    ],
  },
  nascimento: {
    passage: "Mateus 1–2; Lucas 1–2",
    story: [
      "O anjo Gabriel visitou o sacerdote Zacarias e anunciou o nascimento de João Batista, o mensageiro que prepararia o caminho. Seis meses depois, o mesmo anjo apareceu a Maria, uma jovem virgem de Nazaré, noiva de José, e anunciou que ela conceberia pelo Espírito Santo e daria à luz o Filho de Deus. Maria respondeu: \"Cumpra-se em mim segundo a tua palavra\".",
      "José pensou em deixá-la em segredo, mas um anjo lhe explicou em sonho o que estava acontecendo, e ele a recebeu como esposa. Por causa de um censo ordenado pelo imperador romano, os dois viajaram até Belém, a cidade de Davi, como o profeta Miquéias tinha anunciado.",
      "Não havia lugar na hospedaria, e Jesus nasceu e foi colocado numa manjedoura. Naquela noite, anjos apareceram a pastores no campo anunciando uma grande alegria: havia nascido o Salvador, que é Cristo, o Senhor. Os pastores foram depressa e encontraram o menino, como tinham ouvido.",
      "Algum tempo depois, magos do Oriente seguiram uma estrela para adorar o rei que tinha nascido e ofereceram ouro, incenso e mirra. Herodes, com medo de perder o trono, mandou matar os meninos de Belém, mas José, avisado em sonho, fugiu com Maria e o menino para o Egito.",
    ],
    lessons: [
      "Deus cumpre as promessas antigas nos mínimos detalhes.",
      "O Salvador veio em humildade, e os simples foram os primeiros a saber.",
      "A resposta certa à Palavra de Deus é a entrega de Maria: faça-se em mim.",
    ],
  },
  ministerio: {
    passage: "Mateus 3–20; Marcos 1–10",
    story: [
      "Por volta dos trinta anos, Jesus foi batizado por João no rio Jordão. O Espírito desceu sobre Ele como pomba, e uma voz do céu declarou: \"Este é o meu Filho amado\". Em seguida, Ele foi levado ao deserto, jejuou quarenta dias e venceu as tentações do diabo usando a Palavra.",
      "Jesus começou a pregar dizendo que o tempo estava cumprido e o Reino de Deus tinha chegado, chamando todos ao arrependimento e à fé no evangelho. Chamou doze discípulos, homens comuns como pescadores e um cobrador de impostos, para andar com Ele.",
      "No Sermão do Monte, Jesus ensinou como vive quem pertence ao Reino: os pobres de espírito são bem-aventurados, o amor alcança até os inimigos e a fé confia no Pai que cuida das aves. Pelas parábolas, como a do semeador e a do filho pródigo, revelou o coração de Deus.",
      "Jesus curou cegos, leprosos e paralíticos, acalmou a tempestade, multiplicou pães e ressuscitou mortos, como Lázaro. Acolheu pecadores e confrontou a hipocrisia religiosa. Quando Pedro confessou que Ele era o Cristo, Jesus começou a anunciar que iria a Jerusalém para sofrer, morrer e ressuscitar.",
    ],
    lessons: [
      "O Reino de Deus chegou na pessoa de Jesus.",
      "Jesus chama pessoas comuns para andar com Ele.",
      "Os milagres mostram quem Ele é; os ensinos mostram como viver com Ele.",
    ],
  },
  cruz: {
    passage: "Mateus 26–27; João 18–19",
    story: [
      "Jesus entrou em Jerusalém montado num jumentinho e foi recebido com ramos e gritos de \"Hosana\". Durante aquela semana, ensinou no Templo e confrontou os líderes religiosos, que decidiram matá-lo. Judas, um dos doze, aceitou trinta moedas de prata para entregá-lo.",
      "Na última ceia, Jesus lavou os pés dos discípulos e partiu o pão dizendo que era o Seu corpo, e deu o cálice dizendo que era o Seu sangue da nova aliança, derramado por muitos. Depois, no Getsêmani, orou angustiado: \"Não seja como eu quero, mas como tu queres\". Ali foi preso.",
      "Jesus foi julgado à noite pelo Sinédrio, enquanto Pedro O negava três vezes do lado de fora. Pela manhã, foi levado a Pilatos, que não encontrou culpa Nele, mas, pressionado pela multidão, mandou açoitá-lo e crucificá-lo no lugar de Barrabás.",
      "No Calvário, Jesus foi crucificado entre dois ladrões. Perdoou quem O crucificava e prometeu o paraíso a um dos ladrões. Ao meio-dia, trevas cobriram a terra. Jesus clamou e disse: \"Está consumado\", e entregou o espírito. O véu do Templo se rasgou de alto a baixo. Seu corpo foi colocado num túmulo novo, fechado com uma pedra.",
    ],
    lessons: [
      "Jesus morreu no nosso lugar, como o Cordeiro de Deus que tira o pecado do mundo.",
      "Na cruz, o amor e a justiça de Deus se encontram.",
      "\"Está consumado\": não há nada a acrescentar à obra de Cristo.",
    ],
  },
  ressurreicao: {
    passage: "Mateus 28; Lucas 24; João 20–21; Atos 1",
    story: [
      "No primeiro dia da semana, bem cedo, algumas mulheres foram ao túmulo levar especiarias para o corpo de Jesus. Encontraram a pedra removida e o túmulo vazio. Um anjo disse: \"Ele não está aqui, porque já ressuscitou, como havia dito\".",
      "Jesus apareceu primeiro a Maria Madalena, chamando-a pelo nome. Depois apareceu aos discípulos reunidos de portas fechadas, mostrou as mãos e o lado e lhes deu paz. Tomé, que não estava ali, só creu quando O viu e declarou: \"Senhor meu, e Deus meu\".",
      "Durante quarenta dias, Jesus apareceu muitas vezes. Explicou aos discípulos de Emaús como toda a Escritura falava Dele, comeu com os discípulos e restaurou Pedro, perguntando três vezes se ele O amava. Mais de quinhentas pessoas O viram ressuscitado.",
      "Antes de subir aos céus, Jesus deu a Grande Comissão: fazer discípulos de todas as nações, batizando e ensinando, com a promessa de estar com eles todos os dias. Mandou que esperassem em Jerusalém o poder do Espírito Santo. Então foi elevado e uma nuvem O encobriu, e os anjos anunciaram que Ele voltaria do mesmo modo.",
    ],
    lessons: [
      "A ressurreição prova que Jesus é quem disse ser.",
      "A morte não tem a última palavra para quem está em Cristo.",
      "Quem encontra o Ressuscitado é enviado a anunciá-lo.",
    ],
  },
  pentecostes: {
    passage: "Atos 2–8",
    story: [
      "Dez dias depois da ascensão, os discípulos estavam reunidos em Jerusalém na festa de Pentecostes. De repente veio do céu um som como de um vento forte, e línguas como de fogo pousaram sobre cada um. Todos ficaram cheios do Espírito Santo e começaram a falar em outras línguas.",
      "Judeus de muitas nações estavam na cidade e cada um ouvia as grandezas de Deus na própria língua. Pedro, o mesmo que tinha negado Jesus, se levantou com coragem e pregou: aquele Jesus que eles crucificaram, Deus ressuscitou e fez Senhor e Cristo. O povo, compungido, perguntou o que fazer, e Pedro chamou ao arrependimento e ao batismo.",
      "Cerca de três mil pessoas foram acrescentadas naquele dia. A nova comunidade perseverava no ensino dos apóstolos, na comunhão, no partir do pão e nas orações, repartia os bens com quem tinha necessidade e crescia a cada dia.",
      "A perseguição veio logo. Pedro e João foram presos, e Estêvão se tornou o primeiro mártir. Mas, espalhados pela perseguição, os cristãos levaram o evangelho para a Judeia, Samaria e além, como Jesus tinha anunciado.",
    ],
    lessons: [
      "A Igreja nasce e avança pelo poder do Espírito Santo, não por força humana.",
      "Deus usa pessoas restauradas, como Pedro, para anunciar Cristo.",
      "Até a perseguição Deus usa para espalhar o evangelho.",
    ],
  },
  paulo: {
    passage: "Atos 9–28",
    story: [
      "Saulo de Tarso era um fariseu zeloso que perseguia os cristãos e aprovou a morte de Estêvão. A caminho de Damasco para prender mais discípulos, foi cercado por uma luz do céu e ouviu: \"Saulo, Saulo, por que me persegues?\". Era Jesus. Cego por três dias, foi visitado por Ananias, recuperou a vista e foi batizado.",
      "O perseguidor passou a pregar Jesus nas sinagogas. Em Antioquia, o Espírito Santo separou Barnabé e Saulo, agora chamado Paulo, para a obra missionária. Na primeira viagem, passaram por Chipre e pela região da Galácia, pregando primeiro aos judeus e depois aos gentios.",
      "Na segunda viagem, com Silas e depois Timóteo, Paulo chegou à Europa: foi preso e liberto em Filipos, pregou em Tessalônica e em Atenas e ficou mais de um ano em Corinto. Na terceira, passou cerca de três anos em Éfeso. Pelo caminho, escreveu cartas às igrejas que tinha plantado.",
      "Em Jerusalém, Paulo foi preso. Por ser cidadão romano, apelou a César e foi levado a Roma, enfrentando um naufrágio no caminho. Em Roma, mesmo preso, continuou pregando e escrevendo. Perto do fim da vida, disse que tinha combatido o bom combate, acabado a carreira e guardado a fé.",
    ],
    lessons: [
      "Ninguém está longe demais para ser alcançado por Jesus.",
      "O evangelho é para todos os povos, sem distinção.",
      "Prisões e sofrimentos não impedem a Palavra de Deus de avançar.",
    ],
  },
  "nova-criacao": {
    passage: "Apocalipse 1–22",
    story: [
      "Já idoso, o apóstolo João estava exilado na ilha de Patmos por causa da Palavra de Deus. Num domingo, teve uma visão de Jesus glorificado, com olhos como chama de fogo, que lhe disse para não temer, porque Ele era o primeiro e o último, o que vive e que esteve morto.",
      "Jesus mandou mensagens a sete igrejas da Ásia, elogiando a fidelidade, corrigindo erros e chamando ao arrependimento. Depois, João viu o trono de Deus e o Cordeiro que tinha sido morto, o único digno de abrir o livro que contém a história.",
      "Seguem-se visões de juízos sobre o mundo, de perseguição contra o povo de Deus e da queda da Babilônia, símbolo de todo sistema que se levanta contra Deus. No fim, Cristo volta como Rei dos reis, o diabo é derrotado e há o juízo final.",
      "Então João viu um novo céu e uma nova terra e a nova Jerusalém descendo do céu. Deus habitará com o Seu povo, enxugará toda lágrima, e não haverá mais morte, nem choro, nem dor. Aquele que está sentado no trono declara: \"Eis que faço novas todas as coisas\". A Bíblia termina com a promessa de Jesus, \"Certamente cedo venho\", e a resposta da Igreja: \"Vem, Senhor Jesus\".",
    ],
    lessons: [
      "A história tem um final, e ele está nas mãos de Cristo.",
      "O sofrimento presente não é a palavra final para o povo de Deus.",
      "A esperança cristã é a volta de Jesus e a nova criação.",
    ],
  },
};
