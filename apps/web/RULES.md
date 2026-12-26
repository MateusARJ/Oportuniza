# Regras do frontend

Complementam as [regras do projeto](../../RULES.md). Não dependem de framework; acrescente as
específicas quando a stack for escolhida.

- **WEB-01: Validar antes de enviar.** Formulários usam schemas Zod com as mesmas regras da API
  e mostram o erro ao lado do campo. A API valida tudo de novo.
- **WEB-02: Máscara é só visual.** Telefone e valores usam máscara na tela, mas são
  enviados no formato do contrato definido nas regras do projeto.
- **WEB-03: Token nunca fica acessível ao JavaScript.** Nada de JWT, refresh token ou dado
  pessoal em `localStorage`, `sessionStorage`, IndexedDB ou cookie comum. A sessão fica em cookie
  `HttpOnly`, criado pela API. O `localStorage` guarda só preferências, como o tema.
- **WEB-04: Erro compreensível.** Mostre a mensagem tratada da API ou um texto próprio para o
  `code`. Falha de rede ou resposta inesperada tem mensagem genérica, nunca o erro técnico.
- **WEB-05: Todo dado passa pela API.** O frontend não acessa o Supabase nem contém chave ou
  segredo: tudo que vai para o navegador é público.
- **WEB-06: Esconder não é proteger.** Ocultar um botão melhora a experiência; quem decide a
  permissão é a API.
- **WEB-07: Texto do usuário é texto.** Não insira conteúdo de usuários como HTML
  (`innerHTML` e equivalentes).
