# Les outils communs aux cahiers « Maths et français » du CE2, du CM1 et du CM2
# (cahier_mf_ce2.py, cahier_mf_cm1.py, cahier_mf_cm2.py). Socle : cahier_francais.py.
#
# CE QU'ILS AJOUTENT AU SOCLE :
#   document   une affiche, une recette, un bulletin encadrés, puis des questions à choix
#   plan       un plan à compléter d'après des phrases (entre, en face de, à côté de)
#   etapes     des phrases en désordre à numéroter
#   symboles   un message codé avec des dessins
#   cesar      un message codé dans l'alphabet (chaque lettre a avancé d'un rang)
#   grille     des définitions, des cases, un mot mystère dans la colonne colorée
# Les réponses rouges sont calculées depuis les données ; les messages sont codés par le programme.

import re
import sys

from PIL import Image, ImageDraw

import cahier_cp_vacances as CP
import cahier_francais as F
import cahier_noel_ulis as N
from cahier_francais import GRIS, VIOLET, X0, X1, _mesure, ecrire, fonte, insecable, lignes_de, rouge
from cahier_noel_ulis import BLANC, GRIS_LIGNE, H, MARGE, NAVY, VERT, VERT_FONCE, W, carte, emoji, police

LARG = X1 - X0
CREME, OR = (255, 250, 232), N.JAUNE_BORD


def JF(sem, jour, succes, *acts):
    return {"sem": sem, "jour": jour, "succes": succes, "activites": list(acts)}


def nombres(t):
    """Un nombre ne quitte jamais son unité à la ligne : « 2 à 2 », « 9 h 30 », « 18 degrés »."""
    t = re.sub(r"(\d) (à \d|h\b|min\b|€|degrés)", "\\1\u00a0\\2", t)
    return re.sub(r"(\d\u00a0(?:à|h)) (\d)", "\\1\u00a0\\2", t)


def lecture(consigne, texte, *q, taille=66):
    return F.lecture(consigne, [nombres(t) for t in ([texte] if isinstance(texte, str) else texte)], *q, taille=taille)


def pilule(d, x0, y0, x1, y1, ep=9):
    """La réponse entourée : un ovale étiré, qui ne coupe pas la première et la dernière lettre."""
    d.rounded_rectangle([x0 + 6, y0, x1 - 12, y1], radius=(y1 - y0) / 2, outline=N.ROUGE_CORR, width=ep)


def _hq(qs):
    return sum(F._h_question(q) for q in qs)


def _questions(d, qs, y, bas):
    """Les questions à choix du socle (act_lecture), sous n'importe quel document."""
    k, fq = (bas - y) / _hq(qs), fonte(64)
    for q, *choix in qs:
        h = F._h_question((q, *choix)) * k
        d.text((X0, y + 48), insecable(q), font=fq, fill=VIOLET, anchor="lm")
        pc, yy, x = (h - 110) / F._lignes_choix(choix), y + 96, X0 + 30
        for c in choix:
            t = insecable(c.rstrip("*"))
            lc = d.textlength(t, font=fq)
            if x > X0 + 30 and x + lc > X1 - 30:
                x, yy = X0 + 30, yy + pc
            cy = yy + pc / 2
            d.text((x, cy), t, font=fq, fill=NAVY, anchor="lm")
            if rouge() and c.endswith("*"):
                N.entoure_rouge(d, x - 28, cy - 48, x + lc + 28, cy + 50, 9)
            x += lc + 130
        y += h


# ── UN DOCUMENT (affiche, recette, bulletin) ──────────────────────────────────
T_DOC, P_DOC = 64, 90


def _rangs_doc(a):
    return [r for l in a["lignes"] for r in lignes_de(l, fonte(T_DOC), LARG - 120)]


def act_document(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], a["picto"])
    rangs, hq = _rangs_doc(a), _hq(a["questions"])
    k = min(1.12, (bas - haut - 30) / (190 + len(rangs) * P_DOC + hq))
    hd = 150 + len(rangs) * P_DOC * k + 40
    d.rounded_rectangle([X0, haut, X1, haut + hd], radius=36, fill=CREME, outline=OR, width=8)
    d.rounded_rectangle([X0, haut, X1, haut + 130], radius=36, fill=a["couleur"])
    d.rectangle([X0, haut + 80, X1, haut + 130], fill=a["couleur"])
    f = police("ariblk.ttf", 70)
    while d.textlength(a["titre"], font=f) > LARG - 380:
        f = police("ariblk.ttf", f.size - 2)
    d.text((W / 2, haut + 64), insecable(a["titre"]), font=f, fill=BLANC, anchor="mm")
    for x in (X0 + 95, X1 - 95):
        emoji(img, a["emoji"], x, haut + 65, 92)
    y = haut + 150
    for r in rangs:
        x, mot = r[-1]
        fin = x + sum(F._larg(g, c, fonte(T_DOC)) for g, c in mot)
        dx = (LARG - fin) / 2 if a["centre"] else 60
        for x, mot in r:
            d.text((X0 + dx + x, y + P_DOC * k / 2), "".join(c for _, c in mot), font=fonte(T_DOC), fill=NAVY, anchor="lm")
        y += P_DOC * k
    _questions(d, a["questions"], haut + hd + 25, bas)


# ── UN PLAN À COMPLÉTER ───────────────────────────────────────────────────────
def act_plan(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🗺️")
    hb, allee, n = 270, 100, len(a["rangees"][0])
    w, f = (LARG - 24 * (n - 1)) / n, fonte(60)
    for r, rangee in enumerate(a["rangees"]):
        for c, (e, nom) in enumerate(rangee):
            x, y = X0 + c * (w + 24), haut + r * (hb + allee)
            d.rounded_rectangle([x, y, x + w, y + hb], radius=30, fill=BLANC, outline=VERT, width=7)
            cx = x + w / 2
            if e:
                emoji(img, e, cx, y + 100, 140)
                d.text((cx, y + 218), nom, font=f, fill=NAVY, anchor="mm")
            else:
                for q in range(round(x + 45), round(x + w - 45), 22):
                    d.line([(q, y + 240), (q + 12, y + 240)], fill=GRIS, width=6)
                d.text((cx, y + 95), "?", font=police("ariblk.ttf", 110), fill=GRIS_LIGNE, anchor="mm")
                if rouge():
                    d.text((cx, y + 200), nom, font=f, fill=N.ROUGE_CORR, anchor="mm")
    ya = haut + hb + allee / 2
    for q in range(round(X0), round(X1), 70):
        d.line([(q, ya), (min(q + 40, X1), ya)], fill=OR, width=10)
    y, hq = haut + 2 * hb + allee + 25, _hq(a["questions"])
    pas = (bas - y - hq) / len(a["phrases"])
    for p in a["phrases"]:
        d.ellipse([X0, y + pas / 2 - 10, X0 + 20, y + pas / 2 + 10], fill=VIOLET)
        y = ecrire(d, p, X0 + 55, y, fonte(66), LARG - 60, pas)
    _questions(d, a["questions"], y, bas)


# ── DES PHRASES À NUMÉROTER ───────────────────────────────────────────────────
L_ETAPE = LARG - 190


def _rangs_etapes(a):
    return [lignes_de(p, fonte(66), L_ETAPE) for p in a["phrases"]]


def act_etapes(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🔢")
    rangs = _rangs_etapes(a)
    unite = (bas - haut) / sum(len(r) * 90 + 60 for r in rangs)
    y = haut
    for i in F._melange(list(range(len(rangs))), a["graine"]):
        h = (len(rangs[i]) * 90 + 60) * unite
        cy = y + h / 2
        d.rounded_rectangle([X0, cy - 58, X0 + 116, cy + 58], radius=24, fill=BLANC, outline=VERT_FONCE, width=8)
        if rouge():
            d.text((X0 + 58, cy), str(i + 1), font=police("ariblk.ttf", 76), fill=N.ROUGE_CORR, anchor="mm")
        ecrire(d, a["phrases"][i], X0 + 165, cy - 45 * len(rangs[i]), fonte(66), L_ETAPE, 90)
        y += h


# ── LES MESSAGES SECRETS ──────────────────────────────────────────────────────
def _rangs_mots(message, cw):
    """Les mots du message, rangés par lignes sans couper un mot."""
    rangs, x = [[]], 0
    for m in message.split(" "):
        w = len(m) * cw
        if rangs[-1] and x + w > LARG:
            rangs.append([])
            x = 0
        rangs[-1].append((x, m))
        x += w + cw * 0.7
    return rangs


def _cases_message(d, message, y, bas, cw, signe):
    """Le signe codé au-dessus, la case à remplir au-dessous."""
    rangs = _rangs_mots(message, cw)
    ph = (bas - y) / len(rangs)
    for i, rang in enumerate(rangs):
        cy = y + ph * (i + .5)
        fin = rang[-1][0] + len(rang[-1][1]) * cw
        for x, mot in rang:
            for k, l in enumerate(mot):
                cx = X0 + (LARG - fin) / 2 + x + cw * (k + .5)
                signe(l, cx, cy - 62)
                d.rounded_rectangle([cx - cw / 2 + 6, cy, cx + cw / 2 - 6, cy + 118], radius=16, fill=BLANC, outline=NAVY, width=5)
                if rouge():
                    d.text((cx, cy + 59), l, font=police("ariblk.ttf", 62), fill=N.ROUGE_CORR, anchor="mm")


def act_symboles(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🔐")
    lettres = sorted(a["cle"])
    assert len(set(a["cle"].values())) == len(lettres)
    w = LARG / len(lettres)
    d.rounded_rectangle([X0, haut, X1, haut + 230], radius=30, fill=CREME, outline=OR, width=6)
    for i, l in enumerate(lettres):
        cx = X0 + w * (i + .5)
        emoji(img, a["cle"][l], cx, haut + 72, 105)
        d.text((cx, haut + 178), l, font=police("ariblk.ttf", 70), fill=VIOLET, anchor="mm")
        if i:
            d.line([(X0 + w * i, haut + 24), (X0 + w * i, haut + 206)], fill=GRIS_LIGNE, width=4)
    _cases_message(d, a["message"], haut + 250, bas, a["case"], lambda l, cx, cy: emoji(img, a["cle"][l], cx, cy, 92))


ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def act_cesar(img, d, y0, a):
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🕵️")
    assert set(a["message"]) <= set(ALPHABET) | {" "}
    assert _mesure.textlength(insecable(a["regle"]), font=fonte(64)) <= LARG
    d.text((X0, haut + 40), insecable(a["regle"]), font=fonte(64), fill=NAVY, anchor="lm")
    w = LARG / 26
    d.rounded_rectangle([X0, haut + 100, X1, haut + 200], radius=20, fill=CREME, outline=OR, width=6)
    for i, l in enumerate(ALPHABET):
        d.text((X0 + w * (i + .5), haut + 150), l, font=police("ariblk.ttf", 52), fill=VIOLET, anchor="mm")
    _cases_message(d, a["message"], haut + 220, bas, a["case"], lambda l, cx, cy: d.text(
        (cx, cy), ALPHABET[(ALPHABET.index(l) + 1) % 26], font=police("ariblk.ttf", 76), fill=VIOLET, anchor="mm"))


def act_grille(img, d, y0, a):
    """Des définitions ; la colonne colorée donne le mot mystère."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🧩")
    assert "".join(m[p] for _, m, p in a["lignes"]) == a["mystere"]
    c = 98
    gauche = max(p for *_, p in a["lignes"])
    droite = max(len(m) - p for _, m, p in a["lignes"])
    xg = X1 - (gauche + droite) * c            # la première colonne de cases
    ph = (bas - haut - 120) / len(a["lignes"])
    f = fonte(62)
    for i, (ind, mot, p) in enumerate(a["lignes"]):
        cy, x = haut + ph * (i + .5), xg + (gauche - p) * c
        rangs = lignes_de(ind, f, xg - X0 - 30)
        assert len(rangs) == 1, ind
        ecrire(d, ind, X0, cy - 37, f, xg - X0 - 30, 74)
        for k, l in enumerate(mot):
            d.rectangle([x + k * c, cy - 49, x + (k + 1) * c, cy + 49], fill=N.JAUNE_CLAIR if k == p else BLANC,
                        outline=NAVY, width=5)
            if rouge():
                d.text((x + k * c + c / 2, cy), l, font=police("ariblk.ttf", 60), fill=N.ROUGE_CORR, anchor="mm")
        d.rectangle([x + p * c, cy - 49, x + (p + 1) * c, cy + 49], outline=N.ORANGE, width=10)
    ecrire(d, f"Le mot mystère : _{a['mystere']}_", X0, bas - 115, fonte(), LARG, 110)


N.ACTIVITES.update({
    # Le tableau du socle serrait ses deux rangs (le mot touchait le bas) : on lui donne plus de place.
    "fr_classe": (F.act_classe, lambda a: 325 + 150 * max(len(v) for v in a["colonnes"].values())),
    "mf_document": (act_document, lambda a: 215 + 215 + P_DOC * len(_rangs_doc(a)) + _hq(a["questions"])),
    "mf_plan": (act_plan, lambda a: 215 + 665 + 105 * len(a["phrases"]) + _hq(a["questions"])),
    "mf_etapes": (act_etapes, lambda a: 215 + sum(len(r) * 90 + 60 for r in _rangs_etapes(a))),
    "mf_symboles": (act_symboles, lambda a: 215 + 250 + 270 * len(_rangs_mots(a["message"], a["case"]))),
    "mf_cesar": (act_cesar, lambda a: 215 + 220 + 270 * len(_rangs_mots(a["message"], a["case"]))),
    "mf_grille": (act_grille, lambda a: 215 + 120 + 130 * len(a["lignes"])),
})


def document(consigne, titre, lignes, *q, emoji="📣", picto="📰", couleur=(37, 99, 175), centre=False):
    return {"type": "mf_document", "consigne": consigne, "titre": titre, "lignes": [nombres(l) for l in lignes], "questions": list(q),
            "emoji": emoji, "picto": picto, "couleur": couleur, "centre": centre}


def plan(consigne, haut, bas, phrases, *q):
    return {"type": "mf_plan", "consigne": consigne, "rangees": [haut, bas], "phrases": phrases, "questions": list(q)}


def etapes(consigne, *p, graine=2):
    return {"type": "mf_etapes", "consigne": consigne, "phrases": list(p), "graine": graine}


def symboles(consigne, message, dessins, case=110):
    lettres = list(dict.fromkeys(message.replace(" ", "")))
    return {"type": "mf_symboles", "consigne": consigne, "message": message, "case": case,
            "cle": dict(zip(lettres, dessins, strict=True))}


def cesar(consigne, regle, message, case=110):
    return {"type": "mf_cesar", "consigne": consigne, "regle": regle, "message": message, "case": case}


def grille(consigne, mystere, *lignes):
    """lignes : (définition, mot, rang de la lettre qui tombe dans la colonne, à partir de 0)."""
    return {"type": "mf_grille", "consigne": consigne, "mystere": mystere, "lignes": list(lignes)}


# ── LES PAGES ─────────────────────────────────────────────────────────────────
def _sous_drapeaux(dessine, modules):
    """Une page = une fonction(corrigé) ; chaque module a son propre drapeau CORRIGE."""
    def f(corrige):
        for m in modules:
            m.CORRIGE = corrige
        try:
            return dessine()
        finally:
            for m in modules:
                m.CORRIGE = False
    return f


def page_francais(j, semaines, drapeaux, formule):
    def en_tete(img, d, jour):
        return N.en_tete(img, d, jour["sem"], jour["jour"], f"{formule} : {jour['succes']} !", semaines[jour["sem"]][1])

    def dessine():
        ovale, N.entoure_rouge = N.entoure_rouge, pilule
        try:
            return F.page_francais(j, en_tete, N.bas_de_page)
        finally:
            N.entoure_rouge = ovale
    return _sous_drapeaux(dessine, drapeaux)


def tableau(img, maths, francais):
    """Le tableau de réussite, avec le badge de français en violet sous celui de maths."""
    d, f = ImageDraw.Draw(img), police("arialbd.ttf", 34)
    for i, (m, j) in enumerate(zip(maths, francais)):
        cx, y = MARGE + 230 + i % 5 * 330, 760 + i // 5 * 760 + 516
        y += 42 * len(CP._couper(d, m["badge"], f, 300))
        lignes = CP._couper(d, j["succes"], f, 300)
        assert len(lignes) <= 2, lignes
        for k, l in enumerate(lignes):
            N.texte_centre(d, l, cx, y + k * 42, f, VIOLET)
    return img


def medaille(img, lignes):
    """La page de la médaille : deux réussites de maths, puis deux de français (en violet)."""
    assert len(lignes) == 4
    d = ImageDraw.Draw(img)
    d.rectangle([0, 2290, W, H - 170], fill=BLANC)
    for k, (e, t) in enumerate(lignes):
        y, fr = 2310 + k * 246, k >= 2
        d.rounded_rectangle([MARGE, y, W - MARGE, y + 216], radius=50, fill=(243, 237, 255) if fr else (236, 252, 243),
                            outline=VIOLET if fr else VERT, width=7)
        emoji(img, e, MARGE + 140, y + 108, 130)
        f = police("ariblk.ttf", 80)
        while d.textlength(t, font=f) > W - 2 * MARGE - 530:
            f = police("ariblk.ttf", f.size - 2)
        d.text((MARGE + 270, y + 108), insecable(t), font=f, fill=VIOLET if fr else VERT_FONCE, anchor="lm")
        d.rounded_rectangle([W - MARGE - 204, y + 36, W - MARGE - 60, y + 180], radius=24, outline=VERT_FONCE, width=10, fill=BLANC)
    return img


def diplome(img, classe):
    d = ImageDraw.Draw(img)
    d.rectangle([MARGE, 600, W - MARGE, 760], fill=BLANC)
    N.texte_centre(d, f"du cahier maths et français du {classe}", W / 2, 620, police("ariblk.ttf", 84), NAVY)
    return img


def couverture(img):
    F.etiquette(ImageDraw.Draw(img))
    return img


def lancer(S, cle, francais, drapeaux, formule, sais_faire):
    """python cahier_mf_<cl>.py : tout ; « k » : le remplissage ; « 7 x.png », « 7c x.png » : un jour."""
    maths = S.JOURS
    assert [(m["sem"], m["jour"]) for m in maths] == [(j["sem"], j["jour"]) for j in francais]
    fr = [page_francais(j, S.SEMAINES, drapeaux, formule) for j in francais]
    arg = sys.argv[1] if len(sys.argv) > 1 else ""
    if arg == "k":
        for j in francais:
            hs = [round(N.ACTIVITES[a["type"]][1](a)) for a in j["activites"]]
            k = (H - 470 - 640 - 45 * (len(hs) - 1)) / sum(hs)
            print(j["sem"], j["jour"], hs, f"{k:.2f}", "<<<" if not .93 <= k <= 1.3 else "")
    elif arg:
        fr[int(arg.rstrip("c")) - 1](arg.endswith("c")).resize((W // 3, H // 3), Image.LANCZOS).save(sys.argv[2])
    else:
        tab = S.tableau() if hasattr(S, "tableau") else CP.tableau()
        F.assembler(cle, cle, [couverture(S.couverture()), tableau(tab, maths, francais)],
                    [(m["sem"], m["jour"], _sous_drapeaux(lambda m=m: N.page_jour(m), drapeaux), f) for m, f in zip(maths, fr)],
                    lambda s: medaille(S.fin_de_semaine(s), sais_faire[s]), diplome(S.diplome(), cle.upper()))
