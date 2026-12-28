# Regras de negócio: anúncio

Limites e permissões que valem sempre, em qualquer tela ou rota. Partem dos
[requisitos](../01-requirements/opportunity.md).

## Situação do anúncio

| Situação   | No código  | Quem vê           |
| ---------- | ---------- | ----------------- |
| Em análise | `pending`  | O dono e a equipe |
| Aceito     | `approved` | Todos, no mural   |
| Recusado   | `rejected` | O dono e a equipe |

```mermaid
stateDiagram-v2
    state "Em análise" as pending
    state "Aceito" as approved
    state "Recusado" as rejected
    [*] --> pending: usuário envia
    pending --> approved: equipe aceita
    pending --> rejected: equipe recusa
    approved --> rejected: equipe retira (proposta, RN-11)
```

O dono pode apagar o anúncio em qualquer situação. Apagar não é uma situação: o anúncio deixa de
existir (RN-12, proposta).

## Quem pode fazer o quê

| Ação                      | Visitante        | Usuário        | Equipe         |
| ------------------------- | ---------------- | -------------- | -------------- |
| Ver o mural e chamar      | Sim              | Sim            | Sim            |
| Enviar anúncio            | Não              | Sim            | Em aberto      |
| Ver o Mural de Pedidos    | Não              | Não            | Sim            |
| Ver anúncio fora do mural | Não              | Só os próprios | Sim            |
| Apagar anúncio            | Não              | Só os próprios | Só os próprios |
| Aceitar ou recusar        | Não              | Não            | Sim            |
| Denunciar                 | Proposta (RN-44) | Sim            | Sim            |
| Ver denúncias             | Não              | Não            | Sim            |

## Regras decididas

| Código | Regra                                                                                           | Origem           |
| ------ | ----------------------------------------------------------------------------------------------- | ---------------- |
| RN-01  | Todo anúncio é de um tipo: "ofereço serviço" (`offer`) ou "preciso de serviço" (`request`).     | RF-02            |
| RN-02  | Todo anúncio novo começa em análise. Quem envia não escolhe a situação.                         | RF-03            |
| RN-03  | Só anúncio aceito aparece no mural, na busca e nos filtros.                                     | RF-05            |
| RN-04  | Só a equipe aceita ou recusa.                                                                   | RF-04, RNF-03    |
| RN-05  | O usuário só vê a lista dos próprios anúncios e só apaga o que é seu.                           | RF-06, RF-07     |
| RN-06  | Sem concordar que o WhatsApp ficará público, o anúncio não é enviado.                           | RNF-06           |
| RN-07  | O anúncio não tem campo para documento, endereço completo nem dado bancário.                    | RNF-05           |
| RN-16  | Só a equipe acessa o Mural de Pedidos. O usuário acompanha o próprio pedido em "meus anúncios". | RF-06, RF-11     |
| RN-17  | O Mural de Pedidos mostra só o que está em análise. Depois da decisão, o pedido sai dele.       | RF-03, RF-11     |
| RN-42  | O piloto aceita só serviços de construção e manutenção.                                         | Escopo do piloto |
| RN-43  | O dono apaga o anúncio quando não precisa mais dele. Não existe a situação "encerrado".         | RF-07            |

## Propostas

Os requisitos não dizem, mas o código precisa saber. A equipe aprova, muda ou recusa cada uma.

| Código | Proposta                                                                                          | Motivo                                                                 |
| ------ | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| RN-08  | A categoria é uma destas: construção, elétrica, hidráulica, pintura ou manutenção.                | Detalha o escopo do piloto (RN-42).                                    |
| RN-09  | Título de 5 a 80 caracteres, descrição de 10 a 500 e nome de 2 a 60.                              | A API-03 exige limites de tamanho.                                     |
| RN-10  | WhatsApp com DDD, 10 ou 11 dígitos.                                                               | É o formato de telefone do contrato.                                   |
| RN-11  | A equipe pode recusar um anúncio já aceito, que sai do mural. Um recusado não volta a ser aceito. | Sem isso, uma denúncia não teria efeito.                               |
| RN-12  | Apagar remove o anúncio e suas denúncias do banco, sem guardar cópia.                             | Guardamos só o dado necessário (PROJ-03).                              |
| RN-13  | Anúncio enviado não é editado. Para corrigir, o usuário apaga e envia outro.                      | Não há requisito de edição, e editar após o aceite burlaria a análise. |
| RN-14  | Só anúncio aceito pode ser denunciado.                                                            | Os outros não são públicos.                                            |
| RN-15  | Denúncia não tira o anúncio do mural sozinha: a equipe decide.                                    | Evita que alguém derrube o anúncio de outra pessoa.                    |
| RN-18  | O pedido mais antigo aparece primeiro na triagem.                                                 | Ninguém fica esquecido na fila.                                        |
| RN-19  | A triagem segue a lista de conferência abaixo.                                                    | Todos da equipe decidem do mesmo jeito.                                |
| RN-44  | Qualquer visitante pode denunciar, sem login, com limite de tentativas.                           | Quem vê um golpe nem sempre tem conta.                                 |
| RN-45  | Ao recusar, a equipe escreve um motivo curto, que o dono vê em "meus anúncios".                   | A pessoa sabe o que corrigir.                                          |
| RN-46  | O anúncio não tem bairro nem valor no MVP.                                                        | Formulário mais curto (PROJ-02).                                       |

### Lista de conferência da triagem (RN-19)

O pedido passa se todas as respostas forem "sim":

1. É um serviço de construção, elétrica, hidráulica, pintura ou manutenção?
2. Dá para entender o que é oferecido ou pedido?
3. O tipo e a categoria combinam com o texto?
4. O texto está livre de documento, endereço completo e dado bancário?
5. O texto está livre de ofensa, discriminação e sinal de golpe, como pedir pagamento adiantado?

Quem decide é uma pessoa: a API não aceita nem recusa sozinha.

## Em aberto

- Se quem é da equipe também publica anúncios e, se sim, se pode aceitar o próprio.
- Limite de anúncios por usuário, contra spam.
- Se o anúncio expira sozinho depois de um tempo.
- Backup dos anúncios.
