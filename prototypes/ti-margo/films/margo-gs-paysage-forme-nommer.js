/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 35 : « Le décor du théâtre » (notion « Les formes », micro gs_forme_nommer), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-nommer-paysage.json.
   Tout le film en PLEIN ÉCRAN, sur la même scène de théâtre : Martin, décorateur, en haut de son échelle ; la maison se construit
   d'une scène à l'autre : le toit (triangle), la lune (disque), la porte (rectangle), la fenêtre (carré). Ce qui est posé reste posé.
   Q1 : « le rectangle, pour faire la porte » ? A triangle rouge, B rectangle vert couché, C disque bleu → B.
   Q2 : « le carré, pour faire la fenêtre » ? A rectangle jaune, B triangle orange, C carré violet penché → C.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire ; 3 et 4 seulement quand la voix les dit.
   ============================================================ */
FILMS['forme-nommer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':18.3,'01-noms':15.955,'02-toit':12.54,'03-question':19.585,'03b-reponse':16.265,'04-question':19.96,'04b-reponse':19.85,'05-appris':9.4,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-noms':1.5,'02-toit':1.5,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':2.4,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tMar=m0('Martin'), tMai=m0('maisons'), tCha=m0('châteaux'), tFor=m0('forêts'), tHaut=m0('haut'), tFo0=m0('forme'), tLui=m0('lui');
  const m1=m('01-noms'), tCar=m1('carré'), t4=m1('quatre'), tRec=m1('rectangle'), tL1=m1('deux'), tC1=m1('deux',2), tTri=m1('triangle'), t3=m1('trois'), tDis=m1('disque'), tSom=m1('sommet'), tRou=m1('roule');
  const m2=m('02-toit'), tDo1=m2('donne-moi'), tTr2=m2('triangle'), tTi1=m2('Tiens'), tToit=m2('toit'), tMa2=m2('maison'), tDo2=m2('donne-moi',2), tDi2=m2('disque'), tTi2=m2('Tiens',2), tLune=m2('lune');
  const mq=m('03-question'), tPorQ=mq('porte'), cq1=['rouge','verte','bleue'].map(w=>mq(w));
  const mr=m('03b-reponse'), tVer=mr('verte'), tLo=mr('deux'), tCo=mr('deux',2), tReR=mr('rectangle'), tCou=mr('couché'), tRed=mr('redresse'), tPor=mr('porte'), tRouR=mr('rouge'), tTrR=mr('triangle'), tBle=mr('bleue'), tDiR=mr('disque');
  const mq2=m('04-question'), tFenQ=mq2('fenêtre'), cq2=['jaune','orange','violette'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tVio=ms('violette'), t4s=ms('quatre'), tPen=ms('penché'), tRe2=ms('redresse'), tFen=ms('fenêtre'), tJau=ms('jaune'), tLoJ=ms('deux'), tOra=ms("l'orange"), t3s=ms('trois'), tDec=ms('décor'), tSpe=ms('spectacle');
  const mA=m('05-appris'), noms5=['carré','rectangle','triangle','disque'].map(w=>mA(w)), tJeS=mA('sais'), tPeA=mA('penchés');
  const finTitre=tMar-.25; let T_=0; const bulle=(c,x,y,n,t,r=54)=>bulleNbGS(c,x,y,n,{r,z:zoom(T_,t,.3)});
  const passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, courbe=(A,B,C,u)=>[0,1].map(i=>(1-u)*(1-u)*A[i]+2*u*(1-u)*B[i]+u*u*C[i]);
  const dore=(c,l)=>{ if(l>.02){ c.shadowColor=`rgba(255,212,59,${l})`; c.shadowBlur=50; } };

  /* ---------- les pièces : une couleur par pièce, gardée tout le film (suffixe DT) ---------- */
  const PIECES={carre:['#3bc9db','#0b6573'],rectangle:['#c98a55','#5c3317'],triangle:['#ff6b9d','#8f1547'],disque:['#fff0b3','#a07400']};
  /* les cratères de la lune : ils montrent que le disque tourne quand il roule */
  const crateres=(c,F)=>{ c.fillStyle='rgba(214,170,60,.75)'; for(const [u,v,r] of [[0,-.29,.1],[.24,.12,.065],[-.2,.16,.05]]){ c.beginPath(); c.arc(u*F.t,v*F.t,r*F.t,0,7); c.fill(); } };
  const piece=(c,F,o={})=>{ const n=F.type; formeGF(c,F,{coul:PIECES[n][0],bord:PIECES[n][1],ep:16,decor:n==='disque'?crateres:null,...o}); };
  const HT=.7, tri=(x,y,t,a=0)=>({type:'triangle',x,y,t,h:t*HT,a});
  const ombre=(c,x,y,w)=>{ c.save(); c.fillStyle='rgba(30,12,4,.3)'; c.beginPath(); c.ellipse(x,y,w,12,0,0,7); c.fill(); c.restore(); };

  /* ---------- la scène ---------- */
  const SOL=735, HX=980, MURH=405, MX=300, MY=540, MS=1.05;
  const TOIT=tri(HX,MURH-500*HT/3,500), LUNE={type:'disque',x:640,y:165,t:190,a:0}, PORTE={type:'rectangle',x:872,y:SOL-119,t:230,r:1.8,a:PI/2}, FEN={type:'carre',x:1086,y:528,t:138,a:0};
  const plancher=(c,y0,cx=960)=>{ const g=c.createLinearGradient(0,y0,0,1080); g.addColorStop(0,'#9c6236'); g.addColorStop(1,'#cf9560'); c.fillStyle=g; c.fillRect(0,y0,1920,1080-y0); c.strokeStyle='rgba(70,35,12,.35)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(cx+k*125,y0); c.lineTo(cx+k*225,1080); c.stroke(); } c.fillStyle='rgba(60,28,8,.35)'; c.fillRect(0,y0,1920,7); };
  const FOND=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#16235a'); g.addColorStop(.7,'#33509f'); g.addColorStop(1,'#5a78c4'); c.fillStyle=g; c.fillRect(0,0,1920,SOL);
    c.fillStyle='#2b6b52'; c.beginPath(); c.moveTo(0,650); c.quadraticCurveTo(420,540,900,640); c.quadraticCurveTo(1300,640,1500,440); c.quadraticCurveTo(1690,330,1920,450); c.lineTo(1920,SOL); c.lineTo(0,SOL); c.closePath(); c.fill(); plancher(c,SOL); },true);
  /* les rideaux rouges, devant : ouverts sur les côtés, la frise en haut */
  const RIDEAUX=decorGF(c=>{ for(const g of [0,1]){ c.save(); if(g){ c.translate(1920,0); c.scale(-1,1); } for(let k=0;k<3;k++){ const x=k*38-10, d=c.createLinearGradient(x,0,x+44,0); d.addColorStop(0,'#8f1020'); d.addColorStop(.5,'#d6293e'); d.addColorStop(1,'#8f1020'); c.fillStyle=d; c.beginPath(); c.moveTo(x,0); c.lineTo(x+46,0); c.quadraticCurveTo(x+34,520,x+40-k*6,860); c.lineTo(x-6,860); c.closePath(); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-10,846,108,16,6); c.fill(); c.restore(); }
    for(let k=0;k<16;k++){ const x=k*120, d=c.createLinearGradient(x,0,x+120,0); d.addColorStop(0,'#a01526'); d.addColorStop(.5,'#e03a4e'); d.addColorStop(1,'#a01526'); c.fillStyle=d; c.beginPath(); c.moveTo(x,0); c.lineTo(x+120,0); c.lineTo(x+120,12); c.quadraticCurveTo(x+60,52,x,12); c.closePath(); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.moveTo(x,12); c.quadraticCurveTo(x+60,52,x+120,12); c.stroke(); } },true);
  function etoiles(c,T,l){ c.save(); for(let k=0;k<44;k++){ const x=(k*197+60)%1920, y=60+(k*89)%440, b=.35+.35*Math.sin(T*1.3+k*2.1)+.35*l; c.fillStyle=`rgba(255,248,214,${Math.max(.12,Math.min(1,b))})`; c.beginPath(); c.arc(x,y,2.5+k%3*1.3+l*1.6,0,7); c.fill(); } c.restore(); }
  /* le château peint : des tours à dômes ronds, des fenêtres en arc */
  function chateau(c,l){ const k=1+.07*l; c.save(); c.translate(1690,408); c.scale(k,k); c.lineWidth=5; c.strokeStyle='#4b3a86'; dore(c,l); const tour=(x,w,h,coul)=>{ c.fillStyle=coul; c.beginPath(); c.moveTo(x-w/2,0); c.lineTo(x-w/2,-h); c.quadraticCurveTo(x-w/2,-h-w*.75,x,-h-w*.95); c.quadraticCurveTo(x+w/2,-h-w*.75,x+w/2,-h); c.lineTo(x+w/2,0); c.closePath(); c.fill(); c.stroke(); };
    tour(0,120,150,'#b9a7f0'); tour(-92,66,120,'#cdbff7'); tour(92,66,120,'#cdbff7'); c.shadowBlur=0; tour(0,50,205,'#cdbff7');
    c.fillStyle=l>.3?'#ffe066':'#5a479e'; for(const [x,y,r] of [[-92,-92,10],[92,-92,10],[0,-190,9],[-30,-110,11],[30,-110,11]]){ c.beginPath(); c.arc(x,y,r,PI,0); c.lineTo(x+r,y+18); c.lineTo(x-r,y+18); c.closePath(); c.fill(); } c.beginPath(); c.arc(0,-34,24,PI,0); c.lineTo(24,0); c.lineTo(-24,0); c.closePath(); c.fill(); c.restore(); }
  /* la forêt peinte : des arbres ronds */
  function foret(c,l){ for(const [x,y,s] of [[520,SOL,1],[655,SOL,.78],[1290,SOL,.95],[1415,SOL,.72]]){ const k=s*(1+.08*l); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#7a4a26'; c.strokeStyle='#4d2c12'; c.lineWidth=5; c.beginPath(); c.moveTo(-14,0); c.lineTo(-9,-110); c.lineTo(9,-110); c.lineTo(14,0); c.closePath(); c.fill(); c.stroke(); dore(c,l); c.fillStyle='#3f9a55'; c.strokeStyle='#1d5a30'; c.beginPath(); for(const [u,v,r] of [[0,-215,58],[-52,-165,50],[52,-165,50],[0,-140,56]]){ c.moveTo(u+r,v); c.arc(u,v,r,0,7); } c.stroke(); c.fill(); c.shadowBlur=0; c.fillStyle='rgba(255,255,255,.16)'; c.beginPath(); c.arc(-18,-225,24,0,7); c.fill(); c.restore(); } }
  /* la maison : un mur de bois peint ; la marche attend la porte, le bac à fleurs attend la fenêtre */
  function maison(c,l=0){ c.save(); const x0=HX-210, w=420; dore(c,l); c.fillStyle='#ffe3b3'; c.fillRect(x0,MURH,w,SOL-MURH); c.shadowBlur=0; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.strokeRect(x0,MURH,w,SOL-MURH);
    c.strokeStyle='rgba(190,130,60,.4)'; c.lineWidth=5; c.lineCap='round'; for(const [x,y] of [[800,440],[935,452],[1060,430],[1140,470],[985,520],[800,690],[1000,690],[1130,700],[960,625]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-10,x+36,y); c.stroke(); }
    /* la marche */ c.fillStyle='#adb5bd'; c.strokeStyle='#5c636a'; c.lineWidth=5; c.beginPath(); c.ellipse(PORTE.x,SOL+3,96,15,0,0,7); c.fill(); c.stroke();
    /* le bac à fleurs */ const by=FEN.y+FEN.t/2+16; c.lineCap='butt'; for(let k=0;k<5;k++){ const x=FEN.x-60+k*30; c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(x,by+24); c.lineTo(x,by+6); c.stroke(); c.fillStyle=['#ff8787','#ffffff','#ffa8d8','#ffffff','#ff8787'][k]; for(let j=0;j<5;j++){ c.beginPath(); c.arc(x+8*Math.cos(j*1.257),by+2+8*Math.sin(j*1.257),7,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,by+2,5,0,7); c.fill(); }
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.moveTo(FEN.x-82,by+18); c.lineTo(FEN.x+82,by+18); c.lineTo(FEN.x+66,by+54); c.lineTo(FEN.x-66,by+54); c.closePath(); c.fill(); c.stroke();
    /* les buissons */ c.fillStyle='#4cae5f'; c.strokeStyle='#1d5a30'; c.lineWidth=6; for(const x of [HX-222,HX+222]){ c.beginPath(); for(const [u,v,r] of [[-28,-22,30],[28,-22,30],[0,-44,34]]){ c.moveTo(x+u+r,SOL+v); c.arc(x+u,SOL+v,r,0,7); } c.stroke(); c.fill(); } c.restore(); }
  const poignee=(c,F)=>{ c.fillStyle='#ffd43b'; c.strokeStyle='#145222'; c.lineWidth=4; c.beginPath(); c.arc(F.t*.02,-F.t*.16,10,0,7); c.fill(); c.stroke(); };
  /* la lumière de la fenêtre : dedans, au milieu ; la pièce reste violette */
  const lumiere=l=>(c,F)=>{ const g=c.createRadialGradient(0,0,4,0,0,F.t*.62); g.addColorStop(0,`rgba(255,244,190,${.95*l})`); g.addColorStop(.45,`rgba(255,226,110,${.6*l})`); g.addColorStop(1,'rgba(255,226,110,0)'); c.fillStyle=g; c.fillRect(-F.t,-F.t,2*F.t,2*F.t); };
  const corde=(c,x,y)=>{ c.save(); c.strokeStyle='#e9d8a6'; c.lineWidth=5; c.beginPath(); c.moveTo(x,-10); c.lineTo(x,y); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.restore(); };

  /* ---------- Martin, tout en haut de son échelle ; main = où va sa main libre ; parle = sa bouche s'ouvre ---------- */
  function echelleDT(c){ const base=890, rail=(g,y)=>MX+g*(66+34*(y-340)/(base-340)); ombre(c,MX,base,150); c.save(); c.lineCap='round';
    c.strokeStyle='#7a4a22'; c.lineWidth=13; for(const g of [-1,1]){ c.beginPath(); c.moveTo(MX+g*60,MY+8); c.lineTo(MX+g*124,base-22); c.stroke(); }
    for(const [k,w] of [['#6b3f1a',22],['#e0a458',14]]){ c.strokeStyle=k; for(const g of [-1,1]){ c.lineWidth=w; c.beginPath(); c.moveTo(rail(g,340),340); c.lineTo(rail(g,base),base); c.stroke(); } for(let y=MY+8;y<base-20;y+=62){ c.lineWidth=w+2; c.beginPath(); c.moveTo(rail(-1,y),y); c.lineTo(rail(1,y),y); c.stroke(); } } c.restore(); }
  function martinDT(c,T,main,parle=false){ echelleDT(c); const s=MS, X=u=>MX+u*s, Y=v=>MY+v*s, hoche=parle?3*Math.sin(T*7):0; c.save(); c.lineJoin='round';
    /* jambes, chaussures sur le barreau */ c.fillStyle='#2b4c9b'; c.strokeStyle='#17295c'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.rect(X(g*18-13),Y(-130),26*s,122*s); c.fill(); c.stroke(); } c.fillStyle='#5c3317'; c.strokeStyle='#2b1708'; for(const g of [-1,1]){ c.beginPath(); c.roundRect(X(g*21-19),Y(-16),38*s,18*s,7); c.fill(); c.stroke(); }
    /* le pull, la salopette */ c.fillStyle='#ffd166'; c.strokeStyle='#8a5a00'; c.beginPath(); c.moveTo(X(-42),Y(-288)); c.lineTo(X(42),Y(-288)); c.lineTo(X(52),Y(-118)); c.lineTo(X(-52),Y(-118)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#2b4c9b'; c.strokeStyle='#17295c'; c.beginPath(); c.moveTo(X(-28),Y(-244)); c.lineTo(X(28),Y(-244)); c.lineTo(X(32),Y(-190)); c.lineTo(X(53),Y(-178)); c.lineTo(X(54),Y(-108)); c.lineTo(X(-54),Y(-108)); c.lineTo(X(-53),Y(-178)); c.lineTo(X(-32),Y(-190)); c.closePath(); c.fill(); c.stroke(); c.lineWidth=9; for(const g of [-1,1]){ c.beginPath(); c.moveTo(X(g*22),Y(-242)); c.lineTo(X(g*30),Y(-286)); c.stroke(); }
    /* un pinceau dans la poche */ c.fillStyle='#e0a458'; c.fillRect(X(4),Y(-252),8*s,44*s); c.fillStyle='#ff6b9d'; c.beginPath(); c.roundRect(X(1),Y(-272),14*s,24*s,6); c.fill(); c.fillStyle='#3d63bd'; c.strokeStyle='#17295c'; c.lineWidth=4; c.beginPath(); c.roundRect(X(-20),Y(-222),42*s,34*s,6); c.fill(); c.stroke();
    /* la tête */ const hy=v=>Y(v)+hoche; c.fillStyle='#d99a6c'; c.strokeStyle='#8a5530'; c.lineWidth=3; c.beginPath(); c.arc(X(0),hy(-333),45*s,0,7); c.fill(); c.stroke(); c.fillStyle='#495057'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(X(g*42),hy(-340),9*s,20*s,0,0,7); c.fill(); }
    c.fillStyle='#7048e8'; c.strokeStyle='#3b1f8f'; c.lineWidth=4; c.beginPath(); c.moveTo(X(-46),hy(-354)); c.quadraticCurveTo(X(-66),hy(-404),X(-4),hy(-404)); c.quadraticCurveTo(X(62),hy(-404),X(46),hy(-354)); c.quadraticCurveTo(X(0),hy(-370),X(-46),hy(-354)); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(X(-4),hy(-404)); c.lineTo(X(2),hy(-415)); c.stroke();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*15+3),hy(-338),7*s,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*15+6),hy(-341),2.6*s,0,7); c.fill(); }
    c.fillStyle='rgba(255,110,90,.4)'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*27),hy(-321),8*s,0,7); c.fill(); }
    if(parle){ c.fillStyle='#7a1f1f'; c.beginPath(); c.ellipse(X(2),hy(-311),11*s,(4+6*Math.abs(Math.sin(T*9)))*s,0,0,7); c.fill(); } else { c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(X(1),hy(-322),15*s,.25,PI-.25); c.stroke(); }
    brasDT(c,-1,[MX-66,352]); if(main) brasDT(c,1,main); c.restore(); }
  function brasDT(c,g,[hx,hy]){ const ex=MX+g*36*MS, ey=MY-274*MS, cx=(ex+hx)/2+g*16, cy=(ey+hy)/2+8; c.save(); c.lineCap='round'; for(const [k,w] of [['#8a5a00',30],['#ffd166',23]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); } c.fillStyle='#d99a6c'; c.strokeStyle='#8a5530'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,17,0,7); c.fill(); c.stroke(); c.restore(); }
  const REPOS=[MX+112,352], TEND=[424,424], MONTRE=[MX+165,300], entreP=(a,b,u)=>[mel(a[0],b[0],u),mel(a[1],b[1],u)], coucou=T=>[MX+118+16*Math.sin(T*9),196];

  /* toute la scène ; les options disent ce qui est posé, et ce qui brille */
  function decorDT(c,T,{toit=0,lune=0,porte=0,fen=0,main=REPOS,parle=false,lMai=0,lCha=0,lFor=0,fete=0,lT=0,lP=0,lF=0}={}){ FOND(c); etoiles(c,T,fete); chateau(c,lCha); foret(c,lFor);
    if(fete>0){ c.save(); c.globalCompositeOperation='lighter'; for(const [x,x1,k] of [[260,700,0],[1470,1330,1]]){ const v=x1+60*Math.sin(T*.9+k*2), g=c.createLinearGradient(x,0,v,SOL+120); g.addColorStop(0,`rgba(255,240,180,${.42*fete})`); g.addColorStop(1,'rgba(255,240,180,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(x-22,0); c.lineTo(x+22,0); c.lineTo(v+240,SOL+170); c.lineTo(v-240,SOL+170); c.closePath(); c.fill(); } c.restore(); }
    if(lune){ corde(c,LUNE.x,LUNE.y-LUNE.t/2); piece(c,{...LUNE,a:ALUNE}); }
    maison(c,lMai); if(toit) piece(c,TOIT,{lueur:lT}); if(porte) formeGF(c,PORTE,{coul:'vert',ep:14,decor:poignee,lueur:lP}); if(fen) formeGF(c,FEN,{coul:'violet',ep:14,decor:lumiere(fen),lueur:lF});
    martinDT(c,T,main,parle); }

  /* ---------- 00 et 02 : les pièces debout sur le plancher ---------- */
  const BAS=1000, ep2=8, F0={triangle:tri(500,BAS-240*HT/3-ep2,240),disque:{type:'disque',x:228,y:BAS-95-ep2,t:190,a:0},carre:{type:'carre',x:1180,y:BAS-75-ep2,t:150,a:0},rectangle:{type:'rectangle',x:1352,y:BAS-99-ep2,t:198,r:1.8,a:PI/2}};
  const debout=(c,L,l=()=>0)=>L.forEach(n=>{ const F=F0[n]; ombre(c,F.x,BAS+2,F.type==='rectangle'?70:F.t*.52); piece(c,F,{lueur:l(n)}); });
  function accroche(c,T){ const salue=lumGF(T,tMar,tMar+1.8,.3,.3), leve=lumGF(T,tHaut,tHaut+1.6,.3,.3), tend=lumGF(T,tLui-.2,1e9,.5), main=entreP(entreP(REPOS,coucou(T),Math.max(salue,leve)),TEND,tend);
    decorDT(c,T,{main,lMai:lumGF(T,tMai,tCha-.25),lCha:lumGF(T,tCha,tFor-.25),lFor:lumGF(T,tFor,tFor+1)}); const L=['disque','triangle','carre','rectangle']; debout(c,L,n=>{ const i=L.indexOf(n); return lumGF(T,tFo0-.5+i*.32,tFo0-.2+i*.32); }); RIDEAUX(c); }

  /* 01 : les quatre pièces en grand, sur le plancher ; le disque roule sans glisser */
  const B1=905, DX=160, GROS={carre:{type:'carre',x:630,y:B1-140-ep2,t:280,a:0},rectangle:{type:'rectangle',x:925,y:B1-162-ep2,t:324,r:1.8,a:PI/2},triangle:tri(1245,B1-336*HT/3-ep2,336),disque:{type:'disque',x:1595,y:B1-140-ep2,t:280,a:0}};
  const FOND1=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,760); g.addColorStop(0,'#1b2a66'); g.addColorStop(1,'#5a78c4'); c.fillStyle=g; c.fillRect(0,0,1920,760); for(let k=0;k<16;k++){ const x=k*120, d=c.createLinearGradient(x,0,x+120,0); d.addColorStop(0,'rgba(10,18,60,.34)'); d.addColorStop(.5,'rgba(255,255,255,.07)'); d.addColorStop(1,'rgba(10,18,60,.34)'); c.fillStyle=d; c.fillRect(x,0,120,760); } plancher(c,760); },true);
  const roule=T=>passe(T,tRou-.1,tRou+1.15)-passe(T,tRou+1.3,s2-.1);
  function noms(c,T){ FOND1(c); const u=roule(T); for(const n of ['carre','rectangle','triangle','disque']) ombre(c,GROS[n].x+(n==='disque'?DX*u:0),B1+2,n==='rectangle'?110:155);
    const lc=lumGF(T,t4,tRec-.7), l3=lumGF(T,t3,tDis-.7);
    piece(c,GROS.carre,{ep:18,cotes:cotesGF(4,[0,1,2,3],lc),lueur:lumGF(T,tCar,t4-.15)}); piece(c,GROS.rectangle,{ep:18,cotes:[0,1,2,3].map(k=>k%2?lumGF(T,tC1,tTri-.7):lumGF(T,tL1,tC1-.05)),lueur:lumGF(T,tRec,tL1-.15)});
    piece(c,GROS.triangle,{ep:18,cotes:cotesGF(3,[0,1,2],l3),lueur:lumGF(T,tTri,t3-.15)}); const D={...GROS.disque,x:GROS.disque.x+DX*u,a:DX*u/140}; piece(c,D,{ep:18,lueur:lumGF(T,tDis,tRou-.3)}); lumiereTourGF(c,D,entreE(T,tDis+.5,tSom+.55),18);
    if(T>=t4&&T<tRec-.7) bulle(c,GROS.carre.x,GROS.carre.y,4,t4,64); if(T>=t3&&T<tDis-.7) bulle(c,GROS.triangle.x,GROS.triangle.y+6,3,t3,54); }

  /* 02 : Ti Margo tend la pièce, Martin l'attrape ; une corde des cintres la porte à sa place */
  const DON=[500,440], tP1=tTr2+.25, tV1=tTi1+.5, tA1=tToit-.05, tR0=tDi2-.05, tR1=tDi2+.7, tV2=tTi2+.45, tA2=tLune-.15, XR=500, ALUNE=(XR-F0.disque.x)/95, MI=s2+6;
  function vol(T){ /* où est chaque pièce ; h = où la main de Ti Margo la tient */
    let P=F0.triangle, D=F0.disque; const u=passe(T,tP1,tTi1-.1), v=passe(T,tV1,tA1), w=passe(T,tR1,tTi2-.05);
    if(T<tV1) P=melangeGF(P,{...P,x:DON[0],y:DON[1]},u); else { const [x,y]=courbe(DON,[540,170],[TOIT.x,TOIT.y],v); P=tri(x,y,mel(240,TOIT.t,v)); }
    if(T<tR1){ const x=mel(F0.disque.x,XR,passe(T,tR0,tR1)); D={...D,x,a:(x-F0.disque.x)/95}; } else if(T<tV2) D={...D,a:ALUNE,x:XR,y:mel(D.y,DON[1]-22,w)}; else { const [x,y]=courbe([XR,DON[1]-22],[540,200],[LUNE.x,LUNE.y],passe(T,tV2,tA2)); D={...D,x,y,a:ALUNE}; }
    return {P,D,h:T<MI?[P.x+52,P.y+mel(-28,34,u)]:[D.x+60,D.y+mel(-20,46,w)]}; }
  const tient=T=>T<MI?Math.min(passe(T,tP1-.45,tP1),1-passe(T,tV1+.02,tV1+.4)):Math.min(passe(T,tR1-.35,tR1),1-passe(T,tV2+.02,tV2+.4));
  function toitLune(c,T){ const {P,D}=vol(T), pose1=T>=tA1, attr=Math.max(Math.min(passe(T,tDo1-.1,tDo1+.5),1-passe(T,tV1+.15,tV1+.6)),Math.min(passe(T,tDo2-.1,tDo2+.5),1-passe(T,tV2+.15,tV2+.6)));
    const parle=(T>=tDo1-.1&&T<tTr2+.7)||(T>=tDo2-.1&&T<tDi2+.6); decorDT(c,T,{main:null,parle,toit:pose1,lT:lumGF(T,tToit,tMa2-.05),lMai:lumGF(T,tMa2,tMa2+.9)});
    debout(c,['carre','rectangle']); if(T<tP1) ombre(c,P.x,BAS+2,125); if(T<tR1) ombre(c,D.x,BAS+2,99);
    /* la corde descend jusqu'à la pièce, puis remonte (le toit) ou reste (la lune) */
    if(T>=tTi1-.35&&T<tA1+.9) corde(c,P.x,mel(-20,P.y-P.h*2/3-6,passe(T,tTi1-.35,tTi1+.35)-passe(T,tA1+.2,tA1+.9)));
    if(T>=tTi2-.35) corde(c,D.x,mel(-20,D.y-D.t/2,passe(T,tTi2-.35,tTi2+.35)));
    if(!pose1) piece(c,P,{lueur:lumGF(T,tTr2,tTr2+.5)}); const lu=lumGF(T,tLune,tLune+1.4); piece(c,{...D,t:D.t*(1+.08*lu)},{lueur:Math.max(lumGF(T,tDi2-.2,tDi2+.2),lu)}); brasDT(c,1,entreP(REPOS,TEND,attr)); RIDEAUX(c); }
  /* la main de Ti Margo qui est à gauche de l'écran va au pixel (px, py) : mainVersGF en miroir ; l = 0 au repos, 1 à la pièce */
  function mainGaucheDT(P,px,py,{sol,ech},l){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; }
    const y=(Y+(HAUTEUR/2-py)/ech*k)/tl; P.mg.set(mel(-.82,mx,l),mel(2.14,y,l),mel(.34,mz,l)); P.cg.set(mel(-.72,-.45+mx*.45,l),1.62,mel(.12,.2,l)); }

  /* ---------- les questions : le grand panneau à pièces, devant la scène ---------- */
  const PAN=[14,730,1262,344], PANNEAU=decorGF(c=>{ const [x,y,w,h]=PAN; c.save(); c.shadowColor='rgba(20,8,2,.55)'; c.shadowBlur=30; c.fillStyle='#8a5530'; c.beginPath(); c.roundRect(x,y,w,h,20); c.fill(); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,20); c.stroke(); const g=c.createRadialGradient(645,900,60,645,900,700); g.addColorStop(0,'#fffdf5'); g.addColorStop(1,'#ffe9b8'); c.fillStyle=g; c.lineWidth=4; c.beginPath(); c.roundRect(x+16,y+14,w-32,h-28,12); c.fill(); c.stroke(); },true);
  const YC=904, XC=[218,660,1078], EP=18;
  const C1=[['rouge',{type:'triangle',x:XC[0]+14,y:YC+24,t:248,a:.2}],['vert',{type:'rectangle',x:XC[1],y:YC,t:300,r:1.8,a:0}],['bleu',{type:'disque',x:XC[2]-44,y:YC,t:232}]];
  const C2=[['jaune',{type:'rectangle',x:XC[0]+18,y:YC+21,t:280,r:1.8,a:-.24}],['orange',{type:'triangle',x:XC[1]+8,y:YC+22,t:248,a:-.24}],['violet',{type:'carre',x:XC[2]+6,y:YC,t:178,a:PI/4}]];
  const O1={dirs:[-2.5,-3.05,-.55],r:40,ep:EP}, O2={dirs:[-2.2,-2.7,-2.75],r:38,ep:EP,tourne:[0,0,1]};
  function questionDT(c,T,i){ const C=i?C2:C1, N=i?cq2:cq1, a=i?mq2:mq, tP=i?tFenQ:tPorQ, L=i?FEN:PORTE, tD=a('donne-moi'); decorDT(c,T,{toit:1,lune:1,porte:i,main:entreP(REPOS,MONTRE,lumGF(T,tD,tP+1.6,.4,.5)),parle:T>=tD-.1&&T<tP+.4}); demandeCT(c,L.x,L.y+(i?-4:-14),58,zoom(T,tP,.4)); RIDEAUX(c); PANNEAU(c);
    C.forEach(([k,F],j)=>{ const l=lumGF(T,N[j],N[j]+1.1); formeGF(c,{...F,t:F.t*(1+.05*l)},{coul:k,ep:EP,lueur:l}); }); K.pastilles(c,T,i,C.map(v=>v[1]),i?O2:O1); }
  /* la pièce se redresse sur place (rotation pure), puis va à sa place dans la maison, tenue par la main de Ti Margo ; elle rapetisse régulièrement */
  function porter(T,F,L,t0,t1,t2,t3,via){ const g=passe(T,t2,t3), D={...F,a:mel(F.a,L.a,passe(T,t0,t1))}; if(g<=0) return D; const [x,y]=courbe([F.x,F.y],via,[L.x,L.y],g); return {...L,x,y,t:mel(F.t,L.t,g)}; }
  function tenir(c,T,F,t0,t3,dir){ if(T<t0-.6||T>t3+.8) return; const v=1-passe(T,t0-.6,t0-.05)+passe(T,t3+.15,t3+.8); doigtGF(c,F.x+14+v*560*Math.cos(dir),F.y+F.t*.12+v*560*Math.sin(dir),1.05,dir); }
  function reponse1(c,T){ const R=C1[1][1], t0=tRed-.1, t2=tRed+.74, t3p=tPor-.02, F=porter(T,R,PORTE,t0,tRed+.72,t2,t3p,[760,650]), pose=T>=t3p;
    decorDT(c,T,{toit:1,lune:1,porte:pose?1:0,lP:lumGF(T,tPor,tRouR-.5),main:entreP(REPOS,coucou(T),lumGF(T,tPor,tPor+1.2,.3,.4))}); if(!pose) demandeCT(c,PORTE.x,PORTE.y-14,58,1-passe(T,t2,t2+.3)); RIDEAUX(c); PANNEAU(c);
    const lo=lumGF(T,tLo,tCo-.05), co=lumGF(T,tCo,tReR-.3), tous=lumGF(T,tReR,tCou-.8);
    formeGF(c,C1[0][1],{coul:'rouge',ep:EP,cotes:cotesGF(3,[0,1,2],lumGF(T,tTrR,tBle-.4)),lueur:lumGF(T,tRouR,tTrR-.1)}); formeGF(c,C1[2][1],{coul:'bleu',ep:EP,tour:lumGF(T,tDiR),lueur:lumGF(T,tBle,tDiR-.1)});
    if(T>=t2) formeGF(c,R,{coul:'vert',pointille:true,ep:9}); K.pastilles(c,T,0,C1.map(v=>v[1]),O1);
    if(!pose) formeGF(c,F,{coul:'vert',ep:mel(EP,14,passe(T,t2,t3p)),cotes:[0,1,2,3].map(k=>Math.max(tous,k%2?co:lo)),lueur:Math.max(lumGF(T,tVer,tLo-.1),lumGF(T,tCou,tCou+.8))}); tenir(c,T,F,t0,t3p,PI/2+.2); }
  function reponse2(c,T){ const V=C2[2][1], t0=tRe2-.1, t2=tRe2+.74, t3p=tFen-.02, F=porter(T,V,FEN,t0,tRe2+.72,t2,t3p,[1130,720]), pose=T>=t3p;
    decorDT(c,T,{toit:1,lune:1,porte:1,fen:pose?Math.max(.01,passe(T,tFen+.1,tFen+.9)):0,lF:lumGF(T,tFen,tJau-.5),main:entreP(REPOS,coucou(T),lumGF(T,tFen,tFen+1.2,.3,.4))}); if(!pose) demandeCT(c,FEN.x,FEN.y-4,58,1-passe(T,t2,t2+.3)); RIDEAUX(c); PANNEAU(c);
    formeGF(c,C2[0][1],{coul:'jaune',ep:EP,cotes:cotesGF(4,LONGS_GF,lumGF(T,tLoJ,tOra-.4)),lueur:lumGF(T,tJau,tLoJ-.1)}); formeGF(c,C2[1][1],{coul:'orange',ep:EP,cotes:cotesGF(3,[0,1,2],lumGF(T,t3s)),lueur:lumGF(T,tOra,t3s-.1)});
    if(T>=t2) formeGF(c,V,{coul:'violet',pointille:true,ep:9}); K.pastilles(c,T,1,C2.map(v=>v[1]),O2);
    if(!pose) formeGF(c,F,{coul:'violet',ep:mel(EP,14,passe(T,t2,t3p)),cotes:cotesGF(4,[0,1,2,3],lumGF(T,t4s,tPen-.6)),lueur:Math.max(lumGF(T,tVio,t4s-.1),lumGF(T,tPen,tPen+.8))}); if(T>=t4s&&T<tPen-.7) bulle(c,V.x,V.y,4,t4s,50); if(T>=t3s) bulle(c,C2[1][1].x,C2[1][1].y,3,t3s,42); tenir(c,T,F,t0,t3p,PI/2); }
  /* le décor est prêt */
  const tPl=tDec-.45;
  function pret(c,T){ const fete=T>=f?1:lumGF(T,tSpe-.3,1e9,.8); decorDT(c,T,{toit:1,lune:1,porte:1,fen:1,fete,main:entreP(REPOS,coucou(T),fete)}); RIDEAUX(c); }

  /* 05 : le grand panneau pend des cintres, les quatre pièces dessus ; elles s'allument à leur nom, puis se penchent */
  const P5=[590,96,1296,900], X5=[P5[0]+P5[2]*.26,P5[0]+P5[2]*.74], Y5=[P5[1]+P5[3]*.265,P5[1]+P5[3]*.735];
  const G5=[{type:'carre',x:X5[0],y:Y5[0],t:276,a:0},{type:'rectangle',x:X5[1],y:Y5[0],t:366,r:1.8,a:0},tri(X5[0],Y5[1]+22,336),{type:'disque',x:X5[1],y:Y5[1],t:290,a:0}], A5=[.5,-.45,.45,.9];
  const FOND5=decorGF(c=>{ FOND1(c); const [x,y,w,h]=P5; c.strokeStyle='#e9d8a6'; c.lineWidth=9; for(const u of [x+150,x+w-150]){ c.beginPath(); c.moveTo(u,0); c.lineTo(u,y+10); c.stroke(); } c.fillStyle='#8a5530'; c.strokeStyle='#4d2c12'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,24); c.fill(); c.stroke(); const g=c.createRadialGradient(x+w/2,y+h/2,60,x+w/2,y+h/2,760); g.addColorStop(0,'#fffdf5'); g.addColorStop(1,'#ffe9b8'); c.fillStyle=g; c.lineWidth=4; c.beginPath(); c.roundRect(x+18,y+18,w-36,h-36,14); c.fill(); c.stroke(); },true);
  function appris(c,T){ FOND5(c); const p=passe(T,tPeA-.75,tPeA+.35), fin=lumGF(T,tPeA,1e9); G5.forEach((F,i)=>{ const l=lumGF(T,noms5[i],i<3?noms5[i+1]-.15:tJeS), k=1+.07*l; piece(c,{...F,t:F.t*k,...(F.h?{h:F.h*k}:{}),a:F.a+A5[i]*p},{ep:20,tour:l,lueur:Math.max(l,fin*.9)}); }); }

  const TM={droite:{x:1600,sol:1010,ech:182,ry:-.05},noms:{x:172,sol:930,ech:150,ry:.12},don:{x:790,sol:1012,ech:182,ry:.02},appris:{x:255,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1010,ech:182,ry:0}};
  const plein=T=>T>=f?TM.droite:T>=ap?TM.appris:T>=tPl?TM.droite:T>=q1?TM.cache:T>=s2?TM.don:T>=s1?TM.noms:TM.droite;
  function dessiner(T){ T_=T; const c=K.fond; if(T>=f) pret(c,T); else if(T>=ap) appris(c,T); else if(T>=tPl) pret(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) questionDT(c,T,1); else if(T>=r1) reponse1(c,T); else if(T>=q1) questionDT(c,T,0); else if(T>=s2) toitLune(c,T); else if(T>=s1) noms(c,T); else accroche(c,T); }

  const svg=([k,F])=>choixSvgGF(F,{coul:k,ep:EP},{w:330,h:222,k:.74});
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:q2,choix:C1.map((v,i)=>[svg(v),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:tPl,choix:C2.map((v,i)=>[svg(v),cq2[i]])})];
  /* la miniature : la maison sans porte, et trois pièces à nommer */
  const mv=(F,k)=>formeSvgGF(F,{coul:k,ep:16}), mp=F=>formeSvgGF(F,{coul:PIECES[F.type][0],bord:PIECES[F.type][1],ep:16});
  miniPaysageGS(outils,s1+.5,`Quelle forme${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><defs><linearGradient id="nuitDT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a66"/><stop offset="1" stop-color="#5a78c4"/></linearGradient><clipPath id="cadreDT"><rect width="1000" height="560" rx="36"/></clipPath></defs><g clip-path="url(#cadreDT)"><rect width="1000" height="560" fill="url(#nuitDT)"/><rect y="500" width="1000" height="60" fill="#c58a55"/><rect x="98" y="262" width="284" height="240" fill="#ffe3b3" stroke="#8a5a2b" stroke-width="7"/><circle cx="240" cy="386" r="66" fill="#fff" stroke="#c2255c" stroke-width="9"/><text x="240" y="421" font-family="Segoe UI" font-weight="900" font-size="100" fill="#c2255c" text-anchor="middle">?</text>${mp(tri(240,183,340))}${mv({type:'rectangle',x:700,y:122,t:270,r:1.8,a:-.15},'vert')}${mv({type:'carre',x:566,y:378,t:150,a:PI/4},'violet')}${mv({type:'triangle',x:838,y:386,t:220,a:.24},'orange')}</g></svg></div>`);
  return { clips,FIN,titre:'Le décor du théâtre',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,tPl,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,tPl]],f,plein,
      geste:(P,T,g)=>{ if(T>=ap){ g.pouce(); return true; } if(T>=s2&&T<q1){ g.ouvre(); mainGaucheDT(P,...vol(T).h,TM.don,tient(T)); return true; } return false; }}) };
};
