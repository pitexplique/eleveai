/* MOYENNE SECTION, SHORT 38 « Le soir » (ms_temps_moments), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §6.
   La chambre et sa fenêtre : le matin, le soleil se lève, et Ti Margo saute devant son lit ; le soir, le soleil se couche (ciel orange),
   le pyjama est prêt sur le lit. Question : trois images ; ROSE (le bol, les tartines, le soleil qui se lève) en haut, verte (le cartable,
   le plein jour) au milieu, BLEUE (le pyjama, la brosse à dents, le ciel orange) en bas → la bleue. 12 s de silence.
   Écart : Ti Margo n'est dessiné qu'en 3D, les images montrent donc ses affaires (bol, cartable, pyjama), pas Ti Margo. */
FILMS['moments']=function(outils){
  const WIN=[190,400,700,420], SOLK=1560, IW=900, IH=244, IY=[345,605,865];
  const DUR={'00-accroche':12.772,'01-question':9.215,'01b-reponse':12.205,'02-jeu':13.033};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tMatin0=m0('matin'), tLeve0=m0('leve'), tAussi=m0('aussi'), tSoir0=m0('soir'), tCouche0=m0('couche'), tPrepare=m0('prepare'), tNuit0=m0('nuit');
  const mq=m('01-question'), tImages=mq('images'), tSoirQ=mq('soir');
  const mr=m('01b-reponse'), tBleue=mr('bleue'), tCouche=mr('couche'), tPyj=mr('pyjama'), tDents=mr('dents'), tSoirR=mr('soir');
  const mj=m('02-jeu'), tMatinJ=mj('matin'), tSoirJ=mj('soir'), tBye=mj('bientot');
  /* Ti Margo saute de joie au « moi aussi » */
  const saut=T=>{ const u=entreE(T,tAussi-.5,tAussi+.4); return Math.sin(Math.PI*u)*.75; };

  /* ---------- le ciel (comme le paysage) : e = 0 lever, 1 midi, 2 après-midi, 3 coucher, 4 nuit ---------- */
  const CIEL=[['#ffb3cf','#ffe3a3'],['#3d9be9','#cfe8ff'],['#5fb2f2','#e3f3ff'],['#f76f6f','#ffc078'],['#101a42','#283a7a']];
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), mix=(a,b,u)=>{ const A=hex(a),B=hex(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
  const couleurs=e=>{ const i=Math.min(3,Math.floor(e)), u=e-i; return [mix(CIEL[i][0],CIEL[i+1][0],u),mix(CIEL[i][1],CIEL[i+1][1],u)]; };
  const SOL=[0,.5,.72,.97,1.15], soleilS=e=>{ const i=Math.min(3,Math.floor(e)); return SOL[i]+(SOL[i+1]-SOL[i])*(e-i); };
  function soleil(c,x,y,R,l=0){ if(l>0) lueurMS(c,x,y,R*2.2,R*2.2,l); c.save(); c.strokeStyle='#fab005'; c.lineWidth=R*.13; c.lineCap='round'; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*R*1.25,y+Math.sin(a)*R*1.25); c.lineTo(x+Math.cos(a)*R*1.6,y+Math.sin(a)*R*1.6); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f08c00'; c.lineWidth=R*.08; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.restore(); }
  function vue(c,x,y,w,h,e,{sun=0}={}){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); const [a,b]=couleurs(e), g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,a); g.addColorStop(1,b); c.fillStyle=g; c.fillRect(x,y,w,h);
    const ss=soleilS(e), sx=x+w*(.12+.76*ss), sy=y+h*.74-h*.56*Math.sin(Math.PI*Math.max(0,Math.min(1,ss))); if(ss<1.12) soleil(c,sx,sy,h*.14,sun);
    for(const [k,rx,col] of [[.28,.42,'#8fd07f'],[.78,.36,'#74c069']]){ c.fillStyle=col; c.beginPath(); c.ellipse(x+w*k,y+h,w*rx,h*.24,0,Math.PI,0); c.fill(); }
    c.restore(); }
  function cadreFenetre(c,x,y,w,h,ep=26){ c.save(); c.strokeStyle='#fff'; c.lineWidth=ep; c.strokeRect(x,y,w,h); c.lineWidth=ep*.6; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); c.strokeStyle='#b9a27a'; c.lineWidth=5; c.strokeRect(x-ep/2,y-ep/2,w+ep,h+ep); c.restore(); }

  /* ---------- la chambre, le lit ---------- */
  function lit(c){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(40,1180,160,400,20); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.beginPath(); c.roundRect(200,1290,840,90,24); c.fill(); c.stroke();
    c.fillStyle='#ffd8a8'; c.strokeStyle='#e8590c'; c.beginPath(); c.roundRect(220,1240,220,90,40); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#1c7ed6'; c.beginPath(); c.roundRect(420,1320,640,200,30); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; for(let x=470;x<1040;x+=90){ c.beginPath(); c.arc(x,1420,14,0,7); c.fill(); }
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.beginPath(); c.roundRect(200,1500,860,60,12); c.fill(); c.stroke(); c.restore(); }
  function decor(c){ c.fillStyle='#eef1fb'; c.fillRect(0,0,1080,SOLK); c.fillStyle='rgba(145,167,255,.14)'; for(let x=20;x<1080;x+=150) c.fillRect(x,0,74,SOLK);
    const g=c.createLinearGradient(0,SOLK,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,SOLK,1080,1920-SOLK); c.fillStyle='#fff'; c.fillRect(0,SOLK-22,1080,24);
    c.strokeStyle='rgba(138,90,43,.26)'; c.lineWidth=4; let y=SOLK+40, d=56; while(y<1920){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); y+=d; d+=18; } lit(c); }

  /* ---------- les affaires ---------- */
  function bol(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-30*s,150*s,110*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-110,-70); c.quadraticCurveTo(-104,10,0,12); c.quadraticCurveTo(104,10,110,-70); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-70,110,24,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function tartine(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e9b872'; c.strokeStyle='#a0682e'; c.lineWidth=5; c.beginPath(); c.roundRect(-62,-40,124,80,20); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-46,-26,92,52,14); c.fill(); c.restore(); }
  function pyjama(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-100*s,170*s,170*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-70,-190); c.lineTo(-130,-150); c.lineTo(-104,-100); c.lineTo(-70,-118); c.lineTo(-70,-20); c.lineTo(70,-20); c.lineTo(70,-118); c.lineTo(104,-100); c.lineTo(130,-150); c.lineTo(70,-190); c.quadraticCurveTo(0,-160,-70,-190); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; for(const [a,b] of [[-30,-140],[30,-100],[-20,-60],[40,-160]]){ c.beginPath(); c.arc(a,b,10,0,7); c.fill(); } c.restore(); }
  function brosse(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-90*s,90*s,140*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.save(); c.translate(10,-90); c.rotate(.18); c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(-9,-110,18,160,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-14,-112,22,40,6); c.fill(); c.stroke(); c.restore();
    c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.moveTo(-44,-100); c.lineTo(44,-100); c.lineTo(36,0); c.lineTo(-36,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function cartable(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#5c2d91'; c.lineWidth=6; c.fillStyle='#9775fa';
    c.beginPath(); c.roundRect(-46,-200,92,50,24); c.stroke(); c.beginPath(); c.roundRect(-90,-170,180,170,22); c.fill(); c.stroke(); c.fillStyle='#b197fc'; c.beginPath(); c.roundRect(-90,-170,180,80,[22,22,10,10]); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-16,-104,32,26,6); c.fill(); c.stroke(); c.restore(); }

  /* une image du choix : la fenêtre (le moment) à gauche, les affaires à droite */
  const IM=[['rose',0],['vert',1.4],['bleu',3]];
  function image(c,i,{lueur=0,pale=0,sun=0,L=[0,0]}={}){ const [co,e]=IM[i], [cl,cf]=DE_MS[co], y=IY[i], f=cc=>cc.roundRect(540-IW/2,y-IH/2,IW,IH,34);
    haloMS(c,f,lueur); haloMS(c,f,pale,{pale:true}); c.save(); c.fillStyle='#fff'; c.strokeStyle=cf; c.lineWidth=14; c.beginPath(); f(c); c.fill(); c.stroke(); c.globalAlpha=.22; c.fillStyle=cl; c.beginPath(); c.roundRect(540-IW/2+10,y-IH/2+10,IW-20,IH-20,26); c.fill(); c.restore();
    const vx=118, vy=y-96, vw=330, vh=192; vue(c,vx,vy,vw,vh,e,{sun}); cadreFenetre(c,vx,vy,vw,vh,16);
    if(i===0){ bol(c,640,y+64,1.05,L[0]); tartine(c,880,y+20,1.2); }
    if(i===1){ cartable(c,760,y+106,1.05); }
    if(i===2){ pyjama(c,650,y+104,1.0,L[0]); brosse(c,890,y+108,1.0,L[1]); } }

  /* le ciel de la chambre */
  const etat=T=>etapesMS(T,0,[[tSoir0-.4,tCouche0+.6,3]]);
  function dessiner(T){ K.debut();
    if(T>=jeu){ /* un pyjama sur le lit, la nuit tombe à la fenêtre */
      vue(fond,...WIN,3.4); cadreFenetre(fond,...WIN); lit(fond); const z=entreE(T,jeu+3.2,jeu+3.8); if(z>0){ fond.save(); fond.globalAlpha=z; pyjama(fond,935,1335,.95,luMS(T,tSoirJ-.3,tBye)*.8); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ const e=etat(T); vue(fond,...WIN,e,{sun:Math.max(lueurMA(T,tLeve0-.2,tLeve0+1.4),lueurMA(T,tCouche0-.2,tCouche0+1.6))}); cadreFenetre(fond,...WIN); lit(fond);
      const z=zoom(T,tPrepare-.3,.4); if(z>0) pyjama(fond,935,1335,.95*z,lueurMA(T,tPrepare-.2,tNuit0+1.2));
      if(T<tMatin0-.2) ceintureMS(fond,540,280,.8);
      K.nuit(T); return; }
    /* la question, puis la réponse ; la chambre reste derrière Ti Margo */
    const R=T>=r;
    IM.forEach((_,i)=>{ const pa=!R?luMS(T,tImages-.3)*.7:0, lu=R&&i===2?luMS(T,tBleue-.3):0;
      image(fond,i,{pale:pa,lueur:lu,sun:R&&i===2?lueurMA(T,tCouche-.3,tCouche+1.4):0,L:R&&i===2?[lueurMA(T,tPyj-.2,tPyj+1.2),lueurMA(T,tDents-.3,tDents+1.2)]:[0,0]}); });
    if(!R&&T>=tSoirQ-.3){ /* « le soir » : rien ne s'allume, la question attend */ }
    K.nuit(T); }

  miniMSv(tNuit0+.4,'<span style="white-space:nowrap"><span style="color:#e8590c">Le soir</span>, le soleil se couche</span>',{y:220,fs:70,x:30,w:1020});  /* relecture 4 : une ligne au-dessus de la fenêtre ; le pyjama posé (fin du zoom), loin du bord */
  const f=K.film({ titre:'Le soir', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; scene.y=T<q?saut(T):0; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tAussi-.5?g.montre():T<tSoir0-.3?g.fier():T<tPrepare-.3?g.montre():g.ouvre();
      else if(T<r) T<tImages-.3?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tBleue-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.ouvre(); } });
  f.question.rebours=12; return f;
};
