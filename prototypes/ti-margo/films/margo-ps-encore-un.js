/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 06 : « Au marché » (micro ps_quantite_encore_un), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§4). Un, et encore un : ça fait deux.
   Question : la cagette a deux places et un ananas ; quelle caisse je prends ? → la caisse BLEUE, à droite (un ananas).
   La rouge, à gauche, en a deux (trop). 12 s de silence.
   ============================================================ */
FILMS['encore-un']=function(outils){
  const DUR={'00-accroche':10.206,'01-question':9.213,'01b-reponse':9.344,'02-jeu':14.331};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tP=[m0('pastèque',1),m0('pastèque',2)], tDeux=m0('deux');
  const mq=m('01-question'), tPlaces=mq('places'), tAn=mq('ananas');
  const mr=m('01b-reponse'), tBleue=mr('bleue'), tA1=mr('ananas',1), tA2=mr('ananas',2), tDeuxR=mr('deux');
  const mj=m('02-jeu'), tCh=[mj('chaussure',1),mj('chaussure',2)], tComb=mj('combien'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,1100); g.addColorStop(0,'#a9d6f0'); g.addColorStop(1,'#e8f6fc'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    nuagePS(c,820,300,1,'#f6fbfe');
    /* l'auvent rayé de l'étal, en haut */
    for(let k=0;k<9;k++){ c.fillStyle=k%2?'#fff':'#ff8787'; c.fillRect(k*120,100,120,110); c.beginPath(); c.arc(k*120+60,210,60,0,Math.PI); c.fill(); }
    c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(0,100); c.lineTo(1080,100); c.stroke();
    g=c.createLinearGradient(0,1100,0,1920); g.addColorStop(0,'#dee2e6'); g.addColorStop(1,'#c3c8cd'); c.fillStyle=g; c.fillRect(0,1100,1080,820);
    c.strokeStyle='rgba(120,125,130,.35)'; c.lineWidth=4; for(let y=1180;y<1920;y+=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    /* la table de l'étal */
    c.fillStyle='#c98b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(-10,1040,1100,40,10); c.fill(); c.stroke();
    c.fillStyle='#e8c39e'; c.fillRect(0,1080,1080,40); }

  /* une grosse pastèque : (x, y) le milieu */
  function pastequePS(c,x,y,s,l){ lueurPS(c,x,y,190*s,150*s,l); ombrePS(c,x,y+110*s,150*s,20*s,.25); c.save(); c.translate(x,y); c.scale(s,s);
    c.fillStyle='#37b24d'; c.strokeStyle='#1b5e20'; c.lineWidth=7; c.beginPath(); c.ellipse(0,0,170,115,0,0,7); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='#1b7a2e'; c.lineWidth=18; for(const dx of [-110,-40,30,100]){ c.beginPath(); c.moveTo(dx,-130); c.quadraticCurveTo(dx+30,0,dx,130); c.stroke(); } c.restore();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-70,-55,40,16,-.3,0,7); c.fill(); c.restore(); }
  /* un ananas debout : (x, yBas) le bas ; ≈ 130 px de large, 250 de haut */
  function ananasPS(c,x,yBas,l){ lueurPS(c,x,yBas-120,120,150,l); c.save(); c.translate(x,yBas); c.lineJoin='round';
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=5;
    for(const [a,h] of [[-.5,90],[0,115],[.5,90],[-.25,100],[.25,100]]){ c.save(); c.translate(0,-160); c.rotate(a); c.beginPath(); c.moveTo(-14,0); c.lineTo(0,-h); c.lineTo(14,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#fcc419'; c.strokeStyle='#c27c0e'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-82,64,84,0,0,7); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(194,124,14,.6)'; c.lineWidth=4; for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(k*30-80,-170); c.lineTo(k*30+80,0); c.moveTo(k*30+80,-170); c.lineTo(k*30-80,0); c.stroke(); } c.restore(); c.restore(); }
  /* une caisse en bois de couleur : (x, yBas) ; le devant cache le bas des ananas */
  const CW=420, CH=200;
  const caisseTrace=(x,yBas)=>c=>c.roundRect(x-CW/2-20,yBas-CH-230,CW+40,CH+250,36);
  function caisseDevant(c,x,yBas,coul,bord){ c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=8; c.lineJoin='round'; c.beginPath(); c.roundRect(x-CW/2,yBas-CH,CW,CH,16); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=6; for(const dy of [CH/3,2*CH/3]){ c.beginPath(); c.moveTo(x-CW/2+14,yBas-CH+dy); c.lineTo(x+CW/2-14,yBas-CH+dy); c.stroke(); }
    c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x-50,yBas-CH+30,100,30,15); c.fill(); }
  /* la cagette à deux creux, en haut */
  const GX=540, GY=595, GW=600;
  function cagette(c,lv){ c.fillStyle='#e9c46a'; c.strokeStyle='#a07a2c'; c.lineWidth=8; c.beginPath(); c.roundRect(GX-GW/2,GY-90,GW,90,14); c.fill(); c.stroke();
    for(const dx of [-150,150]){ c.fillStyle='#8a6420'; c.beginPath(); c.ellipse(GX+dx,GY-90,110,30,0,0,7); c.fill(); }
    if(lv>0){ lueurPS(c,GX+150,GY-130,150,110,lv); } }
  /* une chaussure d'enfant, de profil : (x, yBas) */
  function chaussurePS(c,x,yBas,z,l,dir=1){ if(z<=0) return; const k=douxE(Math.min(1,z)); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(x,yBas-120*(1-k)); c.scale(dir*1.5,1.5);
    lueurPS(c,0,-60,170,110,l); ombrePS(c,0,0,140,18,.25); c.lineJoin='round';
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.moveTo(-120,0); c.lineTo(-120,-110); c.quadraticCurveTo(-60,-130,-10,-100); c.quadraticCurveTo(70,-70,120,-40); c.quadraticCurveTo(140,-10,120,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-124,-12,248,14); c.strokeStyle='#fff'; c.lineWidth=6; for(const dx of [-60,-30]){ c.beginPath(); c.moveTo(dx,-110); c.lineTo(dx+20,-80); c.stroke(); } c.restore(); }

  const CG=[272,1010], CB=[808,1010];
  function dessiner(T){ K.debut();
    if(T>=jeu){ const lc=luPS(T,tComb-.2); chaussurePS(fond,330,960,entreE(T,tCh[0]-.9,tCh[0]-.2),Math.max(luPS(T,tCh[0]-.1,tCh[1]-.4),lc),1); chaussurePS(fond,750,960,entreE(T,tCh[1]-.9,tCh[1]-.2),Math.max(luPS(T,tCh[1]-.1),lc),1); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.save(); fond.globalAlpha=z;
      haloPS(fond,caisseTrace(...CB),enR?luPS(T,tBleue-.1):0,{ep:40}); haloPS(fond,caisseTrace(...CG),enR?luPS(T,tBleue+.2,tA1-.4):0,{pale:true});
      const lv=!enR?.5+.4*Math.sin(T*3):(T<tA2-1?.5+.4*Math.sin(T*3):0);
      cagette(fond,lv);
      const lD=enR?luPS(T,tDeuxR-.1):0;
      ananasPS(fond,GX-150,GY-70,Math.max(enR?luPS(T,tA1-.2,tA2-.4):0,lD));
      /* la caisse rouge : deux ananas ; la bleue : un, qui monte dans le creux vide sur « encore un ananas » */
      [-100,100].forEach(dx=>ananasPS(fond,CG[0]+dx,CG[1]-160,0)); caisseDevant(fond,...CG,'#ff6b6b','#c92a2a');
      const u=enR?douxE(entreE(T,tA2-1,tA2-.1)):0, xa=CB[0]+(GX+150-CB[0])*u, ya=CB[1]-160+(GY-70-CB[1]+160)*u-Math.sin(u*Math.PI)*160;
      if(u<.5){ ananasPS(fond,xa,ya,0); caisseDevant(fond,...CB,'#4dabf7','#1864ab'); }
      else { caisseDevant(fond,...CB,'#4dabf7','#1864ab'); ananasPS(fond,xa,ya,Math.max(luPS(T,tA2-.2),lD)); }
      fond.restore(); }
    else { const l1=Math.max(luPS(T,tP[0]-.1,tP[1]-.4),luPS(T,tDeux-.1)), l2=Math.max(luPS(T,tP[1]-.1),0);
      const u1=douxE(entreE(T,tP[0]-1.2,tP[0]-.1)), u2=douxE(entreE(T,tP[1]-1.2,tP[1]-.1));
      if(u1>0) pastequePS(fond,330,880-(1-u1)*500,1.15,l1); if(u2>0) pastequePS(fond,750,880-(1-u2)*500,1.15,l2);
      if(T<acc+3.5) ceinturePS(fond,900,450,.8); }
    K.nuit(T); }

  miniPSv(tDeux+.4,'Une, et encore une :<br>ça fait <span style="color:#d9480f">deux</span> !',{y:400,fs:76});
  const f=K.film({ titre:'Au marché', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tDeux-.2?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tDeuxR-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
