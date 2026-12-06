# anglais.py
# EleveAI — la variante ANGLAISE d'une vidéo Manim (06/12/2026, premier essai : Tle équadiff).
#
# Idée : on NE RECOPIE PAS la scène française. La scène anglaise HÉRITE de la française
# (même mise en page, mêmes animations, même code couleur) et ce module remplace, au vol :
#   · le texte de chaque `Text` (dictionnaire TEXTES, puis virgule décimale → point) ;
#   · la source de chaque `formule()` (même dictionnaire : l'exposant reste un vrai exposant) ;
#   · chaque mot-repère de la voix (`au_mot`, `_pos`, les choix A/B/C) : dictionnaire EXTRAITS.
# La voix est manim/voix/<id>-en.json (WinRT, voix anglaise) ; ses marques mot à mot donnent
# le calage, comme en français.
#
# ⛔ CONTRÔLE « aucun mot français à l'écran » : tout Text dont la chaîne n'est pas dans
#   TEXTES et qui contient un mot de 3 lettres ou plus est imprimé « NON-TRADUIT … ».
#   Un rendu propre n'en imprime aucun.
# Collecte des chaînes d'une scène française (pour écrire le dictionnaire) :
#   COLLECTE=fichier.jsonl python -m manim render --dry_run … (scène FRANÇAISE + activer({}, {}))

import json
import os
import re

from manim.mobject.text.text_mobject import Text as _Text

_DEC = re.compile(r"(?<=\d),(?=\d)")
_MOT = re.compile(r"[A-Za-zÀ-ÿ]{3,}")
AUTORISES = {"eleveai.fr", "@eleveai974", "EleveAI", "exp", "Nora", "Hugo"}   # + les prénoms

ETAT = {"textes": {}, "extraits": {}, "dans_formule": 0, "collecte": None, "signales": set()}


_PONCT = re.compile(r"[   ]+(?=[?!:;])")


def _esp(s):
    """Les espaces insécables françaises (« 17 190 ») comptent comme des espaces ordinaires."""
    return s.replace("\u202f", " ").replace("\u00a0", " ")


def dec(s):
    """Virgule décimale → point ; pas d'espace avant « ? ! : ; » (typographie anglaise)."""
    return _PONCT.sub("", _DEC.sub(".", s))


def _noter(genre, s, cle=None):
    ch = ETAT["collecte"]
    if ch:
        with open(ch, "a", encoding="utf-8") as f:
            f.write(json.dumps({"g": genre, "s": s, "cle": cle}, ensure_ascii=False) + "\n")


def tr_texte(s):
    if not isinstance(s, str):
        return s
    _noter("t", s)
    if _esp(s) in ETAT["textes"]:
        return ETAT["textes"][_esp(s)]
    out = dec(s)
    if not ETAT["dans_formule"]:
        verifier(out)
    return out


_PETITS = re.compile(r"(?<![\w′])(si|en|de|et|le|la|les|un|une|ou|où|au|du|ne|se|il|à|pas)(?![\w′])")


def verifier(out):
    """Une chaîne NON traduite : un mot de 3 lettres ou plus, ou un petit mot français."""
    if not ETAT["textes"]:
        return
    mots = [m for m in _MOT.findall(out) if not any(m in a for a in AUTORISES)]
    if (mots or _PETITS.search(out)) and out not in ETAT["signales"]:
        ETAT["signales"].add(out)
        print(f"NON-TRADUIT « {out} »", flush=True)


def tr_extrait(s, cle=None):
    if not isinstance(s, str):
        return s
    _noter("x", s, cle)
    ex = ETAT["extraits"]
    # « clé|extrait » (propre à un clip) passe avant « extrait » (toute la vidéo)
    return ex.get(f"{cle}|{s}", ex.get(s, s))


class BaseEn(str):
    """Le texte d'une formule traduite : les scènes y cherchent des motifs FRANÇAIS
    (« −0,2 v ») avec `f._base.find(...)` ; on les convertit (« −0.2 v ») avant de chercher."""

    def find(self, sub, *a):
        return str.find(self, ETAT["textes"].get(_esp(sub), dec(sub)), *a)


_init_orig = _Text.__init__


def _init_en(self, text, *a, **k):
    _init_orig(self, tr_texte(text), *a, **k)


def activer(textes, extraits, modules=()):
    """Branche la traduction. `modules` : ceux qui ont importé `formule` (on la remplace)."""
    ETAT["textes"] = {_esp(k): v for k, v in textes.items()}
    ETAT["extraits"] = dict(extraits)
    ETAT["collecte"] = os.environ.get("COLLECTE")
    _Text.__init__ = _init_en
    for mod in modules:
        f0 = getattr(mod, "formule", None)
        if f0 is None or getattr(f0, "_en", False):
            continue

        def formule_en(src, *a, _f0=f0, **k):
            _noter("f", src)
            s = ETAT["textes"].get(_esp(src))
            if s is None:
                s = dec(src)
                verifier(re.sub(r"\^\{[^}]*\}", "", s))
            ETAT["dans_formule"] += 1
            try:
                g = _f0(s, *a, **k)
            finally:
                ETAT["dans_formule"] -= 1
            g._base = BaseEn(g._base)
            return g

        formule_en._en = True
        mod.formule = formule_en
        c0 = getattr(mod, "colorer", None)
        if c0 is not None and not getattr(c0, "_en", False):
            def colorer_en(f, motif, *a, _c0=c0, **k):
                return _c0(f, ETAT["textes"].get(_esp(motif), dec(motif)), *a, **k)
            colorer_en._en = True
            mod.colorer = colorer_en


class EnMixin:
    """À mettre EN PREMIER devant la classe française : les mots-repères passent par EXTRAITS."""

    def _pos(self, extrait, n=1):
        return super()._pos(tr_extrait(extrait, getattr(self, "_cle_voix", None)), n)

    def au_mot(self, extrait, n=1):
        return super().au_mot(tr_extrait(extrait, getattr(self, "_cle_voix", None)), n)

    def jusqua(self, extrait, *a, **k):
        return super().jusqua(tr_extrait(extrait, getattr(self, "_cle_voix", None)), *a, **k)

    def q_montrer_choix(self, cartes):
        # même logique que ExpBase.q_montrer_choix ; les étapes passent par EXTRAITS
        for c in cartes:
            corps = c[1][1]
            et = getattr(corps, "_etapes", None)
            if et:
                corps._etapes = [tr_extrait(e, self._cle_voix) for e in et]
        return super().q_montrer_choix(cartes)


# ── ce qui revient dans TOUTE la série (socles exp_commun / convexite_shorts_commun) ──
COMMUN_TEXTES = {
    "Maths Tle — EleveAI": "Grade 12 Math — EleveAI",
    "Ceinture blanche": "White belt", "Ceinture jaune": "Yellow belt", "Ceinture orange": "Orange belt",
    "Ceinture verte": "Green belt", "Ceinture bleue": "Blue belt", "Ceinture marron": "Brown belt",
    "Ceinture noire": "Black belt",
    "Question !": "Question!",
    "Voilà le piège !": "Here's the trap!",
    "Mets pause, et choisis !": "Pause and choose!",
    "Mets pause,": "Pause", "et choisis !": "and choose!",
    "À toi de jouer !": "Your turn!",
    "Mets pause, et cherche !": "Pause and work it out!",
    "Ce que tu as appris": "What you learned",
    "Correction": "Worked solution",
    "Entraîne-toi sur": "Practice on",
    "ou sur YouTube": "or on YouTube",
    "Abonne-toi !": "Subscribe!",
    "Réponds en commentaire !": "Comment below!",
    "t (heures)": "t (hours)",
}
COMMUN_EXTRAITS = {
    "Mets pause": "Pause and choose",
    "Voilà le piège": "Here's the trap",
    "La réponse A": "Answer A", "La réponse B": "Answer B", "La réponse C": "Answer C",
    "09-defi|Mets pause": "Pause and work",
    "À toi de jouer": "Your turn",
    "Ce que tu as appris": "What you learned",
    "Correction": "Worked solution",
    "Entraîne-toi": "Practice on",
    "éleveai": "eleve A I",
    "ou sur YouTube": "or on YouTube",
    "abonne-toi": "subscribe",
    "Réponds en commentaire": "Comment below",
}


def activer_serie(textes, extraits, modules=()):
    activer({**COMMUN_TEXTES, **textes}, {**COMMUN_EXTRAITS, **extraits}, modules)
