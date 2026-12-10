# Uma Breve Palavra

Prévia editorial para o projeto de Guilherme Martins. A marca, os temas e os artigos publicados têm como origem o site atual, [umabrevepalavra.com](https://umabrevepalavra.com/). Esta versão é estática e pode ser hospedada no GitHub Pages.

## Rodar localmente

```sh
python3 -m http.server 3000
```

Abra http://localhost:3000. O site não exige instalação de dependências.

## Atualizar o conteúdo

Em `conteudo.js`, insira o artigo mais recente no início da lista com identificador único, tema, título, resumo e data no formato `AAAA-MM-DD`. As três publicações mais recentes aparecem na página inicial; a mesma lista alimenta o índice e os filtros. Informe `url` quando o artigo estiver no WordPress ou `paragrafos` para publicar o texto na própria prévia. Os links de contato e das seções apontam para o WordPress atual.

O guia gratuito fica em `assets/primeiros-fundamentos.pdf`. Atualize o título, a descrição e o link da biblioteca em `paginas.js` ao incluir novas edições.

Depois de alterar o conteúdo, execute `node gerar-paginas.mjs` na raiz do projeto (Node.js 22 ou mais recente) e inclua os arquivos HTML gerados no commit. O GitHub Pages serve esses arquivos diretamente.
