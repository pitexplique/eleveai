/* ============================================================
   Série Suites CE2 — PAYSAGE 02 : « Trouver la règle » (micro ce2_suite_regle), 28/11/2026.
   Voix : manim/voix/ce2-suite-regle-paysage.json (validée). L'escalier de cubes : 4, 8, 12, 16 (ajouter 4).
   Les tas de cubes qui doublent : 3, 6, 12, 24 (multiplier par 2).
   Questions : 2 500, 2 000, 1 500, 1 000 → B (enlever 500) ; 5, 10, 20, 40 → A (multiplier par 2). Ceinture jaune.
   ============================================================ */
FILMS['regle']=function(outils){
  const DUR={'00-accroche':9.255,'01-ajouter':11.2,'02-doubler':13.55,'03-question':17.54,'03b-reponse':7.87,
    '04-question':16.28,'04b-reponse':8.37,'05-appris':9.655,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tEsc:m('00-accroche','escalier'), tComb:m('00-accroche','Combien'), tCher:m('00-accroche','cherche'),
      ta:[m('01-ajouter','Quatre'),m('01-ajouter','huit'),m('01-ajouter','douze'),m('01-ajouter','seize')], tP4:m('01-ajouter','quatre',3), tPar:m('01-ajouter','Pareil'),
      tReg1:m('01-ajouter','règle'), tAj:m('01-ajouter','ajouter'),
      td:[m('02-doubler','Trois'),m('02-doubler','six'),m('02-doubler','douze'),m('02-doubler','vingt-quatre')], tEc:m('02-doubler','écarts'),
      tF1:m('02-doubler','fois'), tF2:m('02-doubler','fois',2), tReg2:m('02-doubler','règle'), tMul:m('02-doubler','multiplier'),
      q1:[m('03-question','Deux'),m('03-question','deux',2),m('03-question','mille',3),m('03-question','mille',4)], q1Q:m('03-question','Quelle'), q1R:m('03-question','règle'),
      r1Desc:m('03b-reponse','descendent'), r1Cinq:m('03b-reponse','cinq'), r1En:m('03b-reponse','enlever'),
      q2:[m('04-question','Cinq'),m('04-question','dix'),m('04-question','vingt'),m('04-question','quarante')], q2Q:m('04-question','Quelle'), q2R:m('04-question','règle'),
      r2:[m('04b-reponse','fois'),m('04b-reponse','fois',2),m('04b-reponse','double')],
      aComp:m('05-appris','compare'), aAj:m('05-appris','Ajouter'), aEn:m('05-appris','enlever'), aDb:m('05-appris','doubler'), aTous:m('05-appris','tous') };
    return K; };

  const XS=[250,470,690,910];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : je compare deux voisins, ajouter / enlever / doubler, je vérifie */
      const L=[[k.aAj,'4','8','+4'],[k.aEn,'2'+NBSP+'000','1'+NBSP+'500','−500'],[k.aDb,'3','6','×2']];
      L.forEach(([t,a,b,r],i)=>{ const y=190+i*180, t0=i===0?k.aComp:t; if(T<t0) return;
        carteN(c,a,330,y,190,110,zoom(T,t0,.5)); carteN(c,b,730,y,190,110,zoom(T,t0+.15,.5));
        flecheN(c,440,620,y,T>=t?r:'?',entreE(T,t0+.2,t0+.6),T>=t?CRAIE.jaune:CRAIE.gris,52);
        if(T>=k.aTous+i*.2) ecrire(c,'✓',900,y,80*zoom(T,k.aTous+i*.2,.5),CRAIE.ok); });
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q){ /* les questions : 4 cartes, une barre au-dessus de chacune (sa hauteur suit le nombre) */
      const xs=[-20,130,280,430], y=470, B=320;
      const N=q===1?['2'+NBSP+'500','2'+NBSP+'000','1'+NBSP+'500','1'+NBSP+'000']:['5','10','20','40'];
      const H=q===1?[200,160,120,80]:[20,40,80,160], tq=q===1?k.q1:k.q2;
      tq.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,130,90,zoom(T,t,.5)); barreN(c,xs[i],B,70,H[i],COUL_CUBE[i],zoom(T,t,.5)); });
      const ta=q===1?[k.r1Desc,k.r1Desc+.3,k.r1Desc+.6]:k.r2, pas=q===1?'−500':'×2';
      for(let i=0;i<3;i++){ const t=ta[i]; if(T>=t) arcS(c,xs[i],xs[i+1],417,pas,entreE(T,t,t+.4),CRAIE.ok,40); }
      return; }
    if(T>=S.c2){ /* les tas qui doublent : 3, 6, 12, 24 (lignes de 3 cubes) */
      const SOL=480;
      k.td.forEach((t,i)=>{ const n=3*2**i; if(T<t-.3) return; marcheS(c,XS[i],SOL,n,3,34,COUL_CUBE[i],entreE(T,t-.3,t+.2),pulseS(T,t,t+.8)*.8);
        if(T>=t) carteN(c,String(n),XS[i],620,124,90,zoom(T,t,.5)); });
      /* d'abord les écarts (gris) qui grandissent, puis × 2 */
      const tx=[k.tF1,k.tF2,k.tMul];
      for(let i=0;i<3;i++){ if(T>=k.tEc+i*.25&&T<tx[i]) flecheN(c,XS[i]+68,XS[i+1]-68,620,'+'+3*2**i,entreE(T,k.tEc+i*.25,k.tEc+i*.25+.4),CRAIE.gris,38);
        if(T>=tx[i]) flecheN(c,XS[i]+68,XS[i+1]-68,620,'×2',entreE(T,tx[i],tx[i]+.4),CRAIE.jaune,40); }
      if(T>=k.tReg2) ecrire(c,'Règle : × 2',528,90,64*zoom(T,k.tReg2,.5),CRAIE.ok);
      return; }
    /* l'escalier : 4, 8, 12, 16 cubes (lignes de 2) */
    const SOL=500;
    XS.forEach((x,i)=>{ const n=4*(i+1), t0=k.tEsc+i*.35; if(T<t0) return;
      marcheS(c,x,SOL,n,2,44,COUL_CUBE[i],entreE(T,t0,t0+.6),T>=S.c1?pulseS(T,k.ta[i],k.ta[i]+.8)*.8:0);
      if(T>=k.tComb&&T<S.c1) ecrire(c,'?',x,SOL-n*22-50,70*zoom(T,k.tComb+i*.15,.5),CRAIE.jaune);
      if(T>=S.c1&&T>=k.ta[i]) carteN(c,String(n),x,620,124,90,zoom(T,k.ta[i],.5)); });
    if(T>=S.c1) for(let i=0;i<3;i++){ const t=i===0?k.tP4:k.tPar+(i-1)*.3; if(T>=t) flecheN(c,XS[i]+68,XS[i+1]-68,620,'+4',entreE(T,t,t+.4),CRAIE.jaune,40); }
    if(T>=k.tReg1) ecrire(c,'Règle : ajouter 4',528,70,60*zoom(T,k.tReg1,.5),CRAIE.ok);
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Trouver la règle', ceinture:1, dessiner,
    mini:'3, 6, 12, 24…<br>la règle : + 3 ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).td[3]+1,
    questions:[
      { choix:['<span class="moyen">ajouter 500</span>','<span class="moyen">enlever 500</span>','<span class="moyen">enlever 50</span>'], bonne:1,
        phrase:S=>{ const k=temps(S); return [phraseE(`2${NBSP}500, 2${NBSP}000, 1${NBSP}500, 1${NBSP}000. Quelle règle${NBSP}?`,[...k.q1,k.q1Q,k.q1R])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE('−500 à chaque fois',[k.r1Cinq,m('03b-reponse','à'),m('03b-reponse','chaque'),m('03b-reponse','fois')])]; } },
      { choix:['<span class="moyen" style="font-size:.7em">multiplier par 2</span>','ajouter 5','ajouter 10'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE(`5, 10, 20, 40. Quelle règle${NBSP}?`,[...k.q2,k.q2Q,k.q2R])]; },
        reponse:S=>{ const m=S.m, f1=m('04b-reponse','fois'), d1=m('04b-reponse','dix'), f2=m('04b-reponse','fois',2), v=m('04b-reponse','vingt');
          return [phraseE('5 × 2 = 10',[m('04b-reponse','Cinq'),f1,m('04b-reponse','deux'),d1,d1]),phraseE('10 × 2 = 20',[m('04b-reponse','dix',2),f2,m('04b-reponse','deux',2),v,v])]; } } ] });
};
