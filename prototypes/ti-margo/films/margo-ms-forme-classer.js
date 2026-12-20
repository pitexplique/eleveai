/* MOYENNE SECTION, SHORT 32 « Le goûter en formes » (ms_forme_classer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §7.
   Une table de fête vue de dessus, trois grands plats : à gauche les sandwichs en triangle, au milieu les crêpes, à droite les toasts carrés.
   Question : une part de quiche en triangle, la pointe en bas → le plat des triangles, à gauche (les sandwichs glissent pour lui faire la place). */
FILMS['forme-classer']=function(outils){
  const PX=[190,540,890], PY=575, RX=162, RY=220, SI=80, SP=58, QP=[540,922];
  const DUR={'00-accroche':14.933,'01-question':13.12,'01b-reponse':10.901,'02-jeu':13.124};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tGouter=a0('gouter'), tForme0=a0('forme'), tCrepes=a0('crepes'), tRondes=a0('rondes'), tToasts=a0('toasts'), tCarres0=a0('carres'), tSandw=a0('sandwichs'), tTri0=a0('triangle');
  const mq=m('01-question'), tVoiciQ=mq('voici'), tFormeQ=mq('forme'), tQuelle=mq('quelle');
  const mr=m('01b-reponse'), tTroisR=mr('trois'), tTroisR2=mr('trois',2), tVaR=mr('va'), tTriR=mr('triangle'), tBon=mr('bon');
  const mj=m('02-jeu'), tBisc=mj('biscuits'), tRondsJ=mj('ronds'), tCarresJ=mj('carres'), tBye=mj('bientot');

  function decor(c){ /* le mur, la nappe de fête vue de dessus, une guirlande de fanions */
    c.fillStyle='#fff4e6'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(253,126,20,.08)'; for(let x=30;x<1080;x+=120) c.fillRect(x,0,60,1920);
    c.fillStyle='#d3f9d8'; c.strokeStyle='#69db7c'; c.lineWidth=8; c.beginPath(); c.roundRect(-20,300,1120,790,30); c.fill(); c.stroke();
    c.fillStyle='rgba(105,219,124,.25)'; for(let y=330;y<1080;y+=80) for(let x=(y/80)%2?20:60;x<1080;x+=80){ c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
    c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(0,232); c.quadraticCurveTo(540,290,1080,232); c.stroke();
    ['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#b197fc','#ffa94d','#ff6b6b','#ffd43b','#4dabf7'].forEach((k,i)=>{ const x=60+i*120, y=232+58*(1-((x-540)/540)**2)*.95; c.fillStyle=k; c.beginPath(); c.moveTo(x-30,y-4); c.lineTo(x+30,y-4); c.lineTo(x,y+44); c.closePath(); c.fill(); });
    const g=c.createLinearGradient(0,1300,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1300,1080,620); c.fillStyle='#fff'; c.fillRect(0,1284,1080,20); }

  /* ---------- les formes ---------- */
  const BAS={tri:.625,car:1,dis:1.08};
  function sommets(f,s){ if(f==='tri'){ const R=s*1.25; return [[0,-R],[R*.866,R*.5],[-R*.866,R*.5]]; } if(f==='car') return [[-s,-s],[s,-s],[s,s],[-s,s]]; return null; }
  function polyRond(c,P,rr){ const n=P.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; c.moveTo(...mid(P[n-1],P[0])); for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n]; c.arcTo(a[0],a[1],b[0],b[1],rr); } c.closePath(); }
  const unAun=(T,n,t,t2,d=.28)=>Array.from({length:n},(_,i)=>luMS(T,t+i*d,t2));
  /* un aliment plat : 'crepe' (disque), 'toast' (carré), 'sandwich' et 'quiche' (triangles) */
  function aliment(c,type,x,y,s,{a=0,l=0,cotes=[],pointes=[],rond=0,z=1}={}){ if(z<=0) return; const f={crepe:'dis',toast:'car',sandwich:'tri',quiche:'tri'}[type], P=sommets(f,s);
    const chemin=(cc,k=1)=>{ if(P) polyRond(cc,P.map(([u,v])=>[u*k,v*k]),s*.14*k); else cc.arc(0,0,s*1.08*k,0,7); };
    c.save(); c.globalAlpha*=z; c.translate(x,y); c.rotate(a); if(l>0) lueurMS(c,0,0,s*1.9,s*1.9,l*.85); c.lineJoin='round'; c.lineCap='round';
    if(type==='crepe'){ c.fillStyle='#f4c46b'; c.strokeStyle='#b7791f'; c.lineWidth=6; c.beginPath(); chemin(c); c.fill(); c.stroke(); c.fillStyle='rgba(183,121,31,.5)'; for(const [u,v,rr] of [[-.4,-.3,.12],[.35,-.4,.09],[.1,.35,.13],[-.45,.4,.08],[.5,.2,.1]]){ c.beginPath(); c.arc(u*s,v*s,rr*s,0,7); c.fill(); } }
    if(type==='toast'){ c.fillStyle='#c98a3a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); chemin(c); c.fill(); c.stroke(); c.fillStyle='#f8dca0'; c.beginPath(); chemin(c,.78); c.fill(); c.fillStyle='rgba(201,138,58,.45)'; for(const [u,v] of [[-.4,-.3],[.3,-.45],[.05,.2],[-.35,.45],[.45,.35]]){ c.beginPath(); c.arc(u*s,v*s,s*.06,0,7); c.fill(); } }
    if(type==='sandwich'){ c.fillStyle='#69db7c'; c.beginPath(); chemin(c,1.08); c.fill(); c.fillStyle='#e8b46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); chemin(c); c.fill(); c.stroke(); c.fillStyle='#fff3d6'; c.beginPath(); chemin(c,.74); c.fill(); }
    if(type==='quiche'){ c.fillStyle='#d9973f'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); chemin(c); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); chemin(c,.72); c.fill(); c.fillStyle='#f08c00'; for(const [u,v] of [[-.2,.1],[.25,.25],[0,-.35],[-.35,.45],[.1,.5]]){ c.beginPath(); c.arc(u*s,v*s,s*.08,0,7); c.fill(); } c.fillStyle='#2f9e44'; for(const [u,v] of [[.2,-.1],[-.1,.35]]){ c.beginPath(); c.ellipse(u*s,v*s,s*.09,s*.05,.5,0,7); c.fill(); } }
    c.shadowColor='#ffc400'; c.shadowBlur=s*.35; c.strokeStyle='#ffd43b'; c.lineWidth=s*.17;
    if(P) cotes.forEach((v,i)=>{ if(v<=0) return; const A=P[i], B=P[(i+1)%P.length], e=.14; c.globalAlpha=Math.min(1,v)*z; c.beginPath(); c.moveTo(A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e); c.lineTo(B[0]-(B[0]-A[0])*e,B[1]-(B[1]-A[1])*e); c.stroke(); c.stroke(); });
    if(!P&&rond>0){ c.globalAlpha=Math.min(1,rond)*z; c.beginPath(); c.arc(0,0,s*1.08,0,7); c.stroke(); c.stroke(); }
    c.globalAlpha=z; c.shadowBlur=0;
    if(P) pointes.forEach((v,i)=>{ if(v<=0) return; const [px,py]=P[i]; lueurMS(c,px*.86,py*.86,s*.55,s*.55,v); c.fillStyle=`rgba(255,255,255,${Math.min(1,v)})`; c.beginPath(); c.arc(px*.86,py*.86,s*.12,0,7); c.fill(); });
    c.restore(); }
  /* un grand plat ovale, vu de dessus */
  function plat(c,x,{l=0,pale=0}={}){ if(pale>0) lueurMS(c,x,PY,RX+70,RY+70,pale); const f=cc=>cc.ellipse(x,PY,RX,RY,0,0,7); haloMS(c,f,l,{ep:24});
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); f(c); c.fill(); c.stroke(); c.strokeStyle='#d0ebff'; c.lineWidth=10; c.beginPath(); c.ellipse(x,PY,RX-26,RY-26,0,0,7); c.stroke(); }

  /* les plats : 0 sandwichs (triangles), 1 crêpes, 2 toasts ; deux par plat, l'un au-dessus de l'autre */
  const TYPES=['sandwich','crepe','toast'], DY=[-105,105];
  function arrive(T,t){ const u=douxE(entreE(T,t-.3,t+.3)); return [u,-(1-u)*90]; }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const zr=entreE(T,tRondsJ-.5,tRondsJ+.1), zc=entreE(T,tCarresJ-.5,tCarresJ+.1);
      for(const [x,z,lt,f,coul] of [[290,zr,luMS(T,tRondsJ-.3,tBye)*.8,'dis','#e9a23b'],[790,zc,luMS(T,tCarresJ-.3,tBye)*.8,'car','#c98a3a']]){
        /* relecture 4 : les deux assiettes sont posées dès le début du jeu (plus de nappe vide), les biscuits arrivent quand on les nomme */
        const zp=entreE(T,jeu+.2,jeu+.8); fond.save(); fond.globalAlpha=zp; if(lt>0) lueurMS(fond,x,640,300,300,lt);
        fond.fillStyle='#fff'; fond.strokeStyle='#adb5bd'; fond.lineWidth=6; fond.beginPath(); fond.arc(x,640,230,0,7); fond.fill(); fond.stroke(); fond.globalAlpha=Math.max(0,z); if(z<=0){ fond.restore(); continue; }
        for(const [u,v] of [[-90,-65],[90,-65],[0,95]]){ fond.fillStyle=coul; fond.strokeStyle='#8a5a2b'; fond.lineWidth=5; fond.beginPath(); if(f==='dis') fond.arc(x+u,640+v,72,0,7); else fond.roundRect(x+u-66,640+v-66,132,132,12); fond.fill(); fond.stroke();
          fond.fillStyle='#7c4f24'; for(const [p,o] of [[-24,-18],[22,-10],[0,24]]){ fond.beginPath(); fond.arc(x+u+p,640+v+o,8,0,7); fond.fill(); } }
        fond.restore(); }
      K.nuit(T); return; }
    const R=T>=r, pale=T>=q&&!R?luMS(T,tQuelle-.4)*.55:0;
    /* les plats et leurs lueurs */
    const lp=[luMS(T,tSandw-.3,tSandw+2.2)*.6,luMS(T,tCrepes-.3,tCrepes+2.2)*.6,luMS(T,tToasts-.3,tToasts+2.2)*.6];
    for(let i=0;i<3;i++) plat(fond,PX[i],{pale:Math.max(pale,T<q?lp[i]:0),l:R&&i===0?luMS(T,tTriR-.4)*.95:0});
    /* les aliments arrivent quand on les nomme */
    const tArr=[tSandw,tCrepes,tToasts], glisse=R?douxE(entreE(T,tVaR-.4,tVaR+.6)):0;
    for(let i=0;i<3;i++){ const [u,dy]=arrive(T,tArr[i]); if(u<=0) continue;
      for(let k=0;k<2;k++){ let y=PY+DY[k]+dy; const L={};
        if(i===0&&k===1) y=PY+105+dy-(110*glisse);
        if(i===0&&k===0) y=PY-105+dy-(30*glisse);
        if(T<q){ if(i===0) L.cotes=unAun(T,3,tTri0-.2,tTri0+2,.25); if(i===1) L.rond=luMS(T,tRondes-.3,tRondes+1.8); if(i===2) L.cotes=unAun(T,4,tCarres0-.2,tCarres0+1.8,.2); }
        aliment(fond,TYPES[i],PX[i],y,i===0?SI+(SP-SI)*glisse:SI,{z:u,...L}); } }
    /* la part de quiche */
    if(T>=q){ const z=entreE(T,tVoiciQ-.4,tVoiciQ+.3); if(z>0){ let [x,y]=QP, s=84, a=Math.PI;
        let L={l:!R?Math.max(luMS(T,tVoiciQ-.3,tVoiciQ+1.4)*.6,luMS(T,tFormeQ-.4,tFormeQ+1.2)*.8):0};
        if(R){ L.cotes=unAun(T,3,tTroisR-.1,1e9,.3); L.pointes=unAun(T,3,tTroisR2-.1,tVaR,.3); const u=douxE(entreE(T,tVaR-.2,tVaR+.9));
          x+=(PX[0]-x)*u; y+=(PY+120-y)*u-Math.sin(Math.PI*u)*160; s+=(SP-s)*u; a=Math.PI*(1-u); }
        /* relecture 4 : la part attend sur une petite assiette posée sur la nappe ; elle se retourne pointe en haut en rejoignant les sandwichs */
        fond.save(); fond.globalAlpha=z; fond.fillStyle='#fff'; fond.strokeStyle='#adb5bd'; fond.lineWidth=6; fond.beginPath(); fond.arc(QP[0],QP[1],113,0,7); fond.fill(); fond.stroke();
        fond.strokeStyle='#d0ebff'; fond.lineWidth=8; fond.beginPath(); fond.arc(QP[0],QP[1],93,0,7); fond.stroke(); fond.restore();
        fond.save(); fond.globalAlpha=z; aliment(fond,'quiche',x,y,s,{a,...L}); fond.restore(); } }
    if(T<tGouter+1.5) ceintureMS(fond,540,900,.7);
    K.nuit(T); }

  miniMSv(tTroisR2+1.1,'Je range par <span style="color:#e8590c">forme</span> !',{y:215,fs:64,x:90,w:900});
  const f=K.film({ titre:'Le goûter en formes', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tForme0-.3?g.ouvre():g.montre();
      else if(T<r) T<tVoiciQ-.3?g.ouvre():T<tQuelle-.3?g.donne():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tVaR-.3?g.regarde():T<tBon-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
