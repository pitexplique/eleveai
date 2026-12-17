// Les cartes mentales dessinées de MOYENNE SECTION : 9 notions, 41 bulles,
// les nombres jusqu'à six. Une bulle par micro du coach, dans son ordre.
// ⛔ Compter les objets de chaque dessin avant de changer une phrase.
import {
  activite, assiette, b, bac, BLEU, cadre, cases, collier, de, disque, doigts, e, etape, file, fleche, grandChapeau, jour, JAUNE, kiwi, libre, ligne, oeufVide, ORANGE, p, piste,
  poly, rang, rangee, ROUGE, saison, svg, texte, verre, VERT, VIOLET, voiture, vrac, type BulleMaternelle,
} from "./outils";

export const MS: Record<string, BulleMaternelle[]> = {
  "ms/quantite": [
    b("D'un coup d'œil", "Deux points. Quatre points. Je les vois sans compter.", [de(2, ROUGE)], [de(4, BLEU)]),
    b("Combien de canards ?", "Un, deux, trois, quatre, cinq, six : six canards.", [
      libre(300, 335, ...[1, 2, 3, 4, 5, 6].flatMap((n, i) => { const x = 85 + (i % 2) * 130, y = 45 + Math.floor(i / 2) * 110; return [p("canard", x, y, 90), texte(n, x, y + 62, 26)]; })),
    ]),
    b("Sans en oublier", "Un œuf dans chaque trou. Il reste un trou à remplir.", [
      libre(300, 335, cadre(22, 4, 256, 327, "#fef3c7", "#d97706"), rang("oeuf", 5, 92, 60, 116, 112, { cols: 2, pasY: 106, c: "#ffffff" }), oeufVide(208, 272, 112)),
    ]),
    b("Juste ce qu'il faut", "Quatre chiens : je prends quatre os, pas plus.", [
      libre(300, 335, ...[[82, 52], [218, 52], [82, 220], [218, 220]].flatMap(([x, y]) => [p("chien", x, y, 104), p("os", x, y + 78, 74)])),
    ]),
    b("Sur une main, sur deux", "Six, c'est une main entière et encore un doigt.", [doigts(6)]),
    b("Les points, le mot, le chiffre", "Trois points, le mot « trois », le chiffre 3 : c'est le même nombre.", [de(3, VERT), libre(120, 120, texte(3, 60, 100, 120, VERT))], [libre(240, 90, cadre(10, 12, 220, 66), texte("trois", 120, 60, 46))]),
    b("Les chiffres de 1 à 6", "Je reconnais les nombres écrits : un, deux, trois, quatre, cinq, six.", [libre(640, 140, cases(1, 6, 20, 20, 100))]),
  ],

  "ms/comparer": [
    b("Plus, moins", "En haut, il y a plus de pommes. En bas, il y en a moins.", [
      libre(300, 335, cadre(4, 4, 292, 208, "#fefce8", JAUNE), rang("pomme", 6, 62, 58, 88, 88, { cols: 3, pasY: 96 }), cadre(4, 224, 292, 106), rang("pomme", 2, 106, 278, 88, 88)),
    ]),
    b("Un verre par assiette", "Un verre pour chaque assiette : il y en a autant.", [
      libre(300, 335, ...[[76, 82], [226, 82], [76, 250], [226, 250]].flatMap(([x, y]) => [assiette(x - 12, y, 112), verre(x + 46, y - 34, 66)])),
    ]),
    b("Quatre voitures, six vélos", "Six, c'est plus que quatre : il y a plus de vélos.", [
      libre(300, 335, ...[0, 1, 2, 3].map((i) => voiture(85 + (i % 2) * 130, 38 + Math.floor(i / 2) * 68, 92)), ligne(10, 152, 290, 152, "#cbd5e1"), rang("velo", 6, 52, 200, 98, 92, { cols: 3, pasY: 84 })),
    ]),
    b("Même nombre", "Cinq billes serrées, cinq billes écartées : le même nombre.", [
      libre(300, 335, cadre(4, 4, 292, 120, "#f8fafc", "#cbd5e1"), rang("bille", 5, 74, 64, 38, 58, { c: BLEU }), cadre(4, 140, 292, 190, "#f8fafc", "#cbd5e1"),
        ...[[50, 190], [150, 235], [250, 190], [60, 288], [240, 288]].map(([x, y]) => p("bille", x, y, 58, ROUGE))),
    ]),
  ],

  "ms/composition": [
    b("Et après ?", "Un, deux, trois, quatre… et après ? Cinq !", [libre(300, 330, cases(1, 4, 6, 20, 72), fleche(150, 112, 150, 182, ORANGE), cases(5, 5, 85, 194, 130, [5]))]),
    b("Un de plus", "Trois lapins, et encore un : quatre lapins.", [
      libre(300, 335, cadre(4, 4, 292, 130, "#f0fdf4", "#86efac"), rang("lapin", 3, 58, 70, 92, 100), fleche(150, 206, 150, 150), p("lapin", 150, 266, 118)),
    ]),
    b("Deux et trois, cinq", "Deux et trois, ça fait cinq.", [libre(300, 330, rang("ballon", 2, 102, 85, 95, 150, { c: BLEU }), rang("ballon", 3, 55, 245, 95, 150, { c: ROUGE }))]),
    b("Cinq, c'est…", "Cinq, c'est quatre et un. C'est aussi trois et deux.", [
      libre(300, 320, ...[4, 3].flatMap((n, i) => [cadre(4, 6 + i * 162, 292, 146, "#f8fafc", "#cbd5e1"), ...rang("jeton", n, 40, 80 + i * 162, 55, 78, { c: ORANGE }), ...rang("jeton", 5 - n, 40 + n * 55, 80 + i * 162, 55, 78, { c: BLEU })])),
    ]),
  ],

  "ms/rang": [
    b("Premier, dernier", "Devant la porte, le chien est le premier. Le canard est le dernier.", [file(["chien", "chat", "canard"])]),
    b("Le quatrième", "Je compte depuis la porte : la vache est la quatrième.", [file(["poule", "lapin", "chien", "vache"], 3)]),
    b("La bande des nombres", "Les nombres sont rangés. Quatre est entre trois et cinq.", [libre(640, 140, cases(1, 6, 20, 20, 100, [4]))]),
    b("J'avance de deux", "Je suis sur un. J'avance de deux cases : j'arrive sur trois.", [piste(1, 4, 1, 2, 3)]),
  ],

  "ms/probleme": [
    b("Combien en tout ?", "Trois poussins et deux poules : cinq animaux en tout.", [libre(300, 335, rang("poule", 2, 80, 85, 140, 142), rang("poussin", 3, 52, 255, 98, 100))]),
    b("Les kiwis de Lilou", "Lilou avait cinq kiwis. Elle en a mangé deux : il en reste trois.", [
      libre(300, 335, kiwi(60, 60, 98), kiwi(150, 60, 98), kiwi(240, 60, 98), ligne(10, 124, 290, 124, "#cbd5e1"), p("poupee", 66, 236, 156, VIOLET), kiwi(176, 250, 84, 0.35), kiwi(256, 250, 84, 0.35)),
    ]),
    b("Sous le chapeau", "Il y a cinq billes. J'en vois trois : deux sont sous le chapeau.", [
      libre(640, 230, p("bille", 435, 160, 100, BLEU), p("bille", 515, 160, 100, BLEU), grandChapeau(475, 208, 250, 180), rang("bille", 3, 70, 160, 110, 126, { c: BLEU })),
    ]),
    b("Deux dans chaque boîte", "Trois boîtes, deux ballons dans chacune : six ballons.", [
      libre(640, 210, ...[25, 235, 445].flatMap((x) => [bac(x, 40, 170, 150), p("ballon", x + 50, 116, 120, ROUGE), p("ballon", x + 120, 116, 120, BLEU)])),
    ]),
    b("Pareil pour chacun", "Quatre gâteaux pour deux enfants : deux pour chacun.", [
      libre(640, 220, ...[8, 328].flatMap((x, i) => [cadre(x, 6, 304, 208, i ? "#f0fdf4" : "#fff7ed", i ? "#86efac" : "#fdba74"), p("enfant", x + 72, 112, 170, i ? VERT : ORANGE), p("gateau", x + 178, 120, 92), p("gateau", x + 254, 120, 92)])),
    ]),
  ],

  "ms/formes": [
    b("La même, même tournée", "Le carré a tourné : c'est toujours un carré.", [libre(300, 330, poly("86,10 214,10 214,138 86,138", BLEU), poly("150,154 238,242 150,330 62,242", JAUNE))]),
    b("Triangles, carrés, disques", "Je range ensemble les formes pareilles : disques, carrés, triangles.", [
      libre(300, 340, ...[0, 1, 2].map((i) => cadre(4, 4 + i * 113, 292, 104, ["#eff6ff", "#fefce8", "#f0fdf4"][i], [BLEU, JAUNE, VERT][i])),
        disque(56, 56, 40, ROUGE), disque(150, 56, 28, BLEU), disque(242, 56, 36, VERT),
        poly("20,133 92,133 92,205 20,205", JAUNE), poly("126,145 174,145 174,193 126,193", ROUGE), poly("242,125 286,169 242,213 198,169", BLEU),
        poly("16,322 56,242 96,322", VERT), poly("122,318 150,256 178,318", ORANGE), poly("202,246 286,262 222,324", ROUGE)),
    ]),
    b("Tourne et pose", "Je tourne la pièce, puis je la pose dans le trou.", [
      libre(300, 340, poly("62,16 190,30 100,124", ORANGE), svg('<path d="M214 40 A56 56 0 0 1 206 124" fill="none" stroke="#0ea5e9" stroke-width="7" stroke-linecap="round"/><path d="M234 120 L206 124 L204 96" fill="none" stroke="#0ea5e9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'),
        cadre(30, 158, 240, 176, "#fef3c7", "#d97706"), poly("82,300 150,186 218,300", ORANGE, true)),
    ]),
    b("Le puzzle de cinq", "Avec cinq pièces, je fais une maison.", [
      libre(300, 340, poly("205,40 240,40 240,110 205,110", "#94a3b8"), poly("20,150 150,20 280,150", ROUGE), poly("46,150 254,150 254,334 46,334", JAUNE), poly("76,226 142,226 142,334 76,334", BLEU), disque(202, 226, 30, VERT)),
    ]),
  ],

  "ms/grandeurs": [
    b("Plus long, plus court", "Le serpent vert est plus long. Le serpent orange est plus court.", [{ kind: "gs_grandeurs", objet: "serpent", panneaux: [{ bandes: [{ couleur: VERT, longueur: 4.5 }, { couleur: ORANGE, longueur: 2.4 }] }] }]),
    b("Courts, moyens, longs", "Les courts ensemble, les moyens ensemble, les longs ensemble.", [
      { kind: "gs_grandeurs", objet: "crayon", panneaux: [{ nom: "courts", bandes: [{ couleur: ROUGE, longueur: 3 }, { couleur: BLEU, longueur: 3 }] }, { nom: "moyens", bandes: [{ couleur: VERT, longueur: 5 }, { couleur: ROUGE, longueur: 5 }] }, { nom: "longs", bandes: [{ couleur: BLEU, longueur: 8 }, { couleur: VERT, longueur: 8 }] }] },
    ]),
    b("L'escalier de six", "Du plus court au plus long : un escalier de six marches.", [{ kind: "gs_grandeurs", objet: "ruban", panneaux: [{ bandes: [ROUGE, ORANGE, JAUNE, VERT, BLEU, VIOLET].map((couleur, i) => ({ couleur, longueur: i + 1.6 })) }] }]),
    b("Le plus lourd", "La citrouille est plus lourde : elle descend.", [{ kind: "gs_grandeurs", balances: [{ gauche: [{ objet: "pomme" }], droite: [{ objet: "citrouille", taille: 1.7 }], penche: "droite" }] }]),
  ],

  "ms/motifs": [
    b("Continuer le collier", "Jaune, vert, jaune, vert… Après, c'est jaune.", [collier(JAUNE, VERT, JAUNE, VERT, "…")]),
    b("L'intrus", "Bleu, rouge, bleu, rouge… La perle verte n'est pas à sa place.", [collier(BLEU, ROUGE, BLEU, VERT, BLEU, ROUGE)]),
    b("La perle qui manque", "Rouge, bleu, rouge… Sous le gobelet, elle est bleue.", [collier(ROUGE, BLEU, ROUGE, "?", ROUGE, BLEU)]),
    b("Clap, clap, tambour", "Clap, clap, boum ! Et on recommence.", [rangee([e("mains"), e("mains"), e("tambour")].map((x) => ({ ...x, taille: 0.95 })))], [rangee([e("mains"), e("mains"), e("tambour")].map((x) => ({ ...x, taille: 0.95 })))]),
  ],

  "ms/reperes": [
    b("Entre, au milieu", "Le chat est au milieu, entre le chien et le lapin.", [libre(300, 150, p("chien", 48, 80, 104), p("chat", 150, 80, 104, ORANGE), p("lapin", 252, 80, 104), ligne(4, 136, 296, 136))]),
    b("Les moments du jour", "Je mange, je joue, puis je dors.", [activite("repas"), activite("recreation")], [activite("nuit")]),
    b("Au début, ensuite, à la fin", "Au début, c'est un œuf. Ensuite, il craque. À la fin, voici le poussin !", [etape("poussin", 0), etape("poussin", 1), etape("poussin", 2)]),
    b("Les sept jours", "Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche : sept jours, puis on recommence.", [
      libre(640, 210, ...["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"].flatMap((j, i) => jour(j, ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899"][i], i < 4 ? 8 + i * 158 : 87 + (i - 4) * 158, i < 4 ? 10 : 112, 150, 86, 26))),
    ]),
    b("L'hiver, l'été", "L'hiver, il fait froid. L'été, il fait chaud.", [saison("hiver"), saison("ete")]),
  ],
};
