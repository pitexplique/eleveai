/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 01 : « Les piquets du conducteur d'engins »
   (micro entier_droite), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-droite-graduee-paysage.json.
   Karim, conducteur d'engins, construit une route avec son rouleau compresseur ; sur son plan, une demi-droite graduée : 0, 1 000, 2 000, 3 000,
   5 petits espaces entre deux ; 1 000 ÷ 5 = 200 ; le rouleau à 2 000 + 3 × 200 = 2 600.
   Q1 : le camion-citerne 2 graduations après 1 000 : A 1 002, B 1 400, C 1 200 → B (A : 1 graduation ≠ 1 ; C : 1 graduation ≠ 100).
   Q2 : un piquet à 2 800 m : points A (1 800), B (3 600), C (2 800) → C (2 000 + 800, 800 = 4 × 200 ; B : 8 graduations de 100 ; A : parti de 1 000).
   Seuls les nombres du script sont écrits. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd01P).
   ============================================================ */

/* KARIM, debout : jean, gilet jaune fluo à bandes grises, casque jaune ; ≈ 440 px de haut à s = 1 ; piquet = il tient un piquet à sa droite */
function karimNd01P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#1c4f8a'; c.beginPath(); c.roundRect(-42,-210,38,210,10); c.roundRect(4,-210,38,210,10); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-54,-24,52,26,8); c.roundRect(2,-24,56,26,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-58,-400,116,210,28); c.fill();
  c.fillStyle='#d8f5a2'; c.beginPath(); c.roundRect(-56,-396,112,200,24); c.fill(); c.fillStyle='#c0eb75'; c.fillRect(-56,-300,112,10);
  c.fillStyle='#adb5bd'; c.fillRect(-56,-262,112,14); c.fillRect(-56,-330,112,14);
  c.strokeStyle='#495057'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-52,-380); c.lineTo(-86,-260); c.moveTo(52,-380); c.lineTo(96,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-256,14,0,7); c.arc(98,-298,14,0,7); c.fill();
  c.fillRect(-13,-432,26,34); c.beginPath(); c.arc(0,-464,40,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-466,5,0,7); c.arc(14,-466,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-452,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-476,42,Math.PI,0); c.fill(); c.fillRect(-52,-480,104,10); c.strokeStyle='#e67700'; c.lineWidth=3; c.stroke();
  c.restore(); }
/* Un PIQUET de chantier (bois, tête rouge et blanche) planté en (x, yPointe), hauteur h ; panneau = texte sur une petite plaque (ou null) */
function piquetNd01P(c,x,yPointe,h=120,{panneau=null,taille=40,u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u);
  c.fillStyle='#c08a4a'; c.beginPath(); c.moveTo(x-8,yPointe-h); c.lineTo(x+8,yPointe-h); c.lineTo(x+8,yPointe-14); c.lineTo(x,yPointe); c.lineTo(x-8,yPointe-14); c.closePath(); c.fill();
  c.strokeStyle='#7a4a1d'; c.lineWidth=3; c.stroke(); c.fillStyle='#e03131'; c.fillRect(x-8,yPointe-h,16,16); c.fillStyle='#fff'; c.fillRect(x-8,yPointe-h+16,16,12);
  if(panneau){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(panneau).width+taille*.7, hh=taille*1.4;
    c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yPointe-h-hh-6,w,hh,10); c.fill(); c.stroke();
    ecrire(c,panneau,x,yPointe-h-hh/2-4,taille,'#212529'); }
  c.restore(); }
/* Le ROULEAU COMPRESSEUR (jaune, gros cylindre à l'avant) avec Karim dans la cabine : (x, yBas), s ; tourne = rotation du cylindre */
function rouleauNd01P(c,x,yBas,s=1,tourne=0,{karim=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  /* la roue arrière */
  c.fillStyle='#212529'; c.beginPath(); c.arc(-120,-56,56,0,7); c.fill(); c.fillStyle='#868e96'; c.beginPath(); c.arc(-120,-56,22,0,7); c.fill();
  /* le corps */
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(-190,-170,250,96,16); c.fill(); c.stroke();
  /* la cabine */
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-170,-300,130,140,14); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(-156,-286,102,74,10); c.fill();
  if(karim){ c.fillStyle='#8d5524'; c.beginPath(); c.arc(-104,-240,24,0,7); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(-104,-250,26,Math.PI,0); c.fill(); c.fillRect(-134,-252,60,7);
    c.fillStyle='#212529'; c.beginPath(); c.arc(-112,-240,3.5,0,7); c.arc(-96,-240,3.5,0,7); c.fill(); c.fillStyle='#d8f5a2'; c.fillRect(-128,-216,48,4); }
  /* le gros cylindre avant et son cadre */
  c.fillStyle='#fab005'; c.fillRect(30,-190,34,60);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(90,-78,78,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=4; for(let k=0;k<4;k++){ const a=tourne+k*Math.PI/2; c.beginPath(); c.moveTo(90+Math.cos(a)*20,-78+Math.sin(a)*20); c.lineTo(90+Math.cos(a)*70,-78+Math.sin(a)*70); c.stroke(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(90,-78,16,0,7); c.fill();
  c.restore(); }
/* Le CAMION-CITERNE (cabine bleue, citerne grise) : (x, yBas) = le milieu du bas, s */
function citerneNd01P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-110,-104,150,66,32); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(-110,-40,190,10);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(46,-104,62,72,10); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.fillRect(70,-96,30,26);
  c.fillStyle='#212529'; for(const rx of [-80,-30,80]){ c.beginPath(); c.arc(rx,-22,20,0,7); c.fill(); }
  c.fillStyle='#868e96'; for(const rx of [-80,-30,80]){ c.beginPath(); c.arc(rx,-22,7,0,7); c.fill(); }
  c.restore(); }
/* Le chantier : ciel, terre, route neuve à moitié goudronnée, piquets le long du bord */
function chantierNd01P(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-120,-20,1300,760); c.fillStyle='#ffe8cc'; c.fillRect(-120,420,1300,320);
  c.fillStyle='#c4a484'; c.beginPath(); c.moveTo(-120,520); c.lineTo(1180,520); c.lineTo(1180,700); c.lineTo(-120,700); c.closePath(); c.fill();
  c.fillStyle='#495057'; c.fillRect(-120,520,560,180); c.fillStyle='#f8f9fa'; for(let x=-100;x<420;x+=110) c.fillRect(x,604,60,9);
  for(const px of [40,300,560,820,1080]) piquetNd01P(c,px,520,90); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd01P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange (barrée si barre > 0) */
function lettreNd01P(c,L,x,y,{r=30,lueur=0,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,R+14,0,7); c.fill(); }
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd01P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un calcul en morceaux, centré en cx : morceaux = [[texte, instant, couleur]] ; espacé de chaque côté ; réduit si plus large que maxW */
function calculNd01P(c,T,cx,y,morceaux,taille,maxW=1100){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=morceaux.map(m=>c.measureText(m[0]).width), esp=taille*.3, W=ws.reduce((a,b)=>a+b,0)+esp*(morceaux.length-1); c.restore();
  const k=Math.min(1,maxW/W); taille*=k; ws=ws.map(w=>w*k); esp*=k; W*=k; let x=cx-W/2;
  morceaux.forEach((m,i)=>{ if(T>=m[1]) ecrire(c,m[0],x+ws[i]/2,y,taille*Math.min(1.06,zoom(T,m[1],.4)),m[2]||CRAIE.blanc); x+=ws[i]+esp; }); return W; }

FILMS['droite-graduee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.79,'01-nombres':11.86,'02-pas':9.48,'03-lire':10.46,'04-question':15.8,'04b-reponse':13.44,
    '05-question':11.59,'05b-reponse':16.95,'06-appris':12.31,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-nombres':1.2,'02-pas':1.2,'03-lire':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,no,pa,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .q{font-size:48px!important;line-height:1.08;}'; document.head.append(css);
  const N=s=>s.replace(/ /g,NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tKarim0=m0('Karim'), tConduc0=m0('conducteur'), tRouleau0=m0('rouleau'), tPiquets0=m0('piquets'), tMetres0=m0('mètres');
  const m1=(w,k=1)=>mot('01-nombres',w,k), tDemi1=m1('demi-droite'), tZero1=m1('zéro'), tMille1=m1('mille'), tMille2=m1('mille',2), tMille3=m1('mille',3), tCinq1=m1('cinq'), tEsp1=m1('espaces');
  const m2=(w,k=1)=>mot('02-pas',w,k), tMille2p=m2('Mille'), tDiv2=m2('divisé'), tCinq2=m2('cinq'), tDeux2=m2('deux'), tVaut2=m2('vaut'),
    tL2=[m2('deux',3),m2('quatre'),m2('six'),m2('huit')];
  const m3=(w,k=1)=>mot('03-lire',w,k), tRouleau3=m3('rouleau'), tPars3=m3('pars'), tTrois3=m3('trois'), tGrad3=m3('graduations'), tDeux3b=m3('deux',2), tPlus3=m3('plus'), tTrois3b=m3('trois',2),
    tFois3=m3('fois'), tDeux3c=m3('deux',3), tDeux3d=m3('deux',4);
  const mq1=(w,k=1)=>mot('04-question',w,k), tCamionQ=mq1('camion-citerne'), tIciQ=mq1('ici'), tRepereQ=mq1('repère-t-il');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tPars1=mr1('pars'), tMilleR=mr1('mille'), tDeuxR=mr1('deux'), tDeux2R=mr1('deux',2), tMille2R=mr1('mille',2),
    tAR=mr1('A'), tUnR=mr1('un'), tCR=mr1('C'), tCentR=mr1('cent'), tVautR=mr1('vaut');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPiquetQ=mq2('piquet'), tMetresQ=mq2('mètres'), tPointQ=mq2('point'), tAQ=mq2('A',3), tBQ=mq2('B'), tCQ=mq2('C');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tDeux2a=mr2('Deux'), tDeux2b=mr2('deux',2), tPlus2=mr2('plus'), tHuit2b=mr2('huit',2), tHuit2c=mr2('huit',3),
    tQuatre2=mr2('quatre'), tFois2=mr2('fois'), tDeux2c=mr2('deux',3), tQuatre2b=mr2('quatre',2), tGrad2=mr2('graduations'), tB2=mr2('B'), tHuit2d=mr2('huit',4),
    tComme2=mr2('comme'), tCent2=mr2('cent'), tEt2=mr2('Et',2), tA2=mr2('A'), tParti2=mr2('parti'), tMille2c=mr2('mille',3);
  const mA=(w,k=1)=>mot('06-appris',w,k), tPasA=mA('pas'), tMilleA=mA('mille'), tDivA=mA('divisé'), tCinqA=mA('cinq'), tDeuxA=mA('deux'), tPuisA=mA('Puis'), tAvantA=mA('avant'),
    tAvanceA=mA("j'avance"), tGradA=mA('graduation',2);
  const finTitre=tKarim0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  /* la flèche de la demi-droite, au bout à droite */
  const fleche=(c,x,y)=>{ c.fillStyle=B; c.beginPath(); c.moveTo(x+40,y); c.lineTo(x+14,y-14); c.lineTo(x+14,y+14); c.closePath(); c.fill(); };
  /* un repère rouge pointé sur une graduation */
  const repere=(c,x,y)=>{ c.fillStyle='#ff6b6b'; c.beginPath(); c.moveTo(x,y-8); c.lineTo(x-14,y-36); c.lineTo(x+14,y-36); c.closePath(); c.fill(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      const L=(t,txt,x,y,coul=B,tt=50)=>{ if(T>=t) ecrire(c,txt,x,y,tt*Math.min(1.04,zoom(T,t,.4)),coul,'left'); };
      L(tPasA,'1. je trouve le pas :',-40,110,J);
      calculNd01P(c,T,470,215,[[N('1 000'),tMilleA,J],['÷',tDivA,B],['5',tCinqA,ORANGE],['=',tDeuxA,B],['200',tDeuxA,OK]],72);
      L(tAvantA,'2. je pars du nombre écrit',-40,345,J); L(tAvantA,'juste avant',40,425,J);
      L(tAvanceA,"3. j'avance de graduation",-40,545,OK); L(tGradA,'en graduation',40,625,OK);
      tab.maj(); return; }

    if(T>=q2){ /* Q2 (x < 512) : un piquet à 2 800 m ; points A (1 800), B (3 600), C (2 800) sur la droite de 1 000 à 4 000 */
      ardoise(c); const enR=T>=r2, YD=340, xs=droiteNA(c,T,10,490,YD,15,{ecrits:{0:N('1 000'),5:N('2 000'),10:N('3 000'),15:' '},taille:50,
        lueurs:enR&&T>=tGrad2?{9:1}:{},pasLueur:enR?(i=>i>=5&&i<9&&T>=tQuatre2+(i-5)*.3?.85:(i<5&&T>=tA2?.5:0)):null});
      c.strokeStyle=B; c.lineWidth=5; c.setLineDash([6,10]); c.beginPath(); c.moveTo(-70,YD); c.lineTo(-20,YD); c.stroke(); c.setLineDash([]); fleche(c,510,YD);
      /* Karim et son piquet « 2 800 m » */
      karimNd01P(c,-30,240,.42);
      if(T>=tPiquetQ&&!(enR&&T>=tGrad2)) piquetNd01P(c,218,178,90,{panneau:T>=tMetresQ?N('2 800 m'):null,taille:40,u:zoom(T,tPiquetQ,.4)});
      if(enR&&T>=tGrad2) piquetNd01P(c,xs(9),YD-2,100,{panneau:N('2 800 m'),taille:36,u:zoom(T,tGrad2,.4)});
      const P=[['A',4,tAQ],['B',13,tBQ],['C',9,tCQ]];
      P.forEach(([L,i,t])=>{ if(T<t) return; c.strokeStyle=B; c.lineWidth=3; c.beginPath(); c.moveTo(xs(i),YD-16); c.lineTo(xs(i),YD-52); c.stroke();
        const ok=enR&&L==='C', bar=enR?(L==='B'?(T-tComme2)/.4:L==='A'?(T-tParti2)/.4:0):0;
        lettreNd01P(c,L,xs(i),YD-84-(L==='C'&&enR&&T>=tGrad2?140:0),{r:30,lueur:(ok&&T>=tC2)||(!enR&&T>=tPointQ&&T<tPointQ+2.5)?1:0,barre:bar,z:zoom(T,t,.4)}); });
      if(enR){
        if(T<tB2){ calculNd01P(c,T,215,490,[[N('2 800'),tDeux2a,J],['=',tDeux2b,B],[N('2 000'),tDeux2b,B],['+',tPlus2,B],['800',tHuit2b,OK]],60,560);
          calculNd01P(c,T,215,590,[['800',tHuit2c,OK],['=',tQuatre2,B],['4',tQuatre2,ORANGE],['×',tFois2,B],['200',tDeux2c,J]],60,560); }
        else {
          ecrire(c,`B${NBSP}: 8 graduations,`,-60,470,44*Math.min(1.04,zoom(T,tB2,.4)),RG,'left');
          if(T>=tComme2){ ecrire(c,'comme si chacune',-20,532,40*Math.min(1.04,zoom(T,tComme2,.4)),RG,'left'); ecrire(c,'valait 100',-20,588,40*Math.min(1.04,zoom(T,tComme2,.4)),RG,'left'); }
          if(T>=tA2) ecrire(c,`A${NBSP}: parti de `+N('1 000'),-60,662,44*Math.min(1.04,zoom(T,tA2,.4)),RG,'left'); } }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 (x < 512) : le camion-citerne, 2 graduations après 1 000, sur la droite de 0 à 2 000 */
      ardoise(c); const enR=T>=r1, YD=290, xs=droiteNA(c,T,-50,480,YD,10,{ecrits:{0:'0',5:N('1 000'),10:' '},taille:52,
        lueurs:enR&&T>=tMille2R?{7:1}:{},pasLueur:enR?(i=>(i===5&&T>=tDeuxR)||(i===6&&T>=tDeuxR+.4)?.85:0):null});
      ecrire(c,N('2 000'),xs(10)+18,YD+22+39,52,B,'right'); fleche(c,500,YD);
      if(T>=tCamionQ){ citerneNd01P(c,xs(7)-14,YD-40,.78); repere(c,xs(7),YD-6); }
      if(!enR){ if(T>=tCamionQ) etiquetteME(c,'le camion-citerne',215,70,50,{z:zoom(T,tCamionQ,.45),coul:BLEU});
        if(T>=tRepereQ) etiquetteME(c,`quel nombre${NBSP}?`,215,460,56,{z:zoom(T,tRepereQ,.45),coul:ROSE,lueur:1}); }
      else {
        if(T>=tMille2R) etiquetteME(c,N('1 400 m'),215,70,54,{z:zoom(T,tMille2R,.45),coul:VERT,lueur:1});
        calculNd01P(c,T,210,430,[[N('1 000'),tMilleR,J],['+',tDeuxR,B],['2',tDeuxR,ORANGE],['×',tDeux2R,B],['200',tDeux2R,J],['=',tMille2R,B],[N('1 400'),tMille2R,OK]],60,570);
        const piege=(L,txt,y,t,tBar)=>{ if(T<t) return; lettreNd01P(c,L,-40,y,{r:28,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); ecrire(c,txt,10,y+2,44*Math.min(1.04,zoom(T,t,.4)),RG,'left'); };
        piege('A',`1 graduation ≠ 1`,545,tAR,tUnR+.3);
        piege('C',`1 graduation ≠ 100`,640,tCR,tCentR+.3); }
      tab.maj(); return; }

    if(T>=no){ /* 01-03 : la demi-droite de 0 à 3 000, le pas, le rouleau */
      ardoise(c); const YD=420, enP=T>=pa, enL=T>=li;
      const ec={0:' ',5:' ',10:' ',15:' '}; if(T>=tZero1) ec[0]='0'; if(T>=tMille1) ec[5]=N('1 000'); if(T>=tMille2) ec[10]=N('2 000'); if(T>=tMille3) ec[15]=N('3 000');
      const k2=enP&&!enL?tL2.filter(t=>T>=t).length:0, k3=enL&&T>=tTrois3?Math.min(3,1+Math.floor((T-tTrois3)/.35)):0;
      const xs=droiteNA(c,T,-20,1040,YD,15,{ecrits:ec,taille:64,lueurs:enL&&T>=tRouleau3?{13:1}:(k2?{[k2]:1}:{}),
        pasLueur:enL?(i=>i>=10&&i<10+k3?.85:0):enP?(i=>i<k2?.8:(T>=tCinq2&&T<tL2[0]&&i<5?.5:0)):(i=>T>=tCinq1&&i<5?.6:0)});
      fleche(c,1060,YD);
      if(!enP){ if(T>=tDemi1) etiquetteME(c,'une demi-droite graduée',528,110,62,{z:zoom(T,tDemi1,.45),coul:BLEU});
        if(T>=tCinq1) etiquetteME(c,'5 petits espaces',xs(2.5)+60,600,58,{z:zoom(T,tCinq1,.45),coul:ORANGE,lueur:T>=tEsp1?.6:0}); }
      else if(!enL){
        calculNd01P(c,T,528,110,[[N('1 000'),tMille2p,J],['÷',tDiv2,B],['5',tCinq2,ORANGE],['=',tDeux2,B],['200',tDeux2,OK]],80);
        if(T>=tVaut2) etiquetteME(c,'1 petite graduation = 200',600,620,58,{z:zoom(T,tVaut2,.45),coul:VERT});
        ['200','400','600','800'].forEach((s,i)=>{ if(T>=tL2[i]) ecrire(c,s,xs(i+1),i%2?YD-140:YD-62,58*Math.min(1.05,zoom(T,tL2[i],.4)),J); }); }
      else {
        if(T>=tRouleau3) rouleauNd01P(c,xs(13)-56,YD-6,.62,T>=tTrois3&&T<tDeux3d?T*3:0);
        calculNd01P(c,T,528,110,[[N('2 000'),tDeux3b,J],['+',tPlus3,B],['3',tTrois3b,ORANGE],['×',tFois3,B],['200',tDeux3c,J],['=',tDeux3d,B],[N('2 600'),tDeux3d,OK]],80);
        if(T>=tTrois3&&T<tDeux3b) etiquetteME(c,'3 petites graduations',300,620,56,{z:zoom(T,tTrois3,.45),coul:ORANGE});
        if(T>=tDeux3d) etiquetteME(c,N('2 600 m'),300,620,64,{z:zoom(T,tDeux3d,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : le chantier, Karim sur son rouleau compresseur, les piquets */
    chantierNd01P(c,T);
    const xr=860-Math.min(1,Math.max(0,(T-acc)/10))*260;
    rouleauNd01P(c,xr,640,1,(T-acc)*1.4);
    if(T>=tKarim0) etiquetteME(c,'Karim',200,90,60,{z:zoom(T,tKarim0,.45),coul:BLEU});
    if(T>=tConduc0) etiquetteME(c,"conducteur d'engins",250,200,54,{z:zoom(T,tConduc0,.45),coul:VERT});
    if(T>=tRouleau0) etiquetteME(c,'rouleau compresseur',800,90,50,{z:zoom(T,tRouleau0,.45),coul:ORANGE});
    if(T>=tPiquets0) etiquetteME(c,'des piquets',760,200,50,{z:zoom(T,tPiquets0,.45),coul:'#c92a2a',lueur:T>=tMetres0?0:.6});
    if(T>=tMetres0) etiquetteME(c,'en mètres',150,330,50,{z:zoom(T,tMetres0,.45),coul:ROSE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Le camion-citerne'),qa('de Karim est ici.'),qa('Quel nombre'),qa(`repère-t-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Karim'); const phrase2=[qb('Karim doit planter'),qb('un piquet'),phraseE('à'+NBSP+N('2 800')+NBSP+'mètres.',[mq2('à')])]; qb.saute(6); phrase2.push(qb('À quel point,'),qb(`A, B, ou C${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[N('1 002'),tqa('A'),tqa('deux')],[N('1 400'),tqa('B'),tqa('cents')],[N('1 200'),tqa('C'),tqa('cents',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(N('1 400')+NBSP+'mètres.',[tMille2R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['A',tqb('A',3),tqb('A',3)],['B',tqb('B'),tqb('B')],['C',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('4'+NBSP+'×'+NBSP+'200'+NBSP+':',[tQuatre2]),phraseE('4'+NBSP+'graduations.',[tGrad2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-pas')-.2,'Placer un<br>nombre sur<br>une droite');
  return { clips,FIN,titre:"Les piquets du conducteur d'engins",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
      else if(T<q1) (T>=tDeux3d&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
