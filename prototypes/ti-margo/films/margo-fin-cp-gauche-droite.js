/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 08 : « Le ballon de mon ami » (micro cp_reperage_gauche_droite), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-gauche-droite-short.json.
   Ti Margo DE DOS au tableau (même sens que le spectateur) : la balle rouge à sa droite (= droite de l'écran), la bleue à sa gauche.
   Bonne réponse A (la rouge). Commentaire : trois tasses verte, jaune, rose (de gauche à droite). Ceinture blanche.
   Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, flecheRpE, persoRpE, tasseRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['gauche-droite']=function(outils){
  const DUR={'00-accroche':6.7,'01-question':11.865,'01b-reponse':6.49,'02-commentaire':6.525,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tTourne=m0('tourné'), tRouge=m0('rouge'), tBleue=m0('bleue');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tMain=mr('main'), tDroite=mr('droite'), tAttrape=mr('attrape'), tDroite2=mr('droite',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTasse=mc('tasse'), tGauche=mc('gauche'), tDis=mc('Dis-le');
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
  /* une tasse vue de face */
  function tasseRpE(c,x,yBas,w,coul,{z=1}={}){ if(z<=0) return; const k=Math.min(1.06,z), h=w*.85; c.save(); c.translate(x,yBas); c.scale(k,k);
    c.strokeStyle=coul; c.lineWidth=w*.1; c.beginPath(); c.arc(w*.5,-h*.55,w*.2,-Math.PI/2,Math.PI/2); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.4,0); c.lineTo(-w*.4,0); c.closePath(); c.fill();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-w*.3,-h*.85,w*.1,h*.6); c.restore(); }

  /* ---------- la scène ---------- */
  const SOL=640, XM=528;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois tasses, de gauche à droite */
      c.fillStyle='#a0522d'; c.fillRect(60,SOL-10,936,26);
      [['#40c057',230],['#fcc419',528],['#f783ac',826]].forEach(([co,x],k)=>tasseRpE(c,x,SOL-10,200,co,{z:zoom(T,tTasse-.2+k*.12,.4)}));
      if(T>=tGauche) ecrire(c,'?',528,120,110*zoom(T,tGauche,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    /* la main droite (côté droit de l'écran) se tend vers la balle rouge */
    const tend=enRep?douxE(entreE(T,tMain,tAttrape+.2)):0;
    const md=[.55+(1.15-.55)*tend,-.62+(-.5+.62)*tend];
    persoRpE(c,XM,SOL,170,{gecko:true,dos:true,mains:{d:md},lueurD:enRep&&T>=tDroite?entreE(T,tDroite,tDroite+.4):0,z:zoom(T,tJe,.4)});
    emojiRpE(c,'🔴',XM+330,SOL-90,150,{z:zoom(T,tRouge-.15,.4)});
    emojiRpE(c,'🔵',XM-330,SOL-90,150,{z:zoom(T,tBleue-.15,.4)});
    if(T>=q&&!enRep&&T>=tQuelle) ecrire(c,'?',XM,90,100*zoom(T,tQuelle,.5),CRAIE.jaune);
    if(enRep&&T>=tDroite){ ecrire(c,'droite',XM+330,250,72*zoom(T,tDroite,.4),CRAIE.jaune); flecheRpE(c,XM+200,170,XM+450,170,entreE(T,tDroite,tDroite+.3),'#ff922b',10); }
    if(enRep&&T>=tDroite2) for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,XM+330+Math.cos(a)*90,SOL-90+Math.sin(a)*80,12,'#ffd43b'); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle balle est à ma droite ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('Elle est à ma droite',[mr('Elle'),mr('est'),mr('à'),mr('ma',2),tDroite2]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<circle cx="60" cy="140" r="30" fill="#1971c2"/><circle cx="270" cy="140" r="30" fill="#e03131"/>`+
    `<ellipse cx="165" cy="130" rx="34" ry="44" fill="#51cf66"/><circle cx="165" cy="70" r="30" fill="#51cf66"/>`+
    `<text x="165" y="52" font-family="Segoe UI" font-weight="800" font-size="40" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Ma droite,<br>c\'est où ?',svg);
  return { clips,FIN,titre:'Le ballon de mon ami',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['la rouge',tq('A'),tq('rouge')],['la bleue',tq('B'),tq('bleue')],['les deux',tq('C'),tq('deux')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tDroite2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
