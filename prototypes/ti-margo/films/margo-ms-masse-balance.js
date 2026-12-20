/* MOYENNE SECTION, SHORT 25 « La balançoire à bascule » (ms_masse_balance), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §8.
   Au square : Ti Margo debout au milieu, puis sur un bout de la balançoire à bascule, son ballon de plage sur l'autre ; Ti Margo descend, le ballon monte.
   Question (DEUX choix) : énorme nounours à gauche, en l'air ; petit seau plein de sable à droite, en bas → le seau. */
FILMS['masse-balance']=function(outils){
  let PV=[560,1420]; const PVA=[560,1420], PVQ=[540,780], BL=400, DO=330, AM=.22, SOLH=1690;
  const DUR={'00-accroche':15.461,'01-question':14.351,'01b-reponse':11.547,'02-jeu':14.848};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tBalancoire=a0('balancoire'), tBallon0=a0('ballon'), tOh0=a0('oh'), tDesc0=a0('descends'), tMonte0=a0('monte'), tLourd0=a0('lourd');
  const mq=m('01-question'), tNours=mq('nounours'), tSeau=mq('seau'), tBalQ=mq('balancoire'), tLequel=mq('lequel');
  const mr=m('01b-reponse'), tSeauR=mr('seau'), tDescR=mr('descendu'), tSeauR2=mr('seau',2), tNoursR=mr('nounours'), tLeger=mr('leger');
  const mj=m('02-jeu'), tCoussin=mj('coussin'), tBout=mj('bouteille'), tLequelJ=mj('lequel'), tBye=mj('bientot');

  function decor(c){ const g=c.createLinearGradient(0,0,0,1300); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,1300);
    c.fillStyle='#fff'; for(const [x,y,s] of [[200,330,1],[820,480,.8]]){ c.beginPath(); c.arc(x,y,50*s,0,7); c.arc(x+55*s,y-20*s,60*s,0,7); c.arc(x+115*s,y,46*s,0,7); c.fill(); }
    /* les arbres du square, les buissons */
    for(const [x,k] of [[90,'#2f9e44'],[990,'#37b24d']]){ c.fillStyle='#8d5524'; c.fillRect(x-22,1000,44,320); c.fillStyle=k; c.beginPath(); c.arc(x,960,150,0,7); c.fill(); }
    c.fillStyle='#69db7c'; for(let x=-40;x<1120;x+=150){ c.beginPath(); c.arc(x,1290,95,0,7); c.fill(); }
    const s=c.createLinearGradient(0,1280,0,1920); s.addColorStop(0,'#8ce99a'); s.addColorStop(1,'#51cf66'); c.fillStyle=s; c.fillRect(0,1280,1080,640);
    c.fillStyle='#f4dfb6'; c.beginPath(); c.ellipse(540,1720,560,110,0,0,7); c.fill(); }

  /* ---------- la balançoire ; a > 0 : le côté droit descend ---------- */
  const point=(a,d)=>[PV[0]+d*Math.cos(a),PV[1]+d*Math.sin(a)];
  function bascule(c,a,{l=0,ld=[0,0]}={}){ c.save(); c.lineCap='round'; c.lineJoin='round';
    const pied=PV[1]+270; c.fillStyle='#f08c00'; c.strokeStyle='#a35200'; c.lineWidth=7; c.beginPath(); c.moveTo(PV[0]-90,pied); c.lineTo(PV[0],PV[1]+10); c.lineTo(PV[0]+90,pied); c.closePath(); c.fill(); c.stroke();
    c.translate(...PV); c.rotate(a);
    if(l>0) haloMS(c,cc=>cc.roundRect(-BL-10,-22,2*BL+20,44,18),l,{ep:18});
    for(const d of [-1,1]){ const lk=ld[d<0?0:1]; if(lk>0) lueurMS(c,d*(BL-90),-10,150,90,lk*.8); }
    c.fillStyle='#e03131'; c.strokeStyle='#8a1c1c'; c.lineWidth=7; c.beginPath(); c.roundRect(-BL,-16,2*BL,32,14); c.fill(); c.stroke();
    /* les poignées */
    c.strokeStyle='#495057'; c.lineWidth=12; for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*(BL-150),-16); c.lineTo(d*(BL-150),-80); c.lineTo(d*(BL-190),-80); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#a35200'; c.lineWidth=6; c.beginPath(); c.arc(0,0,24,0,7); c.fill(); c.stroke(); c.restore(); }

  /* ---------- les objets : (x, yBas) le bas, posé sur la planche ---------- */
  function ballon(c,x,y,l=0){ const R=110;   /* relecture 4 : posé tout au bout (DB), loin de la queue de Ti Margo */ if(l>0) lueurMS(c,x,y-R,R+50,R+50,l*.85); c.save(); c.translate(x,y-R); c.lineWidth=6; c.strokeStyle='#343a40';
    ['#ff6b6b','#fff','#4dabf7','#fff','#ffd43b','#fff'].forEach((k,i)=>{ c.fillStyle=k; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,i*1.047,(i+1)*1.047); c.closePath(); c.fill(); });
    c.beginPath(); c.arc(0,0,R,0,7); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,24,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-50,-60,26,15,-.6,0,7); c.fill(); c.restore(); }
  function nounours(c,x,y,l=0){ if(l>0) lueurMS(c,x,y-210,210,250,l*.85); c.save(); c.translate(x,y); c.lineWidth=6; c.strokeStyle='#6b3e1e'; const E=(a,b,rx,ry,f)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(a,b,rx,ry,0,0,7); c.fill(); c.stroke(); };
    for(const d of [-1,1]) E(d*80,-34,52,36,'#c68642'); E(0,-150,130,130,'#c68642'); E(0,-150,74,82,'#e8c39e');
    for(const d of [-1,1]) E(d*122,-190,40,62,'#c68642');
    for(const d of [-1,1]){ E(d*78,-390,40,40,'#c68642'); E(d*78,-390,20,20,'#e8c39e'); } E(0,-320,100,92,'#c68642'); E(0,-290,46,36,'#e8c39e');
    c.fillStyle='#2b2b33'; c.beginPath(); c.ellipse(0,-306,14,10,0,0,7); c.fill(); for(const d of [-1,1]){ c.beginPath(); c.arc(d*36,-340,10,0,7); c.fill(); }
    c.strokeStyle='#2b2b33'; c.lineWidth=5; c.beginPath(); c.arc(0,-288,14,.4,Math.PI-.4); c.stroke();
    c.fillStyle='#e64980'; c.beginPath(); c.moveTo(0,-234); c.lineTo(-44,-256); c.lineTo(-44,-212); c.closePath(); c.moveTo(0,-234); c.lineTo(44,-256); c.lineTo(44,-212); c.closePath(); c.fill(); c.restore(); }
  function seau(c,x,y,l=0){ if(l>0) lueurMS(c,x,y-70,130,110,l*.85); c.save(); c.translate(x,y); c.lineWidth=6; c.strokeStyle='#8a1c1c';
    c.strokeStyle='#495057'; c.beginPath(); c.arc(0,-120,64,Math.PI*1.05,Math.PI*1.95); c.stroke();
    c.fillStyle='#f4c86a'; c.strokeStyle='#b08436'; c.beginPath(); c.ellipse(0,-124,66,30,0,Math.PI,0); c.fill(); c.stroke();
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.beginPath(); c.moveTo(-68,-124); c.lineTo(68,-124); c.lineTo(52,0); c.lineTo(-52,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-44,-110,16,96); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(8,-60,16,0,7); c.fill(); c.restore(); }
  function coussin(c,x,y,l=0,s=1){ if(l>0) lueurMS(c,x,y-80*s,190*s,120*s,l*.85); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f783ac'; c.strokeStyle='#a61e4d'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-150,-10); c.quadraticCurveTo(-170,-80,-140,-150); c.quadraticCurveTo(0,-170,140,-150); c.quadraticCurveTo(170,-80,150,-10); c.quadraticCurveTo(0,6,-150,-10); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fcc2d7'; c.beginPath(); c.arc(0,-80,16,0,7); c.fill(); c.stroke(); c.restore(); }
  function bouteille(c,x,y,l=0){ if(l>0) lueurMS(c,x,y-160,130,200,l*.85); c.save(); c.translate(x,y); c.lineWidth=6; c.strokeStyle='#1864ab';
    c.fillStyle='rgba(208,235,255,.9)'; c.beginPath(); c.moveTo(-60,0); c.lineTo(-60,-210); c.quadraticCurveTo(-60,-250,-26,-270); c.lineTo(-26,-300); c.lineTo(26,-300); c.lineTo(26,-270); c.quadraticCurveTo(60,-250,60,-210); c.lineTo(60,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(77,171,247,.75)'; c.beginPath(); c.roundRect(-54,-200,108,194,6); c.fill(); c.fillStyle='#2f9e44'; c.strokeStyle='#1b6e2c'; c.beginPath(); c.roundRect(-30,-336,60,40,8); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-60,-150,120,50); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(0,-142); c.quadraticCurveTo(16,-122,0,-108); c.quadraticCurveTo(-16,-122,0,-142); c.fill(); c.restore(); }
  function banc(c){ c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; for(const x of [150,890]){ c.beginPath(); c.roundRect(x,1000,40,170,6); c.fill(); c.stroke(); }
    c.fillStyle='#c4864a'; c.beginPath(); c.roundRect(100,980,880,36,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(110,840,860,30,10); c.roundRect(110,890,860,30,10); c.fill(); c.stroke(); }

  /* relecture 4 : Ti Margo commence debout AU MILIEU de la planche (sur le pivot : elle reste à plat) ; le ballon posé, le côté du ballon
     penche un peu ; à « Oh », Ti Margo saute sur son bout : son côté descend, le ballon monte */
  const DB=380, dTM=T=>-40-(DO-40)*douxE(entreE(T,tOh0-.8,tOh0+.1)), sautTM=T=>Math.sin(Math.PI*entreE(T,tOh0-.8,tOh0+.1))*70;
  function angleA(T){ const b=.07*douxE(entreE(T,tBallon0-.1,tBallon0+.6)), s=douxE(entreE(T,tOh0-.1,tDesc0+.5)); return b*(1-s)-AM*s; }

  /* pour la question, la balançoire est sur la butte, au-dessus de Ti Margo : on voit les deux bouts */
  function butte(c){ c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.ellipse(540,1110,620,70,0,Math.PI,0); c.lineTo(1160,1320); c.lineTo(-80,1320); c.closePath(); c.fill(); c.beginPath(); c.ellipse(540,1110,620,70,0,Math.PI,0); c.stroke(); }
  function dessiner(T){ K.debut(); PV=T<q?PVA:PVQ;
    if(T>=jeu){ banc(fond); const lq=luMS(T,tLequelJ-.3,tLequelJ+1.6)*.6, z=entreE(T,tCoussin-.6,tCoussin+.1), z2=entreE(T,tBout-.6,tBout+.1);
      if(z>0){ fond.save(); fond.globalAlpha=z; coussin(fond,330,985,Math.max(luMS(T,tCoussin-.3,tCoussin+1.2)*.9,lq),1.25); fond.restore(); }
      if(z2>0){ fond.save(); fond.globalAlpha=z2; bouteille(fond,760,985,Math.max(luMS(T,tBout-.3,tBout+1.2)*.9,lq)); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ const a=angleA(T); bascule(fond,a,{l:luMS(T,tBalancoire-.3,tBalancoire+1.4)*.8,ld:[luMS(T,tDesc0-.3,tMonte0-.3)*.9,luMS(T,tMonte0-.3,tLourd0+1)*.9]});
      const u=douxE(entreE(T,tBallon0-.3,tBallon0+.5)); if(u>0){ const [x,y]=point(a,DB); fond.save(); fond.globalAlpha=Math.min(1,u*2); ballon(fond,x,y-16-(1-u)*320,luMS(T,tMonte0-.3,tLourd0+.6)*.8); fond.restore(); }
      if(T<tBalancoire+1.5) ceintureMS(fond,540,640,.7);
      K.nuit(T); return; }
    /* la question : le nounours à gauche en l'air, le seau à droite en bas */
    const R=T>=r, pale=!R&&T>=tLequel-.4?luMS(T,tLequel-.4)*.55:0;
    butte(fond); bascule(fond,AM,{l:!R?luMS(T,tBalQ-.3,tBalQ+1.6)*.8:0,ld:[0,R?luMS(T,tSeauR-.3,tSeauR2+1.2)*.95:0]});
    const [nx,ny]=point(AM,-DO), [sx,sy]=point(AM,DO), zn=entreE(T,tNours-.5,tNours+.1), zs=entreE(T,tSeau-.5,tSeau+.1);
    if(zn>0){ fond.save(); fond.globalAlpha=zn; nounours(fond,nx-20,ny-16,Math.max(pale,R?luMS(T,tNoursR-.3)*.85:luMS(T,tNours-.3,tNours+1.2)*.8)); fond.restore(); }
    if(zs>0){ fond.save(); fond.globalAlpha=zs; seau(fond,sx,sy-16,Math.max(pale,R?luMS(T,tSeauR2-.3,tNoursR-.4)*.95:luMS(T,tSeau-.3,tSeau+1.2)*.8)); fond.restore(); }
    K.nuit(T); }

  miniMSv(tLourd0+.4,'Le plus <span style="color:#e8590c">lourd</span> descend !',{y:215,fs:72,x:90,w:900});
  { const mm=window.tiMargoMiniature; window.tiMargoMiniature=()=>{ mm(); for(const d of document.querySelectorAll('div.cv')) if(d.textContent.startsWith('Moyenne section')) d.style.top='360px'; }; }   /* le bandeau sous le titre : en bas, il cachait la balançoire */
  const f=K.film({ titre:'La balançoire à bascule', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); scene.taille=.85;
      if(T<q){ PV=PVA; const a=angleA(T), [x,y]=point(a,dTM(T)); placerV(x,.15); scene.y=H_V(SOLH-(y-16)+sautTM(T)); } else { placerV(540,0); scene.y=0; }
      dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tBallon0-.3?g.ouvre():T<tOh0-.3?g.montre():T<tLourd0-.3?g.regarde():g.fier();
      else if(T<r) T<tLequel-.3?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tSeauR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
