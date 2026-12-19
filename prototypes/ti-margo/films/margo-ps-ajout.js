/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 12 : « La cabane » (micro ps_pb_ajout), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§11). J'en ajoute un ; même si je ne les vois plus, je sais combien. Mot nouveau : dedans.
   Question : la cabane est fermée, combien de coussins dedans ? → la carte BLEUE, à gauche (trois doigts) ; la jaune en a deux. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['ajout']=function(outils){
  const DUR={'00-accroche':11.528,'01-question':11.493,'01b-reponse':11.279,'02-jeu':14.359};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tC=[m0('coussin',1),m0('coussin',2)], tDeux=m0('deux');
  const mq=m('01-question'), tC3=mq('coussin'), tFerme=mq('ferme'), tComb=mq('Combien');
  const mr=m('01b-reponse'), tOuvre=mr('ouvre'), tRD=mr('Deux'), tRE=mr('encore'), tRT=mr('trois'), tTd=mr('Trois'), tCarte=mr('carte');
  const mj=m('02-jeu'), tJD=mj('deux'), tJDrap=mj('drap'), tJA=mj('livre',1), tJC=mj('Combien'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,1100); g.addColorStop(0,'#fff0d4'); g.addColorStop(1,'#ffe3b3'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    c.fillStyle='rgba(255,255,255,.4)'; for(let x=20;x<1080;x+=110) c.fillRect(x,0,44,1080);
    /* une guirlande d'étoiles, en haut */
    c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(0,150); c.quadraticCurveTo(540,250,1080,150); c.stroke();
    for(let k=0;k<7;k++){ const u=(k+.5)/7, x=1080*u, y=150+2*(1-u)*u*100; c.fillStyle=['#ffd43b','#74c0fc','#ff8787'][k%3]; c.beginPath(); c.arc(x,y+18,16,0,7); c.fill(); }
    /* le tapis et le parquet */
    g=c.createLinearGradient(0,1080,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b97a3e'); c.fillStyle=g; c.fillRect(0,1080,1080,840);
    c.strokeStyle='rgba(120,70,30,.3)'; c.lineWidth=4; for(let y=1140;y<1920;y+=80){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.fillStyle='#f3d2a2'; c.fillRect(0,1070,1080,16); }

  /* LA CABANE : un drap sur deux chaises. Repère local : le sol à y = 0, le haut du drap à y = −580. ouv = l'entrée ouverte (1) ou fermée (0) */
  const DRAP='#9775fa', BORD='#5f3dc4';
  const arche=c=>{ c.moveTo(-230,0); c.lineTo(-230,-300); c.arc(0,-300,230,Math.PI,0); c.lineTo(230,0); c.closePath(); };
  function cabane(c,X,Y,s,ouv,dedans){ c.save(); c.translate(X,Y); c.scale(s,s); c.lineJoin='round';
    /* les dossiers des deux chaises, qui dépassent */
    c.fillStyle='#e8590c'; c.strokeStyle='#8a3a07'; c.lineWidth=7; for(const d of [-1,1]){ c.beginPath(); c.roundRect(d*360-18,-660,36,120,8); c.fill(); c.stroke(); }
    /* le drap */
    c.fillStyle=DRAP; c.strokeStyle=BORD; c.lineWidth=8; c.beginPath(); c.moveTo(-380,-580); c.lineTo(380,-580); c.quadraticCurveTo(420,-300,480,0); c.lineTo(-480,0); c.quadraticCurveTo(-420,-300,-380,-580); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.fillStyle='rgba(255,255,255,.28)'; for(let y=-560;y<0;y+=90) for(let x=-460+(y/90%2?45:0);x<480;x+=90){ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); } c.restore();
    c.strokeStyle='rgba(95,61,196,.4)'; c.lineWidth=6; for(const dx of [-300,300]){ c.beginPath(); c.moveTo(dx,-560); c.quadraticCurveTo(dx*1.2,-260,dx*1.3,-10); c.stroke(); }
    /* l'entrée : l'ombre du dedans, ce qu'il y a dedans, puis le pan du drap qui retombe */
    c.save(); c.beginPath(); arche(c); c.clip(); c.fillStyle='#3b2a58'; c.fillRect(-240,-540,480,540);
    dedans(c);
    if(ouv<1){ const h=540*(1-ouv); c.fillStyle=DRAP; c.fillRect(-240,-540,480,h); c.fillStyle='rgba(255,255,255,.28)';
      for(let y=-520;y<-540+h;y+=90) for(let x=-220;x<240;x+=90){ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); }
      c.strokeStyle=BORD; c.lineWidth=8; c.beginPath(); c.moveTo(-240,-540+h); c.lineTo(240,-540+h); c.stroke(); } c.restore();
    c.strokeStyle=BORD; c.lineWidth=8; c.beginPath(); arche(c); c.stroke();
    c.restore(); }
  /* les trois coussins dans la cabane (repère local), puis leur pile d'attente, en bas à droite */
  const COUL=['#ff6b6b','#ffd43b','#69db7c'], DANS=[[-105,-70],[105,-70],[0,-200]], WCo=190;
  const PILE=[[955,1330],[955,1470],[955,1610]];
  const CAB=[540,1010,1], CABQ=[540,660,.66];
  const loc=([X,Y,s],[dx,dy])=>[X+dx*s,Y+dy*s];

  /* les deux grandes cartes à main */
  const CB=[240,900,'#74c0fc','#1864ab',3], CJ=[840,900,'#ffe066','#c99a06',2], WC=300, HC=430;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.3, hx=x+46, hy=y+HC/2-70, B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,58,58,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }

  /* le jeu : deux gros livres sous un drap, un troisième qui s'y glisse */
  function jeuPS(c,T){ const zL=entreE(T,tJD-.6,tJD), zD=entreE(T,tJDrap-.5,tJDrap+.5), u3=entreE(T,tJA-.3,tJA+.9), lC=luPS(T,tJC-.2);
    if(zL>0){ c.save(); c.globalAlpha=zL; livreMA(c,400,860,1.7,'#e03131'); livreMA(c,650,860,1.7,'#1c7ed6'); c.restore(); }
    if(u3<1){ const x=985-305*douxE(u3); c.save(); c.globalAlpha=1-Math.max(0,u3-.7)/.3; livreMA(c,x,860,1.6,'#2f9e44'); c.restore(); }
    if(zD>0){ const k=douxE(zD), yT=560+(1-k)*-260; lueurPS(c,530,800,360,260,lC); c.save(); c.globalAlpha=Math.min(1,zD*1.5); c.fillStyle='#f8f0fc'; c.strokeStyle='#9c36b5'; c.lineWidth=8; c.lineJoin='round';
      c.beginPath(); c.moveTo(200,1000); c.quadraticCurveTo(240,yT+30,420,yT); c.quadraticCurveTo(530,yT-20,660,yT); c.quadraticCurveTo(840,yT+30,860,1000); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='rgba(156,54,181,.25)'; for(let x=240;x<840;x+=80){ c.beginPath(); c.arc(x,(yT+1000)/2+40,12,0,7); c.fill(); } c.restore(); }
    ombrePS(c,530,1006,380,20,.25); }

  function dessiner(T){ K.debut();
    if(T>=jeu) jeuPS(fond,T);
    else if(T>=q){ const enR=T>=r, ouv=enR?entreE(T,tOuvre-.1,tOuvre+.8):1-entreE(T,tFerme-.1,tFerme+.8);
      const u3=entreE(T,tC3-.7,tC3+.2), C=T<tComb-.4?CAB:CABQ, zc=entreE(T,tComb-.4,tComb+.4);
      const lD=i=>enR?Math.max(i<2?luPS(T,tRD-.1,tRE-.4):luPS(T,tRE-.1,tRT-.4),luPS(T,tRT-.1)):(i===2?luPS(T,tC3-.1,tC3+1.1):0);
      /* la cabane rapetisse un peu pour laisser la place aux cartes */
      const v=entreE(T,tComb-.5,tComb+.3), X=540, Y=CAB[1]+(CABQ[1]-CAB[1])*douxE(v), s=1+(CABQ[2]-1)*douxE(v);
      haloPS(fond,carteTrace(CB[0],CB[1]),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(CJ[0],CJ[1]),enR?luPS(T,tCarte+.2):0,{pale:true});
      cabane(fond,X,Y,s,ouv,c=>DANS.forEach(([dx,dy],i)=>{ if(i<2||u3>=1) coussinMA(c,dx,dy,WCo,COUL[i],{lueur:lD(i)}); }));
      if(u3<1){ const [x0,y0]=PILE[2], [x1,y1]=loc([X,Y,s],DANS[2]), w=douxE(u3); coussinMA(fond,x0+(x1-x0)*w,y0+(y1-y0)*w-260*Math.sin(Math.PI*w),WCo+10*(1-w),COUL[2]); }
      cartePS(fond,CB,zc,enR?[0,1,2].map(i=>luPS(T,tTd-.1+.25*i)):[]); cartePS(fond,CJ,zc); }
    else { const uI=i=>entreE(T,tC[i]-.7,tC[i]+.2), lD=i=>Math.max(luPS(T,tC[i]-.1,tC[i]+1.1),luPS(T,tDeux-.1));
      cabane(fond,...CAB,1,c=>[0,1].forEach(i=>{ if(uI(i)>=1) coussinMA(c,...DANS[i],WCo,COUL[i],{lueur:lD(i)}); }));
      [0,1,2].forEach(i=>{ const u=uI(i); if(i<2&&u>=1) return; const [x0,y0]=PILE[i];
        if(i===2||u<=0) coussinMA(fond,x0,y0,WCo+10,COUL[i]);
        else { const [x1,y1]=loc(CAB,DANS[i]), w=douxE(u); coussinMA(fond,x0+(x1-x0)*w,y0+(y1-y0)*w-260*Math.sin(Math.PI*w),WCo+10*(1-w),COUL[i]); } });
      if(T<acc+3.5) ceinturePS(fond,880,280,.75); }
    K.nuit(T); }

  miniPSv(tRT+.6,'Deux, et encore un :<br>ça fait <span style="color:#1864ab">trois</span> !',{y:214,fs:60,x:90,w:900});
  const f=K.film({ titre:'La cabane', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(430,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) [tC[0],tC[1]].some(t=>T>=t-.7&&T<t+.3)?g.donne():(T>=tDeux-.2?g.fier():g.regarde());
      else if(T<r) T<tFerme+.8?(T>=tC3-.7&&T<tC3+.3?g.donne():g.regarde()):(T<K.fin('01-question')?(T<tComb?g.montre():g.ouvre()):g.ecoute());
      else if(T<jeu) T>=tCarte-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
