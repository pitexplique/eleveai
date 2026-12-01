/* ============================================================
   Série Distances 6e — ÉPISODE 01 : LA CARTE AU TRÉSOR. Outils : films/6e-commun.js + 6e-distance.js.
   La carte dit « la droite (AB) = 10 pas ». Ti Margo marche sur la droite : 10, 20, 100 pas… elle ne s'arrête jamais.
   Question : pour dire 10 pas entre A et B, on écrit AB, sans rien autour (C). Une droite n'a pas de longueur.
   Il marche 10 pas tout droit de A à B : le trésor ! Commentaire : M milieu de [AB], AB = 10 pas, AM = ?
   ============================================================ */
/* L'ardoise fait 1056 × 720 ; Ti Margo cache le bas du milieu. 10 pas = DF_S px. */
const DF_XA=150, DF_Y=350, DF_S=320, DF_XB=DF_XA+DF_S;

FILMS['definition']=function(outils){
  const DUR={'00-accroche':5.97,'01-chercher':7.64,'02-question':16.0,'02b-reponse':9.39,'03-ouf':5.0,'04-commentaire':8.61,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'02-question':3.3,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cha,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortDS();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#cA span,#cB span,#cC span{white-space:nowrap;}'; document.head.append(css); }

  /* « 10 pas » a deux marques (le nombre, puis le mot) : on prend les mots par leur rang (marque) */
  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-chercher',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k);
  const tIl=m0(5), tDroite0=m0(9), tA0=m0(10), tB0=m0(11), tEg0=m0(12), t10=m0(13), t10p=m0(14);
  const tDroite1=m1(5), p10=m1(6), p20=m1(8), p100=m1(10), p100p=m1(11), tElle=m1(12), tJamais=m1(15);
  const tC=mr(1), rUne=mr(10), rDroite=mr(11), rNa=mr(12), rLong=mr(15), rFinit=mr(18), rJamais=mr(19);
  const o10=m3(0), oDroit=m3(3), oB=m3(7), oTresor=m3(11);
  const cM=m4(2), cMil=m4(5), cAB=m4(10), c10=m4(13), c10p=m4(14), cAM=m4(17), tRep=m4(19);
  const finTitre=tIl-.08, finR=rUne-.08;
  const XM=DF_XA+DF_S/2;

  function dessiner(T){ const c=tab.c; tab.effacer(); const W=tab.W, H=tab.H;
    if(T>=com){ /* le commentaire : [AB] = 10 pas, M au milieu, AM = ? */
      const xa=150, xb=906, y=290;
      dsSeg(c,xa,y,xb,y,1,DS_SEG,12,true); dsPoint(c,xa,y,'A'); dsPoint(c,xb,y,'B');
      if(T>=cM) dsPoint(c,(xa+xb)/2,y,'M',CRAIE.jaune,zoom(T,cM,.4));
      if(T>=cMil){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; for(const x of [(xa*3+xb)/4,(xa+3*xb)/4]){ c.beginPath(); c.moveTo(x-8,y-22); c.lineTo(x+8,y+22); c.stroke(); } }
      if(T>=c10) dsAcc(c,xa,xb,y+110,T>=c10p?'10 pas':'10',DS_LONG,true,72);
      if(T>=cAM) dsAcc(c,xa,(xa+xb)/2,y-50,'AM = ?',CRAIE.jaune,false,76,(T-cAM)/.3);
      tab.maj(); return; }
    if(T>=ouf){ /* 10 pas tout droit, de A à B… le trésor */
      dsCarte(c,W,H); dsPoint(c,DF_XA,DF_Y,'A',DS_BRUN); dsPoint(c,DF_XB,DF_Y,'B',DS_BRUN);
      const u=(T-o10)/(oB-o10); dsSeg(c,DF_XA,DF_Y,DF_XB,DF_Y,u,'#e8590c',14);
      dsPas(c,DF_XA,DF_XB,DF_Y-60,Math.max(0,Math.min(10,Math.floor(u*10+.0001))));
      if(T>=o10) ecrire(c,'10 pas',XM,DF_Y+150,72,DS_BRUN);
      if(T>=oDroit) ecrire(c,'tout droit !',W/2,130,80*zoom(T,oDroit,.4),'#2b8a3e');
      if(T>=oTresor) dsCoffre(c,DF_XB+190,DF_Y+70,zoom(T,oTresor,.5),1.6);
      tab.maj(); return; }
    if(T>=finR&&T<ouf){ /* la réponse : une droite n'a pas de longueur, elle ne finit jamais */
      const y=360; dsDroite(c,y,40,W-40,T>=rUne?(T-rUne)/.6:0);
      dsPoint(c,DF_XA+60,y,'A'); dsPoint(c,DF_XB+120,y,'B');
      if(T>=rDroite) ecrire(c,'(AB)',W/2,120,124*zoom(T,rDroite,.4),DS_DROITE);
      if(T>=rNa){ dsProg(c,[[rNa,'pas de'],[rLong,'pas de longueur']],T,W/2,235,80,CRAIE.faux); }
      if(T>=rFinit) dsProg(c,[[rFinit,'elle ne finit'],[rJamais,'elle ne finit jamais !']],T,W/2,560,70,DS_DROITE);
      tab.maj(); return; }
    /* la carte au trésor, puis Ti Margo qui marche sur la droite */
    dsCarte(c,W,H,T<cha);
    if(T>=tA0) dsPoint(c,DF_XA,DF_Y,'A',DS_BRUN,zoom(T,tA0,.4));
    if(T>=tB0) dsPoint(c,DF_XB,DF_Y,'B',DS_BRUN,zoom(T,tB0,.4));
    if(T>=tDroite0) dsProg(c,[[tDroite0,'la droite'],[tA0,'la droite (A'],[tB0,'la droite (AB)'],[tEg0,'la droite (AB) ='],[t10,'la droite (AB) = 10'],[t10p,'la droite (AB) = 10 pas']],T,W/2,120,76,DS_BRUN);
    if(T>=cha){
      dsDroite(c,DF_Y,40,W-40,(T-tDroite1)/.5,'#1971c2',8,T>=tElle);
      dsPoint(c,DF_XA,DF_Y,'A',DS_BRUN); dsPoint(c,DF_XB,DF_Y,'B',DS_BRUN);
      /* le marcheur : un point orange qui avance de A vers la droite (10 pas en B, 20 pas en 2 × AB, 100 pas : hors de la carte) */
      let x=DF_XA; if(T>=tDroite1) x=DF_XA+DF_S*Math.min(1,(T-tDroite1)/(p10-tDroite1));
      if(T>=p10) x=DF_XB+DF_S*Math.min(1,(T-p10)/(p20-p10));
      if(T>=p20) x=DF_XA+2*DF_S+(W-60-DF_XA-2*DF_S)*Math.min(1,(T-p20)/(p100-p20));
      if(T>=tDroite1){ c.fillStyle='#e8590c'; c.beginPath(); c.arc(x,DF_Y-44,26,0,7); c.fill(); }
      [[p10,'10 pas',DF_XB,DF_Y+150],[p20,'20 pas',DF_XA+2*DF_S,DF_Y+150],[p100,'100 pas',W-190,DF_Y-130]].forEach(([t,s,xx,yy],k)=>{ if(T>=t) ecrire(c,k===2&&T<p100p?'100':s,xx,yy,66*zoom(T,t,.4),'#c92a2a'); });
      if(T>=tJamais) ecrire(c,'sans fin ?!',W/2-170,DF_Y-130,70*zoom(T,tJamais,.4),'#1971c2');
    }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-chercher'), a3=dit('03-ouf'), qd=dit('02-question');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('J’ai une carte au trésor !')),
    ...suiteDe(cha,60,62,[a0('Il est écrit :'),dsP(m0,'la droite (AB) = 10 pas.',[8,9,10,12,13,14])]),
    ...suiteDe(q,60,62,[a1('Alors je marche sur la droite…')],[dsP(m1,'10 pas, 20 pas, 100 pas…',[6,7,8,9,10,11])],[a1.jusque('Elle')('Elle ne s’arrête jamais !')]),
    ...suiteDe(ouf,60,62,[dsP(mr,'Une droite n’a pas de longueur :',[10,11,12,13,14,15,15])],[dsP(mr,'elle ne finit jamais !',[16,17,18,19])]),
    ...suiteDe(com,60,62,[a3('10 pas tout droit,'),dsP(m3,'de A à B…',[4,5,6,7])],[a3.jusque('Et')('Et voilà le trésor !')]),
    ...suiteDe(f,60,60,[dsP(m4,'À toi : M est le milieu de [AB],',[0,1,1,2,3,4,5,6,7]),dsP(m4,'et AB = 10 pas.',[9,10,12,13,14])],
      [dsP(m4,'Combien vaut AM ?',[15,16,17,18,18])],[dsP(m4,'Réponds en commentaire !',[19,20,21,21])])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour dire 10 pas'),qd('entre A et B,'),qd('que faut-il écrire ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=dsP(mr,'AB = la longueur',[2,7,8,9]);
  const tq=k=>mq(k)-q;
  const choix=[['(AB) = 10 pas',tq(12),tq(13)],['[AB] = 10 pas',tq(16),tq(17)],['AB = 10 pas',tq(20),tq(21)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="${DS_PAPIER}" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="24" y1="150" x2="306" y2="150" stroke="#1971c2" stroke-width="6"/><path d="M14 150 L32 140 L32 160 Z M316 150 L298 140 L298 160 Z" fill="#1971c2"/>`+
    [[95,'A'],[205,'B']].map(([x,n])=>`<path d="M${x-12} 138 L${x+12} 162 M${x-12} 162 L${x+12} 138" stroke="${DS_BRUN}" stroke-width="6" stroke-linecap="round"/><text x="${x}" y="200" font-family="Segoe UI" font-weight="800" font-size="40" fill="${DS_BRUN}" text-anchor="middle">${n}</text>`).join('')+
    `<text x="165" y="80" font-family="Segoe UI" font-weight="800" font-size="44" fill="${DS_BRUN}" text-anchor="middle">(AB) = 10 pas</text></svg>`;
  poserMiniature(outils,acc+1,'La droite (AB)<br>mesure 10 pas ?',mini);
  return { clips,FIN,titre:'La carte au trésor',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cha,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<cha) g.ouvre();
      else if(T<q){ T<tElle?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oTresor?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
