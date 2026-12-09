# Fundamentos da Fé

Prévia editorial em português para publicar artigos sobre a fé cristã e oferecer ebooks gratuitos. O nome, os artigos e o ebook desta versão são provisórios.

## Rodar localmente

```sh
python3 -m http.server 3000
```

Abra http://localhost:3000. O site é estático e não precisa de instalação de dependências.

## Atualizar o conteúdo

Edite `conteudo.js` para publicar um artigo. Insira o mais recente no início da lista, com identificador único, tema, título, resumo, tempo de leitura e parágrafos. O primeiro artigo aparece em destaque e os três seguintes aparecem na página inicial. O arquivo de artigos e os filtros são atualizados a partir da mesma lista.

O ebook de demonstração está em `assets/primeiros-fundamentos.pdf`. O nome, a descrição e o link da biblioteca são editados em `site.js`. As atualizações nesta versão são feitas nos arquivos do projeto.
