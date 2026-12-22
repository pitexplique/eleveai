/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 61 : « Le théâtre du marionnettiste » (micro probleme_plusieurs_etapes), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-plusieurs-etapes-paysage.json.
   Séraphin, marionnettiste (gilet vert à boutons dorés, béret, croix de bois et fils). 4 rangées de 25 chaises, 18 vides : 1. 4 × 25 = 100 chaises ; 2. 100 − 18 = 82 spectateurs.
   Q1 : 3 marionnettes à 45 € + 1 rideau à 12 € → A 147 € (B : une seule marionnette ; C : 3 rideaux aussi).
   Q2 : 96 + 84 programmes imprimés, 125 donnés → B 55 (A : arrêté à l'étape 1 ; C : tout ajouté).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd61P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd61P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd61P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function bustePd61P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSPd61P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXPd61P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVPd61P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : minePd61P(i) */
const minePd61P=i=>({haut:HAUTSPd61P[(i*3)%7],peau:PEAUXPd61P[(i*2)%5],cheveux:CHEVPd61P[(i*4+1)%5]});
/* SÉRAPHIN, le marionnettiste : chemise blanche, gilet vert à boutons dorés, nœud rouge, béret, moustache grise.
   bras : 'deux' (les deux mains levées, croix en main), 'droit' (la main droite levée), 'montre' (la main gauche tendue vers la gauche), 'bas'.
   Mains levées : (x ± 170 × s, yBas − 460 × s). */
function seraphinPd61P(c,x,yBas,s,bras='deux'){ const H=[[120,-400],[170,-460]], G=[[-120,-400],[-170,-460]];
  const o={haut:'#f8f9fa',bas:'#495057',peau:'#f1c27d',cheveux:'#adb5bd',coupe:'court',bottes:'#5c2d12'};
  if(bras==='deux'){ o.brasG=G; o.brasD=H; } else if(bras==='droit') o.brasD=H; else if(bras==='montre') o.brasG=[[-104,-330],[-160,-372]];
  persoPd61P(c,x,yBas,s,o); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  /* le gilet */
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2b'; c.lineWidth=4;
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*62,-372); c.quadraticCurveTo(sg*58,-400,sg*30,-404); c.lineTo(sg*6,-330); c.lineTo(sg*3,-206); c.lineTo(sg*58,-200); c.quadraticCurveTo(sg*66,-290,sg*62,-372); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#fcc419'; c.strokeStyle='#b07d00'; c.lineWidth=2; for(const y of [-306,-270,-234]){ c.beginPath(); c.arc(-10,y,7,0,7); c.fill(); c.stroke(); }
  /* le nœud rouge */
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(0,-404); c.lineTo(-22,-416); c.lineTo(-22,-392); c.closePath(); c.moveTo(0,-404); c.lineTo(22,-416); c.lineTo(22,-392); c.closePath(); c.fill(); c.beginPath(); c.arc(0,-404,6,0,7); c.fill();
  /* la moustache */
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-11,-449,13,5,-.25,0,7); c.ellipse(11,-449,13,5,.25,0,7); c.fill();
  /* le béret */
  c.fillStyle='#a61e4d'; c.strokeStyle='#5c0f2b'; c.lineWidth=3; c.beginPath(); c.ellipse(-4,-500,50,17,-.12,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-4,-512,5,0,7); c.fill();
  c.restore(); }
/* Une MARIONNETTE à fils, en bois : type 'loup', 'cochon' ou 'mouton' ; (x, yBas) les pieds, s (hauteur ≈ 265 × s) ;
   croix = [cx, cy] la croix de bois qui tient les fils (coordonnées du tableau) ; danse = 0 (immobile) à 1 ; ph = la phase */
function pantinPd61P(c,x,yBas,s,T,type,{croix=null,danse=1,ph=0}={}){
  const k=Math.sin(T*5+ph)*danse, lg=Math.max(0,k), ld=Math.max(0,-k), bob=6*Math.abs(k);
  const C={loup:{corps:'#868e96',jambe:'#6c757d',tete:'#868e96',bord:'#343a40'},cochon:{corps:'#faa2c1',jambe:'#f783ac',tete:'#faa2c1',bord:'#a61e4d'},mouton:{corps:'#f8f9fa',jambe:'#343a40',tete:'#495057',bord:'#495057'}}[type];
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const hy=-112-bob, J={g:[[-18,hy],[-24,-60-lg*34],[-22,-8-lg*30]],d:[[18,hy],[24,-60-ld*34],[22,-8-ld*30]]};
  const M={g:[[-36,-186-bob],[-62,-160-bob-lg*30],[-74,-128-bob-lg*66]],d:[[36,-186-bob],[62,-160-bob-ld*30],[74,-128-bob-ld*66]]}, hT=-266-bob;
  /* les fils */
  let cr=null; if(croix){ const a=Math.sin(T*5+ph)*.16*danse, lx=(croix[0]-x)/s, ly=(croix[1]-yBas)/s, co=Math.cos(a)*54, si=Math.sin(a)*54; cr={lx,ly,co,si};
    c.strokeStyle='rgba(241,243,245,.9)'; c.lineWidth=2.4; c.beginPath();
    c.moveTo(lx,ly); c.lineTo(0,hT); c.moveTo(lx-co,ly-si); c.lineTo(M.g[2][0],M.g[2][1]); c.moveTo(lx+co,ly+si); c.lineTo(M.d[2][0],M.d[2][1]);
    c.moveTo(lx-co*.5,ly-si*.5); c.lineTo(J.g[1][0],J.g[1][1]); c.moveTo(lx+co*.5,ly+si*.5); c.lineTo(J.d[1][0],J.d[1][1]); c.stroke(); }
  /* la queue */
  c.strokeStyle=type==='loup'?'#6c757d':type==='cochon'?'#f06595':'#dee2e6'; c.lineWidth=type==='loup'?16:6; c.beginPath();
  if(type==='cochon'){ c.arc(48,-128-bob,9,Math.PI,Math.PI*2.6); } else { c.moveTo(30,-118-bob); c.quadraticCurveTo(70,-110-bob,74,-150-bob); } c.stroke();
  /* les jambes et les bras, en bois articulé */
  const membre=(P,coul,ep)=>{ c.strokeStyle=coul; c.lineWidth=ep; c.beginPath(); c.moveTo(P[0][0],P[0][1]); c.lineTo(P[1][0],P[1][1]); c.lineTo(P[2][0],P[2][1]); c.stroke(); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=2; c.beginPath(); c.arc(P[1][0],P[1][1],7,0,7); c.fill(); c.stroke(); };
  for(const sg of ['g','d']){ membre(J[sg],C.jambe,17); c.fillStyle=type==='cochon'?'#862e9c':'#212529'; c.beginPath(); c.ellipse(J[sg][2][0]+(sg==='g'?-6:6),J[sg][2][1]+2,16,8,0,0,7); c.fill(); }
  /* le corps */
  c.fillStyle=C.corps; c.strokeStyle=C.bord; c.lineWidth=3; c.beginPath(); c.ellipse(0,-152-bob,40,50,0,0,7); c.fill(); c.stroke();
  if(type==='mouton'){ c.fillStyle='#fff'; for(const [a,b] of [[-26,-178],[0,-190],[26,-178],[-32,-148],[32,-148],[-22,-118],[0,-112],[22,-118]]){ c.beginPath(); c.arc(a,b-bob,15,0,7); c.fill(); c.stroke(); } }
  if(type==='cochon'){ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(-30,-170-bob,60,64,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-22,-170-bob); c.lineTo(-30,-198-bob); c.moveTo(22,-170-bob); c.lineTo(30,-198-bob); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(-18,-160-bob,4,0,7); c.arc(18,-160-bob,4,0,7); c.fill(); }
  if(type==='loup'){ c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(0,-146-bob,22,32,0,0,7); c.fill(); }
  for(const sg of ['g','d']){ membre(M[sg],type==='mouton'?'#f1f3f5':C.corps,15); c.fillStyle=type==='mouton'?'#343a40':C.tete; c.beginPath(); c.arc(M[sg][2][0],M[sg][2][1],9,0,7); c.fill(); }
  /* la tête */
  const hy2=-228-bob; c.lineWidth=3; c.strokeStyle=C.bord;
  if(type==='loup'){ c.fillStyle='#868e96'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*10,hy2-28); c.lineTo(sg*34,hy2-72); c.lineTo(sg*36,hy2-14); c.closePath(); c.fill(); c.stroke(); } }
  if(type==='cochon'){ c.fillStyle='#faa2c1'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*14,hy2-28); c.lineTo(sg*44,hy2-38); c.lineTo(sg*30,hy2-8); c.closePath(); c.fill(); c.stroke(); } }
  if(type==='mouton'){ c.fillStyle='#495057'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*40,hy2-4,16,8,sg*.3,0,7); c.fill(); } }
  c.fillStyle=C.tete; c.beginPath(); c.arc(0,hy2,34,0,7); c.fill(); c.stroke();
  if(type==='mouton'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; for(const a of [-16,0,16]){ c.beginPath(); c.arc(a,hy2-30,12,0,7); c.fill(); c.stroke(); } }
  if(type==='loup'){ c.fillStyle='#868e96'; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*26,hy2-6); c.lineTo(sg*48,hy2+18); c.lineTo(sg*22,hy2+18); c.closePath(); c.fill(); }
    c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-17,hy2+2); c.lineTo(17,hy2+2); c.quadraticCurveTo(15,hy2+44,9,hy2+52); c.quadraticCurveTo(0,hy2+58,-9,hy2+52); c.quadraticCurveTo(-15,hy2+44,-17,hy2+2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,hy2+46,10,7,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-3,hy2+44,2.5,0,7); c.fill();
    for(const sg of [-1,1]){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(sg*13,hy2-10,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*13,hy2-10,2.6,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,hy2+53); c.lineTo(0,hy2+58); c.moveTo(-8,hy2+62); c.quadraticCurveTo(0,hy2+56,8,hy2+62); c.stroke(); }
  if(type==='cochon'){ c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,hy2+10,16,11,0,0,7); c.fill(); c.stroke(); c.fillStyle='#a61e4d'; c.beginPath(); c.ellipse(-5,hy2+10,3,4.5,0,0,7); c.ellipse(5,hy2+10,3,4.5,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-13,hy2-10,4.5,0,7); c.arc(13,hy2-10,4.5,0,7); c.fill(); }
  if(type==='mouton'){ c.fillStyle='#fff'; c.beginPath(); c.arc(-12,hy2-6,6,0,7); c.arc(12,hy2-6,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-12,hy2-6,3,0,7); c.arc(12,hy2-6,3,0,7); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,hy2+16,9,6,0,0,7); c.fill(); }
  /* la croix de bois */
  if(cr){ const {lx,ly,co,si}=cr; c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.moveTo(lx-co,ly-si); c.lineTo(lx+co,ly+si); c.moveTo(lx+si*.5,ly-co*.5); c.lineTo(lx-si*.5,ly+co*.5); c.stroke();
    c.strokeStyle='#c08a4a'; c.lineWidth=6; c.beginPath(); c.moveTo(lx-co,ly-si); c.lineTo(lx+co,ly+si); c.stroke(); }
  c.restore(); }
/* Le petit THÉÂTRE : rideaux rouges, toile de fond peinte (ciel, collines, maison de paille), scène en planches, rampe de lumières */
function theatrePd61P(c,T){ c.fillStyle='#1a0f0a'; c.fillRect(-140,-60,1340,860);
  c.fillStyle='#74c0fc'; c.fillRect(20,60,1000,560); c.fillStyle='#fff'; for(const [a,b] of [[260,170],[700,140]]){ c.beginPath(); c.arc(a,b,30,0,7); c.arc(a+36,b-12,36,0,7); c.arc(a+76,b,28,0,7); c.fill(); }
  c.fillStyle='#69b34c'; c.beginPath(); c.moveTo(20,520); c.quadraticCurveTo(260,380,520,480); c.quadraticCurveTo(780,390,1020,470); c.lineTo(1020,620); c.lineTo(20,620); c.closePath(); c.fill();
  c.fillStyle='#e9c46a'; c.strokeStyle='#b07d00'; c.lineWidth=4; c.beginPath(); c.rect(840,430,110,90); c.fill(); c.stroke(); c.fillStyle='#f2c14e'; c.beginPath(); c.moveTo(822,436); c.lineTo(895,370); c.lineTo(968,436); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(880,470,30,50);
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(120,440,48,0,7); c.arc(150,400,40,0,7); c.fill(); c.fillStyle='#8a5a2b'; c.fillRect(118,470,18,60);
  c.fillStyle='#a0663a'; c.fillRect(-140,600,1340,200); c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=3; for(let y=625;y<720;y+=26){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); }
  c.fillStyle='#5c2d12'; c.fillRect(-140,712,1340,60); for(let x=-60;x<1140;x+=120){ c.fillStyle='rgba(255,236,153,.95)'; c.beginPath(); c.arc(x,712,12,Math.PI,0); c.fill(); }
  for(const sg of [-1,1]){ const x0=sg<0?-140:1180, x1=sg<0?60:980; c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x0,-60); c.lineTo(x1,-60); c.quadraticCurveTo(x1-sg*10,250,x1-sg*90,380); c.quadraticCurveTo(x1-sg*30,560,x1+sg*10,760); c.lineTo(x0,760); c.closePath(); c.fill();
    c.strokeStyle='#8f1d1d'; c.lineWidth=8; for(let i=1;i<4;i++){ const xx=x0+(x1-x0)*i/4; c.beginPath(); c.moveTo(xx,-60); c.quadraticCurveTo(xx-sg*6,250,xx-sg*40,380); c.quadraticCurveTo(xx-sg*16,560,xx,760); c.stroke(); }
    c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(x1-sg*95,380,26,14,0,0,7); c.fill(); }
  c.fillStyle='#a51111'; c.beginPath(); c.moveTo(-140,-60); c.lineTo(1200,-60); c.lineTo(1200,60); for(let x=1200;x>=-140;x-=67) c.quadraticCurveTo(x-33,104,x-67,60); c.closePath(); c.fill();
  c.strokeStyle='#fcc419'; c.lineWidth=6; c.beginPath(); c.moveTo(-140,52); c.lineTo(1200,52); c.stroke(); }
/* Un FAUTEUIL de théâtre rouge : (x, yb) le bas ; vide = une lueur jaune autour */
function fauteuilPd61P(c,x,yb,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,yb); c.scale(k,k);
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${lueur})`; c.lineWidth=5; c.beginPath(); c.roundRect(-22,-50,44,52,8); c.stroke(); }
  c.fillStyle='#c92a2a'; c.strokeStyle='#5c0f0f'; c.lineWidth=2; c.beginPath(); c.roundRect(-16,-46,32,32,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-18,-18,36,13,5); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(-15,-5,5,6); c.fillRect(10,-5,5,6); c.restore(); }
/* La SALLE : 4 rangées de 25 fauteuils ; les 18 vides */
const VIDESPd61P=new Set(Array.from({length:18},(_,i)=>(i*37+11)%100));
const rangYPd61P=r=>172+r*70, rangXPd61P=k=>-20+k*45;
function sallePd61P(c,T,tSieges,tGens,tVides,{brille=null}={}){ for(let r=0;r<4;r++) for(let k=0;k<25;k++){ const i=r*25+k, t=tSieges+r*.1+k*.012; if(T<t) continue; const x=rangXPd61P(k), yb=rangYPd61P(r), vide=VIDESPd61P.has(i);
    fauteuilPd61P(c,x,yb,{z:zoom(T,t,.25),lueur:vide&&T>=tVides?Math.min(1,(T-tVides)/.3):0});
    if(!vide){ const tg=tGens+i*.006; if(T>=tg) bustePd61P(c,x,yb-38,13,{...minePd61P(i),z:zoom(T,tg,.25)}); }
    if(brille!=null&&T>=brille&&T<brille+1.2){ c.strokeStyle=`rgba(116,192,252,${.9*(1-(T-brille)/1.2)})`; c.lineWidth=4; c.beginPath(); c.roundRect(x-21,yb-62,42,64,8); c.stroke(); } } }
/* Une PILE de programmes du spectacle : (x, y) le centre, w */
function programmesPd61P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineWidth=2.5;
  for(let i=3;i>=0;i--){ c.fillStyle=i?'#fff4e6':'#ffe8cc'; c.strokeStyle='#8a5a2b'; c.beginPath(); c.roundRect(-w/2+i*4,-w*.66-i*5,w,w*1.2,5); c.fill(); c.stroke(); }
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-w*.36,-w*.56,w*.72,w*.42,4); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-w*.35,w*.13,0,7); c.fill();
  c.fillStyle='#868e96'; for(let j=0;j<3;j++) c.fillRect(-w*.34,w*.0+j*w*.13,w*.68,w*.05); c.restore(); }
/* Un RIDEAU de théâtre, vendu : (x, y) le haut, w, h ; lambrequin à franges, deux pans retenus par des embrasses dorées */
function rideauPd61P(c,x,y,w,h,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round';
  for(const sg of [-1,1]){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(sg*w/2,0); c.lineTo(sg*w/2,h); c.lineTo(sg*w*.3,h); c.quadraticCurveTo(sg*w*.2,h*.66,sg*w*.36,h*.56); c.quadraticCurveTo(sg*w*.12,h*.4,0,h*.12); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#a51111'; c.lineWidth=3; c.beginPath(); c.moveTo(sg*w*.42,h*.2); c.lineTo(sg*w*.44,h*.95); c.stroke();
    c.fillStyle='#fcc419'; c.strokeStyle='#b07d00'; c.lineWidth=2; c.beginPath(); c.ellipse(sg*w*.4,h*.56,w*.13,6,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#b07d00'; c.strokeStyle='#5c3d00'; c.lineWidth=2; c.beginPath(); c.roundRect(-w/2-16,-14,w+32,8,4); c.fill(); c.stroke(); for(const sg of [-1,1]){ c.fillStyle='#fcc419'; c.beginPath(); c.arc(sg*(w/2+18),-10,7,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#a51111'; c.strokeStyle='#5c0f0f'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2-4,-4); c.lineTo(w/2+4,-4); c.lineTo(w/2+4,h*.16); for(let i=4;i>0;i--){ const xa=-w/2-4+(w+8)*i/4, xb=-w/2-4+(w+8)*(i-1)/4; c.quadraticCurveTo((xa+xb)/2,h*.3,xb,h*.16); } c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fcc419'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2-4,h*.06); c.lineTo(w/2+4,h*.06); c.stroke();
  c.restore(); }
/* Le PORTANT de bois du magasin : barre de x0 à x1 à la hauteur y, montants jusqu'à yB */
function portantPd61P(c,x0,x1,y,yB){ c.save(); c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2a10'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y-8,x1-x0,16,6); c.fill(); c.stroke();
  for(const x of [x0+8,x1-8]){ c.beginPath(); c.roundRect(x-7,y,14,yB-y,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-30,yB-8,60,14,6); c.fill(); c.stroke(); } c.restore(); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille */
function cochePd61P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }

FILMS['plusieurs-etapes']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.935, '01-cachee':11.71, '02-etape-1':4.46, '03-etape-2':10.515, '04-question':19.475, '04b-reponse':13.795, '05-question':21.7, '05b-reponse':14.94, '06-appris':10.18, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['plusieurs-etapes'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Séraphin')-.08, tMa=m0('marionnettiste'), tBo=m0('bois'), tFi=m0('fils'), tSp=m0('spectacle');
  const a4=m1('Quatre'), aRa=m1('rangées'), a25=m1('vingt-cinq'), aCh=m1('chaises'), a18=m1('dix-huit'), aCo=m1('Combien'), aMa=m1('manque');
  const b1=m2('Première'), b4=m2('quatre'), bF=m2('fois'), b25=m2('vingt-cinq'), b100=m2('cent'), bCh=m2('chaises');
  const c2=m3('Deuxième'), c100=m3('cent'), cM=m3('moins'), c18=m3('dix-huit'), c82=m3('quatre-vingt-deux'), cSp=m3('spectateurs'), cRe=m3('relis'), cBi=m3("c'est");
  const q3=mq1('trois'), qMa=mq1('marionnettes'), q45=mq1('quarante-cinq'), qRi=mq1('rideau'), q12=mq1('douze'), qCo=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r3=mr1('Trois'), rF=mr1('fois'), r45=mr1('quarante-cinq'), r135=mr1('cent'), rP=mr1('Plus'), r12=mr1('douze'), r147=mr1('cent',2), rEu=mr1('euros'), rCo=mr1('compte'), rMa=mr1('marionnette'), rAc=mr1('achète'), rRi=mr1('rideaux');
  const s96=mq2('quatre-vingt-seize'), sIm=mq2('imprime'), s84=mq2('quatre-vingt-quatre'), sDo=mq2('donne'), s125=mq2('cent'), sCo=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), uDa=mr2("D'abord"), u180=mr2('cent'), uPu=mr2('Puis'), uEn=mr2("j'enlève"), uDo=mr2('donne'), u55=mr2('cinquante-cinq'), uAr=mr2("s'arrête"), uEt=mr2('étape'), uAj=mr2('ajoute'), uDn=mr2('donnés');
  const tA1=mA('Je'), tA2=mA("J'écris"), tA3=mA('Et'), rep1=r3-.12, rep2=uDa-.12;
  const BLC='#74c0fc', ORC='#ffa94d';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un problème à étapes',520,62,60,ORANGE);
      apprisPd61P(c,T,1,-30,205,[`qu’est-ce qui me manque${NBSP}?`],tA1,{taille:66,coul:'#74c0fc'});
      apprisPd61P(c,T,2,-30,380,['j’écris chaque étape'],tA2,{taille:66});
      apprisPd61P(c,T,3,-30,555,['je relis la question'],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 1. 96 + 84 = 180 ; 2. 180 − 125 = 55 */
      ligneTA(c,T,205,90,[['1.',uDa,ORC],['96',uDa+.2],['+',uDa+.4,J],['84',uDa+.6],['=',u180-.05],['180',u180]],100,{maxW:570});
      ligneTA(c,T,205,215,[['2.',uPu,ORC],['180',uPu+.2],['−',uEn,J],['125',uDo],['=',u55-.05],['55',u55,OK]],100,{maxW:570});
      et(c,T,u55+.4,`55${NBSP}programmes`,205,335,58,VERT);
      piegeTA(c,T,'A',-54,480,['arrêté à l’étape 1'],R2('A'),uAr,uEt+.4,{taille:54}); piegeTA(c,T,'C',-54,620,['tout ajouté'],R2('C'),uAj,uDn+.4,{taille:56}); }
    else if(T>=q2){ /* 96 + 84 programmes imprimés, 125 donnés */
      et(c,T,sIm,'imprimés',120,50,52,BLEU);
      if(T>=s96) programmesPd61P(c,-48,152,70,zoom(T,s96,.3)); et(c,T,s96,'96 le matin',205,150,52,BLEU);
      if(T>=s84) programmesPd61P(c,-48,266,70,zoom(T,s84,.3)); et(c,T,s84,'84 l’après-midi',250,264,52,BLEU);
      if(T>=sDo) bustePd61P(c,-50,380,30,{...minePd61P(3),z:zoom(T,sDo,.3)}); if(T>=sDo) programmesPd61P(c,-14,414,34,zoom(T,sDo+.1,.3)); et(c,T,s125,`donnés${NBSP}: 125`,220,388,52,ROSE);
      et(c,T,sCo,`il en reste${NBSP}?`,118,515,50,ORANGE);
      seraphinPd61P(c,370,715,.55,'droit'); pantinPd61P(c,370+170*.55,705,.4,T,'cochon',{croix:[370+170*.55,715-460*.55],danse:.6}); }
    else if(T>=rep1){ /* 1. 3 × 45 = 135 ; 2. 135 + 12 = 147 */
      ligneTA(c,T,205,90,[['1.',r3-.25,ORC],['3',r3],['×',rF,J],['45',r45],['=',r135-.05],['135',r135]],100,{maxW:570});
      ligneTA(c,T,205,215,[['2.',rP-.25,ORC],['135',rP],['+',rP+.15,J],['12',r12],['=',r147-.05],['147',r147,OK]],100,{maxW:570});
      et(c,T,rEu,`147${NBSP}€`,205,335,60,VERT);
      piegeTA(c,T,'B',-54,480,['une seule','marionnette'],R1('B'),rCo,rMa+.4,{taille:54}); piegeTA(c,T,'C',-54,630,['3 rideaux aussi'],R1('C'),rAc,rRi+.4,{taille:56}); }
    else if(T>=q1){ /* 3 marionnettes à 45 €, 1 rideau à 12 € */
      portantPd61P(c,-80,350,30,318);
      ['loup','cochon','mouton'].forEach((ty,i)=>{ const t=q3+i*.15, x=10+i*130; if(T>=t){ const z=Math.min(1,zoom(T,t,.3)); c.save(); c.translate(x,40); c.scale(z,z); c.translate(-x,-40); pantinPd61P(c,x,300,.56,T,ty,{croix:[x,52],danse:0}); c.restore(); } });
      et(c,T,qMa,'3 marionnettes',112,382,48,BLEU); et(c,T,q45,`45${NBSP}€ chacune`,112,462,48,ORANGE);
      rideauPd61P(c,-30,548,110,120,zoom(T,qRi,.3)*(T>=qRi?1:0)); et(c,T,qRi,'1 rideau',170,570,50,ROSE); et(c,T,q12,`à 12${NBSP}€`,170,666,50,ORANGE);
      seraphinPd61P(c,384,715,.65,'droit'); pantinPd61P(c,384+170*.65,640,.36,T,'cochon',{croix:[384+170*.65,715-460*.65],danse:.6}); }
    else if(T>=l2){ /* la salle, puis les deux étapes */
      sallePd61P(c,T,-1,-1,-1,{brille:T<l3?b100:null});
      if(T<cRe){ et(c,T,a4,'4 rangées',95,60,54,BLEU); et(c,T,a25,`de 25 chaises`,490,60,54,BLEU); et(c,T,a18,`18 vides`,880,60,54,ORANGE); }
      else if(T<q1-.5){ et(c,T,cRe,`combien de spectateurs${NBSP}?`,470,60,56,VERT,1); cochePd61P(c,T,cBi,960,62,70); }
      ligneTA(c,T,520,530,[['1.',b1,ORC],['4',b4],['×',bF,J],['25',b25],['=',b100-.05],['100',b100],['chaises',bCh,BLC]],92,{maxW:1180});
      if(T>=l3) ligneTA(c,T,520,650,[['2.',c2,ORC],['100',c100],['−',cM,J],['18',c18],['=',c82-.05],['82',c82,OK],['spectateurs',cSp,'#8ce99a']],92,{maxW:1180}); }
    else if(T>=l1){ /* 4 rangées de 25 chaises, 18 vides */
      sallePd61P(c,T,aRa,aCh,a18);
      et(c,T,a4,'4 rangées',95,60,54,BLEU); et(c,T,a25,'de 25 chaises',490,60,54,BLEU);
      et(c,T,a18,'18 chaises vides',300,462,54,ORANGE); et(c,T,aCo,`combien de spectateurs${NBSP}?`,400,558,54,VERT);
      et(c,T,aMa,`1. combien de chaises${NBSP}?`,400,656,56,ROSE,1);
      seraphinPd61P(c,1000,715,.42,'droit'); pantinPd61P(c,1000+170*.42,712,.36,T,'cochon',{croix:[1000+170*.42,715-460*.42],danse:.6}); }
    else { /* l'accroche : le petit théâtre */
      theatrePd61P(c,T); const s=.85, xS=520, yS=690, hy=yS-460*s;
      pantinPd61P(c,xS-165,yS,.75,T,'loup',{croix:[xS-170*s,hy],ph:0}); pantinPd61P(c,xS+165,yS,.75,T,'cochon',{croix:[xS+170*s,hy],ph:Math.PI});
      seraphinPd61P(c,xS,yS,s,'deux');
      et(c,T,finTitre+.08,'Séraphin',200,150,60,BLEU); et(c,T,tMa,'marionnettiste',200,245,54,VERT);
      if(T<tSp){ et(c,T,tBo,'en bois',860,150,54,ORANGE); et(c,T,tFi,'des fils',860,245,54,ROSE); }
      else et(c,T,tSp,'son spectacle',860,195,56,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',qCo),ph(`paie-t-il${NBSP}?`,mq1('paie-t-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`147${NBSP}€`,'cent'],[`57${NBSP}€`,'cinquante-sept'],[`171${NBSP}€`,'cent',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`147${NBSP}€`,r147)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien lui en',sCo,mq2('lui'),mq2('en',2)),ph(`reste-t-il${NBSP}?`,mq2('reste-t-il'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['180','cent',2],['55','cinquante-cinq'],['305','trois']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`55${NBSP}programmes`,u55)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,b100+.5,'Un problème<br>à étapes');
  return { clips,FIN,titre:"Le théâtre du marionnettiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
