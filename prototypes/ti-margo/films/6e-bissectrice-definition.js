/* ============================================================
   Série Bissectrice 6e — ÉPISODE 01 : LA PART DE TARTE. Outils : films/6e-commun.js + 6e-bissectrice.js.
   Ti Margo partage une part de tarte de 80° avec son copain… et coupe 50° pour lui, 30° pour le copain.
   Deux parts égales : on coupe sur la BISSECTRICE, 80 ÷ 2 = 40° chacun (B). Commentaire : une part de 60° ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La part de tarte à gauche (sommet en bas à gauche), le texte à droite (x ≈ 860) */
const DF_X=90, DF_Y=640, DF_R=470, DF_D1=10, DF_D2=90, DF_XR=860;

/* Le copain, vu de face : bouche plate (« bizarrement ») ou sourire */
function dfCopain(c,x,y,sourit){ c.fillStyle='#e0ac69'; c.beginPath(); c.arc(x,y,58,0,7); c.fill();
  c.fillStyle='#3f2a14'; c.beginPath(); c.arc(x,y-20,60,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-20,y-4,7,0,7); c.arc(x+20,y-4,7,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath();
  if(sourit) c.arc(x,y+12,24,.15*Math.PI,.85*Math.PI); else { c.moveTo(x-20,y+26); c.lineTo(x+18,y+20); } c.stroke(); }

FILMS['definition']=function(outils){
  const DUR={'00-accroche':11.40,'01-couper':4.42,'02-question':19.89,'02b-reponse':8.04,'03-ouf':7.14,'04-commentaire':11.53,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-couper':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cou,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortBi();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-couper',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tTarte=m0(3), t80=m0(8), tPartage=m0(12), tCoupe=m0(17), t50=m0(18), t30=m0(22);
  const tJuste=m1(1), tBiz=m1(5);
  const tB=mr(1), rBis=mr(7), r80=mr(8), rDiv=mr(9), r2=mr(11), r40=mr(12);
  const oSourit=m3(5), oBonne=m3(8);
  const c60=m4(7), cBis=m4(14), cCombien=m4(15), tRep=m4(19);
  const finTitre=tPartage-.08, finR=r80-.08;
  const u=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));

  /* la part de tarte de 80° : les deux côtés, la pâte */
  function part(c,z=1){ biTarte(c,DF_X,DF_Y,DF_D1,DF_D2,DF_R*z); biDemi(c,DF_X,DF_Y,DF_D1,DF_R*z,1,BI_COTE,9); biDemi(c,DF_X,DF_Y,DF_D2,DF_R*z,1,BI_COTE,9); biSommet(c,DF_X,DF_Y); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : une part de 60°, coupée sur sa bissectrice */
      const d1=15, d2=75; biTarte(c,DF_X,DF_Y,d1,d2,DF_R); biDemi(c,DF_X,DF_Y,d1,DF_R,1,BI_COTE,9); biDemi(c,DF_X,DF_Y,d2,DF_R,1,BI_COTE,9); biSommet(c,DF_X,DF_Y);
      if(T>=c60){ biSecteur(c,DF_X,DF_Y,d1,d2,150,BI_A1,.3); ecrire(c,'Part :',DF_XR,130,64,CRAIE.gris); ecrire(c,'60°',DF_XR,235,100*zoom(T,c60,.4),BI_A1); }
      if(T>=cBis){ biDemi(c,DF_X,DF_Y,45,DF_R+30,u(T,cBis,.5),BI_BISSEC,10); }
      if(T>=cCombien){ const z=zoom(T,cCombien,.4); biEtiq(c,'?',DF_X,DF_Y,d1,45,245,70*z,CRAIE.jaune); biEtiq(c,'?',DF_X,DF_Y,45,d2,245,70*z,CRAIE.jaune);
        ecrire(c,'Chaque',DF_XR,380,64*z,CRAIE.jaune); ecrire(c,'morceau ?',DF_XR,460,64*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* la part, son angle de 80°, puis la coupe 50 / 30 */
      part(c,T<tTarte?.3+.7*u(T,acc,tTarte-acc):1);
      if(T>=t80&&T<tCoupe){ biSecteur(c,DF_X,DF_Y,DF_D1,DF_D2,150,BI_A1,.3); biEtiq(c,'80°',DF_X,DF_Y,DF_D1,DF_D2,240,62*zoom(T,t80,.4),BI_A1); }
      if(T>=t80){ ecrire(c,'Part :',DF_XR,130,64,CRAIE.gris); ecrire(c,'80°',DF_XR,235,100,BI_A1); }
      if(T>=tCoupe){ biDemi(c,DF_X,DF_Y,60,DF_R+30,u(T,tCoupe,.6),'#fff',10); }
      if(T>=t50){ biSecteur(c,DF_X,DF_Y,DF_D1,60,170,BI_A1,.35); biEtiq(c,'50°',DF_X,DF_Y,DF_D1,60,245,60*zoom(T,t50,.4),BI_A1);
        ecrire(c,'Moi : 50°',DF_XR,380,68*zoom(T,t50,.4),BI_A1); }
      if(T>=t30){ biSecteur(c,DF_X,DF_Y,60,DF_D2,130,BI_A2,.35); biEtiq(c,'30°',DF_X,DF_Y,60,DF_D2,262,52*zoom(T,t30,.4),BI_A2);  /* (relecture HD 02/12 : 250/60 touchait le bord bleu) */
        ecrire(c,'Lui : 30°',DF_XR,480,68*zoom(T,t30,.4),BI_A2); }
      if(T>=cou){ dfCopain(c,640,130,false); if(T>=tBiz) ecrire(c,'?',716,100,90*zoom(T,tBiz,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 80 ÷ 2 = 40, la coupe sur la bissectrice */
      part(c); biProg(c,[[r80,'80'],[rDiv,'80 ÷'],[r2,'80 ÷ 2'],[r40,'80 ÷ 2 = 40°']],T,DF_XR-10,190,64,CRAIE.ok);
      biDemi(c,DF_X,DF_Y,50,DF_R+30,u(T,r80,.6),BI_BISSEC,10);
      if(T>=r40){ const z=zoom(T,r40,.4); biSecteur(c,DF_X,DF_Y,DF_D1,50,160,BI_EGAL,.35); biSecteur(c,DF_X,DF_Y,50,DF_D2,160,BI_EGAL,.35);
        biCodage(c,DF_X,DF_Y,DF_D1,50,160); biCodage(c,DF_X,DF_Y,50,DF_D2,160); biEtiq(c,'40°',DF_X,DF_Y,DF_D1,50,240,58*z,BI_EGAL); biEtiq(c,'40°',DF_X,DF_Y,50,DF_D2,240,58*z,BI_EGAL);
        ecrire(c,'chacun',DF_XR,300,70*z,BI_EGAL); }
      tab.maj(); return; }
    /* ouf : deux parts égales, le copain sourit */
    part(c); biDemi(c,DF_X,DF_Y,50,DF_R+30,1,BI_BISSEC,10);
    biSecteur(c,DF_X,DF_Y,DF_D1,50,160,BI_EGAL,.35); biSecteur(c,DF_X,DF_Y,50,DF_D2,160,BI_EGAL,.35);
    biCodage(c,DF_X,DF_Y,DF_D1,50,160); biCodage(c,DF_X,DF_Y,50,DF_D2,160); biEtiq(c,'40°',DF_X,DF_Y,DF_D1,50,240,58,BI_EGAL); biEtiq(c,'40°',DF_X,DF_Y,50,DF_D2,240,58,BI_EGAL);
    ecrire(c,'Moi : 40°',DF_XR,190,68,BI_EGAL); ecrire(c,'Lui : 40°',DF_XR,290,68,BI_EGAL);
    dfCopain(c,640,130,T>=oSourit);
    if(T>=oBonne){ coche(c,DF_XR-70,400,.6); ecrire(c,'Égal !',DF_XR,560,74*zoom(T,oBonne,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-couper'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Ma part de tarte fait un angle'),a0('de 80 degrés.')),
    ...suiteDe(cou,60,62,[a0('Je la partage avec mon copain.')],[a0('Je coupe : 50 degrés pour moi,'),a0('30 degrés pour lui.')]),
    ...suiteDe(q,60,62,[a1('C’est juste, non ?')],[a1('Il me regarde bizarrement…')]),
    ...suiteDe(ouf,60,62,[PH(mr,'80 ÷ 2 = 40 degrés chacun.',[8,9,11,11,12,13,14])]),
    ...suiteDe(com,60,62,[a3('40 degrés chacun…')],[a3('Mon copain sourit.')],[a3('Et la tarte est toujours'),a3('aussi bonne !')]),
    ...suiteDe(f,60,60,[a4('À toi : une part de tarte'),a4('fait 60 degrés.')],[a4('On la coupe sur sa bissectrice.')],[a4('Combien mesure chaque morceau ?')],[a4('Réponds en commentaire !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Pour partager l’angle de 80°'),qd('en deux parts égales,'),qd('combien faut-il pour chacun ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('Il'); const rep=[dr('Il faut couper sur la bissectrice.')];
  const tq=k=>mq(k)-q;
  const choix=[['50° et 30°',tq(16),tq(20)],['40° et 40°',tq(22),tq(26)],['80° chacun',tq(28),tq(30)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M40 215 L230 182 A193 193 0 0 0 40 22 Z" fill="#d9480f"/><path d="M40 215 L214 185 A177 177 0 0 0 40 38 Z" fill="#ffe8cc"/>`+
    `<line x1="40" y1="215" x2="140" y2="40" stroke="#ffffff" stroke-width="6"/>`+
    `<text x="270" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Part de 80° :<br>50° et 30°, juste ?'+PARI,mini);
  return { clips,FIN,titre:'La part de tarte',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cou,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinBi(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<cou){ T<tCoupe?g.montre():g.fier(); }
      else if(T<q){ T<tJuste?g.fier():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oSourit?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
