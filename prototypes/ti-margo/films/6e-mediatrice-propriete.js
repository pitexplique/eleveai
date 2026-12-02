/* ============================================================
   Série Médiatrice 6e — ÉPISODE 03 : LES DEUX BALLONS. Outils : films/6e-commun.js + 6e-mediatrice.js.
   Ti Margo est à 9 m de chaque ballon : « forcément au milieu ! »… mais il est en haut de la colline.
   À égale distance : sur la médiatrice, pas forcément au milieu (C). Il glisse le long de la médiatrice.
   Commentaire : P sur la médiatrice de [AB], PA = 8 cm ; PB ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. La colline à gauche, le texte à droite (x ≈ 860) */
const PR_R=[110,600], PR_B=[510,600], PR_MX=310, PR_TOP=175, PR_XR=860;

function prColline(c){ c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(10,640); c.bezierCurveTo(150,640,200,PR_TOP-20,PR_MX,PR_TOP-20);
  c.bezierCurveTo(420,PR_TOP-20,470,640,610,640); c.closePath(); c.fill(); c.fillStyle='#5c940d'; c.fillRect(10,632,600,14); }
function prBallon(c,[x,y],coul,z=1){ if(z<=0) return; const r=36*z; c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-50*z); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.ellipse(x,y-50*z-r,r*.85,r,0,0,7); c.fill(); }
/* Ti Margo sur l'ardoise : un petit rond vert « moi » */
/* cote=1 : « moi » en haut à droite du rond (quand la médiatrice passe par lui, elle ne le barre pas) */
function prMoi(c,x,y,cote=0){ c.fillStyle='#69db7c'; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.stroke(); cote?ecrire(c,'moi',x+28,y-34,44,'#69db7c','left'):ecrire(c,'moi',x,y-46,44,'#69db7c'); }
function prTirets(c,x,y,[px,py],coul){ c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.moveTo(x,y); c.lineTo(px,py-6); c.stroke(); c.setLineDash([]); }

FILMS['propriete']=function(outils){
  const DUR={'00-accroche':8.23,'01-verifier':5.88,'02-question':19.46,'02b-reponse':9.68,'03-ouf':8.71,'04-commentaire':10.01,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-verifier':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,ver,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortMed();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-verifier',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  const tRouge=m0(3), tBleu=m0(6), tJe=m0(7), t9=m0(10), tMilieu=m0(16);
  const vBas=m1(4), vHaut=m1(11);
  const tC=mr(1), rElle=mr(13), rMilieu=mr(18);
  const oGlisse=m3(1), oToujours=m3(7), oPratique=m3(14);
  const cP=m4(2), c8=m4(14), cCombien=m4(16), tRep=m4(20);
  const finTitre=tJe-.08, finR=rElle-.08;

  function scene0(c,T,yMoi=PR_TOP){ prColline(c); prBallon(c,PR_R,'#fa5252',zoom(T,tRouge,.3)); if(T>=tBleu) prBallon(c,PR_B,'#4dabf7',zoom(T,tBleu,.3)); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : [AB], sa médiatrice, P dessus ; PA = 8 cm, PB ? */
      const ax=110, bx=510, y=560, px=310, py=200;
      segCraie(c,ax,y,bx,y,1,ME_SEG,9); croixCraie(c,ax,y,'A',CRAIE.blanc,-10,50); croixCraie(c,bx,y,'B',CRAIE.blanc,10,50);
      segCraie(c,px,y+90,px,90,1,ME_MED,8); angleDroitCraie(c,px,y,1,0,0,-1,28);
      if(T>=cP) croixCraie(c,px,py,'P',CRAIE.blanc,-40,-10);
      if(T>=c8){ prTirets(c,px,py,[ax,y+6],ME_MIL); etiqCraie(c,'8 cm',138,360,50,ME_MIL); ecrire(c,'PA = 8 cm',PR_XR-25,150,66*zoom(T,c8,.4),ME_MIL); /* 02/12 : « 8 cm » hors du pointillé, PA loin du bord */ }
      if(T>=cCombien){ prTirets(c,px,py,[bx,y+6],CRAIE.jaune); etiqCraie(c,'?',455,360,60,CRAIE.jaune); ecrire(c,'PB = ?',PR_XR,300,80*zoom(T,cCombien,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<ver){ /* les deux ballons, Ti Margo en haut, « 9 m » chacun, « forcément au milieu ! » */
      scene0(c,T);
      if(T>=tJe){ prMoi(c,PR_MX,PR_TOP); }
      if(T>=t9){ prTirets(c,PR_MX,PR_TOP,PR_R,'#ff8787'); prTirets(c,PR_MX,PR_TOP,PR_B,'#74c0fc'); etiqCraie(c,'9 m',175,400,50,'#ff8787'); etiqCraie(c,'9 m',445,400,50,'#74c0fc');
        ecrire(c,'Rouge : 9 m',PR_XR,140,58,'#ff8787'); ecrire(c,'Bleu : 9 m',PR_XR,230,58,'#74c0fc'); }
      if(T>=tMilieu){ croixCraie(c,PR_MX,PR_R[1],'',ME_MIL); ecrire(c,'Au milieu ?',PR_XR,420,62*zoom(T,tMilieu,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T<q){ /* « Mais les ballons sont tout en bas… et moi en haut de la colline » */
      scene0(c,T); prMoi(c,PR_MX,PR_TOP); prTirets(c,PR_MX,PR_TOP,PR_R,'#ff8787'); prTirets(c,PR_MX,PR_TOP,PR_B,'#74c0fc');
      croixCraie(c,PR_MX,PR_R[1],'',ME_MIL);
      if(T>=vBas) ecrire(c,'Ballons :',PR_XR,170,54*zoom(T,vBas,.4),CRAIE.blanc); ecrire(c,'en bas',PR_XR,240,54*zoom(T,vBas,.4),CRAIE.blanc);
      if(T>=vHaut) ecrire(c,'Moi : en haut !',PR_XR,330,58*zoom(T,vHaut,.4),'#69db7c');
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : sur la médiatrice, très longue ; le milieu n'est qu'un de ses points */
      prColline(c); prBallon(c,PR_R,'#fa5252'); prBallon(c,PR_B,'#4dabf7');
      segCraie(c,PR_MX,690,PR_MX,30,(T-finR)/.6,ME_MED,9);
      if(T>=rMilieu){ croixCraie(c,PR_MX,PR_R[1],'',ME_MIL); c.fillStyle='#1f3b2c'; c.fillRect(PR_MX+20,PR_R[1]-22,168,42); ecrire(c,'le milieu',PR_MX+28,PR_R[1],36,ME_MIL,'left'); }
      prMoi(c,PR_MX,PR_TOP,1);
      ecrire(c,'Sur la',PR_XR,140,64,ME_MED); ecrire(c,'médiatrice',PR_XR,220,64,ME_MED);
      if(T>=rMilieu){ ecrire(c,'Pas forcément',PR_XR,380,46,CRAIE.blanc); ecrire(c,'au milieu !',PR_XR,450,58,CRAIE.blanc); }
      tab.maj(); return; }
    /* ouf : il glisse le long de la médiatrice, toujours à égale distance */
    prColline(c); prBallon(c,PR_R,'#fa5252'); prBallon(c,PR_B,'#4dabf7'); segCraie(c,PR_MX,690,PR_MX,30,1,ME_MED,9);
    const u=borne01((T-oGlisse)/2.4), y=PR_TOP+230*Math.sin(u*Math.PI);
    prTirets(c,PR_MX,y,PR_R,'#ff8787'); prTirets(c,PR_MX,y,PR_B,'#74c0fc');
    codageCraie(c,PR_MX,y,PR_R[0],PR_R[1],2,CRAIE.blanc); codageCraie(c,PR_MX,y,PR_B[0],PR_B[1],2,CRAIE.blanc); prMoi(c,PR_MX,y,1);
    if(T>=oToujours){ ecrire(c,'Toujours à',PR_XR,150,60,CRAIE.ok); ecrire(c,'égale',PR_XR,225,60,CRAIE.ok); ecrire(c,'distance',PR_XR,295,60,CRAIE.ok); coche(c,PR_XR-40,380,.5); }
    if(T>=oPratique) ecrire(c,'Pratique !',PR_XR,520,70*zoom(T,oPratique,.4),CRAIE.jaune);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-verifier'), a3=dit('03-ouf'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Deux ballons,'),a0('un rouge et un bleu.')),
    ...suiteDe(ver,60,62,[a0('Je suis à 9 mètres de chacun.')],[a0('Je suis forcément au milieu !')]),
    ...suiteDe(q,60,62,[a1('Mais… les ballons'),a1('sont tout en bas.')],[a1('Et moi, je suis'),a1('en haut de la colline.')])
  ];
  qd('Question !');
  const phraseQ=[qd('Ti Margo est à 9 mètres'),qd('de chaque ballon. Où est-il ?')];
  const tq=k=>mq(k)-q;
  const choix=[['forcément au milieu',tq(13),tq(17)],['nulle part : impossible',tq(19),tq(22)],['sur la médiatrice, pas forcément au milieu',tq(24),tq(31)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('À égale distance des deux ballons,'),dr('on est sur la médiatrice.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('Elle est très longue :'),dr('le milieu n’est qu’un de ses points.')]),
    ...suiteDe(com,60,62,[a3('Je glisse le long'),a3('de la médiatrice…')],[a3('Toujours à égale distance'),a3('des deux ballons.')],[a3('Pratique pour ne pas choisir !')]),
    ...suiteDe(f,60,60,[PH(m4,'À toi : P est sur la médiatrice',[0,1,1,2,3,4,5,6]),PH(m4,'de [AB], et PA = 8 centimètres.',[7,8,10,11,13,14,15])],
      [PH(m4,'Combien mesure PB ?',[16,17,18,19])],[PH(m4,'Réponds en commentaire !',[20,21,22,22])]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<path d="M 20 225 C 70 225 90 60 135 60 C 180 60 200 225 250 225 Z" fill="#2b8a3e"/>`+
    `<ellipse cx="45" cy="185" rx="16" ry="19" fill="#fa5252"/><ellipse cx="225" cy="185" rx="16" ry="19" fill="#4dabf7"/><circle cx="135" cy="62" r="11" fill="#69db7c"/>`+
    `<text x="285" y="150" font-family="Segoe UI" font-weight="800" font-size="100" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'À 9 m des ballons :<br>au milieu ?'+PARI,mini);
  return { clips,FIN,titre:'Les deux ballons',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,ver,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinMed(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<ver) g.fier();
      else if(T<q){ T<vHaut?g.montre():g.oups(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<oPratique?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
