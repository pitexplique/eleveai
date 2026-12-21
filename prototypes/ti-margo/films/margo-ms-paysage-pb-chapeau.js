/* MOYENNE SECTION 28 « Le chapeau de la magicienne » (ms_pb_chapeau), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §3.
   Je sais combien il y en avait, je vois ceux qui restent : je trouve ceux qui sont cachés. Mila la magicienne, quatre balles ; son chapeau
   en cache une, puis deux. Question : cinq balles, on en voit trois ; cartes à points verte (1) à gauche, ORANGE (2) au milieu,
   violette (3) à droite → l'orange. 12 s de silence. */
FILMS['pb-chapeau']=function(){
  const TABLE=640, BR=72, BY=TABLE-BR+2, B4=[740,930,1120,1440], B4b=[740,930,1363,1517], BQ=[740,930,1120,1363,1517], HX=1440, SPR=[1350,1540];   /* relecture 4 : cachées = serrées SOUS le chapeau (1,15 fois plus grand), découvertes = elles s'écartent */
  const MILA=[1790,TABLE-12], MS=.92, TETE=[MILA[0],MILA[1]-30-400*MS]   /* relecture 7 : Mila est DERRIÈRE la table (élargie jusqu'à elle), les mains posées dessus */, CX=[800,1240,1680], CY=845, CS=225;
  const K=kitMS({'00-accroche':8.604,'01-quatre':14.803,'02-une-cachee':16.392,'03-deux-cachees':14.99,'04-question':14.741,'04b-reponse':19.745,'05-jeu':17.62},
    {scene:decorScene,cuisine:decorCuisine},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,quatre,une,deux]=K.t;
  const m0=K.m('00-accroche'), tMila0=m0('mila'), tBalles0=m0('balles');
  const m1=K.m('01-quatre'), c1=[m1('une',1),m1('encore',1),m1('encore',2),m1('encore',3)], t4=m1('quatre',2);
  const m2=K.m('02-une-cachee'), tPose2=m2('pose'), tTrois2=m2('trois',1), tAvait=m2('quatre',1), tTroisB=m2('trois',2), tEnc2=m2('encore'), tQuatre2=m2('quatre',2), tIl2=m2('il',2);
  const m3=K.m('03-deux-cachees'), tMaint3=m3('maintenant'), tDeux3=m3('deux',1), tDeuxB=m3('deux',2), tE3=[m3('encore',2),m3('encore',3)], tIl3=m3('il');
  const mq=K.m('04-question'), tCinqQ=mq('cinq'), tAbraQ=mq('abracadabra'), tTroisQ=mq('trois'), tChapQ=mq('chapeau'), tCarte=mq('carte');
  const mr=K.m('04b-reponse'), tVoisR=mr('trois',1), tTroisR=mr('trois',2), tER=[mr('encore',1),mr('encore',2)], tIlR=mr('il'), tOrange=mr('orange'), tBravo=mr('bravo');
  const mj=K.m('05-jeu'), tPoseJ=mj('pose'), tYeux=mj('yeux'), tCache=mj('cache'), tCombienJ=mj('combien'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function rideau(c,x0,x1,sens){ c.save(); const g=c.createLinearGradient(x0,0,x1,0); g.addColorStop(0,'#a61e4d'); g.addColorStop(.5,'#e03131'); g.addColorStop(1,'#a61e4d'); c.fillStyle=g;
    c.beginPath(); c.moveTo(x0,0); c.lineTo(x1,0); c.quadraticCurveTo(x1-sens*40,500,x1+sens*30,880); c.lineTo(x0,880); c.closePath(); c.fill();
    c.strokeStyle='rgba(90,10,30,.45)'; c.lineWidth=6; for(let k=1;k<4;k++){ const x=x0+(x1-x0)*k/4; c.beginPath(); c.moveTo(x,0); c.quadraticCurveTo(x-sens*20,450,x+sens*10,880); c.stroke(); } c.restore(); }
  function decorScene(c){ /* le fond de scène, les rideaux rouges, le plancher, la table de Mila */
    const g=c.createLinearGradient(0,0,0,880); g.addColorStop(0,'#3b2c6b'); g.addColorStop(1,'#6741d9'); c.fillStyle=g; c.fillRect(0,0,1920,880);
    c.fillStyle='rgba(255,236,153,.85)'; for(let k=0;k<30;k++){ const x=650+(k*397)%1200, y=120+(k*173)%420; if(y<160||y>420) continue;   /* pas d'étoile derrière les balles, ni à moitié sous le titre de la miniature */ c.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, d=i%2?4:10; c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d); } c.closePath(); c.fill(); }
    rideau(c,1870,1920,-1); rideau(c,0,120,1);
    c.fillStyle='#c92a2a'; c.fillRect(0,0,1920,70); c.fillStyle='#fab005'; for(let x=20;x<1920;x+=60){ c.beginPath(); c.arc(x,74,12,0,Math.PI); c.fill(); }
    plancherMS(c,880,'#c08552','#8a5a2b'); c.fillStyle='#fab005'; c.fillRect(0,858,1920,24); }
  function table(c){ c.save(); c.fillStyle='#862e9c'; c.strokeStyle='#4a1d5e'; c.lineWidth=6; c.beginPath(); c.roundRect(640,TABLE,1255,22,6); c.fill(); c.stroke();
    c.fillStyle='#ae3ec9'; c.beginPath(); c.moveTo(650,TABLE+20); c.lineTo(1885,TABLE+20); c.lineTo(1865,860); c.lineTo(670,860); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fab005'; for(let x=680;x<1860;x+=40){ c.beginPath(); c.moveTo(x,860); c.lineTo(x+20,860); c.lineTo(x+10,880); c.closePath(); c.fill(); }
    c.fillStyle='rgba(255,236,153,.9)'; for(const x of [1020,1460]){ c.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, d=i%2?14:34; c.lineTo(x+Math.cos(a)*d,770+Math.sin(a)*d); } c.closePath(); c.fill(); } c.restore(); }
  function decorCuisine(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,560); c.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,560); plancherMS(c,560); fenetreMS(c,1400,90,380,300);   /* relecture 7 : un vrai sol de cuisine */
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(640,560); c.lineTo(1880,560); c.lineTo(1920,1080); c.lineTo(600,1080); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(138,90,43,.18)'; for(let k=1;k<5;k++){ const d=40*k*104/520; c.fillRect(640-d+4,560+k*104,1240+2*d-8,5); } }

  /* ---------- les objets ---------- */
  /* relecture 7 : un halo LOCAL, qui ne déborde que de ~20 px (celui du cadre commun mordait sur les voisins) */
  function haloCha(c,chemin,l,{pale=false}={}){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l)*(pale?.85:1); c.shadowColor=pale?'#ffffff':'#ffc400'; c.shadowBlur=18; c.strokeStyle=pale?'#ffffff':'#ffd43b'; c.lineWidth=24; c.lineJoin='round'; c.beginPath(); chemin(c); c.stroke(); if(!pale) c.stroke(); c.restore(); }
  function balle(c,x,l=0){ haloCha(c,cc=>cc.arc(x,BY,BR,0,7),l*1.15); ombreMS(c,x,TABLE+4,BR*.9,BR*.15,.35); balleMA(c,x,BY,BR); }
  /* le chapeau haut-de-forme : (x, y) = le milieu du bord, s = la taille ; l = la lueur */
  function chapeau(c,x,y,s,l=0){ c.save(); c.translate(x,y); c.scale(s,s); if(l>0) haloCha(c,cc=>cc.roundRect(-150,-254,300,250,12),l);
    c.fillStyle='#212529'; c.strokeStyle='#000'; c.lineWidth=5; c.beginPath(); c.moveTo(-140,-8); c.lineTo(-150,-250); c.quadraticCurveTo(0,-270,150,-250); c.lineTo(140,-8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.fillRect(-142,-70,284,40); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-4,190,26,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.18)'; c.fillRect(-110,-230,30,150); c.restore(); }
  function mila(c){ personneMS(c,MILA[0],MILA[1],MS,{coul:'#5f3dc4',coupe:'long',chev:'#3b2314',peau:'#c68642',pantalon:'#343a40'}); }
  /* où est le chapeau : sur la tête de Mila, posé sur les balles, levé */
  const TETEc=[TETE[0],TETE[1]+6,.5], POSE=[HX,TABLE+4,1.15], LEVE=[HX,TABLE-204,1.15];
  function ouChapeau(T){ let L;
    if(T<une) L=[]; else if(T<deux) L=[[tPose2-.2,tPose2+.7,POSE],[tIl2-.3,tIl2+.3,LEVE]];
    else if(T<q) L=[[deux+.05,deux+.95,TETEc],[tMaint3-.4,tMaint3+.5,POSE],[tIl3-.3,tIl3+.3,LEVE]];
    else if(T<r) L=[[tAbraQ-.1,tAbraQ+.8,POSE]];
    else L=[[r-1,r-.9,POSE],[tIlR-.3,tIlR+.3,LEVE]];
    let v=(T>=une&&T<deux)||(T>=deux&&T<q)?(T<deux?TETEc:LEVE):(T>=r?POSE:TETEc), h=0;
    for(const [a,b,w] of L){ const u=douxE(entreE(T,a,b)); if(u>0&&u<1) h=Math.sin(Math.PI*u)*(w===TETEc?110:w===LEVE||v===LEVE?0:160); /* relecture 9 : il passe au-dessus du visage de Mila */ v=v.map((x,i)=>x+(w[i]-x)*u); }
    return [v[0],v[1]-h,v[2]]; }
  function cuillere(c,x,y,l){ if(l>0) lueurMS(c,x,y,80,190,l); c.save(); c.translate(x,y); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-14,-20,28,190,14); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-90,46,72,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-14,-104,12,26,0,0,7); c.fill(); c.restore(); }
  function torchon(c,x,y,u){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u*2); c.translate(x,y-(1-u)*200); c.beginPath(); c.roundRect(-230,-220,460,420,26); c.clip();
    for(let i=0;i<6;i++) for(let k=0;k<6;k++){ c.fillStyle=(i+k)%2?'#fff':'#74c0fc'; c.fillRect(-230+i*77,-220+k*70,77,70); } c.restore();
    c.save(); c.globalAlpha=Math.min(1,u*2); c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.roundRect(x-230,y-(1-u)*200-220,460,420,26); c.stroke(); c.restore(); }
  function carteMain(c,n,l){ if(n<=0) return; haloCha(c,cc=>cc.roundRect(200,50,260,230,36),l); carteMS(c,330,165,260,230); mainMS(c,330,240,1.05,n,'#51cf66',{index:true}); }
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); const lc=luMS(T,tCombienJ-.3,tBye)*.6;
      [820,1040,1260,1480].forEach((x,k)=>{ const z=entreE(T,tPoseJ-.4+k*.2,tPoseJ+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; cuillere(fond,x,820,0); fond.restore(); } });
      haloCha(fond,cc=>cc.roundRect(1140,610,460,420,26),lc*1.6); torchon(fond,1370,830,entreE(T,tCache-.3,tCache+.5));
      K.nuit(T); return; }
    K.debut('scene'); const R=T>=r, Q=T>=q;
    mila(fond); table(fond);
    /* les balles */
    if(!Q){ const ph=T<deux?0:douxE(entreE(T,deux+.3,deux+1.3));
      const sp=T>=deux?douxE(entreE(T,tIl3-.1,tIl3+.6)):0;
      for(let k=0;k<4;k++){ const x=B4[k]+(B4b[k]-B4[k])*ph+(k>=2?(SPR[k-2]-B4b[k])*sp:0); let l=0;
        if(T<quatre) l=luMS(T,tBalles0-.3,tBalles0+1.4)*.6;
        else if(T<une){ const n=nb(T,c1); l=k<n?(k===n-1?Math.max(.4,lueurMA(T,c1[k]-.1,c1[k]+.8)):.35):0; if(T>=t4-.3) l=Math.max(l,luMS(T,t4-.3,une-.6)*.8); }
        else if(T<deux){ if(k<3) l=Math.max(luMS(T,tTrois2-.3,tAvait-.3)*.8,luMS(T,tTroisB-.3,tEnc2-.3)*.8); else l=luMS(T,tIl2+.3)*.9; }
        else { if(k<2) l=Math.max(luMS(T,tDeux3-.3,tE3[0]-.3)*.8); else l=luMS(T,tIl3+.55)*.9;   /* relecture 7 : une fois les balles écartées, leurs halos ne se touchent pas */ }
        balle(fond,x,l); } }
    else for(let k=0;k<5;k++){ let l=0;
      if(!R) l=Math.max(luMS(T,tCinqQ-.3,tAbraQ-.2)*.7,k<3?luMS(T,tTroisQ-.3,tChapQ-.3)*.8:0);
      else l=k<3?Math.max(luMS(T,tVoisR-.3,tER[0]-.3)*.85):luMS(T,tIlR+.55)*.9;
      const ser=douxE(entreE(T,tAbraQ+.05,tAbraQ+.7)), spR=R?douxE(entreE(T,tIlR-.1,tIlR+.6)):0;
      const x=k<3?BQ[k]:SPR[k-3]+(BQ[k]-SPR[k-3])*(R?1-spR:ser);
      balle(fond,x,l); }
    /* le chapeau : sur la tête de Mila, posé, levé ; il brille quand on compte ce qu'il cache */
    { const [x,y,s]=ouChapeau(T); let l=0;
      if(T>=une&&T<deux) l=luMS(T,tEnc2-.3,tIl2-.3)*.9; else if(T>=deux&&T<q) l=luMS(T,tE3[0]-.3,tIl3-.3)*.9;
      else if(Q&&!R) l=luMS(T,tChapQ-.3,tCarte-.3)*.7; else if(R) l=luMS(T,tER[0]-.3,tIlR-.3)*.9;
      chapeau(dev,x,y,s,l); }
    /* le doigt qui compte, la carte de la main */
    if(T>=quatre&&T<une){ const n=nb(T,c1); if(n>0&&T<c1[n-1]+.9) mainMA(dev,B4[n-1]+30,BY-20,1,1); }
    let n=0, lm=0;
    if(T>=quatre&&T<une){ n=nb(T,c1); lm=luMS(T,t4-.3,t4+1.2); }
    else if(T>=une&&T<deux){ n=T<tTrois2-.2?0:(T<tEnc2-.1?3:4); lm=Math.max(luMS(T,tQuatre2-.3,tQuatre2+1.2)); }
    else if(T>=deux&&T<q){ n=T<tDeux3-.2?0:2+nb(T,tE3); lm=luMS(T,tE3[1]+.2,tE3[1]+1.6); }
    else if(R){ n=T<tTroisR-.2?0:3+nb(T,tER); lm=luMS(T,tER[1]+.2,tER[1]+1.6); }
    carteMain(dev,n,lm);
    if(Q) [['vert',1],['orange',2],['violet',3]].forEach(([co,nn],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===1?luMS(T,tOrange-.3):0;
      if(pa>0) haloMS(dev,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(dev,CX[i],CY,CS,nn,co,{lueur:lu}); });
    if(T<acc+3.5) ceintureMS(fond,1150,300,.7);
    K.nuit(T); }

  miniMS(tIl2-.9,'Combien <span style="color:#e8590c">sous le chapeau</span> ?',{x:600,w:1280,y:10,fs:80,bas:20,px:600,pw:1280});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<quatre) T<tMila0-.3?g.ouvre():g.montre();
      else if(T<une) T<c1[0]-.3?g.reflechit():(T<t4-.2?g.regarde():g.fier());
      else if(T<deux) T<tTrois2-.3?g.montre():(T<tIl2-.3?g.reflechit():g.fier());
      else if(T<q) T<tDeux3-.3?g.montre():(T<tIl3-.3?g.reflechit():g.fier());
      else if(T<r) T<tCarte-.3?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tOrange-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
