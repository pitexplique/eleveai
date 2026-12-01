/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 03 : « La balance des cubes » (micro cp_signe_egal), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-signe-egal-paysage.json.
   3 + 2 cubes contre 5 cubes : la balance est droite, 3 + 2 = 5, et aussi 5 = 3 + 2 ; le piège 4 + 1 = 6 (la balance penche).
   Questions : quelle égalité est juste → C (3 + 4 = 7) ; 8 = quoi → A (5 + 3). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['signe-egal']=function(outils){
  const DUR={'00-accroche':11.58,'01-pareil':7.76,'02-autre-sens':7.8,'03-piege':9.025,'04-question':15.075,'04b-reponse':9.27,
    '05-question':12.635,'05b-reponse':7.72,'06-appris':7.485,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pareil':.8,'02-autre-sens':.8,'03-piege':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,au,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVoici=m0('Voici'), tTrois0=m0('trois'), tDeux0=m0('deux'), tCinq0=m0('cinq'), tDroite0=m0('droite',2);
  const mP=(w,n=1)=>mot('01-pareil',w,n), tPareils=mP('pareils'), tEgal=mP('égal'), tTroisP=mP('Trois'), tPlusP=mP('plus'), tDeuxP=mP('deux',2), tEgaleP=mP('égale'), tCinqP=mP('cinq');
  const mS=(w,n=1)=>mot('02-autre-sens',w,n), tPareil2=mS('pareil'), tPeux=mS('peux'), tCinqS=mS('cinq'), tEgaleS=mS('égale',1), tTroisS=mS('trois'), tPlusS=mS('plus'), tDeuxS=mS('deux',2);
  const mG=(w,n=1)=>mot('03-piege',w,n), tQuatreG=mG('Quatre'), tPlusG=mG('plus'), tUnG=mG('un'), tEgaleG=mG('égale'), tSixG=mG('six'), tPenche=mG('penche'), tFaux=mG('faux'),
    tQuatreG2=mG('Quatre',2), tPlusG2=mG('plus',2), tUnG2=mG('un',2), tCinqG=mG('cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQA=mq1('A'), tQB=mq1('B'), tQC=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTrois1=mr1('Trois'), tPlus1=mr1('plus'), tQuatre1=mr1('quatre'), tSept1=mr1('sept'), tCotes1=mr1('côtés'), tDroite1=mr1('droite');
  const mq2=(w,n=1)=>mot('05-question',w,n), tHuitQ=mq2('Huit'), tQuoi=mq2('quoi');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tCinq2=mr2('Cinq'), tPlus2=mr2('plus'), tTrois2=mr2('trois'), tHuit2=mr2('huit'), tHuit2b=mr2('Huit',2), tEgale2=mr2('égale'), tHuit2c=mr2('huit',3), tPareil2r=mr2('pareil');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPareilA=mA('pareil'), tVerifie=mA('vérifie');
  const finTitre=tVoici-.08;

  const R='#ff6b6b', B='#4dabf7', J='#fcc419';
  /* des cubes posés sur un plateau : (x, y) = le dessus du plateau ; s = le côté ; par = cubes par rangée */
  function tas(c,x,y,couls,s,{par=6,zs=null,lueur=0}={}){ couls.forEach((col,k)=>{ const row=Math.floor(k/par), n=Math.min(par,couls.length-row*par), i=k%par;
    cubeE(c,x+(i-(n-1)/2)*(s+6),y-row*(s+2),s,col,zs?zs[k]:1,lueur); }); }

  /* ---- l'histoire : la grande balance ---- */
  const BX=528, BY=660, BS=1.1, PL=209, PR=847, PY=BY-330*BS+120*BS;
  function histoire(c,T){
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T<pi){
      const gauche=[R,R,R,B,B], droite=[J,J,J,J,J];
      const zg=gauche.map((_,k)=>T>=pa?1:zoom(T,(k<3?tTrois0:tDeux0)+(k%3)*.1,.4)), zd=droite.map((_,k)=>T>=pa?1:zoom(T,tCinq0+k*.08,.4));
      const penche=T>=pa?0:-entreE(T,tTrois0,tDeux0+.5)+entreE(T,tCinq0,tCinq0+.8);
      const sw=T>=au?douxE(entreE(T,tPeux-.1,tPeux+.9)):0;
      const lu=T>=tDroite0&&T<tDroite0+1.2?.8:0;
      balanceCal(c,BX,BY,BS,{penche,lueurPied:lu,
        gauche:sw>0?null:(c,x,y)=>tas(c,x,y,gauche,70,{par:3,zs:zg}),
        droite:sw>0?null:(c,x,y)=>tas(c,x,y,droite,70,{par:3,zs:zd})});
      if(sw>0){ const g=sautE([PL,PY],[PR,PY],sw,170), d=sautE([PR,PY],[PL,PY],sw,-90);
        tas(c,g[0],g[1],gauche,70,{par:3}); tas(c,d[0],d[1],droite,70,{par:3}); }
      /* les étiquettes sous les plateaux et le grand = */
      if(T>=pa){ const xg=PL+(PR-PL)*sw, xd=PR+(PL-PR)*sw;
        if(T>=tTroisP||sw>0) ecrire(c,'3 + 2',xg,560,84,CRAIE.blanc);
        if(T>=tCinqP||sw>0) ecrire(c,'5',xd,560,96,CRAIE.blanc);
        if(T>=tEgal){ const z=zoom(T,tEgal,.6); c.fillStyle='rgba(33,37,41,.8)'; c.beginPath(); c.arc(BX,560,62*Math.min(1.15,z),0,7); c.fill(); ecrire(c,'=',BX,556,120*z,CRAIE.jaune); } }
      if(T>=tPareils&&T<au){ bandeauE(c,528,85,640,130,entreE(T,tPareils-.2,tPareils+.1));
        if(T<tTroisP) ecrire(c,'pareils',528,85,90*zoom(T,tPareils,.4),CRAIE.jaune);
        else formuleE(c,T,528,85,['3','+','2','=','5'],[tTroisP,tPlusP,tDeuxP,tEgaleP,tCinqP],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.ok]); }
      if(T>=au&&T>=tPareil2-.2){ bandeauE(c,528,85,640,130,entreE(T,tPareil2-.2,tPareil2+.1));
        if(T<tCinqS) ecrire(c,'pareil des deux côtés',528,85,64*zoom(T,tPareil2,.4),CRAIE.jaune);
        else formuleE(c,T,528,85,['5','=','3','+','2'],[tCinqS,tEgaleS,tTroisS,tPlusS,tDeuxS],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.ok]); }
      return; }
    /* le piège : 4 + 1 cubes contre 6, la balance penche */
    const gauche=[R,R,R,R,B], droite=[J,J,J,J,J,J];
    const penche=entreE(T,tPenche-.5,tPenche+.4);
    balanceCal(c,BX,BY,BS,{penche,
      gauche:(c,x,y)=>tas(c,x,y,gauche,64,{par:3,zs:gauche.map((_,k)=>zoom(T,(k<4?tQuatreG+k*.08:tUnG),.4))}),
      droite:(c,x,y)=>tas(c,x,y,droite,64,{par:3,zs:droite.map((_,k)=>zoom(T,tSixG+k*.06,.4))})});
    bandeauE(c,528,85,560,130,entreE(T,pi,pi+.3));
    formuleE(c,T,528,85,['4','+','1','=','6'],[tQuatreG,tPlusG,tUnG,tEgaleG,tSixG],110,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.faux]);
    if(T>=tFaux){ const u=entreE(T,tFaux-.1,tFaux+.4); c.strokeStyle=CRAIE.faux; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(290,105); c.lineTo(290+480*u,65); c.stroke(); c.lineCap='butt'; }
    if(T>=tQuatreG2){ bandeauE(c,528,580,520,120,entreE(T,tQuatreG2-.2,tQuatreG2+.1));
      formuleE(c,T,528,580,['4','+','1','=','5'],[tQuatreG2,tPlusG2,tUnG2,tCinqG,tCinqG],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
  }

  /* ---- question 1 : trois petites balances (x < 480) ---- */
  const PETITES=[{L:'A',g:[R,R,R,R,R,R,B],d:[J,J,J,J,J,J,J,J],txt:['6','+','1','=','8'],t:()=>tQA,pen:1},
    {L:'B',g:[R,R,B,B],d:[J,J,J,J,J],txt:['2','+','2','=','5'],t:()=>tQB,pen:1},
    {L:'C',g:[R,R,R,B,B,B,B],d:[J,J,J,J,J,J,J],txt:['3','+','4','=','7'],t:()=>tQC,pen:0}];
  function petites(c,T){
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    const enR=T>=r1;
    PETITES.forEach((p,k)=>{ const t=p.t(); if(T<t&&!enR) return; const yB=200+230*k, z=enR?1:zoom(T,t,.4);
      const bon=k===2, pen=enR?p.pen*entreE(T,tCotes1-.6+k*.1,tCotes1+.2+k*.1):0;
      c.globalAlpha=enR&&!bon&&T>=tCotes1?.55:1;
      if(enR&&bon&&T>=tC1) lueurCP(c,260,yB+28,110,.7);
      balanceCal(c,260,yB,.5,{penche:pen,
        gauche:(c,x,y)=>tas(c,x,y,p.g,28,{par:4,zs:p.g.map(()=>z)}), droite:(c,x,y)=>tas(c,x,y,p.d,28,{par:4,zs:p.d.map(()=>z)})});
      rondNombreE(c,p.L,70,yB+28,30,{z,coul:enR&&bon?CRAIE.ok:CRAIE.jaune});
      formuleE(c,1e9,260,yB+28,p.txt,[0,0,0,0,0],52,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,enR&&bon?CRAIE.ok:CRAIE.blanc]);
      c.globalAlpha=1; });
  }

  /* ---- question 2 : 8 cubes à gauche, rien à droite : 8 = ? (x < 480) ---- */
  function huit(c,T){
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    const enR=T>=r2, g=[R,R,R,R,R,R,R,R], d=[B,B,B,B,B,J,J,J];
    const uP=enR?entreE(T,tCinq2-.3,tTrois2+.5):0;
    const pen=-(T>=tHuitQ||enR?1:entreE(T,q2,tHuitQ))*(1-douxE(uP));
    balanceCal(c,245,690,.55,{penche:pen,lueurPied:enR&&T>=tPareil2r-.3?.8:0,
      gauche:(c,x,y)=>tas(c,x,y,g,38,{par:3,zs:g.map((_,k)=>enR?1:zoom(T,tHuitQ+k*.06,.4))}),
      droite:(c,x,y)=>{ if(!enR) return; d.forEach((col,k)=>{ const t=(k<5?tCinq2:tTrois2)-.3+(k%5)*.08, u=entreE(T,t,t+.45); if(u<=0) return;
        const row=Math.floor(k/3), i=k%3, n=Math.min(3,8-row*3); cubeE(c,x+(i-(n-1)/2)*44,y-row*40-180*(1-douxE(u)),38,col,1,T>=tHuit2c-.2&&T<tHuit2c+1?.6:0); }); }});
    bandeauE(c,245,85,420,130,1);
    if(!enR) formuleE(c,T,245,85,['8','=','?'],[tHuitQ,tHuitQ+.2,tQuoi],110,[CRAIE.blanc,CRAIE.jaune,'#ff922b']);
    else formuleE(c,T,245,85,['8','=','5','+','3'],[r2,r2,tCinq2,tPlus2,tTrois2],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.r0,CRAIE.jaune,'#ffe066']);
    if(enR&&T>=tHuit2b){ bandeauE(c,245,215,300,110,entreE(T,tHuit2b-.2,tHuit2b+.1)); formuleE(c,T,245,215,['8','=','8'],[tHuit2b,tEgale2,tHuit2c],90,[CRAIE.ok,CRAIE.jaune,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      c.fillStyle='#1f3b2c';
      formuleE(c,1e9,528,160,['3','+','2','=','5'],[0,0,0,0,0],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      formuleE(c,1e9,528,270,['5','=','3','+','2'],[0,0,0,0,0],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      if(T>=tPareilA) ecrire(c,'= : pareil des deux côtés',528,410,74*zoom(T,tPareilA,.4),CRAIE.jaune);
      if(T>=tVerifie) ecrire(c,'je vérifie les deux côtés',528,540,74*zoom(T,tVerifie,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ huit(c,T); tab.maj(); return; }
    if(T>=q1){ petites(c,T); tab.maj(); return; }
    histoire(c,T); tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quelle égalité est juste ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Huit égale quoi ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6 + 1 = 8',tqa('A'),tqa('huit')],['2 + 2 = 5',tqa('B'),tqa('cinq')],['3 + 4 = 7',tqa('C'),tqa('sept')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('3 + 4 = 7',[tTrois1,tPlus1,tQuatre1,tSept1,tSept1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['5 + 3',tqb('A'),tqb('trois')],['8 + 1',tqb('B'),tqb('un')],['4 + 3',tqb('C'),tqb('trois',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('8 = 5 + 3',[tHuit2,tHuit2,tCinq2,tPlus2,tTrois2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-pareil')-.3,'Le signe =');
  return { clips,FIN,titre:'La balance des cubes',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,au,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T>=pi&&T<q1) (T>=tFaux&&T<tQuatreG2)?g.oups():g.montre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
