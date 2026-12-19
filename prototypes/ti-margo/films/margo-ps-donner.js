/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 02 : « Le château de sable » (micro ps_quantite_donner), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§2). Je donne deux, et je m'arrête.
   Question : sur quelle serviette y a-t-il deux galets ? → la serviette JAUNE, à droite (la verte en a trois : « trop »). 12 s de silence.
   ============================================================ */
FILMS['donner']=function(outils){
  const DUR={'00-accroche':15.385,'01-question':8.286,'01b-reponse':12.595,'02-jeu':11.097};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tChat=m0('château'), tC=[m0('coquillage',1),m0('coquillage',2)], tDeux0=m0('deux',2), tStop=m0('Stop');
  const mq=m('01-question'), tGq=mq('galets');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tG=[mr('galet',1),mr('galet',2)], tGalets=mr('galets'), tVerte=mr('verte'), tTrop=mr('trop');
  const mj=m('02-jeu'), tDeuxJ=mj('deux',1), tLivres=mj('livres'), tDeuxJ2=mj('Deux',2), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#99d4f5'); g.addColorStop(1,'#e3f4fd'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(900,300,80,0,7); c.fill(); nuagePS(c,300,290,1.1,'#f6fbfe');
    g=c.createLinearGradient(0,420,0,570); g.addColorStop(0,'#3b9fe0'); g.addColorStop(1,'#74c0fc'); c.fillStyle=g; c.fillRect(0,420,1080,150);
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; c.lineCap='round'; for(const [x,y] of [[140,450],[520,470],[860,445],[330,520],[760,530]]){ c.beginPath(); c.moveTo(x-40,y); c.quadraticCurveTo(x,y-14,x+40,y); c.stroke(); }
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(0,560); for(let x=0;x<=1080;x+=60) c.quadraticCurveTo(x+30,546,x+60,560); c.lineTo(1080,576); c.lineTo(0,576); c.fill();
    g=c.createLinearGradient(0,560,0,1920); g.addColorStop(0,'#f6e2b3'); g.addColorStop(1,'#e8c98a'); c.fillStyle=g; c.fillRect(0,570,1080,1350);
    c.fillStyle='rgba(201,162,74,.35)'; for(let k=0;k<80;k++){ c.beginPath(); c.arc((k*163)%1080,620+(k*89)%1280,4,0,7); c.fill(); } }

  /* le château de sable : (x, yBas), s ; deux tours ; l = lumière des tours */
  const TOUR=[-160,160];
  function chateauPS(c,x,yBas,s,l=0){ c.save(); c.translate(x,yBas); c.scale(s,s); ombrePS(c,0,0,300,30,.25); c.lineJoin='round';
    c.fillStyle='#f2cf86'; c.strokeStyle='#b8903f'; c.lineWidth=7;
    c.beginPath(); c.roundRect(-270,-200,540,200,14); c.fill(); c.stroke();
    TOUR.forEach(dx=>{ if(l>0) lueurPS(c,dx,-360,140,190,l); c.fillStyle='#f2cf86'; c.beginPath(); c.roundRect(dx-85,-470,170,290,10); c.fill(); c.stroke();
      for(const k of [-1,0,1]){ c.beginPath(); c.rect(dx+k*58-22,-510,44,44); c.fill(); c.stroke(); } });
    c.fillStyle='#c9a24a'; c.beginPath(); c.moveTo(-55,0); c.lineTo(-55,-90); c.arc(0,-90,55,Math.PI,0); c.lineTo(55,0); c.closePath(); c.fill();
    c.fillStyle='rgba(184,144,63,.5)'; for(const [dx,dy] of [[-200,-120],[210,-70],[-150,-300],[170,-260]]){ c.beginPath(); c.arc(dx,dy,7,0,7); c.fill(); } c.restore(); }
  /* un gros coquillage en éventail : (x, y) le bas ; s = 1 → 130 px */
  function coquillagePS(c,x,y,s,l=0){ if(l>0) lueurPS(c,x,y-55*s,110*s,100*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#ffc9a9'; c.strokeStyle='#d9480f'; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.arc(0,0,68,Math.PI*1.08,Math.PI*1.92); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); for(let k=1;k<5;k++){ const a=Math.PI*(1.08+k*.168); c.moveTo(0,0); c.lineTo(68*Math.cos(a),68*Math.sin(a)); } c.stroke();
    c.fillStyle='#ffa8a8'; c.beginPath(); c.roundRect(-24,-8,48,18,6); c.fill(); c.stroke(); c.restore(); }
  /* un gros galet gris */
  function galetPS(c,x,y,l=0){ if(l>0) lueurPS(c,x,y,100,80,l); ombrePS(c,x,y+40,64,12,.25); c.fillStyle='#adb5bd'; c.strokeStyle='#5c636a'; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,74,54,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-20,y-18,22,9,-.2,0,7); c.fill(); }
  /* une serviette de plage à rayures : (x, y) le milieu */
  const SERV=(x,y)=>c=>c.roundRect(x-225,y-160,450,320,24);
  function serviettePS(c,x,y,coul,raie,bord){ c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7; c.beginPath(); c.roundRect(x-215,y-150,430,300,18); c.fill();
    c.save(); c.clip(); c.fillStyle=raie; for(let k=0;k<4;k++) c.fillRect(x-215+30+k*110,y-150,48,300); c.restore(); c.beginPath(); c.roundRect(x-215,y-150,430,300,18); c.stroke(); }
  /* un gros livre fermé, debout */
  function livrePS(c,x,yBas,coul,bord,z,l){ if(z<=0) return; const k=douxE(Math.min(1,z)); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(x,yBas-120*(1-k)); if(l>0) lueurPS(c,0,-210,220,250,l);
    ombrePS(c,0,0,170,20,.3); c.fillStyle='#fff9db'; c.strokeStyle=bord; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.roundRect(-140,-410,290,410,14); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.roundRect(-160,-420,290,420,18); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-160,-420,40,420);
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.arc(-5,-250,60,0,7); c.fill(); c.restore(); }

  const XC=420, YC=1000, PILE=[[820,1010],[970,1000],[895,900]];
  function dessiner(T){ K.debut();
    if(T>=jeu){ livrePS(fond,300,1000,'#e8590c','#a63c06',entreE(T,tDeuxJ-.9,tDeuxJ-.2),Math.max(luPS(T,tDeuxJ-.1,tDeuxJ2-.4),luPS(T,tDeuxJ2-.1)));
      livrePS(fond,790,1000,'#1c7ed6','#0b4f8a',entreE(T,tDeuxJ-.6,tDeuxJ+.1),Math.max(luPS(T,tLivres-.1,tDeuxJ2-.4),luPS(T,tDeuxJ2-.1))); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.globalAlpha=z;
      chateauPS(fond,540,610,.5,0); TOUR.forEach(dx=>coquillagePS(fond,540+dx*.5,610-500*.5,.8));
      const CR=[[440,660],[640,660]]; CR.forEach(([x,y])=>{ lueurPS(fond,x,y,90,40,.6+.4*Math.sin(T*3)); fond.fillStyle='#c9a24a'; fond.beginPath(); fond.ellipse(x,y,64,24,0,0,7); fond.fill(); });
      haloPS(fond,SERV(270,870),enR?luPS(T,tVerte-.1):0,{pale:true}); haloPS(fond,SERV(810,870),enR?luPS(T,tJaune-.1,tGalets+1.2):0,{ep:40});
      serviettePS(fond,270,870,'#8ce99a','#40c057','#2b8a3e'); serviettePS(fond,810,870,'#ffe066','#fab005','#c99a06');
      const trop=enR?douxE(entreE(T,tTrop-.3,tTrop+.6))*Math.max(0,1-entreE(T,tTrop+2.2,tTrop+3)):0;
      [[-85,55],[85,55],[0,-75-trop*40]].forEach(([dx,dy],i)=>galetPS(fond,270+dx,870+dy,i===2&&enR?luPS(T,tTrop-.2)*.8:0));
      [-105,105].forEach((dx,i)=>{ const u=enR?douxE(entreE(T,tGalets+.3+i*.5,tGalets+1.3+i*.5)):0, x0=810+dx, y0=870;
        galetPS(fond,x0+(CR[i][0]-x0)*u,y0+(CR[i][1]-10-y0)*u-Math.sin(u*Math.PI)*120,enR?Math.max(luPS(T,tG[i]-.2,tVerte-.4),0):0); });
      fond.globalAlpha=1; }
    else { const lt=Math.max(luPS(T,tChat-.2,tChat+1.6),luPS(T,tDeux0-.1,tStop+1.5));
      chateauPS(fond,XC,YC,1,lt);
      PILE.forEach(([x,y],i)=>{ const v=i<2?douxE(entreE(T,tC[i]-1,tC[i]-.1)):0, X=XC+TOUR[i], Y=YC-510;
        if(i<2&&v>0) coquillagePS(fond,x+(X-x)*v,y+(Y-y)*v-Math.sin(v*Math.PI)*160,1.35,luPS(T,tC[i]-.1,tC[i]+1.4)); else coquillagePS(fond,x,y,1.35); });
      if(T<acc+3.5) ceinturePS(fond,880,520,.8); }
    K.nuit(T); }

  miniPSv(acc+tStop-acc+.5,'Je donne deux,<br>et <span style="color:#d9480f">stop</span> !',{y:215,fs:66});
  const f=K.film({ titre:'Le château de sable', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tStop-.2?g.stop():(T>=tC[0]-1&&T<tDeux0?g.donne():g.montre());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tGalets&&T<tVerte?g.fier():g.montre();
      else if(T<tBye-.2) T>=tDeuxJ2-.2?g.stop():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.stop(); } });
  return f;
};
