# REPRISE — Ti Margo, FIN DU CE1 (90 micros, 180 vidéos), par lots — commencé le 30/11/2026

Décision du 30/11 (mémoire `priorite-poste1-cp-6e.md`) : le poste 1 finit toutes les micros du CP à la 6e en dessin animé Ti Margo. Pas de planche manga.
Inventaire : `node scripts/inventaire-videos-cm-college.cjs ce1` → 147 micros, 57 finies, 90 sans paysage ni short.
Déjà branchés (ne pas refaire) : calcul CE1, multiplication CE1, suites CE1, problèmes CE1.
Modèles : `REPRISE-ti-margo-problemes-ce1-ce2.md`, `REPRISE-ti-margo-ce1-calcul.md`, mémoire `serie-calcul-ce1-ti-margo.md`.

## Les lots
| Lot | Domaine | Micros | Nb | Script | Séries | Dates YouTube |
|---|---|---|---|---|---|---|
| 1 | Nombres entiers ≤ 1 000 | `ce1_entier_*` | 13 | `SCRIPTS-ti-margo-ce1-nombres.md` | `margo-ent-ce1[-paysage]` | 30/12/2027 → 11/01/2028 (réservé) |
| 2 | Fractions | `ce1_fraction_*` | 13 | à écrire | `margo-fra-ce1[-paysage]` | à réserver après le lot 1 |
| 3 | Longueurs + masses | `ce1_longueur_*`, `ce1_masse_soupeser`, `ce1_masse_comparer` | 11 | | | |
| 4 | Durées + ordinaux | `ce1_duree_*`, `ce1_ordinal_*` | 13 | | | |
| 5 | Repérage + droites et segments | `ce1_espace_*`, `ce1_reperage_*`, `ce1_droite_*` | 13 | | | |
| 6 | Figures planes et angles | `ce1_figure_*`, `ce1_angle_*` | 10 | | | |
| 7 | Solides + algorithmique | `ce1_solide_*`, `ce1_algo_*` | 10 | | | |
| 8 | Données | `ce1_donnees_*` | 7 | | | |

Les dates sont FIXES : lire et écrire `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` AVANT de brancher
(le CP fin a pris 02/12 → 29/12/2027 le 30/11 ; d'autres séries peuvent réserver entre deux lots : relire le fichier à chaque lot).

## La chaîne (par lot), comme pour les problèmes CE1-CE2
1. Voix dans `manim/SCRIPTS-ti-margo-ce1-<domaine>.md` → collées EN ENTIER à Frédéric → STOP jusqu'à son « go ».
2. JSON `manim/voix/margo-<abr>-ce1-<ep>-{paysage,short}.json` (adapter `side-session-notes/local_fff498f8-…/prob/md2json.py`),
   WAV : `powershell -NoProfile -File scripts/generer-voix.ps1 -Fichier <json> -Debit -6`, instants `python scripts/ti-margo-cues.py <série> <ep>`.
3. Socle commité PAR CHEMIN (JSON, WAV, cues, séries `films/<série>.json`, dessins communs).
4. Filles par paquets (4-6 micros chacune), relève à 65-70 % de contexte ; consignes et état dans `side-session-notes/local_fff498f8-…/ce1-fin/`.
5. HD : UNE à la fois sur tout le poste, sous le verrou noclobber `side-session-notes/local_b3fb1aff-…/hd-verrou.txt` ; rien sous 2,5 Go libres.
   Relecture image par image (compteur visible, rien de rogné), miniatures gabarit A des shorts.
6. Branchement : vignettes, R2 `ce1/maths/ti-margo/<num>-ce1-<ep>/`, manifeste + videos-r2 + bilans en « index = HEAD + nos clés »,
   puis `node scripts/brancher-videos-coach.mjs --ecrire --id …` (notion_ressources). Prévenir le chef d'orchestre (local_fff498f8).
7. Pendant le rendu d'un lot, écrire les voix du suivant.

## État
- [x] 30/11 : inventaire, 8 lots définis, voix du lot 1 écrites (39 questions : 13 A / 13 B / 13 C, vérifié par script), SOUMISES à Frédéric.
  Plage YouTube du lot 1 réservée : 30/12/2027 → 11/01/2028. ⛔ Aucun WAV ni rendu avant son « go ».
- [ ] Lot 1 : « go » de Frédéric → JSON, WAV, socle, filles, HD, branchement.

⛔ Jamais de push, jamais `generer-videos-r2.mjs`, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.
