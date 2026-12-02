# Les 85 alarmes RAPETISSE des limites — relevé du chef, 02/12/2026

⛔⛔ **« 0 défaut franc » n'est pas « 0 alarme ».** La session des limites a
rapporté « dry run 126/126 écrans, 0 défaut franc, 17 familles sur 17 ». C'est
vrai. Et ses douze journaux portent **85 alarmes `RAPETISSE`**.

Un « défaut franc » est ce qu'un œil voit sur la planche. Une alarme est ce qu'un
instrument émet. Les deux comptes sont légitimes, **ils ne se remplacent pas**.

Source : `manim/poste2/dry-limites/*.log`, 12 journaux, aucun manquant.
Recompté le 02/12 à partir des journaux eux-mêmes, pas d'un rapport.

## Ce qui est FERMÉ : la devinabilité à la taille

Trois alarmes sur 85 viennent de `carte_choix()`, et les trois sont sur **le même
écran**, `e6 04-question` — `lim_defi` Q04 :

| carte | facteur |
|---|---|
| A | 0,59 |
| B | 0,62 |
| C ← la bonne (`q_reponse(cartes, 2)`) | **0,61** |

La bonne est **au milieu**. Écart maximum 0,62 / 0,59 = **1,051×**. C'est la seule
question de la série où une carte rapetisse — et c'est de là que sort le
« 1,05× » annoncé.

⭐ Et c'est normal que cette question-là garde des cartes longues : ses trois
cartes sont trois **méthodes**, qu'on ne peut pas réduire à une réponse nue comme
la règle de Frédéric le demande ailleurs. Le défaut y tombe autrement.

Contrôle indépendant sur les sources finales : **18 questions attendues, 18
LUES**, 0 liste de choix illisible, 0 hauteur inégale, 3 propositions partout.

## Ce qui ne l'est PAS : le texte qui porte la raison

Les 82 autres ne touchent pas les cartes. **35 des 85 tombent sous 0,75.**

Par type d'écran : `-finale` 22 · `-question` 20 · `b-reponse` 14 · `-accroche` 8
· `-theoreme` 6 · `-rediger` 4 · `-piege` 3 · le reste en miettes.

Par appelant : `t(larg=)` 43 · `pose()` 17 · `col()` 16 · `sous()` 5 ·
`carte_choix()` 3 · un `gauche()`, un `de()`, un `alimitedef()`.

Les plus sévères, toutes sur un écran de réponse, toutes par `t(larg=)` — la
cause même identifiée le matin et non encore purgée : une cote écrite en dur,
plus large que la bande réelle où le bloc est posé.

| facteur | écran | texte |
|---|---|---|
| 0,57 | `04b-reponse` | « C : c'est la VERTICALE, pas l'horizontale » |
| 0,59 | `07b-reponse` | « A : le signe du numérateur ne suffit pas » |
| 0,62 | `04b-reponse` | « B : c'est 1/(x − 2) qui change de signe » |
| 0,63 | `07b-reponse` | « C : une horizontale, pas une verticale » |
| 0,67 | `04b-reponse` | « B : 1/x ne vaut pas 1, il tend vers 0 » |
| 0,69 | `10-finale` | « Près d'une valeur interdite, il y a DEUX chemins… » |

À 0,57, un texte demandé à 32 px s'affiche à 18. C'est **l'élève qui vient de se
tromper, qui lit pourquoi**, et c'est cette ligne-là qui devient la plus petite de
l'écran. Et 22 sur `-finale` : le message à emporter rapetisse sur presque chaque
épisode.

## L'ordre donné

1. Les **35 sous 0,75** d'abord, en commençant par les **14 de `b-reponse`**.
2. Remède : **couper les LIGNES, jamais les mots**, et purger les `larg=` écrits
   en dur plus larges que la bande réelle.
3. Remesurer sur l'état final, et rendre **deux** nombres avec leur dénominateur :
   alarmes restantes sur 12 journaux, et combien sous 0,75.

⛔ **Aucun HD avant que ces 35 soient regardées à l'image.** Le périmètre est de
**8 HD** : 6 paysages et les 2 shorts sous 118 s de voix (`operations` 106,5 s et
`reference` 105,8 s ; les quatre autres dépassent).

---

## ⛔⛔ Addendum 17:25 — comment relire ce relevé sans se tromper

**Les 85 ci-dessus ne sont plus le compte courant.** La session a attaqué les
causes, et au moment où j'écris le dry run **tourne encore**. Deux de mes
commandes, à une minute d'intervalle, ont lu les mêmes chemins et rendu des
comptes différents (`e3` de 0 à 2, `e5` de 16 à 10). ⛔ **Un chiffre pris sur un
fichier en cours d'écriture n'est pas une mesure.**

### La règle de fraîcheur, qui m'a presque fait rapporter 46 alarmes mortes

J'ai d'abord comparé chaque journal à **sa seule scène** : les douze sont
ressortis « à jour ». C'était faux pour la moitié. Le socle partagé
`lim_ecrans.py` avait changé à 17:22:42 — six journaux lui étaient antérieurs.

⭐ **Un journal n'est frais que s'il est plus récent que TOUS les fichiers que le
rendu lit : sa scène, son socle, et le socle de son socle.** Un fichier partagé
périme des journaux dont la scène n'a pas bougé.

Le bon contrôle est **le journal le plus ancien contre l'écriture la plus
récente**, et il se demande en même temps que le chiffre qu'il garantit :
**trois nombres, pas deux** — le compte, le sous-seuil, et l'écart d'horodatage.

### Les shorts : ce qui est jugé, ce qui ne l'est pas

Les 17 alarmes des six shorts viennent **toutes** de `pose()`, et **8 sur 17
tombent sur `00-accroche`** — le texte qui décide si le spectateur reste.

Deux points qui changent le geste, vérifiés :
- `para()` arrange les lignes **puis** pose le groupe : la largeur est celle de la
  **plus longue ligne** et toute la pile prend une **échelle commune**. Il faut
  donc couper la plus longue, et il n'y a pas d'emphase accidentelle à craindre
  ici, contrairement aux finales.
- ⛔ **`LARG = 3.90` ne se touche pas** : la valeur est **identique dans
  `der_ecrans_short.py` et `ln_ecrans_short.py`**, les deux séries déjà en ligne.
  C'est l'étalon de la maison sur `frame_width = 4,5`, pas une cote accidentelle.
- Couper une ligne **affichée** ne touche pas la voix (`manim/voix/*.json` est
  séparé) : aucun WAV à refaire, aucune marque à ré-extraire, et l'audit qui
  compare l'écrit au dit reste voyant.

⚠️ **À signaler, hors périmètre, non réparé** : les shorts de la **dérivation** et
du **logarithme**, déjà en ligne, partagent ce `LARG = 3.90` et le même `pose()`.
Ils portent très probablement les mêmes rapetissements d'accroche. Mesuré : non.

---

## ⛔⛔ Addendum 17:30 — l'instrument de fraîcheur ne peut pas rendre son verdict

`manim/poste2/fraicheur-journaux-limites.py` ferme bien les dépendances (4 socles
sur 4 déclarés, lus et imprimés, et il nomme **le plus ancien** journal, qui est
celui qui date la mesure). Deux trous mesurés, l'un grave :

### 1. Appelé nu, il meurt avant de parler

    $ python manim/poste2/fraicheur-journaux-limites.py
    UnicodeEncodeError: 'charmap' codec can't encode character '⛔'

La ligne de verdict porte un ⛔, la sortie de cette machine est en **cp1252**, et le
script n'a aucune protection (`grep -c 'reconfigure\|encoding'` → **0**). Le `✅` de
la ligne de succès tombera sur le même mur.

⛔⛔ **Et le code de sortie ne distingue pas les deux cas**, mesuré sans tuyau :

| appel | code | ce qui s'est vraiment passé |
|---|---|---|
| nu | **1** | planté, **rien** regardé |
| `PYTHONIOENCODING=utf-8` | **1** | tout regardé, « 8 périmés » |

Un appelant qui ne lit que `$?` croira avoir mesuré. ⭐ **Trois codes, jamais
deux** : `0` frais · `1` périmé · `2` je n'ai pas pu mesurer. Et
`sys.stdout.reconfigure(encoding="utf-8")` au-dessus des `print`.

### 2. La fermeture oublie les marques

La scène lit ses marques au rendu, dry run compris :

    lim_defi.py:108   fichier_marques = "lim_defi_marques.json"

Elles ne sont pas dans la fermeture. Un journal postérieur à sa scène et à tous les
socles peut donc être **antérieur à ses marques** : durées mortes, verdict « frais ».
Ne mord pas à cet instant (marques 17:14:10 < plus ancien journal 17:24:52), mais
s'ouvrira au prochain passage sur la voix. À ajouter **par scène**, pas en socle.

### Mon propre piège de lecture, le même quart d'heure

`cmd | tail ; echo $?` rend le code de **`tail`**, pas celui de `cmd`. J'ai lu 0
deux fois sur un script qui rendait 1. Même famille que le `|| echo 0` : **un tuyau
avale le verdict du programme qu'on interroge.**

### Ce qui est bien jugé, en revanche

Les accroches ont été corrigées par **deux lignes à pleine taille**, pas par un `fs`
baissé. Baisser `fs` aurait fait taire l'alarme sans rien rendre à l'élève — et
fabriqué un angle mort. La cause traitée, l'alarme s'éteint en conséquence : c'est
l'ordre juste.
