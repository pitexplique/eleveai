/* MOYENNE SECTION 45 « Le jeu " même forme " » (ms_solide_pareil), plein écran, 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §45.
   Deux objets ont la même forme, même si leur taille ou leur couleur change. Ti Margo seul dans un salon, devant une table basse.
   00 : elle prend la grosse balle rouge sur la table et la tient (une boule).   01 : elle la repose ; une orange, puis une petite bille, posées à côté.
   02 : elle tient un dé ; un gros cube rouge, puis un petit glaçon sur sa soucoupe.
   Question : elle tient une boîte de conserve ; sur la table, BOUGIE (gauche), balle (milieu), dé (droite) → la bougie. 12 s de silence.
   Réponse : le haut, le bas, puis le côté de la boîte brillent, aux mots ; la bougie fait de même ; mèche seule avant, sa flamme naît seulement
   à « La bougie aussi » ; puis la balle (ronde) et le dé (faces carrées). Fin « C'est fini. À bientôt ! » qui s'assombrit. */
FILMS['solide-pareil']=function(){
  const PI=Math.PI;
  /* la table basse (lue par le décor : déclarée avant kitMS) */
  const TG=880, TD=1900, TH=754, TF=800, SOL_T=785;        /* bords gauche et droit du devant ; le fond et le devant du plateau ; là où l'on pose */
  const K=kitMS({'00-accroche':12.313,'01-boule':13.828,'02-cube':16.133,'03-question':11.879,'03b-reponse':17.629,'04-fin':3.484},
    {salon:c=>decor(c)},{'03-question':12.4});
  const {fond,q,r,j}=K, [acc,bou,cub]=K.t;
  const m0=K.m('00-accroche'), tBalle0=m0('balle'), tBoule0=m0('boule');
  const m1=K.m('01-boule'), tOrange=m1('orange'), tMeme1=m1('meme',1), tBille=m1('bille'), tMeme2=m1('meme',2), tTaille=m1('taille'), tPas1=m1('pas');
  const m2=K.m('02-cube'), tDe=m2('de'), tFaces=m2('faces'), tCarrees=m2('carrees'), tGros=m2('gros',1), tCube=m2('cube'), tMeme3=m2('meme',1), tGlacon=m2('glacon'), tMeme4=m2('meme',2), tPetit=m2('petit');
  const mq=K.m('03-question'), tObjet=mq('objet'), tMontre=mq('montrele');
  const mr=K.m('03b-reponse'), tHaut=mr('haut'), tBas=mr('bas'), tArrondie=mr('arrondie'), tCote=mr('cote'), tBougie=mr('bougie'), tAussi=mr('aussi'), tMemeR=mr('meme'),
    tBalleR=mr('balle'), tRondeR=mr('ronde'), tDeR=mr('de',2), tFacesR=mr('faces'), tCarreesR=mr('carrees');
  const tBye=K.m('04-fin')('bientot');

  /* ---------- les places ---------- */
  const RB=100, RO=66, RBI=27, TDE=120, TCU=220, TGL=62, TDQ=180, RBQ=105;   /* tailles : balle, orange, bille ; dé tenu, gros cube, glaçon ; dé et balle de la question */
  const XP=990;                                  /* la place de la table la plus proche de Ti Margo : on y prend, on y repose */
  const X1=[XP,1270,1500], X2=[1300,1630], XC=[1080,1420,1735];
  const M_B=[700,610], M_D=[700,610], M_C=[700,640];   /* le poing qui tient la balle, le dé, la boîte */
  const B_MAIN=[M_B[0]+8,M_B[1]+RB*.82], D_MAIN=[M_D[0]+92,M_D[1]+115], C_MAIN=[M_C[0]+82,M_C[1]+28];   /* l'objet tenu : centre de la balle ; bas du dé ; haut de la boîte */
  const CW=150, CH=180, BW=120, BH=230;           /* la boîte de conserve ; la bougie */
  const C_SOL=[720,938];                          /* la boîte posée par terre à la fin, à côté de Ti Margo (loin de sa queue et de la table) */
  /* les instants : prise (table → main) et pose (main → table) */
  const B_PRIS=[3.1,3.9], B_POSE=[K.fin('00-accroche')+.25,K.fin('00-accroche')+1.05], B_PART=bou+13.9;   /* la balle part avec l'orange et la bille */
  const D_VIENT=K.fin('01-boule')+.65, D_PRIS=[D_VIENT+.6,D_VIENT+1.4], D_POSE=[K.fin('02-cube')+.15,K.fin('02-cube')+.9], D_PART=K.fin('02-cube')+.9;
  const C_VIENT=D_PART+.45, C_PRIS=[C_VIENT+.4,C_VIENT+1.1], C_POSE=[K.fin('03b-reponse')+.3,K.fin('03b-reponse')+1.1];

  /* ---------- le salon : le mur, la fenêtre, un tableau, le parquet, le tapis, la table basse ---------- */
  function decor(c){
    c.fillStyle='#fdf1dc'; c.fillRect(0,0,1920,640); c.fillStyle='rgba(240,196,128,.16)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,70,640);
    fenetreMS(c,430,100,380,330);
    /* un tableau : des collines et un soleil, sans rien à lire */
    c.save(); c.lineJoin='round'; c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=6; c.beginPath(); c.roundRect(1520,120,280,210,10); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.fillRect(1542,142,236,166); c.fillStyle='#8fd07f'; c.beginPath(); c.ellipse(1610,308,110,60,0,PI,0); c.fill(); c.fillStyle='#69b85b'; c.beginPath(); c.ellipse(1730,308,90,46,0,PI,0); c.fill();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1730,190,26,0,7); c.fill(); c.restore();
    plancherMS(c,640);
    tapisMS(c,1390,900,560,62,'#f3e3d3','#c27a5c');
    /* la table basse : pieds du fond, plateau vu un peu de dessus, bandeau, pieds de devant */
    c.save(); c.lineJoin='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=5;
    c.fillStyle='#8a5a2b'; for(const x of [TG+52,TD-70]){ c.beginPath(); c.roundRect(x,TF+20,28,108,6); c.fill(); c.stroke(); }
    c.fillStyle='#c98e55'; c.beginPath(); c.moveTo(TG,TF); c.lineTo(TD,TF); c.lineTo(TD-28,TH); c.lineTo(TG+28,TH); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,58,30,.25)'; c.lineWidth=3; for(const v of [.33,.66]){ c.beginPath(); c.moveTo(TG+28*(1-v),TH+(TF-TH)*v); c.lineTo(TD-28*(1-v),TH+(TF-TH)*v); c.stroke(); }
    c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.fillStyle='#a86b38'; c.beginPath(); c.roundRect(TG-6,TF,TD-TG+12,32,6); c.fill(); c.stroke();
    c.fillStyle='#9c6331'; for(const x of [TG+6,TD-40]){ c.beginPath(); c.roundRect(x,TF+30,34,128,6); c.fill(); c.stroke(); }
    c.restore(); }

  /* ---------- les dessins (suffixe 45) ---------- */
  const lerp=(a,b,u)=>a+(b-a)*u;
  /* une boule : 'rouge' (la grosse balle rouge à bande blanche), 'orange', 'bille' (verre bleu, spirale) ; (x, y) = le centre ; th = l'angle */
  function boule45(c,x,y,R,type,{l=0,z=1,th=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); R*=k; if(R<6) return; if(l>0) lueurMS(c,x,y,R*1.5,R*1.5,l);
    c.save(); c.globalAlpha*=Math.min(1,z); c.lineJoin='round';
    if(type==='rouge'){ const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.08,x,y,R); g.addColorStop(0,'#ffa8a8'); g.addColorStop(.5,'#e03131'); g.addColorStop(1,'#a51111');
      c.fillStyle=g; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
      c.save(); c.beginPath(); c.arc(x,y,R,0,7); c.clip(); c.translate(x,y); c.rotate(th-.35); c.strokeStyle='rgba(255,255,255,.93)'; c.lineWidth=R*.17; c.beginPath(); c.ellipse(0,0,R*1.02,R*.36,0,0,7); c.stroke(); c.restore();
      c.strokeStyle='#7a1010'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.stroke();
      c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-R*.42,y-R*.45,R*.2,R*.12,-.7,0,7); c.fill(); }
    else if(type==='orange'){ const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.1,x,y,R); g.addColorStop(0,'#ffc078'); g.addColorStop(.45,'#ff922b'); g.addColorStop(1,'#f06a00');
      c.fillStyle=g; c.strokeStyle='#a84300'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
      c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='rgba(190,70,0,.45)'; for(let i=0;i<26;i++){ const d=R*.84*Math.sqrt((i+.5)/26), t=i*2.4; c.beginPath(); c.arc(d*Math.cos(t),d*Math.sin(t),R*.03,0,7); c.fill(); }
      c.fillStyle='#5c3a12'; c.beginPath(); c.ellipse(0,-R*.9,R*.09,R*.07,0,0,7); c.fill();
      c.fillStyle='#40a047'; c.strokeStyle='#1b5e20'; c.lineWidth=3.5; c.beginPath(); c.moveTo(0,-R*.9); c.bezierCurveTo(R*.12,-R*1.24,R*.5,-R*1.15,R*.62,-R*.86); c.bezierCurveTo(R*.4,-R*.78,R*.15,-R*.8,0,-R*.9); c.closePath(); c.fill(); c.stroke(); c.restore();
      c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-R*.42,y-R*.42,R*.2,R*.12,-.7,0,7); c.fill(); }
    else { const g=c.createRadialGradient(x-R*.3,y-R*.35,R*.1,x,y,R); g.addColorStop(0,'#d0ebff'); g.addColorStop(.55,'#4dabf7'); g.addColorStop(1,'#1864ab');
      c.fillStyle=g; c.strokeStyle='#0b4a85'; c.lineWidth=3.5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
      c.save(); c.beginPath(); c.arc(x,y,R-2,0,7); c.clip(); c.translate(x,y); c.rotate(th); c.lineCap='round';
      for(const [col,w,o] of [['#ffffff',R*.2,0],['#fcc419',R*.13,PI]]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); for(let i=0;i<=30;i++){ const u=i/30, a=o+u*PI*1.2, rr=R*(.1+.75*u); i?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.stroke(); }
      c.restore(); c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x-R*.4,y-R*.45,R*.2,R*.12,-.7,0,7); c.fill(); }
    c.restore(); }
  /* l'ombre d'un objet posé sur la table */
  const ombreT=(c,x,rx,a=.24)=>ombreMS(c,x,SOL_T+3,rx,10,a);

  /* un cube vu de face et un peu de dessus (trois faces) : (x, y) = le milieu du bas ; 'de' (5 devant, 1 dessus, 3 sur le côté), 'rouge', 'glace' ; fa = les faces plates allumées */
  const STY={de:['#ffffff','#f1f3f5','#d5dadf','#343a40'],rouge:['#e03131','#ff6b6b','#a61e1e','#5c0f0f'],glace:['rgba(214,238,255,.97)','rgba(240,250,255,.98)','rgba(170,216,247,.97)','#4a90c2']};
  function cube45(c,x,y,t,sorte,{l=0,fa=0,z=1,ombre=true}={}){ if(z<=0) return; const k=Math.min(1.12,z)*(1+.05*Math.min(1,l)), D=[.42*t,-.3*t], x0=-(t+D[0])/2;
    if(l>0) lueurMS(c,x+(x0+(t+D[0])/2)*k,y-t*k*.62,t*k*.98,t*k*.92,l);
    const [cf,ct,cs,tr]=STY[sorte];
    c.save(); c.globalAlpha*=Math.min(1,z); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; if(ombre) ombreMS(c,D[0]*.3,2,(t+D[0])*.62,12,.22);
    const F=[[x0,-t],[x0+t,-t],[x0+t,0],[x0,0]], TT=[[x0+D[0],-t+D[1]],[x0+t+D[0],-t+D[1]],[x0+t,-t],[x0,-t]], SS=[[x0+t,-t],[x0+t+D[0],-t+D[1]],[x0+t+D[0],D[1]],[x0+t,0]];
    const lw=Math.max(3.5,Math.min(6,t*.035));
    const quad=(P,col)=>{ c.fillStyle=col; c.strokeStyle=tr; c.lineWidth=lw; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.stroke(); };
    const sur=(P,L,rr)=>{ c.save(); const [P0,P1,,P3]=P; c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); c.fillStyle='#212529'; for(const [u,v] of L){ c.beginPath(); c.ellipse(u,v,rr,rr,0,0,7); c.fill(); } c.restore(); };
    quad(TT,ct); quad(SS,cs); quad(F,cf);
    if(sorte==='de'){ sur([TT[3],TT[2],TT[1],TT[0]],[[.5,.5]],.12); sur([SS[0],SS[1],SS[2],SS[3]].map((p,i)=>p),[[.25,.25],[.5,.5],[.75,.75]],.09);
      c.fillStyle='#212529'; for(const [u,v] of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]){ c.beginPath(); c.arc(x0+u*t,-t+v*t,t*.085,0,7); c.fill(); } }
    if(sorte==='rouge'){ c.strokeStyle='rgba(255,255,255,.32)'; c.lineWidth=6; c.beginPath(); c.roundRect(x0+16,-t+16,t-32,t-32,8); c.stroke(); }
    if(sorte==='glace'){ /* le glaçon : reflets blancs, deux petites bulles */ c.strokeStyle='rgba(255,255,255,.95)'; c.lineCap='round'; c.lineWidth=Math.max(3,t*.07);
      c.beginPath(); c.moveTo(x0+t*.18,-t*.78); c.lineTo(x0+t*.42,-t*.78); c.stroke(); c.beginPath(); c.moveTo(x0+t*.18,-t*.78); c.lineTo(x0+t*.18,-t*.5); c.stroke();
      c.fillStyle='rgba(255,255,255,.9)'; for(const [u,v,rr] of [[.66,.62,.07],[.55,.38,.045]]){ c.beginPath(); c.arc(x0+u*t,-t+v*t,t*rr,0,7); c.fill(); } }
    if(fa>0){ c.save(); c.globalAlpha*=Math.min(1,fa); c.shadowColor='#ff9f1a'; c.shadowBlur=22; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.fillStyle='rgba(255,224,90,.32)';
      for(const P of [F,TT,SS]){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
    c.restore(); }
  /* la petite soucoupe du glaçon */
  function soucoupe45(c,x,z=1){ if(z<=0) return; c.save(); c.globalAlpha*=Math.min(1,z); c.fillStyle='#e7f5ff'; c.strokeStyle='#4a90c2'; c.lineWidth=4; c.beginPath(); c.ellipse(x,SOL_T+2,72,15,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(74,144,194,.5)'; c.lineWidth=3; c.beginPath(); c.ellipse(x,SOL_T,44,8,0,0,7); c.stroke(); c.restore(); }

  /* un cylindre debout : 'boite' (boîte de conserve : métal, étiquette bleue à l'épi de maïs) ou 'bougie' (cire rose, mèche, flamme) ; (x, yb) = le milieu du bas ;
     haut, bas, cote (0 → 1) : le haut, le bas, le côté brillent ; flamme = la taille de la flamme (bougie) */
  function cyl45(c,x,yb,w,h,sorte,{l=0,z=1,haut=0,bas=0,cote=0,flamme=1,T=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), rx=w/2, ry=w*.18, bg=sorte==='bougie';
    const fh=bg&&flamme>0;   /* halo agrandi vers la flamme seulement quand elle brûle : avant, même halo que la boîte */
    if(l>0) lueurMS(c,x,yb-(h*.5+(fh?34:0))*k,(rx+44)*k,(h*.5+(fh?92:70))*k,l);
    c.save(); c.globalAlpha*=Math.min(1,z); c.translate(x,yb); c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
    const tr=bg?'#a61e4d':'#495057';
    const cote_=()=>{ c.beginPath(); c.moveTo(-rx,-h); c.lineTo(-rx,0); c.ellipse(0,0,rx,ry,0,PI,0,true); c.lineTo(rx,-h); c.ellipse(0,-h,rx,ry,0,0,PI,false); c.closePath(); };
    ombreMS(c,0,4,rx*1.2,ry*.9,.25);
    const g=c.createLinearGradient(-rx,0,rx,0); for(const [u,col] of (bg?[[0,'#d6336c'],[.3,'#ffc9de'],[.62,'#f783ac'],[1,'#c2255c']]:[[0,'#868e96'],[.3,'#f8f9fa'],[.62,'#ced4da'],[1,'#6c757d']])) g.addColorStop(u,col);
    c.fillStyle=g; cote_(); c.fill();
    if(!bg){ /* l'étiquette, qui suit l'arrondi */ c.save(); cote_(); c.clip();
      const e=c.createLinearGradient(-rx,0,rx,0); e.addColorStop(0,'#1864ab'); e.addColorStop(.3,'#4dabf7'); e.addColorStop(.65,'#228be6'); e.addColorStop(1,'#0b4a85');
      c.fillStyle=e; c.beginPath(); c.moveTo(-rx,-h*.82); c.ellipse(0,-h*.82,rx,ry,0,PI,0,true); c.lineTo(rx,-h*.16); c.ellipse(0,-h*.16,rx,ry,0,0,PI,false); c.closePath(); c.fill();
      c.strokeStyle='#fff'; c.lineWidth=5; for(const v of [.82,.16]){ c.beginPath(); c.ellipse(0,-h*v,rx,ry,0,0,PI,false); c.stroke(); }
      /* l'épi de maïs */ const cy=-h*.47+ry*.5; c.fillStyle='#40c057'; c.strokeStyle='#1e6b30'; c.lineWidth=3;
      for(const d of [-1,1]){ c.beginPath(); c.moveTo(-4,cy+38); c.quadraticCurveTo(d*30,cy+10,d*20,cy-26); c.quadraticCurveTo(d*10,cy+8,-4+d*4,cy+38); c.closePath(); c.fill(); c.stroke(); }
      c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.ellipse(-4,cy,15,32,0,0,7); c.fill(); c.stroke();
      c.fillStyle='#e67700'; for(let i=0;i<4;i++) for(const u of [-6,4]){ c.beginPath(); c.arc(-4+u,cy-20+i*13,2.4,0,7); c.fill(); }
      c.restore();
      /* les cercles en relief du métal, en haut et en bas */ c.strokeStyle='#868e96'; c.lineWidth=3; for(const v of [h-9,9]){ c.beginPath(); c.ellipse(0,-v,rx,ry,0,0,PI,false); c.stroke(); } }
    else { /* une coulure de cire */ c.fillStyle='#f783ac'; c.strokeStyle=tr; c.lineWidth=3; c.beginPath(); c.moveTo(-rx*.55,-h+ry*.75); c.lineTo(-rx*.55,-h+ry+38); c.arc(-rx*.42,-h+ry+38,rx*.13,PI,0,true); c.lineTo(-rx*.29,-h+ry*.95); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-rx*.5,-h+ry+12,7,h*.62); }
    /* le contour du côté, puis le dessus */
    c.strokeStyle=tr; c.lineWidth=5; cote_(); c.stroke();
    c.fillStyle=bg?'#ffdeeb':'#dee2e6'; c.beginPath(); c.ellipse(0,-h,rx,ry,0,0,7); c.fill(); c.stroke();
    if(!bg){ c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-h,rx*.82,ry*.78,0,0,7); c.stroke(); }
    else { c.fillStyle='rgba(214,51,108,.18)'; c.beginPath(); c.ellipse(0,-h+2,rx*.6,ry*.55,0,0,7); c.fill(); }
    /* les parties qui brillent : le côté, le bas (le disque du fond, vu « à travers »), le haut */
    const or=(a,fn,f)=>{ if(a<=0) return; c.save(); c.globalAlpha*=Math.min(1,a); c.shadowColor='#ff9f1a'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.fillStyle=`rgba(255,224,90,${f})`; fn(); c.fill(); c.stroke(); c.restore(); };
    or(cote,cote_,0);
    or(bas,()=>{ c.beginPath(); c.ellipse(0,0,rx,ry,0,0,7); },.15);
    or(haut,()=>{ c.beginPath(); c.ellipse(0,-h,rx,ry,0,0,7); },.55);
    if(bg){ /* la mèche, la flamme */ c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(0,-h); c.quadraticCurveTo(3,-h-12,1,-h-24); c.stroke();
      if(flamme>0){ const f=flamme, s=Math.sin(T*9)*2.5*f, fy=-h-24; lueurMS(c,1,fy-30*f,40*f,54*f,.75);
        const fg=c.createRadialGradient(1,fy-18*f,2,1,fy-26*f,44*f); fg.addColorStop(0,'#fff9db'); fg.addColorStop(.45,'#ffd43b'); fg.addColorStop(1,'#fd7e14');
        c.fillStyle=fg; c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.moveTo(1+s,fy-74*f); c.bezierCurveTo(1+26*f,fy-34*f,1+22*f,fy+4,1,fy+4); c.bezierCurveTo(1-22*f,fy+4,1-26*f,fy-34*f,1+s,fy-74*f); c.closePath(); c.fill(); c.stroke(); } }
    c.restore(); }

  /* ---------- où est chaque objet ---------- */
  const pop=(T,t0,t1=1e9)=>douxE(entreE(T,t0,t0+.4))*(1-douxE(entreE(T,t1,t1+.4)));
  /* un objet pris sur la table puis tenu puis reposé : A = sur la table, M = dans la main ; renvoie [x, y] */
  const trajet=(T,A,M,pris,pose,h=120)=>{ if(T<pris[0]) return A; if(T<pris[1]) return volMA(A,M,entreE(T,...pris),h); if(!pose||T<pose[0]) return M; if(T<pose[1]) return volMA(M,A,entreE(T,...pose),h); return A; };
  const B_TAB=[XP,SOL_T-RB], D_TAB=[XP,SOL_T];
  /* la boîte : de la table à la main, puis de la main au sol (C_SOL = son bas) */
  const C_TAB=[XP+15,SOL_T-CH], C_BAS=[C_SOL[0],C_SOL[1]-CH];

  function dessiner(T){ K.debut('salon');
    if(T<acc+6) ceintureMS(fond,1200,120,.85);
    if(T<D_VIENT){ /* 00 et 01 : la balle rouge, l'orange, la bille */
      const zo=pop(T,tOrange-.4,B_PART), zb=pop(T,tBille-.4,B_PART), zB=T<B_PART?1:1-douxE(entreE(T,B_PART,B_PART+.4));
      const lT=luMS(T,tTaille-.3,tPas1+1.0)*.7;
      const lB=Math.max(luMS(T,tBalle0-.3,tBoule0+1.2)*.8,luMS(T,tMeme1-.3,tMeme1+1.1)*.7,luMS(T,tMeme2-.3,tMeme2+1.1)*.7,lT);
      const lo=Math.max(luMS(T,tOrange-.2,tMeme1+1.1)*.8,lT), lb=Math.max(luMS(T,tBille-.2,tMeme2+1.1)*.85,lT);
      if(zo>0){ ombreT(fond,X1[1],RO*.85*zo); boule45(fond,X1[1],SOL_T-RO,RO,'orange',{z:zo,l:lo}); }
      if(zb>0){ ombreT(fond,X1[2],RBI*1.1*zb,.3); boule45(fond,X1[2],SOL_T-RBI,RBI,'bille',{z:zb,l:lb,th:.6}); }
      const [x,y]=trajet(T,B_TAB,B_MAIN,B_PRIS,B_POSE,110), posee=T<B_PRIS[0]||T>=B_POSE[1];
      if(posee) ombreT(fond,x,RB*.85*zB); boule45(fond,x,y,RB,'rouge',{z:zB,l:lB,th:.2});
      K.nuit(T); return; }
    if(T<C_VIENT){ /* 02 : le dé tenu, le gros cube rouge, le glaçon */
      const zD=pop(T,D_VIENT,D_PART), zc=pop(T,tGros-.45,D_PART-.2), zg=pop(T,tGlacon-.45,D_PART-.2);
      const lc=luMS(T,tCube-.3,tMeme3+1.2)*.8, lg=luMS(T,tGlacon-.25,tPetit+1.1)*.85;
      const fD=luMS(T,tFaces-.3,tCarrees+1.0), lD=Math.max(luMS(T,tMeme3-.3,tMeme3+1.1),luMS(T,tMeme4-.3,tMeme4+1.1))*.7;
      if(zc>0) cube45(fond,X2[0],SOL_T,TCU,'rouge',{z:zc,l:lc});
      if(zg>0){ soucoupe45(fond,X2[1],zg); cube45(fond,X2[1],SOL_T-4,TGL,'glace',{z:zg,l:lg,ombre:false}); }
      const [x,y]=trajet(T,D_TAB,D_MAIN,D_PRIS,D_POSE,110);
      cube45(fond,x,y,TDE,'de',{z:zD,fa:fD,l:lD,ombre:T<D_PRIS[0]||T>=D_POSE[1]});
      K.nuit(T); return; }
    /* 03 : la boîte tenue ; la bougie, la balle, le dé ; puis la réponse */
    const R=T>=r, ap=i=>douxE(entreE(T,tObjet-.3+i*.2,tObjet+.2+i*.2)), pa=R?(1-douxE(entreE(T,r,r+.5)))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    const fin=tMemeR+1.3, partie=(t0)=>R?luMS(T,t0-.25,fin):0;
    const lBou=R?luMS(T,tBougie-.35):0, fl=R?douxE(entreE(T,tAussi-.1,tAussi+.5)):0;   /* mèche seule jusqu'à « aussi », puis la flamme naît */
    const lBa=R?luMS(T,tBalleR-.3,tRondeR+1.0)*.6:0, lDe=R?luMS(T,tDeR-.3,tCarreesR+1.0)*.6:0, fDe=R?luMS(T,tFacesR-.3,tCarreesR+1.0):0;
    /* la bougie (gauche), la balle (milieu), le dé (droite) */
    if(ap(0)>.99) ombreT(fond,XC[0],BW*.6);
    cyl45(fond,XC[0],SOL_T,BW,BH,'bougie',{z:ap(0),l:Math.max(pa*.3,lBou),haut:partie(tBougie-.05),bas:partie(tBougie+.25),cote:partie(tAussi),flamme:fl,T});
    if(ap(1)>.99) ombreT(fond,XC[1],RBQ*.85);
    boule45(fond,XC[1],SOL_T-RBQ,RBQ,'rouge',{z:ap(1),l:Math.max(pa*.3,lBa),th:.2});
    cube45(fond,XC[2],SOL_T,TDQ,'de',{z:ap(2),l:Math.max(pa*.3,lDe),fa:fDe,ombre:ap(2)>.99});
    /* la boîte de conserve : prise sur la table, tenue, posée par terre à la fin */
    { const zC=pop(T,C_VIENT), [x,y]=trajet(T,C_TAB,C_MAIN,C_PRIS,null,110); let X=x, Y=y;
      if(T>=C_POSE[0]){ [X,Y]=volMA(C_MAIN,C_BAS,entreE(T,...C_POSE),40); }
      cyl45(fond,X,Y+CH,CW,CH,'boite',{z:zC,haut:partie(tHaut),bas:partie(tBas),cote:partie(tArrondie)}); }
    K.nuit(T); }

  miniMS(q+9.5,'Quel objet a <span style="color:#d6336c">la même forme</span> ?',{x:760,w:1080,y:14,fs:88,bas:16,px:600,pw:1300});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX : la main reste à plus de 40 px de la tête (montrer, pouce, coucou) */
      g.montre=()=>{ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; };
      g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.3,2.35+Math.sin(T*4)*.05,.45); P.cd.set(.95,1.75,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; };
      g.salut=(t,d=1.4)=>{ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.3,2.15+.6*e,.3); P.cd.set(1.0,1.85,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; };
      g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; }; g.ecoute=g.montre;
      camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.18; dessiner(T);
      /* la main qui tient (ou qui attend l'objet) : la balle, le dé, la boîte */
      const tenir=(M,a,pris,pose,b)=>{ if(T<a||T>=b) return false; g.vers(...M,T>=pris&&T<pose?'poing':'ouverte'); return true; };
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(tenir(M_B,2.6,B_PRIS[1]-.08,B_POSE[0],B_POSE[1]+.3)) {}
      else if(tenir(M_D,D_PRIS[0]-.4,D_PRIS[1]-.08,D_POSE[0],C_PRIS[0]-.1)) {}
      else if(tenir(M_C,C_PRIS[0]-.1,C_PRIS[1]-.08,C_POSE[0],C_POSE[1]+.3)) {}
      else if(T<bou) g.ouvre();
      else if(T<cub) T<tOrange-.3?g.ouvre():T<tPas1+.8?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6); } });
  f.question.rebours=12; return f;
};
