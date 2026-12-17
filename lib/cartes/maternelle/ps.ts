// Les cartes mentales dessinées de PETITE SECTION : 6 notions, 27 bulles, les
// nombres jusqu'à trois (la comptine va plus loin). Phrases très courtes.
// ⛔ Compter les objets de chaque dessin avant de changer une phrase.
import {
  arbre, b, bac, BLEU, cadre, collier, disque, doigts, e, etape, fleche, JAUNE, libre, ligne, maison, ORANGE, p, poly, rang, ROUGE, svg, texte, VERT, VIOLET, type BulleMaternelle,
} from "./outils";

const points = (n: number, y: number, c: string) => Array.from({ length: n }, (_, i) => disque(40 + i * 58, y, 23, c));

/** Engel, le chat blanc aux yeux bleus des films. */
const engel = (x: number, y: number) => [p("chat", x, y, 96, "#ffffff"), disque(x - 8, y - 9.6, 5, "#60a5fa"), disque(x + 8, y - 9.6, 5, "#60a5fa")];

export const PS: Record<string, BulleMaternelle[]> = {
  "ps/quantite": [
    b("Je vois deux", "Deux pommes. Je le vois tout de suite.", [libre(300, 330, rang("pomme", 2, 78, 165, 144, 150))]),
    b("Donne-m'en deux", "Le lapin veut deux carottes. Je lui en donne deux.", [libre(300, 335, p("lapin", 150, 92, 178), rang("carotte", 2, 98, 260, 104, 140))]),
    b("Et encore un", "Un. Et encore un : deux. Et encore un : trois.", [libre(300, 335, ...[1, 2, 3].flatMap((n, i) => rang("cube", n, 56, 58 + i * 108, 94, 112, { c: [ROUGE, JAUNE, BLEU][i] })))]),
    b("Un de plus", "Deux canards, et encore un : trois canards.", [
      libre(300, 335, cadre(4, 4, 292, 146, "#f0f9ff", "#7dd3fc"), rang("canard", 2, 83, 78, 134, 120), fleche(150, 210, 150, 164), p("canard", 150, 272, 120)),
    ]),
    b("Comme mes doigts", "Trois doigts, trois fraises : c'est pareil.", [doigts(3)], [libre(300, 130, rang("fraise", 3, 55, 65, 95, 124))]),
    b("Les points et le chiffre", "Un, deux, trois : des points, et le nombre écrit.", [
      libre(280, 320, ...[1, 2, 3].flatMap((n, i) => [cadre(4, 4 + i * 107, 272, 98, "#f8fafc", "#cbd5e1"), ...points(n, 53 + i * 107, [ROUGE, BLEU, VERT][i]), texte(n, 232, 82 + i * 107, 84, [ROUGE, BLEU, VERT][i])])),
    ]),
    b("La comptine jusqu'à six", "Un, deux, trois, quatre, cinq, six : on compte les marches en montant.", [
      libre(640, 250, ...[0, 1, 2, 3, 4, 5].map((i) => svg(`<rect x="${20 + i * 100}" y="${212 - i * 25}" width="100" height="${34 + i * 25}" fill="${[ROUGE, ORANGE, JAUNE, VERT, BLEU, VIOLET][i]}" stroke="#1f2937" stroke-width="3"/>`)), p("grenouille", 570, 42, 88), p("poussin", 70, 168, 84), p("canard", 270, 119, 84)),
    ]),
  ],

  "ps/comparer": [
    b("Où y en a-t-il plus ?", "En haut, il y en a beaucoup. En bas, pas beaucoup.", [
      libre(300, 335, cadre(4, 4, 292, 208, "#fefce8", JAUNE), rang("fraise", 8, 54, 58, 64, 84, { cols: 4, pasY: 96 }), cadre(4, 224, 292, 106), rang("fraise", 2, 106, 278, 88, 84)),
    ]),
    b("Un pour chacun", "Un poisson pour chaque chat. Tout le monde en a un.", [libre(300, 335, rang("chat", 3, 54, 74, 96, 98), ...[0, 1, 2].map((i) => ligne(54 + i * 96, 136, 54 + i * 96, 186, "#94a3b8", 4)), rang("poisson", 3, 54, 240, 96, 92))]),
    b("Trois, petits ou grands", "Trois grandes vaches. Trois petites souris. C'est pareil : trois.", [
      libre(640, 250, rang("vache", 3, 80, 110, 160, 164), rang("souris", 3, 80, 218, 160, 62), texte(3, 560, 168, 150, BLEU)),
    ]),
  ],

  "ps/probleme": [
    b("La valise", "Deux poupées dans la valise. J'en ajoute une : il y en a trois.", [
      libre(300, 335, p("poupee", 150, 46, 98), fleche(150, 100, 150, 138), bac(34, 172, 232, 138, true), p("poupee", 98, 240, 122), p("poupee", 202, 240, 122)),
    ]),
    b("La boîte", "Trois cubes dans la boîte. J'en sors un : il en reste deux.", [
      libre(300, 335, p("cube", 222, 48, 92, ROUGE), fleche(222, 168, 222, 108), bac(34, 190, 232, 138), p("cube", 96, 262, 104, BLEU), p("cube", 196, 262, 104, JAUNE)),
    ]),
    b("Deux et un, trois", "Deux et un, ça fait trois.", [libre(640, 230, p("ballon", 130, 115, 210, ROUGE), p("ballon", 260, 115, 210, ROUGE), p("ballon", 470, 115, 210, BLEU))]),
  ],

  "ps/formes": [
    b("La même forme", "Un disque rouge, un disque bleu : la même forme.", [libre(300, 330, disque(150, 92, 76, ROUGE), disque(150, 258, 64, BLEU))]),
    b("Chaque forme dans sa boîte", "Les disques dans une boîte, les carrés dans l'autre.", [
      libre(300, 335, bac(30, 30, 240, 124), disque(96, 92, 46, JAUNE), disque(206, 92, 40, VERT), bac(30, 202, 240, 124), poly("54,222 138,222 138,306 54,306", ROUGE), poly("170,230 244,230 244,304 170,304", BLEU)),
    ]),
    b("La bonne place", "Le disque va dans le trou rond.", [
      libre(300, 340, disque(84, 62, 52, ORANGE), fleche(96, 126, 92, 180), cadre(8, 190, 284, 144, "#fef3c7", "#d97706"), disque(84, 262, 54, ORANGE, true), poly("174,210 270,210 270,306 174,306", BLEU, true)),
    ]),
    b("Le petit puzzle", "Un carré, un triangle, une porte : c'est une maison !", [libre(300, 335, poly("30,140 150,14 270,140", ROUGE), poly("58,140 242,140 242,324 58,324", JAUNE), poly("118,214 182,214 182,324 118,324", BLEU))]),
    b("Le plus long", "Le serpent vert est le plus long.", [{ kind: "gs_grandeurs", objet: "serpent", panneaux: [{ bandes: [{ couleur: VERT, longueur: 4.5 }, { couleur: ROUGE, longueur: 2 }] }] }]),
    b("Aussi long", "Le crayon jaune est aussi long que le crayon bleu.", [{ kind: "gs_grandeurs", objet: "crayon", panneaux: [{ bandes: [{ couleur: JAUNE, longueur: 4 }, { couleur: BLEU, longueur: 4 }] }] }]),
    b("L'escalier de trois", "Petit, moyen, grand : un escalier de trois marches.", [
      libre(640, 220, ...[0, 1, 2].map((i) => svg(`<rect x="${110 + i * 140}" y="${150 - i * 66}" width="140" height="${64 + i * 66}" rx="6" fill="${[ROUGE, JAUNE, BLEU][i]}" stroke="#1f2937" stroke-width="4"/>`))),
    ]),
  ],

  "ps/motifs": [
    b("Le même collier", "Rouge, jaune, bleu : je fais le même collier.", [collier(ROUGE, JAUNE, BLEU)], [collier(ROUGE, JAUNE, BLEU)]),
    b("La perle cachée", "Rouge, bleu, rouge… Sous le gobelet, la perle est bleue.", [collier(ROUGE, BLEU, ROUGE, "?")]),
    b("Je m'en souviens", "Je regarde bien. On cache. Je refais le même collier.", [collier(VERT, JAUNE, VERT), collier("?", "?", "?"), collier(VERT, JAUNE, VERT)]),
  ],

  "ps/reperes": [
    b("Où est Engel ?", "Engel est sur la boîte. Et maintenant, il est à côté.", [
      libre(300, 335, engel(150, 46), bac(100, 92, 100, 66), ligne(10, 160, 290, 160, "#94a3b8"), bac(60, 256, 100, 66), engel(226, 277), ligne(10, 325, 290, 325, "#94a3b8")),
    ]),
    b("Le chemin", "Le lapin passe devant la maison, puis devant l'arbre. Voilà la carotte !", [
      libre(300, 335, svg('<path d="M50 72 C150 72 250 60 240 135 C230 200 60 150 60 225 C60 290 160 290 250 290" fill="none" stroke="#fcd34d" stroke-width="26" stroke-linecap="round"/>'), p("lapin", 48, 62, 92), maison(180, 46, 92), arbre(132, 216, 104), p("carotte", 252, 282, 92)),
    ]),
    b("Le jour, la nuit", "Le jour, il fait clair. La nuit, il fait noir.", [
      libre(300, 160, svg('<rect x="2" y="2" width="296" height="156" rx="16" fill="#bae6fd"/><rect x="2" y="120" width="296" height="38" fill="#86efac"/><circle cx="238" cy="52" r="30" fill="#facc15" stroke="#f59e0b" stroke-width="4"/>'), maison(120, 88, 96)),
    ], [
      libre(300, 160, svg('<rect x="2" y="2" width="296" height="156" rx="16" fill="#1e3a8a"/><rect x="2" y="120" width="296" height="38" fill="#166534"/><path d="M246 22 A34 34 0 1 0 266 76 A28 28 0 1 1 246 22 Z" fill="#fef9c3"/><g fill="#fef9c3"><circle cx="40" cy="34" r="4"/><circle cx="84" cy="22" r="3"/><circle cx="180" cy="28" r="4"/><circle cx="200" cy="70" r="3"/><circle cx="46" cy="78" r="3"/></g>'), maison(120, 88, 96)),
    ]),
    b("Avant, après", "Avant, la pomme est entière. Après, elle est mangée.", [etape("pomme", 0)], [etape("pomme", 2)]),
  ],
};
