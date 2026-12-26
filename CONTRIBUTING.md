# Como contribuir

Os formatos e as regras estão no [RULES.md](RULES.md), seção 5. Aqui fica o passo a passo.

1. Escolha uma issue ou abra uma com o template, e avise que vai trabalhar nela.
2. Busque a versão atual: `git fetch origin`.
3. Crie a branch: `git switch -c feat/database --no-track origin/development`.
4. Faça commits pequenos: `git commit -m "feat(database): adiciona a tabela de oportunidades"`.
5. Atualize a branch: `git fetch origin && git merge origin/development`. Depois rode
   `npm run check`.
6. Envie: `git push -u origin feat/database`.
7. Abra o pull request para a `development` com `Closes #<issue>` no texto. A revisão
   da equipe é pedida automaticamente.
8. Depois da aprovação, faça o merge por squash e apague a branch. A issue fecha sozinha.

Usa uma IA? As skills em `.agents/skills` fazem esses passos no padrão do projeto. A lista está no
[AGENTS.md](AGENTS.md).

## Dependências

- Instale pela raiz, no workspace certo: `npm install <pacote> -w @oportuniza/api`.
- Se o `package-lock.json` der conflito, resolva os `package.json` e rode `npm install`.
