/* ============================================================
   Série Suites CM1 — PAYSAGE 01 : « Continuer une suite » (micro cm1_suite_continuer), 29/11/2026.
   Voix : manim/voix/cm1-suite-continuer-paysage.json (validée). La course de la ville : un stand d'eau tous les 2,5 km
   (2,5 ; 5 ; 7,5 ; 10 km). Les grands nombres : 120 000, 140 000, 160 000 (+20 000).
   Questions : 0,5 ; 1 ; 1,5 ; 2… → B (2,5) ; 90 000, 85 000, 80 000… → A (75 000). Ceinture orange.
   ============================================================ */
FILMS['continuer']=function(outils){
  const DUR={'00-accroche':7.895,'01-decimaux':9.57,'02-grands':8.91,'03-question':15.99,'03b-reponse':5.75,'04-question':18.315,'04b-reponse':5.95,'05-appris':8.19,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tCourse:m('00-accroche','course'), tStand:m('00-accroche','stand'), tCour:m('00-accroche','coureurs'), tDeux:m('00-accroche','deux'),
      tc:[m('01-decimaux','deux'),m('01-decimaux','cinq',2),m('01-decimaux','sept'),m('01-decimaux','dix')], tAj:m('01-decimaux','ajoute'),
      tGr:m('02-grands','grands'), tg:[m('02-grands','Cent'),m('02-grands','cent',2),m('02-grands','cent',3)], tAj2:m('02-grands','ajoute'),
      q1:[m('03-question','Zéro'),m('03-question','un'),m('03-question','un',2),m('03-question','deux')], q1Ap:m('03-question','après'),
      r1On:m('03b-reponse','On'), r1Aj:m('03b-reponse','ajoute'), r1Z:m('03b-reponse','zéro'), r1:m('03b-reponse','deux'),
      q2:[m('04-question','Quatre-vingt-dix'),m('04-question','quatre-vingt-cinq'),m('04-question','quatre-vingt')], q2Ap:m('04-question','après'),
      r2On:m('04b-reponse','On'), r2En:m('04b-reponse','enlève'), r2C:m('04b-reponse','cinq'), r2:m('04b-reponse','soixante-quinze'),
      aDec:m('05-appris','décimaux'), aGr:m('05-appris','grands'), aEc:m('05-appris',"l'écart"), aAj:m('05-appris',"l'ajoute"), aEn:m('05-appris',"l'enlève"), aCont:m('05-appris','continue') };
    return K; };

  /* ---- les dessins de la course ---- */
  /* La route : une bande grise, la ligne blanche en tirets */
  function routeC1(c,x1,x2,y){ c.fillStyle='#868e96'; c.fillRect(x1,y-34,x2-x1,68); c.fillStyle='#f8f9fa';
    for(let x=x1+10;x<x2;x+=70) c.fillRect(x,y-4,38,8); }
  /* Un stand d'eau : deux piquets, un auvent rayé rouge et blanc, une table, trois bouteilles bleues. (x, yBas) = le pied */
  function standC1(c,x,yBas,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.45,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-95,110,115,0,0,7); c.fill(); }
    c.fillStyle='#495057'; c.fillRect(-70,-190,8,190); c.fillRect(62,-190,8,190);
    for(let i=0;i<6;i++){ c.fillStyle=i%2?'#f8f9fa':'#e03131'; c.beginPath(); c.moveTo(-84+i*28,-196); c.lineTo(-56+i*28,-196); c.lineTo(-56+i*28,-170); c.lineTo(-84+i*28,-170); c.closePath(); c.fill(); }
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-90,-196); c.lineTo(0,-226); c.lineTo(90,-196); c.closePath(); c.fill();
    c.fillStyle='#a9744f'; c.fillRect(-72,-80,144,14); c.fillRect(-64,-66,10,66); c.fillRect(54,-66,10,66);
    for(const bx of [-40,0,40]){ c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(bx-11,-128,22,48,7); c.fill(); c.fillStyle='#1971c2'; c.fillRect(bx-6,-136,12,10); }
    c.restore(); }
  /* Un coureur de profil (il va vers la droite) : maillot orange, dossard, bras et jambes qui balancent doucement. (x, yBas) = les pieds */
  function coureurC1(c,x,yBas,T,s=1.35){ const a=Math.sin(T*6); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
    const jambe=(v,coul)=>{ c.strokeStyle=coul; c.lineWidth=12; const gx=v*26, gy=-34, px=v*30-(v<0?14:0), py=-2;
      c.beginPath(); c.moveTo(0,-64); c.lineTo(gx,gy); c.lineTo(px,py); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(px+6,py-2,12,6,0,0,7); c.fill(); };
    const bras=(v,coul)=>{ c.strokeStyle=coul; c.lineWidth=10; c.beginPath(); c.moveTo(4,-118); c.lineTo(4-v*20,-96); c.lineTo(4-v*20+16,-84+(v>0?-10:6)); c.stroke(); };
    jambe(-a,'#7a4b33'); bras(-a,'#7a4b33');
    c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-16,-76,32,20,6); c.fill();
    c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-18,-128,36,58,10); c.fill();
    c.fillStyle='#fff'; c.fillRect(-12,-116,24,20);
    jambe(a,'#a0674b'); bras(a,'#a0674b');
    c.fillStyle='#a0674b'; c.beginPath(); c.arc(6,-146,18,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(3,-151,18,Math.PI*.95,Math.PI*1.95); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(15,-149,4.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(16.5,-149,2.3,0,7); c.fill();
    c.restore(); }
  /* L'arche du départ */
  function departC1(c,x,yBas){ c.fillStyle='#2f9e44'; c.fillRect(x-60,yBas-170,10,170); c.fillRect(x+50,yBas-170,10,170);
    c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(x-74,yBas-206,148,44,10); c.fill(); ecrire(c,'DÉPART',x,yBas-184,28,'#fff'); }

  const XS=[170,430,690,950], ROUTE=470, KM=['2,5','5','7,5','10'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : l'écart, je l'ajoute ou je l'enlève, je continue */
      const xs=[180,440,700,960], R=[[k.aDec,['2,5','5','7,5','10'],'+2,5',k.aAj,240],[k.aGr,['90'+NBSP+'000','85'+NBSP+'000','80'+NBSP+'000','75'+NBSP+'000'],'−5'+NBSP+'000',k.aEn,500]];
      R.forEach(([t0,N,pas,tR,y])=>{ if(T<t0) return;
        N.forEach((s,i)=>{ if(i<3) carteN(c,s,xs[i],y,200,104,zoom(T,t0+i*.12,.5)); });
        if(T<Math.max(tR,k.aCont)&&T>=t0+.4) carteN(c,'?',xs[3],y,200,104,zoom(T,t0+.4,.5),{trou:true});
        if(T>=Math.max(tR,k.aCont)) carteN(c,N[3],xs[3],y,200,104,zoom(T,Math.max(tR,k.aCont),.5),{coul:VERT,lueur:pulseS(T,k.aCont)});
        for(let i=0;i<3;i++){ const t=i<2?k.aEc+i*.25:Math.max(tR,k.aCont); if(T>=t) arcS(c,xs[i],xs[i+1],y-60,pas,entreE(T,t,t+.45),i===2?CRAIE.ok:CRAIE.jaune,40); } });
      if(T>=k.aEc) ecrire(c,"l'écart",570,640,52*zoom(T,k.aEc,.5),CRAIE.jaune);
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q===1){ /* 0,5 ; 1 ; 1,5 ; 2 ; ? — une barre au-dessus de chaque carte */
      const xs=[-50,70,190,310,430], y=470, N=['0,5','1','1,5','2'];
      k.q1.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,100,84,zoom(T,t,.5)); barreN(c,xs[i],300,54,34*(i+1),COUL_CUBE[i],zoom(T,t,.5)); });
      if(T>=k.q1Ap&&T<k.r1) carteN(c,'?',xs[4],y,100,84,zoom(T,k.q1Ap,.5),{trou:true});
      if(T>=k.r1){ carteN(c,'2,5',xs[4],y,100,84,zoom(T,k.r1,.5),{coul:VERT,lueur:pulseS(T,k.r1)}); barreN(c,xs[4],300,54,170,'#ffd43b',zoom(T,k.r1,.5),pulseS(T,k.r1)); }
      for(let i=0;i<4;i++){ const t=k.r1Z+i*.25; if(T>=t) arcS(c,xs[i],xs[i+1],420,'+0,5',entreE(T,t,t+.4),i===3&&T>=k.r1?CRAIE.ok:CRAIE.jaune,36); }
      return; }
    if(q===2){ /* 90 000, 85 000, 80 000, ? — de haut en bas, une barre couchée qui raccourcit à côté de chaque carte */
      const ys=[140,290,440,590], x=20, N=['90'+NBSP+'000','85'+NBSP+'000','80'+NBSP+'000','75'+NBSP+'000'];
      const barre=(i,z,coul,l)=>{ if(z<=0) return; const L=(90-5*i-50)*7*Math.min(1,z);
        if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(140,ys[i]-36,L+28,72,16); c.fill(); }
        c.fillStyle=coul; c.beginPath(); c.roundRect(150,ys[i]-24,L,48,10); c.fill(); };
      k.q2.forEach((t,i)=>{ if(T<t) return; barre(i,entreE(T,t,t+.5),COUL_CUBE[i],0); carteN(c,N[i],x,ys[i],230,104,zoom(T,t,.5)); });
      if(T>=k.q2Ap&&T<k.r2) carteN(c,'?',x,ys[3],230,104,zoom(T,k.q2Ap,.5),{trou:true});
      if(T>=k.r2){ barre(3,entreE(T,k.r2,k.r2+.5),'#ffd43b',pulseS(T,k.r2)); carteN(c,N[3],x,ys[3],230,104,zoom(T,k.r2,.5),{coul:VERT,lueur:pulseS(T,k.r2)}); }
      for(let i=0;i<3;i++){ const t=k.r2C+i*.3; if(T<t) continue; const coul=i===2&&T>=k.r2?CRAIE.ok:CRAIE.jaune, yy=(ys[i]+ys[i+1])/2, u=entreE(T,t,t+.4);
        c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-60,ys[i]+56); c.lineTo(-60,ys[i]+56+30*u); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(-60,ys[i+1]-54); c.lineTo(-72,ys[i+1]-68); c.lineTo(-48,ys[i+1]-68); c.closePath(); c.fill(); ecrire(c,'−5'+NBSP+'000',300,yy,40*zoom(T,t+.4,.5),coul); } }
      return; }
    if(T>=S.c2){ /* les grands nombres : 120 000, 140 000, 160 000 ; une barre qui monte au-dessus de chaque carte */
      const xs=[190,528,866], y=590;
      if(T>=k.tGr) ecrire(c,'Les grands nombres',528,80,60*zoom(T,k.tGr,.5),CRAIE.gris);
      ['120'+NBSP+'000','140'+NBSP+'000','160'+NBSP+'000'].forEach((s,i)=>{ const t=k.tg[i]; if(T<t) return;
        barreN(c,xs[i],500,96,180+30*i,COUL_CUBE[i],zoom(T,t,.5),pulseS(T,t,t+.9)); carteN(c,s,xs[i],y,250,110,zoom(T,t,.5)); });
      for(let i=0;i<2;i++){ const t=k.tAj2+i*.3; if(T>=t) flecheN(c,xs[i]+60,xs[i+1]-60,470,'+20'+NBSP+'000',entreE(T,t,t+.4),CRAIE.jaune,40); }
      return; }
    /* l'accroche et les stands : la route, le départ, 4 stands d'eau, le coureur */
    routeC1(c,-110,1170,ROUTE); departC1(c,-20,ROUTE-20);
    XS.forEach((x,i)=>{ const t0=k.tStand+i*.18; if(T<t0) return;
      standC1(c,x,ROUTE-36,1.3*zoom(T,t0,.4),T>=S.c1?pulseS(T,k.tc[i],k.tc[i]+.9):0); });
    if(T>=k.tDeux) ecrire(c,`un stand tous les 2,5${NBSP}km`,528,64,58*zoom(T,k.tDeux,.5),CRAIE.jaune);
    /* le coureur : il trottine au départ, puis passe chaque stand quand on le dit */
    let xr=-20; if(T>=k.tCour) xr=-20+50*douxE(entreE(T,k.tCour,k.tCour+1.6));
    k.tc.forEach((t,i)=>{ if(T>=t-.8){ const a=i?XS[i-1]+95:30; xr=a+(XS[i]+95-a)*douxE(entreE(T,t-.8,t)); } });
    if(T>=k.tCourse) coureurC1(c,xr,ROUTE+28,T);
    if(T>=S.c1){ const W=150, H=86, y=620;
      k.tc.forEach((t,i)=>{ if(T>=t) carteN(c,KM[i]+NBSP+'km',XS[i],y,W,H,zoom(T,t,.5),{lueur:pulseS(T,t,t+.8)}); });
      for(let i=0;i<3;i++){ const t=k.tAj+i*.3; if(T>=t) flecheN(c,XS[i]+W/2+6,XS[i+1]-W/2-6,y,'+2,5',entreE(T,t,t+.4),CRAIE.jaune,34); } }
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Continuer une suite', ceinture:2, dessiner,
    mini:'2,5 ; 5 ; 7,5…<br>puis 9,10 ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tc[2]+1,
    questions:[
      { choix:['2,1','2,5','3'], bonne:1,
        phrase:S=>{ const k=temps(S); return [phraseE(`0,5${NBSP}; 1${NBSP}; 1,5${NBSP}; 2… et après${NBSP}?`,[...k.q1,k.q1Ap-.12,k.q1Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('On ajoute 0,5',[k.r1On,k.r1Aj,k.r1Z]),phraseE('2,5',[k.r1])]; } },
      { choix:['75'+NBSP+'000','79'+NBSP+'000','85'+NBSP+'000'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE(`90${NBSP}000, 85${NBSP}000, 80${NBSP}000… et après${NBSP}?`,[...k.q2,k.q2Ap-.12,k.q2Ap])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE(`On enlève 5${NBSP}000`,[k.r2On,k.r2En,k.r2C]),
          phraseE(`75${NBSP}000`,[k.r2])]; } } ] });
};
