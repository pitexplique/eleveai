/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 52 : « Le sablier de la dentiste » (notion « Le temps », micro gs_temps_duree), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 52). Voix : manim/voix/margo-gs-duree-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans le cabinet de Leïla, dentiste (petit miroir à la main). Aucune horloge, aucune heure, aucun chiffre.
   Le SABLIER : le sable de l'ampoule du haut diminue, celui du bas augmente (même quantité, le niveau se calcule dans la forme du verre),
   un filet coule tant que le haut n'est pas vide, puis s'arrête. Couché, il ne coule plus.
   00 et 06 : Ti Margo DANS le fauteuil (le siège et les accoudoirs passent devant lui), la bouche grande ouverte au « Aaaah ».
   01 : il retourne le sablier (main droite), se brosse les dents (la brosse dans la main gauche) jusqu'à ce que le haut soit vide.
   02 : Leïla retourne ensemble deux sabliers PAREILS ; mouchoir (main droite) : à « fini », elle couche le premier : très peu de sable est tombé ;
        brosse à dents : dans le second, tout le sable tombe.
   Les objets tenus (brosse, mouchoir) et le siège sont sur une toile PAR-DESSUS Ti Margo, dessinée juste après le rendu 3D (positions exactes) ;
   le poing passe devant le manche (trou dans la brosse).
   Q1 : trois grands sabliers : A bleu (presque tout en haut, il coule), B rouge (haut vide, tout en bas), C vert (moitié, il coule) → B.
   Q2 : trois images de Ti Margo (photos de la 3D) : A au lit, la lune à la fenêtre ; B il se brosse les dents ; C il met son bonnet de nuit → A.
        Réponse : les images glissent à gauche, trois rubans se déroulent : la nuit (de la lune au soleil), les dents, le bonnet.
   Ceinture blanche. Compte à rebours 10 s.
   ============================================================ */
FILMS['duree']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':17.315,'01-sablier':15.625,'02-comparer':15.675,'03-question':16.2,'03b-reponse':13.055,'04-question':17.84,'04b-reponse':13.29,'05-appris':8.635,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const SOL0=780, CHX=700, SOLM=893;               /* 00 : le bas du mur, le fauteuil, les pieds de Ti Margo sur le siège */
  const SB1=[1200,770,330];                          /* 01 : le sablier [x, dessus du meuble, hauteur] */
  const S2X=[900,1320], S2Y=770, S2H=300;            /* 02 : les deux sabliers pareils */
  const QX=[260,660,1060], QB=890, QH=480;           /* Q1 : les trois sabliers, posés sur la planche (QB) */
  const PW=520, PH=350, PYS=[15,365,715], PXQ=380, PXR=40;   /* Q2 : les trois images */
  const PB=[40,120,1240,720];                        /* 05 : le tableau */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-sablier':1.4,'02-comparer':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tAah=m0('Aaaah'), tLei0=m0('Leïla'), tDent0=m0('dentiste'), tBros0=m0('brosser'), tLong0=m0('longtemps'), tSav=m0('savoir'), tAuj=m0("Aujourd'hui"), tSab0=m0('sablier');
  const m1=m('01-sablier'), tRet=m1('retourne'), tCoule1=m1('coule'), tBros1=m1('brosse'), tHaut1=m1('haut'), tBas1=m1('bas'), tDev1=m1('devant'), tDer1=m1('derrière'), tEnc1=m1('encore'), tCont1=m1('continue'), tPlus1=m1('plus'), tHaut1b=m1('haut',2), tFini1=m1('fini');
  const m2=m('02-comparer'), tCert=m2('Certaines'), tMouche=m2('mouche'), tPfff=m2('pfff'), tCest2=m2("c'est"), tFini2=m2('fini'), tPeu=m2('peu'), tBros2=m2('brosse'), tTout2=m2('tout'), tSable2=m2('sable',2), tTombe2=m2('tombé',2), tLong2=m2('longtemps',2);
  const mq=m('03-question'), cq1=['bleu','rouge','vert'].map(w=>mq(w)), tRegQ=mq('Regarde');
  const mr=m('03b-reponse'), tRougeR=mr('rouge'), tPlusR=mr('plus'), tHautR=mr('haut'), tFiniR=mr('fini'), tBleuR=mr('bleu'), tComm=mr('commencer'), tVertR=mr('vert'), tCouleR=mr('coule');
  const mq2=m('04-question'), cq2=['nuit','dents','bonnet'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tDorm=ms('Dormir'), tSoir=ms('soir'), tMatin=ms('matin'), tSe=ms('Se'), tCourt=ms('court'), tMettre=ms('mettre'), tHop=ms('hop'), tFait=ms('fait');
  const mA=m('05-appris'), tSabA=mA('sablier'), tPasse=mA('passe'), tCertA=mA('certaines'), tLongA=mA('longtemps');
  const finTitre=tLei0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR2=K.fin('04b-reponse')+.8;

  /* ---------- outils (suffixe DU) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=44; dessin(); c.restore(); };
  const chemin=P=>d=>P.forEach(([x,y],i)=>i?d.lineTo(x,y):d.moveTo(x,y));
  const PEAU='#c68c5c', BPE='#7a4a26';

  /* ---------- LE SABLIER ----------
     (x, y) = le col (le milieu) ; h = la hauteur, bouchons compris ; a = l'angle (0 : debout ; PI : retourné ; -PI/2 : couché).
     q = la part du sable dans l'ampoule « du haut » (celle du haut quand a = 0). Le sable remplit le bas de chaque ampoule, À L'HORIZONTALE.
     filet = le sable coule de l'ampoule d'en haut vers celle d'en bas. lumH, lumB = une ampoule qui s'allume ; lueur = tout le sablier. */
  const SAB={col:.05,larg:.29,cap:.075,bord:.06,post:.035}, SABLE=['#f6c96c','#c69335'];
  const aireP=Q=>{ let s=0; for(let i=0;i<Q.length;i++){ const [a,b]=Q[i],[c2,d]=Q[(i+1)%Q.length]; s+=a*d-c2*b; } return Math.abs(s)/2; };
  const sousP=(P,L)=>{ const Q=[]; for(let i=0;i<P.length;i++){ const A=P[i],B=P[(i+1)%P.length], ia=A[1]>=L, ib=B[1]>=L; if(ia) Q.push(A); if(ia!==ib){ const u=(L-A[1])/(B[1]-A[1]); Q.push([A[0]+(B[0]-A[0])*u,L]); } } return Q; };
  function niveauP(P,v){ let lo=Math.min(...P.map(p=>p[1])), hi=Math.max(...P.map(p=>p[1])); for(let k=0;k<34;k++){ const L=(lo+hi)/2; if(aireP(sousP(P,L))>v) lo=L; else hi=L; } return (lo+hi)/2; }
  /* l'ampoule du haut, col en (0, 0) */
  function ampouleDU(h){ const H=h/2-h*SAB.cap, nk=h*SAB.col/2, Wb=h*SAB.larg, P=[], N=26;
    const hw=t=>nk+(Wb-nk)*Math.sin(PI/2*Math.min(1,t/.6))*(1-.15*Math.pow(Math.max(0,(t-.8)/.2),2));
    for(let i=0;i<=N;i++){ const t=i/N; P.push([hw(t),-t*H]); } for(let i=N;i>=0;i--){ const t=i/N; P.push([-hw(t),-t*H]); } return P; }
  function sablierDU(c,x,y,h,{a=0,q=0,filet=0,coul='marron',lueur=0,lumH=0,lumB=0,T=0}={}){
    const P0=ampouleDU(h), co=Math.cos(a), si=Math.sin(a), W=([u,v])=>[x+u*co-v*si,y+u*si+v*co];
    const PH=P0.map(W), PB=P0.map(([u,v])=>W([u,-v])), S=.6*aireP(P0), Wb=h*SAB.larg, H=h/2-h*SAB.cap, [fo,bo]=COUL_GF[coul];
    const cadre=d=>{ d.save(); d.translate(x,y); d.rotate(a); d.roundRect(-Wb-h*SAB.bord-10,-h/2-10,2*(Wb+h*SAB.bord)+20,h+20,22); d.restore(); };
    halo(c,lueur,()=>forme(c,null,'#ffd43b',16,cadre));
    c.save(); c.lineJoin='round'; c.lineCap='round';
    for(const P of [PH,PB]) forme(c,'rgba(222,243,255,.7)',null,0,chemin(P));
    /* les ampoules allumées */
    for(const [P,l] of [[PH,lumH],[PB,lumB]]) if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; forme(c,null,'#ffd43b',10,chemin(P)); c.restore(); }
    /* le sable, dans chaque ampoule */
    const haut=co>=0, niv={};
    for(const [k,P,v] of [['H',PH,q*S],['B',PB,(1-q)*S]]){ if(v<S*.004){ niv[k]=null; continue; } const L=niveauP(P,v); niv[k]=L;
      c.save(); c.beginPath(); chemin(P)(c); c.closePath(); c.clip(); c.fillStyle=SABLE[0]; c.fillRect(x-h,L,2*h,2*h);
      c.fillStyle='rgba(201,147,53,.35)'; for(let i=0;i<14;i++){ const u=x-h*.3+((i*97)%60)/60*h*.6, w=L+8+((i*53)%40)/40*h*.4; c.beginPath(); c.arc(u,w,2.4,0,7); c.fill(); }
      c.strokeStyle=SABLE[1]; c.lineWidth=4; c.beginPath(); c.moveTo(x-h,L); c.lineTo(x+h,L); c.stroke(); c.restore(); }
    /* le filet : du col jusqu'au sable d'en bas ; un petit tas sous le filet */
    if(filet>.01&&Math.abs(si)<.25){ const Pb=haut?PB:PH, Lb=niv[haut?'B':'H']??Math.max(...Pb.map(p=>p[1]))-3, y0=y+(haut?1:-1)*0+2, w=Math.max(3,h*.013)*Math.min(1,filet);
      c.save(); c.beginPath(); chemin(Pb)(c); c.closePath(); c.clip();
      if(niv[haut?'B':'H']!=null){ forme(c,SABLE[0],SABLE[1],3,d=>{ d.moveTo(x-h*.09,Lb+1); d.quadraticCurveTo(x,Lb-h*.06,x+h*.09,Lb+1); d.closePath(); }); }
      c.restore(); c.save(); c.globalAlpha*=Math.min(1,filet); c.fillStyle=SABLE[0]; c.fillRect(x-w/2,y0-6,w,Lb-y0+2); c.fillStyle=SABLE[1];
      for(let i=0;i<6;i++){ const u=((T*2.2+i/6)%1), yy=y0+(Lb-y0)*u; c.beginPath(); c.arc(x+(i%2?1.5:-1.5),yy,w*.55,0,7); c.fill(); } c.restore(); }
    /* le verre : contour et reflets */
    for(const P of [PH,PB]) forme(c,null,'#5d8fb3',5,d=>{ chemin(P)(d); d.closePath(); });
    c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=h*.022;
    for(const g of [-1,1]){ c.beginPath(); c.moveTo(-Wb*.62,g*H*.28); c.quadraticCurveTo(-Wb*.78,g*H*.55,-Wb*.6,g*H*.82); c.stroke(); }
    /* les bouchons et les montants */
    const xb=Wb+h*SAB.bord, xp=Wb+h*SAB.post*.9, wp=h*.032;
    for(const g of [-1,1]) forme(c,fo,bo,5,boite(g*xp-wp/2,-H,wp,2*H,wp/2));
    for(const g of [-1,1]){ const y0=g<0?-h/2:h/2-h*SAB.cap; forme(c,fo,bo,5,boite(-xb,y0,2*xb,h*SAB.cap,10)); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-xb+14,y0+5,2*xb-28,h*SAB.cap*.22); }
    c.restore(); c.restore(); }
  /* demi-largeur et demi-hauteur d'un sablier couché (pour le poser) */
  const demiLarg=h=>h*(SAB.larg+SAB.bord);

  /* ---------- Leïla, dentiste : pieds en (x, y), échelle s ; mains = [[x, y], [x, y]] (pixels) ; miroir = la main qui tient le petit miroir (0, 1 ou -1), ma = son angle ---------- */
  function miroirDU(c,x,y,a,k=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k); c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(-10,0); c.lineTo(92,0); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=5; c.stroke();
    forme(c,'#dee6ee','#495057',4,ell(108,0,19,19)); forme(c,'#a5d8ff',null,0,ell(108,0,13,13)); c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(103,-5,5,3,-.6,0,7); c.fill(); c.restore(); }
  function leilaDU(c,x,y,s,T,{mains=null,miroir=-1,ma=-1.2,rit=0,derriere=null}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.4*Math.sin(T*2.1);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(40,60,70,.22)',null,0,ell(0,4,112,15));
    /* le pantalon vert d'eau, les chaussures */
    for(const g of [-1,1]){ forme(c,'#38c7a5','#0c7a63',5,d=>{ d.moveTo(g*6,-250); d.lineTo(g*60,-250); d.lineTo(g*54,-30); d.lineTo(g*12,-30); d.closePath(); }); forme(c,'#f1f3f5','#495057',4,d=>{ d.moveTo(g*8,-40); d.lineTo(g*58,-40); d.quadraticCurveTo(g*78,-30,g*78,-4); d.lineTo(g*8,-4); d.closePath(); }); }
    /* la blouse blanche */
    forme(c,'#ffffff','#7c8a96',5,d=>{ d.moveTo(-56,-452); d.quadraticCurveTo(-82,-446,-82,-410); d.lineTo(-90,-196); d.lineTo(90,-196); d.lineTo(82,-410); d.quadraticCurveTo(82,-446,56,-452); d.closePath(); });
    forme(c,'#38c7a5','#0c7a63',4,d=>{ d.moveTo(-34,-452); d.lineTo(0,-392); d.lineTo(34,-452); d.closePath(); });
    for(const g of [-1,1]) forme(c,'#f1f3f5','#7c8a96',4,d=>{ d.moveTo(g*34,-454); d.lineTo(0,-392); d.lineTo(g*26,-330); d.lineTo(g*54,-420); d.closePath(); });
    c.strokeStyle='#7c8a96'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-392); c.lineTo(0,-196); c.stroke(); for(const v of [-360,-300,-240]) forme(c,'#dee2e6','#7c8a96',2,ell(8,v,5,5));
    forme(c,null,'#7c8a96',4,boite(-70,-300,44,40,4)); forme(c,'#1c7ed6',null,0,boite(-60,-318,7,26,3));
    const S=[[-62,-430],[62,-430]], H=mains?mains.map(loc):[[-96,-262],[98,-264+b]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*28, cy=Math.max(sy,hy)+44; c.lineCap='round';
      for(const [k,w] of [['#7c8a96',44],['#ffffff',36]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); } c.lineCap='butt'; });
    /* la tête : cheveux noirs en chignon */ c.save(); c.translate(0,b*.5);
    forme(c,'#1f1a17',null,0,ell(0,-606,40,34)); forme(c,'#1f1a17',null,0,ell(0,-540,72,70));
    for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*60,-506,11,15)); forme(c,PEAU,BPE,5,ell(0,-508,60,64));
    forme(c,'#1f1a17',null,0,d=>{ d.moveTo(-64,-500); d.quadraticCurveTo(-74,-574,-22,-580); d.quadraticCurveTo(30,-588,64,-560); d.quadraticCurveTo(72,-530,64,-500); d.quadraticCurveTo(40,-548,-4,-546); d.quadraticCurveTo(-44,-540,-64,-500); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ell(g*23,-510,12,13)); forme(c,'#4a2c16',null,0,ell(g*23+1,-508,7.5)); forme(c,'#111',null,0,ell(g*23+1,-508,4)); forme(c,'#fff',null,0,ell(g*23+4,-511,2.6));
      c.strokeStyle='#1f1a17'; c.lineWidth=4.5; c.beginPath(); c.arc(g*23,-519,16,PI*1.22,PI*1.78); c.stroke(); forme(c,'rgba(230,110,100,.35)',null,0,ell(g*40,-486,11,7)); }
    forme(c,'#a8683c',null,0,ell(0,-492,8,6)); const ro=8+10*rit; forme(c,'#ffffff','#5c2d14',4,d=>{ d.ellipse(0,-478,20,ro,0,.1,PI-.1); d.closePath(); }); c.restore();
    if(derriere){ c.save(); c.scale(1/s,1/s); c.translate(-x,-y); derriere(); c.restore(); }
    if(miroir>=0){ const [hx,hy]=H[miroir]; miroirDU(c,hx,hy-4,ma,1/s*1.05); }
    H.forEach(([hx,hy])=>{ forme(c,PEAU,BPE,5,ell(hx,hy,22,20)); forme(c,PEAU,BPE,4,boite(hx-20,hy-26,14,30,7)); }); c.restore(); }

  /* ---------- le cabinet ---------- */
  function murDU(c,solY=SOL0){ let g=c.createLinearGradient(0,0,0,solY); g.addColorStop(0,'#eaf7f4'); g.addColorStop(1,'#d5efea'); c.fillStyle=g; c.fillRect(0,0,1920,solY);
    c.fillStyle='#ffffff'; c.fillRect(0,solY-190,1920,190); c.strokeStyle='#bfe3dc'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=1920;x+=64){ c.moveTo(x,solY-190); c.lineTo(x,solY); } for(let y=solY-190+64;y<solY;y+=64){ c.moveTo(0,y); c.lineTo(1920,y); } c.stroke();
    c.fillStyle='#63c7b8'; c.fillRect(0,solY-202,1920,14);
    g=c.createLinearGradient(0,solY,0,1080); g.addColorStop(0,'#c5d0d8'); g.addColorStop(1,'#e6ebef'); c.fillStyle=g; c.fillRect(0,solY,1920,1080-solY); c.fillStyle='#9aabb7'; c.fillRect(0,solY-4,1920,8);
    c.strokeStyle='rgba(110,130,145,.28)'; c.lineWidth=3; c.beginPath(); for(const y of [solY+70,solY+160]) { c.moveTo(0,y); c.lineTo(1920,y); } for(let k=-12;k<=12;k++){ c.moveTo(960+k*110,solY); c.lineTo(960+k*200,1080); } c.stroke(); }
  /* une grande dent qui sourit (une affiche, sans texte) */
  function dentDU(c,x,y,k){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round';
    forme(c,'#ffffff','#7c8a96',6,d=>{ d.moveTo(-70,-40); d.bezierCurveTo(-76,-98,-20,-102,0,-76); d.bezierCurveTo(20,-102,76,-98,70,-40); d.bezierCurveTo(68,0,56,20,50,60); d.bezierCurveTo(46,98,20,102,16,70); d.bezierCurveTo(12,46,-12,46,-16,70); d.bezierCurveTo(-20,102,-46,98,-50,60); d.bezierCurveTo(-56,20,-68,0,-70,-40); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#212529',null,0,ell(g*24,-34,8,11)); forme(c,'#fff',null,0,ell(g*24+3,-38,3,3)); forme(c,'rgba(255,135,135,.45)',null,0,ell(g*42,-12,10,6)); }
    c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.arc(0,-14,20,.35,PI-.35); c.stroke();
    c.fillStyle='rgba(165,216,255,.6)'; c.beginPath(); c.ellipse(-42,-64,9,16,-.5,0,7); c.fill(); c.restore(); }
  function afficheDU(c,x,y,w,h){ forme(c,'#ffffff','#5c8a84',8,boite(x,y,w,h,14)); forme(c,'#c5f6fa',null,0,boite(x+16,y+16,w-32,h-32,8)); dentDU(c,x+w/2,y+h/2+12,h/290);
    c.fillStyle='#ffd43b'; for(const [u,v] of [[.2,.22],[.82,.3],[.78,.8]]) etoileDU(c,x+u*w,y+v*h,14,0); }
  function etoileDU(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.beginPath(); for(let i=0;i<8;i++){ const rr=i%2?r*.38:r, t=i*PI/4; i?c.lineTo(Math.cos(t)*rr,Math.sin(t)*rr):c.moveTo(rr,0); } c.closePath(); c.fill(); c.restore(); }
  /* un meuble blanc : de x0 à x1, dessus en haut (top), posé au sol (bas) */
  function meubleDU(c,x0,x1,top,bas=1000){ forme(c,'rgba(60,80,90,.2)',null,0,ell((x0+x1)/2,bas+4,(x1-x0)/2+20,14)); forme(c,'#ffffff','#7c8a96',5,boite(x0+10,top+18,x1-x0-20,bas-top-18,6));
    const n=Math.max(1,Math.round((x1-x0)/220)), w=(x1-x0-40)/n; for(let i=0;i<n;i++){ forme(c,null,'#adb5bd',4,boite(x0+20+i*w+6,top+40,w-12,bas-top-60,6)); forme(c,'#868e96',null,0,boite(x0+20+i*w+w/2-24,top+60,48,10,5)); }
    forme(c,'#e9ecef','#7c8a96',5,boite(x0,top,x1-x0,22,6)); }
  /* un gobelet et deux brosses à dents */
  function gobeletDU(c,x,y){ c.save(); c.lineCap='round'; for(const [dx,k,a] of [[-12,'#f783ac',-.2],[12,'#4dabf7',.2]]){ c.save(); c.translate(x+dx,y-40); c.rotate(a); forme(c,k,'#495057',3,boite(-6,-90,12,96,6)); forme(c,'#fff','#868e96',2,boite(-12,-96,18,24,3)); c.restore(); }
    forme(c,'#20c997','#087f5b',4,d=>{ d.moveTo(x-32,y-80); d.lineTo(x+32,y-80); d.lineTo(x+26,y); d.lineTo(x-26,y); d.closePath(); }); c.restore(); }
  /* la lampe du dentiste, qui descend du plafond */
  function lampeDU(c,x,y){ c.save(); c.lineCap='round'; c.strokeStyle='#868e96'; c.lineWidth=18; c.beginPath(); c.moveTo(x+160,-10); c.lineTo(x+120,y-60); c.lineTo(x+30,y-10); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=9; c.stroke();
    forme(c,'#e9ecef','#495057',5,ell(x,y,64,40,.3)); forme(c,'#fff3bf','#f59f00',4,ell(x-6,y+10,44,22,.3)); c.restore(); }
  /* le fauteuil : le dossier (derrière Ti Margo) et le pied */
  function dossierDU(c,cx){ forme(c,'rgba(60,80,90,.22)',null,0,ell(cx,1004,210,20)); forme(c,'#adb5bd','#495057',5,boite(cx-150,982,300,26,10)); forme(c,'#ced4da','#495057',5,boite(cx-46,860,92,130,10));
    forme(c,'#20c997','#087f5b',6,boite(cx-122,360,244,420,60)); c.strokeStyle='rgba(8,127,91,.35)'; c.lineWidth=5; c.beginPath(); c.moveTo(cx-80,400); c.lineTo(cx-80,750); c.moveTo(cx+80,400); c.lineTo(cx+80,750); c.stroke();
    forme(c,'#ced4da','#495057',5,boite(cx-20,286,40,90,8)); forme(c,'#20c997','#087f5b',6,boite(cx-104,256,208,76,36)); }
  /* le siège et les accoudoirs : PAR-DESSUS Ti Margo (il est assis dedans) */
  function siegeDU(c,cx){ c.save(); c.lineJoin='round';
    forme(c,'#ced4da','#495057',5,boite(cx-46,900,92,90,10));
    forme(c,'#12b886','#087f5b',6,boite(cx-206,692,412,218,52)); c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.roundRect(cx-180,706,360,26,13); c.fill();
    for(const g of [-1,1]){ forme(c,'#adb5bd','#495057',5,boite(cx+g*205-14,660,28,60,8)); forme(c,'#20c997','#087f5b',6,boite(cx+g*205-(g>0?40:100),630,140,52,26)); }
    c.restore(); }
  /* le lavabo et son miroir (01) */
  function lavaboDU(c,x,y){ forme(c,'#e7f5ff','#5c7c8a',7,boite(x-120,y-380,240,230,20)); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=10; c.beginPath(); c.moveTo(x-70,y-340); c.lineTo(x-30,y-300); c.stroke();
    forme(c,'#ced4da','#495057',4,boite(x-46,y+20,92,200,10)); forme(c,'#ffffff','#7c8a96',5,d=>{ d.moveTo(x-140,y); d.lineTo(x+140,y); d.quadraticCurveTo(x+130,y+60,x,y+64); d.quadraticCurveTo(x-130,y+60,x-140,y); d.closePath(); });
    forme(c,'#adb5bd','#495057',4,boite(x-10,y-50,20,52,6)); forme(c,'#adb5bd','#495057',4,boite(x-10,y-54,48,16,8)); }

  /* ---------- les objets tenus ---------- */
  /* la brosse à dents : g = le poing, a = la direction de la tête, L = du poing au bout des poils ; trou = le poing passe devant (rien n'y est dessiné) */
  function brosseDU(c,gx,gy,a,{L=100,B=44,k=1,trou=0,pate=1}={}){ c.save(); if(trou>0){ c.beginPath(); c.rect(-5000,-5000,10000,10000); c.moveTo(gx+trou,gy); c.arc(gx,gy,trou,0,2*PI,true); c.clip('evenodd'); }
    c.translate(gx,gy); c.rotate(a); c.scale(k,k); c.lineJoin='round';
    forme(c,'#4dabf7','#1864ab',4,boite(-B,-7,B+L-30,14,7)); forme(c,'#4dabf7','#1864ab',4,boite(L-38,-9,38,18,8));
    forme(c,'#ffffff','#868e96',3,boite(L-35,-31,31,23,4)); c.strokeStyle='#ced4da'; c.lineWidth=2.5; c.beginPath(); for(let u=L-28;u<L-6;u+=7){ c.moveTo(u,-29); c.lineTo(u,-10); } c.stroke();
    if(pate>.01){ c.save(); c.globalAlpha*=Math.min(1,pate); forme(c,'#e7f5ff','#4dabf7',3,d=>{ d.moveTo(L-36,-30); d.bezierCurveTo(L-40,-46,L-22,-52,L-15,-41); d.bezierCurveTo(L-7,-49,L+3,-38,L-2,-30); d.closePath(); }); c.restore(); }
    c.restore(); }
  /* le mouchoir : (x, y) son milieu ; gonfle (0 → 1) au « pfff » */
  function mouchoirDU(c,x,y,k=1,gonfle=0){ c.save(); c.translate(x,y); c.scale(k*(1+.16*gonfle),k*(1+.1*gonfle)); c.lineJoin='round';
    forme(c,'#ffffff','#9aa5b1',4,d=>{ for(let i=0;i<=40;i++){ const t=i/40*2*PI, r=34*(1+.12*Math.sin(5*t)+.05*Math.sin(9*t)); const px=Math.cos(t)*r*1.15, py=Math.sin(t)*r; i?d.lineTo(px,py):d.moveTo(px,py); } d.closePath(); });
    c.strokeStyle='rgba(154,165,177,.75)'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-12); c.quadraticCurveTo(-2,-2,-10,16); c.moveTo(10,-20); c.quadraticCurveTo(20,-2,14,14); c.stroke(); c.restore(); }

  /* ---------- la toile PAR-DESSUS Ti Margo, dessinée juste après le rendu 3D ---------- */
  const AVc=document.createElement('canvas'); AVc.pleinGF=true; AVc.width=LARGEUR; AVc.height=HAUTEUR; AVc.style.cssText='position:fixed;left:0;top:0;z-index:2;pointer-events:none;'; document.body.append(AVc); const av=AVc.getContext('2d');
  let devant=null, actif=false; const rendu0=renderer.render.bind(renderer);
  renderer.render=function(s,cm){ rendu0(s,cm); if(!actif) return; av.clearRect(0,0,LARGEUR,HAUTEUR); if(!window.MINI&&devant) devant(av); };
  const ecran=(o,v)=>{ const p=(v?o.localToWorld(new THREE.Vector3(...v)):o.getWorldPosition(new THREE.Vector3())).project(camera); return [(p.x+1)*LARGEUR/2,(1-p.y)*HAUTEUR/2]; };
  const BOUCHE=[0,-.15,.74], NEZ=[0,.04,.78], RPOING=.15;
  const rPoing=cfg=>RPOING*.9*cfg.ech;
  /* la main GAUCHE de Ti Margo au pixel (px, py) (même calcul que mainVersGF) */
  function mainGDU(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1;
    for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }

  /* ---------- Ti Margo ---------- */
  const TM={chaise:{x:CHX,sol:SOLM,ech:170,ry:.15},s01:{x:800,sol:1000,ech:175,ry:.3},s02:{x:470,sol:1000,ech:175,ry:.3},appris:{x:1580,sol:1000,ech:160,ry:-.3},cache:{x:-1500,sol:1000,ech:175,ry:0}};
  const plein=T=>T>=f?TM.chaise:T>=finR2?TM.appris:T>=q1?TM.cache:T>=s2?TM.s02:T>=s1?TM.s01:TM.chaise;

  /* ---------- 00 et 06 : le cabinet, Ti Margo dans le fauteuil ---------- */
  const D00=decorGF(c=>{ murDU(c); afficheDU(c,1480,110,300,300); meubleDU(c,40,420,640,990); gobeletDU(c,350,640); lampeDU(c,900,150); dossierDU(c,CHX); },true);
  const SB0=[200,640,340];
  /* le miroir de Leïla s'approche de la bouche ouverte au « Aaaah » */
  const LX=1150, MIR=T=>kf(T,[[tAah-.5,LX-100,743,-1.2],[tAah-.05,880,545,-2.75],[tAah+1.25,880,545,-2.75],[tAah+1.75,LX-100,743,-1.2]]);
  function cabinet(c,T,{fin=false}={}){ D00(c); const lt=lumGF(T,tSab0-.1,s1-.2,.3), lg=lumGF(T,tBros0-.1,tLong0+.8);
    sablierDU(c,SB0[0],SB0[1]-SB0[2]/2,SB0[2],{q:0,lueur:lt,T}); halo(c,lg,()=>forme(c,null,'#ffd43b',12,boite(294,484,112,166,18)));
    const [mx,my,ma]=fin?[LX-100,743,-1.2]:MIR(T); leilaDU(c,LX,1010,1.02,T,{mains:[[mx,my],[LX+98*1.02,1010-264*1.02]],miroir:0,ma,rit:fin?1:lumGF(T,tDent0-.2,tDent0+1.4)});
    if(!fin&&T>=tSav-.45&&T<tAuj-.2) demandeCT(c,CHX-150,170,58,zoom(T,tSav-.45,.35)); }
  const devantChaise=d=>siegeDU(d,CHX);

  /* ---------- 01 : je retourne le sablier, je me brosse les dents ---------- */
  const D01=decorGF(c=>{ murDU(c,SOL0); afficheDU(c,1640,90,240,240); lavaboDU(c,330,620); meubleDU(c,1080,1440,SB1[1],1000); },true);
  const tTourne1=tRet+.05, tFlux1=tTourne1+.85, tVide1=tPlus1+.15;
  const q01=T=>T<tTourne1+.8?0:passe(T,tFlux1,tVide1)**.98;
  function scene01(c,T){ D01(c); const [x,yb,h]=SB1, a=PI*passe(T,tTourne1,tTourne1+.8);
    sablierDU(c,x,yb-h/2-55*Math.sin(a),h,{a,q:q01(T),filet:T>=tFlux1-.05&&T<tVide1?1:0,T,lumB:lumGF(T,tHaut1b-.1,s2-.3,.3),lueur:lumGF(T,tCoule1-.1,tCoule1+1)});
    /* Leïla retourne le sablier : sa main le tient par le milieu pendant qu'il tourne */
    const LX1=1520, kT=0, mc=[x,yb-h/2-55*Math.sin(a)];
    leilaDU(c,LX1,1010,1.02,T,{mains:[[mel(LX1-100,mc[0],kT),mel(743,mc[1],kT)],[LX1+98*1.02,1010-264*1.02]],miroir:-1,rit:lumGF(T,tFini1-.1,s2)}); }
  /* 01 et 02 : les mouvements de la brosse (main gauche) : [t, part de brossage] ; dx, dy = le petit va-et-vient */
  const BROSSE1=[[tBros1-.35,0],[tBros1+.15,1],[tVide1+.2,1],[tVide1+.7,0]];
  const BROSSE2=[[tCest2+.75,0],[tCest2+1.25,1],[tTombe2+.15,1],[tTombe2+.65,0]];
  const vaVient=(T,u)=>{ const ph=T<tBas1?-1:T<tDev1?1:T<tDer1?0:.5; return [-4*u+6*u*Math.sin(T*15),u*(8*Math.sin(T*13)+6*ph)]; };
  /* où va la main gauche : au repos, ou à côté de la bouche (BOUCHE vue à l'écran) */
  function mainBrosse(P,T,cfg,L){ const u=kf(T,L)[0], [bx,by]=ecran(tete,BOUCHE), [dx,dy]=vaVient(T,u), rx=cfg.x-.95*.9*cfg.ech*Math.cos(cfg.ry), ry=cfg.sol-2.05*.9*cfg.ech;
    mainGDU(P,mel(rx,bx-86+dx,u),mel(ry,by+30+dy,u),cfg); }
  /* la brosse dessinée : du poing vers la bouche (brossage) ou debout (repos) */
  function brosseTenue(d,T,cfg,L){ const u=kf(T,L)[0], [gx,gy]=ecran(mainG.g), [bx,by]=ecran(tete,BOUCHE), a=Math.atan2(by-gy,bx-gx), dist=Math.hypot(bx-gx,by-gy);
    const ar=-PI/2-.18, ang=ar+(((a-ar+3*PI)%(2*PI))-PI)*u; brosseDU(d,gx,gy,ang,{L:mel(100,dist+6,u),trou:rPoing(cfg),pate:1-u}); }

  /* ---------- 02 : deux sabliers pareils ---------- */
  const D02=decorGF(c=>{ murDU(c,SOL0); afficheDU(c,40,90,240,240); },true);
  const tTourne2=tMouche-.55, tFlux2=tTourne2+.75, tCouche=tCest2-.3, tStop=tCouche+.18, tVide2=tSable2+.05;
  const qFlux2=T=>passe(T,tFlux2,tVide2)**.98, qGauche=T=>T<tTourne2+.7?0:qFlux2(Math.min(T,tStop));
  const XP=h=>h*(SAB.larg+SAB.post*.9);
  /* le sablier de gauche : il se couche (le haut part vers la gauche) et se pose sur le comptoir */
  const gauche2=T=>{ const u=passe(T,tCouche,tCouche+.55); return {a:PI*passe(T,tTourne2,tTourne2+.7)-PI/2*u,x:S2X[0]-6*u,y:mel(S2Y-S2H/2,S2Y-demiLarg(S2H)-4,u)-70*Math.sin(PI*u)}; };
  function scene02(c,T){ D02(c); const G=gauche2(T), aD=PI*passe(T,tTourne2,tTourne2+.7), H=S2H;
    /* les mains de Leïla : sur les montants, au milieu (elles tournent avec le sablier) */
    const post=(x,y,a,g)=>[x+Math.cos(a)*g*XP(H),y+Math.sin(a)*g*XP(H)];
    const lach=passe(T,tTourne2+.75,tTourne2+1.15), reprend=passe(T,tCouche-.45,tCouche-.05)*(1-passe(T,tCouche+.65,tCouche+1.05));
    const RG=[1110-96,1010-262], RD=[1110+98,1010-264];
    const lG=55*Math.sin(PI*passe(T,tTourne2,tTourne2+.7)), lD=55*Math.sin(aD), hG=post(G.x,G.y-lG,G.a,T>=tCouche-.5?-1:1), hD=post(S2X[1],S2Y-H/2-lD,aD,-1), kG=Math.max(1-lach,reprend);
    const mains=[[mel(RG[0],hG[0],kG),mel(RG[1],hG[1],kG)],[mel(RD[0],hD[0],1-lach),mel(RD[1],hD[1],1-lach)]];
    const lPeu=lumGF(T,tPeu-.15,tBros2-.4,.3), lTout=lumGF(T,tTout2-.1,s2+DUR['02-comparer']+.6,.3), lLong=lumGF(T,tLong2-.2);
    leilaDU(c,1110,1010,1.02,T,{mains,rit:lumGF(T,tFini2,tPeu+.6),derriere:()=>{ meubleDU(c,700,1490,S2Y,1000);
      sablierDU(c,G.x,G.y-lG,H,{a:G.a,q:qGauche(T),filet:T>=tFlux2-.05&&T<tStop?1:0,T,lumH:lPeu});
      sablierDU(c,S2X[1],S2Y-H/2-lD,H,{a:aD,q:qFlux2(T),filet:T>=tFlux2-.05&&T<tVide2?1:0,T,lumH:lTout,lueur:lLong}); }}); }
  /* le mouchoir (main droite) : au repos, puis au bout du nez */
  const MOUCHE=[[tMouche-.3,0],[tMouche+.15,1],[tCest2-.1,1],[tCest2+.4,0]];
  function mainMouchoir(P,T,cfg){ const u=kf(T,MOUCHE)[0], [nx,ny]=ecran(tete,NEZ), rx=cfg.x+.9*.9*cfg.ech*Math.cos(cfg.ry), ry=cfg.sol-2.05*.9*cfg.ech;
    mainVersGF(P,mel(rx,nx+78,u),mel(ry,ny+36,u),cfg,'poing'); }
  function mouchoirTenu(d,T){ const u=kf(T,MOUCHE)[0], [gx,gy]=ecran(mainD.g), [nx,ny]=ecran(tete,NEZ), g=Math.sin(PI*passe(T,tPfff-.1,tPfff+.6));
    mouchoirDU(d,gx-58*u,gy-30+2*u,mel(.75,1,u),g*u); }

  /* ---------- Q1 : trois grands sabliers ---------- */
  const QQ=[{coul:'bleu',q0:.93,v:-.0035},{coul:'rouge',q0:0,v:0},{coul:'vert',q0:.52,v:-.0035}];
  const qQ=(i,T)=>Math.max(0,QQ[i].q0+QQ[i].v*Math.max(0,T-q1));
  const D03=decorGF(c=>{ murDU(c,SOL0); forme(c,'#e9d8b8','#8a6a3c',6,boite(20,QB,1250,30,8)); for(const x of [80,1200]) forme(c,'#c9a978','#8a6a3c',5,boite(x-14,QB+28,28,90,6)); },true);
  const coinQ=i=>({type:'disque',x:QX[i]-QH*(SAB.larg+SAB.bord)+8,y:QB-QH-44+47.3,t:0}), OPQ={dirs:[-PI/2,-PI/2,-PI/2],r:32,ep:6};
  function sabliersQ(c,T,enR){ QQ.forEach((S,i)=>{ const q=qQ(i,T), l=enR?[lumGF(T,tBleuR-.1,tVertR-.4),0,lumGF(T,tVertR-.1,tCouleR+1.2)][i]:lumGF(T,cq1[i],cq1[i]+1.05);
      sablierDU(c,QX[i],QB-QH/2,QH,{q,filet:q>0?1:0,coul:S.coul,T,lueur:l,lumH:enR&&i===1?lumGF(T,tPlusR-.15,1e9,.3):0}); }); }
  function question1(c,T){ D03(c); sabliersQ(c,T,false); K.pastilles(c,T,0,[0,1,2].map(coinQ),OPQ); }
  function reponse1(c,T){ D03(c); sabliersQ(c,T,true); K.pastilles(c,T,0,[0,1,2].map(coinQ),OPQ); }

  /* ---------- les PHOTOS de Ti Margo (le vrai personnage 3D, rendu à part) : les images de la Q2, la carte ---------- */
  function photoDU(w,h,ech,cy,geste,{ry=0,ferme=false,apres=null}={}){ const vis=scene3d.children.map(o=>[o,o.visible]); for(const o of scene3d.children) if(!o.isLight) o.visible=false; racine.visible=true;
    const av0=action, cam0={fov:camera.fov,near:camera.near,far:camera.far,aspect:camera.aspect,pos:camera.position.clone(),q:camera.quaternion.clone()};
    scene.ry=ry; scene.x=0; scene.y=0; scene.z=0; scene.taille=.9; scene.couper=true; scene.sansCrayon=true; scene.cacherOmbre=true;
    action={nom:'photo',t:0,def:{d:1e9,f:(t,P)=>{ geste(P); P.qSway=0; }}}; pas(1/60); action=av0; scene.couper=false; scene.ry=-.12; scene.cacherOmbre=false;
    for(const o of yeux){ o.paup.rotation.x=ferme?1.55:-1.02; o.globe.visible=!ferme; }
    if(apres) apres(true);
    renderer.setPixelRatio(1); renderer.setSize(w,h,false); camera.fov=16; camera.aspect=w/h; const d=h/(ech*2*Math.tan(8*PI/180)); camera.near=d*.2; camera.far=d*3; camera.position.set(0,cy,d); camera.lookAt(0,cy,0); camera.updateProjectionMatrix(); renderer.render(scene3d,camera);
    const cv=document.createElement('canvas'); cv.width=w; cv.height=h; cv.getContext('2d').drawImage(renderer.domElement,0,0);
    const pt=(o,v)=>{ const p=(v?o.localToWorld(new THREE.Vector3(...v)):o.getWorldPosition(new THREE.Vector3())).project(camera); return [(p.x+1)*w/2,(1-p.y)*h/2]; };
    const pts={mainG:pt(mainG.g),mainD:pt(mainD.g),bouche:pt(tete,BOUCHE),menton:pt(tete,[0,-.42,.3]),tete:pt(tete)};
    if(apres) apres(false); for(const o of yeux){ o.paup.rotation.x=-1.02; o.globe.visible=true; }
    vis.forEach(([o,v])=>o.visible=v); Object.assign(camera,{fov:cam0.fov,near:cam0.near,far:cam0.far,aspect:cam0.aspect}); camera.position.copy(cam0.pos); camera.quaternion.copy(cam0.q); camera.updateProjectionMatrix();
    return {cv,pts,w,h}; }
  /* le bonnet de nuit (3D), posé sur l'arrière de la tête : on ne le voit que sur la photo C */
  const BONNET=new THREE.Group(); BONNET.position.set(0,.36,-.36); BONNET.rotation.set(-.35,0,-.1); tete.add(BONNET); BONNET.visible=false;
  { const cone=new THREE.ConeGeometry(.52,1.05,40,1,true); cone.translate(0,.52,0); const g=new THREE.Group(); g.rotation.z=-.55; g.position.set(.0,.05,0); BONNET.add(g);
    piece(g,cone,toon(0x74c0fc,{side:THREE.DoubleSide})); piece(BONNET,new THREE.TorusGeometry(.52,.1,12,40).rotateX(PI/2),toon(0xffffff),[0,.04,0],CONTOUR_FIN); piece(g,new THREE.SphereGeometry(.15,18,14),toon(0xffd43b),[0,1.06,0],CONTOUR_FIN);
    for(const [a,y] of [[.4,.35],[2.3,.55],[4.1,.3],[1.3,.75],[3.4,.82],[5.4,.6]]){ const r=.52*(1-y/1.05)+.005; piece(g,new THREE.SphereGeometry(.05,10,8),toon(0xffffff),[Math.cos(a)*r,y,Math.sin(a)*r],null); } }
  const VQ=[0,0,0];
  const PA=photoDU(160,150,100,2.66,P=>{ P.jaw=.08; P.tetZ=0; P.tetY=0; P.tetX=0; },{ferme:true});
  const PBr=photoDU(PW,PH,175,2.42,P=>{ P.mg.set(-.6,2.62,.98); P.cg.set(-.86,2.0,.4); P.jaw=.42; P.tetY=.12; P.tetZ=0; P.regX=-.05; P.regY=.1; },{ry:.15});
  const PC=photoDU(PW,PH,140,2.68,P=>{ P.md.set(.66,3.28,0); P.cd.set(1.0,2.55,.1); P.gesteD='poing'; P.jaw=.3; P.tetZ=.05; P.tetY=-.1; P.regX=-.12; },{ry:-.12,apres:v=>{ BONNET.visible=v; }});
  actif=true;

  /* ---------- Q2 : les trois images ---------- */
  function lune(c,x,y,r){ forme(c,'#fff3bf','#f59f00',4,d=>{ d.arc(x,y,r,0,2*PI); }); forme(c,'rgba(255,224,102,.5)',null,0,ell(x-r*.3,y-r*.2,r*.22,r*.22)); forme(c,'rgba(255,224,102,.5)',null,0,ell(x+r*.25,y+r*.3,r*.15,r*.15)); }
  function soleil(c,x,y,r){ c.save(); c.strokeStyle='#f59f00'; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<10;i++){ const a=i*PI/5; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3); c.lineTo(x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7); c.stroke(); } forme(c,'#ffd43b','#f59f00',5,ell(x,y,r)); c.restore(); }
  /* une image : 520 × 350, coin en (0, 0) ; i = 0 la nuit, 1 les dents, 2 le bonnet */
  function imageDU(c,i){ c.save(); c.beginPath(); c.roundRect(0,0,PW,PH,22); c.clip(); c.lineJoin='round';
    if(i===0){ let g=c.createLinearGradient(0,0,0,PH); g.addColorStop(0,'#2b3a67'); g.addColorStop(1,'#3d4f86'); c.fillStyle=g; c.fillRect(0,0,PW,PH);
      forme(c,'#16213e','#8a6a3c',10,boite(330,34,150,150,10)); g=c.createLinearGradient(0,34,0,184); g.addColorStop(0,'#0b1d4a'); g.addColorStop(1,'#203a7a'); forme(c,g,null,0,boite(335,39,140,140,6)); lune(c,425,90,28); c.fillStyle='#fff9db'; for(const [u,v] of [[360,64],[452,150],[372,150],[400,120]]) etoileDU(c,u,v,7);
      c.strokeStyle='#8a6a3c'; c.lineWidth=8; c.beginPath(); c.moveTo(405,34); c.lineTo(405,184); c.moveTo(330,109); c.lineTo(480,109); c.stroke();
      forme(c,'#5b4b8a',null,0,boite(0,282,PW,80,0));
      /* le lit : la tête de lit, l'oreiller, Ti Margo couché (sa photo tournée), la couverture */
      forme(c,'#a9744f','#5c3317',6,boite(30,150,40,170,10)); forme(c,'#a9744f','#5c3317',6,boite(30,262,440,30,8)); for(const x of [44,446]) forme(c,'#a9744f','#5c3317',5,boite(x,288,16,40,4));
      forme(c,'#ffffff','#9aa5b1',4,boite(48,196,124,66,28));
      const {cv,pts,w,h}=PA, cx=128, cy=206, P=([px,py])=>[cx+(py-h/2),cy-(px-w/2)];
      const xn=P(pts.menton)[0]-6;
      c.save(); c.beginPath(); c.rect(0,0,xn+2,PH); c.clip(); c.translate(cx,cy); c.rotate(-PI/2); c.drawImage(cv,-w/2,-h/2); c.restore();
      forme(c,'#ffa8a8','#c92a2a',6,d=>{ d.moveTo(xn,150); d.quadraticCurveTo(xn+30,128,xn+90,140); d.quadraticCurveTo(xn+200,150,452,182); d.lineTo(464,268); d.lineTo(xn-4,268); d.quadraticCurveTo(xn-14,210,xn,150); d.closePath(); });
      c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=6; c.beginPath(); c.moveTo(xn+6,166); c.quadraticCurveTo(xn+30,150,xn+70,156); c.stroke();
      c.fillStyle='rgba(201,42,42,.35)'; for(const [u,v] of [[60,200],[150,180],[230,220],[110,240],[200,250]]){ c.beginPath(); c.arc(xn+u,v,9,0,7); c.fill(); }
      c.fillStyle='#fff9db'; for(const [u,v] of [[150,70],[260,30],[230,110],[110,120]]) etoileDU(c,u,v,6); }
    if(i===1){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,PW,PH); c.strokeStyle='#a5d8ff'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=PW;x+=52){ c.moveTo(x,0); c.lineTo(x,PH); } for(let y=0;y<=PH;y+=52){ c.moveTo(0,y); c.lineTo(PW,y); } c.stroke();
      forme(c,'#ffffff','#5c7c8a',6,boite(350,40,140,180,16)); c.strokeStyle='rgba(165,216,255,.9)'; c.lineWidth=8; c.beginPath(); c.moveTo(380,80); c.lineTo(420,120); c.stroke();
      const {cv,pts}=PBr; c.drawImage(cv,-60,0); const [gx,gy]=pts.mainG, [bx,by]=pts.bouche; brosseDU(c,gx-60,gy,Math.atan2(by-gy,bx-gx),{L:Math.hypot(bx-gx,by-gy)+6,trou:RPOING*.9*175,pate:0});
      forme(c,'#ffffff','#7c8a96',6,d=>{ d.moveTo(-10,292); d.lineTo(PW+10,292); d.lineTo(PW+10,PH+10); d.lineTo(-10,PH+10); d.closePath(); }); forme(c,'#ced4da','#7c8a96',4,boite(-10,284,PW+20,16,6)); }
    if(i===2){ let g=c.createLinearGradient(0,0,0,PH); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#ffc078'); c.fillStyle=g; c.fillRect(0,0,PW,PH);
      c.save(); c.shadowColor='rgba(255,212,59,.9)'; c.shadowBlur=40; forme(c,'#fff3bf','#e67700',4,d=>{ d.moveTo(420,150); d.lineTo(480,150); d.lineTo(500,210); d.lineTo(400,210); d.closePath(); }); c.restore(); forme(c,'#a9744f','#5c3317',4,boite(442,210,16,70,4)); forme(c,'#a9744f','#5c3317',5,boite(380,280,160,90,8));
      const {cv}=PC; c.drawImage(cv,-70,0); forme(c,'#e599f7','#862e9c',6,boite(-10,300,PW-130,70,14)); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; for(const x of [40,120,200,280]){ c.beginPath(); c.moveTo(x,312); c.lineTo(x+30,360); c.stroke(); } }
    c.restore(); forme(c,null,'#5c3317',8,boite(0,0,PW,PH,22)); }
  const IMG=[0,1,2].map(i=>{ const cv=document.createElement('canvas'); cv.width=PW*2; cv.height=PH*2; const d=cv.getContext('2d'); d.scale(2,2); imageDU(d,i); return cv; });
  /* une image à sa place : (x, y) son coin, s l'échelle */
  function poserImage(c,i,x,y,s,{lueur=0}={}){ halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-12*s,y-12*s,(PW+24)*s,(PH+24)*s,30*s))); c.drawImage(IMG[i],x,y,PW*s,PH*s);
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); forme(c,null,'#ffd43b',10,boite(x,y,PW*s,PH*s,22*s)); c.restore(); } }
  const D04=decorGF(c=>{ murDU(c,SOL0); },true);
  const coinI=(x,y)=>({type:'disque',x:x+40,y:y+40+47.3,t:0}), OPI={dirs:[-PI/2,-PI/2,-PI/2],r:32,ep:6};
  const xImg=T=>T<r2?PXQ:mel(PXQ,PXR,passe(T,r2+.1,r2+.9));
  function question2(c,T){ D04(c); [0,1,2].forEach(i=>poserImage(c,i,PXQ,PYS[i],1,{lueur:lumGF(T,cq2[i],cq2[i]+1.05)})); K.pastilles(c,T,1,PYS.map(y=>coinI(PXQ,y)),OPI); }
  /* les rubans : ils se déroulent depuis l'image ; la nuit va de la lune au soleil */
  const RUB=[{k:['#748ffc','#364fc7'],L:640,t0:tDorm+.1,t1:tMatin+.3},{k:['#3bc9db','#0b7285'],L:190,t0:tSe+.15,t1:tSe+1.05},{k:['#ff922b','#a84300'],L:52,t0:tHop-.1,t1:tHop+.2}];
  function rubanDU(c,x,y,L,u,[fo,bo],{lueur=0}={}){ if(u<=.005) return; const l=L*u, h=58; halo(c,lueur,()=>forme(c,null,'#ffd43b',12,boite(x-6,y-h/2-6,l+12,h+12,16)));
    forme(c,fo,bo,5,d=>{ d.moveTo(x,y-h/2); for(let s=0;s<=l;s+=12) d.lineTo(x+s,y-h/2+3*Math.sin(s/30)); d.lineTo(x+l,y+h/2); for(let s=l;s>=0;s-=12) d.lineTo(x+s,y+h/2+3*Math.sin(s/30)); d.closePath(); });
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.beginPath(); c.moveTo(x+4,y-h/2+12); c.lineTo(x+l-4,y-h/2+12); c.stroke();
    if(u<.999){ forme(c,fo,bo,5,ell(x+l,y,h*.34,h*.56)); forme(c,null,bo,3,ell(x+l,y,h*.16,h*.3)); } }
  function reponse2(c,T){ D04(c); const x=xImg(T), L=[lumGF(T,tDorm-.1,tSe-.5),lumGF(T,tSe-.1,tMettre-.5),lumGF(T,tMettre-.1,tFait+.8)];
    [0,1,2].forEach(i=>poserImage(c,i,x,PYS[i],1,{lueur:L[i]}));
    const xr=PXR+PW+28; RUB.forEach((R,i)=>{ const u=passe(T,R.t0,R.t1), y=PYS[i]+PH/2; rubanDU(c,xr,y,R.L,u,R.k,{lueur:i===0?lumGF(T,tMatin-.2,tSe-.5):i===1?lumGF(T,tCourt-.15,tMettre-.4):lumGF(T,tFait-.2)});
      if(i===0){ lune(c,xr+30,y-70,26*zoom(T,tDorm,.35)); if(T>=tMatin-.1) soleil(c,xr+R.L-30,y-74,26*zoom(T,tMatin-.1,.35)); } });
    K.pastilles(c,T,1,PYS.map(y=>coinI(x,y)),OPI); }

  /* ---------- 05 : ce que tu as appris ---------- */
  const D05=decorGF(c=>{ murDU(c,SOL0); forme(c,'#fffdf5','#8a5530',10,boite(...PB,26)); },true);
  function appris(c,T){ D05(c); const L=[lumGF(T,tSabA-.1,tCertA-.4,.3),lumGF(T,tPasse-.1,tCertA-.4,.3),lumGF(T,tCertA-.1,1e9,.3)];
    const qa=Math.max(.15,.6-.03*(T-finR2));
    sablierDU(c,290,PB[1]+PB[3]/2+20,440,{q:qa,filet:1,coul:'marron',T,lueur:L[0]}); sablierDU(c,700,PB[1]+PB[3]/2+20,440,{q:0,coul:'marron',T,lueur:L[1],lumH:L[1]});
    const x0=930, y0=PB[1]+PB[3]/2+20; halo(c,L[2],()=>forme(c,null,'#ffd43b',12,boite(x0-25,y0-170,370,340,24)));
    rubanDU(c,x0,y0-70,100,1,['#ff922b','#a84300']); rubanDU(c,x0,y0+70,320,1,['#748ffc','#364fc7'],{lueur:lumGF(T,tLongA-.15)}); }
  /* les dents qui brillent : de petites étoiles autour de la bouche */
  function brille(d,T){ const l=lumGF(T,ap+.3,f-.3,.4); if(l<=.01) return; d.save(); d.globalAlpha=l; d.fillStyle='#fff9db'; d.strokeStyle='#ffd43b'; d.lineWidth=3;
    [[-.62,-.05,.2],[.62,-.08,.35],[-.5,-.4,.6]].forEach(([u,v,p],i)=>{ const [x,y]=ecran(tete,[u,v,.45]), s=13+7*Math.sin(T*6+p*9); etoileDU(d,x+(u<0?-24:24),y,s,T*.8+i); }); d.restore(); }

  /* ---------- le film ---------- */
  function dessiner(T){ const c=K.fond; scene.cacherOmbre=T<s1||T>=f; devant=null; const cfg=plein(T);
    if(T>=f){ cabinet(c,T,{fin:true}); devant=devantChaise; }
    else if(T>=finR2) { appris(c,T); devant=d=>brille(d,T); }
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T);
    else if(T>=s2){ scene02(c,T); devant=d=>{ brosseTenue(d,T,cfg,BROSSE2); mouchoirTenu(d,T); }; }
    else if(T>=s1){ scene01(c,T); devant=d=>brosseTenue(d,T,cfg,BROSSE1); }
    else { cabinet(c,T); devant=devantChaise; } }
  function geste(P,T,g){ const cfg=plein(T);
    if(T<s1){ if(T>=tAah-.12&&T<tAah+1.35){ P.jaw=1.05; P.tetX=-.1; P.regX=-.15; return true; } if(T>=tSav-.5&&T<tAuj-.3){ g.reflechit(); return true; } return false; }
    if(T<s2){ mainBrosse(P,T,cfg,BROSSE1); const u=kf(T,BROSSE1)[0]; if(u>.5) P.jaw=Math.max(P.jaw,.42);
      if(T>=tTourne1-.45&&T<tTourne1+.25){ const [x,yb,h]=SB1, a=PI*passe(T,tTourne1,tTourne1+.8), a2=Math.min(a,PI/4); /* la main suit le montant gauche au début du demi-tour, puis lâche : le sablier finit sur son élan */ mainVersGF(P,x-Math.cos(a2)*XP(h),yb-h/2-Math.sin(a2)*XP(h),cfg,'poing'); }
      else if(T>=tFini1-.2){ P.gesteD='pouce'; P.md.set(.9,2.4,.45); P.cd.set(.74,1.75,.14); } else { P.gesteD='poing'; P.md.set(.9,2.1,.36); } return true; }
    if(T<q1){ mainBrosse(P,T,cfg,BROSSE2); mainMouchoir(P,T,cfg); const u=kf(T,BROSSE2)[0]; if(u>.5) P.jaw=Math.max(P.jaw,.42); if(kf(T,MOUCHE)[0]>.5){ P.paupiere=-1.25; } return true; }
    if(T>=finR2&&T<f){ g.pouce(); P.jaw=Math.max(P.jaw,.5); return true; }
    return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=QQ.map((S,i)=>puce('duA'+i,d=>sablierDU(d,165,111,212,{q:S.q0,filet:S.q0>0?1:0,coul:S.coul,T:.3})));
  const C2=[0,1,2].map(i=>puce('duB'+i,d=>{ d.drawImage(IMG[i],0,0,330,222); }));
  document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : le grand sablier qui coule, la brosse à dents, le mouchoir */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(.6,.6); murDU(c,860); c.restore();
    forme(c,'#e9d8b8','#8a6a3c',6,boite(40,486,920,26,8)); sablierDU(c,500,486-215,430,{q:.55,filet:1,coul:'rouge',T:.4});
    brosseDU(c,150,420,-PI/2-.35,{L:190,B:30,k:1.35}); forme(c,'#20c997','#087f5b',4,d=>{ d.moveTo(110,486); d.lineTo(118,390); d.lineTo(228,390); d.lineTo(220,486); d.closePath(); });
    mouchoirDU(c,820,420,1.9); }
  miniPaysageGS(outils,s1+.5,`Long ou court${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Le sablier de la dentiste',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
