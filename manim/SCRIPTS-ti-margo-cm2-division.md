# Ti Margo : fin du CM2, lot 4, division (11 micros), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 4, n° 30 à 40). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts` :
`division_sens`, `division_lien_multiplication`, `division_posee`, `division_decimale_posee`, `division_decimale_dividende`, `division_reste`,
`division_probleme`, `division_defi`, puis trois micros de calcul rattachées au lot : `calcul_diviser_4_8`, `calcul_moitie_impair`, `calcul_moitie_decimal`.
Périmètre et pièges : banques du coach `lib/tutor-v4/questionBank/cm2/maths/division.bank.ts`, `operations-decimales.bank.ts` (poursuivre après
la virgule : 7 ÷ 4 = 1,75 ; décimal ÷ entier) et `calcul-mental-decimal.bank.ts` (÷ 4, ÷ 8 par moitiés ; moitié d'un impair ; moitié d'un décimal).
Niveau CM2 : les deux sens (partage, groupement) ; une multiplication donne deux divisions ; posée par un chiffre avec un 0 au quotient ; le reste
qui devient des dixièmes puis des centièmes ; la virgule du dividende qui passe au quotient ; reste < diviseur et « un groupe de plus ».
Voisins : le CE2 Ti Margo fait le sens, le lien, le reste, les problèmes (soigneur, savonnier, aviculteur, cueilleuse, batelier ; handball, pétales,
noisettes, canoës, télésiège) ; le CM1 (lot 5, `margo-mu-cm1`) n'est pas encore écrit le 16/12 : il devra éviter les métiers et les histoires ci-dessous.

Règles suivies (les mêmes qu'aux lots 1 à 3) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, métier MANUEL, la question vient de son travail : emballeuse, porcher,
  fermier, retoucheuse, matelot, trieuse, garagiste, concierge, crémière, chauffeur de taxi, foreuse (6 femmes, 5 hommes). Le 16/12, Frédéric a
  trouvé trop rares riziculteur, écailler, vulcanisateur, safranière, fontainier : remplacés par des métiers courants. Contrôlé le 16/12 par
  grep -i sur le TEXTE ENTIER des `manim/SCRIPTS-ti-margo-*.md` : emballeu, porcher, retoucheu, matelot, trieuse, concierge, crémière,
  taxi, foreuse → 0 occurrence chacun ; fermier (CP et problèmes) et garagiste y sont seulement cités. Aucun lieu nommé dans les paysages.
- Shorts : sport (escalade, golf, biathlon, bobsleigh, curling) ou nature (castors, pandas, marmottes, pélicans, poulpe, loutre de mer) ; grep → 0
  occurrence chacun. Aucune touche réunionnaise dans ce lot (letchis déjà 14 fois dans les scripts ; le lot 2 en a une : la série reste vers 4 %).
- À l'écran : « ÷ » (voix « divisé par ») ; la potence de la division posée, chiffre par chiffre, restes en petit et en rouge, le 0 du quotient en
  rouge (32) ; la virgule qui passe au quotient en rouge (33, 34) ; les objets partagés un à un ou rangés par groupes (30) ; la famille
  « 7 × 8 = 56 → 56 ÷ 7 = 8 et 56 ÷ 8 = 7 » (31) ; le groupe en plus dessiné en pointillés (35) ; les flèches des moitiés successives (38) ;
  « 37 = 36 + 1 » coupé en deux morceaux (39, 40).
- Pièges (indices du coach) : soustraire, ajouter ou multiplier au lieu de diviser ; le 0 oublié au quotient ; les restes oubliés ; le reste écrit
  derrière la virgule (« 4,1 » pour 9 ÷ 2) ; s'arrêter au reste ; la virgule oubliée ou mal placée ; donner le reste au lieu du quotient ; oublier
  le groupe de plus ; une étape oubliée ; une seule moitié au lieu de deux ou trois ; le 0,5 oublié ; l'unité qui reste oubliée.
- Compte à rebours de 8 s, barre visible. 33 questions : 11 A, 11 B, 11 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; jamais deux choix de même texte (`verifier-voix.py`, et à la main pour les choix décimaux).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit. « ÷ » à l'écran,
  « divisé par » à la voix ; « × » à l'écran, « fois » à la voix ; les décimaux dits « deux virgule vingt-cinq ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons du CE2 et du CM1 : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; espaces des milliers INSÉCABLES dans les films (« 1 248 »).

État : écrit le 16/12/2026, « go » de Frédéric le 16/12, après le remplacement de cinq métiers trop rares.

Séries prévues : `margo-dv-cm2` (shorts) et `margo-dv-cm2-paysage`. YouTube : une paire par jour, du 07/01/2029 au 17/01/2029 (RÉSERVÉ le 16/12
dans `dates-youtube-reservees.md`). Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 30 à 40.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 30 | `division_sens` | division-sens | Les biscuits de l'emballeuse | Les castors | C, A · B | 07/01/2029 |
| 31 | `division_lien_multiplication` | division-multiplication | Les porcelets du porcher | L'escalade | A, B · C | 08/01/2029 |
| 32 | `division_posee` | division-posee | Les sacs du fermier | Le golf | B, C · A | 09/01/2029 |
| 33 | `division_decimale_posee` | division-apres-virgule | Le tissu de la retoucheuse | Les pandas | C, B · A | 10/01/2029 |
| 34 | `division_decimale_dividende` | diviser-decimal | Les poissons du matelot | Le biathlon | A, C · B | 11/01/2029 |
| 35 | `division_reste` | division-reste | Les bouteilles de la trieuse | Le bobsleigh | B, A · C | 12/01/2029 |
| 36 | `division_probleme` | probleme-division | Les pneus du garagiste | Les marmottes | C, A · B | 13/01/2029 |
| 37 | `division_defi` | division-defi | Le courrier de la concierge | Les pélicans | A, B · C | 14/01/2029 |
| 38 | `calcul_diviser_4_8` | diviser-4-8 | Le beurre de la crémière | Le poulpe | B, C · A | 15/01/2029 |
| 39 | `calcul_moitie_impair` | moitie-impair | Les trajets du chauffeur de taxi | Le curling | C, B · A | 16/01/2029 |
| 40 | `calcul_moitie_decimal` | moitie-decimal | Le puits de la foreuse | La loutre de mer | A, C · B | 17/01/2029 |

---

## 30 — `division_sens` — « Comprendre le sens de la division »

### Paysage (≈ 1 min 30) — « Les biscuits de l'emballeuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une biscuiterie ; Julie, charlotte et gants, range dans des boîtes les biscuits qui sortent du tapis roulant. | Salut ! Julie est emballeuse : à la sortie du tapis roulant, elle range les biscuits dans des boîtes, bien serrés. |
| 01-groupes | « 96 biscuits » ; des boîtes de 8 se remplissent l'une après l'autre ; « 96 ÷ 8 = 12 boîtes ». | Elle a quatre-vingt-seize biscuits, et chaque boîte en contient huit. Combien de boîtes ? Je cherche combien de fois huit dans quatre-vingt-seize : quatre-vingt-seize divisé par huit, douze boîtes. |
| 02-partage | « 96 biscuits » ; 4 cartons, les biscuits distribués un à un ; « 96 ÷ 4 = 24 par carton ». | Autre façon : elle partage quatre-vingt-seize biscuits entre quatre cartons, autant dans chacun. Quatre-vingt-seize divisé par quatre, vingt-quatre biscuits par carton. |
| 03-deux-sens | « combien de groupes ? → ÷ » ; « combien dans chaque part ? → ÷ ». | Combien de groupes, ou combien dans chaque part : dans les deux cas, je divise. |
| 04-question | « 72 biscuits » ; boîtes de 6. Choix A « 66 », B « 78 », C « 12 ». | Question ! Julie range soixante-douze biscuits dans des boîtes de six. Combien de boîtes ? A : soixante-six. B : soixante-dix-huit. C : douze. Mets pause, et choisis ! |
| 04b-reponse | « 72 ÷ 6 = 12 » ; « 6 × 12 = 72 » ; sous A : « 72 − 6 » ; sous B : « 72 + 6 » ; le choix C s'éclaire. | Réponse C ! Combien de fois six dans soixante-douze ? Douze, car six fois douze font soixante-douze. A enlève six, et B ajoute six ! |
| 05-question | « 84 biscuits » ; 7 sachets. Choix A « 12 », B « 588 », C « 77 ». | Question ! Julie partage quatre-vingt-quatre biscuits entre sept sachets, autant dans chacun. Combien par sachet ? A : douze. B : cinq cent quatre-vingt-huit. C : soixante-dix-sept. Mets pause, et choisis ! |
| 05b-reponse | « 84 ÷ 7 = 12 » ; « 7 × 12 = 84 » ; sous B : « 84 × 7 » ; sous C : « 84 − 7 » ; le choix A s'éclaire. | Réponse A ! Quatre-vingt-quatre divisé par sept, douze biscuits par sachet : sept fois douze font quatre-vingt-quatre. B multiplie, et C soustrait ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « partager en parts égales → ÷ » ; « faire des groupes égaux → ÷ » ; « 96 ÷ 8 = 12 ». | Diviser, c'est partager en parts égales, ou faire des groupes égaux. Quatre-vingt-seize divisé par huit, douze. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les castors »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une rivière ; 4 castors près de leur hutte ; un tas de branches ; « 24 branches ». | Salut ! Quatre castors construisent leur barrage. Ils ont vingt-quatre branches à se partager. |
| 01-question | « 24 ÷ 4 = ? ». Choix A « 20 », B « 6 », C « 28 ». | Question ! Chaque castor porte le même nombre de branches. Combien chacun ? A : vingt. B : six. C : vingt-huit. Mets pause, et choisis ! |
| 01b-reponse | « 24 ÷ 4 = 6 » ; « 4 × 6 = 24 » ; sous A : « 24 − 4 » ; sous C : « 24 + 4 » ; le choix B s'éclaire. | Réponse B ! Vingt-quatre divisé par quatre, six branches chacun, car quatre fois six font vingt-quatre. A soustrait, et C ajoute ! |
| 02-commentaire | « 36 branches ÷ 4 = ? ». | À toi : et avec trente-six branches ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 31 — `division_lien_multiplication` — « Associer multiplication et division »

### Paysage (≈ 1 min 30) — « Les porcelets du porcher »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une ferme ; Romain, bottes et salopette, remplit les auges ; des porcelets roses courent dans la paille. | Salut ! Romain est porcher : il élève des cochons, les nourrit et nettoie leurs enclos. Aujourd'hui, il répartit ses porcelets. |
| 01-multiplier | 7 enclos de 8 porcelets ; « 7 × 8 = 56 ». | Sept enclos, huit porcelets dans chacun : sept fois huit, cinquante-six porcelets. |
| 02-famille | « 7 × 8 = 56 » ; puis « 56 ÷ 7 = 8 » et « 56 ÷ 8 = 7 ». | Une multiplication donne deux divisions. Cinquante-six divisé par sept, huit. Cinquante-six divisé par huit, sept. |
| 03-verifier | « 63 ÷ 9 = 7 ? » ; « 9 × 7 = 63 ✔ ». | Pour vérifier une division, je multiplie. Soixante-trois divisé par neuf, sept ? Neuf fois sept, soixante-trois : c'est juste ! |
| 04-question | « 6 × 9 = 54 » ; « 54 ÷ 6 = ? ». Choix A « 9 », B « 48 », C « 8 ». | Question ! Romain sait que six fois neuf font cinquante-quatre. Combien font cinquante-quatre divisé par six ? A : neuf. B : quarante-huit. C : huit. Mets pause, et choisis ! |
| 04b-reponse | « 6 × 9 = 54, donc 54 ÷ 6 = 9 » ; sous B : « 54 − 6 » ; sous C : « 6 × 8 = 48 » ; le choix A s'éclaire. | Réponse A ! Six fois neuf font cinquante-quatre, donc cinquante-quatre divisé par six, neuf. B soustrait, et C, six fois huit, ne ferait que quarante-huit ! |
| 05-question | « 72 porcelets, 8 par enclos » ; « quelle multiplication le prouve ? ». Choix A « 8 × 8 = 64 », B « 8 × 9 = 72 », C « 72 × 8 = 576 ». | Question ! Romain met soixante-douze porcelets, huit par enclos. Quelle multiplication donne le nombre d'enclos ? A : huit fois huit, soixante-quatre. B : huit fois neuf, soixante-douze. C : soixante-douze fois huit, cinq cent soixante-seize. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 9 = 72, donc 72 ÷ 8 = 9 enclos » ; sous A : « 64, pas 72 » ; sous C : « le total multiplié » ; le choix B s'éclaire. | Réponse B ! Huit fois neuf, soixante-douze : soixante-douze divisé par huit, neuf enclos. A ne fait que soixante-quatre, et C multiplie le total au lieu de le diviser ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 7 × 8 = 56 → 56 ÷ 7 = 8 et 56 ÷ 8 = 7 » ; « je vérifie une division par une multiplication ». | Sept fois huit, cinquante-six, donne deux divisions : cinquante-six divisé par sept, huit, et cinquante-six divisé par huit, sept. Et je vérifie une division par une multiplication. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « L'escalade »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un mur d'escalade ; Ti Margo, baudrier et chaussons, accroché aux prises colorées ; « 42 prises, 6 couleurs ». | Salut ! Mon mur d'escalade a quarante-deux prises, de six couleurs, autant de chaque couleur. |
| 01-question | « 6 × ? = 42 ». Choix A « 8 », B « 36 », C « 7 ». | Question ! Combien de prises de chaque couleur ? A : huit. B : trente-six. C : sept. Mets pause, et choisis ! |
| 01b-reponse | « 6 × 7 = 42, donc 42 ÷ 6 = 7 » ; sous A : « 6 × 8 = 48 » ; sous B : « 42 − 6 » ; le choix C s'éclaire. | Réponse C ! Six fois sept font quarante-deux : sept prises de chaque couleur. A, six fois huit, ferait quarante-huit, et B soustrait ! |
| 02-commentaire | « 48 prises, 6 couleurs ? ». | À toi : et avec quarante-huit prises ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 32 — `division_posee` — « Poser une division simple »

### Paysage (≈ 1 min 30) — « Les sacs du fermier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ de blé doré ; Tom, chapeau de paille, salopette et bottes ; puis une grange avec un gros tas de blé et des sacs. | Salut ! Tom est fermier : il sème le blé, le récolte en été, puis il le met en sacs. |
| 01-poser | « 1 248 kg de blé » ; « 4 sacs » ; « 1 248 ÷ 4 » posé en potence. | Il a mille deux cent quarante-huit kilos de blé à partager en quatre gros sacs. Je pose mille deux cent quarante-huit divisé par quatre. |
| 02-etapes | Dans la potence : « 12 centaines ÷ 4 = 3 » ; « 4 dizaines ÷ 4 = 1 » ; « 8 unités ÷ 4 = 2 » ; « 312 ». | Douze centaines divisé par quatre, trois. Quatre dizaines divisé par quatre, un. Huit unités divisé par quatre, deux. Trois cent douze kilos par sac. |
| 03-verifier | « 312 × 4 = 1 248 ✔ ». | Je vérifie : trois cent douze fois quatre, mille deux cent quarante-huit. C'est juste ! |
| 04-question | « 624 kg, 6 sacs » ; « 624 ÷ 6 = ? ». Choix A « 618 », B « 104 », C « 3 744 ». | Question ! Tom partage six cent vingt-quatre kilos en six sacs. Combien par sac ? A : six cent dix-huit. B : cent quatre. C : trois mille sept cent quarante-quatre. Mets pause, et choisis ! |
| 04b-reponse | La potence : « 6 centaines ÷ 6 = 1 » ; « 2 dizaines : moins que 6 → 0 » (0 rouge) ; « 24 unités ÷ 6 = 4 » ; « 104 » ; sous A : « 624 − 6 » ; sous C : « 624 × 6 » ; le choix B s'éclaire. | Réponse B ! Six centaines divisé par six, un. Deux dizaines, c'est moins que six : j'écris zéro. Vingt-quatre unités divisé par six, quatre. Cent quatre kilos ! A soustrait, et C multiplie ! |
| 05-question | « 852 kg ; petits sacs de 3 kg » ; « 852 ÷ 3 = ? ». Choix A « 210 », B « 2 556 », C « 284 ». | Question ! Tom remplit des petits sacs de trois kilos avec huit cent cinquante-deux kilos de blé. Combien de petits sacs ? A : deux cent dix. B : deux mille cinq cent cinquante-six. C : deux cent quatre-vingt-quatre. Mets pause, et choisis ! |
| 05b-reponse | La potence : « 8 ÷ 3 = 2, reste 2 » ; « 25 ÷ 3 = 8, reste 1 » ; « 12 ÷ 3 = 4 » ; restes en rouge ; « 284 » ; sous A : « restes oubliés » ; sous B : « 852 × 3 » ; le choix C s'éclaire. | Réponse C ! Huit centaines divisé par trois, deux, il reste deux. Je les descends avec le cinq : vingt-cinq divisé par trois, huit, il reste un. Douze divisé par trois, quatre. Deux cent quatre-vingt-quatre sacs ! A oublie les restes, et B multiplie ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. centaines, puis dizaines, puis unités » ; « 2. un reste passe au rang suivant » ; « 3. un rang trop petit : j'écris 0 » ; « 312 × 4 = 1 248 ». | Pour poser une division, je partage les centaines, puis les dizaines, puis les unités. Un reste passe au rang suivant. Si un rang est trop petit, j'écris zéro. Et je vérifie par une multiplication : trois cent douze fois quatre, mille deux cent quarante-huit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le golf »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un practice de golf ; Ti Margo, casquette et club, devant un énorme tas de balles blanches ; « 618 balles ». | Salut ! Au practice de golf, j'ai ramassé six cent dix-huit balles ! |
| 01-question | « 3 seaux » ; « 618 ÷ 3 = ? ». Choix A « 206 », B « 26 », C « 615 ». | Question ! Je les range dans trois seaux, autant dans chacun. Combien par seau ? A : deux cent six. B : vingt-six. C : six cent quinze. Mets pause, et choisis ! |
| 01b-reponse | La potence : « 6 ÷ 3 = 2 » ; « 1 dizaine : moins que 3 → 0 » (0 rouge) ; « 18 ÷ 3 = 6 » ; « 206 » ; sous B : « le 0 oublié » ; sous C : « 618 − 3 » ; le choix A s'éclaire. | Réponse A ! Six centaines divisé par trois, deux. Une dizaine, c'est moins que trois : zéro. Dix-huit divisé par trois, six. Deux cent six balles ! B oublie le zéro, et C soustrait. |
| 02-commentaire | « 618 ÷ 6 = ? ». | À toi : et dans six seaux ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 33 — `division_decimale_posee` — « Poursuivre une division après la virgule »

### Paysage (≈ 1 min 30) — « Le tissu de la retoucheuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de couture ; Nadia, mètre ruban autour du cou, coupe du tissu sur une grande table ; une machine à coudre. | Salut ! Nadia est retoucheuse : elle raccourcit les pantalons, change les fermetures, coupe et coud le tissu. |
| 01-reste | « 7 m de tissu » ; « 4 rideaux » ; la potence « 7 ÷ 4 = 1, reste 3 ». | Elle a sept mètres de tissu pour quatre rideaux égaux. Sept divisé par quatre : un mètre chacun, et il reste trois mètres. |
| 02-dixiemes | « reste 3 unités = 30 dixièmes » ; la virgule rouge au quotient : « 1, » ; « 30 ÷ 4 = 7, reste 2 » ; « 1,7 ». | Je ne m'arrête pas ! Je place la virgule au quotient. Trois unités, c'est trente dixièmes : trente divisé par quatre, sept, il reste deux dixièmes. |
| 03-centiemes | « 2 dixièmes = 20 centièmes » ; « 20 ÷ 4 = 5, reste 0 » ; « 7 ÷ 4 = 1,75 m ». | Deux dixièmes, c'est vingt centièmes : vingt divisé par quatre, cinq. Reste zéro : c'est fini. Un virgule soixante-quinze mètre par rideau. |
| 04-question | « 9 m » ; « 2 morceaux égaux » ; « 9 ÷ 2 = ? ». Choix A « 4,1 », B « 4 », C « 4,5 ». | Question ! Nadia coupe neuf mètres de tissu en deux morceaux égaux. Combien mesure chaque morceau ? A : quatre virgule un. B : quatre. C : quatre virgule cinq. Mets pause, et choisis ! |
| 04b-reponse | « 9 ÷ 2 = 4, reste 1 » ; « 1 unité = 10 dixièmes ; 10 ÷ 2 = 5 » ; « 4,5 » ; sous A : « le reste écrit après la virgule » ; sous B : « arrêté au reste » ; le choix C s'éclaire. | Réponse C ! Neuf divisé par deux, quatre, il reste un. Une unité, c'est dix dixièmes : dix divisé par deux, cinq. Quatre virgule cinq mètres ! A écrit le reste après la virgule, et B s'arrête trop tôt ! |
| 05-question | « 13 m de ruban » ; « 5 robes » ; « 13 ÷ 5 = ? ». Choix A « 2,3 », B « 2,6 », C « 2 ». | Question ! Treize mètres de ruban pour cinq robes, autant pour chacune. Combien de mètres par robe ? A : deux virgule trois. B : deux virgule six. C : deux. Mets pause, et choisis ! |
| 05b-reponse | « 13 ÷ 5 = 2, reste 3 » ; « 30 dixièmes ÷ 5 = 6 » ; « 2,6 » ; sous A : « le reste écrit après la virgule » ; sous C : « arrêté au reste » ; le choix B s'éclaire. | Réponse B ! Treize divisé par cinq, deux, il reste trois. Trois unités, trente dixièmes : trente divisé par cinq, six. Deux virgule six mètres ! A écrit le reste après la virgule, et C s'arrête au reste ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. unités finies : virgule au quotient » ; « 2. le reste devient des dixièmes, puis des centièmes » ; « 7 ÷ 4 = 1,75 ». | Quand les unités sont finies, je place la virgule au quotient, et le reste devient des dixièmes, puis des centièmes, jusqu'à un reste zéro. Sept divisé par quatre, un virgule soixante-quinze. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pandas »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une forêt de bambous ; 4 pandas assis mâchent des tiges ; Ti Margo apporte une botte ; « 9 kg de bambou ». | Salut ! J'apporte neuf kilos de bambou à quatre pandas affamés. |
| 01-question | « 9 ÷ 4 = ? ». Choix A « 2,25 », B « 2 », C « 2,1 ». | Question ! Chacun a la même part. Combien de kilos par panda ? A : deux virgule vingt-cinq. B : deux. C : deux virgule un. Mets pause, et choisis ! |
| 01b-reponse | « 9 ÷ 4 = 2, reste 1 » ; « 10 dixièmes ÷ 4 = 2, reste 2 » ; « 20 centièmes ÷ 4 = 5 » ; « 2,25 » ; sous B : « arrêté au reste » ; sous C : « le reste écrit après la virgule » ; le choix A s'éclaire. | Réponse A ! Neuf divisé par quatre, deux, il reste un. Dix dixièmes divisé par quatre, deux, il reste deux. Vingt centièmes divisé par quatre, cinq. Deux virgule vingt-cinq kilos ! B s'arrête trop tôt, et C écrit le reste après la virgule. |
| 02-commentaire | « 9 kg ÷ 2 pandas = ? ». | À toi : et pour deux pandas seulement ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 34 — `division_decimale_dividende` — « Diviser un nombre décimal par un entier »

### Paysage (≈ 1 min 30) — « Les poissons du matelot »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le pont d'un bateau de pêche ; Yanis, ciré jaune et bottes, remonte le filet ; des caisses bleues empilées et une balance. | Salut ! Yanis est matelot : il travaille sur un bateau de pêche. Il remonte les filets, trie les poissons et les range dans des caisses. |
| 01-poser | « 12,6 kg de poissons » ; « 3 caisses » ; « 12,6 ÷ 3 » posé en potence. | Il a douze virgule six kilos de poissons à partager en trois caisses, autant dans chacune. |
| 02-calcul | « 12 ÷ 3 = 4 » ; la virgule rouge au quotient : « 4, » ; « 6 dixièmes ÷ 3 = 2 dixièmes » ; « 4,2 kg ». | Douze unités divisé par trois, quatre. J'arrive à la virgule : je la place au quotient. Six dixièmes divisé par trois, deux dixièmes. Quatre virgule deux kilos. |
| 03-verifier | « 4,2 × 3 = 12,6 ✔ ». | Je vérifie : quatre virgule deux fois trois, douze virgule six ! |
| 04-question | « 8,4 kg de sardines » ; « 4 caisses » ; « 8,4 ÷ 4 = ? ». Choix A « 2,1 », B « 21 », C « 2,4 ». | Question ! Huit virgule quatre kilos de sardines, en quatre caisses, autant dans chacune. Combien par caisse ? A : deux virgule un. B : vingt et un. C : deux virgule quatre. Mets pause, et choisis ! |
| 04b-reponse | « 8 ÷ 4 = 2 » ; « 4 dixièmes ÷ 4 = 1 dixième » ; « 2,1 » ; sous B : « virgule oubliée » ; sous C : « dixièmes pas divisés » ; le choix A s'éclaire. | Réponse A ! Huit divisé par quatre, deux ; virgule ; quatre dixièmes divisé par quatre, un dixième. Deux virgule un kilos ! B oublie la virgule, et C ne divise pas les dixièmes ! |
| 05-question | « 7,5 kg de crevettes » ; « 3 seaux » ; « 7,5 ÷ 3 = ? ». Choix A « 25 », B « 0,25 », C « 2,5 ». | Question ! Yanis partage sept virgule cinq kilos de crevettes dans trois seaux, autant dans chacun. Combien par seau ? A : vingt-cinq. B : zéro virgule vingt-cinq. C : deux virgule cinq. Mets pause, et choisis ! |
| 05b-reponse | « 7 ÷ 3 = 2, reste 1 » ; « 1 unité + 5 dixièmes = 15 dixièmes ; 15 ÷ 3 = 5 » ; « 2,5 » ; sous A : « virgule oubliée » ; sous B : « virgule trop tôt » ; le choix C s'éclaire. | Réponse C ! Sept divisé par trois, deux, il reste un. Virgule. Le reste un et les cinq dixièmes font quinze dixièmes : quinze divisé par trois, cinq. Deux virgule cinq kilos ! A oublie la virgule, et B la place trop tôt ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « je divise comme d'habitude » ; « à la virgule du dividende → virgule au quotient » ; « 12,6 ÷ 3 = 4,2 ». | Pour diviser un décimal par un entier, je divise comme d'habitude. Quand j'arrive à la virgule du dividende, je place la virgule au quotient. Douze virgule six divisé par trois, quatre virgule deux. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le biathlon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de neige ; Ti Margo à skis de fond, carabine dans le dos ; « 12,5 km en 5 tours ». | Salut ! Au biathlon, on fait du ski et du tir. Ma course : douze virgule cinq kilomètres, en cinq tours égaux. |
| 01-question | « 12,5 ÷ 5 = ? ». Choix A « 25 », B « 2,5 », C « 7,5 ». | Question ! Combien de kilomètres mesure un tour ? A : vingt-cinq. B : deux virgule cinq. C : sept virgule cinq. Mets pause, et choisis ! |
| 01b-reponse | « 12 ÷ 5 = 2, reste 2 » ; « 25 dixièmes ÷ 5 = 5 » ; « 2,5 » ; sous A : « virgule oubliée » ; sous C : « 12,5 − 5 » ; le choix B s'éclaire. | Réponse B ! Douze divisé par cinq, deux, il reste deux. Virgule. Vingt-cinq dixièmes divisé par cinq, cinq. Deux virgule cinq kilomètres ! A oublie la virgule, et C soustrait. |
| 02-commentaire | « 12,5 km en 2 tours ? ». | À toi : et si la course se faisait en deux tours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 35 — `division_reste` — « Interpréter le reste d'une division »

### Paysage (≈ 1 min 30) — « Les bouteilles de la trieuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un centre de tri ; Chloé, gilet fluo et gants, trie bouteilles, cartons et canettes sur un tapis qui avance. | Salut ! Chloé est trieuse : au centre de tri, elle sépare le plastique, le carton et le métal pour qu'on les recycle. |
| 01-division | « 50 bouteilles » ; des caisses de 6 ; « 50 ÷ 6 = 8, reste 2 » ; « 6 × 8 + 2 = 50 ». | Elle range cinquante bouteilles en verre dans des caisses de six. Cinquante divisé par six : huit caisses pleines, et il reste deux bouteilles. Six fois huit, plus deux, cinquante. |
| 02-question-du-reste | Deux bulles : « caisses PLEINES ? → 8 » ; « pour TOUT ranger ? → 9 » ; la 9e caisse en pointillés. | Le reste change la réponse ! Combien de caisses pleines ? Huit. Combien de caisses pour tout ranger ? Neuf : les deux dernières bouteilles ont besoin d'une caisse. |
| 03-reste-petit | « reste < diviseur : 2 < 6 ». | Et le reste est toujours plus petit que le diviseur : deux, c'est plus petit que six. |
| 04-question | « 38 canettes » ; sacs de 5 ; « pour TOUT ranger ? ». Choix A « 7 », B « 8 », C « 3 ». | Question ! Chloé range trente-huit canettes dans des sacs de cinq. Combien de sacs faut-il pour tout ranger ? A : sept. B : huit. C : trois. Mets pause, et choisis ! |
| 04b-reponse | « 38 ÷ 5 = 7, reste 3 » ; « 7 sacs pleins + 1 sac pour les 3 = 8 » ; sous A : « 3 canettes oubliées » ; sous C : « c'est le reste » ; le choix B s'éclaire. | Réponse B ! Trente-huit divisé par cinq, sept, il reste trois. Sept sacs pleins, et un sac de plus pour les trois dernières : huit. A oublie les trois canettes, et C donne le reste ! |
| 05-question | « 45 cartons pliés » ; piles de 8 ; « piles COMPLÈTES ? ». Choix A « 5 », B « 360 », C « 6 ». | Question ! Chloé empile quarante-cinq cartons pliés, par piles de huit. Combien de piles complètes ? A : cinq. B : trois cent soixante. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 45 ÷ 8 = 5, reste 5 » ; « 8 × 5 + 5 = 45 » ; sous B : « 45 × 8 » ; sous C : « la 6e n'est pas complète » ; le choix A s'éclaire. | Réponse A ! Quarante-cinq divisé par huit, cinq, il reste cinq. Cinq piles complètes : la sixième n'aurait que cinq cartons. B multiplie, et C compte une pile pas finie ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 50 = 6 × 8 + 2 » ; « reste < diviseur » ; « pour TOUT ranger : souvent un groupe de plus ». | Cinquante, c'est six fois huit plus deux. Le reste est toujours plus petit que le diviseur. Et je lis bien la question : pour tout ranger, il faut souvent un groupe de plus. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le bobsleigh »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de glace ; des bobs à 4 places ; Ti Margo, casque, avec un groupe d'athlètes ; « 27 athlètes ». | Salut ! Au bobsleigh, on descend à quatre dans un bob. Aujourd'hui, nous sommes vingt-sept athlètes ! |
| 01-question | « 4 par bob » ; « tout le monde en même temps ». Choix A « 6 », B « 3 », C « 7 ». | Question ! Combien de bobs faut-il pour que tout le monde descende en même temps ? A : six. B : trois. C : sept. Mets pause, et choisis ! |
| 01b-reponse | « 27 ÷ 4 = 6, reste 3 » ; « 6 bobs pleins + 1 bob pour les 3 = 7 » ; sous A : « 3 athlètes en haut ! » ; sous B : « c'est le reste » ; le choix C s'éclaire. | Réponse C ! Vingt-sept divisé par quatre, six, il reste trois. Six bobs pleins, et un de plus pour les trois derniers : sept ! A laisse trois athlètes en haut, et B donne le reste. |
| 02-commentaire | « 30 athlètes ? ». | À toi : et pour trente athlètes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 36 — `division_probleme` — « Utiliser la division dans un problème »

### Paysage (≈ 1 min 30) — « Les pneus du garagiste »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un garage ; une voiture sur le pont ; Malik, combinaison bleue, démonte un pneu sur une machine ; des piles de pneus neufs. | Salut ! Malik est garagiste : il répare les voitures et les camions, et il change leurs pneus. |
| 01-groupes | « 148 pneus » ; « 4 par voiture » ; « 148 ÷ 4 = 37 voitures ». | Il a reçu cent quarante-huit pneus neufs. Une voiture en prend quatre. Combien de voitures ? Je fais des groupes de quatre : cent quarante-huit divisé par quatre, trente-sept voitures. |
| 02-mots | Les mots « partager », « répartir », « combien de groupes » en couleur. | Les mots « partager », « répartir », « combien de groupes » annoncent souvent une division. |
| 03-sens | « 148 + 4 ✘ » ; « 148 × 4 ✘ » ; « 148 ÷ 4 ✔ ». | Ajouter ou multiplier donnerait plus de voitures que de pneus : ça n'a pas de sens. |
| 04-question | « 960 € pour 8 pneus identiques » ; « 1 pneu : ? ». Choix A « 952 », B « 7 680 », C « 120 ». | Question ! Malik a payé neuf cent soixante euros pour huit pneus identiques. Combien coûte un pneu ? A : neuf cent cinquante-deux. B : sept mille six cent quatre-vingts. C : cent vingt. Mets pause, et choisis ! |
| 04b-reponse | « 960 ÷ 8 = 120 » ; « 8 × 120 = 960 ✔ » ; sous A : « 960 − 8 » ; sous B : « 960 × 8 » ; le choix C s'éclaire. | Réponse C ! Le prix total partagé entre huit pneus : neuf cent soixante divisé par huit, cent vingt euros. Huit fois cent vingt, neuf cent soixante. A soustrait, et B multiplie ! |
| 05-question | « 1 camion : 6 pneus » ; « 90 pneus ». Choix A « 15 », B « 540 », C « 84 ». | Question ! Un camion a six pneus. Avec quatre-vingt-dix pneus, combien de camions Malik peut-il équiper ? A : quinze. B : cinq cent quarante. C : quatre-vingt-quatre. Mets pause, et choisis ! |
| 05b-reponse | « 90 ÷ 6 = 15 » ; « 6 × 15 = 90 ✔ » ; sous B : « 90 × 6 » ; sous C : « 90 − 6 » ; le choix A s'éclaire. | Réponse A ! Des groupes de six : quatre-vingt-dix divisé par six, quinze camions. Six fois quinze, quatre-vingt-dix. B multiplie, et C soustrait ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « partager, répartir, combien de groupes → ÷ » ; « je vérifie : 37 × 4 = 148 ». | Partager, répartir, faire des groupes : je divise. Et je vérifie par une multiplication : trente-sept fois quatre, cent quarante-huit. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les marmottes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie de montagne ; des marmottes debout près de leur terrier ; Ti Margo, sac à dos ; « 180 jours de sommeil ». | Salut ! Les marmottes dorment tout l'hiver : environ cent quatre-vingts jours ! |
| 01-question | « 1 mois ≈ 30 jours » ; « 180 jours = ? mois ». Choix A « 150 », B « 6 », C « 5 400 ». | Question ! Un mois, c'est à peu près trente jours. Combien de mois dorment-elles ? A : cent cinquante. B : six. C : cinq mille quatre cents. Mets pause, et choisis ! |
| 01b-reponse | « 180 ÷ 30 = 6 » ; « 30 × 6 = 180 » ; sous A : « 180 − 30 » ; sous C : « 180 × 30 » ; le choix B s'éclaire. | Réponse B ! Combien de fois trente dans cent quatre-vingts ? Six : trente fois six, cent quatre-vingts. Six mois de sommeil ! A soustrait, et C multiplie. |
| 02-commentaire | « 90 jours = ? mois ». | À toi : un ours dort parfois quatre-vingt-dix jours. Combien de mois ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 37 — `division_defi` — « Résoudre un défi de division »

### Paysage (≈ 1 min 30) — « Le courrier de la concierge »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Le hall d'un grand immeuble ; Lucie, blouse et trousseau de clés, un balai contre le mur, glisse des lettres dans les boîtes. | Salut ! Lucie est concierge : elle nettoie l'immeuble, change les ampoules et distribue le courrier. Aujourd'hui, un défi en deux étapes ! |
| 01-etape1 | « matin : 96 lettres » ; « après-midi : 84 lettres » ; « 96 + 84 = 180 lettres ». | Le matin, elle reçoit quatre-vingt-seize lettres ; l'après-midi, quatre-vingt-quatre. En tout : cent quatre-vingts lettres. |
| 02-etape2 | « paquets de 12 lettres » ; « 180 ÷ 12 = 15 paquets ». | Elle les range en paquets de douze. Cent quatre-vingts divisé par douze : quinze paquets. |
| 03-verifier | « 12 × 15 = 180 ✔ ». | Je vérifie : douze fois quinze, cent quatre-vingts ! |
| 04-question | « 120 boîtes aux lettres » ; « 3 journaux par boîte » ; « paquets de 40 journaux ». Choix A « 9 », B « 3 », C « 360 ». | Question ! Lucie glisse trois journaux dans chacune des cent vingt boîtes aux lettres. Les journaux arrivent par paquets de quarante. Combien de paquets lui faut-il ? A : neuf. B : trois. C : trois cent soixante. Mets pause, et choisis ! |
| 04b-reponse | « 120 × 3 = 360 journaux » ; « 360 ÷ 40 = 9 paquets » ; sous B : « 120 ÷ 40 : étape 1 oubliée » ; sous C : « étape 2 oubliée » ; le choix A s'éclaire. | Réponse A ! D'abord les journaux : cent vingt fois trois, trois cent soixante. Puis les paquets : trois cent soixante divisé par quarante, neuf. B oublie la première étape, et C oublie la deuxième ! |
| 05-question | « 9 ampoules à 15 € » ; « 3 immeubles, la même part ». Choix A « 135 », B « 45 », C « 405 ». | Question ! Lucie achète neuf grosses ampoules à quinze euros l'une. Trois immeubles partagent la dépense, la même part chacun. Combien paie un immeuble ? A : cent trente-cinq. B : quarante-cinq. C : quatre cent cinq. Mets pause, et choisis ! |
| 05b-reponse | « 9 × 15 = 135 € » ; « 135 ÷ 3 = 45 € » ; sous A : « étape 2 oubliée » ; sous C : « 135 × 3 » ; le choix B s'éclaire. | Réponse B ! Neuf fois quinze, cent trente-cinq euros. Partagés en trois : cent trente-cinq divisé par trois, quarante-cinq euros. A s'arrête à la première étape, et C multiplie au lieu de diviser ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je découpe le défi en étapes » ; « 2. je choisis l'opération à chaque étape » ; « 3. je vérifie par une multiplication ». | Pour un défi, je découpe en étapes, et je choisis l'opération à chaque étape. À la fin, je vérifie par une multiplication. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pélicans »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une lagune ; 5 pélicans plongent ; un tas de poissons ; « 135 poissons ». | Salut ! Cinq pélicans ont pêché cent trente-cinq poissons, autant chacun. |
| 01-question | « 1 repas = 9 poissons » ; « repas par pélican ? ». Choix A « 15 », B « 27 », C « 3 ». | Question ! Un pélican mange neuf poissons par repas. Combien de repas pour chaque pélican ? A : quinze. B : vingt-sept. C : trois. Mets pause, et choisis ! |
| 01b-reponse | « 135 ÷ 5 = 27 poissons chacun » ; « 27 ÷ 9 = 3 repas » ; sous A : « 135 ÷ 9 : les repas des 5 » ; sous B : « étape 2 oubliée » ; le choix C s'éclaire. | Réponse C ! Cent trente-cinq divisé par cinq, vingt-sept poissons chacun. Vingt-sept divisé par neuf, trois repas ! A compte les repas des cinq ensemble, et B s'arrête aux poissons. |
| 02-commentaire | « 5 pélicans × 6 repas de 9 poissons = ? ». | À toi : combien de poissons faut-il pour que chaque pélican fasse six repas ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 38 — `calcul_diviser_4_8` — « Diviser par 4 ou par 8 en prenant des moitiés »

### Paysage (≈ 1 min 30) — « Le beurre de la crémière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une crèmerie ; Agathe, tablier rayé, coupe une grosse motte de beurre avec un fil ; des fromages, des œufs et des pots de crème. | Salut ! Agathe est crémière : elle vend le lait, la crème, les œufs et le beurre, qu'elle coupe à la demande. |
| 01-div4 | « 92 œufs ÷ 4 » ; « 92 → 46 → 23 » ; « 92 ÷ 4 = 23 ». | Elle range quatre-vingt-douze œufs sur quatre plateaux égaux. Diviser par quatre, c'est prendre la moitié de la moitié : quarante-six, puis vingt-trois. Vingt-trois œufs par plateau. |
| 02-div8 | « 240 g de beurre ÷ 8 » ; « 240 → 120 → 60 → 30 » ; « 240 ÷ 8 = 30 ». | Diviser par huit : trois fois la moitié. Une plaque de deux cent quarante grammes en huit parts : cent vingt, soixante, trente. Trente grammes chacune. |
| 03-pourquoi | « 4 = 2 × 2 » ; « 8 = 2 × 2 × 2 » ; une barre coupée en 2, puis en 4, puis en 8. | Pourquoi ? Quatre, c'est deux fois deux ; huit, c'est deux fois deux fois deux. Chaque moitié se coupe encore en deux. |
| 04-question | « 136 pots de crème » ; « 4 étagères » ; « 136 ÷ 4 = ? ». Choix A « 68 », B « 34 », C « 132 ». | Question ! Agathe range cent trente-six pots de crème sur quatre étagères, autant sur chacune. Combien par étagère ? A : soixante-huit. B : trente-quatre. C : cent trente-deux. Mets pause, et choisis ! |
| 04b-reponse | « 136 → 68 → 34 » ; sous A : « une seule moitié » ; sous C : « 136 − 4 » ; le choix B s'éclaire. | Réponse B ! La moitié, soixante-huit ; la moitié de la moitié, trente-quatre. A ne prend qu'une moitié, et C soustrait ! |
| 05-question | « 400 g de beurre » ; « 8 parts » ; « 400 ÷ 8 = ? ». Choix A « 100 », B « 200 », C « 50 ». | Question ! Une motte de quatre cents grammes de beurre est coupée en huit parts égales. Combien de grammes par part ? A : cent. B : deux cents. C : cinquante. Mets pause, et choisis ! |
| 05b-reponse | « 400 → 200 → 100 → 50 » ; sous A : « deux moitiés : ÷ 4 » ; sous B : « une moitié : ÷ 2 » ; le choix C s'éclaire. | Réponse C ! Deux cents, cent, cinquante : trois moitiés, cinquante grammes. A s'arrête à deux moitiés, et B à une seule ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « ÷ 4 : la moitié de la moitié » ; « ÷ 8 : trois fois la moitié » ; « 240 → 120 → 60 → 30 ». | Diviser par quatre, c'est prendre la moitié de la moitié. Diviser par huit, c'est prendre trois fois la moitié : deux cent quarante, cent vingt, soixante, trente. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le poulpe »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un fond marin ; un poulpe orange déroule ses 8 bras couverts de ventouses ; Ti Margo, masque de plongée ; « 1 600 ventouses ». | Salut ! Un poulpe a huit bras, et à peu près mille six cents ventouses, autant sur chaque bras ! |
| 01-question | « 1 600 ÷ 8 = ? ». Choix A « 200 », B « 1 592 », C « 400 ». | Question ! Combien de ventouses sur un bras ? A : deux cents. B : mille cinq cent quatre-vingt-douze. C : quatre cents. Mets pause, et choisis ! |
| 01b-reponse | « 1 600 → 800 → 400 → 200 » ; sous B : « 1 600 − 8 » ; sous C : « deux moitiés : ÷ 4 » ; le choix A s'éclaire. | Réponse A ! Huit cents, quatre cents, deux cents : trois moitiés. Deux cents ventouses par bras ! B soustrait, et C s'arrête à deux moitiés. |
| 02-commentaire | « 2 000 ventouses ÷ 8 = ? ». | À toi : un poulpe géant a deux mille ventouses. Combien par bras ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 39 — `calcul_moitie_impair` — « Connaître la moitié d'un nombre impair »

### Paysage (≈ 1 min 30) — « Les trajets du chauffeur de taxi »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une station de taxis ; Paul, casquette, charge une valise dans le coffre de son taxi ; l'enseigne « TAXI » allumée sur le toit. | Salut ! Paul est chauffeur de taxi : il charge les valises et conduit ses clients à la gare, à l'hôpital ou à la maison. |
| 01-moitie | Une route avec l'aller et le retour ; « aller-retour : 37 km » ; « 37 = 36 + 1 » ; « moitié de 36 : 18 » ; « moitié de 1 : 0,5 » ; « 18,5 km ». | Un aller-retour fait trente-sept kilomètres. L'aller, c'est la moitié. Trente-sept, c'est trente-six plus un. La moitié de trente-six, dix-huit ; la moitié de un, zéro virgule cinq. Dix-huit virgule cinq kilomètres. |
| 02-impair | « impair : la moitié finit par ,5 » ; « moitié de 7 = 3,5 ». | Un nombre impair ne se coupe pas en deux nombres entiers : sa moitié finit toujours par virgule cinq. La moitié de sept, trois virgule cinq. |
| 03-verifier | « 18,5 + 18,5 = 37 ✔ ». | Je vérifie : dix-huit virgule cinq plus dix-huit virgule cinq, trente-sept ! |
| 04-question | « course : 15 € » ; « 2 clients, la même part ». Choix A « 7 », B « 8 », C « 7,5 ». | Question ! Une course coûte quinze euros. Deux clients la partagent, la même part chacun. Combien paie chaque client ? A : sept. B : huit. C : sept virgule cinq. Mets pause, et choisis ! |
| 04b-reponse | « 15 = 14 + 1 » ; « 7 + 0,5 = 7,5 » ; sous A : « il manque 0,5 » ; sous B : « 8 + 8 = 16 : trop » ; le choix C s'éclaire. | Réponse C ! Quinze, c'est quatorze plus un : sept, plus zéro virgule cinq, sept virgule cinq euros. A oublie zéro virgule cinq, et B ferait seize euros en tout ! |
| 05-question | « aller-retour : 53 km » ; « l'aller : ? ». Choix A « 26,1 », B « 26,5 », C « 26 ». | Question ! Un autre aller-retour fait cinquante-trois kilomètres. Combien de kilomètres fait l'aller ? A : vingt-six virgule un. B : vingt-six virgule cinq. C : vingt-six. Mets pause, et choisis ! |
| 05b-reponse | « 53 = 52 + 1 » ; « 26 + 0,5 = 26,5 » ; sous A : « le reste 1 écrit après la virgule » ; sous C : « il manque 0,5 » ; le choix B s'éclaire. | Réponse B ! Cinquante-trois, c'est cinquante-deux plus un : vingt-six, plus zéro virgule cinq, vingt-six virgule cinq kilomètres. A écrit le reste après la virgule, et C oublie le demi-kilomètre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la moitié d'un impair finit par ,5 » ; « 37 = 36 + 1 → 18 + 0,5 = 18,5 ». | La moitié d'un nombre impair finit par virgule cinq. Trente-sept, c'est trente-six plus un : dix-huit, plus zéro virgule cinq, dix-huit virgule cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le curling »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste de glace ; Ti Margo pousse une pierre de curling, un balai à la main ; « piste : 45 m ». | Salut ! Au curling, je fais glisser une lourde pierre sur une piste de glace de quarante-cinq mètres. |
| 01-question | « moitié de 45 = ? ». Choix A « 22,5 », B « 22 », C « 23 ». | Question ! Ma pierre s'arrête pile à la moitié de la piste. À combien de mètres ? A : vingt-deux virgule cinq. B : vingt-deux. C : vingt-trois. Mets pause, et choisis ! |
| 01b-reponse | « 45 = 44 + 1 » ; « 22 + 0,5 = 22,5 » ; sous B : « il manque 0,5 » ; sous C : « 23 + 23 = 46 : trop » ; le choix A s'éclaire. | Réponse A ! Quarante-cinq, c'est quarante-quatre plus un : vingt-deux, plus zéro virgule cinq, vingt-deux virgule cinq mètres ! B oublie le demi-mètre, et C dépasse. |
| 02-commentaire | « moitié de 29 = ? ». | À toi : quelle est la moitié de vingt-neuf ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 40 — `calcul_moitie_decimal` — « Calculer la moitié d'un décimal »

### Paysage (≈ 1 min 30) — « Le puits de la foreuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un terrain sec ; Margaux, casque et gants, guide une foreuse qui creuse un puits ; de la terre et des cailloux remontent. | Salut ! Margaux est foreuse : avec sa grande machine, elle creuse des puits pour trouver l'eau sous la terre. |
| 01-moitie | « 2 jours : 8,6 m » ; « moitié de 8 : 4 » ; « moitié de 0,6 : 0,3 » ; « 4,3 m par jour ». | En deux jours, elle a creusé huit virgule six mètres, autant chaque jour. La moitié de huit, quatre ; la moitié de zéro virgule six, zéro virgule trois. Quatre virgule trois mètres par jour. |
| 02-impair | « 7,4 = 6 + 1,4 » ; « 3 + 0,7 = 3,7 ». | Avec une partie entière impaire, je découpe : sept virgule quatre, c'est six plus un virgule quatre. La moitié : trois, plus zéro virgule sept, trois virgule sept. |
| 03-verifier | « 3,7 + 3,7 = 7,4 ✔ ». | Je vérifie : trois virgule sept plus trois virgule sept, sept virgule quatre ! |
| 04-question | « 6,8 m de tuyau » coupé en 2. Choix A « 3,4 », B « 13,6 », C « 3,8 ». | Question ! Un tuyau de six virgule huit mètres est coupé en deux moitiés. Combien mesure chaque moitié ? A : trois virgule quatre. B : treize virgule six. C : trois virgule huit. Mets pause, et choisis ! |
| 04b-reponse | « moitié de 6 : 3 » ; « moitié de 0,8 : 0,4 » ; « 3,4 » ; sous B : « c'est le double » ; sous C : « 0,8 pas coupé » ; le choix A s'éclaire. | Réponse A ! La moitié de six, trois ; la moitié de zéro virgule huit, zéro virgule quatre. Trois virgule quatre mètres ! B calcule le double, et C ne coupe que la partie entière ! |
| 05-question | « 2 jours : 9,2 m » ; « par jour ? ». Choix A « 4,1 », B « 18,4 », C « 4,6 ». | Question ! Margaux creuse neuf virgule deux mètres en deux jours, autant chaque jour. Combien par jour ? A : quatre virgule un. B : dix-huit virgule quatre. C : quatre virgule six. Mets pause, et choisis ! |
| 05b-reponse | « 9,2 = 8 + 1,2 » ; « 4 + 0,6 = 4,6 » ; sous A : « l'unité qui reste oubliée » ; sous B : « c'est le double » ; le choix C s'éclaire. | Réponse C ! Neuf virgule deux, c'est huit plus un virgule deux. La moitié : quatre, plus zéro virgule six, quatre virgule six mètres. A oublie l'unité qui reste, et B calcule le double ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « la partie entière, puis la partie après la virgule » ; « partie entière impaire : 7,4 = 6 + 1,4 » ; « moitié de 7,4 = 3,7 ». | Pour la moitié d'un décimal, je coupe en deux la partie entière, puis la partie après la virgule. Si la partie entière est impaire, je découpe : sept virgule quatre, c'est six plus un virgule quatre. Sa moitié, trois virgule sept. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La loutre de mer »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une loutre de mer flotte sur le dos, un coquillage sur le ventre ; Ti Margo en kayak ; « 5,6 kg par jour ». | Salut ! La loutre de mer mange beaucoup : cinq virgule six kilos de nourriture par jour ! |
| 01-question | « la moitié le matin : ? ». Choix A « 2,3 », B « 2,8 », C « 2,5 ». | Question ! Elle en mange la moitié le matin. Combien de kilos ? A : deux virgule trois. B : deux virgule huit. C : deux virgule cinq. Mets pause, et choisis ! |
| 01b-reponse | « 5,6 = 4 + 1,6 » ; « 2 + 0,8 = 2,8 » ; sous A : « l'unité qui reste oubliée » ; sous C : « dixièmes oubliés » ; le choix B s'éclaire. | Réponse B ! Cinq virgule six, c'est quatre plus un virgule six. La moitié : deux, plus zéro virgule huit, deux virgule huit kilos ! A oublie l'unité qui reste, et C oublie les dixièmes. |
| 02-commentaire | « moitié de 7,8 = ? ». | À toi : quelle est la moitié de sept virgule huit ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
