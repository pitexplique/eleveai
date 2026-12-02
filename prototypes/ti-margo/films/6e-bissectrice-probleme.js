/* ============================================================
   Série Bissectrice 6e — ÉPISODE 03 : L'ÉVENTAIL. Outils : films/6e-commun.js + 6e-bissectrice.js.
   La bissectrice de l'éventail fait 70° avec un bord… et Ti Margo DIVISE : « ouvert de 35° ».
   70°, c'est une moitié : on double, 70 + 70 = 140° (A). Commentaire : la moitié fait 45°, l'angle entier ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. L'éventail à gauche (sommet en bas), le texte à droite (x ≈ 860) */
const EV_X=330, EV_Y=640, EV_R=300, EV_D1=20, EV_D2=160, EV_XR=860;

/* L'éventail ouvert de d1 à d2 : des plis roses alternés, les baguettes, le manche */
function evEventail(c,d1,d2,R){ const n=10, pas=(d2-d1)/n;
  for(let k=0;k<n;k++){ c.fillStyle=k%2?'#fcc2d7':'#e64980'; c.beginPath(); c.moveTo(EV_X,EV_Y);
    c.arc(EV_X,EV_Y,R,-(d1+k*pas)*Math.PI/180,-(d1+(k+1)*pas)*Math.PI/180,true); c.closePath(); c.fill(); }
  c.strokeStyle='#862e9c'; c.lineWidth=3; for(let k=0;k<=n;k++){ const [x,y]=biPt(EV_X,EV_Y,d1+k*pas,R); c.beginPath(); c.moveTo(EV_X,EV_Y); c.lineTo(x,y); c.stroke(); }
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(EV_X,EV_Y,22,0,7); c.fill(); }

FILMS['probleme']=function(outils){
  const DUR={'00-accroche':10.00,'01-ouvrir':4.42,'02-question':18.71,'02b-reponse':11.65,'03-ouf':4.08,'04-commentaire':9.71,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-ouvrir':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,ouv,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortBi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-ouvrir',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tOuvre=m0(0), tBis=m0(4), t70=m0(6), tDonc=m0(11), t35=m0(16);
  const tParait=m1(4), tGrand=m1(7);
  const tA=mr(1), rMoitie=mr(6), rDouble=mr(11), r70=mr(12), rPlus=mr(13), r70b=mr(14), r140=mr(15);
  const oVent=m3(3);
  const c45=m4(7), cCombien=m4(12), tRep=m4(15);
  const rEntier=mr(7), finTitre=tBis-.08, finR=rEntier-.08;
  const u=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));
  const ouvert=T=>T<tBis?EV_D1+(EV_D2-EV_D1)*Math.max(.1,u(T,tOuvre,1.2)):EV_D2;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : une moitié de 45° */
      const X=300, Y=620; biDemi(c,X,Y,0,300,1,BI_COTE,10); biDemi(c,X,Y,90,300,1,BI_COTE,10); biSommet(c,X,Y);
      biDemi(c,X,Y,45,330,1,BI_BISSEC,9);
      if(T>=c45){ biSecteur(c,X,Y,0,45,150,BI_EGAL,.38); biCodage(c,X,Y,0,45,150); biEtiq(c,'45°',X,Y,0,45,230,56*zoom(T,c45,.4),BI_EGAL);
        ecrire(c,'Moitié :',EV_XR,130,64,CRAIE.gris); ecrire(c,'45°',EV_XR,235,100,BI_EGAL); }
      if(T>=cCombien){ const z=zoom(T,cCombien,.4); c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.arc(X,Y,290,0,-Math.PI/2,true); c.stroke(); biEtiq(c,'?',X,Y,67.5,67.5,338,60*z,CRAIE.jaune);  /* l'angle ENTIER : arc jaune, « ? » au-delà (relecture HD 02/12 : à 45°, il était sur la bissectrice) */
        ecrire(c,'L’angle',EV_XR,380,64*z,CRAIE.jaune); ecrire(c,'entier ?',EV_XR,460,64*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* l'éventail s'ouvre, sa bissectrice, 70° avec un bord… « donc 35° » */
      evEventail(c,EV_D1,ouvert(T),EV_R); biDemi(c,EV_X,EV_Y,EV_D1,EV_R,1,BI_COTE,8); biDemi(c,EV_X,EV_Y,ouvert(T),EV_R,1,BI_COTE,8);
      if(T>=tBis) biDemi(c,EV_X,EV_Y,90,EV_R+50,u(T,tBis,.6),BI_BISSEC,9);
      if(T>=t70){ biSecteur(c,EV_X,EV_Y,EV_D1,90,140,BI_EGAL,.5); biEtiq(c,'70°',EV_X,EV_Y,EV_D1,90,200,58*zoom(T,t70,.4),'#fff');
        ecrire(c,'Bord et',EV_XR,130,62,CRAIE.gris); ecrire(c,'bissectrice :',EV_XR,210,62,CRAIE.gris); ecrire(c,'70°',EV_XR,320,96,BI_EGAL); }
      if(T>=t35){ ecrire(c,'Ouvert :',EV_XR,450,62,CRAIE.gris); ecrire(c,'35° ?',EV_XR,560,90*zoom(T,t35,.4),CRAIE.faux); }
      if(T>=tParait){ /* 35°, ce serait ce petit coin-là : il est bien plus petit que l'éventail */
        c.save(); c.setLineDash([16,12]); c.strokeStyle=CRAIE.faux; c.lineWidth=7; const [ax,ay]=biPt(EV_X,EV_Y,EV_D1,EV_R+30), [bx,by]=biPt(EV_X,EV_Y,EV_D1+35,EV_R+30);
        c.beginPath(); c.moveTo(ax,ay); c.lineTo(EV_X,EV_Y); c.lineTo(bx,by); c.stroke(); c.restore(); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 70 + 70 = 140° */
      evEventail(c,EV_D1,EV_D2,EV_R); biDemi(c,EV_X,EV_Y,90,EV_R+50,1,BI_BISSEC,9);
      biSecteur(c,EV_X,EV_Y,EV_D1,90,140,BI_EGAL,.5); biEtiq(c,'70°',EV_X,EV_Y,EV_D1,90,200,54,'#fff');
      if(T>=rDouble){ biSecteur(c,EV_X,EV_Y,90,EV_D2,140,BI_EGAL,.5); biEtiq(c,'70°',EV_X,EV_Y,90,EV_D2,200,54,'#fff'); }
      /* (relecture HD 02/12) colonne recentrée (x = 800) et calcul en 54 : « 140° » n'est plus coupé par le bord droit */
      biProg(c,[[r70,'70'],[rPlus,'70 +'],[r70b,'70 + 70'],[r140,'70 + 70 = 140°']],T,800,190,54,CRAIE.ok);
      ecrire(c,'une moitié',800,320,62,BI_EGAL);
      if(T>=rDouble) ecrire(c,'on double !',800,430,64*zoom(T,rDouble,.4),CRAIE.jaune);
      tab.maj(); return; }
    /* ouf : l'éventail de 140°, et un bon petit vent */
    evEventail(c,EV_D1,EV_D2,EV_R); biSecteur(c,EV_X,EV_Y,EV_D1,EV_D2,110,BI_A1,.45); biEtiq(c,'140°',EV_X,EV_Y,EV_D1,EV_D2,180,60,'#fff');
    ecrire(c,'Ouvert :',EV_XR,150,62,CRAIE.gris); ecrire(c,'140°',EV_XR,270,100,CRAIE.ok);
    if(T>=oVent){ c.strokeStyle='#e7f5ff'; c.lineWidth=7; c.lineCap='round'; for(let k=0;k<3;k++){ const y=380+k*70, d=(T-oVent)*260%120;
      c.beginPath(); c.moveTo(EV_XR-150+d,y); c.bezierCurveTo(EV_XR-60+d,y-30,EV_XR+20+d,y+30,EV_XR+110+d,y); c.stroke(); } }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-ouvrir'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('J’ouvre mon éventail.')),
    ...suiteDe(ouv,60,62,[a0('Sa bissectrice fait 70 degrés'),a0('avec un bord.')],[a0('Donc l’éventail est ouvert'),a0('de 35 degrés !')]),
    ...suiteDe(q,60,62,[a1('35 degrés ?')],[a1('Il me paraît bien plus grand…')]),
    ...suiteDe(ouf,60,62,[PH(mr,'L’angle entier, c’est le double :',[7,8,9,10,11])],[PH(mr,'70 + 70 = 140 degrés.',[12,13,14,15,15,15])]),
    ...suiteDe(com,60,62,[PH(m3,'140 degrés…',[0,2])],[a3.saute(3)('Quel bon petit vent !')]),
    ...suiteDe(f,60,60,[a4('À toi : la bissectrice d’un angle'),a4('fait 45 degrés avec un côté.')],[a4('Combien mesure l’angle ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('La bissectrice fait 70°'),qd('avec un bord. De combien'),qd('l’éventail est-il ouvert ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('70'); const rep=[dr('70 degrés, c’est une moitié.')];
  const tq=k=>mq(k)-q;
  const choix=[['140°',tq(15),tq(17)],['35°',tq(19),tq(20)],['70°',tq(22),tq(23)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M120 220 L232 179 A120 120 0 0 0 8 179 Z" fill="#e64980"/><line x1="120" y1="220" x2="120" y2="80" stroke="${BI_BISSEC}" stroke-width="6"/>`+
    `<text x="272" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Bissectrice à 70° :<br>l’éventail fait ?'+PARI,mini);
  return { clips,FIN,titre:'L’éventail',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,ouv,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinBi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<ouv){ T<tDonc?g.montre():g.fier(); }
      else if(T<q){ T<tGrand?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oVent?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
