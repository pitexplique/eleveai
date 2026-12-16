/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 02 : « Les bols de la céramiste »
   (micro entier_diviseur), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-diviseur-paysage.json.
   Maëlle, céramiste, façonne des bols et les cuit au four ; elle remplit ses plaques de cuisson sans trou.
   24 bols par rangées de 6 : 4 rangées pleines, « 24 ÷ 6 = 4, reste 0 » ; « 6 est un diviseur de 24 », « 6 × 4 = 24 », le 4 aussi.
   Par rangées de 5 : 4 rangées pleines et 4 bols seuls (à part) : « 24 ÷ 5 = 4, reste 4 », « 5 n'est pas un diviseur de 24 ».
   Q1 : 36 tasses, rangées toutes pleines : A 8, B 5, C 9 → C (9 × 4 = 36 ; A : 36 ÷ 8 = 4, reste 4 ; B : 36 ÷ 5 = 7, reste 1).
   Q2 : 7 piles de 7 assiettes et 1 seule, « 50 ÷ 7 = 7, reste 1 » : A « 7 n'est pas un diviseur de 50 » → A (B : il faudrait un reste de 0 ; C : à l'envers).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd02P).
   ============================================================ */

/* MAËLLE, la céramiste, derrière son tour : tablier taché de terre, cheveux attachés ; (x, yBas), s ; ≈ 430 px à s = 1 ; t = mains qui façonnent */
function maelleNd02P(c,x,yBas,s=1,t=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#7048e8'; c.beginPath(); c.roundRect(-60,-380,120,220,30); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-48,-330,96,200,14); c.fill();
  c.fillStyle='#a9714b'; for(const [a,b,r] of [[-20,-280,9],[18,-240,12],[-10,-190,8],[22,-170,7]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  const d=Math.sin(t*5)*6;
  c.strokeStyle='#7048e8'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-54,-360); c.lineTo(-40+d,-150); c.moveTo(54,-360); c.lineTo(40-d,-150); c.stroke();
  c.fillStyle='#a9714b'; c.beginPath(); c.arc(-40+d,-146,15,0,7); c.arc(40-d,-146,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-13,-412,26,34); c.beginPath(); c.arc(0,-446,40,0,7); c.fill();
  c.fillStyle='#5c3317'; c.beginPath(); c.arc(0,-456,42,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-500,18,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-448,5,0,7); c.arc(14,-448,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le TOUR de potière avec un bol en cours : (x, yHaut du plateau), tourne */
function tourNd02P(c,x,y,tourne=0){ c.fillStyle='#495057'; c.fillRect(x-150,y+24,300,150); c.fillStyle='#868e96'; c.beginPath(); c.ellipse(x,y+12,130,24,0,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(x,y,130,24,0,0,7); c.fill();
  c.fillStyle='#a9714b'; c.beginPath(); c.moveTo(x-56,y-70); c.quadraticCurveTo(x-60,y,x-30,y); c.lineTo(x+30,y); c.quadraticCurveTo(x+60,y,x+56,y-70); c.closePath(); c.fill();
  c.strokeStyle='#7a4a2b'; c.lineWidth=3; c.beginPath(); c.moveTo(x-50+Math.sin(tourne)*20,y-50); c.lineTo(x-46+Math.sin(tourne)*20,y-12); c.stroke(); }
/* Un BOL (terre cuite, vu de côté) : (x, yBas) = le milieu du bas, w = largeur ; lueur */
function bolNd02P(c,x,y,w=70,{coul='#d9480f',lueur=0}={}){ const h=w*.55;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(x,y-h*.5,w*.72,h*.95,0,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.moveTo(x-w/2,y-h); c.quadraticCurveTo(x-w/2,y,x-w*.2,y); c.lineTo(x+w*.2,y); c.quadraticCurveTo(x+w/2,y,x+w/2,y-h); c.closePath(); c.fill();
  c.fillStyle='#ffd8a8'; c.beginPath(); c.ellipse(x,y-h,w/2,w*.12,0,0,7); c.fill(); c.strokeStyle='#862e0a'; c.lineWidth=3; c.stroke(); }
/* Une TASSE (vue de côté, anse à droite) : (x, yBas), w */
function tasseNd02P(c,x,y,w=40,{lueur=0}={}){ const h=w*.85;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(x,y-h/2,w*.85,0,7); c.fill(); }
  c.strokeStyle='#1864ab'; c.lineWidth=w*.13; c.beginPath(); c.arc(x+w*.5,y-h*.55,w*.22,-Math.PI/2,Math.PI/2); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(x-w/2,y-h,w,h,w*.18); c.fill(); c.strokeStyle='#1864ab'; c.lineWidth=3; c.stroke(); }
/* Place de la tasse k dans le tas des 36 (Q1) : 11, 7, 12 et 6 tasses, jamais collées ; aucun rang ne donne un des choix 8, 5, 9 */
function tasNd02P(k){ const R=[[11,-40,50],[7,10,70],[12,-48,46],[6,-20,84]]; let j=0; while(k>=R[j][0]){ k-=R[j][0]; j++; } const [,x0,pas]=R[j];
  return [x0+k*pas+(pas>60?((k*5+j)%3-1)*9:0), 162+j*61-((k*7+j*3)%4)*4]; }
/* Une PILE d'assiettes : (x, yBas), n assiettes, w ; lueur ; clignote (assiette seule) */
function pileNd02P(c,x,y,n,w=56,{lueur=0}={}){ const e=11;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-n*e-22,w+24,n*e+30,14); c.fill(); }
  for(let i=0;i<n;i++){ const yy=y-i*e; c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(x,yy-5,w/2,7,0,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=2.5; c.stroke(); } }
/* Le FOUR à céramique (briques, porte ouverte, lueur) : (x, y) = coin haut gauche */
function fourNd02P(c,x,y){ c.fillStyle='#c92a2a'; c.fillRect(x,y,280,340); c.strokeStyle='#862e2e'; c.lineWidth=3;
  for(let j=0;j<10;j++) for(let i=0;i<5;i++){ c.strokeRect(x+i*56+(j%2?28:0)-(j%2&&i===4?28:0),y+j*34,56,34); }
  c.fillStyle='#212529'; c.fillRect(x+50,y+90,180,170); c.fillStyle='#ff922b'; c.fillRect(x+64,y+200,152,48); c.fillStyle='#ffd43b'; c.fillRect(x+80,y+214,120,22); }
/* Une étagère avec des bols qui sèchent : (x, y) = le haut de la planche */
function etagereNd02P(c,x,y){ c.fillStyle='#8a5a2b'; c.fillRect(x,y,300,14); for(let i=0;i<4;i++) bolNd02P(c,x+40+i*72,y,54,{coul:'#c4a484'}); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd02P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd02P(c,L,x,y,{r=28,barre=0,z=1,lueur=0}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,R+14,0,7); c.fill(); }
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd02P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un calcul en morceaux, centré en cx : morceaux = [[texte, instant, couleur, lueur]] ; espacé ; réduit si plus large que maxW */
function calculNd02P(c,T,cx,y,morceaux,taille,maxW=1100){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=morceaux.map(m=>c.measureText(m[0]).width), esp=taille*.3, W=ws.reduce((a,b)=>a+b,0)+esp*(morceaux.length-1); c.restore();
  const k=Math.min(1,maxW/W); taille*=k; ws=ws.map(w=>w*k); esp*=k; W*=k; let x=cx-W/2;
  morceaux.forEach((m,i)=>{ if(T>=m[1]){ if(m[3]>0){ c.fillStyle=`rgba(255,212,59,${.4*m[3]})`; c.beginPath(); c.roundRect(x-8,y-taille*.62,ws[i]+16,taille*1.24,12); c.fill(); }
    ecrire(c,m[0],x+ws[i]/2,y,taille*Math.min(1.06,zoom(T,m[1],.4)),m[2]||CRAIE.blanc); } x+=ws[i]+esp; }); return W; }

FILMS['diviseur']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.79,'01-ranger':11.46,'02-diviseur':9.2,'03-reste':10.7,'04-question':15.94,'04b-reponse':13.39,
    '05-question':22.05,'05b-reponse':11.84,'06-appris':11.85,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ranger':1.2,'02-diviseur':1.2,'03-reste':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ra,di,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:60px!important;} #carte .q{font-size:48px!important;line-height:1.08;}
    .longNd02{display:inline-block;font-size:44px;line-height:1.04;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMaelle0=m0('Maëlle'), tCeram0=m0('céramiste'), tBols0=m0('bols'), tFour0=m0('four'), tPlaques0=m0('plaques'), tTrou0=m0('trou');
  const m1=(w,k=1)=>mot('01-ranger',w,k), tVingt1=m1('vingt-quatre'), tSix1=m1('six'), tQuatre1=m1('quatre'), tPleines1=m1('pleines'), tRien1=m1('rien'),
    tVingt1b=m1('vingt-quatre',2), tDiv1=m1('divisé'), tSix1b=m1('six',2), tQuatre1b=m1('quatre',2), tReste1=m1('reste',2), tZero1=m1('zéro');
  const m2=(w,k=1)=>mot('02-diviseur',w,k), tSix2=m2('six'), tDiviseur2=m2('diviseur'), tVingt2=m2('vingt-quatre'), tSix2b=m2('six',2), tFois2=m2('fois'), tQuatre2=m2('quatre'),
    tVingt2b=m2('vingt-quatre',2), tEt2=m2('Et'), tQuatre2b=m2('quatre',2), tDiviseur2b=m2('diviseur',2);
  const m3=(w,k=1)=>mot('03-reste',w,k), tCinq3=m3('cinq'), tPleines3=m3('pleines'), tQuatre3b=m3('quatre',2), tSeuls3=m3('seuls'), tReste3=m3('reste'), tCinq3b=m3('cinq',2), tDiviseur3=m3('diviseur');
  const mq1=(w,k=1)=>mot('04-question',w,k), tTrente1=mq1('trente-six'), tPleinesQ=mq1('pleines'), tCombienQ=mq1('combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tNeufR=mr1('Neuf'), tFoisR=mr1('fois'), tQuatreR=mr1('quatre'), tTrenteR=mr1('trente-six'), tRangeesR=mr1('rangées'),
    tPleinesR=mr1('pleines'), tHuitR=mr1('huit'), tTassesR=mr1('tasses'), tCinqR=mr1('cinq'), tUneR=mr1('une');
  const mq2=(w,k=1)=>mot('05-question',w,k), tCinquanteQ=mq2('cinquante'), tSeptQ=mq2('sept'), tSept2Q=mq2('sept',2), tPilesQ=mq2('piles',2), tUneQ=mq2('une'), tDireQ=mq2('dire');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tAssietteR=mr2('assiette'), tPasR=mr2('pas'), tZeroR=mr2('zéro'), tDoncR=mr2('donc'), tB2=mr2('B'), tOublieR=mr2('oublie'),
    tC2=mr2('C'), tEnversR=mr2("l'envers");
  const mA=(w,k=1)=>mot('06-appris',w,k), tDivisionA=mA('division'), tJusteA=mA('juste'), tZeroA=mA('zéro'), tSixA=mA('Six'), tVingtA=mA('vingt-quatre'), tDiviseursA=mA('diviseurs');
  const finTitre=tMaelle0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const plaque=(c,x0,y0,w,h)=>{ c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x0,y0,w,h,16); c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.stroke(); };

  /* 24 bols : en tas sur l'étagère, puis rangés par pas (6 ou 5) sur la plaque ; dans 03, le 5e rang (4 bols seuls) est à part, en lueur */
  function bols(c,T,parRang,u,{lueurSeuls=0}={}){ const W=78, PX=96, PY=parRang===6?84:80, x0=528-(parRang-1)*PX/2, y0=parRang===6?290:260;
    for(let k=0;k<24;k++){ const j=Math.floor(k/parRang), i=k%parRang, seul=parRang===5&&j===4;
      const xT=200+((k*53)%11)*68, yT=330+((k*29)%5)*60;
      const xR=seul?333+i*130:x0+i*PX, yR=y0+j*PY+(seul?30:0);
      bolNd02P(c,xT+(xR-xT)*u,yT+(yR-yT)*u,W,{lueur:seul?lueurSeuls:0}); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      const L=(t,txt,x,y,coul=B,tt=50)=>{ if(T>=t) ecrire(c,txt,x,y,tt*Math.min(1.04,zoom(T,t,.4)),coul,'left'); };
      L(tDivisionA,'la division tombe juste : reste 0',-40,100,J,52);
      calculNd02P(c,T,420,230,[['24',tZeroA,B],['÷',tZeroA,B],['6',tZeroA,ORANGE],['=',tZeroA,B],['4,',tZeroA,B],['reste',tZeroA,B],['0',tZeroA,OK]],60);
      L(tZeroA,'6 est un diviseur de 24',40,320,OK,52);
      calculNd02P(c,T,420,450,[['6',tSixA,ORANGE],['×',tSixA,B],['4',tSixA,J],['=',tVingtA,B],['24',tVingtA,B]],60);
      L(tDiviseursA,'6 et 4 sont des diviseurs de 24',40,545,OK,52);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 (x < 512) : 7 piles de 7 assiettes et 1 seule ; « 50 ÷ 7 = 7, reste 1 » */
      ardoise(c); const enR=T>=r2;
      c.fillStyle='#8a5a2b'; c.fillRect(-80,300,580,18);
      const kP=Math.min(7,T>=tSeptQ?1+Math.floor((T-tSeptQ)/.2):0);
      for(let p=0;p<kP;p++) pileNd02P(c,-40+p*62,296,7,54);
      const clig=enR&&T>=tAssietteR&&T<tZeroR+1?.5+.5*Math.sin((T-tAssietteR)*9):0;
      if(T>=tUneQ) pileNd02P(c,450,296,1,60,{lueur:enR?Math.max(.35,clig):0});
      if(T>=tCinquanteQ) etiquetteME(c,'50 assiettes',215,60,54,{z:zoom(T,tCinquanteQ,.45),coul:BLEU});
      if(T>=tPilesQ) etiquetteME(c,'7 piles de 7',170,150,48,{z:zoom(T,tPilesQ,.45),coul:ORANGE});
      if(T>=tUneQ) ecrire(c,'1',450,226,58*Math.min(1.05,zoom(T,tUneQ,.4)),'#ffd43b');
      calculNd02P(c,T,215,390,[['50',tUneQ,J],['÷',tUneQ,B],['7',tUneQ,ORANGE],['=',tUneQ,B],['7,',tUneQ,B],['reste',tUneQ,B],['1',tUneQ,'#ffd43b',enR&&T>=tAssietteR&&T<tB2?1:0]],60,570);
      if(enR){
        if(T>=tPasR) calculNd02P(c,T,215,470,[['reste',tPasR,OK],['1',tPasR,'#ffd43b'],[':',tPasR,B],['pas',tZeroR,OK],['0',tZeroR,OK]],56,560);
        const piege=(L,txts,y,t,tBar)=>{ if(T<t) return; lettreNd02P(c,L,-50,y,{barre:(T-tBar)/.4,z:zoom(T,t,.4)}); txts.forEach((s,i)=>ecrire(c,s,-8,y+2+i*48,42*Math.min(1.04,zoom(T,t,.4)),RG,'left')); };
        piege('B',['il faudrait','un reste de 0'],550,tB2,tOublieR+.3);
        piege('C',["à l'envers"],668,tC2,tEnversR+.1); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 (x < 512) : 36 tasses en tas sur l'établi ; réponse : 4 rangées de 9 */
      ardoise(c); const enR=T>=r1, u=enR?douxE(entreE(T,tNeufR,tRangeesR+.4)):0;
      c.fillStyle='#a0703c'; c.fillRect(-80,350,580,22); c.fillStyle='#8a5a2b'; c.fillRect(-60,372,20,40); c.fillRect(460,372,20,40);
      if(T>=tTrente1) for(let k=0;k<36;k++){ const j=Math.floor(k/9), i=k%9;
        const [xT,yT]=tasNd02P(k), xR=-30+i*58, yR=152+j*62;
        tasseNd02P(c,xT+(xR-xT)*u,yT+(yR-yT)*u,32+4*u); }
      if(!enR){ if(T>=tTrente1) etiquetteME(c,'36 tasses',215,60,54,{z:zoom(T,tTrente1,.45),coul:BLEU});
        if(T>=tPleinesQ) etiquetteME(c,'rangées toutes pleines',215,470,50,{z:zoom(T,tPleinesQ,.45),coul:ORANGE});
        if(T>=tCombienQ) etiquetteME(c,`combien par rangée${NBSP}?`,215,580,50,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1}); }
      else {
        calculNd02P(c,T,215,60,[['9',tNeufR,OK],['×',tFoisR,B],['4',tQuatreR,J],['=',tTrenteR,B],['36',tTrenteR,B]],62,560);
        if(T>=tPleinesR&&T<tHuitR){ const z=Math.min(1.04,zoom(T,tPleinesR,.4)); ecrire(c,'4 rangées de 9,',215,450,46*z,OK); ecrire(c,'toutes pleines',215,510,46*z,OK); }
        const piege=(L,mor,y,t,tBar)=>{ if(T<t) return; lettreNd02P(c,L,-50,y,{barre:(T-tBar)/.4,z:zoom(T,t,.4)}); calculNd02P(c,T,250,y+2,mor,46,480); };
        piege('A',[['36',tHuitR,RG],['÷',tHuitR,RG],['8',tHuitR,RG],['=',tHuitR,RG],['4,',tHuitR,RG],['reste',tTassesR,RG],['4',tTassesR,'#ffd43b']],540,tHuitR,tTassesR+.2);
        piege('B',[['36',tCinqR,RG],['÷',tCinqR,RG],['5',tCinqR,RG],['=',tCinqR,RG],['7,',tCinqR,RG],['reste',tUneR,RG],['1',tUneR,'#ffd43b']],640,tCinqR,tUneR+.2); }
      tab.maj(); return; }

    if(T>=ra){ /* 01-03 : les 24 bols rangés par 6, puis par 5 */
      ardoise(c); const en3=T>=re, en2=T>=di&&!en3;
      if(!en3){ plaque(c,219,215,618,360); const u=douxE(entreE(T,tSix1,tQuatre1+.4)); bols(c,T,6,u);
        if(!en2){ if(T>=tVingt1&&T<tSix1) etiquetteME(c,'24 bols',528,90,60,{z:zoom(T,tVingt1,.45),coul:BLEU});
          if(T>=tSix1&&T<tVingt1b) etiquetteME(c,'par rangées de 6',528,90,58,{z:zoom(T,tSix1,.45),coul:ORANGE});
          if(T>=tPleines1) etiquetteME(c,'4 rangées pleines',300,640,46,{z:zoom(T,tPleines1,.45),coul:VERT});
          if(T>=tRien1) etiquetteME(c,'il ne reste rien',790,640,46,{z:zoom(T,tRien1,.45),coul:VERT});
          calculNd02P(c,T,528,100,[['24',tVingt1b,J],['÷',tDiv1,B],['6',tSix1b,ORANGE],['=',tQuatre1b,B],['4,',tQuatre1b,B],['reste',tReste1,B],['0',tZero1,OK]],80); }
        else {
          if(T>=tDiviseur2) ecrire(c,'6 est un diviseur de 24',528,70,62*Math.min(1.04,zoom(T,tDiviseur2,.4)),OK);
          calculNd02P(c,T,528,165,[['6',tSix2b,ORANGE],['×',tFois2,B],['4',tQuatre2,J,T>=tQuatre2b?1:0],['=',tVingt2b,B],['24',tVingt2b,B]],72);
          if(T>=tQuatre2b) for(let j=0;j<4;j++) ecrire(c,String(j+1),180,290+j*84-24,50,J); } }
      else { plaque(c,267,205,522,320); const u=douxE(entreE(T,tCinq3,tPleines3+.4)); bols(c,T,5,u,{lueurSeuls:T>=tQuatre3b?1:0});
        if(T>=tCinq3&&T<tReste3) etiquetteME(c,'par rangées de 5',528,90,58,{z:zoom(T,tCinq3,.45),coul:ORANGE});
        if(T>=tSeuls3) etiquetteME(c,'4 bols seuls',950,600,46,{z:zoom(T,tSeuls3,.45),coul:ROSE,lueur:1});
        if(T>=tReste3) calculNd02P(c,T,528,70,[['24',tReste3,J],['÷',tReste3,B],['5',tReste3,ORANGE],['=',tReste3,B],['4,',tReste3,B],['reste',tReste3,B],['4',tReste3,'#ffd43b']],66);
        if(T>=tDiviseur3) ecrire(c,"5 n'est pas un diviseur de 24",528,165,60*Math.min(1.04,zoom(T,tDiviseur3,.4)),RG); }
      tab.maj(); return; }

    /* l'accroche : l'atelier, Maëlle à son tour, l'étagère de bols, le grand four */
    c.fillStyle='#fff4e6'; c.fillRect(-120,-20,1300,760); c.fillStyle='#e9c49a'; c.fillRect(-120,560,1300,200);
    etagereNd02P(c,-60,230); etagereNd02P(c,-60,380);
    fourNd02P(c,820,200);
    maelleNd02P(c,420,600,1,T); tourNd02P(c,420,470,T*4);
    if(T>=tMaelle0) etiquetteME(c,'Maëlle',640,120,60,{z:zoom(T,tMaelle0,.45),coul:BLEU});
    if(T>=tCeram0) etiquetteME(c,'céramiste',640,225,54,{z:zoom(T,tCeram0,.45),coul:VERT});
    if(T>=tBols0) etiquetteME(c,'des bols',90,120,48,{z:zoom(T,tBols0,.45),coul:ORANGE});
    if(T>=tFour0) etiquetteME(c,'le four',960,140,50,{z:zoom(T,tFour0,.45),coul:'#c92a2a'});
    if(T>=tPlaques0) etiquetteME(c,'sans laisser de trou',870,650,44,{z:zoom(T,tPlaques0,.45),coul:ROSE,lueur:T>=tTrou0?1:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Pour'); const phrase1=[qa('Pour des rangées'),qa('toutes pleines,'),qa('combien de tasses'),qa(`par rangée${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Que'); const phrase2=[qb(`Que peut-on dire${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const L2=(a,b)=>`<span class="longNd02">${a}<br>${b}</span>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['5',tqa('B'),tqa('cinq')],['9',tqa('C'),tqa('neuf')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('9'+NBSP+'×'+NBSP+'4'+NBSP+'='+NBSP+'36',[tTrenteR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[L2(`7 n’est pas un`,'diviseur de 50'),tqb('A'),tqb('cinquante',2)],[L2('7 est un','diviseur de 50'),tqb('B'),tqb('cinquante',3)],[L2('50 est un','diviseur de 7'),tqb('C'),tqb('sept',5)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('reste'+NBSP+'1'+NBSP+':'+NBSP+'pas'+NBSP+'0.',[tZeroR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-ranger')-.3,'Un diviseur,<br>c’est quoi&nbsp;?');
  return { clips,FIN,titre:'Les bols de la céramiste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ra,di,re,q1,r1,q2,r2,ap,f],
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
