/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 10 : « La balance du primeur » (micro ce1_masse_soupeser), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-soupeser-paysage.json.
   Tom, le primeur : on soupèse (la main du melon descend), puis la balance (le plateau du plus lourd descend franchement),
   plateaux à la même hauteur = pareil. Questions : l'ananas ou la banane → A (l'ananas) ; le gros ballon ou la petite
   pomme de terre → C (la pomme de terre : le ballon, GROS, reste en haut). Balance commune balanceCal ; questions à x < 480. Ceinture blanche.
   ============================================================ */

/* Tom, le primeur : casquette verte, tablier vert ; les bras écartés, une main par objet ; dh = la main gauche (à l'écran) descend de dh */
function primeurLm10PE(c,x,yBas,s=1,{T=0,gauche=null,droite=null,dh=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hg=[-138,-170+dh], hd=[138,-170];
  c.strokeStyle='#f8f9fa'; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-34,-220,68,130,10); c.fill(); c.fillStyle='#ffffff'; c.fillRect(-14,-190,28,4);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.arc(0,-298,37,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-4,-304,60,10,5); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  if(gauche) gauche(c,hg[0],hg[1]-10); if(droite) droite(c,hd[0],hd[1]-10);
  c.restore(); }
/* Les fruits et légumes : (x, y) = le BAS de l'objet (posé), r = la demi-largeur */
function melonLm10PE(c,x,y,r){ c.fillStyle='#c0eb75'; c.strokeStyle='#5c940d'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y-r*.85,r,r*.85,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#82c91e'; c.lineWidth=3; for(const k of [-.5,0,.5]){ c.beginPath(); c.ellipse(x+k*r*.6,y-r*.85,r*.25,r*.82,0,0,7); c.stroke(); } }
function pruneLm10PE(c,x,y,r){ c.fillStyle='#862e9c'; c.beginPath(); c.arc(x,y-r,r,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(x-r*.35,y-r*1.3,r*.25,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y-2*r); c.lineTo(x+4,y-2*r-12); c.stroke(); }
function ananasLm10PE(c,x,y,r){ c.fillStyle='#e8a33a'; c.strokeStyle='#a0611b'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y-r*1.25,r*.8,r*1.25,0,0,7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.ellipse(x,y-r*1.25,r*.8,r*1.25,0,0,7); c.clip(); c.lineWidth=2.5; for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(x+k*r*.35-r,y); c.lineTo(x+k*r*.35+r,y-2.5*r); c.moveTo(x+k*r*.35+r,y); c.lineTo(x+k*r*.35-r,y-2.5*r); c.stroke(); } c.restore();
  c.fillStyle='#2f9e44'; for(const a of [-.5,-.2,0,.2,.5]){ c.save(); c.translate(x,y-r*2.45); c.rotate(a); c.beginPath(); c.moveTo(-r*.12,0); c.lineTo(0,-r*1.1); c.lineTo(r*.12,0); c.closePath(); c.fill(); c.restore(); } }
function bananeLm10PE(c,x,y,r){ c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(x-r,y-r*.6); c.quadraticCurveTo(x,y+r*.15,x+r,y-r*.6); c.quadraticCurveTo(x,y-r*.2,x-r,y-r*.6); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(x+r,y-r*.62,4,0,7); c.fill(); }
function ballonLm10PE(c,x,y,r){ c.fillStyle='#ff6b6b'; c.strokeStyle='#c92a2a'; c.lineWidth=4; c.beginPath(); c.arc(x,y-r,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-r*.4,y-r*1.4,r*.22,r*.14,-.6,0,7); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-8,y-2); c.lineTo(x+8,y-2); c.lineTo(x,y-12); c.closePath(); c.fill(); }
function pdtLm10PE(c,x,y,r){ c.fillStyle='#c08552'; c.strokeStyle='#7f4f24'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y-r*.7,r,r*.7,.1,0,7); c.fill(); c.stroke();
  c.fillStyle='#7f4f24'; for(const [dx,dy] of [[-.4,-.8],[.3,-.6],[.1,-1.05]]){ c.beginPath(); c.arc(x+dx*r,y+dy*r,3,0,7); c.fill(); } }
function sacPommesLm10PE(c,x,y,r){ for(const [dx,dy] of [[-.45,-.45],[.45,-.45],[0,-.5],[-.22,-1.15],[.25,-1.15]]){ c.fillStyle='#e03131'; c.beginPath(); c.arc(x+dx*r,y+dy*r-r*.1,r*.36,0,7); c.fill(); }
  c.strokeStyle='#f08c00'; c.lineWidth=3; c.beginPath(); c.moveTo(x-r*.85,y); c.lineTo(x-r*.6,y-r*1.6); c.lineTo(x+r*.6,y-r*1.6); c.lineTo(x+r*.85,y); c.closePath(); c.stroke();
  for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-r*.85+k*r*.06,y-k*r*.4); c.lineTo(x+r*.85-k*r*.06,y-k*r*.4); c.stroke(); } }
/* Une flèche vers le bas (le plus lourd descend) */
function flecheBasLm10PE(c,x,y,L=90,coul='#e67700'){ c.strokeStyle=coul; c.lineWidth=10; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+L-20); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x-24,y+L-30); c.lineTo(x+24,y+L-30); c.lineTo(x,y+L+6); c.closePath(); c.fill(); }
/* L'étal sous la bâche rayée */
function etalLm10PE(c,{bache=true}={}){ c.fillStyle='#fff9db'; c.fillRect(-170,-40,1396,800); c.fillStyle='#ced4da'; c.fillRect(-170,640,1396,120);
  if(bache){ for(let k=-6;k<24;k++){ c.fillStyle=k%2?'#e03131':'#ffffff'; c.fillRect(k*60,-40,60,110); }
    c.fillStyle='#e03131'; for(let k=-3;k<12;k++){ c.beginPath(); c.arc(k*120+30,70,30,0,Math.PI); c.fill(); } } }

FILMS['soupeser']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.055,'01-soupeser':7.65,'02-balance':6.58,'03-pareil':5.33,'04-question':13.07,'04b-reponse':5.87,
    '05-question':14.985,'05b-reponse':10.095,'06-appris':7.525,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-soupeser':1.2,'02-balance':1.2,'03-pareil':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,so,ba,pa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} html.lmSoupQ2 #carte .choix{font-size:42px!important;white-space:nowrap;} html.lmSoupR2 #carte .q{font-size:42px!important;line-height:1.04;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau */

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTom0=m0('Tom'), tFruits0=m0('fruits'), tLeg0=m0('légumes'), tLourd0=m0('lourd');
  const m1=(w,n=1)=>mot('01-soupeser',w,n), tSoup1=m1('soupèse'), tObjet1=m1('objet'), tMain1=m1('main'), tTire1=m1('tire'), tLourd1=m1('lourd');
  const m2=(w,n=1)=>mot('02-balance',w,n), tBal2=m2('balance'), tPlat2=m2('plateau'), tDesc2=m2('descend'), tLourd2=m2('lourd');
  const m3=(w,n=1)=>mot('03-pareil',w,n), tPlat3=m3('plateaux'), tHaut3=m3('hauteur'), tPareil3=m3('pareil');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBalQ1=mq1('balance'), tLourdQ1=mq1('lourd');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tDesc1r=mr1('descend'), tLourd1r=mr1('lourd');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBallonQ2=mq2('ballon'), tPommeQ2=mq2('pomme'), tLourdQ2=mq2('lourd');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tGros2r=mr2('gros'), tAir2r=mr2('d\'air'), tRien2r=mr2('rien'), tToujours2r=mr2('toujours');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSoupA=mA('soupèse'), tBalA=mA('balance'), tDescA=mA('descend'), tLourdA=mA('lourd',2);
  const finTitre=tTom0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tSoupA) ecrire(c,'je soupèse,',280,250,80*zoom(T,tSoupA,.4),CRAIE.jaune);
      if(T>=tBalA){ ecrire(c,'ou une balance :',280,380,56*zoom(T,tBalA,.4),CRAIE.blanc); balanceCal(c,830,560,.65,{penche:1,gauche:(c,x,y)=>melonLm10PE(c,x,y,62),droite:(c,x,y)=>pruneLm10PE(c,x,y,20)}); }
      if(T>=tDescA) ecrire(c,'le plateau qui descend',330,520,56*zoom(T,tDescA,.4),'#8ce99a');
      if(T>=tLourdA) ecrire(c,'porte le plus lourd',330,610,56*zoom(T,tLourdA,.4),'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le gros ballon et la petite pomme de terre */
      etalLm10PE(c,{bache:false}); const enR=T>=r2;
      if(!enR){ if(T>=tBallonQ2-.2) ballonLm10PE(c,130,520,130); if(T>=tPommeQ2-.2) pdtLm10PE(c,380,520,48);
        c.fillStyle='#a0522d'; c.fillRect(-60,520,540,22);
        if(T>=tLourdQ2) rondNombreE(c,'?',250,110,54,{z:zoom(T,tLourdQ2,.5),coul:ORANGE}); }
      else { const p=-douxE(entreE(T,tC2,tC2+.8));
        balanceCal(c,230,470,.62,{penche:p,gauche:(c,x,y)=>ballonLm10PE(c,x,y,90),droite:(c,x,y)=>pdtLm10PE(c,x,y,42)});
        if(T>=tAir2r) etiquetteME(c,'de l\'air',90,60,48,{z:zoom(T,tAir2r,.45),coul:'#1c7ed6'});
        if(T>=tToujours2r){ const z=zoom(T,tToujours2r,.4); ecrire(c,'le plus gros',230,510,44*z,ROSE); ecrire(c,'n\'est pas toujours',230,558,44*z,ROSE); ecrire(c,'le plus lourd !',230,606,44*z,ROSE); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : l'ananas en bas, la banane en haut */
      etalLm10PE(c,{bache:false}); const enR=T>=r1;
      if(T>=tBalQ1-.2){ if(enR&&T>=tA1){ lueurCP(c,210-180,470-205+105,120,1); }
        balanceCal(c,210,470,.62,{penche:1,gauche:(c,x,y)=>ananasLm10PE(c,x,y,52),droite:(c,x,y)=>bananeLm10PE(c,x,y,76)}); }
      if(!enR){ if(T>=tLourdQ1) rondNombreE(c,'?',210,80,54,{z:zoom(T,tLourdQ1,.5),coul:ORANGE}); }
      else { if(T>=tDesc1r) flecheBasLm10PE(c,30,402,70);
        if(T>=tLourd1r) etiquetteME(c,'le plus lourd',210,80,50,{z:zoom(T,tLourd1r,.45),coul:ROSE}); }
      tab.maj(); return; }

    if(T>=pa){ /* les plateaux à la même hauteur : pareil */
      etalLm10PE(c,{bache:false});
      balanceCal(c,528,600,1.25,{penche:0,gauche:(c,x,y)=>sacPommesLm10PE(c,x,y,105),droite:(c,x,y)=>sacPommesLm10PE(c,x,y,105)});
      if(T>=tHaut3){ c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(80,600-412+156); c.lineTo(80+896*entreE(T,tHaut3,tHaut3+.5),600-412+156); c.stroke(); c.setLineDash([]); }
      if(T>=tPareil3) etiquetteME(c,'pareil',528,90,68,{z:zoom(T,tPareil3,.45),coul:'#1c7ed6',lueur:1});
      tab.maj(); return; }

    if(T>=ba){ /* la balance : le plateau du melon descend franchement */
      etalLm10PE(c,{bache:false});
      const p=T>=tDesc2?douxE(entreE(T,tDesc2,tDesc2+.7)):0;
      balanceCal(c,528,600,1.25,{penche:p,gauche:(c,x,y)=>melonLm10PE(c,x,y,100),droite:(c,x,y)=>pruneLm10PE(c,x,y,30)});
      if(T>=tDesc2) flecheBasLm10PE(c,166,450,100);
      if(T>=tLourd2) etiquetteME(c,'le plus lourd',300,90,60,{z:zoom(T,tLourd2,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=so){ /* soupeser : un objet dans chaque main ; la main du melon descend */
      etalLm10PE(c,{bache:false});
      const dh=T>=tTire1?60*douxE(entreE(T,tTire1,tTire1+.6)):0;
      primeurLm10PE(c,528,690,1.9,{T,dh,gauche:T>=tObjet1?((c,x,y)=>melonLm10PE(c,x,y+40,50)):null,droite:T>=tObjet1?((c,x,y)=>pruneLm10PE(c,x,y+20,21)):null});
      if(T>=tTire1) flecheBasLm10PE(c,100,330,120);
      if(T>=tLourd1) etiquetteME(c,'le plus lourd',230,600,56,{z:zoom(T,tLourd1,.45),coul:ROSE});
      tab.maj(); return; }

    /* l'étal de Tom : la bâche, les cagettes, la balance */
    etalLm10PE(c);
    c.fillStyle='#a0522d'; c.fillRect(300,470,880,26); c.fillStyle='#6b3a10'; c.fillRect(320,496,24,150); c.fillRect(1130,496,24,150);
    [[420,'#e03131'],[600,'#fab005'],[780,'#82c91e'],[960,'#fd7e14']].forEach(([x,co],k)=>{ if(T>=(k<2?tFruits0:tLeg0)-.2){
      c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.fillRect(x-80,400,160,70); c.strokeRect(x-80,400,160,70);
      c.fillStyle=co; for(let i=0;i<5;i++){ c.beginPath(); c.arc(x-60+i*30,396,20,0,7); c.fill(); } } });
    balanceCal(c,690,400,.55,{penche:T>=tLourd0?.8:0,gauche:(c,x,y)=>melonLm10PE(c,x,y,40),droite:(c,x,y)=>pruneLm10PE(c,x,y,14)});
    primeurLm10PE(c,140,700,1.9,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Sur la balance,'),qa('qui est le plus lourd\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Un gros ballon,'),qb('ou une petite'),qb('pomme de terre\u00a0:'),qb('qui est le plus lourd\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse C\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['l\'ananas',tqa('A'),tqa('l\'ananas')],['la banane',tqa('B'),tqa('banane')],['pareil',tqa('C'),tqa('pareil')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A\u00a0!']],
      reponse:[ra('Le plateau de l\'ananas'),ra('descend\u00a0:'),ra('l\'ananas est'),ra('le plus lourd.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le ballon',tqb('A'),tqb('ballon',2)],['pareil',tqb('B'),tqb('pareil')],['la pomme de terre',tqb('C'),tqb('pomme',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C\u00a0!']],
      reponse:[rb('Le ballon est gros,'),rb('mais il est rempli'),rb('d\'air, et l\'air'),rb('ne pèse presque rien.'),rb('Le plus gros'),rb('n\'est pas toujours'),rb('le plus lourd\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-balance')-.3,'Le plateau<br>qui descend<br>porte le plus lourd');
  return { clips,FIN,titre:'La balance du primeur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,so,ba,pa,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('lmSoupQ2',T>=q2&&T<ap); document.documentElement.classList.toggle('lmSoupR2',T>=r2&&T<ap);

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
