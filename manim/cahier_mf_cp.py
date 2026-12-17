# « Mon cahier de vacances du CP, maths et français » : une feuille par jour, maths au recto,
# français au verso (17/12/2026, Frédéric : « non pas maths mais maths et français »).
#
# ⭐ Le cahier du CP (cahier_cp_vacances.py) mélange les deux matières : ici, les activités de
# maths de chaque jour sont gardées et COMPLÉTÉES (recto 100 % maths, nombres ≤ 100), et le
# français existant passe au verso, complété par les microcompétences du coach
# (lib/tutor-v4/knowledge/francais/cp/microSkills.ts), citées au-dessus de chaque jour.
# Ce fichier contient aussi les exercices de français des PETITS (grands dessins, gros
# caractères) : le CE1 (cahier_mf_ce1.py) les réutilise.
# ⛔ Cursive à repasser : aucun mot avec b j v w x z, ni accent, ni majuscule (pas de tracé).
# Laissées de côté : l'oral, la dictée, lire à voix haute, devenir lecteur (il faut un adulte
# ou un livre), le dictionnaire.
#
# USAGE : python manim/cahier_mf_cp.py [numéro du jour, 1 à 15 | 7c (corrigé) | 7m (maths) | 7mc]

import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cahier_noel_ulis as N  # noqa: E402
import cahier_cp_vacances as CP  # noqa: E402
import cahier_francais as F  # noqa: E402
_memo = (CP.SEMAINES, CP.JOURS)
import cahier_ce1_vacances as C1  # noqa: E402  (des activités de maths)
from cahier_maternelle import gros  # noqa: E402  (ces deux cahiers changent CP.SEMAINES et CP.JOURS)
CP.SEMAINES, CP.JOURS = _memo
from cahier_francais import X0, X1, choisis, lecture, ordre, redige, relie  # noqa: E402
from cahier_noel_ulis import (  # noqa: E402
    BLANC, GRIS_LIGNE, H, MARGE, NAVY, W, carte, case, police, texte_centre, tracer,
)

VIOLET, GRIS = F.VIOLET, F.GRIS


def regler(taille, ligne):
    """La taille du texte des exercices de cahier_francais (70 en 6e) : plus gros chez les petits."""
    F.fonte = lambda t=taille: police("comicbd.ttf", max(t, 74) if t != 62 else 70)
    F.LIGNE = ligne


regler(88, 150)


def rouge():
    return N.CORRIGE


# ── LES EXERCICES DES PETITS ──────────────────────────────────────────────────
def act_son(img, d, y0, a):
    """Six grands dessins sur deux rangs, leur mot dessous ; l'étoile marque ceux où l'on entend le son."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], f"J'entoure quand j'entends « {a['son']} ».", "👂")
    ph, pw, f = (bas - haut) / 2, (X1 - X0) / 3, police("comicbd.ttf", 76)
    t = min(230, ph - 120)
    for i, (e, mot) in enumerate(a["images"]):
        cx, y = X0 + pw * (i % 3 + .5), haut + ph * (i // 3)
        gros(img, e, cx, y + 8 + t / 2, t)
        texte_centre(d, mot.rstrip("*"), cx, y + t + 6, f, NAVY)
        if rouge() and mot.endswith("*"):
            d.rounded_rectangle([cx - 235, y - 4, cx + 235, y + t + 112], radius=60, outline=N.ROUGE_CORR, width=10)


def act_syllabes(img, d, y0, a):
    """Un rond à colorier par syllabe."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "Je colorie un rond par syllabe.", "👏")
    n = (len(a["mots"]) + 1) // 2
    ph, pw, f = (bas - haut) / n, (X1 - X0) / 2, police("comicbd.ttf", 92)
    for i, (e, mot) in enumerate(a["mots"]):
        x, cy, syl = X0 + pw * (i % 2), haut + ph * (i // 2 + .5), mot.split("-")
        t = min(230, ph - 30)
        gros(img, e, x + 130, cy, t)
        d.text((x + 285, cy - 48), "".join(syl), font=f, fill=NAVY, anchor="lm")
        for k in range(4):
            cx = x + 330 + k * 125
            d.ellipse([cx - 45, cy + 22, cx + 45, cy + 112], outline=NAVY, width=7,
                      fill=N.ROUGE_CORR if rouge() and k < len(syl) else BLANC)


def act_tuiles(img, d, y0, a):
    """Les syllabes mélangées : je les remets dans l'ordre, j'écris le mot."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"],
                      "Je remets les syllabes dans l'ordre. J'écris le mot.", "🧩")
    ph, f = (bas - haut) / len(a["mots"]), police("comicbd.ttf", 92)
    for i, (e, mot) in enumerate(a["mots"]):
        cy, syl = haut + ph * (i + .5), mot.split("-")
        gros(img, e, X0 + 110, cy, min(200, ph - 30))
        x = X0 + 260
        for s in F._melange(syl, i + a["graine"]):
            w = d.textlength(s, font=f) + 70
            d.rounded_rectangle([x, cy - 68, x + w, cy + 68], radius=28, fill=(255, 247, 214), outline=N.JAUNE_BORD, width=6)
            d.text((x + w / 2, cy - 4), s, font=f, fill=NAVY, anchor="mm")
            x += w + 30
        xt = X0 + 1130
        assert x < xt, mot
        d.line([(xt, cy + 60), (X1, cy + 60)], fill=GRIS, width=6)
        if rouge():
            d.text(((xt + X1) / 2, cy + 45), "".join(syl), font=f, fill=N.ROUGE_CORR, anchor="ms")


def act_cases(img, d, y0, a):
    """Un mot sous chaque dessin : une case par lettre, la première est donnée."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "J'écris le mot. Une lettre par case.", "✏️")
    n = len(a["mots"])
    pw = (X1 - X0 + 40) / n
    c = min(112, (pw - 40) / max(len(m) for _, m in a["mots"]))
    t = min(290, bas - haut - c * 1.2 - 60)
    f = police("comicbd.ttf", round(c * .8))
    y = haut + (bas - haut - t - c * 1.2 - 30) / 2
    for i, (e, mot) in enumerate(a["mots"]):
        cx = X0 - 20 + pw * (i + .5)
        gros(img, e, cx, y + t / 2, t)
        x, yc = cx - c * len(mot) / 2, y + t + 30
        for k, l in enumerate(mot):
            d.rectangle([x + k * c, yc, x + (k + 1) * c, yc + c * 1.2], fill=BLANC, outline=NAVY, width=6)
            if k == 0 or rouge():
                d.text((x + (k + .5) * c, yc + c * .57), l, font=f, fill=NAVY if k == 0 else N.ROUGE_CORR, anchor="mm")


def act_devine(img, d, y0, a):
    """Je lis la phrase, j'entoure le bon dessin (l'étoile)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], "Je lis. J'entoure le bon dessin.", "📖")
    ph, f = (bas - haut) / len(a["lignes"]), F.fonte()
    for i, (t, *im) in enumerate(a["lignes"]):
        assert d.textlength(t, font=f) <= X1 - X0 and sum(e.endswith("*") for e in im) == 1, t
        y = haut + ph * i
        d.text((X0, y + 55), F.insecable(t), font=f, fill=NAVY, anchor="lm")
        s = min(230, ph - 150)
        for k, e in enumerate(im):
            cx, cy = X0 + (X1 - X0) * (k + .5) / len(im), y + 118 + s / 2
            gros(img, e.rstrip("*"), cx, cy, s)
            if rouge() and e.endswith("*"):
                N.entoure_rouge(d, cx - s * .75, cy - s * .56, cx + s * .75, cy + s * .56)


def act_images(img, d, y0, a):
    """Un dessin (ou plusieurs), puis une phrase à compléter ou un choix (écriture de cahier_francais)."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], a["picto"])
    if a.get("rappel"):
        F.rappel(d, a, y0 + a["h"])
        bas -= 70
    n, f = -(-len(a["lignes"]) // a["cols"]), F.fonte()
    ph, pw = (bas - haut) / n, (X1 - X0) / a["cols"]
    for i, (e, p) in enumerate(a["lignes"]):
        e, nb = e if isinstance(e, tuple) else (e, 1)
        x, cy = X0 + pw * (i % a["cols"]), haut + ph * (i // a["cols"] + .5)
        t = min(190, ph - 20)
        pas = t if nb == 1 else t * .78
        for k in range(nb):
            gros(img, e, x + t / 2 + k * pas, cy, t if nb == 1 else t * .74)
        xt = x + a["retrait"]
        lg = pw - a["retrait"] - 10
        assert len(F.lignes_de(p, f, lg)) == 1, p
        F.ecrire(d, p, xt, cy - 75, f, lg, 150)


def act_coche(img, d, y0, a):
    """Trois écritures de la même phrase : je coche la bonne."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "✅")
    if a.get("rappel"):
        F.rappel(d, a, y0 + a["h"])
        bas -= 70
    ph, f = (bas - haut) / len(a["phrases"]), F.fonte()
    assert sum(p.endswith("*") for p in a["phrases"]) == 1
    for i, p in enumerate(a["phrases"]):
        cy = haut + ph * (i + .5)
        d.rounded_rectangle([X0, cy - 52, X0 + 104, cy + 52], radius=22, fill=BLANC, outline=NAVY, width=7)
        d.text((X0 + 160, cy), F.insecable(p.rstrip("*")), font=f, fill=NAVY, anchor="lm")
        if rouge() and p.endswith("*"):
            d.line([(X0 + 22, cy + 2), (X0 + 46, cy + 30), (X0 + 92, cy - 40)], fill=N.ROUGE_CORR, width=17, joint="curve")


# ── UN PROBLÈME DESSINÉ (maths) ───────────────────────────────────────────────
def act_probleme(img, d, y0, a):
    """Une histoire courte, les objets dessinés (en groupes), la réponse dans la case."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "maths", a["num"], "Je lis. Je cherche avec le dessin.", "💡")
    f, x = police("comicbd.ttf", 80), X0
    lignes = CP._couper(d, a["texte"], f, X1 - X0)
    for k, l in enumerate(lignes):
        d.text((X0, haut + k * 104), l, font=f, fill=NAVY)
    y1, y2 = haut + len(lignes) * 104 + 25, bas - 190
    cy, total = (y1 + y2) / 2, sum(a["groupes"])
    cadre = len(a["groupes"]) > 1
    pas = min(y2 - y1 - 20, 165, (X1 - X0 - 90 * (len(a["groupes"]) - 1)) / (total + (.6 * len(a["groupes"]) if cadre else 0)))
    for n in a["groupes"]:
        if cadre:
            d.rounded_rectangle([x, cy - pas * .62, x + (n + .5) * pas, cy + pas * .62], radius=30, fill=BLANC, outline=GRIS_LIGNE, width=5)
        for i in range(n):
            cx = x + (i + (.75 if cadre else .5)) * pas
            if a["dessin"] == "1€":
                N.piece(d, 1, cx, cy, r=pas * .44)
            else:
                gros(img, a["dessin"], cx, cy, pas * .84)
        x += (n + .5) * pas + 70
    fa = police("ariblk.ttf", 80)
    d.text((X0, bas - 95), "Réponse :", font=fa, fill=NAVY, anchor="lm")
    xc = X0 + d.textlength("Réponse :", font=fa) + 40
    case(d, xc, bas - 175, 200, 160)
    d.text((xc + 235, bas - 95), a["unite"], font=fa, fill=NAVY, anchor="lm")
    if rouge():
        N.ecrit_rouge(d, xc + 100, bas - 95, C1.calcule(a["calcul"]), 200)


N.ACTIVITES.update({
    "fr_classe": (F.act_classe, lambda a: 345 + 140 * max(len(v) for v in a["colonnes"].values())),  # plus gros
    "p_son": (act_son, lambda a: 830),
    "p_syllabes": (act_syllabes, lambda a: 215 + 240 * ((len(a["mots"]) + 1) // 2)),
    "p_tuiles": (act_tuiles, lambda a: 215 + 210 * len(a["mots"])),
    "p_cases": (act_cases, lambda a: 660),
    "p_devine": (act_devine, lambda a: 215 + 350 * len(a["lignes"])),
    "p_images": (act_images, lambda a: 215 + a["pas"] * -(-len(a["lignes"]) // a["cols"]) + (70 if a.get("rappel") else 0)),
    "p_coche": (act_coche, lambda a: 215 + 145 * len(a["phrases"]) + (70 if a.get("rappel") else 0)),
    "p_probleme": (act_probleme, lambda a: 780),
})


def son(s, *im): return {"type": "p_son", "son": s, "images": list(im)}
def syllabes(*m): return {"type": "p_syllabes", "mots": list(m)}
def tuiles(*m, graine=1): return {"type": "p_tuiles", "mots": list(m), "graine": graine}
def cases(*m): return {"type": "p_cases", "mots": list(m)}
def devine(*l): return {"type": "p_devine", "lignes": list(l)}
def images(consigne, *l, cols=1, retrait=240, pas=200, picto="🤔", rappel=None):
    return {"type": "p_images", "consigne": consigne, "lignes": list(l), "cols": cols, "retrait": retrait, "pas": pas,
            "picto": picto, "rappel": rappel}
def coche(consigne, *p, rappel=None): return {"type": "p_coche", "consigne": consigne, "phrases": list(p), "rappel": rappel}
def probleme(texte, dessin, groupes, calcul, unite): return {"type": "p_probleme", "texte": texte, "dessin": dessin, "groupes": groupes, "calcul": calcul, "unite": unite}


# ── LE RECTO : 15 PAGES 100 % MATHS (≤ 100) ───────────────────────────────────
JD = CP.JD
from cahier_noel_ulis import ajouter, compter, enlever, entoure as formes, heure, monnaie, payer, repasse  # noqa: E402
calculs, chiffres, plus_grand = CP.calculs, CP.chiffres, CP.plus_grand

MATHS = [
    # ── Semaine 1 : le jardin ──
    JD(1, 1, "le compteur",
       compter(("🌸", 7), ("🐞", 9), ("🦋", 6)),
       calculs("3 + 2", "4 + 4", "5 + 1", "2 + 6"),
       chiffres("1", "2")),
    JD(1, 2, "l'as des nombres",
       plus_grand((12, 21, 9), (15, 5, 10), (8, 18, 11)),
       ajouter(("🌷", 4, 3), ("🐝", 5, 2)),
       C1.suite((1, 1, 8, {2, 5}), (10, 1, 8, {3, 6}))),
    JD(1, 3, "le calculateur",
       calculs("9 + 9", "7 + 6", "8 + 5", "6 + 6"),
       probleme("Nora cueille 6 tulipes, puis 4 autres tulipes. Combien a-t-elle de tulipes en tout ?",
                "🌷", (6, 4), "6 + 4", "tulipes"),
       chiffres("3", "4")),
    JD(1, 4, "le géomètre",
       repasse("rond carre triangle rectangle"),
       formes("triangle", "rond triangle carre triangle rond carre triangle carre rond triangle carre rond"),
       C1.cotes("rectangle", "triangle", "carre")),
    JD(1, 5, "le jardinier malin",
       compter(("🐝", 12)),
       enlever(("🍎", 10, 2), ("🎈", 9, 4)),
       calculs("6 + 3", "5 + 5"),
       chiffres("5", "6")),
    # ── Semaine 2 : la forêt et la montagne ──
    JD(2, 1, "le grimpeur",
       calculs("20 + 5", "30 + 7", "40 + 6", "50 + 9"),
       compter(("🌲", 8), ("🍄", 14)),
       chiffres("7", "8")),
    JD(2, 2, "le malin",
       calculs("8 + 7", "6 + 9", "7 + 8", "9 + 5"),
       C1.suite((10, 10, 7, {2, 4}), (30, 1, 7, {1, 5})),
       probleme("Il y a 12 oiseaux dans l'arbre. 3 oiseaux s'envolent. Combien d'oiseaux reste-t-il ?",
                "🐦", (12,), "12 − 3", "oiseaux")),
    JD(2, 3, "l'horloger",
       heure((8, "🥣"), (12, "🍝"), (3, "⚽")),
       calculs("25 + 5", "34 + 6", "12 + 8", "15 + 5"),
       chiffres("9", "0")),
    JD(2, 4, "le marchand",
       monnaie((1, 1, 1, 1, 1), (2, 2, 1), (5, 5)),
       payer(("🍦", 3), ("🥐", 2), ("🧃", 4)),
       calculs("10 + 2", "20 + 10")),
    JD(2, 5, "le champion",
       plus_grand((30, 13, 23), (19, 91, 60)),
       enlever(("🍐", 8, 3), ("⚽", 7, 5)),
       calculs("10 + 7", "30 + 10"),
       chiffres("10", "12")),
    # ── Semaine 3 : la mer ──
    JD(3, 1, "le plongeur",
       compter(("🐟", 11), ("🐚", 15)),
       calculs("40 + 20", "50 + 30", "60 + 10", "10 + 10"),
       chiffres("15", "20")),
    JD(3, 2, "le pêcheur",
       calculs("7 + 7", "8 + 8", "9 + 9", "6 + 6", consigne="Je calcule les doubles."),
       C1.mesure(6, 10),
       probleme("Il y a 3 seaux. Dans chaque seau, il y a 5 coquillages. Combien de coquillages en tout ?",
                "🐚", (5, 5, 5), "5 + 5 + 5", "coquillages")),
    JD(3, 3, "le partageur",
       compter(("⭐", 13), ("🦀", 8)),
       calculs("10 − 5", "14 − 7", "12 − 6", "8 − 4", consigne="Je calcule les moitiés."),
       chiffres("13", "31")),
    JD(3, 4, "le savant",
       calculs("30 + 30", "25 + 25", "40 + 40", "20 + 20", consigne="Je calcule les doubles."),
       C1.cdu((0, 3, 4), (0, 5, 2), (1, 0, 0)),
       chiffres("50", "100")),
    JD(3, 5, "le héros du CE1",
       calculs("10 + 10 + 10", "50 + 50", "20 + 20 + 20", "5 + 5 + 5"),
       C1.comparer((45, 54), (80, 79), (67, 67), (90, 100)),
       probleme("Tom a 10 €. Il achète un livre à 7 €. Combien d'euros lui reste-t-il ?",
                "1€", (10,), "10 − 7", "€")),
]


# ── LE VERSO : 15 PAGES DE FRANÇAIS ───────────────────────────────────────────
def JF(sem, jour, badge, *acts, decor=None):
    return {"sem": sem, "jour": jour, "bonjour": f"Badge de français : {badge} !", "activites": list(acts),
            "decor": decor or CP.SEMAINES[sem][1]}


FRANCAIS = [
    # ── Semaine 1 : le jardin ──
    # cp_phono_son_identifier, cp_gph_sons_composes (ou) · cp_phono_syllabe_compter · cp_copie_mot
    JF(1, 1, "l'as du son « ou »",
       son("ou", ("🐭", "souris*"), ("🌹", "rose"), ("🦉", "hibou*"), ("🐱", "chat"), ("🐺", "loup*"), ("🍎", "pomme")),
       syllabes(("🐌", "es-car-got"), ("🐇", "la-pin"), ("🐻", "ours"), ("🦋", "pa-pi-llon")),
       tracer("loup")),
    # cp_gph_sons_composes (on) · cp_gph_ecrire_son (ou / on) · cp_copie_mot
    JF(1, 2, "l'as du son « on »",
       son("on", ("🎈", "ballon*"), ("🌳", "arbre"), ("🐟", "poisson*"), ("🐝", "abeille"), ("🦁", "lion*"), ("🍎", "pomme")),
       images("Je complète avec « ou » ou « on ».", ("🐔", "p_ou_le"), ("🌉", "p_on_t"), ("🐷", "coch_on_"),
              ("🐻", "_ou_rs"), cols=2, picto="✏️"),
       tracer("maman")),
    # cp_gph_sons_composes (ch) · cp_comp_lieu_moment, cp_comp_question_simple · cp_lec_mots_simples
    JF(1, 3, "l'as du son « ch »",
       son("ch", ("🐱", "chat*"), ("🐟", "poisson"), ("🐄", "vache*"), ("🌙", "lune"), ("🍫", "chocolat*"), ("🏠", "maison")),
       lecture("Je lis, puis j'entoure.", "Le chat dort sous le pommier. Il fait chaud.",
               ("Où dort le chat ?", "sous le pommier*", "dans la maison"), ("Quel temps fait-il ?", "il fait froid", "il fait chaud*"),
               taille=84),
       tuiles(("🍅", "to-ma-te"), ("🤖", "ro-bot"))),
    # cp_gph_sons_composes (an, en) · cp_gram_phrase_reconnaitre, cp_gram_majuscule_point · cp_gram_ordonner_phrase
    JF(1, 4, "le roi de la phrase",
       son("an", ("🐘", "éléphant*"), ("🐱", "chat"), ("🧤", "gant*"), ("🌙", "lune"), ("🍊", "orange*"), ("🚲", "vélo")),
       coche("Je coche la phrase bien écrite.", "le lapin mange.", "Le lapin mange.*", "Le lapin mange",
             rappel="Une phrase commence par une majuscule et finit par un point."),
       ordre("La poule / a / un œuf.", consigne="Je remets la phrase dans l'ordre. Je l'écris.")),
    # cp_comp_personnage, cp_comp_question_simple · cp_prod_legende · cp_copie_mot
    JF(1, 5, "le petit lecteur",
       lecture("Je lis, puis j'entoure.", "Léo a un ballon rouge. Il joue avec son chien dans le jardin.",
               ("Avec qui joue Léo ?", "son chat", "son chien*"), ("De quelle couleur est le ballon ?", "rouge*", "bleu"),
               taille=84),
       cases(("🌹", "rose"), ("🌙", "lune"), ("🍋", "citron")),
       tracer("le chien")),
    # ── Semaine 2 : la forêt et la montagne ──
    # cp_gph_sons_composes (oi) · cp_orth_masculin_feminin, cp_gram_determinant · cp_copie_mot
    JF(2, 1, "l'as du son « oi »",
       son("oi", ("🐦", "oiseau*"), ("🐸", "grenouille"), ("👑", "roi*"), ("🍎", "pomme"), ("⭐", "étoile*"), ("🌙", "lune")),
       images("J'entoure un ou une.", ("🐻", "[un*|une] ours"), ("🍁", "[un|une*] feuille"),
              ("🪶", "[un|une*] plume"), ("🦊", "[un*|une] renard"), cols=2),
       tracer("le nid")),
    # cp_gph_sons_composes (in) · cp_gram_ordonner_phrase · cp_copie_phrase
    JF(2, 2, "l'as du son « in »",
       son("in", ("🐇", "lapin*"), ("🦊", "renard"), ("🍇", "raisin*"), ("🐮", "vache"), ("🌲", "sapin*"), ("⚽", "ballon")),
       ordre("Le loup / a / faim."),
       tracer("un oiseau", "un oiseau", phrase=True)),
    # cp_gph_sons_composes (eu) · cp_voc_antonyme · cp_lec_phrase_simple, cp_comp_inference
    JF(2, 3, "l'ami des contraires",
       son("eu", ("🔥", "feu*"), ("🐱", "chat"), ("🎲", "jeu*"), ("🚌", "bus"), ("🔵", "bleu*"), ("🌲", "sapin")),
       relie("Je relie les mots contraires.", ("grand", "petit"), ("chaud", "froid"), ("le jour", "la nuit")),
       devine(("Il a des ailes et il chante.", "🐟", "🐦*", "🐇"), ("Il est tout blanc, il aime le froid.", "⛄*", "🌲", "🦊"))),
    # cp_orth_accord_det_nom, cp_gram_determinant · cp_prod_legende · cp_copie_mot
    JF(2, 4, "l'ami des petits mots",
       images("J'entoure le, la ou les.", ("🐺", "[le*|la|les] loup"), ("🌙", "[le|la*|les] lune"),
              (("🍒", 2), "[le|la|les*] cerises"), ("🐸", "[le|la*|les] grenouille"), retrait=330, pas=190),
       cases(("🎿", "ski"), ("🛷", "luge"), ("🏠", "maison")),
       tracer("la montagne")),
    # cp_comp_question_simple, cp_comp_anaphore · cp_orth_marque_pluriel · cp_gram_ordonner_phrase
    JF(2, 5, "le lecteur des montagnes",
       lecture("Je lis, puis j'entoure.", "Zoé monte sur la montagne. En haut, elle voit un grand lac.",
               ("Que voit Zoé ?", "un lac*", "un avion"), ("Qui est « elle » ?", "la montagne", "Zoé*"), taille=84),
       images("J'entoure le bon mot.", (("🌲", 3), "des [sapin|sapins*]"), ("🐿️", "un [écureuil*|écureuils]"),
              (("🍄", 2), "deux [champignon|champignons*]"), retrait=520, pas=185, rappel="des, deux, les : le nom prend un s."),
       ordre("Samir / mange / une pomme.", graine=5)),
    # ── Semaine 3 : la mer ──
    # cp_gph_sons_composes (o, au, eau) · cp_phono_syllabe_compter · cp_copie_mot
    JF(3, 1, "l'as du son « o »",
       son("o", ("⛵", "bateau*"), ("🐱", "chat"), ("🚲", "vélo*"), ("🌙", "lune"), ("🎹", "piano*"), ("🐝", "abeille")),
       syllabes(("🦜", "pe-rro-quet"), ("🐬", "dau-phin"), ("🪣", "seau"), ("🍍", "a-na-nas")),
       tracer("la plage")),
    # cp_lec_mots_simples · cp_conj_etre_present, cp_orth_sujet_verbe · cp_copie_mot
    JF(3, 2, "le pêcheur de mots",
       N.relier(("bateau", "⛵"), ("poisson", "🐟"), ("crabe", "🦀"), ("baleine", "🐋"), graine=9),
       choisis("Le verbe être : j'entoure le bon mot.", "Je [suis*|es] à la plage.", "Tu [est|es*] sur le sable.",
               "La mer [est*|sont] bleue.", "Les bateaux [est|sont*] blancs."),
       tracer("la mer")),
    # cp_gph_sons_composes, cp_orthlex_valeur_s (le s de « rose » chante « z ») · cp_gph_ecrire_son · cp_comp_inference
    JF(3, 3, "l'as du son « s »",
       son("s", ("🐟", "poisson*"), ("🌹", "rose"), ("☀️", "soleil*"), ("🦓", "zèbre"), ("🐍", "serpent*"), ("🏺", "vase")),
       images("Je complète avec « oi » ou « in ».", ("🍐", "p_oi_re"), ("🐬", "dauph_in_"), ("🚗", "v_oi_ture"),
              ("🦈", "requ_in_"), cols=2, picto="✏️"),
       devine(("Il flotte sur l'eau et il a une voile.", "🚗", "✈️", "⛵*"), ("Elle porte sa maison sur le dos.", "🐢*", "🐋", "🐝"))),
    # cp_gph_sons_composes (è, ai, ei) · cp_comp_question_simple · cp_conj_avoir_present
    JF(3, 4, "l'as du son « è »",
       son("è", ("🐋", "baleine*"), ("🐱", "chat"), ("🍓", "fraise*"), ("🌙", "lune"), ("🐐", "chèvre*"), ("🍚", "riz")),
       lecture("Je lis, puis j'entoure.", "Une grande baleine passe dans la mer. Lina lui fait coucou.",
               ("Qui passe dans la mer ?", "un bateau", "une baleine*"), ("Que fait Lina ?", "elle nage", "elle fait coucou*"), taille=84),
       choisis("Le verbe avoir : j'entoure le bon mot.", "Tu [as*|a] un seau.", "Ils [a|ont*] une bouée.")),
    # cp_lec_mots_simples (mots qui se ressemblent) · cp_prod_phrase, cp_prod_relire · cp_copie_phrase
    JF(3, 5, "le champion du français",
       dict(N.lire(("🌋", ["volant", "volcan", "voleur"]), ("🐠", ["poison", "boisson", "poisson"]),
                   ("🏖️", ["plage", "place", "page"])), bons={"volcan", "poisson", "plage"}),
       redige("J'écris une phrase sur mes vacances.", "Une majuscule au début, un point à la fin.", "Je joue à la plage.", lignes=2),
       tracer("en route", "en route", phrase=True)),
]


# ── LES PAGES ─────────────────────────────────────────────────────────────────
def page_maths(j):
    def f(corrige):
        N.CORRIGE = corrige
        try:
            return N.page_jour(j)
        finally:
            N.CORRIGE = False
    return f


def page_fr(j):
    def f(corrige):
        N.CORRIGE = corrige
        try:
            return F.page_francais(j, lambda img, d, x: N.en_tete(img, d, x["sem"], x["jour"], x["bonjour"], x["decor"]),
                                   N.bas_de_page)
        finally:
            N.CORRIGE = False
    return f


def couverture(base):
    img = base()
    F.etiquette(ImageDraw.Draw(img))
    return img


def fin_de_semaine(s, sais):
    """La médaille, avec QUATRE lignes : deux de maths, deux de français (en violet)."""
    N.SAIS_FAIRE = {s: []}
    img = N.fin_de_semaine(s)
    d = ImageDraw.Draw(img)
    for k, (e, t) in enumerate(sais[s]):
        fond, bord, encre = ((232, 241, 253), N.BLEU, N.BLEU) if k < 2 else ((243, 237, 255), VIOLET, VIOLET)
        y = 2300 + k * 250
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 215], radius=46, fill=fond, outline=bord, width=7)
        gros(img, e, MARGE + 135, y + 107, 130)
        f = police("ariblk.ttf", 80)
        while d.textlength(t, font=f) > W - 2 * MARGE - 500:
            f = police("ariblk.ttf", f.size - 2)
        d.text((MARGE + 260, y + 107), t, font=f, fill=encre, anchor="lm")
        d.rounded_rectangle([W - MARGE - 200, y + 37, W - MARGE - 60, y + 177], radius=24, outline=bord, width=10, fill=BLANC)
    return img


def diplome(base, classe):
    img = base()
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    texte_centre(d, f"de maths et de français du {classe}", W / 2, 620, police("ariblk.ttf", 92), NAVY)
    return img


SAIS_FAIRE = {
    1: [("👀", "Je compte et j'ajoute."), ("🔺", "Je connais les formes."),
        ("👂", "J'entends ou, on, ch, an."), ("📖", "Je lis une petite histoire.")],
    2: [("⏰", "Je lis l'heure."), ("💶", "Je compte les euros."),
        ("👂", "J'entends oi, in, eu."), ("🧩", "Je remets une phrase en ordre.")],
    3: [("➕", "Je connais les doubles."), ("📏", "Je mesure en centimètres."),
        ("🔎", "J'utilise être et avoir."), ("✏️", "J'écris une phrase !")],
}


def lancer(dossier, cle, maths, francais, avant, sais, dip):
    """Tout le cahier, ou une seule page d'essai (pages-mf/essai-….png)."""
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    assert [(m["sem"], m["jour"]) for m in maths] == [(j["sem"], j["jour"]) for j in francais]
    if arg:
        i = int(arg.rstrip("mc"))
        sortie = F.RACINE / "public" / "cahier-vacances" / dossier / "pages-mf"
        sortie.mkdir(parents=True, exist_ok=True)
        f = page_maths(maths[i - 1]) if "m" in arg else page_fr(francais[i - 1])
        f("c" in arg).resize((W // 3, H // 3), Image.LANCZOS).save(sortie / f"essai-{arg}.png")
        return
    F.assembler(dossier, cle, avant(), [(m["sem"], m["jour"], page_maths(m), page_fr(j)) for m, j in zip(maths, francais)],
                lambda s: fin_de_semaine(s, sais), dip())


if __name__ == "__main__":
    CP.JOURS = MATHS   # le tableau de réussite lit les badges d'ici
    lancer("cp", "cp", MATHS, FRANCAIS, lambda: [couverture(CP.couverture), CP.tableau()], SAIS_FAIRE,
           lambda: diplome(CP.diplome, "CP"))
