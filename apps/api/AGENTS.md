# API: guia para agentes

Leia nesta pasta `RULES.md` (o que não pode ser quebrado), `ARCHITECTURE.md` (camadas e fluxo) e
`README.md` (convenções).

Antes de implementar uma funcionalidade, leia o caso de uso e as regras em `docs` e a spec em `specs`.
Se faltar algum, estiver como proposta ou tiver item **Em aberto** que afete a tarefa, avise e
pergunte. Não complete com suposição.

## Onde colocar cada coisa

- Regra que vale sempre: entidade ou objeto de valor em `domain`. Passos de uma operação: caso de
  uso em `application`.
- Interface de repositório ou de serviço externo: `application/interfaces`.
- Implementação dessas interfaces: `infrastructure/repositories` ou `infrastructure/services`.
- Formato dos dados de entrada: `presentation/validators`, com Zod.
- Formato do JSON de saída: `presentation/presenters`. Use um schema Zod.
- Ligação das dependências: `main/routes.ts`.

## Testes

- Caso de uso: `tests/unit`, com implementações falsas das interfaces e sem banco.
- Rota: `tests/integration`, com Supertest e `createApp()`.
- Cubra o caminho principal e os erros esperados.

## Banco

PostgreSQL no Supabase, acessado só pela API com Prisma 7 (não use `supabase-js` para dados).

- Não atualize para o Prisma 8 sem combinar: ele muda os pacotes e exige Node mais novo.
- Tabela ou função nova: crie a migration com `--create-only` e acrescente o SQL das regras API-13
  e API-14 antes de aplicar.
- Modelos em `prisma/schema.prisma`. Não edite `infrastructure/database/generated`.
- O repositório converte o registro do Prisma em entidade; tipos do Prisma não saem de
  `infrastructure`.
- Peça confirmação antes de rodar migration e nunca rode `prisma migrate reset` ou
  `prisma db push` por conta própria: podem apagar dados.
