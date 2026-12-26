---
name: newchanges-review
description: Atualiza a branch atual com a origin/development por merge, analisando conflitos antes de mexer em qualquer arquivo. Use antes de abrir um PR ou quando a branch estiver atrasada.
---

# Atualizar a branch com a development

O merge da `origin/development` **não** coloca mudanças de outras pessoas no seu PR: o que já está
na `development` não aparece no diff. O risco vem de commits que ainda não estão nela, e o passo 3
verifica isso.

Sempre use merge. Nunca use `rebase`, `push --force` ou `pull` de outra branch de tarefa.

## 1. Preparar

1. Pare se a branch for `main` ou `development`, ou se `git status --short` não estiver vazio.
   Ofereça a skill `commit-creator`; não use `stash` por conta própria.
2. `git fetch origin --prune`. Se falhar, pare.
3. `git rev-list --count HEAD..origin/development`. Se for 0, a branch já está atualizada: informe e
   termine.

## 2. Ver o que vai chegar

- `git log --oneline --no-merges HEAD..origin/development`
- `git diff --stat HEAD...origin/development`

Destaque mudanças em contrato, `schema.prisma`, migrations, dependências e regras do projeto.

## 3. Conferir o que é seu

Rode `git log --format="%h %an %s" --no-merges origin/development..HEAD`. Se houver commit que não
é da tarefa, **pare**: a branch provavelmente saiu de outra branch de tarefa e o PR levaria o
trabalho dela. Explique e sugira esperar o outro PR entrar ou refazer a branch com a `new-task`.

## 4. Simular

```bash
git merge-tree --write-tree --name-only HEAD origin/development
```

O comando não altera nenhum arquivo. Saída 0: sem conflito. Saída 1: há conflito, com a lista dos
arquivos. Outro valor é falha do comando: pare.

Mostre o resumo dos passos 2 a 4 e **espere a confirmação** para continuar.

## 5. Atualizar

```bash
git merge --no-ff --no-commit origin/development
```

Se houver conflito, para cada arquivo:

- Explique o que cada lado queria e proponha uma versão que mantenha as duas intenções.
- Se elas se contradizem, pergunte. Não escolha um lado inteiro com `--ours` ou `--theirs`.
- `package-lock.json`: resolva os `package.json` e rode `npm install`.
- Migration: nunca edite a que veio da `development`. Se a sua altera a mesma tabela, pare e
  explique; ela pode precisar ser refeita.

Para desistir, `git merge --abort` volta ao estado anterior.

## 6. Conferir e concluir

1. Rode `npm install` se as dependências mudaram ou `npm run db:generate` se só o schema mudou.
   Não aplique migrations sem confirmação.
2. Rode `npm run check`. Falta de conflito não garante que os dois lados funcionam juntos. Se
   falhar, mostre a causa e não conclua o merge.
3. Conclua com `git commit -m "chore(repo): atualiza a branch com a development"`.
4. Confira com `git diff --stat origin/development...HEAD` que só restaram as mudanças da tarefa.

Não faça push. Informe o que chegou, os conflitos resolvidos e como, e o resultado do `check`.
