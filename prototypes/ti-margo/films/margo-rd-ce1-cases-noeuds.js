/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 05 : « Le point sur le cahier » (micro ce1_reperage_cases_noeuds), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-cases-noeuds-short.json.
   La maîtresse : « fais un point sur un nœud de ton cahier ». Le cahier à carreaux en grand ; trois points en croix (pointRD) :
   A au milieu d'un carreau, B sur un trait, C là où deux traits se croisent → C. Commentaire : trois lignes de trois cases. Ceinture blanche.
   ============================================================ */

/* La page du cahier : marge rouge (05/12 : à GAUCHE du quadrillage, elle coupait la 1re colonne), spirale, carreaux (quadrillageRD sans lettres ni nombres) */
function cahierRd5E(c,G,opt={}){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(G.x-60,G.y-50,G.cols*G.s+110,G.rows*G.s+100,18); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=5; for(let y=G.y-20;y<G.y+G.rows*G.s+40;y+=46){ c.beginPath(); c.arc(G.x-60,y,14,Math.PI*.5,Math.PI*1.5); c.stroke(); }
  quadrillageRD(c,G,{fond:'#fff',trait:'#74c0fc',lw:3,lettres:false,nombres:false,...opt});
  c.strokeStyle='#ff8787'; c.lineWidth=4; c.beginPath(); c.moveTo(G.x-28,G.y-50); c.lineTo(G.x-28,G.y+G.rows*G.s+50); c.stroke(); }
function traitsNoeudRd5E(c,G,i,j,l){ if(l<=0) return; const x=G.x+i*G.s, y=G.y+(G.rows-j)*G.s;
  c.strokeStyle=`rgba(255,212,59,${.85*Math.min(1,l)})`; c.lineWidth=14; c.lineCap='round';
  c.beginPath(); c.moveTo(G.x,y); c.lineTo(G.x+G.cols*G.s,y); c.moveTo(x,G.y); c.lineTo(x,G.y+G.rows*G.s); c.stroke(); }

FILMS['cases-noeuds']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.37,'01-question':8.215,'01b-reponse':6.2,'02-commentaire':8.85,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaitresse0=m0('maîtresse'), tFais0=m0('fais'), tSur0=m0('sur'), tCahier0=m0('cahier');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelQ=mq('Quel'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tPileR=mr('pile'), tTraitsR=mr('traits'), tCroisentR=mr('croisent'), tNoeudR=mr('nœud');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('trois'), tLignesC=mc('lignes'), tTrois2C=mc('trois',2), tCasesC=mc('cases'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tMaitresse0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const G={x:150,y:110,s:135,cols:6,rows:4};
  const P={A:[G.x+1.5*G.s,G.y+1.5*G.s],B:[G.x+3*G.s,G.y+2.5*G.s],C:[G.x+5*G.s,G.y+1*G.s]};
  /* 04/12 relecture HD : chaque lettre au MILIEU d'une case voisine, loin de tout croisement ; les points = ronds rouges */
  const L={A:[G.x+1.5*G.s,G.y+.5*G.s],B:[G.x+3.5*G.s,G.y+2.5*G.s],C:[G.x+4.5*G.s,G.y+1.5*G.s]};
  const pointRond=(c,x,y,l)=>{ if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.beginPath(); c.arc(x,y,44,0,7); c.fill(); }
    c.fillStyle='#e03131'; c.strokeStyle='#a51d1d'; c.lineWidth=4; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois lignes de trois cases */
      const H={x:330,y:150,s:155,cols:3,rows:3}; cahierRd5E(c,H,{z:zoom(T,tTroisC-.2,.4)});
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,160,70,64*zoom(T,tToiC,.4),ROSE);
      if(T>=tLignesC) etiquetteME(c,'3 lignes',128,380,48,{z:zoom(T,tLignesC,.45),coul:BLEU}); /* 05/12 (HD 2e passe) : plus à gauche, plus petite : ne couvre plus la spirale ni la marge */
      if(T>=tCasesC) etiquetteME(c,'3 cases',562,670,56,{z:zoom(T,tCasesC,.45),coul:BLEU});
      if(T>=tCombienC) rondNombreE(c,'?',930,380,62,{z:zoom(T,tCombienC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; cahierRd5E(c,G);
      if(enR) traitsNoeudRd5E(c,G,5,3,T>=tTraitsR?1:0);
      [['A',tAQ],['B',tBQ],['C',tCQ]].forEach(([l,t])=>{ const [x,y]=P[l]; pointRond(c,x,y,enR&&l==='C'&&T>=tC?1:0);
        if(T>=t) rondNombreE(c,l,L[l][0],L[l][1],38,{z:zoom(T,t,.5),coul:enR&&l==='C'?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); });
      if(!enR&&T>=tQuelQ) rondNombreE(c,'?',528,52,44,{z:zoom(T,tQuelQ,.5),coul:ORANGE});
      if(enR&&T>=tNoeudR) etiquetteME(c,'un nœud',P.C[0],G.y+G.rows*G.s-58,56,{z:zoom(T,tNoeudR,.45),coul:ROSE});
      if(enR&&T>=tCroisentR) etiquetteME(c,'deux traits se croisent',528,60,50,{z:zoom(T,tCroisentR,.45)});
      tab.maj(); return; }

    /* l'accroche : le tableau de la classe, puis mon cahier */
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
    c.fillStyle='#8a5a2b'; c.fillRect(150,40,756,250); c.fillStyle='#1f3b2c'; c.fillRect(166,56,724,218);
    if(T>=tFais0) ecrire(c,'un point',528,115,76*zoom(T,tFais0,.4),CRAIE.blanc);
    if(T>=tSur0) ecrire(c,'sur un nœud',528,215,76*zoom(T,tSur0,.4),CRAIE.jaune);
    if(T>=tCahier0-.3){ const H={x:340,y:360,s:90,cols:5,rows:3}; c.save(); const z=Math.min(1.06,zoom(T,tCahier0-.3,.4)); c.translate(528,500); c.scale(z,z); c.translate(-528,-500);
      c.fillStyle='#fff'; c.beginPath(); c.roundRect(300,330,500,330,14); c.fill(); quadrillageRD(c,H,{fond:'#fff',trait:'#74c0fc',lw:3,lettres:false,nombres:false}); c.restore(); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel point est'),qd('sur un nœud ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd('Le point C est pile'),rd('là où deux traits'),rd('se croisent :'),rd("c'est un nœud.")];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="20" fill="#fff"/>`+
    [0,1,2,3,4].map(k=>`<line x1="${25+k*70}" y1="20" x2="${25+k*70}" y2="280" stroke="#74c0fc" stroke-width="4"/>`).join('')+
    [0,1,2,3].map(k=>`<line x1="10" y1="${25+k*80}" x2="320" y2="${25+k*80}" stroke="#74c0fc" stroke-width="4"/>`).join('')+
    `<circle cx="165" cy="105" r="15" fill="#e03131" stroke="#a51d1d" stroke-width="4"/><text x="255" y="210" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Case<br>ou nœud&nbsp;?',miniC);
  return { clips,FIN,titre:'Le point sur le cahier',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tNoeudR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
