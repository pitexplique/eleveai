/* MOYENNE SECTION 38 « La journée de Ti Margo » (ms_temps_moments), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §6.
   La journée a ses moments, toujours dans le même ordre : le matin, le midi, l'après-midi, le soir, la nuit. La cuisine et sa très grande fenêtre :
   le soleil se lève tout bas (le bol, les tartines), monte tout en haut (l'assiette), redescend (Ti Margo joue dehors), se couche (le pyjama,
   la brosse à dents), puis la nuit (la lune, les étoiles ; la cuisine s'éteint). Question : trois images de la fenêtre ; JAUNE (matin) à gauche,
   rouge (midi) au milieu, bleue (nuit) à droite → la jaune. 12 s de silence.
   Écart (comme le paysage PS « jour-nuit ») : Ti Margo 3D n'est pas en pyjama ; le pyjama est posé sur la chaise. */
FILMS['moments']=function(){
  const W=[640,50,1230,590], SOLC=760, TY=800, CX=[830,1250,1670], CY=560, CW=390, CH=470;
  /* ---------- le ciel : e = 0 lever, 1 midi, 2 après-midi, 3 coucher, 4 nuit ---------- */
  const CIEL=[['#ffb3cf','#ffe3a3'],['#3d9be9','#cfe8ff'],['#5fb2f2','#e3f3ff'],['#f76f6f','#ffc078'],['#101a42','#283a7a']];
  const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), mix=(a,b,u)=>{ const A=hex(a),B=hex(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
  const couleurs=e=>{ const i=Math.min(3,Math.floor(e)), u=e-i; return [mix(CIEL[i][0],CIEL[i+1][0],u),mix(CIEL[i][1],CIEL[i+1][1],u)]; };
  const SOL=[0,.5,.72,.97,1.15], soleilS=e=>{ const i=Math.min(3,Math.floor(e)); return SOL[i]+(SOL[i+1]-SOL[i])*(e-i); };
  const ETO=[[.08,.18],[.2,.42],[.33,.12],[.46,.3],[.6,.16],[.8,.62],[.86,.26],[.94,.1],[.52,.5]];
  const K=kitMS({'00-accroche':8.617,'01-matin':8.414,'02-midi':7.459,'03-apres-midi':4.098,'04-soir-nuit':14.337,'05-question':9.799,'05b-reponse':15.179,'06-jeu':14.289},
    {cuisine:decorCuisine,jardin:decorJardin,mur:decorMur,jeu:decorJeu},{'05-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,matin,midi,am,soir]=K.t;
  const m0=K.m('00-accroche'), tJournee=m0('journee'), tSoleil0=m0('soleil'), tFen0=m0('fenetre');
  const m1=K.m('01-matin'), tMatin1=m1('matin'), tLeve1=m1('leve'), tReveil=m1('reveille'), tPetit=m1('petitdejeuner');
  const m2=K.m('02-midi'), tMidi2=m2('midi'), tHaut=m2('haut'), tFaim=m2('faim'), tRepas=m2('repas');
  const m3=K.m('03-apres-midi'), tJoue=m3('joue');
  const m4=K.m('04-soir-nuit'), tSoir4=m4('soir'), tCouche=m4('couche'), tPyj=m4('pyjama'), tNuit4=m4('nuit'), tLune4=m4('lune'), tDors=m4('dors'), tChut=m4('chut');
  const mq=K.m('05-question'), tTrois=mq('trois'), tQuelle=mq('quelle'), tMatinQ=mq('matin');
  const mr=K.m('05b-reponse'), tJaune=mr('jaune'), tLeveR=mr('leve'), tMatinR=mr('matin'), tIci=mr('ici'), tMidiR=mr('midi'), tLa=mr('la',1), tNuitR=mr('nuit');
  const mj=K.m('06-jeu'), tFenJ=mj('fenetre'), tMatinJ=mj('matin'), tAmJ=mj('lapresmidi'), tSoirJ=mj('soir'), tBye=mj('bientot');

  function soleil(c,x,y,R,l=0){ if(l>0) lueurMS(c,x,y,R*2.2,R*2.2,l); c.save(); c.strokeStyle='#fab005'; c.lineWidth=R*.13; c.lineCap='round'; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*R*1.25,y+Math.sin(a)*R*1.25); c.lineTo(x+Math.cos(a)*R*1.6,y+Math.sin(a)*R*1.6); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f08c00'; c.lineWidth=R*.08; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.restore(); }
  function lune(c,x,y,R,l=0){ if(l>0) lueurMS(c,x,y,R*2.2,R*2.2,l); c.save(); c.shadowColor='#fff3bf'; c.shadowBlur=R*.4; c.fillStyle='#fff3bf'; /* relecture 9 : le croissant se trace avec deux arcs, il ne perce plus le ciel */
    const F=Math.atan2(-.22,.48), A=1.035, B=1.55; c.beginPath(); c.arc(x,y,R,F+A,F-A+2*Math.PI); c.arc(x+R*.48,y-R*.22,R*.86,F+Math.PI+B,F+Math.PI-B,true); c.closePath(); c.fill(); c.restore(); }
  function etoiles(c,x,y,w,h,z,s=1){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle='#fff9db'; for(const [a,b] of ETO){ const px=x+a*w, py=y+b*h, rr=14*s; c.beginPath(); for(let k=0;k<10;k++){ const t=k*Math.PI/5-Math.PI/2, q2=k%2?rr*.45:rr; c.lineTo(px+Math.cos(t)*q2,py+Math.sin(t)*q2); } c.closePath(); c.fill(); } c.restore(); }
  /* le paysage dans une fenêtre (x, y, w, h) à l'état e ; sun = la lumière du soleil ; lun = celle de la lune */
  function vue(c,x,y,w,h,e,{sun=0,lun=0,s=1}={}){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); const [a,b]=couleurs(e), g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,a); g.addColorStop(1,b); c.fillStyle=g; c.fillRect(x,y,w,h);
    const n=entreE(e,3.3,4); etoiles(c,x,y,w,h*.7,n,s);
    const ss=soleilS(e), sx=x+w*(.1+.8*ss), sy=y+h*.74-h*.56*Math.sin(Math.PI*Math.max(0,Math.min(1,ss))); if(ss<1.12) soleil(c,sx,sy+(ss>1?(ss-1)*h*3:0),h*.13,sun);
    if(n>0){ c.globalAlpha=n; lune(c,x+w*.7,y+h*.26,h*.12,lun); c.globalAlpha=1; }
    /* le jardin : deux collines, un arbre (relecture 9 : au milieu, il ne cache plus le soleil qui se couche) ; plus sombres la nuit, par leur couleur (relecture 9 : plus de voile qui coupait l'arbre et le ciel) */
    const nuit=entreE(e,3,4)*.55, no=col=>mix(col,'#0a1030',nuit);
    for(const [k,rx,col] of [[.28,.42,'#8fd07f'],[.78,.36,'#74c069']]){ c.fillStyle=no(col); c.beginPath(); c.ellipse(x+w*k,y+h,w*rx,h*.24,0,Math.PI,0); c.fill(); }
    c.fillStyle=no('#8d5524'); c.fillRect(x+w*.6-8*s,y+h*.66,16*s,h*.2); c.fillStyle=no('#40c057'); c.beginPath(); c.arc(x+w*.6,y+h*.64,h*.1,0,7); c.fill();
    c.restore(); }
  function cadreFenetre(c,x,y,w,h){ c.save(); c.strokeStyle='#fff'; c.lineWidth=26; c.strokeRect(x,y,w,h); c.lineWidth=16; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke(); c.strokeStyle='#b9a27a'; c.lineWidth=5; c.strokeRect(x-13,y-13,w+26,h+26); c.restore(); }

  /* ---------- décors ---------- */
  function murCuisine(c){ c.fillStyle='#fff6e6'; c.fillRect(0,0,1920,SOLC); c.fillStyle='#e3f2ea'; c.fillRect(0,SOLC-120,1920,120); plancherMS(c,SOLC+20,'#e3c08e','#cfa673'); }
  function table(c){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; for(const x of [700,1800]){ c.beginPath(); c.roundRect(x,TY+40,40,200,8); c.fill(); c.stroke(); }
    c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.beginPath(); c.roundRect(650,TY-10,1220,60,12); c.fill(); c.stroke(); c.fillStyle='#d9a066'; c.strokeStyle='#6b4226'; c.beginPath(); c.roundRect(640,TY+34,1240,24,8); c.fill(); c.stroke(); c.restore(); }
  function decorCuisine(c){ murCuisine(c); table(c); }
  function decorMur(c){ murCuisine(c); }
  function decorJardin(c){ const g=c.createLinearGradient(0,0,0,760); g.addColorStop(0,CIEL[2][0]); g.addColorStop(1,CIEL[2][1]); c.fillStyle=g; c.fillRect(0,0,1920,800); nuageMS(c,900,170,.9); nuageMS(c,1650,320,.7);
    soleil(c,1420,190,82); const h=c.createLinearGradient(0,740,0,1080); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.fillRect(0,740,1920,340);
    /* la maison, sa grande fenêtre */
    c.fillStyle='#ffe8cc'; c.strokeStyle='#c08552'; c.lineWidth=7; c.beginPath(); c.roundRect(1560,250,420,520,10); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.fillRect(1620,330,260,220); cadreFenetre(c,1620,330,260,220);
    c.fillStyle='#8d5524'; c.fillRect(1100,430,34,330); c.fillStyle='#40c057'; for(const [a,b,rr] of [[1117,400,110],[1040,460,80],[1195,460,80]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); } }
  function decorJeu(c){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1920,940); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1920;x+=160) c.fillRect(x,0,80,940); plancherMS(c,940);
    vue(c,1180,110,620,520,1.6); cadreFenetre(c,1180,110,620,520); c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(1150,640,680,34,8); c.fill(); c.stroke(); }

  /* ---------- les objets de la table ---------- */
  function bol(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-30*s,150*s,110*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-110,-70); c.quadraticCurveTo(-104,10,0,12); c.quadraticCurveTo(104,10,110,-70); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-70,110,24,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const d of [-50,10,55]){ c.beginPath(); c.arc(d,-26,10,0,7); c.fill(); } c.restore(); }
  function tartines(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-30*s,160*s,90*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,150,30,0,0,7); c.fill(); c.stroke();
    for(const [d,a] of [[-55,-.12],[55,.1]]){ c.save(); c.translate(d,-28); c.rotate(a); c.fillStyle='#f8e0b0'; c.strokeStyle='#b5742f'; c.lineWidth=5; c.beginPath(); c.roundRect(-58,-34,116,68,18); c.fill(); c.stroke(); c.fillStyle='#d9304a'; c.beginPath(); c.roundRect(-40,-20,80,40,14); c.fill(); c.restore(); } c.restore(); }
  function pyjama(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-90*s,170*s,170*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-70,-190); c.lineTo(-130,-150); c.lineTo(-104,-100); c.lineTo(-70,-118); c.lineTo(-70,-20); c.lineTo(70,-20); c.lineTo(70,-118); c.lineTo(104,-100); c.lineTo(130,-150); c.lineTo(70,-190); c.quadraticCurveTo(0,-160,-70,-190); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; for(const [a,b] of [[-30,-140],[30,-100],[-20,-60],[40,-160]]){ c.beginPath(); c.arc(a,b,10,0,7); c.fill(); } c.restore(); }
  function brosse(c,x,y,s=1,l=0){ if(l>0) lueurMS(c,x,y-90*s,90*s,140*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    c.save(); c.translate(10,-90); c.rotate(.18); c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(-9,-110,18,160,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-14,-112,22,40,6); c.fill(); c.stroke(); c.restore();
    c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.moveTo(-44,-100); c.lineTo(44,-100); c.lineTo(36,0); c.lineTo(-36,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function chaise(c,x,y){ c.save(); c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=6; c.beginPath(); c.roundRect(x-80,y-300,26,330,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x+54,y-300,26,330,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-90,y-310,180,90,14); c.fill(); c.stroke(); c.restore(); }

  /* une image de la question : la fenêtre à l'état e, et ce qui est sur le rebord */
  const IM=[['jaune',0,'bol'],['rouge',1,'assiette'],['bleu',4,'']];
  function image(c,i,{lueur=0,pale=0,sun=0,lun=0,obj=0}={}){ const [co,e,o]=IM[i], [cl,cf]=DE_MS[co], x=CX[i], f=cc=>cc.roundRect(x-CW/2,CY-CH/2,CW,CH,36);
    haloMS(c,f,lueur); haloMS(c,f,pale,{pale:true}); c.save(); c.fillStyle='#fff'; c.strokeStyle=co==='jaune'?'#f5b800':cf; c.lineWidth=16; c.beginPath(); f(c); c.fill(); c.stroke(); c.restore();
    const vx=x-CW/2+34, vy=CY-CH/2+34, vw=CW-68, vh=300; vue(c,vx,vy,vw,vh,e,{sun,lun,s:.55}); cadreFenetre(c,vx,vy,vw,vh);
    c.save(); c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(x-CW/2+24,CY+150,CW-48,26,8); c.fill(); c.stroke(); c.restore();
    if(o==='bol') bol(c,x,CY+148,.7,obj); if(o==='assiette') assietteMA(c,x,CY+132,1.9,{lueur:obj}); }

  /* l'état du ciel pendant l'histoire */
  const etat=T=>etapesMS(T,0,[[midi-.4,midi+tHaut-midi+.6,1],[am-.6,am,2],[soir,tCouche+.8,3],[tNuit4-.4,tNuit4+1.2,4]]);

  function dessiner(T){
    if(T>=j){ K.debut('jeu'); enfantMS(fond,960,935,1.3,{dir:1,coul:'#f08c00',k:2,l:luMS(T,tFenJ-.4,tBye)*.6});
      const ll=Math.max(lueurMA(T,tMatinJ-.2,tMatinJ+.7),lueurMA(T,tAmJ-.2,tAmJ+.8),lueurMA(T,tSoirJ-.2,tSoirJ+.8)); if(ll>0){ fond.save(); haloMS(fond,cc=>cc.rect(1167,97,646,546),ll); fond.restore(); }
      K.nuit(T); return; }
    if(T>=q){ K.debut('mur'); const R=T>=r;
      IM.forEach((_,i)=>{ const pa=!R?luMS(T,tQuelle-.3)*.7:0, lu=R&&i===0?luMS(T,tJaune-.3):0,
          l2=R?(i===1?luMS(T,tIci-.3,tLa-.3)*.75:i===2?luMS(T,tLa-.3)*.75:0):0;
        image(fond,i,{pale:Math.max(pa,R&&i>0?0:0),lueur:Math.max(lu,l2),sun:R&&i===0?lueurMA(T,tLeveR-.3,tLeveR+1.2):0,obj:R&&i===0?lueurMA(T,tLeveR+.6,tMatinR+.6):0,lun:R&&i===2?luMS(T,tNuitR-.3):0}); });
      K.nuit(T); return; }
    if(T>=am&&T<soir){ K.debut('jardin');
      /* Ti Margo joue au ballon : il rebondit devant lui */
      const b=Math.abs(Math.sin((T-am)*3.2)), y=872-250*b; ombreMS(fond,760,936,70*(1-.4*b),14); balleMA(fond,780,y-18,80);
      K.nuit(T); return; }
    K.debut('cuisine'); const e=etat(T), [x,y,w,h]=W;
    vue(fond,x,y,w,h,e,{sun:Math.max(lueurMA(T,tSoleil0-.2,tSoleil0+1.4),lueurMA(T,tLeve1-.2,tLeve1+1.4),lueurMA(T,tHaut-.6,tHaut+1.2),lueurMA(T,tCouche-.4,tCouche+1.2)),lun:lueurMA(T,tLune4-.2,tLune4+1.6)}); cadreFenetre(fond,x,y,w,h);
    /* sur la table : le petit-déjeuner, le repas, puis le pyjama et la brosse à dents */
    if(T<midi){ const z=T>=matin?zoom(T,tPetit-.3,.4):0; if(z>0){ bol(dev,1010,TY+6,1.25*z,lueurMA(T,tPetit-.2,tPetit+1.6)); tartines(dev,1440,TY+10,1.05*z,lueurMA(T,tPetit+.1,tPetit+1.6)); } }
    else if(T<soir){ const z=zoom(T,tRepas-.4,.4); if(z>0){ assietteMA(dev,1120,TY-8,3.2*z,{lueur:lueurMA(T,tRepas-.3,tRepas+1.6)}); repas(dev,1120,TY-8,3.2*z); verreMA(dev,1580,TY+14,2.9*z,{lueur:lueurMA(T,tRepas,tRepas+1.6)}); } }
    else if(T<tNuit4-.4){ const z=zoom(T,tPyj-.4,.4); if(z>0){ pyjama(dev,1440,TY+14,1.3*z,lueurMA(T,tPyj-.2,tPyj+1.6)); brosse(dev,1000,TY+8,1.5*z,lueurMA(T,tPyj+.2,tPyj+1.6)); } }
    /* la nuit : la cuisine s'éteint, la fenêtre reste éclairée par la lune */
    const n=entreE(T,tNuit4-.4,tNuit4+1.2); if(n>0){ fond.save(); fond.fillStyle=`rgba(12,18,46,${.62*n})`; fond.fillRect(0,0,1920,1080); fond.restore(); vue(fond,x,y,w,h,e,{lun:lueurMA(T,tLune4-.2,tLune4+1.6)}); cadreFenetre(fond,x,y,w,h); }
    if(T<acc+6.5) ceintureMS(fond,300,130,.9);
    K.nuit(T); }

  miniMS(tPetit+.6,'Le <span style="color:#e67700">matin</span>,<br>le soleil<br>se lève',{x:30,w:560,y:30,fs:72,bas:20,px:560,pw:1320});  /* relecture 4 : le titre sur le mur de gauche, la fenêtre libre */
  /* relecture 9 : le repas dans l'assiette (riz, carottes, petits pois) */
  function repas(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=1.6; const rond=(a,b,r,f,t)=>{ c.fillStyle=f; c.strokeStyle=t; c.beginPath(); c.ellipse(a,b,r,r*.8,0,0,7); c.fill(); c.stroke(); };
    c.fillStyle='#fffdf2'; c.strokeStyle='#c9b98a'; c.beginPath(); c.moveTo(-34,0); c.quadraticCurveTo(-32,-25,-14,-25); c.quadraticCurveTo(5,-25,6,2); c.quadraticCurveTo(-14,8,-34,0); c.fill(); c.stroke();
    c.fillStyle='#d9cba0'; for(const [a,b] of [[-25,-8],[-18,-17],[-10,-9],[-3,-15],[-15,-2],[-2,-4]]){ c.beginPath(); c.ellipse(a,b,2.6,1.2,a,0,7); c.fill(); }
    for(const [a,b] of [[13,-8],[23,-7],[17,-1]]) rond(a,b,6.5,'#ff922b','#d9480f');
    for(const [a,b] of [[29,0],[34,-4],[25,4],[10,5],[17,6]]) rond(a,b,3.6,'#69b83a','#3d7a1c');
    c.restore(); }
  const f=K.film({ cuts:[am,soir,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); { const dort=(T>=tDors-.05&&T<q)||(T>=acc+1.65&&T<tJournee+.3); yeux.forEach(o=>o.globe.visible=!dort); } /* relecture 9 : les yeux vraiment fermés quand il dort */ camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<matin){ if(T<tJournee+.4){ /* il bâille */ P.gesteD='ouverte'; P.md.set(.1,2.4,1.12); P.cd.set(.75,1.8,.6); /* relecture 9 : la main DEVANT la bouche, plus à travers la tête */ P.jaw=.8; P.paupiere=1.2; P.tetX=-.12; } else g.montre(); }
      else if(T<midi) T<tReveil-.3?g.montre():T<tPetit-.3?g.ouvre():g.fier();
      else if(T<am) T<tFaim-.3?g.montre():g.ouvre();
      else if(T<soir) g.ouvre();
      else if(T<q){ if(T<tNuit4-.4) T<tPyj-.3?g.montre():g.ouvre(); else if(T<tDors-.3) g.montre(); else { g.ouvre(); P.paupiere=1.55; P.tetZ=.18; P.jaw=0; if(T>=tChut-.3){ P.gesteD='index'; P.md.set(.05,2.35,1.18); P.cd.set(.7,1.75,.6); } } }
      else if(T<r) T<tQuelle-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tJaune-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
