# Documentação da API

| O que responde                                  | Anúncio                                                                            | Conta                                                                                          |
| ----------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| O que o sistema precisa fazer                   | [Requisitos](01-requirements/opportunity.md)                                       | [Requisitos](01-requirements/account.md)                                                       |
| Quais são os limites e quem pode fazer o quê    | [Regras](02-business-rules/opportunity.md)                                         | [Regras](02-business-rules/account.md) e [dados pessoais (LGPD)](02-business-rules/privacy.md) |
| Como cada operação acontece                     | [Casos de uso](03-use-cases/opportunity.md)                                        | [Casos de uso](03-use-cases/account.md)                                                        |
| Rotas, campos e erros combinados com o frontend | [Anúncios](../specs/opportunities.md) e [Mural de Pedidos](../specs/moderation.md) | [Conta](../specs/account.md)                                                                   |

## Do requisito à rota

| Requisito           | Caso de uso                        | Rota                                                         |
| ------------------- | ---------------------------------- | ------------------------------------------------------------ |
| RF-01               | UC-01 Entrar                       | `POST /api/auth/google/sign-in`. Fase 2: `/sign-in`          |
| RF-02               | UC-02 Enviar anúncio               | `POST /api/opportunities`                                    |
| RF-03, RF-11        | UC-03 Ver o Mural de Pedidos       | `GET /api/moderation/opportunities`                          |
| RF-04, RF-05, RF-11 | UC-04 Fazer a triagem de um pedido | `POST /api/moderation/opportunities/:id/approve` e `/reject` |
| RF-06               | UC-05 Ver os próprios anúncios     | `GET /api/me/opportunities`                                  |
| RF-07               | UC-06 Apagar o próprio anúncio     | `DELETE /api/opportunities/:id`                              |
| RF-08, RF-09        | UC-07 Ver o mural e chamar         | `GET /api/opportunities`                                     |
| RF-10               | UC-08 Denunciar anúncio            | `POST /api/opportunities/:id/reports`                        |
| RF-10               | UC-09 Ver denúncias                | `GET /api/moderation/reports`                                |
| RF-12               | UC-10 Cadastrar                    | `POST /api/auth/google/sign-up`. Fase 2: `/sign-up`          |
| RF-13               | UC-13 Ver meus dados               | `GET /api/me`                                                |
| RF-14               | UC-12 Sair                         | `POST /api/auth/sign-out`                                    |
| RF-15 (proposta)    | UC-14 Corrigir meus dados          | `PATCH /api/me`                                              |
| RF-16 (proposta)    | UC-15 Apagar minha conta           | `DELETE /api/me`                                             |
| RF-17 (fase 2)      | UC-16 Criar senha nova             | `POST /api/auth/forgot-password` e `/reset-password`         |

## Como ler

- **Decidida** ou sem marca: pode ser implementada quando a spec tiver o acordo do frontend.
- **Proposta:** sugestão que a equipe ainda precisa aprovar. Não implemente antes disso.
- **Em aberto:** falta uma decisão. Pergunte antes de implementar.
- Quando a equipe decidir, atualize o documento no mesmo pull request.

## Em aberto no projeto

- Domínio do site e do Resend.
- Stack do frontend.
- Base legal de cada uso dos dados, com o orientador.
- Backup dos anúncios.
- Página Sobre e termos de uso: estão na visão do produto, sem requisito.

Os itens de cada assunto estão no fim de cada documento.
