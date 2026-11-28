/* ============================================================
   Série Suites CE2 — SHORT 02 : « La pizza magique » (micro ce2_suite_regle), 28/11/2026.
   Voix : manim/voix/ce2-suite-regle-short.json (validée). La pizza se coupe toute seule : 1, 2, 4, 8 parts.
   Quelle est la règle ? C (multiplier par deux). Commentaire : 3 000, 2 700, 2 400… quelle règle ? Ceinture jaune.
   ============================================================ */
FILMS['regle']=function(outils){
  const DUR={'00-accroche':9.8,'01-question':15.375,'01b-reponse':5.875,'02-commentaire':8.825,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tPiz:m('00-accroche','pizza'), tn:[m('00-accroche','Une'),m('00-accroche','deux'),m('00-accroche','quatre'),m('00-accroche','huit')],
      tCoupe:m('00-accroche','coupe'), tQ:m('01-question','Quelle'), tR:m('01-question','règle'),
      tParts:m('01b-reponse','parts'), tDbl:m('01b-reponse','doublent'), tBon:m('01b-reponse','Bon'),
      cn:[m('02-commentaire','trois'),m('02-commentaire','deux'),m('02-commentaire','deux',2)], cQ:m('02-commentaire','Quelle'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XS=[180,420,660,900], YC=580, N=[1,2,4,8];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : 3 000, 2 700, 2 400… quelle règle ? */
      const xs=[190,528,866], y=420;
      ['3'+NBSP+'000','2'+NBSP+'700','2'+NBSP+'400'].forEach((s,i)=>{ if(T>=k.cn[i]) carteN(c,s,xs[i],y,230,120,zoom(T,k.cn[i],.5)); });
      for(let i=0;i<2;i++) if(T>=k.cQ) flecheN(c,xs[i]+124,xs[i+1]-124,y,'?',entreE(T,k.cQ+i*.2,k.cQ+i*.2+.4),CRAIE.jaune,56);
      if(T>=k.cQ) ecrire(c,'Quelle règle ?',528,190,84*zoom(T,k.cQ,.5),CRAIE.jaune);
      if(T>=k.cRep) for(const [x,y2] of [[120,190],[940,190],[528,600]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    /* la pizza : ses parts doublent à chaque nombre dit */
    let parts=1, u=1; k.tn.forEach((t,i)=>{ if(T>=t){ parts=N[i]; u=entreE(T,t,t+.45); } });
    if(T>=k.tPiz) aGrandS(c,528,270,zoom(T,k.tPiz,.5)*(1+.04*pulseS(T,k.tDbl,k.tDbl+1.2)),()=>pizzaS(c,528,270,205,parts,u,T));
    if(T>=k.tCoupe&&T<S.q) for(const [x,y] of [[290,120],[770,110],[300,430],[770,440]]) etincelle(c,x,y,16+7*Math.sin(T*6+x));
    k.tn.forEach((t,i)=>{ if(T>=t) carteN(c,String(N[i]),XS[i],YC,150,100,zoom(T,t,.5),{lueur:pulseS(T,t,t+.8)}); });
    for(let i=0;i<3;i++){ const x1=XS[i]+84, x2=XS[i+1]-84;
      if(T>=k.tQ&&T<k.tDbl) flecheN(c,x1,x2,YC,'?',entreE(T,k.tQ+i*.15,k.tQ+i*.15+.4),CRAIE.gris,40);
      if(T>=k.tDbl) flecheN(c,x1,x2,YC,'×2',entreE(T,k.tDbl+i*.2,k.tDbl+i*.2+.4),CRAIE.ok,42); }
    if(T>=k.tBon) for(const [x,y] of [[260,110],[800,110],[528,40]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'La pizza magique', ceinture:1, dessiner,
    choix:['ajouter 2','ajouter 1','<span style="font-size:.8em">multiplier par 2</span>'], bonne:2,
    phrase:S=>{ const k=temps(S); return [phraseE(`1, 2, 4, 8 : quelle règle${NBSP}?`,[...k.tn.map((_,i)=>S.m('01-question',['Une','deux','quatre','huit'][i])),k.tQ,k.tQ,k.tR])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('×2 à chaque fois',[k.tDbl,S.m('01b-reponse','à'),S.m('01b-reponse','chaque'),S.m('01b-reponse','fois')])]; },
    mini:S=>{ const k=temps(S); return [k.tn[3]+1,'1, 2, 4, 8…<br>la règle : + 2 ?'+PARI,[['1  2  4  8','#ffd43b'],['?','#8ce99a']]]; } });
};
