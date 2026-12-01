/* Série TI MARGO, FRACTIONS du CE1 (notion fraction, 13 micros ce1_fraction_*, lot 2 de la fin du CE1, 01/12/2026) : les PAYSAGES.
   Voix validées (« go » du 01/12) : manim/SCRIPTS-ti-margo-ce1-fractions.md, manim/voix/margo-fra-ce1-<ép>-paysage.json. Films : films/margo-fra-ce1-paysage-<épisode>.js.
   Relit les mêmes fichiers que les problèmes CE1 (tous en lecture seule). Fractions : fractionE (EMPILÉE), disquePartsE, bandePartsE, grillePartsE
   (margo-dessins-ce1-fractions.js). Un dessin propre à un épisode vit dans le film de cet épisode.
   ⛔ Ne plus modifier ce fichier ni le .json : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js", "films/margo-dessins-ce1-fractions.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
