/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 73 : « Les plaques de l'orfèvre » (micro ce2_figure_defi), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-figures-defi-paysage.json.
   Simon, orfèvre (tablier de cuir), découpe des plaques d'argent à la scie fine pour faire des bijoux.
   On nomme une figure par ses côtés et ses angles, jamais sa position ; un carré sur la pointe reste un carré ; la diagonale.
   Q1 : la plaque carrée coupée suivant la diagonale ? A deux triangles rectangles, B deux rectangles, C deux carrés plus petits → A.
   Q2 : Léa « un carré », Kevin « un losange, car sur la pointe », Malia « un rectangle, car 4 angles droits » ; le plus précis ? A Kevin, B Malia, C Léa → C.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp73P.
   ============================================================ */

function traitsGp73P(c,A,B,n,{t=24,ecart=16,coul='#e03131',lw=8,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
function etiquette2Gp73P(c,l1,l2,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(c.measureText(l1).width,c.measureText(l2).width)+t*.8, h=t*2.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(l1,x,y-t*.56); c.fillText(l2,x,y+t*.62); c.restore(); }
/* Une plaque d'argent (polygone gris clair, reflet) */
function plaqueGp73P(c,pts,{z=1}={}){ figureFA(c,pts,{coul:'#dee2e6',trait:'#495057',lw:10,z});
  const [gx,gy]=centreFA(pts); c.save(); c.globalAlpha=.55; c.strokeStyle='#fff'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(gx-60,gy-30); c.lineTo(gx-20,gy-70); c.stroke(); c.restore(); }
/* L'établi d'orfèvre : murs, établi en bois, petite lampe, bijoux */
function etabliGp73PE(c,{deco=true}={}){ c.fillStyle='#f1f3f5'; c.fillRect(-100,0,1220,720); c.fillStyle='#ced4da'; c.fillRect(-100,600,1220,120);
  if(!deco) return;
  c.fillStyle='#8a5a2b'; c.fillRect(-60,440,720,26); c.fillRect(-30,466,22,134); c.fillRect(610,466,22,134);
  c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(540,440); c.lineTo(540,300); c.lineTo(470,250); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(430,230); c.lineTo(510,230); c.lineTo(490,280); c.lineTo(450,280); c.closePath(); c.fill();
  c.fillStyle='rgba(255,236,153,.45)'; c.beginPath(); c.moveTo(450,280); c.lineTo(490,280); c.lineTo(560,440); c.lineTo(380,440); c.closePath(); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.arc(60,420,26,0,7); c.stroke(); c.beginPath(); c.arc(130,425,18,0,7); c.stroke();
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(200,390,120,50); c.fill(); c.stroke(); }
/* SIMON, l'orfèvre : cheveux courts, tablier de cuir, une scie fine à la main */
function simonGp73PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.fillRect(-44,-170,36,170); c.fillRect(8,-170,36,170);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-70,-400,140,250,30); c.fill();
  c.fillStyle='#8b4513'; c.beginPath(); c.roundRect(-54,-350,108,250,14); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.strokeRect(-30,-260,60,40);
  const lv=Math.sin(T*2.4)*10; c.strokeStyle='#1971c2'; c.lineWidth=30; c.lineCap='round';
  c.beginPath(); c.moveTo(-60,-380); c.lineTo(-120,-300); c.lineTo(-170,-330+lv); c.stroke(); c.beginPath(); c.moveTo(60,-380); c.lineTo(100,-290); c.lineTo(80,-220); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-172,-332+lv,18,0,7); c.arc(80,-218,18,0,7); c.fill();
  /* la scie de bijoutier : un cadre en U et une lame fine */
  c.save(); c.translate(-172,-332+lv); c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(-70,0); c.lineTo(-70,-90); c.lineTo(0,-90); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.moveTo(-6,0); c.lineTo(-6,-90); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-14,-432,28,34); c.beginPath(); c.arc(0,-470,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-486,52,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-468,6,0,7); c.arc(18,-468,6,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['figures-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.795,'01-defi':5.935,'02-pointe':7.895,'03-diagonale':4.4,'04-question':18.22,'04b-reponse':16.69,
    '05-question':22.855,'05b-reponse':13.005,'06-appris':8.11,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.2,'02-pointe':1.2,'03-diagonale':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,po,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:46px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSimon0=m0('Simon'), tOrf0=m0('orfèvre'), tPlaques0=m0('plaques');
  const m1=(w,k=1)=>mot('01-defi',w,k), tNommer1=m1('nommer'), tCotes1=m1('côtés'), tAngles1=m1('angles'), tJamais1=m1('jamais');
  const m2=(w,k=1)=>mot('02-pointe',w,k), tPlaque2=m2('plaque'), tPointe2=m2('pointe'), tCotes2=m2('côtés'), tAngles2=m2('angles'), tCarre2=m2('carré');
  const m3=(w,k=1)=>mot('03-diagonale',w,k), tRelie3=m3('relie'), tDiag3=m3('diagonale');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCoupeQ1=mq1('coupe'), tDiagQ1=mq1('diagonale');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tMorceau1=mr1('morceau'), tTriangles1=mr1('triangles'), tAngle1=mr1('angle'), tDroit1=mr1('droit'),
    tDeuxTR1=mr1('deux'), tDeuxR1=mr1('Deux',2), tMilieu1=mr1('milieu'), tFace1=mr1('face');
  const mq2=(w,k=1)=>mot('05-question',w,k), tLeaQ2=mq2('Léa'), tKevinQ2=mq2('Kevin'), tCarQ2=mq2('car'), tMaliaQ2=mq2('Malia'), tCar2Q2=mq2('car',2), tQuatreQ2=mq2('quatre'), tQuiQ2=mq2('Qui');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tQuatre2=mr2('Quatre'), tCarre2R=mr2('carré'), tKevin2=mr2('Kevin'), tPosition2=mr2('position'), tMalia2=mr2('Malia'), tAngles2R=mr2('angles');
  const mA=(w,k=1)=>mot('06-appris',w,k), tAnglesA=mA('angles'), tPositionA=mA('position'), tPrecisA=mA('précis');
  const finTitre=tSimon0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le carré sur la pointe de la leçon : haut, droite, bas, gauche */
  const LO=[[300,150],[530,380],[300,610],[70,380]];
  const coder=(c,P,{t=40,u=1,lueur=0,traits=true}={})=>{ for(let i=0;i<4;i++){ codeFA(c,P[i],P[(i+3)%4],P[(i+1)%4],{t,lw:7,u,lueur}); if(traits) traitsGp73P(c,P[i],P[(i+1)%4],1,{t:24,u}); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tAnglesA) ecrire(c,'les côtés ET les angles',500,250,66,OR);
      if(T>=tPositionA) ecrire(c,'pas la position',500,400,70,BL);
      if(T>=tPrecisA) ecrire(c,'le nom le plus précis',500,550,68,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=po){ /* 02 et 03 : la plaque carrée sur la pointe, codée ; la diagonale */
      etabliGp73PE(c,{deco:false}); plaqueGp73P(c,LO,{z:zoom(T,tPlaque2,.4)});
      if(T>=tCotes2) for(let i=0;i<4;i++) traitsGp73P(c,LO[i],LO[(i+1)%4],1,{t:26,u:entreE(T,tCotes2,tCotes2+.5)});
      if(T>=tAngles2) for(let i=0;i<4;i++) codeFA(c,LO[i],LO[(i+3)%4],LO[(i+1)%4],{t:42,lw:7,u:entreE(T,tAngles2,tAngles2+.5)});
      if(T>=tPointe2) etiquetteME(c,'posée sur la pointe',830,180,50,{z:zoom(T,tPointe2,.45),coul:ORANGE});
      if(T>=tCarre2) etiquetteME(c,'toujours un carré',830,380,56,{z:zoom(T,tCarre2,.45),coul:VERT,lueur:T<di?1:0});
      if(T>=tRelie3){ c.strokeStyle=ROUGE; c.lineWidth=10; c.lineCap='round'; const u=entreE(T,tRelie3,tRelie3+.9);
        c.beginPath(); c.moveTo(...LO[0]); c.lineTo(LO[0][0],LO[0][1]+(LO[2][1]-LO[0][1])*u); c.stroke(); halo_FA(c,...LO[0],30,1); halo_FA(c,...LO[2],30,u); }
      if(T>=tDiag3) etiquetteME(c,'diagonale',830,560,58,{z:zoom(T,tDiag3,.45),coul:ROUGE,lueur:1});
      tab.maj(); return; }
    if(T>=de){ /* 01 : défi ! les côtés, les angles, pas la position */
      etabliGp73PE(c,{deco:false});
      ecrire(c,`Défi${NBSP}!`,500,110,84*zoom(T,de,.4),ROSE);
      if(T>=tCotes1){ const z=zoom(T,tCotes1,.4); c.strokeStyle='#212529'; c.lineWidth=10; c.beginPath(); c.moveTo(60,280); c.lineTo(260,280); c.stroke(); traitsGp73P(c,[60,280],[260,280],1,{t:26});
        ecrire(c,'les côtés',600,280,66*z,BLEU); }
      if(T>=tAngles1){ const z=zoom(T,tAngles1,.4); c.strokeStyle='#212529'; c.lineWidth=10; c.beginPath(); c.moveTo(100,370); c.lineTo(100,500); c.lineTo(250,500); c.stroke(); codeFA(c,[100,500],[100,370],[250,500],{t:40,lw:7});
        ecrire(c,'les angles',600,440,66*z,ROUGE); }
      if(T>=tJamais1) ecrire(c,'pas la position',560,600,66*zoom(T,tJamais1,.4),VERT);
      tab.maj(); return; }
    /* l'accroche : l'établi, la lampe, les bijoux ; Simon et sa scie */
    etabliGp73PE(c); plaqueGp73P(c,[[360,340],[440,340],[440,420],[360,420]]);
    simonGp73PE(c,880,600,1.0,{T});
    if(T>=tSimon0) etiquetteME(c,'Simon',880,40,58,{z:zoom(T,tSimon0,.45),coul:BLEU});
    if(T>=tOrf0) etiquetteME(c,'orfèvre',300,110,60,{z:zoom(T,tOrf0,.45),coul:ORANGE});
    if(T>=tPlaques0) etiquetteME(c,'des plaques',300,540,56,{z:zoom(T,tPlaques0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }
  /* Q1 (x < 512) : la plaque carrée coupée suivant la diagonale ; deux triangles rectangles ; deux rectangles = par le milieu */
  function question1(c,T){ const enR=T>=r1, HG=[50,170], HD=[400,170], BD=[400,520], BG=[50,520], SQ=[HG,HD,BD,BG];
    etabliGp73PE(c,{deco:false});
    if(enR&&T>=tDeuxR1){ /* deux rectangles : par le milieu, d'un côté au côté d'en face */
      const u=entreE(T,tMilieu1,tFace1+.4), d=24*u;
      plaqueGp73P(c,[[HG[0]-d,HG[1]],[225-d,170],[225-d,520],[BG[0]-d,BG[1]]]); plaqueGp73P(c,[[225+d,170],[HD[0]+d,HD[1]],[BD[0]+d,BD[1]],[225+d,520]]);
      etiquette2Gp73P(c,'deux rectangles :'.replace(' :',NBSP+':'),'par le milieu',225,630,42,{z:zoom(T,tDeuxR1,.45),coul:ORANGE}); return; }
    const u=enR&&T>=tMorceau1?douxE(entreE(T,tMorceau1,tMorceau1+1)):0, d=28*u;
    if(u>0){ const p1=[HG,HD,BD].map(([x,y])=>[x+d,y-d]), p2=[HG,BD,BG].map(([x,y])=>[x-d,y+d]);
      plaqueGp73P(c,p1); plaqueGp73P(c,p2);
      if(T>=tAngle1){ codeFA(c,p1[1],p1[0],p1[2],{t:46,lw:8,lueur:1}); codeFA(c,p2[2],p2[0],p2[1],{t:46,lw:8,lueur:1}); }
      if(T>=tTriangles1) etiquetteME(c,'3 côtés : des triangles'.replace(' :',NBSP+':'),225,64,44,{z:zoom(T,tTriangles1,.45),coul:BLEU});
      if(T>=tDroit1) etiquetteME(c,'un angle droit chacun',225,650,44,{z:zoom(T,tDroit1,.45),coul:VERT,lueur:1});
      return; }
    plaqueGp73P(c,SQ); coder(c,SQ,{t:40});
    if(T>=tDiagQ1){ c.strokeStyle=ROUGE; c.lineWidth=8; c.setLineDash([22,14]); c.beginPath(); c.moveTo(...HG); c.lineTo(...BD); c.stroke(); c.setLineDash([]); }
    if(T>=tCoupeQ1) etiquetteME(c,'la plaque carrée',225,80,48,{z:zoom(T,tCoupeQ1,.45),coul:ORANGE});
    if(T>=tDiagQ1) etiquetteME(c,`suivant la diagonale${NBSP}?`,225,650,44,{z:zoom(T,tDiagQ1,.45),coul:ROSE,lueur:1});
  }
  /* Q2 (x < 512) : la plaque sur la pointe, codée ; les trois bulles des apprentis */
  function question2(c,T){ const enR=T>=r2, P=[[220,40],[355,175],[220,310],[85,175]];
    etabliGp73PE(c,{deco:false}); plaqueGp73P(c,P); coder(c,P,{t:34,lueur:enR&&T>=tQuatre2&&T<tKevin2?1:0});
    const y1=385, y2=517, y3=638; /* HD p73 : bulles à deux lignes en 35 (au lieu de 38) pour ≥ 15 px entre elles, lueur comprise */
    if(!enR){
      if(T>=tLeaQ2) etiquetteME(c,`Léa${NBSP}: un carré`,220,y1,44,{z:zoom(T,tLeaQ2,.45),coul:BLEU});
      if(T>=tKevinQ2) etiquette2Gp73P(c,`Kevin${NBSP}: un losange,`,T>=tCarQ2?'car il est sur la pointe':'',220,y2,35,{z:zoom(T,tKevinQ2,.45),coul:BLEU});
      if(T>=tMaliaQ2) etiquette2Gp73P(c,`Malia${NBSP}: un rectangle,`,T>=tCar2Q2?(T>=tQuatreQ2?'car il a 4 angles droits':'car il a'):'',220,y3,35,{z:zoom(T,tMaliaQ2,.45),coul:BLEU});
      return; }
    if(T>=tQuatre2) etiquette2Gp73P(c,'4 côtés égaux ET','4 angles droits : un carré'.replace(' :',NBSP+':'),220,y1,35,{z:zoom(T,tQuatre2,.45),coul:VERT,lueur:T>=tCarre2R?1:0});
    else etiquetteME(c,`Léa${NBSP}: un carré`,220,y1,44,{coul:BLEU});
    etiquette2Gp73P(c,T>=tKevin2?`✗ Kevin${NBSP}:`:`Kevin${NBSP}: un losange,`,T>=tKevin2?(T>=tPosition2?'trompé par la position':''):'car il est sur la pointe',220,y2,35,{coul:T>=tKevin2?ROUGE:BLEU,z:T>=tKevin2?zoom(T,tKevin2,.45):1});
    etiquette2Gp73P(c,T>=tMalia2?`✗ Malia${NBSP}:`:`Malia${NBSP}: un rectangle,`,T>=tMalia2?(T>=tAngles2R?'les angles seulement':''):'car il a 4 angles droits',220,y3,35,{coul:T>=tMalia2?ROUGE:BLEU,z:T>=tMalia2?zoom(T,tMalia2,.45):1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Simon coupe la plaque'),qa('carrée en deux,'),qa('en suivant la diagonale.'),qa(`Qu'obtient-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Qui'); const phrase2=[qb('Qui donne le nom'),qb(`le plus précis${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['deux triangles<br>rectangles',tqa('A'),tqa('rectangles')],['deux rectangles',tqa('B'),tqa('rectangles',2)],['deux carrés<br>plus petits',tqa('C'),tqa('petits')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('deux triangles rectangles',[tDeuxTR1,mr1('triangles',2),mr1('rectangles')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['Kevin',tqb('A'),tqb('Kevin',2)],['Malia',tqb('B'),tqb('Malia',2)],['Léa',tqb('C'),tqb('Léa',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE("c'est un carré",[mr2("c'est"),mr2('un'),tCarre2R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,po+tCarre2-po+.8,'Défi de<br>figures');
  return { clips,FIN,titre:"Les plaques de l'orfèvre",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,po,di,q1,r1,q2,r2,ap,f],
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
