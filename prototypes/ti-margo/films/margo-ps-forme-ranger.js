/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 16 : « L'atelier » (micro ps_forme_ranger), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§15). Je range d'après la forme, pas d'après la couleur.
   Un atelier de bricolage (outils rangés en haut, hors de portée), un établi. Question : dans quelle caisse ranger la planche carrée rouge ?
   → la caisse JAUNE, à gauche (les carrés) ; la caisse verte a une roue rouge (le piège). 12 s de silence.
   ============================================================ */
FILMS['forme-ranger']=function(outils){
  const DUR={'00-accroche':9.728,'01-question':11.815,'01b-reponse':12.344,'02-jeu':12.697};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tRoues=m0('roues'), tRondes=m0('rondes'), tPl=m0('planches'), tCarrees=m0('carrees');
  const mq=m('01-question'), tRougeQ=mq('rouge'), tFormeQ=mq('forme'), tCaisseQ=mq('caisse');
  const mr=m('01b-reponse'), tJauneR=mr('jaune'), tCarreeR=mr('carree'), tCarresR=mr('carres'), tVerteR=mr('verte'), tRondsR=mr('ronds');
  const mj=m('02-jeu'), tCouv=mj('couvercles'), tRondsJ=mj('ronds'), tCarresJ=mj('carres'), tBye=mj('bientot');

  function decor(c){ /* le mur de planches claires */
    c.fillStyle='#f4e2c4'; c.fillRect(0,0,1080,1010); c.strokeStyle='rgba(138,90,43,.18)'; c.lineWidth=5; for(let x=0;x<1080;x+=120){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,1010); c.stroke(); }
    /* le panneau à outils, tout en haut (hors de portée) */
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(140,40,800,190,14); c.fill(); c.stroke();
    c.fillStyle='rgba(73,80,87,.35)'; for(let x=170;x<930;x+=40) for(let y=62;y<220;y+=40){ c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    /* un marteau, une scie, un pinceau, accrochés */
    c.fillStyle='#a0703f'; c.fillRect(250,90,22,120); c.fillStyle='#495057'; c.beginPath(); c.roundRect(212,72,98,40,8); c.fill();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(420,80); c.lineTo(640,80); c.lineTo(640,130); c.lineTo(420,170); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(640,70,60,70,14); c.fill();
    c.fillStyle='#a0703f'; c.fillRect(800,70,18,110); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(790,170,38,46,6); c.fill();
    /* le sol de l'atelier */
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#adb5bd'); g.addColorStop(1,'#868e96'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.fillStyle='#868e96'; c.fillRect(0,1002,1080,12); }
  /* l'établi : un plateau épais et deux pieds */
  function etabli(c){ c.fillStyle='#a0703f'; c.strokeStyle='#6b4423'; c.lineWidth=6; for(const x of [90,960]){ c.beginPath(); c.roundRect(x-20,920,40,90,6); c.fill(); c.stroke(); }
    c.fillStyle='#c98a4b'; c.beginPath(); c.roundRect(20,890,1040,40,8); c.fill(); c.stroke(); }

  /* LA ROUE en bois, vue de face ; LA PLANCHE carrée, vue de face */
  const BOIS=['#e0a96d','#8a5a2b'], ROUGE=['#ff6b6b','#c92a2a'], CLAIR=['#f3d9a4','#a0703f'];
  function roue(c,[x,y,s=1],R,co){ R*=s; c.save(); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=7; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.lineWidth=5; c.beginPath(); c.arc(x,y,R*.74,0,7); c.stroke(); for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.moveTo(x+Math.cos(a)*R*.2,y+Math.sin(a)*R*.2); c.lineTo(x+Math.cos(a)*R*.74,y+Math.sin(a)*R*.74); c.stroke(); }
    c.fillStyle=co[1]; c.beginPath(); c.arc(x,y,R*.2,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(x-R*.4,y-R*.55,R*.22,R*.1,-.6,0,7); c.fill(); c.restore(); }
  function planche(c,[x,y,s=1],S,co){ S*=s; const h=S/2; c.save(); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.roundRect(x-h,y-h,S,S,8); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.15)'; c.lineWidth=4; for(const k of [-.55,-.15,.25,.6]){ c.beginPath(); c.moveTo(x-h+8,y+k*h); c.bezierCurveTo(x-h*.3,y+k*h-10,x+h*.3,y+k*h+10,x+h-8,y+k*h); c.stroke(); }
    c.fillStyle='#495057'; for(const [dx,dy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ c.beginPath(); c.arc(x+dx*h*.8,y+dy*h*.8,5*s,0,7); c.fill(); } c.restore(); }
  const roueT=(p,R)=>c=>c.arc(p[0],p[1],R*(p[2]??1)+16,0,7), plancheT=(p,S)=>c=>{ const h=S*(p[2]??1)/2+16; c.roundRect(p[0]-h,p[1]-h,2*h,2*h,20); };

  /* LES DEUX CAISSES (devant BAS) : la jaune à gauche, la verte à droite */
  const CJ=270, CV=810, BORD=820, LC=440;
  const JAUNE=['#ffd43b','#e67700'], VERT=['#51cf66','#2b8a3e'];
  function caisseFond(c,x,co){ ombrePS(c,x,992,250,22,.3); c.fillStyle=co[1]; c.beginPath(); c.roundRect(x-LC/2,BORD-30,LC,40,8); c.fill(); }
  function caisseDevant(c,x,co){ const h=LC/2; c.save(); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.roundRect(x-h,BORD,LC,165,10); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.16)'; c.lineWidth=6; for(const y of [BORD+55,BORD+110]){ c.beginPath(); c.moveTo(x-h+8,y); c.lineTo(x+h-8,y); c.stroke(); }
    c.fillStyle=co[1]; c.beginPath(); c.roundRect(x-50,BORD+70,100,24,12); c.fill(); c.restore(); }

  const lerp3=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return a.map((x,i)=>x+((b[i]??1)-x)*v); };
  const RR=105, SS=200, RC=86, SC=156;
  const W1=[165,786], W2=[385,786], P1=[655,786], P2=[880,786];
  const JL=[CJ-92,770], JR=[CJ+92,770], JM=[CJ,690], VL=[CV-100,775], VR=[CV+100,775], TIENT=[540,430];

  /* le jeu : couvercles ronds et boîtes carrées, en deux tas, sur une table */
  function couvercle(c,x,y,R,co){ c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=8; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.lineWidth=5; c.beginPath(); c.arc(x,y,R*.8,0,7); c.stroke(); c.fillStyle=co[1]; c.beginPath(); c.roundRect(x-26,y-10,52,20,10); c.fill(); }
  function boite(c,x,y,S,co){ c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=8; c.lineJoin='round'; c.beginPath(); c.roundRect(x-S/2,y-S/2,S,S,14); c.fill(); c.stroke(); c.lineWidth=5; c.beginPath(); c.roundRect(x-S*.4,y-S*.4,S*.8,S*.8,8); c.stroke(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ etabli(fond); const z=entreE(T,tCouv-.7,tCouv), lR=luPS(T,tRondsJ-.1,tCarresJ-.3), lC=luPS(T,tCarresJ-.1);
      fond.save(); fond.globalAlpha=z;
      haloPS(fond,c=>{ c.arc(270,700,150,0,7); },lR*.9); lueurPS(fond,270,740,200,200,lR*.6); couvercle(fond,250,690,130,['#74c0fc','#1864ab']); couvercle(fond,300,790,96,['#ff8787','#c92a2a']);
      haloPS(fond,c=>c.roundRect(640,540,330,330,24),lC*.9); lueurPS(fond,805,730,220,220,lC*.6); boite(fond,790,690,270,['#ffe066','#e67700']); boite(fond,840,800,170,['#b197fc','#5f3dc4']);
      fond.restore(); }
    else if(T>=q){ const enR=T>=r;
      caisseFond(fond,CJ,JAUNE); caisseFond(fond,CV,VERT);
      const uP=enR?entreE(T,tJauneR-.9,tJauneR+.2):0, pP=lerp3([...TIENT,1],[...JM,.78],uP);
      const lP=Math.max(luPS(T,tRougeQ-.2,tCaisseQ),enR?luPS(T,tCarresR-.2,tVerteR-.4):0), lJ=enR?luPS(T,tCarresR-.2,tVerteR-.4):0, lV=enR?luPS(T,tVerteR-.2):0;
      for(const p of [JL,JR]) haloPS(fond,plancheT(p,SC),lJ*.9); for(const p of [VL,VR]) haloPS(fond,roueT(p,RC),lV,{pale:true});
      planche(fond,JL,SC,CLAIR); planche(fond,JR,SC,CLAIR); roue(fond,VL,RC,BOIS); roue(fond,VR,RC,ROUGE);
      if(uP>.98){ haloPS(fond,plancheT(pP,SS),lP*.9); planche(fond,pP,SS,ROUGE); }
      caisseDevant(fond,CJ,JAUNE); caisseDevant(fond,CV,VERT);
      if(uP<=.98){ lueurPS(fond,pP[0],pP[1],200,200,lP*.6); haloPS(fond,plancheT(pP,SS),lP*.9); planche(fond,pP,SS,ROUGE); } }
    else { etabli(fond);
      const zW=entreE(T,tRoues-.8,tRoues), zP=entreE(T,tPl-.8,tPl), lW=luPS(T,tRondes-.2,tPl-.6), lPl=luPS(T,tCarrees-.2);
      const gl=(x,u)=>[x+(1-douxE(u))*(-260),786];
      fond.save(); fond.globalAlpha=zW; for(const p of [gl(W1[0],zW),gl(W2[0],zW)]){ haloPS(fond,roueT(p,RR),lW*.9); roue(fond,p,RR,BOIS); } fond.restore();
      fond.save(); fond.globalAlpha=zP; for(const p of [[P1[0]+(1-douxE(zP))*260,786],[P2[0]+(1-douxE(zP))*260,786]]){ haloPS(fond,plancheT(p,SS),lPl*.9); planche(fond,p,SS,CLAIR); } fond.restore();
      if(T<acc+3.5) ceinturePS(fond,540,560,.8); }
    K.nuit(T); }

  miniPSv(tCarrees+.5,'Les roues ensemble,<br>les <span style="color:#d9480f">carrés</span> ensemble !',{y:240,fs:62,x:90,w:900});
  const f=K.film({ titre:'L\'atelier', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) (T>=tRoues-.9&&T<tRoues+.2)||(T>=tPl-.9&&T<tPl+.2)?g.donne():(T>=tRondes-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?(T<tCaisseQ?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tJauneR-1&&T<tJauneR+.2?g.donne():(T>=tCarresR-.3&&T<tVerteR-.5?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
