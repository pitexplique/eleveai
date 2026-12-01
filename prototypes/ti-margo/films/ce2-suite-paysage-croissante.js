/* ============================================================
   Série Suites CE2 — PAYSAGE 03 : « Croissante ou décroissante ? » (micro ce2_suite_croissante_decroissante), 28/11/2026.
   Voix : manim/voix/ce2-suite-croissante-paysage.json (validée). La piscine gonflable se vide : 1 000, 800, 600, 400 L
   (décroissante). Mes pointures : 28, 30, 32 (croissante).
   Questions : 8 000, 6 500, 5 000, 3 000 → C (décroissante) ; 200, 400, 300, 600 → B (ni l'une ni l'autre). Ceinture jaune.
   ============================================================ */
FILMS['croissante']=function(outils){
  const DUR={'00-accroche':6.445,'01-decroissante':10.565,'02-croissante':10.195,'03-question':17.225,'03b-reponse':6.86,
    '04-question':17.395,'04b-reponse':10.145,'05-appris':10.79,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tPisc:m('00-accroche','piscine'), tBaisse:m('00-accroche','baisse'),
      td:[m('01-decroissante','Mille'),m('01-decroissante','huit'),m('01-decroissante','six'),m('01-decroissante','quatre')], tPetit:m('01-decroissante','petit'),
      tDesc:m('01-decroissante','descend'), tDecr:m('01-decroissante','décroissante'),
      tPoint:m('02-croissante','pointure'), tc:[m('02-croissante','vingt-huit'),m('02-croissante','trente'),m('02-croissante','trente-deux')], tGrand:m('02-croissante','grand'),
      tMonte:m('02-croissante','monte'), tCr:m('02-croissante','croissante'),
      q1:[m('03-question','Huit'),m('03-question','six'),m('03-question','cinq',2),m('03-question','trois')],
      r1P:m('03b-reponse','petit'), r1D:m('03b-reponse','décroissante'),
      q2:[m('04-question','Deux'),m('04-question','quatre'),m('04-question','trois'),m('04-question','six')],
      r2Q:m('04b-reponse','quatre'), r2D:m('04b-reponse','descend'), r2R:m('04b-reponse','remonte'), r2Ni:m('04b-reponse','Ni'),
      aCr:m('05-appris','Croissante'), aGr:m('05-appris','grand'), aDe:m('05-appris','Décroissante'), aPe:m('05-appris','petit'), aComp:m('05-appris','compare') };
    return K; };

  /* Une grande flèche droite de (x1, y1) à (x2, y2), tracée de u = 0 à 1 */
  function grandeFleche(c,x1,y1,x2,y2,coul,u){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1);
    c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x,y); c.stroke();
    if(u>=1){ c.beginPath(); c.moveTo(x2+Math.cos(a)*16,y2+Math.sin(a)*16); c.lineTo(x2-Math.cos(a-.5)*44,y2-Math.sin(a-.5)*44); c.lineTo(x2-Math.cos(a+.5)*44,y2-Math.sin(a+.5)*44); c.closePath(); c.fill(); } }
  const XS=[170,410,650,890], COUL_CH2=['#ff922b','#4dabf7','#69db7c'];

  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : croissante (<), décroissante (>) ; je compare chaque nombre à celui d'avant */
      const xs=[540,790,1040];
      [[k.aCr,'croissante',['28','30','32'],'<',CRAIE.ok,k.aGr,230],[k.aDe,'décroissante',['1'+NBSP+'000','800','600'],'>',CRAIE.r0,k.aPe,470]].forEach(([t,mot,N,sg,coul,tS,y])=>{
        if(T<t) return; ecrire(c,mot,40,y,62*zoom(T,t,.5),coul,'left');
        N.forEach((s,i)=>carteN(c,s,xs[i],y,150,96,zoom(T,t+.5+i*.12,.5)));
        for(let i=0;i<2;i++) signeN(c,sg,(xs[i]+xs[i+1])/2,y,T,tS+i*.2,CRAIE.jaune,60);
        if(T>=k.aComp) for(let i=0;i<2;i++){ const l=pulseS(T,k.aComp+i*.3,k.aComp+i*.3+1.2); if(l>0){ c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=5; c.beginPath(); c.roundRect(xs[i]-85,y-58,xs[i+1]-xs[i]+170,116,20); c.stroke(); } } });
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q){ /* les questions : 4 cartes, une barre au-dessus de chacune ; les signes sous les cartes à la réponse */
      const xs=[-25,125,275,425], y=470, B=330;
      const N=q===1?['8'+NBSP+'000','6'+NBSP+'500','5'+NBSP+'000','3'+NBSP+'000']:['200','400','300','600'];
      const H=q===1?[200,162,125,75]:[65,130,98,195], tq=q===1?k.q1:k.q2;
      tq.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,124,90,zoom(T,t,.5)); barreN(c,xs[i],B,70,H[i],COUL_CUBE[i],zoom(T,t,.5)); });
      if(q===1){ for(let i=0;i<3;i++) signeN(c,'>',(xs[i]+xs[i+1])/2,560,T,k.r1P+i*.2,CRAIE.jaune,64);
        if(T>=k.r1D) grandeFleche(c,-40,70,450,200,CRAIE.ok,entreE(T,k.r1D,k.r1D+.5)); }
      else { const ts=[k.r2Q,k.r2D,k.r2R], sg=['<','>','<'];
        for(let i=0;i<3;i++) signeN(c,sg[i],(xs[i]+xs[i+1])/2,560,T,ts[i],i===1?CRAIE.faux:CRAIE.jaune,64);
        if(T>=k.r2D&&T<k.r2Ni){ const l=pulseS(T,k.r2D); c.strokeStyle=`rgba(255,135,135,${Math.max(.6,l)})`; c.lineWidth=6; c.beginPath(); c.roundRect(xs[1]-75,y-60,xs[2]-xs[1]+150,120,18); c.stroke(); } }
      return; }
    if(T>=S.c2){ /* mes pointures : 28, 30, 32 (croissante) */
      const xs=[220,510,820], E=[1.05,1.25,1.45];
      xs.forEach((x,i)=>{ const t=k.tc[i]; if(T>=(i===0?k.tPoint:t)) chaussureS(c,x,470,E[i],COUL_CH2[i],zoom(T,i===0?k.tPoint:t,.5),pulseS(T,t,t+.8));
        if(T>=t) carteN(c,['28','30','32'][i],x,620,150,90,zoom(T,t,.5)); });
      for(let i=0;i<2;i++) signeN(c,'<',(xs[i]+xs[i+1])/2,620,T,k.tGrand+i*.25,CRAIE.jaune,72);
      if(T>=k.tMonte) grandeFleche(c,140,270,920,100,CRAIE.ok,entreE(T,k.tMonte,k.tMonte+.6));
      if(T>=k.tCr) ecrire(c,'croissante',300,80,70*zoom(T,k.tCr,.5),CRAIE.ok);
      return; }
    /* la piscine qui se vide : 1 000, 800, 600, 400 L (décroissante) */
    const niv=[1,.8,.6,.4]; let n=1; k.td.forEach((t,i)=>{ if(T>=t-.3){ const a=i?niv[i-1]:1; n=a+(niv[i]-a)*douxE(entreE(T,t-.3,t+.4)); } });
    if(T>=k.tPisc){ aGrandS(c,320,300,zoom(T,k.tPisc,.5),()=>piscineS(c,320,300,480,n,T)); }
    if(T>=k.tBaisse&&T<k.tDesc) tuyauS(c,555,350,T,entreE(T,k.tBaisse,k.tBaisse+.4));
    k.td.forEach((t,i)=>{ if(T>=t) carteN(c,[`1${NBSP}000${NBSP}L`,`800${NBSP}L`,`600${NBSP}L`,`400${NBSP}L`][i],XS[i],620,180,90,zoom(T,t,.5),{lueur:pulseS(T,t,t+.8)}); });
    for(let i=0;i<3;i++) signeN(c,'>',(XS[i]+XS[i+1])/2,620,T,k.tPetit+i*.25,CRAIE.jaune,60);
    if(T>=k.tDesc) grandeFleche(c,700,120,960,320,CRAIE.r0,entreE(T,k.tDesc,k.tDesc+.5));
    if(T>=k.tDecr) ecrire(c,'décroissante',800,450,62*zoom(T,k.tDecr,.5),CRAIE.r0);
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Croissante ou décroissante ?', ceinture:1, dessiner,
    mini:'200, 400, 300, 600…<br>croissante ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tc[2]+1,
    questions:[
      { choix:['<span class="moyen">croissante</span>',`<span class="long">ni l'une<br>ni l'autre</span>`,'<span class="moyen">décroissante</span>'], bonne:2,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`8${NBSP}000, 6${NBSP}500, 5${NBSP}000, 3${NBSP}000. Cette suite est…`,[...k.q1,m('03-question','Cette'),m('03-question','suite'),m('03-question','est')])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE('Chaque nombre est plus petit',[m('03b-reponse','Chaque'),m('03b-reponse','nombre'),m('03b-reponse','est'),m('03b-reponse','plus'),k.r1P]),
          phraseE('décroissante',[k.r1D])]; } },
      { choix:['<span class="moyen">croissante</span>','<span class="long">ni croissante<br>ni décroissante</span>','<span class="moyen">décroissante</span>'], bonne:1,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE('200, 400, 300, 600. Cette suite est…',[...k.q2,m('04-question','Cette'),m('04-question','suite'),m('04-question','est')])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE('400 > 300, ça descend',[k.r2Q,m('04b-reponse','trois'),m('04b-reponse','trois'),m('04b-reponse','ça'),k.r2D]),
          phraseE('ni croissante, ni décroissante',[k.r2Ni,m('04b-reponse','croissante'),m('04b-reponse','ni',2),m('04b-reponse','décroissante')])]; } } ] });
};
