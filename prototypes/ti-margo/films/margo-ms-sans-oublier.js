/* MOYENNE SECTION, SHORT 06 « Les œufs de la ferme » (ms_quantite_sans_oublier), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §3.
   Je suis les trous l'un après l'autre : un œuf dans chaque trou. Boîtes de six DEBOUT (deux colonnes, trois rangées), vues de dessus.
   Question : VERTE (pleine) à gauche, jaune (trou vide en haut) au milieu, bleue (trou vide en bas) à droite → la verte. 12 s de silence. */
FILMS['sans-oublier']=function(outils){
  const DUR={'00-accroche':13.985,'01-question':11.99,'01b-reponse':14.719,'02-jeu':14.359};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFerme=m0('ferme'), tPondu=m0('pondu'), tRange=m0('range'), tSuis=m0('suis'), tChaque=m0('chaque');
  const mq=m('01-question'), tBoites=mq('boites'), tPleine=mq('pleine'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tVerte=mr('verte'), tSuisR=mr('suis'), tVide=mr('vide'), tJaune=mr('jaune'), tBleue=mr('bleue');
  const mj=m('02-jeu'), tGob=mj('gobelets'), tCuil=mj('cuillere'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,600);
    nuageMS(c,640,160,.6);
    /* la grange rouge, au fond à gauche ; un arbre à droite */
    c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=6; c.beginPath(); c.moveTo(-20,450); c.lineTo(170,372); c.lineTo(360,450); c.lineTo(360,580); c.lineTo(-20,580); c.closePath(); c.fill(); c.stroke();
    /* relecture 4 : grange et arbre plus bas, le titre de la miniature ne les couvre plus */
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(110,470,120,110,6); c.fill(); c.strokeStyle='#c92a2a'; c.lineWidth=8; c.beginPath(); c.moveTo(110,470); c.lineTo(230,580); c.moveTo(230,470); c.lineTo(110,580); c.stroke();
    c.fillStyle='#8a5a2b'; c.fillRect(950,470,40,120); c.fillStyle='#51cf66'; for(const [x,y,rr] of [[970,450,85],[905,485,60],[1040,485,60]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    /* la barrière, la cour en paille */
    c.fillStyle='#e8c39e'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.fillRect(0,520,1080,16); c.fillRect(0,560,1080,16); for(let x=380;x<1080;x+=100){ c.beginPath(); c.roundRect(x,500,24,100,4); c.fill(); c.stroke(); }
    g=c.createLinearGradient(0,600,0,1920); g.addColorStop(0,'#e9d18f'); g.addColorStop(1,'#c9a35b'); c.fillStyle=g; c.fillRect(0,596,1080,1324);
    c.strokeStyle='rgba(150,110,40,.35)'; c.lineWidth=4; for(let k=0;k<70;k++){ const x=(k*137)%1080, y=640+(k*251)%1260; c.beginPath(); c.moveTo(x,y); c.lineTo(x+26,y-8); c.stroke(); } }

  /* une poule, (x, yBas) les pattes ; dir = 1 regarde à droite */
  function poule(c,x,yBas,s,dir=1,coul='#fff'){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle='#5c3a1e';
    c.strokeStyle='#e8590c'; c.lineWidth=6; for(const d of [-18,18]){ c.beginPath(); c.moveTo(d,-40); c.lineTo(d,0); c.lineTo(d+16,4); c.stroke(); }
    c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.fillStyle=coul;
    c.beginPath(); c.moveTo(-70,-110); c.quadraticCurveTo(-112,-170,-84,-196); c.quadraticCurveTo(-60,-150,-40,-140); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,-92,82,58,0,0,7); c.fill(); c.stroke();
    c.fillStyle=coul==='#fff'?'#f1f3f5':'#a86a32'; c.beginPath(); c.ellipse(-8,-92,44,26,-.2,0,7); c.fill(); c.stroke();
    c.fillStyle='#e03131'; for(const [a,b,rr] of [[50,-196,12],[66,-200,13],[82,-194,11]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); }
    c.fillStyle=coul; c.beginPath(); c.arc(66,-160,38,0,7); c.fill(); c.stroke();
    c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.beginPath(); c.moveTo(100,-168); c.lineTo(126,-156); c.lineTo(100,-146); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.ellipse(96,-132,8,13,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(76,-168,6,0,7); c.fill(); c.restore(); }
  /* un œuf vu de dessus */
  function oeuf(c,x,y,rx,ry,k='#fff8e7',l=0){ if(l>0) lueurMS(c,x,y,rx*1.6,ry*1.5,l); c.save(); c.fillStyle=k; c.strokeStyle='#b08968'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x-rx*.3,y-ry*.35,rx*.25,ry*.2,-.5,0,7); c.fill(); c.restore(); }
  /* une boîte de six debout : (x, y) = son centre, w × h ; pleins[i] = l'œuf du trou i (0 → 1 : son arrivée) ; trous dans l'ordre : rangée du haut (g, d), du milieu, du bas */
  const BOX={carton:['#e0c097','#9c6b30'],vert:['#8ce99a','#2b8a3e'],jaune:['#ffe066','#b08000'],bleu:['#a5d8ff','#1864ab']};
  const trou=(x,y,w,h,i)=>[x+(i%2?1:-1)*w*.24,y+(Math.floor(i/2)-1)*h*.3];
  function boite(c,x,y,w,h,coul,pleins,{lueur=0,L=()=>0,vide=()=>0}={}){ const [cl,cf]=BOX[coul]; if(lueur>0) haloMS(c,cc=>cc.roundRect(x-w/2,y-h/2,w,h,26),lueur);
    ombreMS(c,x+10,y+h/2+6,w*.6,16); c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,26); c.fill(); c.stroke(); c.restore();
    for(let i=0;i<6;i++){ const [a,b]=trou(x,y,w,h,i), rr=w*.19; c.save(); c.fillStyle='rgba(0,0,0,.1)'; c.strokeStyle=cf; c.lineWidth=4; c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); c.stroke();
        /* relecture 4 : un trou se voit creux (l'ombre du bord en haut), il ne ressemble plus à un œuf foncé */ c.clip(); c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.arc(a,b-rr*.55,rr,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(a,b+rr*.75,rr*.7,0,7); c.fill(); c.restore();
      const v=vide(i); if(v>0){ c.save(); c.globalAlpha=Math.min(1,v); c.setLineDash([14,10]); c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.arc(a,b,rr+10,0,7); c.stroke(); c.restore(); }
      const u=pleins[i]; if(u>=1) oeuf(c,a,b,w*.16,w*.2,i%3===1?'#f1d3a5':'#fff8e7',L(i)); } }

  const BX=540, BY=690, BW=430, BH=610, NIDS=[[175,500],[905,500]];
  const tPose=[0,1,2,3,4,5].map(k=>tRange+.45+k*1.05);
  const QX=[190,540,890], QY=730, QW=300, QH=440, QB=[['vert',[1,1,1,1,1,1]],['jaune',[1,0,1,1,1,1]],['bleu',[1,1,1,1,0,1]]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* la table de la cuisine, des gobelets en ligne ; une cuillère dans chacun */
      fond.fillStyle='#e7f5ff'; fond.fillRect(0,0,1080,1920); fond.fillStyle='rgba(165,216,255,.35)'; for(let y=0;y<760;y+=90) for(let x=(y/90%2)*45;x<1080;x+=90) fond.fillRect(x,y,45,45);
      fond.fillStyle='#c08552'; fond.strokeStyle='#7c4f24'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(-20,900,1120,60,10); fond.fill(); fond.stroke(); fond.fillStyle='#d9a066'; fond.fillRect(0,958,1080,962);
      ['#ff8787','#ffd43b','#74c0fc','#8ce99a'].forEach((k,i)=>{ const x=165+i*250, z=entreE(T,tGob-.4+i*.18,tGob+i*.18); if(z<=0) return; const sp=douxE(entreE(T,tCuil+i*.45,tCuil+i*.45+.45));
        fond.save(); fond.globalAlpha=z;
        if(sp>0){ const y=560+150*sp; fond.save(); fond.translate(x+18,y); fond.rotate(.18); fond.fillStyle='#ced4da'; fond.strokeStyle='#495057'; fond.lineWidth=5; fond.beginPath(); fond.roundRect(-9,-150,18,210,8); fond.fill(); fond.stroke(); fond.beginPath(); fond.ellipse(0,-170,28,38,0,0,7); fond.fill(); fond.stroke(); fond.restore(); }
        fond.fillStyle=k; fond.strokeStyle='rgba(0,0,0,.45)'; fond.lineWidth=6; fond.beginPath(); fond.moveTo(x-80,700); fond.lineTo(x+80,700); fond.lineTo(x+62,900); fond.lineTo(x-62,900); fond.closePath(); fond.fill(); fond.stroke();
        fond.fillStyle='rgba(0,0,0,.18)'; fond.beginPath(); fond.ellipse(x,700,80,16,0,0,7); fond.fill(); fond.restore(); });
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r;
      QB.forEach(([coul,pl],i)=>{ const bon=i===0; let lu=0, L=()=>0, vide=()=>0;
        if(!R&&T>=tBoites-.3) lu=luMS(T,tBoites-.3+i*.3,tBoites+.6+i*.3)*.55;
        if(R&&bon){ lu=luMS(T,tVerte-.3); L=k=>lueurMA(T,tSuisR+.1+k*.36,tSuisR+.5+k*.36)+luMS(T,tVide-.2,tVide+1)*.7; }
        if(R&&i===1) vide=k=>k===1?luMS(T,tJaune-.3)*(.75+.25*Math.sin(T*7)):0;
        if(R&&i===2) vide=k=>k===4?luMS(T,tBleue-.3)*(.75+.25*Math.sin(T*7)):0;
        boite(fond,QX[i],QY,QW,QH,coul,pl,{lueur:lu,L,vide}); });
      if(R){ const z=luMS(T,tSuisR-.4,tVide+.4,.25); if(z>0){ const k=Math.max(0,Math.min(5,Math.floor((T-tSuisR-.1)/.36))); const [a,b]=trou(QX[0],QY,QW,QH,k); mainMA(dev,a+20,b+30,.9,z); } }
      K.nuit(T); return; }
    /* les deux poules sur leur nid ; les œufs volent un par un jusqu'au trou suivant */
    NIDS.forEach(([x,y],k)=>{ fond.fillStyle='#d4a017'; fond.strokeStyle='#9c6b10'; fond.lineWidth=5; fond.beginPath(); fond.ellipse(x,y+10,120,34,0,0,7); fond.fill(); fond.stroke(); poule(fond,x,y,1.05,k?-1:1,k?'#c47a3a':'#fff'); });
    const pleins=tPose.map(t=>T>=t?1:0); boite(fond,BX,BY,BW,BH,'carton',pleins,{L:k=>luMS(T,tPose[k]-.05,tPose[k]+.6)*.9+luMS(T,tChaque-.3,tChaque+1.2)*.6});
    tPose.forEach((t,k)=>{ const u=(T-t+.75)/.75; if(u>0&&u<1){ const [a,b]=trou(BX,BY,BW,BH,k), [nx,ny]=NIDS[k%2]; const [x,y]=volMA([nx,ny-20],[a,b],u,160); oeuf(dev,x,y,BW*.16,BW*.2,k%3===1?'#f1d3a5':'#fff8e7'); } });
    if(T<tFerme) ceintureMS(fond,190,1150,.7);   /* relecture 4 : sur la paille libre, à gauche, plus derrière la tête de Ti Margo */
    K.nuit(T); }

  miniMSv(q+4.6,'Quelle boîte est <span style="color:#2b8a3e">pleine</span> ?',{y:215,fs:72,x:50,w:980});
  const f=K.film({ titre:'Les œufs de la ferme', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tRange-.2?(T<tPondu-.3?g.ouvre():g.regarde()):(T<tPose[5]+.4?g.donne():g.fier());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tVerte-.2?g.ouvre():(T<tVide+.4?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.ecoute(); } });
  f.question.rebours=12; return f;
};
