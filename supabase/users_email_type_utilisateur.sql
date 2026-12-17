-- users_email.type_utilisateur : LE PROFIL « AED/AESH » — 17/12/2026
--
-- Le site écrit « AED/AESH » ; la valeur enregistrée reste « aed ».
--
-- 1. La règle : les six profils que le site enregistre, dont « aed ». Si une
--    ancienne règle refusait « aed », elle est remplacée.
-- 2. Plus de profil par défaut : la colonne valait « prof » quand rien n'était
--    envoyé. Le site envoie toujours le profil choisi ; la base ne choisit
--    donc plus à la place de la personne.
--
-- Aucun compte n'est modifié. Si un compte portait une autre valeur, le SQL
-- s'arrête et ne change rien (tout est dans une transaction).
-- À coller dans l'éditeur SQL de Supabase. Idempotent : on peut le rejouer.

begin;

-- Les anciennes règles sur type_utilisateur, quel que soit leur nom.
do $$
declare r record;
begin
  for r in
    select c.conname
    from pg_constraint c
    join pg_attribute a
      on a.attrelid = c.conrelid and a.attname = 'type_utilisateur'
    where c.conrelid = 'public.users_email'::regclass
      and c.contype = 'c'
      and c.conkey = array[a.attnum]
  loop
    execute format('alter table public.users_email drop constraint %I', r.conname);
  end loop;
end $$;

alter table public.users_email
  add constraint users_email_type_utilisateur_check
  check (
    type_utilisateur is null
    or type_utilisateur = any (
      array[
        'eleve'::text,
        'parent'::text,
        'prof'::text,
        'aed'::text,
        'perso'::text,
        'admin'::text
      ]
    )
  );

alter table public.users_email
  alter column type_utilisateur drop default;

comment on column public.users_email.type_utilisateur is
  'Profil choisi à l''inscription : eleve, parent, prof, aed (affiché « AED/AESH »), perso, admin.';

commit;

-- CONTRÔLE (lecture seule) : une ligne, dont la règle contient 'aed'.
select conname, pg_get_constraintdef(oid) as regle
from pg_constraint
where conrelid = 'public.users_email'::regclass
  and contype = 'c'
  and pg_get_constraintdef(oid) like '%type_utilisateur%';
