# Spec: erros, origem e limite de tentativas

A base que todas as rotas usam. Não cria rota nova.

- **Situação:** Aprovada pelo backend em 29/12/2026. Falta o
  acordo de quem fará o frontend (PROJ-07).
- **Issue:** #51.
- **Base:** regras [API-03, API-06, API-07 e API-10](../RULES.md) e RN-44 das
  [regras de anúncio](../docs/02-business-rules/opportunity.md).

## Formato do erro

```json
{ "error": { "code": "NOT_FOUND", "message": "Recurso não encontrado" } }
```

A tela decide o que fazer pelo `code`, que não muda. A `message` pode ser mostrada à pessoa.

| Status | `code`              | Quando                                                                               |
| ------ | ------------------- | ------------------------------------------------------------------------------------ |
| 400    | `BAD_REQUEST`       | JSON malformado. Body acima de 100 KB usa o mesmo `code`, com status 413 (já existe) |
| 400    | `VALIDATION_ERROR`  | Campo, parâmetro ou `id` inválido                                                    |
| 401    | `UNAUTHENTICATED`   | Sem login ou com a sessão encerrada                                                  |
| 403    | `FORBIDDEN`         | Sem permissão, ou origem não permitida                                               |
| 404    | `NOT_FOUND`         | Rota ou registro inexistente (já existe)                                             |
| 409    | Definido pela rota  | A situação atual não permite, como em `INVALID_STATUS_CHANGE`                        |
| 429    | `TOO_MANY_REQUESTS` | Passou do limite de tentativas                                                       |
| 500    | `INTERNAL_ERROR`    | Erro inesperado. O detalhe fica só no log (já existe)                                |

Uma rota pode ter um `code` mais específico com o mesmo status, como `ACCOUNT_NOT_FOUND` (404). Ele fica
na spec da rota.

### Erro de validação

Acrescenta `fields`, para a tela mostrar a mensagem ao lado do campo:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Confira os campos destacados.",
    "fields": [{ "field": "title", "message": "Escreva um título com pelo menos 5 letras." }]
  }
}
```

- `field` é o nome do campo no JSON ou do parâmetro na URL.
- Todos os campos com problema vêm juntos, com uma mensagem para cada um.
- A mensagem é escrita por nós, em português, e diz como corrigir. Nenhuma repete o valor enviado.
- Campo desconhecido é descartado, sem erro.
- `fields` só aparece em `VALIDATION_ERROR`.

## Origem da requisição

`WEB_ORIGINS` lista os endereços do site, separados por vírgula. Em desenvolvimento, o padrão é
`http://localhost:5173`. Em produção ela é obrigatória, e a API não inicia sem ela.

- `GET`, `HEAD` e `OPTIONS` não passam por esta conferência, porque não alteram dados.
- Os outros métodos precisam do cabeçalho `Origin` com um endereço exatamente igual a um da lista. Outra
  origem, ou nenhuma, recebe 403 antes de o body ser lido.
- O navegador envia `Origin` sozinho. No Postman ou no `curl`, é preciso acrescentar o cabeçalho.
- O CORS usa a mesma lista e permite cookies. Ele é necessário porque site e API ficarão em endereços
  diferentes (`exemplo.com.br` e `api.exemplo.com.br`).

## Limite de tentativas

A contagem é por IP, a cada minuto, e separada em cada rota. A requisição que passa do limite recebe 429,
com o cabeçalho `Retry-After` dizendo quantos segundos esperar.

| Rota                                  | Limite por minuto | Issue que aplica |
| ------------------------------------- | ----------------- | ---------------- |
| `POST /api/auth/google/sign-in`       | 30                | #52              |
| `POST /api/auth/google/sign-up`       | 30                | #52              |
| `POST /api/opportunities/:id/reports` | 10                | #72              |

O login tem limite maior porque não há senha para adivinhar, e muitas pessoas podem entrar juntas pelo
mesmo Wi-Fi. A denúncia não exige login e é mais fácil de abusar.

- A #51 entrega o limite pronto e testado. Cada rota o aplica quando for criada.
- A contagem fica na memória: zera quando a API reinicia e vale para um servidor só. Basta para o piloto.
- Pessoas no mesmo Wi-Fi costumam ter o mesmo IP e dividem o limite.
- Na publicação (#69), é preciso configurar o `trust proxy` do Express conforme a hospedagem. Sem isso,
  todas as pessoas parecem ter o mesmo IP.

## Fora desta spec

Gravar e ler os cookies da sessão fica na [spec de conta](account.md) e será feito com o login (#52).

## O que testar

- Validação: 400 com todos os campos inválidos em `fields`, e campo desconhecido descartado.
- 401, 403 e 409: status e `code` certos, no formato padrão.
- Origem: permitida passa; outra origem e nenhuma recebem 403; `GET` sem `Origin` funciona.
- CORS: só a origem da lista recebe a permissão, nunca `*`.
- Limite: a requisição acima do limite recebe 429 com `Retry-After`, e outra rota não é afetada.
- Erro inesperado: 500 genérico, sem a mensagem original.
- Configuração: em produção, a API não inicia sem `WEB_ORIGINS`.
