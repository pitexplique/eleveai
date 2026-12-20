/* MOYENNE SECTION, SHORT 13 « Les biscuits » (ms_comparer_meme), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §4.
   Quatre biscuits en pile, puis étalés : toujours quatre. Question : les 4 biscuits de Ti Margo en haut ; assiettes verte (3 gros écartés)
   à gauche, ROSE (4 petits serrés) au milieu, bleue (5 petits) à droite → la rose. 12 s de silence. */
FILMS['meme']=function(outils){
  const TABLE=920, EX=[150,410,670,930], AX=[180,540,900], AY=840, ASS={vert:['#d3f9d8','#2b8a3e'],rose:['#ffdeeb','#c2255c'],bleu:['#d0ebff','#1864ab']};
  const SUR=[[[-80,-55,58],[80,-55,58],[0,80,58]],[[-40,-40,33],[40,-40,33],[-40,40,33],[40,40,33]],[[-88,-88,33],[88,-88,33],[0,0,33],[-88,88,33],[88,88,33]]];
  const DUR={'00-accroche':16.188,'01-question':12.13,'01b-reponse':18.111,'02-jeu':15.416};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tBisc=m0('biscuits',1), tQuatre0=m0('quatre',1), tPile=m0('pile'), tPose=m0('pose'), tEcartes=m0('ecartes'), tPlus=m0('plus'), tRecompte=m0('recompte'), tToujours=m0('toujours');
  const mq=m('01-question'), tQuatreQ=mq('quatre'), tChaque=mq('chaque'), tMemeQ=mq('meme'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tRose=mr('rose'), cR=[mr('un',1),mr('encore',1),mr('encore',2),mr('encore',3)], tMemeR=mr('meme');
  const mj=m('02-jeu'), tPileJ=mj('pile'), tPoseJ=mj('poseles'), tReJ=mj('recompte'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) c.fillRect(x,0,52,TABLE);
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=7; c.beginPath(); c.roundRect(640,120,330,230,14); c.fill(); c.stroke(); c.fillStyle='#bfe6fb'; c.fillRect(660,140,290,190); nuageMS(c,800,220,.45); c.restore();
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(0,TABLE,1080,44,8); c.fill(); c.stroke();
    const g=c.createLinearGradient(0,TABLE+44,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); c.fillStyle=g; c.fillRect(0,TABLE+44,1080,1920); }

  /* un biscuit rond, posé à plat : (x, y) = le dessous ; rx = son rayon */
  function biscuit(c,x,y,rx,l=0){ const ry=rx*.36, e=rx*.24; if(l>0) lueurMS(c,x,y-e,rx*1.6,rx*.9,l);
    c.save(); c.fillStyle='#c97c2e'; c.strokeStyle='#7a4410'; c.lineWidth=Math.max(3,rx*.07); c.beginPath(); c.ellipse(x,y-ry,rx,ry,0,0,Math.PI); c.lineTo(x-rx,y-ry-e); c.ellipse(x,y-ry-e,rx,ry,0,Math.PI,0,true); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e8a55a'; c.beginPath(); c.ellipse(x,y-ry-e,rx,ry,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#5c3317'; for(const [a,b] of [[-.45,-.2],[.15,-.35],[.45,.15],[-.15,.3],[.0,0]]){ c.beginPath(); c.ellipse(x+a*rx,y-ry-e+b*ry,rx*.08,rx*.05,0,0,7); c.fill(); } c.restore(); }
  /* (question) la table vue d'en haut : une assiette ronde, des biscuits ronds vus de dessus */
  function assiette(c,i,{lueur=0,pale=0}={}){ const x=AX[i], [cl,cf]=Object.values(ASS)[i], ch=cc=>cc.arc(x,AY,168,0,7);
    haloMS(c,ch,lueur); haloMS(c,ch,pale,{pale:true}); c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=8; c.beginPath(); ch(c); c.fill(); c.stroke();
    c.globalAlpha=.6; c.lineWidth=5; c.beginPath(); c.arc(x,AY,128,0,7); c.stroke(); c.restore(); }
  function biscuitHaut(c,x,y,r,l=0){ if(l>0) lueurMS(c,x,y,r*1.7,r*1.7,l); c.save(); c.fillStyle='#e8a55a'; c.strokeStyle='#7a4410'; c.lineWidth=Math.max(4,r*.09); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(122,68,16,.35)'; c.beginPath(); c.arc(x,y,r*.82,0,7); c.stroke(); c.fillStyle='#5c3317'; for(const [a,b] of [[-.4,-.3],[.25,-.4],[.45,.2],[-.2,.35],[0,0],[-.5,.15]]){ c.beginPath(); c.arc(x+a*r,y+b*r,r*.09,0,7); c.fill(); } c.restore(); }
  /* un livre à plat (pour le jeu) : (x, y) = le dessous */
  function livre(c,x,y,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.beginPath(); c.roundRect(x-105,y-44,210,44,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-94,y-34,188,10); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const u=douxE(entreE(T,tPoseJ-.2,tPoseJ+1)), col=['#e03131','#1c7ed6','#2f9e44','#f08c00'];
      for(let k=0;k<4;k++){ const z=entreE(T,tPileJ-.4+k*.15,tPileJ+k*.15); if(z<=0) continue; const x0=540, y0=TABLE-k*46, x1=[150,410,670,930][k], y1=TABLE;
        fond.save(); fond.globalAlpha=z; livre(fond,x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*80,col[k]); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ /* la pile de quatre, puis étalés sur la table */
      const u=douxE(entreE(T,tPose-.2,tEcartes+.3)), z=entreE(T,tBisc-.5,tBisc+.2);
      for(let k=0;k<4;k++){ if(z<=0) break; const x=540+(EX[k]-540)*u, y=(TABLE-k*24)+k*24*u-Math.sin(Math.PI*u)*60*(k>0);
        const l=u<.5?luMS(T,tQuatre0-.3,tPose-.3)*.6:Math.max(lueurMA(T,tRecompte+.4+k*.28,tToujours-.2),luMS(T,tToujours-.3)*.7);
        fond.save(); fond.globalAlpha=z; biscuit(fond,x,y,100,l); fond.restore(); }
      if(T<tBisc+2) ceintureMS(fond,540,300,.7);
      K.nuit(T); return; }
    /* question : les 4 biscuits de Ti Margo sur leur planche, en haut ; les trois assiettes */
    const R=T>=r; fond.save(); fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(-10,620,1100,440,20); fond.fill(); fond.stroke();
    fond.fillStyle='#e9c07a'; fond.beginPath(); fond.roundRect(110,330,860,200,30); fond.fill(); fond.stroke(); fond.restore();
    for(let k=0;k<4;k++) biscuitHaut(fond,225+k*210,430,74,!R?luMS(T,tQuatreQ-.3,tChaque)*.7:luMS(T,tMemeR-.3)*.5);
    AX.forEach((x,i)=>{ const pa=!R?luMS(T,tChaque-.3+i*.3,tChaque+.9+i*.3)*.7+luMS(T,tMemeQ-.3)*.6:0, lu=R&&i===1?luMS(T,tRose-.3):0; assiette(fond,i,{lueur:lu,pale:pa});
      SUR[i].forEach(([dx,dy,rr],k)=>biscuitHaut(fond,x+dx,AY+dy,rr,R&&i===1?Math.max(T>=cR[k]-.1?(lueurMA(T,cR[k]-.1,cR[k]+.7)||.35):0,luMS(T,tMemeR-.3)*.7):0)); });
    K.nuit(T); }

  miniMSv(tToujours+.6,'Étalés :<br><span style="color:#e8590c">toujours quatre</span> !',{y:220,fs:82,x:90,w:900});
  const f=K.film({ titre:'Les biscuits', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(T>=jeu?540:420,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tQuatre0-.3?g.ouvre():(T<tPose-.3?g.montre():(T<tPlus-.3?g.donne():(T<tRecompte?g.reflechit():(T<tToujours-.3?g.regarde():g.fier()))));
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tMemeR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
