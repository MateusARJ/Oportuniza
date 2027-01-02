# Spec: Mural de Pedidos

O painel privado em que a equipe faz a triagem: decide se um pedido passa para o mural público.

- **Situação:** Proposta. Falta o acordo entre backend e frontend (PROJ-07).
- **Base:** [regras](../docs/02-business-rules/opportunity.md) RN-16 a RN-19 e
  [casos de uso](../docs/03-use-cases/opportunity.md) UC-03, UC-04 e UC-09.
- **Depende de:** login e papel de equipe, na spec de [conta](account.md). Valores fixos, códigos de erro e
  dados guardados estão na [spec de anúncios](opportunities.md), e o formato dos erros, na [spec de erros](errors.md).

## Rotas

| Método e URL                                     | O que faz                 | Sucesso | Caso de uso |
| ------------------------------------------------ | ------------------------- | ------- | ----------- |
| `GET /api/moderation/opportunities`              | Lista os pedidos          | 200     | UC-03       |
| `POST /api/moderation/opportunities/:id/approve` | Aceita                    | 204     | UC-04       |
| `POST /api/moderation/opportunities/:id/reject`  | Recusa ou retira do mural | 204     | UC-04       |
| `GET /api/moderation/reports`                    | Lista as denúncias        | 200     | UC-09       |

## Acesso

- Toda rota em `/api/moderation` passa pela mesma conferência, antes do controller: sem login
  recebe 401, e com login mas fora da equipe recebe 403. O caso de uso confere o papel de novo (API-04).
- O papel sai da sessão ou do banco. Esconder o painel na tela não protege os dados (WEB-06).
- As respostas levam `Cache-Control: no-store`, para um pedido não ficar guardado no navegador de um
  computador compartilhado.

## Ver os pedidos

`GET /api/moderation/opportunities?type=offer&category=painting&page=1`

`type`, `category` e `page` são opcionais e seguem as regras do mural público. Não há filtro de
situação: a rota devolve só o que está em análise, do mais antigo para o mais novo, até 20 por página.

```json
{
  "items": [
    {
      "id": "3f0c8a52-7d1e-4b0a-9c55-2f6f1f0f7a10",
      "type": "offer",
      "category": "painting",
      "title": "Pintura de casas",
      "description": "Pinto paredes, portões e fachadas.",
      "publisherName": "Pessoa Exemplo",
      "whatsapp": "11900000000",
      "status": "pending",
      "createdAt": "2026-01-31T12:00:00.000Z"
    }
  ],
  "page": 1,
  "pageSize": 20,
  "total": 1
}
```

`total` é a quantidade de pedidos esperando, já com os filtros. Sem pedidos, `items` vem vazio.

## Aceitar ou recusar

`approve` não tem body.

**Proposta (RN-45):** `reject` recebe `reason`, obrigatório, de 5 a 200 caracteres, que o dono vê em
"meus anúncios". Se a equipe não aprovar a proposta, `reject` também fica sem body.

```json
{ "reason": "Escolha a categoria certa e envie de novo." }
```

O pedido decidido sai desta lista na próxima consulta.

| Situação atual | `approve`                               | `reject`                               |
| -------------- | --------------------------------------- | -------------------------------------- |
| `pending`      | Vira `approved` e preenche `approvedAt` | Vira `rejected`                        |
| `approved`     | 409                                     | Vira `rejected` e sai do mural (RN-11) |
| `rejected`     | 409                                     | 409                                    |

Ao receber 409 ou 404, a tela avisa e recarrega a lista: alguém já decidiu ou o dono apagou o pedido.

## Ver as denúncias

É a última parte do painel a ser feita, junto com a rota de denunciar.

`GET /api/moderation/reports?page=1` devolve as denúncias de anúncios que ainda estão no mural
público, das mais antigas para as mais novas, no mesmo envelope (`items`, `page`, `pageSize`,
`total`). Cada item:

```json
{
  "id": "9b2d6c1e-0a4f-4c3b-8e77-51d0c2a4be31",
  "reason": "O número não é da pessoa do anúncio.",
  "createdAt": "2026-02-01T10:00:00.000Z",
  "opportunity": {
    "id": "3f0c8a52-7d1e-4b0a-9c55-2f6f1f0f7a10",
    "title": "Pintura de casas",
    "description": "Pinto paredes, portões e fachadas.",
    "publisherName": "Pessoa Exemplo"
  }
}
```

## O que testar

- Todas as rotas: visitante recebe 401, e usuário comum recebe 403.
- Lista: só pedidos em análise, do mais antigo para o mais novo, com os filtros.
- Aceitar: sai do Mural de Pedidos e aparece no mural público.
- Recusar: sai do Mural de Pedidos e não aparece no mural público.
- Decisão repetida: 409, sem mudar nada. Duas decisões ao mesmo tempo: só uma vale.

## Em aberto

- Se guardamos quem da equipe tomou cada decisão.
- Se a equipe precisa de uma lista dos pedidos já recusados.
