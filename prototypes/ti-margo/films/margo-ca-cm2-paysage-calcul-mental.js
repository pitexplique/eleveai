/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 41 : « La caisse de la caissière », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-calcul-mental-paysage.json.
   Clémence : 47 + 29 (47 + 30 = 77, 77 − 1 = 76) ; 84 − 19 (84 − 20 = 64, 64 + 1 = 65) ; monnaie sur 100 € : 76 → 80 → 100, 24 €.
   Q1 : 156 + 99 : A 256, B 255, C 257 → B. Q2 : 143 − 29 : A 113, B 112, C 114 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA41P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA41P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA41P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneCA41P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA41P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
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
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Une BOÎTE DE JEU, (x, y) = le centre, 170 × 130 à s = 1 */
function jeuCA41P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#7048e8'; c.strokeStyle='#3b1f9e'; c.lineWidth=5; c.beginPath(); c.roundRect(-85,-65,170,130,10); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(-82,-42,164,16);
  c.save(); c.translate(-32,20); c.rotate(-.18); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-27,-27,54,54,10); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; for(const [a,b] of [[-13,-13],[13,-13],[0,0],[-13,13],[13,13]]){ c.beginPath(); c.arc(a,b,5.5,0,7); c.fill(); } c.restore();
  c.fillStyle='#ff6b6b'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(22,50); c.lineTo(36,10); c.lineTo(50,10); c.lineTo(64,50); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(43,0,15,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un BALLON, (x, y) = le centre */
function ballonCA41P(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#ff922b'; c.strokeStyle='#7a3b00'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.lineWidth=4; c.beginPath(); c.moveTo(-r,0); c.lineTo(r,0); c.moveTo(0,-r); c.lineTo(0,r); c.stroke(); for(const k of [-1,1]){ c.beginPath(); c.moveTo(k*r*.72,-r*.69); c.quadraticCurveTo(k*r*.18,0,k*r*.72,r*.69); c.stroke(); } c.restore(); }
/* Une TROTTINETTE, (x, y) = le milieu des roues, ≈ 250 × 270 à s = 1 */
function trottinetteCA41P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; for(const [co,w] of [['#4d0b0b',21],['#fa5252',13]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); c.moveTo(-88,-22); c.lineTo(52,-22); c.lineTo(78,-52); c.stroke(); } for(const [co,w] of [['#343a40',19],['#dee2e6',11]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); c.moveTo(92,-4); c.lineTo(52,-232); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=19; c.beginPath(); c.moveTo(16,-226); c.lineTo(90,-240); c.stroke(); c.strokeStyle='#1c7ed6'; c.lineWidth=20; c.beginPath(); c.moveTo(12,-225); c.lineTo(28,-228); c.moveTo(78,-238); c.lineTo(94,-241); c.stroke();
  for(const rx of [-92,92]){ c.fillStyle='#495057'; c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.arc(rx,0,25,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(rx,0,9,0,7); c.fill(); } c.restore(); }
/* Une TENTE, (x, yBas) = le milieu du bas, 290 × 190 à s = 1 */
function tenteCA41P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#b2f2bb'; c.lineWidth=5; c.beginPath(); c.moveTo(-100,0); c.lineTo(-138,2); c.moveTo(104,0); c.lineTo(140,2); c.stroke(); c.fillStyle='#37b24d'; c.strokeStyle='#14532d'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-185); c.lineTo(125,0); c.lineTo(-125,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,-185); c.lineTo(62,0); c.lineTo(-62,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#17303f'; c.beginPath(); c.moveTo(0,-122); c.lineTo(34,0); c.lineTo(-34,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un CHARIOT de courses plein, (x, y) = le centre, ≈ 270 × 230 à s = 1 */
function chariotCA41P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=3; for(const [bx,by,w,h,co] of [[-62,-84,50,82,'#ffd43b'],[-6,-100,46,98,'#74c0fc'],[46,-74,50,72,'#ff8787']]){ c.fillStyle=co; c.beginPath(); c.roundRect(bx,by,w,h,7); c.fill(); c.stroke(); }
  c.fillStyle='rgba(222,226,230,.55)'; c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.moveTo(-88,-40); c.lineTo(118,-40); c.lineTo(96,48); c.lineTo(-68,48); c.closePath(); c.fill(); c.stroke(); c.lineWidth=3; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(-88+k*34.3,-40); c.lineTo(-68+k*27.3,48); c.stroke(); } c.beginPath(); c.moveTo(-78,4); c.lineTo(107,4); c.stroke();
  c.lineWidth=8; c.beginPath(); c.moveTo(-132,-72); c.lineTo(-98,-72); c.lineTo(-62,76); c.lineTo(92,76); c.stroke(); c.strokeStyle='#fa5252'; c.lineWidth=13; c.beginPath(); c.moveTo(-138,-72); c.lineTo(-112,-72); c.stroke(); for(const rx of [-46,78]){ c.fillStyle='#495057'; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.arc(rx,98,16,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Un BON de réduction en pointillés, (x, y) = le centre */
function bonCA41P(c,x,y,w,h,txt,{lueur=0}={}){ c.save(); c.translate(x,y); c.rotate(-.04); if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(-w/2-12,-h/2-12,w+24,h+24,16); c.fill(); } c.fillStyle='#ffe3e3'; c.strokeStyle='#c92a2a'; c.lineWidth=5; c.setLineDash([16,10]); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,'BON',0,-h*.25,h*.27,'#862e9c'); ecrire(c,txt,0,h*.15,h*.42,'#c92a2a'); c.restore(); }
/* Un BILLET ou une PIÈCE, (x, y) = le centre */
function billetCA41P(c,x,y,w,txt,coul='#74c0fc'){ const h=w*.52; c.fillStyle=coul; c.strokeStyle='#17303f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; c.strokeRect(x-w/2+10,y-h/2+10,w-20,h-20); ecrire(c,txt,x,y+3,h*.46,'#17303f'); }
function pieceCA41P(c,x,y,r,txt){ c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r*.74,0,7); c.fill(); ecrire(c,txt,x,y+2,r*.68,'#4a2c12'); }
/* Un SAUT en arc de a à b au-dessus de la droite, u de 0 à 1 */
function sautCA41P(c,a,b,y,h,u,coul){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); const P=q=>[a+(b-a)*q,y-4*h*q*(1-q)]; for(let k=0;k<=40*u;k++) c.lineTo(...P(k/40)); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(b-30,y-22); c.lineTo(b,y); c.lineTo(b+6,y-38); c.stroke(); } c.restore(); }

FILMS['calcul-mental']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.45,'01-ajouter':14.52,'02-enlever':13.005,'03-monnaie':10.08,'04-question':19.26,'04b-reponse':12.735,'05-question':17.39,'05b-reponse':13.005,'06-appris':14.915,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ajouter':1.2,'02-enlever':1.2,'03-monnaie':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['calcul-mental'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-ajouter'), m2=M('02-enlever'), m3=M('03-monnaie'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Clémence')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqCA41P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA41P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const li=(y,a,t1,t2,t3,t4,t5,o)=>fo([[t1,a[0],o],[t2,'  →  ',GRIS],[t3,a[1],VERT],[t4,', puis '],[t5,a[2],ROUGE]],530,y,92,{maxW:1160});
      li(160,['+ 29','+ 30','− 1'],mA('vingt-neuf'),mA("j'ajoute"),mA('trente'),mA('puis'),mA("j'enlève"),BLEU);
      li(360,['− 29','− 30','+ 1'],mA('vingt-neuf',2),mA("j'enlève",2),mA('trente',2),mA('puis',2),mA("j'ajoute",2),ORANGE);
      li(560,['+ 99','+ 100','− 1'],mA('quatre-vingt-dix-neuf'),mA("j'ajoute",3),mA('cent'),mA('puis',3),mA("j'enlève",3),BLEU);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('achat')) chariotCA41P(c,90,190,1.2); et(n2('cent'),'143 €',388,190,76,BLEU,{maxW:220});
        if(T>=n2('bon')) bonCA41P(c,205,450,330,170,T>=n2('vingt-neuf')?'− 29 €':'',{lueur:T<n2('Combien')?1:0});
        et(n2('Combien'),`combien paie le client${NBSP}?`,212,640,46,ROSE,{lueur:1,maxW:530}); }
      else { chariotCA41P(c,-5,95,.62); ecrire(c,'143 €',180,100,56,CRAIE.blanc); bonCA41P(c,392,98,196,120,'− 29 €');
        fo([[p2('cent'),'143'],[p2('moins'),' − '],[p2('trente'),'30'],[p2('cent',2),' = 113',ORANGE]],215,235,68,{maxW:570}); et(p2('un')-.05,'1 de trop enlevé : je le rends',205,335,40,ORANGE,{maxW:580});
        fo([[p2('rends'),'113'],[p2('rends'),' + 1'],[p2('cent',3),' = 114 €',VERT]],212,450,78,{maxW:540,lueur:T>=p2('cent',3)&&T<p2('oublie')?1:0});
        et(p2('oublie')-.1,'✗ A : 1 pas rendu',205,575,46,ROUGE); et(p2('enlève',2)-.1,'✗ B : − 1 au lieu de + 1',205,665,46,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ if(T>=n1('trottinette')) trottinetteCA41P(c,40,355,1.12); if(T>=n1('tente')) tenteCA41P(c,335,382,1.02);
        et(n1('cent'),'156 €',40,465,68,BLEU); et(n1('quatre-vingt-dix-neuf'),'99 €',335,465,68,ORANGE); et(n1('Combien'),`combien en tout${NBSP}?`,205,630,54,ROSE,{lueur:1}); }
      else { trottinetteCA41P(c,-30,140,.5); ecrire(c,'156 €',105,95,54,CRAIE.blanc); tenteCA41P(c,290,150,.6); ecrire(c,'99 €',425,95,54,CRAIE.blanc);
        fo([[p1('cent'),'156'],[p1('plus'),' + '],[p1('cent',2),'100'],[p1('deux'),' = 256',ORANGE]],212,235,68,{maxW:540}); et(p1('un')-.05,'1 de trop',205,338,48,ORANGE);
        fo([[p1('trop'),'256'],[p1('trop'),' − 1'],[p1('deux',2),' = 255 €',VERT]],212,450,78,{maxW:540,lueur:T>=p1('deux',2)&&T<p1('oublie')?1:0});
        et(p1('oublie')-.1,'✗ A : 1 de trop',205,575,46,ROUGE); et(p1("l'ajoute")-.1,'✗ C : + 1 au lieu de − 1',205,665,46,ROUGE,{maxW:580}); }
    } else if(T>=l3){
      const X=n=>40+(n-76)*42, y=370, t76=m3('soixante-seize'), tq=m3('quatre'), t80=m3('quatre-vingts'), tv=m3('vingt'), tc=m3('cent',2), tf=m3('vingt-quatre');
      if(T>=m3('cent')) billetCA41P(c,30,105,230,'100 €','#8ce99a'); et(t76,'à payer : 76 €',400,105,60,BLEU);
      if(T>=t76-.4){ c.strokeStyle=CRAIE.blanc; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(0,y); c.lineTo(1100,y); c.stroke(); for(let n=76;n<=100;n++){ const g=n===76||n===80||n===100; c.lineWidth=g?7:3; c.beginPath(); c.moveTo(X(n),y-(g?24:11)); c.lineTo(X(n),y+(g?24:11)); c.stroke(); } }
      if(T>=t76) ecrire(c,'76',X(76),y+66,66,CRAIE.r0); if(T>=t80) ecrire(c,'80',X(80),y+66,66,CRAIE.jaune); if(T>=tc) ecrire(c,'100',X(100)-8,y+66,66,CRAIE.jaune);
      sautCA41P(c,X(76),X(80),y-30,78,entreE(T,tq-.2,t80),CRAIE.ret); sautCA41P(c,X(80),X(100),y-30,112,entreE(T,tv-.2,tc+.1),CRAIE.ok);
      if(T>=tq) ecrire(c,'+ 4',X(78),y-152,60,CRAIE.ret); if(T>=tv) ecrire(c,'+ 20',X(90),y-182,66,CRAIE.ok);
      if(T>=tf-.35){ pieceCA41P(c,-25,600,52,'2 €'); pieceCA41P(c,95,600,52,'2 €'); billetCA41P(c,275,600,210,'20 €'); } fo([[tf-.3,'4 + 20'],[tf,' = 24 €',VERT]],785,600,88,{lueur:T>=tf?1:0});
    } else if(T>=l2){
      const tb=m2('dix-neuf'), ta=m2('quatre-vingt-quatre'), t2=m2('quatre-vingt-quatre',2), tm=m2('moins'), tv=m2('vingt'), ts=m2('soixante-quatre'), tr=m2('rends'), tf=m2('soixante-cinq');
      if(T>=m2('client')) chariotCA41P(c,90,200,1.3); et(ta,'84 €',90,395,74,BLEU); if(T>=m2('bon')) bonCA41P(c,90,565,300,160,T>=tb?'− 19 €':'');
      fo([[ta,'84 € − 19 €',BLEU]],740,90,78); fo([[t2,'84'],[tm,' − '],[tv,'20'],[ts,' = 64',ORANGE]],740,255,96); et(m2('enlevé'),'1 de trop : je le rends',740,405,58,ORANGE); fo([[tr,'64 + 1'],[tf,' = 65 €',VERT]],740,570,104,{lueur:T>=tf?1:0});
    } else if(T>=l1){
      const t4=m1('quarante-sept'), t2=m1('vingt-neuf'), tp=m1('vingt-neuf',2), t30=m1('trente'), tq=m1('quarante-sept',2), ts=m1('soixante-dix-sept'), tj=m1('ajouté'), tf=m1('soixante-seize');
      if(T>=m1('jeu')) jeuCA41P(c,90,130,1.3); et(t4,'47 €',90,292,74,BLEU); if(T>=m1('ballon')) ballonCA41P(c,90,465,88,.3); et(t2,'29 €',90,630,74,ORANGE);
      fo([[t2,'47 € + 29 €',BLEU]],740,75,74); fo([[tp,'29, '],[m1('presque'),'c\'est presque '],[t30,'30',ORANGE]],740,200,64); fo([[tq,'47'],[m1('plus'),' + '],[m1('trente',2),'30'],[ts,' = 77',ORANGE]],740,340,96); et(tj,'1 de trop',740,470,54,ORANGE); fo([[m1('trop'),'77 − 1'],[tf,' = 76 €',VERT]],740,615,104,{lueur:T>=tf?1:0});
    } else { /* l'accroche */
      c.fillStyle='#fff4e0'; c.fillRect(-120,0,1300,720); for(let e=0;e<3;e++){ const y=250+e*115; for(const [a,b] of [[-100,500],[840,1170]]){ let k=0; for(let x=a+12;x+50<b;x+=62,k++){ c.fillStyle=['#ffa8a8','#a5d8ff','#b2f2bb','#ffe066','#d0bfff'][(k*3+e*2)%5]; const h=52+((k*7+e*5)%4)*9; c.beginPath(); c.roundRect(x,y-h,48,h,5); c.fill(); } c.fillStyle='#c9a36b'; c.fillRect(a,y,b-a,13); } }
      c.fillStyle='#e3d3b8'; c.fillRect(-120,600,1300,120);
      const b=Math.sin(T*1.9), px=640, py=735, s=1.1, hx=-118+b*26, hy=-272, dx=104;
      persoCA41P(c,px,py,s,{peau:'#8d5524',cheveux:'#22120a',coupe:'chignon',haut:'#f8f9fa',bas:'#364fc7',mains:[[hx,hy],[dx,-268+b*8]]});
      /* le gilet rouge, ouvert sur la chemise */
      c.save(); c.translate(px,py); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; for(const k of [-1,1]){ c.beginPath(); c.moveTo(k*50,-376); c.lineTo(k*24,-384); c.lineTo(k*10,-300); c.lineTo(k*10,-182); c.lineTo(k*60,-182); c.lineTo(k*54,-320); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#fff'; c.beginPath(); c.roundRect(17,-330,30,18,4); c.fill(); c.restore();
      /* le comptoir, le tapis, le lecteur, les articles */
      c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(60,505,1100,235,12); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(60,478,1100,36,8); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(64,545,1092,16);
      c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(455,470,120,18,6); c.fill(); if(b>-.75){ c.fillStyle='rgba(255,60,60,.35)'; c.beginPath(); c.moveTo(480,470); c.lineTo(550,470); c.lineTo(566,400); c.lineTo(464,400); c.closePath(); c.fill(); }
      jeuCA41P(c,150,424,.82); ballonCA41P(c,305,430,48,0); c.fillStyle='#8ce99a'; c.strokeStyle='#14532d'; c.lineWidth=4; c.beginPath(); c.roundRect(px+hx*s-40,py+hy*s-52,80,92,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(px+hx*s-24,py+hy*s-6,48,28); c.fillStyle='#212529'; for(let k=0;k<7;k++) c.fillRect(px+hx*s-20+k*6,py+hy*s-2,k%2?2:4,20);
      c.fillStyle='#8d5524'; for(const [mx,my] of [[px+hx*s-40,py+hy*s],[px+dx*s,py+(-268+b*8)*s]]){ c.beginPath(); c.arc(mx,my,19,0,7); c.fill(); }
      /* la caisse */
      c.fillStyle='#495057'; c.fillRect(925,400,24,80); c.fillStyle='#343a40'; c.strokeStyle='#17303f'; c.lineWidth=5; c.beginPath(); c.roundRect(800,270,275,160,14); c.fill(); c.stroke(); c.fillStyle='#d3f9d8'; c.beginPath(); c.roundRect(818,288,239,124,8); c.fill(); ecrire(c,'TOTAL',938,322,42,'#14532d'); ecrire(c,T>=m0('calcule')?'+ − =':'…',938,375,50,'#14532d');
      et(m0('Clémence'),'Clémence',640,60,60,BLEU); et(m0('caissière'),'caissière',300,60,56,VERT); et(m0('articles'),'les articles',220,325,50,ORANGE); et(m0('caisse'),'la caisse',940,215,50,GRIS); if(T>=m0('monnaie')){ billetCA41P(c,180,635,150,'20 €'); pieceCA41P(c,320,635,38,'2 €'); } et(m0('vérifie'),'elle vérifie de tête !',780,637,60,ROSE,{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('Une trottinette à 156 €',[n1('Une'),n1('trottinette'),n1('à'),n1('cent'),n1('euros')]),phraseE('et une tente à 99 €.',[n1('et'),n1('une',2),n1('tente'),n1('à',2),n1('quatre-vingt-dix-neuf'),n1('euros',2)])]; qa.jusque('Combien'); phr1.push(qa(`Combien en tout${NBSP}?`));
  const phr2=[phraseE('Un achat de 143 €,',[n2('Un'),n2('achat'),n2('de'),n2('cent'),n2('euros')]),phraseE('un bon de 29 €.',[n2('un',2),n2('bon'),n2('de',2),n2('vingt-neuf'),n2('euros',2)])]; qb.jusque('Combien'); phr2.push(qb('Combien paie'),qb(`le client${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','B',phr1,['256 €','255 €','257 €'],[phraseE('256 − 1 = 255 €',[p1('trop'),p1('trop'),p1('trop'),p1('deux',2),p1('deux',2),p1('euros')])]),
    question('05-question','05b-reponse','C',phr2,['113 €','112 €','114 €'],[phraseE('113 + 1 = 114 €',[p2('rends'),p2('rends'),p2('rends'),p2('cent',3),p2('cent',3),p2('euros')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-ajouter')-.3,'+ 29, − 19 :<br>je calcule<br>de tête&nbsp;!');
  return { clips,FIN,titre:"La caisse de la caissière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
