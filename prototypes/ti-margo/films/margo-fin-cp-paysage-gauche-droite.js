/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 08 : « Mes deux mains » (micro cp_reperage_gauche_droite), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-gauche-droite-paysage.json.
   Ti Margo DE DOS au tableau (même sens que le spectateur) : main droite = côté droit de l'écran. Rangée pomme, banane, poire.
   Questions : chien, chat, lapin, lequel est tout à droite ? → B (le lapin) ;
   Noah me fait face et lève la main du côté droit de l'écran → C (sa gauche) : on passe derrière lui, la main levée est à gauche.
   ⭐ Questions et réponses à gauche (x < 520). Ceinture blanche.
   Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, flecheRpE, persoRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['gauche-droite']=function(outils){
  const DUR={'00-accroche':7.725,'01-droite':5.99,'02-gauche':2.955,'03-rangee':7.87,'04-question':12.27,'04b-reponse':4.995,
    '05-question':18.895,'05b-reponse':11.6,'06-appris':10.955,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-droite':1,'02-gauche':1,'03-rangee':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dr,ga,ra,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tTourne=m0('tourne'), tGauche0=m0('gauche'), tGauche0b=m0('gauche',2);
  const md=(w,n=1)=>mot('01-droite',w,n), tCrayon=md('crayon'), tDroiteD=md('droite'), tDroitD=md('droit'), tIci=md('ici');
  const mg=(w,n=1)=>mot('02-gauche',w,n), tGaucheG=mg('gauche');
  const mra=(w,n=1)=>mot('03-rangee',w,n), tPomme=mra('pomme'), tGaucheR=mra('gauche'), tPoire=mra('poire'), tDroiteR=mra('droite'), tBanane=mra('banane'), tEntreR=mra('entre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuel=mq1('Quel'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C'), tChien=mq1('chien'), tLapin=mq1('lapin'), tChat=mq1('chat');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDroit1=mr1('droit'), tLapinR=mr1('lapin');
  const mq2=(w,n=1)=>mot('05-question',w,n), tNoah=mq2('Noah'), tLeve=mq2('lève'), tCote2=mq2('côté'), tCest=mq2("C'est");
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tPlace=mr2('place'), tGaucheR2=mr2('gauche'), tFace2=mr2('face'), tInv=mr2('inversés');
  const mA=(w,n=1)=>mot('06-appris',w,n), tConnais=mA('connais'), tRangeeA=mA('rangée'), tFaceA=mA('Face');
  const finTitre=tJe-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  /* un personnage debout, pieds en (x, yBas), hauteur ≈ 2·s.
     gecko = Ti Margo (vert, avec sa queue) ; dos = vu de dos (pas de visage) ;
     mains : {g:[dx, dy], d:[dx, dy]} = positions des mains (côté GAUCHE et côté DROIT de l'ÉCRAN), en unités de s depuis (x, yBas). */
  function persoRpE(c,x,yBas,s,{gecko=false,dos=false,peau='#f1c27d',habit='#4dabf7',cheveux='#3b2314',mains={},lueurG=0,lueurD=0,z=1}={}){ if(z<=0) return;
    const k=Math.min(1.06,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    const vert='#51cf66', corps=gecko?vert:habit, tete=gecko?vert:peau;
    const mg=mains.g||[-.55,-.62], md=mains.d||[.55,-.62];
    if(gecko&&dos){ c.strokeStyle='#40c057'; c.lineWidth=s*.16; c.lineCap='round'; c.beginPath(); c.moveTo(0,-s*.35); c.quadraticCurveTo(s*.6,-s*.05,s*.75,-s*.45); c.stroke(); }
    c.fillStyle=gecko?'#2f9e44':'#343a40'; c.fillRect(-s*.26,-s*.6,s*.18,s*.6); c.fillRect(s*.08,-s*.6,s*.18,s*.6);
    c.fillStyle=corps; c.beginPath(); c.ellipse(0,-s*.92,s*.36,s*.46,0,0,7); c.fill();
    if(gecko&&dos){ c.fillStyle='#1971c2'; c.beginPath(); c.ellipse(0,-s*.95,s*.27,s*.33,0,0,7); c.fill(); }
    [[mg,-1,lueurG],[md,1,lueurD]].forEach(([[hx,hy],cote,l])=>{ const ex=cote*s*.3, ey=-s*1.18;
      c.strokeStyle=corps; c.lineWidth=s*.16; c.lineCap='round'; c.beginPath(); c.moveTo(ex,ey); c.lineTo(hx*s,hy*s); c.stroke();
      if(l>0) lueurCP(c,hx*s,hy*s,s*.3,l);
      c.fillStyle=tete; c.beginPath(); c.arc(hx*s,hy*s,s*.11,0,7); c.fill(); });
    c.fillStyle=tete; c.beginPath(); c.arc(0,-s*1.62,s*.36,0,7); c.fill();
    if(gecko){ [-1,1].forEach(sx=>{ c.fillStyle=vert; c.beginPath(); c.arc(sx*s*.2,-s*1.92,s*.14,0,7); c.fill();
        if(!dos){ c.fillStyle='#fff'; c.beginPath(); c.arc(sx*s*.2,-s*1.92,s*.1,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sx*s*.2,-s*1.9,s*.05,0,7); c.fill(); } }); }
    else { c.fillStyle=cheveux; c.beginPath(); if(dos) c.arc(0,-s*1.64,s*.37,0,7); else c.arc(0,-s*1.72,s*.37,Math.PI*1.02,Math.PI*1.98); c.fill(); }
    if(!dos){ c.fillStyle='#212529'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*s*.13,-s*1.62,s*.045,0,7); c.fill(); });
      c.strokeStyle='#212529'; c.lineWidth=s*.035; c.beginPath(); c.arc(0,-s*1.52,s*.13,.2*Math.PI,.8*Math.PI); c.stroke(); }
    c.restore(); }

  /* ---------- la scène ---------- */
  const SOL=655, XM=528, S=195, SN=240;  /* SN : Noah plus grand (consigne de la mère, 30/11) */
  const haut=[.62,-1.75];                       /* une main levée (côté droit ; côté gauche : x opposé) */
  const motE=(c,T,t,s,x,y,taille=64,coul=CRAIE.jaune)=>{ if(T>=t) ecrire(c,s,x,y,taille*zoom(T,t,.4),coul); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tConnais,'ma droite, ma gauche',170],[tRangeeA,'une rangée : de gauche à droite',330],[tFaceA,'face à face : les côtés s\'inversent',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(70,y,12,0,7); c.fill(); ecrire(c,s,100,y,56*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* Noah me fait face ; il lève la main du côté droit de l'écran = SA GAUCHE */
      const enR=T>=r2, deDos=enR&&T>=tPlace;
      const x=250, tl=entreE(T,tLeve,tLeve+.5);
      if(!deDos){
        persoRpE(c,x,SOL,SN,{habit:'#f08c00',mains:{d:[.55+(haut[0]-.55)*tl,-.62+(haut[1]+.62)*tl]},lueurD:T>=tCote2?entreE(T,tCote2,tCote2+.4):0,z:zoom(T,tNoah-.15,.4)});
        if(T>=tNoah) ecrire(c,'Noah',x,SOL+40,44*zoom(T,tNoah,.4),CRAIE.blanc);
        if(!enR&&T>=tCest) ecrire(c,'?',x+240,150,110*zoom(T,tCest,.5),CRAIE.jaune);
      } else {
        /* je passe derrière lui : on regarde dans le même sens, la main levée est à GAUCHE */
        const u=douxE(entreE(T,tPlace,tPlace+.6));
        persoRpE(c,x,SOL,SN,{dos:true,habit:'#f08c00',mains:{g:[-haut[0],haut[1]]},lueurG:T>=tGaucheR2?entreE(T,tGaucheR2,tGaucheR2+.4):0,z:.6+.4*u});
        if(T>=tGaucheR2) ecrire(c,'gauche',x-140,105,62*zoom(T,tGaucheR2,.4),CRAIE.jaune);
        if(T>=tInv) ecrire(c,'face à face : inversé',x,SOL+40,40*zoom(T,tInv,.4),CRAIE.blanc);
      }
      tab.maj(); return; }
    if(T>=q1){ /* chien, chat, lapin : de gauche à droite */
      const enR=T>=r1, K=[[106,'🐶',tChien,'A'],[271,'🐱',tChat,'C'],[436,'🐰',tLapin,'B']];
      c.fillStyle='#74b816'; c.fillRect(10,530,530,24);
      K.forEach(([x,e,t,l],k)=>{ const bon=enR&&k===2&&T>=tLapinR; if(bon) lueurCP(c,x,430,110,entreE(T,tLapinR,tLapinR+.4));
        emojiRpE(c,e,x,430,210);
        if(!enR) { const tl={A:tAQ,B:tBQ,C:tCQ}[l]; if(T>=tl) rondNombreE(c,l,x,600,34,{z:zoom(T,tl,.5)}); }
        else if(k===2) rondNombreE(c,'B',x,600,34,{coul:CRAIE.ok}); });
      if(!enR&&T>=tQuel) ecrire(c,'?',271,190,110*zoom(T,tQuel,.5),CRAIE.jaune);
      if(enR&&T>=tDroit1){ flecheRpE(c,80,250,470,250,entreE(T,tDroit1,tDroit1+.4),'#ff922b',10); ecrire(c,'côté droit',300,170,56*zoom(T,tDroit1,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T>=ra){ /* la rangée : pomme, banane, poire (de gauche à droite) */
      c.fillStyle='#a0522d'; c.fillRect(100,520,856,26);
      [[260,'🍎',tPomme,tGaucheR,'gauche'],[528,'🍌',tBanane,tEntreR,'entre'],[796,'🍐',tPoire,tDroiteR,'droite']].forEach(([x,e,t,te,s])=>{
        emojiRpE(c,e,x,430,170,{z:zoom(T,Math.min(t,ra+.3)-.15,.4)}); motE(c,T,te,s,x,620,60); });
      tab.maj(); return; }

    /* Ti Margo de dos ; sa droite = la droite de l'écran */
    const lG=T>=ga?entreE(T,tGaucheG,tGaucheG+.4):0, lD=T>=dr&&T<ga?entreE(T,tDroiteD,tDroiteD+.4):0;
    const lv=T>=dr&&T<ga?entreE(T,tCrayon-.3,tCrayon+.2):0, lvg=T>=ga?entreE(T,tGaucheG-.3,tGaucheG+.2):0;
    persoRpE(c,XM,SOL,S,{gecko:true,dos:true,lueurG:lG,lueurD:lD,z:zoom(T,tJe,.4),
      mains:{d:[.55+(haut[0]-.55)*lv,-.62+(haut[1]+.62)*lv],g:[-.55-(haut[0]-.55)*lvg,-.62+(haut[1]+.62)*lvg]}});
    if(T>=dr&&T<ga&&T>=tCrayon) emojiRpE(c,'✏️',XM+haut[0]*S+10,SOL+haut[1]*S-40,110,{z:zoom(T,tCrayon,.4)});
    if(T<dr&&T>=tGauche0) motE(c,T,tGauche0,'gauche',XM-320,200,72);
    if(T>=dr&&T<ga&&T>=tDroiteD){ motE(c,T,tDroiteD,'droite',XM+320,200,72); if(T>=tIci) flecheRpE(c,XM+220,300,XM+430,300,entreE(T,tIci,tIci+.3),'#ff922b',10); }
    if(T>=ga) motE(c,T,tGaucheG,'gauche',XM-320,200,72);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel animal est tout à droite ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque("C'est"); const phrase2=[qb("C'est sa main droite, ou sa main gauche ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le chien',tqa('A'),tqa('chien')],['le lapin',tqa('B'),tqa('lapin')],['le chat',tqa('C'),tqa('chat')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('le lapin',[mr1('le'),tLapinR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['je ne peux pas savoir',tqb('A'),tqb('savoir')],["c'est sa droite",tqb('B'),tqb('droite',2)],["c'est sa gauche",tqb('C'),tqb('gauche',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE("C'est sa main gauche",[mr2("C'est"),mr2('sa',2),mr2('main'),tGaucheR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tIci+.5,'Ma droite,<br>ma gauche');
  return { clips,FIN,titre:'Mes deux mains',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dr,ga,ra,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
