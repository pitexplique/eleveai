/* MOYENNE SECTION, SHORT 28 « Cache-cache des doudous » (ms_pb_chapeau), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §3.
   Trois doudous sur le lit, la couverture en recouvre un : j'en vois deux, deux et encore un, trois : un doudou est caché.
   Question : quatre doudous, la couverture en recouvre trois, on en voit un ; cartes à points verte (1) à gauche, orange (2) au milieu,
   VIOLETTE (3) à droite → la violette. 12 s de silence. */
FILMS['pb-chapeau']=function(outils){
  const LIT=720, DS=1.4, A3=[[230,'lapin'],[540,'ours'],[850,'chat']], Q4=[[160,'lapin'],[430,'ours'],[670,'elephant'],[910,'chat']], DQ=1.25, CX=[200,540,880], CY=935, CS=180;
  const DUR={'00-accroche':15.22,'01-question':15.35,'01b-reponse':18.187,'02-jeu':15.096};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tTrois0=m0('trois',1), tHop=m0('hop'), tVois=m0('vois'), tDeux=m0('deux',2), tEnc=m0('encore'), tTroisB=m0('trois',2), tUn=m0('un',2);
  const mq=m('01-question'), tQuatre=mq('quatre'), tHopQ=mq('hop'), tUnQ=mq('un'), tCaches=mq('caches'), tCarte=mq('carte');
  const mr=m('01b-reponse'), tUnR=mr('un',1), E=[mr('encore',1),mr('encore',2),mr('encore',3)], tTroisR=mr('trois',2), tViolette=mr('violette');
  const mj=m('02-jeu'), tPrends=mj('prends'), tCachesJ=mj('cachesen'), tCombienJ=mj('combien'), tBye=mj('bientot');

  function decor(c){ /* la chambre : le mur, la tête de lit, le grand lit, le plancher */
    c.fillStyle='#fff3d6'; c.fillRect(0,0,1080,1000); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1080;x+=140) c.fillRect(x,0,70,1000);
    const g=c.createLinearGradient(0,1000,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1000,1080,920); c.fillStyle='#fff'; c.fillRect(0,984,1080,20);
    c.strokeStyle='rgba(138,90,43,.26)'; c.lineWidth=4; for(let y=1050,d=56;y<1920;y+=d,d+=18){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.save(); c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=8; c.beginPath(); c.roundRect(40,300,1000,460,[80,80,10,10]); c.fill(); c.stroke();
    c.fillStyle='#ffe8cc'; c.beginPath(); c.roundRect(80,340,920,380,[60,60,6,6]); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(30,LIT-14,1020,120,18); c.fill(); c.stroke();
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=8; c.beginPath(); c.roundRect(20,LIT+100,1040,70,12); c.fill(); c.stroke(); for(const x of [40,1000]) c.fillRect(x,LIT+160,40,120); c.restore(); }
  /* la couverture qui recouvre de x0 à x1 ; u = elle tombe (0 → 1), v = elle se soulève et s'envole (0 → 1) ; l = la lueur */
  function couverture(c,x0,x1,u,v=0,l=0){ if(u<=0||v>=1) return; const dy=-(1-douxE(u))*520-douxE(v)*700, dx=douxE(v)*260, y=LIT+30, hh=360;
    c.save(); c.globalAlpha=Math.min(1,u*2)*(1-douxE(entreE(v,.5,1))); c.translate(dx,dy);
    const chemin=cc=>{ cc.moveTo(x0-30,y); cc.bezierCurveTo(x0-10,y-hh*.9,x0+60,y-hh,(x0+x1)/2,y-hh); cc.bezierCurveTo(x1-60,y-hh,x1+10,y-hh*.9,x1+30,y); cc.quadraticCurveTo((x0+x1)/2,y+30,x0-30,y); };
    if(l>0) haloMS(c,chemin,l,{ep:24});
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); chemin(c); c.fill(); c.stroke();
    c.save(); c.beginPath(); chemin(c); c.clip(); c.fillStyle='rgba(255,255,255,.75)'; for(let i=0;i<40;i++){ const px=x0-30+(i*97)%(x1-x0+60), py=y-hh+(i*61)%hh; c.beginPath(); c.arc(px,py,12,0,7); c.fill(); }
    c.strokeStyle='rgba(24,100,171,.45)'; c.lineWidth=5; for(const k of [.3,.5,.7]){ c.beginPath(); c.moveTo(x0+(x1-x0)*k,y-hh*.95); c.quadraticCurveTo(x0+(x1-x0)*k+20,y-hh*.5,x0+(x1-x0)*k-10,y); c.stroke(); } c.restore();
    c.restore(); }
  function doudou(c,x,type,l=0,s=DS){ if(l>0) lueurMS(c,x,LIT-140*s*.75,120*s,150*s,l); doudouMA(c,x,LIT,s,type); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const l=luMS(T,tCombienJ-.3,tBye)*.6;
      A3.forEach(([x,ty],k)=>{ const z=entreE(T,tPrends-.4+k*.2,tPrends+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; doudou(fond,x,ty,0); fond.restore(); } });
      couverture(fond,400,1000,entreE(T,tCachesJ-.2,tCachesJ+.6),0,l);
      K.nuit(T); return; }
    if(T<q){ /* trois doudous ; la couverture recouvre le chat, puis s'envole */
      const v=entreE(T,tUn-.3,tUn+.9);
      A3.forEach(([x,ty],k)=>{ let l=luMS(T,tTrois0-.3,tHop-.4)*.7; if(k<2) l=Math.max(l,luMS(T,tVois-.3,tEnc-.3)*.8); else l=Math.max(l,luMS(T,tUn-.1)*.9); doudou(fond,x,ty,l); });
      couverture(dev,720,990,entreE(T,tHop-.2,tHop+.5),v,luMS(T,tEnc-.3,tUn-.3)*.9);
      if(T<tTrois0+1.5) ceintureMS(fond,540,232,.6);   /* relecture 4 : au-dessus de la tête de lit (y 300), sans la toucher */
      K.nuit(T); return; }
    const R=T>=r, v=R?entreE(T,tTroisR-.4,tTroisR+.8):0;
    Q4.forEach(([x,ty],k)=>{ let l=0;
      if(!R) l=Math.max(luMS(T,tQuatre-.3,tHopQ-.4)*.7,k===0?luMS(T,tUnQ-.3,tCaches-.3)*.8:0);
      else l=k===0?Math.max(luMS(T,tUnR-.3,E[0]-.3)*.9):luMS(T,tTroisR-.1)*.9;
      doudou(fond,x,ty,l,DQ); });
    /* la couverture brille à chaque « encore un » : on compte ceux qu'on ne voit pas */
    const lc=!R?luMS(T,tCaches-.3,tCarte-.3)*.7:Math.max(...E.map(t=>lueurMA(T,t-.15,t+.75)))*.9;
    couverture(dev,320,1005,entreE(T,tHopQ-.2,tHopQ+.5),v,lc);
    [['vert',1],['orange',2],['violet',3]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===2?luMS(T,tViolette-.3):0;
      if(pa>0) haloMS(dev,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(dev,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMSv(tVois+.6,'Combien sont <span style="color:#e8590c">cachés</span> ?',{y:935,fs:76,x:60,w:960});
  const f=K.film({ titre:'Cache-cache des doudous', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tVois-.3?g.montre():(T<tUn-.3?g.reflechit():g.fier());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tViolette-.3?g.reflechit():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
