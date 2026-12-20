/* MOYENNE SECTION, SHORT 14 « La corde à sauter » (ms_comptine_apres), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §5.
   Deux copains (sans prénom) tournent la corde, Ti Margo saute ; un fanion de la guirlande s'allume à chaque saut, jusqu'à douze.
   Question : dix fanions, le onzième clignote, Ti Margo la main à l'oreille ; réponse DITE tout haut (« onze »), pas de choix. */
FILMS['comptine-apres']=function(outils){
  const SOL=1690, CPX=[115,965], MAINY=SOL-176, FX=k=>110+k*78, FY=k=>352+30*(1-((FX(k)-540)/470)**2);
  const DUR={'00-accroche':24.984,'01-question':21.203,'01b-reponse':12.104,'02-jeu':13.098};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const NB=['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze'];
  const m0=m('00-accroche'), tCorde=m0('corde'), s0=NB.map(n=>m0(n)), tOuf=m0('ouf');
  const mq=m('01-question'), tRec=mq('recommence'), sq=NB.slice(0,10).map(n=>mq(n)), tApres=mq('apres');
  const mr=m('01b-reponse'), tN9=mr('neuf'), tD10=mr('dix',1), tO11=mr('onze',1), tO11b=mr('onze',2), tD12=mr('douze');
  const mj=m('02-jeu'), tSaute=mj('saute'), tSauts=mj('sauts'), tDouzeJ=mj('douze'), tBye=mj('bientot');
  /* les sauts : la corde passe sous les pieds à chaque nombre */
  const sauts=[...s0,...sq,tO11,tD12], sautsJ=[0,1,2,3].map(k=>tSaute+.4+k*.75);

  function decor(c){ let g=c.createLinearGradient(0,0,0,1000); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,1000);
    nuageMS(c,820,180,.55); c.fillStyle='#ffe8cc'; c.strokeStyle='#a9744f'; c.lineWidth=7; c.beginPath(); c.rect(-10,640,1100,360); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-20,645); c.lineTo(540,560); c.lineTo(1100,645); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=5; for(let x=60;x<1000;x+=200){ c.beginPath(); c.roundRect(x,700,130,110,8); c.fill(); c.stroke(); }
    g=c.createLinearGradient(0,1000,0,1920); g.addColorStop(0,'#ced4da'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.fillRect(0,1000,1080,920);
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=8; c.beginPath(); c.ellipse(540,1720,460,90,0,0,7); c.stroke();
    /* le fil de la guirlande, entre deux poteaux */
    c.fillStyle='#868e96'; for(const x of [40,1040]) c.fillRect(x-9,330,18,330); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); for(let x=40;x<=1040;x+=20){ const y=342+30*(1-((x-540)/500)**2); x===40?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); }

  const COUL=[['#ff8787','#c92a2a'],['#ffd43b','#b08000'],['#74c0fc','#1864ab'],['#8ce99a','#2b8a3e'],['#e599f7','#862e9c'],['#ffa94d','#d9480f']];
  function fanion(c,k,l){ const x=FX(k), y=FY(k), [cl,cf]=COUL[k%6]; if(l>0) lueurMS(c,x,y+40,70,80,l);
    c.save(); c.globalAlpha=l>0?1:.55; c.fillStyle=l>.6?'#fff9db':cl; c.strokeStyle=cf; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-28,y-4); c.lineTo(x+28,y-4); c.lineTo(x,y+90); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* un copain en jogging, debout : (x, y) = ses pieds (copié de la gym, paysage 13) */
  const JOG=[['#e03131','#862e9c'],['#1c7ed6','#0b4a8b']];
  function copain(c,x,y,k,s){ const [cl,cf]=JOG[k]; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5;
    for(const d of [-1,1]){ c.save(); c.translate(d*22,-150); c.fillStyle=cf; c.beginPath(); c.roundRect(-17,0,34,140,14); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-22+d*4,128,48,26,12); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle=cl; c.beginPath(); c.roundRect(-56,-292,112,160,[36,36,14,14]); c.fill(); c.stroke();
    const PEAU=['#8d5524','#f1c27d'][k], CHEV=['#212529','#7a4a2a'][k];
    for(const d of [-1,1]){ c.fillStyle=cl; c.beginPath(); c.roundRect(d*58-12,-284,24,130,12); c.fill(); c.stroke(); c.fillStyle=PEAU; c.beginPath(); c.arc(d*58,-146,15,0,7); c.fill(); c.stroke(); }
    c.fillStyle=PEAU; c.beginPath(); c.arc(0,-346,54,0,7); c.fill(); c.stroke(); c.fillStyle=CHEV;
    if(k){ for(const [a,b,rr] of [[-40,-380,26],[-12,-398,30],[22,-396,28],[44,-374,22]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); } } else { c.beginPath(); c.arc(0,-356,56,Math.PI*1.04,Math.PI*1.96); c.fill(); }
    c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*19,-344,6,0,7); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(0,-330,18,.25,Math.PI-.25); c.stroke(); c.restore(); }
  /* la phase de la corde : 0 = en bas (sous les pieds) à chaque saut ; immobile en dehors des séries */
  function phase(T,L){ if(!L.length||T<L[0]-.7||T>L[L.length-1]+.7) return null; for(let k=0;k<L.length;k++){ if(T<L[k]){ const a=k?L[k-1]:L[0]-.7; return 2*Math.PI*((T-a)/(L[k]-a)-1); } } return 2*Math.PI*(T-L[L.length-1])/.7; }
  function corde(cf,cd,ph){ const xa=CPX[0]+70, xb=CPX[1]-70, d=ph===null?196:350*Math.cos(ph)-164, devant=ph!==null&&Math.sin(ph)>0;
    const c=devant?cd:cf; c.save(); c.strokeStyle='#e64980'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(xa,MAINY); c.quadraticCurveTo(540,MAINY+2*d,xb,MAINY); c.stroke(); c.restore(); }
  const nAllumes=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){ K.debut();
    CPX.forEach((x,k)=>copain(fond,x,SOL,k,1.2));
    let L=[], n=0, lu=()=>0;
    if(T<q){ L=s0; n=nAllumes(T,s0); lu=k=>k<n?Math.max(.55,lueurMA(T,s0[k]-.1,s0[k]+.7),luMS(T,tOuf-.3,q-1)*.8):0; }
    else if(T<r){ L=sq; n=nAllumes(T,sq); lu=k=>k<n?Math.max(.55,lueurMA(T,sq[k]-.1,sq[k]+.7)):(k===10&&T>=tApres-.3?.3+.3*Math.sin((T-tApres)*4):0); }
    else if(T<jeu){ L=[tO11,tD12]; lu=k=>k<8?.55:(k===8?Math.max(.55,lueurMA(T,tN9-.1,tN9+.8)):(k===9?Math.max(.55,lueurMA(T,tD10-.1,tD10+.8)):(k===10?(T>=tO11-.1?Math.max(.7,luMS(T,tO11-.1,tO11b+1.2)):.3+.3*Math.sin(T*4)):(T>=tD12-.1?Math.max(.7,lueurMA(T,tD12-.1,tD12+1.2)):0)))); }
    else { L=sautsJ; lu=k=>luMS(T,tDouzeJ-.3+k*.05,tBye)*.6; }
    for(let k=0;k<12;k++) fanion(fond,k,lu(k));
    corde(fond,dev,phase(T,L));
    if(T<tCorde+1.5) ceintureMS(fond,540,240,.7);
    K.nuit(T); }
  function hauteur(T){ for(const t of [...sauts,...sautsJ]){ if(T>t-.32&&T<t+.32) return Math.sin(Math.PI*(T-t+.32)/.64)*.75; } return 0; }

  miniMSv(r-2,'Après dix ?<br><span style="color:#e8590c">Dis-le tout haut !</span>',{y:470,fs:80,x:90,w:900});
  const f=K.film({ titre:'La corde à sauter', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.8; scene.y=hauteur(T); dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tOuf-.2?g.ouvre():g.fier();
      else if(T<r) T<tApres-.3?g.ouvre():g.ecoute();
      else if(T<jeu) T<tO11b-.2?g.ouvre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.ecoute(); } });
  f.question.rebours=12; return f;
};
