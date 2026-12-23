/* MOYENNE SECTION 46 « Le goûter » (ms_contenance_comparer), plein écran, 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §46.
   Dans des récipients pareils, là où ça monte le plus haut, il y en a le plus. Ti Margo seul dans la cuisine, DERRIÈRE la table
   (la table et tout ce qui est posé dessus sont peints sur la toile de devant : les verres sont devant lui quand il passe).
   Trois GRANDS verres strictement pareils (même forme, même taille, même pied aligné), bien écartés ; un pichet blanc (opaque, une orange
   peinte dessus) : quand Ti Margo le tient, il est peint derrière son poing, toujours AU-DESSUS du bord des verres et à droite de lui.
   01 : il verse un tout petit peu dans le premier, à moitié dans le deuxième, presque en haut dans le troisième ; le jus monte à chaque « glou »,
        et le haut du jus brille. Il marche d'un verre à l'autre, le pichet levé (il ne passe jamais sur un verre ni sur Ti Margo).
   02 : le haut du jus des trois verres brille l'un après l'autre (« où ça monte ») ; « Ici » : le troisième s'allume.
   Question (nouveau plan, l'évier) : trois GROSSES bouteilles d'eau pareilles (eau bleu clair, contour et surface visibles) : à gauche à moitié,
   au MILIEU presque vide (la bonne), à droite presque pleine. Même lumière pâle sur les trois, 12 s de silence, rien ne s'allume.
   Réponse : la bouteille du milieu s'allume, sa surface brille ; elle saute PAR-DESSUS la bouteille de gauche (jamais dessus) jusque dans la main
   de Ti Margo, sous le robinet ; l'eau monte, un bouchon, et Ti Margo la descend dans son sac (sac rouge posé sur le plan de travail).
   Gestes LOCAUX (leçon 9) : ni « je réfléchis », ni main à l'oreille, ni pouce levé, ni « coucou » commun ; la main reste à plus de 40 px de la tête.
   Fin « C'est fini. À bientôt ! », l'écran s'assombrit. Rien à lire. */
FILMS['contenance-comparer']=function(){
  /* constantes lues par les décors : AVANT kitMS */
  const YT=860, YB=852;                                       /* le bord de la table ; le pied des objets posés dessus */
  const GX=[620,1215,1810], GW=150, GB=118, GH=250, GE=20;    /* les verres : milieux ; largeur en haut, en bas ; hauteur ; fond épais */
  const NIV=[.14,.5,.9];                                      /* un tout petit peu ; à moitié ; presque en haut */
  const BX=[1080,1440,1800], BW=150, BH=300;                  /* les bouteilles de la question */
  const LB=[.5,.1,.9];                                        /* à moitié ; presque vide (la bonne) ; presque pleine */
  const TAP=[682,312];                                        /* le bout du robinet */
  const SAC=700;                                              /* le sac, sous le robinet, à droite de Ti Margo */
  const K=kitMS({'00-accroche':9.816,'01-verser':15.507,'02-regarder':10.347,'03-question':10.189,'03b-reponse':11.062,'04-fin':3.484},
    {gouter:decorGouter,evier:decorEvier},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,ver,reg]=K.t;
  const m0=K.m('00-accroche'), tSers=m0('sers'), tTrois0=m0('trois'), tVerres0=m0('verres'), tPareils0=m0('pareils');
  const m1=K.m('01-verser'), tPremier=m1('premier'), tPetit=m1('petit'), tDeux=m1('deuxieme'), tTroisieme=m1('troisieme'), tBeaucoup=m1('beaucoup');
  const tG=[1,2,3,4,5,6].map(k=>m1('glou',k));
  const m2=K.m('02-regarder'), tPareils2=m2('pareils'), tRegarde=m2('regarde'), tMonte2=m2('monte'), tIci=m2('ici'), tHaut2=m2('haut'), tJus2=m2('jus');
  const mq=K.m('03-question'), tVoici=mq('voici'), tToutes=mq('toutes'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), tBout=mr('bouteille'), tMonteR=mr('monte'), tMoins2=mr('moins',2), tRemplis=mr('remplis');
  const tBye=K.m('04-fin')('bientot');

  /* ---------- les décors ---------- */
  function mur(c){ c.fillStyle='#fdf0d9'; c.fillRect(0,0,1920,YT); c.strokeStyle='rgba(214,170,110,.22)'; c.lineWidth=3; c.beginPath();
    for(let x=0;x<=1920;x+=96){ c.moveTo(x,0); c.lineTo(x,YT); } for(let y=0;y<=YT;y+=96){ c.moveTo(0,y); c.lineTo(1920,y); } c.stroke();
    c.fillStyle='#c99a6b'; c.fillRect(0,1040,1920,40); }
  function decorGouter(c){ mur(c); fenetreMS(c,960,46,480,280); }
  /* l'évier : le robinet au mur (au-dessus du sac), une horloge sans chiffres loin à droite ; rien sur le trajet de la bouteille qui saute */
  function decorEvier(c){ mur(c);
    c.save(); c.lineCap='round'; c.lineJoin='round';
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(TAP[0]-62,262,20,0,7); c.fill(); c.stroke();   /* la rosace */
    for(const [k,w] of [['#495057',30],['#dee2e6',20]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(TAP[0]-62,262); c.lineTo(TAP[0]-12,262); c.quadraticCurveTo(TAP[0],262,TAP[0],276); c.lineTo(TAP[0],TAP[1]-6); c.stroke(); }
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(TAP[0]-15,TAP[1]-12,30,14,4); c.fill(); c.stroke();
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(TAP[0]-46,228,34,16,6); c.fill(); c.stroke();   /* la poignée bleue */
    c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(TAP[0]-29,244); c.lineTo(TAP[0]-29,252); c.stroke();
    c.restore();
    /* l'horloge (des traits, pas de chiffres) */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.arc(1730,170,78,0,7); c.fill(); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=5; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(1730+Math.cos(a)*58,170+Math.sin(a)*58); c.lineTo(1730+Math.cos(a)*68,170+Math.sin(a)*68); c.stroke(); }
    c.strokeStyle='#343a40'; c.lineCap='round'; c.lineWidth=8; c.beginPath(); c.moveTo(1730,170); c.lineTo(1730,124); c.moveTo(1730,170); c.lineTo(1762,186); c.stroke(); c.restore(); }
  /* la table du goûter et sa nappe à carreaux bleus (toile de devant) */
  function table(c){ c.save(); c.lineJoin='round';
    c.fillStyle='#a8703f'; c.strokeStyle='#6b4226'; c.lineWidth=6; for(const x of [200,1790]){ c.beginPath(); c.roundRect(x,980,30,70,6); c.fill(); c.stroke(); }
    const x0=-30, x1=1950, yb=1000,   /* la nappe sort de l'écran : les pieds de Ti Margo ne dépassent jamais */ drap=cc=>{ cc.moveTo(x0,YT); cc.lineTo(x1,YT); cc.lineTo(x1,yb); for(let x=x1;x>x0;x-=55) cc.quadraticCurveTo(x-27,yb+22,x-55,yb); cc.closePath(); };
    c.save(); c.beginPath(); drap(c); c.fillStyle='#ffffff'; c.fill(); c.clip(); c.fillStyle='rgba(77,171,247,.32)'; for(let x=x0;x<x1;x+=88) c.fillRect(x,YT,44,200); for(let y=YT+22;y<yb+30;y+=88) c.fillRect(x0,y,x1-x0,44);
    c.restore(); c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); drap(c); c.stroke();
    c.fillStyle='#e7f5ff'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.roundRect(x0-10,YT-14,x1-x0+20,18,6); c.fill(); c.stroke(); c.restore(); }
  /* le plan de travail en bois (toile de devant) */
  function comptoir(c){ c.save(); c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.fillRect(60,YT,1840,220); c.strokeRect(60,YT,1840,220);
    for(let x=90;x<1880;x+=300){ c.beginPath(); c.roundRect(x,YT+34,270,170,10); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(x+238,YT+70,8,0,7); c.fill(); }
    c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(46,YT-14,1868,20,6); c.fill(); c.stroke(); c.restore(); }

  /* ---------- un halo doré SERRÉ (flou court) : il ne déborde pas sur le pichet ni sur une bouteille voisine ---------- */
  function haloSerre(c,chemin,l){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffc400'; c.shadowBlur=24; c.strokeStyle='#ffd43b'; c.lineWidth=20; c.lineJoin='round';
    c.beginPath(); chemin(c); c.stroke(); c.stroke(); c.restore(); }
  /* ---------- un petit éclat doré, juste au-dessus de la surface (dans le vide du récipient : il ne teinte pas le liquide) ---------- */
  function eclat(c,x,y,R,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath();
    for(let k=0;k<8;k++){ const a=-Math.PI/2+k*Math.PI/4, rr=k%2?R*.36:R; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* ---------- un grand verre (x, pied yB) ; v = la part remplie de jus (0 → 1, la surface reste sous le bord) ;
     l = halo doré (sous le jus), br = le haut du jus brille, flot(c, ys) = le filet qui tombe dedans ---------- */
  const hwV=y=>GB/2+(GW/2-GB/2)*((YB-y)/GH);                  /* demi-largeur extérieure du verre à la hauteur y */
  function verre(c,x,v,{l=0,br=0,flot=null}={}){ const yB=YB, w=GW, b=GB, h=GH, ep=GE, e=7;
    const ext=cc=>{ cc.moveTo(x-w/2,yB-h); cc.lineTo(x-b/2,yB-9); cc.quadraticCurveTo(x-b/2,yB,x-b/2+12,yB); cc.lineTo(x+b/2-12,yB); cc.quadraticCurveTo(x+b/2,yB,x+b/2,yB-9); cc.lineTo(x+w/2,yB-h); cc.closePath(); };
    c.save(); c.lineJoin='round';
    if(l>0) haloSerre(c,ext,l);
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); ext(c); c.fill();
    const hi=y=>(b/2-e)+((w/2-e)-(b/2-e))*((yB-ep-y)/(h-ep)), ys=yB-ep-(h-ep-4)*v;
    if(v>0){ c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.moveTo(x-hi(ys),ys); c.lineTo(x-(b/2-e),yB-ep); c.lineTo(x+(b/2-e),yB-ep); c.lineTo(x+hi(ys),ys); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(x+hi(ys)*.45,ys); c.lineTo(x+(b/2-e)*.45,yB-ep); c.lineTo(x+(b/2-e)*.8,yB-ep); c.lineTo(x+hi(ys)*.8,ys); c.closePath(); c.fill();
      const rx=hi(ys); c.fillStyle='#ffc078'; c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.ellipse(x,ys,rx,Math.max(5,rx*.16),0,0,7); c.fill(); c.stroke();
      if(br>0){ const k=Math.min(1,br); c.save(); c.globalAlpha=k; c.strokeStyle='#fff3bf'; c.lineWidth=7; c.beginPath(); c.ellipse(x,ys,rx,Math.max(5,rx*.16),0,0,7); c.stroke(); c.restore();
        eclat(c,x-rx*.55,ys-20,15,k); eclat(c,x+rx*.55,ys-20,15,k); } }
    if(flot) flot(c,v>0?ys:yB-ep);
    /* les parois, le fond épais, les reflets, le contour, le bord */
    c.strokeStyle='rgba(47,72,88,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2+e,yB-h); c.lineTo(x-b/2+e,yB-ep); c.lineTo(x+b/2-e,yB-ep); c.lineTo(x+w/2-e,yB-h); c.stroke();
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineCap='round'; c.lineWidth=9; c.beginPath(); c.moveTo(x-w/2+18,yB-h+26); c.lineTo(x-b/2+16,yB-ep-14); c.stroke();
    c.strokeStyle='#2f4858'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w/2,yB-h); c.lineTo(x-b/2,yB-9); c.quadraticCurveTo(x-b/2,yB,x-b/2+12,yB); c.lineTo(x+b/2-12,yB); c.quadraticCurveTo(x+b/2,yB,x+b/2,yB-9); c.lineTo(x+w/2,yB-h); c.stroke();
    c.fillStyle='rgba(255,255,255,.2)'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yB-h,w/2,w*.075,0,0,7); c.fill(); c.stroke();
    c.restore(); }

  /* ---------- le pichet blanc : (fx, fy) = le poing sur l'anse ; th = la pente (le bec descend vers la droite) ---------- */
  const BEC=[148,-84];
  function pichet(c,fx,fy,th){ c.save(); c.translate(fx,fy); c.rotate(th); c.lineJoin='round'; c.lineCap='round';
    /* l'anse */
    for(const [k,w] of [['#495057',22],['#f8f9fa',13]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(30,-48); c.bezierCurveTo(-26,-50,-26,46,30,44); c.stroke(); }
    const corps=cc=>{ cc.moveTo(30,-70); cc.lineTo(126,-70); cc.lineTo(BEC[0],BEC[1]); cc.lineTo(138,-56); cc.bezierCurveTo(152,-10,150,40,136,72); cc.quadraticCurveTo(132,80,120,80); cc.lineTo(44,80); cc.quadraticCurveTo(32,80,30,70); cc.bezierCurveTo(22,30,22,-30,30,-70); cc.closePath(); };
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); corps(c); c.fill(); c.stroke();
    c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(78,-70,46,8,0,0,7); c.fill();                                  /* le jus, dans l'ouverture */
    c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); c.moveTo(32,-58); c.lineTo(136,-58); c.stroke();       /* la bande bleue */
    c.fillStyle='rgba(206,212,218,.5)'; c.beginPath(); c.roundRect(118,-46,14,100,7); c.fill();
    /* une orange peinte (rien d'écrit) */
    c.fillStyle='#ff922b'; c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.arc(84,10,27,0,7); c.fill(); c.stroke();
    c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.beginPath(); c.ellipse(96,-20,13,6,-.5,0,7); c.fill(); c.stroke(); c.restore(); }
  const becDe=(fx,fy,th)=>[fx+BEC[0]*Math.cos(th)-BEC[1]*Math.sin(th),fy+BEC[0]*Math.sin(th)+BEC[1]*Math.cos(th)];
  /* le filet de jus : du bec jusqu'au jus (ys) */
  function filetJus(c,[sx,sy],ys,u){ if(u<=0) return; c.save(); c.lineCap='round'; c.globalAlpha=Math.min(1,u);
    c.strokeStyle='#ff922b'; c.lineWidth=13; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(sx+8,sy+18,sx+9,ys); c.stroke();
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; c.beginPath(); c.moveTo(sx+1,sy+8); c.quadraticCurveTo(sx+6,sy+24,sx+6,ys-6); c.stroke(); c.restore(); }

  /* ---------- une grosse bouteille d'eau : (x, pied yB) ; L = la part d'eau ; l halo doré ; br la surface brille ; bouchon 0 → 1 ---------- */
  function cheminB(cc,x,yB,d){ const w=BW/2-d, n=28-d, rr=20;
    cc.moveTo(x-w,yB-d-rr); cc.lineTo(x-w,yB-205); cc.bezierCurveTo(x-w,yB-240,x-n,yB-245,x-n,yB-268); cc.lineTo(x-n,yB-288+d); cc.lineTo(x+n,yB-288+d); cc.lineTo(x+n,yB-268);
    cc.bezierCurveTo(x+n,yB-245,x+w,yB-240,x+w,yB-205); cc.lineTo(x+w,yB-d-rr); cc.quadraticCurveTo(x+w,yB-d,x+w-rr,yB-d); cc.lineTo(x-w+rr,yB-d); cc.quadraticCurveTo(x-w,yB-d,x-w,yB-d-rr); cc.closePath(); }
  const hwB=d=>{ if(d<=205) return BW/2-8; const t=Math.min(1,(d-205)/63); return 20+(BW/2-8-20)*(1-t*t*(3-2*t)); };   /* demi-largeur intérieure à la hauteur d au-dessus du pied */
  function bouteille(c,x,yB,L,{l=0,br=0,bouchon=0,flot=null}={}){ c.save(); c.lineJoin='round';
    if(l>0) haloSerre(c,cc=>cheminB(cc,x,yB,0),l);
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); cheminB(c,x,yB,0); c.fill();
    const d=12+L*244, ys=yB-d;
    if(L>0){ c.save(); c.beginPath(); cheminB(c,x,yB,8); c.clip(); c.fillStyle='#74c0fc'; c.fillRect(x-BW,ys,BW*2,yB-ys);
      c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(x+18,ys,22,yB-ys);
      c.beginPath(); c.rect(x-BW,ys,BW*2,yB); c.clip(); c.strokeStyle='#1971c2'; c.lineWidth=7; c.beginPath(); cheminB(c,x,yB,8); c.stroke(); c.restore();
      const rx=hwB(d); c.fillStyle='#e7f5ff'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.ellipse(x,ys,rx,Math.max(5,rx*.2),0,0,7); c.fill(); c.stroke();
      if(br>0){ const k=Math.min(1,br); c.save(); c.globalAlpha=k; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.ellipse(x,ys,rx,Math.max(5,rx*.2),0,0,7); c.stroke(); c.restore();
        eclat(c,x-rx*.55,ys-20,15,k); eclat(c,x+rx*.55,ys-20,15,k); } }
    if(flot) flot(c,L>0?ys:yB-12);
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineCap='round'; c.lineWidth=9; c.beginPath(); c.moveTo(x-BW/2+18,yB-190); c.lineTo(x-BW/2+18,yB-40); c.stroke();
    c.strokeStyle='#2f4858'; c.lineWidth=6; c.beginPath(); cheminB(c,x,yB,0); c.stroke();
    c.fillStyle='#e9ecef'; c.strokeStyle='#2f4858'; c.lineWidth=4; c.beginPath(); c.roundRect(x-33,yB-300,66,14,5); c.fill(); c.stroke();
    if(bouchon>0){ c.save(); c.translate(x,yB-298); c.scale(bouchon,bouchon); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a8a'; c.lineWidth=4; c.beginPath(); c.roundRect(-32,-30,64,32,8); c.fill(); c.stroke();
      c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(const dx of [-18,-6,6,18]){ c.beginPath(); c.moveTo(dx,-24); c.lineTo(dx,-6); c.stroke(); } c.restore(); }
    c.restore(); }
  /* le filet d'eau du robinet */
  function filetEau(c,ys,u){ if(u<=0) return; c.save(); c.lineCap='round'; c.globalAlpha=Math.min(1,u);
    c.strokeStyle='#4dabf7'; c.lineWidth=14; c.beginPath(); c.moveTo(TAP[0],TAP[1]); c.lineTo(TAP[0],ys); c.stroke();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath(); c.moveTo(TAP[0]-2,TAP[1]+6); c.lineTo(TAP[0]-2,ys-4); c.stroke(); c.restore(); }

  /* ---------- le sac rouge, ouvert : le fond (derrière la bouteille), le devant (toile de devant) ---------- */
  const SW=200, SH=170, ST=YB-SH;
  function sacFond(c){ c.save(); c.fillStyle='#e03131'; c.strokeStyle='#9b1c1c'; c.lineWidth=5; c.beginPath(); c.roundRect(SAC-SW/2+8,ST-40,SW-16,60,[30,30,0,0]); c.fill(); c.stroke();   /* le rabat, ouvert derrière */
    c.fillStyle='#7d1414'; c.beginPath(); c.ellipse(SAC,ST,SW/2-6,20,0,0,7); c.fill(); c.restore(); }
  function sacDevant(c){ c.save(); c.lineJoin='round'; c.fillStyle='#e03131'; c.strokeStyle='#9b1c1c'; c.lineWidth=6;
    c.beginPath(); c.moveTo(SAC-SW/2+6,ST); c.quadraticCurveTo(SAC,ST+22,SAC+SW/2-6,ST); c.lineTo(SAC+SW/2,YB-22); c.quadraticCurveTo(SAC+SW/2,YB,SAC+SW/2-22,YB); c.lineTo(SAC-SW/2+22,YB); c.quadraticCurveTo(SAC-SW/2,YB,SAC-SW/2,YB-22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(SAC-62,ST+70,124,72,16); c.fill(); c.stroke();      /* la poche */
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(SAC-14,ST+62,28,20,5); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(SAC-SW/2+20,ST+40); c.lineTo(SAC-SW/2+20,YB-30); c.stroke(); c.restore(); }

  /* ---------- les instants ---------- */
  const seg=(T,S)=>{ for(const [t0,t1,a,b] of S) if(T>=t0&&T<t1){ const u=douxE(entreE(T,t0,t1)); return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]; } return null; };
  /* où est Ti Margo : [x, il marche ?] — il verse debout à gauche de chaque verre, son poing (et le pichet) à droite de lui */
  const XV=GX.map(x=>x-400),   /* le poing gauche reste à plus de 30 px du verre précédent */ XQ=330, OFF=225, FY=470;
  const W1=[ver+4.45,ver+5.45], W2=[ver+9.4,ver+10.4], W3=[ver+15.45,ver+16.95];   /* W3 : il revient à gauche (les trois verres bien dégagés) */
  function ouEst(T){ if(T>=q) return [XQ,false];
    if(T<W1[0]) return [XV[0],false]; if(T<W1[1]) return [XV[0]+(XV[1]-XV[0])*douxE(entreE(T,...W1)),true];
    if(T<W2[0]) return [XV[1],false]; if(T<W2[1]) return [XV[1]+(XV[2]-XV[1])*douxE(entreE(T,...W2)),true];
    if(T<W3[0]) return [XV[2],false]; if(T<W3[1]) return [XV[2]+(XV[0]-XV[2])*douxE(entreE(T,...W3)),true];
    return [XV[0],false]; }
  /* les trois versées : [penche, filet, [montée du jus k : début, fin, niveau]] */
  const TH=50*Math.PI/180;
  const VERSE=[
    {pen:[ver+1.75,ver+2.35],ret:[ver+4.0,ver+4.35],fil:[tG[0]-.4,tG[0]+.55],mont:[[tG[0]-.25,tG[0]+.45,NIV[0]]]},
    {pen:[ver+5.85,ver+6.45],ret:[ver+9.0,ver+9.35],fil:[tG[1]-.4,tG[2]+.5],mont:[[tG[1]-.25,tG[1]+.35,.25],[tG[2]-.2,tG[2]+.4,NIV[1]]]},
    {pen:[ver+10.75,ver+11.35],ret:[ver+14.85,ver+15.2],fil:[tG[3]-.4,tG[5]+.55],mont:[[tG[3]-.25,tG[3]+.35,.3],[tG[4]-.2,tG[4]+.4,.6],[tG[5]-.2,tG[5]+.45,NIV[2]]]}];
  const niveau=(k,T)=>{ let v=0; for(const [a,b,n] of VERSE[k].mont) v+=(n-v)*douxE(entreE(T,a,b)); return v; };
  const pente=T=>{ for(const V of VERSE) if(T>=V.pen[0]&&T<V.ret[1]) return TH*douxE(entreE(T,...V.pen))*(1-douxE(entreE(T,...V.ret))); return 0; };
  const coule=(k,T)=>{ const [a,b]=VERSE[k].fil; return T>=a&&T<b+.15?Math.min(entreE(T,a,a+.15),1-entreE(T,b,b+.15)):0; };
  /* le pichet : [poing x, poing y, pente, devant ?] (devant = posé sur la table, peint sur la toile de devant) ; null pendant la question */
  const REPOS0=[XV[0]+165,774];   /* à 20 px du premier verre */
  const P0=[acc+3.05,acc+3.45,acc+4.25,acc+4.7], D0=[reg-.45,reg+.05,reg+.6];                    /* la main va au pichet ; il le prend ; il le lève ; il le porte ; D0 : revenu à gauche, il le repose à sa place */
  function pichetEtat(T){ if(T>=q) return null;
    if(T<P0[1]) return [...REPOS0,0,true];
    if(T<P0[2]){ const p=seg(T,[[P0[1],P0[2],REPOS0,[REPOS0[0],590]]]); return [...p,0,p[1]>545]; }
    if(T<P0[3]){ const p=seg(T,[[P0[2],P0[3],[REPOS0[0],590],[XV[0]+OFF,FY]]]); return [...p,0,false]; }
    if(T<D0[0]){ const [x]=ouEst(T); return [x+OFF,FY-40*douxE(entreE(T,ver+15.3,ver+15.9)),pente(T),false]; }   /* il le lève un peu pour revenir : au-dessus des verres */
    if(T<D0[1]){ const p=seg(T,[[D0[0],D0[1],[XV[0]+OFF,FY-40],[REPOS0[0],590]]]); return [...p,0,false]; }
    if(T<D0[2]){ const p=seg(T,[[D0[1],D0[2],[REPOS0[0],590],REPOS0]]); return [...p,0,p[1]>545]; }
    return [...REPOS0,0,true]; }

  /* la bouteille du milieu : elle saute par-dessus celle de gauche (jamais dessus), jusque dans la main de Ti Margo, sous le robinet */
  const PRISE=[620,480], DPR=[62,150];                              /* le poing ; le pied de la bouteille par rapport au poing */
  const SAUT=[[BX[1],YB],[1350,530],[1120,470],[900,500],[790,625],[PRISE[0]+DPR[0],PRISE[1]+DPR[1]]];
  const tSaut=[r+7.2,r+8.25], tEau=[r+8.45,r+10.25], tBaisse=[r+10.3,r+10.55], tBouchon=[r+10.6,r+10.85], tDescend=[r+10.9,r+11.65], LACHE=r+11.8;
  function crPt(Pt,u){ const n=Pt.length-1, s=Math.min(n-1e-6,Math.max(0,u*n)), i=Math.floor(s), t=s-i, p0=Pt[Math.max(0,i-1)], p1=Pt[i], p2=Pt[i+1], p3=Pt[Math.min(n,i+2)];
    return [0,1].map(k=>.5*(2*p1[k]+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t*t*t)); }
  /* [x, pied, niveau, tenue ?, bouchon] */
  function milieuEtat(T){ if(T<tSaut[0]) return [BX[1],YB,LB[1],false,0];
    if(T<tSaut[1]){ const [x,y]=crPt(SAUT,douxE(entreE(T,...tSaut))); return [x,y,LB[1],false,0]; }
    const L=LB[1]+(.92-LB[1])*entreE(T,tEau[0]+.1,tEau[1]-.05), bo=douxE(entreE(T,...tBouchon)), dy=45*douxE(entreE(T,...tBaisse))+115*douxE(entreE(T,...tDescend)); /* d'abord 45 px plus bas : le bouchon pousse sous l'embout du robinet, sans le toucher */
    return [PRISE[0]+DPR[0],PRISE[1]+DPR[1]+dy,L,true,bo]; }

  /* ---------- dessiner ---------- */
  function dessiner(T){
    if(T<q){ K.debut('gouter');
      /* les lueurs pâles (toile du fond, derrière Ti Margo et derrière les verres) */
      const pa=[0,1,2].map(k=>Math.max(luMS(T,tVerres0-.3+k*.22,tPareils0-.4)*.55,luMS(T,tPareils0-.3,K.fin('00-accroche')+.6)*.6,
        T<reg?0:luMS(T,tPareils2-.5,tRegarde-.4)*.6,
        [luMS(T,tPremier-.3,tPetit+.9),luMS(T,tDeux-.3,ver+6.7),luMS(T,tTroisieme-.3,ver+11.8)][k]*.5));
      GX.forEach((x,k)=>{ if(pa[k]>0) lueurMS(fond,x,YB-GH*.5,GW*.95,GH*.72,pa[k]); });
      const p=pichetEtat(T); if(p&&!p[3]) pichet(fond,p[0],p[1],p[2]);
      if(T<acc+6) ceintureMS(fond,1720,150,.8);
      table(dev); if(p&&p[3]) pichet(dev,p[0],p[1],p[2]);
      GX.forEach((x,k)=>{ const v=T<ver?0:niveau(k,T), c=coule(k,T);
        const brV=T<reg?luMS(T,VERSE[k].mont[0][0],VERSE[k].fil[1]+.9)*.9:0;
        const brR=T>=reg?Math.max(luMS(T,tRegarde-.15+k*.45,tIci-.25)*.95,k===2?luMS(T,tIci-.3)*.95:0):0;
        const l=k===2&&T>=reg?luMS(T,tIci-.3)*(.9+.1*Math.sin(Math.PI*entreE(T,tHaut2-.3,tHaut2+.5))):0;
        verre(dev,x,v,{l,br:Math.max(brV,brR),flot:c>0&&p?(cc,ys)=>filetJus(cc,becDe(p[0],p[1],p[2]),ys,c):null}); }); }
    else { K.debut('evier'); const R=T>=r, z=k=>R?1:douxE(entreE(T,tVoici-.35+k*.15,tVoici+.15+k*.15));
      const pa=R?(1-douxE(entreE(T,r,r+.6)))*.55:Math.max(luMS(T,tToutes-.3,tToutes+1.6)*.5,luMS(T,tMontre-.3)*.55);
      const M=milieuEtat(T);
      BX.forEach((x,k)=>{ if(pa>0&&z(k)>0&&!(k===1&&M[0]!==BX[1])) lueurMS(fond,x,YB-150,BW*.95,190,pa*z(k)); });
      sacFond(fond);
      /* la bouteille du milieu, une fois partie : peinte sur la toile du fond (le poing de Ti Margo passe devant) */
      const lM=R?luMS(T,tBout-.35,tSaut[0]+.3)*.95:0, brM=R?luMS(T,tMonteR-.3,tSaut[0]+.2):0;
      if(R&&T>=tSaut[0]){ const eau=entreE(T,tEau[0],tEau[0]+.15)*(1-entreE(T,tEau[1],tEau[1]+.15));
        bouteille(fond,M[0],M[1],M[2],{l:lM,bouchon:M[4],flot:eau>0?(cc,ys)=>filetEau(cc,ys,eau):null}); }
      comptoir(dev); sacDevant(dev);
      BX.forEach((x,k)=>{ if(k===1&&R&&T>=tSaut[0]) return; const s=z(k); if(s<=0) return;
        dev.save(); dev.globalAlpha=Math.min(1,s); const kk=.7+.3*s; dev.translate(x,YB); dev.scale(kk,kk); dev.translate(-x,-YB);
        bouteille(dev,x,YB,LB[k],k===1?{l:lM,br:brM}:{}); dev.restore(); }); }
    K.nuit(T); }

  miniMS(reg+2.2,'Où y a-t-il <span style="color:#e8590c">le plus</span> de jus ?',{x:560,w:1300,y:28,fs:96});
  const f=K.film({ titre:'Le goûter', cuts:[q],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX (leçon 9) : aucune main près du visage */
      g.reflechit=g.regarde; g.ecoute=g.regarde; g.fier=g.ouvre; g.oups=g.ouvre;
      const salut=(t,d)=>{ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.gesteD='ouverte'; P.md.set(1.3,2.2+.5*e,.35); P.cd.set(1.0,1.8,.1); P.tourneD=Math.sin(T*11)*.42*e; P.tetY=.1; };
      camMS(cam); mainD.g.scale.setScalar(1); scene.taille=1; scene.y=0;
      const [x,va]=ouEst(T); scene.x=X_MS(x); scene.ry=va?.3:T>=q?.5:.18; dessiner(T);
      if(!va){ P.qSway=-.6; P.qEnroule=T>=q?1.4:1.25; }   /* debout : la queue serrée, loin du verre et du sac */
      if(va) marcher(T,P);
      else if(T<q){ if(T<acc+1.6) salut(T-acc,1.6); else if(T<P0[0]) g.ouvre(); else if(T<reg) g.ouvre(); else g.regarde(); }
      else if(T<r){ if(T<tVoici-.2) g.ouvre(); else if(T<K.fin('03-question')) g.regarde(); else { g.ouvre(); P.tetY=.12; P.regY=.1; } }
      else if(T<j){ if(T<r+2.4) g.ouvre(); else g.regarde(); }
      else { g.ouvre(); if(T>=tBye-.2) salut(T-tBye+.2,3.4); }
      /* dans la cuisine, debout : le poing gauche contre le ventre (loin du verre précédent, et dans l'écran au salut) */
      if(!va&&T<q){ P.mg.set(-.25,1.5,.55); P.cg.set(-.6,1.72,.25); }
      /* la main droite : le pichet (reposé à gauche, revenu là où il l'a pris : il ne passe sur aucun verre), puis la bouteille */
      let v=null, geste='poing';
      if(T<q){
        if(T>=P0[0]&&T<P0[1]) v=seg(T,[[P0[0],P0[1],[x+150,590],REPOS0]]);
        else if(T>=P0[1]&&T<D0[2]){ const p=pichetEtat(T); v=[p[0],p[1]]; }
        else if(T>=D0[2]&&T<D0[2]+.45) v=seg(T,[[D0[2],D0[2]+.45,REPOS0,[x+150,590]]]); }
      else if(T>=r){
        if(T>=tSaut[0]-.5&&T<tSaut[1]){ v=seg(T,[[tSaut[0]-.5,tSaut[0]-.1,[x+150,590],PRISE]])||PRISE; geste='ouverte'; }
        else if(T>=tSaut[1]&&T<LACHE){ const M=milieuEtat(T); v=[M[0]-DPR[0],M[1]-DPR[1]]; }
        else if(T>=LACHE&&T<LACHE+.4){ v=seg(T,[[LACHE,LACHE+.4,[PRISE[0],PRISE[1]+160],[x+150,590]]]); geste='ouverte'; } }
      if(v) g.vers(v[0],v[1],geste);
      if(window.MINI) g.regarde(); } });
  f.question.rebours=12; return f;
};
