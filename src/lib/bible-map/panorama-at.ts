import type { Panorama } from "./types";

// Panorama dos livros do Antigo Testamento: contexto histórico, o que
// pouca gente vê e símbolos. Texto autoral do Pregue Melhor. Quando algo
// vem da arqueologia, da tradição ou é debatido, o próprio texto diz.
export const PANORAMA_AT: Record<string, Panorama> = {
  genesis: {
    context: [
      "Os vizinhos de Israel também contavam histórias sobre o começo do mundo. No Enuma Elish, da Babilônia, o universo nasce de uma guerra entre deuses, e o ser humano é feito para ser escravo deles. Gênesis fala para esse mundo e diz o contrário: há um só Deus, que cria pela palavra, sem luta, e faz o homem à Sua imagem.",
      "A vida de Abraão, Isaque e Jacó combina com os costumes do Antigo Oriente: tendas, poços disputados, casamento dentro da família e uma serva que gera filhos no lugar da esposa estéril. Ur, de onde a família saiu, era uma cidade rica, dedicada ao deus da lua.",
    ],
    hidden: [
      ["O sol e a lua não têm nome", "Gênesis 1 fala em \"luminar maior\" e \"luminar menor\". Para os povos vizinhos, Sol e Lua eram deuses. O texto os trata como lâmpadas criadas."],
      ["Deus sempre escolhe o improvável", "Pelo costume, o filho mais velho herdava tudo. Em Gênesis, a promessa passa por Isaque, Jacó, Judá e Efraim, e nenhum deles era o primogênito."],
      ["Deus passou sozinho entre as metades", "No capítulo 15, era costume os dois lados de uma aliança passarem entre os animais partidos. Abraão dorme, e só Deus passa. A promessa depende Dele."],
    ],
    symbols: [
      ["Serpente", "No Egito era sinal de poder real e em Canaã estava ligada à fertilidade. Na Bíblia, é a voz que põe Deus em dúvida."],
      ["Arco nas nuvens", "A palavra hebraica é a mesma do arco de guerra. Deus pendura a arma e faz paz."],
      ["Escada de Jacó", "Lembra as rampas dos templos-torre da Mesopotâmia, mas aqui é Deus quem desce até o homem."],
    ],
  },
  exodo: {
    context: [
      "O Egito era a maior potência da época, e Faraó era tratado como um deus vivo. Há duas datas propostas para a saída: cerca de 1446 a.C., pela conta de 1 Reis 6:1, e cerca de 1260 a.C., no tempo de Ramsés II. Cristãos sérios defendem uma e outra.",
      "A aliança do Sinai tem a forma dos tratados da época entre um grande rei e um povo: apresentação do rei, o que ele já fez, regras, bênçãos e consequências. Deus usou uma linguagem que todos entendiam para dizer quem era o verdadeiro Rei.",
    ],
    hidden: [
      ["As pragas eram um julgamento de deuses", "Êxodo 12:12 diz isso de forma clara. O Nilo, o gado, o sol e o próprio filho de Faraó eram cercados de culto. Um por um, eles falham."],
      ["Duas parteiras têm nome, e Faraó não", "Sifrá e Puá enfrentaram a ordem de matar os bebês. O livro guarda o nome delas e deixa o rei mais poderoso do mundo sem identificação."],
      ["Mulheres salvaram o libertador", "As parteiras, a mãe, a irmã, a filha de Faraó e, depois, a esposa Zípora. Sem elas, Moisés não chegaria à sarça."],
    ],
    symbols: [
      ["Sarça ardente", "Fogo que não consome: Deus santo no meio de algo frágil, sem destruí-lo."],
      ["Sangue na porta", "Uma vida no lugar de outra. É a base da Páscoa e da linguagem sobre a cruz."],
      ["Bezerro de ouro", "O touro era imagem de força no Egito e em Canaã. O povo saiu do Egito, mas o Egito ainda não tinha saído dele."],
    ],
  },
  levitico: {
    context: [
      "Todos os povos da região ofereciam sacrifícios. Em geral, o objetivo era alimentar os deuses ou comprar o favor deles. Em Levítico, Deus não precisa de comida. É Ele quem dá o sangue ao povo, como meio de perdão (Levítico 17:11).",
      "Muitas proibições fazem sentido diante dos vizinhos. Entregar filhos a Moloque, consultar mortos e marcar o corpo por luto eram práticas religiosas conhecidas. Israel devia parecer diferente, porque pertencia a outro Deus.",
    ],
    hidden: [
      ["O livro está no centro de propósito", "Levítico é o meio do Pentateuco, e o Dia da Expiação está perto do meio de Levítico. O perdão ocupa o coração da Lei."],
      ["\"Amarás o teu próximo\" nasceu aqui", "A frase que Jesus citou está em Levítico 19:18, entre leis sobre colheita, salário e fofoca."],
      ["O Jubileu", "A cada cinquenta anos, dívidas e terras voltavam ao início. Deus colocou no calendário um freio contra a pobreza que passa de pai para filho."],
    ],
    symbols: [
      ["Bode emissário", "Um bode morria e o outro era levado ao deserto com os pecados do povo. O pecado era pago e também mandado embora."],
      ["Sangue", "Representa a vida. Por isso não se comia e por isso servia para a expiação."],
      ["Fermento", "Ficava fora de várias ofertas, porque se espalha pela massa, como a corrupção."],
    ],
  },
  numeros: {
    context: [
      "O deserto do Sinai não sustenta multidões. Viver ali por quarenta anos era depender de Deus todos os dias, para água, comida e direção. Os textos de guerra e os censos mostram um povo de escravos sendo formado como nação.",
      "No capítulo 22 aparece Balaão, um adivinho estrangeiro contratado para amaldiçoar Israel. Em 1967, em Deir Alla, na Jordânia, foi achado um texto antigo escrito em gesso que fala de \"Balaão, filho de Beor\", vidente dos deuses. Ele era lembrado fora da Bíblia.",
    ],
    hidden: [
      ["O mais manso também explodiu", "Moisés é chamado de o homem mais manso da terra (12:3). Mesmo assim, em um momento de ira, bateu na rocha e perdeu a entrada em Canaã."],
      ["As filhas de Zelofeade", "Cinco irmãs questionaram uma lei de herança que as deixava sem nada. Deus disse que elas tinham razão (27:7)."],
      ["Miriã e a inveja na família", "A irmã que guardou o cesto no Nilo foi a mesma que falou contra Moisés. Ninguém está livre de competir com quem ama."],
    ],
    symbols: [
      ["Serpente de bronze", "O povo olhava para a imagem do próprio castigo e vivia. Séculos depois virou ídolo, e Ezequias a destruiu (2 Reis 18:4)."],
      ["Nuvem e fogo", "A presença de Deus marca a hora de andar e a hora de parar."],
      ["Cacho de uvas", "A prova de que a terra era boa. Os espias viram o mesmo fruto e tiraram conclusões opostas."],
    ],
  },
  deuteronomio: {
    context: [
      "O livro segue de perto o formato dos tratados que grandes reis faziam com povos aliados, com história, mandamentos, testemunhas, bênçãos e maldições. Israel ouvia e entendia: o nosso Rei é o Senhor.",
      "Canaã era uma terra de agricultura que dependia da chuva, e Baal era tido como o deus que a mandava. A tentação não era deixar de crer em Deus. Era crer Nele no culto e em Baal na plantação.",
    ],
    hidden: [
      ["O livro que Jesus mais usou contra o diabo", "As três respostas da tentação no deserto saem de Deuteronômio 6 e 8."],
      ["Deus lembra do animal e da árvore", "Há leis para não amordaçar o boi que trabalha e não derrubar árvores frutíferas em tempo de guerra (25:4; 20:19)."],
      ["O rei deveria copiar a Lei à mão", "O capítulo 17 manda o rei escrever a própria cópia e ler todos os dias, para que o coração não se elevasse sobre os irmãos."],
    ],
    symbols: [
      ["Shemá", "\"Ouve, Israel\" (6:4) é a confissão de fé repetida até hoje por judeus. Em hebraico, ouvir já inclui obedecer."],
      ["Monte Ebal e monte Gerizim", "Um para as maldições, outro para as bênçãos. Entre os dois, o povo e a sua escolha."],
      ["Monte Nebo", "Ver a promessa e não entrar. Moisés morre em paz porque a obra era de Deus."],
    ],
  },
  josue: {
    context: [
      "Canaã era formada por cidades-estado com muros, reis próprios e alianças entre si. Cartas achadas em Amarna, no Egito, do século XIV a.C., mostram esses reis pedindo socorro contra invasores e traindo uns aos outros.",
      "Jericó foi escavada várias vezes, e os arqueólogos discordam sobre a data em que os muros caíram. O livro não é um relatório militar. Ele conta como Deus cumpriu uma promessa feita séculos antes.",
    ],
    hidden: [
      ["Deus não estava de nenhum dos lados", "Josué pergunta ao homem com a espada: és dos nossos ou dos inimigos? A resposta é não. A questão não era se Deus estava com Josué, mas se Josué estava com Deus (5:13–14)."],
      ["Uma cananeia entrou, um israelita ficou fora", "Raabe, de Jericó, foi salva pela fé. Acã, da tribo de Judá, caiu pela cobiça. A linha nunca foi só de raça."],
      ["As guerras incomodam, e é honesto admitir", "A Bíblia apresenta a conquista como juízo sobre práticas como o sacrifício de crianças, depois de séculos de espera (Gênesis 15:16). Não é modelo para guerra hoje."],
    ],
    symbols: [
      ["Doze pedras do Jordão", "Memória feita para gerar perguntas das crianças (4:6)."],
      ["Cordão vermelho", "Sinal de abrigo em meio ao juízo. Muitos leitores cristãos antigos viram nele uma figura do sangue de Cristo."],
      ["Sete voltas", "Sete é o número da obra completa. A vitória vem como culto, e não como cerco."],
    ],
  },
  juizes: {
    context: [
      "Por volta de 1200 a.C., grandes impérios entraram em colapso, e o Egito perdeu força em Canaã. Nesse vazio, povos menores disputavam terra. Os filisteus, vindos do mar, dominavam o ferro e se fixaram no litoral.",
      "Juiz, aqui, não era alguém de tribunal. Era um líder levantado em uma crise. Não havia capital, exército fixo nem rei. O culto a Baal e a Astarote, ligado à chuva e à fertilidade, atraía quem dependia da colheita.",
    ],
    hidden: [
      ["Cada juiz é pior que o anterior", "O livro desce uma ladeira. Começa com Otniel, quase sem falhas, e termina com Sansão, que luta só pelos próprios interesses."],
      ["O voto de Jefté", "Ele prometeu a Deus como os pagãos prometiam aos deuses deles, e a filha pagou o preço. Deus não pediu nem aprovou aquele voto."],
      ["O neto de Moisés virou sacerdote de ídolo", "Juízes 18:30 cita Jônatas, filho de Gérson. Muitos manuscritos e estudiosos leem ali o nome de Moisés. Em poucas gerações, a fé da família se perdeu."],
    ],
    symbols: [
      ["Lã de Gideão", "Mostra mais a paciência de Deus do que um método para descobrir a Sua vontade."],
      ["Cabelo de Sansão", "Não era mágica. Era a última marca de uma consagração que ele já tinha quebrado por dentro."],
      ["Palmeira de Débora", "Lugar público e aberto, onde qualquer pessoa podia buscar justiça."],
    ],
  },
  rute: {
    context: [
      "A história se passa no tempo violento dos juízes, mas em uma vila do interior. Viúvas sem filhos ficavam sem renda e sem proteção. A lei de Moisés mandava deixar as beiras da plantação para pobres e estrangeiros, e foi assim que Rute sobreviveu.",
      "Moabe era um povo parente e rival. Descendia de Ló, adorava Camos e tinha um histórico ruim com Israel (Deuteronômio 23:3). Uma moabita como exemplo de fidelidade era um choque para os primeiros ouvintes.",
    ],
    hidden: [
      ["A fome em Belém", "Belém significa \"casa do pão\". A família saiu da casa do pão por falta de pão e voltou quando Deus visitou o povo."],
      ["Boaz era filho de Raabe", "Mateus 1:5 liga os dois. Um homem cuja mãe veio de fora soube acolher outra estrangeira."],
      ["O parente que não quis", "Havia um resgatador mais próximo. Ele recusou para não prejudicar a própria herança, e o livro nem registra o seu nome."],
    ],
    symbols: [
      ["Asas e capa", "Boaz deseja que Rute ache abrigo sob as asas de Deus. Depois ela pede que ele estenda a capa sobre ela, e em hebraico a palavra é a mesma."],
      ["Sandália", "Tirar e entregar a sandália confirmava um negócio. Era o documento da época."],
      ["Resgatador", "O parente que pagava para recuperar terra e família. É uma das imagens mais fortes do que Cristo fez."],
    ],
  },
  "1samuel": {
    context: [
      "Os filisteus tinham cinco cidades fortes e controlavam o trabalho com ferro. Israel precisava ir até eles para afiar ferramentas (13:19–20). A pressão militar explica o pedido por um rei.",
      "Silo era o centro religioso, com a Arca. Quando o sacerdócio se corrompeu, o povo tratou a Arca como amuleto de guerra, e ela foi capturada. Em Asdode, o ídolo de Dagom amanheceu caído diante dela.",
    ],
    hidden: [
      ["Ana orou sem som", "Naquele tempo se orava em voz alta. O sacerdote Eli achou que ela estivesse bêbada. O líder religioso não reconheceu uma oração de verdade."],
      ["Saul tinha medo de gente", "Ele mesmo confessa: temi o povo e dei ouvidos à sua voz (15:24). A queda começou na necessidade de aprovação."],
      ["Golias tinha um ponto fraco de época", "Um soldado pesado era lento e preso à própria armadura. A funda era arma de guerra real, usada por tropas treinadas. Davi recusou lutar no formato do inimigo."],
    ],
    symbols: [
      ["Óleo da unção", "Separação para uma missão. Vem daí a palavra Messias, o ungido."],
      ["Harpa", "O mesmo Davi que matou o gigante acalmava o rei perturbado. Força e sensibilidade na mesma pessoa."],
      ["Ebenézer", "\"Até aqui nos ajudou o Senhor\" (7:12). Uma pedra para lembrar, e não para adorar."],
    ],
  },
  "2samuel": {
    context: [
      "Davi reinou em um momento raro, com Egito e Assíria enfraquecidos. Isso deu espaço para Israel crescer. Escolher Jerusalém foi sábio: a cidade não pertencia a nenhuma tribo, ficava em posição de defesa e unia norte e sul.",
      "Durante muito tempo, alguns duvidaram que Davi tivesse existido. Em 1993, em Tel Dã, foi achada uma pedra do século IX a.C., escrita por um inimigo de Israel, que menciona a \"casa de Davi\".",
    ],
    hidden: [
      ["Bate-Seba não é descrita como culpada", "Davi estava no terraço, mandou buscar, e ela veio a um rei. Na parábola de Natã, ela é a ovelha tomada. O texto acusa Davi."],
      ["Tamar", "A filha de Davi foi violentada pelo meio-irmão, e o rei ficou irado, mas não fez nada. O silêncio do pai alimentou a vingança de Absalão."],
      ["Mefibosete à mesa", "O costume era eliminar a família do rei anterior. Davi procurou o neto aleijado de Saul e o fez comer à sua mesa."],
    ],
    symbols: [
      ["Arca", "Representa a presença de Deus, que não se manipula. Uzá morreu ao tratá-la como um objeto comum."],
      ["Casa", "Davi quer fazer uma casa para Deus, e Deus promete fazer uma casa, uma dinastia, para Davi."],
      ["Eira de Araúna", "Lugar em que a praga parou. Ali seria construído o Templo (2 Crônicas 3:1)."],
    ],
  },
  "1reis": {
    context: [
      "Salomão ligou Israel ao comércio internacional: cavalos, ouro, madeira do Líbano e casamentos políticos. O Templo tinha planta parecida com a de outros santuários da região, em três partes. A diferença estava no centro: não havia nenhuma imagem de Deus.",
      "Depois da divisão, o faraó Sisaque invadiu a região (14:25). Ele aparece nos registros egípcios como Sheshonq I, e a lista das cidades que atacou está gravada em Carnaque.",
    ],
    hidden: [
      ["O Templo custou liberdade", "Salomão usou trabalho forçado (5:13). O povo que saiu da escravidão no Egito voltou a carregar pedras para um rei."],
      ["A voz que não estava no fogo", "Elias tinha visto fogo cair do céu. No Horebe, Deus não estava no vento, no terremoto nem no fogo. Deus não é obrigado a repetir o método."],
      ["Nabote", "Um homem comum recusou vender a herança dos pais e morreu por isso. Deus enviou Elias por causa de uma vinha."],
    ],
    symbols: [
      ["Doze pedras no altar", "No Carmelo, Elias usa doze pedras com o reino já dividido. Para Deus, o povo ainda era um só."],
      ["Monte Carmelo", "Baal era o deus da tempestade. Foi derrotado no seu próprio assunto: raio e chuva."],
      ["Querubins", "Guardiões do trono de Deus, lembrança do Éden dentro do Templo."],
    ],
  },
  "2reis": {
    context: [
      "A Assíria foi o primeiro grande império de terror da história. Deportava populações inteiras para apagar a identidade delas. Foi o que aconteceu com Israel em 722 a.C. A mistura dos que ficaram com povos trazidos de fora está na origem dos samaritanos.",
      "Vários fatos do livro aparecem em achados arqueológicos: o obelisco negro mostra o rei Jeú, ou um enviado dele, curvado diante do rei assírio. O prisma de Senaqueribe conta o cerco a Ezequias. Tabletes da Babilônia registram a comida dada ao rei Joaquim.",
    ],
    hidden: [
      ["A menina sem nome que curou um general", "Naamã só procurou Eliseu porque uma escrava israelita, levada à força, teve compaixão do seu senhor (5:2–3)."],
      ["A Lei perdida dentro do Templo", "No tempo de Josias, acharam o livro da Lei em uma reforma (22:8). O culto funcionava havia anos sem a Palavra."],
      ["Os leprosos que deram a notícia", "Quatro excluídos descobriram o acampamento inimigo vazio e disseram: este dia é dia de boas novas, e nós nos calamos (7:9)."],
    ],
    symbols: [
      ["Capa de Elias", "Sinal de chamado e de continuidade. O poder não estava no tecido, mas no Deus de Elias."],
      ["Azeite da viúva", "Só parou quando faltaram vasilhas. A provisão encheu o espaço que foi preparado."],
      ["Túnel de Ezequias", "Cavado na rocha para levar água à cidade. Ainda pode ser percorrido em Jerusalém."],
    ],
  },
  "1cronicas": {
    context: [
      "O livro foi escrito para uma pequena comunidade que voltou do exílio. Não havia rei, o novo Templo era modesto, e a Pérsia governava. A pergunta era: ainda somos o povo da promessa?",
      "Por isso o autor reconta a história conhecida de Samuel e Reis com outro foco. Ele fala pouco das falhas de Davi e muito da adoração, porque era isso que o povo podia reconstruir naquele momento.",
    ],
    hidden: [
      ["As genealogias eram documentos", "Elas provavam direito à terra e ao sacerdócio. Para quem voltou sem nada, uma lista de nomes valia como escritura."],
      ["Jabez, no meio da lista", "Entre centenas de nomes, o texto para e conta a oração de um homem cujo nome lembrava dor (4:9–10)."],
      ["Os porteiros foram lembrados", "Cantores, padeiros e guardas das portas têm nome e função. Deus registra serviço que ninguém aplaude."],
    ],
    symbols: [
      ["Cantores com instrumentos", "O texto diz que eles profetizavam com harpas (25:1). Louvor também é proclamação."],
      ["Planta do Templo", "Davi a recebeu e não a executou. Ele entrega o sonho ao filho."],
    ],
  },
  "2cronicas": {
    context: [
      "O livro cobre cerca de quatrocentos anos e se concentra em Judá. A medida é sempre a mesma: buscar a Deus ou abandoná-Lo. Na Bíblia hebraica, Crônicas é o último livro, e a última palavra é um convite para subir a Jerusalém.",
      "O decreto de Ciro, no fim, combina com o que se sabe da política persa. O Cilindro de Ciro, hoje no Museu Britânico, mostra que ele devolvia povos e objetos sagrados às suas terras.",
    ],
    hidden: [
      ["O avivamento começou pela limpeza", "Ezequias abriu as portas do Templo e mandou tirar o entulho. Levaram dezesseis dias para esvaziar o lugar (29:17)."],
      ["Manassés na prisão", "Só Crônicas conta o arrependimento do pior rei de Judá. Para um povo que voltava do exílio, a história dele era a de todos."],
      ["Uzias e o perigo do sucesso", "\"Havendo-se já fortificado, exaltou-se o seu coração\" (26:16). Ele caiu quando estava mais forte."],
    ],
    symbols: [
      ["Fogo do céu", "Na dedicação do Templo, mostra que Deus aceitou a oferta. Não é o homem que acende a presença."],
      ["Incenso", "Figura da oração que sobe. Uzias quis tomar para si o que era de outro chamado."],
    ],
  },
  esdras: {
    context: [
      "Em 539 a.C., a Pérsia conquistou a Babilônia quase sem luta. Ciro permitiu que os povos exilados voltassem. Muitos judeus, porém, já tinham casa e negócio na Babilônia. Só uma parte aceitou recomeçar em uma cidade em ruínas.",
      "Partes do livro estão em aramaico, a língua oficial do império, porque reproduzem cartas e decretos. Documentos da colônia judaica de Elefantina, no Egito, têm o mesmo estilo de correspondência.",
    ],
    hidden: [
      ["Choro e alegria ao mesmo tempo", "Nos alicerces do novo Templo, os jovens gritavam de alegria e os velhos choravam, porque lembravam do primeiro. Não dava para separar um som do outro (3:12–13)."],
      ["A obra parou por uns dezesseis anos", "Primeiro veio a ameaça, depois o costume. A oposição externa virou acomodação interna."],
      ["Os casamentos desfeitos", "O capítulo 10 é difícil. O problema não era a origem das mulheres, pois Rute e Raabe foram recebidas, mas a idolatria que entrava nas casas. O texto relata e não manda repetir."],
    ],
    symbols: [
      ["Altar antes dos muros", "A primeira coisa reconstruída foi o altar. A adoração veio antes da segurança."],
      ["Vasos devolvidos", "Os utensílios levados por Nabucodonosor voltaram contados. Deus não perde o que é Dele."],
    ],
  },
  neemias: {
    context: [
      "Copeiro era cargo de confiança total, porque o rei podia ser envenenado. Neemias vivia perto do poder, em Susã. Uma cidade sem muros, como Jerusalém, não tinha defesa, comércio seguro nem respeito.",
      "Sambalate, um dos inimigos, aparece em cartas de Elefantina como governador de Samaria. Ou seja, a oposição era política: uma Jerusalém forte atrapalhava os vizinhos.",
    ],
    hidden: [
      ["Quatro meses entre a notícia e o pedido", "Neemias soube no mês de quisleu e falou com o rei em nisã. A oração \"rápida\" diante do trono veio depois de meses de joelhos."],
      ["Ele enfrentou os ricos", "No capítulo 5, judeus cobravam juros e tomavam os filhos dos pobres. Neemias parou a obra para tratar da injustiça dentro do próprio povo."],
      ["Perfumistas e filhas no muro", "O capítulo 3 cita ourives, perfumistas e as filhas de Salum. Quem não era pedreiro também carregou pedra."],
    ],
    symbols: [
      ["Muro", "Identidade e proteção. Um povo sem limites perde quem é."],
      ["Portas", "Cada uma tinha função: das Ovelhas, do Peixe, do Vale. A vida da cidade passava por elas."],
      ["Púlpito de madeira", "Feito para ler a Lei (8:4). A Palavra foi lida, explicada e entendida, e por isso houve choro e festa."],
    ],
  },
  ester: {
    context: [
      "Assuero é o rei conhecido na história grega como Xerxes I, que governou a Pérsia de 486 a 465 a.C. Entre o banquete do capítulo 1 e a escolha de Ester cabe a guerra que ele perdeu para os gregos.",
      "Escavações em Susã revelaram o palácio, com o pátio e as salas de colunas descritos no livro. Pela lei persa, entrar na presença do rei sem convite podia custar a vida.",
    ],
    hidden: [
      ["O livro não fala o nome de Deus", "Nem oração aparece de forma direta, só o jejum. É um livro para quem precisa crer quando Deus parece calado."],
      ["Ester não se candidatou", "O texto diz que as jovens foram levadas. Ela não tinha escolha sobre o palácio, mas teve escolha sobre o que fazer lá dentro."],
      ["Uma rixa de séculos", "Hamã é chamado de agagita, ligado a Agague, rei dos amalequitas. Mordecai era da tribo de Saul, o rei que poupou Agague. A desobediência antiga voltou como ameaça."],
    ],
    symbols: [
      ["Pur", "A sorte lançada por Hamã para marcar a matança. Deu nome à festa de Purim: o acaso virou celebração."],
      ["Cetro de ouro", "Estendido, era vida. Uma figura da graça de um rei que recebe quem não podia entrar."],
      ["Forca", "Hamã morre no instrumento que preparou para outro."],
    ],
  },
  jo: {
    context: [
      "Jó não era israelita. Vivia em Uz, provavelmente perto de Edom, em um mundo de tribos, rebanhos e sacrifícios oferecidos pelo chefe da família. O livro não cita Moisés, a Lei nem o Templo.",
      "Outros povos também escreveram sobre o justo que sofre. Há textos da Mesopotâmia parecidos. Neles, a pessoa procura que erro cometeu contra deuses imprevisíveis. Em Jó, Deus é bom e poderoso, e é por isso que a pergunta dói.",
    ],
    hidden: [
      ["A esposa também perdeu tudo", "Ela é lembrada por uma frase dura, mas tinha enterrado dez filhos. Jó não a expulsa. Responde à frase."],
      ["Os amigos falavam verdades fora de lugar", "Muito do que dizem parece certo. Mas Deus se irou com eles (42:7), porque usaram doutrina para ferir."],
      ["Deus não explicou", "Jó nunca soube da conversa do capítulo 1. Ele recebeu a presença de Deus em vez da resposta."],
    ],
    symbols: [
      ["Cinzas", "Luto e humilhação. No fim, Jó se levanta delas."],
      ["Beemote e Leviatã", "Criaturas enormes que o homem não domina. No mundo antigo, Leviatã era também figura do caos, e Deus o controla."],
      ["Redemoinho", "Deus fala de dentro da tempestade, e não depois que ela passa."],
    ],
  },
  salmos: {
    context: [
      "Os Salmos eram o hinário do povo. Alguns eram cantados na subida a Jerusalém, outros na coroação de reis e outros em luto nacional. O Salmo 137 nasceu às margens dos rios da Babilônia.",
      "A poesia hebraica não rima sons, rima ideias. A segunda linha repete, completa ou contrasta a primeira. Vários salmos são acrósticos: no 119, cada grupo de versículos começa com uma letra do alfabeto hebraico.",
    ],
    hidden: [
      ["Mais de um terço é lamento", "O livro de louvor da Bíblia tem muita queixa. Uma igreja que só canta vitória não está cantando o saltério inteiro."],
      ["O Salmo 88 não melhora", "Ele termina em trevas, sem virada. Deus quis que essa oração também estivesse na Bíblia."],
      ["Salmos que pedem vingança", "São difíceis, mas entregam a raiva a Deus em vez de resolver com as próprias mãos."],
    ],
    symbols: [
      ["Rocha e fortaleza", "Davi se escondeu de Saul em cavernas. Não era figura de linguagem, era a vida dele."],
      ["Pastor", "No Antigo Oriente, reis eram chamados de pastores. Dizer \"o Senhor é o meu pastor\" é dizer quem governa."],
      ["Selá", "Aparece 71 vezes. O sentido é incerto, talvez uma pausa musical."],
    ],
  },
  proverbios: {
    context: [
      "A sabedoria era uma arte internacional. Egito e Mesopotâmia tinham escolas para formar funcionários. Uma parte de Provérbios (22:17 a 24:22) se parece com um texto egípcio, a Instrução de Amenemope.",
      "A diferença está no ponto de partida. Nos outros povos, sabedoria era técnica para se dar bem. Em Provérbios, ela começa no temor do Senhor.",
    ],
    hidden: [
      ["Salomão não seguiu os próprios conselhos", "Ele alertou sobre mulheres que desviam o coração e caiu exatamente nisso. Conhecer a verdade não protege quem não a pratica."],
      ["Provérbio não é promessa", "\"Instrui o menino\" mostra o caminho normal das coisas, e não uma garantia. Muitos pais sofrem por ler como contrato o que é conselho."],
      ["A mulher virtuosa trabalha", "Ela compra terra, planta vinha e faz negócios (31:16–24). O texto é um poema sobre força, e não sobre aparência."],
    ],
    symbols: [
      ["Duas mulheres na rua", "Sabedoria e loucura chamam no mesmo lugar. As duas oferecem um banquete; uma dá vida, a outra leva à morte."],
      ["Formiga", "Trabalha sem chefe. A lição é prever."],
      ["Maçãs de ouro em salvas de prata", "A palavra certa na hora certa vale como joia."],
    ],
  },
  eclesiastes: {
    context: [
      "O autor se apresenta como \"o Pregador, filho de Davi\". A tradição vê Salomão já velho. Outros estudiosos entendem que um sábio posterior escreveu na voz dele. Nos dois casos, fala alguém que teve tudo.",
      "Uma canção egípcia, a do Harpista, e o poema de Gilgamesh também dão o conselho de comer e beber, porque a morte vem. Eclesiastes conhece essa conversa e vai além: há um Deus que julgará.",
    ],
    hidden: [
      ["\"Vaidade\" é vapor", "A palavra hebraica, hevel, quer dizer sopro, fumaça. Não é que nada tenha valor. É que nada pode ser segurado."],
      ["\"Debaixo do sol\"", "A expressão aparece 29 vezes. É a vida vista só daqui de baixo."],
      ["O retrato da velhice", "No capítulo 12, os guardas da casa que tremem são os braços, e os moedores que cessam são os dentes. É um dos poemas mais delicados sobre envelhecer."],
    ],
    symbols: [
      ["Vento", "Correr atrás dele é trabalhar sem direção."],
      ["Cordão de três dobras", "Força da companhia em um mundo em que a pessoa sozinha cai e não tem quem a levante."],
      ["Tempo", "Os 28 tempos do capítulo 3 vêm em pares. Ninguém escolhe viver só um lado."],
    ],
  },
  cantares: {
    context: [
      "Poemas de amor do Egito antigo usam a mesma linguagem: jardins, perfumes e a amada chamada de \"irmã\". Cantares pertence a esse mundo, mas sem deuses da fertilidade e sem magia. O amor é bom porque Deus o fez assim.",
      "Desde cedo, judeus leram o livro como o amor de Deus por Israel, e cristãos, como o de Cristo pela Igreja. No século II, o rabino Akiva o chamou de o santo dos santos entre os escritos.",
    ],
    hidden: [
      ["A mulher fala mais", "A maior parte dos versos está na boca dela. Ela procura, convida e é ouvida. Isso é raro na literatura antiga."],
      ["Ela tinha vergonha da própria pele", "\"Não olheis para o eu ser morena\" (1:6). Queimada pelo trabalho no sol, é amada como é."],
      ["\"Não desperteis o amor\"", "O refrão aparece três vezes. O livro mais romântico da Bíblia também é o que pede para esperar."],
    ],
    symbols: [
      ["Jardim fechado", "Exclusividade e entrega no tempo certo. Também lembra o Éden."],
      ["Raposinhas", "Pequenos estragos que acabam com a vinha se ninguém cuidar (2:15)."],
      ["Selo sobre o coração", "O selo era a assinatura da pessoa. Pedir para ser selo é pedir pertencimento."],
    ],
  },
  isaias: {
    context: [
      "Isaías viveu o auge da Assíria. Em 701 a.C., Senaqueribe cercou Jerusalém. No prisma que registrou a campanha, ele diz que prendeu Ezequias \"como um pássaro em uma gaiola\", mas não diz que tomou a cidade.",
      "Entre os Manuscritos do Mar Morto, achados a partir de 1947, havia um rolo completo de Isaías, com cerca de mil anos a mais que as cópias conhecidas até então. O texto era essencialmente o mesmo.",
    ],
    hidden: [
      ["Andou descalço e despido por três anos", "No capítulo 20, Deus usa o corpo do profeta como aviso do cativeiro que viria. Ser profeta custava a vergonha."],
      ["Os filhos eram mensagens", "Um se chamava \"Um resto voltará\" e o outro, \"Rápido até o despojo\". A família inteira pregava."],
      ["Ciro citado pelo nome", "Isaías 45 chama um rei pagão de ungido. Deus usa quem não O conhece para cumprir o que prometeu."],
    ],
    symbols: [
      ["Serafins", "O nome quer dizer \"os que ardem\". Mesmo eles cobrem o rosto."],
      ["Tronco de Jessé", "A árvore de Davi foi cortada, mas sai um broto do toco. A esperança nasce de onde parecia morto."],
      ["Servo sofredor", "Os judeus em geral leem o servo como Israel. O Novo Testamento o identifica com Jesus (Atos 8:32–35)."],
    ],
  },
  jeremias: {
    context: [
      "Em quarenta anos, Jeremias viu a Assíria cair, o Egito perder e a Babilônia dominar. A elite de Jerusalém achava que o Templo protegia a cidade por si só. No capítulo 7, ele chama isso de palavras falsas.",
      "Arqueólogos acharam em Jerusalém selos de argila com nomes de pessoas do livro, como Gemarias, filho de Safã, e autoridades que pediram a morte do profeta. As cartas de Laquis mostram os últimos dias antes da queda.",
    ],
    hidden: [
      ["Ele acusou Deus", "\"Persuadiste-me, ó Senhor\" (20:7). As confissões de Jeremias estão entre as orações mais cruas da Bíblia, e ele continuou sendo profeta."],
      ["Salvo por um estrangeiro", "Ebede-Meleque, um etíope do palácio, o tirou da cisterna e até mandou panos velhos para a corda não ferir os braços (38:11–12)."],
      ["A carta aos exilados", "\"Eu bem sei os pensamentos que tenho a vosso respeito\" (29:11) foi escrito a pessoas que ainda ficariam setenta anos no exílio. Antes, Deus mandou plantar, casar e orar pela Babilônia."],
    ],
    symbols: [
      ["Vaso do oleiro", "Barro que se estragou e foi refeito. Deus ainda trabalha enquanto o barro está mole."],
      ["Cisternas rotas", "Trocar a fonte por um buraco que vaza: assim ele descreve a idolatria (2:13)."],
      ["Jugo de madeira", "Andou com uma canga no pescoço para dizer que o domínio da Babilônia viria."],
    ],
  },
  lamentacoes: {
    context: [
      "Em 586 a.C., depois de cerca de dezoito meses de cerco, Jerusalém caiu. Houve fome extrema, e o livro fala disso sem suavizar. Até hoje os judeus leem Lamentações no dia 9 de av, em memória da destruição do Templo.",
      "Outros povos tinham lamentos por cidades destruídas. Nos da Suméria, os deuses abandonam a cidade, e o povo é vítima. Em Lamentações, o povo reconhece a própria culpa e, por isso, pode voltar.",
    ],
    hidden: [
      ["Dor em ordem alfabética", "Quatro dos cinco poemas seguem o alfabeto hebraico. É como dizer: sofremos de A a Z. A forma segura o que o coração não consegue."],
      ["O último poema perde a ordem", "O capítulo 5 tem 22 versículos, como as letras, mas já não segue o alfabeto. Parece que faltaram forças."],
      ["A esperança não está no fim", "Ela está no meio, no capítulo 3. Depois disso, a dor continua. Esperança na Bíblia não é final feliz."],
    ],
    symbols: [
      ["A cidade como viúva", "Jerusalém é descrita como uma mulher sozinha, que chora e não tem quem a console."],
      ["Manhã", "As misericórdias são novas a cada manhã, no mesmo tamanho do dia, como o maná."],
    ],
  },
  ezequiel: {
    context: [
      "Ezequiel foi levado em 597 a.C. e vivia em Tel-Abibe, junto ao canal Quebar. Tabletes babilônicos mostram judeus trabalhando a terra naquela região. Eles tinham casas, mas tinham perdido o Templo, e muitos achavam que Deus tinha ficado em Jerusalém.",
      "Por isso a primeira visão é de um trono com rodas. Os templos da Babilônia tinham criaturas aladas enormes nas portas. Ezequiel vê seres vivos que carregam o trono do Deus de Israel dentro da terra do inimigo.",
    ],
    hidden: [
      ["Ele não pôde chorar pela esposa", "No capítulo 24, a mulher dele morre, e Deus pede que não faça luto, como sinal para o povo. É um dos textos mais duros da vida de um profeta."],
      ["O pecado de Sodoma", "Ezequiel 16:49 cita soberba, fartura e indiferença ao pobre. A lista é maior do que se costuma pregar."],
      ["Gostavam de ouvi-lo e não mudavam", "\"Tu és para eles como uma canção de amores\" (33:32). Plateia cheia não é o mesmo que obediência."],
    ],
    symbols: [
      ["Rodas com olhos", "A presença de Deus se move e vê tudo. Não está presa a um prédio."],
      ["Ossos secos", "Primeiro vem a forma, depois o fôlego. Organização sem Espírito ainda é um exército morto."],
      ["Rio que sai do templo", "Começa raso e termina fundo, e cura até o mar Morto. Apocalipse 22 retoma a imagem."],
    ],
  },
  daniel: {
    context: [
      "A Babilônia de Nabucodonosor tinha muralhas enormes, o templo de Marduque e a porta de Ishtar. A estratégia era levar jovens talentosos, trocar nomes e formar funcionários leais. Beltessazar, o nome dado a Daniel, invocava um deus babilônico.",
      "Por muito tempo, o nome Belsazar não aparecia fora da Bíblia. Tabletes achados no século XIX mostraram que ele era filho de Nabonido e governava no lugar do pai. Por isso só podia oferecer a Daniel o terceiro lugar no reino (5:16).",
    ],
    hidden: [
      ["O livro muda de língua", "Do capítulo 2 ao 7, está em aramaico, a língua dos impérios. O começo e o fim estão em hebraico. Há uma parte para as nações e uma para o povo de Deus."],
      ["O anjo demorou 21 dias", "No capítulo 10, a resposta saiu no primeiro dia, mas houve resistência no caminho. Demora não é o mesmo que recusa."],
      ["Daniel já era idoso na cova", "A imagem comum é a de um rapaz. Ele tinha por volta de oitenta anos."],
    ],
    symbols: [
      ["Estátua de quatro metais", "Impérios que brilham menos e endurecem mais. Uma pedra sem mão humana derruba todos."],
      ["Quatro animais", "O mesmo tema, visto de outro lado: o que os reis acham glorioso, Deus mostra como fera."],
      ["Filho do Homem", "Alguém como homem, e não como fera, recebe o reino eterno."],
    ],
  },
  oseias: {
    context: [
      "O reino do norte ia bem de dinheiro no tempo de Jeroboão II e logo depois teve seis reis em cerca de trinta anos, quatro deles assassinados. A Assíria crescia. O povo corria de um aliado para outro e de um altar para outro.",
      "O culto a Baal misturava religião, colheita e, segundo muitos estudiosos, práticas sexuais. Baal quer dizer senhor, e muitos israelitas usavam esse nome até para o próprio Deus. Ele promete que um dia O chamariam de marido (2:16).",
    ],
    hidden: [
      ["Os nomes dos filhos", "Jezreel, Desfavorecida e Não-Meu-Povo. Cada vez que chamava as crianças, Oséias pregava. No fim, Deus muda os nomes."],
      ["Quinze peças de prata e cevada", "Foi o preço para trazer Gômer de volta (3:2). Parte em grão sugere que ele juntou o que tinha."],
      ["Deus como pai que ensina a andar", "No capítulo 11, Deus lembra de segurar Israel pelos braços. É uma das imagens mais ternas do Antigo Testamento."],
    ],
    symbols: [
      ["Casamento", "A aliança é relação, e não contrato frio. Idolatria é traição."],
      ["Orvalho e nuvem da manhã", "O amor do povo, que some com o sol (6:4)."],
      ["Vale de Acor", "Lugar do pecado de Acã, transformado em porta de esperança (2:15)."],
    ],
  },
  joel: {
    context: [
      "Uma praga de gafanhotos no Oriente Médio podia escurecer o céu e acabar com a comida de um ano em horas. Uma nuvem assim foi registrada em Jerusalém em 1915, e a descrição lembra a de Joel.",
      "O livro não cita nenhum rei, o que dificulta a data. O que está claro é o cenário: o Templo funciona, os sacerdotes choram, e falta até o trigo para a oferta.",
    ],
    hidden: [
      ["Chamaram até os noivos", "Pela Lei, recém-casados eram dispensados de obrigações. Joel chama todos, até bebês de peito (2:16). Ninguém ficou de fora do arrependimento."],
      ["O Espírito sobre escravos", "\"Sobre os servos e sobre as servas\" (2:29). Em uma sociedade de classes, a promessa quebrava a ordem."],
      ["Anos restituídos", "Deus promete devolver os anos comidos pelo gafanhoto, e não só a próxima colheita (2:25)."],
    ],
    symbols: [
      ["Gafanhotos", "São praga real e também figura de um exército. Apocalipse 9 usa a mesma imagem."],
      ["Rasgar o coração", "Rasgar a roupa era o gesto público de luto. Deus pede o que não se vê."],
      ["Trombeta", "Alarme e convocação. Serve para acordar, e não para entreter."],
    ],
  },
  amos: {
    context: [
      "O século VIII a.C. foi de riqueza no norte. Escavações em Samaria acharam centenas de peças de marfim trabalhado, o luxo que Amós denuncia nas casas e nas camas de marfim (3:15; 6:4).",
      "Enquanto isso, pequenos donos de terra perdiam tudo por dívidas. Havia peso falso no comércio e suborno no tribunal. Os santuários de Betel e Gilgal viviam cheios.",
    ],
    hidden: [
      ["A armadilha do primeiro sermão", "Amós começa condenando os vizinhos, um a um. O povo devia concordar com entusiasmo, até ele dizer o nome de Israel."],
      ["Não era profeta de profissão", "\"Eu não sou profeta, nem filho de profeta\" (7:14). Era boiadeiro e cuidava de sicômoros. O sacerdote oficial tentou calá-lo."],
      ["Vendiam o pobre por um par de sapatos", "A frase (2:6) mostra pessoas escravizadas por dívidas pequenas."],
    ],
    symbols: [
      ["Prumo", "O fio que mostra se a parede está torta. Deus mede o povo com medida justa (7:7–8)."],
      ["Cesto de frutos de verão", "Em hebraico, \"verão\" e \"fim\" têm som parecido. O fruto maduro avisava que o tempo acabou."],
      ["Ribeiro que não seca", "Justiça contínua, e não chuva de uma vez por ano."],
    ],
  },
  obadias: {
    context: [
      "Edom ficava ao sul do mar Morto, em montanhas de rocha avermelhada, com passagens estreitas e fáceis de defender. Controlava rotas de comércio e se sentia inatingível.",
      "Quando a Babilônia destruiu Jerusalém, os edomitas aproveitaram. Mais tarde, foram empurrados da própria terra e passaram a ser chamados de idumeus. Herodes, o Grande, vinha desse povo.",
    ],
    hidden: [
      ["Uma briga que começou no ventre", "Jacó e Esaú lutavam antes de nascer. Obadias mostra aonde chega uma mágoa de família passada por mais de mil anos."],
      ["O pecado de ficar olhando", "\"No dia em que estiveste em frente dele... tu também eras um deles\" (v. 11). Deus conta a omissão como participação."],
      ["Um descendente de Edom diante de Cristo", "Herodes tentou matar o Rei nascido da linha de Jacó. A velha história se repetiu em Belém."],
    ],
    symbols: [
      ["Ninho entre as estrelas", "O orgulho que se acha alto demais para cair."],
      ["Monte Sião e monte de Esaú", "Dois montes, dois destinos. No fim, o reino é do Senhor."],
    ],
  },
  jonas: {
    context: [
      "Nínive, perto da atual Mossul, no Iraque, foi uma das grandes cidades da Assíria. Os próprios reis assírios se orgulhavam, em relevos e textos, de torturar prisioneiros. Para um israelita, pregar ali era como oferecer perdão ao carrasco.",
      "Társis ficava no extremo oposto, provavelmente na Espanha. Jonas comprou passagem para o lugar mais distante que conhecia.",
    ],
    hidden: [
      ["Os pagãos oram, e o profeta dorme", "Na tempestade, marinheiros clamam aos deuses deles e depois temem ao Senhor. O homem de Deus estava no porão."],
      ["Um sermão de cinco palavras", "Em hebraico, a pregação em Nínive tem só cinco palavras, sem convite nem esperança. Mesmo assim, a cidade se arrependeu."],
      ["Jonas ficou com mais pena da planta", "Ele chorou pela sombra que perdeu e não pela cidade. O livro termina em uma pergunta para que o leitor responda."],
    ],
    symbols: [
      ["Grande peixe", "Não é castigo, é resgate. Sem ele, Jonas teria se afogado."],
      ["Três dias", "Jesus usa o sinal para falar da sua morte e ressurreição (Mateus 12:40)."],
      ["Nome Jonas", "Significa pomba. A pomba de Noé trouxe boa notícia, e esta fugiu dela."],
    ],
  },
  miqueias: {
    context: [
      "Miquéias era de Moresete, uma vila rural no caminho dos exércitos que atacavam Judá. Ele viu de perto quem pagava a conta das decisões da capital. Em 701 a.C., a Assíria destruiu dezenas de cidades daquela região.",
      "Cem anos depois, quando quiseram matar Jeremias, anciãos lembraram que Miquéias tinha dito a mesma coisa e que Ezequias ouviu e se arrependeu (Jeremias 26:18). O sermão dele salvou outro profeta.",
    ],
    hidden: [
      ["Nomes que viraram sermão", "No capítulo 1, ele faz trocadilhos com as vilas: Casa do Pó rola no pó. Em hebraico, cada cidade ouvia o próprio nome como sentença."],
      ["Profetas de aluguel", "Quem os alimentava ouvia paz, e quem não pagava ouvia guerra (3:5). A religião já tinha preço."],
      ["Belém era pequena demais para a lista", "Nem entrava entre os milhares de Judá. Deus escolheu a vila que ninguém contava."],
    ],
    symbols: [
      ["Espadas em enxadas", "Metal de matar vira ferramenta de plantar. A paz de Deus é trabalho, e não só ausência de guerra."],
      ["Pecados no fundo do mar", "Deus lança longe e não volta para buscar (7:19). Os judeus leem esse texto todos os anos, no ano novo."],
    ],
  },
  naum: {
    context: [
      "Nínive caiu em 612 a.C., diante de babilônios e medos. Fontes antigas falam de uma enchente do rio ajudando a abrir a defesa, e Naum cita as comportas dos rios abertas (2:6). A cidade ficou tão enterrada que só foi reencontrada no século XIX.",
      "Naum lembra que Tebas, no Egito, também se achava segura e foi destruída pela própria Assíria, em 663 a.C. (3:8). O império que derrubou outros não aprendeu com eles.",
    ],
    hidden: [
      ["O nome quer dizer consolo", "Parece estranho em um livro tão duro. Mas, para os povos esmagados, o fim do opressor era consolo."],
      ["Mesma cidade, outra geração", "Os que ouviram Jonas se arrependeram. Os netos voltaram à violência. Arrependimento não passa por herança."],
    ],
    symbols: [
      ["Leão", "Símbolo do poder assírio nos palácios. Naum pergunta onde está agora a cova dos leões (2:11)."],
      ["Figos maduros", "As fortalezas caem com um sacudir da árvore (3:12)."],
    ],
  },
  habacuque: {
    context: [
      "Josias, o rei reformador, morreu em 609 a.C., e o filho trouxe de volta a injustiça. Em 605 a.C., a Babilônia venceu o Egito em Carquemis. É nesse intervalo tenso que o profeta pergunta: até quando?",
      "Entre os Manuscritos do Mar Morto há um comentário de Habacuque. A comunidade de Qumran lia o livro aplicando-o aos seus próprios dias.",
    ],
    hidden: [
      ["O profeta que interroga Deus", "Não há sermão ao povo no capítulo 1. Há um crente discutindo com Deus, e isso virou Escritura."],
      ["A resposta piorou a pergunta", "Ele pediu justiça, e Deus anunciou os babilônios. Às vezes, a resposta exige mais fé do que o silêncio."],
      ["Quatro palavras que mudaram a história", "\"O justo viverá pela fé\" passou por Paulo e chegou a Lutero, na Reforma."],
    ],
    symbols: [
      ["Torre de vigia", "Lugar de quem espera resposta. Ele pergunta e fica."],
      ["Figueira sem flor", "A lista de perdas (3:17) é a de uma economia inteira. E, ainda assim, louvor."],
      ["Pés de cerva", "Firmeza em terreno perigoso. Deus não tira a montanha, dá o passo."],
    ],
  },
  sofonias: {
    context: [
      "Sofonias pregou antes ou durante a reforma de Josias. Havia altares a Baal, adoração aos astros nos terraços e juramentos por Milcom, deus dos amonitas, ao lado do nome do Senhor (1:4–5).",
      "Era uma fé misturada: um pouco de Deus para o templo, um pouco de horóscopo para a casa.",
    ],
    hidden: [
      ["Talvez fosse da família real", "A genealogia dele chega a um Ezequias (1:1). Se for o rei, um parente da corte denunciou a própria corte."],
      ["Deus com lanternas", "\"Esquadrinharei a Jerusalém com lanternas\" (1:12). Ele procura os acomodados, e não só os escandalosos."],
      ["O versículo do Deus que canta", "Depois de tanto juízo, 3:17 mostra Deus alegre por Seu povo. Poucos livros mudam tanto de tom."],
    ],
    symbols: [
      ["Borra do vinho", "Vinho que nunca foi mexido engrossa. Assim é quem vive acomodado (1:12)."],
      ["Língua pura", "Em 3:9, os povos invocam juntos o nome do Senhor. É Babel ao contrário."],
    ],
  },
  ageu: {
    context: [
      "Ageu é o livro com as datas mais exatas: quatro mensagens entre agosto e dezembro de 520 a.C., no segundo ano de Dario. Os que voltaram enfrentavam seca, inflação e desânimo.",
      "Ele descreve o salário posto em um saco furado (1:6). Qualquer trabalhador de hoje reconhece a sensação.",
    ],
    hidden: [
      ["Um profeta que foi ouvido", "Diferente de quase todos, o povo obedeceu em 23 dias. A Bíblia registra isso com data."],
      ["A maioria não viu o primeiro Templo", "Ageu pergunta quem se lembra da glória antiga (2:3). Comparar o presente com o passado estava matando a obra."],
      ["Zorobabel, o anel de selar", "O avô dele, Joaquim, tinha sido chamado de anel arrancado (Jeremias 22:24). Deus devolve ao neto o que o avô perdeu."],
    ],
    symbols: [
      ["Casas forradas", "Madeira fina nas paredes deles e ruína na casa de Deus."],
      ["Anel de selar", "Autoridade e escolha. Deus assina com ele."],
    ],
  },
  zacarias: {
    context: [
      "Zacarias começa dois meses depois de Ageu. Um cobra a obra, e o outro mostra o que está por trás dela. As visões usam cavalos, chifres, rolos voadores e carros, imagens comuns no mundo persa.",
      "O povo esperava um descendente de Davi no trono, mas Zorobabel some da história. A segunda metade do livro aponta para um rei diferente.",
    ],
    hidden: [
      ["O sacerdote com roupa suja", "No capítulo 3, Josué está diante de Deus com vestes imundas, e Satanás o acusa. Ele não se defende. Deus manda trocar a roupa."],
      ["Trinta moedas", "É o preço de um escravo (Êxodo 21:32). Zacarias o chama, com ironia, de belo preço. Mateus lembra disso ao falar de Judas."],
      ["O dia das coisas pequenas", "Deus pergunta quem desprezou os começos pequenos (4:10). O Templo novo parecia pouco, e Ele se alegrava."],
    ],
    symbols: [
      ["Candelabro e duas oliveiras", "Azeite que vem direto da árvore: o Espírito sustenta a luz sem parar."],
      ["Jumento", "Rei em paz usava jumento, e em guerra usava cavalo. O Messias entra sem ameaça."],
      ["Fonte aberta", "Para lavar pecado e impureza (13:1). Vem logo depois daquele a quem traspassaram."],
    ],
  },
  malaquias: {
    context: [
      "Passaram-se cerca de oitenta anos desde o retorno. Não havia rei, riqueza nem milagre à vista. A fé continuava, mas sem coração. Neemias enfrentou os mesmos problemas na mesma época: dízimo retido, sábado ignorado e famílias desfeitas.",
      "Depois de Malaquias, a Bíblia hebraica não recebe novo profeta por cerca de quatro séculos. Nesse tempo passam a Pérsia, Alexandre, os macabeus e Roma.",
    ],
    hidden: [
      ["Seis discussões", "O livro é quase todo feito de perguntas do povo: em que nos amaste? Em que Te desonramos? Eles nem percebiam o próprio esfriamento."],
      ["Ofertas que o governador recusaria", "\"Apresenta-o ao teu governador\" (1:8). Davam a Deus o que não teriam coragem de dar a uma autoridade."],
      ["A lágrima no altar", "No capítulo 2, Deus diz que não aceita a oferta de quem foi desleal com a esposa da mocidade. O culto passa pela casa."],
    ],
    symbols: [
      ["Fogo do ourives", "O ourives não abandona a prata no fogo. Fica olhando até ver o próprio reflexo, conforme uma imagem antiga dos pregadores."],
      ["Sol da justiça", "No mundo persa e egípcio, o disco solar com asas era divino. Malaquias usa a imagem para falar da cura que vem do Senhor (4:2)."],
      ["Elias que virá", "O último parágrafo do Antigo Testamento prepara o leitor para João Batista."],
    ],
  },
};
