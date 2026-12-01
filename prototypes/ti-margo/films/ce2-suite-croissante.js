/* ============================================================
   Série Suites CE2 — SHORT 03 : « Le ballon s'envole » (micro ce2_suite_croissante_decroissante), 28/11/2026.
   Voix : manim/voix/ce2-suite-croissante-short.json (validée). Le ballon monte : 100 m, 300, 600, 1 000 m.
   Cette suite est… A (croissante). Commentaire : 5, 5, 5, 5… croissante, décroissante, ou ni l'une ni l'autre ? Ceinture jaune.
   ============================================================ */
FILMS['croissante']=function(outils){
  const DUR={'00-accroche':9.93,'01-question':15.99,'01b-reponse':6.085,'02-commentaire':10.505,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tBal:m('00-accroche','ballon'), tEnv:m('00-accroche',"s'envole"),
      ta:[m('00-accroche','Cent'),m('00-accroche','trois'),m('00-accroche','six'),m('00-accroche','mille')], tAu:m('00-accroche','Au'),
      q:[m('01-question','Cent'),m('01-question','trois'),m('01-question','six'),m('01-question','mille')],
      rGr:m('01b-reponse','grand'), rMonte:m('01b-reponse','monte'),
      c5:[1,2,3,4].map(n=>m('02-commentaire','cinq',n)), cCr:m('02-commentaire','Croissante'), cDe:m('02-commentaire','décroissante'), cNi:m('02-commentaire','ni'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const ALT=[100,300,600,1000], Y0=500, E=.42, XB=605, XS=[290,500,710,920], YC=590;
  const yAlt=a=>Y0-a*E;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : 5, 5, 5, 5… */
      const xs=[170,400,630,860], y=230;
      k.c5.forEach((t,i)=>{ if(T>=t) carteN(c,'5',xs[i],y,150,130,zoom(T,t,.5)); });
      for(let i=0;i<3;i++) signeN(c,'?',(xs[i]+xs[i+1])/2,y,T,k.c5[3]+.3+i*.15,CRAIE.gris,56);
      [[k.cCr,'croissante ?',CRAIE.ok],[k.cDe,'décroissante ?',CRAIE.r0],[k.cNi,"ni l'une ni l'autre ?",CRAIE.jaune]].forEach(([t,s,coul],i)=>{
        if(T>=t) ecrire(c,s,528,410+i*72,56*zoom(T,t,.5),coul); });
      if(T>=k.cRep) for(const [x,y2] of [[90,230],[980,230],[90,480],[980,480]]) etincelle(c,x,y2,16+7*Math.sin(T*6+x));
      return; }
    /* l'échelle des altitudes */
    if(T>=k.tBal){ const u=entreE(T,k.tBal,k.tBal+.5); c.globalAlpha=u;
      c.strokeStyle=CRAIE.blanc; c.lineWidth=6; c.beginPath(); c.moveTo(110,Y0); c.lineTo(110,yAlt(1050)); c.stroke();
      c.fillStyle=CRAIE.blanc; c.beginPath(); c.moveTo(110,yAlt(1050)-24); c.lineTo(94,yAlt(1050)+4); c.lineTo(126,yAlt(1050)+4); c.closePath(); c.fill();
      c.fillStyle='#8a5a2b'; c.fillRect(40,Y0,180,12); ecrire(c,'0',80,Y0-22,30,CRAIE.gris); c.globalAlpha=1;
      nuageS(c,820,140,1.1); nuageS(c,360,250,.8); }
    ALT.forEach((a,i)=>{ const t=k.ta[i]; if(T<t) return; const y=yAlt(a);
      c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(96,y); c.lineTo(124,y); c.stroke();
      ecrire(c,nb(a)+NBSP+'m',136,y,42*zoom(T,t,.5),T>=S.q&&T<S.com&&T>=k.q[i]?CRAIE.jaune:CRAIE.blanc,'left');
      if(T<k.tAu+1) pointilleS(c,300,XB-70,y); });
    /* le ballon : il monte d'une altitude à la suivante, puis s'en va ; il revient filer au « monte » de la réponse */
    let yb=null;
    if(T>=k.tBal&&T<k.tAu+1.5){ let a=0; ALT.forEach((v,i)=>{ const t=k.ta[i], p=i?ALT[i-1]:0; if(T>=t-.5) a=p+(v-p)*douxE(entreE(T,t-.5,t+.2)); });
      yb=yAlt(a)-60*(a<1)*0; if(T>=k.tAu) yb-=500*douxE(entreE(T,k.tAu,k.tAu+1.5)); }
    if(T>=k.rMonte&&T<S.com) yb=Y0-640*douxE(entreE(T,k.rMonte,k.rMonte+2.2));
    if(yb!==null) ballonS(c,XB,yb,58,T,T<k.tBal+.5?zoom(T,k.tBal,.5):1);
    /* les cartes : 100, 300, 600, 1 000 */
    k.ta.forEach((t,i)=>{ if(T>=t) carteN(c,nb(ALT[i]),XS[i],YC,170,96,zoom(T,t,.5),{lueur:T>=S.q&&T<S.com?pulseS(T,k.q[i],k.q[i]+.8):0}); });
    for(let i=0;i<3;i++) signeN(c,'<',(XS[i]+XS[i+1])/2,YC,T>=S.r?T:-1,k.rGr+i*.2,CRAIE.jaune,48);
  }

  return filmSuiteS(outils,{ DUR, titre:"Le ballon s'envole", ceinture:1, dessiner,
    choix:['croissante','décroissante',`<span style="font-size:.82em">ni l'une ni l'autre</span>`], bonne:0,
    phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`100, 300, 600, 1${NBSP}000. Cette suite est…`,[...k.q,m('01-question','Cette'),m('01-question','suite'),m('01-question','est')])]; },
    reponse:S=>{ const k=temps(S), m=S.m; return [phraseE('Chaque nombre',[m('01b-reponse','Chaque'),m('01b-reponse','nombre')]),phraseE('est plus grand',[m('01b-reponse','est'),m('01b-reponse','plus'),k.rGr]),
      phraseE('la suite monte',[m('01b-reponse','la'),m('01b-reponse','suite'),k.rMonte])]; },
    mini:S=>{ const k=temps(S); return [k.ta[3]+.4,`100, 300, 600, 1${NBSP}000…<br>décroissante ?`+PARI,[[`100 300 600 1${NBSP}000`,'#ffd43b'],['?','#8ce99a']]]; } });
};
