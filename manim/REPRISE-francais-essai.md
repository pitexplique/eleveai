# REPRISE — ESSAI de FRANÇAIS CP → 6e (pré-étude de marché), 28/11/2026

Frédéric, le 28/11 : un essai de français, du CP à la 6e, en dessin animé et avec des coachs robustes, pour tester l'intérêt.
Son idée de départ : « il y a 20 ans, les élèves savaient écrire ; maintenant il y en a plein qui ne savent plus écrire ».
La qualité passe avant le rythme : il montre les vidéos à ses élèves.

## 1. Inventaire du coach de français (mesuré le 28/11)
Audit maison : `.tmp-audit-francais.ts [classe] [ex]` (non commité). 30 tirages par générateur, comparaison au TEXTE EXACT.

| Classe | Micros | Items | Tirages | Sans réponse | QCM sans bonne réponse | QCM à 2 bonnes | Dessin avant → après | Consignes trop longues* |
|---|---|---|---|---|---|---|---|---|
| CP | 96 (0 vide) | 225 | 5 213 | 0 | 0 | 0 | 0 % → **100 %** | 12 % |
| CE1 | 125 (0 vide) | 313 | 7 563 | 0 | 0 | 0 | 0 % → **100 %** | 10 % |
| CE2 | 128 (0 vide) | 396 | 10 169 | 0 | 0 | 0 | 0 % → **100 %** | 8 % |
| CM1 | 105 (0 vide) | 356 | 9 491 | 0 | 0 | 0 | 0 % (pas exigé) | — |
| CM2 | 116 (0 vide) | 416 | 10 508 | 0 | 0 | 0 | 0 % (pas exigé) | — |
| 6e | 123 (0 vide) | 527 | 11 228 | 0 | 0 | 0 | 0 % (pas exigé) | — |

\* consigne seule, textes « » retirés ; seuils 14 / 16 / 18 mots (CP / CE1 / CE2). Avec les textes à lire : 31 / 36 / 35 %.
Le correcteur QCM au texte exact (88376d05) est en place : partout, exactement un choix est juste.
Accents : les « fautes » relevées sont voulues (questions d'orthographe : « fete » → « fête ») ; « maitresse », « connaitre » suivent
l'orthographe rectifiée du BO. Le son est déjà ACTIVÉ par défaut du CP au CE2, pour toutes les matières (`CYCLE_2_COACH`).
CM1, CM2 : banques générées par `buildCycle3FrancaisBank` (+ couche fixe), 98-100 % de QCM ; rien de cassé trouvé.

## 2. Corrections faites (28/11, commit de cette session)
- **Un dessin à chaque question CP-CE2** : `lib/tutor-v4/questionBank/cycle2/francais/illustrer.ts`, branché dans les `index.ts` CP, CE1, CE2.
  Un mot dessinable de l'énoncé (ou du mot dicté) → son dessin, au bon nombre (« les chats » → 3 chats) : ≈ 20 % des tirages ;
  sinon un enfant de la troupe (Nina, Téo, Zoé, Ravi), calme, le même pour une micro : ≈ 80 %. Jamais tiré des choix du QCM
  (ne souffle pas la réponse) ; aucun mot écrit sous le dessin. Mots à double sens (« orange », « tu souris ») : seulement après un déterminant.
- **Une vraie dictée** : nouveau champ `aDicter` (types.ts, questionPairBuilder.ts). La voix dit « Écoute bien : maison. Je répète : maison »
  avant l'énoncé, et un bouton « 🔊 Écoute le mot » le redit lentement (vue simple ET vue complète). Branché sur : `cp_dict_son_simple`
  (2 gabarits), `cp_dict_mot_courant`, `cp_dict_lettres_muettes`, `cp_dict_phrase_simple`, `ce1_dict_mot_courant`,
  `ce1_dict_mots_irreguliers`, `ce1_orthlex_s_entre_voyelles`.
- **Réponse écrite dans l'énoncé (3 gabarits CP)** : « On te dicte « chat »… Comment l'écris-tu ? » → chat ; « On te dicte : « Le chat dort… » »
  → la même phrase ; « On te dicte « bateau »… avec quelles lettres ? » → eau. Le mot est désormais DIT, et l'indice écrit est le mot de la famille.
- **Fluence CE1** : la phrase était tirée au hasard dans les mots-outils (« Et tremblement est le est nous. ») → chaque mot a SA phrase.
- **Grammaire** : « Quel mot dit COMMENT est le fleur / le mangue / le letchis ? » (CP et CE1) → l'article suit le nom (« la fleur », « sont les letchis »).
- **Petits défauts** : « décide de emprunter » → « d'emprunter » ; « tu fais ceci : je compare » → « tu te dis : « Je compare… » » ;
  point manquant après la liste de mots à ranger (CP) ; « le bon geste est : … Dans quel moment ? » → « … C'est pour quel moment ? ».
- Vérifié : audit relancé (0 erreur, 100 % de dessins), questions servies par `buildQuestionPair` (mot dicté + dessin présents),
  `tsc --noEmit` sur les fichiers modifiés (le tsc complet manque de mémoire, et `.next-6` d'une autre session a des erreurs de syntaxe).
- ⚠️ **PAS ENCORE TESTÉ DANS LE NAVIGATEUR** : 1,4 à 2,2 Go libres pendant un rendu HD, aucun serveur de dev lancé.
  À faire dès qu'il y a la place : `/coach/serie?classe=cp&matiere=francais`, micros `cp_dict_phrase_simple` (bouton 🔊, voix),
  `cp_gram_adjectif` (dessin animaux), une micro à personnage (taille sur téléphone 375 px), puis CE1 et CE2.

## Reste à faire côté coach (pas fait)
- Consignes encore longues (CP) : `cp_voix_30_mots`, `cp_voc_dictionnaire`, `cp_comp_justifier`, `cp_orthlex_lettre_muette`, `cp_gph_defi`…
  (liste complète : `npx --yes tsx@4 .tmp-long.ts`).
- Dictée TAPÉE (le mot écrit au clavier, pas choisi) : c'est le vrai « savoir écrire » ; à décider avec Frédéric (clavier au CP ?).
- Les résultats de français ne comptent ni dans le Cockpit, ni dans le Jardin, ni dans Mes notions (filtre maths) — à brancher si l'essai plaît.

## 3. Pilote de vidéos Ti Margo — micros choisies
Scripts : `manim/SCRIPTS-ti-margo-francais.md` (7 paysages + 7 shorts, une astuce pour écrire juste par épisode).
| N° | Classe | Micro | Paysage | Short |
|---|---|---|---|---|
| F1 | CP | `cp_gph_sons_composes` (le son « ou ») | Le matin à la ferme | Le hibou de la nuit |
| F2 | CP | `cp_orthlex_lettre_muette` | Le chat et le chaton | Le gros ballon |
| F3 | CE1 | `ce1_orth_homophone` (a / à) | Le ballon de Léa | Le chien et son os |
| F4 | CE2 | `ce2_conj_participe_infinitif` (é / er) | Le gâteau de mamie | La voiture de papa |
| F5 | CM1 | `cm1_orth_sujet_verbe` (-nt muet) | La chorale | Le chat des voisins |
| F6 | CM2 | `cm2_orth_homophones` (ces / ses / c'est) | Le grenier de mamie | La chatte et ses chatons |
| F7 | 6e | `6e_orth_participe_passe` (avec être) | Le départ des cousines | Retour de la plage |

## 4. État des vidéos
- [x] Scripts écrits (28/11 soir), collés en entier à Frédéric.
- [ ] ⛔ **ATTENTE DE SON ACCORD** sur les voix. Rien d'autre tant qu'il n'a pas validé (ni WAV, ni instants, ni film).
- [ ] Après l'accord : voix `manim/voix/margo-fr-<ep>-{paysage,short}.json`, WAV (Julie, débit −6), instants
  (`python scripts/ti-margo-cues.py margo-fr[-paysage] <ep>`), séries `films/margo-fr.json/.js` et `films/margo-fr-paysage.json/.js`
  (modèle : `manim/REPRISE-ti-margo-problemes-cp.md`, films `idriss-cp-defi.js` et `idriss-paysage-cp-defi.js`), planches -ql,
  puis HD UNE à la fois sous le verrou commun (`hd-verrou.txt`, ≥ 2,5 Go libres), `rebours:8`, ceinture blanche,
  pas plus de 3 sessions vidéo à la fois sur le poste (calcul CP et suites CE1/CE2 tournent déjà).
- Sorties prévues : `manim/sorties/margo-fr/<num>-<classe>-<ep>/`. Branchement R2/manifeste/coach : plus tard, avec son accord.

## Règles
Commit PAR CHEMIN, jamais de push (le chef d'orchestre pousse). Ne jamais committer videos-r2, le manifeste, les bilans.
Ne jamais lancer `generer-videos-r2.mjs`. Ne jamais lancer la lecture d'une vidéo. Relève à 65 % de contexte.
