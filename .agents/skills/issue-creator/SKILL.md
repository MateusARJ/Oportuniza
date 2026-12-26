---
name: issue-creator
description: Escreve e abre uma issue no GitHub no padrão do projeto. Use quando a pessoa quiser registrar uma tarefa, melhoria ou erro.
---

# Criar issue

1. Entenda o pedido: o que fazer, por quê e como saber que está pronto. Pergunte só o que faltar
   e não puder ser descoberto no repositório.
2. Procure repetidas: `gh issue list --state all --search "<palavras-chave>"`. Se houver uma
   parecida, mostre-a antes de continuar.
3. Escolha o tipo e o template em `.github/ISSUE_TEMPLATE`: `feature.yml`, `fix.yml`, `docs.yml`,
   `design.yml` ou `test.yml`. Cada campo vira uma seção `### <label do campo>` no texto; preencha os
   obrigatórios e retire os opcionais vazios.
   Se nenhum servir (`CHORE`, `REFACTOR`, `SPEC` ou assunto livre), use uma **issue em branco**:
   texto livre com o que fazer, por quê e quando está pronto.
4. Se envolver API e web, prepare uma issue para cada, com o mesmo contrato (PROJ-07 e PROJ-19).
   Se for grande demais para um PR pequeno, sugira dividir.
5. O critério de pronto precisa ser verificável: "lista só vagas abertas", não "funciona bem". O
   que ainda não foi decidido entra como dúvida, não como fato.
6. **Mostre o título e o texto e espere a confirmação.** A issue fica visível para outras pessoas:
   não inclua segredos nem dados pessoais.
7. Salve o texto em um arquivo temporário fora do repositório e crie:

   ```bash
   gh issue create --title "[FEATURE] Criar o middleware novo para login" --label FEATURE --body-file <arquivo>
   ```

   A label é o próprio tipo. Não crie labels novas.

Ao terminar, informe o link e o número e ofereça a skill `new-task`. Se o `gh` não estiver
disponível, entregue o título e o texto prontos para colar.
