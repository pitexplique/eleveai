-- GRANDE SECTION dans « Mes classes » — 16/12/2026
--
-- La liste des classes autorisées pour un élève s'arrêtait au CP : un élève de
-- grande section ne pouvait pas être créé. On ajoute 'gs', rien d'autre.
--
-- À lancer dans l'éditeur SQL de Supabase, PUIS mettre GS_DANS_MES_CLASSES à
-- true dans lib/niveaux-classe.ts. Idempotent : on peut le rejouer.

begin;

alter table public.acces_etablissement
drop constraint if exists acces_etablissement_classe_check;

alter table public.acces_etablissement
add constraint acces_etablissement_classe_check
check (
  classe is null
  or classe = any (
    array[
      'gs'::text,
      'cp'::text,
      'ce1'::text,
      'ce2'::text,
      'cm1'::text,
      'cm2'::text,
      '6e'::text,
      '5e'::text,
      '4e'::text,
      '3e'::text,
      'seconde'::text,
      'premiere-spe'::text,
      'terminale-spe'::text,
      'adulte'::text
    ]
  )
);

commit;

-- CONTRÔLE (lecture seule) : les règles posées sur les deux tables de comptes.
-- Si une règle de users_email limite type_utilisateur sans 'aed', l'inscription
-- d'un AED échoue.
select conrelid::regclass as table_, conname, pg_get_constraintdef(oid) as regle
from pg_constraint
where contype = 'c'
  and conrelid in ('public.users_email'::regclass, 'public.acces_etablissement'::regclass);
