# Requisitos: conta e dados pessoais

Como a pessoa cria a conta, entra e vê os próprios dados. No código, conta é `account`. Os limites
ficam nas [regras de conta](../02-business-rules/account.md) e os cuidados com a LGPD, em
[dados pessoais](../02-business-rules/privacy.md).

## As duas opções da tela

| Opção         | Para quem                                          |
| ------------- | -------------------------------------------------- |
| **Entrar**    | Já tem conta, mas a sessão acabou ou a pessoa saiu |
| **Cadastrar** | Primeira vez, ou quer criar uma conta nova         |

O login usa o Supabase Auth, em duas fases:

- **Fase 1:** Google.
- **Fase 2:** e-mail e senha, com confirmação de e-mail e senha nova. Só começa quando houver domínio
  próprio verificado no Resend, que envia os e-mails.

Enquanto a sessão vale, a pessoa continua dentro e
não vê esta tela.

## Requisitos funcionais

| Código | Requisito                                                                                                     |
| ------ | ------------------------------------------------------------------------------------------------------------- |
| RF-01  | O usuário entra com Google (fase 1) ou com e-mail e senha (fase 2).                                           |
| RF-12  | A pessoa cria a conta com Google (fase 1) ou com e-mail e senha (fase 2) e preenche o formulário de cadastro. |
| RF-13  | A pessoa logada vê os próprios dados em "meus dados".                                                         |
| RF-14  | A pessoa logada sai da conta.                                                                                 |
| RF-17  | Fase 2: quem esqueceu a senha cria outra por um link enviado ao e-mail.                                       |

## Formulário de cadastro

| Campo              | Observação                                                                          |
| ------------------ | ----------------------------------------------------------------------------------- |
| Nome               | Com Google, já vem preenchido e pode ser corrigido                                  |
| E-mail             | Com Google, vem da conta Google e não é digitado                                    |
| Número de WhatsApp | A pessoa digita. O Google não fornece                                               |
| Tipo de emprego    | Escolhido em uma lista pronta. Proposta: as categorias do anúncio, opcional (RN-29) |
| Senha              | Fase 2, só para quem escolheu e-mail e senha                                        |

## Requisito não funcional

| Código | Requisito                                                         |
| ------ | ----------------------------------------------------------------- |
| RNF-07 | O tratamento de dados pessoais segue a LGPD (Lei nº 13.709/2018). |

## Propostas

A LGPD dá à pessoa o direito de corrigir e apagar os próprios dados (art. 18). A forma mais simples de
atender é na própria tela "meus dados":

| Código | Proposta                                                  |
| ------ | --------------------------------------------------------- |
| RF-15  | A pessoa logada corrige nome, WhatsApp e tipo de emprego. |
| RF-16  | A pessoa logada apaga a própria conta.                    |

## Em aberto

- Domínio do site e do Resend, do qual a fase 2 depende.
