/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — SHORT 01 : « Le semi-marathon » (micro entier_droite), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-droite-graduee-short.json.
   Je cours un semi-marathon ; le parcours est une droite graduée en mètres : 0, 5 000, 10 000, 15 000, 20 000, 5 petits espaces entre deux.
   Q : je suis sur la 3e petite graduation après 10 000 ; A 13 000, B 10 003, C 10 300 → A. Réponse : « 5 000 ÷ 5 = 1 000 » ;
   « 10 000 + 3 × 1 000 = 13 000 » ; B et C barrés : « le pas oublié ». À toi : le ravitaillement à 18 000, combien de graduations après 15 000 ?
   Seuls les nombres du script sont écrits. Tableau OPAQUE. Ceinture blanche. Dessins propres à l'épisode (suffixe Nd01).
   ============================================================ */

/* TI MARGO qui court (dessin 2D, de profil vers la droite, dossard) : (x, yBas), s (≈ 210 px de haut à s = 1) ; court = jambes et bras qui bougent */
function tiMargoCourtNd01(c,x,yBas,s,T,court=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ const b=sg*a; c.strokeStyle=coul; c.lineWidth=17;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(b)*34,-32); c.lineTo(Math.sin(b)*34+10,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(Math.sin(b)*34+18,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(8,-118); c.lineTo(8-28*Math.cos(a),-92); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  /* le dossard blanc */
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-118,34,30,4); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(0,-108,22,5); c.fillRect(0,-99,16,5);
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-118); c.lineTo(10+30*Math.cos(a),-94); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  /* la casquette rouge */
  c.fillStyle='#e03131'; c.beginPath(); c.ellipse(20,-206,36,14,0,Math.PI,0); c.fill(); c.fillRect(40,-210,34,8);
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.restore(); }
/* La route de course : ciel, arbres, bitume, ligne blanche */
function routeNd01(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1000);
  c.fillStyle='#8ce99a'; c.fillRect(-200,470,1456,80); c.fillStyle='#868e96'; c.fillRect(-200,550,1456,400);
  c.fillStyle='#f8f9fa'; for(let x=-160;x<1200;x+=120) c.fillRect(x,628,60,10);
  for(const x of [60,330,760,1000]){ c.fillStyle='#8a5a2b'; c.fillRect(x-10,400,20,80); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,385,52,0,7); c.fill(); } }
/* Un coureur (silhouette simple, maillot de couleur, dossard), vu de profil : (x, yBas) */
function coureurNd01(c,x,yBas,coul,T,ph=0){ const a=Math.sin(T*11+ph)*.6; c.save(); c.translate(x,yBas); c.lineCap='round';
  c.strokeStyle='#5c3d1e'; c.lineWidth=12; for(const s of [-1,1]){ c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(s*a)*28,-30); c.lineTo(Math.sin(s*a)*28+8,0); c.stroke(); }
  c.fillStyle=coul; c.beginPath(); c.roundRect(-20,-130,40,72,12); c.fill();
  c.fillStyle='#fff'; c.fillRect(-12,-112,24,18);
  c.strokeStyle='#5c3d1e'; c.lineWidth=10; c.beginPath(); c.moveTo(0,-120); c.lineTo(Math.cos(a)*24,-92); c.stroke();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(4,-150,20,0,7); c.fill(); c.restore(); }
/* Une table de ravitaillement avec des bouteilles d'eau : (x, yBas) */
function ravitoNd01(c,x,yBas,u=1){ if(u<=0) return; c.save(); c.translate(x,yBas); c.scale(u,u);
  c.fillStyle='#e03131'; c.fillRect(-60,-74,120,14); c.fillStyle='#8a5a2b'; c.fillRect(-54,-60,10,60); c.fillRect(44,-60,10,60);
  for(const bx of [-40,-12,16,42]){ c.fillStyle='#a5d8ff'; c.strokeStyle='#1c7ed6'; c.lineWidth=3; c.beginPath(); c.roundRect(bx-9,-118,18,44,5); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(bx-5,-126,10,8); }
  c.restore(); }
/* Un calcul en morceaux, centré en cx : morceaux = [[texte, instant, couleur]] ; espacé des deux côtés de chaque signe ; taille réduite si plus large que maxW */
function calculNd01(c,T,cx,y,morceaux,taille,maxW=980){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=morceaux.map(m=>c.measureText(m[0]).width), esp=taille*.3, W=ws.reduce((a,b)=>a+b,0)+esp*(morceaux.length-1); c.restore();
  const k=Math.min(1,maxW/W); taille*=k; ws=ws.map(w=>w*k); esp*=k; W*=k; let x=cx-W/2;
  morceaux.forEach((m,i)=>{ if(T>=m[1]) ecrire(c,m[0],x+ws[i]/2,y,taille*Math.min(1.06,zoom(T,m[1],.4)),m[2]||CRAIE.blanc); x+=ws[i]+esp; }); return W; }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd01(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }

FILMS['droite-graduee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.24,'01-question':17.18,'01b-reponse':13.47,'02-commentaire':10.08,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);
  const N=s=>s.replace(/ /g,NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCours0=m0('cours'), tSemi0=m0('semi-marathon'), tDroite0=m0('droite'), tMetres0=m0('mètres');
  const mq=(w,k=1)=>mot('01-question',w,k), tNombresQ=mq('nombres'), tCinqQ=mq('cinq'), tEspacesQ=mq('espaces'), tOuQ=mq('Où');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tCinq1=mr('cinq'), tDivR=mr('divisé'), tCinq2=mr('cinq',2), tVautR=mr('vaut'), tMilleV=mr('mille',2),
    tDixR=mr('Dix'), tPlusR=mr('plus'), tTroisR=mr('trois'), tFoisR=mr('fois'), tMille4=mr('mille',4), tTreizeR=mr('treize'), tBR=mr('B'), tCR=mr('C'), tPasR=mr('pas');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tRavitoC=mc('ravitaillement'), tDixHuitC=mc('dix-huit'), tCombienC=mc('Combien'), tQuinzeC=mc('quinze'), tReponds=mc('Réponds');
  const finTitre=tCours0-.08;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', J=CRAIE.jaune, B=CRAIE.blanc, OK=CRAIE.ok, RG='#ff8787';
  const X0=110, X1=920, YD=300, n=20;
  const ECRITS={0:'0',5:N('5 000'),10:N('10 000'),15:N('15 000'),20:N('20 000')};

  function dessiner(T){ const c=tab.c; tab.effacer(); routeNd01(c);
    if(T<q){ /* l'accroche : la course ; au-dessus, la banderole avec le parcours en droite graduée (sans nombres : ils ne sont pas encore dits) */
      coureurNd01(c,560,680,'#1c7ed6',T,1); coureurNd01(c,880,690,'#f76707',T,2.2);
      tiMargoCourtNd01(c,300,700,1.05,T,1);
      if(T>=tDroite0){ const z=zoom(T,tDroite0,.5); c.save(); c.globalAlpha=Math.min(1,z);
        c.fillStyle='#868e96'; c.fillRect(30,40,14,420); c.fillRect(1012,40,14,420);
        c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(40,60,976,250,22); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.stroke();
        droiteNA(c,T,X0+10,X1-10,200,n,{ecrits:{0:' ',5:' ',10:' ',15:' ',20:' '},taille:44}); c.restore(); }
      if(T>=tSemi0&&T<tDroite0) etiquetteME(c,'semi-marathon',528,170,66,{z:zoom(T,tSemi0,.45),coul:BLEU,lueur:1});
      if(T>=tMetres0) etiquetteME(c,'en mètres',720,400,54,{z:zoom(T,tMetres0,.45),coul:ORANGE});
      tab.maj(); return; }

    /* le tableau OPAQUE de la droite */
    c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(20,30,1016,670,26); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke();
    const enR=T>=r&&T<com, aToi=T>=com;
    const ecrits=(T>=tNombresQ||aToi)?ECRITS:{0:' ',5:' ',10:' ',15:' ',20:' '};
    const kR=enR&&T>=tTroisR?Math.min(3,1+Math.floor((T-tTroisR)/.35)):0;
    const xs=droiteNA(c,T,X0,X1,YD,n,{ecrits,taille:46,
      lueurs:aToi?{15:T>=tQuinzeC?1:0,18:T>=tDixHuitC?1:0}:(enR&&T>=tTreizeR?{13:1}:{}),
      pasLueur:aToi?null:enR?(i=>i>=10&&i<10+kR?.85:(T>=tCinq1&&T<tDixR&&i>=10&&i<15?.45:0)):(i=>T>=tCinqQ&&i>=10&&i<15?.6:0)});

    if(aToi){ /* à toi : le ravitaillement à 18 000 ; combien de petites graduations après 15 000 ? (la réponse n'est pas montrée) */
      if(T>=tRavitoC) ravitoNd01(c,xs(18),YD-8,zoom(T,tRavitoC,.45));
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,250,110,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tDixHuitC) etiquetteME(c,N('18 000 m'),xs(18)-40,450,58,{z:zoom(T,tDixHuitC,.45),coul:VERT});
      if(T>=tCombienC) calculNd01(c,T,528,570,[['?',tCombienC,'#ffd43b'],['graduations',tCombienC,B],['après',tQuinzeC,B],[N('15 000'),tQuinzeC,J]],54,940);
      tab.maj(); return; }

    /* moi, sur la 3e petite graduation après 10 000 */
    tiMargoCourtNd01(c,xs(13)-12,YD-6,.82,T,0);
    if(!enR){
      if(T>=tCinqQ) etiquetteME(c,'5 petits espaces',xs(12.5),450,52,{z:zoom(T,tCinqQ,.45),coul:ORANGE});
      if(T>=tOuQ) etiquetteME(c,`où suis-je${NBSP}?`,260,100,58,{z:zoom(T,tOuQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* la réponse : le pas, puis 10 000 + 3 × 1 000 ; B et C barrés */
    calculNd01(c,T,528,450,[[N('5 000'),tCinq1,J],['÷',tDivR,B],['5',tCinq2,ORANGE],['=',tVautR,B],[N('1 000'),tMilleV,OK]],62);
    calculNd01(c,T,528,545,[[N('10 000'),tDixR,J],['+',tPlusR,B],['3',tTroisR,ORANGE],['×',tFoisR,B],[N('1 000'),tMille4,OK],['=',tTreizeR,B],[N('13 000'),tTreizeR,OK]],62);
    if(T>=tTreizeR&&T<tBR) etiquetteME(c,N('13 000 m'),xs(13)+20,110,58,{z:zoom(T,tTreizeR,.45),coul:VERT,lueur:1});
    if(T>=tBR){ /* B et C : le pas oublié, barrés d'un trait */
      const z=zoom(T,tBR,.4);
      ecrire(c,'B'+NBSP+N('10 003'),230,640,46*Math.min(1.05,z),RG); barreNd01(c,120,640,340,640,(T-tBR-.4)/.4);
      ecrire(c,'C'+NBSP+N('10 300'),510,640,46*Math.min(1.05,T>=tCR?zoom(T,tCR,.4):0),RG); if(T>=tCR) barreNd01(c,400,640,620,640,(T-tCR-.4)/.4);
      if(T>=tPasR-.5) etiquetteME(c,'le pas oublié',830,640,42,{z:zoom(T,tPasR-.5,.45),coul:'#c92a2a'}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Entre deux nombres'),qd('écrits, il y a cinq'),qd('petits espaces.'),qd(`Où suis-je${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE(N('13 000')+NBSP+'mètres'+NBSP+'!',[tTreizeR])];

  poserMiniature(outils,tOuQ+.8,`Où suis-je${NBSP}?`,ardoiseMini([[N('10 000'),'#ffd43b'],[`…${NBSP}?${NBSP}…`,'#ff8787'],[N('15 000'),'#ffd43b']]));
  return { clips,FIN,titre:'Le semi-marathon',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[N('13 000 m'),tq('A'),tq('mètres')],[N('10 003 m'),tq('B'),tq('mètres',2)],[N('10 300 m'),tq('C'),tq('mètres',3)]],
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
      else if(T<com){ T>=tTreizeR&&T<tBR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
