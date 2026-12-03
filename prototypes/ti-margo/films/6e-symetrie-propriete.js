/* ============================================================
   Série Symétrie 6e — ÉPISODE 05 : LE JUMEAU DU CARRÉ. Outils : films/6e-commun.js + 6e-symetrie.js.
   Ti Margo trace un carré de 4 cm et croit que son symétrique sera « plus grand, puisqu'il est plus loin ».
   Il mesure le côté de l'image : 4 cm (A). La symétrie conserve les longueurs : retournée, pas agrandie.
   Même taille, même aire, mêmes angles droits : un jumeau parfait. Commentaire : un triangle de périmètre 15 cm ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le texte EN HAUT (centré), la figure dessous : l'axe à x = 528, 1 cm = 45 px */
const PR_XA=528, PR_CM=52, PR_Y=300, PR_D=100, PR_XT=528;
const PR_C=4*PR_CM;                                   /* le côté du carré : 4 cm */
const PR_G=[PR_XA-PR_D-PR_C, PR_Y];                   /* coin haut-gauche du carré de départ */

function prCarre(c,x,y,a,coul,op=.45,pointille=false){ c.save(); if(pointille) c.setLineDash([18,12]);
  polyCraie(c,[[x,y],[x+a,y],[x+a,y+a],[x,y+a]],coul,op,6); c.restore(); }
/* le coin colorié (près de l'axe) : il montre que l'image est RETOURNÉE */
function prCoin(c,x,y,a,versDroite){ const k=a*.28, xc=versDroite?x+a:x, s=versDroite?-1:1;
  c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(xc,y); c.lineTo(xc+s*k,y); c.lineTo(xc,y+k); c.closePath(); c.fill(); }
function prDepart(c){ prCarre(c,PR_G[0],PR_G[1],PR_C,SY_FIG,.5); prCoin(c,PR_G[0],PR_G[1],PR_C,true); }
function prImage(c,op=.45){ const x=2*PR_XA-PR_G[0]-PR_C; prCarre(c,x,PR_Y,PR_C,SY_IMG,op); prCoin(c,x,PR_Y,PR_C,false); }
function prCote(c,x1,x2,y,txt,coul,taille=46){ c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x1,y-12); c.lineTo(x1,y+12); c.moveTo(x1,y); c.lineTo(x2,y); c.moveTo(x2,y-12); c.lineTo(x2,y+12); c.stroke();
  if(txt) etiqCraie(c,txt,(x1+x2)/2,y+44,taille,coul); }

FILMS['propriete']=function(outils){
  const DUR={'00-accroche':9.75,'01-mesurer':2.82,'02-question':18.27,'02b-reponse':8.05,'03-ouf':6.23,'04-commentaire':9.96,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.4,'01-mesurer':.5,'02-question':3.3,'02b-reponse':.6,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,tes,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortSym();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-mesurer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);

  const tTrace=m0(1), t4=m0(5), tConstruis=m0(10), tGrand=m0(16), tLoin=m0(22);
  const tMesure=m1(1), tCote=m1(3);
  const tA=mr(1), rConserve=mr(4), rRet=mr(9), rAgr=mr(12);
  const oTaille=m3(0), oAire=m3(2), oAngles=m3(4), oJumeau=m3(11);
  const c15=m4(8), cQuel=m4(10), tRep=m4(17);
  const finTitre=tTrace-.08, finR=rConserve-.08;
  const XI=2*PR_XA-PR_G[0]-PR_C, YB=PR_Y+PR_C;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : un triangle de périmètre 15 cm, et son symétrique */
      const tri=[[150,560],[420,560],[300,330]];
      axeCraie(c,PR_XA,290,650,1,false,SY_AXE,6); polyCraie(c,tri,SY_FIG,.45,6);
      etiqCraie(c,'?',2*PR_XA-300,470,100,SY_IMG);
      if(T>=c15){ ecrire(c,'Périmètre :',PR_XT-150,120,54,CRAIE.blanc); ecrire(c,'15 cm',PR_XT+170,120,70*zoom(T,c15,.4),SY_EGAL); }
      if(T>=cQuel){ ecrire(c,'Et son symétrique ?',PR_XT,215,58*zoom(T,cQuel,.4),CRAIE.jaune); }
      tab.maj(); return; }
    axeCraie(c,PR_XA,280,650,1,false,SY_AXE,6);
    if(T<q){ /* il trace, croit l'image plus grande, puis mesure */
      if(T>=tTrace){ const u=borne01((T-tTrace)/.6); c.globalAlpha=u; prDepart(c); c.globalAlpha=1; }
      if(T>=t4) prCote(c,PR_G[0],PR_G[0]+PR_C,YB+30,'4 cm',SY_EGAL);
      if(T>=tConstruis&&T<tMesure){ /* ce qu'il imagine : un carré plus grand, en pointillé */
        const a=PR_C*1.5, x=XI-10; prCarre(c,x,PR_Y-25,a*zoom(T,tConstruis,.5),SY_IMG,.15,true); }
      if(T>=tLoin&&T<tMesure){ c.save(); c.setLineDash([10,8]); segCraie(c,PR_G[0]+PR_C,PR_Y+PR_C/2,PR_XA,PR_Y+PR_C/2,1,CRAIE.gris,4); c.restore(); }
      if(T>=tMesure){ prImage(c); prCote(c,XI,XI+PR_C*borne01((T-tMesure)/.6),YB+30,T>=tCote?'?':'',CRAIE.jaune,54); }
      if(T>=t4&&T<tGrand) ecrire(c,'Carré de 4 cm',PR_XT,140,62*zoom(T,t4,.4),SY_FIG);
      if(T>=tGrand&&T<tMesure){ ecrire(c,'Plus grand,',PR_XT,120,60*zoom(T,tGrand,.4),CRAIE.jaune); ecrire(c,'c’est sûr ?',PR_XT,205,60,CRAIE.jaune); }
      if(T>=tMesure){ ecrire(c,'Je mesure…',PR_XT,150,62,CRAIE.blanc); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : 4 cm aussi ; retournée, pas agrandie */
      prDepart(c); prImage(c); prCote(c,PR_G[0],PR_G[0]+PR_C,YB+30,'4 cm',SY_EGAL);
      if(T>=rConserve) prCote(c,XI,XI+PR_C,YB+30,'4 cm',SY_EGAL);
      if(T>=rConserve){ ecrire(c,'Même longueur :',PR_XT,115,56*zoom(T,rConserve,.4),CRAIE.ok); ecrire(c,'4 cm',PR_XT,195,66,CRAIE.ok); }
      if(T>=rRet){ const z=zoom(T,rRet,.4); c.strokeStyle=CRAIE.jaune; c.lineWidth=5; [[PR_G[0]+PR_C-25,PR_Y+25],[XI+25,PR_Y+25]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,40*z,0,7); c.stroke(); }); }
      tab.maj(); return; }
    /* ouf : même taille, même aire, mêmes angles droits */
    prDepart(c); prImage(c,T>=oAire?.75:.45);
    prCote(c,PR_G[0],PR_G[0]+PR_C,YB+30,'4 cm',SY_EGAL); prCote(c,XI,XI+PR_C,YB+30,'4 cm',SY_EGAL);
    if(T>=oAngles){ [[PR_G[0],PR_Y,1,1],[PR_G[0]+PR_C,PR_Y,-1,1],[PR_G[0],YB,1,-1],[PR_G[0]+PR_C,YB,-1,-1],[XI,PR_Y,1,1],[XI+PR_C,PR_Y,-1,1],[XI,YB,1,-1],[XI+PR_C,YB,-1,-1]]
      .forEach(([x,y,sx,sy])=>angleDroitCraie(c,x,y,sx,0,0,sy,26,CRAIE.blanc)); }
    if(T>=oTaille&&T<oJumeau){ ecrire(c,'Même taille, même aire,',PR_XT,115,50,CRAIE.blanc); if(T>=oAngles) ecrire(c,'mêmes angles droits',PR_XT,195,50*zoom(T,oAngles,.4),CRAIE.blanc); }
    if(T>=oJumeau){ ecrire(c,'Un jumeau',PR_XT,115,62*zoom(T,oJumeau,.4),CRAIE.ok); ecrire(c,'parfait !',PR_XT,200,62,CRAIE.ok); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-mesurer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Je trace')),
    ...suiteDe(tes,60,62,[a0('un carré de 4 centimètres de côté.')],[a0('Je construis son symétrique :'),a0('il sera plus grand, c’est sûr,')],[a0('il est plus loin !')]),
    ...suiteDe(q,60,62,[a1('Je mesure le côté de l’image…')])
  ];
  qd('Question !');
  const phraseQ=[qd('Un carré a des côtés de 4 centimètres.'),qd('Combien mesure un côté'),qd('de son symétrique ?')];
  const tq=k=>mq(k)-q;
  const choix=[['4 centimètres',tq(16),tq(18)],['8 centimètres',tq(19),tq(21)],['2 centimètres',tq(22),tq(24)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('La'); const rep=[dr('La symétrie conserve'),dr('les longueurs.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('L’image est retournée,'),dr('mais pas agrandie.')]),
    ...suiteDe(com,60,62,[a3('Même taille, même aire,'),a3('mêmes angles droits.')],[a3('Mon carré a un jumeau parfait !')]),
    ...suiteDe(f,60,60,[a4('À toi : un triangle a un périmètre'),a4('de 15 centimètres.')],[a4('Quel est le périmètre'),a4('de son symétrique ?')],[a4('Réponds en commentaire !')]));

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="165" y1="28" x2="165" y2="222" stroke="#f783ac" stroke-width="5"/>`+
    `<rect x="40" y="80" width="90" height="90" fill="#74c0fc" fill-opacity=".55" stroke="#74c0fc" stroke-width="6"/>`+
    `<text x="85" y="205" font-family="Segoe UI" font-weight="800" font-size="30" fill="#8ce99a" text-anchor="middle">4 cm</text>`+
    `<text x="245" y="160" font-family="Segoe UI" font-weight="800" font-size="90" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Plus loin…<br>donc plus grand ?'+PARI,mini);
  return { clips,FIN,titre:'Le jumeau du carré',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,tes,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinSym(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<tes){ T<tGrand?g.montre():g.fier(); }
      else if(T<q) g.reflechit();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<ouf){ T<rAgr?g.montre():g.oups(); }
      else if(T<com){ T<oJumeau?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
