/* Série TI MARGO, MOYENNE SECTION (16/12/2026) : les PAYSAGES, rien à lire. Script : manim/SCRIPTS-maternelle-pilote.md
   (« Go pour les voix » de Frédéric le 16/12), voix manim/voix/margo-ms-<ép>-paysage.json (Julie, débit -18 ; les instants aussi).
   Relit les dessins des séries CP → GS (lecture seule), Engel (engel.js) et films/margo-dessins-maternelle.js.
   Films : films/margo-ms-paysage-<épisode>.js. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-gs.js", "engel.js", "films/margo-dessins-maternelle.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
