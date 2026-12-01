/* ============================================================
   Série Suites CE2 — PAYSAGE 04 : « Le jeu de piste » (micro ce2_suite_defi), 28/11/2026.
   Voix : manim/voix/ce2-suite-defi-paysage.json (validée). Les balises du parc : 100, 150, 200 (+50), puis les balises
   lointaines (on compte les sauts, on n'oublie pas le premier nombre).
   Questions : le 6e nombre → B (350) ; on enlève 100, le 2e est 1 000, le 1er ? → C (1 100). Ceinture orange.
   ============================================================ */
FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.91,'01-plus-loin':10.27,'02-astuce':6.35,'03-question':16.01,'03b-reponse':11.685,
    '04-question':15.635,'04b-reponse':6.65,'05-appris':7.95,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tJeu:m('00-accroche','Jeu'), tBal:m('00-accroche','balise'), tNb:m('00-accroche','nombre'), tLoin:m('00-accroche','lointaines'),
      tn:[m('01-plus-loin','Cent'),m('01-plus-loin','cent',2),m('01-plus-loin','deux')], tAj:m('01-plus-loin','ajoute'),
      tJaj:m('01-plus-loin',"j'ajoute"), tEnc:[m('01-plus-loin','encore'),m('01-plus-loin','encore',2)], tSauts:m('01-plus-loin','sauts'), tComp:m('01-plus-loin','comptant'),
      aEc:m('02-astuce',"l'écart"), aEt:m('02-astuce','étapes'), aPrem:m('02-astuce','premier'),
      q1:[m('03-question','Cent'),m('03-question','cent',2),m('03-question','deux')], q1Six:m('03-question','sixième'),
      r1:[m('03b-reponse','Cent'),m('03b-reponse','cent',2),m('03b-reponse','deux'),m('03b-reponse','deux',2),m('03b-reponse','trois'),m('03b-reponse','trois',2)],
      r1Six:m('03b-reponse','sixième'), r1Fin:m('03b-reponse','trois',3),
      q2En:m('04-question','enlève'), q2Deux:m('04-question','deuxième'), q2Mille:m('04-question','mille'), q2Prem:m('04-question','premier'),
      r2Inv:m('04b-reponse',"l'inverse"), r2Plus:m('04b-reponse','plus'), r2:m('04b-reponse','mille',2),
      fEc:m('05-appris',"l'écart"), fEt:m('05-appris','étapes'), fInv:m('05-appris',"l'inverse") };
    return K; };

  const XB=[120,300,480,660,840,1010], YB=560, NB=['100','150','200','250','300','350'];
  /* le décor du parc : le chemin, deux arbres */
  function parc(c){ cheminS(c,[[-90,590],[200,578],[520,595],[820,578],[1150,590]],60); arbreS(c,-45,520,1.1); arbreS(c,1135,520,.9); }
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : l'écart, compter les étapes, l'inverse pour revenir */
      [[k.fEc,"1. Je trouve l'écart : +50",CRAIE.jaune],[k.fEt,'2. Je compte les étapes : 1er, 2e, 3e…',CRAIE.blanc],[k.fInv,'3. En arrière : l\'inverse (− 100 → + 100)',CRAIE.ok]].forEach(([t,s,coul],i)=>{
        if(T>=t) ecrire(c,s,528,210+i*170,52*zoom(T,t,.5),coul); });
      return; }
    if(T>=S.q2){ /* question 2 : le 2e est 1 000, on enlève 100 ; le 1er ? */
      const xs=[60,400], yb=470;
      parcPetit(c);
      baliseS(c,'',xs[0],yb,280,{trou:T<k.r2,w:170,z:zoom(T,S.q2+.3,.5)});
      if(T>=k.r2) baliseS(c,'1'+NBSP+'100',xs[0],yb,280,{w:170,vert:true,lueur:pulseS(T,k.r2)});
      if(T>=k.q2Mille) baliseS(c,'1'+NBSP+'000',xs[1],yb,280,{w:170,z:zoom(T,k.q2Mille,.5)});
      rangS(c,1,xs[0],520,T,S.q2+.3,CRAIE.blanc,46); if(T>=k.q2Deux) rangS(c,2,xs[1],520,T,k.q2Deux,CRAIE.blanc,46);
      if(T>=k.q2En) arcS(c,xs[0],xs[1],190,'−100',entreE(T,k.q2En,k.q2En+.4),CRAIE.jaune,50);
      if(T>=k.r2Inv) flecheN(c,xs[1]-30,xs[0]+30,610,'+100',entreE(T,k.r2Inv,k.r2Inv+.5),CRAIE.ok,46);
      return; }
    if(T>=S.q1){ /* question 1 : 100, 150, 200… le 6e ? (deux rangées de 3 balises) */
      const P=[[-20,300],[180,300],[380,300],[-20,580],[180,580],[380,580]];
      P.forEach(([x,yb],i)=>{ const t=i<3?k.q1[i]:S.q1+.3+i*.1, tr=k.r1[i];
        if(T<t) return;
        const plein=i<3||T>=tr, vert=i===5&&T>=tr;
        baliseS(c,plein?NB[i]:'',x,yb,200,{trou:!plein,z:zoom(T,t,.5),vert,lueur:i===5?pulseS(T,k.q1Six,k.q1Six+1.2)+(vert?pulseS(T,tr):0):(T>=S.r1?pulseS(T,tr,tr+.6):0),w:130});
        rangS(c,i+1,x,yb+32,T,i===5?k.q1Six:(T>=S.r1?tr:1e9),i===5?CRAIE.jaune:CRAIE.blanc,40); });
      return; }
    /* l'accroche, plus loin, l'astuce : les 6 balises du parc */
    if(T>=k.tJeu) parc(c);
    XB.forEach((x,i)=>{ const t0=k.tBal+i*.12; if(T<t0) return;
      const plein=i<3&&T>=k.tn[i], l=(T>=k.tLoin&&T<S.c1&&i>=3)?pulseS(T,k.tLoin):(i===0&&T>=k.aPrem?pulseS(T,k.aPrem,k.aPrem+1.6):(plein&&T<k.tn[i]+.8?pulseS(T,k.tn[i]):0));
      baliseS(c,plein?NB[i]:'',x,YB,300,{trou:!plein,z:zoom(T,t0,.4),lueur:l,w:140}); });
    /* les sauts de +50 au-dessus des fanions, numérotés quand on les compte */
    const ts=[k.tAj,k.tAj+.3,k.tJaj,k.tEnc[0],k.tEnc[1]];
    for(let i=0;i<5;i++){ const t=ts[i]; if(T<t) continue; const ec=T>=k.aEc&&T<k.aEc+1.5;
      arcS(c,XB[i],XB[i+1],250,'+50',entreE(T,t,t+.4),ec?CRAIE.ok:CRAIE.jaune,45);
      if(T>=k.tComp+i*.2) etiquette(c,String(i+1),(XB[i]+XB[i+1])/2,230,T,k.tComp+i*.2,CRAIE.blanc,34); }
    if(T>=k.aEt) XB.forEach((x,i)=>rangS(c,i+1,x,650,T,k.aEt+i*.15,i===0&&T>=k.aPrem?CRAIE.jaune:CRAIE.blanc,54));
  }
  function parcPetit(c){ cheminS(c,[[-90,490],[300,478],[560,490]],50); }

  return filmSuiteCE2P(outils,{ DUR, titre:'Le jeu de piste', ceinture:2, dessiner,
    mini:'100, 150, 200…<br>le 6<sup>e</sup> : 300 ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tn[2]+.9,
    geste:(g,T,S)=>{ const k=temps(S); if(T>=k.tLoin&&T<S.c1){ g.montre(); return true; } return false; },
    questions:[
      { choix:['300','350','400'], bonne:1,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE('100, 150, 200…',k.q1),phraseE(`le 6e nombre${NBSP}?`,[m('03-question','le'),k.q1Six,m('03-question','nombre')])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('100, 150, 200, 250, 300, 350',k.r1),phraseE(`le 6e${NBSP}: 350`,[k.r1Six-.15,k.r1Six,k.r1Fin])]; } },
      { choix:['900','1'+NBSP+'010','1'+NBSP+'100'], bonne:2,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`−100`,[m('04-question','cent')]),phraseE(`à chaque fois.`,[m('04-question','à'),m('04-question','chaque'),m('04-question','fois')]),
          phraseE(`2e${NBSP}: 1${NBSP}000. 1er${NBSP}?`,[k.q2Deux,k.q2Mille,k.q2Prem])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE(`1${NBSP}000 + 100 = 1${NBSP}100`,[m('04b-reponse','mille'),k.r2Plus,m('04b-reponse','cent'),m('04b-reponse','cent'),k.r2])]; } } ] });
};
