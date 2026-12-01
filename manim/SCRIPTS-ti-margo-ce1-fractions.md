# Ti Margo : fin du CE1, lot 2, les fractions (13 micros), paysage + short, 30/11/2026

Suite de la fin du CE1 (`REPRISE-ti-margo-ce1-fin.md`). Le lot 2 couvre les 13 micros `ce1_fraction_*` de la notion `fraction`, qui n'ont aucune vidéo.
Modèles suivis : le lot 1 des nombres entiers (`SCRIPTS-ti-margo-ce1-nombres.md`, validé le 30/11) et les indices du coach
(`questionBank/ce1/maths/fraction.bank.ts`).

Règles suivies :
- C'est Ti Margo qui raconte (« je »). Dans chaque paysage, il rend visite à quelqu'un qui travaille, avec un métier MANUEL :
  pizzaïolo, boulanger, jardinière, menuisier, chocolatier, vitrier, peintre, fromagère, cuisinier, crêpière, maçonne,
  maraîcher, glacier. Filles et garçons. Aucun lieu nommé. Une seule touche réunionnaise, et elle est discrète : le chocolat à la vanille (05).
- À l'écran, une fraction s'écrit EMPILÉE : le numérateur en haut, une barre, le dénominateur en bas. Jamais « 3/4 » avec une barre oblique.
  La voix dit « trois quarts » ; quand on apprend à l'écrire, elle dit « trois en haut, quatre en bas ».
- Chaque fraction est dessinée : pizza, baguette, potager, planche, tablette, fenêtre, mur, meule, gâteau, crêpe, muret, champ, bac de glace.
  Les parts sont nettement ÉGALES, avec un trait de coupe bien visible, et les parts prises sont coloriées.
- Les pièges suivent les indices du coach : des parts pas égales ; « tiers » qui ressemble à « trois » ; plus on partage, plus les parts sont petites
  (un huitième est plus petit qu'un demi, même si 8 > 2) ; le nombre du bas donne le nom de la part ; on ajoute les numérateurs, pas les dénominateurs ;
  toutes les parts font un.
- Compte à rebours de 8 s, barre visible. Les bonnes réponses tombent au hasard : 39 questions, 13 A, 13 B, 13 C ;
  dans une paysage, jamais deux fois la même lettre ; les choix ne sont jamais rangés dans l'ordre.
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran.
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.

État : ✅ VALIDÉ par Frédéric (« go » du 01/12/2026). Socle : 26 JSON, 195 WAV, instants, séries `margo-fra-ce1[-paysage]`, dessins `films/margo-dessins-ce1-fractions.js`.

Séries prévues : `margo-fra-ce1` (shorts) et `margo-fra-ce1-paysage`. YouTube : une paire par jour, du 22/01/2028 au 03/02/2028 (réservé ; du 12/01 au 21/01/2028, c'est la fin de la 6e).

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 01 | `ce1_fraction_partage` | partage | La pizza du pizzaïolo | Le gâteau des deux frères | C, A · B | 22/01/2028 |
| 02 | `ce1_fraction_demi` | demi | La baguette du boulanger | La pomme coupée | B, C · A | 23/01/2028 |
| 03 | `ce1_fraction_quart` | quart | Le potager de la jardinière | La pizza en quatre | A, B · C | 24/01/2028 |
| 04 | `ce1_fraction_tiers` | tiers | La planche du menuisier | Le ruban des cadeaux | C, B · A | 25/01/2028 |
| 05 | `ce1_fraction_unitaires` | unitaires | Les tablettes du chocolatier | La galette en six | B, A · C | 26/01/2028 |
| 06 | `ce1_fraction_vocabulaire` | vocabulaire | La fenêtre du vitrier | Les cases du jeu | A, C · B | 27/01/2028 |
| 07 | `ce1_fraction_representer` | representer | Le mur de la peintre | Le drapeau à colorier | B, C · A | 28/01/2028 |
| 08 | `ce1_fraction_inferieure_1` | jusqu-a-un | La meule de la fromagère | La tarte entière | C, A · B | 29/01/2028 |
| 09 | `ce1_fraction_comparer_meme_denominateur` | comparer | Les gâteaux du cuisinier | Les deux murs peints | A, B · C | 30/01/2028 |
| 10 | `ce1_fraction_comparer_unitaires` | plus-on-partage | Les crêpes de la crêpière | Le chocolat partagé | B, A · C | 31/01/2028 |
| 11 | `ce1_fraction_additionner` | ajouter | Le muret de la maçonne | La pizza du soir | C, B · A | 01/02/2028 |
| 12 | `ce1_fraction_complement_1` | complement | Le champ du maraîcher | La bouteille de jus | A, C · B | 02/02/2028 |
| 13 | `ce1_fraction_defi` | defi | Les défis du glacier | La pizza géante | B, A · C | 03/02/2028 |

---

# CE1 : les fractions

## 01 — `ce1_fraction_partage` — « Partager en parts égales »

### Paysage (≈ 1 min 30) — « La pizza du pizzaïolo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pizzeria, un four à bois qui rougeoie. Enzo, le pizzaïolo, tablier blanc, sort une grande pizza ronde ; quatre amis attendent à table. « 4 ». | Salut ! Je suis chez Enzo, le pizzaïolo. Il doit partager une pizza entre quatre amis. Chacun doit avoir pareil ! |
| 01-egal | Une première découpe, n'importe comment : une part énorme, une toute petite. Une croix rouge douce. | S'il coupe n'importe comment, une part est énorme, et une autre toute petite. Ce n'est pas juste ! |
| 02-parts | Une deuxième pizza coupée en 4 parts égales, les traits de coupe bien nets. « 4 parts égales ». | Une fraction, c'est un partage en parts égales. Ici, la pizza est coupée en quatre parts égales. |
| 03-une-part | Une part glisse vers un ami et s'éclaire : « 1 part sur 4 ». | Chaque ami reçoit une part sur quatre. |
| 04-question | Trois tablettes de chocolat : A parts grosses et petites, B 3 parts pas égales, C 4 parts égales. | Question ! Quelle tablette est partagée en parts égales ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La tablette C s'éclaire ; ses 4 parts se superposent : même taille. | Réponse C ! Toutes ses parts ont la même taille. Les autres ont des grosses et des petites parts. |
| 05-question | Une galette ronde coupée en 6 parts égales. Choix A 6, B 3, C 7. | Question ! En combien de parts égales est coupée cette galette ? A : six. B : trois. C : sept. Mets pause, et choisis ! |
| 05b-reponse | Les parts s'éclairent une à une : « 1, 2… 6 ». | Réponse A ! Je compte les parts : six parts égales. |
| 06-appris | « Ce que tu as appris », en haut, centré ; la pizza en 4 parts égales ; « parts égales ». | Une fraction, c'est un partage en parts égales. Je compte en combien de parts on a coupé. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le gâteau des deux frères »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine ; un gâteau rond sur la table, Ti Margo et son frère avec une assiette chacun. | Salut ! Maman coupe un gâteau pour mon frère et moi. |
| 01-question | Trois découpes : A une grosse part et une petite, B deux moitiés égales, C trois parts. | Question ! Quelle découpe est juste ? A, B, ou C ? Mets pause, et choisis ! |
| 01b-reponse | La découpe B s'éclaire ; chaque moitié va dans une assiette. | Réponse B ! Deux parts égales : chacun la même chose. Miam ! |
| 02-commentaire | Une pizza et trois enfants ; « ? parts égales ». | À toi : pour partager une pizza entre trois amis, en combien de parts égales faut-il la couper ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 02 — `ce1_fraction_demi` — « Un demi »

### Paysage (≈ 1 min 30) — « La baguette du boulanger »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une boulangerie, des paniers de pains dorés. Samir, le boulanger, farine sur le tablier ; un client montre une baguette. | Salut ! Chez Samir, le boulanger, un client veut la moitié d'une baguette. |
| 01-moitie | Le couteau coupe la baguette en 2 parts égales ; les deux morceaux côte à côte, même longueur. | Samir coupe la baguette en deux parts égales. Chaque part, c'est un demi. |
| 02-ecrire | La fraction empilée « 1 sur 2 » s'écrit à côté d'une moitié. | Un demi s'écrit comme ça : un en haut, deux en bas. Une part, sur deux parts égales. |
| 03-deux-demis | Les deux moitiés se recollent : « 2 demis = 1 baguette ». | Deux demis, et la baguette est entière ! |
| 04-question | Trois pains : A coupé en 2 parts pas égales, B coupé en 2 parts égales, C coupé en 3 parts égales ; une part coloriée sur chacun. | Question ! Sur quel pain la part coloriée est-elle un demi ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Le pain B s'éclaire ; « 1 sur 2 ». | Réponse B ! Deux parts égales : chaque part est un demi. Le A a deux parts, mais pas égales ! |
| 05-question | 10 croissants en 2 rangées de 5 ; une vitrine vide. Choix A 2, B 10, C 5. | Question ! Samir a dix croissants. Il en met la moitié en vitrine. Combien ? A : deux. B : dix. C : cinq. Mets pause, et choisis ! |
| 05b-reponse | Une rangée de 5 glisse dans la vitrine. « 5 + 5 = 10 ». | Réponse C ! La moitié de dix, c'est cinq. Cinq et cinq, dix. |
| 06-appris | « Ce que tu as appris », en haut, centré ; la baguette en 2 ; « 1 sur 2 » ; « 2 demis = 1 ». | Un demi, c'est une part sur deux parts égales. Deux demis font un tout. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pomme coupée »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une grosse pomme rouge coupée en 2 parts égales ; une moitié part vers une copine. | Salut ! Je coupe ma pomme en deux parts égales. J'en donne une à ma copine. |
| 01-question | Choix A « un demi », B « un quart », C « la pomme entière ». | Question ! Quelle part de la pomme a-t-elle ? A : un demi. B : un quart. C : la pomme entière. Mets pause, et choisis ! |
| 01b-reponse | « 1 sur 2 » sous la moitié. | Réponse A ! Deux parts égales : chacune est un demi. |
| 02-commentaire | Une pomme entière ; « ? demis ». | À toi : combien de demis dans une pomme entière ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 03 — `ce1_fraction_quart` — « Un quart »

### Paysage (≈ 1 min 30) — « Le potager de la jardinière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un potager carré, vu d'un peu haut. Léonie, la jardinière, chapeau de paille et arrosoir ; des cordeaux le partagent en 4 parcelles égales : carottes, salades, tomates, fraises. | Salut ! Léonie, la jardinière, partage son potager carré en quatre parts égales : des carottes, des salades, des tomates et des fraises. |
| 01-quart | La parcelle des fraises s'éclaire. « 1 part sur 4 ». | Chaque part est un quart du potager. Un quart, c'est une part sur quatre parts égales. |
| 02-ecrire | La fraction empilée « 1 sur 4 » s'écrit. | Un quart s'écrit : un en haut, quatre en bas. |
| 03-trois-quarts | Trois parcelles s'éclairent ; « 3 sur 4 ». | Et trois parcelles ? Trois quarts du potager ! |
| 04-question | Trois potagers : A 4 parts égales, 1 coloriée ; B 4 parts pas égales, 1 coloriée ; C 2 parts, 1 coloriée. | Question ! Sur quel potager la part coloriée est-elle un quart ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Le potager A s'éclaire ; « 1 sur 4 ». | Réponse A ! Quatre parts égales, une coloriée : un quart. Le B a quatre parts, mais pas égales ! |
| 05-question | Le potager entier ; « ? quarts ». Choix A 2, B 4, C 1. | Question ! Combien de quarts dans le potager entier ? A : deux. B : quatre. C : un. Mets pause, et choisis ! |
| 05b-reponse | Les 4 parcelles s'éclairent une à une. « 4 quarts = 1 potager ». | Réponse B ! Quatre quarts font le potager entier. |
| 06-appris | « Ce que tu as appris », en haut, centré ; le potager en 4 ; « 1 sur 4 » ; « 4 quarts = 1 ». | Un quart, c'est une part sur quatre parts égales. Quatre quarts font un tout. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pizza en quatre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pizza coupée en 4 parts égales ; Ti Margo prend une part. | Salut ! Ma pizza est coupée en quatre parts égales. J'en mange une. |
| 01-question | Choix A « un demi », B « un tiers », C « un quart ». | Question ! Quelle part de la pizza ai-je mangée ? A : un demi. B : un tiers. C : un quart. Mets pause, et choisis ! |
| 01b-reponse | « 1 sur 4 » sous la part. | Réponse C ! Une part sur quatre parts égales : un quart. Miam ! |
| 02-commentaire | La pizza avec 3 parts restantes ; « ? ». | À toi : combien de quarts de pizza reste-t-il ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 04 — `ce1_fraction_tiers` — « Un tiers »

### Paysage (≈ 1 min 30) — « La planche du menuisier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de menuiserie, des copeaux. Noé, le menuisier, crayon sur l'oreille, mètre ruban ; une longue planche sur l'établi ; trois étagères dessinées au mur. | Salut ! Noé, le menuisier, coupe une longue planche en trois parts égales, pour faire trois étagères. |
| 01-tiers | La scie coupe : 3 morceaux de même longueur. Le mot « tiers » et le chiffre « 3 » côte à côte. | Chaque morceau est un tiers de la planche. Tiers, ça ressemble à trois ! |
| 02-ecrire | La fraction empilée « 1 sur 3 » s'écrit. | Un tiers s'écrit : un en haut, trois en bas. |
| 03-trois-tiers | Les 3 morceaux se remettent bout à bout. « 3 tiers = 1 planche ». | Trois tiers, et la planche est entière. |
| 04-question | Trois planches : A 3 parts pas égales, B 2 parts égales, C 3 parts égales ; une part coloriée sur chacune. | Question ! Sur quelle planche la part coloriée est-elle un tiers ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | La planche C s'éclaire ; « 1 sur 3 ». | Réponse C ! Trois parts égales, une coloriée : un tiers. |
| 05-question | Noé fixe 2 morceaux au mur ; le 3e reste sur l'établi. Choix A « 2 quarts », B « 2 tiers », C « 1 tiers ». | Question ! Noé utilise deux morceaux. Quelle part de la planche a-t-il utilisée ? A : deux quarts. B : deux tiers. C : un tiers. Mets pause, et choisis ! |
| 05b-reponse | Les 2 morceaux au mur s'éclairent ; « 2 sur 3 ». | Réponse B ! Deux parts sur trois parts égales : deux tiers. |
| 06-appris | « Ce que tu as appris », en haut, centré ; la planche en 3 ; « 1 sur 3 » ; « 3 tiers = 1 ». | Un tiers, c'est une part sur trois parts égales. Trois tiers font un tout. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le ruban des cadeaux »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un long ruban rouge, des ciseaux ; trois paquets cadeaux. Le ruban coupé en 3 morceaux égaux. | Salut ! Je coupe un ruban en trois morceaux égaux, pour mes trois cadeaux. |
| 01-question | Choix A « un tiers », B « un demi », C « un quart ». | Question ! Chaque morceau, c'est… A : un tiers. B : un demi. C : un quart. Mets pause, et choisis ! |
| 01b-reponse | Chaque morceau noue un cadeau ; « 1 sur 3 ». | Réponse A ! Trois parts égales : chacune est un tiers. |
| 02-commentaire | Le ruban entier ; « ? tiers ». | À toi : combien de tiers dans le ruban entier ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 05 — `ce1_fraction_unitaires` — « Cinquième, sixième, huitième, dixième »

### Paysage (≈ 1 min 30) — « Les tablettes du chocolatier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de chocolat, des moules, une gousse de vanille. Mathis, le chocolatier, toque marron ; des tablettes rectangulaires. | Salut ! Mathis, le chocolatier, fabrique des tablettes au chocolat et à la vanille. Il les coupe en parts égales : en cinq, en six, en huit, ou en dix. |
| 01-nom | Une tablette en 5 bandes égales, une coloriée ; « 1 sur 5 » et « un cinquième ». Le « 5 » du bas clignote doucement. | Coupée en cinq parts égales, une part, c'est un cinquième. Le nombre du bas donne le nom de la part. |
| 02-autres | Trois tablettes : en 6, en 8, en 10, une part coloriée chacune ; « un sixième », « un huitième », « un dixième » sous les fractions empilées. | En six : un sixième. En huit : un huitième. En dix : un dixième. |
| 03-ecrire | Les quatre fractions alignées ; les « 1 » du haut s'éclairent, puis les nombres du bas. | Toujours un en haut : une seule part. Et en bas, le nombre de parts égales. |
| 04-question | Une tablette en 8 parts égales, une coloriée. Choix A « un sixième », B « un huitième », C « un dixième ». | Question ! Comment s'appelle cette part ? A : un sixième. B : un huitième. C : un dixième. Mets pause, et choisis ! |
| 04b-reponse | Les 8 parts se comptent ; « 1 sur 8 ». | Réponse B ! Huit parts égales : une part, c'est un huitième. |
| 05-question | « un dixième » écrit en mots. Choix : A « 1 sur 10 », B « 10 sur 1 », C « 1 sur 5 » (empilées). | Question ! Comment écrit-on un dixième ? A : un en haut, dix en bas. B : dix en haut, un en bas. C : un en haut, cinq en bas. Mets pause, et choisis ! |
| 05b-reponse | « 1 sur 10 » s'éclaire, à côté d'une tablette en 10 avec une part coloriée. | Réponse A ! Une part, en haut ; dix parts égales, en bas. |
| 06-appris | « Ce que tu as appris », en haut, centré ; les quatre fractions empilées et leurs noms. | Le nombre du bas dit en combien de parts égales on coupe. Il donne le nom de la part : cinquième, sixième, huitième, dixième. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La galette en six »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une galette dorée coupée en 6 parts égales ; mamie en tend une à Ti Margo. | Salut ! Mamie coupe une galette en six parts égales. Elle m'en donne une. |
| 01-question | Choix A « un cinquième », B « un huitième », C « un sixième ». | Question ! Quelle part de la galette ai-je ? A : un cinquième. B : un huitième. C : un sixième. Mets pause, et choisis ! |
| 01b-reponse | « 1 sur 6 » sous la part. | Réponse C ! Six parts égales, une pour moi : un sixième. |
| 02-commentaire | Une pizza en 10 parts égales ; « ? ». | À toi : une pizza est coupée en dix parts égales. Comment s'appelle une part ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 06 — `ce1_fraction_vocabulaire` — « Numérateur et dénominateur »

### Paysage (≈ 1 min 30) — « La fenêtre du vitrier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une façade, une grande fenêtre à 4 carreaux égaux. Adam, le vitrier, gants épais, ventouse à la main ; 3 carreaux posés et brillants, 1 trou. | Salut ! Adam, le vitrier, pose des carreaux sur une fenêtre. La fenêtre a quatre carreaux. Il en a posé trois. |
| 01-fraction | La fraction empilée « 3 sur 4 » à côté de la fenêtre. | Il a posé trois quarts de la fenêtre. Je l'écris : trois en haut, quatre en bas. |
| 02-denominateur | Le « 4 » du bas s'éclaire ; une étiquette « dénominateur » ; les 4 carreaux s'éclairent. | Le nombre du bas, c'est le dénominateur. Il dit en combien de parts égales on a partagé : quatre. |
| 03-numerateur | Le « 3 » du haut s'éclaire ; une étiquette « numérateur » ; les 3 carreaux posés brillent. | Le nombre du haut, c'est le numérateur. Il dit combien de parts on prend : trois. |
| 04-question | « 2 sur 5 » empilé, à côté d'une fenêtre en 5 avec 2 carreaux posés. Choix A 5, B 2, C 7. | Question ! Dans deux cinquièmes, quel est le dénominateur ? A : cinq. B : deux. C : sept. Mets pause, et choisis ! |
| 04b-reponse | Le « 5 » du bas s'éclaire ; « dénominateur ». | Réponse A ! Le dénominateur, c'est le nombre du bas : cinq parts égales. |
| 05-question | « 3 sur 8 » empilé, à côté d'une fenêtre en 8 avec 3 carreaux posés. Choix A 8, B 11, C 3. | Question ! Dans trois huitièmes, quel est le numérateur ? A : huit. B : onze. C : trois. Mets pause, et choisis ! |
| 05b-reponse | Le « 3 » du haut s'éclaire ; « numérateur ». | Réponse C ! Le numérateur, c'est le nombre du haut : on prend trois parts. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 sur 4 » avec « numérateur » en haut et « dénominateur » en bas. | En bas, le dénominateur : en combien de parts égales on coupe. En haut, le numérateur : combien de parts on prend. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les cases du jeu »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un plateau de jeu en 6 cases égales, 4 coloriées ; « 4 sur 6 ». | Salut ! Sur mon jeu, quatre cases sur six sont coloriées : quatre sixièmes. |
| 01-question | Choix A 4, B 6, C 2. | Question ! Quel est le dénominateur ? A : quatre. B : six. C : deux. Mets pause, et choisis ! |
| 01b-reponse | Le « 6 » du bas s'éclaire ; « dénominateur ». | Réponse B ! Le dénominateur est en bas : six parts égales. |
| 02-commentaire | « 5 sur 8 » ; « numérateur ? ». | À toi : dans cinq huitièmes, quel est le numérateur ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 07 — `ce1_fraction_representer` — « Dessiner une fraction »

### Paysage (≈ 1 min 30) — « Le mur de la peintre »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un mur blanc tracé en 5 bandes égales (scotch de peintre). Maya, la peintre, salopette, rouleau et pot bleu ; « 3 sur 5 » sur la fiche. | Salut ! Maya, la peintre, doit peindre trois cinquièmes de ce mur en bleu. Le mur est déjà partagé en cinq bandes égales. |
| 01-denominateur | Le « 5 » du bas s'éclaire ; les 5 bandes s'éclairent une à une. | Le dénominateur, cinq : le mur est partagé en cinq bandes égales. C'est fait ! |
| 02-numerateur | Le rouleau peint 3 bandes en bleu : « 1, 2, 3 ». | Le numérateur, trois : je peins trois bandes. Une, deux, trois. |
| 03-verifier | « 3 sur 5 » à côté du mur peint. | Trois bandes peintes sur cinq : trois cinquièmes. |
| 04-question | Trois rectangles : A 4 parts égales, 1 coloriée ; B 4 parts égales, 2 coloriées ; C 2 parts égales, 2 coloriées. « 2 sur 4 ». | Question ! Quel dessin montre deux quarts ? A, B, ou C ? Mets pause, et choisis ! |
| 04b-reponse | Le rectangle B s'éclaire ; « 2 sur 4 ». | Réponse B ! Quatre parts égales, deux coloriées : deux quarts. |
| 05-question | Une porte en 3 bandes égales ; « 2 sur 3 ». Choix A 3, B 1, C 2. | Question ! Maya veut peindre deux tiers d'une porte, partagée en trois bandes. Combien de bandes doit-elle peindre ? A : trois. B : une. C : deux. Mets pause, et choisis ! |
| 05b-reponse | 2 bandes se peignent. « 2 sur 3 ». | Réponse C ! Deux tiers : deux bandes sur trois. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je partage (dénominateur) » ; « 2. je colorie (numérateur) ». | Pour dessiner une fraction, je partage en autant de parts égales que le dénominateur. Puis je colorie autant de parts que le numérateur. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le drapeau à colorier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un drapeau en 6 bandes égales, blanc ; des feutres. « 5 sur 6 ». | Salut ! Mon drapeau a six bandes égales. Je veux colorier cinq sixièmes. |
| 01-question | Choix A 5, B 6, C 1. | Question ! Combien de bandes je colorie ? A : cinq. B : six. C : une. Mets pause, et choisis ! |
| 01b-reponse | 5 bandes se colorient. « 5 sur 6 ». | Réponse A ! Le numérateur, cinq : je colorie cinq bandes sur six. |
| 02-commentaire | Une tablette en 8 carrés ; « 3 sur 8 ». | À toi : pour colorier trois huitièmes d'une tablette, combien de carrés faut-il colorier ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 08 — `ce1_fraction_inferieure_1` — « Jusqu'à un »

### Paysage (≈ 1 min 30) — « La meule de la fromagère »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une fromagerie, des meules sur les étagères. Agathe, la fromagère, blouse et fil à couper ; une grande meule ronde coupée en 8 parts égales. | Salut ! Agathe, la fromagère, coupe une grande meule en huit parts égales. |
| 01-lire | 5 parts partent dans le panier d'un client ; « 5 sur 8 ». | Elle vend cinq parts : cinq huitièmes de la meule. Il en reste. |
| 02-tout | Les 8 parts dans le panier ; « 8 sur 8 = 1 ». | Si elle vend les huit parts : huit huitièmes. C'est la meule entière : huit huitièmes égale un. |
| 03-plus-petit | « 5 sur 8 » à côté de « 1 » ; le 5 et le 8 comparés. « 5 sur 8 < 1 ». | Cinq huitièmes, c'est moins que la meule entière. Quand le haut est plus petit que le bas, la fraction est plus petite que un. |
| 04-question | Trois meules en 4 : A 3 parts prises, B 2 parts prises, C 4 parts prises. Choix A « 3 quarts », B « 1 demi », C « 4 quarts ». | Question ! Quelle fraction est égale à un ? A : trois quarts. B : un demi. C : quatre quarts. Mets pause, et choisis ! |
| 04b-reponse | La meule C entière s'éclaire ; « 4 sur 4 = 1 ». | Réponse C ! Quatre quarts : toutes les parts. C'est un tout. |
| 05-question | Une meule en 6 parts, 4 parts vendues. Choix A « 4 sixièmes », B « 6 quarts », C « 2 sixièmes ». | Question ! Quelle part de la meule est vendue ? A : quatre sixièmes. B : six quarts. C : deux sixièmes. Mets pause, et choisis ! |
| 05b-reponse | Les 4 parts vendues s'éclairent ; « 4 sur 6 ». | Réponse A ! Six parts égales, quatre vendues : quatre sixièmes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 8 sur 8 = 1 » ; « 5 sur 8 < 1 ». | Toutes les parts, c'est un. Le haut est plus petit que le bas ? La fraction est plus petite que un. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La tarte entière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une tarte aux fraises en 5 parts égales ; cinq assiettes autour. Toutes les parts disparaissent. | Salut ! Notre tarte a cinq parts égales. Nous les mangeons toutes les cinq ! |
| 01-question | Choix A « 1 cinquième », B « 5 cinquièmes », C « 4 cinquièmes ». | Question ! Quelle part de la tarte avons-nous mangée ? A : un cinquième. B : cinq cinquièmes. C : quatre cinquièmes. Mets pause, et choisis ! |
| 01b-reponse | « 5 sur 5 = 1 » ; le plat vide. | Réponse B ! Cinq cinquièmes : toute la tarte. Cinq cinquièmes égale un ! |
| 02-commentaire | « 3 sur 3 » ; « < 1 ou = 1 ? ». | À toi : trois tiers, est-ce plus petit que un, ou égal à un ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 09 — `ce1_fraction_comparer_meme_denominateur` — « Comparer des fractions de même dénominateur »

### Paysage (≈ 1 min 30) — « Les gâteaux du cuisinier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une cuisine de restaurant. Ravi, le cuisinier, toque haute ; deux gâteaux pareils, chacun en 6 parts égales. Léa prend 2 parts, Tom 4 parts. | Salut ! Ravi, le cuisinier, a fait deux gâteaux pareils, coupés en six parts égales. Léa mange deux sixièmes. Tom mange quatre sixièmes. Qui mange le plus ? |
| 01-meme | Une part de chaque gâteau se superpose : même taille. Les deux « 6 » du bas s'éclairent. | Les parts ont la même taille : ce sont des sixièmes, des deux côtés. |
| 02-compter | Les parts de Léa « 1, 2 », celles de Tom « 1, 2, 3, 4 ». | Alors je compte les parts. Quatre parts, c'est plus que deux. Tom mange le plus ! |
| 03-signe | « 4 sur 6 > 2 sur 6 » ; les deux numérateurs entourés. | Quatre sixièmes est plus grand que deux sixièmes. Même dénominateur : je compare les numérateurs. |
| 04-question | Trois gâteaux en 8 : A 5 parts, B 3 parts, C 1 part. Choix A « 5 huitièmes », B « 3 huitièmes », C « 1 huitième ». | Question ! Quelle fraction est la plus grande ? A : cinq huitièmes. B : trois huitièmes. C : un huitième. Mets pause, et choisis ! |
| 04b-reponse | Le gâteau A s'éclaire ; « 5 sur 8 ». | Réponse A ! Des huitièmes partout. Cinq parts, c'est le plus. |
| 05-question | « 2 sur 5 ○ 4 sur 5 », avec deux bandes dessinées. Choix A « > », B « < », C « = ». | Question ! Quel signe entre deux cinquièmes et quatre cinquièmes ? A : plus grand que. B : plus petit que. C : égal. Mets pause, et choisis ! |
| 05b-reponse | « 2 sur 5 < 4 sur 5 » ; la pointe vers 2 sur 5. | Réponse B ! Deux parts, c'est moins que quatre parts : deux cinquièmes est plus petit. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « même dénominateur → je compare les numérateurs ». | Quand le dénominateur est le même, les parts ont la même taille. Je compare les numérateurs : plus de parts, plus grande fraction. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les deux murs peints »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Deux murets pareils en 10 bandes ; celui de Ti Margo : 7 bandes peintes ; celui de sa sœur : 9 bandes peintes. « 7 sur 10 », « 9 sur 10 ». | Salut ! Deux murs pareils, en dix bandes. Sur le mien, sept dixièmes sont peints. Sur celui de ma sœur, neuf dixièmes. |
| 01-question | Choix A « moi », B « pareil », C « ma sœur ». | Question ! Qui a peint le plus ? A : moi. B : c'est pareil. C : ma sœur. Mets pause, et choisis ! |
| 01b-reponse | « 9 sur 10 > 7 sur 10 ». | Réponse C ! Neuf dixièmes est plus grand que sept dixièmes : neuf bandes, c'est plus que sept. |
| 02-commentaire | « 3 sur 4 » et « 1 sur 4 » ; « ? ». | À toi : trois quarts ou un quart, lequel est le plus grand ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 10 — `ce1_fraction_comparer_unitaires` — « Plus on partage, plus les parts sont petites »

### Paysage (≈ 1 min 30) — « Les crêpes de la crêpière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une crêperie, une grande plaque chaude. Anna, la crêpière, bandeau dans les cheveux ; deux grandes crêpes pareilles ; 2 enfants d'un côté, 8 enfants de l'autre. | Salut ! Anna, la crêpière, a deux grandes crêpes pareilles. Elle partage la première entre deux enfants, et la deuxième entre huit enfants. |
| 01-parts | La première crêpe en 2 parts (« 1 sur 2 »), la deuxième en 8 parts (« 1 sur 8 ») ; une part de chacune s'éclaire. | Un enfant du premier groupe reçoit un demi. Un enfant du deuxième groupe reçoit un huitième. |
| 02-regle | Les deux parts se posent côte à côte : le demi est bien plus gros. | Plus on partage, plus les parts sont petites ! Un huitième est plus petit qu'un demi. |
| 03-signe | « 1 sur 8 < 1 sur 2 » ; le 8 et le 2 clignotent doucement. | Attention : huit est plus grand que deux, mais un huitième est plus petit qu'un demi ! |
| 04-question | Trois crêpes : en 10, en 3, en 6, une part coloriée chacune. Choix A « 1 dixième », B « 1 tiers », C « 1 sixième ». | Question ! Quelle part est la plus grande ? A : un dixième. B : un tiers. C : un sixième. Mets pause, et choisis ! |
| 04b-reponse | La part du tiers s'éclaire, la plus grosse. | Réponse B ! Un tiers : on a partagé en moins de parts. Les parts sont plus grosses. |
| 05-question | Trois crêpes : en 10, en 4, en 5, une part coloriée chacune. Choix A « 1 dixième », B « 1 quart », C « 1 cinquième ». | Question ! Quelle part est la plus petite ? A : un dixième. B : un quart. C : un cinquième. Mets pause, et choisis ! |
| 05b-reponse | La part du dixième s'éclaire, la plus fine. | Réponse A ! Dix parts, c'est le plus de parts. Chaque part est toute petite. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 sur 2 > 1 sur 4 > 1 sur 8 » avec les trois parts dessinées. | Quand le numérateur est un, plus le dénominateur est grand, plus la part est petite. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le chocolat partagé »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Deux tablettes pareilles : l'une pour 4 enfants, l'autre pour 6 enfants. | Salut ! Une tablette pour quatre enfants, ou la même tablette pour six enfants ? |
| 01-question | Choix A « avec 6 enfants », B « pareil », C « avec 4 enfants ». | Question ! Dans quel groupe ai-je le plus gros morceau ? A : avec six enfants. B : c'est pareil. C : avec quatre enfants. Mets pause, et choisis ! |
| 01b-reponse | « 1 sur 4 > 1 sur 6 » ; les deux morceaux côte à côte. | Réponse C ! Un quart est plus grand qu'un sixième. Moins on est, plus le morceau est gros ! |
| 02-commentaire | « 1 sur 5 » et « 1 sur 10 » ; « ? ». | À toi : un cinquième ou un dixième, lequel est le plus grand ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 11 — `ce1_fraction_additionner` — « Ajouter et enlever des fractions »

### Paysage (≈ 1 min 30) — « Le muret de la maçonne »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un chantier calme, une auge à mortier. Fatou, la maçonne, casque et truelle ; le plan d'un muret de 8 rangées égales. Lundi : 3 rangées montées ; mardi : 2 rangées. | Salut ! Fatou, la maçonne, monte un mur de huit rangées. Lundi, elle monte trois huitièmes du mur. Mardi, deux huitièmes. |
| 01-ajouter | Les rangées de lundi (3), puis celles de mardi (2) s'empilent. « 3 + 2 = 5 ». | Combien en tout ? Ce sont des huitièmes : je compte les parts. Trois plus deux, cinq. |
| 02-ecrire | « 3 sur 8 + 2 sur 8 = 5 sur 8 » ; les « 8 » du bas restent immobiles. | Trois huitièmes plus deux huitièmes, cinq huitièmes. Le dénominateur ne bouge pas ! |
| 03-enlever | Une rangée est retirée. « 5 sur 8 − 1 sur 8 = 4 sur 8 ». | Et si elle défait une rangée ? Cinq huitièmes moins un huitième, quatre huitièmes. |
| 04-question | Un muret en 4 rangées : 1 rangée, puis 2 rangées. Choix A « 3 huitièmes », B « 2 quarts », C « 3 quarts ». | Question ! Un quart plus deux quarts ? A : trois huitièmes. B : deux quarts. C : trois quarts. Mets pause, et choisis ! |
| 04b-reponse | « 1 sur 4 + 2 sur 4 = 3 sur 4 » ; les 3 rangées s'éclairent. | Réponse C ! Un quart plus deux quarts : trois quarts. On ajoute les numérateurs, pas les dénominateurs ! |
| 05-question | Un muret en 5 rangées, 4 montées ; 1 tombe. Choix A « 5 cinquièmes », B « 3 cinquièmes », C « 4 dixièmes ». | Question ! Quatre cinquièmes moins un cinquième ? A : cinq cinquièmes. B : trois cinquièmes. C : quatre dixièmes. Mets pause, et choisis ! |
| 05b-reponse | « 4 sur 5 − 1 sur 5 = 3 sur 5 ». | Réponse B ! Quatre parts moins une part : trois cinquièmes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 sur 8 + 2 sur 8 = 5 sur 8 » ; « le dénominateur ne change pas ». | Même dénominateur : j'ajoute ou j'enlève les numérateurs. Le dénominateur reste le même. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pizza du soir »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pizza en 6 parts égales ; Ti Margo en prend 2, papa 3. | Salut ! J'ai mangé deux sixièmes de la pizza, et papa trois sixièmes. |
| 01-question | Choix A « 5 sixièmes », B « 5 douzièmes », C « 1 sixième ». | Question ! Quelle part de la pizza avons-nous mangée ? A : cinq sixièmes. B : cinq douzièmes. C : un sixième. Mets pause, et choisis ! |
| 01b-reponse | « 2 sur 6 + 3 sur 6 = 5 sur 6 ». | Réponse A ! Deux sixièmes plus trois sixièmes : cinq sixièmes. Le dénominateur ne change pas ! |
| 02-commentaire | « 7 sur 10 − 2 sur 10 = ? ». | À toi : sept dixièmes moins deux dixièmes, cela fait combien ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 12 — `ce1_fraction_complement_1` — « Ce qui manque pour faire un »

### Paysage (≈ 1 min 30) — « Le champ du maraîcher »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un champ en 4 rangs égaux. Paul, le maraîcher, bottes et brouette de plants ; 3 rangs plantés, 1 rang de terre nue. « 3 sur 4 ». | Salut ! Paul, le maraîcher, plante son champ. Le champ a quatre rangs égaux. Il en a planté trois : trois quarts. |
| 01-reste | Le rang nu clignote doucement ; « 4 sur 4 = le champ entier ». | Combien reste-t-il à planter pour finir le champ ? Le champ entier, c'est quatre quarts. |
| 02-calcul | « 3 sur 4 + ? = 4 sur 4 » ; le « ? » devient « 1 sur 4 » ; le dernier rang se plante. | Trois quarts, plus un quart, quatre quarts. Il reste un quart à planter. |
| 03-un | « 4 sur 4 = 1 » ; le champ tout vert. | Le champ entier, c'est un. Trois quarts et un quart font un. |
| 04-question | Un champ de salades en 5 rangs, 2 rangs récoltés. Choix A « 3 cinquièmes », B « 2 cinquièmes », C « 5 cinquièmes ». | Question ! Paul a récolté deux cinquièmes des salades. Combien reste-t-il à récolter ? A : trois cinquièmes. B : deux cinquièmes. C : cinq cinquièmes. Mets pause, et choisis ! |
| 04b-reponse | Les 3 rangs restants s'éclairent ; « 2 sur 5 + 3 sur 5 = 5 sur 5 ». | Réponse A ! Cinq cinquièmes, c'est tout. Il en a récolté deux ; il en reste trois. |
| 05-question | Un champ en 8 rangs, 5 arrosés (sombres). Choix A « 5 huitièmes », B « 8 cinquièmes », C « 3 huitièmes ». | Question ! Il a arrosé cinq huitièmes du champ. Combien reste-t-il à arroser ? A : cinq huitièmes. B : huit cinquièmes. C : trois huitièmes. Mets pause, et choisis ! |
| 05b-reponse | Les 3 rangs secs s'éclairent ; « 5 sur 8 + 3 sur 8 = 8 sur 8 ». | Réponse C ! Cinq plus trois, huit. Il reste trois huitièmes. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 3 sur 4 + 1 sur 4 = 1 ». | Le tout, c'est toutes les parts. Pour trouver ce qui manque, je cherche combien de parts il faut encore pour faire le tout. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La bouteille de jus »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une bouteille de jus avec 10 graduations égales ; le niveau descend de 7 graduations. « 7 sur 10 ». | Salut ! Ma bouteille a dix graduations égales. J'ai bu sept dixièmes. |
| 01-question | Choix A « 7 dixièmes », B « 3 dixièmes », C « 1 dixième ». | Question ! Combien de la bouteille reste-t-il ? A : sept dixièmes. B : trois dixièmes. C : un dixième. Mets pause, et choisis ! |
| 01b-reponse | Les 3 graduations pleines s'éclairent ; « 7 + 3 = 10 ». | Réponse B ! Sept plus trois, dix. Il reste trois dixièmes. |
| 02-commentaire | Une tarte en 3, une part mangée ; « ? ». | À toi : un tiers de la tarte est mangé. Combien en reste-t-il ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 13 — `ce1_fraction_defi` — « Défi des fractions »

### Paysage (≈ 1 min 30) — « Les défis du glacier »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un petit chariot de glaces au soleil. Léon, le glacier, casquette rayée ; un bac rectangulaire de glace à la fraise, partagé en 4 parts égales, 2 parts servies. | Salut ! Léon, le glacier, a un défi pour moi. Son bac de glace est partagé en quatre parts égales. Est-ce que deux quarts, c'est un demi ? |
| 01-demi | Les 2 quarts servis s'éclairent ; un trait au milieu du bac montre la moitié. « 2 sur 4 = 1 sur 2 ». | Je regarde. Deux quarts, c'est la moitié du bac. Deux quarts égale un demi ! |
| 02-sixiemes | Un bac en 6 parts ; la moitié (3 parts) s'éclaire. « 3 sur 6 = 1 sur 2 ». | Et si le bac est coupé en six ? La moitié, c'est trois parts : trois sixièmes. |
| 03-astuce | Les trois bacs côte à côte, la même moitié éclairée. | La même quantité peut s'écrire de plusieurs façons. Le dessin m'aide à le voir. |
| 04-question | Un bac en 3 parts égales, puis chaque part recoupée en 2 : 6 parts ; un tiers éclairé. Choix A 3, B 2, C 6. | Question ! Combien de sixièmes font un tiers ? A : trois. B : deux. C : six. Mets pause, et choisis ! |
| 04b-reponse | Le tiers éclairé montre ses 2 petites parts. « 1 sur 3 = 2 sur 6 ». | Réponse B ! Je coupe le bac en trois, puis chaque part en deux. Un tiers, c'est deux sixièmes. |
| 05-question | Un bac de vanille en 8 parts ; « la moitié vendue ». Choix A 4, B 2, C 8. | Question ! Le bac de vanille a huit parts égales. Léon en vend la moitié. Combien de parts vend-il ? A : quatre. B : deux. C : huit. Mets pause, et choisis ! |
| 05b-reponse | 4 parts s'éclairent. « 4 sur 8 = 1 sur 2 ». | Réponse A ! La moitié de huit parts, c'est quatre parts. Quatre huitièmes, c'est un demi. |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1 sur 2 = 2 sur 4 = 3 sur 6 » avec les trois bacs. | Une même part peut avoir plusieurs noms : un demi, c'est deux quarts, ou trois sixièmes. Le dessin m'aide à voir. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « La pizza géante »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pizza géante coupée en 10 parts égales ; Ti Margo, fourchette à la main. | Salut ! Une pizza géante, coupée en dix parts égales. Je veux en manger la moitié. |
| 01-question | Choix A 2, B 10, C 5. | Question ! Combien de parts dois-je prendre ? A : deux. B : dix. C : cinq. Mets pause, et choisis ! |
| 01b-reponse | 5 parts s'éclairent. « 5 sur 10 = 1 sur 2 ». | Réponse C ! La moitié de dix parts, c'est cinq parts. Cinq dixièmes, un demi ! |
| 02-commentaire | Un bac en 8 et un bac en 4 ; « 1 quart = ? huitièmes ». | À toi : combien de huitièmes font un quart ? Dis-le à voix haute, ou réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
