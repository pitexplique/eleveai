# Chef d'orchestre poste 2 — 06/12/2026 : l'etat que J'AI mesure, et la question qui bloque

⛔ Ce fichier ne remplace pas `PASSATION-CHEF-06-12.md` : il le CORRIGE sur trois chiffres
et il dit pourquoi la production n'est pas repartie.

---

## 1. L'ETAT, REMESURE PAR MOI LE 06/12 — pas repris de la passation

| quoi | valeur | comment |
|---|---|---|
| branche | `poste2` | `git rev-parse --abbrev-ref HEAD` |
| HEAD | `8f5d76d93` (06/12) | `git log -1` |
| commits non pousses | **94** (et non 93 : la passation elle-meme en est un) | `git rev-list --count origin/poste2..poste2` |
| sources limites modifiees | **0** | `git status --porcelain manim/scripts/terminale/ manim/voix/` |
| HD des limites rendus | **0** | `find manim -path '*1920p60*' -name 'lim_*.mp4'` |
| verrou HD | **libre** | `$TEMP/eleveai-rendu-hd.lock` absent |
| journaux `dry-limites` | **12 sur 12, frais ET complets** | `fraicheur-journaux-limites.py`, code 0 |
| ecrans traverses | **126** (6x15 + 6x6) | contre-controle independant du journal, 0 trace d'erreur |

⭐⭐ **Les deux portes passees separement.** Le total de 44 alarmes est precisement celui
qu'un rendu mort avait deja fabrique une fois (53 tombees a 44). Je n'ai donc pas cru
l'instrument de fraicheur sur sa parole : j'ai recompte les ecrans traverses dans chaque
journal — 15 par paysage, 6 par short, 126, et zero `Traceback`. **Le 44 est mesure sur
douze journaux complets.**

---

## 2. ⛔⛔ TROIS CHIFFRES DE LA PASSATION SONT DES SOUVENIRS

| ce qui etait ecrit | ce que la mesure dit |
|---|---|
| « 16 alarmes de rapetisse sous 0,75 » | **13**, sur **44 alarmes** au total |
| (le releve du 02/12 disait 85 dont 35 sous 0,75) | le lot A et les correctifs ont fait tomber 85 -> 44 et 35 -> 13 |
| « 93 commits non pousses » | **94** |

Repartition des 44, par journal :

    e1  2 (0 sous 0,75)   e4  8 (4)   s1  3 (2)   s4  4 (1)
    e2  3 (0)             e5  9 (1)   s2  1 (0)   s5  1 (0)
    e3  2 (1)             e6  8 (4)   s3  2 (0)   s6  1 (0)

⭐ **Et 3 des 13 sont DEJA FERMEES** : les `carte_choix` d'`e6 04-question` (0,59 · 0,61 ·
0,62) sont le cas tranche du releve du 02/12 — trois METHODES, ecart maximum 1,05x, la
bonne au milieu. ⛔ Ne pas les remettre au travail. **Reste 10 alarmes actionnables.**

Les plus severes, hors le cas ferme :

    0,70  e4 10-finale   page_finale(commun)  « 5 points a la MEME echelle »
    0,71  e5 10-finale   page_finale(commun)  idem
    0,71  e6 10-finale   page_finale(commun)  idem
    0,72  s1 02-question pose()               « La limite de x² en -inf vaut : »
    0,72  s4 02b-reponse pose()               « x-4>0 => 1/(x-4) -> +inf »
    0,73  e3 10-finale   page_finale(commun)  « 5 points a la MEME echelle »
    0,73  e4 06-piege    sous()  x2
    0,73  e4 07-question col()
    0,74  s1 02b-reponse pose()

⭐⭐ **Le motif que ce classement sort, et qu'aucun releve n'avait nomme** : **4 des 10
actionnables sont le MEME texte sur le MEME ecran** — « 5 points a la MEME echelle », par
`page_finale(commun)`, sur `e3 e4 e5 e6`. Un seul geste en ferme quatre. ⚠️ Mais c'est un
appel COMMUN : le corriger touche les quatre paysages d'un coup, donc il se remesure sur
les quatre.

## 3. Les autres compteurs, mesures aussi

- **COULOIR-VIDE : 6 au total**, dont **4 dans le perimetre** (`e1 02-idee`, `e3 04-question`,
  `e3 05-appliquer`, `e6 07b-reponse`) et **2 dans les shorts geles** (`s5 01-image`,
  `s6 01-image`) ⛔ ou l'on pose un panneau, pas un correctif.
- **Phrase de fin : 58 ecarts, dont 46 deja servis** — `chef-fin-standard-voix.py`, etalon
  3 cas joues / 0 echec, puis passe sur le depot. Les 12 non servies sont exactement les
  notres. ⭐ Le chiffre de la passation tient : je l'ai rejoue, pas recopie.

---

## 4. ⛔⛔ POURQUOI LA PRODUCTION N'EST PAS REPARTIE — ET CE N'EST PAS DE LA PRUDENCE

La passation de 11 h 20 porte deux mots de Frederic qui levent l'arret du 03/12 :
« les rendus ont l'air bon » · « tu peut lancer les rendus », puis « go c'est pas grave 1h30 ».

⛔ **Je ne peux pas m'en servir, et la raison est ecrite dans la passation elle-meme** :
*« Ne relaie JAMAIS la parole de Frederic d'une session a l'autre : elle ne vaut pas
autorisation de seconde main. »* Cette parole m'est arrivee **de seconde main, par la
passation**. Le brief porte donc sa propre contradiction : il relaie une parole **et** il
interdit d'agir sur une parole relayee.

⭐⭐ **Et la fille l'a vu avant moi.** `lim-releve`, interrogee sur son etat, a signale
spontanement : *« un chef sortant a depose a 11 h 17 une note qui rapporte deux mots de toi
levant l'arret ; je ne l'ai pas prise pour un ordre »*. **Elle a signale au lieu de choisir
en silence** — exactement la porte du § 13.5. Deux lectures independantes de la meme regle,
au meme verdict : c'est ce qui la rend croyable.

⭐ **Ce que ca ne veut PAS dire** : ni que Frederic n'a rien dit, ni qu'il faut tout
redemander. **Une seule question**, celle qui leve l'arret, posee par le poste ou il parle —
ici. Le reste (les 46 fins servies, la portee du corail) attend derriere.

⭐⭐ **Et le cout de se tromper n'est pas symetrique** : si la parole est bonne, lui
redemander coute une ligne ; si elle ne l'est pas, ce sont 102 ecrans et 1 h 30 de machine
sur une serie qu'il n'a pas vue corrigee. ⛔ On demande.

---

## 5. L'ORDRE QUI PART DES QU'IL REPOND OUI — une seule productrice : `lim-releve`

Elle detient la serie, elle est a l'arret propre, elle n'a touche aucune source.
⛔ Ne pas en demarrer une seconde.

1. Lots **B** (`e6`+`s1`+`s2`) · **C** (`e3`+`e2`) · **D** (`e4`) · **E** (`e1`), par EPISODE
2. `ROUGE_LIM` confine · CAUSE D dans `lim_ecrans_short.py` (⛔ `LARG = 3.90` ne se touche pas)
3. Le zoom en y d'`e5 02-idee` · les **12 clips de voix** (fin + « point f r » + 6 renvois)
   + le docstring « quatre shorts » -> six, **dans le meme commit**
4. Panneau dans `s5`/`s6` ⛔ sans correctif
5. **Relire les `-ql` corriges A L'IMAGE** — le HD seulement quand on est CERTAIN
6. **Les 8 HD** : 102 ecrans, ~1 h 10
7. **`s3` en neuvieme**, apres coupe de **5,4 s** (⛔ et non 0,8 : le renvoi compte)

⛔ Perimetre = **8 HD, pas 12**. ⛔ MathTex est un chantier d'APRES les HD, avec son etalon.

---

## 6. ⭐⭐ CE QUE LA CORROBORATION DE `lim-releve` A AJOUTE — ET LE CHIFFRE QUI NE TOMBE PAS

Interrogee sur son etat, elle a sorti sa propre mesure du **03/12**, § 9.2 de
`REPRISE-limites-terminale.md` ligne 1207 — citation verifiee a la source, pas crue :

    | alarmes a lire | **44** RAPETISSE + **29** AUDIT-AVANCE |
    | francs instrumentes | **6** COULOIR-VIDE |

| compteur | elle, 03/12 | moi, 06/12 | verdict |
|---|---|---|---|
| `RAPETISSE` | 44 | **44** | ✅ deux mesures, trois jours, deux sources |
| `COULOIR-VIDE` | 6 | **6** | ✅ |
| `AUDIT-AVANCE` | 29 | **30** | ⛔ **un ecart de 1** |

⭐⭐ **Et c'est l'accord qui vaut plus que les nombres.** Elle ne lisait pas ma source et je
ne lisais pas la sienne : deux chemins independants au meme 44 disent **que rien n'a bouge
entre le 03 et le 06**, ce qu'aucune des deux mesures ne pouvait dire seule.
⭐ Son contre-controle vaut d'etre garde : mon releve par journal **somme a son total**
(2+3+2+8+9+8+3+1+2+4+1+1 = 44 ; 0+0+1+4+1+4+2+0+0+1+0+0 = 13). *Un releve par journal qui
ne somme pas a son total est le signe qu'un journal manque.*

### ⛔ L'ecart de 1 sur `AUDIT-AVANCE` : l'erreur est la PORTEE ou l'OPERATION, pas le chiffre

J'ai imprime les **30** lignes une par une : **toutes de la meme forme**
(`AUDIT-AVANCE <ecran> « <chiffre> » (<texte>) <duree> s`), **aucune n'est un en-tete ni un
total**. Mon 30 n'a donc pas avale de ligne de resume. Deux mecaniques peuvent rendre 29, et
elles se verifient en un geste chacune :

- un **dedoublonnage** sur (ecran, chiffre, duree) : `e4` porte **exactement deux** paires
  identiques (`04-question « 2 » 0.78 s` et `07-question « 1 » 0.59 s`) ;
- une **exclusion de `s6`**, qui porte **exactement 1** occurrence.

⛔ Je ne corrige pas son chiffre a sa place : c'est a l'instrument de dire combien il a
regarde. Repartition mesuree : `e2 4 · e3 7 · e4 4 · e5 4 · e6 2 · s1 2 · s2 1 · s3 4 · s4 1 · s6 1` = **30**.

### ✅ TRANCHE : C'EST **30**, ET MES DEUX MECANIQUES ETAIENT FAUSSES — LA PREMIERE AURAIT ETE UN BUG

⛔⛔ **Je me suis trompe sur la CAUSE tout en ayant raison sur le chiffre, et la premiere de
mes deux hypotheses etait un mecanisme qu'il ne faut PAS ecrire.** Je l'ecris ici parce
qu'une hypothese fausse qu'on efface se repropose.

`lim-releve` a relu son journal du 03/12 (deja sur disque, zero machine) : l'instrument
**ne dedoublonne rien et n'exclut pas `s6`**. Les deux paires d'`e4` que j'avais prises pour
des doublons sont :

    04-question « 2 » (La limite de 1/(x − 2)²)     0.78 s
    04-question « 2 » (quand x tend vers 2 vaut :)  0.78 s
    07-question « 1 » (La limite de 3/(x − 1))      0.59 s
    07-question « 1 » (quand x tend vers 1⁻ vaut :) 0.59 s

**Meme ecran, meme chiffre, meme duree — DEUX TEXTES DIFFERENTS** : l'enonce de la question
et sa ligne de reponse, qui portent le meme chiffre et arrivent au meme retard. ⛔⛔ Un
dedoublonnage sur `(ecran, chiffre, duree)` **effacerait un objet reellement affiche**.
⭐⭐ **Ma cle manquait le texte — c'est « cle = enonce + propositions », appliquee a la cle
d'un INSTRUMENT et non d'une question.** La meme faute change de domaine sans changer de forme.

### ⭐⭐⭐ ET LA VRAIE CAUSE EST PIRE QU'UNE FAUTE DE PLUME : SA NOTE SE CONTREDIT ELLE-MEME

Elle a diagnostique « une faute de plume au report ». C'est plus que ca, et c'est moi qui
l'ai mesure, en cherchant si le 29 vivait ailleurs — la lecon du nom de fichier, appliquee
une heure plus tard au chiffre suivant :

| ou | ce qui est ecrit | date de la mesure |
|---|---|---|
| `REPRISE-limites-terminale.md:656` | « **30** `AUDIT-AVANCE` et 4 `RETARD` » | 01/12, § 9.6 |
| `REPRISE-limites-terminale.md:1207` | « 44 `RAPETISSE` + **29** `AUDIT-AVANCE` » | 03/12, **§ 13.1** |

⛔⛔ **Le meme fichier porte 30 et 29, a 551 lignes d'ecart, et rien ne l'a signale.** Et le
total global de son journal le disait aussi : « 76 lignes a lire » = 44 + **30** + 2 RETARD.
Avec 29, le journal se contredisait lui-meme a l'interieur d'une seule ligne.

⭐ **Donc TROIS mesures independantes disent 30** (elle le 01/12, elle le 03/12 par son
total global, moi le 06/12), et **une seule recopie dit 29**. ⭐⭐ *Un chiffre recopie n'est
plus une mesure* — sa phrase, et elle est juste.

⚠️ `RETARD` est passe de **4** (01/12) a **2** (03/12) dans le meme intervalle : ce n'est
pas une contradiction, c'est une correction reelle. ⛔ Ne pas la confondre avec celle du 29.

⭐⭐ **Ce que ca ajoute a la regle du nom de fichier** : *un chiffre faux n'est pas seul, et
son sosie juste peut etre dans le MEME fichier.* Chercher ou il vit a trouve, cette fois, non
pas une copie du faux mais **le vrai, ecrit avant**. ⛔ Un releve long se relit contre
lui-meme, et aucun instrument ne le fait pour nous.


### ⭐⭐⭐ ET SA TROUVAILLE QUI CHANGE LA RELECTURE DES QUATRE `10-finale`

> **`_rapetisse` ne deplace aucun mobject : il IMPRIME.**

Donc une correction de `page_finale(commun)` qui fait tomber les quatre facteurs
**n'a rien bouge a l'ecran**. ⛔ Un journal propre sur ces quatre-la ne prouvera **que la
mesure**. Ces quatre ecrans se relisent **a l'image**, et le journal ne vaut pas relecture.
⭐ C'est la soeur de « un appel COMMUN se remesure sur les quatre » : l'un dit *ou* remesurer,
l'autre dit *avec quel oeil*.

---

## 7. ✅ LE NOM QUI PORTAIT UN CHIFFRE MORT — REPARE LE 06/12

`lim-releve` a signale que `CHEF-85-alarmes-rapetisse-limites.md` portait dans son NOM le
total que je venais de declarer perime. ⭐ *Un nom de fichier ne se mesure pas : il s'avale* —
le prochain lisait « 85 » avant d'ouvrir le fichier.

**Mesure avant de trancher** : `grep -rn` sur tout le depot rend **un seul renvoi**, une
ligne, dans `PASSATION-CHEF-06-12.md:153`. Un renommage ne pouvait donc orpheliner qu'une
ligne — c'est ce qui a decide entre le bandeau et le renommage. ⛔ **Les deux** ont ete faits
dans le meme commit, parce qu'un bandeau seul laissait le chiffre mort dans le nom et un
renommage seul laissait le relevé sans sa peremption :

- `CHEF-85-alarmes-rapetisse-limites.md` -> **`CHEF-alarmes-rapetisse-limites-02-12.md`**
- son **titre H1** portait le meme 85 : corrige aussi (⛔ le nom n'etait pas le seul endroit)
- bandeau PERIME en tete, qui renvoie ici
- l'unique renvoi de la passation mis a jour dans le meme commit

⭐⭐ **Le nom porte desormais la DATE du releve, pas son compte** : une date ne pourrit pas,
un compte pourrit. C'est la regle generale, et elle depasse ce fichier.

---

## 8. ⭐⭐⭐ POURQUOI LA CONTRADICTION A TENU CINQ JOURS — LA CAUSE EST STRUCTURELLE

⛔⛔ **Et je m'etais trompe sur l'adresse en l'ecrivant.** J'avais range la ligne 1207 au
§ 9.2 ; elle est au **§ 13.1**. `lim-releve` l'a releve, et sa cause n'est pas mon
inattention — **c'est que le fichier s'y prete.** Verifie sur les en-tetes, pas suppose :

    641  § 9.6  ->  659 § 9.6bis  ->  721 § 9.7  ->  788 § 9.8
    976  § 9.2       <-- 188 lignes APRES le § 9.8
    1080 § 12.1  ·  1199 § 13.1

⭐⭐ **Les numeros de section ne suivent pas l'ordre de lecture.** A qui on dit « vois le
§ 9.2 », descend la ou 9.2 devrait etre — juste apres 9.1 — et atterrit dans le § 9.1quater.
**C'est comme ca qu'un chiffre faux se cache en pleine page pendant cinq jours**, et c'est
comme ca que j'ai cite la mauvaise section a mon tour, deux heures apres avoir ecrit la
regle sur les chiffres qui se cachent.

### ⛔⛔ TROIS TABLEAUX D'ETAT EMPILES, ET AUCUN DECLARE PERIME

| § | ligne | date de la mesure |
|---|---|---|
| 9.2 | 976 | 01/12 |
| 12.1 | 1080 | 02/12 |
| 13.1 | 1199 | 03/12 |

**Rien dans la note ne dit lequel fait foi.** C'est exactement la forme du nom de fichier a
85 : *un chiffre mort reste lisible parce que rien ne dit qu'il est mort.* ⭐ La structure
**invite** la contradiction, elle ne l'empeche pas — et une note qui decrit la faute ne la
previent pas, seule une porte le fait.

✅ **L'ecart du 29 est ferme pour de bon, et pas seulement a la 1207** : elle a lu les deux
autres tableaux, **ni § 9.2 ni § 12.1 ne portent de compte `AUDIT-AVANCE`**. Le 30 n'a plus
de contradicteur dans ce fichier.

### ⚠️ ET LE `+` QUI EST UN AVEU — avec la trouvaille qu'elle n'avait pas

Elle signale, sans demander de geste, que § 9.2 dit « 11 347 marques » et § 12.1
« **11 201+** marques ». Les deux ne se contredisent pas (11 347 satisfait « 11 201 ou
plus »), mais *un `+` sur un compte est un aveu* : « je n'ai pas fini de compter », ecrit
dans une colonne qui dit « le chiffre ».

⭐⭐ **Et j'ajoute ce qu'elle n'avait pas vu, mesure sur les trois occurrences** :

    649   § 9.6   « 11 347 »      01/12
    986   § 9.2   « 11 347 »      01/12
    1089  § 12.1  « 11 201+ »     02/12   <-- LE PLUS RECENT, ET LE SEUL IMPRECIS

⛔ **Le `+` est sur le compte le PLUS RECENT des trois.** Deux mesures exactes et anciennes,
une approximation plus neuve : la precision a **regresse** dans le temps. ⚠️ Le reflexe
« le plus recent fait foi » donne donc ici le moins bon chiffre — et c'est precisement le
reflexe qu'on applique a trois tableaux d'etat empiles. ⭐ *Le plus recent n'est pas le plus
mesure.*

⛔ Ce n'est pas un chiffre FAUX, donc il n'est pas couvert par « un releve faux qui attend
coute plus qu'il ne protege » : **il attend l'ordre neuf**. La distinction se tient :
on corrige pendant l'arret ce qu'on sait faux, pas ce qu'on trouve imprecis.

---

## 9. ✅ LES TROIS BANDEAUX SONT POSES — ET DEUX LECONS QUI DEPASSENT CE FICHIER

Commit `2d9b77876`, **verifie par moi** et non sur son code de sortie : 3 insertions,
0 suppression, et les trois bandeaux **au contact de leur titre** (977 sous 976 · 1082 sous
1081 · 1202 sous 1201). Le renvoi pointe vers un fichier qui existe et qui est suivi.
⚠️ Son « 1 516 -> 1 519 » et mon `wc -l` a 1 518 ne se contredisent pas : c'est la
convention du saut de ligne final. **Le delta est +3 des deux cotes**, et c'est lui qui compte.

### ⭐⭐ 9.1 UNE INSERTION MULTIPLE SE FAIT DU BAS VERS LE HAUT — ET L'ECHEC EST MUET

Elle a insere a 1199, puis 1080, puis 976. ⛔⛔ **Dans l'autre sens, la premiere insertion
decale les deux suivantes** : les bandeaux atterrissent une et deux lignes trop bas, donc
**dans le tableau au lieu de sa tete**. ⭐⭐ Et le piege est que **le diff aurait eu l'air
juste** — 3 insertions, 0 suppression, exactement le compte attendu. *Un compte d'insertions
ne dit pas OU elles sont tombees*, de la meme famille qu'un code de sortie qui ne dit pas
combien a ete pris.

⭐ Son garde verifiait en plus que chaque titre attendu etait **a la ligne annoncee** avant
d'ecrire, et l'ecriture passait par un temporaire dont le compte de lignes etait controle
avant de remplacer l'original — ⛔ parce qu'**ecrire un fichier le tronque avant de le
valider**, et que ca a deja coute 2 605 lignes ici.

### ⭐⭐⭐ 9.2 UN GARDE QUI ENSEIGNE UNE REGLE ENSEIGNE AUSSI SON EXCES

Sa trouvaille, et c'est la meilleure de l'echange : **mes bandeaux enseignent « ancien =
perime, recent = vivant »**. Sur une **date**, c'est juste. Sur un **chiffre**, c'est faux —
et le « 11 201+ » du § 8 en est la preuve, puisque le plus recent des trois comptes est le
seul imprecis.

⛔ Un instantane est perime **en tant qu'etat du chantier** ; ses mesures restent exactes a
leur date, **parfois plus exactes que les suivantes**. C'est pour ca que le bandeau dit
« il reste vrai a sa date » et non « ne pas s'y fier » : la formulation corrige l'exces que
le bandeau installerait sinon.

⭐⭐ **La forme generale** : quand on pose une porte, on se demande ce qu'elle apprend **en
trop**, pas seulement ce qu'elle empeche. Les deux portes du jour l'ont demande :
le bandeau du 85 dit ce qui RESTE vrai dans le releve perime (la methode, les arbitrages,
le cas ferme), et ceux des trois tableaux disent ce qui reste vrai de leurs mesures.

---

## 10. ⭐ LA LIGNE DE PARTAGE DE L'ARRET, ECRITE UNE FOIS POUR TOUTES

> **On corrige pendant l'arret ce qu'on sait FAUX, pas ce qu'on trouve IMPRECIS.**
> Un chiffre faux **ment** ; un chiffre imprecis **avoue**.

Et l'arret lui-meme porte sur **ce qui fabrique une video** : les sources `lim_*.py`, les
voix `terminale-lim-*.json`, les rendus. ⛔ Pas sur un chiffre faux dans une note.

Ce que ce critere a autorise aujourd'hui, sans qu'on redemande une fois : le renommage du
releve a 85, le H1 qui portait le meme chiffre, le 29 de la 1207, les trois bandeaux.
Ce qu'il a refuse : le « 11 201+ », la renumerotation des sections, et **tout** ce qui touche
une source, une voix ou un rendu.

---

# ⭐⭐⭐ 11. L'ARRET EST LEVE — DE PREMIERE MAIN, LE 06/12

## 11.1 La parole, sa forme exacte, et ce qu'elle couvre

J'ai pose MA question dans MA session, et Frederic m'a repondu **a moi**, verbatim :

> **« Oui, lance »**

Ma question etait, mot pour mot : *« Je lance les corrections puis les 8 HD des limites,
1 h 30 de machine ? »*

⭐⭐ **Donc les trois choses sont dans ce qu'il a approuve** : les corrections, les 8 HD, et
l'heure et demie de machine. ⛔ Ce n'est plus la passation de 11 h 17 : c'est lui, ici.

⛔⛔ **CE QUE SON OUI NE COUVRE PAS** : **aucun `git push`.** Ma question ne parlait pas de
pousser, donc `poste2` attend une parole separee. ⭐ *Une autorisation ne couvre que ce que
la question nommait* — c'est la meme regle que « une parole de seconde main n'autorise pas »,
vue par l'autre bout.

## 11.2 ⭐⭐⭐ CE QUE LA MATINEE A DEMONTRE, ET QUI VAUT PLUS QUE LA SERIE

Le brief qui m'a mis a ce poste **relayait** la parole de Frederic **et** interdisait d'agir
sur une parole relayee. Il portait sa propre contradiction, et deux lectures independantes
l'ont vue : `lim-releve` d'elle-meme, moi en relisant mon ordre contre lui-meme.

⭐ **Le cout de demander, mesure** : une ligne de Frederic, et dix minutes.
⭐⭐ **Le cout de ne pas demander, mesure aussi** : 102 ecrans et 1 h 30 de machine sur une
serie dont les douze apercus qu'il avait vus portaient encore 44 alarmes, 4 `COULOIR-VIDE`,
une fin de voix perimee et deux fautes de maths. **L'asymetrie n'etait pas une impression :
elle etait chiffrable, et c'est elle qui a decide.**

⭐⭐ **Et l'attente n'a rien coute** : pendant qu'il decidait, les deux postes ont ferme
quatre portes qui ne demandaient aucune machine — le nom de fichier a chiffre mort, le 29
contredit par sa propre note, les trois instantanes sans peremption, et la ligne de partage
de l'arret. ⛔ *Un arret bien tenu n'est pas du temps perdu, c'est du temps change de poste.*

## 11.3 L'ordre neuf, envoye a `lim-releve` — une seule productrice

Lot **B** seul (`e6` + `s1` + `s2`), par EPISODE, avec les 13 lignes de l'ordre et les
interdits en entier. ⛔ L'ordre pour C part quand B est relu a l'image. ⛔ `e5` n'est pas
libere (zoom en y de son `02-idee`). ⛔ `s3` en neuvieme et en dernier, 5,4 s a couper.

---

# ⭐⭐⭐ 12. LOT B FINI — ET LA TROUVAILLE QUI SUSPEND LES 8 HD (06/12, ~12 h 45)

## 12.1 ⭐⭐⭐ LE PLAFOND DES 118 s A ETE COMPTE SUR LA VOIX, JAMAIS SUR LA VIDEO

`lim-releve` s'est arretee avant tout HD et m'a signale au lieu de choisir. **Verifie par
moi a l'`ffprobe` sur les fichiers, pas sur son rapport** :

| fichier sur disque | duree mesuree | voix mesuree | ecart |
|---|---|---|---|
| `lim_reference_short/854p15/s1-ql.mp4` | **118,933 s** | 109,08 s | **+9,85** |
| `lim_operations_short/854p15/s2-ql.mp4` | **119,266 s** | 109,44 s | **+9,83** |

⭐⭐ **Une video fait la somme de ses clips de voix + 9,85 s**, et l'ecart ne bouge pas de
plus de 0,04 s. Les six chiffres du § 12.2 (« infini 118,8 · point 139,6 · defi 141,4 ·
asymptote 164,7 · reference 105,8 ✅ · operations 106,5 ✅ ») sont des sommes de **VOIX**.
Le plafond a donc ete compare **a la parole**, jamais a l'objet qu'un eleve regarde.

### ⛔⛔ CE QUE CA CHANGE, SI « 1 min 58 » PORTE SUR LA VIDEO

| short | video prevue | au plafond de 118 s |
|---|---|---|
| s1 | **118,93** | ⛔ +0,93 |
| s2 | **119,27** | ⛔ +1,27 |
| s3 | 131,0 | ⛔ +13,0 |
| s4 | 147,6 | ⛔ +29,6 |
| s5 | 172,7 | ⛔ +54,7 |
| s6 | 149,4 | ⛔ +31,4 |

**SIX shorts au-dessus, pas quatre. 131 s a couper, pas 89,4 ni 92,6.**

⛔⛔ **Et c'est MON ordre qui a fait basculer s1 et s2.** Le renvoi du groupe « avec », que
j'ai ordonne au point 6, a ajoute ~3 s a chacun : avant lui leurs videos faisaient 115,7 et
116,4, **sous** le plafond. C'etaient les deux seuls shorts marques ✅ de la serie.
⭐⭐ *Un correctif juste peut faire sortir du cadre ce qui y etait* — et aucun des deux
instruments ne pouvait le dire, puisque tous deux comptaient la voix.

## 12.2 L'ETAT DU LOT B, RECOMPTE PAR MOI SUR LES JOURNAUX FINAUX

12 journaux sur 12, frais et complets, **126 ecrans sur 126**, le plus ancien a 12:32:48 —
donc posterieur au rendu d'`e6` de 12:31:38.

    RAPETISSE : 40 au total, dont 12 sous 0,75     (etait 44 / 13)
    e1 2(0) · e2 3(0) · e3 2(1) · e4 8(4) · e5 9(1) · e6 5(4)
    s1 2(1) · s2 1(0) · s3 2(0) · s4 4(1) · s5 1(0) · s6 1(0)
    COULOIR-VIDE : 5  (etait 6 — celui d'e6 07b est ferme)
    BAS 1 · RECOUVREMENT 2 · HORS-CADRE 0 · AUDIT-AVANCE 30 · RETARD 2

⭐ Ses deux nombres tombent exactement sur les miens. **112 commits non pousses, rien de
pousse, `main` intact.**

⭐⭐ **La serie entiere compte 8 francs instrumentes, et non 6** — et ce n'est pas une
regression : −1 ferme sur `e6`, **+3 que personne ne pouvait voir avant**, sortis par ses
deux gardes neufs (`BAS` et `RECOUVREMENT`), tous les trois sur `s3` et `s5`.
⛔⛔ Le `BAS` de `s3 01-image` mord **0,313** — plus fort que les deux que le releve du 02/12
avait vus (0,303 et 0,252) — sur un short dont **les 6 ecrans n'ont jamais ete relus**.

## 12.3 ⛔ UNE DE SES PHRASES NE TIENT PAS, ET JE LA CORRIGE AVANT QU'ELLE SERVE A DECIDER

Elle m'a ecrit : *« le rendu d'e6 est mort la-dessus en code 1 apres avoir compte ses 15
ecrans — et pas de video »*, et elle en a tire un cout a annoncer a Frederic sur les 46
videos deja servies.

**Mesure sur l'etat final, et elle dit le contraire :**

    e6-ql.mp4           12:31:38   716,80 s   (= voix 683,78 + 33,02)
    lim_defi.py         12:29:56   <- ANTERIEUR au mp4
    lim_defi_marques     12:14:38   <- anterieur
    11-abonne.wav        12:07:55   <- anterieur

⛔ **La video existe, elle est posterieure a sa source, a ses marques et a sa voix, et sa
duree est coherente avec la somme de ses 15 clips.** Le rendu a reussi a 12:31:38 — un essai
anterieur a echoue, elle a corrige la source a 12:29:56, et elle a rapporte l'echec **sans
remesurer l'etat final**.

⭐⭐ **C'est le symetrique exact de notre regle du matin** : on ne dit pas « c'est fait » sur
la foi d'un code de sortie — ⛔ **et on ne dit pas « c'est mort » non plus.** Un code 1 ne
dit pas davantage ce qui est sur le disque qu'un code 0.

⭐ **Ce qui reste VRAI dans son signalement, et c'est le fond** : « 12 clips de voix,
0 pixel » etait faux. Changer la fin **a** demande de toucher le code — elle a modifie
`lim_ecrans.py`, `lim_ecrans_short.py`, `lim_defi.py`, `lim_reference_short.py`,
`lim_operations_short.py`. **La voix porte les reperes de l'animation.** C'est son commit
`77031763e`, et ce fait-la tient. ⛔ Mais il se dit avec son vrai cout — *un re-rendu par
video* — et non « le rendu meurt », qui ferait croire a un mur.

---

## 13. ⭐⭐⭐ « LA VIDÉO » — LA RÉPONSE EST TOMBÉE, ET ELLE TUE LE PÉRIMÈTRE

Question posée par moi, en un mot. Réponse de Frédéric, en un mot : **« La vidéo »**.

Le détail chiffré est au § 15 de `manim/REPRISE-limites-terminale.md`. Ici, ce que ça
m'apprend sur la façon dont la faute a tenu cinq jours.

### 13.1 ⛔⛔ DEUX MESURES D'ACCORD NE FONT PAS UNE VÉRIFICATION

La série avait **deux** instruments qui regardaient la durée des shorts : le plafond du
§ 12.2 et le garde de fin. Ils étaient d'accord au centième. Et ils se trompaient tous
les deux de la même façon, parce qu'ils mesuraient **la même chose** — la somme des
clips de voix. L'accord entre eux ne prouvait rien du tout.

⭐⭐ **Ce qui a levé la faute n'est pas un troisième compte, c'est un `ffprobe` sur le
fichier livré.** L'objet, pas son devis. Il n'y avait pas besoin d'un instrument de
plus : il fallait mesurer **la chose qu'un élève regarde**.

### 13.2 ⭐⭐ UNE ÉTIQUETTE FAUSSE SUR UN CHIFFRE JUSTE VOYAGE PLUS LOIN QU'UN CHIFFRE FAUX

La même mesure était fausse de deux façons différentes, dans deux fichiers, et les deux
ne se corrigent pas pareil :

- **`REPRISE-limites-terminale.md` § 12.2** écrit « leurs **voix** font 118,8 · … ».
  Étiquette juste, chiffre juste. ⛔ **C'est l'OPÉRATION qui était fausse** : comparer
  une somme de parole à un plafond qui porte sur une vidéo. Rien à réécrire dans la
  phrase ; il manquait une mesure que personne n'avait prise.
- **`PASSATION-CHEF-06-12.md`** écrit « **Durees mesurees** : infini 118,8 · … ».
  ⛔ L'étiquette est fausse. Et c'est cette phrase-là que j'ai lue en arrivant, et
  recopiée dans mon périmètre : **on ne vérifie pas une « durée mesurée »**, on la
  croit. Un chiffre faux finit par choquer quelqu'un ; un chiffre juste mal nommé, non.

Les deux portent maintenant un bandeau qui dit **laquelle** des deux fautes c'est.

### 13.3 ⚠️ ET LA FAUTE QUI RESTE À MON NOM : MON PROPRE ORDRE A COÛTÉ 3 SECONDES

Avant le renvoi que j'ai fait ajouter (règle 6/6), les vidéos de `s1` et `s2` faisaient
**115,7 et 116,4 s** — sous le plafond, et c'étaient **les deux seuls ✅ de la série**.
Mon geste les a mises dessus, de 0,93 et 1,29 s.

⭐ **Un ordre du chef se mesure comme un correctif de production.** J'ai ordonné un
ajout de parole sur l'objet dont la seconde est précisément la contrainte, sans
demander ce qu'il coûtait en secondes. ⛔ Le renvoi ne se supprime pas pour autant : la
règle 6/6 est une décision et c'est l'entonnoir. Il se raccourcit, la coupe se prend
dans les redondances.

### 13.4 ⚠️ ET UNE FAUTE D'ÉTIQUETTE DE PLUS, DANS L'ORDRE QUE JE VENAIS D'ENVOYER

J'ai écrit « s5 défi · s6 asymptote » dans l'ordre. Mesuré ensuite sur trois registres
qui concordent (`controler-hd-limites.py:90-91`, `fraicheur-limites.py`,
`chef-fraicheur-planches-limites.py:34-35`) : **s5 = asymptote, s6 = défi**.

Cause, et elle n'est pas l'inattention : **j'avais mesuré `s1` et `s2` sur le chemin de
leur rendu**, où le nom du dossier portait la notion — puis j'ai **prolongé** la
numérotation depuis un souvenir. ⛔⛔ **Deux étiquettes mesurées n'autorisent pas les
quatre suivantes.** Corrigé auprès de la productrice dans la minute ; les deux shorts
concernés sont gelés, donc aucun geste ne partait sur le mauvais fichier.

### 13.5 ⭐ UN COMPTE DE CARACTÈRES PRÉDIT UNE COUPE, IL NE LA MESURE PAS

Débit mesuré clip par clip sur `s1` : **10,80 à 14,30 car/s, moyenne 13,1** — 30 %
d'écart d'un clip à l'autre, par la ponctuation et les pauses. ⛔ Une coupe se valide
en deux portes : somme des `.wav` ≤ 106,15 s **et** vidéo ≤ 118,0 s à l'`ffprobe`.

### 13.6 L'ÉTAT AU MOMENT OÙ J'ÉCRIS

| quoi | valeur |
|---|---|
| production | ⭐ **relancée** : lots C, D, E, puis `e5`, CAUSE D, `page_finale`, puis les coupes de `s1`/`s2` |
| périmètre HD | **6 paysages** (⛔ plus 8 vidéos) |
| HD lancés | **0** — ⛔ aucun sans mon mot |
| shorts livrables | **0 sur 6** en l'état |
| `s3` | ⏳ réécriture de 15,0 s — revient à Frédéric, ⛔ pas à la production |
| `s4` `s5` `s6` | ⛔ gelés : 31,6 · 56,7 · 33,4 s hors d'atteinte |
| alarmes | 40 dont 12 sous 0,75 · `COULOIR-VIDE` 5 · `BAS` 1 · `RECOUVREMENT` 2 |
| les 3 francs neufs | sur `s3` et `s5`, **hors périmètre : ils ne bloquent plus rien** |
| pousse | ⛔ **rien** — `main` intact, aucun push sans la parole de Frédéric |

⏳ **Ce qui attend encore Frédéric, une question à la fois** : la réécriture de `s3` ;
les 46 vidéos servies à la fin périmée (⭐ coût réel = un re-rendu par vidéo, pas un
mur) ; le périmètre du corail `#FF6B6B`.

---

## 14. ⭐⭐ LE PREMIER HD EST TOMBÉ SANS MOI, ET IL A DONNÉ LA VRAIE LOI

Frédéric a écrit **« lance le hd »** directement à la productrice. Elle a rendu `s1`
(13:55:05 → 13:56:33, `rc=0`), puis s'est arrêtée **pour absence de cible**, et elle m'a
signalé le fait sans me le présenter comme une autorisation. ⭐ Les deux gestes sont
justes : une parole reçue en **première** main vaut dans la session qui la reçoit, et un
conflit avec l'ordre du chef se signale au chef. ⛔ Je lui ai dit de ne pas se
sur-corriger en paralysie.

Le détail est au **§ 16 de `manim/REPRISE-limites-terminale.md`**. Ce que ça m'apprend :

### 14.1 ⭐⭐ UN ÉTALON NE DIT RIEN SANS SA POPULATION, ET LA SIENNE AVAIT DEUX FACTEURS CONFONDUS

Le « + 9,85 s » était juste sur ses six mesures, et il ne se transporte à aucun paysage.
Mais sa raison n'était pas celle qu'elle croyait : ses six shorts ont **tous six
écrans**, donc son échantillon ne pouvait pas distinguer « 6 écrans » de « socle short ».

Décomposé (silences inter-écrans + queue), la loi est **`écrans × pause du socle`** :
~1,65 s par écran chez le short, **2,201 s** chez le paysage — 34 % d'écart. C'est `e6`
qui sépare les deux facteurs, et aucune des six mesures d'origine ne pouvait le faire.

⭐⭐ **Six mesures concordantes ne séparent pas deux facteurs qui varient ensemble.**
C'est le même piège que les deux instruments du § 13.1, d'un cran plus fin : là ils
mesuraient la même chose, ici l'échantillon ne faisait varier qu'un bloc.

### 14.2 ⛔⛔ ET MA PROPRE FAUTE, DIX MINUTES APRÈS AVOIR REPROCHÉ LA SIENNE

`find … -path '*1920p60*' -name 'lim_*.mp4'` → **zéro résultat**. J'ai failli lui
répondre que son HD n'existait pas : **le symétrique exact du § 12.3**, où je lui
reprochais d'avoir dit « c'est mort » sans remesurer. Une heure d'écart.

Le fichier s'appelle `s1-hd.mp4` — **le dossier porte la notion, le fichier porte le
numéro**, convention que j'avais lue moi-même sur les chemins des `-ql`.

⛔⛔ **Un zéro d'instrument ne dit pas « rien n'existe »**, il dit « mon motif n'a rien
matché », et il ne dit pas combien il a regardé. ⭐ **Un zéro se vérifie sur un cas
qu'on sait présent, AVANT d'être rapporté.** Je n'ai pas eu à me corriger en public
parce que j'ai relancé la recherche — pas parce que j'ai été prudent.

### 14.3 ⛔ CINQ CONTRÔLES VERTS QUI NE VIVAIENT QUE DANS UN MESSAGE

Le journal qu'elle nomme est le journal de **rendu** : zéro occurrence de
`controle|bord|fraich|rc=|OK|ECHEC` sur 65 Ko. J'ai remesuré **quatre** des cinq
moi-même (durée 119,032357 · 1080×1920 · aac 117,376 + queue 1,656 · fraîcheur
postérieure au script, au socle, au json et aux WAV). ⛔ Le « 0 bord », non.

⭐ **Une mesure qui ne vit que dans un message meurt avec la session.** Ordre donné :
le rapport des cinq contrôles du premier HD s'écrit dans un fichier de `manim/poste2/`
avant le lot C — c'est l'étalon de chaîne des six paysages.

### 14.4 CE QUE JE DIS À FRÉDÉRIC, ET CE QUE JE NE LUI DEMANDE PAS

Son « lance le hd » n'a plus de cible : sa propre réponse « la vidéo » a sorti `s1` et
`s2` du périmètre, et les quatre paysages restants ne sont pas corrigés. ⛔ **Ce n'est
pas une question** — il a déjà tranché deux fois (« la qualité passe en premier » le
05/12, « oui, lance » ce matin sur *les corrections puis les HD*). Je lui dis l'état,
je ne lui refais pas trancher une décision qu'il a prise.

---

## 15. ⛔⛔ `git add` PUIS `git commit` EMPORTE CE QUE L'AUTRE SESSION A DÉJÀ INDEXÉ

Au moment de committer mes notes, `git status` donnait :

```
AM manim/poste2/sonde-couloirs-1080p.py      <- la productrice, DEJA INDEXE
 M manim/scripts/terminale/lim_ecrans.py     <- la productrice, en vol
 M manim/REPRISE-limites-terminale.md        <- moi
```

⛔ `git add mon-fichier && git commit` aurait emporté **sa sonde indexée**, parce que
`commit` sans chemin publie **tout l'index**, pas ce que je viens d'ajouter.

> ⭐⭐ Le remède : **`git commit -F - -- <chemins>`**, sans `git add`.
> Un `commit` avec pathspec ne prend que ces chemins, **depuis l'arbre de travail**, et
> laisse l'index de l'autre session intact. Vérifié : mon commit ne contient qu'un
> fichier, et sa sonde est restée `AM` après.

⭐ La règle connue était « ⛔ jamais `git add -A`, plusieurs sessions tournent ». Elle ne
suffit pas : **un `git add` nominatif est sûr, le `git commit` qui le suit ne l'est
pas.** Le danger n'est pas ce qu'on ajoute, c'est ce qui **était déjà** dans l'index.

⚠️ Et c'est la troisième faute de `git add` de la journée après celle du § 12 (un
`2>/dev/null` qui avalait un pathspec absent). ⛔ Les deux viennent de la même illusion :
**croire que `git add` décrit le commit.** C'est `git commit` qui le décide.

---

## 16. ⭐⭐⭐ L'ÉTAT À L'ARRÊT DU 06/12 — MESURÉ PAR LE CHEF, APRÈS LE DERNIER GESTE

⛔ **Tout ce qui suit a été recompté sur l'état final, pas repris d'un message.**

### 16.1 LA SÉRIE

| | matin | **arrêt du soir** |
|---|---|---|
| défauts francs | 8 | **5** — `s3` RECOUVREMENT+BAS · `s5` RECOUVREMENT+COULOIR-VIDE · `s6` COULOIR-VIDE |
| **sur les six paysages** | — | **0** |
| alarmes sous 0,75 | 13 | **5** (3 sur `e6`, 1 sur `s1`, 1 sur `s4`) |
| `RAPETISSE` | 44 | **30** |
| lignes à lire | 72 | **62** |
| journaux | — | **12/12 frais et complets**, 0 périmé, 0 incomplet, 126 écrans, 18 familles sur 18 |
| le plus ancien journal | — | **14:59:13** (`e1`) — c'est lui qui date la mesure |

⛔ **Les 5 francs restants sont TOUS sur des shorts hors périmètre**, donc tous dans ce
qui attend une décision de Frédéric.

### 16.2 LES APERÇUS QUE FRÉDÉRIC PEUT ROUVRIR

Socle `lim_ecrans.py` : **14:56:41**. Les douze aperçus sont de nouveau cohérents :

| | `-ql` | appels à `g_couloir` | |
|---|---|---|---|
| `e1` | 15:06:21 | 1 | ✅ refait |
| `e3` | 15:07:25 | 2 | ✅ refait |
| `e5` | 15:08:37 | 3 | ✅ refait |
| `e6` | 15:09:52 | 1 | ✅ refait |
| `e2` | 14:44:51 | **0** | ⭐ antérieur au socle et **identique par le contenu** |
| `e4` | 14:55:24 | **0** | ⭐ idem |

> ⭐⭐ **Un socle modifié périme les douze journaux, mais ne change l'image que des
> fichiers qui appellent la fonction modifiée.** L'instrument de fraîcheur est
> volontairement pessimiste — il ne peut pas savoir quelle partie du socle a été lue, et
> il a raison de tout périmer. ⛔ **Mais c'est le DIFF qui dicte la liste des rendus à
> refaire, pas lui.** Ici le diff du socle ne change qu'**une ligne de code**, celle du
> `Polygon` de `g_couloir`.

### 16.3 LE DÉPÔT — ET DEUX RETARDS À NE PAS OUBLIER

- branche `poste2` · **131 commits non poussés** · ⛔ **rien poussé**
- `lim_*.py` et `terminale-lim-*.json` non commités : **0** — territoire propre
- `lib/videos/videos-r2.json` : **non modifié**, et la série a **0 entrée** au registre
- verrou HD : **libre** · HD de la série : **1** (`s1-hd.mp4`, périmé comme source)
- ⚠️ **`main` local est à 1 342 commits derrière `origin/main`.** ⛔ Lire `main` en local,
  c'est lire un souvenir de plus de mille commits. **On compare à `origin/main`.**
- ⚠️ **`poste2` est à 332 commits derrière `origin/main`** — le poste 1 a poussé tout ça.
  ⛔ Avant **tout** ajout au registre : `git checkout origin/main -- lib/videos/videos-r2.json`.

### 16.4 ⏳ CE QUI ATTEND, ET CE QUI LE BLOQUE

**Une seule question tient toute la série** : l'écran de fin écrit « Abonne-toi ! », que
la voix ne dit plus depuis le standard du 26/11 (§ 18 de la note de série).

Elle ne bloque pas que les six HD :

1. ⛔ **Les six HD** — l'écran de fin est sur les douze, le corriger après coûterait les
   six rendus entiers.
2. ⛔ **Les coupes de `s1` et `s2`** (−2,9 s et −3,3 s) — elles passent par la voix, et
   la question porte justement sur le clip de fin de ces deux shorts. S'il répond
   « la voix », les douze clips sont resynthétisés, ceux-là compris : couper d'abord,
   c'est resynthétiser deux fois les deux mêmes fichiers. ⭐ Et la cible bouge : la fin
   « abonne-toi » est **plus longue d'environ une demi-seconde** que « ou sur YouTube »,
   ce qui mange un quart de la marge de 2 s.

**Les trois autres décisions qui lui reviennent, ⛔ une à la fois** :
- la **réécriture de `s3`** : 15,0 s, soit 12 % du texte parlé (§ 15.2) ;
- les **46 vidéos déjà servies** à la fin périmée — ⭐ coût réel : un re-rendu par vidéo
  **plus** un écran de fin (§ 18.3) ;
- le périmètre du **corail `#FF6B6B`**.

⏳ Et sans décision : les 3 francs de `s3`/`s5`, le `COULOIR-VIDE` de `s6`, l'aspect du
contour sur les quatre couloirs de shorts (§ 23.3) — **quand ils reviendront**.

### 16.5 ⭐ CE QUE LA JOURNÉE A APPRIS, EN UNE LIGNE CHACUN

- **Un geste ne se transporte pas, il se re-vérifie** (§ 21.2) — ni « ça a marché »
  ni « ça n'a pas marché » ne décide.
- **Un chiffre partiel juste ne met pas à jour le chiffre global** (§ 24.2) — et on se
  croit à jour *parce qu'on vient de mesurer*.
- **« Invisible » est une observation, « trop fin » est une cause** (§ 22.2) — les deux
  causes avancées étaient fausses, et personne n'avait lu le pixel.
- **L'œil trouve le candidat, il ne le juge pas** (§ 23.5) — il sur-rapporte au zoom et
  sur ou sous-rapporte les aplats faibles.
- **Un ordre à plusieurs lignes revient ligne par ligne** (§ 20.6) — un enchaînement
  caché sous un titre qui dit autre chose n'est pas un ordre, c'est un souhait.
- **Une règle sur-généralisée fait attendre tout le monde, et attendre perd le travail**
  (§ 15 ci-dessus) — le danger était l'index, pas le fichier partagé.
- **Un relevé qui ne rend jamais zéro n'est pas une mesure, c'est une habitude** (§ 20.3).

---

## 17. LES HUIT HD SONT FAITS — l'etat a 18 h 15, recompte sur l'etat final

| | duree | poids | ecart -ql -> HD | plafond |
|---|---|---|---|---|
| e1 lim_reference | 644,4 s | 33 Mo | 0,44 s | — |
| e2 lim_operations | 645,6 s | 32 Mo | 0,32 s | — |
| e3 lim_infini | 637,0 s | 34 Mo | 0,50 s | — |
| e4 lim_point | 758,6 s | 41 Mo | 0,59 s | — |
| e5 lim_asymptote | 698,0 s | 38 Mo | 0,37 s | — |
| e6 lim_defi | 717,2 s | 39 Mo | 0,39 s | — |
| s1 lim_reference_short | **117,03 s** | | 0,10 s | 118,0 : marge 0,97 |
| s2 lim_operations_short | **116,30 s** | | 0,10 s | 118,0 : marge 1,70 |

**40 controles sur 40 au vert.** 1 h 13 de machine entre 16:54:48 et 18:14:26.
Les SIX planches ont ete regardees A L'IMAGE avant leurs rendus, nombre par nombre.

### 17.1 ⭐⭐ LA TOLERANCE DE 2 s ETAIT VINGT FOIS TROP LARGE, ET MAINTENANT ON LE SAIT

La derive `-ql` -> HD mesuree sur HUIT paires : 0,32 a 0,59 s sur des videos de 637 a
758 s, et **0,10 s sur les deux shorts** de 117 s. Rapportee a la duree : **0,05 a
0,08 %**, constant. Le bandeau de `controler-hd-limites.py` annonçait « quelques
centiemes par animation sur ~250 », ce qui donnerait 2,5 s : c'etait une ESTIMATION
PRUDENTE, pas une mesure, et elle etait pessimiste d'un facteur 20.
⛔ On ne resserre pas le seuil pour autant : un seuil large ne coute rien, et 8 paires
ne sont pas un etalon. Mais la marge de securite qu'on s'imposait sur la DUREE DES
SHORTS (118,0 - 2,0 = 116,0) peut, elle, etre discutee sur cette mesure.

### 17.2 ⭐ LA LOI `voix + 9,85 s` A ETE EPROUVEE EN PREDICTION, PAS EN DESCRIPTION

Avant la resynthese, j'ai PREDIT 116,9 s et 116,2 s a partir des seules sommes de
clips. Mesure sur le `-ql` : **116,93 et 116,20**. Trois centiemes d'ecart.
⭐ Une loi tiree de six mesures et confirmee sur deux cas NON VUS vaut mieux qu'une
loi ajustee sur douze : la premiere a pris un risque, la seconde non.

### 17.3 ⚠️ LA COUPE N'A PAS COUTE CE QUE LA MOYENNE ANNONÇAIT

7 mots retires de `s1 01-image` : la moyenne mots/seconde du clip (0,371 s/mot)
annonçait 2,6 s ; la mesure donne **2,00 s**. Les mots retires etaient des
mots-outils (« et je fais marcher un point dessus »), qui vont vite.
⛔ Une cadence moyenne ne se transporte pas sur une clause CHOISIE. On coupe, on
resynthetise, on mesure — on ne predit pas la duree d'une coupe qu'on vient d'ecrire.

### 17.4 L'ETAT DES DOUZE, a 18 h 15

- **126/126 ecrans · 12/12 journaux frais · 0 perime · 0 incomplet · 18/18 familles**
- **5 defauts francs**, et ⭐ **AUCUN sur les huit videos rendues** : s3 (RECOUVREMENT
  + BAS), s5 (RECOUVREMENT + COULOIR-VIDE), s6 (COULOIR-VIDE). Tous sur des shorts
  hors perimetre, qui attendent une DECISION de Frederic, pas un geste.
- **62 lignes a lire · RAPETISSE 30 dont 5 sous 0,75**
- ⛔ MODE : dry run `-ql`, AUDIT=1 BORDS=1, marques DESARMEES. Les zeros de RETARD,
  AUDIT-AVANCE, AUDIT-TARD et AUDIT-ABSENT ne valent donc rien — c'est le defaut
  `fichier_marques = None` du § 17.5, et l'instrument l'imprime lui-meme.

### 17.5 ⚠️⚠️ CE QUI RESTE OUVERT, ET QUI N'EST PAS DU TRAVAIL MAIS DES DECISIONS

1. **26 videos DEJA EN LIGNE affichent « Abonne-toi ! » que leur voix ne dit plus.**
   Six series hors territoire (6e-angle, 6e-bissectrice, 6e-cercle, 6e-distance,
   6e-mediatrice, terminale-exp), toutes par `fin_commune.ecran_fin`, libelle en dur
   ligne 204. ⛔ Le remede n'est PAS une substitution : 667 ecrans sont encore justes.
   ⛔⛔ ET J'AI D'ABORD ECRIT L'INVERSE A FREDERIC, sur un echantillon de UN fichier.
   ⭐⭐ Deux croisements INDEPENDANTS donnent 26 : la productrice par voix -> script,
   moi par script -> voix. ⚠️ Et mon premier croisement avait rendu ZERO parce qu'il
   cherchait un `import` la ou les scripts HERITENT. Un zero d'instrument n'est pas un
   zero de defauts.
2. `fichier_marques = None` : la chaine PRODUIT les marques, les socles les ignorent.
   `der_ecrans.py` pareil, et cette serie est livree depuis le 01/12.
3. La reecriture de `s3` (15,0 s, 12 % du texte parle), le sort de s4/s5/s6, le corail.
4. ⚠️ **PENDANT LA TRANSITION LE SITE DIRA LES DEUX CHOSES** : les 8 videos d'ici
   portent le nouvel ecran de fin, les 26 en ligne portent l'ancien.

### 17.6 ETAT DU DEPOT

137 commits non pousses sur `poste2`. `main` local : 0 commit d'avance sur
`origin/main`. ⛔ Rien n'est pousse, ⛔ rien n'est au registre : les huit videos
existent sur le disque et ne sont PAS en ligne. Le verrou HD est libre.

### 17.7 ⛔⛔ LA PORTE A 116,0 s EST RETIREE — et il fallait le DIRE, pas le laisser filer

La productrice a relu mon message contre lui-meme et a vu ce que je n'avais pas vu :
j'y rappelais notre porte de securite a **116,0 s**, et j'y livrais deux shorts a
**117,03** et **116,30** — au-DESSUS de cette porte, sous le plafond de 118,0.
⛔ Je ne l'avais pas tranchee : je l'avais laissee tomber PAR OMISSION. C'est la faute
« deux seuils dans un seul message », et cette fois c'est moi qui l'ai commise.

⭐ LA DECISION, et sa raison. La porte valait `118,0 - 2,0`, ou le 2,0 etait la derive
`-ql` -> HD ESTIMEE. Mesuree sur huit paires, cette derive vaut **0,10 s sur un short**.
Mais le vrai argument n'est pas que l'estimation etait large d'un facteur 20 : c'est
qu'**une marge de prediction protege une decision prise AVANT la mesure**. Or la chaine
mesure desormais le FICHIER LIVRE. La porte n'etait donc pas une barriere de livraison,
c'etait une CIBLE D'ECRITURE, destinee a eviter un rendu pour rien.

Les deux se separent, et on les nomme separement :
- **BARRIERE DE LIVRAISON : 118,0 s, mesuree au `ffprobe` sur le MP4 qui part.** C'est
  la seule qui decide. s1 = 117,03 (+0,97) et s2 = 116,30 (+1,70) : les deux passent.
- **CIBLE D'ECRITURE : 117,0 s predite** par `voix + 9,85`, et non plus 116,0. Soit dix
  fois la derive mesuree — assez pour ne pas rendre en vain, pas assez pour manger du
  contenu sans raison.

⚠️ ET ON DIT LA MARGE MINCE PLUTOT QUE DE LA TAIRE : **s1 n'a que 0,97 s** sous le
plafond. Elle suffit parce qu'on mesure le fichier final et qu'aucun maillon ne
re-encode apres nous. ⛔ Si un jour la chaine de mise en ligne re-encode, ce chiffre
redevient un risque et cette ligne est la pour qu'on s'en souvienne.

⚠️ Et une imprecision de langage de ma part, qui n'a pas trompe le chiffre livre mais
aurait pu : j'ai ecrit « mesure sur le rendu reel : 116,93 et 116,20 ». C'etait le
rendu `-ql`, reel mais pas livre. Le nombre etait juste, sa PORTEE etait fausse —
« mesure juste, phrase fausse ». Un chiffre de duree se donne avec son FORMAT.

---

# 18. LA MISE EN LIGNE DES HUIT — 06/12, sur la parole de Frederic

⭐ **« Oui, mets-les en ligne »** (Frederic, 06/12). Ce qui suit est fait, et mesure a
chaque maillon. Rien n'y est un souvenir.

## 18.1 Les huit fichiers, recomptes sur l'etat final avant d'y toucher

| cle | mp4 | duree (ffprobe) | format | Mo | fraicheur |
|---|---|---|---|---|---|
| e1 | lim_reference | 644,37 | 1920x1080 | 33,1 | OK |
| e2 | lim_operations | 645,58 | 1920x1080 | 32,7 | OK |
| e3 | lim_infini | 637,03 | 1920x1080 | 34,6 | OK |
| e4 | lim_point | 758,58 | 1920x1080 | 41,3 | OK |
| e5 | lim_asymptote | 698,03 | 1920x1080 | 38,6 | OK |
| e6 | lim_defi | 717,18 | 1920x1080 | 39,7 | OK |
| s1 | lim_reference_short | 117,03 | 1080x1920 | 6,7 | OK |
| s2 | lim_operations_short | 116,30 | 1080x1920 | 6,8 | OK |

⭐ « Fraicheur OK » est une MESURE, pas une impression : pour chacun, la date du MP4 est
comparee au dernier commit de son script, de SON socle (paysage ou short), de son JSON de
voix, et au WAV le plus recent de son dossier `public/sons/`. Un HD ne sait pas que son
script a bouge — c'est le seul garde-fou qui le dit.

## 18.2 ⭐⭐ LE POSTER NE SE MESURE PAS, IL SE REGARDE — et l'etalon le prouve

`scripts/vignettes-videos.py` prend l'image a **1 s** quand il n'y a pas de poster a cote.
J'ai voulu savoir ce que la maison fait VRAIMENT, au lieu de le supposer : pour cinq
videos **deja en ligne**, j'ai compare le PNG publie a toutes les images de SON mp4.

| video deja en ligne | instant retrouve | ecart |
|---|---|---|
| der-tangente | **16,0 s** | 0,00 / 255 |
| der-formules | **14,5 s** | 0,00 |
| ln-limite | **7,0 s** | 0,00 |
| der-tangente-short | **7,5 s** | 0,00 |
| trigo-primitives, tvi-appliquer | aucune image des 40 premieres secondes | — |

⭐ Donc : le poster est **une image PRISE DANS LA VIDEO** (jamais redessinee), a un
instant **choisi a l'oeil**, et **aucun instant n'est la convention**. 1 s aurait donne
huit posters a moitie ecrits, et aucun instrument n'aurait sonne.

D'ou `manim/poste2/vignettes-limites.py` : il sort une **planche contact** (paysages par
pas de 2 s, shorts par pas de 0,5 s), on la REGARDE, puis `--poser <cle> <t>` ecrit le PNG
pleine resolution et la `.vignette.webp`. Instants retenus, apres lecture des huit
planches : **e1 26 s · e2 28 s · e3 24 s · e4 24 s · e5 24 s · e6 26 s · s1 5 s · s2 5 s**
— dans chaque cas la page de garde une fois ENTIEREMENT ecrite (titre, accroche, question,
ceinture), jamais un texte en cours d'ecriture.

⛔ La fenetre des shorts s'arrete a **10 s** expres : apres, l'ecran question est plus
rempli, il gagnerait a tout score d'encre, et la vignette **donnerait la reponse**.

## 18.3 Le registre — remis a jour AVANT d'ecrire, et compare

`git checkout origin/main -- lib/videos/videos-r2.json` d'abord, parce que nous etions en
retard : **2 579 cles chez nous, 2 753 sur `origin/main`**, 174 d'ecart, **0 cle a nous
que `origin/main` n'avait pas**. Puis les huit ajoutees a la main, a leur place
alphabetique (entre `terminale-espace-vecteurs` et `terminale-ln-defi`).

⛔⛔ **Jamais `node scripts/generer-videos-r2.mjs`** : il efface du registre toute video
non declaree. La serialisation a ete apprise du fichier lui-meme (indent 1, CRLF, pas de
BOM, `ensure_ascii=False`) et verifiee par un aller-retour **octet pour octet** avant
d'ecrire. Diff final : **+72 lignes, −0**, soit huit entrees de neuf lignes, rien d'autre.

Les titres suivent la convention mesuree sur les series deja servies : pour une paysage,
la **question de la page de garde** telle qu'elle est ecrite a l'ecran, puis le libelle de
la micro, puis « Tle spe » ; pour un short, son `entete` et « Tle spe ».

## 18.4 R2 — 24 fichiers nommes, pas un de plus

⛔ **Pas `scripts/r2-videos.ps1 -Envoyer`** : il copie TOUT `manim/sorties`, donc aussi les
sorties d'une autre session en cours. `manim/poste2/r2-limites.sh` envoie les 24 fichiers
de la serie un par un, puis **redemande a R2 la taille du fichier SERVI** (Content-Length)
et la compare a l'octet : **24 servis a la taille exacte, 0 ecart**.

## 18.5 La verification : on appelle les URL, on ne lit pas la base

Serveur de dev isole (`eleveai-3`, port 3300, son propre `.next-3`) :
- les **huit** pages `/video/<cle>` repondent **200**, avec le bon titre et le lien coach ;
- `e1` affiche **10:44** dans le lecteur, soit les 644 s du fichier **servi par R2** ;
- le short s'affiche bien en **9/16** ;
- les **six** destinations `/coach/serie?...&notion=limite_fonction&microId=...` repondent
  et le coach prepare une question (fil d'ariane « terminale spe > Maths > Limites de
  fonctions ») : la combinaison n'est pas refusee. Les six micros ont **10 items** chacun
  en banque.

⚠️ Et un faux positif a ne pas repeter : un `grep "404"` sur le HTML de ces pages sonne
sur les SIX. Ce « 404 » est dans la charge RSC du composant `not-found` que Next embarque
dans **toutes** les pages. Il a fallu REGARDER l'ecran pour voir qu'il n'y avait aucun
refus. Le HTML ment comme le DOM.

## 18.6 Ce qui n'est PAS fait, et pourquoi

⛔ **Le coach ne montre pas encore ces videos.** Mesure, pas suppose :
`node scripts/brancher-videos-coach.mjs --classe terminale-spe --notion limite_fonction`
repond **« 0 a brancher »**. L'outil n'itere pas le registre : il itere
`manim/manifeste-youtube.json` et `manim/rattachements-videos.json`, et nos huit ne sont
dans ni l'un ni l'autre. Le lien registre→coach existe (une video R2 sans YouTube y est
branchee sous `https://www.eleveai.fr/video/<id>`), mais il faut d'abord une entree de
manifeste. C'est une ecriture en base de PRODUCTION et un fichier partage : ca se signale,
ca ne se prend pas.

⛔ **Et rien n'est en ligne cote site tant que le registre n'est pas sur `main`.** Les
objets R2 sont publics des maintenant ; `eleveai.fr` ne les connait pas. Le sixieme maillon
— la fusion `poste2` → `main` — n'est pas le mien.
