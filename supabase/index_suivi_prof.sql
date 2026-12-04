-- INDEX DU SUIVI PROF (04/12/2026) — penser 1 000 à 10 000 inscrits.
-- Le tableau de bord prof (/api/prof/a-surveiller), le bilan par micro et le
-- bulletin lisent resultats_tutor PAR CLASSE et PAR DATE. Sans index, Supabase
-- parcourt toute la table à chaque ouverture du tableau de bord.
-- À exécuter une fois dans l'éditeur SQL de Supabase. Idempotent, sans risque
-- pour les données. (activite_eleve a déjà son index : activite_eleve_classe_idx.)

create index if not exists resultats_tutor_classe_date_idx
  on public.resultats_tutor using btree (code_etablissement, created_at desc);

-- Les élèves d'une classe (type_utilisateur = 'eleve'), lus à chaque page prof.
create index if not exists acces_etablissement_classe_type_idx
  on public.acces_etablissement using btree (code_etablissement, type_utilisateur);
