# Spec: conta

- **Situação:** Proposta. Falta o acordo entre backend e frontend (PROJ-07).
- **Já decidido:** o login usa o Supabase Auth, em duas fases. O ADR ainda será escrito.
- **Base:** [requisitos](../docs/01-requirements/account.md), [regras](../docs/02-business-rules/account.md),
  [dados pessoais](../docs/02-business-rules/privacy.md) e [casos de uso](../docs/03-use-cases/account.md).
- O formato dos erros está na [spec de anúncios](opportunities.md).

## Quem faz o quê

O navegador fala só com a nossa API, e a API fala com o Supabase Auth. A web não usa a biblioteca do
Supabase nem recebe chave dele (WEB-05).

| Supabase Auth                                     | Nossa API                                                   |
| ------------------------------------------------- | ----------------------------------------------------------- |
| Guarda o usuário e as formas de entrar            | Guarda a `Account`: nome, WhatsApp, papel e aceite do aviso |
| Confere o login e emite os tokens                 | Coloca os tokens em cookies `HttpOnly`                      |
| Troca e invalida o refresh token                  | Confere a origem da requisição e o papel da pessoa          |
| Fase 2: guarda o hash da senha e envia os e-mails | Fase 2: valida os campos e traduz os erros                  |

## Fase 1: Google

| Método e URL                    | O que faz           | Sucesso | Caso de uso |
| ------------------------------- | ------------------- | ------- | ----------- |
| `POST /api/auth/google/sign-in` | Entra               | 204     | UC-01       |
| `POST /api/auth/google/sign-up` | Cadastra e já entra | 201     | UC-10       |
| `POST /api/auth/refresh`        | Renova a sessão     | 204     | UC-11       |
| `POST /api/auth/sign-out`       | Sai da conta        | 204     | UC-12       |
| `GET /api/me`                   | Mostra os dados     | 200     | UC-13       |
| `PATCH /api/me` (proposta)      | Corrige os dados    | 200     | UC-14       |
| `DELETE /api/me` (proposta)     | Apaga a conta       | 204     | UC-15       |

### Entrar

`POST /api/auth/google/sign-in` recebe:

| Campo        | Regra                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------- |
| `credential` | Obrigatório. O ID token que o botão do Google entrega à página                              |
| `nonce`      | Obrigatório. Valor aleatório criado pela página a cada tentativa. O Google recebe só o hash |

1. A API confere o `credential` com as chaves públicas do Google: assinatura, validade, se foi emitido
   para o nosso app e se o e-mail está confirmado.
2. A API procura a `Account` com aquele e-mail. Se não existe, responde 404 e **não chama o Supabase**.
3. A API chama `signInWithIdToken` com o `credential` e o `nonce`, e grava os cookies.

O passo 1 é nosso porque `signInWithIdToken` cria o usuário quando ele não existe. Sem essa ordem, tocar
em Entrar já guardaria dados de quem não aceitou o aviso de privacidade. O `POST` evita um `GET` que cria
sessão (API-10).

### Cadastrar

`POST /api/auth/google/sign-up` recebe `credential` e `nonce`, com as mesmas regras, e o formulário:

| Campo             | Regra                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------- |
| `name`            | Obrigatório, 2 a 60 caracteres                                                              |
| `whatsapp`        | Obrigatório, só dígitos com DDD, 10 ou 11                                                   |
| `category`        | Opcional ou `null`. O tipo de emprego, com os valores da spec de anúncios (proposta, RN-29) |
| `privacyAccepted` | Obrigatório, precisa ser `true` (proposta, RN-33)                                           |

```json
{
  "credential": "<ID token do Google>",
  "nonce": "<valor aleatório>",
  "name": "Pessoa Exemplo",
  "whatsapp": "11900000000",
  "category": "painting",
  "privacyAccepted": true
}
```

A API valida tudo antes de chamar o Supabase. O e-mail sai do `credential`, nunca de um campo da tela. A
resposta 201 tem o formato de `GET /api/me`.

Se o Supabase criar o usuário e a gravação da `Account` falhar, a pessoa tenta de novo: o Supabase
reconhece o mesmo e-mail e não duplica o usuário.

## Fase 2: e-mail e senha

**Só começa com domínio próprio verificado no Resend**, configurado como SMTP do Supabase. Sem SMTP
próprio, o Supabase só envia e-mail para quem é da equipe do projeto lá.

| Método e URL                     | O que faz                 | Sucesso | Caso de uso |
| -------------------------------- | ------------------------- | ------- | ----------- |
| `POST /api/auth/sign-up`         | Cadastra                  | 202     | UC-10       |
| `POST /api/auth/confirm-email`   | Confirma o e-mail         | 204     | UC-10       |
| `POST /api/auth/sign-in`         | Entra                     | 204     | UC-01       |
| `POST /api/auth/forgot-password` | Pede o link de senha nova | 202     | UC-16       |
| `POST /api/auth/reset-password`  | Salva a senha nova        | 204     | UC-16       |

| Rota              | Body                                                                                |
| ----------------- | ----------------------------------------------------------------------------------- |
| `sign-up`         | O formulário da fase 1, com `email` e `password` no lugar de `credential` e `nonce` |
| `sign-in`         | `email` e `password`                                                                |
| `confirm-email`   | `token`                                                                             |
| `forgot-password` | `email`                                                                             |
| `reset-password`  | `token` e `password`                                                                |

- `email`: até 254 caracteres, salvo em minúsculas. `password`: 8 a 64 caracteres, com os espaços mantidos.
- `sign-up` e `forgot-password` respondem 202 sem corpo, exista a conta ou não.
- O link do e-mail abre uma página da web, que envia o `token` no body. O modelo de e-mail do Supabase
  precisa apontar para essa página.

## Sessão

- O token de acesso e o refresh token vão só em cookies `HttpOnly`, `Secure` (exceto em localhost) e
  `SameSite=Lax` (API-09). Nenhuma resposta traz token no JSON.
- O cookie do refresh token só é enviado para `/api/auth`.
- As rotas que alteram dados conferem a origem da requisição (API-10).
- As respostas de `/api/me` e `/api/auth` levam `Cache-Control: no-store`.
- Em toda rota com login, a API confere o token de acesso e busca a `Account` no banco. Assim, uma conta
  apagada ou que saiu da equipe perde o acesso na hora, mesmo com um token que ainda não venceu.
- Sair encerra só a sessão daquele aparelho (`scope: 'local'`). O padrão do Supabase encerra todas.
- A API cria um cliente do Supabase por requisição, sem guardar sessão nele. Um cliente compartilhado
  pode misturar a sessão de duas pessoas.

## Meus dados

`GET /api/me`

```json
{
  "name": "Pessoa Exemplo",
  "email": "pessoa@example.com",
  "whatsapp": "11900000000",
  "category": "painting",
  "role": "user",
  "privacyAcceptedAt": "2026-01-31T12:00:00.000Z",
  "createdAt": "2026-01-31T12:00:00.000Z"
}
```

`role` é `user` ou `team` e serve só para a tela mostrar o painel: quem decide a permissão é a API.

**Proposta:** `PATCH /api/me` aceita só `name`, `whatsapp` e `category`, todos opcionais, com as regras do
cadastro, e devolve o mesmo formato.

**Proposta:** `DELETE /api/me` não tem body. A API apaga a `Account`, os anúncios e as denúncias deles em
uma transação e depois remove o usuário no Supabase Auth. São dois sistemas: se a segunda parte falhar, a
API registra o erro só com o `id`, e a equipe termina a remoção pelo painel do Supabase.

## Erros

| Status | `code`                   | Fase | Quando                                                           |
| ------ | ------------------------ | ---- | ---------------------------------------------------------------- |
| 400    | `VALIDATION_ERROR`       | 1    | Campo inválido ou aviso de privacidade não aceito                |
| 401    | `INVALID_CREDENTIALS`    | 1    | `credential` inválido. Na fase 2, também e-mail ou senha errados |
| 401    | `UNAUTHENTICATED`        | 1    | Sem sessão, ou sessão encerrada. A tela leva para Entrar         |
| 404    | `ACCOUNT_NOT_FOUND`      | 1    | Entrou com Google sem ter conta. A tela oferece Cadastrar        |
| 409    | `ACCOUNT_ALREADY_EXISTS` | 1    | Cadastrou com Google e já tem conta. A tela oferece Entrar       |
| 429    | `TOO_MANY_REQUESTS`      | 1    | Muitas tentativas em pouco tempo                                 |
| 400    | `INVALID_TOKEN`          | 2    | Link de e-mail vencido ou já usado                               |
| 403    | `EMAIL_NOT_CONFIRMED`    | 2    | Senha certa, mas e-mail não confirmado                           |

Os erros 404 e 409 não revelam contas de outras pessoas: só o dono do e-mail chega até eles.

## Dados guardados

**`Account`**, no nosso banco (a migration ativa o RLS, API-13)

| Campo                                 | Tipo               | Observação                                                         |
| ------------------------------------- | ------------------ | ------------------------------------------------------------------ |
| `id`                                  | UUID               | O mesmo `id` do usuário no Supabase Auth. É o `ownerId` do anúncio |
| `name`, `whatsapp`                    | Texto              | Limites acima                                                      |
| `email`                               | Texto              | Único                                                              |
| `category`                            | Enum ou `null`     | Tipo de emprego                                                    |
| `role`                                | Enum               | `user` ou `team`. Começa como `user`                               |
| `privacyAcceptedAt`, `privacyVersion` | Data e hora, texto | Quando aceitou e qual versão                                       |
| `createdAt`                           | Data e hora        |                                                                    |

O papel fica só aqui. Ele nunca vem do `user_metadata` do Supabase, que a própria pessoa pode alterar.

Usuário, formas de entrar, sessões e hash da senha ficam nas tabelas do Supabase Auth. Não alteramos essas
tabelas nem criamos migration para elas.

## Configuração no Supabase

- Ativar o Google e cadastrar o client ID do app.
- Manter o acesso anônimo e, na fase 1, o login por e-mail desativados.
- Ativar o encaminhamento de IP e enviar o IP da pessoa em `Sb-Forwarded-For`. Sem isso, o Supabase conta
  as tentativas de todos como se fossem do servidor da API.
- A chave secreta (`sb_secret_...`) fica só no `.env` da API (PROJ-04). Ela é necessária para encaminhar o
  IP e para apagar usuário.

## O que testar

- Entrar com Google sem conta: 404, e nenhum usuário é criado no Supabase.
- Cadastro: sucesso, sem aceitar o aviso, com `role` no body (é ignorado) e com conta existente (409).
- `credential` vencido, de outro app ou com `nonce` diferente: 401.
- Sessão: depois de sair, renovar recebe 401. Conta apagada com token ainda válido recebe 401.
- Meus dados: sem login recebe 401, e a resposta nunca traz token.
- Fase 2: mesma resposta para e-mail inexistente e senha errada, e 202 para e-mail repetido.

Nos testes, o Supabase Auth e a conferência do Google são interfaces com implementação falsa.

## Em aberto

- Domínio do site e do Resend. Sem ele, a fase 2 não começa.
- Fase 2: onde ficam nome e WhatsApp entre o cadastro e a confirmação do e-mail.
- Fase 2, a confirmar no Supabase: se quem já tem conta e tenta se cadastrar de novo recebe algum e-mail.
- A confirmar ao configurar: se o Supabase Auth continua funcionando com a Data API desativada (API-11).

## Fontes

Documentação oficial do Supabase, consultada em 28/12/2026:
[Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google),
[sessões](https://supabase.com/docs/guides/auth/sessions),
[identidades](https://supabase.com/docs/guides/auth/identities),
[dados e exclusão de usuário](https://supabase.com/docs/guides/auth/managing-user-data),
[SMTP](https://supabase.com/docs/guides/auth/auth-smtp) e
[limites](https://supabase.com/docs/guides/auth/rate-limits).
