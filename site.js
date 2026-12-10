import { artigos, secoes } from "./conteudo.js";
import { linkArtigo, linkTema } from "./paginas.js";

const params = new URLSearchParams(location.search);
const paginaAnterior = params.get("pagina");
const temaAnterior = secoes.find(item => item.id === params.get("tema"));
const artigoAnterior = artigos.find(item => item.id === params.get("id"));
const destinos = {
  artigos: temaAnterior ? linkTema(temaAnterior.id) : "./artigos.html",
  artigo: artigoAnterior ? linkArtigo(artigoAnterior) : "./artigos.html",
  ebooks: "./ebooks.html",
  sobre: "./sobre.html"
};
if (Object.hasOwn(destinos, paginaAnterior)) {
  location.replace(destinos[paginaAnterior] + location.hash);
}

const busca = document.querySelector("#busca-artigos");
if (busca) {
  const cards = [...document.querySelectorAll("#resultados .card")];
  const status = document.querySelector("#status-busca");
  const padronizar = texto => texto.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
  const textos = cards.map(card => padronizar(card.querySelector("h2").textContent + " " + card.querySelector("h2 + p").textContent));
  busca.closest(".archive-search").hidden = false;
  busca.addEventListener("input", () => {
    const termos = padronizar(busca.value).trim().split(/\s+/).filter(Boolean);
    cards.forEach((card, i) => {
      card.hidden = !termos.every(termo => textos[i].includes(termo));
    });
    const total = cards.filter(card => !card.hidden).length;
    status.textContent = total === 0 ? "Nenhum artigo encontrado." : `${total} ${total === 1 ? "artigo encontrado" : "artigos encontrados"}.`;
  });
}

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
