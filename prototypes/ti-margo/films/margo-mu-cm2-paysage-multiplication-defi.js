/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 27 : « La fibre de la câbleuse », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplication-defi-paysage.json.
   Elsa : 9 étages de 4 appartements, 9 × 4 = 36 ; 15 m par appartement, 36 × 15 = 540 m ; bobine de 600 m, reste 60 m.
   Q1 : 6 étages de 5 appartements, 12 m chacun : A 72, B 360, C 23 → B. Q2 : 8 cartons de 25 boîtiers, 130 posés : A 200, B 33, C 70 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU27P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU27P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU27P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneMU27P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU27P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un IMMEUBLE de et étages de ap appartements, (x, yBas) = coin bas gauche ; plein(étage, appart) de 0 à 1 : la fenêtre s'allume */
function immeubleMU27P(c,x,yBas,w,h,et,ap,plein=()=>0,{num=0}={}){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x,yBas-h,w,h,8); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(x-10,yBas-h-12,w+20,14); const H=h/et, W=w/ap;
  for(let i=0;i<et;i++){ const y=yBas-(i+1)*H; if(i){ c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+H); c.lineTo(x+w,y+H); c.stroke(); }
    for(let j=0;j<ap;j++){ const u=plein(i,j), fx=x+j*W+W*.16, fy=y+H*.17, fw=W*.68, fh=H*.64; c.fillStyle='#4c6a8a'; c.fillRect(fx,fy,fw,fh); if(u>0){ c.globalAlpha=u; c.fillStyle='#ffd43b'; c.fillRect(fx,fy,fw,fh); c.globalAlpha=1; } c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.strokeRect(fx,fy,fw,fh); c.lineWidth=2.5; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.stroke(); } } }
/* Une BOBINE de câble de fibre vue de profil, (x, y) = le centre ; a = l'angle, p = la part de câble encore enroulée */
function bobineMU27P(c,x,y,r,a=0,p=1){ c.save(); c.translate(x,y); c.fillStyle='#c98f4e'; c.strokeStyle='#7a4f1f'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); const R=r*(.3+.5*p); c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.beginPath(); c.arc(0,0,R,0,7); c.fill(); c.stroke(); c.lineWidth=2.5; for(let q=R-9;q>r*.3;q-=9){ c.beginPath(); c.arc(0,0,q,0,7); c.stroke(); }
  c.rotate(a); c.fillStyle='#e0ad6b'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r*.25,0,7); c.fill(); c.stroke(); c.lineWidth=6; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(Math.cos(k*2.1)*r*.25,Math.sin(k*2.1)*r*.25); c.lineTo(Math.cos(k*2.1)*r*.08,Math.sin(k*2.1)*r*.08); c.stroke(); } c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.08,0,7); c.fill(); c.restore(); }
/* Un CARTON de boîtiers, (x, y) = le coin haut gauche */
function cartonMU27P(c,x,y,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-9,y-9,w+18,h+18,14); c.fill(); } c.fillStyle='#d9a866'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,6); c.fill(); c.stroke(); c.fillStyle='#b98345'; c.fillRect(x+2,y+2,w-4,h*.2); c.fillStyle='#f3d9a4'; c.fillRect(x+w*.43,y+2,w*.14,h*.34); }
/* Un BOÎTIER de fibre (la petite box blanche au mur) */
function boitierMU27P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-25,68,50,9); c.fill(); c.stroke(); c.fillStyle='#37b24d'; c.beginPath(); c.arc(-18,-8,5,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(-3,-8,5,0,7); c.fill(); c.fillStyle='#343a40'; c.fillRect(-20,7,40,9); c.restore(); }
/* Un câble orange qui se déroule le long de points, u de 0 à 1 */
function cableMU27P(c,pts,u,ep=9){ if(u<=0) return; let L=0; const l=[]; for(let i=1;i<pts.length;i++){ l.push(Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])); L+=l[i-1]; } let r=L*Math.min(1,u); for(const [co,e] of [['#a33c00',ep+4],['#ff922b',ep]]){ let q=r; c.strokeStyle=co; c.lineWidth=e; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...pts[0]); for(let i=1;i<pts.length&&q>0;i++){ const k=Math.min(1,q/l[i-1]); c.lineTo(pts[i-1][0]+(pts[i][0]-pts[i-1][0])*k,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*k); q-=l[i-1]; } c.stroke(); } }

FILMS['multiplication-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.76,'01-etape1':7.725,'02-etape2':14.78,'03-verifier':6.275,'04-question':19.16,'04b-reponse':14.67,'05-question':19.035,'05b-reponse':15.71,'06-appris':11.23,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplication-defi'];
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
  const m0=M('00-accroche'), m1=M('01-etape1'), m2=M('02-etape2'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Elsa')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqMU27P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU27P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneMU27P(c,T,mA('découpe'),'1. je découpe le défi en étapes',-30,130,60,CRAIE.jaune);
      if(T>=mA('étapes')) for(let k=0;k<2;k++){ c.fillStyle=k?'#8ce99a':'#74c0fc'; c.beginPath(); c.roundRect(30+k*330,190,250,70,16); c.fill(); ecrire(c,'étape '+(k+1),155+k*330,227,44,'#17303f'); if(!k) ecrire(c,'→',320,225,56,CRAIE.blanc); }
      ligneMU27P(c,T,mA('groupes'),'2. je multiplie les groupes égaux',-30,345,60,CRAIE.jaune);
      if(T>=mA('multiplie')){ for(let j=0;j<4;j++) cartonMU27P(c,30+j*120,405,96,74); ecrire(c,'→ ×',595,442,64,CRAIE.blanc); }
      ligneMU27P(c,T,mA('vérifie'),'3. je vérifie que la réponse a du sens',-30,570,60,CRAIE.jaune);
      if(T>=mA('sens')){ c.strokeStyle='#8ce99a'; c.lineWidth=14; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(1072,572); c.lineTo(1092,594); c.lineTo(1130,542); c.stroke(); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('huit')) for(let k=0;k<8;k++){ cartonMU27P(c,-72+(k%4)*143,125+Math.floor(k/4)*140,122,112); if(T>=n2('vingt-cinq')) ecrire(c,'25',-11+(k%4)*143,200+Math.floor(k/4)*140,52,'#4a2c12'); }
        if(T>=n2('huit')) et(n2('huit'),T>=n2('vingt-cinq')?'8 cartons de 25 boîtiers':'8 cartons',205,62,48,BLEU,{maxW:580});
        if(T>=n2('posé')){ boitierMU27P(c,-45,480,1.15); } et(n2('cent'),'déjà posés : 130',245,480,50,ORANGE);
        et(n2('Combien'),`combien en reste-t-il${NBSP}?`,205,640,48,ROSE,{lueur:1,maxW:555}); }
      else { const tM=p2('Huit'), tR=p2('deux',2), t7=p2('soixante-dix'); for(let k=0;k<8;k++){ cartonMU27P(c,-84+k*74,24,62,62,{lueur:T>=tM&&T<p2('deux')?1:0}); ecrire(c,'25',-53+k*74,66,30,'#4a2c12'); }
        fo([[tM,'8'],[p2('fois'),' × '],[p2('vingt-cinq'),'25'],[p2('deux'),' = 200',ORANGE]],205,165,60);
        /* la barre des 200 boîtiers : 130 posés, 70 qui restent */
        if(T>=p2('deux')){ const x0=-80, W=570, y=255, h=82, u=entreE(T,p2('cent'),p2('cent')+1), w1=W*130/200; c.fillStyle='#ffc078'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,W,h,10); c.fill(); if(u>0){ c.fillStyle='#868e96'; c.fillRect(x0+3,y+3,(w1-3)*u,h-6); } if(T>=t7){ c.fillStyle='#8ce99a'; c.fillRect(x0+w1,y+3,W-w1-3,h-6); } c.beginPath(); c.roundRect(x0,y,W,h,10); c.stroke();
          if(u<=0) ecrire(c,'200 boîtiers',x0+W/2,y+h/2+2,48,'#4a2c12'); else if(u>=1){ c.beginPath(); c.moveTo(x0+w1,y); c.lineTo(x0+w1,y+h); c.stroke(); ecrire(c,'130 posés',x0+w1/2,y+h/2+2,46,'#fff'); ecrire(c,T>=t7?'70':'?',x0+w1+(W-w1)/2,y+h/2+2,52,'#17303f'); } }
        fo([[tR,'200'],[p2('moins'),' − '],[p2('cent',2),'130'],[t7,' = 70',VERT]],205,435,66,{lueur:T>=t7&&T<p2("s'arrête")?1:0});
        et(p2("s'arrête"),'✗ A : étape 2 oubliée',205,560,46,ROUGE); et(p2('additionne')-.3,'✗ B : 8 + 25',205,655,46,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const tS=n1('six'), t5=n1('cinq'); if(T>=n1('immeuble')) immeubleMU27P(c,-88,690,262,560,6,5,(i,j)=>T>=t5?entreE(T,t5+j*.1,t5+.2+j*.1):(T>=tS+i*.12?.35:0));
        et(tS,'6 étages',345,165,48,BLEU,{maxW:300}); et(t5,['de 5','appartements'],345,283,44,ORANGE,{maxW:300}); et(n1('douze'),['12 m par','appartement'],345,425,44,VERT,{maxW:300}); if(T>=n1('câble')) cableMU27P(c,[[205,522],[260,504],[320,536],[385,504],[480,522]],entreE(T,n1('câble'),n1('câble')+.8),8);
        et(n1('Combien'),[`combien`,`de mètres${NBSP}?`],345,642,42,ROSE,{lueur:1,maxW:270}); }
      else { const t30=p1('trente'); immeubleMU27P(c,-88,410,180,370,6,5,(i,j)=>entreE(T,p1('six')+(i*5+j)*.04,p1('six')+.2+(i*5+j)*.04));
        et(p1("D'abord"),'étape 1',310,55,44,GRIS); fo([[p1('six'),'6'],[p1('fois'),' × '],[p1('cinq'),'5'],[t30,' = 30',ORANGE]],310,140,56,{maxW:380}); et(t30+.25,'appartements',310,229,42,ORANGE,{maxW:380});
        et(p1('Puis'),'étape 2',310,315,44,GRIS); fo([[p1('trente',2),'30'],[p1('fois',2),' × '],[p1('douze'),'12'],[p1('trois'),' = 360 m',VERT]],205,480,64,{maxW:580,lueur:T>=p1('trois')&&T<p1('oublie')?1:0}); if(T>=p1('câble')) cableMU27P(c,[[120,400],[180,385],[250,412],[330,385],[410,412],[490,392]],entreE(T,p1('câble'),p1('câble')+1),8);
        et(p1('oublie')-.1,'✗ A : 6 × 12, étape 1 oubliée',205,588,40,ROUGE,{maxW:580}); et(p1('additionne')-.2,'✗ C : 6 + 5 + 12',205,668,40,ROUGE); }
    } else if(T>=l3){
      const tB=m3('six'), tA=m3('assez'), tR=m3('restera'), t6=m3('soixante'); bobineMU27P(c,110,270,175,T*.3,T>=tA?1-.9*entreE(T,tA,tA+1.4):1); et(tB,'600 m',110,515,74,ORANGE);
      if(T>=tA-.2){ const x0=370, W=740, y=180, h=130, w=W*.9, u=entreE(T,tA-.2,tA+1.1); c.fillStyle='#ffc078'; c.beginPath(); c.roundRect(x0,y,W,h,12); c.fill(); c.fillStyle='#74c0fc'; c.fillRect(x0+3,y+3,(w-3)*u,h-6); if(T>=t6){ c.fillStyle='#8ce99a'; c.fillRect(x0+w,y+3,W-w-3,h-6); } c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y,W,h,12); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(x0+w,y); c.lineTo(x0+w,y+h); c.stroke(); ecrire(c,'540 m de câble',x0+w/2,y+h/2+3,64,'#17303f'); } }
      et(tA,'assez !',740,95,66,VERT,{lueur:1}); fo([[tR,'600 − 540'],[t6,' = 60 m',VERT]],740,420,82,{lueur:T>=t6?1:0}); et(t6+.3,'de reste',740,570,66,VERT);
    } else if(T>=l2){
      const tQ=m2('quinze'), t36=m2('Trente-six'); c.fillStyle='#ffe8cc'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(-72,150,330,330,10); c.fill(); c.stroke(); c.fillStyle='#b98b55'; c.fillRect(-69,430,324,47); c.fillStyle='#a5d8ff'; c.strokeStyle='#fff'; c.lineWidth=8; c.fillRect(-35,200,120,110); c.strokeRect(-35,200,120,110); c.fillStyle='#8a5a2b'; c.fillRect(-40,395,130,12); c.fillRect(-30,405,10,28); c.fillRect(70,405,10,28); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-20,330,90,60,6); c.fill();
      cableMU27P(c,[[230,640],[230,440],[185,440],[185,330]],entreE(T,m2('faut'),tQ+.3),9); boitierMU27P(c,185,300,1.1); bobineMU27P(c,230,625,62,T*.8);
      et(m2('appartement'),T>=tQ?'1 appartement : 15 m':'1 appartement',128,72,50,BLEU,{maxW:420});
      fo([[t36,'36'],[m2('fois'),' × '],[m2('quinze',2),'15']],740,85,84); fo([[m2('trente-six',2),'36'],[m2('fois',2),' × '],[m2('dix'),'10'],[m2('trois'),' = 360',ORANGE]],740,235,76); fo([[m2('trente-six',3),'36'],[m2('fois',3),' × '],[m2('cinq'),'5'],[m2('cent',2),' = 180',ORANGE]],740,380,76);
      fo([[m2('quatre-vingts')+.5,'360 + 180'],[m2('Cinq',2),' = 540 m',VERT]],740,555,84,{maxW:780,lueur:T>=m2('Cinq',2)?1:0});
    } else if(T>=l1){
      const tN=m1('neuf'), t4=m1('quatre'), tF=m1('trente-six'); immeubleMU27P(c,-60,700,420,670,9,4,(i,j)=>T>=m1('Neuf',2)?entreE(T,m1('Neuf',2)+(i*4+j)*.035,m1('Neuf',2)+.2+(i*4+j)*.035):(T>=tN&&T<t4?entreE(T,tN+i*.1,tN+i*.1+.2)*.4:(T>=t4&&i===0?1:0)));
      et(tN,'9 étages',770,130,78,BLEU); et(t4,['4 appartements','par étage'],770,310,70,ORANGE); fo([[m1('Neuf',2),'9'],[m1('fois'),' × '],[m1('quatre',2),'4'],[tF,' = 36',VERT]],770,510,104,{lueur:T>=tF?1:0}); et(m1('appartements',2),'appartements',770,660,62,VERT);
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='rgba(255,255,255,.8)'; for(const [x,y] of [[120,110],[190,95],[255,115]]){ c.beginPath(); c.arc(x,y+50,38,0,7); c.fill(); } c.fillStyle='#c9b79c'; c.fillRect(-120,610,1300,110);
      immeubleMU27P(c,520,620,560,590,5,4,(i,j)=>T>=m0('jusqu\'à')?entreE(T,m0("jusqu'à")+(i*4+j)*.07,m0("jusqu'à")+.2+(i*4+j)*.07):0);
      c.strokeStyle='#868e96'; c.lineWidth=8; for(const x of [500,1100]){ c.beginPath(); c.moveTo(x,620); c.lineTo(x,20); c.stroke(); } c.lineWidth=6; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(494,620-k*118); c.lineTo(1106,620-k*118); c.stroke(); }
      const b=.5+.5*Math.sin(T*2.4), hx=330-70*1.06, hy=-296-b*26, dx=98, dy=-330+b*30; bobineMU27P(c,10,560,108,T*1.4,.9-.02*T);
      cableMU27P(c,[[85,492],[255,690+hy*1.04],[330+dx*1.04,690+dy*1.04],[470,300],[486,250],[486,40]],1,10);
      persoMU27P(c,330,690,1.04,{peau:'#f1c27d',cheveux:'#7a3e12',coupe:'long',haut:'#1c7ed6',bas:'#364fc7',chauss:'#5c3a1e',coiffe:'casque',harnais:1,gants:'#ffd43b',mains:[[-72,hy],[dx,dy]]});
      et(m0('Elsa'),'Elsa',345,75,60,BLEU,{}); et(m0('câbleuse'),'câbleuse',65,75,56,VERT); et(m0('fibre'),'câble de fibre',74,335,44,ORANGE,{maxW:300}); et(m0('immeubles'),'immeuble',800,72,54,GRIS); et(m0('défi'),'un défi en 2 étapes !',760,646,56,ROSE,{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('6 étages',[n1('six'),n1('étages')]),phraseE('de 5 appartements,',[n1('de'),n1('cinq'),n1('appartements')]),phraseE('12 m de câble chacun.',[n1('douze'),n1('mètres'),n1('de',2),n1('câble'),n1('par')])]; qa.jusque('Combien'); phr1.push(qa(`Combien de mètres${NBSP}?`));
  const phr2=[phraseE('8 cartons de 25.',[n2('huit'),n2('cartons'),n2('de'),n2('vingt-cinq')]),phraseE('130 déjà posés.',[n2('cent'),n2('cent'),n2('trente')])]; qb.jusque('Combien'); phr2.push(qb('Combien lui'),qb(`en reste-t-il${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','B',phr1,['72','360','23'],[phraseE('30 × 12 = 360 m',[p1('trente',2),p1('fois',2),p1('douze'),p1('trois'),p1('trois'),p1('mètres')])]),
    question('05-question','05b-reponse','C',phr2,['200','33','70'],[phraseE('200 − 130 = 70',[p2('deux',2),p2('moins'),p2('cent',2),p2('soixante-dix'),p2('soixante-dix')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-etape1')-.3,'Un défi<br>en deux<br>étapes&nbsp;!');
  return { clips,FIN,titre:"La fibre de la câbleuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
