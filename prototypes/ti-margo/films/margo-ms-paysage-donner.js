/* MOYENNE SECTION 07 « Les cuillères du dessert » (ms_quantite_donner), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §4.
   Je compte d'abord ce qu'il faut, je garde le nombre dans ma tête (une bulle aux doigts levés), je rapporte tout en un seul voyage.
   Quatre bols → quatre cuillères prises au tiroir → une dans chaque bol. Question au jardin : cinq assiettes ; trois torchons de fourchettes,
   rouge (6) à gauche, bleu (4) au milieu, JAUNE (5) à droite → le jaune. 12 s de silence. Les sept clés gardées. */
FILMS['donner']=function(){
  const BOLS=[862,1124,1386,1648], BY=600, TBL=650;
  const K=kitMS({'00-accroche':12.363,'01-compter':22.194,'02-prendre':19.48,'03-retour':11.812,'04-question':12.032,'04b-reponse':28.74,'05-jeu':14.685},
    {salle:decorSalle,cuisine:decorCuisine,jardin:decorJardin},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,com,pre,ret]=K.t;
  const m0=K.m('00-accroche'), tYaourt=m0('yaourt'), tManque=m0('manque'), tLoin=m0('loin'), tCuisine=m0('cuisine');
  const m1=K.m('01-compter'), NB=['un','deux','trois','quatre'], dits1=NB.map((w,k)=>k?m1(w,1):m1('un',1)), touche1=dits1.map((t,k)=>k?m1('encore',k):t-.35), tQuatre1=m1('quatre',2), tGarde=m1('garde');
  const m2=K.m('02-prendre'), tBeaucoup=m2('beaucoup'), dits2=[m2('une',1),m2('deux'),m2('trois'),m2('quatre')], prend=dits2.map((t,k)=>k?m2('encore',k):t-.3), tStop=m2('stop'), tPlus=m2('plus');
  const m3=K.m('03-retour'), tChaque=m3('chaque'), pose3=[0,1,2,3].map(k=>m3('une')+k*.48), tReste=m3('reste'), tVoyage=m3('voyage'), tJuste=m3('juste');
  const mq=K.m('04-question'), tGateau=mq('gateau'), tAssiettes=mq('assiettes'), tTorchon=mq('torchon');
  const mr=K.m('04b-reponse'), dits4=[mr('une',1),mr('deux'),mr('trois'),mr('quatre'),mr('cinq',1)], touche4=dits4.map((t,k)=>k?mr('encore',k):t-.35), tCinqA=mr('cinq',2), tJaune=mr('jaune'), tRouge=mr('rouge'), tTrop=mr('trop'), tBleu=mr('bleu'), tManqueR=mr('manque');
  const mj=K.m('05-jeu'), tBols=mj('bols'), tCuilJ=mj('cuilleres'), tBye=mj('bientot');

  /* les lieux */
  function mur(c,k='#fff4e6',r='rgba(255,192,120,.18)'){ c.fillStyle=k; c.fillRect(0,0,1920,600); c.fillStyle=r; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,600); plancherMS(c,600); }
  function table(c){ c.fillStyle='#a9744f'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(730,TBL,1060,52,14); c.fill(); c.stroke(); for(const x of [770,1710]){ c.beginPath(); c.roundRect(x,TBL+50,46,245,8); c.fill(); c.stroke(); } }
  function decorSalle(c){ mur(c);
    table(c); }   /* relecture 4 : la fenêtre (plus à droite, la bulle ne la touche plus) est peinte à chaque image, sauf sur la miniature où le titre la couvrirait */
  const fenetre=()=>{ if(window.MINI) return; const c=fond; fenetreMS(c,840,90,330,280);
    /* la porte ouverte de la cuisine, au fond ; relecture 4 : plus à droite, le dernier bol ne la chevauche plus */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=8; c.beginPath(); c.roundRect(1790,150,160,450,[18,0,0,0]); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.fillRect(1812,172,140,428); c.restore(); };
  function decorCuisine(c){ mur(c,'#e7f5ff','rgba(165,216,255,.3)'); /* le placard, le plan de travail, le tiroir ouvert */
    c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(840,120,980,230,12); c.fill(); c.stroke(); for(const x of [1085,1330,1575]){ c.beginPath(); c.moveTo(x,120); c.lineTo(x,350); c.stroke(); }
    c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(800,520,1040,420,10); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(780,490,1080,40,8); c.fill(); c.stroke(); }
  function decorJardin(c){ let g=c.createLinearGradient(0,0,0,480); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,520); nuageMS(c,1500,110,.8);
    c.fillStyle='#8a5a2b'; c.fillRect(120,200,40,320); c.fillStyle='#51cf66'; for(const [x,y,rr] of [[140,170,120],[70,230,80],[220,240,80]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    g=c.createLinearGradient(0,500,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,500,1920,580);
    /* la table du jardin, blanche ; les assiettes sont dessus */
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(700,400); c.lineTo(1880,400); c.lineTo(1900,560); c.lineTo(680,560); c.closePath(); c.fill(); c.stroke(); for(const x of [720,1860]){ c.beginPath(); c.roundRect(x-18,560,36,112,6); c.fill(); c.stroke(); } }

  /* les objets */
  /* relecture 7 : un halo LOCAL, qui ne déborde que de ~20 px (celui du cadre commun mordait sur les voisins) */
  function haloDonP(c,chemin,l,{pale=false}={}){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l)*(pale?.85:1); c.shadowColor=pale?'#ffffff':'#ffc400'; c.shadowBlur=18; c.strokeStyle=pale?'#ffffff':'#ffd43b'; c.lineWidth=30; c.lineJoin='round'; c.beginPath(); chemin(c); c.stroke(); if(!pale) c.stroke(); c.restore(); }
  /* relecture 7 : bols espacés, leurs lueurs ne se touchent pas et s'arrêtent à la table */
  function bol(c,x,y,coul='#4dabf7',l=0){ if(l>0){ c.save(); c.beginPath(); c.rect(x-140,y-160,280,TBL-3-(y-160)); c.clip(); lueurMS(c,x,y-14,126,92,l); c.restore(); } c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-100+x,y-62); c.quadraticCurveTo(x-96,y+46,x,y+48); c.quadraticCurveTo(x+96,y+46,x+100,y-62); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,y-62,100,24,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff8f0'; c.beginPath(); c.ellipse(x,y-58,84,16,0,0,7); c.fill(); c.restore(); }
  /* une cuillère plantée DANS le bol k : ce qui est sous le bord du bol est caché par le bol */
  function cuilBol(c,k,x,y,s,a,u=1){ const bx=BOLS[k], by=BY-55; c.save(); c.beginPath(); c.rect(0,0,1920,1080); c.rect(bx-108,by,216,130); c.clip('evenodd'); cuillere(c,x,y,s,a); c.restore();
    if(u>=1){ c.save(); c.fillStyle='rgba(120,90,60,.35)'; c.beginPath(); c.ellipse(bx+16,by+1,17,4,0,0,7); c.fill(); c.restore(); } }
  function cuillere(c,x,y,s=1,a=0,l=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); lueurMS(c,0,-50,46,64,l); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-9,-10,18,140,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-50,30,46,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-9,-62,8,16,0,0,7); c.fill(); c.restore(); }
  function fourchette(c,x,y,s=1,a=0,l=0){ if(l>0){ c.save(); c.globalAlpha=Math.min(1,l); c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(x-29,y-94,58,206,10); c.fill(); c.restore(); } c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-8,0,16,92,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-20,-30,40,34,8); c.fill(); c.stroke(); for(const d of [-15,-5,5,15]){ c.beginPath(); c.roundRect(d-3.5,-76,7,50,3); c.fill(); c.stroke(); } c.restore(); }
  function assiette(c,x,y,l=0){ lueurMS(c,x,y-6,111,62,l); c.save(); c.translate(x,y); c.scale(.92,.92); c.translate(-x,-y); c.fillStyle='#fff'; c.strokeStyle='#7c95a5'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,98,40,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,y,64,24,0,0,7); c.stroke();
    /* la part de gâteau */ c.fillStyle='#f9d38a'; c.strokeStyle='#a0682c'; c.lineWidth=4; c.beginPath(); c.moveTo(x-50,y+4); c.lineTo(x+44,y-10); c.lineTo(x+44,y-48); c.lineTo(x-50,y-34); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(x-50,y-34); c.lineTo(x+44,y-48); c.lineTo(x+30,y-62); c.lineTo(x-56,y-44); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(x+4,y-66,11,0,7); c.fill(); c.restore(); }
  const TOR={rouge:['#ff8787','#c92a2a'],bleu:['#74c0fc','#1864ab'],jaune:['#ffe066','#b08000']};
  function torchon(c,x,y,coul,l=0,pale=0){ const [cl,cf]=TOR[coul], w=380, h=250; if(l>0) haloDonP(c,cc=>cc.roundRect(x-w/2,y-h/2,w,h,16),l); if(pale>0) haloDonP(c,cc=>cc.roundRect(x-w/2,y-h/2,w,h,16),pale,{pale:true});
    c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,16); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=9; for(const d of [-80,80]){ c.beginPath(); c.moveTo(x-w/2+8,y+d*.9); c.lineTo(x+w/2-8,y+d*.9); c.stroke(); } c.restore(); }
  /* la bulle « dans ma tête », au-dessus de Ti Margo, et ses doigts levés */
  function bulle(c,n,l=0,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; for(const [x,y,rr] of [[400,330,14],[440,300,22]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(600,180,180,140,0,0,7); c.fill(); c.stroke(); if(l>0){ c.save(); c.beginPath(); c.ellipse(600,180,177,137,0,0,7); c.clip(); lueurMS(c,604,180,140,130,l*.8); c.restore(); } if(n>0) mainDoigtsMA(c,604,300,1.2,n,'#51cf66'); c.restore(); }

  /* le plan de travail : le tiroir et ses cuillères ; l'éventail dans la main de Ti Margo */
  /* relecture 7 : deux rangées de quatre, aucune cuillère ne dépasse du tiroir ni ne couvre une autre */
  const TIR=[[993,603,-.03],[993,671,.03],[1208,603,.03],[1208,671,-.03],[1423,603,-.03],[1423,671,.03],[1638,603,.03],[1638,671,-.03]], ST=.88;
  /* l'éventail : les manches se rejoignent dans la main de Ti Margo, MAIN = cette main */
  const MAIN=[604,620], SE=1.15, EV=k=>{ const a=-.6+k*.4; return [MAIN[0]+Math.sin(a)*125,MAIN[1]-Math.cos(a)*125,a]; };

  function dessiner(T){
    /* la bulle : de « Combien » jusqu'à la fin du retour */
    const nTete=T<com?0:T<pre?dits1.filter(t=>T>=t).length:4, zB=T<com?0:Math.min(entreE(T,touche1[0]-.5,touche1[0]),1-entreE(T,tJuste+.6,tJuste+1.2));
    const lB=T>=com&&T<pre?luMS(T,tGarde-.2,tGarde+1.6):(T>=pre&&T<ret?luMS(T,tStop-.3,tStop+1.2)*.8:0);
    if(T>=j){ K.debut('salle'); fenetre(); BOLS.forEach((x,k)=>{ bol(fond,x,BY,'#4dabf7',luMS(T,tBols-.3+k*.25,tBols+.7+k*.25)*.7); }); const v=luMS(T,tCuilJ-.2); BOLS.forEach((x,k)=>{ if(v>0){ fond.save(); fond.globalAlpha=v; cuilBol(fond,k,x+42,BY-110,1.1,.45); fond.restore(); } }); K.nuit(T); return; }
    if(T>=q){ K.debut('jardin'); const R=T>=r;
      const PL=[800,1030,1260,1490,1720];
      PL.forEach((x,k)=>{ let l=0; if(!R&&T>=tAssiettes-.3) l=luMS(T,tAssiettes-.3+k*.15,tAssiettes+.8+k*.15)*.6; if(R) l=Math.max(k<dits4.filter(t=>T>=t).length?lueurMA(T,dits4[k]-.1,dits4[k]+.8):0,luMS(T,tCinqA-.3,tCinqA+2)*.8); assiette(fond,x,470,l); });
      /* les torchons et leurs fourchettes ; le jaune donne ses cinq fourchettes, une par assiette */
      const TX=[830,1262,1694], TY=845, nb=[6,4,5], PAS=60;   /* relecture 4 : torchons plus larges, fourchettes plus grandes et moins serrées */
      ['rouge','bleu','jaune'].forEach((co,i)=>{ let l=0; if(!R&&T>=tTorchon-.3) l=luMS(T,tTorchon-.3+i*.3,tTorchon+.7+i*.3)*.5; if(R&&i===2) l=luMS(T,tJaune-.3); torchon(fond,TX[i],TY,co,l);
        const n=nb[i], x0=TX[i]-(n-1)*PAS/2;
        if(i===1&&R){ const p=luMS(T,tBleu-.2)*(.75+.25*Math.sin(T*7)); fond.save(); fond.setLineDash([10,8]); fond.strokeStyle=`rgba(73,80,87,${p})`; fond.lineWidth=5; fond.beginPath(); fond.roundRect(x0+n*PAS-27,TY-100,54,204,10); if(p>0){ fond.fillStyle=`rgba(255,224,102,${p*.75})`; fond.fill(); } fond.stroke(); fond.restore(); }
        for(let k=0;k<n;k++){ let x=x0+k*PAS, y=TY-8, a=0, s=1.12, l=0;
          if(i===2&&R){ const u=(T-tJaune-.2-k*.35)/.7; if(u>0){ const p=volMA([x,y],[PL[k]+72,468],u,330); x=p[0]; y=p[1]; a=.2*douxE(bornMA(u)); s=1.12-.47*douxE(bornMA(u));   /* relecture 4 : la fourchette se pose debout à droite de la part de gâteau, sans la toucher */ } }
          if(i===0&&R&&k===5) l=luMS(T,tRouge-.2)*(.75+.25*Math.sin(T*7));
          fourchette(fond,x,y,s,a,l); } });
      if(R){ const z=luMS(T,touche4[0]-.6,touche4[4]+.8,.25); if(z>0){ const k=Math.max(0,touche4.filter(t=>T>=t-.3).length-1); mainMA(dev,PL[k]-10,500,1,z); } }
      K.nuit(T); return; }
    if(T>=pre&&T<ret){ K.debut('cuisine'); /* le tiroir plein ; quatre cuillères prises une à une, en éventail */
      fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(840,540,920,210,10); fond.fill(); fond.stroke(); fond.fillStyle='#e9ecef'; fond.fillRect(862,556,876,170);
      { const l=luMS(T,tBeaucoup-.3,tBeaucoup+1.1); if(l>0){ fond.fillStyle=`rgba(255,224,102,${.8*l})`; fond.fillRect(862,556,876,170); } }   /* le fond du tiroir s'allume, une seule lumière */
      TIR.forEach(([x,y,a],k)=>{ const pris=k<4?(T-prend[k])/.7:0; if(pris>0) return; cuillere(fond,x,y,ST,Math.PI/2+a); });
      fond.fillStyle='#a9744f'; fond.beginPath(); fond.roundRect(840,720,920,44,8); fond.fill(); fond.stroke(); fond.fillStyle='#495057'; fond.beginPath(); fond.roundRect(1250,734,100,16,8); fond.fill();
      { const l=luMS(T,tStop-.3,tStop+1.2); lueurMS(fond,MAIN[0],500,146,132,l); }
      for(let k=0;k<4;k++){ const u=(T-prend[k])/.7; if(u<=0) continue; const [x0,y0]=[TIR[k][0],TIR[k][1]], [ex,ey,ea]=EV(k), [x,y]=volMA([x0,y0],[ex,ey],u,120), v=douxE(bornMA(u));
        cuillere(fond,x,y,ST+(SE-ST)*v,(Math.PI/2+TIR[k][2])*(1-v)+ea*v,lueurMA(T,Math.max(dits2[k]-.1,prend[k]+.6),dits2[k]+.9,.25)); }
      bulle(dev,4,lB,1); K.nuit(T); return; }
    K.debut('salle'); fenetre();
    /* les quatre bols ; au retour, une cuillère dans chaque bol */
    const enRet=T>=ret;
    BOLS.forEach((x,k)=>{ let l=0; if(T<com) l=luMS(T,tYaourt-.3,tYaourt+1)*.5; else if(!enRet) l=Math.max(lueurMA(T,touche1[k]-.1,touche1[k]+.6),luMS(T,tQuatre1-1.5,tQuatre1+1.4)*.8); else l=luMS(T,tJuste-.3,tJuste+2)*.9;
      bol(fond,x,BY,'#4dabf7',l);
      if(enRet){ /* relecture 7 : la plus à droite part la première, vers le bol le plus loin ; elle vole couchée, au-dessus des bols, sous la fenêtre */
        const u=(T-pose3[3-k]+.85)/.85; if(u>0){ /* elle vole d'abord jusqu'au-dessus de son bol, puis elle descend dedans : le manche ne touche aucun autre bol */
          const w=bornMA(u/.75), [ex,ey,ea]=EV(k), [px,py]=volMA([ex,ey],[x+42,BY-200],w,40), v=douxE(w); cuilBol(fond,k,px,py+90*douxE(bornMA((u-.75)/.25)),SE-.05*v,ea*(1-v)+.45*v+1.05*Math.sin(Math.PI*w),u); } } });
    if(enRet){ for(let k=0;k<4;k++) if(T<pose3[3-k]-.85){ const [ex,ey,ea]=EV(k); cuillere(fond,ex,ey,SE,ea); } }
    if(T>=com&&!enRet){ const z=luMS(T,touche1[0]-.6,touche1[3]+.8,.25); if(z>0){ const k=Math.max(0,touche1.filter(t=>T>=t-.3).length-1); mainMA(dev,BOLS[k]-20,BY-20,1,z); } }
    if(T<com&&T>=tManque-.3){ const p=luMS(T,tManque-.3,tCuisine+.6); fond.save(); fond.globalAlpha=p; fond.setLineDash([12,10]); fond.strokeStyle='#868e96'; fond.lineWidth=5; BOLS.forEach(x=>{ fond.beginPath(); fond.roundRect(x+20,BY-200,40,140,12); fond.stroke(); }); fond.restore(); }
    if(T<com&&T>=tLoin-.4){ fond.fillStyle=`rgba(255,212,59,${.75*luMS(T,tLoin-.4,tCuisine+1.2)})`; fond.fillRect(1812,172,108,424); }   /* l'ouverture de la porte s'allume */
    bulle(dev,nTete,lB,zB);
    if(T<acc+4) ceintureMS(fond,1400,220,1.15);   /* relecture 4 : sur le mur libre, entre la fenêtre et la porte */
    K.nuit(T); }

  miniMS(tGarde+1.2,'Je garde <span style="color:#d9480f">quatre</span><br>dans ma tête !',{x:820,w:1060,y:110,fs:96,bas:20});
  const f=K.film({ cuts:[pre,ret,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(270); scene.ry=.18; dessiner(T);
      /* relecture 7 : la main droite TIENT l'éventail ; « Stop ! » se fait avec l'autre main */
      const tient=()=>{ g.vers(MAIN[0],MAIN[1]+6,'poing'); }, stop=()=>{ tient(); P.mg.set(-.82,2.72,.75); P.cg.set(-.86,1.95,.3); P.paupiere=-1.2; P.tetY=0; P.regY=0; };
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<com) T<tManque-.2?g.fier():(T<tLoin-.2?g.oups():g.montre());
      else if(T<pre) T<touche1[0]-.4?g.reflechit():(T<touche1[3]+.8?g.montre():(T<tGarde-.2?g.ouvre():g.reflechit()));
      else if(T<ret) T<prend[0]-.4?g.regarde():(T<tStop-.2?tient():(T<tStop+1.6?stop():tient()));
      else if(T<q) T<pose3[3]-.75?tient():T<tReste+.4?g.donne():g.fier();
      else if(T<r) T<tAssiettes-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<touche4[0]-.4?g.ouvre():(T<touche4[4]+.8?g.montre():(T<tJaune-.2?g.ouvre():(T<tRouge-.2?g.fier():g.montre())));
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit(); } } });
  f.question.rebours=12; return f;
};
