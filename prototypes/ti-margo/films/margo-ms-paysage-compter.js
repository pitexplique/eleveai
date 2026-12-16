/* MOYENNE SECTION 01 « Les canards du bain » (ms_quantite_compter) : toucher chaque canard une fois et le ranger ; 6 canards, puis 5 bateaux.
   Choix : mains de 4, 3, 5 doigts → la main de droite. Un doigt se lève à chaque objet rangé. */
FILMS['compter']=function(outils){
  const K=kitMA(outils,{'00-accroche':8.485,'01-compter':23.26,'02-dernier':6.996,'03-question':9.54,'03b-reponse':19.562,'04-jeu':11.395}), {tab,q,r,j,A}=K;
  const NB=['un','deux','trois','quatre','cinq','six'], m1=K.m('01-compter'), mr=K.m('03b-reponse');
  const dits=NB.map((w,k)=>k?m1(w):m1('un',2)), touche=dits.map((t,k)=>k?m1('encore',k):t-.4);
  const ditsB=NB.slice(0,5).map(w=>mr(w)), toucheB=ditsB.map((t,k)=>k?mr('encore',k):t-.3), tCinqB=mr('cinq',2), tMain=mr('main');
  const tSix=K.m('02-dernier')('six'), tJeu=K.m('04-jeu')('range');

  const CAN=[[110,400,1.08],[235,325,.8],[335,430,1.0],[425,322,1.05],[215,455,.8],[500,432,.8]];
  const PAN=[868,690,410], RG=[[752,482],[868,490],[984,482],[752,402],[868,396],[984,402]];
  const BAT=[[430,92],[610,170],[540,300],[320,300],[250,170]], COUL=['#e03131','#2f9e44','#1c7ed6','#f08c00','#9c36b5'], RB=[[898,292],[978,292],[860,238],[938,234],[1016,238]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=j){ /* le jeu : cinq jouets rangés un par un dans la boîte */
      chambreMA(c); const J=[[70,560],[235,630],[400,560],[170,450],[330,440]], F=[-120,-60,0,60,120];
      const D=[p=>balleMA(c,...p,44),p=>canardMA(c,p[0],p[1],.95),p=>cubeMA(c,p[0],p[1],76,'#e03131'),p=>bateauMA(c,p[0],p[1],.95,'#1c7ed6'),p=>cubeMA(c,p[0],p[1],76,'#37b24d')];
      cartonMA(c,800,660,400,'fond'); D.forEach((d,k)=>d(volMA(J[k],[800+F[k],392+(k%2)*14],(T-tJeu-.2-k*.85)/.8,130))); cartonMA(c,800,660,400,'devant'); tab.maj(); return; }
    salleDeBainMA(c);
    if(T>=q){ /* les bateaux en rond, trois mains */
      const R=T>=r; c.fillStyle='#b9dcc2'; c.strokeStyle='#6f9c7b'; c.lineWidth=6; c.beginPath(); c.ellipse(430,208,310,182,0,0,7); c.fill(); c.stroke();
      if(R) panierMA(c,938,432,290,'fond');
      const eB=k=>bornMA((T-toucheB[k]-.2)/.8), lB=k=>R?lueurMA(T,toucheB[k]-.1,toucheB[k]+.4)+lueurMA(T,tCinqB,tCinqB+1.6):0;
      if(R) BAT.forEach((b,k)=>{ const p=volMA(b,RB[k],eB(k),70); haloMA(c,p[0],p[1]-8,74,66,lB(k)); });
      [4,3,2,1,0].forEach(k=>{ const b=BAT[k], u=R?(T-toucheB[k]-.2)/.8:0, p=volMA(b,RB[k],u,70); bateauMA(c,p[0],p[1],1.06-.42*bornMA(u),COUL[k]); });
      if(R){ panierMA(c,938,432,290,'devant'); BAT.forEach(([x,y],k)=>{ if(T>=toucheB[k]-.35&&T<toucheB[k]+.3) mainMA(c,x+8,y+8,.85); });
        const n=ditsB.filter(t=>T>=t).length; if(n) mainDoigtsMA(c,938,150,.86,n,'#51cf66'); }
      [4,3,5].forEach((n,k)=>{ const bon=k===2, l=R&&bon?entreE(T,tCinqB,tCinqB+.5):0; choixMA(c,190+k*338,570,270,262,{lueur:l,pale:R&&!bon?entreE(T,tCinqB,tCinqB+.5):0},cc=>mainDoigtsMA(cc,4,92,1.16,n)); });
      tab.maj(); return; }
    /* la baignoire, les six canards, le panier */
    baignoireMA(c,300,395,650,310); panierMA(c,...PAN,'fond');
    const enC=T>=A['01-compter'], der=T>=A['02-dernier'], lSix=der?lueurMA(T,tSix,tSix+2.6):0;
    const pl=CAN.map(([x,y,s],k)=>{ const u=enC?(T-touche[k]-.2)/.85:0, p=volMA([x,y],RG[k],u,120), v=bornMA(u); return [p[0],p[1],s+(.8-s)*v,(enC?lueurMA(T,touche[k]-.1,touche[k]+.4):0)+lSix]; });
    pl.forEach(([x,y,s,l])=>haloMA(c,x,y-20*s,84*s,72*s,l));
    [5,4,3,2,1,0].forEach(k=>canardMA(c,pl[k][0],pl[k][1],pl[k][2],{dir:k%2?-1:1}));
    panierMA(c,...PAN,'devant');
    if(enC){ CAN.forEach(([x,y],k)=>{ if(T>=touche[k]-.4&&T<touche[k]+.3) mainMA(c,x,y+4,.95); });
      const n=dits.filter(t=>T>=t).length; if(n){ mainDoigtsMA(c,n>5?778:868,255,1.22,Math.min(5,n),'#51cf66',{lueur:lSix}); if(n>5) mainDoigtsMA(c,975,255,1.22,1,'#51cf66',{droite:false,lueur:lSix}); } }
    tab.maj(); }
  miniMA(K.silence-.5,'Compter jusqu’à 6');
  return filmMA(K,{dessiner,tFier:tCinqB}); };
