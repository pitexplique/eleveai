/* MOYENNE SECTION, SHORT 41 « En vacances à La Réunion » (ms_temps_saisons), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §9.
   Le film réunionnais de la MS : la case créole colorée, son jardin, la montagne derrière. L'hiver : pas de neige, il fait frais, un nuage
   sur la montagne, Ti Margo en pull. L'été : le grand soleil, Ti Margo en maillot, une grappe de letchis à la main.
   Question (à la plage, il fait très chaud) : manteau et bonnet, maillot et chapeau, pull et pantalon → le maillot, au milieu. 12 s de silence. */
FILMS['saisons']=function(outils){
  const CX=[190,540,890], CY=790,  /* relecture 4 : cartes plus haut (le chapeau ne les touche plus) */ CW=320, CH=430;
  const DUR={'00-accroche':14.952,'01-question':11.173,'01b-reponse':10.727,'02-jeu':13.826};
  const K=kitMSv(outils,DUR,{decor:c=>{}}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tReu=a0('reunion'), tIci=a0('ici'), tNeige=a0('neige'), tFrais=a0('frais'), tPull=a0('pull'), tEte=a0('lete'), tChaud0=a0('chaud');
  const mq=m('01-question'), tEteQ=mq('lete'), tPlage=mq('plage'), tMets=mq('mets');
  const mr=m('01b-reponse'), tMaillot=mr('maillot'), tChap=mr('chapeau'), tMant=mr('manteau'), tFroidR=mr('froid');
  const mj=m('02-jeu'), tChaudJ=mj('chaud'), tFroidJ=mj('froid'), tBye=mj('bientot');

  /* ---------- les habits 3D de Ti Margo ---------- */
  const grp=p=>{ const g=new THREE.Group(); p.add(g); g.visible=false; return g; };
  const pull=grp(tronc); piece(pull,new THREE.SphereGeometry(1,32,24,0,Math.PI*2,0,Math.acos((.09-.54)/.7)).scale(.4,.7,.31),toon(0x7950f2),[0,.54,0]); /* relecture 9 : le pull s'arrête net à l'ourlet, plus de pointe violette dessous */ for(const y of [.1,.98]) piece(pull,new THREE.TorusGeometry(.33,.04,8,30).rotateX(Math.PI/2).scale(1.12,1,.82),toon(0x9775fa),[0,y,0],CONTOUR_FIN);
  const maillot=grp(tronc); piece(maillot,ell(.385,.24,.295),toon(0xff6b6b),[0,.0,0]);
  const chapeau=grp(tete); { const b=new THREE.Group(); b.position.set(0,.66,-.2); b.rotation.x=-.22; b.scale.setScalar(1.2); chapeau.add(b);
    piece(b,new THREE.CylinderGeometry(.82,.82,.03,40),toon(0xf3d36b)); piece(b,new THREE.CylinderGeometry(.36,.42,.28,32),toon(0xf3d36b),[0,.15,0]); piece(b,new THREE.CylinderGeometry(.425,.43,.08,32),toon(0xe03131),[0,.06,0],null); }
  const MANCHE=toon(0x7950f2), manches=[brasG,brasD].map(t=>({t,m:racine.children.find(x=>x.geometry===t.geo)}));
  const ventre=tronc.children.filter(o=>o.material===C.jaune), plis=tronc.children.filter(o=>o.geometry&&o.geometry.type==='TorusGeometry'&&o.material.color&&o.material.color.getHex()===0xb9a93a);  /* relecture 7 : le pull couvre aussi le ventre */
  function habille(p,ma,ch){ ventre.forEach(o=>o.visible=!p); plis.forEach(o=>o.visible=!p); pull.visible=p; maillot.visible=ma; chapeau.visible=ch; for(const {t,m} of manches){ if(m) m.material=p?MANCHE:C.vert; t.taches.forEach(o=>o.m.visible=!p); } }

  /* ---------- la case créole et son jardin ; f = l'été (0 → 1), h = l'hiver frais (0 → 1) ---------- */
  function jardin(c,h,e){ const ciel=h>0?['#b8c7d3','#e3eaef']:['#4dabf7','#d0ebff']; const g=c.createLinearGradient(0,0,0,900); g.addColorStop(0,ciel[0]); g.addColorStop(1,ciel[1]); c.fillStyle=g; c.fillRect(0,0,1080,1200);
    if(e>0){ c.save(); c.globalAlpha=e; c.fillStyle='#ffe066'; c.beginPath(); c.arc(860,330,120,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(860,330,88,0,7); c.fill(); c.restore(); }
    /* la montagne : deux pitons verts */
    c.lineJoin='round'; c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(-40,900); c.lineTo(200,420); c.lineTo(300,470); c.lineTo(420,300); c.lineTo(560,520); c.lineTo(680,440); c.lineTo(900,620); c.lineTo(1120,560); c.lineTo(1120,900); c.closePath(); c.fill();
    c.fillStyle='#37b24d'; c.beginPath(); c.moveTo(-40,900); c.lineTo(120,640); c.lineTo(260,720); c.lineTo(420,560); c.lineTo(600,760); c.lineTo(800,680); c.lineTo(1120,800); c.lineTo(1120,900); c.closePath(); c.fill();
    c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=8; for(const [a,b,x,y] of [[420,300,380,520],[420,300,470,470],[200,420,170,560]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(x,y); c.stroke(); }
    if(h>0){ c.save(); c.globalAlpha=h; nuageMS(c,380,330,1.5,'#f1f3f5'); nuageMS(c,700,420,1.1,'#e9ecef'); c.restore(); }
    else nuageMS(c,240,250,.8);
    c.fillStyle='#69db7c'; c.fillRect(0,1080,1080,840); c.fillStyle='#51cf66'; c.fillRect(0,1500,1080,420);
    /* le bananier à gauche, l'hibiscus à droite */
    c.fillStyle='#8a5a2b'; c.fillRect(70,700,34,420); c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=5;
    for(const [a,l] of [[-2.6,230],[-2.0,250],[-1.2,240],[-.5,220],[-3.0,190]]){ c.save(); c.translate(87,700); c.rotate(a); c.beginPath(); c.ellipse(l/2,0,l/2,40,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,0); c.lineTo(l,0); c.stroke(); c.restore(); }
    c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(990,1080,150,120,0,0,7); c.fill(); for(const [x,y] of [[940,1020],[1010,980],[1050,1080],[960,1110]]){ c.fillStyle='#e03131'; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(x+Math.cos(i*1.26)*16,y+Math.sin(i*1.26)*16,15,10,i*1.26,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    /* la case : le toit de tôle rouge, les lambrequins, les murs turquoise, les volets jaunes */
    c.fillStyle='#38d9a9'; c.strokeStyle='#087f5b'; c.lineWidth=7; c.beginPath(); c.rect(260,800,560,330); c.fill(); c.stroke();
    c.fillStyle='#d6336c'; c.strokeStyle='#8f1d3b'; c.beginPath(); c.moveTo(200,800); c.lineTo(330,600); c.lineTo(750,600); c.lineTo(880,800); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=4; for(let x=230;x<870;x+=32){ c.beginPath(); c.moveTo(x,800); c.lineTo(330+(x-200)*(420/680),600); c.stroke(); }
    c.fillStyle='#fff'; for(let x=204;x<880;x+=34){ c.beginPath(); c.moveTo(x,798); c.lineTo(x+34,798); c.lineTo(x+34,812); c.arc(x+17,812,17,0,Math.PI); c.closePath(); c.fill(); c.beginPath(); c.arc(x+17,826,4,0,7); c.fill(); }
    for(const x of [310,620]){ c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(x,870,150,170,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+75,870); c.lineTo(x+75,1040); c.stroke(); for(let y=890;y<1040;y+=20){ c.beginPath(); c.moveTo(x+8,y); c.lineTo(x+142,y); c.stroke(); } }
    c.fillStyle='#e67700'; c.beginPath(); c.roundRect(490,900,100,230,6); c.fill(); c.strokeStyle='#a5420a'; c.stroke();
    /* relecture 4 : plus de marche grise (elle dépassait de la tête de Ti Margo) */ }
  function plage(c){ const g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#339af0'); g.addColorStop(1,'#a5d8ff'); c.fillStyle=g; c.fillRect(0,0,1080,700);
    /* le soleil (sur la miniature : plus petit, à droite, sous la phrase) */
    c.save(); if(window.MINI){ c.translate(960,488); c.scale(.38,.38); } else { c.translate(540,345); c.scale(.9,.9); }   /* relecture 6 : loin des cartes */
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(0,0,130,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,96,0,7); c.fill();
    c.strokeStyle='#fab005'; c.lineWidth=12; c.lineCap='round'; for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(Math.cos(a)*148,Math.sin(a)*148); c.lineTo(Math.cos(a)*190,Math.sin(a)*190); c.stroke(); } c.restore();
    c.fillStyle='#1c7ed6'; c.fillRect(0,600,1080,200); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; for(const [x,y] of [[150,650],[520,690],[860,640],[330,740],[750,760]]){ c.beginPath(); c.moveTo(x-40,y); c.quadraticCurveTo(x,y-14,x+40,y); c.stroke(); }
    c.fillStyle='#ffe8a3'; c.fillRect(0,780,1080,1140); c.fillStyle='#fff'; c.beginPath(); c.moveTo(0,790); for(let x=0;x<=1080;x+=60) c.quadraticCurveTo(x+30,770,x+60,790); c.lineTo(1080,800); c.lineTo(0,800); c.fill(); }
  function chambre(c){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1080,1300); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1080;x+=160) c.fillRect(x,0,80,1300);
    const g=c.createLinearGradient(0,1300,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1300,1080,620); c.fillStyle='#fff'; c.fillRect(0,1280,1080,22);
    /* le lit */ c.save(); c.lineJoin='round'; c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=7; c.beginPath(); c.roundRect(60,560,70,730,14); c.fill(); c.stroke(); c.beginPath(); c.roundRect(950,760,70,530,14);  /* relecture 4 : les pieds du lit jusqu'au sol */ c.fill(); c.stroke();
    c.fillStyle='#e7f5ff'; c.strokeStyle='#748ffc'; c.beginPath(); c.roundRect(110,820,860,200,22); c.fill(); c.stroke(); c.fillStyle='#bac8ff'; c.beginPath(); c.roundRect(110,900,860,170,22); c.fill(); c.stroke(); c.restore(); }

  /* ---------- les habits dessinés ---------- */
  function manteau2(c,x,y,s){ manteauMA(c,x,y,s,'#1c7ed6'); }
  function bonnet2(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=5; c.beginPath(); c.arc(0,0,70,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(-78,-6,156,30,12); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-78,20,0,7); c.fill(); c.stroke(); c.restore(); }
  function maillot2(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#ff6b6b'; c.strokeStyle='#c92a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(-90,-50); c.lineTo(90,-50); c.lineTo(100,60); c.lineTo(14,60); c.lineTo(0,10); c.lineTo(-14,60); c.lineTo(-100,60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-88,-40,176,14); c.restore(); }
  function chapeau2(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f3d36b'; c.strokeStyle='#a5791d'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,130,30,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-60,-4); c.quadraticCurveTo(-60,-80,0,-80); c.quadraticCurveTo(60,-80,60,-4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-60,-30,120,18); c.restore(); }
  function pull2(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#7950f2'; c.strokeStyle='#4c2a9e'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-80); c.quadraticCurveTo(0,-60,40,-80); c.lineTo(100,-50); c.lineTo(110,60); c.lineTo(76,64); c.lineTo(66,-10); c.lineTo(62,80); c.lineTo(-62,80); c.lineTo(-66,-10); c.lineTo(-76,64); c.lineTo(-110,60); c.lineTo(-100,-50); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#b197fc'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,66); c.lineTo(60,66); c.stroke(); c.restore(); }
  function pantalon(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#364fc7'; c.strokeStyle='#1c2b7a'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,-60); c.lineTo(60,-60); c.lineTo(70,110); c.lineTo(12,110); c.lineTo(0,-10); c.lineTo(-12,110); c.lineTo(-70,110); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function teeshirt(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-90); c.quadraticCurveTo(0,-70,40,-90); c.lineTo(110,-50); c.lineTo(80,0); c.lineTo(60,-14); c.lineTo(60,90); c.lineTo(-60,90); c.lineTo(-60,-14); c.lineTo(-80,0); c.lineTo(-110,-50); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function letchis(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#6b4a2b'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,-70); c.lineTo(0,-30); c.moveTo(0,-50); c.lineTo(-30,-10); c.moveTo(0,-50); c.lineTo(32,-6); c.stroke();
    c.fillStyle='#40c057'; c.beginPath(); c.ellipse(-20,-76,26,10,-.5,0,7); c.fill(); c.beginPath(); c.ellipse(22,-78,26,10,.5,0,7); c.fill();
    for(const [a,b] of [[-34,0],[0,-14],[34,4],[-18,30],[18,32],[0,58],[-44,40],[44,42]]){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.arc(a,b,21,0,7); c.fill(); c.stroke(); c.fillStyle='#a61e1e'; for(const [dx,dy] of [[-7,-5],[6,-6],[0,6],[8,7],[-8,8]]){ c.beginPath(); c.arc(a+dx,b+dy,2.4,0,7); c.fill(); } }
    c.restore(); }
  function flocon(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#4dabf7'; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<6;i++){ c.save(); c.rotate(i*Math.PI/3); c.beginPath(); c.moveTo(0,0); c.lineTo(0,-50); c.moveTo(0,-30); c.lineTo(-14,-42); c.moveTo(0,-30); c.lineTo(14,-42); c.stroke(); c.restore(); } c.restore(); }
  function soleil(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,34,0,7); c.fill(); c.strokeStyle='#fab005'; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<8;i++){ const a=i*Math.PI/4; c.beginPath(); c.moveTo(Math.cos(a)*46,Math.sin(a)*46); c.lineTo(Math.cos(a)*62,Math.sin(a)*62); c.stroke(); } c.restore(); }
  /* les trois tenues : 0 = manteau et bonnet, 1 = maillot et chapeau, 2 = pull et pantalon */
  function tenue(c,k,x,y,{l=0,pale=0,b=1}={}){ const f=cc=>cc.roundRect(x-CW/2,y-CH/2,CW,CH,30); if(l>0) lueurMS(c,x,y,CW*.78,CH*.68,l); if(pale>0) lueurMS(c,x,y,CW*.7,CH*.62,pale*.45); haloMS(c,f,l); haloMS(c,f,pale,{pale:true});
    c.save(); c.translate(x,y); c.scale(b,b); c.translate(-x,-y); c.fillStyle='#fffdf7'; c.strokeStyle='#8a6a42'; c.lineWidth=8; c.beginPath(); f(c); c.fill(); c.stroke();
    if(k===0){ manteau2(c,x,y-86,1.2); bonnet2(c,x,y-114,.78);   /* relecture 6 : le pompon reste dans la carte */ }
    if(k===1){ chapeau2(c,x,y-90,.95); maillot2(c,x,y+90,.95); }
    if(k===2){ pull2(c,x,y-80,1.05); pantalon(c,x,y+90,.75); }
    c.restore(); }

  const hiverDe=T=>T<acc+4.2?0:luMS(T,tIci-.3,tEte-.4,.6), eteDe=T=>luMS(T,tEte-.4,1e9,.6);
  function dessiner(T){ for(const c of [fond,dev]){ c.setTransform(1,0,0,1,0,0); c.globalAlpha=1; c.clearRect(0,0,1080,1920); }
    if(T>=jeu){ chambre(fond); const lc=luMS(T,tChaudJ-.3,tChaudJ+1.6), lf=luMS(T,tFroidJ-.3,tFroidJ+1.6);
      if(lc>0) lueurMS(fond,330,820,200,190,lc); if(lf>0) lueurMS(fond,750,800,210,220,lf);
      teeshirt(fond,330,860,1.15); manteauMA(fond,750,700,1.5,'#1c7ed6');
      const zs=zoom(T,tChaudJ-.2,.35), zf=zoom(T,tFroidJ-.2,.35); if(zs>0) soleil(fond,330,560,1.3*zs); if(zf>0) flocon(fond,750,500,1.3*zf);
      K.nuit(T); return; }
    if(T>=q){ plage(fond); const R=T>=r;
      for(let k=0;k<3;k++){ const z=zoom(T,tMets-.6+k*.15,.3); if(z<=0) continue; let l=0, pale=0, b=1;
        if(!R) pale=luMS(T,tMets+.2)*.9; else { if(k===1) l=luMS(T,tMaillot-.4); if(k===0) b=bondMA(T,tMant-.1,.06,.7);  /* relecture 4 : petit bond (la carte reste à 20 px du bord) */ }
        fond.save(); fond.translate(CX[k],CY); fond.scale(z,z); fond.translate(-CX[k],-CY); tenue(fond,k,CX[k],CY,{l,pale,b}); fond.restore(); }
      K.nuit(T); return; }
    const h=hiverDe(T), e=eteDe(T); jardin(fond,h>.5?h:0,e);
    if(T>=tEte+.3){ const v=mainD.g.getWorldPosition(new THREE.Vector3()).project(camera), hx=(v.x+1)*540, hy=(1-v.y)*960, z=zoom(T,tEte+.3,.35); letchis(dev,hx+6,hy+62,1.05*z); }
    if(T<acc+3) ceintureMS(fond,540,300,.9);
    K.nuit(T); }

  miniMSv(tMets+1,'Il fait <span style="color:#e8590c">très chaud</span> :<br>qu\'est-ce que je mets ?',{y:215,fs:60,x:90,w:900});
  const f=K.film({ titre:'En vacances à La Réunion', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85;
      const hv=T<q&&T>=tIci-.2&&T<tEte-.1, et=T<q&&T>=tEte-.1, R=T>=r&&T<jeu;
      habille(hv,et||(R&&T>=tMaillot-.2),R&&T>=tChap-.2);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q){ if(T<tIci-.3) g.ouvre(); else if(T<tEte-.3){ T<tFrais-.3?g.montre():g.oups(); } else g.ouvre(); }
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tMaillot-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      dessiner(T); if(window.MINI) g.montre(); } });
  f.question.rebours=12; return f;
};
