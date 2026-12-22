/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 76 : « Les nichoirs du bricoleur de nichoirs » (micro solide_face), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-faces-solide-paysage.json.
   Théophile, bricoleur de nichoirs (chemise rouge, tablier de cuir, crayon sur l'oreille, scie) ; une mésange bleue, un rouge-gorge, une chouette hulotte.
   Leçons : le pavé droit (3 × 2 × 1,5) s'ouvre face après face → 6 rectangles ; les faces pareilles se superposent deux à deux ; la bûche (cylindre) : 2 disques + une surface courbe.
   Q1 : pyramide à base carrée → A 1 carré et 4 triangles (B : le fond oublié ; C : un fond en triangle). Q2 : bûche cylindre → C 2 faces plates (A : compte le tour ; B : oublie le disque caché).
   Perspective cavalière : fuyante à 45°, coefficient KC = 0,42 ; arêtes cachées en pointillés. Patron de la pyramide : carré a, triangles de hauteur √(h² + (a/2)²). Ceinture blanche. Dessins propres à l'épisode (suffixe Sd76P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd76P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd76P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* PERSPECTIVE CAVALIÈRE : X vers la droite, Y vers le haut, Z en profondeur (fuyante à 45° vers le haut à droite, coefficient KC) ; o = l'origine à l'écran, s = px par unité */
const KCSd76P=.42;
const pjSd76P=(o,s,X,Y,Z)=>[o[0]+s*(X+KCSd76P*Z),o[1]-s*(Y+KCSd76P*Z)];
const easeSd76P=u=>u*u*(3-2*u);
/* Un polygone plein et/ou cerné */
function polySd76P(c,P,{f=null,st='#343a40',lw=4,dash=null}={}){ c.save(); c.beginPath(); P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath();
  if(f){ c.fillStyle=f; c.fill(); } if(st){ c.strokeStyle=st; c.lineWidth=lw; c.lineJoin='round'; if(dash) c.setLineDash(dash); c.stroke(); } c.restore(); }
/* Une arête : pleine, ou en POINTILLÉS si elle est cachée */
function areteSd76P(c,a,b,cache,{coul='#343a40',lw=5}={}){ c.save(); c.strokeStyle=coul; c.lineCap='round'; c.lineWidth=cache?lw*.75:lw; if(cache) c.setLineDash([12,10]); c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke(); c.restore(); }
/* LE PAVÉ DROIT (nichoir) L × H × P : faces vues devant (orange), dessus (bleu), droite (vert) ; le sommet caché (0, 0, P) et ses 3 arêtes en pointillés.
   lum = {devant, derriere, gauche, droite, dessus, dessous} : la face s'éclaire en jaune (même cachée) ; trou = le trou d'entrée du nichoir */
function paveSd76P(c,o,s,L,H,P,{lum={},trou=true,lw=5}={}){ const V=(X,Y,Z)=>pjSd76P(o,s,X,Y,Z);
  const F={devant:[[0,0,0],[L,0,0],[L,H,0],[0,H,0]],derriere:[[0,0,P],[L,0,P],[L,H,P],[0,H,P]],gauche:[[0,0,0],[0,0,P],[0,H,P],[0,H,0]],droite:[[L,0,0],[L,0,P],[L,H,P],[L,H,0]],dessous:[[0,0,0],[L,0,0],[L,0,P],[0,0,P]],dessus:[[0,H,0],[L,H,0],[L,H,P],[0,H,P]]};
  for(const [n,col] of [['devant','#ffc078'],['dessus','#74c0fc'],['droite','#8ce99a']]) polySd76P(c,F[n].map(p=>V(...p)),{f:col,st:null});
  if(trou){ const [hx,hy]=V(L/2,H*.6,0); c.fillStyle='#3b2314'; c.beginPath(); c.arc(hx,hy,s*H*.16,0,7); c.fill(); }
  for(const n in F){ const l=lum[n]||0; if(l>0) polySd76P(c,F[n].map(p=>V(...p)),{f:`rgba(255,212,59,${.62*Math.min(1,l)})`,st:null}); }
  const K=[]; for(const X of [0,L]) for(const Y of [0,H]) for(const Z of [0,P]) K.push([X,Y,Z]);
  for(let i=0;i<8;i++) for(let j=i+1;j<8;j++){ const a=K[i], b=K[j]; if((a[0]!==b[0])+(a[1]!==b[1])+(a[2]!==b[2])!==1) continue;
    const cache=[a,b].some(p=>p[0]===0&&p[1]===0&&p[2]===P); areteSd76P(c,V(...a),V(...b),cache,{lw}); } }
/* LA PYRAMIDE à base carrée (côté a, hauteur h) : faces vues avant + droite ; le sommet de base caché (0, 0, a) et ses 3 arêtes en pointillés ; lum.fond éclaire le fond */
function pyramideSd76P(c,o,s,a,h,{lum={},lw=5}={}){ const V=(X,Y,Z)=>pjSd76P(o,s,X,Y,Z), S=V(a/2,h,a/2), b=[V(0,0,0),V(a,0,0),V(a,0,a),V(0,0,a)];
  polySd76P(c,[b[0],b[1],S],{f:'#ffc078',st:null}); polySd76P(c,[b[1],b[2],S],{f:'#f59f00',st:null});
  if(lum.fond>0) polySd76P(c,b,{f:`rgba(255,212,59,${.62*Math.min(1,lum.fond)})`,st:null});
  for(const [p,q,k] of [[b[0],b[1],0],[b[1],b[2],0],[b[0],S,0],[b[1],S,0],[b[2],S,0],[b[0],b[3],1],[b[3],b[2],1],[b[3],S,1]]) areteSd76P(c,p,q,k,{lw}); }
/* LA BÛCHE (cylindre couché, l'axe en profondeur) : F = centre du disque de devant, R = rayon, d = décalage à l'écran du disque de derrière (d, −d).
   La surface courbe est ombrée (écorce) ; la moitié cachée du disque de derrière en pointillés. lumAv / lumAr / lumTour : éclairages ; rot = rotation (elle roule) ; trou = trou de chouette */
function bucheSd76P(c,F,R,d,{lumAv=0,lumAr=0,lumTour=0,rot=0,trou=false}={}){ const B=[F[0]+d,F[1]-d], n=[Math.SQRT1_2,Math.SQRT1_2], PI=Math.PI;
  const tour=()=>{ c.beginPath(); c.moveTo(F[0]+R*n[0],F[1]+R*n[1]); c.lineTo(B[0]+R*n[0],B[1]+R*n[1]); c.arc(B[0],B[1],R,PI/4,5*PI/4,true); c.lineTo(F[0]-R*n[0],F[1]-R*n[1]); c.arc(F[0],F[1],R,5*PI/4,PI/4,false); c.closePath(); };
  c.save(); tour(); c.fillStyle='#8d5a2b'; c.fill(); c.clip();
  c.lineCap='round'; for(let k=0;k<9;k++){ const a=5*PI/4+(k+.5)*PI/9, x=Math.cos(a)*R, y=Math.sin(a)*R; c.strokeStyle=k>6?'rgba(40,20,5,.45)':k<2?'rgba(255,230,190,.28)':'rgba(60,30,10,.35)'; c.lineWidth=k>6?22:6; c.beginPath(); c.moveTo(F[0]+x,F[1]+y); c.lineTo(B[0]+x,B[1]+y); c.stroke(); }
  if(lumTour>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lumTour)})`; c.fillRect(F[0]-R-20,B[1]-R-20,d+2*R+40,d+2*R+40); }
  c.restore();
  if(trou){ const m=[(F[0]+B[0])/2,(F[1]+B[1])/2-R*.82]; c.save(); c.translate(m[0],m[1]); c.rotate(-PI/4); c.fillStyle='#2b1a0e'; c.beginPath(); c.ellipse(0,0,R*.44,R*.3,0,0,7); c.fill(); c.restore(); }
  if(lumAr>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lumAr)})`; c.beginPath(); c.arc(B[0],B[1],R,0,7); c.fill(); }
  c.strokeStyle='#3b2314'; c.lineWidth=5; c.beginPath(); c.moveTo(F[0]+R*n[0],F[1]+R*n[1]); c.lineTo(B[0]+R*n[0],B[1]+R*n[1]); c.arc(B[0],B[1],R,PI/4,5*PI/4,true); c.lineTo(F[0]-R*n[0],F[1]-R*n[1]); c.stroke();
  c.save(); c.setLineDash([12,10]); c.lineWidth=lumAr>0?6:4; c.strokeStyle=lumAr>.5?'#e67700':'#3b2314'; c.beginPath(); c.arc(B[0],B[1],R,PI/4,5*PI/4,false); c.stroke(); c.restore();
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(F[0],F[1],R,0,7); c.fill();
  c.strokeStyle='#c08a4a'; c.lineWidth=3; for(const k of [.28,.52,.76]){ c.beginPath(); c.arc(F[0],F[1],R*k,0,7); c.stroke(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.lineCap='round'; for(const a of [rot+.4,rot+2.6,rot+4.3]){ c.beginPath(); c.moveTo(F[0]+Math.cos(a)*R*.12,F[1]+Math.sin(a)*R*.12); c.lineTo(F[0]+Math.cos(a)*R*.9,F[1]+Math.sin(a)*R*.9); c.stroke(); }
  if(lumAv>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lumAv)})`; c.beginPath(); c.arc(F[0],F[1],R,0,7); c.fill(); }
  c.strokeStyle='#3b2314'; c.lineWidth=5; c.beginPath(); c.arc(F[0],F[1],R,0,7); c.stroke(); }
/* Une CHOUETTE HULOTTE qui sort la tête : (x, y) = le centre de la tête, r ; disque facial clair, grands yeux noirs, bec crochu */
function hulotteSd76P(c,x,y,r){ c.save(); c.translate(x,y); c.scale(r/40,r/40);
  c.fillStyle='#7c4a21'; c.strokeStyle='#3b2314'; c.lineWidth=3; c.beginPath(); c.ellipse(0,26,46,30,0,PI_Sd76P,0); c.fill(); c.beginPath(); c.arc(0,0,42,0,7); c.fill(); c.stroke();
  c.fillStyle='#e9c99a'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*15,2,22,0,7); c.fill(); }
  c.strokeStyle='#a8753a'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-22); c.lineTo(0,-8); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(sg*15,0,11,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*15+3,-4,3.4,0,7); c.fill(); }
  c.fillStyle='#e8b14a'; c.beginPath(); c.moveTo(-5,10); c.lineTo(5,10); c.lineTo(0,22); c.closePath(); c.fill();
  c.restore(); }
const PI_Sd76P=Math.PI;
/* Une MÉSANGE BLEUE posée : (x, yBas) les pattes, s, sens (1 regarde à droite) : calotte bleue, joue blanche, trait noir sur l'œil, ventre jaune, ailes bleues */
function mesangeSd76P(c,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#495057'; c.lineWidth=3; for(const k of [-8,8]){ c.beginPath(); c.moveTo(k,-14); c.lineTo(k,0); c.stroke(); }
  c.fillStyle='#4c6ef5'; c.beginPath(); c.moveTo(-30,-30); c.lineTo(-58,-22); c.lineTo(-52,-34); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.ellipse(0,-34,32,24,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(-10,-40,22,14,-.25,0,7); c.fill(); c.fillStyle='#4c6ef5'; c.beginPath(); c.ellipse(-14,-36,16,8,-.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(4,-30); c.lineTo(12,-14); c.lineTo(20,-30); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.arc(20,-64,20,0,7); c.fill(); c.stroke();
  c.fillStyle='#4c6ef5'; c.beginPath(); c.arc(20,-66,20,PI_Sd76P*1.05,PI_Sd76P*1.95); c.closePath(); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(6,-62); c.lineTo(38,-62); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(28,-63,3.5,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(38,-60); c.lineTo(48,-57); c.lineTo(38,-54); c.closePath(); c.fill();
  c.restore(); }
/* Un ROUGE-GORGE posé : (x, yBas), s, sens : dos brun, face et poitrine orange vif, ventre blanc, œil noir */
function rougegorgeSd76P(c,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round';
  c.strokeStyle='#495057'; c.lineWidth=3; for(const k of [-6,8]){ c.beginPath(); c.moveTo(k,-12); c.lineTo(k,0); c.stroke(); }
  c.fillStyle='#8a6d3b'; c.beginPath(); c.moveTo(-26,-26); c.lineTo(-50,-16); c.lineTo(-46,-30); c.closePath(); c.fill();
  c.fillStyle='#8a6d3b'; c.strokeStyle='#5c4a2b'; c.lineWidth=2; c.beginPath(); c.ellipse(0,-32,30,24,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(6,-20,20,11,0,0,7); c.fill();
  c.fillStyle='#8a6d3b'; c.beginPath(); c.arc(16,-58,19,0,7); c.fill(); c.stroke();
  c.fillStyle='#f76707'; c.beginPath(); c.ellipse(18,-40,20,18,0,0,7); c.fill(); c.beginPath(); c.arc(22,-55,13,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(22,-62,3.5,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(33,-60); c.lineTo(44,-57); c.lineTo(33,-54); c.closePath(); c.fill();
  c.restore(); }
/* La SCIE ÉGOÏNE : poignée en (hx, hy) (la main), lame vers « a » radians (à l'écran), longueur L */
function scieSd76P(c,hx,hy,a,L=200){ const u=[Math.cos(a),Math.sin(a)], n=[u[1],-u[0]], P=(p,q)=>[hx+u[0]*p+n[0]*q,hy+u[1]*p+n[1]*q];
  polySd76P(c,[P(18,-22),P(L,-10),P(L,12),P(18,26)],{f:'#dee2e6',st:'#495057',lw:3});
  c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); for(let k=0;k<=12;k++){ const p=24+k*(L-28)/12, q=26-(16*k/12); const A=P(p,q), B=P(p+(L-28)/24,q+6); k?c.lineTo(A[0],A[1]):c.moveTo(A[0],A[1]); if(k<12) c.lineTo(B[0],B[1]); } c.stroke();
  polySd76P(c,[P(-26,-26),P(22,-26),P(22,30),P(-26,30)],{f:'#a0632b',st:'#5c3a1e',lw:3}); }
/* THÉOPHILE, bricoleur de nichoirs : chemise rouge, tablier de cuir, crayon sur l'oreille ; scier = 1 : il scie (va-et-vient de la main gauche à l'écran) ; sinon il tient la scie le long du corps */
function theophileSd76P(c,x,yBas,s,{T=0,scier=0,scie=true}={}){ const d=scier?20*Math.sin(T*7):0, a=scier?3.0:1.75, main=scier?[-160+Math.cos(a)*d,-250+Math.sin(a)*d]:[-70,-226];
  persoSd76P(c,x,yBas,s,{haut:'#c92a2a',bas:'#495057',tablier:'#a9744f',peau:'#e0ac69',cheveux:'#5c3a1e',coupe:'court',bottes:'#3b2314',brasG:[scier?[-110,-300]:[-90,-300],main]});
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.lineCap='round'; c.strokeStyle='#fcc419'; c.lineWidth=11; c.beginPath(); c.moveTo(22,-520); c.lineTo(66,-462); c.stroke();
  c.strokeStyle='#f783ac'; c.beginPath(); c.moveTo(20,-523); c.lineTo(24,-517); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(66,-462); c.lineTo(72,-454); c.stroke();
  c.restore(); if(scie) scieThSd76P(c,x,yBas,s,{T,scier}); }
/* sa scie et sa main (à dessiner APRÈS l'établi quand il scie : la lame passe sur la planche) */
function scieThSd76P(c,x,yBas,s,{T=0,scier=0}={}){ const d=scier?20*Math.sin(T*7):0, a=scier?3.0:1.75, main=scier?[-160+Math.cos(a)*d,-250+Math.sin(a)*d]:[-70,-226];
  c.save(); c.translate(x,yBas); c.scale(s,s); scieSd76P(c,main[0],main[1],a,scier?210:170); c.fillStyle='#e0ac69'; c.beginPath(); c.arc(main[0],main[1],15,0,7); c.fill(); c.restore(); }
/* L'ATELIER au fond du jardin : murs en planches, fenêtre sur le jardin (mésange sur l'appui, rouge-gorge sur la branche), étagère de nichoirs, établi et planche */
function atelierSd76P(c,T){ c.fillStyle='#d8a86a'; c.fillRect(-140,-60,1340,860); c.strokeStyle='rgba(120,70,30,.35)'; c.lineWidth=4; for(let x=-140;x<1200;x+=80){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,800); c.stroke(); }
  c.fillStyle='#a5d8ff'; c.fillRect(760,50,350,280); c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(760,250); c.quadraticCurveTo(930,190,1110,235); c.lineTo(1110,330); c.lineTo(760,330); c.closePath(); c.fill();
  c.fillStyle='#40c057'; for(const [x,y,r] of [[800,300,40],[870,310,34],[1070,290,46]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.strokeStyle='#6b3f1d'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(1112,150); c.quadraticCurveTo(1030,160,950,190); c.stroke(); c.fillStyle='#51cf66'; for(const [x,y] of [[1080,135],[1000,150],[960,205]]){ c.beginPath(); c.ellipse(x,y,20,10,.4,0,7); c.fill(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.strokeRect(760,50,350,280); c.fillStyle='#8a5a2b'; c.fillRect(740,326,390,22);
  rougegorgeSd76P(c,1015,176,1.25,-1); mesangeSd76P(c,870,326,1.35,1);
  c.fillStyle='#8a5a2b'; c.fillRect(-120,230,520,16);
  paveSd76P(c,[-95,230],32,3,2,1.5,{lw:3}); pyramideSd76P(c,[50,230],88,1,1.1,{lw:3}); bucheSd76P(c,[270,190],38,44,{trou:true});
  }
function etabliSd76P(c){ c.fillStyle='#a0632b'; c.fillRect(-140,470,920,24); c.fillStyle='#6b3f1d'; c.fillRect(-140,494,920,44); for(const x of [-70,700]) c.fillRect(x,538,40,220);
  polySd76P(c,[[80,470],[400,470],[440,436],[120,436]],{f:'#f3d19e',st:'#a0632b',lw:3});
  c.save(); c.strokeStyle='#495057'; c.lineWidth=2.5; c.setLineDash([]); for(const [a,b,w] of [[.12,.2,.3],[.5,.2,.3]]){ const P=(u,v)=>[80+u*320+v*40,470-v*34]; const q=[P(a,b),P(a+w,b),P(a+w,b+.6),P(a,b+.6)]; c.beginPath(); q.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke(); } c.restore(); }

FILMS['faces-solide']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.915, '01-pave':11.255, '02-pareilles':12.375, '03-cylindre':12.1, '04-question':20.095, '04b-reponse':15.685, '05-question':14.46, '05b-reponse':12.96, '06-appris':10.065, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['faces-solide'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:52px!important;line-height:1.08;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), JA='#ffd43b';
  const finTitre=m0('Théophile')-.08, tNi=m0('nichoirs'), tMe=m0('mésanges'), tRg=m0('rouges-gorges'), tFa=m0('face');
  /* 01 : le pavé droit s'ouvre ; 6 faces, des rectangles */
  const aPa=m1('pavé'), aSi=m1('Six'), aRe=m1('rectangles');
  /* 02 : les faces pareilles, deux par deux */
  const bPa=m2('pareille'), bDe=m2('derrière'), bPs=m2('pareilles'), bDr=m2('droite'), bAu=m2('aussi'), bDs=m2('dessous'), bDx=m2('deux');
  /* 03 : la bûche creuse = un cylindre */
  const cBu=m3('bûche'), cCy=m3('cylindre'), cDe=m3('deux'), cFa=m3('faces'), cPl=m3('plates'), cDi=m3('disques'), cTo=m3('tour'), cSu=m3('surface');
  /* Q1 : la mangeoire en pyramide */
  const dMa=mq1('mangeoire'), dPy=mq1('pyramide'), dFo=mq1('fond'), dCa=mq1('carré');
  /* R1 : le patron en étoile */
  const R1=w=>lettreT('04b-reponse',w), rep1=mr1('Le')-.12, eFo=mr1('fond'), eCa=mr1('carré'), eQu=mr1('quatre'), eTri=mr1('triangle'), e1=mr1('un',3), eCa2=mr1('carré',2), eEt=mr1('et',2), e4=mr1('quatre',2), eTr=mr1('triangles'), eB=R1('B'), eOu=mr1('oublie'), eTo=mr1('tomber'), eC=R1('C'), eFt=mr1('fait'), eTr2=mr1('triangle',2);
  /* Q2 : la bûche pleine */
  const fBu=mq2('bûche'), fCy=mq2('cylindre');
  /* R2 */
  const R2=w=>lettreT('05b-reponse',w), rep2=mr2('Un')-.12, gDi=mr2('disque'), gBo=mr2('bout'), g2=mr2('deux'), gFa=mr2('faces'), gPl=mr2('plates'), gA=R2('A'), gCo=mr2('compte'), gTo=mr2('tour'), gRo=mr2('roule'), gB=R2('B'), gOu=mr2('oublie'), gCa=mr2('caché'), gCt=mr2('côté');
  const tA1=mA("J'ouvre"), tA2=mA('nomme'), tA3=mA('roule');
  /* Le pavé du nichoir : 3 × 2 × 1,5 ; à l'écran s = 85 px, origine (−40, 470). Ses 6 faces s'envolent vers des cases à l'échelle 70 px :
     rangée 0 devant / derrière (3 × 2), rangée 1 gauche / droite (1,5 × 2), rangée 2 dessus / dessous (3 × 1,5) ; colonnes centrées en 505 et 760 */
  const O1=[-40,470], S1=85, S2=70, CX=[505,760], TOPS=[110,300,490];
  const FACES=[
    {n:'devant',p3:[[0,0,0],[3,0,0],[3,2,0],[0,2,0]],uv:[[0,0],[3,0],[3,2],[0,2]],w:3,h:2,r:0,k:0,col:'#ffc078',t:m1('devant')},
    {n:'derriere',p3:[[0,0,1.5],[3,0,1.5],[3,2,1.5],[0,2,1.5]],uv:[[0,0],[3,0],[3,2],[0,2]],w:3,h:2,r:0,k:1,col:'#ffc078',t:m1('derrière')},
    {n:'gauche',p3:[[0,0,0],[0,0,1.5],[0,2,1.5],[0,2,0]],uv:[[0,0],[1.5,0],[1.5,2],[0,2]],w:1.5,h:2,r:1,k:0,col:'#8ce99a',t:m1('deux')},
    {n:'droite',p3:[[3,0,0],[3,0,1.5],[3,2,1.5],[3,2,0]],uv:[[0,0],[1.5,0],[1.5,2],[0,2]],w:1.5,h:2,r:1,k:1,col:'#8ce99a',t:m1('côtés')},
    {n:'dessus',p3:[[0,2,0],[3,2,0],[3,2,1.5],[0,2,1.5]],uv:[[0,0],[3,0],[3,1.5],[0,1.5]],w:3,h:1.5,r:2,k:0,col:'#74c0fc',t:m1('dessus')},
    {n:'dessous',p3:[[0,0,0],[3,0,0],[3,0,1.5],[0,0,1.5]],uv:[[0,0],[3,0],[3,1.5],[0,1.5]],w:3,h:1.5,r:2,k:1,col:'#74c0fc',t:m1('dessous')}];
  const caseF=(f,dx=0)=>{ const x0=CX[f.k]-f.w*S2/2+dx, y0=TOPS[f.r]; return f.uv.map(([u,v])=>[x0+u*S2,y0+f.h*S2-v*S2]); };
  const planche=(c,P,col,l=0)=>{ polySd76P(c,P,{f:col,st:'#343a40',lw:4}); if(l>0) polySd76P(c,P,{f:null,st:`rgba(255,212,59,${Math.min(1,l)})`,lw:12}); };
  /* Le patron de la pyramide (a = 1, h = 1,1) : carré de 110 px, triangles de hauteur 110 × √(1,1² + 0,5²) ≈ 133 px, centre (200, 215) */
  const NQ=110, NT=110*Math.sqrt(1.1*1.1+.25), NC=[200,215];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les faces d’un solide',470,52,58,ORANGE);
      apprisSd76P(c,T,1,-30,140,['j’ouvre le solide','dans ma tête'],tA1,{taille:58,coul:'#ffc078'});
      apprisSd76P(c,T,2,-30,340,['je nomme la forme','de chaque face'],tA2,{taille:58,coul:'#8ce99a'});
      apprisSd76P(c,T,3,-30,540,['surface courbe :','pas une face plate'],tA3,{taille:58,coul:'#74c0fc'});
      if(T<tA3){ const l=lu(T,tA2,.5); paveSd76P(c,[830,470],62,3,2,1.5,{lum:{devant:l,dessus:l,droite:l}}); }
      else { const dx=60*easeSd76P(lu(T,tA3,1.4)); bucheSd76P(c,[840+dx,480],90,110,{rot:dx/90,lumTour:lu(T,tA3)}); } }
    else if(T>=rep2){ /* 2 faces plates : un disque à chaque bout ; le tour roule */
      const dx=110*easeSd76P(lu(T,gRo-.6,1.4));
      bucheSd76P(c,[150+dx,330],105,130,{rot:dx/105,lumAv:T<gA?lu(T,gDi):0,lumAr:T<gA?lu(T,gBo):lu(T,gCa),lumTour:T>=gTo&&T<gB?lu(T,gTo):0});
      ligneTA(c,T,215,475,[['2',g2,JA],['faces',gFa],['plates',gPl]],70,{maxW:560});
      piegeTA(c,T,'A',-54,575,['le tour roule :','il n’est pas plat'],gA,gCo,gRo+.3,{taille:50});
      piegeTA(c,T,'B',-54,680,['le disque caché'],gB,gOu,gCt+.3,{taille:50}); }
    else if(T>=q2){ /* la bûche pleine : un cylindre */
      theophileSd76P(c,30,700,.55,{T});
      bucheSd76P(c,[230,480],115,140,{});
      et(c,T,fCy,'un cylindre',300,110,54,BLEU); }
    else if(T>=rep1){ /* la pyramide s'ouvre en étoile : 1 carré + 4 triangles */
      const [x,y]=NC, h=NQ/2, sq=[[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]];
      planche(c,sq,'#ffe8cc',T<eQu?lu(T,eCa):0);
      if(T>=eFo) ecrire(c,'fond',x,y+2,40,'#5c3a1e');
      [[0,1,[0,-1]],[1,2,[1,0]],[2,3,[0,1]],[3,0,[-1,0]]].forEach(([i,j,v],k)=>{ const u=easeSd76P(lu(T,eQu+k*.3,.5)); if(u<=0) return; const m=[(sq[i][0]+sq[j][0])/2,(sq[i][1]+sq[j][1])/2];
        planche(c,[sq[i],sq[j],[m[0]+v[0]*NT*u,m[1]+v[1]*NT*u]],'#ffc078',T>=eTri&&T<e1?lu(T,eTri):0); });
      ligneTA(c,T,215,455,[['1',e1],['carré',eCa2],['+',eEt,JA],['4',e4],['triangles',eTr]],66,{maxW:560});
      piegeTA(c,T,'B',-54,545,['le fond oublié'],eB,eOu,eTo+.3,{taille:50});
      piegeTA(c,T,'C',-54,645,['le fond n’est pas','un triangle'],eC,eFt,eTr2+.3,{taille:50}); }
    else if(T>=q1){ /* la mangeoire en pyramide à base carrée */
      theophileSd76P(c,30,700,.55,{T});
      pyramideSd76P(c,[180,530],220,1,1.1,{lum:{fond:lu(T,dFo)}});
      et(c,T,dPy,'une pyramide',300,110,54,BLEU);
      et(c,T,dCa,'un fond carré',330,640,52,VERT); }
    else if(T>=l3){ /* la bûche creuse des chouettes : un cylindre */
      bucheSd76P(c,[170,470],140,190,{trou:true,lumAv:T<cTo?lu(T,cDe):0,lumAr:T<cTo?lu(T,cFa):0,lumTour:lu(T,cTo)});
      c.save(); c.beginPath(); c.rect(120,40,300,222); c.clip(); hulotteSd76P(c,265,212,62); c.restore(); /* elle sort du trou (centre du trou ≈ (265, 260)) */
      et(c,T,cBu,'une bûche creuse',270,62,52,ORANGE);
      et(c,T,cCy,'un cylindre',830,90,56,BLEU);
      if(T>=cDi) for(const x of [700,960]){ const z=Math.min(1.06,zoom(T,cDi,.4)); c.save(); c.translate(x,320); c.scale(z,z); c.fillStyle='#f1c27d'; c.strokeStyle='#3b2314'; c.lineWidth=5; c.beginPath(); c.arc(0,0,110,0,7); c.fill(); c.stroke(); c.strokeStyle='#c08a4a'; c.lineWidth=3; for(const k of [.3,.6]){ c.beginPath(); c.arc(0,0,110*k,0,7); c.stroke(); } c.restore(); }
      et(c,T,cPl,'2 faces plates',830,500,54,VERT);
      et(c,T,cDi,'des disques',830,590,52,VERT);
      et(c,T,cSu,'une surface courbe',230,665,52,ROSE,1); }
    else if(T>=l2){ /* les faces pareilles, deux par deux */
      const dx=-460*easeSd76P(lu(T,l2,.7));
      const pr=f=>{ const tr=[bPa,bPs,bAu][f.r]; return easeSd76P(lu(T,tr,.6))-easeSd76P(lu(T,tr+1.5,.6)); };
      FACES.forEach(f=>planche(c,caseF(f,dx-(f.k?pr(f):0)*(CX[1]-CX[0])),f.col));
      FACES.forEach(f=>{ if(!f.k&&pr(f)>.9) polySd76P(c,caseF(f,dx),{st:'#ffd43b',lw:10}); }); /* superposées : elles se recouvrent exactement */
      et(c,T,bDe,'devant = derrière',670,180,50,ORANGE);
      et(c,T,bDr,'gauche = droite',670,370,50,VERT);
      et(c,T,bDs,'dessus = dessous',670,543,50,BLEU);
      if(T>=bDx) for(const y of [180,370,543]) ecrire(c,'× 2',1045,y,84*Math.min(1.08,zoom(T,bDx,.35)),JA); }
    else if(T>=l1){ /* le pavé droit s'ouvre, face après face */
      const lum={}; FACES.forEach(f=>{ lum[f.n]=T>=f.t-.15&&T<f.t+.9?1:0; });
      paveSd76P(c,O1,S1,3,2,1.5,{lum});
      et(c,T,aPa,'un pavé droit',110,540,52,BLEU);
      FACES.forEach(f=>{ if(T<f.t) return; const u=easeSd76P(lu(T,f.t,.8)), A=f.p3.map(p=>pjSd76P(O1,S1,...p)), B=caseF(f); planche(c,A.map((a,i)=>[a[0]+(B[i][0]-a[0])*u,a[1]+(B[i][1]-a[1])*u]),f.col,u<1?1:(T>=aRe?lu(T,aRe):0)); });
      if(T<aRe) et(c,T,aSi,'6 faces',110,652,56,ORANGE); else et(c,T,aRe,'6 rectangles',110,652,56,ORANGE,1); }
    else { /* l'accroche : l'atelier au fond du jardin */
      atelierSd76P(c,T);
      theophileSd76P(c,560,700,1,{T,scier:1,scie:false});
      etabliSd76P(c); scieThSd76P(c,560,700,1,{T,scier:1});
      et(c,T,finTitre+.08,'Théophile',560,96,58,BLEU);
      et(c,T,tNi,'des nichoirs',140,305,52,ORANGE);
      et(c,T,tMe,'une mésange',880,405,50,BLEU);
      et(c,T,tRg,'un rouge-gorge',955,42,46,ROSE);
      et(c,T,tFa,'chaque face',230,620,54,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Quelles pièces',mq1('Quelles'),mq1('pièces')),ph('Théophile doit-il',mq1('Théophile'),mq1('doit-il')),ph(`scier${NBSP}?`,mq1('scier'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['1 carré et 4 triangles','un',2],['4 triangles','quatre',2],['5 triangles','cinq']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('1 carré et 4 triangles',e1,eCa2,eEt,e4,eTr)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien a-t-elle',mq2('Combien'),mq2('a-t-elle')),ph(`de faces plates${NBSP}?`,mq2('de'),mq2('faces'),mq2('plates'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['3','trois'],['1','une',2],['2','deux']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('2 faces plates',g2,gFa,gPl)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+9.4,'Les faces<br>d’un solide');
  return { clips,FIN,titre:"Les nichoirs du bricoleur de nichoirs",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
