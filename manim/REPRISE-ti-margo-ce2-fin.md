# REPRISE — Ti Margo, FIN DU CE2 (86 micros, 172 vidéos), par lots — commencé le 09/12/2026

Décision du 09/12 (Frédéric : « continue les vidéos du primaire » ; mémoire `objectif-cp-6e-toutes-micros-videos-devant-ixl.md`) :
toutes les micros CP → 6e en dessin animé Ti Margo. Le CP est fini, le CE1 finit avec son lot 7.
Inventaire : `node scripts/inventaire-videos-cm-college.cjs ce2` → 136 micros, 50 finies, 86 sans paysage ni short.
Déjà faits (ne pas refaire) : suites, problèmes, longueurs, masses, contenances, monnaie (Idriss), périmètre, solides.
Modèle : la fin du CE1, `REPRISE-ti-margo-ce1-fin.md` (même chaîne, mêmes outils dans `side-session-notes/local_fff498f8-…/ce1-fin/`).

## Les lots (par domaine du BO)
| Lot | Domaine | Micros | Nb | Script | Séries | Dates YouTube |
|---|---|---|---|---|---|---|
| 1 | Nombres jusqu'à 10 000 + addition-soustraction | `ce2_entier_*` (7), `ce2_addition_posee`, `ce2_soustraction_posee`, `ce2_add_sous_*` (4) | 13 | `SCRIPTS-ti-margo-ce2-nombres-addition.md` | `margo-na-ce2[-paysage]` | 24/05 → 05/06/2028 (réservé 09/12) |
| 2 | Multiplication + division + calcul multiplicatif | `ce2_tables_*` (2), `ce2_multiplication_*` (5), `ce2_division_*` (5), `ce2_calcul_doubles_moities`, `ce2_calcul_multiplier_4_8`, `ce2_calcul_multiples_25`, `ce2_calcul_distributivite` | 16 | `SCRIPTS-ti-margo-ce2-multiplication-division.md` | `margo-md-ce2[-paysage]` | 06/06 → 21/06/2028 (réservé 09/12) |
| 3 | Fractions + calcul mental additif | `ce2_fraction_*` (10), `ce2_calcul_complements`, `ce2_calcul_decomposer`, `ce2_calcul_ajouter_9_19`, `ce2_calcul_soustraire_9_19`, `ce2_calcul_dizaines_entieres`, `ce2_calcul_fluence`, `ce2_calcul_defi` | 17 | `SCRIPTS-ti-margo-ce2-fractions-calcul.md` | `margo-fc-ce2[-paysage]` | 24/06 → 10/07/2028 (réservé 12/12) |
| 4 | Durées + données | `ce2_duree_*` (6), `ce2_donnees_*` (8) | 14 | `SCRIPTS-ti-margo-ce2-durees-donnees.md` | `margo-dd-ce2[-paysage]` | 11/07 → 24/07/2028 (réservé 12/12) |
| 5 | Droites, angles et figures planes | `ce2_droite_*`, `ce2_angle_*`, `ce2_segments_codage` (6), `ce2_figure_*` (7) | 13 | | | |
| 6 | Repérage, symétrie et algorithmique | `ce2_reperage_*` (4), `ce2_symetrie_*` (4), `ce2_algo_*` (5) | 13 | `SCRIPTS-ti-margo-ce2-reperage-symetrie-algo.md` | `margo-rsa-ce2[-paysage]` | 07/08 → 19/08/2028 (réservé 14/12) |

Total 13 + 16 + 17 + 14 + 13 + 13 = 86.
Les dates sont FIXES : lire et écrire `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` AVANT de brancher.
Dossiers R2 : `ce2/maths/ti-margo/<num>-ce2-<ep>/` ; `01-ce2-operation` → `10-ce2-defi` sont PRIS (problèmes) : vérifier chaque nom.

## La chaîne (par lot), comme au CE1
1. Voix dans `manim/SCRIPTS-ti-margo-ce2-<domaine>.md` → montrées EN ENTIER à Frédéric → STOP jusqu'à son « go ».
2. JSON `manim/voix/margo-<abr>-ce2-<ep>-{paysage,short}.json` (adapter `ce1-fin/md2json-sda.py`), WAV `scripts/generer-voix.ps1 -Fichier <json> -Debit -6`,
   instants `python scripts/ti-margo-cues.py <série> <ep>`.
3. Socle commité PAR CHEMIN (JSON, cues, séries `films/<série>.json`, dessins communs ; WAV ignorés).
4. Filles par groupes d'épisodes (4-6 chacune), 3 séries vidéo au plus en même temps sur le poste ; relève à 65 % de contexte.
5. Contrôles -ql ; HD UNE à la fois par la file centrale `side-session-notes/local_fff498f8-…/file-hd` ; verrou `local_b3fb1aff-…/hd-verrou.txt`
   (après chaque -ql, laisser passer une ligne HD) ; jamais sous 2,5 Go libres ; ne jamais tuer msedge/chrome.
6. Relecture image par image (titre « Ce que tu as appris » hors de l'ardoise, poing de Ti Margo loin du bord, compteur visible), gabarit A des shorts.
7. Branchement EN LOCAL : vignettes, R2, manifeste + videos-r2 + bilans (adapter `ce1-fin/branchement-fa/`). Coach (`brancher-videos-coach.mjs --ecrire --id …`)
   SEULEMENT APRÈS le push de Frédéric. ⛔ Jamais de push, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.

## État
- [ ] 09/12 : inventaire, 6 lots, voix du lot 1 écrites (39 questions : 13 A / 13 B / 13 C, vérifié par script : aucune lettre répétée dans un épisode,
  aucun trio chiffré rangé, aucun doublon), SOUMISES à Frédéric. YouTube 24/05 → 05/06/2028 réservé. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [x] 09/12 : lot 1 « go » de Frédéric. Socle e2370bfa8 (26 JSON, 195 WAV ignorés, instants, séries `margo-na-ce2[-paysage]`, sorties `manim/sorties/margo-na/`,
  dessins communs `films/margo-dessins-ce2-nombres.js` : mcduNA, poseeNA, droiteNA). Outils `ce2-fin/` ; filles A 01-07 et B 08-13 lancées.
- [x] 09/12 soir (mère relève) : voix du lot 2 écrites (16 micros, n° 14 à 29, 48 questions : 16 A / 16 B / 16 C, vérifié par script),
  SOUMISES à Frédéric. YouTube 06/06 → 21/06/2028 réservé.
- [x] 10/12 matin : lot 2 « go » de Frédéric. Socle (32 JSON, 240 WAV ignorés, instants, séries `margo-md-ce2[-paysage]`,
  sorties `manim/sorties/margo-md/`) ; outils `ce2-fin/md2json-md.py`, `voix-md.sh`. Filles du lot 2 : feu vert du chef d'abord.
- [ ] 12/12 (mère lots 3-6, local_f3c4484b) : voix du lot 3 écrites (17 micros, n° 30 à 46, 51 questions : 17 A / 17 B / 17 C, vérifié par
  `ce2-fin/verifier-voix.py` du dossier de notes local_f3c4484b : aucune lettre répétée, aucun trio chiffré rangé, aucun doublon), SOUMISES à Frédéric.
  YouTube 24/06 → 10/07/2028 réservé. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [ ] 12/12 : « go » de Frédéric pour le lot 3. Avant le socle, 15 métiers de paysage déjà pris au CE1 remplacés (décor seulement ; liste dans le
  préambule du script). Socle : 34 JSON `manim/voix/margo-fc-ce2-*`, 255 WAV, instants `films/margo-fc-ce2[-paysage]-cues.js`, séries
  `films/margo-fc-ce2[-paysage].json/.js`, sorties `manim/sorties/margo-fc/<num>-ce2-<ep>/`. Consignes des filles, durées, état :
  dossier de notes local_f3c4484b…/ce2-fin/ (consignes-filles-lot3.md, durees-wav-fc.json, filles-etat-lot3.md). Filles : après le feu vert du chef.
- [ ] 12/12 après-midi (relève de la mère, local_a495cf7d) : voix du lot 4 écrites (14 micros, n° 47 à 60, 42 questions : 14 A / 14 B / 14 C,
  vérifié par `verifier-voix.py` : aucune erreur). 14 métiers manuels absents du TEXTE ENTIER des 17 scripts Ti Margo. YouTube 11/07 → 24/07/2028
  réservé. À SOUMETTRE à Frédéric. ⛔ Aucun JSON, WAV ni rendu avant son « go ».
- [ ] 14/12 (mère du lot 6, local_7524588b) : voix du lot 6 écrites (13 micros, n° 74 à 86, 39 questions : 13 A / 13 B / 13 C, `verifier-voix.py` :
  aucune erreur). 13 métiers manuels absents du TEXTE ENTIER des scripts Ti Margo. YouTube 07/08 → 19/08/2028 réservé. SOUMISES à Frédéric.
  14/12 : « Go, voix validées » de Frédéric, sans retouche. Socle dès le « push fait » du chef.
