/* ============================================================
   Série « 6e, 16 micros sans vidéo propre » (23/12/2026) : les PAYSAGES en dessin animé Ti Margo (1920 × 1080).
   Script validé : manim/SCRIPTS-ti-margo-6e-16-micros.md. Voix : manim/voix/6e-<ep>.json (Julie −6), 14 clés.
   Socle : le même que le lot 6 (films/6e-restes-paysage.js) : films/6e-algebre-paysage.js (filmAlgebreP : 14 clés,
   compte à rebours 8 s, pause du défi, « Ce que tu as appris », fin commune) puis films/6e-restes.js.
   Chaque film vit dans son fichier : films/6e-sm-paysage-<ep>.js. ⚠ Ce socle n'est modifié que par la mère.
   ============================================================ */
(function(){ for(const f of ['films/6e-algebre-paysage.js','films/6e-restes.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();
