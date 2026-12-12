/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 31 : « Les couloirs de la piste » (micro ce2_fraction_lire), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-lire-fraction-short.json.
   Une piste de 8 couloirs ; 5 coureurs (des margouillats, comme moi) prennent chacun un couloir. Quelle fraction des couloirs est occupée ?
   A 3/8, B 5/8, C 3/5 → B. Réponse : 8 en bas, 5 en haut : 5/8 ; 3/8 = les couloirs vides. Commentaire : 6 couloirs, 1 occupé, « ? ».
   Fractions toujours EMPILÉES (fractionE, et sur la carte en HTML empilé). Dessins propres à l'épisode (suffixe Fc31). Ceinture blanche.
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracFc31(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>`; }
/* Un panneau sombre OPAQUE */
function panneauFc31E(c,x,y,w,h,r=30){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r); c.fill(); }
/* La piste vue d'en haut : n couloirs de y0 à y1, de x0 à x1, lignes blanches, numéros des couloirs à gauche */
function pisteFc31E(c,n,x0,x1,y0,y1,{lueur=()=>0}={}){ const h=(y1-y0)/n;
  c.fillStyle='#2f9e44'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#d9480f'; c.fillRect(x0,y0,x1-x0,y1-y0);
  for(let i=0;i<n;i++){ const l=lueur(i); if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*l})`; c.fillRect(x0,y0+i*h,x1-x0,h); } }
  c.strokeStyle='#ffffff'; c.lineWidth=5; for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0,y0+i*h); c.lineTo(x1,y0+i*h); c.stroke(); }
  c.lineWidth=7; c.beginPath(); c.moveTo(x0+110,y0); c.lineTo(x0+110,y1); c.stroke();
  for(let i=0;i<n;i++) ecrire(c,String(i+1),x0+52,y0+(i+.5)*h+2,Math.min(44,h*.7),'#ffffff'); }
/* Un coureur margouillat vu d'en haut, la tête vers la droite : (x, y), s = la taille, coul = le dossard, p = la foulée */
function coureurFc31E(c,x,y,s,coul,p=0){ c.save(); c.translate(x,y); c.scale(s,s); const a=Math.sin(p)*.5;
  c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineCap='round';
  c.beginPath(); c.moveTo(-30,0); c.quadraticCurveTo(-60,14*Math.sin(p+1),-80,4); c.stroke();
  for(const [lx,sg] of [[12,1],[-14,-1]]) for(const sd of [-1,1]){ const b=a*sg*sd; c.beginPath(); c.moveTo(lx,sd*8); c.lineTo(lx+14*Math.sin(b)+6,sd*24); c.stroke(); }
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(0,0,34,15,0,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-14,-11,22,22,4); c.fill();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(36,0,14,11,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(42,-6,3,0,7); c.arc(42,6,3,0,7); c.fill(); c.restore(); }

FILMS['lire-fraction']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.375,'01-question':17.335,'01b-reponse':9.185,'02-commentaire':9.55,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tPiste0=m0('piste'), tHuit0=m0('huit'), tCouloirs0=m0('couloirs');
  const mq=(w,k=1)=>mot('01-question',w,k), tCinqQ=mq('Cinq'), tCoureursQ=mq('coureurs'), tQuelleQ=mq('Quelle');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tHuitR=mr('Huit'), tCinqR=mr('cinq'), tOccupesR=mr('occupés'), tCinq2R=mr('cinq',2), tHuitiemesR=mr('huitièmes'),
    tTroisR=mr('Trois'), tHuitiemes2R=mr('huitièmes',2), tVidesR=mr('vides');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tPisteC=mc('piste'), tSixC=mc('six'), tUnC=mc('un'), tSeulC=mc('seul'), tQuelleC=mc('Quelle'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';
  const DOS=['#1c7ed6','#fab005','#e03131','#ae3ec9','#f8f9fa'];
  const X0=8, X1=740, Y0=150, Y1=650;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 6 couloirs, 1 seul occupé */
      pisteFc31E(c,6,X0,X1,Y0,Y1,{lueur:(i)=>i===0&&T>=tSeulC?1:0});
      if(T>=tUnC) coureurFc31E(c,200+entreE(T,tUnC,tUnC+3)*400,Y0+(Y1-Y0)/12,1.6,DOS[0],T*9);
      panneauFc31E(c,528,72,520,104,52); ecrire(c,T>=tSixC?`6${NBSP}couloirs`:`À toi${NBSP}!`,528,74,62,T>=tSixC?BL:'#ffa94d');
      if(T>=tQuelleC) panneauFc31E(c,900,400,250,330);
      if(T>=tQuelleC) ecrire(c,'?',900,404,200*Math.min(1.06,zoom(T,tQuelleC,.4)),'#ffa94d');
      tab.maj(); return; }

    const enR=T>=r;
    const lu=(i)=>!enR?0:(T>=tTroisR?(i>=5?1:0):(T>=tOccupesR&&i<5?1:0));
    pisteFc31E(c,8,X0,X1,Y0,Y1,{lueur:lu});
    const h=(Y1-Y0)/8;
    /* les 5 coureurs, dans les couloirs 1 à 5, s'élancent au mot « Cinq » */
    if(T>=q&&T>=tCinqQ){ for(let i=0;i<5;i++){ const u=douxE(entreE(T,tCinqQ+i*.18,tCoureursQ+1.6+i*.18)); coureurFc31E(c,190+u*(340+(i%2)*60),Y0+(i+.5)*h,1.35,DOS[i],T*9+i); } }
    /* le haut : « 8 couloirs » */
    if(T>=tPiste0){ panneauFc31E(c,528,72,520,104,52);
      if(T>=tHuit0) ecrire(c,`8${NBSP}couloirs`,528,74,66*(T>=q?1:Math.min(1.06,zoom(T,tHuit0,.4))),T>=r&&T>=tHuitR&&T<tCinqR?JA:BL);
      else ecrire(c,'la piste',528,74,62,BL); }
    /* le panneau de droite : la fraction */
    if(T>=q&&!enR&&T>=tQuelleQ){ panneauFc31E(c,900,400,250,330); ecrire(c,'?',900,404,190*Math.min(1.06,zoom(T,tQuelleQ,.4)),JA); }
    if(enR){ panneauFc31E(c,900,400,250,380);
      if(T<tTroisR){
        if(T>=tCinqR) fractionE(c,T>=tCinqR?5:null,8,900,370,110,{coulNum:OK,coulDen:JA,z:zoom(T,tHuitR,.4)});
        else if(T>=tHuitR) fractionE(c,null,8,900,370,110,{coulDen:JA,z:zoom(T,tHuitR,.4)});
        if(T>=tOccupesR) ecrire(c,'occupés',900,545,50,OK);
      } else {
        fractionE(c,3,8,900,370,110,{coulNum:RG,coulDen:JA,z:zoom(T,tTroisR,.4)});
        if(T>=tVidesR) ecrire(c,'vides',900,545,54,RG);
      } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Cinq coureurs prennent'),qd('chacun un couloir.'),qd('Quelle fraction'),qd('des couloirs'),qd(`est occupée${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('cinq huitièmes',[tCinq2R,tHuitiemesR])];

  poserMiniature(outils,tQuelleQ+.6,'Quelle<br>fraction&nbsp;?',ardoiseMini([['8 couloirs','#ffd43b'],['5 coureurs'],['= ?']]));
  return { clips,FIN,titre:'Les couloirs de la piste',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracFc31(3,8),tq('A'),tq('trois')],[fracFc31(5,8),tq('B'),tq('cinq',2)],[fracFc31(3,5),tq('C'),tq('trois',2)]],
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
      else if(T<com){ T>=tCinq2R&&T<tTroisR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
