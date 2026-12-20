/* MOYENNE SECTION 29 « Le réparateur de vélos » (ms_pb_groupement), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §4.
   Quand il y en a deux à chaque fois, je compte tout : deux, et encore deux, et encore deux. L'atelier de Sam ; trois vélos, deux roues chacun ;
   les roues brillent une à une, la carte de la main lève ses doigts (une main et un doigt pour six).
   Question : deux trottinettes ; cartes à points VERTE (4) à gauche, orange (3) au milieu, violette (2) à droite → la verte. 12 s de silence. */
FILMS['pb-groupement']=function(){
  const YG=930, R=82, BX=[826,1250,1674], BC=['#e03131','#1c7ed6','#f59f00'];
  const PSAM=[1805], PPOMPE=[1676,450], TG=650, R2=72, TX=[880,1360], TC=['#7048e8','#2f9e44'], CX=[800,1240,1680], CY=842, CS=225;
  const K=kitMS({'00-accroche':10.845,'01-un-velo':9.112,'02-trois-velos':16.119,'03-question':12.607,'03b-reponse':17.269,'04-jeu':16.131},
    {atelier:decorAtelier,atelierQ:decorAtelierQ,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,un,trois]=K.t;
  const m0=K.m('00-accroche'), tSam0=m0('sam'), tGonfler=m0('gonfler'), tCombien0=m0('combien');
  const m1=K.m('01-un-velo'), tVelo1=m1('velo',1), tUne1=m1('une',1), tUne2=m1('une',2), tChaque1=m1('chaque'), tDeux1=m1('deux');
  const m2=K.m('02-trois-velos'), tV1=m2('un',1), tD1=m2('deux',1), tV2=m2('encore',1), tD2=m2('deux',2), tQuatre2=m2('quatre'), tV3=m2('encore',2), tD3=m2('deux',3), tSix2=m2('six',1), tTrois2=m2('trois'), tSix2b=m2('six',2);
  const mq=K.m('03-question'), tTrottQ=mq('trottinettes'), tChaqueQ=mq('chaque'), tDeuxQ=mq('deux',2), tCombienQ=mq('combien'), tCarteQ=mq('carte');
  const mr=K.m('03b-reponse'), tT1=mr('une'), tDR1=mr('deux',1), tT2=mr('encore'), tDR2=mr('deux',2), tQuatreR=mr('quatre'), tVerte=mr('verte'), tPsch=mr('pschitt',1), tPsch2=mr('pschitt',2), tGonfle=mr('gonfle');
  const mj=K.m('04-jeu'), tChauss=mj('chaussures',1), tPers=mj('personnes'), tDeuxJ=mj('deux',2), tCombienJ=mj('combien'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function mur(c,vitre=true){ c.fillStyle='#dbe8ef'; c.fillRect(0,0,1920,940); c.fillStyle='rgba(255,255,255,.35)'; for(let x=0;x<1920;x+=140) c.fillRect(x,0,60,940);
    if(!vitre) return;
    /* la grande vitrine de l'atelier */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#5c7080'; c.lineWidth=8; c.beginPath(); c.roundRect(700,90,560,330,16); c.fill(); c.stroke();
    c.beginPath(); c.rect(722,112,516,286); c.clip(); c.fillStyle='#bfe6fb'; c.fillRect(700,90,560,330); nuageMS(c,1000,200,.8); c.fillStyle='#8fd07f'; c.beginPath(); c.ellipse(900,398,260,70,0,Math.PI,0); c.fill(); c.restore();
    c.fillStyle='#5c7080'; c.fillRect(976,90,8,330); }
  function comptoir(c,x0,y=560){ c.save(); c.fillStyle='#e8c99c'; c.strokeStyle='#9c6b3a'; c.lineWidth=7; c.beginPath(); c.roundRect(x0,y,1960-x0,40,8); c.fill(); c.stroke();
    c.fillStyle='#dcb886'; c.beginPath(); c.roundRect(x0+20,y+40,1920-x0,900-y,4); c.fill(); c.stroke(); c.restore(); }
  function decorAtelier(c){ mur(c); comptoir(c,1430); plancherMS(c,940,'#b7bcc2','#8d949b'); }
  function decorAtelierQ(c){ mur(c,false); comptoir(c,1720,640); plancherMS(c,940,'#b7bcc2','#8d949b'); etagere(c); }
  /* l'étagère de l'atelier : les trottinettes et la pompe y sont posées (relecture 4 : plus rien en l'air) */
  function etagere(c){ c.save(); c.fillStyle='#c8a27a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6;
    for(const x of [610,990,1430]){ c.beginPath(); c.moveTo(x,TG+22); c.lineTo(x+60,TG+22); c.lineTo(x,TG+62); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#e0b98a'; c.beginPath(); c.roundRect(600,TG,1124,24,6); c.fill(); c.stroke(); c.restore(); }
  function decorMaison(c){ chambreMS(c,{sol:700,fenetre:[1250,150,420,300]}); }

  /* Sam, le réparateur : un buste derrière le comptoir, la casquette */
  function sam(c,x,s=.78,yb=600){ personneMS(c,x,yb,s,{coul:'#1971c2',peau:'#c68642',chev:'#212529',coupe:'court'});
    c.save(); c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.beginPath(); c.arc(x,yb-330*s,92*s,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-10*s,yb-340*s,130*s,24*s,10*s); c.fill(); c.stroke(); c.restore(); }
  /* la pompe à vélo, debout : (x, yBas) le pied */
  function pompe(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=5;
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(-46,-14,92,14,5); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-16,-190,32,178,10); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.fillRect(-4,-236,8,48); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-46,-248,92,18,8); c.fill(); c.restore(); }

  /* ---------- une roue, un vélo de profil, une trottinette ---------- */
  function roue(c,x,y,rr,l){ if(l>0){ lueurMS(c,x,y,rr*1.5,rr*1.5,l); haloMS(c,cc=>cc.arc(x,y,rr+4,0,7),l*.9,{ep:16}); }
    c.save(); c.strokeStyle='#212529'; c.lineWidth=rr*.2; c.beginPath(); c.arc(x,y,rr-rr*.1,0,7); c.stroke();
    c.strokeStyle='#ced4da'; c.lineWidth=3; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*rr*.78,y+Math.sin(a)*rr*.78); c.stroke(); }
    c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.arc(x,y,rr*.8,0,7); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,rr*.13,0,7); c.fill(); c.restore(); }
  function velo(c,x,coul,{l=0,lr=[0,0]}={}){ const yH=YG-R, xr=x-112, xf=x+112;
    if(l>0) lueurMS(c,x,yH-50,280,200,l*.75);
    roue(c,xr,yH,R,lr[0]); roue(c,xf,yH,R,lr[1]);
    c.save(); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=coul; c.lineWidth=15;
    c.beginPath(); c.moveTo(xr,yH); c.lineTo(x-8,yH); c.lineTo(x-48,yH-122); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(x-48,yH-122); c.lineTo(x+70,yH-128); c.lineTo(x-8,yH); c.stroke();
    c.beginPath(); c.moveTo(x+70,yH-128); c.lineTo(xf,yH); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(x-48,yH-122); c.lineTo(x-56,yH-150); c.moveTo(x+70,yH-128); c.lineTo(x+62,yH-172); c.stroke();
    c.strokeStyle='#343a40'; c.lineWidth=11; c.beginPath(); c.moveTo(x+40,yH-176); c.lineTo(x+98,yH-176); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x-60,yH-156,38,11,0,0,7); c.fill();
    c.fillStyle='#495057'; c.beginPath(); c.arc(x-8,yH,17,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(x-8,yH); c.lineTo(x+8,yH+26); c.stroke(); c.fillRect(x-6,yH+22,28,8); c.restore(); }
  function trott(c,x,coul,{l=0,lr=[0,0]}={}){ const yH=TG-R2, xr=x-150, xf=x+150;
    if(l>0) lueurMS(c,x,yH-60,250,150,l*.55);
    roue(c,xr,yH,R2,lr[0]); roue(c,xf,yH,R2,lr[1]);
    c.save(); c.lineCap='round'; c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.beginPath(); c.roundRect(xr-10,yH-40,290,32,12); c.fill(); c.stroke();
    c.strokeStyle=coul; c.lineWidth=20; c.beginPath(); c.moveTo(xf,yH); c.lineTo(x+124,yH-340); c.stroke(); c.beginPath(); c.moveTo(xr,yH); c.lineTo(xr+10,yH-36); c.stroke();
    c.strokeStyle='#343a40'; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(x+66,yH-342); c.lineTo(x+182,yH-342); c.stroke(); c.restore(); }

  /* la carte de la main : n doigts (6 = une main et un doigt) */
  function carteMain(c,n,l){ if(n<=0) return; const w=n>5?380:260; carteMS(c,330,150,w,230,{lueur:l});
    if(n>5){ mainMS(c,260,250,1.15,5,'#51cf66',{lueur:l*.5}); mainMS(c,420,250,1.15,n-5,'#51cf66',{lueur:l*.5,index:true}); } else mainMS(c,330,250,1.15,n,'#51cf66',{lueur:l*.5,index:true}); }
  /* une roue allumée à ti : un éclat, puis une lueur qui reste */
  const allume=(T,ti)=>T<ti-.1?0:Math.max(.4,lueurMA(T,ti-.1,ti+.8));
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('maison'); const lq=luMS(T,tCombienJ-.3,tBye)*.7;
      /* deux paires de chaussures, posées par paires */
      [[740,1030,'#4dabf7',tPers-.2],[1400,1690,'#f06595',tDeuxJ-.2]].forEach(([a,b,co,t0],p)=>{ const z=entreE(T,tChauss-.5+p*.5,tChauss+p*.5); if(z<=0) return;
        const l=Math.max(luMS(T,t0,t0+1.4)*.9,lq); fond.save(); fond.globalAlpha=z; if(l>0) lueurMS(fond,(a+b)/2,870,330,150,l); chaussureMA(fond,a,880,1.8,co); chaussureMA(fond,b,880,1.8,co); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ K.debut('atelier'); sam(fond,1720);
      /* les lumières des roues et des vélos, scène par scène */
      let LR=[[0,0],[0,0],[0,0]], LV=[0,0,0], n=0, lc=0;
      if(T<un){ const l=luMS(T,tGonfler-.3,tCombien0+1.2)*.55; LR=LR.map(()=>[l,l]); LV=[luMS(T,tSam0-.3,tSam0+1.4)*0,0,0]; }
      else if(T<trois){ LV[0]=luMS(T,tVelo1-.3); LR[0]=[allume(T,tUne1),allume(T,tUne2+.15)]; n=nb(T,[tUne1,tUne2+.15]); lc=luMS(T,tDeux1-.3,tDeux1+1.4); if(T>=tChaque1-.3) LR[0]=LR[0].map(v=>Math.max(v,luMS(T,tChaque1-.3)*.8)); }
      else { const ti=[tD1,tD1+.45,tD2,tD2+.45,tD3,tD3+.45]; LV=[luMS(T,tV1-.3,tV2-.3),luMS(T,tV2-.3,tV3-.3),luMS(T,tV3-.3,tTrois2-.3)];
        if(T>=tTrois2-.3) LV=LV.map(()=>luMS(T,tTrois2-.3,tSix2b-.3)*.8);
        LR=[0,1,2].map(b=>[allume(T,ti[2*b]),allume(T,ti[2*b+1])]); if(T>=tSix2b-.3) LR=LR.map(p=>p.map(v=>Math.max(v,luMS(T,tSix2b-.3)*.85)));
        n=nb(T,ti); lc=Math.max(luMS(T,tQuatre2-.3,tQuatre2+1.3),luMS(T,tSix2-.3,tSix2+1.3),luMS(T,tSix2b-.3)*.8); }
      BX.forEach((x,b)=>velo(fond,x,BC[b],{l:LV[b],lr:LR[b]}));
      carteMain(dev,n,lc);
      if(T<acc+4) ceintureMS(fond,1240,1012,.7);
      K.nuit(T); return; }
    /* la question : deux trottinettes, trois cartes à points */
    K.debut('atelierQ'); sam(fond,PSAM[0],.82,640); const R2b=T>=r;
    /* la pompe, dans la main de Sam */
    pompe(fond,PPOMPE[0],TG,.8); fond.save(); fond.lineCap='round'; fond.strokeStyle='rgba(0,0,0,.45)'; fond.lineWidth=40; fond.beginPath(); fond.moveTo(PSAM[0]-60,560); fond.quadraticCurveTo(PSAM[0]-90,470,PPOMPE[0]+8,PPOMPE[1]); fond.stroke(); fond.strokeStyle='#1971c2'; fond.lineWidth=32; fond.stroke();
    fond.fillStyle='#c68642'; fond.strokeStyle='#6b432a'; fond.lineWidth=5; fond.beginPath(); fond.arc(PPOMPE[0]+4,PPOMPE[1],22,0,7); fond.fill(); fond.stroke(); fond.restore();
    let LR=[[0,0],[0,0]], LT=[0,0], n=0, lc=0;
    if(!R2b){ LT=[luMS(T,tTrottQ-.3,tChaqueQ+1),luMS(T,tTrottQ,tChaqueQ+1)]; const l=luMS(T,tDeuxQ-.3,tCombienQ+.4)*.7; LR=[[l,l],[l,l]]; }
    else { const ti=[tDR1,tDR1+.45,tDR2,tDR2+.45]; LT=[luMS(T,tT1-.3,tT2-.3),luMS(T,tT2-.3,tQuatreR-.3)]; LR=[0,1].map(b=>[allume(T,ti[2*b]),allume(T,ti[2*b+1])]);
      if(T>=tQuatreR-.3) LR=LR.map(p=>p.map(v=>Math.max(v,luMS(T,tQuatreR-.3,tPsch-.3)*.85))); n=nb(T,ti); lc=luMS(T,tQuatreR-.3,tQuatreR+1.4); }
    TX.forEach((x,b)=>trott(fond,x,TC[b],{l:LT[b],lr:LR[b]}));
    [['vert',4],['orange',3],['violet',2]].forEach(([co,k],i)=>{ const pa=!R2b?luMS(T,tCarteQ-.4)*.6:0, lu=R2b&&i===0?luMS(T,tVerte-.3):0;
      if(pa>0) lueurMS(fond,CX[i],CY,CS*.85,CS*.85,pa); cartePointsMS(fond,CX[i],CY,CS,k,co,{lueur:lu}); });
    if(R2b) carteMain(dev,n,lc);
    /* Pschitt, pschitt : la pompe de Sam gonfle la dernière roue */
    if(R2b&&T>=tPsch-.6){ const z=entreE(T,tPsch-.6,tPsch-.2); dev.save(); dev.globalAlpha=z; 
      dev.strokeStyle='#343a40'; dev.lineWidth=7; dev.beginPath(); dev.moveTo(PPOMPE[0]-14,TG-8); dev.quadraticCurveTo(PPOMPE[0]-30,TG-40,TX[1]+150,TG-R2-20); dev.stroke();
      for(const tp of [tPsch,tPsch2]){ const u=entreE(T,tp-.1,tp+.7); if(u>0&&u<1){ dev.strokeStyle=`rgba(255,255,255,${1-u})`; dev.lineWidth=7; for(const a of [-.9,-.4,.1]){ dev.beginPath(); dev.arc(TX[1]+150,TG-R2-20,40+u*60,a-.2,a+.2); dev.stroke(); } } }
      dev.restore(); }
    K.nuit(T); }

  miniMS(tSix2b+.6,'Deux, et encore deux :<br><span style="color:#e8590c">je compte tout</span> !',{x:600,w:1280,y:10,fs:74,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<un) T<tGonfler-.3?g.ouvre():g.montre();
      else if(T<trois) T<tUne1-.3?g.reflechit():T<tChaque1-.3?g.regarde():g.fier();
      else if(T<q) T<tQuatre2-.3?g.regarde():T<tTrois2-.3?g.montre():g.fier();
      else if(T<r) T<tCarteQ-.3?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
