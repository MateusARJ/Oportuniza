# 0002: PostgreSQL no Supabase com Prisma 7

- **Situação:** Proposta
- **Data:** 2026-12-26

## Contexto

O mural precisa guardar oportunidades com pouca manutenção e, segundo a issue #1, custo zero durante
o projeto.

## Decisão

- PostgreSQL hospedado no Supabase, acessado só pela API.
- Prisma como ORM, fixado na versão 7.
- Data API do Supabase desativada e RLS ativo em todas as tabelas.

## Alternativas

- **PostgreSQL local com Docker:** igual para todos, mas exige Docker em cada máquina e não resolve a
  hospedagem.
- **SQLite:** mais simples, mas provavelmente exigiria trocar de banco para publicar.
- **Prisma 8:** lançado há poucos dias, exige Node mais novo, e o guia do Supabase ainda usa os
  pacotes da versão 7.

## Consequências

- Cada pessoa do backend precisa do próprio projeto de desenvolvimento no Supabase.
- O Prisma conecta com um usuário que ignora o RLS: a permissão é conferida no caso de uso.
- **A confirmar:** os limites do plano gratuito atendem até a apresentação, inclusive a pausa por
  inatividade.
