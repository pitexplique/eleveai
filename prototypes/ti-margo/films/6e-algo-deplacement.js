/* ============================================================
   Série Algorithmique 6e — SHORT 02 : TOURNER, CE N'EST PAS AVANCER. Outils : films/6e-commun.js + 6e-algo.js.
   Le robot de Ti Margo regarde vers le nord. « Tourner à droite de 90° » : Ti Margo croit qu'il va avancer de 90 cases…
   Le bloc s'allume, le robot PIVOTE sur sa case (vers l'est) sans bouger. Question (B : il pivote d'un quart de tour,
   sur place). Ouf : « avancer de 2 cases », le colis part vers l'est. Commentaire : est + demi-tour → ?
   Le dessin en haut, rien d'important sous y ≈ 600 entre x 290 et 760 (la tête de Ti Margo).
   ============================================================ */
FILMS['deplacement']=function(outils){
  const DUR={'00-accroche':9.875,'01-attendre':4.31,'02-question':17.515,'02b-reponse':6.965,'03-ouf':6.4,'04-commentaire':8.775,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-attendre':.6,'02-question':3.3,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,att,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAg();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-attendre',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tRobot=m0(1), tNord=m0(5), tBloc=m0(9), t90=m0(15);
  const aPiv=m1(1), aBouge=m1(6);
  const tB=mr(1);
  const oBloc=m3(3), oZou=m3(7), oEst=m3(13);
  const cEst=m4(6), cDemi=m4(7), cOu=m4(11), tRep=m4(14);
  const finTitre=m0(6)-.08, finR=fin('02b-reponse')+.3;
  const G=agGrille(30,255,4,3,110), ROSE=[830,440], PX=150, PW=760;   /* les blocs en GRAND en haut, la grille à gauche, la rose à droite */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : vers l'est, un demi-tour… vers où ? */
      agSol(c,G); const [X,Y]=G.centre(1,1); agRobot(c,X,Y,90,90,{colis:false});
      if(T>=cDemi) agArcTour(c,X,Y,98,90,180,borne01((T-cDemi)/1),CRAIE.jaune,7);
      agRose(c,ROSE[0],ROSE[1],60,{actif:T>=cEst?'E':'',d:90});
      if(T>=cDemi) ecrire(c,'demi-tour',770,245,52*zoom(T,cDemi,.4),CRAIE.jaune);
      if(T>=cOu) etiqCraie(c,'Vers où ?',850,600,52*zoom(T,cOu,.4),CRAIE.jaune);
      tab.maj(); return; }
    const vieux=T<finR;
    /* le robot : il pivote quand le bloc s'allume, puis (ouf) avance de 2 cases vers l'est */
    const ex=agExecuter({x:0,y:1,d:0},[{t:att+.05,du:1.2,rot:90},{t:T>=finR?oZou:1e9,du:1.2,av:2}],T);
    if(T>=tRobot) agSol(c,G,{op:borne01((T-tRobot)/.5)});
    if(T>=tRobot){ agTrace(c,ex.trace,p=>G.centre(p[0],p[1]),AG_TRACE,12); const [X,Y]=G.centre(ex.x,ex.y); agRobot(c,X,Y,ex.d,90,{colis:true}); }
    if(T>=tNord) agRose(c,ROSE[0],ROSE[1],60,{actif:T>=oEst?'E':T<att?'N':'',d:ex.d});
    const items=[{t:'tourner à droite de 90°',id:1}]; if(!vieux&&T>=oBloc) items.push({t:'avancer de 2 cases',id:2});
    if(T>=tBloc) agProgramme(c,PX,20,items,{w:PW,h:100,taille:46,
      lum:id=>id===1?agLumiere(T,att+.05,att+1.4):agLumiere(T,oZou,oZou+1.4),fait:id=>id===1?T>=att+1.4:T>=oZou+1.4});
    if(vieux&&T>=t90&&T<att){ const z=zoom(T,t90,.4); etiqCraie(c,'avancer de',800,200,46*z,CRAIE.jaune); etiqCraie(c,'90 cases ?',800,258,46*z,CRAIE.jaune); }
    if(vieux&&T>=att){ const [X,Y]=G.centre(0,1); if(T>=aPiv) agArcTour(c,X,Y,98,0,90,borne01((T-aPiv)/.8),CRAIE.jaune,7);
      if(T>=aBouge){ agCaseVue(c,G,0,1,CRAIE.ok,8); const z=zoom(T,aBouge,.4); ecrire(c,'Pas bougé',800,200,50*z,CRAIE.ok); ecrire(c,'de sa case !',800,260,50*z,CRAIE.ok); } }
    if(!vieux&&T>=oEst) ecrire(c,'vers l’est !',800,270,54*zoom(T,oEst,.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-attendre'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mon robot regarde vers le nord.')),
    ...suiteDe(att,60,62,[a0('Je lui dis : tourner à droite'),a0('de 90°.')],[a0('Il va avancer de 90 cases !')]),
    ...suiteDe(q,60,62,[a1('Hum… il a pivoté,')],[a1('mais il n’a pas bougé de sa case.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Que fait : tourner'),qd('à droite de 90° ?')];
  const tq=k=>mq(k)-q;
  const choix=[['il avance de 90 cases',tq(9),tq(14)],['il pivote d’un quart de tour, sur place',tq(15),tq(23)],['il recule d’une case',tq(24),tq(28)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Tourner'); const rep=[dr('Tourner change la direction.'),dr('Pour bouger, il faut avancer.')];
  groupes.push(
    ...suiteDe(com,60,62,[a3('Je lui ajoute : avancer de 2 cases.')],[a3('Et zou, le colis part vers l’est !')]),
    ...suiteDe(f,60,60,[a4('À toi : le robot regarde vers l’est'),a4('et fait un demi-tour.')],[a4('Vers où regarde-t-il ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="60" y="70" width="110" height="110" rx="18" fill="#ced4da" stroke="#495057" stroke-width="5"/><polygon points="115,30 140,70 90,70" fill="#ffd43b" stroke="#5c4400" stroke-width="4"/>`+
    `<path d="M200 70 A 70 70 0 0 1 225 160" fill="none" stroke="#ffd43b" stroke-width="8"/>`+
    `<text x="275" y="150" font-family="Segoe UI" font-weight="800" font-size="100" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Tourner de 90°…<br>il avance ?'+PARI,mini);
  agSansVide(groupes);
  return { clips,FIN,titre:'Tourner ou avancer ?',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,att,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAg(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<att){ T<t90?g.montre():g.fier(); }
      else if(T<q){ T<aBouge?g.reflechit():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<com){ T<oZou?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
