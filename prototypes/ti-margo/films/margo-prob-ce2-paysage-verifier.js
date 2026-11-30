/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 09 : « La machine de l'épicière » (micro ce2_probleme_verifier), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-verifier-paysage.json.
   48 boîtes de conserve, + 31 ; la machine dit 179 : c'est possible ? En gros 50 + 30 ≈ 80 ; 179 c'est beaucoup trop ; 48 + 31 = 79.
   Le sens : j'ajoute → plus qu'au début ; j'enlève → moins.
   Questions : 120 pommes, 39 vendues → A (81) ; un enfant de 7 ans, sa maman → B (35 ans).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une maman jeune (≈ 35 ans) : le corps de dameE, une tête de jeune femme (cheveux bruns, sans lunettes) par-dessus celle de la mamie */
function mamanDe9p(c,x,yBas,s=1,{T=0}={}){ dameE(c,x,yBas,s,{T,robe:'#e64980'});
  c.save(); c.translate(x,yBas-s*252); c.scale(s*1.25,s*1.25);
  c.fillStyle='#4a2c17'; c.beginPath(); c.arc(0,-2,37,Math.PI,0); c.lineTo(38,44); c.quadraticCurveTo(0,52,-38,44); c.closePath(); c.fill();
  c.beginPath(); c.arc(0,-30,22,0,7); c.fill();
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(0,4,28,0,7); c.fill();
  c.fillStyle='#4a2c17'; c.beginPath(); c.arc(0,0,30,Math.PI*1.05,Math.PI*1.95); c.quadraticCurveTo(0,-14,-28,-9); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-10,2,4,0,7); c.arc(10,2,4,0,7); c.fill();
  c.fillStyle='rgba(250,82,82,.35)'; c.beginPath(); c.arc(-17,12,6,0,7); c.arc(17,12,6,0,7); c.fill();
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,11,9,.3,Math.PI-.3); c.stroke();
  c.restore(); }
/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe9p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Une boîte de conserve (x, yBas ; w) */
function conserveDe9p(c,x,yBas,w,{z=1,coul='#e03131'}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*1.25; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-w/2,-h,w,h,4); c.fill(); c.fillStyle=coul; c.fillRect(-w/2,-h*.75,w,h*.5);
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,-h/2,w*.17,0,7); c.fill(); c.fillStyle='#868e96'; c.beginPath(); c.ellipse(0,-h,w/2,w*.12,0,0,7); c.fill(); c.restore(); }
/* Un carton de 10 boîtes (x, yBas ; w) */
function cartonDe9p(c,x,yBas,w,{z=1,txt='10'}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.7; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h,w,h,5); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(-w/2,-h,w,h*.16); ecrire(c,txt,0,-h*.42,h*.48,'#5c3d0a'); c.restore(); }
/* La machine qui compte le stock (x, y = centre ; écran txt) ; grimace = 0 → 1 */
function machineDe9p(c,x,y,txt,{grimace=0,barre=0}={}){ c.save(); c.translate(x,y);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-130,-150,260,300,26); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-104,-124,208,110,12); c.fill();
  ecrire(c,txt,0,-66,78,'#8ce99a');
  if(barre>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=10; c.beginPath(); c.moveTo(-90,-66); c.lineTo(-90+180*barre,-66); c.stroke(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*40,30,12,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); if(grimace>0){ c.moveTo(-40,90); c.quadraticCurveTo(-20,70,0,90); c.quadraticCurveTo(20,110,40,90); } else c.arc(0,62,32,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#fab005'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(-60+i*60,125,10,0,7); c.fill(); }
  c.restore(); }
/* Fatou, l'épicière (≈ 320 px à s = 1) : foulard, tablier vert */
function fatouDe9p(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-34,-14,30,14,6); c.roundRect(4,-14,30,14,6); c.fill();
  c.fillStyle='#f76707'; c.beginPath(); c.moveTo(-40,-250); c.lineTo(40,-250); c.lineTo(58,-14); c.lineTo(-58,-14); c.closePath(); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-34,-200,68,150,10); c.fill(); c.fillStyle='#fff'; c.fillRect(-18,-150,36,24);
  c.strokeStyle='#f76707'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-235); c.lineTo(-58,-165); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+Math.sin(a+1.6)*80,-235-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(38+Math.sin(a+1.6)*86,-235-Math.cos(a+1.6)*86,11,0,7); c.arc(-60,-162,11,0,7); c.fill();
  c.fillStyle='#5c3a1e'; c.fillRect(-10,-268,20,20); c.beginPath(); c.arc(0,-292,36,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-302,40,Math.PI*1.0,Math.PI*2.0); c.fill(); c.beginPath(); c.ellipse(0,-338,30,18,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-290,4.5,0,7); c.fill(); }
  c.strokeStyle='#2b1a0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-280,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Une cagette de 10 pommes (x, yBas ; w) */
function cagetteDe9p(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  for(let i=0;i<5;i++) pommeE(c,-w*.38+i*w*.19,-w*.42,w*.1); for(let i=0;i<5;i++) pommeE(c,-w*.38+i*w*.19,-w*.52,w*.1);
  c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-w*.42,w,w*.42,4); c.fill(); c.stroke();
  c.strokeStyle='#a67c2e'; c.beginPath(); c.moveTo(-w/2,-w*.21); c.lineTo(w/2,-w*.21); c.stroke(); ecrire(c,'10',0,-w*.12,w*.2,'#5c3d0a'); c.restore(); }
/* Un bébé (x, yBas ; s) ; un château fort (x, yBas ; s) */
function bebeDe9p(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(0,-30,34,30,0,0,7); c.fill();
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(0,-82,30,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-10,-84,3.5,0,7); c.arc(10,-84,3.5,0,7); c.fill();
  c.fillStyle='#ff8787'; c.beginPath(); c.arc(0,-70,6,0,7); c.fill(); c.restore(); }
function chateauDe9p(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.rect(-60,-90,120,90); c.rect(-80,-130,40,130); c.rect(40,-130,40,130); c.fill(); c.stroke();
  for(const u of [-80,-60,40,60]){ c.fillRect(u,-144,14,16); } c.fillStyle='#495057'; c.beginPath(); c.roundRect(-18,-50,36,50,[18,18,0,0]); c.fill(); c.restore(); }

FILMS['verifier']=function(outils){
  const DUR={'00-accroche':14.91,'01-en-gros':11.72,'02-juger':9.815,'03-sens':8.765,'04-question':17.285,'04b-reponse':12.605,
    '05-question':14.76,'05b-reponse':11.275,'06-appris':10.895,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-en-gros':1.2,'02-juger':1.2,'03-sens':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,eg,ju,se,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tChez=m0('Chez'), tFatou=m0('Fatou'), t48_0=m0('quarante-huit'), tRecoit=m0('reçoit'), t31_0=m0('trente'), tMachine0=m0('machine'), t179_0=m0('cent'), tPossible0=m0('possible');
  const m1=(w,n=1)=>mot('01-en-gros',w,n), tGros=m1('gros'), t48_1=m1('Quarante-huit'), t50_1=m1('cinquante'), t31_1=m1('Trente'), t30_1=m1('trente',2),
    t50_1b=m1('Cinquante',2), tPlus1=m1('plus'), t30_1b=m1('trente',3), tEnv=m1('environ'), t80_1=m1('quatre-vingts');
  const m2=(w,n=1)=>mot('02-juger',w,n), tTrop=m2('trop'), tTrompee=m2('trompée'), t48_2=m2('Quarante-huit'), tPlus2=m2('plus'), t31_2=m2('trente'), t79_2=m2('soixante-dix-neuf',2);
  const m3=(w,n=1)=>mot('03-sens',w,n), tSens=m3('sens'), tAjoute=m3("j'ajoute"), tPlus3=m3('plus'), tEnleve=m3("j'enlève"), tMoins3=m3('moins');
  const mq1=(w,n=1)=>mot('04-question',w,n), t120Q=mq1('cent'), t39Q=mq1('trente-neuf'), tQuelle=mq1('Quelle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tMoinsR=mr1('moins'), tRien=mr1('rien'), tGrosR=mr1('gros'), t120r=mr1('cent'), tMoinsR2=mr1('moins',2), t40r=mr1('quarante'), t80r=mr1('quatre-vingts'),
    t120rb=mr1('Cent',2), tMoinsR3=mr1('moins',3), t39r=mr1('trente-neuf'), t81r=mr1('quatre-vingt-un');
  const mq2=(w,n=1)=>mot('05-question',w,n), tEnfantQ=mq2('enfant'), tSeptQ=mq2('sept'), tMamanQ=mq2('maman');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), t3r=mr2('Trois'), tJeune=mr2('jeune'), t300r=mr2('Trois',2), tLongtemps=mr2('longtemps'), t35r=mr2('Trente-cinq'), tPossR=mr2('possible');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPossA=mA('possible'), tGrosA=mA('gros'), tAjouteA=mA("J'ajoute"), tEnleveA=mA("J'enlève");
  const finTitre=tChez-.08;

  /* l'épicerie : 48 boîtes sur les étagères (rangées de 10), 31 reçues (3 cartons de 10 + 1) */
  function epicerie(c,T){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,620,1056,100);
    const CC=['#e03131','#1c7ed6','#2f9e44','#f08c00','#9c36b5'];
    for(let r=0;r<5;r++){ c.fillStyle='#a0522d'; c.fillRect(40,230+r*90,520,12); }
    for(let k=0;k<48;k++){ const r=Math.floor(k/10), i=k%10, t=t48_0+k*.02; if(T>=t) conserveDe9p(c,70+i*50,230+r*90,38,{z:zoom(T,t,.4),coul:CC[r]}); }
    for(let i=0;i<3;i++){ const t=t31_0+i*.15; if(T>=t) cartonDe9p(c,110+i*130,700,110,{z:zoom(T,t,.4)}); }
    if(T>=t31_0+.5) conserveDe9p(c,480,700,38,{z:zoom(T,t31_0+.5,.4),coul:'#20c997'});
    fatouDe9p(c,660,690,.9,{T,bras:T>=tFatou&&T<tFatou+1.5?1:0});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tPossA) ecrire(c,'C’est possible ?',528,170,86*zoom(T,tPossA,.4),CRAIE.jaune);
      if(T>=tGrosA) ecrire(c,'1. en gros',528,330,72*zoom(T,tGrosA,.4),CRAIE.blanc);
      if(T>=tAjouteA) ecrire(c,'2. j’ajoute → plus',528,460,68*zoom(T,tAjouteA,.4),CRAIE.ok);
      if(T>=tEnleveA) ecrire(c,'j’enlève → moins',600,570,68*zoom(T,tEnleveA,.4),'#ff8787');
      tab.maj(); return; }
    if(T>=q2){ /* un enfant de 7 ans, sa maman */
      if(T>=tEnfantQ) enfantE(c,110,330,1.25,{k:1,T});
      if(T>=tSeptQ) pastilleDe9p(c,'7 ans',110,375,60,{z:zoom(T,tSeptQ,.5)});
      if(T>=tMamanQ){ mamanDe9p(c,320,340,1.08,{T}); ecrire(c,'?',440,100,100*zoom(T,tMamanQ,.5),CRAIE.jaune); }
      if(T>=r2){
        const COL=[[80,t3r,tJeune,'3 ans'],[245,t300r,tLongtemps,'300 ans'],[405,t35r,-1,'35 ans']];
        COL.forEach(([x,t,tx,txt],i)=>{ if(T<t) return; const z=zoom(T,t,.4);
          if(i===0) bebeDe9p(c,x,575,1.15); else if(i===1) chateauDe9p(c,x,575,1.0); else { c.fillStyle=`rgba(105,219,124,${.25})`; c.beginPath(); c.arc(x,515,58,0,7); c.fill(); ecrire(c,'✓',x,515,100*z,CRAIE.ok); }
          pastilleDe9p(c,txt,x,645,46,{z,coul:i===2?CRAIE.ok:CRAIE.blanc});
          if(i<2&&T>=tx) croixE(c,x,510,130,entreE(T,tx,tx+.5)); });
      }
      tab.maj(); return; }
    if(T>=q1){ /* 120 pommes (12 cagettes de 10), 39 vendues */
      for(let i=0;i<12;i++){ const t=t120Q+i*.05; if(T>=t) cagetteDe9p(c,75+(i%4)*110,115+Math.floor(i/4)*84,92,{z:zoom(T,t,.4)}); }
      if(T>=t120Q) pastilleDe9p(c,'120',120,358,62,{z:zoom(T,t120Q,.5)});
      if(T>=t39Q) pastilleDe9p(c,'−39',330,358,62,{z:zoom(T,t39Q,.5),coul:'#ff8787'});
      if(T<r1){ if(T>=tQuelle) ecrire(c,'possible ?',245,490,70*zoom(T,tQuelle,.5),CRAIE.jaune); }
      else {
        if(T>=tMoinsR){ ecrire(c,'159',110,465,60,CRAIE.gris); croixE(c,110,465,84,entreE(T,tMoinsR,tMoinsR+.5)); }
        if(T>=tRien){ ecrire(c,'9',370,465,60,CRAIE.gris); croixE(c,370,465,80,entreE(T,tRien,tRien+.5)); }
        if(T>=tGrosR) formuleE(c,T,245,568,['120','−','40','≈',' 80'],[t120r,tMoinsR2,t40r,t80r,t80r],70,[CRAIE.gris,CRAIE.gris,CRAIE.gris,CRAIE.gris,CRAIE.jaune]);
        if(T>=t120rb) formuleE(c,T,245,660,['120','−','39','=','81'],[t120rb,tMoinsR3,t39r,t81r,t81r],80,[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]);
      }
      tab.maj(); return; }

    if(T<eg){ epicerie(c,T);
      machineDe9p(c,880,330,T>=t179_0?'179':'');
      if(T>=t48_0) pastilleDe9p(c,'48',150,110,76,{z:zoom(T,t48_0,.5)});
      if(T>=t31_0) pastilleDe9p(c,'+31',330,110,76,{z:zoom(T,t31_0,.5),coul:CRAIE.ok});
      if(T>=tPossible0) ecrire(c,'possible ?',880,110,64*zoom(T,tPossible0,.5),'#e8590c');
      tab.maj(); return; }
    if(T<ju){ /* en gros */
      if(T>=tGros) ecrire(c,'en gros',528,90,60*zoom(T,tGros,.4),CRAIE.jaune);
      if(T>=t48_1) formuleE(c,T,528,220,['48','→',' presque',' 50'],[t48_1,t50_1-.3,t50_1-.3,t50_1],84,[CRAIE.blanc,CRAIE.gris,CRAIE.gris,CRAIE.jaune]);
      if(T>=t31_1) formuleE(c,T,528,360,['31','→',' presque',' 30'],[t31_1,t30_1-.3,t30_1-.3,t30_1],84,[CRAIE.blanc,CRAIE.gris,CRAIE.gris,CRAIE.jaune]);
      if(T>=t50_1b) formuleE(c,T,528,530,['50','+','30','≈',' 80'],[t50_1b,tPlus1,t30_1b,tEnv,t80_1],100,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T<se){ /* la machine s'est trompée */
      machineDe9p(c,830,290,'179',{grimace:T>=tTrompee?1:0,barre:entreE(T,tTrop,tTrop+.5)});
      ecrire(c,'en gros : 80',330,160,64,CRAIE.jaune);
      if(T>=tTrop) ecrire(c,'beaucoup trop !',330,300,64*zoom(T,tTrop,.4),'#ff8787');
      if(T>=t48_2){ formuleE(c,T,320,520,['48','+','31','= ','79'],[t48_2,tPlus2,t31_2,t79_2,t79_2],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]);
        if(T>=t79_2) ecrire(c,'✓',700,520,100*zoom(T,t79_2,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* le sens */
    if(T>=tSens) ecrire(c,'le sens',528,110,66*zoom(T,tSens,.4),CRAIE.jaune);
    if(T>=tAjoute){ const u=entreE(T,tAjoute,tAjoute+.5); c.strokeStyle=CRAIE.ok; c.fillStyle=CRAIE.ok; c.lineWidth=12; c.beginPath(); c.moveTo(150,360); c.lineTo(150,360-110*u); c.stroke();
      if(u>=1){ c.beginPath(); c.moveTo(150,230); c.lineTo(122,268); c.lineTo(178,268); c.closePath(); c.fill(); }
      ecrire(c,'j’ajoute',372,300,72,CRAIE.ok); }
    if(T>=tPlus3) ecrire(c,'→ plus qu’au début',805,300,54*zoom(T,tPlus3,.4),CRAIE.ok);
    if(T>=tEnleve){ const u=entreE(T,tEnleve,tEnleve+.5); c.strokeStyle='#ff8787'; c.fillStyle='#ff8787'; c.lineWidth=12; c.beginPath(); c.moveTo(150,450); c.lineTo(150,450+110*u); c.stroke();
      if(u>=1){ c.beginPath(); c.moveTo(150,580); c.lineTo(122,542); c.lineTo(178,542); c.closePath(); c.fill(); }
      ecrire(c,'j’enlève',372,510,72,'#ff8787'); }
    if(T>=tMoins3) ecrire(c,'→ moins',645,510,54*zoom(T,tMoins3,.4),'#ff8787');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quelle'); const phrase1=[qa('Quelle réponse est possible ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quel'); const phrase2=[qb('Quel âge peut avoir sa maman ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['81',tqa('A',2),tqa('quatre-vingt-un')],['159',tqa('B'),tqa('cinquante-neuf')],['9',tqa('C'),tqa('neuf')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('120 − 39 = 81',[t120rb,tMoinsR3,t39r,t81r,t81r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3 ans',tqb('A',2),tqb('ans',2)],['35 ans',tqb('B'),tqb('ans',3)],['300 ans',tqb('C'),tqb('ans',4)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('35 ans',[t35r,t35r+.4])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-juger')-.3,'C’est<br>possible ?');
  return { clips,FIN,titre:"La machine de l'épicière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,eg,ju,se,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t79_2&&T<se)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
