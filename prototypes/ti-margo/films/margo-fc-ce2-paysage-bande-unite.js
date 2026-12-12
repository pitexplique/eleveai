/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 35 : « Les lanières du maroquinier » (micro ce2_fraction_bande_unite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-bande-unite-paysage.json.
   Gaspard, maroquinier, mesure ses lanières avec une bande de carton : la bande unité (1 u). Pliée en 4 : chaque part = 1/4 u ; une lanière couvre 3 parts = 3/4 u.
   Q1 : bande en 3, lanière sur 2 parts ; A 2/3 u, B 1/3 u, C 2/4 u → A (1/3 = la part non couverte).
   Q2 : 1/2 u avec une bande pliée en 6 ; combien de parts ? A 2, B 3, C 1 → B (3/6 = 1/2 ; une part = 1/6).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fc35P).
   ============================================================ */

/* Une fraction empilée pour la carte (HTML), suivie de « u » */
function fracFc35P(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>&nbsp;u`; }
/* La BANDE UNITÉ en carton : de x0 à x1, centre y, hauteur h ; n parts égales (plis en pointillés) ; lueur(i) */
function bandeFc35PE(c,x0,x1,y,h,n,{lueur=()=>0,plis=1,z=1}={}){ if(z<=0) return; const l=(x1-x0)/n;
  for(let i=0;i<n;i++){ const lu=lueur(i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${.7*lu})`; c.fillRect(x0+i*l-4,y-h/2-14,l+8,h+28); } }
  c.fillStyle='#e8c07d'; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,8); c.fill(); c.strokeStyle='#7a4a1d'; c.lineWidth=6; c.stroke();
  if(plis>0&&n>1){ c.lineWidth=5; c.setLineDash([14,10]); for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*l,y-h/2); c.lineTo(x0+i*l,y-h/2+h*Math.min(1,plis)); c.stroke(); } c.setLineDash([]); } }
/* Une LANIÈRE de cuir : de x0 à x1, centre y, épaisseur h, coutures claires */
function laniereFc35PE(c,x0,x1,y,h=46,{z=1}={}){ if(z<=0) return; const k=Math.min(1,z), x1b=x0+(x1-x0)*k;
  c.fillStyle='#8b4513'; c.beginPath(); c.roundRect(x0,y-h/2,x1b-x0,h,10); c.fill(); c.strokeStyle='#5c2d0c'; c.lineWidth=4; c.stroke();
  c.strokeStyle='#f4d6a0'; c.lineWidth=3; c.setLineDash([10,8]); c.beginPath(); c.moveTo(x0+10,y-h/2+9); c.lineTo(x1b-10,y-h/2+9); c.moveTo(x0+10,y+h/2-9); c.lineTo(x1b-10,y+h/2-9); c.stroke(); c.setLineDash([]); }
/* Des pointillés qui descendent des bords de la lanière vers la bande */
function reperesFc35PE(c,xs,y0,y1){ c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.setLineDash([10,10]); xs.forEach(x=>{ c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); }); c.setLineDash([]); }
/* « a/b u » : une fraction empilée suivie de « u » */
function fracUFc35PE(c,T,a,b,x,y,t,t0,coulNum){ if(T<t0) return; const z=zoom(T,t0,.4); fractionE(c,a,b,x,y,t,{coulNum,coulDen:CRAIE.jaune,z}); ecrire(c,'u',x+t*.95,y+4,t*1.05,CRAIE.blanc); }
/* Une lettre de choix dans un rond */
function lettreFc35PE(c,L,x,y,{lueur=0}={}){ c.fillStyle=lueur?'#ffd43b':'#f5a50a'; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,46,'#212529'); }
/* GASPARD, le maroquinier, debout : chemise bleue, tablier de cuir, un tranchet à la main */
function gaspardFc35PE(c,x,yBas,s=1,{coupe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-42,-220,36,220,12); c.roundRect(6,-220,36,220,12); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-54,-24,52,26,8); c.roundRect(4,-24,56,26,8); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-58,-430,116,240,30); c.fill();
  /* le tablier de cuir */
  c.fillStyle='#8b4513'; c.beginPath(); c.roundRect(-50,-380,100,250,12); c.fill(); c.strokeStyle='#5c2d0c'; c.lineWidth=4; c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(-30,-270,60,40,6); c.fill(); c.stroke();
  const a=Math.sin(coupe*Math.PI*2)*14;
  c.strokeStyle='#4dabf7'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-410); c.lineTo(-110,-300+a); c.moveTo(46,-410); c.lineTo(-30,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-114,-294+a,17,0,7); c.arc(-34,-294,17,0,7); c.fill();
  /* le tranchet */
  c.fillStyle='#5c3a1a'; c.fillRect(-124,-300+a,14,40); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-126,-300+a); c.lineTo(-108,-300+a); c.lineTo(-117,-330+a); c.closePath(); c.fill();
  /* tête */
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,40,0,7); c.fill();
  c.fillStyle='#6b4226'; c.beginPath(); c.arc(0,-506,42,Math.PI,0); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-496,5,0,7); c.arc(13,-496,5,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-480,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier : mur, étagère de sacs et de ceintures, établi */
function atelierFc35PE(c){ c.fillStyle='#fff4e6'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#a5681f'; c.fillRect(-100,170,720,16);
  [['#8b4513',-40],['#c2255c',110],['#a0522d',260]].forEach(([k,x])=>{ c.fillStyle=k; c.beginPath(); c.moveTo(x,170); c.lineTo(x+20,80); c.lineTo(x+110,80); c.lineTo(x+130,170); c.closePath(); c.fill();
    c.strokeStyle=k; c.lineWidth=8; c.beginPath(); c.arc(x+65,80,30,Math.PI,0); c.stroke(); });
  for(let i=0;i<4;i++){ c.fillStyle=['#5c2d0c','#212529','#8b4513','#495057'][i]; c.fillRect(440+i*40,40,16,130); c.fillStyle='#ced4da'; c.fillRect(436+i*40,150,24,18); }
  c.fillStyle='#8a5a2b'; c.fillRect(-100,470,820,40); c.fillRect(-80,510,30,220); c.fillRect(670,510,30,220); }

FILMS['bande-unite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.42,'01-unite':4.39,'02-plier':5.675,'03-mesurer':4.725,'04-question':13.785,'04b-reponse':10.415,
    '05-question':18.185,'05b-reponse':10.32,'06-appris':6.52,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-unite':1.0,'02-plier':1.0,'03-mesurer':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,un,pl,me,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:56px!important;min-height:104px;} #carte .q{font-size:44px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1.15em;padding:4px 0;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tGaspard0=m0('Gaspard'), tMaroquinier0=m0('maroquinier'), tCoupe0=m0('coupe'), tBande0=m0('bande'), tUnite0=m0('unité');
  const m1=(w,k=1)=>mot('01-unite',w,k), tBande1=m1('bande'), tUnite1=m1('unité',2);
  const m2=(w,k=1)=>mot('02-plier',w,k), tPlie2=m2('plie'), tEgales2=m2('égales'), tChaque2=m2('Chaque'), tQuart2=m2('quart');
  const m3=(w,k=1)=>mot('03-mesurer',w,k), tLaniere3=m3('lanière'), tTrois3=m3('trois'), tQuarts3=m3('quarts');
  const mq1=(w,k=1)=>mot('04-question',w,k), tLaniereQ=mq1('lanière');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tTroisR=mr1('Trois'), tCouvreR=mr1('couvre'), tDeuxR=mr1('deux',2), tTiersR=mr1('tiers'), tUnR=mr1('Un'), tTiers2R=mr1('tiers',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tDemiQ=mq2('demi'), tSixQ=mq2('six'), tCombienQ=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tMoitieR=mr2('moitié'), tTrois2R=mr2('trois'), tSixiemesR=mr2('sixièmes'), tEgaleR=mr2('égale'), tDemiR=mr2('demi'),
    tSeuleR=mr2('seule'), tSixiemeR=mr2('sixième');
  const mA=(w,k=1)=>mot('06-appris',w,k), tVautA=mA('vaut'), tPlieA=mA('plie'), tCompteA=mA('compte');
  const finTitre=tGaspard0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLc='#74c0fc';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tVautA){ ecrire(c,'la bande unité',430,150,70*Math.min(1.05,zoom(T,tVautA,.4)),J); ecrire(c,'= 1',730,152,74,B,'left'); }
      if(T>=tPlieA) ecrire(c,'je la plie en parts égales,',500,320,64*Math.min(1.05,zoom(T,tPlieA,.4)),OK);
      if(T>=tCompteA) ecrire(c,'je compte les parts couvertes.',500,460,62*Math.min(1.05,zoom(T,tCompteA,.4)),B);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=me){ /* 03 : une lanière couvre 3 parts : 3/4 u */
      const x0=100, x1=900, l=(x1-x0)/4;
      bandeFc35PE(c,x0,x1,210,130,4,{lueur:(i)=>T>=tTrois3&&i<3?.85:0});
      laniereFc35PE(c,x0,x0+3*l,370,56,{z:T>=tLaniere3?(T-tLaniere3)/.6:0});
      if(T>=tLaniere3+.6) reperesFc35PE(c,[x0,x0+3*l],275,342);
      fracUFc35PE(c,T,3,4,x0+1.5*l-30,550,80,tQuarts3,OK);
      tab.maj(); return; }
    if(T>=un){ /* 01-02 : la bande, une unité ; pliée en 4 : chaque part = 1/4 u */
      const x0=100, x1=900, l=(x1-x0)/4, pli=T>=pl&&T>=tPlie2;
      bandeFc35PE(c,x0,x1,240,150,pli?4:1,{plis:pli?Math.min(1,(T-tPlie2)/.7):0,lueur:(i)=>T>=tChaque2&&i===0?.9:0,z:zoom(T,un,.4)});
      if(T<pl&&T>=tUnite1){ ecrire(c,'1',430,520,110*Math.min(1.05,zoom(T,tUnite1,.4)),J); ecrire(c,'u',530,526,100,B); }
      if(T>=pl&&T>=tEgales2) etiquetteME(c,'4 parts égales',500,80,58,{z:zoom(T,tEgales2,.45),coul:BLEU});
      if(T>=pl) fracUFc35PE(c,T,1,4,x0+l/2-30,520,76,tQuart2,BLc);
      tab.maj(); return; }
    /* l'accroche : l'atelier, Gaspard ; sur l'établi, la bande de carton */
    atelierFc35PE(c);
    laniereFc35PE(c,40,520,440,40);
    bandeFc35PE(c,40,560,380,70,1,{lueur:()=>T>=tUnite0?.8:0,plis:0});
    gaspardFc35PE(c,880,720,1.05,{coupe:T>=tCoupe0?T*1.2:0});
    if(T>=tGaspard0) etiquetteME(c,'Gaspard',300,560,60,{z:zoom(T,tGaspard0,.45),coul:BLEU});
    if(T>=tMaroquinier0) etiquetteME(c,'maroquinier',300,660,56,{z:zoom(T,tMaroquinier0,.45),coul:ORANGE});
    if(T>=tUnite0) etiquetteME(c,'bande unité',300,290,56,{z:zoom(T,tUnite0,.45),coul:VERT,lueur:1});
    tab.maj();
  }
  /* Q1 : bande en 3, lanière sur 2 parts ; réponse 2/3 u, la part non couverte = 1/3 */
  function question1(c,T){ const enR=T>=r1, x0=enR?40:90, x1=enR?470:490, l=(x1-x0)/3;
    if(enR&&T>=tTroisR) etiquetteME(c,'3 parts égales',x0+1.5*l,70,46,{z:zoom(T,tTroisR,.45),coul:BLEU});
    bandeFc35PE(c,x0,x1,220,130,3,{lueur:(i)=>enR&&T>=tCouvreR&&T<tUnR&&i<2?.85:(enR&&T>=tUnR&&i===2?.8:0)});
    if(T>=tLaniereQ||enR){ laniereFc35PE(c,x0,x0+2*l,380,56,{z:enR?1:(T-tLaniereQ)/.6}); if(enR||T>=tLaniereQ+.6) reperesFc35PE(c,[x0,x0+2*l],285,352); }
    if(enR){ fracUFc35PE(c,T,2,3,x0+l-30,560,66,tDeuxR,OK);
      if(T>=tUnR) fractionE(c,1,3,x0+2.5*l,560,56,{coulNum:RG,coulDen:J,z:zoom(T,tUnR,.4)}); }
  }
  /* Q2 : « 1/2 u » demandé ; bande pliée en 6 ; réponse : 3 parts sur 6, 3/6 = 1/2 ; une seule part = 1/6 */
  function question2(c,T){ const enR=T>=r2, x0=enR?40:90, x1=enR?470:490, l=(x1-x0)/6;
    if(T>=tDemiQ){ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x0+40,10,250,140,18); c.fill(); c.stroke();
      fractionE(c,1,2,x0+125,80,50,{coul:'#212529',coulNum:'#c92a2a',z:zoom(T,tDemiQ,.4)}); ecrire(c,'u',x0+200,84,56,'#212529'); }
    if(T>=tSixQ||enR) bandeFc35PE(c,x0,x1,250,120,6,{z:enR?1:zoom(T,tSixQ,.4),
      lueur:(i)=>enR&&T>=tTrois2R&&T<tSeuleR&&i<3?.85:(enR&&T>=tSeuleR&&i===5?.9:0)});
    if(enR){
      if(T>=tTrois2R){ laniereFc35PE(c,x0,x0+3*l,400,56,{z:(T-tTrois2R)/.6}); reperesFc35PE(c,[x0+3*l],318,372); }
      if(T>=tMoitieR&&T<tTrois2R+.3){ const u=Math.min(1,(T-tMoitieR)/.4); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([18,10]); c.beginPath(); c.moveTo(x0+3*l,170); c.lineTo(x0+3*l,170+170*u); c.stroke(); c.setLineDash([]); }
      if(T>=tSixiemesR) fractionE(c,3,6,x0+90,590,60,{coulNum:OK,coulDen:J,z:zoom(T,tSixiemesR,.4)});
      if(T>=tEgaleR) ecrire(c,'=',x0+190,594,64,B);
      if(T>=tDemiR) fractionE(c,1,2,x0+290,590,60,{coulNum:OK,coulDen:J,z:zoom(T,tDemiR,.4)});
      if(T>=tSixiemeR) fractionE(c,1,6,x0+5.5*l,420,44,{coulNum:RG,coulDen:J,z:zoom(T,tSixiemeR,.4)}); }
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien mesure'),qa(`cette lanière${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Gaspard veut'),qb("une lanière d'un demi"),qb("d'unité. Sa bande"),qb('est pliée en six.'),qb('Combien de parts'),qb('la lanière'),qb(`doit-elle couvrir${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracFc35P(2,3),tqa('A'),tqa('deux')],[fracFc35P(1,3),tqa('B'),tqa('un')],[fracFc35P(2,4),tqa('C'),tqa('deux',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('deux tiers',[tDeuxR,tTiersR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['3',tqb('B'),tqb('trois')],['1',tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('trois parts',[tTrois2R,mr2('parts',2)])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuarts3+.8,'La bande<br>unité');
  return { clips,FIN,titre:'Les lanières du maroquinier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,un,pl,me,q1,r1,q2,r2,ap,f],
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
