/* MOYENNE SECTION, SHORT 27 « Les quilles » (ms_pb_retrait), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §2.
   Cinq quilles debout, Ti Margo lance la boule : une tombe, il en reste quatre debout. Question : six quilles, deux tombent ;
   cartes à points verte (5) à gauche, ORANGE (4) au milieu, violette (2) à droite → l'orange (on compte celles qui restent debout). */
FILMS['pb-retrait']=function(outils){
  const AX=[150,345,540,735,930], AY=720, AH=330, QX=[120,288,456,624,792,960], QY=640, QH=275, CX=[200,540,880], CY=935, CS=180;
  const DUR={'00-accroche':13.777,'01-question':12.717,'01b-reponse':20.505,'02-jeu':14.874};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tQuilles=m0('quilles',1), tCinq=m0('cinq'), tLance=m0('lance'), tBoum=m0('boum'), tTombe=m0('tombe'), tQuatre=m0('quatre');
  const mq=m('01-question'), tSix=mq('six'), tBoumQ=mq('boum'), tTombent=mq('tombent'), tRestent=mq('restent'), tCarte=mq('carte');
  const mr=m('01b-reponse'), tDebout=mr('debout'), cR=[mr('une'),mr('encore',1),mr('encore',2),mr('encore',3)], t4=mr('quatre',2), tOrange=mr('orange');
  const mj=m('02-jeu'), tPose=mj('pose'), tLanceJ=mj('lance'), tCombienJ=mj('combien'), tBye=mj('bientot');
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function decor(c){ /* l'allée du jardin : le ciel, la haie, l'allée de sable qui monte vers le fond */
    const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,420); nuageMS(c,800,250,.7);
    c.fillStyle='#2b8a3e'; for(let x=-40;x<1120;x+=90){ c.beginPath(); c.arc(x,400,70,0,7); c.fill(); } c.fillRect(0,400,1080,60);
    c.fillStyle='#69db7c'; c.fillRect(0,440,1080,1480);
    c.fillStyle='#ffe8a8'; c.strokeStyle='#e0b85c'; c.lineWidth=8; c.beginPath(); c.moveTo(60,440); c.lineTo(1020,440); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(200,150,60,.25)'; for(let k=0;k<60;k++){ c.beginPath(); c.arc((k*233)%1000+40,470+(k*157)%1420,4+k%3,0,7); c.fill(); } }
  /* une quille : (x, y) = le milieu du bas, h = sa hauteur ; a = penchée (elle tombe autour de son pied) */
  function quille(c,x,y,h,{a=0,l=0}={}){ if(l>0) lueurMS(c,x+Math.sin(a)*h*.45,y-Math.cos(a)*h*.45,h*.34,h*.62,l); c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round';
    const w=h*.2; c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.moveTo(-w*.55,0); c.bezierCurveTo(-w*1.25,-h*.3,-w*.95,-h*.5,-w*.38,-h*.64); c.bezierCurveTo(-w*.25,-h*.7,-w*.75,-h*.82,-w*.6,-h*.9);
    c.bezierCurveTo(-w*.45,-h*1.02,w*.45,-h*1.02,w*.6,-h*.9); c.bezierCurveTo(w*.75,-h*.82,w*.25,-h*.7,w*.38,-h*.64); c.bezierCurveTo(w*.95,-h*.5,w*1.25,-h*.3,w*.55,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; for(const yy of [-.7,-.75]){ c.beginPath(); c.roundRect(-w*.42,h*yy-h*.018,w*.84,h*.036,3); c.fill(); }
    c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(-w*.35,-h*.35,w*.12,h*.1,0,0,7); c.fill(); c.restore(); }
  /* la boule */
  function boule(c,x,y,r,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); const g=c.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r); g.addColorStop(0,'#748ffc'); g.addColorStop(1,'#364fc7');
    c.fillStyle=g; c.strokeStyle='#1c2a7a'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='#1c2a7a'; for(const [a,b] of [[-.2,-.4],[.2,-.42],[0,-.1]]){ c.beginPath(); c.arc(a*r,b*r,r*.11,0,7); c.fill(); } c.restore(); }
  /* la boule roule de la main de Ti Margo vers (x, y), entre a et b, puis repart vers le fond et disparaît */
  function lancer(c,T,a,b,x,y){ if(T<a||T>b+1) return; const u=douxE(entreE(T,a,b)), v=entreE(T,b,b+1);
    const px=640+(x-640)*u+v*120, py=1060+(y-1060)*u-v*260, r=62*(1-.25*u)*(1-.5*v); c.save(); c.globalAlpha=1-v; boule(c,px,py,r,T*6); c.restore(); }
  /* une quille qui tombe : debout jusqu'à t, couchée à (lx, ly) ensuite */
  function tombe(c,x,y,h,t,lx,ly,dir,l){ const u=douxE(entreE(T0,t-.25,t+.35)); const px=x+(lx-x)*u, py=y+(ly-y)*u; quille(c,px,py,h,{a:dir*1.5*u,l}); }
  let T0=0;
  /* une bouteille en plastique (le jeu) */
  function bouteille(c,x,y,{a=0,l=0,s=1.2}={}){ if(l>0) lueurMS(c,x,y-130*s,80*s,140*s,l); c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#1c7ed6'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-45,-170,90,170,18); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-45,-150); c.quadraticCurveTo(-40,-200,-14,-214); c.lineTo(14,-214); c.quadraticCurveTo(40,-200,45,-150); c.fill(); c.stroke();
    c.fillStyle='#fa5252'; c.beginPath(); c.roundRect(-17,-240,34,28,6); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.fillRect(-44,-110,88,40); c.restore(); }

  function dessiner(T){ K.debut(); T0=T;
    if(T>=jeu){ const l=luMS(T,tCombienJ-.3,tBye)*.6, X=[140,295,450,605,760,915];
      X.forEach((x,k)=>{ const z=entreE(T,tPose-.4+k*.15,tPose+k*.15); if(z<=0) return; fond.save(); fond.globalAlpha=z;
        if(k>=4){ const u=douxE(entreE(T,tLanceJ+.3+(k-4)*.2,tLanceJ+.9+(k-4)*.2)); bouteille(fond,x+([740,1060][k-4]-x)*u,880+120*u,{a:-1.5*u,l:0}); }
        else bouteille(fond,x,880,{l}); fond.restore(); });
      { const u=entreE(T,tLanceJ-.6,tLanceJ+.3), v=entreE(T,tLanceJ+.3,tLanceJ+1.1); if(u>0&&v<1){ fond.save(); fond.globalAlpha=1-v; balleMA(fond,-80+900*douxE(u)+v*100,1060-220*douxE(u)-v*120,70*(1-.4*v)); fond.restore(); } }
      K.nuit(T); return; }
    if(T<q){ /* cinq quilles ; la boule fait tomber celle de droite */
      AX.forEach((x,k)=>{ let l=Math.max(luMS(T,tCinq-.3,tLance-.3)*.7); if(k<4) l=Math.max(l,luMS(T,tQuatre-.3)*.8);
        if(k===4) tombe(fond,x,AY,AH,tTombe-.4,1045,835,-1,0); else quille(fond,x,AY,AH,{l}); });
      lancer(fond,T,tLance,tBoum,900,AY-30);
      if(T<tQuilles+1.5) ceintureMS(fond,540,300,.7);
      K.nuit(T); return; }
    const R=T>=r;
    /* six quilles ; les deux de droite tombent et se couchent devant */
    QX.forEach((x,k)=>{ let l=0;
      if(!R) l=Math.max(luMS(T,tSix-.3,tBoumQ-.3)*.7,k<4?luMS(T,tRestent-.3,tCarte)*.7:0);
      else if(k<4){ const n=nb(T,cR); l=k<n?(k===n-1?Math.max(.45,lueurMA(T,cR[k]-.1,cR[k]+.8)):.4):0; if(T>=t4-.3) l=Math.max(l,luMS(T,t4-.3)*.8); }
      if(k===4) tombe(fond,x,QY,QH,tTombent-.6,705,770,-1,0); else if(k===5) tombe(fond,x,QY,QH,tTombent-.4,1035,770,-1,0); else quille(fond,x,QY,QH,{l}); });
    lancer(fond,T,tBoumQ-.9,tBoumQ,860,QY-30);
    if(R){ const n=nb(T,cR); if(n>0&&T<cR[n-1]+.9) mainMA(dev,QX[n-1]+30,QY-110,1,1); }
    [['vert',5],['orange',4],['violet',2]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===1?luMS(T,tOrange-.3):0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMSv(tQuatre+1,'Combien <span style="color:#e8590c">restent debout</span>&nbsp;?',{y:925,fs:64,x:50,w:980});
  const f=K.film({ titre:'Les quilles', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tLance-.3?g.montre():(T<tBoum+.2?g.donne():(T<tQuatre-.3?g.regarde():g.fier()));
      else if(T<r) T<tBoumQ-.9?g.montre():(T<tBoumQ+.2?g.donne():(T<K.fin('01-question')?g.montre():g.ecoute()));
      else if(T<jeu) T<tOrange-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
