import { artigos, secoes } from "./conteudo.js";

const nome = "Uma Breve Palavra";
const params = new URLSearchParams(location.search);
const pagina = params.get("pagina") || "inicio";
const secao = secoes.find(item => item.id === params.get("tema"));
const principal = document.querySelector("main");
const formatoData = new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeZone: "UTC" });

const linkTema = id => `./?pagina=artigos&tema=${id}`;
const linkArtigo = item => item.url || `./?pagina=artigo&id=${item.id}`;
const meta = item => `<div class="meta"><span>${secoes.find(tema => tema.id === item.tema).nome}</span><time datetime="${item.data}">${formatoData.format(new Date(item.data))}</time></div>`;
const card = item => `
  <article class="card">
    ${meta(item)}
    <h3><a href="${linkArtigo(item)}">${item.titulo}</a></h3>
    <p>${item.resumo}</p>
  </article>`;
const topicos = `
  <nav class="topics" aria-label="Temas dos artigos">
    <a href="./?pagina=artigos" ${pagina === "artigos" && !secao ? 'aria-current="page"' : ""}>Todos os temas</a>
    ${secoes.map(item => `<a href="${linkTema(item.id)}" ${secao === item ? 'aria-current="page"' : ""}>${item.nome}</a>`).join("")}
  </nav>`;

const ebook = `
  <div class="ebook">
    <div class="book-cover" aria-hidden="true"><span>✦</span><strong>Primeiros<br>fundamentos</strong><small>${nome}</small></div>
    <div>
      <p class="eyebrow">Edição de demonstração · PDF</p>
      <h2>Primeiros fundamentos</h2>
      <p>Um guia breve sobre o evangelho, a fé, as Escrituras e a oração, com perguntas para reflexão e leitura em grupo.</p>
      <a class="button" href="assets/primeiros-fundamentos.pdf" download>Baixar ebook gratuito <span aria-hidden="true">↓</span></a>
    </div>
  </div>`;

function render(titulo, html) {
  document.title = titulo ? `${titulo} | ${nome}` : nome;
  principal.innerHTML = html;
}

switch (pagina) {
  case "inicio":
    render("", `
      <section class="hero" aria-labelledby="hero-titulo">
        <div class="hero-copy">
          <h1 id="hero-titulo">Aqui Você Encontrará Uma Breve Palavra</h1>
          <p>Reflexões profundas que transformam sua fé diariamente.</p>
          <a class="button" href="#recentes">Comece já</a>
        </div>
      </section>
      <section class="mission" aria-labelledby="missao">
        <img src="assets/nossa-missao.jpg" width="584" height="438" alt="Fotografia em preto e branco de uma sala" loading="lazy">
        <div class="mission-copy">
          <h2 id="missao">Nossa missão</h2>
          <p>Compartilhar a Palavra de Deus com clareza e profundidade para transformar vidas jovens.</p>
          <a class="button" href="./?pagina=sobre">Saiba mais</a>
        </div>
      </section>
      <section class="latest" aria-labelledby="recentes">
        <div class="section-heading"><h2 id="recentes">Últimos artigos</h2><a class="text-link" href="./?pagina=artigos">Ver todos <span aria-hidden="true">↗</span></a></div>
        <div class="cards">${artigos.slice(0, 3).map(card).join("")}</div>
      </section>
      <section class="home-ebook" aria-label="Ebook em destaque">${ebook}</section>
      <section class="contact" aria-labelledby="conversar">
        <h2 id="conversar">Vamos conversar</h2>
        <p>Tem dúvidas ou quer compartilhar algo?</p>
        <a class="button" href="https://umabrevepalavra.com/contato/">Contato</a>
      </section>`);
    break;
  case "artigos": {
    const titulo = secao?.nome || "Artigos";
    const lista = secao ? artigos.filter(item => item.tema === secao.id) : artigos;
    const descricao = secao?.descricao || "Explore as leituras por tema.";
    render(titulo, `<header class="page-heading"><h1>${titulo}</h1><p>${descricao}</p></header>
      ${topicos}
      ${lista.length ? `<div class="cards">${lista.map(card).join("")}</div>` : ""}
      ${secao ? `<p class="section-source"><a class="text-link" href="${secao.url}">Visitar ${secao.nome} no site atual <span aria-hidden="true">↗</span></a></p>` : ""}`);
    break;
  }
  case "artigo": {
    const artigo = artigos.find(item => item.id === params.get("id"));
    if (!artigo?.paragrafos) {
      render("Artigo indisponível", '<div class="page-heading"><h1>Artigo indisponível</h1><a class="text-link" href="./?pagina=artigos">Ver todos os artigos</a></div>');
      break;
    }
    const tema = secoes.find(item => item.id === artigo.tema);
    render(artigo.titulo, `<article class="reading">
      <a class="text-link" href="${linkTema(tema.id)}">← ${tema.nome}</a>
      <header>${meta(artigo)}<h1>${artigo.titulo}</h1><p class="dek">${artigo.resumo}</p></header>
      ${artigo.paragrafos.map(paragrafo => `<p>${paragrafo}</p>`).join("")}
    </article>`);
    break;
  }
  case "ebooks":
    render("Ebooks", `<header class="page-heading"><h1>Ebooks gratuitos</h1><p>Guias para leitura pessoal e estudo em grupo.</p></header>${ebook}`);
    break;
  case "sobre":
    render("Sobre", `<article class="reading"><header><h1>Sobre a publicação</h1></header>
      <p>Uma Breve Palavra é um projeto de Guilherme Martins para compartilhar a Palavra de Deus com clareza e profundidade, edificar quem lê e apontar para Cristo.</p>
      <p>A proposta é publicar pelo menos um artigo por semana e oferecer ebooks gratuitos para estudo pessoal e em grupo.</p>
      <a class="text-link" href="https://umabrevepalavra.com/sobre/">Conheça a história do projeto <span aria-hidden="true">↗</span></a>
    </article>`);
    break;
  default:
    render("Página indisponível", '<div class="page-heading"><h1>Página indisponível</h1><a class="text-link" href="./">Voltar ao início</a></div>');
}

const navAtiva = pagina === "artigo" ? "artigos" : pagina;
document.querySelectorAll(".main-nav a").forEach(link => {
  const url = new URL(link.href);
  const destino = url.searchParams.get("pagina") || "inicio";
  if (url.origin === location.origin && destino === navAtiva && url.searchParams.get("tema") === params.get("tema")) {
    link.setAttribute("aria-current", "page");
  }
});
