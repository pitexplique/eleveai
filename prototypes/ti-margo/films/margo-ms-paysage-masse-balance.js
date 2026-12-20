/* MOYENNE SECTION 25 « La balance de l'atelier » (ms_masse_balance), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §8.
   La balance descend du côté le plus lourd ; gros ne veut pas dire lourd. Une vieille balance à deux plateaux, posée sur l'établi.
   Brique / éponge ; gros ballon de plage / petite boule de pétanque (la boule descend).
   Question (DEUX choix) : gros coussin à gauche, plateau en haut ; petit pot de peinture à droite, plateau en bas → le pot. 12 s de silence. */
FILMS['masse-balance']=function(){
  const PV=[1200,450], BL=400, HG=190, ETB=770, AMAX=.2, SOLB=[900], SOLP=[1560];
  const K=kitMS({'00-accroche':9.819,'01-balance':15.843,'02-gros':22.112,'03-question':14.494,'03b-reponse':12.583,'04-jeu':15.196},
    {atelier:decorAtelier,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,bal,gro]=K.t;
  const m0=K.m('00-accroche'), tAtelier=m0('latelier'), tBal0=m0('balance'), tLourd0=m0('lourd');
  const m1=K.m('01-balance'), tPose1=m1('pose'), tBrique1=m1('brique'), tEponge1=m1('eponge'), tOh1=m1('oh'), tBrique2=m1('brique',2), tLourde1=m1('lourde'), tLeponge=m1('leponge'), tMonte1=m1('monte');
  const m2=K.m('02-gros'), tMaint=m2('maintenant'), tBallon2=m2('ballon'), tBoule2=m2('boule'), tGros2=m2('gros',2), tLourd2=m2('lourd'), tPose2=m2('pose'), tOh2=m2('oh'), tDesc2=m2('descend'), tLourde2=m2('lourde'), tDire2=m2('dire');
  const mq=K.m('03-question'), tCoussinQ=mq('coussin'), tPotQ=mq('pot'), tPlateauxQ=mq('plateaux'), tLequel=mq('lequel');
  const mr=K.m('03b-reponse'), tPlateauR=mr('plateau'), tDescR=mr('descendu'), tPotR=mr('pot',2), tCoussinR=mr('coussin');
  const mj=K.m('04-jeu'), tCoussinJ=mj('coussin'), tBoite=mj('boite'), tLequelJ=mj('lequel'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function outils(c){ c.save(); c.strokeStyle='#495057'; c.fillStyle='#868e96'; c.lineWidth=6; c.lineCap='round';
    /* marteau, scie, clé, tournevis : des ombres peintes sur le panneau */
    c.fillStyle='#8d5524'; c.fillRect(942,120,18,160); c.fillStyle='#868e96'; c.fillRect(910,110,82,36);
    c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(1080,130); c.lineTo(1230,150); c.lineTo(1230,210); c.lineTo(1080,170); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(1030,120,60,70,14); c.fill(); c.stroke();
    c.strokeStyle='#868e96'; c.lineWidth=22; c.beginPath(); c.moveTo(1340,120); c.lineTo(1340,270); c.stroke(); c.lineWidth=8; c.beginPath(); c.arc(1340,112,26,.6,Math.PI*2-.6+Math.PI); c.stroke();
    c.fillStyle='#fab005'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(1460,110,40,90,12); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(1473,200,14,90); c.restore(); }
  function decorAtelier(c){ c.fillStyle='#ead9c0'; c.fillRect(0,0,1920,960); c.strokeStyle='rgba(138,90,43,.18)'; c.lineWidth=4; for(let y=60;y<960;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#c99a62'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(880,70,700,260,12); c.fill(); c.stroke();   /* relecture 4 : le panneau commence à droite du ballon */
    c.fillStyle='rgba(92,58,30,.35)'; for(let x=910;x<1560;x+=40) for(let y=95;y<320;y+=40){ c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } outils(c);
    plancherMS(c,940);
    /* l'établi */
    c.fillStyle='#a0682e'; c.strokeStyle='#6b4420'; c.lineWidth=7; for(const x of [700,1660]){ c.beginPath(); c.roundRect(x,ETB,46,180,6); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(700,ETB+120,1006,22,6); c.fill(); c.stroke(); c.fillStyle='#c4864a'; c.beginPath(); c.roundRect(640,ETB,1120,44,8); c.fill(); c.stroke(); }
  function decorMaison(c){ chambreMS(c,{sol:700}); }

  /* ---------- la balance ; a > 0 : le plateau de droite descend ---------- */
  const bout=(a,d)=>[PV[0]+d*BL*Math.cos(a),PV[1]+d*BL*Math.sin(a)];
  const plat=(a,d)=>{ const [x,y]=bout(a,d); return [x,y+HG]; };
  function balance(c,a,{l=0,lp=[0,0]}={}){ c.save(); c.lineCap='round'; c.lineJoin='round';
    if(l>0) haloMS(c,cc=>{ cc.moveTo(PV[0]-90,ETB); cc.lineTo(PV[0],PV[1]); cc.lineTo(PV[0]+90,ETB); },l,{ep:20});
    /* le pied */
    c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(PV[0]-110,ETB); c.lineTo(PV[0]-60,ETB-46); c.lineTo(PV[0]+60,ETB-46); c.lineTo(PV[0]+110,ETB); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(PV[0]-18,PV[1],36,ETB-46-PV[1],8); c.fill(); c.stroke();
    /* le fléau, l'aiguille */
    c.save(); c.translate(...PV); c.rotate(a); c.fillStyle='#e9a23b'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(-BL-14,-14,2*BL+28,28,12); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-10,-10); c.lineTo(0,-130); c.lineTo(10,-10); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.fillStyle='#ffd43b'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.arc(...PV,22,0,7); c.fill(); c.stroke();
    /* les plateaux */
    for(const d of [-1,1]){ const [bx,by]=bout(a,d), [px,py]=plat(a,d), lk=lp[d<0?0:1];
      if(lk>0) haloMS(c,cc=>{ cc.moveTo(px-150,py); cc.lineTo(px+150,py); cc.lineTo(px+110,py+34); cc.lineTo(px-110,py+34); cc.closePath(); },lk,{ep:18});
      c.strokeStyle='#495057'; c.lineWidth=5; for(const e of [-130,0,130]){ c.beginPath(); c.moveTo(bx,by); c.lineTo(px+e,py); c.stroke(); }
      c.fillStyle='#e9a23b'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(px-150,py); c.lineTo(px+150,py); c.lineTo(px+110,py+34); c.lineTo(px-110,py+34); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(bx,by,12,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- les objets : (x, yBas) le bas, posé sur le plateau ---------- */
  function lueurObj(c,x,y,rx,ry,l){ if(l>0) lueurMS(c,x,y,rx,ry,l*.85); }
  function brique(c,x,y,l=0){ lueurObj(c,x,y-45,150,80,l); c.fillStyle='#c0532d'; c.strokeStyle='#7a2e16'; c.lineWidth=6; c.beginPath(); c.roundRect(x-100,y-90,200,90,6); c.fill(); c.stroke();
    c.strokeStyle='rgba(122,46,22,.6)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-100,y-45); c.lineTo(x+100,y-45); c.moveTo(x-20,y-90); c.lineTo(x-20,y-45); c.moveTo(x+40,y-45); c.lineTo(x+40,y); c.moveTo(x-60,y-45); c.lineTo(x-60,y); c.stroke(); }
  function eponge(c,x,y,l=0){ lueurObj(c,x,y-45,150,80,l); c.fillStyle='#ffe066'; c.strokeStyle='#c99a00'; c.lineWidth=6; c.beginPath(); c.roundRect(x-100,y-90,200,90,16); c.fill(); c.stroke();
    c.fillStyle='#51cf66'; c.beginPath(); c.roundRect(x-100,y-90,200,26,[16,16,0,0]); c.fill(); c.stroke(); c.fillStyle='rgba(201,154,0,.45)'; for(const [a,b,rr] of [[-60,-40,9],[-20,-22,7],[30,-44,10],[70,-20,7],[0,-48,5]]){ c.beginPath(); c.arc(x+a,y+b,rr,0,7); c.fill(); } }
  function ballon(c,x,y,l=0){ const R=82; /* relecture 4 : le ballon tient sous le bout du fléau, sans le chevaucher */ lueurObj(c,x,y-R,R+50,R+50,l); c.save(); c.translate(x,y-R); c.lineWidth=6; c.strokeStyle='#343a40';
    ['#ff6b6b','#fff','#4dabf7','#fff','#ffd43b','#fff'].forEach((k,i)=>{ c.fillStyle=k; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,i*1.047,(i+1)*1.047); c.closePath(); c.fill(); });
    c.beginPath(); c.arc(0,0,R,0,7); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,20,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-41,-48,21,13,-.6,0,7); c.fill(); c.restore(); }
  function boule(c,x,y,l=0){ const R=48; lueurObj(c,x,y-R,R+50,R+50,l); c.save(); c.translate(x,y-R); const g=c.createRadialGradient(-16,-18,6,0,0,R); g.addColorStop(0,'#f1f3f5'); g.addColorStop(1,'#868e96');
    c.fillStyle=g; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(0,0,R,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(52,58,64,.55)'; c.lineWidth=3; for(const k of [-.5,.5]){ c.beginPath(); c.ellipse(0,0,R*.9,R*.35,k,0,7); c.stroke(); } c.restore(); }
  function coussin(c,x,y,l=0,s=1){ lueurObj(c,x,y-80*s,190*s,120*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-150,-10); c.quadraticCurveTo(-170,-80,-140,-150); c.quadraticCurveTo(0,-170,140,-150); c.quadraticCurveTo(170,-80,150,-10); c.quadraticCurveTo(0,6,-150,-10); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fcc2d7'; c.beginPath(); c.arc(0,-80,16,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(166,30,77,.4)'; c.lineWidth=4; for(const [a,b] of [[-70,-120],[70,-120],[-70,-40],[70,-40]]){ c.beginPath(); c.moveTo(0,-80); c.lineTo(a*.6,b*.6-32); c.stroke(); } c.restore(); }
  function pot(c,x,y,l=0){ lueurObj(c,x,y-65,120,100,l); c.save(); c.translate(x,y); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=6; c.beginPath(); c.roundRect(-58,-120,116,120,10); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(0,-120,58,14,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-40,-84,80,44,6); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-14,-62,12,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.arc(14,-62,12,0,7); c.fill();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(30,-120); c.quadraticCurveTo(40,-96,34,-80); c.quadraticCurveTo(26,-96,22,-118); c.fill(); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(0,-120,60,Math.PI*1.08,Math.PI*1.92); c.stroke(); c.restore(); }
  function conserve(c,x,y,l=0){ lueurObj(c,x,y-90,130,130,l); c.save(); c.translate(x,y); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(-75,-190,150,190,10); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.fillRect(-75,-150,150,110); c.strokeRect(-75,-150,150,110); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-95,30,0,7); c.fill(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(16,-122,10,18,.6,0,7); c.fill(); c.restore(); }

  /* l'angle du fléau, scène par scène */
  function angle(T){ if(T<bal) return 0;
    if(T<gro) return -AMAX*douxE(entreE(T,tOh1-.1,tOh1+1.1));
    if(T<q){ let a=-AMAX*(1-douxE(entreE(T,tMaint-.2,tMaint+.9))); const w=entreE(T,tPose2+.5,tOh2+.6); if(w>0&&w<1) a+=Math.sin(w*Math.PI*3)*.06*(1-w);
      a+=AMAX*douxE(entreE(T,tOh2+.4,tDesc2+.2)); return a; }
    return AMAX; }
  /* un objet qu'on pose : il tombe d'en haut sur son plateau (u : 0 → 1) */
  const pose=(T,t)=>douxE(entreE(T,t-.2,t+.5));

  function dessiner(T){
    if(T>=j){ K.debut('maison'); const z=entreE(T,tCoussinJ-.5,tCoussinJ+.1), z2=entreE(T,tBoite-.5,tBoite+.1), lq=luMS(T,tLequelJ-.3,tLequelJ+1.6)*.6;
      if(z>0){ fond.save(); fond.globalAlpha=z; coussin(fond,880,960,Math.max(luMS(T,tCoussinJ-.3,tCoussinJ+1.2)*.9,lq),1.7); fond.restore(); }
      if(z2>0){ fond.save(); fond.globalAlpha=z2; fond.translate(1450,960); fond.scale(1.6,1.6); conserve(fond,0,0,Math.max(luMS(T,tBoite-.3,tBoite+1.2)*.9,lq)); fond.restore(); }
      K.nuit(T); return; }
    K.debut('atelier');
    /* miniature : le titre est en haut ; on cache le panneau à outils (mur nu) pour qu'il ne passe pas dessous */
    if(window.MINI){ fond.fillStyle='#ead9c0'; fond.fillRect(700,50,900,300); fond.strokeStyle='rgba(138,90,43,.18)'; fond.lineWidth=4; for(let y=60;y<350;y+=110){ fond.beginPath(); fond.moveTo(700,y); fond.lineTo(1600,y); fond.stroke(); } }
    const a=angle(T), [lx,ly]=plat(a,-1), [rx,ry]=plat(a,1);
    if(T<bal){ { const lb=luMS(T,tBal0-.3,tLourd0+.8)*.9; balance(fond,a,{l:lb,lp:[lb,lb]}); } if(T<acc+3.5) ceintureMS(fond,1760,230,.7); K.nuit(T); return; }
    if(T<gro){ balance(fond,a,{lp:[0,luMS(T,tMonte1-.4)*.9]});
      const u1=pose(T,tBrique1), u2=pose(T,tEponge1);
      if(u1>0) brique(fond,lx,ly-(1-u1)*300,luMS(T,tBrique2-.3,tLourde1+1)*.9);
      if(u2>0) eponge(fond,rx,ry-(1-u2)*300,luMS(T,tLeponge-.3)*.9);
      K.nuit(T); return; }
    if(T<q){ balance(fond,a,{lp:[0,luMS(T,tDesc2-.4,tDire2-.4)*.9]});
      /* la brique et l'éponge s'en vont */
      const v=1-entreE(T,tMaint-.3,tMaint+.3); if(v>0){ fond.save(); fond.globalAlpha=v; brique(fond,lx,ly); eponge(fond,rx,ry); fond.restore(); }
      /* le ballon et la boule : d'abord posés PAR TERRE devant l'établi, puis montés sur leur plateau (relecture 4 : plus rien ne flotte) */
      const zb=entreE(T,tBallon2-.4,tBallon2+.2), zp=entreE(T,tBoule2-.4,tBoule2+.2), u=douxE(entreE(T,tPose2-.1,tPose2+.7)), arc=Math.sin(Math.PI*u)*140;
      const bx=SOLB[0]+(lx-SOLB[0])*u, by=1060+(ly-1060)*u-arc, px=SOLP[0]+(rx-SOLP[0])*u, py=1060+(ry-1060)*u-arc;
      if(zb>0){ fond.save(); fond.globalAlpha=zb; if(u<.05) ombreMS(fond,bx,1058,74,13); ballon(fond,bx,by,Math.max(luMS(T,tGros2-.3,tLourd2+.6)*.7,0)); fond.restore(); }
      if(zp>0){ fond.save(); fond.globalAlpha=zp; if(u<.05) ombreMS(fond,px,1058,50,10); boule(fond,px,py,luMS(T,tDesc2-.5,tDire2-.4)*.95); fond.restore(); }
      K.nuit(T); return; }
    /* la question : coussin à gauche (en haut), pot de peinture à droite (en bas) */
    const R=T>=r, pale=!R&&T>=tLequel-.4?luMS(T,tLequel-.4)*.55:0;
    balance(fond,a,{lp:[0,R?luMS(T,tPlateauR-.3,tPotR+1.2)*.95:luMS(T,tPlateauxQ-.3,tPlateauxQ+1.4)*.6],l:!R?luMS(T,tPlateauxQ-.3,tPlateauxQ+1.4)*.5:0});
    const zc=entreE(T,tCoussinQ-.5,tCoussinQ+.1), zpo=entreE(T,tPotQ-.5,tPotQ+.1);
    if(zc>0){ fond.save(); fond.globalAlpha=zc; coussin(fond,lx,ly,Math.max(pale,R?luMS(T,tCoussinR-.3)*.8:luMS(T,tCoussinQ-.3,tCoussinQ+1.2)*.8)); fond.restore(); }
    if(zpo>0){ fond.save(); fond.globalAlpha=zpo; pot(fond,rx,ry,Math.max(pale,R?luMS(T,tPotR-.3,tCoussinR-.4)*.95:luMS(T,tPotQ-.3,tPotQ+1.2)*.8)); fond.restore(); }
    K.nuit(T); }

  miniMS(tDire2+.4,'<span style="color:#e8590c">Gros</span> ne veut pas dire <span style="color:#e8590c">lourd</span> !',{x:560,w:1320,y:24,fs:84,bas:830,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<bal) T<tBal0-.3?g.ouvre():g.montre();
      else if(T<gro) T<tOh1-.3?g.montre():T<tLourde1-.3?g.regarde():g.fier();
      else if(T<q) T<tLourd2-.3?g.montre():T<tPose2-.3?g.reflechit():T<tLourde2-.3?g.regarde():g.fier();
      else if(T<r) T<tLequel-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tDescR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
