/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 07 : « Le robot de la classe » (micro ce1_reperage_deplacement), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-deplacement-short.json.
   On programme un petit robot avec des cartes flèches : → → ↑. Il part de la case en bas à gauche.
   A (2 à droite, 1 en haut) = bonne réponse ; B (2 à droite, sans monter) ; C (1 à droite, 2 en haut). Commentaire : → → → puis ←. Ceinture blanche.
   ============================================================ */

/* Le petit robot de la classe, centré en (x, y), taille s */
function robotRd7E(c,x,y,s,{lueur=0,bip=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,s*.72,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x,y+s*.42,s*.4,s*.08,0,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x-s*.24,y+s*.34,s*.1,0,7); c.arc(x+s*.24,y+s*.34,s*.1,0,7); c.fill();
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(x-s*.38,y-s*.3,s*.76,s*.62,s*.14); c.fill(); c.stroke();
  c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-s*.3); c.lineTo(x,y-s*.46); c.stroke();
  c.fillStyle=bip>0?'#fa5252':'#ffd43b'; c.beginPath(); c.arc(x,y-s*.48,s*.07*(1+.4*bip),0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-s*.28,y-s*.2,s*.56,s*.26,s*.08); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-s*.12,y-s*.07,s*.055,0,7); c.arc(x+s*.12,y-s*.07,s*.055,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y+s*.1,s*.09,.15*Math.PI,.85*Math.PI); c.stroke(); }
function pasRd7E(T,i0,j0,pas){ let i=i0, j=j0; for(const [t,di,dj] of pas){ const u=douxE(entreE(T,t,t+.3)); i+=di*u; j+=dj*u; } return [i,j]; }

FILMS['deplacement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.97,'01-question':12.92,'01b-reponse':7.04,'02-commentaire':12.48,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tClasse0=m0('classe'), tRobot0=m0('robot'), tCartes0=m0('cartes');
  const mq=(w,n=1)=>mot('01-question',w,n), tDeuxQ=mq('deux'), tDroiteQ=mq('droite'), tHautQ=mq('haut'), tOuQ=mq('Où'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tUnR=mr('Un'), tDeuxR=mr('deux'), tUn2R=mr('Un',2), tBipR=mr('Bip');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('trois'), tReculeC=mc('recule'), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tClasse0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const G={x:70,y:150,s:125,cols:5,rows:4};
  const PL={A:[2,2],B:[2,1],C:[1,3]};

  function grille(c){ c.fillStyle='#f1f3f5'; c.fillRect(0,0,1056,720);
    return quadrillageRD(c,G,{fond:'#fff9db',trait:'#868e96',lettres:false,nombres:false}); }
  function depart(c,R){ const [x,y]=R.caseXY(0,1); c.strokeStyle=VERT; c.lineWidth=6; c.setLineDash([12,8]); c.strokeRect(x-G.s*.42,y-G.s*.42,G.s*.84,G.s*.84); c.setLineDash([]);
    ecrire(c,'départ',x+2,G.y+G.rows*G.s+44,48,VERT); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : → → → puis ← */
      const R=grille(c); depart(c,R);
      /* 04/12 relecture HD : le robot NE bouge PAS (sinon il donne la réponse) ; seulement les cartes et « ? » */
      const [x,y]=R.caseXY(0,1); robotRd7E(c,x,y,G.s*1.12);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,80,64*zoom(T,tToiC,.4),ROSE);
      [[tTroisC,'d',3],[tReculeC,'g',1]].forEach(([t,d,nb],k)=>{ if(T>=t) carteFlecheRD(c,830,250+k*170,120,d,{z:zoom(T,t,.4),nb}); });
      if(T>=tCombienC) rondNombreE(c,'?',880,600,58,{z:zoom(T,tCombienC,.5),coul:ORANGE});
      tab.maj(); return; }

    const R=grille(c);
    if(T<q){ /* l'accroche : le robot sur son quadrillage, les cartes flèches */
      if(T>=tRobot0-.2){ const [x,y]=R.caseXY(0,1); robotRd7E(c,x,y,G.s*1.12*Math.min(1.1,zoom(T,tRobot0-.2,.4))); }
      if(T>=tCartes0) ['d','g','h','b'].forEach((d,k)=>carteFlecheRD(c,830,140+k*145,115,d,{z:zoom(T,tCartes0+k*.15,.4)}));
      tab.maj(); return; }

    const enR=T>=r; depart(c,R);
    const pas=enR?[[tUnR,1,0],[tDeuxR,1,0],[tUn2R,0,1]]:[];
    const [i,j]=pasRd7E(T,0,1,pas), [x,y]=R.caseXY(i,j);
    /* 05/12 (HD 4e passe) : le halo jaune du « Bip bip » est peint SOUS les ronds A, B, C (le « A » vert reste net) */
    const lueurBip=enR&&T>=tBipR;
    if(lueurBip){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(x,y,G.s*1.12*.72,0,7); c.fill(); }
    /* les places A, B, C */
    Object.entries(PL).forEach(([l,[i,j]])=>{ const [x,y]=R.caseXY(i,j), t={A:tAQ,B:tBQ,C:tCQ}[l];
      /* 05/12 (HD 2e passe) : B un peu plus bas (les roues du robot arrivé en A ne le touchent plus) ; A glisse dans le coin quand le robot y monte */
      /* 05/12 (HD 3e passe) : B au milieu de la hauteur de sa case (≈ 27 px sous les roues du robot arrivé en A) */
      let dx=.3, dy=l==='B'?0:-.3, r0=36;
      if(l==='A'&&enR&&T>=tUn2R){ const u=douxE(entreE(T,tUn2R,tUn2R+.4)); dx=.3+(64/G.s-.3)*u; dy=-.3+(-66/G.s+.3)*u; r0=36-8*u; }
      if(T>=t) rondNombreE(c,l,x+G.s*dx,y+G.s*dy,r0,{z:zoom(T,t,.5),coul:enR&&l==='A'&&T>=tA?VERT:'#e8590c'}); });
    /* le programme : → → ↑ */
    [[tDeuxQ,'d'],[tDroiteQ,'d'],[tHautQ,'h']].forEach(([t,d],k)=>{ if(T>=t) carteFlecheRD(c,830,170+k*165,120,d,{z:zoom(T,t,.4),
      lueur:enR&&T>=[tUnR,tDeuxR,tUn2R][k]&&T<[tUnR,tDeuxR,tUn2R][k]+.8?1:0}); });
    if(enR&&T>=tUnR){ const [x0,y0]=R.caseXY(0,1), [x2,y2]=R.caseXY(2,1);
      /* 05/12 : la montée part du BOUT de la flèche (même x, même y : les deux traits se raccordent) */
      flecheRD(c,x0-40,y0+40,x0-40+(x2-x0)*entreE(T,tUnR,tDeuxR+.3),y0+40,{coul:BLEU,lw:8});
      if(T>=tUn2R){ const [,y3]=R.caseXY(2,2); flecheRD(c,x2-40,y2+40,x2-40,y2+40+(y3-y2)*entreE(T,tUn2R,tUn2R+.4),{coul:BLEU,lw:8}); } }
    const bip=enR&&T>=tBipR?Math.abs(Math.sin((T-tBipR)*9)):0;
    robotRd7E(c,x,y,G.s*1.12,{lueur:0,bip});
    /* 05/12 : le comptage écrit sur le tapis, au mot de la voix : « un, deux » vers la droite, puis « un » vers le haut */
    if(enR){ const pn={coul:ROSE,fond:'rgba(255,255,255,.95)'};
      /* 05/12 (HD 2e passe) : « 1 », « 2 » SOUS le quadrillage (plus jamais sur le robot) ; le « 1 » de la montée à gauche de la flèche, hors du robot */
      [[tUnR,1,'1'],[tDeuxR,2,'2']].forEach(([t,i,s])=>{ if(T>=t){ const [xn]=R.caseXY(i,1); rondNombreE(c,s,xn,G.y+G.rows*G.s+30,22,{...pn,z:zoom(T,t,.5)}); } });
      /* 05/12 (HD 3e passe) : « 1 » de la montée plus bas et plus à gauche, hors du halo jaune du « Bip bip » */
      if(T>=tUn2R){ const [xn,yn]=R.caseXY(2,1); rondNombreE(c,'1',xn-95,yn-15,24,{...pn,z:zoom(T,tUn2R,.5)}); } }
    if(!enR&&T>=tOuQ) rondNombreE(c,'?',528,80,52,{z:zoom(T,tOuQ,.5),coul:ORANGE});
    if(enR&&T>=tBipR) ecrire(c,`Bip bip${NBSP}!`,528,85,64*zoom(T,tBipR,.4),ROSE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Le robot avance de deux cases'),qd('vers la droite,'),qd("puis d'une case"),qd('vers le haut.'),qd('Où arrive-t-il ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd('Un, deux, vers la droite.'),rd('Un vers le haut.'),rd('Bip bip !')];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="20" fill="#fff9db"/>`+
    [0,1,2,3,4].map(k=>`<line x1="${15+k*75}" y1="15" x2="${15+k*75}" y2="285" stroke="#868e96" stroke-width="4"/>`).join('')+
    [0,1,2,3].map(k=>`<line x1="15" y1="${15+k*90}" x2="315" y2="${15+k*90}" stroke="#868e96" stroke-width="4"/>`).join('')+
    `<rect x="25" y="205" width="55" height="45" rx="10" fill="#4dabf7" stroke="#1864ab" stroke-width="4"/><circle cx="43" cy="222" r="5" fill="#212529"/><circle cx="62" cy="222" r="5" fill="#212529"/>`+
    `<text x="230" y="150" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où va<br>le robot&nbsp;?',miniC);
  return { clips,FIN,titre:'Le robot de la classe',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tBipR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
