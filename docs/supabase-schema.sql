-- ============================================================
-- Tete Cake's — Schema completo para Supabase (plano gratuito)
-- Cole e execute este script em: Supabase > SQL Editor > Run
-- ============================================================

create table if not exists public.categories (
  id text primary key,
  name text not null,
  description text default '',
  visible boolean default true,
  updated_at timestamptz default now()
);

create table if not exists public.doces (
  id text primary key,
  category_id text default 'doces',
  name text not null,
  category text default 'Brownie',
  description text default '',
  image text default '/imagens/logo.jpeg',
  price text default '',
  stock integer default null,
  min_notice_days integer default null,
  serves text default '',
  ingredients text default '',
  allergens text default '',
  conservation text default '',
  active boolean default true,
  pronta_entrega boolean default false,
  updated_at timestamptz default now()
);

create table if not exists public.work_schedule (
  day_index integer primary key,
  day text not null,
  short text not null,
  open boolean default false,
  start_time text default '07:00',
  end_time text default '20:00',
  updated_at timestamptz default now()
);

create table if not exists public.available_dates (
  date text primary key,
  label text not null,
  slots integer default 5,
  active boolean default true,
  updated_at timestamptz default now()
);

create table if not exists public.site_texts (
  key text primary key,
  value text default '',
  updated_at timestamptz default now()
);

-- Categorias iniciais
insert into public.categories (id, name, description, visible)
values
  ('doces', 'Doces', 'Brownies e doces artesanais feitos à mão.', true),
  ('personalizados', 'Personalizados', 'Bolos feitos sob medida para a sua comemoração. Valor sob consulta conforme tema e recheio.', true),
  ('salgados', 'Salgados', 'Opções salgadas sob encomenda.', false)
on conflict (id) do nothing;

-- Itens iniciais
insert into public.doces (id, category_id, name, category, description, image, price, stock, min_notice_days, serves, active, pronta_entrega)
values
  ('classico', 'doces', 'O Clássico de Camadas', 'Brownie', 'Brownie denso com recheio de brigadeiro branco e preto, finalizado com mini-brownies de chocolate.', '/imagens/brownie-classico.jpeg', '', null, null, '8 a 10 pessoas', true, false),
  ('festa', 'doces', 'O Brownie de Festa', 'Brownie', 'Naked brownie coberto com brigadeiro gourmet, morangos frescos e Kinder Bueno.', '/imagens/brownie-festa.jpeg', '', null, null, '12 a 15 pessoas', true, false),
  ('amor', 'doces', 'Mimo de Coração', 'Brownie', 'Mini-brownies em formato de coração, com cobertura texturizada de brigadeiro rosa e confeitos delicados.', '/imagens/brownie-amor.jpeg', '', null, null, '6 a 8 pessoas', true, false),
  ('degustacao', 'doces', 'Caixa de Degustação', 'Brownie', 'Caixa com mini brownies para provar vários sabores. Perfeita para presentear e compartilhar.', '/imagens/caixa-degustacao.jpeg', '', null, null, '4 a 6 pessoas', true, false),
  ('bolo-pers-4', 'personalizados', 'Bolo Personalizado (Pequeno)', 'Personalizados', 'Bolo artesanal decorado sob medida para comemorações intimistas. Valor sob consulta.', '/imagens/brownie-amor.jpeg', 'Sob consulta', null, 2, '4 pessoas', true, false),
  ('bolo-pers-10', 'personalizados', 'Bolo Personalizado (Médio)', 'Personalizados', 'Bolo personalizado ideal para aniversários e encontros em família. Valor sob consulta.', '/imagens/brownie-classico.jpeg', 'Sob consulta', null, 2, '8 a 10 pessoas', true, false),
  ('bolo-pers-20', 'personalizados', 'Bolo Personalizado (Grande)', 'Personalizados', 'Bolo de festa personalizado para celebrar grandes momentos. Valor sob consulta.', '/imagens/brownie-festa.jpeg', 'Sob consulta', null, 3, '15 a 20 pessoas', true, false)
on conflict (id) do nothing;

-- Agenda semanal inicial (Seg a Qua, 07:00 às 20:00)
insert into public.work_schedule (day_index, day, short, open, start_time, end_time)
values
  (0, 'Segunda-feira', 'Seg', true, '07:00', '20:00'),
  (1, 'Terça-feira', 'Ter', true, '07:00', '20:00'),
  (2, 'Quarta-feira', 'Qua', true, '07:00', '20:00'),
  (3, 'Quinta-feira', 'Qui', false, '07:00', '20:00'),
  (4, 'Sexta-feira', 'Sex', false, '07:00', '20:00'),
  (5, 'Sábado', 'Sáb', false, '09:00', '17:00'),
  (6, 'Domingo', 'Dom', false, '09:00', '14:00')
on conflict (day_index) do nothing;

insert into public.site_texts (key, value)
values
  ('horario', 'Seg, Ter, Qua: 07:00 às 20:00'),
  ('entrega', 'Entregamos na região em horários combinados no pedido.'),
  ('pagamento', 'Pix, dinheiro ou cartão'),
  ('cancelamento', 'Pedidos podem ser alterados ou cancelados com até 12 horas de antecedência.'),
  ('comidasLabel', 'Cardápio'),
  ('comidasTitle', 'Categorias'),
  ('comidasIntro', 'Escolha uma categoria abaixo para ver os itens disponíveis e fazer seu pedido pelo WhatsApp.'),
  ('catalogEmpty', 'Ainda não há itens cadastrados.')
on conflict (key) do nothing;

-- Tabelas de suporte do bot (pausa para atendente e deduplicação de webhooks)
create table if not exists public.bot_sessions (
  phone text primary key,
  paused_until timestamptz default null,
  updated_at timestamptz default now()
);

create table if not exists public.processed_messages (
  id text primary key,
  created_at timestamptz default now()
);
