import { artigos, secoes } from "./conteudo.js";

export const nome = "Uma Breve Palavra";
export const arquivo = [...artigos].sort((a, b) => b.data.localeCompare(a.data));
const formatoData = new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeZone: "UTC" });

export const linkTema = id => `./tema-${id}.html`;
export const linkArtigo = item => item.url || `./artigo-${item.id}.html`;
const meta = item => `<div class="meta"><span>${secoes.find(tema => tema.id === item.tema).nome}</span><time datetime="${item.data}">${formatoData.format(new Date(item.data))}</time></div>`;
export const card = (item, nivel) => `
  <article class="card">
    ${meta(item)}
    <h${nivel}><a href="${linkArtigo(item)}" ${item.url ? 'aria-describedby="origem-' + item.id + '"' : ""}>${item.titulo}</a></h${nivel}>
    <p>${item.resumo}</p>
    ${item.url ? `<p class="card-source" id="origem-${item.id}">Ler no site original <span aria-hidden="true">↗</span></p>` : ""}
  </article>`;
const topicos = secao => `
  <nav class="topics" aria-label="Temas dos artigos">
    <a href="./artigos.html" ${!secao ? 'aria-current="page"' : ""}>Todos os temas</a>
    ${secoes.map(item => `<a href="${linkTema(item.id)}" ${secao === item ? 'aria-current="page"' : ""}>${item.nome}</a>`).join("")}
  </nav>`;

export const ebook = `
  <div class="ebook">
    <div class="book-cover" aria-hidden="true"><span>✦</span><strong>Primeiros<br>fundamentos</strong><small>${nome}</small></div>
    <div>
      <p class="eyebrow">PDF · 5 páginas</p>
      <h2>Primeiros fundamentos</h2>
      <p>Um guia breve sobre o evangelho, a fé, as Escrituras e a oração, com perguntas para reflexão e leitura em grupo.</p>
      <a class="button" href="assets/primeiros-fundamentos.pdf" download>Baixar ebook gratuito <span aria-hidden="true">↓</span></a>
    </div>
  </div>`;

export function paginaArtigos(secao) {
    const titulo = secao?.nome || "Artigos";
    const lista = secao ? arquivo.filter(item => item.tema === secao.id) : arquivo;
    const descricao = secao?.descricao || "Explore as leituras por tema.";
    return `<header class="page-heading"><h1>${titulo}</h1><p>${descricao}</p></header>
      ${topicos(secao)}
      ${lista.length ? `
        <div class="archive-search" hidden>
          <label for="busca-artigos">Buscar artigos</label>
          <input type="search" id="busca-artigos" placeholder="Digite um título ou assunto" aria-controls="resultados">
        </div>
        <p id="status-busca" role="status"></p>
        <div class="cards" id="resultados">${lista.map(item => card(item, 2)).join("")}</div>`
      : '<p class="archive-empty">Ainda não há artigos publicados neste tema.</p>'}
      ${secao ? `<p class="section-source"><a class="text-link" href="${secao.url}">Visitar ${secao.nome} no site atual <span aria-hidden="true">↗</span></a></p>` : ""}`;
}

export function paginaArtigo(artigo) {
    const tema = secoes.find(item => item.id === artigo.tema);
    return `<article class="reading">
      <a class="text-link" href="${linkTema(tema.id)}">← ${tema.nome}</a>
      <header>${meta(artigo)}<h1>${artigo.titulo}</h1><p class="dek">${artigo.resumo}</p></header>
      ${artigo.paragrafos.map(paragrafo => `<p>${paragrafo}</p>`).join("")}
    </article>`;
}

export const paginaEbooks = `<header class="page-heading"><h1>Ebooks gratuitos</h1><p>Guias para leitura pessoal e estudo em grupo.</p></header>${ebook}`;

export const paginaSobre = `<article class="reading"><header><h1>Sobre a publicação</h1></header>
      <p>Uma Breve Palavra é um projeto de Guilherme Martins para compartilhar a Palavra de Deus com clareza e profundidade, edificar quem lê e apontar para Cristo.</p>
      <p>Publicamos leituras sobre Bíblia, doutrina e vida cristã. Os estudos de cristologia se concentram na pessoa e na obra de Jesus, e os textos de defesa da fé ajudam a conversar com respeito sobre as razões da esperança cristã.</p>
      <p>Os ebooks gratuitos reúnem leituras bíblicas e perguntas para reflexão. Você pode usá-los individualmente ou em pequenos grupos.</p>
      <a class="text-link" href="https://umabrevepalavra.com/sobre/">Conheça a história do projeto <span aria-hidden="true">↗</span></a>
    </article>`;
