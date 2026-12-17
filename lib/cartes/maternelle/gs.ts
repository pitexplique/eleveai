// Les cartes mentales dessinées de GRANDE SECTION : 12 notions, 59 bulles.
// Une bulle par micro du coach, dans son ordre ; le titre doit être le sien.
// ⛔ Compter les objets de chaque dessin avant de changer une phrase.
import {
  activite, assiette, b, BLEU, boiteFermee, cadre, cases, coche, collier, de, disque, doigts, e, etape, file, fleche, jour, JAUNE, libre, ligne, oeufVide, ORANGE, p, piste,
  poly, rang, rangee, ROSE, ROUGE, saison, svg, texte, VERT, VIOLET, vrac, type BulleMaternelle,
} from "./outils";

/** Des objets numérotés un par un, en rangées centrées. */
const comptes = (d: Parameters<typeof p>[0], lignes: number[], pas: number, t: number) => {
  const max = Math.max(...lignes);
  let n = 0;
  return lignes.flatMap((k, r) =>
    Array.from({ length: k }, (_, i) => {
      const x = ((max - k) / 2 + i + 0.5) * pas;
      const y = r * (t + 34);
      n += 1;
      return [p(d, x, y + t / 2 + 4, t), texte(n, x, y + t + 28, 26)];
    }).flat(),
  );
};

export const GS: Record<string, BulleMaternelle[]> = {
  "gs/quantite": [
    b("Voir d'un coup d'œil", "Trois points. Cinq points. Je les vois sans compter.", [de(3, ROUGE)], [de(5, BLEU)]),
    b("Compter une collection", "Je touche chaque poussin une seule fois. Il y en a sept.", [libre(300, 345, comptes("poussin", [3, 3, 1], 100, 82))]),
    b("Compter sans oublier", "Je coche chaque fleur comptée. Je n'en oublie aucune.", [
      libre(300, 335, rang("fleur", 6, 80, 55, 130, 112, { cols: 2, pasY: 112 }), ...[0, 1, 2, 3].map((i) => coche(120 + (i % 2) * 130, 84 + Math.floor(i / 2) * 112, 48))),
    ]),
    b("Prendre juste ce qu'il faut", "Cinq lapins : je prends cinq carottes, d'un seul coup.", [
      libre(300, 345, ...[[52, 48], [150, 48], [248, 48], [100, 222], [200, 222]].flatMap(([x, y]) => [p("lapin", x, y, 92), p("carotte", x, y + 84, 78)])),
    ]),
    b("Les nombres avec les doigts", "Sept, c'est une main entière et encore deux doigts.", [doigts(7)]),
    b("Quantité, mot, chiffre", "Quatre points, le mot « quatre », le chiffre 4 : c'est le même nombre.", [de(4, VIOLET), libre(120, 120, texte(4, 60, 100, 120, VIOLET))], [libre(240, 90, cadre(10, 12, 220, 66), texte("quatre", 120, 60, 46))]),
    b("Les chiffres de 1 à 10", "Je reconnais les nombres écrits, de un à dix.", [libre(480, 215, cases(1, 5, 30, 8, 84), cases(6, 10, 30, 116, 84))]),
  ],

  "gs/comparer": [
    b("Même nombre, objets différents", "Quatre grandes vaches, quatre petites coccinelles : le même nombre.", [
      libre(300, 335, rang("vache", 4, 85, 55, 130, 112, { cols: 2, pasY: 105 }), ligne(10, 226, 290, 226, "#cbd5e1"), rang("coccinelle", 4, 45, 280, 70, 56)),
    ]),
    b("Où y en a-t-il plus ?", "Il y a plus de fraises dans le cadre jaune. Je le vois sans compter.", [
      libre(300, 335, cadre(4, 4, 292, 208, "#fefce8", JAUNE), rang("fraise", 10, 42, 60, 54, 70, { cols: 5, pasY: 92 }), cadre(4, 224, 292, 106), rang("fraise", 2, 115, 277, 70, 78)),
    ]),
    b("Autant que", "Un os pour chaque chien : il y a autant d'os que de chiens.", [
      libre(620, 230, rang("chien", 5, 70, 60, 120, 108), ...[0, 1, 2, 3, 4].map((i) => ligne(70 + i * 120, 122, 70 + i * 120, 152, "#94a3b8", 4)), rang("os", 5, 70, 188, 120, 80)),
    ]),
    b("Comparer en comptant", "Sept, c'est plus que cinq. Je compte, puis je compare.", [
      libre(680, 200, rang("bille", 7, 50, 50, 82, 96, { c: BLEU }), texte(7, 630, 76, 74, BLEU), rang("bille", 5, 50, 150, 82, 96, { c: ROUGE }), texte(5, 630, 176, 74, ROUGE)),
    ]),
    b("Ranger des quantités", "Deux, quatre, six : du plus petit nombre au plus grand.", [
      libre(620, 250, ...[2, 4, 6].flatMap((n, i) => [cadre(10 + i * 205, 6, 190, 238, "#f8fafc", "#cbd5e1"), ...rang("pomme", n, 60 + i * 205, 53 + (6 - n) * 18, 90, 70, { cols: 2, pasY: 72 }), ])),
    ]),
  ],

  "gs/comptine": [
    b("Le nombre d'après", "Cinq, six, sept… et après ? Huit !", [libre(300, 330, cases(5, 7, 6, 10, 96), fleche(150, 124, 150, 186, ORANGE), cases(8, 8, 85, 196, 130, [8]))]),
    b("Compte à rebours", "Cinq, quatre, trois, deux, un, zéro… partez !", [
      libre(300, 300,
        svg('<g stroke="#1f2937" stroke-width="3" stroke-linejoin="round"><path d="M195 190 L170 225 L195 218 Z M265 190 L290 225 L265 218 Z" fill="#ef4444"/><path d="M230 12 C262 50 268 100 265 218 L195 218 C192 100 198 50 230 12 Z" fill="#f8fafc"/><path d="M230 12 C246 30 254 50 259 74 L201 74 C206 50 214 30 230 12 Z" fill="#ef4444"/><circle cx="230" cy="118" r="20" fill="#7dd3fc"/><path d="M208 220 L230 264 L252 220 Z" fill="#facc15"/></g>'),
        ...[5, 4, 3, 2, 1, 0].map((n, i) => texte(n, 28 + i * 22, 55 + i * 46, 56, i === 5 ? ROUGE : "#1f2937"))),
    ]),
    b("De deux en deux", "Deux, quatre, six, huit : la grenouille saute de deux en deux.", [
      libre(300, 330, p("grenouille", 114, 48, 90), p("grenouille", 258, 48, 90), cases(1, 4, 6, 88, 72, [2, 4]), p("grenouille", 114, 214, 90), p("grenouille", 258, 214, 90), cases(5, 8, 6, 254, 72, [6, 8])),
    ]),
    b("Un de plus, un de moins", "Cinq. Un de plus : six. Un de moins : quatre.", [
      libre(320, 335, ...[4, 5, 6].flatMap((n, i) => [...rang("cube", n, 26, 55 + i * 112, 43, 56, { c: i === 1 ? BLEU : JAUNE }), texte(n, 292, 78 + i * 112, 66, i === 1 ? BLEU : "#1f2937")])),
    ]),
  ],

  "gs/composition": [
    b("Trois et deux, ça fait…", "Trois et deux, ça fait cinq.", [libre(300, 330, rang("ballon", 3, 55, 85, 95, 150, { c: ROUGE }), rang("ballon", 2, 102, 245, 95, 150, { c: BLEU }))]),
    b("Décomposer un nombre", "Six, c'est cinq et un, quatre et deux, trois et trois.", [
      libre(330, 335, ...[5, 4, 3].flatMap((n, i) => [...rang("jeton", n, 32, 55 + i * 112, 50, 72, { c: ORANGE }), ...rang("jeton", 6 - n, 48 + n * 50, 55 + i * 112, 50, 72, { c: BLEU })])),
    ]),
    b("Le repère cinq", "Huit, c'est cinq et encore trois.", [doigts(8)]),
    b("Les doubles", "Trois et trois, ça fait six. C'est un double.", [de(3, VERT), de(3, VERT)]),
    b("Surcompter", "Cinq dans la boîte : je pars de cinq, puis six, sept, huit.", [
      libre(640, 210, boiteFermee(30, 30, 200, 160, 5), ...[6, 7, 8].flatMap((n, i) => [p("bille", 320 + i * 115, 80, 130, VERT), texte(n, 320 + i * 115, 185, 52)])),
    ]),
  ],

  "gs/rang": [
    b("Premier, dernier", "Devant la porte, le chat est le premier. La souris est la dernière.", [file(["chat", "chien", "lapin", "souris"])]),
    b("Trouver le rang", "Je compte depuis la porte : le canard est le troisième.", [file(["chien", "poule", "canard", "vache"], 2)]),
    b("Partir de l'autre bout", "Le lapin est le deuxième. La porte change de côté : il devient le quatrième.", [file(["chat", "lapin", "chien", "poule", "souris"], 1)], [file(["chat", "lapin", "chien", "poule", "souris"], 1, "droite")]),
    b("La bande numérique", "Sept est entre six et huit.", [libre(640, 190, cases(5, 9, 20, 40, 120, [7]))]),
    b("Avancer, reculer", "Le pion est sur trois. Il avance de deux cases : il arrive sur cinq.", [piste(1, 6, 3, 2, 5)]),
  ],

  "gs/probleme": [
    b("Combien en tout ?", "Trois poules et quatre canards : sept animaux en tout.", [libre(300, 335, rang("poule", 3, 52, 55, 98, 102), rang("canard", 4, 100, 165, 100, 102, { cols: 2, pasY: 112 }))]),
    b("On en rajoute", "Il y a quatre œufs. J'en ajoute deux : il y en a six.", [
      libre(300, 345, cadre(4, 4, 292, 202, "#fffbeb", "#fbbf24"), rang("oeuf", 4, 100, 58, 100, 104, { cols: 2, pasY: 94 }), fleche(150, 290, 150, 222), rang("oeuf", 2, 80, 290, 140, 108, { c: ORANGE })),
    ]),
    b("Il en part", "Six papillons. Deux s'envolent : il en reste quatre.", [
      libre(640, 285, cadre(6, 6, 310, 273, "#f0fdf4", "#86efac"), rang("papillon", 4, 88, 76, 146, 136, { cols: 2, pasY: 134 }), fleche(335, 142, 395, 142), rang("papillon", 2, 520, 76, 0, 136, { o: 0.4, cols: 1, pasY: 134 })),
    ]),
    b("Combien en manque-t-il ?", "Il y a six places et quatre œufs. Il en manque deux.", [
      libre(640, 170, cadre(10, 10, 620, 150, "#fef3c7", "#d97706"), rang("oeuf", 4, 70, 84, 100, 120, { c: "#ffffff" }), oeufVide(470, 84, 120), oeufVide(570, 84, 120)),
    ]),
    b("De plus, de moins", "Cinq billes bleues, trois billes rouges : deux bleues de plus.", [
      libre(560, 220, cadre(318, 4, 224, 104, "#dbeafe", BLEU), rang("bille", 5, 60, 56, 105, 120, { c: BLEU }), rang("bille", 3, 60, 162, 105, 120, { c: ROUGE })),
    ]),
  ],

  "gs/partage": [
    b("Autant dans chaque assiette", "Trois assiettes, deux gâteaux dans chacune : six gâteaux.", [
      libre(300, 335, ...[[74, 84], [226, 84], [150, 246]].flatMap(([x, y]) => [assiette(x, y, 148), p("gateau", x - 27, y, 62), p("gateau", x + 27, y, 62)])),
    ]),
    b("Partager pareil", "Six fraises pour deux enfants : trois pour chacun.", [
      libre(300, 335, ...[76, 224].flatMap((x, i) => [cadre(x - 71, 4, 142, 327, i ? "#f0fdf4" : "#fff7ed", i ? "#86efac" : "#fdba74"), p("enfant", x, 80, 140, i ? VERT : ORANGE), p("fraise", x - 34, 200, 74), p("fraise", x + 34, 200, 74), p("fraise", x, 278, 74)])),
    ]),
    b("D'où est parti le pion ?", "Le pion a avancé de trois. Il est sur huit : il est parti de cinq.", [piste(4, 9, 8, 3, 5)]),
  ],

  "gs/formes": [
    b("La même forme", "Elle a tourné, elle a changé de couleur : c'est toujours la même forme.", [
      vrac(2, [e("triangle", JAUNE, { taille: 1 }), e("triangle", BLEU, { rotation: 45, taille: 1 }), e("triangle", ROSE, { rotation: 180, taille: 1 }), e("triangle", VERT, { rotation: -70, taille: 1 })]),
    ]),
    b("C'est un triangle ou pas ?", "Un triangle a trois côtés bien droits, et il est fermé.", [
      libre(300, 335,
        cadre(6, 4, 288, 158, "#f0fdf4", "#16a34a"), poly("24,140 66,28 108,140", VERT), poly("120,132 226,146 140,24", VERT), coche(256, 52, 58),
        cadre(6, 174, 288, 158, "#fef2f2", "#dc2626"), poly("24,206 106,206 106,296 24,296", "#fca5a5"),
        svg('<path d="M124 306 L170 200 L216 306 M124 306 L184 306" fill="none" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/><path d="M236 202 L276 242 M276 202 L236 242" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/>')),
    ]),
    b("Ranger par formes", "Les carrés ensemble, les triangles ensemble, les disques ensemble.", [
      vrac(2, [e("carre", ROUGE, { taille: 0.9 }), e("carre", BLEU, { taille: 0.6 }), e("carre", VERT, { taille: 0.7, rotation: 20 }), e("carre", JAUNE, { taille: 0.85 })], BLEU),
      vrac(2, [e("triangle", JAUNE, { taille: 0.9 }), e("triangle", ROUGE, { taille: 0.7, rotation: 30 }), e("triangle", BLEU, { taille: 0.8 }), e("triangle", VERT, { taille: 0.9, rotation: 180 })], VERT),
      vrac(2, [e("disque", VERT, { taille: 0.65 }), e("disque", JAUNE, { taille: 0.95 }), e("disque", ROUGE, { taille: 0.85 }), e("disque", BLEU, { taille: 0.55 })], ORANGE),
    ]),
    b("Nommer les formes", "Je dis leur nom : carré, rectangle, triangle, disque.", [
      libre(680, 190, poly("30,20 140,20 140,130 30,130", ROUGE), texte("carré", 85, 172, 32), poly("185,40 345,40 345,120 185,120", BLEU), texte("rectangle", 265, 172, 32), poly("385,130 450,14 515,130", JAUNE), texte("triangle", 450, 172, 32), disque(605, 75, 56, VERT), texte("disque", 605, 172, 32)),
    ]),
    b("Puzzles et pavages", "Avec deux triangles pareils, je fais un carré.", [
      libre(640, 200, poly("40,20 40,180 200,180", ORANGE), poly("80,20 240,20 240,180", BLEU), fleche(290, 100, 370, 100), poly("430,20 430,180 590,180", ORANGE), poly("430,20 590,20 590,180", BLEU)),
    ]),
  ],

  "gs/grandeurs": [
    b("Le plus long", "Même départ : le crayon bleu va plus loin. Il est le plus long.", [
      { kind: "gs_grandeurs", objet: "crayon", panneaux: [{ bandes: [{ couleur: ROUGE, longueur: 2.6 }, { couleur: BLEU, longueur: 4.6 }, { couleur: VERT, longueur: 3.4 }] }] },
    ]),
    b("L'escalier", "Du plus court au plus long : cela fait un escalier.", [
      { kind: "gs_grandeurs", objet: "ruban", panneaux: [{ bandes: [ROUGE, ORANGE, JAUNE, VERT, BLEU].map((couleur, i) => ({ couleur, longueur: i + 2 })) }] },
    ]),
    b("La bande témoin", "La bande de papier a la longueur du banc rouge. Le banc bleu est plus long.", [
      { kind: "gs_grandeurs", objet: "banc", panneaux: [{ nom: "en classe", bandes: [{ couleur: ROUGE, longueur: 7 }, { couleur: "#ffffff", longueur: 7, temoin: true }] }, { nom: "dans la cour", bandes: [{ couleur: BLEU, longueur: 10 }, { couleur: "#ffffff", longueur: 7, temoin: true }] }] },
    ]),
    b("La balance", "La pastèque est plus lourde : son plateau descend.", [{ kind: "gs_grandeurs", balances: [{ gauche: [{ objet: "pasteque", taille: 1.7 }], droite: [{ objet: "fraise" }], penche: "gauche" }] }]),
    b("Du plus léger au plus lourd", "La plume, la pomme, la citrouille : du plus léger au plus lourd.", [{ kind: "gs_grandeurs", poids: [{ objet: "plume", taille: 0.9 }, { objet: "pomme" }, { objet: "citrouille", taille: 1.8 }] }]),
    b("Même masse", "La balance reste droite : les deux sacs ont la même masse.", [{ kind: "gs_grandeurs", balances: [{ gauche: [{ objet: "sac_coton", taille: 1.8 }], droite: [{ objet: "sac_sable", taille: 0.9 }], penche: "egal" }] }]),
  ],

  "gs/motifs": [
    b("Continuer le collier", "Rouge, bleu, rouge, bleu… Après, c'est rouge.", [collier(ROUGE, BLEU, ROUGE, BLEU, "…")]),
    b("La perle cachée", "Rouge, jaune, jaune, rouge, jaune… Sous le gobelet, elle est jaune.", [collier(ROUGE, JAUNE, JAUNE, ROUGE, JAUNE, "?")]),
    b("L'intrus", "Vert, orange, vert, orange… La perle violette casse la règle.", [collier(VERT, ORANGE, VERT, ORANGE, VIOLET, ORANGE, VERT, ORANGE)]),
    b("Un de plus à chaque fois", "Un, deux, trois, quatre : un cube de plus à chaque fois.", [
      libre(640, 110, ...[1, 2, 3, 4].flatMap((n, i) => rang("cube", n, [30, 114, 250, 438][i], 55, 52, 70, { c: [ROUGE, ORANGE, VERT, BLEU][i] }))),
    ]),
    b("La même règle", "Rouge, bleu, rouge, bleu. Carré, disque, carré, disque. La même règle !", [collier(ROUGE, BLEU, ROUGE, BLEU)], [rangee([e("carre", JAUNE), e("disque", VERT), e("carre", JAUNE), e("disque", VERT)])]),
    b("Le motif qu'on entend", "Clap, clap, boum ! Clap, clap, boum ! Et on recommence.", [rangee([e("mains"), e("mains"), e("tambour"), e("mains"), e("mains"), e("tambour")].map((x) => ({ ...x, taille: 0.95 })))]),
  ],

  "gs/reperes": [
    b("Où est le chat ?", "Le chat est sur la table. La souris est sous la table.", [
      libre(300, 335, p("chat", 150, 72, 138), svg('<g fill="#b45309" stroke="#1f2937" stroke-width="3"><rect x="44" y="154" width="20" height="162"/><rect x="236" y="154" width="20" height="162"/><rect x="20" y="136" width="260" height="22" rx="5"/></g>'), ligne(6, 318, 294, 318, "#94a3b8", 4), p("souris", 150, 268, 112)),
    ]),
    b("Gauche, droite", "Le ballon est dans sa main gauche. La fleur est dans sa main droite.", [{ kind: "gs_espace", variante: "dos", enfant: "fille", mainGauche: "ballon", mainDroite: "fleur" }]),
    b("Le chemin en flèches", "Deux cases à droite, deux cases vers le haut : le lapin arrive à la carotte.", [
      { kind: "gs_espace", variante: "quadrillage", colonnes: 4, lignes: 3, pion: { chose: "lapin", x: 0, y: 2 }, choses: [{ chose: "carotte", x: 2, y: 0 }], fleches: ["droite", "droite", "haut", "haut"] },
    ]),
  ],

  "gs/temps": [
    b("D'abord, ensuite, enfin", "D'abord la graine, ensuite la pousse, enfin la fleur.", [etape("fleur", 0), etape("fleur", 1)], [etape("fleur", 2)]),
    b("Hier, aujourd'hui, demain", "Hier, c'était mardi. Aujourd'hui, c'est mercredi. Demain, ce sera jeudi.", [
      libre(300, 335, jour("mardi", "#f97316", 60, 8, 180, 84, 34), cadre(14, 104, 272, 126, "#fef9c3", JAUNE), jour("mercredi", "#eab308", 30, 120, 240, 94, 42), jour("jeudi", "#22c55e", 60, 244, 180, 84, 34)),
    ]),
    b("La date du jour", "Le jour, le numéro, le mois : c'est la date. Jeudi 17 décembre.", [
      libre(680, 240, svg('<rect x="6" y="6" width="668" height="228" rx="20" fill="#166534" stroke="#92400e" stroke-width="12"/>'), jour("jeudi", "#22c55e", 34, 60, 210, 120, 46),
        svg('<g fill="#ffffff" stroke="#1f2937" stroke-width="3"><rect x="264" y="60" width="124" height="120" rx="12"/><rect x="408" y="60" width="238" height="120" rx="12"/></g>'), texte(17, 326, 146, 74), texte("décembre", 527, 134, 44)),
    ]),
    b("Les mois et les saisons", "L'hiver, le printemps, l'été, l'automne : quatre saisons, puis on recommence.", [saison("hiver"), saison("printemps")], [saison("ete"), saison("automne")]),
    b("Plus long, plus court", "Souffler les bougies, c'est court. Dormir toute la nuit, c'est long.", [activite("bougies"), activite("nuit")]),
  ],
};
