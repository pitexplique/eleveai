# miniature_lumiere_6e.py
# LA MINIATURE de la PAYSAGE 6e « Comment obtenir une lumière blanche ? » (02/12/2026, copie de miniature_bissectrice_6e.py).
# Elle pose la question sans donner la réponse. La durée « EN N MIN » est lue dans le mp4 : à lancer APRÈS la HD.
# Usage : python manim/miniature_lumiere_6e.py

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from miniature_angles import minutes  # noqa: E402
from miniature_bissectrice_6e import accroche  # noqa: E402
from miniature_essai_v2 import construire as construire_paysage  # noqa: E402

RACINE = Path(__file__).resolve().parents[1]
SORTIES = RACINE / "manim" / "sorties"


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    rel = "6e/maths/angles/08-parts-egales"
    nom = "eleveai-maths-6e-angle-parts-egales"
    mp4 = SORTIES / rel / (nom + ".mp4")
    if not mp4.exists():
        print("pas encore de vidéo :", nom)
        return
    construire_paysage(nom, {
        "badge": "MATHS · 6e", "duree": f"EN {minutes(mp4)} MIN",
        "titre": ["COMMENT OBTENIR", "UNE LUMIÈRE BLANCHE ?"],
        "accroche": accroche("Six couleurs qui tournent :", "et si une couleur manque ?", False, "verte", (0, 0)),
        "dossier": rel,
    })


if __name__ == "__main__":
    main()
