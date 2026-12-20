/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 04 : « Les courses » (micro ps_espace_position), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§24, short ; le paysage « Engel et le carton » est le pilote 04).
   Idée unique : dans, ou à côté. Aucun nombre dit ni montré.
   L'allée du supermarché : le pain est DANS le chariot, Ti Margo est À CÔTÉ du chariot.
   Question : deux images → à droite, la pastèque DANS le sac (la bonne) ; à gauche, la pastèque À CÔTÉ du sac. 12 s de silence.
   ============================================================ */
(function(){ if(typeof doudouMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['position']=function(outils){
  const DUR={'00-accroche':10.742,'01-question':10.718,'01b-reponse':9.861,'02-jeu':12.864};
  const CX=[280,800], CY=[330,900];                    /* les deux images : milieux x, haut et bas */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCourses=m0('courses'), tPain=m0('pain'), tDans0=m0('dans'), tMoi=m0('moi'), tCote0=m0('cote');
  const mq=m('01-question'), tSac=mq('sac'), tImages=mq('images'), tMontre=mq('montre'), tDansQ=mq('dans');
  const mr=m('01b-reponse'), tIci=mr('ici'), tEt=mr('et'), tCoteR=mr('cote');
  const mj=m('02-jeu'), tDoudou=mj('doudou'), tDansJ=mj('dans'), tCoteJ=mj('cote'), tBye=mj('bientot');

  function decor(c){ /* l'allée du supermarché : le mur clair, les rayons de fruits, le carrelage */
    c.fillStyle='#f1f3f5'; c.fillRect(0,0,1080,1010);
    c.fillStyle='#4dabf7'; c.fillRect(0,170,1080,26);
    const FR=[['#fd7e14','#d9480f'],['#fa5252','#c92a2a'],['#ffd43b','#e8a400'],['#69db7c','#2b8a3e']];
    for(const [k,y] of [[0,420],[1,650],[2,880]]){ /* une étagère : des cagettes pleines de fruits ronds */
      for(let i=0;i<4;i++){ const x=20+i*265, [cl,cf]=FR[(i+k)%4];
        c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=4; for(let j=0;j<5;j++){ c.beginPath(); c.arc(x+40+j*44,y-70+(j%2)*-14,30,0,7); c.fill(); c.stroke(); }
        c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.rect(x,y-62,240,62); c.fill(); c.stroke();
        c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-31); c.lineTo(x+240,y-31); c.stroke(); }
      c.fillStyle='#adb5bd'; c.fillRect(0,y,1080,18); c.fillStyle='#868e96'; c.fillRect(0,y+18,1080,6); }
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#e9ecef'); g.addColorStop(1,'#ced4da'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.strokeStyle='rgba(134,142,150,.35)'; c.lineWidth=3; for(let y=1080;y<1920;y+=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    for(let x=0;x<1080;x+=150){ c.beginPath(); c.moveTo(x,1010); c.lineTo(x+(x-540)*.5,1920); c.stroke(); }
    c.fillStyle='#868e96'; c.fillRect(0,1000,1080,12); }

  /* le chariot : le fond du panier (derrière), puis ce qu'il contient, puis le grillage et le cadre (devant) */
  const PAN=[[600,1150],[1040,1150],[985,1450],[650,1450]];
  function trace(c){ c.beginPath(); PAN.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); }
  function chariotFond(c){ ombrePS(c,820,1675,260,26,.28); c.fillStyle='rgba(173,181,189,.35)'; trace(c); c.fill(); }
  function chariotDevant(c){ c.save(); trace(c); c.clip(); c.strokeStyle='#868e96'; c.lineWidth=5;
      for(let x=560;x<1100;x+=46){ c.beginPath(); c.moveTo(x,1140); c.lineTo(x,1460); c.stroke(); } for(let y=1190;y<1460;y+=46){ c.beginPath(); c.moveTo(560,y); c.lineTo(1100,y); c.stroke(); } c.restore();
    c.strokeStyle='#495057'; c.lineWidth=10; c.lineJoin='round'; trace(c); c.stroke();
    c.lineWidth=12; c.beginPath(); c.moveTo(680,1450); c.lineTo(700,1600); c.lineTo(960,1600); c.lineTo(985,1450); c.stroke();   /* le pied */
    c.strokeStyle='#e03131'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(1040,1150); c.lineTo(1046,1085); c.stroke(); c.lineCap='butt';   /* la poignée */
    for(const x of [705,955]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x,1640,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x,1640,11,0,7); c.fill(); } }
  /* le gros pain : une baguette dorée, penchée */
  function pain(c,l){ lueurPS(c,830,1210,170,140,l); c.save(); c.translate(830,1250); c.rotate(-.55);  /* plus courte : reste DANS le panier */ c.fillStyle='#f4b860'; c.strokeStyle='#a0641e'; c.lineWidth=7;
    c.beginPath(); c.roundRect(-190,-52,380,104,52); c.fill(); c.stroke(); c.strokeStyle='#c97f2c'; c.lineWidth=9; c.lineCap='round';
    for(const x of [-105,-35,35,105]){ c.beginPath(); c.moveTo(x-30,-22); c.lineTo(x+30,18); c.stroke(); } c.restore(); }

  /* le sac de courses en papier : le fond (et ses anses, derrière), puis le devant par-dessus ; milieu x, bas y, échelle s */
  function sacFond(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#a0641e'; c.lineWidth=12; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*45,-240,40,Math.PI,0); c.stroke(); }
    c.fillStyle='#c98a4b'; c.beginPath(); c.moveTo(-110,-240); c.lineTo(110,-240); c.lineTo(100,0); c.lineTo(-100,0); c.closePath(); c.fill(); c.restore(); }
  function sacDevant(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e0b07a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.moveTo(-110,-205); c.lineTo(110,-205); c.lineTo(100,0); c.lineTo(-100,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; c.beginPath(); c.moveTo(-104,-170); c.lineTo(104,-170); c.stroke(); c.restore(); }
  /* la grosse pastèque, couchée : milieu (x, y), échelle s */
  function pasteque(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#37b24d'; c.strokeStyle='#1b5e20'; c.lineWidth=7; c.beginPath(); c.ellipse(0,0,170,115,0,0,7); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='#1b7a2e'; c.lineWidth=18; for(const dx of [-110,-40,30,100]){ c.beginPath(); c.moveTo(dx,-130); c.quadraticCurveTo(dx+30,0,dx,130); c.stroke(); } c.restore();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-70,-55,40,16,-.3,0,7); c.fill(); c.restore(); }
  /* une image : le cadre blanc, le sol, et la scène ; dedans = la pastèque dans le sac */
  function image(c,i,z,l,pale){ if(z<=0) return; const x=CX[i], [y0,y1]=CY, w=460, sol=y1-90; c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,y1-y0,34),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,y1-y0,34); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,y1-y0-8,30); c.clip(); c.fillStyle='#e9ecef'; c.fillRect(x-w/2,sol,w,y1-sol);
    if(i===0){ ombrePS(c,x-115,sol+4,100,14,.25); sacFond(c,x-115,sol,.85); sacDevant(c,x-115,sol,.85); ombrePS(c,x+105,sol+4,110,14,.25); pasteque(c,x+105,sol-70,.6); }  /* ~20 px des bords de la carte */
    else { ombrePS(c,x,sol+4,120,14,.25); sacFond(c,x,sol,1.15); pasteque(c,x,sol-230,.6); sacDevant(c,x,sol,1.15); }
    c.restore(); c.restore(); }
  /* le jeu : la chambre, le grand sac en tissu et le doudou */
  function sacTissu(c,x,y,devant){ c.save(); c.translate(x,y); c.lineJoin='round';
    if(!devant){ c.strokeStyle='#1971c2'; c.lineWidth=22; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*70,-400,60,Math.PI,0); c.stroke(); } c.fillStyle='#339af0'; c.fillRect(-170,-400,340,400); }
    else { c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=8; c.beginPath(); c.moveTo(-175,-330); c.lineTo(175,-330); c.lineTo(165,0); c.lineTo(-165,0); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#fff'; c.beginPath(); c.arc(0,-165,52,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-165,30,0,7); c.fill(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* la chambre : mur et parquet, plein écran */
      fond.fillStyle='#fff3d6'; fond.fillRect(0,0,1080,760); fond.fillStyle='rgba(255,212,120,.22)'; for(let x=0;x<1080;x+=90) fond.fillRect(x,0,38,760);
      { const g=fond.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); fond.fillStyle=g; fond.fillRect(0,760,1080,1160); }
      fond.strokeStyle='rgba(92,58,30,.22)'; fond.lineWidth=4; for(let x=0;x<1080;x+=110){ fond.beginPath(); fond.moveTo(x,760); fond.lineTo(x+(x-540)*.6,1920); fond.stroke(); } fond.fillStyle='#fff'; fond.fillRect(0,752,1080,14);
      const SX=600, SY=960, D=[[210,SY],[SX,SY-180],[910,SY]];
      const u1=entreE(T,tDansJ-.8,tDansJ+.1), u2=entreE(T,tCoteJ-.8,tCoteJ+.1);
      const [a,b,v]=u2>0?[D[1],D[2],douxE(u2)]:[D[0],D[1],douxE(u1)];
      const dx=a[0]+(b[0]-a[0])*v, dy=a[1]+(b[1]-a[1])*v-180*Math.sin(Math.PI*v), dedans=u1>=1&&u2<=0;
      const l=Math.max(luPS(T,tDoudou-.2,tDoudou+.8),luPS(T,tDansJ+.1,tDansJ+1.2),luPS(T,tCoteJ+.1,tCoteJ+1.2));
      ombrePS(fond,SX,SY+6,200,22,.25); sacTissu(fond,SX,SY,false);
      if(dedans){ doudouMA(fond,dx,dy,1.5,'ours',{lueur:l}); sacTissu(fond,SX,SY,true); }
      else { sacTissu(fond,SX,SY,true); if(u1<=0&&u2<=0) ombrePS(fond,dx,SY+4,110,16,.25); doudouMA(fond,dx,dy,1.5,'ours',{lueur:l}); } }
    else if(T>=q){ const enR=T>=r;
      const lI=enR?[luPS(T,tEt-.2,tCoteR+1.4)*.9,luPS(T,tIci-.3)]:[luPS(T,tImages-.2,tImages+1.2)*.5,luPS(T,tImages-.2,tImages+1.2)*.5];
      [0,1].forEach(i=>image(fond,i,enR?1:entreE(T,q+.2,q+.9),lI[i],enR&&i===0)); }
    else { chariotFond(fond); pain(fond,Math.max(luPS(T,tPain-.2,tPain+1.4),luPS(T,tDans0-.1,tDans0+1.6)*.8)); chariotDevant(fond);
      lueurPS(fond,300,1380,240,330,luPS(T,tCote0-.3,tCote0+1.6)*.8);
      if(T<acc+3.5) ceinturePS(fond,540,236,.6)   /* ml4 : dans la zone sûre, sur le mur libre au-dessus des fruits */; }
    K.nuit(T); }

  miniPSv(tCote0+.5,'<span style="color:#1971c2">Dans</span> le chariot,<br>ou <span style="color:#c92a2a">à côté</span> ?',{y:230,fs:62,x:60,w:960,bx:40});  /* « Dessin animé » à gauche : loin du pied du chariot */
  const f=K.film({ titre:'Les courses', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(T<q?300:540,T<q?.25:.15);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tPain-.4&&T<tMoi-.3?g.montre():(T>=tMoi-.3?g.fier():g.ouvre());
      else if(T<r) T<K.fin('01-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tIci-.3&&T<tEt-.2?g.fier():g.montre();
      else if(T<tBye-.2) T>=tDansJ-.6&&T<tCoteJ+.8?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
