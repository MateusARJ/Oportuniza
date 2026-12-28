# Regras de negócio: conta

Partem dos [requisitos de conta](../01-requirements/account.md). Os dados pessoais têm regras
próprias em [privacy.md](privacy.md).

## Regras decididas

| Código | Regra                                                                                                | Origem       |
| ------ | ---------------------------------------------------------------------------------------------------- | ------------ |
| RN-20  | Há duas formas de entrar: Google (fase 1) e e-mail e senha (fase 2). O Supabase Auth cuida das duas. | RF-01        |
| RN-21  | Quando a sessão acaba ou a pessoa sai, ela precisa entrar de novo.                                   | RF-01, RF-14 |
| RN-22  | "Meus dados" mostra só os dados de quem está logado. Ninguém vê os de outra pessoa por ali.          | RF-13        |
| RN-23  | Fase 2: o login falho dá a mesma resposta para e-mail inexistente e senha errada.                    | API-08       |
| RN-25  | Fase 2: quem se cadastra com e-mail e senha confirma o e-mail antes de entrar.                       | RF-12        |
| RN-38  | A fase 2 só começa com domínio próprio verificado no Resend.                                         | RF-01        |

## Propostas

| Código | Proposta                                                                                              | Motivo                                                                                             |
| ------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| RN-24  | Cada e-mail tem uma conta só.                                                                         | Evita anúncios e dados divididos entre contas.                                                     |
| RN-26  | Quem usa Google e senha com o mesmo e-mail tem uma conta só.                                          | O Supabase Auth já une as formas de entrar com o mesmo e-mail e descarta a que não foi confirmada. |
| RN-27  | Fase 2: a senha tem de 8 a 64 caracteres, sem obrigar símbolo ou maiúscula.                           | Tamanho protege mais, e regra complicada atrapalha o público.                                      |
| RN-28  | O acesso dura 1 hora e é renovado sozinho. Depois de 30 dias sem usar o site, a pessoa entra de novo. | Quem usa o celular não precisa entrar toda hora.                                                   |
| RN-29  | O tipo de emprego usa as categorias do anúncio (RN-08) e é opcional.                                  | Um nome para cada coisa (PROJ-12), e quem contrata pode não ter um.                                |
| RN-30  | Toda conta nova é de usuário comum. O papel de equipe é dado direto no banco.                         | Ninguém vira equipe pela tela.                                                                     |
| RN-31  | O e-mail não é trocado pela tela no MVP.                                                              | A troca exige nova confirmação. O pedido é feito pelo canal de contato.                            |
| RN-32  | Várias tentativas de entrar ou cadastrar em pouco tempo são bloqueadas por alguns minutos.            | Dificulta adivinhar senha.                                                                         |

O WhatsApp e o nome da conta só preenchem o formulário do anúncio. Mudar a conta não altera anúncio
já enviado, porque ele passou pela triagem com aqueles dados.

**Sobre a RN-28:** os 30 dias são a validade do cookie, controlada pela nossa API, sem custo. No plano
gratuito, o Supabase não encerra a sessão por tempo: ela continua existindo lá até a pessoa sair, mas o
navegador já não tem mais o cookie.

## Em aberto

- Domínio do site e do Resend.
