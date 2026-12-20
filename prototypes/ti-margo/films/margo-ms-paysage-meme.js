/* MOYENNE SECTION 13 « La gym sous le préau » (ms_comparer_meme), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §4.
   Serrés ou écartés, si personne n'arrive et si personne ne part, c'est le même nombre. Cinq copains en jogging (sans prénom) :
   en rang serré, puis écartés ; une main lève un doigt à chaque copain compté (elle reste à cinq).
   Question : le bac de 5 gros ballons ; tapis ROUGE (5 petites balles très écartées) à gauche, bleu (4 gros ballons), jaune (6 petites balles serrées) → le rouge. */
FILMS['meme']=function(){
  const SOLG=770, SER=[860,1050,1240,1430,1620], ECA=[650,940,1230,1520,1810], JOG=[['#e03131','#862e9c'],['#1c7ed6','#0b4a8b'],['#2f9e44','#1b5e20'],['#f08c00','#a35200'],['#c2255c','#7a1440']];
  const TX=[800,1240,1680], TY=900;   /* relecture 4 : tapis de 400 px, à 37 px du bord droit */
  const K=kitMS({'00-accroche':7.286,'01-serres':17.442,'02-ecartes':26.337,'03-meme':9.253,'04-question':13.498,'04b-reponse':29.511,'05-jeu':15.328},
    {preau:decorPreau,salle:decorSalle,cuisine:decorCuisine},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,serres,ecartes,meme]=K.t;
  const m0=K.m('00-accroche'), tGym=m0('gym'), tRang0=m0('rang'), tSerres0=m0('serres');
  const m1=K.m('01-serres'), c1=[m1('un',1),m1('encore',1),m1('encore',2),m1('encore',3),m1('encore',4)], tCinq1=m1('cinq',2);
  const m2=K.m('02-ecartes'), tEcartez=m2('ecartezvous'), tLong=m2('long'), tPlus2=m2('plus'), tRecompte=m2('recompte'), c2=[m2('un',1),m2('encore',1),m2('encore',2),m2('encore',3),m2('encore',4)], tToujours=m2('toujours');
  const m3=K.m('03-meme'), tArrive=m3('arrive'), tParti=m3('parti'), tSer3=m3('serres'), tEca3=m3('ecartes'), tMeme3=m3('meme'), tCinq3=m3('cinq');
  const mq=K.m('04-question'), tBac=mq('bac'), tBallons=mq('ballons'), tChaque=mq('chaque'), tQuel=mq('quel'), tMemeQ=mq('meme');
  const mr=K.m('04b-reponse'), tRouge=mr('rouge'), cR=[mr('une',1),mr('encore',1),mr('encore',2),mr('encore',3),mr('encore',4)], tMemeR=mr('meme'), tBleu=mr('bleu'), tJaune=mr('jaune');
  const mj=K.m('05-jeu'), tCuil=mj('cuilleres'), tSerJ=mj('serrees'), tEcaJ=mj('ecarteles'), tReJ=mj('recompte'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorPreau(c){ c.fillStyle='#fff3bf'; c.fillRect(0,0,1920,SOLG); c.fillStyle='rgba(240,140,0,.12)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,SOLG);
    /* l'espalier contre le mur, à droite du rang */
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=5; for(const x of [1620,1860]){ c.beginPath(); c.roundRect(x,330,24,440,6); c.fill(); c.stroke(); } for(let y=360;y<760;y+=52){ c.beginPath(); c.roundRect(1630,y,240,14,6); c.fill(); c.stroke(); }
    c.fillStyle='#4dabf7'; c.fillRect(0,SOLG,1920,1080-SOLG); c.fillStyle='#fff'; c.fillRect(0,SOLG-16,1920,18); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=8; c.beginPath(); c.ellipse(1200,980,560,70,0,0,7); c.stroke();
    /* le toit du préau et ses piliers */
    c.fillStyle='#868e96'; c.fillRect(0,0,1920,60); }   /* relecture 4 : plus de pilier à x 470 (il passait derrière la queue de Ti Margo) */
  function decorSalle(c){ decorPreau(c); c.fillStyle='#fff3bf'; c.fillRect(1600,320,300,450); c.fillStyle='rgba(240,140,0,.12)'; c.fillRect(1650,320,64,450); c.fillRect(1800,320,64,450);
    c.fillStyle='#4dabf7'; c.fillRect(0,600,1920,200); c.fillStyle='#fff'; c.fillRect(0,584,1920,18); 
    /* l'étagère du bac */
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=6; c.beginPath(); c.roundRect(870,398,740,24,6); c.fill(); c.stroke(); for(const x of [910,1550]){ c.beginPath(); c.moveTo(x,422); c.lineTo(x+20,470); c.lineTo(x+40,422); c.fill(); c.stroke(); } }
  function decorCuisine(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,840); plancherMS(c,840);
    c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=8; c.beginPath(); c.roundRect(600,420,1260,420,30); c.fill(); c.stroke(); }

  /* ---------- un copain en jogging, debout : (x, y) = ses pieds ; ≈ 340 px de haut ---------- */
  function copain(c,x,y,k,{l=0,pas=0}={}){ const [cl,cf]=JOG[k], s=1.12; if(l>0) lueurMS(c,x,y-240,150,280,l);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5;
    for(const d of [-1,1]){ c.save(); c.translate(d*22,-150); c.rotate(d*pas*.35); c.fillStyle=cf; c.beginPath(); c.roundRect(-17,0,34,140,14); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-22+d*4,128,48,26,12); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle=cl; c.beginPath(); c.roundRect(-56,-292,112,160,[36,36,14,14]); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.beginPath(); c.moveTo(0,-288); c.lineTo(0,-140); c.stroke();
    c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#212529'][k];
    for(const d of [-1,1]){ c.fillStyle=cl; c.beginPath(); c.roundRect(d*58-12,-284,24,130,12); c.fill(); c.stroke(); c.fillStyle=PEAU; c.beginPath(); c.arc(d*58,-146,15,0,7); c.fill(); c.stroke(); }
    c.fillStyle=PEAU; c.beginPath(); c.arc(0,-346,54,0,7); c.fill(); c.stroke();
    c.fillStyle=CHEV; if(k%2){ for(const [a,b,rr] of [[-40,-380,26],[-12,-398,30],[22,-396,28],[44,-374,22]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); } } else { c.beginPath(); c.arc(0,-356,56,Math.PI*1.04,Math.PI*1.96); c.fill(); }
    c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*19,-344,6,0,7); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(0,-330,18,.25,Math.PI-.25); c.stroke();
    c.fillStyle='rgba(235,110,90,.3)'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*34,-326,10,0,7); c.fill(); } c.restore(); }
  /* la main de Ti Margo, sur sa carte en haut de l'écran : n doigts levés */
  function carteMain(c,n,l,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); carteMS(c,1200,215,300,250,{lueur:l}); mainMS(c,1200,320,1.3,n,'#51cf66',{lueur:l*.5,index:true}); c.restore(); }
  /* les balles : petite balle unie (r 26), gros ballon (balleMA, r 46) ; L = la lumière */
  function balle(c,x,y,r,coul,l=0){ if(l>0) lueurMS(c,x,y,r*1.8,r*1.8,l); if(coul==='gros'){ balleMA(c,x,y,r); return; }
    c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.28,0,7); c.fill(); c.restore(); }
  /* un tapis de gym (440 de large), vu un peu de haut */
  const tapisCh=i=>cc=>{ const x=TX[i]; cc.moveTo(x-170,TY-260); cc.lineTo(x+170,TY-260); cc.lineTo(x+200,TY); cc.lineTo(x-200,TY); cc.closePath(); };
  function tapis(c,i,lueur,pale){ haloMS(c,tapisCh(i),lueur); haloMS(c,tapisCh(i),pale,{pale:true}); const [cl,cf]=[['#ff8787','#c92a2a'],['#74c0fc','#1864ab'],['#ffe066','#b08000']][i];
    c.save(); c.fillStyle=cf; c.beginPath(); c.roundRect(TX[i]-200,TY-4,400,28,6); c.fill(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=6; c.beginPath(); tapisCh(i)(c); c.fill(); c.stroke(); c.restore(); }
  /* le contenu des tapis : [x relatif, rayon, couleur] ; les balles sont posées (y = TY − r) */
  const SUR=[[[-115,720],[115,720],[-150,860],[0,860],[150,860]].map(([d,y])=>[d,32,'#f03e3e',y]),[[-95,730],[95,730],[-95,862],[95,862]].map(([d,y])=>[d,56,'gros',y]),[[-78,780],[0,780],[78,780],[-78,862],[0,862],[78,862]].map(([d,y])=>[d,32,'#fab005',y])];
  function cuillere(c,x,y){ c.save(); c.translate(x,y); c.scale(1.4,1.4); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-8,-40,16,170,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-72,26,40,0,0,7); c.fill(); c.stroke(); c.restore(); }
  const nDoigts=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); const u=entreE(T,tEcaJ-.2,tEcaJ+1);
      for(let k=0;k<5;k++){ const z=entreE(T,tCuil-.4+k*.12,tCuil+k*.12); if(z<=0) continue; fond.save(); fond.globalAlpha=z; cuillere(fond,1230+(k-2)*(96+u*140),600); fond.restore(); }
      lueurMS(fond,1230,620,260+u*260,140,Math.max(luMS(T,tSerJ-.3,tEcaJ-.3),luMS(T,tReJ-.3,tBye))*.45); K.nuit(T); return; }
    if(T<q){ K.debut('preau');
      /* où est chacun : serré → écarté à « écartez-vous » ; 03 : il se resserre, puis s'écarte encore */
      const v=T<ecartes?0:(T<meme?douxE(entreE(T,tEcartez+.2,tEcartez+1.8)):1-douxE(entreE(T,tSer3-.5,tSer3+.4))+douxE(entreE(T,tEca3-.4,tEca3+.6)));
      const marche=(T>tEcartez+.2&&T<tEcartez+1.8)||(T>tSer3-.5&&T<tSer3+.4)||(T>tEca3-.4&&T<tEca3+.6);
      const L=T<ecartes?c1:c2, compte=(T>=serres&&T<ecartes)||(T>=tRecompte&&T<meme), n=compte?nDoigts(T,L):0;
      const tous=T<serres?luMS(T,tSerres0-.3,tSerres0+1.2)*.6:(T<ecartes?luMS(T,tCinq1-.3,tCinq1+1.2)*.7:(T<meme?luMS(T,tToujours-.3,tToujours+1.6)*.7:luMS(T,tMeme3-.3)*.6));
      SER.forEach((x0,k)=>{ const x=x0+(ECA[k]-x0)*v; copain(fond,x,SOLG+150,k,{pas:marche?Math.sin(T*9+k):0,l:Math.max(tous,compte&&k<n?(k===n-1?lueurMA(T,L[k]-.1,L[k]+.7):.3):0)}); });
      if(compte&&n>0&&n<=5){ const k=n-1, x=SER[k]+(ECA[k]-SER[k])*v; if(T<L[k]+.9) mainMA(dev,x-12,SOLG-70,1,1); }
      /* la main aux doigts : visible dès le compte, elle garde cinq */
      const nM=T<ecartes?nDoigts(T,c1):(T<tRecompte?5:(T<meme?nDoigts(T,c2):5));
      carteMain(dev,nM,Math.max(luMS(T,tCinq1-.3,tCinq1+1.2),luMS(T,tToujours-.3,tToujours+1.6),luMS(T,tCinq3-.4)),T>=serres?1:0);
      if(T<acc+4) ceintureMS(fond,1200,135,.7);   /* relecture 4 : sous la bande du plafond */
      K.nuit(T); return; }
    /* la salle de gym : le bac de 5 gros ballons, les trois tapis */
    K.debut('salle'); const R=T>=r;
    lueurMS(fond,1240,290,400,120,!R?luMS(T,tBallons-.4,tChaque)*.7:0);
    fond.save(); for(let k=0;k<5;k++) balle(fond,1240+(k-2)*140,246,58,'gros'); fond.fillStyle='#74c0fc'; fond.strokeStyle='#1864ab'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(900,300,680,98,[8,8,22,22]); fond.fill(); fond.stroke(); fond.restore();
    TX.forEach((x,i)=>{ const pa=!R?luMS(T,tChaque-.3+i*.3,tChaque+.9+i*.3)*.7+luMS(T,tMemeQ-.3)*.6:0, lu=R?(i===0?luMS(T,tMemeR-.4):(i===1?luMS(T,tBleu-.3,tJaune-.3)*.5:luMS(T,tJaune-.3)*.5)):0;
      tapis(fond,i,lu,pa); SUR[i].forEach(([d,rr,co,yy],k)=>balle(fond,x+d,yy-rr,rr,co,R&&i===0?Math.max(k<nDoigts(T,cR)?(lueurMA(T,cR[k]-.1,cR[k]+.7)||.35):0,luMS(T,tMemeR-.4)*.7):0)); });
    K.nuit(T); }

  miniMS(tToujours+.8,'Serrés ou écartés :<br><span style="color:#e8590c">toujours cinq</span> !',{x:30,w:700,y:14,fs:62,bas:20,px:560,pw:1320});   /* relecture 4 : à gauche, loin de la carte-main */
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<serres) g.montre();
      else if(T<ecartes) T<c1[0]-.3?g.reflechit():(T<tCinq1-.2?g.regarde():g.fier());
      else if(T<meme) T<tLong-.3?g.ouvre():(T<tRecompte?g.reflechit():(T<tToujours-.2?g.regarde():g.fier()));
      else if(T<q) T<tSer3-.5?g.ouvre():(T<tMeme3-.3?g.montre():g.fier());
      else if(T<r) T<tQuel-.2?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tMemeR-.4?g.regarde():(T<tBleu-.3?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
