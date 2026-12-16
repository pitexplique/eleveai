# Ti Margo : fin du CM2, lot 3, multiplication (9 micros), paysage + short, 16/12/2026

Plan : `manim/REPRISE-ti-margo-cm2-fin.md` (lot 3, n° 21 à 29). Micros, dans l'ordre de `lib/tutor-v4/knowledge/maths/cm2/microSkills.ts` :
`multiplication_table`, `multiplication_mental`, `multiplication_posee`, `multiplication_puissance_dix`, `multiplication_decimale_posee`,
`multiplication_probleme`, `multiplication_defi`, puis deux micros de calcul rattachées au lot : `calcul_multiplier_50`, `calcul_double_decimal`.
Périmètre et pièges : banques du coach `lib/tutor-v4/questionBank/cm2/maths/multiplication.bank.ts`, `operations-decimales.bank.ts`
(décimal posé) et `calcul-mental-decimal.bank.ts` (× 5, × 50, double d'un décimal). Niveau CM2 : tables à l'endroit et à l'envers ; × 9 et × 11
par × 10 ; × 25 par 4 × 25 = 100 ; multiplication posée à deux chiffres avec le 0 de la deuxième ligne et un 0 dans le nombre ; × 10, × 100,
× 1 000 « chaque chiffre monte » (entiers ET décimaux) ; décimal × entier posé ; problèmes « chaque », « fois plus », prix ; défis à deux étapes.
Voisins : le CE1 et le CE2 Ti Margo font les tables, × 10 / × 100, la posée simple (apicultrice, chaisière, préparatrice, reboiseuse, poseur de voies,
tapissière, charron, tondeur… ; étoiles de mer, pieuvres, tortues de mer, marches du phare, rollers…). Le CM1 (lot 5, `margo-mu-cm1`) n'est pas
encore écrit le 16/12 : il devra éviter les métiers et les histoires ci-dessous.

Règles suivies (les mêmes qu'aux lots 1 et 2) :
- Ti Margo raconte (« je »). Chaque paysage : quelqu'un qui travaille, métier MANUEL, la question vient de son travail : tuilière, bijoutière,
  goudronneur, teinturière, épicière, rôtisseur, câbleuse, affûteur, pizzaiolo (5 femmes, 4 hommes). Contrôlé le 16/12 par grep -i sur le
  TEXTE ENTIER des `manim/SCRIPTS-ti-margo-*.md` : tuili, goudronneu, teintur, rôtisseu, câbleu, affûteu, pizzaiol
  → 0 occurrence chacun. Bijoutière (bijoutier au CE2) et épicière (au CE1) remplacent deux métiers trop rares, à la demande de Frédéric. Aucun lieu nommé dans les paysages.
- Shorts : sport (pompes, ski, triathlon, badminton) ou nature (sauterelles, colibri, hippocampes, chauves-souris, guépard) ; grep : sauterelle,
  pompes, colibri, ski, triathlon, hippocampe, badminton, chauve-souris, guépard → 0 occurrence. Aucune touche réunionnaise dans ce lot
  (le lot 2 en a une, le requin-baleine : la série reste vers 4 %).
- À l'écran : les multiplications écrites GROS avec « × » ; la posée en colonnes, retenues en petit et en rouge, le 0 de la deuxième ligne en rouge ;
  le tableau de numération dont les chiffres MONTENT d'une, deux ou trois colonnes (24) ; la virgule qui se place à la fin (25) ; les objets
  en rangées pour les tables (21) ; la barre coupée en deux pour × 5 (28).
- Pièges (indices du coach) : la table voisine ; × 10 sans enlever ou sans ajouter le nombre (× 9, × 11) ; le 0 oublié de la deuxième ligne ; la
  retenue oubliée ; le 0 sauté dans 307 ; descendre au lieu de monter (diviser au lieu de multiplier) ; un 0 ajouté au bout d'un décimal ; la
  virgule oubliée ou mal placée ; ajouter au lieu de multiplier ; une étape oubliée dans un défi ; la moitié oubliée (× 5, × 50) ; 10 dixièmes qui
  ne deviennent pas une unité (double d'un décimal).
- Compte à rebours de 8 s, barre visible. 27 questions : 9 A, 9 B, 9 C ; dans un épisode, jamais deux fois la même lettre ; les choix chiffrés
  jamais rangés dans l'ordre ; jamais deux choix de même texte (`verifier-voix.py`, et à la main pour les choix décimaux).
- Ceinture blanche. Pas de « TU PARIES ? » écrit. Chaque nombre dit est écrit à l'écran, et rien n'est écrit qui ne soit dit. « × » à l'écran,
  « fois » à la voix ; « ÷ 2 » à l'écran, « la moitié » à la voix ; les décimaux dits « deux virgule trente-cinq ».
- Fin : « Entraîne-toi sur eleveai.fr » / « ou sur YouTube @eleveai974 » ; dans les shorts, « réponds en commentaire » juste avant.
- Leçons du CE2 et du CM1 : titre « Ce que tu as appris » hors de l'ardoise ; poing de Ti Margo loin du bord ; compteur visible ; cartes coupées à la
  main ; étiquettes à ≥ 15 px ; réponses loin des cartes ; espaces des milliers INSÉCABLES dans les films (« 2 795 »).

État : écrit le 16/12/2026 ; « Go, voix validées » de Frédéric le 16/12, sans retouche. Socle commité. Puis deux métiers trop rares remplacés à sa demande (22, 25), voix refaites.

Séries prévues : `margo-mu-cm2` (shorts) et `margo-mu-cm2-paysage`. YouTube : une paire par jour, du 29/12/2028 au 06/01/2029 (RÉSERVÉ le 16/12, après le go ; inscrit
dans `dates-youtube-reservees.md`). Dossiers R2 : `cm2/maths/ti-margo/<num>-cm2-<ep>/`, numéros 21 à 29.

| N° | Micro | Épisode | Paysage (métier) | Short | Bonnes réponses (paysage Q1, Q2 · short) | Date YouTube |
|---|---|---|---|---|---|---|
| 21 | `multiplication_table` | tables | Les tuiles de la tuilière | Les sauterelles | B, C · A | 29/12/2028 |
| 22 | `multiplication_mental` | multiplier-de-tete | Les perles de la bijoutière | Les pompes | C, A · B | 30/12/2028 |
| 23 | `multiplication_posee` | multiplication-posee | La route du goudronneur | Le colibri | A, B · C | 31/12/2028 |
| 24 | `multiplication_puissance_dix` | multiplier-10-100-1000 | Les écheveaux de la teinturière | Le ski | B, A · C | 01/01/2029 |
| 25 | `multiplication_decimale_posee` | multiplier-decimal | Les filets de l'épicière | Le triathlon | C, B · A | 02/01/2029 |
| 26 | `multiplication_probleme` | probleme-multiplication | Les poulets du rôtisseur | Les hippocampes | A, C · B | 03/01/2029 |
| 27 | `multiplication_defi` | multiplication-defi | La fibre de la câbleuse | Le badminton | B, C · A | 04/01/2029 |
| 28 | `calcul_multiplier_50` | multiplier-5-50 | Les couteaux de l'affûteur | Les chauves-souris | C, A · B | 05/01/2029 |
| 29 | `calcul_double_decimal` | double-decimal | La pâte du pizzaiolo | Le guépard | A, B · C | 06/01/2029 |

---

## 21 — `multiplication_table` — « Connaître les tables de multiplication »

### Paysage (≈ 1 min 30) — « Les tuiles de la tuilière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une tuilerie ; Maëlle, tablier de cuir et gants, démoule des tuiles d'argile rouge et les pose sur une grande claie de séchage. | Salut ! Maëlle est tuilière : elle moule des tuiles en argile, puis elle les fait sécher et cuire au four. Sur sa claie, les tuiles sont rangées en lignes. |
| 01-rangees | La claie : 7 rangées de 8 tuiles ; « 7 × 8 = 56 ». | Sept rangées de huit tuiles. Sept fois huit, cinquante-six tuiles, sans les compter une à une. |
| 02-astuce | « 5 × 8 = 40 » et « 2 × 8 = 16 » ; « 40 + 16 = 56 » ; puis « 8 × 7 = 7 × 8 ». | Si j'oublie, je découpe : cinq fois huit, quarante, plus deux fois huit, seize. Quarante plus seize, cinquante-six. Et huit fois sept, c'est pareil que sept fois huit. |
| 03-envers | « 9 × ? = 63 » ; puis « 9 × 7 = 63 ». | Une table se lit aussi à l'envers : neuf fois combien font soixante-trois ? Neuf fois sept. |
| 04-question | Une autre claie : 6 rangées de 9 tuiles ; « 6 × 9 = ? ». Choix A « 56 », B « 54 », C « 63 ». | Question ! Une autre claie a six rangées de neuf tuiles. Combien de tuiles ? A : cinquante-six. B : cinquante-quatre. C : soixante-trois. Mets pause, et choisis ! |
| 04b-reponse | « 5 × 9 = 45 » ; « 45 + 9 = 54 » ; sous A : « 7 × 8 » ; sous C : « 7 × 9 » ; le choix B s'éclaire. | Réponse B ! Cinq fois neuf, quarante-cinq, plus neuf : cinquante-quatre. A, c'est sept fois huit, et C sept fois neuf ! |
| 05-question | Le four : 48 tuiles en piles de 8 ; « ? × 8 = 48 ». Choix A « 7 », B « 8 », C « 6 ». | Question ! Maëlle met quarante-huit tuiles au four, en piles de huit. Combien de fois huit font quarante-huit ? A : sept. B : huit. C : six. Mets pause, et choisis ! |
| 05b-reponse | « 6 × 8 = 48 » : 6 piles ; sous A : « 7 × 8 = 56 » ; sous B : « 8 × 8 = 64 » ; le choix C s'éclaire. | Réponse C ! Six fois huit, quarante-huit : six piles. Sept fois huit ferait cinquante-six, et huit fois huit, soixante-quatre ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 7 × 8 = 56 » ; « 7 × 8 = 5 × 8 + 2 × 8 » ; « à l'envers : 9 × 7 = 63 ». | Sept fois huit, cinquante-six. Si j'oublie, je découpe : cinq fois huit, plus deux fois huit. Et une table se lit aussi à l'envers : neuf fois sept font soixante-trois. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les sauterelles »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une prairie ; Ti Margo accroupi, une loupe à la main ; des sauterelles sautent dans l'herbe ; « 6 pattes ». | Salut ! Une sauterelle a six pattes. Et dans ma prairie, il y en a plein ! |
| 01-question | 7 sauterelles alignées ; « 7 × 6 = ? ». Choix A « 42 », B « 48 », C « 36 ». | Question ! Sept sauterelles, six pattes chacune. Combien de pattes ? A : quarante-deux. B : quarante-huit. C : trente-six. Mets pause, et choisis ! |
| 01b-reponse | « 7 × 6 = 42 » ; sous B : « 8 × 6 » ; sous C : « 6 × 6 » ; le choix A s'éclaire. | Réponse A ! Sept fois six, quarante-deux pattes. B compte une sauterelle de trop, et C une de moins ! |
| 02-commentaire | « 9 sauterelles : ? pattes ». | À toi : combien de pattes pour neuf sauterelles ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 22 — `multiplication_mental` — « Multiplier mentalement »

### Paysage (≈ 1 min 30) — « Les perles de la bijoutière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier de bijoux ; Céline, loupe sur le front, enfile des perles de couleur sur un fil ; des colliers et des bracelets sur un présentoir. | Salut ! Céline est bijoutière : elle fabrique des colliers et des bracelets, perle après perle. Et elle calcule tout de tête ! |
| 01-decouper | Un large bracelet : 13 rangs de 24 perles ; « 24 × 13 » ; « 24 × 10 = 240 » ; « 24 × 3 = 72 » ; « 240 + 72 = 312 ». | Un large bracelet, c'est treize rangs de vingt-quatre perles. Je découpe treize : vingt-quatre fois dix, deux cent quarante ; vingt-quatre fois trois, soixante-douze. En tout, trois cent douze perles. |
| 02-fois9 | « 35 × 9 » ; « 35 × 10 = 350 » ; « 350 − 35 = 315 ». | Fois neuf ? Je fais fois dix, puis j'enlève une fois le nombre. Trente-cinq fois neuf : trois cent cinquante, moins trente-cinq, trois cent quinze. |
| 03-fois25 | « 4 × 25 = 100 » ; « 16 = 4 × 4 » ; « 25 × 16 = 4 × 100 = 400 ». | Fois vingt-cinq ? Quatre fois vingt-cinq font cent. Seize, c'est quatre fois quatre : vingt-cinq fois seize, c'est quatre fois cent, quatre cents. |
| 04-question | Une commande : 18 colliers, 9 perles rouges sur chacun ; « 18 × 9 = ? ». Choix A « 171 », B « 180 », C « 162 ». | Question ! Céline prépare dix-huit colliers, avec neuf perles rouges sur chacun. Combien de perles rouges ? A : cent soixante et onze. B : cent quatre-vingts. C : cent soixante-deux. Mets pause, et choisis ! |
| 04b-reponse | « 18 × 10 = 180 » ; « 180 − 18 = 162 » ; sous A : « − 9 au lieu de − 18 » ; sous B : « rien enlevé » ; le choix C s'éclaire. | Réponse C ! Dix-huit fois dix, cent quatre-vingts, moins dix-huit : cent soixante-deux. B oublie d'enlever, et A enlève neuf au lieu de dix-huit ! |
| 05-question | Un autre bracelet : 11 rangs de 32 petites perles ; « 32 × 11 = ? ». Choix A « 352 », B « 320 », C « 322 ». | Question ! Un autre bracelet : onze rangs de trente-deux petites perles. Combien de perles ? A : trois cent cinquante-deux. B : trois cent vingt. C : trois cent vingt-deux. Mets pause, et choisis ! |
| 05b-reponse | « 32 × 10 = 320 » ; « 320 + 32 = 352 » ; sous B : « rien ajouté » ; sous C : « + 2 au lieu de + 32 » ; le choix A s'éclaire. | Réponse A ! Trente-deux fois dix, trois cent vingt, plus trente-deux : trois cent cinquante-deux. B oublie d'ajouter, et C n'ajoute que deux ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 24 × 13 = 24 × 10 + 24 × 3 » ; « × 9 : × 10, puis − le nombre » ; « × 11 : × 10, puis + le nombre ». | De tête, je découpe : vingt-quatre fois treize, c'est vingt-quatre fois dix, plus vingt-quatre fois trois. Fois neuf, je fais fois dix et j'enlève le nombre ; fois onze, je fais fois dix et je l'ajoute. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les pompes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un tapis de sport ; Ti Margo, bandeau sur le front, fait des pompes ; « 25 pompes par jour » ; un calendrier « 12 jours ». | Salut ! Mon défi : vingt-cinq pompes par jour, pendant douze jours ! |
| 01-question | « 25 × 12 = ? ». Choix A « 250 », B « 300 », C « 275 ». | Question ! Combien de pompes en tout ? A : deux cent cinquante. B : trois cents. C : deux cent soixante-quinze. Mets pause, et choisis ! |
| 01b-reponse | « 4 × 25 = 100 » ; « 12 = 3 × 4 » ; « 3 × 100 = 300 » ; sous A : « 10 jours » ; sous C : « 11 jours » ; le choix B s'éclaire. | Réponse B ! Quatre fois vingt-cinq, cent. Douze jours, c'est trois fois quatre jours : trois fois cent, trois cents pompes ! A s'arrête à dix jours, et C à onze. |
| 02-commentaire | « 25 pompes × 20 jours = ? ». | À toi : et pendant vingt jours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 23 — `multiplication_posee` — « Poser une multiplication »

### Paysage (≈ 1 min 30) — « La route du goudronneur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une route en travaux ; Bastien, gilet orange, étale au râteau l'enrobé noir et fumant derrière la machine ; « 136 m par jour ». | Salut ! Bastien est goudronneur : il étale l'enrobé tout chaud qui fait le dessus des routes. Chaque jour, il en couvre cent trente-six mètres. |
| 01-poser | « 24 jours » ; « 136 × 24 » posé en colonnes, les unités sous les unités. | Le chantier dure vingt-quatre jours. Combien de mètres ? Je pose cent trente-six fois vingt-quatre, les unités sous les unités. |
| 02-ligne1 | Ligne 1 : « 136 × 4 = 544 », les retenues en petit et en rouge. | Première ligne : cent trente-six fois quatre, sans oublier les retenues. Cinq cent quarante-quatre. |
| 03-ligne2 | Ligne 2 : un « 0 » rouge sous les unités ; « 136 × 20 = 2 720 » ; puis « 544 + 2 720 = 3 264 ». | Deuxième ligne : le deux vaut deux dizaines, alors j'écris d'abord un zéro. Cent trente-six fois vingt, deux mille sept cent vingt. J'additionne : trois mille deux cent soixante-quatre mètres. |
| 04-question | Une autre route : « 215 m par jour », « 13 jours » ; « 215 × 13 = ? ». Choix A « 2 795 », B « 645 », C « 860 ». | Question ! Sur une autre route, Bastien couvre deux cent quinze mètres par jour, pendant treize jours. Combien de mètres ? A : deux mille sept cent quatre-vingt-quinze. B : six cent quarante-cinq. C : huit cent soixante. Mets pause, et choisis ! |
| 04b-reponse | La posée : « 215 × 3 = 645 », puis « 215 × 10 = 2 150 » avec son 0 rouge ; « 2 795 » ; sous B : « une seule ligne » ; sous C : « le 0 oublié » ; le choix A s'éclaire. | Réponse A ! Deux cent quinze fois trois, six cent quarante-cinq. Puis le zéro, et deux cent quinze fois dix, deux mille cent cinquante. En tout, deux mille sept cent quatre-vingt-quinze. B oublie la deuxième ligne, et C oublie le zéro ! |
| 05-question | Six cours d'école de « 307 m² » chacune ; « 307 × 6 = ? ». Choix A « 1 802 », B « 1 842 », C « 222 ». | Question ! Bastien goudronne six cours d'école de trois cent sept mètres carrés chacune. Combien de mètres carrés en tout ? A : mille huit cent deux. B : mille huit cent quarante-deux. C : deux cent vingt-deux. Mets pause, et choisis ! |
| 05b-reponse | « 307 × 6 » posé : « 6 × 7 = 42 : je pose 2, je retiens 4 » ; « 6 × 0 = 0, + 4 = 4 » ; « 6 × 3 = 18 » ; « 1 842 » ; sous A : « la retenue oubliée » ; sous C : « le 0 sauté » ; le choix B s'éclaire. | Réponse B ! Six fois sept, quarante-deux : je pose deux, je retiens quatre. Six fois zéro, zéro, plus la retenue : quatre. Six fois trois, dix-huit. Mille huit cent quarante-deux ! A oublie la retenue, et C saute le zéro ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. les unités sous les unités » ; « 2. une ligne par chiffre du bas, avec les retenues » ; « 3. pour les dizaines, d'abord un 0 ». | Pour poser une multiplication, j'aligne les unités. Une ligne par chiffre du bas, sans oublier les retenues. Pour le chiffre des dizaines, j'écris d'abord un zéro, puis j'additionne les lignes. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le colibri »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une fleur rouge ; un colibri vert, immobile en l'air, ailes floues ; Ti Margo l'observe, bouche bée ; « 53 battements par seconde ». | Salut ! Un colibri bat des ailes cinquante-trois fois par seconde. Si vite qu'on ne les voit pas ! |
| 01-question | « 24 secondes » ; « 53 × 24 = ? ». Choix A « 1 262 », B « 318 », C « 1 272 ». | Question ! Il reste vingt-quatre secondes devant ma fleur. Combien de battements d'ailes ? A : mille deux cent soixante-deux. B : trois cent dix-huit. C : mille deux cent soixante-douze. Mets pause, et choisis ! |
| 01b-reponse | « 53 × 4 = 212 » ; « 53 × 20 = 1 060 » ; « 212 + 1 060 = 1 272 » ; sous A : « une retenue oubliée » ; sous B : « le 0 oublié » ; le choix C s'éclaire. | Réponse C ! Cinquante-trois fois quatre, deux cent douze. Cinquante-trois fois vingt, mille soixante. En tout, mille deux cent soixante-douze ! B oublie le zéro, et A une retenue. |
| 02-commentaire | « 53 × 10 = ? ». | À toi : combien de battements en dix secondes ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 24 — `multiplication_puissance_dix` — « Multiplier par 10, 100 ou 1 000 »

### Paysage (≈ 1 min 30) — « Les écheveaux de la teinturière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un atelier aux grandes cuves colorées ; Inès, tablier taché de bleu, plonge des écheveaux de laine dans une cuve et les suspend à sécher ; « 1 écheveau : 48 m ». | Salut ! Inès est teinturière : elle plonge la laine blanche dans ses cuves et la ressort bleue, rouge ou jaune. Un écheveau, c'est un gros paquet de fil : chacun mesure quarante-huit mètres. |
| 01-fois10 | Le tableau « dizaines de mille · milliers · centaines · dizaines · unités » : « 48 » ; chaque chiffre monte d'une colonne : « 480 » ; « 48 × 10 = 480 ». | Dix écheveaux ? Quarante-huit fois dix. Chaque chiffre devient dix fois plus grand : il monte d'une colonne. Quatre cent quatre-vingts mètres. |
| 02-fois100-1000 | « 48 × 100 = 4 800 » (deux colonnes) ; « 48 × 1 000 = 48 000 » (trois colonnes). | Fois cent, chaque chiffre monte de deux colonnes : quatre mille huit cents. Fois mille, de trois colonnes : quarante-huit mille. |
| 03-decimal | « 1 cuve : 2,35 kg de poudre » ; le tableau avec la virgule fixe : « 2,35 × 10 = 23,5 » ; « 2,35 × 100 = 235 ». | Avec un décimal, c'est pareil. Une cuve demande deux virgule trente-cinq kilos de poudre de couleur. Fois dix, vingt-trois virgule cinq ; fois cent, deux cent trente-cinq. La virgule ne bouge pas : ce sont les chiffres qui montent. |
| 04-question | « 1 écheveau : 0,25 kg » ; « 0,25 × 100 = ? ». Choix A « 2,5 », B « 25 », C « 0,0025 ». | Question ! Un écheveau pèse zéro virgule vingt-cinq kilo. Combien pèsent cent écheveaux ? A : deux virgule cinq. B : vingt-cinq. C : zéro virgule zéro zéro vingt-cinq. Mets pause, et choisis ! |
| 04b-reponse | Le tableau : « 0,25 » ; les chiffres montent de deux colonnes : « 25 » ; sous A : « une seule colonne » ; sous C : « divisé, pas multiplié » ; le choix B s'éclaire. | Réponse B ! Fois cent, chaque chiffre monte de deux colonnes : zéro virgule vingt-cinq devient vingt-cinq. A ne monte que d'une colonne, et C divise au lieu de multiplier ! |
| 05-question | « 1 000 rubans de 3,7 m » ; « 3,7 × 1 000 = ? ». Choix A « 3 700 », B « 370 », C « 37 000 ». | Question ! Pour une grande commande, Inès teint mille rubans de trois virgule sept mètres. Combien de mètres en tout ? A : trois mille sept cents. B : trois cent soixante-dix. C : trente-sept mille. Mets pause, et choisis ! |
| 05b-reponse | Le tableau : « 3,7 » → « 3 700 » (trois colonnes ; deux 0 remplissent les places vides) ; sous B : « × 100 » ; sous C : « × 10 000 » ; le choix A s'éclaire. | Réponse A ! Fois mille, chaque chiffre monte de trois colonnes : le trois va aux milliers, le sept aux centaines, et des zéros remplissent les places vides. Trois mille sept cents ! B multiplie par cent, et C par dix mille ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « × 10 : chaque chiffre monte d'1 colonne ; × 100 : de 2 ; × 1 000 : de 3 » ; « 48 × 100 = 4 800 » ; « 2,35 × 10 = 23,5 ». | Fois dix, chaque chiffre monte d'une colonne ; fois cent, de deux ; fois mille, de trois. Quarante-huit fois cent, quatre mille huit cents. Deux virgule trente-cinq fois dix, vingt-trois virgule cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le ski »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une piste enneigée ; Ti Margo, combinaison et bonnet, descend à skis ; un panneau « piste : 2,35 km ». | Salut ! Ma piste de ski préférée mesure deux virgule trente-cinq kilomètres. |
| 01-question | « 10 descentes » ; « 2,35 × 10 = ? ». Choix A « 2,350 », B « 235 », C « 23,5 ». | Question ! Aujourd'hui, je la descends dix fois. Combien de kilomètres ? A : deux virgule trois cent cinquante. B : deux cent trente-cinq. C : vingt-trois virgule cinq. Mets pause, et choisis ! |
| 01b-reponse | Le tableau : « 2,35 » → « 23,5 » ; sous A : « un 0 au bout ne change rien » ; sous B : « × 100 » ; le choix C s'éclaire. | Réponse C ! Fois dix, chaque chiffre monte d'une colonne : vingt-trois virgule cinq kilomètres. A ajoute un zéro au bout, et ça ne change rien ; B multiplie par cent ! |
| 02-commentaire | « 100 descentes = ? km ». | À toi : et en cent descentes, sur toute la saison ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 25 — `multiplication_decimale_posee` — « Poser une multiplication d'un décimal par un entier »

### Paysage (≈ 1 min 30) — « Les filets de l'épicière »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une petite épicerie ; des cageots de fruits ; Sarah, tablier vert, remplit des filets d'oranges et les pose sur la balance. | Salut ! Sarah est épicière : elle range les rayons, pèse les fruits et sert les clients. Ce matin, elle remplit des filets d'oranges. |
| 01-poser | « 1 filet : 2,75 kg » ; « 6 filets : 2,75 × 6 » posé, la virgule en couleur. | Un filet pèse deux virgule soixante-quinze kilos. Six filets ? Je pose deux virgule soixante-quinze fois six. |
| 02-sans-virgule | La virgule s'efface : « 275 × 6 = 1 650 ». | Je calcule d'abord sans la virgule : deux cent soixante-quinze fois six, mille six cent cinquante. |
| 03-virgule | « 2,75 : 2 chiffres après la virgule » ; « 16,50 » ; « 16,50 = 16,5 kg ». | Deux virgule soixante-quinze a deux chiffres après la virgule : le résultat aussi. Seize virgule cinquante, c'est seize virgule cinq kilos. |
| 04-question | « 1 gros filet : 3,4 kg » ; « 3,4 × 8 = ? ». Choix A « 272 », B « 2,72 », C « 27,2 ». | Question ! Un gros filet pèse trois virgule quatre kilos. Combien pèsent huit gros filets ? A : deux cent soixante-douze. B : deux virgule soixante-douze. C : vingt-sept virgule deux. Mets pause, et choisis ! |
| 04b-reponse | « 34 × 8 = 272 » ; « 3,4 : 1 chiffre après la virgule » → « 27,2 » ; sous A : « virgule oubliée » ; sous B : « 2 chiffres après la virgule » ; le choix C s'éclaire. | Réponse C ! Trente-quatre fois huit, deux cent soixante-douze. Trois virgule quatre a un seul chiffre après la virgule : vingt-sept virgule deux kilos. A oublie la virgule, et B met deux chiffres après ! |
| 05-question | « 7 kg de cerises à 4,65 € le kilo » ; « 4,65 × 7 = ? ». Choix A « 28,25 », B « 32,55 », C « 3,255 ». | Question ! Sarah vend sept kilos de cerises à un restaurant, à quatre virgule soixante-cinq euros le kilo. Combien le restaurant paie-t-il ? A : vingt-huit virgule vingt-cinq. B : trente-deux virgule cinquante-cinq. C : trois virgule deux cent cinquante-cinq. Mets pause, et choisis ! |
| 05b-reponse | « 465 × 7 » posé, retenues en rouge : « 3 255 » ; « 2 chiffres après la virgule » → « 32,55 € » ; sous A : « retenues oubliées » ; sous C : « virgule trop tôt » ; le choix B s'éclaire. | Réponse B ! Quatre cent soixante-cinq fois sept, avec les retenues : trois mille deux cent cinquante-cinq. Deux chiffres après la virgule : trente-deux virgule cinquante-cinq euros. A oublie les retenues, et C met la virgule trop tôt ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je calcule sans la virgule » ; « 2. autant de chiffres après la virgule que dans le décimal » ; « 2,75 × 6 = 16,5 ». | Pour multiplier un décimal par un entier, je calcule d'abord sans la virgule. Puis je mets au résultat autant de chiffres après la virgule que dans le décimal. Deux virgule soixante-quinze fois six, seize virgule cinq. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le triathlon »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Ti Margo à vélo, dossard dans le dos, pendant un triathlon ; un panneau « 1 tour : 4,35 km ». | Salut ! Au triathlon, le vélo se fait en tours de circuit. Un tour mesure quatre virgule trente-cinq kilomètres. |
| 01-question | « 6 tours » ; « 4,35 × 6 = ? ». Choix A « 26,1 », B « 261 », C « 2,61 ». | Question ! Je fais six tours. Combien de kilomètres ? A : vingt-six virgule un. B : deux cent soixante et un. C : deux virgule soixante et un. Mets pause, et choisis ! |
| 01b-reponse | « 435 × 6 = 2 610 » ; « 2 chiffres après la virgule » → « 26,10 = 26,1 » ; sous B : « virgule oubliée » ; sous C : « virgule trop tôt » ; le choix A s'éclaire. | Réponse A ! Quatre cent trente-cinq fois six, deux mille six cent dix. Deux chiffres après la virgule : vingt-six virgule dix, c'est vingt-six virgule un ! B oublie la virgule, et C la met trop tôt. |
| 02-commentaire | « 4,35 × 3 = ? ». | À toi : combien de kilomètres en trois tours ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 26 — `multiplication_probleme` — « Utiliser la multiplication dans un problème »

### Paysage (≈ 1 min 30) — « Les poulets du rôtisseur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un marché ; une rôtissoire aux broches qui tournent, des poulets dorés ; Karim, tablier et toque, arrose les poulets. | Salut ! Karim est rôtisseur : sur le marché, il fait rôtir des poulets sur de longues broches qui tournent. |
| 01-groupes | La rôtissoire : 7 broches de 6 poulets ; « 7 × 6 = 42 ». | Sa rôtissoire a sept broches, et chaque broche porte six poulets. Le même nombre sur chaque broche : je multiplie. Sept fois six, quarante-deux poulets. |
| 02-mots | Les mots « chaque », « chacun », « fois plus » en couleur. | Les mots « chaque », « chacun » ou « fois plus » annoncent souvent une multiplication. |
| 03-piege | « 7 + 6 = 13 ? » barré. | Attention : on n'ajoute pas les broches et les poulets ! Treize, ça ne veut rien dire. |
| 04-question | « mardi : 24 poulets » ; « samedi : 3 fois plus ». Choix A « 72 », B « 8 », C « 27 ». | Question ! Mardi, Karim vend vingt-quatre poulets. Samedi, il en vend trois fois plus. Combien de poulets samedi ? A : soixante-douze. B : huit. C : vingt-sept. Mets pause, et choisis ! |
| 04b-reponse | « 3 fois plus : 24 × 3 = 72 » ; sous B : « divisé » ; sous C : « 24 + 3 » ; le choix A s'éclaire. | Réponse A ! Trois fois plus, c'est fois trois : vingt-quatre fois trois, soixante-douze. B divise, et C ajoute trois ! |
| 05-question | « 1 poulet : 12 € » ; « dimanche : 35 poulets ». Choix A « 350 », B « 47 », C « 420 ». | Question ! Un poulet coûte douze euros. Dimanche, Karim en vend trente-cinq. Combien d'euros reçoit-il ? A : trois cent cinquante. B : quarante-sept. C : quatre cent vingt. Mets pause, et choisis ! |
| 05b-reponse | « 35 × 12 = 35 × 10 + 35 × 2 = 350 + 70 = 420 » ; sous A : « × 10 seulement » ; sous B : « 35 + 12 » ; le choix C s'éclaire. | Réponse C ! Prix d'un poulet fois nombre de poulets : trente-cinq fois douze. Trente-cinq fois dix, trois cent cinquante, plus trente-cinq fois deux, soixante-dix : quatre cent vingt euros. A s'arrête à fois dix, et B ajoute au lieu de multiplier ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « même nombre dans chaque groupe → × » ; « 3 fois plus → × 3 » ; « prix total = prix d'un objet × nombre d'objets ». | Le même nombre dans chaque groupe : je multiplie. Trois fois plus, c'est fois trois. Et le prix total, c'est le prix d'un objet fois le nombre d'objets. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les hippocampes »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un herbier sous la mer ; des hippocampes accrochés aux algues par la queue ; Ti Margo, masque et tuba. | Salut ! Chez les hippocampes, c'est le papa qui porte les bébés, dans une poche sur son ventre ! |
| 01-question | « 4 papas » ; « 150 bébés chacun ». Choix A « 154 », B « 600 », C « 450 ». | Question ! Quatre papas hippocampes portent chacun cent cinquante bébés. Combien de bébés en tout ? A : cent cinquante-quatre. B : six cents. C : quatre cent cinquante. Mets pause, et choisis ! |
| 01b-reponse | « chacun → × » ; « 150 × 4 = 600 » ; sous A : « 150 + 4 » ; sous C : « 150 × 3 » ; le choix B s'éclaire. | Réponse B ! « Chacun » : je multiplie. Cent cinquante fois quatre, six cents bébés ! A ajoute, et C oublie un papa. |
| 02-commentaire | « 6 papas × 150 bébés = ? ». | À toi : et avec six papas ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 27 — `multiplication_defi` — « Résoudre un défi de multiplication »

### Paysage (≈ 1 min 30) — « La fibre de la câbleuse »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un immeuble en travaux ; Elsa, casque et harnais, tire un long câble de fibre vers les étages ; une grosse bobine à ses pieds. | Salut ! Elsa est câbleuse : elle tire les câbles de fibre dans les immeubles, jusqu'à chaque appartement. Aujourd'hui, un défi en deux étapes ! |
| 01-etape1 | L'immeuble : 9 étages de 4 appartements ; « 9 × 4 = 36 appartements ». | L'immeuble a neuf étages, et quatre appartements par étage. Neuf fois quatre : trente-six appartements. |
| 02-etape2 | « 1 appartement : 15 m » ; « 36 × 15 = 36 × 10 + 36 × 5 = 360 + 180 = 540 m ». | Pour chaque appartement, il faut quinze mètres de câble. Trente-six fois quinze : trente-six fois dix, trois cent soixante, plus trente-six fois cinq, cent quatre-vingts. Cinq cent quarante mètres. |
| 03-verifier | La bobine : « 600 m » ; « 600 − 540 = 60 m de reste ». | Sa bobine en contient six cents mètres : assez ! Il en restera soixante. |
| 04-question | Un autre immeuble : « 6 étages de 5 appartements » ; « 12 m par appartement ». Choix A « 72 », B « 360 », C « 23 ». | Question ! Un autre immeuble : six étages de cinq appartements, et douze mètres de câble par appartement. Combien de mètres ? A : soixante-douze. B : trois cent soixante. C : vingt-trois. Mets pause, et choisis ! |
| 04b-reponse | « 6 × 5 = 30 appartements » ; « 30 × 12 = 360 m » ; sous A : « 6 × 12 : étape 1 oubliée » ; sous C : « 6 + 5 + 12 » ; le choix B s'éclaire. | Réponse B ! D'abord les appartements : six fois cinq, trente. Puis le câble : trente fois douze, trois cent soixante mètres. A oublie la première étape, et C additionne tout ! |
| 05-question | « 8 cartons de 25 boîtiers » ; « déjà posés : 130 ». Choix A « 200 », B « 33 », C « 70 ». | Question ! Elsa a huit cartons de vingt-cinq boîtiers. Elle en a déjà posé cent trente. Combien lui en reste-t-il ? A : deux cents. B : trente-trois. C : soixante-dix. Mets pause, et choisis ! |
| 05b-reponse | « 8 × 25 = 200 » ; « 200 − 130 = 70 » ; sous A : « étape 2 oubliée » ; sous B : « 8 + 25 » ; le choix C s'éclaire. | Réponse C ! Huit fois vingt-cinq, deux cents boîtiers. Elle en a posé cent trente : deux cents moins cent trente, soixante-dix. A s'arrête à la première étape, et B additionne au lieu de multiplier ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « 1. je découpe le défi en étapes » ; « 2. je multiplie les groupes égaux » ; « 3. je vérifie que la réponse a du sens ». | Pour un défi, je découpe en étapes : d'abord les groupes égaux, que je multiplie, puis la suite du calcul. Et je vérifie que la réponse a du sens. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le badminton »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Un gymnase ; Ti Margo, raquette à la main, devant des boîtes de volants ; « 14 boîtes de 12 volants ». | Salut ! Pour le tournoi de badminton, le club a quatorze boîtes de douze volants. |
| 01-question | « 9 volants abîmés ». Choix A « 159 », B « 168 », C « 17 ». | Question ! Neuf volants sont abîmés. Combien de bons volants reste-t-il ? A : cent cinquante-neuf. B : cent soixante-huit. C : dix-sept. Mets pause, et choisis ! |
| 01b-reponse | « 14 × 12 = 168 » ; « 168 − 9 = 159 » ; sous B : « étape 2 oubliée » ; sous C : « 14 + 12 − 9 » ; le choix A s'éclaire. | Réponse A ! Quatorze fois douze, cent soixante-huit volants. Moins les neuf abîmés : cent cinquante-neuf ! B oublie d'enlever, et C additionne au lieu de multiplier. |
| 02-commentaire | « 10 boîtes de 12 ; 5 abîmés ». | À toi : dix boîtes de douze volants, et cinq abîmés. Combien de bons volants ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 28 — `calcul_multiplier_50` — « Multiplier par 5 ou par 50 »

### Paysage (≈ 1 min 30) — « Les couteaux de l'affûteur »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une camionnette-atelier ; Théo, tablier de cuir et lunettes, aiguise un couteau sur une meule qui fait des étincelles. | Salut ! Théo est affûteur : il passe chez les cuisiniers et les bouchers pour aiguiser leurs couteaux sur sa meule. |
| 01-fois5 | « 1 couteau : 5 € » ; « 36 × 5 » ; « 36 × 10 = 360 » ; « 360 ÷ 2 = 180 ». | Il prend cinq euros par couteau. Pour trente-six couteaux : trente-six fois cinq. Astuce : fois dix, puis la moitié. Trente-six fois dix, trois cent soixante ; la moitié, cent quatre-vingts euros. |
| 02-pourquoi | « 5 = 10 ÷ 2 » ; une barre de 10 parts, la moitié coloriée. | Pourquoi ? Cinq, c'est la moitié de dix : fois cinq, c'est la moitié de fois dix. |
| 03-fois50 | « 1 lame de tondeuse : 50 € » ; « 14 × 50 » ; « 14 × 100 = 1 400 » ; « 1 400 ÷ 2 = 700 ». | Fois cinquante ? Fois cent, puis la moitié. Une lame de tondeuse coûte cinquante euros à affûter. Quatorze lames : quatorze fois cent, mille quatre cents ; la moitié, sept cents euros. |
| 04-question | « 48 couteaux à 5 € » ; « 48 × 5 = ? ». Choix A « 480 », B « 53 », C « 240 ». | Question ! Une grande cuisine lui confie quarante-huit couteaux, à cinq euros l'un. Combien d'euros ? A : quatre cent quatre-vingts. B : cinquante-trois. C : deux cent quarante. Mets pause, et choisis ! |
| 04b-reponse | « 48 × 10 = 480 » ; « 480 ÷ 2 = 240 » ; sous A : « la moitié oubliée » ; sous B : « 48 + 5 » ; le choix C s'éclaire. | Réponse C ! Quarante-huit fois dix, quatre cent quatre-vingts ; la moitié, deux cent quarante euros. A oublie de prendre la moitié, et B ajoute cinq ! |
| 05-question | « 1 pierre à aiguiser : 1,4 kg » ; « 50 pierres » ; « 1,4 × 50 = ? ». Choix A « 70 », B « 140 », C « 7 ». | Question ! Une pierre à aiguiser pèse un virgule quatre kilo. Théo en commande cinquante. Combien de kilos ? A : soixante-dix. B : cent quarante. C : sept. Mets pause, et choisis ! |
| 05b-reponse | « 1,4 × 100 = 140 » ; « 140 ÷ 2 = 70 » ; sous B : « la moitié oubliée » ; sous C : « × 5, pas × 50 » ; le choix A s'éclaire. | Réponse A ! Un virgule quatre fois cent, cent quarante ; la moitié, soixante-dix kilos. B oublie la moitié, et C multiplie par cinq au lieu de cinquante ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « × 5 : × 10, puis la moitié » ; « × 50 : × 100, puis la moitié » ; « 36 × 5 = 180 ». | Fois cinq, c'est fois dix, puis la moitié. Fois cinquante, c'est fois cent, puis la moitié. Trente-six fois cinq, cent quatre-vingts. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Les chauves-souris »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | La nuit, sous un grand arbre ; des chauves-souris volent ; Ti Margo, lampe frontale ; « 1 chauve-souris : 50 moustiques par heure ». | Salut ! Une chauve-souris peut manger cinquante moustiques en une heure. Merci, les chauves-souris ! |
| 01-question | « 36 chauves-souris » ; « 36 × 50 = ? ». Choix A « 86 », B « 1 800 », C « 180 ». | Question ! Trente-six chauves-souris chassent pendant une heure. Combien de moustiques mangent-elles ? A : quatre-vingt-six. B : mille huit cents. C : cent quatre-vingts. Mets pause, et choisis ! |
| 01b-reponse | « 36 × 100 = 3 600 » ; « 3 600 ÷ 2 = 1 800 » ; sous A : « 36 + 50 » ; sous C : « × 5, pas × 50 » ; le choix B s'éclaire. | Réponse B ! Trente-six fois cent, trois mille six cents ; la moitié, mille huit cents moustiques ! A ajoute, et C multiplie par cinq. |
| 02-commentaire | « 24 × 50 = ? ». | À toi : et avec vingt-quatre chauves-souris ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

---

## 29 — `calcul_double_decimal` — « Calculer le double d'un décimal »

### Paysage (≈ 1 min 30) — « La pâte du pizzaiolo »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une pizzeria ; Luca, tablier blanc, pétrit une grosse boule de pâte sur un plan de travail fariné ; un four à bois rougeoie. | Salut ! Luca est pizzaiolo : il pétrit la pâte, l'étale à la main et cuit les pizzas dans son four à bois. Ce soir, il y a deux fois plus de clients : il double sa recette ! |
| 01-double | « farine : 1,35 kg » ; « 1 × 2 = 2 » ; « 0,35 × 2 = 0,70 » ; « 2 + 0,70 = 2,7 ». | Farine : un virgule trente-cinq kilo. Le double, c'est fois deux. Je double la partie entière : un fois deux, deux. Puis la partie après la virgule : zéro virgule trente-cinq fois deux, zéro virgule soixante-dix. Deux virgule sept kilos. |
| 02-retenue | « eau : 0,85 L » ; « 0,85 × 2 = 1,7 » ; « 10 dixièmes = 1 unité ». | Eau : zéro virgule quatre-vingt-cinq litre. Le double : un virgule sept. Attention : dix dixièmes font une unité, la partie entière grandit ! |
| 03-ajouter | « double = le nombre + le nombre » ; « 1,35 + 1,35 = 2,7 ». | Le double, c'est aussi le nombre ajouté à lui-même : un virgule trente-cinq plus un virgule trente-cinq, deux virgule sept. |
| 04-question | « tomates : 2,6 kg » ; « double : ? ». Choix A « 5,2 », B « 4,12 », C « 4,6 ». | Question ! Pour la sauce, la recette demande deux virgule six kilos de tomates. Combien en faut-il pour la recette doublée ? A : cinq virgule deux. B : quatre virgule douze. C : quatre virgule six. Mets pause, et choisis ! |
| 04b-reponse | « 2 × 2 = 4 » ; « 0,6 × 2 = 1,2 » ; « 4 + 1,2 = 5,2 » ; sous B : « 12 dixièmes = 1,2 » ; sous C : « partie entière seule » ; le choix A s'éclaire. | Réponse A ! Deux fois deux, quatre. Zéro virgule six fois deux, un virgule deux : douze dixièmes, c'est une unité et deux dixièmes. Quatre plus un virgule deux, cinq virgule deux kilos. B oublie que dix dixièmes font une unité, et C ne double que la partie entière ! |
| 05-question | « ce soir : 7,4 kg de farine = le double d'hier » ; « hier : ? ». Choix A « 14,8 », B « 3,7 », C « 5,4 ». | Question ! Ce soir, Luca a utilisé sept virgule quatre kilos de farine : le double d'hier. Combien de farine hier ? A : quatorze virgule huit. B : trois virgule sept. C : cinq virgule quatre. Mets pause, et choisis ! |
| 05b-reponse | « hier = la moitié de ce soir » ; « 3,7 × 2 = 7,4 » ; sous A : « doublé encore » ; sous C : « − 2 au lieu de la moitié » ; le choix B s'éclaire. | Réponse B ! Hier, c'est la moitié de ce soir : trois virgule sept, car trois virgule sept fois deux font sept virgule quatre. A double encore, et C enlève deux au lieu de prendre la moitié ! |
| 06-appris | « Ce que tu as appris », en haut, centré ; « le double : × 2 » ; « je double la partie entière, puis la partie après la virgule » ; « 10 dixièmes = 1 unité : 0,6 × 2 = 1,2 ». | Le double, c'est fois deux. Je double la partie entière, puis la partie après la virgule. Et dix dixièmes font une unité : zéro virgule six fois deux, un virgule deux. |
| 07-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |

### Short (≈ 45 s) — « Le guépard »
| Clé | Image | Voix |
|---|---|---|
| 00-accroche | Une savane ; un guépard bondit en pleine course ; Ti Margo, jumelles, sur un rocher ; « 1 foulée : 6,7 m ». | Salut ! Le guépard est l'animal le plus rapide sur terre. Une seule de ses foulées mesure six virgule sept mètres ! |
| 01-question | « 2 foulées : 6,7 × 2 = ? ». Choix A « 12,7 », B « 12,14 », C « 13,4 ». | Question ! Combien mesurent deux foulées ? A : douze virgule sept. B : douze virgule quatorze. C : treize virgule quatre. Mets pause, et choisis ! |
| 01b-reponse | « 6 × 2 = 12 » ; « 0,7 × 2 = 1,4 » ; « 12 + 1,4 = 13,4 » ; sous A : « partie entière seule » ; sous B : « 14 dixièmes = 1,4 » ; le choix C s'éclaire. | Réponse C ! Six fois deux, douze. Zéro virgule sept fois deux, un virgule quatre. Douze plus un virgule quatre, treize virgule quatre mètres ! A ne double que la partie entière, et B oublie que dix dixièmes font une unité. |
| 02-commentaire | « 1 foulée : 7,8 m ; le double ? ». | À toi : une autre foulée mesure sept virgule huit mètres. Quel est son double ? Réponds en commentaire ! |
| 03-abonne | Écran de fin. | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! |
