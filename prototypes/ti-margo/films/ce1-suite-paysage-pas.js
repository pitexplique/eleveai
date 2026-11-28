/* ============================================================
   Série Suites CE1 — PAYSAGE 02 : « Trouver le pas » (micro ce1_suite_pas), 28/11/2026.
   Voix : manim/voix/ce1-suite-pas-paysage.json (validée). Le kangourou saute le long d'une règle géante : 35, 40, 45, 50 → le pas, c'est 5.
   Questions : 180, 182, 184, 186 → B (2) ; 120, 220, 320 → C (100). Ceinture blanche.
   ============================================================ */
FILMS['pas']=function(outils){
  const DUR={'00-accroche':8.78,'01-pas':10.94,'02-astuce':8.59,'03-question':16.39,'03b-reponse':5.86,
    '04-question':12.85,'04b-reponse':6.72,'05-appris':7.12,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tKan:m('00-accroche','kangourou'), tSaute:m('00-accroche','saute'), tRegle:m('00-accroche','règle'), tSaut:m('00-accroche','saut'), tComb:m('00-accroche','combien'),
      tN:[m('01-pas','trente-cinq',1),m('01-pas','quarante',1),m('01-pas','quarante-cinq'),m('01-pas','cinquante')],
      t35b:m('01-pas','trente-cinq',2), t40b:m('01-pas','quarante',2), tCinq1:m('01-pas','cinq',1), tPas:m('01-pas','pas'), tCinq2:m('01-pas','cinq',2),
      tRegarde:m('02-astuce','regarde'), tDeux:m('02-astuce','deux'), tVois:m('02-astuce','voisins'), tAv:m('02-astuce','avance'), tRec:m('02-astuce','recule'),
      q1:[m('03-question','Cent',1),m('03-question','cent',2),m('03-question','cent',3),m('03-question','cent',4)], q1Quel:m('03-question','Quel'), q1Pas:m('03-question','pas'),
      r1De:m('03b-reponse','De'), r1a:m('03b-reponse','cent',1), r1A:m('03b-reponse','à'), r1b:m('03b-reponse','cent',2), r1Deux:m('03b-reponse','deux'),
      q2:[m('04-question','Cent'),m('04-question','deux'),m('04-question','trois')], q2Quel:m('04-question','Quel'), q2Pas:m('04-question','pas'),
      r2Cent:m('04b-reponse','centaines'), r2Un:m('04b-reponse','un'), r2On:m('04b-reponse','On'), r2Av:m('04b-reponse','avance'), r2De:m('04b-reponse','de',2), r2C:m('04b-reponse','cent'),
      aSaut:m('05-appris','saut'), aVois:m('05-appris','voisins'), aTrouve:m('05-appris','trouve'), aCont:m('05-appris','continue') };
    return K; };

  const V0=33, V1=52, XR1=90, XR2=966, YR=520, X=v=>XR1+(XR2-XR1)*(v-V0)/(V1-V0);
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : le saut entre deux voisins, puis on continue */
      const xs=[330,530,730,930], y=380;
      aGrandS(c,130,y+100,zoom(T,S.ap+.2,.5),()=>kangourouS(c,110,y+100,1.05));
      rangN(c,T,xs,y,165,['35','40','45',T>=k.aCont?null:'?'],[S.ap+.3,S.ap+.45,S.ap+.6,S.ap+.75],i=>({lueur:i<2?pulseS(T,k.aVois,k.aTrouve):0}));
      if(T>=k.aCont) caseN(c,'50',xs[3],y,165,zoom(T,k.aCont,.5),{coul:VERT_C,lueur:pulseS(T,k.aCont)});
      sautsN(c,T,xs,y-78,'+5',[k.aSaut,k.aTrouve,k.aCont],CRAIE.jaune,46,44);
      return; }
    if(T>=S.q2){ /* 120, 220, 320 : quel est le pas ? */
      const xs=[0,200,400], y=420, u=entreE(T,k.r2Cent,k.r2Cent+.4);
      rangN(c,T,xs,y,170,['120','220','320'],k.q2,()=>({idx:0,u}));
      sautsN(c,T,xs,y-80,i=>T>=k.r2C?'+100':'?',[k.q2[1],k.q2[2]],T>=k.r2C?CRAIE.ok:CRAIE.jaune,46,44);
      return; }
    if(T>=S.q1){ /* 180, 182, 184, 186 : quel est le pas ? */
      const xs=[-25,128,281,434], y=420;
      rangN(c,T,xs,y,132,['180','182','184','186'],k.q1,i=>({lueur:i<2?pulseS(T,k.r1a,k.r1Deux+1):0}));
      sautsN(c,T,xs,y-75,i=>T>=k.r1Deux?'+2':'?',[k.q1[1],k.q1[2],k.q1[3]],T>=k.r1Deux?CRAIE.ok:CRAIE.jaune,40,40);
      return; }
    if(T>=S.c2){ /* l'astuce : deux nombres voisins ; de combien on avance ? de combien on recule ? */
      if(T>=k.tRegarde) loupeS(c,900,130,46);
      rangN(c,T,[330,730],400,230,['40','45'],[k.tDeux,k.tDeux+.2],()=>({lueur:pulseS(T,k.tVois,k.tAv)}));
      if(T>=k.tAv){ arcS(c,350,710,305,'',entreE(T,k.tAv,k.tAv+.5),CRAIE.jaune,80); if(T>=k.tAv+.3) ecrire(c,'+ ?',530,180,56*zoom(T,k.tAv+.3,.5),CRAIE.jaune); }
      if(T>=k.tRec){ c.save(); c.translate(0,1000); c.scale(1,-1); arcS(c,710,350,500,'',entreE(T,k.tRec,k.tRec+.5),CRAIE.ret,80); c.restore(); if(T>=k.tRec+.3) ecrire(c,'− ?',530,640,56*zoom(T,k.tRec+.3,.5),CRAIE.ret); }
      return; }
    /* l'accroche et 01 : la règle géante, le kangourou saute de 5 en 5 */
    regleS(c,XR1,XR2,YR,V0,V1);
    if(T<k.tKan) return;
    /* la position du kangourou : 35, puis un saut vers 40, 45, 50 (chaque saut finit quand le nombre est dit) */
    let pos=[X(35),YR], pli=0; const N=[35,40,45,50];
    for(let i=1;i<4;i++){ const t1=k.tN[i], t0=t1-.55; if(T>=t1) pos=[X(N[i]),YR]; else if(T>=t0){ pos=sautE([X(N[i-1]),YR],[X(N[i]),YR],entreE(T,t0,t1),230); break; } else break; }
    if(T<S.c1){ for(const t of [k.tSaute,k.tSaut]) if(T>=t&&T<t+.55) pos=[pos[0],YR-90*Math.sin(Math.PI*(T-t)/.55)]; }
    aGrandS(c,pos[0],pos[1],zoom(T,k.tKan,.5),()=>kangourouS(c,pos[0],pos[1],1.2,pli));
    if(T>=k.tComb&&T<S.c1){ arcS(c,X(35)+10,X(40)-10,YR-14,'',entreE(T,k.tComb,k.tComb+.4),CRAIE.jaune,230); if(T>=k.tComb+.3) ecrire(c,'?',(X(35)+X(40))/2,YR-290,70*zoom(T,k.tComb+.3,.5),CRAIE.jaune); }
    if(T>=S.c1){
      for(let i=1;i<4;i++){ const t0=k.tN[i]-.55; if(T>=t0) arcS(c,X(N[i-1])+10,X(N[i])-10,YR-14,'',entreE(T,t0,k.tN[i]),CRAIE.jaune,230);
        const tl=i===1?k.tCinq1:k.tCinq2; if(T>=tl) ecrire(c,'+5',(X(N[i-1])+X(N[i]))/2,YR-290,58*zoom(T,tl,.5),CRAIE.jaune); }
      N.forEach((v,i)=>{ if(T>=k.tN[i]){ const l=i===0?pulseS(T,k.t35b,k.tCinq1):(i===1?pulseS(T,k.t40b,k.tCinq1):0);
        etiquette(c,String(v),X(v),668,T,k.tN[i],l>0?CRAIE.ok:CRAIE.jaune,62); } });
      if(T>=k.tCinq2){ const z=zoom(T,k.tCinq2,.5); c.fillStyle='rgba(255,212,59,.18)'; c.beginPath(); c.roundRect(528-190*z,60,380*z,100,50); c.fill(); ecrire(c,'le pas : 5',528,112,62*z,CRAIE.jaune); }
    }
  }

  return filmSuiteCE1(outils,{ DUR, titre:'Trouver le pas', ceinture:0, dessiner,
    mini:'35, 40, 45, 50<br>quel est le pas ?<div style="color:#e8590c;font-size:120px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tN[3]+.4,
    questions:[
      { choix:['1','2','4'], bonne:1,
        phrase:S=>{ const k=temps(S); return [phraseE('180, 182, 184, 186',k.q1),phraseE('Quel est le pas ?',[k.q1Quel,k.q1Quel,k.q1Pas,k.q1Pas,k.q1Pas])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('De 180 à 182 : +2',[k.r1De,k.r1a,k.r1A,k.r1b,k.r1b,k.r1Deux])]; } },
      { choix:['1','10','100'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE('120, 220, 320',k.q2),phraseE('Quel est le pas ?',[k.q2Quel,k.q2Quel,k.q2Pas,k.q2Pas,k.q2Pas])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('On avance de 100',[k.r2On,k.r2Av,k.r2De,k.r2C])]; } } ] });
};
