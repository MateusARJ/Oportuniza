# Arquitetura da API

MVC + Clean Architecture: as regras do negócio ficam no centro e não conhecem HTTP nem banco. O que
não pode ser quebrado está no [RULES.md](RULES.md).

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

```text
rota → middleware → validator → controller → caso de uso → repositório → banco
                                     ↓
                      presenter → resposta JSON
```

Se algo falhar em qualquer ponto, o `error-handler.ts` transforma o erro em uma resposta tratada.

Use o `health` como exemplo: `health-routes.ts`, `health-controller.ts`, `check-health.ts`,
`health-presenter.ts` e o registro em `src/main/routes.ts`. Ele não tem entrada nem banco, por isso
não usa validator nem repositório.

## Interface e implementação

O caso de uso depende de uma interface, e o `main` entrega a implementação. Assim a regra pode ser
testada sem banco. Exemplo para uma oportunidade (ainda não existe):

```text
application/interfaces/opportunity-repository.ts      o que precisa existir
infrastructure/repositories/...                       como é feito, com Prisma
main/routes.ts                                        liga uma na outra
```

## Onde fica cada documento

| Preciso saber                             | Onde está                                         |
| ----------------------------------------- | ------------------------------------------------- |
| O que o sistema faz e quais são as regras | [docs](docs/)                                     |
| Como uma rota deve ser implementada       | [specs](specs/)                                   |
| Por que escolhemos uma tecnologia         | [ADRs](../../docs/02-architecture/decisions/adr/) |
| Como rodar e configurar o banco           | [README](README.md)                               |
