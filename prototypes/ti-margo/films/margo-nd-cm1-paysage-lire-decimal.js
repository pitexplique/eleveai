/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 06 : « L'écran de la grutière » (micro decimal_lire), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-lire-decimal-paysage.json.
   Jade, grutière, lit sur son écran la masse des charges, en tonnes : 2,75 t = 2 unités, 7 dixièmes, 5 centièmes = 2 unités et 75 centièmes.
   Q1 : 0,8 t ; A huit dixièmes, B huit centièmes, C huit unités → A. Q2 : 3 unités et 5 centièmes ; A 3,5, B 5,03, C 3,05 → C (le 0 garde la place).
   La VIRGULE en rouge vif, chaque chiffre de la couleur de son rang. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd06P).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd06P(n,d){ return `<span class="frNd06P"><span>${n}</span><span>${d}</span></span>`; }
function decNd06P(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd06P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd06P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd06P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd06P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd06P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeNd06P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd06P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd06P(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* JADE, la grutière : (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; bras = [[coude], [main]] de chaque côté */
function persoNd06P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier='#f8f9fa',peau='#c68642',cheveux='#212529',coiffe=null,brasG=null,brasD=null}={}){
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
/* L'ÉCRAN de la cabine : (x, y) = le centre, w de large ; texte = le nombre (« 2,75 »), l'unité t ; tout à 0 → écran allumé mais vide */
function ecranNd06P(c,x,y,w,texte,{z=1}={}){ const h=w*.48; c.fillStyle='#343a40'; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,22); c.fill(); c.stroke();
  c.fillStyle='#0b1f17'; c.beginPath(); c.roundRect(x-w/2+16,y-h/2+16,w-32,h-32,12); c.fill();
  if(texte&&z>0){ const t=w*.27, l=decimalND(c,texte,x-w*.09,y,t,{coul:'#b2f2bb',z}); ecrire(c,'t',x-w*.09+l/2+w*.1,y+2,t*.85*Math.min(1.1,z),'#b2f2bb'); } }
/* La CHARGE : des poutres d'acier tenues par deux élingues au crochet ; (x, y) = le crochet, w = la longueur des poutres */
function chargeNd06P(c,x,y,w,T=0){ const b=Math.sin(T*1.2)*6, yy=y+w*.32;
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(x,y); c.lineTo(x-w*.34+b,yy); c.moveTo(x,y); c.lineTo(x+w*.34+b,yy); c.stroke();
  c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); c.stroke();
  for(let k=0;k<3;k++){ const h=w*.085, y0=yy+k*(h+3); c.fillStyle='#c2410c'; c.beginPath(); c.roundRect(x-w/2+b+(k%2)*8,y0,w,h,3); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x-w/2+b+(k%2)*8+4,y0+h*.38,w-8,h*.24); } }
/* Un morceau de TREILLIS de grue, horizontal ou vertical */
function treillisNd06P(c,x0,y0,x1,y1,e,coul='#f59f00'){ c.strokeStyle=coul; c.lineWidth=8; c.lineCap='butt'; const L=Math.hypot(x1-x0,y1-y0), ux=(x1-x0)/L, uy=(y1-y0)/L, nx=-uy*e/2, ny=ux*e/2, n=Math.max(2,Math.round(L/e));
  c.beginPath(); c.moveTo(x0+nx,y0+ny); c.lineTo(x1+nx,y1+ny); c.moveTo(x0-nx,y0-ny); c.lineTo(x1-nx,y1-ny); c.stroke(); c.lineWidth=5; c.beginPath();
  for(let k=0;k<n;k++){ const a=k/n*L, b=(k+1)/n*L, s=k%2?1:-1; c.moveTo(x0+ux*a+nx*s,y0+uy*a+ny*s); c.lineTo(x0+ux*b-nx*s,y0+uy*b-ny*s); } c.stroke(); }
/* Une RADIO de chantier (talkie-walkie) : (x, yBas), s ; ondes quand elle parle */
function radioNd06P(c,x,yBas,s,T,parle=true){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#212529'; c.lineWidth=5;
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(20,-250,16,90,6); c.fill(); c.stroke(); c.fillStyle='#f59f00'; c.beginPath(); c.roundRect(-50,-170,100,170,16); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-152,68,42,6); c.fill(); for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-30,-84+k*18); c.lineTo(30,-84+k*18); c.stroke(); }
  if(parle){ c.strokeStyle='#ffd43b'; c.lineWidth=8; c.lineCap='round'; for(let k=0;k<3;k++){ c.globalAlpha=.35+.65*Math.max(0,Math.sin(T*7-k)); c.beginPath(); c.arc(60,-80,26+k*24,-.7,.7); c.stroke(); } c.globalAlpha=1; }
  c.restore(); }

FILMS['lire-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.49, '01-virgule':10.1, '02-rangs':11.42, '03-lire':7.61, '04-question':16.36, '04b-reponse':15.6, '05-question':20.51, '05b-reponse':15.04, '06-appris':11.82, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-virgule':1.1,'02-rangs':1.3,'03-lire':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frNd06P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frNd06P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd06P span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=M('00-accroche'), m1=M('01-virgule'), m2=M('02-rangs'), m3=M('03-lire'), mq1=M('04-question'), mr1=M('04b-reponse'), mq2=M('05-question'), mr2=M('05b-reponse'), mA=M('06-appris');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Jade')-.08;
  const tJade=m0('Jade'), tGru=m0('grutière'), tCab=m0('cabine'), tCharges=m0('charges'), tEcran=m0('écran'), tTonnes=m0('tonnes');
  const tVir=m1('virgule'), tG=m1('gauche'), tPe=m1('partie'), tDeux1=m1('deux'), tDr=m1('droite'), tPd=m1('partie',2), tSept1=m1('sept'), tCinq1=m1('cinq');
  const tPrem=m2('premier'), tDix2=m2('dixièmes'), tDeuxi=m2('deuxième'), tCen2=m2('centièmes'), tD2=m2('Deux'), tS2=m2('sept'), tC2v=m2('cinq');
  const tDeux3=m3('deux'), tSoix3=m3('soixante-quinze'), tDit3=m3('dit'), tDeux3b=m3('deux',2);
  const tZero=mq1('zéro'), tHuitQ=mq1('huit'), tComment=mq1('Comment');
  const tA1=mr1('A'), tUn=mr1('Un'), tDix=mr1('dixièmes'), tHuitR=mr1('Huit'), tDixR2=mr1('dixièmes',2), tPour=mr1('Pour'), tFaut=mr1('faudrait'), tEt1=mr1('Et'), tPart=mr1('partie'), tPas=mr1('pas');
  const tRadio=mq2('radio'), tTroisQ=mq2('trois'), tCinqQ=mq2('cinq'), tDeQ=mq2('de'), tQuel=mq2('Quel');
  const tC2=mr2('C'), tTroisR=mr2('Trois'), tAucun=mr2('aucun'), tCinqR=mr2('cinq'), tTroisR2=mr2('trois',2), tLeZ=mr2('zéro',2), tA2=mr2('A'), tCinqA=mr2('cinq',3), tB2=mr2('B'), tInv=mr2('inversé');
  const tGA=mA('gauche'), tPartA=mA('partie'), tJuste=mA('Juste'), tDixA=mA('dixièmes'), tPuis=mA('puis'), tCenA=mA('centièmes'), tZA=mA('zéro');
  const U=coulRangND('u');
  const rep1=tUn-.12, rep2=tTroisR-.12; /* la scène de la question reste jusqu'au premier mot utile de la réponse */

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tGA){ ligneNd06P(c,T,528,110,78,[{w:'partie entière',t:tPartA,c:U,k:.78},{w:',',t:tPartA,c:COUL_VIRGULE_ND,k:1.5},{w:'partie décimale',t:tJuste,c:DI,k:.78}],{jour:.3}); }
      texteNd06P(c,T,tJuste,'1er chiffre après la virgule : les dixièmes',528,270,50,DI);
      texteNd06P(c,T,tPuis,'2e chiffre : les centièmes',528,380,50,CE);
      if(T>=tZA){ decimalND(c,'3,05',170,560,150,{rangs:true,z:zoom(T,tZA,.4),lueurs:{2:1}}); ecrire(c,'le 0 garde la place',720,566,62*Math.min(1.05,zoom(T,tZA,.4)),J); } }
    else if(T>=rep2){ /* 3,05 : le zéro garde la place des dixièmes */
      tableauND(c,T,200,205,190,['3','0','5'],{tCh:[tTroisR,tAucun,tCinqR],tVirgule:tAucun,lueurs:{di:(T>=tAucun&&T<tCinqR)||(T>=tLeZ&&T<tA2)?1:0}});
      if(T>=tAucun&&T<tTroisR2) ecrire(c,`pas de dixièmes : 0`,205,372,50,J);
      if(T>=tTroisR2){ decimalND(c,'3,05',90,386,116,{rangs:true,z:zoom(T,tTroisR2,.4),lueurs:{2:T>=tLeZ&&T<tA2?1:0}}); ecrire(c,'le 0 garde',370,360,44,T>=tLeZ?J:'rgba(0,0,0,0)'); ecrire(c,'la place',370,412,44,T>=tLeZ?J:'rgba(0,0,0,0)'); }
      if(T>=tA2){ lettreNd06P(c,'A',-50,515,{barre:(T-tCinqA-1)/.4,z:zoom(T,tA2,.4)}); ligneNd06P(c,T,0,515,62,[{n:'3,5',t:tA2,c:RG},{w:':',t:tCinqA,c:RG},{w:`5${NBSP}dixièmes`,t:tCinqA,c:RG}],{align:'left'}); }
      if(T>=tB2){ lettreNd06P(c,'B',-50,630,{barre:(T-tInv-.6)/.4,z:zoom(T,tB2,.4)}); ligneNd06P(c,T,0,630,62,[{n:'5,03',t:tB2,c:RG},{w:':',t:tInv-.1,c:RG},{w:'inversé',t:tInv-.1,c:RG}],{align:'left'}); } }
    else if(T>=q2){ /* la radio annonce 3 unités et 5 centièmes de tonne */
      radioNd06P(c,-10,330,1.15,T,T<tQuel);
      if(T>=tTroisQ){ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(120,70,380,270,26); c.fill(); c.stroke();
        texteNd06P(c,T,tTroisQ,`3${NBSP}unités et`,310,130,56,BLEU); texteNd06P(c,T,tCinqQ,`5${NBSP}centièmes`,310,208,56,'#9c36b5'); texteNd06P(c,T,tDeQ,'de tonne',310,284,56,'#212529'); }
      ecranNd06P(c,205,505,330,null); if(T>=tQuel) ecrire(c,`?${NBSP}t`,205,508,100*Math.min(1.05,zoom(T,tQuel,.4)),'#ffd43b');
      et(c,T,tQuel,`quel nombre${NBSP}?`,205,660,48,ROSE,1); }
    else if(T>=rep1){ /* 0,8 : un seul chiffre après la virgule = des dixièmes */
      tableauND(c,T,205,212,205,['0','8'],{rangs:['u','di'],tCh:[tUn,tUn],tVirgule:tUn,lueurs:{di:T>=tDix&&T<tPour?1:0,u:T>=tPart?1:0}});
      ligneNd06P(c,T,205,398,82,[{n:'0,8',t:tHuitR,rangs:true},{w:'=',t:tHuitR},{w:`8${NBSP}dixièmes`,t:tHuitR,c:DI,k:.68}]);
      piegeNd06P(c,T,'B',-50,525,['il faudrait 2 chiffres','après la virgule'],tPour,tFaut,tEt1-.6,{taille:44});
      piegeNd06P(c,T,'C',-50,650,['la partie entière est 0'],tEt1,tPart,tPas+1,{taille:43}); }
    else if(T>=q1){ /* l'écran affiche 0,8 t */
      ecranNd06P(c,205,130,430,T>=tZero?'0,8':null,{z:zoom(T,tZero,.4)});
      c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(205,236); c.lineTo(205,300); c.stroke(); chargeNd06P(c,205,312,420,T);
      et(c,T,tComment,`comment le lit-on${NBSP}?`,205,645,48,ROSE,1); }
    else if(T>=l3){ /* on le lit : 2 unités et 75 centièmes */
      decimalND(c,'2,75',528,140,210,{rangs:true});
      ligneNd06P(c,T,528,350,100,[{w:`2${NBSP}unités`,t:tDeux3,c:U},{w:'et',t:tDeux3},{w:`75${NBSP}centièmes`,t:tSoix3,c:CE}],{jour:.28});
      texteNd06P(c,T,tDit3,'on dit aussi :',528,490,54,J);
      texteNd06P(c,T,tDeux3b,'deux virgule soixante-quinze',528,595,66,B); }
    else if(T>=l2){ /* le tableau des rangs */
      tableauND(c,T,528,285,250,['2','7','5'],{lueurs:{di:(T>=tPrem&&T<tDeuxi)||(T>=tS2&&T<tC2v)?1:0,ce:(T>=tDeuxi&&T<tD2)||T>=tC2v?1:0,u:T>=tD2&&T<tS2?1:0}});
      texteNd06P(c,T,tD2,`2${NBSP}unités,`,150,570,62,U); texteNd06P(c,T,tS2,`7${NBSP}dixièmes,`,500,570,62,DI); texteNd06P(c,T,tC2v,`5${NBSP}centièmes`,900,570,62,CE); }
    else if(T>=l1){ /* la virgule : partie entière, partie décimale */
      const g=T>=tG&&T<tDr?1:0, d=T>=tDr?1:0; decimalND(c,'2,75',528,200,300,{lueurs:{0:g,1:T>=tVir&&T<tG?1:0,2:d,3:d}});
      texteNd06P(c,T,tPe,'partie entière',215,460,60,U); texteNd06P(c,T,tDeux1,'2',215,590,130,U);
      texteNd06P(c,T,tPd,'partie décimale',820,460,60,DI); texteNd06P(c,T,tSept1,'7',775,590,130,DI); texteNd06P(c,T,tCinq1,'5',865,590,130,DI); }
    else { /* l'accroche : le chantier, la grue, Jade dans sa cabine */
      c.fillStyle='#d0ebff'; c.fillRect(-120,-20,1300,760); c.fillStyle='#e3c08f'; c.fillRect(-120,600,1300,160);
      c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=5; c.fillRect(-110,430,210,172); for(let i=0;i<3;i++) for(let j=0;j<2;j++){ c.fillStyle='#74c0fc'; c.fillRect(-90+i*64,452+j*72,42,46); }
      treillisNd06P(c,610,700,610,250,70); treillisNd06P(c,-110,120,1170,120,56); treillisNd06P(c,610,120,610,10,40);
      c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(610,6); c.lineTo(60,94); c.moveTo(610,6); c.lineTo(1050,94); c.stroke(); c.fillStyle='#868e96'; c.fillRect(1010,140,130,80);
      c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(250,148); c.lineTo(250,290); c.stroke(); chargeNd06P(c,250,300,330,T);
      /* la cabine, avec Jade en buste */
      c.fillStyle='#e7f5ff'; c.strokeStyle='#f59f00'; c.lineWidth=12; c.beginPath(); c.roundRect(490,152,240,250,18); c.fill(); c.stroke();
      c.save(); c.beginPath(); c.roundRect(496,158,228,238,14); c.clip(); persoNd06P(c,610,680,.9,{t:T,haut:'#f76707',tablier:null,coiffe:'casque',cheveux:'#3b1f0e',peau:'#d9a066'}); c.restore();
      c.fillStyle='#495057'; c.fillRect(496,352,228,44);
      et(c,T,tJade,'Jade',860,290,60,BLEU); et(c,T,tGru,'grutière',910,390,58,VERT); if(T<tEcran) et(c,T,tCharges,'de lourdes charges',250,560,48,ORANGE);
      if(T>=tEcran){ ecranNd06P(c,900,560,330,T>=tEcran+.4?'2,75':null,{z:zoom(T,tEcran+.4,.4)}); et(c,T,tTonnes,'en tonnes',250,560,52,ORANGE); } }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Comment'); const phrase1=[qa('Comment lit-on'),qa(`ce nombre${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quel'); const phrase2=[qb('Quel nombre doit-elle'),qb(`lire sur l'écran${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const ta=(w,k=1)=>mq1(w,k)-q1, tb=(w,k=1)=>mq2(w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`huit${NBSP}dixièmes`,ta('A'),ta('huit',2)],[`huit${NBSP}centièmes`,ta('B'),ta('huit',3)],[`huit${NBSP}unités`,ta('C'),ta('huit',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('huit dixièmes de tonne',[tHuitR,tDixR2,mr1('de'),mr1('tonne')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[decNd06P('3,5'),tb('A',3),tb('trois',2)],[decNd06P('5,03'),tb('B'),tb('cinq',3)],[decNd06P('3,05'),tb('C'),tb('trois',4)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('trois virgule zéro cinq',[tTroisR2,mr2('virgule'),mr2('zéro'),mr2('cinq',2)])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tS2,'Lire un<br>nombre décimal');
  return { clips,FIN,titre:"L'écran de la grutière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
