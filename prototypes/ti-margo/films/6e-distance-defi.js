/* ============================================================
   Série Distances 6e — ÉPISODE 04 : LE PONT DE 40 M. Outils : films/6e-commun.js + 6e-distance.js.
   Ti Margo traverse un pont de 40 m : jusqu'au milieu (20 m), puis jusqu'au milieu de ce qui reste (+ 10 m).
   Question : à combien de mètres du début est-il ? 30 m (C). Ouf : encore un milieu, puis encore un…
   il n'arrivera jamais au bout ! Commentaire : encore un milieu de ce qui reste (réponse : 35 m).
   L'ardoise est À L'ÉCHELLE : 1 m = 20 px (le pont va de x = 130 à x = 930).
   ============================================================ */
const DF_XA=130, DF_XB=930, DF_Y=400, DF_K=20;
const dfX=m=>DF_XA+m*DF_K;

function dfMargo(c,x,y,e=1.8){ c.save(); c.translate(x,y); c.scale(e,e);
  c.strokeStyle='#2f9e44'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(-22,-10); c.quadraticCurveTo(-60,-10,-52,-40); c.stroke();
  c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-30,30,30,0,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(s*11,-42,10,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(s*11+3,-41,5,0,7); c.fill(); }
  c.restore(); }
/* Le pont en bois au-dessus de la rivière (z : pop) */
function dfPont(c,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(40,DF_Y+22,976,170,18); c.fill();
  c.strokeStyle='#74c0fc'; c.lineWidth=5; c.lineCap='round'; c.beginPath();
  for(const [x,y] of [[70,DF_Y+150],[250,DF_Y+150],[740,DF_Y+150],[900,DF_Y+150]]){ c.moveTo(x,y); c.quadraticCurveTo(x+18,y-14,x+36,y); c.quadraticCurveTo(x+54,y+14,x+72,y); } c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(DF_XA-34,DF_Y-4,DF_XB-DF_XA+68,26);
  c.strokeStyle='#5c3b1e'; c.lineWidth=3; for(let k=0;k<=40;k+=2){ c.beginPath(); c.moveTo(dfX(k),DF_Y-4); c.lineTo(dfX(k),DF_Y+22); c.stroke(); }
  c.fillStyle='#5c3b1e'; for(let k=0;k<=40;k+=10){ c.fillRect(dfX(k)-6,DF_Y-58,12,56); }
  c.fillRect(DF_XA-6,DF_Y-62,DF_XB-DF_XA+12,9);
  c.fillStyle='#868e96'; c.fillRect(DF_XA-60,DF_Y+22,40,90); c.fillRect(DF_XB+20,DF_Y+22,40,90);
  c.restore(); }
/* Une petite croix jaune sur le tablier (un milieu) */
function dfCroix(c,x,coul=CRAIE.jaune,z=1){ if(z<=0) return; c.save(); c.translate(x,DF_Y+9); c.scale(Math.min(1.4,z),Math.min(1.4,z));
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-14,-14); c.lineTo(14,14); c.moveTo(-14,14); c.lineTo(14,-14); c.stroke(); c.restore(); }
const dfLerp=(T,t0,t1,a,b)=>T<=t0?a:T>=t1?b:a+(b-a)*(T-t0)/(t1-t0);

FILMS['defi']=function(outils){
  const DUR={'00-accroche':8.68,'01-calculer':9.2,'02-question':13.77,'02b-reponse':10.75,'03-ouf':5.36,'04-commentaire':9.6,'05-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'02-question':3.3,'03-ouf':.6,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cal,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortDS();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:56px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#cA span,#cB span,#cC span{font-size:54px;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-calculer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k);
  const tPont=m0(1), t40=m0(3), t40m=m0(4), tAv=m0(5), tMil=m0(7), tPuis=m0(8), tReste=m0(15);
  const c20=m1(4), c20m=m1(5), cPuis=m1(6), cReste=m1(12), cTouj=m1(15), cT20=m1(17), cNon=m1(21);
  const tC=mr(1), rReste=mr(8), r20=mr(9), rMoit=mr(11), r10=mr(13), rP=mr(14), rPlus=mr(15), rP10=mr(16), r30=mr(17), r30m=mr(18);
  const o1=m3(0), o1b=m3(2), o2=m3(3), o2b=m3(5), o3=m3(6), o3b=m3(10);
  const kMil=m4(7), kReste=m4(11), kComb=m4(13), tRep=m4(19);
  const finTitre=tAv-.08, finR=mr(6)-.08;

  /* où est Ti Margo (en mètres depuis le début du pont) */
  function ouMargo(T){
    if(T>=com) return 30;
    if(T>=ouf) return T<o2?dfLerp(T,o1,o1b+.3,30,35):T<o3?dfLerp(T,o2,o2b+.3,35,37.5):dfLerp(T,o3,o3b+.3,37.5,38.75);
    if(T>=cal) return dfLerp(T,cPuis,cReste+.3,20,30);
    return dfLerp(T,tAv,tMil+.3,0,20); }

  function dessiner(T){ const c=tab.c; tab.effacer(); const W=tab.W;
    dfPont(c,T>=tPont?zoom(T,tPont,.4):(T<acc+.6?0:0));
    const mM=ouMargo(T);
    if(T>=com){ /* le commentaire : encore un milieu de ce qui reste */
      dfCroix(c,dfX(20)); dfCroix(c,dfX(30));
      dsAcc(c,dfX(0),dfX(30),DF_Y-130,'30 m',DS_LONG,false,76);
      if(T>=kReste) dsAcc(c,dfX(30),dfX(40),DF_Y-130,'reste',CRAIE.ret,false,70,(T-kReste)/.3);
      if(T>=kMil) dfCroix(c,dfX(35),CRAIE.ret,zoom(T,kMil,.4));
      if(T>=kComb) dsAcc(c,dfX(0),dfX(35),DF_Y+40,'? m',CRAIE.jaune,true,80,(T-kComb)/.3);
      dfMargo(c,dfX(mM),DF_Y-6); tab.maj(); return; }
    if(T>=ouf){ /* encore un milieu, puis encore un… jamais au bout */
      dfCroix(c,dfX(20)); dfCroix(c,dfX(30));
      if(T>=o1) dfCroix(c,dfX(35),CRAIE.ret,zoom(T,o1,.4));
      if(T>=o2) dfCroix(c,dfX(37.5),CRAIE.ret,zoom(T,o2,.4));
      if(T>=o3) dfCroix(c,dfX(38.75),CRAIE.ret,zoom(T,o3,.4));
      if(T>=o3) ecrire(c,'jamais au bout !',W/2,110,84*zoom(T,o3,.4),CRAIE.faux);
      dfMargo(c,dfX(mM),DF_Y-6); tab.maj(); return; }
    if(T>=finR){ /* la réponse : 20 jusqu'au milieu, il reste 20, la moitié 10 : 30 m */
      dfCroix(c,dfX(20));
      dsAcc(c,dfX(0),dfX(20),DF_Y-130,'20 m',DS_LONG,false,76);
      if(T>=rReste) dsAcc(c,dfX(20),dfX(40),DF_Y-130,T>=r20?'reste 20':'reste',CRAIE.ret,false,70,(T-rReste)/.3);
      if(T>=r10) dsAcc(c,dfX(20),dfX(30),DF_Y+40,'10',CRAIE.ret,true,80,(T-r10)/.3);
      if(T>=rP) dsProg(c,[[rP,'20'],[rPlus,'20 +'],[rP10,'20 + 10'],[r30,'20 + 10 = 30'],[r30m,'20 + 10 = 30 m']],T,W/2,70,80,CRAIE.jaune);
      dfCroix(c,dfX(30));
      dfMargo(c,dfX(mM),DF_Y-6); tab.maj(); return; }
    if(T>=cal){ /* le milieu à 20 m… puis la moitié de ce qui reste : toujours 20 m ? */
      dfCroix(c,dfX(20));
      if(T>=c20) dsAcc(c,dfX(0),dfX(20),DF_Y-130,T>=c20m?'20 m':'20',DS_LONG,false,76);
      if(T>=cPuis) dsAcc(c,dfX(20),dfX(40),DF_Y-130,'',CRAIE.ret,false,54,(T-cPuis)/.3);
      if(T>=cTouj) dsProg(c,[[cTouj,'toujours'],[cT20,'toujours 20 m'],[cNon,'toujours 20 m ?']],T,W/2,70,80,CRAIE.faux);
      dfMargo(c,dfX(mM),DF_Y-6); tab.maj(); return; }
    /* l'accroche : le pont de 40 m, puis le milieu, puis ce qui reste */
    if(T>=t40) dsAcc(c,dfX(0),dfX(40),DF_Y+40,T>=t40m?'40 m':'40',DS_LONG,true,80);
    if(T>=tMil) dfCroix(c,dfX(20),CRAIE.jaune,zoom(T,tMil,.4));
    if(T>=tReste) dsAcc(c,dfX(20),dfX(40),DF_Y-130,'?',CRAIE.ret,false,84,(T-tReste)/.3);
    dfMargo(c,dfX(mM),DF_Y-6);
    tab.maj();
  }

  const a0=dit('00-accroche'), qd=dit('02-question');
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Ce pont mesure'),dsP(m0,'40 mètres.',[3,4])),
    ...suiteDe(cal,60,62,[dsP(m0,'J’avance jusqu’au milieu.',[5,6,7])],[dsP(m0,'Puis encore jusqu’au milieu',[8,9,10,11]),dsP(m0,'de ce qui reste.',[12,13,14,15])]),
    ...suiteDe(q,60,62,[dsP(m1,'Le milieu, c’est à 20 mètres.',[0,1,2,3,4,5])],[dsP(m1,'Puis la moitié de ce qui reste…',[6,7,8,9,10,11,12])],
      [dsP(m1,'Je suis toujours à 20 mètres',[13,14,15,16,17,18]),dsP(m1,'du début, non ?',[19,20,21,21])]),
    ...suiteDe(ouf,60,62,[dsP(mr,'Il en reste 20,',[6,7,8,9]),dsP(mr,'la moitié fait 10.',[10,11,12,13])],[dsP(mr,'20 + 10 = 30 mètres',[14,15,16,16,17,18]),dsP(mr,'du début.',[19,20])]),
    ...suiteDe(com,60,62,[dsP(m3,'Encore un milieu, puis encore un…',[0,1,2,3,4,5])],[dsP(m3,'Je n’arriverai jamais au bout !',[6,7,8,9,10,10])]),
    ...suiteDe(f,60,60,[dsP(m4,'À toi : Ti Margo fait encore',[0,1,1,2,3,4,5]),dsP(m4,'un milieu de ce qui reste.',[6,7,8,9,10,11])],
      [dsP(m4,'À combien de mètres',[12,13,14,15]),dsP(m4,'du début est-il ?',[16,17,18,18])],[dsP(m4,'Réponds en commentaire !',[19,20,21,21])])
  ];
  qd('Question !');
  const phraseQ=[qd('À combien de mètres'),qd('du début du pont'),qd('est Ti Margo ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=dsP(mr,'20 mètres jusqu’au milieu.',[2,3,4,5]);
  const tq=k=>mq(k)-q;
  const choix=[['20 mètres',tq(13),tq(14)],['10 mètres',tq(16),tq(17)],['30 mètres',tq(19),tq(20)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="20" y="150" width="290" height="80" rx="10" fill="#1971c2"/>`+
    `<rect x="35" y="140" width="260" height="14" fill="#8a5a2b"/>`+
    `<path d="M35 120 Q35 108 47 108 L153 108 Q165 108 165 96 Q165 108 177 108 L283 108 Q295 108 295 120" fill="none" stroke="#8ce99a" stroke-width="6" stroke-linecap="round"/>`+
    `<text x="165" y="80" font-family="Segoe UI" font-weight="800" font-size="40" fill="#8ce99a" text-anchor="middle">40 m</text>`+
    `<text x="165" y="205" font-family="Segoe UI" font-weight="800" font-size="40" fill="#ffd43b" text-anchor="middle">? m</text></svg>`;
  poserMiniature(outils,acc+1,'Où est<br>Ti Margo ?',mini);
  return { clips,FIN,titre:'Le pont de 40 m',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cal,q,r,finR,ouf,com,f],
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
      else if(T<cal){ T<tPuis?g.ouvre():g.montre(); }
      else if(T<q){ T<cTouj?g.montre():g.reflechit(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com){ T<o3?g.montre():g.oups(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
