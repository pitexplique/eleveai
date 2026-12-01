/* ============================================================
   Série Suites CE2 — SHORT 01 : « Les pas de Papi » (micro ce2_suite_continuer), 28/11/2026.
   Voix : manim/voix/ce2-suite-continuer-short.json (validée). La montre de Papi compte ses pas : 2 000, 4 000, 6 000…
   Papi s'endort sur le banc, se réveille : combien ensuite ? B (8 000). Commentaire : 9 000, 8 500, 8 000… et après ?
   Ceinture jaune. ⭐ Carte à droite sous l'ardoise, Ti Margo petit à gauche pendant la question (filmSuiteS).
   ============================================================ */
FILMS['continuer']=function(outils){
  const DUR={'00-accroche':9.185,'01-question':14.695,'01b-reponse':6.91,'02-commentaire':7.915,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tPapi:m('00-accroche','Papi'), tMon:m('00-accroche','montre'), tPas:m('00-accroche','pas'),
      tn:[m('00-accroche','deux'),m('00-accroche','quatre'),m('00-accroche','six')], tDort:m('00-accroche',"s'endort"),
      tRev:m('01-question','réveille'), tRep:m('01-question','repart'), tComb:m('01-question','Combien'),
      tDeux:m('01b-reponse','Deux'), t8:m('01b-reponse','huit'), tAllez:m('01b-reponse','Allez'),
      cn:[m('02-commentaire','neuf'),m('02-commentaire','huit'),m('02-commentaire','huit',2)], cAp:m('02-commentaire','après'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XS=[180,420,660,900], YC=590;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi du commentaire : 9 000, 8 500, 8 000… et après ? */
      const xs=[150,390,630,870], y=400;
      ['9'+NBSP+'000','8'+NBSP+'500','8'+NBSP+'000'].forEach((s,i)=>{ if(T>=k.cn[i]) carteN(c,s,xs[i],y,210,120,zoom(T,k.cn[i],.5)); });
      if(T>=k.cAp) carteN(c,'?',xs[3],y,210,120,zoom(T,k.cAp,.5),{trou:true,lueur:pulseS(T,k.cAp)});
      if(T>=S.com+.1) montreS(c,528,170,300,'?',zoom(T,S.com+.1,.5));
      if(T>=k.cRep) for(const [x,y2] of [[150,600],[528,620],[900,600]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    const dort=T<k.tRev?douxE(entreE(T,k.tDort,k.tDort+.8)):1-douxE(entreE(T,k.tRev,k.tRev+.5));
    if(T>=k.tPapi){ aGrandS(c,800,330,1.1*zoom(T,k.tPapi,.5),()=>{ bancS(c,800,330,340); papiS(c,800,330,T,dort,T>=k.tMon?(1-dort)*entreE(T,k.tMon,k.tMon+.4):0); }); }
    /* la montre, vue de près */
    let s='', l=0;
    k.tn.forEach((t,i)=>{ if(T>=t){ s=nb(2000*(i+1)); l=pulseS(T,t,t+.8); } });
    if(T>=k.tComb) s='?'; if(T>=k.t8){ s=nb(8000); l=pulseS(T,k.t8,k.t8+1.5); }
    if(T>=k.tMon) montreS(c,300,220,380,s,zoom(T,k.tMon,.5),l);
    /* les cartes : 2 000, 4 000, 6 000, ? → 8 000 */
    k.tn.forEach((t,i)=>{ if(T>=t) carteN(c,nb(2000*(i+1)),XS[i],YC,190,100,zoom(T,t,.5)); });
    if(T>=k.tComb&&T<k.t8) carteN(c,'?',XS[3],YC,190,100,zoom(T,k.tComb,.5),{trou:true});
    if(T>=k.t8) carteN(c,nb(8000),XS[3],YC,190,100,zoom(T,k.t8,.5),{coul:VERT,lueur:pulseS(T,k.t8)});
    for(let i=0;i<3;i++){ const t=i<2?k.tn[i+1]-.25:k.tDeux+.3; if(i===2&&T<S.r) continue;
      if(T>=t) arcS(c,XS[i],XS[i+1],YC-58,'+2'+NBSP+'000',entreE(T,t,t+.4),i===2&&T>=k.t8?CRAIE.ok:CRAIE.jaune,40); }
    if(T>=k.tAllez) for(const [x,y] of [[560,120],[580,380],[1000,90]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'Les pas de Papi', ceinture:1, dessiner,
    choix:['6'+NBSP+'001','8'+NBSP+'000','10'+NBSP+'000'], bonne:1,
    phrase:S=>{ const k=temps(S); return [phraseE('Combien ensuite ?',[k.tComb,S.m('01-question','ensuite'),S.m('01-question','ensuite')])]; },
    reponse:S=>{ const k=temps(S); return [phraseE(`6${NBSP}000 + 2${NBSP}000 = 8${NBSP}000`,[k.tDeux,k.tDeux,k.tDeux,k.t8,k.t8])]; },
    mini:S=>{ const k=temps(S); return [k.tn[2]+.8,`2${NBSP}000, 4${NBSP}000, 6${NBSP}000…<br>puis 6${NBSP}001 ?`+PARI,[[`2${NBSP}000 4${NBSP}000 6${NBSP}000`,'#ffd43b'],['?','#8ce99a']]]; } });
};
