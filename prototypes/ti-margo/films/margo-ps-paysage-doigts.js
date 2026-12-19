/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 07 : « Les citrouilles » (micro ps_quantite_doigts), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§5). Un doigt levé pour chaque objet. Mot nouveau : je lève.
   Question : un doigt pour chaque arrosoir, quelle main ? → la carte BLEUE, à gauche (trois doigts). 12 s de silence.
   Doigts : le pouce, puis l'index, puis le majeur (convention de mainDoigtsMA, celle de la GS et de la MS).
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

FILMS['doigts']=function(outils){
  const DUR={'00-accroche':6.657,'01-un-doigt':7.49,'02-deux-doigts':10.412,'03-question':11.503,'03b-reponse':17.293,'04-jeu':11.458};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {FIN,fond,dev,m}=K, [acc,un,deu,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tRam=m0('ramasse');
  const m1=m('01-un-doigt'), tC1=m1('citrouille',1), tLeve1=m1('lève'), tU2=m1('Une',2), tD1=m1('doigt',2);
  const m2=m('02-deux-doigts'), tC2=m2('citrouille',1), tLeve2=m2('lève'), tDeuxC=m2('Deux'), tDeuxD=m2('deux',2), tPour=m2('Un'), tChaque=m2('chaque');
  const mq=m('03-question'), tVoici=mq('Voici'), tPot=mq('potager'), tQuelle=mq('Quelle');
  const mr=m('03b-reponse'), tA=[1,2,3].map(k=>mr('arrosoir',k)), tD=[1,2,3].map(k=>mr('doigt',k)), tTA=mr('arrosoirs'), tTD=mr('doigts'), tCarte=mr('carte'), tBleue=mr('bleue');
  const mj=m('04-jeu'), tPom=mj('pommes'), tLeves=mj('lèves'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#bfe3f5'); g.addColorStop(1,'#eaf6fb'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(1080,120,70,0,7); c.fill(); nuagePS(c,520,150,1.2,'#f6fbfd'); nuagePS(c,1440,120,1.3,'#eef6fa');
    /* la haie et la cabane du jardin, au fond */
    c.fillStyle='#74b86a'; for(let x=-40;x<1980;x+=110){ c.beginPath(); c.arc(x,600,90,0,7); c.fill(); }
    c.fillStyle='#c98b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(40,640); c.lineTo(40,420); c.lineTo(190,330); c.lineTo(340,420); c.lineTo(340,640); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(150,500,80,140,[8,8,0,0]); c.fill();
    /* la terre du potager, en rangs */
    g=c.createLinearGradient(0,640,0,1080); g.addColorStop(0,'#a9764b'); g.addColorStop(1,'#8b5e3c'); c.fillStyle=g; c.fillRect(0,640,1920,440);
    c.fillStyle='rgba(255,255,255,.08)'; for(let y=670;y<1080;y+=70){ c.beginPath(); c.ellipse(960,y,1100,14,0,0,7); c.fill(); }
    c.fillStyle='#5fa84f'; for(let k=0;k<22;k++){ const x=(k*263)%1920, y=690+(k*53)%120; c.beginPath(); c.ellipse(x-14,y,22,11,-.5,0,7); c.ellipse(x+14,y,22,11,.5,0,7); c.fill(); } }

  /* une grosse citrouille : (x, yBas) ; s = 1 → 240 px de large */
  function citrouillePS(c,x,yBas,s=1,l=0){ lueurPS(c,x,yBas-80*s,190*s,150*s,l); ombrePS(c,x,yBas,130*s,20*s,.3); c.save(); c.translate(x,yBas-80*s); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=6;
    for(const [dx,rx] of [[-70,62],[70,62],[-34,66],[34,66],[0,64]]){ c.beginPath(); c.ellipse(dx,0,rx,80,0,0,7); c.fill(); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-30,-36,16,30,-.3,0,7); c.fill();
    c.fillStyle='#5c940d'; c.strokeStyle='#2b5d08'; c.beginPath(); c.roundRect(-12,-110,24,40,8); c.fill(); c.stroke();
    c.strokeStyle='#5c940d'; c.lineWidth=5; c.beginPath(); c.moveTo(10,-100); c.bezierCurveTo(50,-130,60,-90,40,-80); c.stroke(); c.restore(); }
  /* la brouette vide, la roue à gauche ; dedans = ce qui y est posé, dessiné avant la caisse */
  function brouettePS(c,x,yBas,dedans){ ombrePS(c,x,yBas,250,28,.3); c.lineJoin='round';
    c.strokeStyle='#495057'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x+130,yBas-130); c.lineTo(x+270,yBas-180); c.moveTo(x+120,yBas-118); c.lineTo(x+120,yBas-6); c.stroke();
    dedans(); c.fillStyle='#fab005'; c.strokeStyle='#b07a00'; c.lineWidth=8; c.beginPath(); c.moveTo(x-235,yBas-290); c.lineTo(x+235,yBas-290); c.lineTo(x+175,yBas-110); c.lineTo(x-165,yBas-110); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x-185,yBas-266,360,22);
    c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.arc(x-150,yBas-62,62,0,7); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x-150,yBas-62,20,0,7); c.fill(); }
  /* un arrosoir vert : (x, yBas) */
  function arrosoirPS(c,x,yBas,l=0,z=1){ if(z<=0) return; const k=douxE(Math.min(1,z)); lueurPS(c,x,yBas-130,200,170,l); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(x,yBas-120*(1-k)); c.lineJoin='round';
    ombrePS(c,0,0,140,18,.3); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=7;
    c.beginPath(); c.moveTo(70,-120); c.lineTo(190,-230); c.lineTo(205,-215); c.lineTo(90,-80); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(198,-232,30,14,-.8,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-95,-210); c.lineTo(95,-210); c.lineTo(105,0); c.lineTo(-105,0); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=14; c.strokeStyle='#2b8a3e'; c.beginPath(); c.arc(-10,-210,70,Math.PI,0); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-70,-190,26,160); c.restore(); }
  /* une grande carte avec une main ; dl = la lumière de chaque doigt levé (pouce, index, majeur) */
  const WC=300, HC=430, carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34), BOUT=[[-72,-63],[-46,-121],[-16,-142]];
  function cartePS(c,x,y,coul,bord,n,z,dl=[],s=2.2){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const hx=x+42, hy=y+HC/2-78; dl.forEach((l,i)=>i<n&&lueurPS(c,hx+BOUT[i][0]*s,hy+BOUT[i][1]*s,58,58,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }
  /* une pomme rouge (le jeu) */
  function pommePS(c,x,yBas,l,z){ if(z<=0) return; const k=douxE(Math.min(1,z)), r=110; lueurPS(c,x,yBas-r,r*1.8,r*1.7,l); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(x,yBas-r-140*(1-k));
    ombrePS(c,0,r,r,16,.3); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-r*.7); c.bezierCurveTo(r*1.2,-r*1.2,r*1.2,r,0,r*.95); c.bezierCurveTo(-r*1.2,r,-r*1.2,-r*1.2,0,-r*.7); c.fill(); c.stroke();
    c.strokeStyle='#6b4423'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-r*.7); c.lineTo(8,-r*1.05); c.stroke(); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(40,-r*.98,30,14,-.4,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-r*.4,-r*.25,14,26,-.3,0,7); c.fill(); c.restore(); }

  /* le chapeau de paille de Ti Margo, en 3D */
  const cha=new THREE.Group(); cha.position.set(0,.5,-.04); cha.rotation.set(-.1,0,.06); tete.add(cha);
  const TRC=contour(.014,0x9c6b1e); piece(cha,new THREE.CylinderGeometry(.82,.82,.05,40),toon(0xf2cf74),[0,0,0],TRC); piece(cha,new THREE.CylinderGeometry(.4,.45,.34,32),toon(0xf2cf74),[0,.18,0],TRC);
  piece(cha,new THREE.CylinderGeometry(.455,.455,.09,32),toon(0xe03131),[0,.06,0],TRC);

  const BR=[960,990], GC=[[1430,985],[1740,985]], DANS=[[BR[0]-95,BR[1]-215],[BR[0]+100,BR[1]-215]], CM=[1640,330];
  const ARR=[860,1210,1560], YA=500, QB=[1035,820], QJ=[1435,820];
  function dessiner(T){ K.debut();
    if(T>=jeu){ const lp=luPS(T,tLeves-.1); pommePS(fond,1000,980,Math.max(luPS(T,tPom-.2,tLeves-.3),lp),entreE(T,tPom-1,tPom-.4)); pommePS(fond,1290,980,Math.max(luPS(T,tPom-.2,tLeves-.3),lp),entreE(T,tPom-.8,tPom-.2));
      cartePS(fond,1650,560,'#fff3bf','#e0a800',2,entreE(T,tLeves-.6,tLeves),[lp,lp]); }
    else if(T>=q){ const enR=T>=r, zc=entreE(T,tQuelle-.5,tQuelle+.2);
      ARR.forEach((x,i)=>arrosoirPS(fond,x,YA,enR?Math.max(luPS(T,tA[i]-.15,tA[i]+1.1),luPS(T,tTA-.1,tTD+.6)):0,entreE(T,tVoici-.4+i*.35,tVoici+.2+i*.35)));
      haloPS(fond,carteTrace(...QB),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(...QJ),enR?luPS(T,tBleue+.3):0,{pale:true});
      cartePS(fond,...QB,'#74c0fc','#1864ab',3,zc,enR?tD.map(t=>Math.max(luPS(T,t-.15,t+1.1),luPS(T,tTD-.1))):[]); cartePS(fond,...QJ,'#ffe066','#e0a800',2,zc); }
    else { const p1=entreE(T,tC1-.3,tC1+.6), p2=entreE(T,tC2-.3,tC2+.6), dans=T>=un;
      const lc1=Math.max(luPS(T,tU2-.1,tD1+.6),luPS(T,tDeuxC-.1,tPour-.3),luPS(T,tPour-.1,tChaque-.3)), lc2=Math.max(luPS(T,tDeuxC-.1,tPour-.3),luPS(T,tChaque-.1));
      const ld1=Math.max(luPS(T,tD1-.4,tD1+.8),luPS(T,tDeuxD-.1,tPour-.3),luPS(T,tPour+.1,tChaque-.3)), ld2=Math.max(luPS(T,tLeve2+.3,tLeve2+1.4),luPS(T,tDeuxD-.1,tPour-.3),luPS(T,tChaque+.1));
      const pos=(i,u)=>u<=0?GC[i]:u>=1?[DANS[i][0],BR[1]-232]:sautE(GC[i],[DANS[i][0],BR[1]-232],douxE(u),220);
      const enB=[dans&&p1>=1,deu<=T&&p2>=1];
      brouettePS(fond,...BR,()=>{ [0,1].forEach(i=>{ if(enB[i]) citrouillePS(fond,...pos(i,1),.85,i?lc2:lc1); }); });
      [0,1].forEach(i=>{ const u=i?(T>=deu?p2:0):(dans?p1:0); if(!enB[i]) citrouillePS(fond,...pos(i,u),u>0?.85+.15*(1-u):1,0); });
      if(T>=tLeve1-.4){ const n=T>=tLeve2+.2?2:1; cartePS(fond,...CM,'#ffffff','#868e96',n,entreE(T,tLeve1-.4,tLeve1+.2),[ld1,ld2]); } }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(tChaque+.3,'Un doigt pour<br>chaque <span style="color:#d9480f">citrouille</span> !',{y:22,fs:70,x:620,w:840});
  const f=K.film({ titre:'Les citrouilles', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(300); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<un) T>=tRam?g.regarde():g.montre();
      else if(T<q) (T>=tC1-.4&&T<tC1+.6)||(T>=tC2-.4&&T<tC2+.6)?g.donne():(T>=tDeuxC&&T<tDeuxC+1.5)?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tCarte?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
