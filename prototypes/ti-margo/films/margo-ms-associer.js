/* MOYENNE SECTION, SHORT 09 « Mes cinq bougies » (ms_quantite_associer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §6.
   L'anniversaire de Ti Margo : une couronne en papier (en 3D, posée sur sa tête), un gros gâteau, cinq bougies qui s'allument une à une.
   Question : trois ballons attachés à la table, un chiffre sur chacun : rouge (3) à gauche, JAUNE (5) au milieu, bleu (6) à droite
   → le jaune, qui se détache et s'envole jusqu'à Ti Margo. 12 s de silence. Jeu : une main qui montre quatre, et le chiffre 4. */
FILMS['associer']=function(outils){
  const DUR={'00-accroche':25.565,'01-question':10.178,'01b-reponse':10.951,'02-jeu':13.612};
  const TABLE=900; let tNow=0;   /* le dessus de la table de fête (avant kitMSv : le décor le lit) */
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tGateau=m0('gateau'), tBougies0=m0('bougies',1), allume=[m0('une',1),m0('deux'),m0('trois'),m0('quatre'),m0('cinq',1)], tCinq0=m0('cinq',2), tAns=m0('ans');
  const mq=m('01-question'), tManque=mq('manque'), tQuel=mq('ballon',2), tCinqQ=mq('cinq'), tMontre=mq('montre-le');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tBougiesR=mr('bougies'), tChiffreR=mr('cinq',2), tJoyeux=mr('joyeux');
  const mj=m('02-jeu'), tAge=mj('age',1), tChiffreJ=mj('chiffre'), tBye=mj('bientot');

  function decor(c){ /* la salle de fête : mur rose pâle à rayures, nappe, plancher ; une guirlande de fanions en haut */
    c.fillStyle='#fff0f6'; c.fillRect(0,0,1080,1000); c.fillStyle='rgba(247,131,172,.13)'; for(let x=0;x<1080;x+=120) c.fillRect(x,0,60,1000);
    { const g=c.createLinearGradient(0,1000,0,1920); g.addColorStop(0,'#e9c79a'); g.addColorStop(1,'#c99a63'); c.fillStyle=g; c.fillRect(0,1000,1080,920); }
    c.strokeStyle='rgba(138,90,43,.25)'; c.lineWidth=4; for(let y=1060,d=60;y<1920;y+=d,d+=20){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    /* la guirlande */
    c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(0,40); c.quadraticCurveTo(540,140,1080,40); c.stroke();
    const F=['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#cc5de8','#ff922b'];
    for(let k=0;k<9;k++){ const x=60+k*120, u=x/1080, y=40+200*u*(1-u); c.fillStyle=F[k%6]; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-36,y); c.lineTo(x+36,y); c.lineTo(x,y+70); c.closePath(); c.fill(); c.stroke(); }
    /* la table : un dessus de bois, une nappe à festons qui descend jusqu'au sol */
    c.fillStyle='#ffc9de'; c.strokeStyle='#d6336c'; c.lineWidth=6; c.beginPath(); c.moveTo(70,TABLE); c.lineTo(1010,TABLE); c.lineTo(1010,1000);
    for(let k=0;k<14;k++){ const p=940/14, x=1010-k*p; c.quadraticCurveTo(x-p/2,1030,x-p,1000); }   /* relecture 6 : la nappe finit droite à gauche aussi */ c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(50,TABLE-24,980,30,10); c.fill(); c.stroke(); }

  /* le gâteau : (x, yBas) = le bas, posé sur la table ; s = 1 → 520 px de large ; n bougies allumées ; L(k) = la lumière de la bougie k */
  function gateau(c,x,yBas,s,n,{L=()=>0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
    /* le plat */
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-8,300,22,0,0,7); c.fill(); c.stroke();
    const etage=(y,w,h,k,kf)=>{ c.fillStyle=k; c.strokeStyle=kf; c.lineWidth=7; c.beginPath(); c.roundRect(-w/2,y-h,w,h,22); c.fill(); c.stroke();
      c.fillStyle='#fff'; c.beginPath(); c.moveTo(-w/2+6,y-h+20); for(let i=0;i<=8;i++){ const xx=-w/2+6+i*(w-12)/8; c.quadraticCurveTo(xx-(w-12)/16,y-h+62,xx,y-h+20); } c.lineTo(w/2-6,y-h+8); c.lineTo(-w/2+6,y-h+8); c.closePath(); c.fill(); };
    etage(-22,520,200,'#f783ac','#c2255c'); etage(-222,380,150,'#ffa8a8','#c92a2a');
    /* des cerises sur l'étage du bas */
    for(const d of [-180,-60,60,180]){ c.fillStyle='#e03131'; c.strokeStyle='#8a1c1c'; c.lineWidth=4; c.beginPath(); c.arc(d,-110,18,0,7); c.fill(); c.stroke(); }
    /* les cinq bougies, bien écartées */
    for(let k=0;k<5;k++){ const bx=(k-2)*76, by=-372, on=k<n, l=L(k);
      c.fillStyle=['#4dabf7','#ffd43b','#69db7c','#cc5de8','#ff922b'][k]; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(bx-18,by-130,36,130,8); c.fill(); c.stroke();
      c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(bx,by-130); c.lineTo(bx,by-146); c.stroke();
      if(on){ if(l>0) lueurMS(c,bx,by-170,60,70,l); const f=1+.06*Math.sin(tNow*11+k*1.7);
        c.fillStyle='#ffa94d'; c.beginPath(); c.ellipse(bx,by-172,17*f,30*f,0,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(bx,by-166,9,17,0,0,7); c.fill(); } }
    c.restore(); }
  /* un ballon : (x, y) = son centre ; un chiffre dessus ; la ficelle va de son nœud jusqu'à (fx, fy) */
  const BAL={rouge:['#ff6b6b','#c92a2a'],jaune:['#ffd43b','#e67700'],bleu:['#4dabf7','#1864ab']};
  function ballon(c,x,y,coul,n,{fx,fy,lueur=0,lc=0,s=1}={}){ const [cl,cf]=BAL[coul], rx=110*s, ry=135*s;
    c.save(); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+ry+18*s); c.quadraticCurveTo((x+fx)/2+30,(y+ry+fy)/2,fx,fy); c.stroke(); c.restore();
    if(lueur>0) haloMS(c,cc=>cc.ellipse(x,y,rx,ry,0,0,7),lueur);
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x,y+ry-4); c.lineTo(x-16*s,y+ry+20*s); c.lineTo(x+16*s,y+ry+20*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-58*s,y-72*s,18*s,34*s,-.5,0,7); c.fill(); c.restore();
    if(lc>0) lueurMS(c,x,y+6*s,80*s,100*s,lc*.8); chiffreCH(c,n,x,y+6*s,165*s,'#343a40',{ep:.16}); }
  /* le nœud sur la table */
  function noeud(c,x,y){ c.save(); c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); c.restore(); }

  /* la question : les ballons en haut, sous la guirlande ; les ficelles, en biais, attachées au bord de la table ; le gâteau à gauche, entre deux ficelles (le ballon jaune s'envole sans passer devant) */
  const QB=[['rouge',3,180,378,120],['jaune',5,540,378,700],['bleu',6,900,378,1000]], GX=360;   /* relecture 4 : ballons descendus (le haut était à y 190, hors zone sûre) */

  /* la couronne en papier, en 3D, sur la tête : elle suit chaque mouvement */
  if(!window.couronneMS){ const g=new THREE.Group(), mat=toon(0xffd43b,{side:THREE.DoubleSide});
    piece(g,new THREE.CylinderGeometry(.3,.33,.16,20,1,true),mat,[0,0,0]);
    for(let k=0;k<6;k++){ const a=k*Math.PI/3+Math.PI/6; piece(g,new THREE.ConeGeometry(.075,.17,8),mat,[Math.sin(a)*.3,.16,Math.cos(a)*.3]); }
    for(const [a,col] of [[0,0xe03131],[Math.PI*2/3,0x1c7ed6],[-Math.PI*2/3,0x2f9e44]]) piece(g,new THREE.SphereGeometry(.04,10,8),toon(col),[Math.sin(a)*.33,0,Math.cos(a)*.33]);
    g.position.set(0,.6,-.12); g.scale.setScalar(1.15); g.rotation.x=-.1; tete.add(g); window.couronneMS=g; }

  /* la main 3D de Ti Margo au pixel (px, py) du short, poing fermé : il tient la ficelle */
  const MAIN=[712,1330];
  function tient(P,[px,py]){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; }

  function dessiner(T){ K.debut(); tNow=T;
    if(T>=jeu){ /* une main qui montre quatre ; puis le chiffre 4 */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,1920); fond.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) fond.fillRect(x,0,52,1920);
      const v=entreE(T,tAge-.5,tAge), l=luMS(T,tAge-.1,tChiffreJ-.3); if(v>0){ fond.save(); fond.globalAlpha=v; mainDoigtsMA(fond,330,880,2.4,4,'#f783ac',{droite:false,lueur:l}); fond.restore(); }
      const w=entreE(T,tChiffreJ-.4,tChiffreJ+.6); if(w>0){ const lc=luMS(T,tChiffreJ-.1); if(lc>0) lueurMS(fond,780,640,180,220,lc*.8); chiffreCH(fond,4,780,640,330,'#343a40',{u:w,ep:.15}); }
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r, u=R?douxE(entreE(T,tJaune+.5,tJaune+2.2)):0;
      gateau(fond,GX,TABLE-6,.7,5,{L:k=>R?luMS(T,tBougiesR-.3+k*.08,tChiffreR+.3)*.9:0});
      QB.forEach(([co,n,x,y,fx],i)=>{ let lu=0, lc=0; if(window.MINI&&i!==1) return;   /* la miniature : le ballon jaune seul, sous la phrase */
        if(!R&&T>=tQuel-.3) lu=luMS(T,tQuel-.3+i*.3,tQuel+.6+i*.3)*.5;
        if(R&&i===1){ lu=luMS(T,tJaune-.3,tJoyeux+1.5); lc=luMS(T,tChiffreR-.3,tJoyeux+1.5); }
        if(i===1&&u>0){ /* il se détache, et s'envole jusqu'à Ti Margo (à sa droite ; relecture 6 : le bout de la ficelle arrive dans sa main, qui la tient) */
          const bx=x+(860-x)*u, by=y+(1090-y)*u-60*Math.sin(Math.PI*u), s=1-.15*u;
          ballon(fond,bx,by,co,n,{fx:fx+(MAIN[0]-fx)*u,fy:TABLE-12+(MAIN[1]-TABLE+12)*u,lueur:lu,lc,s}); return; }
        noeud(fond,fx,TABLE-12); ballon(fond,x,y,co,n,{fx,fy:TABLE-12,lueur:lu,lc}); });
      K.nuit(T); return; }
    /* l'anniversaire : le gros gâteau ; une bougie s'allume à chaque nombre dit */
    const n=allume.filter(t=>T>=t-.1).length;
    gateau(fond,540,TABLE-6,1,n,{L:k=>Math.max(lueurMA(T,allume[k]-.1,allume[k]+.8),luMS(T,tCinq0-.3,tAns+1.2)*.8)});
    if(T<tGateau) ceintureMS(fond,180,1250,.6);
    K.nuit(T); }

  miniMSv(r+7.2,'Cinq bougies,<br>le chiffre <span style="color:#e67700">cinq</span> !',{y:216,fs:80,x:90,w:900});
  const f=K.film({ titre:'Mes cinq bougies', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.8; dessiner(T);
      if(window.couronneMS) window.couronneMS.visible=true;
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tBougies0-.3?g.fier():(T<tCinq0-.3?g.montre():g.fier());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu){ T<tJaune-.2?g.ouvre():(T<tJaune+1.2?g.montre():g.fier()); if(T>=tJaune+1.2) tient(P,MAIN); }
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); tient(P,MAIN); } } });
  f.question.rebours=12; return f;
};
