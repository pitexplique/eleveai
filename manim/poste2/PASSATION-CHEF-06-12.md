# PASSATION DU CHEF D'ORCHESTRE — 06/12/2026, 11 h 20

⛔ **Ce fichier remplace la tete de `manim/REPRISE-chef-orchestre.md` (datee du 01/12).**
Les §§ 1 a 15 de cette note-la restent vrais et valent lecture : ils disent ce qu'est ce poste,
la chaine de mise en ligne, et les fautes de forme qui reviennent. Ce qui suit dit l'ETAT.

---

## 1. L'ETAT, MESURE CE MATIN — pas lu, mesure

| quoi | valeur | comment |
|---|---|---|
| branche | `poste2` | `git rev-parse --abbrev-ref HEAD` |
| HEAD | `c91eaaa8b` (05/12 10:24) | `git log -1` |
| commits non pousses | **93** | `git rev-list --count origin/poste2..poste2` |
| sources limites modifiees | **0** | `git status --porcelain manim/scripts/terminale/lim_ manim/voix` |
| HD des limites rendus | **0** | `find manim -path '*1920p60*' -name 'lim_*.mp4'` |
| verrou HD | **libre** | `$TEMP/eleveai-rendu-hd.lock` absent |
| registre `videos-r2.json` | **en retard sur `origin/main`** | 20 334 lignes-cles chez nous, 21 678 sur `origin/main` |

⛔⛔ Avant TOUT ajout au registre : `git checkout origin/main -- lib/videos/videos-r2.json`.
⛔⛔ Ne lance JAMAIS `node scripts/generer-videos-r2.mjs` : il efface du registre toute video non declaree.

---

## 2. ⭐⭐ LA PAROLE DE FREDERIC, RECUE LE 06/12 A 11 h 15 — ELLE LEVE L'ARRET

Verbatim, deux messages a une minute d'intervalle :

> « les rendus ont l'air bon »
> « tu peut lancer les rendus »

**Il a relu les douze apercus basse definition.** C'etait la seule condition qui tenait la serie
a l'arret depuis le 03/12. Elle est levee. La production repart.

⛔ **Mais « lancer les rendus » ne veut pas dire « lancer les HD maintenant ».** Les douze `-ql`
qu'il vient de regarder sont ceux d'AVANT les lots B a E : ils portent encore les 16 alarmes sous
0,75, les quatre `COULOIR-VIDE` du perimetre, la phrase de fin perimee et les deux fautes de voix.
Un oeil ne voit pas une alarme de rapetisse sur un apercu. **L'ordre reste : corriger en `-ql`,
re-regarder, PUIS le HD.** C'est « la qualite passe en premier », qu'il a tranchee le 05/12 :
le cout n'est pas un motif de refus ; seul « ce n'est pas un defaut » en est un.

---

## 3. CE QUI RESTE, DANS L'ORDRE EXACT

Tout est ecrit, rien n'est fait. Le detail geste par geste est dans
`manim/REPRISE-limites-terminale.md` § 13.6 (« CE QUE SAMEDI REPREND, ET DANS CET ORDRE »).

1. **Lot B** — `e6` + `s1` + `s2` : 10 francs + 1 `COULOIR-VIDE`
2. **Lot C** — `e3` + `e2` : 3 francs + 2 `COULOIR-VIDE`
3. **Lot D** — `e4`
4. **Lot E** — `e1`
5. `ROUGE_LIM` confine aux limites (⛔ ne touche PAS `charte.py` : 4 198 occurrences, 949 fichiers, c'est une decision de MARQUE)
6. CAUSE D dans `lim_ecrans_short.py` (⛔ `LARG = 3.90` est l'etalon de la maison, identique chez `der_` et `ln_` : ne pas y toucher)
7. Le zoom en y de `e5 02-idee`
8. Les **12 clips de voix** : la fin perimee, « point f r » a epeler, les 6 renvois manquants
9. Le docstring « quatre shorts » -> six, dans `lim_ecrans_short.py`
10. Le panneau dans `s5` / `s6` (shorts geles : ⛔ on pose un panneau, on ne repare pas)
11. **Relire les `-ql` corriges a l'image** — ⛔ le HD seulement quand on est CERTAIN
12. **Les 8 HD** (~1 h 10 de machine) : 6 paysages x 15 ecrans + 2 shorts x 6 = **102 ecrans**
13. **`s3` en neuvieme**, apres coupe de ~5,3 s (et non 0,8 : le renvoi ajoute compte)

⛔⛔ **LES POINTS 12 ET 13 CI-DESSUS, ET LES DEUX LIGNES CI-DESSOUS, SONT FAUX —
CORRIGES LE 06/12 APRES LA PAROLE DE FREDERIC.**
« 1 min 58 » porte sur la **VIDEO** (il l'a dit, en un mot, au chef). Or une video fait
**la somme de ses clips de voix + 9,85 s** (±0,04 sur six mesures). Donc :
- ⛔ les **SIX** shorts depassent, pas quatre ; **131 s a couper**, pas 105,4 ;
- ⛔ le perimetre HD est de **6 paysages**, pas 8 videos ;
- ⛔ `s3` ne demande plus 5,3 s mais **15,0 s**, soit 12 % du texte parle : c'est une
  reecriture, elle revient a Frederic ;
- ⛔ et les six chiffres ci-dessous ne sont PAS des « durees mesurees » : ce sont des
  **sommes de clips de voix**, et d'avant le renvoi. ⭐⭐ **Une etiquette fausse sur un
  chiffre juste voyage plus loin qu'un chiffre faux** : personne ne verifie une duree.
⭐ Etat vivant : `CHEF-06-12-ETAT-MESURE.md` § 13, et `REPRISE-limites-terminale.md` § 15.

~~⛔ Perimetre = **8 HD, pas 12**. Les 4 autres shorts sont GELES : leur voix depasse 118 s.~~
Sommes des clips de **VOIX** (⛔ pas des durees), relevees avant le renvoi : infini 118,8 · point 139,6 · defi 141,4 · asymptote 164,7 · reference 105,8 · operations 106,5.

---

## 4. LES TROIS DECISIONS QUI ATTENDENT ENCORE FREDERIC

Il n'a repondu qu'a la premiere.

1. ✅ **Relire les douze apercus** — fait le 06/12, voir § 2.
2. ⏳ **Les 46 videos EN LIGNE a la fin perimee** : on les refait, ou on les laisse ?
   (58 ecarts mesures par `manim/poste2/chef-fin-standard-voix.py`, dont 46 deja servies.)
3. ⏳ **Le corail `#FF6B6B`** : aux limites seulement, ou dans toute la charte ?
   (Mesure : `ROUGE_ERREUR #FF0000` = 5,25:1 sur noir, AA pas AAA ; corail = 7,57:1, AAA.)

⛔ Une question a la fois. Ne lui pose la 2 qu'apres avoir relance la production.

---

## 5. ⭐ MATHTEX — MESURE LE 06/12, IL N'Y A RIEN A INSTALLER

Frederic : « il faut installer MathTex le poste 1 a fait de super video avec ca ».

**MiKTeX est deja installe** (`C:\Users\acade\AppData\Local\Programs\MiKTeX\miktex\bin\x64\`),
`latex` `pdflatex` `xelatex` `lualatex` `dvisvgm` repondent tous, et un rendu Manim reel
(`MathTex(r"\lim_{x \to 2} \frac{x^2-4}{x-2} = 4")`, `-ql`, media_dir dedie) **sort juste a l'image** :
code 0, mp4 produit, formule lisible. Manim 0.21.0.

Le manque n'est donc pas l'installation, c'est **l'usage** :

```
lim_ecrans.py        MathTex=0   Text()=4
lim_ecrans_short.py  MathTex=0   Text()=2
der_ecrans.py        MathTex=0   Text()=4
der_ecrans_short.py  MathTex=0   Text()=2
ln_ecrans.py         MathTex=0   Text()=4
```

Les **14 fichiers `lim_*`** n'appellent `MathTex` aucune fois. Le poste 1 s'en sert
(`exp_commun.py`, `derivation.py`, `racine_carree_2de.py`, `atelier_video.py`,
`algorithmique_python_2de.py`, `ProbabilitesCycle4_EleveAI.py`) : c'est de la que viennent
ses « super videos ».

⛔ **Ce n'est PAS un geste a glisser dans les lots B a E.** Passer les ecrans de `Text()` a
`MathTex` change la mesure de CHAQUE ecran : largeur rendue, seuil de rapetisse (`largeur - 1.15`),
devinabilite a la taille, et l'audit `canvas_proportion.py` dont la regex `\d+(?:,\d+)?` ne lit
que les chiffres. C'est un chantier a lui seul, **apres** les 8 HD, et il demande son propre
etalon avant la premiere ligne.

---

## 6. ⚠️ `exp_commun.py` — LE POSTE 1 CRAINT UN CONFLIT. IL N'Y EN A PAS.

Mesure du 06/12 sur `manim/scripts/terminale/exp_commun.py` :

- nos commits (`origin/main..poste2`) : **0**
- ses commits (`poste2..origin/main`) : **2** (`fc598e7e9`, `97a7d68d7`), 13 insertions / 8 suppressions
- modifie non commite chez nous : **non**

Un fichier touche d'un seul cote se rapatrie tel quel. **Rien a arbitrer.**
Le vrai fichier partage a surveiller reste `lib/videos/videos-r2.json` (voir § 1).

---

## 7. LES REGLES QUI NE SE DISCUTENT PAS

- ⛔⛔ **Jamais `git push` sur `main`.** Sur `poste2`, seulement quand Frederic le dit.
  Committer reste autonome, **par chemin explicite**, ⛔ jamais `git add -A` (plusieurs sessions tournent).
- ⛔⛔ **Aucune publication YouTube, sans exception.** Le coach sert par `https://www.eleveai.fr/video/<id>`.
- ⛔⛔ `node scripts/generer-videos-r2.mjs` : jamais.
- ⛔ Le verrou HD ne se force ni ne se contourne, **meme s'il parait orphelin**.
- ⛔ Aucun rendu HD sans avoir regarde la planche `-ql` **a l'image**.
- ⭐ **Un chiffre non mesure est un souvenir.** On recompte sur l'etat final, on appelle les URL
  plutot que de lire la base, et on ne dit jamais « c'est fait » sur la foi d'un code de sortie.
- ⛔ **On mesure partout, on n'ecrit que dans son territoire.** Un defaut trouve ailleurs
  **se signale, il ne se repare pas**. Territoire des limites : `manim/scripts/terminale/lim_*.py`,
  `manim/voix/terminale-lim-*.json`, `manim/poste2/`.
- ⛔⛔ **Un seul chef d'orchestre.** Une seule productrice par serie. Ne relaie JAMAIS la parole
  de Frederic d'une session a l'autre : elle ne vaut pas autorisation de seconde main.
- ⛔⛔ Un ordre a plusieurs lignes revient **ligne par ligne**, jamais en total. Relis ton ordre
  contre lui-meme avant de l'envoyer (deux seuils dans un seul message, c'est arrive).
- ⭐ **UNE question a la fois** a Frederic.

---

## 8. OU EST LE RESTE

- `manim/REPRISE-chef-orchestre.md` — ce qu'est ce poste, les fautes de forme, la chaine de mise en ligne
- `manim/REPRISE-limites-terminale.md` — la serie, 1 185 lignes ; ⭐ commence au § 9, puis § 12, § 13
- `manim/poste2/CHEF-alarmes-rapetisse-limites-02-12.md` — le releve du 02/12 ; ⛔ ses totaux (85 dont 35) sont PERIMES, voir `CHEF-06-12-ETAT-MESURE.md`
- `manim/poste2/fraicheur-journaux-limites.py` — l'instrument de fraicheur (12/12 frais, code 0)
- `manim/poste2/chef-fin-standard-voix.py` — le garde de la phrase de fin, etalon `--etalon` dedans
- `manim/poste2/apercu-limites.html` — ⛔ ne s'ouvre PAS en `file://` : `python -X utf8 -m http.server 8777 --bind 127.0.0.1`
