/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 63 : « Les commandes du directeur de zoo » (micro probleme_verifier), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-verifier-resultat-paysage.json.
   Basile, directeur de zoo, cravate à rayures ; ses girafes. 34 × 4 = 136, j'arrondis : 30 × 4 = 120, tout près ; 250 billets, 85 vendus, 335 ? impossible ; 250 − 85 = 165 et 165 + 85 = 250.
   Q1 : 6 caisses de 48 kg, sans poser → C 288 (A : 48 + 6 ; B : retenue mal placée). Q2 : 200 repas, 75 + 60 donnés, le stagiaire répond 135 → A il a oublié une étape (200 − 135 = 65).
   Dans la voix, « Et B » et « Et C » sont un seul mot horodaté : instants lus avec motX. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd63P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd63P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd63P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* BASILE, le directeur de zoo : chemise bleu ciel, CRAVATE À RAYURES, pantalon gris foncé, cheveux poivre et sel ; planchette = un porte-bloc dans la main gauche. Hauteur ≈ 510 × s */
function basilePd63P(c,x,yBas,s,{brasG=null,brasD=null,planchette=false,crayon=null}={}){
  const G=brasG||(planchette?[[-86,-300],[-40,-300]]:null);
  persoPd63P(c,x,yBas,s,{haut:'#a5d8ff',bas:'#343a40',bottes:'#1a1a1a',peau:'#f1c27d',cheveux:'#868e96',brasG:G,brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-20,-404); c.lineTo(0,-384); c.lineTo(20,-404); c.closePath(); c.fill();
  c.save(); c.beginPath(); c.moveTo(-9,-396); c.lineTo(9,-396); c.lineTo(15,-270); c.lineTo(0,-248); c.lineTo(-15,-270); c.closePath(); c.fillStyle='#c92a2a'; c.fill(); c.clip(); c.strokeStyle='#ffd43b'; c.lineWidth=7; for(let k=-420;k<-240;k+=22){ c.beginPath(); c.moveTo(-20,k); c.lineTo(20,k+22); c.stroke(); } c.restore();
  c.fillStyle='#a61e1e'; c.beginPath(); c.moveTo(-11,-404); c.lineTo(11,-404); c.lineTo(8,-390); c.lineTo(-8,-390); c.closePath(); c.fill();
  if(planchette){ const [hx,hy]=G[1]; c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(hx-10,hy-70,86,110,6); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(hx-2,hy-58,70,90); c.fillStyle='#adb5bd'; c.fillRect(hx+18,hy-76,30,14); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(hx+6,hy-40+k*18); c.lineTo(hx+58,hy-40+k*18); c.stroke(); } }
  if(crayon){ const [a,b,cx2,cy2]=crayon; c.strokeStyle='#fab005'; c.lineWidth=9; c.lineCap='butt'; c.beginPath(); c.moveTo(a,b); c.lineTo(cx2,cy2); c.stroke(); c.fillStyle='#f1c27d'; const ang=Math.atan2(cy2-b,cx2-a); c.save(); c.translate(cx2,cy2); c.rotate(ang); c.beginPath(); c.moveTo(0,-5); c.lineTo(14,0); c.lineTo(0,5); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }
/* Les TACHES de girafe sur un chemin déjà tracé (clip) */
function tachesPd63P(c,x0,y0,x1,y1,r){ c.fillStyle='#b5651d'; for(let x=x0;x<x1;x+=r*2.3) for(let y=y0;y<y1;y+=r*2.1){ const dx=((x*7+y*3)%11)/11*r*.6, dy=((x*5+y*13)%7)/7*r*.5; c.beginPath(); c.moveTo(x+dx-r*.8,y+dy-r*.5); c.lineTo(x+dx+r*.3,y+dy-r*.9); c.lineTo(x+dx+r*.9,y+dy); c.lineTo(x+dx+r*.2,y+dy+r*.8); c.lineTo(x+dx-r*.9,y+dy+r*.4); c.closePath(); c.fill(); } }
/* La TÊTE d'une girafe, museau vers la gauche ou la droite (sens), (hx, hy) le centre du crâne, s ; langue = 0 à 1 (sortie) */
function teteGirafePd63P(c,hx,hy,s,sens=-1,langue=0){ c.save(); c.translate(hx,hy); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const J='#f4c542', LB='#8a5a2b';
  c.strokeStyle='#c08a4a'; c.lineWidth=9; for(const a of [-14,10]){ c.beginPath(); c.moveTo(a,-30); c.lineTo(a-6,-72); c.stroke(); c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(a-6,-74,9,0,7); c.fill(); }
  c.fillStyle=J; c.strokeStyle=LB; c.lineWidth=3; c.beginPath(); c.ellipse(-34,-24,24,10,-.5,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,46,36,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(30,-26); c.quadraticCurveTo(96,-14,104,18); c.quadraticCurveTo(100,44,62,40); c.quadraticCurveTo(30,36,20,28); c.closePath(); c.fill(); c.stroke();
  if(langue>0){ c.strokeStyle='#5f3dc4'; c.lineWidth=10; c.beginPath(); c.moveTo(96,30); c.quadraticCurveTo(96+40*langue,44+10*langue,96+66*langue,30+24*langue); c.stroke(); }
  c.fillStyle='#d9a441'; c.beginPath(); c.ellipse(84,22,22,18,0,0,7); c.fill(); c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(96,12,4,6,.4,0,7); c.fill();
  c.fillStyle='#b5651d'; for(const [a,b,r] of [[-20,4,8],[4,20,6],[-8,-16,6]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(22,-6,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(24,-8,2.2,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=2.5; for(const k of [-.6,-.2,.2]){ c.beginPath(); c.moveTo(22+Math.cos(k-1.5)*8,-6+Math.sin(k-1.5)*8); c.lineTo(22+Math.cos(k-1.5)*14,-6+Math.sin(k-1.5)*14); c.stroke(); } c.restore(); }
/* Une GIRAFE entière, de profil : (x, yBas) le sol, s ; sens = 1 tête à droite. Hauteur ≈ 560 × s, longueur ≈ 300 × s */
function girafePd63P(c,x,yBas,s,{sens=1}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const J='#f4c542', LB='#8a5a2b';
  c.fillStyle='#e0b23a'; for(const a of [-70,52]){ c.beginPath(); c.roundRect(a,-262,18,262,8); c.fill(); }
  c.strokeStyle=LB; c.lineWidth=5; c.beginPath(); c.moveTo(-108,-250); c.lineTo(-128,-170); c.stroke(); c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(-128,-166,7,13,0,0,7); c.fill();
  c.save(); c.beginPath(); c.ellipse(0,-262,112,58,-.08,0,7); c.moveTo(56,-300); c.lineTo(132,-500); c.lineTo(176,-486); c.lineTo(100,-236); c.closePath(); c.fillStyle=J; c.fill(); c.clip(); tachesPd63P(c,-120,-520,190,-200,17); c.restore();
  c.strokeStyle=LB; c.lineWidth=3; c.beginPath(); c.ellipse(0,-262,112,58,-.08,0,7); c.stroke(); c.fillStyle='#8a5a2b'; for(let k=0;k<7;k++){ c.beginPath(); c.arc(74+k*13,-322-k*30,6,0,7); c.fill(); }
  c.fillStyle=J; c.strokeStyle=LB; for(const a of [-50,72]){ c.beginPath(); c.roundRect(a,-250,20,250,8); c.fill(); c.stroke(); } c.fillStyle='#5c3a1e'; for(const a of [-70,52,-50,72]){ c.beginPath(); c.roundRect(a-1,-14,22,14,4); c.fill(); }
  c.restore(); teteGirafePd63P(c,x+sens*168*s,yBas-516*s,s*.85,sens); }
/* Le BUREAU de Basile : mur, grande fenêtre sur l'enclos des girafes (x0, y0, x1, y1), plateau du bureau à yB */
function bureauPd63P(c,T,x0,y0,x1,y1,yB){ c.fillStyle='#ead9b9'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d9c49b'; for(let x=-120;x<1180;x+=60) c.fillRect(x,-60,4,860);
  c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip(); c.fillStyle='#a5d8ff'; c.fillRect(x0,y0,x1-x0,y1-y0); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x1-70,y0+70,36,0,7); c.fill();
  c.fillStyle='#c5a35c'; c.fillRect(x0,y1-150,x1-x0,150); c.fillStyle='#2b8a3e'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; for(const a of [x0+120,x1-140]){ c.beginPath(); c.moveTo(a,y1-120); c.lineTo(a,y1-230); c.stroke(); c.beginPath(); c.ellipse(a,y1-240,90,26,0,0,7); c.fill(); }
  girafePd63P(c,x0+300,y1-50,.42,{sens:1}); c.strokeStyle='#8a5a2b'; c.lineWidth=6; for(const yy of [y1-80,y1-40]){ c.beginPath(); c.moveTo(x0,yy); c.lineTo(x1,yy); c.stroke(); } for(let a=x0+20;a<x1;a+=70){ c.beginPath(); c.moveTo(a,y1-100); c.lineTo(a,y1-20); c.stroke(); } c.restore();
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.strokeRect(x0,y0,x1-x0,y1-y0); c.lineWidth=10; c.beginPath(); c.moveTo((x0+x1)/2,y0); c.lineTo((x0+x1)/2,y0+40); c.stroke(); c.fillStyle='#f1f3f5'; c.fillRect(x0-24,y1+4,x1-x0+48,20);
  c.fillStyle='#8a5a2b'; c.fillRect(-140,yB,1340,40); c.fillStyle='#6b4423'; c.fillRect(-140,yB+40,1340,300); c.fillStyle='#5c3a1e'; c.fillRect(-140,yB+40,1340,6); }
/* Une FEUILLE de papier posée, (x, y) le centre, angle */
function papierPd63P(c,x,y,a,w=150){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.moveTo(-w/2+14,-w*.16); c.lineTo(w/2-14,-w*.16); c.lineTo(w/2,0); c.lineTo(-w/2,0); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-w*.4,-w*.04*k); c.lineTo(w*.4,-w*.04*k); c.stroke(); } c.restore(); }
/* Une BOTTE DE FEUILLAGE (le repas d'une girafe) : (x, yBas), s */
function fagotPd63P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2f9e44'; for(const [a,b,r] of [[-26,-40,22],[0,-56,26],[26,-40,22],[-12,-24,20],[14,-22,20]]){ c.beginPath(); c.ellipse(a,b,r,r*.7,.3,0,7); c.fill(); } c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-14); c.lineTo(30,-14); c.stroke(); c.restore(); }
/* Une CAISSE de carottes : (x, yBas), w */
function caissePd63P(c,x,yBas,w,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); const h=w*.62;
  for(let i=0;i<6;i++){ const a=-w*.36+i*w*.144; c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(a+4,-h-34,5,14,.3,0,7); c.ellipse(a-4,-h-32,5,14,-.3,0,7); c.fill(); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(a-11,-h+6); c.lineTo(a+11,-h+6); c.lineTo(a,-h-24); c.closePath(); c.fill(); }
  c.fillStyle='#d9a441'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let k=0;k<3;k++){ c.beginPath(); c.rect(-w/2,-h+k*h/3,w,h/3-3); c.fill(); c.stroke(); } c.restore(); }
/* Un BILLET d'entrée du zoo : (x, y) le centre, w */
function billetPd63P(c,x,y,w,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-w*.28,w,w*.56,6); c.fill(); c.stroke(); c.setLineDash([5,5]); c.beginPath(); c.moveTo(w*.22,-w*.28); c.lineTo(w*.22,w*.28); c.stroke(); c.setLineDash([]); c.fillStyle='#e67700'; c.beginPath(); c.arc(-w*.12,0,w*.12,0,7); c.fill(); c.restore(); }
/* Un SINGE (tête) et un PERROQUET, pour les repas */
function singePd63P(c,x,y,r){ c.save(); c.translate(x,y); c.scale(r/40,r/40); c.fillStyle='#8a5a35'; for(const a of [-40,40]){ c.beginPath(); c.arc(a,0,16,0,7); c.fill(); } c.beginPath(); c.arc(0,-4,38,0,7); c.fill(); c.fillStyle='#f1c27d'; c.beginPath(); c.ellipse(0,6,26,24,0,0,7); c.fill(); for(const a of [-40,40]){ c.beginPath(); c.arc(a,0,8,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-10,-2,4.5,0,7); c.arc(10,-2,4.5,0,7); c.fill(); c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.arc(0,14,9,.2*Math.PI,.8*Math.PI); c.stroke(); c.restore(); }
function perroquetPd63P(c,x,y,r){ c.save(); c.translate(x,y); c.scale(r/40,r/40); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-10,20); c.lineTo(-30,56); c.lineTo(4,30); c.closePath(); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(0,8,24,32,.2,0,7); c.fill(); c.beginPath(); c.arc(6,-24,20,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(-6,10,12,22,.3,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(14,-26,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(15,-26,3.5,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(22,-20); c.quadraticCurveTo(38,-18,30,-4); c.lineTo(22,-10); c.closePath(); c.fill(); c.restore(); }
/* Un SEAU de repas : (x, yBas), w */
function seauPd63P(c,x,yBas,w){ c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-w*.8); c.lineTo(x+w/2,yBas-w*.8); c.lineTo(x+w*.4,yBas); c.lineTo(x-w*.4,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.ellipse(x,yBas-w*.8,w/2,w*.12,0,Math.PI,0); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x-w*.15,yBas-w*.86,w*.1,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,yBas-w*.8,w*.5,Math.PI,0); c.stroke(); c.restore(); }
/* La BULLE de parole : rectangle (x0, y0, x1, y1), pointe vers (px, py) */
function bullePd63P(c,x0,y0,x1,y1,px,py){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,22); c.fill(); c.stroke(); const m=(x0+x1)/2; c.beginPath(); c.moveTo(m-26,y1-2); c.lineTo(px,py); c.lineTo(m+8,y1-2); c.closePath(); c.fill(); c.beginPath(); c.moveTo(m-26,y1); c.lineTo(px,py); c.lineTo(m+8,y1); c.stroke(); c.restore(); }
/* Le STAGIAIRE : polo vert du zoo, casquette ; Hauteur ≈ 530 × s */
function stagiairePd63P(c,x,yBas,s){ persoPd63P(c,x,yBas,s,{haut:'#2b8a3e',bas:'#c5a35c',bottes:'#5c3a1e',peau:'#8d5524',cheveux:'#1a1008',brasD:[[92,-300],[96,-380]]}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.arc(0,-484,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-486,54,10,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(10,-370,40,26,5); c.fill(); c.fillStyle='#2b8a3e'; c.fillRect(16,-362,28,5); c.restore(); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille ; une CROIX rouge */
function cochePd63P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }
function croixPd63P(c,T,t,x,y,s){ if(T<t) return; c.save(); barreTA(c,x-s/2,y-s/2,x+s/2,y+s/2,(T-t)/.3,s*.16); barreTA(c,x+s/2,y-s/2,x-s/2,y+s/2,(T-t-.3)/.3,s*.16); c.restore(); }
/* Un BLOC du schéma en barres, qui pousse de gauche à droite à t ; txt écrit dedans à tTxt */
function blocPd63P(c,T,t,x0,x1,y,h,coul,txt,{tTxt=t,coulTxt='#212529',taille=58}={}){ if(T<t) return; const u=Math.min(1,(T-t)/.4); c.save(); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,Math.max(1,(x1-x0)*u),h,10); c.fill(); c.stroke();
  if(txt&&u>=1&&T>=tTxt) ecrire(c,txt,(x0+x1)/2,y+h/2+2,taille*Math.min(1.08,zoom(T,tTxt,.35)),coulTxt); c.restore(); }

FILMS['verifier-resultat']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.675, '01-arrondir':15.735, '02-bon-sens':12.625, '03-contraire':13.585, '04-question':21.27, '04b-reponse':17.655, '05-question':25.415, '05b-reponse':16.66, '06-appris':11.115, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['verifier-resultat'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const motX=(clip,w)=>{ const m=window.CUES['verifier-resultat'][clip].find(x=>x[1]===w); if(!m) throw new Error(clip+' : '+w); return A[clip]+m[0]; };
  const finTitre=m0('Basile')-.08, tBa=m0('Basile'), tDi=m0('directeur'), tCo=m0('commande'), tNo=m0('nourriture'), tEr=m0('erreur'), tGi=m0('girafes'), tFa=m0('faim');
  const a4=m1('Quatre'), a34=m1('trente-quatre'), aCh=m1('chacune'), aTr=m1('trouve'), a136=m1('trente-six'), aEs=m1('Est-ce'), aAr=m1("J'arrondis"), a30=m1('trente'), aFo=m1('fois'), a4b=m1('quatre',2), a120=m1('cent',2), a136b=m1('Cent',3), aTo=m1('tout'), aPo=m1('possible',2);
  const b250=m2('Deux'), b85=m2('quatre-vingt-cinq'), bVe=m2('vendus'), bRe=m2('resterait'), b335=m2('trois'), bIm=m2('Impossible'), bMo=m2('moins');
  const c250=m3('Deux'), cMo=m3('moins'), c85=m3('quatre-vingt-cinq'), c165=m3('cent',2), cVe=m3('vérifie'), c165b=m3('cent',3), cPl=m3('plus'), c85b=m3('quatre-vingt-cinq',2), c250b=m3('deux',2), cJu=m3('juste');
  const q6=mq1('six'), q48=mq1('quarante-huit'), qSa=mq1('Sans');
  const r48=mr1('Quarante-huit'), rPr=mr1('presque'), r50=mr1('cinquante'), r50b=mr1('Cinquante'), rF=mr1('fois'), r6=mr1('six'), r300=mr1('trois'), r288=mr1('deux'), rPres=mr1('près'), rA=lettreT('04b-reponse','A'), rPe=mr1('petit'), rAd=mr1('additionne'), rB=motX('04b-reponse','Et B'), rEn=mr1('énorme'), rRe=mr1('retenue');
  const s200=mq2('deux'), s75=mq2('soixante-quinze'), s60=mq2('soixante'), sRe=mq2('reste-t-il'), sSt=mq2('stagiaire'), s135=mq2('cent');
  const u135=mr2('Cent'), uDo=mr2('donnés'), uEn=mr2('enlever'), u200=mr2('deux'), u65=mr2('soixante-cinq'), uB=lettreT('05b-reponse','B'), uOu=mr2('oublie'), uQu=mr2('question'), uC=motX('05b-reponse','Et C'), uTr=mr2('trompe'), uEg=mr2('égaux');
  const tA1=mA("J'arrondis"), tA2=mA('Je'), tA3=mA('Et'), rep1=r48-.12, rep2=u135-.12;
  const GRIS='#5c636a';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'vérifier un résultat',520,62,60,ORANGE); apprisPd63P(c,T,1,-10,200,['j’arrondis :',`est-ce possible${NBSP}?`],tA1,{taille:62,coul:'#74c0fc'});
      apprisPd63P(c,T,2,-10,400,['je vérifie avec le contraire'],tA2,{taille:62,coul:'#ffc078'});
      apprisPd63P(c,T,3,-10,530,['je relis la question'],tA3,{taille:62,coul:'#8ce99a'}); basilePd63P(c,1030,710,.4,{planchette:true}); }
    else if(T>=rep2){ /* 75 + 60 = 135 donnés ; 200 − 135 = 65 */
      ligneTA(c,T,215,72,[['75',u135-.3],['+',u135-.3,J],['60',u135-.3],['=',u135-.05],['135',u135]],90,{maxW:560});
      et(c,T,uDo,'les repas donnés',215,175,50,ROSE);
      ligneTA(c,T,215,285,[['200',u200],['−',u200,J],['135',u200],['=',u65-.05],['65',u65,OK]],90,{maxW:560});
      piegeTA(c,T,'B',-54,445,['ce n’est pas',`ce qui reste${NBSP}!`],uB,uOu,uQu+.3,{taille:54}); piegeTA(c,T,'C',-54,610,['aucun groupe égal'],uC,uTr,uEg+.3,{taille:54}); }
    else if(T>=q2){ /* 200 repas : 75 aux singes, 60 aux oiseaux ; le stagiaire répond 135 */
      if(T>=s200){ seauPd63P(c,-40,100,60); et(c,T,s200,'200 repas',200,62,52,BLEU); }
      if(T>=s75){ singePd63P(c,-40,150,32); et(c,T,s75,'75 aux singes',230,150,48,ORANGE); }
      if(T>=s60){ perroquetPd63P(c,-40,235,30); et(c,T,s60,'60 aux oiseaux',236,235,48,VERT); }
      et(c,T,sRe,`il en reste${NBSP}?`,215,318,50,ROSE);
      basilePd63P(c,30,712,.55,{planchette:true}); stagiairePd63P(c,300,712,.5);
      if(T>=sSt) et(c,T,sSt,'le stagiaire',300,405,46,VERT);
      if(T>=s135){ bullePd63P(c,380,452,505,530,335,490); ecrire(c,'135',442,491,60*Math.min(1.08,zoom(T,s135,.35)),'#212529'); } }
    else if(T>=rep1){ /* 48 ≈ 50 ; 50 × 6 = 300 ; 288 ✔ */
      ligneTA(c,T,215,72,[['48',r48],['≈',rPr,J],['50',r50]],100,{maxW:560});
      ligneTA(c,T,215,190,[['50',r50b],['×',rF,J],['6',r6],['=',r300-.05],['300',r300]],100,{maxW:560});
      const X=ligneTA(c,T,170,305,[['288',r288,OK]],100); cochePd63P(c,T,rPres,X[0][1]+60,298,70);
      piegeTA(c,T,'A',-54,450,['48 + 6 = 54',`bien trop petit${NBSP}!`],rA,rA+.3,rAd+.4,{taille:52}); piegeTA(c,T,'B',-54,615,[`2${NBSP}448 : énorme`,'retenue mal placée'],rB,rEn,rRe+.3,{taille:52}); }
    else if(T>=q1){ /* 6 caisses de 48 kg de carottes */
      for(let i=0;i<6;i++){ const t=q6+i*.1; if(T>=q6) caissePd63P(c,-20+(i%3)*150,265+Math.floor(i/3)*165,128,zoom(T,t,.3)); }
      et(c,T,q6,'6 caisses',60,62,50,BLEU); et(c,T,q48,`de 48${NBSP}kg`,370,62,50,ORANGE);
      et(c,T,qSa,`sans poser${NBSP}!`,150,540,54,ROSE,1); basilePd63P(c,440,710,.62,{planchette:true}); }
    else if(T>=q1-.1){ }
    else if(T>=l3){ /* 250 − 85 = 165 ; 165 + 85 = 250 */
      ligneTA(c,T,520,150,[['250',c250],['−',cMo,J],['85',c85],['=',c165-.05],['165',c165]],116);
      et(c,T,cVe,'je vérifie avec le contraire',520,300,56,BLEU);
      const X=ligneTA(c,T,480,450,[['165',c165b],['+',cPl,J],['85',c85b],['=',c250b-.05],['250',c250b,OK]],116);
      if(T>=cJu){ cochePd63P(c,T,cJu,X[4][1]+70,440,90); et(c,T,cJu,`c’est juste${NBSP}!`,520,610,58,VERT,1); } }
    else if(T>=l2){ /* 250 billets, 85 vendus : il en reste 335 ? impossible */
      if(T>=b250){ billetPd63P(c,30,195,96,-.15); billetPd63P(c,40,330,96,.12); }
      blocPd63P(c,T,b250,110,710,150,92,GRIS,`250 billets`,{coulTxt:'#fff'});
      blocPd63P(c,T,b85,110,314,284,92,'#ff8787','85'); et(c,T,bVe,'vendus',212,436,48,ROSE);
      if(T>=b335){ blocPd63P(c,T,b335,314,1118,284,92,'#ffa8a8',''); if(T>=b335+.4) ecrire(c,`335${NBSP}?`,860,332,58*Math.min(1.08,zoom(T,b335+.4,.35)),'#212529'); c.save(); c.setLineDash([14,10]); c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(710,130); c.lineTo(710,400); c.stroke(); c.restore(); et(c,T,bRe,'il en resterait', 716,436,48,ORANGE); }
      if(T>=bIm){ croixPd63P(c,T,bIm,1040,330,90); et(c,T,bIm,`impossible${NBSP}!`,330,560,60,ROSE,1); }
      et(c,T,bMo,'moins qu’au départ',520,665,54,VERT); }
    else if(T>=l1){ /* 4 girafes × 34 kg ; j'arrondis 30 × 4 = 120 ; 136 tout près */
      for(let i=0;i<4;i++) if(T>=a4+i*.1){ girafePd63P(c,40+i*150,330,.38,{sens:1}); }
      if(T>=a34) for(let i=0;i<4;i++) fagotPd63P(c,119+i*150,330,.65);
      et(c,T,a4,'4 girafes',870,90,54,BLEU); et(c,T,a34,`34${NBSP}kg chacune`,870,200,54,VERT);
      ligneTA(c,T,250,430,[['34',aTr],['×',aTr,J],['4',aTr],['=',a136-.05],['136',a136]],90,{maxW:520}); et(c,T,aEs,`est-ce possible${NBSP}?`,250,545,52,ORANGE);
      ligneTA(c,T,800,430,[['34',aAr],['≈',aAr,J],['30',a30]],90); ligneTA(c,T,800,545,[['30',a30],['×',aFo,J],['4',a4b],['=',a120-.05],['120',a120]],90,{maxW:520});
      const X=ligneTA(c,T,470,660,[['136',a136b,OK],[':',aTo,'#ced4da'],['tout près',aTo,OK]],80); cochePd63P(c,T,aPo,X[2][1]+56,652,64); }
    else { /* l'accroche : le bureau de Basile, la girafe passe la tête par la fenêtre */
      const yB=560; bureauPd63P(c,T,520,40,1110,470,yB);
      basilePd63P(c,280,840,.95,{brasG:[[-96,-320],[-70,-384]],brasD:[[96,-320],[80,-388]],crayon:[80,-392,124,-452]});
      c.fillStyle='#8a5a2b'; c.fillRect(-140,yB,1340,40); c.fillStyle='#6b4423'; c.fillRect(-140,yB+40,1340,300); c.fillStyle='#5c3a1e'; c.fillRect(-140,yB+40,1340,6); papierPd63P(c,250,yB,0,180); papierPd63P(c,420,yB,0,140);
      const bal=Math.sin(T*1.6)*8, lg=Math.max(0,Math.sin(T*2.4-1.2));
      c.save(); c.beginPath(); c.rect(520,40,590,430); c.rect(400,200,120,200); c.clip();
      c.strokeStyle='#f4c542'; c.lineWidth=70; c.lineCap='butt'; c.beginPath(); c.moveTo(900,520); c.quadraticCurveTo(840,330,640,318+bal); c.stroke();
      c.beginPath(); c.moveTo(935,520); c.quadraticCurveTo(875,300,640,354+bal); c.lineTo(640,282+bal); c.quadraticCurveTo(805,360,865,520); c.closePath(); c.clip(); tachesPd63P(c,620,240,960,540,20); c.restore();
      c.fillStyle='#f1f3f5'; c.fillRect(496,474,638,20);
      teteGirafePd63P(c,600,318+bal,1.3,-1,lg);
      et(c,T,tBa,'Basile',220,70,58,BLEU); et(c,T,tDi,'directeur de zoo',230,170,54,VERT);
      et(c,T,tNo,'la nourriture',230,270,52,ORANGE);
      if(T<tFa) et(c,T,tEr,'une erreur de calcul…',800,650,54,ROSE); else et(c,T,tFa,`les girafes ont faim${NBSP}!`,800,650,54,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Quel résultat',mq1('quel'),mq1('résultat')),ph(`est possible${NBSP}?`,mq1('est'),mq1('possible'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`54${NBSP}kg`,'cinquante-quatre'],[`2${NBSP}448${NBSP}kg`,'deux'],[`288${NBSP}kg`,'deux',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`288${NBSP}kg`,r288)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Qu’en penses-tu${NBSP}?`,mq2("Qu'en"),mq2('penses-tu'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Il a oublié une étape','il',2],['Son résultat est juste','son'],['Il fallait multiplier','il',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`il en reste 65${NBSP}!`,mr2('il',2),mr2('en'),mr2('reste'),u65)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tGi,'Vérifier<br>un résultat');
  return { clips,FIN,titre:"Les commandes du directeur de zoo",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
