# Regras do projeto

O Empreitou é um mural de vagas e bicos com foco em infraestrutura civil. Este arquivo é o
acordo entre todos que trabalham nele, pessoas e agentes de IA: como API e web convivem, quais
convenções usamos e o que não pode ser quebrado.

Cada app tem também as suas regras: [API](apps/api/RULES.md) e [web](apps/web/RULES.md). O passo
a passo de branches e pull requests está no [CONTRIBUTING.md](CONTRIBUTING.md).

## 1. Princípios

O projeto existe para atender aos [critérios](docs/01-product/evaluation-criteria.md): eles definem o
que tem prioridade.

- **PROJ-01: Pensar em quem usa.** O público inclui pessoas com pouca familiaridade com
  tecnologia, muitas vezes no celular. Textos são curtos, em português simples e sem termo técnico.
- **PROJ-02: Simplicidade.** Resolva o problema atual. Não crie abstração, pasta, opção ou
  dependência para um futuro hipotético.
- **PROJ-03: Dados pessoais são responsabilidade nossa.** É proibido coletar documentos (como
  CPF), endereço completo e dados bancários. Do resto, colete só o necessário e use
  dados fictícios em testes, exemplos e prints.
- **PROJ-04: Segredos fora do repositório.** Senhas, chaves e URLs de banco ficam no `.env`.
  Nunca aparecem em código, log, commit, print ou conversa com IA.

## 2. Convivência entre API e web

- **PROJ-05: Cada app no seu espaço.** Backend altera `apps/api` e frontend altera `apps/web`. Um
  app nunca importa código do outro: eles só conversam por HTTP.
- **PROJ-06: O backend é a autoridade.** Nada que vem do frontend é confiável até a API validar.
  O frontend aplica as mesmas validações para ajudar o usuário, não para proteger o sistema.
- **PROJ-07: Contrato antes do código.** Método, URL, entrada, saída e erros são combinados entre
  os dois lados antes da implementação e registrados na issue ou no pull request.
- **PROJ-08: Contrato não muda de surpresa.** Remover ou renomear campo, rota ou código de erro
  exige aviso e o acordo do outro lado. Acrescentar campo opcional pode.
- **PROJ-09: Problema se resolve na origem.** Se a API devolve algo errado, corrija a API em vez de
  contornar na web, e vice-versa.
- **PROJ-10: Raiz é compartilhada.** Mudança em arquivo da raiz vai em um pull request separado e
  é avisada à equipe.

### Formato do contrato

| Item          | Convenção                                                     | Exemplo                       |
| ------------- | ------------------------------------------------------------- | ----------------------------- |
| URL           | Prefixo `/api`, inglês, plural, `kebab-case`                  | `/api/opportunities`          |
| Campos JSON   | Inglês, `camelCase`                                           | `createdAt`                   |
| Data e hora   | ISO 8601 em UTC; a web converte para o horário local          | `2026-01-31T12:00:00.000Z`    |
| Dinheiro      | Inteiro em centavos, com `InCents` no nome                    | `"priceInCents": 15000`       |
| Telefone      | Só dígitos, com DDD e sem máscara                             | `"11900000000"`               |
| Valor ausente | `null`, nunca texto vazio                                     | `"description": null`         |
| Erro          | `code` estável para o código, `message` pronta para o usuário | ver [API](apps/api/README.md) |

## 3. Convenções

- **PROJ-11: Idioma.** Código, nomes de arquivo e campos em inglês. Interface, mensagens ao
  usuário, documentação, commits e pull requests em português.
- **PROJ-12: Um nome para cada coisa.** A equipe usa os mesmos termos na conversa, no código, na
  API e no banco. O anúncio é `opportunity` (oportunidade) em todo lugar, e só há dois tipos:
  "ofereço serviço" (`offer`) e "preciso de serviço" (`request`).
- **PROJ-13: TypeScript estrito na API.** Não use `any` nem `@ts-ignore` para calar um erro de
  tipo. Se a web também usar TypeScript, vale o mesmo.
- **PROJ-14: Comentário explica o motivo.** O que o código faz deve ficar claro nos nomes.

## 4. Qualidade e entrega

- **PROJ-15: Nada entra direto na `main` nem na `development`.** Toda mudança passa por pull
  request pequeno, com um assunto só e a aprovação de outra pessoa.
- **PROJ-16: Só está pronto quando está verificado.** `npm run check` passa, e regra de negócio
  ou correção de bug vem com teste.
- **PROJ-17: Verificação não se contorna.** É proibido desativar lint, tipos ou testes para fazer
  o código passar.
- **PROJ-18: Quem envia responde pelo código.** Código feito com IA é lido, entendido e testado
  por quem abre o pull request.

## 5. Issues, branches, commits e pull requests

Valem igualmente para o que é feito à mão e por IA. O caminho é sempre
**issue → branch → commits → PR para a `development` → PR para a `main`**.

- `development`: desenvolvimento, com as novidades já revisadas. Toda branch sai dela e volta para ela.
- `main`: produção, versão estável e branch padrão do GitHub. Só recebe PR vindo da `development`.

| Item                                    | Formato                             | Exemplo                                              |
| --------------------------------------- | ----------------------------------- | ---------------------------------------------------- |
| Issue                                   | `[TIPO] Mensagem curta`             | `[FEATURE] Criar o middleware novo para login`       |
| Branch                                  | `prefixo/nome-curto`                | `feat/database`                                      |
| Commit                                  | `prefixo(escopo): descrição curta`  | `feat(database): adiciona a tabela de oportunidades` |
| PR de desenvolvimento (→ `development`) | `prefixo(escopo): mensagem curta`   | `feat(database): implementa a persistência`          |
| PR de produção (`development` → `main`) | `release: implementa versão vX.Y.Z` | `release: implementa versão v1.0.0`                  |

| Issue        | Prefixo    | Quando usar                             |
| ------------ | ---------- | --------------------------------------- |
| `[FEATURE]`  | `feat`     | Funcionalidade nova                     |
| `[FIX]`      | `fix`      | Correção de erro                        |
| `[DOCS]`     | `docs`     | Documentação                            |
| `[DESIGN]`   | `design`   | Interface e identidade visual           |
| `[TEST]`     | `test`     | Testes                                  |
| `[CHORE]`    | `chore`    | Configuração, dependências e CI         |
| `[REFACTOR]` | `refactor` | Reorganização sem mudar o comportamento |
| `[SPEC]`     | `spec`     | Especificação antes do código           |

Os cinco primeiros têm template no GitHub. Os outros usam uma issue em branco, com o mesmo formato
de título e a label do tipo.

**Escopo** é a área alterada, em uma palavra: `database`, `login`, `mural`, `repo`. Use os que já
aparecem no histórico antes de criar outro.

- **PROJ-19: Issue antes da tarefa.** Diz o que precisa ser feito, por quê e como saber que está
  pronto. Mudança mínima, como corrigir um texto, dispensa issue.
- **PROJ-20: Uma branch por tarefa.** Sai da `origin/development` atualizada, nunca de outra branch
  de tarefa. Nome em minúsculas, sem acento e com hífens. É apagada depois do merge.
- **PROJ-21: Commit pequeno e claro.** Um assunto por commit, em português, com verbo no presente
  ("adiciona", "corrige"), inicial minúscula, sem ponto final e com até 72 caracteres. Se o motivo
  não for óbvio, explique no corpo. Nada de "ajustes" ou "wip".
- **PROJ-22: PR de desenvolvimento.** O título resume o mais importante do PR. O corpo segue o
  template, com `Closes #11` para cada issue concluída e print se a tela mudou. Mudança que quebra o
  contrato leva `!` (`feat(login)!: ...`). O merge é por **squash**.
- **PROJ-23: Atualização por merge.** Antes do PR, a branch recebe a `origin/development` por merge,
  sem `rebase`. É proibido usar `push --force`.
- **PROJ-24: PR de produção.** Aberto por decisão da equipe, com o template `production.md`. Se não
  for uma versão, o título continua com `release:` e diz o que vai para produção (ex.:
  `release: publica a página Sobre`). O merge é por **merge commit**: com squash, `main` e
  `development` deixam de ter o mesmo histórico e passam a dar conflito.

**O que é automático no PR:** o autor é atribuído, a revisão é pedida à equipe, e o PR de
desenvolvimento recebe as labels de tipo e tamanho. No merge, as issues citadas com `Closes` são
fechadas. Não faça isso à mão.

## 6. Quando uma regra é quebrada

Antes de alterar código, o agente confere se o pedido e os arquivos envolvidos respeitam as
regras. Ao encontrar uma violação:

1. **Para** antes de escrever o código que viola a regra.
2. **Avisa** na hora, com o código da regra, o arquivo e a linha, e o risco em uma frase.
3. **Propõe** a correção mais simples e espera a decisão da pessoa.

Se a violação já existia e não faz parte da tarefa, o agente avisa e não corrige por conta
própria. Se ela não afeta a tarefa, o trabalho pode continuar.

Entre pessoas vale o mesmo: aponte a regra na revisão, não quem escreveu.

Insistir no pedido não libera a exceção: para mudar uma regra, altere o `RULES.md` em um pull
request aprovado pela equipe. Se este arquivo e outro documento divergirem, vale este.
