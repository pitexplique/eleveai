/* Série TI MARGO, MESURES ET SOLIDES du CE1 (25/12/2026) : les PAYSAGES en dessin animé qui remplacent les paysages Manim de novembre.
   Voix : celles validées en novembre (manim/voix/ce1-<ép>.json), avec « Salut, c'est Ti Margo ! » en tête de la garde et la fin « eleveai.fr ou YouTube »
   (« Oui aux quatre » de Frédéric, 25/12) : manim/voix/ce1-<ép>-paysage.json, WAV dans public/sons/ce1-<ép>-paysage/ (Julie −6).
   Script : side-session-notes/local_eff2fd92…/ce1-ce2/SCRIPTS-ce1-ce2.md. Films : films/margo-mes-ce1-paysage-<épisode>.js (13 à 16 clés : garde, situation,
   méthode, 2 questions à 8 s, défi « Mets pause, et cherche ! », correction, « Ce que tu as appris », fin).
   Relit les mêmes fichiers que margo-lm-ce1-paysage.js (tous en lecture seule). Un dessin propre à un épisode vit dans le film de cet épisode.
   ⛔ Ne plus modifier ce fichier ni le .json (la mère seule) : chaque film vit dans son propre fichier. */
(function(){ for(const f of ["films/cp-entier-paysage.js", "films/cp-entier2-dessins.js", "films/cp-entier3-dessins.js", "films/idriss-dessins.js", "films/idriss-dessins-cp.js", "films/idriss-dessins-ce1.js", "films/idriss-dessins-ce2.js", "films/margo-dessins.js", "films/margo-dessins-ce1.js", "films/margo-dessins-cp.js", "films/margo-dessins-cp-calcul.js", "films/margo-dessins-ce1-calcul.js", "films/margo-dessins-ce1-fractions.js", "films/margo-dessins-ce1-mesures.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  if(x.status&&x.status!==200&&x.status!==0) continue; const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
