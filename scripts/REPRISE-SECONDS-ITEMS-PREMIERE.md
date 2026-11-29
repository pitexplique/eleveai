# Reprise — les seconds items de Première maths

Chantier ouvert le 28/11/2026, poursuivi le 29. Branche `poste2`.
**Les lots 1 et 2 sont poussés ; le lot 3 est commité, non poussé** — c'est le
chef d'orchestre qui pousse, jamais cette session. Rien n'a été écrit en base.

Cette note est écrite pour quelqu'un qui ne sait rien du chantier. Elle suffit
à reprendre : rien d'important n'est ailleurs.

---

## 1 · Le problème, en trois phrases

Le coach a deux vues. En vue **simple** il pose une question ; en vue
**complète** il en propose DEUX, à choisir. Pour servir une paire, il faut deux
items dans la banque pour la même micro-compétence.

À l'ouverture du chantier, **101 des 210 micros de Première maths n'avaient
qu'UN générateur**. Depuis le 28/11, le réglage `ACCEPTER_GABARIT_UNIQUE`
(`lib/tutor-v4/tutorEngineV4.ts`) empêche la panne : le coach tire alors deux
fois le même gabarit. Mêmes mots, d'autres nombres.

⭐ **Ce n'est pas un choix pour l'élève.** D'où ce chantier : écrire le second
item, pour de bon.

## 2 · Où en est le compte

Mesuré avec la commande du § 5, sur l'état final — jamais déduit d'un delta.

| | à l'ouverture | aujourd'hui |
| --- | ---: | ---: |
| micros qui vivent dans **les deux** modes | 109 | **142** |
| micros fragiles (1 seul générateur) | 101 | **68** |
| items en banque | 617 | **650** |
| micros mortes (0 item, ou 1 item figé) | 0 | **0** |

Et par `verifier-demarrage-tout.ts --etalon premiere maths` : les **210 micros**
de la classe démarrent **franches dans LES DEUX modes**, 0 détournée, 0 qui
lève. C'est la mesure qui tranche, pas l'arithmétique d'un delta.

**Lot 1 (fait)** — les 8 micros de `auto_developper_factoriser` et
`auto_equations`.
**Lot 2 (fait)** — les 5 micros de `auto_signe_expression` et `auto_formules`.
**Lot 3 (fait, 29/11)** — les **20 micros `auto_*`** qui restaient : toute la
partie 1 de l'épreuve anticipée est désormais servie en paires. ⭐ Les SEPT
notions du lot 3 ont disparu de la liste des fragiles — plus une seule.

Les 13 items des lots 1 et 2 vivent dans **un seul fichier** :
`lib/tutor-v4/questionBank/premiere/maths/automatismes-algebre-renfort.ts`,
branché une fois pour toutes dans l'`index.ts` de la même banque. Son en-tête
porte un tableau qui dit, micro par micro, ce que fait l'item 1 et ce que fait
le second : **c'est le meilleur exemple à lire avant d'écrire le lot suivant.**

## 3 · Le lot 3 (fait le 29/11) : les 20 micros `auto_*`

La **partie 1 de l'épreuve anticipée** (6 points, QCM, 8 à 12 questions) est
désormais entièrement servie en paires. Trois banques sources, donc **trois
fichiers de renfort**, chacun branché dans l'`index.ts` de la banque :

| fichier écrit | micros | ce que fait le second item |
| --- | ---: | --- |
| `automatismes-calcul-renfort.ts` | 8 | l'ordre → le SIGNE · le cas NÉGATIF · comparer à $\frac{1}{2}$ · DIVISER des fractions · l'INTRUS · décomposer ($\times 99$) · estimer un QUOTIENT · tester quatre résultats |
| `lecture-graphique-renfort.ts` | 9 | lire des COORDONNÉES · tester quatre POINTS · un seuil vers le BAS · le signe d'une PARABOLE · tout le TABLEAU de variations · une baisse et ses 3 allures · proportionnel ou pas · la pente comme DÉPLACEMENT · les cas limites $a = 0$ et $b = 0$ |
| `automatismes-stats-renfort.ts` | 3 | la valeur MANQUANTE · la médiane dans un TABLEAU D'EFFECTIFS · $Q_3$ avec $\frac{3n}{4}$ non entier |

⭐ Les neuf micros graphiques portent toutes une **figure**, construite DANS le
`generate()`. `lecture-graphique.bank.ts` exporte désormais ses deux
constructeurs (`canvasDroite`, `canvasParabole`) : le renfort les importe. Il
ajoute `graphe()`, parce que ses figures ont besoin d'un cadre choisi — un stock
de 30 boîtes ne tient pas dans un repère qui s'arrête à $6$ — et d'une
horizontale de seuil (`misesEnEvidence.horizontale`).

## 3 bis · Le lot 4 : ce qui reste

**68 micros**, mesurées le 29/11 : `expo_*` 17, `info_*` 14, `quad_*` 12,
`lin_*` 12, `alea_*` 9, et 4 de reliquat. La commande du § 5 les liste toujours
à jour — ne pas se fier à ce chiffre-ci, qui périme.

Les trois banques du lot 3 exportent maintenant leurs helpers (`pick`,
`shuffle`, `fr`, `makeChoices`, `exp`, et les constructeurs de figure) : un
renfort de plus n'a plus à les chercher. Les banques du lot 4
(`parabole.bank.ts`, `fonction-exponentielle.bank.ts`,
`information-chiffree.bank.ts`, `fonctions-affines.bank.ts`,
`probabilites-conditionnelles.bank.ts`…) ne les exportent PAS encore : un
`sed -i 's/^function /export function /'` sur la banque source, et l'import
dans le renfort. ⛔ Ne pas recopier : une copie dérive.

## 4 · ⭐ LA RÈGLE QUI DÉCIDE DE TOUT : un autre GESTE, pas un autre habillage

Un second item qui repose la même question sous d'autres mots ne sert à rien :
le mode complet montrerait deux fois le même travail, et l'élève n'aurait
toujours pas de choix. **Avant d'écrire, lire l'item 1 de la micro, et prendre
une autre entrée.** Les treize gestes qui ont marché, sur les deux lots :

| quand l'item 1 fait… | le second fait… |
| --- | --- |
| le calcul complet | **cibler** un seul coefficient, sans tout développer |
| une identité remarquable | **l'autre** identité du programme |
| le cas général | **le cas limite** : zéro, négatif, valeur interdite |
| deux binômes | le facteur **`x` tout seul** (la solution 0 qu'on oublie) |
| donner l'équation | **la situation** à partir de laquelle on la pose |
| « résous » | **« combien de solutions »** · **« pour quelle valeur est-ce impossible »** |
| l'intervalle à trouver | **tester** quatre valeurs proposées |
| « où est-ce positif » | **« où ça s'annule »** (le calcul qui vient avant) |
| un coefficient positif | un coefficient **négatif** : le sens s'inverse |
| une lettre à remplacer | **deux** lettres, dont une de valeur négative |
| une formule à un piège | une formule à **deux** pièges |
| lire un signe pour conclure l'ordre | **l'inverse** : l'ordre connu, quel est le signe ? |
| le cas POSITIF | le cas **NÉGATIF**, où la règle s'inverse |
| comparer entre eux | comparer à un **REPÈRE** ($\frac{1}{2}$, $1$) |
| une opération | **l'autre** opération (soustraire → diviser) |
| convertir dans un sens | repérer **l'INTRUS** parmi quatre écritures |
| appliquer les priorités | **DÉCOMPOSER** pour que ça se fasse de tête |
| estimer un produit | estimer un **quotient** |
| juger UN résultat | **balayer quatre** résultats |
| ce que mesure un axe | **lire** les coordonnées d'un point |
| calculer l'ordonnée d'une abscisse | **tester** quatre points |
| un seuil franchi vers le haut | vers le **BAS** : la zone change de côté |
| le signe d'une DROITE | le signe d'une **PARABOLE** : deux frontières |
| UN intervalle de variation | **tout le tableau**, sommet compris |
| comment ça augmente | comment ça **diminue**, et à quelle allure |
| droite ou courbe | **linéaire ou affine** : « droite donc proportionnel » est faux |
| avancer de $1$ | avancer de $k$ : la pente comme **déplacement** |
| $y = ax + b$ complet | les **cas limites** $a = 0$ et $b = 0$ |
| calculer un indicateur | retrouver une **valeur manquante** |
| une série listée | un **tableau d'effectifs** : il faut cumuler |
| $Q_1$, rang entier | $Q_3$, rang **non entier** : on monte |

⭐ Et le leurre n°1 doit être **l'erreur que l'élève commet vraiment** : le
double produit oublié, zéro qui serait négatif, le sens de l'inégalité gardé,
la racine du numérateur prise pour la valeur interdite.

## 5 · La méthode, pas à pas

```powershell
# 1 · Ce qui manque, et où — la source de vérité du chantier
npx tsx scripts/mesurer-items-par-micro.ts premiere maths

# 2 · La FORME, après écriture : des centaines de tirages par item
npx tsx scripts/relire-seconds-items.ts <fichier de renfort> --controle

# 3 · ⭐⭐ LES MATHS : tirer des exemples et LES LIRE soi-même
npx tsx scripts/relire-seconds-items.ts <fichier de renfort> --exemples=3

# 4 · Les cinq garde-fous de la maison, tous à l'EXÉCUTION
npx tsx scripts/verifier-notion-item.ts
node --experimental-strip-types scripts/verifier-generateurs.mjs premiere maths 600
npx tsx scripts/verifier-doublons-choix.ts premiere maths
npx tsx scripts/verifier-latex.ts
npx tsx scripts/verifier-devinabilite-runtime.ts premiere maths

# 5 · Le compte a-t-il bougé du bon nombre ? (recompter, jamais déduire)
npx tsx scripts/mesurer-items-par-micro.ts premiere maths

# 5 bis · LES FIGURES : un SVG coupe ce qui dépasse SANS un mot
npx tsx scripts/extraire-figures-banque.ts <fichier de renfort> figures.json --tirages=3

# 6 · Les paires se forment-elles VRAIMENT ? — EN PROCESSUS, sans serveur,
#     et c'est lui qui compte MICRO PAR MICRO dans les deux modes
npx --yes tsx@4 scripts/verifier-demarrage-tout.ts --etalon premiere maths

# 6 bis · Par la ROUTE HTTP (voit le routage de classe) — exige un npm run dev.
#         ⚠️ Inutilisable quand une autre session occupe déjà le port du dossier.
npx tsx scripts/verifier-demarrage-coach.ts --classe=premiere --matiere=maths --mode=complete
```

⭐⭐ **L'étape 3 est celle que nul script ne remplace.** Un code de sortie vert
ne dit rien de la justesse ni de la vraisemblance d'un énoncé. Sur les deux
lots, **tous les vrais défauts sont sortis de la lecture**, aucun des cinq
vérificateurs :

| défaut | ce qu'il était |
| --- | --- |
| un leurre `(x-2)(1)` | juste, mais on l'écarte d'un coup d'œil : il ne mesure rien |
| deux fois le nombre 8 dans un énoncé de tarifs | on relit trois fois pour savoir lequel est lequel |
| un facteur `(x - 0)` | juste au calcul, illisible à l'œil |
| « un ballon de 20 kg » | **juste au calcul, faux au monde** |

Le dernier est le plus instructif : un énoncé invraisemblable fait douter
l'élève de sa lecture, pas de son calcul. **Lier les paramètres entre eux dès
qu'un contexte les relie** (chaque mobile porte désormais ses masses
plausibles).

## 6 · Les contraintes de cette classe, non négociables

- **QCM pour toute réponse qui est une EXPRESSION.** « 4x^2-20x+25 » et
  « 25-20x+4x² » sont la même réponse pour un élève et deux chaînes pour la
  machine : on ne sanctionne pas une frappe. Les NOMBRES passent en `short`
  (`number_equal` normalise la virgule).
- **Sans calculatrice** : l'épreuve l'est, et `calculatriceAutorisee` est faux
  pour cette classe. Tout se calcule de tête.
- ⛔ **Pas de discriminant** : hors programme. Les racines se lisent sur une
  forme factorisée.
- ⛔ **Suites géométriques à termes strictement positifs.**
- **Les quatre choix doivent S'EXCLURE** : aucun ne peut être « aussi juste »
  que le bon. Aucun instrument ne le voit — c'est à la relecture de le dire.
- **La bonne réponse n'est ni la plus longue ni la plus courte** : deux leurres
  courts, deux longs. (`verifier-devinabilite-runtime` mesure, 35 % visé.)
- **Une figure dès qu'une question peut en porter une**, et des contextes réels
  tirés de `lib/tutor-v4/knowledge/maths/premiere/situations.ts` (30 situations
  rangées par notion : c'est le réservoir d'énoncés, pas de la décoration).
- ⛔ **Jamais un « soit f(x) = … » nu** : ces élèves ont besoin de graphiques,
  de tableaux et de situations concrètes.

## 7 · Les pièges payés, pour ne pas les repayer

1. ⭐⭐ **Un outil hors du dépôt meurt avec sa session.** La boucle de
   relecture et celle des 400 tirages ont vécu deux fois en `.tmp-` avant
   d'être écrites dans `scripts/relire-seconds-items.ts`. Sans ça, la session
   suivante repart de zéro — ou saute l'étape.
2. ⭐ **Cet outil a trouvé un défaut dès son premier passage** : un
   « $-2 \times 1 + 5$ » dans un contrôle numérique. Juste, mais illisible.
3. ⚠️ **Un QCM peut silencieusement passer à 3 choix.** `makeChoices`
   dédoublonne : si un leurre calculé tombe sur un autre, il DISPARAÎT sans un
   mot. Arrivé deux fois — l'opposé d'une valeur interdite qui tombait sur la
   racine du numérateur, et une racine à zéro. Vérifier chaque leurre calculé
   contre tous les autres, sur des centaines de tirages (`--controle` le fait).
4. ⭐ **`tsc` tranche plus vite qu'une relecture.** Il a refusé trois tests
   impossibles (`a === 1` sur une liste sans 1, `z !== interdite` entre deux
   listes disjointes). Un garde impossible ment sur ce qu'il protège.
5. **Les helpers de banque ne se recopient pas.**
   `automatismes-algebre.bank.ts` exporte désormais `pick`, `shuffle`, `fr`,
   `makeChoices`, `exp`, `trinome` : le renfort les importe. Une copie dérive.
6. ⛔ **`verifier-devinabilite-runtime.ts premiere` SANS la matière** échoue sur
   « QuestionBank V4 introuvable pour premiere/francais ». Ce n'est pas un
   défaut : passer `premiere maths`. Même piège que `auditer-banque-runtime.ts`,
   qui est un instrument de **français**.
7. ⛔ **Sous Windows, un `import()` dynamique veut une URL `file://`** :
   `import("C:\\…")` échoue sur « Received protocol 'c:' ». Utiliser
   `pathToFileURL`.
8. ⭐⭐ **LOT 3 : la relecture a encore trouvé ce que les six scripts ne voient
   pas.** Quatre défauts, aucun détecté par un code de sortie :
   · **« le lycée A est meilleure que le lycée B »** — l'adjectif ne suivait pas
     le genre du nom. Un contexte tiré porte désormais ses deux adjectifs
     accordés, pas un adjectif commun ;
   · ⭐ **« $\frac{5}{3} \div \frac{4}{3}$ »** — le plus instructif du lot. Juste
     au calcul, mais quand les deux dénominateurs coïncident l'élève peut
     diviser les numérateurs entre eux et tomber juste : le tirage enseignait
     exactement la règle que l'item dénonce, et dont l'explication dit « on ne
     divise JAMAIS les numérateurs ». **Juste au calcul, faux à
     l'enseignement** — une famille de défauts à chercher en plus de
     l'invraisemblance. D'où $d \neq b$ et $c \neq a$ ;
   · **« $y = x + -2$ »** — un `+ ${k}$` écrit à la main là où le fichier avait
     déjà un helper `constante()`. Aucun vérificateur ne lit une NOTATION ;
   · **une note de $3$ ou de $20$ au dernier devoir**, un tirage sur deux : les
     notes connues étaient tirées sans regarder la moyenne visée, et la dernière
     absorbait tout l'écart. Même leçon que le « ballon de 20 kg » du lot 2 —
     **lier les paramètres dès qu'un contexte les relie**.
9. ⚠️⚠️ **Le QCM à 3 choix est arrivé, et `--controle` l'a attrapé** (ce que la
   relecture seule n'aurait pas vu : il ne tombait que sur un tirage en quatre).
   Dans `auto_fct_appartenance_courbe`, **en $x = 0$ trois des quatre leurres
   s'effondrent d'un coup** — « le carré oublié », « l'erreur de signe sur le
   terme en $x$ » et « l'opposé de l'abscisse » donnent tous la bonne réponse —
   et avec $c = -1$ le leurre de secours tombait en plus sur celui de la
   constante. ⭐ Leçon : quand les leurres sont des ERREURS CALCULÉES, chercher
   la valeur de $x$ qui les rend toutes égales, et l'exclure. Lancer
   `--controle` avec **au moins 1 000 tirages** : à 600 le défaut sortait déjà,
   mais de justesse.
10. ⭐⭐ **LES FIGURES NE SE LISENT PAS DANS LE CODE NON PLUS.**
   `scripts/extraire-figures-banque.ts` (écrit le 29/11, § 5 bis) calcule chaque
   courbe sur tout son intervalle et dit ce qui SORT DU CADRE. Il a trouvé un
   défaut que personne ne voyait : le graphique du stock de masques descendait
   jusqu'à **$-13$ boîtes**, parce que le cadre allait un jour plus loin que la
   rupture. Un SVG coupe sans un mot, et c'est l'élève qui lit la figure.
   ⚠️ **Tous les dépassements ne sont pas des défauts** : une DROITE qui sort par
   le haut d'un repère carré est normale — les items de la banque source font de
   même. Il faut les voir, puis décider. ⛔ Un stock négatif, non.
11. ⛔ **`scripts/apercu-canvas.mjs` ne rend pas les `fonctionGraphique`** :
   il s'arrête sur « Unknown file extension ".css" » (le composant importe le
   CSS de KaTeX, que `jiti` ne sait pas charger). ⛔ Et
   `scripts/verifier-canvas.mjs premiere maths` s'arrête sur « Cannot find
   package '@/lib' », parce qu'une banque de la classe importe par l'alias.
   D'où le contrôle GÉOMÉTRIQUE du § 5 bis, qui passe par `tsx`. Ce qu'aucun des
   trois ne dit, en revanche, c'est si un mécanisme de figure est bien RENDU :
   pour `misesEnEvidence.horizontale` (la ligne de seuil) et pour une droite
   d'équation $y = b$ ($a = 0$), c'est `lib/canvas/FonctionGraphiqueCanvas.tsx`
   qu'il faut relire — les deux y sont, vérifié le 29/11.
12. ⛔ **`verifier-doublons-choix.ts premiere maths` dépasse les 10 minutes**
   sur cette classe : à lancer en arrière-plan, et sa sortie n'apparaît qu'à la
   fin si elle passe par un `tail`.
13. **`tsc` a encore tranché** : `indexOf` sur un tuple `as const` refuse un
   `number`. Il avait raison — deux colonnes pourraient porter la même valeur.
   L'indice se RETIENT dans la boucle, il ne se recherche pas après coup.
14. **2 anomalies LaTeX préexistantes en seconde** (`seconde_stat_lin_mult`,
   « espace après le `$` ouvrant — formule non rendue »). Pas de ce chantier,
   pas touché : c'est du contenu de seconde, à porter à Frédéric.
