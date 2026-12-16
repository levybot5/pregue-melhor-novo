import type { Panorama } from "./types";

// Panorama dos livros do Novo Testamento: contexto histórico, o que
// pouca gente vê e símbolos. Texto autoral do Pregue Melhor. Quando algo
// vem da arqueologia, da tradição ou é debatido, o próprio texto diz.
export const PANORAMA_NT: Record<string, Panorama> = {
  mateus: {
    context: [
      "Entre Malaquias e Mateus passaram cerca de quatrocentos anos. Vieram os gregos, a revolta dos macabeus e, em 63 a.C., os romanos. Herodes, o Grande, governava por favor de Roma e era temido até pela própria família: mandou matar uma esposa e três filhos.",
      "O povo esperava um Messias, mas cada grupo imaginava um diferente. Os fariseus falavam de pureza, os zelotes queriam revolta, e a comunidade do mar Morto se isolou no deserto. Mateus escreve para mostrar que Jesus cumpre a promessa, e não a expectativa de cada grupo.",
    ],
    hidden: [
      ["Quatro mulheres na genealogia", "Tamar, Raabe, Rute e a que foi mulher de Urias. Genealogias antigas raramente citavam mulheres, e estas carregavam histórias que uma família esconderia."],
      ["Os primeiros adoradores eram estrangeiros", "Os magos eram estudiosos do Oriente, ligados aos astros. Enquanto isso, os escribas de Jerusalém sabiam o lugar certo do nascimento e não foram até lá."],
      ["Cinco grandes discursos", "Mateus organiza o ensino de Jesus em cinco blocos. Muitos veem nisso uma lembrança dos cinco livros de Moisés."],
    ],
    symbols: [
      ["Ouro, incenso e mirra", "Presentes caros, próprios de reis. A tradição cristã viu neles realeza, divindade e morte."],
      ["Monte", "Moisés recebeu a Lei em um monte. Jesus sobe a um monte e ensina com autoridade própria."],
      ["Fermento", "Pode ser ruim, como o ensino dos fariseus, ou bom, como o Reino que cresce escondido na massa."],
    ],
  },
  marcos: {
    context: [
      "Segundo a tradição antiga, Marcos escreveu em Roma a partir da pregação de Pedro. Muitos situam o livro perto da perseguição de Nero, depois do incêndio do ano 64. Cristãos eram mortos em espetáculos públicos.",
      "Para esses leitores, um Messias que sofre não era teoria. Marcos explica costumes judaicos e usa palavras latinas, sinal de que escrevia para gente de fora da Judeia.",
    ],
    hidden: [
      ["A família achou que Ele estava fora de si", "Só Marcos conta, em 3:21, que os Seus saíram para prendê-Lo, pensando isso. O Evangelho não esconde o constrangimento."],
      ["O jovem que fugiu nu", "Em 14:51–52, um rapaz escapa deixando o lençol. Muitos pensam que seja o próprio Marcos, deixando ali a sua assinatura."],
      ["O primeiro a entender foi um soldado", "O leitor sabe desde o primeiro versículo quem é Jesus. Mas o primeiro ser humano a dizer que Ele era o Filho de Deus, neste livro, é o centurião, ao pé da cruz."],
    ],
    symbols: [
      ["Véu rasgado", "Rasgou-se de alto a baixo. Só Deus rasga nessa direção."],
      ["Figueira sem fruto", "A história dela envolve a purificação do Templo: muita folha e nenhum fruto."],
      ["Barco", "Lugar do medo e da fé dos discípulos. Desde cedo virou figura da Igreja no meio do mar."],
    ],
  },
  lucas: {
    context: [
      "Lucas escreve para Teófilo, alguém de posição, e explica o seu método: ouviu testemunhas e pôs tudo em ordem. Ele situa Jesus no mundo real, citando César Augusto, Tibério, Pilatos e Herodes.",
      "Augusto era chamado de salvador e filho de um deus, e o nascimento dele era celebrado como boa notícia para o mundo. Uma inscrição achada em Priene, na atual Turquia, diz isso. Lucas usa as mesmas palavras para um bebê em uma manjedoura.",
    ],
    hidden: [
      ["Pastores como testemunhas", "Eram gente simples, que vivia longe da cidade e das rotinas religiosas. O céu anunciou primeiro a eles, e não ao palácio."],
      ["Mulheres sustentavam o ministério", "Joana, mulher de um alto funcionário de Herodes, e Susana ajudavam com os seus bens (8:3). O dinheiro do palácio de Herodes chegou à missão de Jesus."],
      ["O pai que corre", "Na parábola do filho pródigo, o pai sai correndo. Um homem de idade e de posição não fazia isso em público. Ele assumiu a vergonha antes que o filho a sentisse."],
    ],
    symbols: [
      ["Manjedoura", "Lugar de comida de animais. Aquele que seria o Pão da vida dorme ali, em Belém, a casa do pão."],
      ["Mesa", "Neste Evangelho, Jesus está sempre indo a uma refeição ou saindo de uma. A mesa mostra quem é aceito."],
      ["Samaritano", "Judeus e samaritanos se desprezavam havia séculos. Fazer dele o herói da parábola era uma provocação."],
    ],
  },
  joao: {
    context: [
      "Segundo a tradição, João escreveu em Éfeso, já idoso, no fim do século I. O Templo tinha sido destruído no ano 70, e cristãos de origem judaica enfrentavam a rejeição das sinagogas.",
      "No mundo grego, logos era a razão que organiza o universo. Para os judeus, a Palavra de Deus criou todas as coisas. João junta os dois mundos e diz algo que nenhum deles esperava: a Palavra se fez carne.",
    ],
    hidden: [
      ["Começa como Gênesis", "\"No princípio\" é de propósito. João conta uma nova criação, e a ressurreição acontece em um jardim, no primeiro dia da semana."],
      ["A conversa mais longa é com uma excluída", "A mulher samaritana era mulher, estrangeira e de má fama. Foi a ela que Jesus disse abertamente que era o Messias."],
      ["A ceia sem o pão e o vinho", "João não conta a instituição da ceia. No lugar dela, mostra Jesus lavando os pés, tarefa do servo mais baixo da casa."],
    ],
    symbols: [
      ["Sete sinais", "João escolhe poucos milagres e os chama de sinais, porque apontam para quem Jesus é."],
      ["Eu sou", "É o nome que Deus deu a Moisés na sarça. Por isso quiseram apedrejá-Lo (8:58–59)."],
      ["Água e vinho", "As seis talhas eram usadas na purificação dos judeus. O que limpava por fora vira alegria."],
    ],
  },
  atos: {
    context: [
      "O livro cobre cerca de trinta anos, de Jerusalém a Roma. A paz romana trouxe estradas, correio e uma língua comum. Comunidades judaicas espalhadas pelo império já tinham levado as Escrituras, em grego, para quase toda grande cidade.",
      "Roma tolerava religiões antigas e desconfiava das novas. Enquanto os cristãos eram vistos como um grupo judaico, tinham proteção. Lucas mostra várias autoridades romanas sem achar crime neles.",
    ],
    hidden: [
      ["O primeiro conflito foi sobre comida e idioma", "Viúvas de língua grega estavam sendo esquecidas (6:1). A igreja resolveu escolhendo sete homens, todos com nomes gregos. Deu a solução a quem sentia o problema."],
      ["O etíope e Isaías", "Pela Lei, um eunuco não entrava na assembleia (Deuteronômio 23:1). Ele lia o rolo de Isaías, o livro que promete um lugar aos eunucos na casa de Deus (Isaías 56:4–5)."],
      ["Um concílio decidiu por menos peso", "Em Atos 15, a igreja podia ter exigido mais dos gentios. Escolheu não colocar barreira para quem vinha a Deus."],
    ],
    symbols: [
      ["Línguas de fogo", "No Sinai, o fogo estava no monte, e o povo ficava longe. No Pentecostes, pousa sobre cada um."],
      ["Muitas línguas", "Em Babel, a humanidade se separou sem se entender. Aqui cada um ouve na sua própria língua."],
      ["Caminho", "Foi o primeiro nome da fé cristã (9:2). Antes de ser um grupo, era um jeito de andar."],
    ],
  },
  romanos: {
    context: [
      "Em 49 d.C., o imperador Cláudio expulsou os judeus de Roma. As igrejas das casas ficaram só com gentios. Quando ele morreu, em 54, os judeus cristãos voltaram e encontraram uma igreja diferente. Muito da carta faz mais sentido diante dessa tensão.",
      "Por isso Paulo fala tanto de judeu e gentio, de comida, de dias especiais e de não desprezar o irmão. Romanos é uma grande explicação do evangelho e também um pedido de unidade.",
    ],
    hidden: [
      ["O capítulo que todos pulam", "Romanos 16 saúda 26 pessoas, nove delas mulheres. Há nomes típicos de escravos e de libertos. A igreja da capital era feita deles."],
      ["\"Não me envergonho\"", "Na capital do império, dizer que o poder de Deus estava em um crucificado soava ridículo. A cruz era castigo de escravo."],
      ["O lamento de Paulo", "Antes de falar de Israel, ele diz que sente grande tristeza e que aceitaria perder tudo pelos seus irmãos (9:2–3). A doutrina vem com lágrimas."],
    ],
    symbols: [
      ["Oliveira", "Israel é a raiz, e os gentios são ramos enxertados. Ninguém pode se gabar da árvore em que foi colocado."],
      ["Adoção", "Na lei romana, o adotado tinha os mesmos direitos do filho de sangue, e as dívidas antigas eram canceladas."],
      ["Salário e dom", "O pecado paga o que deve. Deus dá o que ninguém ganhou (6:23)."],
    ],
  },
  "1corintios": {
    context: [
      "Corinto era uma cidade nova, rica e competitiva, cheia de ex-escravos que tinham subido na vida. Patrocinar, discursar bem e aparecer eram formas de ganhar honra. Isso entrou na igreja: cada grupo escolhia o seu pregador favorito.",
      "A carta responde a notícias levadas pela família de Cloé e a perguntas escritas pela própria igreja. É como ler um lado só de uma conversa.",
    ],
    hidden: [
      ["Ricos comiam antes, pobres chegavam tarde", "A ceia era uma refeição nas casas. Quem tinha tempo livre chegava cedo e se fartava. Os escravos encontravam restos. É disso que Paulo fala em 11:21."],
      ["Irmão contra irmão no tribunal", "Nos tribunais romanos, quem tinha dinheiro levava vantagem. Os processos do capítulo 6 provavelmente eram ricos contra pobres."],
      ["O capítulo do amor é uma repreensão", "Ele fica no meio da discussão sobre dons. Cada frase diz o que os coríntios não estavam sendo."],
    ],
    symbols: [
      ["Corpo", "Políticos usavam essa figura para mandar os pobres ficarem no seu lugar. Paulo a inverte: os membros mais fracos recebem mais honra."],
      ["Sino que tine", "Cultos pagãos usavam gongos e címbalos. Dom sem amor vira apenas barulho."],
      ["Semente", "O corpo é semeado de um jeito e ressuscita de outro. A morte vira plantio."],
    ],
  },
  "2corintios": {
    context: [
      "Entre as duas cartas, houve uma visita dolorosa e uma carta escrita com lágrimas, que se perdeu. Chegaram à cidade pregadores de boa aparência, com cartas de recomendação e cobrando pelo serviço. Eles diziam que Paulo era fraco.",
      "Generais e atletas listavam as suas vitórias em público. Paulo faz uma lista ao contrário: açoites, fome, naufrágios e uma fuga dentro de um cesto.",
    ],
    hidden: [
      ["A carta mais pessoal", "Aqui ele admite ansiedade, desespero e falta de descanso no espírito por não encontrar um amigo (2:13)."],
      ["O espinho na carne", "Ninguém sabe o que era: doença, problema nos olhos, perseguição ou tentação. Talvez o silêncio seja de propósito, para caber o espinho de cada leitor."],
      ["A fuga no cesto", "Um soldado romano era premiado por ser o primeiro a escalar o muro inimigo. Paulo se gloria de ter sido o primeiro a descer (11:32–33)."],
    ],
    symbols: [
      ["Cortejo triunfal", "O general vencedor entrava em Roma com incenso e prisioneiros. O mesmo cheiro era festa para uns e morte para outros (2:14–16)."],
      ["Vaso de barro", "Barato e quebrável. Assim fica claro de quem é o tesouro."],
      ["Tenda", "Para um fazedor de tendas, o corpo é morada provisória, à espera da casa definitiva."],
    ],
  },
  galatas: {
    context: [
      "Depois que Paulo saiu, chegaram mestres dizendo que faltava um passo: circuncidar-se e guardar a Lei. Para um gentio, isso também era atraente, porque o judaísmo era antigo e respeitado, e a fé nova não tinha proteção.",
      "Há duas teorias sobre os destinatários: as igrejas da primeira viagem, no sul, ou os povos gálatas do norte, descendentes de celtas. A data da carta muda conforme a escolha.",
    ],
    hidden: [
      ["Paulo repreendeu Pedro em público", "Em Antioquia, Pedro comia com gentios até chegarem pessoas de Jerusalém. Então se afastou. Até Barnabé foi atrás (2:11–14). Um líder pode errar por medo da opinião dos outros."],
      ["Uma carta sem agradecimento", "As outras cartas de Paulo a igrejas começam com gratidão ou louvor. Esta começa com espanto (1:6)."],
      ["Letras grandes", "No fim, ele escreve com a própria mão, em letras grandes (6:11). Pode ser ênfase ou sinal de vista fraca."],
    ],
    symbols: [
      ["Aio", "Era o escravo que levava a criança à escola e cuidava da disciplina. A Lei teve esse papel até Cristo."],
      ["Jugo", "Peça que prendia o boi ao arado. Paulo não quer ver livres voltando à canga."],
      ["Fruto, no singular", "Não são nove frutos para escolher. É um só, com vários sabores."],
    ],
  },
  efesios: {
    context: [
      "Éfeso vivia do templo de Ártemis e da magia. As pessoas temiam espíritos, astros e maldições, e pagavam por fórmulas e nomes de poder. Por isso a carta repete que Cristo está acima de todo principado e de todo nome.",
      "Alguns manuscritos antigos não trazem \"em Éfeso\" no primeiro versículo. Muitos pensam que era uma carta circular, lida em várias igrejas da região.",
    ],
    hidden: [
      ["Uma frase de doze versículos", "No grego, 1:3 a 1:14 é uma frase só. Paulo começa a louvar e não consegue pôr o ponto final."],
      ["As regras da casa foram viradas", "Filósofos escreviam deveres para esposas, filhos e escravos. Paulo também fala aos maridos, pais e senhores, e manda o marido se entregar pela esposa."],
      ["O soldado estava ao lado", "Paulo escreve preso e descreve a armadura peça por peça. Provavelmente via uma todos os dias."],
    ],
    symbols: [
      ["Selo", "Marca de cera que mostrava o dono e protegia o conteúdo. O Espírito é o selo de Deus."],
      ["Parede derrubada", "Lembra a mureta do Templo, que proibia a entrada de gentios sob pena de morte."],
      ["Armadura", "Isaías já descrevia Deus vestido de justiça e de salvação (Isaías 59:17). O cristão veste a armadura do próprio Deus."],
    ],
  },
  filipenses: {
    context: [
      "Filipos era colônia romana, orgulhosa da sua cidadania e cheia de veteranos. Ali, César era chamado de senhor e salvador. Paulo usa as duas palavras para Jesus e diz que a verdadeira cidade deles está nos céus.",
      "A igreja mandou Epafrodito levar ajuda ao apóstolo preso. Na prisão romana, o preso dependia dos amigos até para comer. Epafrodito quase morreu nessa missão.",
    ],
    hidden: [
      ["Duas mulheres brigadas", "Evódia e Síntique trabalharam com Paulo no evangelho e não se entendiam (4:2). Boa parte do apelo à unidade prepara esse momento. Imagine ouvir o próprio nome na leitura da carta."],
      ["Alegria com cheiro de cela", "Ele fala de alegria mais de dez vezes sem saber se seria executado."],
      ["Um hino antigo", "Muitos estudiosos pensam que 2:6–11 era um hino cantado pelas igrejas antes mesmo da carta."],
    ],
    symbols: [
      ["Forma de servo", "Para romanos obcecados por honra, um Deus que desce até a morte de escravo invertia tudo."],
      ["Corrida", "O corredor que olha para trás perde. Paulo esquece tanto as falhas como os títulos."],
      ["Libação", "Vinho derramado sobre o sacrifício. Paulo vê a própria morte como algo derramado sobre a fé deles."],
    ],
  },
  colossenses: {
    context: [
      "Colossos tinha sido importante e estava em decadência, ofuscada por Laodiceia. Por volta do ano 60 ou 61, um terremoto atingiu a região. Até hoje o sítio não foi totalmente escavado.",
      "O erro combatido misturava regras de comida e de dias, adoração de anjos, visões e filosofia. Parecia profundo e deixava Cristo como apenas mais um entre muitos poderes.",
    ],
    hidden: [
      ["Paulo não fundou essa igreja", "Foi Epafras, provavelmente convertido em Éfeso. Uma das cartas mais altas sobre Cristo foi para uma igreja pequena que o apóstolo nunca tinha visto."],
      ["Onésimo levou esta carta também", "Ele é chamado de amado irmão e \"um de vós\" (4:9). Voltou à cidade de onde fugira com uma carta na mão."],
      ["Ninfa", "Uma igreja se reunia na casa dela (4:15). Muitas das primeiras igrejas funcionavam na casa de mulheres."],
    ],
    symbols: [
      ["Escrito de dívida", "Era o documento assinado pelo devedor. Cristo o cravou na cruz (2:14)."],
      ["Despir e vestir", "Lembra o batismo e a troca de roupa. A velha vida sai, e a nova é vestida."],
      ["Cabeça", "No mundo antigo, era a fonte e o comando do corpo. Quem se solta dela pode ter religião, mas perde a vida."],
    ],
  },
  "1tessalonicenses": {
    context: [
      "Esta igreja tinha poucos meses de vida. Abandonar os ídolos significava sair das festas, dos clubes de trabalho e dos cultos da família. A pressão vinha dos próprios vizinhos.",
      "Túmulos gregos e romanos traziam frases de despedida sem esperança. Uma delas dizia: não fui, fui, não sou, não me importo. Diante disso, Paulo escreve para que eles não se entristeçam como os que não têm esperança.",
    ],
    hidden: [
      ["Mãe e pai", "Paulo se compara a uma mãe que cuida dos filhos e, logo depois, a um pai (2:7, 11). O apóstolo firme também era terno."],
      ["O slogan de Roma", "\"Paz e segurança\" (5:3) era propaganda do império. Paulo avisa que essa paz não protege ninguém."],
      ["Dormir", "Os cristãos passaram a chamar a morte de sono. A palavra cemitério vem do grego e quer dizer dormitório."],
    ],
    symbols: [
      ["Vinda", "A palavra era usada para a visita de um imperador. A cidade saía ao encontro dele e o acompanhava na chegada."],
      ["Ladrão à noite", "Não fala do caráter de Jesus, e sim da surpresa."],
      ["Trombeta", "Em Israel, convocava o povo e anunciava o rei."],
    ],
  },
  "2tessalonicenses": {
    context: [
      "Poucos meses depois da primeira carta, apareceu um ensino dizendo que o Dia do Senhor já tinha chegado, talvez com uma carta falsa em nome de Paulo (2:2). O medo tomou conta, e alguns deixaram de trabalhar.",
      "Havia uma lembrança recente: por volta do ano 40, o imperador Calígula tentou pôr a própria estátua no Templo de Jerusalém. A figura de um homem que se coloca no lugar de Deus não era imaginação distante.",
    ],
    hidden: [
      ["Uma conversa que não temos", "\"Não vos lembrais de que estas coisas vos dizia?\" (2:5). Os leitores sabiam quem ou o que detinha o iníquo. Nós não sabemos, e convém humildade."],
      ["Trabalho como fé", "A frase sobre quem não quer trabalhar (3:10) fala de quem não quer, e não de quem não consegue."],
      ["A assinatura", "Paulo mostra a própria letra no fim (3:17), para que reconhecessem as cartas verdadeiras."],
    ],
    symbols: [
      ["Templo", "O iníquo se assenta no templo de Deus. Uns entendem um prédio futuro, outros, a Igreja, outros, uma figura do orgulho humano."],
      ["Sopro da boca", "Basta isso para o Senhor vencer o mal. Não há batalha equilibrada."],
    ],
  },
  "1timoteo": {
    context: [
      "Timóteo ficou em Éfeso, cidade de Ártemis, onde o principal culto era servido por sacerdotisas. Mestres da igreja ensinavam fábulas, genealogias sem fim e proibiam o casamento e certos alimentos.",
      "Esse cenário ajuda a ler o capítulo 2, sobre mulheres e ensino, um dos textos mais discutidos do Novo Testamento. Há cristãos sérios que o veem como regra permanente e outros que o veem como resposta àquela situação.",
    ],
    hidden: [
      ["O pastor ansioso", "Paulo lhe recomenda um pouco de vinho por causa do estômago e das frequentes enfermidades (5:23). O peso do ministério aparecia no corpo."],
      ["\"Dos quais eu sou o principal\"", "No presente, e não no passado (1:15). Quanto mais velho, mais consciente da graça."],
      ["A lista das viúvas", "A igreja tinha um cadastro de sustento com critérios (5:9). O amor era organizado."],
    ],
    symbols: [
      ["Coluna e firmeza da verdade", "Éfeso tinha um templo com mais de cem colunas. Paulo diz que a igreja é a coluna que sustenta a verdade."],
      ["Consciência cauterizada", "Pele queimada que já não sente. É o que acontece com quem insiste na mentira."],
    ],
  },
  "2timoteo": {
    context: [
      "Depois do incêndio de Roma, em 64, Nero culpou os cristãos. O historiador Tácito conta que alguns foram queimados como tochas. Ser amigo de um líder cristão preso ficou perigoso.",
      "Esta prisão não era mais a casa alugada. Era cela, com correntes, e foi difícil até encontrá-lo (1:17). Paulo sabia que não sairia vivo.",
    ],
    hidden: [
      ["A capa e os livros", "Às portas da morte, ele pede a capa que deixou em Trôade, porque o inverno vinha, e os pergaminhos (4:13). Queria se aquecer e continuar lendo."],
      ["Onesíforo", "Um homem quase desconhecido procurou Paulo por toda a cidade, sem vergonha das suas cadeias. Muitos famosos foram embora."],
      ["\"Toma Marcos\"", "O rapaz que Paulo recusou levar na segunda viagem é um dos últimos nomes que ele chama (4:11)."],
    ],
    symbols: [
      ["Coroa da justiça", "Como a do atleta, entregue no fim. O juiz é justo, ao contrário de Nero."],
      ["Soldado, atleta, lavrador", "Três figuras de quem aceita esforço antes do resultado."],
      ["Brasas", "\"Despertes o dom\" tem o sentido de atiçar o fogo. O dom não morreu, só precisa de ar (1:6)."],
    ],
  },
  tito: {
    context: [
      "Creta tinha fama de mentira e de ganância. O verbo grego \"cretizar\" queria dizer enganar. Havia muitas cidades independentes e rivais, e a igreja era nova e sem organização.",
      "Paulo cita um poeta da própria ilha, identificado pelos antigos como Epimênides (1:12). É ele também quem aparece na história dos altares sem nome de Atenas.",
    ],
    hidden: [
      ["Tito, o ausente de Atos", "Ele resolveu a crise de Corinto, organizou a oferta e cuidou de Creta. Mesmo assim, Lucas nunca cita o seu nome."],
      ["Deus que não pode mentir", "Em uma ilha famosa pela mentira, e cujo povo dizia que Zeus estava enterrado ali, a carta começa dizendo que Deus não mente (1:2)."],
      ["Ensinar com a casa", "Idosos, mulheres, jovens e servos recebem orientação. O argumento para os de fora era o modo de viver."],
    ],
    symbols: [
      ["Lavagem da regeneração", "Figura do novo nascimento, ligada ao batismo e à ação do Espírito (3:5)."],
      ["Graça que se manifesta", "A palavra lembra o nascer do sol. A graça apareceu e também educa (2:11–12)."],
    ],
  },
  filemom: {
    context: [
      "Talvez um terço da população das grandes cidades romanas fosse escrava. Um fugitivo podia ser marcado a ferro, açoitado ou morto, e quem o escondesse devia pagar ao dono.",
      "A igreja se reunia na casa de Filemom. A carta foi endereçada também a Áfia, a Arquipo e à igreja. Ou seja, o pedido foi feito diante de testemunhas.",
    ],
    hidden: [
      ["Um trocadilho com o nome", "Onésimo quer dizer útil. Paulo brinca: antes te foi inútil, agora é útil para ti e para mim (v. 11)."],
      ["Paulo não ordena", "Ele lembra que poderia mandar e prefere pedir por amor. Quer um coração mudado, e não só uma ordem cumprida."],
      ["O final provável", "Cerca de cinquenta anos depois, Inácio escreve a um bispo de Éfeso chamado Onésimo. Não há como provar que seja o mesmo, mas a carta foi guardada por alguém."],
    ],
    symbols: [
      ["\"Põe isso à minha conta\"", "Paulo assume a dívida de outro. É o evangelho em uma linha (v. 18)."],
      ["Irmão amado", "Não servo, mas mais do que servo. A semente que, com o tempo, tornaria a escravidão insustentável."],
    ],
  },
  hebreus: {
    context: [
      "Os leitores tinham perdido bens e sofrido insultos por causa da fé (10:32–34). Voltar ao judaísmo, religião reconhecida, traria segurança. O autor mostra o que eles perderiam.",
      "Ele fala dos sacrifícios como algo em andamento, e por isso muitos datam o livro antes da destruição do Templo, no ano 70. Ninguém sabe quem escreveu. Orígenes, no século III, disse que só Deus sabe.",
    ],
    hidden: [
      ["Quem pode ter escrito", "Já se sugeriram Paulo, Barnabé, Lucas, Apolo e até Priscila. O livro se apresenta como palavra de exortação (13:22), expressão usada para um sermão."],
      ["Heróis cheios de falhas", "Na galeria da fé estão Sansão, Jefté e Raabe. A lista é de fé, e não de perfeição."],
      ["Os que não receberam", "Depois das vitórias, o texto cita os que foram serrados e apedrejados (11:37). Fé também é morrer sem ver."],
    ],
    symbols: [
      ["Melquisedeque", "Rei de justiça e rei de paz, sem genealogia no relato. O autor o usa como figura de um sacerdócio que não passa."],
      ["Véu", "Separava o lugar santíssimo. A carne de Cristo é o véu aberto (10:20)."],
      ["Âncora", "Aparece muito nos túmulos cristãos de Roma. A nossa está presa no céu, e não no fundo do mar."],
    ],
  },
  tiago: {
    context: [
      "O autor é geralmente identificado como Tiago, irmão de Jesus e líder em Jerusalém. A carta pode ser um dos primeiros escritos do Novo Testamento. O historiador Josefo conta que ele foi morto por apedrejamento por volta do ano 62.",
      "Na Judeia, muitos camponeses perdiam a terra e viravam diaristas de grandes proprietários. Reter o salário por um dia era deixar uma família sem comer (5:4).",
    ],
    hidden: [
      ["O irmão que não acreditava", "João 7:5 diz que os irmãos de Jesus não criam Nele. Paulo conta que o Ressuscitado apareceu a Tiago (1 Coríntios 15:7). Ele não se apresenta como irmão, e sim como servo."],
      ["Ecos do Sermão do Monte", "Poucos livros lembram tanto as palavras de Jesus. Ele as cita sem dizer que são citações, como quem cresceu ouvindo."],
      ["Joelhos de camelo", "Uma tradição antiga diz que os joelhos dele ficaram grossos de tanto orar pelo povo."],
    ],
    symbols: [
      ["Espelho", "Era de metal polido e mostrava pouco. Pior é ver o próprio rosto e esquecer."],
      ["Leme e fogo", "Coisas pequenas que decidem o rumo ou destroem a floresta. Assim é a língua."],
      ["Anel de ouro", "Sinal de classe alta em Roma. O homem do anel ganhava o melhor lugar, e Tiago chama isso de pecado."],
    ],
  },
  "1pedro": {
    context: [
      "A carta vai para cinco regiões da atual Turquia. O sofrimento descrito é feito de insultos, suspeitas e exclusão. Cristãos não participavam das festas aos deuses e, por isso, eram vistos como antissociais.",
      "Pedro escreve de \"Babilônia\" (5:13), que a maioria entende como um nome em código para Roma: a cidade poderosa em que o povo de Deus vive como exilado.",
    ],
    hidden: [
      ["Quem escreveu tinha negado", "Pedro sabia o que era ter medo diante de uma fogueira. Agora ensina a responder com mansidão a quem pergunta pela esperança (3:15)."],
      ["Estrangeiros de verdade", "Muitos leitores eram migrantes sem direitos na cidade. Peregrino não era só figura."],
      ["Silvano", "Pedro reconhece a ajuda dele na escrita (5:12). É o Silas da prisão de Filipos."],
    ],
    symbols: [
      ["Pedra viva", "Jesus deu a Simão o nome de pedra. Ele não guarda o título: todos os cristãos são pedras vivas."],
      ["Leão que ruge", "O leão ruge para espalhar o rebanho. Resistir é ficar junto e firme."],
      ["Ouro no fogo", "A prova não destrói o ouro, mostra que é ouro."],
    ],
  },
  "2pedro": {
    context: [
      "É uma carta de despedida. O autor diz que logo deixará este tabernáculo (1:14). Mestres usavam a liberdade cristã como desculpa para a ganância e a imoralidade e zombavam da volta de Jesus.",
      "A Igreja antiga demorou a aceitar esta carta em todos os lugares, e ainda hoje há debate sobre a autoria. Ela acabou reconhecida como Escritura.",
    ],
    hidden: [
      ["As cartas de Paulo já eram lidas como Escritura", "Pedro diz que nelas há pontos difíceis de entender e as põe ao lado das outras Escrituras (3:15–16)."],
      ["O monte que ele nunca esqueceu", "Mais de trinta anos depois, ele cita a transfiguração como testemunha ocular (1:16–18)."],
      ["Quem ele repreendeu chama de amado", "Paulo o tinha corrigido em público. Pedro o chama de nosso amado irmão."],
    ],
    symbols: [
      ["Estrela da alva", "Brilha antes do sol. A esperança já aparece enquanto ainda está escuro."],
      ["Mil anos como um dia", "Deus não está atrasado. Está dando tempo (3:8–9)."],
      ["Fontes sem água", "Para um viajante, a decepção de um poço seco. Assim são os mestres que só prometem."],
    ],
  },
  "1joao": {
    context: [
      "Um grupo tinha saído da comunidade (2:19). Ensinavam que Jesus não tinha vindo de verdade em carne. Para muitos gregos, a matéria era inferior, e um Deus com corpo era um absurdo. Mais tarde, ideias assim cresceram no gnosticismo.",
      "Diziam também ter um conhecimento especial e não ter pecado. João responde com três provas simples: crer em Jesus, obedecer e amar.",
    ],
    hidden: [
      ["Ele apalpou", "A carta começa com os sentidos: ouvimos, vimos, tocamos (1:1). A fé se apoia em um corpo real."],
      ["Anticristos, no plural", "João usa a palavra para quem já estava ali negando Jesus (2:18). No livro do Apocalipse, ela não aparece."],
      ["O filho do trovão", "O jovem que quis fazer descer fogo sobre uma aldeia samaritana se tornou o homem que mais escreve sobre amor."],
    ],
    symbols: [
      ["Luz e trevas", "Não são duas forças iguais. A luz já está brilhando, e as trevas vão passando."],
      ["Água e sangue", "Uma leitura comum vê o batismo e a cruz: Jesus foi o Cristo do começo ao fim (5:6)."],
    ],
  },
  "2joao": {
    context: [
      "Não havia prédios de igreja nem hotéis seguros. Pregadores viajantes dependiam da casa dos irmãos. Receber alguém era dar a ele apoio, comida e público.",
      "Por isso a ordem de não receber certos mestres (v. 10). Não é proibir gentileza com quem pensa diferente, e sim não financiar um ensino que nega Cristo.",
    ],
    hidden: [
      ["A senhora eleita", "Pode ser uma mulher com os filhos ou um modo carinhoso de falar de uma igreja e dos seus membros. As duas leituras são antigas."],
      ["Amor com limite", "É a carta em que amor e verdade mais andam juntos. Um sem o outro se perde."],
    ],
    symbols: [
      ["Papel e tinta", "Ele tem muito a dizer, mas prefere falar face a face (v. 12). Há coisas que pedem presença."],
    ],
  },
  "3joao": {
    context: [
      "A carta mostra uma igreja local com nomes e conflito. Gaio abre a casa para missionários. Diótrefes quer ser o primeiro, fala mal do apóstolo e expulsa quem recebe os viajantes.",
      "Demétrio, que tem bom testemunho, provavelmente levava a carta. Era uma recomendação para que fosse acolhido.",
    ],
    hidden: [
      ["O problema não era doutrina", "João não acusa Diótrefes de heresia, e sim de amar o primeiro lugar. O orgulho também divide igrejas."],
      ["Um dos menores livros", "É o livro mais curto do Novo Testamento no texto grego. Trata só de hospitalidade, e Deus achou que valia um livro."],
    ],
    symbols: [
      ["Andar na verdade", "Verdade aqui é caminho, e não só conteúdo. Dá para ver nos passos."],
      ["Saudar pelo nome", "\"Saúda os amigos pelos seus nomes\" (v. 15). A igreja não é multidão anônima."],
    ],
  },
  judas: {
    context: [
      "Judas se apresenta como irmão de Tiago, e por isso é geralmente visto como um dos irmãos de Jesus. Queria escrever sobre a salvação, mas precisou alertar sobre pessoas que tinham entrado às escondidas.",
      "Ele cita tradições judaicas conhecidas dos leitores, como a disputa pelo corpo de Moisés e uma profecia de Enoque. Citar não é dizer que aqueles livros são Escritura. Paulo também cita poetas gregos.",
    ],
    hidden: [
      ["Escondeu o parentesco", "Ele se diz servo de Jesus Cristo e irmão de Tiago. Não usa o laço de sangue como credencial."],
      ["Netos interrogados", "Segundo Eusébio, netos de Judas foram levados ao imperador Domiciano por serem da família de Davi. Mostraram as mãos calejadas de lavradores e foram soltos."],
      ["Ter misericórdia de quem duvida", "Em uma carta tão dura, o conselho final separa o enganador do confuso (v. 22)."],
    ],
    symbols: [
      ["Nuvens sem água", "Prometem chuva e passam. É a imagem do líder vazio."],
      ["Estrelas errantes", "Os navegantes se guiavam por estrelas fixas. Quem segue as errantes se perde."],
      ["Manchas nas festas de amor", "Eram refeições da igreja. Havia gente se servindo do amor dos irmãos."],
    ],
  },
  apocalipse: {
    context: [
      "João estava em Patmos, ilha usada pelos romanos para isolar pessoas. A data mais aceita é por volta de 95, no tempo de Domiciano. Na Ásia, as cidades disputavam a honra de ter templos do imperador. Quem não participava podia perder trabalho, negócios e até a vida.",
      "Apocalipse significa revelação. Era um estilo conhecido dos judeus, com visões, números e animais, como em Daniel e Ezequiel. Os primeiros leitores reconheciam as imagens, porque centenas delas vêm do Antigo Testamento.",
      "Os cristãos leem o livro de modos diferentes: cumprido em grande parte no primeiro século, ao longo da história, ainda no futuro ou como retrato da luta espiritual de todos os tempos. Todos concordam no final: Jesus vence.",
    ],
    hidden: [
      ["A água morna de Laodiceia", "A cidade recebia água por aqueduto, que chegava morna. Perto havia fontes quentes, boas para banho, e água fria em Colossos. Morna não servia para nada."],
      ["O Leão que é Cordeiro", "João ouve falar de um leão, olha e vê um Cordeiro como morto (5:5–6). Deus vence de um jeito que ninguém esperava."],
      ["Um livro para consolar", "O livro tem sete bem-aventuranças. Ele foi escrito para consolar igrejas com medo, e não para assustá-las."],
    ],
    symbols: [
      ["666", "Letras também valiam números. Muitos estudiosos chegam a \"César Nero\" em hebraico. Outros veem o número da imperfeição, sempre abaixo do sete."],
      ["Babilônia", "Para os primeiros leitores, a cidade das sete colinas lembrava Roma. Também representa todo sistema que seduz e explora."],
      ["Sete", "Aparece mais de cinquenta vezes. Fala de algo completo: sete igrejas, selos, trombetas e taças."],
      ["Árvore da vida", "Perdida em Gênesis 3, volta em Apocalipse 22. A Bíblia começa em um jardim e termina em uma cidade com um jardim dentro."],
    ],
  },
};
