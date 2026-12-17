// Profetas e Reis (Mapa da Bíblia). Texto autoral do Pregue Melhor.
// Datas aproximadas (cronologia mais usada nas Bíblias de estudo); alguns
// reinados se sobrepõem porque pai e filho governaram juntos.

export type King = {
  name: string;
  date: string;
  // Como a própria Bíblia avalia o reinado, com a referência.
  judgment: string;
  // Frase para a vida, tirada da história do rei.
  wisdom?: string;
  passage: string;
  text: string;
  prophets?: string;
};

export type Kingdom = {
  id: string;
  title: string;
  span: string;
  intro: string;
  kings: King[];
};

export const KINGDOMS: Kingdom[] = [
  {
    id: "reino-unido",
    title: "Reino Unido",
    span: "c. 1050–930 a.C.",
    intro:
      "As doze tribos sob um só rei. Israel pediu um rei para ser como as outras nações, e Deus avisou, por Samuel, qual seria o preço.",
    kings: [
      {
        name: "Saul",
        date: "c. 1050–1010 a.C.",
        judgment: "Rejeitou a palavra do Senhor e foi rejeitado como rei (1 Samuel 15:26).",
        wisdom: "O medo de perder o lugar fez Saul perder o lugar. Quem vive da opinião do povo não consegue obedecer a Deus.",
        passage: "1 Samuel 9–31",
        text: "Alto, tímido e escolhido por Deus, começou com vitórias. Depois ofereceu o sacrifício que cabia a Samuel e poupou o que Deus mandou destruir. Preferiu a aprovação do povo à obediência, perseguiu Davi por ciúme e morreu em batalha no monte Gilboa.",
        prophets: "Samuel",
      },
      {
        name: "Davi",
        date: "c. 1010–970 a.C.",
        judgment: "Fez o que era reto, menos no caso de Urias (1 Reis 15:5).",
        wisdom: "Ele não foi lembrado por nunca cair, e sim por não fugir de Deus quando caiu.",
        passage: "1 Samuel 16 a 1 Reis 2",
        text: "Uniu as tribos, conquistou Jerusalém e levou a Arca para lá. Pecou gravemente com Bate-Seba e contra Urias, mas se arrependeu de verdade. Virou a medida com que todos os outros reis de Judá foram comparados.",
        prophets: "Samuel, Natã e Gade",
      },
      {
        name: "Salomão",
        date: "c. 970–930 a.C.",
        judgment: "O seu coração não foi inteiro para com o Senhor, seu Deus (1 Reis 11:4).",
        wisdom: "Saber o caminho não é o mesmo que andar nele. O coração se perde um pedaço de cada vez.",
        passage: "1 Reis 1–11; 2 Crônicas 1–9",
        text: "Construiu o Templo e ficou famoso pela sabedoria. No fim da vida, as muitas esposas desviaram o seu coração para outros deuses. O peso dos impostos e dos trabalhos forçados preparou a divisão do reino.",
        prophets: "Natã e Aías",
      },
    ],
  },
  {
    id: "juda",
    title: "Reino de Judá (Sul)",
    span: "c. 930–586 a.C.",
    intro:
      "Duas tribos, capital em Jerusalém e uma só família no trono, a de Davi. Teve reis fiéis e reformas sinceras, mas terminou levada para a Babilônia.",
    kings: [
      {
        name: "Roboão",
        date: "930–913 a.C.",
        judgment: "Fez o que era mau, porque não preparou o coração para buscar ao Senhor (2 Crônicas 12:14).",
        wisdom: "Ele perguntou a muita gente e só ouviu quem concordava com ele. Conselho que só agrada não é conselho.",
        passage: "1 Reis 12; 14",
        text: "Filho de Salomão. Desprezou o conselho dos mais velhos e prometeu tratar o povo com mais dureza. Dez tribos se separaram, e o reino se dividiu.",
        prophets: "Semaías",
      },
      {
        name: "Abias (Abião)",
        date: "913–910 a.C.",
        judgment: "Andou em todos os pecados que o pai tinha cometido (1 Reis 15:3).",
        wisdom: "Um dia de confiança em Deus venceu uma batalha, mas não mudou uma vida. Fé de emergência não é caminho.",
        passage: "1 Reis 15; 2 Crônicas 13",
        text: "Reinou três anos e seguiu os pecados do pai. Mesmo assim, em uma batalha contra Jeroboão, Judá confiou no Senhor e venceu.",
      },
      {
        name: "Asa",
        date: "910–869 a.C.",
        judgment: "Fez o que era reto aos olhos do Senhor (1 Reis 15:11).",
        wisdom: "Quem começou ouvindo profeta terminou prendendo profeta. O perigo da velhice na fé é achar que já não precisa de correção.",
        passage: "1 Reis 15; 2 Crônicas 14–16",
        text: "Retirou os ídolos e tirou até a própria avó da posição de rainha por causa da idolatria. No fim, confiou em um acordo com a Síria e, doente, não buscou o Senhor.",
        prophets: "Azarias e Hanani",
      },
      {
        name: "Josafá",
        date: "872–848 a.C.",
        judgment: "Fez o que era reto, mas os altares dos altos não foram tirados (1 Reis 22:43–44).",
        wisdom: "Um homem bom pode fazer uma aliança ruim. Com quem você anda hoje vai sentar à mesa dos seus filhos amanhã.",
        passage: "1 Reis 22; 2 Crônicas 17–20",
        text: "Enviou mestres para ensinar a Lei nas cidades. Cercado por um grande exército, colocou cantores à frente dos soldados, e Deus deu a vitória. O seu erro foi se aliar à casa de Acabe.",
        prophets: "Jeú, filho de Hanani, e Jaaziel",
      },
      {
        name: "Jeorão",
        date: "848–841 a.C.",
        judgment: "Andou no caminho dos reis de Israel, como a casa de Acabe (2 Reis 8:18).",
        wisdom: "Ele matou os irmãos para ficar com o trono e morreu sem que ninguém sentisse falta. Você pode ganhar o lugar e perder as pessoas.",
        passage: "2 Reis 8; 2 Crônicas 21",
        text: "Casado com Atalia, filha de Acabe, matou os próprios irmãos para se firmar no trono. A Bíblia diz que morreu sem deixar saudades.",
        prophets: "Uma carta de Elias",
      },
      {
        name: "Acazias",
        date: "841 a.C.",
        judgment: "Fez o que era mau, como a casa de Acabe (2 Reis 8:27).",
        wisdom: "Nem toda voz da família é voz de Deus. Honrar os pais não é repetir os erros deles.",
        passage: "2 Reis 8–9",
        text: "Reinou um ano, aconselhado pela mãe, Atalia. Foi morto por Jeú quando visitava o rei de Israel.",
      },
      {
        name: "Atalia",
        date: "841–835 a.C.",
        judgment: "É chamada de ímpia (2 Crônicas 24:7).",
        wisdom: "Uma mulher tentou apagar a promessa, e outra a escondeu no colo. Deus guarda o futuro em lugares que o poder não procura.",
        passage: "2 Reis 11; 2 Crônicas 22–23",
        text: "Única mulher a governar Judá. Mandou matar a família real para ficar com o trono. Um bebê, Joás, foi escondido no Templo por seis anos, e assim a linhagem de Davi foi preservada.",
      },
      {
        name: "Joás",
        date: "835–796 a.C.",
        judgment: "Fez o que era reto enquanto viveu o sacerdote Joiada (2 Crônicas 24:2).",
        wisdom: "A fé dele morava em outra pessoa. Quando o sacerdote morreu, a fé foi embora junto. Ninguém fica de pé para sempre na fé emprestada.",
        passage: "2 Reis 12; 2 Crônicas 24",
        text: "Coroado aos sete anos, reparou o Templo enquanto viveu o sacerdote Joiada. Depois da morte dele, voltou aos ídolos e mandou matar Zacarias, filho do homem que o salvou.",
        prophets: "Zacarias, filho de Joiada",
      },
      {
        name: "Amazias",
        date: "796–767 a.C.",
        judgment: "Fez o que era reto, mas não de coração inteiro (2 Crônicas 25:2).",
        wisdom: "Ele venceu o inimigo e levou os ídolos dele para casa. Às vezes ganhamos a briga e ficamos parecidos com quem vencemos.",
        passage: "2 Reis 14; 2 Crônicas 25",
        text: "Fez o que era certo, mas não de coração inteiro. Venceu Edom e trouxe para casa os deuses do povo que derrotou. O orgulho o levou a uma guerra perdida contra Israel.",
      },
      {
        name: "Uzias (Azarias)",
        date: "792–740 a.C.",
        judgment: "Fez o que era reto (2 Crônicas 26:4), mas o coração se exaltou (2 Crônicas 26:16).",
        wisdom: "Foi ajudado até ficar forte, e a força fez com que esquecesse a ajuda. A bênção que não vira gratidão vira orgulho.",
        passage: "2 Reis 15; 2 Crônicas 26",
        text: "Reinou cinquenta e dois anos, fortaleceu o exército e a agricultura. Já poderoso, entrou no Templo para queimar incenso, tarefa dos sacerdotes, e ficou leproso até a morte.",
        prophets: "Isaías (chamado no ano da sua morte), Amós e Oséias",
      },
      {
        name: "Jotão",
        date: "750–732 a.C.",
        judgment: "Fez o que era reto aos olhos do Senhor (2 Reis 15:34).",
        wisdom: "Ele viu o pai cair e não precisou cair para aprender. Sabedoria é aprender também com a ferida dos outros.",
        passage: "2 Reis 15; 2 Crônicas 27",
        text: "Seguiu o bom exemplo do pai sem repetir o seu erro. Construiu cidades e venceu os amonitas, mas o povo continuou se corrompendo.",
        prophets: "Isaías e Miquéias",
      },
      {
        name: "Acaz",
        date: "735–715 a.C.",
        judgment: "Não fez o que era reto aos olhos do Senhor (2 Reis 16:2).",
        wisdom: "Ele copiou o altar do vencedor e trancou a porta da casa de Deus. Na angústia, cuidado com o que você copia de quem parece mais forte.",
        passage: "2 Reis 16; Isaías 7",
        text: "Queimou o próprio filho em sacrifício, pediu socorro à Assíria em vez de confiar em Deus e fechou as portas do Templo. Foi a ele que Isaías deu o sinal do Emanuel.",
        prophets: "Isaías e Miquéias",
      },
      {
        name: "Ezequias",
        date: "715–686 a.C.",
        judgment: "Fez o que era reto, e não houve outro como ele entre os reis de Judá (2 Reis 18:3–5).",
        wisdom: "Filho de um pai que fechou o Templo, ele abriu as portas no primeiro mês. A sua história não precisa repetir a da sua casa.",
        passage: "2 Reis 18–20; 2 Crônicas 29–32; Isaías 36–39",
        text: "Reabriu o Templo e confiou em Deus como nenhum outro rei de Judá. Cercado pela Assíria, estendeu a carta de ameaça diante do Senhor, e Jerusalém foi livrada. Doente, orou e recebeu mais quinze anos de vida.",
        prophets: "Isaías e Miquéias",
      },
      {
        name: "Manassés",
        date: "697–642 a.C.",
        judgment: "Fez o que era mau (2 Reis 21:2), mas depois se humilhou muito, e Deus o ouviu (2 Crônicas 33:12–13).",
        wisdom: "O homem mais longe de Deus encontrou o caminho de volta no fundo da prisão. Não existe longe demais para quem se dobra.",
        passage: "2 Reis 21; 2 Crônicas 33",
        text: "O reinado mais longo e um dos piores: idolatria dentro do Templo, feitiçaria e muito sangue inocente. Levado preso, humilhou-se, foi ouvido por Deus e passou os últimos anos tentando consertar o que fez.",
      },
      {
        name: "Amom",
        date: "642–640 a.C.",
        judgment: "Fez o que era mau e não se humilhou como o pai (2 Crônicas 33:22–23).",
        wisdom: "Ele imitou o pecado do pai e não imitou o arrependimento. Os filhos copiam primeiro o que mais viram.",
        passage: "2 Reis 21; 2 Crônicas 33",
        text: "Imitou os pecados do pai, mas não o arrependimento. Foi morto pelos próprios servos depois de dois anos.",
      },
      {
        name: "Josias",
        date: "640–609 a.C.",
        judgment: "Fez o que era reto e se converteu ao Senhor de todo o coração (2 Reis 22:2; 23:25).",
        wisdom: "Ele podia ter guardado o livro de volta na poeira. Deixou que a Palavra o ferisse, e a ferida curou uma geração.",
        passage: "2 Reis 22–23; 2 Crônicas 34–35",
        text: "Rei aos oito anos, começou a buscar a Deus ainda jovem. Durante a reforma do Templo, acharam o livro da Lei, e ele rasgou as vestes ao ouvir a leitura. Fez a maior reforma da história de Judá. Morreu em batalha em Megido.",
        prophets: "Hulda, Jeremias e Sofonias",
      },
      {
        name: "Jeoacaz",
        date: "609 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 23:32).",
        wisdom: "Três meses no trono, e uma vida inteira longe de casa. O lugar alto não garante o dia de amanhã.",
        passage: "2 Reis 23",
        text: "Reinou só três meses. O Faraó Neco o tirou do trono e o levou para o Egito, onde morreu.",
        prophets: "Jeremias",
      },
      {
        name: "Jeoaquim",
        date: "609–598 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 23:37).",
        wisdom: "O pai rasgou a roupa ao ouvir a Palavra. O filho rasgou a Palavra. Quem corta o espelho continua com o mesmo rosto.",
        passage: "2 Reis 23–24; Jeremias 36",
        text: "Cortou e queimou no fogo o rolo com as palavras de Jeremias. No seu reinado começaram as deportações para a Babilônia, e Daniel foi levado.",
        prophets: "Jeremias e Habacuque",
      },
      {
        name: "Joaquim",
        date: "598–597 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 24:9).",
        wisdom: "Depois de trinta e sete anos preso, trocaram a roupa dele e lhe deram lugar à mesa. Deus ainda escreve linhas depois do que parecia o fim.",
        passage: "2 Reis 24–25",
        text: "Reinou três meses e se rendeu a Nabucodonosor. Foi levado com a elite do povo, entre eles Ezequiel. Trinta e sete anos depois, foi solto da prisão e comeu à mesa do rei.",
        prophets: "Jeremias",
      },
      {
        name: "Zedequias",
        date: "597–586 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 24:19).",
        wisdom: "Ele perguntava a verdade em segredo e tinha medo de vivê-la em público. Saber o que Deus quer e não fazer também é uma escolha.",
        passage: "2 Reis 24–25; Jeremias 37–39",
        text: "O último rei. Consultava Jeremias em segredo, mas tinha medo de obedecer. Revoltou-se contra a Babilônia, e Jerusalém e o Templo foram destruídos.",
        prophets: "Jeremias e Ezequiel",
      },
    ],
  },
  {
    id: "israel",
    title: "Reino de Israel (Norte)",
    span: "c. 930–722 a.C.",
    intro:
      "Dez tribos, capital em Samaria e várias famílias no trono, muitas vezes por golpe. Nenhum dos dezenove reis deixou os bezerros de ouro. Terminou conquistado pela Assíria.",
    kings: [
      {
        name: "Jeroboão I",
        date: "930–909 a.C.",
        judgment: "Fez pior do que todos os que vieram antes dele (1 Reis 14:9).",
        wisdom: "O medo de perder o que Deus lhe deu fez com que ele criasse um deus que coubesse na mão.",
        passage: "1 Reis 11–14",
        text: "Recebeu dez tribos por palavra de Deus, mas teve medo de perder o povo para Jerusalém. Fez dois bezerros de ouro, em Betel e em Dã. O seu pecado virou a marca de todos os reis do norte.",
        prophets: "Aías",
      },
      {
        name: "Nadabe",
        date: "909–908 a.C.",
        judgment: "Fez o que era mau e andou no caminho do pai (1 Reis 15:26).",
        passage: "1 Reis 15",
        text: "Filho de Jeroboão, seguiu o mesmo caminho e foi morto por Baasa.",
      },
      {
        name: "Baasa",
        date: "908–886 a.C.",
        judgment: "Fez o que era mau e andou no caminho de Jeroboão (1 Reis 15:34).",
        wisdom: "Ele foi levantado para acabar com um mal e acabou repetindo o mesmo mal. Derrubar alguém não te torna diferente dele.",
        passage: "1 Reis 15–16",
        text: "Tomou o trono, eliminou a família de Jeroboão e repetiu os seus pecados.",
        prophets: "Jeú, filho de Hanani",
      },
      {
        name: "Elá",
        date: "886–885 a.C.",
        judgment: "Pecou e fez Israel pecar (1 Reis 16:13).",
        passage: "1 Reis 16",
        text: "Foi assassinado por um dos seus comandantes enquanto estava bêbado.",
      },
      {
        name: "Zinri",
        date: "885 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (1 Reis 16:19).",
        wisdom: "Ele queimou o palácio para não entregá-lo e morreu dentro. O orgulho prefere perder tudo a admitir que perdeu.",
        passage: "1 Reis 16",
        text: "Reinou sete dias, o menor reinado da Bíblia. Cercado, incendiou o palácio e morreu dentro dele.",
      },
      {
        name: "Onri",
        date: "885–874 a.C.",
        judgment: "Fez pior do que todos os que vieram antes dele (1 Reis 16:25).",
        wisdom: "Ele construiu uma cidade famosa, e a Bíblia lhe deu poucas linhas. Deus não mede a vida pelo tamanho do que ficou de pé.",
        passage: "1 Reis 16",
        text: "Fundou Samaria, a nova capital, e foi forte na política. A Bíblia lhe dá poucos versículos e diz que fez pior do que todos os anteriores.",
      },
      {
        name: "Acabe",
        date: "874–853 a.C.",
        judgment: "Fez o que era mau, mais do que todos os que vieram antes dele (1 Reis 16:30).",
        wisdom: "Ele tinha um palácio e ficou de cama por causa de uma vinha. Mas, no dia em que se humilhou, Deus viu. Cobiça nunca se farta, e arrependimento nunca é ignorado.",
        passage: "1 Reis 16–22",
        text: "Casou-se com Jezabel e tornou oficial o culto a Baal. Enfrentou Elias no Carmelo e deixou que matassem Nabote por causa de uma vinha. Morreu em batalha, como Micaías tinha avisado.",
        prophets: "Elias e Micaías",
      },
      {
        name: "Acazias",
        date: "853–852 a.C.",
        judgment: "Fez o que era mau e serviu a Baal (1 Reis 22:53–54).",
        wisdom: "Na dor, ele mandou perguntar longe o que podia ter perguntado a Deus ali mesmo. Veja quem você procura primeiro quando cai.",
        passage: "1 Reis 22; 2 Reis 1",
        text: "Ferido em uma queda, mandou consultar um deus dos filisteus. Elias perguntou se não havia Deus em Israel, e ele não se recuperou.",
        prophets: "Elias",
      },
      {
        name: "Jorão",
        date: "852–841 a.C.",
        judgment: "Fez o que era mau, mas não como o pai e a mãe (2 Reis 3:2).",
        wisdom: "Debaixo da roupa de rei, ele vestia pano de saco, e só viram quando ele se rasgou. Há muita gente sofrendo por baixo de uma roupa bonita.",
        passage: "2 Reis 3; 6–9",
        text: "Retirou a coluna de Baal, mas manteve os bezerros. Viu de perto muitos milagres de Eliseu. Foi morto por Jeú.",
        prophets: "Eliseu",
      },
      {
        name: "Jeú",
        date: "841–814 a.C.",
        judgment: "Fez bem o que Deus mandou contra a casa de Acabe, mas não andou na Lei de todo o coração (2 Reis 10:30–31).",
        wisdom: "Ele teve zelo para derrubar o ídolo dos outros e não mexeu no próprio. É mais fácil limpar a casa do vizinho.",
        passage: "2 Reis 9–10",
        text: "Ungido para acabar com a casa de Acabe, destruiu o culto a Baal com zelo e violência. Mas não abandonou os bezerros de ouro.",
        prophets: "Eliseu",
      },
      {
        name: "Jeoacaz",
        date: "814–798 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 13:2).",
        wisdom: "Deus o ouviu na aflição, e, quando a aflição passou, tudo voltou a ser como antes. Alívio não é a mesma coisa que mudança.",
        passage: "2 Reis 13",
        text: "Oprimido pela Síria, suplicou a Deus e foi ouvido, mas o povo não largou os velhos pecados.",
        prophets: "Eliseu",
      },
      {
        name: "Jeoás",
        date: "798–782 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 13:11).",
        wisdom: "Ele bateu as flechas três vezes e parou. Quantas vitórias ficam pela metade porque paramos cedo demais?",
        passage: "2 Reis 13–14",
        text: "Visitou Eliseu no leito de morte e bateu as flechas no chão só três vezes. O profeta disse que, se tivesse insistido, a vitória seria completa.",
        prophets: "Eliseu",
      },
      {
        name: "Jeroboão II",
        date: "793–753 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 14:24).",
        wisdom: "Nunca houve tanto dinheiro no reino, nem tanto pobre esmagado. Prosperidade que pisa em alguém não é bênção.",
        passage: "2 Reis 14; Amós 7",
        text: "Recuperou territórios e trouxe riqueza. Por trás da prosperidade, os pobres eram explorados, e foi isso que Amós denunciou.",
        prophets: "Jonas, Amós e Oséias",
      },
      {
        name: "Zacarias",
        date: "753 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 15:9).",
        wisdom: "A promessa durou quatro gerações, e a quarta não plantou nada para a quinta. Não viva só da bênção que Deus deu aos seus pais.",
        passage: "2 Reis 15",
        text: "Último da família de Jeú. Reinou seis meses e foi morto em público.",
        prophets: "Oséias",
      },
      {
        name: "Salum",
        date: "752 a.C.",
        judgment: "A Bíblia não registra uma avaliação do seu mês de reinado (2 Reis 15:13–15).",
        passage: "2 Reis 15",
        text: "Assassino de Zacarias, durou um mês no trono e também foi assassinado.",
        prophets: "Oséias",
      },
      {
        name: "Menaém",
        date: "752–742 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 15:18).",
        wisdom: "Ele comprou a própria segurança com dinheiro que tirou dos outros. A paz comprada precisa ser paga de novo todo ano.",
        passage: "2 Reis 15",
        text: "Conhecido pela crueldade. Pagou um alto tributo à Assíria, cobrado dos ricos do país, para se manter no poder.",
        prophets: "Oséias",
      },
      {
        name: "Pecaías",
        date: "742–740 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 15:24).",
        passage: "2 Reis 15",
        text: "Filho de Menaém, foi morto por Peca, um dos seus oficiais.",
        prophets: "Oséias",
      },
      {
        name: "Peca",
        date: "752–732 a.C.",
        judgment: "Fez o que era mau aos olhos do Senhor (2 Reis 15:28).",
        wisdom: "Ele se juntou a um inimigo para atacar o irmão e acabou perdendo a própria terra. Briga de família sempre abre a porta para um de fora.",
        passage: "2 Reis 15–16",
        text: "Atacou Judá com a ajuda da Síria. No seu tempo, a Assíria tomou o norte do país e levou os primeiros cativos.",
        prophets: "Oséias e Isaías",
      },
      {
        name: "Oséias",
        date: "732–722 a.C.",
        judgment: "Fez o que era mau, mas não como os reis antes dele (2 Reis 17:2).",
        wisdom: "Ele foi menos mau do que os outros, e foi com ele que tudo caiu. Muitas vezes a conta chega na mão de quem só continuou o que já estava errado.",
        passage: "2 Reis 17",
        text: "O último rei do norte. Parou de pagar tributo e buscou apoio no Egito. A Assíria cercou Samaria por três anos e levou o povo para o exílio.",
        prophets: "Oséias (o profeta)",
      },
    ],
  },
];

export type ProphetGroup = { id: string; title: string; prophets: Prophet[] };

export type Prophet = {
  name: string;
  date: string;
  audience: string;
  message: string;
  // Livro com estudo no Mapa dos Livros, ou personagem com página própria.
  link?: { href: string; label: string };
};

const book = (slug: string, name: string) => ({
  href: `/mapa-biblia/livros/${slug}`,
  label: `Estudar o livro de ${name}`,
});
const character = (id: string, name: string) => ({
  href: `/mapa-biblia/personagens/${id}`,
  label: `Conhecer a história de ${name}`,
});

export const PROPHET_GROUPS: ProphetGroup[] = [
  {
    id: "sem-livro",
    title: "Profetas que falaram aos reis",
    prophets: [
      {
        name: "Samuel",
        date: "c. 1100–1015 a.C.",
        audience: "Todo o Israel",
        message: "Obedecer é melhor do que sacrificar. Ungiu Saul e Davi.",
        link: character("samuel", "Samuel"),
      },
      {
        name: "Natã",
        date: "c. 1000–970 a.C.",
        audience: "Davi",
        message: "Anunciou o trono eterno e teve coragem de dizer ao rei: tu és este homem.",
      },
      {
        name: "Elias",
        date: "c. 870–850 a.C.",
        audience: "Israel, sob Acabe",
        message: "Até quando vocês vão ficar entre dois pensamentos? Só o Senhor é Deus.",
        link: character("elias", "Elias"),
      },
      {
        name: "Eliseu",
        date: "c. 850–798 a.C.",
        audience: "Israel",
        message: "Deus cuida dos pequenos e governa sobre os exércitos.",
        link: character("eliseu", "Eliseu"),
      },
      {
        name: "Hulda",
        date: "c. 622 a.C.",
        audience: "Judá, sob Josias",
        message: "Confirmou o juízo escrito na Lei e a paz para o rei que se humilhou.",
      },
    ],
  },
  {
    id: "israel-assiria",
    title: "Antes da queda de Israel",
    prophets: [
      {
        name: "Jonas",
        date: "c. 760 a.C.",
        audience: "Nínive, na Assíria",
        message: "A misericórdia de Deus alcança até os inimigos que se arrependem.",
        link: book("jonas", "Jonas"),
      },
      {
        name: "Amós",
        date: "c. 760–750 a.C.",
        audience: "Israel",
        message: "Deus não aceita culto de quem pisa no pobre.",
        link: book("amos", "Amós"),
      },
      {
        name: "Oséias",
        date: "c. 755–715 a.C.",
        audience: "Israel",
        message: "O povo foi infiel, mas Deus continua chamando de volta.",
        link: book("oseias", "Oséias"),
      },
    ],
  },
  {
    id: "juda-antes",
    title: "Antes da queda de Judá",
    prophets: [
      {
        name: "Isaías",
        date: "c. 740–680 a.C.",
        audience: "Judá",
        message: "Confiem no Santo de Israel. Um Servo levará as nossas dores.",
        link: book("isaias", "Isaías"),
      },
      {
        name: "Miquéias",
        date: "c. 735–700 a.C.",
        audience: "Judá e Israel",
        message: "Praticar a justiça, amar a misericórdia e andar humildemente com Deus.",
        link: book("miqueias", "Miquéias"),
      },
      {
        name: "Naum",
        date: "c. 660–620 a.C.",
        audience: "Judá, sobre Nínive",
        message: "A crueldade da Assíria tem fim; o Senhor é fortaleza.",
        link: book("naum", "Naum"),
      },
      {
        name: "Sofonias",
        date: "c. 640–620 a.C.",
        audience: "Judá",
        message: "O Dia do Senhor se aproxima. Busquem a Deus com humildade.",
        link: book("sofonias", "Sofonias"),
      },
      {
        name: "Jeremias",
        date: "c. 627–580 a.C.",
        audience: "Judá",
        message: "Arrependam-se. Deus fará uma nova aliança, escrita no coração.",
        link: book("jeremias", "Jeremias"),
      },
      {
        name: "Habacuque",
        date: "c. 610–605 a.C.",
        audience: "Judá",
        message: "Mesmo sem entender, o justo vive pela fé.",
        link: book("habacuque", "Habacuque"),
      },
    ],
  },
  {
    id: "exilio",
    title: "No exílio",
    prophets: [
      {
        name: "Daniel",
        date: "c. 605–530 a.C.",
        audience: "Os reis da Babilônia e da Pérsia",
        message: "Os impérios passam; o reino de Deus permanece.",
        link: book("daniel", "Daniel"),
      },
      {
        name: "Ezequiel",
        date: "c. 593–571 a.C.",
        audience: "Os exilados na Babilônia",
        message: "Deus dará um coração novo e vida aos ossos secos.",
        link: book("ezequiel", "Ezequiel"),
      },
    ],
  },
  {
    id: "retorno",
    title: "Depois do retorno",
    prophets: [
      {
        name: "Ageu",
        date: "520 a.C.",
        audience: "Os que voltaram a Jerusalém",
        message: "Considerem os seus caminhos e reconstruam a casa de Deus.",
        link: book("ageu", "Ageu"),
      },
      {
        name: "Zacarias",
        date: "c. 520–480 a.C.",
        audience: "Os que voltaram a Jerusalém",
        message: "Não por força, mas pelo Espírito. O Rei humilde está chegando.",
        link: book("zacarias", "Zacarias"),
      },
      {
        name: "Malaquias",
        date: "c. 450–430 a.C.",
        audience: "Judá, já acomodado",
        message: "Honrem a Deus de verdade. Um mensageiro preparará o caminho.",
        link: book("malaquias", "Malaquias"),
      },
    ],
  },
  {
    id: "data-incerta",
    title: "Data incerta",
    prophets: [
      {
        name: "Joel",
        date: "c. 835 a.C. ou depois do exílio",
        audience: "Judá",
        message: "Rasguem o coração. Deus derramará o Seu Espírito.",
        link: book("joel", "Joel"),
      },
      {
        name: "Obadias",
        date: "Provavelmente c. 586 a.C.",
        audience: "Edom",
        message: "O orgulho engana, e quem se alegra com a queda do irmão será julgado.",
        link: book("obadias", "Obadias"),
      },
    ],
  },
];
