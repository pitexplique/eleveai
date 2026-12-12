/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 33 : « Les deux gourdes » (micro ce2_fraction_egalite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fractions-egales-short.json.
   Après le match, deux gourdes transparentes identiques : la mienne graduée en 4, celle de Zoé graduée en 2.
   Question : ma gourde aux deux quarts, celle de Zoé à un demi ; qui a le plus d'eau ? A moi, B pareil, C Zoé → B.
   Réponse : l'eau monte à la même hauteur ; « 2/4 = 1/2 ». Commentaire : « 1/2 = ?/8 ».
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe Fc33). Ceinture blanche.
   ============================================================ */

/* Un panneau sombre OPAQUE */
function panneauFc33E(c,x,y,w,h,r=30){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r); c.fill(); }
/* Le terrain de basket : mur, parquet, lignes blanches */
function basketFc33E(c){ c.fillStyle='#dbe4ff'; c.fillRect(-200,-200,1456,700);
  c.fillStyle='#bac8ff'; for(let x=-160;x<1300;x+=160) c.fillRect(x,-200,70,700);
  c.fillStyle='#d9904a'; c.fillRect(-200,500,1456,700);
  c.strokeStyle='rgba(122,74,29,.35)'; c.lineWidth=3; for(let y=500;y<900;y+=36){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(-200,590); c.lineTo(1256,590); c.stroke();
  c.beginPath(); c.ellipse(528,700,300,70,0,Math.PI,2*Math.PI); c.stroke(); }
/* Une GOURDE transparente : (x, yBas) le bas du corps, w × h le corps ; n graduations égales ; eau de 0 à 1 ; bouchon coloré */
function gourdeFc33E(c,x,yBas,w,h,n,eau,{bouchon='#f76707',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=w*k, H=h*k, x0=x-W/2, y0=yBas-H;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x0-18,y0-90,W+36,H+108,40); c.fill(); }
  /* bouchon de sport et goulot */
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(x-W*.22,y0-34,W*.44,40,8); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
  c.fillStyle=bouchon; c.beginPath(); c.roundRect(x-W*.3,y0-74,W*.6,44,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-W*.07,y0-92,W*.14,22,6); c.fill();
  /* le corps transparent */
  c.fillStyle='rgba(248,249,250,.88)'; c.beginPath(); c.roundRect(x0,y0,W,H,30); c.fill();
  if(eau>0){ c.save(); c.beginPath(); c.roundRect(x0,y0,W,H,30); c.clip(); c.fillStyle='#339af0'; c.fillRect(x0,yBas-H*Math.min(1,eau),W,H*Math.min(1,eau));
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x0,yBas-H*Math.min(1,eau),W,8); c.restore(); }
  /* les graduations égales : un trait sur toute la largeur, et un trait épais au bord */
  c.strokeStyle='#343a40'; c.lineWidth=4; c.setLineDash([14,10]);
  for(let i=1;i<n;i++){ const y=yBas-i*H/n; c.beginPath(); c.moveTo(x0+6,y); c.lineTo(x0+W-6,y); c.stroke(); } c.setLineDash([]);
  c.lineWidth=8; for(let i=1;i<n;i++){ const y=yBas-i*H/n; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+W*.22,y); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.roundRect(x0,y0,W,H,30); c.stroke(); }

FILMS['fractions-egales']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.88,'01-question':15.4,'01b-reponse':7.59,'02-commentaire':5.85,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMatch0=m0('match'), tGourde0=m0('gourde'), tZoe0=m0('Zoé'), tMemes0=m0('mêmes');
  const mq=(w,k=1)=>mot('01-question',w,k), tDeuxQ=mq('deux'), tQuartsQ=mq('quarts'), tUnQ=mq('un'), tDemiQ=mq('demi'), tQuiQ=mq('Qui');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tDeuxR=mr('Deux'), tQuartsR=mr('quarts'), tEgaleR=mr('égale'), tDemiR=mr('demi'), tHauteurR=mr('hauteur'), tAutantR=mr('autant');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDemiC=mc('demi'), tEgaleC=mc('égale'), tCombienC=mc('combien'), tHuitiemesC=mc('huitièmes'), tReponds=mc('Réponds');
  const finTitre=tMatch0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, BLc='#74c0fc';
  const XM=330, XZ=726, YB=540, GW=200, GH=330;
  const monte=(T,t0,niv)=>T<t0?0:niv*Math.min(1,(T-t0)/.7);

  /* une étiquette « moi » / « Zoé » au-dessus d'une gourde */
  function nom(c,s,x,t0,T){ if(T<t0) return; const k=Math.min(1.05,zoom(T,t0,.4)); panneauFc33E(c,x,72,230*k,92,30); ecrire(c,s,x,74,58*k,s==='moi'?'#ffa94d':'#d0bfff'); }

  function dessiner(T){ const c=tab.c; tab.effacer(); basketFc33E(c);
    if(T>=com){ /* à toi : 1/2 = ?/8 */
      gourdeFc33E(c,528,YB,GW,GH,8,0,{bouchon:'#2b8a3e',z:zoom(T,com,.4)});
      panneauFc33E(c,528,72,330,92,30); ecrire(c,`À toi${NBSP}!`,528,74,58,'#ffa94d');
      if(T>=tDemiC){ panneauFc33E(c,528,650,420,130,36);
        fractionE(c,1,2,410,650,44,{coulNum:BLc,coulDen:JA,z:zoom(T,tDemiC,.4)});
        if(T>=tEgaleC) ecrire(c,'=',528,652,62,BL);
        if(T>=tCombienC) fractionE(c,'?',T>=tHuitiemesC?8:null,646,650,44,{coulNum:'#ffa94d',coulDen:JA,z:zoom(T,tCombienC,.4)}); }
      tab.maj(); return; }

    const enR=T>=r;
    const eauM=enR?monte(T,tDeuxR,.5):0, eauZ=enR?monte(T,tDemiR,.5):0;
    const luM=!enR&&T>=tGourde0&&T<tZoe0?1:(T>=tMemes0&&T<q?.8:0), luZ=!enR&&T>=tZoe0&&T<tMemes0?1:(T>=tMemes0&&T<q?.8:0);
    gourdeFc33E(c,XM,YB,GW,GH,4,eauM,{bouchon:'#f76707',z:T>=tGourde0?zoom(T,tGourde0,.4):0,lueur:luM});
    gourdeFc33E(c,XZ,YB,GW,GH,2,eauZ,{bouchon:'#7048e8',z:T>=tZoe0?zoom(T,tZoe0,.4):0,lueur:luZ});
    nom(c,'moi',XM,tGourde0,T); nom(c,'Zoé',XZ,tZoe0,T);
    /* les fractions dites à la question, à côté de chaque gourde */
    if(T>=tDeuxQ){ panneauFc33E(c,118,380,150,200,28); fractionE(c,2,T>=tQuartsQ?4:null,118,380,66,{coulNum:BLc,coulDen:JA,z:zoom(T,tDeuxQ,.4)}); }
    if(T>=tUnQ){ panneauFc33E(c,938,380,150,200,28); fractionE(c,1,T>=tDemiQ?2:null,938,380,66,{coulNum:BLc,coulDen:JA,z:zoom(T,tUnQ,.4)}); }
    if(enR){
      if(T>=tHauteurR){ const y=YB-GH*.5, u=Math.min(1,(T-tHauteurR)/.5); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.setLineDash([22,14]);
        c.beginPath(); c.moveTo(XM-GW/2-20,y); c.lineTo(XM-GW/2-20+(XZ-XM+GW+40)*u,y); c.stroke(); c.setLineDash([]); }
      if(T>=tDeuxR){ panneauFc33E(c,528,650,440,130,36);
        fractionE(c,2,4,410,650,44,{coulNum:BLc,coulDen:JA,z:zoom(T,tDeuxR,.4)});
        if(T>=tEgaleR) ecrire(c,'=',528,652,62,BL);
        if(T>=tDemiR) fractionE(c,1,2,646,650,44,{coulNum:BLc,coulDen:JA,z:zoom(T,tDemiR,.4)}); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Ma gourde est remplie'),qd('aux deux quarts,'),qd('celle de Zoé à un demi.'),qd(`Qui a le plus d'eau${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`autant d'eau${NBSP}!`,[tAutantR,tAutantR+.15])];

  poserMiniature(outils,tQuiQ+1.2,'Deux quarts<br>ou un demi&nbsp;?',ardoiseMini([['2/4 = 1/2','#74c0fc'],['même hauteur']]));
  return { clips,FIN,titre:'Les deux gourdes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['moi',tq('A'),tq('moi')],['pareil',tq('B'),tq('pareil')],['Zoé',tq('C'),tq('Zoé',2)]],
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
      else if(T<com){ T>=tDeuxR&&T<tAutantR?g.montre():g.fier(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
