/* ============================================================
   Série Médiatrice 6e — ÉPISODE 02 : LE COMPAS TROP SERRÉ. Outils : films/6e-commun.js + 6e-mediatrice.js.
   Ti Margo trace la médiatrice d'un segment de 10 cm, compas écarté de 3 cm : les arcs ne se touchent pas.
   Il faut plus de la moitié : plus de 5 cm (B). À 6 cm, les arcs se croisent : il relie les 2 points.
   Commentaire : un segment de 14 cm, un bon écartement ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le segment à gauche (1 cm = 44 px), le texte à droite (x ≈ 860) */
const CO_A=90, CO_B=530, CO_Y=400, CO_PX=44, CO_XR=860;
const CO_M=(CO_A+CO_B)/2;

/* Les deux arcs depuis A et depuis B (rayon e px, ouverture ± w), tracés de ua puis ub = 0 à 1, compas pendant le tracé */
function coArcs(c,e,w,ua,ub,coul=ME_ARC){
  arcCraie(c,CO_A,CO_Y,e,-w,w,ua,coul,8); arcCraie(c,CO_B,CO_Y,e,Math.PI+w,Math.PI-w,ub,coul,8);
  if(ua>0&&ua<1) compasCraie(c,CO_A,CO_Y,e,-w+2*w*ua,110);
  if(ub>0&&ub<1) compasCraie(c,CO_B,CO_Y,e,Math.PI+w-2*w*ub,110); }
function coSegment(c,lab=true){ segCraie(c,CO_A,CO_Y,CO_B,CO_Y,1,ME_SEG,9); croixCraie(c,CO_A,CO_Y,'A',CRAIE.blanc,-10,52); croixCraie(c,CO_B,CO_Y,'B',CRAIE.blanc,10,52);
  if(lab) coLab(c); }
/* « 10 cm » sur un fond de tableau : lisible même quand un arc ou la médiatrice passe dessous */
/* x, y : à 6 cm, posé entre M et B, sous les arcs (ni la médiatrice ni les arcs ne le traversent) */
function coLab(c,x=CO_M,y=CO_Y+62){ c.fillStyle='#1f3b2c'; c.fillRect(x-78,y-26,156,52); ecrire(c,'10 cm',x,y,50,ME_SEG); }

FILMS['construire']=function(outils){
  const DUR={'00-accroche':7.61,'01-tracer':5.24,'02-question':16.22,'02b-reponse':9.52,'03-ouf':8.65,'04-commentaire':10.17,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tracer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tra,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortMed();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tracer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tEcarte=m0(9), tCompas=m0(11), t3=m0(13);
  const tArcA=m1(1), tArcB=m1(5), tTouchent=m1(8);
  const tB=mr(1), r5=mr(12), rSinon=mr(14), rPas=mr(19);
  const o6=m3(0), oCroisent=m3(2), oRelie=m3(7), oVoila=m3(11);
  const c14=m4(5), cDonne=m4(7), tRep=m4(16);
  const finTitre=tEcarte-.08, finR=rSinon-.08;
  const E3=3*CO_PX, E6=6*CO_PX, W3=1.15, W6=.95;
  const H6=Math.sqrt(E6*E6-(CO_M-CO_A)**2);

  function colonne(c,T,e='3 cm',coul=CRAIE.faux){ ecrire(c,'Segment :',CO_XR,110,60,CRAIE.gris); ecrire(c,'10 cm',CO_XR,195,88,ME_SEG);
    ecrire(c,'Compas :',CO_XR,330,60,CRAIE.gris); ecrire(c,e,CO_XR,415,88,coul); }
  /* le trou entre les deux arcs trop courts */
  function trou(c){ c.strokeStyle=CRAIE.faux; c.lineWidth=6; c.beginPath(); c.moveTo(CO_A+E3+14,CO_Y-60); c.lineTo(CO_B-E3-14,CO_Y-60); c.stroke();
    for(const [x,s] of [[CO_A+E3+14,1],[CO_B-E3-14,-1]]){ c.beginPath(); c.moveTo(x,CO_Y-60); c.lineTo(x+18*s,CO_Y-72); c.moveTo(x,CO_Y-60); c.lineTo(x+18*s,CO_Y-48); c.stroke(); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un segment de 14 cm (1 cm = 32 px), un compas, « ? » */
      const x1=70, x2=70+14*32, y=400; segCraie(c,x1,y,x2,y,1,ME_SEG,9); croixCraie(c,x1,y,'A',CRAIE.blanc,-10,52); croixCraie(c,x2,y,'B',CRAIE.blanc,10,52);
      if(T>=c14){ ecrire(c,'14 cm',(x1+x2)/2,y+64,52*zoom(T,c14,.4),ME_SEG); ecrire(c,'Segment :',CO_XR,140,60,CRAIE.gris); ecrire(c,'14 cm',CO_XR,230,90,ME_SEG); }
      if(T>=cDonne){ compasCraie(c,x1,y,250,.5,120); const z=zoom(T,cDonne,.4); ecrire(c,'Compas :',CO_XR,380,60,CRAIE.jaune); ecrire(c,'?',CO_XR,490,150*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<tra){ /* le segment, puis le compas qui s'ouvre de 3 cm */
      coSegment(c);
      ecrire(c,'Segment :',CO_XR,110,60,CRAIE.gris); ecrire(c,'10 cm',CO_XR,195,88,ME_SEG);
      if(T>=tCompas){ const e=E3*Math.min(1,Math.max(.2,(T-tCompas)/(t3+.3-tCompas))); compasCraie(c,CO_A,CO_Y,e,0,130); }
      if(T>=t3){ ecrire(c,'Compas :',CO_XR,330,60,CRAIE.gris); ecrire(c,'3 cm',CO_XR,415,88*zoom(T,t3,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<q){ /* « Un arc depuis A, un arc depuis B… Ils ne se touchent pas ! » */
      coSegment(c); coArcs(c,E3,W3,(T-tArcA)/1.0,(T-tArcB)/1.0,CRAIE.faux); colonne(c,T);
      if(T>=tTouchent){ trou(c); ecrire(c,'Ils ne se',CO_XR,540,46*zoom(T,tTouchent,.4),CRAIE.faux); ecrire(c,'touchent pas !',CO_XR,600,46,CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : à 3 cm, les arcs ne se croisent pas */
      coSegment(c); coArcs(c,E3,W3,1,1,CRAIE.faux); trou(c);
      ecrire(c,'Il faut plus',CO_XR,130,62,CRAIE.ok); ecrire(c,'de 5 cm',CO_XR,215,84,CRAIE.ok);
      if(T>=rPas){ ecrire(c,'3 cm :',CO_XR,380,62,CRAIE.faux); ecrire(c,'✗',CO_XR,480,110*zoom(T,rPas,.4),CRAIE.faux); }
      tab.maj(); return; }
    /* ouf : à 6 cm, les arcs se croisent ; il relie les 2 points */
    coSegment(c,false); coArcs(c,E6,W6,(T-o6)/1.0,(T-o6-1.1)/1.0,ME_ARC);
    ecrire(c,'Compas :',CO_XR,110,60,CRAIE.gris); ecrire(c,'6 cm',CO_XR,195,88,CRAIE.ok);
    if(T>=oCroisent){ c.fillStyle=CRAIE.blanc; for(const s of [-1,1]){ c.beginPath(); c.arc(CO_M,CO_Y+s*H6,11,0,7); c.fill(); } coche(c,CO_XR-40,330,.5); }
    if(T>=oRelie) segCraie(c,CO_M,CO_Y-H6-60,CO_M,CO_Y+H6+60,(T-oRelie)/.6,ME_MED,9);
    if(T>=oVoila){ angleDroitCraie(c,CO_M,CO_Y,1,0,0,-1,30); codageCraie(c,CO_A,CO_Y,CO_M,CO_Y,1); codageCraie(c,CO_M,CO_Y,CO_B,CO_Y,1);
      ecrire(c,'La médiatrice !',CO_XR,520,40*zoom(T,oVoila,.4),ME_MED); }
    coLab(c,440,512); tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tracer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,54,a0('Je trace la médiatrice'),a0('d’un segment de 10 centimètres.')),  /* 54 : sur 2 lignes, la carte ne touche plus les yeux (relecture HD 02/12) */
    ...suiteDe(tra,60,62,[a0('J’écarte mon compas'),a0('de 3 centimètres.')]),
    ...suiteDe(q,60,62,[a1('Un arc depuis A,'),a1('un arc depuis B…')],[a1('Ils ne se touchent pas !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour un segment de 10 centimètres,'),qd('quel écartement faut-il ?')];
  const tq=k=>mq(k)-q;
  const choix=[['3 cm',tq(11),tq(12)],['plus de 5 cm',tq(14),tq(17)],['1 cm',tq(19),tq(20)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Il'); const rep=[dr('Il faut plus de la moitié du segment :'),dr('plus de 5 centimètres.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Sinon, les arcs'),dr('ne se croisent pas.')]),
    ...suiteDe(com,60,62,[a3('6 centimètres…')],[a3('Les arcs se croisent !')],[a3('Je relie les 2 points.'),a3('Voilà ma médiatrice !')]),
    ...suiteDe(f,60,60,[a4('À toi : un segment mesure'),a4('14 centimètres.')],[a4('Donne un bon écartement'),a4('de compas pour sa médiatrice.')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="40" y1="150" x2="220" y2="150" stroke="#ffd43b" stroke-width="7"/>`+
    `<path d="M 95 115 A 55 55 0 0 1 95 185" fill="none" stroke="#ff8787" stroke-width="6"/><path d="M 165 115 A 55 55 0 0 0 165 185" fill="none" stroke="#ff8787" stroke-width="6"/>`+
    `<text x="275" y="175" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Les arcs ne se<br>touchent pas !'+PARI,mini);
  return { clips,FIN,titre:'Le compas trop serré',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tra,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinMed(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tra) g.fier();
      else if(T<q){ T<tTouchent?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oVoila?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
