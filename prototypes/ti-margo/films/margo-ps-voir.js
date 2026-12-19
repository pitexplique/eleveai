/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 01 : « Les deux cochons » (micro ps_quantite_voir), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§1). Deux, c'est un et encore un, même si l'un est gros et l'autre petit.
   Question : où est-ce qu'il y a deux poules ? → la brouette ROUGE, à gauche (une grande et une petite). 12 s de silence.
   ============================================================ */
FILMS['voir']=function(outils){
  const DUR={'00-accroche':11.078,'01-question':8.556,'01b-reponse':12.574,'02-jeu':11.389};
  const K=kitPSv(outils,DUR,{decor}), {FIN,fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tGros=m0('gros'), tC1=m0('cochon',1), tPetit=m0('petit'), tC2=m0('cochon',2), tDeux=m0('deux');
  const mq=m('01-question'), tReg=mq('Regarde'), tPoules=mq('poules',1);
  const mr=m('01b-reponse'), tRouge=mr('rouge'), tP1=mr('poule',1), tP2=mr('poule',2), tRD=mr('deux'), tVerte=mr('verte'), tSeule=mr('seule');
  const mj=m('02-jeu'), tCous=mj('coussins'), tJG=mj('gros'), tJP=mj('petit'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,900); g.addColorStop(0,'#a9d6f0'); g.addColorStop(1,'#e4f3fb'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(170,330,86,0,7); c.fill(); nuagePS(c,620,300,1.2,'#f4fafd'); nuagePS(c,960,470,.8,'#eef6fb');
    /* la grange, au fond à droite, pâle */
    c.fillStyle='#e8a49a'; c.strokeStyle='#c27a6e'; c.lineWidth=6; c.beginPath(); c.moveTo(640,880); c.lineTo(640,640); c.lineTo(850,520); c.lineTo(1060,640); c.lineTo(1060,880); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3e6'; c.beginPath(); c.roundRect(780,720,140,160,[10,10,0,0]); c.fill(); c.strokeStyle='#c27a6e'; c.beginPath(); c.moveTo(780,720); c.lineTo(920,880); c.moveTo(920,720); c.lineTo(780,880); c.stroke();
    /* la barrière */
    c.fillStyle='#d9b88f'; c.strokeStyle='#9c7a52'; c.lineWidth=4; c.fillRect(0,800,1080,16); c.fillRect(0,850,1080,16);
    for(let x=20;x<1080;x+=100){ c.beginPath(); c.roundRect(x,770,26,130,[12,12,0,0]); c.fill(); c.stroke(); }
    /* la cour : la terre et la paille */
    g=c.createLinearGradient(0,880,0,1920); g.addColorStop(0,'#e9d3a1'); g.addColorStop(1,'#d8bb7f'); c.fillStyle=g; c.fillRect(0,890,1080,1030);
    c.strokeStyle='rgba(196,150,60,.55)'; c.lineWidth=5; c.lineCap='round';
    for(let k=0;k<60;k++){ const x=(k*173)%1080, y=930+(k*97)%960, a=(k%5-2)*.35; c.beginPath(); c.moveTo(x,y); c.lineTo(x+34*Math.cos(a),y+34*Math.sin(a)*.4-6); c.stroke(); } }

  /* un cochon rose : (x, yBas) ; s = l'échelle (1 = 440 px de large) ; dir = -1 regarde à gauche */
  function cochonPS(c,x,yBas,s,l=0,dir=-1){ lueurPS(c,x,yBas-150*s,280*s,210*s,l); ombrePS(c,x,yBas,210*s,30*s,.25); c.save(); c.translate(x,yBas); c.scale(s*dir*-1,s); c.lineJoin='round';
    c.fillStyle='#f7a1bd'; c.strokeStyle='#c2557c'; c.lineWidth=7;
    for(const lx of [-120,-60,60,120]){ c.beginPath(); c.roundRect(lx-22,-90,44,92,12); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0,-160,200,120,0,0,7); c.fill(); c.stroke();
    c.lineWidth=6; c.beginPath(); c.moveTo(196,-170); c.bezierCurveTo(250,-200,250,-120,214,-140); c.bezierCurveTo(196,-150,214,-180,232,-170); c.stroke();
    /* la tête, à gauche */
    c.beginPath(); c.arc(-190,-200,92,0,7); c.fill(); c.stroke();
    for(const ex of [-250,-140]){ c.beginPath(); c.moveTo(ex-30,-260); c.lineTo(ex,-330); c.lineTo(ex+34,-262); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#ff8fab'; c.beginPath(); c.ellipse(-262,-180,46,38,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#8f2d52'; for(const nx of [-276,-248]){ c.beginPath(); c.ellipse(nx,-180,8,12,0,0,7); c.fill(); }
    c.fillStyle='#212529'; for(const ex of [-222,-164]){ c.beginPath(); c.arc(ex,-232,11,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-40,-220,90,30,-.1,0,7); c.fill(); c.restore(); }

  /* une poule blanche, assise : (x, yBas) ; s = 1 → 220 px de haut */
  function poulePS(c,x,yBas,s,l=0){ lueurPS(c,x,yBas-110*s,170*s,170*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#8a7d6b'; c.lineWidth=6;
    c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(110,-110); c.lineTo(150,-190); c.lineTo(130,-90); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(10,-80,120,82,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.arc(-80,-160,58,0,7); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#9c1c1c'; for(const [dx,r] of [[-104,18],[-82,22],[-58,18]]){ c.beginPath(); c.arc(dx,-216,r,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(-120,-126,12,18,0,0,7); c.fill();
    c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.beginPath(); c.moveTo(-132,-170); c.lineTo(-170,-156); c.lineTo(-132,-144); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-96,-172,9,0,7); c.fill();
    c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.arc(30,-84,54,.3,2.6); c.stroke(); c.restore(); }

  /* une brouette pleine de paille, la roue à gauche ; poules = [[dx, s], …] dans la paille */
  const BRT=(x,yBas)=>c=>c.roundRect(x-245,yBas-500,490,520,46);
  function brouettePS(c,x,yBas,coul,bord,poules,lp=[]){ ombrePS(c,x,yBas,230,26,.28); c.lineJoin='round';
    c.strokeStyle='#495057'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x+120,yBas-120); c.lineTo(x+240,yBas-160); c.moveTo(x+110,yBas-110); c.lineTo(x+110,yBas-6); c.stroke();
    c.fillStyle='#e9c46a'; c.strokeStyle='#b08a2e'; c.lineWidth=5; c.beginPath(); c.moveTo(x-200,yBas-250);
    for(let k=0;k<=8;k++) c.quadraticCurveTo(x-200+k*50-25,yBas-300-(k%2)*18,x-200+k*50,yBas-262); c.lineTo(x+200,yBas-240); c.lineTo(x-200,yBas-240); c.fill(); c.stroke();
    poules.forEach(([dx,s],i)=>poulePS(c,x+dx,yBas-205,s,lp[i]||0));
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=8; c.beginPath(); c.moveTo(x-215,yBas-262); c.lineTo(x+215,yBas-262); c.lineTo(x+160,yBas-100); c.lineTo(x-150,yBas-100); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x-170,yBas-240,330,22);
    c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.arc(x-140,yBas-58,58,0,7); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x-140,yBas-58,18,0,7); c.fill(); }

  /* un coussin : (x, yBas), w = la largeur */
  function coussinPS(c,x,yBas,w,coul,bord,z,l){ if(z<=0) return; const k=douxE(Math.min(1,z)), h=w*.62; lueurPS(c,x,yBas-h/2,w*.85,h*.95,l); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(x,yBas-h/2-120*(1-k));
    ombrePS(c,0,h/2,w*.5,w*.07,.3); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=8; c.lineJoin='round'; const a=w/2, b=h/2;
    c.beginPath(); c.moveTo(-a,-b); c.quadraticCurveTo(0,-b+26,a,-b); c.quadraticCurveTo(a-26,0,a,b); c.quadraticCurveTo(0,b-26,-a,b); c.quadraticCurveTo(-a+26,0,-a,-b); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(0,0,w*.08,0,7); c.fill(); c.restore(); }

  const Y=1010, S=1.08, BG=[272,Y], BD=[808,Y];
  function dessiner(T){ K.debut();
    if(T>=jeu){ coussinPS(fond,320,Y-20,560,'#f783ac','#a61e4d',entreE(T,tCous-.9,tCous-.2),Math.max(luPS(T,tJG-.1,tJP-.3),luPS(T,tJP+.9))); coussinPS(fond,830,Y-20,330,'#74c0fc','#1864ab',entreE(T,tCous-.6,tCous+.1),Math.max(luPS(T,tJP-.1),0)); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,tReg-.6,tReg);
      const sc=([x,y],fn)=>{ fond.save(); fond.translate(x,y); fond.scale(S,S); fn(); fond.restore(); };
      sc(BG,()=>haloPS(fond,BRT(0,0),enR?luPS(T,tRouge-.1):0,{ep:40})); sc(BD,()=>haloPS(fond,BRT(0,0),enR?luPS(T,tVerte-.1):0,{pale:true}));
      const l1=enR?Math.max(luPS(T,tP1-.2,tP2-.3),luPS(T,tRD-.1,tVerte-.3)):0, l2=enR?Math.max(luPS(T,tP2-.2),0)*(T<tVerte-.3?1:0):0, l3=enR?luPS(T,tSeule-.2):0;
      fond.save(); fond.globalAlpha=z; sc(BG,()=>brouettePS(fond,0,0,'#e03131','#8f1d1d',[[-95,1.12],[120,.7]],[l1,l2])); sc(BD,()=>brouettePS(fond,0,0,'#40c057','#2b8a3e',[[0,1.12]],[l3])); fond.restore(); }
    else { const xg=355+600*(1-douxE(entreE(T,tGros-1.6,tGros-.2))), xp=862+400*(1-douxE(entreE(T,tPetit-1.4,tPetit-.1)));
      const lb=Math.max(luPS(T,tC1-.2,tPetit-.4),luPS(T,tDeux-.1)), lp=Math.max(luPS(T,tC2-.2,tDeux-.4),luPS(T,tDeux-.1));
      if(T>tGros-1.6) cochonPS(fond,xg,Y-10,1.18,lb); if(T>tPetit-1.4) cochonPS(fond,xp,Y-10,.66,lp);
      if(T<acc+3.5) ceinturePS(fond,880,300,.8); }
    K.nuit(T); }

  miniPSv(r+tRD-r+.6,'Un, et encore un :<br>ça fait <span style="color:#d9480f">deux</span> !',{y:230,fs:84});
  const f=K.film({ titre:'Les deux cochons', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) (T>=tDeux&&T<tDeux+1.5)?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tRD&&T<tVerte?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
