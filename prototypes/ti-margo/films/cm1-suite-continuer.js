/* ============================================================
   Série Suites CM1 — SHORT 01 : « Le marathon de l'escargot » (micro cm1 suite continuer), 29/11/2026.
   Voix : manim/voix/cm1-suite-continuer-short.json (validée). L'escargot court sa piste : 0,2 m ; 0,4 ; 0,6… il fonce !
   Où sera-t-il ensuite ? C (0,8). Commentaire : 1 000 000, 900 000, 800 000… et après ? Ceinture orange.
   ⭐ Carte à droite sous l'ardoise, Ti Margo petit à gauche pendant la question (filmSuiteS, relu dans ce2-suite.js).
   ============================================================ */
/* L'escargot coureur : (x, yG) = le bout de son pied sur la piste (il regarde à droite) ; s l'échelle ; fonce (0 → 1) = traits de vitesse */
function escargotC1(c,x,yG,s=1,T=0,fonce=0,z=1){ if(z<=0) return; s*=Math.min(1.12,z); c.save(); c.translate(x,yG); c.scale(s,s);
  if(fonce>0){ c.globalAlpha=Math.min(1,fonce); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.lineCap='round';
    for(let i=0;i<3;i++){ const d=((T*3+i/3)%1)*30; c.beginPath(); c.moveTo(-150-d,-30-i*28); c.lineTo(-110-d,-30-i*28); c.stroke(); } c.globalAlpha=1; }
  /* le pied, long et mou */
  c.fillStyle='#e8c07d'; c.strokeStyle='#9c6b2f'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-110,0); c.quadraticCurveTo(-120,-22,-90,-26); c.lineTo(20,-30); c.quadraticCurveTo(40,-60,42,-92); c.quadraticCurveTo(48,-118,72,-116);
  c.quadraticCurveTo(96,-112,92,-82); c.quadraticCurveTo(88,-30,60,0); c.closePath(); c.fill(); c.stroke();
  /* les cornes et les yeux (ils se balancent un peu) */
  const b=Math.sin(T*3)*4;
  c.strokeStyle='#9c6b2f'; c.lineWidth=5; c.lineCap='round';
  for(const [dx,ex] of [[60,48],[84,96]]){ c.beginPath(); c.moveTo(dx,-112); c.lineTo(ex+b,-160); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+b,-166,11,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(ex+b+3,-166,5,0,7); c.fill(); }
  /* le bandeau du coureur */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(40,-104,56,12,5); c.fill();
  c.beginPath(); c.moveTo(42,-100); c.lineTo(22,-92+b); c.lineTo(26,-106+b); c.closePath(); c.fill();
  /* le sourire */
  c.strokeStyle='#5c3a1a'; c.lineWidth=3; c.beginPath(); c.arc(80,-80,9,.2,Math.PI-.4); c.stroke();
  /* la coquille en spirale */
  c.fillStyle='#d9480f'; c.strokeStyle='#7d2a07'; c.lineWidth=5; c.beginPath(); c.arc(-34,-74,56,0,7); c.fill(); c.stroke();
  c.strokeStyle='#ffc078'; c.lineWidth=6; c.beginPath();
  for(let i=0;i<=60;i++){ const a=i*.32, r=50*(1-i/66); const px=-34+Math.cos(a)*r, py=-74+Math.sin(a)*r; i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
  /* le dossard */
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-58,-60,48,34,6); c.fill(); c.stroke();
  ecrire(c,'1',-34,-42,26,'#e03131');
  /* une goutte de sueur quand il fonce */
  if(fonce>0){ c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(104,-130); c.quadraticCurveTo(116,-112,104,-106); c.quadraticCurveTo(92,-112,104,-130); c.fill(); }
  c.restore(); }
/* La banderole « MARATHON » tendue entre deux poteaux */
function banderoleC1(c,x1,x2,y,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u);
  c.fillStyle='#868e96'; for(const x of [x1,x2]) c.fillRect(x-6,y-20,12,140);
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=4; c.beginPath(); c.roundRect(x1+6,y-16,x2-x1-12,60,10); c.fill(); c.stroke();
  ecrire(c,'MARATHON',(x1+x2)/2,y+15,40,'#fff');
  c.globalAlpha=1; }

FILMS['continuer']=function(outils){
  const DUR={'00-accroche':10.475,'01-question':12.775,'01b-reponse':7.98,'02-commentaire':7.95,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tMar:m('00-accroche','marathon'), tEsc:m('00-accroche',"l'escargot"),
      tn:[m('00-accroche','deux'),m('00-accroche','quatre'),m('00-accroche','six')], tFonce:m('00-accroche','fonce'),
      qOu:m('01-question','Où'), qEns:m('01-question','ensuite'),
      rIl:m('01b-reponse','Il'), rAv:m('01b-reponse','avance'), rDeux:m('01b-reponse','deux'), r8:m('01b-reponse','huit'), rAllez:m('01b-reponse','Allez'),
      cn:[m('02-commentaire','million'),m('02-commentaire','neuf'),m('02-commentaire','huit')], cAp:m('02-commentaire','après'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const YG=330, X0=250, E=930, xv=v=>X0+v*E;   /* la piste : 0 m en x = 250, 0,2 m tous les 186 px */
  const XS=[180,420,660,900], YC=600, V=[.2,.4,.6,.8];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi du commentaire : 1 000 000, 900 000, 800 000… et après ? */
      const xs=[150,390,630,870], y=430;
      [1000000,900000,800000].forEach((n,i)=>{ if(T>=k.cn[i]) carteN(c,nbF(n),xs[i],y,220,120,zoom(T,k.cn[i],.5)); });
      for(let i=0;i<3;i++) if(T>=k.cAp) flecheN(c,xs[i]+116,xs[i+1]-116,y,'',entreE(T,k.cAp+i*.15,k.cAp+i*.15+.4),CRAIE.gris);
      if(T>=k.cAp){ carteN(c,'?',xs[3],y,220,120,zoom(T,k.cAp,.5),{trou:true,lueur:pulseS(T,k.cAp)}); ecrire(c,'Et après ?',528,600,64*zoom(T,k.cAp,.5),CRAIE.jaune); }
      if(T>=S.com+.1) aGrandS(c,528,250,zoom(T,S.com+.1,.5),()=>{ c.fillStyle='#8a5a2b'; c.fillRect(330,262,400,10); escargotC1(c,470,262,.95,T,0); });
      if(T>=k.cRep) for(const [x,y2] of [[120,150],[940,150],[528,680]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    /* la piste, la banderole, l'arrivée */
    if(T>=k.tMar){ const u=entreE(T,k.tMar,k.tMar+.5); c.globalAlpha=u;
      c.fillStyle='#8a5a2b'; c.fillRect(20,YG,1016,14); c.fillStyle='rgba(255,255,255,.5)'; for(let x=60;x<1010;x+=60) c.fillRect(x,YG+5,30,4);
      c.globalAlpha=1;
      banderoleC1(c,260,800,60,u); }
    /* les repères de la piste : 0, puis chaque distance dite */
    const lab=[[0,k.tMar],...V.map((v,i)=>[v,i<3?k.tn[i]:k.r8])];
    lab.forEach(([v,t])=>{ if(T<t) return; const x=xv(v), j=V.indexOf(v), dit=j>=0&&j<3&&T>=S.q&&T<S.r;
      c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x,YG+14); c.lineTo(x,YG+36); c.stroke();
      ecrire(c,v?nbF(v)+NBSP+'m':'0',x,YG+66,34*zoom(T,t,.5),v===.8?CRAIE.ok:dit?CRAIE.jaune:CRAIE.blanc); });
    if(T>=k.qOu&&T<k.r8){ const x=xv(.8); c.strokeStyle=CRAIE.jaune; c.lineWidth=4; c.setLineDash([8,7]); c.beginPath(); c.moveTo(x,YG+14); c.lineTo(x,YG+36); c.stroke(); c.setLineDash([]);
      ecrire(c,'?',x,YG+66,44*zoom(T,k.qOu,.5),CRAIE.jaune); }
    /* l'escargot : il glisse d'une distance à la suivante ; à la réponse, il file jusqu'à 0,8 m */
    if(T>=k.tEsc){ let v=0; k.tn.forEach((t,i)=>{ const p=i?V[i-1]:0; if(T>=t-.45) v=p+(V[i]-p)*douxE(entreE(T,t-.45,t+.15)); });
      if(T>=k.r8-.5) v=.6+.2*douxE(entreE(T,k.r8-.5,k.r8+.2));
      const fonce=T>=k.tFonce&&T<S.q?1:T>=k.r8-.5&&T<S.com?1:0;
      escargotC1(c,xv(v)-100,YG,1.15,T,fonce,zoom(T,k.tEsc,.5)); }
    /* les cartes : 0,2 m ; 0,4 m ; 0,6 m ; ? → 0,8 m */
    k.tn.forEach((t,i)=>{ if(T>=t) carteN(c,nbF(V[i])+NBSP+'m',XS[i],YC,190,100,zoom(T,t,.5)); });
    if(T>=k.qOu&&T<k.r8) carteN(c,'?',XS[3],YC,190,100,zoom(T,k.qOu,.5),{trou:true});
    if(T>=k.r8) carteN(c,nbF(.8)+NBSP+'m',XS[3],YC,190,100,zoom(T,k.r8,.5),{coul:VERT,lueur:pulseS(T,k.r8)});
    for(let i=0;i<3;i++){ const t=k.rAv+i*.25; if(T>=t) arcS(c,XS[i],XS[i+1],YC-58,'+'+NBSP+nbF(.2),entreE(T,t,t+.4),i===2&&T>=k.r8?CRAIE.ok:CRAIE.jaune,40); }
    if(T>=k.tFonce&&T<S.q) for(const [x,y] of [[150,190],[960,200]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
    if(T>=k.rAllez) for(const [x,y] of [[160,220],[400,200],[650,230]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:"L'escargot coureur", ceinture:2, dessiner,
    choix:[nbF(.7),nbF(1.2),nbF(.8)], bonne:2,
    phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`Où sera l'escargot ensuite${NBSP}?`,[k.qOu,m('01-question','sera'),m('01-question',"l'escargot"),k.qEns])]; },
    reponse:S=>{ const k=temps(S); return [phraseE(`0,6 + 0,2 = 0,8`,[k.rIl,k.rAv,k.rDeux,k.r8,k.r8])]; },
    mini:S=>{ const k=temps(S); return [k.tn[2]+.9,`0,2 ; 0,4 ; 0,6…<br>puis 0,7 ?`+PARI,[['0,2  0,4  0,6','#ffd43b'],['?','#8ce99a']]]; } });
};
