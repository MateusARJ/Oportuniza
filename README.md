# Oportuniza

Projeto de extensão: um mural de vagas e bicos com foco em infraestrutura civil.

## Estrutura

```text
apps/
  api/   Backend: Node.js, TypeScript e Express (MVC + Clean Architecture)
  web/   Frontend: stack a definir
docs/    Produto e arquitetura
```

## Como rodar

Requer Node.js 22.13 ou superior.

```bash
npm install
npm run dev:api
```

A API sobe em `http://localhost:3333/api`. Confira com `GET /api/health`.
Para mudar a configuração, copie `apps/api/.env.example` para `apps/api/.env`.

## Comandos

| Comando             | O que faz                        |
| ------------------- | -------------------------------- |
| `npm run dev:api`   | Inicia a API com recarregamento  |
| `npm run check`     | Roda todas as verificações do CI |
| `npm test`          | Roda os testes                   |
| `npm run lint`      | Verifica o código e as camadas   |
| `npm run typecheck` | Verifica os tipos                |
| `npm run format`    | Formata os arquivos              |
| `npm run build`     | Gera a versão de produção        |

## Documentação

- [Documentação do projeto](docs/README.md) e [critérios de avaliação](docs/01-product/evaluation-criteria.md)
- [Regras do projeto](RULES.md), [da API](apps/api/RULES.md) e [do frontend](apps/web/RULES.md)
- [Arquitetura da API](apps/api/ARCHITECTURE.md) e [suas regras de negócio e casos de uso](apps/api/docs/)
- [Como contribuir](CONTRIBUTING.md)
- [Guia para agentes de IA](AGENTS.md)
