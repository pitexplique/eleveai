# LE PREMIER HD DE LA SÉRIE « LIMITES DE FONCTIONS » — s1, 06/12/2026

⭐⭐ **Ce fichier existe parce que la mesure vivait dans un message.** Les cinq contrôles
de `s1` avaient été passés, lus et rapportés — et écrits NULLE PART. Le journal
`manim/poste2/hd-s1-lim_reference_short.log` est le journal de RENDU de Manim : il ne
contient aucun des cinq verdicts (cherché `controle|bord|fraich|rc=|VERT|ECHEC` : zéro
occurrence). ⛔ Une mesure qui ne vit que dans un message meurt avec la session, comme un
outil hors dépôt meurt avec la sienne.

⭐ `s1-hd.mp4` est l'ÉTALON DE CHAÎNE des six paysages : il est la seule preuve que
`hd-limites.sh` + `-r 1080,1920` + la piste audio + les cinq contrôles tiennent de bout
en bout sur cette série. ⛔ Il ne se supprime pas. Il sera refait après la coupe de s1
(sa vidéo fait 119,03 s pour un plafond de 118,0), et d'ici là il sert d'étalon.

- rendu : parti 13:55:05, fini 13:56:33, `rc=0`, verrou pris et rendu proprement
- fichier : `manim/scripts/terminale/media-lim/videos/lim_reference_short/1920p60/s1-hd.mp4`
- ⚠️ le DOSSIER porte la notion, le FICHIER porte le numéro. Un `find -name 'lim_*.mp4'`
  rend ZÉRO sur un HD juste. ⛔⛔ Un `find` qui ne trouve rien ne dit pas que rien
  n'existe : il dit que le motif n'a rien matché, et il ne dit pas combien il a regardé.

---

## 1. LES CINQ CONTRÔLES — la sortie de l'outil, pas ma transcription

Produite par `python -X utf8 manim/poste2/controler-hd-limites.py s1`, code de sortie 0 :

```
=== LES CINQ CONTROLES DU HD — s1 · lim_reference_short ===

HD  : manim\scripts\terminale\media-lim\videos\lim_reference_short\1920p60\s1-hd.mp4
-ql : manim\scripts\terminale\media-lim\videos\lim_reference_short\854p15\s1-ql.mp4

✅ 1. DUREE      HD  119.03 s · -ql  118.93 s · ecart 0.10 s (tolere 2.0)
✅ 2. RESOLUTION 1080x1920 (attendu 1080x1920)
✅ 3. AUDIO      piste aac · 117.38 s pour une video de 119.03 s · queue +1.66 s (attendue 1.7, tolerance [-0.2 ; +2.3])
✅ 4. FRAICHEUR HD posterieur a son script, au socle, aux WAV et aux marques
✅ 5. BORDS      0 instants qui touchent un bord

✅ LES CINQ CONTROLES SONT AU VERT.
⚠️ Et ils ne disent rien de l'IMAGE : regarder l'ecran final avant de declarer l'episode bon (§ 11.3).
```

⭐ Remesurés indépendamment par le chef d'orchestre : quatre des cinq tombent au
centième (119,032357 · 1080x1920 · 117,376 · postérieur au script 12:24:03, au socle
12:22:05, au json de voix 12:04:00, aux WAV 12:08:19).

---

## 2. ⭐⭐ LA LOI DE L'ÉCART VOIX → VIDÉO, ET CE QU'ELLE N'EST PAS

Mesure prise à l'instant (PyAV sur les MP4, somme des `.wav` du dossier de voix) :

| rendu | vidéo | voix | écart | écrans | par écran |
|---|---|---|---|---|---|
| s1 HD  | 119,032 | 109,075 |  9,957 |  6 | 1,660 |
| s1 -ql | 118,933 | 109,075 |  9,858 |  6 | 1,643 |
| s2 -ql | 119,266 | 109,435 |  9,831 |  6 | 1,639 |
| e6 -ql | 716,797 | 683,780 | 33,017 | 15 | 2,201 |

⭐ **La loi : écart = nombre d'écrans × pause du socle.** 6 × 1,65 = 9,90 ✓ ·
15 × 2,21 = 33,15 ✓. La pause inter-écran est une constante du SOCLE, et la queue audio
vaut exactement une pause.

⛔⛔ **CE N'EST DONC PAS « +9,85 s ».** Ce nombre était l'écart d'une population
particulière — les six shorts, qui ont TOUS six écrans. Mon échantillon confondait deux
facteurs, « 6 écrans » et « socle short », et ne pouvait pas les séparer. C'est `e6` qui
les sépare : **1,64 s par écran chez le short contre 2,20 chez le paysage, 34 % d'écart**.
⛔ Donc « l'écart ne dépend que du nombre d'écrans » était faux aussi — c'était un
facteur de trop, et c'est MA correction à faire.

⚠️ **ET L'ÉTALON D'UN `-ql` N'EST PAS CELUI D'UN HD** : 9,858 en `-ql` contre 9,957 en
HD sur le MÊME épisode, soit +0,10 s. C'est peu, mais c'est systématique, et une coupe
calculée au dixième sur un `-ql` se vérifie sur le HD.

⛔ **Et le temps machine ne s'extrapole pas depuis s1** : 88 s pour 119 s de vidéo, soit
0,74× le temps réel. Un paysage a 15 écrans, des courbes et des marcheurs : le temps de
rendu suit l'ANIMATION, pas la durée. Les six paysages se chronométreront sur le premier.

---

## 3. CE QUE CE HD NE DIT PAS

- ⚠️ Les cinq contrôles ne disent **rien de l'image**. Ils voient une scène tronquée, une
  résolution fausse, une piste muette, un fichier périmé, un bord touché — pas un texte
  illisible, pas une bande invisible, pas un leurre devinable.
- ⛔ `s1` est **hors périmètre HD** depuis la réponse de Frédéric du 06/12 (« la vidéo ») :
  sa vidéo fait 119,03 s pour un plafond de 118,0. Ce HD est à refaire après la coupe.
- ⛔ Aucun autre HD n'est lancé sans le mot du chef d'orchestre.
