/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 04 : « Les quarts de tour de piste » (micro fraction_additionner), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-ajouter-fractions-short.json.
   La piste d'athlétisme vue d'en haut, partagée en 4 parts égales : un tour = 4 quarts de tour.
   Q : je cours 2/4 de tour, puis 1/4 de tour ; A 3/4, B 3/8, C 1/4 → A. Réponse : « 2/4 + 1/4 = 3/4 », trois quarts de la piste s'allument ;
   B barré « toujours des quarts » ; C barré « une soustraction ». À toi : « 3/4 + … = 1 tour ».
   Fractions toujours EMPILÉES. Tableau OPAQUE. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd04).
   ============================================================ */

/* Une fraction empilée pour la carte (HTML) */
function fracNd04(n,d){ return `<span class="frNd04"><span>${n}</span><span>${d}</span></span>`; }
/* La PISTE vue d'en haut (anneau ovale), centre (cx, cy), demi-axes rx, ry, épaisseur e, partagée en 4 quarts depuis la ligne de départ (en bas) ;
   coul(i) → couleur du quart i (ou null) ; lueur(i) → 0..1. Les quarts tournent : bas → gauche → haut → droite. */
function pisteNd04(c,cx,cy,rx,ry,e,coul,{lueur=()=>0}={}){
  c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(cx,cy,rx+e+40,ry+e+40,0,0,7); c.fill();
  const seg=(a0,a1,fill)=>{ c.beginPath(); c.ellipse(cx,cy,rx+e/2,ry+e/2,0,a0,a1); c.ellipse(cx,cy,rx-e/2,ry-e/2,0,a1,a0,true); c.closePath(); c.fillStyle=fill; c.fill(); };
  for(let i=0;i<4;i++){ const a0=Math.PI/2+i*Math.PI/2, a1=a0+Math.PI/2, l=lueur(i);
    if(l>0){ c.save(); c.globalAlpha=.6*l; c.beginPath(); c.ellipse(cx,cy,rx+e/2+16,ry+e/2+16,0,a0,a1); c.ellipse(cx,cy,rx-e/2-16,ry-e/2-16,0,a1,a0,true); c.closePath(); c.fillStyle='#ffd43b'; c.fill(); c.restore(); }
    seg(a0,a1,coul(i)||'#c9604a'); }
  /* couloirs */
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2.5; for(const d of [-e/4,0,e/4]){ c.beginPath(); c.ellipse(cx,cy,rx+d,ry+d,0,0,7); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.ellipse(cx,cy,rx+e/2,ry+e/2,0,0,7); c.stroke(); c.beginPath(); c.ellipse(cx,cy,rx-e/2,ry-e/2,0,0,7); c.stroke();
  /* les 4 traits de partage (le départ en bas, épais) */
  for(let i=0;i<4;i++){ const a=Math.PI/2+i*Math.PI/2, ca=Math.cos(a), sa=Math.sin(a);
    c.strokeStyle=i===0?'#f8f9fa':'#212529'; c.lineWidth=i===0?12:7; c.beginPath();
    c.moveTo(cx+ca*(rx-e/2-6),cy+sa*(ry-e/2-6)); c.lineTo(cx+ca*(rx+e/2+6),cy+sa*(ry+e/2+6)); c.stroke(); } }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd04(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd04(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd04(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Une ligne « a/b ⊕ c/d = e/f » centrée en cx : morceaux = [[haut, bas, instant, couleur] ou [signe, instant]] */
function ligneNd04(c,T,cx,y,morceaux,t,pas){ const x0=cx-pas*(morceaux.length-1)/2;
  morceaux.forEach((m,k)=>{ const x=x0+k*pas; if(m.length===2){ if(T>=m[1]) ecrire(c,m[0],x,y+4,t*1.3,CRAIE.blanc); }
    else if(T>=m[2]) fractionE(c,m[0],m[1],x,y,t,{coulNum:m[3],coulDen:CRAIE.jaune,z:zoom(T,m[2],.4)}); }); }

FILMS['ajouter-fractions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.05,'01-question':19.36,'01b-reponse':12.73,'02-commentaire':7.33,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frNd04{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1em;}
    .frNd04 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd04 span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tEntraine0=m0("m'entraîne"), tPiste0=m0('piste'), tUn0=m0('Un'), tQuatre0=m0('quatre'), tQuarts0=m0('quarts');
  const mq=(w,k=1)=>mot('01-question',w,k), tDeuxQ=mq('deux'), tQuartsQ=mq('quarts'), tSouffleQ=mq('souffle'), tUnQ=mq('un'), tQuartQ=mq('quart'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tDeuxR=mr('Deux'), tPlusR=mr('plus'), tUnR=mr('un'), tTroisR=mr('trois'), tQuartsR=mr('quarts',2),
    tBR=mr('B'), tToujoursR=mr('toujours'), tQuarts3R=mr('quarts',3), tCR=mr('C'), tEnleveR=mr('enlevé'), tAjouterR=mr("d'ajouter");
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tCombienC=mc('combien'), tManqueC=mc('manque-t-il'), tFinirC=mc('finir'), tTourC=mc('tour',2), tReponds=mc('Réponds');
  const finTitre=tEntraine0-.08;
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', ORf='#f59f00', BLf='#4dabf7';
  const CX=528, CY=225, RX=400, RY=150, E=64;
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer(); c.fillStyle='#8ce99a'; c.fillRect(-200,-200,1456,1100);
    const aToi=T>=com, enR=T>=r&&!aToi;
    /* les quarts courus : 2 orange (deux quarts), 1 bleu (un quart) */
    const coul=i=>(i<2&&T>=tDeuxQ)?ORf:((i===2&&T>=tUnQ)?BLf:null);
    const lueur=i=>{ if(T<q) return T>=tQuatre0&&T<tQuarts0+1.2?.7:0;
      if(enR) return T>=tTroisR&&i<3?.9:0;
      if(aToi) return i===3?.6+.4*Math.sin(T*6):0; return 0; };
    pisteNd04(c,CX,CY,RX,RY,E,coul,{lueur});
    if(T<q){ /* l'accroche : un tour = 4 quarts de tour */
      if(T>=tPiste0) etiquetteME(c,'la piste',CX,CY,54,{z:zoom(T,tPiste0,.45),coul:'#2b8a3e'});
      panneau(450,250);
      if(T>=tUn0) ecrire(c,'1 tour =',380,575,76*Math.min(1.05,zoom(T,tUn0,.4)),B);
      if(T>=tQuatre0) fractionE(c,4,T>=tQuarts0?4:null,640,575,62,{coulNum:OR,coulDen:J,z:zoom(T,tQuatre0,.4)});
      if(T>=tQuarts0) ecrire(c,'de tour',800,580,60*Math.min(1.05,zoom(T,tQuarts0,.4)),B);
      tab.maj(); return; }

    if(aToi){ /* à toi : 3/4 + … = 1 tour */
      etiquetteME(c,`À toi${NBSP}!`,CX,CY,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      panneau(450,250);
      ligneNd04(c,T,440,575,[[3,4,tCombienC,OR],['+',tManqueC],['…',tManqueC],['=',tFinirC]],62,150);
      if(T>=tTourC) ecrire(c,'1 tour',845,580,72*Math.min(1.05,zoom(T,tTourC,.4)),OK);
      tab.maj(); return; }

    if(!enR){ /* la question : 2/4 de tour, puis 1/4 de tour */
      panneau(450,250);
      if(T>=tDeuxQ){ fractionE(c,2,T>=tQuartsQ?4:null,200,560,56,{coulNum:OR,coulDen:J,z:zoom(T,tDeuxQ,.4)}); if(T>=tQuartsQ) ecrire(c,'de tour',350,566,50,B); }
      if(T>=tSouffleQ) ecrire(c,'puis',528,566,46*Math.min(1.05,zoom(T,tSouffleQ,.4)),'#adb5bd');
      if(T>=tUnQ){ fractionE(c,1,T>=tQuartQ?4:null,700,560,56,{coulNum:BL,coulDen:J,z:zoom(T,tUnQ,.4)}); if(T>=tQuartQ) ecrire(c,'de tour',850,566,50,B); }
      if(T>=tCombienQ) ecrire(c,`combien en tout${NBSP}?`,528,668,50*Math.min(1.05,zoom(T,tCombienQ,.4)),RG);
      tab.maj(); return; }

    /* la réponse : 2/4 + 1/4 = 3/4 ; B et C barrés */
    panneau(420,292);
    ligneNd04(c,T,528,505,[[2,4,tDeuxR,OR],['+',tPlusR],[1,4,tUnR,BL],['=',tTroisR],[3,4,tQuartsR,OK]],58,160);
    const piege=(L,txt,y,t,tTxt,tBar,barrer=true)=>{ if(T<t) return; lettreNd04(c,L,150,y,{barre:(T-tBar)/.4,z:zoom(T,t,.4)});
      if(T>=tTxt){ ecrire(c,txt,200,y+2,48*Math.min(1.04,zoom(T,tTxt,.4)),RG,'left');
        c.save(); c.font='800 48px "Segoe UI"'; const w=c.measureText(txt).width; c.restore(); if(barrer) barreNd04(c,196,y+4,200+w+6,y+4,(T-tBar)/.5); } };
    piege('B','toujours des quarts',612,tBR,tToujoursR,tQuarts3R+.4,false);
    piege('C','une soustraction',678,tCR,tEnleveR,tAjouterR+.4);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Combien'); const phraseQ=[qd(`Combien en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('trois quarts de tour',[tTroisR,tQuartsR,mr('de'),mr('tour')])];

  poserMiniature(outils,tCombienQ+1,`Combien<br>en tout${NBSP}?`,ardoiseMini([['2 quarts','#ffa94d'],['+ 1 quart','#74c0fc'],[`=${NBSP}?`,'#ff8787']]));
  return { clips,FIN,titre:'Les quarts de tour de piste',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracNd04(3,4)+`${NBSP}de tour`,tq('A'),tq('tour',3)],[fracNd04(3,8)+`${NBSP}de tour`,tq('B'),tq('tour',4)],[fracNd04(1,4)+`${NBSP}de tour`,tq('C'),tq('tour',5)]],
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
      else if(T<com){ T>=tTroisR&&T<tBR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
