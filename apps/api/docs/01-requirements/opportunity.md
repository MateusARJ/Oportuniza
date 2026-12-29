# Requisitos: anúncio

O que o sistema precisa fazer. Os limites e as permissões ficam nas
[regras de negócio](../02-business-rules/opportunity.md). No código, anúncio é `opportunity`.

## Quem usa

O piloto aceita só serviços de **construção e manutenção**. Outras áreas ficam para o futuro.

- **Visitante:** vê o mural e entra em contato, sem login.
- **Usuário:** entra com login e publica anúncios.
- **Equipe:** os administradores. Entra com login e decide o que aparece no mural.

## Os dois murais

| Mural                                | Quem vê                 | O que mostra                        |
| ------------------------------------ | ----------------------- | ----------------------------------- |
| **Mural de oportunidades** (público) | Todos, com ou sem login | Anúncios aceitos                    |
| **Mural de Pedidos** (privado)       | Só a equipe             | Anúncios em análise, para a triagem |

**Pedido** é o anúncio que ainda está em análise. Não é o mesmo que o tipo "preciso de serviço": os
dois tipos passam pela triagem. Quando o texto diz só "mural", é o público.

## Requisitos funcionais

| Código | Requisito                                                                                |
| ------ | ---------------------------------------------------------------------------------------- |
| RF-01  | O usuário entra no sistema com login ([conta](account.md)).                              |
| RF-02  | O usuário envia um anúncio do tipo "ofereço serviço" ou "preciso de serviço".            |
| RF-03  | O anúncio enviado fica em análise e aparece para a equipe.                               |
| RF-04  | A equipe aceita ou recusa o anúncio.                                                     |
| RF-05  | O anúncio aceito aparece no mural.                                                       |
| RF-06  | O usuário vê os próprios anúncios e a situação de cada um.                               |
| RF-07  | O usuário apaga o próprio anúncio. Não existe "encerrar".                                |
| RF-08  | O visitante vê, busca e filtra os anúncios do mural.                                     |
| RF-09  | O visitante chama o anunciante pelo WhatsApp, por um link `wa.me` com mensagem pronta.   |
| RF-10  | Um anúncio pode ser denunciado para a equipe. Faz parte do MVP e é o último a ser feito. |
| RF-11  | A equipe vê os pedidos no Mural de Pedidos, que é privado, e faz ali a triagem.          |

Exemplo do RF-09: "Olá! Vi no Empreitou que você faz pintura. Podemos conversar?"

## Requisitos não funcionais

| Código | Requisito                                                                                  |
| ------ | ------------------------------------------------------------------------------------------ |
| RNF-01 | Só a API acessa o banco de dados.                                                          |
| RNF-02 | Toda entrada é validada pela API antes de ser usada.                                       |
| RNF-03 | Cada pessoa só altera o que é seu; só a equipe aceita ou recusa.                           |
| RNF-04 | Erros internos e dados sigilosos não aparecem nas respostas.                               |
| RNF-05 | O sistema não coleta documentos, endereço completo nem dados bancários.                    |
| RNF-06 | Antes de enviar, o usuário é avisado de que o WhatsApp ficará público e concorda com isso. |

## Em aberto

- Página Sobre e termos de uso: estão na visão do produto, mas ainda sem requisito.

Quem pode denunciar e o motivo da recusa já têm proposta nas
[regras de negócio](../02-business-rules/opportunity.md) (RN-44 e RN-45).
