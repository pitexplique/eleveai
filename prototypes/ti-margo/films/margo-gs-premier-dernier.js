/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 19 : « La course des escargots » (notion « Le rang », micro gs_rang_premier_dernier), 16/12/2026.
   Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-premier-dernier-short.json. L'arrivée est la salade (à gauche) ; en partant d'elle : jaune, bleue, rouge, verte.
   Le deuxième ? A jaune, B bleue, C verte → B. Parents : quatre doudous en file devant la porte, l'avant-dernier ?
   Ceinture blanche. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['premier-dernier']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.53,'01-question':18.955,'01b-reponse':14.365,'02-commentaire':10.695,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tCourse=m0('course'), tSal0=m0('salade');
  const mq=m('01-question'), tPrem=mq('premier'), tSalQ=mq('salade'), tDeuxQ=mq('deuxième');
  const mr=m('01b-reponse'), tPars=mr('pars'), tSalR=mr('salade'), tJ=mr('Première'), tB=mr('Deuxième'), tV=mr('verte'), tMais=mr('Mais'), tFinie=mr('finie');
  const mc=m('02-commentaire'), tQuatre=mc('quatre'), tPorte=mc('porte'), tAD=mc("l'avant-dernier"), tEcrivez=mc('Écrivez');
  const finTitre=tCourse-.25;

  /* ---------- dessins locaux (suffixe PD) ---------- */
  const COQ={jaune:'#ffd43b',bleue:'#1c7ed6',rouge:'#e03131',verte:'#2f9e44'};
  function potagerPD(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#e9ecef'; for(const [x,y,r] of [[760,90,36],[806,74,46],[856,92,34],[300,110,28],[336,98,36],[374,112,26]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.strokeStyle='#c98a2b'; c.fillStyle='#f3d9b1'; c.lineWidth=4; for(let x=-30;x<1080;x+=74){ c.beginPath(); c.moveTo(x,300); c.lineTo(x,150); c.lineTo(x+22,124); c.lineTo(x+44,150); c.lineTo(x+44,300); c.closePath(); c.fill(); c.stroke(); } c.fillRect(-40,200,1140,22); c.strokeRect(-40,200,1140,22);
    c.fillStyle='#a9713a'; c.fillRect(-200,290,1456,800); c.strokeStyle='#c68642'; c.lineWidth=92; c.lineCap=c.lineJoin='round'; c.lineWidth=230; c.beginPath(); c.moveTo(-200,545); c.lineTo(1256,545); c.stroke(); c.lineCap='butt'; c.lineJoin='miter'; c.strokeStyle='rgba(92,51,23,.35)'; c.lineWidth=5; for(const y of [326,360]){ c.beginPath(); c.moveTo(-200,y); c.quadraticCurveTo(500,y+14,1256,y); c.stroke(); }
    c.fillStyle='rgba(116,192,252,.75)'; for(const [x,y,a] of [[420,690,80],[900,372,64]]){ c.beginPath(); c.ellipse(x,y,a,12,0,0,7); c.fill(); } }
  /* un escargot tourné vers la salade (à gauche), la coquille de couleur ; (x, y) = le milieu du pied */
  function escargotPD(c,x,y,s,coul,{T=0,k=0,lueur=0,va=0}={}){ haloCT(c,x+8*s,y-62*s,112*s,92*s,lueur); const e=va?Math.sin(T*5+k)*6:0; c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#ffe0b5'; c.strokeStyle='#8a5a2b'; c.lineWidth=4;
    for(const d of [0,16]){ c.beginPath(); c.moveTo(-70+d,-72); c.lineTo(-80+d*1.5,-116); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-80+d*1.5,-118,7,0,7); c.fill(); } c.fillStyle='#ffe0b5';
    c.beginPath(); c.moveTo(-88-e,-58); c.quadraticCurveTo(-88-e,-86,-62,-84); c.quadraticCurveTo(-40,-82,-40,-46); c.lineTo(40,-30); c.quadraticCurveTo(80,-22,92+e,0); c.lineTo(-58-e,0); c.quadraticCurveTo(-82-e,-20,-88-e,-58); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c92a2a'; c.beginPath(); c.arc(-72,-58,10,.6,2.2); c.stroke();
    c.fillStyle=COQ[coul]; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=5; c.beginPath(); c.arc(16,-66,54,0,7); c.fill(); c.stroke(); c.beginPath(); for(let a=0;a<=13;a+=.3){ const q=46-a*3.3; c.lineTo(16+Math.cos(a)*q,-66+Math.sin(a)*q); } c.stroke(); c.restore(); }
  const coqSvgPD=k=>`<svg width="100" height="92" viewBox="0 0 100 92" style="vertical-align:middle"><circle cx="50" cy="46" r="41" fill="${COQ[k]}" stroke="#343a40" stroke-width="5"/><path d="M85 46 A35 35 0 1 1 50 14 A28 28 0 1 1 24 46 A23 23 0 1 1 50 66 A16 16 0 1 1 62 46" fill="none" stroke="#343a40" stroke-width="5"/></svg>`;
  const doigtPD=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  /* les doudous des parents : un lapin, un ourson, un chat, un canard, en file devant la porte */
  function doudouPD(c,x,yBas,s,k,{z=1,lueur=0}={}){ if(z<=0) return; haloCT(c,x,yBas-92*s,74*s,112*s,lueur); c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.12,z),s*Math.min(1.12,z)); c.fillStyle=['#ced4da','#c08550','#ffa94d','#ffe066'][k]; c.strokeStyle='#495057'; c.lineWidth=4; const A=(f)=>{ c.beginPath(); f(); c.fill(); c.stroke(); };
    if(k===0) for(const d of [-18,18]) A(()=>c.ellipse(d,-186,12,38,d*.006,0,7)); else if(k===1) for(const d of [-34,34]) A(()=>c.arc(d,-160,15,0,7)); else if(k===2) for(const d of [-1,1]) A(()=>{ c.moveTo(d*42,-176); c.lineTo(d*8,-162); c.lineTo(d*40,-134); c.closePath(); });
    for(const d of [-26,26]) A(()=>c.ellipse(d,-12,20,14,0,0,7)); for(const d of [-1,1]) A(()=>c.ellipse(d*42,-62,14,24,d*-.5,0,7)); A(()=>c.ellipse(0,-52,40,46,0,0,7)); A(()=>c.arc(0,-128,42,0,7));
    c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-134,5,0,7); c.fill(); c.beginPath(); c.arc(15,-134,5,0,7); c.fill(); if(k===3){ c.fillStyle='#f76707'; A(()=>c.ellipse(0,-116,20,9,0,0,7)); } else { c.beginPath(); c.arc(0,-120,6,0,7); c.fill(); c.beginPath(); c.arc(0,-114,10,.3,2.8); c.stroke(); } c.restore(); }

  const ORD=['jaune','bleue','rouge','verte'], SC=1.22, X=i=>276+i*219, YP=600; /* quatre grands escargots, une seule file */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe8cc'; for(let x=-40;x<1100;x+=120) c.fillRect(x,0,60,560); c.fillStyle='#d4a373'; c.fillRect(-200,560,1456,600);
      c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=8; c.beginPath(); c.roundRect(24,60,230,504,8); c.fill(); c.stroke(); c.lineWidth=5; c.strokeRect(58,100,162,190); c.strokeRect(58,330,162,190); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(232,312,12,0,7); c.fill(); c.stroke();
      for(let i=0;i<4;i++) doudouPD(c,382+i*188,690,1.55,i,{z:zoom(T,tQuatre+i*.3,.4)}); if(T>=tAD) demandeCT(c,660,180,92,zoom(T,tAD,.4)); tab.maj(); return; }
    potagerPD(c);
    const enR=T>=r, va=T<q?1:0, av=T<q?(1-entreE(T,finTitre,q))*70:0, mange=enR&&T>=tMais?entreE(T,tMais,tFinie):0;
    const lumS=T<q?(T>=tSal0?.8:0):!enR?(T>=tSalQ&&T<tDeuxQ-.6?.9:0):(T>=tSalR&&T<tJ?.9:0);
    if(lumS) haloCT(c,62,548,74,88,lumS); saladeE(c,62,604,58-6*mange);
    const lum=i=>!enR?(i===0&&T>=tPrem&&T<tDeuxQ-.6?.6:0):i===0?(T>=tJ?(T<tB?1:.25):0):i===1?(T>=tB?(T<tV?1:.7):0):i===3?(T>=tV&&T<tMais?.9:0):0;
    for(let i=3;i>=0;i--) escargotPD(c,X(i)-(i===0?16*mange:8*mange),YP-Math.abs(Math.sin(av*.16+i))*(av>0?9:0),SC,ORD[i],{T,k:i,lueur:lum(i),va:va||(mange>0)});
    if(mange>=1&&Math.sin(T*9)>0){ c.fillStyle='#8ce99a'; for(const [dx,dy] of [[0,0],[22,-20],[-16,-26]]){ c.beginPath(); c.arc(120+dx,470+dy,9,0,7); c.fill(); } }
    if(enR){ if(T>=tPars&&T<tJ-.2) doigtPD(c,76,470); else if(T>=tJ&&T<tV-.2){ const u=douxE(entreE(T,tB-.6,tB)); doigtPD(c,X(0)+20+222*u,YP-156,1.2); } else if(T>=tV&&T<tMais) doigtPD(c,X(3)+20,YP-156,1.2); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:com,phrase:phraseCT(`🥬 🐌🐌🐌 …${NBSP}?`,[tSalQ,mq('escargot'),tDeuxQ]),pause:phraseCT('👉',[mq('Montre-le')]),
    choix:[[coqSvgPD('jaune'),mq('jaune')],[coqSvgPD('bleue'),mq('bleue')],[coqSvgPD('verte'),mq('verte')]],reponse:phraseCT('🔵 ✅',[mr('bleue'),mr('bleue')+.5])});
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><rect width="1000" height="536" rx="40" fill="#c68642"/>${['jaune','bleue','rouge'].map((k,i)=>`<g transform="translate(${2+i*322} -308) scale(3)"><path d="M17 182 L10 162 M27 181 L31 161" stroke="#8a5a2b" stroke-width="4"/><circle cx="10" cy="161" r="5" fill="#212529"/><circle cx="31" cy="160" r="5" fill="#212529"/><path d="M9 194 a13 13 0 0 1 26 0 q0 18 12 18 h30 q22 0 28 16 h-70 q-26 0 -26 -34 z" fill="#ffe0b5" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/><circle cx="17" cy="193" r="2.6" fill="#212529"/><path d="M13 201 q5 5 10 0" fill="none" stroke="#c92a2a" stroke-width="2.5"/><circle cx="71" cy="181" r="32" fill="${COQ[k]}" stroke="#343a40" stroke-width="5"/><path d="M71 181 q8 -2 6 8 q-6 12 -18 2 q-8 -14 6 -24 q18 -8 26 10" fill="none" stroke="#343a40" stroke-width="5" stroke-linecap="round"/></g>`).join('')}</svg>`;
  miniShortGS(outils,q-.3,`Qui est${NBSP}premier${NBSP}?`,miniD);
  return { clips,FIN,titre:'La course des escargots',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tB,tEcrivez}) };
};
