import type { Panorama } from "./types";

// Panorama dos personagens: o mundo em que viveram, o lado que pouca
// gente conhece e os símbolos ligados a eles. Texto autoral do Pregue
// Melhor. O que é tradição, história fora da Bíblia ou debate vem dito.
export const PANORAMA_CHARACTERS: Record<string, Panorama> = {
  "adao-e-eva": {
    context: [
      "Outros povos antigos também contavam a origem do ser humano. Em um poema da Babilônia, o homem é feito com o sangue de um deus rebelde para trabalhar no lugar dos deuses. Em Gênesis, ele recebe o sopro de Deus, uma tarefa digna e um dia de descanso.",
      "Só reis eram chamados de imagem de um deus no Egito e na Mesopotâmia. Gênesis dá esse título a todo homem e a toda mulher.",
    ],
    hidden: [
      ["Adão estava junto", "Gênesis 3:6 diz que ela deu também ao marido, que estava com ela. O silêncio dele faz parte da queda."],
      ["\"Ajudadora\" não é inferior", "A palavra hebraica usada para Eva é usada também para Deus, quando Ele socorre Israel."],
      ["A dor de enterrar um filho", "Os primeiros pais foram também os primeiros a perder um filho e a saber que o outro era o culpado."],
    ],
    symbols: [
      ["Folhas de figueira e túnicas de pele", "Eles tentam se cobrir sozinhos. Deus faz uma roupa melhor, e para isso um animal morre."],
      ["Nome Adão", "Parecido com adamá, a terra. O homem vem do chão e depende de Deus para respirar."],
      ["Querubins com a espada", "Guardam o caminho da árvore da vida. Querubins também estavam bordados no véu do Templo."],
    ],
  },
  noe: {
    context: [
      "Histórias de um grande dilúvio aparecem em vários povos. Na epopeia de Gilgamesh, os deuses mandam a enchente sem boa razão, e depois têm medo dela. Em Gênesis, Deus age por causa da violência na terra e sente dor no coração (Gênesis 6:6).",
      "A arca não tinha leme nem vela. Pelas medidas do texto, tinha cerca de 135 metros. Era uma caixa feita para flutuar, e não para navegar: a direção era de Deus.",
    ],
    hidden: [
      ["Ele não fala", "Durante toda a construção e o dilúvio, o texto não registra uma única palavra de Noé. Só diz que obedeceu."],
      ["Mais de um ano lá dentro", "Os quarenta dias são só da chuva. Somando as datas, eles ficaram na arca por cerca de um ano."],
      ["Deus lembrou-se de Noé", "A frase (Gênesis 8:1) é o centro do relato. Não quer dizer que Deus tinha esquecido, e sim que agiu por ele."],
    ],
    symbols: [
      ["Pomba com a folha", "Sinal de que a vida voltou. Virou símbolo de paz no mundo inteiro."],
      ["Arca", "A palavra hebraica só aparece de novo no cesto de Moisés. Nos dois casos, Deus salva da água dentro de uma caixa coberta de betume."],
      ["Arco", "O arco de guerra pendurado nas nuvens: Deus faz um acordo de paz com toda a criação."],
    ],
  },
  abraao: {
    context: [
      "Ur dos caldeus era uma cidade rica, com uma torre enorme dedicada a Nana, o deus da lua. Harã, onde a família parou, tinha o mesmo culto. Josué 24:2 diz que o pai de Abraão servia a outros deuses.",
      "Deixar a terra e a casa do pai era perder proteção, herança e religião. Cada família tinha os seus deuses, e cada deus tinha o seu território. Abraão segue um Deus que não está preso a lugar nenhum.",
    ],
    hidden: [
      ["Duas vezes ele entregou Sara", "Com medo de morrer, disse que ela era sua irmã, no Egito e em Gerar. O pai da fé teve medo pelas costas da esposa."],
      ["Ele negociou por Sodoma", "Discutiu com Deus de cinquenta até dez justos (Gênesis 18:23–32). Intercedeu por uma cidade que não era a sua."],
      ["Isaque já era grande", "Ele carregou a lenha do sacrifício. A tradição judaica o vê como jovem ou adulto, que também aceitou."],
    ],
    symbols: [
      ["Moriá", "2 Crônicas 3:1 diz que o Templo foi construído nesse monte. Onde Deus poupou um filho, seriam feitos os sacrifícios."],
      ["Estrelas e areia", "Quem olha para cima ou para baixo encontra a promessa."],
      ["Carneiro no mato", "Uma vida no lugar de outra. O lugar recebeu o nome de \"o Senhor proverá\"."],
    ],
  },
  sara: {
    context: [
      "No mundo dela, a honra de uma mulher dependia dos filhos. A esterilidade era vista como castigo. Contratos achados em Nuzi, na Mesopotâmia, mostram esposas estéreis que davam uma serva ao marido, com regras parecidas às da história de Agar.",
      "Ela também saiu de Ur. A fé de Abraão é famosa, mas foi Sara quem desmontou a casa, morou em tenda e envelheceu esperando junto.",
    ],
    hidden: [
      ["Maltratou Agar", "A mulher que sofria fez outra sofrer (Gênesis 16:6). Deus procurou a serva no deserto, e ela foi a primeira pessoa da Bíblia a dar um nome a Deus: o Deus que vê."],
      ["O riso", "Abraão também riu (Gênesis 17:17), mas é dela que se fala. Deus respondeu com um filho chamado Isaque, que quer dizer riso."],
      ["O primeiro pedaço de terra", "A única terra que Abraão comprou em Canaã foi o túmulo dela (Gênesis 23)."],
    ],
    symbols: [
      ["Mudança de nome", "De Sarai para Sara, princesa. Antes do filho, Deus lhe deu identidade."],
      ["Tenda", "Vida provisória. Hebreus diz que eles esperavam uma cidade construída por Deus."],
    ],
  },
  jaco: {
    context: [
      "O filho mais velho recebia porção dobrada e a liderança da família. Uma bênção falada pelo pai valia como testamento e não podia ser desfeita. Por isso a mentira de Jacó foi tão grave.",
      "Os ídolos do lar que Raquel roubou podiam estar ligados à herança ou à proteção da família. A casa de Labão cria no Senhor de Jacó e nos próprios deuses ao mesmo tempo.",
    ],
    hidden: [
      ["Enganado com a mesma arma", "Ele usou a pele de um cabrito para enganar o pai. Anos depois, os filhos usaram o sangue de um cabrito para enganá-lo sobre José."],
      ["Lia, a não amada", "Deus viu que ela era desprezada. Dela nasceram Levi, dos sacerdotes, e Judá, de quem veio Jesus. Não foi de Raquel."],
      ["O favorito criou a ferida", "Jacó sofreu por ser o preterido do pai e repetiu o erro com José."],
    ],
    symbols: [
      ["Mancar", "Saiu da luta com Deus abençoado e ferido. Quem olhasse o seu andar saberia que ele tinha encontrado Deus."],
      ["Nome Israel", "Jacó lembra quem segura o calcanhar. Israel fala de quem luta com Deus."],
      ["Pedra de Betel", "O travesseiro de um fugitivo vira marco da casa de Deus."],
    ],
  },
  jose: {
    context: [
      "No Egito, sonhos eram tratados como mensagens dos deuses, e havia livros para interpretá-los. José diz a Faraó que a resposta não está nele, e sim em Deus.",
      "Vender escravos semitas ao Egito era comum, e documentos egípcios trazem listas deles com nomes parecidos com os hebreus. Os egípcios raspavam a barba, e por isso José se barbeou antes de ver o rei (Gênesis 41:14).",
    ],
    hidden: [
      ["Ele contou os sonhos sem cuidado", "Aos dezessete anos, com a túnica do favorito, foi contar aos irmãos que eles se curvariam. O dom veio antes da maturidade."],
      ["O governador que chorava", "Depois do reencontro com os irmãos, o homem mais poderoso do Egito chora várias vezes, quase sempre escondido."],
      ["Os nomes dos filhos", "Manassés lembra esquecer, e Efraim, frutificar. Primeiro ele largou a dor, depois deu fruto na terra da aflição."],
    ],
    symbols: [
      ["Túnica", "Três vezes a roupa dele muda de dono: a túnica do pai, a capa na mão da mulher de Potifar e as vestes de linho de Faraó."],
      ["Cisterna e cárcere", "Duas descidas antes da subida. Muitos leitores cristãos veem nele uma figura de Cristo, rejeitado pelos seus e depois salvador deles."],
      ["Ossos", "Pediu que levassem os seus ossos na saída do Egito. Foi uma pregação de quatrocentos anos."],
    ],
  },
  moises: {
    context: [
      "Ele cresceu no palácio da maior potência do mundo, educado em toda a ciência dos egípcios (Atos 7:22). O seu nome lembra o verbo hebraico tirar, das águas, e também uma terminação egípcia que quer dizer \"nascido de\", como em Tutmés e Ramsés.",
      "Uma lenda da Mesopotâmia conta que o rei Sargão também foi posto em um cesto no rio. Lá, o bebê vira rei. Aqui, o bebê do palácio desce para ficar com os escravos.",
    ],
    hidden: [
      ["Três vezes quarenta", "Quarenta anos no palácio, quarenta como pastor em Midiã e quarenta no deserto. Dois terços da vida foram preparação."],
      ["Ele tentou recusar cinco vezes", "Diante da sarça, deu desculpas até Deus se irar. Dizia não saber falar, e os seus discursos enchem Deuteronômio."],
      ["Ele pediu para morrer", "Sob o peso do povo, disse a Deus que o matasse (Números 11:15). Deus respondeu dividindo a carga com setenta anciãos."],
      ["Miriã e Arão", "O libertador veio de uma família inteira. E foram os próprios irmãos que um dia falaram contra ele."],
    ],
    symbols: [
      ["Vara", "Um cajado comum de pastor. Faraó também usava um cajado como sinal de poder. Deus usou o do pastor."],
      ["Rosto que brilhava", "Ele não sabia que brilhava (Êxodo 34:29). Quem esteve com Deus costuma ser o último a perceber."],
      ["Sandálias tiradas", "Gesto de servo e de reverência. O chão comum virou santo pela presença de Deus."],
    ],
  },
  josue: {
    context: [
      "Nascido escravo no Egito, ele terminou a vida repartindo terras. Foi auxiliar de Moisés por quarenta anos antes de liderar, e aparece na guerra contra Amaleque, aos pés do Sinai e na entrada da tenda.",
      "O nome original dele era Oséias. Moisés o mudou para Josué, \"o Senhor salva\" (Números 13:16). Em grego, o mesmo nome se escreve Jesus.",
    ],
    hidden: [
      ["Ele tinha medo", "Só no primeiro capítulo, Deus lhe diz três vezes para ser forte e corajoso, e o povo repete a frase no fim."],
      ["Esqueceu de consultar a Deus", "Os gibeonitas o enganaram com pão mofado e sandálias velhas, e ele não perguntou ao Senhor (Josué 9:14). Mesmo enganado, cumpriu a palavra."],
      ["Não deixou sucessor", "Moisés preparou Josué. Josué não nomeia ninguém, e o livro seguinte mostra uma geração que não conhecia o Senhor."],
    ],
    symbols: [
      ["Jordão", "A travessia repete o mar Vermelho para os filhos de quem tinha visto o primeiro milagre."],
      ["Pedras de Gilgal", "Fé que se conta aos filhos com algo que eles possam tocar."],
    ],
  },
  raabe: {
    context: [
      "As casas encostadas no muro eram comuns e mais pobres. Uma casa aberta a viajantes era também lugar de informação. Ela sabia do mar Vermelho e das vitórias de Israel, e a cidade toda tinha ouvido a mesma coisa.",
      "Em Canaã, cada cidade tinha os seus deuses. Dizer que o Senhor é Deus em cima nos céus e embaixo na terra (Josué 2:11) era deixar tudo o que ela conhecia.",
    ],
    hidden: [
      ["A Bíblia não apaga o passado", "Hebreus e Tiago continuam chamando-a de meretriz. Não para humilhar, mas para mostrar a graça."],
      ["Ela pensou na família", "Pediu por pai, mãe, irmãos e todos os deles. Salvou a casa inteira."],
      ["Bisavó de um rei", "Mateus a coloca como mãe de Boaz. Dela descendem Davi e Jesus."],
    ],
    symbols: [
      ["Cordão de escarlata", "Como o sangue nas portas do Egito, marca a casa em que o juízo não entra."],
      ["Janela", "O lugar por onde os espias fugiram virou o lugar do sinal da salvação."],
    ],
  },
  debora: {
    context: [
      "Jabim, rei de Canaã, tinha novecentos carros de ferro. Nas planícies, eram quase invencíveis. Israel não tinha nem escudo nem lança entre quarenta mil (Juízes 5:8). As estradas estavam vazias de medo.",
      "O cântico do capítulo 5 é considerado por muitos estudiosos um dos textos mais antigos da Bíblia.",
    ],
    hidden: [
      ["Baraque só ia com ela", "Ele é lembrado em Hebreus 11 como homem de fé. Pedir ajuda não o tirou da lista."],
      ["A chuva derrotou os carros", "O ribeiro de Quisom transbordou (Juízes 5:21), e os carros atolaram. Baal era tido como deus da tempestade, e a tempestade lutou contra quem o servia."],
      ["A mãe do inimigo na janela", "O cântico termina com a mãe de Sísera esperando o filho (Juízes 5:28). Até a vitória tem uma mãe que chora do outro lado."],
    ],
    symbols: [
      ["Nome Débora", "Significa abelha. Ela trabalha, organiza e, quando preciso, ferroa."],
      ["Estaca de Jael", "Armar a tenda era tarefa de mulheres. Jael venceu um general com a ferramenta do dia a dia."],
    ],
  },
  gideao: {
    context: [
      "Os midianitas vinham com camelos na época da colheita e levavam tudo. O povo se escondia em cavernas. Malhar trigo se fazia no alto, ao vento. Gideão fazia isso escondido em um lagar, um buraco de pisar uvas.",
      "O altar de Baal que ele derrubou era do próprio pai. Ao lado estava o poste de Aserá, a deusa que muitos cananeus ligavam à fertilidade.",
    ],
    hidden: [
      ["O chamado parece ironia", "\"Homem valoroso\", diz o anjo a quem está escondido. Deus o chama pelo que faria, e não pelo que estava fazendo."],
      ["Derrubou o altar à noite", "Teve medo da família e da cidade (Juízes 6:27). Obedeceu com medo, mas obedeceu."],
      ["O fim triste", "Recusou ser rei, mas fez um objeto de ouro que virou ídolo, teve muitas mulheres e um filho que matou os irmãos. Vencer fora não garante a casa."],
    ],
    symbols: [
      ["Cântaros quebrados", "A luz só apareceu quando o barro se quebrou."],
      ["Trezentos", "Deus diminuiu o exército para que ninguém dissesse: a minha mão me livrou."],
    ],
  },
  sansao: {
    context: [
      "Os filisteus chegaram do mar Egeu e dominavam o ferro. Escavações em Tel Qasile e Gate acharam templos filisteus com o teto apoiado em duas colunas de madeira próximas, parecidas com as da cena final.",
      "O voto de nazireu tinha três marcas: não beber vinho, não tocar em mortos e não cortar o cabelo. Em geral era por um tempo. O de Sansão era desde o ventre.",
    ],
    hidden: [
      ["Ele quebrou os três sinais", "Pegou mel no cadáver de um leão, deu uma festa de bebida e, por fim, contou o segredo do cabelo. A queda foi aos poucos."],
      ["Não sabia que Deus tinha saído", "\"Ele não sabia que já o Senhor se tinha retirado dele\" (Juízes 16:20). É a frase mais triste da história."],
      ["O povo o entregou", "Três mil homens de Judá o amarraram para não irritar os filisteus (Juízes 15:11–13). Eles tinham se acostumado com o domínio."],
    ],
    symbols: [
      ["Olhos", "Ele escolhia pelo que agradava aos olhos, e foi a primeira coisa que perdeu."],
      ["Cabelo que cresce", "Um detalhe pequeno (Juízes 16:22) que anuncia uma graça que ainda não acabou."],
      ["Dagom", "O deus a quem os filisteus atribuíam a vitória. O templo dele caiu sobre os seus adoradores."],
    ],
  },
  rute: {
    context: [
      "Moabe adorava Camos. A pedra de Mesa, do século IX a.C., hoje no Louvre, conta guerras desse povo contra Israel e cita o nome do Senhor. Uma moabita chegando a Belém era alguém vindo do inimigo.",
      "Catar espigas atrás dos ceifeiros era trabalho de quem não tinha nada, e perigoso para uma mulher sozinha. Boaz precisou avisar os homens para não tocarem nela (Rute 2:9).",
    ],
    hidden: [
      ["O amor declarado foi à sogra", "A frase usada em casamentos, \"aonde quer que tu fores irei eu\", foi dita por uma nora a uma viúva amarga."],
      ["Noemi mudou o próprio nome", "Pediu para ser chamada de Mara, amarga, e disse que voltou vazia. Rute estava ao lado dela, e ela não viu."],
      ["Melhor do que sete filhos", "As vizinhas disseram isso de Rute (Rute 4:15). Em uma sociedade que exaltava filhos homens, era o maior elogio possível."],
    ],
    symbols: [
      ["Eira", "Lugar de separar o grão da palha. Ali, à noite, a história das duas mulheres virou."],
      ["Seis medidas de cevada", "Boaz não deixou que ela voltasse de mãos vazias (Rute 3:17). Responde à queixa de Noemi."],
    ],
  },
  samuel: {
    context: [
      "Ele viveu a passagem de um mundo a outro: foi o último dos juízes e o primeiro de uma linha de profetas ligados aos reis. A Palavra do Senhor era rara naqueles dias (1 Samuel 3:1).",
      "Os filisteus destruíram a região de Silo, o santuário em que ele cresceu. Samuel não reconstruiu o prédio. Viajava de cidade em cidade para ensinar e julgar.",
    ],
    hidden: [
      ["A primeira mensagem foi contra quem o criou", "Ainda menino, precisou dizer a Eli que Deus julgaria a casa dele. Teve medo e disse tudo."],
      ["Os filhos dele também erraram", "Aceitavam suborno (1 Samuel 8:3). O homem que viu a falha de Eli como pai viveu dor parecida."],
      ["Ele chorou por Saul", "Deus perguntou até quando teria dó (1 Samuel 16:1). Samuel não gostou de ter razão sobre a queda do rei."],
    ],
    symbols: [
      ["Túnica que a mãe fazia", "Todo ano Ana levava uma nova (1 Samuel 2:19). O tamanho crescia, e o amor não diminuía."],
      ["Lâmpada que ainda não se apagou", "O chamado vem quando a luz do santuário estava quase no fim (1 Samuel 3:3)."],
    ],
  },
  davi: {
    context: [
      "Pastor era serviço do filho menor. Leões e ursos viviam na região naquele tempo. O reino que ele formou coube em um intervalo em que Egito e Assíria estavam fracos.",
      "Davi tomou Jerusalém dos jebuseus e levou para lá a Arca. Uniu política e adoração em uma cidade que não era de nenhuma tribo. A inscrição de Tel Dã, de um inimigo, cita a casa de Davi cerca de um século depois dele.",
    ],
    hidden: [
      ["Lembrado por último", "Jessé apresentou sete filhos e só falou do mais novo quando Samuel perguntou (1 Samuel 16:11)."],
      ["Fingiu-se de louco", "Com medo do rei de Gate, deixou escorrer saliva pela barba (1 Samuel 21:13). Desse período nasceu um salmo de louvor, o 34."],
      ["Um pai que não corrigia", "Não puniu Amnom, demorou a receber Absalão e nunca contrariou Adonias (1 Reis 1:6). O rei forte era fraco em casa."],
      ["Urias, um dos seus valentes", "O homem que ele mandou matar está na lista dos seus melhores guerreiros (2 Samuel 23:39). Não era um desconhecido."],
    ],
    symbols: [
      ["Cinco pedras", "Ele usou uma. O texto não explica as outras quatro, e os palpites são só palpites."],
      ["Estrela de Davi", "Não aparece na Bíblia. Tornou-se símbolo do povo judeu muitos séculos depois."],
      ["Trono", "Promessa de um reino sem fim, que o Novo Testamento vê cumprida em Jesus."],
    ],
  },
  salomao: {
    context: [
      "Ele casou com a filha de Faraó, o que era raríssimo, porque o Egito quase nunca dava princesas a estrangeiros. Comprava cavalos no Egito e os vendia a outros reis. Israel virou ponto de comércio.",
      "Cada casamento político trazia um templo. Ele construiu altares para Camos, de Moabe, e para Moloque, de Amom, em frente a Jerusalém (1 Reis 11:7).",
    ],
    hidden: [
      ["Ele quebrou a lei do rei", "Deuteronômio 17 proibia juntar cavalos, mulheres e ouro. O texto de Reis lista exatamente as três coisas."],
      ["Sete anos e treze anos", "Levou sete anos para fazer o Templo e treze para fazer a própria casa (1 Reis 6:38; 7:1)."],
      ["Filho de Bate-Seba", "Nasceu do casamento que começou com pecado. Deus lhe deu outro nome: Jedidias, amado do Senhor (2 Samuel 12:25)."],
    ],
    symbols: [
      ["Espada e bebê", "A ameaça revelou o amor da mãe verdadeira. Sabedoria foi ler o coração, e não só ouvir os argumentos."],
      ["Coração que ouve", "É o sentido do que ele pediu (1 Reis 3:9). O homem que pediu para ouvir terminou sem escutar."],
      ["Jaquim e Boaz", "As duas colunas do Templo tinham nome. São geralmente entendidas como \"Ele estabelece\" e \"Nele há força\"."],
    ],
  },
  jo: {
    context: [
      "O cenário é o dos patriarcas, com riqueza medida em rebanhos e o pai oferecendo sacrifícios pela família. Ele vivia fora de Israel, e mesmo assim Deus diz que não há ninguém como ele.",
      "Na mentalidade da época, sofrimento era sinal de culpa. Os três amigos repetem, com educação, o que todos pensavam. O livro inteiro desmonta essa conta.",
    ],
    hidden: [
      ["Os amigos acertaram por sete dias", "Sentaram-se no chão em silêncio, porque a dor era muito grande (Jó 2:13). O problema começou quando abriram a boca."],
      ["As filhas receberam herança", "No fim, o texto dá o nome das três filhas, e não dos filhos, e diz que elas herdaram com os irmãos (Jó 42:14–15). Era algo incomum."],
      ["Ele orou por quem o feriu", "A virada aconteceu quando orava pelos amigos (Jó 42:10)."],
    ],
    symbols: [
      ["Caco de telha", "O homem mais rico do Oriente raspa as feridas com um pedaço de vaso quebrado."],
      ["Redentor", "É o parente que resgata, o mesmo termo usado para Boaz. Jó crê que o seu está vivo (Jó 19:25)."],
    ],
  },
  elias: {
    context: [
      "Jezabel era princesa de Sidom e sustentava 450 profetas de Baal e 400 de Aserá (1 Reis 18:19). Baal era tido como senhor da chuva. Anunciar uma seca era atacar o deus oficial no seu ponto forte.",
      "Segundo mitos achados em Ugarite, na Síria, Baal morria na estação seca e voltava com as chuvas. É por isso que Elias zomba, perguntando se ele não estaria viajando ou dormindo.",
    ],
    hidden: [
      ["Alimentado por corvos e por uma estrangeira", "Corvos eram animais impuros, e a viúva era da terra de Jezabel. Deus o sustentou por meios que ele não escolheria."],
      ["Pediu para morrer", "Um dia depois da vitória, quis morrer debaixo de um zimbro. Deus não deu sermão. Deu comida e sono, duas vezes."],
      ["Ele não estava só", "Achava que era o único fiel. Havia sete mil (1 Reis 19:18), e um deles, Obadias, escondia profetas dentro do palácio."],
    ],
    symbols: [
      ["Manto", "Lançado sobre Eliseu, era o chamado. Deixado ao subir, era a continuidade."],
      ["Voz mansa", "Deus pode estar no fogo do Carmelo e no silêncio do Horebe."],
      ["Cadeira vazia", "Na Páscoa, muitas famílias judias servem um copo e abrem a porta para Elias, à espera daquele que prepara o caminho."],
    ],
  },
  eliseu: {
    context: [
      "Israel vivia em guerra com a Síria. Grupos de profetas moravam juntos, muitos em pobreza. Uma dívida podia levar os filhos de uma viúva à escravidão (2 Reis 4:1).",
      "O livro mostra reis que procuram o profeta em segredo e um general inimigo que o respeita mais do que o próprio rei de Israel.",
    ],
    hidden: [
      ["Deixou doze juntas de bois", "Era de família rica. Queimou o arado e deu a carne ao povo (1 Reis 19:21). Não deixou caminho de volta."],
      ["Os rapazes e as ursas", "O episódio de Betel (2 Reis 2:23–24) é difícil. O termo pode indicar jovens, e o lugar era centro do culto ao bezerro. Era um desprezo ao profeta de Deus, e não só uma brincadeira."],
      ["Um milagre depois de morto", "Um homem reviveu ao tocar os seus ossos (2 Reis 13:21). Mas Eliseu tinha morrido de doença. Quem cura também adoece."],
    ],
    symbols: [
      ["Porção dobrada", "Era a parte do filho mais velho. Ele pediu para ser herdeiro, e não para ser maior."],
      ["Machado que flutua", "Deus se importou com uma ferramenta emprestada. O profeta que fala com reis ajuda quem perdeu um machado."],
      ["Rio Jordão para Naamã", "Água comum e sete mergulhos. O general precisava descer, e não só se lavar."],
    ],
  },
  isaias: {
    context: [
      "Ele falou a quatro reis, por cerca de quarenta anos ou mais, no auge da Assíria. Circulava no palácio e tinha linguagem culta. A tradição judaica diz que era da família real.",
      "Enquanto os reis procuravam aliança com o Egito ou com a Assíria, ele repetia que no descanso e na confiança estaria a força deles (Isaías 30:15).",
    ],
    hidden: [
      ["Chamado para não ser ouvido", "Depois do \"eis-me aqui\", Deus avisa que o povo não entenderia (Isaías 6:9–10). Aceitou uma missão sem promessa de sucesso."],
      ["A esposa também profetizava", "Ele a chama de profetisa (Isaías 8:3)."],
      ["A morte", "Uma tradição antiga diz que foi serrado ao meio no tempo de Manassés. Hebreus 11:37 pode lembrar isso."],
    ],
    symbols: [
      ["Brasa nos lábios", "O pregador foi purificado exatamente no instrumento com que serviria."],
      ["Renovo", "Um broto fraco em terra seca. Deus começa pequeno."],
      ["Selo de argila", "Em 2018, arqueólogas divulgaram um selo achado em Jerusalém com o nome Isaías e letras que podem formar a palavra profeta. A leitura é discutida."],
    ],
  },
  jeremias: {
    context: [
      "Era de Anatote, vila de sacerdotes. Começou jovem, no tempo de Josias, e viu cinco reis, três invasões e a destruição da cidade.",
      "Muitas famílias faziam bolos para a Rainha dos Céus, deusa ligada a Astarote. Depois da queda, o povo ainda disse que a vida era melhor quando a adorava (Jeremias 44:17–18).",
    ],
    hidden: [
      ["Proibido de casar", "Deus pediu que não tivesse esposa nem filhos (Jeremias 16:2). A solidão dele era parte da mensagem."],
      ["Os vizinhos quiseram matá-lo", "A própria gente de Anatote e a família armaram contra ele (Jeremias 11:21; 12:6)."],
      ["Comprou um terreno na guerra", "Com o inimigo cercando a cidade, pagou por um campo que já estava ocupado (32). Foi uma pregação com recibo."],
    ],
    symbols: [
      ["Vara de amendoeira", "É a primeira árvore a florescer. Em hebraico, o nome dela tem som parecido com vigiar: Deus vigia a Sua palavra."],
      ["Baruque", "O escrivão que reescreveu o rolo queimado. A palavra de Deus ganhou uma segunda cópia, maior."],
      ["Lágrimas", "Chamado de profeta que chora. Os soldados passam, e as lágrimas dele continuam sendo lidas."],
    ],
  },
  daniel: {
    context: [
      "Ele foi levado ainda jovem, por volta de 605 a.C. A política da Babilônia era reeducar: nova língua, nova literatura, nova comida e novo nome. Beltessazar pedia a proteção de um deus babilônico.",
      "Serviu a reis de dois impérios. Passou cerca de setenta anos em cargos públicos em uma cultura que não cria no que ele cria.",
    ],
    hidden: [
      ["Ele estudou tudo o que ensinaram", "Não recusou a escola nem o emprego. Escolheu com cuidado em que não cederia."],
      ["Talvez fosse eunuco", "Ele ficou sob o chefe dos eunucos, e Isaías 39:7 tinha anunciado isso para jovens da família real. O texto não afirma, mas é possível. Ele não fala de esposa nem de filhos."],
      ["Orava pela culpa do povo", "No capítulo 9, o homem mais íntegro do livro diz \"pecamos\", e não \"pecaram\"."],
    ],
    symbols: [
      ["Janela aberta", "Ele orava virado para uma cidade em ruínas. Era saudade e esperança."],
      ["Legumes e água", "Uma pequena recusa que formou o homem capaz da grande recusa."],
      ["Leões", "Figura do poder do rei na Babilônia. Nem o símbolo do império pôde tocá-lo."],
    ],
  },
  ester: {
    context: [
      "Xerxes, o Assuero da Bíblia, governava da Índia à Etiópia. O historiador grego Heródoto o descreve como impulsivo: mandou açoitar o mar quando uma tempestade destruiu a sua ponte.",
      "O harém não era concurso de beleza. Jovens eram levadas e, depois de uma noite com o rei, podiam nunca mais ser chamadas.",
    ],
    hidden: [
      ["Órfã e exilada", "Perdeu os pais e foi criada pelo primo Mordecai. Antes de ser rainha, já tinha perdido quase tudo."],
      ["Escondeu quem era", "Durante anos não disse que era judia (Ester 2:10). A coragem dela cresceu dentro da história, não estava pronta no começo."],
      ["Vasti disse não", "A rainha anterior se recusou a ser exibida. A dignidade dela abriu o espaço que Ester ocuparia."],
    ],
    symbols: [
      ["Nome escondido", "Hadassa quer dizer murta. Ester lembra a palavra hebraica para esconder. Em um livro em que Deus parece escondido, o nome combina."],
      ["Banquetes", "O livro tem cerca de dez. Começa em um que humilha uma mulher e termina em festa de libertação."],
      ["Noite sem sono", "Deus virou a história com a insônia de um rei (Ester 6:1)."],
    ],
  },
  neemias: {
    context: [
      "Ele servia Artaxerxes I, em Susã. O rei Xerxes, pai de Artaxerxes, tinha sido assassinado dentro do palácio. Nesse ambiente, o copeiro era quem mais de perto guardava a vida do rei.",
      "Anos antes, o mesmo Artaxerxes tinha mandado parar as obras em Jerusalém (Esdras 4:21). Neemias pediu que o rei mudasse a própria ordem.",
    ],
    hidden: [
      ["Governou sem salário", "Durante doze anos, não usou a verba de governador para não pesar sobre o povo (Neemias 5:14–18)."],
      ["Ele arrancou cabelos", "No capítulo 13, perde a paciência, contende e bate em alguns. A Bíblia mostra o zelo e os exageros de um líder cansado."],
      ["Orações curtas", "O livro está cheio delas: lembra-Te de mim. Ele orava enquanto trabalhava."],
    ],
    symbols: [
      ["Espada e colher de pedreiro", "Construir e proteger ao mesmo tempo (Neemias 4:17)."],
      ["Passeio à noite", "Examinou as ruínas em silêncio antes de falar. Quem quer restaurar precisa olhar o estrago."],
    ],
  },
  maria: {
    context: [
      "As moças casavam cedo, e o noivado já valia como casamento. Uma gravidez nesse período podia levar à acusação de adultério. José pensou em deixá-la em segredo para protegê-la.",
      "Nazaré era uma vila de poucas centenas de pessoas. Havia até um ditado: pode vir alguma coisa boa de Nazaré? Ali todos sabiam da vida de todos.",
    ],
    hidden: [
      ["A oferta dos pobres", "No Templo, ofereceram duas aves (Lucas 2:24), o que a Lei permitia a quem não podia comprar um cordeiro."],
      ["Ela não entendeu tudo", "Lucas repete que ela guardava as coisas no coração. Em Marcos 3, a família acha que Jesus está fora de si. A fé dela também teve caminho."],
      ["Cantou política", "No cântico, Deus derruba poderosos e enche os famintos. Não é só uma canção de ninar."],
      ["Última cena", "Ela aparece em oração com os discípulos, à espera do Espírito (Atos 1:14). Termina a história como parte da igreja."],
    ],
    symbols: [
      ["Espada na alma", "A palavra de Simeão (Lucas 2:35) se cumpre diante da cruz."],
      ["Nome Maria", "É o mesmo de Miriã, a irmã que vigiou o cesto de Moisés. As duas cuidaram de um libertador bebê."],
    ],
  },
  "joao-batista": {
    context: [
      "Fazia séculos que não surgia um profeta reconhecido. A comunidade de Qumran vivia perto do lugar em que João batizava e também citava a voz no deserto, de Isaías. Alguns imaginam que ele teve contato com ela, mas não há prova.",
      "Judeus se lavavam em rituais, e gentios que se convertiam eram batizados. João pede o batismo aos próprios filhos de Abraão, como se eles precisassem começar de novo.",
    ],
    hidden: [
      ["Deixou um cargo garantido", "Filho de sacerdote, poderia servir no Templo. Trocou as vestes de linho por pelo de camelo."],
      ["Ele teve dúvida", "Na prisão, perguntou se Jesus era mesmo aquele que havia de vir (Mateus 11:3). Jesus respondeu e, em seguida, o elogiou diante de todos."],
      ["Josefo também o cita", "O historiador judeu conta que muitos viram a derrota do exército de Herodes como castigo pela morte de João."],
    ],
    symbols: [
      ["Roupa de pelos e cinto de couro", "É a descrição de Elias (2 Reis 1:8). Quem via entendia."],
      ["Rio Jordão", "Foi por ali que Israel entrou na terra. João chama o povo de volta ao ponto de partida."],
      ["Gafanhotos e mel", "Comida do deserto, sem dono nem favor. Ninguém podia calar João pela mesa."],
    ],
  },
  jesus: {
    context: [
      "Ele nasceu sob Augusto e morreu sob Tibério. Cresceu a uma hora de caminhada de Séforis, cidade grega e romana que Herodes Antipas reconstruía. A palavra traduzida por carpinteiro também serve para quem trabalha com pedra e construção.",
      "Historiadores de fora da fé o mencionam. Tácito diz que Cristo foi executado por Pôncio Pilatos no tempo de Tibério. Josefo fala de Tiago, irmão de Jesus, chamado Cristo.",
      "A cruz era castigo de escravos e rebeldes, feita para humilhar em público. Para os judeus, quem era pendurado em madeira estava debaixo de maldição (Deuteronômio 21:23). Ninguém inventaria um Messias assim.",
    ],
    hidden: [
      ["Trinta anos em silêncio", "Quase toda a Sua vida foi em Nazaré, com trabalho, família e sinagoga. O Pai disse que se agradava Dele antes de qualquer milagre."],
      ["Ele teve cansaço, fome e lágrimas", "Dormiu em um barco na tempestade, sentou-se exausto em um poço e chorou diante de um túmulo."],
      ["Tocava em quem ninguém tocava", "Podia curar com a palavra, mas pôs a mão no leproso (Marcos 1:41). Ele devolveu o toque antes da saúde."],
      ["Conheceu o abandono", "Os amigos dormiram, um O vendeu e outro O negou. Na cruz, orou com as palavras do Salmo 22."],
    ],
    symbols: [
      ["Cordeiro", "Morreu na época da Páscoa, quando se lembrava o sangue nas portas do Egito."],
      ["Coroa de espinhos", "Os espinhos aparecem em Gênesis 3 como sinal da maldição da terra. Ele a levou na cabeça."],
      ["Peixe", "Em grego, as letras da palavra peixe formam: Jesus Cristo, Filho de Deus, Salvador. Foi um sinal dos primeiros cristãos."],
      ["Cruz", "Instrumento de terror do império que virou sinal de esperança. Poucos símbolos mudaram tanto de sentido."],
    ],
  },
  pedro: {
    context: [
      "Pescar no mar da Galileia era um negócio controlado por impostos e licenças. Pedro tinha sócios, barco e casa em Cafarnaum. Em 1986, uma seca revelou um barco do século I, com cerca de oito metros, como os que ele usava.",
      "Debaixo de uma igreja antiga em Cafarnaum, arqueólogos acharam uma casa simples do século I, venerada muito cedo pelos cristãos. Muitos pensam que era a dele.",
    ],
    hidden: [
      ["Ele era casado", "Jesus curou a sogra dele, e Paulo diz que a esposa o acompanhava nas viagens (1 Coríntios 9:5)."],
      ["O sotaque o denunciou", "No pátio, reconheceram que era galileu pelo modo de falar (Mateus 26:73)."],
      ["A visão se repetiu três vezes", "Para entrar na casa de um gentio, Deus repetiu a cena do lençol três vezes. O preconceito de um apóstolo também demora a sair."],
      ["A morte", "A tradição diz que foi crucificado em Roma, de cabeça para baixo, por não se achar digno de morrer como o seu Senhor."],
    ],
    symbols: [
      ["Duas fogueiras", "Ele negou junto a um braseiro e foi restaurado junto a outro (João 18:18; 21:9). São as duas únicas menções dessa palavra no Novo Testamento."],
      ["Três perguntas", "Uma para cada negação. Jesus curou a lembrança no mesmo número."],
      ["Galo", "Em muitas igrejas antigas há um galo no alto da torre. Lembra que até o líder caiu."],
    ],
  },
  "maria-madalena": {
    context: [
      "Magdala era uma cidade de pesca e de peixe salgado, rica para a região. Em 2009, acharam ali uma sinagoga do século I. Ela é chamada pelo nome da cidade, e não pelo de um marido, o que sugere independência.",
      "Em geral, o testemunho de mulheres tinha menos peso naquela sociedade. Se alguém quisesse inventar a ressurreição, não escolheria uma mulher como primeira testemunha.",
    ],
    hidden: [
      ["A Bíblia nunca diz que foi prostituta", "A confusão cresceu a partir de um sermão do papa Gregório, em 591, que juntou três mulheres em uma. O texto diz que ela foi liberta de sete demônios."],
      ["Ela sustentava o grupo", "Lucas 8:2–3 a coloca entre as que ajudavam Jesus com os seus bens."],
      ["Apóstola dos apóstolos", "É como escritores cristãos antigos a chamaram, porque foi enviada a dar a notícia aos discípulos."],
    ],
    symbols: [
      ["Jardineiro", "Ela confundiu Jesus com ele. Em um jardim, a humanidade perdeu a vida. Em outro, uma mulher ouve o próprio nome e a reencontra."],
      ["O nome dito", "Ela não O reconheceu pela aparência. Reconheceu quando Ele disse: Maria."],
    ],
  },
  joao: {
    context: [
      "Filho de Zebedeu, tinha empregados no barco da família (Marcos 1:20). Alguém da tradição de João era conhecido na casa do sumo sacerdote (João 18:15), e muitos entendem que era ele.",
      "Segundo a tradição, passou os últimos anos em Éfeso e foi o único dos doze a morrer de velhice. Patmos, onde recebeu o Apocalipse, é uma ilha pequena e rochosa.",
    ],
    hidden: [
      ["Filho do trovão", "Quis queimar uma aldeia samaritana (Lucas 9:54). Mais tarde, em Atos 8, foi orar para que samaritanos recebessem o Espírito."],
      ["Ambição em família", "A mãe dele pediu os melhores lugares no Reino (Mateus 20:20–21)."],
      ["Recebeu Maria como mãe", "Na cruz, Jesus confiou a mãe a ele. João ganhou uma pessoa para cuidar, e não um trono."],
    ],
    symbols: [
      ["Discípulo amado", "Ele não diz o próprio nome. Prefere se definir pelo amor que recebeu."],
      ["Águia", "Na arte cristã, representa o seu Evangelho, que começa do alto, na eternidade."],
      ["Filhinhos", "Conta Jerônimo que, muito velho, repetia só uma frase: filhinhos, amai-vos uns aos outros."],
    ],
  },
  estevao: {
    context: [
      "Ele fazia parte dos judeus de língua grega que moravam em Jerusalém. Havia sinagogas próprias para eles, e foi com uma delas que discutiu (Atos 6:9). Entre as regiões citadas está a Cilícia, terra de Saulo.",
      "Para os líderes, o Templo era o centro de tudo e também a fonte do seu poder. Estêvão lembra que Deus falou com Abraão na Mesopotâmia, com José no Egito e com Moisés no deserto. Deus nunca dependeu daquele prédio.",
    ],
    hidden: [
      ["Foi escolhido para servir mesas", "A tarefa era cuidar da comida das viúvas. O primeiro mártir era um diácono, e não um apóstolo."],
      ["O discurso mais longo de Atos", "Ele não se defende. Reconta a história de Israel e mostra um padrão: o povo rejeita aqueles que Deus envia."],
      ["A oração que Saulo ouviu", "Agostinho disse que, se Estêvão não tivesse orado, a Igreja não teria Paulo."],
    ],
    symbols: [
      ["Nome Estêvão", "Quer dizer coroa, a coroa do vencedor. É o primeiro a recebê-la."],
      ["Jesus em pé", "Em outros textos, Ele está sentado à direita de Deus. Aqui está de pé (Atos 7:56), como quem recebe alguém ou testemunha a seu favor."],
      ["Capas aos pés de Saulo", "Ele guardou a roupa de quem apedrejava. Anos depois, confessou isso em oração (Atos 22:20)."],
    ],
  },
  paulo: {
    context: [
      "Nasceu em Tarso, cidade de escola famosa, e era cidadão romano de nascença, um privilégio raro. Estudou em Jerusalém com Gamaliel, um dos mestres mais respeitados. Pensava como judeu, escrevia em grego e viajava como romano.",
      "Todo rabino aprendia um ofício, e o dele era fazer tendas, trabalho com couro ou com um tecido de pelo de cabra típico da sua região. As oficinas eram lugares de conversa, e muita gente o ouviu enquanto ele costurava.",
    ],
    hidden: [
      ["Os anos esquecidos", "Depois da conversão, foi para a Arábia e passou anos em Tarso, quase sem registro. Foram mais de dez anos entre o chamado e a primeira viagem."],
      ["Não impressionava", "Diziam que a presença dele era fraca e a palavra, desprezível (2 Coríntios 10:10)."],
      ["Ele carregava memórias", "Nunca esqueceu que perseguiu a Igreja. Chamava a si mesmo de o menor dos apóstolos."],
      ["Precisava de gente", "As cartas citam dezenas de amigos. No fim, sozinho na prisão, pede duas vezes a Timóteo que venha logo."],
    ],
    symbols: [
      ["Escamas", "Caíram dos olhos dele (Atos 9:18). Quem achava que via precisou ficar cego para enxergar."],
      ["Espada", "Na arte cristã, ele aparece com uma: lembra a sua morte e a Palavra de Deus."],
      ["Aguilhões", "Eram varas para guiar bois. Quem dava coices só se feria (Atos 26:14)."],
    ],
  },
};
