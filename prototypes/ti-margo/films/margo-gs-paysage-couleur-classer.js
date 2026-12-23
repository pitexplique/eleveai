/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 60 : « Les boîtes du fabricant de jeux » (micro gs_couleur_classer), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 60. Voix : manim/voix/margo-gs-couleur-classer-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans l'atelier de Malik, fabricant de jeux (il est derrière sa grande table).
   Les boîtes sont ouvertes vers nous : un bord de bois, le fond en feutre, le couvercle ouvert derrière ; les pièces de bois sont POSÉES
   à plat dans le fond (rien ne flotte). Une pièce qui change de place, un couvercle qui s'ouvre : c'est MALIK, avec ses mains (la main touche toujours l'objet).
   01 : la boîte du rouge (carré, triangle, disque rouges) ; Malik ouvre le couvercle.  02 : la boîte des triangles bleus (trois tailles).
   Questions : Malik est debout entre la boîte et le plateau (visage et buste visibles) ; à la réponse, il lève la pièce au-dessus du plateau, l'amène devant
   son ventre, la change de main et la pose dans la case vide (jamais sur une autre pièce ; ses bras ne passent jamais devant son visage).
   Q1 : la boîte du vert (carré, disque, rectangle verts) ; A triangle jaune, B triangle vert, C carré bleu → B (il entre dans la boîte).
   Q2 : la boîte des carrés jaunes ; A carré jaune penché, B carré rouge, C disque jaune → A (il se redresse et entre) ; Malik ferme le couvercle.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire ; « 4 » seulement quand la voix le dit.
   ============================================================ */
FILMS['couleur-classer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':13.325,'01-couleur':12.465,'02-deux':11.785,'03-question':21.19,'03b-reponse':15.56,'04-question':19.56,'04b-reponse':19.84,'05-appris':8.78,'06-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=880, YT=YC+16;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-couleur':1.4,'02-deux':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.2,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tMal0=m0('Malik'), tFab0=m0('fabrique'), tJeux0=m0('jeux'), tForm0=m0('formes'), tCoul0=m0('couleurs'), tAuj0=m0("Aujourd'hui"), tBoi0=m0('boîtes');
  const m1=m('01-couleur'), tCar1=m1('carré'), tTri1=m1('triangle'), tDis1=m1('disque'), tFor1=m1('formes'), tTou1=m1('toutes'), tRou1=m1('rouges'), tBoi1=m1('boîte',2);
  const m2=m('02-deux'), tTri2=m2('triangles'), tBle2=m2('bleus'), tDed2=m2('dedans'), tTri2b=m2('triangle'), tBle2b=m2('bleu');
  const mq=m('03-question'), tVert0=mq('vert'), tCarQ=mq('carré'), tDisQ=mq('disque'), tRecQ=mq('rectangle'), tPar=mq('pareil'), cq1=['jaune','vert','bleu'].map((w,i)=>mq(w,i===1?5:1));
  const mr=m('03b-reponse'), tVerR=mr('vert'), tCouR=mr('couleur'), tTriR=mr('triangle'), tVaR=mr('va'), tDedR=mr('dedans'), tForR=mr('forme'), tJauR=mr('jaune'), tBleR=mr('bleu');
  const mq2=m('04-question'), tCarsQ=mq2('carrés'), tJauQ=mq2('jaunes'), tForQ=mq2('forme'), tCouQ=mq2('couleur'), cq2=['jaune','rouge','jaune'].map((w,i)=>mq2(w,i===2?2:1));
  const ms=m('04b-reponse'), tPen=ms('penché'), tCarS=ms('carré'), t4=ms('quatre'), tJauS=ms('jaune'), tRouS=ms('rouge'), tForS=ms('forme'), tDisS=ms('disque'), tCou2S=ms('couleur',2), tFor2S=ms('forme',2), tToutes=ms('Toutes'), tRang=ms('rangées'), tJouer=ms('jouer');
  const mA=m('05-appris'), tCouA=mA('couleur'), tForA=mA('forme'), tDeuxA=mA('deux');
  const finTitre=tMal0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, CUT=tToutes-.25;

  /* ---------- les outils de dessin (suffixe CC) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  /* une pièce de bois peinte, posée à plat ; l = elle brille (halo d'or et un peu plus grande) */
  const piece=(c,F,coul,{l=0,cotes=[],tour=0}={})=>formeGF(c,{...F,t:F.t*(1+.08*l),...(F.h?{h:F.h*(1+.08*l)}:{})},{coul,ep:10,lueur:l,cotes,tour});

  /* ---------- une boîte de jeu, ouverte vers nous ----------
     B = {x, w, h, y} : x = le milieu, y = le dessous (posée sur la table), h = la hauteur du fond. ouvre = 0 fermée → 1 ouverte
     (le couvercle tourne autour du bord du haut : il rétrécit vers la charnière, puis se lève derrière). dedans(c) = les pièces, dessinées sur le fond. */
  const hautB=B=>(B.y??YT)-26-B.h, HLB=B=>B.hl??Math.min(140,B.h*.42);
  function boiteCC(c,B,{lum=0,ouvre=1,dedans=null,etiquette=null,plateau=false}={}){ const y=B.y??YT, y0=hautB(B), x0=B.x-B.w/2, r=plateau?18:22, HL=HLB(B);
    forme(c,'rgba(60,30,10,.22)',null,0,ell(B.x,y+2,B.w*.54,14));
    if(ouvre>.5){ const h=HL*(2*ouvre-1); forme(c,'#a0673a','#5c3317',5,boite(x0+4,y0-h,B.w-8,h+12,10)); if(h>30) forme(c,'#b98250',null,0,boite(x0+20,y0-h+14,B.w-40,h-22,6)); }
    if(lum>.01){ c.save(); c.globalAlpha=Math.min(1,lum); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=24; c.beginPath(); c.roundRect(x0,y0,B.w,B.h+26,12); c.stroke(); c.restore(); }
    forme(c,plateau?'#d9a464':'#c8924f','#6b4420',5,boite(x0,y0,B.w,B.h+8,12));
    forme(c,plateau?'#fbecd0':'#fff4dc','#8b5a2b',3,boite(x0+r,y0+r,B.w-2*r,B.h-2*r+4,8));
    forme(c,'rgba(139,90,43,.16)',null,0,boite(x0+r,y0+r,B.w-2*r,14,6));
    forme(c,plateau?'#b98250':'#a0673a','#6b4420',5,boite(x0,y-26,B.w,26,6)); c.fillStyle='rgba(255,255,255,.22)'; c.fillRect(x0+12,y-20,B.w-24,5);
    if(dedans) dedans(c);
    if(ouvre<.5){ const h=B.h*(1-2*ouvre); forme(c,'#c8924f','#6b4420',5,boite(x0,y0,B.w,h+(ouvre<.02?8:0),12)); if(h>40) forme(c,'#d9a464','rgba(107,68,32,.5)',3,boite(x0+18,y0+16,B.w-36,h-30,8)); if(etiquette&&ouvre<.02) etiquette(c,B.x,y0+B.h/2+4); } }
  /* le bord libre du couvercle : là où la main le tient (dx depuis le milieu) */
  const bordB=(B,ouvre,dx)=>[B.x+dx,ouvre<.5?hautB(B)+B.h*(1-2*ouvre):hautB(B)-HLB(B)*(2*ouvre-1)];
  /* une case du fond de la boîte : (i, j) colonne, ligne ; n, p = nombre de colonnes, de lignes */
  const caseB=(B,i,j,n,p)=>{ const r=22, [x0,y0,w,h]=[B.x-B.w/2+r,hautB(B)+r,B.w-2*r,B.h-2*r]; return [x0+w*(i+.5)/n,y0+h*(j+.5)/p]; };

  /* ---------- Malik, fabricant de jeux : pieds en (x, y) (cachés par la table) ; mg, md = ses mains (unités locales) ---------- */
  const PEAU='#a8693e', PEAUB='#4d2a12';
  function malikCC(c,x,y,s,T,{mg=[-54,-150],md=[54,-150],coucou=0,corps=true,bras=true,coude=null}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    if(corps){ /* la chemise bleu canard, le tablier de cuir (une poche, un crayon, une règle) */
      forme(c,'#15aabf','#0b7285',5,d=>{ d.moveTo(-50,-292); d.lineTo(50,-292); d.lineTo(68,-100); d.lineTo(-68,-100); d.closePath(); });
      forme(c,'#8b5a2b','#4d2c10',4,d=>{ d.moveTo(-34,-262); d.lineTo(34,-262); d.lineTo(56,-100); d.lineTo(-56,-100); d.closePath(); });
      c.strokeStyle='#4d2c10'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*30,-262); c.lineTo(g*22,-292); c.stroke(); }
      forme(c,'#a9744f','#4d2c10',3,boite(-30,-196,60,44,6)); forme(c,'#ffd43b','#8a5a00',2.5,boite(-20,-224,9,36,2)); forme(c,'#f1c27d','#8a5a00',2,d=>{ d.moveTo(-20,-224); d.lineTo(-15.5,-234); d.lineTo(-11,-224); d.closePath(); });
      forme(c,'#e9ecef','#868e96',2.5,boite(8,-222,14,34,2)); c.strokeStyle='#868e96'; c.lineWidth=2; for(let v=-216;v<-192;v+=6){ c.beginPath(); c.moveTo(8,v); c.lineTo(15,v); c.stroke(); }
      forme(c,'#0b7285',null,0,d=>{ d.moveTo(-22,-292); d.lineTo(0,-266); d.lineTo(22,-292); d.closePath(); }); }
    /* les bras : épaule → coude → main ; manches bleu canard cernées */
    const brasCC=(g,[hx,hy])=>{ const sx=g*44, sy=-276, L1=82, L2=78, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      const Es=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]);
      /* le coude : choisi par coude(…) (jamais devant le visage, jamais sur une pièce), sinon vers l'extérieur */
      const E=typeof coude==='function'?coude(Es,g,[sx,sy],[hx,hy]):Es.sort((p,q)=>g*q[0]-g*p[0])[0];
      c.lineCap='round'; for(const [k,w] of [['#0b7285',32],['#15aabf',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.25)',null,0,ell(hx-4,hy-3,7,5)); };
    if(bras&&bras!=='d') brasCC(-1,mg); if(bras&&bras!=='g'){ const v=coucou>0?14*Math.sin(T*9)*coucou:0; const W=[105,-335], k1=Math.min(1,coucou*2), k2=Math.max(0,coucou*2-1);   /* la main monte par l'extérieur (loin de la joue), puis salue au-dessus de l'épaule */
      brasCC(1,coucou>0?(coucou<.5?[mel(md[0],W[0],k1),mel(md[1],W[1],k1)]:[mel(W[0],100+v,k2),mel(W[1],-440,k2)]):md); }
    if(corps){ /* la tête : cheveux noirs frisés, petite barbe, grand sourire */
      c.save(); c.translate(0,h); forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4)); for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*45,-334,8,11));
      forme(c,PEAU,PEAUB,3,ell(0,-336,42,44));
      for(const [u,v,r] of [[-34,-360,15],[-20,-374,16],[0,-380,17],[20,-374,16],[34,-360,15],[-40,-344,10],[40,-344,10]]) forme(c,'#212529',null,0,ell(u,v,r));
      forme(c,'#212529',null,0,d=>{ d.moveTo(-40,-326); d.quadraticCurveTo(-40,-290,0,-288); d.quadraticCurveTo(40,-290,40,-326); d.quadraticCurveTo(30,-300,0,-300); d.quadraticCurveTo(-30,-300,-40,-326); d.closePath(); });
      for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2,ell(g*15,-340,8.5,9.5)); forme(c,'#2b1a10',null,0,ell(g*15+1,-339,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-341.5,1.8)); }
      c.strokeStyle='#212529'; c.lineWidth=4.5; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*7,-356); c.lineTo(g*24,-359); c.stroke(); }
      forme(c,'#8a5230',null,0,ell(0,-324,6,5)); forme(c,'#fff','#7a2e1e',3,d=>{ d.moveTo(-15,-312); d.quadraticCurveTo(0,-297,15,-312); d.closePath(); });
      c.restore(); }
    c.restore(); }
  /* le coude d'un bras de Malik placé en (X, Y), échelle s : on essaie les deux coudes possibles ; un bras (épaule → coude → main) qui passe devant le visage
     coûte 1000, un coude passé de l'autre côté du corps (bras croisé) 300, un bras sur une pièce (zones = rectangles en pixels) 50 ; sinon le coude le plus bas */
  const coudeCC=(X,Y,s,zones=[])=>(Es,g,S,H)=>{ const P=([u,v])=>[X+u*s,Y+v*s], V=P([0,-334]), rV=46*s+30;
    const note=E=>{ let n=g*E[0]<30?300:0; for(const [A,B] of [[S,E],[E,H]]) for(let k=0;k<=10;k++){ const [x,y]=P([mel(A[0],B[0],k/10),mel(A[1],B[1],k/10)]); if(Math.hypot(x-V[0],y-V[1])<rV) n+=1000;
      for(const [x0,y0,x1,y1] of zones) if(x>x0-26&&x<x1+26&&y>y0-26&&y<y1+26){ n+=50; break; } } return n-E[1]*.01; };
    return Es.slice().sort((p,q)=>note(p)-note(q))[0]; };
  const zonesP=L=>L.map(G=>{ const w=G.t/2, h=G.type==='rectangle'?G.t/3.6:G.type==='triangle'?G.t*.58:G.t/2*(G.a?1.36:1); return [G.x-w*(G.a?1.36:1),G.y-h,G.x+w*(G.a?1.36:1),G.y+(G.type==='triangle'?G.t*.3:h)]; });
  /* ---------- Malik pendant les questions : debout dans l'espace entre la boîte et le plateau, visage et buste visibles ----------
     La pièce : la main droite la prend (posée dessus), la lève au-dessus du plateau, l'amène devant le ventre de Malik (sous son menton) ;
     la main gauche la prend par le côté, la droite la lâche ; la gauche l'emmène dans la case vide, par le côté de la boîte. */
  const MQ={x:630,y:1100,s:1.85}, LEV=630, MIL=750;
  /* la hauteur de la pièce portée : au-dessus du plateau (lev), puis devant le ventre de Malik (MIL, loin de son menton), puis à la hauteur de la case vide */
  const yTrajet=(x,lev)=>x>=770?lev:x>=680?mel(lev,MIL,douxE((770-x)/90)):x>=560?MIL:x>=480?mel(MIL,LEV,douxE((560-x)/80)):LEV;
  const PENDQ=g=>[MQ.x+g*107,MQ.y-218], WQ=g=>g>0?[MQ.x+250,640]:[545,705];   /* la main gauche revient sous le menton, jamais à hauteur du visage */
  const clampU=v=>Math.min(1,Math.max(0,v));
  /* une main : v = 0 pendante → 1 sur la prise G ; via = en passant par le point W (au-dessus des pièces) */
  const mainQ=(g,v,G,via)=>{ const P0=PENDQ(g); if(!via) return [mel(P0[0],G[0],douxE(v)),mel(P0[1],G[1],douxE(v))]; const W=WQ(g);
    return v<.5?[mel(P0[0],W[0],douxE(v*2)),mel(P0[1],W[1],douxE(v*2))]:[mel(W[0],G[0],douxE(v*2-1)),mel(W[1],G[1],douxE(v*2-1))]; };
  function porteCC(T,F0,F1,[a0,a1,b0,b1],hh,hw,lev=LEV){ const u=entreE(T,b0,b1), pl=douxE(entreE(u,0,.18)), pw=douxE(entreE(u,.18,.88)), pd=douxE(entreE(u,.88,1));
    const x=mel(F0.x,F1.x,pw), y=pw<=0?mel(F0.y,lev,pl):pd>0?mel(LEV,F1.y,pd):yTrajet(x,lev), F={...F0,x,y,a:mel(F0.a||0,F1.a||0,u)};
    const cote=clampU((MQ.x+150-x)/100), GD=[mel(x,x+hw,cote),mel(y-hh,y-8,cote)], GG=[x-hw,y-8];
    const vD=T<b0?passe(T,a0,a1):1-clampU((MQ.x-30-x)/100), vG=T<b1?clampU((MQ.x+20-x)/50):1-passe(T,b1+.05,b1+.75);
    return {F,vD,vG,md:mainQ(1,vD,GD,T<b0),mg:mainQ(-1,vG,GG,T>=b1)}; }
  /* le corps (avant la table et les boîtes) avec les bras au repos, pendants ; puis les bras qui travaillent, par-dessus */
  const locQ=([px,py])=>[(px-MQ.x)/MQ.s,(py-MQ.y)/MQ.s];
  const corpsQ=(c,T,P)=>malikCC(c,MQ.x,MQ.y,MQ.s,T,{bras:P.vD>0&&P.vG>0?false:P.vD>0?'g':P.vG>0?'d':true,mg:[-58,-118],md:[58,-118]});
  const brasQ=(c,T,P,zones)=>{ const co=coudeCC(MQ.x,MQ.y,MQ.s,zones);
    if(P.vG>0) malikCC(c,MQ.x,MQ.y,MQ.s,T,{corps:false,bras:'g',mg:locQ(P.mg),coude:co});
    if(P.vD>0) malikCC(c,MQ.x,MQ.y,MQ.s,T,{corps:false,bras:'d',md:locQ(P.md),coude:co}); };
  const REPOSQ={vD:0,vG:0};

  /* ---------- le décor : le mur de l'atelier, la fenêtre, l'étagère des jeux finis ; la grande table ---------- */
  const JEUX=[[640,150,'#f03e3e'],[810,130,'#3b8ef0'],[960,160,'#40c057'],[1140,140,'#ffd43b']];
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,YC); g.addColorStop(0,'#f8e6c8'); g.addColorStop(1,'#efd2a6'); c.fillStyle=g; c.fillRect(0,0,1920,YC+40);
    c.fillStyle='rgba(190,140,80,.18)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,6,YC);
    /* la fenêtre */ forme(c,'#8b5a2b','#5c3317',6,boite(70,90,360,330,12)); g=c.createLinearGradient(0,100,0,410); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); forme(c,g,null,0,boite(88,108,324,294,6));
    forme(c,'rgba(255,255,255,.9)',null,0,ell(200,190,46,22)); forme(c,'rgba(255,255,255,.9)',null,0,ell(240,178,40,24)); forme(c,'#8ce99a',null,0,d=>{ d.moveTo(88,402); d.quadraticCurveTo(220,330,412,370); d.lineTo(412,402); d.closePath(); });
    c.fillStyle='#8b5a2b'; c.fillRect(245,108,10,294); c.fillRect(88,250,324,10);
    /* l'étagère */ forme(c,'#a0673a','#5c3317',5,boite(560,300,700,22,4)); for(const x of [600,1220]) forme(c,'#8b5a2b','#5c3317',4,d=>{ d.moveTo(x-8,322); d.lineTo(x+8,322); d.lineTo(x,350); d.closePath(); }); },true);
  function etagereCC(c,l=0){ JEUX.forEach(([x,w,k],i)=>{ const h=[90,120,70,104][i], y=300-h; if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.strokeRect(x-w/2,y,w,h); c.restore(); }
    forme(c,'#fff8e6','#5c3317',4,boite(x-w/2,y,w,h,6)); forme(c,k,'#343a40',3,boite(x-w/2,y,w,Math.min(34,h*.35),6));
    /* un dé, des pions sur le côté de la boîte */ forme(c,'#fff','#495057',3,boite(x-18,y+h*.55-14,28,28,5)); forme(c,'#343a40',null,0,ell(x-4,y+h*.55,4)); forme(c,k,'#343a40',2.5,ell(x+w/2-26,y+h-22,10,12)); });
    forme(c,'#fff','#495057',3,boite(1196,256,40,40,7)); for(const [u,v] of [[1206,266],[1226,286],[1216,276]]) forme(c,'#343a40',null,0,ell(u,v,4)); }
  const TABLE=decorGF(c=>{ forme(c,'#c8924f','#6b4420',5,boite(-10,YC,1940,34,6)); c.strokeStyle='rgba(107,68,32,.4)'; c.lineWidth=3; for(let x=60;x<1920;x+=260){ c.beginPath(); c.moveTo(x,YC+12); c.quadraticCurveTo(x+80,YC+6,x+160,YC+14); c.stroke(); }
    const g=c.createLinearGradient(0,YC+34,0,1080); g.addColorStop(0,'#a0673a'); g.addColorStop(1,'#7a4a24'); c.fillStyle=g; c.fillRect(0,YC+34,1920,1080-YC-34); c.fillStyle='#5c3317'; c.fillRect(0,YC+34,1920,8);
    c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,YC+42); c.lineTo(x,1080); c.stroke(); } },true);

  /* ---------- 00 et la fin : l'atelier, Ti Margo à gauche, Malik à droite ---------- */
  const ML={x:1610,y:1140,s:1.75};   /* 1610 : le coude du salut reste à 60 px du bord droit */
  const TAS={x:800,w:510,h:250}, VIDES=[{x:1170,w:220,h:200},{x:1400,w:220,h:200}];
  const PIECES0=[['rouge','carre',625,705,74,.2],['bleu','disque',715,700,80],['jaune','triangle',807,712,88,0],['vert','rectangle',905,700,100,.15],['rouge','triangle',990,712,82,.3],
    ['bleu','carre',625,800,72,-.25],['vert','disque',717,800,76],['jaune','carre',807,800,72,.4],['rouge','disque',897,800,74],['bleu','triangle',987,808,84,PI]];
  const ORDRE=['rouge','bleu','jaune','vert'];
  function accroche(c,T){ MUR(c); etagereCC(c,lumGF(T,tJeux0-.1,tForm0-.9)); malikCC(c,ML.x,ML.y,ML.s,T,{coucou:lumGF(T,tMal0-.1,tFab0+.6,.4,.4)}); TABLE(c);
    const lf=lumGF(T,tForm0-.1,tCoul0-.35);
    boiteCC(c,{...TAS,y:YT},{plateau:true,dedans:d=>PIECES0.forEach(([k,ty,x,y,t,a=0])=>{ const i=ORDRE.indexOf(k), l=Math.max(lf,lumGF(T,tCoul0-.1+i*.3,tCoul0+.35+i*.3)); piece(d,{type:ty,x,y,t,a,r:1.8},k,{l}); })});
    VIDES.forEach((B,i)=>boiteCC(c,B,{lum:lumGF(T,tBoi0-.1+i*.25)})); }
  /* la fin : quatre boîtes rangées ; Malik ferme la boîte des carrés jaunes */
  const RANGEES=[[{x:660,w:210,h:190},'rouge','disque'],[{x:880,w:210,h:190},'bleu','triangle'],[{x:1100,w:210,h:190},'vert','disque']], BJ={x:1370,w:250,h:200};
  const etiq=(coul,ty)=>(c,x,y)=>{ forme(c,'#fff8e6','#6b4420',3,boite(x-46,y-46,92,92,10)); formeGF(c,{type:ty==='carre'?'carre':ty,x,y:y+(ty==='triangle'?10:0),t:ty==='triangle'?72:58},{coul,ep:6}); };
  function finale(c,T){ MUR(c); etagereCC(c); const fe=1-passe(T,tToutes+.05,tRang+.2), lr=lumGF(T,tRang-.1,tJouer+.3), [hx,hy]=bordB(BJ,fe,70);
    malikCC(c,ML.x,ML.y,ML.s,T,{coucou:T>=f?1:lumGF(T,tJouer-.2,1e9,.4),bras:false}); TABLE(c);
    RANGEES.forEach(([B,k,ty],i)=>boiteCC(c,B,{ouvre:0,lum:lr,etiquette:etiq(k,ty)}));
    boiteCC(c,BJ,{ouvre:fe,lum:lr,etiquette:etiq('jaune','carre'),dedans:d=>[0,1,2,3].forEach(i=>piece(d,{type:'carre',x:caseB(BJ,i%2,i>>1,2,2)[0],y:caseB(BJ,i%2,i>>1,2,2)[1],t:58},'jaune'))});
    const loc=([px,py])=>[(px-ML.x)/ML.s,(py-ML.y)/ML.s]; malikCC(c,ML.x,ML.y,ML.s,T,{corps:false,mg:loc([hx,hy+6]),coude:coudeCC(ML.x,ML.y,ML.s),coucou:T>=f?1:lumGF(T,tJouer-.2,1e9,.4)}); }

  /* ---------- 01 et 02 : Malik entre ses deux boîtes ---------- */
  const MC={x:1000,y:1140,s:1.85}, BR={x:620,w:560,h:262}, BB={x:1380,w:560,h:262};
  const yR=caseB(BR,0,0,1,1)[1];
  const ROUGES=[['carre',440,yR,140],['triangle',620,yR+22,170],['disque',800,yR,150]];
  const BLEUS=[[1185,100],[1340,145],[1525,185]].map(([x,t])=>({type:'triangle',x,y:yR+76-t*Math.sqrt(3)/2/3,t}));
  const locM=([px,py])=>[(px-MC.x)/MC.s,(py-MC.y)/MC.s], REPOS=[[930,905],[1070,905]];
  function scenes12(c,T){ MUR(c); etagereCC(c);
    const oR=passe(T,s1+.5,s1+1.4), oB=passe(T,s2-.05,s2+.85);
    /* Malik ouvre lui-même chaque couvercle : la main gauche le rouge, la droite le bleu ; elle tient le bord libre, le lève, puis revient.
       Au repos ses bras pendent derrière les boîtes ; le bras qui travaille passe devant. */
    const poids=(t0,t1)=>T<t1?passe(T,t0-.55,t0):1-passe(T,t1+.05,t1+.7), wL=poids(s1+.5,s1+1.4), wR=poids(s2-.05,s2+.85);
    const main=(B,o,w,Rp,dx)=>{ const [X,py]=bordB(B,o,dx); return [mel(Rp[0],X,w*w),mel(Rp[1],py+4,Math.sqrt(w))]; };   /* la main monte d'abord le long du corps, puis va au couvercle : jamais sur les pièces */
    malikCC(c,MC.x,MC.y,MC.s,T,{bras:wL>0&&wR>0?false:wL>0?'d':wR>0?'g':true,mg:locM(REPOS[0]),md:locM(REPOS[1])}); TABLE(c);
    /* 01 : les pièces rouges, une à une ; « pas les mêmes formes » : leurs bords ; « toutes rouges » ; « la boîte du rouge » */
    const lF=lumGF(T,tFor1-.1,tFor1+1.1), lT=lumGF(T,tTou1-.1,tRou1+1.2), lb1=lumGF(T,tBoi1-.1,tBoi1+1.4);
    boiteCC(c,BR,{ouvre:oR,lum:lb1,dedans:d=>ROUGES.forEach(([ty,x,y,t],i)=>{ const n=[tCar1,tTri1,tDis1][i], l=Math.max(lumGF(T,n-.1,n+1),lT), F={type:ty,x,y,t};
      piece(d,F,'rouge',{l,cotes:ty==='disque'?[]:cotesGF(ty==='carre'?4:3,[0,1,2,3],lF),tour:ty==='disque'?lF:0}); })});
    /* 02 : que des triangles (leurs côtés), tous bleus (ils brillent) */
    const lc=Math.max(lumGF(T,tTri2-.1,tTri2+1.2),lumGF(T,tTri2b-.1,tTri2b+1)), lB=Math.max(lumGF(T,tBle2-.1,tBle2+1.2),lumGF(T,tBle2b-.1)), lb2=lumGF(T,tDed2-.15,tDed2+1);
    boiteCC(c,BB,{ouvre:oB,lum:lb2,dedans:d=>BLEUS.forEach(F=>piece(d,F,'bleu',{l:lB,cotes:cotesGF(3,[0,1,2],lc)}))});
    const co=coudeCC(MC.x,MC.y,MC.s);   /* la main tient le couvercle à 150 px du bord intérieur : loin du visage */
    if(wL>0) malikCC(c,MC.x,MC.y,MC.s,T,{corps:false,bras:'g',coude:co,mg:locM(main(BR,oR,wL,REPOS[0],130))});
    if(wR>0) malikCC(c,MC.x,MC.y,MC.s,T,{corps:false,bras:'d',coude:co,md:locM(main(BB,oB,wR,REPOS[1],-130))}); }

  /* ---------- les questions : la boîte à gauche, les trois pièces sur un plateau (la carte est à droite, x > 1280) ---------- */
  const BQ={x:280,w:460,h:340}, PQ={x:1030,w:490,h:220}, cel=(i,j)=>caseB(BQ,i,j,2,2), [XS,YS]=cel(1,0), YP=caseB(PQ,0,0,1,1)[1];
  const VERTS=[['carre',...cel(0,0),120],['rectangle',...cel(0,1),160],['disque',...cel(1,1),120]].map(([type,x,y,t])=>({type,x,y,t,r:1.8}));
  const TRI_H=140*Math.sqrt(3)/2, C1=[['jaune',{type:'triangle',x:880,y:YP+TRI_H/6,t:140}],['vert',{type:'triangle',x:1030,y:YP+TRI_H/6,t:140}],['bleu',{type:'carre',x:1180,y:YP,t:115}]];
  const JAUNES=[cel(0,0),cel(0,1),cel(1,1)].map(([x,y])=>({type:'carre',x,y,t:110}));
  const C2=[['jaune',{type:'carre',x:880,y:YP,t:110,a:.5}],['rouge',{type:'carre',x:1030,y:YP,t:110}],['jaune',{type:'disque',x:1180,y:YP,t:125}]];
  const DANS1={type:'triangle',x:XS,y:YS+TRI_H/6,t:140}, DANS2={type:'carre',x:XS,y:YS,t:110};
  const O1={dirs:[2,2,2]}, O2={dirs:[2,2,2],tourne:[1,0,0]};   /* les pastilles sous leur pièce */
  function question1(c,T,enR){ MUR(c); etagereCC(c);
    const lb=enR?Math.max(lumGF(T,tCouR-.1,tCouR+1.3),lumGF(T,tVerR-.1,tCouR-.3)):lumGF(T,tVert0-.1,tCarQ-.3), lv=enR?lumGF(T,tVerR-.1,tCouR+1.2):0;
    const lq=[tCarQ,tRecQ,tDisQ].map((t,i)=>enR?lv:lumGF(T,t-.1,t+1.05));
    const lc=enR?[lumGF(T,tJauR-.1,tJauR+1.5),Math.max(lv,lumGF(T,tTriR-.1,tTriR+.9)),lumGF(T,tBleR-.1,tBleR+1.5)]:cq1.map(t=>lumGF(T,t-.1,t+1.05)), lf=enR?lumGF(T,tForR-.1,tForR+1.3):0;
    const B=C1[1][1], quand=[tTriR-1.25,tTriR-.55,tTriR-.45,tVaR+.55];
    const P=enR?porteCC(T,B,DANS1,quand,TRI_H*2/3-10,50):{F:B,...REPOSQ}, dessinB=d=>piece(d,P.F,'vert',{l:lc[1],cotes:cotesGF(3,[0,1,2],lf)});
    corpsQ(c,T,P); TABLE(c);
    boiteCC(c,BQ,{lum:lb,dedans:d=>{ VERTS.forEach((G,i)=>piece(d,G,'vert',{l:lq[i]})); if(enR&&T>=quand[3]) dessinB(d); }});
    boiteCC(c,PQ,{plateau:true,dedans:d=>C1.forEach(([k,G],i)=>{ if(i!==1||!enR) piece(d,G,k,{l:lc[i]}); })});
    if(enR&&T<quand[3]) dessinB(c);
    K.pastilles(c,T,0,C1.map(v=>v[1]),O1); brasQ(c,T,P); }
  function question2(c,T,enR){ MUR(c); etagereCC(c);
    const lb=enR?0:Math.max(lumGF(T,tCarsQ-.1,tJauQ+1.1),lumGF(T,tForQ-.1,tCouQ+1.1)), lj=enR?0:lumGF(T,tJauQ-.1,tJauQ+1.1);
    const lc=enR?[Math.max(lumGF(T,tCarS-.1,tCarS+.6),lumGF(T,tJauS-.1,tJauS+1.4)),lumGF(T,tRouS-.15,tRouS+3),lumGF(T,tDisS-.1,tDisS+3)]:cq2.map(t=>lumGF(T,t-.1,t+1.05));
    const lcot=enR?lumGF(T,t4-.08,tJauS-.2):0, lfr=enR?lumGF(T,tForS-.1,tForS+1.4):0, ltr=enR?lumGF(T,tFor2S-.1,tFor2S+1.2):0;
    /* le carré penché : Malik vient devant lui, pose la main dessus, le redresse (rotation pure), lâche ; puis il le reprend, marche et le pose dans la boîte */
    const A0=C2[0][1], dr=passe(T,tPen+.55,tCarS-.12), A1={...A0,a:mel(A0.a,0,dr)}, P2=[tJauS+.15,tJauS+.6,tJauS+.65,tRouS-.3];
    const dessinA=(d,F)=>piece(d,F,'jaune',{l:lc[0],cotes:cotesGF(4,[0,1,2,3],lcot)});
    let P; if(!enR) P={F:A0,...REPOSQ};
    else if(T<P2[0]){ const v=T<tCarS+.11?passe(T,tPen-.95,tPen-.25):1-passe(T,tCarS+.16,tCarS+.76); P={F:A1,vD:v,vG:0,md:mainQ(1,v,[A1.x,A1.y-mel(64,45,dr)],true)}; }
    else P=porteCC(T,{...A0,a:0},DANS2,P2,47,58,680);   /* le carré jaune est le premier : il n'a rien à enjamber, il reste bas */
    const dansBoite=enR&&T>=P2[3];
    corpsQ(c,T,P); TABLE(c);
    boiteCC(c,BQ,{lum:lb,dedans:d=>{ JAUNES.forEach(G=>piece(d,G,'jaune',{l:lj,cotes:cotesGF(4,[0,1,2,3],lfr)})); if(dansBoite) dessinA(d,P.F); }});
    boiteCC(c,PQ,{plateau:true,dedans:d=>C2.forEach(([k,G],i)=>{ if(i===0&&enR) return; piece(d,G,k,{l:lc[i],cotes:i===1?cotesGF(4,[0,1,2,3],lfr):[],tour:i===2?ltr:0}); })});
    if(enR&&!dansBoite){ dessinA(c,P.F); if(T<P2[0]&&T>=t4&&T<tJauS-.2) bulleNbGS(c,P.F.x,P.F.y-125,4,{r:46,z:zoom(T,t4,.3)}); }   /* le « 4 » au-dessus du carré, pas dessus */
    K.pastilles(c,T,1,C2.map(v=>v[1]),O2); brasQ(c,T,P); }

  /* ---------- 05 : deux tableaux et Ti Margo, pouce levé ---------- */
  const PAN=[[60,110,560,740],[690,110,560,740]];
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#fbefd9'); g.addColorStop(1,'#f3dfbd'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(214,180,130,.22)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,1080);
    for(const [x,y,w,h] of PAN){ forme(c,'#8b5a2b','#5c3317',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#fff9f0','#5c3317',4,boite(x,y,w,h,14)); }
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#d9a77a'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,940,1920,140); c.fillStyle='#a0673a'; c.fillRect(0,932,1920,10); },true);
  const BA1={x:340,w:510,h:300,y:710}, BA2={x:970,w:510,h:300,y:710}, yA=caseB(BA1,0,0,1,1)[1];
  const ROUGES5=[['carre',190,yA,124],['triangle',340,yA+20,150],['disque',490,yA,130]], BLEUS5=[[790,100],[925,144],[1100,184]].map(([x,t])=>({type:'triangle',x,y:yA+82-t*Math.sqrt(3)/6,t}));
  const TM5={x:1590,sol:930,ech:160,ry:-.08}, MAINS5=[[1590-170,700],[1590+225,550]];   /* le pouce levé plus écarté et plus bas : à plus de 40 px de l'œil */
  function appris(c,T){ D05(c); const L=[lumGF(T,tCouA-.1),lumGF(T,tDeuxA-.1)];
    PAN.forEach(([x,y,w,h],i)=>{ if(L[i]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=16*L[i]; c.beginPath(); c.roundRect(x-6,y-6,w+12,h+12,18); c.stroke(); c.restore(); } });
    const lr=lumGF(T,tCouA-.1,tForA-.2), lf=lumGF(T,tForA-.1,tDeuxA-.15), lb=lumGF(T,tDeuxA-.1);
    boiteCC(c,BA1,{dedans:d=>ROUGES5.forEach(([type,x,y,t])=>piece(d,{type,x,y,t},'rouge',{l:lr}))});
    boiteCC(c,BA2,{dedans:d=>BLEUS5.forEach(F=>piece(d,F,'bleu',{l:lb,cotes:cotesGF(3,[0,1,2],Math.max(lf,lb))}))}); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:250,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const R1F=q2, R2F=CUT;
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T>=CUT) return TM.salle; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=ap&&T<f) appris(c,T); else if(T>=CUT) finale(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s1) scenes12(c,T); else accroche(c,T); }
  /* ses deux mains au pixel voulu (même calcul que mainVersGF, pour les deux bras) */
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  function geste(P,T,g){ if(T>=f) return false; if(T>=ap){ mainsVers(P,...MAINS5,TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; } return false; }

  /* ---------- la carte : les mêmes pièces ---------- */
  const svg=([k,F])=>choixSvgGF({...F,t:F.t*1.25},{coul:k,ep:10},{w:330,h:222,k:.98});
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:R1F,choix:C1.map((v,i)=>[svg(v),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:R2F,choix:C2.map((v,i)=>[svg(v),cq2[i]])})];
  /* la miniature : la boîte du rouge et la boîte des triangles bleus, ouvertes, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-235,-147); c.scale(.735,.735); MUR(c); etagereCC(c); TABLE(c);
    boiteCC(c,BR,{dedans:d=>ROUGES.forEach(([type,x,y,t])=>piece(d,{type,x,y,t},'rouge'))}); boiteCC(c,BB,{dedans:d=>BLEUS.forEach(F=>piece(d,F,'bleu'))}); c.restore(); demandeCT(c,500,300,70,1); }
  miniPaysageGS(outils,s1+.5,`Ranger par couleur${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  /* salut LOCAL de Ti Margo (le salut commun monte la paume à hauteur de l'œil, contre la tête) : bras plus écarté, main moins haute, paume à plus de 40 px de la tête */
  const salutL=(P,T,t,d=1.4)=>{ const e=lisse(t*4)*lisse((d-t)*4); P.md.set(1.32,2.1+.5*e,.3); P.cd.set(1.0,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.36*e; };
  const joue0=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,R2F]],f,plein,geste});
  /* miniature : pouce levé LOCAL, bras écarté (le fier commun approche le pouce de la mâchoire) */
  const joue=(P,T,cam)=>{ joue0(P,T,cam); if(window.MINI){ P.gesteD='pouce'; P.md.set(1.3,2.2,.45); P.cd.set(.95,1.68,.14); return; } if(T>=f) salutL(P,T,T-f,K.FIN-f+1); else if(T<acc+1.4) salutL(P,T,T-acc,1.4); };
  return { clips,FIN,titre:'Les boîtes du fabricant de jeux',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,q1,r1,q2,r2,CUT,ap,f],question:questions[0],questions,jouer:joue };
};
