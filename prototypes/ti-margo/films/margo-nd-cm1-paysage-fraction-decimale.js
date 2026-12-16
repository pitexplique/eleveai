/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 07 : « Les flacons du verrier » (micro decimal_fraction), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-fraction-decimale-paysage.json.
   Louis, verrier, souffle des flacons ; chaque flacon a sa contenance en litres. 1 L en 10 parts égales : 1/10 L = 0,1 L ; 7/10 = 0,7 ; 23/100 = 0,23.
   Q1 : une carafe de 0,4 L ; A 1/4, B 4/100, C 4/10 → C. Q2 : un flacon de parfum de 5/100 L ; A 0,05, B 5,100, C 0,5 → A.
   Fractions toujours EMPILÉES, virgule rouge. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd07P).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd07P(n,d){ return `<span class="frNd07P"><span>${n}</span><span>${d}</span></span>`; }
function decNd07P(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd07P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd07P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd07P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd07P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd07P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre, et l'explication aussi si elle est fausse (faux = true) */
function piegeNd07P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd07P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd07P(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* LOUIS, le verrier : (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; bras = [[coude], [main]] de chaque côté */
function persoNd07P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier='#f8f9fa',peau='#c68642',cheveux='#212529',coiffe=null,brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); const d=Math.sin(t*3)*8;
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,42,190,8); c.roundRect(6,-210,42,190,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-58,-26,54,26,10); c.roundRect(4,-26,54,26,10); c.fill();
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke();
    c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-262); c.lineTo(44,-262); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62+d,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*54,-378); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(coiffe!=='court'){ c.fillStyle=cheveux; if(coiffe==='long'||coiffe==='casque'||coiffe==='toque'){ c.beginPath(); c.roundRect(-46,-492,92,78,30); c.fill(); } }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-482,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-60,-488,120,13,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-522,84,40,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-532,52,24,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-466,5,0,7); c.arc(14,-466,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-451,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un FLACON de verre : (x, yBas), w × h, col et bouchon ; niveau (0 → 1) = le liquide ; parts = nombre de graduations égales sur le corps */
function flaconNd07P(c,x,yBas,w,h,{coul='#4dabf7',niveau=0,parts=0,bouchon='#b5834a',forme='droit'}={}){ const hc=h*.74, y0=yBas-hc, col=w*.3, r=Math.min(26,w*.16);
  const corps=()=>{ c.beginPath(); if(forme==='rond'){ c.moveTo(x-col/2,y0); c.bezierCurveTo(x-w*.72,y0+hc*.25,x-w*.62,yBas,x-w*.28,yBas); c.lineTo(x+w*.28,yBas); c.bezierCurveTo(x+w*.62,yBas,x+w*.72,y0+hc*.25,x+col/2,y0); c.closePath(); } else c.roundRect(x-w/2,y0,w,hc,r); };
  const V='#a5d8ff'; c.fillStyle='rgba(165,216,255,.45)'; c.strokeStyle=V; c.lineWidth=6; c.beginPath(); c.rect(x-col/2,yBas-h*.93,col,h*.2); c.fill(); c.stroke();
  corps(); c.fillStyle='rgba(208,235,255,.3)'; c.fill();
  if(niveau>0){ c.save(); corps(); c.clip(); c.fillStyle=coul; c.fillRect(x-w,yBas-hc*niveau,w*2,hc*niveau); c.restore(); }
  if(parts){ c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=4; for(let k=1;k<parts;k++){ c.beginPath(); c.moveTo(x-w/2,yBas-hc*k/parts); c.lineTo(x+w/2,yBas-hc*k/parts); c.stroke(); } }
  corps(); c.strokeStyle=V; c.lineWidth=6; c.stroke();
  if(bouchon){ c.fillStyle=bouchon; c.strokeStyle='#5c3d0a'; c.lineWidth=3; c.beginPath(); c.roundRect(x-col*.62,yBas-h,col*1.24,h*.1,5); c.fill(); c.stroke(); } }
/* Une CARAFE : (x, yBas), h ; un bec, une anse, l'eau dedans */
function carafeNd07P(c,x,yBas,h,niveau=.5){ const w=h*.5, V='#a5d8ff'; c.strokeStyle=V; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.3,yBas-h*.82); c.bezierCurveTo(x+w*1.05,yBas-h*.86,x+w*1.02,yBas-h*.28,x+w*.46,yBas-h*.26); c.stroke();
  const p=()=>{ c.beginPath(); c.moveTo(x-w*.42,yBas-h); c.lineTo(x+w*.3,yBas-h*.97); c.bezierCurveTo(x+w*.12,yBas-h*.6,x+w*.62,yBas-h*.5,x+w*.46,yBas); c.lineTo(x-w*.46,yBas); c.bezierCurveTo(x-w*.62,yBas-h*.5,x-w*.12,yBas-h*.6,x-w*.42,yBas-h); c.closePath(); };
  p(); c.fillStyle='rgba(208,235,255,.3)'; c.fill(); c.save(); p(); c.clip(); c.fillStyle='#4dabf7'; c.fillRect(x-w,yBas-h*niveau,w*2,h*niveau); c.restore(); p(); c.lineWidth=7; c.stroke(); }

FILMS['fraction-decimale']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.61, '01-dixiemes':9.14, '02-lien':9.03, '03-centiemes':11.17, '04-question':17.18, '04b-reponse':16.18, '05-question':19.09, '05b-reponse':15.7, '06-appris':13.55, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dixiemes':1.1,'02-lien':1.3,'03-centiemes':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frNd07P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frNd07P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd07P span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=M('00-accroche'), m1=M('01-dixiemes'), m2=M('02-lien'), m3=M('03-centiemes'), mq1=M('04-question'), mr1=M('04b-reponse'), mq2=M('05-question'), mr2=M('05b-reponse'), mA=M('06-appris');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Louis')-.08;
  const tLouis=m0('Louis'), tVer=m0('verrier'), tSouffle=m0('souffle'), tFlac=m0('flacons'), tLit=m0('litres');
  const tPartage=m1('partagé'), tParts=m1('parts'), tUnePart=m1('une'), tDixieme=m1('dixième'), tOu=m1('ou'), tZ1=m1('zéro');
  const tSept=m2('sept'), tDix2=m2('dixièmes'), tSept2=m2('sept',2), tC2=m2("c'est"), tZ2=m2('zéro'), tLe2=m2('Le');
  const tVT=m3('vingt-trois'), tVT2=m3('vingt-trois',2), tZ3=m3('zéro'), tDeuxC=m3('deux');
  const tZQ=mq1('zéro'), tQuelle=mq1('Quelle');
  const tC1=mr1('C'), tUnS=mr1('Un'), tQuatD=mr1('quatre'), tQuatS=mr1('quatre',2), tAr=mr1('A'), tPasA=mr1('pas'), tDecA=mr1('décimale'), tBr=mr1('B'), tSerait=mr1('serait'), tZB=mr1('zéro'), tQB=mr1('quatre',4);
  const tParf=mq2('parfum'), tCinqQ=mq2('cinq'), tQuelle2=mq2('Quelle');
  const tA2=mr2('A'), tCinqC=mr2('Cinq'), tRangR=mr2('rang'), tZeroR=mr2('zéro'), tB2=mr2('B'), tConf=mr2('confond'), tBarre=mr2('barre'), tCr=mr2('C'), tCinqR=mr2('cinq',3), tDixF=mr2('dix');
  const tDixA=mA('dixièmes'), tCenA=mA('centièmes'), tSeptA=mA('Sept'), tZA=mA('zéro'), tCinqA=mA('Cinq'), tZA2=mA('zéro',2), tDeuxA=mA('deux');
  const EAU='#4dabf7', PARF='#e599f7';
  const rep1=tUnS-.12, rep2=tCinqC-.12; /* la scène de la question reste jusqu'au premier mot utile de la réponse */

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      ligneNd07P(c,T,-60,100,72,[{w:'dixièmes :',t:tDixA,c:DI},{w:`1${NBSP}chiffre après la virgule`,t:mA('un')}],{align:'left'});
      ligneNd07P(c,T,-60,205,72,[{w:'centièmes :',t:tCenA,c:CE},{w:`2${NBSP}chiffres après la virgule`,t:tDeuxA}],{align:'left'});
      ligneNd07P(c,T,190,450,112,[{f:[7,10],t:tSeptA,c:B},{w:'=',t:tZA},{n:'0,7',t:tZA,rangs:true}]);
      ligneNd07P(c,T,805,450,112,[{f:[5,100],t:tCinqA,c:B},{w:'=',t:tZA2},{n:'0,05',t:tZA2,rangs:true}]); }
    else if(T>=rep2){ /* 5/100 = 0,05 */
      tableauND(c,T,200,202,190,['0','0','5'],{tCh:[tZeroR,tZeroR,tRangR],tVirgule:tZeroR,lueurs:{ce:T>=tRangR&&T<tZeroR?1:0,di:T>=tZeroR&&T<tB2?1:0}});
      ligneNd07P(c,T,205,385,82,[{f:[5,100],t:tCinqC,c:B},{w:'=',t:tZeroR+1.3},{n:'0,05',t:tZeroR+1.3,rangs:true}]);
      piegeNd07P(c,T,'B',-50,530,["la virgule n'est pas",'la barre de fraction'],tB2,tConf,tBarre+1,{taille:44});
      piegeNd07P(c,T,'C',-50,655,[`5${NBSP}dixièmes :`,`10${NBSP}fois plus`],tCr,tCinqR,tDixF+1,{taille:44}); }
    else if(T>=q2){ /* le flacon de parfum : 5/100 L */
      flaconNd07P(c,90,490,230,330,{coul:PARF,niveau:.7,forme:'rond',bouchon:'#ffd43b'}); et(c,T,tParf,'parfum',90,90,50,'#9c36b5');
      if(T>=tCinqQ) ligneNd07P(c,T,380,330,115,[{f:[5,100],t:tCinqQ,c:B},{w:'L',t:tCinqQ+.5,k:.6}],{jour:.14});
      et(c,T,tQuelle2,`quelle écriture${NBSP}?`,205,610,50,ROSE,1); }
    else if(T>=rep1){ /* 0,4 = 4/10 */
      decimalND(c,'0,4',205,95,170,{rangs:true,lueurs:{2:T>=tUnS&&T<tAr?1:0}});
      texteNd07P(c,T,tUnS+.3,'1 seul chiffre',205,225,50,J);
      ligneNd07P(c,T,205,342,100,[{n:'0,4',t:tQuatD,rangs:true},{w:'=',t:tQuatD},{f:[4,10],t:tQuatS,c:OK}]);
      if(T>=tAr){ lettreNd07P(c,'A',-50,515,{barre:(T-tDecA-.6)/.4,z:zoom(T,tAr,.4)}); fractionE(c,1,4,20,515,46,{coul:RG}); if(T>=tPasA-.4){ const z=Math.min(1.04,zoom(T,tPasA-.4,.4)); ecrire(c,'pas une fraction',66,490,44*z,RG,'left'); ecrire(c,'décimale',66,543,44*z,RG,'left'); } }
      if(T>=tBr){ lettreNd07P(c,'B',-50,650,{barre:(T-tQB-.7)/.4,z:zoom(T,tBr,.4)}); ligneNd07P(c,T,-4,650,66,[{f:[4,100],t:tBr,c:RG,cb:RG},{w:'=',t:tSerait,c:RG},{n:'0,04',t:tZB,c:RG}],{align:'left'}); } }
    else if(T>=q1){ /* la carafe de 0,4 L */
      carafeNd07P(c,60,500,430,.55);
      if(T>=tZQ) ligneNd07P(c,T,392,260,105,[{n:'0,4',t:tZQ},{w:'L',t:tZQ+.8,k:.75}],{jour:.2});
      et(c,T,tQuelle,`quelle fraction${NBSP}?`,205,610,50,ROSE,1); }
    else if(T>=l3){ /* 23/100 = 0,23 : deux chiffres après la virgule */
      flaconNd07P(c,70,470,170,360,{coul:'#ffa94d',niveau:.5,forme:'rond'});
      if(T>=tVT) ligneNd07P(c,T,70,610,95,[{f:[23,100],t:tVT,c:B},{w:'L',t:tVT+.6,k:.8}],{jour:.18});
      ligneNd07P(c,T,700,94,102,[{f:[23,100],t:tVT2,c:B},{w:'=',t:tZ3},{n:'0,23',t:tZ3,rangs:true}]);
      tableauND(c,T,700,410,225,['0','2','3'],{tCh:[tZ3,tZ3,tZ3],tVirgule:tZ3,lueurs:{di:T>=tDeuxC?1:0,ce:T>=tDeuxC?1:0}});
      texteNd07P(c,T,tDeuxC,`2${NBSP}chiffres après la virgule`,690,625,54,J); }
    else if(T>=l2){ /* 7/10 = 0,7 */
      flaconNd07P(c,80,480,230,420,{coul:EAU,niveau:.7,parts:10});
      if(T>=tSept) ligneNd07P(c,T,80,610,95,[{f:[7,10],t:tSept,c:B},{w:'L',t:tDix2+.3,k:.8}],{jour:.18});
      ligneNd07P(c,T,690,96,105,[{f:[7,10],t:tSept2,c:B},{w:'=',t:tC2},{n:'0,7',t:tZ2,rangs:true}]);
      tableauND(c,T,690,455,250,['0','7'],{rangs:['u','di'],tCh:[tZ2,tZ2],tVirgule:tZ2,lueurs:{di:T>=tLe2?1:0}}); }
    else if(T>=l1){ /* un litre en dix parts égales : 1/10 L = 0,1 L */
      const un=T>=tUnePart; bandePartsE(c,110,400,250,560,T>=tPartage?10:1,i=>un?(i===0?1:0):1,{vertical:true,coul:EAU,fond:'#e7f5ff',bord:'#1864ab'});
      ecrire(c,`1${NBSP}L`,110,62,66,B);
      texteNd07P(c,T,tParts,`10${NBSP}parts égales`,690,160,70,J);
      ligneNd07P(c,T,690,400,120,[{f:[1,10],t:tDixieme,c:OK},{w:'L',t:tDixieme+.4,k:.8},{w:'=',t:tOu},{n:'0,1',t:tZ1,rangs:true},{w:'L',t:tZ1+.8,k:.8}],{jour:.22}); }
    else { /* l'accroche : l'atelier chaud, Louis souffle dans sa canne */
      c.fillStyle='#ffe8cc'; c.fillRect(-120,-20,1300,760); c.fillStyle='#a0703c'; c.fillRect(-120,600,1300,160);
      /* le four */
      c.fillStyle='#9c5a3c'; c.strokeStyle='#5c2d12'; c.lineWidth=6; c.beginPath(); c.roundRect(-100,230,250,390,[120,120,0,0]); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(25,410,78,0,7); c.fill();
      c.fillStyle='#ff922b'; c.beginPath(); c.arc(25,420,62,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(25,432,36+4*Math.sin(T*5),0,7); c.fill();
      persoNd07P(c,420,690,1,{t:T,haut:'#495057',tablier:'#8a5a2b',peau:'#f0c9a0',cheveux:'#6b3e1d',brasG:[[-30,-330],[50,-398]],brasD:[[130,-330],[150,-362]]});
      const g=T>=tSouffle?1+.14*Math.sin(Math.min(1,(T-tSouffle)/1.6)*Math.PI/2)+.02*Math.sin(T*3):.86;
      c.strokeStyle='#868e96'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(434,242); c.lineTo(690,372); c.stroke();
      c.fillStyle='rgba(255,146,43,.35)'; c.beginPath(); c.ellipse(745,402,98*g,84*g,.5,0,7); c.fill(); c.fillStyle='#ff922b'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.ellipse(745,402,80*g,66*g,.5,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,243,191,.85)'; c.beginPath(); c.ellipse(720,374,20,12,-.5,0,7); c.fill();
      c.fillStyle='#8a5a2b'; c.fillRect(860,330,300,16); c.fillRect(860,590,300,16);
      [[910,328,64,150,'#63e6be'],[1000,328,56,110,'#f783ac'],[1095,328,84,180,'#4dabf7'],[915,588,84,190,'#ffd43b'],[1015,588,58,120,'#b197fc'],[1105,588,66,150,'#ffa94d']].forEach(([x,y,w,h,k],i)=>flaconNd07P(c,x,y,w,h,{coul:k,niveau:.75,forme:i%2?'droit':'rond'}));
      et(c,T,tLouis,'Louis',385,60,62,BLEU); et(c,T,tVer,'verrier',655,80,60,VERT); et(c,T,tFlac,'des flacons',980,80,52,ORANGE); et(c,T,tLit,'en litres',700,600,54,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quelle'); const phrase1=[qa('Quelle fraction'),qa(`décimale${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quelle'); const phrase2=[qb('Quelle écriture'),qb(`décimale${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const ta=(w,k=1)=>mq1(w,k)-q1, tb=(w,k=1)=>mq2(w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracNd07P(1,4),ta('A'),ta('quart')],[fracNd07P(4,100),ta('B'),ta('quatre',2)],[fracNd07P(4,10),ta('C'),ta('quatre',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('quatre dixièmes',[tQuatD,mr1('dixièmes')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[decNd07P('0,05'),tb('A'),tb('zéro')],[decNd07P('5,100'),tb('B'),tb('cinq',3)],[decNd07P('0,5'),tb('C'),tb('zéro',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('cinq centièmes',[tCinqC,mr2('centièmes')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tLe2,'Fraction et<br>nombre décimal');
  return { clips,FIN,titre:"Les flacons du verrier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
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
