/* ============================================================
   Série Ti Margo, nombres entiers, fractions et décimaux CM1 (lot 1 de la fin du CM1) — PAYSAGE 05 : « Les boîtes du torréfacteur » (micro fraction_mixte_regrouper), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm1-regrouper-paysage.json.
   Malik, torréfacteur, vend son café dans des boîtes d'un quart de kilo. Un sac d'un kilo, partagé en 4, remplit 4 boîtes : 1 = 4/4.
   2 + 3/4 = 8/4 + 3/4 = 11/4 ; méthode : 2 × 4 = 8 (l'entier × le dénominateur), 8 + 3 = 11 (+ le numérateur).
   Q1 : 3 + 1/4 ; A 4/4, B 13/4, C 3/4 → B (A « 3 + 1 », C « 3 × 1 », barrés). Q2 : des sachets d'un tiers, 2 + 2/3 ; A 8/3, B 4/3, C 6/3 → A
   (B « 2 + 2 » barré ; C : les 2/3 oubliés). Fractions toujours EMPILÉES. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Nd05P).
   ============================================================ */

/* Une fraction empilée, un nombre décimal (virgule rouge), pour la carte (HTML) */
function fracNd05P(n,d){ return `<span class="frNd05P"><span>${n}</span><span>${d}</span></span>`; }
function decNd05P(s){ return s.replace(',','<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreNd05P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreNd05P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreNd05P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteNd05P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs} (nombre, virgule rouge), {w:'=', t, c, k} (signe ou mot).
   Les places sont calculées d'avance : rien ne bouge quand un morceau paraît. taille = hauteur des nombres. Renvoie [x gauche, x droite]. */
function ligneNd05P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeNd05P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,faux=false,r=28,pas=1.22}={}){ if(T<t) return;
  lettreNd05P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>{ const yy=y+(i-(n-1)/2)*taille*pas; ecrire(c,s,x+r+16,yy+2,taille*z,'#ff8787','left');
    if(faux){ c.font=`800 ${taille}px "Segoe UI"`; barreNd05P(c,x+r+10,yy+5,x+r+22+c.measureText(s).width,yy+5,(T-tBar)/.5); } }); }
/* MALIK, le torréfacteur : (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; bras = [[coude], [main]] de chaque côté */
function persoNd05P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier='#f8f9fa',peau='#c68642',cheveux='#212529',coiffe=null,brasG=null,brasD=null}={}){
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
/* Un SAC de café partagé en n tranches égales (de bas en haut), les « pris » premières pleines (nombre ou fonction) ; (x, yBas), w × h ; un pli en haut */
function sacNd05P(c,x,yBas,w,h,n,pris,{lueur=0,etq=null,tEtq=40}={}){
  c.fillStyle='#b5834a'; c.strokeStyle='#7a4a1d'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.5,yBas-h+6); c.lineTo(x-w*.4,yBas-h-w*.16); c.lineTo(x+w*.4,yBas-h-w*.16); c.lineTo(x+w*.5,yBas-h+6); c.closePath(); c.fill(); c.stroke();
  bandePartsE(c,x,yBas-h/2,w,h,n,pris,{vertical:true,coul:'#7b4a22',fond:'#3d5a4a',bord:'#ffe8cc',rayon:12,lueur});
  if(etq) ecrire(c,etq,x,yBas+tEtq*.85,tEtq,CRAIE.blanc); }
/* Un GRAIN de café */
function grainNd05P(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#5c3317'; c.beginPath(); c.ellipse(0,0,r,r*.68,0,0,7); c.fill();
  c.strokeStyle='#c49a6c'; c.lineWidth=Math.max(1.5,r*.13); c.beginPath(); c.moveTo(-r*.8,0); c.quadraticCurveTo(0,r*.35,r*.8,0); c.stroke(); c.restore(); }
/* Une BOÎTE de café (x, yBas), w de large ; frac = [1, 4] écrit dessus si la boîte est grande, sinon un grain */
function boiteNd05P(c,x,yBas,w,frac=null,{z=1,coul='#e8590c',sachet=false}={}){ if(z<=0) return; const k=Math.min(1.12,z), W=w*k, H=W*1.12;
  c.strokeStyle='#fff4e6'; c.lineWidth=Math.max(2.5,W*.035);
  if(sachet){ c.fillStyle=coul; c.beginPath(); c.moveTo(x-W*.36,yBas-H); c.lineTo(x+W*.36,yBas-H); c.lineTo(x+W*.46,yBas); c.lineTo(x-W*.46,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.fillRect(x-W*.3,yBas-H*.95,W*.6,H*.09); }
  else { c.fillStyle=coul; c.beginPath(); c.roundRect(x-W*.46,yBas-H*.86,W*.92,H*.86,W*.07); c.fill(); c.stroke(); c.fillStyle='#862e0a'; c.beginPath(); c.roundRect(x-W*.5,yBas-H,W,H*.2,W*.06); c.fill(); c.stroke(); }
  if(frac){ c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(x-W*.27,yBas-H*.74,W*.54,H*.66,W*.06); c.fill(); fractionE(c,frac[0],frac[1],x,yBas-H*.41,W*.27,{coul:'#212529'}); }
  else grainNd05P(c,x,yBas-H*.38,W*.24,-.5); }
/* Le GRILLOIR : un gros tambour où les grains tournent, un entonnoir, un bac rond devant ; T l'anime */
function grilloirNd05P(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-120,-90,26,90); c.fillRect(94,-90,26,90);
  c.fillStyle='#c2410c'; c.strokeStyle='#5c1f0e'; c.lineWidth=6; c.beginPath(); c.roundRect(-150,-330,300,250,40); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-70,-440); c.lineTo(70,-440); c.lineTo(28,-330); c.lineTo(-28,-330); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-205,96,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.stroke();
  for(let k=0;k<26;k++){ const a=k*2.4+T*1.6, r=18+(k*29)%66; grainNd05P(c,Math.cos(a)*r,-205+Math.sin(a)*r,12,a); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-40,170,44,0,0,7); c.fill(); c.stroke();
  for(let k=0;k<34;k++){ const a=k*2.4+T*.5, r=.2+((k*37)%70)/100; grainNd05P(c,Math.cos(a)*150*r,-44+Math.sin(a)*34*r,12,a); }
  c.strokeStyle='rgba(120,90,60,.35)'; c.lineWidth=9; c.lineCap='round'; for(let k=0;k<3;k++){ const x0=-40+k*40, o=Math.sin(T*2+k)*12; c.beginPath(); c.moveTo(x0,-456); c.quadraticCurveTo(x0+22+o,-486,x0+o,-512); c.stroke(); }
  c.restore(); }

FILMS['regrouper']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.46, '01-quarts':6.08, '02-regrouper':11.63, '03-methode':10.43, '04-question':15.57, '04b-reponse':15.66, '05-question':20.04, '05b-reponse':12.89, '06-appris':11.03, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-quarts':1.1,'02-regrouper':1.3,'03-methode':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frNd05P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frNd05P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frNd05P span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=M('00-accroche'), m1=M('01-quarts'), m2=M('02-regrouper'), m3=M('03-methode'), mq1=M('04-question'), mr1=M('04b-reponse'), mq2=M('05-question'), mr2=M('05b-reponse'), mA=M('06-appris');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', clig=T=>.5+.5*Math.sin(T*6);
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Malik')-.08;
  const tMalik=m0('Malik'), tTor=m0('torréfacteur'), tGrains=m0('grains'), tVend=m0('vend'), tBoites=m0('boîtes'), tQuart=m0('quart');
  const tRemplit=m1('remplit'), tQ4=m1('quatre'), tBoites1=m1('boîtes'), tUn1=m1('Un',2), tCest1=m1("c'est"), tQ4b=m1('quatre',2), tQuarts1=m1('quarts');
  const tDeux=m2('deux'), tEt=m2('et'), tTrois=m2('trois'), tDeux2=m2('Deux',2), tCest2=m2("c'est"), tQuatre2=m2('quatre'), tHuit=m2('huit'), tPlus2=m2('Plus'), tTrois2=m2('trois',2), tOnze2=m2('onze'), tOnze2b=m2('onze',2), tBoites2=m2('boîtes');
  const tReg=m3('regrouper'), tMult=m3('multiplie'), tD3=m3('deux'), tF3=m3('fois'), tQ3=m3('quatre'), tH3=m3('huit'), tAj3=m3("j'ajoute"), tNum3=m3('numérateur'), tT3=m3('trois'), tO3=m3('onze');
  const tTroisQ=mq1('trois'), tEtQ=mq1('et'), tUnQ=mq1('un'), tCombQ=mq1('Combien');
  const tB1=mr1('B'), tTroisR=mr1('Trois'), tCestR=mr1("c'est"), tDouze=mr1('douze'), tPlusR=mr1('Plus'), tUnR=mr1('un'), tTreize=mr1('treize'), tTreize2=mr1('treize',2), tA1=mr1('A'), tAj1=mr1('trois',3), tC1=mr1('C'), tMu1=mr1('trois',4), tCa1=mr1('ça');
  const tSachets=mq2('sachets'), tTiers=mq2('tiers'), tIl2=mq2('Il'), tDeuxQ2=mq2('deux'), tEtQ2=mq2('et'), tDeuxQ2b=mq2('deux',2), tCombQ2=mq2('Combien');
  const tA2=mr2('A'), tDeuxR=mr2('Deux'), tCestR2=mr2("c'est"), tSix=mr2('six'), tPlusR2=mr2('Plus'), tDeuxR2=mr2('deux',3), tHuitR=mr2('huit'), tB2=mr2('B'), tAj2=mr2('deux',4), tC2=mr2('C'), tOub=mr2('oublié');
  const tMulA=mA('multiplie'), tAjA=mA("j'ajoute"), tDeuxA=mA('Deux'), tEtA=mA('et',2), tTroisA=mA('trois'), tCestA=mA("c'est"), tOnzeA=mA('onze');
  const CAFE='#ffc078';
  const rep1=tTroisR-.12, rep2=tDeuxR-.12; /* la scène de la question reste jusqu'au premier mot utile de la réponse */

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteNd05P(c,T,tMulA,`1. l'entier × le dénominateur`,-50,130,58,OR,'left');
      texteNd05P(c,T,tAjA,'2. + le numérateur',-50,250,58,BL,'left');
      ligneNd05P(c,T,528,480,112,[{w:'2',t:ap,c:OR},{w:'+',t:ap},{f:[3,4],t:ap,c:BL},{w:'=',t:tCestA},{f:[8,4],t:tCestA,c:OR},{w:'+',t:tCestA},{f:[3,4],t:tCestA,c:BL},{w:'=',t:tOnzeA},{f:[11,4],t:tOnzeA,c:OK}]); }
    else if(T>=rep2){ /* 2 = 6/3 ; 6/3 + 2/3 = 8/3 ; huit sachets */
      ligneNd05P(c,T,205,90,92,[{w:'2',t:tDeuxR,c:OR},{w:'=',t:tCestR2},{f:[6,3],t:tSix,c:OR}]);
      ligneNd05P(c,T,205,270,92,[{f:[6,3],t:tSix,c:OR},{w:'+',t:tPlusR2},{f:[2,3],t:tDeuxR2,c:BL},{w:'=',t:tHuitR},{f:[8,3],t:tHuitR,c:OK}]);
      for(let i=0;i<8;i++){ const t=i<3?tCestR2+.2+i*.15:i<6?tCestR2+.9+(i-3)*.15:tDeuxR2+(i-6)*.2; boiteNd05P(c,-42+i*59+Math.floor(i/3)*18,450,52,null,{z:zoom(T,t,.4),coul:i<6?'#e67700':'#1c7ed6',sachet:true}); }
      piegeNd05P(c,T,'B',-50,535,['2 + 2'],tB2,tAj2,tAj2+1,{taille:56,faux:true});
      if(T>=tC2){ lettreNd05P(c,'C',-50,645,{barre:(T-tOub-.9)/.4,z:zoom(T,tC2,.4)}); ligneNd05P(c,T,-6,645,66,[{w:'les',t:tOub,c:RG},{f:[2,3],t:tOub,c:RG,cb:RG},{w:'oubliés',t:tOub,c:RG}],{align:'left'}); } }
    else if(T>=q2){ const avant=T<tIl2;
      if(avant){ /* le sachet d'un tiers : 1 = 3/3 */
        sacNd05P(c,70,370,180,250,3,3,{etq:`1${NBSP}kg`,tEtq:52});
        boiteNd05P(c,350,370,170,[1,3],{z:zoom(T,tSachets,.45),coul:'#e67700',sachet:true});
        ligneNd05P(c,T,205,570,110,[{w:'1',t:tTiers,c:OR},{w:'=',t:tTiers},{f:[3,3],t:tTiers,c:OR}]); }
      else { /* 2 + 2/3 */
        if(T>=tDeuxQ2){ sacNd05P(c,10,230,125,190,3,3,{etq:`1${NBSP}kg`}); if(T>=tDeuxQ2+.2) sacNd05P(c,180,230,125,190,3,3,{etq:`1${NBSP}kg`}); }
        if(T>=tDeuxQ2b) sacNd05P(c,380,230,125,190,3,2);
        ligneNd05P(c,T,205,384,104,[{w:'2',t:tDeuxQ2,c:OR},{w:'+',t:tEtQ2},{f:[2,3],t:tDeuxQ2b,c:BL}]);
        ligneNd05P(c,T,205,653,58,[{w:'1',t:q2,c:CAFE},{w:'=',t:q2},{f:[3,3],t:q2,c:CAFE}]);
        et(c,T,tCombQ2,`combien de tiers${NBSP}?`,205,540,48,ROSE,1); } }
    else if(T>=rep1){ /* 3 = 12/4 ; 12/4 + 1/4 = 13/4 ; treize boîtes */
      ligneNd05P(c,T,205,90,88,[{w:'3',t:tTroisR,c:OR},{w:'=',t:tCestR},{f:[12,4],t:tDouze,c:OR}]);
      ligneNd05P(c,T,205,265,88,[{f:[12,4],t:tDouze,c:OR},{w:'+',t:tPlusR},{f:[1,4],t:tUnR,c:BL},{w:'=',t:tTreize},{f:[13,4],t:tTreize,c:OK}]);
      for(let i=0;i<13;i++){ const rg=i<8?0:1, j=rg?i-8:i, t=i<12?tCestR+.2+i*.14:tUnR; boiteNd05P(c,-50+j*62+Math.floor(j/4)*24,430+rg*86,54,null,{z:zoom(T,t,.4),coul:i<12?'#e8590c':'#1c7ed6'}); }
      et(c,T,tTreize2,`13${NBSP}boîtes`,402,490,46,VERT);
      piegeNd05P(c,T,'A',-50,630,['3 + 1'],tA1,tAj1,tAj1+1,{taille:58,faux:true});
      piegeNd05P(c,T,'C',235,630,['3 × 1'],tC1,tMu1,tMu1+1,{taille:58,faux:true}); }
    else if(T>=q1){ /* 3 + 1/4 */
      for(let i=0;i<3;i++) sacNd05P(c,-30+i*130,240,108,200,4,4,{etq:`1${NBSP}kg`});
      sacNd05P(c,420,240,108,200,4,1);
      ligneNd05P(c,T,205,430,130,[{w:'3',t:tTroisQ,c:OR},{w:'+',t:tEtQ},{f:[1,4],t:tUnQ,c:BL}]);
      et(c,T,tCombQ,`combien de quarts${NBSP}?`,205,620,48,ROSE,1); }
    else if(T>=l3){ /* la méthode */
      ligneNd05P(c,T,528,130,120,[{w:'2',t:l3,c:OR},{w:'+',t:l3},{f:[3,4],t:l3,c:BL},{w:'=',t:l3},{f:[11,4],t:l3,c:OK}]);
      texteNd05P(c,T,tMult,"l'entier × le dénominateur :",-60,370,54,OR,'left');
      ligneNd05P(c,T,910,370,88,[{w:'2',t:tD3,c:OR},{w:'×',t:tF3},{w:'4',t:tQ3,c:J},{w:'=',t:tH3},{w:'8',t:tH3,c:OR}]);
      texteNd05P(c,T,tAj3,'+ le numérateur :',-60,560,54,BL,'left');
      ligneNd05P(c,T,890,560,88,[{w:'8',t:tAj3,c:OR},{w:'+',t:tAj3},{w:'3',t:tT3,c:BL},{w:'=',t:tO3},{w:'11',t:tO3,c:OK,k:1}]); }
    else if(T>=l2){ /* 2 + 3/4 : les sacs se vident en 11 boîtes */
      const vide=(t)=>entreE(T,t,t+.7);
      if(T>=tDeux) for(let i=0;i<2;i++) sacNd05P(c,0+i*175,215,130,185,4,k=>1-vide((i?tHuit-.55:tQuatre2)+(3-k)*.12),{etq:`1${NBSP}kg`});
      if(T>=tTrois) sacNd05P(c,385,215,130,185,4,k=>k<3?1-vide(tTrois2+(2-k)*.12):0);
      ligneNd05P(c,T,760,120,120,[{w:'2',t:tDeux,c:OR},{w:'+',t:tEt},{f:[3,4],t:tTrois,c:BL}]);
      for(let i=0;i<11;i++){ const g=Math.floor(i/4), t=(g===0?tQuatre2:g===1?tHuit-.55:tTrois2)+(i%4)*.12+.3; boiteNd05P(c,-40+i*92+g*34,392,78,null,{z:zoom(T,t,.4),coul:g<2?'#e8590c':'#1c7ed6'}); }
      ligneNd05P(c,T,110,515,92,[{w:'2',t:tDeux2,c:OR},{w:'=',t:tCest2},{f:[8,4],t:tHuit,c:OR}]);
      ligneNd05P(c,T,680,515,92,[{f:[8,4],t:tPlus2,c:OR},{w:'+',t:tPlus2},{f:[3,4],t:tTrois2,c:BL},{w:'=',t:tOnze2},{f:[11,4],t:tOnze2,c:OK}]);
      et(c,T,tOnze2b,`11${NBSP}boîtes`,528,660,54,VERT); }
    else if(T>=l1){ /* 1 kg remplit 4 boîtes d'un quart : 1 = 4/4 */
      sacNd05P(c,90,420,230,330,4,k=>1-entreE(T,tRemplit+(3-k)*.35,tRemplit+(3-k)*.35+.3),{etq:`1${NBSP}kg`,tEtq:64});
      for(let i=0;i<4;i++) boiteNd05P(c,360+i*205,420,180,[1,4],{z:zoom(T,tRemplit+.25+i*.35,.4)});
      ligneNd05P(c,T,600,600,130,[{w:'1',t:tUn1,c:OR},{w:'=',t:tCest1},{f:[4,4],t:tQ4b,c:OR}]); }
    else { /* l'accroche : l'atelier, le grilloir, Malik, les sacs et les boîtes */
      c.fillStyle='#fff4e6'; c.fillRect(-120,-20,1300,760); c.fillStyle='#c49a6c'; c.fillRect(-120,580,1300,180);
      grilloirNd05P(c,110,650,1.02,T);
      persoNd05P(c,420,670,1,{t:T,haut:'#2f6f4f',tablier:'#e9dcc3',bas:'#343a40',brasG:[[-100,-300],[-150,-250+Math.sin(T*3)*10]]});
      c.fillStyle='#8a5a2b'; c.fillRect(570,520,570,26); c.fillRect(600,546,22,100); c.fillRect(1090,546,22,100);
      sacNd05P(c,660,518,120,190,1,1); sacNd05P(c,800,518,120,190,1,1); ecrire(c,`1${NBSP}kg`,660,430,40,'#fff4e6'); ecrire(c,`1${NBSP}kg`,800,430,40,'#fff4e6');
      const zb=T>=tBoites?1+.12*Math.sin(Math.min(1,(T-tBoites)/.6)*Math.PI):1; boiteNd05P(c,945,518,105,[1,4],{z:zb}); boiteNd05P(c,1070,518,105,[1,4],{z:zb});
      et(c,T,tMalik,'Malik',420,60,62,BLEU); et(c,T,tTor,'torréfacteur',850,90,60,VERT);
      et(c,T,tGrains,'des grains de café',860,215,48,ORANGE); if(T>=tQuart) et(c,T,tQuart,`un quart de kilo`,870,632,50,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien de quarts'),qa(`de kilo${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb(`Combien de tiers${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const ta=(w,k=1)=>mq1(w,k)-q1, tb=(w,k=1)=>mq2(w,k)-q2, kg=`${NBSP}de${NBSP}kg`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracNd05P(4,4)+kg,ta('A',2),ta('quatre')],[fracNd05P(13,4)+kg,ta('B'),ta('treize')],[fracNd05P(3,4)+kg,ta('C'),ta('trois',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('treize quarts',[tTreize,mr1('quarts',3)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracNd05P(8,3)+kg,tb('A',2),tb('huit')],[fracNd05P(4,3)+kg,tb('B'),tb('quatre')],[fracNd05P(6,3)+kg,tb('C'),tb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('huit tiers',[tHuitR,mr2('tiers',4)])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tBoites2,'Regrouper<br>en une fraction');
  return { clips,FIN,titre:"Les boîtes du torréfacteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
