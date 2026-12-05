/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 02 : LE CARREAU SUR LA POINTE. Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo regarde un carreau de mosaïque posé sur la pointe : 4 côtés au même codage… « c'est un losange ! ».
   Il hésite : un petit carré dans chaque coin, 4 angles droits. Question : B, un carré (même posé sur la pointe).
   Ouf : il le redresse et le range avec les carrés. Commentaire : 4 angles droits, pas 4 côtés égaux, son nom ?
   ⛔⛔ Le carreau penché a TOUJOURS ses 4 côtés codés pareil, et ses 4 petits carrés dès qu'ils sont dits.
   Rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
const NA_X=770;                                  /* le texte à DROITE, le carreau à gauche */
const NA_MOS='#e599f7';                          /* le motif de mosaïque, au centre du carreau */

/* Le carreau : un carré de centre (cx, cy), côté s, tourné de deg ; codé (4 côtés), coins si droits */
function naCarreau(c,cx,cy,s,deg,{u=1,coins=false,nom='nature carreau'}={}){ const P=qdCarre(cx,cy,s,deg);
  qdVerifier(P,coins?[0,1,2,3]:[],[1,1,1,1],nom);
  c.globalAlpha=u; polyCraie(c,P,QD_FIG,.3,7);
  /* FIGURE (05/12) : le motif est un ROND (un petit carré violet se confondait avec le codage de l'angle droit) */
  c.beginPath(); c.arc(cx,cy,s*.16,0,7); c.globalAlpha=.45*u; c.fillStyle=NA_MOS; c.fill(); c.globalAlpha=u; c.strokeStyle=NA_MOS; c.lineWidth=4; c.stroke();
  /* FIGURE (05/12) : traits de codage à la taille du carreau (les petits carreaux de la boîte avaient des traits presque aussi longs qu'eux) */
  const lg=Math.min(18,s*.12); for(let i=0;i<4;i++) codageCraie(c,P[i][0],P[i][1],P[(i+1)%4][0],P[(i+1)%4][1],1,QD_COTE,lg); if(coins) qdCoins(c,P,[0,1,2,3],Math.min(30,s*.12)); c.globalAlpha=1; return P; }

FILMS['nature']=function(outils){
  const DUR={'00-accroche':9.555,'01-hesiter':5.88,'02-question':16.68,'02b-reponse':7.57,'03-ouf':6.39,'04-commentaire':9.63,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-hesiter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,hes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-hesiter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tPose=m0(3), tCotes=m0(8), tPenche=m0(14), tLos=m0(19);
  const hCarre=m1(6), hDroits=m1(11);
  const tB=mr(1), rCest=mr(9), rPose=mr(12);
  const oRedr=m3(2), oBien=m3(3), oRange=m3(9);
  const cQuad=m4(3), cPas=m4(8), cComment=m4(13), tRep=m4(15);
  const finTitre=tPose-.08, finR=rCest-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 4 angles droits, pas 4 côtés égaux (un rectangle, sans son nom) */
      const R=qdRect(528,430,460,220); qdFigure(c,R,{noms:'',droits:[0,1,2,3],cotes:[1,2,1,2],op:.3,nom:'nature défi'});
      if(T>=cComment) etiqCraie(c,'Son nom ?',528,430,64*zoom(T,cComment,.4),CRAIE.jaune); else etiqCraie(c,'?',528,430,90,CRAIE.jaune);
      if(T>=cQuad) ecrire(c,'4 angles droits,',528,100,56*zoom(T,cQuad,.4),CRAIE.blanc);
      if(T>=cPas) ecrire(c,'pas 4 côtés égaux :',528,170,56*zoom(T,cPas,.4),CRAIE.blanc);
      tab.maj(); return; }
    if(T<ouf){ /* le carreau posé sur la pointe (45°) */
      naCarreau(c,300,330,270,45,{u:borne01((T-tPose)/.7),coins:T>=hCarre});
      if(T<hes){
        if(T>=tLos){ ecrire(c,'Un losange !',NA_X,330,64*zoom(T,tLos,.4),CRAIE.jaune); }
        else if(T>=tCotes){ ecrire(c,'4 côtés,',NA_X,260,60*zoom(T,tCotes,.4),QD_COTE); ecrire(c,'même codage',NA_X,340,60,QD_COTE); }
        else if(T>=tPose){ ecrire(c,'Posé',NA_X,260,62,CRAIE.blanc); ecrire(c,'sur la pointe',NA_X,340,62,CRAIE.blanc); }
        tab.maj(); return; }
      if(T<q){ /* il hésite : un petit carré dans chaque coin */
        if(T>=hCarre){ const P=qdCarre(300,330,270,45); P.forEach(([x,y])=>cercle(c,x+(300-x)*.12,y+(330-y)*.12,42,CRAIE.jaune,borne01((T-hCarre)/.3))); }
        ecrire(c,'Euh…',NA_X,220,62,CRAIE.blanc);
        if(T>=hDroits){ ecrire(c,'4 angles',NA_X,320,62*zoom(T,hDroits,.4),CRAIE.ok); ecrire(c,'droits !',NA_X,395,62,CRAIE.ok); }
        tab.maj(); return; }
      /* la réponse : 4 côtés égaux + 4 angles droits = un carré, même sur la pointe */
      if(T>=finR){ ecrire(c,'C’est',NA_X,230,62*zoom(T,finR,.4),CRAIE.ok); ecrire(c,'un carré !',NA_X,305,62,CRAIE.ok);
        if(T>=rPose){ ecrire(c,'même posé',NA_X,410,54*zoom(T,rPose,.4),CRAIE.blanc); ecrire(c,'sur la pointe',NA_X,475,54,CRAIE.blanc); } }
      tab.maj(); return; }
    /* ouf : il le redresse… puis le range avec les carrés */
    const u=borne01((T-oRedr)/1.2), deg=45*(1-u*u*(3-2*u));
    const v=borne01((T-oRange)/1.1), w=v*v*(3-2*v);
    /* FIGURE (05/12) : la boîte « Les carrés » agrandie (600 → 960, 290 → 580), les carreaux du bas réduits (côté 50) :
       carreaux et codages restent DANS le cadre, et le grand carreau rangé ne touche plus les petits */
    if(T>=oRange){ c.strokeStyle='#c0803f'; c.lineWidth=6; c.globalAlpha=w; c.strokeRect(600,290,360,290); c.globalAlpha=1;
      ecrire(c,'Les carrés',780,245,50*zoom(T,oRange,.4),CRAIE.ok);
      naCarreau(c,665,515,50,0,{u:w,coins:true,nom:'nature rangé 1'}); naCarreau(c,895,515,50,0,{u:w,coins:true,nom:'nature rangé 2'}); }
    naCarreau(c,300+(780-300)*w,330+(385-330)*w,270+(100-270)*w,deg,{coins:true});
    if(T>=oBien&&T<oRange){ ecrire(c,'C’est bien',NA_X,260,62*zoom(T,oBien,.4),CRAIE.ok); ecrire(c,'un carré !',NA_X,335,62,CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-hesiter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Regarde ce carreau')),
    ...suiteDe(hes,60,62,[a0('posé sur la pointe !')],[a0('Ses 4 côtés ont le même codage.')],[a0('Penché comme ça,'),a0('c’est un losange !')]),
    ...suiteDe(q,60,62,[a1('Euh… il y a aussi un petit carré'),a1('dans chaque coin.')],[a1('Ce sont des angles droits !')])
  ];
  qd('Question !');
  const phraseQ=[qd('4 côtés égaux et 4 angles droits,'),qd('même penché.'),qd('Qu’est-ce que c’est ?')];
  const tq=k=>mq(k)-q;
  const choix=[['un losange seulement',tq(13),tq(16)],['un carré',tq(17),tq(19)],['un rectangle seulement',tq(20),tq(23)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('4'); const rep=[dr('4 côtés égaux'),dr('et 4 angles droits :')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('c’est un carré,'),dr('même posé sur la pointe.')]),
    ...suiteDe(com,60,62,[a3('Je le redresse…')],[a3('C’est bien un carré !')],[a3('Je le range avec les carrés.')]),
    ...suiteDe(f,60,60,[a4('À toi : un quadrilatère a 4 angles droits,'),a4('mais pas 4 côtés égaux.')],[a4('Comment s’appelle-t-il ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<polygon points="120,225 220,125 120,25 20,125" fill="#74c0fc" fill-opacity=".3" stroke="#74c0fc" stroke-width="6"/>`+
    `<polyline points="106,211 120,197 134,211" fill="none" stroke="#f8f9fa" stroke-width="5"/><polyline points="106,39 120,53 134,39" fill="none" stroke="#f8f9fa" stroke-width="5"/>`+
    `<polyline points="34,111 48,125 34,139" fill="none" stroke="#f8f9fa" stroke-width="5"/><polyline points="206,111 192,125 206,139" fill="none" stroke="#f8f9fa" stroke-width="5"/>`+
    `<text x="272" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Penché…<br>losange ou carré ?'+PARI,mini);
  return { clips,FIN,titre:'Le carreau sur la pointe',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,hes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinQd(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<hes){ T<tPenche?g.montre():g.fier(); }
      else if(T<q){ T<hDroits?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oBien?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
