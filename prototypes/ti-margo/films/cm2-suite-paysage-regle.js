/* ============================================================
   Série Suites CM2 — PAYSAGE 02 : « Trouver la règle » (micro cm2_suite_regle), 29/11/2026.
   Voix : manim/voix/cm2-suite-regle-paysage.json (validée). La feuille pliée en deux : 2, 4, 8, 16 couches (× 2).
   Les ramettes de papier : 50 000, 5 000, 500 feuilles (÷ 10 ; une ramette = 500 feuilles, dessinée sans légende).
   Questions : 4, 12, 36, 108 → A (multiplier par 3) ; 7 000, 700, 70, 7 → C (diviser par 10). Ceinture verte.
   Relit films/cm2-suite-paysage.js (filmSuiteCE2P, nbF) ; aucun fichier socle n'est modifié.
   ============================================================ */
FILMS['regle']=function(outils){
  const DUR={'00-accroche':7.38,'01-multiplier':10.035,'02-diviser':10.42,'03-question':17.235,'03b-reponse':9.32,'04-question':17.92,'04b-reponse':8.42,'05-appris':7.82,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tFeu:m('00-accroche','feuille'), tPli:[m('00-accroche','deux'),m('00-accroche','encore'),m('00-accroche','encore',2)], tComb:m('00-accroche','Combien'),
      tm:[m('01-multiplier','Deux'),m('01-multiplier','quatre'),m('01-multiplier','huit'),m('01-multiplier','seize')], tPliage:m('01-multiplier','pliage'),
      tDouble:m('01-multiplier','double'), tMul:m('01-multiplier','multiplier'),
      td:[m('02-diviser','Cinquante'),m('02-diviser','cinq'),m('02-diviser','cinq',2)], tDiv:m('02-diviser','diviser'), tVer:m('02-diviser','vérifie'), tPaire:m('02-diviser','paire'),
      q1:[m('03-question','Quatre'),m('03-question','douze'),m('03-question','trente-six'),m('03-question','cent')], q1Q:m('03-question','Quelle'), q1R:m('03-question','règle'),
      r1F:[m('03b-reponse','fois'),m('03b-reponse','fois',2),m('03b-reponse','multiplie')],
      q2:[m('04-question','Sept'),m('04-question','sept',2),m('04-question','soixante-dix'),m('04-question','sept',3)], q2Q:m('04-question','Quelle'), q2R:m('04-question','règle'),
      r2D:[m('04b-reponse','divisé'),m('04b-reponse','Puis'),m('04b-reponse','puis',2)],
      aAj:m('05-appris','ajouter'), aEn:m('05-appris','enlever'), aMu:m('05-appris','multiplier'), aDi:m('05-appris','diviser'), aTe:m('05-appris','teste'), aTo:m('05-appris','toutes') };
    return K; };

  /* ---- les dessins propres à ce film (préfixe C2R) ---- */
  /* une feuille pliée vue de côté : n couches de papier empilées (yBas = le bas), largeur w, le pli arrondi à gauche */
  function couchesC2R(c,x,yBas,n,w,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z), e=11; c.save(); c.translate(x,yBas); c.scale(k,k);
    const H=n*e;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-18,-H-18,w+36,H+30,16); c.fill(); }
    for(let i=0;i<n;i++){ const y=-(i+1)*e; c.fillStyle=i%2?'#e7f5ff':'#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=1.5; c.beginPath(); c.roundRect(-w/2,y,w,e,i===0||i===n-1?3:0); c.fill(); c.stroke(); }
    c.strokeStyle='#adb5bd'; c.lineWidth=2.5; for(let i=0;i+1<n;i+=2){ c.beginPath(); c.arc(-w/2,-(i+1)*e,e*.9,Math.PI/2,Math.PI*1.5); c.stroke(); }
    c.restore(); }
  /* une ramette (paquet de feuilles) : un pavé blanc avec sa bande de couleur */
  function rametteC2R(c,x,y,w,h){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=1.5; c.beginPath(); c.roundRect(x-w/2,y-h,w,h,2); c.fill(); c.stroke();
    c.fillStyle='#1c7ed6'; c.fillRect(x-w/2+1,y-h*.62,w-2,h*.3); }
  /* n piles de « p » ramettes posées sur yBas, centrées en x */
  function ramettesC2R(c,x,yBas,piles,p,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z), w=26, h=12, g=4; c.save(); c.translate(x,yBas); c.scale(k,k);
    const L=piles*(w+g)-g;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-L/2-16,-p*h-16,L+32,p*h+26,14); c.fill(); }
    for(let j=0;j<piles;j++) for(let i=0;i<p;i++) rametteC2R(c,-L/2+w/2+j*(w+g),-i*h,w,h);
    c.restore(); }
  /* la grande feuille de l'accroche qui se plie : f = le nombre de pliages (fractionnaire pendant le pli) */
  function feuilleC2R(c,x,y,f,z=1){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
    let W=420, H=300; const n=Math.floor(f), v=douxE(f-n);
    for(let i=0;i<n;i++){ if(i%2===0) W/=2; else H/=2; }
    if(n<3){ if(n%2===0) W*=1-v/2; else H*=1-v/2; }
    const couches=Math.min(8,2**Math.round(f));
    for(let i=couches-1;i>=0;i--){ c.fillStyle=i?'#dee2e6':'#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.roundRect(-W/2+i*4,-H/2+i*4,W,H,4); c.fill(); c.stroke(); }
    c.restore(); }

  const XS=[250,470,690,910];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : les quatre opérations, puis je teste sur toutes les paires */
      [[k.aAj,'+ ajouter',290,200],[k.aEn,'− enlever',770,200],[k.aMu,'× multiplier',290,300],[k.aDi,'÷ diviser',770,300]].forEach(([t,s,x,y])=>{ if(T>=t) ecrire(c,s,x,y,60*zoom(T,t,.5),CRAIE.jaune); });
      if(T>=k.aTe){ const xs=[200,420,640,860], N=['4','12','36','108'];
        N.forEach((s,i)=>carteN(c,s,xs[i],560,150,90,zoom(T,k.aTe+i*.12,.5)));
        for(let i=0;i<3;i++){ const t=k.aTe+.4+i*.2; if(T>=t) arcS(c,xs[i],xs[i+1],505,'× 3',entreE(T,t,t+.4),CRAIE.jaune,36); }
        for(let i=0;i<3;i++){ const t=k.aTo+i*.3; if(T>=t) ecrire(c,'✓',(xs[i]+xs[i+1])/2,650,64*zoom(T,t,.5),CRAIE.ok); } }
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q){ /* les questions : 4 cartes, une barre au-dessus de chacune (sa hauteur suit le nombre), x < 520 */
      const xs=[-20,130,280,430], y=470, B=320;
      const N=q===1?['4','12','36','108']:['7'+NBSP+'000','700','70','7'], H=q===1?[7,22,67,200]:[200,20,4,2], tq=q===1?k.q1:k.q2;
      if(q===2){ xs[0]=-25; } /* « 7 000 » : une carte plus large */
      tq.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,q===2&&i===0?160:130,90,zoom(T,t,.5)); barreN(c,xs[i],B,70,H[i],COUL_CUBE[i],zoom(T,t,.5)); });
      const ta=q===1?k.r1F:k.r2D, pas=q===1?'× 3':'÷ 10';
      for(let i=0;i<3;i++){ const t=ta[i]; if(T>=t) arcS(c,xs[i],xs[i+1],417,pas,entreE(T,t,t+.4),CRAIE.ok,40); }
      return; }
    if(T>=S.c2){ /* les ramettes : 50 000, 5 000, 500 feuilles (÷ 10) */
      const xs=[200,540,870], P=[[10,10],[1,10],[1,1]];
      P.forEach(([pi,p],i)=>{ const t=k.td[i]; if(T>=t-.3) ramettesC2R(c,xs[i],520,pi,p,zoom(T,t-.3,.4),pulseS(T,t,t+.9)); if(T>=t) carteN(c,nbF([50000,5000,500][i]),xs[i],620,190,92,zoom(T,t,.5)); });
      const fx=[[307,433],[647,763]];
      for(let i=0;i<2;i++){ const t=k.tDiv+i*.3; if(T>=t) flecheN(c,fx[i][0],fx[i][1],620,'÷ 10',entreE(T,t,t+.4),CRAIE.jaune,40);
        if(T>=k.tPaire+i*.3) ecrire(c,'✓',(fx[i][0]+fx[i][1])/2,700,56*zoom(T,k.tPaire+i*.3,.5),CRAIE.ok); }
      if(T>=k.tDiv) ecrire(c,'Règle : ÷ 10',528,90,64*zoom(T,k.tDiv,.5),CRAIE.ok);
      return; }
    if(T<S.c1){ /* l'accroche : la feuille qui se plie en deux, encore et encore */
      let f=0; k.tPli.forEach(t=>{ f+=entreE(T,t,t+.4); });
      feuilleC2R(c,528,330,f,zoom(T,k.tFeu,.5));
      if(T>=k.tComb) ecrire(c,'Combien de couches ?',528,620,64*zoom(T,k.tComb,.5),CRAIE.jaune);
      return; }
    /* 2, 4, 8, 16 couches : la feuille vue de côté, de plus en plus épaisse */
    const SOL=520, W=[190,170,150,130];
    k.tm.forEach((t,i)=>{ if(T<t) return; const n=2**(i+1); couchesC2R(c,XS[i],SOL,n,W[i],zoom(T,t,.5),pulseS(T,t,t+.8));
      carteN(c,String(n),XS[i],620,124,90,zoom(T,t,.5)); });
    for(let i=0;i<3;i++){ const t=k.tDouble+i*.3; if(T>=t) flecheN(c,XS[i]+68,XS[i+1]-68,620,'× 2',entreE(T,t,t+.4),CRAIE.jaune,40); }
    if(T>=k.tMul) ecrire(c,'Règle : × 2',528,90,64*zoom(T,k.tMul,.5),CRAIE.ok);
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Trouver la règle', ceinture:3, dessiner,
    mini:'4, 12, 36, 108…<br>la règle : + 8 ?',
    tMini:S=>temps(S).tm[3]+1,
    questions:[
      { choix:['<span class="moyen" style="font-size:.7em">multiplier par 3</span>','<span class="moyen">ajouter 8</span>','<span class="moyen" style="font-size:.7em">multiplier par 2</span>'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE(`4, 12, 36, 108. Quelle règle${NBSP}?`,[...k.q1,k.q1Q,k.q1R])]; },
        reponse:S=>{ const m=S.m, d1=m('03b-reponse','douze'), d2=m('03b-reponse','trente-six');
          return [phraseE('4 × 3 = 12',[m('03b-reponse','Quatre'),m('03b-reponse','fois'),m('03b-reponse','trois'),d1,d1]),
            phraseE('12 × 3 = 36',[m('03b-reponse','douze',2),m('03b-reponse','fois',2),m('03b-reponse','trois',2),d2,d2])]; } },
      { choix:[`<span class="moyen" style="font-size:.7em">enlever 6${NBSP}300</span>`,'<span class="moyen">diviser par 2</span>','<span class="moyen" style="font-size:.7em">diviser par 10</span>'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE(`7${NBSP}000, 700, 70, 7. Quelle règle${NBSP}?`,[...k.q2,k.q2Q,k.q2R])]; },
        reponse:S=>{ const m=S.m, s2=m('04b-reponse','sept',2);
          return [phraseE(`7${NBSP}000 ÷ 10 = 700`,[m('04b-reponse','Sept'),m('04b-reponse','divisé'),m('04b-reponse','dix'),s2,s2]),
            phraseE('puis 70, puis 7',[m('04b-reponse','Puis'),m('04b-reponse','soixante-dix'),m('04b-reponse','puis',2),m('04b-reponse','sept',3)])]; } } ] });
};
