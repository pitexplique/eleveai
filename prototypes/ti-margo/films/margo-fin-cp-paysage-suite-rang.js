/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 27 : « Les perles du collier » (micro cp_algo_suite_logique), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-suite-rang-paysage.json.
   Un collier rouge, bleue, rouge, bleue… : le motif (rouge, bleue), les rangs 1re, 2e, 3e, puis la 8e (7e rouge, 8e bleue).
   Questions : soleil, lune ×3, le 7e ? → A (un soleil) ; triangle, disque, carré ×2, la 8e forme ? → C (un disque). Ceinture blanche.
   ⭐ Questions et réponses à gauche (x < 520). « disque », jamais « cercle ».
   Dessins locaux du paquet « algorithmique » (fille 1) : emojiRpE, perleAlE, formeAlE, accoladeAlE.
   ============================================================ */
FILMS['suite-rang']=function(outils){
  const DUR={'00-accroche':8.23,'01-motif':4.86,'02-rang':5.69,'03-pair':6.645,'04-question':15.95,'04b-reponse':7.105,
    '05-question':18.405,'05b-reponse':9.77,'06-appris':9.465,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-motif':1,'02-rang':1,'03-pair':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,ra,pa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte{left:1440px!important;} #carte .tete{font-size:46px!important;padding:4px 16px!important;} #carte .choix{font-size:40px!important;} #carte .q{font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tCollier=m0('collier'), tP=[m0('Rouge'),m0('bleue'),m0('rouge',2),m0('bleue',2)], tRepete=m0('répète');
  const mm=(w,n=1)=>mot('01-motif',w,n), tMotif=mm('motif'), tRougeM=mm('rouge'), tBleueM=mm('bleue');
  const mra=(w,n=1)=>mot('02-rang',w,n), tRang=[mra('première'),mra('deuxième'),mra('troisième')];
  const mp=(w,n=1)=>mot('03-pair',w,n), tHuitQ=mp('huitième'), tSept=mp('sept'), tHuit=mp('Huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSL=[mq1('Soleil'),mq1('lune'),mq1('soleil',2),mq1('lune',2)], tSept1=mq1('septième');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tC1=['Un','deux','trois','quatre','cinq','six'].map(w=>mr1(w)), tSeptR=mr1('sept');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMotif2=mq2('motif'), tTrois2=mq2('trois'), tF2=[mq2('triangle'),mq2('disque'),mq2('carré')], tHuit2=mq2('huitième');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTroisR=mr2('trois'), tSept2=mr2('sept'), tTri=mr2('triangle'), tHuitR=mr2('Huit'), tDisque=mr2('disque');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMotifA=mA('motif'), tCompteA=mA('compte'), tRangA=mA('rang');
  const finTitre=tJe-.08;

  /* ---------- dessins du paquet « algorithmique » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* une perle (boule brillante) */
  function perleAlE(c,x,y,r,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); if(lueur>0) lueurCP(c,x,y,r*1.6,lueur);
    c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(-r*.35,-r*.35,r*.28,0,7); c.fill(); c.restore(); }
  /* une forme pleine : 't' triangle, 'd' disque, 'c' carré, de taille s */
  function formeAlE(c,x,y,s,t,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); if(lueur>0) lueurCP(c,x,y,s*.9,lueur);
    c.save(); c.translate(x,y); c.scale(k,k); c.lineWidth=3; c.strokeStyle='rgba(0,0,0,.45)'; c.beginPath();
    if(t==='t'){ c.fillStyle='#ff922b'; c.moveTo(0,-s*.5); c.lineTo(s*.52,s*.42); c.lineTo(-s*.52,s*.42); c.closePath(); }
    else if(t==='d'){ c.fillStyle='#4dabf7'; c.arc(0,0,s*.45,0,7); }
    else { c.fillStyle='#69db7c'; c.rect(-s*.42,-s*.42,s*.84,s*.84); }
    c.fill(); c.stroke(); c.restore(); }
  /* un cadre arrondi autour d'un groupe (le motif) */
  function accoladeAlE(c,x1,x2,y,h,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,8]);
    c.beginPath(); c.roundRect(x1,y-h/2,x2-x1,h,18); c.stroke(); c.restore(); }

  /* ---------- la scène ---------- */
  const ROUGE='#e03131', BLEU='#1c7ed6', PAS=112, X0=135, YP=330, R=40;
  const xk=k=>X0+k*PAS, coulK=k=>k%2?BLEU:ROUGE;
  const tPerle=k=>k<4?tP[k]-.1:tRepete-.4+(k-4)*.15;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tMotifA,'je trouve le motif',170],[tCompteA,'je compte ses dessins',330],[tRangA,'je continue jusqu\'au rang',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(110,y,12,0,7); c.fill(); ecrire(c,s,145,y,60*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* triangle, disque, carré ×2 ; la 8e forme ? */
      const enR=T>=r2, P2=82, X2=46, Y2=330, F='tdc';   /* 01/12 : agrandi (formes de 66) */
      for(let k=0;k<6;k++){ const t=k<3?tF2[k]-.1:tF2[2]+.3+(k-3)*.15; formeAlE(c,X2+k*P2,Y2,66,F[k%3],{z:zoom(T,Math.min(t,q2+.5+k*.1),.4)}); }
      if(T>=tMotif2&&!enR) accoladeAlE(c,X2-37,X2+2*P2+37,Y2,92,entreE(T,tMotif2,tMotif2+.4));
      if(enR&&T>=tTroisR){ accoladeAlE(c,X2-37,X2+2*P2+37,Y2,92,1,CRAIE.ok); accoladeAlE(c,X2+3*P2-37,X2+5*P2+37,Y2,92,1,CRAIE.ok); }
      if(T>=tTrois2&&!enR) ecrire(c,'3 formes',X2+P2+20,Y2-105,52*zoom(T,tTrois2,.4),CRAIE.jaune);
      if(enR&&T>=tTroisR) ecrire(c,'3 formes',X2+P2+20,Y2-105,52*zoom(T,tTroisR,.4),CRAIE.ok);
      [[6,'t',tTri,tSept2,'7e'],[7,'d',tDisque,tHuitR,'8e']].forEach(([k,fo,tf,tn,lab])=>{ const x=X2+k*P2;
        if(enR&&T>=tf) formeAlE(c,x,Y2,66,fo,{z:zoom(T,tf,.4),lueur:k===7?entreE(T,tf,tf+.4):0});
        else { c.save(); c.setLineDash([6,6]); c.strokeStyle='#ced4da'; c.lineWidth=3; c.strokeRect(x-33,Y2-33,66,66); c.restore(); }
        if(enR&&T>=tn) ecrire(c,lab,x,Y2+90,44*zoom(T,tn,.4),k===7?CRAIE.jaune:CRAIE.blanc); });
      if(!enR&&T>=tHuit2) ecrire(c,'8e ?',X2+7*P2-20,Y2+90,48*zoom(T,tHuit2,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* soleil, lune ×3 ; le 7e dessin ? */
      const enR=T>=r1, P1=94, X1=52, Y1=330;   /* 01/12 : plus d'écart, plus de chevauchement */
      for(let k=0;k<6;k++){ const t=k<4?tSL[k]-.1:tSL[3]+.3+(k-4)*.15; emojiRpE(c,k%2?'🌙':'☀️',X1+k*P1,Y1,88,{z:zoom(T,t,.4)});
        if(enR&&T>=tC1[k]) ecrire(c,String(k+1),X1+k*P1,Y1+85,50*zoom(T,tC1[k],.4),CRAIE.blanc); }
      const x7=X1+6*P1;
      if(enR&&T>=mr1('soleil')){ lueurCP(c,x7,Y1,56,entreE(T,mr1('soleil'),mr1('soleil')+.4)); emojiRpE(c,'☀️',x7,Y1,88,{z:zoom(T,mr1('soleil'),.4)}); }
      else { c.save(); c.setLineDash([6,6]); c.strokeStyle='#ced4da'; c.lineWidth=3; c.strokeRect(x7-38,Y1-38,76,76); c.restore(); }
      if(enR&&T>=tSeptR) ecrire(c,'7',x7,Y1+85,50*zoom(T,tSeptR,.4),CRAIE.jaune);
      if(!enR&&T>=tSept1) ecrire(c,'7e ?',x7-15,Y1+85,50*zoom(T,tSept1,.4),CRAIE.jaune);
      tab.maj(); return; }

    /* l'histoire : le collier */
    if(zoom(T,tJe,.4)>0){ c.strokeStyle='#f1f3f5'; c.lineWidth=4; c.beginPath(); c.moveTo(60,YP-30); c.quadraticCurveTo(528,YP+60,1000,YP-30); c.stroke(); }
    const yk=k=>YP-30+Math.sin(Math.PI*(xk(k)-60)/940)*45;
    for(let k=0;k<6;k++) perleAlE(c,xk(k),yk(k),R,coulK(k),{z:zoom(T,tPerle(k),.4)});
    if(T>=mo&&T<ra){ [[0,tMotif],[1,tRougeM],[2,tBleueM]].forEach(([g,t])=>{ if(T>=t) accoladeAlE(c,xk(2*g)-55,xk(2*g+1)+55,(yk(2*g)+yk(2*g+1))/2,110,entreE(T,t,t+.3)); });
      if(T>=tMotif) ecrire(c,'le motif',(xk(0)+xk(1))/2,YP-140,52*zoom(T,tMotif,.4),CRAIE.jaune); }
    if(T>=ra) tRang.forEach((t,k)=>{ if(T>=t) ecrire(c,['1re','2e','3e'][k],xk(k),yk(k)+85,44*zoom(T,t,.4),CRAIE.blanc); });
    if(T>=pa){ [[6,tSept,'7e'],[7,tHuit,'8e']].forEach(([k,t,lab])=>{
        if(T>=t){ perleAlE(c,xk(k),yk(k),R,coulK(k),{z:zoom(T,t,.4),lueur:k===7?entreE(T,t,t+.4):0}); ecrire(c,lab,xk(k),yk(k)+85,44*zoom(T,t,.4),k===7?CRAIE.jaune:CRAIE.blanc); }
        else { c.save(); c.setLineDash([7,6]); c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.arc(xk(k),yk(k),R,0,7); c.stroke(); c.restore(); } });
      if(T>=tHuitQ&&T<tHuit) ecrire(c,'8e ?',xk(7),yk(7)+85,44*zoom(T,tHuitQ,.4),CRAIE.jaune); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quel'); const phrase1=[qa('Quel est le septième dessin ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quelle'); const phrase2=[qb('Quelle est la huitième forme ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un soleil',tqa('A'),tqa('soleil',3)],['une lune',tqa('B'),tqa('lune',3)],['une étoile',tqa('C'),tqa('étoile')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('7e : un soleil',[tSeptR,tSeptR,mr1('un',2),mr1('soleil')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['un triangle',tqb('A'),tqb('triangle',2)],['un carré',tqb('B'),tqb('carré',2)],['un disque',tqb('C'),tqb('disque',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('8e : un disque',[tHuitR,tHuitR,tDisque,tDisque])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tHuit+.6,'Le motif<br>qui se répète');
  return { clips,FIN,titre:'Les perles du collier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,ra,pa,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tHuit&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
