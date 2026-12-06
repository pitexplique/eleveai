# REPRISE — série « ÉQUATIONS DIFFÉRENTIELLES », terminale spé (05/12/2026)

**TEST demandé par Frédéric** : comparer le poste 1 au poste 2 (qui fait beaucoup d'erreurs
et met longtemps sur les vidéos de Terminale). Ce fichier est le point de comparaison :
état, décisions, temps, erreurs rencontrées.

Session : local_b52e82bc… lancée par le chef local_30b3e588. Voix : `manim/SCRIPTS-tle-equations-differentielles.md`.

## État

| pièce | état |
|---|---|
| inventaire des micros | ✅ 6 micros `equation_differentielle` + 2 `equations_differentielles_second_ordre` (hors programme : ⛔ PAS de vidéo, décidé par Frédéric le 06/12 : « non ») |
| plan de la série | ✅ 6 paysages + 2 shorts (dans le fichier des voix) |
| voix E2 (y′ = ay), E3 (y′ = ay + b), S1 (short café) | ✅ écrites + passe maths recalculée, ✅ **VALIDÉES par Frédéric le 05/12** (« Oui, valide » : voix, ceintures, métiers, lettres) |
| ceintures, centres, lettres | ✅ validées (E2 verte, E3 verte, S1 orange ; lettres E2 B/C, E3 B/A, S1 A, graine 512) |
| JSON voix, WAV, marques | ✅ 05/12 ~7 h 40 (`scripts/voix-equadiff-depuis-md.py`, `scripts/voix-equadiff-tous-les-wav.sh`), 0 mot introuvable |
| scène E2 `equadiff_y_prime_ay.py` (`EquadiffYPrimeAyTerminale`) | ✅ écrite (b93836cfd), dry run **0 RETARD · 0 AUDIT-AVANCE · 0 BORD** (3e passe) |
| aperçus -ql E2, E3, S1 | 1re passe faite 05/12 (E2 08 h 52, E3/S1 10 h 11-10 h 13, après attente RAM), planches REGARDÉES → défauts corrigés (voir Erreurs, 10 h 15 → 10 h 25), dry runs 0/0/0 ; 2e passe 10 h 39 → 10 h 52 regardée : E2 ✅ ; E3 étiquette sous la droite (vérifiée à 66 s) ✅ ; S1 « Et toi ? » 30 à y 3,62, 3e aperçu 12 h 05 vérifié ✅ → **VALIDÉS**. Sorties : `manim/scripts/terminale/media-<fichier>-ql/videos/<fichier>/{480p15,960p15}/apercu-<fichier>.mp4` ; planche : `ffmpeg … drawtext=fontfile='C\:/Windows/Fonts/arial.ttf'…,fps=1/4,tile=4x4` (sans fontfile, ffmpeg plante : Fontconfig) |
| scène E3 `equadiff_y_prime_ay_b.py` (`EquadiffYPrimeAyBTerminale`) | ✅ écrite 05/12 8 h 20 → 8 h 27 (97a7d68d7), dry run **0 RETARD · 0 AUDIT-AVANCE · 0 BORD** (2e passe) |
| short S1 `equadiff_cafe_short.py` (`EquadiffCafeShort`) | ✅ écrit 05/12 8 h 28 → 8 h 31 (f24a5fd3c), dry run **0/0/0** ; ~1 min 28 |
| lignes HD en file | ✅ 05/12 : E2 (y-prime-ay), E3 (y-prime-ay-b), S1 (cafe-short, -r 1080,1920) dans `file-hd/file.txt` → ✅ HD rendues par le serveur du chef (14 h 59, 15 h 04, 15 h 06, code 0) |
| HD vérifiées | ✅ 05/12 15 h 10 : durées 300,1 / 312,3 / 90,0 s (= aperçus), 1920×1080 et 1080×1920 avec son, planches HD = aperçus validés |
| BRANCHÉES | ✅ 05/12 15 h 30 : manifeste + `videos-r2.json` par `manim/manifeste-equadiff.py` (chapitres et questions du dry run, lettres confrontées voix / entrée / écran), `plus_tard` ; miniatures paysages `manim/miniature_equadiff_terminale.py`, short au gabarit A (`scripts/miniatures-shorts-grille.json`) ; R2 `terminale/maths/analyse/equadiff-y-prime-ay{,-b}/` : 9 fichiers, tailles = locales ; coach à blanc : 3 à brancher, 0 conflit → `node scripts/brancher-videos-coach.mjs --id terminale-equadiff-y-prime-ay,terminale-equadiff-y-prime-ay-b,terminale-equadiff-cafe-short --ecrire` APRÈS le push |
| SUITE (E1, E4, E5, E6, nénuphar) | ✅ 05/12 19 h 32 : BRANCHÉE en local (29bca8bf8, 913caf0eb), R2 vérifié, coach à blanc 5 à brancher ; ✅ 06/12 7 h 25 : POUSSÉE (3be1de637..a98a07b17) et coach ÉCRIT par le chef (5 vidéos, pages en 200, 0 à brancher) → **SÉRIE TERMINÉE** |
| PUSHÉES + COACH (E2, E3, S1) | ✅ 05/12 : f508071d1 dans origin/main (push du chef, tête 3f50e002f) ; Vercel « success » 16 h 25 ; pages /video/terminale-equadiff-… et 3 MP4 R2 → 200 ; coach `--ecrire` 16 h 26 : 3 branchées (2 paysages + short), relecture « 0 à brancher » ✅ |

## Temps (pour la comparaison)

- 05/12 ~6 h 50 : départ. Lecture REGLES, série exponentielle, mémoires, banques, fiche.
- 05/12 ~7 h 15 : plan + 3 voix complètes (avec écrans et passe maths) soumis. **≈ 25 min.**
- 05/12 ~7 h 30 : « Oui, valide ». ~8 h 15 : JSON + WAV + marques + scène E2 écrite et dry run propre (**≈ 45 min**).
- 05/12 8 h 15 : relève (contexte ~65 %) → fille.
- 05/12 8 h 16 → 8 h 27 : (fille) scène E3 écrite + 2 dry runs → 0/0/0 (**≈ 11 min**).
- 05/12 8 h 27 → 8 h 31 : short S1 écrit + 2 dry runs → 0/0/0 (**≈ 5 min**).
- 05/12 8 h 15 → … : l'aperçu -ql de E2 ATTEND la RAM (1,0 → 2,1 Go libres, seuil 2,5) : le goulot est la machine, pas la scène.
- 05/12 ~8 h 40 : le chef signale que l'ancien `ql-equadiff.sh` prenait le verrou HD AVANT d'attendre la RAM (bloquait CE1 et 6e depuis 8 h 15) → corrigé (281308864) : RAM, puis verrou, puis revérification.
- 05/12 10 h 11 → 10 h 13 : aperçus E3 et S1 (E2 fait à 8 h 52). 10 h 15 → 10 h 25 : 3 planches regardées, corrections, dry runs (**≈ 10 min**). 10 h 39 → 10 h 52 : 2e passe ; 12 h 05 : 3e aperçu S1 ; lignes HD en file 12 h 07. 15 h 06 : HD rendues ; 15 h 08 → 15 h 32 : vérification des MP4 et branchement (**≈ 25 min**).

- 05/12 après-midi : SUITE de la série (E1, E4, E5, E6, S2 nénuphar) écrite ici en ~25 min (lecture de la banque, voix, passes maths, lettres graine 513) → 4dfb92308, SOUMISE à Frédéric.

- 05/12 après-midi : suite VALIDÉE par Frédéric (« Oui, valide »). JSON + WAV + marques (c09edcbe8, 0e2334517). 5 scènes écrites EN PARALLÈLE par 3 agents (E1+E5, E4+S2, E6), dry runs 0/0/0 du premier coup ou presque (6a58648b1). Aperçus -ql 16 h 15 → 16 h 28, planches REGARDÉES : défauts trouvés (prime de f′ caché sous le crochet du f dans E1 ; énoncés des questions trop petits dans E1/E4/E5/E6 ; cartes de tailles différentes ; texte sur le graphe dans E6 ; étiquettes collées dans E4 ; texte au bord dans le short) → corrigés (3a52c21a5, 797c8159c, + E1/E5), 2e passe 16 h 37 → 16 h 50 regardée : ✅ les 5. Lignes HD des 5 en file (defi, solution-particuliere, nenuphar-short, reconnaitre, condition-initiale) → ⏳ rendu HD, vérif MP4, branchement.
- 05/12 18 h 04 → 18 h 19 : les 5 HD rendues (code 0). 18 h 30 → 18 h 40 : MP4 vérifiés (durées = aperçus à 0,5 s près, 1920×1080 / 1080×1920, son) et 5 planches HD REGARDÉES → **2 défauts trouvés à l'image** (aucun instrument ne les voyait) : short nénuphar, le ✓ chevauche le « 9 » de « jour 29 » (le ✓ posé à 0,3 du bord, piège connu de REGLES.md) ; E6, la ligne « C : multiplie par 8 au lieu de compter les moitiés » rétrécie seule, plus petite que la ligne B. Corrigés (f92389d62 : cartes 2,9, ✓ `next_to` le libellé + `assert` ; ligne C coupée en deux à la taille 30), dry runs 0/0/0, aperçus 18 h 40 → 18 h 42 vérifiés à l'image, lignes HD remises en file (2e passe).
- 05/12 18 h 42 → 18 h 50 : branchement de la suite (**≈ 10 min**) : `manifeste-equadiff.py --suite` (n'écrit QUE les 5 clés de la suite) → manifeste + videos-r2 + feuilles bilan (celles de E2, E3, café manquaient aussi : faites) par clés (29bca8bf8) ; miniatures paysages E1, E4, E5 + vignettes + R2 (9 fichiers, tailles = locales) ; entrée gabarit A du short (913caf0eb). ⏳ Reste, quand les 2 HD refaites sont dans `fait.txt` : copier defi et nénuphar dans `manim/sorties/…`, miniature E6 (`python -X utf8 manim/miniature_equadiff_terminale.py defi`), miniature du short (`python scripts/miniatures-shorts-grille.py nenuphar --planche`), vignettes, R2 (`equadiff-defi/` et le short dans `equadiff-y-prime-ay/`). Coach : `node scripts/brancher-videos-coach.mjs --id terminale-equadiff-reconnaitre,terminale-equadiff-solution-particuliere,terminale-equadiff-condition-initiale,terminale-equadiff-defi,terminale-equadiff-nenuphar-short --ecrire` APRÈS le push de Frédéric.
- 05/12 19 h 25 → 19 h 27 : HD refaites (defi, nénuphar), corrections VUES en HD (✓ à droite de « jour 29 » ; ligne C sur 2 lignes, taille de B). 19 h 27 → 19 h 32 : copiées dans `sorties`, miniature E6, miniature gabarit A du short (la source PNG = image à 2 s du film, puis `miniatures-shorts-grille.py nenuphar --planche`), vignettes, R2 (`equadiff-defi/` 3 fichiers, short dans `equadiff-y-prime-ay/` avec `--include *nenuphar-short*` pour ne pas renvoyer la miniature E2 régénérée) : tailles = locales. Coach à blanc : 5 à brancher, 0 conflit. ✅ **SÉRIE COMPLÈTE BRANCHÉE EN LOCAL (6 paysages + 2 shorts), pas poussée.** Seul reste : `--ecrire` du coach après le push.

- 06/12 4 h 00 → 4 h 20 : **RELÈVE, contre-vérification du rapport de la veille (≈ 20 min)**. Juste :
  · git : 29bca8bf8, f92389d62, 913caf0eb, a48b805fa en local, AUCUN dans origin/main (tête 3be1de637) ✅ ;
  · `fait.txt` : les 5 lignes (18 h 04 → 18 h 19, code 0) + defi et nénuphar refaits (19 h 26, 19 h 27, code 0) ✅ ;
  · MP4 HD : E1 290,3 s, E4 277,2 s, E5 263,8 s, E6 302,7 s (1920×1080), nénuphar 74,3 s (1080×1920), tous avec son ;
    copies de `sorties` = derniers rendus (mêmes tailles) ; aucun script modifié après son rendu ✅ ;
  · 5 planches HD REGARDÉES (arial, 1 image / 10 s, short 1 / 4 s) + 3 images pleines (E1 fin, E4 1 min 57, E5 3 min 58) :
    ✓ du short à droite de « jour 29 », ligne C de E6 sur deux lignes, fin « eleveai.fr ou sur YouTube @eleveai974 » partout,
    rien au bord, rien de collé ✅ ;
  · manifeste : 8 entrées equadiff (plus_tard, chapitres) ; `videos-r2.json` : 8 clés ; grille gabarit A : café + nénuphar ✅ ;
  · miniatures E1, E4, E5, E6 (ceintures orange, bleue, bleue, noire) et short nénuphar 1080×1920 REGARDÉES ✅ ;
  · R2 : 15 fichiers de la suite (MP4, PNG, vignette) en 200, Content-Length = taille locale à l'octet ✅ ;
  · coach à blanc : 0 déjà branchée, 5 à brancher ✅ ; pages `/video/terminale-equadiff-{reconnaitre,defi,nenuphar-short}` en 404
    (normal : pas poussé), `…-y-prime-ay` en 200.
  Inexact (sans conséquence) : « feuilles bilan aussi pour E2, E3, café » → les 6 PAYSAGES ont leur bilan (5 vus, 2 questions),
  les 2 shorts n'en ont pas. Pas une faute : la série exponentielle n'en a pas non plus (25 shorts Tle sur 63 en ont).
  Rien à corriger. ⏳ Seul reste : push de Frédéric, Vercel, pages en 200, puis coach `--ecrire` (5 vidéos).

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
- Planches 1re passe (05/12 10 h 15) :
  · E2 : « e^{ax}= a × y » collés (exposant hors boîte) → v3 décalé ; graduation « 2 » sous « t (heures) » → étiquette au-dessus de l'axe ; copie : lignes de tailles différentes.
  · E3 : « y = −b/a » posé sur les courbes (elles se rejoignent à droite) → à gauche ; cartes « y =4 » mal espacées (2 morceaux) → une seule formule « y = 4 » ; copie idem.
  · Socle `ecran_copie` : chaque ligne trop large était rétrécie SEULE → maintenant MÊME facteur pour toutes les lignes.
  · S1 : vapeur sous l'échelle des ceintures, équation sur « chaud / tiède », « θ = 20 » sur les courbes, rangée A/B/C réduite sur l'échelle, « soupe » sur « θ (°C) », « Et toi ? » (40) sur l'échelle → tout redescendu / réduit. Fin « @eleveai974 » ✅, rebours ✅, Ti-Margo absent de l'écran commentaire ✅, lettres B/C, B/A, A ✅.
- Planches 2e passe (05/12 10 h 39 → 10 h 52) : E3 « y = −b/a » frôlait encore la 2e courbe → sous la droite y = 2 ; S1 « Et toi ? » (36 puis 32) touchait encore l'échelle → 30 à y 3,62 ; 3e aperçu S1 12 h 05 : OK.
- Branchement : titres des miniatures paysages trop larges (« RÉSOUDRE UNE ÉQUATION » 1 092 px pour 880) → « RÉSOUDRE » / « y' = ay ». `scripts/vignettes-videos.py` s'arrête sur un `_muet.mp4` d'une autre session (`margo-rd/03-ce1-plan`) : nos vignettes étaient déjà faites. `miniatures-shorts-grille.json` a un format mixte : `outils-commit-cles.py` le refuse → entrée insérée en texte, commit par chemin (diff = nos 23 lignes seulement).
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
