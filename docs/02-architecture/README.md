# Arquitetura

```text
Navegador → apps/web (React) → HTTP/JSON → apps/api (Express) → PostgreSQL (Supabase)
```

- O frontend só conversa com a API; só a API acessa o banco.
- As camadas da API estão no [ARCHITECTURE.md](../../apps/api/ARCHITECTURE.md) e nas [regras](../../apps/api/RULES.md).
- O formato do contrato entre os dois está no [RULES.md](../../RULES.md), seção 2.

## Decisões (ADR)

Um ADR registra uma decisão difícil de reverter, com o motivo. Escolha simples não precisa de um.

| ADR                                                           | Decisão                                 | Situação |
| ------------------------------------------------------------- | --------------------------------------- | -------- |
| [0001](decisions/adr/0001-monorepo-and-api-architecture.md)   | Monorepo e API em Clean Architecture    | Proposta |
| [0002](decisions/adr/0002-supabase-postgresql-with-prisma.md) | PostgreSQL no Supabase com Prisma 7     | Proposta |
| [0003](decisions/adr/0003-frontend-react-typescript-vite.md)  | React, TypeScript e Vite                | Proposta |
| [0004](decisions/adr/0004-supabase-auth-with-google.md)       | Login só com Google, pelo Supabase Auth | Proposta |

Para criar outro, copie o [modelo](decisions/adr/0000-template.md) e use o próximo número. O ADR
passa a **Aceita** quando o grupo aprova o PR. Depois disso ele não é reescrito: se a decisão mudar,
crie um novo e marque o antigo como **Substituída**.
