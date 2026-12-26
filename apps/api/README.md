# API

Backend em Node.js, TypeScript e Express, organizado em MVC + Clean Architecture.

## Camadas

| Pasta                | Responsabilidade                                                   | Pode importar de        |
| -------------------- | ------------------------------------------------------------------ | ----------------------- |
| `src/domain`         | Entidades, regras de negócio e erros                               | nada                    |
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
