/* MOYENNE SECTION 04 « Le manteau jaune » (ms_espace_position), plein écran : « entre », un voisin de chaque côté ; au milieu. Le couloir de l'école.
   Rouge, [jaune], bleu ; puis vide, blanc, vide, rouge, vide, bleu : l'écharpe entre le rouge et le bleu → le crochet vide de droite. */
FILMS['position']=function(){
  const YB=170, X3=[820,1220,1620], XQ=k=>640+k*218;
  const K=kitMS({'00-accroche':7.106,'01-entre':9.513,'02-milieu':10.866,'03-question':13.216,'03b-reponse':13.48,'04-jeu':13.828},{
    couloir:c=>{ couloir(c); barre(c); banc(c); }, mur:c=>{ couloir(c,false); barre(c); banc(c); }, salon:c=>{ chambreMS(c,{sol:690,fenetre:[70,50,340,290]}); tapisMS(c,1225,990,670,80); canape(c); } });
  const {fond,dev,q,r,j}=K, [acc,ent,mil]=K.t;
  const R='#e8574b', B='#3f8fe0', J='#ffc933', W='#fdfdfb';
  const m0=K.m('00-accroche'), tOu=m0('Où'), m1=K.m('01-entre'), tR1=m1('rouge'), tB1=m1('bleu'), tAcc=m1('jaccroche'), tEntre1=m1('entre'), m2=K.m('02-milieu'), tR2=m2('rouge',1), tB2=m2('bleu',1), tM2=m2('manteau'), tR3=m2('rouge',2), tB3=m2('bleu',2), tMil=m2('milieu');
  const mq=K.m('03-question'), tEch=mq('écharpe'), tRq=mq('rouge'), tBq=mq('bleu'), tCro=mq('crochet'), mr=K.m('03b-reponse'), tIci=mr('ici'), tRr=mr('rouge'), tBr=mr('bleu'), tEr=mr('écharpe');
  const mj=K.m('04-jeu'), tD=mj('doudou'), tAs=mj('deux',2)-1.4, tBye=mj('bientôt');

  /* le couloir : mur clair, soubassement, une porte de classe à gauche */
  function couloir(c,porte=true){ c.fillStyle='#e6f2ea'; c.fillRect(0,0,1920,1080); c.fillStyle='#cfe5d6'; c.fillRect(0,600,1920,190); c.fillStyle='#9fc2ab'; c.fillRect(0,592,1920,14); const g=c.createLinearGradient(0,790,0,1080); g.addColorStop(0,'#e0c193'); g.addColorStop(1,'#cfa873'); c.fillStyle=g; c.fillRect(0,790,1920,290); c.fillStyle='#b98d55'; c.fillRect(0,782,1920,14); c.strokeStyle='rgba(150,110,60,.28)'; c.lineWidth=4; for(const y of [850,930,1030]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    if(porte){ c.fillStyle='#fff'; c.strokeStyle='#8fae9a'; c.lineWidth=7; c.beginPath(); c.roundRect(60,60,400,732,[22,22,0,0]); c.fill(); c.stroke(); c.fillStyle='#8cc3b0'; c.beginPath(); c.roundRect(90,90,340,700,[12,12,0,0]); c.fill(); c.fillStyle='#d6f0fb'; c.beginPath(); c.roundRect(150,130,220,190,16); c.fill(); c.stroke(); c.fillStyle='#f4c95d'; c.beginPath(); c.arc(398,700,15,0,7); c.fill(); }
    else fenetreMS(c,60,50,400,300); }
  function barre(c){ c.fillStyle='#c98d4f'; c.strokeStyle='#7a4a1e'; c.lineWidth=7; c.beginPath(); c.roundRect(560,YB-38,1330,76,20); c.fill(); c.stroke(); }
  function banc(c){ c.fillStyle='#d8a36c'; c.strokeStyle='#7a4a1e'; c.lineWidth=6; for(const x of [680,1730]){ c.beginPath(); c.roundRect(x,806,54,130,6); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(600,764,1250,52,12); c.fill(); c.stroke(); }
  function canape(c){ c.lineJoin='round'; c.strokeStyle='#4d6f52'; c.lineWidth=8; c.fillStyle='#8fb58f'; c.beginPath(); c.roundRect(620,390,1220,430,70); c.fill(); c.stroke(); c.fillStyle='#a3c5a1'; for(const x of [690,1230]){ c.beginPath(); c.roundRect(x,700,540,130,34); c.fill(); c.stroke(); } c.fillStyle='#8fb58f'; c.beginPath(); c.roundRect(680,816,1100,90,20); c.fill(); c.stroke(); for(const x of [570,1770]){ c.beginPath(); c.roundRect(x,580,124,334,52); c.fill(); c.stroke(); } }
  /* le crochet, en grand */
  function crochet(c,x,l){ lueurMS(c,x+10,YB+44,112,120,l); c.save(); c.translate(x,YB); c.scale(1.9,1.9); c.translate(-x,-YB); crochetMA(c,x,YB); c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('salon');
      if(T<tAs){ coussinMA(fond,880,650,390,R); coussinMA(fond,1580,650,390,B); const u=douxE(entreE(T,tD-.2,tD+.9)); doudouMA(fond,1230,(-160+880*u),2,'ours',{lueur:lueurMA(T,tD+1,tD+2.4)}); }
      else { personneMS(fond,860,720,1.06,{coul:'#c2557a',peau:'#e8b48c',chev:'#6b4226',coupe:'chignon',assis:true}); personneMS(fond,1600,720,1.06,{coul:'#d98a2b',peau:'#8d5a35',chev:'#2a1c14',coupe:'court',assis:true});
        const z=zoom(T,tAs+.5,.3); if(z>0){ lueurMS(fond,1230,560,230,290,lueurMA(T,tAs+1,tAs+3)); personneMS(fond,1230,720,.78*Math.min(1.06,z),{coul:'#3f9d7a',peau:'#c98f62',chev:'#2a1c14',coupe:'boucles',assis:true,pantalon:'#5f7fb0'}); } }
      K.nuit(T); return; }
    if(T>=q){ K.debut('mur'); const Rp=T>=r, C={1:W,3:R,5:B}, l={1:0,3:Rp?lueurMA(T,tRr,tRr+1.3):lueurMA(T,tRq,tRq+.9),5:Rp?lueurMA(T,tBr,tBr+1.3):lueurMA(T,tBq,tBq+.9)};
      for(const k of [0,2,4,1,3,5]) crochet(fond,XQ(k),k%2?0:Rp?(k===4?lueurMA(T,tIci-.5,tIci+.8):0):luMS(T,tCro-.2)*.95);
      for(const k of [1,3,5]) manteauMA(fond,XQ(k),YB+56,1.62,C[k],{lueur:l[k]});
      /* l'écharpe : dans la main de Ti Margo, puis au crochet */
      const u=Rp?(T-tIci+.6)/1.2:0, [hx,hy]=mainPxMS(), p=u>0?volMA([hx,hy],[XQ(4)+4,YB+48],u,30):[hx,hy]; if(T>=tEch-.7) echarpeMA(dev,p[0],p[1]-8,1.3+.32*bornMA(u),{lueur:Rp?lueurMA(T,tEr,tEr+2.4):T<r?lueurMA(T,tEch-.3,tEch+.8)*.7:0}); K.nuit(T); return; }
    /* trois crochets, le manteau jaune entre les deux */
    K.debut('couloir'); const d1=T>=ent, lu=(...t)=>d1?Math.max(...t.map(([a,d])=>lueurMA(T,a,a+d))):0;
    X3.forEach((x,k)=>crochet(fond,x,k===1&&d1?lueurMA(T,tB1+.9,tAcc+.6):0));
    manteauMA(fond,X3[0],YB+56,2.3,R,{lueur:lu([tR1,1],[tR2,1],[tR3,.5])}); manteauMA(fond,X3[2],YB+56,2.3,B,{lueur:lu([tB1,1],[tB2,1],[tB3,.5])});
    const u=d1?(T-tAcc+.1)/1.4:0, [hx,hy]=mainPxMS(), p=u>0?volMA([hx,hy],[X3[1],YB+56],u,20):[hx,hy]; manteauMA(dev,p[0],p[1]-6,1.5+.8*bornMA(u),J,{lueur:lu([tEntre1,1],[tM2,.9],[tMil-.2,1.8])});
    if(T<acc+7) ceintureMS(fond,1220,420,1.2);
    K.nuit(T); }

  /* la main qui porte le manteau, puis l'écharpe */
  const porte=(g,P,x=440,y=600)=>{ g.vers(x,y); P.tetY=.16; P.regY=.12; };
  miniMS(tMil+.8,'<span style="color:#d9480f">Entre</span> le rouge et le bleu',{x:600,w:1270,y:796,fs:88,bas:24});
  return K.film({ cuts:[q,j,tAs],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); const x0=etapesMS(T,-230,[[acc-.5,acc+1.5,270]]); scene.x=X_MS(T<q?x0:270); scene.ry=T<acc+1.5?.18+.6*(1-entreE(T,acc+1,acc+1.6)):.18;
      if(T<acc+1.5) { marcher(T,P); porte(g,P,x0+170); }
      else if(T<ent) porte(g,P);
      else if(T<mil) T<tAcc-.5?porte(g,P):T<tAcc+.3?g.vers(480,470):T<tEntre1-.2?g.donne():g.montre();
      else if(T<q) T<tMil-.2?g.montre():g.fier();
      else if(T<tEch-.9) g.ouvre();
      else if(T<r){ porte(g,P); if(T>=K.finQ){ /* l'autre main à l'oreille : la droite tient l'écharpe */ P.tetZ=-.13; P.tetY=.1; P.paupiere=-1.1; P.jaw=.09; P.mg.set(-.84,2.95,.3); P.cg.set(-1.12,2.12,.12); } }
      else if(T<j) T<tIci-.6?porte(g,P):T<tIci+.5?g.vers(500,470):T<tEr?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      dessiner(T); if(window.MINI){ g.fier(); P.jaw=.6; } } });
};
