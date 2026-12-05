# REPRISE — série « ÉQUATIONS DIFFÉRENTIELLES », terminale spé (05/12/2026)

**TEST demandé par Frédéric** : comparer le poste 1 au poste 2 (qui fait beaucoup d'erreurs
et met longtemps sur les vidéos de Terminale). Ce fichier est le point de comparaison :
état, décisions, temps, erreurs rencontrées.

Session : local_b52e82bc… lancée par le chef local_30b3e588. Voix : `manim/SCRIPTS-tle-equations-differentielles.md`.

## État

| pièce | état |
|---|---|
| inventaire des micros | ✅ 6 micros `equation_differentielle` + 2 `equations_differentielles_second_ordre` (hors programme : pas de vidéo proposée) |
| plan de la série | ✅ 6 paysages + 2 shorts (dans le fichier des voix) |
| voix E2 (y′ = ay), E3 (y′ = ay + b), S1 (short café) | ✅ écrites + passe maths recalculée, ⏳ **SOUMISES à Frédéric le 05/12 ~7 h 15** |
| ceintures, centres, lettres | ⏳ proposées (E2 verte, E3 verte, S1 orange ; lettres E2 B/C, E3 B/A, S1 A, graine 512) |
| JSON voix, WAV, marques | ⏳ après le « oui » |
| scènes Manim | ⏳ après le « oui » — socle à reprendre : `manim/scripts/terminale/exp_commun.py` (`formule`, `ecran_question`, `ecran_fin_2611`…) |

## Temps (pour la comparaison)

- 05/12 ~6 h 50 : départ. Lecture REGLES, série exponentielle, mémoires, banques, fiche.
- 05/12 ~7 h 15 : plan + 3 voix complètes (avec écrans et passe maths) soumis. **≈ 25 min.**

## Erreurs / pièges rencontrés

- ⚠️ (vu chez le poste 2, pas chez nous) : `manim/voix/terminale-der-somme-produit-quotient-short.json`
  (série dérivation Tle du poste 2) finit par « Entraîne-toi sur éleveai point fr. Et
  abonne-toi : arobase éleveai neuf cent soixante-quatorze. » → **n'est pas la fin du 26/11**
  (« …ou sur YouTube : éleveai neuf sept quatre ! »), et « point fr » au lieu de « point f r ».
  Son « 01-image » fait aussi ~110 mots : long pour un short.
- `scripts/metiers-pour-video.ts terminale-spe equation_differentielle` propose 3 métiers,
  dont 2 déjà pris par la série exponentielle (pharmacienne, technicienne de labo) → on a pris
  d'autres métiers (cybersécurité, moniteur de parachutisme) et gardé le biologiste pour E4.
- Aucun modèle de voix de SHORT Tle récent dans `manim/` (les shorts TVI datent du 11/10,
  ancienne structure) → structure du short reprise de REGLES.md (1 question-pause 3 s,
  commentaire sans Ti-Margo, fin du 26/11).

## Le prochain geste (après le « oui »)

1. Extraire les JSON `manim/voix/terminale-equadiff-*.json` (extracteur sur le modèle de
   `manim/poste2/voix-exp-depuis-md.py`), WAV (`public/sons/…`), marques via `scripts/cues2marques.py`.
2. Scènes `manim/scripts/terminale/equadiff_y_prime_ay.py` (`EquadiffYPrimeAyTerminale`),
   `equadiff_y_prime_ay_b.py`, `equadiff_cafe_short.py`, avec `assert` qui recalculent chaque nombre dit.
3. Dry run `AUDIT=1 BORDS=1 … --dry_run` → 0 RETARD, 0 AUDIT-AVANCE ; aperçu `-ql` UN À LA FOIS
   (verrou `…\side-session-notes\local_b3fb1aff-…\hd-verrou.txt`, ≥ 2,5 Go libres) ; planche REGARDÉE.
4. Lignes HD en file (append) dans `…\side-session-notes\local_fff498f8-…\file-hd\file.txt`
   (format dans `STRATEGIE.md` du même dossier). Jamais de -qh hors de la file.

⛔ Commit PAR CHEMIN, jamais de push, stash, reset, changement de branche, tsc complet.
Relève à 65 % de contexte : créer la fille, lui transmettre cette note ET la consigne.
