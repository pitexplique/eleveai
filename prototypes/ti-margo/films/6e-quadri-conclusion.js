/* ============================================================
   Série Quadrilatères 6e — ÉPISODE 07 : DEUX ANGLES DROITS, ÇA SUFFIT ? Outils : films/6e-commun.js + 6e-quadri.js.
   Ti Margo contrôle un carreau : 2 angles droits codés, « c'est un rectangle, c'est sûr ». Puis il dessine un
   carreau avec 2 angles droits dont les deux autres coins ne sont PAS droits (B : il en faut 4). Il sort son
   équerre : les 4 coins sont droits, il peut conclure. Commentaire : 4 côtés égaux, forcément un carré ?
   ⛔⛔ Le dessin ne contredit jamais la réponse : le trapèze rectangle a VISIBLEMENT deux coins non droits.
   ============================================================ */
const CO_X=528;
const CO_R=qdRect(528,450,420,260);                          /* le carreau rectangle : A bas-gauche, B, C, D */
const CO_T=[[318,600],[738,600],[600,320],[318,320]];       /* trapèze rectangle : droits en A (0) et D (3) seulement */

function coNonDroit(c,i,pts,coul=CRAIE.faux){ const [dx,dy]=qdDehors(pts,i), x=pts[i][0]-dx*56, y=pts[i][1]-dy*56, s=17;
  segCraie(c,x-s,y-s,x+s,y+s,1,coul,7); segCraie(c,x-s,y+s,x+s,y-s,1,coul,7); }
function coEquerre(c,pts,i){ const n=pts.length, [x,y]=pts[i], [x1,y1]=pts[(i+1)%n], [x0,y0]=pts[(i+n-1)%n];
  qdEquerre(c,x,y,x1-x,y1-y,x0-x,y0-y,140); }

FILMS['conclusion']=function(outils){
  const DUR={'00-accroche':7.03,'01-douter':5.82,'02-question':17.41,'02b-reponse':8.71,'03-ouf':7.53,'04-commentaire':8.79,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-douter':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  qdVerifier(CO_R,[0,1,2,3],[],'conclusion rectangle'); qdVerifier(CO_T,[0,3],[],'conclusion trapèze');

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortQd();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-douter',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tCarreau=m0(1), tDroits=m0(5), tCodes=m0(9), tRect=m0(13);
  const dDess=m1(2), dAutres=m1(12), dPas=m1(16);
  const tB=mr(1), rAvec=mr(10);
  const oEq=m3(3), oDroits=m3(8), oConcl=m3(12), oRect=m3(13);
  const cCotes=m4(5), cCarre=m4(11), tRep=m4(12);
  const finTitre=m0(2)-.08, finR=rAvec-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 4 côtés égaux, forcément un carré ? */
      const L=qdLosange(528,440,230,150); qdFigure(c,L,{noms:'',cotes:[1,1,1,1],op:.3,nom:'conclusion défi'});
      if(T>=cCarre) ecrire(c,'un carré ?',CO_X,680,58*zoom(T,cCarre,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<tes){ /* le carreau qui a l'air d'un rectangle, 2 coins seulement codés */
      if(T>=tCarreau){ c.globalAlpha=borne01((T-tCarreau)/.5); polyCraie(c,CO_R,QD_FIG,.3); c.globalAlpha=1; }
      if(T>=tDroits) qdCoins(c,CO_R,[0,1],32);
      if(T>=tRect) ecrire(c,'Rectangle, c’est sûr ?',CO_X,110,56*zoom(T,tRect,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T<q){ /* il dessine un carreau avec 2 angles droits… et deux coins pas droits */
      const u=borne01((T-dDess)/1.2); if(T>=dDess){ qdTrace(c,CO_T,u); if(u>=1) qdCoins(c,CO_T,[0,3],32); }
      if(T>=dPas){ coNonDroit(c,1,CO_T); coNonDroit(c,2,CO_T); ecrire(c,'Pas droits !',CO_X,110,58*zoom(T,dPas,.4),CRAIE.faux); }
      else if(T>=dAutres) ecrire(c,'et les deux autres ?',CO_X,110,56,CRAIE.blanc);
      tab.maj(); return; }
    if(T<ouf){ /* après la réponse : 2 angles droits ne suffisent pas */
      if(T>=finR){ polyCraie(c,CO_T,QD_FIG,.3); qdCoins(c,CO_T,[0,3],32); coNonDroit(c,1,CO_T); coNonDroit(c,2,CO_T);
        ecrire(c,'2 angles droits :',CO_X,95,54*zoom(T,finR,.4),CRAIE.faux); ecrire(c,'pas forcément un rectangle',CO_X,165,50,CRAIE.faux); }
      tab.maj(); return; }
    /* ouf : l'équerre vérifie les 4 coins du carreau */
    polyCraie(c,CO_R,QD_FIG,.3);
    const pas=(oDroits-oEq)/4, n=T<oEq?0:Math.min(4,Math.floor((T-oEq)/pas)+1);
    if(n) qdCoins(c,CO_R,[0,1,2,3].slice(0,T>=oDroits?4:n-1),32);
    if(T>=oEq&&T<oDroits+.6) coEquerre(c,CO_R,Math.min(3,n-1));
    if(T>=oRect) ecrire(c,'Rectangle !',CO_X,110,64*zoom(T,oRect,.4),CRAIE.ok);
    else if(T>=oConcl) ecrire(c,'Je peux conclure…',CO_X,110,56,CRAIE.blanc);
    else if(T>=oDroits) ecrire(c,'4 coins droits',CO_X,110,58,CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-douter'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon carreau')),
    ...suiteDe(tes,60,62,[a0('a 2 angles droits,'),a0('je les vois codés !')],[a0('Alors c’est un rectangle,'),a0('c’est sûr.')]),
    ...suiteDe(q,60,62,[a1('Hum… je dessine un carreau'),a1('avec 2 angles droits…')],[a1('et les deux autres coins'),a1('ne sont pas droits !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Un quadrilatère a'),qd('2 angles droits codés.'),qd('Est-ce forcément un rectangle ?')];
  const tq=k=>mq(k)-q;
  const choix=[['oui, toujours',tq(13),tq(15)],['non, il en faut 4',tq(16),tq(21)],['oui, s’il est grand',tq(22),tq(26)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Il'); const rep=[dr('Il faut 4 angles droits'),dr('pour être sûr.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Avec 2, ce n’est pas'),dr('forcément un rectangle.')]),
    ...suiteDe(com,60,62,[a3('Je sors mon équerre :'),a3('les 4 coins sont droits.')],[a3('Maintenant, je peux conclure :'),a3('rectangle !')]),
    ...suiteDe(f,60,60,[a4('À toi : un quadrilatère'),a4('a 4 côtés égaux.')],[a4('Est-ce forcément un carré ?'),a4('Réponds oui ou non en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<polygon points="40,210 200,210 150,50 40,50" fill="#74c0fc" fill-opacity=".3" stroke="#74c0fc" stroke-width="6"/>`+
    `<polyline points="40,182 68,182 68,210" fill="none" stroke="#f8f9fa" stroke-width="5"/><polyline points="40,78 68,78 68,50" fill="none" stroke="#f8f9fa" stroke-width="5"/>`+
    `<text x="268" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'2 angles droits…<br>un rectangle ?'+PARI,mini);
  return { clips,FIN,titre:'Deux angles droits, ça suffit ?',ceinture:0,finTitre,groupes,finClip:'05-abonne',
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
      else if(T<tes){ T<tRect?g.montre():g.fier(); }
      else if(T<q){ T<dAutres?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oRect?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
