/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 07 : « Les tapis de la tisserande » (micro ce1_figure_proprietes), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-proprietes-paysage.json.
   Alice, la tisserande (foulard, tablier, mètre ruban autour du cou, navette à la main), tisse des tapis sur son grand métier à tisser.
   Le rectangle : 4 angles droits (codes), « 3 m » de long, « 2 m » de large, les côtés d'en face ont la même longueur ; le carré : 4 angles droits, 4 côtés égaux.
   Q1 : tapis rectangle 5 m × 2 m, le long côté d'en face ? A 6 m, B 5 m, C 10 m → B. Q2 : tapis carré de 2 m de côté, les autres côtés ? → A 2 m chacun.
   Les tapis sont en MÈTRES (choix de la mère du 06/12). Dessins communs : figureFA, rectPtsFA, codeFA, coteFA (margo-dessins-ce1-figures.js).
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier : le mur crème à lattes, la plinthe, le plancher */
function atelierFa7PE(c){ c.fillStyle='#fbf0dc'; c.fillRect(-170,-40,1396,580);
  c.fillStyle='#f3e2c3'; for(let x=-170;x<1226;x+=110) c.fillRect(x,-40,8,580);
  c.fillStyle='#a5703f'; c.fillRect(-170,530,1396,16);
  c.fillStyle='#d9a066'; c.fillRect(-170,546,1396,260);
  c.strokeStyle='rgba(120,70,30,.28)'; c.lineWidth=3; for(let y=580;y<806;y+=34){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); } }
/* Le fond calme des explications : le plancher clair de l'atelier, vu d'en haut */
function fondFa7PE(c){ c.fillStyle='#ecd2ac'; c.fillRect(-170,-40,1396,840);
  for(let r=0;r<30;r++){ const y=-40+r*30, dec=(r%2)*150; for(let x=-170-dec;x<1226;x+=300){ c.fillStyle=(r+Math.floor((x+dec)/300))%2?'#e6c79c':'#efd8b4'; c.fillRect(x,y,298,28); } } }
/* UN TAPIS (vu d'en haut), coin haut gauche (x, y), w × h : laine de couleur, une bordure tissée, des rayures ; frange = 'lr' (franges à gauche et à droite) ou 'hb' */
function tapisFa7PE(c,x,y,w,h,{fond='#4dabf7',bande='#1864ab',frange='lr',lueur=0,ombre=true}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-26,y-26,w+52,h+52,24); c.fill(); }
  const fl=Math.min(22,Math.min(w,h)*.12); c.strokeStyle='#f1e3c8'; c.lineWidth=4; c.lineCap='round';
  if(frange==='lr') for(let yy=y+8;yy<=y+h-8;yy+=12){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x-fl,yy); c.moveTo(x+w,yy); c.lineTo(x+w+fl,yy); c.stroke(); }
  if(frange==='hb') for(let xx=x+8;xx<=x+w-8;xx+=12){ c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y-fl); c.moveTo(xx,y+h); c.lineTo(xx,y+h+fl); c.stroke(); }
  if(ombre){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+9,y+10,w,h); }
  c.fillStyle=fond; c.fillRect(x,y,w,h);
  const m=Math.min(w,h)*.1; c.strokeStyle=bande; c.lineWidth=Math.max(5,m*.45); c.strokeRect(x+m,y+m,w-2*m,h-2*m);
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=Math.max(3,m*.18);
  if(w>=h) for(let k=1;k<4;k++){ const yy=y+m+(h-2*m)*k/4; c.beginPath(); c.moveTo(x+m*1.8,yy); c.lineTo(x+w-m*1.8,yy); c.stroke(); }
  else for(let k=1;k<4;k++){ const xx=x+m+(w-2*m)*k/4; c.beginPath(); c.moveTo(xx,y+m*1.8); c.lineTo(xx,y+h-m*1.8); c.stroke(); } }
/* Le GRAND MÉTIER À TISSER (bois) : (x, y) = haut gauche, w × h ; les fils tendus du haut en bas, le tissu déjà tissé en bas, le peigne qui bat */
function metierFa7PE(c,x,y,w,h,{T=0,lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-28,y-28,w+56,h+56,30); c.fill(); }
  const B='#8a5a2b', b='#a5703f';
  /* les montants, les pieds, les traverses */
  c.fillStyle=B; c.fillRect(x,y,26,h); c.fillRect(x+w-26,y,26,h); c.fillRect(x-30,y+h-18,90,18); c.fillRect(x+w-60,y+h-18,90,18);
  c.fillStyle=b; c.fillRect(x-14,y+10,w+28,30); c.fillRect(x-14,y+h-120,w+28,34);
  /* les fils de chaîne (crème), du haut vers le tissu */
  const fy=y+h*.56, x0=x+40, x1=x+w-40; c.strokeStyle='#f8f0e0'; c.lineWidth=3;
  for(let fx=x0;fx<=x1;fx+=13){ c.beginPath(); c.moveTo(fx,y+40); c.lineTo(fx,y+h-120); c.stroke(); }
  /* le tissu déjà tissé : des rayures de couleur */
  const coul=['#1c7ed6','#fab005','#2b8a3e','#e8590c','#1c7ed6','#fab005'], hT=y+h-120-fy;
  for(let k=0;k<6;k++){ c.fillStyle=coul[k]; c.fillRect(x0-4,fy+hT*k/6,x1-x0+8,hT/6+1); }
  c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=2; for(let fx=x0;fx<=x1;fx+=13){ c.beginPath(); c.moveTo(fx,fy); c.lineTo(fx,y+h-120); c.stroke(); }
  /* le peigne (barre qui bat) et les lisses */
  const bat=Math.max(0,Math.sin(T*3))*14;
  c.fillStyle='#5c3d1e'; c.fillRect(x+16,fy-34-bat,w-32,20);
  c.fillStyle='rgba(92,61,30,.65)'; c.fillRect(x+16,y+h*.28,w-32,10); c.fillRect(x+16,y+h*.36,w-32,10);
  /* le rouleau du bas (tissu enroulé) */
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x+20,y+h-84,w-40,40,20); c.fill(); c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x+30,y+h-76,w-60,6); }
/* Une PELOTE de laine (cercle et ses fils) */
function peloteFa7PE(c,x,y,r,coul){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(let k=-2;k<=2;k++){ c.beginPath(); c.ellipse(x,y,r*.95,r*.3,k*.6,0,7); c.stroke(); } }
/* Le panier de pelotes, posé par terre : (x, yBas) = le milieu du bas */
function panierFa7PE(c,x,yBas){ peloteFa7PE(c,x-50,yBas-82,34,'#e64980'); peloteFa7PE(c,x+8,yBas-92,36,'#fab005'); peloteFa7PE(c,x+62,yBas-78,32,'#1c7ed6');
  c.fillStyle='#b5651d'; c.beginPath(); c.moveTo(x-110,yBas-80); c.lineTo(x+110,yBas-80); c.lineTo(x+90,yBas); c.lineTo(x-90,yBas); c.closePath(); c.fill();
  c.strokeStyle='#8a4a14'; c.lineWidth=4; for(let k=0;k<3;k++){ const yy=yBas-60+k*22; c.beginPath(); c.moveTo(x-104+k*6,yy); c.lineTo(x+104-k*6,yy); c.stroke(); } }
/* Un tapis ROULÉ, debout contre le mur : (x, yBas) = le bas gauche, largeur d, hauteur h */
function rouleauFa7PE(c,x,yBas,d,h,coul,bande){ c.fillStyle=coul; c.fillRect(x,yBas-h,d,h); c.fillStyle=bande; c.fillRect(x,yBas-h*.7,d,10); c.fillRect(x,yBas-h*.3,d,10);
  c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(x+d*.65,yBas-h,d*.35,h);
  c.fillStyle=coul; c.beginPath(); c.ellipse(x+d/2,yBas-h,d/2,d*.22,0,0,7); c.fill(); c.strokeStyle=bande; c.lineWidth=3;
  c.beginPath(); c.ellipse(x+d/2,yBas-h,d*.3,d*.13,0,0,7); c.stroke(); c.beginPath(); c.ellipse(x+d/2,yBas-h,d*.12,d*.05,0,0,7); c.stroke(); }
/* La NAVETTE de la tisserande (bois, en bateau, une bobine de fil jaune) */
function navetteFa7PE(c,x,y,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#c8894e'; c.beginPath(); c.moveTo(-58,0); c.quadraticCurveTo(0,-26,58,0); c.quadraticCurveTo(0,26,-58,0); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-22,-8,44,16,6); c.fill(); c.restore(); }
/* ALICE, la tisserande, debout (yBas = le sol), tournée vers son métier (à gauche) : foulard vert, chignon, tablier, mètre ruban jaune autour du cou ;
   la main gauche tend la navette vers les fils, la droite sur la hanche */
function aliceFa7PE(c,x,yBas,s=1,{T=0,tisse=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  /* les chaussures et la longue jupe */
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-58,-20,50,20,8); c.roundRect(8,-20,50,20,8); c.fill();
  c.fillStyle='#0b7285'; c.beginPath(); c.moveTo(-62,-240); c.lineTo(62,-240); c.lineTo(84,-18); c.lineTo(-84,-18); c.closePath(); c.fill();
  /* le haut (moutarde) */
  c.fillStyle='#f59f00'; c.beginPath(); c.roundRect(-64,-390,128,170,32); c.fill();
  /* le tablier (crème) et sa poche, avec des ciseaux */
  c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(-50,-330,100,290,14); c.fill(); c.strokeStyle='#e8d5b9'; c.lineWidth=3; c.stroke();
  c.fillStyle='#ffe8cc'; c.fillRect(-36,-190,72,50); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.arc(-8,-200,9,0,7); c.arc(10,-200,9,0,7); c.stroke();
  /* le mètre ruban jaune autour du cou */
  c.strokeStyle='#ffd43b'; c.lineWidth=12; c.lineCap='butt'; c.beginPath(); c.moveTo(-30,-388); c.lineTo(-38,-250); c.moveTo(30,-388); c.lineTo(36,-270); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=2; for(let k=0;k<7;k++){ const yy=-380+k*18; c.beginPath(); c.moveTo(-36+k*-.2,yy); c.lineTo(-30,yy); c.stroke(); }
  /* le bras droit, la main sur la hanche */
  c.strokeStyle='#f59f00'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(56,-370); c.lineTo(96,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(96,-300); c.lineTo(62,-236); c.stroke();
  /* le bras gauche tendu vers les fils, la navette */
  const d=tisse?Math.sin(T*3)*26:0;
  c.strokeStyle='#f59f00'; c.lineWidth=28; c.beginPath(); c.moveTo(-56,-370); c.lineTo(-110,-320); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(-110,-320); c.lineTo(-170+d,-300); c.stroke();
  navetteFa7PE(c,-196+d,-302,.05); c.fillStyle=PEAU; c.beginPath(); c.arc(-172+d,-300,15,0,7); c.fill();
  /* la tête, le chignon, le foulard vert */
  c.fillStyle=PEAU; c.fillRect(-15,-420,30,34); c.beginPath(); c.arc(0,-460,50,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-474,52,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(18,-522,26,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(-52,-480); c.quadraticCurveTo(0,-530,52,-480); c.lineTo(48,-466); c.quadraticCurveTo(0,-506,-48,-466); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(48,-472); c.lineTo(78,-450); c.lineTo(62,-440); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-458,6,0,7); c.arc(18,-458,6,0,7); c.fill();
  c.strokeStyle='#5c2d0c'; c.lineWidth=4; c.beginPath(); c.arc(0,-446,15,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='rgba(255,135,135,.4)'; c.beginPath(); c.arc(-32,-442,9,0,7); c.arc(32,-442,9,0,7); c.fill();
  c.restore(); }

FILMS['proprietes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.76,'01-rectangle':11.525,'02-en-face':4.42,'03-carre':6.475,'04-question':18.35,'04b-reponse':7.045,
    '05-question':16.095,'05b-reponse':5.795,'06-appris':9.555,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-rectangle':1.2,'02-en-face':1.2,'03-carre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,ef,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme au lot 5 et aux épisodes 01 à 06) : zone visible ≈ x −10..1040, y 20..640 */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} body.repFa7P #carte .q{margin-bottom:36px;font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAlice0=m0('Alice'), tTiss0=m0('tisserande'), tMetier0=m0('métier'), tTapis0=m0('tapis'), tCarres0=m0('carrés'), tRect0=m0('rectangles');
  const m1=(w,n=1)=>mot('01-rectangle',w,n), tQuatre1=m1('quatre'), tTrois1=m1('trois'), tDeux1=m1('deux'), tFace1=m1('face'), tTrois1b=m1('trois',2), tDeux1b=m1('deux',2);
  const m2=(w,n=1)=>mot('02-en-face',w,n), tCotes2=m2('côtés'), tDen2=m2("d'en"), tMeme2=m2('même'), tLong2=m2('longueur');
  const m3=(w,n=1)=>mot('03-carre',w,n), tQuatre3=m3('quatre'), tQuatre3b=m3('quatre',2), tEgaux3=m3('égaux');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCinqQ1=mq1('cinq'), tDeuxQ1=mq1('deux'), tLongQ1=mq1('long',2), tFaceQ1=mq1('face');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tCotes1r=mr1('côtés'), tMeme1r=mr1('même'), tCinq1r=mr1('cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ2=mq2('deux'), tAutresQ2=mq2('autres');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQuatre2r=mr2('quatre'), tCotes2r=mr2('côtés'), tDeux2r=mr2('deux');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCarreA=mA('carré'), tQuatreA=mA('quatre'), tRectA=mA('rectangle',2), tCotesA=mA('côtés'), tCarreA2=mA('carré',2), tQuatreA2=mA('quatre',2);
  const finTitre=tAlice0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a', VERT='#2b8a3e';
  const coin=(pts,i)=>[pts[i],pts[(i+pts.length-1)%pts.length],pts[(i+1)%pts.length]];
  const lu=(T,a,b)=>T>=a&&T<b?1:0, cl=T=>.55+.45*Math.sin(T*7);
  /* les codes d'une figure : au fil des instants ts (un par coin), avec une lueur juste après */
  const codes=(c,pts,ts,T,t=50)=>ts.forEach((ti,i)=>{ if(T>=ti-.05){ const [S,P,Q]=coin(pts,i); codeFA(c,S,P,Q,{t,lw:7,u:entreE(T,ti-.05,ti+.4),lueur:T<ti+.8?1:0}); } });
  /* tapis + son bord (figureFA) ; renvoie les sommets dans l'ordre du tour : haut gauche, haut droit, bas droit, bas gauche (côtés 0 haut, 1 droite, 2 bas, 3 gauche) */
  const tapis=(c,x,y,w,h,o,f)=>{ tapisFa7PE(c,x,y,w,h,o); const pts=rectPtsFA(x,y,w,h); figureFA(c,pts,{coul:null,lw:8,ombre:false,...f}); return pts; };
  const cote=(c,pts,i,txt,o={})=>{ const a=pts[i], b=pts[(i+1)%4]; coteFA(c,a[0],a[1],b[0],b[1],txt,{taille:T0>=q1&&T0<ap?50:44,...o}); };
  const M=n=>n+NBSP+'m';
  /* les tapis des explications (01-02 : le rectangle bleu ; 03 : le carré jaune) */
  const RX=190, RY=190, RW=450, RH=320, CX=170, CY=165, CW=370;
  const RBLEU={fond:'#74c0fc',bande:'#1864ab'}, CJAUNE={fond:'#ffe066',bande:'#e67700'};
  /* les questions : Q1 le rectangle vert (5 m × 2 m), Q2 le carré violet (2 m) */
  const Q1X=175, Q1Y=255, Q1W=340, Q1H=175, Q2X=182, Q2Y=275, Q2W=180;

  let T0=0;
  function dessiner(T){ const c=tab.c; tab.effacer(); T0=T;
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) : les phrases à gauche, les petits tapis à droite */
      const L=[[tCarreA,`carré et rectangle${NBSP}:`,205,CRAIE.blanc,56],[tQuatreA,'4 angles droits',270,CRAIE.jaune,64],
        [tRectA,`rectangle${NBSP}:`,370,CRAIE.blanc,56],[tCotesA,`côtés d'en face égaux`,435,CRAIE.r1,64],
        [tCarreA2,`carré${NBSP}:`,535,CRAIE.blanc,56],[tQuatreA2,'4 côtés égaux',600,CRAIE.r2,64]];
      L.forEach(([t,s,y,co,tl])=>{ if(T>=t) ecrire(c,s,110,y,tl*zoom(T,t,.4),co,'left'); });
      const petit=(t,x,y,w,h,col,lc)=>{ if(T<t) return; const z=zoom(T,t,.4); c.save(); c.translate(x+w/2,y+h/2); c.scale(z,z); c.translate(-x-w/2,-y-h/2);
        const pts=rectPtsFA(x,y,w,h); figureFA(c,pts,{coul:null,trait:CRAIE.blanc,lw:6,ombre:false,lueurCotes:lc});
        if(col) for(let i=0;i<4;i++){ const [S,P,Q]=coin(pts,i); codeFA(c,S,P,Q,{t:22,lw:4}); } c.restore(); };
      petit(tQuatreA,790,180,110,110,true,{}); petit(tQuatreA,920,195,150,85,true,{});
      petit(tCotesA,880,370,170,100,false,{0:1,2:1});
      petit(tQuatreA2,900,505,125,125,false,{0:1,1:1,2:1,3:1});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le tapis carré, « 2 m » sur un côté ; les autres côtés ? ; réponse : 2 m chacun */
      fondFa7PE(c); const enR=T>=r2, lc={};
      if(enR) [0,1,2,3].forEach(i=>{ const ti=tCotes2r+i*.22; if(T>=ti) lc[i]=Math.min(1,(T-ti)*4); });
      const pts=tapis(c,Q2X,Q2Y,Q2W,Q2W,{fond:'#d0bfff',bande:'#7048e8',frange:'hb'},{trait:'#5f3dc4',lueurCotes:lc});
      if(T>=tDeuxQ2) cote(c,pts,0,M(2),{dec:56,taille:44,vis:zoom(T,tDeuxQ2,.45),lueur:lu(T,tDeuxQ2,tDeuxQ2+.9)});
      [1,2,3].forEach((i,k)=>{ const dec=i===2?62:(i===3?94:92), tr=tDeux2r+k*.22;
        if(enR&&T>=tr) cote(c,pts,i,M(2),{dec,taille:44,vis:zoom(T,tr,.45),lueur:T<tr+.9?1:0});
        else if(T>=tAutresQ2) cote(c,pts,i,'?',{dec,taille:44,coul:ORANGE,lueur:enR?0:cl(T)*.6}); });
      if(enR&&T>=tQuatre2r) etiquetteME(c,'4 côtés égaux',275,120,46,{z:zoom(T,tQuatre2r,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le tapis rectangle, « 5 m » et « 2 m » ; le long côté d'en face clignote, « ? » ; réponse : 5 m */
      fondFa7PE(c); const enR=T>=r1, lc={};
      if(!enR&&T>=tLongQ1) lc[2]=cl(T);
      if(enR&&T>=tCotes1r){ lc[0]=1; lc[2]=1; }
      const pts=tapis(c,Q1X,Q1Y,Q1W,Q1H,{fond:'#8ce99a',bande:VERT,frange:'lr'},{trait:'#1f6f35',lueurCotes:lc});
      if(T>=tCinqQ1) cote(c,pts,0,M(5),{vis:zoom(T,tCinqQ1,.45),lueur:lu(T,tCinqQ1,tCinqQ1+.9)||(enR&&T>=tCotes1r?1:0)});
      if(T>=tDeuxQ1) cote(c,pts,3,M(2),{dec:97,taille:44,vis:zoom(T,tDeuxQ1,.45),lueur:lu(T,tDeuxQ1,tDeuxQ1+.9)});
      if(enR&&T>=tCinq1r) cote(c,pts,2,M(5),{vis:zoom(T,tCinq1r,.45),lueur:1});
      else if(T>=tFaceQ1) cote(c,pts,2,'?',{coul:ORANGE,vis:zoom(T,tFaceQ1,.45),lueur:enR?0:cl(T)*.6});
      if(enR&&T>=tMeme1r) etiquetteME(c,'même longueur',295,120,46,{z:zoom(T,tMeme1r,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=ca){ /* le carré : 4 angles droits (codes), puis 4 côtés égaux (ils s'éclairent un à un) */
      fondFa7PE(c); const lc={};
      [0,1,2,3].forEach(i=>{ const ti=tQuatre3b+i*.25; if(T>=ti) lc[i]=Math.min(1,(T-ti)*4); });
      const pts=tapis(c,CX,CY,CW,CW,{...CJAUNE,frange:'lr'},{trait:'#a85b00',lueurCotes:lc});
      codes(c,pts,[0,1,2,3].map(i=>tQuatre3+i*.25),T,54);
      if(T>=tQuatre3) etiquetteME(c,'4 angles droits',850,190,46,{z:zoom(T,tQuatre3,.45),coul:ROUGE});
      if(T>=tQuatre3b) etiquetteME(c,'4 côtés égaux',850,330,50,{z:zoom(T,tQuatre3b,.45),coul:ROSE,lueur:T>=tEgaux3&&T<tEgaux3+1?1:0});
      tab.maj(); return; }

    if(T>=re){ /* le rectangle : 4 angles droits (codes), 3 m de long, 2 m de large ; en face, pareil (01) ; les côtés d'en face s'éclairent ensemble (02) */
      fondFa7PE(c); const dans2=T>=ef, lc={};
      const long2=dans2&&T>=tCotes2&&T<tLong2+.1, court2=dans2&&T>=tLong2+.1;
      if(!dans2){ if(lu(T,tTrois1,tTrois1+.9)) lc[0]=1; if(lu(T,tDeux1,tDeux1+.9)) lc[3]=1; if(lu(T,tTrois1b,tTrois1b+.9)) lc[2]=1; if(lu(T,tDeux1b,tDeux1b+.9)) lc[1]=1; }
      if(long2){ lc[0]=1; lc[2]=1; } if(court2){ lc[1]=1; lc[3]=1; }
      const pts=tapis(c,RX,RY,RW,RH,{...RBLEU,frange:'lr'},{trait:'#0b4f8a',lueurCotes:lc});
      codes(c,pts,[0,1,2,3].map(i=>tQuatre1+i*.25),T,52);
      const v=(t)=>dans2?1:zoom(T,t,.45);
      if(T>=tTrois1) cote(c,pts,0,M(3),{vis:v(tTrois1),lueur:lc[0]||0});
      if(T>=tDeux1) cote(c,pts,3,M(2),{dec:97,vis:v(tDeux1),lueur:lc[3]||0});
      if(T>=tTrois1b) cote(c,pts,2,M(3),{vis:v(tTrois1b),lueur:lc[2]||0});
      if(T>=tDeux1b) cote(c,pts,1,M(2),{dec:97,vis:v(tDeux1b),lueur:lc[1]||0});
      if(!dans2){
        if(T>=tQuatre1) etiquetteME(c,'4 angles droits',870,150,46,{z:zoom(T,tQuatre1,.45),coul:ROUGE});
        if(T>=tFace1) etiquetteME(c,'en face : pareil'.replace(' :',NBSP+':'),870,560,44,{z:zoom(T,tFace1,.45),coul:BLEU});
        tab.maj(); return; }
      if(T>=tDen2) etiquetteME(c,`côtés d'en face`,856,150,41,{z:zoom(T,tDen2,.45),coul:BLEU});
      if(T>=tMeme2) etiquetteME(c,'même longueur',856,250,41,{z:zoom(T,tMeme2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    /* l'accroche : l'atelier ; le métier à tisser, Alice, les tapis accrochés au mur, les tapis roulés, le panier de pelotes */
    atelierFa7PE(c);
    const lTap=T>=tTapis0&&T<tCarres0?1:0;
    tapisFa7PE(c,650,160,150,150,{...CJAUNE,frange:'hb',lueur:lTap||lu(T,tCarres0,tRect0)});
    tapisFa7PE(c,840,180,190,120,{...RBLEU,frange:'lr',lueur:lTap||(T>=tRect0?1:0)});
    if(lTap){ c.fillStyle='rgba(255,212,59,.45)'; c.fillRect(845,370,190,190); }
    rouleauFa7PE(c,860,546,52,160,'#8ce99a',VERT); rouleauFa7PE(c,920,546,56,140,'#ffa8a8','#c92a2a'); rouleauFa7PE(c,982,546,48,150,'#74c0fc','#1864ab');
    metierFa7PE(c,20,150,400,450,{T,lueur:T>=tMetier0&&T<tTapis0?1:0});
    panierFa7PE(c,700,600);
    aliceFa7PE(c,560,600,1,{T,tisse:T>=tTiss0});
    if(T>=tAlice0) etiquetteME(c,'Alice',725,100,50,{z:zoom(T,tAlice0,.45),coul:BLEU});
    if(T>=tTiss0) etiquetteME(c,'tisserande',560,610,44,{z:zoom(T,tTiss0,.45),coul:'#0b7285'});
    if(T>=tMetier0) etiquetteME(c,'un métier à tisser',220,95,42,{z:zoom(T,tMetier0,.45),coul:'#8a5a2b'});
    if(T>=tCarres0) etiquetteME(c,'carré',725,376,42,{z:zoom(T,tCarres0,.45),coul:'#e67700'});
    if(T>=tRect0) etiquetteME(c,'rectangle',935,350,40,{z:zoom(T,tRect0,.45),coul:'#1864ab'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Ce tapis rectangle${NBSP}:`),qa.jusque('Combien')('Combien mesure'),qa('le long côté'),qa(`d'en face${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Ce tapis carré'),qb('a un côté'),qb('de deux mètres.'),qb('Combien mesurent'),qb(`ses autres côtés${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[M(6),tqa('A'),tqa('mètres',3)],[M(5),tqa('B'),tqa('mètres',4)],[M(10),tqa('C'),tqa('mètres',5)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Dans un rectangle,'),ra(`les côtés d'en face`),ra(`ont la même longueur${NBSP}:`),ra('cinq mètres.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[M(2)+' chacun',tqb('A'),tqb('chacun')],[M(4)+' chacun',tqb('B'),tqb('chacun',2)],['on ne sait pas',tqb('C'),tqb('pas')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Un carré a ses'),rb(`quatre côtés égaux${NBSP}:`),rb('deux mètres chacun.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDeux1b+.8,'Le carré et<br>le rectangle');
  return { clips,FIN,titre:'Les tapis de la tisserande',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,ef,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repFa7P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
