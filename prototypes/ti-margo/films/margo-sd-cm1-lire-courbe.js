/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — SHORT 71 : « Le lézard au soleil » (micro graphique_courbe_lire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-lire-courbe-short.json.
   Température de la pierre du lézard : 8 h 15 °, 10 h 25 °, 12 h 35 °, 14 h 35 °, 16 h 20 ° ; courbe EXACTE (cubique monotone : plate de 12 h à 14 h, rien ne dépasse).
   Q : entre 12 h et 14 h → B elle reste au même niveau (A : avant 12 h, elle monte ; C : après 14 h, elle descend). Commentaire : de 14 h à 16 h, elle refroidit (jamais montré).
   Pendant la question : ni partie allumée, ni valeur lue. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd71).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd71(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Une COURBE LISSE qui passe EXACTEMENT par les points P = [[x, y], …] et ne dépasse jamais entre deux points (cubique monotone de Fritsch-Carlson) ; renvoie f(x) */
function lisseSd71(P){ const n=P.length, d=[], m=[]; for(let i=0;i<n-1;i++) d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  m[0]=d[0]; m[n-1]=d[n-2]; for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){ if(d[i]===0){ m[i]=0; m[i+1]=0; continue; } const a=m[i]/d[i], b=m[i+1]/d[i], s=a*a+b*b; if(s>9){ const k=3/Math.sqrt(s); m[i]=k*a*d[i]; m[i+1]=k*b*d[i]; } }
  return x=>{ let i=0; while(i<n-2&&x>P[i+1][0]) i++; const h=P[i+1][0]-P[i][0], t=Math.max(0,Math.min(1,(x-P[i][0])/h)), t2=t*t, t3=t2*t;
    return (2*t3-3*t2+1)*P[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*P[i+1][1]+(t3-t2)*h*m[i+1]; }; }
/* Une GRADUATION qui s'allume : l = 0 → 1 (fond jaune, plus grande) ; rouge = la graduation d'un piège */
function graduSd71(c,s,x,y,t,l=0,align='center',rouge=false){ const k=t*(1+.12*Math.min(1,l)); c.save(); c.font=`800 ${k}px "Segoe UI"`; const w=c.measureText(s).width, x0=align==='right'?x-w:x-w/2;
  if(l>0){ c.fillStyle=rouge?`rgba(255,135,135,${.3*Math.min(1,l)})`:`rgba(255,212,59,${.3*Math.min(1,l)})`; c.beginPath(); c.roundRect(x0-8,y-k*.62,w+16,k*1.24,10); c.fill(); }
  c.restore(); ecrire(c,s,x,y,k,l>0?(rouge?'#ff8787':'#ffd43b'):'#f8f9fa',align); }
/* Un REPÈRE : G = {x0, y0 (l'origine), X(v), Y(v), xs : [[valeur, texte]] (bas), ys : [valeurs] (une ligne de grille chacune), yTexte : valeurs écrites, xFin, yHaut, tx (taille)} ;
   lumX / lumY = {valeur : 0 → 1} : la graduation s'allume ; rouge = {valeur : true} */
function repereSd71(c,G,{lumX={},lumY={},rouge={},u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.lineCap='round'; const yG=G.Y(G.ys[G.ys.length-1]);
  c.strokeStyle='rgba(255,255,255,.17)'; c.lineWidth=2;
  for(const v of G.ys) if(v!==G.ys[0]){ c.beginPath(); c.moveTo(G.x0,G.Y(v)); c.lineTo(G.xFin-26,G.Y(v)); c.stroke(); }
  for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),yG); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.fillStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(G.x0,G.y0); c.lineTo(G.xFin-16,G.y0); c.moveTo(G.x0,G.y0); c.lineTo(G.x0,G.yHaut+16); c.stroke();
  c.beginPath(); c.moveTo(G.xFin,G.y0); c.lineTo(G.xFin-22,G.y0-11); c.lineTo(G.xFin-22,G.y0+11); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(G.x0,G.yHaut); c.lineTo(G.x0-11,G.yHaut+22); c.lineTo(G.x0+11,G.yHaut+22); c.closePath(); c.fill();
  c.lineWidth=4; for(const v of G.ys){ c.beginPath(); c.moveTo(G.x0-9,G.Y(v)); c.lineTo(G.x0,G.Y(v)); c.stroke(); } for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),G.y0+9); c.stroke(); }
  for(const v of (G.yTexte||G.ys)) graduSd71(c,String(v),G.x0-16,G.Y(v),G.tx,lumY[v]||0,'right',!!rouge['y'+v]);
  for(const [v,s] of G.xs) graduSd71(c,s,G.X(v),G.y0+G.tx*.98,G.tx,lumX[v]||0,'center',!!rouge['x'+v]);
  c.restore(); }
/* La COURBE de f, de la valeur a à la valeur b (u = 0 → 1 : elle se trace de gauche à droite) */
function courbeSd71(c,G,f,a,b,{u=1,coul='#ff8787',lw=8}={}){ if(u<=0) return; const e=a+(b-a)*Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  for(let k=0;k<=80;k++){ const x=a+(e-a)*k/80, px=G.X(x), py=G.Y(f(x)); k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.restore(); }
/* Une FLÈCHE de (x1, y1) à (x2, y2) qui pousse (u = 0 → 1) */
function flecheSd71(c,x1,y1,x2,y2,u=1,coul='#ffd43b',lw=7,p=22){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x-x1,y-y1);
  c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(L>p*.7){ c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*p*.7,y-Math.sin(a)*p*.7); c.stroke(); }
  const q=Math.min(p,L+6); c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a)*q-Math.sin(a)*q*.6,y-Math.sin(a)*q+Math.cos(a)*q*.6); c.lineTo(x-Math.cos(a)*q+Math.sin(a)*q*.6,y-Math.sin(a)*q-Math.cos(a)*q*.6); c.closePath(); c.fill(); c.restore(); }
/* Un POINTILLÉ de (x1, y1) à (x2, y2) */
function pointilleSd71(c,x1,y1,x2,y2,coul='#ffd43b',lw=4,u=1){ if(u<=0) return; u=Math.min(1,u); c.save(); c.setLineDash([12,10]); c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); c.restore(); }
/* La LECTURE d'une valeur : un rond en bas (tD), je monte jusqu'à la courbe (tM0 → tM1), je vais à gauche (tG0 → tG1) */
function lectureSd71(c,T,G,xv,yv,tD,tM0,tM1,tG0,tG1,coul='#ffd43b'){ if(T<tD) return; const px=G.X(xv), py=G.Y(yv);
  c.fillStyle=coul; c.beginPath(); c.arc(px,G.y0,11*Math.min(1.15,zoom(T,tD,.4)),0,7); c.fill();
  flecheSd71(c,px,G.y0-14,px,py+8,(T-tM0)/(tM1-tM0),coul);
  if(T>=tM1-.05){ c.fillStyle=coul; c.beginPath(); c.arc(px,py,12*Math.min(1.15,zoom(T,tM1-.05,.4)),0,7); c.fill(); }
  flecheSd71(c,px-14,py,G.x0+8,py,(T-tG0)/(tG1-tG0),coul); }
/* Le LÉZARD VERT étalé au soleil, de profil, tête à droite : (x, y) = sous son ventre, s (longueur ≈ 440 × s) ; les yeux mi-clos, la longue queue effilée, quatre pattes écartées aux doigts fins */
function lezardSd71(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  for(let k=0;k<24;k++){ const u=k/24, u2=(k+1)/24, X=a=>-70-200*a, Yq=a=>-16+10*Math.sin(a*5+.4)*a; c.strokeStyle=k%5===2?'#2b8a3e':'#40c057'; c.lineWidth=26*(1-u)+3; c.beginPath(); c.moveTo(X(u),Yq(u)); c.lineTo(X(u2),Yq(u2)); c.stroke(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=8; for(const [a,b,sg] of [[48,-12,1],[-46,-12,-1]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+sg*16,b+10); c.lineTo(a+sg*30,b+12); c.stroke();
    c.lineWidth=3; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(a+sg*30,b+12); c.lineTo(a+sg*40,b+12+d); c.stroke(); } c.lineWidth=8; }
  c.fillStyle='#40c057'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-22,84,24,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(4,-8,70,8,0,0,7); c.fill();
  c.fillStyle='#2b8a3e'; for(const [a,b] of [[-50,-34],[-22,-38],[8,-38],[38,-34],[-36,-24],[22,-26]]){ c.beginPath(); c.ellipse(a,b,7,4,0,0,7); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=8; for(const [a,b,sg] of [[56,-10,1],[-54,-10,-1]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+sg*22,b+10); c.lineTo(a+sg*38,b+10); c.stroke(); c.lineWidth=3; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(a+sg*38,b+10); c.lineTo(a+sg*49,b+10+d); c.stroke(); } c.lineWidth=8; }
  /* le cou, puis une vraie TÊTE de lézard : crâne plat, museau ARRONDI, gros œil sur le côté, narine, bouche */
  c.fillStyle='#40c057'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.ellipse(80,-26,26,19,-.15,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(84,-46); c.quadraticCurveTo(110,-66,136,-56); c.quadraticCurveTo(162,-46,160,-28); c.quadraticCurveTo(158,-12,138,-10); c.lineTo(96,-10); c.quadraticCurveTo(80,-14,82,-30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(124,-14,26,5,0,0,7); c.fill();
  c.fillStyle='#40c057'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.arc(114,-48,13,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(114,-49,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(116,-49,3.5,6,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(117.5,-52,1.8,0,7); c.fill();
  c.fillStyle='#1b5e20'; c.beginPath(); c.arc(152,-38,2.4,0,7); c.fill();
  c.strokeStyle='#1b5e20'; c.lineWidth=2.5; c.beginPath(); c.moveTo(156,-24); c.quadraticCurveTo(136,-18,112,-22); c.stroke();
  c.fillStyle='#2b8a3e'; for(const [a,b] of [[100,-38],[132,-58]]){ c.beginPath(); c.ellipse(a,b,5,3,0,0,7); c.fill(); }
  c.restore(); }
/* Un MURET de pierres sèches, du haut yTop jusqu'en bas */
function muretSd71(c,yTop,x0=-60,x1=1120){ c.fillStyle='#8d7b68'; c.fillRect(x0,yTop,x1-x0,800-yTop); const h=58;
  for(let r=0;r*h+yTop<790;r++){ const y=yTop+r*h, dec=(r%2)*48; for(let x=x0-dec,i=0;x<x1;i++){ const w=86+((i*37+r*53)%5)*14; c.fillStyle=['#c9b89f','#b8a48a','#d6c7b0','#a8957c'][(i+r)%4]; c.strokeStyle='#6d5d4b'; c.lineWidth=3; c.beginPath(); c.roundRect(x+3,y+3,w-6,h-6,14); c.fill(); c.stroke(); x+=w; } } }
/* Un THERMOMÈTRE planté dans la pierre : (x, y) = le bas du bulbe, h = la hauteur ; niveau = 0 → 1 */
function thermoSd71(c,x,y,h,niveau=.75){ c.save(); c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-12,y-h,24,h-14,12); c.fill(); c.stroke(); c.beginPath(); c.arc(x,y-16,18,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y-16,12,0,7); c.fill(); c.fillRect(x-5,y-16-(h-40)*niveau,10,(h-40)*niveau); c.strokeStyle='#495057'; c.lineWidth=2; for(let k=1;k<6;k++){ const yy=y-30-(h-40)*k/6; c.beginPath(); c.moveTo(x+12,yy); c.lineTo(x+20,yy); c.stroke(); } c.restore(); }
/* Ti Margo ÉTALÉE au soleil comme le lézard (tête à droite, à plat ventre) : ses couleurs, ses GRANDS yeux bleus, son sourire, les yeux mi-clos de plaisir ; (x, y) = la pierre sous elle, s */
function margoCoucheeSd71(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-70,-18); c.quadraticCurveTo(-150,-10,-170,-40); c.quadraticCurveTo(-182,-70,-150,-66); c.stroke();
  c.strokeStyle=VF; c.lineWidth=15; for(const [a,sg] of [[50,1],[-48,-1]]){ c.beginPath(); c.moveTo(a,-12); c.lineTo(a+sg*22,0); c.lineTo(a+sg*40,2); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-26,80,28,0,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(4,-8,62,9,0,0,7); c.fill();
  c.fillStyle='#a9e34b'; for(const [a,b] of [[-40,-38],[-10,-44],[22,-40]]){ c.beginPath(); c.arc(a,b,6,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=15; for(const [a,sg] of [[58,1],[-56,-1]]){ c.beginPath(); c.moveTo(a,-10); c.lineTo(a+sg*26,4); c.lineTo(a+sg*44,4); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(104,-34,46,32,0,0,7); c.fill(); c.stroke();
  for(const ex of [92,128]){ c.fillStyle=V; c.beginPath(); c.arc(ex,-64,18,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,-65,13,0,7); c.fill();
    c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,-63,7,0,7); c.fill(); c.fillStyle=V; c.beginPath(); c.arc(ex,-65,13.5,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(ex-13,-65); c.lineTo(ex+13,-65); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(124,-30,16,.1*Math.PI,.7*Math.PI); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(80,-78,60,6,3); c.fill();
  c.restore(); }
/* Le CIEL d'été et le SOLEIL */
function cielSd71(c,T){ const g=c.createLinearGradient(0,0,0,500); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-50,-50,1160,600);
  c.save(); c.translate(880,120); c.rotate(T*.3); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; c.beginPath(); c.moveTo(Math.cos(a)*84,Math.sin(a)*84); c.lineTo(Math.cos(a)*112,Math.sin(a)*112); c.stroke(); } c.restore();
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(880,120,70,0,7); c.fill(); }

FILMS['lire-courbe']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.985, '01-question':15.59, '01b-reponse':13.685, '02-commentaire':7.995, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['lire-courbe'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787', VC='#69db7c', OR='#ffa94d';
  const DEG=[0,5,10,15,20,25,30,35,40], fT=lisseSd71([[8,15],[10,25],[12,35],[14,35],[16,20]]);
  const GS={x0:140,y0:440,X:h=>220+95*(h-8),Y:d=>440-8*d,xs:[8,10,12,14,16].map(h=>[h,`${h}${NBSP}h`]),ys:DEG,xFin:1040,yHaut:96,tx:34};
  const titreG=(c,T,t)=>{ if(T>=t) ecrire(c,'la température, en degrés',30,46,36,'#ffd43b','left'); };
  const finTitre=m0('Mon')-.08, tLe=m0('lézard'), tSo=m0('soleil'), tTe=m0('température'), tPi=m0('pierre');
  const q12=mq('douze'), q14=mq('quatorze'), qCo=mq('courbe');
  const rPl=mr('plate'), r35=mr('trente-cinq'), rDe=mr('degrés'), r12=mr('douze'), r35b=mr('trente-cinq',2), r14=mr('quatorze'), LA=lettreT('01b-reponse','A'), rMa=mr('matin'), rEt=mr('Et'), LC=lettreT('01b-reponse','C'), rAp=mr('après'), r14b=mr('quatorze',2);
  const c14=mc('quatorze'), c16=mc('seize'), cPi=mc('pierre'), cCh=mc('chauffe-t-elle'), cOu=mc('ou'), cRe=mc('refroidit-elle');
  const crochet=(c,u)=>{ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; const a=GS.X(12), b=GS.X(14), y=GS.y0+62; c.beginPath(); c.moveTo(a,y-12); c.lineTo(a,y); c.lineTo(b,y); c.lineTo(b,y-12); c.stroke(); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le muret au soleil, le lézard étalé, Ti Margo à côté, pareille */
      cielSd71(c,T); muretSd71(c,470); lezardSd71(c,375,474,1.42,T); margoCoucheeSd71(c,852,474,1.2);
      if(T>=tTe) thermoSd71(c,150,690,170,.2+.55*lu(T,tTe,1.2));
      if(T<tSo) et(c,T,tLe,'le lézard',300,300,70,VERT); else et(c,T,tSo,'au soleil',300,300,70,ORANGE,1);
      et(c,T,finTitre+.08,'mon ami',300,190,60,BLEU);
      et(c,T,tTe,'la température',640,562,56,ROSE); if(T>=tPi) et(c,T,tPi,'de sa pierre',640,664,56,ROSE); }
    else if(T>=com){ /* à toi : de 14 h à 16 h, chauffe ou refroidit ? (rien d'allumé) */
      titreG(c,T,0); repereSd71(c,GS,{lumX:{14:lu(T,c14),16:lu(T,c16)}}); courbeSd71(c,GS,fT,8,16,{coul:MR,lw:9});
      et(c,T,com+.2,`À toi${NBSP}!`,900,60,60,ORANGE);
      ligneTA(c,T,528,570,[['de',c14],[`14${NBSP}h`,c14,J],['à',c16],[`16${NBSP}h`,c16,J]],84,{maxW:900});
      ligneTA(c,T,528,668,[['chauffe',cCh,'#ff8787'],['ou',cOu],[`refroidit${NBSP}?`,cRe,HB]],80,{maxW:960}); }
    else if(T>=r){ /* B : la courbe est plate, 35 degrés à 12 h et à 14 h */
      titreG(c,T,0); repereSd71(c,GS,{lumX:{12:lu(T,r12),14:lu(T,r14)},lumY:{35:lu(T,r35)}});
      courbeSd71(c,GS,fT,8,16,{coul:MR,lw:9}); courbeSd71(c,GS,fT,12,14,{u:lu(T,rPl,.5),coul:OR,lw:16});
      if(T>=LA-.12) courbeSd71(c,GS,fT,8,12,{u:lu(T,LA,.6),coul:VC,lw:12}); if(T>=LC-.12) courbeSd71(c,GS,fT,14,16,{u:lu(T,LC,.6),coul:HB,lw:12});
      for(const [h,t] of [[12,r35],[14,r35b]]) if(T>=t){ if(h===12) pointilleSd71(c,GS.x0,GS.Y(35),GS.X(h)-14,GS.Y(35),J,4,lu(T,t,.5)); c.fillStyle=J; c.beginPath(); c.arc(GS.X(h),GS.Y(35),13*Math.min(1.15,zoom(T,t,.4)),0,7); c.fill(); }
      et(c,T,r35,`35${NBSP}degrés`,695,92,54,ORANGE,1);
      if(T<LA-.12){ muretSd71(c,610); lezardSd71(c,420,614,.98,T); thermoSd71(c,820,690,120,.8); }
      else { piegeTA(c,T,'A',70,565,[`avant 12${NBSP}h`],LA,rMa,rEt,{taille:84,r:42,maxW:880}); piegeTA(c,T,'C',70,662,[`après 14${NBSP}h`],LC,rAp,r14b+.6,{taille:84,r:42,maxW:880}); } }
    else { /* la question : entre 12 h et 14 h, que fait la courbe ? */
      titreG(c,T,0); repereSd71(c,GS,{lumX:{12:lu(T,q12),14:lu(T,q14)}}); courbeSd71(c,GS,fT,8,16,{coul:MR,lw:9}); crochet(c,lu(T,q14,.4));
      muretSd71(c,610); lezardSd71(c,420,614,.98,T); thermoSd71(c,820,690,120,.8); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Que fait la courbe${NBSP}?`,mq('Que'),mq('fait'),mq('la'),mq('courbe'))],pause:pauseQ,
    choix:[['Elle monte','monte'],['Elle reste au même niveau','reste'],['Elle descend','descend']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('Elle reste au même niveau',mr('plate'))],suite:[] };
  poserMiniature(outils,q+3,`Que fait<br>la courbe${NBSP}?`);
  return { clips,FIN,titre:"Le lézard au soleil",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
