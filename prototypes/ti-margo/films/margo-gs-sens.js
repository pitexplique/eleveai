/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 21 : « Les perroquets de la branche » (notion « Le rang », micro gs_rang_sens), 16/12/2026.
   Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-sens-short.json. Le tronc est à gauche ; en partant du tronc : rouge, bleu, vert, blanc, jaune.
   Le deuxième en partant du bout ? A bleu, B blanc, C jaune → B. Parents : cinq petites voitures en ligne.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['sens']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.14,'01-question':17.36,'01b-reponse':11.835,'02-commentaire':12.4,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tJungle=m0('jungle'), tTronc0=m0('tronc'), tBout0=m0('bout');
  const mq=m('01-question'), tBoutQ=mq('bout'), tDeux=mq('deuxième'), tPose=mq('doigt');
  const mr=m('01b-reponse'), tBoutR=mr('bout'), P=[mr('Premier'),mr('Deuxième')], tBlanc=mr('blanc'), tBleu=mr('bleu'), tTroncR=mr('tronc');
  const mc=m('02-commentaire'), tCinq=mc('cinq'), tLaq=mc('laquelle'), tCote=mc('côté'), tAutre=mc("l'autre"), tEcrivez=mc('Écrivez');
  const finTitre=tJungle-.3;

  /* ---------- dessins locaux (suffixe SE) ---------- */
  const PLUME={rouge:'#e03131',bleu:'#1c7ed6',vert:'#2f9e44',blanc:'#ffffff',jaune:'#ffd43b'}, ORD=['rouge','bleu','vert','blanc','jaune'];
  const XP=i=>228+i*172, YB=476, XT=70, XE=1004, SP=1.6; /* grands perroquets */
  function jungleSE(c){ c.fillStyle='#c3fae8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#96f2d7'; for(const [x,y,r] of [[200,120,120],[420,60,130],[680,100,140],[930,60,130],[1060,200,110]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#63e6be'; c.fillRect(-200,640,1456,400); for(let x=-20;x<1100;x+=120){ c.beginPath(); c.arc(x,650,72,0,7); c.fill(); }
    c.strokeStyle='#20c997'; c.lineWidth=9; for(const [x,h] of [[340,150],[640,110],[880,170]]){ c.beginPath(); c.moveTo(x,-10); c.quadraticCurveTo(x+26,h*.5,x,h); c.stroke(); c.fillStyle='#20c997'; for(let y=30;y<h;y+=40){ c.beginPath(); c.ellipse(x+22,y,20,9,.5,0,7); c.fill(); } } }
  function arbreSE(c,lt,lb){ haloCT(c,XT,400,130,360,lt); c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(-60,760); c.quadraticCurveTo(20,500,-10,-20); c.lineTo(136,-20); c.quadraticCurveTo(116,420,180,760); c.closePath(); if(lt>0){ c.strokeStyle='#ffc933'; c.lineWidth=34; c.stroke(); } c.fill(); c.strokeStyle='#5c3d0a'; c.lineWidth=7; c.stroke(); c.strokeStyle='rgba(92,61,10,.6)'; c.lineWidth=5; for(const [x,y] of [[30,120],[84,230],[36,330],[90,610],[50,680]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+8,y+60); c.stroke(); }
    haloCT(c,XE,YB+14,90,90,lb); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=6; c.beginPath(); c.moveTo(110,YB-12); c.lineTo(XE,YB+4); c.quadraticCurveTo(XE+16,YB+14,XE,YB+22); c.lineTo(114,YB+46); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const [x,y,a] of [[XE+14,YB-14,-.7],[XE+20,YB+36,.7]]){ c.beginPath(); c.ellipse(x,y,34,14,a,0,7); c.fill(); c.stroke(); } }
  function perroquetSE(c,x,y,s,coul,{lueur=0,vol=0,T=0,k=0}={}){ haloCT(c,x,y-60*s,53*s,150*s,lueur*1.4); c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#343a40'; c.lineWidth=4.5; c.fillStyle=PLUME[coul]; const A=g=>{ c.beginPath(); g(); c.fill(); c.stroke(); };
    A(()=>{ c.moveTo(-16,-30); c.lineTo(-26,76); c.lineTo(0,90); c.lineTo(22,72); c.lineTo(16,-30); c.closePath(); }); if(vol){ const b=Math.sin(T*16+k)*26; for(const g of [-1,1]) A(()=>{ c.moveTo(g*26,-96); c.quadraticCurveTo(g*90,-150-b,g*120,-96-b); c.quadraticCurveTo(g*80,-70,g*26,-46); c.closePath(); }); }
    A(()=>c.ellipse(0,-66,42,62,0,0,7)); A(()=>c.arc(0,-134,36,0,7)); if(!vol) for(const g of [-1,1]){ c.save(); c.globalAlpha=1; c.fillStyle=PLUME[coul]; A(()=>c.ellipse(g*32,-62,15,44,g*.12,0,7)); c.restore(); }
    c.strokeStyle='#343a40'; c.beginPath(); c.moveTo(-8,-168); c.quadraticCurveTo(-14,-190,-2,-196); c.moveTo(4,-168); c.quadraticCurveTo(10,-188,22,-190); c.stroke(); c.fillStyle='#fff'; for(const g of [-1,1]) A(()=>c.arc(g*15,-142,11,0,7)); c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*14,-141,5,0,7); c.fill(); } c.fillStyle='#495057'; A(()=>{ c.moveTo(-13,-130); c.quadraticCurveTo(0,-142,13,-130); c.quadraticCurveTo(10,-108,0,-102); c.quadraticCurveTo(-10,-110,-13,-130); });
    if(!vol){ c.strokeStyle='#868e96'; c.lineWidth=7; for(const g of [-14,14]){ c.beginPath(); c.moveTo(g,-8); c.lineTo(g,12); c.stroke(); } } c.restore(); }
  const doigtSE=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const perroSvg=k=>`<svg width="84" height="92" viewBox="0 0 84 92" style="vertical-align:middle"><g stroke="#343a40" stroke-width="4"><path d="M36 5 Q34 0 40 -2 M44 6 Q50 0 54 2" fill="none"/><ellipse cx="42" cy="74" rx="32" ry="26" fill="${PLUME[k]}"/><circle cx="42" cy="36" r="30" fill="${PLUME[k]}"/><circle cx="30" cy="30" r="9" fill="#fff"/><circle cx="54" cy="30" r="9" fill="#fff"/><path d="M31 41 Q42 31 53 41 Q50 58 42 62 Q34 58 31 41 Z" fill="#495057"/></g><circle cx="31" cy="31" r="4" fill="#212529"/><circle cx="53" cy="31" r="4" fill="#212529"/></svg>`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,360); const CV=['#22b8cf','#e03131','#ffd43b','#2f9e44','#9c36b5'], X=i=>216+i*145, Y=()=>640, /* une seule file, entre le verre et la tasse */ d=T>=tCote-.6&&T<tAutre-.5, e=T>=tAutre-.5;
      /* un verre d'un côté, une tasse de l'autre */
      c.save(); c.translate(72,640); c.scale(1.3,1.5); c.translate(-100,-620); haloCT(c,100,540,62,96,d?.9:0); c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=6; c.beginPath(); c.moveTo(52,460); c.lineTo(148,460); c.lineTo(134,620); c.lineTo(66,620); c.closePath(); c.fill(); c.stroke(); c.restore();
      c.save(); c.translate(942,640); c.scale(1.2,1.5); c.translate(-956,-620); haloCT(c,960,560,74,84,e?.9:0); c.strokeStyle='#c2410c'; c.lineWidth=12; c.beginPath(); c.arc(1010,560,26,-1.3,1.3); c.stroke(); c.lineWidth=6; c.fillStyle='#ffa94d'; c.beginPath(); c.roundRect(902,504,108,116,[6,6,30,30]); c.fill(); c.stroke(); c.restore();
      for(let i=0;i<5;i++) voitureE(c,X(i),Y(i),136,CV[i],{z:zoom(T,tCinq+i*.2,.4)}); if(T>=tLaq) demandeCT(c,506,180,110,zoom(T,tLaq,.4));
      if(d) flecheCT(c,76,X(1),420,entreE(T,tCote-.5,tCote+.3),{h:70,coul:'#1971c2'}); if(e) flecheCT(c,940,X(3),420,entreE(T,tAutre-.4,tAutre+.4),{h:70,coul:'#c2410c'}); tab.maj(); return; }
    const enR=T>=r, n=enR?nbDitGS(T,P):0, bl=enR&&T>=tBleu-.2, part=enR?entreE(T,com-1.9,com):0;
    jungleSE(c); arbreSE(c,!enR?(T<q&&T>=tTronc0-.3&&T<tBout0-.6?.8:0):T>=tTroncR-.3?.8:0,!enR?((T<q&&T>=tBout0)||(T>=tBoutQ-.2&&T<tDeux-1)||T>=tPose?.95:0):T>=tBoutR-.2&&T<P[0]?.95:0);
    ORD.forEach((k,i)=>{ const j=4-i, l=!enR?0:bl?(i===1?1:i===3?.5:0):j===n-1?1:j<n?.25:0, v=part>0; perroquetSE(c,XP(i)+part*(i-1.5)*90,YB-(v?part*part*640:0)+(i*3.4),enR&&i===3&&T>=tBlanc&&!bl?SP*1.06:SP,k,{lueur:v?0:l,vol:v?1:0,T,k:i}); });
    if(!enR&&T>=tDeux) demandeCT(c,572,82,70,zoom(T,tDeux,.4));
    if(enR&&!bl&&T>=P[0]-.45){ const x=!n?XE+(XP(4)-XE)*douxE(entreE(T,P[0]-.45,P[0])):n===1?XP(4)+(XP(3)-XP(4))*douxE(entreE(T,P[1]-.45,P[1])):XP(3); doigtSE(c,x,n||T>=P[0]-.45?YB-SP*196+2:YB-12); }
    if(bl&&!part){ flecheCT(c,XT+40,XP(0),150,entreE(T,tTroncR-.5,tTroncR),{coul:'#868e96',h:40}); flecheCT(c,XP(0)+8,XP(1),150,entreE(T,tTroncR,tTroncR+.5),{coul:'#868e96',h:40}); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:com,phrase:phraseCT(`🦜🦜🦜 👈 …${NBSP}?`,[tBoutQ,tBoutQ,tDeux]),pause:phraseCT('👉',[tPose]),
    choix:[[perroSvg('bleu'),mq('bleu')],[perroSvg('blanc'),mq('blanc')],[perroSvg('jaune'),mq('jaune')]],reponse:phraseCT('⚪ ✅',[tBlanc,tBlanc+.5])});
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><rect width="1000" height="536" rx="40" fill="#96f2d7"/><path d="M110 372 L960 388 V420 L110 440 Z" fill="#8a5a2b" stroke="#5c3d0a" stroke-width="8"/><path d="M0 40 Q0 0 40 0 H150 Q130 300 170 536 H40 Q0 536 0 496 Z" fill="#8a5a2b" stroke="#5c3d0a" stroke-width="8"/>${['rouge','bleu','vert'].map((k,i)=>`<g transform="translate(${312+i*250} -250) scale(3.1)" stroke="#343a40" stroke-width="3"><path d="M-10 200 L-14 234 L0 242 L14 234 L10 200 Z" fill="${PLUME[k]}"/><path d="M-9 218 v10 M9 218 v10" stroke="#868e96" stroke-width="4"/><path d="M0 92 q-10 -8 -12 -2 M0 92 q0 -12 5 -9 M0 92 q10 -8 13 -1" fill="none"/><ellipse cx="0" cy="178" rx="30" ry="42" fill="${PLUME[k]}"/><path d="M-22 150 Q-42 176 -27 210 Q-12 186 -22 150 Z M22 150 Q42 176 27 210 Q12 186 22 150 Z" fill="${PLUME[k]}"/><circle cx="0" cy="118" r="28" fill="${PLUME[k]}"/><circle cx="-11" cy="111" r="9" fill="#fff"/><circle cx="11" cy="111" r="9" fill="#fff"/><circle cx="-10" cy="112" r="3" fill="#212529"/><circle cx="12" cy="112" r="3" fill="#212529"/><path d="M-10 124 Q0 115 10 124 L0 142 Z" fill="#495057"/></g>`).join('')}</svg>`;
  miniShortGS(outils,q-.3,`D’où${NBSP}je${NBSP}pars${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les perroquets de la branche',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tBlanc,tEcrivez}) };
};
