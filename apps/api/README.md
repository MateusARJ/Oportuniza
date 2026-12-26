# API

Antes de contribuir, leia as [regras da API](RULES.md).

Backend em Node.js, TypeScript e Express, organizado em MVC + Clean Architecture.

## Camadas

| Pasta                | Responsabilidade                                                   | Pode importar de        |
| -------------------- | ------------------------------------------------------------------ | ----------------------- |
| `src/domain`         | Entidades, objetos de valor, regras e erros                        | nada                    |
| `src/application`    | Casos de uso, DTOs e interfaces (repositórios e serviços externos) | `domain`                |
| `src/infrastructure` | Configuração, banco, repositórios e serviços concretos             | `domain`, `application` |
| `src/presentation`   | Controllers, rotas, middlewares, validadores e presenters          | `domain`, `application` |
| `src/main`           | Liga as dependências e inicia o servidor                           | todas                   |

O ESLint reprova importações que quebrem essas regras.

No MVC, o **Model** é `domain` + `application`, a **View** é `presentation/presenters`
(formato do JSON de resposta) e o **Controller** é `presentation/controllers`.

## Fluxo de uma requisição

`rota → controller → caso de uso → repositório → caso de uso → presenter → resposta`

Use o `health` como exemplo: `check-health.ts`, `health-controller.ts`,
`health-presenter.ts`, `health-routes.ts` e o registro em `src/main/routes.ts`.

## Convenções

- Arquivos em `kebab-case`, classes em `PascalCase`.
- Importações relativas terminam em `.js`, mesmo em arquivos `.ts` (exigência do ESM no Node).
- Erros esperados estendem `AppError`; o status HTTP é mapeado em `error-handler.ts`.
- Variável de ambiente nova: inclua em `infrastructure/config/env.ts` e em `.env.example`.
- Testes de regra em `tests/unit`, testes de rota em `tests/integration`.
- Apague o `.gitkeep` ao criar o primeiro arquivo da pasta.

## Formato de erro

```json
{ "error": { "code": "NOT_FOUND", "message": "Recurso não encontrado" } }
```

## Banco de dados

PostgreSQL no Supabase, com Prisma 7. Para configurar:

1. Crie um projeto de desenvolvimento **só seu** no Supabase. Em um banco compartilhado, a
   migration de uma pessoa pode conflitar com a de outra ou pedir para apagar os dados.
2. Em **Connect**, copie a URL do **Session pooler** (porta 5432).
3. Copie `.env.example` para `.env` e preencha `DATABASE_URL`. Se a senha tiver caracteres
   especiais, codifique-os (`@` vira `%40`).
4. Desative a **Data API** nas configurações do projeto. O acesso passa todo por esta API, e
   assim as tabelas criadas pelo Prisma não ficam expostas pela API pública do Supabase.

| Comando (na raiz)                     | O que faz                                      |
| ------------------------------------- | ---------------------------------------------- |
| `npm run db:migrate -- --name <nome>` | Cria e aplica a migration e atualiza o client  |
| `npm run db:generate`                 | Só atualiza o client, por exemplo após um pull |
| `npm run db:studio`                   | Abre o visualizador de dados                   |

Ao criar uma tabela, a migration também precisa ativar o RLS (regra API-13):

1. `npm run db:migrate -- --create-only --name <nome>` gera o SQL sem aplicar.
2. Acrescente o `ENABLE ROW LEVEL SECURITY` no arquivo gerado.
3. `npm run db:migrate` aplica.

Faça commit da pasta `prisma/migrations`. Nunca altere uma migration que já está na `development`.
