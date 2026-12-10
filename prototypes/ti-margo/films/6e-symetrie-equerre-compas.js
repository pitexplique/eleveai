/* ============================================================
   Série Symétrie 6e — ÉPISODE 08 : LE POINT DE PENALTY (équerre et compas). Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo trace le plan du terrain de foot de l'école sur une feuille BLANCHE (pas de carreaux). Le point de penalty
   de gauche est placé ; celui de droite, il le met à l'œil. Il plie : raté, à côté. Sur papier blanc, il faut
   l'équerre puis le compas (C) : l'équerre trace la perpendiculaire à la ligne du milieu, le compas (pointe sur la
   ligne) reporte la distance. Il plie : pile dessus. Commentaire : penalty à 8 cm de la ligne, quelle ouverture ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La feuille à gauche (ligne du milieu x = 340, penalty à 200 px), le texte à droite (x ≈ 862) */
const EC_XA=340, EC_Y=375, EC_D=200, EC_XR=862;
const EC_P=[EC_XA-EC_D,EC_Y], EC_PI=[EC_XA+EC_D,EC_Y], EC_FAUX=[588,316];
const EC_BLEU='#1971c2', EC_ORANGE='#e8590c', EC_ROSE='#e64980', EC_VERT='#2b8a3e', EC_ROUGE='#e03131', EC_TRAIT='#868e96';

/* La feuille blanche et le plan du terrain (lignes grises) ; la ligne du milieu = l'axe, en rose */
function ecPlan(c,u=1){ c.fillStyle='#f8f9fa'; c.fillRect(26,96,628,560); if(u<=0) return;
  c.globalAlpha=Math.min(1,u); c.strokeStyle=EC_TRAIT; c.lineWidth=4;
  c.strokeRect(50,135,580,480); c.strokeRect(50,245,150,260); c.strokeRect(480,245,150,260);
  c.beginPath(); c.arc(EC_XA,EC_Y,70,0,7); c.stroke(); c.globalAlpha=1;
  axeCraie(c,EC_XA,120,630,u,false,EC_ROSE,7); }
/* Un point de penalty : un rond plein */
function ecPoint(c,p,coul,z=1){ if(z<=0) return; c.fillStyle=coul; c.beginPath(); c.arc(p[0],p[1],13*z,0,7); c.fill(); }
/* L'équerre : angle droit en (x, y), un côté le long de l'axe (vers le haut, L1), l'autre vers la gauche (L2) */
function ecEquerre(c,x,y,L1=190,L2=270){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-L1); c.lineTo(x-L2,y); c.closePath();
  c.globalAlpha=.42; c.fillStyle='#ffe066'; c.fill(); c.globalAlpha=1; c.strokeStyle='#495057'; c.lineWidth=5; c.lineJoin='round'; c.stroke();
  c.beginPath(); c.moveTo(x-40,y-30); c.lineTo(x-40,y-95); c.lineTo(x-125,y-30); c.closePath(); c.strokeStyle='#868e96'; c.lineWidth=3; c.stroke(); }
/* La perpendiculaire tracée à l'équerre : pointillé foncé de x1 à x2, sur la ligne du penalty */
function ecPerp(c,x1,x2,u=1){ if(u<=0) return; c.save(); c.setLineDash([14,10]); segCraie(c,x1,EC_Y,x1+(x2-x1)*Math.min(1,u),EC_Y,1,'#495057',4); c.restore(); }
/* Le codage des deux distances égales (pied sur l'axe → chaque penalty) */
function ecCodage(c){ codageCraie(c,EC_P[0],EC_Y,EC_XA,EC_Y,2,EC_VERT); codageCraie(c,EC_XA,EC_Y,EC_PI[0],EC_Y,2,EC_VERT); }
/* Un ballon (centre, rayon) */
function ecBallon(c,x,y,r=26){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*2*Math.PI/5; c.lineTo(x+r*.42*Math.cos(a),y+r*.42*Math.sin(a)); } c.closePath(); c.fill(); }

FILMS['equerre-compas']=function(outils){
  const DUR={'00-accroche':11.71,'01-tester':7.05,'02-question':17.51,'02b-reponse':10.44,'03-ouf':6.94,'04-commentaire':11.79,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tester':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tester',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tTrace=m0(1), tBlanche=m0(13), tPenalty=m0(17), tDroite=m0(22), tOeil=m0(29);
  const tPlie=m1(1), tRate=m1(6), tCote=m1(13);
  const tRepC=mr(1), rEq=mr(2), rPerp=mr(5), rMilieu=mr(10), rCompas=mr(12), rPointe=mr(13), rReporte=mr(17), rDist=mr(19);
  const oEq=m3(0), oCompas=m3(1), oPlie=m3(3), oPile=m3(4), oMatch=m3(6);
  const c8=m4(11), cMilieu=m4(17), cOuv=m4(19), tRep=m4(25);
  const finTitre=tTrace-.08, finR=rEq-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : le penalty à 8 cm de la ligne du milieu ; quelle ouverture de compas ? */
      ecPlan(c); ecPoint(c,EC_P,EC_BLEU);
      if(T>=c8){ const y=EC_Y+95; c.strokeStyle=EC_VERT; c.lineWidth=5; c.beginPath(); c.moveTo(EC_P[0],y-12); c.lineTo(EC_P[0],y+12); c.moveTo(EC_P[0],y); c.lineTo(EC_XA,y); c.moveTo(EC_XA,y-12); c.lineTo(EC_XA,y+12); c.stroke();
        etiqCraie(c,'8 cm',(EC_P[0]+EC_XA)/2,y+44,48*zoom(T,c8,.4),EC_VERT,'#f8f9fa'); }
      if(T>=cOuv) etiqCraie(c,'?',EC_PI[0],EC_Y,100*zoom(T,cOuv,.4),EC_ORANGE,'#f8f9fa');
      if(T>=c8){ ecrire(c,'Penalty à',EC_XR,160,54,CRAIE.gris); ecrire(c,'8 cm',EC_XR,245,80*zoom(T,c8,.4),SY_EGAL); }
      if(T>=cMilieu){ ecrire(c,'de la ligne',EC_XR,330,52,SY_AXE); ecrire(c,'du milieu',EC_XR,395,52,SY_AXE); }
      if(T>=cOuv){ const z=zoom(T,cOuv,.4); ecrire(c,'Ouverture',EC_XR,510,54*z,CRAIE.jaune); ecrire(c,'du compas ?',EC_XR,590,54*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* il trace le plan, place le penalty de gauche, met celui de droite à l'œil, puis plie */
      let k=1; if(T>=tPlie) k=1-2*borne01((T-tPlie)/.9);
      ecPlan(c,borne01((T-tTrace)/.8));
      if(T>=tOeil) ecPoint(c,EC_FAUX,EC_ROUGE,zoom(T,tOeil,.35));
      if(T>=tPenalty) ecPoint(c,[EC_XA+(EC_P[0]-EC_XA)*k,EC_Y],EC_BLEU,k>0?zoom(T,tPenalty,.35):1);
      if(T>=tRate){ const z=zoom(T,tRate,.4); cercle(c,EC_PI[0],EC_Y,40*z,EC_ROUGE); cercle(c,EC_FAUX[0],EC_FAUX[1],40*z,EC_ROUGE); }
      if(T>=tTrace&&T<tPlie){ ecrire(c,'Le terrain',EC_XR,150,56,CRAIE.blanc); }
      if(T>=tBlanche&&T<tPlie){ ecrire(c,'feuille blanche',EC_XR,225,46,CRAIE.gris); }
      if(T>=tPenalty&&T<tPlie){ ecrire(c,'Penalty',EC_XR,340,52,SY_FIG); ecrire(c,'gauche : placé',EC_XR,405,46,SY_FIG); }
      if(T>=tOeil&&T<tPlie){ ecrire(c,'Droite :',EC_XR,515,52,CRAIE.blanc); ecrire(c,'à l’œil !',EC_XR,590,62*zoom(T,tOeil,.4),CRAIE.jaune); }
      if(T>=tPlie){ ecrire(c,'Je plie…',EC_XR,220,62,CRAIE.blanc); }
      if(T>=tRate){ ecrire(c,'Raté !',EC_XR,370,80*zoom(T,tRate,.4),CRAIE.faux); }
      if(T>=tCote){ ecrire(c,'À côté !',EC_XR,500,62*zoom(T,tCote,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : l'équerre (perpendiculaire à la ligne du milieu), puis le compas (pointe sur la ligne) */
      ecPlan(c);
      const yEq=EC_Y-110*(1-borne01((T-rEq-.2)/.7));                          /* l'équerre glisse le long de l'axe jusqu'au penalty */
      if(T>=rPerp) ecPerp(c,EC_P[0]-30,EC_PI[0]+50,borne01((T-rPerp)/.8));
      if(T>=rPerp+.8) angleDroitCraie(c,EC_XA,EC_Y,1,0,0,-1,28,'#495057');
      if(T>=rEq&&T<rCompas) ecEquerre(c,EC_XA,yEq);
      ecPoint(c,EC_P,EC_BLEU);
      if(T>=rCompas){ let a=Math.PI, arc=0;
        if(T>=rReporte){ const u=borne01((T-rReporte)/1.0); a=Math.PI+(0.3-Math.PI)*Math.min(1,u*1.4); arc=borne01((u-.55)/.45); }
        if(arc>0) arcCraie(c,EC_XA,EC_Y,EC_D,.3,-.3,arc,EC_ORANGE,5);
        if(T>=rDist){ ecPoint(c,EC_PI,EC_ORANGE,zoom(T,rDist,.35)); ecCodage(c); }
        if(T<rDist+.6) compasCraie(c,EC_XA,EC_Y,EC_D,arc>=1?-.3:a); }
      if(T>=rEq){ ecrire(c,'1. L’équerre',EC_XR,160,56*zoom(T,rEq,.4),CRAIE.jaune); }
      if(T>=rPerp){ ecrire(c,'angle droit',EC_XR,240,48,CRAIE.blanc); ecrire(c,'avec la ligne',EC_XR,300,46,SY_AXE); }
      if(T>=rCompas){ ecrire(c,'2. Le compas',EC_XR,420,56*zoom(T,rCompas,.4),CRAIE.jaune); }
      if(T>=rPointe){ ecrire(c,'pointe',EC_XR,500,46,CRAIE.blanc); ecrire(c,'sur la ligne',EC_XR,560,46,SY_AXE); }
      if(T>=rDist){ ecrire(c,'même distance',EC_XR,635,40*zoom(T,rDist,.2),SY_EGAL); }
      tab.maj(); return; }
    /* ouf : équerre, compas, il plie : pile dessus ; le match peut commencer */
    let k=1; if(T>=oPlie) k=1-2*borne01((T-oPlie)/.8);
    ecPlan(c); ecPerp(c,EC_P[0]-30,EC_PI[0]+50); angleDroitCraie(c,EC_XA,EC_Y,1,0,0,-1,28,'#495057');
    arcCraie(c,EC_XA,EC_Y,EC_D,.3,-.3,1,EC_ORANGE,5); ecPoint(c,EC_PI,EC_ORANGE); if(k>0) ecCodage(c);
    ecPoint(c,[EC_XA+(EC_P[0]-EC_XA)*k,EC_Y],EC_BLEU);
    if(T>=oMatch) ecBallon(c,EC_XA+60,EC_Y+150-30*Math.abs(Math.sin((T-oMatch)*5)),26*zoom(T,oMatch,.3));
    if(T>=oEq) ecrire(c,'Équerre,',EC_XR,180,62*zoom(T,oEq,.4),CRAIE.jaune);
    if(T>=oCompas) ecrire(c,'compas…',EC_XR,260,62*zoom(T,oCompas,.4),CRAIE.jaune);
    if(T>=oPlie) ecrire(c,'Je plie…',EC_XR,380,56,CRAIE.blanc);
    if(T>=oPile){ ecrire(c,'Pile',EC_XR,490,66,CRAIE.ok); ecrire(c,'dessus !',EC_XR,570,66*zoom(T,oPile,.4),CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tester'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je trace')),
    ...suiteDe(tes,60,62,[a0('le plan du terrain de foot de l’école,'),a0('sur une feuille blanche.')],[a0('Le point de penalty de gauche'),a0('est placé.')],[a0('Celui de droite…'),a0('je le mets à l’œil !')]),
    ...suiteDe(q,60,62,[a1('Je plie le plan pour vérifier…')],[a1('Raté !'),a1('Mon point de penalty est à côté.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Sur une feuille blanche,'),qd('quels outils faut-il pour placer'),qd('le symétrique d’un point ?')];
  const tq=k=>mq(k)-q;
  const choix=[['le crayon et la gomme',tq(14),tq(19)],['seulement la règle',tq(20),tq(23)],['l’équerre, puis le compas',tq(24),tq(28)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('L’équerre');
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('L’équerre trace'),dr('la perpendiculaire'),dr('à la ligne du milieu.')],[dr('Le compas,'),dr('pointe sur cette ligne,'),dr('reporte la distance.')]),
    ...suiteDe(com,60,62,[a3('Équerre, compas…')],[a3('Je plie : pile dessus !')],[a3('Le match peut commencer.')]),
    ...suiteDe(f,60,60,[a4('À toi : sur le plan,'),a4('le point de penalty est à 8 centimètres'),a4('de la ligne du milieu.')],[a4('Quelle ouverture de compas'),a4('pour placer l’autre ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#f8f9fa" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="26" y="30" width="278" height="190" fill="none" stroke="#868e96" stroke-width="4"/><circle cx="165" cy="125" r="32" fill="none" stroke="#868e96" stroke-width="4"/>`+
    `<line x1="165" y1="22" x2="165" y2="228" stroke="#e64980" stroke-width="6"/><circle cx="72" cy="125" r="11" fill="#1971c2"/>`+
    `<text x="250" y="160" font-family="Segoe UI" font-weight="800" font-size="100" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Quels outils<br>pour le penalty ?'+PARI,mini);
  return { clips,FIN,titre:'Le point de penalty',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tRepC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tRepC,'C !']],reponse:[],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tOeil?g.montre():g.fier(); }
      else if(T<q){ T<tRate?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tRepC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPile?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
