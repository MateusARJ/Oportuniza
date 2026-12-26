# Como contribuir

1. Atualize a `main`: `git switch main && git pull`.
2. Crie uma branch curta: `git switch -c feat/api-cadastro-vagas`.
3. Faça commits pequenos no padrão abaixo.
4. Abra um pull request para a `main` e peça a revisão de outra pessoa.

Depois do chore inicial, evite commits diretos na `main`.

## Branches e commits

- Branches: `feat/api-...`, `feat/web-...`, `fix/...`, `chore/...`, `docs/...`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org/pt-br/), por exemplo
  `feat(api): cadastra vaga` ou `fix(web): corrige filtro`.

## Para evitar conflitos

- Backend altera `apps/api`; frontend altera `apps/web`.
- Arquivos da raiz são compartilhados: avise a equipe e mude-os em um PR separado.
- Combine rotas e formatos de JSON antes de implementar dos dois lados.
- Instale dependências pela raiz, no workspace certo: `npm install <pacote> -w @oportuniza/api`.
- Se o `package-lock.json` der conflito, resolva os `package.json` e rode `npm install`.
