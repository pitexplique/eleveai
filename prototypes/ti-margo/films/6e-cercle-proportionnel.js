/* ============================================================
   Série Cercle 6e — ÉPISODE 04 : LA ROUE DE TROTTINETTE. Outils : films/6e-commun.js + 6e-cercle.js.
   Roue de 10 cm : tour 31,4 cm. Ti Margo achète une roue de 20 cm et ajoute « 10 cm au tour » : 41,4 cm.
   Non : le tour est proportionnel au diamètre, diamètre doublé, tour doublé : 31,4 × 2 = 62,8 cm (B).
   La roue déroule son tour en segment : deux petits tours mis bout à bout. Commentaire : roue de 30 cm ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Les roues et leurs tours déroulés à gauche (1 cm = 8 px), le texte à droite */
const PR_X0=60, PR_K=10, PR_XR=830;
const PR_TOUR='#ffd43b', PR_TOUR2='#ffe8a1';

/* Une roue de diamètre d (cm) posée sur la ligne y, centre en x ; a = angle de rotation */
function prRoue(c,x,y,d,a=0,jante='#ced4da'){ const r=d*PR_K/2, cy=y-r;
  c.fillStyle='#212529'; c.beginPath(); c.arc(x,cy,r,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,cy,r*.8,0,7); c.fill();
  c.strokeStyle=jante; c.lineWidth=4; c.beginPath(); c.arc(x,cy,r*.8,0,7); c.stroke();
  for(let k=0;k<6;k++){ const b=a+k*Math.PI/3; c.beginPath(); c.moveTo(x,cy); c.lineTo(x+r*.8*Math.cos(b),cy+r*.8*Math.sin(b)); c.stroke(); }
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x,cy,Math.max(5,r*.12),0,7); c.fill(); }
/* La roue de diamètre d fait u tour(s) depuis x0 : elle laisse son tour déroulé (un trait jaune) */
function prRouler(c,y,d,u,coul=PR_TOUR){ const L=Math.PI*d*PR_K, x=PR_X0+L*Math.max(0,Math.min(1,u));
  if(u>0) segCraie(c,PR_X0,y,x,y,1,coul,10); prRoue(c,x+d*PR_K/2,y,d,(x-PR_X0)/(d*PR_K/2)); return x; }
function prDiam(c,x,y,d,coul=CE_DIAM){ const r=d*PR_K/2; segCraie(c,x-r,y-r,x+r,y-r,1,coul,6); }

FILMS['proportionnel']=function(outils){
  const DUR={'00-accroche':11.28,'01-calculer':8.23,'02-question':19.11,'02b-reponse':12.37,'03-ouf':5.99,'04-commentaire':8.13,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-calculer':.7,'02-question':3.3,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cal,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const PH=(mk,txt,idx)=>{ const tm=idx.map(mk); return [tm[0],tm[tm.length-1],txt,tm]; };

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCercle();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#carte .choix{font-size:48px!important;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-calculer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const t10=m0(5), tSon=m0(9), t31=m0(12), tAch=m0(16), t20=m0(20);
  const c10=m1(0), cDonc=m1(6), c10b=m1(7), c41=m1(13);
  const tB=mr(1), rDiam=mr(8), rTour=mr(10), r31=mr(12), r2=mr(16), r62=mr(17);
  const oAv=m3(4), oDeux=m3(5), oWou=m3(12);
  const k30=m4(5), kTour=m4(12), tRep=m4(13);
  const finTitre=tSon-.08, finR=rDiam-.08;
  const Y1=225, Y2=590;   /* la petite roue (10 cm) roule sur Y1, la grande (20 cm) sur Y2 */
  const L1=Math.PI*10*PR_K, L2=Math.PI*20*PR_K;

  function cote(c,x1,x2,y,txt,coul,z=1){ segCraie(c,x1,y,x2,y,1,coul,4); segCraie(c,x1,y-12,x1,y+12,1,coul,4); segCraie(c,x2,y-12,x2,y+12,1,coul,4);
    ecrire(c,txt,(x1+x2)/2,y+36,52*z,coul); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : une roue de 30 cm */
      if(T>=k30){ const z=zoom(T,k30,.4); prRoue(c,330,600,30); prDiam(c,330,600,30); ecrire(c,'30 cm',330,600-30*PR_K-40,62*z,CE_DIAM);
        ecrire(c,'Diamètre :',PR_XR,150,66,CE_DIAM); ecrire(c,'30 cm',PR_XR,235,84*z,CE_DIAM); }
      if(T>=kTour){ const z=zoom(T,kTour,.4); ecrire(c,'Tour ?',PR_XR,420,92*z,CRAIE.jaune); }
      tab.maj(); return; }
    if(T<cal){ /* la petite roue : 10 cm, elle roule, son tour = 31,4 cm ; puis la grande roue de 20 cm */
      if(T<t31) { prRoue(c,PR_X0+50,Y1,10); }
      if(T>=t10){ if(T<t31) prDiam(c,PR_X0+50,Y1,10); ecrire(c,'Diamètre :',PR_XR,120,62,CE_DIAM); ecrire(c,'10 cm',PR_XR,195,80*zoom(T,t10,.4),CE_DIAM); }
      if(T>=t31){ prRouler(c,Y1,10,(T-t31)/1.0); cote(c,PR_X0,PR_X0+L1,Y1+30,'31,4 cm',PR_TOUR);
        ecrire(c,'Tour :',PR_XR,300,62,PR_TOUR); ecrire(c,'31,4 cm',PR_XR,375,80*zoom(T,t31,.4),PR_TOUR); }
      if(T>=t20){ const z=zoom(T,t20,.4); prRoue(c,PR_X0+100,Y2,20); prDiam(c,PR_X0+100,Y2,20); ecrire(c,'20 cm',PR_X0+300,Y2-100,56*z,CE_DIAM);
        ecrire(c,'Nouvelle :',PR_XR,480,62,CRAIE.blanc); ecrire(c,'20 cm',PR_XR,555,80*z,CE_DIAM); }
      tab.maj(); return; }
    if(T<q){ /* le faux calcul : + 10 cm au diamètre, donc + 10 cm au tour ? */
      prRouler(c,Y1,10,1); cote(c,PR_X0,PR_X0+L1,Y1+30,'31,4 cm',PR_TOUR);
      prRoue(c,PR_X0+100,Y2,20); prDiam(c,PR_X0+100,Y2,20); ecrire(c,'20 cm',PR_X0+300,Y2-100,56,CE_DIAM);
      ecrire(c,'Diamètre',PR_XR,110,62,CE_DIAM); ecrire(c,'+ 10 cm',PR_XR,185,80*zoom(T,c10,.4),CE_DIAM);
      if(T>=c10b){ const z=zoom(T,c10b,.4); segCraie(c,PR_X0+L1,Y1,PR_X0+L1+10*PR_K,Y1,Math.min(1,(T-c10b)/.4),CRAIE.faux,10);
        ecrire(c,'Tour',PR_XR,300,62,PR_TOUR); ecrire(c,'+ 10 cm ?',PR_XR,375,80*z,PR_TOUR); }
      if(T>=c41){ const z=zoom(T,c41,.4); ecrire(c,'41,4 cm !',PR_XR,500,84*z,CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : la grande roue roule, son tour = 2 petits tours bout à bout */
      prRouler(c,Y1,10,1); cote(c,PR_X0,PR_X0+L1,Y1+30,'31,4 cm',PR_TOUR);
      if(T>=rDiam){ ecrire(c,'Diamètre',PR_XR,90,54,CE_DIAM); ecrire(c,'doublé,',PR_XR,148,54,CE_DIAM); }
      const u=T>=rTour?(T-rTour)/1.4:0;
      if(u<=0){ prRoue(c,PR_X0+100,Y2,20); prDiam(c,PR_X0+100,Y2,20); }
      else { prRouler(c,Y2,20,u); }
      if(T>=rTour){ ecrire(c,'tour doublé :',PR_XR,212,50,PR_TOUR); }
      if(u>=1){ segCraie(c,PR_X0,Y2+34,PR_X0+L1,Y2+34,1,PR_TOUR,8); segCraie(c,PR_X0+L1,Y2+34,PR_X0+2*L1,Y2+34,1,PR_TOUR2,8); }
      if(T>=r31) ecrire(c,'31,4',PR_XR-14,285,70*zoom(T,r31,.4),CRAIE.blanc,'right');
      if(T>=r2) ecrire(c,'× 2',PR_XR+6,285,70*zoom(T,r2,.4),CRAIE.blanc,'left');
      if(T>=r62){ const z=zoom(T,r62,.4); ecrire(c,'= 62,8 cm',PR_XR,360,68*z,CRAIE.ok); ecrire(c,'62,8 cm',PR_X0+L2/2,Y2+72,52*z,CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : à chaque tour, la grande roue va 2 fois plus loin */
    segCraie(c,PR_X0,Y1,PR_X0+L1,Y1,1,PR_TOUR,10); prRoue(c,PR_X0+L1+40,Y1,10);
    segCraie(c,PR_X0,Y2,PR_X0+L2,Y2,1,PR_TOUR,10); prRoue(c,PR_X0+Math.min(L2,L2*(T-ouf)/1.4)+100,Y2,20,(T-ouf)*4);
    if(T>=oDeux){ const z=zoom(T,oDeux,.4); ecrire(c,'2 fois',PR_XR,200,84*z,CRAIE.ok); ecrire(c,'plus loin !',PR_XR,290,76*z,CRAIE.ok); }
    if(T>=oWou) ecrire(c,'Wouhou !',PR_XR,400,84*zoom(T,oWou,.4),CRAIE.jaune);
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-calculer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  qd('Question !');
  const phraseQ=[qd('Quel est le tour de la roue'),qd('de 20 centimètres de diamètre ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Le tour est proportionnel au diamètre.')];
  const g0=[a0('Ma roue de trottinette fait'),a0('10 centimètres de diamètre.')];
  a0.saute(7);
  const groupes=[
    groupe(acc+.1,finTitre,330,62,...g0),
    ...suiteDe(cal,60,62,[PH(m0,'Son tour mesure 31,4 centimètres.',[9,10,11,12,14])],[a0('J’achète une roue de 20 centimètres.')]),
    ...suiteDe(q,60,62,[a1('10 centimètres de plus au diamètre…')],[a1('donc 10 centimètres de plus au tour :'),PH(m1,'41,4 centimètres !',[13,15,16])]),
    ...suiteDe(ouf,60,62,[dr('Diamètre doublé, tour doublé :')],[PH(mr,'31,4 × 2 = 62,8 centimètres.',[12,14,16,17,17,19])]),
    ...suiteDe(com,60,62,[a3('Avec ma grande roue, j’avance'),a3('deux fois plus loin à chaque tour.')],[a3('Wouhou !')]),
    ...suiteDe(f,60,60,[a4('À toi : une roue a'),a4('30 centimètres de diamètre.')],[a4('Quel est son tour ?')],[a4('Réponds en commentaire !')])
  ];
  const tq=k=>mq(k)-q;
  const choix=[['41,4 cm',tq(13),tq(14)],['62,8 cm',tq(18),tq(19)],['31,4 cm',tq(23),tq(24)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<circle cx="80" cy="95" r="34" fill="#212529"/><circle cx="80" cy="95" r="26" fill="#495057" stroke="#ced4da" stroke-width="3"/>`+
    `<line x1="30" y1="140" x2="130" y2="140" stroke="#ffd43b" stroke-width="7"/>`+
    `<circle cx="165" cy="150" r="56" fill="#212529"/><circle cx="165" cy="150" r="44" fill="#495057" stroke="#ced4da" stroke-width="3"/>`+
    `<text x="272" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Roue 2 fois<br>plus grande : tour ?'+PARI,mini);
  return { clips,FIN,titre:'La roue de trottinette',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cal,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCercle(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<cal){ T<tAch?g.montre():g.fier(); }
      else if(T<q){ T<c41?g.reflechit():g.fier(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf){ T<r62?g.montre():g.pouce(); }
      else if(T<com){ T<oWou?g.fier():g.pouce(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
