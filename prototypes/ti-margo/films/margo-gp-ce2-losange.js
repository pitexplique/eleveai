/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 69 : « Les bases du baseball » (micro ce2_figure_losange), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-losange-short.json.
   Le terrain de baseball vu d'en haut, les 4 bases blanches reliées par 4 côtés de même longueur, posées sur la pointe.
   Que les petits traits : quelle figure à coup sûr ? A un triangle, B un losange, C un cercle → B ; puis l'équerre colle aux 4 coins : un carré posé sur la pointe.
   À toi : un côté d'un losange mesure 6 cm, et les 3 autres ? Dessins propres à l'épisode (suffixe Gp69). Ceinture blanche.
   ============================================================ */

/* Les petits traits du codage : n traits au milieu du côté A → B */
function traitsGp69(c,A,B,n,{t=26,ecart=16,coul='#e03131',lw=8,u=1}={}){ if(!(u>0)||!n) return;
  const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-nx*t,y-ny*t); c.lineTo(x+nx*t,y+ny*t); c.stroke(); }
  c.restore(); }
/* Le terrain de baseball vu d'en haut : gazon, terre ocre du losange, les 4 bases (marbre en bas) */
const BASES_GP69=[[528,555],[728,355],[528,155],[328,355]];
function terrainGp69E(c,{lueur=0,traits=0,carres=0,eq=-1,ueq=0}={}){
  c.fillStyle='#2f9e44'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#37b24d'; for(let i=-2;i<12;i+=2) c.fillRect(i*96,-200,96,1120);
  c.fillStyle='#d9a066'; c.beginPath(); BASES_GP69.forEach((p,i)=>{ const q=[528+(p[0]-528)*1.16,355+(p[1]-355)*1.16]; i?c.lineTo(...q):c.moveTo(...q); }); c.closePath(); c.fill();
  c.fillStyle='#37b24d'; c.beginPath(); BASES_GP69.forEach((p,i)=>{ const q=[528+(p[0]-528)*.78,355+(p[1]-355)*.78]; i?c.lineTo(...q):c.moveTo(...q); }); c.closePath(); c.fill();
  c.fillStyle='#d9a066'; c.beginPath(); c.arc(528,355,40,0,7); c.fill();
  if(lueur>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.lineWidth=36; c.lineJoin='round'; c.beginPath(); BASES_GP69.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke(); c.restore(); }
  c.strokeStyle='#fff'; c.lineWidth=10; c.lineJoin='round'; c.beginPath(); BASES_GP69.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke();
  for(let i=0;i<4;i++) traitsGp69(c,BASES_GP69[i],BASES_GP69[(i+1)%4],1,{u:traits,t:30});
  for(let i=0;i<4;i++) if(carres>0) codeFA(c,BASES_GP69[i],BASES_GP69[(i+3)%4],BASES_GP69[(i+1)%4],{t:40,u:carres,lw:6});
  BASES_GP69.forEach(([x,y],i)=>{ c.save(); c.translate(x,y); c.rotate(Math.PI/4); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4;
    if(i===0){ c.rotate(-Math.PI/4); c.beginPath(); c.moveTo(-26,-20); c.lineTo(26,-20); c.lineTo(26,6); c.lineTo(0,26); c.lineTo(-26,6); c.closePath(); } else { c.beginPath(); c.rect(-22,-22,44,44); }
    c.fill(); c.stroke(); c.restore(); });
  /* l'équerre posée dans un coin (eq = n° du coin), coin éclairé */
  if(eq>=0&&ueq>0){ const S=BASES_GP69[eq], P=BASES_GP69[(eq+1)%4], a=Math.atan2(-(P[1]-S[1]),P[0]-S[0])*180/Math.PI;
    equerreFA(c,S[0],S[1],{a,sens:1,L1:190,L2:140,z:ueq,lueurCoin:1}); } }

FILMS['losange']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.275,'01-question':15.85,'01b-reponse':12.46,'02-commentaire':9.66,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBaseball0=m0('baseball'), tCours0=m0('cours'), tBases0=m0('bases'), tQuatre0=m0('quatre',2), tLongueur0=m0('longueur');
  const mq=(w,k=1)=>mot('01-question',w,k), tTraitsQ=mq('traits'), tCoupQ=mq('coup');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tLongueurR=mr('longueur'), tLosangeR=mr('losange'), tEquerreR=mr("l'équerre"), tCoinsR=mr('coins'), tCarreR=mr('carré'), tPointeR=mr('pointe');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tSixC=mc('six'), tTroisC=mc('trois'), tReponds=mc('Réponds');
  const finTitre=tBaseball0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un losange, un côté de 6 cm, les 3 autres ? */
      c.fillStyle='#fff9db'; c.fillRect(-200,-200,1456,1120);
      const L=[[528,620],[808,360],[528,100],[248,360]];
      figureFA(c,L,{coul:'#ffd8a8',trait:'#e67700',lw:12,z:zoom(T,tToiC,.45)});
      for(let i=0;i<4;i++) traitsGp69(c,L[i],L[(i+1)%4],1,{t:30});
      if(T>=tSixC) coteFA(c,L[0][0],L[0][1],L[1][0],L[1][1],`6${NBSP}cm`,{dec:-115,taille:58,vis:zoom(T,tSixC,.45),coul:BLEU});
      if(T>=tTroisC){ [[1,2,-70],[2,3,-70],[3,0,-70]].forEach(([i,j,d])=>coteFA(c,L[i][0],L[i][1],L[j][0],L[j][1],'?',{dec:d,taille:64,vis:zoom(T,tTroisC+.15*i,.45),coul:ROSE})); }
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,140,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r;
      let eq=-1, ueq=0; if(enR&&T>=tEquerreR){ const k=Math.min(3,Math.floor((T-tEquerreR)/.55)); eq=k; ueq=1; }
      terrainGp69E(c,{lueur:!enR&&T>=tTraitsQ?.5+.5*Math.sin(T*5):(enR&&T>=tLongueurR&&T<tEquerreR?1:0),traits:T>=tTraitsQ?1:0,
        carres:enR&&T>=tEquerreR?Math.min(1,(T-tEquerreR)/2.2):0,eq,ueq});
      if(!enR&&T>=tTraitsQ) etiquetteME(c,'que les petits traits',528,655,48,{z:zoom(T,tTraitsQ,.45),coul:ROSE});
      if(!enR&&T>=tCoupQ) etiquetteME(c,`à coup sûr${NBSP}?`,860,70,52,{z:zoom(T,tCoupQ,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tLongueurR&&T<tEquerreR) etiquetteME(c,T>=tLosangeR?'4 côtés égaux : un losange'.replace(' :',NBSP+':'):'4 côtés égaux',528,655,48,{z:zoom(T,tLongueurR,.45),coul:BLEU,lueur:T>=tLosangeR?1:0});
      if(enR&&T>=tCoinsR) etiquetteME(c,"l'équerre colle aux 4 coins",528,655,48,{z:zoom(T,tCoinsR,.45),coul:VERT});
      if(enR&&T>=tCarreR) etiquetteME(c,T>=tPointeR?'un carré, posé sur la pointe':'un carré',528,50,50,{z:zoom(T,tCarreR,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : le terrain vu d'en haut, une balle qui court d'une base à l'autre ; les 4 côtés s'éclairent */
    terrainGp69E(c,{lueur:T>=tQuatre0?Math.min(1,entreE(T,tQuatre0,tQuatre0+.3)):0,traits:T>=tLongueur0?entreE(T,tLongueur0,tLongueur0+.5):0});
    if(T>=tCours0&&T<tBases0+.5){ const u=((T-tCours0)*.6)%1, k=Math.floor(u*4), v=u*4-k, P=BASES_GP69[k], Q=BASES_GP69[(k+1)%4];
      c.fillStyle='#fff'; c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.arc(P[0]+(Q[0]-P[0])*v,P[1]+(Q[1]-P[1])*v,16,0,7); c.fill(); c.stroke(); }
    if(T>=tBaseball0&&T<tBases0) etiquetteME(c,'le baseball',528,655,52,{z:zoom(T,tBaseball0,.45),coul:BLEU});
    if(T>=tBases0) etiquetteME(c,'4 bases, 4 côtés',528,655,52,{z:zoom(T,tBases0,.45),coul:ORANGE});
    if(T>=tLongueur0) etiquetteME(c,'même longueur',850,70,50,{z:zoom(T,tLongueur0,.45),coul:'#c92a2a'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Je ne vois que'),qd('les petits traits.'),qd('Quelle figure je peux'),qd(`nommer à coup sûr${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE("c'est un losange",[mr("c'est"),mr('un'),tLosangeR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#2f9e44"/>`+
    `<polygon points="165,270 285,150 165,30 45,150" fill="#d9a066" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>`+
    `<text x="165" y="172" font-family="Segoe UI" font-weight="800" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Les 4 bases${NBSP}:<br>quelle figure${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les bases du baseball',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un triangle',tq('A'),tq('triangle')],['un losange',tq('B'),tq('losange')],['un cercle',tq('C'),tq('cercle')]],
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
      else if(T<com){ T>=tLosangeR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
