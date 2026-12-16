/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 04 : « Les rubans de la modiste »
   (micro fraction_additionner), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-ajouter-fractions-paysage.json.
   Sana, modiste, coud des rubans sur ses chapeaux de paille ; un ruban d'un mètre en 8 parts égales : 1 m = 8/8 de m, une part = 1/8 de m.
   3/8 + 2/8 = 5/8 (les parts bout à bout, comme 3 pommes + 2 pommes) ; piège « 5/16 » barré : le dénominateur ne change pas.
   Q1 : 7/8 de ruban bleu, elle en coud 4/8 : A 4/8, B 11/8, C 3/8 → C (7/8 − 4/8 = 3/8 ; A « ce qu'elle a cousu », B « elle a ajouté », barrés).
   Q2 : 5/8 puis 3/8 de ruban vert : A 8/16, B 1 m, C 2/8 → B (5/8 + 3/8 = 8/8 = 1 ; A « on n'ajoute pas les dénominateurs », C « une soustraction »).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd04P).
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracNd04P(n,d){ return `<span class="frNd04P"><span>${n}</span><span>${d}</span></span>`; }
/* SANA, la modiste, debout : robe prune, tablier clair, mètre ruban jaune autour du cou, chignon ; (x, yBas), s ; ≈ 470 px à s = 1 ; t = l'aiguille qui va et vient */
function sanaNd04P(c,x,yBas,s=1,t=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#862e9c'; c.beginPath(); c.moveTo(-60,-400); c.lineTo(60,-400); c.lineTo(86,-30); c.lineTo(-86,-30); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-44,-34,36,34,8); c.roundRect(8,-34,36,34,8); c.fill();
  c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(-46,-330,92,230,14); c.fill();
  const d=Math.sin(t*4)*10;
  c.strokeStyle='#862e9c'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-54,-385); c.lineTo(-74,-280); c.moveTo(54,-385); c.lineTo(70,-280); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=18; c.beginPath(); c.moveTo(-74,-280); c.lineTo(-40,-228); c.moveTo(70,-280); c.lineTo(36+d,-236); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(36+d,-236); c.lineTo(60+d,-262); c.stroke();
  /* le mètre ruban jaune autour du cou, qui pend des deux côtés */
  c.strokeStyle='#fcc419'; c.lineWidth=12; c.lineCap='butt'; c.beginPath(); c.moveTo(-26,-226); c.quadraticCurveTo(-34,-330,0,-396); c.quadraticCurveTo(34,-330,26,-200); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=2; for(let k=0;k<8;k++){ const yy=-380+k*20; c.beginPath(); c.moveTo(-30+k*.6,yy); c.lineTo(-22+k*.6,yy); c.stroke(); }
  c.fillStyle=PEAU; c.fillRect(-12,-432,24,36); c.beginPath(); c.arc(0,-466,40,0,7); c.fill();
  c.fillStyle='#3b1f0e'; c.beginPath(); c.arc(0,-478,42,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-520,20,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-468,5,0,7); c.arc(14,-468,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-452,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un CHAPEAU de paille avec son ruban : (x, yBas) = le milieu du bord, w = largeur du bord ; ruban = couleur (ou null) */
function chapeauNd04P(c,x,y,w,ruban=null){ const h=w*.42;
  c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(x,y,w/2,w*.11,0,0,7); c.fill(); c.strokeStyle='#b08927'; c.lineWidth=3; c.stroke();
  c.fillStyle='#f4d58d'; c.beginPath(); c.moveTo(x-w*.28,y-2); c.lineTo(x-w*.24,y-h); c.quadraticCurveTo(x,y-h-w*.08,x+w*.24,y-h); c.lineTo(x+w*.28,y-2); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(176,137,39,.5)'; c.lineWidth=2; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x-w*.27,y-k*h/5); c.lineTo(x+w*.27,y-k*h/5); c.stroke(); }
  if(ruban){ c.fillStyle=ruban; c.fillRect(x-w*.275,y-h*.36,w*.55,h*.2); c.beginPath(); c.ellipse(x+w*.2,y-h*.26,w*.06,w*.035,.5,0,7); c.fill(); } }
/* Un ROULEAU de ruban : (x, y) = le centre, r, couleur */
function rouleauNd04P(c,x,y,r,coul){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2;
  for(let k=1;k<4;k++){ c.beginPath(); c.arc(x,y,r*k/4+r*.1,0,7); c.stroke(); } c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x,y,r*.28,0,7); c.fill();
  c.fillStyle=coul; c.fillRect(x,y+r-10,r*1.3,10); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd04P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd04P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd04P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Une ligne « a/b ⊕ c/d = e/f » centrée en cx : morceaux = [[haut, bas, instant, couleur] ou [signe, instant]] */
function ligneNd04P(c,T,cx,y,morceaux,t,pas){ const x0=cx-pas*(morceaux.length-1)/2;
  morceaux.forEach((m,k)=>{ const x=x0+k*pas; if(m.length===2){ if(T>=m[1]) ecrire(c,m[0],x,y+4,t*1.3*Math.min(1.05,zoom(T,m[1],.4)),CRAIE.blanc); }
    else if(T>=m[2]) fractionE(c,m[0],m[1],x,y,t,{coulNum:m[3],coulDen:m[4]||CRAIE.jaune,coul:m[5]||CRAIE.blanc,z:zoom(T,m[2],.4)}); }); return x0; }

FILMS['ajouter-fractions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.24,'01-huitiemes':5.49,'02-ajouter':14.6,'03-piege':7.85,'04-question':19.98,'04b-reponse':14.0,
    '05-question':18.8,'05b-reponse':11.87,'06-appris':11.17,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-huitiemes':1.0,'02-ajouter':1.2,'03-piege':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,hu,aj,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frNd04P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frNd04P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd04P span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSana0=m0('Sana'), tModiste0=m0('modiste'), tChapeaux0=m0('chapeaux'), tRubans0=m0('rubans');
  const m1=(w,k=1)=>mot('01-huitiemes',w,k), tHuitiemes1=m1('huitièmes'), tUn1=m1('un'), tMetre1=m1('mètre',2), tHuit1=m1('huit'), tHuitiemes1b=m1('huitièmes',2);
  const m2=(w,k=1)=>mot('02-ajouter',w,k), tChapeau2=m2('chapeau'), tTrois2=m2('trois'), tHuitiemes2=m2('huitièmes'), tAutre2=m2('autre'), tDeux2=m2('deux'), tHuitiemes2b=m2('huitièmes',2),
    tTrois2b=m2('trois',2), tPlus2=m2('plus'), tDeux2b=m2('deux',2), tCinq2=m2('cinq'), tHuitiemes2e=m2('huitièmes',5), tAjoute2=m2("J'ajoute"), tTrois2c=m2('trois',3), tPlus2b=m2('plus',2), tDeux2c=m2('deux',3), tPommes2b=m2('pommes',2);
  const m3=(w,k=1)=>mot('03-piege',w,k), tAttention3=m3('Attention'), tSeiziemes3=m3('seizièmes'), tDenom3=m3('dénominateur'), tToujours3=m3('toujours'), tHuitiemes3=m3('huitièmes');
  const mq1=(w,k=1)=>mot('04-question',w,k), tSeptQ=mq1('sept'), tHuitQ=mq1('huitièmes'), tRubanQ=mq1('ruban'), tCoudQ=mq1('coud'), tQuatreQ=mq1('quatre'), tHuit2Q=mq1('huitièmes',2), tResteQ=mq1('reste-t-il');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tSeptR=mr1('Sept'), tMoinsR=mr1('moins'), tQuatreR=mr1('quatre'), tTroisR=mr1('trois'), tHuit3R=mr1('huitièmes',3),
    tAR=mr1('A'), tCousuR=mr1('cousu'), tReste2R=mr1('reste',2), tBR=mr1('B'), tAjouteR=mr1('ajouté'), tEnleverR=mr1("d'enlever");
  const mq2=(w,k=1)=>mot('05-question',w,k), tCinqQ=mq2('cinq'), tHuitQ2=mq2('huitièmes'), tVertQ=mq2('vert'), tTroisQ2=mq2('trois'), tHuit2Q2=mq2('huitièmes',2), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tCinqR=mr2('Cinq'), tPlusR=mr2('plus'), tTroisR2=mr2('trois'), tHuitR2=mr2('huit'), tCestR=mr2("c'est"), tMetreR=mr2('mètre'), tEntierR=mr2('entier'),
    tA2=mr2('A'), tDenomR=mr2('dénominateurs'), tC2=mr2('C'), tSoustR=mr2('soustraction');
  const mA=(w,k=1)=>mot('06-appris',w,k), tAjouterA=mA('ajouter'), tCalculeA=mA('calcule'), tDenomA=mA('dénominateur',2), tHuitA=mA('Huit'), tUnA=mA('un');
  const finTitre=tSana0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787';
  const ROUGEr='#e03131', BLEUr='#1c7ed6', VERTr='#2f9e44', VERTc='#8ce99a', ROSEr='#e64980', CL='#ffa8a8', BC='#74c0fc';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const deM=(c,T,t,x,y,tt=50)=>{ if(T>=t) ecrire(c,`de${NBSP}m`,x,y,tt*Math.min(1.04,zoom(T,t,.4)),B,'left'); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneNd04P(c,T,380,130,[[3,8,tAjouterA,CL],['+',tAjouterA],[2,8,tAjouterA,BC],['=',tAjouterA],[5,8,tAjouterA,OK]],56,135);
      const L=(t,txt,x,y,coul=B,tt=50)=>{ if(T>=t) ecrire(c,txt,x,y,tt*Math.min(1.04,zoom(T,t,.4)),coul,'left'); };
      L(tCalculeA,"j'ajoute ou j'enlève les numérateurs,",-40,300,OK,50);
      L(tDenomA,'le dénominateur ne change pas.',-40,390,J,50);
      ligneNd04P(c,T,150,540,[[8,8,tHuitA,B],['=',tUnA],['1',tUnA]],60,130);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 (x < 512) : 5/8 puis 3/8 de ruban vert ; réponse 5/8 + 3/8 = 8/8 = 1 */
      ardoise(c); const enR=T>=r2;
      if(!enR){
        bandePartsE(c,215,230,560,100,8,i=>i<5&&T>=tCinqQ?1:0,{coul:VERTr});
        if(T>=tTroisQ2) bandePartsE(c,215,230,560,100,8,i=>i>=5?1:0,{coul:VERTc,fond:'rgba(0,0,0,0)'});
        if(T>=tCinqQ){ fractionE(c,5,T>=tHuitQ2?8:null,60,90,48,{coulNum:VERTc,coulDen:J,z:zoom(T,tCinqQ,.4)}); deM(c,T,tHuitQ2,96,96,44); }
        if(T>=tTroisQ2){ fractionE(c,3,T>=tHuit2Q2?8:null,330,90,48,{coulNum:VERTc,coulDen:J,z:zoom(T,tTroisQ2,.4)}); deM(c,T,tHuit2Q2,366,96,44); }
        chapeauNd04P(c,215,500,250,T>=tVertQ?VERTr:null);
        if(T>=tCombienQ2) etiquetteME(c,`combien en tout${NBSP}?`,215,620,48,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      bandePartsE(c,215,150,560,100,8,i=>i<5?1:0,{coul:VERTr,lueur:T>=tEntierR?1:0});
      bandePartsE(c,215,150,560,100,8,i=>i>=5?1:0,{coul:VERTc,fond:'rgba(0,0,0,0)'});
      if(T>=tMetreR) etiquetteME(c,`1${NBSP}m`,215,50,46,{z:zoom(T,tMetreR,.45),coul:VERT,lueur:T>=tEntierR?1:0});
      ligneNd04P(c,T,215,320,[[5,8,tCinqR,VERTc],['+',tPlusR],[3,8,tTroisR2,VERTc],['=',tHuitR2],[8,8,tHuitR2,B],['=',tCestR],['1',tMetreR]],46,88);
      if(T>=tA2){ lettreNd04P(c,'A',-50,470,{barre:(T-tDenomR-.7)/.4,z:zoom(T,tA2,.4)});
        if(T>=tDenomR){ const z=Math.min(1.04,zoom(T,tDenomR,.4)); ecrire(c,"on n'ajoute pas",-8,450,42*z,RG,'left'); ecrire(c,'les dénominateurs',-8,505,42*z,RG,'left');
          barreNd04P(c,-12,478,370,478,(T-tDenomR-.7)/.5); } }
      if(T>=tC2){ lettreNd04P(c,'C',-50,620,{barre:(T-tSoustR-.6)/.4,z:zoom(T,tC2,.4)});
        if(T>=tSoustR){ ecrire(c,'une soustraction',-8,622,44*Math.min(1.04,zoom(T,tSoustR,.4)),RG,'left'); barreNd04P(c,-12,624,350,624,(T-tSoustR-.6)/.5); } }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 (x < 512) : 7/8 de ruban bleu, elle en coud 4/8 ; réponse 7/8 − 4/8 = 3/8 */
      ardoise(c); const enR=T>=r1;
      if(!enR){
        bandePartsE(c,215,200,560,100,8,i=>i<7&&T>=tSeptQ?1:0,{coul:BLEUr});
        if(T>=tSeptQ){ fractionE(c,7,T>=tHuitQ?8:null,40,72,46,{coulNum:BC,coulDen:J,z:zoom(T,tSeptQ,.4)}); deM(c,T,tHuitQ,76,78,42); }
        if(T>=tRubanQ) etiquetteME(c,'ruban bleu',340,74,40,{z:zoom(T,tRubanQ,.45),coul:BLEU});
        if(T>=tCoudQ) chapeauNd04P(c,110,470,220,BLEUr);
        if(T>=tQuatreQ){ fractionE(c,4,T>=tHuit2Q?8:null,310,400,52,{coulNum:BC,coulDen:J,z:zoom(T,tQuatreQ,.4)}); deM(c,T,tHuit2Q,350,406,46); }
        if(T>=tResteQ) etiquetteME(c,`combien en reste-t-il${NBSP}?`,215,620,42,{z:zoom(T,tResteQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      const part=entreE(T,tQuatreR,tQuatreR+.8);
      bandePartsE(c,215,110,560,100,8,i=>i<3?1:(i<7?1-part:0),{coul:BLEUr,lueur:T>=tTroisR?1:0});
      ligneNd04P(c,T,215,280,[[7,8,tSeptR,BC],['−',tMoinsR],[4,8,tQuatreR,BC],['=',tTroisR],[3,8,tHuit3R,OK]],52,105);
      if(T>=tAR){ lettreNd04P(c,'A',-50,440,{barre:(T-tReste2R-.3)/.4,z:zoom(T,tAR,.4)});
        if(T>=tCousuR){ ecrire(c,"ce qu'elle a cousu",-8,442,44*Math.min(1.04,zoom(T,tCousuR,.4)),RG,'left'); barreNd04P(c,-12,444,390,444,(T-tReste2R-.3)/.5); } }
      if(T>=tBR){ lettreNd04P(c,'B',-50,560,{barre:(T-tEnleverR-.3)/.4,z:zoom(T,tBR,.4)});
        if(T>=tAjouteR){ ecrire(c,'elle a ajouté',-8,562,44*Math.min(1.04,zoom(T,tAjouteR,.4)),RG,'left'); barreNd04P(c,-12,564,300,564,(T-tEnleverR-.3)/.5); } }
      tab.maj(); return; }

    if(T>=pi){ /* 03 : le piège 5/16, barré ; le dénominateur ne change pas */
      ardoise(c);
      ligneNd04P(c,T,528,170,[[3,8,tAttention3,CL],['+',tAttention3],[2,8,tAttention3,BC],['=',tAttention3],[5,16,tAttention3,RG,RG,RG]],66,150);
      barreNd04P(c,170,250,900,90,(T-tSeiziemes3-.2)/.6);
      if(T>=tDenom3) ecrire(c,'le dénominateur ne change pas :',528,410,58*Math.min(1.04,zoom(T,tDenom3,.4)),J);
      if(T>=tToujours3) ecrire(c,'toujours des huitièmes',528,520,64*Math.min(1.04,zoom(T,tToujours3,.4)),OK);
      tab.maj(); return; }

    if(T>=aj){ /* 02 : 3/8 pour un chapeau, 2/8 pour un autre ; bout à bout : 3/8 + 2/8 = 5/8 */
      ardoise(c);
      if(T>=tChapeau2-.2){ chapeauNd04P(c,150,190,220,T>=tTrois2?ROUGEr:null); }
      if(T>=tTrois2){ fractionE(c,3,T>=tHuitiemes2?8:null,320,130,50,{coulNum:CL,coulDen:J,z:zoom(T,tTrois2,.4)}); deM(c,T,tHuitiemes2,358,136,44); }
      if(T>=tAutre2-.2){ chapeauNd04P(c,640,190,220,T>=tDeux2?BLEUr:null); }
      if(T>=tDeux2){ fractionE(c,2,T>=tHuitiemes2b?8:null,810,130,50,{coulNum:BC,coulDen:J,z:zoom(T,tDeux2,.4)}); deM(c,T,tHuitiemes2b,848,136,44); }
      bandePartsE(c,528,320,900,90,8,i=>i<3&&T>=tTrois2?1:0,{coul:ROUGEr,lueur:T>=tCinq2&&T<tAjoute2+1?1:0});
      bandePartsE(c,528,320,900,90,8,i=>i>=3&&i<5&&T>=tDeux2?1:0,{coul:BLEUr,fond:'rgba(0,0,0,0)'});
      ligneNd04P(c,T,528,510,[[3,8,tTrois2b,CL],['+',tPlus2],[2,8,tDeux2b,BC],['=',tCinq2],[5,8,tCinq2,OK]],66,150);
      if(T>=tTrois2c){ const z=Math.min(1.04,zoom(T,tTrois2c,.4)); ecrire(c,'comme',300,660,46*z,B); ecrire(c,'3 pommes',460,660,46*z,CL); }
      if(T>=tPlus2b) ecrire(c,'+',580,660,52*Math.min(1.04,zoom(T,tPlus2b,.4)),B);
      if(T>=tDeux2c) ecrire(c,'2 pommes',700,660,46*Math.min(1.04,zoom(T,tDeux2c,.4)),BC);
      tab.maj(); return; }

    if(T>=hu){ /* 01 : le mètre de ruban en 8 parts égales ; une part = 1/8 de m ; 1 m = 8/8 de m */
      ardoise(c);
      bandePartsE(c,528,330,900,110,8,i=>i===0&&T>=tHuitiemes1?1:0,{coul:ROSEr,lueur:T>=tMetre1?1:0});
      if(T>=tHuitiemes1){ fractionE(c,1,8,134,165,56,{coulNum:'#faa2c1',coulDen:J,z:zoom(T,tHuitiemes1,.4)}); deM(c,T,tHuitiemes1,176,171,48); }
      if(T>=tUn1) ecrire(c,`1${NBSP}m`,330,570,84*Math.min(1.04,zoom(T,tUn1,.4)),B);
      if(T>=tHuit1){ ecrire(c,'=',455,574,90,B); fractionE(c,8,T>=tHuitiemes1b?8:null,570,570,72,{coulNum:'#faa2c1',coulDen:J,z:zoom(T,tHuit1,.4)}); }
      deM(c,T,tHuitiemes1b,625,576,70);
      tab.maj(); return; }

    /* l'accroche : l'atelier, Sana et ses chapeaux, les rouleaux de rubans */
    c.fillStyle='#fff0f6'; c.fillRect(-120,-20,1300,760); c.fillStyle='#e9c49a'; c.fillRect(-120,560,1300,200);
    c.fillStyle='#8a5a2b'; c.fillRect(-80,250,420,14); c.fillRect(-80,420,420,14);
    chapeauNd04P(c,20,250,150,'#e03131'); chapeauNd04P(c,200,250,150,'#1c7ed6'); chapeauNd04P(c,20,420,150,'#2f9e44'); chapeauNd04P(c,200,420,150,null);
    c.fillStyle='#a0703c'; c.fillRect(560,480,560,26); c.fillRect(580,506,20,80); c.fillRect(1080,506,20,80);
    chapeauNd04P(c,700,480,230,T>=tRubans0?'#e64980':null);
    rouleauNd04P(c,900,440,40,'#e64980'); rouleauNd04P(c,1000,440,40,'#fab005'); rouleauNd04P(c,1090,440,40,'#7048e8');
    sanaNd04P(c,480,660,1,T);
    if(T>=tSana0) etiquetteME(c,'Sana',480,70,60,{z:zoom(T,tSana0,.45),coul:BLEU});
    if(T>=tModiste0) etiquetteME(c,'modiste',760,110,54,{z:zoom(T,tModiste0,.45),coul:VERT});
    if(T>=tChapeaux0) etiquetteME(c,'des chapeaux',130,120,46,{z:zoom(T,tChapeaux0,.45),coul:ORANGE});
    if(T>=tRubans0) etiquetteME(c,'des rubans',1000,330,46,{z:zoom(T,tRubans0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien lui'),qa(`en reste-t-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb(`Combien en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const dm=`${NBSP}de${NBSP}m`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracNd04P(4,8)+dm,tqa('A',2),tqa('huitièmes',3)],[fracNd04P(11,8)+dm,tqa('B'),tqa('huitièmes',4)],[fracNd04P(3,8)+dm,tqa('C'),tqa('huitièmes',5)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('trois huitièmes',[tTroisR,tHuit3R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracNd04P(8,16)+dm,tqb('A'),tqb('mètre',3)],[`1${NBSP}m`,tqb('B'),tqb('mètre',4)],[fracNd04P(2,8)+dm,tqb('C'),tqb('mètre',5)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE(`le mètre entier${NBSP}!`,[mr2('le'),tMetreR,tEntierR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tHuitiemes2e+.8,'Ajouter<br>des fractions');
  return { clips,FIN,titre:'Les rubans de la modiste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,hu,aj,pi,q1,r1,q2,r2,ap,f],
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
