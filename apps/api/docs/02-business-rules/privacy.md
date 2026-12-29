# Dados pessoais e LGPD

Que dados guardamos, para quê e o que a pessoa pode fazer com eles. Atende ao RNF-07 e à PROJ-03.

**Este documento organiza o trabalho da equipe e não é parecer jurídico.** O texto final do aviso de
privacidade precisa ser revisado com o orientador.

## Antes de cadastrar pessoas reais

- **Responsável pelos dados:** a equipe, em caráter **provisório**, até o orientador confirmar.
- **Até essa confirmação, só dados fictícios.** Nenhum morador real é cadastrado (RN-39).

## O que guardamos

| Dado                    | Para quê                                                   | Quem vê                                                 |
| ----------------------- | ---------------------------------------------------------- | ------------------------------------------------------- |
| Nome                    | Identificar a conta e preencher o anúncio                  | A pessoa. No anúncio aceito, todos                      |
| E-mail                  | Entrar. Na fase 2, confirmar a conta e criar senha nova    | Só a pessoa                                             |
| WhatsApp                | Preencher o anúncio                                        | A pessoa. No pedido, a equipe. No anúncio aceito, todos |
| Tipo de emprego         | Preencher a categoria do anúncio                           | Só a pessoa                                             |
| Senha (fase 2)          | Entrar                                                     | Ninguém: o Supabase Auth guarda só o hash               |
| Identificador do Google | Reconhecer a conta no próximo login. Fica no Supabase Auth | Ninguém                                                 |
| Datas dos aceites       | Provar que a pessoa foi avisada e concordou                | Só a pessoa                                             |

Do Google, o Empreitou usa só nome, e-mail e identificador. **Atenção:** o Supabase Auth guarda, na área
dele, o perfil que o Google envia, o que pode incluir o endereço da foto. Também guarda o IP de cada
sessão. Não usamos nem mostramos esses dados, mas o aviso de privacidade precisa citá-los.

**Nunca coletamos:** CPF ou outro documento, endereço completo e dado bancário (RNF-05). Também não
pedimos dado sensível, como saúde, religião ou raça.

## Dois avisos separados

| Quando                 | O que a pessoa lê e aceita                                            |
| ---------------------- | --------------------------------------------------------------------- |
| No cadastro            | O aviso de privacidade: que dados guardamos e para quê                |
| Ao enviar cada anúncio | Que o nome e o WhatsApp **daquele anúncio** ficarão públicos (RNF-06) |

Criar a conta não torna nada público. A caixa de aceite nunca vem marcada.

## Com quem os dados são compartilhados

| Serviço  | O que recebe                                                           | Quando                 |
| -------- | ---------------------------------------------------------------------- | ---------------------- |
| Supabase | Todos os dados da conta e dos anúncios: é onde ficam o login e o banco | Fase 1                 |
| Google   | Sabe que a pessoa entrou no Empreitou                                  | Fase 1                 |
| Resend   | O e-mail da pessoa e a mensagem enviada                                | Fase 2                 |
| WhatsApp | O contato de quem toca no botão, fora do nosso sistema                 | Ao chamar o anunciante |

## O que a pessoa pode pedir

| Direito (LGPD, art. 18)                   | Como atendemos                                        | Situação         |
| ----------------------------------------- | ----------------------------------------------------- | ---------------- |
| Saber e ver os dados que temos            | "Meus dados" (RF-13)                                  | Requisito        |
| Corrigir                                  | "Meus dados" (RF-15). O e-mail, pelo canal de contato | Proposta         |
| Apagar os dados e retirar o consentimento | Apagar o anúncio (RF-07) ou a conta (RF-16)           | RF-16 é proposta |
| Saber com quem compartilhamos             | Aviso de privacidade, com a tabela acima              | A escrever       |
| Levar os dados para outro serviço         | Pelo canal de contato                                 | Proposta         |

## Regras

| Código | Regra                                                                                                    | Situação |
| ------ | -------------------------------------------------------------------------------------------------------- | -------- |
| RN-33  | Sem aceitar o aviso de privacidade, a conta não é criada.                                                | Proposta |
| RN-34  | Guardamos a data e a versão do aviso aceito. Se o aviso mudar, pedimos de novo.                          | Proposta |
| RN-35  | Apagar a conta apaga os dados, os anúncios e as denúncias deles, sem cópia no sistema.                   | Proposta |
| RN-36  | E-mail, telefone, senha e token não aparecem em log.                                                     | API-08   |
| RN-37  | Testes, exemplos e prints usam só dados fictícios.                                                       | PROJ-03  |
| RN-39  | Nenhuma pessoa real é cadastrada até o orientador confirmar o responsável pelos dados.                   | Decidida |
| RN-40  | Só maiores de 18 anos criam conta. A pessoa declara isso no cadastro, sem informar a data de nascimento. | Proposta |
| RN-41  | O canal de contato sobre dados é um e-mail próprio do projeto, nunca o de um integrante.                 | Proposta |

## Em aberto

- Base legal de cada uso. Definir com o orientador.
- Confirmação do orientador sobre quem responde pelos dados.
- Por quanto tempo manter contas sem uso e o que acontece com os dados quando o projeto terminar.
- Em que país o Supabase guarda o banco. Se for fora do Brasil, o aviso precisa informar.
- Backup dos anúncios: se teremos, onde fica e por quanto tempo mantém um dado já apagado.
- O que fazer e a quem avisar se houver vazamento.
