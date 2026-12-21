/* MOYENNE SECTION, SHORT 18 « La course dans la cour » (ms_rang_premier_dernier), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §1.
   Trois copains courent vers la droite : le premier est devant tout le monde, le dernier derrière tout le monde.
   Question : la ligne d'arrivée à droite ; maillot vert à gauche, jaune au milieu, ROUGE (tout près de la ligne) à droite → le rouge. 12 s de silence. */
FILMS['premier-dernier']=function(outils){
  const RX=[230,515,800], RY=1045, RS=1, LIGNE=930;
  const DUR={'00-accroche':13.913,'01-question':11.46,'01b-reponse':10.485,'02-jeu':14.851};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tCourse=a0('course'), tMarques=a0('marques'), tPartez=a0('partez'), tPremier0=a0('premier'), tDernier0=a0('dernier');
  const mq=m('01-question'), tTrois=mq('trois'), tLigne=mq('ligne'), tPremierQ=mq('premier'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tRouge=mr('rouge'), tDevant=mr('devant'), tLigneR=mr('ligne'), tBravo=mr('bravo');
  const mj=m('02-jeu'), tChauss=mj('chaussures'), tPremJ=mj('premiere'), tDernJ=mj('derniere'), tBye=mj('bientot');

  function decor(c){ const g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,640); nuageMS(c,600,130,.6);
    /* l'école : le mur, les fenêtres, le toit (relecture 4 : plus bas, sous le titre de la miniature) */
    c.fillStyle='#ffe8cc'; c.strokeStyle='#c08552'; c.lineWidth=6; c.fillRect(60,450,700,180); c.strokeRect(60,450,700,180);   /* mur plus court et coureurs 15 px plus bas : leurs têtes ne touchent plus le mur */
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(30,456); c.lineTo(410,378); c.lineTo(790,456); c.closePath(); c.fill();
    c.fillStyle='#d0ebff'; c.strokeStyle='#c08552'; for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(110+k*165,488,110,100,10); c.fill(); c.stroke(); }
    /* relecture 6 : l'arbre un peu plus petit, à droite du mât du drapeau */
    c.fillStyle='#8d5524'; c.fillRect(964,530,24,110); c.fillStyle='#40c057'; for(const [a,b,rr] of [[976,488,68],[930,526,46],[1022,526,46]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); }
    /* la cour */
    const h=c.createLinearGradient(0,630,0,1920); h.addColorStop(0,'#dee2e6'); h.addColorStop(1,'#ced4da'); c.fillStyle=h; c.fillRect(0,630,1080,1290);
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=10; c.beginPath(); c.moveTo(0,1050); c.lineTo(1080,1050); c.stroke(); c.beginPath(); c.moveTo(0,760); c.lineTo(1080,760); c.stroke();
  }
  /* la ligne d'arrivée, un damier debout */
  function arrivee(c,l=0){ if(l>0) lueurMS(c,LIGNE,880,90,240,l*.8); c.save(); for(let k=0;k<12;k++) for(let i=0;i<2;i++){ c.fillStyle=(k+i)%2?'#212529':'#fff'; c.fillRect(LIGNE-24+i*24,700+k*30,24,30); }
    c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(LIGNE-24,700,48,360); c.fillStyle='#e03131'; c.fillRect(LIGNE-6,646,12,62); c.beginPath(); c.moveTo(LIGNE+6,647); c.lineTo(LIGNE+66,668); c.lineTo(LIGNE+6,690); c.fill(); c.restore(); }
  /* une chaussure posée, en file */
  function chaussure(c,x,y,l){ if(l>0) lueurMS(c,x,y-20,100,70,l); chaussureMA(c,x,y,1.05,'#4dabf7'); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ for(let k=0;k<5;k++){ const z=entreE(T,tChauss-.5+k*.15,tChauss+k*.15); if(z<=0) continue;
        const l=k===4?luMS(T,tPremJ-.3,tDernJ-.4)*.9:k===0?luMS(T,tDernJ-.3,tBye)*.9:0; fond.save(); fond.globalAlpha=z; chaussure(fond,140+k*200,900,l); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ const court=T>=tPartez-.1, d=court?(T-tPartez)*22:0;
      RX.forEach((x,i)=>{ const l=i===2?luMS(T,tPremier0-.3,tDernier0-.4)*.95:i===0?luMS(T,tDernier0-.3)*.95:0;
        enfantMS(fond,x-120+d,RY,RS,{coul:['#7950f2','#20c997','#e8590c'][i],dir:1,l,pas:court?1:0,T:T*1.4,k:i}); });
      if(T<tCourse+2.5) ceintureMS(fond,880,1180,.6);
      K.nuit(T); return; }
    const R=T>=r, la=!R?luMS(T,tLigne-.4,tPremierQ)*1:luMS(T,tLigneR-.4,tBravo)*.8; if(la>0) lueurMS(fond,LIGNE,880,90,240,la*.8);
    RX.forEach((x,i)=>{ let xx=x, p=1, l=!R?luMS(T,tPremierQ-.4)*.55:0;
      if(R&&i===2){ l=luMS(T,tRouge-.3)*1; xx=x+12*douxE(entreE(T,tLigneR,tBravo+.6)); }   /* relecture 4 : « tout près de la ligne », il s'arrête devant le damier (plus de drapeau sur la tête) */
      if(R&&i<2) xx=x+60*douxE(entreE(T,tLigneR,tBravo+.6));
      enfantMS(fond,xx,RY,RS,{coul:['#2f9e44','#fab005','#e03131'][i],dir:1,l,pas:p,T:T*1.4,k:i+2,maillot:true}); });
    arrivee(fond,0);   /* le damier par-dessus les lueurs des coureurs */
    K.nuit(T); }

  miniMSv(tDernier0+.6,'Le <span style="color:#e8590c">premier</span>, le dernier',{y:215,fs:66,x:100,w:880});
  const f=K.film({ titre:'La course dans la cour', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tMarques-.3?g.ouvre():(T<tPremier0-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tRouge-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
