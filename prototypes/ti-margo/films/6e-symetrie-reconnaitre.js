/* ============================================================
   Série Symétrie 6e — ÉPISODE 01 : LES CHAUSSURES DE LA PHOTO. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo aligne deux chaussures DROITES pour la photo : « c'est symétrique, non ? ». Il plie la photo :
   les pointes ne se superposent pas. Bonne paire : une gauche et une droite (C). Il plie : tout se superpose.
   Commentaire : tes deux mains, à plat côte à côte, sont-elles symétriques ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La photo à gauche (axe x = 330), le texte à droite (x ≈ 860) */
const RE_XA=330, RE_Y=370, RE_DX=135, RE_XR=860, RE_S=1.18;

/* Le contour d'une chaussure GAUCHE vue de dessus (pointe en haut, gros orteil côté intérieur = à droite) */
const RE_GAUCHE=[[0,150],[-45,140],[-62,100],[-60,30],[-74,-40],[-78,-95],[-62,-130],[-30,-150],[10,-168],[40,-165],[58,-140],[60,-95],[46,-40],[28,20],[34,90],[28,135]].map(([x,y])=>[x*RE_S,y*RE_S]);
const RE_POINTE=[38*RE_S,-166*RE_S];
/* Une chaussure : centre (x, y), sens = 1 gauche, −1 droite ; k = pliage (1 → −1, écrasée vers l'axe xa) */
function reChaussure(c,x,y,sens,coul='#fa5252',op=1,xa=null,k=1){
  let pts=RE_GAUCHE.map(([px,py])=>[x+sens*px,y+py]); if(xa!==null) pts=plieX(pts,xa,k);
  c.save(); c.globalAlpha=op; c.beginPath();
  const n=pts.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; let m0=mid(pts[n-1],pts[0]); c.moveTo(m0[0],m0[1]);
  for(let i=0;i<n;i++){ const p=pts[i], q=pts[(i+1)%n], m=mid(p,q); c.quadraticCurveTo(p[0],p[1],m[0],m[1]); }
  c.closePath(); c.fillStyle=coul; c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke();
  /* les lacets et le talon */
  const X=px=>{ let v=x+sens*px; if(xa!==null) v=xa+(v-xa)*k; return v; };
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; for(const yy of [-60,-25,10]){ c.beginPath(); c.moveTo(X(-28),y+yy); c.lineTo(X(22),y+yy); c.stroke(); }
  /* la bande jaune, côté EXTÉRIEUR du pied : on voit tout de suite si c'est un pied gauche ou droit */
  c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.moveTo(X(-66),y+70); c.quadraticCurveTo(X(-40),y-10,X(-10),y-95); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(X(-4),y+140,Math.abs(34*k),20,0,0,7); c.fill();
  c.restore(); }
const rePointe=(x,y,sens,xa=null,k=1)=>{ let px=x+sens*RE_POINTE[0]; if(xa!==null) px=xa+(px-xa)*k; return [px,y+RE_POINTE[1]]; };
/* La photo : un cadre blanc */
function rePhoto(c,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.fillStyle='rgba(248,249,250,.08)'; c.strokeStyle='#f8f9fa'; c.lineWidth=8;
  c.beginPath(); c.roundRect(60,130,540,480,14); c.fill(); c.stroke(); c.restore(); }
/* Une main à plat vue de dessus (sens 1 = main gauche : pouce à droite) */
function reMain(c,x,y,sens,coul='#f4c095'){ c.save(); c.translate(x,y); c.scale(sens*1.45,1.45); c.fillStyle=coul; c.strokeStyle='#8a5a2b'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-60,-30,120,130,30); c.fill(); c.stroke();
  [[-48,-30,-95],[-18,-30,-125],[12,-30,-118],[40,-25,-88]].forEach(([fx,fy,ft])=>{ c.beginPath(); c.roundRect(fx-13,ft,27,fy-ft+20,13); c.fill(); c.stroke(); });
  c.beginPath(); c.save(); c.translate(60,30); c.rotate(-.7); c.roundRect(-14,-70,28,80,14); c.restore(); c.fill(); c.stroke();
  c.restore(); }

FILMS['reconnaitre']=function(outils){
  const DUR={'00-accroche':8.67,'01-tester':5.22,'02-question':16.93,'02b-reponse':9.79,'03-ouf':7.87,'04-commentaire':7.63,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-tester':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#cA,#cB,#cC{min-height:178px!important;box-sizing:border-box;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-tester',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tChaus=m0(2), tDroites=m0(8), tSym=m0(13);
  const tPlie=m1(1), tPointes=m1(7);
  const tA=mr(1), rRetourne=mr(4), rMiroir=mr(9), rGauche=mr(12), rDroite=mr(17);
  const oGauche=m3(1), oDroite=m3(5), oPlie=m3(9), oTout=m3(10), oBelle=m3(13);
  const cMains=m4(4), cSym=m4(12), tRep=m4(13);
  const finTitre=tChaus-.08, finR=rGauche-.08;
  const XG=RE_XA-RE_DX, XD=RE_XA+RE_DX;
  const pli=(T,t0,d=.8)=>1-2*borne01((T-t0)/d);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : deux mains à plat, côte à côte */
      reMain(c,XG-25,RE_Y+60,1); reMain(c,XD+25,RE_Y+60,-1);
      if(T>=cMains){ ecrire(c,'Tes deux',RE_XR,170,60,CRAIE.gris); ecrire(c,'mains',RE_XR,250,70*zoom(T,cMains,.4),CRAIE.blanc); }
      if(T>=cSym){ const z=zoom(T,cSym,.4); ecrire(c,'Symétriques ?',RE_XR,420,58*z,CRAIE.jaune); ecrire(c,'?',RE_XA,140,96*z,CRAIE.jaune); }
      tab.maj(); return; }
    rePhoto(c,(T-acc-.6)/.5);
    if(T<q){ /* deux chaussures DROITES ; le pliage montre les pointes */
      if(T>=tChaus){ const k=T>=tPlie?pli(T,tPlie):1;
        reChaussure(c,XD,RE_Y,-1);
        reChaussure(c,XG,RE_Y,-1,'#fa5252',T>=tPlie?.75:1,RE_XA,k);
        if(T>=tPlie) axeCraie(c,RE_XA,140,600,(T-tPlie)/.3,true);
        if(T>=tPointes){ const z=zoom(T,tPointes,.4), [p1x,p1y]=rePointe(XG,RE_Y,-1,RE_XA,k), [p2x,p2y]=rePointe(XD,RE_Y,-1);
          c.strokeStyle=CRAIE.faux; c.lineWidth=6; for(const [px,py] of [[p1x,p1y],[p2x,p2y]]){ c.beginPath(); c.arc(px,py,34*z,0,7); c.stroke(); } } }
      if(T>=tDroites&&T<tPlie){ ecrire(c,'droite',XG,660,50,CRAIE.blanc); ecrire(c,'droite',XD,660,50,CRAIE.blanc); }
      if(T>=tDroites){ ecrire(c,'2 chaussures',RE_XR,150,56,CRAIE.gris); ecrire(c,'droites',RE_XR,230,74*zoom(T,tDroites,.4),'#fa5252'); }
      if(T>=tSym&&T<tPlie) ecrire(c,'Symétrique ?',RE_XR,390,56*zoom(T,tSym,.4),CRAIE.jaune);
      if(T>=tPointes){ ecrire(c,'Les pointes :',RE_XR,390,56,CRAIE.blanc); ecrire(c,'✗',RE_XR,490,110*zoom(T,tPointes,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : une gauche, une droite, comme dans un miroir */
      axeCraie(c,RE_XA,140,600,1,false);
      reChaussure(c,XG,RE_Y,1,SY_FIG); if(T>=rRetourne) reChaussure(c,XG,RE_Y,1,SY_IMG,1,RE_XA,pli(T,rRetourne,.9));
      if(T>=rMiroir){ c.save(); c.globalAlpha=.35; c.fillStyle='#a5d8ff'; c.fillRect(RE_XA-10,140,20,460); c.restore(); }
      ecrire(c,'gauche',XG,660,50,SY_FIG); if(T>=rRetourne+.9) ecrire(c,'droite',XD,660,50,SY_IMG);
      ecrire(c,'Retournée,',RE_XR,170,62,CRAIE.blanc); ecrire(c,'comme',RE_XR,270,62,CRAIE.blanc);
      if(T>=rMiroir) ecrire(c,'un miroir !',RE_XR,360,64*zoom(T,rMiroir,.4),CRAIE.jaune);
      tab.maj(); return; }
    /* ouf : la gauche à gauche, la droite à droite ; il plie : tout se superpose */
    const k=T>=oPlie?pli(T,oPlie,.9):1;
    if(T>=oDroite) reChaussure(c,XD,RE_Y,-1,SY_IMG);
    if(T>=oGauche) reChaussure(c,XG,RE_Y,1,SY_FIG,T>=oPlie?.8:1,RE_XA,k);
    if(T>=oPlie) axeCraie(c,RE_XA,140,600,1,true);
    if(T>=oGauche) ecrire(c,'Gauche',RE_XR,150,62,SY_FIG);
    if(T>=oDroite) ecrire(c,'Droite',RE_XR,250,62,SY_IMG);
    if(T>=oTout){ ecrire(c,'Tout se',RE_XR,380,60,CRAIE.ok); ecrire(c,'superpose',RE_XR,455,60,CRAIE.ok); coche(c,RE_XR-40,545,.45); }
    if(T>=oBelle) ecrire(c,'Belle photo !',RE_XA,85,58*zoom(T,oBelle,.4),CRAIE.jaune);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-tester'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('J’aligne mes chaussures pour la photo.')),
    ...suiteDe(tes,60,62,[a0('Deux chaussures droites,'),a0('côte à côte.')],[a0('C’est symétrique, non ?')]),
    ...suiteDe(q,60,62,[a1('Je plie la photo au milieu…')],[a1('Les pointes ne se superposent pas !')])
  ];
  qd('Question !');
  const phraseQ=[qd('Quelle paire est symétrique'),qd('par rapport à la ligne du milieu ?')];
  const tq=k=>mq(k)-q;
  const choix=[['deux chaussures droites',tq(12),tq(15)],['deux chaussures gauches',tq(16),tq(19)],['une chaussure gauche et une chaussure droite',tq(20),tq(27)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('La'); const rep=[dr('La symétrie retourne la figure,'),dr('comme un miroir.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Une chaussure gauche est l’image'),dr('d’une chaussure droite.')]),
    ...suiteDe(com,60,62,[a3('La gauche à gauche,'),a3('la droite à droite…')],[a3('Je plie : tout se superpose.')],[a3('Belle photo !')]),
    ...suiteDe(f,60,60,[a4('À toi : tes deux mains,'),a4('posées à plat côte à côte,')],[a4('sont-elles symétriques ?')],[a4('Réponds en commentaire !')]));

  const sh=(x,s)=>`<path transform="translate(${x},125) scale(${s*.62},.62)" d="M2 150 Q-38 138 -54 95 Q-52 30 -62 -35 Q-60 -92 -40 -130 Q-6 -148 26 -150 Q50 -134 58 -100 Q52 -45 38 25 Q42 90 34 135 Z" fill="#fa5252" stroke="#f8f9fa" stroke-width="6"/>`;
  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    sh(100,-1)+sh(200,-1)+`<line x1="150" y1="22" x2="150" y2="228" stroke="#f783ac" stroke-width="5" stroke-dasharray="14 9"/>`+
    `<text x="280" y="110" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Ces chaussures :<br>symétriques ?'+PARI,mini);
  return { clips,FIN,titre:'Les deux chaussures',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tSym?g.montre():g.fier(); }
      else if(T<q){ T<tPointes?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oBelle?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
