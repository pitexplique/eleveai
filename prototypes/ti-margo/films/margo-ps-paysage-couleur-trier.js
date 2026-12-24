/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 29 : « Les caisses de couleur » (micro ps_couleur_trier), 23/12/2026.
   Script : manim/SCRIPTS-ti-margo-maternelle-complements.md (§29, paysage). Je range ensemble tout ce qui a la même couleur.
   Aucun nombre dit ni montré, rien à lire. Pas de crayon pour Ti Margo (film des couleurs).
   La chambre : mur lilas, fenêtre, étagère et ourson, parquet. Devant (toile de devant), deux GRANDES caisses posées par terre :
   la ROUGE à gauche, la BLEUE à droite (Ti Margo passe DERRIÈRE elles : elles cachent ses jambes). Par terre, au fond, trois cubes :
   un rouge entre les caisses, un bleu et un rouge à droite de la caisse bleue.
   Les cubes : Ti Margo les prend dans sa main (le haut du cube touche son poing), les porte, les lâche juste au-dessus de la caisse :
   ils tombent DEDANS, sur les autres cubes de la même couleur. Il ne porte rien en marchant vers la droite, sauf le dernier cube rouge
   et la voiture (de trois quarts, la main à côté de lui).
   Quand il prend un cube, il se tourne un peu vers la droite : sa queue passe derrière lui (elle ne couvre pas les cubes du fond).
   Chaque couleur s'allume à son mot (les cubes, puis la caisse).
   Question (nouveau plan) : à GAUCHE une caisse verte, à DROITE une jaune (la bonne), déjà pleines de cubes de leur couleur ;
   Ti Margo tient une petite voiture jaune, à gauche, loin des deux caisses. La même lumière pâle sur les deux au mot « caisse »,
   puis 12 s de silence, rien ne s'allume. Réponse : la voiture s'allume à « jaune » ; Ti Margo la porte jusqu'à la caisse jaune,
   qui s'allume au mot « caisse (jaune) » ; il la pose sur les cubes jaunes. « La même couleur » : la voiture et les cubes jaunes s'allument.
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit, sans jeu.
   ============================================================ */
FILMS['couleur-trier']=function(outils){
  const DUR={'00-accroche':9.998,'01-ranger':12.627,'02-pareil':8.506,'03-question':10.118,'03b-reponse':11.484,'04-fin':3.484};
  /* constantes lues par le décor : AVANT kitPS */
  const XH=250;                                                     /* Ti Margo, chez lui (à gauche) */
  const YB=690, YF=760, YBAS=1062, LB=172, LF=195;                  /* la caisse : bord du fond, bord de devant, le bas ; demi-largeurs */
  const RX=790, BX=1390, BX1=BX-75, RXQ=870;   /* RXQ : la caisse verte de la question, un peu à droite (la voiture tenue reste à plus de 80 px d'elle) */   /* BX1 : la caisse bleue du début, un peu plus à gauche (la queue reste dans l'image quand il se retourne) */                                            /* les deux caisses (rouge puis verte à gauche ; bleue puis jaune à droite) */
  const CS=96, CT=18, CD=14;                                        /* le cube : la face, le dessus, le décalage du dessus */
  const COUL={rouge:['#e03131','#8f1717','#ff6b6b','#b72323'],bleu:['#1c7ed6','#0b3f75','#4dabf7','#1662ad'],
    vert:['#2f9e44','#14501f','#69db7c','#237a35'],jaune:['#ffd43b','#9c7600','#ffec99','#f0b400']};
  const CAI={rouge:['#f03e3e','#8f1717','#7d1414'],bleu:['#228be6','#0b3f75','#0c3a66'],vert:['#37b24d','#14501f','#174f24'],jaune:['#fcc419','#9c7600','#a07a00']};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,ran,par,q,r,fin]=K.t;
  const m0=m('00-accroche'), tRanger0=m0('ranger'), tCubes0=m0('cubes'), tRouges0=m0('rouges'), tCaisse0=m0('caisse'), tRouge0=m0('rouge'), tCubes0b=m0('cubes',2), tBleus0=m0('bleus'), tBleue0=m0('bleue');
  const m1=m('01-ranger'), tRouge1=m1('rouge'), tCaisse1=m1('caisse'), tBleu1=m1('bleu'), tCaisse1b=m1('caisse',2), tCelui=m1('celuici'), tRouge1c=m1('rouge',3), tRouges1=m1('rouges');
  const m2=m('02-pareil'), tCaisse2=m2('caisse'), tRouge2b=m2('rouge',2), tCaisse2b=m2('caisse',2), tBleu2=m2('bleu'), tRange2=m2('range');
  const mq=m('03-question'), tToi=mq('toi'), tVoici=mq('voici'), tJauneQ=mq('jaune'), tCaisseQ=mq('caisse'), tDoigt=mq('doigt');
  const mr=m('03b-reponse'), tCest=r+.1, tJauneR=mr('jaune'), tCaisseR=mr('caisse'), tCubeR=mr('cube'), tMeme=mr('meme');
  const mf=m('04-fin'), tBye=mf('bientot');

  /* ---------- le décor : la chambre ---------- */
  function decor(c){ let g=c.createLinearGradient(0,0,0,790); g.addColorStop(0,'#f3effb'); g.addColorStop(1,'#e5dcf4'); c.fillStyle=g; c.fillRect(0,0,1920,790);
    c.fillStyle='rgba(255,255,255,.6)'; for(let x=40;x<1920;x+=150) for(let y=60;y<740;y+=150){ c.beginPath(); c.arc(x+(y%300?75:0),y,9,0,7); c.fill(); }
    /* la fenêtre, le ciel du matin, les rideaux lilas */
    c.fillStyle='#d0ebff'; c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.beginPath(); c.roundRect(660,90,400,300,16); c.fill(); c.stroke();
    nuagePS(c,780,200,.55); nuagePS(c,950,300,.42);
    c.strokeStyle='#f8f9fa'; c.lineWidth=12; c.beginPath(); c.moveTo(860,90); c.lineTo(860,390); c.moveTo(660,240); c.lineTo(1060,240); c.stroke();
    c.fillStyle='#b197fc'; c.beginPath(); c.roundRect(616,76,62,346,12); c.fill(); c.beginPath(); c.roundRect(1042,76,62,346,12); c.fill();
    /* l'étagère et l'ourson */
    c.fillStyle='#c98a4b'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(1330,352,330,20,6); c.fill(); c.stroke();
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; for(const [x,y,rr] of [[1440,300,46],[1408,256,18],[1472,256,18],[1440,246,34]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#343a40'; for(const x of [1429,1451]){ c.beginPath(); c.arc(x,240,4.5,0,7); c.fill(); } c.beginPath(); c.arc(1440,254,5,0,7); c.fill();
    c.fillStyle='#e9d8fd'; c.strokeStyle='#9775fa'; c.lineWidth=5; c.beginPath(); c.roundRect(1540,262,80,90,10); c.fill(); c.stroke();
    /* la plinthe, le parquet */
    c.fillStyle='#f8f9fa'; c.fillRect(0,776,1920,16);
    g=c.createLinearGradient(0,792,0,1080); g.addColorStop(0,'#e0bf94'); g.addColorStop(1,'#c99a6b'); c.fillStyle=g; c.fillRect(0,792,1920,288);
    c.strokeStyle='rgba(120,75,30,.22)'; c.lineWidth=4; for(let y=836;y<1080;y+=48){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } }

  /* ---------- un cube en bois peint : x le milieu de la face, top le haut du dessus ; l = halo doré, pa = lumière pâle ---------- */
  const cheminCube=(x,top)=>cc=>{ const x0=x-CS/2; cc.moveTo(x0,top+CT); cc.lineTo(x0+CD,top); cc.lineTo(x0+CS+CD,top); cc.lineTo(x0+CS+CD,top+CS); cc.lineTo(x0+CS,top+CT+CS); cc.lineTo(x0,top+CT+CS); cc.closePath(); };
  function cube(c,x,top,nom,{l=0,pa=0,sol=false}={}){ const [co,tr,cl,sd]=COUL[nom], x0=x-CS/2;
    if(sol) ombrePS(c,x+6,top+CT+CS,62,10,.3);
    if(l>0){ lueurPS(c,x+7,top+(CT+CS)/2,92,92,l*.8); haloPS(c,cheminCube(x,top),l,{ep:22}); }
    if(pa>0) haloPS(c,cheminCube(x,top),pa,{pale:true,ep:20});
    c.save(); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle=tr;
    c.fillStyle=sd; c.beginPath(); c.moveTo(x0+CS,top+CT); c.lineTo(x0+CS+CD,top); c.lineTo(x0+CS+CD,top+CS); c.lineTo(x0+CS,top+CT+CS); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=cl; c.beginPath(); c.moveTo(x0,top+CT); c.lineTo(x0+CD,top); c.lineTo(x0+CS+CD,top); c.lineTo(x0+CS,top+CT); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=co; c.beginPath(); c.roundRect(x0,top+CT,CS,CS,6); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=6; c.beginPath(); c.roundRect(x0+16,top+CT+16,CS-32,CS-32,10); c.stroke(); c.restore(); }

  /* ---------- la petite voiture jaune : x le milieu, top le haut du toit ---------- */
  const VW=212;
  const cheminVoit=(x,top)=>cc=>{ const x0=x-VW/2; cc.moveTo(x0+48,top+38); cc.lineTo(x0+72,top); cc.lineTo(x0+146,top); cc.lineTo(x0+172,top+38); cc.lineTo(x0+VW,top+46); cc.lineTo(x0+VW,top+88); cc.lineTo(x0,top+88); cc.lineTo(x0,top+46); cc.closePath(); };
  function voiture(c,x,top,{l=0,pa=0}={}){ const x0=x-VW/2;
    if(l>0){ lueurPS(c,x,top+60,150,96,l*.8); haloPS(c,cheminVoit(x,top),l,{ep:24}); }
    if(pa>0) haloPS(c,cheminVoit(x,top),pa,{pale:true,ep:22});
    c.save(); c.lineJoin='round'; c.strokeStyle='#8a6400'; c.lineWidth=6;
    c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x0+48,top+40); c.lineTo(x0+72,top); c.lineTo(x0+146,top); c.lineTo(x0+172,top+40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.strokeStyle='#8a6400'; c.lineWidth=4; c.beginPath(); c.moveTo(x0+64,top+36); c.lineTo(x0+80,top+10); c.lineTo(x0+104,top+10); c.lineTo(x0+104,top+36); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x0+116,top+36); c.lineTo(x0+116,top+10); c.lineTo(x0+140,top+10); c.lineTo(x0+156,top+36); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.strokeStyle='#8a6400'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,top+36,VW,52,20); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.roundRect(x0+20,top+46,VW-60,10,5); c.fill();
    c.fillStyle='#fff3bf'; c.strokeStyle='#8a6400'; c.lineWidth=3; c.beginPath(); c.arc(x0+VW-14,top+60,8,0,7); c.fill(); c.stroke();
    for(const dx of [50,162]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x0+dx,top+88,24,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x0+dx,top+88,10,0,7); c.fill(); }
    c.restore(); }

  /* ---------- une grande caisse : le dedans (fond), puis ce qu'il y a dedans, puis le devant ---------- */
  const cheminCaisse=cx=>cc=>{ cc.moveTo(cx-LB,YB); cc.lineTo(cx+LB,YB); cc.lineTo(cx+LF,YF); cc.lineTo(cx+LF,YBAS); cc.lineTo(cx-LF,YBAS); cc.lineTo(cx-LF,YF); cc.closePath(); };
  function caisseFond(c,cx,nom,{l=0,pa=0}={}){ const [co,tr,de]=CAI[nom];
    ombrePS(c,cx,YBAS-2,LF*1.12,22,.35);
    if(l>0){ lueurPS(c,cx,(YB+YBAS)/2,LF*1.45,250,l*.7); haloPS(c,cheminCaisse(cx),l,{ep:30}); }
    if(pa>0) haloPS(c,cheminCaisse(cx),pa,{pale:true,ep:26});
    c.save(); c.lineJoin='round'; c.fillStyle=de; c.strokeStyle=tr; c.lineWidth=6; c.beginPath(); c.moveTo(cx-LB,YB); c.lineTo(cx+LB,YB); c.lineTo(cx+LF,YF); c.lineTo(cx-LF,YF); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function caisseDevant(c,cx,nom){ const [co,tr]=CAI[nom]; c.save(); c.lineJoin='round'; c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=7;
    c.beginPath(); c.roundRect(cx-LF,YF,2*LF,YBAS-YF,12); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.roundRect(cx-LF+10,YF+9,2*LF-20,16,8); c.fill();
    c.fillStyle=tr; c.beginPath(); c.roundRect(cx-70,YF+46,140,34,17); c.fill();
    c.strokeStyle='rgba(0,0,0,.16)'; c.lineWidth=7; c.lineCap='round'; for(const dx of [-130,-65,0,65,130]){ c.beginPath(); c.moveTo(cx+dx,YF+112); c.lineTo(cx+dx,YBAS-28); c.stroke(); } c.restore(); }
  const pre=cx=>[[cx-108,676],[cx+100,668]];                                /* les cubes déjà rangés */

  /* ---------- la main droite de Ti Margo ---------- */
  const mainPx=()=>{ const v=mainD.g.getWorldPosition(new THREE.Vector3()).project(camera); return [(v.x+1)*960,(1-v.y)*540]; };
  function vers(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(8.4-z)/8.4; mx=((X_PS(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((2.265+(540-py)/PPU_PS*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.tetY=.3; P.regY=.3; }
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const ATT=6, PRE=540, VSOUS=60, VDX=128, VDXM=22;   /* VDX : le poing tient le bout arrière de la voiture ; VDXM : en marchant, la voiture 22 px plus loin du poing (on voit le poing) */                                              /* le haut de l'objet tenu sous le poing ; la main au-dessus d'une caisse, avant de descendre */

  /* ---------- les trois cubes à ranger : F = par terre, S = dans la caisse ; tg = il le prend, tr = il le lâche ---------- */
  const F1=[1055,702], F2=[1580,702], F3=[1740,702];   /* (24/12) 60 px plus à gauche avec le demi-tour */   /* le 2e cube rouge, loin à droite : la queue ne le cache pas quand il se retourne */
  const S1=[RX-2,662], S2=[BX1-2,662], S3=[RX+52,654];
  const up=(p,y)=>[p[0],y], h=p=>[p[0],p[1]-ATT], bas=p=>[p[0],p[1]-ATT-10];   /* bas : le cube lâché 10 px au-dessus de sa place */
  const tg1=ran-.33, tr1=ran+1.45, tg2=ran+4.25, tr2=ran+5.78, tg3=ran+7.95, tr3=ran+11.45;
  /* la marche : [début, fin, x départ, x arrivée, orientation] */
  const MARCHE=[[acc+9.35,ran-.75,XH,875,1.25],[ran+.3,ran+1.0,875,643,-1.25],[ran+1.72,ran+3.9,643,1420,1.25],[ran+4.65,ran+5.3,1420,1167,-1.25],
    [ran+6.0,ran+7.05,1167,1580,1.25],[ran+8.55,ran+11.0,1580,672,-1.25],[ran+11.9,ran+13.3,672,XH,-1.25],[r+2.5,r+5.4,XH,1240,.5]];
  /* la main : [début, fin, point de départ, point d'arrivée] (hors de ces moments, le geste de Ti Margo décide) */
  const L1=up(F1,620), L2=up(F2,620), L3=up(F3,610), H0=[366,570], HUP=[372,540], CH=[BX-VDX,615], CS_=[BX-VDX,641];   /* la voiture : le poing tient l'ARRIÈRE de la voiture, à mi-hauteur (VDX, VSOUS) */
  const SEG=[
    [ran-.72,ran-.38,h(F1),h(F1)],[ran-.38,ran+.1,h(F1),L1],[ran+.1,ran+.3,L1,L1],
    [ran+1.0,ran+1.12,up(S1,PRE),up(S1,PRE)],[ran+1.12,tr1,up(S1,PRE),bas(S1)],[tr1,ran+1.72,bas(S1),up(S1,PRE)],
    [ran+3.9,ran+4.2,h(F2),h(F2)],[ran+4.2,ran+4.6,h(F2),L2],[ran+4.6,ran+4.65,L2,L2],
    [ran+5.3,ran+5.42,up(S2,PRE),up(S2,PRE)],[ran+5.42,tr2,up(S2,PRE),bas(S2)],[tr2,ran+6.0,bas(S2),up(S2,PRE)],
    [ran+7.05,ran+7.9,h(F3),h(F3)],[ran+7.9,ran+8.35,h(F3),L3],[ran+8.35,ran+8.55,L3,[F3[0]-36,L3[1]+5]],   /* (24/12) la main glisse vers la poitrine pendant qu'il se retourne : plus de saut du cube au 1er pas */
    [ran+11.0,ran+11.1,up(S3,PRE),up(S3,PRE)],[ran+11.1,tr3,up(S3,PRE),bas(S3)],[tr3,ran+11.75,bas(S3),up(S3,PRE)],
    [q,tVoici-.1,H0,H0],[tVoici-.1,tVoici+.35,H0,HUP],[tVoici+.35,tJauneQ+.8,HUP,HUP],[tJauneQ+.8,tJauneQ+1.3,HUP,H0],[tJauneQ+1.3,r+2.1,H0,H0],
    [r+2.1,r+2.4,H0,HUP],[r+2.4,r+2.5,HUP,HUP],
    [r+5.4,r+5.55,CH,CH],[r+5.55,r+5.95,CH,CS_],[r+5.95,r+6.0,CS_,CS_],[r+6.0,r+6.3,CS_,CH]];
  const trV=r+6.0;
  /* les moments où l'objet tenu descend dans SA caisse : il passe devant ce qu'il y a dedans */
  const DESCEND=[[ran+1.12,tr1],[ran+5.42,tr2],[ran+11.1,tr3],[r+5.55,trV]];
  /* il se tourne un peu vers la droite pour prendre un cube (sa queue passe derrière lui) */
  const PRISE=[[ran-.72,ran+.3],[ran+3.9,ran+4.65],[ran+7.05,ran+8.55],[ran+1.0,tr1+.25],[ran+5.3,tr2+.25],[ran+11.0,tr3+.3],[r+5.4,r+6.3]];

  function vise(T){ for(const [t0,t1,A,B] of SEG) if(T>=t0&&T<t1) return lerp(A,B,douxE(entreE(T,t0,t1))); return null; }
  function ouEst(T){ let x=XH;   /* → [x, il marche ?, orientation] */
    for(const [t0,t1,x0,x1,o] of MARCHE){ if(T>=t0&&T<t1) return [x0+(x1-x0)*entreE(T,t0,t1),true,o]; if(T>=t1) x=x1; }
    let o=.2; for(const [t0,t1] of PRISE) o=Math.max(o,.2+.6*douxE(entreE(T,t0-.3,t0))*(1-douxE(entreE(T,t1-.05,t1+.25))));
    /* il se tourne en douceur : au sortir d'une marche, et juste avant d'en commencer une */
    for(const [t0,t1,,,w] of MARCHE){ if(T>=t1&&T<t1+.35) o=w+(o-w)*douxE(entreE(T,t1,t1+.35)); if(T>=t0-.3&&T<t0) o=o+(w-o)*douxE(entreE(T,t0-.3,t0)); }
    return [x,false,o]; }
  /* où est un objet : par terre (sol), dans la main (main), dans la caisse (range) */
  function ou(F,S,tg,tr,T,hp){ if(F&&T<tg-.12) return [F,'sol'];
    const A=[hp[0],hp[1]+ATT];
    if(F&&T<tg+.12) return [lerp(F,A,douxE(entreE(T,tg-.12,tg+.12))),'main'];
    if(T<tr) return [A,'main'];
    if(T<tr+.2){ const u=entreE(T,tr,tr+.2), B=[S[0],S[1]-10]; return [lerp(B,S,u*u),'main']; }   /* il tombe dans la caisse */
    return [S,'range']; }

  function dessiner(T){ K.debut(); const hp=mainPx(), Q=T>=q, R=T>=r;
    if(!Q){
      if(T<acc+3.5) ceinturePS(fond,1790,120,.6);
      /* les lumières des couleurs, à leur mot */
      const lCubR=Math.max(luPS(T,tRouges0-.15,tCaisse0-.3),T>=par?luPS(T,tRouge2b-.15,tCaisse2b-.35):0);
      const lCubB=Math.max(luPS(T,tBleus0-.15,tBleue0-.1),T>=par?luPS(T,tBleu2-.15,tRange2-.4):0);
      const lCaiR=Math.max(luPS(T,tRouge0-.2,tCubes0b-.4),luPS(T,tCaisse1-.15,tCaisse1+1.1),luPS(T,tRouges1-.1,tRouges1+1.2),T>=par?luPS(T,tCaisse2-.15,tCaisse2b-.4):0,luPS(T,tRange2-.25,tRange2+1.4));
      const lCaiB=Math.max(luPS(T,tBleue0-.2,tBleue0+1.4),luPS(T,tCaisse1b-.15,tCaisse1b+1.1),T>=par?luPS(T,tCaisse2b-.15,tRange2-.4):0,luPS(T,tRange2-.25,tRange2+1.4));
      const l1=luPS(T,tRouge1-.15,tr1+.3), l2=luPS(T,tBleu1-.15,tr2+.3), p3=luPS(T,tCelui-.15,tRouge1c-.2), l3=luPS(T,tRouge1c-.15,tr3+.4);
      const objs=[[F1,S1,tg1,tr1,'rouge',Math.max(l1,lCubR)],[F2,S2,tg2,tr2,'bleu',Math.max(l2,lCubB)],[F3,S3,tg3,tr3,'rouge',Math.max(l3,lCubR),p3]].map(([F,S,tg,tr,nom,l,pa=0])=>{ const [p,e]=ou(F,S,tg,tr,T,hp); return {p,e,nom,l,pa,tr}; });
      /* par terre (derrière Ti Margo) */
      for(const o of objs) if(o.e==='sol') cube(fond,o.p[0],o.p[1],o.nom,{l:o.l,pa:o.pa,sol:true});
      const descend=o=>DESCEND.some(([a,b])=>T>=a&&T<b+.2&&Math.abs(b-o.tr)<.01);
      /* dans la main, derrière les caisses (Ti Margo est derrière elles) */
      for(const o of objs) if(o.e==='main'&&!descend(o)) cube(dev,o.p[0],o.p[1],o.nom,{l:o.l,pa:o.pa});
      caisseFond(dev,RX,'rouge',{l:lCaiR}); caisseFond(dev,BX1,'bleu',{l:lCaiB});
      for(const p of pre(RX)) cube(dev,...p,'rouge',{l:lCubR}); for(const p of pre(BX1)) cube(dev,...p,'bleu',{l:lCubB});
      for(const o of objs) if(o.e==='range') cube(dev,o.p[0],o.p[1],o.nom,{l:o.nom==='rouge'?lCubR:lCubB});
      for(const o of objs) if(o.e==='main'&&descend(o)) cube(dev,o.p[0],o.p[1],o.nom,{l:o.l,pa:o.pa});
      caisseDevant(dev,RX,'rouge'); caisseDevant(dev,BX1,'bleu'); }
    else {
      /* la question : la verte à gauche, la jaune à droite ; la même lumière pâle au mot « caisse », puis rien pendant le silence */
      const pq=R?0:luPS(T,tCaisseQ-.2,tDoigt+1.1)*.55;
      const lJ=R?luPS(T,tCaisseR-.25):0, lCubJ=R?luPS(T,tMeme-.15):0, pCubJ=R?luPS(T,tCubeR-.2,tMeme-.3)*.8:0;
      const lV=Math.max(luPS(T,tJauneQ-.15,tJauneQ+1.3),R?luPS(T,tJauneR-.15,tJauneR+1.5):0,lCubJ);
      const wk=R?douxE(entreE(T,r+2.5,r+2.8))*(1-douxE(entreE(T,r+5.1,r+5.4))):0;
      const [p,e]=ou(null,[BX,585],0,trV,T,[hp[0]+VDX+VDXM*wk,hp[1]-VSOUS-ATT]);
      const desc=R&&T>=r+5.55;
      if(e==='main'&&!desc) voiture(dev,p[0],p[1],{l:lV});
      caisseFond(dev,RXQ,'vert',{pa:pq}); caisseFond(dev,BX,'jaune',{pa:pq,l:lJ});
      for(const c of [...pre(RXQ),[RXQ-2,662]]) cube(dev,...c,'vert');
      for(const c of [...pre(BX),[BX-2,662]]) cube(dev,...c,'jaune',{l:lCubJ,pa:pCubJ});
      if(e!=='main'||desc) voiture(dev,p[0],p[1],{l:lV});
      caisseDevant(dev,RXQ,'vert'); caisseDevant(dev,BX,'jaune'); }
    K.nuit(T); }

  miniPS(q-.6,'<span style="color:#e03131">Rouge</span> avec <span style="color:#e03131">rouge</span>,<br><span style="color:#1c7ed6">bleu</span> avec <span style="color:#1c7ed6">bleu</span> !',{x:430,w:900,y:36,fs:80});
  const f=K.film({ titre:'Les caisses de couleur', cuts:[q],
    jouer(P,T,cam){ const g=gestesPS(P,T);
      /* salut LOCAL (le salut commun met la main trop près de la tête) : main bien à droite de la tête, levée moins haut (loin de l'étagère) */
      const salutL=(t,d)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.33,2.2+.40*e,.28); P.cd.set(.98,1.9,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; }; camPS(cam); scene.sansCrayon=true; dessiner(T);
      const [x,va,o]=window.MINI?[XH,false,.2]:ouEst(T); scene.x=X_PS(x); scene.y=0; scene.taille=1; scene.ry=o;
      const queueL=()=>{ /* quand il se retourne près des cubes de droite, la queue s'enroule encore plus (elle ne passe ni sur le cube du fond ni derrière le cube tenu) */
        const bosse=(a,b)=>douxE(entreE(T,a,a+.3))*(1-douxE(entreE(T,b-.35,b)));
        P.qEnroule=1.25+.4*Math.max(bosse(ran+4.0,ran+5.5),bosse(ran+6.5,ran+9.7)); if(T>=q) P.qSway=-1.8;
        else { const w=douxE(entreE(T,ran+7.4,ran+8.2))*(1-douxE(entreE(T,ran+9.4,ran+9.9))); if(w>0) P.qSway+=(-1.8-P.qSway)*w;
          const w2=douxE(entreE(T,ran+8.1,ran+8.3))*(1-douxE(entreE(T,ran+8.6,ran+8.8))); if(w2>0) P.qEnroule+=(1.9-P.qEnroule)*w2; } };   /* (24/12) au demi-tour (ran+8,2-8,7) : demi-tour à 1580 (au lieu de 1640) et queue plus enroulée, la boucle ne sort plus par le bord droit */   /* (23/12) la boucle de la queue rentre vers lui avant le demi-tour au 2e cube rouge : elle reste dans l'image */   /* (23/12) enroulée dès l arrivée au 2e cube rouge : la boucle ne sort plus par le bord droit quand il se retourne */   /* la queue plus enroulée (plus petite), rentrée vers lui pendant la question : loin de la voiture et du cube du fond */
      queueL();
      if(va){ marcher(T,P); queueL();
        /* il porte : la main FIXE (pas de balancement), devant la poitrine, assez haut pour passer au-dessus des caisses, bien sous le museau */
        if([[tg1,tr1],[tg2,tr2],[tg3,tr3],[q,trV]].some(([a,b])=>T>=a&&T<b)){ P.md.set(.4,2.3,.15); P.cd.set(.62,1.85,.05); P.gesteD='poing'; }
        if(T>=q&&T<trV&&va){ P.md.y=2.07; P.cd.set(.6,1.55,.08); }   /* le poing tient l'arrière de la voiture : toit à plus de 60 px sous le menton, poing visible au-dessus des caisses */
        return; }
      if(window.MINI){ g.fier(); P.qEnroule=1.75; return; }   /* (24/12) miniature : boucle de la queue plus petite, loin de la caisse rouge */
      if(T<acc+1.6) salutL(T-acc,1.6);
      else if(T<ran) (T>=tCubes0-.3&&T<tCaisse0+.9)||(T>=tCubes0b-.3&&T<tBleue0+.7)?g.montre():g.ouvre();
      else if(T<par) g.regarde();
      else if(T<q) T>=tRange2-.3?g.fier():(T>=tCaisse2-.3?g.montre():g.ouvre());
      else if(T<r) T<K.fin('03-question')?(T<tToi+.6?g.ouvre():g.regarde()):(g.regarde(),P.tetZ=-.13,P.paupiere=-1.1);
      else if(T<fin) T<r+6.3?g.regarde():(T>=tMeme-.3?g.fier():g.montre());
      else { scene.ry=o-.35*douxE(entreE(T,tBye-.9,tBye-.2));   /* pour dire au revoir, il tourne un peu le museau vers la gauche : la main qui salue reste loin de sa joue */
        if(T<tBye-.2) g.fier(); else salutL(T-tBye+.2,3.4); }
      const v=vise(T); if(v){ vers(P,v[0],v[1]); P.gesteD='poing'; } } });
  f.question.rebours=12; return f;
};
