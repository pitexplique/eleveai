/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 18 : « Le puzzle du train » (micro ps_forme_assembler), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§17). Je regarde le modèle, et je pose mes pièces pareil. Mot nouveau : le modèle.
   Dans le train : la grande fenêtre (le paysage passe lentement), la tablette, la carte modèle (une maison), deux pièces.
   Question : quel plateau est comme le modèle (une glace : la boule au-dessus du cornet) ? → le plateau JAUNE, à gauche ;
   le vert a les mêmes pièces, la boule en bas. 12 s de silence. « Triangle » n'est jamais dit.
   ============================================================ */
FILMS['forme-assembler']=function(outils){
  const FEN=[560,60,1820,470];
  const DUR={'00-accroche':9.195,'01-regarder':11.19,'02-pareil':7.212,'03-question':13.03,'03b-reponse':15.172,'04-jeu':13.739};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,reg,par,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tPuzzle=m0('puzzle'), tModele0=m0('modele'), tMaison0=m0('maison');
  const m1=m('01-regarder'), tCarre1=m1('carre'), tPose1=m1('pose'), tBas1=m1('bas',2), tToit1=m1('toit'), tPose2=m1('pose',2), tHaut1=m1('haut',2);
  const m2=m('02-pareil'), tMaison2=m2('maison'), tPareil2=m2('pareil');
  const mq=m('03-question'), tGlace=mq('glace'), tPlatQ=mq('plateau'), tJauneQ=mq('jaune'), tVertQ=mq('vert');
  const mr=m('03b-reponse'), tJauneR=mr('jaune'), tBoule=mr('boule'), tCornet=mr('cornet'), tComme=mr('comme'), tVertR=mr('vert'), tBoule2=mr('boule',2);
  const mj=m('04-jeu'), tLivres=mj('livres'), tCouss=mj('coussin'), tPareilJ=mj('pareil'), tBye=mj('bientot');

  function decor(c){ /* l'intérieur du wagon */
    let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#fff4e6'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    c.fillStyle='#e8590c'; c.fillRect(0,500,1920,14);
    /* le cadre de la fenêtre (le paysage est peint à chaque image) */
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(FEN[0]-22,FEN[1]-22,FEN[2]-FEN[0]+44,FEN[3]-FEN[1]+44,46); c.fill();
    /* le dossier du siège bleu, derrière Ti Margo */
    c.fillStyle='#4c6ef5'; c.strokeStyle='#364fc7'; c.lineWidth=8; c.beginPath(); c.roundRect(70,300,420,560,60); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(140,330,280,90,30); c.fill();
    /* le sol du wagon */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#868e96'); g.addColorStop(1,'#495057'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.fillStyle='#343a40'; c.fillRect(0,772,1920,12); }
  /* le paysage qui passe derrière la fenêtre */
  function fenetre(c,T){ c.save(); c.beginPath(); c.roundRect(FEN[0],FEN[1],FEN[2]-FEN[0],FEN[3]-FEN[1],30); c.clip();
    let g=c.createLinearGradient(0,FEN[1],0,FEN[3]); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(FEN[0],FEN[1],FEN[2]-FEN[0],FEN[3]-FEN[1]);
    const d=(T*28)%900; nuagePS(c,1500-((T*8)%1600)+400,150,.7);
    for(let k=-1;k<4;k++){ const x=FEN[0]+k*900+d; c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(x+200,470,420,150,0,0,7); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(x+650,490,380,120,0,0,7); c.fill(); }
    const d2=(T*70)%380; for(let k=-1;k<5;k++){ const x=FEN[0]+k*380+d2; c.fillStyle='#8a5a2b'; c.fillRect(x+60,370,16,80); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x+68,355,46,0,7); c.fill(); }
    c.restore(); c.strokeStyle='#495057'; c.lineWidth=18; c.beginPath(); c.moveTo(1190,FEN[1]); c.lineTo(1190,FEN[3]); c.stroke(); }
  /* la tablette (face à nous) */
  function tablette(c){ ombrePS(c,1190,940,620,22,.3); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(1160,900,60,44,8); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.roundRect(650,520,1130,390,26); c.fill(); c.stroke(); }

  /* LES PIÈCES : le carré (centre, côté), le toit (milieu du bas, largeur, hauteur), la boule, le cornet (milieu du haut) */
  const ROUGE=['#ff6b6b','#c92a2a'], BLEU=['#4dabf7','#1864ab'], CREME=['#ffe8cc','#d9480f'], GAUF=['#f4c06a','#a5631b'];
  const carreT=(x,y,s,a=0)=>c=>{ c.save(); c.translate(x,y); c.rotate(a); c.roundRect(-s/2,-s/2,s,s,8); c.restore(); };
  const toitT=(x,y,w,h,a=0)=>c=>{ c.save(); c.translate(x,y); c.rotate(a); c.moveTo(-w/2,0); c.lineTo(w/2,0); c.lineTo(0,-h); c.closePath(); c.restore(); };
  const bouleT=(x,y,R)=>c=>c.arc(x,y,R,0,7);
  const cornetT=(x,y,w,h)=>c=>{ c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.lineTo(x,y+h); c.closePath(); };
  function piece(c,tr,co,{l=0,pale=false,ep=7,ombre=true}={}){ if(l>0) haloPS(c,cc=>{ cc.save(); tr(cc); cc.restore(); },l*.95,{pale,ep:40});
    c.save(); c.lineJoin='round'; if(ombre){ c.translate(8,10); c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); tr(c); c.fill(); c.translate(-8,-10); }
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=ep; c.beginPath(); tr(c); c.fill(); c.stroke(); c.restore(); }
  function cornet(c,x,y,w,h,l,pale){ piece(c,cornetT(x,y,w,h),GAUF,{l,pale}); c.save(); c.beginPath(); cornetT(x,y,w,h)(c); c.clip(); c.strokeStyle='rgba(165,99,27,.5)'; c.lineWidth=4;
    for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(x+k*30-h,y); c.lineTo(x+k*30+h,y+2*h); c.stroke(); c.beginPath(); c.moveTo(x+k*30+h,y); c.lineTo(x+k*30-h,y+2*h); c.stroke(); } c.restore(); }
  /* une carte (blanche, bord de couleur) */
  function carte(c,[x0,y0,x1,y1],bord,l=0,ep=10){ if(l>0) haloPS(c,cc=>cc.roundRect(x0-10,y0-10,x1-x0+20,y1-y0+20,24),l*.9,{ep:30}); c.fillStyle='#fff'; c.strokeStyle=bord; c.lineWidth=ep; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,18); c.fill(); c.stroke(); }

  /* la maison : la carte modèle (petite) et les pièces de Ti Margo */
  const CM=[700,560,1060,880], MX=880;   /* ml4 : la tablette commence à 650, loin de la queue de Ti Margo */
  const C0=[1260,758,-.35], T0=[1630,775,.9], CF=[1345,788,0], TF=[1345,688,0], S=200, TW=270, TH=150;   /* relecture 7 : la maison se construit plus à gauche et un peu plus haut, loin du triangle qui attend */
  const lerp3=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return a.map((x,i)=>x+(b[i]-x)*v); };
  /* la glace : le modèle en haut, deux plateaux en bas */
  const GM=[1030,90,1350,440], PJ=[700,520,1210,960], PV=[1310,520,1820,960];   /* ml6 : les plateaux plus à droite, la carte jaune allumée ne touche plus la queue */

  /* le jeu : deux livres et un coussin, posés d'une façon ; à côté, pareil */
  function tas(c,x,l){ lueurPS(c,x,700,260,230,l); ombrePS(c,x,905,220,20,.3);
    c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=6; c.beginPath(); c.roundRect(x-180,820,360,80,10); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-170,832,8,58);
    c.fillStyle='#4c6ef5'; c.strokeStyle='#364fc7'; c.beginPath(); c.roundRect(x-140,750,290,70,10); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-130,760,8,50);
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.beginPath(); c.ellipse(x,690,150,62,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e67700'; c.beginPath(); c.arc(x,690,10,0,7); c.fill(); }

  function dessiner(T){ K.debut(); fenetre(fond,T);
    if(T>=jeu){ const z1=entreE(T,tLivres-.7,tLivres), z2=entreE(T,tPareilJ-.7,tPareilJ), l=luPS(T,tPareilJ+.1);
      fond.save(); fond.globalAlpha=z1; tas(fond,880,l); fond.restore(); fond.save(); fond.globalAlpha=z2; tas(fond,1480,l); fond.restore(); }
    else if(T>=q){ const enR=T>=r;
      const lBo=enR?luPS(T,tBoule-.2,tCornet-.4):0, lCo=enR?luPS(T,tCornet-.2,tComme-.4):0, lTout=enR?luPS(T,tComme-.2,tVertR-.6):0, lV=enR?luPS(T,tVertR-.2):0;
      carte(fond,GM,'#495057',luPS(T,tGlace-.3,tPlatQ)*.9);
      bouleCornet(fond,1190,165,.82,Math.max(lBo,lTout),Math.max(lCo,lTout),true);
      carte(fond,PJ,'#fab005',enR?Math.max(luPS(T,tJauneR-.2,tBoule-.4),lTout):0); carte(fond,PV,'#40c057',0,10+14*lV);   /* relecture 7 : le plateau vert reste VERT : son cadre s'épaissit, plus de halo blanc et doré */
      bouleCornet(fond,955,605,1,Math.max(lBo,lTout),Math.max(lCo,lTout),true);
      bouleCornet(fond,1565,545,1,0,0,false,lV); }
    else { tablette(fond); const l0=T<reg?luPS(T,tModele0-.2,tMaison0+1.2):0;
      const lC=T>=reg&&T<par?luPS(T,tCarre1-.2,tBas1+.6):0, lT=T>=reg&&T<par?luPS(T,tToit1-.2,tHaut1+.6):0, lP=T>=par?Math.max(luPS(T,tMaison2-.2),luPS(T,tPareil2-.1)):0;
      carte(fond,CM,'#495057',Math.max(l0,lP)*.9);
      piece(fond,carreT(MX,800,130),ROUGE,{l:lC,ombre:false,ep:6}); piece(fond,toitT(MX,735,176,98),BLEU,{l:lT,ombre:false,ep:6});
      const pC=lerp3(C0,CF,entreE(T,tPose1-.2,tBas1)), pT=lerp3(T0,TF,entreE(T,tPose2-.2,tHaut1));
      piece(fond,carreT(pC[0],pC[1],S,pC[2]),ROUGE,{l:Math.max(lC*(T>=tPose1?1:0),lP)}); piece(fond,toitT(pT[0],pT[1],TW,TH,pT[2]),BLEU,{l:Math.max(lT*(T>=tPose2?1:0),lP)});
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1500,1010,.6); }   /* ml4 : sur le sol libre, plus sur le toit bleu */
    K.nuit(T); }
  /* la glace : en haut la boule, en bas le cornet ; enHaut=false → la boule SOUS la pointe du cornet */
  function bouleCornet(c,x,y,k,lB,lC,enHaut,pale=0){ const R=72*k, w=170*k, h=200*k;
    if(enHaut){ cornet(c,x,y+R+10*k,w,h,lC); piece(c,bouleT(x,y+R*.7,R),CREME,{l:lB}); }
    else { cornet(c,x,y,w,h,0); piece(c,bouleT(x,y+h+R+24*k,R),CREME); if(pale>0) haloPS(c,cc=>cc.arc(x,y+h+R+24*k,R+4,0,7),pale,{pale:true}); } }

  miniPS(tPareil2+.3,'Ma maison est comme<br>le <span style="color:#d9480f">modèle</span> !',{y:22,fs:70,x:600,w:1040});
  const f=K.film({ titre:'Le puzzle du train', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<reg) T>=tModele0-.4?g.montre():g.ouvre();
      else if(T<par) (T>=tPose1-.3&&T<tBas1+.2)||(T>=tPose2-.3&&T<tHaut1+.2)?g.donne():g.regarde();
      else if(T<q) T>=tPareil2-.3?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?(T<tVertQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tComme-.3&&T<tVertR-.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
