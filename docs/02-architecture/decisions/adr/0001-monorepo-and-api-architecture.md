# 0001: Monorepo e API em Clean Architecture

- **Situação:** Proposta
- **Data:** 2026-12-26

## Contexto

A equipe se divide entre backend e frontend e precisa começar em paralelo, sem conflito. A stack do
frontend ainda não foi escolhida (issue #1).

## Decisão

- Um repositório com `apps/api` e `apps/web`, que se comunicam só por HTTP.
- API em Node.js, TypeScript e Express, com MVC + Clean Architecture: `domain`, `application`,
  `infrastructure`, `presentation` e `main`.

## Alternativas

- **Um app full stack:** menos arquivos, mas prende a escolha do frontend e mistura o trabalho das
  duas frentes.
- **Frontend direto no Supabase, sem API:** mais rápido de começar, mas as validações e permissões
  dependeriam de configuração no banco, sem uma camada nossa.
- **NestJS:** já traz estrutura, mas exige mais aprendizado para o prazo.

## Consequências

- As frentes trabalham separadas, desde que o contrato seja combinado antes.
- As regras de negócio são testadas sem banco nem HTTP.
- Cada funcionalidade passa por mais arquivos. O lint ajuda a manter as camadas no lugar.
