/* MOYENNE SECTION, SHORT 42 « Le caméléon » (ms_couleur_reconnaitre), 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §42.
   Un grand caméléon change de couleur au mot qui la dit : vert sur la feuille, rose sur la fleur, puis orange.
   Question : où se cacher ? Feuille verte à gauche, CITROUILLE ORANGE au milieu, fleur bleue à droite → la citrouille ; il s'y pose et, au « hop »,
   on ne voit plus que ses yeux qui clignent. 12 s de silence. Ti Margo seul. Fin « C'est fini. À bientôt ! ». */
FILMS['couleur-reconnaitre']=function(outils){
  const SOLH=1000;   /* le sol du jardin, derrière Ti Margo */
  const BR=[430,530], FEUILLE=[258,795], FLEUR=[850,1000], CIT=[540,1000], CH=[170,780], FB=[900,1000];
  const ETATS={neutre:['#c8a27a','#7a5634','#ead7bf'],vert:['#40c057','#1e6b30','#b2f2bb'],rose:['#f06595','#a61e4d','#ffd6e5'],orange:['#fd7e14','#a63c06','#ffd8a8']};
  const DUR={'00-accroche':12.495,'01-question':13.113,'01b-reponse':13.626,'02-fin':3.484};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tCam=m0('cameleon'), tFeuille=m0('feuille'), tVert=m0('vert'), tFleur=m0('fleur'), tRose=m0('rose');
  const mq=m('01-question'), tOrangeQ=mq('orange'), tCarotte=mq('carotte'), tCacher=mq('cacher'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tEst=mr('orange',1), tPose=mr('pose'), tCit=mr('citrouille'), tHop=mr('hop'), tPlus=mr('plus'), tCache=mr('cache');
  const tBye=m('02-fin')('bientot');

  /* ---------- le jardin : le ciel, une branche, le sable ---------- */
  function decor(c){ const g=c.createLinearGradient(0,0,0,SOLH); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,SOLH);
    nuageMS(c,150,290,.5); nuageMS(c,980,180,.4);
    const s=c.createLinearGradient(0,SOLH,0,1920); s.addColorStop(0,'#f3e0bf'); s.addColorStop(1,'#e2bf86'); c.fillStyle=s; c.fillRect(0,SOLH,1080,1920-SOLH);
    c.strokeStyle='rgba(150,110,60,.25)'; c.lineWidth=4; c.beginPath(); c.moveTo(0,SOLH); c.lineTo(1080,SOLH); c.stroke();
    c.fillStyle='rgba(160,120,70,.25)'; for(const [x,y,rr] of [[90,1300,16],[980,1250,12],[160,1560,20],[930,1600,18],[60,1780,14],[1010,1820,16]]){ c.beginPath(); c.ellipse(x,y,rr*1.4,rr,0,0,7); c.fill(); }
    /* la branche, qui sort du bord gauche */
    c.save(); c.lineCap='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=40; c.beginPath(); c.moveTo(-40,BR[1]+22); c.quadraticCurveTo(360,BR[1]+6,680,BR[1]+16); c.stroke();
    c.strokeStyle='#8d5a2b'; c.lineWidth=30; c.beginPath(); c.moveTo(-40,BR[1]+22); c.quadraticCurveTo(360,BR[1]+6,680,BR[1]+16); c.stroke();
    c.strokeStyle='rgba(60,35,15,.35)'; c.lineWidth=4; for(const x of [80,240,520,610]){ c.beginPath(); c.moveTo(x,BR[1]+14); c.lineTo(x+30,BR[1]+18); c.stroke(); } c.restore(); }

  /* ---------- les dessins ---------- */
  /* le caméléon, de profil (tête à droite) : (x, yBas) = les pattes ; ≈ 400 × 175 px à s = 1 ; [co, tr, cl] = sa couleur, son trait, ses taches ;
     alpha = son corps (0 : on ne le voit plus) ; les yeux restent toujours visibles ; deux = le second œil qui apparaît quand il se cache */
  function cameleon(c,x,yBas,s,[co,tr,cl],{alpha=1,cligne=0,regard=0,deux=0,l=0,coupe=null}={}){ if(l>0) lueurMS(c,x,yBas-85*s,240*s,150*s,l);
    c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(coupe!==null){ c.beginPath(); c.rect(-260,-320,coupe+260,420); c.clip(); }   /* la nouvelle couleur gagne de la queue vers la tête */
    if(alpha>0){ c.save(); c.globalAlpha*=alpha;
      /* la queue enroulée */
      const queue=()=>{ c.beginPath(); c.moveTo(-100,-82); c.bezierCurveTo(-170,-92,-218,-44,-190,-4); c.arc(-160,-4,30,Math.PI,Math.PI*2.55); };
      c.strokeStyle=tr; c.lineWidth=34; queue(); c.stroke(); c.strokeStyle=co; c.lineWidth=24; queue(); c.stroke();
      /* les pattes qui serrent */
      for(const px of [-62,-26,52,86]){ const patte=()=>{ c.beginPath(); c.moveTo(px,-50); c.lineTo(px+12,-18); c.lineTo(px+4,-2); }; c.strokeStyle=tr; c.lineWidth=22; patte(); c.stroke(); c.strokeStyle=co; c.lineWidth=14; patte(); c.stroke();
        c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=4; c.beginPath(); c.ellipse(px+6,-2,15,8,0,0,7); c.fill(); c.stroke(); }
      /* le corps, la crête, les taches */
      c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.ellipse(0,-84,122,60,0,0,7); c.fill(); c.stroke();
      c.fillStyle=co; for(let k=-90;k<=70;k+=20){ c.beginPath(); c.moveTo(k-9,-138+Math.abs(k)*.18); c.lineTo(k,-156+Math.abs(k)*.18); c.lineTo(k+9,-138+Math.abs(k)*.18); c.closePath(); c.fill(); c.stroke(); }
      c.fillStyle=co; c.beginPath(); c.ellipse(0,-84,116,54,0,0,7); c.fill();
      c.fillStyle=cl; for(const [a,b,rr] of [[-60,-96,13],[-22,-112,10],[18,-92,15],[56,-108,10],[-34,-66,9],[40,-62,11]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); }
      c.strokeStyle=cl; c.lineWidth=7; c.beginPath(); c.moveTo(-90,-52); c.quadraticCurveTo(0,-36,96,-56); c.stroke();
      /* la tête et le casque */
      c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.moveTo(92,-128); c.quadraticCurveTo(118,-176,150,-168); c.quadraticCurveTo(196,-136,212,-92); c.quadraticCurveTo(206,-58,176,-52); c.lineTo(104,-50); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.moveTo(206,-80); c.quadraticCurveTo(180,-70,150,-74); c.stroke();
      /* la tourelle de l'œil */
      c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); c.arc(150,-108,31,0,7); c.fill(); c.stroke();
      c.restore(); }
    /* les yeux : toujours là */
    const oeil=(ox,oy,rr,a)=>{ if(a<=0) return; c.save(); c.globalAlpha*=a; c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(ox,oy,rr,0,7); c.fill(); c.stroke();
      if(cligne<.5){ c.fillStyle='#212529'; c.beginPath(); c.arc(ox+regard*rr*.4,oy,rr*.52,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ox+regard*rr*.4+rr*.18,oy-rr*.2,rr*.16,0,7); c.fill(); }
      else { c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(ox,oy-rr*.2,rr*.8,.35,Math.PI-.35); c.stroke(); }
      c.restore(); };
    const g=1+.6*deux; oeil(152-38*g,-100,15*g,deux); oeil(152,-108,19*g,1);
    c.restore(); }
  /* une grande feuille sur sa tige : (x, y) = le milieu ; s = la taille */
  function feuille(c,x,y,s,l=0){ if(l>0) lueurMS(c,x,y,170*s,220*s,l); c.save(); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#1e6b30'; c.lineWidth=16; c.beginPath(); c.moveTo(x,y+150*s); c.lineTo(x,SOLH); c.stroke(); c.strokeStyle='#2f9e44'; c.lineWidth=9; c.beginPath(); c.moveTo(x,y+150*s); c.lineTo(x,SOLH); c.stroke();
    c.translate(x,y); c.rotate(-.12); c.scale(s,s); c.fillStyle='#40c057'; c.strokeStyle='#1e6b30'; c.lineWidth=6;
    c.beginPath(); c.moveTo(0,-170); c.bezierCurveTo(140,-90,125,110,0,170); c.bezierCurveTo(-125,110,-140,-90,0,-170); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-150); c.lineTo(0,165); c.stroke(); for(const v of [-80,-20,40,100]){ for(const d of [-1,1]){ c.beginPath(); c.moveTo(0,v); c.quadraticCurveTo(d*40,v-14,d*72,v-40); c.stroke(); } } c.restore(); }
  /* une grande fleur : (x, yBas) = le bas de la tige ; s = la taille (cœur de la fleur à « tige × s » du sol) */
  function fleur(c,x,yBas,s,coul,tige,l=0){ const [co,tr]={rose:['#f06595','#a61e4d'],bleu:['#339af0','#1864ab']}[coul], h=tige;
    c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; if(l>0) lueurMS(c,0,-h,190,190,l);
    c.strokeStyle='#1e6b30'; c.lineWidth=18; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke(); c.strokeStyle='#40c057'; c.lineWidth=11; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-h); c.stroke();
    c.fillStyle='#40c057'; c.strokeStyle='#1e6b30'; c.lineWidth=4; for(const [f,d] of [[.22,1],[.36,-1]]){ c.beginPath(); c.ellipse(d*34,-h*f,36,14,d*-.6,0,7); c.fill(); c.stroke(); }
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; for(let k=0;k<8;k++){ const b=k*Math.PI/4; c.beginPath(); c.arc(Math.cos(b)*64,-h+Math.sin(b)*64,50,0,7); c.fill(); c.stroke(); }
    c.fillStyle=co; c.beginPath(); c.arc(0,-h,70,0,7); c.fill();
    c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.arc(0,-h,40,0,7); c.fill(); c.stroke(); c.restore(); }
  /* la citrouille : (x, yBas) ; ≈ 340 × 260 px */
  function citrouille(c,x,yBas,l=0,s=1.15){ if(l>0) lueurMS(c,x,yBas-125*s,240*s,190*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
    c.strokeStyle='#5c7a1e'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(6,-236); c.quadraticCurveTo(40,-280,78,-262); c.stroke();
    c.fillStyle='#6b4423'; c.strokeStyle='#3d2614'; c.lineWidth=5; c.beginPath(); c.roundRect(-14,-280,28,52,8); c.fill(); c.stroke();
    for(const [dx,rx] of [[-108,66],[108,66],[-56,74],[56,74],[0,78]]){ c.fillStyle=dx===0?'#fd7e14':(Math.abs(dx)>80?'#e8590c':'#f76707'); c.strokeStyle='#a63c06'; c.lineWidth=6; c.beginPath(); c.ellipse(dx,-122,rx,122,0,0,7); c.fill(); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-30,-190,16,34,-.2,0,7); c.fill(); c.restore(); }
  /* la carotte (la couleur orange, dite dans la question) : (x, y) = le haut */
  function carotte(c,x,y,s){ c.save(); c.translate(x,y); c.rotate(.18); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#40c057'; c.strokeStyle='#1e6b30'; c.lineWidth=5; for(const [b,lg] of [[-.45,120],[0,145],[.45,118]]){ c.save(); c.rotate(b); c.beginPath(); c.ellipse(0,-lg/2,20,lg/2,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#fd7e14'; c.strokeStyle='#a63c06'; c.lineWidth=7; c.beginPath(); c.moveTo(-60,4); c.quadraticCurveTo(-58,-14,0,-14); c.quadraticCurveTo(58,-14,60,4); c.quadraticCurveTo(46,170,0,330); c.quadraticCurveTo(-46,170,-60,4); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c2410c'; c.lineWidth=5; for(const [yy,w,d] of [[60,26,-1],[120,22,1],[185,18,-1],[245,12,1]]){ c.beginPath(); c.moveTo(d*w*1.6,yy); c.lineTo(d*w*.4,yy+6); c.stroke(); } c.restore(); }

  /* ---------- où est le caméléon, de quelle couleur ---------- */
  const SUR_FEUILLE=[262,845,.7], SUR_FLEUR=[850,790,.9], SUR_BR=[...BR,1.05], SUR_CIT=[548,925,.72];
  function trajet(T){ const saut=(A,B,t0,t1,h)=>{ const u=entreE(T,t0,t1), [x,y]=volMA(A,B,u,h); return [x,y,A[2]+(B[2]-A[2])*douxE(u)]; };
    if(T<q){ if(T<tFleur-.3) return saut(SUR_BR,SUR_FEUILLE,tFeuille-.35,tFeuille+.5,130); return saut(SUR_FEUILLE,SUR_FLEUR,tFleur-.35,tFleur+.5,170); }
    if(T<r) return SUR_BR;
    return saut(SUR_BR,SUR_CIT,tPose-.2,tPose+.75,150); }
  /* [ancienne couleur, nouvelle, u] : la nouvelle couleur gagne le corps, de la queue à la tête (pas de mélange gris entre le vert et le rose) */
  function couleur(T){ const E=ETATS, v=(a,b,t)=>[a,b,douxE(entreE(T,t-.2,t+.35))];
    if(T<q) return T<tRose-.2?v(E.neutre,E.vert,tVert):v(E.vert,E.rose,tRose);
    return v(E.rose,E.orange,T<r?tOrangeQ:-1); }
  function cam(c,x,y,s,T,o){ const [A,B,u]=couleur(T); if(u<1) cameleon(c,x,y,s,A,o); if(u>0) cameleon(c,x,y,s,B,u<1?{...o,l:0,coupe:-230+460*u}:o); }

  function dessiner(T){ K.debut(); const R=T>=r;
    if(T<q){ /* l'accroche : la feuille à gauche, la fleur rose à droite */
      feuille(fond,...FEUILLE,1.25,luMS(T,tFeuille-.3,tFeuille+1.6)*.8);
      fleur(fond,...FLEUR,1.8,'rose',160,luMS(T,tFleur-.3,tFleur+1.6)*.8);
      const [x,y,s]=trajet(T); cam(fond,x,y,s,T,{l:Math.max(luMS(T,tCam-.3,tCam+1.3)*.8,luMS(T,tVert-.2,tVert+1)*.6,luMS(T,tRose-.2,tRose+1)*.6),regard:Math.sin(T*1.3)*.6});
      if(T<acc+3.2) ceintureMS(fond,820,270,.7);
      K.nuit(T); return; }
    /* la question et la réponse : trois cachettes, bien séparées */
    const ap=i=>douxE(entreE(T,tCacher-.3+i*.2,tCacher+.2+i*.2)), pa=R?(1-douxE(entreE(T,r,r+.5)))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    const lC=R?Math.max(luMS(T,tCit-.35)*(1-.4*douxE(entreE(T,tCache,tCache+.8))),0):0;
    const pose=(i,fn)=>{ const z=ap(i); if(z<=0) return; fond.save(); fond.globalAlpha=Math.min(1,z); const [ox,oy]=[CH,CIT,FB][i]; const k=.7+.3*z; fond.translate(ox,SOLH); fond.scale(k,k); fond.translate(-ox,-SOLH); fn(); fond.restore(); };
    pose(0,()=>feuille(fond,...CH,1.0,pa*.5));
    pose(1,()=>citrouille(fond,...CIT,Math.max(pa*.5,lC)));
    pose(2,()=>fleur(fond,...FB,1.3,'bleu',230,pa*.5));
    /* la carotte, juste le temps de dire « comme une carotte » */
    const zc=douxE(entreE(T,tCarotte-.35,tCarotte+.1))*(1-douxE(entreE(T,tCacher-.5,tCacher-.05)));
    if(zc>0){ fond.save(); fond.globalAlpha=zc; carotte(fond,860,330,.65); fond.restore(); }
    /* le caméléon : sur la branche, puis sur la citrouille ; au « hop », il prend la couleur de la citrouille et on ne voit plus que ses yeux */
    const [x,y,s]=trajet(T), h=R?entreE(T,tHop-.12,tHop+.38):0, saute=R?Math.sin(Math.PI*entreE(T,tHop-.25,tHop+.2))*34:0;
    const cl=T>=tPlus+.4&&((T-tPlus)%2.2)<.16||(T>=tCache-.05&&T<tCache+.13);
    cam(fond,x,y-saute,s,T,{alpha:1-douxE(h),deux:douxE(h),cligne:cl?1:0,regard:R&&T>tHop?Math.sin(T*1.6)*.7:Math.sin(T*1.3)*.6,
      l:R?luMS(T,tEst-.3,tPose-.1)*.8:0});
    K.nuit(T); }

  miniMSv(q+9.2,'Où va-t-il <span style="color:#7048e8">se cacher</span> ?',{y:215,fs:64,x:130,w:820});
  const f=K.film({ titre:'Le caméléon', cuts:[q],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tFeuille-.3?g.montre():(T<tRose+.4?g.regarde():g.fier());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<fin) T<tCit-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.reflechit(); } });
  f.question.rebours=12; return f;
};
