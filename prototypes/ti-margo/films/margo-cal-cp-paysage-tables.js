/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 10 : « Les dominos » (micro cp_calcul_tables_addition), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-tables-paysage.json.
   Un domino 3 | 5 : 3 + 5 = 8 ; je le tourne : 5 + 3 = 8 ; je cache les 3 points : 8 − 3 = 5.
   Questions : domino 4 | 2 → B (6) ; domino de 7 points, je vois 4 → C (3). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['tables']=function(outils){
  const DUR={'00-accroche':10.045,'01-calcul':5.275,'02-tourner':7.11,'03-retour':8.695,'04-question':13.96,'04b-reponse':7.06,
    '05-question':16.805,'05b-reponse':7.545,'06-appris':8.995,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-calcul':1,'02-tourner':1,'03-retour':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,to,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tDominos=m0('dominos'), tTrois0=m0('trois'), tCinq0=m0('cinq'), tCombien0=m0('Combien');
  const mc=(w,n=1)=>mot('01-calcul',w,n), tTroisC=mc('Trois'), tPlusC=mc('plus'), tCinqC=mc('cinq'), tHuitC=mc('huit'), tCoeur=mc('cœur');
  const mt=(w,n=1)=>mot('02-tourner',w,n), tTourne=mt('tourne'), tCinqT=mt('Cinq'), tPlusT=mt('plus'), tTroisT=mt('trois'), tHuitT=mt('huit'), tMeme=mt('même');
  const mr=(w,n=1)=>mot('03-retour',w,n), tHuitR0=mr('huit'), tCache=mr('cache'), tReste=mr('reste'), tCinqR=mr('cinq'), tHuitR=mr('Huit',2), tMoinsR=mr('moins'), tTroisR=mr('trois',2), tCinqR2=mr('cinq',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tDomQ=mq1('domino'), tQuatreQ=mq1('quatre'), tDeuxQ=mq1('deux'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tQ1=mr1('Quatre'), tP1=mr1('plus'), tD1=mr1('deux'), tS1=mr1('six'), tD1b=mr1('deux',2), tP1b=mr1('plus',2), tQ1b=mr1('quatre',2), tS1b=mr1('six',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tSeptQ=mq2('sept'), tCacheQ=mq2('cache'), tVoisQ=mq2('vois'), tQuatre2=mq2('quatre'), tSous=mq2('sous');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tQ2=mr2('Quatre'), tP2=mr2('plus'), tT2=mr2('trois'), tS2=mr2('sept'), tAlors=mr2('Alors'), tS2b=mr2('sept',2), tM2=mr2('moins'), tQ2b=mr2('quatre',2), tT2b=mr2('trois',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tConnais=mA('connais'), tTroisA=mA('Trois'), tPlusA=mA('plus'), tCinqA=mA('cinq'), tCestA=mA("c'est"), tCinqA2=mA('cinq',2), tPlusA2=mA('plus',2), tTroisA2=mA('trois',2),
    tEt=mA('Et'), tHuitA=mA('huit'), tMoinsA=mA('moins'), tTroisA3=mA('trois',3), tCinqA3=mA('cinq',3);
  const finTitre=tJe-.08;

  function tapis(c){ c.fillStyle='#1b5e20'; c.fillRect(0,0,1056,720); c.strokeStyle='rgba(255,255,255,.08)'; c.lineWidth=2;
    for(let x=0;x<1056;x+=40){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,720); c.stroke(); } }
  function petitsDominos(c){ [[120,620,-.3,2,6],[930,600,.25,1,4],[880,150,-.15,6,6],[160,140,.2,5,1]].forEach(([x,y,a,p,q])=>dominoCal(c,x,y,190,p,q,{rot:a})); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      dominoCal(c,528,250,380,3,5);
      if(T>=tTroisA) formuleE(c,T,528,440,['3','+','5','=','5','+','3','=','8'],[tTroisA,tPlusA,tCinqA,tCestA,tCinqA2,tPlusA2,tTroisA2,tTroisA2+.3,tTroisA2+.3],80,
        [CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tEt) formuleE(c,T,528,580,['8','−','3','=','5'],[tHuitA,tMoinsA,tTroisA3,tCinqA3,tCinqA3],80);
      tab.maj(); return; }
    tapis(c);
    if(T>=q2){ /* un domino de 7 points ; la main cache un côté : on voit 4 */
      const u=T<r2?entreE(T,tCacheQ-.2,tCacheQ+.4):1-entreE(T,r2+.4,tC2+.6);
      dominoCal(c,250,330,440,4,3,{cache:'b',u,lueurA:T>=tVoisQ&&T<r2?.8:0,lueurB:T>=r2&&u<.5?.8:0});
      if(T>=tSeptQ) rondNombreE(c,'7',250,130,50,{z:zoom(T,tSeptQ,.5)});
      if(T>=tQuatre2) rondNombreE(c,'4',140,490,42,{z:zoom(T,tQuatre2,.5)});
      if(T<r2){ if(T>=tSous) ecrire(c,'?',360,490,100*zoom(T,tSous,.5),CRAIE.jaune); }
      else { if(T>=tT2) rondNombreE(c,'3',360,490,42,{z:zoom(T,tT2,.5),coul:CRAIE.ok});
        if(T>=tQ2) formuleE(c,T,250,600,['4','+','3','=','7'],[tQ2,tP2,tT2,tS2,tS2],70);
        if(T>=tS2b) formuleE(c,T,250,680,['7','−','4','=','3'],[tS2b,tM2,tQ2b,tT2b,tT2b],70); }
      tab.maj(); return; }
    if(T>=q1){ /* un domino 4 | 2 */
      const z=zoom(T,q1+.3,.4);
      dominoCal(c,250,300,440,4,2,{z,lueurA:T>=tQuatreQ&&T<tDeuxQ+.6?.6:0,lueurB:T>=tDeuxQ&&T<tDeuxQ+.8?.7:0});
      if(T>=tQuatreQ) rondNombreE(c,'4',140,460,42,{z:zoom(T,tQuatreQ,.5)});
      if(T>=tDeuxQ) rondNombreE(c,'2',360,460,42,{z:zoom(T,tDeuxQ,.5)});
      if(T<r1){ if(T>=tCombien1) ecrire(c,'?',250,110,110*zoom(T,tCombien1,.5),CRAIE.jaune); }
      else { if(T>=tQ1) formuleE(c,T,250,580,['4','+','2','=','6'],[tQ1,tP1,tD1,tS1,tS1],72);
        if(T>=tD1b) formuleE(c,T,250,670,['2','+','4','=','6'],[tD1b,tP1b,tQ1b,tS1b,tS1b],72); }
      tab.maj(); return; }

    /* l'accroche et la leçon : un grand domino 3 | 5, qui tourne, puis une main cache les 3 points */
    if(T<ca) petitsDominos(c);
    const rot=T>=to?Math.PI*douxE(entreE(T,tTourne,tTourne+1.2)):0;
    const cache=T>=re?entreE(T,tCache-.2,tCache+.4):0;
    const tourne=rot>Math.PI/2;
    const lueA=(T>=tTrois0&&T<tTrois0+.9)||(T>=tTroisC&&T<tPlusC)?.7:0, lueB=(T>=tCinq0&&T<tCinq0+.9)||(T>=tCinqC&&T<tHuitC)?.7:0;
    dominoCal(c,528,330,620,3,5,{z:zoom(T,tDominos,.4),rot,cache:cache>0?'a':null,u:cache,lueurA:T>=re&&T>=tReste&&T<tHuitR?0:lueA,lueurB:(T>=re&&T>=tReste&&T<tHuitR)?.7:lueB});
    /* les nombres sous chaque moitié (ils suivent le domino) */
    const xa=tourne?683:373, xb=tourne?373:683;
    if(T>=tTrois0&&cache<.5) rondNombreE(c,'3',xa,520,44,{z:zoom(T,tTrois0,.5)});
    if(T>=tCinq0) rondNombreE(c,'5',xb,520,44,{z:zoom(T,tCinq0,.5)});
    if(T<ca){ if(T>=tCombien0) ecrire(c,'?',528,100,120*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else if(T<to){ bandeauE(c,528,100,560,112,entreE(T,tTroisC-.2,tTroisC+.1)); formuleE(c,T,528,100,['3','+','5','=','8'],[tTroisC,tPlusC,tCinqC,tHuitC,tHuitC],92);
      if(T>=tCoeur-.4) ecrire(c,'par cœur !',528,640,70*zoom(T,tCoeur-.4,.4),CRAIE.jaune); }
    else if(T<re){ bandeauE(c,528,100,560,112,entreE(T,tCinqT-.2,tCinqT+.1)); formuleE(c,T,528,100,['5','+','3','=','8'],[tCinqT,tPlusT,tTroisT,tHuitT,tHuitT],92);
      if(T>=tMeme-.3) ecrire(c,'le même domino !',528,640,66*zoom(T,tMeme-.3,.4),CRAIE.jaune); }
    else { if(T>=tHuitR0) rondNombreE(c,'8',528,100,52,{z:zoom(T,tHuitR0,.5)});
      if(T>=tHuitR){ bandeauE(c,528,640,560,112,entreE(T,tHuitR-.2,tHuitR+.1)); formuleE(c,T,528,640,['8','−','3','=','5'],[tHuitR,tMoinsR,tTroisR,tCinqR2,tCinqR2],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien en tout ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien sous ma main ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['6',tqa('B'),tqa('six')],['2',tqa('C'),tqa('deux',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('4 + 2 = 6',[tQ1,tP1,tD1,tS1,tS1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['11',tqb('A',2),tqb('onze')],['4',tqb('B'),tqb('quatre',2)],['3',tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('7 − 4 = 3',[tS2b,tM2,tQ2b,tT2b,tT2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-tourner')-.6,'3 + 5<br>= 5 + 3');
  return { clips,FIN,titre:'Les dominos',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,to,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCoeur&&T<to)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
