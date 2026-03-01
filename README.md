# GitHub Profile Finder

Projeto web simples para buscar perfis publicos do GitHub por username e exibir as principais informacoes.

## Contexto

Este projeto foi feito como **teste de conhecimento do readomap.sh** (checkpoint de JavaScript para interatividade no front-end).

Checkpoint citado:

- Variaveis, loops, tipos de dados, condicionais e funcoes
- Arrays e objetos
- Selecao de elementos do DOM
- Event listeners (click, focus, submit)
- Adicionar/remover elementos no DOM
- Adicionar/remover classes no DOM
- Requisicoes HTTP para APIs externas (`fetch`)
- Armazenamento em `localStorage` (competencia do checkpoint)

## Funcionalidades implementadas

- Buscar qualquer usuario do GitHub pelo username
- Consumir API publica: `https://api.github.com/users/{username}`
- Exibir:
  - avatar
  - nome e `@login`
  - bio
  - repositorios, seguidores e seguindo
  - localizacao, empresa, data de criacao e gists
  - website, X/Twitter e link para perfil completo
- Interface responsiva (desktop e mobile)
- UI melhorada com icones

## Validacao e tratamento de erros

- Username vazio
- Usuario nao encontrado (`404`)
- Rate limit/bloqueio da API (`403`)
- Outros erros de resposta HTTP
- Falha de rede

## Tecnologias

- HTML
- CSS
- JavaScript (vanilla)
- GitHub REST API
- Remix Icon (CDN)

## Como executar

1. Clone o repositorio.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador (ou use uma extensao como Live Server).

## Estrutura

- `index.html`: estrutura da pagina
- `styles.css`: estilos e responsividade
- `script.js`: logica de busca, renderizacao e erros

## Observacao

Este exercicio especifico (busca de perfil GitHub) foi focado em DOM + `fetch` + validacao/tratamento de erros.
