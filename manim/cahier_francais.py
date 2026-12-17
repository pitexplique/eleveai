# Le SOCLE des pages de FRANÇAIS des cahiers de vacances « Maths et français ».
#
# ── POURQUOI CE FICHIER EXISTE (17/12/2026) ───────────────────────────────────
# Frédéric : « peut-on faire un cahier de vacances de PS à CM2 et 6e, non pas maths mais
# maths et français ? », « base-toi sur les coachs français et maths ».
# ⭐ UNE FEUILLE PAR JOUR : maths au recto (les pages des cahiers de maths, déjà relues),
# français au verso. Les notions viennent de lib/tutor-v4/knowledge/francais/<classe>/
# (les microcompétences du coach), citées au-dessus de chaque jour.
#
# ⭐ L'ÉCRITURE DES EXERCICES : la bonne réponse est DANS la phrase, jamais recopiée à part.
#   *mot*        un mot (ou un groupe) à entourer
#   [a*|à]       un choix ; l'étoile marque le bon
#   _réponse_    un trou à compléter
#   ~au début    la phrase continue celle du dessus (pas de puce)
# Le cahier de l'élève montre la phrase nue ; le corrigé, la réponse en rouge.
# Une espace insécable évite qu'un « ? » parte seul à la ligne.

import random
import re
from pathlib import Path

from PIL import Image, ImageDraw

import cahier_noel_ulis as N
import cahier_cp_vacances as CP
from cahier_noel_ulis import BLANC, GRIS_LIGNE, H, MARGE, NAVY, W, carte, emoji, numero_de_page, police, texte_centre

RACINE = Path(__file__).resolve().parents[1]
VIOLET, GRIS = (124, 58, 237), (120, 130, 150)
X0, X1 = MARGE + 80, W - MARGE - 70
_mesure = ImageDraw.Draw(Image.new("RGB", (10, 10)))
TEXTE = 70          # la taille du texte des phrases
LIGNE = 128         # l'interligne des phrases à trous (on y écrit à la main)


def rouge():
    return N.CORRIGE


def entoure_texte(d, x0, y0, x1, y1, ep=9):
    """Un contour arrondi : un ovale coupait la première et la dernière lettre des réponses longues."""
    d.rounded_rectangle([x0, y0, x1, y1], radius=(y1 - y0) / 2, outline=N.ROUGE_CORR, width=ep)


def fonte(taille=TEXTE):
    return police("comicbd.ttf", taille)


def insecable(t):
    for p in "?!:;»":
        t = t.replace(f" {p}", f" {p}")
    return t.replace("« ", "« ")


# ── LE MOTEUR DE TEXTE : des phrases à entourer, à choisir, à compléter ───────
_MOTIF = re.compile(r"\*([^*]+)\*|\[([^\]]+)\]|_([^_]+)_|(→)")


def morceaux(phrase):
    """La phrase en « mots » insécables ; chaque mot = une liste de (genre, contenu)."""
    phrase, mots, i = insecable(phrase.lstrip("~")), [[]], 0

    def texte(t):
        for k, bout in enumerate(t.split(" ")):
            if k:
                mots.append([])
            if bout:
                mots[-1].append(("t", bout))
    for m in _MOTIF.finditer(phrase):
        texte(phrase[i:m.start()])
        if m.group(1):
            mots[-1].append(("cible", m.group(1)))
        elif m.group(2):
            choix = m.group(2).split("|")
            assert sum(c.endswith("*") for c in choix) == 1, phrase
            mots[-1].append(("choix", choix))
        elif m.group(3):
            mots[-1].append(("trou", m.group(3)))
        else:   # Comic Sans n'a pas de « → » (un carré vide) : on le dessine
            mots[-1].append(("fleche", "→"))
        i = m.end()
    texte(phrase[i:])
    return [x for x in mots if x]


def _larg(genre, c, f):
    if genre == "choix":
        return sum(_mesure.textlength(x.rstrip("*"), font=f) for x in c) + 70 * len(c) + 10
    if genre == "fleche":
        return 80
    if genre == "trou":
        return max(210, _mesure.textlength(c, font=f) * 1.35 + 50)
    return _mesure.textlength(c, font=f)


def lignes_de(phrase, f, largeur):
    esp = _mesure.textlength(" ", font=f)
    rangs, x = [[]], 0
    for mot in morceaux(phrase):
        w = sum(_larg(g, c, f) for g, c in mot)
        assert w <= largeur, phrase
        if rangs[-1] and x + w > largeur:
            rangs.append([])
            x = 0
        rangs[-1].append((x, mot))
        x += w + esp
    return rangs


def ecrire(d, phrase, x0, y, f, largeur, pas, encre=NAVY):
    """Écrit la phrase (centrée sur ses lignes) ; renvoie le y après la dernière ligne."""
    for rang in lignes_de(phrase, f, largeur):
        cy = y + pas / 2
        for x, mot in rang:
            x += x0
            for g, c in mot:
                w = _larg(g, c, f)
                if g == "choix":
                    h = f.size * 0.82
                    d.rounded_rectangle([x, cy - h, x + w, cy + h], radius=26, fill=BLANC, outline=VIOLET, width=5)
                    xx = x + 40
                    for k, o in enumerate(c):
                        t = o.rstrip("*")
                        lo = _mesure.textlength(t, font=f)
                        d.text((xx, cy), t, font=f, fill=encre, anchor="lm")
                        if rouge() and o.endswith("*"):
                            entoure_texte(d, xx - 26, cy - h + 6, xx + lo + 26, cy + h - 6, 9)
                        if k:
                            d.line([(xx - 35, cy - h + 14), (xx - 35, cy + h - 14)], fill=GRIS_LIGNE, width=5)
                        xx += lo + 70
                elif g == "trou":
                    yb = cy + f.size * 0.55
                    for q in range(round(x + 10), round(x + w - 10), 22):
                        d.line([(q, yb), (min(q + 12, x + w - 10), yb)], fill=GRIS, width=6)
                    if rouge():
                        d.text((x + w / 2, cy), c, font=f, fill=N.ROUGE_CORR, anchor="mm")
                elif g == "fleche":
                    d.line([(x + 6, cy + 4), (x + 56, cy + 4)], fill=N.ORANGE, width=9)
                    d.polygon([(x + 76, cy + 4), (x + 48, cy - 16), (x + 48, cy + 24)], fill=N.ORANGE)
                else:
                    d.text((x, cy), c, font=f, fill=encre, anchor="lm")
                    if g == "cible" and rouge():
                        entoure_texte(d, x - 20, cy - f.size * 0.68, x + w + 20, cy + f.size * 0.74, 9)
                x += w
        y += pas
    return y


def rappel(d, a, bas):
    if a.get("rappel"):
        f = police("arialbd.ttf", 46)
        while d.textlength(a["rappel"], font=f) > X1 - X0:
            f = police("arialbd.ttf", f.size - 2)
        d.text((X0, bas - 44), insecable(a["rappel"]), font=f, fill=GRIS, anchor="lm")


def _haut_rappel(a):
    return 74 if a.get("rappel") else 0


# ── LES EXERCICES ─────────────────────────────────────────────────────────────
def act_phrases(img, d, y0, a):
    """Entourer, choisir ou compléter : le geste est écrit dans la phrase elle-même."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], a["picto"])
    bas -= _haut_rappel(a)
    f, nb = fonte(), sum(len(lignes_de(p, fonte(), X1 - X0 - 60)) for p in a["phrases"])
    ecart = 16
    pas = min(160, (bas - haut - ecart * (len(a["phrases"]) - 1)) / nb)
    y = haut + (bas - haut - pas * nb - ecart * (len(a["phrases"]) - 1)) / 2
    for p in a["phrases"]:
        if p[0] != "~":
            d.ellipse([X0, y + pas / 2 - 10, X0 + 20, y + pas / 2 + 10], fill=VIOLET)
        y = ecrire(d, p, X0 + 55, y, f, X1 - X0 - 60, pas) + ecart
    rappel(d, a, y0 + a["h"])


def _h_phrases(a):
    n = sum(len(lignes_de(p, fonte(), X1 - X0 - 60)) for p in a["phrases"])
    return 215 + n * LIGNE + 16 * (len(a["phrases"]) - 1) + _haut_rappel(a)


def _melange(liste, graine):
    """Un ordre où rien n'est en face de sa réponse."""
    r = random.Random(graine)
    for _ in range(500):
        m = liste[:]
        r.shuffle(m)
        if all(x != y for x, y in zip(m, liste)):
            return m
    raise AssertionError(liste)


def act_relie(img, d, y0, a):
    """Relier un mot (ou un dessin) à son sens."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🔗")
    paires = a["paires"]
    droite = _melange([q for _, q in paires], a["graine"])
    assert len(set(droite)) == len(droite)
    ph, f = (bas - haut) / len(paires), fonte()
    xg = X0 + max([_mesure.textlength(p, font=f) if not a["dessins"] else 170 for p, _ in paires]) + 60
    xd = X1 - max(_mesure.textlength(q, font=f) for q in droite) - 60
    assert xd - xg > 260, "pas de place pour relier"
    for i, ((p, _), q) in enumerate(zip(paires, droite)):
        cy = haut + ph * (i + .5)
        if a["dessins"]:
            emoji(img, p, X0 + 85, cy, min(150, ph - 16))
        else:
            d.text((X0, cy), insecable(p), font=f, fill=NAVY, anchor="lm")
        d.text((xd + 60, cy), insecable(q), font=f, fill=NAVY, anchor="lm")
        for x in (xg, xd):
            d.ellipse([x - 16, cy - 16, x + 16, cy + 16], fill=NAVY)
    if rouge():
        for i, (_, q) in enumerate(paires):
            d.line([(xg, haut + ph * (i + .5)), (xd, haut + ph * (droite.index(q) + .5))], fill=N.ROUGE_CORR, width=9)


def act_lecture(img, d, y0, a):
    """Un court texte encadré, puis des questions à choix."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "📖")
    f, lg = fonte(a["taille"]), X1 - X0 - 100
    pas = a["taille"] * 1.42
    rangs = [r for p in a["texte"] for r in lignes_de(p, f, lg)]
    ht = len(rangs) * pas + 60
    reste = bas - haut - ht - 30
    d.rounded_rectangle([X0, haut, X1, haut + ht], radius=36, fill=BLANC, outline=GRIS_LIGNE, width=5)
    y = haut + 30
    for p in a["texte"]:
        y = ecrire(d, p, X0 + 50, y, f, lg, pas)
    y = haut + ht + 30
    hq = sum(_h_question(q) for q in a["questions"])
    k = reste / hq
    for q, *choix in a["questions"]:
        fq, n = fonte(64), _lignes_choix(choix)
        h = _h_question((q, *choix)) * k
        d.text((X0, y + 48), insecable(q), font=fq, fill=VIOLET, anchor="lm")
        yy, pc = y + 96, (h - 110) / n
        x = X0 + 30
        for c in choix:
            t = insecable(c.rstrip("*"))
            lc = d.textlength(t, font=fq)
            if x > X0 + 30 and x + lc > X1 - 30:
                x, yy = X0 + 30, yy + pc
            cy = yy + pc / 2
            d.text((x, cy), t, font=fq, fill=NAVY, anchor="lm")
            if rouge() and c.endswith("*"):
                entoure_texte(d, x - 28, cy - 48, x + lc + 28, cy + 50, 9)
            x += lc + 130
        y += h


def _lignes_choix(choix):
    n, x = 1, 30
    for c in choix:
        lc = _mesure.textlength(insecable(c.rstrip("*")), font=fonte(64))
        if x > 30 and x + lc > X1 - X0 - 30:
            n, x = n + 1, 30
        x += lc + 130
    return n


def _h_question(q):
    assert sum(c.endswith("*") for c in q[1:]) == 1, q
    assert _mesure.textlength(insecable(q[0]), font=fonte(64)) <= X1 - X0, q[0]
    return 110 + 104 * _lignes_choix(q[1:])


def _h_lecture(a):
    n = sum(len(lignes_de(p, fonte(a["taille"]), X1 - X0 - 100)) for p in a["texte"])
    return 215 + n * a["taille"] * 1.42 + 90 + sum(_h_question(q) for q in a["questions"])


def act_ordre(img, d, y0, a):
    """Remettre les groupes de mots dans l'ordre, puis écrire la phrase."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🧩")
    f = fonte()
    ph = (bas - haut) / len(a["phrases"])
    for i, groupes in enumerate(a["phrases"]):
        y, m = haut + i * ph, _melange(groupes, a["graine"] + i)
        larg = [_mesure.textlength(insecable(g), font=f) + 56 for g in m]
        x = X0
        esp = min(40, (X1 - X0 - sum(larg)) / max(1, len(m) - 1))
        assert esp >= 12, groupes
        for g, w in zip(m, larg):
            d.rounded_rectangle([x, y + 8, x + w, y + 118], radius=26, fill=(255, 247, 214), outline=N.JAUNE_BORD, width=5)
            d.text((x + w / 2, y + 63), insecable(g), font=f, fill=NAVY, anchor="mm")
            x += w + esp
        yb = y + ph - 42
        d.line([(X0, yb), (X1, yb)], fill=GRIS, width=5)
        if rouge():
            d.text((X0 + 10, yb - 46), insecable(" ".join(groupes)), font=f, fill=N.ROUGE_CORR, anchor="lm")


def act_classe(img, d, y0, a):
    """Ranger des mots dans un tableau."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "🗂️")
    f, cols = fonte(), list(a["colonnes"])
    mots = [m for c in cols for m in a["colonnes"][c]]
    assert len(set(mots)) == len(mots)
    random.Random(a["graine"]).shuffle(mots)
    esp = (X1 - X0 - sum(_mesure.textlength(m, font=f) for m in mots)) / (len(mots) - 1)
    assert esp > 30, mots
    x = X0
    for m in mots:
        d.text((x, haut + 45), m, font=f, fill=VIOLET, anchor="lm")
        x += _mesure.textlength(m, font=f) + esp
    y1, cw = haut + 110, (X1 - X0) / len(cols)
    d.rounded_rectangle([X0, y1, X1, bas - 5], radius=24, fill=BLANC, outline=NAVY, width=5)
    d.line([(X0, y1 + 100), (X1, y1 + 100)], fill=NAVY, width=5)
    n = max(len(v) for v in a["colonnes"].values())
    pas = (bas - 5 - y1 - 110) / n
    for i, c in enumerate(cols):
        cx = X0 + cw * (i + .5)
        if i:
            d.line([(X0 + cw * i, y1), (X0 + cw * i, bas - 5)], fill=NAVY, width=5)
        d.text((cx, y1 + 52), c, font=police("ariblk.ttf", 58), fill=NAVY, anchor="mm")
        if rouge():
            for k, m in enumerate(a["colonnes"][c]):
                d.text((cx, y1 + 110 + pas * (k + .5)), m, font=f, fill=N.ROUGE_CORR, anchor="mm")


def act_redige(img, d, y0, a):
    """Écrire quelques phrases ; au corrigé, un exemple."""
    haut, bas = carte(img, d, y0, y0 + a["h"], "francais", a["num"], a["consigne"], "✍️")
    f = fonte(62)
    d.text((X0, haut + 34), insecable(a["aide"]), font=f, fill=VIOLET, anchor="lm")
    assert _mesure.textlength(insecable(a["aide"]), font=f) <= X1 - X0, a["aide"]
    pas = (bas - 25 - haut - 70) / a["lignes"]
    for k in range(1, a["lignes"] + 1):
        y = haut + 70 + pas * k
        d.line([(X0, y), (X1, y)], fill=(170, 182, 200), width=4)
    if rouge():
        rangs = lignes_de("Par exemple : " + a["exemple"], f, X1 - X0)
        assert len(rangs) <= a["lignes"], "exemple trop long"
        for k, r in enumerate(rangs):
            for x, mot in r:
                d.text((X0 + x, haut + 70 + pas * (k + 1) - 16), "".join(c for _, c in mot), font=f, fill=N.ROUGE_CORR, anchor="ls")


N.ACTIVITES.update({
    "fr_phrases": (act_phrases, _h_phrases),
    "fr_relie": (act_relie, lambda a: 215 + (150 if a["dessins"] else 118) * len(a["paires"])),
    "fr_lecture": (act_lecture, _h_lecture),
    "fr_ordre": (act_ordre, lambda a: 215 + 290 * len(a["phrases"])),
    "fr_classe": (act_classe, lambda a: 325 + 112 * max(len(v) for v in a["colonnes"].values())),
    "fr_redige": (act_redige, lambda a: 300 + 135 * a["lignes"]),
})


def entoure(consigne, *p, rappel=None): return {"type": "fr_phrases", "consigne": consigne, "phrases": list(p), "picto": "forme:rond", "rappel": rappel}
def choisis(consigne, *p, rappel=None): return {"type": "fr_phrases", "consigne": consigne, "phrases": list(p), "picto": "🤔", "rappel": rappel}
def complete(consigne, *p, rappel=None): return {"type": "fr_phrases", "consigne": consigne, "phrases": list(p), "picto": "✏️", "rappel": rappel}
def relie(consigne, *p, graine=1, dessins=False): return {"type": "fr_relie", "consigne": consigne, "paires": list(p), "graine": graine, "dessins": dessins}
def lecture(consigne, texte, *q, taille=66): return {"type": "fr_lecture", "consigne": consigne, "texte": [texte] if isinstance(texte, str) else texte, "questions": list(q), "taille": taille}
def ordre(*p, consigne="Je remets la phrase dans l'ordre. Je l'écris.", graine=2): return {"type": "fr_ordre", "consigne": consigne, "phrases": [x.split(" / ") for x in p], "graine": graine}
def classe(consigne, graine=3, **cols): return {"type": "fr_classe", "consigne": consigne, "colonnes": {k.replace("_", " "): v.split(", ") for k, v in cols.items()}, "graine": graine}
def redige(consigne, aide, exemple, lignes=5): return {"type": "fr_redige", "consigne": consigne, "aide": aide, "exemple": exemple, "lignes": lignes}


# ── LA PAGE ET LE CAHIER DOUBLE ───────────────────────────────────────────────
def page_francais(jour, en_tete, bas_de_page):
    """Une page de français, sous l'en-tête du cahier de la classe."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    y = en_tete(img, d, jour) + 40
    y_fin, ecart, acts = H - 470, 45, jour["activites"]
    voulu = [N.ACTIVITES[a["type"]][1](a) for a in acts]
    k = (y_fin - y - ecart * (len(acts) - 1)) / sum(voulu)
    assert k >= 0.93, f"français {jour['sem']}-{jour['jour']} : trop chargé ({k:.2f})"
    k = min(k, 1.35)
    for i, a in enumerate(acts):
        a["num"], a["h"] = i + 1, voulu[i] * k
        N.ACTIVITES[a["type"]][0](img, d, y, a)
        y += a["h"] + ecart
    bas_de_page(img, d)
    if rouge():
        tampon(d)
    return img


def tampon(d):
    yb, f, t = H - 420, police("ariblk.ttf", 84), "CORRIGÉ"
    d.rectangle([W - MARGE - 600, yb + 30, W - MARGE - 30, yb + 220], fill=N.JAUNE_CLAIR)
    x = W - MARGE - 70 - d.textlength(t, font=f)
    d.rounded_rectangle([x - 30, yb + 69, W - MARGE - 40, yb + 181], radius=20, fill=BLANC, outline=N.ROUGE_CORR, width=9)
    d.text((x, yb + 125), t, font=f, fill=N.ROUGE_CORR, anchor="lm")


def etiquette(d, texte="Maths et français"):
    """Le ruban violet de la couverture."""
    f = police("ariblk.ttf", 76)
    w = d.textlength(texte, font=f) + 110
    d.rounded_rectangle([(W - w) / 2, 178, (W + w) / 2, 296], radius=59, fill=VIOLET)
    d.text((W / 2, 237), texte, font=f, fill=BLANC, anchor="mm")


def page_mots(numero, titre="Mes mots nouveaux"):
    """Le verso d'une page de médaille : les mots que l'élève veut garder."""
    img = Image.new("RGB", (W, H), BLANC)
    d = ImageDraw.Draw(img)
    texte_centre(d, titre, W / 2, 190, police("ariblk.ttf", 120), NAVY)
    texte_centre(d, "J'écris un mot que j'ai appris, et ce qu'il veut dire.", W / 2, 380, fonte(66), VIOLET)
    for k in range(9):
        y = 560 + k * 285
        d.rounded_rectangle([MARGE, y, MARGE + 620, y + 225], radius=36, fill=(243, 237, 255), outline=VIOLET, width=5)
        for q in (1, 2):
            d.line([(MARGE + 680, y + 105 * q), (W - MARGE, y + 105 * q)], fill=(170, 182, 200), width=4)
    return numero_de_page(img, numero)


def assembler(dossier, cle, avant, jours, fin_de, diplome, grand=False):
    """avant = les pages de tête ; jours = [(semaine, jour, page_maths, page_francais)], deux
    fonctions(corrigé) → image ; une feuille par jour : maths au recto, français au verso."""
    sortie = RACINE / "public" / "cahier-vacances" / dossier

    def enr(img, base):
        (sortie / "pages-mf").mkdir(parents=True, exist_ok=True)
        img.resize((W // 3, H // 3), Image.LANCZOS).save(sortie / "pages-mf" / f"{base}.png")
        return img.resize((W * 2 // 3, H * 2 // 3), Image.LANCZOS)
    pages = [enr(p if i == 0 else numero_de_page(p, i + 1), f"0{i}-debut") for i, p in enumerate(avant)]
    if len(pages) % 2:
        pages.append(enr(CP.page_libre(len(pages) + 1, grand), "09-libre"))
    faits, dernier = [], max(j for _, j, *_ in jours)
    for s, j, maths, francais in jours:
        for nom, f in (("maths", maths), ("francais", francais)):
            n = len(pages) + 1
            assert (n % 2 == 1) == (nom == "maths"), "maths au recto, français au verso"
            faits.append((n, f))
            pages.append(enr(numero_de_page(f(False), n), f"s{s}-j{j}-{nom}"))
        if j == dernier:
            pages.append(enr(numero_de_page(fin_de(s), len(pages) + 1), f"s{s}-medaille"))
            pages.append(enr(page_mots(len(pages) + 1), f"s{s}-mots"))
    pages.append(enr(numero_de_page(diplome, len(pages) + 1, cy=H - 250), "99-diplome"))
    CP.ajouter_feuille_qr(pages, f"mf-{cle}", enr, grand=grand)
    corr = []
    for k in range(0, len(faits), 4):
        img = Image.new("RGB", (W, H), BLANC)
        d = ImageDraw.Draw(img)
        texte_centre(d, "Les corrigés", W / 2, 45, police("ariblk.ttf", 80), N.ROUGE_CORR)
        for i, (n, f) in enumerate(faits[k:k + 4]):
            x, y = 75 + (i % 2) * 1185, 165 + (i // 2) * 1605
            img.paste(numero_de_page(f(True), n).resize((1120, round(1120 * H / W)), Image.LANCZOS), (x, y))
            d.rectangle([x, y, x + 1120, y + round(1120 * H / W)], outline=GRIS_LIGNE, width=4)
        corr.append(enr(numero_de_page(img, len(corr) + 1, cy=H - 75), f"zz-corrige-{len(corr) + 1}"))
    corr.append(enr(CP.page_coach(f"mf-{cle}", len(corr) + 1), "zz-coach"))
    for nom, pp in ((f"mon-cahier-maths-francais-{cle}.pdf", pages), (f"corrige-maths-francais-{cle}.pdf", corr)):
        pp[0].save(sortie / nom, "PDF", resolution=200, quality=80, save_all=True, append_images=pp[1:])
        print(nom, len(pp), "pages")

