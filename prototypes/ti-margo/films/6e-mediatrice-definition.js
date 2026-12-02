/* ============================================================
   Série Médiatrice 6e — ÉPISODE 01 : LA BASCULE PENCHÉE. Outils : films/6e-commun.js + 6e-mediatrice.js.
   Ti Margo fabrique une bascule : planche de 2 m, support posé à 1 m du bout (au milieu)… mais tout penché.
   Par le milieu ne suffit pas : il manque l'angle droit (C). Il redresse le support : ça bascule.
   Commentaire : la médiatrice coupe un segment de 12 cm ; à combien de chaque bout ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La bascule à gauche (1 m = 270 px), le texte à droite (x ≈ 860) */
const DE_G=50, DE_D=590, DE_Y=330, DE_PX=(DE_G+DE_D)/2, DE_SOL=612, DE_L=262, DE_XR=860;

/* La planche (de G à D), tournée de b autour du pivot (radians, + : le bout gauche monte) */
function dePlanche(c,b=0,u=1){ if(u<=0) return; c.save(); c.translate(DE_PX,DE_Y); c.rotate(-b);
  const w=(DE_D-DE_G)*Math.min(1,u); c.fillStyle='#b45309'; c.strokeStyle='#78350f'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-w/2,-14,w,28,6); c.fill(); c.stroke();
  c.strokeStyle='#92400e'; c.lineWidth=2; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*w/6-30,-3+(k%2)*6); c.lineTo(k*w/6+30,-3+(k%2)*6); c.stroke(); }
  c.restore(); }
/* Le support, du pivot au sol, penché de a (radians, vers la droite) */
function deSupport(c,a,coul='#868e96'){ const bx=DE_PX+DE_L*Math.sin(a), by=DE_Y+14+DE_L*Math.cos(a);
  c.strokeStyle=coul; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(DE_PX,DE_Y+14); c.lineTo(bx,by); c.stroke(); return [bx,by]; }
function deSol(c){ c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(20,DE_SOL+16); c.lineTo(640,DE_SOL+16); c.stroke(); }
/* Une accolade simple au-dessus de la planche, de x1 à x2, et sa mesure */
function deCote(c,x1,x2,y,txt,coul,dessous){ c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x1,y+12); c.lineTo(x1,y); c.lineTo(x2,y); c.lineTo(x2,y+12); c.stroke();
  ecrire(c,txt,(x1+x2)/2,dessous?y+46:y-36,52,coul); }

FILMS['definition']=function(outils){
  const DUR={'00-accroche':9.20,'01-tester':4.75,'02-question':19.09,'02b-reponse':9.60,'03-ouf':6.67,'04-commentaire':9.71,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tester':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortMed();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tester',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tPlanche=m0(5), t2m=m0(7), tSupport=m0(12), t1m=m0(14), tPenche=m0(18);
  const tMilieu=m1(3), tMed=m1(7);
  const tA=mr(1), rMilieu=mr(7), rDroit=mr(12), rUn=mr(13), rPas=mr(16);
  const oRedresse=m3(2), oAngle=m3(3), oMilieu=m3(5), oHop=m3(7), oBascule=m3(9);
  /* la planche reste HORIZONTALE pendant « Angle droit ✓ » et « Au milieu ✓ » ; le codage s'efface à « Et », la bascule part à « hop » */
  const oPenche=m3(8)+.1;
  const c12=m4(8), cCombien=m4(11), tRep=m4(16);
  const finTitre=tPlanche-.08, finR=rUn-.08;
  const PENCHE=.52;

  function colonne(c,T){ ecrire(c,'Planche :',DE_XR,110,60,CRAIE.gris); ecrire(c,'2 m',DE_XR,195,90,ME_SEG);
    if(T>=t1m){ ecrire(c,'Support :',DE_XR,330,60,CRAIE.gris); ecrire(c,'à 1 m',DE_XR,415,84*zoom(T,t1m,.4),ME_MIL); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un segment de 12 cm (1 cm = 40 px) et sa médiatrice */
      const x1=80, x2=560, y=380, xm=320; segCraie(c,x1,y,x2,y,1,ME_SEG,9); croixCraie(c,x1,y,'A',CRAIE.blanc,-6,50); croixCraie(c,x2,y,'B',CRAIE.blanc,6,50);
      if(T>=m4(3)){ segCraie(c,xm,y,xm,y-230,(T-m4(3))/.5,ME_MED,8); segCraie(c,xm,y,xm,y+90,(T-m4(3))/.5,ME_MED,8); if(T>=m4(3)+.4) angleDroitCraie(c,xm,y,1,0,0,-1,30); }
      if(T>=c12){ deCote(c,x1,x2,y+120,'12 cm',ME_SEG,1); ecrire(c,'Segment :',DE_XR,140,60,CRAIE.gris); ecrire(c,'12 cm',DE_XR,230,90*zoom(T,c12,.4),ME_SEG); }
      if(T>=cCombien){ const z=zoom(T,cCombien,.4); ecrire(c,'?',(x1+xm)/2,y-70,96*z,CRAIE.jaune); ecrire(c,'?',(xm+x2)/2,y-70,96*z,CRAIE.jaune);
        ecrire(c,'De chaque',DE_XR,380,60,CRAIE.jaune); ecrire(c,'bout : ?',DE_XR,460,70*z,CRAIE.jaune); }
      tab.maj(); return; }
    deSol(c);
    if(T<q){ /* la planche, le support penché, « au milieu » */
      dePlanche(c,0,(T-tPlanche+.1)/.6);
      if(T>=t2m) deCote(c,DE_G,DE_D,DE_Y-60,'2 m',ME_SEG);
      if(T>=tSupport){ const [bx,by]=deSupport(c,PENCHE); if(T>=tPenche){ c.strokeStyle=CRAIE.faux; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.moveTo(DE_PX,DE_Y+14); c.lineTo(DE_PX,DE_SOL); c.stroke(); c.setLineDash([]);
          ecrire(c,'penché !',575,500,58*zoom(T,tPenche,.4),CRAIE.faux); } }
      dePlanche(c,0,(T-tPlanche+.1)/.6);
      if(T>=t1m){ deCote(c,DE_G,DE_PX,DE_Y+70,'',ME_MIL); ecrire(c,'1 m',(DE_G+DE_PX)/2,DE_Y+130,52*zoom(T,t1m,.4),ME_MIL); }
      if(T>=tMilieu){ codageCraie(c,DE_G,DE_Y,DE_PX,DE_Y,1,ME_MIL); codageCraie(c,DE_PX,DE_Y,DE_D,DE_Y,1,ME_MIL); croixCraie(c,DE_PX,DE_Y,'',ME_MIL); }
      colonne(c,T);
      if(T>=tMed){ ecrire(c,'Médiatrice ?',DE_XR,560,50*zoom(T,tMed,.4),ME_MED); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : le support penché n'est pas la médiatrice */
      deSupport(c,PENCHE,'#868e96'); dePlanche(c,0); croixCraie(c,DE_PX,DE_Y,'',ME_MIL);
      if(T>=rPas){ c.strokeStyle=CRAIE.faux; c.lineWidth=12; c.beginPath(); c.moveTo(DE_PX+40,DE_Y+90); c.lineTo(DE_PX+190,DE_Y+240); c.moveTo(DE_PX+190,DE_Y+90); c.lineTo(DE_PX+40,DE_Y+240); c.stroke(); }
      ecrire(c,'Au milieu',DE_XR,130,62,ME_MIL); coche(c,DE_XR-40,215,.45);
      ecrire(c,'Angle droit',DE_XR,330,62,CRAIE.faux); ecrire(c,'✗',DE_XR,420,96,CRAIE.faux);
      if(T>=rPas) ecrire(c,'Pas la',DE_XR,535,64*zoom(T,rPas,.4),CRAIE.faux), ecrire(c,'médiatrice !',DE_XR,610,62,CRAIE.faux);
      tab.maj(); return; }
    /* ouf : il le redresse, angle droit, au milieu, et ça bascule */
    const a=PENCHE*(1-borne01((T-oRedresse)/(oAngle-.15-oRedresse)));
    const b=T>=oPenche?.2*Math.sin(Math.min(1,(T-oPenche)/.5)*Math.PI/2)*Math.cos(Math.max(0,T-oPenche-.5)*3):0;
    deSupport(c,a,a<.01?ME_MED:'#868e96'); dePlanche(c,b);
    if(T>=oAngle){ if(T<oHop) angleDroitCraie(c,DE_PX+13,DE_Y+14,1,0,0,1,34); ecrire(c,'Angle droit',DE_XR,130,62,CRAIE.blanc); coche(c,DE_XR-40,215,.45); }
    if(T>=oMilieu){ croixCraie(c,DE_PX,DE_Y,'',ME_MIL); ecrire(c,'Au milieu',DE_XR,330,62,ME_MIL); coche(c,DE_XR-40,415,.45); }
    if(T>=oBascule) ecrire(c,'Ça bascule !',840,560,58*zoom(T,oBascule,.4),CRAIE.ok);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tester'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je fabrique une bascule !')),
    ...suiteDe(tes,60,62,[a0('La planche mesure 2 mètres.')],[a0('Je pose le support à 1 mètre du bout…'),a0('mais tout penché.')]),
    ...suiteDe(q,60,62,[a1('Il est au milieu !')],[a1('Alors c’est la médiatrice, non ?')])
  ];
  qd('Question !');
  const phraseQ=[qd('Le support passe par le milieu'),qd('de la planche, mais il est penché.'),qd('Est-ce la médiatrice ?')];
  const tq=k=>mq(k)-q;
  const choix=[['oui, il est au milieu',tq(18),tq(22)],['oui, il touche la planche',tq(24),tq(28)],['non, il manque l’angle droit',tq(30),tq(34)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('La'); const rep=[dr('La médiatrice passe par le milieu'),dr('ET fait un angle droit !')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Un support penché,'),dr('ce n’est pas la médiatrice !')]),
    ...suiteDe(com,60,62,[a3('Je le redresse…')],[a3('Angle droit, au milieu.')],[a3('Et hop, ça bascule !')]),
    ...suiteDe(f,60,60,[a4('À toi : la médiatrice coupe'),a4('un segment de 12 centimètres.')],[a4('À combien de chaque bout'),a4('passe-t-elle ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="150" y1="104" x2="205" y2="205" stroke="#868e96" stroke-width="12" stroke-linecap="round"/><rect x="40" y="92" width="220" height="16" rx="4" fill="#b45309"/>`+
    `<line x1="30" y1="212" x2="290" y2="212" stroke="#adb5bd" stroke-width="4"/>`+
    `<text x="270" y="80" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Penché au milieu :<br>médiatrice ?'+PARI,mini);
  return { clips,FIN,titre:'La bascule penchée',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinMed(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tPenche?g.fier():g.montre(); }
      else if(T<q) g.fier();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.oups();
      else if(T<com){ T<oBascule?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
