/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 21 : « Les trois livres » (micro ps_longueur_escalier), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§20). Le petit, le moyen, le grand : ça monte comme un escalier.
   La bibliothèque des enfants ; des livres sans rien d'écrit. Question : où est-ce que ça monte comme un escalier ?
   → l'étagère JAUNE, à droite (petit, moyen, grand) ; sur la bleue, à gauche : moyen, petit, grand. 12 s de silence.
   ============================================================ */
FILMS['longueur-escalier']=function(outils){
  const DUR={'00-accroche':12.303,'01-question':11.097,'01b-reponse':13.879,'02-jeu':14.017};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tLivres=m0('livres'), tPetit0=m0('petit'), tMoyen0=m0('moyen'), tGrand0=m0('grand'), tMonte0=m0('monte'), tEsc0=m0('escalier');
  const mq=m('01-question'), tEscQ=mq('escalier'), tBleueQ=mq('bleue'), tJauneQ=mq('jaune');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tPetit=mr('petit'), tMoyen=mr('moyen'), tGrand=mr('grand'), tMonte=mr('monte'), tBleue=mr('bleue'), tDesc=mr('descend'), tRemonte=mr('remonte');
  const mj=m('02-jeu'), tLivresJ=mj('livres'), tPetitJ=mj('petit'), tMoyJ=mj('moyen'), tGrJ=mj('grand'), tBye=mj('bientot');

  function decor(c){ /* le mur de la bibliothèque, des étagères pleines tout en haut */
    c.fillStyle='#fff9db'; c.fillRect(0,0,1080,1010);
    c.fillStyle='#c98a4b'; c.fillRect(0,236,1080,18);
    const cols=['#ff8787','#74c0fc','#8ce99a','#ffd43b','#b197fc','#ffa94d'];
    for(let x=20,k=0;x<1060;k++){ const w=34+(k*13)%26, h=110+(k*29)%60; c.fillStyle=cols[k%6]; c.fillRect(x,236-h,w,h); x+=w+4; }
    /* des coussins par terre, sous la fenêtre ronde */
    c.fillStyle='#d0ebff'; c.strokeStyle='#a0703f'; c.lineWidth=12; c.beginPath(); c.arc(540,380,70,0,7); c.fill(); c.stroke();
    /* le tapis */
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#ffc9c9'); g.addColorStop(1,'#ffa8a8'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.fillStyle='rgba(255,255,255,.35)'; for(let y=1060;y<1920;y+=120) for(let x=(y%240)?40:100;x<1080;x+=120){ c.beginPath(); c.arc(x,y,16,0,7); c.fill(); }
    c.fillStyle='#e8590c'; c.fillRect(0,1002,1080,12); }

  /* un gros livre debout, vu de face (sans rien d'écrit) : milieu x, bas yb, hauteur H, largeur W */
  function livre(c,x,yb,H,W,co,l=0){ lueurPS(c,x,yb-H/2,W*.8,H*.6,l); c.save(); c.lineJoin='round'; c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6;
    c.beginPath(); c.roundRect(x-W/2,yb-H,W,H,10); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x-W/2+4,yb-H+4,18,H-8);
    c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(x+8,yb-H*.55,Math.min(W,H)*.18,0,7); c.fill(); c.fillStyle=co[1]; c.beginPath(); c.arc(x+8,yb-H*.55,Math.min(W,H)*.08,0,7); c.fill(); c.restore(); }
  /* le trait doré (ou pâle) qui suit les hauts : tops = [[xa, xb, y], …], n marches */
  function trait(c,tops,n,l,pale=false){ if(l<=0||n<=0) return; const k=Math.min(tops.length,Math.ceil(n));
    haloPS(c,cc=>{ tops.slice(0,k).forEach(([xa,xb,y],i)=>{ if(i===0) cc.moveTo(xa,y); else cc.lineTo(xa,y); cc.lineTo(xb,y); }); },l,{pale,ep:20}); }
  const BL=['#4dabf7','#1864ab'], RO=['#ff6b6b','#c92a2a'], VE=['#69db7c','#2b8a3e'];
  const tops=(xs,hs,yb,W)=>xs.map((x,i)=>[x-W/2-6,x+W/2+6,yb-hs[i]-12]);
  /* une étagère basse de couleur */
  function etagere(c,x0,x1,co,l=0,pale=false){ if(l>0) haloPS(c,cc=>cc.roundRect(x0-6,928,x1-x0+12,48,16),l*.9,{pale,ep:24}); ombrePS(c,(x0+x1)/2,1000,(x1-x0)*.5,14,.3);
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.beginPath(); c.roundRect(x0,934,x1-x0,36,10); c.fill(); c.stroke(); c.fillRect(x0+14,970,22,32); c.fillRect(x1-36,970,22,32); }

  /* l'accroche : la table, trois livres */
  const XA=[340,540,740], HA=[230,340,460], WA=150, YT=900;
  /* la question : deux étagères ; bleue = moyen, petit, grand ; jaune = petit, moyen, grand */
  const HQ=[190,290,400], WQ=130, XBq=[105,250,395], XJq=[685,830,975], YQ=934;
  const HBq=[HQ[1],HQ[0],HQ[2]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ const ts=[tPetitJ,tMoyJ,tGrJ]; fond.save(); fond.fillStyle='#c98a4b'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(90,YT,900,34,8); fond.fill(); fond.stroke(); fond.restore();
      XA.forEach((x,i)=>{ fond.save(); fond.globalAlpha=entreE(T,tLivresJ-.7+i*.2,tLivresJ+i*.2); livre(fond,x,YT,HA[i],WA,[VE,RO,BL][i],luPS(T,ts[i]-.2,ts[i]+1.2)); fond.restore(); }); }
    else if(T>=q){ const enR=T>=r;
      etagere(fond,40,460,BL,enR?luPS(T,tBleue-.2):0,true); etagere(fond,620,1040,['#ffd43b','#e67700'],enR?luPS(T,tJaune-.2,tPetit-.4):0);
      XBq.forEach((x,i)=>livre(fond,x,YQ,HBq[i],WQ,[RO,BL,VE][i])); XJq.forEach((x,i)=>livre(fond,x,YQ,HQ[i],WQ,[BL,RO,VE][i]));
      if(enR){ const n=T<tPetit-.2?0:T<tMoyen-.2?1:T<tGrand-.2?2:3; trait(fond,tops(XJq,HQ,YQ,WQ),n,luPS(T,tPetit-.3,tBleue-.4));
        const nb=T<tDesc-.4?0:T<tRemonte-.3?2:3; trait(fond,tops(XBq,HBq,YQ,WQ),nb,luPS(T,tDesc-.4),true); } }
    else { fond.save(); fond.fillStyle='#c98a4b'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(90,YT,900,34,8); fond.fill(); fond.stroke(); fond.restore();
      const ts=[tPetit0,tMoyen0,tGrand0];
      XA.forEach((x,i)=>{ const u=entreE(T,ts[i]-.8,ts[i]); if(u<=0) return; fond.save(); fond.globalAlpha=Math.min(1,u*2); livre(fond,x,YT-(1-douxE(u))*120,HA[i],WA,[VE,RO,BL][i],luPS(T,ts[i]-.1,ts[i]+1.1)); fond.restore(); });
      const n=T<tMonte0-.4?0:Math.min(3,1+Math.floor((T-tMonte0+.4)/.35)); trait(fond,tops(XA,HA,YT,WA),n,luPS(T,tMonte0-.4));
      if(T<acc+3.5) ceinturePS(fond,540,640,.8); }
    K.nuit(T); }

  miniPSv(tEsc0+.4,'Le petit, le moyen, le grand :<br>ça monte comme un <span style="color:#d9480f">escalier</span> !',{y:214,fs:50,x:60,w:960});
  const f=K.film({ titre:'Les trois livres', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) [tPetit0,tMoyen0,tGrand0].some(t=>T>=t-.8&&T<t+.2)?g.donne():(T>=tMonte0-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?(T<tJauneQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tPetit-.3&&T<tBleue-.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
