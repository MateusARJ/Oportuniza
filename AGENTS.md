# Oportuniza: guia para agentes

Mural de vagas e bicos com foco em infraestrutura civil. É um projeto de extensão, feito por
uma equipe em aprendizado: prefira código simples e explique as decisões.

**Leia `RULES.md` antes de qualquer alteração**, além do `RULES.md` do app em que for trabalhar.
Se algo quebrar uma regra, pare e avise.

## Mapa

- `apps/api`: backend (Node.js, TypeScript, Express). Leia `apps/api/AGENTS.md`.
- `apps/web`: frontend, stack a definir. Leia `apps/web/AGENTS.md`.
- `docs`: produto, arquitetura, specs, comunidade e apresentação. Comece por `docs/README.md`.
- `CONTRIBUTING.md`: branches, commits e pull requests.

## Ainda não decidido

- Stack do frontend.
- Autenticação: provedor e fluxo. A sessão em cookie `HttpOnly` já é regra (API-09).
- Moderação, expiração e encerramento de oportunidades (issues #3 e #5).

O planejamento está nas issues do GitHub, reunidas no épico #16. Consulte a issue relacionada antes
de implementar (`gh issue view <numero>`). Se ela divergir do `RULES.md`, avise.

Se a tarefa depender de um destes itens, pergunte antes de escolher ou instalar algo.
Quando a equipe decidir, atualize esta lista.

## Como trabalhar

- Considere `docs/01-product/evaluation-criteria.md` ao planejar ou priorizar. Se a tarefa não
  sustenta nenhum critério, diga isso antes de começar.
- Antes de implementar uma funcionalidade, leia a spec em `docs/03-specs`. Se não existir, avise.
- Nunca invente dado da comunidade, entrevista, parceria, número ou resultado. O que está como
  **A preencher** só é preenchido com informação dada pela equipe.
- Altere só o app da tarefa e avise se precisar mexer na raiz.
- Mudança em rota ou formato de JSON afeta o frontend: destaque-a na resposta.
- Não leia o `.env`. Use `.env.example`.

## Git e GitHub

Siga **exatamente** a seção 5 do `RULES.md`, mesmo que o seu padrão seja outro.

- Só crie issue, branch, commit, push ou pull request quando a pessoa pedir. Ao terminar uma
  tarefa, ofereça o próximo passo.
- Antes de commitar, veja a branch atual, `git status` e `git diff`. Se estiver na `main` ou na
  `development`, crie a branch da tarefa primeiro.
- Inclua no commit só os arquivos da tarefa. Se houver mudanças que não são suas, avise.
- A branch não leva o número da issue. Se não souber qual é ao abrir o PR, pergunte. Não invente.
- Use os templates de `.github` e escreva só o que foi feito de fato: não marque item do checklist
  que não verificou.
- Não faça merge nem aprove pull request.

### Skills

Ficam em `.agents/skills/<nome>/SKILL.md`. Quando o pedido corresponder a uma delas, leia o arquivo
e siga os passos, mesmo que a sua ferramenta não a carregue sozinha.

| Skill               | Quando usar                                         |
| ------------------- | --------------------------------------------------- |
| `issue-creator`     | Registrar uma tarefa ou um erro                     |
| `new-task`          | Começar uma tarefa em uma branch nova               |
| `commit-creator`    | Commitar as mudanças                                |
| `newchanges-review` | Atualizar a branch com a `development`              |
| `control-review`    | Procurar erros e quebras de regra, sem alterar nada |
| `pr-creator`        | Enviar a branch e abrir o pull request              |

## Verificação

Rode na raiz antes de dizer que terminou:

```bash
npm run check
```

O comando confere formatação, lint (inclusive as camadas), tipos, testes e build. Se algo
falhar, corrija a causa: não desative regras nem remova testes. Para formatar, use
`npm run format`.
