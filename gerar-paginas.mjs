import { readFileSync, writeFileSync } from "node:fs";
import { secoes } from "./conteudo.js";
import { arquivo, card, ebook, linkArtigo, linkTema, nome, paginaArtigo, paginaArtigos, paginaEbooks, paginaSobre } from "./paginas.js";

const modelo = readFileSync("index.html", "utf8");
const inicio = modelo
  .replace(/(<!-- recentes -->)[\s\S]*?(<!-- \/recentes -->)/, (_, abrir, fechar) => `${abrir}${arquivo.slice(0, 3).map(item => card(item, 3)).join("")}\n        ${fechar}`)
  .replace(/(<!-- ebook -->)[\s\S]*?(<!-- \/ebook -->)/, (_, abrir, fechar) => `${abrir}${ebook}\n      ${fechar}`);
writeFileSync("index.html", inicio.replace(/^[ \t]+$/gm, ""));

function gerar(caminho, titulo, corpo, navAtiva = caminho) {
  const pagina = modelo
    .replace("<title>Uma Breve Palavra</title>", () => `<title>${titulo} | ${nome}</title>`)
    .replace('property="og:title" content="Uma Breve Palavra"', () => `property="og:title" content="${titulo}"`)
    .replace('href="./" aria-current="page">Início', 'href="./">Início')
    .replace(`href="${navAtiva}">`, `href="${navAtiva}" aria-current="page">`)
    .replace(/(<main\b[^>]*>)[\s\S]*?(<\/main>)/, (_, abrir, fechar) => `${abrir}\n    ${corpo}\n  ${fechar}`);
  writeFileSync(caminho, pagina.replace(/^[ \t]+$/gm, ""));
}

gerar("./artigos.html", "Artigos", paginaArtigos());
gerar("./ebooks.html", "Ebooks", paginaEbooks);
gerar("./sobre.html", "Sobre", paginaSobre);
for (const secao of secoes) {
  gerar(linkTema(secao.id), secao.nome, paginaArtigos(secao));
}
for (const artigo of arquivo.filter(item => !item.url)) {
  gerar(linkArtigo(artigo), artigo.titulo, paginaArtigo(artigo), "./artigos.html");
}
