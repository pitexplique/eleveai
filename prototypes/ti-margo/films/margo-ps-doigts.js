/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 07 : « À la boulangerie » (micro ps_quantite_doigts), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§5). Un croissant pour chaque doigt levé.
   Question : deux doigts levés ; quel plateau ? → le plateau VERT, à droite (deux croissants) ; le rose en a trois. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['doigts']=function(outils){
  const DUR={'00-accroche':11.163,'01-question':8.227,'01b-reponse':13.581,'02-jeu':11.01};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCr=m0('croissants'), tD1=m0('doigt',1), tD2=m0('doigt',2), tDeux=m0('Deux');
  const mq=m('01-question'), tChaque=mq('chaque');
  const mr=m('01b-reponse'), tVert=mr('vert'), tRD=[mr('doigt',1),mr('doigt',2)], tRC=[mr('croissant',1),mr('croissant',2)], tFin=mr('croissants');
  const mj=m('02-jeu'), tLeve=mj('doigts'), tCous=mj('coussins'), tBye=mj('bientôt');

  function decor(c){ c.fillStyle='#fff1db'; c.fillRect(0,0,1080,1920);
    /* les étagères à pain, au fond, pâles */
    c.fillStyle='#e6c9a0'; for(const y of [470,700]) c.fillRect(0,y,1080,18);
    c.fillStyle='#f0d2a8'; c.strokeStyle='#d4ae7c'; c.lineWidth=4; for(const y of [470,700]) for(let x=40;x<1080;x+=170){ c.beginPath(); c.ellipse(x+60,y-34,62,34,0,0,7); c.fill(); c.stroke(); }
    /* le comptoir */
    c.fillStyle='#c98b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(-10,1000,1100,40,10); c.fill(); c.stroke();
    c.fillStyle='#e8b98a'; c.fillRect(0,1040,1080,160); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=5; for(let x=135;x<1080;x+=270){ c.beginPath(); c.moveTo(x,1040); c.lineTo(x,1200); c.stroke(); }
    const g=c.createLinearGradient(0,1200,0,1920); g.addColorStop(0,'#e9ecef'); g.addColorStop(1,'#ced4da'); c.fillStyle=g; c.fillRect(0,1200,1080,720);
    c.strokeStyle='rgba(134,142,150,.4)'; c.lineWidth=4; for(let x=0;x<1080;x+=135){ c.beginPath(); c.moveTo(x,1200); c.lineTo(x,1920); c.stroke(); } }

  /* un gros croissant doré : (x, y) le milieu ; ≈ 180 px de large à s = 1 */
  function croissantPS(c,x,y,s,l){ lueurPS(c,x,y,130*s,95*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#f4b350'; c.strokeStyle='#a5631b'; c.lineWidth=5;
    const S=[[-75,18,22,26,-.9],[-45,-4,30,36,-.45],[0,-14,36,42,0],[45,-4,30,36,.45],[75,18,22,26,.9]];
    for(const k of [0,4,1,3,2]){ const [dx,dy,rx,ry,a]=S[k]; c.beginPath(); c.ellipse(dx,dy,rx,ry,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-8,-34,16,7,0,0,7); c.fill(); c.restore(); }
  /* un plateau de couleur posé sur le comptoir */
  const PW=460, plateauTrace=(x,y)=>c=>c.roundRect(x-PW/2-20,y-330,PW+40,370,40);
  function plateau(c,x,y,coul,bord){ ombrePS(c,x,y+20,PW*.5,18,.25); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=8; c.beginPath(); c.ellipse(x,y,PW/2,40,0,0,7); c.fill(); c.stroke(); }
  /* une grande carte à main */
  const WC=300, HC=400, carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function carte(c,x,y,n,l){ lueurPS(c,x,y,WC*.75,HC*.65,l); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    if(n>0) mainDoigtsMA(c,x+46,y+HC/2-60,2.2,n,'#4dabf7'); }
  /* un coussin vu de face */
  function coussin(c,x,y,z,l){ if(z<=0) return; const k=douxE(Math.min(1,z)); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(0,-90*(1-k)); lueurPS(c,x,y,250,150,l);
    c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=8; c.beginPath(); c.roundRect(x-190,y-105,380,210,70); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); c.restore(); }

  const PR=[260,975], PV=[820,975], CRR=[[-118,-70],[118,-70],[0,-190]], CRV=[[-118,-70],[118,-70]];
  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tLeve-.9,tLeve-.2); fond.save(); fond.globalAlpha=z; carte(fond,280,720,2,luPS(T,tLeve-.1,tCous-.6)); fond.restore();
      coussin(fond,780,560,entreE(T,tCous-.9,tCous-.3),luPS(T,tCous-.1)); coussin(fond,780,860,entreE(T,tCous-.6,tCous),luPS(T,tCous-.1)); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.save(); fond.globalAlpha=z;
      const lM=enR?Math.max(luPS(T,tRD[0]-.1,tRD[0]+1.3),luPS(T,tRD[1]-.1,tRD[1]+1.3),luPS(T,tFin-.9)):luPS(T,tChaque-.2,tChaque+1.6);
      carte(fond,540,400,2,lM);
      haloPS(fond,plateauTrace(...PV),enR?luPS(T,tVert-.1):0,{ep:40}); haloPS(fond,plateauTrace(...PR),enR?luPS(T,tVert+.3,tRD[0]-.4):0,{pale:true});
      plateau(fond,...PR,'#fcc2d7','#c2255c'); plateau(fond,...PV,'#8ce99a','#2b8a3e');
      CRR.forEach(([dx,dy])=>croissantPS(fond,PR[0]+dx,PR[1]+dy,1.25,0));
      CRV.forEach(([dx,dy],i)=>croissantPS(fond,PV[0]+dx,PV[1]+dy,1.25,enR?Math.max(luPS(T,tRC[i]-.2,tRC[i]+1.4),luPS(T,tFin-.9)):0));
      fond.restore(); }
    else { const zc=entreE(T,tCr-.8,tCr-.1);
      if(zc>0){ fond.save(); fond.globalAlpha=zc; plateau(fond,800,975,'#ffe8cc','#c27c0e'); CRV.forEach(([dx,dy])=>croissantPS(fond,800+dx,975+dy,1.25,luPS(T,tCr-.1,tCr+1.4))); fond.restore(); }
      const n=T>=tD2-.1?2:(T>=tD1-.1?1:0); if(T>=tD1-.6){ fond.save(); fond.globalAlpha=entreE(T,tD1-.6,tD1-.1); carte(fond,270,560,n,Math.max(luPS(T,tD1-.1,tD1+1),luPS(T,tD2-.1,tD2+1),luPS(T,tDeux-.1))); fond.restore(); }
      if(T<acc+3.5) ceinturePS(fond,900,300,.8); }
    K.nuit(T); }

  miniPSv(tDeux+.4,'Deux doigts,<br>deux <span style="color:#d9480f">croissants</span> !',{y:240,fs:58,x:470,w:580});
  const f=K.film({ titre:'À la boulangerie', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tD1-.3?g.montre():g.ouvre();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tFin-.9?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
