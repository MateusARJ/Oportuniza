# Regras da API

Complementam as [regras do projeto](../../RULES.md), que também dizem o que fazer quando uma regra
é quebrada. Itens com **[lint]** são cobrados pelo ESLint, ao menos em parte.

## Arquitetura

- **API-01: Cada camada com sua responsabilidade. [lint]**

  | Camada           | Contém                                                   | Não pode conter                             |
  | ---------------- | -------------------------------------------------------- | ------------------------------------------- |
  | `domain`         | Entidades, objetos de valor, regras de negócio e erros   | Qualquer pacote externo, banco, HTTP ou env |
  | `application`    | Casos de uso, DTOs e interfaces                          | Express, Prisma, Supabase ou SQL            |
  | `infrastructure` | Banco, configuração e serviços externos                  | Regra de negócio ou HTTP da nossa API       |
  | `presentation`   | Rotas, controllers, middlewares, validators e presenters | Regra de negócio ou acesso a banco          |
  | `main`           | Ligação das dependências e início do servidor            | Regra de negócio                            |

- **API-02: SOLID na prática.**
  - Uma classe tem um motivo para mudar; um caso de uso faz uma operação.
  - Comportamento novo entra em código novo quando isso evita condicionais espalhadas.
  - Toda implementação cumpre o contrato da sua interface, inclusive as falsas dos testes.
  - Interfaces são pequenas: só os métodos que algum caso de uso chama.
  - Casos de uso recebem interfaces pelo construtor e nunca instanciam banco ou serviço.

## Entrada e saída

- **API-03: Toda entrada é validada.** Body, params, query, headers e cookies usados passam por
  um schema Zod em `presentation/validators` antes do caso de uso. Defina limites de tamanho e
  repasse só os campos conhecidos.
- **API-04: Identidade e permissão não vêm do cliente.** Id do usuário logado, papel, dono do
  registro e status saem da sessão ou do banco, nunca do body. O caso de uso confere se aquela
  pessoa pode agir sobre aquele registro.
- **API-05: Toda saída é validada.** O presenter aplica um schema Zod com os campos permitidos.
  Entidade ou registro do banco nunca vai direto para a resposta.

## Erros

- **API-06: Erro interno não sai da API.** Mensagem do Prisma, do Supabase ou de biblioteca,
  stack trace, SQL e nome de tabela ficam só no log do servidor. O cliente recebe
  `{ "error": { "code", "message" } }`, com um código estável e um texto nosso, em português.
- **API-07: Erro esperado é traduzido.** A infraestrutura converte erros conhecidos em
  `AppError` (ex.: registro duplicado vira conflito). O restante vira um 500 genérico. Erro de
  validação indica o campo e como corrigir.
- **API-08: Erro não entrega pistas.** Login falho tem a mesma resposta para e-mail inexistente
  e senha errada. Logs não guardam senha, token, cookie nem dados pessoais desnecessários.

## Sessão

- **API-09: Token só em cookie protegido.** JWT e refresh token vão em cookie `HttpOnly`,
  `Secure` (exceto em localhost) e `SameSite=Lax` ou mais restrito. Nunca no JSON da resposta
  nem na URL.
- **API-10: Cookie exige proteção contra CSRF.** `GET` não altera dados, e rotas que alteram
  conferem a origem da requisição. O CORS lista as origens permitidas; nunca `*` com credenciais.

## Banco

- **API-11: Só a API acessa o banco.** Frontend e usuários não têm acesso direto, e a Data API do
  Supabase fica desativada.
- **API-12: Consulta sempre parametrizada. [lint]** Use os métodos do Prisma ou `$queryRaw` como
  template. São proibidos `$queryRawUnsafe`, `$executeRawUnsafe` e SQL montado com texto do
  usuário.
- **API-13: RLS em toda tabela.** A migration que cria a tabela também ativa o RLS, sem policy
  para `anon` ou `authenticated`. Assim o acesso externo é negado mesmo se a Data API for ligada
  por engano.

  ```sql
  ALTER TABLE "opportunities" ENABLE ROW LEVEL SECURITY;
  ```

  **Atenção:** a API conecta com um usuário que ignora o RLS. Ele não substitui a API-04.

- **API-14: Função no banco (RPC) só quando necessária.** Use para operação que precisa ser
  atômica e não cabe em uma transação do Prisma. A função é criada em migration, usa
  `SECURITY INVOKER` e `SET search_path = ''`, e não pode ser executada de fora:

  ```sql
  REVOKE EXECUTE ON FUNCTION public.nome_da_funcao(uuid) FROM PUBLIC, anon, authenticated;
  ```

- **API-15: O banco só muda por migration.** Nada de alterar tabela pelo painel do Supabase.
  Migration que já está na `development` não é editada: crie outra.
