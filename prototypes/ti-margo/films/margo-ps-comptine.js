/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 09 : « Cache-cache au camping » (micro ps_quantite_comptine), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§7). Chaque mot de la comptine allume une grosse empreinte dans l'herbe.
   Question : « Un… trois, quatre, cinq, six » : quel nombre est oublié ? → la carte VERTE, à gauche (deux doigts) ; la rouge en a trois. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['comptine']=function(outils){
  const DUR={'00-accroche':12.208,'01-question':14.728,'01b-reponse':11.881,'02-jeu':12.042};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCompte=m0('compte'), tN0=['un','deux','trois','quatre','cinq','six'].map(w=>m0(w)), tArr=m0("J'arrive");
  const mq=m('01-question'), tNq=[mq('Un'),null,mq('trois'),mq('quatre'),mq('cinq'),mq('six')], tOub=mq('oublié'), tMain=mq('main');
  const mr=m('01b-reponse'), tR1=mr('Un'), tR2=mr('deux',1), tDeuxD=mr('Deux',3), tVerte=mr('verte'), tCoucou=mr('Coucou');
  const mj=m('02-jeu'), tCache=mj('cache-cache'), tSix=mj('six'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#9fd3f2'); g.addColorStop(1,'#e3f4fc'); c.fillStyle=g; c.fillRect(0,0,1080,700);
    nuagePS(c,250,120,.9,'#f6fbfe'); nuagePS(c,860,90,.7,'#eef7fc');
    /* des collines pâles, puis le grand pré */
    c.fillStyle='#c3e6a5'; c.beginPath(); c.moveTo(0,300); c.quadraticCurveTo(300,170,620,280); c.quadraticCurveTo(860,200,1080,260); c.lineTo(1080,700); c.lineTo(0,700); c.fill();
    g=c.createLinearGradient(0,260,0,1920); g.addColorStop(0,'#a9dc8a'); g.addColorStop(1,'#7bc25a'); c.fillStyle=g; c.fillRect(0,330,1080,1590);
    c.strokeStyle='rgba(47,120,40,.35)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<120;k++){ const x=(k*397)%1080, y=360+(k*733)%1540; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x+8,y); c.lineTo(x+12,y-16); c.stroke(); } }

  /* une grosse empreinte d'écureuil : (x, y) le milieu ; ≈ 150 px de haut à s = 1 ; sombre, ou dorée quand elle s'allume */
  function empreinte(c,x,y,s,l,a=0){ const k=Math.min(1,l); lueurPS(c,x,y-10*s,110*s,120*s,k); c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
    c.fillStyle=k>0?`rgb(${Math.round(92+163*k)},${Math.round(70+142*k)},${Math.round(46+13*k)})`:'#5c462e'; c.strokeStyle=k>0?'#c27c0e':'rgba(60,45,30,.0)'; c.lineWidth=5;
    c.globalAlpha=k>0?1:.55; c.beginPath(); c.ellipse(0,22,44,38,0,0,7); c.fill(); if(k>0) c.stroke();
    for(const [dx,dy] of [[-48,-26],[-18,-52],[18,-52],[48,-26]]){ c.beginPath(); c.ellipse(dx,dy,15,20,dx/120,0,7); c.fill(); if(k>0) c.stroke(); } c.restore(); }
  /* l'écureuil, de profil, tourné vers la droite : (x, yBas) ; ≈ 200 px de haut à s = 1 */
  function ecureuil(c,x,yBas,s,{tete=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#7a3e12'; c.lineWidth=5;
    if(!tete){ c.fillStyle='#e8803a'; c.beginPath(); c.moveTo(-30,-30); c.bezierCurveTo(-140,-40,-150,-200,-60,-210); c.bezierCurveTo(-10,-214,-20,-160,-60,-150); c.bezierCurveTo(-90,-120,-60,-70,-10,-60); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(10,-55,52,50,0,0,7); c.fill(); c.stroke();
      c.fillStyle='#fde3c8'; c.beginPath(); c.ellipse(32,-48,22,32,.3,0,7); c.fill(); c.fillStyle='#e8803a'; c.beginPath(); c.ellipse(40,-6,22,9,0,0,7); c.fill(); c.stroke(); }
    const [hx,hy]=tete?[0,-40]:[52,-112]; c.fillStyle='#e8803a'; c.beginPath(); c.moveTo(hx-14,hy-26); c.lineTo(hx-6,hy-58); c.lineTo(hx+10,hy-30); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(hx,hy,40,34,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fde3c8'; c.beginPath(); c.ellipse(hx+20,hy+12,18,14,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(hx+12,hy-6,7,0,7); c.fill(); c.beginPath(); c.arc(hx+38,hy+6,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(hx+14,hy-8,2.4,0,7); c.fill(); c.restore(); }
  /* la tente orange, vue de face : (x, yBas) ; la porte sombre au milieu */
  function tente(c,x,yBas,s,tete=0){ ombrePS(c,x,yBas+6,230*s,26*s,.22); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#ff922b'; c.strokeStyle='#a5520f'; c.lineWidth=8; c.beginPath(); c.moveTo(-210,0); c.lineTo(0,-300); c.lineTo(210,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#5c2d0a'; c.beginPath(); c.moveTo(-80,0); c.lineTo(0,-170); c.lineTo(80,0); c.closePath(); c.fill();
    c.strokeStyle='#ffd8a8'; c.lineWidth=6; c.beginPath(); c.moveTo(0,-300); c.lineTo(0,-330); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(0,-330); c.lineTo(40,-318); c.lineTo(0,-306); c.fill();
    c.restore(); if(tete>0){ c.save(); c.globalAlpha=Math.min(1,tete); ecureuil(c,x,yBas-30*s+60*(1-douxE(Math.min(1,tete)))*s,s*1.1,{tete:true}); c.restore(); } }
  /* l'arbre contre lequel Ti Margo compte */
  function arbre(c,x,yBas){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.beginPath(); c.roundRect(x-40,yBas-620,80,620,14); c.fill(); c.stroke();
    c.fillStyle='#40a35a'; for(const [dx,dy,rr] of [[-45,-650,80],[45,-660,80],[0,-740,95],[0,-600,80]]){ c.beginPath(); c.arc(x+dx,yBas+dy,rr,0,7); c.fill(); } }
  /* une grande carte de couleur, une main levée */
  const WC=300, HC=380, carteTrace=(x,y)=>c=>c.roundRect(x-WC/2-14,y-HC/2-14,WC+28,HC+28,40);
  function carte(c,x,y,n,coul,bord,l){ lueurPS(c,x,y,WC*.75,HC*.65,l); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=12; c.beginPath(); c.roundRect(x-WC/2,y-HC/2,WC,HC,34); c.fill(); c.stroke();
    mainDoigtsMA(c,x+44,y+HC/2-60,2.1,n,'#4dabf7'); }

  /* le chemin des bonds : de l'arbre (en bas à gauche) jusqu'à la porte de la tente (en haut à droite) */
  const PA=[[270,975],[430,935],[580,870],[480,765],[635,700],[775,645]], TX=[860,610];
  const PQ=[0,1,2,3,4,5].map(i=>[130+164*i,i%2?465:320]);
  function cheminAllume(c,P,s,lum){ P.forEach(([x,y],i)=>empreinte(c,x,y,s,lum[i],.55)); }
  function dessiner(T){ K.debut();
    if(T>=jeu){ tente(fond,...TX,.8); cheminAllume(fond,PA,.95,PA.map(()=>1)); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.save(); fond.globalAlpha=z;
      const lum=PQ.map((p,i)=>enR?(i===0?luPS(T,tR1-.1,tCoucou-.8):(i===1?luPS(T,tR2-.1,tCoucou-.8):0)):(i===1?0:luPS(T,tNq[i]-.1,K.fin('01-question')+11.5)));
      cheminAllume(fond,PQ,1.1,lum); if(enR&&lum[1]>0) haloPS(fond,c=>c.ellipse(PQ[1][0],PQ[1][1]-8,100,108,0,0,7),lum[1],{ep:22});
      const zc=enR?1-entreE(T,tCoucou-.7,tCoucou-.2):1;
      if(zc>0){ fond.save(); fond.globalAlpha=zc; const lV=enR?luPS(T,tDeuxD-.1):0;
        haloPS(fond,carteTrace(272,800),lV,{ep:40}); carte(fond,272,800,2,'#b2f2bb','#2b8a3e',0); carte(fond,808,800,3,'#ffc9c9','#c92a2a',0); fond.restore(); }
      if(enR&&T>=tCoucou-.7) tente(fond,540,1000,1.3,entreE(T,tCoucou-.3,tCoucou+.5));
      fond.restore(); }
    else { arbre(fond,120,1700); tente(fond,...TX,.8);
      const lum=PA.map((p,i)=>T>=tN0[i]-.1?Math.max(.0001,luPS(T,tN0[i]-.1)):0); cheminAllume(fond,PA,.95,lum);
      /* l'écureuil bondit d'une empreinte à la suivante, à chaque mot, puis entre dans la tente */
      if(T<tArr-.6){ let i=-1; for(let k=0;k<6;k++) if(T>=tN0[k]-.35) i=k;
        const de=i<0?[120,1000]:PA[i], vers=i<5?PA[i+1]:[TX[0],TX[1]-20], u=i<0?0:douxE(entreE(T,tN0[i]-.35,tN0[i]-.05));
        const [ax,ay]=i<0?de:(i===0?[120,1000]:PA[i-1]), [bx,by]=i<0?de:PA[i], x=ax+(bx-ax)*u, y=ay+(by-ay)*u-Math.sin(Math.PI*u)*70;
        const zz=1-entreE(T,tN0[5]+.4,tArr-.6); if(zz>0){ fond.save(); fond.globalAlpha=zz; ecureuil(fond,x+(vers[0]-bx)*entreE(T,tN0[5]+.2,tArr-.6),y-20,.95); fond.restore(); } }
      if(T<acc+3.5) ceinturePS(fond,170,300,.8); }
    K.nuit(T); }

  miniPSv(tArr-.2,'La comptine :<br>un, deux… <span style="color:#d9480f">six</span> !',{y:225,fs:60,x:40,w:560});
  const f=K.film({ titre:'Cache-cache au camping', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(T<q?340:540,T<q?-.25:0); scene.y=0; scene.ySol=0;
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q){ if(T>=tCompte-.2&&T<tArr-.3){ g.ecoute(); P.paupiere=-1.25; } else g.ouvre(); }
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tCoucou-.2?g.salut(T-tCoucou+.2,2):(T>=tVerte-.2?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
