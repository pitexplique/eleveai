/* MOYENNE SECTION, SHORT 11 « Les fraises du goûter » (ms_comparer_plus_moins), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §1.
   Je le vois sans compter : bol rouge (6 fraises) = plus, bol jaune (2) = moins.
   Question : bols vert (2) à gauche, rose (3) au milieu, BLEU (6) à droite → le bleu. 12 s de silence. */
FILMS['plus-moins']=function(outils){
  const TABLE=900, BOL={rouge:['#ff8787','#c92a2a'],jaune:['#ffe066','#b08000'],vert:['#8ce99a','#2b8a3e'],rose:['#fcc2d7','#c2255c'],bleu:['#74c0fc','#1864ab']};
  const DUR={'00-accroche':14.094,'01-question':11.481,'01b-reponse':9.357,'02-jeu':15.128};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFraises=m0('fraises',1), tRouge=m0('rouge'), tPlus=m0('plus'), tJaune=m0('jaune'), tMoins=m0('moins'), tSans=m0('sans');
  const mq=m('01-question'), tBols=mq('bols'), tPlusQ=mq('plus'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tBleu=mr('bleu'), tRempli=mr('rempli'), tPlusR=mr('plus');
  const mj=m('02-jeu'), tBeau=mj('beaucoup',1), tPas=mj('pas'), tPlusJ=mj('plus'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,720);
    nuageMS(c,800,300,.7); c.fillStyle='#69db7c'; for(let x=-40;x<1120;x+=110){ c.beginPath(); c.arc(x,700,90,Math.PI,0); c.fill(); } c.fillStyle='#51cf66'; c.fillRect(0,700,1080,80);
    g=c.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#40c057'); c.fillStyle=g; c.fillRect(0,760,1080,1160);
    /* la table de jardin */
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(10,TABLE,1060,40,10); c.fill(); c.stroke();
    for(const x of [60,990]){ c.beginPath(); c.roundRect(x,TABLE+38,34,300,8); c.fill(); c.stroke(); } }

  /* un grand bol posé sur la table : (x) = son milieu, w = sa largeur ; n fraises en tas (rangées 3, 2, 1) ; L(k) = la lumière de la fraise k */
  const TAS={2:[[-.29,0],[.29,0]],3:[[-.29,0],[.29,0],[0,-1]],6:[[-.58,0],[0,0],[.58,0],[-.29,-1],[.29,-1],[0,-2]]};
  function bol(c,x,w,coul,n,{lueur=0,pale=0,L=()=>0,cuilleres=0,rf=.105}={}){ const [cl,cf]=BOL[coul], h=w*.42, yr=TABLE-h, rx=w/2, ry=w*.11, r=w*rf;
    const chemin=cc=>{ cc.moveTo(x-rx,yr); cc.bezierCurveTo(x-rx,yr+h*1.05,x+rx,yr+h*1.05,x+rx,yr); cc.ellipse(x,yr,rx,ry,0,0,Math.PI,true); };
    haloMS(c,cc=>{ cc.moveTo(x-rx-4,yr-r*5.6); cc.lineTo(x+rx+4,yr-r*5.6); cc.lineTo(x+rx+4,TABLE); cc.lineTo(x-rx-4,TABLE); cc.closePath(); },lueur,{ep:20}); haloMS(c,chemin,pale,{pale:true});
    ombreMS(c,x,TABLE+4,rx*.9,14);
    c.save(); c.fillStyle=cf; c.globalAlpha=.55; c.beginPath(); c.ellipse(x,yr,rx-8,ry-4,0,0,7); c.fill(); c.restore();
    for(let k=0;k<cuilleres;k++){ const a=(k-(cuilleres-1)/2)*.22; c.save(); c.translate(x+(k-(cuilleres-1)/2)*w*.1,yr+10); c.rotate(a); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-7,-150,14,150,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-170,22,32,0,0,7); c.fill(); c.stroke(); c.restore(); }
    (TAS[n]||[]).forEach(([dx,ry2],k)=>fraiseCraie(c,x+dx*w*.62,yr-r*.4+ry2*r*1.75,r,1,L(k)));
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.moveTo(x-rx,yr); c.bezierCurveTo(x-rx,yr+h*1.05,x+rx,yr+h*1.05,x+rx,yr); c.ellipse(x,yr,rx,ry,0,0,Math.PI,false); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=8; c.beginPath(); c.moveTo(x-rx*.7,yr+h*.35); c.quadraticCurveTo(x-rx*.55,yr+h*.65,x-rx*.25,yr+h*.75); c.stroke(); c.restore(); }

  const QX=[170,540,910],   /* relecture 4 : bols de 280 px, à 30 px des bords, fraises plus grosses */
         QB=[['vert',2],['rose',3],['bleu',6]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ bol(fond,300,360,'rouge',0,{cuilleres:entreE(T,tBeau-.3,tBeau+.9)>0?Math.min(6,1+Math.floor(entreE(T,tBeau-.3,tBeau+.9)*6)):0,lueur:luMS(T,tPlusJ-.3,tBye)});
      bol(fond,780,360,'jaune',0,{cuilleres:T>=tPas+.2?1:0}); K.nuit(T); return; }
    if(T<q){ const z=entreE(T,tFraises-.5,tFraises+.3); if(z<=0){ K.nuit(T); return; }
      fond.save(); fond.globalAlpha=z;
      bol(fond,275,440,'rouge',6,{lueur:Math.max(luMS(T,tRouge-.3,tJaune-.5)*.6,luMS(T,tPlus-.3,tJaune-.5)),L:()=>luMS(T,tPlus-.3,tJaune-.5)*.7});
      bol(fond,805,440,'jaune',2,{lueur:Math.max(luMS(T,tJaune-.3,tSans-.4)*.6,luMS(T,tMoins-.3,tSans-.4)),L:()=>luMS(T,tMoins-.3,tSans-.4)*.7});
      fond.restore(); if(T<tFraises+3) ceintureMS(fond,540,300,.7); K.nuit(T); return; }
    const R=T>=r;
    QB.forEach(([co,n],i)=>{ const bon=i===2; let lu=0, pa=0, L=()=>0;
      if(!R) pa=luMS(T,tBols-.3+i*.35,tBols+.7+i*.35)*.8+luMS(T,tPlusQ-.3)*.6;
      if(R&&bon){ lu=luMS(T,tBleu-.3); L=()=>luMS(T,tPlusR-.3)*.8; }
      bol(fond,QX[i],280,co,n,{lueur:lu,pale:pa,L,rf:.125}); });
    K.nuit(T); }

  miniMSv(q+3.4,'Où y en a-t-il<br>le <span style="color:#1c7ed6">plus</span> ?',{y:220,fs:82,x:90,w:900});
  const f=K.film({ titre:'Les fraises du goûter', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(T>=jeu?540:420,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tRouge-.3?g.ouvre():(T<tSans-.3?g.montre():g.fier());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tBleu-.2?g.ouvre():(T<tRempli+.6?g.montre():g.fier());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.montre(); } });
  f.question.rebours=12; return f;
};
