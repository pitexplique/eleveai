/* MOYENNE SECTION, SHORT 17 « Les grenouilles de la mare » (ms_compo_decomposer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §8.
   Cinq grenouilles : trois sur le grand nénuphar, deux sur le petit ; hop, une saute : quatre et une, toujours cinq.
   Question : trois mares, cadre VERT (2 et 3) à gauche, ROSE (2 et 2) au milieu, BLEU (3 et 3) à droite → la verte. 12 s de silence. */
FILMS['decomposer']=function(outils){
  const N1=[380,640,340,108], N2=[800,900,230,92], GS=1.0;                       /* les deux nénuphars : x, y, rx, ry ; la taille des grenouilles */
  const S1=[-247,-82,82,247].map(d=>N1[0]+d), S2=[720,880];                         /* les places : 3 + la place libre sur le grand, 2 sur le petit */
  const FX=[190,540,890], FW=320, FY=400, FH=640, FS=.58;                           /* les trois mares de la question */
  const MARES=[{coul:'#2f9e44',a:2,b:3},{coul:'#e64980',a:2,b:2},{coul:'#1c7ed6',a:3,b:3}];
  const DUR={'00-accroche':17.348,'01-question':9.832,'01b-reponse':13.966,'02-jeu':15.609};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tCinq0=a0('cinq',1), tIci0=a0('ici',1), tLa0=a0('la',2), tHop=a0('hop'), tSaute=a0('saute'), tQuatre0=a0('quatre'), tUne0=a0('une',2), tToujours=a0('toujours');
  const mq=m('01-question'), tMares=mq('mares'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tVerte=mr('verte'), tDeuxR=mr('deux',1), tTroisR=mr('trois',1), tCinqR=mr('cinq'), tCoa=mr('coa',1);
  const mj=m('02-jeu'), tChaus=mj('chaussettes'), tTas=mj('tas'), tIciJ=mj('ici'), tLaJ=mj('la'), tBye=mj('bientot');

  function decor(c){ const g=c.createLinearGradient(0,0,0,430); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,430); nuageMS(c,260,120,.6); nuageMS(c,860,90,.55);
    const h=c.createLinearGradient(0,400,0,1660); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.fillRect(0,400,1080,1260);
    /* la mare */
    c.fillStyle='#a9e34b'; c.beginPath(); c.ellipse(540,770,536,318,0,0,7); c.fill();
    const w=c.createLinearGradient(0,470,0,1070); w.addColorStop(0,'#4dabf7'); w.addColorStop(1,'#1c7ed6'); c.fillStyle=w; c.beginPath(); c.ellipse(540,770,516,300,0,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; for(const [x,y] of [[200,800],[560,520],[960,700],[420,1010],[150,620]]){ c.beginPath(); c.moveTo(x-40,y); c.quadraticCurveTo(x,y-14,x+40,y); c.stroke(); }
    /* des roseaux au bord, loin des nénuphars */
    for(const [x,y] of [[46,1110],[1036,1110]]) for(let k=-1;k<=1;k++){ c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.moveTo(x+k*14,y); c.lineTo(x+k*22,y-150-Math.abs(k)*-30); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x+k*22-8,y-210-Math.abs(k)*-30,16,56,8); c.fill(); }
    c.fillStyle='#e9c07a'; c.fillRect(0,1660,1080,260); }
  /* un nénuphar : une feuille ronde vue de biais, avec son encoche */
  function nenuphar(c,x,y,rx,ry,l=0){ if(l>0) lueurMS(c,x,y,rx*1.2,ry*1.6,l); c.save(); c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,rx,ry,0,.3,Math.PI*2-.05); c.lineTo(x,y); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=3; for(const a of [1,1.9,2.8,3.7,4.6]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*rx*.9,y+Math.sin(a)*ry*.9); c.stroke(); } c.restore(); }
  /* une grenouille assise : (x, yBas) ; saut (0 → 1) : les pattes s'étirent ; hauteur ≈ 97 s, largeur ≈ 144 s */
  function grenouille(c,x,yBas,s,{saut=0,l=0}={}){ if(l>0) lueurMS(c,x,yBas-48*s,100*s,80*s,l); c.save(); c.translate(x,yBas); c.scale(s,s);
    const v='#69db7c', f='#2b8a3e'; c.fillStyle=v; c.strokeStyle=f; c.lineWidth=4;
    if(saut>.2){ for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*34,18,14,36,sx*.5,0,7); c.fill(); c.stroke(); } }
    else for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*42,-14,30,18,sx*.3,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(0,-40,52,40,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#d3f9d8'; c.beginPath(); c.ellipse(0,-28,30,22,0,0,7); c.fill();
    c.fillStyle=v; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-80,17,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#fff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-82,10,0,7); c.fill(); }
    c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-82,5,0,7); c.fill(); }
    c.strokeStyle=f; c.lineWidth=4; c.beginPath(); c.arc(0,-50,22,.3,Math.PI-.3); c.stroke(); c.restore(); }
  /* une petite mare de la question, dans son cadre de couleur */
  function mare(c,i,T,{pale=0,halo=0,la=0,lb=0,hop=0}={}){ const {coul,a,b}=MARES[i], x=FX[i], x0=x-FW/2;
    if(pale>0) haloMS(c,cc=>cc.roundRect(x0-6,FY-6,FW+12,FH+12,36),pale,{pale:true}); if(halo>0) haloMS(c,cc=>cc.roundRect(x0-6,FY-6,FW+12,FH+12,36),halo);
    c.save(); c.beginPath(); c.roundRect(x0,FY,FW,FH,32); c.clip(); c.fillStyle='#a9e34b'; c.fillRect(x0,FY,FW,FH);
    const w=c.createLinearGradient(0,FY,0,FY+FH); w.addColorStop(0,'#4dabf7'); w.addColorStop(1,'#1c7ed6'); c.fillStyle=w; c.beginPath(); c.ellipse(x,FY+FH/2,FW/2-14,FH/2-16,0,0,7); c.fill(); c.restore();
    const pos=n=>n===2?[-56,56]:[-100,0,100];
    [[a,FY+230,la],[b,FY+470,lb]].forEach(([n,y,l],k)=>{ nenuphar(c,x,y,140,50,l*.7); pos(n).forEach((d,g)=>{ const s=hop>0?Math.abs(Math.sin((T*5+g+k)*1.3))*hop*14:0; grenouille(c,x+d,y+8-s,FS,{l}); }); });
    c.save(); c.strokeStyle=coul; c.lineWidth=16; c.beginPath(); c.roundRect(x0,FY,FW,FH,32); c.stroke(); c.restore(); }
  function chaussette(c,x,yBas,coul,l=0){ if(l>0) lueurMS(c,x,yBas-90,90,120,l); c.save(); c.translate(x,yBas); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-34,-190); c.lineTo(26,-190); c.lineTo(26,-60); c.quadraticCurveTo(70,-58,70,-24); c.quadraticCurveTo(70,0,40,0); c.lineTo(-14,0); c.quadraticCurveTo(-34,0,-34,-24); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-31,-176,54,16); c.fillRect(-31,-148,54,12); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* la chambre : mur, plancher */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,820); fond.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1080;x+=150) fond.fillRect(x,0,64,820);
      { const g=fond.createLinearGradient(0,820,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); fond.fillStyle=g; fond.fillRect(0,820,1080,1100); fond.fillStyle='#fff'; fond.fillRect(0,798,1080,24);
        fond.strokeStyle='rgba(138,90,43,.26)'; fond.lineWidth=4; for(let y=880,d=60;y<1920;y+=d,d+=8){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); } }
      const col=['#e03131','#1c7ed6','#fab005','#2f9e44','#7048e8'], LIGNE=[140,340,540,740,940], TAS=[170,330,640,800,960];
      for(let k=0;k<5;k++){ const z=entreE(T,tChaus-.5+k*.12,tChaus+k*.12); if(z<=0) continue; const u=entreE(T,tTas-.3,tTas+.9), x=LIGNE[k]+(TAS[k]-LIGNE[k])*douxE(u);
        const l=k<2?luMS(T,tIciJ-.3,tLaJ-.4)*.9:luMS(T,tLaJ-.3,tBye)*.9; fond.save(); fond.globalAlpha=z; chaussette(fond,x,1060,col[k],l); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ /* qui est où : la grenouille n° 3 (sur le petit) saute vers la place libre du grand, de « Hop » à « saute » */
      const u=entreE(T,tHop-.1,tSaute+.2), tous=luMS(T,tCinq0-.3,tIci0-.4)*.8, fin=luMS(T,tToujours-.3)*.9;
      const l1=Math.max(tous,luMS(T,tIci0-.3,tLa0-.3)*.9,luMS(T,tQuatre0-.3,tUne0-.3)*.9,fin), l2=Math.max(tous,luMS(T,tLa0-.3,tHop-.4)*.9,luMS(T,tUne0-.3,tToujours-.4)*.9,fin);
      nenuphar(fond,N1[0],N1[1],N1[2],N1[3],0); nenuphar(fond,N2[0],N2[1],N2[2],N2[3],0);
      for(let k=0;k<3;k++) grenouille(fond,S1[k],N1[1]+10,GS,{l:l1});
      grenouille(fond,S2[1],N2[1]+10,GS,{l:u>=1?l2:Math.max(tous,luMS(T,tLa0-.3,tHop-.4)*.9)});
      if(u<=0) grenouille(fond,S2[0],N2[1]+10,GS,{l:Math.max(tous,luMS(T,tLa0-.3,tHop-.4)*.9)});
      else { const [x,y]=volMA([S2[0],N2[1]+10],[S1[3],N1[1]+10],u,260); grenouille(u<1?dev:fond,x,y,GS,{saut:u<1?Math.sin(Math.PI*u):0,l:u>=1?l1:0}); }
      if(T<acc+3) ceintureMS(fond,540,300,.7);
      K.nuit(T); return; }
    const R=T>=r;
    for(let i=0;i<3;i++){ const pale=!R?luMS(T,tMares-.4)*.6:0, v=R&&i===0;
      mare(fond,i,T,{pale:v?luMS(T,tVerte-.4,tCinqR-.3)*.6:pale,halo:v?luMS(T,tCinqR-.3):0,la:v?luMS(T,tDeuxR-.3)*.9:0,lb:v?luMS(T,tTroisR-.3)*.9:0,hop:v?luMS(T,tCoa-.2):0}); }
    K.nuit(T); }

  miniMSv(tToujours+.6,'Quatre et une,<br><span style="color:#e8590c">toujours cinq</span> !',{y:215,fs:64,x:90,w:900});
  const f=K.film({ titre:'Les grenouilles de la mare', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tCinq0-.3?g.ouvre():(T<tHop-.3?g.montre():(T<tToujours-.3?g.regarde():g.fier()));
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tCinqR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
