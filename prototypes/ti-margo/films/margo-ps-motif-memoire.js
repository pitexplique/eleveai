/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 24 : « La brochette de fruits » (micro ps_motif_memoire), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§23, numéro 24 à la suite du lot 2). Je regarde bien ; quand c'est caché, je m'en souviens.
   La table du goûter vue d'en haut, sur la terrasse. La grande brochette du plat : fraise, banane, fraise (debout, de haut en bas).
   Question : la serviette la cache ; ALORS SEULEMENT les deux assiettes → la ROSE, à droite (fraise, banane, fraise) ;
   la verte, à gauche (banane, fraise, banane). 12 s de silence.
   ============================================================ */
(function(){ if(typeof doudouMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['motif-memoire']=function(outils){
  const DUR={'00-accroche':10.407,'01-question':9.474,'01b-reponse':10.593,'02-jeu':14.936};
  const XC=540, YF=[430,620,810];                     /* la brochette du plat : le milieu, les trois fruits */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tBro0=m0('brochettes'), tPlat=m0('plat'), tA=[m0('fraise',1),m0('banane'),m0('fraise',2)];
  const mq=m('01-question'), tHop=mq('hop'), tCachee=mq('cachee'), tQuelle=mq('quelle');
  const mr=m('01b-reponse'), tSoul=mr('souleve'), tR=[mr('fraise',1),mr('banane'),mr('fraise',2)], tRose=mr('rose'), tMiam=mr('miam');
  const mj=m('02-jeu'), tCh=mj('chaussure'), tCo=mj('coussin'), tCacheJ=mj('cache'), tMemeJ=mj('meme'), tBye=mj('bientot');

  function decor(c){ /* la terrasse : la nappe à carreaux de la table, vue d'en haut, et les dalles au soleil */
    c.fillStyle='#fff'; c.fillRect(0,0,1080,1010);
    c.fillStyle='rgba(250,82,82,.28)'; for(let x=0;x<1080;x+=90) c.fillRect(x,0,45,1010); for(let y=0;y<1010;y+=90) c.fillRect(0,y,1080,45);
    c.fillStyle='#e03131'; c.fillRect(0,996,1080,16);
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#ffe8cc'); g.addColorStop(1,'#f4c58f'); c.fillStyle=g; c.fillRect(0,1012,1080,910);
    c.strokeStyle='rgba(160,112,63,.3)'; c.lineWidth=4; for(let y=1100;y<1920;y+=130){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } for(let x=0;x<1080;x+=180){ c.beginPath(); c.moveTo(x,1012); c.lineTo(x,1920); c.stroke(); } }

  /* une grosse fraise, vue d'en haut, pointe en bas */
  function fraise(c,x,y,l=0){ lueurPS(c,x,y,120,120,l); c.save(); c.lineJoin='round'; c.fillStyle='#fa5252'; c.strokeStyle='#c92a2a'; c.lineWidth=6;
    c.beginPath(); c.moveTo(x,y+92); c.bezierCurveTo(x-120,y+20,x-92,y-70,x,y-62); c.bezierCurveTo(x+92,y-70,x+120,y+20,x,y+92); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; for(const [a,b] of [[-40,-20],[0,-30],[40,-20],[-25,15],[25,15],[0,50],[-55,20],[55,20]]){ c.beginPath(); c.ellipse(x+a,y+b,5,8,0,0,7); c.fill(); }
    c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const a of [-1.2,-.4,.4,1.2]){ c.beginPath(); c.ellipse(x+Math.sin(a)*36,y-68+Math.abs(a)*8,28,12,a,0,7); c.fill(); c.stroke(); } c.restore(); }
  /* un gros morceau de banane : la tranche, vue d'en haut */
  function banane(c,x,y,l=0){ lueurPS(c,x,y,120,110,l); c.save(); c.fillStyle='#fff3bf'; c.strokeStyle='#e8a400'; c.lineWidth=10; c.beginPath(); c.ellipse(x,y,90,78,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(232,164,0,.35)'; c.beginPath(); c.ellipse(x,y,46,38,0,0,7); c.fill(); c.fillStyle='#8a5a2b'; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.arc(x+20*Math.cos(a),y+16*Math.sin(a),4,0,7); c.fill(); } c.restore(); }
  /* une brochette debout : milieu x, fruits, lumières */
  function brochette(c,x,fr,ls=[],ys=YF){ c.strokeStyle='#c98a4b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x,ys[0]-130); c.lineTo(x,ys[2]+125); c.stroke(); c.lineCap='butt';
    fr.forEach((f_,i)=>(f_==='f'?fraise:banane)(c,x,ys[i],ls[i]||0)); }
  /* un plat ou une assiette : ovale debout */
  function plat(c,x,co,l=0,pale=false){ if(l>0) haloPS(c,cc=>cc.ellipse(x,620,158,318,0,0,7),l,{pale,ep:22}); ombrePS(c,x+8,628,160,320,.18);
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=7; c.beginPath(); c.ellipse(x,620,148,308,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.beginPath(); c.ellipse(x,620,118,270,0,0,7); c.stroke(); }
  /* la serviette qui tombe sur le plat (u : 0 → 1) */
  function serviette(c,x,u){ if(u<=0) return; const v=douxE(u); c.save(); c.translate(0,-500*(1-v)); c.globalAlpha=Math.min(1,u*2); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); c.moveTo(x-158,280); c.lineTo(x+156,290); c.lineTo(x+160,955); c.lineTo(x-160,960); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip();
    c.strokeStyle='rgba(230,119,0,.45)'; c.lineWidth=10; for(let k=300;k<960;k+=70){ c.beginPath(); c.moveTo(x-180,k); c.lineTo(x+180,k); c.stroke(); } c.restore();
    c.strokeStyle='rgba(230,119,0,.6)'; c.lineWidth=5; c.beginPath(); c.moveTo(x-40,285); c.lineTo(x-30,958); c.stroke(); c.restore(); }
  function couverture(c,u){ if(u<=0) return; const v=douxE(u); c.save(); c.translate(0,-500*(1-v)); c.globalAlpha=Math.min(1,u*2); c.fillStyle='#748ffc'; c.strokeStyle='#364fc7'; c.lineWidth=7;
    c.beginPath(); c.moveTo(70,400); c.quadraticCurveTo(540,340,1010,400); c.lineTo(1040,870); c.quadraticCurveTo(540,840,40,870); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip();
    c.fillStyle='rgba(255,255,255,.35)'; for(let x=80;x<1040;x+=110){ c.beginPath(); c.arc(x,520,18,0,7); c.fill(); c.beginPath(); c.arc(x+55,700,18,0,7); c.fill(); } c.restore(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* la chambre : mur et parquet, plein écran */
      fond.fillStyle='#e7f5ff'; fond.fillRect(0,0,1080,760); fond.fillStyle='rgba(116,192,252,.18)'; for(let x=0;x<1080;x+=90) fond.fillRect(x,0,38,760);
      { const g=fond.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); fond.fillStyle=g; fond.fillRect(0,760,1080,1160); }
      fond.strokeStyle='rgba(92,58,30,.22)'; fond.lineWidth=4; for(let x=0;x<1080;x+=110){ fond.beginPath(); fond.moveTo(x,760); fond.lineTo(x+(x-540)*.6,1920); fond.stroke(); } fond.fillStyle='#fff'; fond.fillRect(0,752,1080,14);
      const z1=entreE(T,tCh-.6,tCh), z2=entreE(T,tCo-.6,tCo);
      if(z1>0){ fond.save(); fond.globalAlpha=z1; lueurPS(fond,300,640,200,120,luPS(T,tCh-.1,tCh+1)); chaussureMA(fond,300,660,2.3,'#ff8787'); fond.restore(); }
      if(z2>0){ fond.save(); fond.globalAlpha=z2; lueurPS(fond,780,640,200,150,luPS(T,tCo-.1,tCo+1)); coussinMA(fond,780,640,330,'#ffd43b'); fond.restore(); }
      couverture(fond,entreE(T,tCacheJ-.8,tCacheJ)); }
    else { const enQ=T>=q, enR=T>=r, FR=['f','b','f'];
      plat(fond,XC,['#fff','#adb5bd']);
      const ls=FR.map((x_,i)=>enR?Math.max(luPS(T,tR[i]-.2,tR[i]+.7),luPS(T,tRose-.3)*.8):(!enQ?Math.max(luPS(T,tA[i]-.2,tA[i]+.7),luPS(T,tPlat-.3,tPlat+1.2)*.5):0));
      brochette(fond,XC,FR,ls);
      if(enQ){ const s=enR?1-entreE(T,tSoul-.2,tSoul+.5):entreE(T,tHop-.6,tHop+.1); if(s>0){ fond.save(); fond.globalAlpha=Math.min(1,s*1.4); serviette(fond,XC,enR?1:s); fond.restore(); }
        const z=enR?1:entreE(T,tCachee+.2,tCachee+.8);
        if(z>0){ fond.save(); fond.globalAlpha=z;
          plat(fond,225,['#b2f2bb','#2b8a3e']); plat(fond,855,['#fcc2d7','#c2255c'],enR?luPS(T,tRose-.3):0);
          brochette(fond,225,['b','f','b']); brochette(fond,855,FR,FR.map((x_,i)=>enR?Math.max(luPS(T,tR[i]-.2,tR[i]+.7),luPS(T,tRose-.3)*.8):0)); fond.restore(); } }
      else if(T<acc+3.5) ceinturePS(fond,860,320,.6); }
    K.nuit(T); }

  miniPSv(tA[2]+.6,'Je m\'en <span style="color:#c92a2a">souviens</span> !',{y:215,fs:58,x:140,w:800});
  const f=K.film({ titre:'La brochette de fruits', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tPlat-.6&&T<tA[0]-.2?g.montre():(T>=tA[0]-.2?g.regarde():g.ouvre());
      else if(T<r) T<tHop+.3?g.donne():(T<K.fin('01-question')?(T<tQuelle?g.montre():g.ouvre()):g.ecoute());
      else if(T<jeu) T<tSoul+.4?g.donne():(T>=tRose-.3?g.fier():g.montre());
      else if(T<tBye-.2) T>=tCacheJ-.4&&T<tMemeJ?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
