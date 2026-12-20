/* MOYENNE SECTION, SHORT 34 « La maison de papier » (ms_forme_assembler), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §9.
   Sur la table, le modèle à gauche (un grand carré pour les murs, un petit carré pour la fenêtre, un grand triangle pour le toit),
   la feuille à droite ; Ti Margo pose les trois pièces. Question : une autre maison sans toit (la place brille), le modèle à côté ;
   dessous, un disque jaune, un grand triangle rouge, un petit carré bleu → le grand triangle rouge, au milieu. */
FILMS['forme-assembler']=function(outils){
  const CARTE=[280,497,400,516], FEU=[790,497,440,516], BM=[280,722,190], BF=[790,735,240], ROW=910, CH=[[200,ROW],[540,ROW],[880,ROW]];
  const DUR={'00-accroche':15.781,'01-question':12.044,'01b-reponse':11.656,'02-jeu':12.488};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tMaison0=a0('maison'), tModele0=a0('modele'), tCarre0=a0('carre'), tMurs=a0('murs'), tPetit0=a0('petit'), tFenetre=a0('fenetre'), tTri0=a0('triangle'), tToit0=a0('toit');
  const mq=m('01-question'), tMaisonQ=mq('maison'), tModeleQ=mq('modele'), tPieceQ=mq('piece'), tLaquelle=mq('laquelle');
  const mr=m('01b-reponse'), tModeleR=mr('modele'), tHaut=mr('haut'), tTriR=mr('triangle'), tRouge=mr('rouge'), tToitR=mr('toit');
  const mj=m('02-jeu'), tCarreJ=mj('carre'), tTriJ=mj('triangle'), tMaisonJ=mj('maison'), tBye=mj('bientot');

  function decor(c){ /* le mur, la table de bricolage */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(116,192,252,.15)'; for(let x=30;x<1080;x+=120) c.fillRect(x,0,60,1920);
    const g=c.createLinearGradient(0,220,0,1080); g.addColorStop(0,'#f1d4a8'); g.addColorStop(1,'#e0b47c'); c.fillStyle=g; c.beginPath(); c.roundRect(-20,220,1120,860,30); c.fill(); c.fillStyle='#c4864a'; c.fillRect(0,1060,1080,24);
    c.strokeStyle='rgba(138,90,43,.15)'; c.lineWidth=4; for(let y=300;y<1060;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    const s=c.createLinearGradient(0,1300,0,1920); s.addColorStop(0,'#dcae78'); s.addColorStop(1,'#c99256'); c.fillStyle=s; c.fillRect(0,1300,1080,620); c.fillStyle='#fff'; c.fillRect(0,1284,1080,20); }

  const FORMES={grand:S=>[[0,-S*.577],[S/2,S*.289],[-S/2,S*.289]],car:S=>[[-S/2,-S/2],[S/2,-S/2],[S/2,S/2],[-S/2,S/2]],petit:S=>{ const h=S*.21; return [[-h,-h],[h,-h],[h,h],[-h,h]]; }};
  function poly(c,P,rr=6){ const n=P.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; c.moveTo(...mid(P[n-1],P[0])); for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n]; c.arcTo(a[0],a[1],b[0],b[1],rr); } c.closePath(); }
  const pts=(f,S,x,y,a)=>FORMES[f](S).map(([u,v])=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]);
  function papier(c,f,S,x,y,a,coul,{l=0,ombre=0,vide=0}={}){ const P=pts(f,S,x,y,a), ch=cc=>poly(cc,P);
    if(vide>0){ c.save(); lueurMS(c,x,y,S*.75,S*.6,vide*.8); c.setLineDash([16,11]); c.strokeStyle='#e8590c'; c.lineWidth=7; c.globalAlpha*=Math.max(.6,Math.min(1,vide)); c.beginPath(); ch(c); c.stroke(); c.restore(); return; }
    if(ombre>0){ c.save(); c.translate(12*ombre,16*ombre); c.fillStyle='rgba(60,40,20,.25)'; c.beginPath(); ch(c); c.fill(); c.restore(); }
    if(l>0) haloMS(c,ch,l,{ep:18});
    const [cl,cf]=DE_MS[coul]; c.save(); c.lineJoin='round'; c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=6; c.beginPath(); ch(c); c.fill(); c.stroke(); c.restore(); }
  function disque(c,x,y,rr,coul,{l=0}={}){ const [cl,cf]=DE_MS[coul]; haloMS(c,cc=>cc.arc(x,y,rr,0,7),l,{ep:18}); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=6; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); }
  /* les places : murs, fenêtre, toit, dans une maison de base B = [x du milieu, y du bas, S] */
  const places=([x,b,S])=>({murs:[x,b-S/2],fen:[x,b-S/2+S*.06],toit:[x,b-S-S*.289]});
  const PM=places(BM), PF=places(BF), FOR={murs:'car',fen:'petit',toit:'grand'}, ORD=['murs','fen','toit'];
  function carte(c,[x,y,w,h],l=0){ const f=cc=>cc.roundRect(x-w/2,y-h/2,w,h,18); haloMS(c,f,l,{ep:20}); c.save(); c.fillStyle='rgba(60,40,20,.15)'; c.beginPath(); c.roundRect(x-w/2+10,y-h/2+12,w,h,18); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); f(c); c.fill(); c.stroke(); c.restore(); }
  const CM={murs:'orange',fen:'bleu',toit:'violet'};
  function modele(c,L={},C=CM){ for(const k of ORD) papier(c,FOR[k],BM[2],...PM[k],0,C[k],{l:L[k]||0}); }

  /* le début : les trois pièces en bas, puis posées sur la feuille quand on les nomme */
  const VRAC={murs:[200,ROW,.12],fen:[540,ROW,-.2],toit:[880,ROW+10,.22]}, VOL={murs:[tCarre0-.2,tMurs+.3],fen:[tPetit0-.2,tFenetre+.2],toit:[tTri0-.2,tToit0+.2]};
  const LM={murs:[tCarre0-.4,tPetit0-.5],fen:[tPetit0-.4,tTri0-.5],toit:[tTri0-.4,K.fin('00-accroche')]};

  function dessiner(T){ K.debut();
    if(T>=jeu){ const zc=entreE(T,tCarreJ-.5,tCarreJ+.1), zt=entreE(T,tTriJ-.5,tTriJ+.1), u=douxE(entreE(T,tMaisonJ-.6,tMaisonJ+.4)), lm=luMS(T,tMaisonJ+.3,tBye)*.9;
      const carton=(f,S,x,y)=>{ const P=pts(f,S,x,y,0); fond.save(); fond.lineJoin='round'; if(lm>0) haloMS(fond,cc=>poly(cc,P),lm,{ep:18}); fond.fillStyle='#d9a066'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=7; fond.beginPath(); poly(fond,P); fond.fill(); fond.stroke(); fond.restore(); };
      if(zc>0){ fond.save(); fond.globalAlpha=zc; carton('car',280,300+240*u,780); fond.restore(); }
      if(zt>0){ fond.save(); fond.globalAlpha=zt; const x=800+(540-800)*u, y=760+(640-280*.289-760)*u-Math.sin(Math.PI*u)*120; carton('grand',280,x,y); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ const L={}; for(const k of ORD) L[k]=luMS(T,...LM[k])*.95;
      carte(fond,CARTE,luMS(T,tModele0-.3,tCarre0-.4)*.8); modele(fond,L); carte(fond,FEU,luMS(T,tToit0+.6,K.fin('00-accroche')+1)*.8);
      for(const k of ORD){ const [x0,y0,a0]=VRAC[k], [x1,y1]=PF[k], u=douxE(entreE(T,...VOL[k])), x=x0+(x1-x0)*u, y=y0+(y1-y0)*u-Math.sin(Math.PI*u)*140;
        papier(fond,FOR[k],BF[2],x,y,a0*(1-u),CM[k],{ombre:Math.sin(Math.PI*u),l:u>0?luMS(T,VOL[k][0],VOL[k][1]+1.2)*.8:0}); }
      if(T<tMaison0+1.2) ceintureMS(fond,790,500,.7);
      K.nuit(T); return; }
    /* la question */
    const R=T>=r, CQ={murs:'vert',fen:'jaune'};
    carte(fond,CARTE,!R?luMS(T,tModeleQ-.3,tModeleQ+1.4)*.8:luMS(T,tModeleR-.3,tHaut-.3)*.7); modele(fond,{toit:R?luMS(T,tHaut-.4,tRouge-.2)*.95:0},{...CQ,toit:'rouge'});   /* relecture 4 : le modèle a les couleurs de la maison à finir */
    carte(fond,FEU,!R?luMS(T,tMaisonQ-.3,tMaisonQ+1.4)*.8:0);
    const lfin=R?luMS(T,tToitR-.3):0; for(const k of ['murs','fen']) papier(fond,FOR[k],BF[2],...PF[k],0,CQ[k],{l:lfin});
    const ve=entreE(T,tPieceQ-.4,tPieceQ+.2), u=R?douxE(entreE(T,tRouge+.2,tRouge+1.3)):0; if(u<1&&ve>0) papier(fond,'grand',BF[2],...PF.toit,0,'rouge',{vide:ve*(.6+.4*(!R?luMS(T,tPieceQ-.3,tLaquelle+.4):1))});
    const pale=!R?luMS(T,tLaquelle-.4)*.55:0; if(pale>0) for(const [x,y] of CH) lueurMS(fond,x,y,150,150,pale);
    disque(fond,...CH[0],110,'jaune'); papier(fond,'petit',BF[2],...CH[2],0,'bleu');
    { const [x0,y0]=CH[1], [x1,y1]=PF.toit, x=x0+(x1-x0)*u, y=y0+(y1-y0)*u-Math.sin(Math.PI*u)*140; papier(fond,'grand',BF[2],x,y,0,'rouge',{l:R?Math.max(luMS(T,tRouge-.3,tRouge+1.6)*.95,lfin):0,ombre:Math.sin(Math.PI*u)}); }
    K.nuit(T); }

  miniMSv(K.fin('00-accroche')-.5,'Je regarde le <span style="color:#e8590c">modèle</span>',{y:790,fs:70,x:90,w:900});
  const f=K.film({ titre:'La maison de papier', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tModele0-.3?g.ouvre():g.montre();
      else if(T<r) T<tLaquelle-.3?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tRouge-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
