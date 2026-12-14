/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 70 : « Le ring de boxe » (micro ce2_figure_proprietes), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-proprietes-short.json.
   Mon ring de boxe est un carré ; ce côté mesure 6 m. Le côté d'en face ? A 3 m, B 12 m, C 6 m → C (carré : 4 côtés égaux ; 3 = la moitié, 12 = le double).
   À toi : une piscine en rectangle, un côté de 25 m, le côté d'en face ? Dessins propres à l'épisode (suffixe Gp70). Ceinture blanche.
   ============================================================ */

/* La salle de boxe : murs sombres, projecteurs */
function salleGp70E(c){ c.fillStyle='#343a40'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#495057'; c.fillRect(-200,620,1456,300);
  for(const x of [60,996]){ c.fillStyle='rgba(255,243,191,.18)'; c.beginPath(); c.moveTo(x-30,-20); c.lineTo(x+30,-20); c.lineTo(528+(x-528)*.3+160,700); c.lineTo(528+(x-528)*.3-160,700); c.closePath(); c.fill(); } }
/* Le ring vu d'en haut : tapis bleu, 4 poteaux (coins rouge, bleu, blancs), 3 cordes ; lueurs:{i:u} éclaire le côté i (0 haut, 1 droite, 2 bas, 3 gauche) */
const RING_GP70=rectPtsFA(308,140,440,440), W_GP70=440;
function ringGp70E(c,{lueurs={}}={}){ const P=RING_GP70;
  c.fillStyle='#1c7ed6'; c.fillRect(P[0][0]-30,P[0][1]-30,W_GP70+60,W_GP70+60); c.fillStyle='#339af0'; c.fillRect(P[0][0]+10,P[0][1]+10,W_GP70-20,W_GP70-20);
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; c.strokeRect(P[0][0]+55,P[0][1]+55,W_GP70-110,W_GP70-110);
  for(const [i,v] of Object.entries(lueurs)){ if(!(v>0)) continue; const a=P[+i], b=P[(+i+1)%4]; c.strokeStyle=`rgba(255,212,59,${.9*Math.min(1,v)})`; c.lineWidth=40; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  for(let k=0;k<3;k++){ c.strokeStyle=['#f8f9fa','#e03131','#f8f9fa'][k]; c.lineWidth=7; const d=k*7-7; c.beginPath(); P.forEach((p,i)=>{ const q=[p[0]+(p[0]<528?d:-d),p[1]+(p[1]<360?d:-d)]; i?c.lineTo(...q):c.moveTo(...q); }); c.closePath(); c.stroke(); }
  P.forEach((p,i)=>{ c.fillStyle=['#e03131','#adb5bd','#1c7ed6','#adb5bd'][i]; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],22,0,7); c.fill(); c.stroke(); }); }
/* Les gants rouges posés dans le coin */
function gantsGp70E(c,x,y){ for(const [dx,a] of [[0,-.3],[60,.3]]){ c.save(); c.translate(x+dx,y); c.rotate(a); c.fillStyle='#e03131'; c.strokeStyle='#a51d1d'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-26,-34,52,60,22); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-22,24,44,18); c.restore(); } }
/* Une piscine en rectangle vue d'en haut, avec ses lignes d'eau */
function piscineGp70E(c,x,y,w,h){ c.fillStyle='#dee2e6'; c.fillRect(x-30,y-30,w+60,h+60); c.fillStyle='#4dabf7'; c.fillRect(x,y,w,h);
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x+10,y+k*h/5); c.lineTo(x+w-10,y+k*h/5); c.stroke(); }
  c.strokeStyle='#1864ab'; c.lineWidth=10; c.strokeRect(x,y,w,h); }

FILMS['proprietes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.69,'01-question':13.17,'01b-reponse':11.88,'02-commentaire':10.065,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tRing0=m0('ring'), tCarre0=m0('carré'), tCote0=m0('côté'), tSix0=m0('six');
  const mq=(w,k=1)=>mot('01-question',w,k), tFaceQ=mq('face');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tQuatreR=mr('quatre'), tEgauxR=mr('égaux'), tSixR=mr('six'), tTroisR=mr('Trois'), tMoitieR=mr('moitié'), tDouzeR=mr('douze'), tDoubleR=mr('double'), tRienR=mr('rien');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tPiscineC=mc('piscine'), tVingtC=mc('vingt-cinq'), tFaceC=mc('face'), tReponds=mc('Réponds');
  const finTitre=tRing0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const P=RING_GP70, cote=(i,txt,o={})=>{ const a=P[i], b=P[(i+1)%4]; coteFA(c0(),a[0],a[1],b[0],b[1],txt,{dec:i%2?110:88,taille:58,...o}); };
  let C0=null; const c0=()=>C0;

  function dessiner(T){ const c=tab.c; C0=c; tab.effacer();
    if(T>=com){ /* à toi : la piscine, un côté de 25 m, le côté d'en face ? */
      c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,1120);
      piscineGp70E(c,160,190,740,340);
      if(T>=tVingtC) coteFA(c,160,530,900,530,`25${NBSP}m`,{dec:-70,taille:62,vis:zoom(T,tVingtC,.45),coul:BLEU});
      if(T>=tFaceC) coteFA(c,160,190,900,190,'?',{dec:70,taille:68,vis:zoom(T,tFaceC,.45),coul:ROSE,lueur:1});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,130,60,52,{z:zoom(T,tToiC,.45),coul:ORANGE});
      tab.maj(); return; }

    salleGp70E(c);
    if(T>=q){ /* la question, puis la réponse : le côté d'en face ; les 4 côtés s'allument */
      const enR=T>=r, l={};
      if(!enR&&T>=tFaceQ) l[0]=.55+.45*Math.sin(T*5);
      if(enR&&T>=tQuatreR&&T<tTroisR){ for(let i=0;i<4;i++) if(T>=tQuatreR+i*.25) l[i]=1; }
      ringGp70E(c,{lueurs:l}); gantsGp70E(c,375,490);
      cote(2,`6${NBSP}m`,{coul:BLEU});
      if(T>=tFaceQ&&!(enR&&T>=tSixR)) cote(0,'?',{coul:ROSE,taille:64,lueur:1});
      if(enR&&T>=tSixR){ cote(0,`6${NBSP}m`,{coul:VERT,lueur:T<tTroisR?1:0}); cote(1,`6${NBSP}m`,{coul:VERT}); cote(3,`6${NBSP}m`,{coul:VERT}); }
      if(enR&&T>=tEgauxR&&T<tTroisR){ etiquetteME(c,`carré${NBSP}:`,528,276,50,{z:zoom(T,tEgauxR,.45),coul:BLEU,lueur:1}); etiquetteME(c,'4 côtés égaux',528,392,44, /* HD : −15 % et plus haut, loin des cordes */{z:zoom(T,tEgauxR,.45),coul:BLEU,lueur:1}); }
      if(enR&&T>=tMoitieR) etiquetteME(c,`✗ 3${NBSP}m${NBSP}: la moitié`,528,265,40,{z:zoom(T,tMoitieR,.45),coul:ROUGE});
      if(enR&&T>=tDoubleR) etiquetteME(c,`✗ 12${NBSP}m${NBSP}: le double`,528,395,40,{z:zoom(T,tDoubleR,.45),coul:ROUGE}); /* HD s70 : remontées, ≥ 15 px au-dessus des gants, en 40 pour dégager les cordes */
      tab.maj(); return; }

    /* l'accroche : la salle, le ring carré, les gants ; un côté : 6 m */
    ringGp70E(c,{lueurs:T>=tCote0?{2:Math.min(1,entreE(T,tCote0,tCote0+.3))}:{}}); gantsGp70E(c,375,490);
    if(T>=tCarre0) etiquetteME(c,'un carré',528,360,62,{z:zoom(T,tCarre0,.45),coul:BLEU});
    if(T>=tSix0) cote(2,`6${NBSP}m`,{coul:BLEU,vis:zoom(T,tSix0,.45)});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien mesure'),qd(`le côté d'en face${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`6 mètres`,[tSixR,mr('mètres')])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#343a40"/>`+
    `<rect x="65" y="40" width="200" height="200" fill="#339af0" stroke="#f8f9fa" stroke-width="8"/>`+
    `<text x="165" y="290" font-family="Segoe UI" font-weight="800" font-size="44" text-anchor="middle" fill="#fff">6 m</text>`+
    `<text x="165" y="160" font-family="Segoe UI" font-weight="800" font-size="72" text-anchor="middle" fill="#ffd43b">?</text></svg>`;
  poserMiniature(outils,q-.3,`Le ring carré${NBSP}:<br>et en face${NBSP}?`,miniC);
  return { clips,FIN,titre:'Le ring de boxe',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`3${NBSP}m`,tq('A'),tq('trois')],[`12${NBSP}m`,tq('B'),tq('douze')],[`6${NBSP}m`,tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tSixR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
