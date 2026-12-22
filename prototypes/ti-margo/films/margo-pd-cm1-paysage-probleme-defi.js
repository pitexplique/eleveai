/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 64 : « L'expédition de la glaciologue » (micro probleme_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-probleme-defi-paysage.json.
   Astrid, glaciologue (parka orange à capuche fourrée, lunettes de glacier), carottes de glace, manchots empereurs.
   5 caisses de 25 carottes, 65 restent, le reste dans 4 avions : 1. 5 × 25 = 125 ; 2. 125 − 65 = 60 ; 3. 60 ÷ 4 = 15. Lampes : 28 ÷ 4 = 7 €, 54 ÷ 6 = 9 €.
   Q1 : 26 scientifiques, motoneiges de 4 places → C 7 (6 × 4 = 24, il reste 2 personnes, 6 + 1 = 7 ; A : 2 dans la neige ; B : le reste).
   Q2 : 14 photos, le collègue 5 fois plus → B 84 (14 × 5 = 70 ; 70 + 14 = 84 ; A : photos d'Astrid oubliées ; C : 5 de plus).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd64P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd64P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisPd64P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function bustePd64P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSPd64P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXPd64P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVPd64P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : minePd64P(i) */
const minePd64P=i=>({haut:HAUTSPd64P[(i*3)%7],peau:PEAUXPd64P[(i*2)%5],cheveux:CHEVPd64P[(i*4+1)%5]});
/* Une PERSONNE en parka à capuche fourrée (Astrid : orange) ; mode : 'carotte' (tient une carotte de glace devant elle, à deux mains),
   'baton' (une carotte debout dans la main droite), 'photo' (un appareil photo tenu à la poitrine) ; lunettes = les lunettes de glacier sur le front */
function parkaPd64P(c,x,yBas,s,{mode='carotte',haut='#f76707',cheveux='#d9a441',peau='#f1c27d',coupe='long',lunettes=true,barbe=false}={}){
  const o={haut,bas:'#343a40',bottes:'#495057',peau,cheveux,coupe}; let mains;
  if(mode==='carotte') mains=[[-120,-282],[120,-282]], o.brasG=[[-86,-330],mains[0]], o.brasD=[[86,-330],mains[1]];
  else if(mode==='photo') mains=[[-46,-300],[46,-300]], o.brasG=[[-96,-262],mains[0]], o.brasD=[[96,-262],mains[1]];
  else mains=[[-58,-236],[100,-250]], o.brasD=[[92,-300],mains[1]];
  persoPd64P(c,x,yBas,s,o); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle=haut; c.lineWidth=12; c.beginPath(); c.arc(0,-466,58,Math.PI*.78,Math.PI*2.22); c.stroke();
  c.strokeStyle='#f1f3f5'; c.lineWidth=16; c.beginPath(); c.arc(0,-466,50,Math.PI*.8,Math.PI*2.2); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.arc(0,-466,58,Math.PI*.8,Math.PI*2.2); c.stroke();
  if(barbe){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-446,30,Math.PI*.1,Math.PI*.9); c.fill(); }
  if(lunettes){ c.fillStyle='#343a40'; c.fillRect(-40,-506,80,8); for(const sg of [-1,1]){ c.fillStyle='#4dabf7'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.ellipse(sg*18,-503,15,11,0,0,7); c.fill(); c.stroke(); } }
  if(mode==='carotte') carottePd64P(c,-232,232,-282,22);
  c.fillStyle='#212529'; for(const [a,b] of mains){ c.beginPath(); c.arc(a,b,17,0,7); c.fill(); }
  if(mode==='baton'){ c.save(); c.translate(112,-250); c.rotate(-Math.PI/2); carottePd64P(c,-230,230,0,20); c.restore(); c.fillStyle='#212529'; c.beginPath(); c.arc(100,-250,17,0,7); c.fill(); }
  if(mode==='photo'){ c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-50,-332,100,62,10); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(0,-301,22,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(0,-301,13,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-306,4,0,7); c.fill(); c.fillStyle='#fa5252'; c.fillRect(28,-342,16,9); c.fillStyle='#212529'; for(const [a,b] of mains){ c.beginPath(); c.arc(a,b,17,0,7); c.fill(); } }
  c.restore(); }
/* Une CAROTTE DE GLACE : cylindre transparent de x0 à x1, à la hauteur y, rayon r ; couches et bulles d'air */
function carottePd64P(c,x0,x1,y,r){ c.save(); c.fillStyle='rgba(208,235,255,.85)'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y-r,x1-x0,2*r,r*.5); c.fill(); c.stroke();
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let x=x0+r;x<x1-6;x+=r*1.3){ c.beginPath(); c.moveTo(x,y-r+3); c.lineTo(x+r*.25,y+r-3); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.95)'; for(let i=0;i<14;i++){ const u=((i*37)%100)/100, v=((i*61)%100)/100-.5; c.beginPath(); c.arc(x0+r*.6+u*(x1-x0-r*1.2),y+v*r*1.2,2+(i%3),0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x0+r*.4,y-r*.62,x1-x0-r*.8,r*.22); c.restore(); }
/* Un MANCHOT EMPEREUR : (x, yBas), h la hauteur ; sens = -1 regarde à gauche ; a = petit mouvement de tête */
function manchotPd64P(c,x,yBas,h,{sens=-1,a=0}={}){ c.save(); c.translate(x,yBas); c.scale(sens*h/100,h/100); c.lineJoin='round';
  c.fillStyle='#fd7e14'; c.beginPath(); c.ellipse(-8,-2,10,4,0,0,7); c.ellipse(10,-2,10,4,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-2,-46,28,46,0,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.ellipse(7,-42,19,38,.05,0,7); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-24,-50,8,26,.25,0,7); c.fill();
  c.save(); c.translate(2,-84); c.rotate(a); c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,16,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(6,10,7,10,.3,0,7); c.fill(); c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(12,-3); c.lineTo(32,3); c.lineTo(12,6); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(7,-4,3.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(8,-4,1.6,0,7); c.fill(); c.restore(); c.restore(); }
/* La BANQUISE : ciel, montagnes de glace, neige */
function banquisePd64P(c){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d0ebff'; c.fillRect(-140,250,1340,250);
  for(const [a,h,w] of [[-60,220,260],[300,170,230],[640,250,280],[1020,200,260]]){ c.fillStyle='#e7f5ff'; c.beginPath(); c.moveTo(a-w,470); c.lineTo(a,470-h); c.lineTo(a+w,470); c.closePath(); c.fill(); c.fillStyle='#bac8ff'; c.beginPath(); c.moveTo(a,470-h); c.lineTo(a+w,470); c.lineTo(a+w*.3,470); c.closePath(); c.fill(); }
  c.fillStyle='#f8f9fa'; c.fillRect(-140,460,1340,400); c.fillStyle='#e7f5ff'; for(const [a,b,r] of [[100,560,180],[700,640,260],[1050,540,160]]){ c.beginPath(); c.ellipse(a,b,r,22,0,0,7); c.fill(); } }
/* Une bande de BANQUISE sous les pieds : de x0 à x1, le dessus à y */
function neigePd64P(c,x0,x1,y){ c.save(); c.fillStyle='#e7f5ff'; c.strokeStyle='#a5d8ff'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y-4,x1-x0,22,10); c.fill(); c.stroke(); c.restore(); }
/* Le CAROTTIER : trépied et moteur, au-dessus d'un trou dans la glace */
function carottierPd64P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#1864ab'; c.beginPath(); c.ellipse(0,0,46,12,0,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(0,-300); c.lineTo(-90,8); c.moveTo(0,-300); c.lineTo(90,8); c.moveTo(0,-300); c.lineTo(10,20); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-260,68,56,8); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(0,-204); c.lineTo(0,-6); c.stroke(); c.restore(); }
/* Une CAISSE de bois : (x, yBas), w ; txt écrit dessus (ou rien) */
function caissePd64P(c,x,yBas,w,txt,z=1){ if(z<=0) return; const k=Math.min(1.08,z), h=w*.9; c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=5; for(const y of [-h*.33,-h*.66]){ c.beginPath(); c.moveTo(-w/2,y); c.lineTo(w/2,y); c.stroke(); } c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,0); c.stroke();
  if(txt){ c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(-w*.34,-h*.72,w*.68,h*.44,6); c.fill(); ecrire(c,txt,0,-h*.5,w*.36,'#212529'); } c.restore(); }
/* Une PILE de carottes de glace couchées (6, en pyramide) : (x, yBas), w */
function pilePd64P(c,x,yBas,w,z=1){ if(z<=0) return; const k=Math.min(1.08,z), r=w*.09; c.save(); c.translate(x,yBas); c.scale(k,k);
  [[0,1],[1,1],[2,1],[.5,2],[1.5,2],[1,3]].forEach(([i,l])=>{ const y=-r-(l-1)*r*1.8; carottePd64P(c,-w/2+i*w*.08,w/2-(2-i)*w*.08,y,r); }); c.restore(); }
/* Un petit AVION à skis : (x, y) le centre, w */
function avionPd64P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k*w/120,k*w/120); c.lineJoin='round';
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-20,10); c.lineTo(-24,30); c.moveTo(24,10); c.lineTo(26,30); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-44,28,40,6,3); c.roundRect(6,28,44,6,3); c.fill();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.moveTo(-58,-4); c.quadraticCurveTo(-60,-16,-40,-16); c.lineTo(46,-12); c.quadraticCurveTo(60,-6,58,6); c.lineTo(-40,12); c.quadraticCurveTo(-58,10,-58,-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-54,-8); c.lineTo(-62,-34); c.lineTo(-46,-34); c.lineTo(-38,-12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-30,-2,64,8,3); c.fill(); c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(30,-14); c.lineTo(44,-12); c.lineTo(46,-3); c.lineTo(30,-3); c.closePath(); c.fill();
  c.fillStyle='#495057'; c.fillRect(57,-12,5,24); c.restore(); }
/* Une LANTERNE : (x, yBas), h */
function lanternePd64P(c,x,yBas,h,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,yBas); c.scale(k*h/100,k*h/100);
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-92,14,Math.PI,0); c.stroke();
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-22,-86,44,14,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-24,-16,48,16,4); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; c.strokeStyle='#adb5bd'; c.beginPath(); c.roundRect(-17,-72,34,56,6); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(0,-44,8,13,0,0,7); c.fill(); c.restore(); }
/* Un PAQUET de n lanternes : (x, y) le centre, w, h ; vert = cadre vert du meilleur prix */
function paquetPd64P(c,T,x,y,w,h,n,t,vert=0){ if(T<t) return; c.save(); const zb=Math.min(1,zoom(T,t,.3)); c.translate(x,y); c.scale(zb,zb); c.translate(-x,-y); c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke();
  for(let i=0;i<n;i++){ const ti=t+i*.12; if(T>=ti) lanternePd64P(c,x+(i-(n-1)/2)*(w-30)/n,y+h/2-14,h*.74,zoom(T,ti,.3)); }
  if(vert>0){ c.strokeStyle=`rgba(140,233,154,${vert})`; c.lineWidth=9; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,20); c.stroke(); } c.restore(); }
/* Une MOTONEIGE de 4 places : (x, yBas), w */
function motoneigePd64P(c,x,yBas,w,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,yBas); c.scale(k*w/300,k*w/300); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(92,-6); c.lineTo(150,-6); c.quadraticCurveTo(170,-6,166,-26); c.stroke(); c.beginPath(); c.moveTo(120,-8); c.lineTo(110,-44); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-150,-40,200,34,16); c.fill(); c.fillStyle='#868e96'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(-132+i*40,-23,10,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,-40); c.lineTo(-150,-74); c.lineTo(90,-74); c.quadraticCurveTo(140,-70,150,-40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(let i=0;i<4;i++){ c.beginPath(); c.roundRect(-140+i*52,-96,44,24,9); c.fill(); }
  c.fillStyle='rgba(165,216,255,.9)'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(70,-74); c.lineTo(92,-120); c.lineTo(110,-74); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un SCIENTIFIQUE en parka, en buste (pour compter) : (x, y), r ; i = sa couleur */
const PARKASPd64P=['#f76707','#e03131','#1971c2','#f59f00','#2f9e44','#ae3ec9'];
function savantPd64P(c,x,y,r,i,z=1){ if(z<=0) return; const m=minePd64P(i); bustePd64P(c,x,y,r,{...m,haut:PARKASPd64P[i%6],z}); const k=Math.min(1.06,z)*r/20; c.save(); c.translate(x,y); c.scale(k,k); c.strokeStyle=PARKASPd64P[i%6]; c.lineWidth=5; c.beginPath(); c.arc(0,0,24,Math.PI*.8,Math.PI*2.2); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.arc(0,0,20.5,Math.PI*.82,Math.PI*2.18); c.stroke(); c.restore(); }
/* Une PHOTO de manchot (tirage) : (x, y) le centre, w */
function photoPd64P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.rect(-w/2,-w*.62,w,w*1.24); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.fillRect(-w*.42,-w*.54,w*.84,w*.84); c.restore(); manchotPd64P(c,x,y+w*.26*k,w*.68*k,{sens:1}); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille */
function cochePd64P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }

FILMS['probleme-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.475, '01-trois-etapes':13.16, '02-suite':11.435, '03-comparer':14.195, '04-question':17.66, '04b-reponse':16.505, '05-question':19.52, '05b-reponse':16.245, '06-appris':10.52, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Astrid')-.08, tGl=m0('glaciologue'), tCa=m0('carottes'), tMi=m0('milliers');
  const a5=m1('Cinq'), aCs=m1('caisses'), a25=m1('vingt-cinq'), a65=m1('Soixante-cinq'), a4=m1('quatre'), aAv=m1('avions'), aAu=m1('autres'), aPr=m1('Première'), aTo=m1('toutes'), aCa=m1('carottes',2), a125=m1('cent');
  const b2=m2('Deuxième'), bCe=m2('celles'), bPa=m2('partent'), b60=m2('soixante'), b3=m2('Troisième'), b60b=m2('Soixante',2), bDi=m2('divisé'), b4=m2('quatre'), b15=m2('quinze'), bAv=m2('avion');
  const c4=m3('Quatre'), c28=m3('vingt-huit'), c6=m3('six'), c54=m3('cinquante-quatre'), cPx=m3('prix'), c7=m3('sept'), cCo=m3('contre'), c9=m3('neuf'), cPr=m3('premier'), cLa=m3('lampe');
  const q26=mq1('Vingt-six'), qSc=mq1('scientifiques'), qMo=mq1('motoneige'), q4=mq1('quatre'), qPl=mq1('places'), qCo=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r6=mr1('Six'), rF=mr1('fois'), r4=mr1('quatre'), r24=mr1('vingt-quatre'), rDx=mr1('deux'), rPe=mr1('personnes'), rUn=mr1('une'), rPl=mr1('plus'), r7=mr1('sept'), rOu=mr1('oublie'), rDo=mr1('donne'), rRe=mr1('reste'), rMo=mr1('motoneiges',2);
  const s14=mq2('quatorze'), sCol=mq2('collègue'), s5=mq2('cinq'), sCo=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), u14=mr2('quatorze'), uF=mr2('fois',2), u5=mr2('cinq',2), u70=mr2('soixante-dix'), uPl=mr2('Plus',2), uCe=mr2('celles'), uAs=mr2("d'Astrid"), u84=mr2('quatre-vingt-quatre'), uOu=mr2('oublie'), uAs2=mr2("d'Astrid",2), uFa=mr2('fait'), uPl4=mr2('plus',4);
  const tA1=mA('je'), tA2=mA("S'il"), tA3=mA('Et'), rep1=r6-.12, rep2=mr2('Cinq')-.12;
  const ORC='#ffa94d', BLC='#74c0fc';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un défi',520,62,60,ORANGE);
      apprisPd64P(c,T,1,-30,185,['je cherche les','étapes cachées'],tA1,{taille:64,coul:'#74c0fc'});
      apprisPd64P(c,T,2,-30,400,[`un reste${NBSP}:`,`que veut-il dire${NBSP}?`],tA2,{taille:64});
      apprisPd64P(c,T,3,-30,615,['je relis la question'],tA3,{taille:64,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 1. 14 × 5 = 70 ; 2. 70 + 14 = 84 */
      ligneTA(c,T,205,90,[['1.',u14-.25,ORC],['14',u14],['×',uF,J],['5',u5],['=',u70-.05],['70',u70]],100,{maxW:570});
      ligneTA(c,T,205,215,[['2.',uPl-.2,ORC],['70',uPl],['+',uPl+.15,J],['14',uAs],['=',u84-.05],['84',u84,OK]],100,{maxW:570});
      et(c,T,u84+.4,`84${NBSP}photos`,205,335,58,VERT);
      piegeTA(c,T,'A',-54,480,['les photos d’Astrid','oubliées'],R2('A'),uOu,uAs2+.4,{taille:52}); piegeTA(c,T,'C',-54,630,['5 de plus'],R2('C'),uFa,uPl4+.3,{taille:56}); }
    else if(T>=q2){ /* Astrid : 14 photos ; son collègue : 5 fois plus */
      neigePd64P(c,-90,130,360); neigePd64P(c,-90,130,715); parkaPd64P(c,22,360,.63,{mode:'photo'});
      for(let i=0;i<14;i++){ const t=s14+i*.04; if(T>=t) photoPd64P(c,150+(i%5)*74,95+Math.floor(i/5)*96,60,zoom(T,t,.25)); }
      et(c,T,s14,'14 photos',300,378,52,BLEU);
      parkaPd64P(c,22,715,.63,{mode:'photo',haut:'#1971c2',cheveux:'#3b2314',peau:'#c68642',coupe:'court',lunettes:false,barbe:true});
      et(c,T,sCol,'son collègue',290,470,52,BLEU); et(c,T,s5,'5 fois plus',290,560,52,ROSE); et(c,T,sCo,`à eux deux${NBSP}?`,290,652,52,ORANGE); }
    else if(T>=rep1){ /* 6 × 4 = 24, il reste 2 personnes, 6 + 1 = 7 */
      ligneTA(c,T,205,75,[['1.',r6-.25,ORC],['6',r6],['×',rF,J],['4',r4],['=',r24-.05],['24',r24]],96,{maxW:570});
      et(c,T,rDx,`il reste 2 personnes`,205,178,50,ORANGE);
      ligneTA(c,T,205,280,[['2.',rUn-.25,ORC],['6',rUn],['+',rPl-.1,J],['1',rPl],['=',r7-.05],['7',r7,OK]],96,{maxW:570});
      et(c,T,r7+.3,'7 motoneiges',205,378,54,VERT);
      piegeTA(c,T,'A',-54,500,['2 personnes','dans la neige'],R1('A'),rOu,rOu+.8,{taille:50}); piegeTA(c,T,'B',-54,640,['le reste'],R1('B'),rRe,rMo+.3,{taille:56}); }
    else if(T>=q1){ /* 26 scientifiques ; motoneiges de 4 places */
      placesTA(26,9,195,185,580,300).forEach((p,i)=>{ const t=q26+i*.035; if(T>=t) savantPd64P(c,p.x,p.y-8,22,i,zoom(T,t,.25)); });
      et(c,T,qSc,'26 scientifiques',190,375,50,BLEU);
      motoneigePd64P(c,80,560,270,T>=qMo?zoom(T,qMo,.3):0); et(c,T,q4,'4 places',200,640,52,ORANGE);
      parkaPd64P(c,425,715,.5,{mode:'baton'}); }
    else if(T>=l3){ /* les lampes : 4 pour 28 €, 6 pour 54 € */
      if(T<c4) et(c,T,m3('lampes'),'il faut des lampes',520,165,60,ORANGE);
      paquetPd64P(c,T,230,165,350,180,4,c4,T>=cPr?Math.min(1,(T-cPr)/.4):0); paquetPd64P(c,T,830,165,500,180,6,c6);
      if(T<q1-.4){ et(c,T,c28,`4 lampes${NBSP}: 28${NBSP}€`,230,310,52,BLEU); et(c,T,c54,`6 lampes${NBSP}: 54${NBSP}€`,830,310,52,BLEU); }
      ligneTA(c,T,230,450,[['28',cPx],['÷',cPx+.15,J],['4',cPx+.3],['=',c7-.05],[`7${NBSP}€`,c7,OK]],92,{maxW:500});
      ligneTA(c,T,830,450,[['54',c7+.35],['÷',c7+.5,J],['6',c7+.65],['=',c9-.05],[`9${NBSP}€`,c9,RG]],92,{maxW:500});
      if(T<cPr) et(c,T,cPx,'le prix d’une lampe',520,595,56,ORANGE); else if(T<q1-.4){ et(c,T,cPr,`moins cher à la lampe${NBSP}!`,300,595,56,VERT,1); cochePd64P(c,T,cLa,730,592,80); } }
    else if(T>=l1){ /* 5 caisses de 25, 65 restent, 4 avions ; puis les trois étapes */
      for(let i=0;i<5;i++){ const t=aCs+i*.1; if(T>=t) caissePd64P(c,-40+i*108,178,92,T>=a25?'25':'',zoom(T,t,.3)); }
      et(c,T,a5,'5 caisses',60,228,50,BLEU); et(c,T,a25,'de 25 carottes',190,308,50,BLEU);
      if(T>=a65) pilePd64P(c,700,178,190,zoom(T,a65,.3)); et(c,T,a65,'65 restent sur place',840,228,48,ORANGE);
      for(let i=0;i<4;i++){ const t=a4+i*.12; if(T>=t) avionPd64P(c,640+i*140,312,100,zoom(T,t,.3)); }
      if(T<b15) et(c,T,aAv,`le reste${NBSP}: 4 avions`,840,388,46,ROSE); else for(let i=0;i<4;i++) et(c,T,b15+i*.08,'15',640+i*140,384,48,VERT);
      ligneTA(c,T,-60,486,[['1.',aPr,ORC],['5',aTo],['×',aTo+.15,J],['25',aTo+.3],['=',a125-.05],['125',a125],[`${NBSP}carottes`,a125+.4,BLC]],86,{maxW:1150,align:'left'});
      if(T>=l2) ligneTA(c,T,-60,581,[['2.',b2,ORC],['125',bCe],['−',bPa,J],['65',bPa+.2],['=',b60-.05],['60',b60]],86,{maxW:1150,align:'left'});
      if(T>=b3) ligneTA(c,T,-60,676,[['3.',b3,ORC],['60',b60b],['÷',bDi,J],['4',b4],['=',b15-.05],['15',b15,OK],[`${NBSP}par avion`,bAv,BLC]],86,{maxW:1150,align:'left'}); }
    else { /* l'accroche : la banquise */
      banquisePd64P(c); carottierPd64P(c,130,600,.95);
      c.fillStyle='rgba(73,80,87,.28)'; c.beginPath(); c.ellipse(950,690,230,26,-.12,0,7); c.fill();
      [[800,700,290],[915,660,250],[1010,626,215],[1090,598,185]].forEach(([x,y,h],i)=>manchotPd64P(c,x,y,h,{sens:-1,a:.12*Math.sin(T*1.6+i*1.7)}));
      parkaPd64P(c,500,690,.9,{mode:'carotte'});
      et(c,T,finTitre+.08,'Astrid',120,70,58,BLEU); et(c,T,tGl,'glaciologue',130,160,54,VERT);
      et(c,T,tCa,'carottes de glace',820,70,54,ORANGE); et(c,T,tMi,'des milliers d’années',800,160,52,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',qCo),ph(`en faut-il${NBSP}?`,mq1('en',2),mq1('faut-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['6','six'],['2','deux'],['7','sept']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`7${NBSP}motoneiges`,r7)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de photos',sCo,mq2('de',2),mq2('photos',2)),ph(`à eux deux${NBSP}?`,mq2('à'),mq2('eux'),mq2('deux'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['70','soixante-dix'],['84','quatre-vingt-quatre'],['33','trente-trois']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`84${NBSP}photos`,u84)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,a125+.5,'Un défi<br>de problème');
  return { clips,FIN,titre:"L'expédition de la glaciologue",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
