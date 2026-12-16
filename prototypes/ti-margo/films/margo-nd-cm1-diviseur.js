/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 02 : « Les équipes du tournoi » (micro entier_diviseur), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-diviseur-short.json.
   J'organise un tournoi de foot : 28 joueurs en chasubles, je veux des équipes complètes, personne sur le banc.
   Q : des équipes de combien ? A 6, B 7, C 5 → B. Réponse : les joueurs se rangent en 4 équipes de 7 ; « 7 × 4 = 28 » ;
   A barré : « 28 ÷ 6 = 4, reste 4 » ; C barré : « 28 ÷ 5 = 5, reste 3 ». À toi : un autre diviseur de 28 ?
   Les joueurs de la question sont en tas (pas en rangées : la réponse ne se voit pas avant). Tableau OPAQUE. Ceinture blanche. Suffixe Nd02.
   ============================================================ */

/* Un JOUEUR en chasuble, vu de face : (x, yPieds), s ; ≈ 82 px de haut à s = 1 */
function joueurNd02(c,x,y,s,coul,peau='#c68642'){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#343a40'; c.fillRect(-12,-26,9,26); c.fillRect(3,-26,9,26);
  c.fillStyle=coul; c.beginPath(); c.roundRect(-17,-60,34,38,8); c.fill(); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-70,13,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-4,-71,2,0,7); c.arc(4,-71,2,0,7); c.fill(); c.restore(); }
/* Le terrain : pelouse rayée, lignes blanches */
function terrainNd02(c){ for(let k=0,x=-200;x<1260;k++,x+=110){ c.fillStyle=k%2?'#69db7c':'#8ce99a'; c.fillRect(x,-200,110,1100); }
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.strokeRect(40,30,976,660); c.beginPath(); c.moveTo(528,30); c.lineTo(528,690); c.stroke();
  c.beginPath(); c.arc(528,360,90,0,7); c.stroke(); }
/* Le banc de touche (vide) : (x, y) = le haut du banc */
function bancNd02(c,x,y){ c.fillStyle='#8a5a2b'; c.fillRect(x-110,y,220,18); c.fillRect(x-100,y+18,14,40); c.fillRect(x+86,y+18,14,40); c.fillStyle='#a0703c'; c.fillRect(x-110,y-40,220,14); c.fillRect(x-104,y-26,10,26); c.fillRect(x+94,y-26,10,26); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd02(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd02(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd02(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un calcul en morceaux, centré en cx : morceaux = [[texte, instant, couleur]] ; espacé ; réduit si plus large que maxW */
function calculNd02(c,T,cx,y,morceaux,taille,maxW=980){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=morceaux.map(m=>c.measureText(m[0]).width), esp=taille*.3, W=ws.reduce((a,b)=>a+b,0)+esp*(morceaux.length-1); c.restore();
  const k=Math.min(1,maxW/W); taille*=k; ws=ws.map(w=>w*k); esp*=k; W*=k; let x=cx-W/2;
  morceaux.forEach((m,i)=>{ if(T>=m[1]) ecrire(c,m[0],x+ws[i]/2,y,taille*Math.min(1.06,zoom(T,m[1],.4)),m[2]||CRAIE.blanc); x+=ws[i]+esp; }); return W; }

FILMS['diviseur']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.94,'01-question':13.31,'01b-reponse':13.97,'02-commentaire':7.39,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tOrga0=m0("J'organise"), tTournoi0=m0('tournoi'), tVingt0=m0('vingt-huit'), tEquipes0=m0('équipes'), tBanc0=m0('banc');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('combien'), tSeulQ=mq('seul');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tSept1=mr('Sept'), tFois1=mr('fois'), tQuatre1=mr('quatre'), tVingt1=mr('vingt-huit'), tEquipes1=mr('équipes'),
    tBanc1=mr('banc'), tSix1=mr('six'), tSeuls1=mr('seuls'), tCinq1=mr('cinq'), tTrois1=mr('trois');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tDiviseurC=mc('diviseur'), tVingtC=mc('vingt-huit'), tReponds=mc('Réponds');
  const finTitre=tOrga0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787';
  const EQ=['#f03e3e','#1c7ed6','#f59f00','#ae3ec9'], PEAUX=['#c68642','#f1c27d','#8d5524','#e0ac69'];

  /* 28 joueurs : en TAS (3 rangées irrégulières de 10, 9, 9) ; en ÉQUIPES (4 rangées de 7) */
  const TAS=[], EQUIPES=[];
  { let k=0; [[10,150],[9,265],[9,380]].forEach(([nb,y],j)=>{ for(let i=0;i<nb;i++,k++){ const jx=((k*37)%23)-11, jy=((k*53)%19)-9;
      TAS.push([150+i*84+(j%2)*40+jx, y+jy]); } }); }
  for(let j=0;j<4;j++) for(let i=0;i<7;i++) EQUIPES.push([230+i*100, 125+j*92]);

  function dessiner(T){ const c=tab.c; tab.effacer(); terrainNd02(c);
    const aToi=T>=com, enR=T>=r&&!aToi;
    /* le mouvement vers les équipes, de « Sept » à « quatre » */
    const u=enR?douxE(entreE(T,tSept1,tQuatre1+.6)):0;
    for(let k=0;k<28;k++){ const [x0,y0]=TAS[k], [x1,y1]=EQUIPES[k], x=x0+(x1-x0)*u, y=y0+(y1-y0)*u;
      const coul=u>=1?EQ[Math.floor(k/7)]:'#ffd43b';
      if(!aToi||T<tVingtC) joueurNd02(c,x,y,1,coul,PEAUX[k%4]); }

    if(T<q){ /* l'accroche */
      if(T>=tTournoi0) etiquetteME(c,'tournoi de foot',265,520,58,{z:zoom(T,tTournoi0,.45),coul:BLEU});
      if(T>=tVingt0) etiquetteME(c,'28 joueurs',300,630,62,{z:zoom(T,tVingt0,.45),coul:ORANGE,lueur:1});
      bancNd02(c,800,600);
      if(T>=tBanc0) etiquetteME(c,'personne sur le banc',790,505,42,{z:zoom(T,tBanc0,.45),coul:VERT});
      tab.maj(); return; }

    /* le tableau OPAQUE du bas */
    c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,450,996,250,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke();
    if(aToi){ /* à toi : un autre diviseur de 28 ? */
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,150,62,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tVingtC) ecrire(c,'28',528,300,150*Math.min(1.05,zoom(T,tVingtC,.4)),'#212529');
      if(T>=tDiviseurC) ecrire(c,`un autre diviseur${NBSP}?`,528,575,70*Math.min(1.05,zoom(T,tDiviseurC,.4)),J);
      tab.maj(); return; }
    if(!enR){
      calculNd02(c,T,528,520,[['28',q+.3,J],['joueurs',q+.3,B]],64);
      if(T>=tCombienQ) ecrire(c,`des équipes de combien${NBSP}?`,528,625,56*Math.min(1.05,zoom(T,tCombienQ,.4)),RG);
      tab.maj(); return; }
    /* la réponse : 7 × 4 = 28 ; A et C barrés avec leur reste */
    calculNd02(c,T,528,505,[['7',tSept1,ORANGE],['×',tFois1,B],['4',tQuatre1,J],['=',tVingt1,B],['28',tVingt1,OK]],74);
    if(T>=tEquipes1&&T<tSix1) for(let j=0;j<4;j++) ecrire(c,'7',955,125+j*92-40,46,'#212529');
    const piege=(L,mor,y,t,tBar)=>{ if(T<t) return; lettreNd02(c,L,110,y,{barre:(T-tBar)/.4,z:zoom(T,t,.4)}); calculNd02(c,T,560,y+2,mor,48,800); };
    piege('A',[['28',tSix1,RG],['÷',tSix1,RG],['6',tSix1,RG],['=',tSix1,RG],['4,',tSix1,RG],['reste',tSeuls1,RG],['4',tSeuls1,'#ffd43b']],590,tSix1,tSeuls1+.2);
    piege('C',[['28',tCinq1,RG],['÷',tCinq1,RG],['5',tCinq1,RG],['=',tCinq1,RG],['5,',tCinq1,RG],['reste',tTrois1,RG],['3',tTrois1,'#ffd43b']],660,tCinq1,tTrois1+.2);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Des équipes de combien de joueurs,'),qd('pour que personne'),qd(`ne reste seul${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE('4'+NBSP+'équipes'+NBSP+'de'+NBSP+'7'+NBSP+'!',[tEquipes1])];

  poserMiniature(outils,tSeulQ+.6,`Des équipes${NBSP}<br>de combien${NBSP}?`,ardoiseMini([['28 joueurs','#ffd43b'],['6 ? 7 ? 5 ?','#ff8787']]));
  return { clips,FIN,titre:'Les équipes du tournoi',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['6',tq('A'),tq('six')],['7',tq('B'),tq('sept')],['5',tq('C'),tq('cinq')]],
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
      else if(T<com){ T>=tVingt1&&T<tSix1?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
