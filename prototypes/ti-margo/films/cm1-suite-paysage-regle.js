/* ============================================================
   Série Suites CM1 — PAYSAGE 02 : « Le détective des suites » (micro cm1_suite_regle), 29/11/2026.
   Voix : manim/voix/cm1-suite-regle-paysage.json (validée). Ti Margo détective, sa loupe : 3, 6, 12, 24 (multiplier par 2),
   puis 800, 400, 200, 100 (diviser par 2), on vérifie sur tous les nombres.
   Questions : 7, 11, 15, 19 → C (ajouter 4) ; 640, 320, 160 → B (diviser par 2). Ceinture orange.
   ============================================================ */
FILMS['regle']=function(outils){
  const DUR={'00-accroche':8.13,'01-multiplier':13.55,'02-diviser':9.59,'03-question':16.22,'03b-reponse':9.49,'04-question':16.14,'04b-reponse':8.03,'05-appris':7.945,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tDet:m('00-accroche','détective'), tMis:m('00-accroche','mission'), tReg0:m('00-accroche','règle'), tCach:m('00-accroche','cachée'),
      tm:[m('01-multiplier','Trois'),m('01-multiplier','six'),m('01-multiplier','douze'),m('01-multiplier','vingt-quatre')], tEc:m('01-multiplier','écarts'),
      tF1:m('01-multiplier','fois'), tF2:m('01-multiplier','fois',2), tReg1:m('01-multiplier','règle'), tMul:m('01-multiplier','multiplier'),
      td:[m('02-diviser','Huit'),m('02-diviser','quatre'),m('02-diviser','deux'),m('02-diviser','cent')], tDiv:m('02-diviser','divise'),
      tVer:m('02-diviser','vérifie'), tTous:m('02-diviser','tous'),
      q1:[m('03-question','Sept'),m('03-question','onze'),m('03-question','quinze'),m('03-question','dix-neuf')], q1Q:m('03-question','Quelle'), q1R:m('03-question','règle'),
      r1S:m('03b-reponse','Sept'), r1P:[m('03b-reponse','plus'),m('03b-reponse','plus',2)], r1Q:[m('03b-reponse','quatre'),m('03b-reponse','quatre',2),m('03b-reponse','quatre',3)],
      r1O:[m('03b-reponse','onze'),m('03b-reponse','Onze',2)], r1Qz:m('03b-reponse','quinze'), r1Reg:m('03b-reponse','règle'), r1Aj:m('03b-reponse','ajouter'),
      q2:[m('04-question','Six'),m('04-question','trois'),m('04-question','cent',3)], q2Q:m('04-question','Quelle'), q2R:m('04-question','règle'),
      r2En:m('04b-reponse','Enlever'), r2Tr:m('04b-reponse','trois'), r2Une:m('04b-reponse','une'), r2Fois:m('04b-reponse','fois'), r2Pas:m('04b-reponse','pas'), r2Deux:m('04b-reponse','deux'),
      r2Div:m('04b-reponse','Diviser'), r2Par:m('04b-reponse','par'), r2D2:m('04b-reponse','deux',2), r2M2:m('04b-reponse','marche',2), r2Tj:m('04b-reponse','toujours'),
      aAj:m('05-appris','ajouter'), aEn:m('05-appris','enlever'), aMu:m('05-appris','multiplier'), aDi:m('05-appris','diviser'), aTe:m('05-appris','teste'), aTous:m('05-appris','TOUS') };
    return K; };

  /* ---- les dessins du détective ---- */
  /* La loupe : un cercle de verre bleuté (on voit au travers), le cerclage noir, le manche en bois. (x, y) = le centre du verre */
  function loupeC2(c,x,y,r,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.strokeStyle='#8a5a2b'; c.lineWidth=r*.26; c.lineCap='round'; c.beginPath(); c.moveTo(r*.78,r*.78); c.lineTo(r*1.55,r*1.55); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=r*.12; c.beginPath(); c.moveTo(r*.72,r*.72); c.lineTo(r*.92,r*.92); c.stroke();
    c.fillStyle=`rgba(165,216,255,${.16+.14*lueur})`; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=r*.07; c.beginPath(); c.arc(0,0,r*.72,Math.PI*1.1,Math.PI*1.45); c.stroke();
    c.strokeStyle=lueur>0?CRAIE.jaune:'#343a40'; c.lineWidth=r*.13; c.beginPath(); c.arc(0,0,r,0,7); c.stroke();
    c.restore(); }
  /* Une empreinte de pas (une semelle et trois orteils), un peu tournée */
  function empreinteC2(c,x,y,a,coul='rgba(248,249,250,.55)'){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul;
    c.beginPath(); c.ellipse(0,6,11,16,0,0,7); c.fill(); for(const [dx,dy] of [[-9,-16],[0,-20],[9,-16]]){ c.beginPath(); c.arc(dx,dy,4.5,0,7); c.fill(); } c.restore(); }
  /* Une coche ✓ ou une croix ✗ qui paraît en grandissant */
  const marqueC2=(c,ok,x,y,T,t0,taille=60)=>{ if(T>=t0) ecrire(c,ok?'✓':'✗',x,y,taille*zoom(T,t0,.5),ok?CRAIE.ok:CRAIE.faux); };

  const XS=[250,470,690,910];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : ajouter, enlever, multiplier, diviser ? je teste sur TOUS les nombres */
      const op=[['+','ajouter',k.aAj],['−','enlever',k.aEn],['×','multiplier',k.aMu],['÷','diviser',k.aDi]], xo=[150,400,650,900];
      op.forEach(([s,mot,t],i)=>{ if(T<t) return; const z=zoom(T,t,.5); c.fillStyle='rgba(255,255,255,.07)'; c.beginPath(); c.roundRect(xo[i]-115,150,230,190,22); c.fill();
        ecrire(c,s,xo[i],215,96*z,i===2?CRAIE.ok:CRAIE.jaune); ecrire(c,mot,xo[i],300,44*z,CRAIE.blanc); });
      if(T>=k.aMu){ const l=pulseS(T,k.aTe); c.strokeStyle=`rgba(140,233,154,${.5+.5*Math.min(1,l)})`; c.lineWidth=6; c.beginPath(); c.roundRect(535,140,230,210,24); c.stroke(); }
      const xs=[210,450,690,930], y=560;
      if(T>=k.aTe){ ['3','6','12','24'].forEach((s,i)=>carteN(c,s,xs[i],y,150,96,zoom(T,k.aTe+i*.1,.5)));
        for(let i=0;i<3;i++){ const t=k.aTous+i*.3; if(T>=k.aTe+.3) arcS(c,xs[i],xs[i+1],y-58,'×2',entreE(T,k.aTe+.3+i*.15,k.aTe+.7+i*.15),T>=t?CRAIE.ok:CRAIE.jaune,44);
          marqueC2(c,true,(xs[i]+xs[i+1])/2,y+92,T,t,62); } }
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q===1){ /* 7, 11, 15, 19 : une barre au-dessus de chaque carte ; à la réponse, + 4 entre voisins */
      const xs=[-20,130,280,430], y=470, N=['7','11','15','19'];
      if(T>=k.q1Q&&T<S.r1) loupeC2(c,(xs[0]+xs[1])/2,470,78,zoom(T,k.q1Q,.4));
      if(T>=S.r1){ const p=T<k.r1P[1]-.3?0:(T<k.r1Aj-.3?1:2), x=(xs[p]+xs[p+1])/2; loupeC2(c,x,470,78,1,pulseS(T,k.r1S)); }
      k.q1.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,130,90,zoom(T,t,.5)); barreN(c,xs[i],320,70,9*+N[i],COUL_CUBE[i],zoom(T,t,.5)); });
      const ta=[k.r1P[0],k.r1P[1],k.r1Aj];
      for(let i=0;i<3;i++){ const t=ta[i]; if(T>=t) arcS(c,xs[i],xs[i+1],417,'+4',entreE(T,t,t+.4),T>=k.r1Aj?CRAIE.ok:CRAIE.jaune,40); }
      return; }
    if(q===2){ /* 640, 320, 160 : − 320 marche une fois, pas deux ; ÷ 2 marche toujours */
      const xs=[20,220,420], y=470, N=['640','320','160'];
      k.q2.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,160,96,zoom(T,t,.5)); barreN(c,xs[i],330,76,[200,100,50][i],COUL_CUBE[i],zoom(T,t,.5)); });
      if(T>=S.r2&&T<k.r2Div){ /* enlever 320 */
        if(T>=k.r2En) arcS(c,xs[0],xs[1],414,'−320',entreE(T,k.r2En,k.r2En+.4),CRAIE.jaune,40);
        marqueC2(c,true,(xs[0]+xs[1])/2,580,T,k.r2Une,64);
        if(T>=k.r2Pas) arcS(c,xs[1],xs[2],414,'−320',entreE(T,k.r2Pas,k.r2Pas+.4),CRAIE.faux,40);
        marqueC2(c,false,(xs[1]+xs[2])/2,580,T,k.r2Deux,64);
        if(T>=k.r2Deux) ecrire(c,'320 − 320 = 0',220,650,40*zoom(T,k.r2Deux,.5),CRAIE.faux); }
      if(T>=k.r2Div){ /* diviser par 2 */
        for(let i=0;i<2;i++){ arcS(c,xs[i],xs[i+1],414,'÷2',entreE(T,k.r2Div+i*.3,k.r2Div+.4+i*.3),CRAIE.ok,40); marqueC2(c,true,(xs[i]+xs[i+1])/2,580,T,k.r2Tj+i*.2,64); } }
      return; }
    if(T>=S.c2){ /* 800, 400, 200, 100 : les barres se coupent en deux ; ÷ 2 ; on vérifie sur tous les nombres */
      const SOL=480;
      if(T>=k.tVer){ const u=douxE(entreE(T,k.tVer,k.tTous+.9)), x=(XS[0]+XS[1])/2+u*((XS[2]+XS[3])/2-(XS[0]+XS[1])/2); loupeC2(c,x,600,80,zoom(T,k.tVer,.4),.6); }
      if(T>=k.tDiv) ecrire(c,'Règle : diviser par 2',528,80,60*zoom(T,k.tDiv,.5),CRAIE.ok);
      ['800','400','200','100'].forEach((s,i)=>{ const t=k.td[i]; if(T<t) return;
        barreN(c,XS[i],SOL,96,280/2**i,COUL_CUBE[i],zoom(T,t,.5),pulseS(T,t,t+.8)); carteN(c,s,XS[i],600,150,96,zoom(T,t,.5)); });
      for(let i=0;i<3;i++){ const t=k.tDiv+i*.3; if(T>=t) flecheN(c,XS[i]+80,XS[i+1]-80,600,'÷2',entreE(T,t,t+.4),CRAIE.jaune,40);
        marqueC2(c,true,(XS[i]+XS[i+1])/2,680,T,k.tTous+i*.25,54); }
      return; }
    if(T>=S.c1){ /* 3, 6, 12, 24 : des cubes en rangées de 3 ; les écarts grandissent ; puis × 2 */
      const SOL=480, tx=[k.tF1,k.tF2,k.tMul];
      /* la loupe passe d'une paire à l'autre quand Ti Margo calcule (dessinée d'abord : les cartes passent devant son cerclage) */
      if(T>=k.tEc&&T<k.tReg1){ const p=T<k.tF2-.6?0:1, x=(XS[p]+XS[p+1])/2; loupeC2(c,x,590,80,zoom(T,k.tEc,.4),T>=k.tF1?pulseS(T,tx[p],tx[p]+1.2):0); }
      k.tm.forEach((t,i)=>{ const n=3*2**i; if(T<t-.3) return; marcheS(c,XS[i],SOL,n,3,34,COUL_CUBE[i],entreE(T,t-.3,t+.2),pulseS(T,t,t+.8)*.8);
        if(T>=t) carteN(c,String(n),XS[i],600,124,90,zoom(T,t,.5)); });
      for(let i=0;i<3;i++){ if(T>=k.tEc+i*.25&&T<tx[i]) flecheN(c,XS[i]+68,XS[i+1]-68,600,'+'+3*2**i,entreE(T,k.tEc+i*.25,k.tEc+i*.25+.4),CRAIE.gris,38);
        if(T>=tx[i]) flecheN(c,XS[i]+68,XS[i+1]-68,600,'×2',entreE(T,tx[i],tx[i]+.4),CRAIE.jaune,40); }
      if(T>=k.tReg1) ecrire(c,'Règle : multiplier par 2',528,80,60*zoom(T,k.tReg1,.5),CRAIE.ok);
      return; }
    /* l'accroche : des empreintes mènent à la loupe ; la règle est cachée sous un « ? » */
    const PAS=[[40,660],[110,630],[180,640],[250,605],[320,612],[390,575],[455,575]];
    PAS.forEach(([x,y],i)=>{ if(T>=S.finTitre+i*.2) empreinteC2(c,x,y,1.2+(i%2?.25:-.25)); });
    if(T>=k.tDet){ const r=pulseS(T,k.tCach); carteN(c,'?',620,330,190,150,zoom(T,k.tDet+.2,.5),{trou:true,lueur:r}); loupeC2(c,600,320,170,zoom(T,k.tDet,.4),r); }
    if(T>=k.tMis) ecrire(c,'Mission : trouver la règle',528,70,58*zoom(T,k.tMis,.5),CRAIE.jaune);
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Le détective des suites', ceinture:2, dessiner,
    mini:'800, 400, 200, 100…<br>la règle : − 400 ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).td[3]+1,
    questions:[
      { choix:['<span class="moyen" style="font-size:.7em">multiplier par 2</span>','ajouter 3','ajouter 4'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE(`7, 11, 15, 19. Quelle règle${NBSP}?`,[...k.q1,k.q1Q,k.q1R])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('7 + 4 = 11',[k.r1S,k.r1P[0],k.r1Q[0],k.r1O[0],k.r1O[0]]),phraseE('11 + 4 = 15',[k.r1O[1],k.r1P[1],k.r1Q[1],k.r1Qz,k.r1Qz])]; } },
      { choix:['<span class="moyen" style="font-size:.7em">enlever 320</span>','<span class="moyen" style="font-size:.7em">diviser par 2</span>','<span class="moyen" style="font-size:.7em">enlever 100</span>'], bonne:1,
        phrase:S=>{ const k=temps(S); return [phraseE(`640, 320, 160. Quelle règle${NBSP}?`,[...k.q2,k.q2Q,k.q2R])]; },
        reponse:S=>{ const k=temps(S); return [phraseE(`−${NBSP}320${NBSP}: une fois, pas deux`,[k.r2Tr,k.r2Une,k.r2Fois,k.r2Pas,k.r2Deux]),
          phraseE(`÷${NBSP}2${NBSP}: toujours`,[k.r2D2,k.r2Tj])]; } } ] });
};
