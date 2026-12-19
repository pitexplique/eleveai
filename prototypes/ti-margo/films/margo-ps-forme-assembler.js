/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 18 : « Les gros blocs » (micro ps_forme_assembler), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§17). Je regarde le modèle, et je pose mes blocs pareil.
   La salle de gym des petits ; au mur, l'image modèle. Question : quel tapis est comme le modèle (une tour : bloc, bloc, toit pointu) ?
   → le tapis ROUGE, à droite ; sur le bleu, une boule en haut. 12 s de silence.
   ============================================================ */
FILMS['forme-assembler']=function(outils){
  const DUR={'00-accroche':15.175,'01-question':12.81,'01b-reponse':13.556,'02-jeu':12.927};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tModele0=m0('modele'), tB1=m0('bloc'), tB2=m0('bloc',2), tLong=m0('long'), tDessus=m0('dessus'), tPont=m0('pont'), tModele2=m0('modele',2);
  const mq=m('01-question'), tTour=mq('tour'), tTapisQ=mq('tapis'), tBleuQ=mq('bleu'), tRougeQ=mq('rouge');
  const mr=m('01b-reponse'), tRougeR=mr('rouge'), tRB1=mr('bloc'), tRB2=mr('bloc',2), tToit=mr('toit'), tComme=mr('comme'), tBleuR=mr('bleu'), tBoule=mr('boule');
  const mj=m('02-jeu'), tTourJ=mj('tour'), tMeme=mj('meme'), tBye=mj('bientot');

  function decor(c){ /* le mur de la salle de gym : bandes de couleur */
    c.fillStyle='#fff9db'; c.fillRect(0,0,1080,1010);
    c.fillStyle='#ffd8a8'; c.fillRect(0,860,1080,150); c.fillStyle='#ffc078'; c.fillRect(0,850,1080,14);
    /* des espaliers en bois sur les côtés */
    c.strokeStyle='#c98a4b'; c.lineWidth=12; for(const x of [30,1050]){ c.beginPath(); c.moveTo(x,240); c.lineTo(x,1000); c.stroke(); }
    /* le grand tapis du sol */
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#4dabf7'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.strokeStyle='rgba(24,100,171,.3)'; c.lineWidth=5; for(let y=1180;y<1920;y+=170){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.fillStyle='#1c7ed6'; c.fillRect(0,1002,1080,12); }

  /* LES BLOCS DE MOUSSE, vus de face */
  const C_BLEU=['#4dabf7','#1864ab'], C_JAUNE=['#ffd43b','#e67700'], C_VERT=['#69db7c','#2b8a3e'], C_ROSE=['#f783ac','#c2255c'], C_ORANGE=['#ffa94d','#d9480f'];
  const blocT=(x,y,w,h)=>c=>c.roundRect(x-w/2,y-h/2,w,h,Math.min(w,h)*.14);
  const toitT=(x,yb,w,h)=>c=>{ c.moveTo(x-w/2,yb); c.lineTo(x+w/2,yb); c.lineTo(x,yb-h); c.closePath(); };
  const bouleT=(x,y,R)=>c=>c.arc(x,y,R,0,7);
  function bloc(c,tr,co,{l=0,pale=false,ep=7}={}){ if(l>0) haloPS(c,cc=>tr(cc),l*.95,{pale,ep:36}); c.save(); c.lineJoin='round'; c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=ep; c.beginPath(); tr(c); c.fill(); c.stroke();
    c.clip(); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); tr(c); c.translate(0,0); c.fill(); c.restore(); }
  /* l'image modèle accrochée au mur */
  function cadre(c,[x0,y0,x1,y1],l=0){ if(l>0) haloPS(c,cc=>cc.roundRect(x0-10,y0-10,x1-x0+20,y1-y0+20,24),l*.9,{ep:30});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,18); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc((x0+x1)/2,y0+4,12,0,7); c.fill(); }
  /* un tapis de couleur au sol (vu de face, une bande épaisse) */
  function tapis(c,x,w,co,l=0,pale=false){ if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2-6,948,w+12,60,20),l*.9,{pale,ep:28}); ombrePS(c,x,1000,w*.55,16,.3);
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,955,w,46,16); c.fill(); c.stroke(); }

  /* l'accroche : le pont (deux blocs, le long bloc dessus) */
  const PB1=[330,870], PB2=[750,870], PL=[540,725], SB=170, LW=640, LH=120;
  const PONT_M=[290,400,790,600];
  /* la question : le modèle tour, deux tapis */
  const TM=[390,230,690,560], XB=250, XR=830, SQ=140;
  const tour=(c,x,yb,k,haut,{l1=0,l2=0,l3=0,pale=0}={})=>{ const s=SQ*k;
    bloc(c,blocT(x,yb-s/2,s,s),C_JAUNE,{l:l1}); bloc(c,blocT(x,yb-1.5*s,s,s),C_VERT,{l:l2});
    if(haut==='toit') bloc(c,toitT(x,yb-2*s,s*1.25,s*.95),C_ROSE,{l:l3}); else bloc(c,bouleT(x,yb-2*s-s*.48,s*.48),C_ORANGE,{l:pale,pale:true}); };

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z1=entreE(T,tTourJ-.7,tTourJ), z2=entreE(T,tMeme-.7,tMeme), l=luPS(T,tMeme+.1);
      for(const [x,z] of [[300,z1],[780,z2]]){ fond.save(); fond.globalAlpha=z; lueurPS(fond,x,790,230,260,l); ombrePS(fond,x,1000,200,16,.3);
        for(const [y,co] of [[930,C_BLEU],[820,C_JAUNE],[710,C_ROSE]]){ bloc(fond,blocT(x,y,330,104),co); fond.fillStyle=co[1]; fond.beginPath(); fond.arc(x,y,9,0,7); fond.fill(); } fond.restore(); } }
    else if(T>=q){ const enR=T>=r;
      const l1=enR?luPS(T,tRB1-.2,tBleuR-.6):0, l2=enR?luPS(T,tRB2-.2,tBleuR-.6):0, l3=enR?luPS(T,tToit-.2,tBleuR-.6):0, lT=enR?luPS(T,tComme-.2,tBleuR-.6):0, lB=enR?luPS(T,tBoule-.3):0;
      cadre(fond,TM,Math.max(luPS(T,tTour-.3,tTapisQ),lT)); tour(fond,540,535,.62,'toit',{l1,l2,l3});
      tapis(fond,XB,380,C_BLEU,enR?luPS(T,tBleuR-.2):0,true); tapis(fond,XR,380,['#ff8787','#c92a2a'],enR?luPS(T,tRougeR-.2,tRB1-.3):0);
      tour(fond,XB,955,1.2,'boule',{pale:lB}); tour(fond,XR,955,1.2,'toit',{l1:Math.max(l1,lT),l2:Math.max(l2,lT),l3:Math.max(l3,lT)}); }
    else { const lM=Math.max(luPS(T,tModele0-.3,tB1-.6),luPS(T,tModele2-.3));
      cadre(fond,PONT_M,lM);
      /* le pont du modèle, en petit */
      const k=.44, mx=540, my=578; bloc(fond,blocT(mx-210*k,my-SB*k/2,SB*k,SB*k),C_BLEU,{ep:5}); bloc(fond,blocT(mx+210*k,my-SB*k/2,SB*k,SB*k),C_BLEU,{ep:5});
      bloc(fond,blocT(mx,my-SB*k-LH*k/2,LW*k,LH*k),C_JAUNE,{ep:5});
      tapis(fond,540,820,['#ff8787','#c92a2a']);
      const y1=870-(1-douxE(entreE(T,tB1-.8,tB1)))*500, y2=870-(1-douxE(entreE(T,tB2-.8,tB2)))*500, yL=725-(1-douxE(entreE(T,tLong-.6,tDessus)))*500;
      const lP=luPS(T,tPont-.2), z1=entreE(T,tB1-.8,tB1-.5), z2=entreE(T,tB2-.8,tB2-.5), zL=entreE(T,tLong-.6,tLong-.3);
      fond.save(); fond.globalAlpha=z1; bloc(fond,blocT(PB1[0],y1,SB,SB),C_BLEU,{l:Math.max(lP,luPS(T,tB1,tB1+1))}); fond.restore();
      fond.save(); fond.globalAlpha=z2; bloc(fond,blocT(PB2[0],y2,SB,SB),C_BLEU,{l:Math.max(lP,luPS(T,tB2,tB2+1))}); fond.restore();
      fond.save(); fond.globalAlpha=zL; bloc(fond,blocT(PL[0],yL,LW,LH),C_JAUNE,{l:Math.max(lP,luPS(T,tDessus-.2,tDessus+1))}); fond.restore();
      if(T<acc+3.5) ceinturePS(fond,540,700,.8); }
    K.nuit(T); }

  miniPSv(tPont+.6,'Un pont,<br>comme le <span style="color:#d9480f">modèle</span> !',{y:214,fs:58,x:140,w:800});
  const f=K.film({ titre:'Les gros blocs', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) [tB1,tB2,tDessus].some(t=>T>=t-.9&&T<t+.2)?g.donne():(T>=tPont-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?(T<tRougeQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tComme-.3&&T<tBleuR-.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
