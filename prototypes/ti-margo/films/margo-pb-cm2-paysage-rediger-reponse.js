/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 52 : « L'article du journaliste », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-rediger-reponse-paysage.json.
   Simon : 248 − 35 = 213 ; « 213 » tout seul ne veut rien dire → « 213 coureurs finissent la course. ».
   Q1 : 12 pages de 4 photos : A 48, B « Il y a 48 photos dans le journal. », C « … 48 pages … » → B. Q2 : 9 h 15 → 10 h 40 : A « Il arrive à 10 h 40. », B « 85 km », C « 1 h 25 min » → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB52P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB52P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB52P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePB52P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB52P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,perplexe=0,mains=[[-74,-250],[74,-250]]}={}){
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
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); perplexe?c.arc(0,-410,12,1.2*Math.PI,1.8*Math.PI):c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Un CARNET à spirale, (x, y) = coin haut gauche */
function carnetPB52P(c,x,y,w,h){ c.fillStyle='#fffdf5'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(x,y,w,h*.11,[14,14,0,0]); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=2.5; const n=Math.round(h*.8/(w*.13)); for(let k=1;k<=n;k++){ const yy=y+h*.14+k*h*.82/(n+1); c.beginPath(); c.moveTo(x+w*.05,yy); c.lineTo(x+w*.95,yy); c.stroke(); }
  c.strokeStyle='#868e96'; c.lineWidth=Math.max(3,w*.012); const m=Math.max(5,Math.round(w/55)); for(let k=0;k<m;k++){ const xx=x+w*(k+.5)/m; c.beginPath(); c.ellipse(xx,y,w*.012+2,h*.035+4,0,0,7); c.stroke(); } }
/* Une PAGE de journal : un titre, des lignes grises, ph = ses photos (0 à 4) */
function pagePB52P(c,x,y,w,h,ph=0){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x,y,w,h,4); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.fillRect(x+w*.12,y+h*.07,w*.76,h*.07); c.strokeStyle='#ced4da'; c.lineWidth=2; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x+w*.12,y+h*(.2+k*.05)); c.lineTo(x+w*.88,y+h*(.2+k*.05)); c.stroke(); }
  for(let k=0;k<ph;k++){ const a=x+w*(.1+(k%2)*.42), b=y+h*(.37+Math.floor(k/2)*.3), l=w*.38, t=h*.25; c.fillStyle='#74c0fc'; c.fillRect(a,b,l,t); c.fillStyle='#51cf66'; c.beginPath(); c.moveTo(a,b+t); c.lineTo(a+l*.45,b+t*.35); c.lineTo(a+l*.75,b+t*.7); c.lineTo(a+l,b+t*.5); c.lineTo(a+l,b+t); c.fill(); c.strokeStyle='#1864ab'; c.lineWidth=2; c.strokeRect(a,b,l,t); } }
/* Le JOURNAL ouvert à la une, (x, y) = coin haut gauche ; son titre en haut */
function unePB52P(c,x,y,w,h,titre){ c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(x+12,y+12,w,h,6); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,6); c.fill(); c.stroke(); ecrire(c,titre,x+w/2,y+48,54,'#212529'); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(x+24,y+86); c.lineTo(x+w-24,y+86); c.stroke(); }
function microPB52P(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-8,-14,16,70,6); c.fill(); c.fillStyle='#e03131'; c.fillRect(-11,-20,22,16); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(0,-38,21,0,7); c.fill(); c.stroke(); c.lineWidth=2; c.beginPath(); c.moveTo(-18,-46); c.lineTo(18,-46); c.moveTo(-21,-36); c.lineTo(21,-36); c.stroke(); c.restore(); }
/* Une HORLOGE à h heures et m minutes */
function horlogePB52P(c,x,y,r,h,m){ c.fillStyle='#fff'; c.strokeStyle='#1864ab'; c.lineWidth=r*.09; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); for(let k=0;k<60;k++){ const a=k*Math.PI/30, g=k%5===0; c.strokeStyle=g?'#212529':'#adb5bd'; c.lineWidth=g?4:2; c.beginPath(); c.moveTo(x+Math.sin(a)*r*.92,y-Math.cos(a)*r*.92); c.lineTo(x+Math.sin(a)*r*(g?.83:.87),y-Math.cos(a)*r*(g?.83:.87)); c.stroke(); } for(let k=1;k<13;k++) ecrire(c,String(k),x+Math.sin(k*Math.PI/6)*r*.68,y-Math.cos(k*Math.PI/6)*r*.68,r*.23,'#212529');
  const A=(h%12+m/60)*Math.PI/6, B=m*Math.PI/30; c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=r*.085; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(A)*r*.43,y-Math.cos(A)*r*.43); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=r*.055; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(B)*r*.76,y-Math.cos(B)*r*.76); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,r*.07,0,7); c.fill(); }
/* Une petite VOITURE, (x, y) = le bas du milieu, ≈ 130 px */
function autoPB52P(c,x,y,T,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e8590c'; c.strokeStyle='#7a2e05'; c.lineWidth=4; c.beginPath(); c.moveTo(-66,-16); c.lineTo(-66,-44); c.lineTo(-40,-48); c.lineTo(-22,-76); c.lineTo(26,-76); c.lineTo(46,-48); c.lineTo(66,-42); c.lineTo(66,-16); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(-30,-48); c.lineTo(-17,-69); c.lineTo(0,-69); c.lineTo(0,-48); c.closePath(); c.moveTo(6,-48); c.lineTo(6,-69); c.lineTo(22,-69); c.lineTo(36,-48); c.closePath(); c.fill(); c.stroke(); for(const k of [-36,36]){ c.fillStyle='#212529'; c.beginPath(); c.arc(k,-14,15,0,7); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.moveTo(k-8*Math.cos(T*6),-14-8*Math.sin(T*6)); c.lineTo(k+8*Math.cos(T*6),-14+8*Math.sin(T*6)); c.stroke(); } c.restore(); }

FILMS['rediger-reponse']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.41,'01-calculer':12.335,'02-nombre-seul':13.47,'03-phrase':9.08,'04-question':23.01,'04b-reponse':13.44,'05-question':21.495,'05b-reponse':17.445,'06-appris':8.99,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-calculer':1.2,'02-nombre-seul':1.2,'03-phrase':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['rediger-reponse'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:43px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-calculer'), m2=M('02-nombre-seul'), m3=M('03-phrase'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Simon')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPB52P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB52P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePB52P(c,T,mA('phrase'),'1. une phrase entière',-30,80,62,CRAIE.jaune);
      const tM=mA('mots'), tN=mA('nombre'); fo([[mA('entière'),'213 ',T>=tN?ORANGE:'#212529'],[mA('entière'),'coureurs',T>=tM?BLEU:'#212529'],[mA('entière'),' finissent la course',T>=tM?VERT:'#212529'],[mA('entière'),'.']],528,188,64);
      lignePB52P(c,T,tM,'2. les mots de la question',-30,302,62,CRAIE.jaune);
      fo([[mA('question'),'Combien de '],[mA('question'),'coureurs',BLEU],[mA('question'),' finissent la course',VERT],[mA('question'),`${NBSP}?`]],528,406,56,{maxW:1180});
      lignePB52P(c,T,tN,'3. le nombre ET son unité',-30,518,62,CRAIE.jaune); fo([[mA('unité'),'213 ',ORANGE],[mA('unité'),'coureurs',BLEU]],528,635,64,{lueur:1});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t1=n2('part'), t2=n2('arrive'); c.strokeStyle='#adb5bd'; c.lineWidth=26; c.lineCap='round'; if(T>=t1){ c.beginPath(); c.moveTo(-60,524); c.lineTo(465,524); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=4; c.setLineDash([22,18]); c.beginPath(); c.moveTo(-60,524); c.lineTo(465,524); c.stroke(); c.setLineDash([]); autoPB52P(c,-5+420*entreE(T,t1+.4,t2+.4),520,T,.92); }
        if(T>=n2('neuf')) horlogePB52P(c,50,150,118,9,15); if(T>=n2('dix')) horlogePB52P(c,355,150,118,10,40); et(t1,T>=n2('quinze')?['départ :',`9${NBSP}h${NBSP}15`]:'départ',50,364,46,BLEU); et(t2,T>=n2('quarante')?['arrivée :',`10${NBSP}h${NBSP}40`]:'arrivée',355,364,46,ORANGE);
        et(n2('Combien'),['combien de temps',`dure le trajet${NBSP}?`],205,626,48,ROSE,{lueur:1}); }
      else { const xa=-32, xb=310, xc=460, y=200, t1=p2('une'), t2=p2('vingt-cinq'), arc=(x0,x1,t,col)=>{ const u=entreE(T,t,t+.6); if(u<=0) return; c.strokeStyle=col; c.lineWidth=8; c.lineCap='round'; c.beginPath(); for(let k=0;k<=30*u;k++){ const v=k/30, X=x0+(x1-x0)*v, Y=y-18-4*62*v*(1-v); k?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke(); };
        c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(xa-25,y); c.lineTo(xc+25,y); c.stroke(); for(const [x,t,s] of [[xa,p2('quinze'),'9 h 15'],[xb,p2('quinze',2),'10 h 15'],[xc,p2('vingt-cinq'),'10 h 40']]) if(T>=t){ c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(x,y-17); c.lineTo(x,y+17); c.stroke(); ecrire(c,s.replace(/ /g,NBSP),x===xc?x-18:x===xb?x-18:x,y+54,36,CRAIE.blanc); }
        arc(xa,xb,t1,'#74c0fc'); arc(xb,xc,t2,'#ffa94d'); et(t1,`+ 1${NBSP}h`,(xa+xb)/2,72,46,BLEU); et(t2,`+ 25${NBSP}min`,(xb+xc)/2-5,72,46,ORANGE,{maxW:215});
        fo([[p2('trajet'),'Le trajet dure']],205,338,54,{coul:VERT}); fo([[p2('une',2),`1${NBSP}h${NBSP}`,BLEU],[p2('vingt-cinq',2),`25${NBSP}min.`,ORANGE]],205,464,74,{lueur:T>=p2('vingt-cinq',2)&&T<p2('répond')?1:0});
        et(p2('répond'),'✗ A : une autre question',205,582,44,ROUGE,{maxW:570}); et(p2('trompe'),"✗ B : la mauvaise unité",205,666,44,ROUGE,{maxW:570}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ if(T>=n1('douze')) for(let k=0;k<12;k++) pagePB52P(c,-82+(k%6)*97,115+Math.floor(k/6)*140,84,122,T>=n1('quatre')+(k%6)*.05?4:0); et(n1('douze'),'12 pages',205,58,52,BLEU); et(n1('quatre'),'4 photos par page',205,447,52,ORANGE);
        et(n1('Combien'),['combien de photos',`dans le journal${NBSP}?`],205,606,52,ROSE,{lueur:1}); }
      else { fo([[p1('Douze'),'12'],[p1('fois'),' × '],[p1('quatre'),'4'],[p1('quarante-huit'),' = 48',VERT]],205,75,74);
        fo([[p1('demande'),'Combien de '],[p1('photos'),'photos',ORANGE],[p1('photos'),`${NBSP}?`]],205,215,56,{maxW:570}); if(T>=p1('photos',2)) ecrire(c,'↓',205,292,56,CRAIE.jaune);
        fo([[p1('il'),'Il y a '],[p1('quarante-huit',2),'48 ',VERT],[p1('photos',2),'photos',ORANGE]],205,378,64,{lueur:T>=p1('photos',2)&&T<p1('ne')?1:0}); fo([[p1('dans'),'dans le journal.']],205,492,54);
        et(p1('quoi')-.5,`✗ A : 48 quoi${NBSP}?`,205,594,44,ROUGE); et(p1('parle'),'✗ C : le mauvais mot',205,674,44,ROUGE); }
    } else if(T>=l3){
      fo([[m3('question')-.6,'Combien de '],[m3('question')-.6,'coureurs',BLEU],[m3('question')-.6,' finissent la course',VERT],[m3('question')-.6,`${NBSP}?`]],528,85,66,{maxW:1230});
      if(T>=m3('mets')) for(const [x,t] of [[57,m3('résultat')],[348,m3('coureurs')],[818,m3('finissent')]]) if(T>=t) ecrire(c,'↓',x,178,70,CRAIE.jaune);
      unePB52P(c,-60,235,1176,345,'LA COURSE'); pagePB52P(c,70,348,0,0); c.strokeStyle='#ced4da'; c.lineWidth=6; for(let k=0;k<2;k++){ c.beginPath(); c.moveTo(0,520+k*28); c.lineTo(1056,520+k*28); c.stroke(); }
      fo([[m3('deux'),'213 ',ORANGE],[m3('coureurs'),'coureurs',BLEU],[m3('finissent'),' finissent la course',VERT],[m3('course'),'.']],528,418,74,{maxW:1120,lueur:T>=m3('course')?1:0});
      et(m3('clair')-.4,'✔ tout est clair !',528,652,58,VERT);
    } else if(T>=l2){
      unePB52P(c,-60,50,470,610,'LA COURSE'); c.strokeStyle='#ced4da'; c.lineWidth=7; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-25,430+k*44); c.lineTo(375,430+k*44); c.stroke(); } if(T>=m2('deux')) ecrire(c,'213',175,275,170,'#212529');
      const b=Math.sin(T*9)*5, te=m2('Le'); persoPB52P(c,1050,700,1.06,{peau:'#8d5524',cheveux:'#1a1008',haut:'#9775fa',bas:'#343a40',perplexe:1,mains:[[-70,-235],T>=m2('quoi')?[66+b,-478]:[74,-250]]});
      et(m2('quoi')-.5,`213 quoi${NBSP}?`,660,110,66,ROSE,{lueur:T<te?1:0}); et(m2('coureurs')-.1,`des coureurs${NBSP}?`,660,265,52,BLEU); et(m2('kilomètres')-.1,`des kilomètres${NBSP}?`,660,370,52,VERT); et(m2('euros')-.1,`des euros${NBSP}?`,660,475,52,ORANGE);
      if(T>=te){ ecrire(c,'?',955,80+6*Math.sin(T*3),100,CRAIE.jaune); ecrire(c,'?',1108,75-6*Math.sin(T*3),100,CRAIE.jaune); } et(m2('rien')-.9,['le lecteur ne','comprend rien !'],660,615,46,ROUGE);
    } else if(T>=l1){
      carnetPB52P(c,-75,60,590,600); const gr=(t,s,y,co)=>{ if(T>=t) ecrire(c,s,-45,y,50,co,'left'); }; gr(m1('Deux'),'248 coureurs',195,BLEU); gr(m1('départ')-.2,'au départ',265,BLEU); gr(m1('Trente-cinq'),'35 abandonnent',385,ROUGE); gr(m1('Combien'),'Combien finissent',505,VERT); gr(m1('course'),`la course${NBSP}?`,575,VERT);
      const x0=580, W=560, w=W*35/248, t35=m1('Trente-cinq'), tr=m1('deux',3); if(T>=m1('Deux')){ ecrire(c,'248',x0+W/2,90,60,CRAIE.blanc); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,150); c.lineTo(x0,130); c.lineTo(x0+W,130); c.lineTo(x0+W,150); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(x0,170,W,120,10); c.fill(); if(T>=t35){ c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(x0+W-w,170,w,120,[0,10,10,0]); c.fill(); ecrire(c,'35',x0+W-w/2,232,46,'#5c0f0f'); } c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,170,W,120,10); c.stroke(); if(T>=m1('Combien')) ecrire(c,T>=m1('treize')?'213':'?',x0+(W-w)/2,234,76,'#17303f'); }
      fo([[m1('Deux',2),'248'],[m1('moins'),' − '],[m1('trente-cinq',2),'35'],[tr,' = 213',VERT]],x0+W/2,460,82,{maxW:545,lueur:T>=tr?1:0});
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; for(const [x,y] of [[60,170],[120,155],[180,172]]){ c.beginPath(); c.arc(x,y,34,0,7); c.fill(); } c.fillStyle='#8ccf7e'; c.fillRect(-120,470,1300,110); c.fillStyle='#868e96'; c.fillRect(-120,560,1300,160); c.strokeStyle='#fff'; c.lineWidth=7; c.setLineDash([60,40]); c.beginPath(); c.moveTo(-120,640); c.lineTo(1180,640); c.stroke(); c.setLineDash([]);
      c.fillStyle='#e03131'; c.fillRect(462,125,26,455); c.fillRect(1112,125,26,455); c.beginPath(); c.roundRect(450,115,700,84,12); c.fill(); for(let k=0;k<35;k++) for(let j=0;j<2;j++){ c.fillStyle=(k+j)%2?'#212529':'#fff'; c.fillRect(450+k*20,199+j*14,20,14); } ecrire(c,'ARRIVÉE',800,159,64,'#fff');
      const s=1.02, hb=-318+6*Math.sin(T*2.4), ha=-268+5*Math.sin(T*5); persoPB52P(c,620,700,s*.85,{peau:'#a5672f',cheveux:'#1a1008',coupe:'chignon',haut:'#ffd43b',bas:'#1864ab',chauss:'#e8590c',mains:[[-78,-240],[82,-240]]}); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(590,405,60,48,6); c.fill(); c.stroke(); ecrire(c,'★',620,430,36,'#e8590c');
      persoPB52P(c,250,700,s,{peau:'#f1c27d',cheveux:'#7a3e12',haut:'#1c7ed6',bas:'#343a40',mains:[[-88,ha],[132,hb]]}); carnetPB52P(c,250-88*s-52,700+ha*s-70,84,104); c.strokeStyle='#e8590c'; c.lineWidth=8; c.lineCap='round'; { const px=250-88*s+14, py=700+ha*s+6; c.beginPath(); c.moveTo(px,py); c.lineTo(px-34,py-18+4*Math.sin(T*8)); c.stroke(); } microPB52P(c,250+140*s,700+hb*s-18,.5,1.05);
      et(m0('Simon'),'Simon',36,62,58,BLEU); et(m0('journaliste'),'journaliste',334,62,54,VERT); et(m0('questions'),'des questions',900,330,50,ORANGE); et(m0('notes'),'des notes',900,425,50,ROSE); et(m0('article'),'un article',900,520,50,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('Combien de photos',[n1('Combien'),n1('de'),n1('photos',2)]),phraseE(`dans le journal${NBSP}?`,[n1('dans'),n1('le',2),n1('journal',2)]),phraseE(`Réponse claire${NBSP}?`,[n1('réponse'),n1('claire')])],['48','Il y a 48 photos<br>dans le journal.','Il y a 48 pages<br>dans le journal.'],[phraseE('48 photos',[p1('quarante-huit',2),p1('photos',2)])]),
    question('05-question','05b-reponse','C',[phraseE(`Départ : 9${NBSP}h${NBSP}15.`,[n2('part'),n2('part'),n2('neuf')]),phraseE(`Arrivée : 10${NBSP}h${NBSP}40.`,[n2('arrive'),n2('arrive'),n2('dix')]),phraseE('Combien de temps',[n2('Combien'),n2('de'),n2('temps')]),phraseE(`dure le trajet${NBSP}?`,[n2('dure'),n2('le'),n2('trajet')])],[`Il arrive<br>à 10${NBSP}h${NBSP}40.`,`Le trajet dure<br>85${NBSP}km.`,`Le trajet dure<br>1${NBSP}h${NBSP}25${NBSP}min.`],[phraseE(`1${NBSP}h + 25${NBSP}min`,[p2('une',2),p2('une',2),p2('vingt-cinq',2)])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-phrase')-.3,'213&nbsp;?<br>213&nbsp;quoi&nbsp;?');
  return { clips,FIN,titre:"L'article du journaliste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
