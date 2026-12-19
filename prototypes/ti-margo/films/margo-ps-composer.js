/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 14 : « Au square » (micro ps_compo_composer), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§13). Un chat ici, un chat là : ensemble, deux chats.
   Question : deux pigeons sur le banc, un pigeon par terre ; ensemble, combien ? → la carte ORANGE, à gauche (trois doigts) ;
   la bleue en a deux. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['composer']=function(outils){
  const DUR={'00-accroche':12.002,'01-question':12.131,'01b-reponse':10.424,'02-jeu':15.048};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tC1=m0('chat',1), tC2=m0('chat',2), tEns=m0('Ensemble'), tDeux=m0('deux');
  const mq=m('01-question'), tP2=mq('pigeons'), tP1=mq('pigeon'), tEnsQ=mq('Ensemble');
  const mr=m('01b-reponse'), tReg=mr('regarde'), tRD=mr('Deux'), tR1=mr('pigeon'), tRT=mr('trois'), tTd=mr('Trois'), tCarte=mr('carte');
  const mj=m('02-jeu'), tJ2=mj('deux'), tJ1=mj('coussin'), tJE=mj('Ensemble'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,460); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#dff4ff'); c.fillStyle=g; c.fillRect(0,0,1080,460);
    nuagePS(c,780,150,.75,'#fff');
    /* les arbres et la haie du square */
    for(const [x,r,co] of [[80,150,'#2f9e44'],[260,120,'#37b24d'],[880,140,'#2b8a3e'],[1040,120,'#40c057']]){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,330,28,140); c.fillStyle=co; c.beginPath(); c.arc(x,300,r,0,7); c.fill(); }
    c.fillStyle='#51cf66'; c.beginPath(); c.roundRect(-20,420,1120,80,40); c.fill();
    /* la pelouse, l'allée de sable */
    g=c.createLinearGradient(0,470,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,470,1080,1450);
    c.fillStyle='#f4e3c1'; c.beginPath(); c.moveTo(0,1030); c.quadraticCurveTo(540,960,1080,1030); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    c.fillStyle='rgba(43,138,62,.35)'; for(let k=0;k<60;k++){ const x=(k*331)%1080, y=520+(k*457)%480; c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y-18); c.lineTo(x+12,y); c.fill(); } }

  /* un chat assis, de face : (x, yBas) ; ≈ 170 × 240 */
  function chatPS(c,x,yBas,coul,bord,{l=0,s=1}={}){ lueurPS(c,x,yBas-110*s,130*s,150*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle=bord; c.fillStyle=coul;
    c.lineCap='round'; for(const [w,k] of [[26,bord],[15,coul]]){ c.lineWidth=w; c.strokeStyle=k; c.beginPath(); c.moveTo(50,-14); c.quadraticCurveTo(120,-20,100,-90); c.stroke(); } c.lineCap='butt'; c.lineWidth=5; c.strokeStyle=bord;
    c.beginPath(); c.ellipse(0,-70,62,72,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(0,-56,30,46,0,0,7); c.fill(); c.fillStyle=coul;
    for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*28,-6,24,14,0,0,7); c.fill(); c.stroke(); }
    for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*20,-196); c.lineTo(d*52,-236); c.lineTo(d*60,-172); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0,-170,64,54,0,0,7); c.fill(); c.stroke();
    for(const d of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(d*24,-176,15,17,0,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(d*24,-174,8,12,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(d*24,-174,3,9,0,0,7); c.fill(); }
    c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(-9,-152); c.lineTo(9,-152); c.lineTo(0,-142); c.closePath(); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=3; for(const d of [-1,1]) for(const a of [-.15,.12]){ c.beginPath(); c.moveTo(d*16,-146); c.lineTo(d*66,-146+a*90); c.stroke(); } c.restore(); }
  /* un gros pigeon de profil : (x, yBas) ; ≈ 200 de large ; dir = 1 regarde à droite */
  function pigeonPS(c,x,yBas,{l=0,dir=1,s=1,saut=0}={}){ lueurPS(c,x,yBas-80*s,130*s,110*s,l); c.save(); c.translate(x,yBas-saut); c.scale(s*dir,s); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle='#495057';
    c.strokeStyle='#e8590c'; c.lineWidth=7; for(const dx of [-14,14]){ c.beginPath(); c.moveTo(dx,-30); c.lineTo(dx,0); c.lineTo(dx+16,2); c.stroke(); } c.strokeStyle='#495057'; c.lineWidth=5;
    c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-100,-80); c.lineTo(-62,-66); c.lineTo(-60,-96); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(-4,-72,76,50,-.12,0,7); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-22,-78,48,28,-.2,0,7); c.fill(); c.stroke(); c.strokeStyle='#343a40'; for(const dx of [-50,-30]){ c.beginPath(); c.moveTo(dx,-86); c.lineTo(dx+14,-62); c.stroke(); } c.strokeStyle='#495057';
    const g=c.createLinearGradient(30,-140,70,-80); g.addColorStop(0,'#5c940d'); g.addColorStop(.5,'#9c36b5'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.beginPath(); c.ellipse(46,-104,30,40,.3,0,7); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(62,-142,28,0,7); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(86,-148); c.lineTo(110,-138); c.lineTo(86,-132); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff922b'; c.beginPath(); c.arc(70,-148,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(72,-148,4.5,0,7); c.fill(); c.restore(); }

  /* le toboggan et la balançoire (00) */
  function toboggan(c){ c.lineJoin='round'; c.strokeStyle='#1864ab'; c.lineWidth=14; for(const x of [110,200]){ c.beginPath(); c.moveTo(x,1010); c.lineTo(x,520); c.stroke(); } c.lineWidth=8; for(let y=600;y<1000;y+=70){ c.beginPath(); c.moveTo(110,y); c.lineTo(200,y); c.stroke(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(90,505,250,30,8); c.fill(); c.stroke();
    c.fillStyle='#ff6b6b'; c.strokeStyle='#c92a2a'; c.beginPath(); c.moveTo(330,505); c.quadraticCurveTo(420,560,470,800); c.quadraticCurveTo(500,960,600,1000); c.lineTo(600,1040); c.quadraticCurveTo(460,1000,420,810); c.quadraticCurveTo(380,600,330,545); c.closePath(); c.fill(); c.stroke(); }
  function balancoire(c,T,z){ c.strokeStyle='#e67700'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(690,1010); c.lineTo(760,560); c.lineTo(1000,560); c.lineTo(1060,1010); c.stroke(); c.lineCap='butt';
    const a=.06*Math.sin(T*1.8)*z; c.save(); c.translate(880,560); c.rotate(a); c.strokeStyle='#495057'; c.lineWidth=5; for(const dx of [-70,70]){ c.beginPath(); c.moveTo(dx,0); c.lineTo(dx,280); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#c99a06'; c.lineWidth=6; c.beginPath(); c.roundRect(-90,276,180,24,8); c.fill(); c.stroke(); c.restore(); return a; }
  /* le banc (la question) */
  function banc(c){ c.lineJoin='round'; c.fillStyle='#a0703f'; c.strokeStyle='#6b4423'; c.lineWidth=7; for(const x of [150,840]){ c.beginPath(); c.roundRect(x,580,30,150,6); c.fill(); c.stroke(); }
    for(const y of [420,470]){ c.beginPath(); c.roundRect(100,y,780,32,8); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(90,560,800,36,8); c.fill(); c.stroke(); ombrePS(c,490,736,440,18,.25); }
  const PB=[[230,560],[480,560]], PSOL=[955,740], PFIN=[735,560];

  /* les deux grandes cartes à main */
  const CO=[240,930,'#ffa94d','#d9480f',3], CB=[840,930,'#74c0fc','#1864ab',2], WC=300, HC=430;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.3, hx=x+46, hy=y+HC/2-70, B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,58,58,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }

  /* le jeu, à la maison : le canapé, deux coussins dessus, un par terre */
  function maison(c){ let g=c.createLinearGradient(0,0,0,1100); g.addColorStop(0,'#fff4e0'); g.addColorStop(1,'#ffe8c2'); c.fillStyle=g; c.fillRect(0,0,1080,1100);
    c.fillStyle='rgba(255,255,255,.4)'; for(let x=20;x<1080;x+=110) c.fillRect(x,0,44,1100);
    g=c.createLinearGradient(0,1060,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b97a3e'); c.fillStyle=g; c.fillRect(0,1060,1080,860); c.fillStyle='#f3d2a2'; c.fillRect(0,1050,1080,16);
    c.lineJoin='round'; c.fillStyle='#4c6ef5'; c.strokeStyle='#2b3f9e'; c.lineWidth=8; c.beginPath(); c.roundRect(110,470,760,300,[60,60,20,20]); c.fill(); c.stroke();
    for(const x of [60,820]){ c.beginPath(); c.roundRect(x,600,110,300,40); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(140,730,700,150,24); c.fill(); c.stroke();
    c.fillStyle='#2b3f9e'; for(const x of [180,780]) c.fillRect(x,880,28,50); ombrePS(c,470,940,450,22,.3); }
  const JC=[[330,700,'#ff6b6b'],[620,700,'#ffd43b'],[880,1000,'#69db7c']];

  const vol=(a,b,u,h=200)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v-h*Math.sin(Math.PI*v)]; };
  function dessiner(T){ K.debut();
    if(T>=jeu){ maison(fond); const lE=luPS(T,tJE-.1);
      JC.forEach(([x,y,co],i)=>{ const t=i<2?tJ2-.2+.4*i:tJ1-.1, z=entreE(T,t-.4,t+.1); if(z<=0) return; fond.save(); fond.globalAlpha=Math.min(1,z*1.6);
        coussinMA(fond,x,y-120*(1-douxE(z)),230,co,{lueur:Math.max(luPS(T,t,t+1.2),lE)}); fond.restore(); }); }
    else if(T>=q){ const enR=T>=r, u=enR?entreE(T,tReg-.2,tReg+.8):0;
      const lP=i=>enR?Math.max(i<2?luPS(T,tRD-.1,tR1-.4):luPS(T,tR1-.1,tRT-.4),luPS(T,tRT-.1)):(i<2?luPS(T,tP2-.1,tP2+1.3):luPS(T,tP1-.1,tP1+1.3));
      haloPS(fond,carteTrace(CO[0],CO[1]),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(CB[0],CB[1]),enR?luPS(T,tCarte+.2):0,{pale:true});
      banc(fond); const z2=entreE(T,tP2-.6,tP2), z1=entreE(T,tP1-.6,tP1);
      if(z2>0){ fond.save(); fond.globalAlpha=z2; PB.forEach((p,i)=>pigeonPS(fond,...p,{l:lP(i),dir:1,s:1.25})); fond.restore(); }
      if(z1>0){ fond.save(); fond.globalAlpha=z1; const [x,y]=vol(PSOL,PFIN,u,180); pigeonPS(fond,x,y,{l:lP(2),dir:-1,s:1.25}); fond.restore(); }
      const zc=entreE(T,tEnsQ-.4,tEnsQ+.4);
      cartePS(fond,CO,zc,enR?[0,1,2].map(i=>luPS(T,tTd-.1+.25*i)):[]); cartePS(fond,CB,zc); }
    else { const u=entreE(T,tEns-.3,tEns+.9), lE=luPS(T,tDeux-.1);
      toboggan(fond); const a=balancoire(fond,T,1-u);
      const z1=entreE(T,tC1-.5,tC1), z2=entreE(T,tC2-.5,tC2);
      if(z1>0){ const [x,y]=vol([220,505],[440,1020],u,120); fond.save(); fond.globalAlpha=z1; chatPS(fond,x,y,'#ffa94d','#c2570c',{l:Math.max(luPS(T,tC1-.1,tC1+1.3),lE),s:.95}); fond.restore(); }
      if(z2>0){ const [x0,y0]=[880-Math.sin(a)*290,836], [x,y]=vol([x0,y0],[660,1020],u,120); fond.save(); fond.globalAlpha=z2; chatPS(fond,x,y,'#ced4da','#495057',{l:Math.max(luPS(T,tC2-.1,tC2+1.3),lE),s:.95}); fond.restore(); }
      if(T<acc+3.5) ceinturePS(fond,860,1200,.7); }
    K.nuit(T); }

  miniPSv(tRT+.5,'Deux, et encore un :<br>ensemble, <span style="color:#d9480f">trois</span> !',{y:214,fs:58,x:90,w:900});
  const f=K.film({ titre:'Au square', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tDeux-.2?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?(T<tEnsQ?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tCarte-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
