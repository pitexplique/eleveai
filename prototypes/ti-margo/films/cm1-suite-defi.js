/* ============================================================
   Série Suites CM1 — SHORT 04 : « Le wagon disparu » (micro cm1 suite défi), 29/11/2026.
   Voix : manim/voix/cm1-suite-defi-short.json (validée). Le petit train de la suite : 1,5 ; 3 ; un trou ; 12 ; 24.
   Quel nombre manque ? C (6) : on double. Commentaire : 1 000, 500, 250… et après ? Ceinture orange.
   ⭐ La locomotive à gauche, cinq wagons portent les nombres ; le wagon vide a une plaque « ? » (la loupe le cherche).
   ============================================================ */
/* La locomotive : (x, yR) = le milieu, posée sur le rail yR ; s l'échelle ; T fait monter la fumée */
function locoC1(c,x,yR,T=0,z=1,s=1){ if(z<=0) return; const k=s*Math.min(1.12,z); c.save(); c.translate(x,yR); c.scale(k,k);
  for(let i=0;i<3;i++){ const u=(T*.6+i/3)%1; c.fillStyle=`rgba(248,249,250,${.7*(1-u)})`; c.beginPath(); c.arc(30-u*40,-190-u*90,16+u*22,0,7); c.fill(); }
  c.fillStyle='#c92a2a'; c.strokeStyle='#7d1a1a'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-62,-150,64,104,8); c.fill(); c.stroke();            /* la cabine */
  c.fillStyle='#a5d8ff'; c.fillRect(-50,-136,40,34);
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.beginPath(); c.roundRect(-2,-110,70,64,14); c.fill(); c.stroke(); /* la chaudière */
  c.fillStyle='#343a40'; c.fillRect(18,-160,22,52); c.fillRect(12,-168,34,10);     /* la cheminée */
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(64,-80,9,0,7); c.fill();              /* le phare */
  c.fillStyle='#495057'; c.fillRect(-66,-48,140,12);
  for(const dx of [-38,6,44]){ c.fillStyle='#212529'; c.beginPath(); c.arc(dx,-20,20,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(dx,-20,7,0,7); c.fill(); }
  c.restore(); }
/* Un wagon : (x, yR) le milieu sur le rail, w la largeur ; coul la couleur ; la plaque (le nombre) est posée par carteN par-dessus */
function wagonC1(c,x,yR,w,coul,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yR); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-210,w+24,210,20); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(-w/2-14,-30); c.lineTo(-w/2,-30); c.stroke();   /* l'attache */
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-190,w,152,12); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(-w/2+8,-184,w-16,8);
  c.fillStyle='#495057'; c.fillRect(-w/2+4,-40,w-8,10);
  for(const dx of [-w*.28,w*.28]){ c.fillStyle='#212529'; c.beginPath(); c.arc(dx,-18,18,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(dx,-18,6,0,7); c.fill(); }
  c.restore(); }
/* Les rails : deux traits et des traverses */
function railsC1(c,x1,x2,y){ c.fillStyle='#8a5a2b'; for(let x=x1;x<x2;x+=40) c.fillRect(x,y,24,12); c.fillStyle='#adb5bd'; c.fillRect(x1,y-2,x2-x1,6); }
/* Une loupe (x, y) = le centre du verre, r le rayon ; le manche part en haut à droite */
function loupeC1(c,x,y,r,z=1){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(r*.7,-r*.7); c.lineTo(r*1.5,-r*1.5); c.stroke();
  c.fillStyle='rgba(165,216,255,.12)'; c.strokeStyle='#ced4da'; c.lineWidth=9; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-r*.4,-r*.4,r*.18,r*.09,-.7,0,7); c.fill(); c.restore(); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.01,'01-question':12.885,'01b-reponse':8.78,'02-commentaire':7.885,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tNb:m('00-accroche','nombre'), tDisp:m('00-accroche','disparu'), tSuite:m('00-accroche','suite'),
      ta:[m('00-accroche','Un',2),m('00-accroche','trois'),m('00-accroche','trou'),m('00-accroche','douze'),m('00-accroche','vingt-quatre')],
      qQuel:m('01-question','Quel'), qNb:m('01-question','nombre'), qMan:m('01-question','manque'),
      rDbl:m('01b-reponse','double'), r3:m('01b-reponse','trois'), rF1:m('01b-reponse','fois'), rD1:m('01b-reponse','deux'), r6:m('01b-reponse','six'),
      r6b:m('01b-reponse','six',2), rF2:m('01b-reponse','fois',2), rD2:m('01b-reponse','deux',2), r12:m('01b-reponse','douze'), rTr:m('01b-reponse','Trouvé'),
      cn:[m('02-commentaire','mille'),m('02-commentaire','cinq'),m('02-commentaire','deux')], cAp:m('02-commentaire','après'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XW=[245,420,595,770,945], WW=164, YR=500, YP=YR-114, NB=[nbF(1.5),'3','',  '12','24'], COUL=['#2f9e44','#f08c00','#7048e8','#1c7ed6','#e64980'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : 1 000, 500, 250… et après ? */
      const xs=[150,390,630,870], y=420;
      [1000,500,250].forEach((n,i)=>{ if(T>=k.cn[i]) carteN(c,nbF(n),xs[i],y,200,120,zoom(T,k.cn[i],.5)); });
      for(let i=0;i<3;i++) if(T>=k.cAp) flecheN(c,xs[i]+106,xs[i+1]-106,y,'',entreE(T,k.cAp+i*.15,k.cAp+i*.15+.4),CRAIE.gris);
      if(T>=k.cAp){ carteN(c,'?',xs[3],y,200,120,zoom(T,k.cAp,.5),{trou:true,lueur:pulseS(T,k.cAp)}); ecrire(c,'Et après ?',528,200,84*zoom(T,k.cAp,.5),CRAIE.jaune); }
      if(T>=k.cRep) for(const [x,y2] of [[120,200],[940,200],[528,600]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    /* les rails, la locomotive, les wagons (ils arrivent un par un, à chaque nombre dit) */
    if(T>=k.tNb){ c.globalAlpha=entreE(T,k.tNb,k.tNb+.4); railsC1(c,10,1046,YR); c.globalAlpha=1; locoC1(c,80,YR,T,zoom(T,k.tNb,.5),1.15); }
    const tW=i=>i===2?k.ta[2]:k.ta[i];
    XW.forEach((x,i)=>{ const t=tW(i); if(T<t) return; const z=zoom(T,t,.5);
      wagonC1(c,x,YR,WW,COUL[i],z,i===2&&T>=k.r6?pulseS(T,k.r6,k.r6+1.5):0);
      const lu=T>=S.q&&T<S.r?0:pulseS(T,t,t+.8);
      if(i!==2) carteN(c,NB[i],x,YP,138,104,z,{lueur:lu});
      else if(T<k.r6) carteN(c,'?',x,YP,138,104,z,{trou:true,lueur:T>=k.qQuel&&T<S.r?pulseS(T,k.qQuel):0});
      else carteN(c,'6',x,YP,138,104,zoom(T,k.r6,.5),{coul:VERT}); });
    /* « un nombre a disparu » : un grand « ? » flotte au-dessus du train */
    if(T>=k.tDisp&&T<k.ta[0]) ecrire(c,'?',595,180,130*zoom(T,k.tDisp,.5)*(1+.05*Math.sin(T*3)),CRAIE.jaune);
    /* la loupe cherche le wagon vide pendant la question */
    if(T>=k.qQuel&&T<k.r6) loupeC1(c,595+14*Math.sin(T*1.3),YP+6*Math.sin(T*2),84,zoom(T,k.qQuel,.5));
    /* la réponse : on double, wagon après wagon */
    for(let i=0;i<4;i++){ const t=[k.r3,k.r6-.2,k.r6b,k.r12+.4][i]; if(T>=t) arcS(c,XW[i],XW[i+1],YP-90,'×'+NBSP+'2',entreE(T,t,t+.4),i===1||i===2?CRAIE.ok:CRAIE.jaune,60); }
    if(T>=k.rDbl&&T<S.com) ecrire(c,'On double !',528,630,76*zoom(T,k.rDbl,.5),CRAIE.ok);
    if(T>=k.rTr) for(const [x,y] of [[200,630],[860,630],[528,60]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'Le wagon disparu', ceinture:2, dessiner,
    choix:[nbF(4.5),nbF(6.5),'6'], bonne:2,
    phrase:S=>{ const k=temps(S); return [phraseE(`Quel nombre manque${NBSP}?`,[k.qQuel,k.qNb,k.qMan])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('3 × 2 = 6',[k.r3,k.rF1,k.rD1,k.r6,k.r6]),phraseE('6 × 2 = 12',[k.r6b,k.rF2,k.rD2,k.r12,k.r12])]; },
    mini:S=>{ const k=temps(S); return [k.ta[4]+.8,'1,5 ; 3 ; ? ; 12 ; 24<br>puis 4,5 ?'+PARI,[['1,5  3  ?  12  24','#ffd43b'],['?','#8ce99a']]]; } });
};
