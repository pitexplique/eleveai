/* MOYENNE SECTION, SHORT 35 « La brochette de fruits » (ms_motif_intrus), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §2.
   Une table de goûter ; la brochette fraise, banane, fraise, banane. Question : une autre brochette de six morceaux,
   fraise, banane, fraise, banane, KIWI, banane ; trois étoiles : la 1re fraise (à gauche), la 2e banane (au milieu), le kiwi (à droite)
   → le kiwi ; une fraise prend sa place. Jeu : banane, pomme… sur une assiette. 12 s de silence. Ti Margo seul. */
FILMS['intrus']=function(outils){
  const YA=600, XA=k=>210+k*220, RA=88, YQ=660, XQ=k=>125+k*166, RQ=62, ETO=[0,3,4];
  const ACC=['fraise','banane','fraise','banane'], QB=['fraise','banane','fraise','banane','kiwi','banane'];
  const DUR={'00-accroche':12.54,'01-question':14.037,'01b-reponse':16.355,'02-jeu':15.658};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tBroch=a0('brochettes'), tRegle=a0('regle'), ta=[a0('fraise',1),a0('banane',1),a0('fraise',2),a0('banane',2)];
  const mq=m('01-question'), tVoici=mq('voici'), tq=[mq('fraise'),mq('banane')], tQuel=mq('quel'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tr=[mr('fraise',1),mr('banane',1),mr('fraise',2),mr('banane',2),mr('kiwi',1)], tKiwi=mr('kiwi',2), tIci=mr('ici'), tFraise=mr('fraise',3);
  const mj=m('02-jeu'), tAss=mj('assiette'), tj=[mj('banane',1),mj('pomme',1),mj('banane',2),mj('pomme',2)], tMange=mj('mangeles'), tBye=mj('bientot');

  function decor(c){ /* la cuisine du goûter : le mur, la fenêtre, la table (derrière Ti Margo), le carrelage */
    c.fillStyle='#fff3d6'; c.fillRect(0,0,1080,1180); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1080;x+=140) c.fillRect(x,0,70,1180);
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(330,770,420,300,14); c.fill(); c.stroke(); c.beginPath(); c.rect(354,794,372,252); c.clip();
    c.fillStyle='#bfe6fb'; c.fillRect(330,770,420,300); nuageMS(c,560,880,.6); c.fillStyle='#8fd07f'; c.beginPath(); c.ellipse(450,1050,220,70,0,Math.PI,0); c.fill(); c.restore(); c.fillStyle='#b9a27a'; c.fillRect(536,770,8,300);
    c.fillStyle='#d8a468'; c.fillRect(0,1150,1080,90); c.fillStyle='#8a5a2b'; c.fillRect(0,1146,1080,8); c.fillRect(0,1236,1080,8); c.fillStyle='#b5793f'; for(const x of [60,1000]) c.fillRect(x-16,1244,32,200);
    /* sur la table : un verre de jus à gauche, une coupe de fruits à droite (loin de Ti Margo) */
    c.save(); c.fillStyle='rgba(208,235,255,.8)'; c.strokeStyle='#74a6c8'; c.lineWidth=5; c.beginPath(); c.moveTo(110,1030); c.lineTo(120,1150); c.lineTo(190,1150); c.lineTo(200,1030); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffa94d'; c.beginPath(); c.moveTo(114,1062); c.lineTo(120,1146); c.lineTo(190,1146); c.lineTo(196,1062); c.closePath(); c.fill(); c.restore();
    pommeE(c,895,1078,40); pommeE(c,968,1084,36);
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(840,1100); c.quadraticCurveTo(930,1170,1020,1100); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.fillStyle='#e9ecef'; c.fillRect(0,1240,1080,680); c.strokeStyle='#ced4da'; c.lineWidth=4; for(let y=1300;y<1920;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } for(let x=60;x<1080;x+=180){ c.beginPath(); c.moveTo(x,1240); c.lineTo(x,1920); c.stroke(); } }

  /* la pique en bois, de x0 à x1 */
  function pique(c,y,x0,x1){ c.save(); c.fillStyle='#e9c07a'; c.strokeStyle='#a0682e'; c.lineWidth=4; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+30,y-7); c.lineTo(x1,y-7); c.lineTo(x1,y+7); c.lineTo(x0+30,y+7); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* les morceaux : (x, y) = le centre, R = la taille ; l = halo doré ; pa = lueur pâle */
  function morceau(c,x,y,R,nom,{l=0,pa=0,z=1}={}){ if(z<=0) return; if(pa>0) lueurMS(c,x,y,R*1.7,R*1.8,pa*.6); if(l>0){ lueurMS(c,x,y,R*1.9,R*2,l*.85); haloMS(c,cc=>cc.arc(x,y,R*1.25,0,7),l,{ep:18}); }
    c.save(); c.translate(x,y); c.scale(z*R/100,z*R/100); c.lineJoin='round';
    if(nom==='fraise'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=6; c.beginPath(); c.moveTo(0,112); c.bezierCurveTo(-120,40,-112,-84,0,-74); c.bezierCurveTo(112,-84,120,40,0,112); c.fill(); c.stroke();
      c.fillStyle='#ffe066'; for(const [a,b] of [[-50,-30],[0,-40],[50,-30],[-60,15],[-20,5],[20,5],[60,15],[-30,50],[10,52],[0,85],[40,48]]){ c.beginPath(); c.ellipse(a,b,5,8,0,0,7); c.fill(); }
      c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); for(let i=0;i<7;i++){ const t=Math.PI+i*Math.PI/6; c.lineTo(Math.cos(t)*62,-76+Math.sin(t)*36); c.lineTo(Math.cos(t+Math.PI/12)*22,-76+Math.sin(t+Math.PI/12)*12); } c.closePath(); c.fill(); c.stroke(); }
    else if(nom==='banane'){ c.fillStyle='#ffe066'; c.strokeStyle='#c99700'; c.lineWidth=6; c.beginPath(); c.arc(0,0,92,0,7); c.fill(); c.stroke(); c.fillStyle='#fff9db'; c.beginPath(); c.arc(0,0,76,0,7); c.fill();
      c.fillStyle='#a0682e'; for(let i=0;i<6;i++){ const t=i*Math.PI/3; c.beginPath(); c.ellipse(Math.cos(t)*20,Math.sin(t)*20,5,8,t,0,7); c.fill(); } }
    else if(nom==='kiwi'){ c.fillStyle='#8c6b3a'; c.strokeStyle='#5c4320'; c.lineWidth=6; c.beginPath(); c.arc(0,0,94,0,7); c.fill(); c.stroke(); c.fillStyle='#82c91e'; c.beginPath(); c.arc(0,0,82,0,7); c.fill();
      c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(0,0,30,24,0,0,7); c.fill(); c.fillStyle='#212529'; for(let i=0;i<14;i++){ const t=i*Math.PI/7; c.beginPath(); c.ellipse(Math.cos(t)*44,Math.sin(t)*44,4.5,8,t,0,7); c.fill(); }
      c.strokeStyle='rgba(216,245,162,.6)'; c.lineWidth=3; for(let i=0;i<14;i++){ const t=i*Math.PI/7+.22; c.beginPath(); c.moveTo(Math.cos(t)*32,Math.sin(t)*28); c.lineTo(Math.cos(t)*74,Math.sin(t)*74); c.stroke(); } }
    else if(nom==='pomme'){ /* une demi-pomme, vue de face : la peau rouge autour, le cœur et ses pépins, la queue, la feuille */
      c.fillStyle='#fff9db'; c.strokeStyle='#e03131'; c.lineWidth=13; c.beginPath(); c.moveTo(0,-62); c.bezierCurveTo(40,-100,105,-70,98,0); c.bezierCurveTo(92,70,40,100,0,88); c.bezierCurveTo(-40,100,-92,70,-98,0); c.bezierCurveTo(-105,-70,-40,-100,0,-62); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#f3e3a6'; c.beginPath(); c.ellipse(0,8,30,40,0,0,7); c.fill(); c.fillStyle='#5c3a1e'; for(const d of [-12,12]){ c.beginPath(); c.ellipse(d,6,7,13,d>0?.35:-.35,0,7); c.fill(); }
      c.strokeStyle='#6b4226'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(0,-64); c.lineTo(8,-100); c.stroke(); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(34,-94,26,12,-.3,0,7); c.fill(); c.stroke(); }
    c.restore(); }
  /* une étoile dorée, au-dessus d'un morceau */
  function etoile(c,x,y,R,z=1,l=0){ if(z<=0) return; R*=z; if(l>0) lueurMS(c,x,y,R*1.9,R*1.9,l); c.save(); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=5; c.lineJoin='round'; c.beginPath();
    for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?R*.45:R; c.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const dit=(T,t)=>lueurMA(T,t,t+.45,.15);

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* le jeu : banane, pomme, banane, pomme sur une assiette */
      const z=entreE(T,tAss-.5,tAss+.1); if(z>0){ fond.save(); fond.globalAlpha=z; ombreMS(fond,540,700,470,40); fond.fillStyle='#fff'; fond.strokeStyle='#adb5bd'; fond.lineWidth=7; fond.beginPath(); fond.ellipse(540,640,470,170,0,0,7); fond.fill(); fond.stroke();
        fond.strokeStyle='#74c0fc'; fond.lineWidth=6; fond.beginPath(); fond.ellipse(540,640,420,140,0,0,7); fond.stroke(); fond.restore(); }
      ['banane','pomme','banane','pomme'].forEach((n,k)=>{ const zz=zoom(T,tj[k]-.1,.35); const l=Math.max(dit(T,tj[k]),lueurMA(T,tMange-.4+k*.45,tMange+k*.45,.15)); morceau(fond,210+k*220,640,n==='pomme'?78:84,n,{z:zz,l}); });
      K.nuit(T); return; }
    if(T<q){ const z0=entreE(T,tBroch-.5,tBroch+.1); if(z0>0){ fond.save(); fond.globalAlpha=z0; pique(fond,YA,40,1040); fond.restore(); }
      ACC.forEach((n,k)=>morceau(fond,XA(k),YA,RA,n,{z:zoom(T,tBroch-.2+k*.15,.3),l:Math.max(dit(T,ta[k]),k<2?luMS(T,tRegle-.3,tRegle+1)*.6:0)}));
      if(T<tBroch+2.5) ceintureMS(fond,540,300,.75);
      K.nuit(T); return; }
    const R=T>=r, uS=R?douxE(entreE(T,tIci-.2,tFraise+.1)):0;
    { const z0=entreE(T,tVoici-.5,tVoici+.1); if(z0>0){ fond.save(); fond.globalAlpha=z0; pique(fond,YQ,30,1050); fond.restore(); } }
    QB.forEach((n,k)=>{ const z=zoom(T,tVoici-.2+k*.12,.3); let l=0, pa=0;
      if(!R){ if(k<2) l=dit(T,tq[k]); if(ETO.includes(k)) pa=luMS(T,tMontre-.3); }
      else { if(k<5) l=dit(T,tr[k]); if(k===4) l=Math.max(l,luMS(T,tr[4]+.4,tKiwi-.4)*.55,luMS(T,tKiwi-.3,tIci+.2)); }
      if(k===4&&uS>0){ /* le kiwi s'en va en haut à droite, la fraise descend à sa place */
        if(uS<1){ const p=volMA([XQ(4),YQ],[1000,250],uS,60); morceau(fond,p[0],p[1],RQ*(1-.4*uS),'kiwi',{z}); }
        const p2=volMA([XQ(4),250],[XQ(4),YQ],uS,0); morceau(fond,p2[0],p2[1],RQ,'fraise',{z:Math.min(1,uS*2),l:luMS(T,tFraise-.3)*.9}); return; }
      morceau(fond,XQ(k),YQ,RQ,n,{z,l,pa}); });
    ETO.forEach((k,i)=>etoile(fond,XQ(k),YQ-150,36,zoom(T,tQuel-.3+i*.18,.4),!R?luMS(T,tMontre-.3)*.6:(k===4?luMS(T,tKiwi-.3,tIci+.2)*.9:0)));
    K.nuit(T); }

  miniMSv(tMontre+.9,'Où est <span style="color:#d9480f">l’intrus</span> ?',{y:215,fs:76,x:90,w:900});
  const f=K.film({ titre:'La brochette de fruits', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<ta[0]-.3?g.ouvre():g.montre();
      else if(T<r) T<tVoici-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tr[0]-.3?g.ecoute():T<tKiwi-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit(); P.jaw=.35; } } });
  f.question.rebours=12; return f;
};
