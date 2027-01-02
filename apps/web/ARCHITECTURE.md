# Arquitetura da web

React, TypeScript e Vite. O motivo está no
[ADR 0003](../../docs/02-architecture/decisions/adr/0003-frontend-react-typescript-vite.md). O que não
pode ser quebrado está no [RULES.md](RULES.md).

O projeto ainda não foi criado (#61). Esta é a organização combinada para ele.

## Pastas

| Pasta            | O que contém                                                            |
| ---------------- | ----------------------------------------------------------------------- |
| `src/pages`      | Uma tela por arquivo. Busca os dados e monta os componentes             |
| `src/components` | Peças usadas em mais de uma tela, como botão, campo e cartão de anúncio |
| `src/api`        | Chamadas à API. É o único lugar que usa `fetch`                         |
| `src/schemas`    | Schemas Zod dos formulários, com as mesmas regras da API (WEB-01)       |

Crie a pasta quando houver o primeiro arquivo dela (PROJ-02). Peça usada em uma tela só fica junto da tela.

## Fluxo de dados

```text
tela → schema (confere o formulário) → src/api → API
  ↑                                       ↓
  └────────── dados ou erro tratado ──────┘
```

- A tela não conhece URL nem status HTTP: `src/api` devolve os dados ou o erro com `code` e `message`.
- A sessão fica em cookie `HttpOnly`. O JavaScript não lê nem guarda token (WEB-03).
- Em desenvolvimento, o servidor da web repassa `/api` para `http://localhost:3333`.

## Ainda não decidido

- Navegação entre as telas.
- Como escrever os estilos. Depende do design system (#59).
