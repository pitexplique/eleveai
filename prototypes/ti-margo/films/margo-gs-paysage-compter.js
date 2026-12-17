/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 01 : « Les fruits de la marchande » (notion « Voir et compter jusqu'à 10 »,
   micros gs_quantite_denombrer, enumerer, voir, doigts), 15/12/2026. Voix (« go » du 15/12) : manim/voix/margo-gs-compter-paysage.json.
   Lucie, marchande de fruits. Compter 6 citrons en les poussant dans le panier ; le dernier nombre dit ; ne pas oublier ni recompter.
   Q1 : 5 melons (2 gros, 3 petits) → C (5) ; A 4 = un oublié, B 6 = un compté deux fois.
   Le dé (4 en carré, 5 = le carré et une au milieu) ; les doigts (une main = 5, et encore un = 6).
   Q2 : la cliente montre une main et deux doigts → A (7). Compte à rebours 10 s (plan GS). Rien à lire sauf les chiffres.
   GRANDS DESSINS (16/12 au soir) : caméra rapprochée pendant les questions (visible : x de -95 à 730).
   ============================================================ */

FILMS['compter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.865,'01-compter':22.205,'02-dernier':7.02,'03-oubli':11.335,'04-question':17.95,'04b-reponse':26.795,
    '05-de':12.88,'06-doigts':9.8,'07-question':18.94,'07b-reponse':17.54,'08-appris':14.8,'09-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compter':1.2,'02-dernier':1.2,'03-oubli':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-de':1.2,'06-doigts':1.4,'07-question':10.4,'07b-reponse':1.4,'08-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,cpt,der,oub,q1,r1,de,dg,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['09-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const NB=['un','deux','trois','quatre','cinq','six'];
  const m0=(w,k=1)=>mot('00-accroche',w,k), tMarche0=m0('marché'), tLucie0=m0('Lucie'), tMarchande0=m0('marchande'), tCompter0=m0('compter');
  const m1=(w,k=1)=>mot('01-compter',w,k), tCitrons1=m1('citrons'), tTouche1=m1('touche'), tPanier1=m1('panier');
  const dits1=NB.map((w,k)=>k===0?m1('un'):m1(w)), touch1=dits1.map((t,k)=>k===0?t-.55:m1('encore',k));
  const m2=(w,k=1)=>mot('02-dernier',w,k), tSix2=m2('six'), tSixB2=m2('six',2);
  const m3=(w,k=1)=>mot('03-oubli',w,k), tOublie3=m3("j'oublie"), tDeux3=m3('deux'), tAlors3=m3('Alors'), tPousse3=m3('pousse');
  const mq1=(w,k=1)=>mot('04-question',w,k), tMelonsQ1=mq1('melons'), tGrosQ1=mq1('gros'), tCombienQ1=mq1('Combien'), tMontreQ1=mq1('Montre-le');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tGros1=mr1('gros'), tQuatreB1=mr1('quatre',2), tSix1=mr1('six');
  const dits4=NB.slice(0,5).map((w,k)=>k===0?mr1('un'):mr1(w)), touch4=dits4.map((t,k)=>k===0?t-.55:mr1('encore',k)), tCinqF1=mr1('cinq',2);
  const md=(w,k=1)=>mot('05-de',w,k), tPeches5=md('pêches'), tDe5=md('dé'), tQuatre5=md('quatre'), tCarre5=md('carré'), tCinq5=md('cinq'), tCarreB5=md('carré',2), tMilieu5=md('milieu');
  const mg=(w,k=1)=>mot('06-doigts',w,k), tMain6=mg('main'), tCinq6=mg('cinq'), tMainB6=mg('main',2), tDoigt6=mg('doigt'), tSix6=mg('six');
  const mq2=(w,k=1)=>mot('07-question',w,k), tCliente2=mq2('cliente'), tAbricots2=mq2('abricots'), tMontre2=mq2('montre'), tCombien2=mq2('Combien'), tMontreLe2=mq2('Montre-le');
  const mr2=(w,k=1)=>mot('07b-reponse',w,k), tA2=mr2('A'), tCinqR2=mr2('cinq'), tSixR2=mr2('six'), tSeptR2=mr2('sept'), tAbricotsR2=mr2('abricots');
  const mA=(w,k=1)=>mot('08-appris',w,k), tToucheA=mA('touche'), tDernierA=mA('dernier'), tDeA=mA('dé'), tDoigtsA=mA('doigts');
  const finTitre=tMarche0-.1;
  const ROSE='#c2255c';

  /* 01 : six citrons en vrac sur l'étal, de tailles différentes, comptés de gauche à droite ; le panier ; les places dans le panier */
  const ZM=(c,cx,cy,k)=>{ c.translate(528,360); c.scale(k,k); c.translate(-cx,-cy); };
  const CIT=[[80,575,58],[180,400,70],[285,580,72],[385,400,58],[490,580,62],[580,410,66]];
  const PAN={x:856,y:660,w:376}, DANS=[[746,444],[856,434],[966,444],[801,350],[911,350],[856,262]], BUL1=[856,98];
  /* les deux rangées de citrons sont dans une grande cagette penchée vers nous (rien ne flotte) */
  const citronsCompte=(c,T,{touch,dits,lueur=0})=>{ const n=nbDitGS(T,dits); cagetteGS(c,328,640,656,326);
    CIT.forEach(([x,y,r],i)=>{ const {u,main}=trajetGS(T,i,touch,dits); if(u>0) return;
      citronCe2E(c,x,y,r); if(main) mainToucheGS(c,x,y-r*.3,1.25); });
    panierE(c,PAN.x,PAN.y,PAN.w);
    CIT.forEach(([x,y,r],i)=>{ const {u}=trajetGS(T,i,touch,dits), [tx,ty]=DANS[i]; if(u<=0) return;
      const [px,py]=sautE([x,y],[tx,ty],u,130); citronCe2E(c,px,py,Math.min(r,52),{lueur}); });
    return n; };
  const anneauGS=(c,x,y,r)=>{ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.setLineDash([]); };
  const deuxMainsGS=(c,x,y,s)=>{ mainToucheGS(c,x-14,y,s); c.save(); c.translate(2*x,0); c.scale(-1,1); mainToucheGS(c,x-14,y,s); c.restore(); };

  /* Q1 : cinq melons en vrac (deux gros), comptés de gauche à droite, montés dans la cagette du haut */
  const MEL=[[-20,612,52],[151,590,78],[324,610,54],[468,612,52],[626,600,66]], HAUT=312;

  /* le melon de ce film : vert pâle, côtes fines qui restent dans le contour (remplace melonGS ici seulement) */
  function melonGS(c,x,y,r,{lueur=0,alpha=1}={}){ c.save(); c.globalAlpha=alpha;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
    c.fillStyle='#e6e3b3'; c.strokeStyle='#7d8a45'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,r*1.12,r,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#a5b06a'; c.lineWidth=Math.max(2,r*.05); for(const k of [.26,.54,.8]){ c.beginPath(); c.ellipse(x,y,r*1.12*k,r*.95,0,0,7); c.stroke(); }
    c.fillStyle='#7d8a45'; c.fillRect(x-3,y-r-9,6,11); c.restore(); }
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois dessins, sans texte */
      marcheGS(c,{auvent:false,yEtal:660});
      if(T<tDernierA-.5){ citronCe2E(c,528,530,150); if(T>=tToucheA-.3) mainToucheGS(c,528,470,2); }
      else if(T<tDeA-.5){ panierE(c,370,660,480); [[230,390],[370,378],[510,390],[300,278],[440,278],[370,168]].forEach(([x,y])=>citronCe2E(c,x,y,66)); bulleNbGS(c,840,330,6,{r:150,z:Math.min(1.08,zoom(T,tDernierA-.5,.45)),lueur:1}); }
      else { deCal(c,290,468,380,4,{z:zoom(T,tDeA-.5,.45)}); if(T>=tDoigtsA) mainLeveeE(c,780,640,3.3,5,'#4dabf7',{lueur:.5}); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=dg){ /* 06 : une main entière = 5 ; une main et encore un doigt = 6 */
      marcheGS(c,{auvent:true,yEtal:680});
      mainLeveeE(c,360,690,2.9,5,'#2f9e44',{lueur:T>=tCinq6&&T<tMainB6?.6:0});
      if(T>=tMainB6) mainLeveeE(c,640,690,2.9,1,'#2f9e44',{droite:false,lueur:T>=tDoigt6?.6:0});
      const n=T>=tSix6?6:(T>=tCinq6?5:0);
      if(n) bulleNbGS(c,900,190,n,{r:90,z:zoom(T,n===6?tSix6:tCinq6,.45)});
      tab.maj(); return; }
    if(T>=de){ /* 05 : les pêches rangées comme sur un dé */
      marcheGS(c,{auvent:true,yEtal:640});
      const cinq=T>=tCinq5, cx=280, cy=420, e=128;
      cagetteGS(c,cx,640,520,440);
      if(T>=tPeches5){ const P=[[-1,-1],[1,-1],[-1,1],[1,1]]; if(cinq) P.push([0,0]);
        P.forEach(([i,j],k)=>pecheGS(c,cx+i*e,cy+j*e,74,{lueur:(k<4&&((T>=tCarre5&&T<tCinq5)||(T>=tCarreB5&&T<tMilieu5)))||(k===4&&T>=tMilieu5)?1:0})); }
      if(T>=tDe5) deCal(c,740,493,290,cinq?5:4,{z:zoom(T,cinq?tCinq5:tDe5,.45)});
      const n=cinq?5:(T>=tQuatre5?4:0);
      if(n) bulleNbGS(c,950,190,n,{r:86,z:zoom(T,cinq?tCinq5:tQuatre5,.45)});
      tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=oub){ /* 03 : oublier un citron, en toucher un deux fois ; puis on pousse */
      marcheGS(c,{auvent:false,yEtal:640});
      if(T<tAlors3){
        panierE(c,390,650,380); [[278,436],[390,426],[502,436]].forEach(([x,y])=>citronCe2E(c,x,y,54)); citronCe2E(c,96,592,62); if(T>=tOublie3) anneauGS(c,96,592,88);
        if(T>=tDeux3){ citronCe2E(c,830,560,104); deuxMainsGS(c,830,500,1.7); anneauGS(c,830,560,134); }
      } else { /* chaque citron compté part dans le panier : on ne le compte plus */
        panierE(c,800,650,400); [[684,426],[800,416],[916,426]].forEach(([x,y])=>citronCe2E(c,x,y,55));
        const u=douxE(entreE(T,tPousse3,tPousse3+1.2)), [px,py]=sautE([440,594],[800,322],u,140);
        [[88,592,62],[260,582,74]].forEach(([x,y,r])=>citronCe2E(c,x,y,r));
        citronCe2E(c,px,py,58,{lueur:u>=1?1:0}); if(u<.25) mainToucheGS(c,440,574,1.5); }
      tab.maj(); return; }
    if(T>=der){ /* 02 : le dernier nombre dit = combien */
      marcheGS(c,{auvent:false,yEtal:640});
      citronsCompte(c,T,{touch:touch1.map(t=>t-99),dits:dits1.map(t=>t-99),lueur:T>=tSixB2?1:0});
      bulleNbGS(c,...BUL1,6,{r:84,z:Math.min(1.08,zoom(T,tSix2,.45)),lueur:T>=tSix2?1:0});
      tab.maj(); return; }
    if(T>=cpt){ /* 01 : je touche chaque citron et je le pousse dans le panier */
      marcheGS(c,{auvent:false,yEtal:640});
      const n=citronsCompte(c,T,{touch:touch1,dits:dits1});
      if(n) bulleNbGS(c,...BUL1,n,{r:84,z:Math.min(1.08,zoom(T,dits1[n-1],.45))});
      tab.maj(); return; }
    /* l'accroche : le marché, l'étal de Lucie (vu de plus près) */
    c.save(); ZM(c,528,400,1.3);
    marcheGS(c,{auvent:true,yEtal:520,derriere:c=>{ if(T>=tLucie0) personneGS(c,700,640,1.15,{bras:T>=tMarchande0&&T<tMarchande0+1.6?.6:0}); }});
    cagetteGS(c,170,520,230); [[110,470],[170,462],[230,470],[140,430],[200,428]].forEach(([x,y])=>citronCe2E(c,x,y,30));
    cagetteGS(c,450,520,230); [[395,468],[450,460],[505,468],[425,425],[480,425]].forEach(([x,y])=>pecheGS(c,x,y,28));
    cagetteGS(c,900,520,230); [[850,465],[950,465],[900,440]].forEach(([x,y],k)=>melonGS(c,x,y,k===2?40:34));
    c.restore(); tab.maj();
  }

  /* Q1 (x < 470) : les melons de la cagette du bas montent dans celle du haut, un à un */
  function question1(c,T){ const enR=T>=r1; marcheGS(c,{auvent:false,yEtal:690});
    /* l'étal va d'un bord à l'autre ; la cagette du haut est sur une planche, tenue par deux montants */
    c.fillStyle='#b5651d'; c.strokeStyle='#7c3f0c'; c.lineWidth=5; c.fillRect(-200,690,1456,200); c.beginPath(); c.moveTo(-200,690); c.lineTo(1256,690); c.stroke();
    for(const x of [-62,654]){ c.fillStyle='#8a5a2b'; c.fillRect(x,388,24,310); }
    c.beginPath(); c.roundRect(-160,390,880,20,5); c.fill(); c.stroke();
    cagetteGS(c,308,388,806,120); cagetteGS(c,308,700,806,120);
    MEL.forEach(([x,y,r],i)=>{ const {u,main}=enR?trajetGS(T,i,touch4,dits4):{u:0,main:false};
      melonGS(c,x,y-HAUT*u,r,{lueur:enR&&T>=tGros1&&T<tQuatreB1&&r>60?1:0}); if(main&&u<.2) mainToucheGS(c,x,y-r*.4,1); });
    if(!enR) return;
    const n=nbDitGS(T,dits4);
    if(n) bulleNbGS(c,356,82,n,{r:70,z:Math.min(1.06,zoom(T,dits4[n-1],.45)),lueur:T>=tCinqF1&&T<tGros1?1:0});
    if(T>=tQuatreB1&&T<tSix1){ melonGS(c,626,600,66,{alpha:.55}); anneauGS(c,626,600,86); }
    if(T>=tSix1){ const [x,y]=[151,590-HAUT]; deuxMainsGS(c,x,y-30,1); anneauGS(c,x,y,106); }
  }
  /* Q2 (x < 470) : la cliente au chapeau montre une main et deux doigts ; la réponse : 5, et encore un, 6, et encore un, 7 ; le sac d'abricots */
  function question2(c,T){ const enR=T>=r2; marcheGS(c,{auvent:false,yEtal:700});
    if(T>=tCliente2) personneGS(c,14,860,1.2,{haut:'#7048e8',tablier:false,chapeau:true,cheveux:'#212529',bras:.3});
    const hx=418, hy=350, s=2.2, dm=122;
    if(!enR) { const L=[]; for(let j=0;j<2;j++) for(let i=0;i<6-j;i++) L.push([214+i*86+j*43,640-j*76]); L.forEach(([x,y])=>pecheGS(c,x,y,36,{abricot:1})); cagetteGS(c,430,712,560,70); }
    if(T>=tMontre2){ /* la bulle : ce que la cliente montre */
      c.fillStyle='#fff'; c.strokeStyle='#7048e8'; c.lineWidth=6; c.beginPath(); c.roundRect(142,24,556,430,34); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(160,330); c.lineTo(92,400); c.lineTo(160,410); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#fff'; c.fillRect(146,328,30,84);
      mainLeveeE(c,hx-dm,hy,s,5,'#7048e8',{lueur:enR&&T>=tCinqR2?.6:0}); mainLeveeE(c,hx+dm,hy,s,2,'#7048e8',{droite:false});
      const pouce=[hx+dm+54*s, hy-57*s], index=[hx+dm+21*s, hy-116*s];
      if(enR&&T>=tSixR2){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(...pouce,34,0,7); c.fill(); }
      if(enR&&T>=tSeptR2){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(...index,34,0,7); c.fill(); } }
    if(!enR) return;
    const n=T>=tSeptR2?7:(T>=tSixR2?6:(T>=tCinqR2?5:0));
    if(n) bulleNbGS(c,600,586,n,{r:88,z:Math.min(1.08,zoom(T,[0,0,0,0,0,tCinqR2,tSixR2,tSeptR2][n],.45)),lueur:T>=tAbricotsR2?1:0});
    if(T>=tAbricotsR2){ c.fillStyle='#e9c99a'; c.strokeStyle='#a0612b'; c.lineWidth=4; c.beginPath(); c.roundRect(140,640,344,90,12); c.fill(); c.stroke();
      [[192,602],[272,602],[352,602],[432,602],[232,524],[312,524],[392,524]].forEach(([x,y])=>pecheGS(c,x,y,36,{abricot:1})); }
  }

  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('07-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('🍈 ?',[tMelonsQ1,tCombienQ1])],pause:[phraseE('✋',[tMontreQ1])],
      choix:[[mainsSvgGS(4),tqa('A',2),tqa('quatre')],[mainsSvgGS(6),tqa('B'),tqa('six')],[mainsSvgGS(5),tqa('C'),tqa('cinq')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('5 🍈',[tCinqF1,tCinqF1])],suite:[] },
    { qc:'07-question',rc:'07b-reponse',finR:fin('07b-reponse')+.8,cpt:fin('07-question')+.1,rebours:10,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('🍑 ?',[tAbricots2,tCombien2])],pause:[phraseE('✋',[tMontreLe2])],
      choix:[[mainsSvgGS(7),tqb('A'),tqb('sept')],[mainsSvgGS(5),tqb('B'),tqb('cinq')],[mainsSvgGS(6),tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('7 🍑',[mr2('sept',2),mr2('sept',2)])],suite:[] }
  ];

  miniPaysageE(outils,der+3.5,`Combien de<br>citrons${NBSP}?<div style="font-size:150px;margin-top:10px">🍋🍋🍋</div>`);
  return { clips,FIN,titre:'Les fruits de la marchande',ceinture:0,finTitre,groupes:[],finClip:'09-abonne',
    cuts:[finTitre,cpt,der,oub,q1,r1,de,dg,q2,r2,ap,f],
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

      /* pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ */
      if((T>=q1&&T<de||T>=q2&&T<ap)&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; }
      else scene.cacherOmbre=false;

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
