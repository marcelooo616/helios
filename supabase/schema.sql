-- ============================================================================
-- HELIOS — Schema SQL Completo (Supabase Auth + PostgreSQL + RLS + Trigger)
-- Cole e execute este script integralmente no SQL Editor do Supabase.
-- ============================================================================

-- 1. Tabela de Perfis (1:1 com auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null default 'Estudante',
  cargo_alvo text not null default 'Analista de Sistemas — Infraestrutura (Ênfase 5)',
  avatar_tipo text not null default 'preset' check (avatar_tipo in ('preset', 'imagem')),
  avatar_valor text not null default 'monograma',
  meta_diaria integer not null default 2 check (meta_diaria >= 1 and meta_diaria <= 30),
  preferencias jsonb not null default '{"temaPadrao": "dark", "metaDiariaAtividades": 2}'::jsonb,
  streak_atual integer not null default 0,
  recorde_streak integer not null default 0,
  ultimo_dia_estudo date,
  atividades_por_dia jsonb not null default '{}'::jsonb,
  ultimo_curso_id text,
  ultimo_item_por_curso jsonb not null default '{}'::jsonb,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- 2. Progresso de Aulas e Simulados por Usuário
create table if not exists public.progresso_aulas (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  curso_id text not null,
  modulo_id text not null default '',
  secao_id text not null,
  tipo text not null default 'secao' check (tipo in ('secao', 'simulado')),
  concluido boolean not null default true,
  atualizado_em timestamptz not null default now(),
  unique (user_id, curso_id, secao_id, tipo)
);

create index if not exists idx_progresso_aulas_user_curso
  on public.progresso_aulas (user_id, curso_id);

-- 3. Histórico de Quizzes de Fixação e Simulados Finais
create table if not exists public.historico_quizzes (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  curso_id text not null default 'ccna-itn',
  modulo_id text not null,
  acertos integer not null default 0,
  total integer not null default 0,
  detalhes jsonb not null default '{}'::jsonb,
  criado_em timestamptz not null default now()
);

create index if not exists idx_historico_quizzes_user_data
  on public.historico_quizzes (user_id, criado_em desc);

-- 4. Cronograma de Estudos do Usuário (1 registro por usuário)
create table if not exists public.cronograma_usuario (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null,
  atualizado_em timestamptz not null default now()
);

-- 5. Aulas Favoritas / Salvas
create table if not exists public.aulas_favoritas (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  curso_id text not null default 'ccna-itn',
  secao_id text not null,
  modulo_numero integer not null default 1,
  secao_numero text not null default '',
  titulo text not null default '',
  criado_em timestamptz not null default now(),
  unique (user_id, curso_id, secao_id)
);

create index if not exists idx_aulas_favoritas_user
  on public.aulas_favoritas (user_id, criado_em desc);

-- 6. Anotações Pessoais por Seção
create table if not exists public.anotacoes_secao (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  curso_id text not null default 'ccna-itn',
  secao_id text not null,
  secao_numero text not null default '',
  secao_titulo text not null default '',
  conteudo text not null default '',
  feedback_ia jsonb,
  atualizado_em timestamptz not null default now(),
  unique (user_id, curso_id, secao_id)
);

create index if not exists idx_anotacoes_secao_user
  on public.anotacoes_secao (user_id, atualizado_em desc);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) — Isolamento estrito por auth.uid()
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.progresso_aulas enable row level security;
alter table public.historico_quizzes enable row level security;
alter table public.cronograma_usuario enable row level security;
alter table public.aulas_favoritas enable row level security;
alter table public.anotacoes_secao enable row level security;

-- Policies: profiles
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own" on public.profiles
  for delete using (auth.uid() = id);

-- Policies: progresso_aulas
drop policy if exists "progresso_aulas_all_own" on public.progresso_aulas;
create policy "progresso_aulas_all_own" on public.progresso_aulas
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies: historico_quizzes
drop policy if exists "historico_quizzes_all_own" on public.historico_quizzes;
create policy "historico_quizzes_all_own" on public.historico_quizzes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies: cronograma_usuario
drop policy if exists "cronograma_usuario_all_own" on public.cronograma_usuario;
create policy "cronograma_usuario_all_own" on public.cronograma_usuario
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies: aulas_favoritas
drop policy if exists "aulas_favoritas_all_own" on public.aulas_favoritas;
create policy "aulas_favoritas_all_own" on public.aulas_favoritas
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Policies: anotacoes_secao
drop policy if exists "anotacoes_secao_all_own" on public.anotacoes_secao;
create policy "anotacoes_secao_all_own" on public.anotacoes_secao
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================================
-- TRIGGER — Criação automática de registro em public.profiles ao cadastrar
-- ============================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nome, cargo_alvo, preferencias)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'nome'), ''), split_part(new.email, '@', 1)),
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'cargo_alvo'), ''),
      'Analista de Sistemas — Infraestrutura (Ênfase 5)'
    ),
    jsonb_build_object(
      'temaPadrao', coalesce(new.raw_user_meta_data ->> 'tema_padrao', 'dark'),
      'metaDiariaAtividades', 2
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 7. Chaves de API de IA por Usuário (BYOK — Criptografadas com AES-256-GCM)
create table if not exists public.user_ai_keys (
  user_id uuid primary key references auth.users(id) on delete cascade,
  provider text not null default 'gemini' check (provider in ('gemini', 'groq', 'openai', 'anthropic', 'openrouter')),
  encrypted_key text not null,
  iv text not null,
  auth_tag text not null,
  key_hint text not null,
  atualizado_em timestamptz not null default now()
);

alter table public.user_ai_keys enable row level security;

drop policy if exists "user_ai_keys_all_own" on public.user_ai_keys;
create policy "user_ai_keys_all_own" on public.user_ai_keys
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
