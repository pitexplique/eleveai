/* MOYENNE SECTION, SHORT 39 « Le beau dessin » (ms_temps_ordre), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §7.
   Au début, la feuille est toute blanche ; ensuite, Ti Margo dessine (un soleil, une maison) ; à la fin, il accroche son dessin au mur.
   Question : trois images mélangées (le dessin commencé, la feuille blanche, le dessin accroché) ; laquelle vient à la fin ?
   → le dessin accroché, à droite. 12 s de silence. */
FILMS['ordre']=function(outils){
  const CX=[190,540,890], CY=740, CW=330, CH=330, FX=540, FY=700, FW=600, FH=450;
  const DUR={'00-accroche':13.29,'01-question':10.252,'01b-reponse':13.769,'02-jeu':13.75};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tBeau=a0('beau'), tDeb=a0('debut'), tFeu=a0('feuille'), tEns=a0('ensuite'), tDes=a0('dessine'), tFin=a0('fin'), tAcc=a0('jaccroche'), tDes2=a0('dessin',2);
  const mq=m('01-question'), tImg=mq('images'), tMel=mq('melangees'), tVient=mq('vient');
  const mr=m('01b-reponse'), tDebR=mr('debut'), tFeuR=mr('feuille'), tEnsR=mr('ensuite'), tDesR=mr('dessine'), tFinR=mr('fin'), tAccR=mr('accroche'), tCette=mr('cette');
  const mj=m('02-jeu'), tFais=mj('fais'), tDesJ=mj('dessin'), tRac=mj('raconte'), tDJ=mj('debut'), tEJ=mj('ensuite'), tFJ=mj('fin'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#fff4e0'; c.fillRect(0,0,1080,1300); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1080;x+=140) c.fillRect(x,0,70,1300);
    const g=c.createLinearGradient(0,1300,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1300,1080,620); c.fillStyle='#fff'; c.fillRect(0,1280,1080,22);
    c.strokeStyle='rgba(138,90,43,.26)'; c.lineWidth=4; for(const y of [1360,1440,1540,1660,1800]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }
  /* le chevalet (sous la feuille) */
  function chevalet(c){ c.save(); c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=26; for(const [a,b] of [[300,1290],[780,1290]]){ c.beginPath(); c.moveTo(a+(a<540?60:-60),FY-FH/2-40); c.lineTo(a,b); c.stroke(); }
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=6; c.beginPath(); c.roundRect(FX-FW/2-30,FY+FH/2,FW+60,34,8); c.fill(); c.stroke(); c.restore(); }
  /* une feuille : (x, y) = son centre, s = l'échelle ; u = le dessin fait (0 → 1 : le soleil, puis la maison) ; mur = accrochée (punaises) */
  function feuille(c,x,y,s,u,{mur=false,l=0,coeur=false,contour=false}={}){ if(l>0) lueurMS(c,x,y,FW*.6*s,FH*.66*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(-FW/2+10,-FH/2+12,FW,FH); c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.fillRect(-FW/2,-FH/2,FW,FH); c.strokeRect(-FW/2,-FH/2,FW,FH);
    if(coeur){ const v=Math.min(1,u); if(v>0){ c.strokeStyle='#e64980'; c.fillStyle='#faa2c1'; c.lineWidth=14; c.beginPath(); const P=[]; for(let i=0;i<=60*v;i++){ const t=Math.PI*2*i/60; P.push([16*Math.pow(Math.sin(t),3)*9,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*9]); }
      P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); if(v>=1){ c.closePath(); if(!contour) c.fill(); } c.stroke(); } }
    else { /* le soleil (u 0 → .5), la maison (.5 → 1) */
      const us=Math.min(1,u*2), um=Math.max(0,u*2-1);
      if(us>0){ c.strokeStyle='#f59f00'; c.fillStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.arc(-160,-110,62,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,us*1.6)); c.stroke(); if(us*1.6>=1){ c.beginPath(); c.arc(-160,-110,56,0,7); c.fill(); }
        const nr=Math.floor(Math.max(0,us*1.6-1)/.6*8); for(let i=0;i<Math.min(8,nr);i++){ const a=i*Math.PI/4; c.beginPath(); c.moveTo(-160+Math.cos(a)*82,-110+Math.sin(a)*82); c.lineTo(-160+Math.cos(a)*112,-110+Math.sin(a)*112); c.stroke(); } }
      if(um>0){ c.lineWidth=12; const L=[[[40,150],[40,0],'#1c7ed6'],[[40,0],[220,0],'#1c7ed6'],[[220,0],[220,150],'#1c7ed6'],[[20,0],[130,-100],'#e03131'],[[130,-100],[240,0],'#e03131'],[[110,150],[110,70],'#2f9e44'],[[110,70],[160,70],'#2f9e44'],[[160,70],[160,150],'#2f9e44']];
        const n=um*L.length; L.forEach(([a,b,k],i)=>{ const v=Math.max(0,Math.min(1,n-i)); if(v<=0) return; c.strokeStyle=k; c.beginPath(); c.moveTo(...a); c.lineTo(a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v); c.stroke(); });
        c.strokeStyle='#2f9e44'; c.lineWidth=10; if(um>=1){ c.beginPath(); c.moveTo(-280,160); c.lineTo(280,160); c.stroke(); } } }
    if(mur) for(const d of [-1,1]){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.arc(d*(FW/2-40),-FH/2+30,18,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*(FW/2-40)-5,-FH/2+25,5,0,7); c.fill(); }
    c.restore(); }
  /* le bout du dessin en train de se faire (pour y poser le feutre) */
  function bout(u){ const us=Math.min(1,u*2), um=Math.max(0,u*2-1);
    if(um<=0){ const a=-Math.PI/2+Math.PI*2*Math.min(1,us*1.6); return us*1.6<1?[-160+Math.cos(a)*62,-110+Math.sin(a)*62]:[-160+Math.cos(us*20)*100,-110+Math.sin(us*20)*100]; }
    const L=[[40,150,40,0],[40,0,220,0],[220,0,220,150],[20,0,130,-100],[130,-100,240,0],[110,150,110,70],[110,70,160,70],[160,70,160,150]], n=Math.min(L.length-.001,um*L.length), i=Math.floor(n), v=n-i, [a,b,c2,d]=L[i]; return [a+(c2-a)*v,b+(d-b)*v]; }
  function feutre(c,x,y,coul,a=.5){ c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.lineTo(-10,-30); c.lineTo(10,-30); c.closePath(); c.fillStyle=coul; c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-18,-170,36,140,10); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(-20,-210,40,60,12); c.fill(); c.stroke(); c.restore(); }
  /* les trois images : 0 = la feuille blanche, 1 = le dessin commencé, 2 = le dessin accroché au mur */
  function image(c,k,x,y,{l=0,pale=0}={}){ const f=cc=>cc.roundRect(x-CW/2,y-CH/2,CW,CH,30); if(l>0) lueurMS(c,x,y,CW*.75,CH*.66,l); if(pale>0) lueurMS(c,x,y,CW*.72,CH*.72,pale*.65); haloMS(c,f,l); haloMS(c,f,pale,{pale:true});
    c.save(); c.fillStyle=k===2?'#fff4e0':'#e9b872'; c.strokeStyle='#8a6a42'; c.lineWidth=8; c.beginPath(); f(c); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-CW/2+10,y-CH/2+10,CW-20,CH-20,22); c.clip();
    if(k===2){ c.fillStyle='rgba(255,208,110,.3)'; for(let i=-3;i<4;i++) c.fillRect(x+i*70,y-CH/2,35,CH); } else { c.strokeStyle='rgba(120,70,30,.3)'; c.lineWidth=4; for(const d of [-120,-40,40,120]){ c.beginPath(); c.moveTo(x-CW/2,y+d); c.lineTo(x+CW/2,y+d+10); c.stroke(); } }
    c.restore(); feuille(c,x,y+6,.5,[0,.78,1][k],{mur:k===2}); if(k===1) feutre(c,x+62,y+46,'#1c7ed6',.3); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const ud=entreE(T,tDesJ-.2,tDesJ+1.6);
      feuille(fond,FX,520,.9,ud,{coeur:true,l:luMS(T,tDesJ+1.4,tRac)*.6});
      /* relecture 4 : la feuille a son rebord (une étagère au mur), les deux feutres y sont couchés ; plus de feutre qui dessine tout seul */
      fond.save(); fond.lineJoin='round'; fond.fillStyle='#b5793f'; fond.strokeStyle='#7c4f24'; fond.lineWidth=6; for(const x of [300,900]){ fond.beginPath(); fond.moveTo(x-14,754); fond.lineTo(x+14,754); fond.lineTo(x,778); fond.closePath(); fond.fill(); fond.stroke(); }
      fond.beginPath(); fond.roundRect(230,724,730,30,8); fond.fill(); fond.stroke(); fond.restore();
      feutre(fond,900,732,'#e64980',-1.42); feutre(fond,935,732,'#1c7ed6',-1.48);
      [[tDJ,0,false],[tEJ,1,true],[tFJ,1,false]].forEach(([t,u,ct],k)=>{ const z=zoom(T,t-.2,.35); if(z<=0) return; const x=[200,540,880][k], y=925; fond.save(); fond.translate(x,y); fond.scale(z,z); fond.translate(-x,-y);
        carteMS(fond,x,y,310,250,{lueur:luMS(T,t-.1,t+1.2)}); feuille(fond,x,y,.42,u,{coeur:true,contour:ct}); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ /* l'accroche : la feuille blanche, le dessin, accroché */
      const ud=entreE(T,tEns+.3,tFin-.2), ua=douxE(entreE(T,tAcc-.4,tAcc+.6));
      if(ua<1) chevalet(fond);
      feuille(fond,FX,FY+(470-FY)*ua,1-.12*ua,ud,{mur:ua>=1,l:Math.max(luMS(T,tFeu-.3,tEns-.3)*.5,luMS(T,tAcc+.4,q-.6)*.7)});
      /* relecture 4 : le dessin se trace, les feutres restent couchés sur le chevalet (plus de feutre qui dessine tout seul) */
      if(ua<1){ feutre(fond,840,FY+FH/2+8,'#e03131',-1.3); feutre(fond,700,FY+FH/2+8,'#1c7ed6',-1.4); }
      if(T<tBeau+2) ceintureMS(fond,540,300,.9);
      K.nuit(T); return; }
    const R=T>=r, u=R?entreE(T,r+.3,r+2):0;
    /* avant : commencé, blanche, accroché ; après : blanche, commencé, accroché */
    const avant={1:0,0:1,2:2}, apres={0:0,1:1,2:2};
    for(const k of [1,0,2]){ const [x,y]=volMA([CX[avant[k]],CY],[CX[apres[k]],CY],u,k===0?130:-40); let l=0;
      if(R){ const tk=[tFeuR,tDesR,tAccR][k]; l=Math.max(luMS(T,tk-.4,tk+1.4)*.85,k===2?luMS(T,tCette-.3):0); }
      const z=zoom(T,q+.3+avant[k]*.2,.3); fond.save(); fond.translate(x,y); fond.scale(z,z); fond.translate(-x,-y); image(fond,k,x,y,{l,pale:!R?luMS(T,tVient-.3)*.9:0}); fond.restore(); }
    K.nuit(T); }

  miniMSv(tVient+.8,'Quelle image vient<br><span style="color:#d9480f">à la fin</span> ?',{y:225,fs:76,x:90,w:900});
  const f=K.film({ titre:'Le beau dessin', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tDeb-.3?g.ouvre():T<tEns+.2?g.montre():T<tFin-.2?g.reflechit():g.fier();
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tCette-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.montre(); } });
  f.question.rebours=12; return f;
};
