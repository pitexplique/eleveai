-- users_email : LES COLONNES SENSIBLES — 17/12/2026
--
-- Les règles RLS (securite_policies_comptes.sql) limitent la LIGNE : chacun ne
-- touche que la sienne. Elles ne limitent pas les COLONNES. Avec les droits
-- habituels de Supabase, une personne connectée par e-mail peut donc, depuis
-- son navigateur, écrire sur sa propre ligne :
--   · prof_valide = true     → créer des classes sans être validée ;
--   · email = '…@ac-….fr'    → passer pour un prof académique (classes + Suivi) ;
--   · created_at             → garder le bonus de bienvenue ;
--   · plan, type 'admin'     → fausser les chiffres (aucun droit serveur).
--
-- 1. DROITS PAR COLONNE : le navigateur n'écrit que les colonnes du formulaire
--    d'inscription et de « Mon compte ». prof_valide, plan, id, created_at et
--    toute colonne FUTURE sont fermées d'office.
--    ⛔ Nouvelle colonne écrite par le navigateur = l'ajouter à la liste ici.
-- 2. TRIGGER : l'inscription envoie `email` et `type_utilisateur`, on ne peut
--    pas les fermer. L'e-mail doit être celui du compte connecté ; « admin »
--    est réservé à l'adresse d'administration (ADMIN_EMAIL de SignInClient.tsx).
--
-- Les routes API (service_role) et l'éditeur SQL ne sont pas limités.
-- Aucun compte n'est modifié. Tout est dans une transaction : si le contrôle
-- de fin échoue, rien ne change. À coller dans l'éditeur SQL de Supabase.
-- Idempotent : on peut le rejouer.

begin;

-- ── 1. Droits par colonne ────────────────────────────────────────────
-- Retirer le droit sur la table retire aussi les anciens droits par colonne.
-- La lecture (select) ne change pas.
revoke insert, update on public.users_email from public, anon, authenticated;

do $$
declare
  ecrites text[] := array[
    'auth_user_id', 'email', 'nom', 'type_utilisateur', 'classe',
    'accepte_cgv', 'accepte_newsletter', 'pays', 'source', 'updated_at'
  ];
  cols text;
begin
  -- Seulement celles qui existent (pays ou source peuvent manquer).
  select string_agg(format('%I', a.attname), ', ') into cols
  from pg_attribute a
  where a.attrelid = 'public.users_email'::regclass
    and a.attnum > 0 and not a.attisdropped
    and a.attname = any (ecrites);
  execute format('grant insert (%s), update (%s) on public.users_email to authenticated', cols, cols);
end $$;

-- ── 2. E-mail prouvé, « admin » réservé ──────────────────────────────
-- ⛔ Pas de « security definer » : current_user doit rester le rôle qui écrit.
create or replace function public.users_email_proteger_colonnes()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  email_prouve text;
begin
  if current_user not in ('anon', 'authenticated') then
    return new;
  end if;

  email_prouve := lower(coalesce(auth.jwt() ->> 'email', ''));

  if (tg_op = 'INSERT' or new.email is distinct from old.email)
     and lower(coalesce(new.email, '')) is distinct from email_prouve then
    raise exception 'L''adresse e-mail doit être celle du compte connecté.'
      using errcode = '42501';
  end if;

  if new.type_utilisateur = 'admin'
     and (tg_op = 'INSERT' or old.type_utilisateur is distinct from 'admin')
     and email_prouve <> 'eleveai974@gmail.com' then
    raise exception 'Ce type utilisateur est réservé.'
      using errcode = '42501';
  end if;

  return new;
end $$;

drop trigger if exists users_email_proteger_colonnes on public.users_email;
create trigger users_email_proteger_colonnes
  before insert or update on public.users_email
  for each row execute function public.users_email_proteger_colonnes();

-- ── Garde-fou : si une colonne reste ouverte, tout est annulé ────────
do $$
declare ouvertes text;
begin
  select string_agg(a.attname, ', ') into ouvertes
  from pg_attribute a
  cross join (values ('anon'), ('authenticated')) r(role)
  where a.attrelid = 'public.users_email'::regclass
    and a.attnum > 0 and not a.attisdropped
    and a.attname in ('id', 'created_at', 'prof_valide', 'plan')
    and (has_column_privilege(r.role, a.attrelid, a.attnum, 'INSERT')
      or has_column_privilege(r.role, a.attrelid, a.attnum, 'UPDATE'));
  if ouvertes is not null then
    raise exception 'Colonnes encore ouvertes : %. Rien n''a été changé.', ouvertes;
  end if;
end $$;

commit;

-- ═════════════════════════════════════════════════════════════════════
-- CONTRÔLE (lecture seule). L'éditeur n'affiche que le DERNIER résultat :
-- lancer A et B séparément.
--
-- A. Les droits. Lancée AVANT le SQL, elle dit si la faille est ouverte.
--    Attendu APRÈS : id, created_at, prof_valide et plan → false, false ;
--    trigger_pose → true.
select a.attname as colonne,
       has_column_privilege('authenticated', a.attrelid, a.attnum, 'INSERT') as navigateur_cree,
       has_column_privilege('authenticated', a.attrelid, a.attnum, 'UPDATE') as navigateur_modifie,
       exists (select 1 from pg_trigger t
               where t.tgrelid = a.attrelid
                 and t.tgname = 'users_email_proteger_colonnes'
                 and t.tgenabled <> 'D') as trigger_pose
from pg_attribute a
where a.attrelid = 'public.users_email'::regclass
  and a.attnum > 0 and not a.attisdropped
order by a.attnum;

-- B. La faille a-t-elle déjà servi ? Comptes à regarder un par un : e-mail
--    différent de celui de la connexion, « admin » inattendu, ou validé (la
--    base ne dit pas QUI a validé : reconnaître les siens).
--    À sélectionner et lancer seule (sans les « -- ») :
-- select u.id, u.email, au.email as email_connexion, u.type_utilisateur,
--        u.prof_valide, u.created_at, au.created_at as compte_cree_le
-- from public.users_email u
-- left join auth.users au on au.id::text = u.auth_user_id::text
-- where lower(u.email) is distinct from lower(au.email)
--    or (u.type_utilisateur = 'admin' and lower(u.email) <> 'eleveai974@gmail.com')
--    or u.prof_valide
-- order by u.created_at desc;
