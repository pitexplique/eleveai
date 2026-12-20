/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 22 : « Les fanions de la fête » (micro ps_motif_copier), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§21, numéro 22 à la suite du lot 2). Je fais la même guirlande que celle d'en haut.
   La place du village en fête ; la ficelle d'en haut (rose, vert, rose), celle de Ti Margo juste dessous, fanion sous fanion.
   Question : quel fanion je mets ? Deux fanions qui attendent sur une ficelle basse → le ROSE, à droite ; le vert, à gauche.
   12 s de silence.
   ============================================================ */
(function(){ if(typeof doudouMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['motif-copier']=function(outils){
  const DUR={'00-accroche':13.37,'01-question':8.978,'01b-reponse':12.611,'02-jeu':13.713};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFete=m0('fete'), tHaut0=m0('haut'), tRo1=m0('rose',1), tRo2=m0('rose',2), tVe1=m0('vert',1), tVe2=m0('vert',2);
  const mq=m('01-question'), tHautQ=mq('haut'), tQuel=mq('quel');
  const mr=m('01b-reponse'), tDern=mr('dernier'), tRoseR=mr('rose',2), tPr=[mr('rose',3),mr('vert'),mr('rose',4)], tMemeR=mr('meme');
  const mj=m('02-jeu'), tCo1=mj('coussin',1), tDou=mj('doudou'), tCo2=mj('coussin',2), tMemeJ=mj('meme'), tBye=mj('bientot');

  const XS=[220,540,860], FH=262, FB=540, W=230, H=215;
  const CO={rose:['#f783ac','#c2255c'],vert:['#69db7c','#2b8a3e']};

  function decor(c){ /* le ciel, les façades du village */
    let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,1010);
    for(const [x,w,h,co] of [[0,300,560,'#ffe8cc'],[300,260,640,'#fff3bf'],[560,280,590,'#ffd8a8'],[840,240,620,'#e6fcf5']]){
      c.fillStyle=co; c.fillRect(x,1010-h,w,h); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x-10,1010-h); c.lineTo(x+w/2,1010-h-70); c.lineTo(x+w+10,1010-h); c.closePath(); c.fill();
      c.fillStyle='#a5d8ff'; c.strokeStyle='#868e96'; c.lineWidth=5; for(const dx of [.25,.62]){ c.beginPath(); c.roundRect(x+w*dx,1010-h*.45,w*.2,110,6); c.fill(); c.stroke(); } }
    /* les lampions, tout en haut */
    c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(0,120); c.quadraticCurveTo(540,200,1080,120); c.stroke();
    for(const [x,co] of [[140,'#ff8787'],[340,'#ffd43b'],[540,'#74c0fc'],[740,'#ff8787'],[940,'#ffd43b']]){ const y=120+80*(1-((x-540)/540)**2)*.9; c.fillStyle=co; c.beginPath(); c.ellipse(x,y+34,30,38,0,0,7); c.fill(); c.fillStyle='#495057'; c.fillRect(x-14,y-6,28,10); }
    /* les deux poteaux */
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; for(const x of [24,1056]){ c.beginPath(); c.roundRect(x-16,220,32,790,8); c.fill(); c.stroke(); }
    /* la place pavée */
    g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#ced4da'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.strokeStyle='rgba(73,80,87,.25)'; c.lineWidth=4; for(let y=1060;y<1920;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); for(let x=(y%140?0:60);x<1080;x+=120){ c.beginPath(); c.moveTo(x,y-70); c.lineTo(x,y); c.stroke(); } }
    c.fillStyle='#868e96'; c.fillRect(0,1002,1080,12); }

  /* une ficelle d'un poteau à l'autre */
  function ficelle(c,y,x0=24,x1=1056){ c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo((x0+x1)/2,y+12,x1,y); c.stroke(); }
  /* un grand fanion pendu par le haut : milieu x, haut y */
  function fanion(c,x,y,co,l=0){ lueurPS(c,x,y+H*.4,W*.65,H*.62,l); const [cl,cf]=CO[co]; c.save(); c.lineJoin='round';
    c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.moveTo(x-W/2,y); c.lineTo(x+W/2,y); c.lineTo(x,y+H); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(x-W/2+30,y+14); c.lineTo(x-10,y+14); c.lineTo(x-W/2+78,y+H*.5); c.closePath(); c.fill();
    c.fillStyle=cf; c.fillRect(x-W/2-6,y-8,W+12,16); c.restore(); }
  /* la place vide qui brille */
  function place(c,x,y,T){ const p=.55+.45*Math.sin(T*4); haloPS(c,cc=>{ cc.moveTo(x-W/2,y); cc.lineTo(x+W/2,y); cc.lineTo(x,y+H); cc.closePath(); },.5+.5*p,{ep:18});
    c.save(); c.setLineDash([20,14]); c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(x-W/2,y); c.lineTo(x+W/2,y); c.lineTo(x,y+H); c.closePath(); c.stroke(); c.restore(); }
  /* un fanion qui vole : de (x0, y0) à (x1, y1), u = 0 → 1 */
  function vole(c,[x0,y0],[x1,y1],u,co,l=0,s0=1){ const v=douxE(u), s=s0+(1-s0)*v; c.save(); c.translate(x0+(x1-x0)*v,y0+(y1-y0)*v-110*Math.sin(Math.PI*v)); c.scale(s,s); fanion(c,0,0,co,l); c.restore(); }
  /* un fanion qui attend sur la ficelle basse, un peu plus petit (0,9) : loin des pointes du dessus et du sol */
  const SA=.9; function fanionA(c,x,y,co){ c.save(); c.translate(x,y); c.scale(SA,SA); fanion(c,0,0,co); c.restore(); }
  /* le panier des fanions, par terre à gauche de Ti Margo */
  function panier(c){ const x=190, y=1740; ombrePS(c,x,y+6,150,18,.3);
    for(const [dx,co,a] of [[-50,'rose',-.25],[40,'vert',.2],[0,'rose',0]]){ c.save(); c.translate(x+dx,y-150); c.rotate(a); c.scale(.55,.55); fanion(c,0,-60,co); c.restore(); }
    c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-140,y-150); c.lineTo(x+140,y-150); c.lineTo(x+115,y); c.lineTo(x-115,y); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; for(let k=y-128;k<y;k+=24){ c.beginPath(); c.moveTo(x-140,k); c.lineTo(x+140,k); c.stroke(); } c.restore(); }
  const PB=[190,1560];

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* le canapé : coussin, doudou, coussin ; dessous, par terre, la même file */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,760); fond.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1080;x+=90) fond.fillRect(x,0,38,760);
      { const g=fond.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); fond.fillStyle=g; fond.fillRect(0,760,1080,1160); }
      fond.strokeStyle='rgba(92,58,30,.22)'; fond.lineWidth=4; for(let x=0;x<1080;x+=110){ fond.beginPath(); fond.moveTo(x,760); fond.lineTo(x+(x-540)*.6,1920); fond.stroke(); } fond.fillStyle='#fff'; fond.fillRect(0,752,1080,14);
      fond.fillStyle='#4dabf7'; fond.strokeStyle='#1864ab'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(70,300,940,250,40); fond.fill(); fond.stroke();
      fond.beginPath(); fond.roundRect(40,480,1000,180,40); fond.fill(); fond.stroke(); fond.fillStyle='#1864ab'; fond.fillRect(110,660,40,50); fond.fillRect(930,660,40,50);
      const xs=[250,540,830], file=(y,ts,d)=>{ ts.forEach((t,i)=>{ const z=entreE(T,t-.6,t); if(z<=0) return; fond.save(); fond.globalAlpha=z;
        if(i===1) doudouMA(fond,xs[i],y+70,1.25,'ours'); else coussinMA(fond,xs[i],y,250,'#ffd43b'); fond.restore(); }); };
      file(410,[tCo1,tDou,tCo2]); file(890,[tMemeJ-.4,tMemeJ-.15,tMemeJ+.1]); }
    else { ficelle(fond,FH); ficelle(fond,FB);
      const haut=['rose','vert','rose'], enQ=T>=q, enR=T>=r;
      haut.forEach((co,i)=>{ let l=0;
        if(!enQ) l=i===0?luPS(T,tRo1-.25,tRo2+.6):i===1?luPS(T,tVe1-.25,tVe2+.6):luPS(T,tHaut0-.3,tHaut0+1.2)*.5;
        else if(enR) l=Math.max(i===2?luPS(T,tDern-.3,tRoseR-.2):0,luPS(T,tPr[i]-.15,tPr[i]+.5)*.9,luPS(T,tMemeR-.3));
        else l=luPS(T,tHautQ-.3,tHautQ+1.3)*.6;
        fanion(fond,XS[i],FH,co,l); });
      if(!enQ){ if(!window.MINI) panier(fond);   /* miniature : pas de panier sous le badge « Dessin animé » */ const pose=[tRo2,tVe2];
        ['rose','vert'].forEach((co,i)=>{ const u=entreE(T,pose[i]-.8,pose[i]+.05); if(u>0) vole(fond,PB,[XS[i],FB],u,co); });
        if(T<acc+3.5) ceinturePS(fond,540,905,.8); }
      else { const sien=['rose','vert'];
        sien.forEach((co,i)=>fanion(fond,XS[i],FB,co,enR?Math.max(luPS(T,tPr[i]-.15,tPr[i]+.5)*.9,luPS(T,tMemeR-.3)):0));
        /* la ficelle basse et ses deux fanions qui attendent : vert à gauche, rose à droite */
        const Y3=782, VE=[230,Y3], RO=[850,Y3], monte=enR?entreE(T,tRoseR-.7,tRoseR+.1):0;
        fond.strokeStyle='#5c3a1e'; fond.lineWidth=6; fond.beginPath(); fond.moveTo(24,Y3); fond.quadraticCurveTo(540,Y3+12,1056,Y3); fond.stroke();
        if(monte<1) place(fond,XS[2],FB,T);
        fanionA(fond,VE[0],VE[1],'vert');
        if(monte<=0) fanionA(fond,RO[0],RO[1],'rose');
        else vole(fond,RO,[XS[2],FB],monte,'rose',Math.max(luPS(T,tRoseR-.4),luPS(T,tPr[2]-.15,tPr[2]+.5)*.9),SA); } }
    K.nuit(T); }

  miniPSv(acc+12.6,'Je fais la <span style="color:#c2255c">même</span><br>guirlande !',{y:790,fs:60,x:400,w:640});  /* à droite : loin de la pointe du fanion rose */
  const f=K.film({ titre:'Les fanions de la fête', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) [tRo2,tVe2].some(t=>T>=t-.9&&T<t+.2)?g.donne():(T>=tHaut0-.6&&T<tHaut0+.8?g.montre():(T>=tVe2+.2?g.fier():g.regarde()));
      else if(T<r) T<K.fin('01-question')?(T<tQuel?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tRoseR-.9&&T<tRoseR+.2?g.donne():(T>=tMemeR-.3?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
