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
  }
];
