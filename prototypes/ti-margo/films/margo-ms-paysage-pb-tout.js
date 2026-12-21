/* MOYENNE SECTION 26 « Le pique-nique » (ms_pb_tout), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §1.
   Combien en tout ? Je continue à compter : quatre sandwichs sur la nappe, deux de plus sortent du panier → cinq, six.
   Question : trois pommes dans le panier, Ti Margo en tient deux au-dessus ; cartes à points verte (4) à gauche, ORANGE (5) au milieu,
   violette (6) à droite → l'orange. 12 s de silence. */
FILMS['pb-tout']=function(){
  /* les sandwichs : quatre au fond de la nappe, les deux du panier devant */
  const SW=262, SX=[770,1050,1330,1610,940,1230], SY=[700,700,700,700,890,890], PAN=[1740,1060];
  /* la question : le grand panier à cinq places, les cartes */
  const PX=[940,1090,1240,1390,1540], PY=520, PR=58, HY=330, CX=[800,1240,1680], CY=845, CS=225;
  const K=kitMS({'00-accroche':9.156,'01-quatre':15.352,'02-ajout':21.567,'03-question':11.979,'03b-reponse':18.242,'04-jeu':14.307},
    {pre:decorPre,verger:decorVerger,table:decorTable},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,quatre,ajout]=K.t;
  const m0=K.m('00-accroche'), tPique=m0('piquenique'), tSandw0=m0('sandwichs'), tNappe=m0('nappe');
  const m1=K.m('01-quatre'), c1=[m1('un',1),m1('encore',1),m1('encore',2),m1('encore',3)], t4=m1('quatre',2);
  const m2=K.m('02-ajout'), tOh=m2('oh'), tPanier=m2('panier'), tAjoute=m2('ajoute'), tCombien2=m2('combien'), tQuatre2=m2('quatre'),
    tE5=m2('encore',2), t5=m2('cinq'), tE6=m2('encore',3), t6=m2('six',1), tTout2=m2('tout',2);
  const mq=K.m('03-question'), tPanierQ=mq('panier'), tTroisQ=mq('trois'), tAjouteQ=mq('jajoute'), tDeuxQ=mq('deux'), tCombienQ=mq('combien'), tCarte=mq('carte');
  const mr=K.m('03b-reponse'), tTroisR=mr('trois'), tJajR=mr('jajoute'), tE4=mr('encore',1), t4R=mr('quatre'), tE5R=mr('encore',2), t5R=mr('cinq',1), tToutR=mr('tout'), tOrange=mr('orange');
  const mj=K.m('04-jeu'), tPoseJ=mj('pose'), tAjouteJ=mj('ajoute'), tCombienJ=mj('combien'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function ciel(c,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,h);
    nuageMS(c,1250,120,.9); nuageMS(c,620,90,.6); }
  function pre(c,haut){ const g=c.createLinearGradient(0,haut,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,haut,1920,1080-haut);
    c.fillStyle='rgba(43,138,62,.35)'; for(let k=0;k<70;k++){ const x=(k*277)%1920, y=haut+30+(k*131)%(1060-haut); c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y-18); c.lineTo(x+12,y); c.fill(); } }
  function riviere(c){ /* les collines au loin, la rivière qui serpente */
    c.fillStyle='#a9e34b'; for(const [x,rx] of [[300,520],[1100,640],[1800,480]]){ c.beginPath(); c.ellipse(x,420,rx,150,0,Math.PI,0); c.fill(); }
    c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(0,420); c.bezierCurveTo(500,380,900,470,1920,410); c.lineTo(1920,480); c.bezierCurveTo(900,540,500,450,0,500); c.closePath(); c.fill();
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.lineCap='round'; for(const [x,y] of [[300,450],[760,470],[1250,470],[1650,440]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y-4); c.stroke(); } }
  function decorPre(c){ ciel(c,420); riviere(c); pre(c,480);
    /* la grande nappe à carreaux, vue un peu de haut */
    const A=[690,600], B=[1830,600], C=[1900,1000], D=[600,1000], L=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u], nx=9, ny=5;
    const pt=(i,j)=>L(L(A,B,i/nx),L(D,C,i/nx),j/ny);
    c.save(); c.fillStyle='rgba(40,60,30,.25)'; c.beginPath(); c.moveTo(A[0]+10,A[1]+14); c.lineTo(B[0]+10,B[1]+14); c.lineTo(C[0]+10,C[1]+14); c.lineTo(D[0]+10,D[1]+14); c.closePath(); c.fill();
    for(let i=0;i<nx;i++) for(let jj=0;jj<ny;jj++){ c.fillStyle=(i+jj)%2?'#fff5f5':'#ff8787'; const p=[pt(i,jj),pt(i+1,jj),pt(i+1,jj+1),pt(i,jj+1)]; c.beginPath(); p.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); }
    c.strokeStyle='#c92a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.lineTo(...D); c.closePath(); c.stroke(); c.restore(); }
  function decorVerger(c){ ciel(c,420); riviere(c); pre(c,480); }
  function decorTable(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,560); c.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,560); fenetreMS(c,1400,90,380,300);
    /* la grande table de la cuisine */
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(640,560); c.lineTo(1880,560); c.lineTo(1920,1080); c.lineTo(600,1080); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(138,90,43,.18)'; for(let k=1;k<5;k++){ c.fillRect(600,560+k*104,1320,5); } }

  /* ---------- les objets ---------- */
  function sandwich(c,x,y,l){ if(l>0) lueurMS(c,x,y,SW*.75,SW*.55,l); ombreMS(c,x,y+SW*.33,SW*.5,SW*.08,.3); sandwichE(c,x,y,SW); }
  /* le panier du pique-nique : fermé (couvercle), puis ouvert ; dedans, n sandwichs qui dépassent */
  function panier(c,ouvert,n){ const [x,y]=PAN, w=300, h=150; c.save(); c.lineJoin='round';
    c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.arc(x,y-h,w*.3,Math.PI,0); c.stroke();
    for(let k=0;k<n;k++) sandwichE(c,x-60+k*120,y-h-24,150,{a:k?.25:-.25});
    c.fillStyle='#e0b37e'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h,w,h,[8,8,30,30]); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=4; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-w/2,y-h+k*h/4); c.lineTo(x+w/2,y-h+k*h/4); c.stroke(); }
    for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x+k*w/5,y-h); c.lineTo(x+k*w/5,y); c.stroke(); }
    /* le couvercle : posé, puis il bascule derrière */
    const u=douxE(ouvert); if(u<1){ c.save(); c.globalAlpha=1-u; c.translate(0,-90*u); c.fillStyle='#c98a4b'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2-6,y-h-26,w+12,30,10); c.fill(); c.stroke(); c.restore(); }
    c.restore(); }
  /* le grand panier de la question : (x, y) = le haut du panier */
  function grandPanier(c,derriere){ const x=1240, y=PY+22, w=760, h=150; c.save(); c.lineJoin='round';
    if(derriere){ c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x,y,w/2,30,0,0,7); c.fill(); c.restore(); return; }
    c.fillStyle='#e0b37e'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.lineTo(x+w/2-40,y+h); c.lineTo(x-w/2+40,y+h); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=4; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-w/2,y+k*h/4); c.lineTo(x+w/2,y+k*h/4); c.stroke(); } for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(x+k*w/13,y); c.lineTo(x+k*w/14,y+h); c.stroke(); } c.restore();
    c.fillStyle='#c98a4b'; c.beginPath(); c.roundRect(x-w/2-8,y-10,w+16,22,10); c.fill(); c.stroke(); c.restore(); }
  /* la main verte de Ti Margo, ouverte, paume en l'air : (x, y) = le dessus de la paume ; z = elle s'efface */
  function paume(c,x,y,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.lineCap='round'; c.lineJoin='round';
    for(const [k,w] of [['#14602a',40],['#8fc71e',32]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x-100,y+92); c.quadraticCurveTo(x-80,y+46,x-40,y+30); c.stroke(); }
    c.fillStyle='#8fc71e'; c.strokeStyle='#14602a'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y+22,78,26,0,0,7); c.fill(); c.stroke();
    for(const [a,b] of [[66,6],[76,20],[70,34]]){ c.beginPath(); c.ellipse(x+a,y+b,20,11,-.6,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(x-58,y+4,13,22,-.4,0,7); c.fill(); c.stroke(); c.restore(); }
  /* relecture 7 : l'assiette que Ti Margo tient, les deux pommes posées dedans */
  function assiette(c,x,y,z){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(x-104,y); c.quadraticCurveTo(x-80,y+24,x-34,y+26); c.lineTo(x+34,y+26); c.quadraticCurveTo(x+80,y+24,x+104,y); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function pomme(c,x,y,l){ if(l>0) lueurMS(c,x,y,PR*1.5,PR*1.5,l); pommeE(c,x,y,PR); }
  /* une cuillère couchée en long : (x, y) = le milieu */
  function cuillere(c,x,y,l){ if(l>0) lueurMS(c,x,y,80,190,l); c.save(); c.translate(x,y); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-14,-20,28,190,14); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-90,46,72,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-14,-104,12,26,0,0,7); c.fill(); c.restore(); }
  /* la carte de la main : n doigts (6 = une main et un doigt) */
  function carteMain(c,n,l){ if(n<=0) return; const w=n>5?380:260; carteMS(c,330,150,w,230,{lueur:l});
    if(n>5){ mainMS(c,260,250,1.15,5,'#51cf66',{lueur:l*.5}); mainMS(c,420,250,1.15,n-5,'#51cf66',{lueur:l*.5,index:true}); } else mainMS(c,330,250,1.15,n,'#51cf66',{lueur:l*.5,index:true}); }
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('table'); const lc=luMS(T,tCombienJ-.3,tBye)*.6;
      [760,960,1160].forEach((x,k)=>{ const z=entreE(T,tPoseJ-.4+k*.25,tPoseJ+k*.25); if(z>0){ fond.save(); fond.globalAlpha=z; cuillere(fond,x,820,lc); fond.restore(); } });
      [1400,1600].forEach((x,k)=>{ const u=entreE(T,tAjouteJ-.3+k*.3,tAjouteJ+.5+k*.3); if(u>0){ const [a,b]=volMA([1960,700],[x,820],u,120); cuillere(fond,a,b,lc); } });
      K.nuit(T); return; }
    if(T<q){ K.debut('pre');
      /* les sandwichs : les quatre de la nappe, puis ceux qui sortent du panier */
      const ouvert=entreE(T,tPanier-.6,tPanier), vols=[[tAjoute-.3,tAjoute+.6],[tAjoute+.7,tAjoute+1.6]];
      let reste=2; for(const [a] of vols) if(T>=a) reste--;
      panier(fond,ouvert,T>=ajout?reste:0);
      for(let k=0;k<6;k++){ let l=0;
        if(k<4){ if(T>=quatre&&T<ajout){ const n=nb(T,c1); l=k<n?(k===n-1?Math.max(.4,lueurMA(T,c1[k]-.1,c1[k]+.8)):.35):0; if(T>=t4-.3) l=Math.max(l,luMS(T,t4-.3,ajout-.6)*.8); }
          if(T<quatre) l=luMS(T,tSandw0-.3,tNappe+.8)*.6;
          if(T>=ajout) l=Math.max(luMS(T,tQuatre2-.3,tE5-.2)*.8,luMS(T,tTout2-.4)*.7);
          sandwich(fond,SX[k],SY[k],l); continue; }
        if(T<ajout) continue; const [a,b]=vols[k-4]; if(T<a) continue;
        if(k===4) l=Math.max(luMS(T,tE5-.3,tE6-.3)*.9,luMS(T,tTout2-.4)*.7); else l=Math.max(luMS(T,tE6-.3,tTout2-.4)*.9,luMS(T,tTout2-.4)*.7);
        if(T<b){ const [x,y]=volMA([PAN[0]+(k===4?-60:60),PAN[1]-190],[SX[k],SY[k]],entreE(T,a,b),0); /* relecture 7 : tout droit, sous les quatre autres */ sandwichE(fond,x,y,SW); } else sandwich(fond,SX[k],SY[k],l); }
      /* le doigt qui compte */
      if(T>=quatre&&T<ajout){ const n=nb(T,c1); if(n>0&&T<c1[n-1]+.9) mainMA(dev,SX[n-1]+30,SY[n-1]-10,1,1); }
      for(const [t,k] of [[tE5,4],[tE6,5]]) if(T>=t-.2&&T<t+1) mainMA(dev,SX[k]+30,SY[k]-10,1,1);
      /* la carte de la main : 4, puis 5, puis 6 */
      const n=T<quatre?0:(T<ajout?nb(T,c1):(T<tE5-.1?4:(T<tE6-.1?5:6)));
      if(!window.MINI) carteMain(dev,n,Math.max(luMS(T,t4-.3,t4+1.2),luMS(T,tQuatre2-.3,tQuatre2+1),luMS(T,t5-.3,t5+1.2),luMS(T,t6-.3,t6+1.2),luMS(T,tTout2-.4)));
      if(T<acc+4) ceintureMS(fond,1700,250,.7);
      K.nuit(T); return; }
    /* la question : le grand panier, trois pommes dedans, deux tenues au-dessus */
    K.debut('verger'); const R=T>=r;
    grandPanier(fond,true);
    const lt=!R?luMS(T,tTroisQ-.3,tAjouteQ)*.8:Math.max(luMS(T,tTroisR-.3,tJajR)*.9,luMS(T,tToutR-.4)*.7);
    for(let k=0;k<3;k++) pomme(fond,PX[k],PY,lt);
    const desc=[R?entreE(T,tE4-.6,tE4+.4):0,R?entreE(T,tE5R-.6,tE5R+.4):0];
    for(let k=0;k<2;k++){ const u=desc[k]; if(u>=1){ pomme(fond,PX[3+k],PY,Math.max(luMS(T,[tE4,tE5R][k]-.3,[t4R,t5R][k]+1)*.9,luMS(T,tToutR-.4)*.7)); } }
    grandPanier(fond,false);
    /* relecture 4 : « J'ajoute deux pommes » = Ti Margo les tient dans sa main, puis chacune vole de sa main au panier */
    if(T>=tAjouteQ-.3){ const [hx,hy]=mainPxMS(), z=douxE(entreE(T,tAjouteQ-.3,tAjouteQ+.2)), ax=hx+10, ay=hy-14;
      assiette(dev,ax,ay,z*(1-entreE(T,tE5R+.4,tE5R+.8)));
      for(let k=0;k<2;k++){ const u=desc[k]; if(u>=1) continue; const l=!R?luMS(T,tDeuxQ-.3,tCombienQ)*.8:luMS(T,[tE4,tE5R][k]-.4,[tE4,tE5R][k]+.6)*.9, x0=ax+(k?47:-47), y0=ay-PR*.42;
        const w=douxE(u), B=(a,b,d,e)=>(1-w)**3*a+3*(1-w)**2*w*b+3*(1-w)*w*w*d+w**3*e;   /* elle monte tout droit, puis va au panier et y descend */
        const x=u<=0?x0:B(x0,x0,PX[3+k],PX[3+k]), y=u<=0?y0:B(y0,y0-330,PY-330,PY), s=u<=0?.66*z:.66+.34*w;
        dev.save(); dev.translate(x,y); dev.scale(s,s); dev.translate(-x,-y); pomme(dev,x,y,l); dev.restore(); } }
    [['vert',4],['orange',5],['violet',6]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===1?luMS(T,tOrange-.3):0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMS(tTout2+.9,'Combien <span style="color:#e8590c">en tout</span> ?',{x:600,w:1280,y:10,fs:84,bas:830,px:600,pw:1280});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<quatre) T<tPique-.3?g.ouvre():g.montre();
      else if(T<ajout) T<c1[0]-.3?g.reflechit():(T<t4-.2?g.regarde():g.fier());
      else if(T<q) T<tPanier-.3?g.ouvre():(T<tCombien2-.3?g.donne():(T<tTout2-.3?g.regarde():g.fier()));
      else if(T<r) T<tAjouteQ-.3?g.montre():g.donne();
      else if(T<j) T<tE5R+.5?g.donne():(T<tOrange-.3?g.regarde():g.fier());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
