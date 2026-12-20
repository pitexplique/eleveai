/* MOYENNE SECTION, SHORT 07 « Les carottes des lapins » (ms_quantite_donner), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §4.
   Je compte les lapins, je garde trois dans ma tête (la bulle aux trois doigts), je rapporte juste ce qu'il faut.
   Question au potager : paniers bleu (2) à gauche, JAUNE (3) au milieu, rouge (4) à droite → le jaune ; puis une carotte devant chaque lapin. 12 s de silence. */
FILMS['donner']=function(outils){
  const DUR={'00-accroche':17.239,'01-question':10.166,'01b-reponse':14.476,'02-jeu':14.925};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFaim=m0('faim'), dits=[m0('un',1),m0('deux'),m0('trois',1)], touche=dits.map((t,k)=>k?m0('encore',k):t-.35), tTrois=m0('trois',2), tGarde=m0('garde');
  const mq=m('01-question'), tPotager=mq('potager'), tPanier=mq('panier'), tMontre=mq('montre-le');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), unes=[mr('une',1),mr('une',2),mr('une',3)], tTroisC=mr('trois'), tPour=mr('une',4), tChaque=mr('chaque'), tMiam=mr('miam');
  const mj=m('02-jeu'), tDoudous=mj('doudous'), tLivre=mj('livre'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,620); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,660);
    nuageMS(c,820,260,.7); g=c.createLinearGradient(0,640,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#40c057'); c.fillStyle=g; c.fillRect(0,640,1080,1280);
    c.fillStyle='rgba(43,138,62,.35)'; for(let k=0;k<60;k++){ const x=(k*173)%1080, y=700+(k*277)%1200; c.beginPath(); c.moveTo(x,y); c.lineTo(x+8,y-26); c.lineTo(x+16,y); c.fill(); } }

  /* le clapier, au fond ; trois lapins assis devant */
  function clapier(c){ c.save(); c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(150,300,780,300,14); c.fill(); c.stroke();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(120,310); c.lineTo(540,220); c.lineTo(960,310); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f1f3f5'; c.fillRect(190,340,700,200); c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=3; for(let x=190;x<=890;x+=28){ c.beginPath(); c.moveTo(x,340); c.lineTo(x,540); c.stroke(); } for(let y=340;y<=540;y+=28){ c.beginPath(); c.moveTo(190,y); c.lineTo(890,y); c.stroke(); }
    c.fillStyle='#e9d18f'; c.fillRect(190,500,700,40); c.restore(); }
  const LX=[200,540,880], LY=860;
  function lapin(c,x,y,s,T,t0,l=0){ const b=T>=t0&&T<t0+1.4?1+.06*Math.sin((T-t0)*14):1; c.save(); c.translate(x,y); c.scale(1,b); doudouMA(c,0,0,s,'lapin',{lueur:l}); c.restore(); }
  /* une carotte debout : (x, y) = le haut de la carotte (là où sortent les fanes) */
  function carotte(c,x,y,s=1,a=0,l=0){ if(l>0) lueurMS(c,x,y+40*s,60*s,110*s,l); c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const r of [-.4,0,.4]){ c.save(); c.rotate(r); c.beginPath(); c.ellipse(0,-34,11,34,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=5; c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(0,-8,26,0); c.lineTo(4,150); c.quadraticCurveTo(0,156,-4,150); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(194,65,12,.6)'; c.lineWidth=4; for(const [yy,d] of [[40,-1],[80,1],[110,-1]]){ c.beginPath(); c.moveTo(d*12,yy); c.lineTo(d*2,yy+4); c.stroke(); } c.restore(); }
  const PAN={bleu:['#74c0fc','#1864ab'],jaune:['#ffd43b','#b08000'],rouge:['#ff8787','#c92a2a']};
  function panier(c,x,y,coul,n,{lueur=0,L=()=>0,partis=0}={}){ const [cl,cf]=PAN[coul], w=320, h=220; if(lueur>0) haloMS(c,cc=>{ cc.moveTo(x-w/2,y-h); cc.lineTo(x+w/2,y-h); cc.lineTo(x+w*.4,y); cc.lineTo(x-w*.4,y); cc.closePath(); },lueur);
    ombreMS(c,x,y+6,w*.55,16); for(let k=partis;k<n;k++){ const d=(k-(n-1)/2)*74; carotte(c,x+d,y-h-52,1.3,d*.002,L(k)); }
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,y-h); c.lineTo(x+w/2,y-h); c.lineTo(x+w*.4,y); c.lineTo(x-w*.4,y); c.closePath(); c.fill(); c.stroke();
    c.clip(); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=5; for(let yy=y-h+30;yy<y;yy+=32){ c.beginPath(); c.moveTo(x-w/2,yy); c.lineTo(x+w/2,yy); c.stroke(); } c.restore();
    c.save(); c.fillStyle=cf; c.beginPath(); c.roundRect(x-w/2-8,y-h-12,w+16,22,8); c.fill(); c.restore(); }
  /* la bulle « dans ma tête », à droite de Ti Margo, sous les lapins et les paniers (elle ne les touche pas) */
  function bulle(c,n,l=0,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); if(l>0) lueurMS(c,850,1080,200,160,l);
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; for(const [x,y,rr] of [[650,1230,14],[690,1198,22]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(860,1080,175,140,0,0,7); c.fill(); c.stroke(); if(n>0) mainDoigtsMA(c,866,1198,1.15,n,'#51cf66',{lueur:l*.6}); c.restore(); }

  const QX=[180,540,900], QY=900, QP=[['bleu',2],['jaune',3],['rouge',4]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* trois doudous assis ; un livre devant chacun */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,1920); fond.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) fond.fillRect(x,0,52,1920);
      { const g=fond.createLinearGradient(0,820,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); fond.fillStyle=g; fond.fillRect(0,820,1080,1100); }
      ['ours','elephant','chat'].forEach((ty,k)=>{ const z=entreE(T,tDoudous-.4+k*.2,tDoudous+k*.2); if(z<=0) return; fond.save(); fond.globalAlpha=z; doudouMA(fond,LX[k],780,1.65,ty); fond.restore();
        const u=entreE(T,tLivre+k*.45,tLivre+k*.45+.45); if(u>0){ fond.save(); fond.globalAlpha=u; livreMA(fond,LX[k],900-30*(1-u),1.3,['#e03131','#1c7ed6','#2f9e44'][k]); fond.restore(); } });
      K.nuit(T); return; }
    const R=T>=r, retour=R&&T>=tPour-.5;
    if(T<q||retour){ clapier(fond);
      LX.forEach((x,k)=>{ const l=!R?lueurMA(T,touche[k]-.1,touche[k]+.7)+luMS(T,tTrois-.3,tTrois+1.4)*.7:luMS(T,tMiam-.3,tMiam+1.5)*.6; lapin(fond,x,LY,1.75,T,R?tMiam:tFaim,l);
        if(retour){ const u=(T-tPour-.1-k*.5)/.6; if(u>0){ const [cx,cy]=volMA([540,1250],[x+150,LY-170],u,160); carotte(fond,cx,cy,1,0,lueurMA(T,tPour+.4+k*.5,tPour+.9+k*.5)); } } });
      if(!R){ const z=luMS(T,touche[0]-.6,touche[2]+.8,.25); if(z>0){ const k=Math.max(0,touche.filter(t=>T>=t-.3).length-1); mainMA(dev,LX[k]-20,LY-170,1,z); } }
      const n=T<q?dits.filter(t=>T>=t).length:3, zB=T<q?entreE(T,touche[0]-.5,touche[0]):1-entreE(T,tChaque+.4,tChaque+1);
      bulle(dev,n,T<q?luMS(T,tGarde-.3,tGarde+2):0,zB);
      if(T<tFaim) ceintureMS(fond,540,1180,.7);
      K.nuit(T); return; }
    /* le potager : des rangs de terre ; trois paniers de carottes */
    fond.fillStyle='#a9744f'; fond.fillRect(0,660,1080,140); fond.strokeStyle='rgba(60,35,15,.3)'; fond.lineWidth=8; for(const y of [690,740]){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); }
    fond.fillStyle='#51cf66'; for(let x=40;x<1080;x+=90){ fond.beginPath(); fond.ellipse(x-8,672,8,20,-.5,0,7); fond.ellipse(x+8,672,8,20,.5,0,7); fond.fill(); }
    QP.forEach(([co,n],i)=>{ const bon=i===1; let lu=0, L=()=>0; if(!R&&T>=tPanier-.3) lu=luMS(T,tPanier-.3+i*.3,tPanier+.6+i*.3)*.5;
      if(R&&bon){ lu=luMS(T,tJaune-.3); L=k=>Math.max(lueurMA(T,unes[k]-.1,unes[k]+.7),luMS(T,tTroisC-.3,tTroisC+1.6)*.8); }
      panier(fond,QX[i],QY,co,n,{lueur:lu,L}); });
    bulle(dev,3,0,1);
    K.nuit(T); }

  miniMSv(q+3.2,'Je garde <span style="color:#d9480f">trois</span><br>dans ma tête !',{y:220,fs:82,x:90,w:900});
  const f=K.film({ titre:'Les carottes des lapins', cuts:[q,tPour-.5,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(T>=jeu?540:400,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<touche[0]-.4?g.ouvre():(T<touche[2]+.8?g.montre():(T<tGarde-.2?g.ouvre():g.reflechit()));
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tJaune-.2?g.ouvre():(T<tPour-.5?g.montre():(T<tMiam-.2?g.donne():g.fier()));
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.reflechit(); } });
  f.question.rebours=12; return f;
};
