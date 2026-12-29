# Spec: anúncios

- **Situação:** Proposta. Falta o acordo entre backend e frontend (PROJ-07).
- **Base:** [requisitos](../docs/01-requirements/opportunity.md),
  [regras](../docs/02-business-rules/opportunity.md) e
  [casos de uso](../docs/03-use-cases/opportunity.md).

## Rotas

| Método e URL                          | Quem             | Sucesso | Caso de uso |
| ------------------------------------- | ---------------- | ------- | ----------- |
| `GET /api/opportunities`              | Todos            | 200     | UC-07       |
| `POST /api/opportunities`             | Usuário          | 201     | UC-02       |
| `DELETE /api/opportunities/:id`       | Dono             | 204     | UC-06       |
| `POST /api/opportunities/:id/reports` | Todos (proposta) | 204     | UC-08       |
| `GET /api/me/opportunities`           | Usuário          | 200     | UC-05       |

As rotas da equipe estão na spec do [Mural de Pedidos](moderation.md). As de login e
"meus dados" ficam na spec de [conta](account.md).

## Valores fixos

| Campo      | Valores                                                             |
| ---------- | ------------------------------------------------------------------- |
| `type`     | `offer` (ofereço serviço), `request` (preciso de serviço)           |
| `category` | `construction`, `electrical`, `plumbing`, `painting`, `maintenance` |
| `status`   | `pending`, `approved`, `rejected`                                   |

## Enviar anúncio

`POST /api/opportunities`

| Campo             | Regra                                                       |
| ----------------- | ----------------------------------------------------------- |
| `type`            | Obrigatório, um dos valores fixos                           |
| `category`        | Obrigatório, um dos valores fixos                           |
| `title`           | Obrigatório, 5 a 80 caracteres                              |
| `description`     | Obrigatório, 10 a 500 caracteres                            |
| `publisherName`   | Obrigatório, 2 a 60 caracteres. Nome que aparece no anúncio |
| `whatsapp`        | Obrigatório, só dígitos com DDD, 10 ou 11                   |
| `whatsappConsent` | Obrigatório, precisa ser `true`                             |

Espaços no início e no fim são removidos antes de validar. O anúncio não tem bairro nem valor (proposta, RN-46). Campos desconhecidos, como `status` ou
`ownerId`, são ignorados.

```json
{
  "type": "offer",
  "category": "painting",
  "title": "Pintura de casas",
  "description": "Pinto paredes, portões e fachadas.",
  "publisherName": "Pessoa Exemplo",
  "whatsapp": "11900000000",
  "whatsappConsent": true
}
```

Resposta 201, o mesmo formato de cada item de `GET /api/me/opportunities`:

```json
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
```

## Ver o mural

`GET /api/opportunities?type=offer&category=painting&search=fachada&page=1`

| Parâmetro  | Regra                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------- |
| `type`     | Opcional, um dos valores fixos                                                            |
| `category` | Opcional, um dos valores fixos                                                            |
| `search`   | Opcional, até 80 caracteres. Procura no título e na descrição, sem diferenciar maiúsculas |
| `page`     | Opcional, inteiro a partir de 1. O padrão é 1                                             |

Cada página traz até 20 anúncios, dos aceitos mais recentemente para os mais antigos.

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
      "whatsappUrl": "https://wa.me/5511900000000?text=Ol%C3%A1!%20Vi%20no%20Empreitou%20que%20voc%C3%AA%20faz%20pintura.%20Podemos%20conversar%3F",
      "approvedAt": "2026-01-31T15:00:00.000Z"
    }
  ],
  "page": 1,
  "pageSize": 20,
  "total": 1
}
```

O mural não devolve `status`, dono nem o campo `whatsapp`. O número ainda pode ser lido dentro do
link: por isso o usuário precisa concordar antes.

### Link do WhatsApp

A API monta o link: `https://wa.me/55` + número + `?text=` + mensagem codificada com
`encodeURIComponent`.

| Tipo      | Mensagem                                                                                      |
| --------- | --------------------------------------------------------------------------------------------- |
| `offer`   | Olá! Vi no Empreitou que você faz pintura. Podemos conversar?                                 |
| `request` | Olá! Vi no Empreitou que você precisa de um serviço de pintura. Podemos conversar? (proposta) |

"Pintura" é trocada pelo nome da categoria em português.

## Meus anúncios

`GET /api/me/opportunities?page=1` devolve os anúncios do usuário, em qualquer situação, dos mais
novos para os mais antigos. O envelope é o do mural (`items`, `page`, `pageSize`, `total`), e cada
item tem o formato da resposta 201.

**Proposta (RN-45):** o item ganha `rejectionReason`, com o motivo da recusa ou `null`.

## Denunciar

`POST /api/opportunities/:id/reports`, com `reason` obrigatório de 5 a 300 caracteres. A equipe não
recebe a identidade de quem denunciou. É a última rota do MVP a ser feita.

**Proposta (RN-44):** a rota não exige login e tem limite de tentativas por IP. O IP serve só para esse
limite e não é salvo na denúncia.

```json
{ "reason": "O número não é da pessoa do anúncio." }
```

## Erros

Valem também para o Mural de Pedidos.

| Status | `code`                  | Quando                                                               |
| ------ | ----------------------- | -------------------------------------------------------------------- |
| 400    | `VALIDATION_ERROR`      | Campo, parâmetro ou `id` inválido                                    |
| 401    | `UNAUTHENTICATED`       | Sem login ou com a sessão vencida                                    |
| 403    | `FORBIDDEN`             | Não é da equipe, ou a origem da requisição não é permitida (API-10)  |
| 404    | `NOT_FOUND`             | Anúncio inexistente, de outra pessoa ou, ao denunciar, fora do mural |
| 409    | `INVALID_STATUS_CHANGE` | Aceitar o que não está em análise, ou recusar o que já foi recusado  |
| 429    | `TOO_MANY_REQUESTS`     | Muitas denúncias em pouco tempo (proposta, RN-44)                    |

O erro de validação acrescenta `fields` ao formato atual, para a tela mostrar a mensagem ao lado do
campo:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Confira os campos destacados.",
    "fields": [{ "field": "title", "message": "Escreva um título com pelo menos 5 letras." }]
  }
}
```

## Dados guardados

Nomes dos campos no código. A migration ativa o RLS nas duas tabelas (API-13).

**`Opportunity`**

| Campo                                               | Tipo                  | Observação                         |
| --------------------------------------------------- | --------------------- | ---------------------------------- |
| `id`                                                | UUID                  | Gerado pela API ou pelo banco      |
| `ownerId`                                           | UUID                  | Conta da sessão                    |
| `type`, `category`, `status`                        | Enum                  | Valores fixos acima                |
| `title`, `description`, `publisherName`, `whatsapp` | Texto                 | Limites acima                      |
| `whatsappConsentAt`                                 | Data e hora           | Quando o usuário concordou         |
| `createdAt`                                         | Data e hora           | Envio                              |
| `approvedAt`                                        | Data e hora ou `null` | Aceite. Ordena o mural             |
| `rejectionReason`                                   | Texto ou `null`       | Motivo da recusa (proposta, RN-45) |

**`Report`**

| Campo           | Tipo        | Observação                  |
| --------------- | ----------- | --------------------------- |
| `id`            | UUID        |                             |
| `opportunityId` | UUID        | Apagado junto com o anúncio |
| `reason`        | Texto       | Até 300 caracteres          |
| `createdAt`     | Data e hora |                             |

## O que testar

- Enviar: sucesso, categoria fora da lista, sem login, sem concordância e com `status` no body (é ignorado).
- Mural: não mostra anúncio em análise nem recusado, e filtros e busca funcionam juntos.
- Apagar: o dono consegue, e outra pessoa recebe 404.
- Link: número com 55, mensagem codificada e texto certo para cada tipo.
- Denunciar: anúncio fora do mural recebe 404.

## Em aberto

- Se a busca ignora acentos ("eletrica" encontra "elétrica"). Ajuda o público, mas exige um recurso
  a mais no banco.
- Backup dos anúncios.
