# Portfólio de Matheus Brito

Site estático publicado com GitHub Pages em https://brito2004.github.io/.
Não tem build nem dependências: para ver localmente, abra o `index.html` no navegador.

## Estrutura

```
index.html                  conteúdo da página e textos em inglês
assets/css/tokens.css       cores (claro e escuro), tamanhos e espaçamentos
assets/css/base.css         regras básicas compartilhadas
assets/css/style.css        layout da página
assets/js/translations.js   textos em português e espanhol
assets/js/main.js           troca de idioma e link do currículo
assets/img/                 foto, projetos e recomendações
assets/fonts/               fonte Archivo (licença OFL)
docs/                       currículos e relatório em PDF
```

## Como alterar um texto

Cada texto tem um `data-key`. Altere o inglês no `index.html` e, com a mesma chave,
o português e o espanhol em `assets/js/translations.js`.
Com `data-attr`, a tradução vai para um atributo (por exemplo, `alt`).

O idioma segue esta ordem: `?lang=pt|en|es` na URL, última escolha, idioma do navegador, inglês.

## Linha do tempo da experiência

As barras usam uma escala única em meses. Ao mudar de emprego, ajuste `--from` e `--months`
no `index.html` e o total de meses (41) na regra `.jobs .span` do `style.css`.
