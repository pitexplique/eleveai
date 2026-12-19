/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 06 : « Le bonhomme de neige » (micro ps_quantite_encore_un), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§4). Ajouter un, c'est un seul de plus.
   Question : trois places, deux boutons : quelle pelle ? → la pelle ROUGE, à gauche (un galet). 12 s de silence.
   ============================================================ */
FILMS['encore-un']=function(outils){
  const DUR={'00-accroche':6.034,'01-un-bras':7.014,'02-ajouter':10.138,'03-question':11.399,'03b-reponse':12.584,'04-jeu':14.699};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {FIN,fond,dev,m}=K, [acc,bra,ajo,q,r,jeu]=K.t;
  const m1=m('01-un-bras'), tMets=m1('mets'), tB1=m1('bras',1), tIci=m1('ici'), tLa=m1('la');
  const m2=m('02-ajouter'), tB2=m2('bras',1), tU1=m2('Un',2), tU2=m2('encore'), tDeux=m2('deux'), tSeul=m2('seul');
  const mq=m('03-question'), tVoici=mq('Voici'), tPlaces=mq('places'), tPelle=mq('pelle');
  const mr=m('03b-reponse'), tRouge=mr('rouge'), tDB=mr('Deux'), tEnc=mr('encore'), tTrois=mr('trois'), tBleue=mr('bleue');
  const mj=m('04-jeu'), tL2=mj('livres'), tL3=mj('ajoute')+.4, tComb=mj('combien'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#c5d8ec'); g.addColorStop(1,'#eef4fa'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    nuagePS(c,520,140,1.3,'#f4f8fc'); nuagePS(c,1480,110,1.5,'#e9f0f8');
    /* sapins enneigés au fond */
    for(const [x,s] of [[120,1.1],[1830,1.25],[1640,.8]]){ c.fillStyle='#2f7d4f'; for(let k=0;k<3;k++){ const y=640-k*110*s, w=(170-k*40)*s; c.beginPath(); c.moveTo(x-w,y); c.lineTo(x,y-170*s); c.lineTo(x+w,y); c.closePath(); c.fill();
      c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.55,y-70*s); c.lineTo(x,y-170*s); c.lineTo(x+w*.55,y-70*s); c.quadraticCurveTo(x,y-50*s,x-w*.55,y-70*s); c.fill(); c.fillStyle='#2f7d4f'; } c.fillStyle='#7c4f30'; c.fillRect(x-14*s,640,28*s,50); }
    /* la barrière */
    c.fillStyle='#d9b88f'; c.strokeStyle='#9c7a52'; c.lineWidth=4; c.fillRect(0,600,1920,18); c.fillRect(0,650,1920,18); for(let x=30;x<1920;x+=110){ c.beginPath(); c.roundRect(x,560,30,150,[14,14,0,0]); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(x+15,560,22,10,0,0,7); c.fill(); c.fillStyle='#d9b88f'; }
    /* la neige au sol */
    g=c.createLinearGradient(0,690,0,1080); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#e3edf7'); c.fillStyle=g; c.beginPath(); c.moveTo(0,720); for(let x=0;x<=1920;x+=160) c.quadraticCurveTo(x+80,690,x+160,712); c.lineTo(1920,1080); c.lineTo(0,1080); c.fill();
    c.fillStyle='rgba(150,180,215,.28)'; for(const [x,y,w] of [[700,1000,260],[1500,980,300],[300,1040,200]]){ c.beginPath(); c.ellipse(x,y,w,26,0,0,7); c.fill(); } }

  /* le bonhomme : (x, yBas) ; s = l'échelle */
  function bonhommePS(c,x,yBas,s=1){ const B=[[0,-200,200],[0,-500,140],[0,-720,105]]; ombrePS(c,x,yBas,250*s,34*s,.22);
    for(const [dx,dy,rr] of B){ const g=c.createRadialGradient(x-rr*.3*s,yBas+dy*s-rr*.35*s,rr*.1*s,x,yBas+dy*s,rr*s); g.addColorStop(0,'#fff'); g.addColorStop(1,'#dbe7f3'); c.fillStyle=g; c.strokeStyle='#9fb6cc'; c.lineWidth=6; c.beginPath(); c.arc(x+dx*s,yBas+dy*s,rr*s,0,7); c.fill(); c.stroke(); }
    const hy=yBas-720*s; c.fillStyle='#212529'; for(const dx of [-34,34]){ c.beginPath(); c.arc(x+dx*s,hy-18*s,12*s,0,7); c.fill(); }
    c.fillStyle='#ff7a1a'; c.strokeStyle='#c4510c'; c.lineWidth=4; c.beginPath(); c.moveTo(x,hy+4*s); c.lineTo(x+90*s,hy+18*s); c.lineTo(x,hy+28*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; for(let k=-2;k<=2;k++){ c.beginPath(); c.arc(x+k*18*s,hy+52*s+Math.abs(k)*-5*s,6*s,0,7); c.fill(); }
    c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=5; c.beginPath(); c.roundRect(x-110*s,hy+84*s,220*s,40*s,18*s); c.fill(); c.stroke(); }
  /* un bras en bâton : de l'épaule (x0,y0), côté dir (-1 gauche, 1 droite) ; z = l'apparition ; l = la lumière */
  function brasPS(c,x0,y0,dir,z,l=0){ if(z<=0) return; const k=douxE(Math.min(1,z)), L=260*k, a=-.5, x1=x0+dir*L*Math.cos(a), y1=y0+L*Math.sin(a);
    lueurPS(c,(x0+x1)/2,(y0+y1)/2,190,110,l); c.save(); c.strokeStyle='#6b4423'; c.lineCap='round'; c.lineWidth=22; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke();
    if(k>.8){ c.lineWidth=14; c.beginPath(); c.moveTo(x0+dir*L*.72*Math.cos(a),y0+L*.72*Math.sin(a)); c.lineTo(x0+dir*(L*.72*Math.cos(a)+70),y0+L*.72*Math.sin(a)-70); c.stroke(); } c.restore(); }
  /* la place vide d'un bras, en pointillé */
  function placeBrasPS(c,x0,y0,dir,l){ if(l<=0) return; const a=-.5, x1=x0+dir*260*Math.cos(a), y1=y0+260*Math.sin(a); lueurPS(c,(x0+x1)/2,(y0+y1)/2,190,110,l);
    c.save(); c.globalAlpha=Math.min(1,l); c.strokeStyle='#6b4423'; c.lineWidth=8; c.setLineDash([22,18]); c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.restore(); }
  /* un gros galet noir ; une place en pointillé */
  function galetPS(c,x,y,l=0,r=46){ lueurPS(c,x,y,r*2.1,r*2.1,l); const g=c.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#6c757d'); g.addColorStop(1,'#212529'); c.fillStyle=g; c.beginPath(); c.ellipse(x,y,r,r*.86,0,0,7); c.fill();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-r*.35,y-r*.35,r*.22,r*.12,-.5,0,7); c.fill(); }
  function placePS(c,x,y,l=0,r=58){ lueurPS(c,x,y,r*1.8,r*1.8,l); c.save(); c.strokeStyle='#495057'; c.lineWidth=6; c.setLineDash([14,12]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
  /* une pelle debout, la lame en bas ; n galets dessus */
  const pelleTrace=(x,y)=>c=>{ c.moveTo(x-120,y-80); c.lineTo(x+120,y-80); c.lineTo(x+110,y+90); c.quadraticCurveTo(x,y+150,x-110,y+90); c.closePath(); };
  function pellePS(c,x,y,coul,bord,n){ c.fillStyle='#b07d4f'; c.strokeStyle='#6b4423'; c.lineWidth=6; c.beginPath(); c.roundRect(x-16,y-430,32,360,12); c.fill(); c.stroke();
    c.fillStyle=coul; c.strokeStyle=bord; c.beginPath(); c.roundRect(x-60,y-470,120,46,20); c.fill(); c.stroke();
    c.lineWidth=8; c.lineJoin='round'; c.beginPath(); pelleTrace(x,y)(c); c.fill(); c.stroke(); }

  /* un gros livre posé à plat */
  const LIV=[[900,'#e03131','#8f1d1d'],[1260,'#4dabf7','#1864ab'],[1620,'#69db7c','#2b8a3e']];
  function livrePS(c,x,y,coul,bord,z,l){ if(z<=0) return; const k=douxE(Math.min(1,z)); lueurPS(c,x,y-190,230,260,l); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(x,y-160*(1-k));
    ombrePS(c,0,4,190,26,.3); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-118,-372,262,362,14); c.fill(); c.stroke();
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7; c.beginPath(); c.roundRect(-140,-380,256,380,16); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(-140,-370,34,360); c.fillStyle='#fff'; c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?36:84; c.lineTo(14+rr*Math.cos(a),-200+rr*Math.sin(a)); } c.closePath(); c.fill(); c.restore(); }

  /* le bonnet de Ti Margo, en 3D */
  const bon=new THREE.Group(); bon.position.set(0,.42,-.04); bon.rotation.set(-.12,0,.08); tete.add(bon);
  const TRB=contour(.014,0x8f1d1d); piece(bon,ell(.5,.4,.5),toon(0xe03131),[0,.08,0],TRB); piece(bon,new THREE.TorusGeometry(.48,.09,12,32),toon(0xffffff),[0,-.06,0],TRB).rotation.x=Math.PI/2;
  piece(bon,new THREE.SphereGeometry(.15,16,12),toon(0xffffff),[0,.52,0],TRB);

  const BX=1150, BY=950, EG=[BX-128,BY-520], ED=[BX+128,BY-520];   /* les épaules, gauche et droite */
  const QX=930, QS=1, PLC=[[QX,BY-495],[QX,BY-330],[QX,BY-165]], PR=[1430,850], PB=[1740,850];
  function dessiner(T){ K.debut(); const neige=1-entreE(T,q-1.4,q-.2);
    if(T>=jeu){ const lt=luPS(T,tComb-.2); LIV.forEach(([x,co,bo],i)=>{ const t=i<2?tL2-.4+i*.25:tL3-.3; livrePS(fond,x,960,co,bo,entreE(T,t-.4,t+.2),Math.max(lt,luPS(T,t+.2,t+1.4))); }); }
    else if(T>=q){ const enR=T>=r, u=enR?entreE(T,tEnc-.2,tEnc+.9):0;
      bonhommePS(fond,QX,BY,QS); brasPS(fond,QX-128,BY-520,-1,1); brasPS(fond,QX+128,BY-520,1,1);
      const lv=enR?Math.max(luPS(T,tEnc,tTrois-.1),luPS(T,tTrois)):luPS(T,tPlaces-.2,tPelle)*(.6+.4*Math.sin(T*3));
      const l2=enR?Math.max(luPS(T,tDB,tEnc-.3),luPS(T,tTrois)):0;
      PLC.forEach(([x,y],i)=>i<2?(placePS(fond,x,y),galetPS(fond,x,y,l2)):placePS(fond,x,y,lv));
      haloPS(fond,pelleTrace(...PR),enR?luPS(T,tRouge):0,{ep:40}); haloPS(fond,pelleTrace(...PB),enR?luPS(T,tBleue):0,{pale:true});
      const zp=entreE(T,tPelle-.6,tPelle); fond.save(); fond.globalAlpha=zp; pellePS(fond,...PR,'#e03131','#8f1d1d'); pellePS(fond,...PB,'#4dabf7','#1864ab'); fond.restore();
      if(zp>0){ fond.save(); fond.globalAlpha=zp; if(u<1){ const [gx,gy]=sautE([PR[0],PR[1]+10],PLC[2],douxE(u),180); galetPS(fond,gx,gy,u>0?.8:0); } galetPS(fond,PB[0]-58,PB[1]+16); galetPS(fond,PB[0]+58,PB[1]+16); fond.restore(); }
      if(u>=1) galetPS(fond,...PLC[2],Math.max(luPS(T,tEnc+.9,tTrois-.1),luPS(T,tTrois))); }
    else { bonhommePS(fond,BX,BY);
      for(const k of [0,1]) if(T<(k?tB2:tB1)-.5){ fond.save(); fond.translate(640+k*50,925); fond.rotate(-.08+k*.14); fond.strokeStyle='#6b4423'; fond.lineWidth=22; fond.lineCap='round'; fond.beginPath(); fond.moveTo(-120,0); fond.lineTo(120,0); fond.stroke(); fond.restore(); }
      const lb1=T<ajo?luPS(T,tIci,tLa):Math.max(luPS(T,tU1,tU2-.2),luPS(T,tDeux,tSeul-.3));
      brasPS(fond,...EG,-1,entreE(T,tB1-.5,tB1+.3),lb1);
      if(T<ajo) placeBrasPS(fond,...ED,1,luPS(T,tLa-.1,ajo-1));
      else brasPS(fond,...ED,1,entreE(T,tB2-.5,tB2+.3),Math.max(luPS(T,tU2,tDeux-.2),luPS(T,tDeux),luPS(T,tSeul-.1)*1)); }
    if(neige>0){ dev.save(); dev.globalAlpha=neige*.9; dev.fillStyle='#fff'; for(let k=0;k<70;k++){ const x=(k*277+Math.sin(T*.8+k)*40)%1920, y=(T*70+k*151)%1120-30, rr=5+(k%4)*2; dev.beginPath(); dev.arc(x,y,rr,0,7); dev.fill(); } dev.restore(); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(r+tTrois-r+.9,'Deux, et encore un,<br>ça fait <span style="color:#d9480f">trois</span> !',{y:18,fs:74,x:1040,w:840});
  const f=K.film({ titre:'Le bonhomme de neige', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(300); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<bra) g.montre();
      else if(T<ajo) (T>=tMets-.3&&T<tB1+.6)?g.donne():g.montre();
      else if(T<q) T<tB2+.6?g.donne():(T>=tDeux&&T<tDeux+1.5)?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tTrois?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
