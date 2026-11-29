/* Série TI MARGO, PROBLÈMES du CE2 (notion probleme, 10 micros, 29/11/2026) : les PAYSAGES.
   Voix validées : manim/SCRIPTS-ti-margo-problemes-ce1-ce2.md, manim/voix/margo-prob-ce2-<ép>-paysage.json. Films : films/margo-prob-ce2-paysage-<épisode>.js.
   Relit les mêmes fichiers que la multiplication CE1 (cp-entier-paysage.js, dessins des CP, d'Idriss, socle margo-dessins.js,
   problèmes CP et CE1, calcul CP et CE1), tous en lecture seule. Un dessin propre à un épisode vit dans le film de cet épisode.
   ⛔ Ne plus modifier ce fichier ni le .json : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
