/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 63 : « Les bouteilles de la fermière » (micro gs_contenance_ranger), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 63. Voix : manim/voix/margo-gs-contenance-ranger-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans l'étable de Gisèle, fermière (mur de planches rouges : le lait blanc s'y lit de loin).
   Le verre est peint gris-bleu, OPAQUE (le lait blanc se détache ; un halo d'or ne teinte jamais le lait) ; contour foncé.
   00 : Gisèle (derrière sa table) verse le lait de sa cruche dans la première de quatre bouteilles pareilles ; la vache meugle au mot « vaches ».
   01 : trois GRANDES bouteilles pareilles, mélangées (moitié, un peu, presque en haut) ; le haut du lait brille dans celle qui est dite.
   02 : au geste de Ti Margo, chaque bouteille saute à sa place, à gauche (la moins remplie, celle du milieu, la plus remplie) ;
        l'escalier d'or relie EXACTEMENT le haut du lait.
   Q1 : trois caisses de quatre bouteilles pareilles ; A rouge (descend), B verte (monte puis redescend), C bleue (monte) → C.
   Q2 : trois verres, le lait à la MÊME hauteur (trait de repère) ; A étroit, B très large, C moyen → B.
        Au mot « Regarde », nouveau plan : Ti Margo tient le verre large par le bas (main gauche, loin de son visage), le penche
        au-dessus du verre étroit ; le lait coule, le verre étroit se remplit, DÉBORDE des deux côtés et fait une flaque.
   Gisèle est visible, visage entier, pendant les deux questions (derrière la table, bras qui pendent). Ceinture jaune. Rien à lire.
   ============================================================ */
FILMS['contenance-ranger']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.38,'01-pareilles':14.015,'02-ranger':9.42,'03-question':20.825,'03b-reponse':15.795,'04-question':21.485,'04b-reponse':14.145,'05-appris':12.115,'06-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=787, YT=YC+16;                        /* le dessus de la table ; le pied des objets posés dessus */
  const VERRE='#a3b9c8', VERRE_B='#2f4858', LAIT='#ffffff', LAIT_B='#868e96';
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-pareilles':1.2,'02-ranger':1.6,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tGis0=m0('Gisèle'), tVach0=m0('vaches'), tVers0=m0('verse'), tBout0=m0('bouteilles'), tRang0=m0('ranger');
  const m1=m('01-pareilles'), tPar1=m1('pareilles'), tMon1=m1('monte'), tCi=m1('celle-ci'), tLa=m1('celle-là'), tDer=m1('dernière'), tHaut1=m1('haut');
  const m2=m('02-ranger'), tMoins2=m2('moins'), tMil2=m2('milieu'), tPlus2=m2('plus'), tMon2=m2('monte'), tBou2=m2('bouteille'), tEsc2=m2('escalier');
  const mq=m('03-question'), tCais=mq('caisse'), tEscQ=mq("l'escalier"), cq1=['rouge','verte','bleue'].map(w=>mq(w));
  const mr=m('03b-reponse'), tBleR=mr('bleue'), tMonR=mr('monte'), tEscR=mr('escalier'), tRouR=mr('rouge'), tDesR=mr('descend'), tEnv=mr("l'envers"), tVerR=mr('verte'), tMonR3=mr('monte',3), tRedes=mr('redescend');
  const mq2=m('04-question'), tVerQ=mq2('verres'), tEtrQ=mq2('étroit'), tLarQ=mq2('large'), tMoyQ=mq2('moyen'), tAus=mq2('aussi'), tTroisQ=mq2('trois',2), tPlusQ=mq2('plus'), cq2=[mq2('étroit',2),mq2('large',2),mq2('moyen',2)];
  const ms=m('04b-reponse'), tAusR=ms('aussi'), tPart=ms('partout'), tLarR=ms('large'), tGros=ms('gros'), tCont=ms('contient'), tLaitR=ms('lait',2), tRegR=ms('Regarde'), tVerseR=ms('verse'), tEtrR=ms('étroit'), tOh=ms('Oh'), tDeb=ms('déborde');
  const mA=m('05-appris'), tRecA=mA('récipients'), tMonA=mA('monte'), tVerA=mA('verre'), tLarA=mA('large'), tHauA=mA('hauteur');
  const finTitre=tGis0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, CUT2=tRegR-.25;

  /* ---------- outils de dessin (suffixe BF) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  /* un halo d'or autour d'un chemin (dessiné AVANT l'objet : l'objet opaque le couvre, seul le bord brille) */
  function haloBF(c,chemin,l,ep=18){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=ep; c.lineJoin='round'; c.beginPath(); chemin(c); c.stroke(); c.restore(); }

  /* ---------- une bouteille de lait en verre (pied en (x, yb), échelle s) ; niv = la hauteur du lait depuis le fond (unités s = 1) ----------
     corps : demi-largeur 62 jusqu'à 230 ; épaule jusqu'à 268 ; goulot : demi-largeur 24 jusqu'à 328 ; bague jusqu'à 342.
     l = halo de la bouteille ; haut = le haut du lait brille (un trait d'or SUR la surface) */
  const HB=342, demiB=y=>y>-230?62:y>-268?62+(24-62)*(-230-y)/38:24;
  const cheminB=d=>{ d.moveTo(-24,-330); d.lineTo(-24,-268); d.lineTo(-62,-230); d.lineTo(-62,-14); d.quadraticCurveTo(-62,0,-48,0); d.lineTo(48,0); d.quadraticCurveTo(62,0,62,-14); d.lineTo(62,-230); d.lineTo(24,-268); d.lineTo(24,-330); d.closePath(); };
  function bouteilleBF(c,x,yb,s,niv,{l=0,haut=0}={}){ c.save(); c.translate(x,yb); c.scale(s,s); c.lineJoin='round';
    haloBF(c,cheminB,l,22);
    forme(c,'rgba(60,20,10,.25)',null,0,ell(6,2,70,9));
    forme(c,VERRE,null,0,cheminB);
    const ys=-10-niv; if(niv>0){ c.save(); c.beginPath(); cheminB(c); c.clip(); c.fillStyle=LAIT; c.fillRect(-70,ys,140,ys<-10?-10-ys:0); c.fillStyle='rgba(134,142,150,.18)'; c.fillRect(30,ys,40,-10-ys); c.restore();
      const rx=demiB(ys)-5; forme(c,'#f1f3f5',LAIT_B,3,ell(0,ys,rx,Math.max(3,rx*.14)));
      if(haut>.01){ c.save(); c.globalAlpha=Math.min(1,haut); c.shadowColor='#ff9d00'; c.shadowBlur=18; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-rx+4,ys); c.lineTo(rx-4,ys); c.stroke(); c.restore(); } }
    /* le fond épais, les reflets, le contour, la bague */
    forme(c,'rgba(255,255,255,.35)',null,0,boite(-54,-12,108,9,4));
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineCap='round'; c.lineWidth=10; c.beginPath(); c.moveTo(-44,-210); c.lineTo(-44,-40); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo(-12,-318); c.lineTo(-12,-276); c.stroke();
    forme(c,null,VERRE_B,6,cheminB); forme(c,'#dee2e6',VERRE_B,5,boite(-30,-344,60,16,5));
    c.restore(); }
  /* la surface du lait d'une bouteille, à l'écran : [x gauche, x droite, y] */
  const surfaceB=(x,yb,s,niv)=>{ const ys=-10-niv, rx=demiB(ys)-5; return [x-rx*s,x+rx*s,yb+ys*s]; };

  /* ---------- un verre droit : pied au milieu (0, 0), largeur w, hauteur h ; P = {x, y, a} pose du pied (a = l'angle) ;
     V = l'aire du lait (pixels²) : la surface reste HORIZONTALE, même verre penché ---------- */
  const cheminV=(w,h)=>d=>{ d.moveTo(-w/2,-h); d.lineTo(-w/2,-10); d.quadraticCurveTo(-w/2,0,-w/2+10,0); d.lineTo(w/2-10,0); d.quadraticCurveTo(w/2,0,w/2,-10); d.lineTo(w/2,-h); d.closePath(); };
  const monde=(P,[u,v])=>{ const co=Math.cos(P.a||0), si=Math.sin(P.a||0); return [P.x+u*co-v*si,P.y+u*si+v*co]; };
  const interieur=(w,h)=>[[-w/2+6,-h],[w/2-6,-h],[w/2-6,-12],[-w/2+6,-12]];
  /* le polygone coupé par le demi-plan y ≥ ys (sous la surface) */
  function sous(Q,ys){ const R=[]; for(let i=0;i<Q.length;i++){ const A=Q[i], B=Q[(i+1)%Q.length], a=A[1]>=ys, b=B[1]>=ys; if(a) R.push(A); if(a!==b){ const t=(ys-A[1])/(B[1]-A[1]); R.push([A[0]+(B[0]-A[0])*t,ys]); } } return R; }
  const aire=Q=>Math.abs(Q.reduce((s,p,i)=>{ const q=Q[(i+1)%Q.length]; return s+p[0]*q[1]-q[0]*p[1]; },0))/2;
  /* la hauteur de la surface pour une aire V (dichotomie) ; renvoie [ys, polygone du lait] */
  function laitV(Q,V){ const Y=Q.map(p=>p[1]); let a=Math.min(...Y), b=Math.max(...Y); if(V>=aire(Q)) return [a,Q]; for(let k=0;k<40;k++){ const mm=(a+b)/2; if(aire(sous(Q,mm))>V) a=mm; else b=mm; } return [b,sous(Q,b)]; }
  const capV=(w,h)=>(w-12)*(h-12);
  /* l = halo ; haut = le haut du lait brille ; plein = le lait bombe un peu au-dessus du bord (il déborde) */
  function verreBF(c,P,w,h,V,{l=0,haut=0,plein=0}={}){ const co=P.a||0, ch=cheminV(w,h), M0=c.getTransform();   /* M0 : le repère de l'appelant (la carte est à l'échelle 2) */
    c.save(); c.translate(P.x,P.y); c.rotate(co); c.lineJoin='round'; haloBF(c,ch,l,20); if(Math.abs(co)<.01) forme(c,'rgba(60,20,10,.25)',null,0,ell(6,2,w/2+8,8)); forme(c,VERRE,null,0,ch); c.restore();
    const Q=interieur(w,h).map(p=>monde(P,p)); let ys=null;
    if(V>1){ const [y,L]=laitV(Q,Math.min(V,aire(Q))); ys=y; c.save(); c.translate(P.x,P.y); c.rotate(co); c.beginPath(); ch(c); c.clip(); c.setTransform(M0);
      c.fillStyle=LAIT; c.beginPath(); L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.restore();
      /* la surface : un ovale (verre droit) ou un trait (verre penché) */
      const xs=[]; for(let i=0;i<4;i++){ const A=Q[i], B=Q[(i+1)%4]; if((A[1]-ys)*(B[1]-ys)<=0&&A[1]!==B[1]) xs.push(A[0]+(B[0]-A[0])*(ys-A[1])/(B[1]-A[1])); }
      if(xs.length>=2){ const xa=Math.min(...xs), xb=Math.max(...xs), rx=(xb-xa)/2, xm=(xa+xb)/2;
        if(Math.abs(co)<.01){ if(plein>0) forme(c,LAIT,LAIT_B,3,d=>{ d.ellipse(xm,ys,rx+5,Math.max(5,rx*.12)+8*plein,0,PI,2*PI); d.closePath(); }); forme(c,'#f1f3f5',LAIT_B,3,ell(xm,ys,rx,Math.max(4,rx*.12))); }
        else { c.save(); c.strokeStyle=LAIT_B; c.lineWidth=3; c.beginPath(); c.moveTo(xa,ys); c.lineTo(xb,ys); c.stroke(); c.restore(); }
        if(haut>.01){ c.save(); c.globalAlpha=Math.min(1,haut); c.shadowColor='#ff9d00'; c.shadowBlur=18; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(xa+6,ys); c.lineTo(xb-6,ys); c.stroke(); c.restore(); } } }
    c.save(); c.translate(P.x,P.y); c.rotate(co); c.lineJoin='round';
    forme(c,'rgba(255,255,255,.35)',null,0,boite(-w/2+8,-12,w-16,8,4));
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineCap='round'; c.lineWidth=Math.min(10,w*.12); c.beginPath(); c.moveTo(-w/2+Math.max(12,w*.16),-h+20); c.lineTo(-w/2+Math.max(12,w*.16),-30); c.stroke();
    forme(c,null,VERRE_B,6,ch); forme(c,'rgba(255,255,255,.25)',VERRE_B,4,ell(0,-h,w/2,Math.max(5,w*.07)));
    c.restore(); return ys; }

  /* ---------- l'escalier d'or : il passe EXACTEMENT sur le haut du lait (S = [[x gauche, x droite, y], …]) ; u = 0 → 1 : il se dessine ---------- */
  function escalierBF(c,S,u,l=1,ep=10){ if(u<=0||l<=.01) return; const P=[]; S.forEach(([a,b,y],i)=>{ if(i){ const [,b0,y0]=S[i-1], xm=(b0+a)/2; P.push([xm,y0],[xm,y]); } P.push([a,y],[b,y]); });
    let L=0; const seg=P.slice(1).map((p,i)=>{ const d=Math.hypot(p[0]-P[i][0],p[1]-P[i][1]); L+=d; return d; }); let reste=L*Math.min(1,u);
    c.save(); c.globalAlpha*=Math.min(1,l); c.lineJoin='miter'; c.lineCap='round'; c.shadowColor='#ff9d00'; c.shadowBlur=20;
    for(const [k,e] of [['#e8590c',ep*1.7],['#ffe34d',ep]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(...P[0]); let r=reste;
      for(let i=1;i<P.length&&r>0;i++){ const d=seg[i-1], t=Math.min(1,r/d); c.lineTo(mel(P[i-1][0],P[i][0],t),mel(P[i-1][1],P[i][1],t)); r-=d; } c.stroke(); }
    c.restore(); }

  /* ---------- Gisèle, fermière : pieds en (x, y) (cachés par la table) ; mg, md = ses mains (unités locales) ----------
     Chemise rouge à carreaux, salopette bleue, chapeau de paille. Un bras part toujours de l'épaule, coude vers l'extérieur.
     coucou / coucouG : la main droite / gauche monte par l'EXTÉRIEUR (loin de la joue) et salue au-dessus de l'épaule.
     cruche = {a} : elle tient une cruche de lait par l'anse (main droite), penchée de a (le bec descend vers la droite). */
  const PEAU='#f1c27d', PEAUB='#a0612b';
  const BEC=[78,-46];
  function cruche(c,a){ c.save(); c.rotate(a); c.lineJoin='round';
    c.strokeStyle='#495057'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(18,-30); c.quadraticCurveTo(-12,-28,-10,0); c.quadraticCurveTo(-10,26,18,26); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(18,-30); c.quadraticCurveTo(-12,-28,-10,0); c.quadraticCurveTo(-10,26,18,26); c.stroke();
    forme(c,'#dee2e6','#495057',4,d=>{ d.moveTo(22,-42); d.lineTo(64,-42); d.lineTo(BEC[0],BEC[1]); d.lineTo(68,-34); d.quadraticCurveTo(76,0,70,34); d.quadraticCurveTo(68,44,58,44); d.lineTo(26,44); d.quadraticCurveTo(16,44,15,34); d.quadraticCurveTo(10,0,22,-42); d.closePath(); });
    forme(c,'#1c7ed6',null,0,boite(17,6,54,9,3)); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(26,-30,6,58); c.restore(); }
  function giseleBF(c,x,y,s,T,{mg=[-58,-118],md=[58,-118],coucou=0,coucouG=0,corps=true,bras=true,coude=null,jug=null}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2+1);
    const buste=d=>{ d.moveTo(-50,-292); d.lineTo(50,-292); d.lineTo(68,-100); d.lineTo(-68,-100); d.closePath(); };
    if(corps){ forme(c,'#e03131','#a51111',5,buste); c.save(); c.beginPath(); buste(c); c.clip(); c.strokeStyle='rgba(255,255,255,.42)'; c.lineWidth=6;
        for(let v=-300;v<-90;v+=24){ c.beginPath(); c.moveTo(-80,v); c.lineTo(80,v); c.stroke(); } for(let u=-84;u<84;u+=24){ c.beginPath(); c.moveTo(u,-300); c.lineTo(u,-90); c.stroke(); } c.restore();
      forme(c,'#1c7ed6','#0b4a8f',4,d=>{ d.moveTo(-34,-238); d.lineTo(34,-238); d.lineTo(56,-100); d.lineTo(-56,-100); d.closePath(); });
      for(const g of [-1,1]){ c.lineCap='round'; c.strokeStyle='#0b4a8f'; c.lineWidth=15; c.beginPath(); c.moveTo(g*28,-236); c.lineTo(g*30,-290); c.stroke(); c.strokeStyle='#1c7ed6'; c.lineWidth=9; c.stroke(); forme(c,'#ffd43b','#a86f00',2.5,ell(g*27,-232,6)); }
      forme(c,'#1971c2','#0b4a8f',3,boite(-22,-204,44,34,6)); forme(c,'#fff','#a51111',2.5,d=>{ d.moveTo(-20,-292); d.lineTo(0,-272); d.lineTo(20,-292); d.closePath(); }); }
    /* les bras : épaule → coude → main ; manches rouges cernées */
    const brasBF=(g,[hx,hy])=>{ const sx=g*44, sy=-276, L1=82, L2=78, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      const Es=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]);
      const E=typeof coude==='function'?coude(Es,g,[sx,sy],[hx,hy]):Es.sort((p,q)=>g*q[0]-g*p[0])[0];
      c.lineCap='round'; for(const [k,w] of [['#a51111',32],['#e03131',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.25)',null,0,ell(hx-4,hy-3,7,5)); };
    /* la main monte par l'extérieur (loin de la joue), puis salue au-dessus de l'épaule */
    const salue=(g,k,M)=>{ const v=k>0?14*Math.sin(T*9)*k:0, W=[g*130,-335], k1=Math.min(1,k*2), k2=Math.max(0,k*2-1);
      return k>0?(k<.5?[mel(M[0],W[0],k1),mel(M[1],W[1],k1)]:[mel(W[0],g*126+v,k2),mel(W[1],-440,k2)]):M; };
    if(bras&&bras!=='d') brasBF(-1,salue(-1,coucouG,mg));
    if(bras&&bras!=='g'){ const M=salue(1,coucou,md); if(jug){ c.save(); c.translate(...M); cruche(c,jug.a); c.restore(); } brasBF(1,M); }
    if(corps){ /* la tête : cheveux châtains en natte derrière, chapeau de paille, grand sourire */
      c.save(); c.translate(0,h); forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4));
      forme(c,'#8a4b20',null,0,ell(0,-338,48,50)); for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*44,-334,8,11));
      forme(c,PEAU,PEAUB,3,ell(0,-334,41,43));
      forme(c,'#8a4b20',null,0,d=>{ d.moveTo(-42,-338); d.quadraticCurveTo(-44,-384,0,-386); d.quadraticCurveTo(44,-384,42,-338); d.quadraticCurveTo(30,-362,4,-356); d.quadraticCurveTo(-20,-366,-42,-338); d.closePath(); });
      for(const g of [-1,1]){ forme(c,'#fff','#5c3317',2,ell(g*15,-338,8.5,9.5)); forme(c,'#3b5bdb',null,0,ell(g*15+1,-337,5.5)); forme(c,'#111',null,0,ell(g*15+1,-337,2.8)); forme(c,'#fff',null,0,ell(g*15+3,-340,1.8)); }
      c.strokeStyle='#6b3a14'; c.lineWidth=4; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*8,-354); c.lineTo(g*23,-356); c.stroke(); }
      forme(c,'#e0a96d',null,0,ell(0,-324,5,4)); forme(c,'#fff','#a52a2a',3,d=>{ d.moveTo(-15,-311); d.quadraticCurveTo(0,-295,15,-311); d.closePath(); });
      forme(c,'rgba(255,120,120,.45)',null,0,ell(-26,-318,8,6)); forme(c,'rgba(255,120,120,.45)',null,0,ell(26,-318,8,6));
      /* le chapeau de paille, posé sur les cheveux, au-dessus des yeux */
      forme(c,'#f2c14e','#a8741a',4,ell(0,-380,76,14)); forme(c,'#f2c14e','#a8741a',4,boite(-40,-426,80,48,[22,22,4,4])); forme(c,'#e03131',null,0,boite(-40,-394,80,10,2));
      c.strokeStyle='rgba(168,116,26,.5)'; c.lineWidth=2; for(let u=-30;u<=30;u+=12){ c.beginPath(); c.moveTo(u,-422); c.lineTo(u,-396); c.stroke(); }
      c.restore(); }
    c.restore(); }
  /* le coude choisi : jamais devant le visage, jamais croisé ; sinon le plus bas */
  const coudeBF=(X,Y,s)=>(Es,g,S,H)=>{ const P=([u,v])=>[X+u*s,Y+v*s], V=P([0,-334]), rV=46*s+30;
    const note=E=>{ let n=g*E[0]<30?300:0; for(const [A,B] of [[S,E],[E,H]]) for(let k=0;k<=10;k++){ const [x,y]=P([mel(A[0],B[0],k/10),mel(A[1],B[1],k/10)]); if(Math.hypot(x-V[0],y-V[1])<rV) n+=1000; } return n-E[1]*.01; };
    return Es.slice().sort((p,q)=>note(p)-note(q))[0]; };

  /* ---------- la vache (de profil, tournée vers la gauche) : (x, y) = le bas du ventre ; meugle 0 → 1 : la tête se lève, la bouche s'ouvre ---------- */
  function vacheBF(c,x,y,s,T,meu=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* la queue qui balance */ const q=Math.sin(T*1.6)*.18; c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.moveTo(190,-150); c.quadraticCurveTo(230+30*q,-90,214+50*q,-20); c.stroke(); forme(c,'#343a40',null,0,ell(214+50*q,-12,10,16,q));
    /* les pattes (le bas est caché par la table) */ for(const u of [-130,-80,110,160]) forme(c,'#fff','#343a40',5,boite(u-16,-70,32,170,10));
    /* le corps */ forme(c,'#fff','#343a40',5,boite(-170,-210,370,170,70));
    for(const [u,v,rx,ry,a] of [[-60,-160,52,34,.3],[90,-120,60,40,-.2],[150,-190,34,22,.1],[-130,-90,30,22,0]]){ c.save(); c.beginPath(); c.roundRect(-170,-210,370,170,70); c.clip(); forme(c,'#343a40',null,0,ell(u,v,rx,ry,a)); c.restore(); }
    forme(c,'#ffc9de','#c2255c',3,ell(110,-42,26,12));
    /* la tête, au bout du cou : elle se lève un peu quand elle meugle */
    c.save(); c.translate(-150,-170); c.rotate(-.28*meu);
    forme(c,'#fff','#343a40',5,d=>{ d.moveTo(10,-30); d.lineTo(-60,-20); d.lineTo(-60,40); d.lineTo(20,40); d.closePath(); });
    c.save(); c.translate(-80,-10); c.rotate(.15);
    for(const g of [-1,1]){ forme(c,'#e9c46a','#8a6d1e',3,d=>{ d.moveTo(g*12,-48); d.quadraticCurveTo(g*18,-74,g*30,-78); d.quadraticCurveTo(g*24,-60,g*22,-46); d.closePath(); }); }
    forme(c,'#fff','#343a40',5,boite(-56,-50,96,104,40)); forme(c,'#343a40',null,0,ell(14,-24,20,24,.3)); forme(c,'#fff','#343a40',4,ell(40,-36,24,12,-.5));
    forme(c,'#212529',null,0,ell(-14,-14,7)); forme(c,'#fff',null,0,ell(-12,-16,2.4));
    /* le museau rose ; la bouche s'ouvre */ forme(c,'#ffc9de','#c2255c',4,boite(-74,14,74,48,22)); forme(c,'#c2255c',null,0,ell(-58,30,5,4)); forme(c,'#c2255c',null,0,ell(-34,30,5,4));
    if(meu>.05){ forme(c,'#862e2e','#5c1a1a',3,ell(-46,60,16,10*meu)); }
    c.restore(); c.restore();
    /* le son : trois petits arcs devant le museau */
    if(meu>.2){ c.save(); c.globalAlpha=Math.min(1,(meu-.2)*2); c.strokeStyle='#ffe066'; c.lineWidth=7; for(let k=0;k<3;k++){ c.beginPath(); c.arc(-300,-236,28+k*22,PI*.78,PI*1.12); c.stroke(); } c.restore(); }
    c.restore(); }

  /* ---------- le décor : l'étable (planches rouges, une fenêtre sur le pré), la grande table ---------- */
  const MUR=decorGF(c=>{ c.fillStyle='#9c4a2f'; c.fillRect(0,0,1920,YC+40);
    for(let x=0;x<1920;x+=96){ c.fillStyle=(x/96)%2?'rgba(255,255,255,.04)':'rgba(0,0,0,.05)'; c.fillRect(x,0,96,YC); c.fillStyle='#6e2f1c'; c.fillRect(x,0,5,YC); }
    forme(c,'#5c2a18','#3b1a0e',4,boite(-10,26,1940,40,4));
    /* la fenêtre, en haut à gauche, sur le pré */ forme(c,'#6b3a1c','#3b1a0e',6,boite(40,110,330,250,10)); let g=c.createLinearGradient(0,120,0,350); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); forme(c,g,null,0,boite(56,126,298,218,6));
    forme(c,'#8ce99a',null,0,d=>{ d.moveTo(56,344); d.quadraticCurveTo(180,270,354,300); d.lineTo(354,344); d.closePath(); }); forme(c,'#fff',null,0,ell(150,180,40,18)); forme(c,'#fff',null,0,ell(185,170,34,20));
    c.fillStyle='#6b3a1c'; c.fillRect(200,126,10,218); c.fillRect(56,230,298,10); },true);
  const TABLE=decorGF(c=>{ forme(c,'#c8924f','#6b4420',5,boite(-10,YC,1940,34,6)); c.strokeStyle='rgba(107,68,32,.4)'; c.lineWidth=3; for(let x=60;x<1920;x+=260){ c.beginPath(); c.moveTo(x,YC+12); c.quadraticCurveTo(x+80,YC+6,x+160,YC+14); c.stroke(); }
    const g=c.createLinearGradient(0,YC+34,0,1080); g.addColorStop(0,'#a0673a'); g.addColorStop(1,'#7a4a24'); c.fillStyle=g; c.fillRect(0,YC+34,1920,1080-YC-34); c.fillStyle='#5c3317'; c.fillRect(0,YC+34,1920,8);
    c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,YC+42); c.lineTo(x,1080); c.stroke(); } },true);

  /* ---------- 00 et la fin : Gisèle verse le lait ; la vache ---------- */
  const GA={x:700,y:1100,s:1.7}, SB=.6, XB0=[1030,1110,1190,1270], PLEIN0=200, VA={x:1660,y:740,s:1};
  const locA=([px,py])=>[(px-GA.x)/GA.s,(py-GA.y)/GA.s];
  /* la main de la cruche (unités locales) : fixe ; la cruche penche de 0 à 1 rad pendant qu'elle verse */
  const MAIN_CR=[119,-351];
  const penche=T=>passe(T,tVers0-.35,tVers0+.25)*(1-passe(T,tBout0+1.5,tBout0+2.1));
  const becA=a=>{ const [u,v]=BEC, co=Math.cos(a), si=Math.sin(a); return [GA.x+(MAIN_CR[0]+u*co-v*si)*GA.s,GA.y+(MAIN_CR[1]+u*si+v*co)*GA.s]; };
  const niv1=T=>PLEIN0*passe(T,tVers0+.2,tBout0+1.4);
  function plateau(c,lum=0){ forme(c,'#1c7ed6','#0b4a8f',4,boite(990,YT-24,320,26,6)); }
  function accroche(c,T,finale=false){ MUR(c);
    const meu=finale?0:lumGF(T,tVach0-.15,tVach0+.9,.3,.35); vacheBF(c,VA.x,VA.y,VA.s,T,meu);
    const a=finale?0:penche(T), ku=finale?passe(T,f,f+.7):0, kg=finale?0:lumGF(T,tGis0-.15,tGis0+1.3,.45,.45);
    giseleBF(c,GA.x,GA.y,GA.s,T,{coude:coudeBF(GA.x,GA.y,GA.s),md:finale?[58,-118]:MAIN_CR,mg:[-58,-118],coucou:ku,coucouG:kg,jug:finale?null:{a}}); TABLE(c);
    if(finale){ c.save(); c.translate(600,YT-64); c.scale(1.4,1.4); cruche(c,0); c.restore(); }   /* la cruche posée devant elle, à gauche : la main droite qui salue ne passe jamais derrière */
    const lb=finale?0:lumGF(T,tBout0-.1,tBout0+1.2);
    XB0.forEach((x,i)=>{ const n=i===0&&!finale?niv1(T):PLEIN0; bouteilleBF(c,x,YT-6,SB,n,{l:lb}); });
    plateau(c);
    /* le lait qui coule du bec jusque dans la bouteille */
    if(!finale&&a>.85){ const [bx,by]=becA(a), ys=YT-6+(-10-niv1(T))*SB, al=Math.min(1,(a-.85)*8); c.save(); c.globalAlpha=al; c.lineCap='round'; c.strokeStyle=LAIT_B; c.lineWidth=15; c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(bx+4,by+20,XB0[0]+2,Math.max(by+12,ys)); c.stroke(); c.strokeStyle=LAIT; c.lineWidth=10; c.stroke(); c.restore(); } }

  /* ---------- 01 et 02 : trois GRANDES bouteilles pareilles ; elles sautent à leur place ---------- */
  const NIV={peu:70,moitie:165,plein:285}, DEP={moitie:1240,peu:1490,plein:1740}, ARR={peu:560,moitie:820,plein:1080};
  /* les sauts : [départ, arrivée, hauteur du saut au-dessus du haut des bouteilles] */
  const SAUT={peu:[tMoins2-.7,tMoins2+.6],moitie:[tMil2-.65,tMil2+.25],plein:[tPlus2-.45,tPlus2+.45]};
  /* le saut : la bouteille monte d'abord tout droit, passe AU-DESSUS des autres (jamais devant elles ni devant la poutre), puis descend à sa place */
  const SAUTH={peu:370,moitie:140,plein:140};
  function placeB(n,T){ const [t0,t1]=SAUT[n], u=entreE(T,t0,t1); if(u<=0) return [DEP[n],0]; if(u>=1) return [ARR[n],0];
    return [mel(DEP[n],ARR[n],douxE(entreE(u,.2,.8))),-SAUTH[n]*Math.min(1,Math.sin(PI*u)*1.6)]; }
  function scenes12(c,T){ MUR(c); TABLE(c);
    const tous=lumGF(T,tPar1-.1,tPar1+1.3), hauts=lumGF(T,tMon1-.1,tMon1+1.4);
    const dit={peu:[tCi,tLa-.3],moitie:[tLa,tDer-.3],plein:[tDer,tHaut1+.9]};
    const ordre=['moitie','peu','plein'].sort((a,b)=>(placeB(a,T)[1]<0)-(placeB(b,T)[1]<0));   /* la bouteille qui saute passe devant */
    for(const n of ordre){ const [x,dy]=placeB(n,T), [t0,t1]=dit[n], ld=T<s2?lumGF(T,t0-.1,t1):0, ls=T>=s2?lumGF(T,SAUT[n][0]-.1,SAUT[n][1]+.4,.2,.3):0;
      bouteilleBF(c,x,YT+dy,1,NIV[n],{l:Math.max(tous,ld,ls),haut:Math.max(hauts,ld)}); }
    if(T>=s2){ const S=['peu','moitie','plein'].map(n=>surfaceB(ARR[n],YT,1,NIV[n])); escalierBF(c,S,passe(T,tMon2-.15,tBou2+.1),1,10+4*lumGF(T,tEsc2-.1,tEsc2+1.2)); } }

  /* ---------- les questions : Gisèle derrière la table (la carte est à droite, x > 1280) ---------- */
  const GQ1={x:640,y:1000,s:1.7}, GQ2={x:393,y:1000,s:1.7};
  /* Q1 : trois caisses de quatre bouteilles pareilles (s = 0,62) ; niveaux en unités de bouteille */
  const SC=.62, XC=[225,640,1055], CAISSES=[['rouge',[260,200,140,80]],['vert',[80,200,260,140]],['bleu',[80,140,200,260]]];
  const xBC=(X,i)=>X+(i-1.5)*86;
  const cheminC=X=>d=>d.roundRect(X-190,YT-262,380,262,10);
  function caisseBF(c,X,coul,niv,{l=0,ligne=0,lumL=1,haut=0}={}){ const [k,b]=COUL_GF[coul];
    haloBF(c,cheminC(X),l,16);
    /* les deux montants et la poignée, au-dessus des bouteilles */
    for(const g of [-1,1]) forme(c,k,b,4,boite(X+g*181-9,YT-262,18,262,5)); forme(c,k,b,4,boite(X-190,YT-262,380,18,8));
    niv.forEach((n,i)=>bouteilleBF(c,xBC(X,i),YT-6,SC,n,{haut}));
    forme(c,k,b,4,boite(X-190,YT-24,380,24,6)); c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(X-180,YT-19,360,5);
    if(ligne>0) escalierBF(c,niv.map((n,i)=>surfaceB(xBC(X,i),YT-6,SC,n)),ligne,lumL,8); }
  const ANC1=XC.map(X=>({type:'rectangle',x:X,y:YT-131,t:380,r:380/262}));
  function question1(c,T,enR){ MUR(c); giseleBF(c,GQ1.x,GQ1.y,GQ1.s,T,{coude:coudeBF(GQ1.x,GQ1.y,GQ1.s),mg:[-62,-100],md:[62,-100]}); TABLE(c);
    const lq=enR?[0,0,0]:cq1.map(t=>lumGF(T,t-.1,t+1.05)), lt=enR?0:lumGF(T,tCais-.1,tCais+1.2);
    const lC=enR?lumGF(T,K.Qs[0][3]-.08,tRouR-.4):0, lR=enR?lumGF(T,tRouR-.1,tEnv+1):0, lV=enR?lumGF(T,tVerR-.1,1e9):0;
    const li=[enR?passe(T,tDesR-.3,tDesR+.7):0,enR?passe(T,tMonR3-.25,tRedes+.6):0,enR?passe(T,tMonR-.25,tEscR+.1):0];
    const lumL=[enR?lumGF(T,tDesR-.35,tVerR-.3,.2,.4):0,enR?lumGF(T,tMonR3-.3,1e9):0,enR?Math.max(.0,lumGF(T,tMonR-.3,tRouR-.3,.2,.4)):0];
    CAISSES.forEach(([coul,niv],i)=>caisseBF(c,XC[i],coul,niv,{l:Math.max(lq[i],lt*.6,[lR,lV,lC][i]),ligne:li[i],lumL:lumL[i]}));
    K.pastilles(c,T,0,ANC1,{dirs:[PI/2,PI/2,PI/2]}); }
  /* Q2 : trois verres, le lait à la MÊME hauteur ; A étroit, B très large, C moyen */
  const HV=170, NV=130, WV=[64,270,140], XV=[195,690,1080];
  const VQ=w=>(w-12)*NV;   /* l'aire du lait : la même hauteur dans les trois */
  const ANC2=XV.map((x,i)=>({type:'rectangle',x,y:YT-HV/2,t:WV[i],r:WV[i]/HV}));
  const YREP=YT-12-NV;
  function repere(c,l,xs){ if(l<=.01) return; c.save(); c.globalAlpha=Math.min(1,l); c.strokeStyle='#212529'; c.lineWidth=6; c.setLineDash([18,12]); c.lineCap='butt';
    for(const [a,b] of xs){ c.beginPath(); c.moveTo(a,YREP); c.lineTo(b,YREP); c.stroke(); } c.restore(); }
  function question2(c,T,enR){ MUR(c); giseleBF(c,GQ2.x,GQ2.y,GQ2.s,T,{coude:coudeBF(GQ2.x,GQ2.y,GQ2.s),mg:[-62,-100],md:[62,-100]}); TABLE(c);
    const pale=enR?0:lumGF(T,tVerQ-.1,tVerQ+1.2)*.7, mots=enR?[0,0,0]:[tEtrQ,tLarQ,tMoyQ].map(t=>lumGF(T,t-.1,t+.8)), lq=enR?[0,0,0]:cq2.map(t=>lumGF(T,t-.1-.55,t+.5));
    const lB=enR?Math.max(lumGF(T,K.Qs[1][3]-.08,tAusR-.3),lumGF(T,tLarR-.1,tLaitR+1.1)):0;
    const lh=enR?lumGF(T,tAusR-.1,tPart+1):lumGF(T,tAus-.1,tTroisQ+1);
    WV.forEach((w,i)=>verreBF(c,{x:XV[i],y:YT,a:0},w,HV,VQ(w),{l:Math.max(pale,mots[i],lq[i],i===1?lB:0),haut:i===1&&enR?Math.max(lh,lumGF(T,tCont-.1,tLaitR+1.1)):lh}));
    /* le trait de repère : à la hauteur du lait, il passe sur les trois verres (pas sur Gisèle) */
    const lr=enR?1:passe(T,tAus-.15,tAus+.45); repere(c,lr,[[XV[0]-WV[0]/2-26,GQ2.x-116],[GQ2.x+116,XV[2]+WV[2]/2+26]]);
    K.pastilles(c,T,1,ANC2,{dirs:[PI/2,PI/2,PI/2]}); }

  /* ---------- 04b, nouveau plan : Ti Margo verse le verre large dans le verre étroit ---------- */
  const TMV={x:1420,sol:1075,ech:230,ry:-.2};   /* grand, tout près de la table : sa main gauche atteint le verre sans tendre le bras */
  const WB=WV[1], WA=WV[0], PRISE=[WB/2+4,-28];          /* la main gauche tient le verre large par le bas, sur son côté droit */
  const G0=[1213,YT-28], G1=[1192,517], G2=[1192,560], G3=[1250,YT-28];   /* G3 : il repose le verre large un peu plus à droite, loin de la flaque */
  /* la pose du verre large à partir de la main (G) et de l'angle (a < 0 : il penche vers la gauche) */
  const poseB=(G,a)=>{ const co=Math.cos(a), si=Math.sin(a), [u,v]=PRISE; return {x:G[0]-(u*co-v*si),y:G[1]-(u*si+v*co),a}; };
  const levreB=(G,a)=>monde(poseB(G,a),[-WB/2,-HV]);
  const A_MAX=-.62, A_DEB=-.2;   /* à -0,2 le lait n'atteint pas encore la lèvre : il commence à couler au mot « verse » */
  const tPrend=CUT2+.15, tLeve=CUT2+.85, tCoule=tVerseR+.1, tFinC=tDeb+.35, tRedr=tDeb+1.05, tPose=tRedr+.85, tLache=tPose+.5;
  function etatB(T){ if(T<tLeve) return {G:G0,a:0};
    if(T<tCoule){ const u=passe(T,tLeve,tCoule); return {G:[mel(G0[0],G1[0],u),mel(G0[1],G1[1],u)],a:A_DEB*u}; }
    if(T<tFinC){ const u=entreE(T,tCoule,tFinC); return {G:[G1[0],G1[1]+12*u],a:mel(A_DEB,A_MAX,u)}; }
    if(T<tRedr){ const u=passe(T,tFinC,tRedr); return {G:[G1[0],mel(G1[1]+12,G2[1],u)],a:A_MAX*(1-u)}; }
    if(T<tPose){ const u=passe(T,tRedr,tPose); return {G:[mel(G2[0],G3[0],u),mel(G2[1],G3[1],u)],a:0}; }
    return {G:G3,a:0}; }
  const XA=(()=>{ const [lx]=levreB(G1,A_MAX); return Math.round(lx-14); })();
  /* le lait du verre large : il ne garde que ce qui tient sous sa lèvre (le reste coule) */
  const capSous=(P)=>{ const Q=interieur(WB,HV).map(p=>monde(P,p)), ly=monde(P,[-WB/2+6,-HV])[1]; return aire(sous(Q,ly)); };
  const V0B=VQ(WB);
  function vB(T){ if(T<tCoule) return V0B; const a=etatB(Math.min(T,tFinC)).a; return Math.min(V0B,capSous(poseB(G1,a))); }
  /* le verre étroit se remplit (jusqu'au bord à tPlein), puis déborde des deux côtés ; la flaque grandit */
  const capA=capV(WA,HV), tPlein=tOh-.3;
  const vA=T=>mel(VQ(WA),capA,passe(T,tCoule+.15,tPlein));
  const coule=T=>T>=tCoule+.05&&T<tFinC+.1;
  function versement(c,T){ MUR(c); TABLE(c);
    const de=passe(T,tPlein,tPlein+.55), fl=passe(T,tPlein+.25,tLache+.4);
    /* la flaque, sous le verre étroit, surtout vers la gauche (jamais jusqu'au verre large) */
    if(fl>0){ forme(c,LAIT,LAIT_B,4,ell(XA-28,YT-2,40+70*fl,10+12*fl)); }
    verreBF(c,{x:XA,y:YT,a:0},WA,HV,vA(T),{plein:de});
    /* le lait déborde : deux coulées le long du verre, du bord jusqu'à la table */
    if(de>0){ c.save(); c.lineCap='round'; c.lineJoin='round'; for(const g of [-1,1]){ const x=XA+g*(WA/2+4), y0=YT-HV-2, y1=mel(y0,YT-6,passe(T,tPlein,tPlein+.6));
        /* collée à la paroi (aucun jour entre le lait et le verre : ce n'est pas une anse), un peu ondulée */
        c.strokeStyle=LAIT_B; c.lineWidth=20; c.beginPath(); c.moveTo(XA+g*(WA/2-10),y0-8); c.quadraticCurveTo(x,y0-8,x,y0+10); for(let y=y0+10;y<y1;y+=6) c.lineTo(x+g*2.5*Math.sin(y*.09),Math.min(y+6,y1)); c.stroke(); c.strokeStyle=LAIT; c.lineWidth=13; c.stroke();
        /* une grosse goutte au bout de la coulée */ forme(c,LAIT,LAIT_B,3,ell(x,y1,10,12)); } c.restore(); }
    const E=etatB(T), P=poseB(E.G,E.a); verreBF(c,P,WB,HV,vB(T));
    /* le filet de lait, de la lèvre jusqu'au verre étroit */
    if(coule(T)){ const [lx,ly]=levreB(E.G,E.a), ys=YT-12-(Math.min(vA(T),capA)/(WA-12)), al=Math.min(entreE(T,tCoule+.05,tCoule+.2),1-entreE(T,tFinC-.05,tFinC+.1)), yb=Math.max(ly+10,ys);
      c.save(); c.globalAlpha=al; c.lineCap='round'; c.strokeStyle=LAIT_B; c.lineWidth=17; c.beginPath(); c.moveTo(lx+2,ly+2); c.quadraticCurveTo(lx-4,ly+20,lx-6,yb); c.stroke(); c.strokeStyle=LAIT; c.lineWidth=12; c.stroke(); c.restore(); } }

  /* ---------- 05 : deux tableaux et Ti Margo, pouce levé ---------- */
  const PAN=[[60,110,560,740],[690,110,560,740]];
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#fbefd9'); g.addColorStop(1,'#f3dfbd'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(214,180,130,.22)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,1080);
    for(const [x,y,w,h] of PAN){ forme(c,'#8b5a2b','#5c3317',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#9c4a2f','#5c3317',4,boite(x,y,w,h,14)); }
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#d9a77a'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,940,1920,140); c.fillStyle='#a0673a'; c.fillRect(0,932,1920,10); },true);
  const TM5={x:1590,sol:930,ech:160,ry:-.08}, MAINS5=[[1590-170,700],[1590+235,540]];
  const XP=[200,345,490], SP=.78, YP5=790, WN5=70, WL5=300, H5=230, N5=170, XN5=810, XL5=1070;
  function appris(c,T){ D05(c); const L=[lumGF(T,tRecA-.1,tVerA-.3),lumGF(T,tVerA-.1)];
    PAN.forEach(([x,y,w,h],i)=>{ if(L[i]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=16*L[i]; c.beginPath(); c.roundRect(x-6,y-6,w+12,h+12,18); c.stroke(); c.restore(); } });
    /* l'escalier des bouteilles pareilles */
    ['peu','moitie','plein'].forEach((n,i)=>bouteilleBF(c,XP[i],YP5,SP,NIV[n],{haut:lumGF(T,tMonA-.2,tVerA-.3)}));
    escalierBF(c,['peu','moitie','plein'].map((n,i)=>surfaceB(XP[i],YP5,SP,NIV[n])),1,1,9);
    /* le verre étroit et le verre large, le lait à la même hauteur */
    verreBF(c,{x:XN5,y:YP5,a:0},WN5,H5,(WN5-12)*N5); verreBF(c,{x:XL5,y:YP5,a:0},WL5,H5,(WL5-12)*N5,{l:lumGF(T,tLarA-.1,tHauA+1)});
    c.save(); c.strokeStyle='#ffe066'; c.lineWidth=6; c.setLineDash([18,12]); c.beginPath(); c.moveTo(740,YP5-12-N5); c.lineTo(1235,YP5-12-N5); c.stroke(); c.restore(); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:250,sol:1066,ech:172,ry:.2},table:{x:230,sol:1066,ech:172,ry:.25},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const R1F=q2, R2F=CUT2;
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T>=CUT2) return TMV; if(T>=q1) return TM.cache; if(T>=s1) return TM.table; return TM.salle; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) accroche(c,T,true); else if(T>=ap) appris(c,T); else if(T>=CUT2) versement(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false);
    else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s1) scenes12(c,T); else accroche(c,T); }
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  /* sa main GAUCHE (à gauche de l'écran) au pixel (px, py) */
  function mainGauche(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1;
    for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  /* la main au repos, ouverte, à hauteur de la poitrine (loin du visage) */
  const ouvreBF=(P,T)=>{ P.gesteD='ouverte'; P.md.set(.92,2.0+Math.sin(T*3)*.05,.5); P.cd.set(.74,1.56,.2); };
  /* gestes LOCAUX : aucune main près du visage */
  function geste(P,T,g){ g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; };
    g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.3,2.2+Math.sin(T*4)*.04,.45); P.cd.set(.95,1.68,.14); P.tetZ=-.08; };   /* fier LOCAL validé (pouce à 72 px au moins de la tête) */ g.montre=()=>{ P.gesteD='index'; P.md.set(1.15,2.5+Math.sin(T*3)*.04,.4); P.cd.set(.92,1.86,.1); };
    if(T>=f) return false;
    if(T>=ap){ mainsVers(P,...MAINS5,TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; }
    if(T>=CUT2){ /* il tient le verre large par le bas (main gauche), l'autre main ouverte */
      const E=etatB(T), tient=T>=tPrend+.55&&T<tPose, aller=passe(T,tPrend,tPrend+.6), retour=passe(T,tPose,tLache);
      const repos=[TMV.x-170,730], G=tient?E.G:T<tPose?[mel(repos[0],G0[0],aller),mel(repos[1],G0[1],aller)]:[mel(G3[0],repos[0],retour),mel(G3[1],repos[1],retour)];
      ouvreBF(P,T); mainGauche(P,G[0],G[1],TMV); P.cg.set((P.mg.x-.31)/2-.12,(P.mg.y+1.95)/2,.25);   /* le coude entre l'épaule et la main, vers l'extérieur */ P.regX=-.3; P.regY=.15; if(T>=tOh-.1&&T<tDeb+1){ P.jaw=.72; P.paupiere=-1.2; } return true; }
    if(T>=s1&&T<q1){ /* il montre les bouteilles, le bras tendu vers elles */
      const vise=T>=s2?Math.max(...Object.values(SAUT).map(([a,b])=>lumGF(T,a-.3,b+.2,.3,.3)),lumGF(T,tMon2-.3,tEsc2+1,.3,.3)):lumGF(T,tCi-.3,tHaut1+.8,.4,.4);
      if(vise>.5){ P.gesteD='index'; P.md.set(1.22,2.3+Math.sin(T*3)*.03,.35); P.cd.set(.95,1.8,.1); P.regX=.15; } else ouvreBF(P,T); return true; }
    return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style'), [CW,CH]=CHOIX_GF.paysage;
  const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=CW*2; u.height=CH*2; const d=u.getContext('2d'); d.scale(2,2); dessin(d); css.textContent+=`.${id}{display:block;width:${CW}px;height:${CH}px;background:url(${u.toDataURL('image/png')}) center/${CW}px ${CH}px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE1=CAISSES.map(([coul,niv],i)=>puce(d=>{ const k=.8; d.translate(CW/2,CH/2+6); d.scale(k,k); d.translate(-640,-(YT-131)); caisseBF(d,640,coul,niv); },'bfQ1'+i));
  const CARTE2=WV.map((w,i)=>puce(d=>{ d.translate(CW/2,CH/2+HV/2+4); verreBF(d,{x:0,y:0,a:0},w,HV,VQ(w)); },'bfQ2'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE1.join('')+CARTE2.join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:R1F,choix:CARTE1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:R2F,choix:CARTE2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : les trois grandes bouteilles mélangées, sur la table de l'étable, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-560,-300); c.scale(.84,.84); MUR(c); TABLE(c);
    for(const n of ['moitie','peu','plein']) bouteilleBF(c,DEP[n],YT,1,NIV[n]); c.restore(); demandeCT(c,120,140,70,1); }
  miniPaysageGS(outils,s1+.5,`Le plus rempli${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,R2F]],f,plein,geste});
  /* salut LOCAL de Ti Margo (le salut commun monte la paume à hauteur de l'œil, contre la tête) : bras écarté, main moins haute, paume à plus de 40 px de la tête */
  const salutL=(P,T,t,d=1.4)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; };
  return { clips,FIN,titre:'Les bouteilles de la fermière',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,q1,r1,q2,r2,CUT2,ap,f],question:questions[0],questions,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) return; if(T>=f) salutL(P,T,T-f,K.FIN-f+1); else if(T<acc+1.4) salutL(P,T,T-acc,1.4); } };
};
