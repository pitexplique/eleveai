-- Enquêtes EleveAI (09/12/2026) : plusieurs enquêtes possibles, la première
-- est « Avis sur EleveAI » (vote de 0 à 5 + une ligne de conseil).
-- Ouvertes à tous (connectés ou non). L'écriture et la lecture passent
-- uniquement par l'API /api/enquetes/[slug] (clé service role) ; l'API ne
-- renvoie au public que l'histogramme, jamais les réponses une à une.
-- À exécuter dans l'éditeur SQL de Supabase avant la mise en ligne.

-- 1. Les enquêtes
create table if not exists public.enquetes (
  slug text not null,                    -- identifiant lisible : 'avis-eleveai'
  titre text not null,                   -- titre de la fenêtre
  accroche text null,                    -- la phrase de Ti Margo, sous le titre
  question text not null,                -- la question du vote
  note_min integer not null default 0,
  note_max integer not null default 5 check (note_max > note_min and note_max - note_min <= 10),
  libelle_min text null,                 -- « pas du tout »
  libelle_max text null,                 -- « j'adore »
  question_conseil text null,            -- ligne libre facultative ; null = pas de ligne
  ouverte boolean not null default true, -- fermée : histogramme visible, vote impossible
  created_at timestamp with time zone not null default now(),
  constraint enquetes_pkey primary key (slug)
) TABLESPACE pg_default;

-- 2. Les réponses (une ligne = un vote)
create table if not exists public.enquetes_reponses (
  id uuid not null default gen_random_uuid (),
  enquete text not null references public.enquetes (slug) on update cascade on delete cascade,
  note integer not null,
  profil text null check (profil in ('eleve', 'prof', 'parent')),
  conseil text null,
  page text null,                        -- page d'où le vote a été donné
  ip_hash text null,                     -- anti-spam (adresse IP hachée, jamais en clair)
  auth_user_id uuid null,
  code_etablissement text null,
  code_eleve text null,
  created_at timestamp with time zone not null default now(),
  constraint enquetes_reponses_pkey primary key (id)
) TABLESPACE pg_default;

create index if not exists enquetes_reponses_enquete_idx on public.enquetes_reponses using btree (enquete, created_at desc) TABLESPACE pg_default;
create index if not exists enquetes_reponses_ip_idx on public.enquetes_reponses using btree (enquete, ip_hash, created_at desc) TABLESPACE pg_default;

-- 3. Histogramme calculé dans la base (une ligne par note), lu par l'API.
create or replace function public.enquete_histogramme (p_enquete text)
returns table (note integer, nb bigint)
language sql stable
as $$
  select r.note, count(*)::bigint as nb
  from public.enquetes_reponses r
  where r.enquete = p_enquete
  group by r.note
$$;

-- RLS activé sans aucune policy : la clé anon (navigateur) ne peut ni lire ni écrire.
alter table public.enquetes enable row level security;
alter table public.enquetes_reponses enable row level security;
revoke execute on function public.enquete_histogramme (text) from anon, authenticated;

-- 4. Première enquête
insert into public.enquetes (slug, titre, accroche, question, note_min, note_max, libelle_min, libelle_max, question_conseil)
values (
  'avis-eleveai',
  'Ton avis sur EleveAI',
  'Coucou ! Moi, c''est Ti Margo. Dis-moi ce que tu penses d''EleveAI : ton vote m''aide à devenir encore meilleur !',
  'Quelle note donnes-tu à EleveAI ?',
  0, 5,
  'pas du tout', 'j''adore',
  'Un conseil pour améliorer EleveAI ?'
)
on conflict (slug) do nothing;
