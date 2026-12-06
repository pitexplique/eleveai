/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 05 : « Les branches de l'élagueuse » (micro ce1_angle_aigu_obtus), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-aigu-obtus-paysage.json.
   Jade, l'élagueuse (casque, harnais, corde, sécateur à la ceinture), grimpe dans un grand manguier (la seule touche réunionnaise du lot, sans lieu nommé).
   Je compare l'angle (tronc, branche) au coin de l'équerre : plus fermé = aigu (le coin n'est pas rempli), plus ouvert = obtus (le VIDE dehors, éclairé),
   pareil = droit. Q1 : le sécateur à peine ouvert → B aigu. Q2 : trois branches A (aiguë), B (droite), C (tombante) → C obtus.
   Dessins communs : angleFA, equerreFA, marqueFA (margo-dessins-ce1-figures.js). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

const rFa5=d=>d*Math.PI/180, dirFa5=a=>[Math.cos(rFa5(a)),-Math.sin(rFa5(a))];
/* Une feuille de manguier (longue, pointue, vert foncé) en (x, y), tournée de « a » radians, longueur l */
function feuilleFa5PE(c,x,y,a,l,coul='#2b8a3e'){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul; c.beginPath(); c.moveTo(0,0);
  c.quadraticCurveTo(l*.5,-l*.22,l,0); c.quadraticCurveTo(l*.5,l*.22,0,0); c.fill(); c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=2; c.beginPath(); c.moveTo(2,0); c.lineTo(l*.9,0); c.stroke(); c.restore(); }
/* Une mangue qui pend en (x, y) */
function mangueFa5PE(c,x,y,s=1,{lueur=0}={}){ if(lueur>0) halo_FA(c,x,y+18*s,34*s,lueur); c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y-6*s); c.lineTo(x,y+4*s); c.stroke();
  const g=c.createLinearGradient(x-18*s,y,x+18*s,y+40*s); g.addColorStop(0,'#ffd43b'); g.addColorStop(.6,'#ff922b'); g.addColorStop(1,'#82c91e');
  c.fillStyle=g; c.beginPath(); c.ellipse(x,y+20*s,17*s,24*s,.25,0,7); c.fill(); }
/* Un bouquet de feuilles (et des mangues) au bout d'une branche */
function bouquetFa5PE(c,x,y,s=1,{mangues=0,T=0}={}){ for(let k=0;k<9;k++){ const a=k*.7+Math.sin(T*1.2+k)*.04; feuilleFa5PE(c,x+Math.cos(a)*20*s,y+Math.sin(a)*16*s,a,46*s,k%2?'#2b8a3e':'#37b24d'); }
  for(const [dx,dy,r,co] of [[-22,-8,30,'#2b8a3e'],[20,-14,32,'#37b24d'],[0,12,30,'#2f9e44'],[-6,-26,24,'#40c057']]){ c.fillStyle=co; c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); }
  for(let k=0;k<mangues;k++) mangueFa5PE(c,x-24*s+k*30*s,y+18*s,.9*s); }
/* LE TRONC : vertical, axe en X, de y0 (en bas) à y1 (en haut), large de w ; écorce */
function troncFa5PE(c,X,y0,y1,w=78){ c.fillStyle='#8a5a2b'; c.fillRect(X-w/2,y1,w,y0-y1); c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(X+w/2-16,y1,16,y0-y1);
  c.strokeStyle='rgba(60,35,15,.45)'; c.lineWidth=3; for(let y=y1+30;y<y0;y+=54){ c.beginPath(); c.moveTo(X-w/2+10,y); c.quadraticCurveTo(X,y+14,X+w/2-14,y+4); c.stroke(); } }
/* UNE BRANCHE : part du point S (sur l'axe du tronc) vers « a » degrés, longue de L, effilée ; un bouquet de feuilles au bout ; lueur = halo jaune */
function brancheFa5PE(c,S,a,L,{w0=40,w1=14,bouquet=true,mangues=0,T=0,lueur=0,s=1}={}){ const d=dirFa5(a), n=[-d[1],d[0]], E=[S[0]+d[0]*L,S[1]+d[1]*L];
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=w0+26; c.lineCap='round'; c.beginPath(); c.moveTo(...S); c.lineTo(...E); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(S[0]+n[0]*w0/2,S[1]+n[1]*w0/2); c.lineTo(E[0]+n[0]*w1/2,E[1]+n[1]*w1/2); c.lineTo(E[0]-n[0]*w1/2,E[1]-n[1]*w1/2);
  c.lineTo(S[0]-n[0]*w0/2,S[1]-n[1]*w0/2); c.closePath(); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(...S,w0*.62,0,7); c.fill();
  if(bouquet) bouquetFa5PE(c,E[0],E[1],s,{mangues,T}); return E; }
/* Le ciel et le feuillage du haut (fond des explications), l'herbe en bas */
function fondFa5PE(c,{herbe=true}={}){ const g=c.createLinearGradient(0,-40,0,700); g.addColorStop(0,'#d0ebff'); g.addColorStop(1,'#f1f8ff'); c.fillStyle=g; c.fillRect(-170,-40,1396,800);
  if(herbe){ c.fillStyle='#8ce99a'; c.fillRect(-170,600,1396,180); } }

/* Jade, l'élagueuse, suspendue à sa corde : (x, y) = l'anneau du harnais ; casque rouge, veste orange, harnais noir, pantalon vert, sécateur à la ceinture ;
   la corde monte jusqu'à yCorde. */
function jadeFa5PE(c,x,y,s=1,{yCorde=0,T=0}={}){ const b=Math.sin(T*1.3)*4;
  c.strokeStyle='#f59f00'; c.lineWidth=5*s; c.beginPath(); c.moveTo(x,yCorde); c.lineTo(x+b,y); c.stroke();
  c.save(); c.translate(x+b,y); c.scale(s,s); const PEAU='#e0ac69';
  // les jambes, pieds contre le tronc (à gauche)
  c.strokeStyle='#2f9e44'; c.lineWidth=22; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-8,40); c.lineTo(-48,80); c.lineTo(-92,70); c.stroke(); c.beginPath(); c.moveTo(10,40); c.lineTo(-30,104); c.lineTo(-90,110); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-112,58,26,26,6); c.roundRect(-110,98,26,26,6); c.fill();
  // le corps : veste orange, bandes claires, harnais
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-30,-82,60,128,14); c.fill();
  c.fillStyle='#fff3bf'; c.fillRect(-30,-30,60,8); c.fillRect(-30,0,60,8);
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,-80); c.lineTo(-10,30); c.moveTo(24,-80); c.lineTo(10,30); c.moveTo(-30,30); c.lineTo(30,30); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.arc(0,30,9,0,7); c.stroke();
  // le sécateur à la ceinture (poignées rouges)
  c.fillStyle='#e03131'; c.save(); c.translate(26,36); c.rotate(.5); c.beginPath(); c.roundRect(0,-5,36,10,5); c.fill(); c.rotate(-.35); c.beginPath(); c.roundRect(0,-5,36,10,5); c.fill(); c.restore();
  // les bras : un qui tient la corde, un qui montre la branche
  c.strokeStyle='#fd7e14'; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.lineTo(-14,-120); c.lineTo(-b/s,-150); c.stroke();
  c.beginPath(); c.moveTo(22,-70); c.lineTo(70,-96); c.lineTo(110,-128); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-b/s,-156,11,0,7); c.arc(114,-132,11,0,7); c.fill();
  // la tête, le casque rouge, la visière
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-112,30,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(-26,-100,12,22,.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(12,-114,4,5,0,0,7); c.fill();
  c.strokeStyle='#a5522c'; c.lineWidth=3; c.beginPath(); c.arc(10,-102,8,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-122,34,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.fillRect(-38,-126,76,10);
  c.fillStyle='rgba(165,216,255,.6)'; c.fillRect(4,-122,36,10);
  c.restore(); }

/* LE SÉCATEUR à peine ouvert : l'axe (le pivot) en P ; lame du bas vers a1, lame du haut vers a2 (degrés), longues de L ; poignées rouges de l'autre côté */
function secateurFa5PE(c,P,a1,a2,{L=270}={}){ const lame=(a,autre)=>{ const d=dirFa5(a), o=dirFa5(autre); let n=[-d[1],d[0]]; if(n[0]*o[0]+n[1]*o[1]>0) n=[-n[0],-n[1]];
    const Q=(s,t)=>[P[0]+d[0]*s+n[0]*t,P[1]+d[1]*s+n[1]*t];
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.lineJoin='round';
    c.beginPath(); c.moveTo(...Q(-10,0)); c.lineTo(...Q(L,0)); c.quadraticCurveTo(...Q(L*.85,40),...Q(L*.3,46)); c.lineTo(...Q(-10,30)); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4; c.beginPath(); c.moveTo(...Q(20,6)); c.lineTo(...Q(L*.9,6)); c.stroke(); };
  /* les poignées (de l'autre côté du pivot, un peu écartées comme les lames) */
  for(const [a,k] of [[a1+180,-1],[a2+180,1]]){ const d=dirFa5(a+k*6), E=[P[0]+d[0]*200,P[1]+d[1]*200];
    c.strokeStyle='#495057'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+d[0]*60,P[1]+d[1]*60); c.stroke();
    c.strokeStyle='#e03131'; c.lineWidth=30; c.beginPath(); c.moveTo(P[0]+d[0]*60,P[1]+d[1]*60); c.lineTo(...E); c.stroke(); }
  lame(a1,a2); lame(a2,a1);
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(...P,20,0,7); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(...P,6,0,7); c.fill(); }

/* Un secteur d'angle éclairé (le VIDE entre deux directions, en degrés), au sommet S */
function videFa5PE(c,S,a1,a2,R,l,coul='255,146,43'){ if(!(l>0)) return; let t1=-rFa5(a1), d=-rFa5(a2)-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  c.fillStyle=`rgba(${coul},${.45*Math.min(1,l)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],R,t1,t1+d,d<0); c.closePath(); c.fill();
  c.strokeStyle=`rgba(${coul},${Math.min(1,l)})`; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.arc(S[0],S[1],R,t1,t1+d,d<0); c.stroke(); c.setLineDash([]); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreFa5PE(c,L,x,y,{ok=0,z=1}={}){ if(z<=0) return; const r=34*Math.min(1.15,z); halo_FA(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }

FILMS['aigu-obtus']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.475,'01-comparer':4.29,'02-aigu':5.29,'03-obtus':7.13,'04-question':15.53,'04b-reponse':6.52,
    '05-question':9.305,'05b-reponse':10.205,'06-appris':10.385,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-comparer':1.2,'02-aigu':1.2,'03-obtus':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,ag,ob,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme au lot 5 et aux épisodes 01, 03) : zone visible ≈ x −10..1040, y 20..640 */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repFa5P #carte .q{margin-bottom:36px;} body.repFa5P2 #carte .q{font-size:40px!important;} #carte .choix span:has(>svg){flex:1;text-align:center;} body.repFa5P2 #carte .choix svg{width:168px;height:95px;}';  /* HD3 : vignettes de la carte de réponse Q2 moins hautes (bas de carte ≤ 1030) */ document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJade0=m0('Jade'), tGrimpe0=m0('grimpe'), tCouper0=m0('couper'), tBranches0=m0('branches'), tAuj0=m0("Aujourd'hui"), tMang0=m0('manguier');
  const m1=(w,n=1)=>mot('01-comparer',w,n), tAngle1=m1('angle'), tCompare1=m1('compare'), tCoin1=m1('coin'), tEq1=m1('équerre');
  const m2=(w,n=1)=>mot('02-aigu',w,n), tFerme2=m2('fermé'), tAigu2=m2('aigu'), tPointu2=m2('pointu');
  const m3=(w,n=1)=>mot('03-obtus',w,n), tOuvert3=m3('ouvert'), tObtus3=m3('obtus'), tEt3=m3('Et'), tPareil3=m3('pareil'), tDroit3=m3('droit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tOuvreQ1=mq1('ouvre'), tSecQ1=mq1('sécateur'), tAngleQ1=mq1('angle'), tLamesQ1=mq1('lames');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tLames1=mr1('lames'), tFermees1=mr1('fermées'), tCoin1r=mr1('coin'), tAigu1=mr1('aigu');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBrancheQ2=mq2('branche'), tObtusQ2=mq2('obtus'), tTroncQ2=mq2('tronc'), tAQ2=mq2('A'), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tOuverte2=mr2('ouverte'), tCoin2=mr2('coin'), tObtus2=mr2('obtus'), tLaA=mr2('La',2), tAigu2r=mr2('aigu'), tLaB=mr2('la',3), tDroit2=mr2('droit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCompareA=mA('compare'), tFermeA=mA('fermé'), tAiguA=mA('aigu'), tPareilA=mA('Pareil'), tDroitA=mA('droit'), tOuvertA=mA('ouvert'), tObtusA=mA('obtus');
  const finTitre=tJade0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  /* les explications : le tronc (axe X), la branche part de S ; le côté « tronc » de l'angle monte (90°) */
  const X=230, S=[X,440], AIGU=62, OBTUS=-35;
  /* Q2 : le tronc en XQ ; A (aiguë, à gauche), B (droite, à droite, en bas), C (tombante, à droite, en haut) */
  const XQ=230, SA=[XQ,430], SB=[XQ,520], SC=[XQ,215], DA=118, DB=0, DC=-35;

  /* le tronc, la branche et l'angle des explications */
  function scene1(c,T,a,{arc=1,lueur=0,ls=0}={}){ fondFa5PE(c); troncFa5PE(c,X,610,-40,84);
    brancheFa5PE(c,S,a,a<0?260:(a===0?330:380),{T,mangues:a<0?2:0,lueur:ls});
    angleFA(c,S,90,a,{L:a<0?250:(a===0?320:360),lw:7,coul:'#212529',arc,r:96,lueur}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const icone=(t,a,y,co)=>{ if(T<t) return; const z=zoom(T,t,.4); c.save(); c.translate(110,y+34); c.scale(z,z);
        angleFA(c,[0,0],0,a,{L:90,lw:6,coul:co,arc:1,r:36,coulArc:CRAIE.r1}); c.restore(); };
      if(T>=tCompareA) ecrire(c,`je compare l'angle au coin de l'équerre`,40,190,48*zoom(T,tCompareA,.4),CRAIE.blanc,'left');
      icone(tFermeA,35,300,CRAIE.blanc); icone(tPareilA,90,410,CRAIE.blanc); icone(tOuvertA,140,520,CRAIE.blanc);
      if(T>=tFermeA) ecrire(c,`plus fermé${NBSP}:`,230,300,52*zoom(T,tFermeA,.4),CRAIE.blanc,'left');
      if(T>=tAiguA) ecrire(c,'angle aigu',600,300,52*zoom(T,tAiguA,.4),CRAIE.jaune,'left');
      if(T>=tPareilA) ecrire(c,`pareil${NBSP}:`,230,410,52*zoom(T,tPareilA,.4),CRAIE.blanc,'left');
      if(T>=tDroitA) ecrire(c,'angle droit',600,410,52*zoom(T,tDroitA,.4),CRAIE.r2,'left');
      if(T>=tOuvertA) ecrire(c,`plus ouvert${NBSP}:`,230,520,52*zoom(T,tOuvertA,.4),CRAIE.blanc,'left');
      if(T>=tObtusA) ecrire(c,'angle obtus',600,520,52*zoom(T,tObtusA,.4),CRAIE.r1,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le tronc et trois branches A, B, C ; réponse : l'équerre à chaque branche */
      fondFa5PE(c); troncFa5PE(c,XQ,610,-40,78); const enR=T>=r2;
      brancheFa5PE(c,SC,DC,250,{T,mangues:2,s:.85}); brancheFa5PE(c,SA,DA,250,{T,s:.85}); brancheFa5PE(c,SB,DB,190,{T,s:.85});
      for(const [Sx,a] of [[SA,DA],[SB,DB],[SC,DC]]) angleFA(c,Sx,90,a,{L:1,arc:1,r:92,sommet:false});
      lettreFa5PE(c,'A',50,125,{ok:0,z:zoom(T,enR?0:tAQ2,.5)}); lettreFa5PE(c,'B',494,515,{ok:0,z:zoom(T,enR?0:tBQ2,.5)});
      lettreFa5PE(c,'C',484,292,{ok:enR&&T>=tC2?1:0,z:zoom(T,enR?0:tCQ2,.5)});
      if(!enR){ if(T>=tObtusQ2) rondNombreE(c,'?',110,590,44,{z:zoom(T,tObtusQ2,.5),coul:ORANGE}); tab.maj(); return; }
      /* l'équerre : coin sur le sommet, un bord contre le tronc (vers le haut) */
      if(T<tLaA){ if(T>=tOuverte2) videFa5PE(c,SC,0,DC,190,T<tObtus2?1:.6);
        if(T>=tC2+.2) equerreFA(c,SC[0],SC[1],{a:90,sens:-1,L1:115,L2:210,z:zoom(T,tC2+.2,.45),lueurCoin:T>=tCoin2&&T<tObtus2?1:0}); }
      else if(T<tLaB) equerreFA(c,SA[0],SA[1],{a:90,sens:1,L1:230,L2:180,z:zoom(T,tLaA,.45)});
      else equerreFA(c,SB[0],SB[1],{a:90,sens:-1,L1:230,L2:210,z:zoom(T,tLaB,.45),lueurCoin:T>=tDroit2?1:0});
      if(T>=tObtus2) etiquetteME(c,'obtus',440,140,40,{z:zoom(T,tObtus2,.45),coul:ROSE});
      if(T>=tAigu2r) etiquetteME(c,'aigu',90,500,40,{z:zoom(T,tAigu2r,.45),coul:BLEU});
      if(T>=tDroit2) etiquetteME(c,'droit',400,592,40,{z:zoom(T,tDroit2,.45),coul:'#2b8a3e'});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le sécateur à peine ouvert ; réponse : l'équerre entre les lames */
      fondFa5PE(c,{herbe:false}); const P=[225,420], L1=30, L2=58, enR=T>=r1;
      secateurFa5PE(c,P,L1,L2,{L:310});
      if(!enR){ if(T>=tAngleQ1) angleFA(c,P,L1,L2,{L:1,arc:entreE(T,tAngleQ1,tAngleQ1+.5),r:110,sommet:false});
        if(T>=tLamesQ1) rondNombreE(c,'?',460,150,48,{z:zoom(T,tLamesQ1,.5),coul:ORANGE});
        tab.maj(); return; }
      angleFA(c,P,L1,L2,{L:1,arc:1,r:110,sommet:false});
      if(T>=tLames1-.3) equerreFA(c,P[0],P[1],{a:L1,sens:1,L1:330,L2:280,z:zoom(T,tLames1-.3,.45),lueurCoin:T>=tCoin1r&&T<tAigu1?1:0});
      /* 06/12 (relecture HD2) : sous la lame du bas, à droite des poignées, calées ≥ 20 px avant la carte */
      if(T>=tFermees1) etiquetteME(c,'plus fermées',379,505,38,{z:zoom(T,tFermees1,.45),coul:BLEU});
      if(T>=tAigu1) etiquetteME(c,'un angle aigu',349,590,38,{z:zoom(T,tAigu1,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=ob){ /* plus ouvert : angle obtus (le vide dehors) ; puis pareil : angle droit */
      const droit=T>=tEt3, a=droit?0:OBTUS;
      scene1(c,T,a,{lueur:(!droit&&T>=tObtus3)||(droit&&T>=tDroit3)?1:0});
      if(!droit&&T>=tOuvert3) videFa5PE(c,S,0,OBTUS,250,1);
      equerreFA(c,S[0],S[1],{a:0,sens:1,L1:320,L2:300,lueurCoin:droit&&T>=tPareil3?1:0});
      if(!droit){ if(T>=tOuvert3) etiquetteME(c,'plus ouvert',800,180,56,{z:zoom(T,tOuvert3,.45),coul:ORANGE});
        if(T>=tObtus3) etiquetteME(c,'angle obtus',800,290,64,{z:zoom(T,tObtus3,.45),coul:ROSE,lueur:1}); }
      else { if(T>=tPareil3) etiquetteME(c,'pareil',800,180,56,{z:zoom(T,tPareil3,.45),coul:'#2b8a3e'});
        if(T>=tDroit3) etiquetteME(c,'angle droit',800,290,64,{z:zoom(T,tDroit3,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=ag){ /* plus fermé : angle aigu, pointu */
      scene1(c,T,AIGU,{lueur:T>=tPointu2?.5+.5*Math.sin(T*8):(T>=tAigu2?1:0)});
      equerreFA(c,S[0],S[1],{a:0,sens:1,L1:320,L2:300});
      if(T>=tFerme2) etiquetteME(c,'plus fermé',800,180,56,{z:zoom(T,tFerme2,.45),coul:BLEU});
      if(T>=tAigu2) etiquetteME(c,'angle aigu',800,290,64,{z:zoom(T,tAigu2,.45),coul:ROSE,lueur:1});
      if(T>=tPointu2) etiquetteME(c,'pointu',800,400,52,{z:zoom(T,tPointu2,.45),coul:'#495057'});
      tab.maj(); return; }

    if(T>=cp){ /* une branche et le tronc font un angle ; l'équerre se pose dans le coin pour comparer */
      scene1(c,T,AIGU,{arc:T>=tAngle1?entreE(T,tAngle1,tAngle1+.5):0});
      if(T>=tCoin1-.3) equerreFA(c,S[0],S[1],{a:0,sens:1,L1:320,L2:300,z:zoom(T,tCoin1-.3,.45),lueurCoin:T>=tCoin1?1:0});
      if(T>=tAngle1) etiquetteME(c,'un angle',800,180,60,{z:zoom(T,tAngle1,.45),coul:ROSE});
      if(T>=tEq1) etiquetteME(c,"le coin de l'équerre",800,290,48,{z:zoom(T,tEq1,.45),coul:BLEU});
      tab.maj(); return; }

    /* l'accroche : le grand manguier, Jade suspendue à sa corde ; une branche trop longue s'éclaire */
    fondFa5PE(c);
    troncFa5PE(c,300,610,120,110);
    const lb=T>=tBranches0&&T<tAuj0+.3?1:0;
    brancheFa5PE(c,[300,330],150,300,{T,mangues:2,w0:44}); brancheFa5PE(c,[300,260],30,300,{T,mangues:2,w0:44});
    brancheFa5PE(c,[300,300],8,700,{T,mangues:3,w0:40,w1:12,lueur:lb});
    /* le feuillage, en haut */
    c.fillStyle='#2b8a3e'; for(const [x,y,r] of [[300,90,170],[120,140,130],[480,120,150],[650,60,120],[-30,60,120],[820,40,100]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#37b24d'; for(const [x,y,r] of [[250,60,90],[430,90,80],[110,110,70],[600,40,70]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    const lm=T>=tMang0?1:0;
    for(const [x,y] of [[160,240],[230,270],[400,240],[540,200],[700,150],[60,210]]) mangueFa5PE(c,x,y,1.1,{lueur:lm});
    if(T>=tJade0-.3) jadeFa5PE(c,660,430,1.15,{yCorde:300,T});
    if(T>=tJade0) etiquetteME(c,'Jade',820,520,52,{z:zoom(T,tJade0,.45),coul:BLEU});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Jade ouvre à peine'),qa('son sécateur.'),qa('Quel angle font'),qa(`les lames${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quelle branche fait'),qb('un angle obtus'),qb(`avec le tronc${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  /* 06/12 (relecture HD) : tout le dessin DANS sa case (bout vert compris), plus grand ; (HD2) centré dans la case, 210 × 119 */
  const svgBr=a=>{ const d=dirFa5(a), x2=(80+d[0]*44).toFixed(0), y2=(54+d[1]*44).toFixed(0);
    return `<svg width="210" height="119" viewBox="0 0 170 96" style="vertical-align:middle"><line x1="80" y1="93" x2="80" y2="3" stroke="#8a5a2b" stroke-width="16"/>`+
      `<line x1="80" y1="54" x2="${x2}" y2="${y2}" stroke="#8a5a2b" stroke-width="11" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="11" fill="#2b8a3e"/></svg>`; };
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un angle droit',tqa('A'),tqa('droit')],['un angle aigu',tqa('B'),tqa('aigu')],['un angle obtus',tqa('C'),tqa('obtus')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Les lames sont'),ra('plus fermées'),ra('que le coin'),ra(`de l'équerre${NBSP}:`),ra(`c'est un angle aigu.`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[svgBr(DA),tqb('A'),tqb('A')],[svgBr(DB),tqb('B'),tqb('B')],[svgBr(DC),tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('La branche C'),rb('est plus ouverte'),rb('que le coin'),rb(`de l'équerre${NBSP}:`),rb('angle obtus.'),rb('La A fait'),rb('un angle aigu,'),rb('la B un angle droit.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tObtus3+.6,'Aigu, droit<br>ou obtus&nbsp;?');
  return { clips,FIN,titre:"Les branches de l'élagueuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,ag,ob,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      document.body?.classList?.toggle('repFa5P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); document.body?.classList?.toggle('repFa5P2',T>=r2&&T<ap);
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
