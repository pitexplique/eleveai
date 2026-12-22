# PLAN — La GRANDE SECTION sur EleveAI (maths), 15/12/2026

> Un PLAN, rien de produit. Aucune banque, aucune vidéo, aucune fiche n'est écrite tant que Frédéric n'a pas validé.
> ⛔ La priorité du poste reste de FINIR CP → 6e (CE2 lot 6 en cours). La GS vient ensuite.

## ⏳ État (15/12/2026, après le « lance » de Frédéric)
- ✅ **Socle code** : classe `gs` (catalogue, chargeurs, `combinaisons.ts`), son d'office, rangée 1 → 10 (`boutonsNombresDirects`), **réponses en images** (`choixDessins` : le bouton montre le dessin, la voix dit son nom sans « Réponse A »), nouveau dessin `constellation` (doigts des deux mains, dé).
- ✅ **Notion pilote « Les quantités jusqu'à 10 »** : 13 micros, 38 gabarits (★1/★2/★3 = 4 ans / 5 ans / « voire au-delà »), `lib/tutor-v4/questionBank/gs/maths/quantite.bank.ts`. 19 000 tirages sans erreur, `tsc` propre, `scripts/verifier-combinaisons-coach.ts` ✅.
- ⚠️ **Pas encore vu dans le vrai coach** : 2,7 Go de mémoire libre, donc pas de serveur Next. Les dessins ont été vérifiés sur une planche statique (le vrai code des dessins).
- Adresse d'essai (pas dans les menus) : `/coach/serie?classe=gs&matiere=maths`.
- Reste à faire : essai dans le coach, puis avec un enfant de GS ; ensuite la voix enregistrée, les gestes toucher/glisser/barrer, et les 9 autres notions.

- ⏳ **Vidéos Ti Margo (16/12)** : lots 1 à 3 faits (épisodes 01-13 : `quantite`, `comparer`, `comptine`), au coach. Lot 4 validé, films en cours (14-23 : `composition`, `rang`), script `manim/SCRIPTS-ti-margo-gs-composition-rang.md`. Lot 5 validé, voix enregistrées, films à écrire (24-31 : `probleme`, `partage`), script `manim/SCRIPTS-ti-margo-gs-probleme-partage.md`. Ensuite : `formes`, `grandeurs`.

## ⭐ Découpage final : 12 notions de 3 à 7 micros (15/12, « lance tout le coach de GS »)
Frédéric : « de 3 à 7 micros maximum », puis « as-tu mis une section durée et date ? ». Les identifiants des micros du §3 restent ; trois micros ajoutées pour le temps (BO « à partir de 5 ans » : énoncer la date, nommer les mois, connaitre les saisons, comparer des durées). Les 3 micros 🖐️ restent hors du coach.

| Notion (id) | Micros |
|---|---|
| Voir et compter jusqu'à 10 (`quantite`) | voir, denombrer, enumerer, constituer, doigts, associer, chiffres (7) |
| Comparer des quantités (`comparer`) | meme_nombre, plus_moins, autant, comparer, ranger (5) |
| La comptine des nombres (`comptine`) | apres, rebours, deux, un_de_plus (4) |
| Composer les nombres (`composition`) | composer, decomposer, cinq, doubles, surcompter (5) |
| Le rang et la bande numérique (`rang`) | premier_dernier, compter, sens, bande, avancer (5) |
| Ajouter et enlever (`probleme`) | reunion, ajout, retrait, manque, ecart (5) |
| Partager et grouper (`partage`) | groupement, partage, depart (3) |
| Les formes (`formes`) | pareille, trier, classer, nommer, assembler (5) |
| Longueurs et masses (`grandeurs`) | longueur comparer, ranger, temoin ; masse balance, ranger, pareil (6) |
| Les motifs (`motifs`) | continuer, cache, intrus, evolutif, meme_regle, sonore (6) |
| Se repérer dans l'espace (`reperes`) | position, gauche_droite, fleches (3) |
| Le temps : dates et durées (`temps`) | ordre, jours, **date**, **mois** (et saisons), **duree** (5) |

**59 micros dans le coach.** Une notion sans banque reste cachée (`lib/tutor-v4/knowledge/maths/gs/actives.ts`). Chaque notion sera vérifiée par une maîtresse de GS (Frédéric, 15/12).

## 0. D'où vient ce plan

- **La référence, c'est le BO français, pas IXL** (Frédéric, 15/12 : « on doit pas faire un copier-coller, on va devoir s'appuyer sur le bulletin officiel français »).
  Texte lu : *Programme d'enseignement de l'école maternelle, version consolidée* (Eduscol, PDF de 63 pages), partie « L'acquisition des premiers outils mathématiques », pages 35 à 51.
  Ce programme de maths a été publié au **BO n° 41 du 31 octobre 2024** (arrêté du 22/10/2024) et s'applique depuis la rentrée 2025.
  D'après Sésames (non vérifié dans le texte de l'arrêté), le programme complet de maternelle de la rentrée 2026 (BO n° 19 du 7 mai 2026) reprend la partie maths de 2024 par renvoi.
  La colonne qui compte pour nous est **« À partir de 5 ans ou dès que les apprentissages précédents ont pu être observés »**.
- Présentation académique qui reprend les tableaux : IEN Nanterre 2, « Programme de mathématiques cycle 1, rentrée 2025 ».
- IXL France, page « Réussir ma GS » (fr.ixl.com/maths/gs) : 66 compétences en 18 catégories. Elle sert seulement **à comparer**, voir §7.
- Code regardé : le rangement du CP (`lib/tutor-v4/knowledge/maths/cp/`, `lib/tutor-v4/questionBank/cp/maths/`, `lib/fiches-exercices/maths-cp-*.tsx`, `prototypes/ti-margo/`, coach sonore dans `app/coach/serie/`).

## 1. Ce que dit le BO pour la GS : les limites à ne jamais dépasser

Le programme a **cinq thématiques** : Découvrir les nombres (la quantité, puis le rang), Utiliser les nombres pour résoudre des problèmes, Explorer les solides et les formes planes, Explorer des grandeurs (la longueur, la masse), Se familiariser avec les motifs organisés.
Le **repérage dans l'espace et le temps** forme un autre domaine (« Se repérer dans le temps et l'espace »). On en prend seulement ce qui prépare les maths du CP (positions, gauche-droite, flèches sur un quadrillage, ordre des étapes).

| Sujet | Limite en GS (BO) |
|---|---|
| Dénombrer, constituer une collection | jusqu'à **10**, « voire au-delà » |
| Écrire les chiffres | de 1 à **10** |
| Comptine | jusqu'à **30**, aussi en partant d'un autre nombre que 1 ; à rebours de **10 à 1** ; de 2 en 2 jusqu'à **20** |
| Composer, décomposer | nombres **≤ 10** ; doubles 2+2, 3+3, 4+4, 5+5 (dits « deux et deux font quatre ») |
| Calcul | **surcompter** à partir du plus grand, décompter ; **aucun signe + ni =** (ils arrivent au CP) |
| Zéro | **pas trop tôt** ; il peut apparaître dans un problème de retrait |
| Rang | premier, deuxième, dernier, avant-dernier ; rang jusqu'à **10** ; on change le point de départ ou le sens |
| Bande numérique | construite jusqu'à **10** ; avancer = ajouter, reculer = retirer |
| Problèmes | **une seule étape** : réunion, ajout, retrait, écart (« de plus », « de moins »), groupement, partage (avec reste), déplacement |
| Formes planes | **carré, rectangle, triangle, disque** (jamais « rond » dans la voix), dans toutes les orientations : carrés penchés, triangles **non équilatéraux** |
| Solides | cube, pavé, boule, pyramides, cylindre, cône, mais **avec de vrais objets** : « les représentations en perspective de solides ne sont pas abordées ou utilisées en maternelle » |
| Longueur | comparer directement, puis avec une **bande témoin** ; ranger **5 objets au plus** |
| Masse | **balance de type Roberval** ; ranger **3 objets** ; égalité de deux masses ; plus lourd ≠ plus gros |
| Motifs | répétitifs **et évolutifs** (« un carré, un disque, deux carrés, deux disques… ») ; ⛔ pas d'écriture ABAB pour l'enfant |
| Vocabulaire dit par l'adulte | plus que, moins que, autant que, un de plus, un de moins ; plus long que, plus court que ; plus lourd que, plus léger que, de même masse que ; sommet (pas « pointe »), disque (pas « rond ») ; chiffre ≠ nombre |

**Les points de vigilance du BO qui deviennent des règles du coach :**
1. **Éviter le « numérotage »** : la correction compte « un, et encore un, ça fait deux ; et encore un, ça fait trois », jamais « un, deux, trois » en pointant comme des étiquettes.
2. Varier la **taille, la nature et la disposition** des objets (3 éléphants = 3 fourmis ; 3 éléphants, c'est moins que 4 fourmis).
3. Énumérer **sans oublier ni recompter** : objets déplaçables (on les pousse) et non déplaçables (on les barre).
4. À ★3, des énoncés **discordants** : « de plus » alors qu'il faut retirer.
5. Dans un motif, **toute suite cohérente est juste** si l'enfant sait dire sa règle. Un QCM n'accepte qu'une réponse : le coach montre donc toujours le motif de base **au moins deux fois**, pour qu'une seule suite soit possible.

## 2. Ranger la GS comme le CP

| Pièce | CP aujourd'hui | GS proposé |
|---|---|---|
| Classe | `"cp"` dans `Classe` (`lib/tutor-v4/catalog.ts`) | **`"gs"`** (comme IXL France, court, sans accent) |
| Connaissances | `knowledge/maths/cp/{bo,notions,microSkills,buildKnowledgeCp}.ts` | `knowledge/maths/gs/{bo,notions,microSkills,buildKnowledgeGs}.ts` |
| Banques | `questionBank/cp/maths/<notion>.bank.ts` + `index.ts` (écrites à la main, pas de constructeur commun) | `questionBank/gs/maths/<notion>.bank.ts` + `index.ts`, écrites à la main dès le départ |
| Identifiants BO | `BOCPN1`, `BOCPC1`… | `BOGSN1` (quantités), `BOGSN2` (rang), `BOGSP1` (problèmes), `BOGSG1` (formes), `BOGSM1` (grandeurs), `BOGSA1` (motifs), `BOGSE1` (repères espace et temps, autre domaine) |
| Micros | `cp_<notion>_<verbe>` | **`gs_<notion>_<verbe>`** (liste au §3) |
| Fiches d'exercices | `lib/fiches-exercices/maths-cp-<notion>.tsx` | `lib/fiches-exercices/maths-gs-<notion>.tsx` |
| Vidéos Ti Margo | `prototypes/ti-margo/films/cp-*.js`, R2 `cp/maths/ti-margo/<num>-cp-<ep>/` | `films/gs-*.js`, R2 `gs/maths/ti-margo/<num>-gs-<ep>/` |
| Coach sonore | allumé d'office en CP, CE1, CE2 (`CYCLE_2_COACH` dans `TutorV4Client.tsx` et `TutorSimpleView.tsx`) | **allumé d'office en GS aussi**, et voir §4 |

⚠️ Environ **112 fichiers** de `app/`, `lib/` et `components/` écrivent `"cp"` en dur : listes de classes, sélecteurs, tableaux de bord, parcours, registre des fiches, cartes mentales, vidéos, accueil.
Avant de brancher `"gs"`, il faut les passer **un par un** : beaucoup doivent recevoir la GS, d'autres non (anglais, français en pause, brevet…). Vérifier aussi si Supabase limite les valeurs de classe.
⛔ Le **français reste en pause** : la GS se fait en **maths seulement**.

### Les étoiles suivent les âges du BO
Le BO range chaque objectif en trois paliers d'âge. On s'en sert pour les étoiles :
- **★1 = « à partir de 4 ans »** (ce qui vient de la MS : nombres jusqu'à 6, comptine jusqu'à 12) ;
- **★2 = « à partir de 5 ans »** (le cœur de la GS : jusqu'à 10) ;
- **★3 = « voire au-delà »** (un peu plus que 10, énoncés discordants, trois parts, collections non déplaçables).

## 3. Les micros de GS : 59 propositions en 10 notions

Colonne **Coach** : ✅ = le coach peut l'interroger sur l'écran ; 🖐️ = geste ou vrai objet, donc **fiche ou vidéo seulement** (pas de question dans le coach).

### A. Les quantités jusqu'à 10 (`quantite`, BOGSN1)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_quantite_voir` | Voir d'un coup d'œil | Reconnaître 1 à 5 sans compter (dé, doigts, cadre de cinq) | ✅ |
| `gs_quantite_denombrer` | Compter une collection | Dénombrer jusqu'à 10 des objets en ligne, en rond ou en vrac | ✅ |
| `gs_quantite_enumerer` | Compter sans oublier | Toucher chaque objet une seule fois ; barrer ceux qu'on ne peut pas bouger | ✅ |
| `gs_quantite_constituer` | Prendre juste ce qu'il faut | Mettre N objets dans le panier (glisser ou toucher), un seul trajet | ✅ |
| `gs_quantite_meme_nombre` | Même nombre, objets différents | 4 fourmis et 4 éléphants : autant, même si ce n'est pas la même taille ni la même place | ✅ |
| `gs_quantite_un_de_plus` | Un de plus, un de moins | Le nombre avant et après l'ajout ou le retrait d'un objet | ✅ |
| `gs_quantite_doigts` | Les nombres avec les doigts | Lire un nombre montré avec les deux mains ; 7, c'est une main et deux doigts | ✅ |
| `gs_quantite_associer` | Quantité, mot, chiffre | Relier ce qu'on voit, ce qu'on entend et le chiffre (1 à 10) | ✅ |
| `gs_quantite_chiffres` | Les chiffres de 1 à 10 | Reconnaître le chiffre entendu ; le tracer sur la fiche | ✅ reconnaître / 🖐️ tracer |
| `gs_quantite_plus_moins` | Où y en a-t-il plus ? | Comparer sans compter quand l'un a au moins le double de l'autre | ✅ |
| `gs_quantite_autant` | Autant que | Correspondance terme à terme : chaque lapin a-t-il sa carotte ? | ✅ |
| `gs_quantite_comparer` | Comparer en comptant | Compter chaque collection, puis dire où il y en a le plus ; comparer deux nombres dits ou écrits | ✅ |
| `gs_quantite_ranger` | Ranger des quantités | Du moins au plus : trois ou quatre paniers à mettre dans l'ordre | ✅ |

### B. Composer et calculer (`composition`, BOGSN1)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_compo_decomposer` | Décomposer un nombre | 6, c'est 4 et 2 : combien sont cachés sous la main ? (2 à 10) | ✅ |
| `gs_compo_composer` | Trois et deux, ça fait… | Réunir deux petites collections et dire le tout | ✅ |
| `gs_compo_cinq` | Le repère cinq | 8, c'est 5 et encore 3 : la main pleine et ce qui dépasse | ✅ |
| `gs_compo_doubles` | Les doubles | Deux et deux, trois et trois, quatre et quatre, cinq et cinq | ✅ |
| `gs_calcul_surcompter` | Surcompter | Mettre le plus grand « dans sa tête » et compter le reste sur ses doigts | ✅ |

### C. La comptine (`comptine`, BOGSN1)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_comptine_apres` | Le nombre d'après | Jusqu'à 30, en partant de n'importe quel nombre | ✅ |
| `gs_comptine_rebours` | Compte à rebours | De 10 à 1, comme pour une fusée | ✅ |
| `gs_comptine_deux` | De deux en deux | Jusqu'à 20, en partant de 1 ou de 2 | ✅ |

### D. Le rang et la bande numérique (`rang`, BOGSN2)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_rang_premier_dernier` | Premier, dernier | Premier, deuxième, dernier, avant-dernier dans une file | ✅ |
| `gs_rang_compter` | Trouver le rang | Le sixième wagon, la neuvième carte : compter depuis le départ (jusqu'à 10) | ✅ |
| `gs_rang_sens` | Partir de l'autre bout | La même carte est la 4e en partant de la gauche et la 7e en partant de la droite | ✅ |
| `gs_rang_bande` | La bande numérique | Placer un nombre, retrouver la case vide (1 à 10) | ✅ |
| `gs_rang_avancer` | Avancer, reculer | Sur une piste de jeu de l'oie : avancer de 3, c'est ajouter 3 | ✅ |

### E. Les problèmes, toujours en une étape (`probleme`, BOGSP1)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_pb_reunion` | Combien en tout ? | Deux parts, puis trois : 3 cubes rouges, 1 bleu, 2 verts dans la boîte | ✅ |
| `gs_pb_ajout` | On en rajoute | La boîte se ferme : combien y en a-t-il maintenant ? | ✅ |
| `gs_pb_retrait` | Il en part | 7 oiseaux, 3 s'envolent : combien en reste-t-il ? | ✅ |
| `gs_pb_manque` | Combien en manque-t-il ? | 8 enfants, 2 vélos sortis : combien de vélos faut-il encore ? | ✅ |
| `gs_pb_ecart` | De plus, de moins | « Julie a 3 billes de plus que Pierre » ; à ★3, la phrase discordante | ✅ |
| `gs_pb_groupement` | Autant dans chaque assiette | 4 assiettes, 2 gâteaux dans chacune : combien de gâteaux en tout ? | ✅ |
| `gs_pb_partage` | Partager pareil | 10 gâteaux pour 2 poupées ; à ★3, avec un reste | ✅ |
| `gs_pb_depart` | D'où est parti le pion ? | Le pion a avancé de 3 et arrive sur 8 : d'où est-il parti ? | ✅ |

### F. Les formes planes (`formes`, BOGSG1) et les solides
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_forme_pareille` | La même forme | Retrouver la forme pareille, même tournée, plus grande, d'une autre couleur | ✅ |
| `gs_forme_trier` | C'est un triangle ou pas ? | Trier selon un critère, avec des triangles quelconques et des carrés penchés | ✅ |
| `gs_forme_classer` | Ranger par formes | Mettre ensemble les carrés, les rectangles, les triangles, les disques | ✅ |
| `gs_forme_nommer` | Nommer les formes | Carré, rectangle, triangle, disque : toucher la forme dont la voix dit le nom | ✅ |
| `gs_forme_assembler` | Puzzles et pavages | Refaire un assemblage de 8 pièces au plus ; quelle pièce manque ? | ✅ |
| `gs_solide_decrire` | Les solides | Cube, pavé, boule, pyramide, cylindre, cône **avec de vraies boîtes et de vraies balles** ; les empreintes | 🖐️ |
| `gs_regle_tracer` | Tracer à la règle | Tenir la règle et tracer un trait | 🖐️ |

⛔ **Pas de solide dessiné dans le coach** : le BO écarte les représentations en perspective en maternelle. Les solides passent par une fiche « à faire avec de vrais objets » et une vidéo qui montre de **vrais objets filmés ou dessinés à plat** (empreintes).

> ⭐ **22/12/2026, Frédéric : oui aux solides « avec de vrais objets » dans le coach** (une balle, un dé, une boîte de conserve dessinés ; toujours aucun solide géométrique en perspective) : `ms_solide_roule`, `ms_solide_pareil`, `gs_solide_nommer`, `gs_solide_empreinte`. Le même jour, pour les programmes des pays (Québec, Maroc, Sénégal, Côte d'Ivoire), hors BO français : couleurs (`ps_couleur_*`, `ms_couleur_*`, `gs_couleur_classer`), plein et vide (`ps_contenance_plein_vide`, `ms_contenance_comparer`, `gs_contenance_ranger`), nombres de 11 à 20 « pour aller plus loin » (`gs_quantite_jusqu_a_20`, `gs_rang_bande_20`). Questions : `lib/tutor-v4/questionBank/maternelle/couleurs-contenances-solides.ts`.

### G. Longueurs et masses (`longueur`, `masse`, BOGSM1)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_longueur_comparer` | Le plus long | Mettre deux bandes au même départ pour voir laquelle dépasse | ✅ |
| `gs_longueur_ranger` | L'escalier | Ranger 5 bandes au plus, de la plus courte à la plus longue | ✅ |
| `gs_longueur_temoin` | La bande témoin | Comparer deux objets éloignés avec une bande qu'on déplace | ✅ |
| `gs_masse_balance` | La balance | La balance penche du côté le plus lourd | ✅ |
| `gs_masse_ranger` | Du plus léger au plus lourd | 3 objets et deux pesées : lequel est le plus lourd ? | ✅ |
| `gs_masse_pareil` | Même masse | La balance reste droite ; gros ne veut pas dire lourd (coton, sable) | ✅ |

### H. Les motifs organisés (`motifs`, BOGSA1)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_motif_continuer` | Continuer le collier | Prolonger un motif répétitif : rouge, bleu, bleu, rouge, bleu, bleu… | ✅ |
| `gs_motif_cache` | La perle cachée | Retrouver l'élément sous le cache | ✅ |
| `gs_motif_intrus` | L'intrus | La perle qui casse la règle | ✅ |
| `gs_motif_evolutif` | Un de plus à chaque fois | Un carré, un disque, deux carrés, deux disques… : la suite ? | ✅ |
| `gs_motif_meme_regle` | La même règle | Le même motif avec d'autres objets : perles devenues formes, gestes ou sons | ✅ |
| `gs_motif_sonore` | Le motif qu'on entend | Clap, clap, tambour… : retrouver le dessin qui va avec | ✅ |
| `gs_motif_inventer` | Inventer un motif | Créer un motif et le décrire à un autre enfant | 🖐️ |

### I. Se repérer dans l'espace et le temps (`reperes`, BOGSE1, autre domaine du programme)
| id | titre | une ligne | Coach |
|---|---|---|---|
| `gs_espace_position` | Où est le chat ? | Sur, sous, devant, derrière, à côté, entre, au milieu | ✅ |
| `gs_espace_gauche_droite` | Gauche, droite | Distinguer la gauche de la droite (Ti Margo vu de dos) | ✅ |
| `gs_espace_fleches` | Le chemin en flèches | Coder ou suivre le déplacement d'un pion sur un tableau à cases | ✅ |
| `gs_temps_ordre` | D'abord, ensuite, enfin | Remettre trois images dans l'ordre | ✅ |
| `gs_temps_jours` | Hier, aujourd'hui, demain | Les jours de la semaine, dans l'ordre | ✅ |

**Bilan : 59 micros, dont 56 interrogeables dans le coach et 3 seulement « vrais objets » (🖐️ : solides, règle, inventer un motif).** `gs_quantite_chiffres` est dans le coach (reconnaître) ET en fiche (tracer).
Pas de monnaie (elle n'est pas dans le programme de maternelle) et pas de signes + ou = (ils arrivent au CP).

## 4. Le coach pour un enfant qui NE LIT PAS

Le CP a déjà le coach sonore, les objets dessinés (`objets`, `base_dix`, `personnage`, la scène « planche ») et des QCM corrigés au texte exact. **Ça ne suffit pas en GS** : aujourd'hui, les réponses d'un QCM sont des **mots** (`choices: string[]` dans `lib/tutor-v4/types.ts`) et la voix dit « Réponse A… ». Un enfant de 5 ans ne connaît ni les lettres ni les mots.

### Ce qu'il faut construire (le « socle GS »)
1. **Le son tout le temps.** Ajouter `"gs"` au jeu « sonore d'office » (`CYCLE_2_COACH`). La question **se dit dès qu'elle s'affiche**, avec un **gros haut-parleur** pour la réentendre.
2. **Une vraie voix enregistrée, plutôt que la synthèse du navigateur** (qui change d'une tablette à l'autre et lit mal les nombres). Idée : la voix Julie des vidéos enregistre une fois les morceaux qui reviennent (les nombres de 1 à 30, une centaine d'objets, « Combien de… ? », « Touche… », « Bravo ! », « Regarde bien… »). Le coach les **met bout à bout**, dans `public/audio/gs/`. La synthèse du navigateur reste en secours.
3. **Des réponses en images** : un nouveau type `choixDessins` (chaque réponse est un petit dessin : une collection, une forme, une perle, un chiffre en très grand). Pas de lettres A, B, C : la voix dit « celle-ci ? » pendant que la réponse **s'allume**.
4. **Des nombres en gros boutons** : une rangée 1 → 10 (avec la constellation sous le chiffre à ★1), jamais de clavier.
5. **Agir sur le dessin** (règle « simulateurs : l'élève agit sur le dessin ») : **toucher** l'objet (le 6e wagon, l'intrus), **glisser** des objets dans un panier (constituer), **barrer** ce qu'on a compté, **déplacer** la bande témoin, **poser** un objet sur le plateau de la balance. Ces interactions sont à créer dans le canvas du coach (`@/lib/canvas`).
6. **Une correction animée et dite, sans texte** : les objets s'allument un par un et la voix dit « un, et encore un, ça fait deux… » (le geste du BO, pas le numérotage). Ti Margo réagit (`ReactionDessin`), un petit son pour juste ou faux.
7. **Des séries courtes** : 5 questions, sans chronomètre, des étoiles qui se remplissent, de très gros boutons (80 px au moins, pensés pour une tablette).
8. **Les objets du CP**, déjà validés par Frédéric (fruits, ours, coquillages, objets calmes et rangés), plus quelques objets de GS : perles, jetons, wagons, assiettes, gâteaux, vélos, oiseaux, poupées, balance.
9. **Un écran pour l'adulte** : le titre de la micro, ce qu'on travaille, le geste à faire à la maison avec de vrais objets. Les parents lisent, l'enfant écoute.
10. **Les règles du §1 dans les générateurs** : nombres ≤ 10 (★3 un peu au-delà), comptine ≤ 30, pas de zéro hors retrait, tailles, dispositions et natures variées, triangles quelconques et carrés penchés, pas de solide en perspective, motif de base montré au moins deux fois, vocabulaire juste dans la voix (« disque », « sommet »).

### Mesure avant d'écrire 56 banques
Écrire **une notion pilote** (A. Quantités, 13 micros) et la faire essayer par **un enfant de GS** : les petits frères et sœurs des élèves, ou un enfant de l'entourage. Frédéric regarde l'enfant jouer. Rien d'autre n'est écrit avant son avis.

## 5. Les vidéos Ti Margo en dessin animé

Elles suivent les règles du CP → 6e (dessin animé, ceinture, question-pause, phrase de fin, voix = ce qu'on voit), avec ce qui change pour un enfant qui ne lit pas :
- **Aucun texte à lire à l'écran** sauf les chiffres. Le titre est **dit** ; la ceinture est montrée **en couleur**, sans légende.
- **Questions-pauses où l'on répond avec le corps** : « Montre-moi avec tes doigts combien il y a de poissons », « Montre du doigt le plus long ». Les QCM des vidéos ont des **réponses en images** et une pause de **10 s** (8 s pour CP → CM2).
- **Courtes** : short de 45 à 60 s ; paysage de 2 min à 2 min 30. Une seule idée par vidéo.
- **Chaque voix pose une vraie question de la vie** (règle du 07/12) : le pêcheur compte ses poissons, le boulanger partage ses gâteaux, la maman range les chaussures par paires, le jardinier aligne ses salades. La Réunion à ~4 % seulement.
- **La correction montre le geste du BO** : ajouter un objet en disant « et encore un », mettre « cinq dans sa tête » et lever les doigts.
- Les mêmes personnages : Ti Margo ; Engel le chat pour les motifs et les positions (« Où est Engel ? »).
- **Volume** : 56 micros × (paysage + short) + 3 paysages « geste » ≈ **115 vidéos**. Commencer par un **lot pilote de 6 micros** (12 vidéos) pris dans la notion pilote, monté sur le modèle de la fin du CP (`manim/REPRISE-ti-margo-cp-fin.md` : script `.md` validé à deux, WAV, filles, file HD du chef, relecture des planches).
- Les 3 micros 🖐️ (solides, règle, inventer un motif) n'ont qu'une vidéo paysage qui **montre le geste** à faire à la maison.
- ⏳ **15/12 : les 2 premières vidéos sont faites en HD** (notion « Voir et compter jusqu'à 10 », voix validées par Frédéric, script `manim/SCRIPTS-ti-margo-gs-quantite.md`, séries `margo-gs[-paysage]`, dessins `films/margo-dessins-gs.js`, commit 80e56bb14) : paysage « Les fruits de la marchande » (3 min 29) et short « Les papillons du jardin » (1 min 17), dans `manim/sorties/margo-gs/01-gs-compter/`. Choix posés : compte à rebours 10 s, choix A/B/C dessinés en mains + chiffre, doigts comptés à la française (le pouce d'abord). **En attente de l'avis de la maîtresse de GS** ; ni R2, ni YouTube, ni coach avant l'ordre de Frédéric.

## 6. Les feuilles d'exercices (la porte d'entrée du site)

- `lib/fiches-exercices/maths-gs-<notion>.tsx`, une A4 recto verso par micro, comme au CP.
- **Pas de consigne à lire pour l'enfant** : des pictogrammes (œil = regarde, crayon = entoure, trait = relie, ciseaux = découpe, couleur = colorie). La consigne écrite en petit est **pour l'adulte** qui la lit à voix haute.
- Une seule question par sous-question (règle du 02/12) ; de gros dessins ; des chiffres à tracer en pointillés (« la belle écriture » sert de modèle pour le tracé).
- QR code vers la vidéo paysage.
- Pour les micros 🖐️ : une **fiche « avec de vrais objets »** (boîtes de céréales et balles pour les solides, une balance de cuisine ou un cintre pour la masse, des ficelles pour la bande témoin).

## 7. Ce qu'on garde ou non d'IXL (comparaison, pas modèle)

| | IXL GS (66 compétences) | EleveAI GS (le BO) |
|---|---|---|
| Nombres | jusqu'à **20**, de 5 en 5 et de 10 en 10 | jusqu'à **10** (« voire au-delà »), comptine 30, de 2 en 2 jusqu'à 20 |
| Calcul | additions et soustractions **écrites**, « additions à trou » | **aucun signe** : surcomptage, décompositions, problèmes dits |
| Rang | « Nombres ordinaux » (1 compétence) | 5 micros : sens du parcours, bande numérique, piste de jeu |
| Problèmes | aucun en tant que tel | 8 micros : réunion, ajout, retrait, manque, écart, groupement, partage, déplacement |
| Motifs | « Suites de dessins » (2) | 7 micros, dont les **motifs évolutifs** et les **motifs sonores** (nouveaux dans le BO 2024) |
| Grandeurs | règle graduée, **température**, unités de temps | **bande témoin**, **balance Roberval**, aucune unité |
| Solides | reconnaître des solides **dessinés** | ⛔ pas de perspective : de vrais objets |

**À prendre chez IXL, c'est la façon de faire** : haut-parleur à côté de la question, de vraies images, des boutons-nombres en gros, une compétence découpée en petits pas (« Apprendre à compter jusqu'à 5 », puis « Compter jusqu'à 5 »). Le contenu vient du BO.

## 8. L'ordre des étapes proposé

0. **Validation par Frédéric** : la liste du §3, l'identifiant `gs`, les solides hors coach, la notion pilote.
1. **Socle code** : classe `gs` (catalogue, ~112 listes à passer une par une), sonore d'office, `choixDessins`, gros boutons 1-10, toucher, glisser, barrer, voix enregistrée.
2. **Notion pilote** « Quantités » (13 banques) → **essai avec un enfant de GS** → corrections.
3. Les autres banques, notion par notion (mesure des squelettes comme au CP : `scripts/mesurer-squelettes-coach.ts gs <notion>`).
4. **Vidéos** : lot pilote de 6 micros, puis la suite par lots ; les dates YouTube se réservent comme au CP.
5. **Fiches** d'exercices, puis le registre et le lien vers le coach.
6. Accueil, parcours et tableau de bord parent : la GS apparaît **après** que la notion pilote a été validée.

⛔ Jamais de push sans le mot de Frédéric ; commit PAR CHEMIN ; le coach (notion_ressources) se branche après le push ; pas de rendu HD hors de la file du chef.

## Sources
- Programme de l'école maternelle, version consolidée (Eduscol) : https://eduscol.education.gouv.fr/sites/default/files/document/programme-cycle-1-consolide-127565.pdf
- BO n° 41 du 31 octobre 2024 (le site du ministère a refusé l'accès automatique ; lu à travers la version consolidée)
- IEN Nanterre 2, « Programme de mathématiques cycle 1 rentrée 2025 » : https://ien-nanterre2.ac-versailles.fr/wp-content/uploads/sites/434/2025/06/VF-presentation-des-programmes-maths-C1-pour-enseignants-version-finale.pdf
- Sésames, « Programmes maternelle 2025 et 2026 » (le texte de mai 2026 reprend celui de 2024) : https://editions-sesames.com/blogs/infos/programmes-maternelle-2025-2026
- IXL France, « Réussir ma GS » (comparaison seulement) : https://fr.ixl.com/maths/gs
