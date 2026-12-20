/* MOYENNE SECTION 14 « Le grand toboggan » (ms_comptine_apres), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §5.
   La comptine continue après six, jusqu'à douze : Ti Margo monte l'échelle de douze barreaux, chaque barreau s'allume quand son nombre
   est dit, puis il glisse. Question : il remonte jusqu'au huitième, le neuvième clignote ; réponse DITE tout haut (« neuf »), pas de choix.
   Ti Margo est plus petit (taille 0,5) pour tenir sur l'échelle jusqu'en haut ; au jeu, il reprend sa taille. */
FILMS['comptine-apres']=function(){
  const SOLP=940, LX=830, R0=900, DR=45.5, PLAT=[985,372], FIN_T=[1770,SOLP];
  const yB=k=>R0-(k-1)*DR;
  const K=kitMS({'00-accroche':12.315,'01-six':11.528,'02-douze':17.016,'03-question':20.523,'03b-reponse':17.312,'04-jeu':13.143},
    {parc:decorParc,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,six,douze]=K.t;
  const NB=['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze'];
  const m0=K.m('00-accroche'), tParc=m0('parc'), tTob=m0('toboggan'), tEchelle=m0('echelle'), tHaute=m0('haute'), tMonte=m0('monte'), tBarreaux=m0('barreaux');
  const m1=K.m('01-six'), t1=NB.slice(0,6).map(n=>m1(n)), tConnais=m1('connais');
  const m2=K.m('02-douze'), tApres2=m2('apres'), t2=NB.slice(6).map(n=>m2(n,1)), tHaut2=m2('haut'), tYoupi2=m2('youpi');
  const mq=K.m('03-question'), tRemonte=mq('remonte'), tq=NB.slice(0,8).map(n=>mq(n)), tApresQ=mq('apres'), tDisle=mq('disle');
  const mr=K.m('03b-reponse'), tr7=mr('sept'), tr8=mr('huit',1), tNeuf=mr('neuf',1), tNeuf2=mr('neuf',2), tr=[mr('dix'),mr('onze'),mr('douze')], tYoupiR=mr('youpi');
  const mj=K.m('04-jeu'), tEsc=mj('escalier'), tMarches=mj('marches'), tDouzeJ=mj('douze'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function ciel(c){ const g=c.createLinearGradient(0,0,0,SOLP); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,SOLP); nuageMS(c,330,140,.7); nuageMS(c,1550,110,.6); }
  function decorParc(c){ ciel(c); c.fillStyle='#8ce99a'; c.fillRect(0,SOLP-40,1920,1080); c.fillStyle='#69db7c'; c.fillRect(0,SOLP-40,1920,16);
    for(const x of [180,1880]){ c.fillStyle='#8a5a2b'; c.fillRect(x-16,560,32,340); c.fillStyle='#51cf66'; c.beginPath(); c.arc(x,500,120,0,7); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.arc(x-50,540,70,0,7); c.fill(); }
    /* le toboggan : la plate-forme et ses poteaux, puis la glissière */
    c.save(); c.lineJoin='round'; c.lineCap='round'; c.fillStyle='#868e96'; for(const x of [1050]) c.fillRect(x-10,392,20,SOLP-392);
    c.fillStyle='#fab005'; c.strokeStyle='#a06a00'; c.lineWidth=6; c.beginPath(); c.roundRect(690,372,380,24,6); c.fill(); c.stroke();
    c.strokeStyle='#e8590c'; c.lineWidth=8; c.beginPath(); c.moveTo(960,372); c.lineTo(960,300); c.lineTo(1060,300); c.lineTo(1060,372); c.stroke();
    c.strokeStyle='#c92a2a'; c.lineWidth=34; c.beginPath(); c.moveTo(1060,388); c.quadraticCurveTo(1380,420,1600,800); c.quadraticCurveTo(1680,930,1840,934); c.stroke();
    c.strokeStyle='#ff6b6b'; c.lineWidth=18; c.beginPath(); c.moveTo(1060,380); c.quadraticCurveTo(1380,412,1600,792); c.quadraticCurveTo(1680,922,1840,926); c.stroke();
    c.fillStyle='#868e96'; c.fillRect(1500,640,18,SOLP-640); c.restore(); }
  function decorMaison(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,SOLP); c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,SOLP); plancherMS(c,SOLP-20); }
  /* l'échelle : deux montants, douze barreaux ; lum(k) = la lumière du barreau k (1 → 12) */
  function echelle(c,lum){ c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; for(const x of [LX-110,LX+90]){ c.beginPath(); c.roundRect(x,yB(12)-40,20,SOLP-yB(12)+40,8); c.fill(); c.stroke(); }
    for(let k=1;k<=12;k++){ const y=yB(k), l=lum(k), f=cc=>cc.roundRect(LX-100,y-8,200,16,8); if(l>.6) haloMS(c,f,(l-.45)/.55,{ep:14});
      c.fillStyle=l>=.4?'#ffe066':'#e8590c'; c.strokeStyle=l>=.4?'#b08000':'#a33a06'; c.lineWidth=4; c.beginPath(); f(c); c.fill(); c.stroke(); } c.restore(); }
  /* un escalier de maison, douze marches (le jeu) */
  function escalier(c,z,lum){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); for(let k=0;k<12;k++){ const x=660+k*95, y=SOLP-20-(k+1)*50;
      const l=lum(k); if(l>0) lueurMS(c,x+48,y+20,80,50,l); c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=5; c.beginPath(); c.rect(x,y,1800-x>0?95:0,SOLP-20-y); c.fill(); c.stroke(); c.fillStyle='#e9c07a'; c.fillRect(x,y,95,12); }
    c.restore(); }

  /* où sont les pieds de Ti Margo : 0 = au sol devant l'échelle, 1 → 12 = un barreau, 13 = la plate-forme, 14 = au bas de la glissière */
  const lieu=k=>k===0?[LX,SOLP]:(k<=12?[LX,yB(k)]:(k===13?PLAT:FIN_T));
  const ev=[...t1.map((t,i)=>[t,i+1]),...t2.map((t,i)=>[t,i+7]),[tHaut2,13],[tYoupi2+1,14],
    [q,0],...tq.map((t,i)=>[t,i+1]),[tNeuf,9],...tr.map((t,i)=>[t,i+10]),[tYoupiR-.3,13],[tYoupiR+1.1,14]];
  function glisse(u){ /* la glissière : de la plate-forme au sol */ const P=[[1060,372],[1380,404],[1600,784]], Q=[[1600,784],[1680,914],[1770,918]];
    const b=(A,v)=>[(1-v)**2*A[0][0]+2*v*(1-v)*A[1][0]+v*v*A[2][0],(1-v)**2*A[0][1]+2*v*(1-v)*A[1][1]+v*v*A[2][1]]; return u<.6?b(P,u/.6):b(Q,(u-.6)/.4); }
  function pieds(T){ let p=lieu(0), from=0;
    for(const [t,k] of ev){ if(k===0){ if(T>=t){ p=lieu(0); from=0; } continue; }
      const d=k===14?1.3:.4; if(T<t-d-.05) break; const u=douxE(entreE(T,t-d-.05,t-.05));
      if(k===14){ const g=glisse(u); p=[g[0],g[1]+8]; }
      else { const a=lieu(from), b=lieu(k); p=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]; }
      if(u>=1) from=k; }
    return p; }

  function dessiner(T){
    if(T>=j){ K.debut('maison'); escalier(fond,entreE(T,tEsc-.5,tEsc+.2),k=>T<tMarches?0:lueurMA(T,tMarches+k*.13,tDouzeJ+1)*.8); K.nuit(T); return; }
    K.debut('parc');
    let lum=()=>0;
    if(T<six) lum=k=>luMS(T,tBarreaux-.3+k*.06,tBarreaux+.9+k*.06)*.6;
    else if(T<douze) lum=k=>k<=6&&T>=t1[k-1]-.1?Math.max(.45,lueurMA(T,t1[k-1]-.1,t1[k-1]+.8)):0;
    else if(T<q) lum=k=>k<=6?.45:(T>=t2[k-7]-.1?Math.max(.45,lueurMA(T,t2[k-7]-.1,t2[k-7]+.8)):0);
    else if(T<r) lum=k=>k<=8?(T>=tq[k-1]-.1?Math.max(.45,lueurMA(T,tq[k-1]-.1,tq[k-1]+.8)):0):(k===9&&T>=tApresQ-.3?.35+.3*Math.sin((T-tApresQ)*4):0);
    else lum=k=>k<=6?.45:(k===7?Math.max(.45,lueurMA(T,tr7-.1,tr7+.8)):(k===8?Math.max(.45,lueurMA(T,tr8-.1,tr8+.8)):(k===9?(T>=tNeuf-.1?Math.max(.6,luMS(T,tNeuf-.1,tNeuf2+1.2)):.3+.3*Math.sin(T*4)):(T>=tr[k-10]-.1?Math.max(.45,lueurMA(T,tr[k-10]-.1,tr[k-10]+.8)):0))));
    echelle(fond,lum);
    if(T<acc+4) ceintureMS(fond,1500,1010,.7);
    K.nuit(T); }

  miniMS(r-2,'Un, deux… huit. <span style="color:#e8590c">Et après ?</span>',{x:40,w:1840,y:14,fs:72,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); dessiner(T);
      if(T>=j){ scene.taille=1; scene.x=X_MS(285); scene.y=0; scene.ry=.2; T<tBye-.2?g.ouvre():g.salut(T-tBye+.2,3.6); return; }
      const [px,py]=pieds(T); scene.taille=.5; scene.x=X_MS(px); scene.y=(SOLP-py)/PPU_MS; scene.ry=.25;
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<six) T<tEchelle-.2?g.ouvre():g.montre();
      else if(T<douze) T<tConnais-.3?g.ouvre():g.fier();
      else if(T<q) T<tYoupi2-.3?g.ouvre():g.fier();
      else if(T<r) T<tApresQ-.3?g.ouvre():g.ecoute();
      else T<tNeuf-.2?g.ouvre():(T<tYoupiR-.5?g.fier():g.fier());
      if(window.MINI) g.ecoute(); } });
  f.question.rebours=12; return f;
};
