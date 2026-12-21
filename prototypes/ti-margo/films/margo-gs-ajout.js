/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 25 : « Les chauves-souris de la grotte » (notion « Résoudre des problèmes »,
   micro gs_pb_ajout), 20/12/2026. Voix (« Go » du 16/12) : manim/voix/margo-gs-ajout-short.json.
   Six chauves-souris dorment dans la grotte (on ne les voit pas), quatre arrivent : combien ? A 9, B 6, C 10 → C.
   Parents : cinq pâtes dans une boîte fermée, on en ajoute une.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. La grotte reste noire jusqu'à la réponse.
   ============================================================ */
FILMS['ajout']=function(outils){
  const zoomB=(T,t,d)=>Math.min(1.08,zoom(T,t,d)); /* une bulle grossit à peine : sa lueur ne mord ni sur le bord ni sur un objet */
  const NBSP=' ', GRIS='#868e96';
  /* ---------- places (avant le kit : les décors les lisent) ---------- */
  const GR={x:520,yB:680,w:460,h:330}, CIEL=[[650,196],[600,76],[890,194],[850,72]], BC=[405,104,56], B6=[520,548,80], PEN=[150,128,98,40,352];
  /* dans la grotte éclairée : dix chauves-souris, la tête en bas, cinq sous chaque branche ; CIEL dans l'ordre des départs : aucune ne passe devant une autre */
  const PEND=Array.from({length:10},(_,i)=>[356+(i%5)*82,i<5?458:592]);

  const DUR={'00-accroche':8.93,'01-question':22.465,'01b-reponse':24.705,'02-commentaire':13.405,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tChut=m0('Chut'), tSoleil=m0('soleil'), tRentrent=m0('rentrent');
  const mq=m('01-question'), t6=mq('six'), tQ4=mq('Quatre'), tComb=mq('Combien'), tTete=mq('tête'), tDoigts=mq('doigts');
  const mr=m('01b-reponse'), tSixR=mr('Six'), D=[mr('sept'),mr('huit'),mr('neuf'),mr('dix')], tDix2=mr('Dix',2), tBas=mr('bas'), tSixF=mr('Six',2), tNeufF=mr('neuf',2), tNuit=mr('Bonne');
  const mc=m('02-commentaire'), tCinq=mc('cinq'), tFerm=mc('fermez-la'), tUne=mc('une',2), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tSoleil-.4;

  /* ---------- dessins locaux (suffixe AJ) ---------- */
  /* une chauve-souris violette : (x, y) = le corps ; vol = les ailes qui battent ; enBas = pendue, la tête en bas, les ailes repliées */
  function chauveAJ(c,x,y,s,{T=0,k=0,enBas=false,l=0,a=1}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); if(enBas){ /* la lueur s'arrête à la branche */ c.save(); c.beginPath(); c.rect(x-60*s,y-42*s,120*s,140*s); c.clip(); haloCT(c,x,y+4*s,43*s,60*s,l); c.restore(); } else haloCT(c,x,y-10*s,98*s,44*s,l); c.translate(x,y); c.scale(s,s); if(enBas) c.rotate(Math.PI);
    c.strokeStyle='#2b1a5e'; c.lineWidth=3.5; c.lineJoin='round';
    if(!enBas){ const b=Math.sin(T*14+k*1.7)*22; for(const g of [-1,1]){ c.fillStyle='#5f3dc4'; c.beginPath(); c.moveTo(g*14,-6); c.lineTo(g*58,-34-b); c.lineTo(g*92,-14-b*.6); c.quadraticCurveTo(g*78,-6-b*.3,g*72,8-b*.2); c.quadraticCurveTo(g*60,0,g*52,14); c.quadraticCurveTo(g*40,6,g*30,16); c.quadraticCurveTo(g*22,8,g*12,10); c.closePath(); c.fill(); c.stroke(); } }
    else { c.fillStyle='#5f3dc4'; c.beginPath(); c.ellipse(0,4,30,40,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#2b1a5e'; c.beginPath(); c.moveTo(0,-30); c.lineTo(0,40); c.stroke(); c.strokeStyle='#2b1a5e'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*8,40); c.lineTo(g*10,52); c.stroke(); } c.lineWidth=3.5; }
    c.fillStyle='#7950f2'; c.beginPath(); c.ellipse(0,4,18,22,0,0,7); c.fill(); c.stroke(); c.fillStyle='#b197fc'; c.beginPath(); c.ellipse(0,10,10,12,0,0,7); c.fill();
    c.fillStyle='#7950f2'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*6,-30); c.lineTo(g*16,-50); c.lineTo(g*19,-24); c.closePath(); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,-22,17,0,7); c.fill(); c.stroke();
    if(enBas){ c.strokeStyle='#212529'; c.lineWidth=2.5; for(const g of [-1,1]){ c.beginPath(); c.arc(g*7,-24,4,Math.PI*.15,Math.PI*.85); c.stroke(); } }
    else { c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*7,-24,5,0,7); c.fill(); } c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*7,-23,2.6,0,7); c.fill(); } }
    c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*4,-13); c.lineTo(g*2,-8); c.lineTo(g*6,-12); c.closePath(); c.fill(); } c.restore(); }
  /* le petit matin, la falaise, l'entrée de la grotte (eclaire = la lampe éclaire dedans) */
  function falaiseAJ(c,T,{eclaire=0}={}){ const g=c.createLinearGradient(0,-200,0,330); g.addColorStop(0,'#ffd8e8'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(330,330,58,Math.PI,0); c.fill();
    c.fillStyle='#a6957f'; c.strokeStyle='#6b5d4c'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,350); c.lineTo(40,330); c.quadraticCurveTo(140,280,250,300); c.lineTo(290,270); c.quadraticCurveTo(400,250,480,268); c.quadraticCurveTo(620,236,760,262); c.lineTo(1000,250); c.lineTo(1256,280); c.lineTo(1256,920); c.lineTo(-200,920); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#8d7d68'; c.lineWidth=5; for(const [x,y,l] of [[40,420,110],[860,360,140],[120,580,90],[880,470,100],[800,600,60]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+l,y+16); c.stroke(); }
    const {x,yB,w,h}=GR; c.fillStyle='#141217'; c.strokeStyle='#4d4237'; c.lineWidth=10; c.beginPath(); c.moveTo(x-w/2,yB); c.lineTo(x-w/2,yB-h*.55); c.quadraticCurveTo(x-w/2,yB-h,x,yB-h); c.quadraticCurveTo(x+w/2,yB-h,x+w/2,yB-h*.55); c.lineTo(x+w/2,yB); c.closePath(); c.fill(); c.stroke();
    if(eclaire>0){ c.save(); c.clip(); c.fillStyle=`rgba(255,224,130,${.55*eclaire})`; c.beginPath(); c.moveTo(x-w*.75,yB+200); c.lineTo(x-w/2-40,yB-h-40); c.lineTo(x+w/2+60,yB-h); c.lineTo(x+w/2+40,yB+40); c.closePath(); c.fill();
      /* deux branches, d'un mur à l'autre : les pattes s'y accrochent */
      c.strokeStyle=`rgba(92,58,30,${eclaire})`; c.lineWidth=13; for(const yb of [PEND[0][1]-39,PEND[5][1]-39]){ c.beginPath(); c.moveTo(x-w/2-20,yb); c.lineTo(x+w/2+20,yb); c.stroke(); } c.restore(); }
    c.fillStyle='#8c7b66'; c.fillRect(-200,yB,1456,400); c.fillStyle='#74c69d'; for(let k=0;k<14;k++){ c.beginPath(); c.ellipse(-20+k*80,yB+6,30,12,0,Math.PI,0); c.fill(); } }
  const croixAJ=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  function oublieAJ(c,x,y,rx,ry){ c.save(); c.strokeStyle='#e03131'; c.lineWidth=6; c.setLineDash([13,9]); c.beginPath(); c.roundRect(x-rx,y-28,rx*2,ry+28,22); c.stroke(); c.restore(); }
  /* une pâte (un tube rayé) */
  function pateAJ(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#ffd43b'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-14); c.lineTo(46,-14); c.lineTo(36,14); c.lineTo(-50,14); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(176,137,0,.6)'; for(let k=-30;k<40;k+=14){ c.beginPath(); c.moveTo(k,-12); c.lineTo(k-8,12); c.stroke(); } c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(41,0,5,13,0,0,7); c.fill(); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,500); const z=entreE(T,tCinq-.3,tCinq+.2), fe=douxE(entreE(T,tFerm-.1,tFerm+.6));
      /* la boîte ouverte, on voit les pâtes ; puis le couvercle se pose */
      c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(400,690,310,20,0,0,7); c.fill();
      c.fillStyle='#fff3d6'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(110,430,580,250,18); c.fill(); c.stroke();
      if(z>0) for(let k=0;k<5;k++) pateAJ(c,190+k*105,669-75*z,-Math.PI/2,z*1.5); /* debout au fond de la boîte */
      if(fe>0){ const y=270+150*fe; c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.roundRect(86,y-10,628,40,12); c.fill(); c.stroke(); if(fe>=1){ c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(116,452,568,222,14); c.fill(); } }
      if(T>=tCinq) bulleNbGS(c,400,146,5,{r:86,z:zoomB(T,tCinq,.4),coul:'#2f9e44'});
      if(T>=tUne-.2){ c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(876,652,100,12,0,0,7); c.fill(); } if(T>=tUne-.2) pateAJ(c,880,610,-.3,2*Math.min(1.1,zoom(T,tUne-.2,.4)));
      if(T>=tComC) demandeCT(c,860,220,98,zoomB(T,tComC,.4)); tab.maj(); return; }
    const enR=T>=r, ecl=enR?douxE(entreE(T,tDix2-.5,tDix2+.3))*(T>=tNuit?1-.6*entreE(T,tNuit,tNuit+1.2):1):0; const zk=enR?1+.45*douxE(entreE(T,tDix2-.6,tDix2+.4)):1; c.save(); c.translate(GR.x,GR.yB); c.scale(zk,zk); c.translate(-GR.x,-GR.yB); falaiseAJ(c,T,{eclaire:ecl});
    if(T<q){ /* elles rentrent dans la grotte, l'une après l'autre */ for(let k=0;k<5;k++){ const t0=tChut-.6+k*1.1, u=entreE(T,t0,t0+2.6); if(u<=0||u>=1) continue; const a=douxE(u), X=1100+(GR.x-1100)*a+Math.sin(u*9)*30, Y=60+(GR.yB-150-60)*a; chauveAJ(c,X,Y,1.2*(1-.5*a),{T,k,a:u>.85?1-(u-.85)/.15:1}); } c.restore(); tab.maj(); return; }
    /* la grotte éclairée : dix chauves-souris, la tête en bas */
    if(ecl>0) PEND.forEach(([x,y],i)=>{ const l=T>=tSixF&&T<tNeufF?(i<6?.85:0):T>=tNeufF?(i<9?.6:0):T<tSixF&&T>=tDix2?.8:0; chauveAJ(c,x,y,.8,{enBas:true,l,a:ecl*(T>=tNeufF&&i===9?.4:1)}); });
    if(enR&&T>=tNeufF&&ecl>0) oublieAJ(c,PEND[9][0],PEND[9][1],36,50); c.restore();
    /* les quatre qui arrivent ; dans la réponse, elles entrent une à une */
    for(let k=0;k<4;k++){ const [x,y]=CIEL[k]; if(!enR){ const v=entreE(T,tQ4-.8+k*.25,tQ4+.2+k*.25); if(v<=0) continue; chauveAJ(c,x+(1-douxE(v))*380,y+Math.sin(T*2+k)*5,1.0,{T,k,l:T>=tQ4-.1&&T<tComb-.3?.8:0}); continue; }
      const u=entreE(T,D[k]-1.4,D[k]-.05); if(u>=1) continue; const a=douxE(u); chauveAJ(c,x+(B6[0]-x)*a,y+(B6[1]+20-y)*a+Math.sin(T*2+k)*5*(1-a),1.0*(1-.5*a),{T,k,a:u>.85?1-(u-.85)/.15:1}); }
    /* les bulles : six dans la grotte, puis dans ma tête */
    if(!enR){ if(T>=t6){ const u=douxE(entreE(T,tTete-.9,tTete)); if(u<1) bulleNbGS(c,B6[0]+(PEN[0]-B6[0])*u,B6[1]+(PEN[1]-B6[1])*u-60*Math.sin(Math.PI*u),6,{r:B6[2],z:zoomB(T,t6,.4),lueur:u>0?.9:0}); else penseeCT(c,PEN[0],PEN[1],PEN[2],6,PEN[3],PEN[4],{z:zoom(T,tTete,.35)}); }
      if(T>=tComb) demandeCT(c,...BC,zoomB(T,tComb,.4)); if(T>=tDoigts-.2) mainLeveeE(c,930,648,1.05,0,'#1c7ed6'); }
    else { penseeCT(c,PEN[0],PEN[1],PEN[2],6,PEN[3],PEN[4],{z:1+.12*Math.max(0,1-Math.abs(T-tSixR-.3)*3)}); const n=nbDitGS(T,D);
      if(T<tSixF){ if(n) bulleNbGS(c,BC[0],BC[1],6+n,{r:BC[2],z:zoomB(T,T>=tDix2?tDix2:D[n-1],.4),lueur:n===4?1:0}); if(n&&T<tDix2) mainLeveeE(c,930,648,1.05,n,'#1c7ed6',{lueur:.8}); }
      else if(T<tNeufF){ bulleNbGS(c,BC[0],BC[1],6,{r:BC[2],z:zoomB(T,tSixF,.4),coul:GRIS}); croixAJ(c,BC[0],BC[1],48,zoom(T,tSixF+.5,.4)); }
      else if(T<tNuit){ bulleNbGS(c,BC[0],BC[1],9,{r:BC[2],z:zoomB(T,tNeufF,.4),coul:GRIS}); croixAJ(c,BC[0],BC[1],48,zoom(T,tNeufF+.5,.4)); } }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🦇 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('💭',[tTete]),
    choix:[[mainsSvgGS(9),mq('neuf')],[mainsSvgGS(6),mq('six',3)],[mainsSvgGS(10),mq('dix')]],reponse:phraseCT(`🦇${NBSP}${NBSP}10`,[D[3]])});
  const cs=(x,y)=>`<g transform="translate(${x} ${y}) scale(1)" stroke="#2b1a5e" stroke-width="3.5" stroke-linejoin="round"><path d="M14 -6 L58 -44 L92 -24 Q78 -12 72 2 Q60 -6 52 8 Q40 0 30 10 Q22 2 12 4 Z M-14 -6 L-58 -44 L-92 -24 Q-78 -12 -72 2 Q-60 -6 -52 8 Q-40 0 -30 10 Q-22 2 -12 4 Z" fill="#5f3dc4"/><ellipse cy="4" rx="18" ry="22" fill="#7950f2"/><path d="M6 -30 L16 -50 L19 -24 Z M-6 -30 L-16 -50 L-19 -24 Z" fill="#7950f2"/><circle cy="-22" r="17" fill="#7950f2"/><g stroke="none"><circle cx="7" cy="-24" r="5" fill="#fff"/><circle cx="-7" cy="-24" r="5" fill="#fff"/><circle cx="7" cy="-23" r="2.6" fill="#212529"/><circle cx="-7" cy="-23" r="2.6" fill="#212529"/></g></g>`;
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><defs><linearGradient id="gaj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd8e8"/><stop offset="1" stop-color="#ffe8cc"/></linearGradient></defs><rect width="1000" height="536" rx="40" fill="url(#gaj)"/><path d="M0 340 L120 310 Q240 270 360 296 Q470 262 560 296 L1000 286 V496 A40 40 0 0 1 960 536 H40 A40 40 0 0 1 0 496 Z" fill="#a6957f" stroke="#6b5d4c" stroke-width="7"/><path d="M80 536 V430 Q80 318 250 318 Q420 318 420 430 V536 Z" fill="#141217" stroke="#4d4237" stroke-width="10"/><circle cx="250" cy="440" r="80" fill="#fff" stroke="#1c7ed6" stroke-width="12"/><text x="250" y="483" font-family="Segoe UI" font-weight="900" font-size="118" text-anchor="middle" fill="#1c7ed6">6</text>${[[545,100],[775,95],[640,232],[870,226]].map(([x,y])=>cs(x,y)).join('')}</svg>`;
  miniShortGS(outils,q-.3,`Combien de chauves-souris${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les chauves-souris de la grotte',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tDix2,tEcrivez}) };
};
