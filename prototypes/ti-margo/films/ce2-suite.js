/* ============================================================
   Série SUITES DE NOMBRES CE2 (notion du coach suite_nombre, 28/11/2026) : dessins animés en short (ce2-suite) ET en
   paysage (ce2-suite-paysage, qui relit ce fichier). 4 micros : continuer, règle, croissante / décroissante, défi.
   Voix validées par Frédéric le 28/11 (manim/voix/ce2-suite-*.json). D'un seul trait depuis la série CP (cp-suite) :
   on RELIT films/cp-suite.js (caseS, arcS, lettreS, pulseS, finCourteS…) sans jamais le modifier.
   ⛔ Chaque nombre dit est écrit ; les grands nombres s'écrivent avec une espace insécable (« 1 250 »).
   Les dessins sont pensés pour l'ardoise du short (1056 × 720) ; la paysage les agrandit (×1,25).
   QCM : 8 s de compte à rebours (règle du 28/11 pour les nouvelles vidéos CP → CM2).
   ============================================================ */
if(typeof caseS!=='function'){ (function(){ const x=new XMLHttpRequest(); x.open('GET','films/cp-suite.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })(); }

const NBSP=' ';
/* Un nombre écrit à la française : 1250 → « 1 250 » (espace insécable : le mot ne se coupe pas dans les cartes) */
const nb=n=>{ const s=String(n); return s.length>3?s.slice(0,-3)+NBSP+s.slice(-3):s; };
/* Une carte nombre dont le texte tient toujours dans la carte (w × h) */
function carteN(c,s,x,y,w,h,z=1,o={}){ if(z<=0) return; c.font='800 100px "Segoe UI"'; const l=c.measureText(s||'0').width;
  caseS(c,s,x,y,w,z,{h,taille:Math.min(h*.62,100*w*.82/l),...o}); }
/* Une petite flèche entre deux cartes voisines (de x1 à x2), son texte (« +15 », « ×2 ») au-dessus */
function flecheN(c,x1,x2,y,txt,u,coul=CRAIE.jaune,taille=36){ if(u<=0) return; u=Math.min(1,u); const xe=x1+(x2-x1)*u;
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe,y); c.stroke();
  if(u>=1){ const d=Math.sign(x2-x1); c.beginPath(); c.moveTo(x2+d*6,y); c.lineTo(x2-d*14,y-13); c.lineTo(x2-d*14,y+13); c.closePath(); c.fill(); }
  if(u>.5&&txt) ecrire(c,txt,(x1+x2)/2,y-taille*.8,taille,coul); }
/* Un signe entre deux cartes (« > », « < », « = ») qui paraît en grandissant */
function signeN(c,s,x,y,T,t0,coul=CRAIE.jaune,taille=64){ if(T<t0) return; ecrire(c,s,x,y,taille*zoom(T,t0,.5),coul); }
/* Une rangée de cartes : nombres [[texte, instant, options]] aux abscisses xs */
function rangN(c,T,y,w,h,xs,cases){ cases.forEach(([s,t,o],k)=>{ if(t!==null&&T>=t) carteN(c,s,xs[k],y,w,h,zoom(T,t,.5),o||{}); }); }
const VERT='#2b8a3e';

/* ---- CONTINUER : le tournesol et la toise ---- */
/* Un tournesol en pot : (x, yBas) = le bas du pot, h = la hauteur de la tige (px) ; lueur l'entoure d'or */
function tournesolS(c,x,yBas,h,z=1,lueur=0,T=0){ if(z<=0||h<=0) return; const k=Math.min(1.1,z), yT=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,yT,62*k,0,7); c.fill(); }
  c.strokeStyle='#2f9e44'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas-30); c.quadraticCurveTo(x+10,yBas-h*.5,x,yT); c.stroke();
  for(const [u,sx] of [[.35,-1],[.62,1]]) if(h>70){ const yy=yBas-30-(h-30)*u; c.fillStyle='#40c057'; c.beginPath(); c.ellipse(x+sx*26,yy,26,11,sx*-.5,0,7); c.fill(); }
  c.save(); c.translate(x,yT); c.scale(k,k); c.rotate(.04*Math.sin(T*1.6+x));
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=2;
  for(let i=0;i<14;i++){ c.save(); c.rotate(i*Math.PI/7); c.beginPath(); c.ellipse(0,-34,10,20,0,0,7); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle='#7f4f24'; c.beginPath(); c.arc(0,0,22,0,7); c.fill(); c.fillStyle='#5c3a1a'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(Math.cos(i*.9)*11,Math.sin(i*.9)*11,3,0,7); c.fill(); }
  c.restore();
  c.fillStyle='#d9480f'; c.strokeStyle='#8f2d0b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-42,yBas-38); c.lineTo(x+42,yBas-38); c.lineTo(x+32,yBas); c.lineTo(x-32,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.fillRect(x-46,yBas-46,92,12); }
/* La toise : une règle verticale en bois de 0 à max cm (pas de 15), (x, yBas) = le zéro, e = px par cm */
function toiseS(c,x,yBas,e,max=75,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u);
  c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-18,yBas-max*e-14,36,max*e+14,6); c.fill(); c.stroke();
  for(let v=0;v<=max;v+=5){ const y=yBas-v*e, l=v%15?10:22; c.strokeStyle='#5c3a1a'; c.lineWidth=v%15?2:4; c.beginPath(); c.moveTo(x-18,y); c.lineTo(x-18+l,y); c.stroke();
    if(v%15===0&&v) ecrire(c,String(v),x+46,y,32,CRAIE.blanc,'left'); }
  c.globalAlpha=1; }
/* Une ligne pointillée horizontale (de la tête du tournesol vers la toise) */
function pointilleS(c,x1,x2,y,coul='rgba(255,255,255,.55)'){ c.strokeStyle=coul; c.lineWidth=3; c.setLineDash([10,9]); c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke(); c.setLineDash([]); }

/* ---- CONTINUER : la réserve de cahiers (une pile = n cahiers dessinés) ---- */
const COUL_CAH=['#e03131','#1c7ed6','#2f9e44','#f59f00','#ae3ec9','#0ca678'];
function pileS(c,x,yBas,n,w=150,z=1,lueur=0,hc=22){ if(z<=0) return; const k=Math.min(1.12,z); w*=k; hc*=k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x-w/2-16,yBas-n*hc-20,w+32,n*hc+28,18); c.fill(); }
  for(let i=0;i<n;i++){ const y=yBas-(i+1)*hc, dx=((i*37)%7-3)*1.6; c.fillStyle=COUL_CAH[i%COUL_CAH.length]; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3;
    c.beginPath(); c.roundRect(x-w/2+dx,y,w,hc-3,4); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-w*.18+dx,y+hc*.25,w*.36,hc*.35); } }
/* L'étagère de la réserve */
function etagereS(c,x1,x2,y){ c.fillStyle='#8a5a2b'; c.fillRect(x1,y,x2-x1,16); c.fillStyle='#6b4423'; for(const x of [x1+20,x2-34]) c.fillRect(x,y+16,14,36); }

/* ---- CONTINUER (short) : Papi, sa montre qui compte les pas, le banc ---- */
function bancS(c,x,y,w=360){ c.fillStyle='#a0522d'; c.strokeStyle='#5c2e0e'; c.lineWidth=4;
  for(let i=0;i<3;i++){ c.beginPath(); c.roundRect(x-w/2,y-120+i*30,w,20,6); c.fill(); c.stroke(); }
  c.beginPath(); c.roundRect(x-w/2-10,y,w+20,24,6); c.fill(); c.stroke();
  c.fillStyle='#495057'; for(const s of [-1,1]){ c.fillRect(x+s*(w/2-30)-7,y+24,14,70); } }
/* Papi assis : (x, y) = le siège ; dort (0 → 1) ferme les yeux et penche la tête ; T fait bouger les Z */
function papiS(c,x,y,T=0,dort=0,montre=0){ c.save(); c.translate(x,y);
  const pen=.25*dort;
  /* jambes et chaussures */
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-14,110,34,14); c.fill(); c.beginPath(); c.roundRect(40,-14,34,110,14); c.fill(); c.beginPath(); c.roundRect(-30,-14,34,110,14); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(70,98,30,14,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,98,30,14,0,0,7); c.fill();
  /* le gilet */
  c.fillStyle='#c92a2a'; c.strokeStyle='#7d1a1a'; c.lineWidth=4; c.beginPath(); c.roundRect(-58,-170,116,162,30); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(0,-140+i*40,6,0,7); c.fill(); }
  /* le bras levé avec la montre */
  c.save(); c.translate(48,-140); c.rotate(-.9+.9*(1-montre));
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-14,0,28,96,14); c.fill(); c.stroke();
  c.fillStyle='#ffd8a8'; c.beginPath(); c.arc(0,104,16,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-20,64,40,32,8); c.fill(); c.fillStyle='#8ce99a'; c.fillRect(-14,70,28,20);
  c.restore();
  /* la tête */
  c.save(); c.translate(0,-200); c.rotate(pen);
  c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.arc(0,0,48,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(-48,4,10,0,7); c.fill(); c.beginPath(); c.arc(48,4,10,0,7); c.fill();
  c.fillStyle='#f1f3f5'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*40,-14,16,0,7); c.fill(); }
  /* la casquette */
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-18,44,Math.PI,0); c.fill(); c.fillRect(-6,-26,70,12);
  /* les lunettes et les yeux */
  c.strokeStyle='#343a40'; c.lineWidth=4; for(const s of [-1,1]){ c.beginPath(); c.arc(s*18,2,14,0,7); c.stroke(); }
  c.beginPath(); c.moveTo(-4,2); c.lineTo(4,2); c.stroke();
  c.fillStyle='#343a40'; c.strokeStyle='#343a40'; c.lineWidth=3;
  for(const s of [-1,1]){ if(dort>.5){ c.beginPath(); c.arc(s*18,2,7,.1,Math.PI-.1); c.stroke(); } else { c.beginPath(); c.arc(s*18,2,5,0,7); c.fill(); } }
  /* la moustache et le sourire */
  c.fillStyle='#f1f3f5'; c.beginPath(); c.ellipse(-12,24,14,7,.2,0,7); c.fill(); c.beginPath(); c.ellipse(12,24,14,7,-.2,0,7); c.fill();
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,30,8,.3,Math.PI-.3); c.stroke();
  c.restore();
  if(dort>0){ c.globalAlpha=Math.min(1,dort); for(let k=0;k<3;k++){ const u=((T*.5+k/3)%1); ecrire(c,'Z',70+u*60,-250-u*60,(30+k*8)*(1-u*.3),CRAIE.blanc); } c.globalAlpha=1; }
  c.restore(); }
/* La grande montre (vue de près) : un écran avec le nombre de pas ; lueur autour */
function montreS(c,x,y,w,s,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); const h=w*.58;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-20,-h/2-20,w+40,h+40,40); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(-w*.22,-h/2-60,w*.44,60); c.fillRect(-w*.22,h/2,w*.44,60);
  c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,30); c.fill(); c.stroke();
  c.fillStyle='#1b2a1f'; c.beginPath(); c.roundRect(-w/2+18,-h/2+18,w-36,h-36,16); c.fill();
  doigtPas(c,-w/2+50,-h/2+44,22);
  ecrire(c,'pas',w/2-58,-h/2+42,28,'#8ce99a');
  if(s) { c.font='800 100px "Segoe UI"'; const l=c.measureText(s).width; ecrire(c,s,0,h*.1,Math.min(h*.5,100*(w-80)/l),'#8ce99a'); }
  c.restore(); }
/* Deux petites empreintes de pas (le logo de la montre) */
function doigtPas(c,x,y,r){ c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(x-r*.5,y,r*.38,r*.62,-.2,0,7); c.fill(); c.beginPath(); c.ellipse(x+r*.5,y-r*.3,r*.38,r*.62,.2,0,7); c.fill(); }

/* ---- RÈGLE : les cubes ---- */
function cubeS(c,x,y,a,coul,lueur=0){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-a/2,y-a/2,a,a,5); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-a/2+5,y-a/2+5,a*.32,a*.18);
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${lueur})`; c.lineWidth=5; c.strokeRect(x-a/2-3,y-a/2-3,a+6,a+6); } }
/* Une marche : n cubes rangés par lignes de « large » cubes, posée sur yBas, centrée en x ; u (0 → 1) les fait paraître un à un */
function marcheS(c,x,yBas,n,large,a,coul,u=1,lueur=0){ const m=Math.round(n*Math.min(1,u));
  for(let i=0;i<m;i++){ const col=i%large, lig=Math.floor(i/large); cubeS(c,x+(col-(large-1)/2)*a,yBas-a/2-lig*a,a,coul,lueur); } }
const COUL_CUBE=['#4dabf7','#ff922b','#69db7c','#f06595'];
/* Une barre de hauteur h (pour montrer qu'un nombre est grand ou petit) */
function barreN(c,x,yBas,w,h,coul,z=1,lueur=0){ if(z<=0) return; const hh=h*Math.min(1,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x-w/2-10,yBas-hh-10,w+20,hh+14,12); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-hh,w,hh,8); c.fill(); c.stroke(); }

/* ---- RÈGLE (short) : la pizza magique qui se coupe toute seule ---- */
function pizzaS(c,x,y,r,parts,u=1,T=0){ c.save(); c.translate(x,y);
  c.fillStyle='#e8a04c'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.strokeStyle='#b8651b'; c.lineWidth=8; c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(0,0,r*.86,0,7); c.fill();
  c.fillStyle='#ffe066'; for(let i=0;i<9;i++){ c.beginPath(); c.ellipse(Math.cos(i*2.2)*r*.55,Math.sin(i*2.2)*r*.5,r*.2,r*.13,i,0,7); c.fill(); }
  c.fillStyle='#c92a2a'; for(let i=0;i<8;i++){ const a=i*.8+.3, d=r*(.25+.45*((i*7)%5)/5); c.beginPath(); c.arc(Math.cos(a)*d,Math.sin(a)*d,r*.1,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; for(let i=0;i<5;i++){ const a=i*1.3+1, d=r*.4; c.beginPath(); c.ellipse(Math.cos(a)*d,Math.sin(a)*d,r*.06,r*.035,a,0,7); c.fill(); }
  /* les coupes : parts > 1, la dernière série de traits se dessine avec u */
  if(parts>1){ c.strokeStyle='#fff9db'; c.lineWidth=7; c.lineCap='round';
    for(let i=0;i<parts;i++){ const a=-Math.PI/2+i*2*Math.PI/parts, nouv=parts===2||i%2===1, l=r*(nouv?Math.min(1,u):1);
      c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*l,Math.sin(a)*l); c.stroke(); } }
  c.restore(); }

/* ---- CROISSANTE : la piscine gonflable qui se vide, les chaussures ---- */
/* La piscine : (x, y) = le centre, w = la largeur ; niveau (0 → 1) = la hauteur de l'eau.
   La paroi de devant est transparente : on voit l'eau baisser. */
function piscineS(c,x,y,w,niveau,T=0){ const R=w/2, r=w*.13, H=w*.36, yH=-H/2, yB=H/2; c.save(); c.translate(x,y);
  const demi=(yy,haut)=>{ c.ellipse(0,yy,R,r,0,haut?Math.PI:0,haut?2*Math.PI:Math.PI); };
  /* le fond et l'arrière de la paroi */
  c.fillStyle='rgba(165,216,255,.25)'; c.beginPath(); c.ellipse(0,yB,R,r,0,0,7); c.fill();
  c.fillStyle='rgba(28,126,214,.35)'; c.beginPath(); c.moveTo(-R,yB); c.lineTo(-R,yH); demi(yH,true); c.lineTo(R,yB); c.ellipse(0,yB,R,r,0,0,Math.PI,true); c.closePath(); c.fill();
  /* l'eau : du fond jusqu'à la surface */
  const yE=yB-niveau*H;
  if(niveau>0){ c.fillStyle='#339af0'; c.beginPath(); c.moveTo(-R+6,yE); c.lineTo(-R+6,yB); c.ellipse(0,yB,R-6,r-3,0,Math.PI,0,true); c.lineTo(R-6,yE); c.ellipse(0,yE,R-6,r-3,0,0,Math.PI); c.closePath(); c.fill();
    c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(0,yE,R-6,r-3,0,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; for(let i=0;i<3;i++){ c.beginPath(); c.ellipse(Math.sin(T+i)*30-40+i*40,yE+(i-1)*6,40-i*8,5,0,0,Math.PI); c.stroke(); } }
  /* la paroi de devant, rayée et transparente */
  for(let i=0;i<8;i++){ const x0=-R+i*w/8, x1=x0+w/8, e=u=>r*Math.sqrt(Math.max(0,1-(u/R)**2));
    c.fillStyle=i%2?'rgba(255,255,255,.28)':'rgba(28,126,214,.3)'; c.beginPath(); c.moveTo(x0,yH+e(x0)); c.lineTo(x1,yH+e(x1)); c.lineTo(x1,yB+e(x1)); c.lineTo(x0,yB+e(x0)); c.closePath(); c.fill(); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.moveTo(-R,yH); c.lineTo(-R,yB); c.ellipse(0,yB,R,r,0,Math.PI,0,true); c.lineTo(R,yH); c.stroke();
  /* le boudin du haut, rayé (bleu et blanc) */
  c.lineWidth=22; for(let i=0;i<12;i++){ c.strokeStyle=i%2?'#f8f9fa':'#1c7ed6'; c.beginPath(); c.ellipse(0,yH,R,r,0,i*Math.PI/6,(i+1)*Math.PI/6); c.stroke(); }
  c.restore(); }
/* Un tuyau qui vide l'eau (des gouttes qui partent à droite) */
function tuyauS(c,x,y,T,u=1){ if(u<=0) return; c.strokeStyle='#2f9e44'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+60,y+10,x+90,y+70); c.stroke();
  c.fillStyle='#74c0fc'; for(let k=0;k<4;k++){ const v=((T*1.4+k/4)%1); c.beginPath(); c.arc(x+96+v*30,y+80+v*60,6,0,7); c.fill(); } }
/* Une chaussure de sport : (x, yBas) ; s = l'échelle (la pointure grandit) */
function chaussureS(c,x,yBas,s,coul,z=1,lueur=0){ if(z<=0) return; s*=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-40,110,70,0,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-90,-16,180,16,8); c.fill();
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-86,-16); c.lineTo(-80,-80); c.quadraticCurveTo(-60,-96,-30,-84); c.lineTo(10,-50);
  c.quadraticCurveTo(70,-46,88,-16); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=4; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-40+i*14,-78+i*10); c.lineTo(-20+i*14,-70+i*10); c.stroke(); }
  c.restore(); }

/* ---- CROISSANTE (short) : le ballon qui s'envole, l'échelle des altitudes ---- */
function ballonS(c,x,y,r,T=0,z=1){ if(z<=0) return; r*=Math.min(1.12,z); const dx=6*Math.sin(T*2);
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(x+dx,y+r*1.15); c.quadraticCurveTo(x+dx-20,y+r*1.8,x+dx+6,y+r*2.5); c.stroke();
  c.fillStyle='#f03e3e'; c.beginPath(); c.ellipse(x+dx,y,r*.86,r,0,0,7); c.fill(); c.strokeStyle='#a61e1e'; c.lineWidth=3; c.stroke();
  c.beginPath(); c.moveTo(x+dx-8,y+r*.98); c.lineTo(x+dx+8,y+r*.98); c.lineTo(x+dx,y+r*1.15); c.closePath(); c.fillStyle='#a61e1e'; c.fill();
  c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x+dx-r*.32,y-r*.35,r*.16,r*.3,-.4,0,7); c.fill(); }
function nuageS(c,x,y,s=1){ c.fillStyle='rgba(248,249,250,.85)'; for(const [dx,dy,r] of [[-40,6,30],[0,-8,40],[44,4,30],[18,16,28],[-18,18,26]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } }

/* ---- DÉFI : les balises d'un jeu de piste ---- */
/* Une balise : un piquet rayé, un fanion orange et blanc, une plaque avec le nombre. (x, yBas) ; trou → « ? » */
function baliseS(c,s,x,yBas,h=230,{z=1,lueur=0,trou=false,vert=false,w=130}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.42*lueur})`; c.beginPath(); c.ellipse(0,-h*.55,w*.75,h*.62,0,0,7); c.fill(); }
  for(let i=0;i<6;i++){ c.fillStyle=i%2?'#f8f9fa':'#e03131'; c.fillRect(-7,-h+i*h/6,14,h/6); }
  c.fillStyle='#f76707'; c.beginPath(); c.moveTo(7,-h); c.lineTo(70,-h+22); c.lineTo(7,-h+44); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(7,-h+11); c.lineTo(40,-h+22); c.lineTo(7,-h+33); c.closePath(); c.fill();
  const py=-h*.42, ph=w*.62;
  if(trou){ c.fillStyle='rgba(255,255,255,.08)'; c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.roundRect(-w/2,py-ph/2,w,ph,12); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,'?',0,py+3,ph*.72,CRAIE.jaune); }
  else { c.fillStyle=vert?'#d3f9d8':'#fff9db'; c.strokeStyle=vert?VERT:'#e9c46a'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,py-ph/2,w,ph,12); c.fill(); c.stroke();
    if(s){ c.font='800 100px "Segoe UI"'; const l=c.measureText(s).width; ecrire(c,s,0,py+3,Math.min(ph*.66,100*w*.82/l),vert?VERT:'#343a40'); } }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,0,26,8,0,0,7); c.fill();
  c.restore(); }
/* Le rang écrit sous une balise : « 1er », « 2e »… */
function rangS(c,n,x,y,T,t0,coul=CRAIE.blanc,taille=40){ if(T<t0) return; const k=zoom(T,t0,.5), fin=n===1?'er':'e';
  c.font=`800 ${taille*k}px "Segoe UI"`; const w=c.measureText(String(n)).width; ecrire(c,String(n),x-taille*.18*k,y,taille*k,coul); ecrire(c,fin,x+w/2-taille*.12*k,y-taille*.3*k,taille*.55*k,coul,'left'); }
/* Un arbre du parc */
function arbreS(c,x,yBas,s=1){ c.fillStyle='#8a5a2b'; c.fillRect(x-10*s,yBas-70*s,20*s,70*s); c.fillStyle='#2f9e44';
  for(const [dx,dy,r] of [[0,-110,52],[-38,-80,38],[38,-82,38]]){ c.beginPath(); c.arc(x+dx*s,yBas+dy*s,r*s,0,7); c.fill(); } }

/* ---- DÉFI (short) : les bulles de savon qui se coupent en deux ---- */
/* 32 places réparties (spirale), la bulle k (k ≥ N/2) naît de la bulle k − N/2 */
const PLACES_B=Array.from({length:32},(_,k)=>{ const a=k*2.39996, r=Math.sqrt(k+.5); return [528+Math.cos(a)*r*82,250+Math.sin(a)*r*30]; });
function bulleS(c,x,y,r,T,k=0){ const b=.5+.5*Math.sin(T*2+k); c.fillStyle=`rgba(165,216,255,${.3+.1*b})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  const g=c.createLinearGradient(x-r,y-r,x+r,y+r); g.addColorStop(0,'#ffa8a8'); g.addColorStop(.35,'#ffe066'); g.addColorStop(.7,'#74c0fc'); g.addColorStop(1,'#da77f2');
  c.strokeStyle=g; c.lineWidth=Math.max(3,r*.09); c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x-r*.38,y-r*.4,r*.18,r*.1,-.7,0,7); c.fill(); }
/* N bulles ; quand N double à l'instant t0, les nouvelles sortent des anciennes ; r la taille */
function bullesS(c,T,N,t0,r=46){ const u=douxE(entreE(T,t0,t0+.7)), dx=(k)=>Math.sin(T*1.3+k)*6;
  for(let k=0;k<N;k++){ let [x,y]=PLACES_B[k]; if(k>=N/2&&N>1){ const [px,py]=PLACES_B[k-N/2]; x=px+(x-px)*u; y=py+(y-py)*u; }
    bulleS(c,x+dx(k),y+dx(k+2)*.6,r*(k>=N/2&&N>1?.55+.45*u:1),T,k); } }

/* ============================================================
   La fabrique des SHORTS (même plan pour les 4) : accroche → question (8 s de compte à rebours) → réponse → commentaire → fin.
   cfg = { DUR, titre, ceinture, dessiner(c,T,S), choix:[a,b,c], bonne, phrase(S), reponse(S), mini(S) → [t, html, lignes], geste(g,T,S) }
   ⭐ Comme les shorts CP suites : la carte est à droite sous l'ardoise (carteCoteE), Ti Margo petit à gauche pendant la question.
   ============================================================ */
function filmSuiteS(outils,cfg){
  const {DUR}=cfg;
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot,marque}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2); /* fin courte, 1,5 s pour lire */
  const fin=x=>A[x]+DUR[x];
  const S={A,fin,m:mot,acc,q,r,com,f};
  const finTitre=marque('00-accroche',1)-.08; S.finTitre=finTitre;

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes();
  carteCoteE(); finCourteS();

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const L=['A','B','C'], ch=cfg.choix.map((s,k)=>{ const l=lettreS(A,'01-question',L[k]); return [s,l.t-q,l.apres-q]; });
  const lR=lettreS(A,'01b-reponse',L[cfg.bonne]).t;
  const [tM,hM,lignes]=cfg.mini(S);
  poserMiniature(outils,tM,hM,ardoiseMini(lignes));
  return { clips,FIN,titre:cfg.titre,ceinture:cfg.ceinture,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:cfg.bonne,tBon:lR-r,
      phrase:cfg.phrase(S),pause:pauseQ,choix:ch,tete:[[r+.1,'Réponse '],[lR,L[cfg.bonne]+' !']],reponse:cfg.reponse(S),suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); cfg.dessiner(tab.c,T,S); tab.maj();
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<com) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(cfg.geste&&cfg.geste(g,T,S)) {}
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.fier();
      else if(T<f) g.montre();
      else { T-f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
}
