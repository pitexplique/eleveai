/* Série TI MARGO, LONGUEURS + MASSES du CE1 (9 micros ce1_longueur_*, ce1_masse_soupeser, ce1_masse_comparer, lot 3 de la fin du CE1, 02/12/2026) : les PAYSAGES.
   Voix validées (« go » du 02/12) : manim/SCRIPTS-ti-margo-ce1-longueurs-masses.md, manim/voix/margo-lm-ce1-<ép>-paysage.json. Films : films/margo-lm-ce1-paysage-<épisode>.js.
   Relit les mêmes fichiers que les problèmes CE1 (tous en lecture seule). Mesures : regleME (règle graduée), etiquetteME, et balanceCal (margo-dessins-cp-calcul.js)
   (margo-dessins-ce1-mesures.js). Un dessin propre à un épisode vit dans le film de cet épisode.
   ⛔ Ne plus modifier ce fichier ni le .json : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js", "films/margo-dessins-ce1-fractions.js", "films/margo-dessins-ce1-mesures.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
