/* ============================================================
   Série Distances 6e — ÉPISODE 02 : PILE AU MILIEU ? Outils : films/6e-commun.js + 6e-distance.js.
   Deux copains à 8 m l'un de l'autre. Ti Margo monte sur la branche juste au-dessus : à 5 m de chacun… le milieu ?
   Non (C) : le milieu est SUR le segment, à 4 m de chacun. Il redescend : 4 m d'un côté, 4 m de l'autre.
   Commentaire : [AB] mesure 15 cm ; à combien de A est son milieu ?
   L'ardoise est À L'ÉCHELLE : 8 m = 676 px, la branche à 3 m au-dessus du milieu (3, 4, 5 : 5 m de chacun).
   ============================================================ */
const MI_XA=190, MI_XB=866, MI_Y=400, MI_M=(MI_XA+MI_XB)/2, MI_PX=(MI_XB-MI_XA)/8, MI_YH=MI_Y-3*MI_PX;

/* Un copain (vu de face) debout en x, les pieds sur y */
function miCopain(c,x,y,coul,peau='#c68642',z=1,e=1.45){ if(z<=0) return; const k=Math.min(1.3,z)*e; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle=coul; c.beginPath(); c.moveTo(-34,0); c.lineTo(34,0); c.lineTo(24,-90); c.lineTo(-24,-90); c.closePath(); c.fill();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-118,30,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-126,31,Math.PI,0); c.fill();
  c.beginPath(); c.arc(-10,-116,4,0,7); c.arc(10,-116,4,0,7); c.fill(); c.restore(); }
/* Le petit Ti Margo de l'ardoise : un rond vert, deux yeux, une queue */
function miMargo(c,x,y,z=1,e=1.5){ if(z<=0) return; const k=Math.min(1.3,z)*e; c.save(); c.translate(x,y); c.scale(k,k);
  c.strokeStyle='#2f9e44'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(22,-10); c.quadraticCurveTo(60,-10,52,-40); c.stroke();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-30,30,30,0,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(s*11,-42,10,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(s*11,-41,5,0,7); c.fill(); }
  c.restore(); }
/* L'arbre : le tronc à droite, la branche qui passe juste au-dessus du milieu */
function miArbre(c,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u);
  c.strokeStyle='#8a5a2b'; c.lineCap='round'; c.lineWidth=34; c.beginPath(); c.moveTo(790,MI_Y); c.lineTo(790,70); c.stroke();
  c.lineWidth=18; c.beginPath(); c.moveTo(790,MI_YH-6); c.quadraticCurveTo(640,MI_YH+6,420,MI_YH+2); c.stroke();
  c.fillStyle='#2f9e44'; for(const [x,y,r] of [[790,60,62],[725,85,44],[858,90,44],[525,MI_YH-26,26],[610,MI_YH-16,24]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.restore(); }
function miSol(c,W){ c.strokeStyle='#8ce99a'; c.lineWidth=6; c.beginPath(); c.moveTo(40,MI_Y); c.lineTo(W-40,MI_Y); c.stroke(); }
/* Un pointillé de (x1,y1) à (x2,y2), avec sa mesure au milieu (décalée de dx, dy) */
function miPointille(c,x1,y1,x2,y2,u,coul,txt,dx=0,dy=0,taille=60){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=7; c.setLineDash([18,14]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); c.setLineDash([]);
  if(txt&&u>=1) ecrire(c,txt,(x1+x2)/2+dx,(y1+y2)/2+dy,taille,coul); }

FILMS['milieu']=function(outils){
  const DUR={'00-accroche':6.01,'01-placer':8.6,'02-question':20.16,'02b-reponse':10.41,'03-ouf':8.57,'04-commentaire':8.98,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'02-question':3.3,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,pla,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortDS();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#cA span,#cB span,#cC span{font-size:44px;line-height:1.1;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-placer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k);
  const tCop=m0(2), t8=m0(5), t8m=m0(6), tJe=m0(10), tPile=m0(13), tMil0=m0(15);
  const tMonte=m1(1), tBranche=m1(4), tDessus=m1(6), t5=m1(10), t5m=m1(11), tChac=m1(13), tMil1=m1(16), tNon=m1(17);
  const tC=mr(1), rSeg=mr(7), r4=mr(9), r4m=mr(10), rHaut=mr(13), rEgal=mr(17), rMais=mr(19), rMil=mr(22);
  const oDesc=m3(1), o4a=m3(2), o4am=m3(3), o4b=m3(6), o4bm=m3(7), oPile=m3(14);
  const c15=m4(7), c15m=m4(8), cComb=m4(10), cMil=m4(15), tRep=m4(16);
  const finTitre=tJe-.08, finR=r4-.08;

  /* la scène : le sol, les deux copains (A et B), la mesure de 8 m */
  function decor(c,T,W,{arbre=0,lettres=true}={}){ miSol(c,W); miArbre(c,arbre);
    miCopain(c,MI_XA,MI_Y,'#e64980','#f1c27d',T>=tCop?1:0); miCopain(c,MI_XB,MI_Y,'#1c7ed6','#8d5524',T>=tCop?1:0);
    if(lettres&&T>=tCop){ ecrire(c,'A',MI_XA-70,MI_Y-40,70,CRAIE.blanc); ecrire(c,'B',MI_XB+70,MI_Y-40,70,CRAIE.blanc); } }

  function dessiner(T){ const c=tab.c; tab.effacer(); const W=tab.W;
    if(T>=com){ /* le commentaire : [AB] = 15 cm, où est le milieu ? */
      const xa=150, xb=906, y=300;
      dsSeg(c,xa,y,xb,y,1,DS_SEG,12,true); dsPoint(c,xa,y,'A'); dsPoint(c,xb,y,'B');
      if(T>=c15) dsAcc(c,xa,xb,y+110,T>=c15m?'15 cm':'15',DS_LONG,true,72);
      if(T>=cComb) dsAcc(c,xa,(xa+xb)/2,y-50,'? cm',CRAIE.jaune,false,76,(T-cComb)/.3);
      if(T>=cMil) dsPoint(c,(xa+xb)/2,y,'M ?',CRAIE.jaune,zoom(T,cMil,.4));
      tab.maj(); return; }
    if(T>=ouf){ /* il redescend : 4 m d'un côté, 4 m de l'autre */
      decor(c,T,W,{arbre:1});
      const u=Math.min(1,Math.max(0,(T-oDesc)/1.2)); miMargo(c,MI_M,MI_YH+(MI_Y-MI_YH)*u);
      dsSeg(c,MI_XA,MI_Y,MI_M-40,MI_Y,(T-o4a)/.5,DS_SEG,10); dsSeg(c,MI_M+40,MI_Y,MI_XB,MI_Y,(T-o4b)/.5,DS_SEG,10);
      if(T>=o4a) dsAcc(c,MI_XA,MI_M,MI_Y+70,T>=o4am?'4 m':'4',DS_LONG,true,64);
      if(T>=o4b) dsAcc(c,MI_M,MI_XB,MI_Y+70,T>=o4bm?'4 m':'4',DS_LONG,true,64);
      if(T>=oPile) ecrire(c,'pile au milieu !',245,70,62*zoom(T,oPile,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=finR){ /* la réponse : le milieu est sur le segment, à 4 m ; là-haut, égale distance mais pas le milieu */
      decor(c,T,W,{arbre:1});
      dsSeg(c,MI_XA,MI_Y,MI_XB,MI_Y,1,DS_SEG,10);
      dsPoint(c,MI_M,MI_Y,'',CRAIE.jaune,zoom(T,finR,.4));
      if(T>=r4) dsAcc(c,MI_XA,MI_M,MI_Y+70,T>=r4m?'4 m':'4',DS_LONG,true,64);
      if(T>=r4) dsAcc(c,MI_M,MI_XB,MI_Y+70,T>=r4m?'4 m':'4',DS_LONG,true,64);
      miMargo(c,MI_M,MI_YH,T>=rHaut?zoom(T,rHaut,.4):1);
      if(T>=rEgal){ miPointille(c,MI_M,MI_YH,MI_XA,MI_Y-150,1,CRAIE.ret,'5 m',-50,-30); miPointille(c,MI_M,MI_YH,MI_XB,MI_Y-150,1,CRAIE.ret,'5 m',-30,-48); }
      if(T>=rMais) ecrire(c,'pas le milieu !',235,70,60*zoom(T,rMais,.4),CRAIE.faux);
      if(T>=rMil){ c.strokeStyle=CRAIE.faux; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(MI_M-55,MI_YH-95); c.lineTo(MI_M+55,MI_YH+15); c.moveTo(MI_M+55,MI_YH-95); c.lineTo(MI_M-55,MI_YH+15); c.stroke(); }
      tab.maj(); return; }
    /* l'accroche et la montée sur la branche */
    decor(c,T,W,{arbre:T>=pla?(T-tBranche)/.4:0});
    if(T>=t8) dsAcc(c,MI_XA,MI_XB,MI_Y+70,T>=t8m?'8 m':'8',DS_LONG,true,64);
    if(T<pla){ if(T>=tPile) ecrire(c,'?',MI_M,MI_Y-90,150*zoom(T,tPile,.5),CRAIE.jaune); }
    else {
      const u=Math.min(1,Math.max(0,(T-tMonte)/(tDessus-tMonte))); miMargo(c,MI_M,MI_Y+(MI_YH-MI_Y)*u);
      miPointille(c,MI_M,MI_YH,MI_XA,MI_Y-150,(T-t5)/.4,CRAIE.ret,T>=t5m?'5 m':'5',-50,-30);
      miPointille(c,MI_M,MI_YH,MI_XB,MI_Y-150,(T-t5)/.4,CRAIE.ret,T>=t5m?'5 m':'5',-30,-48);
      if(T>=tMil1) ecrire(c,'le milieu ?',215,70,66*zoom(T,tMil1,.4),CRAIE.jaune);
    }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-placer'), qd=dit('02-question');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Mes deux copains sont'),dsP(m0,'à 8 mètres l’un de l’autre.',[4,5,6,7,8,9])),
    ...suiteDe(pla,60,62,[dsP(m0,'Je veux m’asseoir',[10,11,12]),dsP(m0,'pile au milieu.',[13,14,15])]),
    ...suiteDe(q,60,62,[a1('Je monte sur la branche,'),a1('juste au-dessus.')],[dsP(m1,'Je suis à 5 mètres de chacun !',[7,8,9,10,11,12,13,13])],[dsP(m1,'C’est le milieu, non ?',[14,15,16,17,17])]),
    ...suiteDe(ouf,60,62,[dsP(mr,'à 4 mètres de chacun.',[8,9,10,11,12])],[dsP(mr,'Là-haut, je suis à égale distance…',[13,14,15,16,17,18])],[dsP(mr,'mais pas au milieu !',[19,20,21,22])]),
    ...suiteDe(com,60,62,[dsP(m3,'Je redescends.',[0,1])],[dsP(m3,'4 mètres d’un côté,',[2,3,4,5]),dsP(m3,'4 mètres de l’autre.',[6,7,8,9])],[dsP(m3,'Cette fois, je suis pile au milieu !',[10,11,12,13,14,15,16])]),
    ...suiteDe(f,60,60,[dsP(m4,'À toi : le segment [AB]',[0,1,1,2,3,4]),dsP(m4,'mesure 15 centimètres.',[6,7,8])],
      [dsP(m4,'À combien de A est son milieu ?',[9,10,11,12,13,14,15,15])],[dsP(m4,'Réponds en commentaire !',[16,17,18,18])])
  ];
  qd('Question !');
  const phraseQ=[qd('Sur la branche,'),qd('Ti Margo est à 5 mètres'),qd('de chaque copain.'),qd('Est-il au milieu ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=dsP(mr,'Le milieu est sur le segment.',[2,3,4,5,6,7]);
  const tq=k=>mq(k)-q;
  const choix=[['oui, il est à 5 m de chacun',tq(16),tq(17)],['oui, il est au-dessus du centre',tq(25),tq(26)],['non, il n’est pas sur le segment',tq(32),tq(33)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="40" y1="200" x2="290" y2="200" stroke="#ffd43b" stroke-width="7"/>`+
    `<line x1="165" y1="88" x2="45" y2="190" stroke="#ff922b" stroke-width="5" stroke-dasharray="12 9"/><line x1="165" y1="88" x2="285" y2="190" stroke="#ff922b" stroke-width="5" stroke-dasharray="12 9"/>`+
    `<circle cx="165" cy="72" r="22" fill="#69db7c" stroke="#2b8a3e" stroke-width="3"/><circle cx="157" cy="66" r="6" fill="#fff"/><circle cx="173" cy="66" r="6" fill="#fff"/>`+
    `<text x="72" y="130" font-family="Segoe UI" font-weight="800" font-size="34" fill="#ff922b" text-anchor="middle">5 m</text><text x="258" y="130" font-family="Segoe UI" font-weight="800" font-size="34" fill="#ff922b" text-anchor="middle">5 m</text></svg>`;
  poserMiniature(outils,acc+1,'5 m de chacun :<br>pile au milieu ?',mini);
  return { clips,FIN,titre:'Pile au milieu ?',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,pla,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<pla) g.ouvre();
      else if(T<q){ T<tMil1?g.montre():g.reflechit(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf){ T<rMais?g.montre():g.oups(); }
      else if(T<com){ T<oPile?g.montre():g.fier(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
