/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 64 : « Les ailes de la libellule » (micro ce2_segments_codage), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-codage-segments-short.json.
   Une libellule bleue posée ; je dessine ses deux ailes du haut, chacune avec le même petit trait ; l'une « 4 cm ».
   L'autre aile ? A 8 cm, B 4 cm, C 6 cm → B (même trait, même longueur ; 8 = le double). À toi : 3 côtés au même trait, l'un 7 cm.
   Dessins propres à l'épisode (suffixe Gp64). Ceinture blanche.
   ============================================================ */

/* LES PETITS TRAITS du codage, au MILIEU du segment A → B, perpendiculaires : n = 1 ou 2 (2 traits bien écartés) */
function traitsGp64E(c,A,B,n=1,{coul='#e03131',L=28,ecart=16,lw=7,lueur=0}={}){ const dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d, M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  if(lueur>0) halo_FA(c,M[0],M[1],L*1.4+n*8,lueur);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, cx=M[0]+ux*o, cy=M[1]+uy*o; c.beginPath(); c.moveTo(cx-uy*L/2,cy+ux*L/2); c.lineTo(cx+uy*L/2,cy-ux*L/2); c.stroke(); } }
/* L'étang : ciel, eau, roseaux, un nénuphar */
function etangGp64E(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#74c0fc'; c.fillRect(0,120,1056,600);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let r=0;r<6;r++) for(let i=0;i<6;i++){ const x=60+i*190+(r%2)*90+14*Math.sin(T+r), y=170+r*100; c.beginPath(); c.arc(x,y,26,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=8; c.lineCap='round'; for(const x of [30,64,990,1024]){ c.beginPath(); c.moveTo(x,720); c.quadraticCurveTo(x+12,420,x-6,150); c.stroke(); }
  c.fillStyle='#7c4a1e'; for(const x of [24,58,984,1018]){ c.beginPath(); c.roundRect(x-9,150,18,70,9); c.fill(); }
  c.fillStyle='#51cf66'; c.beginPath(); c.arc(528,520,190,.25,2*Math.PI-.25); c.lineTo(528,520); c.closePath(); c.fill(); }
/* La libellule vue de dessus, corps vertical en x = cx, tête en y0 ; renvoie les bouts des ailes du haut (pour le dessin du segment) */
function libelluleGp64E(c,cx,y0,s=1){ c.save(); c.translate(cx,y0); c.scale(s,s);
  const aile=(sx,y,L,a)=>{ c.save(); c.translate(sx*18,y); c.rotate(sx*a); c.fillStyle='rgba(231,245,255,.82)'; c.strokeStyle='#4dabf7'; c.lineWidth=3; c.beginPath(); c.ellipse(sx*L/2,0,L/2,38,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(77,171,247,.5)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,0); c.lineTo(sx*L,0); c.stroke(); c.restore(); };
  aile(-1,120,300,-.12); aile(1,120,300,-.12); aile(-1,170,270,.14); aile(1,170,270,.14);
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-14,180,28,300,14); c.fill(); c.fillStyle='#1864ab'; for(let k=0;k<8;k++) c.fillRect(-14,200+k*34,28,6);
  c.fillStyle='#228be6'; c.beginPath(); c.ellipse(0,130,28,60,0,0,7); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.arc(0,60,34,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-18,48,16,0,7); c.arc(18,48,16,0,7); c.fill();
  c.restore(); }
/* Une page de carnet */
function carnetGp64E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(0,0,0,.22)'; c.fillRect(70,40,940,660); c.fillStyle='#fffdf5'; c.fillRect(58,28,940,660);
  c.strokeStyle='#d0ebff'; c.lineWidth=2; for(let y=64;y<688;y+=36){ c.beginPath(); c.moveTo(58,y); c.lineTo(998,y); c.stroke(); } }

FILMS['codage-segments']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.735,'01-question':13.695,'01b-reponse':9.605,'02-commentaire':10.245,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tLib0=m0('libellule'), tAiles0=m0('ailes',2), tTrait0=m0('trait'), tQuatre0=m0('quatre');
  const mq=(w,k=1)=>mot('01-question',w,k), tAileQ=mq('aile');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTraitR=mr('trait'), tQuatreR=mr('quatre'), tHuitR=mr('Huit'), tDoubleR=mr('double');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tTraitC=mc('trait'), tSeptC=mc('sept'), tAutresC=mc('autres'), tReponds=mc('Réponds');
  const finTitre=tJe0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#c92a2a', MAUVE='#c2255c';
  /* les deux ailes du haut, dessinées en segments : du corps au bout de l'aile */
  const LX=528, LY=60, S1=[[LX-22,LY+122],[LX-312,LY+86]], S2=[[LX+22,LY+122],[LX+312,LY+86]];
  const seg=(c,[a,b],u=1,lueur=0)=>{ segmentRD(c,a[0],a[1],b[0],b[1],{u,lw:9,coul:'#212529',lueur}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois côtés au même trait, l'un 7 cm */
      carnetGp64E(c); const Tr=[[528,130],[788,580],[268,580]];
      figureFA(c,Tr,{coul:'rgba(165,216,255,.4)',trait:'#1864ab',lw:9,u:entreE(T,tToiC,tToiC+.8),ombre:false});
      if(T>=tTraitC) for(let i=0;i<3;i++) traitsGp64E(c,Tr[i],Tr[(i+1)%3],1,{lueur:T<tSeptC?1:0});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,90,56,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tSeptC) coteFA(c,268,580,788,580,`7${NBSP}cm`,{dec:-62,taille:54,coul:'#1864ab'});
      if(T>=tAutresC){ rondNombreE(c,'?',740,320,44,{z:zoom(T,tAutresC,.5),coul:ROSE,fond:'#fff'}); rondNombreE(c,'?',316,320,44,{z:zoom(T,tAutresC+.15,.5),coul:ROSE,fond:'#fff'}); }
      tab.maj(); return; }
    etangGp64E(c,T); libelluleGp64E(c,LX,LY,1);
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* je dessine les deux ailes du haut, le même trait, 4 cm */
      if(T>=tAiles0-.3){ seg(c,S1,entreE(T,tAiles0-.3,tAiles0+.3)); seg(c,S2,entreE(T,tAiles0,tAiles0+.6)); }
      if(T>=tTrait0){ traitsGp64E(c,...S1,1,{lueur:T<tQuatre0?1:0}); traitsGp64E(c,...S2,1,{lueur:T<tQuatre0?1:0}); }
      if(T>=tQuatre0) coteFA(c,...S1[0],...S1[1],`4${NBSP}cm`,{dec:-70,taille:54,coul:'#1864ab'});
      if(T>=tLib0&&T<tAiles0) etiquetteME(c,'libellule',528,690,54,{z:zoom(T,tLib0,.45),coul:'#1864ab'});
      tab.maj(); return; }
    seg(c,S1); seg(c,S2);
    const cl=enR&&T>=tTraitR&&T<tHuitR?.6+.4*Math.sin(T*9):0;
    traitsGp64E(c,...S1,1,{lueur:cl}); traitsGp64E(c,...S2,1,{lueur:cl});
    coteFA(c,...S1[0],...S1[1],`4${NBSP}cm`,{dec:-70,taille:54,coul:'#1864ab'});
    if(!enR){ if(T>=tAileQ) rondNombreE(c,'?',S2[1][0]-150,S2[1][1]+90,44,{z:zoom(T,tAileQ,.5),coul:ORANGE}); }
    else { if(T>=tQuatreR) coteFA(c,...S2[1],...S2[0],`4${NBSP}cm`,{dec:-70,taille:54,coul:VERT,lueur:1});
      if(T>=tTraitR&&T<tHuitR) etiquetteME(c,`même trait = 4${NBSP}cm`,528,640,58,{z:zoom(T,tTraitR,.45),coul:VERT,lueur:1});
      if(T>=tHuitR) etiquetteME(c,`✗ 8${NBSP}cm${NBSP}: le double`,528,640,54,{z:zoom(T,tHuitR,.45),coul:ROUGE}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien mesure'),qd(`l'autre aile${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`); const rep=[rd('Même trait,'),rd(`même longueur${NBSP}:`),rd(`quatre centimètres.`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#74c0fc"/>`+
    `<line x1="150" y1="120" x2="30" y2="100" stroke="#212529" stroke-width="7"/><line x1="180" y1="120" x2="300" y2="100" stroke="#212529" stroke-width="7"/>`+
    `<line x1="85" y1="96" x2="95" y2="124" stroke="#e03131" stroke-width="7"/><line x1="245" y1="96" x2="235" y2="124" stroke="#e03131" stroke-width="7"/><rect x="155" y="70" width="20" height="160" rx="10" fill="#1c7ed6"/></svg>`;
  poserMiniature(outils,q-.3,'Même<br>trait&nbsp;?',miniC);
  return { clips,FIN,titre:'Les ailes de la libellule',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`8${NBSP}cm`,tq('A'),tq('huit')],[`4${NBSP}cm`,tq('B'),tq('quatre')],[`6${NBSP}cm`,tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tQuatreR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
