/* MOYENNE SECTION 41 « L'arbre du jardin » (ms_temps_saisons), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §9.
   Le même grand arbre : l'hiver (nu, la neige ; Ti Margo en manteau et bonnet, la buée), l'été (plein de feuilles, le soleil ;
   Ti Margo en short et chapeau, à l'ombre, la balançoire). Aucun mois n'est dit. Question : trois images, bleue (la neige), jaune (la plage),
   verte (le pré en fleurs) ; laquelle montre l'hiver ? → la bleue, à gauche. 12 s de silence. */
FILMS['saisons']=function(){
  const _AX0=760, AX=840, AY=920,  /* relecture 4 : AX 760 → 840, le feuillage loin de la main de Ti Margo */
   CX=[800,1220,1640], CY=540, CW=380, CH=460;
  /* relecture 4 : les branches partent du tronc à des hauteurs différentes, et deux petites branches partent des grandes (plus d'éventail) */
  const BR=[[AX-24,AY-250,AX-270,AY-500,32],[AX+24,AY-310,AX+250,AY-530,30],[AX+30,AY-380,AX+420,AY-460,28],[AX-10,AY-395,AX-120,AY-660,28],[AX+10,AY-395,AX+120,AY-690,28],
    [AX-150,AY-385,AX-210,AY-600,18],[AX+140,AY-430,AX+215,AY-650,18]];
  const FEU=[[560,300,150],[700,200,170],[870,190,170],[1000,310,150],[620,420,130],[880,420,150],[760,330,170],[550,380,100]].map(([x,y,r])=>[x+AX-_AX0,y,r]);
  const K=kitMS({'00-accroche':9.391,'01-hiver':11.505,'02-ete':10.881,'03-question':9.35,'03b-reponse':14.621,'04-jeu':15.705},
    {printemps:c=>jardin(c,'printemps'),hiver:c=>jardin(c,'hiver'),ete:c=>jardin(c,'ete'),pre,chambre},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,hiv,ete]=K.t;
  const m0=K.m('00-accroche'), tArbre=m0('arbre'), tChange=m0('change'), tReg=m0('regarde');
  const m1=K.m('01-hiver'), tFroid=m1('froid'), tBrr=m1('brr'), tFeu1=m1('feuilles'), tMant=m1('manteau'), tBon=m1('bonnet');
  const m2=K.m('02-ete'), tChaud=m2('chaud'), tFeu2=m2('feuilles'), tShort=m2('short'), tChap=m2('chapeau'), tOmbre=m2('lombre');
  const mq=K.m('03-question'), tRegQ=mq('regarde'), tMontre=mq('montre'), tHivQ=mq('lhiver');
  const mr=K.m('03b-reponse'), tBleue=mr('bleue'), tNeige=mr('neige'), tFeuR=mr('feuilles'), tJaune=mr('jaune'), tChaudR=mr('chaud');
  const mj=K.m('04-jeu'), tDehors=mj('dehors'), tFroidJ=mj('froid'), tChaudJ=mj('chaud'), tHab=mj('thabilles'), tBye=mj('bientot');

  /* ---------- les habits 3D de Ti Margo ---------- */
  const grp=p=>{ const g=new THREE.Group(); p.add(g); g.visible=false; return g; };
  const manteau=grp(tronc); piece(manteau,new THREE.SphereGeometry(1,32,24,0,Math.PI*2,0,Math.acos((.09-.54)/.7)).scale(.4,.7,.31),toon(0xe03131),[0,.54,0]); /* relecture 9 : le manteau s'arrête net à l'ourlet, plus de pointe rouge entre les jambes */ piece(manteau,new THREE.TorusGeometry(.33,.04,8,30).rotateX(Math.PI/2).scale(1.12,1,.82),toon(0xb92525),[0,.1,0],CONTOUR_FIN); for(const y of [.32,.55,.78]) piece(manteau,new THREE.SphereGeometry(.04,12,8),toon(0xffd43b),[0,y,.31],CONTOUR_FIN);
  const bonnet=grp(tete); { const b=new THREE.Group(); b.position.set(0,.25,-.25); b.rotation.x=-.5; bonnet.add(b);
    piece(b,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2).scale(.58,.5,.52),toon(0x1c7ed6)); piece(b,new THREE.TorusGeometry(.56,.07,10,36).rotateX(Math.PI/2).scale(1,1,.92),toon(0xffffff),[0,.02,0],CONTOUR_FIN);
    piece(b,new THREE.SphereGeometry(.13,16,12),toon(0xffffff),[0,.52,0],CONTOUR_FIN); }
  const short=grp(tronc); piece(short,ell(.385,.24,.295),toon(0x1c7ed6),[0,.0,0]);
  /* relecture 9 : un vrai short, avec deux jambes courtes qui suivent les jambes de Ti Margo */
  const canons=[jambeG,jambeD].map(jb=>{ const t=new Tube(racine,u=>.19+.02*u,toon(0x1c7ed6),{seg:10}), m=racine.children.find(x=>x.geometry===t.geo); m.visible=false;
    jb.maj=function(pts){ Tube.prototype.maj.call(this,pts); if(m.visible) t.maj([0,5,10].map(i=>this.frames[i].p.clone())); }; return {m}; });
  const chapeau=grp(tete); { const b=new THREE.Group(); b.position.set(0,.64,-.2); b.rotation.x=-.22; chapeau.add(b);
    piece(b,new THREE.CylinderGeometry(.82,.82,.03,40),toon(0xf3d36b)); piece(b,new THREE.CylinderGeometry(.36,.42,.28,32),toon(0xf3d36b),[0,.15,0]); piece(b,new THREE.CylinderGeometry(.425,.43,.08,32),toon(0xe03131),[0,.06,0],null); }
  const MANCHE=toon(0xe03131), manches=[brasG,brasD].map(t=>({t,m:racine.children.find(x=>x.geometry===t.geo)}));
  const ventre=tronc.children.filter(o=>o.material===C.jaune), plis=tronc.children.filter(o=>o.geometry&&o.geometry.type==='TorusGeometry'&&o.material.color&&o.material.color.getHex()===0xb9a93a);  /* relecture 7 : le manteau couvre aussi le ventre */
  function habille(hiver,etee){ ventre.forEach(o=>o.visible=!hiver); canons.forEach(o=>o.m.visible=etee); plis.forEach(o=>o.visible=!hiver); manteau.visible=bonnet.visible=hiver; short.visible=chapeau.visible=etee;
    for(const {t,m} of manches){ if(m) m.material=hiver?MANCHE:C.vert; t.taches.forEach(o=>o.m.visible=!hiver); } }

  /* ---------- l'arbre ---------- */
  function arbre(c,etat){ c.save(); c.lineCap='round'; c.lineJoin='round';
    if(etat!=='hiver'){ c.fillStyle='rgba(30,60,20,.22)'; c.beginPath(); c.ellipse(AX,AY+10,etat==='ete'?560:300,50,0,0,7); c.fill(); }
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.moveTo(AX-70,AY+10); c.quadraticCurveTo(AX-40,AY-200,AX-40,AY-400); c.lineTo(AX+40,AY-400); c.quadraticCurveTo(AX+40,AY-200,AX+70,AY+10); c.closePath(); c.fill(); c.stroke();
    for(const [x0,y0,x1,y1,w] of BR){ for(const [k,ww] of [['#5c3a1e',w+10],['#8a5a2b',w]]){ c.strokeStyle=k; c.lineWidth=ww; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-60,x1,y1); c.stroke(); } }
    if(etat==='hiver'){ c.fillStyle='#fff'; for(const [x0,y0,x1,y1,w] of BR){ for(let k=1;k<=6;k++){ const u=k/7, x=x0+(x1-x0)*u, y=y0+(y1-y0)*u-60*u*(1-u)*2;  /* relecture 7 : la neige posée sur la branche */ c.beginPath(); c.ellipse(x,y-w*.5,w*.75,w*.38,Math.atan2(y1-y0,x1-x0),0,7); c.fill(); } } }
    else { const v=etat==='ete'?['#2f9e44','#40c057','#51cf66']:['#51cf66','#69db7c','#8ce99a'];
      FEU.forEach(([x,y,rr],k)=>{ c.fillStyle=v[k%3]; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); });
      c.fillStyle='rgba(255,255,255,.18)'; for(const [x,y,rr] of FEU){ c.beginPath(); c.arc(x-rr*.3,y-rr*.3,rr*.4,0,7); c.fill(); }
      if(etat==='printemps'){ c.fillStyle='#fff'; for(let k=0;k<26;k++){ const [x,y,rr]=FEU[k%8], a=k*2.4; c.beginPath(); c.arc(x+Math.cos(a)*rr*.7,y+Math.sin(a)*rr*.7,9,0,7); c.fill(); } } }
    /* la balançoire, pendue à la branche de droite */
    c.strokeStyle='#6b4a2b'; c.lineWidth=7; for(const x of [1110,1220]){ c.beginPath(); c.moveTo(x,465-(x-1110)*.06); c.lineTo(x,780); c.stroke(); }
    c.fillStyle='#e8590c'; c.strokeStyle='#9c3606'; c.lineWidth=6; c.beginPath(); c.roundRect(1080,774,170,28,8); c.fill(); c.stroke(); c.restore(); }
  function maison(c,neige){ c.save(); c.lineJoin='round'; c.fillStyle='#ffe8cc'; c.strokeStyle='#8a6a42'; c.lineWidth=7; c.beginPath(); c.rect(1430,560,420,360); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(1400,570); c.lineTo(1640,380); c.lineTo(1880,570); c.closePath(); c.fill(); c.stroke();
    if(neige){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(1396,576); c.lineTo(1640,374); c.lineTo(1884,576); c.lineTo(1860,556); c.lineTo(1640,400); c.lineTo(1420,556); c.closePath(); c.fill(); }
    c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(1480,620,130,110,8); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(1690,700,110,220,8); c.fill(); c.stroke(); c.restore(); }
  function jardin(c,etat){ const ciel={hiver:['#9fb3c8','#dfe7ef'],ete:['#339af0','#a5d8ff'],printemps:['#74c0fc','#d0ebff']}[etat], g=c.createLinearGradient(0,0,0,860); g.addColorStop(0,ciel[0]); g.addColorStop(1,ciel[1]); c.fillStyle=g; c.fillRect(0,0,1920,860);
    if(etat==='ete'){ c.fillStyle='#ffe066'; c.beginPath(); c.arc(1660,190,120,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1660,190,86,0,7); c.fill();  /* relecture 4 : le soleil entier, loin du bord */ }
    else if(etat==='hiver'){ nuageMS(c,1550,112,.9,'#eef2f6'); nuageMS(c,1250,104,.8,'#eef2f6'); }
    else { nuageMS(c,1330,110,.8); }
    c.fillStyle=etat==='hiver'?'#f8f9fa':'#8ce99a'; c.fillRect(0,840,1920,240); c.fillStyle=etat==='hiver'?'#e9eef3':'#69db7c'; c.beginPath(); c.ellipse(960,1080,1300,170,0,Math.PI,0); c.fill();
    if(etat!=='hiver') for(let k=0;k<18;k++){ const x=1240+(k*97)%660, y=960+(k*53)%100; c.fillStyle=['#ff8787','#ffd43b','#fff'][k%3]; for(let i=0;i<5;i++){ c.beginPath(); c.arc(x+Math.cos(i*1.26)*10,y+Math.sin(i*1.26)*10,8,0,7); c.fill(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    maison(c,etat==='hiver'); arbre(c,etat); }
  function pre(c){ const g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,700); nuageMS(c,330,150,.9);
    c.fillStyle='#8ce99a'; c.fillRect(0,640,1920,440); c.fillStyle='#69db7c'; c.fillRect(0,880,1920,200);
    c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.fillRect(0,560,1920,18); c.fillRect(0,610,1920,18); for(let x=20;x<1920;x+=90){ c.beginPath(); c.roundRect(x,520,34,140,[16,16,0,0]); c.fill(); c.stroke(); } }
  function chambre(c){ chambreMS(c,{sol:700}); /* une grande fenêtre, l'arbre dehors */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(880,60,640,520,16); c.fill(); c.stroke(); c.beginPath(); c.rect(906,86,588,468); c.clip();
    c.fillStyle='#a5d8ff'; c.fillRect(880,60,640,520); c.fillStyle='#8ce99a'; c.fillRect(880,440,640,140); c.fillStyle='#8a5a2b'; c.fillRect(1180,300,44,180);
    c.fillStyle='#40c057'; for(const [x,y,rr] of [[1200,250,110],[1110,300,80],[1290,300,80]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); } c.restore();
    c.fillStyle='#fff'; c.fillRect(1192,60,16,520); c.strokeStyle='#b9a27a'; c.lineWidth=8; c.strokeRect(880,60,640,520); tapisMS(c,1200,930,600,100,'#dbe4ff','#748ffc'); }

  /* ---------- les trois images de la question ---------- */
  const CADRE=[['#1c7ed6','#d0ebff'],['#fab005','#fff3bf'],['#2f9e44','#d3f9d8']];
  function image(c,k,x,y,{l=0,pale=0}={}){ const f=cc=>cc.roundRect(x-CW/2,y-CH/2,CW,CH,32); if(l>0) lueurMS(c,x,y,CW*.75,CH*.68,l); if(pale>0) lueurMS(c,x,y,CW*.72,CH*.66,pale*.65); haloMS(c,f,l); haloMS(c,f,pale,{pale:true});
    c.save(); c.fillStyle=CADRE[k][1]; c.strokeStyle=CADRE[k][0]; c.lineWidth=18; c.beginPath(); f(c); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-CW/2+18,y-CH/2+18,CW-36,CH-36,20); c.clip(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round';
    if(k===0){ c.fillStyle='#dbe4ee'; c.fillRect(-200,-240,400,300); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,150,260,140,0,0,7); c.fill(); c.fillRect(-200,90,400,200);
      for(const dx of [-120,120]){ c.strokeStyle='#5c3a1e'; c.lineWidth=12; c.beginPath(); c.moveTo(dx,80); c.lineTo(dx,-110); c.stroke(); c.lineWidth=7; for(const [a,b] of [[-40,-70],[40,-50],[-30,-20],[30,0]]){ c.beginPath(); c.moveTo(dx,b+30); c.lineTo(dx+a,b); c.stroke(); } c.fillStyle='#fff'; c.beginPath(); c.ellipse(dx,-112,16,8,0,0,7); c.fill(); }
      /* le bonhomme de neige */ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.arc(0,90,70,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-10,48,0,7); c.fill(); c.stroke();
      c.fillStyle='#343a40'; c.fillRect(-36,-64,72,12); c.fillRect(-24,-110,48,48); c.beginPath(); c.arc(-16,-18,6,0,7); c.arc(16,-18,6,0,7); c.fill(); c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(0,-6); c.lineTo(34,0); c.lineTo(0,6); c.fill();
      c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-46,26,92,16,6); c.fill(); for(const yy of [70,100]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(0,yy,6,0,7); c.fill(); }
      c.fillStyle='#fff'; for(let i=0;i<12;i++){ c.beginPath(); c.arc(-160+(i*67)%320,-200+(i*41)%180,7,0,7); c.fill(); } }
    if(k===1){ c.fillStyle='#4dabf7'; c.fillRect(-200,-240,400,280); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(90,-140,58,0,7); c.fill(); c.strokeStyle='#fab005'; c.lineWidth=8; for(let i=0;i<10;i++){ const a=i*Math.PI/5; c.beginPath(); c.moveTo(90+Math.cos(a)*72,-140+Math.sin(a)*72); c.lineTo(90+Math.cos(a)*96,-140+Math.sin(a)*96); c.stroke(); }
      c.fillStyle='#1c7ed6'; c.fillRect(-200,-10,400,70); c.fillStyle='#ffe8a3'; c.fillRect(-200,56,400,200);
      c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.moveTo(-50,200); c.lineTo(-70,-40); c.stroke(); c.lineWidth=5;
      for(let i=0;i<6;i++){ c.fillStyle=i%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(-70,-70); c.arc(-70,-40,120,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6); c.closePath(); c.fill(); }
      c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.beginPath(); c.roundRect(40,140,110,30,10); c.fill(); c.stroke(); }
    if(k===2){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-240,400,280); c.fillStyle='#8ce99a'; c.fillRect(-200,20,400,240);
      for(const [dx,rr] of [[-110,62],[110,70]]){ c.fillStyle='#8a5a2b'; c.fillRect(dx-10,-40,20,80); c.fillStyle='#40c057'; c.beginPath(); c.arc(dx,-80,rr,0,7); c.fill(); }
      for(let i=0;i<14;i++){ const x=-160+(i*53)%320, y=70+(i*37)%150; c.fillStyle=['#f783ac','#ffd43b','#fff','#ff8787'][i%4]; for(let p=0;p<5;p++){ c.beginPath(); c.arc(x+Math.cos(p*1.26)*11,y+Math.sin(p*1.26)*11,9,0,7); c.fill(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); } }
    c.restore(); }
  /* les habits du jeu, en 2D */
  function bonnet2(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a8a'; c.lineWidth=5; c.beginPath(); c.arc(0,0,80,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(-88,-6,176,34,14); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-88,22,0,7); c.fill(); c.stroke(); c.restore(); }
  function chapeau2(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f3d36b'; c.strokeStyle='#a5791d'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,130,30,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-60,-4); c.quadraticCurveTo(-60,-80,0,-80); c.quadraticCurveTo(60,-80,60,-4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-60,-30,120,18); c.restore(); }
  function portemanteau(c,x){ c.save(); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=26; c.beginPath(); c.moveTo(x,960); c.lineTo(x,640); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.stroke();
    c.strokeStyle='#5c3a1e'; c.lineWidth=12; for(const d of [-1,1]){ c.beginPath(); c.moveTo(x,930); c.lineTo(x+d*80,968); c.stroke(); c.beginPath(); c.moveTo(x,655); c.quadraticCurveTo(x+d*46,646,x+d*52,620); c.stroke(); }
    c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(x,632,16,0,7); c.fill(); c.restore(); }
  function teeshirt(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-90); c.quadraticCurveTo(0,-70,40,-90); c.lineTo(110,-50); c.lineTo(80,0); c.lineTo(60,-14); c.lineTo(60,90); c.lineTo(-60,90); c.lineTo(-60,-14); c.lineTo(-80,0); c.lineTo(-110,-50); c.closePath(); c.fill(); c.stroke(); c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('chambre');
      const zf=zoom(T,tFroidJ-.2,.35), zc=zoom(T,tChaudJ-.2,.35), lh=luMS(T,tHab-.3,tBye);
      if(zf>0){ lueurMS(fond,830,790,270,220,Math.max(luMS(T,tFroidJ-.2,tChaudJ+.4),lh*.6)); bonnet2(fond,740,850,1.5*zf); portemanteau(fond,990); echarpeMA(fond,990,668,1.4*zf); }  /* relecture 4 : l'écharpe pendue au portemanteau */
      if(zc>0){ lueurMS(fond,1690,770,215,220,Math.max(luMS(T,tChaudJ-.2,tChaudJ+1.4),lh*.6)); /* relecture 6 : le t-shirt sur un cintre, au 2e portemanteau ; le chapeau posé en haut */
        portemanteau(fond,1690); fond.save(); fond.lineCap='round'; fond.lineJoin='round'; for(const [k,w] of [['#5c3a1e',14],['#d39a5c',7]]){ fond.strokeStyle=k; fond.lineWidth=w; fond.beginPath(); fond.moveTo(1690,672); fond.lineTo(1636,706); fond.moveTo(1690,672); fond.lineTo(1744,706); fond.stroke(); } fond.restore();
        teeshirt(fond,1690,812,1.25*zc); chapeau2(fond,1690,628,1.15*zc); }
      K.nuit(T); return; }
    if(T>=q){ K.debut('pre'); const R=T>=r;
      for(let k=0;k<3;k++){ const z=zoom(T,q+.3+k*.2,.3); if(z<=0) continue; let l=0, pale=!R?luMS(T,tMontre-.3)*.9:0;
        if(R){ if(k===0) l=luMS(T,tBleue-.3); if(k===1) l=luMS(T,tJaune-.3,tChaudR+2)*.6; }
        fond.save(); fond.translate(CX[k],CY); fond.scale(Math.min(1,z),Math.min(1,z)); fond.translate(-CX[k],-CY); image(fond,k,CX[k],CY,{l,pale}); fond.restore(); }
      K.nuit(T); return; }
    if(T<hiv){ K.debut('printemps'); if(T<acc+6.4) ceintureMS(fond,1640,150,1.1); K.nuit(T); return; }
    if(T<ete){ K.debut('hiver');
      /* les flocons */ dev.save(); dev.fillStyle='rgba(255,255,255,.95)'; for(let k=0;k<70;k++){ const x=(k*277+Math.sin(T*.8+k)*30)%1920, y=((k*131)+(T-hiv)*(60+k%5*14))%1000; if(x>380&&x<600&&y>480) continue; dev.beginPath(); dev.arc(x,y,5+k%3*2,0,7); dev.fill(); } dev.restore();
      /* la buée, devant la bouche, au « Brr » et après */
      const lb=luMS(T,tBrr-.4,ete-1.5); if(lb>0){ const v=tete.getWorldPosition(new THREE.Vector3()).project(camera), x=(v.x+1)*960+70, y=(1-v.y)*540+40;
        dev.save(); for(let i=0;i<3;i++){ const ph=((T-tBrr)*.9+i/3)%1; dev.globalAlpha=lb*.8*(1-ph); dev.fillStyle='#fff'; dev.beginPath(); dev.arc(x+ph*110,y-ph*40,16+ph*26,0,7); dev.fill(); } dev.restore(); }
      K.nuit(T); return; }
    K.debut('ete'); K.nuit(T); }

  miniMS(tFeu1+.4,'L\'<span style="color:#1c7ed6">hiver</span>, il fait froid',{x:1000,w:880,y:36,fs:84,bas:20,px:640,pw:1240});
  const f=K.film({ cuts:[hiv,ete,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2;
      habille(T>=hiv&&T<ete,T>=ete&&T<q);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<hiv) T<tArbre-.3?g.ouvre():g.montre();
      else if(T<ete){ if(T<tBrr-.3) g.ouvre(); else if(T<tFeu1-.6){ g.oups(); P.mg.x=-.62; P.cg.x=-.72;  /* relecture 7 : la main gauche reste dans l'image */ P.tetZ=Math.sin(T*30)*.05; } else if(T<tMant-.3) g.montre(); else g.fier(); }
      else if(T<q) T<tFeu2-.3?g.ouvre():T<tShort-.3?g.montre():g.fier();
      else if(T<r) T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tBleue-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      dessiner(T); if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
