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
