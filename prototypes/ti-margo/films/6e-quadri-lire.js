/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 05 : LE PLAN DE LA PORTE. Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo lit le plan d'une porte : un trait sur le côté du haut, deux traits sur le côté gauche… et croit que
   tous les côtés sont égaux. Un trait, deux traits : pas le même codage (B : on ne peut pas dire qu'ils sont égaux).
   Il mesure : 80 cm en haut, 200 cm à gauche, une vraie porte rectangulaire. Commentaire : combien d'angles droits ?
   ⛔⛔ Le dessin ne contredit jamais la réponse : la porte est VISIBLEMENT haute et étroite.
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le texte EN HAUT (centré), la porte dessous */
const LI_X=770;                                 /* le texte à DROITE, la porte à gauche (plus grande) */
const LI_P=qdRect(330,385,240,460);           /* A bas-gauche, B bas-droite, C haut-droite, D haut-gauche */
const LI_COTES=[0,0,1,2];                      /* [CD] (le haut) : 1 trait ; [DA] (la gauche) : 2 traits */

function liPorte(c,op=.55){ polyCraie(c,LI_P,'#c0803f',op,7);
  const [bx,by]=LI_P[1], [cx,cy]=LI_P[2]; c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(bx-36,(by+cy)/2,14,0,7); c.fill(); }
function liCode(c,i,n,brille=false){ const [x1,y1]=LI_P[i], [x2,y2]=LI_P[(i+1)%4];
  if(brille) segCraie(c,x1,y1,x2,y2,1,n===2?QD_COTE2:QD_COTE,11); codageCraie(c,x1,y1,x2,y2,n,n===2?QD_COTE2:QD_COTE,28); }

FILMS['lire']=function(outils){
  const DUR={'00-accroche':9.9,'01-compter':5.02,'02-question':17.92,'02b-reponse':9.56,'03-ouf':8.12,'04-commentaire':5.96,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-compter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  qdVerifier(LI_P,[0,1,2,3],LI_COTES,'lire porte');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-compter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tPlan=m0(3), tUn=m0(6), tDeux=m0(13), tTous=m0(19);
  const cUn=m1(1), cDeux=m1(3), cPas=m1(5);
  const tB=mr(1), rMeme=mr(2), rAvec=mr(10);
  const o80=m3(2), o200=m3(6), oVraie=m3(11);
  const cCombien=m4(2), tRep=m4(8);
  const finTitre=tPlan-.08, finR=rAvec-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un rectangle, ses coins à compter */
      const R=qdRect(528,440,460,260); polyCraie(c,R,QD_FIG,.3,7);
      R.forEach(([x,y])=>{ const dx=x<528?1:-1, dy=y<440?1:-1; etiqCraie(c,'?',x+dx*48,y+dy*46,54,CRAIE.jaune); });
      if(T>=cCombien){ ecrire(c,'Combien d’angles droits',528,120,54*zoom(T,cCombien,.4),CRAIE.blanc); ecrire(c,'a un rectangle ?',528,195,54,CRAIE.blanc); }
      tab.maj(); return; }
    if(T>=tPlan){ const u=borne01((T-tPlan)/.7); c.globalAlpha=u; liPorte(c); c.globalAlpha=1; }
    if(T<q){ /* il lit le plan, croit tout égal, puis compte les traits */
      if(T>=tUn) liCode(c,2,1,T<tDeux);
      if(T>=tDeux) liCode(c,3,2,T<tTous);
      if(T>=tTous&&T<tes){ ecrire(c,'Tous égaux,',LI_X,300,62*zoom(T,tTous,.4),CRAIE.jaune); ecrire(c,'facile ?',LI_X,385,62,CRAIE.jaune); }
      if(T<tTous&&T>=tPlan){ ecrire(c,'Le plan',LI_X,300,60,CRAIE.blanc); ecrire(c,'de la porte',LI_X,380,60,CRAIE.blanc); }
      if(T>=tes){ const [ax,ay]=LI_P[2], [bx,by]=LI_P[3], [dx,dy]=LI_P[0];
        if(T>=cUn) cercle(c,(ax+bx)/2,(ay+by)/2,58,QD_COTE,borne01((T-cUn)/.3));
        if(T>=cDeux) cercle(c,(bx+dx)/2,(by+dy)/2,58,QD_COTE2,borne01((T-cDeux)/.3));
        if(T>=cPas){ ecrire(c,'1 trait',LI_X,260,66*zoom(T,cPas,.4),CRAIE.faux); ecrire(c,'≠',LI_X,345,66,CRAIE.faux); ecrire(c,'2 traits',LI_X,430,66,CRAIE.faux); }
        else ecrire(c,'Hum…',LI_X,340,66,CRAIE.blanc); }
      tab.maj(); return; }
    liCode(c,2,1); liCode(c,3,2);
    if(T<ouf){ /* la réponse : deux codages différents, on ne peut pas dire */
      if(T>=finR){ const z=zoom(T,finR,.4); ecrire(c,'Codages',LI_X,200,56*z,CRAIE.faux); ecrire(c,'différents :',LI_X,270,56*z,CRAIE.faux); ecrire(c,'pas forcément',LI_X,380,56,CRAIE.faux); ecrire(c,'égaux !',LI_X,450,56,CRAIE.faux); }
      tab.maj(); return; }
    /* ouf : il mesure, la porte est rectangulaire */
    if(T>=o80) qdLongueur(c,LI_P,2,'80 cm',48,QD_COTE,30);
    if(T>=o200) qdLongueur(c,LI_P,3,'200 cm',48,QD_COTE2,30);
    if(T>=oVraie){ qdCoins(c,LI_P,[0,1,2,3],32); ecrire(c,'Une vraie porte',LI_X,300,54*zoom(T,oVraie,.4),CRAIE.ok); ecrire(c,'rectangulaire !',LI_X,375,54,CRAIE.ok); }
    else ecrire(c,'Je mesure…',LI_X,340,60,CRAIE.blanc);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-compter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je lis')),
    ...suiteDe(tes,60,62,[a0('le plan d’une porte !')],[a0('Un trait sur le côté du haut,'),a0('deux traits sur le côté gauche.')],[a0('Tous ses côtés sont égaux,'),a0('facile !')]),
    ...suiteDe(q,60,62,[a1('Hum… un trait, deux traits…')],[a1('Ce n’est pas le même codage.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Un côté a un trait,'),qd('l’autre en a deux.'),qd('Que dit le codage ?')];
  const tq=k=>mq(k)-q;
  const choix=[['les deux côtés sont égaux',tq(14),tq(19)],['on ne peut pas dire qu’ils sont égaux',tq(20),tq(28)],['les deux côtés sont parallèles',tq(29),tq(34)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Le'); const rep=[dr('Le même codage veut dire'),dr('la même longueur.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Avec deux codages différents,'),dr('on ne peut pas dire qu’ils sont égaux.')]),
    ...suiteDe(com,60,62,[a3('Je mesure : 80 centimètres en haut,'),a3('200 centimètres à gauche.')],[a3('Une vraie porte rectangulaire !')]),
    ...suiteDe(f,60,60,[a4('À toi : combien d’angles droits'),a4('a un rectangle ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="120" y="32" width="90" height="190" fill="#c0803f" fill-opacity=".6" stroke="#c0803f" stroke-width="6"/>`+
    `<line x1="165" y1="20" x2="165" y2="44" stroke="#8ce99a" stroke-width="6"/>`+
    `<line x1="108" y1="120" x2="132" y2="120" stroke="#ffd43b" stroke-width="6"/><line x1="108" y1="132" x2="132" y2="132" stroke="#ffd43b" stroke-width="6"/>`+
    `<text x="270" y="150" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'1 trait, 2 traits…<br>côtés égaux ?'+PARI,mini);
  return { clips,FIN,titre:'Le plan de la porte',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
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
      else if(T<tes){ T<tTous?g.montre():g.fier(); }
      else if(T<q){ T<cPas?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oVraie?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
