---
name: commit-creator
description: Cria commits no padrão do projeto a partir das mudanças atuais. Use quando a pessoa pedir para commitar ou salvar o trabalho no Git.
---

# Criar commits

1. Veja a branch, `git status --short`, `git diff` e `git diff --staged`. Se estiver na `main` ou
   na `development`, **pare** e ofereça a skill `new-task`.
2. Leia as mudanças. Pare e avise se encontrar segredo, `.env`, dado pessoal real, código de teste
   esquecido, quebra de regra ou mudança que não é da tarefa.
3. Rode `npm run check`. Se falhar, mostre o erro e não faça o commit.
4. Separe por assunto: um commit para cada. Se der para explicar tudo em uma frase sem "e", é um só.
5. Para cada commit, adicione os arquivos pelo nome (nunca `git add .` ou `git add -A`), confira
   com `git diff --staged --stat` e escreva a mensagem no formato da seção 5 do `RULES.md`
   (PROJ-21):

   ```bash
   git commit -m "feat(database): adiciona a tabela de oportunidades"
   ```

   Se o motivo não for óbvio, acrescente um corpo com outro `-m`.

Não use `--no-verify`, não faça `--amend` em commit já enviado e não faça push. Ao terminar, mostre
`git log --oneline` dos commits criados e o que ficou de fora.
