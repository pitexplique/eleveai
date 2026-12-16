/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 09 : « Le camion de l'éboueur » (micro fraction_quantite), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-fraction-quantite-paysage.json.
   Bruno : 3/8 de 40 sacs : 40 ÷ 8 = 5 (je partage), 3 × 5 = 15 (je prends). Q1 : 2/5 de 60 kg : A 12, B 30, C 24 → C.
   Q2 : 3/10 de 500 kg, dans quel ordre ? A 500 ÷ 3 puis × 10, B 500 ÷ 10 puis × 3, C 500 − 3 puis ÷ 10 → B (150 kg).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF09P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF09P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45); if(gauche) x+=W/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke();
        if(p[5]&&T>=p[5]){ c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(5,taille*.08); c.beginPath(); c.arc(xm,y+t*.685,t*.57,0,7); c.stroke(); } }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  if(T>=barre){ const u=Math.min(1,(T-barre)/.4), a=x-w/2+10, b=y+h*.3; c.strokeStyle='#e03131'; c.lineWidth=Math.max(7,taille*.13); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(w-20)*u,b-h*.6*u); c.stroke(); }
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqEF09P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains ; assis = sur un tabouret ; tenue et coiffe en options */
function persoEF09P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,assis=0,harnais=0,gilet=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(assis) c.translate(0,104);
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  const hj=assis?86:186, yj=assis?-190:-200, xj=assis?22:0;
  if(assis){ c.fillStyle='#a0703c'; c.strokeStyle='#5c3a1a'; c.lineWidth=4; c.beginPath(); c.roundRect(-60,-186,120,18,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-44,-168); c.lineTo(-50,-104); c.moveTo(44,-168); c.lineTo(50,-104); c.lineWidth=10; c.stroke(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42-xj,yj,38+xj,hj,14); c.roundRect(4,yj,38+xj,hj,14); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); if(assis){ c.roundRect(-72,-104-hb*.5,50,hb*.5,9); c.roundRect(22,-104-hb*.5,50,hb*.5,9); } else { c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); } c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(gilet){ c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-58,-378,50,186,10); c.roundRect(8,-378,50,186,10); c.fill(); c.fillStyle='#f1f3f5'; c.fillRect(-58,-290,50,15); c.fillRect(8,-290,50,15); c.fillRect(-58,-242,50,15); c.fillRect(8,-242,50,15); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-58,-206); c.lineTo(58,-206); c.moveTo(-38,-206); c.lineTo(-38,-376); c.moveTo(38,-206); c.lineTo(38,-376); c.moveTo(-40,-200); c.lineTo(-24,-158); c.moveTo(40,-200); c.lineTo(24,-158); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(0,-206,11,0,7); c.fill(); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#f08c00'; c.strokeStyle='#a85b00'; c.lineWidth=3; c.beginPath(); c.moveTo(-50,-466); c.quadraticCurveTo(-50,-522,0,-522); c.quadraticCurveTo(50,-522,50,-466); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-56,-472,112,12,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18,-518); c.lineTo(-18,-476); c.moveTo(18,-518); c.lineTo(18,-476); c.stroke(); c.beginPath(); c.moveTo(-44,-462); c.lineTo(-30,-412); c.moveTo(44,-462); c.lineTo(30,-412); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un SAC noué : (x, yBas) = le milieu du bas, w = la largeur ; coul = gris (ordures) ou jaune (tri) */
function sacEF09P(c,x,yBas,w,coul='#5c6770',bord='#212529'){ c.save(); c.translate(x,yBas); c.scale(w/60,w/60); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3.5; c.beginPath(); c.moveTo(-8,-52); c.quadraticCurveTo(-34,-40,-29,-12); c.quadraticCurveTo(-26,0,-14,0); c.lineTo(14,0); c.quadraticCurveTo(26,0,29,-12); c.quadraticCurveTo(34,-40,8,-52); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-6,-52); c.lineTo(-16,-68); c.lineTo(0,-60); c.lineTo(16,-68); c.lineTo(6,-52); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(-18,-30); c.quadraticCurveTo(-20,-16,-14,-10); c.stroke(); c.restore(); }
/* Le CAMION-BENNE de côté, la cabine à droite, l'arrière ouvert à gauche : (x, yBas) = l'arrière, au sol ; ≈ 560 × 300 px à s = 1 */
function camionEF09P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas+1.5*Math.sin(T*14)); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#1b3a24'; c.lineWidth=6;
  c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(60,-60); c.lineTo(10,-110); c.lineTo(34,-282); c.lineTo(390,-282); c.lineTo(390,-60); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(22,-118); c.lineTo(38,-236); c.lineTo(92,-236); c.lineTo(78,-118); c.closePath(); c.fill();
  c.strokeStyle='#8ce99a'; c.lineWidth=7; for(const u of [150,230,310]){ c.beginPath(); c.moveTo(u,-268); c.lineTo(u,-74); c.stroke(); } c.strokeStyle='#1b3a24'; c.lineWidth=6;
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(402,-60); c.lineTo(402,-236); c.lineTo(496,-236); c.quadraticCurveTo(536,-228,548,-150); c.lineTo(556,-60); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(436,-212); c.lineTo(490,-212); c.quadraticCurveTo(512,-204,520,-146); c.lineTo(436,-146); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(20,-70,536,20); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(536,-98,22,20,5); c.fill(); for(const u of [128,232,470]){ c.fillStyle='#212529'; c.beginPath(); c.arc(u,-38,40,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(u,-38,17,0,7); c.fill(); } c.restore(); }
/* La rue, tôt le matin */
function rueEF09P(c){ c.fillStyle='#ffe3c2'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(150,390,70,0,7); c.fill(); const CO=['#f4a98a','#e9ecef','#ffd8a8','#c3d7ee','#e7c6a0','#d3e9d0']; for(let k=0;k<6;k++){ const x=-120+k*222, h=[300,240,330,260,310,250][k]; c.fillStyle=CO[k]; c.fillRect(x,560-h,214,h); c.fillStyle='#a5501c'; c.beginPath(); c.moveTo(x-10,560-h); c.lineTo(x+107,500-h); c.lineTo(x+224,560-h); c.closePath(); c.fill(); c.fillStyle='#74909c'; for(let j=0;j<2;j++) for(let i=0;i<2;i++){ c.fillRect(x+36+i*96,590-h+j*96,46,56); } }
  c.fillStyle='#ced4da'; c.fillRect(-120,556,1300,46); c.fillStyle='#5c6770'; c.fillRect(-120,602,1300,118); c.fillStyle='#f8f9fa'; for(let k=0;k<8;k++) c.fillRect(-90+k*170,690,90,10); }
/* Une BOUTEILLE de verre vide */
function bouteilleEF09P(c,x,yBas,h,coul='#2f9e44',a=0){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(h/100,h/100); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='#1b3a24'; c.lineWidth=4; c.beginPath(); c.moveTo(-18,0); c.lineTo(-18,-54); c.quadraticCurveTo(-16,-66,-8,-72); c.lineTo(-8,-96); c.lineTo(8,-96); c.lineTo(8,-72); c.quadraticCurveTo(16,-66,18,-54); c.lineTo(18,0); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; c.beginPath(); c.moveTo(-9,-50); c.lineTo(-9,-12); c.stroke(); c.restore(); }
/* Un CARTON fermé */
function cartonEF09P(c,x,yBas,w){ c.fillStyle='#d4a373'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-w*.74,w,w*.74,5); c.fill(); c.stroke(); c.fillStyle='#f1dfc3'; c.fillRect(x-w*.08,yBas-w*.74+2,w*.16,w*.74-4); }

FILMS['fraction-quantite']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':13.26,'01-partager':7.61,'02-prendre':8.68,'03-ordre':7.55,'04-question':18.62,'04b-reponse':13.34,'05-question':23.8,'05b-reponse':15.62,'06-appris':16.07,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-partager':1.3,'02-prendre':1.3,'03-ordre':1.3,'04-question':8.4,'04b-reponse':1.3,'05-question':8.4,'05b-reponse':1.3,'06-appris':1.3});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:58px!important;min-height:104px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} #carte .choix span{line-height:1.08;}
    .frEF09P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frEF09P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF09P span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-partager',w,k),
    m02=(w,k=1)=>mot('02-prendre',w,k),
    m03=(w,k=1)=>mot('03-ordre',w,k),
    m04=(w,k=1)=>mot('04-question',w,k),
    m04b=(w,k=1)=>mot('04b-reponse',w,k),
    m05=(w,k=1)=>mot('05-question',w,k),
    m05b=(w,k=1)=>mot('05b-reponse',w,k),
    m06=(w,k=1)=>mot('06-appris',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF09P(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF09P(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const GR='#5c6770', JA='#fcc419', JB='#a87b16';
  /* les 40 sacs : en vrac rangé (10 × 4), puis en 8 tas de 5 (u de 0 à 1) */
  const posSac=(k,u)=>{ const a=[60+(k%10)*104,118+Math.floor(k/10)*106], b=Math.floor(k/5), j=k%5, x=-20+(b%4)*280+[28,84,140,56,112][j]+44, y=(b<4?190:386)-(j>2?62:0); return [a[0]+(x-a[0])*u,a[1]+(y-a[1])*u]; };
  const finTitre=m00('Bruno')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      fo(c,T,[[m06('prendre'),[3,8],CRAIE.blanc,CRAIE.r1,CRAIE.r0],[m06('quantité'),' de 40']],528,170,96,{fond:null});
      fo(c,T,[[m06('partage'),'1. je partage : ',CRAIE.r0],[m06('quarante',2),'40'],[m06('divisé'),' ÷ '],[m06('huit'),'8',CRAIE.r0],[m06('cinq'),' = 5']],30,390,72,{fond:null,gauche:true});
      fo(c,T,[[m06('prends'),'2. je prends : ',CRAIE.r1],[m06('trois',2),'3',CRAIE.r1],[m06('fois'),' × '],[m06('cinq',2),'5'],[m06('quinze'),' = 15',CRAIE.ok]],30,550,72,{fond:null,gauche:true});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 500 kg, 3/10 de carton, dans quel ordre ? ; réponse : 500 ÷ 10 = 50, 3 × 50 = 150 */
      ardoise(c);
      if(T<r2){ camionEF09P(c,-60,240,.9,T); for(let k=0;k<3;k++) if(T>=m05('carton')) cartonEF09P(c,[56,130,94][k],[186,186,128][k],70);
        et(c,T,m05('cinq'),'500 kg dans le camion',215,322,48,BLEU,{maxW:560});
        fo(c,T,[[m05('trois'),[3,10],ORANGE],[m05('carton'),' : du carton']],215,458,56);
        et(c,T,m05('Comment'),`dans quel ordre${NBSP}?`,215,620,56,ROSE,{lueur:1}); }
      else { const d=T>=m05b('dix'), p=T>=m05b('trois');
        bandePartsE(c,215,96,556,104,d?10:1,i=>p&&i<3?1:0,{coul:'#d4a373'}); if(!d) ecrire(c,'500 kg',215,98,60,NOIR); if(T>=m05b('cinquante')) for(let i=0;i<10;i++) ecrire(c,'50',215-278+55.6*(i+.5),98,36,NOIR);
        fo(c,T,[[m05b('cinq'),'500'],[m05b('divisé'),' ÷ '],[m05b('dix',2),'10',BLEU],[m05b('cinquante'),' = 50 kg']],215,224,62,{maxW:560});
        fo(c,T,[[m05b('trois'),'3',ORANGE],[m05b('parts')," × 50"],[m05b('cent'),' = 150 kg',VERT]],215,348,62,{maxW:560,lueur:T>=m05b('cent')&&T<m05b('A')?1:0});
        et(c,T,m05b('A'),['✗ A : les deux','nombres échangés'],215,480,44,ROUGE,{maxW:560}); et(c,T,m05b('C'),["✗ C : on n'enlève pas 3"],215,622,44,ROUGE,{maxW:560}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 60 kg de déchets, 2/5 de verre ; réponse : 60 ÷ 5 = 12, 2 × 12 = 24 */
      ardoise(c);
      if(T<r1){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-70,214,570,30,15); c.fill(); c.fillStyle='#adb5bd'; for(let k=0;k<8;k++){ c.beginPath(); c.arc(-46+k*74.5,229,10,0,7); c.fill(); }
        bouteilleEF09P(c,-30,214,150); cartonEF09P(c,62,214,106); bouteilleEF09P(c,160,214,130,'#c98f4e'); sacEF09P(c,250,214,96,'#adb5bd'); bouteilleEF09P(c,340,214,150,'#63c5da'); cartonEF09P(c,436,214,92);
        et(c,T,m04('soixante'),'60 kg de déchets',215,303,56,BLEU);
        fo(c,T,[[m04('deux'),[2,5],ORANGE],[m04('verre'),' : du verre']],215,432,56);
        et(c,T,m04('Combien'),['combien de kilos',`de verre${NBSP}?`],215,606,52,ROSE,{lueur:1,maxW:550}); }
      else { const d=T>=m04b('cinq'), p=T>=m04b('Deux');
        bandePartsE(c,215,104,556,118,d?5:1,i=>p&&i<2?1:0,{coul:'#8ce99a'}); if(!d) ecrire(c,'60 kg',215,106,64,NOIR); if(T>=m04b('douze')) for(let i=0;i<5;i++) ecrire(c,'12',215-278+111.2*(i+.5),106,58,NOIR);
        fo(c,T,[[m04b('Soixante'),'60'],[m04b('divisé'),' ÷ '],[m04b('cinq'),'5',BLEU],[m04b('douze'),' = 12 kg']],215,246,64);
        fo(c,T,[[m04b('Deux'),'2',ORANGE],[m04b('parts'),' × 12'],[m04b('vingt-quatre'),' = 24 kg',VERT]],215,384,64,{lueur:T>=m04b('vingt-quatre')&&T<m04b('A')?1:0});
        et(c,T,m04b('A'),'✗ A : une seule part',215,518,50,ROUGE,{maxW:560}); et(c,T,m04b('B'),'✗ B : 60 ÷ 2',215,628,50,ROUGE); }
      tab.maj(); return; }

    if(T>=s3){ /* 03 : l'ordre, je partage puis je prends */
      ardoise(c); const tn=m03('numérateur');
      fo(c,T,[[s3,[3,8],NOIR,T>=tn?ORANGE:NOIR,T>=m03('dénominateur')?BLEU:NOIR]],90,360,190);
      et(c,T,m03('dénominateur'),['1. je partage :','le dénominateur'],700,200,76,BLEU,{lueur:T<tn?1:0}); et(c,T,tn,['2. je prends :','le numérateur'],700,510,76,ORANGE,{lueur:1});
      tab.maj(); return; }

    if(T>=s1){ /* 01-02 : 40 sacs, 8 tas de 5 ; 3 tas pour le tri */
      ardoise(c); const u=douxE(entreE(T,m01('partage'),m01('égales')+.4)), pr=[0,1,2].map(k=>T>=m02('prends')+.1+k*.35), b2=T>=s2;
      if(u>=1) for(let b=0;b<8;b++){ const x=-20+(b%4)*280+18, y=b<4?42:238, l=pr[b]; c.fillStyle=l?'rgba(252,196,25,.35)':'rgba(255,255,255,.1)'; c.strokeStyle=l?JA:'#adb5bd'; c.lineWidth=l?6:4; c.beginPath(); c.roundRect(x,y,222,166,18); c.fill(); c.stroke(); }
      for(let k=0;k<40;k++){ const [x,y]=posSac(k,u), j=pr[Math.floor(k/5)]; sacEF09P(c,x,y,54,j?JA:GR,j?JB:'#adb5bd'); }
      if(!b2){ fo(c,T,[[m01('Quarante'),'40'],[m01('divisé'),' ÷ '],[m01('huit',2),'8',BLEU],[m01('cinq'),' = 5']],528,490,84); et(c,T,m01('sacs'),'5 sacs par part',528,636,60,VERT); }
      else { fo(c,T,[[m02('trois'),'3',ORANGE],[m02('fois'),' × '],[m02('cinq'),'5'],[m02('quinze'),' = 15']],528,466,62);
        fo(c,T,[[m02('Trois',3),[3,8],null,ORANGE,BLEU],[m02('quarante'),' de 40'],[m02("c'est"),' = '],[m02('quinze',2),'15',VERT],[m02('tri'),' sacs de tri']],528,606,60,{lueur:T>=m02('quinze',2)?1:0}); }
      tab.maj(); return; }

    /* l'accroche : la rue tôt le matin, Bruno à l'arrière du camion-benne */
    rueEF09P(c); camionEF09P(c,470,690,1.16,T);
    for(let k=0;k<6;k++) sacEF09P(c,-70+k*62,k%2?672:690,76,k<2?JA:GR,k<2?JB:'#212529');
    persoEF09P(c,400,712,.94,{peau:'#5c3a21',haut:'#1864ab',gilet:1,bas:'#1864ab',chauss:'#212529',cheveux:'#111',coiffe:'casquette',gants:'#e9ecef',mains:[[-120,-224+10*Math.sin(T*3)],[112,-330]]}); sacEF09P(c,287,596+9*Math.sin(T*3),80);
    et(c,T,m00('Bruno'),'Bruno',60,70,62,BLEU); et(c,T,m00('éboueur'),'éboueur',343,70,58,VERT);
    et(c,T,m00('quarante'),'40 sacs',636,70,58,NOIR); fo(c,T,[[m00('trois'),[3,8],ORANGE],[m00('tri'),' : du tri']],955,96,60,{lueur:T>=m00('tri')?1:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('sur'); const phrase1=[phraseE('Sur 60 kilos de déchets,',['sur','soixante','kilos','de','déchets'].map(w=>m04(w,w==='de'?2:1)))]; qa.jusque('deux'); phrase1.push(qa('deux cinquièmes'),qa('sont du verre.'),qa('Combien de kilos'),qa(`de verre${NBSP}?`));
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('trois'); const phrase2=[phraseE('500 kilos ;',[m05('cinq'),m05('kilos'),m05('kilos')]),qb('trois dixièmes'),qb('sont du carton.'),qb('Comment trouver'),qb(`ces kilos${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const deux=(a,b)=>`<span style="display:inline-block;font-size:46px">${a},<br>puis ${b}</span>`.replace(/ (?=[÷×−\\d])/g,NBSP);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:m04b('C')-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`12${NBSP}kg`,m04('A')-q1,m04('douze')-q1],[`30${NBSP}kg`,m04('B')-q1,m04('trente')-q1],[`24${NBSP}kg`,m04('C')-q1,m04('vingt-quatre')-q1]],
      tete:[[r1+.1,'Réponse '],[m04b('C'),'C !']],reponse:[phraseE('vingt-quatre kilos',[m04b('vingt-quatre'),m04b('kilos',2)]),phraseE('de verre',[m04b('kilos',2),m04b('kilos',2)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:m05b('B')-r2,
      phrase:phrase2,pause:pause2,
      choix:[[deux('500 ÷ 3','× 10'),m05('A')-q2,m05('cinq',2)-q2],[deux('500 ÷ 10','× 3'),m05('B')-q2,m05('cinq',3)-q2],[deux('500 − 3','÷ 10'),m05('C')-q2,m05('cinq',4)-q2]],
      tete:[[r2+.1,'Réponse '],[m05b('B'),'B !']],reponse:[phraseE('cent cinquante kilos',[m05b('cent'),m05b('cinquante',2),m05b('kilos')]),phraseE('de carton',[m05b('carton'),m05b('carton')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-prendre')-.3,'Fraction<br>d’une quantité');
  return { clips,FIN,titre:"Le camion de l'éboueur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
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
