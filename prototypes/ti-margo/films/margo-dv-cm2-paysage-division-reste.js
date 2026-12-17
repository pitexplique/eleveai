/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 35 : « Les bouteilles de la trieuse », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-reste-paysage.json.
   Chloé range 50 bouteilles par 6 : 8 caisses pleines, reste 2 ; pour TOUT ranger : 9 caisses. Reste < diviseur.
   Q1 : 38 canettes, sacs de 5, tout ranger : A 7, B 8, C 3 → B. Q2 : 45 cartons, piles de 8, piles complètes : A 5, B 360, C 6 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV35P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV35P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV35P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV35P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV35P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,gilet=0,rayures=null,teinte="#2b8a3e",mains=[[-74,-250],[74,-250]]}={}){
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
  if(gilet){ c.fillStyle=gilet; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,190,24); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(-61,-290,122,18); c.fillRect(-61,-245,122,18); c.fillRect(-42,-384,14,94); c.fillRect(28,-384,14,94); c.beginPath(); c.moveTo(0,-382); c.lineTo(0,-197); c.stroke(); }
  if(rayures){ c.fillStyle=rayures; for(let k=-2;k<3;k++) c.fillRect(k*19-4,-304,8,186); }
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
  if(coiffe==='casquette'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Une BOUTEILLE de verre, (x, yBas), h = hauteur */
const VERRESDV35P=['#51cf66','#b08968','#74c0fc','#38a169'];
function boutDV35P(c,x,yBas,h,k=0){ c.save(); c.translate(x,yBas); c.scale(h/100,h/100); c.lineJoin='round'; c.fillStyle=VERRESDV35P[k%4]; c.strokeStyle='rgba(10,30,20,.7)'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-17,0); c.lineTo(-17,-52); c.quadraticCurveTo(-16,-66,-7,-74); c.lineTo(-7,-96); c.lineTo(7,-96); c.lineTo(7,-74); c.quadraticCurveTo(16,-66,17,-52); c.lineTo(17,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-11,-50,6,40); c.fillStyle='rgba(255,255,255,.8)'; c.fillRect(-9,-99,18,7); c.restore(); }
/* Une CAISSE de bouteilles, (x, yBas), w = largeur ; n = bouteilles dedans (6 places) ; dash = en pointillés */
const placeDV35P=(x,yBas,w,k)=>[x+((k%3)-1)*w*.3,yBas-w*(k<3?.3:.1)];
function caisseDV35P(c,x,yBas,w,n=6,{dash=0,lueur=0,txt=''}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-8,yBas-w*.88,w+16,w*.88+8,14); c.fill(); }
  c.lineWidth=Math.max(3,w*.022); if(dash){ c.setLineDash([13,9]); c.strokeStyle='#ffa94d'; } else { c.fillStyle='#5c3d1e'; c.strokeStyle='#3d2610'; c.beginPath(); c.roundRect(x-w/2,yBas-w*.5,w,w*.5,6); c.fill(); c.stroke(); }
  for(let k=0;k<n;k++){ const [a,b]=n===2?[x+(k-.5)*w*.36,yBas-w*.08]:placeDV35P(x,yBas,w,k); boutDV35P(c,a,b,w*.55,k+(w|0)); }
  c.fillStyle=dash?'rgba(255,169,77,.28)':'#d9a866'; if(!dash) c.strokeStyle='#7a4f1f'; c.beginPath(); c.roundRect(x-w/2,yBas-w*.28,w,w*.28,6); c.fill(); if(dash){ c.beginPath(); c.roundRect(x-w/2,yBas-w*.5,w,w*.5,6); } c.stroke(); c.setLineDash([]);
  if(txt) ecrire(c,txt,x,yBas-w*.13,w*.26,dash?'#fff':'#4a2c12'); }
/* Une CANETTE, (x, yBas), h */
function canetteDV35P(c,x,yBas,h,k=0){ const w=h*.56; c.fillStyle=['#e03131','#1c7ed6','#f59f00'][k%3]; c.strokeStyle='rgba(0,0,0,.6)'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,h*.1); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; c.fillRect(x-w*.42,yBas-h,w*.84,h*.12); c.fillRect(x-w*.42,yBas-h*.1,w*.84,h*.08); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(x,yBas-h*.5,w*.3,h*.15,-.4,0,7); c.fill(); }
/* Un SAC de canettes transparent, (x, yBas), w ; n canettes dedans ; dash = le sac de plus */
function sacDV35P(c,x,yBas,w,n,{dash=0,lueur=0}={}){ const h=w*1.12; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-8,yBas-h-8,w+16,h+16,20); c.fill(); }
  c.save(); c.lineJoin='round'; if(dash) c.setLineDash([12,8]); c.fillStyle=dash?'rgba(255,169,77,.25)':'rgba(208,235,255,.3)'; c.strokeStyle=dash?'#ffa94d':'#d0ebff'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w*.16,yBas-h*.8); c.lineTo(x-w*.32,yBas-h); c.lineTo(x+w*.32,yBas-h); c.lineTo(x+w*.16,yBas-h*.8); c.quadraticCurveTo(x+w*.56,yBas-h*.62,x+w*.48,yBas-h*.04); c.quadraticCurveTo(x,yBas+h*.04,x-w*.48,yBas-h*.04); c.quadraticCurveTo(x-w*.56,yBas-h*.62,x-w*.16,yBas-h*.8); c.closePath(); c.fill(); c.stroke(); c.setLineDash([]);
  for(let k=0;k<n;k++){ const bas=k<3, m=bas?Math.min(n,3):n-3, i=bas?k:k-3; canetteDV35P(c,x+(i-(m-1)/2)*w*.27,yBas-h*(bas?.06:.39),w*.35,k+n); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w*.17,yBas-h*.8); c.lineTo(x+w*.17,yBas-h*.8); c.stroke(); c.restore(); }
/* Une PILE de n cartons pliés, (x, yBas), w, e = l'épaisseur d'un carton */
function pileDV35P(c,x,yBas,w,n,e,{lueur=0,rouge=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-8,yBas-n*e-8,w+16,n*e+16,8); c.fill(); } for(let k=0;k<n;k++){ const d=((k*37)%7-3)*w*.008; c.fillStyle=rouge?(k%2?'#ffa8a8':'#ff8787'):(k%2?'#d9a866':'#c48d4c'); c.strokeStyle=rouge?'#a61e1e':'#6f4518'; c.lineWidth=Math.min(3,e*.18); c.beginPath(); c.roundRect(x-w/2+d,yBas-(k+1)*e,w,e,Math.min(3,e*.2)); c.fill(); c.stroke(); } }
/* Un BAC de tri, (x, yBas), w, h */
function bacDV35P(c,x,yBas,w,h,coul,txt){ c.fillStyle='#343a40'; for(const d of [-.34,.34]){ c.beginPath(); c.arc(x+d*w,yBas-12,13,0,7); c.fill(); } c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.43,yBas-14); c.lineTo(x-w*.43,yBas-14); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w/2-8,yBas-h-12,w+16,22,8); c.fill(); c.stroke(); if(txt) ecrire(c,txt,x,yBas-h*.5,txt.length>7?40:46,'#fff'); }
/* Un CARTON ouvert, une bouteille en plastique */
function cartonDV35P(c,x,yBas,w){ c.fillStyle='#d9a866'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-w*.62,w,w*.62,4); c.fill(); c.stroke(); c.fillStyle='#b98243'; c.fillRect(x-w*.08,yBas-w*.62,w*.16,w*.62); }
function plastDV35P(c,x,yBas,h){ c.save(); c.translate(x,yBas); c.scale(h/100,h/100); c.fillStyle='rgba(165,216,255,.95)'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.roundRect(-19,-76,38,76,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-17,-72); c.lineTo(-7,-90); c.lineTo(7,-90); c.lineTo(17,-72); c.fill(); c.stroke(); c.fillStyle='#1971c2'; c.fillRect(-9,-102,18,13); c.fillStyle='#fff'; c.fillRect(-18,-52,36,20); c.restore(); }

FILMS['division-reste']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.025,'01-division':13.24,'02-question-du-reste':13.395,'03-reste-petit':5.905,'04-question':16.68,'04b-reponse':14.92,'05-question':17.295,'05b-reponse':14.595,'06-appris':12.785,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-division':1.2,'02-question-du-reste':1.2,'03-reste-petit':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-reste'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}#carte .q{font-size:42px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-division'), m2=M('02-question-du-reste'), m3=M('03-reste-petit'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Chloé')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV35P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV35P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      fo([[mA('Cinquante'),'50'],[mA("c'est"),' = '],[mA('six'),'6'],[mA('fois'),' × '],[mA('huit'),'8'],[mA('plus'),' + '],[mA('deux'),'2',ROUGE]],400,130,90,{lueur:T>=mA('deux')&&T<mA('Le')?1:0});
      fo([[mA('reste'),'reste',ROUGE],[mA('petit'),' < '],[mA('diviseur'),'diviseur']],400,300,74);
      ligneDV35P(c,T,mA('tout'),'pour TOUT ranger :',-40,465,64,CRAIE.jaune); ligneDV35P(c,T,mA('souvent'),'souvent un groupe de plus',-40,570,64,CRAIE.faux);
      if(T>=mA('Cinquante')) caisseDV35P(c,925,260,200,6,{txt:'6'}); if(T>=mA('groupe')) caisseDV35P(c,925,510,200,2,{dash:1}),ecrire(c,'+ 1',925,575,62,'#ffa94d');
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t5=n2('quarante-cinq'); if(T>=t5) pileDV35P(c,40,590,220,45,9.6); et(t5,'45 cartons pliés',205,62,50,BLEU,{maxW:580}); if(T>=n2('huit')) pileDV35P(c,355,430,170,8,22); et(n2('piles'),'piles de 8',350,500,50,ORANGE); if(T<n2('huit')&&T>=n2('piles')){} et(n2('Combien'),'piles COMPLÈTES ?',205,658,50,ROSE,{lueur:1}); }
      else { const t4=p2('Quarante-cinq'), t5=p2('cinq'), tr=p2('reste'), tP=p2('cinq',3), t6=p2('sixième'); for(let j=0;j<6;j++){ const n=j<5?8:5, t=j<5?p2('huit')+j*.12:tr; if(T>=t){ pileDV35P(c,-44+j*100,285,76,n,19,{rouge:j===5,lueur:(j<5&&T>=tP&&T<t6)?1:0}); ecrire(c,j<5?'8':'5',-44+j*100,318,46,j<5?CRAIE.blanc:CRAIE.faux); } }
        fo([[t4,'45'],[p2('divisé'),' ÷ '],[p2('huit'),'8'],[t5,' = 5',VERT],[tr,', reste 5',ROUGE]],205,62,58,{maxW:580});
        et(tP,'5 piles complètes',205,405,50,VERT,{lueur:T<t6?1:0}); fo([[p2("n'aurait"),'8 × 5'],[p2('cinq',4),' + 5',ROUGE],[p2('cartons'),' = 45']],205,500,56);
        et(p2('multiplie')-.2,'✗ B : 45 × 8',205,593,44,ROUGE); et(p2('compte')-.2,"✗ C : 6e pile pas finie",205,670,44,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t3=n1('trente-huit'); if(T>=t3) for(let i=0;i<38;i++) canetteDV35P(c,-55+(i%10)*58,172+Math.floor(i/10)*76,62,i); et(t3,'38 canettes',205,58,50,BLEU); if(T>=n1('sacs')) sacDV35P(c,40,590,135,T>=n1('cinq')?5:0); et(n1('sacs'),T>=n1('cinq')?'sacs de 5':'sacs',300,520,54,ORANGE); et(n1('tout'),'pour TOUT ranger ?',205,662,50,ROSE,{lueur:1}); }
      else { const t3=p1('Trente-huit'), tc=p1('cinq'), t7=p1('sept'), tr=p1('reste'), tS=p1('sept',2), t1=p1('un'), tp=p1('plus'), t8=p1('huit');
        for(let j=0;j<7;j++) if(T>=tc+j*.1) sacDV35P(c,-12+(j%4)*145,262+Math.floor(j/4)*162,122,5,{lueur:T>=tS&&T<t1?1:0}); if(T>=tr) sacDV35P(c,-12+3*145,424,122,3,{dash:T>=tp?1:1,lueur:T>=tp&&T<t8?1:0});
        fo([[t3,'38'],[p1('divisé'),' ÷ '],[tc,'5'],[t7,' = 7',VERT],[tr,', reste 3',ROUGE]],205,62,58,{maxW:580});
        fo([[tS,'7 sacs'],[t1,' + 1 sac',ORANGE],[t8,' = 8 sacs',VERT]],205,490,56,{maxW:575,lueur:T>=t8&&T<p1('oublie')?1:0});
        et(p1('oublie')-.2,'✗ A : 3 canettes oubliées',205,592,44,ROUGE,{maxW:580}); et(p1('donne')-.2,"✗ C : c'est le reste",205,670,44,ROUGE); }
    } else if(T>=l3){
      fo([[m3('reste'),'le reste',ROUGE],[m3('petit'),' < '],[m3('diviseur'),'le diviseur']],528,95,80);
      if(T>=m3('deux')){ boutDV35P(c,170,500,250,0); boutDV35P(c,290,500,250,1); } if(T>=m3('petit',2)) ecrire(c,'<',505,390,190,CRAIE.jaune); if(T>=m3('six')) caisseDV35P(c,810,500,330,6,{txt:'6'});
      fo([[m3('deux'),'2',ROUGE],[m3('petit',2),' < '],[m3('six'),'6']],528,620,104,{lueur:T>=m3('six')?1:0});
    } else if(T>=l2){
      const tH=m2('Huit'), tN=m2('Neuf'), tQ2=m2('Combien',2); et(m2('reste'),T>=m2('change')?'le reste change la réponse !':'le reste',528,70,64,ROUGE);
      for(let j=0;j<8;j++) caisseDV35P(c,-28+j*138,270,122,6,{txt:'6',lueur:T>=tH&&T<tQ2?1:0}); if(T>=tN) caisseDV35P(c,1076,270,122,2,{dash:1}); else { boutDV35P(c,1055,258,67,0); boutDV35P(c,1097,258,67,1); }
      et(m2('caisses'),['caisses','PLEINES ?'],235,405,58,BLEU); et(m2('caisses',2),['pour TOUT','ranger ?'],810,405,58,ORANGE);
      et(tH,'8',235,605,100,VERT,{lueur:T<tQ2?1:0}); et(tN,'9',810,605,100,VERT,{lueur:1});
    } else if(T>=l1){
      const t0=m1('cinquante'), td=m1('cinquante',2), tv=m1('six',2)-.1, t8=m1('huit'), tr=m1('reste'), tV=m1('six',3);
      if(T>=t0){ const vol=[]; const n=Array(8).fill(0); for(let i=0;i<50;i++){ const gx=-55+(i%10)*80, gy=250+Math.floor(i/10)*100, j=Math.floor(i/6); const u=j<8?entreE(T,tv+j*.16,tv+j*.16+.6):entreE(T,tr-.3,tr+.3), e=u*u*(3-2*u); if(j<8&&u>=1){ n[j]++; continue; } const fx=j<8?placeDV35P(5+(j%4)*212,330+Math.floor(j/4)*212,188,i%6):[885+(i-48)*95,465]; const h=84+((j<8?103:140)-84)*e; vol.push([gx+(fx[0]-gx)*e,gy+(fx[1]-gy)*e,h,i]); }
        if(T>=tv-.3) for(let j=0;j<8;j++) caisseDV35P(c,5+(j%4)*212,330+Math.floor(j/4)*212,188,n[j],{txt:'6'}); for(const v of vol) boutDV35P(c,...v); }
      if(T<td){ et(t0,'50 bouteilles en verre',350,70,64,BLEU); et(m1('caisses'),T>=m1('six')?['caisses','de 6']:'caisses',950,220,62,ORANGE); if(T>=m1('caisses')) caisseDV35P(c,950,520,210,0,{txt:T>=m1('six')?'6':''}); }
      fo([[td,'50'],[m1('divisé'),' ÷ '],[m1('six',2),'6'],[t8,' = 8',VERT],[tr,', reste 2',ROUGE]],528,70,76,{lueur:T>=tr&&T<tV?1:0});
      et(m1('pleines'),['8 caisses','pleines'],945,222,54,VERT); et(m1('deux'),'reste 2',935,540,58,ROUGE);
      fo([[tV,'6'],[m1('fois'),' × '],[m1('huit',2),'8'],[m1('plus'),' + '],[m1('deux',2),'2',ROUGE],[m1('cinquante',3),' = 50']],400,640,76,{lueur:T>=m1('cinquante',3)?1:0});
    } else { /* l'accroche */
      c.fillStyle='#dbe4ea'; c.fillRect(-120,0,1300,720); c.fillStyle='#c5d2db'; for(let k=0;k<7;k++) c.fillRect(-110+k*190,0,14,470); c.fillStyle='#8f9aa3'; c.fillRect(-120,560,1300,160); c.fillStyle='#f1f3f5'; c.strokeStyle='#90a4ae'; c.lineWidth=5; for(const x of [560,830]){ c.beginPath(); c.rect(x,160,220,130); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+110,160); c.lineTo(x+110,290); c.stroke(); }
      const b=Math.sin(T*2.2); persoDV35P(c,230,745,1.08,{peau:'#c68642',haut:'#1971c2',bas:'#343a40',gilet:'#d4f542',coupe:'chignon',cheveux:'#2b1a10',mains:[[-90,-300],[92+b*18,-300]]});
      c.fillStyle='#495057'; for(const x of [-60,200,470,740,1010]) c.fillRect(x,500,22,210); c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(-140,440,1340,66,10); c.fill(); c.stroke(); c.fillStyle='#868e96'; for(let k=0;k<17;k++){ const x=((k*84+T*55)%1428)-160; c.fillRect(x,446,6,54); } c.fillStyle='#adb5bd'; for(let k=0;k<12;k++){ c.beginPath(); c.arc(-90+k*112,493,12,0,7); c.fill(); }
      for(let k=0;k<9;k++){ const x=((k*156+T*55)%1404)-150; if(k%3===0) plastDV35P(c,x,446,98); else if(k%3===1) cartonDV35P(c,x,446,104); else canetteDV35P(c,x,446,74,k); }
      c.fillStyle='#ffa94d'; c.strokeStyle='#b35c00'; c.lineWidth=3; for(const x of [230-97,230+99+b*19]){ c.beginPath(); c.arc(x,745-324,21,0,7); c.fill(); c.stroke(); }
      for(const [x,w,coul] of [['plastique',500,'#e6a700'],['carton',770,'#1971c2'],['métal',1025,'#5f6b76']]) bacDV35P(c,w,712,232,150,coul,T>=m0(x)?x:'');
      et(m0('Chloé'),'Chloé',30,75,60,BLEU); et(m0('trieuse'),'trieuse',420,75,56,VERT); et(m0('centre'),'centre de tri',850,75,56,GRIS); et(m0('recycle')-.3,'pour les recycler',805,228,50,ROSE,{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('38 canettes, sacs de 5.',[n1('trente-huit'),n1('canettes'),n1('sacs'),n1('cinq'),n1('cinq')]),qa('Combien de sacs faut-il'),qa(`pour tout ranger${NBSP}?`)],['7','8','3'],[phraseE('7 sacs + 1 sac = 8',[p1('sept',2),p1('sacs'),p1('un'),p1('un'),p1('sac'),p1('huit'),p1('huit')])]),
    question('05-question','05b-reponse','A',[phraseE('45 cartons, piles de 8.',[n2('quarante-cinq'),n2('cartons'),n2('piles'),n2('huit'),n2('huit')]),qb('Combien de piles'),qb(`complètes${NBSP}?`)],['5','360','6'],[phraseE('5 piles complètes',[p2('cinq',3),p2('piles'),p2('complètes')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-division')-.3,'50 ÷ 6 = 8,<br>reste 2&nbsp;:<br>et alors&nbsp;?');
  return { clips,FIN,titre:"Les bouteilles de la trieuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
