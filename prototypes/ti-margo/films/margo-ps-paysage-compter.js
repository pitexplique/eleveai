/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 05 : « Les bougies du doudou » (micro ps_quantite_compter), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§3). J'en ajoute un, et encore un : le dernier mot dit, c'est combien. Mot nouveau : trois.
   Question : combien de ballons ? → la carte BLEUE, à droite (trois doigts). 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

FILMS['compter']=function(outils){
  const DUR={'00-accroche':10.219,'01-encore-une':9.776,'02-trois':8.346,'03-question':14.448,'03b-reponse':13.721,'04-jeu':15.586};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {FIN,fond,dev,m}=K, [acc,bou,tro,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tOh=m0('Oh');
  const m1=m('01-encore-une'), tP=[m1('pose')+.2,m1('encore',1),m1('encore',2)], tDeux=m1('deux'), tTrois=m1('trois');
  const m2=m('02-trois'), tAns=m2('ans'), tJoy=m2('Joyeux');
  const mq=m('03-question'), tB=[mq('Un'),mq('encore',1),mq('encore',2)], tComb=mq('combien');
  const mr=m('03b-reponse'), tR=[mr('Un'),mr('encore',1),mr('encore',2)], tTr=mr('trois',2), tCarte=mr('carte');
  const mj=m('04-jeu'), tBo=[mj('boite',1),mj('boite',2),mj('boite',3)], tCombJ=mj('combien'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,760); g.addColorStop(0,'#fde9c9'); g.addColorStop(1,'#fbdcb0'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    c.fillStyle='rgba(255,255,255,.35)'; for(let x=30;x<1920;x+=120) c.fillRect(x,0,46,780);
    /* une fenêtre au fond, à gauche */
    c.fillStyle='#fff'; c.strokeStyle='#c99a5b'; c.lineWidth=8; c.beginPath(); c.roundRect(40,140,420,400,18); c.fill(); c.stroke();
    g=c.createLinearGradient(0,160,0,520); g.addColorStop(0,'#a8d8f5'); g.addColorStop(1,'#dff2fb'); c.fillStyle=g; c.fillRect(62,162,376,356);
    nuagePS(c,200,280,.7); c.strokeStyle='#c99a5b'; c.lineWidth=10; c.beginPath(); c.moveTo(250,160); c.lineTo(250,520); c.moveTo(62,340); c.lineTo(438,340); c.stroke();
    /* le sol en bois */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b97a3e'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(120,70,30,.3)'; c.lineWidth=4; for(let y=820;y<1080;y+=56){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#f3d2a2'; c.fillRect(0,766,1920,18);
    /* la guirlande de fanions */
    c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(560,40); c.quadraticCurveTo(1060,170,1560,40); c.stroke();
    const F=['#e03131','#ffd43b','#4dabf7','#69db7c','#f783ac','#ff922b','#9775fa'];
    for(let k=0;k<9;k++){ const u=(k+.5)/9, x=560+1000*u, y=40+2*(1-u)*u*130; c.fillStyle=F[k%7]; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-38,y); c.lineTo(x+38,y); c.lineTo(x,y+80); c.closePath(); c.fill(); c.stroke(); } }

  /* la table et le gros gâteau (trois places bien écartées) */
  const PL=[790,940,1090];
  function tablePS(c){ ombrePS(c,940,945,380,30,.3); c.fillStyle='#c98a4b'; c.strokeStyle='#7c4f30'; c.lineWidth=6;
    for(const x of [660,1200]){ c.beginPath(); c.roundRect(x,730,40,210,8); c.fill(); c.stroke(); }
    c.fillStyle='#fff'; c.strokeStyle='#d0b7d8'; c.beginPath(); c.roundRect(600,700,680,46,14); c.fill(); c.stroke();
    c.fillStyle='#f3d9fa'; for(let x=620;x<1270;x+=60){ c.beginPath(); c.arc(x+30,746,26,0,Math.PI); c.fill(); } }
  function gateauPS(c){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(940,700,300,30,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=6; c.beginPath(); c.roundRect(700,500,480,195,[24,24,10,10]); c.fill(); c.stroke();
    c.fillStyle='#fff4e6'; c.beginPath(); c.moveTo(700,530); c.lineTo(700,520); c.quadraticCurveTo(700,500,724,500); c.lineTo(1156,500); c.quadraticCurveTo(1180,500,1180,520); c.lineTo(1180,540);
    for(let x=1180;x>700;x-=60){ c.quadraticCurveTo(x-15,600,x-30,545); c.quadraticCurveTo(x-45,580,x-60,540); } c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; for(const [x,y] of [[760,640],[860,610],[990,650],[1100,620],[1140,660],[820,670]]){ c.beginPath(); c.arc(x,y,9,0,7); c.fill(); } }
  /* une grosse bougie : (x, yBas) ; l = sa lumière */
  function bougiePS(c,x,yBas,T,l=0,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); lueurPS(c,x,yBas-120,120,170,l);
    c.fillStyle='#fff'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.roundRect(x-24,yBas-150,48,152,10); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-24,yBas-150,48,152,10); c.clip(); c.fillStyle='#74c0fc'; for(let y=yBas-150;y<yBas;y+=44){ c.beginPath(); c.moveTo(x-30,y+30); c.lineTo(x+30,y); c.lineTo(x+30,y+18); c.lineTo(x-30,y+48); c.fill(); } c.restore();
    c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x,yBas-150); c.lineTo(x,yBas-166); c.stroke();
    const f=1+.08*Math.sin(T*9+x); c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(x,yBas-196,19*f,34*f,0,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x,yBas-188,10,20,0,0,7); c.fill(); c.restore(); }
  /* la chaise et le doudou au chapeau pointu */
  function chaisePS(c,x,y){ c.fillStyle='#e8590c'; c.strokeStyle='#8a3a07'; c.lineWidth=6; c.lineJoin='round';
    for(const dx of [-120,96]){ c.beginPath(); c.roundRect(x+dx,y,24,210,6); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(x+96,y-300,24,310,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-6,y-300,126,34,10); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-140,y-14,280,36,10); c.fill(); c.stroke(); }
  function doudouPS(c,x,yBas,s,l=0){ doudouMA(c,x,yBas,s,'ours',{lueur:l});
    c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-178); c.lineTo(30,-178); c.lineTo(-6,-262); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; for(const [dx,dy] of [[-12,-196],[8,-220],[-4,-240]]){ c.beginPath(); c.arc(dx,dy,6,0,7); c.fill(); } c.beginPath(); c.arc(-6,-266,11,0,7); c.fill(); c.restore(); }

  /* les ballons accrochés à la chaise */
  const BAL=[[760,330,'#e03131','#a51111'],[960,270,'#ffd43b','#c99a06'],[1160,330,'#f783ac','#c2255c']];
  function ballonPS(c,x,y,coul,bord,l,z){ if(z<=0) return; const k=.4+.6*douxE(Math.min(1,z)); lueurPS(c,x,y,150,170,l);
    c.save(); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+122*k); c.bezierCurveTo(x+10,y+250,(x+980)/2,470,980,486); c.stroke(); c.translate(x,y); c.scale(k,k);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,100,118,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-14,128); c.lineTo(14,128); c.lineTo(0,114); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-38,-46,20,34,-.5,0,7); c.fill(); c.restore(); }
  /* une grande carte de couleur avec une main dessinée ; doigts = la lumière de chaque doigt levé */
  const CV=[1440,560,'#69db7c','#2b8a3e',2], CB=[1770,560,'#74c0fc','#1864ab',3], WC=290, HC=470;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.4, hx=x+46, hy=y+HC/2-82; const B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,60,60,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }

  /* les boîtes de la tour (le jeu) */
  const BOI=[[1240,940,'#d9a066','#8a5a2b'],[1240,760,'#e03131','#8f1d1d'],[1240,580,'#4dabf7','#1864ab']];
  function boitePS(c,x,yBas,coul,bord,l,z){ if(z<=0) return; const dy=-260*(1-douxE(Math.min(1,z))); lueurPS(c,x,yBas-90+dy,250,140,l);
    c.save(); c.globalAlpha=Math.min(1,z*1.5); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.roundRect(x-215,yBas-176+dy,430,172,14); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-195,yBas-150+dy,390,26); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=i=>entreE(T,tBo[i]-.6,tBo[i]+.1), lt=luPS(T,tCombJ-.2);
      ombrePS(fond,1240,945,230,30,.35); BOI.forEach((b,i)=>boitePS(fond,...b,Math.max(lt,luPS(T,tBo[i],tBo[i]+1.2)),z(i))); }
    else if(T>=q){ const enR=T>=r, rep=i=>enR?Math.max(luPS(T,tR[i]),0):luPS(T,tB[i]+.15,tB[i]+1.2), zc=entreE(T,tComb-.4,tComb+.4);
      chaisePS(fond,872,770);
      haloPS(fond,carteTrace(CB[0],CB[1]),enR?luPS(T,tCarte):0,{ep:40}); haloPS(fond,carteTrace(CV[0],CV[1]),enR?luPS(T,tCarte):0,{pale:true});
      BAL.forEach(([x,y,co,bo],i)=>ballonPS(fond,x,y,co,bo,rep(i),entreE(T,tB[i]-.5,tB[i]+.2)));
      cartePS(fond,CV,zc); cartePS(fond,CB,zc,enR?tR.map(t=>luPS(T,t)):[]); }
    else { const enB=T>=bou, tous=Math.max(luPS(T,tTrois),T>=tro?1:0);
      tablePS(fond); gateauPS(fond); chaisePS(fond,1560,720); doudouPS(fond,1560,712,1.75,T>=tro?luPS(T,tAns,tJoy+2):0);
      PL.forEach((x,i)=>{ if(!enB) return; const z=entreE(T,tP[i]-.5,tP[i]+.1), y=505-140*(1-douxE(z)); const l=i<2?Math.max(luPS(T,tDeux,tP[2]-.2),tous):tous; bougiePS(fond,x,y,T,l,z); }); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(tro+1,'Un, et encore un,<br>et encore un : <span style="color:#d9480f">trois</span> !',{y:22,fs:78,x:700,w:1160});
  const f=K.film({ titre:'Les bougies du doudou', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(300); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<tOh) g.montre();
      else if(T<bou) g.ouvre();
      else if(T<tro) tP.some(t=>T>=t-.6&&T<t+.4)?g.donne():g.regarde();
      else if(T<q) g.fier();
      else if(T<r) T<K.fin('03-question')?(T<tComb?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tCarte?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
