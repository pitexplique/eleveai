/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 01 : « Le compteur de la conductrice de train »
   (micro entier_droite), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-droite-graduee-paysage.json.
   Nadia conduit une locomotive ; son carnet : une droite graduée 400 000, 500 000, 600 000, 700 000, 4 petits espaces entre deux nombres écrits.
   Le pas : 100 000 ÷ 4 = 25 000 (425 000, 450 000, 475 000) ; la locomotive : 500 000 + 3 × 25 000 = 575 000.
   Q1 : la vidange, 2 petites graduations après 600 000 : A 600 002, B 650 000, C 620 000 → B. Q2 : R 450 000, S 650 000, le milieu M :
   A 1 100 000, B 200 000, C 550 000 → C. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF01P).
   ============================================================ */

/* NADIA, la conductrice de train : uniforme bleu marine à liseré jaune, casquette à visière ; ≈ 440 px à s = 1 */
function nadiaEF01P(c,x,yBas,s=1,{T=0,salue=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642', MAR='#1d2b53';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#111'; c.beginPath(); c.roundRect(-50,-24,48,24,8); c.roundRect(2,-24,48,24,8); c.fill();
  c.fillStyle=MAR; c.beginPath(); c.roundRect(-60,-385,120,205,28); c.fill(); c.fillStyle='#fcc419'; c.fillRect(-60,-200,120,10); c.fillRect(-4,-380,8,180);
  c.fillStyle='#fcc419'; for(const yy of [-340,-300,-260]){ c.beginPath(); c.arc(-16,yy,5,0,7); c.fill(); }
  const b=salue*(.6+.25*Math.sin(T*8));
  c.strokeStyle=MAR; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-362); c.lineTo(-74,-250); c.stroke();
  c.beginPath(); c.moveTo(56,-362); c.lineTo(56+40*b+20,-250-140*b); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-74,-246,14,0,7); c.arc(76+40*b,-246-140*b,14,0,7); c.fill();
  c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#111'; c.beginPath(); c.arc(-30,-430,16,0,7); c.fill();
  c.fillStyle=MAR; c.beginPath(); c.roundRect(-46,-500,92,40,12); c.fill(); c.fillStyle='#111'; c.beginPath(); c.ellipse(16,-462,46,9,0,0,7); c.fill();
  c.fillStyle='#fcc419'; c.fillRect(-46,-478,92,7);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-446,5,0,7); c.arc(16,-446,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(2,-428,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La LOCOMOTIVE vue de côté, cabine à gauche : (x, yRail) = le bas de la cabine ; L = longueur ; renvoie le centre de la vitre */
function locoEF01P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1d1d'; c.lineWidth=5; c.beginPath(); c.roundRect(0,-250,640,210,22); c.fill(); c.stroke();
  c.fillStyle='#e9ecef'; c.fillRect(0,-110,640,22); c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(8,-226,150,92,12); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
  c.fillStyle='#495057'; for(const xx of [220,320,420,520]){ c.fillRect(xx,-210,60,70); }
  c.fillStyle='#343a40'; for(const xx of [80,200,460,580]){ c.beginPath(); c.arc(xx,-30,34,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; for(const xx of [80,200,460,580]){ c.beginPath(); c.arc(xx,-30,12,0,7); c.fill(); }
  c.restore(); return [x+83*s,y-180*s]; }
/* Petite locomotive (icône), (x, y) = le centre */
function locoMiniEF01P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1d1d'; c.lineWidth=3; c.beginPath(); c.roundRect(-70,-34,140,52,10); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; c.fillRect(-60,-26,36,24); c.fillStyle='#343a40'; for(const xx of [-44,-14,16,46]){ c.beginPath(); c.arc(xx,22,11,0,7); c.fill(); }
  c.restore(); }
/* Une ligne écrite qui garde sa place : réduite si elle dépasse maxW (gauche) */
function ligneEF01P(c,T,t,txt,x,y,taille,coul,maxW=1060){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  const k=Math.min(zoom(T,t,.2),maxW/w); ecrire(c,txt,x,y,taille*k,coul,'left'); c.restore(); }
/* Une formule dans un carton, qui se construit morceau par morceau sans bouger ; réduite pour tenir dans maxW */
function formuleEF01P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]) c.fillText(p[1],xx,y+taille*.04); xx+=ws[i]; }); c.restore(); }
/* Une étiquette réduite pour tenir dans maxW */
function etiquetteEF01P(c,txt,x,y,taille,o={},maxW=560){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.8; c.restore();
  return etiquetteME(c,txt,x,y,taille*Math.min(1,maxW/w),o); }
/* Une étiquette à plusieurs lignes centrées */
function etiquetteLignesEF01P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* Un point nommé sur la droite (lettre dans un rond) */
function pointEF01P(c,x,y,lettre,coul='#e03131',u=1){ if(u<=0) return; c.save(); c.fillStyle=coul; c.beginPath(); c.arc(x,y,16*Math.min(1.2,u),0,7); c.fill();
  c.restore(); ecrire(c,lettre,x,y-48,44*Math.min(1.2,u),coul==='#e03131'?CRAIE.faux:coul); }

FILMS['droite-graduee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.16,'01-nombres':14.49,'02-pas':15.34,'03-lire':13.61,'04-question':17.95,'04b-reponse':16.59,
    '05-question':23.57,'05b-reponse':16.88,'06-appris':17.18,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-nombres':1.2,'02-pas':1.2,'03-lire':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,no,pa,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);
  const N=s=>s.replace(/ /g,NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tNadia0=m0('Nadia'), tCond0=m0('conductrice'), tLoco0=m0('locomotive'), tCompteur0=m0('compteur');
  const m1=(w,k=1)=>mot('01-nombres',w,k), tCarnet1=m1('carnet'), tDroite1=m1('droite'), t400=m1('quatre'), t500=m1('cinq'), t600=m1('six'), t700=m1('sept'), tEntre1=m1('Entre'), tQuatre1=m1('quatre',2);
  const m2=(w,k=1)=>mot('02-pas',w,k), tEcart2=m2("L'écart"), tCent2=m2('cent'), tCent2b=m2('Cent'), tDiv2=m2('divisé'), tQuatre2=m2('quatre'), tVc2=m2('vingt-cinq'),
    tVaut2=m2('vaut'), t425=m2('Quatre'), t450=m2('quatre',2), t475=m2('quatre',3);
  const m3=(w,k=1)=>mot('03-lire',w,k), tIci3=m3('ici'), tPars3=m3('pars'), tCinq3=m3('cinq'), tTrois3=m3('trois'), tCinq3b=m3('cinq',2), tPlus3=m3('plus'), tTrois3b=m3('trois',2),
    tFois3=m3('fois'), tVc3=m3('vingt-cinq'), t575=m3('cinq',3), tKm3=m3('kilomètres');
  const mq1=(w,k=1)=>mot('04-question',w,k), tVid=mq1('vidange'), tIciQ=mq1('ici'), tQuelQ=mq1('Quel');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tSix1=mr1('six'), tDeux1=mr1('deux'), tGrad1=mr1('graduations'), tVc1=mr1('vingt-cinq'), t650=mr1('six',2),
    tA1=mr1('A'), tC1=mr1('C'), tUne1=mr1('une'), tGrad1b=mr1('graduation',2), tVaut1=mr1('vaut'), tVc1b=mr1('vingt-cinq',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), t450Q=mq2('quatre'), t650Q=mq2('six'), tCtrl=mq2('contrôle'), tMilQ=mq2('milieu'), tQuelQ2=mq2('quel');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tEcart=mr2("L'écart"), tDeux2=mr2('deux'), tMoitie=mr2('moitié'), tCent2r=mr2('cent',2), tQ2=mr2('Quatre'), tPlus2=mr2('plus'),
    tCent2c=mr2('cent',4), t550=mr2('cinq'), tA2=mr2('A'), tB2=mr2('B');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPasA=mA('pas'), tCentA=mA('cent'), tDivA=mA('divisé'), tQuatreA=mA('quatre'), tVcA=mA('vingt-cinq'), tParsA=mA('pars'), tMilA=mA('milieu'), tAjA=mA("j'ajoute");
  const finTitre=tNadia0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const sous=(c,T,t,txt,x,y,coul=CRAIE.jaune,tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneEF01P(c,T,tPasA,'1. le pas :',40,160,54,CRAIE.jaune);
      formuleEF01P(c,T,[[tCentA,N('100 000')],[tDivA,' ÷ '],[tQuatreA,'4'],[tVcA,' = '],[tVcA,N('25 000')]],700,160,58,{coul:BLEU});
      ligneEF01P(c,T,tParsA,'2. je pars du nombre écrit juste avant',40,320,52,CRAIE.ok);
      ligneEF01P(c,T,tMilA,'3. le milieu : la moitié de l\'écart,',40,470,52,CRAIE.blanc);
      ligneEF01P(c,T,tAjA,'ajoutée au plus petit',110,570,52,CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : R 450 000, S 650 000, le milieu M ; réponse : l'écart, sa moitié, 550 000 */
      ardoise(c); const rep=T>=r2, YD=430;
      const xs=droiteNA(c,T,-40,460,YD,12,{ecrits:{},taille:44,lueurs:rep&&T>=t550?{6:1}:{},pasLueur:rep?(i=>i>=2&&i<10&&T>=tEcart&&T<tMoitie?.6:(i>=2&&i<6&&T>=tMoitie&&T<tQ2+.4?.8:0)):null});
      if(T>=t450Q){ pointEF01P(c,xs(2),YD,'R','#e03131',zoom(T,t450Q,.4)); etiquetteME(c,N('450 000'),xs(2)+50,YD+80,42,{z:zoom(T,t450Q,.45),coul:BLEU}); }
      if(T>=t650Q){ pointEF01P(c,xs(10),YD,'S','#e03131',zoom(T,t650Q,.4)); etiquetteME(c,N('650 000'),xs(10)-50,YD+80,42,{z:zoom(T,t650Q,.45),coul:BLEU}); }
      if(T>=tMilQ) pointEF01P(c,xs(6),YD,'M',CRAIE.jaune,zoom(T,tMilQ,.4));
      if(!rep){ if(T>=tCtrl) etiquetteLignesEF01P(c,['contrôle des freins',`au milieu`],210,160,46,{z:zoom(T,tCtrl,.45),coul:ROSE,lueur:T>=tQuelQ2?1:0});
        if(T>=q2+.3) locoMiniEF01P(c,210,630,1.1);
        if(T>=tQuelQ2) ecrire(c,'?',xs(6),YD-135,70*zoom(T,tQuelQ2,.4),CRAIE.jaune); }
      else {
        formuleEF01P(c,T,[[tDeux2-.9,N('650 000')],[tDeux2-.9,' − '],[tDeux2-.9,N('450 000')],[tDeux2,' = '],[tDeux2,N('200 000')]],210,70,46,{coul:'#212529',maxW:580});
        formuleEF01P(c,T,[[tMoitie,N('200 000')],[tMoitie,' ÷ '],[tMoitie,'2'],[tCent2r,' = '],[tCent2r,N('100 000')]],210,152,46,{coul:'#212529',maxW:580});
        formuleEF01P(c,T,[[tQ2,N('450 000')],[tPlus2,' + '],[tCent2c,N('100 000')],[t550,' = '],[t550,N('550 000')]],210,234,46,{coul:VERT,maxW:580,lueur:T>=t550?1:0});
        if(T>=t550) etiquetteME(c,N('550 000'),xs(6),YD-125,44,{z:zoom(T,t550,.45),coul:VERT,lueur:1});
        if(T>=tA2) etiquetteEF01P(c,'✗ A : les deux nombres ajoutés',210,592,38,{z:zoom(T,tA2,.45),coul:ROUGE},580);
        if(T>=tB2) etiquetteEF01P(c,'✗ B : l\'écart, pas le milieu',210,664,38,{z:zoom(T,tB2,.45),coul:ROUGE},580); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : V, 2 petites graduations après 600 000 ; réponse : 600 000 + 2 × 25 000 = 650 000 */
      ardoise(c); const rep=T>=r1, YD=380;
      const kR=rep?[tDeux1,tGrad1].filter(t=>T>=t).length:0;
      const xs=droiteNA(c,T,60,410,YD,4,{ecrits:{0:N('600 000'),4:N('700 000')},taille:50,lueurs:rep&&T>=t650?{2:1}:{},pasLueur:rep?(i=>i<kR?.85:0):null});
      if(T>=tVid){ pointEF01P(c,xs(2),YD,'V','#e03131',zoom(T,tVid,.4)); }
      if(!rep){ if(T>=tVid) etiquetteME(c,'vidange',xs(2),YD-150,50,{z:zoom(T,tVid,.45),coul:ORANGE});
        if(T>=q1+.3) locoMiniEF01P(c,215,100,1.1);
        if(T>=tQuelQ) ecrire(c,'?',xs(2)+60,YD-60,64*zoom(T,tQuelQ,.4),CRAIE.jaune); }
      else {
        formuleEF01P(c,T,[[tSix1,N('600 000')],[tDeux1,' + '],[tDeux1,'2'],[tVc1,' × '],[tVc1,N('25 000')],[t650,' = '],[t650,N('650 000')]],215,110,50,{maxW:580,lueur:T>=t650?1:0});
        if(T>=t650) etiquetteME(c,N('650 000'),xs(2),YD-150,48,{z:zoom(T,t650,.45),coul:VERT,lueur:1});
        if(T>=tA1) etiquetteEF01P(c,'✗ A : 1 graduation ≠ 1',215,560,40,{z:zoom(T,tA1,.45),coul:ROUGE},580);
        if(T>=tC1) etiquetteEF01P(c,'✗ C : 1 graduation ≠ '+N('10 000'),215,640,40,{z:zoom(T,tC1,.45),coul:ROUGE},580); }
      tab.maj(); return; }

    if(T>=li){ /* 03 : la locomotive, 3 petites graduations après 500 000 */
      ardoise(c); const YD=420;
      const kL=[tTrois3b,tFois3,tVc3].filter(t=>T>=t).length;
      const xs=droiteNA(c,T,40,1000,YD,12,{ecrits:{0:N('400 000'),4:N('500 000'),8:N('600 000'),12:N('700 000')},taille:56,lueurs:T>=t575?{7:1}:(T>=tCinq3&&T<tTrois3?{4:1}:{}),
        pasLueur:i=>i>=4&&i<7&&T>=tTrois3?(i-4<Math.max(1,kL)||T>=tTrois3+.8?.8:0):0});
      if(T>=tIci3) locoMiniEF01P(c,xs(7),YD-70,zoom(T,tIci3,.4));
      formuleEF01P(c,T,[[tCinq3b,N('500 000')],[tPlus3,' + '],[tTrois3b,'3'],[tFois3,' × '],[tVc3,N('25 000')],[t575,' = '],[t575,N('575 000')]],540,130,62,{lueur:T>=t575?1:0});
      if(T>=tKm3) etiquetteME(c,N('575 000 km'),xs(7),620,58,{z:zoom(T,tKm3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=no){ /* 01-02 : la droite du carnet ; le pas, zoomé entre 400 000 et 500 000 */
      ardoise(c); const YD=400, enP=T>=pa, u=enP?entreE(T,pa,pa+.9):0, e=u*u*(3-2*u);
      const x1=1000+(2820-1000)*e, x0b=40+(60-40)*e;
      const ec={}; if(T>=t400) ec[0]=N('400 000'); if(T>=t500) ec[4]=N('500 000'); if(T>=t600) ec[8]=N('600 000'); if(T>=t700) ec[12]=N('700 000');
      const kP=enP?[t425,t450,t475].filter(t=>T>=t).length:0;
      const xs=droiteNA(c,T,x0b,x1,YD,12,{ecrits:ec,taille:62,lueurs:enP&&kP?{[kP]:1}:{},
        pasLueur:enP?(i=>i<4&&T>=tEcart2&&T<t425?.55:(i<kP?.85:0)):(i=>i<4&&T>=tEntre1&&T>=tQuatre1+i*.15?.7:0)});
      if(!enP){ if(T>=tCarnet1) etiquetteME(c,'son carnet',540,90,56,{z:zoom(T,tCarnet1,.45),coul:BLEU});
        if(T>=tQuatre1) etiquetteME(c,'4 petits espaces',xs(2),250,54,{z:zoom(T,tQuatre1,.45),coul:ORANGE}); }
      else { formuleEF01P(c,T,[[tCent2,N('100 000')],[tDiv2,' ÷ '],[tQuatre2,'4'],[tVc2,' = '],[tVc2,N('25 000')]],540,110,66,{coul:BLEU,lueur:T>=tVaut2&&T<t425?1:0});
        [[t425,'425 000',1],[t450,'450 000',2],[t475,'475 000',3]].forEach(([t,s,i])=>{ if(T>=t) etiquetteME(c,N(s),xs(i),i===2?YD-168:YD-92,50,{z:zoom(T,t,.45),coul:'#212529'}); }); }
      tab.maj(); return; }

    /* l'accroche : la gare, Nadia devant sa locomotive ; le compteur des kilomètres */
    c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#868e96'; c.fillRect(-120,600,1300,120); c.fillStyle='#495057'; c.fillRect(-120,596,1300,8);
    c.fillStyle='#adb5bd'; c.fillRect(-120,10,1300,26); for(const xx of [-80,380,1150]){ c.fillRect(xx,36,18,560); }
    const [vx,vy]=locoEF01P(c,480,600,1);
    nadiaEF01P(c,250,690,1,{T,salue:T<tNadia0+1.5?1:0});
    if(T>=tNadia0) etiquetteME(c,'Nadia',250,120,56,{z:zoom(T,tNadia0,.45),coul:BLEU});
    if(T>=tCond0) etiquetteME(c,'conductrice de train',800,110,50,{z:zoom(T,tCond0,.45),coul:VERT});
    if(T>=tCompteur0){ const z=zoom(T,tCompteur0,.4); c.save(); c.strokeStyle='#fcc419'; c.lineWidth=5; c.beginPath(); c.arc(vx,vy,40,0,7); c.stroke();
      c.beginPath(); c.moveTo(vx+30,vy-30); c.lineTo(770,300); c.stroke();
      c.fillStyle='#212529'; c.strokeStyle='#fcc419'; c.beginPath(); c.roundRect(760,200,340,110,14); c.fill(); c.stroke();
      for(let i=0;i<6;i++){ c.fillStyle='#f8f9fa'; c.fillRect(778+i*44,220,36,70); c.fillStyle='#adb5bd'; const d=(T*3+i*.7)%1; c.fillRect(784+i*44,232+40*d,24,8); }
      ecrire(c,'km',1060,255,36*Math.min(1,z),CRAIE.jaune); c.restore();
      etiquetteME(c,'le compteur',590,255,44,{z,coul:ORANGE}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quel'); const phrase1=[qa('Quel nombre ce point'),qa(`repère-t-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Le'); const phrase2=[qb('Le contrôle des freins'),qb('se fait juste au milieu.'),qb(`À quel nombre${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[N('600 002'),tqa('A'),tqa('deux')],[N('650 000'),tqa('B'),tqa('mille',2)],[N('620 000'),tqa('C'),tqa('mille',3)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[phraseE(`${N('650 000')}${NBSP}km${NBSP}!`,[t650]),phraseE(`1 graduation = ${N('25 000')}`,[tUne1,tGrad1b,tVaut1,tVc1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[N('1 100 000'),tqb('A',4),tqb('mille',3)],[N('200 000'),tqb('B'),tqb('mille',4)],[N('550 000'),tqb('C'),tqb('mille',5)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[phraseE(`écart${NBSP}: ${N('200 000')}`,[tEcart,tDeux2]),phraseE(`moitié${NBSP}: ${N('100 000')}`,[tMoitie,tCent2r]),phraseE(`${N('550 000')}${NBSP}km${NBSP}!`,[t550])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-pas')-.3,'Placer un<br>nombre sur<br>une droite');
  return { clips,FIN,titre:'Le compteur de la conductrice de train',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,no,pa,li,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tKm3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
