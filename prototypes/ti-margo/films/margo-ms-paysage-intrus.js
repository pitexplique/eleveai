/* MOYENNE SECTION 35 « La barrière du jardin » (ms_motif_intrus), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §2.
   Je dis le motif tout haut ; là où ça ne va plus, j'ai trouvé l'intrus. La barrière : rouge, blanche (× 4), la 6e est bleue → repeinte en blanc.
   Question : la barrière de la voisine, jaune, verte… la 6e est ORANGE ; trois planches marquées d'une étoile :
   la 3e (jaune, à gauche), la 6e (orange, au milieu), la 8e (verte, à droite) → l'orange. 12 s de silence. Ti Margo seul. */
FILMS['intrus']=function(){
  const XP=k=>740+k*152, WP=118, YH=360, YB=935, POT=[600,1035];   /* relecture 4 : la 8e planche loin du bord droit, le pot loin de la 1re */
  const COUL={rouge:['#e03131','#a51d1d'],blanche:['#f8f9fa','#868e96'],bleue:['#1c7ed6','#0b4f8a'],jaune:['#ffd43b','#c99700'],verte:['#40c057','#237a35'],orange:['#fd7e14','#b4510a']};
  const RB=['rouge','blanche','rouge','blanche','rouge','bleue','rouge','blanche'], JV=['jaune','verte','jaune','verte','jaune','orange','jaune','verte'], ETO=[2,5,7];
  const K=kitMS({'00-accroche':12.78,'01-dire':12.98,'02-intrus':20.618,'03-question':14.533,'03b-reponse':17.985,'04-jeu':18.709},
    {jardin:c=>jardin(c,false),voisine:c=>jardin(c,true),chambre:c=>{ chambreMS(c,{sol:600,fenetre:[560,60,340,310],etagere:[1380,300]}); tapisMS(c,1250,900,700,130); }},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,dire,intr]=K.t;
  const m0=K.m('00-accroche'), tRepeint=m0('repeint'), tRouge0=m0('rouge'), tBlanche0=m0('blanche'), tJoli=m0('joli'), tBetise=m0('betise');
  const m1=K.m('01-dire'), t1=[m1('rouge',1),m1('blanche',1),m1('rouge',2),m1('blanche',2),m1('rouge',3),m1('bleue')], tOh=m1('oh'), tPlus1=m1('plus');
  const m2=K.m('02-intrus'), tBleue2=m2('bleue'), tIntrus2=m2('lintrus'), tRepeins=m2('repeins'), t2=[...Array(8).keys()].map(k=>m2(k%2?'blanche':'rouge',(k>>1)+2)), tVoila=m2('voila');
  const mq=K.m('03-question'), tVoici=mq('voici'), tq=[mq('jaune'),mq('verte')], tQuelle=mq('quelle'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), tr=[mr('jaune',1),mr('verte',1),mr('jaune',2),mr('verte',2),mr('jaune',3),mr('orange',1)], tOrange=mr('orange',2), tIci=mr('ici'), tVerte=mr('verte',3);
  const mj=K.m('04-jeu'), tO=[mj('chaussette',1),mj('cuillere',1),mj('chaussette',2),mj('cuillere',2)], tIntrusJ=mj('intrus'), tTrouve=mj('trouvele'), tBye=mj('bientot');

  /* ---------- le jardin (et celui de la voisine : sa maison rose derrière la barrière) ---------- */
  function jardin(c,voisine){ const g=c.createLinearGradient(0,0,0,620); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,640);
    nuageMS(c,420,150,.9); nuageMS(c,1500,110,.8); c.fillStyle='#ffe066'; c.beginPath(); c.arc(130,100,58,0,7); c.fill();
    if(voisine){ c.save(); c.fillStyle='#fcc2d7'; c.strokeStyle='#a61e4d'; c.lineWidth=7; c.beginPath(); c.rect(1080,250,620,500); c.fill(); c.stroke();
      c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(1030,262); c.lineTo(1390,70); c.lineTo(1750,262); c.closePath(); c.fill(); c.stroke(); c.fillRect(1560,110,60,110); c.restore(); }
    c.fillStyle='#2f9e44'; for(let x=-40;x<1980;x+=110){ c.beginPath(); c.arc(x,640,90,Math.PI,0); c.fill(); }
    const h=c.createLinearGradient(0,620,0,1080); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.fillRect(0,630,1920,450);
    /* les deux traverses de la barrière */
    c.fillStyle='#b07d4f'; c.strokeStyle='#6b4226'; c.lineWidth=6; for(const y of [450,770]){ c.beginPath(); c.roundRect(660,y,1280,40,8); c.fill(); c.stroke(); }
    /* deux tulipes au premier plan, loin des planches */
    for(const [x,co] of [[60,'#f06595'],[395,'#fab005']]){ c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.moveTo(x,1075); c.lineTo(x,1000); c.stroke(); c.fillStyle=co; c.beginPath(); c.moveTo(x-24,995); c.lineTo(x-24,965); c.lineTo(x-10,980); c.lineTo(x,960); c.lineTo(x+10,980); c.lineTo(x+24,965); c.lineTo(x+24,995); c.quadraticCurveTo(x,1015,x-24,995); c.fill(); } }
  /* une planche à bout pointu, centrée en x */
  const planche=(c,x)=>{ c.moveTo(x-WP/2,YB); c.lineTo(x-WP/2,YH); c.lineTo(x,YH-46); c.lineTo(x+WP/2,YH); c.lineTo(x+WP/2,YB); c.closePath(); };
  /* une planche peinte ; neuve = la couleur qui la recouvre de haut en bas (u de 0 à 1) ; l = son halo doré ; pa = la lueur pâle */
  function plancheP(c,k,nom,{l=0,pa=0,z=1,neuve=null,u=0}={}){ if(z<=0) return; const x=XP(k); if(pa>0){ lueurMS(c,x,(YH+YB)/2,165,360,pa); lueurMS(c,x,YH-20,110,90,pa*.8); } if(l>0){ lueurMS(c,x,(YH+YB)/2,140,360,l*.75); haloMS(c,cc=>planche(cc,x),l,{ep:24}); }
    c.save(); if(z!==1){ c.translate(x,YB); c.scale(1,z); c.translate(-x,-YB); } c.lineJoin='round';
    const [co,tr]=COUL[nom]; c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); planche(c,x); c.fill();
    if(neuve&&u>0){ c.save(); c.clip(); c.fillStyle=COUL[neuve][0]; c.fillRect(x-WP,YH-60,WP*2,(YB-YH+60)*u); c.restore(); }
    if(neuve&&u>=1) c.strokeStyle=COUL[neuve][1];   /* relecture 4 : repeinte, le contour prend aussi la nouvelle couleur */
    c.stroke(); c.strokeStyle='rgba(0,0,0,.12)'; c.lineWidth=4; for(const d of [-26,8,32]){ c.beginPath(); c.moveTo(x+d,YH+40); c.lineTo(x+d,YB-40); c.stroke(); }
    c.fillStyle='#868e96'; for(const y of [470,790]){ c.beginPath(); c.arc(x,y,7,0,7); c.fill(); } c.restore(); }
  /* le pinceau : (x, y) = l'endroit où on le tient ; a = l'angle (0 : poils en haut, π : poils en bas) ; co = la peinture des poils */
  function pinceau(c,x,y,a,co='#f8f9fa'){ c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=5;
    c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(-11,-96,22,170,10); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(-20,-130,40,40,5); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(-20,-128); c.lineTo(-24,-176); c.quadraticCurveTo(0,-196,24,-176); c.lineTo(20,-128); c.closePath(); c.fill();
    c.fillStyle=co; c.beginPath(); c.moveTo(-23,-166); c.quadraticCurveTo(0,-200,23,-166); c.quadraticCurveTo(0,-176,-23,-166); c.fill(); c.restore(); }
  /* le pot de peinture blanche, au premier plan (devant le manche du pinceau) */
  function pot(c){ const [x,y]=POT; ombreMS(c,x,y+4,80,14); c.save(); c.lineJoin='round'; c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=6;
    c.beginPath(); c.moveTo(x-62,y-110); c.lineTo(x-56,y); c.lineTo(x+56,y); c.lineTo(x+62,y-110); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(x,y-110,62,16,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-40,y-80,80,46,8); c.fill(); c.restore(); }
  /* une étoile dorée, au-dessus d'une planche */
  function etoile(c,x,y,R,z=1,l=0){ if(z<=0) return; R*=z; if(l>0) lueurMS(c,x,y,R*1.9,R*1.9,l); c.save(); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=6; c.lineJoin='round'; c.beginPath();
    for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?R*.45:R; c.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* les objets du jeu */
  function cuillere(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y,70*s,130*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-9,-10,18,140,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-50,30,46,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-9,-62,8,16,0,0,7); c.fill(); c.restore(); }
  function fourchette(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y,70*s,130*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-8,0,16,110,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-22,-30,44,34,8); c.fill(); c.stroke(); for(const d of [-16,-5.5,5.5,16]){ c.beginPath(); c.roundRect(d-3.5,-86,7,60,3); c.fill(); c.stroke(); } c.restore(); }
  /* relecture 4 : la cuillère et la fourchette tiennent debout dans un verre posé par terre */
  function verre(c,x,yBas){ c.save(); c.lineJoin='round'; c.fillStyle='rgba(165,216,255,.55)'; c.strokeStyle='#4c8fbf'; c.lineWidth=5;
    c.beginPath(); c.moveTo(x-52,yBas-160); c.lineTo(x+52,yBas-160); c.lineTo(x+44,yBas); c.lineTo(x-44,yBas); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x-38,yBas-146,12,120); c.restore(); }
  function chaussette(c,x,yBas,s,coul){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-34,-190); c.lineTo(26,-190); c.lineTo(26,-60); c.quadraticCurveTo(70,-58,70,-24); c.quadraticCurveTo(70,0,40,0); c.lineTo(-14,0); c.quadraticCurveTo(-34,0,-34,-24); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-32,-186,56,30); c.restore(); }

  const dit=(T,t)=>lueurMA(T,t,t+.45,.15);
  /* le pinceau : dans la main pendant l'accroche ; dans le pot ensuite ; il vole repeindre la planche 6 (02) puis l'orange (03b) */
  const DANS_POT=[POT[0]+2,POT[1]-235], A_POT=Math.PI-.12,   /* relecture 7 : moins penché, les poils restent dans le pot */
    A_MAIN=.35;
  const ALLER=(t,co)=>({t0:t-1.65,t1:t-.45,t2:t+1.05,t3:t+2.25,co});
  const VOLS=[ALLER(tRepeins,'#f8f9fa'),ALLER(tIci+.35,'#40c057')];
  /* relecture 4 : le pinceau ne vole plus seul. Une main de grand (le bras vient du haut de l'image) le prend dans le pot, repeint, le repose ;
     au début, il quitte la main de Ti Margo en fondu et réapparaît dans le pot. */
  const prise=(x,y,a)=>[x-40*Math.sin(a),y+40*Math.cos(a)];
  /* relecture 6 : le bras tombe presque droit (dx = son décalage en haut) : il ne passe plus sur les planches voisines */
  function brasGrand(c,gx,gy,ouverte=false,dx=0){ const sx=gx+18+dx, sy=-60; if(gy<-30) return; c.save(); c.lineCap='round'; c.lineJoin='round';
    for(const [k,w] of [['rgba(0,0,0,.45)',54],['#7048e8',46]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(sx,(sy+gy)/2,gx+18,gy-20); c.stroke(); }
    c.fillStyle='#e8b48c'; c.strokeStyle='#8a4f22'; c.lineWidth=5; c.beginPath(); if(ouverte) c.ellipse(gx+6,gy-8,30,24,0,0,7); else c.roundRect(gx-30,gy-26,60,52,18); c.fill(); c.stroke();
    if(!ouverte){ c.lineWidth=3; for(const d of [-12,2,16]){ c.beginPath(); c.moveTo(gx-30,gy+d); c.lineTo(gx-12,gy+d); c.stroke(); } } c.restore(); }
  function lePinceau(T){ const pA=[XP(5),0], gP=prise(...DANS_POT,A_POT);
    if(T<dire){ if(T<acc+1.6) return; const [hx,hy]=mainPxMS(); pinceau(dev,hx+6,hy-6,A_MAIN); return; }
    if(T<dire+.8){ const [hx,hy]=mainPxMS(), u=entreE(T,dire,dire+.8); dev.save(); dev.globalAlpha=1-u; pinceau(dev,hx+6,hy-6,A_MAIN); dev.globalAlpha=u; pinceau(dev,...DANS_POT,A_POT); dev.restore(); return; }
    for(const v of VOLS){ if(T<v.t0-.6||T>v.t3+.6) continue; const yP=YH-46+(YB-30-YH+46)*douxE(entreE(T,v.t1,v.t2)), haut=[pA[0],YH-46-170];
      /* la main descend du haut jusqu'au pot, et remonte après */
      if(T<v.t0||T>v.t3){ pinceau(dev,...DANS_POT,A_POT); const u=T<v.t0?douxE(entreE(T,v.t0-.6,v.t0)):1-douxE(entreE(T,v.t3,v.t3+.6)); brasGrand(dev,gP[0],gP[1]-(1-u)*(gP[1]+120),u<1); return; }
      let x,y,a;
      /* du pot à la planche, et retour : la main sort par le haut de l'image et redescend au bon endroit (rien ne passe devant les planches) */
      const HORS=-240, droit=(a,k)=>a+(Math.PI-a)*Math.min(1,Math.max(0,k)), etape=(P,Q,aP,aQ,u)=>u<.55?[P[0],P[1]+(HORS-P[1])*douxE(u/.55),droit(aP,u/.2)]:[Q[0],HORS+(Q[1]-HORS)*douxE((u-.55)/.45),droit(aQ,(1-u)/.14)];
      if(T<v.t1) [x,y,a]=etape(DANS_POT,[haut[0],YH-46-180],A_POT,Math.PI,entreE(T,v.t0,v.t1));
      else if(T<v.t2){ [x,y,a]=[pA[0]+Math.sin(T*18)*14,yP-180,Math.PI]; }
      else [x,y,a]=etape([pA[0]+Math.sin(v.t2*18)*14,YB-30-180],DANS_POT,Math.PI,A_POT,entreE(T,v.t2,v.t3));
      pinceau(dev,x,y,a,v.co); brasGrand(dev,...prise(x,y,a),false,x>680?62:0); return; }
    pinceau(dev,...DANS_POT,A_POT); }
  const peint=(T,v)=>douxE(entreE(T,v.t1,v.t2));

  function dessiner(T){
    if(T>=j){ /* le jeu : chaussette, cuillère, chaussette, cuillère… et une fourchette, l'intrus */
      K.debut('chambre'); const X=k=>740+k*262, Y=985;
      tO.forEach((t,k)=>{ const z=zoom(T,t-.1,.35); if(z<=0) return; ombreMS(fond,X(k),Y,110,18); fond.save(); fond.translate(X(k),Y); fond.scale(z,z); fond.translate(-X(k),-Y);
        k%2?(cuillere(fond,X(k),Y-247,1.9),verre(fond,X(k),Y)):chaussette(fond,X(k)-14,Y,1.6,'#f06595'); fond.restore(); });
      { const z=zoom(T,tIntrusJ-.2,.35); if(z>0){ const l=luMS(T,tTrouve-.3,tBye+.4)*.9; ombreMS(fond,X(4),Y,110,18); fond.save(); fond.translate(X(4),Y); fond.scale(z,z); fond.translate(-X(4),-Y); fourchette(fond,X(4),Y-220,2,l); verre(fond,X(4),Y); fond.restore(); } }
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r; K.debut('voisine');
      const v=VOLS[1], u=R?peint(T,v):0;
      JV.forEach((n,k)=>{ let l=0, pa=0;
        if(!R){ if(k<2) l=dit(T,tq[k]); if(ETO.includes(k)) pa=luMS(T,tMontre-.3)*1; }
        else { if(k<6) l=dit(T,tr[k]); if(k===5) l=Math.max(l,luMS(T,tr[5]+.4,tOrange-.4)*.55,luMS(T,tOrange-.3)); }
        plancheP(fond,k,n,{l,pa,z:zoom(T,tVoici-.3+k*.08,.25),neuve:k===5?'verte':null,u:k===5?u:0}); });
      ETO.forEach((k,i)=>etoile(fond,XP(k),YH-110,44,zoom(T,tQuelle-.3+i*.18,.4),!R?luMS(T,tMontre-.3)*.6:(k===5?luMS(T,tOrange-.3)*.9:0)));
      lePinceau(T); pot(dev); K.nuit(T); return; }
    K.debut('jardin');
    const v=VOLS[0], u=T>=intr?peint(T,v):0;
    RB.forEach((n,k)=>{ let l=0;
      if(T<dire){ if(k===0) l=dit(T,tRouge0); if(k===1) l=dit(T,tBlanche0); l=Math.max(l,luMS(T,tJoli-.3,tJoli+1.2)*.6); }
      else if(T<intr){ if(k<6) l=dit(T,t1[k]); if(k===5) l=Math.max(l,luMS(T,t1[5]+.4)*.8); }
      else { if(k===5) l=luMS(T,intr-.3,v.t0)*.9; const p=t2[k]; l=Math.max(l,dit(T,p),luMS(T,tVoila-.3)*.8); }
      plancheP(fond,k,n,{l,neuve:k===5?'blanche':null,u:k===5?u:0}); });
    lePinceau(T); pot(dev);
    if(T<acc+6.4) ceintureMS(fond,1700,196,1.05);
    K.nuit(T); }

  miniMS(tMontre+.9,'Où est <span style="color:#d9480f">l’intrus</span> ?',{x:640,w:1200,y:24,fs:96,bas:18,px:740,pw:1140});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); scene.x=X_MS(225); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<dire) T<tBetise-.4?g.vers(372,640):(g.vers(372,640),P.tetZ=.16,P.paupiere=-1.1);
      else if(T<intr) T<dire+.8?g.ouvre():T<tOh-.2?g.montre():g.oups();
      else if(T<q) T<tRepeins-1.3?g.montre():T<VOLS[0].t3?g.regarde():T<tVoila-.3?g.montre():g.fier();
      else if(T<r) T<tVoici-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tr[0]-.3?g.ecoute():T<tOrange-.3?g.montre():T<tIci?g.fier():T<VOLS[1].t3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit(); P.jaw=.35; } } });
  f.question.rebours=12; return f;
};
