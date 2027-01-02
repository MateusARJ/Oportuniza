# 0003: Frontend com React, TypeScript e Vite

- **Situação:** Proposta
- **Data:** 2026-12-29

## Contexto

Nenhuma tela pode começar sem a stack. A apresentação é em 06/01/2027, a hospedagem precisa ser gratuita, o
público usa muito o celular e a equipe não deve precisar atualizar o Node.

## Decisão

- **React com TypeScript** em `apps/web`. É a mesma linguagem da API, com o mesmo rigor de tipos (PROJ-13).
- **Vite 8** para rodar e gerar o site, e **Vitest 5** para os testes. A API já usa o Vitest.
- ESLint e Prettier são os mesmos da raiz.
- O resultado é um site estático, sem servidor próprio.

## Alternativas

- **Vite Plus:** reúne Vite, testes e lint em um pacote só, mas exige Node 22.18 ou mais novo na linha 22. Hoje o
  projeto aceita a partir do 22.13, e parte da equipe teria de atualizar. Também é novo: a versão 1.0 saiu
  em 28/09/2026.
- **Next.js:** traz servidor e renderização no servidor, que o MVP não usa, e complica a hospedagem.
- **HTML, CSS e JavaScript puros:** nada para aprender além do básico, mas formulários, filtros e telas com
  login ficariam repetitivos.

## Consequências

- Uma linguagem e as mesmas ferramentas no projeto facilitam uma pessoa ajudar no outro lado.
- Ninguém precisa mudar o Node: o Vite 8 e o Vitest 5 aceitam o mínimo que a raiz já pede.
- Um site estático cabe em hospedagem gratuita. A escolha da hospedagem é outra decisão (#77).
- O ESLint da raiz só confere `apps/api`. Incluir a web é mudança na raiz, em PR separado (PROJ-10).

## Fontes

Consultadas em 29/12/2026: versões de Node exigidas pelos pacotes `vite`, `vitest`,
`@vitejs/plugin-react` e `vite-plus` no npm, e o [guia do Vite Plus](https://viteplus.dev/guide/).
