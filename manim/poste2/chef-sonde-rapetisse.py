# -*- coding: utf-8 -*-
# ⭐⭐ LA SONDE DU CHEF : mesurer le RAPETISSEMENT SILENCIEUX d'un texte, SANS TOUCHER
# A AUCUN SOCLE. Elle s'emploie exactement comme `python -m manim` :
#
#   python manim/poste2/chef-sonde-rapetisse.py render -ql --dry_run \
#       manim/scripts/terminale/ln_limite.py LnLimite --media_dir <...>
#
# ⛔⛔ POURQUOI ELLE NE MODIFIE PAS LES SOCLES : `ln_ecrans`, `der_ecrans`,
# `trigo_ecrans`, `analyse_ecrans` et `espace_ecrans` servent 71 videos EN LIGNE, et la
# convention de la maison est de recopier un outil, jamais de modifier celui d'une serie
# deja servie -- un rendu lit son socle A L'IMPORT. La sonde patche MANIM, pas la maison.
#
# ⭐ CE QU'ELLE VOIT DE PLUS QU'UN GARDE POSE METHODE PAR METHODE : elle emballe
# `Mobject.scale_to_fit_width` et `..._height`, donc elle attrape TOUS les sites --
# y compris ceux qu'aucun garde ne couvre et ceux qu'on n'a pas pense a lister.
# ⛔ CE QU'ELLE NE VOIT PAS : un rapetissement fait autrement (`.scale(k)`, une taille
#    de police calculee), et un texte deja ecrit trop petit. Elle ne JUGE rien : elle
#    imprime un facteur, son appelant et la cle de l'ecran. ⭐ C'est l'ETENDUE entre
#    voisins qui fait le defaut, pas le facteur d'une ligne seule.
#
# ⛔ UNE PREMIERE VERSION ACCROCHAIT `builtins.__import__` : elle se mordait la queue
#    pendant l'initialisation de Manim (RecursionError, puis import circulaire) et
#    imprimait « SONDE-ARMEE » a chaque tentative ECHOUEE. Mesure, pas devine : un
#    temoin qui s'annonce arme sans l'etre est pire que pas de temoin.
import inspect, os, sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

from manim.mobject.mobject import Mobject        # Manim est ici charge EN ENTIER


def _texte(mob):
    """Le texte porte par un mobject ou sa famille — pour dire SI c'en est."""
    for attr in ("text", "tex_string"):
        v = getattr(mob, attr, None)
        if isinstance(v, str) and v.strip():
            return v
    bouts = []
    try:
        for s in mob.get_family():
            for attr in ("text", "tex_string"):
                v = getattr(s, attr, None)
                if isinstance(v, str) and v.strip():
                    bouts.append(v)
                    break
    except Exception:
        pass
    return " ".join(bouts)


# ⛔⛔ DEUX PIEGES MESURES SUR L'ETALON e6, ET SANS EUX LA SONDE MENT :
#  1. Manim appelle LUI-MEME `scale_to_fit_height` depuis son accesseur `height` : la
#     sonde comptait donc DEUX FOIS le meme geste, et attribuait l'appel a
#     `mobject.py:height` -- un appelant qui n'existe pas dans la maison.
#  2. Le vrai appelant peut etre a plusieurs cadres de profondeur. On remonte donc
#     jusqu'au premier cadre HORS du paquet Manim : c'est le code de la maison.
# ⭐ Un garde de reentrance (`_dedans`) assure qu'un geste = une ligne.
_RACINE_MANIM = os.path.dirname(os.path.dirname(os.path.abspath(Mobject.__module__ and
                sys.modules["manim.mobject.mobject"].__file__)))
_dedans = [False]


def _appelant():
    """Le premier cadre hors du paquet Manim : l'appelant de la MAISON."""
    fr = inspect.currentframe()
    saut = 0
    _MOI = os.path.abspath(__file__)        # ⛔ la sonde doit s'exclure ELLE-MEME :
    while fr is not None:                   #    sans ca elle se designe comme appelant
        f = os.path.abspath(fr.f_code.co_filename)
        if f != _MOI and not f.startswith(_RACINE_MANIM) and "site-packages" not in f:
            return fr, saut
        fr = fr.f_back
        saut += 1
    return None, saut


def _emballer(nom, axe):
    orig = getattr(Mobject, nom)

    def emballe(self, cible, *a, **k):
        if _dedans[0]:                      # ⭐ un geste = une ligne
            return orig(self, cible, *a, **k)
        try:
            avant = float(self.width if axe == "larg" else self.height)
        except Exception:
            avant = 0.0
        # ⛔⛔ MESURE, PAS DEVINE : `Text.font_size` est une PROPRIETE que Manim recalcule
        # a la mise a l'echelle. Lue APRES, elle rend deja la taille reduite -- et un
        # `fs x f` l'aurait reduite DEUX FOIS. L'etalon l'a dit : une police par defaut
        # a 48 se lisait `fs=24` apres un facteur 0,500. On la lit donc ICI.
        fs_avant = getattr(self, "font_size", None)
        if not fs_avant:
            try:
                for _s in self.get_family():
                    if getattr(_s, "font_size", None):
                        fs_avant = _s.font_size
                        break
            except Exception:
                pass
        _dedans[0] = True
        try:
            r = orig(self, cible, *a, **k)
        finally:
            _dedans[0] = False
        try:
            if avant > 0:
                f = float(cible) / avant
                if f < 1.0:
                    fr, saut = _appelant()
                    ou = f"{os.path.basename(fr.f_code.co_filename)}:{fr.f_code.co_name}"                         if fr is not None else "HORS-MAISON"
                    scene = fr.f_locals.get("self") if fr is not None else None
                    cle = getattr(scene, "_cle_voix", None) or getattr(scene, "nom_voix", "?")
                    t = _texte(self)
                    # ⭐⭐ LA TAILLE ABSOLUE, SANS QUOI ON NE PEUT PAS DECIDER : un facteur
                    # ne dit pas si une ligne est lisible sur un telephone. 0,60 d'un titre
                    # a 40 reste grand ; 0,60 d'un corps a 26 ne l'est plus. La note de la
                    # serie espace raisonnait en PIXELS (« une question a 19 px »), et c'est
                    # la bonne unite.  est la taille AVANT,  = fs x f.
                    fs = fs_avant
                    fs_txt = f"{float(fs):.1f}" if fs else "?"
                    ap = f"{float(fs) * f:.1f}" if fs else "?"
                    print(f"SONDE {f:.3f} {axe} {ou} cle={cle} nc={len(t)} "
                          f"saut={saut} fs={fs_txt} fs_apres={ap} « {t[:60]} »", flush=True)
        except Exception:
            pass
        return r

    setattr(Mobject, nom, emballe)
    return orig is not getattr(Mobject, nom)


poses = [n for n, a in (("scale_to_fit_width", "larg"), ("scale_to_fit_height", "haut"))
         if _emballer(n, a)]
# ⭐ Un instrument dit COMBIEN il a arme, et il meurt plutot que de mentir.
if len(poses) != 2:
    sys.exit(f"SONDE-PANNE : {len(poses)} emballage(s) sur 2 — {poses}")
print(f"SONDE-ARMEE {len(poses)}/2 : {', '.join(poses)}", flush=True)

from manim.__main__ import main                   # noqa: E402
sys.argv = ["manim"] + sys.argv[1:]
main()
