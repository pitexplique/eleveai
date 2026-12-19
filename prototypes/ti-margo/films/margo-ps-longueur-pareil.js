/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 20 : « Le tambour » (micro ps_longueur_pareil), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§19). Même départ, même bout : c'est aussi long.
   La salle de musique. Question : quelle baguette est aussi longue que la bleue (au milieu) ? → la VERTE, en bas ;
   la rouge, en haut, est plus courte. Le départ = la règle en bois, à gauche. 12 s de silence.
   ============================================================ */
FILMS['longueur-pareil']=function(outils){
  const DUR={'00-accroche':10.316,'01-question':12.503,'01b-reponse':11.496,'02-jeu':13.209};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tTambour=m0('tambour'), tBag=m0('baguettes'), tDepart0=m0('depart'), tBout0=m0('bout'), tLong0=m0('longues');
  const mq=m('01-question'), tBleue=mq('bleue'), tMilieu=mq('milieu'), tLongQ=mq('longue'), tVerteQ=mq('verte');
  const mr=m('01b-reponse'), tVerte=mr('verte'), tDepartR=mr('depart'), tBoutR=mr('bout'), tLongR=mr('longue'), tRouge=mr('rouge'), tCourte=mr('courte');
  const mj=m('02-jeu'), tBrosses=mj('brosses'), tDepartJ=mj('depart'), tLongJ=mj('longues'), tBye=mj('bientot');

  function decor(c){ /* le mur de la salle de musique : des notes peintes */
    c.fillStyle='#fff0f6'; c.fillRect(0,0,1080,1010);
    c.fillStyle='#faa2c1'; for(const [x,y,s] of [[150,280,1],[920,250,.8],[860,520,.7],[110,620,.8]]){ c.beginPath(); c.ellipse(x,y,22*s,16*s,-.4,0,7); c.fill(); c.fillRect(x+16*s,y-80*s,7*s,80*s); c.beginPath(); c.moveTo(x+22*s,y-80*s); c.quadraticCurveTo(x+60*s,y-60*s,x+50*s,y-30*s); c.lineTo(x+22*s,y-55*s); c.fill(); }
    /* une étagère : un xylophone, des maracas */
    c.fillStyle='#c98a4b'; c.fillRect(300,360,480,16);
    for(let k=0;k<6;k++){ c.fillStyle=['#e03131','#fd7e14','#fab005','#40c057','#228be6','#7950f2'][k]; c.beginPath(); c.roundRect(330+k*56,300+k*4,44,56-k*4,6); c.fill(); }
    for(const [x,co] of [[700,'#fab005'],[750,'#e64980']]){ c.fillStyle='#8a5a2b'; c.fillRect(x-4,300,8,60); c.fillStyle=co; c.beginPath(); c.ellipse(x,290,22,30,0,0,7); c.fill(); }
    /* le plancher */
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#e0a96d'); g.addColorStop(1,'#a0703f'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.strokeStyle='rgba(92,58,30,.25)'; c.lineWidth=4; for(let y=1070;y<1920;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.fillStyle='#8a5a2b'; c.fillRect(0,1002,1080,12); }

  /* une grosse baguette couchée : de x0 (le manche) à x0 + L (le bout de la boule) */
  const HB=40;
  function baguette(c,x0,y,L,co,{l=0,z=1}={}){ if(z<=0) return; const R=52; c.save(); c.globalAlpha=z; lueurPS(c,x0+L/2,y,L*.6,90,l);
    c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y-HB/2,L-R,HB,HB/2); c.fill(); c.stroke();
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.beginPath(); c.arc(x0+L-R,y,R,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(x0+L-R-14,y-14,11,0,7); c.fill(); c.restore(); }
  const finL=(c,x,ys,l)=>{ for(const y of ys) lueurPS(c,x-52,y,100,100,l); };
  const ROUGE=['#ff6b6b','#c92a2a'], BLEU=['#4dabf7','#1864ab'], VERT=['#69db7c','#2b8a3e'], JAUNE=['#ffd43b','#e67700'];
  /* le gros tambour, vu de face ; les deux baguettes posées dessus, contre le bord gauche */
  function tambour(c){ ombrePS(c,540,1000,380,24,.3); const x0=180, x1=900, yt=640, yb=990;
    c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=7; c.beginPath(); c.moveTo(x0,yt); c.lineTo(x0,yb-40); c.quadraticCurveTo(540,yb+40,x1,yb-40); c.lineTo(x1,yt); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fab005'; c.lineWidth=7; for(let k=0;k<7;k++){ const x=x0+20+k*((x1-x0-40)/6); c.beginPath(); c.moveTo(x,yt+30); c.lineTo(x+(x<540?50:-50),yb-60); c.stroke(); }
    c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.ellipse(540,yt,360,92,0,0,7); c.fill(); c.stroke(); }
  /* la table et la règle en bois (le départ) */
  const RX=140;
  function table(c){ ombrePS(c,560,1000,470,20,.3); c.fillStyle='#ffe8cc'; c.strokeStyle='#d9480f'; c.lineWidth=7; c.beginPath(); c.roundRect(60,420,980,520,18); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; for(const x of [110,990]){ c.fillRect(x-14,940,28,70); } }
  function regle(c,l=0){ if(l>0) haloPS(c,cc=>cc.roundRect(RX-48,438,56,484,12),l*.95,{ep:30}); c.fillStyle='#fcc419'; c.strokeStyle='#c99a06'; c.lineWidth=5; c.beginPath(); c.roundRect(RX-42,444,42,472,6); c.fill(); c.stroke();
    c.strokeStyle='#5c3a1e'; c.lineWidth=3; for(let y=460;y<910;y+=24){ c.beginPath(); c.moveTo(RX-(y%48?14:24),y); c.lineTo(RX,y); c.stroke(); } }
  const X0=RX+2, LB=760, LR=540, YR=540, YBL=680, YV=820;
  /* le jeu : le bord du lavabo, deux brosses à dents */
  function brosse(c,x0,y,L,co,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y-20,L,40,20); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let k=0;k<7;k++){ c.beginPath(); c.roundRect(x0+L-150+k*20,y-64,14,46,4); c.fill(); c.stroke(); } c.restore(); }
  function lavabo(c,l){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(60,430,1000,520,40); c.fill(); c.stroke();
    if(l>0) haloPS(c,cc=>cc.roundRect(RX-48,448,56,460,12),l*.95,{ep:30}); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(RX-42,454,42,448,10); c.fill(); c.stroke(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ lavabo(fond,luPS(T,tDepartJ-.3,tDepartJ+1.6)); brosse(fond,X0,600,520,['#4dabf7','#1864ab'],entreE(T,tBrosses-.7,tBrosses)); brosse(fond,X0,800,640,['#ff8787','#c92a2a'],entreE(T,tBrosses-.4,tBrosses+.3)); }
    else if(T>=q){ const enR=T>=r; table(fond); regle(fond,enR?luPS(T,tDepartR-.4,tBoutR-.4):0);
      if(enR) finL(fond,X0+LB,[YBL,YV],luPS(T,tBoutR-.2,tRouge-.5));
      baguette(fond,X0,YR,LR,ROUGE); baguette(fond,X0,YBL,LB,BLEU,{l:luPS(T,tBleue-.2,tLongQ+.4)*.7}); baguette(fond,X0,YV,LB,VERT,{l:enR?luPS(T,tVerte-.2,tBoutR-.6)*.7:0});
      if(enR){ haloPS(fond,cc=>cc.roundRect(X0+LR-6,YR-60,LB-LR+12,120,40),luPS(T,tRouge-.2),{pale:true,ep:30}); } }
    else { tambour(fond); const z=entreE(T,tBag-.7,tBag);
      for(const y of [570,704]) lueurPS(fond,292,y,70,70,luPS(T,tDepart0-.3,tBout0-.4)); finL(fond,820,[570,704],luPS(T,tBout0-.2,tLong0+1.2));
      fond.save(); fond.globalAlpha=z; baguette(fond,290,570,530,JAUNE); baguette(fond,290,704,530,JAUNE); /* 19/12 : 134 px d'écart, les boules ne se chevauchent plus */ fond.restore();
      if(T<acc+3.5) ceinturePS(fond,540,420,.8); }
    K.nuit(T); }

  miniPSv(tBout0+.4,'Même départ, même bout :<br>elles sont <span style="color:#d9480f">aussi longues</span> !',{y:214,fs:56,x:60,w:960});
  const f=K.film({ titre:'Le tambour', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tBag-.8&&T<tBag+.2?g.donne():(T>=tLong0-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?(T<tVerteQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tBoutR-.3&&T<tRouge-.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
