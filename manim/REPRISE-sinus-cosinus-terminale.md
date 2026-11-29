# Série « Fonctions sinus et cosinus » — terminale spé

**Chantier ouvert le 27/11/2026 par Frédéric. Rien n'est produit à ce jour.**
Note de cadrage : elle existe pour que la session qui produira la série parte de ce qui a
été décidé, et non de ce qu'elle devine.

---

## 1. Le trou, mesuré

`fonctions_sinus_cosinus` est l'une des **16 notions de terminale spé sans aucune vidéo**.
Ses 4 micro-compétences n'ont **ni cours, ni short** — contrairement à `continuite_tvi`
qui avait au moins ses accroches. Sur la page du coach, les 4 lignes n'affichent aucun
bouton vidéo, ni le rouge « ▶ Vidéo », ni la petite case verticale.

| # | micro_id | libellé affiché à l'élève |
|---|---|---|
| 1 | `trigo_equation_cos` | Résoudre cos x = a ou sin x = a sur un intervalle |
| 2 | `trigo_inequation_cos` | Résoudre cos x ⩾ a ou sin x ⩾ a sur [−π ; π] |
| 3 | `trigo_etude_fonction` | Étudier une fonction construite avec sin et cos (dérivée, variations, extremum) |
| 4 | `trigo_primitives` | Primitiver et intégrer sin(ax+b) et cos(ax+b) |

⚠️ Dans le tableau ci-dessus le libellé du micro 2 est recopié **du catalogue**, qui écrit
`⩾`. ⛔ Ce glyphe (U+2A7E) **ne se rend pas dans la police des vidéos** : il sort en carré
vide, et ni le dry run ni l'audit ne le voient. Dans les scènes, écrire `≥` (U+2265).
Même piège pour `⩽` → `≤`.

## 2. Ce que Frédéric a demandé

- **4 paysages et 4 shorts** — un de chaque par micro-compétence.
- ⭐⭐ **« Il faudra bien montrer en animation les valeurs du cercle. »** Le cercle
  trigonométrique et ses valeurs remarquables doivent être **animés**, pas affichés comme
  un tableau figé. C'est l'exigence pédagogique de cette série : l'élève doit voir d'où
  viennent les valeurs, pas les lire. Elle vaut pour les paysages comme pour les shorts,
  et c'est elle qui distingue cette série d'un simple cours filmé.

## 3. L'ordre des travaux

Cette série vient **après** le chantier « rendre le coach robuste », décidé le même jour.
Ne pas l'ouvrir avant que le chef d'orchestre le dise.

## 4. Ce qui sert de modèle

La série `continuite_tvi`, finie le 27/11 dans la journée : 5 paysages écrits, mis en
voix, synchronisés, rendus, illustrés, envoyés sur R2, déclarés au registre et branchés au
coach. Sa note, `manim/REPRISE-continuite-tvi.md`, est le meilleur patron disponible —
méthode, structure d'un épisode, gabarit d'écran, et la liste des pièges payés ce jour-là.

⭐ Les instruments écrits pour elle resservent ici, dans `manim/poste2/` :
- `verifier-accroches-continuite-tvi.py` — une carte ne doit pas être réfutable en se
  rappelant le titre ou l'accroche mot pour mot ;
- `colonne-ne-donne-pas-la-reponse.py` — ni en lisant la colonne du même écran ;
- `controler-maths-*.py` — les affirmations chiffrées **recalculées**, pas relues ;
- `planches-tvi.sh` et `fraicheur-planches.py` — une planche ne sait pas que son script a
  bougé : forcer `PYTHONIOENCODING=utf-8`, effacer le MP4 avant le rendu, et refuser toute
  planche dont le MP4 est plus vieux que son script.

## 5. Les règles qui ne se discutent pas

- ⛔ Pas de rendu HD sans avoir **regardé la planche `-ql` à l'image**. Tout se contrôle en
  `-ql` ; le HD seulement quand on est certain.
- ⛔ Jamais `node scripts/generer-videos-r2.mjs` : il efface du registre toute vidéo non
  déclarée. Les clés s'écrivent **à la main**, avec `short` correctement renseigné — c'est
  ce champ, et non la forme de l'URL, qui décide de ce que l'élève reçoit.
- ⛔ Aucune publication YouTube, sans exception.
- ⛔ Les lignes de coach s'écrivent **après** le déploiement, une fois les URL appelées et
  le 200 obtenu. Une ligne écrite avant donne un bouton mort.
- ⛔ Le verrou de rendu HD est partagé (`%TEMP%/eleveai-rendu-hd.lock`) : une seule série
  en rendu à la fois sur la machine, et on ne force jamais un verrou trouvé pris.
