/* Série TI MARGO, CALCUL du CE1 (addition_soustraction + calcul_mental, 29/11/2026) : les PAYSAGES.
   Voix validées : manim/SCRIPTS-ti-margo-ce1-calcul.md, manim/voix/margo-cal-ce1-<ép>-paysage.json. Films : films/margo-cal-ce1-paysage-<épisode>.js.
   Relit cp-entier-paysage.js, les dessins des CP (cp-entier2/3), les dessins d'Idriss (lecture seule : formuleE, enfantE, chatE…),
   le socle films/margo-dessins.js, les dessins des problèmes CP films/margo-dessins-cp.js (lecture seule)
   les dessins des problèmes CE1 films/margo-dessins-ce1.js, le calcul CP films/margo-dessins-cp-calcul.js (lecture seule)
   puis les dessins de la série films/margo-dessins-ce1-calcul.js.
   ⛔ Ne plus modifier ce fichier ni le .json : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
