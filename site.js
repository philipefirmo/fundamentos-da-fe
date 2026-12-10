import { artigos, secoes } from "./conteudo.js";

const nome = "Uma Breve Palavra";
const params = new URLSearchParams(location.search);
const pagina = params.get("pagina") || "inicio";
const secao = secoes.find(item => item.id === params.get("tema"));
const principal = document.querySelector("main");
const arquivo = [...artigos].sort((a, b) => b.data.localeCompare(a.data));
const padronizar = texto => texto.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
const formatoData = new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeZone: "UTC" });

const linkTema = id => `./?pagina=artigos&tema=${id}`;
const linkArtigo = item => item.url || `./?pagina=artigo&id=${item.id}`;
const meta = item => `<div class="meta"><span>${secoes.find(tema => tema.id === item.tema).nome}</span><time datetime="${item.data}">${formatoData.format(new Date(item.data))}</time></div>`;
const card = (item, nivel) => `
  <article class="card">
    ${meta(item)}
    <h${nivel}><a href="${linkArtigo(item)}">${item.titulo}</a></h${nivel}>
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
      <p class="eyebrow">PDF · 5 páginas</p>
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
    document.querySelector("#artigos-recentes").innerHTML = arquivo.slice(0, 3).map(item => card(item, 3)).join("");
    document.querySelector("#ebook-destaque").innerHTML = ebook;
    break;
  case "artigos": {
    const titulo = secao?.nome || "Artigos";
    const lista = secao ? arquivo.filter(item => item.tema === secao.id) : arquivo;
    const descricao = secao?.descricao || "Explore as leituras por tema.";
    render(titulo, `<header class="page-heading"><h1>${titulo}</h1><p>${descricao}</p></header>
      ${topicos}
      ${lista.length ? `
        <div class="archive-search">
          <label for="busca-artigos">Buscar artigos</label>
          <input type="search" id="busca-artigos" placeholder="Digite um título ou assunto" aria-controls="resultados">
        </div>
        <p id="status-busca" role="status"></p>
        <div class="cards" id="resultados">${lista.map(item => card(item, 2)).join("")}</div>`
      : '<p class="archive-empty">Ainda não há artigos publicados neste tema.</p>'}
      ${secao ? `<p class="section-source"><a class="text-link" href="${secao.url}">Visitar ${secao.nome} no site atual <span aria-hidden="true">↗</span></a></p>` : ""}`);
    const busca = document.querySelector("#busca-artigos");
    if (busca) {
      const resultados = document.querySelector("#resultados");
      const status = document.querySelector("#status-busca");
      busca.addEventListener("input", () => {
        const termos = padronizar(busca.value).trim().split(/\s+/).filter(Boolean);
        const encontrados = lista.filter(item => {
          const texto = padronizar(`${item.titulo} ${item.resumo}`);
          return termos.every(termo => texto.includes(termo));
        });
        resultados.innerHTML = encontrados.map(item => card(item, 2)).join("");
        const total = encontrados.length;
        status.textContent = total === 0 ? "Nenhum artigo encontrado." : `${total} ${total === 1 ? "artigo encontrado" : "artigos encontrados"}.`;
      });
    }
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
      <p>Publicamos leituras sobre Bíblia, doutrina e vida cristã. Os estudos de cristologia se concentram na pessoa e na obra de Jesus, e os textos de defesa da fé ajudam a conversar com respeito sobre as razões da esperança cristã.</p>
      <p>Os ebooks gratuitos reúnem leituras bíblicas e perguntas para reflexão. Você pode usá-los individualmente ou em pequenos grupos.</p>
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

const menu = document.querySelector("#menu-principal");
const botaoMenu = document.querySelector(".menu-toggle");
const telaEstreita = matchMedia("(max-width: 840px)");

function atualizarMenu(aberto) {
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  menu.hidden = telaEstreita.matches && !aberto;
}

botaoMenu.hidden = false;
atualizarMenu(false);
botaoMenu.addEventListener("click", () => atualizarMenu(menu.hidden));
telaEstreita.addEventListener("change", () => atualizarMenu(false));
document.querySelector(".masthead").addEventListener("keydown", evento => {
  if (evento.key === "Escape" && telaEstreita.matches && !menu.hidden) {
    atualizarMenu(false);
    botaoMenu.focus();
  }
});
