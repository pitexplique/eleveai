/* Série TI MARGO, FIN DU CP (longueurs, repérage, figures et solides, données, algorithmique : 28 micros, 30/11/2026) : les PAYSAGES.
   Voix validées par Frédéric le 30/11 (« Go, lance ») : manim/SCRIPTS-ti-margo-cp-fin.md, manim/voix/margo-fin-cp-<ép>-paysage.json.
   Films : films/margo-fin-cp-paysage-<épisode>.js. Relit les mêmes fichiers que les problèmes CE1 (lecture seule).
   Un dessin propre à un épisode (règle, quadrillage, solide, diagramme…) vit dans le film de cet épisode, sous un nom suffixé.
   ⛔ Ne plus modifier ce fichier ni le .json : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
