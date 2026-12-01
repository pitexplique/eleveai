/* ============================================================
   Série Suites CE1 — PAYSAGE 04 : « Le défi des suites » (micro ce1_suite_defi), 28/11/2026.
   Voix : manim/voix/ce1-suite-defi-paysage.json (validée). La course au stade : dossards 900, 800, 700, un trou, 500 ; le vent a emporté un numéro.
   Astuce : le pas, le sens, puis le nombre manquant. Questions : 900, 800, 700, ?, 500 → A (600) ; la plante qui double 2, 4, 8, 16 → C (32).
   Ceinture jaune.
   ============================================================ */
FILMS['defi']=function(outils){
  const DUR={'00-accroche':8.87,'01-lire':7.64,'02-astuce':6.35,'03-question':16.57,'03b-reponse':6.07,
    '04-question':16.82,'04b-reponse':7.54,'05-appris':7.2,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tStade:m('00-accroche','stade'), tCour:m('00-accroche','coureurs'), tDoss:m('00-accroche','dossards'), tVent:m('00-accroche','vent'), tEmp:m('00-accroche','emporté'),
      tL:[m('01-lire','neuf'),m('01-lire','huit'),m('01-lire','sept'),m('01-lire','trou'),m('01-lire','cinq')], tRec:m('01-lire','recule'), tCent:m('01-lire','cent',1),
      tTrois:m('02-astuce','trois'), tPas:m('02-astuce','pas'), tSens:m('02-astuce','sens'), tNombre:m('02-astuce','nombre'),
      q1:[m('03-question','Neuf'),m('03-question','huit'),m('03-question','sept'),m('03-question','trou'),m('03-question','cinq')], q1Quel:m('03-question','Quel'), q1Man:m('03-question','manque'),
      r1Rec:m('03b-reponse','recule'), r1Cent:m('03b-reponse','cent'), r1:[m('03b-reponse','sept'),m('03b-reponse','six'),m('03b-reponse','cinq')],
      tPlante:m('04-question','plante'), tDouble:m('04-question','double'), q2:[m('04-question','deux'),m('04-question','quatre'),m('04-question','huit'),m('04-question','seize')], q2Ap:m('04-question','après'),
      r2Double:m('04b-reponse','double',1), r2a:m('04b-reponse','seize'), r2b:m('04b-reponse','trente-deux'), r2Ici:m('04b-reponse','Ici'),
      aSens:m('05-appris','sens'), aPas:m('05-appris','pas'), aAj:m('05-appris','ajouter'), aEnl:m('05-appris','enlever'), aDbl:m('05-appris','doubler') };
    return K; };

  const XC=[140,335,530,725,920], MAILLOT=['#e03131','#1c7ed6','#f08c00','#37b24d','#ae3ec9'], DOSS=['900','800','700','','500'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : le sens et le pas ; ajouter, enlever, doubler */
      if(T<k.aAj){ if(T>=k.aSens){ flecheS(c,420,300,260,-1,CRAIE.ret,entreE(T,k.aSens,k.aSens+.5)); flecheS(c,640,300,260,1,CRAIE.jaune,entreE(T,k.aSens,k.aSens+.5)); ecrire(c,'le sens',528,390,56*zoom(T,k.aSens,.5),CRAIE.blanc); }
        if(T>=k.aPas){ arcS(c,400,660,560,'',entreE(T,k.aPas,k.aPas+.4),CRAIE.jaune,80); ecrire(c,'le pas',528,620,56*zoom(T,k.aPas,.5),CRAIE.blanc); }
        return; }
      const L=[[k.aAj,'+10',['30','40','50'],CRAIE.jaune],[k.aEnl,'−100',['900','800','700'],CRAIE.ret],[k.aDbl,'×2',['4','8','16'],CRAIE.ok]];
      L.forEach(([t0,pas,N,coul],r)=>{ if(T<t0) return; const y=180+r*205, xs=[360,580,800];
        piluleS(c,pas,140,y,T,t0,coul,50);
        N.forEach((s,i)=>caseN(c,s,xs[i],y,140,zoom(T,t0+i*.15,.5),{h:112}));
        sautsN(c,T,xs,y-64,pas,[t0+.3,t0+.5],coul,30,34); });
      return; }
    if(T>=S.q2){ /* la plante magique double chaque jour : 2, 4, 8, 16… et après ? */
      const xs=[-40,80,200,320,440], F=[2,4,8,16,32];
      xs.forEach((x,i)=>{ const t=i<4?k.q2[i]:k.r2b; if(T<t) return; planteS(c,x,330,F[i],.62,zoom(T,t,.5),i===0?pulseS(T,k.tDouble,k.q2[0]):(i===4?pulseS(T,k.r2b):0)); });
      if(T>=k.tPlante&&T<k.q2[0]) planteS(c,-40,330,1,.62,zoom(T,k.tPlante,.5));
      rangN(c,T,xs,430,108,['2','4','8','16',T>=k.r2b?null:'?'],[...k.q2,k.q2Ap]);
      if(T>=k.r2b) caseN(c,'32',xs[4],430,108,zoom(T,k.r2b,.5),{coul:VERT_C,lueur:pulseS(T,k.r2b)});
      if(T>=S.r2) sautsBasN(c,T,xs,492,'×2',[k.r2Double,k.r2Double+.15,k.r2Double+.3,k.r2b],CRAIE.ok,34,40);
      return; }
    if(T>=S.q1){ /* 900, 800, 700, ?, 500 : quel nombre manque ? */
      const xs=[-40,80,200,320,440], y=430, vu=T>=k.r1[1];
      rangN(c,T,xs,y,108,['900','800','700',vu?null:'?','500'],k.q1,i=>({lueur:T>=S.r1?(i===2?pulseS(T,k.r1[0],k.r1[0]+.8):(i===4?pulseS(T,k.r1[2],k.r1[2]+.8):0)):0}));
      if(vu) caseN(c,'600',xs[3],y,108,zoom(T,k.r1[1],.5),{coul:VERT_C,lueur:pulseS(T,k.r1[1])});
      if(T>=S.r1) sautsN(c,T,xs,y-52,'−100',[k.r1Cent,k.r1Cent+.15,k.r1Cent+.3,k.r1Cent+.45],CRAIE.ret,34,32);
      XC.slice(0,5).forEach((_,i)=>{ if(T>=k.q1[i]) coureurS(c,xs[i],300,.5,MAILLOT[i],'',{court:0,sansDossard:true}); });
      return; }
    if(T>=S.c2){ /* l'astuce : 1 le pas, 2 le sens, 3 le nombre manquant */
      const X3=[230,528,826], txt=['le pas','le sens','le nombre'], ts=[k.tPas,k.tSens,k.tNombre];
      X3.forEach((x,i)=>{ if(T>=k.tTrois) pastilleS(c,String(i+1),x,170,52,[CRAIE.jaune,CRAIE.r1,CRAIE.ok][i],zoom(T,k.tTrois+i*.12,.5));
        if(T<ts[i]) return; const z=zoom(T,ts[i],.5); ecrire(c,txt[i],x,290,54*z,CRAIE.blanc);
        if(i===0){ arcS(c,x-90,x+90,520,'',entreE(T,ts[i],ts[i]+.4),CRAIE.jaune,70); ecrire(c,'?',x,410,60*z,CRAIE.jaune); }
        if(i===1){ flecheS(c,x,410,180,-1,CRAIE.ret,entreE(T,ts[i],ts[i]+.4)); flecheS(c,x,520,180,1,CRAIE.jaune,entreE(T,ts[i],ts[i]+.4)); }
        if(i===2) caseN(c,'',x,470,150,z,{trou:true,lueur:pulseS(T,ts[i])}); });
      return; }
    /* l'accroche et 01 : la course au stade, les dossards ; le vent emporte un numéro */
    if(T>=k.tStade) pisteS(c,600,120);
    const lit=T>=S.c1;
    XC.forEach((x,i)=>{ const t0=k.tCour+i*.12; if(T<t0) return;
      const perdu=i===3&&T>=k.tEmp, l=lit?pulseS(T,k.tL[i],k.tL[i]+.8):0;
      aGrandS(c,x,680,zoom(T,t0,.4),()=>coureurS(c,x,690,1.15,MAILLOT[i],T>=k.tDoss?DOSS[i]:'',{T,court:lit?.35:1,lueur:l,sansDossard:perdu&&!(lit&&T>=k.tL[3]),trou:perdu&&lit&&T>=k.tL[3]})); });
    if(T>=k.tEmp&&T<k.tEmp+1.6){ const u=entreE(T,k.tEmp,k.tEmp+1.6); dossardVoleS(c,725+460*u,500-560*u+80*Math.sin(u*9),u*7,'',1.15); }
    ventS(c,T,T>=k.tVent&&T<S.c1?1:0,0,1056,60,330);
    if(lit) sautsN(c,T,XC,330,'−100',[k.tRec,k.tRec+.15,k.tRec+.3,k.tRec+.45],CRAIE.ret,36,40);
    if(T>=k.tRec) flecheS(c,528,120,560,-1,CRAIE.ret,entreE(T,k.tRec,k.tRec+.6));
  }

  return filmSuiteCE1(outils,{ DUR, titre:'Le défi des suites', ceinture:1, dessiner,
    mini:'900, 800, 700,<br>?, 500<div style="color:#e8590c;font-size:120px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tL[4]+.5,
    questions:[
      { choix:['600','610','400'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE('900, 800, 700,',k.q1.slice(0,3)),phraseE('?, 500',k.q1.slice(3))]; },
        reponse:S=>{ const k=temps(S); return [phraseE('700 − 100 = 600',[k.r1[0],k.r1[0],k.r1[0],k.r1[1],k.r1[1]])]; } },
      { choix:['18','20','32'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE('2, 4, 8, 16, ?',[...k.q2,k.q2Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('16 × 2 = 32',[k.r2a,k.r2a,k.r2a,k.r2b,k.r2b])]; } } ] });
};
