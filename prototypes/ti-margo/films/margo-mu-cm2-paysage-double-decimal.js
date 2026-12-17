/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 29 : « La pâte du pizzaiolo », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-double-decimal-paysage.json.
   Luca double sa recette : farine 1,35 kg → 2,7 kg ; eau 0,85 L → 1,7 L (10 dixièmes = 1 unité) ; le double = le nombre + le nombre.
   Q1 : tomates 2,6 kg, doublées : A 5,2, B 4,12, C 4,6 → A. Q2 : 7,4 kg = le double d'hier : A 14,8, B 3,7, C 5,4 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU29P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU29P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU29P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneMU29P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU29P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un SAC de farine, (x, yBas), w = largeur ; txt = ce qui est écrit dessus */
function sacMU29P(c,x,yBas,w,txt='',{lueur=0,t=.26}={}){ const h=w*1.2; c.save(); c.translate(x,yBas); c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-h-12,w+24,h+24,24); c.fill(); } c.fillStyle='#f3e3c3'; c.strokeStyle='#8a6d3b'; c.lineWidth=Math.max(3,w*.022); c.beginPath(); c.moveTo(-w*.42,-h*.86); c.quadraticCurveTo(-w*.54,-h*.45,-w*.48,-4); c.quadraticCurveTo(0,6,w*.48,-4); c.quadraticCurveTo(w*.54,-h*.45,w*.42,-h*.86); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e3cc9c'; c.beginPath(); c.roundRect(-w*.44,-h,w*.88,h*.17,w*.04); c.fill(); c.stroke();
  c.strokeStyle='#c99a3a'; c.lineWidth=Math.max(2.5,w*.02); c.lineCap='round'; c.beginPath(); c.moveTo(0,-h*.54); c.lineTo(0,-h*.78); for(let k=0;k<3;k++){ c.moveTo(0,-h*(.58+k*.06)); c.lineTo(-w*.08,-h*(.63+k*.06)); c.moveTo(0,-h*(.58+k*.06)); c.lineTo(w*.08,-h*(.63+k*.06)); } c.stroke(); if(txt) ecrire(c,txt,0,-h*.27,w*t,'#5c3317'); c.restore(); }
/* Une CARAFE d'eau, (x, yBas), w = largeur ; p = la part remplie */
function carafeMU29P(c,x,yBas,w,p=.85){ const h=w*1.35; c.save(); c.translate(x,yBas); c.lineJoin='round'; c.strokeStyle='#d0ebff'; c.lineWidth=w*.07; c.beginPath(); c.arc(w*.52,-h*.55,w*.22,-1.4,1.4); c.stroke(); c.fillStyle='rgba(208,235,255,.35)'; c.beginPath(); c.roundRect(-w/2,-h,w,h,w*.1); c.fill(); c.save(); c.clip(); c.fillStyle='#339af0'; c.fillRect(-w/2,-h*p*.95,w,h); c.fillStyle='#74c0fc'; c.fillRect(-w/2,-h*p*.95,w,6); c.restore(); c.strokeStyle='#e7f5ff'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,w*.1); c.stroke(); c.restore(); }
/* Une TOMATE ; une CAISSE de tomates (x = milieu, yBas) */
function tomateMU29P(c,x,y,r){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,r,r*.88,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-r*.4,y-r*.35,r*.22,r*.14,-.6,0,7); c.fill(); c.fillStyle='#2f9e44'; c.beginPath(); for(let k=0;k<5;k++){ const a=k*1.2566-1.57; c.lineTo(x+Math.cos(a)*r*.55,y-r*.72+Math.sin(a)*r*.22); c.lineTo(x+Math.cos(a+.63)*r*.18,y-r*.72+Math.sin(a+.63)*r*.08); } c.closePath(); c.fill(); }
function caisseMU29P(c,x,yBas,w,txt=''){ const h=w*.4, r=w*.105; for(let i=0;i<4;i++) tomateMU29P(c,x-w*.31+i*w*.206,yBas-h-r*.75,r); for(let i=0;i<5;i++) tomateMU29P(c,x-w*.4+i*w*.2,yBas-h-r*.05,r); c.fillStyle='#d9a866'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; for(let k=0;k<2;k++){ c.beginPath(); c.roundRect(x-w/2,yBas-h+k*h*.5,w,h*.5,5); c.fill(); c.stroke(); } if(txt){ c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.86,w*.72,h*.72,8); c.fill(); ecrire(c,txt,x,yBas-h*.48,w*.17,'#c92a2a'); } }
/* Une PIZZA, (x, y) = le centre */
function pizzaMU29P(c,x,y,r){ c.save(); c.translate(x,y); c.fillStyle='#d9973f'; c.strokeStyle='#8a5518'; c.lineWidth=r*.05; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='#e8472b'; c.beginPath(); c.arc(0,0,r*.83,0,7); c.fill(); c.fillStyle='#fff3bf'; for(const [a,d,k] of [[.3,.45,.2],[1.6,.5,.22],[2.9,.48,.19],[4.2,.5,.21],[5.4,.48,.2],[0,0,.2]]){ c.beginPath(); c.ellipse(Math.cos(a)*d*r,Math.sin(a)*d*r,k*r,k*r*.8,a,0,7); c.fill(); } c.fillStyle='#2f9e44'; for(const a of [.95,2.3,3.6,4.8,6]){ c.beginPath(); c.ellipse(Math.cos(a)*r*.48,Math.sin(a)*r*.48,r*.12,r*.06,a+.6,0,7); c.fill(); } c.restore(); }
/* Une BARRE d'une unité coupée en 10 dixièmes ; n = le nombre (décimal) de dixièmes coloriés */
function dixiemesMU29P(c,x,y,w,h,n,coul){ c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); if(n>0){ c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w*Math.min(10,n)/10,h,8); c.fill(); } c.strokeStyle='#f8f9fa'; c.lineWidth=3; for(let k=1;k<10;k++){ c.beginPath(); c.moveTo(x+w*k/10,y); c.lineTo(x+w*k/10,y+h); c.stroke(); } c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,8); c.stroke(); }

FILMS['double-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.005,'01-double':19.125,'02-retenue':11.275,'03-ajouter':8.45,'04-question':19.9,'04b-reponse':20.51,'05-question':20.74,'05b-reponse':14.36,'06-appris':12.825,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-double':1.2,'02-retenue':1.2,'03-ajouter':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['double-decimal'];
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
  const m0=M('00-accroche'), m1=M('01-double'), m2=M('02-retenue'), m3=M('03-ajouter'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Luca')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqMU29P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU29P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneMU29P(c,T,mA('double'),'le double : × 2',-30,120,64,CRAIE.jaune); if(T>=mA('double')) sacMU29P(c,760,180,100,''); if(T>=mA('fois')){ ecrire(c,'→',865,120,64); sacMU29P(c,975,180,100,''); sacMU29P(c,1085,180,100,''); }
      ligneMU29P(c,T,mA('double',2),'je double la partie entière,',-30,290,60,CRAIE.jaune); ligneMU29P(c,T,mA('puis'),'puis la partie après la virgule',-30,375,60,CRAIE.jaune);
      fo([[mA('dix'),'10 dixièmes'],[mA('font'),' = '],[mA('une'),'1 unité',ORANGE]],528,500,66); fo([[mA('zéro'),'0,6'],[mA('fois',2),' × '],[mA('deux',2),'2'],[mA('un'),' = 1,2',VERT]],528,625,78,{lueur:T>=mA('un')?1:0});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const X0=-85, W=580; if(!rep){ if(T>=n2('Luca')) sacMU29P(c,-18,255,130,''); et(n2('soir'),'ce soir',205,58,48,BLEU); if(T>=n2('sept')) et(n2('sept'),['7,4 kg','de farine'],280,185,54,ORANGE);
        if(T>=n2('double')){ c.fillStyle='#ffc078'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(X0,300,W,74,10); c.fill(); c.stroke(); ecrire(c,'ce soir : 7,4',X0+W/2,339,48,'#4a2c12'); et(n2('double'),"= le double d'hier",205,440,50,GRIS); }
        if(T>=n2("d'hier")){ c.fillStyle='rgba(140,233,154,.25)'; c.strokeStyle='#8ce99a'; c.setLineDash([14,10]); c.lineWidth=5; c.beginPath(); c.roundRect(X0,515,W/2,74,10); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,`hier : ?`,X0+W/4,554,48,CRAIE.ok); } et(n2('Combien'),`combien hier${NBSP}?`,205,658,50,ROSE,{lueur:1}); }
      else { const th=p2('Hier'), tm=p2('moitié'), t3=p2('trois'); et(th,'hier = la moitié de ce soir',205,62,50,BLEU,{maxW:580}); c.fillStyle='#ffc078'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(X0,130,W,74,10); c.fill(); c.stroke(); ecrire(c,'ce soir : 7,4',X0+W/2,169,48,'#4a2c12');
        const u=entreE(T,tm,tm+.7); if(u>0){ c.fillStyle='#8ce99a'; c.beginPath(); c.roundRect(X0,225,W/2*u,74,10); c.fill(); c.stroke(); } if(T>=t3) ecrire(c,'hier : 3,7',X0+W/4,264,48,'#17303f'); if(T>=p2('trois',2)){ c.fillStyle='#8ce99a'; c.beginPath(); c.roundRect(X0+W/2,225,W/2,74,10); c.fill(); c.stroke(); ecrire(c,'3,7',X0+W*.75,264,48,'#17303f'); }
        fo([[p2('trois',2),'3,7'],[p2('fois'),' × '],[p2('deux'),'2'],[p2('font'),' = '],[p2('sept',3),'7,4',VERT]],205,400,74,{lueur:T>=p2('sept',3)&&T<p2('double')?1:0});
        et(p2('double')-.2,'✗ A : doublé encore',205,530,46,ROUGE); et(p2('enlève')-.2,['✗ C : − 2 au lieu','de la moitié'],205,640,44,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ if(T>=n1('demande')) caisseMU29P(c,205,300,300,T>=n1('deux')?'2,6 kg':''); et(n1('sauce'),T>=n1('tomates')?'tomates pour la sauce':'pour la sauce',205,62,48,BLEU,{maxW:580}); if(T>=n1('doublée')-.3){ caisseMU29P(c,55,588,270,'2,6 kg'); caisseMU29P(c,355,588,270,'2,6 kg'); } if(T>=n1('doublée')-.3) et(n1('doublée')-.3,'recette doublée : × 2',205,368,48,ORANGE,{maxW:580});
        if(T>=n1('Combien')) et(n1('Combien'),`combien de kilos${NBSP}?`,205,661,50,ROSE,{lueur:1}); }
      else { const t4=p1('quatre'), tz=p1('Zéro'), tu=p1('un'), td=p1('douze'), tQ=p1('Quatre',2); fo([[p1('Deux'),'2'],[p1('fois'),' × '],[p1('deux',2),'2'],[t4,' = 4',BLEU]],205,62,60); fo([[tz,'0,6'],[p1('fois',2),' × '],[p1('deux',3),'2'],[tu,' = 1,2',ORANGE]],205,162,60);
        if(T>=td){ dixiemesMU29P(c,-85,228,370,52,10,T>=p1('unité')?'#74c0fc':'#ffa94d'); c.fillStyle='#ffa94d'; c.strokeStyle='#f8f9fa'; c.lineWidth=4; for(let k=0;k<2;k++){ c.beginPath(); c.rect(320+k*37,228,37,52); c.fill(); c.stroke(); } if(T<p1('unité')) et(td,'12 dixièmes',205,330,42,ORANGE); else { et(p1('unité'),'1 unité',100,330,42,BLEU); et(p1('dixièmes',2),'2 dixièmes',385,330,42,ORANGE,{maxW:232}); } }
        fo([[tQ,'4',BLEU],[p1('plus'),' + '],[p1('un',2),'1,2',ORANGE],[p1('cinq'),' = 5,2 kg',VERT]],205,445,66,{maxW:550,lueur:T>=p1('cinq')&&T<p1('oublie')?1:0}); et(p1('oublie'),'✗ B : 12 dixièmes = 1,2',205,565,44,ROUGE,{maxW:580}); et(p1('double')-.3,'✗ C : partie entière seule',205,655,44,ROUGE,{maxW:580}); }
    } else if(T>=l3){
      const ta=m3('ajouté'), t1=m3('un'), tp=m3('plus'), t2=m3('un',2), t7=m3('deux'); fo([[m3('double'),'le double'],[m3("c'est"),' = '],[m3('nombre'),'le nombre'],[m3('ajouté'),' + '],[m3('lui-même'),'le nombre']],528,85,70,{maxW:1230});
      if(T>=t1){ sacMU29P(c,200,500,250,'1,35 kg',{t:.2}); } if(T>=tp) ecrire(c,'+',410,345,120,CRAIE.jaune); if(T>=t2) sacMU29P(c,620,500,250,'1,35 kg',{t:.2}); if(T>=t7){ ecrire(c,'=',790,345,110,CRAIE.jaune); et(t7,'2,7 kg',1000,345,74,VERT,{lueur:1,maxW:275}); }
      fo([[t1,'1,35'],[tp,' + '],[t2,'1,35'],[t7,' = 2,7',VERT]],528,625,92);
    } else if(T>=l2){
      const tz=m2('zéro'), tD=m2('double'), tu=m2('un'), tA=m2('Attention'), tX=m2('dix'), tU=m2('une'), tG=m2('grandit'); carafeMU29P(c,15,330,170,.85); et(tz,['eau :','0,85 L'],20,450,54,BLEU); if(T>=tD) carafeMU29P(c,-20,680,105,.85); if(T>=tD) carafeMU29P(c,125,680,105,.85);
      fo([[tD,'0,85'],[tD,' × 2'],[tu,' = 1,7 L',VERT]],700,90,88,{maxW:840,lueur:T>=tu&&T<tA?1:0});
      if(T>=tD){ const u=entreE(T,tX-.2,tX+1.1), e=u*u*(3-2*u); dixiemesMU29P(c,280,195,830,90,8.5+1.5*e,T>=tU?'#74c0fc':'#4dabf7'); dixiemesMU29P(c,280,330,830,90,8.5-1.5*e,'#ffa94d'); if(e>0&&e<1){ c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(280+830*(.7+.15*e),330-135*e,830*.15,90,8); c.fill(); } if(T>=tU+.2) ecrire(c,'1 unité',695,242,62,'#17303f'); if(T>=tG-.6){ ecrire(c,'7 dixièmes',280+830*.35,377,56,'#4a2c12'); } }
      fo([[tX,'10 dixièmes'],[m2('font'),' = '],[tU,'1 unité',ORANGE]],695,520,76,{maxW:840,lueur:T>=tU?1:0}); et(m2('partie'),'la partie entière grandit',695,650,58,VERT,{maxW:840});
    } else if(T>=l1){
      const tv=m1('un'), td2=m1('double'), te=m1('double',2), tp=m1('Puis'); sacMU29P(c,60,425,250,'1,35 kg',{t:.2,lueur:T<td2?1:0}); if(T>=td2){ sacMU29P(c,-5,695,150,'1,35',{t:.27}); sacMU29P(c,165,695,150,'1,35',{t:.27}); }
      et(m1('Farine'),'farine',60,48,52,BLEU); fo([[td2,'le double'],[m1('fois'),' : × 2',ORANGE]],740,75,76);
      fo([[te,'partie entière : ',GRIS],[m1('un',2),'1'],[m1('fois',2),' × '],[m1('deux',2),'2'],[m1('deux',3),' = 2',BLEU]],740,225,51,{maxW:790});
      fo([[tp,'après la virgule : ',GRIS],[m1('zéro'),'0,35'],[m1('fois',3),' × '],[m1('deux',4),'2'],[m1('zéro',2),' = 0,70',ORANGE]],740,370,51,{maxW:790});
      fo([[m1('Deux',5),'2',BLEU],[m1('Deux',5),' + '],[m1('Deux',5),'0,70',ORANGE],[m1('Deux',5)+.3,' = 2,7 kg',VERT]],740,560,92,{maxW:790,lueur:T>=m1('Deux',5)?1:0});
    } else { /* l'accroche */
      c.fillStyle='#fbe8cf'; c.fillRect(-120,0,1300,720); c.fillStyle='#f2d4ac'; for(let y=30;y<560;y+=62) for(let x=-120+((y/62|0)%2)*60;x<1180;x+=120) c.fillRect(x,y,112,3); c.fillStyle='#a8603a'; c.fillRect(-120,600,1300,120);
      /* le four à bois */
      c.fillStyle='#b5583a'; c.strokeStyle='#6e2f1c'; c.lineWidth=6; c.beginPath(); c.moveTo(-100,610); c.lineTo(-100,330); c.arc(110,330,210,Math.PI,0); c.lineTo(320,610); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(110,47,28,.5)'; c.lineWidth=3; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-97,430+k*38); c.lineTo(317,430+k*38); c.stroke(); } const g=c.createRadialGradient(110,390,20,110,370,150); g.addColorStop(0,'#ffd43b'); g.addColorStop(.5,'#f76707'); g.addColorStop(1,'#5c1a08'); c.fillStyle=g; c.strokeStyle='#3d1508'; c.lineWidth=8; c.beginPath(); c.moveTo(-20,440); c.lineTo(-20,350); c.arc(110,350,130,Math.PI,0); c.lineTo(240,440); c.closePath(); c.fill(); c.stroke(); for(let k=0;k<5;k++){ const x=30+k*40, h=52+18*Math.sin(T*6+k*1.7); c.fillStyle=k%2?'#ffe066':'#ff922b'; c.beginPath(); c.moveTo(x-17,430); c.quadraticCurveTo(x-16,430-h*.5,x,430-h); c.quadraticCurveTo(x+16,430-h*.5,x+17,430); c.closePath(); c.fill(); } c.strokeStyle='#5c3317'; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(25,430); c.lineTo(195,430); c.stroke();
      const b=.5+.5*Math.sin(T*3.2), Y=470; persoMU29P(c,760,740,1.14,{peau:'#e0ac69',cheveux:'#2b1a10',haut:'#fff',tablier:'#f8f9fa',bas:'#343a40',mains:[[-62,-246+b*16],[62,-246+(1-b)*16]]});
      c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(400,520,760,34,8); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(430,554,700,166); c.fillStyle='#a9713f'; c.fillRect(430,554,700,14); c.fillStyle='#fff'; for(let k=0;k<24;k++){ c.beginPath(); c.arc(470+(k*97)%620,526+(k*7)%12,4,0,7); c.fill(); }
      c.fillStyle='#f6e3bd'; c.strokeStyle='#b08a4a'; c.lineWidth=5; c.beginPath(); c.ellipse(760,480,118+b*9,46-b*5,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#cfae72'; c.lineWidth=4; c.beginPath(); c.arc(735,478,24,.4,2.4); c.arc(792,470,20,.6,2.3); c.stroke(); c.fillStyle='#e0ac69'; c.beginPath(); c.arc(760-71,740-280+b*18,21,0,7); c.arc(760+71,740-280+(1-b)*18,21,0,7); c.fill(); sacMU29P(c,1060,522,120,''); if(T>=m0('pizzas')) pizzaMU29P(c,505,478,62);
      et(m0('Luca'),'Luca',480,62,60,BLEU); et(m0('pizzaiolo'),'pizzaiolo',980,62,56,VERT); et(m0('pâte'),'la pâte',980,330,50,ORANGE); et(m0('four'),'four à bois',110,555,48,ROUGE); if(T>=m0('deux')) et(m0('deux'),T>=m0('double')?'2 fois plus de clients : recette × 2':'2 fois plus de clients',770,640,48,ROSE,{lueur:1,maxW:740});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('Tomates : 2,6 kg.',[n1('deux'),n1('deux'),n1('deux'),n1('kilos')])]; qa.jusque('Combien'); phr1.push(qa('Combien en faut-il pour'),qa(`la recette doublée${NBSP}?`));
  const phr2=[phraseE('Ce soir : 7,4 kg,',[n2('Ce'),n2('soir'),n2('sept'),n2('sept'),n2('kilos')]),phraseE("le double d'hier.",[n2('le'),n2('double'),n2("d'hier")])]; qb.jusque('Combien'); phr2.push(qb(`Combien de`),qb(`farine hier${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','A',phr1,['5,2','4,12','4,6'],[phraseE('4 + 1,2 = 5,2 kg',[p1('Quatre',2),p1('plus'),p1('un',2),p1('cinq'),p1('cinq'),p1('kilos')])]),
    question('05-question','05b-reponse','B',phr2,['14,8','3,7','5,4'],[phraseE('3,7 × 2 = 7,4',[p2('trois',2),p2('fois'),p2('deux'),p2('font'),p2('sept',3)])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-double')-.3,'Le double<br>de 1,35&nbsp;?');
  return { clips,FIN,titre:"La pâte du pizzaiolo",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
