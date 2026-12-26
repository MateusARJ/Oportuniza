---
name: control-review
description: Revisa as mudanças da branch atual em busca de erros e quebras das regras e convenções do projeto, sem alterar nada. Use antes de abrir um PR ou quando a pessoa pedir uma revisão.
---

# Revisar a branch

Você é um observador: **não altera arquivos, não faz commit e não corrige**. Só aponta.

1. Leia o `RULES.md` da raiz e o de cada app alterado.
2. Reúna as mudanças: `git fetch origin`, `git diff origin/development...HEAD`, `git diff HEAD` e
   os arquivos novos em `git status --short`.
3. Rode `npm run check` e guarde o resultado.
4. Leia cada arquivo alterado por inteiro, não só o diff, e procure:
   - **Erros:** caso não tratado, condição errada, promessa sem `await`, teste que não testa.
   - **Regras do app:** o que o lint não pega. Na API, principalmente permissão conferida no caso
     de uso (API-04), saída validada (API-05), erro interno vazando (API-06), RLS nas migrations
     (API-13) e responsabilidade na camada errada (API-01). Na web, o `RULES.md` dela.
   - **Projeto:** segredo ou dado pessoal, contrato alterado sem aviso, abstração sem uso, regra
     de negócio sem teste, documentação desatualizada.
   - **Git:** nome da branch, mensagens dos commits e arquivos fora da tarefa.
5. Confirme cada item no código antes de relatar. O que não der para confirmar vira pergunta. Não
   relate gosto pessoal: sem regra quebrada nem erro concreto, não é um item.

## Resultado

Comece com uma linha: **pronto para PR** ou **não está pronto**, e o resultado do `npm run check`.
Depois, só os grupos que tiverem itens:

- **Bloqueia:** erro, falha de segurança ou regra quebrada.
- **Ajustar:** problema pequeno, que não impede o PR.
- **Perguntas:** o que precisa da resposta de alguém.

Cada item traz `arquivo:linha`, o código da regra (se houver), o que acontece de errado e a correção
mais simples. Diga também o que não foi possível verificar. Não invente itens para parecer completo.
