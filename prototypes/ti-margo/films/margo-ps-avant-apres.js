/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 27 : « Le coiffeur des chiens » (micro ps_temps_avant_apres), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§27, short). Avant, c'était comme ça ; après, c'est changé.
   Mot nouveau : avant. Aucun nombre dit ni montré.
   Le salon pour chiens : un chien aux longs poils sur la table ; la main du coiffeur (sans nom, on ne voit que son bras) coupe : clic, clic.
   Question : deux images → à DROITE, la pomme entière sur la serviette bleue (avant, la bonne) ; à gauche, la pomme croquée
   sur la serviette jaune. 12 s de silence.
   Écarts : Ti Margo est debout à côté (le personnage 3D ne s'assoit pas) ; il ne tient pas de pomme (elle est dans les images).
   ============================================================ */
FILMS['avant-apres']=function(outils){
  const DUR={'00-accroche':12.464,'01-question':8.654,'01b-reponse':11.506,'02-jeu':13.382};
  const XC=560, YT=930;                                 /* le chien ; le dessus de la table */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCoif=m0('coiffeur'), tAvant0=m0('avant'), tLongs=m0('longs'), tClic1=m0('clic',1), tClic2=m0('clic',2), tApres0=m0('apres'), tCourts=m0('courts');
  const mq=m('01-question'), tPomme=mq('pomme'), tImages=mq('images'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tAvantR=mr('avant'), tBleue=mr('bleue'), tCroc=mr('croc'), tApresR=mr('apres'), tCroquee=mr('croquee');
  const mj=m('02-jeu'), tEpl=mj('epluche'), tBanane=mj('banane'), tAvantJ=mj('avant'), tApresJ=mj('apres'), tBye=mj('bientot');

  function decor(c){ /* le salon : le mur vert d'eau, la porte à rideau de l'arrière-boutique, le carrelage */
    c.fillStyle='#e6fcf5'; c.fillRect(0,0,1080,1010); c.fillStyle='rgba(99,230,190,.18)'; for(let x=0;x<1080;x+=90) c.fillRect(x,0,40,1010);
    /* la porte de l'arrière-boutique et son rideau (le coiffeur est derrière) : 810 → 1050, dans le cadre */
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(810,190,240,812,[20,20,0,0]); c.fill(); c.stroke(); c.fillStyle='#3b2f4a'; c.fillRect(832,212,196,788);
    rideau(c,832); rideau(c,955); c.fillStyle='#5c3a1e'; c.fillRect(822,200,216,14);
    c.fillStyle='#fff'; c.fillRect(0,1000,1080,920); c.strokeStyle='rgba(134,142,150,.3)'; c.lineWidth=3; for(let y=1080;y<1920;y+=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } for(let x=0;x<1080;x+=120){ c.beginPath(); c.moveTo(x,1000); c.lineTo(x,1920); c.stroke(); }
    /* la table de toilettage */
    c.fillStyle='#868e96'; c.fillRect(XC-200,YT+20,24,80); c.fillRect(XC+176,YT+20,24,80); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.beginPath(); c.roundRect(XC-290,YT-10,520,40,14); c.fill(); c.stroke(); }  /* 270 → 790 : loin de la porte (810) */

  /* le chien assis sur la table : p = longueur des poils (1 longs → 0 courts) */
  function chien(c,x,y,p,T,l=0){ c.save(); c.translate(x,y); lueurPS(c,0,-200,260,240,l); c.lineJoin='round'; const F='#e0b07a', Fd='#a0641e';
    const wag=p<.3?Math.sin(T*12)*.5:0;
    c.save(); c.translate(120,-90); c.rotate(-.6+wag); c.strokeStyle=F; c.lineWidth=26+30*p; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(70,-40,90,-110); c.stroke(); c.restore();
    c.fillStyle=F; c.strokeStyle=Fd; c.lineWidth=6; c.beginPath(); c.ellipse(0,-120,140+40*p,130+20*p,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-60,-8,40,22,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(60,-8,40,22,0,0,7); c.fill(); c.stroke();
    /* la tête */
    c.beginPath(); c.arc(0,-300,105+15*p,0,7); c.fill(); c.stroke();
    for(const sx of [-1,1]){ c.save(); c.translate(sx*95,-330); c.rotate(sx*.25); c.beginPath(); c.ellipse(0,60+40*p,38,80+60*p,0,0,7); c.fillStyle='#c98a4b'; c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#fff3e0'; c.beginPath(); c.ellipse(0,-262,52,40,0,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,-282,20,14,0,0,7); c.fill();
    c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-268); c.lineTo(0,-252); c.quadraticCurveTo(-18,-236,-30,-248); c.moveTo(0,-252); c.quadraticCurveTo(18,-236,30,-248); c.stroke();
    if(p<.3){ c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(4,-232,13,18,0,0,7); c.fill(); }
    c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*42,-330,13,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sx*42+4,-334,4,0,7); c.fill(); c.fillStyle='#212529'; }
    /* les longs poils : une frange sur les yeux, des mèches sur le corps */
    if(p>0){ c.save(); c.strokeStyle=F; c.lineCap='round'; c.lineWidth=16;
      for(let k=-5;k<=5;k++){ const x0=k*20, L=150*p; c.beginPath(); c.moveTo(x0,-405); c.quadraticCurveTo(x0+8*Math.sin(T*2+k),-405+L*.6,x0+k*4,-405+L); c.stroke(); }
      c.strokeStyle='#c98a4b'; c.lineWidth=12; for(let k=-6;k<=6;k++){ const x0=k*26, L=130*p; c.beginPath(); c.moveTo(x0,-170); c.quadraticCurveTo(x0+10,-170+L*.5,x0+k*3,-170+L); c.stroke(); } c.restore(); }
    c.restore(); }
  /* les touffes de poils coupés, par terre et sur la table */
  function touffes(c,n){ c.save(); c.strokeStyle='#e0b07a'; c.lineWidth=10; c.lineCap='round';
    [[XC-230,YT-18],[XC+195,YT-16],[XC-150,YT-20],[XC+150,YT-18],[XC-190,YT-14],[XC-260,YT-16]].slice(0,n).forEach(([x,y])=>{ for(const d of [-12,0,12]){ c.beginPath(); c.moveTo(x+d,y); c.quadraticCurveTo(x+d+10,y-20,x+d+4,y-34); c.stroke(); } }); c.restore(); }
  /* un pan du rideau de l'arrière-boutique (x gauche) */
  function rideau(c,x){ c.save(); c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=6; c.beginPath(); c.roundRect(x,212,75,786,[0,0,12,12]); c.fill(); c.stroke();
    c.strokeStyle='rgba(194,37,92,.45)'; c.lineWidth=5; for(const dx of [22,48]){ c.beginPath(); c.moveTo(x+dx,220); c.lineTo(x+dx,990); c.stroke(); } c.restore(); }
  /* le bras du coiffeur et ses ciseaux : (x, y) les ciseaux ; o = ouverture (1 ouvert, 0 fermé) */
  function coiffeur(c,x,y,o,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.lineCap='round';
    c.strokeStyle='#4263eb'; c.lineWidth=70; c.beginPath(); c.moveTo(985,y+200); c.quadraticCurveTo(x+180,y+150,x+90,y+30); c.stroke(); rideau(c,955);  /* le bras sort de derrière le rideau droit */
    c.fillStyle='#f3c9a0'; c.strokeStyle='#c08552'; c.lineWidth=5; c.beginPath(); c.ellipse(x+70,y+16,46,36,-.5,0,7); c.fill(); c.stroke();
    const a=.12+.32*o; c.strokeStyle='#adb5bd'; c.lineWidth=12; for(const sg of [-1,1]){ c.save(); c.translate(x+30,y); c.rotate(Math.PI+sg*a); c.beginPath(); c.moveTo(0,0); c.lineTo(120,0); c.stroke(); c.restore(); }
    c.strokeStyle='#e03131'; c.lineWidth=8; for(const sg of [-1,1]){ c.beginPath(); c.arc(x+56,y+sg*22,16,0,7); c.stroke(); } c.restore(); }
  /* la pomme : entière ou croquée */
  function pomme(c,x,y,s,croquee){ c.save(); c.translate(x,y); c.scale(s,s); const MB=[[128,-6,38],[122,48,34]];
    if(croquee){ c.save(); c.beginPath(); c.rect(-400,-400,800,800); for(const [a,b_,rr] of MB){ c.moveTo(a+rr,b_); c.arc(a,b_,rr,0,Math.PI*2); } c.clip('evenodd'); }
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=7;
    c.beginPath(); c.moveTo(0,-70); c.bezierCurveTo(60,-120,130,-60,110,20); c.bezierCurveTo(95,90,40,115,0,95); c.bezierCurveTo(-40,115,-95,90,-110,20); c.bezierCurveTo(-130,-60,-60,-120,0,-70); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-55,-30,18,30,-.4,0,7); c.fill();
    if(croquee) c.restore();
    c.strokeStyle='#5c3a1e'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,-70); c.quadraticCurveTo(6,-100,18,-118); c.stroke();
    c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(46,-104,30,14,-.4,0,7); c.fill(); c.stroke();
    if(croquee){ const B=[[128,-6,38],[122,48,34]], trace=()=>{ c.moveTo(0,-70); c.bezierCurveTo(60,-120,130,-60,110,20); c.bezierCurveTo(95,90,40,115,0,95); c.bezierCurveTo(-40,115,-95,90,-110,20); c.bezierCurveTo(-130,-60,-60,-120,0,-70); };
      c.save(); c.beginPath(); trace(); c.clip(); c.beginPath(); c.rect(-400,-400,800,800); for(const [a,b_,rr] of B){ c.moveTo(a+rr,b_); c.arc(a,b_,rr,0,Math.PI*2); } c.clip('evenodd'); c.strokeStyle='#fff3bf'; c.lineWidth=22; for(const [a,b_,rr] of B){ c.beginPath(); c.arc(a,b_,rr+11,0,7); c.stroke(); }
      c.strokeStyle='#e8a400'; c.lineWidth=5; for(const [a,b_,rr] of B){ c.beginPath(); c.arc(a,b_,rr,0,7); c.stroke(); } c.restore();
      c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(80,14,6,10,.3,0,7); c.fill(); }
    c.restore(); }
  /* une image : 0 la pomme croquée sur la serviette jaune (à gauche), 1 la pomme entière sur la serviette bleue (à droite) */
  function image(c,i,z,l,pale){ if(z<=0) return; const x=[280,800][i], y0=300, w=460, h=600; c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,h,34),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,h,34); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,h-8,30); c.clip(); c.fillStyle='#f8f0e3'; c.fillRect(x-w/2,y0,w,h);
    c.fillStyle=i?'#4dabf7':'#ffd43b'; c.strokeStyle=i?'#1864ab':'#e8a400'; c.lineWidth=7; c.beginPath(); c.roundRect(x-190,y0+300,380,240,20); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=12; for(const dy of [330,510]){ c.beginPath(); c.moveTo(x-190,y0+dy); c.lineTo(x+190,y0+dy); c.stroke(); }
    pomme(c,x-10,y0+330,1.25,i?'':'#ffd43b'); c.restore(); c.restore(); }
  /* la banane : entière, ou épluchée (u : 0 → 1) */
  function banane(c,x,yb,u,l=0){ c.save(); c.translate(x,yb); lueurPS(c,0,-120,240,200,l); c.lineJoin='round';   /* corr-3 : yb = le dessus de la planche, la banane y est posée */
    if(u<1){ c.save(); c.translate(0,-34); c.globalAlpha=1-u; c.fillStyle='#ffd43b'; c.strokeStyle='#e8a400'; c.lineWidth=8; c.beginPath(); c.moveTo(-200,-60); c.quadraticCurveTo(0,120,200,-60); c.quadraticCurveTo(0,40,-200,-60); c.fill(); c.stroke();
      c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(-200,-60,10,0,7); c.fill(); c.fillRect(196,-74,26,18); c.restore(); }
    if(u>0){ c.save(); c.translate(0,-164); c.globalAlpha=u; c.fillStyle='#fff3bf'; c.strokeStyle='#e8c56e'; c.lineWidth=6; c.beginPath(); c.roundRect(-36,-210,72,230,36); c.fill(); c.stroke();
      c.fillStyle='#ffd43b'; c.strokeStyle='#e8a400'; c.lineWidth=7; for(const a of [-1,0,1]){ c.save(); c.transform(1,0,a*.69,1,0,0);   /* corr-3 : peaux en jupe, les trois pointes posées sur la planche */ c.beginPath(); c.moveTo(-30,0); c.quadraticCurveTo(-34,90,0,160); c.quadraticCurveTo(34,90,30,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-40,-10,80,40,14); c.fill(); c.stroke(); c.restore(); }
    c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ fond.fillStyle='#fff3d6'; fond.fillRect(0,0,1080,1010); fond.fillStyle='rgba(255,212,120,.22)'; for(let x=0;x<1080;x+=90) fond.fillRect(x,0,38,1010);
      fond.fillStyle='#d8a36c'; fond.fillRect(0,1010,1080,910); fond.fillStyle='#e0a96d'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(60,860,960,50,14); fond.fill(); fond.stroke();
      const z=entreE(T,jeu+.3,jeu+.9), z2=entreE(T,tEpl-.2,tEpl+.5); fond.save(); fond.globalAlpha=z; banane(fond,300,857,0,luPS(T,tAvantJ-.2,tAvantJ+1.2)); fond.restore();
      if(z2>0){ fond.save(); fond.globalAlpha=z2; banane(fond,790,857,entreE(T,tEpl+.3,tBanane+.9),luPS(T,tApresJ-.2,tApresJ+1.4)); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ const p=1-.5*douxE(entreE(T,tClic1-.1,tClic1+.3))-.5*douxE(entreE(T,tClic2-.1,tClic2+.3));
      touffes(fond,(T>=tClic1?3:0)+(T>=tClic2?3:0));
      chien(fond,XC,YT-10,p,T,Math.max(luPS(T,tLongs-.3,tLongs+1.2)*.8,luPS(T,tCourts-.3,tCourts+1.6)));
      const o=T<tClic1-.4?.8:Math.min(...[tClic1,tClic2].map(t=>Math.min(1,Math.abs(T-t)*3)));
      coiffeur(fond,XC+130,560,o,Math.min(entreE(T,tCoif-.5,tCoif+.3),1-entreE(T,tApres0-.6,tApres0)));
      if(T<acc+3.5) ceinturePS(fond,200,330,.6); }
    else { /* corr-3 : l'écran repeint en entier (mur, carrelage) : ni miroir ni table autour des images */
      fond.fillStyle='#f3fcf9'; fond.fillRect(0,0,1080,1000); fond.fillStyle='rgba(99,230,190,.12)'; for(let x=0;x<1080;x+=90) fond.fillRect(x,0,40,1000);
      fond.fillStyle='#fff'; fond.fillRect(0,1000,1080,920); fond.strokeStyle='rgba(134,142,150,.3)'; fond.lineWidth=3; for(let y=1080;y<1920;y+=120){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); } for(let x=0;x<1080;x+=120){ fond.beginPath(); fond.moveTo(x,1000); fond.lineTo(x,1920); fond.stroke(); }
      const enR=T>=r, z=enR?1:entreE(T,q+.2,q+.9);
      const lI=enR?[luPS(T,tApresR-.2,tCroquee+1.6)*.9,luPS(T,tAvantR-.3)]:[luPS(T,tImages-.2,tImages+1.2)*.5,luPS(T,tImages-.2,tImages+1.2)*.5];
      image(fond,0,z,lI[0],enR); image(fond,1,z,lI[1],false); }
    K.nuit(T); }

  miniPSv(tCourts+.6,'<span style="color:#a0641e">Avant</span>… <span style="color:#1971c2">après</span> !',{y:215,fs:62,x:60,w:540});
  const f=K.film({ titre:'Le coiffeur des chiens', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(T<q?300:540,.15);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tAvant0-.3&&T<tClic1-.4?g.montre():(T>=tApres0-.3?g.fier():g.regarde());
      else if(T<r) T<K.fin('01-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tAvantR-.3&&T<tCroc-.3?g.montre():(T>=tCroc-.3&&T<tApresR?g.donne():g.fier());
      else if(T<tBye-.2) T>=tEpl-.5&&T<tApresJ+.8?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
