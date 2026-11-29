/* ============================================================
   Série Suites CE2 — SHORT 04 : « Les bulles de savon » (micro ce2_suite_defi), 28/11/2026.
   Voix : manim/voix/ce2-suite-defi-short.json (validée). Chaque bulle se coupe en deux : 1, 2, 4, 8, 16…
   Combien de bulles ensuite ? A (32). Commentaire : 3, 6, 12… quel nombre vient après ? Ceinture orange.
   ============================================================ */
FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.71,'01-question':16.12,'01b-reponse':7.21,'02-commentaire':7.665,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tBul:m('00-accroche','bulles'), tPart:m('00-accroche','partout'),
      ta:[m('00-accroche','Une'),m('00-accroche','deux',2),m('00-accroche','quatre'),m('00-accroche','huit'),m('00-accroche','seize')],
      q:[m('01-question','Une'),m('01-question','deux'),m('01-question','quatre'),m('01-question','huit'),m('01-question','seize')], qComb:m('01-question','Combien'), qEns:m('01-question','ensuite'),
      rDonne:m('01b-reponse','donne'), rSeize:m('01b-reponse','seize'), rFois:m('01b-reponse','fois'), rDeux:m('01b-reponse','deux',2), r32:m('01b-reponse','trente-deux'), rPop:m('01b-reponse','Pop'),
      cn:[m('02-commentaire','trois'),m('02-commentaire','six'),m('02-commentaire','douze')], cQuel:m('02-commentaire','Quel'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XS=[110,280,450,620,790,960], YC=590, N=[1,2,4,8,16,32];
  const rayon=n=>n<=4?60:n<=8?50:n<=16?38:30;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : 3, 6, 12… */
      const xs=[190,420,650,880], y=360;
      ['3','6','12'].forEach((s,i)=>{ if(T>=k.cn[i]) carteN(c,s,xs[i],y,180,130,zoom(T,k.cn[i],.5)); });
      if(T>=k.cQuel) carteN(c,'?',xs[3],y,180,130,zoom(T,k.cQuel,.5),{trou:true,lueur:pulseS(T,k.cQuel)});
      if(T>=k.cQuel) ecrire(c,'Quel nombre vient après ?',528,150,54*zoom(T,k.cQuel,.5),CRAIE.jaune);
      if(T>=k.cRep) for(const [x,y2] of [[80,560],[528,560],[980,560]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    /* les bulles : 1 → 2 → 4 → 8 → 16 (→ 32 à la réponse) */
    let n=0, t0=0; k.ta.forEach((t,i)=>{ if(T>=t){ n=N[i]; t0=t; } });
    if(T>=k.tBul&&n===0){ n=1; t0=k.tBul; }
    if(T>=k.r32){ n=32; t0=k.r32; }
    if(n){ const rr=rayon(n), ra=rayon(Math.max(1,n/2)), u=douxE(entreE(T,t0,t0+.7));
      bullesS(c,T,n,t0,n>1?ra+(rr-ra)*u:rr); }
    /* les cartes : 1, 2, 4, 8, 16, ? → 32 */
    k.ta.forEach((t,i)=>{ if(T>=t) carteN(c,String(N[i]),XS[i],YC,136,96,zoom(T,t,.5),{lueur:T>=S.q&&T<S.r?pulseS(T,k.q[i],k.q[i]+.8):0}); });
    if(T>=k.qComb&&T<k.r32) carteN(c,'?',XS[5],YC,136,96,zoom(T,k.qComb,.5),{trou:true});
    if(T>=k.r32) carteN(c,'32',XS[5],YC,136,96,zoom(T,k.r32,.5),{coul:VERT,lueur:pulseS(T,k.r32)});
    for(let i=0;i<5;i++){ const t=k.rDonne+i*.25; if(T>=t) arcS(c,XS[i],XS[i+1],YC-56,'×2',entreE(T,t,t+.4),i===4&&T>=k.r32?CRAIE.ok:CRAIE.jaune,28); }
    if(T>=k.tPart&&T<S.q) for(const [x,y] of [[70,80],[990,90],[60,470],[1000,460]]) etincelle(c,x,y,14+6*Math.sin(T*6+x));
    if(T>=k.rPop&&T<S.com) for(const [x,y] of [[300,120],[760,140],[528,60]]) etincelle(c,x,y,22+8*Math.sin(T*7+x),'#ffffff');
  }

  return filmSuiteS(outils,{ DUR, titre:'Les bulles de savon', ceinture:2, dessiner,
    choix:['32','18','24'], bonne:0,
    phrase:S=>{ const k=temps(S); return [phraseE('1, 2, 4, 8, 16…',k.q),phraseE(`combien ensuite${NBSP}?`,[k.qComb,k.qEns])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('16 × 2 = 32',[k.rSeize,k.rFois,k.rDeux,k.r32,k.r32])]; },
    mini:S=>{ const k=temps(S); return [k.ta[4]+1.2,'1, 2, 4, 8, 16…<br>puis 24 ?'+PARI,[['1 2 4 8 16','#ffd43b'],['?','#8ce99a']]]; } });
};
