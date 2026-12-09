import { artigos } from "./conteudo.js";

const params = new URLSearchParams(location.search);
const pagina = params.get("pagina") || "inicio";
const tema = params.get("tema");
const artigo = artigos.find(({ id }) => id === params.get("id"));
const temas = [...new Set(artigos.map(item => item.tema))];
const principal = document.querySelector("main");
const destaque = artigos[0];

const linkArtigo = item => `./?pagina=artigo&id=${item.id}`;
const linkTema = nome => `./?pagina=artigos&tema=${encodeURIComponent(nome)}`;
const meta = item => `<div class="meta"><span>${item.tema}</span><span>${item.minutos} min de leitura</span></div>`;
const card = item => `
  <article class="card">
    ${meta(item)}
    <h3><a href="${linkArtigo(item)}">${item.titulo}</a></h3>
    <p>${item.resumo}</p>
    <a class="text-link" href="${linkArtigo(item)}" aria-label="Ler ${item.titulo}">Ler artigo <span aria-hidden="true">↗</span></a>
  </article>`;
const topicos = `
  <nav class="topics" aria-label="Temas dos artigos">
    <a href="./?pagina=artigos" ${pagina === "artigos" && !tema ? 'aria-current="page"' : ""}>Todos os temas</a>
    ${temas.map(nome => `<a href="${linkTema(nome)}" ${tema === nome ? 'aria-current="page"' : ""}>${nome}</a>`).join("")}
  </nav>`;

const ebook = `
  <div class="ebook">
    <div class="book-cover" aria-hidden="true"><span>✦</span><strong>Primeiros<br>fundamentos</strong><small>Fundamentos da Fé</small></div>
    <div>
      <p class="eyebrow">Guia de leitura · PDF</p>
      <h2>Primeiros fundamentos</h2>
      <p>Um guia breve sobre o evangelho, a fé, as Escrituras e a oração, com perguntas para reflexão e leitura em grupo.</p>
      <a class="button" href="assets/primeiros-fundamentos.pdf" download>Baixar ebook gratuito <span aria-hidden="true">↓</span></a>
    </div>
  </div>`;

function render(titulo, html) {
  document.title = titulo ? `${titulo} | Fundamentos da Fé` : "Fundamentos da Fé";
  principal.innerHTML = html;
}

switch (pagina) {
  case "inicio":
    render("", `
      <section class="intro">
        <p class="eyebrow"><span></span> Uma publicação sobre a fé cristã <span></span></p>
        <h1>Fundamentos da Fé</h1>
        <p class="intro-description">Artigos semanais e ebooks gratuitos para conhecer e viver a fé cristã.</p>
      </section>
      ${topicos}
      <section class="hero" aria-labelledby="hero-titulo">
        <div class="hero-copy">
          <p class="eyebrow"><span></span> Em destaque · ${destaque.tema}</p>
          <h2 id="hero-titulo">${destaque.titulo}</h2>
          <p>${destaque.resumo}</p>
          <a class="button" href="${linkArtigo(destaque)}">Ler artigo <span aria-hidden="true">↗</span></a>
        </div>
        <div class="hero-image" role="img" aria-label="Bíblia aberta diante de uma janela de capela"></div>
      </section>
      <section class="latest" aria-labelledby="recentes">
        <div class="section-heading"><h2 id="recentes">Últimos artigos</h2><a class="text-link" href="./?pagina=artigos">Ver todos <span aria-hidden="true">↗</span></a></div>
        <div class="cards">${artigos.slice(1, 4).map(card).join("")}</div>
      </section>
      <section class="home-ebook" aria-label="Ebook em destaque">${ebook}</section>`);
    break;
  case "artigos": {
    const titulo = temas.includes(tema) ? tema : "Artigos";
    const lista = titulo === "Artigos" ? artigos : artigos.filter(item => item.tema === tema);
    render(titulo, `<header class="page-heading"><h1>${titulo}</h1><p>Leituras sobre a Bíblia, a doutrina e a vida cristã.</p></header>
      ${topicos}<div class="cards archive">${lista.map(card).join("")}</div>`);
    break;
  }
  case "artigo":
    if (!artigo) {
      render("Artigo indisponível", '<div class="page-heading"><h1>Artigo indisponível</h1><a class="text-link" href="./?pagina=artigos">Ver todos os artigos</a></div>');
      break;
    }
    render(artigo.titulo, `<article class="reading">
      <a class="text-link" href="${linkTema(artigo.tema)}">← ${artigo.tema}</a>
      <header><p class="eyebrow">${artigo.minutos} min de leitura</p><h1>${artigo.titulo}</h1><p class="dek">${artigo.resumo}</p></header>
      ${artigo.paragrafos.map(paragrafo => `<p>${paragrafo}</p>`).join("")}
    </article>`);
    break;
  case "ebooks":
    render("Ebooks", `<header class="page-heading"><h1>Ebooks gratuitos</h1><p>Guias para leitura pessoal e estudo em grupo.</p></header>${ebook}`);
    break;
  case "sobre":
    render("Sobre", `<article class="reading"><header><h1>Sobre a publicação</h1></header>
      <p>Fundamentos da Fé é uma publicação voltada a quem quer conhecer com profundidade os principais fundamentos da fé cristã e entender como eles orientam a vida.</p>
      <p>A proposta é publicar pelo menos um artigo por semana e disponibilizar ebooks gratuitos para estudo pessoal, pequenos grupos e igrejas.</p>
      <a class="text-link" href="./?pagina=artigos">Explorar artigos ↗</a>
    </article>`);
    break;
  default:
    render("Página indisponível", '<div class="page-heading"><h1>Página indisponível</h1><a class="text-link" href="./">Voltar ao início</a></div>');
}

const secao = pagina === "artigo" ? "artigos" : pagina;
document.querySelectorAll(".main-nav a").forEach(link => {
  if (new URL(link.href).searchParams.get("pagina") === secao) {
    link.setAttribute("aria-current", "page");
  }
});
