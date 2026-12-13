/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — PAYSAGE 63 : « Le plan de la coffreuse » (micro ce2_angle_droit_codage), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-codage-angle-paysage.json.
   Romane, coffreuse (casque, gants, gilet) : moules de planches pour le béton, elle suit son plan.
   Petit carré = codage = l'angle est droit ; une information, pas besoin de vérifier ; un moule rectangle, 4 petits carrés.
   Q1 : moule d'un mur de pignon (5 coins), 2 coins du bas codés, la pointe du toit DROITE mais sans codage : A 2, B 5, C 3 → A.
   Q2 : un coin codé, faut-il vérifier à l'équerre ? A oui toujours, B seulement si penché, C non le codage le dit déjà → C.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Gp63P.
   ============================================================ */

function ecrireGp63P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Le chantier : ciel, terre battue, une pile de planches */
function chantierGp63PE(c){ c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#ced4da'; c.fillRect(-120,300,1300,60);
  c.fillStyle='#c9a36b'; c.fillRect(-120,360,1300,360); c.fillStyle='#b08968'; for(let i=0;i<24;i++){ c.beginPath(); c.arc(-100+(i*113)%1260,400+(i*61)%300,6,0,7); c.fill(); } }
/* Le plan papier, posé (x, y, w, h) */
function papierGp63PE(c,x,y,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.fillRect(x-16,y-16,w+32,h+32); }
  c.fillStyle='rgba(0,0,0,.22)'; c.fillRect(x+10,y+12,w,h); c.fillStyle='#e7f5ff'; c.fillRect(x,y,w,h);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=x+30;k<x+w;k+=30){ c.beginPath(); c.moveTo(k,y); c.lineTo(k,y+h); c.stroke(); } for(let k=y+30;k<y+h;k+=30){ c.beginPath(); c.moveTo(x,k); c.lineTo(x+w,k); c.stroke(); }
  c.strokeStyle='#1864ab'; c.lineWidth=3; c.strokeRect(x,y,w,h); }
/* Un moule de planches (coffrage) vu de face, en perspective légère */
function mouleGp63PE(c,x,y,w,h){ c.fillStyle='#a47148'; c.strokeStyle='#6b3e1f'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y); c.lineTo(x+w+60,y-50); c.lineTo(x+60,y-50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x+18,y-6); c.lineTo(x+w-18,y-6); c.lineTo(x+w+38,y-44); c.lineTo(x+74,y-44); c.closePath(); c.fill();
  c.fillStyle='#c08552'; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h); c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x,y+k*h/4); c.lineTo(x+w,y+k*h/4); c.stroke(); }
  c.fillStyle='#495057'; for(let k=0;k<4;k++) for(const xx of [x+14,x+w-14]){ c.beginPath(); c.arc(xx,y+h/8+k*h/4,4,0,7); c.fill(); } }
/* ROMANE, la coffreuse : casque jaune, gilet orange, gants, une natte */
function romaneGp63PE(c,x,yBas,s=1,{equerre=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-46,-60,40,60,8); c.roundRect(6,-60,40,60,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-240,34,184,8); c.roundRect(6,-240,34,184,8); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-58,-430,116,200,26); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-56,-420,40,186,10); c.roundRect(16,-420,40,186,10); c.fill(); c.fillStyle='#e9ecef'; c.fillRect(-56,-330,112,12);
  c.strokeStyle='#e9ecef'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-405); c.lineTo(-80,-290); c.moveTo(50,-405); c.lineTo(84,-300); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(-80,-284,18,0,7); c.arc(84,-294,18,0,7); c.fill();
  if(equerre){ c.save(); c.translate(84,-294); c.fillStyle='rgba(165,216,255,.8)'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(120,0); c.lineTo(0,-90); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle='#3b2416'; c.beginPath(); c.roundRect(28,-470,22,110,10); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-508,46,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(-58,-512,116,14,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-488,5,0,7); c.arc(14,-488,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['codage-angle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.14,'01-carre':7.575,'02-message':7.665,'03-compter':7.47,'04-question':12.795,'04b-reponse':13.735,
    '05-question':18.435,'05b-reponse':11.54,'06-appris':8.555,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-carre':1.2,'02-message':1.2,'03-compter':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,me,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;line-height:1.08;} body.q2Gp63P #carte .choix{font-size:44px!important;} #carte .q{font-size:44px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRomane0=m0('Romane'), tCoff0=m0('coffreuse'), tMoules0=m0('moules'), tBeton0=m0('béton'), tPlan0=m0('plan');
  const m1=(w,k=1)=>mot('01-carre',w,k), tPlan1=m1('plan'), tCarre1=m1('carré'), tCodage1=m1('codage'), tDroit1=m1('droit');
  const m2=(w,k=1)=>mot('02-message',w,k), tQuestion2=m2('question'), tInfo2=m2('information'), tPas2=m2('Pas'), tVerifier2=m2('vérifier');
  const m3=(w,k=1)=>mot('03-compter',w,k), tMoule3=m3('moule'), tUn3=m3('un',2), tDeux3=m3('deux'), tTrois3=m3('trois'), tQuatre3=m3('quatre'), tQuatre3b=m3('Quatre',2), tCodes3=m3('codés');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCodesQ=mq1('codés');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tCarresR=mr1('carrés'), tUnR=mr1('un'), tDeuxR=mr1('deux'), tPointeR=mr1('pointe'), tDroiteR=mr1('droite'), tCodageR=mr1('codage'), tPasR=mr1('pas',2), tCinqR=mr1('cinq'), tCoinsR=mr1('coins');
  const mq2=(w,k=1)=>mot('05-question',w,k), tCarreQ=mq2('carré'), tEquerreQ=mq2("l'équerre");
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tCarreR=mr2('carré'), tSureR=mr2('sûre'), tPiegeR=mr2('piège'), tPencheR=mr2('penché'), tSuffitR=mr2('suffit');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCarreA=mA('carré'), tInfoA=mA('information'), tCompteA=mA('compte');
  const finTitre=tRomane0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const BLEU_PLAN='#1864ab';
  /* un coin codé du plan (01, 02) */
  const coinPlan=(c,S,t=60,{lueur=0,u=1}={})=>{ c.strokeStyle=BLEU_PLAN; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(S[0]+420,S[1]); c.lineTo(S[0],S[1]); c.lineTo(S[0],S[1]-330); c.stroke();
    codeFA(c,S,[S[0]+100,S[1]],[S[0],S[1]-100],{t,lw:7,lueur,u}); };
  const pts=r=>r.map(p=>[p[0],p[1]]);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCarreA) ecrireGp63P(c,'petit carré = angle droit',528,250,72,J,1150);
      if(T>=tInfoA) ecrireGp63P(c,'une information',528,400,74,B,1100);
      if(T>=tCompteA) ecrireGp63P(c,'je compte seulement les codages',528,550,64,OR,1160);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=co){ /* 03 : un moule rectangle, un petit carré dans chaque coin */
      papierGp63PE(c,60,110,880,560);
      const R=rectPtsFA(200,220,600,340); figureFA(c,R,{coul:'rgba(165,216,255,.35)',trait:BLEU_PLAN,lw:10,ombre:false});
      const ts=[tUn3,tDeux3,tTrois3,tQuatre3];
      R.forEach((S,i)=>{ codeFA(c,S,R[(i+1)%4],R[(i+3)%4],{t:50,lw:7,lueur:T>=ts[i]&&T<tQuatre3b?1:0});
        if(T>=ts[i]){ const dx=S[0]<500?-48:48, dy=S[1]<400?-44:44; rondNombreE(c,String(i+1),S[0]+dx,S[1]+dy,34,{z:zoom(T,ts[i],.5),coul:'#ffd43b'}); } });
      if(T>=tQuatre3b) etiquetteME(c,'4 angles droits codés',500,390,44,{z:zoom(T,tQuatre3b,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    if(T>=me){ /* 02 : une information, pas besoin de vérifier */
      papierGp63PE(c,60,110,880,560); coinPlan(c,[190,600],60,{lueur:T>=tInfo2&&T<tPas2?1:0});
      if(T>=tQuestion2&&T<tInfo2) etiquetteME(c,`pas une question`,600,200,52,{z:zoom(T,tQuestion2,.45),coul:ROUGE});
      if(T>=tInfo2) etiquetteME(c,'le codage : une information',585,200,46,{z:zoom(T,tInfo2,.45),coul:VERT,lueur:1});
      if(T>=tPas2){ equerreFA(c,640,580,{a:0,sens:1,L1:240,L2:160,z:zoom(T,tPas2,.5)}); }
      if(T>=tVerifier2){ marqueFA(c,720,520,false,{s:70,u:entreE(T,tVerifier2,tVerifier2+.4)}); etiquetteME(c,'pas besoin de vérifier',600,360,54,{z:zoom(T,tVerifier2,.45),coul:BLEU}); }
      tab.maj(); return; }
    if(T>=ca){ /* 01 : le petit carré dans un coin = un codage */
      papierGp63PE(c,60,110,880,560); coinPlan(c,[190,600],60,{lueur:T>=tCarre1&&T<tCodage1+1?1:0,u:entreE(T,tCarre1-.4,tCarre1+.2)});
      if(T>=tCodage1) etiquetteME(c,'un codage',660,240,60,{z:zoom(T,tCodage1,.45),coul:BLEU});
      if(T>=tDroit1) etiquetteME(c,'petit carré = angle droit',650,420,58,{z:zoom(T,tDroit1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    /* l'accroche : le chantier, Romane, le moule, le plan sur la palette */
    chantierGp63PE(c); mouleGp63PE(c,560,430,400,150);
    c.fillStyle='#b08968'; c.fillRect(30,600,300,40); papierGp63PE(c,50,520,260,90,{lueur:T>=tPlan0?1:0});
    romaneGp63PE(c,420,712,.92);
    if(T>=tRomane0) etiquetteME(c,'Romane',420,90,62,{z:zoom(T,tRomane0,.45),coul:BLEU});
    if(T>=tCoff0) etiquetteME(c,'coffreuse',820,110,62,{z:zoom(T,tCoff0,.45),coul:ORANGE});
    if(T>=tMoules0) etiquetteME(c,'un moule',760,260,52,{z:zoom(T,tMoules0,.45),coul:'#5c4033'});
    if(T>=tPlan0) etiquetteME(c,'le plan',180,440,52,{z:zoom(T,tPlan0,.45),coul:BLEU});
    tab.maj();
  }
  /* Q1 : le moule d'un mur de pignon, 5 coins ; les 2 du bas codés ; la pointe DROITE (45° de chaque côté) sans codage */
  const MAI=[[-80,640],[400,640],[400,420],[160,180],[-80,420]];
  function question1(c,T){ const enR=T>=r1; papierGp63PE(c,-100,130,600,560);
    figureFA(c,MAI,{coul:'rgba(165,216,255,.35)',trait:BLEU_PLAN,lw:10,ombre:false,lueurSommets:{}});
    if(enR&&T>=tCoinsR) MAI.forEach(([x,y])=>halo_FA(c,x,y,40,1));
    codeFA(c,MAI[0],MAI[1],MAI[4],{t:56,lw:7,lueur:enR&&T>=tCarresR&&T<tPointeR?1:0}); codeFA(c,MAI[1],MAI[2],MAI[0],{t:56,lw:7,lueur:enR&&T>=tCarresR&&T<tPointeR?1:0});
    if(!enR){ romaneGp63PE(c,450,670,.34); if(T>=tCodesQ) rondNombreE(c,'?',160,470,46,{z:zoom(T,tCodesQ,.5),coul:ORANGE}); return; }
    if(T>=tUnR) rondNombreE(c,'1',10,550,38,{z:zoom(T,tUnR,.5),coul:'#ffd43b'});
    if(T>=tDeuxR) rondNombreE(c,'2',310,550,38,{z:zoom(T,tDeuxR,.5),coul:'#ffd43b'});
    if(T>=tPointeR&&T<tCinqR){ halo_FA(c,160,180,50,1); if(T>=tCodageR){ ecrireGp63P(c,'la pointe : pas de petit carré',205,40,40,RG,600); ecrireGp63P(c,'on ne compte pas',205,94,44,RG,600); } }
    if(T>=tCinqR) ecrireGp63P(c,`✗ 5${NBSP}: tous les coins`,205,60,50,RG,600);
  }
  /* Q2 : un coin codé, Romane et son équerre → C, le codage le dit déjà */
  function question2(c,T){ const enR=T>=r2; papierGp63PE(c,-100,160,600,470);
    const S=[-20,580]; c.strokeStyle=BLEU_PLAN; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(S[0]+380,S[1]); c.lineTo(...S); c.lineTo(S[0],S[1]-360); c.stroke();
    codeFA(c,S,[S[0]+100,S[1]],[S[0],S[1]-100],{t:70,lw:7,lueur:(!enR&&T>=tCarreQ)||(enR&&T>=tCarreR&&T<tPiegeR)?.6+.4*Math.sin(T*8):0});
    if(!enR){ romaneGp63PE(c,410,612,.36,{equerre:T>=tEquerreQ}); return; }
    if(T>=tSureR&&T<tPencheR) ecrireGp63P(c,'une information sûre',205,80,54,OK,600);
    if(T>=tPencheR) ecrireGp63P(c,'✗ B : penché ou pas,',205,55,50,RG,600);
    if(T>=tSuffitR) ecrireGp63P(c,'le codage suffit',205,115,52,OK,600);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Sur ce plan,'),qa("combien d'angles droits"),qa(`sont codés${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Romane'); const phrase2=[qb('Romane doit-elle'),qb('le vérifier'),qb(`à l'équerre${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const rep1=[phraseE('2 petits carrés',[tDeuxR,tDeuxR,tDeuxR])];
  const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`); rb.jusque("c'est"); const rep2=[rb(`c'est une`),rb('information sûre.')];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['2',tqa('A'),tqa('deux')],['5',tqa('B'),tqa('cinq')],['3',tqa('C'),tqa('trois')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['oui, toujours',tqb('A'),tqb('toujours')],["seulement si<br>c'est penché",tqb('B'),tqb('penché')],['non, le codage<br>le dit déjà',tqb('C'),tqb('déjà')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDroit1+.8,`Le codage<br>de l'angle droit`);
  return { clips,FIN,titre:'Le plan de la coffreuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,me,co,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const cl=document.body&&document.body.classList; if(cl&&cl.toggle) cl.toggle('q2Gp63P',T>=q2&&T<ap);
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
