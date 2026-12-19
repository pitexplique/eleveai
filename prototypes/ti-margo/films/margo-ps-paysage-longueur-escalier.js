/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 21 : « Les trois bûches » (micro ps_longueur_escalier), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§20). Le petit, le moyen, le grand : ça monte comme un escalier. Mot nouveau : le moyen.
   Un salon de montagne, l'hiver ; la cheminée ÉTEINTE, à droite, LOIN des bûches (sécurité).
   Question : où les paniers montent-ils comme un escalier ? → le tapis ROUGE, à gauche (petit, moyen, grand) ;
   sur le vert, le moyen et le grand sont échangés. 12 s de silence.
   ============================================================ */
FILMS['longueur-escalier']=function(outils){
  const DUR={'00-accroche':8.563,'01-ranger':8.027,'02-escalier':9.73,'03-question':13.247,'03b-reponse':14.757,'04-jeu':15.346};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,ran,esc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCheminee=m0('cheminee'), tBuches0=m0('buches');
  const m1=m('01-ranger'), tPetite=m1('petite'), tMoyenne=m1('moyenne'), tGrande=m1('grande');
  const m2=m('02-escalier'), tM1=m2('monte',1), tM2=m2('monte',2), tM3=m2('monte',3), tEsc=m2('escalier'), tRangees=m2('rangees');
  const mq=m('03-question'), tPaniers=mq('paniers'), tEscQ=mq('escalier'), tVertQ=mq('vert');
  const mr=m('03b-reponse'), tRouge=mr('rouge'), tPetit=mr('petit'), tMoyen=mr('moyen'), tGrand=mr('grand'), tEscR=mr('escalier'), tVert=mr('vert'), tMonteV=mr('monte',2), tRedesc=mr('redescend');
  const mj=m('04-jeu'), tBout=mj('bouteilles'), tPetiteJ=mj('petite'), tMoyJ=mj('moyenne'), tGrJ=mj('grande'), tBye=mj('bientot');

  function decor(c){ /* les murs en planches du chalet */
    let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#e0a96d'); g.addColorStop(1,'#c98a4b'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    c.strokeStyle='rgba(92,58,30,.3)'; c.lineWidth=5; for(let y=60;y<780;y+=64){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    /* la fenêtre : la neige, un sapin */
    c.fillStyle='#e7f5ff'; c.strokeStyle='#8a5a2b'; c.lineWidth=18; c.beginPath(); c.roundRect(760,100,400,300,14); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(960,400,220,70,0,Math.PI,0); c.fill();
    c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(860,350); c.lineTo(920,200); c.lineTo(980,350); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(895,262); c.lineTo(920,200); c.lineTo(945,262); c.closePath(); c.fill();
    c.fillStyle='#fff'; for(const [x,y] of [[800,150],[1060,180],[1120,260],[1000,130],[840,300]]){ c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.moveTo(960,100); c.lineTo(960,400); c.stroke();
    /* la cheminée ÉTEINTE, tout à droite */
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.roundRect(1600,300,300,480,10); c.fill(); c.stroke();
    c.strokeStyle='rgba(73,80,87,.4)'; c.lineWidth=4; for(let y=340;y<780;y+=50) for(let x=1600+(y%100?0:40);x<1900;x+=80){ c.strokeRect(x,y-50,80,50); }
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(1660,780); c.lineTo(1660,560); c.quadraticCurveTo(1750,480,1840,560); c.lineTo(1840,780); c.closePath(); c.fill();
    c.fillStyle='#495057'; c.fillRect(1680,740,140,14); c.fillRect(1590,280,320,30);
    /* le plancher et le grand tapis */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#a0703f'); g.addColorStop(1,'#8a5a2b'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(60,35,15,.3)'; c.lineWidth=4; for(let x=0;x<1920;x+=120){ c.beginPath(); c.moveTo(x,780); c.lineTo(x+(x-960)*.25,1080); c.stroke(); }
    c.fillStyle='#5c3a1e'; c.fillRect(0,772,1920,12); }

  /* une bûche : centre (x, y), longueur L, angle a (0 = debout) */
  const DB=104;
  function buche(c,x,y,L,a,l=0){ lueurPS(c,x,y,L*.55+40,L*.55+40,l); c.save(); c.translate(x,y); c.rotate(a);
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.roundRect(-DB/2,-L/2,DB,L,14); c.fill(); c.stroke();
    c.strokeStyle='rgba(60,35,15,.45)'; c.lineWidth=4; for(let k=-L/2+30;k<L/2-20;k+=44){ c.beginPath(); c.moveTo(-DB/2+10,k); c.lineTo(-DB/2+30,k+20); c.stroke(); c.beginPath(); c.moveTo(DB/2-14,k+10); c.lineTo(DB/2-28,k+32); c.stroke(); }
    c.fillStyle='#e0a96d'; c.beginPath(); c.ellipse(0,-L/2+2,DB/2-4,16,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#a0703f'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-L/2+2,20,7,0,0,7); c.stroke(); c.restore(); }
  /* le trait doré qui suit le haut : tops = [[x gauche, x droite, y], …] ; n = marches allumées ; pale = la lumière calme */
  function trait(c,tops,n,l,pale=false){ if(l<=0||n<=0) return; const k=Math.min(tops.length,Math.ceil(n)), f=n-Math.floor(n);
    haloPS(c,cc=>{ tops.slice(0,k).forEach(([xa,xb,y],i)=>{ if(i===0) cc.moveTo(xa,y); else cc.lineTo(xa,y); cc.lineTo(i===k-1&&f>0?xa+(xb-xa)*f:xb,y); }); },l,{pale,ep:22}); }
  /* trois rangements : x de la 1re, écart, longueurs */
  const SOL=900, PET=170, MOY=280, GRA=400;
  const XB=[720,920,1120];
  /* le panier d'osier, debout : milieu x, bas au sol y, hauteur H */
  const WP=124; /* 19/12 : paniers plus étroits, groupes décalés : loin de la queue de Ti Margo, tapis bien séparés */
  function panier(c,x,yb,H,l=0){ lueurPS(c,x,yb-H/2,WP,H*.6+30,l); c.save(); c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-WP/2,yb-H); c.lineTo(x+WP/2,yb-H); c.lineTo(x+WP/2-10,yb); c.lineTo(x-WP/2+10,yb); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; for(let y=yb-H+18;y<yb;y+=22){ c.beginPath(); c.moveTo(x-WP/2,y); c.lineTo(x+WP/2,y); c.stroke(); } for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x+k*24,yb-H); c.lineTo(x+k*22,yb); c.stroke(); } c.restore();
    c.fillStyle='#a0703f'; c.beginPath(); c.roundRect(x-WP/2-6,yb-H-10,WP+12,18,8); c.fill(); c.restore(); }
  function tapis(c,x0,x1,co,l=0,pale=false){ if(l>0) haloPS(c,cc=>cc.roundRect(x0-8,SOL-14,x1-x0+16,58,24),l*.9,{pale,ep:26}); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.beginPath(); c.roundRect(x0,SOL-6,x1-x0,42,18); c.fill(); c.stroke(); }
  const HP=[170,280,400];
  const RX=[745,883,1021], VX=[1230,1368,1506];
  /* le jeu : trois bouteilles en plastique */
  function bouteille(c,x,yb,H,z,l){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,yb-H/2,90,H*.6,l); c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#1c7ed6'; c.lineWidth=6;
    c.beginPath(); c.moveTo(x-46,yb); c.lineTo(x-46,yb-H*.68); c.quadraticCurveTo(x-46,yb-H*.82,x-18,yb-H*.88); c.lineTo(x-18,yb-H+14); c.lineTo(x+18,yb-H+14); c.lineTo(x+18,yb-H*.88); c.quadraticCurveTo(x+46,yb-H*.82,x+46,yb-H*.68); c.lineTo(x+46,yb); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-22,yb-H,44,22,5); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(x-30,yb-H*.62,10,H*.5); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const hs=[200,300,420], xs=[800,980,1160], ts=[tPetiteJ,tMoyJ,tGrJ];
      xs.forEach((x,i)=>bouteille(fond,x,SOL,hs[i],entreE(T,tBout-.7+i*.25,tBout+i*.25),luPS(T,ts[i]-.2,ts[i]+1.2))); }
    else if(T>=q){ const enR=T>=r;
      tapis(fond,668,1098,['#ff8787','#c92a2a'],enR?luPS(T,tRouge-.2,tPetit-.4):0); tapis(fond,1153,1583,['#8ce99a','#2b8a3e']);
      panier(fond,RX[0],SOL,HP[0]); panier(fond,RX[1],SOL,HP[1]); panier(fond,RX[2],SOL,HP[2]);
      panier(fond,VX[0],SOL,HP[0]); panier(fond,VX[1],SOL,HP[2]); panier(fond,VX[2],SOL,HP[1]);
      if(enR){ const nR=T<tPetit-.2?0:T<tMoyen-.2?1:T<tGrand-.2?2:3; trait(fond,RX.map((x,i)=>[x-WP/2-6,x+WP/2+6,SOL-HP[i]-12]),nR,luPS(T,tPetit-.3,tVert-.5));
        const nV=T<tMonteV-.6?0:T<tRedesc-.2?2:3; trait(fond,[[VX[0]-WP/2-6,VX[0]+WP/2+6,SOL-HP[0]-12],[VX[1]-WP/2-6,VX[1]+WP/2+6,SOL-HP[2]-12],[VX[2]-WP/2-6,VX[2]+WP/2+6,SOL-HP[1]-12]],nV,luPS(T,tMonteV-.6),true); } }
    else { const en1=T>=ran;
      /* couchées en désordre, puis debout côte à côte */
      const L3=[PET,MOY,GRA], ts=[tPetite,tMoyenne,tGrande];
      const couche=[[1420,870,-1.45],[880,878,1.62],[1150,805,-1.5]];
      L3.forEach((L,i)=>{ const u=en1?douxE(entreE(T,ts[i]-.8,ts[i]+.1)):0, a=couche[i][2]*(1-u), x=couche[i][0]+(XB[i]-couche[i][0])*u, yd=SOL-L/2, ycou=couche[i][1], y=ycou+(yd-ycou)*u;
        const l=T<ran?luPS(T,tBuches0-.2,tBuches0+1.2)*.4:(T<esc?luPS(T,ts[i]-.1,ts[i]+1.2):luPS(T,tRangees-.3));
        buche(fond,x,y,L,a,l); });
      if(T>=esc){ const n=T<tM1-.2?0:T<tM2-.2?1:T<tM3-.2?2:3; trait(fond,XB.map((x,i)=>[x-DB/2-6,x+DB/2+6,SOL-L3[i]-14]),n,luPS(T,tM1-.3,tRangees-.4)*(T>=tEsc-.1?1:.9)); }
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1360,560,.7); }
    K.nuit(T); }

  miniPS(tEsc+.4,'Le petit, le moyen, le grand :<br>ça monte comme un <span style="color:#d9480f">escalier</span> !',{y:20,fs:62,x:540,w:1340});
  const f=K.film({ titre:'Les trois bûches', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<ran) T>=tCheminee-.4&&T<tBuches0-.6?g.montre():(T>=tBuches0-.6?g.regarde():g.ouvre());
      else if(T<esc) [tPetite,tMoyenne,tGrande].some(t=>T>=t-.9&&T<t+.2)?g.donne():g.regarde();
      else if(T<q) T>=tEsc-.3?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?(T<tVertQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tPetit-.3&&T<tVert-.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
