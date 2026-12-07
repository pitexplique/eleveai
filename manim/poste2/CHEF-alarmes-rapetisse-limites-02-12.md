# Les alarmes RAPETISSE des limites — relevé du chef, 02/12/2026

> ⛔⛔ **CE RELEVE EST CELUI DU 02/12, ET SES TOTAUX SONT PERIMES.** Il disait
> **85 alarmes dont 35 sous 0,75** ; remesure le **06/12** sur les douze memes
> journaux, frais et complets : **44 dont 13**, et **3 des 13 sont le cas deja
> ferme** de ce fichier meme (les `carte_choix` d'`e6 04-question`), donc
> **10 actionnables**. ⭐ L'etat vivant est `manim/poste2/CHEF-06-12-ETAT-MESURE.md`.
>
> ⚠️ **Ce fichier s'appelait `CHEF-85-alarmes-rapetisse-limites.md`.** Il a ete
> renomme le 06/12 parce qu'**un nom de fichier ne se mesure pas : il s'avale**.
> Le prochain lisait « 85 » avant d'ouvrir le fichier. Le nom porte desormais la
> DATE du releve, qui ne pourrit pas, et non son compte, qui pourrit.
> ⭐ Ce qui restait vrai ici l'est reste : la METHODE, les arbitrages, et le cas ferme.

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

---

## ✅ Addendum 17:40 — les trois nombres, recomptés par le chef

Sur douze journaux que l'instrument déclare frais, et que j'ai recomptés moi-même :

| | mesuré par moi | au départ |
|---|---|---|
| défauts francs | **0** | 0 |
| alarmes `RAPETISSE` | **56** | 85 |
| sous 0,75 | **20** | 35 |
| pire facteur | **0,59** (trio uniforme de `e6 04-question`) | 0,57 |
| sorties de cadre `BORD` | **0** | — |

L'instrument répond maintenant **appelé nu**, emoji compris, et rend **0** :
« 12 sur 12 · absents 0 · PERIMES 0 ». Contrôle de sa fermeture par épisode, fait
à la main parce qu'un correctif peut mentir dans l'autre sens :

    les 6 paysages  17:27:50 → 17:30:04  >  lim_ecrans.py        17:22:42  ✅
    les 6 shorts    17:32:31 → 17:33:26  >  lim_ecrans_short.py  17:32:20  ✅

### ⛔ Et ma propre demande était un mauvais instrument

J'avais réclamé « le plus ancien journal **contre le dernier commit** ». Faux deux
fois : **`git commit` ne touche pas les mtimes** (marques écrites 17:14, commitées
17:34), et **un commit emporte des fichiers que le rendu ne lit jamais** — celui de
17:34 contenait l'instrument de fraîcheur lui-même. Mon nombre aurait crié au
périmé sur **douze journaux frais**. ⭐ **C'est la fermeture qui date une mesure,
pas un commit.**

⭐⭐ La formule juste est de la session : **une fausse péremption coûte des rendus,
une fausse fraîcheur coûte un rapport faux.** Sa première fermeture faisait
dépendre les six paysages du socle des **shorts** : 6 fausses péremptions, six
rendus relancés pour rien. Une fermeture trop LARGE est aussi fausse qu'une trop
étroite.

### Le correctif des accroches avait créé 4 défauts francs

Titres sur deux lignes, `Y_TITRE` les centre, première ligne **hors cadre par le
haut** : `BORD 00-accroche` sur s3 et s5. **C'est le garde qui a trouvé la
correction fautive.** Voilà pourquoi « corriger → re-rendre → relire » n'est pas
une formalité, et pourquoi le passage suivant se relit aussi.

### Le dernier passage ordonné, puis STOP sur les alarmes

1. Les 3 `t(larg=)` de `e6 03-theoreme` (0,71) — la méthode du bac, lignes coupées.
2. La raison de `e1 04b-reponse` (0,66) et les énoncés de `e6 04-question` (0,69)
   et `e4 07-question` (0,73) — un énoncé plus petit que les cartes qu'il commande
   est à l'envers.
3. Les 4 `page_finale` (0,69–0,73) : **ne pas défaire l'échelle commune**,
   raccourcir le point le plus LONG — cinq points remontent d'un geste.

**Laissés volontairement** : les 3 `carte_choix` du trio uniforme · les 2 « Mets
pause, et choisis ! » à 0,70, phrase **rituelle** que l'élève n'a pas à lire pour
agir · les 2 `sous()` et 3 `pose()` entre 0,72 et 0,74, où couper coûterait un mot.

⛔ Ensuite, plus d'alarmes : **les 102 écrans à l'image**. C'est là que les 12
défauts de la dérivation ont été trouvés, invisibles à 14 familles de marqueurs.

---

## ⛔ Addendum 17:50 — mon ordre était mal fait, et deux lignes manquent

Recompté : **53 alarmes · 17 sous 0,75 · 0 BORD · 12/12 frais**. La baisse de 20 à
17 est **exactement** les trois lignes du théorème de `e6`. Geste 1 fait et mesuré.

### Ce que le total cachait

Mon ordre portait **trois gestes** qui comptaient en vérité **dix lignes**. Résultat
ligne par ligne : **un geste fait**, un **tenté pour 0,01 de gain** et honnêtement
rapporté, et un **jamais exécuté, jamais mentionné** — trois textes nommés, aucun
touché :

    e1 04b-reponse  col()  0,66   la raison, pire alarme non-carte de la serie
    e6 04-question  col()  0,69   l'enonce, plus petit que les cartes qu'il commande
    e4 07-question  col()  0,73   -> RELACHE, voir ci-dessous

⛔⛔ **Le total ne pouvait pas le dire, et la session ne mentait pas.** C'est la règle
de l'instrument qui dit combien il a regardé, appliquée à un **ordre** : quand il
porte plusieurs lignes, il revient **ligne par ligne, mesure avant et après**, et
**les lignes se numérotent** pour qu'aucune ne disparaisse dans un « geste 2 ».

### Et ma propre contradiction, dans le même message

J'ai écrit « laisse ce qui est entre 0,72 et 0,74 » et, trois lignes plus haut,
ordonné un **0,73**. **Mon seuil n'était pas le même dans les deux moitiés d'un
seul message** — une session qui obéit à la lettre ne peut pas obéir aux deux.
`e4 07-question` est relâché. **Un ordre se relit contre lui-même, comme une mesure.**

### Le levier de `col()`, vérifié avant de redemander

    lim_ecrans.py:373   self._rapetisse(mob, BORD_X - xl, "col()")
                        mob.scale_to_fit_width(BORD_X - xl)

Comme `para()` : la largeur du groupe est celle de **sa plus longue ligne**, et tout
le bloc prend une échelle commune. Couper la plus longue remonte tout le bloc, sans
toucher au socle et sans perdre un mot.

### Les finales : geste abandonné, sur sa mesure

0,01 à 0,02 de gain. Cause donnée par elle : l'échelle est fixée par le plus long et
plusieurs points sont presque aussi longs — couper le premier laisse le second
décider. **Un levier réel et petit n'est pas un levier.** On n'y revient plus.

### Reste à faire

1. Les **deux** `col()` maintenus (0,66 et 0,69), en coupant la ligne la plus longue.
2. Les 12 planches, par le bon mécanisme — un `&` de shell en avait tué un après
   40 octets, « 0 planche » qui se présentait comme un succès.
3. **Les 102 écrans à l'image, un par un.** C'est là que ça se joue désormais.

---

## ⛔⛔⛔ Addendum 18:00 — un journal FRAIS peut être MORT, et ça ressemble à un progrès

Le plus coûteux de la journée, et **personne ne l'avait vu** — ni moi en auditant
l'instrument, ni la session qui l'a écrit.

L'instrument certifie :

    JOURNAUX LUS : 12 sur 12 · absents : 0 · PERIMES : 0
    ✅ posterieurs a leur scene, a leurs MARQUES et a tous les socles partages

Or :

| journal | lignes d'erreur | alarmes |
|---|---|---|
| `e6-lim_defi` | **7** | **2** (16 avant, mort à l'animation 61) |
| les 11 autres | 0 | — |

**Somme des douze : 44. C'était 53.** Un chef pressé lit « 9 alarmes corrigées ».
La vérité : **quatorze alarmes n'ont pas été mesurées.**

⛔⛔ **La fraîcheur date une mesure ; elle ne dit pas qu'il y a EU mesure.** Deux
portes, et il en manquait une :

1. **frais** — postérieur à la scène, aux marques, à tous les socles (fermeture ni
   trop large ni trop étroite) ;
2. **complet** — `0` ligne `ParseError|Traceback|Error|Exception` **et** le nombre
   d'écrans attendu atteint.

Un journal qui échoue à la seconde vaut **moins que pas de journal** : il fait
baisser un total, et une baisse se lit comme un progrès.

### La cause, et le remède qui n'est pas un verrou

Deux rendus Manim lancés dans le **même `media_dir`** se corrompent. Le motif
existe à côté, dans `manim/poste2/hd-derivation.sh` — mais pour les planches c'est
l'autre moitié qu'il faut : **un `--media_dir` propre à chaque rendu**
(`$TEMP/eleveai-planches-<cle>-$$`). Deux rendus peuvent alors tourner **ensemble**
sans se corrompre ; un verrou les sérialiserait pour rien. ⛔ Le verrou HD ne sert
pas à ça et ne se détourne pas.

### L'ordre, numéroté

- **L1** la porte de complétude dans l'instrument, imprimée **par journal**
  (« e6 ⛔ INCOMPLET 5 écrans sur 15, 7 erreurs »), code `2`.
- **L2** un `--media_dir` par rendu.
- **L3** les deux `col()` remesurés, facteur avant/après **ligne par ligne**.
- **L4** les 12 planches, sans rien lancer dans le même `media_dir`.
- **L5** les 102 écrans à l'image, un par un. C'est le but ; le reste n'est que la
  condition pour ne pas mesurer du vent.

⭐ À son crédit : **elle a annoncé sa faute avant que je mesure**, en disant que ses
deux chiffres ne valaient rien. Je n'ai eu qu'à confirmer. **Un rapport qui annonce
ses propres trous vaut mieux qu'un rapport propre.**

---

## ✅ Addendum 18:10 — L1 et L2 vérifiés, et une cote écrite en dur reste (L6)

**L1**, appelé nu, refuse le mort et le nomme :

    e6  ⛔ INCOMPLET  5 ecran(s) sur 15, 6 ligne(s) d'erreur — CE JOURNAL N'EST PAS UNE MESURE
    JOURNAUX LUS : 12 sur 12 · PERIMES : 0 · INCOMPLETS : 1   -> code 2

**L'étalon** : `48 cas au vert sur 48`, code 0, et **son journal est fabriqué** —
aucun cas ne dépend d'une série vivante. C'est ce qui manquait aux quatre étalons
couplés à leur échantillon trouvés hier.

**L2** : le `--media_dir` du dry run porte le numéro du processus. Un dossier par
processus : deux rendus ne peuvent plus se corrompre, et peuvent tourner ensemble.

### ⛔ L6 — la porte elle-même porte une cote fixe

    fraicheur-journaux-limites.py:124
    ECRANS_ATTENDUS[_t] = 6 if _n.endswith("_short") else 15

**Juste aujourd'hui** — vérifié sur les clés de voix, les douze épisodes concordent,
total **126**. Mais c'est une cote fixe à côté de ce qui bouge, comme le `larg=4.1`
et le `Y_TITRE` de ce matin. ⚠️ **Et elle penche du mauvais côté** : un épisode
gagnant un 16ᵉ écran et sortant tronqué à 15 passerait pour **complet** — la porte se
tairait dans le cas même qu'elle existe pour attraper.

Remède, une ligne : **compter les clés de `manim/voix/terminale-lim-<cle>.json`**,
liste autoritaire des écrans, et **imprimer le dénominateur avec sa source**
(« 15 écrans attendus, lus sur les clés de voix »).

### ⭐⭐⭐ Et pourquoi L1 vaut plus que toutes les corrections de la journée

Ce défaut était **déjà écrit chez nous**, mot pour mot, avec le symptôme exact :

    manim/REPRISE-logarithme-terminale.md:2843
    « est mort sur ParseError: no element found: line 1, column 0 »
    « vrai entre series (media_dir differents), faux a l'interieur »

**Trois** de nos notes le décrivent. **Il a été refait quand même.**

⭐⭐ **Une note décrit une faute, elle ne la refuse pas.** Tant que rien ne barre le
chemin, elle revient — et ici sous le masque le plus coûteux : un total qui baisse,
qu'on lit comme un progrès. La porte de complétude transforme la note en refus :
cette faute ne pourra plus être rapportée comme une mesure.

⛔ **Règle** : quand une note consigne une faute pour la deuxième fois, ne pas en
écrire une troisième — **poser un refus**.

---

## ✅ Addendum 18:20 — L3 et L6 vérifiés, et d'où vient vraiment le « 102 »

**L6**, appelé nu : `ECRANS ATTENDUS : 126 au total, lus sur les CLES DE VOIX de
12 fichier(s) sur 12`, puis `PERIMES : 0 · INCOMPLETS : 0`, **code 0**. La source du
nombre est imprimée avec lui, et ⭐ **sans repli silencieux** : un fichier de voix
illisible met 0 et refuse, au lieu de retomber sur 15/6.

**L3**, mesuré sur les journaux :

    e1 04b-reponse col()   0,66  ->  plus aucune alarme
    e6 04-question col()   0,69  ->  0,84

**Mes comptes** : **52 alarmes, 16 sous 0,75** (la session dit 53 et 17 — du
mouvement, pas une contradiction : j'ai mesuré après son dernier rendu).

### ⭐ Le « 102 » n'est pas un trou de 24 écrans

PNG comptés et confrontés aux durées de voix :

| | voix | PNG | |
|---|---|---|---|
| e1…e6 | — | **15 sur 15** chacun | = 90 |
| s1 reference | 105,8 s | 6 | retenu |
| s2 operations | 106,5 s | 6 | retenu |
| s3 infini | 118,8 s | **0** | ⛔ gelé |
| s4 point | 139,6 s | **0** | ⛔ gelé |
| s5 asymptote | 164,7 s | **0** | ⛔ gelé |
| s6 defi | 141,4 s | **0** | ⛔ gelé |

**Les quatre shorts sans planche sont exactement les quatre gelés au-dessus de
118 s.** Donc 102 = **6 × 15 + 2 × 6** = la totalité des **huit** vidéos du
périmètre. Rien n'est sauté. Confirmé par un chemin indépendant de celui de la
session.

⚠️ **La correction qui reste** : le dénominateur de la porte vaut douze épisodes
(126) alors que la livraison en fait huit (102). Dans le compte rendu de relecture,
les deux vont se télescoper et fabriquer 24 angles morts imaginaires. À nommer une
fois : « 102 relus sur 102 livrables, les 24 autres appartiennent aux 4 shorts gelés
hors périmètre ». **Un dénominateur sans son périmètre fabrique un trou qui n'existe
pas.**

### ⭐⭐ Et la leçon de L3 corrige MON instrument

> « La plus large n'est pas celle qui a le plus de caractères quand les corps
> diffèrent. »

20 caractères en `fs=38` contre 26 en `fs=32` : c'est la **courte** qui fixait
l'échelle du bloc. La session avait coupé la longue, et le facteur n'a pas bougé
d'un centième. **Mon propre contrôle de devinabilité comparait des longueurs de
chaînes** : je le savais imparfait, je ne le savais pas **nul** à corps mélangés.

⛔ **Demander la cote à l'objet, jamais la supposer** — `mob.width`, pas `len()`.
C'est le `larg=4.1` écrit en dur sous une autre forme, et nous l'avons refait tous
les deux le même jour.

---

## ✅ Addendum 18:35 — le « 20 sur 24 » de la dérivation est bien une taille RENDUE

La session a objecté que mon chiffre sur la dérivation pouvait être un **minorant**,
puisque son erreur de L3 montre qu'à corps mélangés une carte courte peut sortir
plus petite qu'une longue. **Bon réflexe, mauvaise cible** — vérifié dans le code
avant de répondre, parce que c'est le chiffre sur lequel Frédéric doit trancher.

`chef-devinable-a-la-taille.py` mesure **deux** colonnes, et son en-tête le dit :

    #   1. la LONGUEUR en caracteres des trois propositions, lue a l'`ast` ;
    #   2. la TAILLE RENDUE de chaque carte, lue dans les journaux de `chef-sonde-rapetisse`.
    # ⛔ La longueur n'est qu'un indice ; c'est la taille rendue qui decide.

- **21/24 « la plus courte »** = colonne 1, longueur → **indice seulement**, son
  objection est juste.
- **20/24 « rendue la plus GRANDE »** = colonne 2, lue à la sonde qui emballe
  `scale_to_fit_width` → **mesure**.

### La condition qui rend la colonne 2 valide, vérifiée

Son objection tiendrait si les trois cartes d'une question avaient des `fs`
différents : « non rapetissée » ne voudrait plus dire « même taille ».

    der_ecrans.py:1050        carte_choix(l, c, largeur=largeur)           <- aucun fs : les 3 a 32
    der_ecrans_short.py:337   carte_choix(l, c, largeur=largeur, fs=fs_c)  <- fs_c, UN par question

Dans les deux cas, `zip("ABC", choix)` distribue **une seule valeur de `fs` aux trois
cartes** d'une même question. Les corps sont donc toujours identiques à l'intérieur
d'une question, et les facteurs sont comparables. **Le 20/24 tient, et la question
posée à Frédéric est bien fondée.**

⭐ Son objection reste juste et porte **ailleurs** : elle tue le script jetable
`devinable.py` (recompte à l'`ast`, celui qui signalait trois « devinables » à 1 et
2 caractères) et la colonne des longueurs. Pas le chiffre de la décision.

### Deux choses bien jugées par la session, notées comme telles

- **Planche périmée prise épisode par épisode** : `e1` corrigée après le rendu des
  douze, donc son MP4 antérieur à sa scène. **Une seule périmée, une seule refaite** —
  la fermeture bien employée vient de payer son coût.
- **Un mineur neuf, non corrigé à chaud** : sur `e1 04b`, le bloc remis à pleine
  taille sur quatre lignes **colle au bloc suivant**, et « s'arrêter » se lit avec le
  bloc des racines. Aucun instrument ne le voit (ni `BAS`, ni `RECOUVREMENT`).
  **Un problème de taille échangé contre un problème d'espacement.** Elle le classe
  mineur et attend la fin des 102 : c'est la bonne décision, une correction non
  remesurée a déjà coûté 4 francs aujourd'hui.

### Acquis à l'image, sur les 6 premiers écrans relus

Les cartes 500/499/125 à la même taille, les deux lignes rouges égales et lisibles,
la fuite de `e5 04-question` disparue de l'écran même où l'élève choisit, le « 1,8 »
retiré du mur de `e4 05`. **Le 2,17× illisible du matin est mort.**

---

## ⚖️ Addendum 18:50 — les quatre arbitrages de la relecture, et le critère qui les sépare

Dix écrans relus sur 102, quatre points trouvés, tous classés mineurs par la
session. Mes décisions, et **la raison de chacune**, parce que c'est le critère qui
compte et pas le verdict.

### 1. `e1 07b-reponse` « 100 fois plus petit » → **CORRIGÉ**

Recalculé : le rapport entre e⁻¹⁰ et e⁻⁵ vaut **e⁵ = 148,41**. « 100 fois »
sous-estime de **33 %**. La session l'avait classé « à lire », comme un choix de
registre. Je ne la suis pas : **dans une vidéo de terminale, un nombre énoncé doit
être vrai.** Un élève qui vérifie trouve la vidéo fausse, et ça coûte la confiance
d'un coup.

⭐ Remède qui garde tout : **« plus de cent fois plus petit »** — exact, garde le
nombre rond et sa force, trois mots. Un clip de voix, les marques de `e1`, son rendu.

### 2. `e1 02-idee`, le couloir ambre devant l'axe → **NON**

⛔ Mesuré avant de trancher : `g_couloir` est appelé par **10 des 12 épisodes**. Un
z-index dans le socle re-rend et fait relire presque toute la série — pour un défaut
où **les maths sont exactes** (la bande ε est symétrique autour de L, vérifié dans la
source par la session avant de juger) et où tout reste lisible. **Le prix est hors de
proportion avec le gain.**

### 3. `e1 06-piege`, l'étiquette traversée par sa courbe → **NON**

Même famille que les trois de la dérivation, **classées mineures là-bas**. On reste
cohérent avec ce qui est déjà en ligne : ce qui a été jugé acceptable sur une série
servie ne devient pas bloquant sur la suivante. `_g_etiq` ne compare qu'aux textes,
c'est une limite connue de l'instrument, pas un défaut neuf.

### 4. `e1 04b-reponse`, le bloc qui colle au suivant → **OUI**

⭐ **Le critère qui le sépare des deux précédents** : c'est une **régression du
travail d'aujourd'hui**, pas un mineur préexistant. La session a échangé un problème
de taille contre un problème d'espacement. Ce qu'on a cassé aujourd'hui se répare ;
ce qui était là avant et ne gêne pas l'élève attend la série suivante.

### L'ordre : relecture en parallèle, LECTURE SEULE

92 écrans restants à 10 par tour font neuf tours. Répartition par territoires
d'épisodes disjoints : `e1` à la session (elle y écrit), `e2`-`e3`, `e4`-`e5`, et
`e6`+`s1`+`s2` à trois lecteurs.

⛔ Trois règles non négociables pour les lecteurs : **ils lisent, ils n'écrivent
pas** (un défaut se signale, il ne se répare pas) · **même relevé** que la session,
avec le voisin à retrouver et son dénominateur · **les fautes de mathématiques
recalculées**, pas relues — le seul défaut qu'aucun instrument ne verra jamais.

---

## ⛔ Addendum 19:05 — mes deux erreurs sur le « 100 fois », et le prix exact du remède

### 1. Le nombre faux était à l'ÉCRAN, pas dans la voix

La voix disait déjà juste : « E puissance moins 10 est encore **plus de cent fois**
plus petit ». C'est l'écran qui portait « 100 fois ». **Un désaccord écran/voix, pas
un nombre faux** — donc correction à l'écran seul et **zéro WAV**. Mon diagnostic
nommait la mauvaise moitié du couple ; le remède retenu était le bon par chance.

### 2. ⛔⛔ Et j'ai ensuite accusé l'audit d'une panne qu'il n'a jamais commise

Les douze journaux portent **0 `AUDIT-ABSENT`**, et la logique de
`canvas_proportion.py:456` aurait dû crier sur « 100 » absent de la voix. J'en ai
conclu qu'il était aveugle — **en datant le journal sur l'heure du commit**
(18:17:38), postérieure.

Faux, et c'est **ma propre leçon de 17 h 40 refaite dans l'heure** : `git commit` ne
touche pas les mtimes.

    lim_reference.py  ecrit a  18:15:39
    journal e1        ecrit a  18:16:04

Le journal mesure donc l'état **corrigé**, où plus aucun chiffre ne figure sur cet
écran. **Son zéro est juste, l'audit n'a rien manqué** — et j'ai failli écrire le
contraire dans le dépôt. ⭐ Avant d'accuser un outil, le dater au **mtime** : une
accusation d'instrument demande plus de rigueur qu'un chiffre, parce qu'elle fait
perdre confiance dans ce qui mesure.

### Le prix exact du remède, mesuré

L'audit écrit/dit ne cherche que des **chiffres** (`_NB = \d+(?:,\d+)?`) : une
quantité en **lettres** lui est invisible. Compté sur les douze épisodes —

    textes d_ecran portant une QUANTITE en lettres, sans aucun chiffre : 1
       lim_reference.py   [e⁻¹⁰ : plus de cent fois plus petit]

**Exactement un, et c'est celui que mon ordre a créé.** Le prix est donc un écran
sorti de la portée de l'audit. ⭐ **Il vaut la peine** : l'écran et la voix disent
maintenant la même chose, et un accord de sens vaut mieux qu'une couverture par un
instrument qui ne lit que des chiffres. On n'y touche plus — remettre « 100 »
recréerait le désaccord, « 148 » contredirait la voix.

### ⛔ Signalé, NON réparé : l'audit ne normalise pas les nombres en lettres

Le remède de fond serait que l'audit lise « cent » comme 100. Mais
`canvas_proportion.py` est importé par **97 fichiers sur 13 séries** (`der`, `ln`,
`espace`, `suites`, `proba`, `exp`, `convexite`, `denombrement`…), dont des dizaines
**en ligne**. **Hors de mon territoire d'écriture : je le signale, je ne le répare
pas.** Décision à prendre hors de cette série.

---

## ⚖️ Addendum 19:30 — Frédéric tranche contre moi : « la qualité passe en premier »

> « corrige ce qui doit être, la qualité passe en premier »

**Mes deux refus fondés sur le coût sont annulés.** J'avais laissé deux mineurs parce
que le prix me paraissait hors de proportion — un z-index dans le socle faisait
re-rendre **10 des 12 épisodes**, pour un défaut où les maths étaient exactes et tout
restait lisible.

⛔ **Le coût n'est pas le critère, et c'est sa décision.** Une vidéo se regarde
pendant des années ; une heure de machine se paie une fois.

⭐ **Ce que je garde de la méthode** : mesurer le coût avant de trancher était juste ;
**trancher sur ce coût** était l'erreur. On lui donne le prix, il décide s'il le paie.
⛔ Ne jamais lui annoncer qu'un défaut est « laissé » — lui annoncer qu'il coûte X.

### L'ordre complet, lignes numérotées

- **L7** `e1 02-idee` — z-index : le couloir **derrière** l'axe et ses graduations.
  `g_couloir` touche 10 des 12 épisodes → geste, re-rendu des 10, relecture. **En
  premier** : il commande le calendrier de tout le reste.
- **L8** `e1 06-piege` — déplacer l'étiquette, pas la courbe. `_g_etiq` ne compare
  qu'aux textes : **à vérifier à l'image**, l'instrument ne le confirmera pas.
- **L9** toutes les alarmes relâchées : `e4 07-question` 0,73 · `e4 06-piege` 0,73 ×2
  · `s1 02-question` 0,72 · `s1 02b` 0,74 · `s4 02b` 0,72 · les 2 « Mets pause, et
  choisis ! » à 0,70 (si le garde Ti-Margo l'impose, **raccourcir la phrase** plutôt
  que la rapetisser).
- **L9 bis** ⛔ **la seule à ne pas toucher** : le trio `carte_choix` de
  `e6 04-question` (0,59 · 0,61 · 0,62). **Uniforme, bonne réponse au milieu, trois
  méthodes irréductibles : ce n'est pas un défaut.** Y toucher rouvrirait la
  devinabilité. ⭐ Un refus motivé par « ce n'est pas un défaut » est légitime ; un
  refus motivé par « c'est cher » ne l'est pas.
- **L10** les 4 `page_finale` 0,69–0,73 — **raccourcir** le texte du point le plus
  long, remesurer, recommencer sur le nouveau plus long **jusqu'à passer 0,80**. Le
  geste précédent n'a gagné 0,01 que parce qu'il **coupait** au lieu de raccourcir.
  ⛔ Ne pas défaire l'échelle commune.
- **L11** relecture **à zéro** sur l'état final, et prévenir les trois lecteurs que
  leurs images vont changer sous eux : **une planche périmée ne se relit pas**.

### ⛔ La discipline qui ne change pas, même sous l'urgence de qualité

L'après-midi a produit **4 défauts francs et un mineur** par des correctifs non
remesurés. L7 à L10 touchent dix épisodes. Donc : **un geste, un rendu, une
relecture, puis le suivant.** Pas de lot de cinq corrections avant de regarder. On
ira moins vite et on arrivera plus tôt.

---

## ⛔⛔ Addendum 19:50 — L7 ANNULÉE : le défaut n'existait pas

La session est allée lire le socle avant de faire re-rendre quoi que ce soit, et
elle a retiré son propre relevé. **J'ai tout revérifié, image comprise : elle a
raison sur les trois points.**

### 1. Le z-index y était déjà

    lim_ecrans.py, dans g_couloir :
      bande = Polygon(*p, stroke_width=0, fill_color=color, fill_opacity=0.16)
      g.set_z_index(-1)

### 2. Et l'image le confirme

J'ai ouvert `ecrans-limites/e1-03-02-idee.png` **moi-même**. La bande ambre est bien
derrière : l'axe la traverse, et les graduations **10** et **20** sont écrites en
blanc **par-dessus**, parfaitement lisibles. **Aucune occlusion.**

Ce qui est vrai et c'est tout : les graduations sont sur fond brun plutôt que noir,
**un peu moins contrastées, lisibles**.

### 3. ⛔ Et mon « 10 épisodes » était faux

J'avais compté les **fichiers qui mentionnent** `g_couloir`, **socles compris**. Un
socle le **définit**, il ne l'appelle pas. Recompté :

    8 episodes, 12 appels — socles exclus
    dans le perimetre livrable : lim_asymptote, lim_defi, lim_infini,
                                 lim_reference, lim_reference_short  ->  5

⭐ **`grep -l` répond « qui en parle », pas « qui l'appelle ».** Et c'est sur ce coût
qu'on tranche : un coût annoncé faux fausse l'arbitrage.

### La chaîne qui a failli coûter cinq rendus

Son observation → **ma classification sans regarder** → l'ordre de tout corriger →
cinq rendus pour ne rien changer, et un « correctif réussi » rapporté ensuite.

**Ma faute est au deuxième maillon.** Le PNG était dans `ecrans-limites/`, à une
lecture de distance, et j'ai arbitré sur une phrase. ⭐⭐ **Une décision qui porte sur
une image se prend devant l'image**, et un relevé qui sert à décider doit porter sa
**vérification**, pas son impression.

### Ce que je n'ordonne pas, et ce qui remonte à Frédéric

⛔ **Pas de changement d'opacité de ma propre initiative** : ce n'est pas un défaut,
et c'est le seul motif de refus qui tienne contre « la qualité d'abord ». Le levier
est l'**opacité du remplissage (0,16)**, pas le z-index, et il coûterait **5 rendus**.
**Le prix est donné, la décision est à lui.**

---

## ⚖️ Addendum 20:05 — un short GELÉ ne se corrige pas : on pose un panneau

La session a trouvé une alarme (`s4 02b`, facteur 0,72) dans un short **gelé**
— `lim_point_short`, **139,6 s de voix**, très au-dessus du plafond de 118. Elle a
demandé s'il fallait la corriger. **Non**, et la troisième raison est la vraie :

1. une correction qu'on ne peut pas re-rendre est une correction **non vérifiée** —
   et la journée a produit 4 francs et 1 mineur par des correctifs non remesurés ;
2. le texte de ce short **va changer** de toute façon : il faut lui retirer plus de
   20 s de voix pour passer sous le plafond, et la coupe de ligne serait jetée ;
3. ⛔⛔ **elle mentirait dans les comptes** — l'alarme disparaîtrait du total et
   l'épisode compterait comme assaini sans qu'aucun œil l'ait vu. **C'est « un
   plantage ressemble à une correction » sous une autre forme** : une baisse qui ne
   vient pas d'un progrès.

⭐ **Le panneau se pose DANS LA SOURCE**, à l'endroit exact, avec l'alarme et son
facteur, et l'interdiction de corriger sans re-rendre. Un commentaire au-dessus de la
ligne, jamais une note dans un fichier annexe : celui qui dégèlera le short ne peut
pas manquer le premier et ne lira jamais le second. **Même règle pour `s3`, `s5`,
`s6`.**

### Deux choses que ma mesure voit et que son rapport ne disait pas

**1. « Mets pause, et choisis ! » n'est réglé que sur `e5`.**

    garde Ti-Margo dans e5                 : 0   ✅ son 2 -> 0 tient
    « Metspause » rapetissee, 12 episodes  : 5   ⛔ L9 n'est pas fini

**2. Onze journaux sur douze sont périmés** — normal, elle vient d'écrire, mais
**aucun total d'alarmes ne vaut rien en ce moment**, et je n'en cite aucun.

### ⭐ Son « faux témoin », qui mérite son nom

> « mon premier correctif fabriquait un faux témoin : il criait sur un objet qu'on
> jetait ensuite »

**Une alarme sur un objet jamais affiché est pire qu'une alarme manquée** : elle fait
travailler sur du vide. Elle l'a attrapée elle-même avant de me la rapporter.

### ⛔ Et mon propre piège de lecture, le même quart d'heure

`grep -c motif fichier` rend **exit 1 quand le compte est 0**. Dans une chaîne
`cmd1 && cmd2 && …`, une mesure **réussie qui vaut zéro** tue tout ce qui suit : mes
quatre mesures d'après se sont arrêtées sur un « 0 » parfait. **Un zéro n'est pas un
échec** — terminer par `|| true`, ou séparer par des retours à la ligne. ⛔ Mais
`|| true` ne remplace jamais le compte : c'est le `|| echo 0` qui transforme une
panne en acquittement.

---

## ⛔⛔⛔ Addendum 20:30 — DEUX FAUTES DE MATHÉMATIQUES, et le garde qui en trouve huit

La relecture des 102 est **finie** (102 sur 102, quatre relevés, lecture seule
respectée : aucun fichier de `manim/scripts/` touché par les lectrices). Elle a
rendu ce qu'aucun instrument n'avait vu.

### Recalculé par moi avant de répondre

    e5 02-idee   C(6) = 92,743   ecart a 100 = 7,257   demi = 3   -> DEHORS
                 elle entre a t = 8,21   et C(8,21) = 97,000 exactement
    e5 05-app.   f(4) = 4,333    ecart a 3 = 1,333     demi = 0,6 -> DEHORS
                 |4/(x-1)| <= 0,6 exige x >= 7,67 ; la fenetre s_arrete a 7,
                 ou f(7) = 3,667 -- TOUJOURS dehors
    e6 07b       ecart = 37,037  demi = 30             -> DEHORS
    e1 02-idee   ecart = 0,125   demi = 0,12           -> dehors de 4,2 %

⛔⛔ **Ce n'est pas un défaut de figure, c'est un défaut d'ENSEIGNEMENT.** `e5` est
l'épisode dont le couloir **est** le geste : montrer une bande où la courbe n'est
pas, en disant qu'elle y est, enseigne **le contraire** de la définition qu'on
explique. Un élève qui croit ses yeux a raison et nous avons tort.

### ⭐⭐ Le garde : une lectrice voit 2, l'instrument en trouve 8

Le contrôle tient en une ligne — `|f(depuis) − L| ≤ demi` — posé dans le socle sous
la famille `COULOIR-VIDE` (18 familles déclarées = 18 émises). **Huit cas sur six
épisodes**, dont `s5` et `s6`, gelés.

⛔ Aucune des 17 familles ne pouvait les voir : `HORS-FENETRE` regarde si la
**bande** sort du cadre, jamais si la **courbe** y est.

⭐⭐ **Une note décrit une faute ; un garde la refuse ET trouve ses sœurs.** Six de
plus que l'œil qui l'a inspiré.

### ⛔ Et je corrige MA propre règle : l'unité n'est pas le geste, c'est l'ÉPISODE

J'avais dit « un geste, un rendu, une relecture ». Avec **vingt francs**, cela ferait
vingt rendus. **Trop strict.** La bonne unité est l'épisode, parce que **son rendu
est l'unité de vérification** : la relecture de l'épisode attrape aussi ce que le lot
aurait cassé. **Six cycles au lieu de vingt, même sûreté.**

    Lot A  e5            les 2 fautes de maths + son COULOIR-VIDE   (seul lot avec un WAV)
    Lot B  e6 + s1 + s2  10 francs sur 9 ecrans + COULOIR-VIDE 07b
    Lot C  e3 + e2       3 francs + 2 COULOIR-VIDE
    Lot D  e4            sa part des 6 francs
    Lot E  e1            3 mineurs + COULOIR-VIDE marginal (4 %)
    ⛔     s5, s6        PANNEAU dans la source, aucune correction (geles)

### Le remède d'un `COULOIR-VIDE`, et il n'y en a qu'un bon

⛔ **Ne pas élargir la bande** : le demi-couloir **est** l'epsilon qu'on illustre, et
l'élargir revient à changer l'énoncé pour qu'il colle à la figure.
✅ **Déplacer `depuis`** là où la courbe entre vraiment — littéralement « à partir
d'un certain moment, elle ne quitte plus la bande ».

Pour `e5 02-idee` : elle entre à **8,21**, donc « **dès 9 minutes** » — vrai, rond,
et la phrase garde sa force. ⭐ Même remède que « plus de cent fois » : il n'y avait
pas à choisir entre la justesse et la formule.
