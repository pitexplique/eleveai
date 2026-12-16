/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 02 : « La compote de Papi » (micro ps_quantite_donner), 16/12/2026.
   Je donne deux, et je m'arrête. Un seul décor : la cuisine, la table au premier plan (toile de devant), Papi derrière.
   Question : quel bol pour deux poires ? → le bol BLEU, à GAUCHE (le rouge en a trois : « trop »).
   ============================================================ */
FILMS['donner']=function(outils){
  const DUR={'00-accroche':7.069,'01-donner':10.652,'02-question':9.358,'02b-reponse':12.533,'03-merci':5.124,'04-jeu':9.072};
  const K=kitPS(outils,DUR,{qc:'02-question',rc:'02b-reponse',decor}), {fond,dev,m}=K, [acc,don,q,r,mer,jeu]=K.t;
  const m0=m('00-accroche'), tPapi0=m0('Papi'), tDem=m0('demande'), tPom0=m0('pommes');
  const m1=m('01-donner'), tP1=m1('une'), tP2=m1('une',2), tPD=m1('deux'), tStop=m1('Stop'), tJuste=m1('juste');
  const mq=m('02-question'), tPapiQ=mq('Papi'), tQuel=mq('Quel');
  const mr=m('02b-reponse'), tBleu=mr('bol'), tE1=mr('Une'), tE2=mr('encore'), tED=mr('deux'), tRouge=mr('bol',2), tTrop=mr('trop');
  const mj=m('04-jeu'), tJ1=mj('deux'), tBye=mj('bientôt');
  const YT=800;  /* le bord arrière de la table */

  function decor(c){ c.fillStyle='#fdf0d5'; c.fillRect(0,0,1920,1080); c.fillStyle='#e8f3ee'; c.fillRect(0,430,1920,650);
    c.strokeStyle='#cfe3da'; c.lineWidth=4; for(let x=0;x<=1920;x+=120){ c.beginPath(); c.moveTo(x,430); c.lineTo(x,800); c.stroke(); } for(let y=430;y<800;y+=92){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#c8dfd4'; c.fillRect(0,424,1920,12);
    /* la fenêtre */
    c.fillStyle='#fff'; c.strokeStyle='#c9a66b'; c.lineWidth=7; c.beginPath(); c.roundRect(700,60,420,310,16); c.fill(); c.stroke(); c.fillStyle='#bfe6fb'; c.fillRect(726,86,368,258); c.save(); c.beginPath(); c.rect(726,86,368,258); c.clip(); c.fillStyle='#8fd07f'; c.beginPath(); c.ellipse(850,350,190,70,0,Math.PI,0); c.fill(); c.beginPath(); c.ellipse(1010,350,120,50,0,Math.PI,0); c.fill(); c.restore(); nuagePS(c,960,150,.7);
    c.fillStyle='#fff'; c.fillRect(902,80,16,270); c.fillRect(720,206,380,14);
    /* l'étagère : des bocaux simples, sans étiquette */
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=5; c.beginPath(); c.roundRect(60,250,470,24,6); c.fill(); c.stroke();
    [[130,'#f3b664'],[250,'#e07a7a'],[370,'#9ccc7a'],[475,'#f1d36b']].forEach(([x,k],i)=>{ const h=i%2?104:126; c.fillStyle='#f4fbff'; c.strokeStyle='#8fa9b5'; c.lineWidth=5; c.beginPath(); c.roundRect(x-40,250-h,80,h,14); c.fill(); c.stroke(); c.fillStyle=k; c.beginPath(); c.roundRect(x-33,250-h*.62,66,h*.62-5,9); c.fill(); c.fillStyle='#b5793f'; c.beginPath(); c.roundRect(x-34,250-h-16,68,20,6); c.fill(); });
  }
  /* la table, sur la toile de devant */
  function table(c){ let g=c.createLinearGradient(0,YT,0,1000); g.addColorStop(0,'#d8a468'); g.addColorStop(1,'#e6b97e'); c.fillStyle=g; c.fillRect(0,YT,1920,200); c.fillStyle='#b5793f'; c.fillRect(0,1000,1920,80); c.fillStyle='#8a5a2b'; c.fillRect(0,YT-5,1920,7); c.fillRect(0,998,1920,7);
    c.strokeStyle='rgba(138,90,43,.28)'; c.lineWidth=4; for(const y of [850,900,950]){ c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(600,y+10,1200,y-12,1920,y+4); c.stroke(); } }

  /* Papi : cheveux blancs, lunettes, moustache, tablier ; le buste derrière la table. tend = 0 → 1 (les mains s'avancent), remue = la cuillère (x, y) */
  function papiPS(c,x,{tend=0,main=null,content=false,T=0}={}){ c.save(); c.lineJoin='round'; c.lineCap='round';
    const peau='#e8b48c', trait='#7a4a2b', y=10*Math.sin(T*1.6)*.3;
    /* le corps et le tablier */
    c.fillStyle='#4c78a8'; c.strokeStyle='#2c4d73'; c.lineWidth=6; c.beginPath(); c.moveTo(x-62,478+y); c.bezierCurveTo(x-150,492,x-172,540,x-176,860); c.lineTo(x+176,860); c.bezierCurveTo(x+172,540,x+150,492,x+62,478+y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff6df'; c.strokeStyle='#cdb892'; c.lineWidth=5; c.beginPath(); c.moveTo(x-74,560); c.lineTo(x+74,560); c.lineTo(x+118,680); c.lineTo(x+118,860); c.lineTo(x-118,860); c.lineTo(x-118,680); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=12; c.beginPath(); c.moveTo(x-66,562); c.lineTo(x-48,486); c.moveTo(x+66,562); c.lineTo(x+48,486); c.stroke();
    /* le cou, la tête */
    c.fillStyle=peau; c.strokeStyle=trait; c.lineWidth=5; c.fillRect(x-34,430+y,68,64);
    c.beginPath(); c.ellipse(x-108,330+y,22,30,0,0,7); c.ellipse(x+108,330+y,22,30,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#f4f4f2'; c.strokeStyle='#b9bcc0'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(x+s*94,286+y,34,54,s*.2,0,7); c.fill(); c.stroke(); }
    c.fillStyle=peau; c.strokeStyle=trait; c.beginPath(); c.ellipse(x,330+y,106,118,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#f4f4f2'; c.strokeStyle='#b9bcc0'; c.beginPath(); c.moveTo(x-98,296+y); c.bezierCurveTo(x-112,168+y,x+112,168+y,x+98,296+y); c.bezierCurveTo(x+64,246+y,x-30,262+y,x-98,296+y); c.closePath(); c.fill(); c.stroke();
    /* les joues, les yeux, les lunettes */
    c.fillStyle='rgba(235,110,90,.32)'; c.beginPath(); c.arc(x-66,372+y,20,0,7); c.fill(); c.beginPath(); c.arc(x+66,372+y,20,0,7); c.fill();
    c.strokeStyle='#2b2b33'; c.fillStyle='#2b2b33'; c.lineWidth=6; for(const s of [-1,1]){ if(content){ c.beginPath(); c.arc(x+s*42,334+y,15,Math.PI*1.1,Math.PI*1.9); c.stroke(); } else { c.beginPath(); c.arc(x+s*42-5,330+y,9,0,7); c.fill(); } }
    c.strokeStyle='#5b6470'; c.lineWidth=6; c.beginPath(); c.arc(x-42,328+y,33,0,7); c.stroke(); c.beginPath(); c.arc(x+42,328+y,33,0,7); c.stroke(); c.beginPath(); c.moveTo(x-9,326+y); c.quadraticCurveTo(x,318+y,x+9,326+y); c.stroke();
    /* le nez, le sourire, la moustache */
    c.strokeStyle=trait; c.lineWidth=5; c.beginPath(); c.arc(x,404+y,32,.25,Math.PI-.25); c.stroke();
    c.fillStyle='#f4f4f2'; c.strokeStyle='#b9bcc0'; c.lineWidth=4; c.beginPath(); c.moveTo(x,386+y); c.bezierCurveTo(x-24,368+y,x-64,376+y,x-72,404+y); c.bezierCurveTo(x-44,414+y,x-16,410+y,x,400+y); c.bezierCurveTo(x+16,410+y,x+44,414+y,x+72,404+y); c.bezierCurveTo(x+64,376+y,x+24,368+y,x,386+y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#dd9f77'; c.strokeStyle=trait; c.beginPath(); c.ellipse(x,366+y,19,16,0,0,7); c.fill(); c.stroke();
    c.restore(); brasPapi(c,x,tend,main); }
  /* les bras de Papi : posés sur la table (tend = 0) ou tendus, les paumes ouvertes vers le haut */
  function brasPapi(c,x,tend,main){ c.save(); c.lineJoin='round'; c.lineCap='round';
    for(const s of [-1,1]){ let mx=x+s*(150-64*tend), my=812-32*tend; if(main&&s<0) [mx,my]=main; const ex=x+s*(206-24*tend), ey=700;
      for(const [k,w] of [['#2c4d73',70],['#4c78a8',58]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x+s*136,548); c.quadraticCurveTo(ex,ey-30,(ex+mx)/2,(ey+my)/2+10); c.stroke(); }
      for(const [k,w] of [['#7a4a2b',48],['#e8b48c',38]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo((ex+mx)/2,(ey+my)/2+10); c.lineTo(mx,my); c.stroke(); }
      c.fillStyle='#e8b48c'; c.strokeStyle='#7a4a2b'; c.lineWidth=5; c.beginPath(); c.ellipse(mx-s*8*tend,my,46+10*tend,27,0,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* une pomme, une poire : (x, y) = le centre */
  function pommePS(c,x,y,r){ c.fillStyle='#e23b3b'; c.strokeStyle='#8f1d1d'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y-r*.62); c.bezierCurveTo(x+r*.5,y-r*1.12,x+r*1.2,y-r*.6,x+r*1.02,y+r*.16); c.bezierCurveTo(x+r*.9,y+r*.82,x+r*.4,y+r*1.08,x,y+r*.88); c.bezierCurveTo(x-r*.4,y+r*1.08,x-r*.9,y+r*.82,x-r*1.02,y+r*.16); c.bezierCurveTo(x-r*1.2,y-r*.6,x-r*.5,y-r*1.12,x,y-r*.62); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-r*.55,y-r*.3,r*.14,r*.27,.4,0,7); c.fill(); c.strokeStyle='#6b4423'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y-r*.6); c.quadraticCurveTo(x+r*.02,y-r,x+r*.16,y-r*1.18); c.stroke();
    c.fillStyle='#57b847'; c.strokeStyle='#2b7a35'; c.lineWidth=4; c.beginPath(); c.ellipse(x+r*.46,y-r*1.02,r*.3,r*.14,-.35,0,7); c.fill(); c.stroke(); }
  function poirePS(c,x,y,r){ c.fillStyle='#c9d94c'; c.strokeStyle='#6f7d1a'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y-r*1.28); c.bezierCurveTo(x+r*.5,y-r*1.28,x+r*.42,y-r*.5,x+r*.72,y-r*.08); c.bezierCurveTo(x+r*1.12,y+r*.5,x+r*.66,y+r*1.04,x,y+r*1.0); c.bezierCurveTo(x-r*.66,y+r*1.04,x-r*1.12,y+r*.5,x-r*.72,y-r*.08); c.bezierCurveTo(x-r*.42,y-r*.5,x-r*.5,y-r*1.28,x,y-r*1.28); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-r*.46,y+r*.22,r*.12,r*.28,.3,0,7); c.fill(); c.strokeStyle='#6b4423'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y-r*1.24); c.quadraticCurveTo(x,y-r*1.5,x+r*.14,y-r*1.66); c.stroke();
    c.fillStyle='#57b847'; c.strokeStyle='#2b7a35'; c.lineWidth=4; c.beginPath(); c.ellipse(x+r*.4,y-r*1.5,r*.28,r*.13,-.3,0,7); c.fill(); c.stroke(); }
  /* un bol : (x, y) = le milieu du bord ; l'arrière, puis les fruits, puis le devant */
  const BOL={bleu:['#3b8fe0','#1b5fa8','#2a73bd'],rouge:['#e05252','#962626','#b93a3a']}, RB=215;
  const bolTrace=(x,y)=>c=>{ c.moveTo(x-RB,y); c.bezierCurveTo(x-RB+14,y+150,x-90,y+156,x,y+156); c.bezierCurveTo(x+90,y+156,x+RB-14,y+150,x+RB,y); c.ellipse(x,y,RB,34,0,0,Math.PI,true); c.closePath(); };
  function bolPS(c,x,y,coul,fruits,l=0,pale=0){ const [k,t,f]=BOL[coul]; ombrePS(c,x,y+152,190,24,.3); haloPS(c,bolTrace(x,y),l); haloPS(c,bolTrace(x,y),pale,{pale:true});
    c.fillStyle=f; c.strokeStyle=t; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,RB,34,0,0,7); c.fill(); c.stroke(); fruits(x,y); c.lineJoin='round'; c.strokeStyle=t; c.lineWidth=6;
    c.fillStyle=k; c.beginPath(); c.moveTo(x-RB,y); c.bezierCurveTo(x-RB+14,y+150,x-90,y+156,x,y+156); c.bezierCurveTo(x+90,y+156,x+RB-14,y+150,x+RB,y); c.ellipse(x,y,RB,34,0,0,Math.PI,false); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-120,y+78,16,36,-.35,0,7); c.fill(); }
  /* la casserole : (x, yBas) ; plein = de la compote dedans ; la cuillère en bois entre l'arrière et le devant */
  function casserolePS(c,x,yBas,{plein=false,cuillere=null}={}){ const w=150,h=170,y=yBas-h; ombrePS(c,x,yBas,190,24,.32); c.strokeStyle='#4a525b'; c.lineWidth=6; c.lineJoin='round';
    c.fillStyle='#6d7680'; for(const s of [-1,1]){ c.beginPath(); c.roundRect(s<0?x-w-52:x+w-8,y+34,60,28,12); c.fill(); c.stroke(); }
    c.fillStyle='#7d8791'; c.beginPath(); c.ellipse(x,y,w,30,0,0,7); c.fill(); c.stroke(); if(plein){ c.fillStyle='#efc66e'; c.beginPath(); c.ellipse(x,y+7,w-12,21,0,0,7); c.fill(); }
    if(cuillere) cuillere(c,x,y); c.strokeStyle='#4a525b'; c.lineWidth=6;
    c.fillStyle='#b9c2ca'; c.beginPath(); c.moveTo(x-w,y); c.lineTo(x-w+6,yBas-30); c.quadraticCurveTo(x-w+12,yBas,x-w+44,yBas); c.lineTo(x+w-44,yBas); c.quadraticCurveTo(x+w-12,yBas,x+w-6,yBas-30); c.lineTo(x+w,y); c.ellipse(x,y,w,30,0,0,Math.PI,false); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.roundRect(x-w+30,y+46,18,78,9); c.fill(); }
  function cuillerePS(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(.5); c.fillStyle='#d5dde3'; c.strokeStyle='#66717b'; c.lineWidth=6; c.beginPath(); c.roundRect(-11,-20,22,190,11); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-64,46,66,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-14,-80,10,26,.15,0,7); c.fill(); c.restore(); }

  /* où est la main droite de Ti Margo, en pixels */
  function mainPx(){ const v=mainD.g.getWorldPosition(new THREE.Vector3()).project(camera); return [(v.x+1)*960,(1-v.y)*540]; }

  const PX=1600, R=82, POM=[[330,884],[522,884],[714,884],[906,884]], TEN=[[PX-98,714],[PX+98,714]];
  const BG=[772,790], BD=[1238,790];
  const poires=(c,n,l1,l2,leve)=>(x,y)=>{ if(n===2){ lueurPS(c,x-92,y-48,126,158,l1); lueurPS(c,x+92,y-48,126,158,l2); poirePS(c,x-92,y-34,72); poirePS(c,x+92,y-34,72); } else { poirePS(c,x-137,y-30,69); poirePS(c,x+137,y-30-leve*88,69); poirePS(c,x,y-30,69); } };
  function dessiner(T){ K.debut(); const xP=T>=mer&&T<jeu?1290:T>=q?1690:PX;
    if(T<jeu){
      let tend=0, main=null; if(T<don) tend=luPS(T,tDem-.2); else if(T<q) tend=1; else if(T<mer) tend=T<r?luPS(T,tPapiQ,1e9,.6):1;
      if(T>=mer){ const a=T*2.6; main=[1106+26*Math.cos(a),572+9*Math.sin(a)]; }
      papiPS(fond,xP,{tend,main,T,content:T>=mer||(T>=tJuste&&T<q)}); }
    table(dev);
    if(T>=jeu){ const L=[[1060,0],[1500,.35]].map(([x,d])=>[x,luPS(T,tJ1-.1+d,1e9,.6)]); for(const [x,z] of L) lueurPS(dev,x-20,700,250,290,z); for(const [x,z] of L) if(z>0) cuillerePS(dev,x,700,1.5*z); }
    else if(T>=mer){ const a=T*2.6; casserolePS(dev,960,930,{plein:true,cuillere:(c,x,y)=>{ const [hx,hy]=mainPx(), cu=(x0,y0,x1,y1)=>{ c.lineCap='round'; for(const [k,w] of [['#7c4f24',24],['#d8a468',15]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); } };
        cu(hx-6,hy-34,x-58+30*Math.cos(a),y+16+8*Math.sin(a)); cu(1112+26*Math.cos(a),540+9*Math.sin(a),x+62+30*Math.cos(a),y+16+8*Math.sin(a)); }});
      const mx=1106+26*Math.cos(a), my=572+9*Math.sin(a); dev.fillStyle='#e8b48c'; dev.strokeStyle='#7a4a2b'; dev.lineWidth=5; for(const d of [-18,0,18]){ dev.beginPath(); dev.roundRect(mx-30,my+d-11,62,21,10); dev.fill(); dev.stroke(); } }
    else if(T>=q){ const enR=T>=r, va=enR?entreE(T,tED+.9,tED+2.1):0, [bx,by]=sautE(BG,[1678,742],va,240);
      const rouge=()=>bolPS(dev,...BD,'rouge',poires(dev,3,0,0,enR?luPS(T,tTrop-.35):0),0,enR?luPS(T,tRouge-.3):0);
      rouge(); bolPS(dev,bx,by,'bleu',poires(dev,2,enR?Math.max(luPS(T,tE1,tE2-.1),luPS(T,tED,tRouge)):0,enR?Math.max(luPS(T,tE2,tED-.5),luPS(T,tED,tRouge)):0,0),enR?luPS(T,tBleu):0);
      if(va>=1) for(const s of [-1,1]){ dev.fillStyle='#e8b48c'; dev.strokeStyle='#7a4a2b'; dev.lineWidth=5; dev.beginPath(); dev.ellipse(1678+s*166,838,30,42,s*.5,0,7); dev.fill(); dev.stroke(); } }
    else { casserolePS(dev,1236,950);
      const l=luPS(T,tPD,tStop+1.4), vol=[tP1,tP2]; for(const [x,y] of TEN) lueurPS(dev,x,y,160,156,l); if(T>=don) for(const k of [-1,1]){ dev.fillStyle='#e8b48c'; dev.strokeStyle='#7a4a2b'; dev.lineWidth=5; dev.beginPath(); dev.ellipse(PX+k*87,784,68,34,0,0,7); dev.fill(); dev.stroke(); } /* les mains de Papi sous les pommes */
      POM.forEach(([x,y],i)=>{ const k=3-i; let px=x,py=y; if(k<2&&T>=don){ const u=entreE(T,vol[k]-.35,vol[k]+.75); [px,py]=sautE([x,y],TEN[1-k],u,230); } else ombrePS(dev,x,y+78,86,17,.3); pommePS(dev,px,py,R); }); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1800,80,.8);
    K.nuit(T); }

  miniPS(r-2,'Donne <span style="color:#d9480f">deux</span> poires<br>à Papi !',{w:880,x:630,y:40,fs:84});
  return K.film({ titre:'La compote de Papi', cuts:[q,mer,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); scene.x=X_PS(T>=mer&&T<jeu?560:270); scene.ry=.2; dessiner(T);
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<tPapi0-.2) g.ouvre(); else if(T<don) g.regarde();
      else if(T<tStop-.1) g.donne(); else if(T<tJuste-.1) g.stop(); else if(T<q) g.fier();
      else if(T<r) T<tPapiQ?g.ouvre():T<K.fin('02-question')?g.montre():g.ecoute();
      else if(T<mer) T<tBleu-.3?g.ouvre():g.montre();
      else if(T<jeu){ const a=T*2.6; P.gesteD='poing'; P.md.set(1.26+.08*Math.cos(a),2.42+.03*Math.sin(a),.4); P.cd.set(.98,1.72,.2); P.tetY=.3; P.regY=.3; }
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.montre(); } });
};
