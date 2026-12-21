/* MOYENNE SECTION, SHORT 04 « Le doudou sur le canapé » (ms_espace_position), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §5.
   « Entre », c'est avec un voisin de chaque côté : l'ours à un bout du canapé, le lapin à l'autre, Ti Margo grimpe et s'assoit au milieu.
   Question : un doudou lapin et deux coussins rouges ; images verte (le doudou entre les coussins) en haut, rose (les coussins du même côté)
   au milieu, bleue (le doudou posé sur un coussin) en bas → la verte. 12 s de silence. Le paysage pilote : margo-ms-paysage-position.js. */
FILMS['position']=function(outils){
  const YS=1440, OX=165, LX=930, IW=800, IH=214, IY=[334,608,882], R='#e8574b';
  const DUR={'00-accroche':14.702,'01-question':13.437,'01b-reponse':13.139,'02-jeu':12.47};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tHist=m0('lhistoire'), tOurs=m0('ours'), tLapin=m0('lapin'), tJe=m0('je',1), tEntre0=m0('entre'), tMilieu=m0('milieu');
  const mq=m('01-question'), tDoudouQ=mq('doudou',1), tCoussinsQ=mq('coussins',1), tImages=mq('images'), tEntreQ=mq('entre');
  const mr=m('01b-reponse'), tVerte=mr('verte'), tC1=mr('coussin',1), tC2=mr('coussin',2), tDoudouR=mr('doudou'), tEntreR=mr('entre');
  const mj=m('02-jeu'), tAssieds=mj('assiedstoi'), tDoudouJ=mj('doudou'), tBye=mj('bientot');
  /* Ti Margo saute sur le canapé : de tJe − 0,2 à tJe + 0,7 */
  const S0=tJe-.2, S1=tJe+.7, HAUT=.3, saut=T=>T<S0?0:T>S1?HAUT:HAUT*entreE(T,S0,S1)+Math.sin(Math.PI*entreE(T,S0,S1))*.9;

  function mur(c,sol){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1080,sol); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1080;x+=150) c.fillRect(x,0,74,sol);
    /* le parquet, jusqu'en bas du short */
    const g=c.createLinearGradient(0,sol,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,sol,1080,1920-sol); c.fillStyle='#fff'; c.fillRect(0,sol-22,1080,24);
    c.strokeStyle='rgba(138,90,43,.26)'; c.lineWidth=4; let y=sol+40, d=56; while(y<1920){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); y+=d; d+=18; } }
  function decor(c){ mur(c,1560); canapeArriere(c,60,1045,960,YS); }   /* relecture 7 : dossier un peu plus bas, l'image bleue ne le touche plus */
  /* la fenêtre et la lampe : seulement avant la question (relecture 7 : elles dépassaient entre les images) */
  function murDeco(c){ fenetreMS(c,140,490,360,300);   /* relecture 4 : plus bas, le titre de la miniature ne la couvre plus */
    /* une lampe sur pied */
    c.save(); c.fillStyle='#868e96'; c.fillRect(912,560,12,481); c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.moveTo(850,560); c.lineTo(986,560); c.lineTo(950,450); c.lineTo(886,450); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* le grand canapé : le dossier et l'assise (derrière Ti Margo) ; le devant de l'assise se peint à part (devant Ti Margo quand il est assis) */
  function canapeArriere(c,x,yH,w,yS){ c.save(); c.lineJoin='round'; c.strokeStyle='#4d6f52'; c.lineWidth=8; c.fillStyle='#8fb58f';
    c.beginPath(); c.roundRect(x,yH,w,yS-yH+40,60); c.fill(); c.stroke(); c.fillStyle='#a3c5a1'; for(const k of [0,1]){ c.beginPath(); c.roundRect(x+70+k*(w-140)/2,yS-30,(w-140)/2,80,26); c.fill(); c.stroke(); } c.restore(); }
  function canapeDevant(c,x,w,yS){ c.save(); c.lineJoin='round'; c.strokeStyle='#4d6f52'; c.lineWidth=8; c.fillStyle='#8fb58f'; c.beginPath(); c.roundRect(x+30,yS+40,w-60,110,24); c.fill(); c.stroke();
    c.fillStyle='#4d6f52'; for(const px of [x+60,x+w-90]) c.fillRect(px,yS+150,30,50); c.restore(); }
  /* les accoudoirs : derrière les doudous */
  function canapeBras(c,x,w,yS){ c.save(); c.lineJoin='round'; c.strokeStyle='#4d6f52'; c.lineWidth=8; c.fillStyle='#8fb58f'; for(const ax of [x-50,x+w-60]){ c.beginPath(); c.roundRect(ax,yS-150,110,320,46); c.fill(); c.stroke(); } c.restore(); }
  /* relecture 7 : un halo LOCAL, qui ne déborde que de ~20 px (celui du cadre commun mordait sur les voisins) */
  function haloPos(c,chemin,l,{pale=false}={}){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l)*(pale?.85:1); c.shadowColor=pale?'#ffffff':'#ffc400'; c.shadowBlur=18; c.strokeStyle=pale?'#ffffff':'#ffd43b'; c.lineWidth=32; c.lineJoin='round'; c.beginPath(); chemin(c); c.stroke(); if(!pale) c.stroke(); c.restore(); }
  /* les lueurs des doudous et des coussins : le rayon exact, sans toucher les voisins */
  const grand=(c,x,ty,l)=>{ lueurMS(c,x,YS-94,120,150,l); doudouMA(c,x,YS+30,1.3,ty); };
  /* une image du choix : un petit canapé, deux coussins rouges, le doudou ours ; o = [x coussin 1, x coussin 2, x doudou, doudou sur un coussin ?]
     relecture 4 : images plus hautes, doudou ours plus grand ; « sur » = le doudou assis sur un coussin posé à plat sur le siège */
  const IMG=[[-240,240,0,false],[75,260,-250,false],[-120,200,-120,true]], COUL=['vert','rose','bleu'];
  function image(c,i,{lueur=0,pale=0,L=[0,0,0]}={}){ const y=IY[i], [cl,cf]=DE_MS[COUL[i]], f=cc=>cc.roundRect(540-IW/2,y-IH/2,IW,IH,34), [a,b,d,sur]=IMG[i];
    haloPos(c,f,lueur); haloPos(c,f,pale,{pale:true}); c.save(); c.fillStyle='#fff'; c.strokeStyle=cf; c.lineWidth=14; c.beginPath(); f(c); c.fill(); c.stroke(); c.globalAlpha=.22; c.fillStyle=cl; c.beginPath(); c.roundRect(540-IW/2+10,y-IH/2+10,IW-20,IH-20,26); c.fill(); c.restore();
    /* le petit canapé (relecture 7 : images moins hautes et bien séparées, le dessin suit) */
    c.save(); c.translate(540,y+8); c.scale(.84,.84); c.translate(-540,-y); c.save(); c.lineJoin='round'; c.strokeStyle='#4d6f52'; c.lineWidth=5; c.fillStyle='#8fb58f'; c.beginPath(); c.roundRect(170,y-90,740,180,30); c.fill(); c.stroke(); c.fillStyle='#a3c5a1'; c.beginPath(); c.roundRect(200,y+30,680,58,16); c.fill(); c.stroke();
    c.fillStyle='#8fb58f'; for(const ax of [140,880]){ c.beginPath(); c.roundRect(ax,y-24,60,112,22); c.fill(); c.stroke(); } c.restore();
    if(sur) lueurMS(c,540+a,y+62,100,36,L[0]); else lueurMS(c,540+a,y-2,88,84,L[0]); lueurMS(c,540+b,y-2,88,84,L[1]); lueurMS(c,540+d,sur?y-35:y-11,88,sur?84:100,L[2]);
    if(sur){ c.save(); c.translate(540+a,y+62); c.scale(1,.42); coussinMA(c,0,0,150,R); c.restore(); } else coussinMA(c,540+a,y-2,130,R);
    coussinMA(c,540+b,y-2,130,R); doudouMA(c,540+d,sur?y+46:y+70,.85,'ours'); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* un enfant assis entre deux grands, sur le canapé du fond */
      fond.fillStyle='#fff3d6'; fond.fillRect(0,0,1080,1920); mur(fond,930);   /* relecture 7 : le canapé est posé sur le sol */
      fond.save(); fond.lineJoin='round'; fond.strokeStyle='#4d6f52'; fond.lineWidth=8; fond.fillStyle='#8fb58f'; fond.beginPath(); fond.roundRect(50,500,980,440,60); fond.fill(); fond.stroke(); fond.fillStyle='#a3c5a1'; fond.beginPath(); fond.roundRect(100,820,880,100,26); fond.fill(); fond.stroke();
      for(const ax of [10,960]){ fond.fillStyle='#8fb58f'; fond.beginPath(); fond.roundRect(ax,680,110,300,44); fond.fill(); fond.stroke(); } fond.restore();
      const z=entreE(T,tAssieds-.4,tAssieds+.2); if(z>0){ fond.save(); fond.globalAlpha=z;
        personneMS(fond,265,830,.76,{coul:'#c2557a',peau:'#e8b48c',chev:'#6b4226',coupe:'chignon',assis:true}); personneMS(fond,815,830,.76,{coul:'#d98a2b',peau:'#8d5a35',chev:'#2a1c14',coupe:'court',assis:true});
        lueurMS(fond,540,700,150,195,luMS(T,tAssieds+.2,tDoudouJ-.3)*.8); personneMS(fond,540,840,.52,{coul:'#3f9d7a',peau:'#c98f62',chev:'#2a1c14',coupe:'boucles',assis:true,pantalon:'#5f7fb0'});
        const u=entreE(T,tDoudouJ-.3,tDoudouJ+.6); if(u>0){ const [x,y]=volMA([540,300],[665,860],u,60); fond.globalAlpha=Math.min(1,u*4); lueurMS(fond,x,y-47,50,62,luMS(T,tDoudouJ+.6,tBye)*.8); doudouMA(fond,x,y,.5,'ours'); fond.globalAlpha=1; }
        fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ murDeco(fond); canapeBras(fond,60,960,YS);
      canapeDevant(fond,60,960,YS);
      grand(fond,OX,'ours',Math.max(lueurMA(T,tOurs-.2,tOurs+1.3),luMS(T,tEntre0-.3,tMilieu+1.5)*.8));
      grand(fond,LX,'lapin',Math.max(lueurMA(T,tLapin-.2,tLapin+1.3),luMS(T,tEntre0-.3,tMilieu+1.5)*.8));
      if(T>=tMilieu-.3) lueurMS(fond,497,1270,190,260,luMS(T,tMilieu-.3,q-.6)*.8);
      if(T<tHist+1.5) ceintureMS(fond,540,280,.8);
      K.nuit(T); return; }
    /* la question, puis la réponse ; le canapé du salon reste derrière Ti Margo */
    canapeBras(fond,60,960,YS); canapeDevant(fond,60,960,YS);
    const R=T>=r;
    [0,1,2].forEach(i=>{ const pa=!R?luMS(T,tImages-.3)*.7:0, lu=R&&i===0?luMS(T,tVerte-.3):0, L=R&&i===0?[luMS(T,tC1-.3),luMS(T,tC2-.3),luMS(T,tDoudouR-.3)]:[0,0,!R?lueurMA(T,tDoudouQ-.2,tDoudouQ+.55,.25)*.9:0];
      if(!R) L[0]=L[1]=lueurMA(T,tCoussinsQ-.05,tCoussinsQ+1.2,.25)*.9; image(fond,i,{pale:pa,lueur:lu,L}); });
    K.nuit(T); }

  miniMSv(tMilieu+.8,'Je suis <span style="color:#2b8a3e">entre</span> les deux !',{y:215,fs:76,x:50,w:980});
  /* relecture 7 : le bandeau descend un peu, il ne couvre plus les pieds de Ti Margo assis */
  { const mm=window.tiMargoMiniature; window.tiMargoMiniature=()=>{ mm(); const l=document.querySelectorAll('.cv'); l[l.length-1].style.top='1614px'; }; }
  const f=K.film({ titre:'Le doudou sur le canapé', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(T<q?500-15*entreE(T,S0,S1):540,0); scene.taille=.85; scene.y=T<q?saut(T):0; scene.cacherOmbre=T<q&&T>=S0; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q){ if(T<tOurs-.3) g.ouvre(); else if(T<tLapin-.3){ g.ouvre(); P.tetY=-.3; P.regY=-.3; } else if(T<S0) g.regarde(); else if(T<S1) g.oups(); else T<tMilieu-.3?g.ouvre():g.fier(); }
      else if(T<r) T<tImages-.3?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier();
      /* relecture 7 : Ti Margo est ASSIS au bord du canapé (« Je m'assois ») : les hanches sont sur l'assise, les jambes pendent devant, les pieds ne touchent pas le sol */
      if(T<q&&T>=S1-.35){ const u=douxE(entreE(T,S1-.35,S1+.05)); P.hanche-=.34*u; P.pg.z+=.6*u; P.pd.z+=.6*u; P.pg.y+=.4*u; P.pd.y+=.4*u; P.pg.x-=.16*u; P.pd.x+=.16*u; P.rpg-=.6*u; P.rpd-=.6*u; for(const v of [P.mg,P.md,P.cg,P.cd]) v.y-=.33*u; } } });

  f.question.rebours=12; return f;
};
