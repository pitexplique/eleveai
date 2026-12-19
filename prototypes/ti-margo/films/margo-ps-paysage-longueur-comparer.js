/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 19 : « Les frites de la piscine » (micro ps_longueur_comparer), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§18). Pour savoir lequel est le plus long, je les mets au même départ. Mot nouveau : long.
   Le bord de la piscine ; le DÉPART = le muret carrelé à gauche des frites. Les frites l'une SOUS l'autre.
   Question : laquelle est la plus longue ? → la BLEUE, en bas (une fois et demie la verte, en haut). 12 s de silence.
   ============================================================ */
FILMS['longueur-comparer']=function(outils){
  const DUR={'00-accroche':9.332,'01-je-ne-sais-pas':9.396,'02-meme-depart':10.063,'03-question':12.829,'03b-reponse':9.213,'04-jeu':14.167};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,nsp,dep,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFrites0=m0('frites'), tLongue0=m0('longue');
  const m1=m('01-je-ne-sais-pas'), tRouge1=m1('rouge'), tJaune1=m1('jaune'), tLongue1=m1('longue'), tSais=m1('sais');
  const m2=m('02-meme-depart'), tPose2=m2('pose'), tDepart2=m2('depart'), tBord=m2('bord'), tDep2=m2('depasse'), tLongue2=m2('longue');
  const mq=m('03-question'), tDepartQ=mq('depart'), tLongueQ=mq('longue'), tBleueQ=mq('bleue');
  const mr=m('03b-reponse'), tDepartR=mr('depart'), tDepR=mr('depasse'), tLongueR=mr('longue');
  const mj=m('04-jeu'), tEch=mj('echarpes'), tDepartJ=mj('depart'), tLongueJ=mj('longue'), tBye=mj('bientot');

  function decor(c){ /* le ciel et la piscine, derrière */
    let g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,400);
    nuagePS(c,520,120,.8); nuagePS(c,1500,90,.6);
    /* deux palmiers */
    for(const [x,s] of [[1700,1],[180,.8]]){ c.strokeStyle='#a0703f'; c.lineWidth=26*s; c.beginPath(); c.moveTo(x,400); c.quadraticCurveTo(x+30*s,250*s+150,x-10*s,180+(1-s)*120); c.stroke();
      c.fillStyle='#2f9e44'; for(const a of [-2.6,-2,-1.3,-.6,0]){ c.save(); c.translate(x-10*s,180+(1-s)*120); c.rotate(a); c.beginPath(); c.ellipse(80*s,0,90*s,24*s,0,0,7); c.fill(); c.restore(); } }
    /* l'eau de la piscine */
    g=c.createLinearGradient(0,400,0,600); g.addColorStop(0,'#3bc9db'); g.addColorStop(1,'#15aabf'); c.fillStyle=g; c.fillRect(0,400,1920,200);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; for(let y=430;y<590;y+=44) for(let x=(y%88)?0:60;x<1920;x+=160){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-12,x+60,y); c.stroke(); }
    /* une ligne de bouées */
    for(let x=20;x<1920;x+=46){ c.fillStyle=(x/46|0)%2?'#e03131':'#fff'; c.beginPath(); c.arc(x,500,14,0,7); c.fill(); }
    /* la margelle, puis la plage carrelée */
    c.fillStyle='#f8f9fa'; c.fillRect(0,596,1920,26); c.fillStyle='#dee2e6'; c.fillRect(0,618,1920,6);
    g=c.createLinearGradient(0,624,0,1080); g.addColorStop(0,'#fff3bf'); g.addColorStop(1,'#ffe066'); c.fillStyle=g; c.fillRect(0,624,1920,456);
    c.strokeStyle='rgba(201,154,6,.25)'; c.lineWidth=4; for(let y=690;y<1080;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let x=0;x<1920;x+=140){ c.beginPath(); c.moveTo(x,624); c.lineTo(x,1080); c.stroke(); } }

  /* le muret carrelé : le départ */
  const MX=720, MY0=630, MY1=970;
  function muret(c,l=0){ if(l>0) haloPS(c,cc=>cc.roundRect(MX-40,MY0-10,48,MY1-MY0+20,12),l*.95,{ep:34});
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(MX-34,MY0,36,MY1-MY0,8); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let y=MY0+40;y<MY1;y+=40){ c.beginPath(); c.moveTo(MX-34,y); c.lineTo(MX+2,y); c.stroke(); } }
  /* une frite en mousse couchée (vue de face) : de x0, de longueur L, à la hauteur y */
  const HF=112;
  function frite(c,x0,y,L,co,l=0){ ombrePS(c,x0+L/2,y+HF/2+8,L*.5,14,.25); lueurPS(c,x0+L/2,y,L*.62,HF*1.3,l);
    c.save(); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y-HF/2,L,HF,HF/2*.5); c.fill(); c.stroke();
    c.clip(); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x0,y-HF/2+12,L,14); c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(x0,y+HF/2-22,L,22);
    c.restore(); c.fillStyle=co[1]; c.beginPath(); c.ellipse(x0+L-14,y,9,18,0,0,7); c.fill(); }
  /* le bout qui dépasse, entouré de lumière */
  const bout=(c,xa,xb,y,l)=>haloPS(c,cc=>cc.roundRect(xa,y-HF/2-12,xb-xa+12,HF+24,30),l*.95,{ep:36});
  const ROUGE=['#ff6b6b','#c92a2a'], JAUNE=['#ffd43b','#e67700'], VERT=['#69db7c','#2b8a3e'], BLEU=['#4dabf7','#1864ab'];
  const LR=780, LJ=650, YH=705, YB=875;
  /* le jeu : deux écharpes contre le muret */
  function echarpe(c,x0,y,L,co,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y-36,L,72,10); c.fill(); c.stroke();
    c.save(); c.clip(); c.fillStyle=co[2]; for(let x=x0+40;x<x0+L;x+=80) c.fillRect(x,y-36,34,72); c.restore();
    c.strokeStyle=co[1]; c.lineWidth=4; for(let k=0;k<5;k++){ const yy=y-28+k*14; c.beginPath(); c.moveTo(x0+L,yy); c.lineTo(x0+L+26,yy); c.stroke(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z1=entreE(T,tEch-.7,tEch), z2=entreE(T,tEch-.2,tEch+.5); muret(fond,luPS(T,tDepartJ-.2,tDepartJ+1.6));
      echarpe(fond,MX+4,YH,700,['#ff8787','#c92a2a','#fff'],z1); echarpe(fond,MX+4,YB,900,['#748ffc','#364fc7','#dbe4ff'],z2); }
    else if(T>=q){ const enR=T>=r; muret(fond,Math.max(luPS(T,tDepartQ-.6,tDepartQ+1),enR?luPS(T,tDepartR-.6,tDepR-.3):0));
      if(enR) bout(fond,MX+4+560,MX+4+840,YB,luPS(T,tDepR-.2));
      frite(fond,MX+4,YH,560,VERT); frite(fond,MX+4,YB,840,BLEU,enR?luPS(T,tLongueR-.3)*.8:0); }
    else { const u=T>=dep?douxE(entreE(T,tPose2-.2,tDepart2+.4)):0;
      muret(fond,T>=dep?luPS(T,tBord-.2,tBord+1.4):0);
      const xR=780+(MX+4-780)*u, xJ=1060+(MX+4-1060)*u;
      if(T>=dep) bout(fond,MX+4+LJ,MX+4+LR,YH,luPS(T,tDep2-.2,tLongue2-.4));
      frite(fond,xR,YH,LR,ROUGE,T<dep?luPS(T,tRouge1-.2,tJaune1-.4):luPS(T,tLongue2-.3));
      frite(fond,xJ,YB,LJ,JAUNE,T<dep?luPS(T,tJaune1-.2,tLongue1-.2):0);
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1760,740,.75); }
    K.nuit(T); }

  miniPS(tDep2+.4,'Au même départ :<br>la <span style="color:#c92a2a">rouge</span> dépasse !',{y:20,fs:72,x:560,w:1100});
  const f=K.film({ titre:'Les frites de la piscine', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<nsp) T>=tFrites0-.4?g.montre():g.ouvre();
      else if(T<dep) T>=tSais-.6?g.ecoute():g.montre();
      else if(T<q) T>=tPose2-.3&&T<tDepart2+.4?g.donne():(T>=tLongue2-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('03-question')?(T<tBleueQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tDepR-.3?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
