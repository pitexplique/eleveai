# REPRISE — Ti Margo, fin du CP (28 micros, 56 vidéos), 30/11/2026

Les 28 dernières micros du CP sans vidéo (`node scripts/inventaire-videos-cm-college.cjs cp` : 89 micros, 61 finies le 30/11) :
longueur (6), reperage (6), figures_solides (7), donnees (5), algorithmique (4). Aucune micro masquée.
Script : `manim/SCRIPTS-ti-margo-cp-fin.md` (84 questions : 28 A / 28 B / 28 C, vérifié par script ; 420 lignes de voix).
JSON : `manim/voix/margo-fin-cp-<ep>-{paysage,short}.json`, régénérés depuis le .md par
`side-session-notes/local_fff498f8-…/cp-fin/md2json.py` (lancer depuis la racine du dépôt).
Modèles : `REPRISE-ti-margo-cp-calcul.md` (calcul CP) et `REPRISE-ti-margo-problemes-ce1-ce2.md` (chaîne complète, dossier de notes `prob/`).

Séries prévues : `margo-fin-cp` (shorts) et `margo-fin-cp-paysage` (paysages), clés `margo-fin-cp-<ep>[-short]` (libres le 30/11).
Sorties : `manim/sorties/margo-fin/<num>-cp-<ep>/`. R2 : `cp/maths/ti-margo/<num>-cp-<ep>/`.
Dates YouTube FIXES, RÉSERVÉES le 30/11 dans `side-session-notes/local_06fe9108-…/dates-youtube-reservees.md` :
02/12/2027 → 29/12/2027, une paire par jour (CP 01 le 02/12 … CP 28 le 29/12). Vérifier à blanc avant d'écrire le manifeste.

Dessins NOUVEAUX à faire dans le socle (rien de tel dans les séries CP existantes) : règle graduée 0 → 10 avec objet posé,
mètre ruban, bandelettes bout à bout, quadrillage nu + pion qui avance case par case, plan de classe vu d'en haut,
assemblages de cubes (une épaisseur), figures (disque, carré, rectangle, triangle, carré sur la pointe), solides (cube, pavé, boule,
cône, cylindre ; dé qui se déplie), règle posée sur des points, tableau simple, tableau à double entrée, diagramme en barres gradué de un en un
SANS valeur sur les barres, bâtons en paquets de cinq, cartes d'instructions du robot, flèches de code, suites répétitives numérotées.
→ un module `films/margo-dessins-cp-fin.js` contrôlé sur image de test AVANT de lancer les filles.

## État
- [x] 30/11 : inventaire, liste des 28 micros, 56 voix écrites et SOUMISES à Frédéric ; dates réservées. ⛔ Aucun WAV ni rendu avant son « go ».
- [ ] Après le « go » : socle commité (JSON, WAV Julie −6, instants, séries, `margo-dessins-cp-fin.js`) ; consignes des filles dans `side-session-notes/local_fff498f8-…/cp-fin/`.
- [ ] Filles par paquets (proposition : 01-06 longueurs, 07-12 repérage, 13-19 figures, 20-28 données + algo), relève à 65-70 %.
- [ ] HD sous le verrou commun `side-session-notes/local_b3fb1aff-…/hd-verrou.txt` (1 seul rendu HD sur le poste, rien sous 2,5 Go libres), planches HD relues.
- [ ] Branchement : miniatures gabarit A des 28 shorts, vignettes webp, R2, manifeste + videos-r2 + bilans (index = HEAD + nos clés), coach notion_ressources
  (`node scripts/brancher-videos-coach.mjs --ecrire --id …`), puis prévenir le chef d'orchestre local_fff498f8.
⛔ Jamais de push, jamais `generer-videos-r2.mjs`, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.
