/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 03 : « Les chaussettes sur le fil » (micro ps_comparer_plus_moins), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§8). Aucun nombre n'est dit : on compare d'un coup d'œil.
   Question : où est-ce qu'il y a plus de chaussettes ? → le fil JAUNE, en haut (six) ; le vert, en bas, deux. 12 s de silence.
   Toutes les chaussettes ont la même taille et le même écart : seul le nombre change.
   ============================================================ */
FILMS['plus']=function(outils){
  const DUR={'00-accroche':7.136,'01-question':10.8,'01b-reponse':12.518,'02-jeu':12.447};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tLinge=m0('linge'), tBeauc=m0('chaussettes');
  const mq=m('01-question'), tJq=mq('jaune'), tVq=mq('vert');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tPlus=mr('plus'), tVert=mr('vert'), tPas=mr('pas');
  const mj=m('02-jeu'), tTas=mj('tas'), tPlusJ=mj('plus'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,1150); g.addColorStop(0,'#9fd3f2'); g.addColorStop(1,'#e3f4fc'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    nuagePS(c,250,300,1.1,'#f6fbfe'); nuagePS(c,860,260,.9,'#eef7fc');
    /* le mur de la maison, à droite, pâle ; le sol du balcon ; la rambarde */
    c.fillStyle='#ffe8cc'; c.fillRect(0,1060,1080,140);
    g=c.createLinearGradient(0,1200,0,1920); g.addColorStop(0,'#e6d3b3'); g.addColorStop(1,'#cdb38c'); c.fillStyle=g; c.fillRect(0,1200,1080,720);
    c.strokeStyle='rgba(140,110,70,.35)'; c.lineWidth=4; for(let y=1290;y<1920;y+=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(-10,1040,1100,26,10); c.fill(); c.stroke();
    for(let x=30;x<1080;x+=90){ c.beginPath(); c.roundRect(x,1066,18,134,6); c.fill(); c.stroke(); } }

  /* une chaussette, la même pour toutes : (x, y) = le haut du revers ; s = 1,1 (≈ 140 px de large, 190 de haut) */
  const SC=1.1;
  function chaussettePS(c,x,y,coul,bord,l,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(SC,SC); if(l>0) lueurPS(c,-30,80,110,130,l);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); c.moveTo(-30,0); c.lineTo(30,0); c.lineTo(30,120); c.quadraticCurveTo(30,170,-20,170); c.lineTo(-70,170); c.quadraticCurveTo(-95,140,-60,120); c.lineTo(-30,110); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle=bord; c.beginPath(); c.rect(-30,0,60,26); c.fill(); c.stroke(); c.restore(); }
  /* une pince à linge en bois */
  function pince(c,x,y){ c.fillStyle='#e9c46a'; c.strokeStyle='#a07a2c'; c.lineWidth=4; c.beginPath(); c.roundRect(x-9,y-26,18,52,5); c.fill(); c.stroke(); }
  const COUL=[['#ff8787','#c92a2a'],['#74c0fc','#1864ab'],['#ffd43b','#c99a06'],['#b197fc','#6741d9'],['#8ce99a','#2b8a3e'],['#ffa8a8','#e03131']];
  /* le fil : deux poteaux, une corde de couleur ; n chaussettes, toujours au même écart */
  const XS=i=>188+155*i, YJ=470, YV=790;
  function fil(c,y,coul,n,l,lc,z){ c.save(); c.globalAlpha=z;
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; for(const x of [40,1040]){ c.beginPath(); c.roundRect(x-12,y-30,24,60,8); c.fill(); c.stroke(); }
    c.strokeStyle=coul; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(40,y); c.quadraticCurveTo(540,y+24,1040,y); c.stroke();
    for(let i=0;i<n;i++){ const x=XS(i), yy=y+24*(1-((x-540)/500)**2); chaussettePS(c,x,yy+4,...COUL[i],Math.max(l,lc[i]||0)); pince(c,x,yy); }
    c.restore(); }
  const ZJ=c=>c.roundRect(28,YJ-50,1024,280,40), ZV=c=>c.roundRect(28,YV-50,1024,280,40);
  /* le grand panier à linge */
  function panier(c,x,yBas,l){ lueurPS(c,x,yBas-260,380,260,l); ombrePS(c,x,yBas,330,30,.25); c.lineJoin='round';
    const P=[[-200,-330,.3,0],[-120,-400,-.3,1],[30,-420,.25,2],[170,-380,-.5,3],[260,-320,.8,4],[-60,-350,1.4,5],[110,-340,-1.2,1]];
    P.forEach(([dx,dy,a,i])=>chaussettePS(c,x+dx,yBas+dy,...COUL[i],0,a));
    c.fillStyle='#f4d6a0'; c.strokeStyle='#a87a3a'; c.lineWidth=8; c.beginPath(); c.moveTo(x-330,yBas-330); c.lineTo(x+330,yBas-330); c.lineTo(x+270,yBas); c.lineTo(x-270,yBas); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(168,122,58,.55)'; c.lineWidth=6; for(let k=1;k<4;k++){ const yy=yBas-330+k*82; c.beginPath(); c.moveTo(x-330+k*15,yy); c.lineTo(x+330-k*15,yy); c.stroke(); }
    c.strokeStyle='#a87a3a'; c.lineWidth=8; c.beginPath(); c.roundRect(x-360,yBas-350,720,40,16); c.stroke(); }
  /* un tas de chaussettes posées à plat */
  function tas(c,x,yBas,n,z,l){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z*1.6); const k=douxE(Math.min(1,z)); c.translate(0,-100*(1-k));
    lueurPS(c,x,yBas-120,n>3?330:200,180,l); ombrePS(c,x,yBas,n>3?300:170,26,.25);
    const PL=n>3?[[-190,0,1.5],[-20,0,1.4],[150,0,1.6],[-110,-110,1.3],[70,-110,1.5],[-20,-210,1.4]]:[[-80,0,1.5],[70,0,1.6]];
    PL.forEach(([dx,dy,a],i)=>chaussettePS(c,x+dx*.85,yBas-150+dy,...COUL[i%6],0,a)); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const lg=luPS(T,tPlusJ-.2); fond.fillStyle='#c98b5a'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=7; for(const x of [110,950]){ fond.beginPath(); fond.roundRect(x,1000,26,150,6); fond.fill(); fond.stroke(); } fond.beginPath(); fond.roundRect(60,975,960,34,10); fond.fill(); fond.stroke(); tas(fond,400,1050,6,entreE(T,tTas-.9,tTas-.2),lg); tas(fond,870,1050,2,entreE(T,tTas-.5,tTas+.2),0); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8);
      const lJ=enR?Math.max(luPS(T,tJaune-.1,tVert-.3),luPS(T,tPlus-.1,tVert-.3)):0, lV=enR?luPS(T,tVert-.1):0;
      haloPS(fond,ZJ,lJ,{ep:36}); haloPS(fond,ZV,lV,{pale:true});
      fil(fond,YJ,'#fcc419',6,0,[],z); fil(fond,YV,'#51cf66',2,0,[],z); }
    else { const u=douxE(entreE(T,acc+.3,acc+1.3));
      fond.save(); fond.translate(0,120*(1-u)); fond.globalAlpha=u; panier(fond,540,980,luPS(T,tBeauc-.1,tBeauc+1.8)); fond.restore();
      if(T<acc+3.5) ceinturePS(fond,900,300,.8); }
    K.nuit(T); }

  miniPSv(r+tPlus-r+.5,'Beaucoup, pas beaucoup :<br>où y en a-t-il <span style="color:#d9480f">plus</span> ?',{y:215,fs:66});
  const f=K.film({ titre:'Les chaussettes sur le fil', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tBeauc-.3?g.fier():g.ouvre();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tPlus-.2&&T<tVert?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
