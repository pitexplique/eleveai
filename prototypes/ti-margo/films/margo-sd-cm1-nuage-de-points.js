/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — SHORT 72 : « La pêche » (micro graphique_nuage_points), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-nuage-de-points-short.json.
   Nuage : en bas la longueur (cm, de 10 en 10), à gauche la masse (kg, de 1 en 1). Truite 30 cm 1 kg (en bas à gauche), carpe 60 cm 4 kg (la plus haute, au milieu), brochet 90 cm 3 kg (le plus à droite).
   Q : le plus lourd → A la carpe (B le brochet : le plus long ; C la truite : la plus légère). Commentaire : le plus court (la truite, jamais montré). Ceinture blanche. Dessins propres à l'épisode (suffixe Sd72).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd72(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function lisseSd72(P){ const n=P.length, d=[], m=[]; for(let i=0;i<n-1;i++) d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]));
  m[0]=d[0]; m[n-1]=d[n-2]; for(let i=1;i<n-1;i++) m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
  for(let i=0;i<n-1;i++){ if(d[i]===0){ m[i]=0; m[i+1]=0; continue; } const a=m[i]/d[i], b=m[i+1]/d[i], s=a*a+b*b; if(s>9){ const k=3/Math.sqrt(s); m[i]=k*a*d[i]; m[i+1]=k*b*d[i]; } }
  return x=>{ let i=0; while(i<n-2&&x>P[i+1][0]) i++; const h=P[i+1][0]-P[i][0], t=Math.max(0,Math.min(1,(x-P[i][0])/h)), t2=t*t, t3=t2*t;
    return (2*t3-3*t2+1)*P[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*P[i+1][1]+(t3-t2)*h*m[i+1]; }; }
/* Une GRADUATION qui s'allume : l = 0 → 1 (fond jaune, plus grande) ; rouge = la graduation d'un piège */
function graduSd72(c,s,x,y,t,l=0,align='center',rouge=false){ const k=t*(1+.12*Math.min(1,l)); c.save(); c.font=`800 ${k}px "Segoe UI"`; const w=c.measureText(s).width, x0=align==='right'?x-w:x-w/2;
  if(l>0){ c.fillStyle=rouge?`rgba(255,135,135,${.3*Math.min(1,l)})`:`rgba(255,212,59,${.3*Math.min(1,l)})`; c.beginPath(); c.roundRect(x0-8,y-k*.62,w+16,k*1.24,10); c.fill(); }
  c.restore(); ecrire(c,s,x,y,k,l>0?(rouge?'#ff8787':'#ffd43b'):'#f8f9fa',align); }
/* Un REPÈRE : G = {x0, y0 (l'origine), X(v), Y(v), xs : [[valeur, texte]] (bas), ys : [valeurs] (une ligne de grille chacune), yTexte : valeurs écrites, xFin, yHaut, tx (taille)} ;
   lumX / lumY = {valeur : 0 → 1} : la graduation s'allume ; rouge = {valeur : true} */
function repereSd72(c,G,{lumX={},lumY={},rouge={},u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.lineCap='round'; const yG=G.Y(G.ys[G.ys.length-1]);
  c.strokeStyle='rgba(255,255,255,.17)'; c.lineWidth=2;
  for(const v of G.ys) if(v!==G.ys[0]){ c.beginPath(); c.moveTo(G.x0,G.Y(v)); c.lineTo(G.xFin-26,G.Y(v)); c.stroke(); }
  for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),yG); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.fillStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(G.x0,G.y0); c.lineTo(G.xFin-16,G.y0); c.moveTo(G.x0,G.y0); c.lineTo(G.x0,G.yHaut+16); c.stroke();
  c.beginPath(); c.moveTo(G.xFin,G.y0); c.lineTo(G.xFin-22,G.y0-11); c.lineTo(G.xFin-22,G.y0+11); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(G.x0,G.yHaut); c.lineTo(G.x0-11,G.yHaut+22); c.lineTo(G.x0+11,G.yHaut+22); c.closePath(); c.fill();
  c.lineWidth=4; for(const v of G.ys){ c.beginPath(); c.moveTo(G.x0-9,G.Y(v)); c.lineTo(G.x0,G.Y(v)); c.stroke(); } for(const [v] of G.xs){ c.beginPath(); c.moveTo(G.X(v),G.y0); c.lineTo(G.X(v),G.y0+9); c.stroke(); }
  for(const v of (G.yTexte||G.ys)) graduSd72(c,String(v),G.x0-16,G.Y(v),G.tx,lumY[v]||0,'right',!!rouge['y'+v]);
  for(const [v,s] of G.xs) graduSd72(c,s,G.X(v),G.y0+G.tx*.98,G.tx,lumX[v]||0,'center',!!rouge['x'+v]);
  c.restore(); }
/* La COURBE de f, de la valeur a à la valeur b (u = 0 → 1 : elle se trace de gauche à droite) */
function courbeSd72(c,G,f,a,b,{u=1,coul='#ff8787',lw=8}={}){ if(u<=0) return; const e=a+(b-a)*Math.min(1,u); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  for(let k=0;k<=80;k++){ const x=a+(e-a)*k/80, px=G.X(x), py=G.Y(f(x)); k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.restore(); }
/* Une FLÈCHE de (x1, y1) à (x2, y2) qui pousse (u = 0 → 1) */
function flecheSd72(c,x1,y1,x2,y2,u=1,coul='#ffd43b',lw=7,p=22){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x-x1,y-y1);
  c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; if(L>p*.7){ c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*p*.7,y-Math.sin(a)*p*.7); c.stroke(); }
  const q=Math.min(p,L+6); c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a)*q-Math.sin(a)*q*.6,y-Math.sin(a)*q+Math.cos(a)*q*.6); c.lineTo(x-Math.cos(a)*q+Math.sin(a)*q*.6,y-Math.sin(a)*q-Math.cos(a)*q*.6); c.closePath(); c.fill(); c.restore(); }
/* Un POINTILLÉ de (x1, y1) à (x2, y2) */
function pointilleSd72(c,x1,y1,x2,y2,coul='#ffd43b',lw=4,u=1){ if(u<=0) return; u=Math.min(1,u); c.save(); c.setLineDash([12,10]); c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); c.restore(); }
/* La LECTURE d'une valeur : un rond en bas (tD), je monte jusqu'à la courbe (tM0 → tM1), je vais à gauche (tG0 → tG1) */
function lectureSd72(c,T,G,xv,yv,tD,tM0,tM1,tG0,tG1,coul='#ffd43b'){ if(T<tD) return; const px=G.X(xv), py=G.Y(yv);
  c.fillStyle=coul; c.beginPath(); c.arc(px,G.y0,11*Math.min(1.15,zoom(T,tD,.4)),0,7); c.fill();
  flecheSd72(c,px,G.y0-14,px,py+8,(T-tM0)/(tM1-tM0),coul);
  if(T>=tM1-.05){ c.fillStyle=coul; c.beginPath(); c.arc(px,py,12*Math.min(1.15,zoom(T,tM1-.05,.4)),0,7); c.fill(); }
  flecheSd72(c,px-14,py,G.x0+8,py,(T-tG0)/(tG1-tG0),coul); }
/* Un POISSON de profil : (x, y) le centre, w la longueur ; type 'truite' (tachetée, bande rose), 'carpe' (haute, dorée, écailles, barbillons), 'brochet' (long, vert, museau plat) ; sens = 1 (tête à droite) */
function poissonSd72(c,x,y,w,type,sens=1){ c.save(); c.translate(x,y); c.scale(sens,1); const h=w*(type==='carpe'?.36:type==='brochet'?.17:.24), L=w/2;
  const coul={truite:['#a9b68a','#6b7a4a'],carpe:['#e0a83a','#8a5a1a'],brochet:['#74a550','#2f5d22']}[type];
  c.fillStyle=coul[0]; c.strokeStyle=coul[1]; c.lineWidth=2.5; c.lineJoin='round';
  c.beginPath(); c.moveTo(-L*.78,0); c.lineTo(-L,-h*.7); c.lineTo(-L*.92,0); c.lineTo(-L,h*.7); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-L*.1,-h*.46); c.lineTo(L*.05,-h*.85); c.lineTo(L*.25,-h*.44); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-L*.8,0); c.quadraticCurveTo(-L*.2,-h*1.05,L*(type==='brochet'?.75:.6),-h*.32); c.lineTo(L,type==='brochet'?-h*.08:0); c.lineTo(L*(type==='brochet'?.75:.6),h*.3); c.quadraticCurveTo(-L*.2,h*1.05,-L*.8,0); c.closePath(); c.fill(); c.stroke();
  if(type==='truite'){ c.strokeStyle='rgba(230,73,128,.75)'; c.lineWidth=h*.22; c.beginPath(); c.moveTo(-L*.7,0); c.lineTo(L*.55,0); c.stroke(); c.fillStyle='#212529'; for(const [a,b] of [[-.5,-.5],[-.3,-.6],[-.1,-.55],[.1,-.6],[.3,-.45],[-.4,.4],[0,.45],[.2,.35]]){ c.beginPath(); c.arc(L*a,h*b,Math.max(1.8,h*.07),0,7); c.fill(); } }
  if(type==='carpe'){ c.strokeStyle='rgba(138,90,26,.55)'; c.lineWidth=1.6; for(let i=0;i<5;i++) for(let j=-1;j<=1;j++){ c.beginPath(); c.arc(-L*.45+i*L*.22,j*h*.3,h*.13,-Math.PI/2,Math.PI/2); c.stroke(); }
    c.strokeStyle=coul[1]; c.lineWidth=2; c.beginPath(); c.moveTo(L*.95,h*.05); c.quadraticCurveTo(L*1.05,h*.3,L*.98,h*.42); c.stroke(); }
  if(type==='brochet'){ c.fillStyle='rgba(255,255,220,.75)'; for(let i=0;i<8;i++){ c.beginPath(); c.ellipse(-L*.6+i*L*.17,(i%2?-.3:.2)*h,h*.14,h*.08,0,0,7); c.fill(); } c.fillStyle='#f1f3d0'; c.beginPath(); c.moveTo(L*.55,h*.1); c.lineTo(L,-h*.02); c.lineTo(L*.55,h*.3); c.closePath(); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(L*(type==='brochet'?.62:.66),-h*.14,Math.max(3,h*.13),0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(L*(type==='brochet'?.63:.67),-h*.14,Math.max(1.8,h*.07),0,7); c.fill();
  c.restore(); }
/* Le HÉRON CENDRÉ debout : (x, yBas) les pattes, s (hauteur ≈ 360 × s) ; sens = -1 (bec à gauche) ; il lorgne vers le bas (penche = 0 → 1) */
function heronSd72(c,x,yBas,s,sens=-1,penche=0){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle='#d9a441'; c.lineWidth=6; c.beginPath(); c.moveTo(-14,-160); c.lineTo(-10,-84); c.lineTo(-18,0); c.moveTo(6,-160); c.lineTo(12,-84); c.lineTo(8,0); c.stroke();
  c.lineWidth=4; for(const a of [-18,8]){ c.beginPath(); c.moveTo(a,0); c.lineTo(a+18,2); c.moveTo(a,0); c.lineTo(a-14,2); c.stroke(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(-6,-196,64,38,-.25,0,7); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(-60,-180); c.quadraticCurveTo(-20,-222,34,-214); c.quadraticCurveTo(-6,-192,-74,-168); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-64,-176); c.lineTo(-96,-160); c.lineTo(-62,-166); c.closePath(); c.fill();
  c.save(); c.translate(42,-218); c.rotate(.55*penche);
  c.strokeStyle='#e9ecef'; c.lineWidth=17; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(38,-30,10,-70); c.quadraticCurveTo(-12,-104,22,-126); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=3; c.setLineDash([6,8]); c.beginPath(); c.moveTo(14,-8); c.quadraticCurveTo(40,-34,16,-68); c.stroke(); c.setLineDash([]);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.ellipse(28,-130,18,13,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(30,-138); c.lineTo(-4,-142); c.lineTo(-30,-132); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#c27c0e'; c.lineWidth=2; c.beginPath(); c.moveTo(42,-136); c.lineTo(104,-128); c.lineTo(42,-124); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(34,-133,4,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(35,-133,2,0,7); c.fill(); c.restore(); c.restore(); }
/* Le SEAU de pêche, une queue de poisson qui dépasse : (x, yBas), s (hauteur ≈ 110 × s) */
function seauSd72(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=4;
  c.save(); c.translate(10,-104); c.rotate(-.5); c.fillStyle='#e0a83a'; c.strokeStyle='#8a5a1a'; c.beginPath(); c.moveTo(0,0); c.lineTo(-18,-34); c.lineTo(0,-24); c.lineTo(18,-34); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(-56,-104); c.lineTo(56,-104); c.lineTo(44,0); c.lineTo(-44,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; for(const y of [-70,-36]){ c.beginPath(); c.moveTo(-52,y); c.lineTo(52,y); c.stroke(); } c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-104,56,Math.PI,0); c.stroke(); c.restore(); }
/* Ti Margo PÊCHEUSE : chapeau, bottes vertes, ÉPUISETTE dans la main droite ; (x, yBas), s */
function margoPecheSd72(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(70,-140); c.lineTo(150,-320); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(168,-354,40,22,-.4,0,7); c.stroke();
  c.strokeStyle='rgba(248,249,250,.8)'; c.lineWidth=2; c.beginPath(); for(let k=-3;k<=3;k++){ c.moveTo(168+k*10,-354+k*4); c.lineTo(176+k*5,-300); } c.moveTo(134,-342); c.quadraticCurveTo(172,-280,206,-366); c.stroke(); c.restore();
  margoSd72(c,x,yBas,s,{coiffe:'chapeau'});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2b8a3e'; c.strokeStyle='#1b4332'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*14+4-17,-46,34,46,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(sg*14+4-17,-6,44,8,4); c.fill(); } c.restore(); }
/* L'ÉTANG calme : ciel, arbres au loin, eau, roseaux, la berge en bas */
function etangSd72(c,T){ const g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-50,-50,1160,520);
  c.fillStyle='#2f9e44'; for(let i=0;i<14;i++){ c.beginPath(); c.arc(-20+i*82,300-((i*37)%40),62,0,7); c.fill(); } c.fillStyle='#237032'; c.fillRect(-50,300,1160,40);
  c.fillStyle='#4dabf7'; c.fillRect(-50,330,1160,250); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(const [a,b] of [[200,380],[520,420],[820,370],[350,500],[700,520]]){ const r=20+((T*20)%40); c.globalAlpha=Math.max(0,1-r/60); c.beginPath(); c.ellipse(a,b,r*2,r*.5,0,0,7); c.stroke(); } c.globalAlpha=1;
  c.fillStyle='#8ce99a'; c.fillRect(-50,560,1160,260); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(528,560,700,26,0,0,7); c.fill();
  c.strokeStyle='#5c940d'; c.lineWidth=5; c.lineCap='round'; for(const a of [30,52,70,980,1004,1026]){ c.beginPath(); c.moveTo(a,570); c.quadraticCurveTo(a+8,480,a+((a%3)-1)*12,420); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(a+((a%3)-1)*10,440,6,18,0,0,7); c.fill(); } }

FILMS['nuage-de-points']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.57, '01-question':17.195, '01b-reponse':16.22, '02-commentaire':5.52, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['nuage-de-points'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787';
  const PO=[['truite',30,1,'#e599f7'],['carpe',60,4,'#ffd43b'],['brochet',90,3,'#8ce99a']], NOMS={truite:'truite',carpe:'carpe',brochet:'brochet'};
  const GF={x0:140,y0:380,X:L=>140+8*L,Y:m=>380-48*m,xs:[0,10,20,30,40,50,60,70,80,90,100].map(v=>[v,String(v)]),ys:[0,1,2,3,4,5],xFin:1010,yHaut:100,tx:32};
  const ICO={truite:[460,300,110,44],carpe:[712,192,120,-46],brochet:[952,226,150,40]};
  const nuage=(c,T,{lumT=0,lumX=0}={})=>{ graduSd72(c,'la masse, en kilos',30,46,36,lumT,'left'); graduSd72(c,'la longueur, en centimètres',560,452,34,lumX);
    for(const [n,L,m,col] of PO){ const [ix,iy,w,dy]=ICO[n]; poissonSd72(c,ix,iy,w,n); ecrire(c,NOMS[n],ix,iy+dy,34,col); c.fillStyle=col; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(GF.X(L),GF.Y(m),12,0,7); c.fill(); c.stroke(); } };
  const anneau=(c,n,coul,u)=>{ if(u<=0) return; const [,L,m]=PO.find(x=>x[0]===n); c.save(); c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.arc(GF.X(L),GF.Y(m),26,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,u)); c.stroke(); c.restore(); };
  const finTitre=m0('À')-.08, tPe=m0('pêche'), tMe=m0('mesure'), tPs=m0('pèse'), tRe=m0('remets');
  const qLo=mq('longueur'), qMa=mq('masse'), qQu=mq('Quel');
  const rMa=mr('masse'), rGa=mr('gauche'), rHa=mr('haut'), rCa=mr('carpe'), LB=lettreT('01b-reponse','B'), rCh=mr('choisit'), rDr=mr('droite'), rLo=mr('long'), LC=lettreT('01b-reponse','C'), rPr=mr('prend'), rLe=mr('léger');
  const cCo=mc('court'), cQu=mc('quel');
  const decor=(c,T)=>{ seauSd72(c,760,712,.9); heronSd72(c,950,712,.52,-1,.6+.15*Math.sin(T*1.5)); margoPecheSd72(c,140,712,.62); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : l'étang, Ti Margo pêcheuse, le héron lorgne son seau */
      etangSd72(c,T); seauSd72(c,560,640,1.15); heronSd72(c,800,640,1.05,-1,.55+.2*Math.sin(T*1.2)); margoPecheSd72(c,230,640,1.3);
      et(c,T,finTitre+.08,`à la pêche${NBSP}!`,300,90,70,BLEU);
      et(c,T,tMe,'je mesure',760,98,60,VERT); et(c,T,tPs,'je pèse',760,208,60,ORANGE);
      et(c,T,tRe,`je les remets à l’eau${NBSP}!`,528,650,56,ROSE,1); }
    else if(T>=com){ /* à toi : le plus court ? (rien d'allumé) */
      repereSd72(c,GF,{lumX:{}}); nuage(c,T,{lumX:lu(T,cCo)});
      et(c,T,com+.2,`À toi${NBSP}!`,900,58,58,ORANGE);
      ligneTA(c,T,528,590,[['le plus',cQu],['court',cCo,J],[':',cCo],['?',cCo,J]],92,{maxW:900}); }
    else if(T>=r){ /* A : la carpe, le point le plus haut */
      repereSd72(c,GF,{lumY:{4:lu(T,rHa)*(T<LB-.1?1:0)},lumX:{90:lu(T,rDr)},rouge:{x90:true}}); nuage(c,T,{lumT:lu(T,rMa)*(T<rHa?1:0)});
      if(T>=rHa&&T<LB-.1) for(const [n,L,m] of PO) pointilleSd72(c,GF.x0,GF.Y(m),GF.X(L)-14,GF.Y(m),J,4,lu(T,rHa,.6));
      if(T>=rDr) pointilleSd72(c,GF.X(90),GF.Y(3)+14,GF.X(90),GF.y0,'#ff8787',4,lu(T,rDr,.5));
      anneau(c,'carpe',OK,lu(T,rCa,.4)); anneau(c,'brochet','#ff8787',lu(T,rDr,.4)); anneau(c,'truite','#ff8787',lu(T,rLe,.4));
      if(T<LB-.12) decor(c,T);
      else { piegeTA(c,T,'B',66,548,[`à droite${NBSP}: le plus long`],LB,rCh,rLo+.4,{taille:80,r:42,maxW:920}); piegeTA(c,T,'C',66,650,['le plus léger'],LC,rPr,rLe+.4,{taille:84,r:42,maxW:920}); } }
    else { /* la question : en bas la longueur, à gauche la masse ; le plus lourd ? */
      repereSd72(c,GF); nuage(c,T,{lumX:lu(T,qLo)*(T<qMa?1:0),lumT:lu(T,qMa)*(T<qQu?1:0)}); decor(c,T); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Quel poisson est le plus lourd${NBSP}?`,qQu,mq('poisson'),mq('est'),mq('le'),mq('plus'),mq('lourd'))],pause:pauseQ,
    choix:[['La carpe','carpe'],['Le brochet','brochet'],['La truite','truite']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('La carpe',rCa)],suite:[] };
  poserMiniature(outils,q+3,`Le plus<br>lourd${NBSP}?`);
  return { clips,FIN,titre:"La pêche",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
