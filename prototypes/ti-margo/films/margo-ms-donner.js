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
    nuageMS(c,900,150,.5);   /* relecture 7 : au-dessus du clapier et du titre */ g=c.createLinearGradient(0,640,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#40c057'); c.fillStyle=g; c.fillRect(0,640,1080,1280);
    c.fillStyle='rgba(43,138,62,.35)'; for(let k=0;k<60;k++){ const x=(k*173)%1080, y=700+(k*277)%1200; c.beginPath(); c.moveTo(x,y); c.lineTo(x+8,y-26); c.lineTo(x+16,y); c.fill(); } }

  /* le clapier, au fond ; trois lapins assis devant */
  function clapier(c){ c.save(); c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(150,300,780,300,14); c.fill(); c.stroke();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(120,310); c.lineTo(540,220); c.lineTo(960,310); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f1f3f5'; c.fillRect(190,340,700,200); c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=3; for(let x=190;x<=890;x+=28){ c.beginPath(); c.moveTo(x,340); c.lineTo(x,540); c.stroke(); } for(let y=340;y<=540;y+=28){ c.beginPath(); c.moveTo(190,y); c.lineTo(890,y); c.stroke(); }
    c.fillStyle='#e9d18f'; c.fillRect(190,500,700,40); c.restore(); }
  /* relecture 7 : un halo LOCAL, qui ne déborde que de ~20 px (celui du cadre commun mordait sur les voisins) */
  function haloDon(c,chemin,l,{pale=false}={}){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l)*(pale?.85:1); c.shadowColor=pale?'#ffffff':'#ffc400'; c.shadowBlur=18; c.strokeStyle=pale?'#ffffff':'#ffd43b'; c.lineWidth=30; c.lineJoin='round'; c.beginPath(); chemin(c); c.stroke(); if(!pale) c.stroke(); c.restore(); }
  const LX=[200,540,880], LY=860;
  function lapin(c,x,y,s,T,t0,l=0){ const b=T>=t0&&T<t0+1.4?1+.06*Math.sin((T-t0)*14):1; c.save(); c.translate(x,y); c.scale(1,b); lueurMS(c,0,-168,155,186,l); doudouMA(c,0,0,s,'lapin'); c.restore(); }
  /* une carotte debout : (x, y) = le haut de la carotte (là où sortent les fanes) */
  function carotte(c,x,y,s=1,a=0,l=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const r of [-.4,0,.4]){ c.save(); c.rotate(r); c.beginPath(); c.ellipse(0,-34,11,34,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=5; c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(0,-8,26,0); c.lineTo(4,150); c.quadraticCurveTo(0,156,-4,150); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(194,65,12,.6)'; c.lineWidth=4; for(const [yy,d] of [[40,-1],[80,1],[110,-1]]){ c.beginPath(); c.moveTo(d*12,yy); c.lineTo(d*2,yy+4); c.stroke(); } c.restore(); }
  const PAN={bleu:['#74c0fc','#1864ab'],jaune:['#ffd43b','#b08000'],rouge:['#ff8787','#c92a2a']};
  function panier(c,x,y,coul,n,{lueur=0,L=()=>0,partis=0}={}){ const [cl,cf]=PAN[coul], w=280, h=220; if(lueur>0) haloDon(c,cc=>{ cc.moveTo(x-w/2,y-h); cc.lineTo(x+w/2,y-h); cc.lineTo(x+w*.4,y); cc.lineTo(x-w*.4,y); cc.closePath(); },lueur);
    ombreMS(c,x,y+6,w*.55,16); for(let k=partis;k<n;k++){ const d=(k-(n-1)/2)*72, l=L(k); lueurMS(c,x+d,y-h-52,46,80,l); carotte(c,x+d,y-h-48-10*l,1,0); }
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,y-h); c.lineTo(x+w/2,y-h); c.lineTo(x+w*.4,y); c.lineTo(x-w*.4,y); c.closePath(); c.fill(); c.stroke();
    c.clip(); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=5; for(let yy=y-h+30;yy<y;yy+=32){ c.beginPath(); c.moveTo(x-w/2,yy); c.lineTo(x+w/2,yy); c.stroke(); } c.restore();
    c.save(); c.fillStyle=cf; c.beginPath(); c.roundRect(x-w/2-8,y-h-12,w+16,22,8); c.fill(); c.restore(); }
  /* la bulle « dans ma tête », à droite de Ti Margo, sous les lapins et les paniers (elle ne les touche pas) */
  function bulle(c,n,l=0,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; for(const [x,y,rr] of [[650,1230,14],[690,1198,22]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(860,1080,175,140,0,0,7); c.fill(); c.stroke(); if(l>0){ c.save(); c.beginPath(); c.ellipse(860,1080,172,137,0,0,7); c.clip(); lueurMS(c,866,1080,135,130,l*.8); c.restore(); } if(n>0) mainDoigtsMA(c,866,1198,1.15,n,'#51cf66'); c.restore(); }

  const QX=[180,540,900], QY=900, QP=[['bleu',2],['jaune',3],['rouge',4]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* trois doudous assis ; un livre devant chacun */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,1920); fond.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) fond.fillRect(x,0,52,1920);
      /* relecture 7 : le sol commence derrière les doudous (ils sont posés dessus, avec une ombre) */
      { const g=fond.createLinearGradient(0,730,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); fond.fillStyle=g; fond.fillRect(0,730,1080,1190); fond.fillStyle='#fff'; fond.fillRect(0,708,1080,24); }
      /* relecture 4 : une étagère et ses trois livres dès le début du jeu (plus d'écran vide) ; chaque livre vole jusqu'à son doudou */
      const LC=['#e03131','#1c7ed6','#2f9e44'], EX=[400,540,680]; fond.save(); fond.fillStyle='#b5793f'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(300,398,480,22,6); fond.fill(); fond.stroke(); for(const bx of [345,735]){ fond.beginPath(); fond.moveTo(bx-14,420); fond.lineTo(bx+14,420); fond.lineTo(bx,452); fond.closePath(); fond.fill(); fond.stroke(); } fond.restore();
      ['ours','elephant','chat'].forEach((ty,k)=>{ const u=entreE(T,tLivre+k*.45,tLivre+k*.45+.95);
        if(u<=0) livreMA(fond,EX[k],322,1.05,LC[k]);
        const z=entreE(T,tDoudous-.4+k*.2,tDoudous+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; ombreMS(fond,LX[k],782,115,18,.34); doudouMA(fond,LX[k],780,1.4,ty); fond.restore(); }
        if(u>0){ /* relecture 7 : le livre rapetisse, passe ENTRE deux doudous (jamais devant un visage), puis se pose devant le sien */
          const gx=k?738:342, P=[[EX[k],322],[gx,480],[gx,800],[LX[k],955]], v=douxE(u)*3, i=Math.min(2,Math.floor(v)), w=v-i, s=v<1?1.05-.6*v:v<2?.45:.45+.85*(v-2);
          livreMA(fond,P[i][0]+(P[i+1][0]-P[i][0])*w,P[i][1]+(P[i+1][1]-P[i][1])*w,s,LC[k]); } });
      K.nuit(T); return; }
    const R=T>=r, retour=R&&T>=tPour-.5;
    if(T<q||retour){ clapier(fond);
      LX.forEach((x,k)=>{ const l=!R?lueurMA(T,touche[k]-.1,touche[k]+.7)+luMS(T,tTrois-.3,tTrois+1.4)*.7:luMS(T,tMiam-.3,tMiam+1.5)*.8; lapin(fond,x,LY,1.75,T,R?tMiam:tFaim,l);
        /* relecture 4 : la carotte se couche dans l'herbe, devant les pattes de son lapin (elle ne le touche plus) */
        if(retour){ const u=(T-tPour-.1-k*.5)/.6; if(u>0){ const [cx,cy]=volMA([650,1265],[x-46,LY+66],u,60); lueurMS(fond,x-2,LY+66,135,46,lueurMA(T,tPour+.7+k*.5,tPour+.95+k*.5,.25)); carotte(fond,cx,cy,1,-Math.PI/2*douxE(bornMA(u))); } } });
      if(!R){ const z=luMS(T,touche[0]-.6,touche[2]+.8,.25); if(z>0){ const k=Math.max(0,touche.filter(t=>T>=t-.3).length-1); mainMA(dev,LX[k]-20,LY-170,1,z); } }
      const n=T<q?dits.filter(t=>T>=t).length:3, zB=T<q?entreE(T,touche[0]-.5,touche[0]):1-entreE(T,tPour-.6,tPour-.1);
      bulle(dev,n,T<q?luMS(T,tGarde-.3,tGarde+2):0,zB);
      if(T<tFaim) ceintureMS(fond,860,1080,.7);   /* relecture 4 : à droite, loin de la tête de Ti Margo (la bulle n'est pas encore là) */
      K.nuit(T); return; }
    /* le potager (relecture 4 : un vrai potager, toute la terre en rangs de légumes, une barrière au fond) ; trois paniers de carottes */
    { const g=fond.createLinearGradient(0,640,0,1920); g.addColorStop(0,'#b07b52'); g.addColorStop(1,'#7a4f2e'); fond.fillStyle=g; fond.fillRect(0,640,1080,1280); }
    fond.fillStyle='#c08552'; fond.strokeStyle='#7c4f24'; fond.lineWidth=5; fond.fillRect(0,590,1080,14); fond.fillRect(0,622,1080,14); for(let x=24;x<1080;x+=96){ fond.beginPath(); fond.moveTo(x,650); fond.lineTo(x,572); fond.lineTo(x+16,560); fond.lineTo(x+32,572); fond.lineTo(x+32,650); fond.closePath(); fond.fill(); fond.stroke(); }
    fond.strokeStyle='rgba(60,35,15,.3)'; fond.lineWidth=10; for(const y of [700,1010,1290,1550,1800]){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); }
    fond.fillStyle='#51cf66'; fond.strokeStyle='#2b8a3e'; fond.lineWidth=3; for(const y of [1000,1280,1540,1790]) for(let x=50;x<1080;x+=100){ if((y===1000&&x>620)||(y===1280&&x===650)) continue;   /* derrière la bulle */ for(const a of [-.5,0,.5]){ fond.save(); fond.translate(x,y); fond.rotate(a); fond.beginPath(); fond.ellipse(0,-22,9,24,0,0,7); fond.fill(); fond.stroke(); fond.restore(); } }
    QP.forEach(([co,n],i)=>{ const bon=i===1; let lu=0, L=()=>0; if(!R&&T>=tPanier-.3) lu=luMS(T,tPanier-.3+i*.3,tPanier+.6+i*.3)*.5;
      if(R&&bon){ /* le panier s'allume, puis ses carottes une par une, puis tout le panier (jamais deux halos à la fois) */
        lu=Math.max(luMS(T,tJaune-.3,unes[0]-.65),luMS(T,tTroisC+.05)); L=k=>lueurMA(T,unes[k]-.05,Math.min(unes[k]+.7,(k<2?unes[k+1]:tTroisC)-.3),.2); }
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
