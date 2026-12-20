/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 24 : « Le collier du carnaval » (micro ps_motif_memoire), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§23, numéro 24 à la suite du lot 2). Je regarde bien, je dis les couleurs ;
   quand c'est caché, je m'en souviens. Mot nouveau : je m'en souviens. Aucun nombre dit ni montré.
   Le stand de déguisements de la cour, son présentoir de velours et son rideau rouge qui se ferme.
   Question : le collier rouge, verte, rouge est montré puis caché ; ALORS SEULEMENT les deux plateaux, sur le banc
   → le plateau JAUNE, à gauche (rouge, verte, rouge) ; le bleu, à droite (verte, rouge, verte). 12 s de silence.
   ============================================================ */
(function(){ if(typeof doudouMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['motif-memoire']=function(outils){
  const DUR={'00-accroche':8.063,'01-regarder':9.147,'02-cache':16.449,'03-question':15.118,'03b-reponse':12.678,'04-jeu':17.689};
  const OUV=[940,1820], OY=[236,745];                  /* l'ouverture du stand (où passe le rideau) */
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,reg,cac,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCarn=m0('carnaval'), tCol0=m0('collier'), tMeme0=m0('meme');
  const m1=m('01-regarder'), t1=[m1('jaune',1),m1('bleue',1),m1('jaune',2),m1('jaune',3),m1('bleue',2),m1('jaune',4)];
  const m2=m('02-cache'), tFerme=m2('ferme'), tSouv=m2('souviens'), tE=[m2('jaune',1),m2('bleue'),m2('jaune',2)], tOuvre=m2("s'ouvre"), tMeme2=m2('meme');
  const mq=m('03-question'), tCol=mq('collier'), tQ=[mq('rouge',1),mq('verte'),mq('rouge',2)], tHop=mq('hop'), tQuel=mq('quel');
  const mr=m('03b-reponse'), tOuvR=mr("s'ouvre"), tR=[mr('rouge',1),mr('verte'),mr('rouge',2)], tPlat=mr('plateau'), tSouvR=mr('souviens');
  const mj=m('04-jeu'), tJ=[mj('livre',1),mj('coussin'),mj('livre',2)], tCacheJ=mj('cache'), tMemeJ=mj('meme'), tBye=mj('bientot');

  const XB=[1130,1380,1630], YB=470, RB=100;           /* les perles du présentoir */
  const XS=[1150,1400,1650], YS=905, RS=82;            /* les perles de Ti Margo, sur le banc */
  const CO={jaune:['#ffe066','#e8a400'],bleue:['#74c0fc','#1864ab'],rouge:['#ff6b6b','#c92a2a'],verte:['#69db7c','#2b8a3e']};

  function decor(c){ /* la cour de l'école en fête */
    let g=c.createLinearGradient(0,0,0,800); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,800);
    c.fillStyle='#ffe8cc'; c.fillRect(0,300,900,500); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-20,300); c.lineTo(450,170); c.lineTo(920,300); c.closePath(); c.fill();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#868e96'; c.lineWidth=5; for(const x of [120,420,720]){ c.beginPath(); c.roundRect(x,380,110,130,8); c.fill(); c.stroke(); }
    c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,60); c.quadraticCurveTo(450,170,920,60); c.stroke();
    for(let k=0;k<10;k++){ const x=40+k*92, y=60+110*Math.sin(Math.PI*k/10)*.95; c.fillStyle=['#e03131','#fab005','#1c7ed6','#2f9e44','#ae3ec9'][k%5]; c.beginPath(); c.moveTo(x-20,y); c.lineTo(x+20,y); c.lineTo(x,y+40); c.closePath(); c.fill(); }
    /* le sol de la cour, des confettis */
    g=c.createLinearGradient(0,800,0,1080); g.addColorStop(0,'#ced4da'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.fillRect(0,790,1920,290);
    for(let k=0;k<70;k++){ const x=(k*271)%1920, y=820+(k*97)%250; c.fillStyle=['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#da77f2'][k%5]; c.save(); c.translate(x,y); c.rotate(k); c.fillRect(-7,-4,14,8); c.restore(); }
    /* le stand : deux poteaux, l'auvent rayé, le velours du présentoir, le comptoir */
    c.fillStyle='#7048e8'; c.fillRect(OUV[0],OY[0],OUV[1]-OUV[0],OY[1]-OY[0]);
    c.fillStyle='rgba(255,255,255,.08)'; for(let x=OUV[0];x<OUV[1];x+=60) c.fillRect(x,OY[0],24,OY[1]-OY[0]);
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; for(const x of [915,1845]){ c.beginPath(); c.roundRect(x-22,150,44,650,8); c.fill(); c.stroke(); }
    for(let k=0;k<9;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(890+k*110,110); c.lineTo(1000+k*110,110); c.lineTo(1000+k*110,215); c.quadraticCurveTo(945+k*110,250,890+k*110,215); c.closePath(); c.fill(); }
    c.strokeStyle='#a61e1e'; c.lineWidth=6; c.strokeRect(890,100,990,14);
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.beginPath(); c.rect(900,745,960,56); c.fill(); c.stroke(); }

  /* une très grosse perle (trou au milieu, reflet) */
  function perle(c,x,y,R,co,l=0){ lueurPS(c,x,y,R+44,R+44,l); const [cl,cf]=CO[co]; const g=c.createRadialGradient(x-R*.35,y-R*.35,R*.1,x,y,R);
    g.addColorStop(0,'#fff'); g.addColorStop(.3,cl); g.addColorStop(1,cf); c.fillStyle=g; c.strokeStyle=cf; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); }
  /* le collier : un cordon courbe, trois perles */
  function collier(c,xs,y,R,cols,ls=[]){ c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(xs[0]-R-70,y-R*1.4); c.quadraticCurveTo((xs[0]+xs[2])/2,y+R*.4,xs[2]+R+70,y-R*1.4); c.stroke();
    cols.forEach((co,i)=>perle(c,xs[i],y,R,co,ls[i]||0)); }
  /* le rideau : o = 1 ouvert, 0 fermé */
  function rideau(c,o){ const W=(OUV[1]-OUV[0])/2, w=40+(W-40)*(1-o);
    for(const [x0,sg] of [[OUV[0],1],[OUV[1],-1]]){ c.save(); c.fillStyle='#c92a2a'; c.strokeStyle='#862e2e'; c.lineWidth=6; c.beginPath();
      const xa=x0, xb=x0+sg*w; c.moveTo(xa,OY[0]); c.lineTo(xb,OY[0]); c.quadraticCurveTo(xb+sg*10,(OY[0]+OY[1])/2,xb,OY[1]); c.lineTo(xa,OY[1]); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='rgba(134,46,46,.55)'; c.lineWidth=5; for(let k=1;k<6;k++){ const xx=xa+sg*w*k/6; c.beginPath(); c.moveTo(xx,OY[0]+10); c.lineTo(xx,OY[1]-6); c.stroke(); } c.restore(); }
    c.fillStyle='#fab005'; c.fillRect(OUV[0],OY[0]-6,OUV[1]-OUV[0],16); }
  /* le banc devant le stand */
  function banc(c){ ombrePS(c,1400,1050,560,20,.3); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(800,988,1100,30,8); c.fill(); c.stroke();
    for(const x of [860,1840]){ c.beginPath(); c.roundRect(x-14,1016,28,50,4); c.fill(); c.stroke(); } }
  function plateau(c,cx,co,l=0,pale=false){ if(l>0) haloPS(c,cc=>cc.roundRect(cx-240,826,480,162,30),l,{pale,ep:24}); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=8; c.beginPath(); c.roundRect(cx-240,826,480,162,30); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=6; c.beginPath(); c.roundRect(cx-218,846,436,122,22); c.stroke(); }
  /* le jeu */
  function livre(c,x,y,z,l){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,150,170,l); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(x-110,y-150,220,300,12);  /* ml4 : bleus, pas rouges devant le rideau rouge */ c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x+92,y-138,16,276); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x,y-10,54,0,7); c.fill(); c.restore(); }
  function drap(c,u){ if(u<=0) return; const v=douxE(u); c.save(); c.translate(0,-420*(1-v)); c.translate(1380,0); c.scale(.775,1); c.translate(-1305,0);  /* le drap reste entre les poteaux (950 → 1810) */
    c.globalAlpha=Math.min(1,u*2); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=7;
    c.beginPath(); c.moveTo(780,360); c.quadraticCurveTo(1300,300,1820,360); c.lineTo(1860,770); c.quadraticCurveTo(1580,740,1300,775); c.quadraticCurveTo(1030,740,750,770); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(134,142,150,.35)'; c.lineWidth=5; for(const x of [980,1300,1620]){ c.beginPath(); c.moveTo(x,380); c.quadraticCurveTo(x+30,560,x-10,760); c.stroke(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const xs=[1075,1365,1655], Y=560; rideau(fond,0);
      fond.fillStyle='#ffd8a8'; fond.strokeStyle='#c2570c'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(910,712,940,34,10);  /* la planche, posée sur le comptoir (900 → 1860) */ fond.fill(); fond.stroke();
      xs.forEach((x,i)=>{ const z=entreE(T,tJ[i]-.6,tJ[i]), l=luPS(T,tJ[i]-.1,tJ[i]+1); if(i===1){ if(z>0){ fond.save(); fond.globalAlpha=z; lueurPS(fond,x,Y+30,200,150,l); coussinMA(fond,x,Y+40,280,'#69db7c'); fond.restore(); } } else livre(fond,x,Y,z,l); });
      drap(fond,entreE(T,tCacheJ-.8,tCacheJ)); }
    else if(T>=q){ const enR=T>=r, cols=['rouge','verte','rouge'];
      const ls=cols.map((c_,i)=>enR?luPS(T,tR[i]-.2,tR[i]+.7):luPS(T,tQ[i]-.2,tQ[i]+.6)), o=enR?douxE(entreE(T,tOuvR-.4,tOuvR+.5)):1-douxE(entreE(T,tHop-.3,tHop+.5));
      collier(fond,XB,YB,RB,cols,ls); rideau(fond,o);
      const z=enR?1:entreE(T,tHop+.7,tHop+1.3);
      if(z>0){ fond.save(); fond.globalAlpha=z; banc(fond);
        const XJ=[920,1070,1220], XU=[1480,1630,1780], RP=66;  /* plateaux 830 → 1310 et 1390 → 1870, sur le banc */
        plateau(fond,1070,['#ffe066','#e8a400'],enR?luPS(T,tPlat-.3):0); plateau(fond,1630,['#74c0fc','#1864ab'],enR?luPS(T,tSouvR-.6)*.9:0,true);
        cols.forEach((co,i)=>perle(fond,XJ[i],YS+2,RP,co,enR?luPS(T,tR[i]-.2,tR[i]+.7):0)); ['verte','rouge','verte'].forEach((co,i)=>perle(fond,XU[i],YS+2,RP,co)); fond.restore(); } }
    else { const cols=['jaune','bleue','jaune'];
      let ls=[0,0,0], o=1;
      if(T<reg) ls=ls.map(()=>luPS(T,tCol0-.3,tCol0+1.4)*.6);
      else if(T<cac) ls=cols.map((c_,i)=>Math.max(luPS(T,t1[i]-.2,t1[i]+.6),luPS(T,t1[i+3]-.2,t1[i+3]+.6)));
      else { o=1-douxE(entreE(T,tFerme-.3,tFerme+.6))+douxE(entreE(T,tOuvre-.3,tOuvre+.6)); ls=ls.map(()=>luPS(T,tMeme2-.3)); }
      collier(fond,XB,YB,RB,cols,ls); rideau(fond,Math.min(1,o));
      if(T>=cac){ banc(fond);
        /* ml4 : le fil est couché sur le banc (y 984) ; il passe dans le trou de chaque perle arrivée, puis redescend sur le banc */
        { const BY=984, pos=[0,1,2].filter(i=>entreE(T,tE[i]-.8,tE[i]+.05)>=1), pts=[[XS[0]-RS-60,BY]];
          for(const i of pos) pts.push([XS[i],YS]); if(pos.length) pts.push([XS[pos[pos.length-1]]+RS+20,BY]); pts.push([XS[2]+RS+60,BY]);
          fond.strokeStyle='#495057'; fond.lineWidth=7; fond.lineJoin='round'; fond.beginPath(); pts.forEach(([x,y],k)=>k?fond.lineTo(x,y):fond.moveTo(x,y)); fond.stroke(); }
        cols.forEach((co,i)=>{ const u=entreE(T,tE[i]-.8,tE[i]+.05); if(u<=0) return; const v=douxE(u), x=760+(XS[i]-760)*v, y=760+(YS-760)*v-120*Math.sin(Math.PI*v);
          perle(fond,x,y,RS,co,Math.max(luPS(T,tE[i]-.2,tE[i]+.7),luPS(T,tMeme2-.3))); }); }
      if(T<reg) ceinturePS(fond,820,900,.6); }
    K.nuit(T); }

  miniPS(tSouv+.4,'Le rideau se ferme…<br>je m\'en <span style="color:#c92a2a">souviens</span> !',{y:250,fs:66,x:960,w:880});
  const f=K.film({ titre:'Le collier du carnaval', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<reg) T>=tCol0-.4&&T<tMeme0-.3?g.montre():(T>=tMeme0-.3?g.fier():g.ouvre());
      else if(T<cac) g.regarde();
      else if(T<q) tE.some(t=>T>=t-.9&&T<t+.2)?g.donne():(T>=tMeme2-.3?g.fier():(T>=tSouv-.4?g.fier():g.regarde()));
      else if(T<r) T<K.fin('03-question')?(T<tHop+.6?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tPlat-.3?g.fier():g.montre();
      else if(T<tBye-.2) T>=tCacheJ-.4&&T<tMemeJ?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
