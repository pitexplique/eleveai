/* MOYENNE SECTION, SHORT 22 « Les écharpes » (ms_longueur_comparer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §5.
   Ti Margo tient ses deux écharpes par un bout, à la même hauteur (la main 3D est posée au pixel MAIN) : la grise descend plus bas.
   Question : trois écharpes pendues à la même barre ; rouge (longue) à gauche, VERTE (courte) au milieu, bleue (moyenne) à droite → la verte. */
FILMS['longueur-comparer']=function(outils){
  const YC=310, MAIN=[740,1060], EJ=95, EG=215,   /* relecture 4 : main plus haute, écharpes à droite de la queue, la grise finit bien au-dessus de y 1700 */
        BARRE=420, QX=[280,540,800], QL=[560,250,410], QC=[['#e03131','#fff'],['#2f9e44','#ffe066'],['#1c7ed6','#fff']];
  const DUR={'00-accroche':17.183,'01-question':10.371,'01b-reponse':10.288,'02-jeu':14.027};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tFroid=a0('froid'), tVoici=a0('voici'), tJaune=a0('jaune'), tGrise=a0('grise'), tTiens=a0('tiens'), tHauteur=a0('hauteur'), tDescend=a0('descend'), tLongue=a0('longue');
  const mq=m('01-question'), tBarreQ=mq('barre'), tLaquelle=mq('laquelle'), tMontre=mq('montrela');
  const mr=m('01b-reponse'), tBarreR=mr('barre'), tVerte=mr('verte'), tPremiere=mr('premiere'), tCourte=mr('courte');
  const mj=m('02-jeu'), tChauss=mj('chaussettes'), tHautJ=mj('hauteur'), tLongueJ=mj('longue'), tBye=mj('bientot');

  function decor(c){ /* l'entrée de la maison en hiver : le mur, la fenêtre et sa neige, le paillasson */
    c.fillStyle='#fff3bf'; c.fillRect(0,0,1080,1500); c.fillStyle='rgba(250,176,5,.12)'; for(let x=30;x<1080;x+=120) c.fillRect(x,0,60,1500);
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(640,640,360,300,14); c.fill(); c.stroke(); c.beginPath(); c.rect(664,664,312,252); c.clip();
    c.fillStyle='#d0ebff'; c.fillRect(640,640,360,300); c.fillStyle='#fff'; for(let k=0;k<26;k++){ c.beginPath(); c.arc(670+(k*83)%300,670+(k*53)%220,5+k%3,0,7); c.fill(); } c.beginPath(); c.ellipse(820,930,240,50,0,0,7); c.fill(); c.restore();
    c.fillStyle='#b9a27a'; c.fillRect(816,640,10,300);
    const g=c.createLinearGradient(0,1500,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1500,1080,420); c.fillStyle='#fff'; c.fillRect(0,1484,1080,20); }
  /* une écharpe qui pend : (x, y) = le haut, L = sa longueur ; rayures blanches, franges en bas ; lb = la lueur du bas */
  function echarpe(c,x,y,L,coul,raie,{l=0,lb=0}={}){ const w=96; if(l>0){ lueurMS(c,x,y+L/2,90,L*.6,l*.7); haloMS(c,cc=>cc.roundRect(x-w/2,y,w,L,14),l*.9,{ep:16}); } if(lb>0) lueurMS(c,x,y+L,90,60,lb);
    c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y,w,L,14); c.fill(); c.stroke();
    c.fillStyle=raie; for(let k=60;k<L-40;k+=90) c.fillRect(x-w/2+5,y+k,w-10,18);
    c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let d=-38;d<=38;d+=15){ c.beginPath(); c.moveTo(x+d,y+L-4); c.lineTo(x+d,y+L+30); c.stroke(); } c.restore(); }
  function chaussette(c,x,y,L,coul,l){ if(l>0) lueurMS(c,x+20,y+L/2,100,L*.6,l); c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.lineJoin='round';
    /* relecture 6 : une vraie chaussette (la jambe était un triangle) */ c.beginPath(); c.moveTo(x-40,y); c.lineTo(x+40,y); c.lineTo(x+40,y+L-74); c.lineTo(x+92,y+L-74); c.quadraticCurveTo(x+130,y+L-37,x+92,y+L); c.lineTo(x-6,y+L); c.quadraticCurveTo(x-40,y+L,x-40,y+L-36); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x-38,y+6,76,26); c.restore(); c.fillStyle='#fab005'; c.fillRect(x-12,y-26,24,40); }

  /* relecture 6 : une plaque de bois vissée au mur, qui porte le bout de la barre ou de la corde */
  function plaque(c,x,y){ c.save(); c.fillStyle='#d9a866'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x-38,y-64,76,128,14); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; for(const d of [-46,46]){ c.beginPath(); c.arc(x,y+d,7,0,7); c.fill(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tChauss-.5,tChauss+.2); if(z>0){ fond.save(); fond.globalAlpha=z; 
        /* relecture 6 : la corde est nouée à deux crochets vissés au mur ; tout monte au-dessus de la fenêtre */
        for(const x of [90,990]) plaque(fond,x,YC); fond.strokeStyle='#495057'; fond.lineWidth=7; fond.beginPath(); fond.moveTo(90,YC); fond.lineTo(990,YC); fond.stroke();
        for(const x of [90,990]){ fond.fillStyle='#868e96'; fond.strokeStyle='#343a40'; fond.lineWidth=5; fond.beginPath(); fond.arc(x,YC,17,0,7); fond.fill(); fond.stroke(); }
        chaussette(fond,350,YC,300,'#4dabf7',luMS(T,tLongueJ-.3,tBye)*.9); chaussette(fond,660,YC,220,'#f06595',0);
        const h=luMS(T,tHautJ-.3,tLongueJ-.4); if(h>0) lueurMS(fond,540,YC,420,40,h*.8); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ /* les deux écharpes tenues par un bout, dans la main de Ti Margo */
      const z=entreE(T,tVoici-.4,tVoici+.3); if(z>0){ const [x,y]=MAIN, lh=luMS(T,tHauteur-.4,tDescend-.4);
        dev.save(); dev.globalAlpha=z; const Y=y+70;
        /* les deux bouts, noués dans le poing */
        for(const [cx,co] of [[x+EG,'#868e96'],[x+EJ,'#fab005']]){ dev.fillStyle=co; dev.strokeStyle='rgba(0,0,0,.4)'; dev.lineWidth=4; dev.beginPath(); dev.moveTo(x+6,y+4); dev.lineTo(x+22,y+12); dev.lineTo(cx+44,Y+4); dev.lineTo(cx-44,Y+4); dev.closePath(); dev.fill(); dev.stroke(); }
        echarpe(dev,x+EG,Y,360,'#868e96','#dee2e6',{l:Math.max(luMS(T,tGrise-.3,tTiens-.3)*.8,luMS(T,tLongue-.3)*.9),lb:luMS(T,tDescend-.3,tLongue-.3)});
        echarpe(dev,x+EJ,Y,200,'#fab005','#fff',{l:luMS(T,tJaune-.3,tGrise-.3)*.8,lb:luMS(T,tDescend-.3,tLongue-.3)*.6});
        if(lh>0){ dev.globalAlpha=z*lh; dev.setLineDash([16,12]); dev.strokeStyle='#e8590c'; dev.lineWidth=7; dev.beginPath(); dev.moveTo(x+10,Y); dev.lineTo(x+EG+70,Y); dev.stroke(); } dev.restore(); }
      if(T<tFroid+1.5) ceintureMS(fond,540,760,.7);
      K.nuit(T); return; }
    /* la barre et les trois écharpes */
    const R=T>=r; for(const x of [130,950]) plaque(fond,x,BARRE-3);   /* relecture 6 : la barre est portée par deux plaques vissées au mur */ fond.save(); fond.fillStyle='#8a5a2b'; fond.strokeStyle='#5c3a1e'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(120,BARRE-20,840,34,14); fond.fill(); fond.stroke();
    for(const x of [130,950]){ fond.beginPath(); fond.arc(x,BARRE-3,26,0,7); fond.fill(); fond.stroke(); } fond.restore();
    const lb=!R?luMS(T,tBarreQ-.3,tLaquelle)*.8:luMS(T,tBarreR-.3,tVerte-.3)*.9; if(lb>0) haloMS(fond,cc=>cc.roundRect(120,BARRE-20,840,34,14),lb,{ep:18});
    for(let i=0;i<3;i++){ const pale=!R?luMS(T,tLaquelle-.4)*.55:0; let l=0, lbas=0; if(R&&i===1){ l=luMS(T,tVerte-.3)*.9; lbas=luMS(T,tPremiere-.3)*1; }
      if(pale>0) lueurMS(fond,QX[i],BARRE+QL[i]/2,100,QL[i]*.6,pale); echarpe(fond,QX[i],BARRE+8,QL[i],QC[i][0],QC[i][1],{l,lb:lbas}); }
    K.nuit(T); }

  /* la main droite 3D posée au pixel (px, py) du short (même calcul que gestesMS().vers, avec les mesures des shorts) */
  function versV(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; P.tetY=.3; P.regY=.3; }
  miniMSv(tLongue+.5,'Au même départ :<br><span style="color:#e8590c">la plus longue</span> !',{y:215,fs:72,x:90,w:900});
  { const mm=window.tiMargoMiniature; window.tiMargoMiniature=()=>{ mm(); for(const d of document.querySelectorAll('div.cv')) if(d.textContent.startsWith('Moyenne section')) d.style.top='450px'; }; }   /* le bandeau sous le titre : en bas, il cachait les écharpes */
  const f=K.film({ titre:'Les écharpes', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q){ if(T<tVoici-.4) g.ouvre(); else { g.fier(); versV(P,...MAIN); } }
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); versV(P,...MAIN); } } });
  f.question.rebours=12; return f;
};
