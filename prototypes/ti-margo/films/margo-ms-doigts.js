/* MOYENNE SECTION, SHORT 08 « Le jeu des doigts » (ms_quantite_doigts), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §5.
   Dans le train, le paysage défile ; cinq, c'est toute ma main. Question : trois cartes de mains, orange (une main) à gauche,
   VIOLETTE (une main et un doigt) au milieu, verte (quatre doigts) à droite → la violette. Aucune carte « trois et trois ». 12 s de silence. */
FILMS['doigts']=function(outils){
  const DUR={'00-accroche':13.951,'01-question':12.633,'01b-reponse':11.558,'02-jeu':15.366};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tTrain=m0('train'), tJeu0=m0('jeu'), tCinq0=m0('cinq',1), tMain0=m0('main');
  const mq=m('01-question'), tSixQ=mq('six',1), tMains=mq('mains'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tViolette=mr('violette'), tMainR=mr('main'), tDoigtR=mr('doigt'), tSixR=mr('six'), tBravo=mr('bravo');
  const mj=m('02-jeu'), tTrois=mj('trois'), tCinqJ=mj('cinq'), tSixJ=mj('six'), tBye=mj('bientot');

  function decor(c){ /* l'intérieur du wagon : paroi crème, grande fenêtre, sièges bleus, sol */
    c.fillStyle='#fff3d6'; c.fillRect(0,0,1080,1920); c.fillStyle='#e9d8b6'; c.fillRect(0,1000,1080,920); c.fillStyle='#c9b48a'; c.fillRect(0,990,1080,14);
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(60,220,960,520,40); c.fill(); }
  /* le paysage qui défile derrière la vitre */
  function fenetre(c,T){ c.save(); c.beginPath(); c.roundRect(84,244,912,472,30); c.clip(); let g=c.createLinearGradient(0,244,0,716); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(84,244,912,472);
    const d=(T*140)%1200; for(const [x0,y,rr,k] of [[0,700,300,'#8ce99a'],[600,720,360,'#69db7c'],[1200,700,300,'#8ce99a']]) { c.fillStyle=k; c.beginPath(); c.arc(x0-d+200,y,rr,Math.PI,0); c.fill(); c.beginPath(); c.arc(x0-d+1400,y,rr,Math.PI,0); c.fill(); }
    for(let k=0;k<6;k++){ const x=((k*260-T*320)%1560+1560)%1560-200; c.fillStyle='#8a5a2b'; c.fillRect(x-8,600,16,110); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,590,46,0,7); c.fill(); }
    nuageMS(c,((700-T*40)%1300+1300)%1300-100,330,.7); c.restore(); c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.roundRect(84,244,912,472,30); c.stroke(); c.beginPath(); c.moveTo(540,244); c.lineTo(540,716); c.stroke(); }
  function sieges(c){ for(const x of [40,760]){ c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f91'; c.lineWidth=6; c.beginPath(); c.roundRect(x,760,280,420,30); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-10,1120,300,110,26); c.fill(); c.stroke(); } }
  /* une carte de mains, (x, y) = son centre ; mains = [n] ou [5, 1] */
  const CC={orange:['#ffe8cc','#e8590c'],violet:['#f3d9fa','#862e9c'],vert:['#d3f9d8','#2b8a3e']};
  /* relecture 4 : cartes plus hautes et moins larges (plus collées aux bords) ; la violette empile la main et le doigt, en grand */
  function carte(c,x,y,coul,mains,{lueur=0,L=()=>0}={}){ const [cl,cf]=CC[coul], w=310, h=600; if(lueur>0) haloMS(c,cc=>cc.roundRect(x-w/2,y-h/2,w,h,30),lueur);
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=9; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,30); c.fill(); c.stroke(); c.restore();
    if(mains.length===1) mainDoigtsMA(c,x,y+108,1.75,mains[0],cf,{droite:false,lueur:L(0)});
    else { mainDoigtsMA(c,x-22,y-72,1.4,mains[0],cf,{droite:false,lueur:L(0)}); mainMS(c,x+26,y+243,1.4,mains[1],cf,{lueur:L(1),index:true}); } }

  const QX=[185,540,895], QY=752;

  function dessiner(T){ K.debut();
    if(T>=jeu){ fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,1920); fond.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) fond.fillRect(x,0,52,1920);
      const n=T<tCinqJ-.2?3:T<tSixJ-.2?5:6, v=entreE(T,tTrois-.5,tTrois), l=lueurMA(T,tTrois-.1,tTrois+.9)+lueurMA(T,tCinqJ-.1,tCinqJ+.9)+luMS(T,tSixJ-.1,tBye);
      if(v>0){ fond.save(); fond.globalAlpha=v; mainDoigtsMA(fond,n>5?380:540,960,2.7,Math.min(5,n),'#f783ac',{droite:false,lueur:l}); if(n>5) mainMS(fond,760,960,2.7,1,'#f783ac',{lueur:l,index:true}); fond.restore(); }
      K.nuit(T); return; }
    fenetre(fond,T); sieges(fond);
    if(T>=q){ const R=T>=r;
      [['orange',[5]],['violet',[5,1]],['vert',[4]]].forEach(([co,mains],i)=>{ let lu=0, L=()=>0;
        if(!R&&T>=tMains-.3) lu=luMS(T,tMains-.3+i*.3,tMains+.6+i*.3)*.5;
        if(R&&i===1){ lu=luMS(T,tViolette-.3); L=k=>Math.max(k===0?luMS(T,tMainR-.25):luMS(T,tDoigtR-.25),luMS(T,tSixR-.2,tSixR+1)*.6); }
        carte(fond,QX[i],QY,co,mains,{lueur:lu,L}); });
      K.nuit(T); return; }
    /* Ti Margo montre cinq : une grande main sur un panneau blanc, devant la fenêtre */
    const v=entreE(T,tCinq0-.6,tCinq0-.1); if(v>0){ fond.save(); fond.globalAlpha=v; carteMS(fond,540,500,520,520); mainDoigtsMA(fond,540,700,2.3,5,'#69db7c',{droite:false,lueur:luMS(T,tMain0-.3)}); fond.restore(); }
    if(T<tTrain) ceintureMS(fond,540,870,.9);   /* relecture 4 : sur la paroi libre entre les sièges (elle était cachée derrière Ti Margo) */
    K.nuit(T); }

  miniMSv(r+9,'<span style="color:#862e9c">Six</span> : une main<br>et un doigt !',{y:216,fs:76,x:90,w:900});
  const f=K.film({ titre:'Le jeu des doigts', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tJeu0-.3?g.ouvre():(T<tCinq0-.3?g.fier():g.montre());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tViolette-.2?g.ouvre():(T<tBravo-.2?g.montre():g.fier());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
