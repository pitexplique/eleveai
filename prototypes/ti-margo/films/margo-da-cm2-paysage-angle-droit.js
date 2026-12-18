/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 81 : « Les meubles de l'installateur de cuisines » (micro angle_droit), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-angle-droit-paysage.json.
   Marco, installateur de cuisines (salopette, équerre à la ceinture), pousse un meuble vers le coin de deux murs.
   Vue de dessus : l'équerre dans le coin, sommet contre sommet, elle colle aux deux murs → angle droit, petit carré ; un angle droit mesure 90° ;
   un coin trop fermé (62°) : l'équerre ne rentre pas jusqu'au fond. Q1 : l'équerre colle au premier mur, le deuxième s'écarte (118°) → B plus grand.
   Q2 : sans équerre, que prendre ? A verre rond, B ficelle, C coin de feuille → C. Angles contrôlés dans le code (90° exact ; 62° et 118° à plus de 20°).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe DA81P.
   ============================================================ */

const radDA81P=d=>d*Math.PI/180, versDA81P=(S,a,L)=>[S[0]+L*Math.cos(radDA81P(a)),S[1]-L*Math.sin(radDA81P(a))];
function droitDA81P(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)>1e-9) throw new Error('angle dit droit = '+d+'°'); return true; }
function pasDroitDA81P(a1,a2){ const d=Math.abs(((a2-a1)%360+540)%360-180); if(Math.abs(d-90)<20) throw new Error('angle aigu/obtus trop proche du droit : '+d+'°'); return d; }
function etiqDA81P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
function ligneDA81P(c,T,t,s,x,y,taille,coul){ if(T<t) return; c.save(); c.globalAlpha=Math.min(1,(T-t)/.3); c.font=`800 ${taille}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,x,y); c.restore(); }
/* Le COIN DE FEUILLE (dessin partagé du lot 9) : coin droit en S, bords vers a et a + 90 × sens */
function coinFeuilleDA81P(c,S,a,sens,{L1=260,L2=200,z=1,lueurCoin=0,ombre=true}={}){ if(!(z>0)) return; const k=Math.min(1.06,z), t1=a*Math.PI/180, t2=(a+90*sens)*Math.PI/180;
  const u1=[Math.cos(t1),-Math.sin(t1)], u2=[Math.cos(t2),-Math.sin(t2)], P=(s1,s2)=>[S[0]+(u1[0]*s1+u2[0]*s2)*k,S[1]+(u1[1]*s1+u2[1]*s2)*k];
  if(Math.abs(u1[0]*u2[0]+u1[1]*u2[1])>1e-9) throw new Error('coinFeuille : coin pas droit');
  const bord=[P(0,0),P(L1,0)]; for(let i=1;i<=8;i++) bord.push(P(L1-(i%2)*10,L2*i/8*.98)); for(let i=7;i>=0;i--) bord.push(P(L1*i/8,L2-(i%2)*10));
  c.save(); if(ombre){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x+8,y+8):c.moveTo(x+8,y+8)); c.closePath(); c.fill(); }
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); bord.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#a5d8ff'; c.lineWidth=2.5; for(let s=34;s<L2;s+=30){ c.beginPath(); c.moveTo(...P(0,s)); c.lineTo(...P(L1,s)); c.stroke(); } c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(0,L2*.9)); c.lineTo(...P(0,0)); c.lineTo(...P(L1*.9,0)); c.stroke();
  if(lueurCoin>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueurCoin)})`; c.beginPath(); c.arc(...P(16,16),44,0,7); c.fill(); c.strokeStyle=`rgba(240,140,0,${Math.min(1,lueurCoin)})`; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(...P(70,0)); c.lineTo(...P(0,0)); c.lineTo(...P(0,70)); c.stroke(); }
  c.restore(); }
/* L'ÉQUERRE POSÉE SUR UN ANGLE DROIT, sommet contre sommet (dessin partagé du lot 9) */
function equerreSurDA81P(c,S,a1,a2,{L1=300,L2=210,z=1,lueurCoin=0}={}){ droitDA81P(a1,a2); const sens=(((a2-a1)%360+360)%360)===90?1:-1; equerreFA(c,S[0],S[1],{a:a1,sens,L1,L2,z,lueurCoin}); }
/* DEUX MURS vus de dessus : C = le coin intérieur, les faces intérieures partent vers aA et aB ; ep = l'épaisseur (dehors) ; L = longueur ; lueur = les faces brillent */
function mursDA81P(c,C,aA,aB,{L=700,ep=44,lueur=0}={}){ const nrm=(a,b)=>{ const u=versDA81P([0,0],a,1), v=versDA81P([0,0],b,1); let n=[-u[1],u[0]]; if(n[0]*v[0]+n[1]*v[1]>0) n=[-n[0],-n[1]]; return n; };
  const nA=nrm(aA,aB), nB=nrm(aB,aA), PA=versDA81P(C,aA,L), PB=versDA81P(C,aB,L), o=(P,n,k=1)=>[P[0]+n[0]*ep*k,P[1]+n[1]*ep*k];
  c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.moveTo(...C); c.lineTo(...PA); c.lineTo(...o(PA,nA)); c.lineTo(...o(C,nA)); c.lineTo(C[0]+(nA[0]+nB[0])*ep,C[1]+(nA[1]+nB[1])*ep); c.lineTo(...o(C,nB)); c.lineTo(...o(PB,nB)); c.lineTo(...PB); c.closePath(); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(...PA); c.lineTo(...C); c.lineTo(...PB); c.stroke();
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(...PA); c.lineTo(...C); c.lineTo(...PB); c.stroke(); }
  c.restore(); }
/* Le sol vu de dessus (carrelage) */
function solDA81P(c){ c.fillStyle='#f1e3c8'; c.fillRect(-120,0,1300,720); c.strokeStyle='#e0cba3'; c.lineWidth=3; for(let x=-120;x<1180;x+=90){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,720); c.stroke(); } for(let y=0;y<720;y+=90){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); } }
/* MARCO, l'installateur de cuisines : salopette bleue, t-shirt orange, ceinture à outils avec l'équerre ; mains = les points des mains */
function marcoDA81P(c,x,yBas,s,{mains=[[-74,-250],[74,-250]],equerre=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const PEAU='#c68642', HAUT='#fd7e14', BAS='#1864ab';
  c.fillStyle=BAS; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-52,-26,50,26,9); c.roundRect(2,-26,50,26,9); c.fill();
  c.fillStyle=HAUT; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  c.fillStyle=BAS; c.beginPath(); c.roundRect(-46,-320,92,140,10); c.fill(); c.fillRect(-40,-380,14,64); c.fillRect(26,-380,14,64); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-33,-322,6,0,7); c.arc(33,-322,6,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(-64,-212,128,22); c.fillStyle='#6b3e1f'; c.beginPath(); c.roundRect(-70,-206,34,48,6); c.fill();
  if(equerre){ c.fillStyle='rgba(165,216,255,.9)'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.moveTo(30,-200); c.lineTo(30,-110); c.lineTo(90,-110); c.closePath(); c.fill(); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=HAUT; c.lineWidth=26; c.stroke();
    c.fillStyle=PEAU; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=PEAU; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-468,46,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.roundRect(0,-478,70,12,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* La cuisine en travaux, vue de face : mur carrelé, le mur de côté à droite (le coin), le sol ; un meuble bas en (x) */
function cuisineDA81P(c,{lueurCoin=0}={}){ c.fillStyle='#f8f9fa'; c.fillRect(-120,0,1300,720); c.strokeStyle='#dee2e6'; c.lineWidth=3; for(let x=-120;x<1000;x+=70){ c.beginPath(); c.moveTo(x,150); c.lineTo(x,520); c.stroke(); } for(let y=150;y<=520;y+=70){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1000,y); c.stroke(); }
  c.fillStyle='#dee2e6'; c.beginPath(); c.moveTo(1000,0); c.lineTo(1180,0); c.lineTo(1180,640); c.lineTo(1000,520); c.closePath(); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(1000,0); c.lineTo(1000,520); c.stroke();
  if(lueurCoin>0){ c.strokeStyle=`rgba(255,212,59,${.85*lueurCoin})`; c.lineWidth=18; c.beginPath(); c.moveTo(1000,40); c.lineTo(1000,520); c.stroke(); }
  c.fillStyle='#c9a36b'; c.beginPath(); c.moveTo(-120,520); c.lineTo(1000,520); c.lineTo(1180,640); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill();
  c.fillStyle='#adb5bd'; c.fillRect(-80,30,200,90); c.fillStyle='#ced4da'; for(let k=0;k<3;k++) c.fillRect(-72+k*64,40,56,70); }   /* placard à 25 du cadre gauche */
function meubleDA81P(c,x,yBas){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+10,yBas-8,300,14); c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.fillRect(x,yBas-260,300,260); c.strokeRect(x,yBas-260,300,260);
  c.fillStyle='#6b3e1f'; c.fillRect(x-14,yBas-284,328,26); for(const k of [0,1]){ c.strokeStyle='#adb5bd'; c.strokeRect(x+14+k*142,yBas-240,130,226); c.fillStyle='#495057'; c.fillRect(x+60+k*142,yBas-130,40,8); } }

FILMS['angle-droit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.26,'01-equerre':8.87,'02-degres':8.73,'03-trop-ferme':8.21,'04-question':19.075,'04b-reponse':12.475,'05-question':17.52,'05b-reponse':10.735,'06-appris':8.41,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-equerre':1.2,'02-degres':1.2,'03-trop-ferme':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['angle-droit'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:44px!important;line-height:1.1;} #carte .choix{font-size:46px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-equerre'), m2=M('02-degres'), m3=M('03-trop-ferme'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Marco')-.08;
  /* les angles de la vidéo, contrôlés */
  const C1=[560,600]; droitDA81P(180,90);                 /* 01 : le coin droit (murs vers 180° et 90°) */
  const C3=[820,600], A3=180-62; pasDroitDA81P(180,A3);    /* 03 : le coin trop fermé (62°) */
  const CQ=[470,420], AQ=90+118; pasDroitDA81P(90,AQ);    /* Q1 : le coin plus ouvert (118°) */
  const D3=250/Math.tan(radDA81P(62));                     /* 03 : l'équerre bute contre le 2e mur à 250 px de haut */

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA81P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA81P(c,T,mA('vérifie'),"je vérifie avec l'équerre",-70,110,58,CRAIE.jaune);
      ligneDA81P(c,T,mA('ou'),'ou avec un coin de feuille',-70,250,58,CRAIE.blanc);
      ligneDA81P(c,T,mA('droit',2),'angle droit : 90°',-70,390,64,CRAIE.ok);
      if(T>=mA('équerre')) equerreSurDA81P(c,[560,650],0,90,{L1:260,L2:200});
      if(T>=mA('feuille')) coinFeuilleDA81P(c,[1130,650],180,-1,{L1:200,L2:180});
      if(T>=mA('droit',2)){ codeFA(c,[560,650],[640,650],[560,570],{t:36}); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T,et); tab.maj(); return; }
    if(T>=q1){ question1(c,T,et); tab.maj(); return; }
    if(T>=l3){ /* 03 : un coin trop fermé, l'équerre ne rentre pas jusqu'au fond */
      solDA81P(c); mursDA81P(c,C3,180,A3,{L:820});
      const E=[C3[0]-D3,C3[1]], pose=douxE(entreE(T,l3+.2,m3("l'équerre")+.4));
      if(T>=m3('fond')){ c.fillStyle='rgba(255,146,43,.6)'; c.beginPath(); c.moveTo(...C3); c.lineTo(...E); c.lineTo(E[0],E[1]-250); c.closePath(); c.fill(); }
      equerreFA(c,E[0]-(1-pose)*200,E[1],{a:90,sens:1,L1:250,L2:320,z:pose>0?1:0});
      et(m3("l'équerre"),["l'équerre",'ne rentre pas'],150,112,44,ROUGE);   /* loin du cadre gauche et du mur penché */
      et(m3('fermé'),'angle trop fermé',895,200,42,ORANGE);
      et(m3('petit'),["plus petit que","l'angle droit"],190,400,42,ROUGE,{lueur:1});   /* dans l'angle, loin du mur penché et du cadre droit */
      tab.maj(); return; }
    if(T>=l2){ /* 02 : un angle droit mesure 90° */
      const S=[300,640]; angleFA(c,S,0,90,{L:470,coul:CRAIE.blanc,lw:12}); codeFA(c,S,[S[0]+100,S[1]],[S[0],S[1]-100],{t:60});
      et(m2('degrés'),'on mesure les angles en degrés',640,90,50,BLEU);
      et(m2('droit'),'angle droit',780,300,60,VERT);
      if(T>=m2('quatre-vingt-dix')) etiqDA81P(c,T,m2('quatre-vingt-dix'),'90°',780,450,110,VERT,{lueur:T>=m2('retenir')?1:0});
      tab.maj(); return; }
    if(T>=l1){ /* 01 : vue de dessus, l'équerre dans le coin, sommet contre sommet ; elle colle ; petit carré */
      solDA81P(c); mursDA81P(c,C1,180,90,{L:720,lueur:T>=m1('colle')&&T<m1("l'angle")+.6?1:0});
      const pose=douxE(entreE(T,m1('pose')-.2,m1('coin')+.3));
      equerreSurDA81P(c,[C1[0]-(1-pose)*160,C1[1]-(1-pose)*180],180,90,{L1:360,L2:300,z:pose>0?1:0,lueurCoin:T>=m1('sommet')&&T<m1('Elle')?1:0});
      if(T>=m1('carré')) codeFA(c,C1,[C1[0]-100,C1[1]],[C1[0],C1[1]-100],{t:44,u:entreE(T,m1('carré')-.3,m1('carré')+.3)});
      et(l1+.2,'vu de dessus',890,90,44,'#495057');
      et(m1('sommet'),['sommet','contre sommet'],882,232,44,BLEU);
      et(m1('colle'),['elle colle','aux deux murs'],882,400,44,VERT);   /* sur 2 lignes : loin du cadre droit et du mur */
      et(m1('droit'),'angle droit',882,560,56,VERT,{lueur:1});
      tab.maj(); return; }
    /* l'accroche : la cuisine en travaux, Marco pousse le meuble vers le coin */
    cuisineDA81P(c,{lueurCoin:T>=m0('coin')&&T<m0('il')+1?1:0}); const v=douxE(entreE(T,m0('meuble')-.4,m0('vérifie')));
    meubleDA81P(c,380+v*260,600); marcoDA81P(c,260+v*260,640,.95,{mains:[[60,-300],[110,-280]]});
    et(m0('Marco'),'Marco',68,180,58,BLEU); et(m0('installateur'),'installateur de cuisines',430,75,48,ORANGE);
    et(m0('murs'),'deux murs',845,160,44,'#495057'); et(m0('droit'),`angle droit${NBSP}?`,800,255,44,ROSE,{lueur:1});
    tab.maj();
  }
  /* Q1 : l'équerre colle au premier mur (vers le haut), le deuxième mur s'écarte (118°) → B plus grand que l'angle droit */
  function question1(c,T,et){ const enR=T>=r1; solDA81P(c); mursDA81P(c,CQ,90,AQ,{L:760,ep:40});
    if(enR&&T>=p1('place')){ c.fillStyle='rgba(255,146,43,.65)'; c.beginPath(); c.moveTo(...CQ); c.arc(CQ[0],CQ[1],300,-radDA81P(180),-radDA81P(AQ),true); c.closePath(); c.fill(); }
    equerreSurDA81P(c,CQ,90,180,{L1:330,L2:300,lueurCoin:!enR&&T>=n1('colle')&&T<n1('mur')+.6?1:0});
    if(!enR){ et(n1('premier'),'1er mur',300,72,44,'#495057'); et(n1('deuxième'),'2e mur',330,655,44,'#495057'); return; }
    et(p1('place'),'de la place',385,650,40,ORANGE);
    et(p1('ouvert'),['plus ouvert','que l\'équerre'],110,150,44,VERT,{lueur:1});
  }
  /* Q2 : Marco a oublié son équerre ; un verre rond, une ficelle, un coin de feuille → C */
  function question2(c,T,et){ const enR=T>=r2; solDA81P(c);
    if(!enR){ marcoDA81P(c,40,690,.95,{equerre:false,mains:[[-70,-250],[70,-250]]}); if(T>=n2('oublié')) rondNombreE(c,'?',150,140,48,{z:zoom(T,n2('oublié'),.5),coul:ROSE,fond:'#fff'});
      if(T>=n2('verre')){ const x=330, y=150; c.fillStyle='rgba(208,235,255,.85)'; c.strokeStyle='#4dabf7'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,60,60,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,y,40,40,0,0,7); c.stroke(); et(n2('verre'),'un verre rond',330,268,42,'#495057'); }
      if(T>=n2('ficelle')){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(220,358); c.bezierCurveTo(280,298,320,438,370,358); c.bezierCurveTo(410,298,440,408,470,368); c.stroke(); et(n2('ficelle'),'une ficelle',340,438,42,'#495057'); }
      if(T>=n2('feuille')){ coinFeuilleDA81P(c,[250,490],0,-1,{L1:220,L2:110}); et(n2('papier'),'un coin de feuille',310,662,36,'#495057'); }
      return; }
    if(T<lettre('05b-reponse','C')) return;
    const S=[40,640], pose=douxE(entreE(T,p2('coin')-.4,p2('feuille')+.2));
    equerreSurDA81P(c,S,0,90,{L1:400,L2:330});
    coinFeuilleDA81P(c,[S[0]+(1-pose)*120,S[1]-(1-pose)*200],0,1,{L1:280,L2:230,lueurCoin:T>=p2('droit')&&T<p2('Un')?1:0});
    if(T>=p2('droit')) codeFA(c,S,[S[0]+80,S[1]],[S[0],S[1]-80],{t:40,u:entreE(T,p2('droit'),p2('droit')+.5)});
    et(p2('remplace'),"il remplace l'équerre",260,60,42,VERT);
    et(p2('coin',2),['✗ verre rond :','pas de coin'],335,168,40,ROUGE);   /* plus grandes, loin de l'équerre */
    et(p2('tord'),['✗ ficelle :','elle se tord'],335,300,40,ROUGE);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Ici'); const phr1=[qa("Ici, l'équerre colle"),qa('au premier mur,'),qa('mais le deuxième'),qa("mur s'écarte."),qa('Comment est'),qa(`cet angle${NBSP}?`)];
  qb.jusque('Marco'); const phr2=[qb('Marco a oublié'),qb('son équerre.'),qb('Que peut-il prendre'),qb('pour vérifier'),qb(`un angle droit${NBSP}?`)];
  const ra=dit('04b-reponse'); ra.jusque('Il'); const rep1=[ra('Il reste de la place'),ra("entre l'équerre et le mur.")];
  const rb=dit('05b-reponse'); rb.jusque('Le'); const rep2=[rb("Le coin d'une feuille"),rb('est un angle droit.')];
  const questions=[
    question('04-question','04b-reponse','B',phr1,['il est droit',"il est plus grand<br>que l'angle droit","il est plus petit<br>que l'angle droit"],rep1),
    question('05-question','05b-reponse','C',phr2,['un verre rond','une ficelle',"le coin d'une<br>feuille de papier"],rep2)
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-equerre')-.3,`L'angle<br>droit`);
  return { clips,FIN,titre:"Les meubles de l'installateur de cuisines",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
