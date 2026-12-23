/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 04 : « Le fil de pêche » (aire_longueur_comparer), ceinture JAUNE, 23/12/2026.
   Voix : manim/voix/6e-longueur-comparer-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Concours de pêche : le fil de Ti Margo mesure 1,2 m, celui du copain 95 cm ; « 95, c'est plus que 1,2 » (faux). Côte à côte,
   c'est le sien qui dépasse. Question → C (1,2 m = 120 cm > 95 cm). Ouf : une vieille botte, mais le calcul est juste.
   Commentaire : un ver de terre de 0,45 m, une couleuvre de 380 mm (dessinés enroulés : pas d'indice).
   ⛔ Longueurs JUSTES : 6 px/cm côte à côte (120 cm → 720 px, 95 cm → 570 px), 5 px/cm à la réponse (600 et 475 px).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* Un fil de pêche tendu (horizontal) de x1 à x2, avec son flotteur au bout */
function smAFil(c,x1,x2,y,coul){ c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x2,y,13,Math.PI,0); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x2,y,13,0,Math.PI); c.fill(); }
/* Une canne à pêche : du manche (x1, y1) au scion (x2, y2), puis le fil qui pend jusqu'à yFil */
function smACanne(c,x1,y1,x2,y2,yFil,coul='#8c6239'){ c.strokeStyle=coul; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x1+(x2-x1)*.12,y1+(y2-y1)*.12,14,0,7); c.fill();
  c.strokeStyle='#e9ecef'; c.lineWidth=3; c.beginPath(); c.moveTo(x2,y2); c.lineTo(x2,yFil); c.stroke(); }
/* Une vieille botte (en caoutchouc vert), accrochée par le haut en (x, y) */
function smABotte(c,x,y){ c.fillStyle='#5c940d'; c.strokeStyle='#2b5000'; c.lineWidth=4; c.beginPath(); c.moveTo(x-30,y); c.lineTo(x+20,y); c.lineTo(x+22,y+110); c.lineTo(x+70,y+118); c.quadraticCurveTo(x+86,y+150,x+60,y+156); c.lineTo(x-30,y+156); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(116,192,252,.8)'; for(const [dx,dy] of [[0,170],[40,182],[-14,196]]){ c.beginPath(); c.arc(x+dx,y+dy,6,0,7); c.fill(); } }
/* Une bête ENROULÉE en spirale (ver ou couleuvre) autour de (x, y), rayon R : même taille pour les deux, aucune longueur à comparer */
function smASpirale(c,x,y,R,coul,bord,ep,{tete=false}={}){ const pts=[]; const tours=2.4, n=90;
  for(let k=0;k<=n;k++){ const u=k/n, a=u*tours*Math.PI*2, r=R*(.18+.82*u); pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.62]); }
  for(const [lw,co] of [[ep+6,bord],[ep,coul]]){ c.strokeStyle=co; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); pts.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.stroke(); }
  const [a,b]=pts[n], [a0,b0]=pts[n-2], ang=Math.atan2(b-b0,a-a0);
  if(tete){ c.save(); c.translate(a,b); c.rotate(ang); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.ellipse(8,0,ep*.95,ep*.7,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(12,-ep*.32,3.5,0,7); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(8+ep*.95,0); c.lineTo(8+ep*.95+16,4); c.stroke(); c.restore(); } }
/* Une bête allongée et ondulée (ver ou couleuvre), du point (x, y) sur une largeur w — enroulée en vagues, pas à l'échelle */
function smABete(c,x,y,w,coul,bord,ep,{tete=false}={}){ c.strokeStyle=bord; c.lineWidth=ep+6; c.lineCap='round'; const pts=[]; for(let k=0;k<=40;k++){ const u=k/40; pts.push([x+u*w,y+Math.sin(u*Math.PI*4)*ep*1.4]); }
  for(const [lw,co] of [[ep+6,bord],[ep,coul]]){ c.strokeStyle=co; c.lineWidth=lw; c.beginPath(); pts.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.stroke(); }
  if(tete){ const [a,b]=pts[pts.length-1]; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.ellipse(a+8,b,ep*.95,ep*.7,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(a+14,b-ep*.3,3.5,0,7); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=3; c.beginPath(); c.moveTo(a+8+ep*.95,b); c.lineTo(a+8+ep*.95+16,b+4); c.stroke(); } }

FILMS['longueur-comparer']=function(outils){
  const DUR={'00-accroche':16.025,'01-douter':4.925,'02-question':15.335,'02b-reponse':9.4,'03-ouf':7.52,'04-commentaire':12.2,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-douter':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,dou,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici) : le bureau et la plante étaient coupés par les bords ; réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);   /* plante petite, posée au pied du mur, à droite de la queue (relecture : la queue passait devant) */
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(7)-.08, finR=mr(7)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, MOI='#ff922b', LUI='#4dabf7';
  const K6=6, K5=5;
  alVerifier(K6,[[720,120,'mon fil'],[570,95,'son fil']],'pêche côte à côte'); alVerifier(K5,[[600,120,'mon fil'],[475,95,'son fil']],'pêche réponse');

  /* L'étang (à droite) */
  const etang=(c,x,y,w,h)=>{ c.fillStyle='#1971c2'; c.beginPath(); c.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4;
    for(const k of [-.2,.1,.3]){ c.beginPath(); c.ellipse(x+w/2,y+h/2+k*h,w*.3,h*.06,0,0,Math.PI); c.stroke(); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : un ver de terre de 0,45 m et une couleuvre de 380 mm (enroulés, pas à l'échelle) */
      smASpirale(c,230,240,130,'#f4a6b7','#a34a5e',22);
      smASpirale(c,230,450,130,'#74b816','#2b5000',22,{tete:true});
      if(T>=m4(8)) etiqCraie(c,'ver : 0,45 m',760,230,62*alZ(T,m4(8)),JA);
      if(T>=m4(13)) etiqCraie(c,'couleuvre : 380 mm',740,440,54*alZ(T,m4(13)),JA);
      if(T>=m4(15)) etiqCraie(c,'le plus long ?',780,610,66*alZ(T,m4(15)),OK);
      tab.maj(); return; }
    if(T>=finTitre&&T<q){ /* mon fil 1,2 m, le sien 95 cm ; « 95 > 1,2 » ; côte à côte, le mien dépasse */
      const enDoute=T>=dou;
      if(T>=m0(10)) etiqCraie(c,'mon fil : 1,2 m',330,90,58*alZ(T,m0(10)),MOI);
      if(T>=m0(14)) etiqCraie(c,'le sien : 95 cm',330,200,58*alZ(T,m0(14)),LUI);
      /* ⛔ avant la question, « 95 > 1,2 » n'est ni barré ni rougi (ce serait la réponse) : seuls les fils côte à côte font douter */
      rsLigne(c,T,[{s:'95',t:m0(16),coul:LUI},{s:'>',t:m0(19),coul:AL_BLANC},{s:'1,2',t:m0(21),coul:MOI},{s:'?',t:m0(21)}],330,330,90);
      if(!enDoute){ etang(c,620,330,420,250); smACanne(c,640,90,860,40,440,'#ff922b'); smACanne(c,690,180,960,120,470,'#4dabf7');
        if(T>=m0(22)) etiqCraie(c,'son fil est plus long !',330,460,48*alZ(T,m0(22)),LUI); }
      else { const x0=120; if(T>=m1(2)){ smAFil(c,x0,x0+120*K6,470,MOI); smAFil(c,x0,x0+95*K6,540,LUI);
          etiqCraie(c,'le mien',x0+120*K6+20,410,44,MOI); etiqCraie(c,'le sien',x0+95*K6+120,540,44,LUI); }
        if(T>=m1(12)){ const u=alAp(T,m1(12),.5); c.save(); c.globalAlpha=u; c.strokeStyle=OK; c.lineWidth=7; c.strokeRect(x0+95*K6+6,445,(120-95)*K6-6,50); c.restore();
          /* 23/12 (relecture HD) : « il dépasse ! » grossissait vers la droite et couvrait le « l » de « le mien » ; son bord droit reste maintenant à 24 px de « le mien », il grossit vers la gauche */
          { const zt=52*alZ(T,m1(12)); c.font=`800 ${zt}px "Segoe UI"`; const wd=c.measureText('il dépasse !').width+24; c.font='800 44px "Segoe UI"'; const wm=c.measureText('le mien').width+24;
            etiqCraie(c,'il dépasse !',x0+120*K6+20-wm/2-24-wd/2,410,zt,OK); } /* sur la ligne de « le mien », juste à sa gauche */ } } }
    if(T>=finR&&T<com){ if(T<ouf){ /* la réponse au tableau : 1,2 m = 120 cm ; 120 > 95, à l'échelle */
        rsLigne(c,T,[{s:'1,2 m',t:finR,coul:MOI},{s:'=',t:finR},{s:'120 cm',t:finR,coul:MOI}],528,90,84);
        alBarre(c,120,190,120*K5,64,{coul:MOI,txt:'120 cm',taille:44}); alBarre(c,120,290,95*K5,64,{coul:LUI,txt:'95 cm',taille:44});
        rsLigne(c,T,[{s:'120',t:mr(7),coul:MOI},{s:'>',t:mr(10)},{s:'95',t:mr(12),coul:LUI},{s:'✓',t:mr(12),coul:OK}],528,470,96); }
      else { /* ouf : le grand fil attrape une vieille botte ; le calcul est juste */
        etang(c,560,380,480,230); smACanne(c,520,80,760,40,T>=m3(4)?170:470,'#ff922b');
        if(T>=m3(4)) smABotte(c,760,170);
        if(T>=m3(5)) etiqCraie(c,'une vieille botte !',320,200,52*Math.min(1.08,alZ(T,m3(5))),RO);
        if(T>=m3(11)) etiqCraie(c,'✓ calcul juste !',320,360,52*Math.min(1.08,alZ(T,m3(11))),OK); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Salut !'),a0('Concours de pêche'),a0('avec mon copain !')),
    ...suiteDe(dou,60,62,[a0('Mon fil mesure 1,2 mètre.')],[a0('Le sien, 95 centimètres.')],[a0('95, c’est bien plus que 1,2 :'),a0('son fil est plus long !')]),
    ...suiteDe(q,60,62,[a1('Hum… on pose les deux fils'),a1('côte à côte…')],[a1('et c’est le mien qui dépasse !')])];
  qd('Question !');
  const phraseQ=[qd('Quel fil est le plus long ?')];
  const tq=k=>mq(k)-q;
  const choix=[['le fil de 95 cm',tq(7),tq(8)],['ils sont pareils',tq(13),tq(14)],['le fil de 1,2 m',tq(17),tq(18)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('1,2'); const rep=[dr('1,2 mètre,'),dr('c’est 120 centimètres.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Et 120,'),dr('c’est plus que 95.')]),
    ...suiteDe(com,60,62,[a3('Avec mon grand fil,'),a3('j’attrape… une vieille botte.')],[a3('Bon, au moins,'),a3('mon calcul est juste !')]),
    ...suiteDe(f,60,60,[a4('À toi : un ver de terre géant'),a4('mesure 0,45 mètre,')],[a4('et une couleuvre 380 millimètres.')],[a4('Lequel est le plus long ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['1,2 m'],['ou 95 cm ?','#ffd43b']],295,240); /* plus étroite : du jour avec la tête de Ti Margo */
  poserMiniature(outils,acc+1,'95\u00a0cm, plus long<br>que 1,2\u00a0m\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le fil de pêche',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,dou,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) — la propriété CSS scale compense */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][2]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<dou){ T<m0(22)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<m3(8)?g.oups():g.fier(); }
      else if(T<f){ T<m4(20)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
