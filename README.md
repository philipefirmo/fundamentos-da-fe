# Uma Breve Palavra

Prévia editorial para o projeto de Guilherme Martins. A marca, os temas e os artigos publicados têm como origem o site atual, [umabrevepalavra.com](https://umabrevepalavra.com/). Esta versão é estática e pode ser hospedada no GitHub Pages.

## Rodar localmente

```sh
python3 -m http.server 3000
```

Abra http://localhost:3000. O site não exige instalação de dependências.

## Atualizar o conteúdo

Em `conteudo.js`, insira o artigo mais recente no início da lista com identificador único, tema, título, resumo e data no formato `AAAA-MM-DD`. O primeiro artigo fica em destaque e a lista também alimenta a página de artigos e os filtros. Informe `url` quando o artigo estiver no WordPress ou `paragrafos` para publicar o texto na própria prévia. Os links de contato e das seções apontam para o WordPress atual.

O ebook de demonstração fica em `assets/primeiros-fundamentos.pdf`. Atualize o título, a descrição e o link da biblioteca em `site.js` quando houver um ebook definitivo.
