/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 17 : « Les couvercles » (micro ps_forme_trou), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§16). Chaque boîte a son couvercle : je regarde la forme.
   Le plan de travail après le repas, vu d'en haut. Question : quel couvercle ferme la boîte carrée ?
   → le couvercle ORANGE, à droite (un peu tourné) ; le vert est rond : posé dessus, on voit les coins de la boîte. 12 s de silence.
   ============================================================ */
FILMS['forme-trou']=function(outils){
  const DUR={'00-accroche':13.312,'01-question':11.819,'01b-reponse':14.294,'02-jeu':10.752};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tBoites=m0('boites'), tRonde=m0('ronde'), tRond=m0('rond'), tClac0=m0('Clac'), tFerme0=m0('ferme',2);
  const mq=m('01-question'), tBoiteQ=mq('boite'), tFermeQ=mq('ferme'), tVertQ=mq('vert'), tOrQ=mq("l'orange");
  const mr=m('01b-reponse'), tOrR=mr('orange'), tTourne=mr('tourne'), tClac=mr('Clac'), tFermeR=mr('ferme'), tCouv2=mr('couvercle',2), tVertR=mr('vert'), tFormeR=mr('forme');
  const mj=m('02-jeu'), tCherche=mj('cherche'), tCouvJ=mj('couvercle'), tCass=mj('casserole'), tBye=mj('bientot');

  function decor(c){ /* le mur carrelé, en haut */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1080,215); c.strokeStyle='#a5d8ff'; c.lineWidth=4;
    for(let x=0;x<=1080;x+=90){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,215); c.stroke(); } for(let y=0;y<215;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    /* le plan de travail, vu d'en haut */
    c.fillStyle='#f1f3f5'; c.fillRect(0,215,1080,800);
    c.fillStyle='rgba(134,142,150,.25)'; for(let k=0;k<260;k++){ const x=(k*397)%1080, y=215+(k*233)%795; c.beginPath(); c.arc(x,y,2+(k%3),0,7); c.fill(); }
    c.fillStyle='#ced4da'; c.fillRect(0,1000,1080,16);
    /* un torchon à carreaux, dans un coin */
    c.fillStyle='#fff'; c.fillRect(890,240,170,120); c.fillStyle='rgba(224,49,49,.45)'; for(let x=890;x<1060;x+=34) c.fillRect(x,240,17,120); for(let y=240;y<360;y+=30) c.fillRect(890,y,170,15);
    /* le sol de la cuisine */
    const g=c.createLinearGradient(0,1016,0,1920); g.addColorStop(0,'#e9c48f'); g.addColorStop(1,'#c9905a'); c.fillStyle=g; c.fillRect(0,1016,1080,904);
    c.strokeStyle='rgba(120,75,30,.22)'; c.lineWidth=4; for(let y=1080;y<1920;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }

  function trace(c,f,x,y,a,t){ c.save(); c.translate(x,y); c.rotate(a); if(f==='rond') c.arc(0,0,t,0,7); else c.roundRect(-t,-t,2*t,2*t,t*.16); c.restore(); }
  const P=(c,f,x,y,a,t)=>{ c.beginPath(); trace(c,f,x,y,a,t); };
  /* une boîte ouverte, vue d'en haut ; t = la demi-taille ; dedans = les restes du repas */
  function boite(c,f,[x,y],t,dedans,l=0){ if(l>0) haloPS(c,cc=>trace(cc,f,x,y,0,t+24),l*.95);
    ombrePS(c,x+10,y+16,t*1.15,t*1.15,.18); P(c,f,x,y,0,t+12); c.fillStyle='#dee2e6'; c.fill(); c.strokeStyle='#868e96'; c.lineWidth=6; c.stroke();
    P(c,f,x,y,0,t-8); c.fillStyle='#f8f9fa'; c.fill(); c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.12)'; c.lineWidth=18; P(c,f,x+5,y+7,0,t-8); c.stroke();
    c.fillStyle=dedans; for(let k=0;k<26;k++){ const a=k*2.4, rr=(t-30)*Math.sqrt((k+.5)/26); c.beginPath(); c.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,9,0,7); c.fill(); } c.restore(); }
  /* un couvercle, un peu plus grand que sa boîte ; a = l'angle */
  function couvercle(c,f,[x,y],a,t,co,{l=0,pale=false,leve=false}={}){ if(l>0) haloPS(c,cc=>trace(cc,f,x,y,a,t+26),l*.95,{pale});
    if(leve){ c.save(); c.fillStyle='rgba(40,40,40,.2)'; P(c,f,x+16,y+22,a,t+16); c.fill(); c.restore(); }
    P(c,f,x,y,a,t+16); c.fillStyle=co[0]; c.fill(); c.strokeStyle=co[1]; c.lineWidth=7; c.lineJoin='round'; c.stroke();
    c.lineWidth=5; P(c,f,x,y,a,t-6); c.stroke(); c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=co[1]; c.beginPath(); c.roundRect(-36,-12,72,24,12); c.fill();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-t*.4,-t*.5,t*.22,t*.08,-.5,0,7); c.fill(); c.restore(); }
  const lerp3=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return a.map((x,i)=>x+(b[i]-x)*v); };
  const BLEU=['#74c0fc','#1864ab'], VERT=['#69db7c','#2b8a3e'], ORANGE=['#ffa94d','#d9480f'], GRIS=['#adb5bd','#495057'];
  const BQ=[540,400], TQ=150, LV=[270,795], LO=[810,795];

  /* la casserole vue d'en haut, et son couvercle */
  function casserole(c,[x,y],R){ c.save(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+R-6,y-24,300,48,24); c.fill();
    ombrePS(c,x+10,y+16,R*1.15,R*1.15,.2); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.fillStyle='#e9ecef'; c.beginPath(); c.arc(x,y,R-22,0,7); c.fill(); c.restore(); }
  function couvCasserole(c,[x,y],R,l){ if(l>0) haloPS(c,cc=>cc.arc(x,y,R+16,0,7),l*.95); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.lineWidth=5; c.beginPath(); c.arc(x,y,R*.7,0,7); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-R*.4,y-R*.45,R*.2,R*.07,-.6,0,7); c.fill(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const zC=entreE(T,tCherche-.7,tCherche), u=entreE(T,tCass-.4,tCass+.7), l=luPS(T,tCouvJ-.2,tBye-.4);
      fond.save(); fond.globalAlpha=zC; casserole(fond,[380,480],180); couvCasserole(fond,lerp3([760,800],[380,480],u),176,l); fond.restore(); }
    else if(T>=q){ const enR=T>=r;
      const rot=enR?douxE(entreE(T,tTourne-.1,tTourne+.9)):0;
      const uO=enR?entreE(T,tTourne+.9,tClac)*(1-entreE(T,tCouv2-.7,tCouv2+.1)):0, uV=enR?entreE(T,tCouv2-.1,tVertR+.4):0;
      boite(fond,'carre',BQ,TQ,'#69db7c',luPS(T,tBoiteQ-.2,tFermeQ+1)*.8);
      const pV=lerp3(LV,BQ,uV), pO=lerp3(LO,BQ,uO);
      const lO=enR?luPS(T,tOrR-.2,tCouv2-.8):0, lV=enR?luPS(T,tVertR-.1):0;
      const vertDessus=uV>uO;
      const dO=()=>couvercle(fond,'carre',pO,.38*(1-rot),TQ,ORANGE,{l:lO,leve:uO>0&&uO<1}), dV=()=>couvercle(fond,'rond',pV,0,TQ,VERT,{l:lV,pale:true,leve:uV>0&&uV<1});
      if(vertDessus){ dO(); dV(); } else { dV(); dO(); } }
    else { const zB=entreE(T,tBoites-.7,tBoites), u=entreE(T,tRond-.5,tClac0-.15), lF=luPS(T,tClac0-.1,tFerme0+1.2), lB=luPS(T,tRonde-.2,tRonde+1.2);
      fond.save(); fond.globalAlpha=zB; boite(fond,'rond',[330,600],160,'#ffe066',lB); couvercle(fond,'rond',lerp3([780,640],[330,600],u),0,160,BLEU,{l:Math.max(lF,luPS(T,tRond-.2,tRond+.6)),leve:u>0&&u<1}); fond.restore();
      if(T<acc+3.5) ceinturePS(fond,540,560,.8); }
    K.nuit(T); }

  miniPSv(tFerme0+.3,'Le bon couvercle :<br>la même <span style="color:#d9480f">forme</span> !',{y:214,fs:58,x:140,w:800});
  const f=K.film({ titre:'Les couvercles', cuts:[q,jeu],
    jouer(P_,T,cam){ const g=gestesPS(P_,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tRond-.6&&T<tClac0?g.donne():(T>=tClac0?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?(T<tOrQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) (T>=tTourne-.3&&T<tClac)||(T>=tCouv2-.6&&T<tVertR+.4)?g.donne():(T>=tClac&&T<tCouv2-.6?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
