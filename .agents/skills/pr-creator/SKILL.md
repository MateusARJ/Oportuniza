---
name: pr-creator
description: Abre pull requests no padrão do projeto, de uma branch de tarefa para a development ou da development para a main (produção). Use quando a pessoa terminar uma tarefa ou quiser publicar uma versão.
---

# Criar pull request

O destino é sempre a `development`. Só siga a seção "PR de produção" se a pessoa pedir para publicar
na `main`.

## PR de desenvolvimento

1. Confira a situação:
   - A branch não é `main` nem `development`.
   - `git status --short` está vazio. Se não estiver, ofereça a skill `commit-creator`.
   - `gh pr view` não encontra um PR aberto. Se encontrar, trate de atualizá-lo, não de criar outro.
2. Atualize e compare: `git fetch origin` e `git rev-list --count HEAD..origin/development`. Se o
   número não for 0, a branch está atrasada: ofereça a skill `newchanges-review`.
3. Faça a revisão da skill `control-review`. Se houver item que **bloqueia**, pare e mostre.
4. Leia o que o PR vai levar: `git log --oneline --no-merges origin/development..HEAD` e
   `git diff origin/development...HEAD`. Se houver commit que não é da tarefa, pare e avise.
5. Escreva o título e preencha `.github/pull_request_template.md` (PROJ-22). Descreva só o que
   está no diff e marque só o que verificou. O título resume o mais importante. Cite cada issue
   concluída com a própria palavra-chave (`Closes #11, closes #12`), usando números reais; se não
   souber, pergunte. Sem issue, retire a linha.
6. **Mostre o título, o texto e a branch de destino e espere a confirmação.**
7. Salve o texto em um arquivo temporário fora do repositório, envie e crie:

   ```bash
   git push -u origin HEAD
   gh pr create --base development --title "feat(database): implementa a persistência" --body-file <arquivo>
   ```

Nunca use `--force`, não aprove e não faça merge. Se o push for recusado, mostre o motivo e pare.
Autor, revisores e labels são automáticos: não os defina. Ao terminar, informe o link. Se o `gh` não estiver
disponível, faça só o push e entregue o título e o texto prontos para colar.

## PR de produção

1. `git fetch origin` e liste o que entra: `git log --oneline origin/main..origin/development`. Se
   não houver nada, pare.
2. Confira se já existe um: `gh pr list --base main --head development`.
3. Confira o CI da `development`: `gh run list --branch development --limit 1`. Se falhou, pare.
4. Pergunte a versão; não a escolha sozinho. Título: `release: implementa versão vX.Y.Z` ou, se não
   for uma versão, `release: <o que vai para produção>`.
5. Preencha `.github/PULL_REQUEST_TEMPLATE/production.md`, destacando migrations e variáveis novas.
6. **Mostre tudo e espere a confirmação.** Depois:

   ```bash
   gh pr create --base main --head development --title "release: implementa versão v1.0.0" --body-file <arquivo>
   ```

7. Informe o link e lembre que o merge deve ser por merge commit, não squash.
