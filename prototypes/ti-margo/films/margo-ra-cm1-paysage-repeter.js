/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 110 : « Les jets d'eau du créateur de fontaines » (micro algo_repetition), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-repeter-paysage.json.
   Célestin, créateur de fontaines, devant sa console sur une place, la nuit ; des jets d'eau de couleur dansent ; des canetons barbotent dans le bassin.
   Répéter 6 fois : jet, au lieu de 6 blocs ; répéter 3 fois : jet haut, jet bas ; ce qui est sous la boucle se fait une seule fois.
   Q1 : répéter 4 fois (jet haut, jet bas) : 4 × 2 = 8 jets → C. Q2 : répéter 3 fois (2 jets bleus), puis 1 jet doré : 3 × 2 + 1 = 7 → A.
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa110P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa110P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteRa110P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSRa110P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXRa110P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVRa110P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineRa110P(i) */
const mineRa110P=i=>({haut:HAUTSRa110P[(i*3)%7],peau:PEAUXRa110P[(i*2)%5],cheveux:CHEVRa110P[(i*4+1)%5]});
const lerpRa110P=(a,b,f)=>a+(b-a)*f, douxRa110P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const DORERa110P='#e8a400', ROUGE_BRa110P='#e03131', JETSRa110P=['#4dabf7','#da77f2','#69db7c','#ffd43b','#ff8787','#3bc9db'];
const CELESTINRa110P={haut:'#5f3dc4',bas:'#343a40',peau:'#8d5524',cheveux:'#212529',coupe:'court',foulard:'#ffd43b'};
/* La PLACE, la nuit : ciel bleu nuit, étoiles, lune, immeubles aux fenêtres allumées, pavés à partir de y = 560 */
function placeRa110P(c){ const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#0b1d3a'); g.addColorStop(1,'#25456e'); c.fillStyle=g; c.fillRect(-140,-60,1340,860);
  c.fillStyle='#fff'; for(const [x,y,r] of [[-40,40,2],[90,120,2.5],[230,60,2],[380,150,1.8],[610,40,2.2],[760,120,2],[900,70,2.6],[1040,150,2],[1110,40,2],[470,90,1.6]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(980,130,40,0,7); c.fill(); c.fillStyle='#25456e'; c.beginPath(); c.arc(998,118,36,0,7); c.fill();
  for(const [x,y,w] of [[-140,330,200],[60,280,150],[860,300,170],[1030,250,160]]){ c.fillStyle='#14213d'; c.fillRect(x,y,w,560-y); c.fillStyle='#ffd43b'; for(let a=x+20;a<x+w-24;a+=40) for(let b=y+24;b<540;b+=52) if(((a*7+b*3)>>4)%3) c.fillRect(a,b,18,24); }
  c.fillStyle='#495057'; c.fillRect(-140,560,1340,300); c.strokeStyle='#5c636a'; c.lineWidth=3; for(let y=590;y<740;y+=36){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); } }
/* Le BASSIN, vu de biais : (x, y) le centre de l'eau, w la largeur ; avant = le bord de devant seulement (à tracer après les jets) */
function bassinRa110P(c,x,y,w,{avant=false}={}){ const rx=w/2, ry=w*.08; c.save();
  if(!avant){ c.fillStyle='#868e96'; c.beginPath(); c.ellipse(x,y,rx+16,ry+12,0,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.fillStyle='rgba(116,192,252,.35)'; c.beginPath(); c.ellipse(x-rx*.2,y-ry*.2,rx*.5,ry*.4,0,0,7); c.fill(); }
  else { c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(x,y,rx+16,ry+12,0,0,Math.PI); c.lineTo(x-rx-16,y+ry+50); c.ellipse(x,y+50,rx+16,ry+12,0,Math.PI,0,true); c.closePath(); c.fill(); c.strokeStyle='#6c757d'; c.lineWidth=3; c.stroke(); }
  c.restore(); }
/* Un JET D'EAU lumineux : (x, yBas) son pied, h sa hauteur, coul sa couleur ; T = le temps (gouttes) */
function jetRa110P(c,x,yB,h,coul,T=0){ if(h<=4) return; c.save(); c.shadowColor=coul; c.shadowBlur=24; const g=c.createLinearGradient(0,yB,0,yB-h); g.addColorStop(0,coul); g.addColorStop(1,'#ffffff');
  c.fillStyle=g; c.beginPath(); c.moveTo(x-9,yB); c.quadraticCurveTo(x-6,yB-h*.6,x-13,yB-h); c.quadraticCurveTo(x,yB-h-16,x+13,yB-h); c.quadraticCurveTo(x+6,yB-h*.6,x+9,yB); c.closePath(); c.fill();
  c.shadowBlur=0; c.fillStyle=coul; for(let k=0;k<6;k++){ const u=((T*1.3+k/6)%1), sg=k%2?1:-1; c.globalAlpha=1-u; c.beginPath(); c.arc(x+sg*(10+u*46),yB-h+u*u*h*.55,5,0,7); c.fill(); } c.restore(); }
/* Un CANETON jaune qui flotte : (x, y) le niveau de l'eau, s ; T = le temps (il se balance) */
function canetonRa110P(c,x,y,s,T=0,dir=1){ c.save(); c.translate(x,y+Math.sin(T*3+x)*3); c.scale(s*dir,s); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,-12,30,18,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(22,-38,15,0,7); c.fill(); c.stroke();
  c.fillStyle='#f76707'; c.beginPath(); c.moveTo(34,-40); c.lineTo(48,-36); c.lineTo(34,-32); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(26,-42,3,0,7); c.fill();
  c.fillStyle='#1864ab'; c.fillRect(-36,-2,72,10); c.restore(); }
/* La CONSOLE de Célestin : un pupitre (x le centre, yBas), curseurs et boutons lumineux */
function consoleRa110P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#343a40'; c.fillRect(-24,-150,48,150); c.fillStyle='#495057'; c.beginPath(); c.moveTo(-130,-150); c.lineTo(130,-150); c.lineTo(110,-210); c.lineTo(-110,-210); c.closePath(); c.fill();
  JETSRa110P.forEach((co,i)=>{ const bx=-90+i*36; c.fillStyle='#212529'; c.fillRect(bx-3,-204,6,44); c.fillStyle=co; c.fillRect(bx-10,-196+18*(.5+.5*Math.sin(T*3+i)),20,10); }); c.restore(); }
/* CÉLESTIN debout derrière sa console ; mesure = le bras levé qui bat la mesure (0 → 1) */
function celestinRa110P(c,x,yBas,s,T=0,mesure=0){ const a=Math.sin(T*6)*30*mesure; persoRa110P(c,x,yBas,s,{...CELESTINRa110P,brasD:mesure?[[110,-420],[120+a*.3,-520+a]]:null}); }

FILMS['repeter']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.855, '01-long':10.945, '02-boucle':11.835, '03-dehors':8.885, '04-question':15.41, '04b-reponse':12.625, '05-question':17.99, '05b-reponse':13.65, '06-appris':11.37, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['repeter'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#titre{font-size:54px!important;white-space:nowrap;}'; document.head.append(s2); } /* le titre est long : il tient sur une ligne */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Célestin')-.08, tFo=m0('fontaines'), tMu=m0('musique'), tSe=m0('secret'), tBl=m0('bloc'), tRe=m0('répéter');
  const aSi=m1('six'), aEc=m1('écrire'), aSe=m1('seule'), aBo=m1('boucle'), aSi3=m1('six',3), aCo=m1('court');
  const bTr=m2('trois'), bHa=m2('haut'), bBa=m2('bas'), bCh=m2('chaque'), bFa=m2('fais'), bH=[m2('Haut',2),m2('Haut',3),m2('Haut',4)], bB=[m2('bas',2),m2('bas',3),m2('bas',4)];
  const cDe=m3('dessous'), cSe=m3('seule'), cFi=m3('fin'), cLu=m3('lumière'), cRo=m3('rouge');
  const dQu=mq1('quatre'), dCo=mq1('Combien');
  const rDx=mr1('Deux'), rCh=mr1('chaque'), rQt=mr1('quatre'), rTs=mr1('tours'), rQ2=mr1('quatre',2), rFo=mr1('fois'), rD2=mr1('deux',2), rHu=mr1('huit'), rA=lettreT('04b-reponse','A'), rAd=mr1('additionne'), rDe3=mr1('deux',3), rB=lettreT('04b-reponse','B'), rSl=mr1('seul'), rTo=mr1('tour',2);
  const eTr=mq2('trois'), eDx=mq2('deux'), eSo=mq2('sous'), eDo=mq2('doré'), eCo=mq2('Combien');
  const gTr=mr2('Trois'), gFo=mr2('fois'), gDx=mr2('deux'), gSi=mr2('six'), gPl=mr2('Plus'), gUn=mr2('un'), gDo=mr2('doré'), gSe=mr2('sept'), gB=lettreT('05b-reponse','B'), gRe=mr2('répète'), gBo=mr2('boucle'), gC=lettreT('05b-reponse','C'), gOu=mr2("l'oublie");
  const tA1=mA('Répéter'), tA2=mA('Pour'), tA3=mA('Et');
  const rep1=rDx-.12, rep2=gTr-.12;
  /* la petite fontaine de droite : un bassin, un jet (h = sa hauteur), Célestin à côté */
  const fontaine=(c,T,h,coul='#4dabf7',x=820)=>{ bassinRa110P(c,x,640,460); jetRa110P(c,x,640,h,coul,T); bassinRa110P(c,x,640,460,{avant:true}); canetonRa110P(c,x+140,652,.7,T,-1); };
  /* « haut » et « bas » : la hauteur du jet à l'instant T, selon les instants des mots */
  const hJet=(T,H,B)=>{ let h=60; for(let i=0;i<H.length;i++){ if(T>=H[i]) h=420; if(T>=B[i]) h=130; } return h; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'la boucle « répéter »',520,62,62,ORANGE);
      apprisRa110P(c,T,1,-30,200,['répéter : refaire toute la boucle'],tA1,{taille:58,coul:'#8ce99a'});
      apprisRa110P(c,T,2,-30,360,['pour compter : tours × actions'],tA2,{taille:58,coul:'#74c0fc'});
      apprisRa110P(c,T,3,-30,520,['en dessous : une seule fois'],tA3,{taille:58,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 3 × 2 = 6 jets bleus, + 1 doré = 7 */
      const H=blocRepeterRSA(c,-40,140,500,3,[{txt:'2 jets bleus',taille:34}],{hTete:64,hb:56,taille:32,enCours:T<gPl?1:0}); blocRSA(c,-40,140+H+10,500,60,'1 jet doré',{coul:DORERa110P,taille:34,enCours:T>=gPl&&T<gB?1:0});
      ligneTA(c,T,215,440,[['3',gTr],['×',gFo],['2',gDx],['=',gSi],['6',gSi,J]],62); ligneTA(c,T,215,515,[['6',gPl],['+',gPl],['1',gUn],['=',gSe],['7',gSe,J]],62);
      piegeTA(c,T,'B',-54,600,['le doré est hors de la boucle'],gB,gRe,gBo+.3,{taille:44,maxW:520}); piegeTA(c,T,'C',-54,685,['le jet doré oublié'],gC,gOu,gOu+.6,{taille:46}); }
    else if(T>=q2){ /* répéter 3 fois : 2 jets bleus ; puis 1 jet doré */
      const H=blocRepeterRSA(c,-40,190,500,3,[{txt:T>=eDx-.1?'2 jets bleus':NBSP,taille:42}],{hTete:88,hb:78,taille:40,z:z3(T,eTr-.1)});
      blocRSA(c,-40,190+H+12,500,80,'1 jet doré',{coul:DORERa110P,taille:42,z:z3(T,eDo-.3)});
      if(T>=eSo&&T<eCo) et(c,T,eSo,'sous la boucle',215,90,54,BLEU);
      if(T>=eCo){ et(c,T,eCo,'combien de jets',215,60,48,ORANGE); et(c,T,eCo+.5,`en tout${NBSP}?`,215,142,48,ORANGE); }
      celestinRa110P(c,420,714,.3,T); }
    else if(T>=rep1){ /* 2 jets par tour, 4 tours : 4 × 2 = 8 */
      const tr=T<rQt?0:Math.min(4,1+Math.floor((T-rQt)/.25));
      blocRepeterRSA(c,-40,150,400,4,[{txt:'jet haut',taille:34,enCours:T>=rDx&&T<rQt?1:0},{txt:'jet bas',taille:34,enCours:T>=rDx&&T<rQt?1:0}],{hTete:64,hb:56,taille:32,tour:tr});
      if(T<rQ2) et(c,T,rDx,'2 jets à chaque tour',215,70,50,BLEU); else et(c,T,rHu,`8 jets${NBSP}!`,215,70,56,VERT,1);
      ligneTA(c,T,215,480,[['4',rQ2],['×',rFo],['2',rD2],['=',rHu],['8',rHu,J]],70);
      piegeTA(c,T,'A',-54,600,['4 + 2 = 6 : il additionne'],rA,rAd,rDe3+.3,{taille:44,maxW:520}); piegeTA(c,T,'B',-54,685,['un seul jet par tour'],rB,rSl,rTo+.3,{taille:46}); }
    else if(T>=q1){ /* répéter 4 fois : jet haut, jet bas ; combien de jets ? */
      blocRepeterRSA(c,-40,200,500,4,[{txt:'jet haut',taille:42},{txt:'jet bas',taille:42}],{hTete:90,hb:80,taille:42,z:z3(T,dQu-.1)});
      if(T>=dCo){ et(c,T,dCo,'combien de jets',215,60,48,ORANGE); et(c,T,dCo+.5,`en tout${NBSP}?`,215,142,48,ORANGE); }
      celestinRa110P(c,420,714,.3,T); }
    else if(T>=l3){ /* sous la boucle : une seule fois, à la fin ; la lumière devient rouge */
      const H=blocRepeterRSA(c,-40,160,520,3,[{txt:'jet haut',taille:38},{txt:'jet bas',taille:38}],{hTete:80,hb:70,taille:38});
      const yL=160+H+14; blocRSA(c,-40,yL,520,74,'lumière rouge',{coul:ROUGE_BRa110P,taille:40,z:z3(T,cDe),enCours:T>=cRo?1:0});
      if(T>=cDe&&T<cSe+1.5){ c.fillStyle=J; c.beginPath(); c.moveTo(-62,yL+37); c.lineTo(-90,yL+18); c.lineTo(-90,yL+56); c.closePath(); c.fill(); }
      const rouge=T>=cRo; if(rouge){ c.fillStyle='rgba(255,107,107,.22)'; c.beginPath(); c.ellipse(820,470,260,230,0,0,7); c.fill(); }
      fontaine(c,T,rouge?380:110,rouge?'#ff6b6b':'#4dabf7');
      if(T<cSe) et(c,T,cDe,'en dessous de la boucle',520,62,56,BLEU); else if(T<cRo) et(c,T,cSe,'une seule fois, à la fin',520,62,56,VERT,1); else et(c,T,cRo,'la lumière devient rouge',520,62,56,RG,1); }
    else if(T>=l2){ /* répéter 3 fois : jet haut, jet bas ; haut, bas, trois tours */
      const tr=T<bH[0]-.15?0:T<bH[1]-.15?1:T<bH[2]-.15?2:3, h=hJet(T,bH,bB), hautOn=tr>0&&h>200, basOn=tr>0&&h<=200;
      blocRepeterRSA(c,-40,170,520,3,[{txt:'jet haut',taille:38,enCours:hautOn?1:0},{txt:'jet bas',taille:38,enCours:basOn?1:0}],{hTete:80,hb:70,taille:38,z:z3(T,bTr-.1),tour:tr});
      fontaine(c,T,T<bHa?0:h);
      if(T<bCh) et(c,T,bTr,'répéter 3 fois',520,62,58,ORANGE); else if(T<bH[0]-.15) et(c,T,bFa,'tout ce qui est dans la boucle',520,62,56,BLEU); else et(c,T,bH[0],`haut, bas${NBSP}!`,520,62,58,VERT); }
    else if(T>=l1){ /* six fois le même bloc… ou une seule fois, dans une boucle */
      const f=T>=aCo?1:0;
      for(let i=0;i<6;i++) blocRSA(c,-60,128+i*72,280,62,'jet',{taille:34,z:z3(T,aSi+i*.12),barre:f?Math.min(1,(T-aCo)/.4):0});
      if(T>=aSe){ c.fillStyle=J; c.beginPath(); c.moveTo(300,330); c.lineTo(420,330); c.lineTo(420,306); c.lineTo(470,350); c.lineTo(420,394); c.lineTo(420,370); c.lineTo(300,370); c.closePath(); c.fill(); }
      blocRepeterRSA(c,520,250,480,6,[{txt:'jet',taille:38}],{hTete:84,hb:70,taille:40,z:z3(T,aSi3-.1),enCours:f});
      if(T<aEc) et(c,T,aSi,'six jets',520,62,58,BLEU); else if(T<aBo) et(c,T,aEc,'six fois la même chose',520,62,56,ORANGE); else if(T<aCo) et(c,T,aBo,'ou une seule fois, dans une boucle',520,62,54,VERT); else et(c,T,aCo,`bien plus court${NBSP}!`,520,62,58,VERT,1); }
    else { /* l'accroche : la place la nuit, les jets dansent, Célestin bat la mesure, les canetons barbotent */
      placeRa110P(c); bassinRa110P(c,660,600,700); const xs=[420,508,596,684,772,860];
      xs.forEach((x,i)=>jetRa110P(c,x,600,T<tFo?0:150+110*(.5+.5*Math.sin(T*2.4+i*1.1)),JETSRa110P[(i+Math.floor(T*1.2))%6],T));
      bassinRa110P(c,660,600,700,{avant:true}); canetonRa110P(c,520,612,.7,T); canetonRa110P(c,600,620,.55,T); canetonRa110P(c,940,612,.6,T,-1);
      celestinRa110P(c,110,714,.52,T,T>=tMu?1:0); consoleRa110P(c,170,714,.6,T);
      et(c,T,finTitre+.08,'Célestin',110,330,50,BLEU);
      if(T<tMu) et(c,T,tFo,'il crée des fontaines',520,62,56,VERT); else if(T<tSe) et(c,T,tMu,'en musique et en lumière',520,62,56,ORANGE); else if(T<tRe) et(c,T,tSe,`son secret${NBSP}?`,520,62,58,BLEU); else et(c,T,tRe,`un bloc${NBSP}: répéter`,520,62,58,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`Combien de jets en tout${NBSP}?`,dCo,mq1('de'),mq1('jets'),mq1('en'),mq1('tout'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['6','six'],['4','quatre',2],['8','huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('4 × 2 = 8',rQ2,rFo,rD2,rHu-.05,rHu)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Combien de jets en tout${NBSP}?`,eCo,mq2('de'),mq2('jets',2),mq2('en'),mq2('tout'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['7','sept'],['9','neuf'],['6','six']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('6 + 1 = 7',gSi,gPl,gUn,gSe-.05,gSe)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bH[0]+.3,'Répéter :<br>la boucle');
  return { clips,FIN,titre:"Les jets d'eau du créateur de fontaines",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
