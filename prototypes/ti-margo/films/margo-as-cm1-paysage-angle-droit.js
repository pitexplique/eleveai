/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 83 : « Les étagères du monteur d'étagères » (micro angle_droit), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-angle-droit-paysage.json.
   Marceau, monteur d'étagères, dans une librairie ; un chat roux dort sur la planche du haut. Le coin d'une feuille rentre pile : angle droit, petit carré.
   Q1 : où vois-tu un angle droit ? → A (le coin d'un livre ; B la part de tarte et C les ciseaux : trop fermés).
   Q2 : l'équerre dans un coin un peu trop ouvert laisse un trou → C (A : l'œil se trompe ; B : il faut toucher les deux côtés).
   Questions et réponses à x < 512. Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As83P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs83P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisAs83P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const eaAs83P=u=>u<=0?0:u>=1?1:u*u*(3-2*u), radAs83P=d=>d*Math.PI/180;
/* Une PLANCHE de bois : part de P vers « a » degrés (90 = vers le haut), longue de len ; épaisseur ep, d'un côté (signe de ep : + à droite du sens de marche) */
function plancheAs83P(c,P,a,len,ep){ c.save(); c.translate(P[0],P[1]); c.rotate(-radAs83P(a)); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.rect(0,Math.min(0,ep),len,Math.abs(ep)); c.fill(); c.stroke(); c.strokeStyle='rgba(107,63,29,.45)'; c.lineWidth=2.5;
  for(const f of [.3,.66]){ c.beginPath(); c.moveTo(10,ep*f); c.bezierCurveTo(len*.3,ep*f-4,len*.6,ep*f+4,len-10,ep*f); c.stroke(); } c.restore(); }
/* Un COIN d'étagère : la planche part de S vers aP, le montant vers aM ; l'épaisseur est à l'EXTÉRIEUR de l'angle */
function coinAs83P(c,S,aP,aM,lenP,lenM,ep){ plancheAs83P(c,S,aP,lenP,ep); const d=[Math.cos(radAs83P(aM)),-Math.sin(radAs83P(aM))]; plancheAs83P(c,[S[0]-d[0]*ep,S[1]-d[1]*ep],aM,lenM+ep,-ep); }
/* Le COIN d'une FEUILLE : son coin en S, un bord vers « a » degrés (long de w), l'autre vers a + 90 (long de h) */
function feuilleAs83P(c,S,a,w,h,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(S[0],S[1]); c.rotate(-radAs83P(a)); c.fillStyle='#fffdf5'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.rect(0,-h,w,h); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=-h+34;y<-14;y+=30){ c.beginPath(); c.moveTo(10,y); c.lineTo(w-10,y); c.stroke(); } c.restore(); }
/* Le CHAT ROUX qui dort, couché en boule : (x, yBas) le dessous, s (≈ 190 × 100 px à s = 1) */
function chatAs83P(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const OR='#f08c00', OF='#b35900';
  const souffle=1+.03*Math.sin(T*2.2);
  c.strokeStyle=OR; c.lineWidth=18; c.beginPath(); c.moveTo(-70,-14); c.quadraticCurveTo(-96,10,-40,6); c.quadraticCurveTo(10,4,30,-4); c.stroke(); c.strokeStyle=OF; c.lineWidth=3; c.beginPath(); c.moveTo(-70,-14); c.quadraticCurveTo(-96,10,-40,6); c.stroke();
  c.fillStyle=OR; c.strokeStyle=OF; c.lineWidth=3; c.beginPath(); c.ellipse(-8,-36*souffle,78,36*souffle,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#c45f00'; c.lineWidth=7; for(const k of [-52,-28,-4,20]){ c.beginPath(); c.moveTo(k,-68*souffle); c.quadraticCurveTo(k+8,-50,k+2,-34); c.stroke(); }
  c.fillStyle=OR; c.strokeStyle=OF; c.lineWidth=3; c.beginPath(); c.moveTo(42,-62); c.lineTo(48,-98); c.lineTo(66,-70); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(76,-70); c.lineTo(96,-96); c.lineTo(98,-62); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(48,-68); c.lineTo(51,-88); c.lineTo(60,-72); c.closePath(); c.moveTo(80,-70); c.lineTo(93,-88); c.lineTo(94,-66); c.closePath(); c.fill();
  c.fillStyle=OR; c.beginPath(); c.arc(70,-44,32,0,7); c.fill(); c.stroke(); c.strokeStyle='#c45f00'; c.lineWidth=5; for(const k of [62,70,78]){ c.beginPath(); c.moveTo(k,-74); c.lineTo(k,-62); c.stroke(); }
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(72,-30,20,13,0,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.moveTo(66,-38); c.lineTo(78,-38); c.lineTo(72,-31); c.closePath(); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=3.5; for(const k of [56,86]){ c.beginPath(); c.arc(k,-48,8,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.strokeStyle='#5c2d12'; c.lineWidth=1.8; for(const [a,b] of [[-1,-30],[-1,-24],[1,-30],[1,-24]]){ c.beginPath(); c.moveTo(72+a*16,-31); c.lineTo(72+a*44,b); c.stroke(); }
  c.fillStyle=OR; c.strokeStyle=OF; c.lineWidth=3; c.beginPath(); c.ellipse(30,-8,26,11,0,0,7); c.fill(); c.stroke();
  c.restore(); }
/* La VISSEUSE de Marceau : la main sur la poignée en (x, y), le foret vers la droite (sens = 1) ou la gauche */
function visseuseAs83P(c,T,x,y,s,sens=1,tourne=false){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.lineJoin='round';
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-10,-8,20,46,6); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-18,36,36,18,5); c.fill();
  c.fillStyle='#fab005'; c.strokeStyle='#7a5200'; c.lineWidth=3; c.beginPath(); c.roundRect(-20,-34,62,28,9); c.fill(); c.stroke(); c.fillStyle='#212529'; c.fillRect(-6,-28,26,6);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(42,-28,14,20,3); c.fill(); c.strokeStyle='#dee2e6'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(56,-18); c.lineTo(80,-18); c.stroke();
  if(tourne){ c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2.5; const a=T*20; for(const k of [0,1]){ c.beginPath(); c.ellipse(68,-18,6,11,0,a+k*Math.PI,a+k*Math.PI+1.4); c.stroke(); } }
  c.restore(); }
/* La CAISSE À OUTILS rouge : (x, yBas), s */
function caisseAs83P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#5c3d1e'; c.lineWidth=9; c.beginPath(); c.moveTo(-30,-72); c.lineTo(-56,-136); c.stroke(); c.fillStyle='#868e96'; c.save(); c.translate(-58,-140); c.rotate(-.4); c.fillRect(-26,-10,52,18); c.restore();
  c.strokeStyle='#e8590c'; c.lineWidth=11; c.beginPath(); c.moveTo(34,-72); c.lineTo(44,-108); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(44,-108); c.lineTo(50,-138); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.roundRect(-84,-74,168,74,8); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-84,-50,168,8);
  c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-74); c.lineTo(-34,-92); c.lineTo(34,-92); c.lineTo(34,-74); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(-12,-36,24,12); c.restore(); }
/* MARCEAU, monteur d'étagères : t-shirt vert, tablier de cuir aux poches pleines d'outils (tournevis, crayon, mètre) */
function marceauAs83P(c,x,yBas,s,o={}){ persoAs83P(c,x,yBas,s,{haut:'#2f9e44',bas:'#495057',tablier:'#8a5a2b',peau:'#e0ac69',cheveux:'#5c3a1e',bottes:'#5c3a1e',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e03131'; c.fillRect(-30,-292,10,40); c.fillStyle='#ced4da'; c.fillRect(-27,-306,4,16); c.fillStyle='#fcc419'; c.fillRect(-8,-298,8,46); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(12,-282,28,28,6); c.fill();
  c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(-38,-262,76,44,8); c.fill(); c.strokeStyle='#4a2e14'; c.lineWidth=3; c.stroke(); c.restore(); }
/* Une rangée de LIVRES debout, de x0 à x1, posés sur yBas */
function livresAs83P(c,x0,x1,yBas,graine,hMax=100){ const C=['#1c7ed6','#e03131','#2f9e44','#f08c00','#7048e8','#0c8599','#c2255c','#e8590c']; let x=x0, i=0;
  while(true){ const k=(i*37+graine*11)%8, w=20+((i*13+graine*7)%4)*5, h=hMax*(.68+((i*29+graine*5)%5)*.07); if(x+w>x1) break;
    c.fillStyle=C[k]; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.beginPath(); c.rect(x,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(x+3,yBas-h*.78,w-6,5); c.fillRect(x+3,yBas-h*.3,w-6,4); x+=w+2; i++; } }
/* Une BIBLIOTHÈQUE pleine : x0 → x1, planches aux hauteurs Y */
function biblioAs83P(c,x0,x1,Y,graine){ c.fillStyle='#7a4a24'; c.fillRect(x0,Y[0]-150,x1-x0,Y[Y.length-1]-Y[0]+180); c.fillStyle='#5c3418'; c.fillRect(x0+16,Y[0]-134,x1-x0-32,Y[Y.length-1]-Y[0]+150);
  Y.forEach((y,i)=>{ livresAs83P(c,x0+22,x1-22,y,graine+i,118); c.fillStyle='#9c6b3e'; c.fillRect(x0,y,x1-x0,16); }); }
/* Un CARTON fermé : (x, yBas), w, h */
function cartonAs83P(c,x,yBas,w,h){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='#c4894f'; c.fillRect(x-12,yBas-h,24,h*.4); c.strokeStyle='#8a5a2b'; c.beginPath(); c.moveTo(x-w/2,yBas-h+h*.18); c.lineTo(x+w/2,yBas-h+h*.18); c.stroke(); }
/* La LIBRAIRIE de l'accroche */
function librairieAs83P(c){ c.fillStyle='#ead9b6'; c.fillRect(-140,-60,1340,860); c.fillStyle='#9c6b3e'; c.fillRect(-140,650,1340,200); c.strokeStyle='#7a4f2a'; c.lineWidth=3; for(let x=-140;x<1200;x+=130){ c.beginPath(); c.moveTo(x,650); c.lineTo(x-40,760); c.stroke(); }
  biblioAs83P(c,-95,235,[200,360,520,650],1); biblioAs83P(c,925,1135,[200,360,520,650],5); }
/* Un LIVRE vu de face (couverture) : (x, y) le coin en haut à gauche, w, h */
function livreAs83P(c,x,y,w,h,coul='#1c7ed6'){ c.save(); c.fillStyle=coul; c.strokeStyle='#0b3d6e'; c.lineWidth=4; c.lineJoin='miter'; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke();
  c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(x+2,y+2,18,h-4); c.fillStyle='#fff3bf'; c.fillRect(x+44,y+h*.22,w-70,h*.24); c.fillStyle='#fab005'; c.beginPath(); c.arc(x+w*.58,y+h*.72,h*.12,0,7); c.fill(); c.restore(); }
/* Une PART DE TARTE aux pommes : la pointe en (x, y), vers la gauche ; R la longueur, ouv l'ouverture (en degrés) */
function tarteAs83P(c,x,y,R,ouv){ const a=radAs83P(ouv/2); c.save(); c.translate(x,y); c.lineJoin='round';
  c.fillStyle='#e9b872'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,-a,a); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f4d58d'; c.beginPath(); c.moveTo(8,0); c.arc(0,0,R*.84,-a*.86,a*.86); c.closePath(); c.fill();
  c.strokeStyle='#e8a33a'; c.lineWidth=5; for(const f of [.4,.58,.74]){ c.beginPath(); c.arc(0,0,R*f,-a*.8,a*.8); c.stroke(); }
  c.strokeStyle='#c27c35'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.arc(0,0,R-10,-a*.97,a*.97); c.stroke(); c.restore(); }
/* Des CISEAUX à peine ouverts : le pivot en (x, y), les lames vers la gauche ; ouv = l'ouverture des lames (degrés) */
function ciseauxAs83P(c,x,y,s,ouv){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  for(const sg of [-1,1]){ const a=radAs83P(180+sg*ouv/2); c.save(); c.rotate(a); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,-7*sg); c.lineTo(160,-1*sg); c.lineTo(160,1*sg); c.lineTo(-6,9*sg); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  for(const sg of [-1,1]){ c.strokeStyle='#e03131'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(56,sg*22); c.stroke(); c.lineWidth=11; c.beginPath(); c.ellipse(86,sg*30,28,18,sg*.2,0,7); c.stroke(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(0,0,7,0,7); c.fill(); c.restore(); }
/* Une LETTRE de choix dans un rond orange */
function lettreAs83P(c,T,t,l,x,y){ if(T<t) return; const r=32*Math.min(1.08,zoom(T,t,.35)); c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); ecrire(c,l,x,y+2,r*1.35,'#212529'); }
/* Le coin un peu TROP OUVERT de la question 2, avec l'équerre : S le coin, k l'échelle ; le montant penche de 7 graduations… (97 au lieu de 90) */
const PENTEAs83P=97;
function coinEqAs83P(c,S,k,lueurTrou=0){ coinAs83P(c,S,0,PENTEAs83P,330*k,560*k,40*k);
  if(lueurTrou>0){ const L=440*k, t=Math.tan(radAs83P(PENTEAs83P-90)); c.fillStyle=`rgba(255,212,59,${.85*Math.min(1,lueurTrou)})`; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(S[0],S[1]-L); c.lineTo(S[0]-L*t,S[1]-L); c.closePath(); c.fill(); }
  equerreFA(c,S[0],S[1],{a:90,sens:-1,L1:440*k,L2:230*k}); }

FILMS['angle-droit']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.845, '01-feuille':11.565, '02-trou':9.765, '03-tourne':9.0, '04-question':14.565, '04b-reponse':11.02, '05-question':17.55, '05b-reponse':15.055, '06-appris':10.84, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['angle-droit'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:46px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Marceau')-.08, tEta=m0('étagères'), tLib=m0('librairie'), tPen=m0('penchent'), tGli=m0('glissent'), tAus=m0('aussi'), tVer=m0('vérifie'), tCoin=m0('coin');
  const tMo=m1('montant'), tPl=m1('planche'), tAn=m1('angle'), tGl=m1('glisse'), tFe=m1('feuille'), tPile=m1('pile'), tDr=m1('droit'), tMon=m1('montre'), tCa=m1('carré');
  const uFe=m2('feuille'), uTr=m2('trou'), uAn=m2("L'angle"), uOu=m2('ouvert'), uDr=m2('droit'), uLi=m2('livres'), uGl=m2('glisser'), uRe=m2('resserrer'), uVis=m2('vis');
  const vCou=m3('couche'), vPe=m3('petit'), vTo=m3('tourne'), vRe=m3('reste'), vPo=m3('positions');
  const QA=w=>lettreT('04-question',w), aA=QA('A'), aB=QA('B'), aC=QA('C'), aDr=mq1('droit');
  const rep1=mr1('Le')-.12, cCoin=mr1('coin'), cMe=mr1('même'), cFe=mr1('feuille'), cDr=mr1('droit'), cTa=mr1('tarte'), cCi=mr1('ciseaux'), cFer=mr1('fermés');
  const dEq=mq2('équerre'), dDr=mq2('droit');
  const R2=w=>lettreT('05b-reponse',w), rep2=mr2("L'équerre")-.12, eTr=mr2('trou'), eDr=mr2('droit'), eA=R2('A'), eFa=mr2('fait'), eYe=mr2('yeux'), eB=R2('B'), eOu=mr2('oublie'), eCo=mr2('côtés'), ePr=mr2('Presque'), ePas=mr2('pas',2);
  const tA1=mA('Un'), tA2=mA('Je'), tA3=mA('Et');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'l’angle droit',520,62,62,ORANGE);
      apprisAs83P(c,T,1,-30,180,['comme le coin','d’une feuille'],tA1,{taille:62,coul:'#74c0fc'});
      apprisAs83P(c,T,2,-30,390,['je vérifie avec l’équerre'],tA2,{taille:62});
      apprisAs83P(c,T,3,-30,520,['je le code avec','un petit carré'],tA3,{taille:62,coul:'#ffd43b'});
      if(T>=tA1+.3){ const z=Math.min(1,zoom(T,tA1+.3,.4)); c.save(); c.translate(900,300); c.scale(z,z); feuilleAs83P(c,[-90,0],0,230,170); c.restore(); }
      if(T>=tA2+.3) equerreFA(c,960,452,{a:0,sens:1,L1:150,L2:100,z:Math.min(1,zoom(T,tA2+.3,.4))});
      if(T>=tA3+.3){ const S=[820,640]; angleFA(c,S,0,90,{L:150,coul:B,lw:9,u:Math.min(1,(T-tA3-.3)/.4)}); codeFA(c,S,[820,500],[960,640],{t:50,u:(T-tA3-.9)/.5}); } }
    else if(T>=rep2){ /* la loupe sur le trou */
      const S=[0,410], k=.62, zl=Math.min(1,zoom(T,rep2,.5)), lu=T>=eTr?.6+.4*Math.sin((T-eTr)*6):0;
      coinEqAs83P(c,S,k,lu);
      if(zl>0){ const Lx=330, Ly=178, Rl=112*zl, m=2.4, C=[S[0]-15,S[1]-240];
        c.save(); c.beginPath(); c.arc(Lx,Ly,Rl,0,7); c.clip(); c.fillStyle='#1f3b2c'; c.fillRect(Lx-Rl,Ly-Rl,2*Rl,2*Rl); c.translate(Lx,Ly); c.scale(m,m); c.translate(-C[0],-C[1]); coinEqAs83P(c,S,k,lu); c.restore();
        c.save(); c.strokeStyle='#5c3d1e'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(Lx+Rl*.72,Ly-Rl*.72); c.lineTo(Lx+Rl*1.2,Ly-Rl*1.2); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.arc(Lx,Ly,Rl,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; c.beginPath(); c.arc(Lx,Ly,Rl-14,Math.PI*1.1,Math.PI*1.45); c.stroke(); c.restore(); }
      if(T<eDr) et(c,T,eTr,`un trou${NBSP}!`,370,350,48,ROSE); else if(T<ePas) et(c,T,eDr,'pas droit',370,350,48,ROSE); else et(c,T,ePas,'pas droit',370,350,48,ROSE,1);
      piegeTA(c,T,'A',-54,500,['l’œil se trompe'],eA,eFa,eYe+.3,{taille:50}); piegeTA(c,T,'B',-54,630,['il faut toucher','les deux côtés'],eB,eOu,eCo+.3,{taille:50}); }
    else if(T>=q2){ /* l'équerre dans un coin un peu trop ouvert */
      coinEqAs83P(c,[40,640],1); marceauAs83P(c,440,708,.55,{brasG:[[-100,-300],[-170,-330]]});
      if(T<dDr) et(c,T,dEq,'son équerre',290,80,54,BLEU); else et(c,T,dDr,`un angle droit${NBSP}?`,290,80,54,ORANGE); }
    else if(T>=rep1){ /* le coin du livre */
      livreAs83P(c,-40,90,270,160); const p=eaAs83P((T-(cFe-.7))/.7); if(T>=cFe-.7) feuilleAs83P(c,[-40+140*(1-p),90-70*(1-p)],-90,110,170,.92);
      if(T>=cDr) codeFA(c,[-40,90],[-40,250],[230,90],{t:42,u:(T-cDr)/.4});
      if(T<cDr) et(c,T,cMe,'même ouverture',200,330,54,BLEU); else et(c,T,cDr,`un angle droit${NBSP}!`,200,330,54,VERT,1);
      piegeTA(c,T,'B',-54,480,['la tarte :','trop fermé'],cTa,cTa+.1,cFer+.3,{taille:50}); piegeTA(c,T,'C',-54,630,['les ciseaux :','trop fermés'],cCi,cCi+.1,cFer+.5,{taille:50}); }
    else if(T>=q1){ /* trois dessins : un livre, une part de tarte, des ciseaux */
      et(c,T,aDr,`l’angle droit${NBSP}: ?`,210,56,52,ORANGE);
      lettreAs83P(c,T,aA,'A',-52,200); if(T>=aA) livreAs83P(c,40,128,230,146);
      lettreAs83P(c,T,aB,'B',-52,385); if(T>=aB) tarteAs83P(c,40,385,270,40);
      lettreAs83P(c,T,aC,'C',-52,575); if(T>=aC) ciseauxAs83P(c,190,575,.95,14);
      marceauAs83P(c,445,708,.52); }
    else if(T>=l3){ /* l'étagère se couche : le petit carré tourne avec elle */
      const th=Math.PI/2*eaAs83P((T-vCou)/1.3)+Math.PI*.75*eaAs83P((T-vTo)/1.6);
      const L=(cx,cy,a,k)=>{ c.save(); c.translate(cx,cy); c.rotate(a); c.translate(-150*k,110*k); coinAs83P(c,[0,0],0,90,300*k,220*k,34*k); codeFA(c,[0,0],[0,-100],[100,0],{t:46*k,lw:Math.max(3,6*k)}); c.restore(); };
      L(520,340,th,1);
      if(T>=vPo) [[70,610,.5],[270,620,2.4],[780,615,3.6],[985,610,5.2]].forEach(([x,y,a],i)=>{ const z=Math.min(1,zoom(T,vPo+i*.15,.35)); if(z>.05) L(x,y,a,.34*z); });
      if(T>q1-.06){} else if(T<vTo) et(c,T,vCou,'je couche l’étagère',520,56,54,BLEU); else if(T<vRe) et(c,T,vTo,'le petit carré tourne avec elle',520,56,54,ORANGE); else et(c,T,vRe,'il reste un angle droit',520,56,56,VERT,1); }
    else if(T>=l2){ /* une autre étagère : la feuille laisse un trou */
      const S=[350,500], aP=-10, d=[Math.cos(radAs83P(aP)),-Math.sin(radAs83P(aP))];
      coinAs83P(c,S,aP,90,640,440,50);
      const g=eaAs83P((T-uGl)/1.2)*90; [[400,'#e03131',96],[436,'#1c7ed6',110],[476,'#2f9e44',90]].forEach(([dd,co,h])=>{ c.save(); c.translate(S[0]+d[0]*(dd+g),S[1]+d[1]*(dd+g)); c.rotate(-radAs83P(aP)); c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2; c.beginPath(); c.rect(0,-h,30,h); c.fill(); c.stroke(); c.restore(); });
      if(T>=uAn) angleFA(c,S,aP,90,{L:1,coul:'rgba(0,0,0,0)',arc:Math.min(1,(T-uAn)/.5),r:110,sommet:false});
      const p=eaAs83P((T-l2)/(uFe+.3-l2)); feuilleAs83P(c,[S[0]+240*(1-p),S[1]-200*(1-p)],0,380,280);
      if(T>=uTr){ const l=.55+.35*Math.sin((T-uTr)*6); c.fillStyle=`rgba(255,212,59,${l})`; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(S[0]+380,S[1]); c.lineTo(S[0]+380,S[1]+380*Math.tan(radAs83P(10))); c.closePath(); c.fill(); et(c,T,uTr,'un trou',560,655,54,ROSE); }
      if(T<uDr) et(c,T,uOu,'trop ouvert',700,80,56,ORANGE); else if(T<uRe) { et(c,T,uDr,'il n’est pas droit',680,80,56,ROSE); marqueFA(c,1050,80,false,{s:60,u:(T-uDr-.2)/.4}); }
      else { et(c,T,uRe,'il faut resserrer la vis',640,80,56,VERT); visseuseAs83P(c,T,215,560,1.15,1,T<uVis+1.5); } }
    else if(T>=l1){ /* le coin d'une feuille rentre pile */
      const S=[350,500]; coinAs83P(c,S,0,90,720,460,50);
      if(T>=tMo){ const l=T<tPl?.5+.4*Math.sin((T-tMo)*7):0; if(l>0){ c.fillStyle=`rgba(255,212,59,${l*.5})`; c.fillRect(296,30,58,480); } et(c,T,tMo,'le montant',110,200,54,BLEU); }
      if(T>=tPl){ const l=T<tAn?.5+.4*Math.sin((T-tPl)*7):0; if(l>0){ c.fillStyle=`rgba(255,212,59,${l*.5})`; c.fillRect(346,496,728,58); } et(c,T,tPl,'la planche',720,615,54,BLEU); }
      if(T>=tAn&&T<tGl) angleFA(c,S,0,90,{L:1,coul:'rgba(0,0,0,0)',r:110,sommet:false,lueur:.5+.4*Math.sin((T-tAn)*6)});
      if(T>=tAn&&T<tGl) et(c,T,tAn,'un angle',620,360,56,ORANGE);
      if(T>=tGl){ const p=eaAs83P((T-tGl)/(tPile-.15-tGl)), al=T<tMon?1:1-.7*Math.min(1,(T-tMon)/.6); feuilleAs83P(c,[S[0]+260*(1-p),S[1]-200*(1-p)],0,380,280,al); }
      if(T>=tCa){ codeFA(c,S,[350,300],[600,500],{t:60,u:(T-tCa)/.4,lueur:1}); }
      if(T<tDr) et(c,T,tPile,`ça rentre pile${NBSP}!`,720,80,56,ORANGE); else if(T<tCa) et(c,T,tDr,`un angle droit${NBSP}!`,720,80,58,VERT,1); else et(c,T,tCa,'un petit carré',720,80,58,ROSE,1); }
    else { /* l'accroche : la librairie */
      librairieAs83P(c); cartonAs83P(c,315,708,120,96); cartonAs83P(c,305,612,96,80);
      const pen=T>=tPen&&T<tVer?-.045*Math.sin(Math.PI*Math.min(1,(T-tPen)/(tVer-tPen))):0;
      c.save(); c.translate(560,690); c.rotate(pen); c.translate(-560,-690);
      for(const x of [560,824]){ c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.rect(x,200,26,490); c.fill(); c.stroke(); }
      for(const y of [230,390,550]){ c.fillStyle='#d9a066'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.rect(586,y,238,22); c.fill(); c.stroke(); }
      livresAs83P(c,600,800,390,3,100); livresAs83P(c,600,740,550,7,96);
      chatAs83P(c,T,690,230,.78); c.restore();
      if(T>=tCoin) for(const [x,y] of [[586,230],[824,230],[586,390],[824,390]]){ const l=.5+.4*Math.sin((T-tCoin)*6); c.fillStyle=`rgba(255,212,59,${l*.7})`; c.beginPath(); c.arc(x,y,26,0,7); c.fill(); }
      caisseAs83P(c,960,712,.9);
      marceauAs83P(c,440,708,.8,{brasD:[[96,-300],[100,-392]]}); visseuseAs83P(c,T,520,395,1,1,T>=finTitre&&T<tPen);
      if(T>=finTitre+.08) et(c,T,finTitre+.08,'Marceau',330,180,56,BLEU);
      if(T<tGli) et(c,T,tEta,'des étagères',700,70,54,ORANGE); else if(T<tAus) et(c,T,tGli,`tout glisse${NBSP}!`,700,70,56,ROSE); else if(T<tVer) et(c,T,tAus,`le chat aussi${NBSP}!`,700,70,56,ROSE); else et(c,T,tVer,'il vérifie chaque coin',640,70,56,VERT); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Où vois-tu',mq1('Où'),mq1('vois-tu')),ph(`un angle droit${NBSP}?`,mq1('un'),mq1('angle'),mq1('droit'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Le coin d’un livre','coin'],['La pointe d’une part de tarte','pointe'],['Des ciseaux à peine ouverts','ciseaux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('le coin d’un livre',mr1('Le'),mr1('coin'),mr1("d'un"),mr1('livre'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Est-ce un angle droit${NBSP}?`,mq2('Est-ce'),mq2('un'),mq2('angle'),mq2('droit'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Oui, il a l’air droit','oui'],['Oui, l’équerre touche un côté','oui',2],['Non, l’équerre laisse un trou','non']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('l’équerre laisse un trou',mr2("L'équerre"),mr2('laisse'),mr2('un'),mr2('trou'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tPile+1.2,'L’angle<br>droit');
  return { clips,FIN,titre:"Les étagères du monteur d'étagères",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
