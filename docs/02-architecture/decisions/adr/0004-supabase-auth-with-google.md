# 0004: Login só com Google, pelo Supabase Auth

- **Situação:** Proposta
- **Data:** 2026-12-30

## Contexto

Publicar um anúncio exige login, e a equipe precisa de uma conta para fazer a triagem. O login precisa ser
seguro, gratuito e simples para quem usa o celular e tem pouca familiaridade com tecnologia. A
apresentação é em 06/01/2027, e o banco já fica no Supabase ([ADR 0002](0002-supabase-postgresql-with-prisma.md)).

O plano inicial tinha uma segunda fase, com e-mail e senha. Ela exigiria um domínio próprio e o Resend, só
para enviar os e-mails de confirmação e de senha nova.

## Decisão

- O login usa o **Supabase Auth**, e a única forma de entrar é com o **Google**.
- Não há login com e-mail e senha. O projeto não envia e-mail e não usa o Resend.
- O navegador fala só com a nossa API, e a API fala com o Supabase Auth.

## Alternativas

- **Google e também e-mail e senha:** atende quem não tem conta Google, mas exige domínio, envio de e-mail
  e telas para confirmar o e-mail e criar senha nova.
- **Login feito por nós:** não depende de outro serviço, mas guardar senhas e controlar sessões com
  segurança é trabalhoso e arriscado para o prazo.
- **Google direto na API, sem o Supabase Auth:** um serviço a menos no login, mas teríamos de criar e
  renovar as sessões por conta própria.

## Consequências

Os dados e as tarefas do login ficam divididos assim:

| O que fica no Supabase Auth                              | O que fica na nossa API e no nosso banco                       |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| O usuário, com o e-mail e o identificador do Google      | A conta: nome, e-mail, WhatsApp, tipo de emprego e papel       |
| O perfil que o Google envia, que pode ter o link da foto | A data e a versão do aviso de privacidade aceito               |
| As sessões, com o IP de cada uma                         | A conferência de quem está logado e do que a pessoa pode fazer |
| A criação e a renovação dos tokens                       | Os cookies `HttpOnly` que levam os tokens                      |

A conta e o usuário do Supabase Auth têm o mesmo `id`. Os detalhes das rotas estão na
[spec de conta](../../../../apps/api/specs/account.md).

- A pessoa não cria nem decora mais uma senha, e nós não guardamos nenhuma.
- **Quem não tem conta Google não consegue publicar.** Ver o mural e chamar no WhatsApp continuam sem
  login. Falta confirmar com a comunidade se isso deixa alguém de fora.
- Se o Google ou o Supabase estiver fora do ar, ninguém entra. No plano gratuito, o Supabase pausa o projeto
  após uma semana com pouco uso: é preciso conferir antes da apresentação.
- O papel de equipe fica só no nosso banco. Os dados de perfil do Supabase podem ser alterados pela própria
  pessoa e não servem para dar permissão.
- Apagar uma conta exige apagar nos dois lugares: no nosso banco e no Supabase Auth.
- O aviso de privacidade precisa citar o Google, o Supabase e o que cada um recebe
  ([dados pessoais](../../../../apps/api/docs/02-business-rules/privacy.md)).
- Trocar de serviço depois exige migrar os usuários e refazer as sessões. Como só a API fala com o Supabase
  Auth, a mudança fica quase toda nela.
- **A confirmar:** se o Supabase Auth funciona com a Data API desativada (#43).

## Fontes

Consultadas em 30/12/2026: [login com Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google),
[dados de usuários](https://supabase.com/docs/guides/auth/managing-user-data) e
[preços e limites](https://supabase.com/pricing) do Supabase.
