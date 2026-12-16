/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 03 : « Les feuilles du parc » (micro ps_comparer_plus_moins), 16/12/2026.
   Beaucoup, pas beaucoup ; où y en a-t-il plus ? On voit, on ne compte pas : aucun nombre n'est dit. Un seul décor : le parc en automne.
   Question : où y a-t-il plus de pommes de pin ? → la couverture ROUGE, à DROITE (six contre deux, toutes de la même taille).
   ============================================================ */
FILMS['plus']=function(outils){
  const DUR={'00-accroche':7.13,'01-beaucoup':8.489,'02-plus':5.967,'03-question':13.029,'03b-reponse':12.298,'04-jeu':12.04};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor}), {fond,dev,m}=K, [acc,bea,plu,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tEng0=m0('Engel'), tRam=m0('ramasse');
  const m1=m('01-beaucoup'), tTas=m1('tas'), tBea=m1('beaucoup'), tEngQ=m1('Engel'), tEng1=m1('Engel',2);
  const m2=m('02-plus'), tPlus2=m2('plus');
  const mq=m('03-question'), tVoici=mq('Voici'), tBleu=mq('Sur'), tRouge=mq('sur',2), tMontre=mq('Montre');
  const mr=m('03b-reponse'), tR=mr('Sur'), tPlusR=mr('plus'), tB=mr('Sur',2);
  const mj=m('04-jeu'), tJ=mj('fais'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#bfe3f7'); g.addColorStop(1,'#fdf3df'); c.fillStyle=g; c.fillRect(0,0,1920,1080); nuagePS(c,760,130,1.3); nuagePS(c,1120,215,.85);
    for(const [x,y,rx,ry,k] of [[300,760,620,210,'#e7c27a'],[1150,770,760,170,'#dcae62'],[1800,770,520,230,'#e7c27a']]){ c.fillStyle=k; c.beginPath(); c.ellipse(x,y,rx,ry,0,Math.PI,0); c.fill(); }
    for(const [x,y,s,k] of [[560,690,.5,'#d9822b'],[700,700,.42,'#c9a227'],[1010,690,.46,'#c8552d'],[60,700,.6,'#c9a227']]){ c.fillStyle='#7c5230'; c.fillRect(x-12*s,y-40*s,24*s,130*s); c.fillStyle=k; for(const [dx,dy,r] of [[0,-150,110],[-80,-90,80],[80,-90,80]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } }
    g=c.createLinearGradient(0,740,0,1080); g.addColorStop(0,'#b9cf74'); g.addColorStop(1,'#93b552'); c.fillStyle=g; c.fillRect(0,748,1920,332);
    c.strokeStyle='rgba(84,116,40,.35)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<30;k++){ const x=40+(k*263)%1860, y=790+(k*71)%270; c.beginPath(); c.moveTo(x-9,y-16); c.lineTo(x,y); c.lineTo(x+10,y-18); c.stroke(); }
    /* le grand arbre d'automne, à droite */
    c.fillStyle='#8a5a34'; c.strokeStyle='#5f3b1f'; c.lineWidth=7; c.beginPath(); c.moveTo(1600,800); c.bezierCurveTo(1650,700,1640,560,1622,420); c.lineTo(1740,420); c.bezierCurveTo(1724,560,1724,700,1790,800); c.closePath(); c.fill(); c.stroke();
    const B=[[1680,150,190],[1500,220,150],[1860,220,160],[1570,330,130],[1800,350,140],[1690,310,150]]; c.fillStyle='#b5651d'; for(const [x,y,r] of B){ c.beginPath(); c.arc(x,y,r+8,0,7); c.fill(); } c.fillStyle='#e8842c'; for(const [x,y,r] of B){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#f3a83c'; for(const [x,y,r] of [[1620,110,84],[1470,190,62],[1840,180,74],[1740,290,66],[1580,310,50]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#d4552b'; for(const [x,y,r] of [[1720,90,40],[1880,270,44],[1520,270,36],[1660,380,38]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }

  /* une feuille d'automne : (x, y) le centre ; toutes la même taille */
  const COL=['#e03e2f','#f08c2e','#f2b632'];
  function feuillePS(c,x,y,k,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle=COL[k%3]; c.strokeStyle='#7a3a14'; c.lineWidth=4.5; c.lineJoin='round'; c.lineCap='round';
    c.beginPath(); c.moveTo(-58,0); c.bezierCurveTo(-34,-50,30,-48,70,0); c.bezierCurveTo(30,48,-34,50,-58,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-84,0); c.lineTo(48,0); c.moveTo(-24,0); c.lineTo(-4,-22); c.moveTo(-24,0); c.lineTo(-4,22); c.moveTo(10,0); c.lineTo(28,-17); c.moveTo(10,0); c.lineTo(28,17); c.stroke(); c.restore(); }
  /* le grand tas : huit feuilles, toutes visibles ; le petit : deux feuilles */
  const TAS=[[600,950,-.3],[738,972,.25],[880,958,-.2],[1010,966,.35],[668,866,.5],[812,872,-.45],[946,872,.2],[806,782,-.15]], PEU=[[1225,958,-.25],[1418,968,.3]];
  const tas=(c,L,d=0)=>L.forEach(([x,y,a],i)=>feuillePS(c,x,y,i+d,a));
  /* une couverture posée sur l'herbe : (x, y) = le centre */
  const couvTrace=(x,y)=>c=>{ c.moveTo(x-236,y-230); c.lineTo(x+236,y-230); c.lineTo(x+298,y+165); c.lineTo(x-298,y+165); c.closePath(); };
  function couverturePS(c,x,y,k,t,f){ ombrePS(c,x,y+165,360,40,.25); c.fillStyle=k; c.strokeStyle=t; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); couvTrace(x,y)(c); c.fill(); c.stroke();
    c.strokeStyle=f; c.lineWidth=12; c.beginPath(); c.moveTo(x-211,y-204); c.lineTo(x+211,y-204); c.lineTo(x+262,y+139); c.lineTo(x-262,y+139); c.closePath(); c.stroke();
    c.strokeStyle=t; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<=14;i++){ const xx=x-290+i*580/14; c.beginPath(); c.moveTo(xx,y+168); c.lineTo(xx-2,y+186); c.stroke(); } }
  const BG=[930,820], BD=[1578,820], P2=[[-105,-50,.2],[105,-10,-.25]], P6=[[-150,-108,.2],[2,-122,-.15],[148,-104,.2],[-165,64,-.2],[5,54,.25],[172,66,-.2]];
  const pins=(c,[x,y],L)=>L.forEach(([dx,dy,a])=>{ ombrePS(c,x+dx,y+dy+68,58,14,.3); pommePinCo8E(c,x+dx,y+dy,78,a); });
  /* une pomme de pin (dessin de margo-ent-ce1-comparer.js, copié) */
  function pommePinCo8E(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#8b5a2b'; c.strokeStyle='#4f3013'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,r*.68,r,0,0,7); c.fill(); c.stroke();
    c.save(); c.clip(); for(let j=-2;j<=3;j++) for(let i=-2;i<=2;i++){ const px=(i+(j%2?.5:0))*r*.42, py=j*r*.34; c.fillStyle='#b07a45'; c.strokeStyle='#5c3a1a'; c.lineWidth=3; c.beginPath(); c.ellipse(px,py,r*.2,r*.17,0,0,Math.PI); c.fill(); c.stroke(); } c.restore(); c.restore(); }
  /* un cube de bois : (x, yBas) */
  function cubePS(c,x,yBas,k){ const [a,b,t]=[['#e8604c','#b73f2e','#f58b7a'],['#4c9be8','#2a6db5','#85bdf3'],['#f2b632','#c18a15','#f9d271'],['#66b957','#3f8a33','#95d489']][k%4], s=104, d=30; c.lineJoin='round'; c.strokeStyle='#3d3a36'; c.lineWidth=5;
    c.fillStyle=a; c.beginPath(); c.rect(x-s/2,yBas-s,s,s); c.fill(); c.stroke(); c.fillStyle=t; c.beginPath(); c.moveTo(x-s/2,yBas-s); c.lineTo(x-s/2+d,yBas-s-d); c.lineTo(x+s/2+d,yBas-s-d); c.lineTo(x+s/2,yBas-s); c.closePath(); c.fill(); c.stroke(); c.fillStyle=b; c.beginPath(); c.moveTo(x+s/2,yBas-s); c.lineTo(x+s/2+d,yBas-s-d); c.lineTo(x+s/2+d,yBas-d); c.lineTo(x+s/2,yBas); c.closePath(); c.fill(); c.stroke(); }
  const engel=creerEngel();

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=luPS(T,tJ,1e9,.6); if(z>0){ fond.save(); fond.globalAlpha=z; ombrePS(fond,880,952,300,36,.3); ombrePS(fond,1500,952,170,28,.3);
        [[690,950,0],[812,950,1],[934,950,2],[1056,950,3],[751,846,3],[873,846,0],[995,846,1],[873,742,2]].forEach(a=>cubePS(fond,...a)); [[1430,950,1],[1560,950,2]].forEach(a=>cubePS(fond,...a)); fond.restore(); } }
    else if(T>=q){ const enR=T>=r; haloPS(fond,couvTrace(...BD),enR?luPS(T,tR):0); haloPS(fond,couvTrace(...BG),enR?luPS(T,tB):0,{pale:true});
      if(!enR){ haloPS(fond,couvTrace(...BG),luPS(T,tBleu,tRouge-.4,.3),{pale:true}); haloPS(fond,couvTrace(...BD),luPS(T,tRouge,tMontre-.5,.3),{pale:true}); }
      couverturePS(fond,...BG,'#4c9be8','#2360a0','#a9d1f7'); couverturePS(fond,...BD,'#e25548','#98281e','#f6aca4'); pins(fond,BG,P2); pins(fond,BD,P6); }
    else { const l2=T>=plu?luPS(T,tPlus2):0, l1=T<plu&&T>=bea?luPS(T,tBea,tEngQ):0; ombrePS(fond,806,1010,330,44,.22);
      if(T>=bea){ lueurPS(fond,806,880,400,260,Math.max(l1,l2)); tas(fond,TAS); ombrePS(fond,1322,1000,190,24,.22); if(T<plu) lueurPS(fond,1322,960,270,130,luPS(T,tEng1)*.8); tas(fond,PEU,1); }
      else { /* les feuilles tombent doucement de l'arbre ; quelques-unes par terre */
        tas(fond,TAS.slice(0,4)); tas(fond,PEU,1);
        for(let k=0;k<6;k++){ const u=((T*.11+k*.171)%1), x=1420+k*86-u*260+Math.sin(T*1.3+k*2)*36, y=330+u*600; fond.save(); fond.globalAlpha=Math.min(1,u*8,(1-u)*8); feuillePS(fond,x-(k%3)*210,y,k,Math.sin(T*1.1+k)*.8,.62); fond.restore(); } } }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1030,96,1);
    K.nuit(T); }

  miniPS(r-2,'Où y en a-t-il <span style="color:#d9480f">plus</span> ?');
  return K.film({ titre:'Les feuilles du parc', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); scene.x=X_PS(270); scene.ry=.18; dessiner(T);
      const E=engel.pose; engel.racine.visible=T<q; E.taille=.82; E.x=X_PS(1640); E.ry=-.3; E.regY=-.2;
      if(T>=tEng0&&T<tRam) E.salut=luPS(T,tEng0-.1,tRam-.5,.3); if(T>=tEng1&&T<plu){ E.montre=luPS(T,tEng1,plu-.6); E.regX=.2; } if(T>=plu) E.content=luPS(T,tPlus2); engel.maj(T);
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<bea) g.ouvre(); else if(T<tEngQ-.2) T<tBea?g.montre():g.ouvre(); else if(T<plu) g.regarde(); else if(T<q) T<tPlus2?g.montre():g.fier();
      else if(T<r) T<tVoici?g.ouvre():T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tR?g.ouvre():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.montre(); } });
};
