# manim/scripts/terminale/lim_ecrans.py
# LE SOCLE D'ÉCRAN DES 6 PAYSAGES de la série « LIMITES DE FONCTIONS », Tle spé.
#
# ⭐⭐ POURQUOI CE FICHIER EXISTE, ET POURQUOI IL EST RECOPIÉ (01/12/2026)
# Il est RECOPIÉ de `manim/scripts/terminale/der_ecrans.py`, pas importé — et la raison
# n'est pas une convention de maison :
#   · ⛔⛔ `der_ecrans.py` sert les SEIZE épisodes de la série « dérivation et
#     variations », **RENDUS EN HD LE 01/12/2026 DANS L'APRÈS-MIDI**. Un rendu lit son
#     socle À L'IMPORT : modifier celui-là changerait ce que servent seize vidéos,
#     **SANS UN MOT** ;
#   · ⛔ `ln_ecrans*` (logarithme), `trigo_ecrans*` (sinus-cosinus), `analyse_*`
#     (continuité et TVI) et `espace_*` sont en production aussi. On n'y touche pas.
#
# Ce qui est repris TEL QUEL, parce que ce sont des défauts déjà payés :
#   · `col`, `ligne`, `pile`, `sous`, `gauche` : les colonnes et leurs bords mesurés ;
#   · `q_tete` / `q_montrer_choix` / `q_pause` / `q_reponse` : la question-pause, avec
#     « Mets pause » qui s'EFFACE et le battement borné ;
#   · `choix2`, `choix3` : une phrase longue dans une carte de 4,1 tombe à ~10 px ;
#   · `plan_axes`, `courbe`, `pt`, `pointilles`, `bande`, `niveau`, `tab_variations` ;
#   · `graphe` (et son garde `HORS-FENETRE`), `_g_etiq` (la poseuse UNIQUE),
#     `g_etiq_courbe`, `g_pt`, `g_pt_nomme`, `g_valeur_axe`, `g_frontiere`,
#     `g_effacer` ;
#   · `au_fin` : une ligne qui finit par un nombre se pose à l'instant de CE nombre.
#     ⛔ Son absence avait coûté 163 `AUDIT-AVANCE` à la série continuité ;
#   · `_lisible` (liseré noir + z_index), `_dans_cadre`, `_chevauche`, `_coupee`,
#     `page_abonnement`, `page_finale`, `echelle`, `add_mascotte`, `lettres` ;
#   · ⭐ `RESPIRATION = 0.7`, posée le 30/11 par décision de Frédéric et mesurée :
#     108 écrans sur 126 se fermaient entre 0,2 et 0,6 s après la dernière syllabe —
#     le temps de reconnaître un texte, jamais celui de le relire. ⛔ Ce n'est pas un
#     réglage à ajuster : elle coûte ~11 s par paysage et c'est le prix voulu.
#
# Ce qui est JETÉ, parce qu'un socle qui garde ce qu'il ne sert pas ment sur ce qu'il
# fait : TOUTE la boîte de la DÉRIVÉE — `g_fp`, `g_tangente`, `g_secante`,
# `g_triangle_pente`, `_g_bornes_droite`, `rect_produit`, `chaine`. Elle parlait de la
# pente d'une tangente et de la composée de deux machines : rien de tout ça n'est le
# propos ici.
# ⚠️ UN RESTE ASSUMÉ, ÉCRIT POUR QU'ON NE LE CROIE PAS VIVANT : `graphe()` garde son
# paramètre `fp=` et pose `G.fp` — c'était la dérivée que lisaient `g_fp`,
# `g_tangente` et `g_triangle_pente`. **Les trois sont partis : plus rien dans ce
# socle ne lit `G.fp`.** La signature de `graphe` est gardée identique à celle de la
# série voisine (décision de la session qui porte la série), mais un épisode qui
# passerait `fp=` ne gagnerait RIEN. Signalé.
#
# Ce qui est NEUF, et c'est le propos de la série — « une limite n'est pas un calcul,
# c'est CE QUI ARRIVE QUAND ON S'APPROCHE » :
#   · ⭐⭐ `g_marcheur` : le geste de la série — un point violet qui MARCHE sur la
#     courbe, avec les deux valeurs qu'on lit sur les axes à chaque pas ;
#   · ⭐⭐ `g_couloir` : la bande y = L ± demi, et sa droite y = L. Avec `depuis=x0`,
#     elle ne commence qu'à droite de x0 — c'est ce qui fait voir « à partir d'un
#     moment, elle ne la quitte plus » ;
#   · ⭐⭐ `g_mur` : la verticale x = a, l'asymptote verticale ;
#   · ⭐ `g_fleche_infini` : la flèche « et ça ne s'arrête pas », au bout d'un axe ;
#   · ⭐ `tab_limites` : la table des opérations sur les limites (épisode 2), avec les
#     QUATRE formes indéterminées en rouge.
#
# ⭐⭐⭐ ET LA CORRECTION DE FOND QUE CE SOCLE FAIT, ET QUE CELUI DONT IL EST RECOPIÉ
# N'A PAS PU FAIRE. Chez la dérivation, `g_tangente()`, `g_secante()` et
# `g_triangle_pente()` rendaient un mobject et **ne l'inscrivaient nulle part**, alors
# que `g_effacer(G)` ne connaît que `G.ax`, `G.etiq`, `G.courbes` et `G.etiquettes` :
# un objet posé sur un écran de QUESTION **survivait** à l'effacement de la réponse.
# **Deux des douze défauts visuels de la dérivation viennent de là.** Elle n'a pas pu
# corriger son socle — seize planches déjà regardées auraient été périmées.
# ⭐ ICI : `g_marcheur`, `g_couloir`, `g_mur` et `g_fleche_infini` **s'inscrivent
# elles-mêmes** dans `G.courbes`, par `_g_inscrire`, DANS LE SOCLE. ⛔ Pas un `FadeOut`
# ajouté à la main dans un épisode : « un contournement par épisode est un
# contournement qu'un épisode oubliera ».
#
# ⛔ TROIS CARTES DE CHOIX, PAS QUATRE. `q_tete` boucle sur `zip("ABC", choix)` : un
# quatrième choix serait tronqué EN SILENCE, et `q_montrer_choix` ne chercherait jamais
# un « D : » dans la voix. Décision mesurée, voir REPRISE-logarithme-terminale.md § 7.5.
#
# ⛔⛔ « ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) SORTENT EN CARRÉ VIDE dans cette police, et ni
# le dry run ni l'audit ne voient un tofu. `EcransLim.t` les REFUSE. Les bons sont
# « ≤ » (U+2264) et « ≥ » (U+2265).
#
# ⭐⭐⭐ DEUX CORRECTIONS POSÉES LE 01/12/2026 **APRÈS AVOIR REGARDÉ L'IMAGE**, et
# avant le premier épisode — c'est-à-dire au seul moment où elles étaient possibles.
# Le socle GÈLE dès qu'un épisode est mesuré sur lui : la série voisine a nommé quatre
# causes de défauts et n'a pu en corriger AUCUNE, parce que seize planches étaient
# déjà regardées.
#   1. ⛔ `LectureEnDeuxTemps` — les deux lectures d'un marcheur ne MORPHENT plus.
#      Mesuré : à mi-course, « 2,5 » → « 2,667 » s'affichait « 2⸳ϵ⸗ⅰ ». Pas un chiffre
#      qui se déforme : un TEXTE CORROMPU, à côté d'un nombre, sur une vidéo de maths.
#      ⭐ Et la cause n'est pas l'alignement des longueurs (« 2,5 » → « 2,6 », même
#      nombre de glyphes, sortait aussi en moignon) : c'est l'interpolation point à
#      point du CONTOUR. La durée d'un pas n'a pas bougé.
#   2. ⛔ `g_effacer` ne peut plus ne rien faire EN SILENCE. Elle cherchait dans
#      `self.mobjects`, la liste de PREMIER NIVEAU : un épisode qui fait `self.add(G)`
#      — le geste naturel pour un VGroup rendu — n'effaçait RIEN. Elle lit maintenant
#      la FAMILLE de la scène, et elle CRIE `EFFACEMENT-VIDE` si elle sort à vide.
# ⚠️ Les deux ont été REVUES à l'image sur le banc visuel après correction.
# ⛔ La mesure, la prédiction écrite AVANT et l'écart : `manim/poste2/.prediction-marcheur.txt`.
# ⭐ Le banc qui les exerce sans rendre : `manim/poste2/banc-objets-limites.py`.
# ⭐ Celui qui les montre à l'image : `manim/poste2/banc_visuel_limites.py` +
#   `manim/poste2/images-morphe-limites.sh` (il vise le MILIEU d'un `play`, ce
#   qu'aucune planche de contact ne sait faire).
#
# ⚠️ LES MARQUES N'EXISTENT PAS ENCORE, ET LE SOCLE LE DIT À CHAQUE RENDU.
# `dire()` imprime une bannière au premier clip. Une planche faite sans marques est
# bonne pour juger la MISE EN PAGE ; elle ne dit RIEN de la synchronisation.
import os
import sys
from pathlib import Path

# ⚠️ Les quatre modules dont ce socle hérite vivent dans QUATRE dossiers différents, et
# aucun n'est importable par son chemin : `proba_bin_defi` est en terminale,
# `stats_lycee_h2_commun` en STMG, `signes_expression_2de` en seconde, le reste à la
# racine de manim/. C'est le même quatuor que `espace_ecrans.py`, dans le même ordre.
# ⭐ CE SOCLE EST DANS LE MÊME DOSSIER QUE CELUI DONT IL EST RECOPIÉ
# (`der_ecrans.py`, manim/scripts/terminale/), donc les quatre lignes ci-dessous sont
# identiques aux siennes : `parents[1]` désigne `manim/scripts/` et `parents[2]`
# désigne `manim/`. ⛔⛔ CE N'EST PAS VRAI DE TOUTE RECOPIE : `trigo_ecrans.py` vit
# dans manim/poste2/, où `parents[1]` désigne `manim/` — recopier ses lignes telles
# quelles depuis là aurait cherché `manim/scripts/scripts/terminale`, qui n'existe
# pas, et l'import aurait échoué en annonçant un MODULE manquant, pas un chemin faux.
# ⚠️ Donc : vérifié ici, pas supposé.
sys.path.insert(0, str(Path(__file__).resolve().parents[0]))
sys.path.insert(1, str(Path(__file__).resolve().parents[1] / "stmg"))
sys.path.insert(2, str(Path(__file__).resolve().parents[1] / "seconde"))
sys.path.insert(3, str(Path(__file__).resolve().parents[2]))

from proba_bin_defi import MotsCales, P  # noqa: E402

from manim import *  # noqa: E402,F401,F403

from canvas_proportion import AuditSynchro  # noqa: E402
from charte import *  # noqa: E402,F401,F403
from gabarit_sixieme import Notion6e  # noqa: E402
from mascotte import MascotteMargouillat  # noqa: E402
from signes_expression_2de import echelle_ceintures  # noqa: E402
from stats_lycee_h2_commun import CompteARebours, pastille_pause  # noqa: E402

import numpy as np  # noqa: E402

FOND_CARTE = "#0b1220"

# ⭐⭐ LE ROUGE DE CETTE SÉRIE, ET IL EST À ELLE SEULE — décision de Frédéric le
# 03/12/2026, devant `e6 07b-reponse` au zoom : « par contre ce rouge sur le noir
# pas », puis, devant trois rouges côte à côte sur le même noir : « Le corail ».
# MESURE qui lui donne raison, contraste sur fond noir :
#   `ROUGE_ERREUR` #FF0000 → **5,25:1** (AA, pas AAA). Il passe le seuil et
#   s'éteint quand même sur un empattement fin : sur cet écran il portait la phrase
#   la plus importante, « 499 n'est pas une limite ».
#   corail #FF6B6B → **7,57:1** (AAA) · pour comparaison VERT_OK 15,61:1,
#   BLEU_CALCUL 9,80:1, ORANGE_RETENUE 7,49:1.
# ⛔⛔ ET `manim/charte.py` NE SE TOUCHE PAS POUR AUTANT : `ROUGE_ERREUR` y est lu
# par **4 198 occurrences dans 949 fichiers**, de la 3ᵉ à la terminale, la plupart
# DÉJÀ RENDUES ET EN LIGNE. Le changer ne changerait aucune vidéo publiée — ce sont
# des fichiers, ils ne bougent pas — mais tout rendu futur de tout le catalogue
# sortirait dans une autre couleur que ses sœurs déjà servies. Ce n'est pas une
# correction, c'est un changement de MARQUE, et Frédéric ne l'a pas tranché.
# ⭐ La règle qui en sort, et elle dépasse la couleur : **on mesure partout, on
# n'écrit que dans son territoire.**
# ⛔⛔ ET SURTOUT PAS UNE REDÉFINITION DE `ROUGE_ERREUR` : l'étoile de `charte`
# l'écraserait, et la couleur reviendrait au rouge d'origine SANS UN MOT. Un nom
# NEUF, que l'étoile ne connaît pas, ne peut pas être écrasé.
ROUGE_LIM = "#FF6B6B"
XL, BORD_X = 2.2, 6.6          # la colonne de droite (marge de 3 % : 0,43 du bord)
C_COURBE = BLEU_CALCUL
PI = np.pi

# ⭐⭐ L'ÉCART MINIMAL ENTRE DEUX TEXTES POSÉS AUTOUR DU CERCLE, et c'est un seuil
# ÉTALONNÉ SUR L'IMAGE, pas une intuition. À 0,05 (le premier jet), « √2/2 » et
# l'étiquette « I » de E1 `03` passaient le test — leurs boîtes se manquaient de 36
# pixels sur une image de 1100 — et l'œil les lisait collés. Le test comparait des
# boîtes ; un lecteur, lui, a besoin d'un BLANC entre deux textes. 0,16 unité Manim,
# soit environ 12 px en 480p et 50 px en 1080p, est la distance à laquelle deux
# étiquettes se lisent séparément. ⛔ Le baisser fait revenir des collisions que la
# planche montrera et que l'instrument ne dira plus.
ECART = 0.16


class LectureEnDeuxTemps(Animation):
    """⭐⭐ LA LECTURE D'UN MARCHEUR CHANGE EN DEUX TEMPS : elle s'efface, puis la
    nouvelle parait a sa place. ⛔ JAMAIS de valeur intermediaire a l'ecran.

    ⛔⛔ POURQUOI, ET C'EST MESURE A L'IMAGE (01/12/2026, avant le premier episode).
    La premiere version de `g_marcheur.vers()` faisait `Transform(e, n)` sur les deux
    lectures. Rendu du banc visuel, images extraites AU MILIEU du `play` et regardees
    au zoom : « 2 » -> « 2,5 » donne « 2ɔ » a mi-course, « 2,5 » -> « 2,667 » donne
    « 2⸳ϵ⸗ⅰ », « 2,625 » -> « 2,636 » donne « 2,6 » suivi de deux eclats informes.
    ⛔ Ce n'est pas un chiffre qui se deforme : ca se lit comme un TEXTE CORROMPU, sur
    une video de maths, a cote d'un nombre. Un eleve qui met pause la lit un bug.

    ⭐⭐ ET LA CAUSE N'EST PAS CELLE QU'ON CROIT, ce qui est tout l'interet d'avoir
    regarde : ce n'est PAS le changement de nombre de glyphes. Mesure en comptant les
    sous-objets : « 2,5 » -> « 2,6 » fait 3 glyphes -> 3 glyphes, MEME longueur, et
    sort quand meme en « 2, ▪ » — un moignon. La cause est l'INTERPOLATION POINT A
    POINT DU CONTOUR d'un glyphe vers un autre : un chiffre qui se deforme en un autre
    chiffre passe par une tache, toujours. L'alignement des longueurs n'ajoute que des
    fragments detaches par-dessus.
    ⚠️ Ma prediction, ecrite avant le rendu, attendait « un 6 bave, pas un signe de
    bug ». La mesure dit pire. C'est l'ECART entre les deux qui valait le rendu —
    `manim/poste2/.prediction-marcheur.txt` garde les deux.

    ⭐ CE QU'ELLE PRESERVE, et chacun de ces points est une contrainte, pas un detail :
      · LA DUREE TOTALE NE CHANGE PAS. Un pas dure ce qu'il durait : la disparition
        prend la premiere moitie, l'apparition la seconde. ⛔ Les ecrans qui portent un
        marcheur gardent donc exactement leur temps de lecture ;
      · L'IDENTITE DU MOBJECT NE CHANGE PAS. On ne remplace pas `e` par `n` : on fait
        `e.become(n)` A OPACITE NULLE, au milieu, quand rien n'est visible. Donc `e`
        reste celui qui est inscrit dans `M`, dans `G.courbes` et dans `G.etiquettes`,
        et aucun des trois registres n'a a etre mis a jour. Un `ReplacementTransform`
        les aurait laisses pointer sur un objet mort ;
      · RIEN N'EST RETIRE DE LA SCENE. `FadeOut` appelle `Scene.remove`, qui RESTRUCTURE
        la liste de la scene quand on retire l'enfant d'un groupe present — c'est
        exactement le defaut que la correction n° 2 de ce socle attrape. On ne touche
        donc qu'a l'OPACITE.

    ⚠️ `rate_func=linear` et le fondu lisse a la main : la courbe `smooth` est appliquee
    a CHAQUE moitie separement, sinon la disparition serait brusque au depart et
    l'apparition brusque a l'arrivee.
    ⏳ CANDIDATE POUR LE JOUR OU LE SOCLE ROUVRE, ecrite ici pour qu'elle ne se perde
    pas : une lecture qui RECOMPTE la vraie valeur a chaque image (`DecimalNumber` +
    `add_updater`) serait plus belle ET plus juste — c'est la pedagogie meme du
    chapitre, un nombre qui court vers sa limite. ⛔ Refusee le 01/12 pour une raison
    mesurable : `DecimalNumber` impose un nombre de decimales FIXE, donc « 2,60 » la
    ou toute la serie ecrit « 2,6 ». Changer le format des nombres sur douze episodes
    sur la foi d'un seul banc ne se fait pas.
    """

    def __init__(self, mobject, cible, **kwargs):
        self._cible = cible
        self._depart = mobject.copy()
        self._pose = False
        kwargs.setdefault("rate_func", linear)
        super().__init__(mobject, **kwargs)

    def interpolate_mobject(self, alpha):
        # ⚠️ `alpha` est deja passe par `rate_func`, qui est `linear` ici : c'est donc
        # bien la fraction du pas, et le lissage est fait ci-dessous, par moitie.
        if alpha < 0.5:
            if self._pose:                      # un `play` rejoue (rare, mais vu)
                self.mobject.become(self._depart)
                self._pose = False
            part = 1.0 - alpha / 0.5
        else:
            if not self._pose:
                # ⭐ LE SEUL INSTANT OU LA VALEUR CHANGE : opacite 0, rien a l'ecran.
                self.mobject.become(self._cible)
                self._pose = True
            part = (alpha - 0.5) / 0.5
        self.mobject.set_opacity(smooth(part))


class EcransLim(AuditSynchro, MotsCales, Notion6e):
    """Les outils d'écran communs aux 6 PAYSAGES de la série « limites de fonctions ».
    Un épisode en hérite et ajoute ses 15 écrans — 6 x 15 = 90 écrans de paysage, plus
    6 x 6 = 36 écrans de short, soit 126 écrans pour la série.
    ⛔ Une correction d'OUTIL se fait ICI, jamais recopiée dans un épisode.
    ⛔⛔ ET CE SOCLE EST GELÉ dès qu'un épisode est mesuré sur lui : une correction de
    socle périme toutes les planches déjà faites. Voir l'en-tête du fichier."""

    identite = "Maths Tle spé — EleveAI"
    ceinture = "verte"
    fichier_marques = None          # ⏳ tant qu'il n'y a pas de WAV

    # ── outils de texte et de colonnes (repris de espace_ecrans.py) ─────────

    # ⛔⛔ DEUX GLYPHES NE SE RENDENT PAS DANS CETTE POLICE, ET ILS NE PRÉVIENNENT PAS :
    # « ⩽ » (U+2A7D) et « ⩾ » (U+2A7E) sortent en CARRÉ VIDE. Vu à la planche de
    # l'épisode 1, sur « x ⩽ 2 » et « x ⩾ 1 » — le dry run ne dit rien, l'audit non plus,
    # un tofu n'est ni un bord ni un nombre. Les bons sont « ≤ » (U+2264) et « ≥ »
    # (U+2265), qui se rendent. ⚠️ « ≠ », « ∞ », « ℝ », « √ » et « ⟹ » sont vérifiés bons.
    GLYPHES_INTERDITS = {"⩽": "≤", "⩾": "≥"}

    # ── LA RESPIRATION APRÈS LA VOIX (30/11/2026) ───────────────────────────
    #
    # ⭐ LA DÉCISION EST DE FRÉDÉRIC, et elle est simple : « oui, PARTOUT ». La même
    # marge allongée sur les 126 écrans de la série, pas une marge par type d'écran.
    # Mesure qui la motive : sur 126 écrans, 108 se fermaient entre 0,2 et 0,6 s après
    # la dernière syllabe — le temps de reconnaître un texte, jamais celui de le relire.
    #
    # ⛔⛔ ET LE « UN SEUL ENDROIT » ÉVIDENT ÉTAIT UN PIÈGE, MESURÉ LE 30/11. La consigne
    # reçue disait « la valeur par défaut de `attendre_voix`, un seul endroit ». Comptés :
    # les 12 épisodes et les 2 socles font **90 appels à `attendre_voix`, et les 90
    # passent un `marge=` explicite** (0,2 · 0,4 · 0,6 · 0,8 · 1,0 · 1,2 · 1,4 · 1,5).
    # ZÉRO appel prend le défaut. Changer le défaut n'aurait rien allongé du tout — et
    # rien ne l'aurait dit : les douze films seraient sortis identiques, la mesure de
    # lecture aurait redonné les mêmes 16 blocs, et on aurait cherché l'erreur ailleurs.
    # ⛔ Deuxième raison de ne pas y toucher : ce défaut vit dans
    # `manim/gabarit_seconde.py`, dont héritent TOUTES les séries — dont la série
    # sinus-cosinus qui rend ses HD en ce moment. Un film validé aurait changé de durée.
    #
    # ⭐⭐ D'OÙ LE MÉCANISME : on n'écrase pas le défaut, on AJOUTE à ce qui est demandé.
    # Chacun des 90 appels garde sa marge propre — la respiration d'un écran de question
    # (0,2) n'est pas celle de la page d'abonnement (1,4), et c'était voulu — et tous
    # gagnent exactement la même chose. « Partout » devient alors vérifiable : au dry
    # run, l'écran n° k d'un paysage doit démarrer (k−1) × RESPIRATION plus tard.
    #
    # ⭐⭐ LA VALEUR SORT D'UN ÉCART MESURÉ, PAS D'UN GOÛT. Pour chacun des 16 blocs
    # au-dessus de 3,0 mots/s, le temps qu'il lui manque vaut `mots/3,0 − temps à
    # l'écran`. Les 16 se rangent en deux familles séparées par un vrai vide :
    #   · HUIT blocs à qui il manque de 0,06 à 0,49 s — il leur manque du TEMPS ;
    #   · HUIT blocs à qui il manque de 0,93 à 3,40 s — ils sont trop DENSES.
    # Tout nombre entre 0,49 et 0,93 corrige exactement les mêmes huit. On se pose donc
    # au MILIEU de ce vide, 0,7 — la règle qui avait déjà fixé le seuil de 3,0 mots/s :
    # un réglage collé à un bord bascule au premier cas limite.
    # ⛔ ET CE QU'ELLE NE PEUT PAS FAIRE, écrit ici pour qu'on ne le redemande pas : les
    # huit blocs denses ne passent qu'à 3,40 s de respiration, soit **+51 s par paysage
    # et +20 s par short**. Ce n'est plus une respiration, c'est un autre film. Leur
    # levier est le repère ou le découpage du bloc, qui ne coûte AUCUNE seconde.
    RESPIRATION = 0.7

    def attendre_voix(self, marge=0.7):
        """La marge demandée, plus la respiration de la série. Voir le bloc au-dessus.

        ⚠️ `marge` garde le défaut du gabarit (0,7) : aucun appel de la série ne
        l'utilise, mais un futur appel sans argument ne doit pas sauter la respiration.
        """
        super().attendre_voix(marge=marge + self.RESPIRATION)

    def t(self, texte, fs=36, color=WHITE, larg=None):
        for mauvais, bon in self.GLYPHES_INTERDITS.items():
            if mauvais in texte:
                raise ValueError(
                    f"« {mauvais} » ne se rend pas dans cette police (carré vide) : "
                    f"écrire « {bon} » — texte : {texte[:40]}")
        t = Text(texte, font_size=fs, color=color)
        if larg and t.width > larg:
            self._rapetisse(t, larg, "t(larg=)", texte)
            t.scale_to_fit_width(larg)
        return t

    # ⛔⛔⛔ LE GARDE QUI MANQUAIT, ET IL A COÛTÉ DEUX DÉFAUTS AVANT D'EXISTER
    # (01/12/2026, trouvés À L'ŒIL sur 5 écrans regardés — pas par un compteur).
    #
    # TROIS chemins de ce socle RAPETISSENT un texte au lieu de le replier, et aucun
    # ne le disait : `t(larg=)`, `col()` et `sous()` appellent tous
    # `scale_to_fit_width`. Un texte trop long n'est jamais coupé ni signalé : il est
    # mis à l'échelle. CONSÉQUENCE MESURÉE : deux lignes écrites avec le MÊME `fs` et
    # le MÊME `larg` sortent à des tailles DIFFÉRENTES, et c'est la plus LONGUE qui
    # devient la plus petite.
    #   · e6 `07b-reponse` : « B : 499 n'est pas une limite… » sort **2,12× plus
    #     petite** que la ligne « C : » juste en dessous, et elle est illisible ;
    #   · e4 `04b-reponse` : « A : un carré rend PLUS petit… » 1,46× plus petite.
    # ⛔ ET LE COÛT EST PÉDAGOGIQUE, PAS ESTHÉTIQUE : la ligne la plus petite est celle
    # qui porte LA RAISON pour laquelle la réponse de l'élève est fausse. La phrase la
    # plus utile de l'écran est la moins lisible.
    #
    # ⭐⭐ ET LA DOCSTRING DE `sous()` NOMMAIT DÉJÀ LE PRINCIPE, DEUX LIGNES AU-DESSUS
    # DU CODE QUI LE VIOLE : « elle ne refait PAS le garde-fou de col(), parce qu'il
    # RÉTRÉCIT en silence et que c'est précisément ce qu'on veut voir ». Puis elle
    # rétrécit en silence. Une note qui énonce la règle ne la fait pas appliquer.
    #
    # ⚠️ `RAPETISSE` est une famille **À LIRE**, pas un défaut franc : rapetisser un
    # peu est parfois voulu. Ce qui est un défaut, c'est le CONTRASTE entre deux blocs
    # voisins — et c'est pour ça que la ligne imprime le FACTEUR, pas un verdict.
    # ⛔ Seuil 0,85 : au-dessus, l'œil ne voit pas la différence ; il a été choisi pour
    # que la garde ne crie pas partout — un témoin qui crie toujours acquitte aussi
    # sûrement qu'un témoin qui se tait.
    SEUIL_RAPETISSE = 0.85

    def _rapetisse(self, mob, cible, ou, texte=""):
        """Dire qu'un texte va être mis à l'échelle, et de combien."""
        try:
            large = float(mob.width)
        except Exception:
            return
        if large <= 0:
            return
        f = float(cible) / large
        if f < self.SEUIL_RAPETISSE:
            extrait = (texte or getattr(mob, "text", "")
                       or " / ".join(getattr(m, "text", "") for m in
                                     getattr(mob, "submobjects", [])[:3]))[:46]
            print(f"RAPETISSE {getattr(self, '_cle_voix', '?')} {ou} "
                  f"facteur {f:.2f} « {extrait} »", flush=True)

    def titre_ecran(self, texte, fs=40, color=JAUNE_TITRE, buff=0.45):
        """Le titre d'un écran — borné pour qu'il n'atteigne PAS la colonne de droite.

        ⛔⛔ VU À LA PLANCHE DE E1, ÉCRAN `03-theoreme`. Un titre `to_edge(UP)` est
        centré sur TOUT le cadre : « Deux symétries, et rien de plus » s'étendait
        jusqu'à x = 2,4, et le premier bloc de la colonne de droite (posé à x = 2,2)
        s'écrivait dessus. Les deux objets étaient pourtant chacun dans le cadre, donc
        `BORDS=1` ne voyait rien — deux objets qui se chevauchent sont tous les deux
        dans la marge. C'est la famille des trois chevauchements de la série
        continuité, à un endroit qu'elle n'avait pas rencontré : le TITRE.
        ⭐ Le remède : le titre est centré sur la moitié GAUCHE (x = −2,2) et sa
        largeur est bornée à 8,6, donc son bord droit ne dépasse jamais x = 2,1 — la
        colonne de droite commence à 2,2. Un titre trop long rétrécit, visiblement.
        ⚠️ `to_edge(UP, buff=0.45)` et pas 0,40 : la marge verticale mesurée est 3,573
        (3 % de la LARGEUR du cadre, sur les deux axes), et 0,40 la dépasse."""
        t = self.t(texte, fs, color, larg=8.6)
        t.move_to(P(-2.2, 0)).to_edge(UP, buff=buff)
        return t

    def col(self, mob, y, xl=XL):
        """La colonne de droite : alignée à gauche sur xl, jamais près du bord.
        ⚠️ Le second test est le garde-fou Ti-Margo : un bloc qui descend sous −1,95
        et dépasse x = 5,3 lui écrirait sur la tête."""
        mob.move_to(P(0, y)).align_to(P(xl, 0), LEFT)
        if mob.get_right()[0] > BORD_X:
            self._rapetisse(mob, BORD_X - xl, "col()")
            mob.scale_to_fit_width(BORD_X - xl).align_to(P(xl, 0), LEFT)
        if mob.get_bottom()[1] < -1.95 and mob.get_right()[0] > 5.3:
            self._rapetisse(mob, 5.3 - xl, "col() garde Ti-Margo")
            mob.scale_to_fit_width(5.3 - xl).align_to(P(xl, 0), LEFT)
        return mob

    def ligne(self, *morceaux, y, xl=XL, buff=0.15):
        return self.col(VGroup(*morceaux).arrange(RIGHT, buff=buff), y, xl)

    def pile(self, morceaux, y, xl=XL, buff=0.16):
        g = VGroup(*morceaux).arrange(DOWN, aligned_edge=LEFT, buff=buff)
        return self.col(g, y, xl)

    def sous(self, mob, precedent, buff=0.30, xl=XL):
        """Poser un bloc SOUS le précédent, aligné à gauche, ET borné à droite.

        ⭐⭐ C'EST LA SYNTHÈSE DE DEUX RÈGLES QUI SE CONTREDISAIENT, et il a fallu les
        payer toutes les deux sur la même ligne du pilote pour le voir :
          · la série continuité a corrigé TROIS chevauchements avec la règle « un bloc
            se pose par rapport au PRÉCÉDENT, jamais à une ordonnée devinée » —
            `next_to(precedent, DOWN).align_to(premier, LEFT)` ;
          · mais `next_to` NE PASSE PAS par `col()`, donc plus personne ne borne le
            bord droit. Mesuré au dry run du pilote : une ligne posée ainsi partait à
            x = 6,8, au-delà de la marge de 3 % (6,68). `BORDS=1` l'a dit ; rien
            d'autre ne l'aurait dit, et un SVG coupe ce qui dépasse sans un mot.
        ⭐ `sous()` fait les deux : l'ordonnée vient du bloc du dessus, et la largeur
        est bornée comme dans `col()`. ⛔ Dans cette série, un bloc empilé passe par
        ICI — pas par un `next_to` nu.
        ⚠️ Elle ne refait PAS le garde-fou Ti-Margo de `col()` (bas sous −1,95 et
        droite au-delà de 5,3 → réduire), parce qu'il RÉTRÉCIT en silence et que c'est
        précisément ce qu'on veut voir. Si le bloc descend trop bas, c'est l'écran
        qu'il faut réécrire, pas le texte qu'il faut rapetisser."""
        mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        if mob.get_right()[0] > BORD_X:
            self._rapetisse(mob, BORD_X - mob.get_left()[0], "sous()")
            mob.scale_to_fit_width(BORD_X - mob.get_left()[0])
            mob.next_to(precedent, DOWN, buff=buff).align_to(precedent, LEFT)
        if mob.get_bottom()[1] < -2.15:
            print(f"BAS sous() : le bloc descend à {mob.get_bottom()[1]:.2f}, "
                  f"sous −2,15 — il mordra Ti-Margo si sa droite dépasse 5,3",
                  flush=True)
        return mob

    def gauche(self, mob, y, xmax, x0=-6.5):
        """Une colonne à gauche, bornée à droite par `xmax`. ⛔ Sans cette borne, une
        ligne de calcul traverse la figure — et la planche ne le montre pas, parce
        qu'elle prend la DERNIÈRE image, où d'autres objets recouvrent la collision."""
        mob.move_to(P(0, y)).align_to(P(x0, 0), LEFT)
        if mob.get_right()[0] > xmax:
            self._rapetisse(mob, xmax - x0, "gauche()")
            mob.scale_to_fit_width(xmax - x0).align_to(P(x0, 0), LEFT)
        return mob

    def nombre(self, v):
        """Un nombre à la française. ⛔ `str(0.5)` donne « 0.5 », avec un POINT : à
        l'écran d'un cours de maths français c'est une faute, et la voix dit « zéro
        virgule cinq ». Le moins est le vrai − (U+2212), pas le trait d'union."""
        s = f"{v:g}" if isinstance(v, float) else str(v)
        return s.replace(".", ",").replace("-", "−")

    def insister(self, mob, k=1.25, run_time=0.25):
        self.play(mob.animate.scale(k), run_time=run_time)
        self.play(mob.animate.scale(1 / k), run_time=run_time)

    def sans_audit(self, mob):
        """Les nombres qu'on LIT (graduations, noms d'axes) : hors audit."""
        for f in mob.get_family():
            f._pas_audit = True
        return mob

    def lettres(self, mob):
        """UN NOMBRE QUE LA VOIX DIT EN TOUTES LETTRES ET QUE L'ÉCRAN ÉCRIT EN CHIFFRES.

        ⛔⛔ C'EST LA LIMITE LA PLUS IMPORTANTE DE CETTE SÉRIE, ET ELLE EST ASSUMÉE.
        `AUDIT=1` cherche chaque nombre affiché dans le TEXTE de la voix. Les voix de la
        série espace écrivent les valeurs en chiffres (« a pour coordonnées 1, 2, 3 »),
        donc l'audit y couvrait presque tout. Les voix de CETTE série les écrivent en
        toutes lettres (« f de 1 vaut moins 3 » s'y lit « f de un vaut moins trois ») :
        l'audit ne peut donc rien y reconnaître, et sans cette marque il crierait
        `AUDIT-ABSENT` sur chaque nombre de chaque écran — un instrument qui crie
        partout ne se lit plus.
        ⭐ Ce que l'on perd : le contrôle « un nombre est-il à l'écran sans être dit ».
        Ce que l'on garde en entier : `BORDS=1` (ce qui dépasse du cadre), la planche,
        et la passe maths, qui recalcule les nombres au lieu de les relire.
        ⭐ Ce qui le rendrait : une passe sur `VOIX-sinus-cosinus.md` qui écrit les
        VALEURS en chiffres, comme la série espace — mécanique, à faire AVANT les WAV.
        Elle n'est pas faite : décision à Frédéric et au chef d'orchestre.
        ⚠️ `grep -c "self.lettres(" <script>` compte ce que l'audit ne voit pas.

        ⭐⭐ `AUDIT_TOUT=1` NEUTRALISE CETTE MARQUE, et c'est un outil de MESURE, pas un
        mode de rendu. Il sert à répondre à une seule question : « si la voix disait ce
        nombre, l'audit le couvrirait-il ? » On lance un dry run avec `AUDIT=1
        AUDIT_TOUT=1`, et la liste des `AUDIT-ABSENT` est exactement l'inventaire de ce
        que la passe « valeurs en chiffres » doit rattraper. ⛔ Ne jamais rendre une
        vidéo avec : l'audit crierait sur des nombres légitimement dits en lettres."""
        if os.environ.get("AUDIT_TOUT") == "1":
            return mob
        return self.sans_audit(mob)

    def echelle(self):
        return echelle_ceintures(self.ceinture).move_to(P(-0.6, 0))

    def croix(self, color="#dc2626", r=0.16, sw=6):
        return VGroup(Line(P(-r, -r), P(r, r)), Line(P(-r, r), P(r, -r))).set_stroke(color, sw)

    def add_mascotte(self, scale=0.5):
        m = MascotteMargouillat().scale(scale).to_corner(DOWN + RIGHT, buff=0.45)
        self.add(m)
        self._margo = m
        return m

    def _marques(self):
        """⛔ `MotsCales._marques` fait `parent / self.fichier_marques` SANS vérifier
        qu'il y en a un : avec `fichier_marques = None` il lève un TypeError obscur
        (`WindowsPath / NoneType`), et c'est l'état NORMAL de cette série tant que les
        WAV n'existent pas. On rend {} — le repli vers l'estimation est annoncé par la
        bannière de `dire()`, il n'est pas silencieux.
        ⭐ Le jour où les marques arrivent, il suffit de poser `fichier_marques` dans
        l'épisode : rien d'autre ne change, et `au_mot` devient exact."""
        if self.fichier_marques is None:
            return {}
        return super()._marques()

    # ⭐ Le registre des positions déjà occupées sur le cercle (valeurs sur les axes,
    # étiquettes d'angle). Il est remis à zéro à chaque écran par `dire()`.
    _poses = None

    # ⭐⭐ LES FRONTIÈRES POSÉES SUR CET ÉCRAN — `{"x": [...], "y": [...]}`.
    # ⛔⛔ POURQUOI CE SECOND REGISTRE EXISTE, ALORS QUE LA LEÇON N° 2 DU § 10.4 DIT
    # « UN SEUL REGISTRE ». Parce qu'une droite n'est pas un texte, et que les deux
    # ne se gardent pas de la même façon. Mesuré à la planche de E2 `02`, en plein
    # écran et au zoom : la frontière pointillée de `c_droite_cos(C, 1/2)` passait
    # EXACTEMENT par l'étiquette « −π/3 », entre le signe moins et le π — ça se lit
    # comme un moins barré, c'est-à-dire comme une faute de signe sur une vidéo qui
    # enseigne les signes. Et c'est SYSTÉMATIQUE : une étiquette d'angle est posée à
    # k·r·cos θ, la frontière à r·cos θ, donc elles sont toujours à 0,26·r·cos θ
    # l'une de l'autre — moins que la demi-largeur d'un texte.
    # ⚠️ IL N'EST CONSULTÉ QUE PAR `c_angles`, ET C'EST DÉLIBÉRÉ :
    #   · `c_valeurs` n'en a pas besoin — son décalage latéral (voir plus bas) met la
    #     frontière au RAS du texte par construction, jamais dedans ;
    #   · et l'y brancher ferait du MAL : une frontière effacée par un `FadeOut` reste
    #     inscrite (le registre ne vit que par écran, pas par objet), et `c_valeurs`
    #     ferait alors basculer une valeur pour une droite qui n'est plus à l'écran.
    #     Mesuré sur E1 `03`, qui efface sa frontière en 0,62 avant de poser √2/2.
    #     Dans `c_angles` la même erreur ne coûte qu'un cran vers l'extérieur, que
    #     l'œil ne distingue pas. ⭐ Un garde-fou se branche là où son erreur est
    #     bénigne, pas partout.
    _frontieres = None

    def _noter_frontiere(self, axe, v):
        if self._frontieres is None:
            self._frontieres = {"x": [], "y": []}
        self._frontieres[axe].append(v)

    def _coupee(self, mob, C=None):
        """`mob` est-il TRAVERSÉ par une frontière ? ⛔ Test STRICT, sans la marge
        `ECART` : une droite qui longe un texte ne le gêne pas, une droite qui passe
        dedans le barre.

        ⛔⛔ LES DEUX AXES DU CERCLE SONT LUS SUR `C`, PAS DANS LE REGISTRE, et c'est
        une correction payée deux fois à la planche de E1 `07b`. Premier jet : le
        cercle inscrivait ses axes comme frontières dans sa construction. Ça marche
        tant qu'un écran construit SON cercle — mais `04`/`04b` et `07`/`07b`
        partagent le leur : il naît dans l'écran de QUESTION et sert dans celui de la
        RÉPONSE, où `dire()` vient de vider le registre. Résultat mesuré : le dry run
        annonçait 0 SERRE et « π = −π » restait écrit EN TRAVERS de l'axe horizontal,
        par-dessus le point solution. ⭐ Un axe n'est pas un fait d'écran, c'est une
        propriété du cercle : il se lit sur l'objet, et aucun `dire()` ne l'efface."""
        f = self._frontieres or {"x": [], "y": []}
        xs = list(f["x"]) + ([C.cx] if C is not None else [])
        ys = list(f["y"]) + ([C.cy] if C is not None else [])
        g, d = mob.get_left()[0], mob.get_right()[0]
        b, h = mob.get_bottom()[1], mob.get_top()[1]
        return any(g < x < d for x in xs) or any(b < y < h for y in ys)

    def _lisible(self, t):
        """Un LISERÉ NOIR derrière le texte, pour qu'il se lise par-dessus le dessin.

        ⛔⛔ VU À LA PLANCHE DE E2 `07b`, AU ZOOM : l'étiquette « −5π/6 », posée à
        k = 1,11, avait son « 6 » SOUS l'arc solution — un trait vert épais de 11.
        ⚠️ Et aucun placement ne le réglait : à k = 1,26 l'étiquette touche encore
        l'anneau, au cran suivant elle sort du cadre. Sur un cercle de rayon 1,45 il
        n'y a tout simplement pas de couloir libre entre l'anneau et la marge.
        ⭐ Donc on ne déplace pas le texte, on le rend LISIBLE : un liseré de fond
        noir de 5, et l'étiquette se lit par-dessus l'arc, le cercle, la projection,
        n'importe quoi. C'est ce qu'un graphiste fait, et ça couvre tous les cas que
        la géométrie ne peut pas éviter.
        ⛔ Ça ne remplace PAS les garde-fous : deux TEXTES superposés restent
        illisibles même avec un liseré, et c'est le registre qui les sépare. Le
        liseré règle le texte sur un TRAIT, le registre le texte sur un TEXTE.

        ⛔⛔ ET LE LISERÉ SEUL N'A RIEN CHANGÉ — mesuré : planche refaite, zoom repris,
        le « 6 » était toujours sous l'arc. Un liseré met un halo DERRIÈRE le glyphe
        DANS SON PROPRE objet ; il ne dit rien de l'ordre où la scène dessine deux
        objets. Or l'arc est créé APRÈS l'étiquette (la voix nomme l'angle, puis
        épaissit l'arc), donc il passe par-dessus. ⭐ Ce qui règle l'ordre est le
        `z_index`, et le poser ICI le règle pour les 8 épisodes, quel que soit
        l'ordre d'écriture des `play`.
        ⭐⭐ La leçon : quand un remède ne change RIEN à l'image, ce n'est pas qu'il
        est trop faible — c'est qu'il ne traite pas la cause. Le liseré reste (il sert
        contre le cercle gris et les pointillés, dessinés AVANT), mais ce n'était pas
        lui qui manquait."""
        t.set_stroke(BLACK, width=5, background=True)
        t.set_z_index(10)
        return t

    def dire(self, nom, dossier=None):
        self._poses = {}
        self._frontieres = {"x": [], "y": []}
        if os.environ.get("BORDS") or os.environ.get("AUDIT"):
            print(f"ECRAN {nom} t={self.renderer.time:.2f}", flush=True)
        if not getattr(self, "_banniere_dite", False):
            self._banniere_dite = True
            if self._marques():
                print(f"MARQUES {self.nom_voix} : {len(self._marques())} clip(s) calés",
                      flush=True)
            else:
                print(f"⚠️ SANS MARQUES ({self.nom_voix}) — les au_mot sont ESTIMÉS au "
                      "prorata des caractères. La planche juge la mise en page, pas la "
                      "synchronisation.", flush=True)
        return super().dire(nom, dossier)

    # ── la boîte à dessin d'une série d'ANALYSE ─────────────────────────────

    def plan_axes(self, xr, yr, centre=(-3.5, 0.1), w=5.4, h=4.0, grad_x=(), grad_y=()):
        """Un repère du plan, posé dans la moitié gauche.

        ⛔ JAMAIS `include_numbers` : Manim écrirait « 0.5 » avec un POINT, et il
        graduerait tout l'axe. Les graduations utiles se posent à la main, avec la
        virgule, et elles sortent de l'audit : ce sont des nombres qu'on LIT, pas des
        nombres que la voix énonce.
        ⚠️ `xr` et `yr` sont (min, max, pas). Le pas ne sert qu'aux tirets.

        ⭐⭐ NEUF DANS CE SOCLE : UNE GRADUATION PEUT ÊTRE UN TEXTE. Vu à la planche du
        pilote — un axe de trigonométrie gradué « 0,785 » et « 1,571 » au lieu de
        « π/4 » et « π/2 ». C'est juste, et c'est illisible : aucun élève ne reconnaît
        π/4 sous 0,785, et toute la série est en radians. Une entrée de `grad_x` ou de
        `grad_y` peut donc être soit un nombre (formaté à la française comme avant),
        soit un couple `(valeur, "texte")` — la valeur place, le texte s'affiche.
        ⛔ Le défaut ne faisait crier ni le dry run, ni BORDS, ni l'audit : une
        graduation hors audit qui dit un nombre juste est invisible à tous les
        instruments. Seule la planche REGARDÉE l'a sorti."""
        ax = Axes(x_range=list(xr), y_range=list(yr), x_length=w, y_length=h, tips=False,
                  axis_config={"stroke_width": 2}).move_to(P(centre[0], centre[1]))
        # ⛔⛔ UNE GRADUATION S'ANCRE SUR L'AXE, PAS SUR LE ZÉRO — mesuré au dry run du
        # pilote, et c'est un défaut qui ne prévient pas. `ax.c2p(0, v)` EXTRAPOLE quand
        # l'intervalle des x ne contient pas 0 : avec x de 6 à 12,4, les étiquettes de
        # l'axe vertical partaient à x = −11,9, soit très au-delà du cadre (±7,1). Elles
        # ne s'affichaient nulle part, et rien ne le disait — c'est exactement « un SVG
        # coupe ce qui dépasse, sans un mot ». Seul `BORDS=1` l'a vu : 6 étiquettes sur
        # 3 écrans. On ancre donc sur la borne de l'intervalle quand 0 n'y est pas.
        ax_x = 0 if xr[0] <= 0 <= xr[1] else xr[0]
        ax_y = 0 if yr[0] <= 0 <= yr[1] else yr[0]
        def _vt(e):
            """une graduation : un nombre, ou un couple (valeur, texte)."""
            return (e[0], e[1]) if isinstance(e, (tuple, list)) else (e, self.nombre(e))

        etiq = VGroup()
        for e in grad_x:
            v, s = _vt(e)
            etiq.add(self.t(s, 22).next_to(ax.c2p(v, ax_y), DOWN, buff=0.14))
        for e in grad_y:
            v, s = _vt(e)
            etiq.add(self.t(s, 22).next_to(ax.c2p(ax_x, v), LEFT, buff=0.12))
        self.sans_audit(ax)
        self.sans_audit(etiq)
        return ax, etiq

    def courbe(self, ax, f, x0, x1, color=C_COURBE, sw=4):
        return ax.plot(f, x_range=[x0, x1], color=color, stroke_width=sw)

    def pt(self, ax, x, y, color=VERT_OK, r=0.085):
        return Dot(ax.c2p(x, y), color=color, radius=r)

    def pointilles(self, ax, x, y, color=GREY_B):
        """Les deux pointillés qui ramènent un point sur les axes : c'est ce qui rend
        une image LISIBLE sans graduer tout l'axe.

        ⛔⛔ MÊME DÉFAUT QUE LES GRADUATIONS, ET IL A ÉCHAPPÉ À LA PREMIÈRE CORRECTION.
        `ax.c2p(x, 0)` et `ax.c2p(0, y)` EXTRAPOLENT quand l'intervalle ne contient pas
        0 : sur l'écran du Maïdo (x de 6 à 12,4), les pointillés partaient à x = −11,4,
        hors cadre. ⚠️ J'avais corrigé `plan_axes` sans regarder les AUTRES fonctions
        qui appellent `c2p` avec un zéro — corriger un helper ne corrige pas sa famille.
        Trouvé par `BORDS=1`, et seulement parce qu'un dry run est repassé sur E2 : le
        défaut dormait depuis l'ajout des pointillés, qu'aucun contrôle n'avait suivi."""
        ax_x = 0 if ax.x_range[0] <= 0 <= ax.x_range[1] else ax.x_range[0]
        ax_y = 0 if ax.y_range[0] <= 0 <= ax.y_range[1] else ax.y_range[0]
        return VGroup(DashedLine(ax.c2p(x, ax_y), ax.c2p(x, y), color=color, stroke_width=2),
                      DashedLine(ax.c2p(ax_x, y), ax.c2p(x, y), color=color, stroke_width=2))

    def bande(self, ax, x0, x1, color=VERT_OK, opacite=0.14):
        """Un intervalle de l'axe des x, surligné. Sert à montrer le MORCEAU sur lequel
        on applique le théorème — c'est le geste central de l'épisode 5."""
        haut, bas = ax.y_range[1], ax.y_range[0]
        p = [ax.c2p(x0, bas), ax.c2p(x1, bas), ax.c2p(x1, haut), ax.c2p(x0, haut)]
        return Polygon(*p, stroke_width=0, fill_color=color, fill_opacity=opacite)

    def niveau(self, ax, k=0.0, color=JAUNE_TITRE):
        """La droite horizontale y = k : celle que la courbe doit couper."""
        return DashedLine(ax.c2p(ax.x_range[0], k), ax.c2p(ax.x_range[1], k),
                          color=color, stroke_width=3)

    def tab_variations(self, bornes, signes, valeurs, x0=-6.4, y=0.0, larg=5.6, h=2.3):
        """LE TABLEAU DE VARIATIONS, dessiné à la main.

        `bornes`  : les abscisses, en texte — ("0", "1", "2")
        `signes`  : le signe de f ′ sur chaque intervalle — ("−", "+")
        `valeurs` : (départ, arrivée) de f sur chaque intervalle — (("1","−1"), ("−1","3"))

        ⭐ Trois lignes : x, f ′(x), f(x). Les flèches sont de vraies flèches obliques :
        une flèche qui monte et une qui descend se lisent d'un coup d'œil, un « ↗ » en
        caractère ne se rend pas dans cette police.
        ⚠️ Les nombres du tableau sortent de l'audit : la voix dit « f de zéro vaut un »,
        l'écran écrit « 0 » et « 1 » dans deux cases différentes. C'est la même famille
        que les graduations.
        ⛔ Le tableau est RENDU adressable (`g.cases`, `g.fleches`) : un `play` sur un
        glyphe pris au hasard dans un groupe, c'est le défaut déjà payé sur `trip`."""
        n = len(bornes)
        if len(signes) != n - 1 or len(valeurs) != n - 1:
            raise ValueError("tab_variations : il faut n−1 signes et n−1 couples pour "
                             f"{n} bornes")
        pas = larg / (n - 1)
        xs = [x0 + 0.9 + i * pas for i in range(n)]
        y_x, y_s, y_f = y + h / 2, y, y - h / 2

        traits = VGroup(
            Line(P(x0, y_x - 0.42), P(xs[-1] + 0.6, y_x - 0.42), stroke_width=2, color=GREY_B),
            Line(P(x0, y_s - 0.52), P(xs[-1] + 0.6, y_s - 0.52), stroke_width=2, color=GREY_B),
            Line(P(x0 + 0.78, y_x + 0.42), P(x0 + 0.78, y_f - 0.55), stroke_width=2, color=GREY_B),
        )
        tetes = VGroup(self.t("x", 26).move_to(P(x0 + 0.38, y_x)),
                       self.t("f ′(x)", 24).move_to(P(x0 + 0.38, y_s)),
                       self.t("f(x)", 24).move_to(P(x0 + 0.38, y_f)))
        cases = VGroup(*[self.t(b, 26).move_to(P(xs[i], y_x)) for i, b in enumerate(bornes)])
        sg = VGroup(*[self.t(s, 30, VERT_OK if s == "+" else ROUGE_LIM)
                      .move_to(P((xs[i] + xs[i + 1]) / 2, y_s)) for i, s in enumerate(signes)])

        # ⛔⛔ L'ECART DE 0,42 ETAIT CONSTANT, LA LARGEUR DES VALEURS NE L'EST PAS.
        # Les fleches partaient toujours a 0,42 du bord de colonne, quelle que soit la
        # valeur ecrite la. Pour « 0 » ou « -1 » (demi-largeur ~ 0,10) c'est large ;
        # pour « 1+ln 2 » (demi-largeur ~ 0,55) la pointe rouge mordait sur le « 1 »
        # et la queue verte partait du « 2 ». Mesure sur la planche de E6 `02-idee` le
        # 30/11 : des pixels PARTAGES entre la pointe et le chiffre.
        # ⭐⭐ C'est la troisieme fois du jour, sous une troisieme robe : un ecart
        # ABSOLU en face d'un objet dont la taille ne l'est pas (§ 19.6 pour la police
        # d'etiquette, § 23 pour la place sur l'axe). ⛔ La regle : un garde-fou de
        # placement se calcule sur la TAILLE MESUREE de ce qu'il doit eviter.
        # ⭐ On construit donc les valeurs d'ABORD, et chaque fleche s'ecarte de la
        # demi-largeur reelle de ses deux voisines, sans jamais descendre sous 0,42.
        fleches, bouts = VGroup(), VGroup()
        ys, par_colonne = {}, {}
        for i, (a, b) in enumerate(valeurs):
            monte = signes[i] == "+"
            ya, yb = (y_f - 0.42, y_f + 0.42) if monte else (y_f + 0.42, y_f - 0.42)
            ys[i] = (ya, yb)
            par_colonne[i] = self.t(a, 24).move_to(P(xs[i] - 0.02, ya))
            if i == len(valeurs) - 1:
                par_colonne[i + 1] = self.t(b, 24).move_to(P(xs[i + 1] + 0.02, yb))
        for k in sorted(par_colonne):
            bouts.add(par_colonne[k])

        # la place que la valeur de la colonne k occupe de part et d'autre du bord
        def _degage(k):
            t = par_colonne.get(k)
            return 0.42 if t is None else max(0.42, t.width / 2 + 0.12)

        for i, (a, b) in enumerate(valeurs):
            monte = signes[i] == "+"
            ya, yb = ys[i]
            fleches.add(Arrow(P(xs[i] + _degage(i), ya), P(xs[i + 1] - _degage(i + 1), yb),
                              buff=0, stroke_width=3, max_tip_length_to_length_ratio=0.12,
                              color=VERT_OK if monte else ROUGE_LIM))

        g = VGroup(traits, tetes, cases, sg, fleches, bouts)
        self.sans_audit(g)
        g.cases, g.signes, g.fleches, g.bouts = cases, sg, fleches, bouts
        return g

    # ── LA LIMITE — l'objet de CETTE série, et il est NEUF ──────────────────
    #
    # ⭐⭐ CE QUE LA SÉRIE DOIT FAIRE COMPRENDRE : une limite n'est pas un calcul,
    # c'est CE QUI ARRIVE QUAND ON S'APPROCHE. Tant que l'élève n'a pas VU un point
    # marcher sur la courbe et la valeur lue se stabiliser, « lim f(x) = 3 » n'est
    # qu'une notation. D'où `g_marcheur`, qui est au cœur du socle : on avance, on
    # lit, et c'est le nombre LU qui se fixe. Les règles (E2) sont ensuite des
    # raccourcis pour un geste déjà vu.
    #
    # LE CODE COULEUR DE LA SÉRIE, et il tient les douze :
    #   bleu   = la courbe de f            — ce qu'on observe ;
    #   violet = le MARCHEUR et ses deux lectures — le geste ;
    #   ambre  = le couloir, la droite y = L, le mur x = a — la limite, et ce qu'on
    #            ne franchit pas ;
    #   vert   = le résultat juste ;
    #   rouge  = l'erreur, le piège, et les QUATRE formes indéterminées ;
    #   gris pointillé = les constructions de lecture (pointillés, niveaux).
    #
    # ⛔ CE SOCLE N'A PAS DE CONTRAINTE D'ORTHONORMALITÉ, ET C'EST UNE DÉCISION.
    # Le propos est un COMPORTEMENT (« ça se rapproche », « ça explose »), pas un
    # angle ni une longueur : il se lit sur un repère non orthonormé exactement comme
    # sur un repère carré, pourvu que les valeurs lues portent leur nombre écrit —
    # c'est le travail de `g_marcheur(…, lire=True)`.
    # ⚠️ La contrepartie est écrite une fois pour toutes : **la série ne dit JAMAIS
    # « regarde la pente » ni « l'angle »** — elle dit toujours un nombre lu.
    #
    # ⭐⭐ UNE SEULE POSEUSE D'ÉTIQUETTE POUR TOUTE LA SÉRIE — `_g_etiq`. Le socle du
    # logarithme portait la même logique à TROIS endroits avec trois niveaux de
    # rigueur, et sa note le résume ainsi : « c'est toujours le moins rigoureux qui
    # décide de ce qu'on voit à l'écran » (§ 20.4, piège n° 2, qui a mordu DEUX fois).
    # Ici toutes les poseuses passent par la même, qui essaie des places, vérifie le
    # cadre ET le registre, et CRIE quand aucune place n'est libre.
    #
    # ⛔⛔ ET LE REGISTRE : TOUT OBJET POSÉ PAR CETTE BOÎTE S'Y INSCRIT LUI-MÊME.
    # Voir `_g_inscrire` et l'en-tête du fichier : c'est la correction de fond de ce
    # socle, et elle vaut deux des douze défauts visuels de la série voisine.

    def graphe(self, f, xr, yr, centre=(-3.55, 0.1), w=5.4, h=4.0, grad_x=(), grad_y=(),
               fp=None, color=BLEU_CALCUL, trace=None, sw=4, nom=None):
        """Le repère et la courbe de f, rendus ADRESSABLES (`G.ax`, `G.etiq`, `G.cf`).

        `f`     : la fonction ;
        `fp`    : ⚠️⚠️ UN RESTE DE LA SÉRIE VOISINE, QUI NE SERT PLUS À RIEN ICI.
                  Elle alimentait `g_fp`, `g_tangente` et `g_triangle_pente`, les
                  TROIS JETÉES de ce socle : **rien dans ce fichier ne lit `G.fp`**
                  (vérifiable : `grep -n "G.fp" lim_ecrans.py`). Le paramètre est
                  gardé pour que la signature reste identique à celle de
                  `der_ecrans.py`, mais le passer ne fait RIEN. ⛔ Ne pas l'utiliser
                  pour transporter une donnée : un slot qui a l'air d'un réglage et
                  qui n'en est pas est exactement ce que ce socle reproche ailleurs.
        `trace` : (x0, x1) si la courbe ne se trace pas sur tout l'intervalle.

        ⭐ Un `play` sur un glyphe pris au hasard dans un groupe est un défaut déjà
        payé trois fois dans la maison : tout ce qui s'anime a un nom.

        ⛔⛔ LE GARDE-FOU QUI REMPLACE CELUI DE L'ORTHONORMALITÉ : **une courbe qui
        sort de la fenêtre ne le dit à personne.** Un SVG coupe ce qui dépasse sans un
        mot, `BORDS=1` ne surveille que les objets inscrits, et une courbe tronquée
        reste une courbe. On échantillonne donc le tracé et on CRIE le dépassement
        avec sa valeur mesurée. ⚠️ Sortir du cadre est parfois VOULU (on préfère
        sortir que comprimer l'échelle) : d'où un `print`, pas une exception."""
        ax, etiq = self.plan_axes(xr, yr, centre=centre, w=w, h=h,
                                  grad_x=grad_x, grad_y=grad_y)
        x0, x1 = trace if trace else (xr[0], xr[1])
        g = VGroup(ax, etiq)
        g.ax, g.etiq = ax, etiq
        g.f, g.fp = f, fp
        g.xr, g.yr = tuple(xr), tuple(yr)
        g.x0, g.x1 = x0, x1
        # ⭐ Le registre des textes déjà posés DÉMARRE avec les graduations de l'axe :
        # une graduation est un texte comme un autre, et c'est une correction payée à
        # la planche de E1 du logarithme (une étiquette collée à la graduation « 1 »).
        g.etiquettes = list(etiq)
        g.ux = float(np.linalg.norm(ax.c2p(1, 0) - ax.c2p(0, 0)))
        g.uy = float(np.linalg.norm(ax.c2p(0, 1) - ax.c2p(0, 0)))
        g.cf = self.courbe(ax, f, x0, x1, color=color, sw=sw)
        g.courbes = [g.cf]
        g.nom = nom
        deborde = [(x, f(x)) for x in np.linspace(x0, x1, 60)
                   if not (yr[0] - 1e-9 <= f(x) <= yr[1] + 1e-9)]
        if deborde:
            pire = max(deborde, key=lambda c: abs(c[1]))
            print(f"HORS-FENETRE {getattr(self, '_cle_voix', '?')} : la courbe sort de "
                  f"[{yr[0]} ; {yr[1]}] sur {len(deborde)}/60 points, au pire "
                  f"f({pire[0]:.2f}) = {pire[1]:.2f}", flush=True)
        return g

    def g_effacer(self, G):
        """Les animations qui effacent TOUT le graphe — axes, graduations, courbes et
        ÉTIQUETTES. ⛔ Et elle CRIE quand elle n'efface rien.

        ⛔⛔ POURQUOI CETTE MÉTHODE EXISTE : `graphe()` rend un `VGroup(ax, etiq)` dont
        les courbes et les étiquettes sont des ATTRIBUTS, pas des enfants. `FadeOut(G)`
        n'efface donc QUE les axes, et les courbes restent à l'écran sans un mot — la
        série du logarithme l'a payé sur sa planche de E1 `04b`, où trois blocs de
        réponse s'écrivaient par-dessus les courbes de la question.
        ⭐ Et elle n'oublie PAS les étiquettes : c'était le piège n° 1 de ce socle-là,
        qui a laissé un « ln » orphelin flotter sur E4 `04b` parce que chaque épisode
        le contournait à la main — et **un contournement par épisode est un
        contournement qu'un épisode oubliera**.

        ⛔⛔⛔ ET LA CORRECTION DU 01/12, MESURÉE À L'IMAGE AVANT LE PREMIER ÉPISODE.
        La version recopiée testait `m not in self.mobjects` : la liste de PREMIER
        NIVEAU de la scène. Or `graphe()` REND un VGroup, et `self.add(G)` est le
        geste naturel pour un VGroup rendu — auquel cas `G.ax` et `G.etiq` ne sont PAS
        dans `self.mobjects` (seul `G` y est), les quatre tests échouent, la liste
        rendue est **vide**, et `self.play(*[])` n'efface **rien, sans un mot**.
        ⚠️ Mesure : mon propre banc visuel est tombé dedans au premier geste. Son
        écran 3 portait les graduations des DEUX repères superposées (« 3 3 »,
        « 4 5 ») et la bande ambre de l'écran 2.
        ⭐ Pourquoi la série voisine ne l'a jamais vu : ses huit épisodes font tous
        `self.add(G.ax, G.etiq, G.cf)` ou `Create(G.ax), FadeIn(G.etiq)` — les
        MORCEAUX. Compté : 12 sites sur 8 fichiers, **zéro `self.add(G)`**. La
        convention n'était écrite nulle part, et rien ne la faisait respecter.
        ⛔ C'est la cause n° 1 des douze défauts visuels de la dérivation sous un autre
        visage, et `_g_inscrire` ne la couvre PAS : elle garantit que l'objet est dans
        le REGISTRE, pas que la scène le tienne au bon niveau.

        ⭐⭐ LES DEUX MOITIÉS DU REMÈDE :
          1. on cherche l'objet dans la FAMILLE de la scène, pas dans sa liste de
             premier niveau — `FadeOut` d'un enfant d'un groupe présent fonctionne ;
          2. et **quand elle ne rend AUCUNE animation alors que `G` porte des objets,
             elle CRIE** (`EFFACEMENT-VIDE`), en disant combien d'objets elle a
             regardés et combien elle a trouvés à l'écran. Un garde qui ne regarde
             rien doit se taire ; **un geste qui ne fait rien doit crier.**
        ⛔ Et JAMAIS DEUX FOIS : un objet dont un ANCÊTRE est lui aussi dans la liste
        n'est pas effacé séparément (le marcheur `M` est dans `G.courbes` et ses deux
        lectures dans `G.etiquettes` — sans ce test, elles prendraient deux `FadeOut`).
        ⚠️ Le test d'ancêtre est en n², et c'est assumé : n passe rarement dix.
        """
        objets = [G.ax, G.etiq] + list(getattr(G, "courbes", [])) \
            + list(getattr(G, "etiquettes", []))
        # dédoublonnage par identité, en gardant l'ordre
        vus, uniques = set(), []
        for m in objets:
            if m is not None and id(m) not in vus:
                vus.add(id(m))
                uniques.append(m)

        # ⭐ LA FAMILLE DE LA SCÈNE : tout ce qui est réellement affiché, à quelque
        # niveau que ce soit. C'est la correction : `self.mobjects` seul ne voit que
        # le premier niveau.
        a_lecran = set()
        for m in self.mobjects:
            a_lecran.update(id(f) for f in m.get_family())

        familles = {id(m): {id(f) for f in m.get_family()} for m in uniques}

        sortie, trouves = [], 0
        for m in uniques:
            if id(m) not in a_lecran:
                continue
            trouves += 1
            # un ANCÊTRE déjà dans la liste l'emporte : on ne l'efface pas deux fois
            if any(k != id(m) and id(m) in fam for k, fam in familles.items()):
                continue
            sortie.append(FadeOut(m))

        if uniques and not sortie:
            print(f"EFFACEMENT-VIDE {getattr(self, '_cle_voix', '?')} : "
                  f"g_effacer n'efface RIEN — {len(uniques)} objet(s) inscrit(s) sur "
                  f"ce repere, {trouves} trouve(s) a l'ecran. L'episode a sans doute "
                  f"fait `self.add(G)` au lieu de `self.add(G.ax, G.etiq, G.cf)`, ou "
                  f"le repere n'a jamais ete affiche.", flush=True)
        return sortie

    def _dans_cadre(self, mob, marge=0.18):
        """⛔⛔ UN SVG COUPE CE QUI DÉPASSE, SANS UN MOT. Le dry run ne le dit pas,
        l'audit ne le dit pas : un texte hors cadre est simplement absent de l'image.
        D'où ce test, appelé à chaque pose d'étiquette.
        ⚠️ Les bornes sont celles du 16:9. ⛔ Le socle des SHORTS le RÉÉCRIT sur le
        cadre réel : en 9:16 la marge utile s'arrête à x = 2,115, et ces ±7,1
        laisseraient passer une étiquette largement hors de l'image."""
        g, d = mob.get_left()[0], mob.get_right()[0]
        b, h = mob.get_bottom()[1], mob.get_top()[1]
        return (g > -7.1 + marge and d < 7.1 - marge
                and b > -4.0 + marge and h < 4.0 - marge)

    def _chevauche(self, G, mob):
        """`mob` touche-t-il un texte déjà posé sur CE repère ? ⭐ Avec la marge
        `ECART` : un lecteur a besoin d'un BLANC entre deux textes, pas seulement de
        deux boîtes qui ne se croisent pas. Seuil étalonné sur l'image par la série
        sinus-cosinus — à 0,05 deux étiquettes passaient le test et se lisaient
        collées."""
        for autre in G.etiquettes:
            if (abs(mob.get_center()[0] - autre.get_center()[0])
                    < (mob.width + autre.width) / 2 + ECART
                    and abs(mob.get_center()[1] - autre.get_center()[1])
                    < (mob.height + autre.height) / 2 + ECART):
                return True
        return False

    def _g_etiq(self, G, texte, ancre, essais, color=WHITE, fs=24, buff=0.14,
                quoi="etiq", hors_audit=False):
        """LA POSEUSE D'ÉTIQUETTE DE LA SÉRIE — et il n'y en a qu'une.

        Elle essaie les places de `essais` dans l'ordre, garde la PREMIÈRE qui est
        dans le cadre et ne chevauche aucun texte déjà posé sur CE graphe, et CRIE si
        aucune n'est libre.

        ⭐ L'ordre des essais garde la place habituelle EN PREMIER : sur un repère
        pleine taille, rien ne bouge.
        ⭐⭐ « CHANGER DE PLACE, PAS DÉPLACER UN PEU » — la leçon du § 19.6 de la note
        du logarithme : un essai à un demi-pas (juste au-dessus du point d'ancrage)
        retombe sur la courbe, qui est l'objet qu'on voulait éviter. Les essais d'une
        étiquette sortent donc du couloir d'un coup, en diagonale.
        ⛔⛔ ET LE REGISTRE VIT SUR `G`, PAS SUR LA SCÈNE : un écran de QUESTION
        construit son repère, l'écran de RÉPONSE le réutilise sans `clear()`, et
        `dire()` vient de vider tout registre porté par la scène. La bonne portée
        n'est ni l'appel ni l'écran, c'est LE REPÈRE."""
        t = self._lisible(self.t(texte, fs, color))
        # ⛔⛔ UN NOMBRE QU'ON LIT SUR UNE FIGURE SORT DE L'AUDIT, ET C'EST UNE
        # INCOHÉRENCE DU SOCLE VOISIN QUI EST CORRIGÉE ICI. `AUDIT=1` cherche chaque
        # nombre affiché dans le TEXTE de la voix. Une valeur posée sur un axe, ou le
        # « +1 » d'un triangle de pente, est un nombre qu'on LIT — exactement comme
        # une graduation, qui est `sans_audit` depuis toujours.
        # ⚠️ Et dans le socle du logarithme la MÊME étiquette était auditée ou non
        # selon le hasard : `m_valeur_axe` RECOLORE la graduation quand l'axe porte
        # déjà cette valeur (donc elle rend un objet `sans_audit`), et en pose une
        # neuve sinon (donc auditée). Mesuré sur E1 de cette série : `05-appliquer`
        # criait `AUDIT-ABSENT « 3 »` parce que la voix dit « à la troisième seconde »
        # et l'écran écrit « 3 » — un faux positif que rien ne distinguait d'un vrai.
        # ⭐ `lettres()` et pas `sans_audit()` : `AUDIT_TOUT=1` les rend visibles, donc
        # l'inventaire de ce que l'audit ne couvre pas reste possible.
        if hors_audit:
            self.lettres(t)
        for i, d in enumerate(essais):
            b = buff if not isinstance(d, tuple) else d[1]
            dd = d if not isinstance(d, tuple) else d[0]
            t.next_to(ancre, dd, buff=b)
            if self._dans_cadre(t) and not self._chevauche(G, t):
                break
        else:
            i = len(essais) - 1
            print(f"RECOUVREMENT {quoi} « {texte[:22]} » : aucune des {len(essais)} "
                  f"places n'est libre sur ce repere (cote reduit ?)", flush=True)
        if i:
            print(f"PLACE {getattr(self, '_cle_voix', '?')} {quoi} « {texte[:22]} » : "
                  f"essai n° {i + 1}/{len(essais)}", flush=True)
        G.etiquettes.append(t)
        return t

    def g_etiq_courbe(self, G, nom, x=None, color=None, fs=26, dessous=False):
        """Le nom d'une courbe, posé sur elle. ⛔ Sans ça, deux courbes de couleurs
        différentes restent deux courbes de couleurs différentes : l'élève doit
        pouvoir les NOMMER.

        ⭐⭐ LA TAILLE D'UNE ÉTIQUETTE EST ABSOLUE, CELLE DE LA FIGURE NE L'EST PAS —
        c'est le mécanisme qui a coûté deux défauts à la série du logarithme (§ 20.4).
        Le placement qui dégage l'axe sur un repère de 4,9 tombe dessus sur un repère
        de 2,9. D'où le passage par `_g_etiq`, qui MESURE au lieu de supposer."""
        x = G.x1 - 0.12 * (G.x1 - G.x0) if x is None else x
        color = color or G.cf.get_color()
        ancre = G.ax.c2p(x, float(G.f(x)))
        essais = ([DOWN + RIGHT, DOWN, RIGHT, (DOWN + RIGHT) * 1.9, UP + RIGHT]
                  if dessous else
                  [UP + RIGHT, UP, RIGHT, (UP + RIGHT) * 1.9, DOWN + RIGHT, LEFT])
        return self._g_etiq(G, nom, ancre, essais, color, fs, 0.12, "etiq_courbe")

    def g_pt(self, G, x, y, color=VERT_OK, r=0.085):
        return Dot(G.ax.c2p(x, y), color=color, radius=r)

    def g_pt_nomme(self, G, x, y, texte, color=VERT_OK, fs=24, fuite=None):
        """Un point et son étiquette, posée LOIN de ce qui est déjà là."""
        p = self.g_pt(G, x, y, color)
        essais = ([fuite] if fuite is not None else []) + [
            UP + RIGHT, DOWN + RIGHT, UP + LEFT, DOWN + LEFT, UP, DOWN, LEFT, RIGHT]
        t = self._g_etiq(G, texte, p, essais, color, fs, 0.14, "pt_nomme")
        return VGroup(p, t)

    def g_valeur_axe(self, G, axe, v, texte, color=None, fs=24):
        """Une valeur posée SUR un axe, à l'endroit où elle est lue.

        ⭐⭐ SI L'AXE PORTE DÉJÀ CETTE VALEUR, ON LA RECOLORE au lieu d'en poser une
        seconde — et c'est la vraie cause du défaut mesuré sur la série voisine, pas
        le placement : on y écrivait un « 2 » ambre par-dessus la courbe pour désigner
        une abscisse que l'axe écrivait déjà en blanc, 0,4 unité plus bas.
        ⛔⛔ ON S'ÉCARTE PERPENDICULAIREMENT À L'AXE, JAMAIS LE LONG : glisser un « 2 »
        de 0,4 vers la droite le ferait désigner une AUTRE abscisse, et une étiquette
        de valeur qui bouge le long de son axe devient FAUSSE — c'est pire qu'un
        chevauchement. On ne traverse de l'autre côté qu'en dernier recours, parce que
        de l'autre côté il y a les COURBES, que le registre ne surveille pas."""
        color = color or (BLEU_CALCUL if axe == "y" else WHITE)
        ax_x = 0 if G.xr[0] <= 0 <= G.xr[1] else G.xr[0]
        ax_y = 0 if G.yr[0] <= 0 <= G.yr[1] else G.yr[0]
        ancre = G.ax.c2p(v, ax_y) if axe == "x" else G.ax.c2p(ax_x, v)
        axe_i = 0 if axe == "x" else 1
        for e in G.etiquettes:
            if getattr(e, "original_text", "") != texte:
                continue
            if abs(e.get_center()[axe_i] - ancre[axe_i]) < 0.28:
                e.set_color(color)
                return e
        ecart = 0.46 if axe == "x" else 0.62
        d1, d2 = (DOWN, UP) if axe == "x" else (LEFT, RIGHT)
        essais = [(d1, 0.16), (d1, 0.16 + ecart), (d2, 0.16), (d2, 0.16 + ecart)]
        return self._g_etiq(G, texte, ancre, essais, color, fs, 0.16, "valeur_axe",
                            hors_audit=True)

    def g_frontiere(self, G, axe, v, color=JAUNE_TITRE, sw=3):
        """La droite x = v ou y = v, en pointillés, et INSCRITE au registre des
        frontières — `_coupee` s'en sert pour ne pas faire barrer un texte par un
        trait."""
        if axe == "y":
            l = DashedLine(G.ax.c2p(G.xr[0], v), G.ax.c2p(G.xr[1], v),
                           color=color, stroke_width=sw)
        else:
            l = DashedLine(G.ax.c2p(v, G.yr[0]), G.ax.c2p(v, G.yr[1]),
                           color=color, stroke_width=sw)
        self._noter_frontiere(axe, float(l.get_center()[0 if axe == "x" else 1]))
        self.sans_audit(l)
        l.set_z_index(-1)
        return l

    # ── ⭐⭐⭐ LE REGISTRE : TOUT CE QUE CETTE BOÎTE POSE S'Y INSCRIT ──────────

    def _g_inscrire(self, G, *objets):
        """Inscrire au registre `G.courbes` tout objet posé sur le repère `G`.

        ⛔⛔ POURQUOI CETTE MÉTHODE EXISTE, ET CE QU'ELLE CORRIGE. `g_effacer(G)` ne
        connaît que `G.ax`, `G.etiq`, `G.courbes` et `G.etiquettes` : un objet qui
        n'est inscrit dans aucun des quatre **survit à l'effacement**, et personne ne
        le dit. Chez la série « dérivation et variations », `g_tangente()`,
        `g_secante()` et `g_triangle_pente()` rendaient un mobject et ne l'inscrivaient
        nulle part — **deux des douze défauts visuels de cette série viennent de là** :
        un objet posé sur un écran de QUESTION restait à l'écran par-dessus la réponse.
        Elle n'a pas pu corriger son socle, seize planches déjà regardées auraient été
        périmées. Ici le socle est NEUF, donc c'est le jour où ça se répare.
        ⭐ L'inscription est faite PAR LE SOCLE, dans `g_marcheur`, `g_couloir`,
        `g_mur` et `g_fleche_infini`. ⛔ Pas de `FadeOut` ajouté à la main dans un
        épisode : « un contournement par épisode est un contournement qu'un épisode
        oubliera ».
        ⚠️ Donc un épisode ajoute l'objet RENDU, pas ses morceaux : `self.play(
        FadeIn(M))` et non `self.play(FadeIn(M.pt), FadeIn(M.proj_x))`. `g_effacer`
        teste `m in self.mobjects`, et un enfant ajouté tout seul n'y figure pas sous
        le nom du parent.
        """
        inscrits = [m for m in objets if m is not None]
        G.courbes = list(getattr(G, "courbes", [])) + inscrits
        return objets[0] if len(objets) == 1 else tuple(objets)

    def _bornes_cadre(self, marge=0.18):
        """Les demi-largeurs UTILES du cadre réel (marge de 3 %), lues sur `config`.

        ⛔⛔ PAS DE CONSTANTE ÉCRITE EN DUR, ET C'EST LA MÊME FAUTE QUE CELLE QUE
        `der_ecrans_short.py` A CORRIGÉE SUR `_dans_cadre` : ±7,1 et ±4,0 sont les
        bornes du 16:9. En 9:16 `config.frame_width` vaut 4,5, donc la marge utile
        s'arrête à x = ±2,115 — une pointe de flèche posée à x = 3 passerait un test
        écrit en dur tout en étant HORS de l'image, et un SVG coupe ce qui dépasse sans
        un mot. ⚠️ Lu à l'APPEL, jamais à l'import : `config.frame_width` ne vaut 4,5
        qu'après l'initialisation d'une scène de short."""
        bx = config.frame_width / 2 - config.frame_width * 0.03
        by = config.frame_height / 2 - config.frame_width * 0.03
        return bx - marge, by - marge

    # ── ⭐⭐ LE MARCHEUR — LE GESTE DE LA SÉRIE ──────────────────────────────

    def _m_etiq(self, G, axe, v, color, fs=24):
        """La valeur LUE sur un axe par le marcheur, posée par `_g_etiq`.

        ⛔⛔ ELLE NE PASSE PAS PAR `g_valeur_axe`, ET C'EST MESURABLE : `g_valeur_axe`
        RECOLORE la graduation de l'axe quand l'axe porte déjà cette valeur, et rend
        CET objet-là. Un marcheur qui transforme ensuite son étiquette transformerait
        alors **la graduation de l'axe** en la valeur suivante — l'axe se mettrait à
        mentir. Le marcheur pose donc toujours sa propre étiquette.
        ⛔⛔ ET ON S'ÉCARTE PERPENDICULAIREMENT À L'AXE, JAMAIS LE LONG : glisser un
        « 2 » de 0,4 vers la droite le ferait désigner une AUTRE abscisse, et une
        étiquette de valeur qui bouge le long de son axe devient FAUSSE — c'est pire
        qu'un chevauchement. Mêmes essais que `g_valeur_axe`, pour la même raison."""
        ax_x = 0 if G.xr[0] <= 0 <= G.xr[1] else G.xr[0]
        ax_y = 0 if G.yr[0] <= 0 <= G.yr[1] else G.yr[0]
        ancre = G.ax.c2p(v, ax_y) if axe == "x" else G.ax.c2p(ax_x, v)
        ecart = 0.46 if axe == "x" else 0.62
        d1, d2 = (DOWN, UP) if axe == "x" else (LEFT, RIGHT)
        essais = [(d1, 0.16), (d1, 0.16 + ecart), (d2, 0.16), (d2, 0.16 + ecart)]
        return self._g_etiq(G, self.nombre(round(float(v), 3)), ancre, essais, color,
                            fs, 0.16, f"marcheur_{axe}", hors_audit=True)

    def g_marcheur(self, G, xs, color=VIOLET_ACCENT, lire=True):
        """⭐⭐ LE GESTE DE LA SÉRIE : un point qui MARCHE sur la courbe, et les deux
        valeurs qu'on lit sur les axes à chaque pas.

        `xs`   : la LISTE des abscisses successives. Le marcheur naît en `xs[0]`, et
                 `M.vers()` sans argument avance au suivant de la liste.
        `lire` : False pour un marcheur NU (le point seul, sans pointillés ni valeurs)
                 — pour un écran où l'on veut le mouvement sans le chiffre.

        Rendu ADRESSABLE : `M.pt`, `M.proj_x` (le pointillé qui descend sur l'axe des
        abscisses), `M.proj_y` (celui qui va sur l'axe des ordonnées), `M.etiq_x`,
        `M.etiq_y`, `M.x` (l'abscisse courante), `M.xs`.
        ⭐ `M.vers(x)` rend **LES ANIMATIONS** du pas suivant, pas un `play` : c'est
        l'épisode qui joue, et c'est lui qui décide de la durée et de ce qui bouge en
        même temps. `self.play(*M.vers(2.5))`.
        ⛔ Les deux valeurs lues sont posées par `_g_etiq` (via `_m_etiq`), jamais à la
        main : c'est elle qui vérifie le cadre, le registre, et qui CRIE quand aucune
        place n'est libre.
        ⛔⛔ TOUT LE MARCHEUR EST INSCRIT DANS `G.courbes` — voir `_g_inscrire`. Un
        épisode joue `FadeIn(M)`, pas `FadeIn(M.pt)`.

        ⚠️⚠️ CE QUE LE BANC D'ESSAI A MESURÉ, ET QUI EST UNE LIMITE, PAS UN DÉFAUT :
        sur un repère dont l'axe des ordonnées est au bord gauche (x de 0 à 8), les
        graduations occupent la GAUCHE de l'axe, donc la lecture du marcheur part à
        DROITE — c'est-à-dire DANS la figure, par-dessus la courbe. `_g_etiq` ne
        compare qu'aux TEXTES, jamais aux tracés (§ 6.1 de la note de la série
        voisine) : **personne ne verra une lecture traversée par la courbe, sauf
        l'œil sur l'image.** ⭐ Le levier d'écriture est la FENÊTRE : un `xr` qui
        commence avant 0 remet l'axe des ordonnées à l'intérieur du repère, et la
        lecture retrouve de la place à gauche.
        ⚠️⚠️ ET EN 9:16 C'EST PLUS SERRÉ ENCORE — mesuré au banc : sur un repère de
        3,6 de large (ce que la marge d'un short autorise), les deux lectures sortent
        à `essai n° 4/4` avec un `RECOUVREMENT` : **aucune des quatre places n'est
        libre**. ⭐ Donc dans un short, soit on prend `lire=False` et on dit la valeur
        à la voix, soit on ne lit QU'UN axe à la fois. Un short qui lit les deux sur
        un petit repère sortira une figure illisible, et le socle l'aura dit.
        ⚠️ Mesuré aussi : la lecture en x d'un pas qui tombe sur une GRADUATION (x = 2
        sur un axe gradué 2) part à l'essai n° 2, soit 0,46 plus bas. C'est voulu — et
        c'est pour ça que le marcheur ne passe pas par `g_valeur_axe`, qui aurait
        recoloré la graduation au lieu d'écarter la lecture (voir `_m_etiq`).

        ⛔⛔ LE GARDE `HORS-FENETRE` SE PRONONCE À LA CONSTRUCTION, PAS AU PAS FAUTIF,
        et c'est délibéré : au moment du pas, l'écran est déjà écrit et le journal du
        dry run ne dit plus à quel écran le défaut appartient. On connaît toute la
        marche dès l'appel — donc on la mesure dès l'appel, et on dit COMBIEN de pas
        sur combien sortent, avec la pire valeur."""
        cle = getattr(self, "_cle_voix", "?")
        xs = [float(x) for x in xs]
        if not xs:
            raise ValueError("g_marcheur : `xs` est la LISTE des abscisses successives "
                             "du marcheur, et elle est VIDE — il faut au moins le "
                             "point de départ")
        dehors = []
        for x in xs:
            yx = float(G.f(x))
            if not (G.xr[0] - 1e-9 <= x <= G.xr[1] + 1e-9):
                dehors.append((x, yx, "abscisses"))
            elif not (G.yr[0] - 1e-9 <= yx <= G.yr[1] + 1e-9):
                dehors.append((x, yx, "ordonnees"))
        if dehors:
            px, py, quel = max(dehors, key=lambda c: abs(c[1]))
            print(f"HORS-FENETRE {cle} g_marcheur : {len(dehors)}/{len(xs)} pas sortent "
                  f"de la fenetre x[{G.xr[0]} ; {G.xr[1]}] y[{G.yr[0]} ; {G.yr[1]}] — au "
                  f"pire ({px:.3f} ; {py:.3f}), hors de l'axe des {quel}", flush=True)

        y0 = float(G.f(xs[0]))
        M = VGroup()
        M.pt = Dot(G.ax.c2p(xs[0], y0), color=color, radius=0.095)
        M.add(M.pt)
        M.proj_x = M.proj_y = M.etiq_x = M.etiq_y = None
        if lire:
            proj = self.pointilles(G.ax, xs[0], y0, color=color)
            M.proj_x, M.proj_y = proj[0], proj[1]
            M.etiq_x = self._m_etiq(G, "x", xs[0], color)
            M.etiq_y = self._m_etiq(G, "y", y0, color)
            M.add(M.proj_x, M.proj_y, M.etiq_x, M.etiq_y)
        self.sans_audit(M.pt)
        M.xs, M.i, M.x, M.color, M.lire = xs, 0, xs[0], color, lire

        def vers(x=None, run_time=0.8):
            """LES ANIMATIONS du pas suivant — ⛔ pas un `play`.

            Sans argument : le suivant de `M.xs`. Le point suit LA COURBE (pas une
            corde : un marcheur qui coupe au plus court ne marche pas sur la courbe,
            et c'est précisément ce que la série montre).
            ⛔⛔ LES POINTILLÉS ET LES ÉTIQUETTES SE TRANSFORMENT EN PLACE
            (`Transform`), ils ne sont pas remplacés : le mobject garde son identité,
            donc il reste celui qui est inscrit dans `M`, dans `G.courbes` et dans
            `G.etiquettes`. Un `ReplacementTransform` laisserait trois registres
            pointer sur un objet mort.
            ✅✅ ET LES DEUX LECTURES, ELLES, NE MORPHENT PAS : elles passent par
            `LectureEnDeuxTemps` (voir en tête de fichier). Le morphe a été REGARDÉ à
            mi-course le 01/12, avant le premier épisode, et il se lit comme un texte
            CORROMPU — pas comme un chiffre qui change. ⛔ La durée d'un pas n'a pas
            bougé pour autant : la disparition prend la première moitié, l'apparition
            la seconde.
            ⭐ Ce qui garde son mouvement continu, et c'est voulu : le point, son
            chemin sur la courbe, et les deux pointillés. C'est le geste de la série.
            Les pointillés ont été regardés aussi : ils morphent proprement (un
            `DashedLine` vers un autre `DashedLine`, pas un contour de glyphe)."""
            if x is None:
                if M.i + 1 >= len(M.xs):
                    raise ValueError(
                        f"g_marcheur.vers() : le marcheur est au dernier pas de sa "
                        f"liste ({len(M.xs)} abscisses) — passer une abscisse "
                        f"explicite, ou allonger `xs`")
                M.i += 1
                x = M.xs[M.i]
            else:
                x = float(x)
                if x in M.xs:
                    M.i = M.xs.index(x)
            xa = M.x
            if abs(x - xa) < 1e-9:
                raise ValueError(f"g_marcheur.vers({x}) : le pas est NUL (on y est "
                                 f"déjà) — un `play` sur une animation vide ne dit "
                                 f"rien et dure quand même")
            y = float(G.f(x))
            chemin = G.ax.plot(G.f, x_range=[min(xa, x), max(xa, x)])
            if x < xa:
                chemin.reverse_points()
            anims = [MoveAlongPath(M.pt, chemin, run_time=run_time)]
            if M.proj_x is not None:
                neuf = self.pointilles(G.ax, x, y, color=M.color)
                anims += [Transform(M.proj_x, neuf[0], run_time=run_time),
                          Transform(M.proj_y, neuf[1], run_time=run_time)]
            if M.etiq_x is not None:
                for e, axe, v in ((M.etiq_x, "x", x), (M.etiq_y, "y", y)):
                    # ⛔⛔ ON RETIRE L'ÉTIQUETTE EN PLACE DU REGISTRE AVANT DE CHERCHER
                    # OÙ VA LA NEUVE. Sinon `_g_etiq` évite la place de l'étiquette
                    # qu'il est justement en train de remplacer, et chaque pas pousse
                    # la lecture un cran plus loin de son axe — au quatrième pas elle
                    # est hors cadre. ⭐ Puis on retire la NEUVE, qui ne vivra pas :
                    # c'est `e`, déjà inscrite partout, qui se transforme en elle.
                    if e in G.etiquettes:
                        G.etiquettes.remove(e)
                    n = self._m_etiq(G, axe, v, M.color)
                    if n in G.etiquettes:
                        G.etiquettes.remove(n)
                    G.etiquettes.append(e)
                    # ⛔⛔ ET ON RECOPIE `original_text`. `Transform` recopie les
                    # POINTS, pas les attributs : sans cette ligne, l'étiquette
                    # afficherait « 2,875 » et dirait s'appeler « 2,5 » pour
                    # toujours. Or `g_valeur_axe` DÉCIDE sur `original_text` (elle
                    # recolore au lieu de poser un doublon) : un épisode qui poserait
                    # ensuite la valeur limite sur le même axe se verrait recolorer la
                    # mauvaise étiquette, ou poser un doublon par-dessus celle du
                    # marcheur. Mesuré au banc d'essai : sans la ligne, les trois pas
                    # rendaient tous `etiq_y.original_text == '2,5'`.
                    e.original_text = n.original_text
                    # ⭐⭐ DEUX TEMPS, PAS UN MORPHE — voir `LectureEnDeuxTemps` en
                    # tete de fichier : le morphe a ete REGARDE a mi-course et il se
                    # lit comme un texte corrompu. Meme duree, meme identite d'objet,
                    # aucune valeur intermediaire a l'ecran.
                    anims.append(LectureEnDeuxTemps(e, n, run_time=run_time))
            M.x = x
            return anims

        M.vers = vers
        return self._g_inscrire(G, M)

    # ── ⭐⭐ LE COULOIR, LE MUR, LA FLÈCHE ───────────────────────────────────

    def g_couloir(self, G, L, demi, color=ORANGE_RETENUE, depuis=None):
        """⭐⭐ LA BANDE y = L ± `demi`, ET LA DROITE y = L.

        `depuis=x0` ne dessine la bande qu'à DROITE de x0 — et c'est tout le propos :
        c'est ce qui fait voir « à partir d'un moment, elle ne quitte plus la bande ».
        La droite y = L, elle, traverse toute la fenêtre : c'est la limite, elle est
        là depuis le début.

        Adressable : `C.bande`, `C.droite`, `C.L`, `C.demi`, `C.depuis`.
        ⛔⛔ GARDE `HORS-FENETRE` : si L + demi ou L − demi sort de `G.yr`, on CRIE
        AVEC LA VALEUR. Une bande coupée par le bord de la fenêtre se lit comme une
        bande qui s'arrête, c'est-à-dire comme le contraire de ce qu'on montre — et un
        SVG coupe ce qui dépasse sans un mot.
        ⛔ La droite y = L est inscrite au registre des FRONTIÈRES : `_coupee` s'en
        sert pour ne pas faire barrer un texte par un trait.
        ⛔⛔ INSCRITE DANS `G.courbes` — voir `_g_inscrire`."""
        cle = getattr(self, "_cle_voix", "?")
        L, demi = float(L), abs(float(demi))
        for nom, v in (("L + demi", L + demi), ("L − demi", L - demi)):
            if not (G.yr[0] - 1e-9 <= v <= G.yr[1] + 1e-9):
                print(f"HORS-FENETRE {cle} g_couloir : {nom} = {v:.3f} sort de "
                      f"[{G.yr[0]} ; {G.yr[1]}] — la bande sera COUPEE par le bord, et "
                      f"une bande coupee se lit comme une bande qui s'arrete",
                      flush=True)
        x0 = G.xr[0] if depuis is None else float(depuis)
        if not (G.xr[0] - 1e-9 <= x0 <= G.xr[1] + 1e-9):
            print(f"HORS-FENETRE {cle} g_couloir : depuis = {x0:.3f} est hors de "
                  f"[{G.xr[0]} ; {G.xr[1]}] — ramene au bord de la fenetre", flush=True)
            x0 = min(max(x0, G.xr[0]), G.xr[1])
        # ⛔⛔⛔ LE GARDE `COULOIR-VIDE`, ET IL A ETE PAYE PAR DEUX FAUTES DE
        # MATHEMATIQUES (02/12/2026), trouvees A L'OEIL par une lectrice et
        # reverifiees par le calcul :
        #   · e5 `02-idee` : bande [97 ; 103] dessinee « des 6 min », alors que
        #     C(6) = 92,74 — la courbe n'y entre qu'a t = 8,21. L'ecran ET la voix
        #     affirmaient donc quelque chose que la figure contredisait ;
        #   · e5 `05-appliquer` : bande [2,4 ; 3,6] depuis x = 4, ou f(x) = 3 + 4/(x−1)
        #     ne descend sous 3,6 qu'a partir de x = 7,67 — hors fenetre. **Une boite
        #     vide sous la courbe**, sur l'episode dont le couloir EST le geste.
        # ⭐⭐ AUCUNE DES 17 FAMILLES NE POUVAIT LES VOIR : `HORS-FENETRE` regarde si
        # la bande sort du cadre, pas si la COURBE y est. Le controle tient pourtant
        # en une ligne — `|f(depuis) − L| <= demi` — et c'est tout l'ecart entre une
        # note qui decrit une faute et un instrument qui la REFUSE.
        # ⚠️ `print` et non exception : dessiner la bande avant l'entree est parfois
        # VOULU (on montre ou elle sera). Mais alors on ne l'AFFIRME pas, et c'est a
        # l'ecriture de choisir -- la garde donne l'instant d'entree pour trancher.
        if depuis is not None and getattr(G, "f", None) is not None:
            try:
                ecart = abs(float(G.f(x0)) - float(L))
            except Exception:
                ecart = None
            if ecart is not None and ecart > float(demi) + 1e-9:
                print(f"COULOIR-VIDE {cle} g_couloir : en {x0:g} la courbe vaut "
                      f"{float(G.f(x0)):.3f}, a {ecart:.3f} de L = {L:g} — HORS de la "
                      f"bande (demi = {demi:g}). La bande commence AVANT que la courbe "
                      f"n'y entre.", flush=True)
        p = [G.ax.c2p(x0, L - demi), G.ax.c2p(G.xr[1], L - demi),
             G.ax.c2p(G.xr[1], L + demi), G.ax.c2p(x0, L + demi)]
        # ⛔⛔ LE CONTOUR, ET IL A ETE PAYE PAR UNE MESURE DE PIXELS (06/12/2026).
        # La bande etait a `stroke_width=0, fill_opacity=0.16`, et personne ne l'avait
        # jamais mesuree : sur fond noir, ORANGE_RETENUE a 0,16 rend RGB(39, 18, 3),
        # soit un contraste de **1,17:1**. Le plancher d'un element graphique non
        # textuel est 3:1, et le pointillé juste a cote est a 7,49:1 -- la bande etait
        # SIX FOIS moins contrastee que le trait qu'elle entoure.
        # ⭐⭐ ET DEUX EXPLICATIONS FAUSSES ONT PRECEDE LA MESURE : « elle est trop
        # fine » (11 px) et « c'est le brouillon 480p » (25 px en 1080p). Les deux
        # etaient des CAUSES inventees pour une OBSERVATION juste. Ni l'epaisseur ni
        # le format n'etaient la variable : c'etait l'OPACITE, identique aux deux
        # formats. ⛔ On lit le pixel AVANT d'expliquer.
        # ⛔ Monter le remplissage ne marche pas : il faut 0,60 pour atteindre 3:1
        # (0,25 -> 1,38 · 0,35 -> 1,71 · 0,50 -> 2,47 · 0,60 -> 3,13), et a 0,60 la
        # bande concurrence la courbe et avale son propre pointillé.
        # ⭐ Une region se lit par ses BORDS : deux aretes a pleine opacite donnent
        # 7,49:1 la ou il faut, et le remplissage peut rester discret. Le bord GAUCHE
        # du polygone marque en plus l'abscisse `depuis`, c'est-a-dire « a partir d'un
        # certain moment » -- ce que la bande pleine ne disait pas.
        bande = Polygon(*p, stroke_width=2, stroke_color=color,
                        fill_color=color, fill_opacity=0.16)
        droite = DashedLine(G.ax.c2p(G.xr[0], L), G.ax.c2p(G.xr[1], L),
                            color=color, stroke_width=3)
        g = VGroup(bande, droite)
        g.bande, g.droite = bande, droite
        g.L, g.demi, g.depuis = L, demi, (None if depuis is None else x0)
        self.sans_audit(g)
        g.set_z_index(-1)
        self._noter_frontiere("y", float(droite.get_center()[1]))
        return self._g_inscrire(G, g)

    def g_mur(self, G, a, color=ORANGE_RETENUE, pointille=True):
        """⭐⭐ LA VERTICALE x = a — l'asymptote verticale.

        ⛔ GARDE : si `a` est hors de `G.xr`, on CRIE avec la valeur. **Un mur hors
        fenêtre est un mur invisible**, et rien d'autre ne le dirait : un
        `DashedLine` construit hors du cadre est simplement absent de l'image, et
        l'écran montre alors une courbe qui explose sans qu'on voie contre quoi.
        ⛔ Le mur est inscrit au registre des FRONTIÈRES, comme `g_frontiere` : un
        texte barré par la verticale se lit comme une faute de notation.
        ⛔⛔ INSCRIT DANS `G.courbes` — voir `_g_inscrire`.
        ⚠️ `pointille=False` pour un mur PLEIN : à réserver au cas où le mur est une
        vraie frontière du domaine, pas une asymptote."""
        cle = getattr(self, "_cle_voix", "?")
        a = float(a)
        if not (G.xr[0] - 1e-9 <= a <= G.xr[1] + 1e-9):
            print(f"HORS-FENETRE {cle} g_mur : x = {a:.3f} est hors de "
                  f"[{G.xr[0]} ; {G.xr[1]}] — un mur hors fenetre est un mur INVISIBLE",
                  flush=True)
        cls = DashedLine if pointille else Line
        l = cls(G.ax.c2p(a, G.yr[0]), G.ax.c2p(a, G.yr[1]), color=color, stroke_width=3)
        l.a = a
        self.sans_audit(l)
        l.set_z_index(-1)
        self._noter_frontiere("x", float(l.get_center()[0]))
        return self._g_inscrire(G, l)

    def g_fleche_infini(self, G, axe, sens):
        """⭐ LA FLÈCHE « ON CONTINUE », au bout d'un axe.

        `axe` vaut « x » ou « y », `sens` vaut +1 (vers le haut / la droite) ou −1.
        ⭐ Elle prolonge l'AXE, donc elle a la couleur de l'axe : ce qu'elle dit est
        « l'axe ne s'arrête pas là », pas « la fonction explose ». Le comportement de
        la fonction se dit avec `g_couloir` ou `g_mur`.
        ⚠️ BORNÉE AU CADRE, et lue sur le cadre RÉEL (`_bornes_cadre`) : en 9:16 un
        ±7,1 écrit en dur laisserait la pointe hors de l'image.
        ⛔ Si la pointe doit être ramenée, on le DIT — un rognage silencieux est
        exactement le défaut que ce garde existe pour attraper. Et si le rognage fait
        disparaître la flèche, on LÈVE : une flèche de 2 px n'est pas une flèche, et
        la figure est à refaire.
        ⛔⛔ INSCRITE DANS `G.courbes` — voir `_g_inscrire`."""
        cle = getattr(self, "_cle_voix", "?")
        if axe not in ("x", "y"):
            raise ValueError(f"g_fleche_infini : `axe` vaut « x » ou « y », "
                             f"pas « {axe} »")
        s = 1 if float(sens) >= 0 else -1
        ax_x = 0 if G.xr[0] <= 0 <= G.xr[1] else G.xr[0]
        ax_y = 0 if G.yr[0] <= 0 <= G.yr[1] else G.yr[0]
        if axe == "x":
            v1 = G.xr[1] if s > 0 else G.xr[0]
            v0 = v1 - s * 0.14 * (G.xr[1] - G.xr[0])
            p0, p1 = G.ax.c2p(v0, ax_y), G.ax.c2p(v1, ax_y)
        else:
            v1 = G.yr[1] if s > 0 else G.yr[0]
            v0 = v1 - s * 0.14 * (G.yr[1] - G.yr[0])
            p0, p1 = G.ax.c2p(ax_x, v0), G.ax.c2p(ax_x, v1)
        bx, by = self._bornes_cadre()

        def borner(p):
            return np.array([min(max(float(p[0]), -bx), bx),
                             min(max(float(p[1]), -by), by), 0.0])

        q0, q1 = borner(p0), borner(p1)
        if float(np.linalg.norm(q1 - p1)) > 1e-6:
            print(f"HORS-CADRE {cle} g_fleche_infini {axe}{'+' if s > 0 else '-'} : la "
                  f"pointe est ramenee de ({p1[0]:.2f} ; {p1[1]:.2f}) a ({q1[0]:.2f} ; "
                  f"{q1[1]:.2f}) — le bout de l'axe lui-meme sort du cadre "
                  f"(bornes utiles {bx:.3f} / {by:.3f})", flush=True)
        if float(np.linalg.norm(q1 - q0)) < 0.12:
            raise ValueError(
                f"g_fleche_infini({axe}, {s}) : apres bornage il reste "
                f"{float(np.linalg.norm(q1 - q0)):.3f} unite de longueur — le bout de "
                f"l'axe est hors du cadre, c'est la FENETRE ou le centre du repere "
                f"qu'il faut reprendre, pas la fleche")
        fl = Arrow(q0, q1, buff=0, stroke_width=4,
                   max_tip_length_to_length_ratio=0.35, color=GREY_A)
        self.sans_audit(fl)
        return self._g_inscrire(G, fl)

    # ── ⭐ LA TABLE DES OPÉRATIONS SUR LES LIMITES (épisode 2) ───────────────

    # ⭐⭐ LES QUATRE FORMES INDÉTERMINÉES, ÉCRITES UNE SEULE FOIS. Ce sont elles que
    # l'épisode 2 doit faire reconnaître : tout le reste de la table est une règle qui
    # marche, et ces quatre-là sont les cas où il faut TRAVAILLER.
    FORMES_INDETERMINEES = ("∞ − ∞", "0 × ∞", "∞/∞", "0/0")

    # ⭐⭐ LA PLACE OFFERTE À UNE TABLE DANS CE FORMAT — (centre x, largeur, hauteur).
    # ⛔⛔ ELLE EST ICI, ET PAS DANS `tab_limites`, PARCE QUE LE SOCLE DES SHORTS
    # EMPRUNTE `tab_limites` : trois nombres du 16:9 écrits dans le corps de la
    # méthode auraient posé la table à x = −3,55 sur un cadre large de 4,5, donc
    # ENTIÈREMENT hors de l'image — et un SVG coupe ce qui dépasse sans un mot.
    # C'est la même faute que les ±7,1 de `_dans_cadre`, à un autre endroit.
    # ⚠️ Les trois chiffres du PAYSAGE sont mesurés : la colonne de droite commence à
    # x = 2,2, la marge de 3 % s'arrête à 6,68, et `BORDS=1` avait sorti
    # `x[−6,80 ; −0,20]` sur la chaîne de la série voisine pour une largeur de 6,6 —
    # 6,2 centrée en −3,55 tient avec 0,03 de reste à gauche. 4,3 de haut laisse la
    # bande du titre et celle de Ti-Margo.
    TABLE_PLACE = (-3.55, 6.2, 4.3)

    # Les écritures que la détection automatique reconnaît, après suppression des
    # espaces et des parenthèses.
    # ⛔⛔ ET C'EST UNE LISTE TENUE À LA MAIN : toute autre écriture passerait en BLANC
    # sans un mot. D'où les deux garde-fous qui l'accompagnent : une case peut être
    # donnée en couple `(texte, True)` pour FORCER le rouge, et `tab_limites` imprime
    # toujours COMBIEN de cases rouges sur combien de cases lues — un compte qu'on
    # confronte à ce qu'on voulait. Un instrument qui ne dit pas combien il a regardé
    # rend un zéro qui ne vaut rien.
    _INDETERMINEES_LUES = {
        "∞−∞", "+∞−∞", "+∞−+∞", "−∞+∞", "−∞++∞", "∞−+∞",
        "0×∞", "0×+∞", "0×−∞", "∞×0", "+∞×0", "−∞×0",
        "∞/∞", "+∞/+∞", "+∞/−∞", "−∞/+∞", "−∞/−∞", "∞/+∞", "+∞/∞",
        "0/0",
    }

    @staticmethod
    def _tl_normaliser(s):
        for c in (" ", " ", " ", " ", "(", ")"):
            s = s.replace(c, "")
        return s

    def _tl_case(self, cell, fs):
        """Une case de la table : un texte, ou un couple `(texte, indeterminee)`.
        ⭐ Le couple est l'échappatoire explicite quand l'écriture n'est pas dans
        `_INDETERMINEES_LUES` — comme une graduation de `plan_axes` peut être un
        couple `(valeur, texte)`, et pour la même raison : la donnée dit ce que la
        détection ne peut pas deviner."""
        if isinstance(cell, (tuple, list)):
            texte, indet = str(cell[0]), bool(cell[1])
        else:
            texte = str(cell)
            indet = self._tl_normaliser(texte) in self._INDETERMINEES_LUES
        t = self.t(texte, fs, ROUGE_LIM if indet else WHITE)
        return t, indet

    def tab_limites(self, familles, y=0.0):
        """LA TABLE DES OPÉRATIONS SUR LES LIMITES — l'objet de l'épisode 2.

        `familles` : une liste de `(titre, lignes)`, où `lignes` est une liste de
        couples `(gauche, droite)`. Chaque case est un texte, ou un couple
        `(texte, True)` pour forcer le rouge (voir `_tl_case`).

            self.tab_limites([
                ("Somme", [("L + L′", "L + L′"), ("L + ∞", "+∞"), ("∞ − ∞", "?")]),
                ("Produit", [("L × ∞ (L > 0)", "+∞"), ("0 × ∞", "?")]),
            ])

        ⭐ Les cases ordinaires sont en blanc, **les quatre formes indéterminées en
        `ROUGE_LIM`** : c'est la seule chose que l'écran doit faire reconnaître.
        Adressable : `g.titres`, `g.cases` (toutes les cases dans l'ordre),
        `g.indeterminees` (les rouges), `g.blocs` (un par famille).

        ⚠️⚠️ LA LARGEUR EST BORNÉE **ET MESURÉE SUR LES MOBJECTS**, JAMAIS DEVINÉE.
        Les colonnes sont alignées sur la case la plus large RÉELLEMENT construite, et
        le bloc entier est comparé à la place disponible. ⛔ Et s'il faut réduire, on
        le DIT : une réduction silencieuse est ce qui a fait tomber une question à
        19 px dans la série espace, et elle ne se voit nulle part ailleurs qu'à
        l'image.
        ⚠️ La place utile est lue sur `self.TABLE_PLACE`, pas écrite ici : le socle
        des SHORTS emprunte cette méthode, et les trois chiffres du 16:9 y auraient
        posé la table entièrement hors de l'image. Voir le bloc de `TABLE_PLACE`.
        ⚠️ `lettres()` et pas `sans_audit()`, contrairement à `tab_variations` :
        `AUDIT_TOUT=1` rend alors ces nombres visibles, donc l'inventaire de ce que
        l'audit ne couvre pas reste possible sur cette table."""
        cle = getattr(self, "_cle_voix", "?")
        if not familles:
            raise ValueError("tab_limites : aucune famille — la table serait vide")
        x, larg, haut = self.TABLE_PLACE
        fs = 24
        cases, rouges, titres, blocs = VGroup(), [], VGroup(), VGroup()

        # 1er temps : TOUT construire, pour pouvoir MESURER les colonnes.
        rangees = []
        for famille in familles:
            titre, lignes = famille[0], famille[1]
            t_titre = self.t(str(titre), 26, BLEU_CALCUL)
            titres.add(t_titre)
            rangs = []
            for ligne in lignes:
                if len(ligne) != 2:
                    raise ValueError(
                        f"tab_limites, famille « {titre} » : une ligne a "
                        f"{len(ligne)} case(s), il en faut 2 (gauche, droite)")
                tg, ig = self._tl_case(ligne[0], fs)
                td, idr = self._tl_case(ligne[1], fs)
                for t, i in ((tg, ig), (td, idr)):
                    cases.add(t)
                    if i:
                        rouges.append(t)
                rangs.append((tg, td))
            rangees.append((t_titre, rangs))

        # 2e temps : les colonnes, mesurées sur ce qui a été construit.
        gauches = [tg for _, rangs in rangees for tg, _ in rangs]
        fleche_modele = self.t("⟹", 22, GREY_A)
        w_g = max([float(t.width) for t in gauches] or [0.0])
        w_fl = float(fleche_modele.width)
        x_fl = w_g + 0.30
        x_d = x_fl + w_fl + 0.30

        # 3e temps : on pose.
        for t_titre, rangs in rangees:
            bloc = VGroup(t_titre)
            t_titre.move_to(P(0, 0)).align_to(P(0, 0), LEFT)
            yy = -0.42
            for tg, td in rangs:
                fl = self.t("⟹", 22, GREY_A).move_to(P(x_fl + w_fl / 2, yy))
                tg.move_to(P(0, yy)).align_to(P(0, 0), LEFT)
                td.move_to(P(0, yy)).align_to(P(x_d, 0), LEFT)
                bloc.add(tg, fl, td)
                yy -= 0.40
            blocs.add(bloc)
        blocs.arrange(DOWN, aligned_edge=LEFT, buff=0.26)
        g = VGroup(blocs)
        g.move_to(P(x, y))
        if float(g.width) > larg:
            print(f"PLACE {cle} tab_limites : {float(g.width):.2f} de large pour {larg} "
                  f"offerts — REDUITE a {larg} ({100 * larg / float(g.width):.0f} % de "
                  f"la taille demandee)", flush=True)
            g.scale_to_fit_width(larg).move_to(P(x, y))
        if float(g.height) > haut:
            print(f"PLACE {cle} tab_limites : {float(g.height):.2f} de haut pour {haut} "
                  f"offerts — c'est la TABLE qu'il faut couper en deux ecrans, pas la "
                  f"police qu'il faut baisser", flush=True)
        g.titres, g.cases, g.indeterminees, g.blocs = (titres, cases,
                                                       VGroup(*rouges), blocs)
        self.lettres(g)
        print(f"FORMES {cle} tab_limites : {len(rouges)} case(s) en ROUGE sur "
              f"{len(cases)} cases lues, {len(familles)} famille(s) — les quatre formes "
              f"attendues sont {' · '.join(self.FORMES_INDETERMINEES)}", flush=True)
        if not self._dans_cadre(g):
            print(f"HORS-CADRE {cle} tab_limites : la table sort du cadre "
                  f"(x[{float(g.get_left()[0]):.2f} ; {float(g.get_right()[0]):.2f}] "
                  f"y[{float(g.get_bottom()[1]):.2f} ; {float(g.get_top()[1]):.2f}])",
                  flush=True)
        return g

    # ── la question-pause (reprise telle quelle de espace_ecrans.py) ────────

    def carte_choix(self, lettre, corps, largeur=4.1, fs=32):
        rond = Circle(radius=0.25 * fs / 32, fill_color=BLEU_CALCUL, fill_opacity=1, stroke_width=0)
        l = Text(lettre, font_size=fs, color=WHITE, weight=BOLD).move_to(rond)
        c = corps if isinstance(corps, Mobject) else Text(corps, font_size=fs, color=WHITE)
        ligne = VGroup(VGroup(rond, l), c).arrange(RIGHT, buff=0.25)
        if ligne.width > largeur - 1.15:
            self._rapetisse(ligne, largeur - 1.15, f"carte_choix({lettre})")
            ligne.scale_to_fit_width(largeur - 1.15)
        cadre = RoundedRectangle(width=largeur, height=max(0.72, ligne.height + 0.28),
                                 corner_radius=0.14, stroke_color=BLEU_CALCUL, stroke_width=3,
                                 fill_color=FOND_CARTE, fill_opacity=1)
        ligne.move_to(cadre).align_to(cadre.get_left() + RIGHT * 0.2, LEFT)
        return VGroup(cadre, ligne)

    def q_tete(self, question, choix, largeur=4.1, xl=XL):
        """« Question ! », l'énoncé, les TROIS cartes, la pause.

        ⭐⭐ `largeur` et `xl` : une carte de 4,1 posée à x = 2,2 n'offre que 2,20 à son
        texte, et un choix de quatre lignes y tombe à 14,6 px QUELLE QUE SOIT la police
        demandée — c'est la réduction qui décide, pas la police. Le remède est la
        LARGEUR : `largeur=6.0, xl=0.6` offre 4,10, et le même choix tient à 26 px. La
        donnée de gauche doit alors s'arrêter avant x = 0,4.
        ⚠️ Le bas de `pause` doit rester au-dessus de −2,15, sinon il s'écrit sur la
        tête de Ti-Margo."""
        tete = VGroup(pastille_pause(0.38), self.t("Question !", 38, ORANGE_RETENUE)).arrange(RIGHT, buff=0.22)
        self.col(tete, 3.15)
        rebours = CompteARebours(5, r=0.34, fs=32).next_to(tete, RIGHT, buff=0.35)
        if rebours.get_right()[0] > BORD_X:
            rebours.shift(LEFT * (rebours.get_right()[0] - BORD_X))
        q = VGroup(*[x if isinstance(x, Mobject) else self.t(x, 32) for x in question])
        q.arrange(DOWN, aligned_edge=LEFT, buff=0.14)
        self.col(q, 0, xl)
        q.align_to(P(0, tete.get_bottom()[1] - 0.25), UP)
        cartes = VGroup(*[self.carte_choix(l, c, largeur=largeur)
                          for l, c in zip("ABC", choix)]).arrange(DOWN, buff=0.16)
        self.col(cartes, 0, xl)
        cartes.align_to(P(0, q.get_bottom()[1] - 0.3), UP)
        # ⛔⛔ LE REPLI SUR DEUX LIGNES SE DECIDE SUR LE RAPETISSEMENT, PAS SUR UN
        # SEUIL DE LARGEUR (02/12/2026). Il ne se declenchait que `if pause.width <
        # 3.5` — c'est-a-dire APRES que `col()` ait deja rapetisse, et seulement si le
        # rapetissement avait ete severe. Entre les deux, une phrase a 0,70 passait :
        # mesuree sur `e5 04-question` et `e5 07-question`, la phrase rituelle
        # sortait a **70 % de sa taille** sans que ce repli ne la voie.
        # ⭐⭐ On compare donc la largeur NATURELLE a celle qui sort de `col()` : tout
        # rapetissement, meme leger, bascule sur deux lignes. La phrase garde ses mots
        # — ⛔ on ne raccourcit pas une phrase rituelle, elle est identique dans les
        # 18 questions de la serie et un eleve la reconnait sans la lire.
        # ⭐ Et deux lignes la rendent plus ETROITE, donc le garde Ti-Margo de `col()`
        # (bas sous −1,95 ET droite au-dela de 5,3) ne se declenche plus : c'est la
        # largeur qui le declenchait, pas la hauteur.
        # ⛔⛔⛔ ET LE TEST SE FAIT AVANT TOUT APPEL A `col()`, PAS APRES — PARCE QUE
        # `col()` CRIE AVANT DE RENDRE LA MAIN. Ma premiere version appelait `col()`,
        # comparait les largeurs, puis remplacait l'objet par la version deux lignes.
        # Le rendu final etait bon, mais `RAPETISSE` avait DEJA imprime son alarme sur
        # un objet qu'on jetait : **un instrument qui crie sur un objet abandonne est
        # un faux temoin**, et je venais d'en fabriquer un en reparant autre chose.
        # ⭐ On calcule donc la place AVANT de poser : `col()` centre en y puis aligne
        # a gauche sur `xl`, donc le bas vaut y − h/2 et la droite xl + w. Les deux
        # conditions de `col()` sont reproduites ici, et rien n'est pose pour rien.
        brut = self.t("Mets pause, et choisis !", 32, ORANGE_RETENUE)
        _y = cartes.get_bottom()[1] - 0.45
        _bas = _y - float(brut.height) / 2
        _droite = xl + float(brut.width)
        if _droite > BORD_X or (_bas < -1.95 and _droite > 5.3):
            pause = VGroup(self.t("Mets pause,", 32, ORANGE_RETENUE),
                           self.t("et choisis !", 32, ORANGE_RETENUE))
            pause.arrange(DOWN, aligned_edge=LEFT, buff=0.08)
            pause.move_to(P(0, cartes.get_bottom()[1] - 0.2), aligned_edge=UP).align_to(P(xl, 0), LEFT)
        else:
            # ⭐ Une seule ligne, et elle TIENT : `col()` ne rapetissera pas, donc
            # aucune alarme ne sera imprimee pour rien.
            pause = self.col(brut, _y, xl)
        return tete, q, cartes, pause, rebours

    def choix2(self, l1, l2, fs=28):
        """Un choix en DEUX lignes : une phrase longue dans une carte de 4,1 tombe à
        ~10 px, illisible sur un téléphone."""
        return VGroup(self.t(l1, fs), self.t(l2, fs)).arrange(DOWN, aligned_edge=LEFT, buff=0.06)

    def choix3(self, l1, l2, l3, fs=28):
        """Un choix en TROIS lignes de 14 caractères au plus : le texte tient à ~20 px.
        ⚠️ Avec trois choix à trois lignes, la question ne doit pas dépasser DEUX
        lignes, sinon le bas des cartes descend sur Ti-Margo."""
        return VGroup(self.t(l1, fs), self.t(l2, fs), self.t(l3, fs)).arrange(
            DOWN, aligned_edge=LEFT, buff=0.06)

    def q_montrer_choix(self, cartes):
        """Les cartes paraissent quand la voix les dit, une par une."""
        voix = self._texte_voix
        deb = [voix.find(f"{L} : ") for L in "ABC"]
        for k, (c, L) in enumerate(zip(cartes, "ABC")):
            i = deb[k]
            if i < 0:
                raise ValueError(f"« {L} : » absent de la voix {self._cle_voix}")
            self.au_pos(i)
            self.play(FadeIn(c[0]), FadeIn(c[1][0], shift=RIGHT * 0.15), run_time=0.2)
            self.au_pos(i + 4)
            self.play(FadeIn(c[1][1], shift=RIGHT * 0.15), run_time=0.2)

    def t_pos(self, i):
        """L'instant où la voix atteint le caractère i. Avec les marques si elles sont
        là ; sinon au prorata des caractères, comme `Notion6e.au_mot`."""
        m = self._marques().get(getattr(self, "_cle_voix", None)) or []
        if m:
            return self._debut_voix + max([x[1] for x in m if x[0] <= i] or [0.0])
        if not self._duree_voix:
            return self.renderer.time
        return self._debut_voix + self._duree_voix * i / max(1, len(self._texte_voix))

    def au_pos(self, i):
        reste = self.t_pos(i) - self.renderer.time
        if reste < -0.3 and self._marques():
            print(f"RETARD {self._cle_voix} pos {i} : {-reste:.2f} s", flush=True)
        if reste > 0.03:
            self.wait(reste)

    def au_fin(self, extrait, n=1):
        """Attend que la voix ait FINI de dire `extrait`, et non qu'elle le COMMENCE.

        ⛔⛔ CE HELPER MANQUAIT, ET C'EST LA CAUSE DE 163 `AUDIT-AVANCE` (27/11, après
        les WAV). `analyse_ecrans.py` a été recopié de `espace_ecrans.py` « sans le
        3D » — et `au_fin` est tombé dans la recopie. Mesure : les 5 épisodes de cette
        série l'appelaient **0 fois** ; `ps_espace_angle.py` l'appelle 50 fois et
        `espace_plan_equation.py` 28 fois. Les deux séries ont le même besoin, une
        seule avait l'outil.

        ⭐⭐ CE QU'IL SOIGNE. Une ligne entière paraît d'un coup. Posée au PREMIER mot
        de ce que la voix en dit, ses derniers nombres sont à l'écran avant d'être dits
        — « f(1) = 5 » posé sur « f de 1 » met le 5 à l'écran 7 s avant qu'on l'entende.
        C'est le piège n° 6 de la série des entiers : **une ligne qui finit par un
        nombre se pose à l'instant de CE nombre.** La série espace l'avait mesuré sur
        son épisode 3 : 40 `AUDIT-AVANCE`, dont 35 de cette seule cause, et aucun ne
        dépassait 1,9 s — donc aucun ne sautait aux yeux. Ici ils montent à 17 s.

        ⚠️ L'extrait doit couvrir la ligne JUSQU'À son dernier nombre, intervalle
        compris : `au_fin("f de 1 vaut 5")`, pas `au_fin("f de 1")`.
        ⚠️ Sans marques, `t_pos` estime au prorata des caractères et la fin de
        l'extrait est alors une MEILLEURE estimation que son début — le repli reste bon.
        """
        i = -1
        for _ in range(n):
            i = self._texte_voix.find(extrait, i + 1)
            if i < 0:
                raise ValueError(f"« {extrait} » (n = {n}) absent de la voix "
                                 f"{self._cle_voix}")
        j = i + len(extrait)
        m = self._marques().get(self._cle_voix) or []
        dedans = [p for p, _ in m if i <= p < j]
        self.au_pos(max(dedans) if dedans else j - 1)

    def q_pause(self, pause, rebours, cle_q, t0, bonne):
        self.au_mot("Mets pause")
        self.play(FadeIn(pause, scale=0.8), FadeIn(rebours, scale=0.6), run_time=0.4)
        self.attendre_voix(marge=0.2)
        rebours.jouer(self)
        print(f"QUESTION {cle_q} t={int(t0 // 60):02d}:{int(t0 % 60):02d} ({t0:.2f}) "
              f"reponse={bonne}", flush=True)

    def q_reponse(self, cartes, bonne, pause, rebours):
        """La carte gagnante : vert, les deux autres estompées, la coche, un battement.

        ⛔⛔ Le battement peut faire SORTIR la carte du cadre : `scale(1.12)` pousse le
        bord droit à cx + 1,12 × demi, soit 6,96 pour une carte de 6,0 centrée en 3,6 —
        au-delà de la marge de 3 % (6,68). On borne le facteur sur les deux bords, et
        s'il ne reste plus de place on ne bat pas.
        ⛔ Et `pause` DOIT être effacé ici : laissé en place, « Mets pause, et choisis ! »
        reste affiché par-dessus toute l'explication."""
        b = cartes[bonne]
        anims = [b[0].animate.set_stroke(VERT_OK, width=7).set_fill("#052e16", 1),
                 b[1][0][0].animate.set_fill(VERT_OK)]
        anims += [cartes[j].animate.set_opacity(0.3) for j in range(len(cartes)) if j != bonne]
        self.play(*anims, FadeOut(rebours), FadeOut(pause), run_time=0.25)
        ok = self.coche(VERT_OK, 0.2).move_to(b[0].get_right() + LEFT * 0.35)
        demi, cx = max(1e-6, b.width / 2), float(b.get_center()[0])
        k = min(1.12, (6.68 - cx) / demi, (6.68 + cx) / demi)
        if k <= 1.005:
            self.play(Create(ok), run_time=0.3)
            return ok
        self.play(b.animate.scale(k), Create(ok), run_time=0.25)
        self.play(b.animate.scale(1 / k), ok.animate.scale(1 / k, about_point=b.get_center()),
                  run_time=0.25)
        return ok

    def pastille(self, k, color=BLEU_CALCUL, r=0.24):
        n = Text(str(k), font_size=30, color=BLACK, weight=BOLD)
        n._pas_audit = True
        return VGroup(Circle(radius=r, fill_color=color, fill_opacity=1, stroke_width=0), n)

    # ── les écrans communs ──────────────────────────────────────────────────

    def page_abonnement(self, voix="11-abonne"):
        self.clear()
        self.dire(voix)
        self.add_mascotte(scale=0.9)
        entraine = self.t("Entraîne-toi sur", 46, JAUNE_TITRE).move_to(P(0, 2.05))
        site = self.t("eleveai.fr", 62, BLEU_CALCUL).move_to(P(0, 1.0))
        cadre = SurroundingRectangle(site, color=BLEU_CALCUL, buff=0.26, stroke_width=3)
        youtube = self.t("ou sur YouTube", 44, VERT_OK).move_to(P(0, -0.6))
        poignee = self.t("@eleveai974", 48, VERT_OK).move_to(P(0, -1.6))
        self.sans_audit(poignee)
        self.play(Write(entraine), run_time=0.6)
        # ⛔⛔ LES ANCRES DE CET ECRAN SONT LIEES AU TEXTE DE LA FIN, ET LE STANDARD
        # DU 26/11 LES A CASSEES (mesure du 06/12). « abonne-toi » n'est PLUS dit :
        # la nouvelle fin est « Entraine-toi sur eleveai point f r, ou sur YouTube :
        # eleveai neuf sept quatre ! », et `au_mot` LEVE une ValueError sur un extrait
        # absent. Le rendu d'e6 est mort la, en code 1, APRES avoir compte ses 15
        # ecrans : le journal disait « ecr 15/15 » et la video n'existait pas.
        # ⭐⭐ « 12 clips de voix, 0 pixel » etait FAUX : la voix porte les reperes de
        # l'animation. Changer un mot de la voix change le CODE de l'ecran.
        # ⚠️ Et « point fr » devenu « point f r » cassait la seconde ancre du short :
        # deux mots differents pour l'oreille, deux chaines differentes pour `find`.
        # ⭐ Les ancres choisies sont des morceaux presents dans LES DOUZE fins, et
        # « eleveai point f r » plutot que « eleveai » seul, qui y est DEUX fois.
        self.au_mot("éleveai point f r")
        self.play(GrowFromCenter(site), Create(cadre), run_time=0.6)
        # ⛔⛔ ET L'ECRAN DISAIT « Abonne-toi ! » SUR CES MOTS-LA — un mot ecrit que la
        # voix ne dit plus (corrige le 06/12/2026, sur la parole de Frederic : « corrige
        # l'ecran »). ⭐⭐ AUCUN DES 18 CONTROLES NE POUVAIT LE VOIR : `AUDIT-ABSENT` ne
        # cherche que les NOMBRES affiches dans le texte de la voix (voir `lettres`),
        # jamais les MOTS. Un libelle peut donc mentir pendant des semaines sans une
        # alarme — c'est le meme angle mort que la courbe traversant une etiquette.
        # ⭐ Le libelle retenu est EXACTEMENT l'extrait de l'ancre ci-dessous : l'ecrit,
        # le dit et le repere sont desormais la MEME chaine, donc un futur changement de
        # la voix cassera le rendu (ValueError) au lieu de le laisser mentir.
        # ⚠️ Le nom de la methode reste `page_abonnement` et la voix reste `11-abonne` :
        # c'est la CLE du clip, pas une promesse d'ecran. Renommer l'un obligerait a
        # renommer l'autre dans les six episodes, pour zero pixel.
        self.au_mot("ou sur YouTube")
        self.play(FadeIn(youtube, shift=UP * 0.15), run_time=0.4)
        self.play(GrowFromCenter(poignee), run_time=0.4)
        self.play(Flash(poignee, color=VERT_OK, line_length=0.3))
        self.attendre_voix(marge=1.4)

    def page_finale(self, lignes, voix="10-finale", titre="Ce que tu as appris"):
        """Le récapitulatif. ⛔ Chaque nombre dit ici est ENSEIGNÉ : c'est le premier
        endroit où l'on relit."""
        self.clear()
        self.dire(voix)
        self.add_mascotte(scale=0.6)
        t = self.t(titre, 44, JAUNE_TITRE).to_edge(UP, buff=0.55)
        self.play(Write(t), run_time=0.6)
        # ⭐⭐ UN POINT PEUT S'ÉCRIRE SUR DEUX LIGNES, et c'est une correction mesurée
        # (02/12/2026). Chaque point passait par `t(s, 30, larg=10.4)` : une phrase
        # plus longue que 10,4 était RAPETISSÉE, sans un mot. Mesuré sur les
        # 12 journaux : **8 alarmes `RAPETISSE` sur les seuls `10-finale`**, jusqu'à
        # 0,69 — un texte demandé à 30 s'affichait à 21.
        # ⛔ Et c'est l'écran qui compte le plus : le récapitulatif est **le message à
        # emporter**, le premier endroit où l'élève relit. Le rapetisser, c'est
        # rapetisser la seule phrase qu'il gardera.
        # ⭐ Le remède garde la règle n° 3 — on coupe les LIGNES, jamais les mots :
        # un point peut désormais être une paire `("première ligne", "seconde")`.
        # ⚠️ Et il est INERTE pour tout ce qui tient déjà : une chaîne simple suit
        # exactement le chemin d'avant, donc les finales qui ne débordaient pas ne
        # bougent pas d'un pixel. Vérifiable au `md5sum`, comme le garde `RAPETISSE`.
        # ⭐⭐ ET LE REMÈDE RETENU EST UNE ÉCHELLE COMMUNE, PAS UNE COUPE LIGNE À LIGNE.
        # `larg=10.4` par ligne rapetissait CHAQUE point d'un facteur différent : les
        # 22 points de finale de la série s'étalaient de 0,69 à 0,85, donc cinq tailles
        # différentes sur un même écran. ⛔ Des tailles mélangées se lisent comme une
        # EMPHASE qu'on n'a pas voulue — et la plus petite était la plus longue, donc
        # celle qui en dit le plus.
        # ⭐ Ici toutes les lignes reçoivent LA MÊME échelle, celle que réclame la plus
        # longue. Le bloc redevient une liste homogène, aucun mot n'est coupé, et aucun
        # point n'est singularisé. ⚠️ Le prix assumé : les lignes courtes rapetissent
        # aussi. C'est voulu — l'uniformité vaut mieux que l'accident.
        def _point(s):
            if isinstance(s, (tuple, list)):
                return VGroup(*[self.t(x, 30) for x in s]).arrange(
                    DOWN, aligned_edge=LEFT, buff=0.10)
            return self.t(s, 30)

        corps = [_point(s) for s in lignes]
        pire = max((float(c.width) for c in corps), default=0.0)
        if pire > 10.4:
            f = 10.4 / pire
            print(f"RAPETISSE {getattr(self, '_cle_voix', '?')} page_finale(commun) "
                  f"facteur {f:.2f} « {len(corps)} points a la MEME echelle »", flush=True)
            for c in corps:
                c.scale(f)
        bloc = VGroup(*[VGroup(self.pastille(i + 1), c).arrange(RIGHT, buff=0.3)
                        for i, c in enumerate(corps)])
        bloc.arrange(DOWN, aligned_edge=LEFT, buff=0.34).move_to(P(-0.35, -0.2))
        # ⚠️ La finale aussi écrit en chiffres ce que la voix dit en lettres : « f(x) = 0 »
        # contre « f de x égale zéro ». Trouvé par AUDIT sur le pilote — c'était le SEUL
        # nombre de l'épisode qui n'était pas déjà marqué, et l'audit l'a sorti. Preuve
        # que l'instrument fonctionne encore là où on ne l'a pas désarmé.
        self.lettres(bloc)
        for ligne in bloc:
            self.play(FadeIn(ligne, shift=RIGHT * 0.2), run_time=0.35)
        self.attendre_voix(marge=0.8)
