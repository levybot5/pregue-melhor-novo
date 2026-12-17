import type { Teaching } from "./types";

// Estudo de cada rei, pela chave `id` de kings-data.ts: a frase do cartão
// e o ensinamento, no mesmo formato de teachings-at.ts.
export type KingStudy = { summary: string; teaching: Teaching };

export const KING_STUDIES: Record<string, KingStudy> = {
  saul: {
    summary: "Começou escondido e terminou com medo de perder o lugar.",
    teaching: ["Escondido entre a bagagem", "1 Samuel 10:20–24; 15:24–26", "No dia de ser apresentado como rei, Saul sumiu. Acharam-no escondido no meio da bagagem. Anos depois, desobedeceu a Deus e confessou o motivo: teve medo do povo e deu ouvidos à voz dele.", "Parecia humildade, mas era medo do olhar dos outros. O medo que o escondeu no começo foi o mesmo que o derrubou no fim, só que agora usava coroa. A coroa muda o que está sobre a cabeça. Não muda o que está dentro dela.", "O medo de perder o lugar fez Saul perder o lugar. Quem vive da opinião do povo não consegue obedecer a Deus."],
  },
  davi: {
    summary: "O rei que tirou o manto para adorar a Deus.",
    teaching: ["O rei sem o manto", "2 Samuel 6:12–22", "A Arca de Deus entrava em Jerusalém, e Davi dançava com toda a força, vestido com uma roupa simples de linho. A esposa, Mical, viu da janela e o desprezou. Ele respondeu que tinha feito aquilo diante do Senhor e que se faria ainda menor.", "Há dois lugares na cena: a janela e a rua. Da janela, Mical via um rei perdendo a pose. Na rua, Davi via Deus chegando. O manto mostra quem manda. Sem ele, o rei era só mais um adorador. Para Davi, isso não era descer. Era estar no lugar certo.", "Quem sabe que está diante de Deus não precisa proteger a própria imagem. Desça da janela."],
  },
  salomao: {
    summary: "Construiu o Templo e, depois, altares para outros deuses.",
    teaching: ["As mesmas mãos, outras pedras", "1 Reis 6:37–38; 11:4–8", "Salomão levou sete anos para construir a casa de Deus em Jerusalém. Na velhice, para agradar às esposas, construiu altares a outros deuses no monte em frente à cidade.", "De um monte se via o outro. O homem que ergueu o Templo passou a ter, diante dele, a prova do seu coração dividido. Ninguém derrubou a casa de Deus. Só foram aparecendo outras casas ao lado dela. É assim que a fé costuma se perder: não por demolição, mas por vizinhança.", "Saber o caminho não é o mesmo que andar nele. O coração se perde um pedaço de cada vez."],
  },
  roboao: {
    summary: "Não ouviu o povo cansado e perdeu dez tribos.",
    teaching: ["O conselho que ele queria ouvir", "1 Reis 12:3–16", "O povo pediu que Roboão aliviasse a carga de trabalho. Os conselheiros mais velhos disseram que, se ele servisse ao povo, seria servido para sempre. Os amigos da mesma idade disseram que ele mostrasse força. Ele falou com dureza, e o reino se dividiu.", "Os velhos lhe deram uma chave: quem serve ganha pessoas. Os amigos lhe deram um chicote. Ele confundiu autoridade com voz grossa. Em um dia, por causa de uma resposta, perdeu o que o pai e o avô levaram a vida para unir.", "Ele perguntou a muita gente e só ouviu quem concordava com ele. Conselho que só agrada não é conselho."],
  },
  abias: {
    summary: "Cercado pela frente e por trás, clamou a Deus e venceu.",
    teaching: ["Cercado por todos os lados", "2 Crônicas 13:13–18; 1 Reis 15:3", "Na batalha contra Jeroboão, os homens de Judá olharam para trás e viram que o inimigo estava na frente e nas costas. Clamaram ao Senhor, os sacerdotes tocaram as trombetas, e Deus lhes deu a vitória.", "Quando não havia saída dos lados, eles olharam para cima. O cerco fez em um minuto o que o conforto não tinha feito em anos. O triste é que a Bíblia diz que Abias continuou nos pecados do pai. O grito foi de verdade, mas não virou vida.", "Um dia de confiança em Deus venceu uma batalha, mas não mudou uma vida. Fé de emergência não é caminho."],
  },
  asa: {
    summary: "Confiou em Deus na juventude e em si mesmo na velhice.",
    teaching: ["O homem que parou de pedir", "2 Crônicas 14:11; 16:7–12", "Jovem, Asa enfrentou um exército enorme e orou dizendo que se apoiava em Deus. Velho, comprou a ajuda de outro rei com a prata do Templo. Um profeta o corrigiu, e Asa o prendeu. Ficou doente dos pés e, mesmo assim, não buscou ao Senhor.", "O homem que antes andava com Deus adoeceu justamente dos pés. A doença não é tratada ali como castigo explicado, mas a figura fala: ele tinha parado de caminhar por dentro. A experiência, que devia deixá-lo mais dependente, fez com que se achasse suficiente.", "Quem começou ouvindo profeta terminou prendendo profeta. O perigo da velhice na fé é achar que já não precisa de correção."],
  },
  josafa: {
    summary: "Um rei bom que quase morreu por uma aliança ruim.",
    teaching: ["Vestido de alvo", "2 Crônicas 18:1–3, 28–32", "Josafá aceitou ir à guerra com Acabe. Espertamente, Acabe se disfarçou e deixou que só Josafá usasse a roupa de rei. Os inimigos correram atrás dele, pensando que era Acabe. Ele gritou, e Deus o livrou.", "A roupa real virou alvo. Acabe se escondeu e deixou o amigo na frente das flechas. É o que acontece em muitas alianças: um decide, e o outro aparece na hora da conta. E repare na graça: Josafá estava no lugar errado, com a pessoa errada, e Deus ainda ouviu o grito dele.", "Um homem bom pode fazer uma aliança ruim. Com quem você anda hoje vai sentar à mesa dos seus filhos amanhã."],
  },
  jeorao: {
    summary: "Matou os irmãos pelo trono e morreu sem deixar saudade.",
    teaching: ["O trono e as cadeiras vazias", "2 Crônicas 21:1–4, 18–20", "O pai deixou presentes e cidades para todos os filhos, e o trono para Jeorão. Quando se firmou no poder, ele matou os seis irmãos. Reinou oito anos, adoeceu e morreu. A Bíblia diz que se foi sem deixar de si saudades.", "Ninguém disputava o trono com ele. O perigo só existia dentro do seu medo. Ele esvaziou a mesa para ter certeza de que a cabeceira seria sua e acabou sozinho nela. O poder que nasce do medo enxerga inimigo até no rosto do irmão.", "Você pode ganhar o lugar e perder as pessoas. No fim, é a saudade que mostra quem você foi."],
  },
  "acazias-de-juda": {
    summary: "Um ano de reinado guiado pelos conselhos errados.",
    teaching: ["Os conselheiros da casa", "2 Crônicas 22:1–9", "Acazias reinou um ano. A mãe, Atalia, era quem o aconselhava a fazer o mal. Depois da morte do pai, seguiu também os conselhos da família de Acabe. Foi visitar o rei de Israel e morreu junto com ele.", "Ele nunca aparece decidindo. Aparece sendo levado. Era rei, mas não governava nem a própria vida. O perigo, para ele, não veio de um inimigo no portão. Veio de vozes conhecidas, em que é mais difícil desconfiar.", "Nem toda voz da família é voz de Deus. Honrar os pais não é repetir os erros deles."],
  },
  atalia: {
    summary: "A rainha que tentou apagar a família de Davi.",
    teaching: ["A promessa escondida em um quarto", "2 Reis 11:1–12", "Quando o filho morreu, Atalia mandou matar toda a família real para ficar com o trono. Jeoseba, tia do bebê Joás, o tirou dali às escondidas. Ele ficou guardado no Templo por seis anos.", "Deus tinha prometido a Davi uma família no trono. Naquele dia, toda a promessa cabia no colo de uma mulher e podia chorar a qualquer momento. Atalia tinha os soldados. Jeoseba tinha um bebê e um quarto. Seis anos de silêncio pareciam derrota, e eram cuidado.", "Uma mulher tentou apagar a promessa, e outra a escondeu no colo. Deus guarda o futuro em lugares que o poder não procura."],
  },
  joas: {
    summary: "Fez o certo enquanto viveu o homem que o guiava.",
    teaching: ["A fé que era do outro", "2 Crônicas 24:2, 15–22", "Joás fez o que era reto enquanto viveu o sacerdote Joiada, que o tinha criado. Quando Joiada morreu, o rei ouviu outros conselheiros e voltou aos ídolos. Mandou matar Zacarias, o filho do homem que salvou a sua vida.", "Ele era como a planta amarrada a uma estaca. Enquanto a estaca estava ali, parecia firme. Quando a tiraram, viu-se que não havia raiz. Ele consertou as paredes do Templo, mas ninguém percebeu a rachadura dentro dele.", "A fé dele morava em outra pessoa e foi embora junto com ela. Ninguém fica de pé para sempre na fé emprestada."],
  },
  amazias: {
    summary: "Venceu a guerra e se curvou aos deuses do vencido.",
    teaching: ["Os deuses do derrotado", "2 Crônicas 25:14–16", "Amazias venceu os edomitas e trouxe os deuses deles para casa. Curvou-se diante deles e lhes queimou incenso. Um profeta perguntou por que ele buscava deuses que não livraram nem o próprio povo. O rei mandou que ele se calasse.", "A pergunta era tão simples que não tinha resposta, e por isso irritou tanto. Ele ganhou por fora e perdeu por dentro. Venceu o inimigo no campo e deixou que o inimigo entrasse pela porta de casa, dentro da mala da vitória.", "Às vezes ganhamos a briga e ficamos parecidos com quem vencemos. Veja o que você trouxe da guerra."],
  },
  uzias: {
    summary: "Foi ajudado por Deus até ficar forte. Depois, se exaltou.",
    teaching: ["A marca na testa", "2 Crônicas 26:15–21", "A Bíblia diz que Uzias foi maravilhosamente ajudado até que se tornou forte. Então o seu coração se exaltou. Entrou no Templo para queimar incenso, o que só os sacerdotes podiam fazer. A lepra apareceu na sua testa, e ele viveu isolado até morrer.", "O perigo dele morava na palavra \"até\". Enquanto precisava, lembrava de quem o ajudava. O orgulho, que ninguém via, apareceu na testa, no lugar em que todos veem. Ele quis entrar onde não devia e acabou sem poder entrar em lugar nenhum.", "A bênção que não vira gratidão vira orgulho. O dia em que você se sente forte é o dia de orar mais."],
  },
  jotao: {
    summary: "Aprendeu com o acerto e com o erro do pai.",
    teaching: ["A porta que ele não atravessou", "2 Crônicas 27:1–6", "Jotão fez o que era reto, como o pai, Uzias, mas não entrou no Templo como ele tinha feito. Construiu a porta alta da casa do Senhor. A Bíblia diz que ele se fortaleceu porque dirigiu os seus caminhos diante de Deus.", "Ele ficou com o que o pai tinha de bom e deixou o que tinha de ruim. Não jogou fora a herança inteira por causa da mancha. E há algo bonito aqui: justamente na casa em que o pai errou, o filho construiu uma porta. Onde houve vergonha, ele deixou uma entrada.", "Ele viu o pai cair e não precisou cair para aprender. Sabedoria é aprender também com a ferida dos outros."],
  },
  acaz: {
    summary: "Copiou o altar do vencedor e fechou a casa de Deus.",
    teaching: ["O altar copiado", "2 Reis 16:10–14; 2 Crônicas 28:22–24", "Com medo dos inimigos, Acaz foi a Damasco encontrar o rei da Assíria. Viu ali um altar, gostou e mandou o desenho para Jerusalém. O altar novo ocupou o centro, e o de Deus foi posto de lado. Depois, ele fechou as portas do Templo.", "Primeiro, o altar de Deus só mudou de lugar. Não foi quebrado, foi para o canto. Depois, a porta se fechou. O que vai para o canto hoje costuma ser trancado amanhã. E ele copiou a fé de quem parecia forte sem perguntar para onde aquela força o levaria.", "Na angústia, cuidado com o que você copia de quem parece mais forte. Veja se Deus não foi parar no canto."],
  },
  ezequias: {
    summary: "Abriu no primeiro mês as portas que o pai tinha fechado.",
    teaching: ["As portas abertas no primeiro mês", "2 Crônicas 29:1–11, 16–17", "Ezequias era filho de Acaz, que tinha fechado o Templo. No primeiro mês do primeiro ano do seu reinado, abriu as portas da casa do Senhor e as consertou. Os sacerdotes tiraram de lá toda a sujeira, e levou dezesseis dias.", "Abrir a porta foi coisa de um dia. Limpar por dentro levou mais de duas semanas. A luz entrou e mostrou o pó de anos. É assim com o coração: a decisão é rápida, e a limpeza tem o seu tempo. Ele não ficou falando mal do pai. Pegou a chave.", "A sua história não precisa repetir a da sua casa. Alguém precisa ser o primeiro a abrir a porta."],
  },
  manasses: {
    summary: "O pior dos reis, que voltou para Deus na prisão.",
    teaching: ["O homem que carregou os ídolos para fora", "2 Crônicas 33:10–17", "Manassés encheu Jerusalém de ídolos. Preso em outro país, humilhou-se, e Deus o trouxe de volta. Então ele mesmo tirou do Templo os deuses estranhos, jogou tudo fora da cidade e consertou o altar do Senhor.", "As mãos que colocaram os ídolos foram as que os tiraram. Cada pedra que ele carregava lembrava o que tinha feito, e cada pedra fora era um passo. Nem tudo se consertou: o povo continuou com velhos costumes. O perdão foi completo, mas o estrago tinha ficado espalhado.", "O perdão de Deus chega em um momento. Tirar os ídolos da casa leva tempo, e é assim que se agradece."],
  },
  amom: {
    summary: "Imitou o pecado do pai, e não o arrependimento.",
    teaching: ["A metade que ele copiou", "2 Crônicas 33:21–24", "Amom era filho de Manassés. Sacrificou aos ídolos que o pai tinha feito, mas não se humilhou como o pai se humilhou. Multiplicou a culpa e foi morto pelos próprios servos depois de dois anos.", "Ele tinha em casa as duas histórias: a queda e a volta. Escolheu a primeira. Manassés mudou no fim da vida, e o filho tinha crescido vendo os outros anos. O que os pais fazem por muito tempo fala mais alto do que aquilo que mudam no final.", "Os filhos copiam primeiro o que mais viram. Se você precisa mudar, mude enquanto eles ainda estão olhando."],
  },
  josias: {
    summary: "Obedeceu a Deus mesmo sabendo que o castigo viria.",
    teaching: ["Fazer o certo sem garantia", "2 Reis 22:16–20; 23:1–3", "Depois de ouvir o livro da Lei, Josias mandou consultar a Deus. A resposta foi dura: o castigo sobre Jerusalém viria, mas não nos dias dele. Mesmo assim, ele reuniu o povo, do menor ao maior, leu a Palavra e renovou a aliança.", "Ele podia ter dito: se não vai adiantar, para que tentar? Ou então: se não é no meu tempo, o problema não é meu. Fez o contrário. Plantou uma árvore em um jardim que sabia que seria invadido. Não obedeceu para ganhar algo. Obedeceu porque era Deus quem falava.", "Faça o certo mesmo quando não der para salvar tudo. Obediência não é negócio, é amor."],
  },
  "jeoacaz-de-juda": {
    summary: "Escolhido pelo povo, reinou só três meses.",
    teaching: ["Três meses de coroa", "2 Reis 23:30–34; Jeremias 22:10–12", "O povo escolheu Jeoacaz para o lugar do pai, Josias. Três meses depois, o Faraó o prendeu e o levou para o Egito, onde ele morreu. Jeremias disse ao povo que não chorasse pelo morto, mas por aquele que saía, porque nunca mais voltaria.", "Houve festa na chegada, e logo depois só a poeira da estrada. O povo o levantou e não pôde segurá-lo. Muitos séculos antes, Israel tinha saído do Egito livre. Agora, o seu rei voltava para lá preso. Quem anda de costas para Deus acaba refazendo o caminho da escravidão.", "O lugar alto não garante o dia de amanhã. Construa a sua vida sobre algo que não dependa da escolha dos outros."],
  },
  jeoaquim: {
    summary: "Cortou e queimou a Palavra de Deus no fogo.",
    teaching: ["O canivete e o fogo", "Jeremias 36:21–32", "Era inverno, e o rei estava diante de um braseiro aceso. Enquanto liam para ele o rolo com as palavras de Deus, ele cortava os pedaços com um canivete e jogava no fogo, até acabar. Não teve medo. Deus mandou Jeremias escrever tudo de novo, e com mais palavras.", "Ele se aqueceu queimando o que podia salvá-lo. O pai dele, Josias, tinha rasgado a própria roupa ao ouvir a Palavra. O filho rasgou a Palavra. Mas o fogo só alcançou o papel. O que Deus disse continuou de pé, e o rolo voltou maior.", "Quem corta o espelho continua com o mesmo rosto. Deixe a Palavra cortar você, antes que você tente cortá-la."],
  },
  joaquim: {
    summary: "Depois de 37 anos preso, ganhou lugar à mesa do rei.",
    teaching: ["A roupa trocada depois de 37 anos", "2 Reis 25:27–30", "Joaquim se rendeu aos dezoito anos e foi levado para a Babilônia. Ficou trinta e sete anos preso. Um dia, um novo rei o tirou do cárcere, falou com ele com bondade, trocou a sua roupa de prisão e o fez comer à sua mesa até o fim da vida.", "É assim que o livro de Reis termina. Jerusalém está em cinzas, o Templo acabou, e a última cena é um homem trocando de roupa e se sentando à mesa. Uma luz pequena no fim de uma história escura. A família de Davi ainda estava viva, e dela viria Jesus.", "Deus ainda escreve linhas depois do que parecia o fim. Não feche o livro na página da prisão."],
  },
  zedequias: {
    summary: "Sabia a verdade e teve medo de obedecer.",
    teaching: ["A pergunta feita em segredo", "Jeremias 38:14–24", "O rei mandou buscar Jeremias às escondidas e pediu que não lhe encobrisse nada. O profeta disse o que fazer para salvar a vida e a cidade. Zedequias confessou que tinha medo do que os outros fariam com ele e pediu segredo da conversa.", "Ele tinha a resposta na mão e olhava para os lados. O rei tinha mais medo do que o preso. Queria a direção de Deus, mas sem que ninguém soubesse e sem pagar o preço. A cidade caiu, e o que ele tentou evitar por medo aconteceu por causa do medo.", "Saber o que Deus quer e não fazer também é uma escolha. A verdade guardada em segredo não salva ninguém."],
  },
  "jeroboao-i": {
    summary: "Pediu a cura da mão e não mudou o coração.",
    teaching: ["Ora pela minha mão", "1 Reis 13:1–6, 33", "Jeroboão estava junto ao altar que inventou quando um homem de Deus o repreendeu. O rei estendeu a mão e mandou prendê-lo, e a mão secou. Pediu ao profeta que orasse para que ela voltasse ao normal. Deus a curou. Mesmo assim, ele não deixou o seu mau caminho.", "A mão seca mostrava o que havia por dentro: um coração que já não se dobrava. Ele pediu oração pelo que doía, e não pelo que estava errado. Deus, em Sua bondade, atendeu. Ele voltou a mexer a mão e usou a mesma mão para continuar igual.", "Muita gente quer que Deus cure a mão e deixe o coração como está. Peça as duas coisas, e comece pela segunda."],
  },
  nadabe: {
    summary: "Cercava o inimigo e foi morto por um dos seus.",
    teaching: ["O perigo que estava ao lado", "1 Reis 15:25–28", "Nadabe reinou dois anos e seguiu o pecado do pai. Estava com o exército cercando uma cidade dos filisteus quando Baasa, um homem de Israel, conspirou contra ele e o matou.", "A Bíblia conta pouco sobre ele, mas a cena fala. Todos olhavam para o muro da frente, e a queda veio de trás. Ele lutava contra o inimigo de fora e nunca enfrentou o pecado que herdou em casa. O cerco maior estava em volta da sua própria alma.", "Você pode estar vigiando o inimigo da frente sem ver o que cresce ao seu lado, e dentro de você."],
  },
  baasa: {
    summary: "Derrubou uma família e repetiu os erros dela.",
    teaching: ["Levantado do pó", "1 Reis 16:1–7", "Baasa tomou o trono e acabou com a família de Jeroboão. Deus mandou lhe dizer que o tinha levantado do pó e posto como chefe do Seu povo, e que ele andou no mesmo caminho de Jeroboão. A casa dele teria o mesmo fim.", "Ele mudou o nome na porta, e a casa continuou igual. Achou que o problema era a pessoa que estava no trono, e o problema era o caminho. Esqueceu o pó de onde veio. Quem esquece o pó começa a pensar que nasceu no trono.", "Derrubar alguém não te torna diferente dele. Antes de tirar o outro do lugar, veja se você anda em outro caminho."],
  },
  ela: {
    summary: "Bebia em uma festa enquanto o exército lutava.",
    teaching: ["A festa na hora da guerra", "1 Reis 16:8–10, 15", "O exército de Israel estava em campo, contra os filisteus. O rei Elá estava na casa do seu mordomo, bebendo até ficar bêbado. Zinri, comandante de metade dos carros de guerra, entrou e o matou.", "O rei estava no lugar errado, na hora errada, fazendo o que não devia. Os homens dele arriscavam a vida, e ele esvaziava o copo. Ninguém o venceu em batalha. Ele caiu por dentro da própria distração. O inimigo só precisou encontrar a porta sem vigia.", "A distração também derruba reis. Pergunte se você está na festa enquanto alguém luta por você."],
  },
  zinri: {
    summary: "Sete dias de reinado e um palácio em chamas.",
    teaching: ["O fogo na própria casa", "1 Reis 16:15–19", "Zinri matou o rei e tomou o trono. O povo não o aceitou e cercou a cidade. Quando viu que tudo estava perdido, entrou no palácio, pôs fogo nele e morreu ali dentro. Tinha reinado sete dias.", "Ele queria tanto aquela casa que matou por ela, e foi ela que se tornou o seu túmulo. Em sete dias, Deus fez o mundo. Em sete dias, Zinri destruiu o dele. O que se conquista passando por cima dos outros não abriga ninguém por muito tempo.", "O orgulho prefere perder tudo a admitir que perdeu. Saia da casa antes de pôr fogo nela."],
  },
  onri: {
    summary: "Fundou Samaria. O mundo o admirou, e Deus não.",
    teaching: ["O monte comprado com prata", "1 Reis 16:23–27", "Onri comprou um monte por dois talentos de prata e construiu nele Samaria, a nova capital. Foi um rei forte e fez muita coisa. A Bíblia conta isso em poucas linhas e diz que ele fez pior do que todos os anteriores.", "Ele deixou muros, e Deus perguntou pelas pessoas. Quem passava via uma cidade bonita no alto do monte. Deus via um povo sendo levado para mais longe Dele. Há vidas que ficam lindas na fotografia e vazias na balança.", "Deus não mede a vida pelo tamanho do que ficou de pé. O que você está construindo aproxima alguém Dele?"],
  },
  acabe: {
    summary: "Tinha um palácio e adoeceu por causa de uma vinha.",
    teaching: ["O rei de cara para a parede", "1 Reis 21:1–4, 16–19, 27–29", "Acabe quis a vinha do vizinho, Nabote, que não a vendeu. O rei se deitou, virou o rosto para a parede e não comeu. A rainha Jezabel mandou matar Nabote. Quando Elias o repreendeu, Acabe se humilhou, e Deus viu e adiou o castigo.", "Ele tinha um reino e só enxergava o pedaço que faltava. A cobiça vira o nosso rosto para a parede: some tudo o que temos, e fica só o que não temos. E, mesmo com um rei assim, no dia em que ele se dobrou, Deus reparou e falou disso a Elias.", "Cobiça nunca se farta, e arrependimento nunca passa despercebido. Vire o rosto da parede e veja o que você já tem."],
  },
  "acazias-de-israel": {
    summary: "Caiu, ficou de cama e procurou o deus errado.",
    teaching: ["Não há Deus em Israel?", "2 Reis 1:2–6, 17", "Acazias caiu pelas grades de um quarto alto e se machucou muito. Mandou perguntar a Baal-Zebube, deus de uma cidade dos filisteus, se ficaria bom. Elias parou os mensageiros no caminho e perguntou se não havia Deus em Israel. Ele não se recuperou.", "Os mensageiros andavam para longe, e a resposta estava ali perto. A queda quebrou o corpo e mostrou o coração: na dor, cada um corre para quem confia. Deus colocou Elias no meio da estrada como uma última placa. Dava tempo de voltar.", "Veja quem você procura primeiro quando cai. Às vezes vamos longe perguntar o que Deus responderia ao lado da cama."],
  },
  jorao: {
    summary: "Usava pano de saco escondido debaixo do manto.",
    teaching: ["O que havia debaixo do manto", "2 Reis 6:26–31", "Samaria estava cercada, e o povo morria de fome. O rei andava sobre o muro quando uma mulher lhe contou uma história terrível. Ele rasgou as vestes, e todos viram que, por baixo, ele usava pano de saco sobre a pele. Em seguida, jurou matar o profeta Eliseu.", "Por fora, a roupa de rei. Por dentro, a roupa de quem sofre. Ele tinha dor de verdade, mas a guardou em segredo e, quando ela saiu, saiu como raiva contra o homem de Deus. Dor escondida por muito tempo acaba procurando um culpado.", "Há muita gente sofrendo por baixo de uma roupa bonita. Se é você, mostre a Deus antes que a dor vire ódio."],
  },
  jeu: {
    summary: "Derrubou Baal e poupou os próprios bezerros.",
    teaching: ["O zelo que parou em casa", "2 Reis 10:16, 28–31", "Jeú convidou um amigo para ver o seu zelo pelo Senhor. Acabou com o culto a Baal em Israel. Mas não se afastou dos bezerros de ouro e não teve cuidado de andar na Lei de Deus de todo o coração.", "Ele foi rápido contra o ídolo do outro e cego para o seu. Os bezerros interessavam ao trono, porque mantinham o povo longe de Jerusalém. Por isso ficaram. E repare na frase dele: vem ver o meu zelo. Quando o zelo precisa de plateia, já começou a servir a outro senhor.", "É mais fácil limpar a casa do vizinho. Qual é o bezerro que você poupa porque ele te ajuda?"],
  },
  "jeoacaz-de-israel": {
    summary: "Orou na aflição, foi ouvido e continuou igual.",
    teaching: ["O alívio que não virou mudança", "2 Reis 13:2–7", "A Síria oprimia Israel. O rei Jeoacaz suplicou ao Senhor, e Deus o ouviu, porque viu a aflição do povo, e lhes deu um libertador. Puderam voltar a morar em suas tendas. Mas não se afastaram dos velhos pecados.", "Deus atendeu um homem que não merecia e que Ele sabia que não mudaria. É uma medida da Sua compaixão. O povo queria o fim da dor, e não o fim da distância. Voltaram para a tenda de antes com o coração de antes.", "Alívio não é a mesma coisa que mudança. Quando Deus tirar o peso, aproveite para endireitar o passo."],
  },
  jeoas: {
    summary: "Bateu as flechas três vezes e parou cedo demais.",
    teaching: ["Três batidas e parou", "2 Reis 13:14–19", "O profeta Eliseu estava morrendo. Mandou o rei Jeoás pegar as flechas e bater com elas no chão. Ele bateu três vezes e parou. Eliseu ficou indignado: se tivesse batido cinco ou seis vezes, a vitória seria completa.", "O rei cumpriu a ordem, mas sem vontade, como quem faz uma formalidade. O chão estava ali, as flechas também, e ninguém tinha mandado parar. O braço mostrou o tamanho da fé. Ele recebeu exatamente o que teve coragem de buscar: três vitórias, e não a guerra.", "Quantas vitórias ficam pela metade porque paramos cedo demais? Se Deus pôs as flechas na sua mão, continue batendo."],
  },
  "jeroboao-ii": {
    summary: "Muita riqueza no palácio e muita injustiça na rua.",
    teaching: ["Camas de marfim", "2 Reis 14:23–28; Amós 6:1–6", "No tempo de Jeroboão II, Israel recuperou terras e ficou rico. O profeta Amós descreve os ricos deitados em camas de marfim, comendo do melhor e ouvindo música, sem se afligirem com a ruína do povo.", "A cama de marfim é macia e faz dormir. Eles achavam que a fartura provava a aprovação de Deus. Amós ouvia outra música, a dos pobres, que ninguém no banquete escutava. O reino nunca pareceu tão forte e estava a poucos anos do fim.", "Prosperidade que pisa em alguém não é bênção. Se a sua paz depende de não olhar pela janela, acorde."],
  },
  zacarias: {
    summary: "O último de uma promessa que durou quatro gerações.",
    teaching: ["O último da fila", "2 Reis 15:8–12; 10:30", "Deus tinha prometido a Jeú que os filhos dele ficariam no trono até a quarta geração. Zacarias era essa geração. Fez o que era mau, reinou seis meses e foi morto diante do povo.", "A bênção veio passando de mão em mão, como uma vela. Cada um recebeu a chama e deixou a cera acabar. Zacarias herdou o trono, mas ninguém lhe entregou a fé. Ele viveu do resto de uma palavra dada ao bisavô e nunca buscou uma para si.", "Não viva só da bênção que Deus deu aos seus pais. Acenda a sua vela enquanto a deles ainda está acesa."],
  },
  salum: {
    summary: "Matou para reinar e durou só um mês.",
    teaching: ["Um mês no trono", "2 Reis 15:10–14", "Salum matou o rei Zacarias diante do povo e ficou com o trono. Reinou um mês. Então Menaém subiu a Samaria, matou Salum e reinou no lugar dele.", "A história é curta porque a vida dele no trono também foi. Ele ensinou a todos como se tomava aquele lugar e foi o primeiro a receber a lição de volta. A espada que abre a porta para um não fica do lado dele. Fica à espera do próximo.", "O que se toma pela força, a força leva. Espere o que Deus dá, porque esse ninguém arranca."],
  },
  menaem: {
    summary: "Comprou a própria segurança com o dinheiro dos outros.",
    teaching: ["A paz comprada", "2 Reis 15:19–20", "O rei da Assíria veio contra Israel. Menaém lhe deu mil talentos de prata para que o ajudasse a firmar o reino em suas mãos. Cobrou o dinheiro dos homens ricos do país. O rei assírio foi embora.", "Ele não comprou a paz do povo, comprou o próprio lugar. E pagou ao lobo para guardar a porta. O lobo foi embora satisfeito e aprendeu o caminho. Anos depois, a Assíria voltou e levou tudo. Quem alimenta o que o ameaça só adia o encontro.", "A paz comprada precisa ser paga de novo. Pergunte quanto você tem pago para não enfrentar o que precisa ser enfrentado."],
  },
  pecaias: {
    summary: "Repetiu o caminho de sempre e teve o fim de sempre.",
    teaching: ["A roda que não parava", "2 Reis 15:23–25", "Pecaías reinou dois anos e não se afastou dos pecados antigos. Peca, o seu capitão, conspirou, entrou na torre do palácio com cinquenta homens, matou o rei e ficou no lugar dele.", "Mudava o nome, e a história era a mesma: o rei faz o mal, alguém conspira, o rei cai, e o novo faz igual. Parecia uma roda. Cada um subia achando que com ele seria diferente, mas pisava na mesma madeira. A torre era forte por fora. Dentro dela, nada tinha mudado.", "Um ciclo só termina quando alguém decide não repetir. Pode ser você na sua família."],
  },
  peca: {
    summary: "Atacou o povo irmão, mas os presos voltaram vestidos.",
    teaching: ["Os presos que voltaram para casa", "2 Crônicas 28:6–15", "Peca atacou Judá, o povo irmão, e trouxeram duzentas mil pessoas presas. O profeta Obede disse que aquilo era pecado. Alguns chefes obedeceram: vestiram os que estavam nus, deram comida e água, puseram os fracos sobre jumentos e levaram todos até Jericó.", "No meio de uma guerra entre irmãos, a mão que feriu foi a mão que cuidou. Quem era despojo voltou a ser gente. A cena lembra outra, que Jesus contaria séculos depois, na mesma região de Jericó: um samaritano que põe um ferido sobre o seu animal.", "Você pode ter vencido a briga e ainda assim estar errado. Vista quem você despiu e leve de volta para casa."],
  },
  oseias: {
    summary: "Com ele caiu o reino, depois de muitos avisos.",
    teaching: ["A conta de dois séculos", "2 Reis 17:1–6, 13–14", "Oséias foi o último rei de Israel. A Bíblia diz que ele fez o mal, mas não como os reis antes dele. A Assíria cercou Samaria por três anos e levou o povo embora. Deus tinha avisado por meio de todos os profetas, e não ouviram.", "O galho que quebra não é sempre o mais podre. É o que estava lá quando o peso ficou grande demais. Por dois séculos, cada rei deixou para o seguinte aquilo que não quis resolver. E, em cada um desses anos, Deus mandou alguém dizer: voltem.", "Muitas vezes a conta chega na mão de quem só continuou o que já estava errado. Não deixe para os seus filhos o que Deus pediu a você."],
  },
};
