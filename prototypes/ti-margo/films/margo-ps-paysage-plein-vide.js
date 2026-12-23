/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 30 : « Mon verre de jus » (micro ps_contenance_plein_vide), 23/12/2026.
   Script : manim/SCRIPTS-ti-margo-maternelle-complements.md (§30, paysage). Plein : ça monte jusqu'en haut ; vide : il n'y a rien dedans.
   Aucun nombre dit ni montré, rien à lire. Pas de crayon pour Ti Margo.
   La cuisine : mur de carreaux bleus (le lait blanc et le verre se lisent dessus), une fenêtre au soleil, un plan de travail au fond
   (derrière Ti Margo) où attend la bouteille de jus, une table à nappe jaune DEVANT lui (elle cache ses jambes).
   Les objets tenus sont peints DERRIÈRE Ti Margo (toile du fond) : son poing passe devant eux, son museau devant le bord du verre.
   00 : à côté du verre vide, il s'évente (la main loin de la tête), prend le verre, le soulève un peu (vide), le repose.
   01 : il va au plan de travail, prend la bouteille, la penche AU-DESSUS du verre (elle reste à gauche du verre, plus haut que
        son bord, loin du museau) ; le jus coule, il monte surtout au mot « ça monte », jusqu'en haut (jamais au-delà) ; la bouteille
        retourne sur le plan de travail.
   02 : il revient au verre, le porte à la bouche : le bord du verre touche le bout du museau, le verre penche et le jus descend
        jusqu'à disparaître ; il repose le verre vide.
   Question (nouveau plan) : deux GRANDS verres de lait pareils, à GAUCHE le vide, à DROITE le plein (la bonne) ; la même lumière
   pâle sur les deux au mot « verres », puis 12 s de silence, rien ne s'allume. Réponse : le verre plein s'allume au mot « verre-là »,
   de petites étoiles brillent au bord à « haut » ; « l'autre » : lumière pâle sur le vide. Le halo est sous le lait (le lait reste blanc).
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit, sans jeu.
   ============================================================ */
FILMS['plein-vide']=function(outils){
  const DUR={'00-accroche':8.766,'01-remplir':10.971,'02-boire':8.478,'03-question':8.198,'03b-reponse':10.601,'04-fin':3.484};
  /* constantes lues par le décor : AVANT kitPS */
  const YT=860, YB=YT-8;                                   /* le bord de la table ; le pied des objets posés dessus */
  const GX=940, GW=170, GB=140, GH=210, GE=22;             /* le verre de jus : milieu, largeur en haut, en bas, hauteur, fond épais */
  const QX=[960,1560], QW=260, QB=214, QH=370, QE=30;      /* la question : vide à gauche, plein à droite */
  const PT={x0:60,x1:760,y:700};                           /* le plan de travail du fond */
  const BX=680;                                            /* la bouteille sur le plan de travail (milieu) */
  const XB=660, XM=445, XQ=340;                            /* Ti Margo : près du verre ; près de la bouteille ; pendant la question */
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,rem,boi,q,r,fin]=K.t;
  const m0=m('00-accroche'), tSoif=m0('soif'), tPrends=m0('prends'), tVide0=m0('vide'), tDedans=m0('dedans');
  const m1=m('01-remplir'), tVerse=m1('verse'), tGlou=[m1('glou'),m1('glou',2),m1('glou',3)], tCa=m1('ca'), tHaut=m1('haut'), tPlein1=m1('plein');
  const m2=m('02-boire'), tBois=m2('bois'), tMmm=m2('mmm'), tMaint=m2('maintenant'), tVide2=m2('vide');
  const mq=m('03-question'), tToi=mq('toi'), tVerresQ=mq('verres'), tDoigt=mq('doigt');
  const mr=m('03b-reponse'), tEns=mr('ensemble'), tVerrela=mr('verrela'), tHautR=mr('haut'), tPleinR=mr('plein'), tLautre=mr('lautre'), tVideR=mr('vide');
  const mf=m('04-fin'), tBye=mf('bientot');

  /* ---------- les instants des gestes ---------- */
  const W1=[acc+DUR['00-accroche']+.25,acc+DUR['00-accroche']+1.25];   /* il va vers la bouteille (vers la gauche) */
  const W2=[boi-1.85,boi-.85];                                          /* il revient au verre */
  const L0=[acc+3.35,acc+3.85,acc+4.3,acc+7.9,acc+8.35,acc+8.6];       /* le verre vide : la main y va, le soulève, le tient, le repose, part */
  const B0=[rem-.15,rem+.4,rem+.95,rem+1.85,rem+8.0,rem+8.65,rem+9.1,rem+9.35];  /* la bouteille : prise, levée, penchée, versée, redressée, posée */
  const J=[rem+2.15,tHaut+.08];                                          /* le jus coule */
  const D=[boi-.8,boi-.25,boi+.6,boi+3.0,boi+3.8,boi+4.1];             /* boire : la main au verre, à la bouche, il boit, il repose */
  const TH1=30*Math.PI/180, TH2=40*Math.PI/180, THB=105*Math.PI/180;

  /* ---------- le décor : la cuisine ---------- */
  function decor(c){ c.fillStyle='#6fa8c9'; c.fillRect(0,0,1920,YT);
    c.strokeStyle='rgba(255,255,255,.2)'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=1920;x+=80){ c.moveTo(x,0); c.lineTo(x,YT); } for(let y=0;y<=YT;y+=80){ c.moveTo(0,y); c.lineTo(1920,y); } c.stroke();
    /* la fenêtre au soleil */
    c.fillStyle='#d0ebff'; c.strokeStyle='#f8f9fa'; c.lineWidth=16; c.beginPath(); c.roundRect(1060,70,420,290,14); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(1068,78,404,274,10); c.clip();
    c.strokeStyle='#fcc419'; c.lineWidth=8; c.lineCap='round'; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(1380+Math.cos(a)*62,165+Math.sin(a)*62); c.lineTo(1380+Math.cos(a)*86,165+Math.sin(a)*86); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f59f00'; c.lineWidth=4; c.beginPath(); c.arc(1380,165,48,0,7); c.fill(); c.stroke();
    nuagePS(c,1170,270,.42); c.restore();
    c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.beginPath(); c.moveTo(1270,70); c.lineTo(1270,360); c.stroke();
    c.fillStyle='#ffe8cc'; c.strokeStyle='#e8a87c'; c.lineWidth=4; for(const x of [1020,1468]){ c.beginPath(); c.roundRect(x,56,52,330,12); c.fill(); c.stroke(); }
    /* l'étagère et la plante */
    c.fillStyle='#c98a4b'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(1630,330,250,20,6); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.strokeStyle='#a33f0a'; c.beginPath(); c.moveTo(1715,330); c.lineTo(1705,262); c.lineTo(1795,262); c.lineTo(1785,330); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const [x,y,a] of [[1730,222,-.5],[1770,222,.5],[1750,205,0],[1712,240,-1],[1790,240,1]]){ c.beginPath(); c.ellipse(x,y,15,40,a,0,7); c.fill(); c.stroke(); }
    /* le plan de travail du fond : le dessus, les placards */
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.fillRect(PT.x0,PT.y+10,PT.x1-PT.x0,YT-PT.y); c.strokeRect(PT.x0,PT.y+10,PT.x1-PT.x0,YT-PT.y);
    for(let x=PT.x0+20;x<PT.x1-60;x+=230){ c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x,PT.y+30,210,110,8); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.arc(x+180,PT.y+60,7,0,7); c.fill(); }
    c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(PT.x0-10,PT.y-4,PT.x1-PT.x0+20,18,6); c.fill(); c.stroke(); }

  /* ---------- la table et sa nappe à carreaux jaunes (toile de devant) ---------- */
  function table(c){ c.save(); c.lineJoin='round';
    c.fillStyle='#a8703f'; c.strokeStyle='#6b4226'; c.lineWidth=6; for(const x of [210,1800]){ c.beginPath(); c.roundRect(x,980,30,110,6); c.fill(); c.stroke(); }
    c.fillStyle='#c99a6b'; c.fillRect(0,1040,1920,40);
    const x0=140, x1=1900, yb=1000;
    const drap=cc=>{ cc.moveTo(x0,YT); cc.lineTo(x1,YT); cc.lineTo(x1,yb); for(let x=x1;x>x0;x-=55) cc.quadraticCurveTo(x-27,yb+22,x-55,yb); cc.closePath(); };
    c.save(); c.beginPath(); drap(c); c.fillStyle='#fffdf0'; c.fill(); c.clip();
    c.fillStyle='rgba(252,196,25,.42)'; for(let x=x0;x<x1;x+=88) c.fillRect(x,YT,44,200); for(let y=YT+22;y<yb+30;y+=88) c.fillRect(x0,y,x1-x0,44);
    c.restore(); c.strokeStyle='#d9a400'; c.lineWidth=5; c.beginPath(); drap(c); c.stroke();
    c.fillStyle='#fff3bf'; c.strokeStyle='#d9a400'; c.lineWidth=5; c.beginPath(); c.roundRect(x0-10,YT-14,x1-x0+20,18,6); c.fill(); c.stroke(); c.restore(); }

  /* ---------- un verre transparent : (bx, by) le milieu du pied, th l'angle (le haut penche vers la gauche) ;
     v = la part remplie (0 → 1 : 1 = plein, la surface reste sous le bord), lait ou jus ; l halo doré, pa lumière pâle, s grandit ---------- */
  function verre(c,bx,by,th,{w=GW,b=GB,h=GH,ep=GE,v=0,lait=false,l=0,pa=0,s=1,dedans=null}={}){
    const co=Math.cos(th), si=Math.sin(th), Wd=(x,y)=>[bx+(x*co+y*si)*s,by+(-x*si+y*co)*s];
    const ext=cc=>{ cc.moveTo(-w/2,-h); cc.lineTo(-b/2,-9); cc.quadraticCurveTo(-b/2,0,-b/2+12,0); cc.lineTo(b/2-12,0); cc.quadraticCurveTo(b/2,0,b/2,-9); cc.lineTo(w/2,-h); cc.closePath(); };
    const e=7, inn=[[-w/2+e,-h],[-b/2+e,-ep],[b/2-e,-ep],[w/2-e,-h]];
    c.save(); c.translate(bx,by); c.rotate(-th); c.scale(s,s); c.lineJoin='round';
    if(l>0){ lueurPS(c,0,-h*.5,w*1.1,h*.85,l*.8); haloPS(c,ext,l,{ep:26}); }
    if(pa>0) haloPS(c,ext,pa,{pale:true,ep:22});
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); ext(c); c.fill();
    let ys=null;
    if(v>0){ const P=inn.map(([x,y])=>Wd(x,y)), ylow=Math.max(P[1][1],P[2][1]), yrim=Math.max(P[0][1],P[3][1]); ys=ylow-(ylow-yrim)*Math.min(1,v)*.9;
      c.save(); c.beginPath(); c.moveTo(...inn[0]); for(const p of inn.slice(1)) c.lineTo(...p); c.closePath(); c.clip(); c.setTransform(1,0,0,1,0,0);
      const xs=[]; for(let i=0;i<4;i++){ const [a1,b1]=P[i], [a2,b2]=P[(i+1)%4]; if((b1-ys)*(b2-ys)<=0&&b1!==b2) xs.push(a1+(a2-a1)*(ys-b1)/(b2-b1)); }
      c.fillStyle=lait?'#ffffff':'#ff922b'; c.fillRect(0,ys,1920,1080-ys);
      if(xs.length>=2){ const xa=Math.min(...xs), xb=Math.max(...xs), rx=(xb-xa)/2, xm=(xa+xb)/2;
        if(lait){ c.fillStyle='rgba(134,142,150,.16)'; c.fillRect(xb-rx*.45,ys,rx*.45+4,1080-ys); }
        c.fillStyle=lait?'#f1f3f5':'#ffc078'; c.strokeStyle=lait?'#adb5bd':'#f76707'; c.lineWidth=3*s; c.beginPath(); c.ellipse(xm,ys,rx,Math.max(5,rx*.16),0,0,7); c.fill(); c.stroke(); }
      c.restore(); }
    if(dedans){ c.save(); c.setTransform(1,0,0,1,0,0); dedans(c,ys); c.restore(); }
    /* les parois, le fond épais, les reflets, le contour, le bord */
    c.strokeStyle='rgba(47,72,88,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(...inn[0]); c.lineTo(...inn[1]); c.lineTo(...inn[2]); c.lineTo(...inn[3]); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(-b/2+e,-ep); c.lineTo(b/2-e,-ep); c.lineTo(b/2-2,-9); c.quadraticCurveTo(b/2-2,-3,b/2-12,-3); c.lineTo(-b/2+12,-3); c.quadraticCurveTo(-b/2+2,-3,-b/2+2,-9); c.closePath(); c.fill();
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineCap='round'; c.lineWidth=11; c.beginPath(); c.moveTo(-w/2+22,-h+30); c.lineTo(-b/2+19,-ep-16); c.stroke();
    c.lineWidth=6; c.beginPath(); c.moveTo(-w/2+42,-h+34); c.lineTo(-w/2+46,-h+84); c.stroke();
    c.strokeStyle='#2f4858'; c.lineWidth=6; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-b/2,-9); c.quadraticCurveTo(-b/2,0,-b/2+12,0); c.lineTo(b/2-12,0); c.quadraticCurveTo(b/2,0,b/2,-9); c.lineTo(w/2,-h); c.stroke();
    c.fillStyle='rgba(255,255,255,.18)'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-h,w/2,w*.075,0,0,7); c.fill(); c.stroke();
    c.restore(); return ys; }

  /* ---------- la bouteille de jus d'orange : (gx, gy) l'endroit du poing, th l'angle (0 debout ; le goulot penche vers la droite) ---------- */
  const BL=168;                                            /* du poing au bout du goulot */
  function bouteille(c,gx,gy,th){ c.save(); c.translate(gx,gy); c.rotate(th); c.lineJoin='round';
    const ch=cc=>{ cc.moveTo(-48,57); cc.lineTo(-48,-57); cc.quadraticCurveTo(-48,-75,-34,-84); cc.quadraticCurveTo(-18,-94,-18,-112); cc.lineTo(-18,-158); cc.lineTo(18,-158); cc.lineTo(18,-112); cc.quadraticCurveTo(18,-94,34,-84); cc.quadraticCurveTo(48,-75,48,-57); cc.lineTo(48,57); cc.quadraticCurveTo(48,75,30,75); cc.lineTo(-30,75); cc.quadraticCurveTo(-48,75,-48,57); cc.closePath(); };
    c.fillStyle='#ff922b'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); ch(c); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.roundRect(-38,-52,9,100,5); c.fill();
    c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-23,-170,46,15,5); c.fill(); c.stroke();
    /* l'étiquette : une orange dessinée, rien d'écrit */
    c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-36,72,64,10); c.fill(); c.stroke();
    c.fillStyle='#ff922b'; c.strokeStyle='#e8590c'; c.beginPath(); c.arc(0,-2,20,0,7); c.fill(); c.stroke();
    c.fillStyle='#40c057'; c.beginPath(); c.ellipse(9,-24,10,5,-.5,0,7); c.fill(); c.restore(); }
  const bec=(gx,gy,th)=>[gx+(BL)*Math.sin(th),gy-(BL)*Math.cos(th)];
  /* le jus qui coule du goulot jusqu'à la surface (ys) */
  function filet(c,[sx,sy],ys,u){ if(ys==null) ys=YB-GE; const y1=Math.max(sy+10,ys); c.save(); c.lineCap='round'; c.globalAlpha=u;
    c.strokeStyle='#ff922b'; c.lineWidth=15; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(sx+9,sy+30,sx+10,y1); c.stroke();
    c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(sx-2,sy+8); c.quadraticCurveTo(sx+5,sy+34,sx+6,y1-6); c.stroke(); c.restore(); }
  /* une petite étoile qui brille */
  function etoile(c,x,y,R,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#ffd43b'; c.strokeStyle='#f08c00'; c.lineWidth=3; c.beginPath();
    for(let k=0;k<8;k++){ const a=-Math.PI/2+k*Math.PI/4, rr=k%2?R*.36:R; c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* ---------- le bout du museau de Ti Margo, au pixel (le point le plus à droite de la bouche) ---------- */
  function bouche(){ tete.updateWorldMatrix(true,false); let best=null;
    for(let f=-1.3;f<=1.31;f+=.1){ const v=tete.localToWorld(new THREE.Vector3(.48*.885*Math.sin(f),-.12,.34+.44*.885*Math.cos(f))).project(camera), p=[(v.x+1)*960,(1-v.y)*540];
      if(!best||p[0]>best[0]) best=p; } return best; }
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const rot=([x,y],th)=>[x*Math.cos(th)+y*Math.sin(th),-x*Math.sin(th)+y*Math.cos(th)];
  const PRISE=[-55,-100];                                    /* où le poing tient le verre (repère du verre) */
  const posePrise=(bx,by,th)=>{ const o=rot(PRISE,th); return [bx+o[0],by+o[1]]; };
  /* le verre contre la bouche : le bord gauche (le plus bas quand il penche) touche le bout du museau */
  function aLaBouche(th){ const M=bouche(), o=rot([-GW/2,-GH],th); return [M[0]-4-o[0],M[1]+8-o[1]]; }   /* un peu sous le bout du museau : le verre reste loin de l oeil */

  /* l'état du verre de jus : [bx, by, th, v] */
  function verreEtat(T){
    if(T<L0[1]) return [GX,YB,0,0];
    if(T<rem){ const u=douxE(entreE(T,L0[1],L0[2]))*(1-douxE(entreE(T,L0[3],L0[4]))); return [GX,YB-30*u,0,0]; }
    if(T<D[1]) return [GX,YB,0,niveau(T)];
    if(T<D[2]){ const u=douxE(entreE(T,D[1],D[2])), th=TH1*u, [x,y]=aLaBouche(th); return [GX+(x-GX)*u,YB+(y-YB)*u,th,1]; }
    if(T<D[3]){ const u=entreE(T,D[2],D[3]), th=TH1+(TH2-TH1)*douxE(u), [x,y]=aLaBouche(th); return [x,y,th,1-douxE(u)]; }
    if(T<D[4]){ const u=douxE(entreE(T,D[3],D[4])), th=TH2*(1-u), [x,y]=aLaBouche(TH2); return [x+(GX-x)*u,y+(YB-y)*u,th,0]; }
    return [GX,YB,0,0]; }
  /* le jus dans le verre pendant qu'il verse : un peu aux « glou », surtout au mot « ça monte », plein à « haut » */
  function niveau(T){ const a=rem+2.3, b=tGlou[2]+.5, c1=tCa-.1;
    if(T<a) return 0; if(T<b) return .3*entreE(T,a,b); if(T<c1) return .3+.04*entreE(T,b,c1); return .34+.66*douxE(entreE(T,c1,tHaut)); }
  /* la bouteille : [gx, gy, th] (null : rien à dessiner) */
  const BG=[BX,PT.y-75], BU=[700,560], BP=[735,557];
  function bouteilleEtat(T){ if(T>=q) return null;
    if(T<B0[1]||T>=B0[6]) return [...BG,0];
    if(T<B0[2]){ const u=douxE(entreE(T,B0[1],B0[2])); return [...lerp(BG,BU,u),0]; }
    if(T<B0[3]){ const u=douxE(entreE(T,B0[2],B0[3])); return [...lerp(BU,BP,u),THB*u]; }
    if(T<B0[4]){ let th=THB; for(const t of tGlou) th+=6*Math.PI/180*Math.sin(Math.PI*entreE(T,t-.1,t+.25)); return [...BP,th]; }
    if(T<B0[5]){ const u=douxE(entreE(T,B0[4],B0[5])); return [...lerp(BP,BU,u),THB*(1-u)]; }
    { const u=douxE(entreE(T,B0[5],B0[6])); return [...lerp(BU,BG,u),0]; } }

  /* où va le poing (null : le geste de Ti Margo décide) */
  const seg=(T,S)=>{ for(const [t0,t1,a,b] of S) if(T>=t0&&T<t1) return lerp(a,b,douxE(entreE(T,t0,t1))); return null; };
  function vise(T){
    if(T>=L0[0]&&T<L0[5]){ if(T<L0[1]) return seg(T,[[L0[0],L0[1],[XB+230,600],posePrise(GX,YB,0)]]); const [x,y]=verreEtat(T); return posePrise(x,y,0); }
    if(T>=B0[0]&&T<B0[7]){ if(T<B0[1]) return seg(T,[[B0[0],B0[1],[XM+240,600],BG]]); const b=bouteilleEtat(T); return [b[0],b[1]]; }
    if(T>=D[0]&&T<D[5]){ if(T<D[1]) return seg(T,[[D[0],D[1],[XB+200,610],posePrise(GX,YB,0)]]); const [x,y,th]=verreEtat(T); return posePrise(x,y,th); }
    return null; }
  /* boire : 0 → 1 → 0 (il se tourne un peu vers le verre et lève le museau) */
  const boit=T=>douxE(entreE(T,D[1],D[1]+.6))*(1-douxE(entreE(T,D[3],D[3]+.6)));

  /* où est Ti Margo : [x, il marche ?, sens] */
  function ouEst(T){ if(T>=q) return [XQ,false,1];
    if(T>=W1[0]&&T<W1[1]) return [XB+(XM-XB)*entreE(T,W1[0],W1[1]),true,-1];
    if(T>=W2[0]&&T<W2[1]) return [XM+(XB-XM)*entreE(T,W2[0],W2[1]),true,1];
    return [T<W1[0]||T>=W2[1]?XB:XM,false,1]; }

  function dessiner(T){ K.debut();
    if(T<acc+3.5) ceinturePS(fond,300,150,.6);
    if(T<q){
      const b=bouteilleEtat(T); if(b) bouteille(fond,...b);
      const [x,y,th,v]=verreEtat(T);
      const l=Math.max(luPS(T,tVide0-.2,tVide0+1.2)*.5,luPS(T,tPlein1-.2,tPlein1+1.4),luPS(T,tVide2-.2,tVide2+1.3)*.6);
      const coule=T>=J[0]&&T<J[1]+.15?Math.min(entreE(T,J[0],J[0]+.15),1-entreE(T,J[1],J[1]+.15)):0;
      verre(fond,x,y,th,{v,l,dedans:coule>0?(cc,ys)=>filet(cc,bec(...b),ys,coule):null}); }
    else { const R=T>=r, z=R?1:entreE(T,q+.15,q+.75);
      const pq=R?0:luPS(T,tVerresQ-.2,tDoigt+1.1)*.5;
      const lP=R?luPS(T,tVerrela-.25):0, pV=R?luPS(T,tLautre-.2):0;
      verre(fond,QX[0],YB,0,{w:QW,b:QB,h:QH,ep:QE,v:0,lait:true,pa:Math.max(pq,pV*.9),s:z});
      verre(fond,QX[1],YB,0,{w:QW,b:QB,h:QH,ep:QE,v:1,lait:true,l:lP,pa:pq,s:z*(R?1+.06*Math.sin(Math.PI*entreE(T,tVerrela-.25,tVerrela+.45)):1)});
      /* « jusqu'en haut » : de petites étoiles au bord du verre plein (hors du lait) */
      if(R) [[QX[1]-QW/2-30,YB-QH-14,0],[QX[1]+QW/2+30,YB-QH-14,.15],[QX[1],YB-QH-70,.3]].forEach(([ex,ey,d])=>{ const u=entreE(T,tHautR-.15+d,tHautR+.25+d); etoile(fond,ex,ey,26,douxE(u)*(1+.25*Math.sin(Math.PI*u))); }); }
    table(dev); K.nuit(T); }

  /* la main droite 3D au pixel (px, py) (même calcul que gestesMS().vers) */
  function vers(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(8.4-z)/8.4; mx=((X_PS(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((2.265+(540-py)/PPU_PS*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.tetY=.3; P.regY=.3; }

  miniPS(rem+6.6,'<span style="color:#e8590c">Plein</span> ou <span style="color:#1c7ed6">vide</span> ?',{x:1010,w:860,y:40,fs:100});
  const f=K.film({ titre:'Mon verre de jus', cuts:[q],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); scene.sansCrayon=true;
      g.fier=g.ouvre; g.ecoute=g.regarde; g.reflechit=g.regarde;   /* leçon 9 : aucun geste commun qui approche le visage (« fier » monte le pouce près du menton) */
      const [x,va,sens]=ouEst(T), w=boit(T); scene.x=X_PS(x); scene.y=0; scene.taille=1; scene.ry=va?(sens<0?.4-.9*Math.min(1,entreE(T,W1[0],W1[1])*1.6):.6):(T<q?.4+.2*w:.2);   /* vers la bouteille : il se tourne peu à peu, la queue ne balaie pas le verre */   /* tourné vers son verre : la queue passe derrière lui (elle ne cache ni le verre ni la bouteille) */
      dessiner(T);
      if(va){ marcher(T,P); P.qSway=-2.2; return; }   /* en marchant aussi, la queue reste derrière lui */
      if(T<acc+1.6){ g.salut(T-acc,1.6); P.md.x+=.3; }
      else if(T<L0[0]){ /* « J'ai soif » : il s'évente, la main loin de la tête, la bouche ouverte */
        P.gesteD='ouverte'; P.md.set(1.15,2.78,.25); P.cd.set(1.0,2.05,.1); P.tourneD=Math.sin(T*13)*.5; P.jaw=.7; P.tetZ=.06; P.paupiere=-.6; }
      else if(T<rem) g.regarde();
      else if(T<boi) T>=tPlein1-.4?g.ouvre():g.regarde();
      else if(T<q) T>=tVide2-.35?g.ouvre():g.regarde();
      else if(T<r) T<K.fin('03-question')?(T<tToi+.6?g.ouvre():g.regarde()):(g.regarde(),P.tetZ=-.13,P.paupiere=-1.1);
      else if(T<fin) T<tEns+.5?g.ouvre():g.regarde();
      else { scene.ry=.2-.35*douxE(entreE(T,tBye-.9,tBye-.2));   /* pour dire au revoir, il tourne un peu le museau vers la gauche : la main reste loin de sa joue */
        if(T<tBye-.2) g.fier(); else { g.salut(T-tBye+.2,3.4); P.md.x+=.45; }   /* au revoir : paume à ≥ 40 px de la tête (contrôle HD 12:29 : 10-20 px) */ }
      const v=vise(T); if(v){ vers(P,v[0],v[1]); P.gesteD='poing'; }
      if(T<q) P.qSway=-1.5;   /* la queue rentrée derrière lui, loin du verre */
      if(w>0){ P.tetY=.3+.15*w; P.regY=.3; P.tetX=-.1*w; if(w>.4){ P.paupiere=-1.1; P.jaw=.08; } } } });
  f.question.rebours=12; return f;
};
