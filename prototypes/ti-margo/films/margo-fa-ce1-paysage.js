/* Série TI MARGO, FIGURES PLANES + ANGLES du CE1 (7 micros ce1_figure_*, 3 ce1_angle_*, lot 6 de la fin du CE1, 06/12/2026) : les PAYSAGES.
   Voix : manim/SCRIPTS-ti-margo-ce1-figures-angles.md (« on continue » du 06/12, choix de la mère en tête), manim/voix/margo-fa-ce1-<ép>-paysage.json. Films : films/margo-fa-ce1-paysage-<épisode>.js.
   Relit les mêmes fichiers que le lot 5 (tous en lecture seule, dont margo-dessins-ce1-espace.js : quadrillageRD, segmentRD, regleRD…),
   PLUS margo-dessins-ce1-figures.js : figureFA, cercleFA, codeFA, angleFA, equerreFA, compasFA, coteFA, marqueFA.
   Un dessin propre à un épisode vit dans le film de cet épisode.
   ⛔ Ne plus modifier ce fichier ni le .json : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js", "films/margo-dessins-ce1-fractions.js", "films/margo-dessins-ce1-mesures.js", "films/margo-dessins-ce1-temps.js", "films/margo-dessins-ce1-espace.js", "films/margo-dessins-ce1-figures.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
