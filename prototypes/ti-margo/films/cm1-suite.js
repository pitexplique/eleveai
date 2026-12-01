/* ============================================================
   Série SUITES CM1 (notion du coach `suite`, 29/11/2026) : dessins animés en short (cm1-suite) ET en paysage
   (cm1-suite-paysage, qui relit ce fichier). 4 micros : continuer, règle, croissante / décroissante, défi.
   Voix validées par Frédéric le 28/11 (manim/voix/cm1-suite-*.json). D'un seul trait depuis le CE2 :
   on RELIT films/ce2-suite.js (filmSuiteS, carteN, flecheN, rangN, barreN, cubes, balises…, qui relit cp-suite.js)
   sans jamais le modifier. Les dessins propres à chaque film sont dans son fichier cm1-suite[-paysage]-<ép>.js.
   ⛔ Chaque nombre dit est écrit ; virgule française (2,5 ; 0,45) ; grands nombres avec une espace insécable (120 000).
   QCM : 8 s de compte à rebours (règle du 28/11, CP → CM2).
   ============================================================ */
if(typeof filmSuiteS!=='function'){ (function(){ const x=new XMLHttpRequest(); x.open('GET','films/ce2-suite.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })(); }

/* Un nombre à la française : nbF(2.5) → « 2,5 » ; nbF(120000) → « 120 000 » ; nbF(1.1,2) → « 1,10 » ; nbF('0,45') → « 0,45 ».
   Les grands nombres se groupent par trois avec une espace insécable (le nombre ne se coupe jamais). */
function nbF(n,dec){ let s=typeof n==='number'?(dec!==undefined?n.toFixed(dec):String(+n.toFixed(6))).replace('.',','):String(n).replace('.',',');
  const neg=s[0]==='-'||s[0]==='−'; if(neg) s=s.slice(1); const [e,d]=s.split(',');
  const g=e.replace(/\B(?=(\d{3})+(?!\d))/g,NBSP); return (neg?'−':'')+(d!==undefined?g+','+d:g); }
/* Les ceintures (index de short.js) : 0 blanche, 1 jaune, 2 orange, 3 verte */
