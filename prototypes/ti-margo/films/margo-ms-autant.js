/* MOYENNE SECTION, SHORT 02 « Les parapluies de la sortie » (ms_comparer_autant), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §2.
   Il pleut à la sortie de l'école ; quatre copains en ciré (sans prénom) attendent sous l'auvent. Un parapluie pour chaque copain.
   Question : trois seaux à parapluies, JAUNE (4) à gauche, rouge (5) au milieu, bleu (3) à droite → le jaune. 12 s de silence. */
FILMS['autant']=function(outils){
  /* relecture 4 : copains plus grands (1,1), plus espacés ; parapluies ouverts un peu moins larges : ils ne se touchent plus */
  const CS=1.1, QF=800, QX=[120,360,600,840], CIRE=['#fd7e14','#7950f2','#40c057','#e64980'], PEAU=['#f1c27d','#8d5524','#e0ac69','#c68642'];
  const SX=[190,540,890], SB=1060, SN=[4,5,3], SCOUL=[['#ffd43b','#e67700'],['#ff6b6b','#c92a2a'],['#74c0fc','#1864ab']], PCOUL=['#fab005','#e03131','#1c7ed6'], HT=845, PAS=48;
  const DUR={'00-accroche':10.846,'01-question':10.846,'01b-reponse':12.053,'02-jeu':16.389};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tPleut=a0('pleut'), tAttendent=a0('attendent'), tChaque0=a0('chaque');
  const mq=m('01-question'), tSeaux=mq('seaux'), tParapluies=mq('parapluies'), tCopainsQ=mq('copains'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tUn=mr('un'), tManque=mr('manque'), tReste=mr('reste'), tAutant=mr('autant');
  const mj=m('02-jeu'), tChaussures=mj('chaussures'), tChaussette=mj('chaussette'), tAutantJ=mj('autant'), tBye=mj('bientot');
  /* le k-ième parapluie jaune part au « Un parapluie », un toutes les 0,35 s */
  const VOL=k=>[tUn-.2+k*.35,tUn+.8+k*.35];

  function decor(c){ c.fillStyle='#a5b4c4'; c.fillRect(0,0,1080,140);
    /* l'école : le mur, le toit, les fenêtres, la porte */
    c.fillStyle='#fff3bf'; c.fillRect(0,120,1080,640); c.fillStyle='#e8590c'; c.fillRect(0,110,1080,26);
    c.fillStyle='#d0ebff'; c.strokeStyle='#868e96'; c.lineWidth=6; for(const x of [60,250,690,880]){ c.beginPath(); c.roundRect(x,150,150,100,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+75,150); c.lineTo(x+75,250); c.stroke(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(460,170,160,590,[20,20,0,0]); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(596,480,12,0,7); c.fill();
    /* la cour mouillée */
    const g=c.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#adb5bd'); g.addColorStop(1,'#868e96'); c.fillStyle=g; c.fillRect(0,760,1080,1160);
    c.fillStyle='rgba(116,192,252,.45)'; for(const [x,y,w] of [[90,1240,110],[980,1300,90],[300,1820,160],[860,1800,140]]){ c.beginPath(); c.ellipse(x,y,w,w*.22,0,0,7); c.fill(); } }
  /* la pluie : de petits traits obliques ; pas sous l'auvent */
  function pluie(c,T,auvent){ c.save(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=4; c.lineCap='round';
    for(let k=0;k<70;k++){ const x=(k*157+T*120)%1120-20, y=(k*263+T*760)%1800+120; if(auvent&&y>380&&y<QF&&x>10&&x<1070) continue; c.beginPath(); c.moveTo(x,y); c.lineTo(x-10,y+34); c.stroke(); } c.restore(); }
  function auvent(c){ c.save(); c.fillStyle='#868e96'; for(const x of [16,1050]) c.fillRect(x,420,14,QF-420); for(let k=0;k<10;k++){ c.fillStyle=k%2?'#fff':'#2f9e44'; c.fillRect(10+k*106,380,106,52); } c.strokeStyle='#1b5e20'; c.lineWidth=5; c.strokeRect(10,380,1060,52); c.restore(); }
  /* un copain en ciré, capuche sur la tête : (x, yBas) = les bottes ; la main droite tendue en (x + 68 s, yBas − 134 s) */
  function copain(c,x,yBas,k,l=0){ const s=CS; if(l>0) lueurMS(c,x,yBas-150*s,120*s,190*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5;
    c.fillStyle='#343a40'; for(const d of [-1,1]){ c.beginPath(); c.roundRect(d*24-17,-56,34,56,8); c.fill(); c.stroke(); }
    c.fillStyle=CIRE[k]; c.beginPath(); c.moveTo(-40,-214); c.lineTo(40,-214); c.lineTo(64,-48); c.lineTo(-64,-48); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.3)'; c.beginPath(); c.moveTo(0,-206); c.lineTo(0,-56); c.stroke(); c.fillStyle='#fff'; for(const y of [-180,-140,-100]){ c.beginPath(); c.arc(8,y,5,0,7); c.fill(); }
    c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.fillStyle=CIRE[k]; c.beginPath(); c.roundRect(-58,-200,24,96,12); c.fill(); c.stroke();
    c.save(); c.translate(38,-196); c.rotate(-.5); c.beginPath(); c.roundRect(-12,0,24,74,12); c.fill(); c.stroke(); c.restore();
    c.fillStyle=PEAU[k]; c.beginPath(); c.arc(68,-134,13,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-46,-100,12,0,7); c.fill(); c.stroke();
    c.fillStyle=CIRE[k]; c.beginPath(); c.arc(0,-252,54,0,7); c.fill(); c.stroke(); c.fillStyle=PEAU[k]; c.beginPath(); c.arc(0,-246,40,0,7); c.fill();
    c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*14,-250,5,0,7); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-236,12,.25,Math.PI-.25); c.stroke(); c.restore(); }
  /* un parapluie : (x, y) = la poignée, a = l'angle (0 : la toile en haut), o = ouvert (0 → 1), k = la taille (0,8 dans le seau) */
  function parapluie(c,x,y,a,o,coul,l=0,k=1){ const s=CS*k; c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); if(l>0) lueurMS(c,0,-150,70+60*o,150,l); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-262); c.stroke(); c.beginPath(); c.arc(10,0,10,Math.PI,0,true); c.stroke();
    const B=-70-140*o, Y=-250-16*o, W=20+70*o; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5;
    c.beginPath(); c.moveTo(-W,B); c.bezierCurveTo(-W,Y+(B-Y)*.15,-W*.35,Y,0,Y); c.bezierCurveTo(W*.35,Y,W,Y+(B-Y)*.15,W,B);
    if(o>.4){ const n=4; for(let i=n;i>0;i--){ const x0=-W+2*W*i/n, x1=-W+2*W*(i-1)/n; c.quadraticCurveTo((x0+x1)/2,B-16*o,x1,B); } } else c.lineTo(-W,B);
    c.closePath(); c.fill(); c.stroke(); if(o>.4){ c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; for(const d of [-.5,0,.5]){ c.beginPath(); c.moveTo(0,Y); c.lineTo(d*W,B-8); c.stroke(); } } c.restore(); }
  /* un seau à parapluies, sa face avant par-dessus les manches */
  function seau(c,i,{l=0,pale=0}={}){ const x=SX[i], [cl,cf]=SCOUL[i], f=cc=>cc.roundRect(x-130,SB-110,260,120,30);
    if(pale>0) haloMS(c,f,pale,{pale:true}); if(l>0) haloMS(c,f,l);
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=8; c.beginPath(); c.moveTo(x-120,SB-100); c.lineTo(x+120,SB-100); c.lineTo(x+92,SB); c.lineTo(x-92,SB); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=5; for(const y of [SB-75,SB-25]){ c.beginPath(); c.moveTo(x-114+(y-SB+100)*.28,y); c.lineTo(x+114-(y-SB+100)*.28,y); c.stroke(); } c.restore(); }
  const place=(i,k)=>SX[i]+(k-(SN[i]-1)/2)*PAS;
  function chaussette(c,x,yBas,coul,l=0){ if(l>0) lueurMS(c,x,yBas-70,70,100,l); c.save(); c.translate(x,yBas); c.scale(.72,.72); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-34,-190); c.lineTo(26,-190); c.lineTo(26,-60); c.quadraticCurveTo(70,-58,70,-24); c.quadraticCurveTo(70,0,40,0); c.lineTo(-14,0); c.quadraticCurveTo(-34,0,-34,-24); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-31,-176,54,16); c.fillRect(-31,-148,54,12); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,820); fond.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1080;x+=150) fond.fillRect(x,0,64,820);
      { const g=fond.createLinearGradient(0,820,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); fond.fillStyle=g; fond.fillRect(0,820,1080,1100); fond.fillStyle='#fff'; fond.fillRect(0,798,1080,24);
        fond.strokeStyle='rgba(138,90,43,.26)'; fond.lineWidth=4; for(let y=880,d=60;y<1920;y+=d,d+=8){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); } }
      const XC=[170,400,630,860], col=['#e03131','#1c7ed6','#2f9e44','#7048e8'], lj=luMS(T,tAutantJ-.3,tBye)*.6;
      XC.forEach((x,k)=>{ const zs=entreE(T,tChaussures-.5+k*.15,tChaussures+k*.15); if(zs<=0) return;
        const u=entreE(T,tChaussette-.4+k*.3,tChaussette+.4+k*.3); if(u>0){ const [a,b]=volMA([x-10,800],[x-10,960],u,0); fond.save(); fond.globalAlpha=Math.min(1,u*2); chaussette(fond,a,b,col[k],lj); fond.restore(); }
        fond.save(); fond.globalAlpha=zs; if(lj>0) lueurMS(fond,x,980,120,70,lj*.6); chaussureMA(fond,x,1000,1.3,'#ffd43b'); fond.restore(); });
      K.nuit(T); return; }
    const R=T>=r, Q=T>=q;
    pluie(fond,T,!Q);
    if(!Q){ auvent(fond); const l=Math.max(luMS(T,tAttendent-.3,tChaque0-.4)*.8,luMS(T,tChaque0-.3)*.6); QX.forEach((x,k)=>copain(fond,x,QF,k,l));
      if(T<acc+3) ceintureMS(fond,540,1000,.7);
      K.nuit(T); return; }
    /* la question : les copains, les trois seaux */
    QX.forEach((x,k)=>{ let l=!R?luMS(T,tCopainsQ-.3,K.fin('01-question'))*.7:0; if(R) l=Math.max(T>=VOL(k)[1]?luMS(T,VOL(k)[1]-.2,tManque-.3)*.5:0,luMS(T,tManque-.3,tReste-.3)*.8,luMS(T,tAutant-.3)*.8); copain(fond,x,QF,k,l); });
    for(let i=0;i<3;i++){ const pale=!R?luMS(T,tSeaux-.4)*.6:0, l=R&&i===0?Math.max(luMS(T,tJaune-.3,tUn+.2),luMS(T,tReste-.3,tAutant-.3)*.8,luMS(T,tAutant-.3)):0;
      for(let k=0;k<SN[i];k++){ if(i===0&&R&&T>=VOL(k)[0]) continue; parapluie(fond,place(i,k),HT,Math.PI,0,PCOUL[i],!R?luMS(T,tParapluies-.3,tCopainsQ-.3)*.6:0,.72); }
      seau(fond,i,{l,pale}); }
    /* les parapluies jaunes s'envolent un par un vers une main, puis s'ouvrent */
    if(R) for(let k=0;k<4;k++){ const [a,b]=VOL(k); if(T<a) continue; const u=entreE(T,a,b), o=douxE(entreE(T,b-.1,b+.5)), hx=QX[k]+68*CS, hy=QF-134*CS;
      const [x,y]=volMA([place(0,k),HT],[hx,hy],u,140); parapluie(u<1?dev:fond,x,y,Math.PI*(1-douxE(u)),o,PCOUL[0],0,.72+.28*douxE(u)); }
    K.nuit(T); }

  /* relecture 4 : la miniature prend la question (les copains sans parapluie, les trois seaux) ; fenêtres de l'école plus haut, le titre ne les couvre plus */
  miniMSv(tCopainsQ+.6,'Un parapluie<br><span style="color:#e8590c">pour chaque copain</span> ?',{y:262,fs:58,x:90,w:900});
  const f=K.film({ titre:'Les parapluies de la sortie', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tAttendent-.3?g.ouvre():(T<tChaque0-.3?g.montre():g.regarde());
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tAutant-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
