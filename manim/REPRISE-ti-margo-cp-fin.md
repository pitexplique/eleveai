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

Dessins : comme les problèmes CE1-CE2, PAS de fichier de dessins commun ; chaque fille écrit des fonctions LOCALES suffixées par paquet
(règle, quadrillage, robot, plan, cubes / figures, solides, tableaux, diagrammes), recopiées d'un film à l'autre.
Consignes, durées, hd.sh, md2json.py, durees.py, avancement : `side-session-notes/local_fff498f8-…/cp-fin/`.

## État
- [x] 30/11 : inventaire, liste des 28 micros, 56 voix écrites et SOUMISES à Frédéric ; dates réservées. ⛔ Aucun WAV ni rendu avant son « go ».
- [x] 30/11 : Frédéric « Go, lance ». Socle e0ef70522 : 420 WAV (Julie −6, ignorés), instants (2 séries), séries `margo-fin-cp[-paysage]`.
- [ ] 2 filles au plus (consigne du chef, RAM) : f1 = 01-12 + 25-28 (longueurs, repérage, algo) ; f2 = 13-24 (figures, solides, données).
  Lancées par Frédéric le 30/11 : f1 local_91bcda00, f2 local_9983093e ; avancement dans `cp-fin/filles-etat.md`.
- [ ] HD : depuis le 30/11, FILE CENTRALE du chef (`side-session-notes/local_fff498f8-…/file-hd/`, STRATEGIE.md) : les filles y ajoutent leurs lignes puis s arrêtent ;
  30/11 20 h 30 : 18 HD faites (01, 02, 04, 07, 09, 10, 15, 17, 21) et RELUES par la mère (`cp-fin/relecture-hd.md`) ; 09 P corrigé (69114a520, remis en file), 04 P et 10 P à agrandir.
  Restent 19 épisodes (03, 05, 06, 08, 11-14, 16, 18-20, 22-28) chez les relèves f1-3 / f2-4 (cartes à cliquer par Frédéric).
  01/12 05 h : les DEUX FILLES ONT FINI (56 films commités et en file). HD relues et bonnes : 01-04 S, 07-09, 11, 13, 15, 17, 18, 21 ; le reste attend la file. Suite : `cp-fin/reprise-mere.md`.
  la MÈRE relit les planches HD (`python scripts/ti-margo-planche.py <mp4> <png>`) quand `file-hd/fait.txt` montre les 56 films à 0, et fait refaire (remettre la ligne) si besoin.
- [ ] Branchement : miniatures gabarit A des 28 shorts, vignettes webp, R2, manifeste + videos-r2 + bilans (index = HEAD + nos clés), coach notion_ressources
  (`node scripts/brancher-videos-coach.mjs --ecrire --id …`), puis prévenir le chef d orchestre (30/11 soir : local_d360aa23, qui tient le serveur de la file HD).
⛔ Jamais de push, jamais `generer-videos-r2.mjs`, jamais lancer la lecture d'une vidéo, commit PAR CHEMIN.
