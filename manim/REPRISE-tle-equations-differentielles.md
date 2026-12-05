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
| voix E2 (y′ = ay), E3 (y′ = ay + b), S1 (short café) | ✅ écrites + passe maths recalculée, ✅ **VALIDÉES par Frédéric le 05/12** (« Oui, valide » : voix, ceintures, métiers, lettres) |
| ceintures, centres, lettres | ✅ validées (E2 verte, E3 verte, S1 orange ; lettres E2 B/C, E3 B/A, S1 A, graine 512) |
| JSON voix, WAV, marques | ✅ 05/12 ~7 h 40 (`scripts/voix-equadiff-depuis-md.py`, `scripts/voix-equadiff-tous-les-wav.sh`), 0 mot introuvable |
| scène E2 `equadiff_y_prime_ay.py` (`EquadiffYPrimeAyTerminale`) | ✅ écrite (b93836cfd), dry run **0 RETARD · 0 AUDIT-AVANCE · 0 BORD** (3e passe) |
| aperçu -ql E2 | ⏳ lancé 08 h 15 en tâche de fond (`bash scripts/ql-equadiff.sh equadiff_y_prime_ay EquadiffYPrimeAyTerminale`, attend le verrou commun + 2,5 Go ; RAM 1,3 Go libre à 8 h 15) ; log : `%TEMP%\ql-e2.log`. Sortie : `manim/scripts/terminale/media-equadiff_y_prime_ay-ql/videos/equadiff_y_prime_ay/480p15/apercu-equadiff_y_prime_ay.mp4` → PLANCHE À REGARDER |
| scène E3 `equadiff_y_prime_ay_b.py` (`EquadiffYPrimeAyBTerminale`) | ✅ écrite 05/12 8 h 20 → 8 h 27 (97a7d68d7), dry run **0 RETARD · 0 AUDIT-AVANCE · 0 BORD** (2e passe) ; aperçu -ql en file derrière E2 (log `%TEMP%\ql-e3-s1.log`) |
| short S1 `equadiff_cafe_short.py` (`EquadiffCafeShort`) | ✅ écrit 05/12 8 h 28 → 8 h 31 (f24a5fd3c), dry run **0/0/0** ; ~1 min 28 ; aperçu -ql `-r 540,960` en file derrière E3 |
| lignes HD en file | ⏳ après les planches -ql |

## Temps (pour la comparaison)

- 05/12 ~6 h 50 : départ. Lecture REGLES, série exponentielle, mémoires, banques, fiche.
- 05/12 ~7 h 15 : plan + 3 voix complètes (avec écrans et passe maths) soumis. **≈ 25 min.**
- 05/12 ~7 h 30 : « Oui, valide ». ~8 h 15 : JSON + WAV + marques + scène E2 écrite et dry run propre (**≈ 45 min**).
- 05/12 8 h 15 : relève (contexte ~65 %) → fille.
- 05/12 8 h 16 → 8 h 27 : (fille) scène E3 écrite + 2 dry runs → 0/0/0 (**≈ 11 min**).
- 05/12 8 h 27 → 8 h 31 : short S1 écrit + 2 dry runs → 0/0/0 (**≈ 5 min**).
- 05/12 8 h 15 → … : l'aperçu -ql de E2 ATTEND la RAM (1,0 → 2,1 Go libres, seuil 2,5) : le goulot est la machine, pas la scène.

## Erreurs / pièges rencontrés

- Dry run E2, 1re passe : 26 AUDIT-AVANCE, 2 RETARD, 5 BORD. Cause principale : l'extrait passé à
  `au_mot` commençait AVANT le nombre (« égale 0,5 y ») → la ligne s'affichait avant que le nombre
  soit dit. ⭐ Règle : l'extrait commence PAR le DERNIER nombre de la ligne (« 0,5 y. L'inconnue »).
  Pour une carte de QCM dont l'exposant se dit tard, révéler en 2 étapes (`[("C fois", F("C")), ("2,5 x. C", F("e^{…}"))]`).
  Autres : un écran attendait « dans un réseau » avant « Un virus » (ordre de la phrase) ; colonne de
  droite trop large (xl=0 → -1,2). 2e passe : 0 partout.
- E3, 1re passe : `colorer(f, "−b/a")` plante : `formule()` garde l'espace (« e − b/a ») → motif « − b/a ». 2e passe : 1 BORD (cadre vert du théorème à x = 6,7) → formule rétrécie de 0,3. Puis 0/0/0.
- E3 : « a ≠ 0 », « (−b/a)′ = 0 », « a < 0 » : la voix dit « nul », « nulle », « négatif » → lignes marquées `sans_audit` (le 0 y est dit en mots).
- E3 : socle `exp_commun.ecran_question` : une ligne de réponse peut être un dessin déjà placé (`_fixe`, la droite y = 4 tracée sur la figure de 07), rétrocompatible avec E2 / série exp.
- S1 : aucune fin 26/11 commune pour les shorts (`fin_commune.ecran_fin` écrit encore l'ANCIENNE) → `fin_2611_short` écrite dans le short (tailles de `fin_short` de la convexité). À mettre dans le socle un jour, avec Frédéric.
- S1 : `Graphe` veut des couples (x, y), pas `P(…)` (3 coordonnées). « B : … à 0 ! » attend « 0. La » (sinon AUDIT-AVANCE).
- `scripts/ql-equadiff.sh` : 3e argument facultatif (`"-r 540,960"`) pour l'aperçu d'un short 9:16.
- `manim` plante en AUDIT sur « ′ » sans `PYTHONIOENCODING=utf-8 python -X utf8`.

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
