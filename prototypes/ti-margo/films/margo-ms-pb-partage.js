/* MOYENNE SECTION, SHORT 30 « Les crêpes des doudous » (ms_pb_partage), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §5.
   Quatre crêpes pour l'ours et le lapin en peluche : une pour l'ours, une pour le lapin… deux chacun, c'est pareil.
   Question : six cerises ; trois images de deux bols : cadre VERT (3 et 3) à gauche, rose (4 et 2) au milieu, bleu (5 et 1) à droite
   → la verte. 12 s de silence. */
FILMS['pb-partage']=function(outils){
  const TABLE=930, DX=[220,860], PL=[[220,985],[860,985]], PILE=[540,880];
  const FX=[180,540,900], FY=670, FW=320, FH=540, FC=['#2f9e44','#e64980','#1c7ed6'], FN=[[3,3],[4,2],[5,1]];
  const DUR={'00-accroche':18.358,'01-question':13.901,'01b-reponse':10.325,'02-jeu':15.11};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tQuatre0=m('00-accroche')('quatre'), tOurs0=a0('ours'), tLapin0=a0('lapin',1), tUne=[1,2,3,4].map(k=>a0('une',k)), tArr=[a0('lours',1),a0('lapin',2),a0('lours',2),a0('lapin',3)], tDeux0=a0('deux'), tPareil0=a0('pareil');
  const mq=m('01-question'), tCer=mq('cerises'), tImg=mq('images'), tPareilQ=mq('pareil'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tVerte=mr('verte'), tT1=mr('trois',1), tT2=mr('trois',2), tPareilR=mr('pareil');
  const mj=m('02-jeu'), tBisc=mj('biscuits'), tAss=mj('assiettes'), tUnPar=mj('un',2), tPareilJ=mj('pareil'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#fff9db'; c.fillRect(0,0,1080,1920);
    /* le carrelage de la cuisine */
    c.strokeStyle='rgba(230,180,80,.35)'; c.lineWidth=4; for(let x=0;x<=1080;x+=90){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,TABLE); c.stroke(); } for(let y=0;y<=TABLE;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    /* la fenêtre */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(330,240,420,300,14); c.fill(); c.stroke(); c.beginPath(); c.rect(352,262,376,256); c.clip(); c.fillStyle='#bfe6fb'; c.fillRect(330,240,420,300); nuageMS(c,560,350,.55); c.restore();
    c.fillStyle='#b9a27a'; c.fillRect(536,240,8,300);
    /* la table et sa nappe à carreaux */
    c.fillStyle='#ff8787'; c.fillRect(0,TABLE,1080,990); c.fillStyle='rgba(255,255,255,.55)'; for(let x=0;x<1080;x+=80) c.fillRect(x,TABLE,40,990); for(let y=TABLE;y<1920;y+=80) c.fillRect(0,y,1080,40);
    c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(0,TABLE,1080,14); }
  /* une crêpe à plat (dans la pile) ; une crêpe pliée en quatre (dans l'assiette) */
  function crepePlate(c,x,y,l=0){ if(l>0) lueurMS(c,x,y,150,60,l); c.save(); c.fillStyle='#f6c66b'; c.strokeStyle='#c98a2b'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,120,30,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(201,138,43,.45)'; for(const [a,b] of [[-60,-6],[-10,6],[40,-8],[80,4]]){ c.beginPath(); c.ellipse(x+a,y+b,9,4,0,0,7); c.fill(); } c.restore(); }
  function crepePliee(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-30*s,95*s,80*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#f6c66b'; c.strokeStyle='#c98a2b'; c.lineWidth=5;
    c.beginPath(); c.moveTo(-70,20); c.lineTo(70,20); c.arc(-70,20,140,0,-Math.PI/2.6,true); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(201,138,43,.45)'; for(const [a,b] of [[-30,-10],[0,-40],[20,0],[-50,-50]]){ c.beginPath(); c.ellipse(a,b,8,4,0,0,7); c.fill(); } c.restore(); }
  function grandeAssiette(c,x,y,l=0){ if(l>0) lueurMS(c,x,y-40,200,110,l); c.save(); c.fillStyle='#fff'; c.strokeStyle='#7c95a5'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,175,52,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#e4f1f7'; c.strokeStyle='#9fc3d3'; c.beginPath(); c.ellipse(x,y-3,118,32,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* une cerise (avec sa queue) : (x, y) = le centre */
  function cerise(c,x,y,rr,l=0,queue=true){ if(l>0) lueurMS(c,x,y,rr*1.9,rr*1.9,l); c.save(); c.strokeStyle='#2f9e44'; c.lineWidth=Math.max(3,rr*.14); c.lineCap='round'; if(queue){ c.beginPath(); c.moveTo(x,y-rr*.8); c.quadraticCurveTo(x+rr*.3,y-rr*1.8,x+rr*.9,y-rr*2.1); c.stroke(); }
    c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=3; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-rr*.35,y-rr*.35,rr*.25,0,7); c.fill(); c.restore(); }
  /* une petite tête de doudou : ours ou lapin */
  function tete(c,x,y,ty){ const [P,B,V]=ty==='ours'?['#c98d55','#7a4a1e','#f3d9b8']:['#f5ede4','#9a8a78','#fff']; c.save(); c.fillStyle=P; c.strokeStyle=B; c.lineWidth=4;
    if(ty==='ours') for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*24,y-24,12,0,7); c.fill(); c.stroke(); } else for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*12,y-44,9,26,d*.15,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(x,y,32,28,0,0,7); c.fill(); c.stroke(); c.fillStyle=V; c.beginPath(); c.ellipse(x,y+9,13,10,0,0,7); c.fill(); c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*12,y-5,4.5,0,7); c.fill(); } c.beginPath(); c.arc(x,y+5,4,0,7); c.fill(); c.restore(); }
  /* un bol de cerises : n cerises en tas au-dessus du bord */
  /* relecture 4 : cerises plus petites et plus écartées, plus aucune ne touche sa voisine ; pas de queue sous une cerise du haut */
  const TAS={1:[[0,0]],2:[[-34,0],[34,0]],3:[[-64,0],[0,0],[64,0]],4:[[-64,0],[0,0],[64,0],[0,-60]],5:[[-64,0],[0,0],[64,0],[-32,-60],[32,-60]]};
  function bolCerises(c,x,y,n,l=0){ for(const [a,b] of TAS[n]) cerise(c,x+a,y-26+b,24,l,n<4||b<0);
    c.save(); c.fillStyle='#ffe8cc'; c.strokeStyle='#d9480f'; c.lineWidth=5; c.beginPath(); c.moveTo(x-120,y-12); c.quadraticCurveTo(x-108,y+66,x,y+68); c.quadraticCurveTo(x+108,y+66,x+120,y-12); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* une image : le cadre de couleur ; en haut, le bol de l'ours, en bas celui du lapin */
  function image(c,i,{lueur=0,pale=0,lg=[0,0]}={}){ const x=FX[i], y=FY, f=cc=>cc.roundRect(x-FW/2,y-FH/2,FW,FH,26);
    if(lueur>0){ lueurMS(c,x,y,FW*.75,FH*.65,lueur*.8); haloMS(c,f,lueur); } if(pale>0) lueurMS(c,x,y,FW*.7,FH*.6,pale*.7);
    c.save(); c.fillStyle='#fffdf7'; c.strokeStyle=FC[i]; c.lineWidth=16; c.beginPath(); f(c); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=4; c.setLineDash([12,10]); c.beginPath(); c.moveTo(x-FW/2+24,y); c.lineTo(x+FW/2-24,y); c.stroke(); c.restore();
    [['ours',-1],['lapin',1]].forEach(([ty,d],k)=>{ const yy=y+d*135; c.save(); c.translate(x-108,yy-82); c.scale(.85,.85); tete(c,0,0,ty); c.restore(); bolCerises(c,x+16,yy+42,FN[i][k],lg[k]); }); }
  const allume=(T,ti)=>T<ti-.1?0:Math.max(.4,lueurMA(T,ti-.1,ti+.8));

  function dessiner(T){ K.debut();
    if(T>=jeu){ const lp=luMS(T,tPareilJ-.3,tBye)*.7, za=entreE(T,tAss-.5,tAss+.1), zb=entreE(T,tBisc-.5,tBisc+.1);
      if(za>0){ fond.save(); fond.globalAlpha=za; for(const x of [250,830]) grandeAssiette(fond,x,880,lp*.6); fond.restore(); }
      for(let k=0;k<4&&zb>0;k++){ const tk=tUnPar+k*.5, u=entreE(T,tk-.15,tk+.35), p=k%2, src=[300+k*160,1012], dst=[[250,830][p]+(k<2?-72:72),850];
        const [x,y]=u>0?volMA(src,dst,u,140):src; fond.save(); fond.globalAlpha=zb; if(lp>0&&u>=1) lueurMS(fond,x,y,90,90,lp); fond.fillStyle='#e9b872'; fond.strokeStyle='#a0682e'; fond.lineWidth=6; fond.beginPath(); fond.arc(x,y,56,0,7); fond.fill(); fond.stroke();
          fond.fillStyle='#a0682e'; for(const [a,b] of [[-20,-14],[17,-20],[0,14],[22,17],[-22,20]]){ fond.beginPath(); fond.arc(x+a,y+b,6,0,7); fond.fill(); } fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ /* l'ours et le lapin, assis derrière leur assiette ; la pile de crêpes au milieu */
      const lD=k=>luMS(T,[tOurs0,tLapin0][k]-.3,[tOurs0,tLapin0][k]+1.2)*.8;
      doudouMA(fond,DX[0],TABLE+20,1.9,'ours',{lueur:lD(0)}); doudouMA(fond,DX[1],TABLE+20,1.9,'lapin',{lueur:lD(1)});
      for(const [x,y] of PL) grandeAssiette(fond,x,y);
      const vol=k=>entreE(T,tUne[k]-.15,tArr[k]+.15), partis=[0,1,2,3].filter(k=>vol(k)>0).length, lq=luMS(T,tQuatre0-.3,tQuatre0+1.4);
      fond.save(); fond.fillStyle='#fff'; fond.strokeStyle='#7c95a5'; fond.lineWidth=5; fond.beginPath(); fond.ellipse(PILE[0],PILE[1]+18,150,40,0,0,7); fond.fill(); fond.stroke(); fond.restore();
      for(let k=0;k<4-partis;k++) crepePlate(fond,PILE[0],PILE[1]-k*22,lq*.8);
      const lc=k=>{ const p=k%2; return Math.max(vol(k)>=1?luMS(T,tArr[k]+.1,tArr[k]+1.1)*.8:0,luMS(T,tDeux0-.3)*.85); };
      for(let k=0;k<4;k++){ const u=vol(k); if(u<=0) continue; const p=k%2, s=k>>1, dst=[PL[p][0]+(s?84:-84),PL[p][1]-14], src=[PILE[0],PILE[1]-(3-k)*22];
        if(u<1){ const [x,y]=volMA(src,dst,u,160); crepePlate(fond,x,y); } else crepePliee(fond,dst[0],dst[1],.74,lc(k)); }
      if(T<acc+4) ceintureMS(fond,540,240,.7);
      K.nuit(T); return; }
    const R=T>=r;
    /* relecture 4 : la fenêtre s'efface derrière une étagère murale ; les six cerises y sont posées (plus en l'air) */
    fond.save(); fond.fillStyle='#fff9db'; fond.fillRect(320,230,440,320); fond.strokeStyle='rgba(230,180,80,.35)'; fond.lineWidth=4;
    for(let x=360;x<=720;x+=90){ fond.beginPath(); fond.moveTo(x,230); fond.lineTo(x,550); fond.stroke(); } for(let y=270;y<=540;y+=90){ fond.beginPath(); fond.moveTo(320,y); fond.lineTo(760,y); fond.stroke(); }
    fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=6; for(const x of [120,940]){ fond.beginPath(); fond.moveTo(x-12,360); fond.lineTo(x+12,360); fond.lineTo(x,376); fond.closePath(); fond.fill(); fond.stroke(); }
    fond.beginPath(); fond.roundRect(50,338,980,24,8); fond.fill(); fond.stroke(); fond.restore();
    for(let k=0;k<6;k++){ const z=entreE(T,tCer-.6+k*.08,tCer-.1+k*.08); if(z>0){ fond.save(); fond.globalAlpha=z; cerise(fond,140+k*160,300,38,!R?luMS(T,tCer-.3,tCer+1.4)*.7:0); fond.restore(); } }
    [0,1,2].forEach(i=>{ let lueur=0, pale=0, lg=[0,0];
      if(!R){ pale=luMS(T,tImg-.4+i*.25,tPareilQ)*.8; if(T>=tPareilQ) pale=luMS(T,tMontre-.4)*.7; }
      else if(i===0){ lueur=luMS(T,tVerte-.3); lg=[luMS(T,tT1-.3,tPareilR+1)*.95,luMS(T,tT2-.3,tPareilR+1)*.95]; }
      image(fond,i,{lueur,pale,lg}); });
    K.nuit(T); }

  miniMSv(tDeux0+.8,'Une pour toi, une pour toi :<br><span style="color:#e8590c">pareil pour chacun</span> !',{y:215,fs:62,x:60,w:960});
  const f=K.film({ titre:'Les crêpes des doudous', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q){ const k=tUne.findIndex((t,i)=>T>=t-.3&&T<tArr[i]+.4); k>=0?g.donne():T<tUne[0]?g.montre():g.fier(); }
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
