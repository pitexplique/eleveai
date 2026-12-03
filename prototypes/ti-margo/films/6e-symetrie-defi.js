/* ============================================================
   Série Symétrie 6e — ÉPISODE 06 : LE TOUR DU RECTANGLE. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo colle un carré de 2 cm contre l'axe ; avec son image, deux carrés : « 2 fois 8, 16 cm ! ».
   Il fait le tour avec son doigt : le côté du milieu, il ne passe pas dessus. Le rectangle fait 4 cm sur 2 cm :
   4 + 2 = 6, 2 × 6 = 12 cm (C). Le côté collé à l'axe est à l'intérieur. Commentaire : un point à 6 cm de l'axe ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le texte EN HAUT (centré), la figure dessous : l'axe à x = 528, 1 cm = 80 px */
const DE_XA=528, DE_CM=105, DE_Y=305, DE_XT=528;
const DE_A=2*DE_CM, DE_YB=DE_Y+DE_A, DE_X0=DE_XA-DE_A, DE_X1=DE_XA+DE_A;
/* le tour du grand rectangle, dans l'ordre du doigt (le côté du milieu n'en fait pas partie) */
const DE_TOUR=[[DE_X0,DE_Y],[DE_X1,DE_Y],[DE_X1,DE_YB],[DE_X0,DE_YB],[DE_X0,DE_Y]];

function deCarre(c,x,coul,op=.45){ polyCraie(c,[[x,DE_Y],[x+DE_A,DE_Y],[x+DE_A,DE_YB],[x,DE_YB]],coul,op,6); }
function deTour(c,u,coul=CRAIE.ok,lw=10){ /* le chemin du doigt jusqu'à la fraction u du tour (12 cm) */
  const L=[DE_A*2,DE_A,DE_A*2,DE_A]; let reste=u*L.reduce((a,b)=>a+b,0);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...DE_TOUR[0]); let p=DE_TOUR[0];
  for(let i=0;i<4&&reste>0;i++){ const q=DE_TOUR[i+1], k=Math.min(1,reste/L[i]); p=[DE_TOUR[i][0]+(q[0]-DE_TOUR[i][0])*k,DE_TOUR[i][1]+(q[1]-DE_TOUR[i][1])*k]; c.lineTo(...p); reste-=L[i]; }
  c.stroke(); return p; }
function deDoigt(c,p){ c.fillStyle='#8ce99a'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(p[0],p[1],20,0,7); c.fill(); c.stroke(); }
function deCote(c,x1,y1,x2,y2,txt,coul,dx,dy){ c.strokeStyle=coul; c.lineWidth=4; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  etiqCraie(c,txt,(x1+x2)/2+dx,(y1+y2)/2+dy,44,coul); }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':13.12,'01-tester':6.17,'02-question':19.55,'02b-reponse':12.04,'03-ouf':4.74,'04-commentaire':9.55,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tester':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tester',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tColle=m0(1), t2=m0(5), tAxe=m0(10), tImage=m0(13), tDeux=m0(16), tPer=m0(19), t2f=m0(21), t8=m0(23), t16=m0(24);
  const tTour=m1(1), tMilieu=m1(7), tPas=m1(15);
  const tC=mr(1), r4=mr(2), r6=mr(5), r2f=mr(6), r12=mr(9), rCote=mr(11), rInt=mr(18);
  const o12=m3(0), oRaison=m3(4);
  const c6=m4(6), cDist=m4(10), tRep=m4(17);
  const finTitre=tColle-.08, finR=r4-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un point à 6 cm de l'axe (1 cm = 50 px) */
      const cm=50, x=DE_XA-6*cm, y=430;
      axeCraie(c,DE_XA,280,650,1,false,SY_AXE,6);
      croixCraie(c,x,y,'',SY_FIG,0,48,22); etiqCraie(c,'?',2*DE_XA-x,y,90,SY_IMG);
      if(T>=c6){ deCote(c,x,y+70,DE_XA,y+70,'6 cm',SY_EGAL,0,42); ecrire(c,'Un point à 6 cm',DE_XT,115,58*zoom(T,c6,.4),CRAIE.blanc); ecrire(c,'de l’axe',DE_XT,195,58,CRAIE.blanc); }
      if(T>=cDist){ c.save(); c.setLineDash([12,10]); segCraie(c,x,y,2*DE_XA-x,y,1,CRAIE.jaune,4); c.restore(); }
      tab.maj(); return; }
    /* (HD du 03/12) réponse et « ouf » : l'axe s'arrête sous le rectangle, il coupait l'étiquette « 4 cm » */
    axeCraie(c,DE_XA,250,T>=q?DE_YB+22:660,1,false,SY_AXE,6);
    if(T<q){ /* il colle le carré, ajoute l'image, compte 2 × 8 ; puis il fait le tour avec le doigt */
      if(T>=tColle){ const u=borne01((T-tColle)/.8); deCarre(c,DE_X0-(1-u)*180,SY_FIG,.5); }
      if(T>=t2&&T<tTour) deCote(c,DE_X0,DE_YB+40,DE_XA,DE_YB+40,'2 cm',SY_EGAL,0,42);
      if(T>=tImage){ c.globalAlpha=borne01((T-tImage)/.5); deCarre(c,DE_XA,SY_IMG,.5); c.globalAlpha=1; }
      if(T>=tAxe&&T<tTour){ segCraie(c,DE_XA,DE_Y,DE_XA,DE_YB,1,CRAIE.jaune,10); }
      if(T>=tDeux&&T<tPer) ecrire(c,'Deux carrés',DE_XT,150,64*zoom(T,tDeux,.4),CRAIE.blanc);
      if(T>=tPer&&T<tTour){ ecrire(c,'Périmètre total ?',DE_XT,115,56,CRAIE.blanc);
        if(T>=t2f) ecrire(c,T>=t16?'2 × 8 = 16 cm !':(T>=t8?'2 × 8':'2 ×'),DE_XT,200,60*zoom(T,T>=t16?t16:t2f,.4),CRAIE.jaune); }
      if(T>=tTour){ const u=borne01((T-tTour-.3)/2.4), p=deTour(c,u); deDoigt(c,p);
        if(T>=tMilieu){ segCraie(c,DE_XA,DE_Y,DE_XA,DE_YB,1,CRAIE.jaune,12); }
        ecrire(c,'Je fais le tour…',DE_XT,115,56,CRAIE.blanc);
        if(T>=tMilieu) ecrire(c,T>=tPas?'Le milieu : pas dessus !':'Le côté du milieu…',DE_XT,200,52*zoom(T,T>=tPas?tPas:tMilieu,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 4 cm sur 2 cm, 4 + 2 = 6, 2 × 6 = 12 cm */
      deCarre(c,DE_X0,SY_FIG,.5); deCarre(c,DE_XA,SY_IMG,.5);
      deCote(c,DE_X0,DE_YB+36,DE_X1,DE_YB+36,'4 cm',SY_EGAL,0,42); deCote(c,DE_X1+36,DE_Y,DE_X1+36,DE_YB,'2 cm',SY_EGAL,72,0);
      if(T>=r4) ecrire(c,T>=r6?'4 + 2 = 6':'4 + 2',DE_XT,100,62*zoom(T,T>=r6?r6:r4,.4),CRAIE.blanc);
      if(T>=r2f) ecrire(c,T>=r12?'2 × 6 = 12 cm':'2 × 6',DE_XT,178,64*zoom(T,T>=r12?r12:r2f,.4),T>=r12?CRAIE.ok:CRAIE.blanc);
      if(T>=r12) deTour(c,1,CRAIE.ok,8);
      if(T>=rCote){ segCraie(c,DE_XA,DE_Y,DE_XA,DE_YB,1,CRAIE.jaune,12); }
      if(T>=rInt){ etiqCraie(c,'à l’intérieur : il ne compte pas',DE_XA,DE_Y-30,42*zoom(T,rInt,.4),CRAIE.jaune); }
      tab.maj(); return; }
    /* ouf : 12 cm de tour, le doigt avait raison */
    deCarre(c,DE_X0,SY_FIG,.5); deCarre(c,DE_XA,SY_IMG,.5); deTour(c,1,CRAIE.ok,10);
    deCote(c,DE_X0,DE_YB+36,DE_X1,DE_YB+36,'4 cm',SY_EGAL,0,42); deCote(c,DE_X1+36,DE_Y,DE_X1+36,DE_YB,'2 cm',SY_EGAL,72,0);
    if(T>=o12) ecrire(c,'12 cm de tour',DE_XT,115,64*zoom(T,o12,.4),CRAIE.ok);
    if(T>=oRaison){ ecrire(c,'Le doigt avait raison !',DE_XT,200,54*zoom(T,oRaison,.4),CRAIE.blanc); deDoigt(c,DE_TOUR[0]); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tester'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je colle')),
    ...suiteDe(tes,60,62,[a0('un carré de 2 centimètres de côté'),a0('contre l’axe.')],[a0('Avec son image,'),a0('ça fait deux carrés.')],[a0('Le périmètre total ?'),a0('2 fois 8, 16 centimètres !')]),
    ...suiteDe(q,60,62,[a1('Je fais le tour avec mon doigt…')],[a1('Le côté du milieu,'),a1('je ne passe pas dessus !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Le carré et son image forment'),qd('un rectangle de 4 centimètres'),qd('sur 2 centimètres.'),qd('Quel est son périmètre ?')];
  const tq=k=>mq(k)-q;
  const choix=[['16 centimètres',tq(19),tq(21)],['8 centimètres',tq(22),tq(24)],['12 centimètres',tq(25),tq(27)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('4'); const rep=[dr('4 plus 2, 6.'),dr('2 fois 6, 12 centimètres.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Le côté collé à l’axe'),dr('est à l’intérieur :')],[dr('il ne compte pas.')]),
    ...suiteDe(com,60,62,[a3('12 centimètres de tour.')],[a3('Mon doigt avait raison !')]),
    ...suiteDe(f,60,60,[a4('À toi : un point est'),a4('à 6 centimètres de l’axe.')],[a4('Quelle distance le sépare'),a4('de son symétrique ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="165" y1="28" x2="165" y2="222" stroke="#f783ac" stroke-width="5"/>`+
    `<rect x="95" y="85" width="70" height="70" fill="#74c0fc" fill-opacity=".55" stroke="#74c0fc" stroke-width="6"/>`+
    `<rect x="165" y="85" width="70" height="70" fill="#ffa94d" fill-opacity=".55" stroke="#ffa94d" stroke-width="6"/>`+
    `<text x="165" y="215" font-family="Segoe UI" font-weight="800" font-size="40" fill="#ffd43b" text-anchor="middle">Tour ?</text></svg>`;
  poserMiniature(outils,acc+1,'Deux carrés collés :<br>quel tour ?'+PARI,mini);
  return { clips,FIN,titre:'Le tour du rectangle',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<t16?g.montre():g.fier(); }
      else if(T<q){ T<tPas?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oRaison?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
