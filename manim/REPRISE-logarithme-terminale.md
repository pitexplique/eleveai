# Série « Fonction logarithme népérien » — terminale spé

**Chantier annoncé par Frédéric le 29/11/2026 : « quand sinus sera fini, on attaquera. »**
Rien n'est produit. Cette note existe pour que la série démarre sur ce qui est décidé,
et non sur ce qu'on devine — et pour que la décision survive à la conversation où elle
a été prise.

⛔ **Ne pas ouvrir cette série avant que « Fonctions sinus et cosinus » soit finie.** Le
verrou de rendu HD est unique sur la machine, et deux rédacteurs dans le même dossier
finissent sur les mêmes fichiers.

---

## 1. Le trou, mesuré le 29/11

`fonction_logarithme` (`boId` BOTSA3) est l'une des **15 notions de terminale spé sans
aucune vidéo**. Ses 6 micro-compétences n'ont **ni cours ni short** : sur la page du
coach, la notion affiche « Exercices » et « CM », mais aucun bouton vidéo.

| # | micro_id | libellé affiché à l'élève |
|---|---|---|
| 1 | `ln_definition` | Comprendre la fonction logarithme népérien |
| 2 | `ln_proprietes` | Utiliser les propriétés algébriques du logarithme |
| 3 | `ln_deriver` | Dériver une expression contenant un logarithme |
| 4 | `ln_equation_inequation` | Résoudre une équation ou inéquation avec logarithme |
| 5 | `ln_limite` | Étudier une limite avec logarithme |
| 6 | `ln_defi` | Résoudre un exercice type bac avec logarithme |

Soit **6 paysages et 6 shorts**, confirmé par Frédéric le 29/11 : « paysage et short
selon la même procédure ».

## 2. Ce qu'il faudra lui demander avant d'écrire

⭐⭐ **L'IDÉE VISUELLE EST DONNÉE — Frédéric, 29/11 : « ils doivent comprendre que
ln(exp(x)) = x ».**

C'est le fil de toute la série, et la symétrie par rapport à la droite d'équation y = x
en est la traduction géométrique : **ln et exp sont réciproques**, donc la courbe de ln
est l'image de celle de exp par cette symétrie. L'animation ne dit pas la propriété, elle
la fait voir — on part de x sur l'axe horizontal, on monte jusqu'à la courbe de exp, on
rebondit sur la bissectrice, on redescend par ln, et **on retombe sur x**. L'aller-retour
est l'identité.

⛔ Donc : `ln(exp(x)) = x` ne s'écrit jamais comme une règle à retenir avant d'avoir été
**parcourue à l'écran**. Même discipline que le cercle de sinus-cosinus, où aucune valeur
remarquable n'est écrite avant d'avoir été construite par sa figure.

### ⭐⭐ Les deux séries se correspondent MICRO PAR MICRO — mesuré le 29/11

`fonction_exponentielle` est couverte, ses 6 vidéos sont en ligne, et son découpage est
le miroir exact de celui du logarithme :

| exponentielle (en ligne) | logarithme (à produire) |
|---|---|
| `exp_definition` — « Une vidéo qui devient virale ? » | `ln_definition` |
| `exp_proprietes` — « Multiplier par e², puis par e³ ? » | `ln_proprietes` |
| `exp_deriver` — « À quelle vitesse le cœur redescend ? » | `ln_deriver` |
| `exp_equation_inequation` — « Quand ce titre va-t-il rattraper l'autre ? » | `ln_equation_inequation` |
| `exp_limite` — « Qui gagne la course vers l'infini ? » | `ln_limite` |
| `exp_defi` — « Quand y a-t-il le plus de médicament dans le sang ? » | `ln_defi` |

Six pour six, dans le même ordre. ⭐ **Chaque épisode du logarithme peut donc renvoyer à
son jumeau de l'exponentielle**, et la symétrie y = x devient le geste qui fait passer de
l'un à l'autre. C'est un fil que l'élève reconnaîtra d'une série à l'autre, pas seulement
d'un épisode au suivant.

⚠️ **Regarder les 6 vidéos de l'exponentielle avant d'écrire** : leurs titres sont des
questions concrètes (le médicament dans le sang, la course vers l'infini). La série du
logarithme doit leur répondre dans le même registre, pas changer de ton.

## 2 bis. ⭐⭐ LA PROCÉDURE, posée par Frédéric le 29/11

Elle vaut pour les paysages **et** pour les shorts, sans différence. Quatre temps, et on
ne saute pas de porte :

1. **On écrit les voix.** Le manifeste, puis les textes de voix des douze épisodes.
2. **On valide.** Les voix sont relues et validées **avant** tout enregistrement — après,
   chaque mot changé coûte un WAV et un rendu. ⚠️ Et une voix validée n'est pas une voix
   juste : la validation porte sur l'écriture, pas sur l'arithmétique, qui se relit à
   part et se recalcule au lieu de se relire.
3. **Puis on lance des sessions filles pour le rendu.** La production ne se fait pas dans
   la session qui a écrit : elle part d'une note de reprise exacte, dans des sessions
   dédiées.
4. **Puis un HD à la fois.** ⛔ Jamais un lot. Un rendu, son contrôle, et seulement
   ensuite le suivant.

⭐ **Pourquoi un HD à la fois**, pour que personne ne « gagne du temps » en l'oubliant :
un défaut trouvé sur le premier épargne les onze autres ; le verrou de rendu est partagé
avec les autres sessions de la machine et un lot le tient des heures ; et un HD ne sait
pas que son script a bougé — une correction entrée au milieu d'un lot rend la suite
incohérente sans que rien ne le dise.

Les cinq contrôles après chaque HD : la durée du MP4 comparée à celle de son `-ql`, la
résolution, la présence de la piste audio, la fraîcheur du MP4 par rapport à son script,
et zéro bord qui dépasse.

## 3. Le patron à suivre

Deux séries finies servent de modèle, dans cet ordre :

1. **`manim/REPRISE-sinus-cosinus-terminale.md`** — la plus récente, et la plus proche :
   elle décide le visuel **avant** le premier épisode (§ 6), et son § 11 porte la
   procédure de production dans les mots de Frédéric : voix validées, puis `-ql`
   regardés, puis **les HD un par un**, jamais en lot, avec cinq contrôles entre chaque.
2. **`manim/REPRISE-continuite-tvi.md`** — la chaîne complète, du manifeste au
   branchement au coach, et la liste des pièges payés le 27/11.

⭐ Les instruments réutilisables sont dans `manim/poste2/` :
`verifier-accroches-*.py` (une carte ne doit pas être réfutable en se rappelant le titre
ou l'accroche), `colonne-ne-donne-pas-la-reponse.py` (ni la colonne du même écran),
`controler-maths-*.py` (les affirmations chiffrées recalculées, pas relues),
`planches-tvi.sh` et `fraicheur-planches.py` (une planche ne sait pas que son script a
bougé).

⚠️ **Socle d'écran** : `trigo_ecrans.py` sert la série sinus-cosinus, `analyse_ecrans.py`
sert continuité/TVI et est **en production**. La convention terminale est de **recopier**
un socle, jamais d'importer ni de modifier celui d'une série déjà servie.

## 4. Les règles qui ne se discutent pas

- ⛔ Pas de rendu HD sans avoir **regardé la planche `-ql` à l'image**, et **un HD à la
  fois**, contrôlé avant le suivant.
- ⛔ Jamais `node scripts/generer-videos-r2.mjs` : il efface du registre toute vidéo non
  déclarée. Les clés s'écrivent à la main, avec `short` correctement renseigné — c'est ce
  champ, et non la forme de l'URL, qui décide de ce que l'élève reçoit.
- ⛔ Aucune publication YouTube, sans exception.
- ⛔ Les lignes de coach s'écrivent **après** le déploiement, une fois les URL appelées et
  le 200 obtenu. Une ligne écrite avant donne un bouton mort.
- ⛔ Trois propositions par question, qui s'excluent mutuellement : le socle n'en affiche
  que trois, une quatrième serait tronquée en silence.
- ⛔ `⩽` et `⩾` ne se rendent pas dans la police : écrire `≤` et `≥`.
- ⭐ Relève à 65 % de contexte : on s'arrête et on met la note à jour, même au milieu d'un
  épisode.

## 5. ⚠️ Mesuré le 29/11 : l'exponentielle n'a PAS de shorts

Les 6 vidéos de `fonction_exponentielle` sont en ligne (pages et MP4 à 200), mais toutes
les six sont `short=false` : **6 paysages, 0 short.** Sur les 12 notions de terminale spé
servies, c'est **la seule** dont les deux formats ne sont pas appariés — partout ailleurs
chaque micro a son paysage et son short.

Conséquence pour cette série : avec 6 paysages **et** 6 shorts, le logarithme sera mieux
servi que son jumeau. ⭐ Les 6 shorts de l'exponentielle sont donc un chantier à part
entière, et le moment le moins coûteux pour les écrire est **juste après ceux du
logarithme** — même socle d'écran, même cercle de notions, et la symétrie y = x déjà
construite.

⛔ Mais c'est une décision de Frédéric, pas une suite qui s'enchaîne d'elle-même : 6 shorts
de plus sont 6 rendus, 6 envois sur R2 et 6 lignes de coach.
