const wordpress = "https://umabrevepalavra.com";

export const secoes = [
  { id: "devocionais", nome: "Devocionais", descricao: "Reflexões sobre a Palavra de Deus e a prática da fé no cotidiano." },
  { id: "introducao-a-teologia", nome: "Introdução à Teologia", descricao: "Leituras para compreender os principais fundamentos da fé cristã." },
  { id: "cristologia", nome: "Cristologia", descricao: "Estudos sobre a pessoa e a obra de Jesus Cristo." },
  { id: "defesa-da-fe", nome: "Defesa da Fé", descricao: "Reflexões sobre as razões da fé cristã e como conversar a respeito delas." }
].map(secao => ({ ...secao, url: `${wordpress}/${secao.id}/` }));

export const artigos = [
  {
    id: "transformando-vidas-com-a-palavra-de-deus",
    tema: "introducao-a-teologia",
    titulo: "Transformando Vidas com a Palavra de Deus",
    resumo: "Uma apresentação do projeto e do papel da teologia no crescimento espiritual dos jovens.",
    data: "2026-07-22",
    url: `${wordpress}/transformando-vidas-com-a-palavra-de-deus/`
  },
  {
    id: "a-importancia-da-teologia-na-juventude-contemporanea",
    tema: "introducao-a-teologia",
    titulo: "Por que a Teologia é importante?",
    resumo: "Como o estudo da teologia ajuda os jovens a compreender suas crenças e amadurecer na fé.",
    data: "2026-07-22",
    url: `${wordpress}/a-importancia-da-teologia-na-juventude-contemporanea/`
  },
  {
    id: "orar-com-os-salmos",
    tema: "devocionais",
    titulo: "Como orar quando faltam palavras",
    resumo: "O Salmo 13 dá voz à dor, ensina a pedir ajuda e abre espaço para a esperança.",
    data: "2026-12-10",
    paragrafos: [
      "Quando a dor torna difícil falar, a Bíblia nos oferece palavras que podemos fazer nossas. O Salmo 13 começa com uma pergunta repetida quatro vezes: «Até quando?». Davi descreve a sensação de ter sido esquecido, a tristeza que ocupa seus dias e a ameaça de um inimigo. Sua oração começa com o que ele está vivendo.",
      "Nos versículos 3 e 4, Davi passa do lamento ao pedido. Ele pede que Deus olhe, responda e dê luz aos seus olhos. Essa passagem ajuda quem só consegue fazer uma oração breve: diga o que pesa e peça uma ajuda concreta. Você pode pedir força para atravessar o dia, coragem para conversar com alguém ou sabedoria para uma decisão.",
      "Os dois últimos versículos voltam a atenção para o amor de Deus. O salmo não conta quando a situação de Davi mudou. A esperança aparece dentro da oração, ao lado de perguntas que continuam abertas.",
      "Para orar hoje, leia o salmo em voz baixa. Faça uma pausa depois do lamento e diga a Deus o que mais lhe custa nomear. Depois escolha um pedido e uma lembrança da bondade dele. Se estiver difícil orar sozinho, peça a alguém de confiança que leia e ore com você."
    ]
  },
  {
    id: "graca-fe-boas-obras",
    tema: "introducao-a-teologia",
    titulo: "Graça, fé e boas obras em Efésios 2",
    resumo: "A ordem do argumento de Paulo ajuda a entender o que recebemos de Deus e como respondemos.",
    data: "2026-12-10",
    paragrafos: [
      "Em Efésios 2.1–10, Paulo descreve a salvação como uma passagem da morte para a vida. O centro do trecho está nos versículos 4 e 5, onde ele atribui essa mudança à misericórdia e ao amor de Deus. É Deus quem dá vida em Cristo.",
      "Os versículos 8 e 9 nomeiam a graça como origem dessa salvação e a fé como o meio pelo qual a recebemos. Paulo exclui a possibilidade de vanglória. Quem recebe um dom pode agradecer e confiar em quem o oferece.",
      "No versículo 10, as boas obras ganham seu lugar. Deus cria seu povo em Cristo para uma vida de serviço. Assim, a generosidade e a disposição de cuidar dos outros fazem parte da resposta à graça. O restante da carta dá exemplos concretos dessa vida, como trabalhar para repartir, falar para edificar e perdoar (Efésios 4.28–32).",
      "Ao reler o texto, marque primeiro os verbos que descrevem o que Deus faz. Depois observe as ações para as quais ele chama seu povo. Escolha uma delas para praticar nesta semana e ore por alguém que possa ser servido por ela."
    ]
  },
  {
    id: "o-verbo-se-fez-carne",
    tema: "cristologia",
    titulo: "O que João quer dizer com «o Verbo se fez carne»?",
    resumo: "Uma leitura do prólogo de João sobre quem é Jesus e o que sua encarnação revela.",
    data: "2026-12-10",
    paragrafos: [
      "João começa seu Evangelho retomando as primeiras palavras de Gênesis: «No princípio». O Verbo já existia, estava com Deus e era Deus (João 1.1). Nos versículos seguintes, João afirma que tudo foi feito por meio dele. Essas afirmações dão o ponto de partida para ler a história de Jesus.",
      "No versículo 14, o Verbo se faz carne e habita entre nós. «Carne» indica a realidade da vida humana que ele assumiu. Ao longo do Evangelho, Jesus se cansa numa viagem (João 4.6), chora diante do túmulo de Lázaro (João 11.35) e sente sede na cruz (João 19.28). O Verbo eterno viveu essa história humana.",
      "A palavra traduzida como «habitou» também pode evocar a imagem de armar uma tenda. A menção da glória no mesmo versículo lembra a presença de Deus no tabernáculo de Israel (Êxodo 40.34–38). João apresenta Jesus como aquele em quem essa presença pode ser conhecida.",
      "Leia João 1.1–18 procurando duas coisas: o que o texto afirma sobre o Verbo antes de sua vinda e o que suas ações revelam sobre Deus. Ao seguir para os capítulos seguintes, retome essas perguntas sempre que Jesus encontrar alguém."
    ]
  },
  {
    id: "conversar-sobre-a-fe",
    tema: "defesa-da-fe",
    titulo: "Como conversar sobre a fé com mansidão",
    resumo: "Em 1 Pedro 3, a esperança, a maneira de responder e a conduta do cristão caminham juntas.",
    data: "2026-12-10",
    paragrafos: [
      "A orientação de 1 Pedro 3.15 costuma aparecer em discussões sobre apologética. Vale lê-la junto dos versículos 13 a 17. Pedro escreve a pessoas que poderiam sofrer por fazer o bem e pede que estejam preparadas para explicar a razão da esperança que carregam.",
      "A preparação começa com Cristo no centro da vida. Antes de recomendar uma resposta, Pedro pede aos leitores que santifiquem Cristo como Senhor no coração. Aquilo que dizemos ganha sentido quando quem pergunta consegue reconhecer a esperança na nossa conduta.",
      "A mansidão e o respeito orientam a conversa. Num diálogo sobre sofrimento, por exemplo, pode ser mais apropriado ouvir primeiro o que aconteceu. Se a pessoa estiver fazendo uma pergunta intelectual, peça que explique a dificuldade com as próprias palavras. Isso ajuda a responder à questão que ela realmente trouxe.",
      "Uma resposta honesta pode ser breve. Diga o que você entende, ofereça uma passagem que esclareça seu ponto e reconheça os limites do que sabe. Se fizer sentido continuar, combinem voltar ao assunto. Uma conversa paciente permite que perguntas difíceis sejam tratadas com cuidado."
    ]
  }
];
