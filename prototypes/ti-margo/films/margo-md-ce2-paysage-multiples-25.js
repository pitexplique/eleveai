/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 28 : « Les moutons du tondeur » (micro ce2_calcul_multiples_25), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-multiples-25-paysage.json.
   Antoine, tondeur de moutons, tond 25 moutons par jour. 25, 50, 75, 100 : 4 × 25 = 100. 8 jours = 2 fois 4 jours : 100 + 100 = 200.
   Dans 100 : 4 fois 25 ; dans 300 : 12 fois 25.
   Q1 : 12 jours ; A 300, B 37, C 250 → A (12 jours = 3 × 4 jours ; 100 + 100 + 100 = 300).
   Q2 : 175 moutons ; A 6, B 8, C 7 → C (100 : 4 jours ; 75 : 3 jours ; 4 + 3 = 7).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md28P).
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneMd28PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un mouton vu de côté : (x, yBas) le bas des pattes, w la longueur ; tondu (0 → 1) la part de laine déjà coupée, à l'arrière */
function moutonMd28PE(c,x,yBas,w,{z=1,tondu=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  const h=w*.5, yC=-w*.2-h/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,yC,w*.66,h*.9,0,0,7); c.fill(); }
  c.fillStyle='#343a40'; [-.3,-.14,.18,.32].forEach(p=>{ c.beginPath(); c.roundRect(w*p-w*.035,-w*.26,w*.07,w*.26,w*.02); c.fill(); });
  /* la laine : des boules blanches ; la partie tondue, rose pâle */
  const boules=[]; for(let i=0;i<5;i++) for(let j=0;j<3;j++) boules.push([-w*.36+i*w*.16,yC-h*.3+j*h*.3]);
  c.fillStyle='#f3d9c9'; c.beginPath(); c.ellipse(0,yC,w*.44,h*.5,0,0,7); c.fill();
  boules.forEach(([bx,by])=>{ if((bx+w*.36)/(w*.64)<tondu) return; c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=Math.max(2,w*.012); c.beginPath(); c.arc(bx,by,w*.1,0,7); c.fill(); c.stroke(); });
  /* la tête */
  c.fillStyle='#495057'; c.beginPath(); c.ellipse(w*.5,yC-h*.25,w*.12,w*.09,-.35,0,7); c.fill();
  c.beginPath(); c.ellipse(w*.42,yC-h*.42,w*.07,w*.03,-.8,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(w*.52,yC-h*.33,w*.025,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(w*.525,yC-h*.33,w*.012,0,7); c.fill();
  c.restore(); }
/* Un tas de laine */
function laineMd28PE(c,x,yBas,w){ c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3;
  [[-.3,-.18,.22],[0,-.22,.26],[.3,-.18,.22],[-.15,-.42,.2],[.15,-.42,.2]].forEach(([a,b,r])=>{ c.beginPath(); c.arc(x+a*w,yBas+b*w,r*w,0,7); c.fill(); c.stroke(); }); }
/* Une page de calendrier (un jour) : (x, y) le centre, s le côté */
function jourMd28PE(c,x,y,s,{z=1,lueur=0,coul='#e03131'}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-s*.66,-s*.66,s*1.32,s*1.32,s*.2); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,s*.12); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-s/2,-s/2,s,s*.28,[s*.12,s*.12,0,0]); c.fill();
  c.fillStyle='#495057'; [-.2,.2].forEach(a=>{ c.beginPath(); c.arc(a*s,-s*.5,s*.06,0,7); c.fill(); }); c.restore(); }
/* ANTOINE, le tondeur : maillot vert sans manches, bras nus, jean, une tondeuse électrique */
function antoineMd28PE(c,x,yBas,s=1,{vibre=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-50,-430,100,230,22); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(0,-428,26,12,0,0,Math.PI); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-410); c.lineTo(-92,-318); c.moveTo(46,-410); c.lineTo(68,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-92,-314,17,0,7); c.arc(68,-292,17,0,7); c.fill();
  /* la tondeuse dans la main gauche */
  const v=Math.sin(vibre)*2; c.save(); c.translate(-92+v,-300); c.rotate(-.35);
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-14,-10,28,70,8); c.fill(); c.fillStyle='#495057'; c.fillRect(-18,56,36,12);
  c.strokeStyle='#495057'; c.lineWidth=3; for(let i=-14;i<=14;i+=7){ c.beginPath(); c.moveTo(i,68); c.lineTo(i,76); c.stroke(); } c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#3b1f0e'; c.beginPath(); c.arc(0,-506,42,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-494,6,0,7); c.arc(15,-494,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'enclos : ciel, colline, herbe, une barrière de bois */
function enclosMd28PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(300,420,700,170,0,Math.PI,0); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-120,400,1300,400);
  c.fillStyle='#a8743f'; for(let x=-60;x<1120;x+=150) c.fillRect(x,300,20,130); c.fillRect(-120,320,1300,16); c.fillRect(-120,372,1300,16); }

FILMS['multiples-25']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.18,'01-quatre':9.68,'02-huit':7.14,'03-dans-100':7.64,'04-question':12.96,'04b-reponse':7.91,
    '05-question':15.52,'05b-reponse':10.635,'06-appris':9.68,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-quatre':1.0,'02-huit':1.0,'03-dans-100':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,qu,hu,da,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAntoine0=m0('Antoine'), tTondeur0=m0('tondeur'), tLaine0=m0('laine'), tIl0=m0('il',2), t25_0=m0('vingt-cinq'), tJour0=m0('jour');
  const m1=(w,k=1)=>mot('01-quatre',w,k), tCompte1=m1('compte'), t25a=m1('vingt-cinq',3), t50a=m1('cinquante'), t75a=m1('soixante-quinze'), t100a=m1('cent'),
    tQuatre1=m1('Quatre'), tFois1=m1('fois'), t25b=m1('vingt-cinq',4), t100b=m1('cent',2);
  const m2=(w,k=1)=>mot('02-huit',w,k), tHuit2=m2('huit'), tHuit2b=m2('huit',2), tDeux2=m2('deux'), tFois2=m2('fois'), tQuatre2=m2('quatre'), tJours2=m2('jours',3),
    tCent2=m2('cent'), tPlus2=m2('plus'), tCent2b=m2('cent',2), t200_2=m2('deux',2);
  const m3=(w,k=1)=>mot('03-dans-100',w,k), tDans3=m3('Dans'), tCent3=m3('cent'), tQuatre3=m3('quatre'), tFois3=m3('fois'), t25_3=m3('vingt-cinq'),
    tDans3b=m3('Dans',2), t300_3=m3('cents'), tPlus3=m3('plus'), tDouze3=m3('douze'), t25_3b=m3('vingt-cinq',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tEnQ=mq1('En'), t12Q=mq1('douze'), tJoursQ=mq1('jours'), tCombienQ=mq1('combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tDouzeR=mr1('Douze'), tTroisR=mr1('trois'), tFoisR=mr1('fois'), tQuatreR=mr1('quatre'), tJoursR=mr1('jours',2),
    tC1=mr1('cent'), tP1=mr1('plus'), tC2=mr1('cent',2), tP2=mr1('plus',2), tC3=mr1('cent',3), t300R=mr1('cents');
  const mq2=(w,k=1)=>mot('05-question',w,k), tAntoineQ=mq2('Antoine'), t175Q=mq2('soixante-quinze'), tMoutonsQ=mq2('moutons'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC_2=mr2('C'), tCentR=mr2('Cent'), tQuatreR2=mr2('quatre'), tJoursR2=mr2('jours'), t75R=mr2('Soixante-quinze'), tTroisR2=mr2('trois'), tJoursR2b=mr2('jours',2),
    tQ4=mr2('quatre',2), tPlusR2=mr2('plus'), tT3=mr2('trois',2), tSeptR=mr2('sept');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCompteA=mA('compte'), t25A=mA('vingt-cinq',3), t50A=mA('cinquante'), t75A=mA('soixante-quinze'), t100A=mA('cent'),
    tQuatreA=mA('Quatre'), tFoisA=mA('fois'), t25A2=mA('vingt-cinq',4), t100A2=mA('cent',2);
  const finTitre=tAntoine0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneMd28PE(c,T,500,210,[['25,',t25A,B],['50,',t50A,B],['75,',t75A,B],['100',t100A,OK]],78,900);
      ligneMd28PE(c,T,500,370,[['4',tQuatreA,'#74c0fc'],['×',tFoisA,J],['25',t25A2,'#74c0fc'],['=',t100A2,B],['100',t100A2,OK]],84,900);
      if(T>=t100A2+.5) ecrire(c,`dans 100${NBSP}: 4 fois 25`,500,530,70*zoom(T,t100A2+.5,.4),'#8ce99a');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=da){ /* 03 : dans 100 : 4 fois 25 ; dans 300 : 12 fois 25 */
      ligneMd28PE(c,T,528,200,[['dans',tDans3,B],[`100${NBSP}:`,tCent3,B],['4',tQuatre3,OK],['fois',tFois3,J],['25',t25_3,B]],96,960);
      if(T>=tPlus3) etiquetteME(c,'3 fois plus',528,345,58,{z:zoom(T,tPlus3,.45),coul:ORANGE});
      ligneMd28PE(c,T,528,490,[['dans',tDans3b,B],[`300${NBSP}:`,t300_3,B],['12',tDouze3,OK],['fois',tDouze3+.2,J],['25',t25_3b,B]],96,960);
      tab.maj(); return; }
    if(T>=hu){ /* 02 : 8 jours = 2 fois 4 jours ; 100 + 100 = 200 */
      ligneMd28PE(c,T,528,110,[['8 jours',tHuit2b,B],['=',tDeux2,B],['2',tDeux2,OK],['×',tFois2,J],['4 jours',tQuatre2,B]],92,960);
      for(let i=0;i<8;i++){ const t=tHuit2+i*.08, g=i<4?0:1; if(T>=t) jourMd28PE(c,135+i*100+g*60,290,78,{z:zoom(T,t,.4),coul:g?BLEU:'#e03131'}); }
      if(T>=tCent2) etiquetteME(c,'100',285,405,56,{z:zoom(T,tCent2,.45),coul:'#e03131'});
      if(T>=tCent2b) etiquetteME(c,'100',745,405,56,{z:zoom(T,tCent2b,.45),coul:BLEU});
      ligneMd28PE(c,T,528,560,[['100',tCent2,B],['+',tPlus2,J],['100',tCent2b,B],['=',t200_2,B],['200',t200_2,OK]],100,900);
      tab.maj(); return; }
    if(T>=qu){ /* 01 : 25, 50, 75, 100 ; 4 × 25 = 100 */
      const ts=[t25a,t50a,t75a,t100a];
      for(let i=0;i<4;i++){ const x=140+i*258;
        if(T>=tCompte1+i*.12) moutonMd28PE(c,x,300,190,{z:zoom(T,tCompte1+i*.12,.4),lueur:T>=ts[i]&&T<ts[i]+.7?1:0});
        if(T>=tCompte1+i*.12) etiquetteME(c,'25',x,90,50,{z:zoom(T,tCompte1+i*.12,.45),coul:ORANGE});
        if(T>=ts[i]) ecrire(c,String(25*(i+1)),x,395,84*Math.min(1.05,zoom(T,ts[i],.4)),i===3?OK:B); }
      ligneMd28PE(c,T,528,570,[['4',tQuatre1,B],['×',tFois1,J],['25',t25b,B],['=',t100b,B],['100',t100b,OK]],110,900);
      tab.maj(); return; }
    /* l'accroche : l'enclos, Antoine tond un mouton, le tas de laine */
    enclosMd28PE(c);
    laineMd28PE(c,140,640,190);
    moutonMd28PE(c,520,640,360,{tondu:T>=tLaine0?Math.min(.55,(T-tLaine0)*.12):0});
    antoineMd28PE(c,880,700,.95,{vibre:T*40});
    if(T>=tAntoine0&&T<tIl0) etiquetteME(c,'Antoine',470,90,62,{z:zoom(T,tAntoine0,.45),coul:BLEU});
    if(T>=tTondeur0&&T<tIl0) etiquetteME(c,'tondeur de moutons',470,200,56,{z:zoom(T,tTondeur0,.45),coul:ORANGE});
    if(T>=t25_0) etiquetteME(c,'25 moutons par jour',470,130,62,{z:zoom(T,t25_0,.45),coul:ROSE,lueur:T>=tJour0?1:0});
    tab.maj();
  }
  /* Q1 : 12 jours ; réponse : 12 jours = 3 × 4 jours ; 100 + 100 + 100 = 300 */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      if(T>=t12Q) etiquetteME(c,'12 jours',256,80,58,{z:zoom(T,t12Q,.45),coul:ROSE});
      for(let i=0;i<12;i++){ const t=t12Q+i*.05; if(T>=t) jourMd28PE(c,85+(i%4)*114,230+Math.floor(i/4)*118,86,{z:zoom(T,t,.4)}); }
      if(T>=tCombienQ) etiquetteME(c,'? moutons',256,610,58,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    /* sur deux lignes : en une seule, la ligne tombait à ≈ 36 px (relecture HD mère 11/12) */
    ligneMd28PE(c,T,256,55,[['12 jours',tDouzeR,B],['=',tTroisR,B]],66,480);
    ligneMd28PE(c,T,256,125,[['3',tTroisR,OK],['×',tFoisR,J],['4 jours',tQuatreR,B]],66,480);
    /* les 3 « 100 » posés en colonne : 100 + 100 + 100 = 300 (addition posée, comme la voix) */
    const cents=[tC1,tC2,tC3], plus=[0,tP1,tP2], cols=['#e03131',BLEU,VERT];
    for(let l=0;l<3;l++){ const y=225+l*92;
      for(let i=0;i<4;i++) jourMd28PE(c,40+i*76,y,60,{coul:cols[l]});
      if(l>0&&T>=plus[l]) ecrire(c,'+',345,y,64,J);
      if(T>=cents[l]) ecrire(c,'100',438,y,72*Math.min(1.05,zoom(T,cents[l],.4)),B); }
    if(T>=t300R){ c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(325,462); c.lineTo(505,462); c.stroke();
      ecrire(c,'300',438,515,80*Math.min(1.05,zoom(T,t300R,.4)),OK); }
    if(T>=t300R) etiquetteME(c,'300 moutons',256,628,56,{z:zoom(T,t300R,.45),coul:VERT,lueur:1});
  }
  /* Q2 : 175 moutons ; réponse : 100 : 4 jours ; 75 : 3 jours ; 4 + 3 = 7 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      if(T>=t175Q) etiquetteME(c,'175 moutons',256,80,58,{z:zoom(T,t175Q,.45),coul:ROSE});
      for(let i=0;i<6;i++){ const t=tMoutonsQ+i*.08; if(T>=t) moutonMd28PE(c,80+(i%3)*170,345+Math.floor(i/3)*175,136,{z:zoom(T,t,.4)}); }
      if(T>=tCombienQ2) etiquetteME(c,'? jours',256,632,58,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    ligneMd28PE(c,T,256,85,[[`100${NBSP}:`,tCentR,B],['4 jours',tQuatreR2,OK]],80,440);
    for(let i=0;i<4;i++) if(T>=tQuatreR2) jourMd28PE(c,100+i*104,190,70,{z:zoom(T,tQuatreR2+i*.06,.4),coul:'#e03131'});
    ligneMd28PE(c,T,256,305,[[`75${NBSP}:`,t75R,B],['3 jours',tTroisR2,OK]],80,440);
    for(let i=0;i<3;i++) if(T>=tTroisR2) jourMd28PE(c,152+i*104,410,70,{z:zoom(T,tTroisR2+i*.06,.4),coul:BLEU});
    ligneMd28PE(c,T,256,520,[['4',tQ4,B],['+',tPlusR2,J],['3',tT3,B],['=',tSeptR,B],['7',tSeptR,OK]],84,480);
    if(T>=tSeptR) etiquetteME(c,'7 jours',256,630,56,{z:zoom(T,tSeptR,.45),coul:VERT,lueur:1});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('En 12 jours,',[tEnQ,t12Q,tJoursQ]),phraseE(`combien de moutons tondus${NBSP}?`,[tCombienQ,mq1('de'),mq1('moutons'),mq1('tondus')])];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[phraseE('Antoine doit tondre 175 moutons.',[tAntoineQ,mq2('doit'),mq2('tondre'),t175Q,tMoutonsQ])];
  qb.jusque('Combien'); phrase2.push(phraseE(`Combien de jours lui faut-il${NBSP}?`,[tCombienQ2,mq2('de'),mq2('jours'),mq2('lui'),mq2('faut-il')]));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['300',tqa('A'),tqa('cents')],['37',tqa('B'),tqa('trente-sept')],['250',tqa('C'),tqa('cinquante')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE(`300${NBSP}moutons`,[t300R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC_2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6',tqb('A'),tqb('six')],['8',tqb('B'),tqb('huit')],['7',tqb('C'),tqb('sept')]],
      tete:[[r2+.1,'Réponse '],[tC_2,'C !']],reponse:[phraseE(`7${NBSP}jours`,[tSeptR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t100b+.8,'Multiples<br>de 25');
  return { clips,FIN,titre:'Les moutons du tondeur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,qu,hu,da,q1,r1,q2,r2,ap,f],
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
