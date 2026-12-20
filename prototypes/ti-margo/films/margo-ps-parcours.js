/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 25 : « Le sentier de la cascade » (micro ps_espace_parcours), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§25, short). Sur un chemin, les lieux viennent toujours dans le même ordre.
   Mot nouveau : d'abord. Le seul film du lot à La Réunion. Aucun nombre dit ni montré.
   Le sentier monte du bas vers le haut de l'écran : le champ de cannes, le petit pont de bois, la cascade.
   Ti Margo, sac au dos, au départ du sentier (en bas) ; des traces de pas montent à mesure qu'on dit les lieux.
   Question : un nuage doux cache tout le sentier, deux images posées dessus → le CHAMP DE CANNES, à droite (la bonne) ;
   le petit pont, à gauche. 12 s de silence.
   ============================================================ */
FILMS['parcours']=function(outils){
  const DUR={'00-accroche':13.046,'01-question':12.132,'01b-reponse':11.195,'02-jeu':12.551};
  const YC=930, YP=622, YK=515;                        /* le milieu du champ, du pont, le bassin de la cascade */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCasc0=m0('cascade',1), tAbord0=m0('dabord'), tCannes0=m0('cannes'), tPont0=m0('pont'), tFin0=m0('fin'), tCasc0b=m0('cascade',2);
  const mq=m('01-question'), tDebut=mq('debut'), tAbordQ=mq('dabord'), tPontQ=mq('pont'), tCannesQ=mq('cannes'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tAbordR=mr('dabord'), tCannesR=mr('cannes'), tPontR=mr('pont'), tCascR=mr('cascade');
  const mj=m('02-jeu'), tCanape=mj('canape'), tAbordJ=mj('dabord'), tBye=mj('bientot');

  /* les cannes : une touffe de tiges (x, bas y, hauteur h) */
  function cannes(c,x,y,h,n=5,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round';
    for(let k=0;k<n;k++){ const dx=(k-(n-1)/2)*26, hh=h*(.85+.15*((k*7)%3)/2);
      c.strokeStyle='#94b33d'; c.lineWidth=13; c.beginPath(); c.moveTo(dx,0); c.lineTo(dx+(k%2?6:-6),-hh); c.stroke();
      c.strokeStyle='#5c7a1f'; c.lineWidth=4; for(let j=1;j<5;j++){ const yy=-hh*j/5; c.beginPath(); c.moveTo(dx-7,yy); c.lineTo(dx+7,yy); c.stroke(); }
      c.strokeStyle='#2f9e44'; c.lineWidth=7; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(dx,-hh*.8); c.quadraticCurveTo(dx+sg*60,-hh*1.02,dx+sg*92,-hh*.78); c.stroke(); } }
    c.lineCap='butt'; c.restore(); }
  function champ(c,l=0){ lueurPS(c,540,YC-60,540,240,l);
    for(const x of [60,170,280,390]) cannes(c,x,1045,350,4,1.25); for(const x of [690,800,910,1020]) cannes(c,x,1045,350,4,1.25); }
  /* le petit pont de bois, sur le ruisseau */
  function pont(c,x,y,l=0,s=1){ c.save(); c.translate(x,y); c.scale(s,s); lueurPS(c,0,-10,250,110,l);
    c.fillStyle='#a0641e'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.moveTo(-190,30); c.quadraticCurveTo(0,-40,190,30); c.lineTo(190,52); c.quadraticCurveTo(0,-18,-190,52); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,58,30,.6)'; c.lineWidth=4; for(let k=-160;k<=160;k+=40){ const yy=30-70*(1-(k/190)**2)*.5; c.beginPath(); c.moveTo(k,yy-8); c.lineTo(k,yy+20); c.stroke(); }
    c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-180,-10); c.quadraticCurveTo(0,-90,180,-10); c.stroke();
    for(const k of [-180,-90,0,90,180]){ const yy=-10-80*(1-(k/180)**2)*.5; c.beginPath(); c.moveTo(k,yy); c.lineTo(k,yy+50); c.stroke(); } c.lineCap='butt'; c.restore(); }
  /* la cascade : la falaise, l'eau qui tombe, le bassin */
  function cascade(c,x,y,l=0,s=1,T=0){ c.save(); c.translate(x,y); c.scale(s,s); lueurPS(c,0,-150,240,220,l);
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(-260,10); c.lineTo(-220,-250); c.lineTo(-90,-300); c.lineTo(90,-300); c.lineTo(230,-240); c.lineTo(260,10); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(-150,-270,90,34,0,0,7); c.ellipse(150,-262,100,34,0,0,7); c.fill();
    const g=c.createLinearGradient(0,-300,0,0); g.addColorStop(0,'#d0ebff'); g.addColorStop(1,'#74c0fc'); c.fillStyle=g; c.fillRect(-70,-300,140,300);
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; for(let k=0;k<4;k++){ const xx=-50+k*33, u=(T*1.2+k*.27)%1; c.beginPath(); c.moveTo(xx,-300+300*u); c.lineTo(xx,-240+300*u); c.stroke(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1c7ed6'; c.beginPath(); c.ellipse(0,10,170,40,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.7)'; for(const a of [-60,0,60]){ c.beginPath(); c.ellipse(a,2,26,9,0,0,7); c.fill(); } c.restore(); }
  /* les traces de pas sur le sentier, du bas vers le haut */
  const PAS=[[520,1000],[560,952],[520,904],[560,856],[520,808],[560,760],[520,712],[540,645],[540,594]];
  const FIN_PAS=[5,8,9];                              /* jusqu'au champ, au pont, à la cascade */
  function traces(c,n){ c.fillStyle='rgba(92,58,30,.55)'; PAS.slice(0,n).forEach(([x,y])=>{ c.beginPath(); c.ellipse(x,y,17,24,0,0,7); c.fill(); for(const d of [-16,0,16]){ c.beginPath(); c.arc(x+d,y-32,8,0,7); c.fill(); } }); }

  function decor(c){ /* La Réunion : le ciel, les montagnes, le ruisseau, le sentier */
    let g=c.createLinearGradient(0,0,0,500); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,560);
    c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,420); c.lineTo(140,170); c.lineTo(300,360); c.lineTo(420,230); c.lineTo(660,230); c.lineTo(800,330); c.lineTo(950,150); c.lineTo(1080,330); c.lineTo(1080,620); c.lineTo(0,620); c.closePath(); c.fill();
    c.fillStyle='#51cf66'; c.fillRect(0,560,1080,1360);
    g=c.createLinearGradient(0,1060,0,1920); g.addColorStop(0,'#69db7c'); g.addColorStop(1,'#40c057'); c.fillStyle=g; c.fillRect(0,1060,1080,860);
    /* le ruisseau, de gauche à droite */
    c.fillStyle='#4dabf7'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.moveTo(0,592); c.quadraticCurveTo(540,570,1080,600); c.lineTo(1080,664); c.quadraticCurveTo(540,640,0,660); c.closePath(); c.fill(); c.stroke();
    /* le sentier, qui monte */
    c.fillStyle='#e9c98f'; c.strokeStyle='#c99a5b'; c.lineWidth=5; c.beginPath(); c.moveTo(380,1920); c.quadraticCurveTo(470,1300,470,1050); c.lineTo(490,480); c.lineTo(590,480); c.lineTo(610,1050); c.quadraticCurveTo(610,1300,700,1920); c.closePath(); c.fill(); c.stroke(); }

  function nuage(c,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.shadowColor='rgba(80,100,140,.25)'; c.shadowBlur=40; c.fillStyle='#f8f9fa';
    /* corps plein jusqu'à 1010, bosses en haut ; en bas, des bosses seulement au-dessus des cannes : au milieu, le nuage s'arrête loin de la tête de Ti Margo */
    c.beginPath(); c.roundRect(-50,180,1180,830,100); c.fill();
    for(const [a,b,rr] of [[140,200,120],[420,170,130],[720,180,130],[960,210,120],[0,1000,80],[120,1000,110],[260,1010,90],[400,1000,75],[690,1000,75],[820,1010,90],[960,1000,110],[1080,1000,80]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); }
    c.shadowBlur=0; c.restore(); }
  /* une image posée sur le nuage : 0 le petit pont (à gauche), 1 le champ de cannes (à droite) */
  function image(c,i,z,l,pale){ if(z<=0) return; const x=[280,800][i], y0=380, w=460, h=500; c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,h,32),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,h,32); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,h-8,28); c.clip(); c.fillStyle='#d0ebff'; c.fillRect(x-w/2,y0,w,h); c.fillStyle='#69db7c'; c.fillRect(x-w/2,y0+h-160,w,160);
    if(i===0){ c.fillStyle='#4dabf7'; c.fillRect(x-w/2,y0+h-110,w,60); pont(c,x,y0+h-110,0,1.15); }
    else for(const dx of [-150,-50,50,150]) cannes(c,x+dx,y0+h-20,300,4,1);
    c.restore(); c.restore(); }
  /* le jeu : le couloir, la porte, la table, le canapé */
  function couloir(c,T){ c.fillStyle='#fff9db'; c.fillRect(0,0,1080,1010); c.fillStyle='rgba(250,176,5,.12)'; for(let x=0;x<1080;x+=100) c.fillRect(x,0,46,1010);
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); c.fillStyle=g; c.fillRect(0,1010,1080,910); c.fillStyle='#fff'; c.fillRect(0,1002,1080,14);
    const z=k=>entreE(T,jeu+.3+k*.3,jeu+.9+k*.3);
    c.save(); c.globalAlpha=z(0); lueurPS(c,190,700,190,360,luPS(T,tAbordJ-.2,tAbordJ+1.4)); c.fillStyle='#a0641e'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(60,420,260,590,[16,16,0,0]); c.fill(); c.stroke();
      c.strokeStyle='rgba(92,58,30,.5)'; c.lineWidth=6; c.strokeRect(100,470,180,220); c.strokeRect(100,730,180,220); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(285,730,16,0,7); c.fill(); c.restore();
    c.save(); c.globalAlpha=z(1); c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(365,800,300,36,10); c.fill(); c.stroke();
      for(const x of [385,625]){ c.beginPath(); c.roundRect(x,834,26,176,6); c.fill(); c.stroke(); } c.restore();
    c.save(); c.globalAlpha=z(2); lueurPS(c,855,880,200,190,luPS(T,tCanape-.2,tCanape+1.4));  /* canapé à ~40 px du bord droit */ c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=7;
      c.beginPath(); c.roundRect(700,720,320,170,26); c.fill(); c.stroke(); c.beginPath(); c.roundRect(685,840,350,130,26); c.fill(); c.stroke();
      c.fillStyle='#a61e4d'; for(const x of [710,1000]){ c.fillRect(x,968,20,40); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ couloir(fond,T); K.nuit(T); return; }
    const enQ=T>=q&&T<r, enR=T>=r;
    const lC=!enQ&&!enR?luPS(T,tCannes0-.3,tCannes0+1.4):(enR?luPS(T,tCannesR-.3,tCannesR+1.4):0);
    const lP=!enQ&&!enR?luPS(T,tPont0-.3,tPont0+1.4):(enR?luPS(T,tPontR-.3,tPontR+1.4):0);
    const lK=!enQ&&!enR?Math.max(luPS(T,tCasc0-.3,tCasc0+1.2)*.6,luPS(T,tCasc0b-.3)):(enR?luPS(T,tCascR-.3):0);
    champ(fond,lC); pont(fond,540,YP,lP); cascade(fond,540,YK,lK,1,T);
    let n=0; if(!enQ){ const t=enR?[tCannesR,tPontR,tCascR]:[tCannes0,tPont0,tCasc0b]; t.forEach((ti,k)=>{ if(T>=ti-.6) n=Math.max(n,Math.round((k?FIN_PAS[k-1]:0)+(FIN_PAS[k]-(k?FIN_PAS[k-1]:0))*entreE(T,ti-.6,ti+.2))); }); }
    traces(fond,n);
    if(T>=q){ const zn=enR?1-entreE(T,tAbordR-.5,tAbordR+.6):entreE(T,q+.1,q+.8);
      nuage(fond,zn); const li=enR?[0,luPS(T,r+.1,tAbordR+.3)]:[luPS(T,tPontQ-.2,tPontQ+.9)*.55,luPS(T,tCannesQ-.2,tCannesQ+.9)*.55];
      [0,1].forEach(i=>image(fond,i,enR?zn:entreE(T,q+.4,q+1.1),li[i],false)); }
    else if(T<acc+3.5) ceinturePS(fond,860,1150,.6);
    K.nuit(T); }

  miniPSv(tCasc0b+.5,'<span style="color:#1971c2">D\'abord</span>… après… à la fin !',{y:684,fs:50,x:90,w:900});
  const f=K.film({ titre:'Le sentier de la cascade', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T);
      const va=!window.MINI&&((T>=tAbord0-.2&&T<tCasc0b+.4)||(T>=tAbordR-.3&&T<tCascR+.4));
      placerV(540,va?2.7:.15);
      if(va){ marcher(T,P); return; }
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tCasc0b+.4?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tCascR+.4?g.fier():g.montre();
      else if(T<tBye-.2) T>=tCanape-.4&&T<tAbordJ+1?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
