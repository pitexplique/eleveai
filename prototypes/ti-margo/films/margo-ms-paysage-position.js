/* MOYENNE SECTION 04 « Le manteau jaune » (ms_espace_position) : « entre », un voisin de chaque côté ; au milieu.
   Rouge, [jaune], bleu ; puis vide, blanc, vide, rouge, vide, bleu : l'écharpe entre le rouge et le bleu → le crochet vide de droite. */
FILMS['position']=function(outils){
  const K=kitMA(outils,{'00-accroche':7.106,'01-entre':9.513,'02-milieu':10.866,'03-question':13.216,'03b-reponse':13.48,'04-jeu':13.828}), {tab,q,r,j,A}=K;
  const R='#e8574b', B='#3f8fe0', J='#ffc933', W='#fdfdfb';
  const m1=K.m('01-entre'), tR1=m1('rouge'), tB1=m1('bleu'), tAcc=m1('jaccroche'), tEntre1=m1('entre'), m2=K.m('02-milieu'), tR2=m2('rouge',1), tB2=m2('bleu',1), tM2=m2('manteau'), tR3=m2('rouge',2), tB3=m2('bleu',2), tMil=m2('milieu');
  const mq=K.m('03-question'), tEch=mq('écharpe'), tRq=mq('rouge'), tBq=mq('bleu'), tCro=mq('crochet'), mr=K.m('03b-reponse'), tIci=mr('ici'), tRr=mr('rouge'), tBr=mr('bleu'), tEr=mr('écharpe');
  const mj=K.m('04-jeu'), tD=mj('doudou'), tAs=mj('deux',2)-1.4;
  const mur=c=>{ c.fillStyle='#e6f2ea'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#cfe5d6'; c.fillRect(-200,470,1456,170); c.fillStyle='#9fc2ab'; c.fillRect(-200,466,1456,10); c.fillStyle='#e0c193'; c.fillRect(-200,640,1456,300); c.fillStyle='#b98d55'; c.fillRect(-200,634,1456,10); };
  const barre=(c,y)=>{ c.fillStyle='#c98d4f'; c.strokeStyle='#7a4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,y-24,1196,48,12); c.fill(); c.stroke(); };
  const banc=c=>{ c.fillStyle='#d8a36c'; c.strokeStyle='#7a4a1e'; c.lineWidth=5; for(const x of [60,950]){ c.beginPath(); c.roundRect(x,585,36,84,4); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(10,555,1036,36,8); c.fill(); c.stroke(); };
  const X3=[330,612,894], XQ=k=>88+k*176;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=j){ chambreMA(c,{sol:430});
      if(T<tAs){ coussinMA(c,215,500,310,R); coussinMA(c,841,500,310,B); const u=douxE(entreE(T,tD-.2,tD+.8)); doudouMA(c,528,120+490*u,1.5,'ours',{lueur:lueurMA(T,tD+.9,tD+2.4)}); }
      else { c.fillStyle='#8fb58f'; c.strokeStyle='#4d6f52'; c.lineWidth=6; c.beginPath(); c.roundRect(60,230,936,330,50); c.fill(); c.stroke(); c.beginPath(); c.roundRect(30,460,996,160,36); c.fill(); c.stroke();
        [[230,'#e64980',0],[826,'#f08c00',3]].forEach(([x,k,n])=>personneMA(c,x,600,3.5,k,n)); personneMA(c,528,600,2.4,'#1c9c6b',1,{z:zoom(T,tAs+.5,.3),lueur:lueurMA(T,tAs+1,tAs+3)}); }
      tab.maj(); return; }
    mur(c);
    if(T>=q){ const Rp=T>=r, y=150, C={1:W,3:R,5:B}, l={1:0,3:Rp?lueurMA(T,tRr,tRr+1.3):lueurMA(T,tRq,tRq+.9),5:Rp?lueurMA(T,tBr,tBr+1.3):lueurMA(T,tBq,tBq+.9)}; barre(c,y);
      for(const k of [0,2,4,1,3,5]) crochetMA(c,XQ(k),y,{lueur:k%2?0:Rp?(k===4?lueurMA(T,tIci-.5,tIci+.8):0):(T>=tCro-.2?.95:0)});
      for(const k of [1,3,5]) manteauMA(c,XQ(k),y+30,1.12,C[k],{lueur:l[k]});
      /* pendant la question, l'écharpe attend en bas, à gauche, loin des crochets */
      const u0=douxE(entreE(T,tEch-.7,tEch)), dep=[-170+430*u0,470], u=Rp?(T-tIci+.5)/1.1:0, p=volMA(dep,[XQ(4),y+30],u,40);
      echarpeMA(c,p[0],p[1],1.2,{lueur:Rp?lueurMA(T,tEr,tEr+2.4):0}); if(u<1.2) mainMA(c,p[0]-4,p[1]+60,1.1); tab.maj(); return; }
    /* trois crochets, le manteau jaune entre les deux */
    banc(c); barre(c,110); const d1=T>=A['01-entre'], lu=(...t)=>d1?Math.max(...t.map(([a,d])=>lueurMA(T,a,a+d))):0;
    X3.forEach((x,k)=>crochetMA(c,x,110,{lueur:k===1&&d1?lueurMA(T,tB1+.9,tAcc+.6):0}));
    manteauMA(c,X3[0],142,1.72,R,{lueur:lu([tR1,1],[tR2,1],[tR3,.5])}); manteauMA(c,X3[2],142,1.72,B,{lueur:lu([tB1,1],[tB2,1],[tB3,.5])});
    const u=d1?(T-tAcc+.2)/1.3:0, p=volMA([38,330],[X3[1],142],u,30); manteauMA(c,p[0],p[1],1.72,J,{lueur:lu([tEntre1,1],[tM2,.9],[tMil-.2,1.8])}); if(u<1.1) mainMA(c,p[0]-30,p[1]+170,1.1);
    tab.maj(); }
  miniMA(tMil+.8,'Entre le rouge et le bleu');
  return filmMA(K,{dessiner,tFier:tIci}); };
