/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 67 : « Les biberons du soigneur d'animaux sauvages » (micro duree_probleme), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-probleme-durees-paysage.json.
   Ismaël, soigneur dans un centre de soins pour animaux sauvages (polo vert, tablier, GANTS bleus). La LIGNE DU TEMPS passe toujours par l'heure pile :
   9 h 40 + 20 min = 10 h 00, + 15 min = 10 h 15 ; 10 h 15 → 11 h 00 = 60 − 15 = 45 min ; 15 h 20 − 20 min = 15 h 00, − 10 min = 14 h 50 (on RECULE, arcs roses).
   Q1 : pansement du hérisson, 14 h 45 + 40 min → C 15 h 25 (A 14 h 85, B 14 h 05). Q2 : opération de la buse, 8 h 50 → 10 h 10 → B 1 h 20 min (A 2 h 40, C 20 min).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd67P). Avancer = arcs orange ; reculer = arcs roses.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd67P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd67P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* L'HORLOGE dont les CHIFFRES restent lisibles : horlogeDO, puis chaque chiffre redessiné PAR-DESSUS les aiguilles, sur un petit disque du fond
   (un petit disque du fond sous le chiffre que montre la grande aiguille : elle passe SOUS ce chiffre), avec les nombres qui brillent (nb), puis le bouchon central. Mêmes réglages que horlogeDO. */
function horlogePd67P(c,x,y,r,o={}){ horlogeDO(c,x,y,r,o); const z=o.z??1, nombres=o.nombres||'tous'; if(z<=0||nombres==='aucun') return; const k=Math.min(1.12,z), nb=o.nb||{}, fond=o.fond||'#fffdf5';
  c.save(); c.translate(x,y); c.scale(k,k); const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11], tf=Math.round(r*(nombres==='quarts'?.26:.2));
  const vm=(o.vis&&o.vis.m!=null)?o.vis.m:1, gm=vm<=0?null:(o.h!=null?(((o.h*60+(o.m||0))%60)/5):(o.nm??null));
  c.font=`800 ${tf}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(const n of nums){ const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, l=Math.min(1,nb[n]||0);
    if(gm!==null&&Math.abs(((gm-n)%12+18)%12-6)<.6){ c.fillStyle=fond; c.beginPath(); c.arc(px,py,r*(nombres==='quarts'?.17:.13),0,7); c.fill(); }
    if(l>.05){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(String(n),px,py+r*.01); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
const NBPd67P=' ', AVPd67P='#e8590c', REPd67P='#c2255c';
/* « 9 h 40 », « 10 h 00 » ; « 35 min » ; « 1 h 20 min » (espaces insécables) */
const HPd67P=(h,m=0)=>`${h}${NBPd67P}h${NBPd67P}${String(m).padStart(2,'0')}`, MINPd67P=m=>`${m}${NBPd67P}min`, HMPd67P=(h,m)=>`${h}${NBPd67P}h${NBPd67P}${m}${NBPd67P}min`;
/* La FICHE DE SOINS (panneau clair où l'on trace la ligne du temps) : coin (x, y), w, h ; une pince en haut */
function fichePd67P(c,x,y,w,h){ c.save(); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x+7,y+8,w,h,18); c.fill(); c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x+40,y-12,100,26,8); c.fill(); c.stroke(); c.restore(); }
/* Un BOND sur la ligne du temps (hauteur y) : arc de a vers b qui se trace de t0 à t1 (vers la droite = j'avance, vers la gauche = je recule) ; txt écrit au-dessus à tTxt */
function bondPd67P(c,T,y,a,b,t0,t1,txt,tTxt,coul,taille=44){ const u=entreE(T,t0,t1); if(u<=0) return; const cx=(a+b)/2, rx=Math.abs(b-a)/2, ry=Math.min(110,rx*.55);
  c.save(); c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); if(a<b) c.ellipse(cx,y-10,rx,ry,0,Math.PI,Math.PI+Math.PI*u); else c.ellipse(cx,y-10,rx,ry,0,2*Math.PI,2*Math.PI-Math.PI*u,true); c.stroke();
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(b,y-4); c.lineTo(b-13,y-28); c.lineTo(b+13,y-28); c.closePath(); c.fill(); }
  if(txt&&T>=tTxt) ecrire(c,txt,cx,y-10-ry-12-taille*.5,taille*Math.min(1.08,zoom(T,tTxt,.35)),coul); c.restore(); }
/* Une heure écrite sous un trait de la ligne (même style que friseDO), quand on doit la placer plus bas : (x, y) le haut du texte */
function heureSousPd67P(c,txt,x,y,taille,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const s=Math.min(1.15,z)*(1+.15*lueur); c.scale(s,s); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-6,w+24,taille*1.25,12); c.fill(); } c.fillStyle=lueur>.5?'#c92a2a':'#212529'; c.textAlign='center'; c.textBaseline='top'; c.fillText(txt,0,0); c.restore(); }
/* ISMAËL, le soigneur : polo vert, tablier avec une patte, GANTS bleus ; avant(c) dessine ce qu'il tient, sous ses gants */
function ismaelPd67P(c,x,yBas,s,o={}){ const {avant,...p}=o; persoPd67P(c,x,yBas,s,{haut:'#2f9e44',bas:'#6b4f3a',tablier:'#d9a066',peau:'#a0673c',cheveux:'#1a1008',coupe:'court',bottes:'#495057',...p});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,-262,13,11,0,0,7); c.fill(); for(const [a,b] of [[-14,-283],[-5,-290],[5,-290],[14,-283]]){ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); } c.restore();
  if(avant) avant(c);
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; const G=p.brasG||[[-92,-290],[-58,-236]], D=p.brasD||[[92,-290],[62,-240]];
  for(const [co,ma] of [G,D]){ c.strokeStyle='#4dabf7'; c.lineWidth=24; c.beginPath(); c.moveTo(co[0]+(ma[0]-co[0])*.45,co[1]+(ma[1]-co[1])*.45); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle='#4dabf7'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.arc(ma[0],ma[1],18,0,7); c.fill(); c.stroke(); }
  c.restore(); }
/* Le VÉTÉRINAIRE : blouse blanche, stéthoscope, mallette */
function vetoPd67P(c,x,yBas,s){ persoPd67P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#1864ab',peau:'#f1c27d',cheveux:'#868e96',coupe:'court',bottes:'#343a40'}); c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-215,124,85,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-400); c.lineTo(0,-135); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,-410); c.quadraticCurveTo(-44,-330,-4,-298); c.moveTo(24,-410); c.quadraticCurveTo(44,-330,4,-298); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(0,-292,13,0,7); c.fill(); c.stroke();
  c.fillStyle='#6b3f1d'; c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.roundRect(40,-232,84,60,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(66,-232); c.lineTo(68,-246); c.lineTo(96,-246); c.lineTo(98,-232); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(76,-214,12,26); c.fillRect(69,-207,26,12); c.restore(); }
/* Un BIBERON tenu à la main (hx, hy), la tétine en (tx, ty) ; ep = l'épaisseur */
function biberonPd67P(c,hx,hy,tx,ty,ep){ const L=Math.hypot(tx-hx,ty-hy); c.save(); c.translate(hx,hy); c.rotate(Math.atan2(ty-hy,tx-hx)); c.lineWidth=Math.max(1.5,ep*.07);
  c.fillStyle='#e7f5ff'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(-ep*.9,-ep/2,L-ep*.2,ep,ep*.3); c.fill(); c.stroke();
  c.fillStyle='#fffdf0'; c.beginPath(); c.roundRect(-ep*.85,-ep*.05,L-ep*.3,ep*.5,ep*.2); c.fill(); c.strokeStyle='#adb5bd'; for(let k=1;k<4;k++){ const xx=-ep*.9+k*(L-ep*.2)/4; c.beginPath(); c.moveTo(xx,-ep/2); c.lineTo(xx,-ep*.2); c.stroke(); }
  c.fillStyle='#4dabf7'; c.strokeStyle='#1971c2'; c.beginPath(); c.roundRect(L-ep*1.15,-ep*.62,ep*.42,ep*1.24,3); c.fill(); c.stroke();
  c.fillStyle='#f4c27a'; c.strokeStyle='#b07a2c'; c.beginPath(); c.moveTo(L-ep*.75,-ep*.32); c.quadraticCurveTo(L-ep*.1,-ep*.36,L,0); c.quadraticCurveTo(L-ep*.1,ep*.36,L-ep*.75,ep*.32); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le FAON, de profil, tête levée : (x, yBas) les sabots, s (largeur ≈ 250 s, hauteur ≈ 290 s) ; sens = 1 regarde à droite ; la bouche est en (145 s, −224 s) */
function faonPd67P(c,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round'; const BR='#c8823f', BF='#7a4a1e';
  c.strokeStyle='#9c5f2a'; c.lineWidth=13; c.beginPath(); c.moveTo(-52,-130); c.lineTo(-60,-64); c.lineTo(-50,-6); c.moveTo(48,-130); c.lineTo(54,-6); c.stroke();
  c.fillStyle='#3b2314'; for(const a of [-50,54]){ c.beginPath(); c.ellipse(a,-4,9,5,0,0,7); c.fill(); }
  c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.ellipse(-92,-164,12,20,-.6,0,7); c.fill(); c.stroke(); c.fillStyle='#fff8ec'; c.beginPath(); c.ellipse(-96,-158,6,12,-.6,0,7); c.fill();
  c.strokeStyle=BR; c.lineWidth=38; c.beginPath(); c.moveTo(60,-160); c.lineTo(96,-226); c.stroke();
  c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.ellipse(0,-152,94,42,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f4dcb4'; c.beginPath(); c.ellipse(8,-124,62,12,0,0,7); c.fill();
  c.fillStyle='#fff8ec'; for(const [a,b] of [[-55,-170],[-30,-178],[-5,-181],[20,-177],[45,-170],[-42,-150],[-16,-157],[10,-156],[34,-152],[-66,-150]]){ c.beginPath(); c.ellipse(a,b,5.5,4.5,0,0,7); c.fill(); }
  c.strokeStyle=BR; c.lineWidth=15; c.beginPath(); c.moveTo(-40,-128); c.lineTo(-48,-64); c.lineTo(-36,-6); c.moveTo(64,-124); c.lineTo(68,-6); c.stroke();
  c.fillStyle='#3b2314'; for(const a of [-36,68]){ c.beginPath(); c.ellipse(a,-4,10,5.5,0,0,7); c.fill(); }
  c.save(); c.translate(102,-240); c.rotate(.25); c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3;
  for(const [a,b,r] of [[-22,-26,-.75],[-6,-30,-.2]]){ c.fillStyle=BR; c.beginPath(); c.ellipse(a,b,10,27,r,0,7); c.fill(); c.stroke(); c.fillStyle='#f7c6c7'; c.beginPath(); c.ellipse(a,b+2,5,18,r,0,7); c.fill(); }
  c.fillStyle=BR; c.beginPath(); c.ellipse(0,0,34,25,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e8c39a'; c.beginPath(); c.ellipse(30,6,18,13,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(45,2,6,5,0,0,7); c.fill();
  c.beginPath(); c.arc(4,-6,6.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(6,-8,2.2,0,7); c.fill(); c.restore(); c.restore(); }
/* Le HÉRISSON, de profil : (x, yBas), s (largeur ≈ 200 s, hauteur ≈ 110 s) ; sens = 1 regarde à droite ; bande = un pansement blanc autour du corps (0 → 1) */
function herissonPd67P(c,x,yBas,s,sens=1,{bande=0}={}){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round';
  c.fillStyle='#8d6e52'; for(const a of [-44,26]){ c.beginPath(); c.ellipse(a,-4,13,6,0,0,7); c.fill(); }
  const dos=()=>{ c.beginPath(); c.moveTo(-96,-8); const N=30; for(let i=0;i<=N;i++){ const a=Math.PI*(1.02+.9*i/N), R=i%2?96:76; c.lineTo(-8+Math.cos(a)*R,-30+Math.sin(a)*R*.82); } c.lineTo(50,-12); c.closePath(); };
  c.fillStyle='#5c4033'; c.strokeStyle='#3b2a1e'; c.lineWidth=3; dos(); c.fill(); c.stroke();
  c.strokeStyle='#a07c5a'; c.lineWidth=3; for(let i=1;i<9;i++){ const a=Math.PI*(1.1+.75*i/9); c.beginPath(); c.moveTo(-8+Math.cos(a)*30,-30+Math.sin(a)*24); c.lineTo(-8+Math.cos(a)*66,-30+Math.sin(a)*54); c.stroke(); }
  if(bande>0){ c.save(); dos(); c.clip(); c.globalAlpha=Math.min(1,bande); c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(-110,-58); c.quadraticCurveTo(-20,-74,60,-52); c.lineTo(60,-24); c.quadraticCurveTo(-20,-44,-110,-28); c.closePath(); c.fill(); c.stroke(); for(const k of [-80,-50,-20,10]){ c.beginPath(); c.moveTo(k,-62+Math.abs(k+20)*.08); c.lineTo(k+8,-34+Math.abs(k+20)*.08); c.stroke(); } c.restore(); }
  c.fillStyle='#d8b48a'; c.strokeStyle='#8d6e52'; c.lineWidth=3; c.beginPath(); c.ellipse(48,-32,40,30,-.1,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(72,-48); c.quadraticCurveTo(96,-40,106,-30); c.quadraticCurveTo(94,-18,72,-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(106,-30,7,0,7); c.fill(); c.beginPath(); c.arc(62,-42,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(64,-44,2,0,7); c.fill();
  c.fillStyle='#c49a6c'; c.beginPath(); c.arc(38,-60,8,0,7); c.fill(); c.restore(); }
/* La CHOUETTE, de face : (x, yBas) les pattes, s (hauteur ≈ 230 s, largeur ≈ 170 s) ; bandage sur l'aile gauche */
function chouettePd67P(c,x,yBas,s,{bandage=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const BR='#a47148', BF='#5a3a22';
  c.strokeStyle='#6c757d'; c.lineWidth=5; for(const a of [-20,20]) for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(a,-10); c.lineTo(a+d,2); c.stroke(); }
  c.fillStyle='#7f5539'; c.strokeStyle=BF; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*60,-92,24,70,sg*-.15,0,7); c.fill(); c.stroke(); }
  c.fillStyle=BR; c.beginPath(); c.ellipse(0,-90,64,86,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ead9bb'; c.beginPath(); c.ellipse(0,-74,44,60,0,0,7); c.fill(); c.strokeStyle='#8d6e52'; c.lineWidth=3; for(const [a,b] of [[-20,-100],[0,-106],[20,-100],[-26,-74],[-6,-80],[14,-78],[-14,-52],[6,-54],[24,-60]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+2,b+12); c.stroke(); }
  c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.arc(0,-170,58,0,7); c.fill(); c.stroke();
  c.fillStyle='#f1e3c8'; c.strokeStyle='#c9a77c'; c.lineWidth=2.5; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*24,-166,31,0,7); c.fill(); c.stroke(); }
  for(const sg of [-1,1]){ c.fillStyle='#2b1d12'; c.beginPath(); c.arc(sg*23,-168,14,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*23+4,-173,4,0,7); c.fill(); c.strokeStyle='#5a3a22'; c.lineWidth=3; c.beginPath(); c.arc(sg*23,-168,17,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
  c.fillStyle='#e9c46a'; c.strokeStyle='#a07a2c'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-8,-156); c.lineTo(8,-156); c.lineTo(0,-136); c.closePath(); c.fill(); c.stroke();
  if(bandage){ c.save(); c.translate(-62,-96); c.rotate(.15); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-24,60,48,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-8); c.lineTo(30,-8); c.moveTo(-30,8); c.lineTo(30,8); c.stroke(); c.restore(); }
  c.restore(); }
/* La BUSE, perchée de profil : (x, yBas) les pattes, s (hauteur ≈ 215 s, largeur ≈ 130 s) ; sens = 1 regarde à droite */
function busePd67P(c,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#6f4e37'; c.strokeStyle='#3e2a17'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-70); c.lineTo(-58,8); c.lineTo(-28,14); c.lineTo(4,-58); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#d8c3a5'; c.lineWidth=4; for(const k of [.35,.6,.85]){ c.beginPath(); c.moveTo(-26-32*k,-70+78*k); c.lineTo(4-32*k,-58+72*k); c.stroke(); }
  c.strokeStyle='#f2c14e'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-44); c.lineTo(-2,-6); c.moveTo(16,-44); c.lineTo(18,-6); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=4; for(const a of [-2,18]){ c.beginPath(); c.moveTo(a-10,0); c.quadraticCurveTo(a,-8,a+12,0); c.stroke(); }
  c.fillStyle='#7a5230'; c.strokeStyle='#3e2a17'; c.lineWidth=3; c.beginPath(); c.ellipse(6,-100,48,70,-.18,0,7); c.fill(); c.stroke();
  c.fillStyle='#efe2c8'; c.beginPath(); c.ellipse(24,-102,28,54,-.18,0,7); c.fill(); c.fillStyle='#8b5e34'; for(const [a,b] of [[18,-128],[30,-118],[20,-104],[34,-96],[22,-82],[32,-70],[14,-90]]){ c.beginPath(); c.ellipse(a,b,3.5,6,0,0,7); c.fill(); }
  c.fillStyle='#5e3f24'; c.strokeStyle='#2f1f10'; c.beginPath(); c.ellipse(-8,-96,32,66,-.32,0,7); c.fill(); c.stroke(); c.strokeStyle='#8b6a48'; c.lineWidth=3; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(-30+k*12,-60+k*4); c.quadraticCurveTo(-20+k*10,-110,-6+k*8,-150); c.stroke(); }
  c.fillStyle='#7a5230'; c.strokeStyle='#3e2a17'; c.beginPath(); c.arc(30,-176,30,0,7); c.fill(); c.stroke(); c.fillStyle='#efe2c8'; c.beginPath(); c.ellipse(38,-164,14,9,0,0,7); c.fill();
  c.fillStyle='#f2c14e'; c.beginPath(); c.ellipse(55,-182,7,6,0,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(56,-188); c.quadraticCurveTo(76,-186,74,-170); c.quadraticCurveTo(70,-164,66,-170); c.quadraticCurveTo(62,-176,56,-176); c.closePath(); c.fill();
  c.fillStyle='#6b3a16'; c.beginPath(); c.arc(40,-184,6.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(41,-184,3.2,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(42,-186,1.5,0,7); c.fill();
  c.strokeStyle='#3e2a17'; c.lineWidth=4; c.beginPath(); c.moveTo(30,-192); c.lineTo(50,-192); c.stroke(); c.restore(); }
/* La TABLE DE SOINS en inox, une serviette dessus : de x0 à x1, plateau à y */
function tablePd67P(c,x0,x1,y){ c.save(); c.fillStyle='#adb5bd'; for(const a of [x0+30,x1-50]) c.fillRect(a,y+18,20,715-y); c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,20,6); c.fill(); c.stroke(); c.restore(); }
function serviettePd67P(c,x,y,w){ c.save(); c.fillStyle='#a5d8ff'; c.strokeStyle='#4dabf7'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-12,w,14,5); c.fill(); c.stroke(); c.restore(); }
/* Le biberon du faon : le faon à x, Ismaël à x + 200 k, les pieds à yB */
function sceneBibPd67P(c,x,yB,k){ const sF=.6*k, sI=.46*k, xI=x+200*k, hx=xI-98*sI, hy=yB-261*sI, tx=x+147*sF, ty=yB-224*sF;
  faonPd67P(c,x,yB,sF,1); ismaelPd67P(c,xI,yB,sI,{brasG:[[-100,-330],[-98,-261]],avant:c=>biberonPd67P(c,hx,hy,tx,ty,34*sI)}); }
/* La CLINIQUE (l'accroche) : mur, fenêtre sur la forêt, étagère, sol */
function cliniquePd67P(c,T){ c.fillStyle='#e6f4ea'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ced4da'; c.fillRect(-140,600,1340,200); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let x=-140;x<1200;x+=120){ c.beginPath(); c.moveTo(x,600); c.lineTo(x-60,730); c.stroke(); }
  c.fillStyle='#8ce99a'; c.fillRect(-140,588,1340,14);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(-70,60,280,230,8); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.fillRect(-60,70,260,210); c.fillStyle='#69db7c'; c.fillRect(-60,220,260,60);
  for(const [a,h] of [[-30,120],[40,150],[110,110],[170,140]]){ c.fillStyle='#795548'; c.fillRect(a-5,280-40,10,40); c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(a-34,250); c.lineTo(a,280-h-30); c.lineTo(a+34,250); c.closePath(); c.fill(); }
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(70,60); c.lineTo(70,290); c.moveTo(-70,175); c.lineTo(210,175); c.stroke();
  c.fillStyle='#b08968'; c.fillRect(740,100,400,16); for(const [a,h,col] of [[770,60,'#74c0fc'],[820,80,'#ffa8a8'],[880,50,'#ffe066'],[1080,70,'#b2f2bb']]){ c.fillStyle=col; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(a,100-h,38,h,8); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(a+6,100-h*.6,26,h*.3); } }
/* La caisse en carton du hérisson : de x0 à x1, bord haut à y */
function caissePd67P(c,x0,x1,y){ c.save(); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.rect(x0,y,x1-x0,710-y); c.fill(); c.stroke(); c.fillStyle='#e9c46a'; c.fillRect(x0+4,y-8,x1-x0-8,10); c.strokeStyle='#a0703c'; c.beginPath(); c.moveTo(x0+20,y+30); c.lineTo(x1-20,y+30); c.stroke(); c.restore(); }
/* Le perchoir de la chouette : barre à y, de x − 80 à x + 80 */
function perchoirPd67P(c,x,y){ c.save(); c.fillStyle='#8b5a2b'; c.strokeStyle='#4a2f1c'; c.lineWidth=4; c.beginPath(); c.rect(x-9,y,18,705-y); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-90,y-6,180,16,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,706,60,12,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* La BASSINE d'eau (le bain de la chouette) : centre x, bord à y, largeur w ; derriere = le fond d'eau, sinon le devant */
function bassinePd67P(c,x,y,w,derriere){ c.save(); if(derriere){ c.fillStyle='#a5d8ff'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,w/2,12,0,0,7); c.fill(); c.stroke(); }
  else { c.fillStyle='#4dabf7'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.lineTo(x+w*.4,y+58); c.lineTo(x-w*.4,y+58); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(x,y,w/2,8,0,0,Math.PI); c.fill(); } c.restore(); }
/* Des gouttes d'eau qui tombent autour de (x, y) */
function gouttesPd67P(c,T,x,y,r){ c.save(); c.fillStyle='#74c0fc'; for(let i=0;i<6;i++){ const ph=(T*.8+i/6)%1, a=x+Math.cos(i*2.1)*r, b=y+Math.sin(i*1.3)*r*.4+ph*70; c.globalAlpha=1-ph; c.beginPath(); c.moveTo(a,b-9); c.quadraticCurveTo(a+6,b,a,b+5); c.quadraticCurveTo(a-6,b,a,b-9); c.fill(); } c.restore(); }
/* La SERVIETTE tenue par Ismaël (main en hx, hy) */
function serviettePenduePd67P(c,hx,hy){ c.save(); c.fillStyle='#ffc9c9'; c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.roundRect(hx-26,hy-6,52,90,6); c.fill(); c.stroke(); c.strokeStyle='#ff8787'; for(const k of [20,30,70]){ c.beginPath(); c.moveTo(hx-26,hy+k); c.lineTo(hx+26,hy+k); c.stroke(); } c.restore(); }
/* Le rouleau de bande (pansement) dans une main, et la bande qui part vers (bx, by) */
function rouleauPd67P(c,hx,hy,bx,by){ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=12; c.beginPath(); c.moveTo(hx,hy); c.quadraticCurveTo((hx+bx)/2,Math.max(hy,by)+20,bx,by); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(hx,hy,18,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(hx,hy,6,0,7); c.stroke(); c.restore(); }

FILMS['probleme-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.095, '01-fin':14.18, '02-attente':10.915, '03-debut':15.01, '04-question':21.99, '04b-reponse':14.44, '05-question':18.66, '05b-reponse':14.705, '06-appris':9.625, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-durees'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:54px!important;line-height:1.08;min-height:92px;} #titre{font-size:48px!important;white-space:nowrap;}'; document.head.append(s2); }
  const H=HPd67P, MIN=MINPd67P, HM=HMPd67P, AV=AVPd67P, RE=REPd67P, FON='#343a40';
  const finTitre=m0('Ismaël')-.08, tSo=m0('soins'), tBl=m0('blessés'), tBe=m0('bébés'), tNa=m0('nature');
  const a9=m1('neuf'), a35=m1('trente-cinq'), aPile=m1('pile'), a20=m1('vingt'), a10=m1('dix'), aH=m1('heures',2), aEnc=m1('encore'), a15=m1('quinze'), aFin=m1('finit'), a1015=m1('dix',2);
  const bVe=m2('vétérinaire'), b11=m2('onze'), bCo=m2('Combien'), bDe=m2('dix'), b11b=m2('onze',2), b60=m2('soixante'), bMo=m2('moins'), b15=m2('quinze',2), b45=m2('quarante-cinq');
  const c1520=m3('quinze'), c30=m3('trente'), cQu=m3('Quand'), cRe=m3('recule'), c20=m3('vingt',2), c15=m3('quinze',2), cEn=m3('Encore'), c10=m3('dix'), c14=m3('quatorze');
  const d14=mq1('quatorze'), dPa=mq1('pansement'), d40=mq1('quarante'), dA2=mq1('À',2), dQu=mq1('quelle');
  const e15=mr1('Quinze'), eJu=mr1("jusqu'à"), e1500=mr1('quinze',2), eEnc=mr1('encore'), e25=mr1('vingt-cinq'), e1525=mr1('quinze',3), eA=lettreT('04b-reponse','A'), eOu=mr1('oublie'), eCh=mr1("d'heure"), eB=lettreT('04b-reponse','B'), eRe=mr1('recule'), eAv=mr1("d'avancer");
  const gOp=mq2("L'opération"), g8=mq2('huit'), g10=mq2('dix'), gCo=mq2('Combien');
  const h10=mr2('Dix'), hJu=mr2("jusqu'à"), h9=mr2('neuf'), hUne=mr2('une'), h1000=mr2('dix',2), hEnc=mr2('encore'), h10b=mr2('dix',3), hUne2=mr2('une',2), h20=mr2('vingt'), hA=lettreT('05b-reponse','A'), hSo=mr2('soustrait'), hOr=mr2('ordre'), hC=lettreT('05b-reponse','C'), hOu=mr2('oublie'), hEn=mr2('entière');
  const tA1=mA('Je'), tA2=mA('passe'), tA3=mA("J'avance"), tA4=mA('recule'), rep1=e15-.12, rep2=h10-.12;
  const zz=(T,t)=>zoom(T,t,.4);
  /* Les trois étiquettes de l'énoncé (questions) */
  const enonce=(c,T,l)=>l.forEach(([s,t,coul],i)=>et(c,T,t,s,200,70+i*90,50,coul));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'problèmes de durées',520,62,60,ORANGE);
      apprisPd67P(c,T,1,-30,180,['je dessine','une ligne du temps'],tA1,{taille:62});
      apprisPd67P(c,T,2,-30,370,['je passe toujours','par l’heure pile'],tA2,{taille:62,coul:'#ffd43b'});
      apprisPd67P(c,T,3,-30,560,['j’avance → la fin,'],tA3,{taille:62,coul:'#ffc078'}); if(T>=tA4) ecrire(c,'je recule → le début',36,560+62*1.3,62,'#faa2c1','left');
      sceneBibPd67P(c,820,700,1.05); }
    else if(T>=rep2){ /* 8 h 50 → 9 h 00 → 10 h 00 → 10 h 10 : 1 h 20 min */
      et(c,T,hJu,'par l’heure pile',215,60,50,ORANGE);
      fichePd67P(c,-88,122,612,318); const y=290;
      friseDO(c,-70,492,y,{taille:40,marques:[{x:-20,txt:' '},{x:85,txt:' ',z:zz(T,h9)},{x:350,txt:' ',z:zz(T,h1000)},{x:432,txt:' '}]});
      heureSousPd67P(c,H(8,50),-20,y+28,40); heureSousPd67P(c,H(9),85,y+82,40,{z:zz(T,h9),lueur:T>=h9?1:0}); heureSousPd67P(c,H(10),350,y+28,40,{z:zz(T,h1000),lueur:T>=h1000?1:0}); heureSousPd67P(c,H(10,10),432,y+82,40);
      bondPd67P(c,T,y,-20,85,h10,h9+.2,MIN(10),h10,AV,40); bondPd67P(c,T,y,85,350,hUne,h1000+.2,'1'+NBSP+'h',hUne,'#1c7ed6',40); bondPd67P(c,T,y,350,432,hEnc,h10b+.3,MIN(10),h10b,AV,40);
      ligneTA(c,T,215,490,[['=',hUne2],['1 h',hUne2,OK],['20 min',h20,OK]],90,{maxW:560});
      piegeTA(c,T,'A',-54,560,['10 − 8, et 50 − 10'],hA,hSo,hOr+.3,{taille:50,r:28});
      piegeTA(c,T,'C',-54,650,['l’heure entière','oubliée'],hC,hOu,hEn+.3,{taille:46,r:28}); }
    else if(T>=q2){ /* l'opération de la buse */
      enonce(c,T,[[`début${NBSP}: ${H(8,50)}`,g8,BLEU],[`fin${NBSP}: ${H(10,10)}`,g10,BLEU],[`durée${NBSP}: ?`,gCo,ROSE]]);
      ismaelPd67P(c,380,712,.6,{brasG:[[-118,-318],[-185,-250]]}); tablePd67P(c,-90,500,592); serviettePd67P(c,150,592,230); busePd67P(c,150,580,1.05,1);
      et(c,T,gOp,'opération',360,338,46,VERT); }
    else if(T>=rep1){ /* 14 h 45 → 15 h 00 → 15 h 25 */
      et(c,T,eJu,'par l’heure pile',215,60,50,ORANGE);
      fichePd67P(c,-88,122,612,290); const y=320, M=[{x:0,txt:H(14,45)}];
      M.push({x:160,txt:T>=e1500?H(15):' ',z:T>=e15?1:0,lueur:T>=e1500?1:0}); M.push({x:430,txt:T>=e1525?H(15,25):' ',z:T>=eEnc?1:0,lueur:T>=e1525?1:0});
      friseDO(c,-70,492,y,{taille:38,marques:M});
      bondPd67P(c,T,y,0,160,e15,e1500+.2,'+'+NBSP+MIN(15),e15,AV,40); bondPd67P(c,T,y,160,430,eEnc,e25+.3,'+'+NBSP+MIN(25),e25,AV,40);
      ligneTA(c,T,215,470,[['fin',e1525],['=',e1525],[H(15,25),e1525,OK]],84,{maxW:560});
      piegeTA(c,T,'A',-54,574,['après 59 min,','on change d’heure'],eA,eOu,eCh+.3,{taille:46,r:28});
      piegeTA(c,T,'B',-54,676,['il recule'],eB,eRe,eAv+.3,{taille:50,r:28}); }
    else if(T>=q1){ /* le pansement du hérisson */
      enonce(c,T,[[`début${NBSP}: ${H(14,45)}`,d14,BLEU],[`durée${NBSP}: ${MIN(40)}`,d40,BLEU],[`fin${NBSP}: ?`,dQu,ROSE]]);
      ismaelPd67P(c,380,712,.6,{brasG:[[-130,-320],[-205,-262]],brasD:[[60,-300],[-10,-262]],avant:c=>rouleauPd67P(c,374,555,190,540)}); tablePd67P(c,-90,500,592); serviettePd67P(c,160,592,250);
      herissonPd67P(c,150,590,1.3,-1,{bande:entreE(T,dPa,dPa+.6)});
      et(c,T,dPa,'pansement',150,400,46,VERT); }
    else if(T>=l3){ /* le bain de la chouette : on RECULE */
      bassinePd67P(c,80,262,190,true); chouettePd67P(c,80,290,.62); bassinePd67P(c,80,262,190,false); gouttesPd67P(c,T,80,180,70);
      ismaelPd67P(c,265,318,.46,{brasG:[[-110,-320],[-140,-268]],avant:c=>serviettePenduePd67P(c,265-140*.46,318-268*.46)});
      et(c,T,c1520,`fin du bain${NBSP}: ${H(15,20)}`,720,70,50,BLEU); et(c,T,c30,`bain${NBSP}: ${MIN(30)}`,720,160,50,BLEU); et(c,T,cQu,`début${NBSP}: ?`,720,250,50,ROSE);
      fichePd67P(c,-80,318,1200,392); const y=520, M=[{x:960,txt:H(15,20),z:zz(T,c1520)}];
      M.push({x:400,txt:T>=c15?H(15):' ',z:T>=c20?1:0,lueur:T>=c15?1:0}); M.push({x:120,txt:T>=c14?H(14,50):' ',z:T>=cEn?1:0,lueur:T>=c14?1:0});
      friseDO(c,-40,1090,y,{taille:46,u:entreE(T,l3,l3+.6),marques:M});
      if(T>=cQu&&T<c14) etiquetteME(c,'?',120,y+56,50,{z:zz(T,cQu),coul:ROSE,lueur:1});
      bondPd67P(c,T,y,960,400,c20,c20+.9,'−'+NBSP+MIN(20),c20,RE,46); bondPd67P(c,T,y,400,120,cEn,c10+.3,'−'+NBSP+MIN(10),c10,RE,46);
      if(T>=cRe) etiquetteME(c,'← je recule',680,655,48,{z:zz(T,cRe),coul:ROSE}); }
    else if(T>=l2){ /* 10 h 15 → 11 h 00 : 60 − 15 = 45 min */
      ismaelPd67P(c,60,300,.46);
      horlogePd67P(c,300,163,120,{h:11,m:0,z:zz(T,b11)}); /* 11 h 00 : petite aiguille (bleue) sur le 11, grande (rouge) sur le 12 */
      if(T>=bVe) vetoPd67P(c,1000,300,.46);
      et(c,T,bVe,'le vétérinaire',690,70,52,VERT); et(c,T,bCo,`attente${NBSP}: ?`,690,190,52,ROSE);
      fichePd67P(c,-80,318,1200,292); const y=500;
      friseDO(c,-40,1090,y,{taille:46,u:entreE(T,l2,l2+.6),marques:[{x:100,txt:T>=bDe?H(10,15):' ',z:T>=bDe?zz(T,bDe):0},{x:940,txt:T>=b11b?H(11):' ',z:T>=b11b?zz(T,b11b):0,lueur:T>=b11b?1:0}]});
      bondPd67P(c,T,y,100,940,b60,b45,MIN(45),b45,AV,46);
      ligneTA(c,T,520,665,[['60',b60],['−',bMo,J],['15',b15],['=',b45-.05],[MIN(45),b45,OK]],90); }
    else if(T>=l1){ /* 9 h 40 + 20 min = 10 h 00 ; + 15 min = 10 h 15 */
      sceneBibPd67P(c,30,300,1);
      et(c,T,a9,`début${NBSP}: ${H(9,40)}`,720,70,52,BLEU); et(c,T,a35,`biberons${NBSP}: ${MIN(35)}`,720,165,52,BLEU); et(c,T,a1015,`fin${NBSP}: ${H(10,15)}`,720,258,52,VERT,1);
      fichePd67P(c,-80,318,1200,392); const y=520, M=[{x:60,txt:T>=a9?H(9,40):' ',z:T>=a9?1:0}];
      M.push({x:580,txt:T>=a10?H(10):' ',z:T>=aPile?zz(T,aPile):0,lueur:T>=a10?1:0}); M.push({x:970,txt:T>=a1015?H(10,15):' ',z:T>=aEnc?1:0,lueur:T>=a1015?1:0});
      friseDO(c,-40,1090,y,{taille:46,u:entreE(T,l1,l1+.6),marques:M});
      bondPd67P(c,T,y,60,580,a20,aH+.2,'+'+NBSP+MIN(20),a20,AV,46); bondPd67P(c,T,y,580,970,a15,a15+.8,'+'+NBSP+MIN(15),a15,AV,46);
      if(T>=aPile) etiquetteME(c,'l’heure pile',580,662,46,{z:zz(T,aPile),coul:ORANGE}); }
    else { /* l'accroche : la clinique */
      cliniquePd67P(c,T); perchoirPd67P(c,930,470); chouettePd67P(c,930,466,1.02);
      c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(330,694,190,22,0,0,7); c.fill();
      sceneBibPd67P(c,280,690,1.9);
      herissonPd67P(c,20,612,.95,1); caissePd67P(c,-80,125,598);
      et(c,T,tSo,'centre de soins',480,58,52,VERT); et(c,T,finTitre+.08,'Ismaël',590,165,56,BLEU);
      et(c,T,tBl,'les blessés',930,175,50,ROSE); et(c,T,tBe,'les bébés',360,312,50,ORANGE); et(c,T,tNa,'la nature',60,215,48,VERT); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`À quelle heure finit-il${NBSP}?`,dA2,dQu,mq1('heure'),mq1('finit-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[HPd67P(14,85),'quatre-vingt-cinq'],[HPd67P(14,5),'cinq'],[HPd67P(15,25),'vingt-cinq']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`fin${NBSP}: ${HPd67P(15,25)}`,e1525)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de temps',gCo,mq2('de'),mq2('temps')),ph(`dure-t-elle${NBSP}?`,mq2('dure-t-elle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[HMPd67P(2,40),'quarante'],[HMPd67P(1,20),'vingt'],[MINPd67P(20),'minutes']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`durée${NBSP}: ${HMPd67P(1,20)}`,h20)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,m1('finit')+.6,'Problèmes<br>de durées');
  return { clips,FIN,titre:"Les biberons du soigneur d'animaux sauvages",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
