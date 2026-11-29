/* ============================================================
   La PAYSAGE (1920 × 1080) des suites CM1 (29/11/2026). Relit films/ce2-suite-paysage.js (filmSuiteCE2P : Ti Margo à
   gauche, le grand tableau, la carte à droite ; accroche → 2 explications → Q1 → R1 → Q2 → R2 → « Ce que tu as appris » → fin,
   8 s de compte à rebours) et films/cm1-suite.js (nbF). Aucun fichier cp-* ni ce2-* n'est modifié.
   Les 4 films : films/cm1-suite-paysage-<épisode>.js. Pendant une question, on dessine à GAUCHE de l'ardoise (x < 520).
   ============================================================ */
(function(){ for(const f of ['films/ce2-suite-paysage.js','films/cm1-suite.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
