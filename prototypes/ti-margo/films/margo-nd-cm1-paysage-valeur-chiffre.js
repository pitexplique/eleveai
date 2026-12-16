/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 08 : « La balance de la bouchère » (micro decimal_valeur_chiffre), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-valeur-chiffre-paysage.json.
   Aïcha, bouchère, pèse la viande : 1,36 kg. Le 3 vaut 3 dixièmes (0,3), le 6 vaut 6 centièmes (0,06) ; 1,36 = 1 + 0,3 + 0,06. Dans 2,22 : 2, 0,2, 0,02.
   Q1 : le rôti coûte 12,45 €, que vaut le 4 ? A 4, B 0,4, C 40 → B (40 centimes). Q2 : 8,04 kg, que vaut le 4 ? A 0,4, B 4, C 0,04 → C.
   La VIRGULE en rouge vif, chaque chiffre de la couleur de son rang. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd08P).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd08P(n,d){ return `<span class="frNd08P"><span>${n}</span><span>${d}</span></span>`; }
function decNd08P(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd08P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd08P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd08P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd08P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd08P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeNd08P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd08P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd08P(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* AÏCHA, la bouchère : (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; bras = [[coude], [main]] de chaque côté */
function persoNd08P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier='#f8f9fa',peau='#c68642',cheveux='#212529',coiffe=null,brasG=null,brasD=null}={}){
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
/* Un RÔTI ficelé : (x, yBas), w */
function rotiNd08P(c,x,yBas,w){ const h=w*.46; c.fillStyle='#c92a2a'; c.strokeStyle='#7d1a1a'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yBas-h/2,w/2,h/2,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffe3e3'; c.beginPath(); c.ellipse(x-w*.4,yBas-h/2,w*.075,h*.36,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(x-w*.4,yBas-h/2,w*.045,h*.24,0,0,7); c.fill();
  c.strokeStyle='#fff4e6'; c.lineWidth=5; for(let k=0;k<5;k++){ const u=-.22+k*.145, e=Math.sqrt(Math.max(0,1-4*u*u)); c.beginPath(); c.ellipse(x+u*w,yBas-h/2,w*.03,h/2*e,0,-Math.PI/2,Math.PI/2); c.stroke(); } }
/* La BALANCE : plateau en haut, écran devant ; (x, yBas), w ; texte = le nombre affiché, u = l'unité ; lueurs sur les caractères ; renvoie le haut du plateau */
function balNd08P(c,x,yBas,w,texte,u,{z=1,lueurs={}}={}){ const h=w*.46; c.fillStyle='#868e96'; c.fillRect(x-w*.06,yBas-h-w*.07,w*.12,w*.09); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.52,yBas-h-w*.1,w*1.04,w*.05,8); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,20); c.fill(); c.stroke(); c.fillStyle='#0b1f17'; c.beginPath(); c.roundRect(x-w*.45,yBas-h*.9,w*.9,h*.76,12); c.fill();
  if(texte&&z>0){ const t=w*.23, l=decimalND(c,texte,x-w*.1,yBas-h*.52,t,{coul:'#b2f2bb',z,lueurs}); ecrire(c,u,x-w*.1+l/2+w*.12,yBas-h*.5,t*.62,'#b2f2bb'); } return yBas-h-w*.1; }

FILMS['valeur-chiffre']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.74, '01-tableau':6.29, '02-valeur':15.2, '03-meme-chiffre':9.35, '04-question':16.39, '04b-reponse':12.48, '05-question':19, '05b-reponse':14.63, '06-appris':14.75, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.1,'02-valeur':1.3,'03-meme-chiffre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frNd08P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frNd08P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd08P span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=M('00-accroche'), m1=M('01-tableau'), m2=M('02-valeur'), m3=M('03-meme-chiffre'), mq1=M('04-question'), mr1=M('04b-reponse'), mq2=M('05-question'), mr2=M('05b-reponse'), mA=M('06-appris');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Aïcha')-.08;
  const tAi=m0('Aïcha'), tBou=m0('bouchère'), tPese=m0('pèse'), tBal=m0('balance'), tAff=m0('affiche');
  const tUne=m1('une'), tTrois1=m1('trois'), tSix1=m1('six');
  const tLe3=m2('trois'), tT3=m2('trois',2), tZ3=m2('zéro'), tLe6=m2('six'), tS6=m2('six',2), tZ6=m2('zéro',2), tUn2=m2('Un'), tCest=m2("c'est"), tUn2b=m2('un',2), tPl1=m2('plus'), tZa=m2('zéro',4), tPl2=m2('plus',2), tZb=m2('zéro',5);
  const tSelon=m3('selon'), tD1=m3('deux',2), tD2=m3('zéro'), tD3=m3('zéro',2);
  const tDouze=mq1('douze'), tQue=mq1('Que'), tQuat=mq1('quatre');
  const tB1=mr1('B'), tLeR=mr1('Le'), tQuatR=mr1('quatre'), tQuatD=mr1('quatre',2), tZeroR=mr1('zéro'), tQuar=mr1('Quarante'), tAr=mr1('A'), tCr=mr1('C'), tPlac=mr1('placent'), tVirR=mr1('virgule',3);
  const tRest=mq2('restaurant'), tHuit=mq2('huit'), tQue2=mq2('Que');
  const tC2=mr2('C'), tZero2=mr2('zéro'), tLeQ=mr2('quatre'), tCen2=mr2('centièmes'), tVaut2=mr2('vaut'), tA2=mr2('A'), tOub=mr2('oublié'), tPla2=mr2('place'), tB2=mr2('B'), tUni2=mr2('unités'), tHuit2=mr2('huit');
  const tDep=mA('dépend'), tJuste=mA('Juste'), tEns=mA('ensuite'), tUnA=mA('Un'), tCestA=mA("c'est"), tUnA2=mA('un',2), tPlA=mA('plus'), tTrA=mA('trois'), tPlA2=mA('plus',2), tSiA=mA('six');
  const U=coulRangND('u');
  const rep1=tLeR-.12, rep2=tZero2-.2-.12; /* la scène de la question reste jusqu'au premier mot utile de la réponse */

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteNd08P(c,T,tDep,"la valeur d'un chiffre dépend de sa place",528,80,50,J);
      tableauND(c,T,528,340,215,['1','3','6'],{lueurs:{di:T>=tJuste&&T<tEns?1:0,ce:T>=tEns&&T<tUnA?1:0}});
      ligneNd08P(c,T,528,590,104,[{n:'1,36',t:tUnA,rangs:true},{w:'=',t:tCestA},{w:'1',t:tUnA2,c:U},{w:'+',t:tPlA},{n:'0,3',t:tTrA,c:DI},{w:'+',t:tPlA2},{n:'0,06',t:tSiA,c:CE}]); }
    else if(T>=rep2){ /* 8,04 : le 4 est aux centièmes */
      tableauND(c,T,200,202,190,['8','0','4'],{lueurs:{di:(T>=tZero2&&T<tLeQ)||(T>=tOub&&T<tB2)?1:0,ce:T>=tLeQ&&T<tA2?1:0,u:T>=tUni2?1:0}});
      ligneNd08P(c,T,205,380,84,[{w:`4${NBSP}centièmes :`,t:tCen2,c:CE,k:.6},{n:'0,04',t:tVaut2,c:OK}]);
      piegeNd08P(c,T,'A',-50,510,['le 0 est aux dixièmes'],tA2,tOub,tPla2+.8,{taille:44});
      piegeNd08P(c,T,'B',-50,630,['avant la virgule,',`il y a 8`],tB2,tUni2-.2,tHuit2+.7,{taille:44}); }
    else if(T>=q2){ /* 8,04 kg pour un restaurant */
      const y=balNd08P(c,205,540,400,T>=tHuit?'8,04':null,'kg',{z:zoom(T,tHuit,.4),lueurs:{3:T>=tQue2?2*clig(T):0}}); rotiNd08P(c,105,y,205); rotiNd08P(c,315,y,205); rotiNd08P(c,212,y-80,215);
      et(c,T,tRest,'pour un restaurant',205,60,48,VERT);
      et(c,T,tQue2,`que vaut le 4${NBSP}?`,205,640,52,ROSE,1); }
    else if(T>=rep1){ /* 12,45 : le 4 est aux dixièmes */
      tableauND(c,T,200,170,146,['1','2','4','5'],{rangs:['d','u','di','ce'],lueurs:{di:T>=tQuatR&&T<tAr?1:0}});
      ligneNd08P(c,T,205,330,92,[{w:`4${NBSP}dixièmes :`,t:tQuatD,c:DI,k:.6},{n:'0,4',t:tZeroR,c:OK},{w:`€`,t:tZeroR+.9,c:OK,k:.75}],{jour:.26});
      texteNd08P(c,T,tQuar,`40${NBSP}centimes`,205,440,62,J);
      if(T>=tAr) lettreNd08P(c,'A',-50,580,{barre:(T-tVirR-.6)/.4,z:zoom(T,tAr,.4)});
      piegeNd08P(c,T,'C',25,580,['le 4 est après','la virgule'],tCr,tPlac,tVirR+.6,{taille:52}); }
    else if(T>=q1){ /* l'étiquette du rôti : 12,45 € */
      c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(205,230); c.lineTo(205,330); c.stroke(); rotiNd08P(c,205,245,420);
      if(T>=tDouze){ c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.roundRect(-35,325,480,190,28); c.fill(); c.stroke(); decimalND(c,'12,45',160,422,125,{coul:'#212529',z:zoom(T,tDouze,.4),lueurs:{3:T>=tQue?2.4*clig(T):0}}); ecrire(c,'€',385,424,95,'#212529'); }
      et(c,T,tQue,`que vaut le 4${NBSP}?`,205,640,52,ROSE,1); }
    else if(T>=l3){ /* 2,22 : la place change la valeur */
      const g=[T>=tD1&&T<tD2,T>=tD2&&T<tD3,T>=tD3]; decimalND(c,'2,22',528,180,270,{rangs:true,lueurs:{0:g[0]?1:0,2:g[1]?1:0,3:g[2]?1:0}});
      const pas=270*.6, x0=528-pas*3.55/2, xs=[x0+pas/2,x0+pas*2.05,x0+pas*3.05], X=[160,528,900], V=['2','0,2','0,02'], K=[U,DI,CE], t=[tD1,tD2,tD3];
      for(let i=0;i<3;i++) if(T>=t[i]){ c.strokeStyle=K[i]; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xs[i],355); c.lineTo(X[i],435); c.stroke(); decimalND(c,V[i],X[i],515,130,{coul:K[i],z:zoom(T,t[i],.4)}); }
      texteNd08P(c,T,tSelon,'la valeur dépend de la place',528,655,56,J); }
    else if(T>=l2){ /* ce que vaut chaque chiffre */
      decimalND(c,'1,36',528,105,190,{rangs:true,lueurs:{2:T>=tLe3&&T<tLe6?1:0,3:T>=tLe6&&T<tUn2?1:0}});
      ligneNd08P(c,T,528,290,96,[{w:'le 3 vaut',t:tLe3,k:.64},{w:`3${NBSP}dixièmes :`,t:tT3,c:DI,k:.64},{n:'0,3',t:tZ3,c:DI}]);
      ligneNd08P(c,T,528,420,96,[{w:'le 6 vaut',t:tLe6,k:.64},{w:`6${NBSP}centièmes :`,t:tS6,c:CE,k:.64},{n:'0,06',t:tZ6,c:CE}]);
      ligneNd08P(c,T,528,590,112,[{n:'1,36',t:tUn2,rangs:true},{w:'=',t:tCest},{w:'1',t:tUn2b,c:U},{w:'+',t:tPl1},{n:'0,3',t:tZa,c:DI},{w:'+',t:tPl2},{n:'0,06',t:tZb,c:CE}]); }
    else if(T>=l1){ /* le tableau */
      decimalND(c,'1,36',528,95,160);
      tableauND(c,T,528,450,255,['1','3','6'],{tCh:[tUne,tTrois1,tSix1],tVirgule:tUne,lueurs:{u:T>=tUne&&T<tTrois1?1:0,di:T>=tTrois1&&T<tSix1?1:0,ce:T>=tSix1?1:0}}); }
    else { /* l'accroche : la boucherie, Aïcha et sa balance */
      c.fillStyle='#fff5f5'; c.fillRect(-120,-20,1300,760); c.fillStyle='#ffc9c9'; for(let k=0;k<11;k++) c.fillRect(-110+k*120,0,60,26);
      c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(-100,130); c.lineTo(215,130); c.stroke();
      for(let k=0;k<3;k++){ const x=-60+k*110; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(x,130); c.lineTo(x,160); c.stroke(); for(let j=0;j<3;j++){ c.fillStyle='#b5493b'; c.strokeStyle='#7d1a1a'; c.lineWidth=3; c.beginPath(); c.ellipse(x,192+j*62,20,32,0,0,7); c.fill(); c.stroke(); } }
      persoNd08P(c,350,740,1.05,{t:T,haut:'#f8f9fa',tablier:'#ced4da',peau:'#a9714b',coiffe:'toque',cheveux:'#212529'});
      c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.rect(-120,570,1300,170); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-120,570,1300,18);
      const y=balNd08P(c,800,568,400,T>=tAff?'1,36':null,'kg',{z:zoom(T,tAff,.4)}); rotiNd08P(c,800,y,270); rotiNd08P(c,60,566,200);
      et(c,T,tAi,'Aïcha',520,60,62,BLEU); et(c,T,tBou,'bouchère',830,80,60,VERT); if(T<tBal) et(c,T,tPese,'elle pèse la viande',820,650,52,ORANGE); et(c,T,tBal,'la balance',820,650,52,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const ta=(w,k=1)=>mq1(w,k)-q1, tb=(w,k=1)=>mq2(w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('Que vaut',[tQue,mq1('vaut')]),phraseE(`le chiffre 4${NBSP}?`,[mq1('le',2),mq1('chiffre'),tQuat])],pause:pause1,
      choix:[['4',ta('A'),ta('quatre',2)],[decNd08P('0,4'),ta('B'),ta('zéro')],['40',ta('C'),ta('quarante')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('zéro virgule quatre',[tZeroR,mr1('virgule',2),mr1('quatre',3)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('Que vaut',[tQue2,mq2('vaut')]),phraseE(`le chiffre 4${NBSP}?`,[mq2('le'),mq2('chiffre'),mq2('quatre',2)])],pause:pause2,
      choix:[[decNd08P('0,4'),tb('A'),tb('zéro',2)],['4',tb('B'),tb('quatre',4)],[decNd08P('0,04'),tb('C'),tb('zéro',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('quatre centièmes',[tLeQ,tCen2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tZb+.8,"La valeur<br>d'un chiffre");
  return { clips,FIN,titre:"La balance de la bouchère",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
