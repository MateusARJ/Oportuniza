---
name: new-task
description: Começa uma tarefa criando uma branch nova a partir da origin/development atualizada. Use quando a pessoa for iniciar uma task ou issue, ou pedir uma branch nova.
---

# Começar uma tarefa

1. Descubra o número da issue e o tipo. Com o número, leia a issue:
   `gh issue view <numero>`. Sem issue, pergunte se deve criar uma (skill `issue-creator`) ou se
   é uma mudança mínima (PROJ-19).
2. Rode `git status --short`. Se houver mudanças não commitadas, **pare** e pergunte o que fazer
   com elas. Não use `stash`, `reset` nem descarte nada por conta própria.
3. Atualize as referências: `git fetch origin --prune`. Se falhar, pare: sem isso não há garantia
   de que a base está atualizada.
4. Monte o nome no formato `prefixo/nome-curto` (seção 5 do `RULES.md`), como `feat/database`, e
   confira se ele já existe:
   `git branch -a --list "*<nome>"`.
5. Crie a branch direto da versão remota:

   ```bash
   git switch -c <nome> --no-track origin/development
   ```

   Não crie a partir da `development` local, que pode estar atrasada, nem de outra branch de
   tarefa, que levaria commits alheios para o seu PR. O `--no-track` evita push acidental na
   `development`.

6. Se o `package-lock.json` mudou em relação à branch anterior, rode `npm install`. Se só o
   `schema.prisma` mudou, rode `npm run db:generate`.

Ao terminar, informe a branch criada, o commit de origem e o que a issue pede para estar pronta.
