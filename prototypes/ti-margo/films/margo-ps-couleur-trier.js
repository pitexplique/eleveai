/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 29 : « Les deux bouquets » (micro ps_couleur_trier), 23/12/2026.
   Script : manim/SCRIPTS-ti-margo-maternelle-complements.md (§29, short). Je mets ensemble ce qui a la même couleur.
   Le jardin : le ciel, une haie, un muret de pierres au premier plan ; Ti Margo est derrière le muret (on le voit jusqu'à la taille).
   Sur le muret, deux vases blancs pareils : à GAUCHE le bouquet JAUNE, à DROITE le bouquet ROSE (trois fleurs chacun au début).
   Accroche : Ti Margo prend une fleur rose derrière le muret (main droite), la montre, la met dans le vase des roses.
   Question : il prend une fleur jaune derrière le muret (main gauche) et la tient devant lui, au milieu, loin des deux vases.
   La même lumière pâle sur les deux bouquets au mot « bouquet », puis 12 s de silence, rien ne s'allume.
   Réponse : la fleur s'allume à « jaune » ; le bouquet jaune s'allume au mot « fleurs (jaunes) » ; la fleur entre dans le vase de gauche.
   Ses mains ne passent jamais devant son visage : la droite va au vase de droite, la gauche au vase de gauche.
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit, sans jeu. Pas de crayon (film des couleurs). Rien à lire.
   ============================================================ */
FILMS['couleur-trier']=function(outils){
  const DUR={'00-accroche':7.074,'01-question':9.336,'01b-reponse':7.496,'02-fin':3.484};
  /* constantes lues par le décor : AVANT kitPSv */
  const MUR=1450, VJ=270, VR=810, YBV=1460, YMV=1130;                 /* le haut du muret ; les vases (jaune à gauche, rose à droite) : le pied, la bouche */
  const FL={rose:['#f06595','#a61e4d','#c2255c'],jaune:['#ffd43b','#a67c00','#f59f00']};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tBouquets=m0('bouquets'), tRose0=m0('rose'), tJaune0=m0('jaune');
  const mq=m('01-question'), tToi=mq('toi'), tVoici=mq('voici'), tJauneQ=mq('jaune'), tBouquetQ=mq('bouquet'), tDoigt=mq('doigt');
  const mr=m('01b-reponse'), tJauneR=mr('jaune'), tFleurs=mr('fleurs'), tVase=mr('vasela');
  const mf=m('02-fin'), tBye=mf('bientot');

  /* ---------- le décor : le ciel, la haie, l'herbe derrière le muret ---------- */
  function decor(c){ let g=c.createLinearGradient(0,0,0,900); g.addColorStop(0,'#d0ebff'); g.addColorStop(1,'#eef7ff'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    nuagePS(c,250,330,.8); nuagePS(c,820,520,.65); nuagePS(c,560,180,.5);
    /* la haie, bombée, vert doux */
    c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(0,1920); c.lineTo(0,820); for(let x=0;x<=1080;x+=90) c.quadraticCurveTo(x+45,760+(x%180?20:-10),x+90,820); c.lineTo(1080,1920); c.closePath(); c.fill();
    c.fillStyle='rgba(81,207,102,.35)'; for(const [x,y,rr] of [[90,900,60],[300,1000,70],[540,880,64],[800,980,72],[1000,890,58],[180,1180,66],[920,1200,70]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    g=c.createLinearGradient(0,1300,0,1460); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#69db7c'); c.fillStyle=g; c.fillRect(0,1300,1080,620); }

  /* ---------- une fleur : la tête (hx, hy), le bas de la tige (bx, by) ; l = halo doré, pa = lumière pâle ---------- */
  const RF=78;
  function fleur(c,hx,hy,bx,by,nom,{l=0,pa=0}={}){ const [co,tr,ce]=FL[nom];
    c.save(); c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=15; c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo((hx+bx)/2+(hx-bx)*.15,(hy+by)/2,hx,hy); c.stroke();
    /* une feuille sur la tige */
    const mx=bx+(hx-bx)*.55, my=by+(hy-by)*.55, s=hx>=bx?1:-1; c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(mx+s*30,my,36,15,s*-.6,0,7); c.fill(); c.stroke();
    if(l>0){ lueurPS(c,hx,hy,RF*1.9,RF*1.9,l*.8); haloPS(c,cc=>cc.arc(hx,hy,RF+10,0,7),l,{ep:22}); }
    if(pa>0) haloPS(c,cc=>cc.arc(hx,hy,RF+10,0,7),pa,{pale:true,ep:20});
    c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=4; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.ellipse(hx+Math.cos(a)*RF*.55,hy+Math.sin(a)*RF*.55,RF*.48,RF*.32,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle=ce; c.beginPath(); c.arc(hx,hy,RF*.36,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(hx-7,hy-7,6,0,7); c.fill(); c.restore(); }
  /* les bouquets : [têtes] ; les tiges vont dans la bouche du vase */
  const TETES=vx=>[[vx-110,800],[vx+110,790],[vx,950]];
  const NEUVE=vx=>[vx+2,640];                                  /* la fleur qu'on ajoute : en haut, au milieu */
  const basTige=(vx,hx)=>[vx+(hx-vx)*.2,1190];

  /* ---------- un vase blanc ---------- */
  const cheminVase=vx=>cc=>{ cc.moveTo(vx-84,YMV); cc.quadraticCurveTo(vx-62,YMV+16,vx-64,YMV+36); cc.bezierCurveTo(vx-122,YMV+96,vx-124,YBV-80,vx-80,YBV); cc.lineTo(vx+80,YBV); cc.bezierCurveTo(vx+124,YBV-80,vx+122,YMV+96,vx+64,YMV+36); cc.quadraticCurveTo(vx+62,YMV+16,vx+84,YMV); cc.closePath(); };
  function vase(c,vx,{l=0,pa=0}={}){ ombrePS(c,vx,YBV+4,112,14,.35);
    if(l>0) haloPS(c,cheminVase(vx),l,{ep:26}); if(pa>0) haloPS(c,cheminVase(vx),pa,{pale:true,ep:22});
    c.save(); c.lineJoin='round'; c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); cheminVase(vx)(c); c.fill(); c.stroke();
    c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(vx-110,YMV+170,220,28,14); c.fill();
    c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(vx-62,YMV+160,15,62,.1,0,7); c.fill();
    c.fillStyle='#495057'; c.beginPath(); c.ellipse(vx,YMV+2,76,12,0,0,7); c.fill(); c.restore(); }

  /* ---------- le muret de pierres (devant Ti Margo) ---------- */
  function muret(c){ c.save(); c.fillStyle='#ced4da'; c.fillRect(0,MUR,1080,470);
    c.strokeStyle='#868e96'; c.lineWidth=5; c.lineJoin='round';
    for(let row=0, y=MUR+30; y<1920; y+=92, row++){ for(let x=row%2?-70:0; x<1080; x+=150){ c.fillStyle=(x/150+row)%3<1?'#dee2e6':((x/150+row)%3<2?'#d0d4d8':'#e1ddd6'); c.beginPath(); c.roundRect(x+6,y+6,138,80,16); c.fill(); c.stroke(); } }
    c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(-10,MUR-6,1100,40,14); c.fill(); c.stroke(); c.restore(); }

  /* ---------- les mains de Ti Margo, au pixel ---------- */
  const px3=o=>{ const v=o.g.getWorldPosition(new THREE.Vector3()).project(camera); return [(v.x+1)*540,(1-v.y)*960]; };
  function versV(P,px,py,gauche){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=gauche?-1:1; const M=gauche?P.mg:P.md;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; M.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    if(gauche) P.cg.set(-.31+(P.mg.x+.31)*.5-.16,Math.min(2.1,P.mg.y*.5+.75),.2); else { P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; } }
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];

  /* main droite : la fleur rose ; main gauche : la fleur jaune.  Segments [début, fin, de, à] */
  /* la fleur sort de derrière le muret (DIP → P), on la montre sous le menton ; puis la tige se penche vers le vase (la fleur s'éloigne
     du visage) pendant que la main va à côté du vase (M, hors du vase : on la voit), enfin la main monte au-dessus de la bouche du vase (IN) */
  const DIP_R=[590,1665], P1=[580,1440], M1=[680,1250], IN_R=[VR+2,1105], OUT_R=[700,1380];
  const DIP_L=[490,1665], P2=[530,1440], M2=[400,1250], IN_L=[VJ+2,1105], OUT_L=[380,1380];
  const PENCHE=75*Math.PI/180;
  const tApp1=acc+2.15, tHaut1=acc+2.9, tIns1=acc+3.0, tR1=acc+4.3;      /* la rose */
  const tApp2=q+.6, tHaut2=q+1.35, tIns2=r+3.3, tR2=r+4.6;                /* la jaune */
  const SEGD=[[acc+1.6,tApp1,DIP_R,DIP_R],[tApp1,tHaut1,DIP_R,P1],[tHaut1,tIns1,P1,P1],[tR1,tR1+.45,IN_R,OUT_R]];
  const SEGG=[[q+.15,tApp2,DIP_L,DIP_L],[tApp2,tHaut2,DIP_L,P2],[tHaut2,tIns2,P2,P2],[tR2,tR2+.45,IN_L,OUT_L]];
  /* l'état de la fleur tenue entre tI et tR : la main, l'angle de la tige (0 debout), a = du poing à la tête, b = du poing au bas de la tige */
  function etat(T,P,M,IN,sg,tI,tR){ const t1=tI+.55;
    if(T<t1){ const u=douxE(entreE(T,tI,t1)); return {main:lerp(P,M,u),th:sg*PENCHE*Math.sqrt(u),a:100+45*u,b:0}; }
    const u=entreE(T,t1,tR), ux=douxE(u)**1.6, uy=douxE(Math.min(1,u*1.5)), w=douxE(u);
    return {main:[M[0]+(IN[0]-M[0])*ux,M[1]+(IN[1]-M[1])*uy],th:sg*PENCHE*(1-w),a:145+320*w,b:35*w}; }
  const vise=(S,T)=>{ for(const [t0,t1,A,B] of S) if(T>=t0&&T<t1) return lerp(A,B,douxE(entreE(T,t0,t1))); return null; };
  const viseD=T=>T>=tIns1&&T<tR1?etat(T,P1,M1,IN_R,1,tIns1,tR1).main:vise(SEGD,T);
  const viseG=T=>T>=tIns2&&T<tR2?etat(T,P2,M2,IN_L,-1,tIns2,tR2).main:vise(SEGG,T);
  /* la fleur tenue : la tige passe par le poing (hp) ; elle rejoint sa place dans le bouquet juste avant d'être lâchée */
  function tenue(hp,e,vx,T,tR,tI){ const d=[Math.sin(e.th),-Math.cos(e.th)]; let H=[hp[0]+e.a*d[0],hp[1]+e.a*d[1]], B=[hp[0]-e.b*d[0],hp[1]-e.b*d[1]];
    const [hx,hy]=NEUVE(vx), bx=basTige(vx,hx)[0], by=YMV+10;
    /* en montant dans le bouquet : la tête monte TOUT DROIT derrière les fleurs (de devant le vase jusqu'à sa place en haut), la tige passe par le poing */
    if(tI!==undefined&&T>=tI+.55){ const sg=vx<540?-1:1, H0=[M0(vx)[0]+145*Math.sin(sg*PENCHE),M0(vx)[1]-145*Math.cos(sg*PENCHE)];
      H=lerp(H0,[hx,hy],douxE(entreE(T,tI+.55,tR-.2))); const dx=hp[0]-H[0], dy=hp[1]-H[1], n=Math.hypot(dx,dy)||1; B=[hp[0]+e.b*dx/n,hp[1]+e.b*dy/n]; }
    if(T<tR-.2) return [H,B]; const w=douxE(entreE(T,tR-.2,tR)); return [lerp(H,[hx,hy],w),lerp(B,[bx,by],w)]; }
  const repos0={th:0,a:100,b:0};
  const M0=vx=>vx<540?M2:M1;   /* la main à côté du vase, quand la fleur penche */

  function dessiner(T){ K.debut(); const R=T>=r;
    if(T<acc+3.5) ceinturePS(fond,860,300,.6);
    const hD=px3(mainD), hG=px3(mainG);
    /* les lumières */
    const lAcc=luPS(T,tBouquets-.15,tBouquets+1.2,.4)*.6;
    const lRose=Math.max(lAcc,luPS(T,tRose0-.15,tJaune0-.35));
    const lJaune=Math.max(lAcc,luPS(T,tJaune0-.15,tJaune0+1.4),R?luPS(T,tFleurs-.25):0);
    const pq=R?0:luPS(T,tBouquetQ-.2,tDoigt+1.1)*.55;
    const lTenue=Math.max(luPS(T,tJauneQ-.15,tJauneQ+1.3),R?luPS(T,tJauneR-.15,tFleurs-.3):0);
    /* les bouquets */
    lueurPS(dev,VJ,800,260,280,lJaune*.7); lueurPS(dev,VR,800,260,280,lRose*.7);
    const rangee=(vx,nom,l,pa,avec)=>{ const tt=[...TETES(vx)]; if(avec) tt.unshift(NEUVE(vx)); for(const [hx,hy] of tt){ const [bx,by]=basTige(vx,hx); fleur(dev,hx,hy,bx,by,nom,{l:l*.8,pa}); } };
    rangee(VJ,'jaune',lJaune,pq,T>=tR2); rangee(VR,'rose',lRose,pq,T>=tR1);
    /* les fleurs tenues (devant le muret quand la main est haute ; derrière quand elle plonge) */
    const rose=()=>{ const [H,B]=tenue(hD,T>=tIns1?etat(T,P1,M1,IN_R,1,tIns1,tR1):repos0,VR,T,tR1,tIns1); fleur(dev,...H,...B,'rose',{l:luPS(T,tRose0-.15,tJaune0-.35)*.8}); };
    const jaune=()=>{ const [H,B]=tenue(hG,T>=tIns2?etat(T,P2,M2,IN_L,-1,tIns2,tR2):repos0,VJ,T,tR2,tIns2); fleur(dev,...H,...B,'jaune',{l:lTenue}); };
    /* en montant de derrière le muret : avant le muret (il la cache) ; ensuite devant tout */
    if(T>=tApp1&&T<tHaut1) rose(); if(T>=tApp2&&T<tHaut2) jaune();
    muret(dev);
    vase(dev,VJ,{l:R?luPS(T,tFleurs-.25)*.9:0,pa:pq}); vase(dev,VR,{pa:pq});
    if(T>=tHaut1&&T<tR1) rose(); if(T>=tHaut2&&T<tR2) jaune();
    /* quand la fleur tenue monte dans son bouquet, elle passe DERRIÈRE les fleurs déjà là : on repeint leurs têtes et le haut
       de leurs tiges (au-dessus de la bouche du vase) par-dessus elle — elle ne couvre ni ne barre aucune fleur */
    const devant=(vx,nom)=>{ dev.save(); dev.beginPath(); dev.rect(0,0,1080,YMV-12); dev.clip();
      for(const [hx,hy] of TETES(vx)){ const [bx,by]=basTige(vx,hx); fleur(dev,hx,hy,bx,by,nom); } dev.restore(); };
    if(T>=tIns1+.3&&T<tR1) devant(VR,'rose'); if(T>=tIns2+.3&&T<tR2) devant(VJ,'jaune');
    K.nuit(T); }

  miniPSv(q-.5,'Un bouquet <span style="color:#d6336c">rose</span>,<br>un bouquet <span style="color:#e8a400">jaune</span> !',{y:230,fs:76,x:90,w:900});
  const f=K.film({ titre:'Les deux bouquets', cuts:[],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); scene.sansCrayon=true; scene.taille=1; scene.y=0; dessiner(T);
      const gl=window.MINI?0:douxE(entreE(T,tBye-.9,tBye-.2));
      /* (23/12) pendant les deux mises en vase, il glisse de 45 px à l'opposé du vase : le poing qui tient la tige reste à plus de 40 px de sa tête */
      const gI=k=>window.MINI?0:douxE(entreE(T,k[0]-.35,k[0]))*(1-douxE(entreE(T,k[1],k[1]+.4)));
      placerV(540-60*gl-45*gI([tIns1,tR1])+45*gI([tIns2,tR2]),.15);   /* au revoir : 60 px vers la gauche (la main qui salue reste loin de sa tête) */
      /* au repos, les deux mains derrière le muret (la droite ne va jamais vers un vase pendant la question) */
      const repos=()=>{ P.md.set(.42,1.2,.32); P.cd.set(.56,1.72,.1); P.gesteD='ouverte'; P.mg.set(-.42,1.2,.32); P.cg.set(-.56,1.72,.1); };
      const salut=(t,d)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(.46,1.62+.22*e,.62); P.cd.set(.62,1.5,.2); P.tetZ=0; P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; };
      g.ouvre(); repos();
      if(window.MINI){ P.tetZ=-.1; return; }
      if(T<acc+1.4) salut(T-acc,1.4);
      else if(T<q){ P.tetY=.15; }
      else if(T<r){ if(T>=K.fin('01-question')){ P.tetZ=-.13; P.paupiere=-1.1; } }
      else if(T<fin){ if(T>=tR2) P.tetZ=-.1; }
      else if(T>=tBye-.2){ /* au revoir (salut LOCAL) : la main monte au-dessus du col du vase rose, à plus de 40 px de la tête (il a glissé de 60 px à gauche, museau tourné à gauche), avant les tiges roses */
        const t=T-tBye+.2, e=lisse(t*4)*lisse((3.4-t)*4); P.tetZ=0; P.tetY=-.18; versV(P,630+50*e,1500-410*e,false); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.24*e; }
      const d=viseD(T); if(d) versV(P,d[0],d[1],false);
      const gg=viseG(T); if(gg) versV(P,gg[0],gg[1],true); } });
  f.question.rebours=12; return f;
};
