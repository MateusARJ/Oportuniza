# API

Antes de contribuir, leia as [regras da API](RULES.md).

Backend em Node.js, TypeScript e Express, organizado em MVC + Clean Architecture.

## Documentação

- [Arquitetura](ARCHITECTURE.md): camadas e fluxo de uma requisição.
- [Docs](docs/): requisitos, regras de negócio e casos de uso.
- [Specs](specs/): contrato de cada rota antes do código.

## Convenções

- Arquivos em `kebab-case`, classes em `PascalCase`.
- Importações relativas terminam em `.js`, mesmo em arquivos `.ts` (exigência do ESM no Node).
- Erros esperados estendem `AppError`; o status HTTP é mapeado em `error-handler.ts`.
- Entrada: valide com `parseInput` e um schema Zod, com a mensagem de cada campo em português.
- Rota com limite de tentativas: use `limitRequests`, uma chamada para cada rota.
- Variável de ambiente nova: inclua em `infrastructure/config/env.ts` e em `.env.example`.
- Testes de regra em `tests/unit`, testes de rota em `tests/integration`.
- Apague o `.gitkeep` ao criar o primeiro arquivo da pasta.

## Formato de erro

```json
{ "error": { "code": "NOT_FOUND", "message": "Recurso não encontrado" } }
```

Os códigos e o erro de validação estão na [spec de erros](specs/errors.md).

## Testar uma rota pelo Postman ou `curl`

Rotas que alteram dados só aceitam os endereços de `WEB_ORIGINS`. Fora do navegador, acrescente o
cabeçalho `Origin: http://localhost:5173`. Sem ele, a resposta é 403.

## Banco de dados

PostgreSQL no Supabase, com Prisma 7. Para configurar:

1. Crie um projeto de desenvolvimento **só seu** no Supabase. Em um banco compartilhado, a
   migration de uma pessoa pode conflitar com a de outra ou pedir para apagar os dados.
2. Em **Connect**, copie a URL do **Session pooler** (porta 5432).
3. Copie `.env.example` para `.env` e preencha `DATABASE_URL`. Se a senha tiver caracteres
   especiais, codifique-os (`@` vira `%40`).
4. Desative a **Data API** nas configurações do projeto. O acesso passa todo por esta API, e
   assim as tabelas criadas pelo Prisma não ficam expostas pela API pública do Supabase.

| Comando (na raiz)                     | O que faz                                      |
| ------------------------------------- | ---------------------------------------------- |
| `npm run db:migrate -- --name <nome>` | Cria e aplica a migration e atualiza o client  |
| `npm run db:generate`                 | Só atualiza o client, por exemplo após um pull |
| `npm run db:studio`                   | Abre o visualizador de dados                   |

Ao criar uma tabela, a migration também precisa ativar o RLS (regra API-13):

1. `npm run db:migrate -- --create-only --name <nome>` gera o SQL sem aplicar.
2. Acrescente o `ENABLE ROW LEVEL SECURITY` no arquivo gerado.
3. `npm run db:migrate` aplica.

Faça commit da pasta `prisma/migrations`. Nunca altere uma migration que já está na `development`.
