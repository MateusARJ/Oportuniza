# Casos de uso: anúncio

O passo a passo de cada operação. Os códigos RN estão nas
[regras de negócio](../02-business-rules/opportunity.md) e as rotas, nas
specs de [anúncios](../../specs/opportunities.md) e do [Mural de Pedidos](../../specs/moderation.md).

## Fluxo principal

```mermaid
sequenceDiagram
    actor U as Usuário
    actor E as Equipe
    actor V as Visitante
    participant A as API
    participant B as Banco

    U->>A: Envia o anúncio
    A->>A: Confere login, dados e concordância
    A->>B: Salva como "em análise"
    A-->>U: Anúncio recebido
    E->>A: Abre o Mural de Pedidos
    A->>A: Confere se é da equipe
    A-->>E: Pedidos em análise
    E->>A: Aceita o pedido
    A->>A: Confere se é da equipe
    A->>B: Muda para "aceito"
    V->>A: Abre o mural público
    A->>B: Busca só os aceitos
    A-->>V: Anúncios com o link do WhatsApp
    V->>U: Chama no WhatsApp, fora do sistema
```

## Erros comuns a todos

| Quando                                          | Resultado                |
| ----------------------------------------------- | ------------------------ |
| Os dados enviados são inválidos                 | Diz qual campo corrigir  |
| A operação exige login e a pessoa não entrou    | Pede para entrar         |
| A operação é da equipe e a pessoa não é         | Acesso negado            |
| O anúncio não existe ou a pessoa não pode vê-lo | "Anúncio não encontrado" |

Abaixo aparecem só os erros próprios de cada caso.

O UC-01 (Entrar) e os outros casos da conta estão em [account.md](account.md).

## UC-02: Enviar anúncio

- **Quem:** usuário com login. **Requisitos:** RF-02, RF-03, RNF-06.

1. O usuário preenche o anúncio e concorda que o WhatsApp ficará público.
2. A API confere os dados e a concordância.
3. A API define o dono pela sessão e a situação como em análise.
4. A API salva o anúncio e a data da concordância.
5. O usuário recebe o anúncio criado, com a situação "em análise".

**Erro:** sem a concordância, nada é salvo (RN-06).

## UC-03: Ver o Mural de Pedidos

- **Quem:** equipe. **Requisitos:** RF-03, RF-11.

1. A pessoa da equipe abre o Mural de Pedidos e, se quiser, filtra por tipo e categoria.
2. A API confere o papel dela. Visitante e usuário comum não recebem nenhum dado.
3. A API devolve os pedidos em análise, do mais antigo para o mais novo (RN-18), e quantos são.

**Sem pedidos:** a lista vem vazia. Não é erro.

## UC-04: Fazer a triagem de um pedido

- **Quem:** equipe. **Requisitos:** RF-04, RF-05, RF-11.

```mermaid
flowchart TD
    A[Pedido no Mural de Pedidos] --> B{Passa na lista de conferência?}
    B -- Sim --> C[Equipe aceita]
    B -- Não --> D[Equipe recusa]
    C --> E[Aparece no mural público]
    D --> F[Fica só em meus anúncios, como recusado]
```

1. A pessoa da equipe lê o pedido e segue a lista de conferência (RN-19, proposta).
2. Ela escolhe aceitar ou recusar. Ao recusar, escreve um motivo curto (RN-45, proposta).
3. A API confere o papel dela e a situação atual do pedido.
4. A API muda a situação. O pedido sai do Mural de Pedidos e, se foi aceito, entra no mural público.

**Erros:**

- Outra pessoa da equipe já decidiu: a API avisa e não altera nada. A conferência e a mudança
  acontecem juntas no banco, para duas decisões simultâneas não se sobreporem.
- O dono apagou o pedido durante a triagem: "Anúncio não encontrado".

## UC-05: Ver os próprios anúncios

- **Quem:** usuário com login. **Requisito:** RF-06.

1. O usuário abre "meus anúncios".
2. A API identifica o usuário pela sessão.
3. A API devolve os anúncios dele, em qualquer situação, do mais novo para o mais antigo. O recusado traz
   o motivo (RN-45, proposta).

## UC-06: Apagar o próprio anúncio

- **Quem:** dono do anúncio. **Requisito:** RF-07.

1. O usuário pede para apagar. A tela confirma antes de enviar.
2. A API confere se o anúncio é dele.
3. A API apaga o anúncio, que sai do mural na hora.

**Erro:** anúncio de outra pessoa recebe a mesma resposta de anúncio inexistente.

## UC-07: Ver o mural e chamar

- **Quem:** qualquer pessoa. **Requisitos:** RF-08, RF-09.

1. O visitante abre o mural e, se quiser, busca por texto ou filtra por tipo e categoria.
2. A API devolve só os anúncios aceitos, dos mais recentes para os mais antigos, em páginas.
3. Cada anúncio traz o link `wa.me` pronto.
4. O visitante toca no botão e o WhatsApp abre com a mensagem escrita.

**Sem resultado:** a lista vem vazia. Não é erro.

A conversa acontece fora do sistema: a API não a registra nem sabe se houve contratação.

## UC-08: Denunciar anúncio

- **Quem:** qualquer pessoa, sem login (proposta, RN-44). **Requisito:** RF-10, o último do MVP.

1. A pessoa escolhe denunciar e escreve o motivo.
2. A API confere se o anúncio está no mural.
3. A API registra a denúncia para a equipe. O anúncio continua no mural (RN-15).

**Erro:** muitas denúncias em pouco tempo: a API pede para tentar mais tarde (RN-44, proposta).

## UC-09: Ver denúncias

- **Quem:** equipe. **Requisito:** RF-10.

1. A pessoa da equipe abre as denúncias.
2. A API devolve as denúncias de anúncios que ainda estão no mural, com o motivo e o anúncio.
3. Se a denúncia procede, a equipe recusa o anúncio pelo UC-04 (RN-11). Ele sai do mural, e suas
   denúncias saem da lista.

**Em aberto:** como marcar uma denúncia que não procede. Sem isso, ela continua na lista.
