/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 01 : « Les fruits de la marchande » (notion « Voir et compter jusqu'à 10 »,
   micros gs_quantite_denombrer, enumerer, voir, doigts), 15/12/2026. Voix (« go » du 15/12) : manim/voix/margo-gs-compter-paysage.json.
   Lucie, marchande de fruits. Compter 6 citrons en les poussant dans le panier ; le dernier nombre dit ; ne pas oublier ni recompter.
   Q1 : 5 melons (2 gros, 3 petits) → C (5) ; A 4 = un oublié, B 6 = un compté deux fois.
   Le dé (4 en carré, 5 = le carré et une au milieu) ; les doigts (une main = 5, et encore un = 6).
   Q2 : la cliente montre une main et deux doigts → A (7). Compte à rebours 10 s (plan GS). Rien à lire sauf les chiffres.
   Pendant une question, la carte est à droite : on dessine à GAUCHE (x < 470).
   ============================================================ */

FILMS['compter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.865,'01-compter':22.205,'02-dernier':7.02,'03-oubli':11.335,'04-question':17.95,'04b-reponse':26.795,
    '05-de':12.88,'06-doigts':9.8,'07-question':17.915,'07b-reponse':16.45,'08-appris':14.8,'09-abonne':6.1};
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
  const CIT=[[95,520,46],[215,470,60],[300,405,40],[335,545,44],[425,455,54],[530,530,48]];
  const PAN={x:850,y:640,w:330}, DANS=[[778,440],[850,430],[922,440],[805,392],[893,390],[850,350]], BUL1=[850,150];
  const citronsCompte=(c,T,{touch,dits,lueur=0})=>{ const n=nbDitGS(T,dits);
    CIT.forEach(([x,y,r],i)=>{ const {u,main}=trajetGS(T,i,touch,dits); if(u>0) return;
      citronCe2E(c,x,y,r); if(main) mainToucheGS(c,x,y-r*.3,1.25); });
    panierE(c,PAN.x,PAN.y,PAN.w);
    CIT.forEach(([x,y,r],i)=>{ const {u}=trajetGS(T,i,touch,dits), [tx,ty]=DANS[i]; if(u<=0) return;
      const [px,py]=sautE([x,y],[tx,ty],u,130); citronCe2E(c,px,py,Math.min(r,46),{lueur}); });
    return n; };
  const anneauGS=(c,x,y,r)=>{ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.setLineDash([]); };
  const deuxMainsGS=(c,x,y,s)=>{ mainToucheGS(c,x-14,y,s); c.save(); c.translate(2*x,0); c.scale(-1,1); mainToucheGS(c,x-14,y,s); c.restore(); };

  /* Q1 : cinq melons en vrac (deux gros), comptés de gauche à droite, montés dans la cagette du haut */
  const MEL=[[65,600,40],[180,575,62],[298,605,44],[345,505,40],[408,595,50]], HAUT=300;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois dessins, sans texte */
      marcheGS(c,{auvent:false,yEtal:660});
      if(T>=tToucheA){ citronCe2E(c,170,470,72,{z:zoom(T,tToucheA,.45)}); mainToucheGS(c,170,430,1.4); }
      if(T>=tDernierA){ panierE(c,520,640,300); [[455,450],[520,440],[585,450],[485,405],[555,402],[520,365]].forEach(([x,y])=>citronCe2E(c,x,y,42)); bulleNbGS(c,520,190,6,{r:86,z:zoom(T,tDernierA,.45),lueur:1}); }
      if(T>=tDeA) deCal(c,860,250,220,4,{z:zoom(T,tDeA,.45)});
      if(T>=tDoigtsA) mainLeveeE(c,860,680,1.9,5,'#4dabf7',{lueur:.5});
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=dg){ /* 06 : une main entière = 5 ; une main et encore un doigt = 6 */
      marcheGS(c,{auvent:true,yEtal:680});
      if(T>=tMain6) mainLeveeE(c,360,690,2.9,5,'#2f9e44',{lueur:T>=tCinq6&&T<tMainB6?.6:0});
      if(T>=tMainB6) mainLeveeE(c,640,690,2.9,1,'#2f9e44',{droite:false,lueur:T>=tDoigt6?.6:0});
      const n=T>=tSix6?6:(T>=tCinq6?5:0);
      if(n) bulleNbGS(c,900,190,n,{r:90,z:zoom(T,n===6?tSix6:tCinq6,.45)});
      tab.maj(); return; }
    if(T>=de){ /* 05 : les pêches rangées comme sur un dé */
      marcheGS(c,{auvent:true,yEtal:640});
      const cinq=T>=tCinq5, cx=290, cy=400, e=95;
      cagetteGS(c,cx,640,420,360);
      if(T>=tPeches5){ const P=[[-1,-1],[1,-1],[-1,1],[1,1]]; if(cinq) P.push([0,0]);
        P.forEach(([i,j],k)=>pecheGS(c,cx+i*e,cy+j*e,60,{lueur:(k<4&&((T>=tCarre5&&T<tCinq5)||(T>=tCarreB5&&T<tMilieu5)))||(k===4&&T>=tMilieu5)?1:0})); }
      if(T>=tDe5) deCal(c,700,400,250,cinq?5:4,{z:zoom(T,cinq?tCinq5:tDe5,.45)});
      const n=cinq?5:(T>=tQuatre5?4:0);
      if(n) bulleNbGS(c,940,170,n,{r:86,z:zoom(T,cinq?tCinq5:tQuatre5,.45)});
      tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=oub){ /* 03 : oublier un citron, en toucher un deux fois ; puis on pousse */
      marcheGS(c,{auvent:false,yEtal:640});
      if(T<tAlors3){
        if(T>=tOublie3){ panierE(c,300,640,300); [[235,450],[300,440],[365,450]].forEach(([x,y])=>citronCe2E(c,x,y,42)); citronCe2E(c,80,590,46); anneauGS(c,80,590,72); }
        if(T>=tDeux3){ citronCe2E(c,790,520,70); deuxMainsGS(c,790,480,1.35); anneauGS(c,790,520,112); }
      } else { /* chaque citron compté part dans le panier : on ne le compte plus */
        panierE(c,780,640,330); [[710,450],[780,440],[850,450]].forEach(([x,y])=>citronCe2E(c,x,y,44));
        const u=douxE(entreE(T,tPousse3,tPousse3+1.2)), [px,py]=sautE([360,560],[780,400],u,140);
        [[100,570,46],[220,545,58]].forEach(([x,y,r])=>citronCe2E(c,x,y,r));
        citronCe2E(c,px,py,50,{lueur:u>=1?1:0}); if(u<.25) mainToucheGS(c,360,545,1.3); }
      tab.maj(); return; }
    if(T>=der){ /* 02 : le dernier nombre dit = combien */
      marcheGS(c,{auvent:false,yEtal:640});
      citronsCompte(c,T,{touch:touch1.map(t=>t-99),dits:dits1.map(t=>t-99),lueur:T>=tSixB2?1:0});
      bulleNbGS(c,...BUL1,6,{r:92,z:zoom(T,tSix2,.45),lueur:T>=tSix2?1:0});
      tab.maj(); return; }
    if(T>=cpt){ /* 01 : je touche chaque citron et je le pousse dans le panier */
      marcheGS(c,{auvent:false,yEtal:640});
      const n=citronsCompte(c,T,{touch:touch1,dits:dits1});
      if(n) bulleNbGS(c,...BUL1,n,{r:92,z:zoom(T,dits1[n-1],.45)});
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
    cagetteGS(c,235,380,460,110); cagetteGS(c,235,690,460,110);
    MEL.forEach(([x,y,r],i)=>{ const {u,main}=enR?trajetGS(T,i,touch4,dits4):{u:0,main:false};
      melonGS(c,x,y-HAUT*u,r,{lueur:enR&&T>=tGros1&&T<tQuatreB1&&r>45?1:0}); if(main&&u<.2) mainToucheGS(c,x,y-r*.4,1.1); });
    if(!enR) return;
    const n=nbDitGS(T,dits4);
    if(n) bulleNbGS(c,235,82,n,{r:66,z:zoom(T,dits4[n-1],.45),lueur:T>=tCinqF1&&T<tGros1?1:0});
    if(T>=tQuatreB1&&T<tSix1){ melonGS(c,408,595,50,{alpha:.55}); anneauGS(c,408,595,74); }
    if(T>=tSix1){ const [x,y]=[180,575-HAUT]; deuxMainsGS(c,x,y-30,1); anneauGS(c,x,y,92); }
  }
  /* Q2 (x < 470) : la cliente au chapeau montre une main et deux doigts ; la réponse : 5, et encore un, 6, et encore un, 7 ; le sac d'abricots */
  function question2(c,T){ const enR=T>=r2; marcheGS(c,{auvent:true,yEtal:640});
    if(T>=tCliente2) personneGS(c,85,790,1.05,{haut:'#7048e8',tablier:false,chapeau:true,cheveux:'#212529',bras:.3});
    const hx=310, hy=430, s=1.55;
    if(!enR&&T>=tAbricots2) [[250,640],[300,630],[350,640],[400,632],[275,605],[325,602],[375,604]].forEach(([x,y])=>pecheGS(c,x,y,28,{abricot:1}));
    if(T>=tMontre2){ /* la bulle : ce que la cliente montre */
      c.fillStyle='#fff'; c.strokeStyle='#7048e8'; c.lineWidth=6; c.beginPath(); c.roundRect(150,150,315,320,30); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(175,440); c.lineTo(120,410); c.lineTo(205,465); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#fff'; c.fillRect(170,446,40,22);
      mainLeveeE(c,hx-72,hy,s,5,'#7048e8',{lueur:enR&&T>=tCinqR2?.6:0}); mainLeveeE(c,hx+72,hy,s,2,'#7048e8',{droite:false});
      const pouce=[hx+72+54*s, hy-57*s], index=[hx+72+21*s, hy-116*s];
      if(enR&&T>=tSixR2){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(...pouce,24,0,7); c.fill(); }
      if(enR&&T>=tSeptR2){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(...index,24,0,7); c.fill(); } }
    if(!enR) return;
    const n=T>=tSeptR2?7:(T>=tSixR2?6:(T>=tCinqR2?5:0));
    if(n) bulleNbGS(c,410,80,n,{r:62,z:zoom(T,[0,0,0,0,0,tCinqR2,tSixR2,tSeptR2][n],.45),lueur:T>=tAbricotsR2?1:0});
    if(T>=tAbricotsR2){ c.fillStyle='#e9c99a'; c.strokeStyle='#a0612b'; c.lineWidth=4; c.beginPath(); c.roundRect(170,600,260,115,10); c.fill(); c.stroke();
      [[200,598],[250,590],[300,594],[350,590],[400,598],[230,556],[300,550]].forEach(([x,y])=>pecheGS(c,x,y,26,{abricot:1})); }
  }

  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('07-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('🍈 ?',[tMelonsQ1,tCombienQ1])],pause:[phraseE('✋',[tMontreQ1])],
      choix:[[mainsSvgGS(4),tqa('A'),tqa('quatre')],[mainsSvgGS(6),tqa('B'),tqa('six')],[mainsSvgGS(5),tqa('C'),tqa('cinq')]],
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

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
