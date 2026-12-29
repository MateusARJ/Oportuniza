# Casos de uso: conta

O passo a passo de cada operação. Os códigos RN estão nas [regras de conta](../02-business-rules/account.md)
e em [dados pessoais](../02-business-rules/privacy.md); as rotas, na [spec](../../specs/account.md).

## Entrar ou cadastrar

```mermaid
flowchart TD
    A[Pessoa abre uma área que exige login] --> B{A sessão ainda vale?}
    B -- Sim --> C[Continua logada]
    B -- Não --> D{Já tem conta?}
    D -- Sim --> E[ENTRAR]
    D -- Não --> F[CADASTRAR]
    E --> G[Google ou e-mail e senha]
    F --> H[Google ou e-mail e senha]
    H --> I[Preenche o formulário e aceita o aviso]
    I --> J{Usou Google?}
    J -- Sim --> C
    J -- Não --> K[Confirma o e-mail]
    K --> E
    G --> C
```

Na **fase 1** só existe o caminho do Google. O de e-mail e senha entra na **fase 2**.

## UC-01: Entrar

- **Quem:** quem já tem conta, inclusive a equipe. **Requisito:** RF-01.

1. A pessoa toca em entrar com Google. Na fase 2, também pode digitar e-mail e senha.
2. A API confere os dados e se a pessoa já tem conta no Empreitou.
3. O Supabase Auth cria a sessão, e a API a guarda em cookies protegidos (API-09).

**Erros:**

- Entrou com Google sem ter conta: a tela oferece o cadastro. A API confere isso antes de chamar o
  Supabase, e nada é salvo.
- Fase 2, e-mail ou senha errados: uma mensagem só, sem dizer qual (RN-23).
- Fase 2, e-mail ainda não confirmado: a pessoa só recebe esse aviso, com um novo link, se a senha estiver certa.

## UC-10: Cadastrar

- **Quem:** quem não tem conta. **Requisito:** RF-12.

1. A pessoa escolhe Google. Na fase 2, também pode escolher e-mail e senha.
2. Com Google, o nome e o e-mail já vêm preenchidos.
3. Ela completa o formulário e aceita o aviso de privacidade (RN-33).
4. A API valida os dados e cria a conta de usuário comum (RN-30).
5. Com Google, a pessoa já entra. Com e-mail (fase 2), recebe um link e entra depois de confirmar (RN-25).

**Erros:**

- Fase 2, e-mail já cadastrado: a tela mostra a mesma mensagem de sempre ("confira seu e-mail"). Assim
  ninguém descobre quem tem conta.
- Google de quem já tem conta: a tela avisa e oferece entrar.

## UC-11: Continuar logado

- **Quem:** pessoa logada. **Regra:** RN-28.

1. O acesso curto vence.
2. A tela pede a renovação, e a API envia o refresh token do cookie ao Supabase Auth.
3. O Supabase devolve dois tokens novos, e a API troca os cookies.

Cada refresh token é feito para um uso. O Supabase tolera a repetição em casos como falha de rede e, fora
deles, encerra a sessão inteira, porque o token pode ter sido roubado.

**Erro:** sessão encerrada ou refresh token inválido. A API limpa os cookies, e a pessoa volta para **Entrar**.

## UC-12: Sair

- **Quem:** pessoa logada. **Requisito:** RF-14.

1. A pessoa escolhe sair.
2. O Supabase Auth encerra a sessão daquele aparelho, e a API limpa os cookies. Outros aparelhos
   continuam logados.

## UC-13: Ver meus dados

- **Quem:** pessoa logada. **Requisito:** RF-13.

1. A pessoa abre "meus dados".
2. A API identifica a conta pela sessão, nunca por um id enviado.
3. A API devolve nome, e-mail, WhatsApp, tipo de emprego e data do aceite.

## UC-14: Corrigir meus dados (proposta)

- **Quem:** pessoa logada. **Requisito:** RF-15.

1. A pessoa muda nome, WhatsApp ou tipo de emprego.
2. A API valida e salva. Anúncios já enviados não mudam.

## UC-15: Apagar minha conta (proposta)

- **Quem:** pessoa logada. **Requisito:** RF-16.

1. A tela explica que a conta e os anúncios serão apagados e pede confirmação.
2. A API apaga a conta, os anúncios e as denúncias deles de uma vez (RN-35).
3. A API remove o usuário no Supabase Auth e limpa os cookies. Os anúncios saem do mural na hora.

## UC-16: Criar senha nova (fase 2)

- **Quem:** quem esqueceu a senha. **Requisito:** RF-17.

1. A pessoa informa o e-mail. A resposta é a mesma, exista a conta ou não.
2. Se a conta existe, ela recebe um link que vale por pouco tempo e uma vez só.
3. Ela cria a senha nova. As sessões antigas deixam de valer.
