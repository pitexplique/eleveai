-- users_email : colonne « pays » (04/12/2026)
-- -----------------------------------------------------------------------------
-- Frédéric : « sur la page inscription, quand les personnes tapent prof, élève
-- ou parent, il faut rajouter un champ pays : France, Maroc, etc. »
-- Valeurs : france, reunion, dom-tom, maroc, algerie, tunisie, senegal,
-- cote-divoire, cameroun, madagascar, maurice, belgique, suisse, luxembourg,
-- canada, autre (liste PAYS_OPTIONS de app/auth/signin/SignInClient.tsx).
-- NULL pour les anciens comptes et les profils « Adulte / personnel ».
--
-- Tant que ce script n'est pas exécuté, l'inscription marche quand même
-- (le pays n'est simplement pas enregistré).
-- Idempotent : ré-exécutable sans risque.

alter table public.users_email
  add column if not exists pays text;

-- Pour compter les inscrits par pays (tableau de bord admin).
create index if not exists users_email_pays_idx
  on public.users_email using btree (pays);
