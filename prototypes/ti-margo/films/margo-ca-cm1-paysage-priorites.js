/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 35 : « Les projecteurs de la régisseuse » (micro calcul_priorite), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-priorites-paysage.json.
   Ophélie, régisseuse de théâtre. 6 + 4 × 5 = 26 ; 3 × (5 + 2) = 21.
   Q1 : 7 + 5 × 4 ; A 27, B 48, C 16 → A. Q2 : 3 coffres de 8 noirs et 2 rouges ; A 3 × 8 + 2, B 3 × (8 + 2), C 8 + 2 × 3 → B.
   Les dessins montrent le vrai nombre d'objets. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca35P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa35P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa35P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un PROJECTEUR accroché, tourné vers le bas : (x, y) le crochet, w sa largeur ; lum = la lumière (0 à 1) ; coul = la couleur du verre */
function spotCa35P(c,x,y,w,lum=1,coul='#ffe066',z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=w/60*Math.min(1.08,z); c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(0,10); c.moveTo(-19,34); c.lineTo(-19,12); c.lineTo(19,12); c.lineTo(19,34); c.stroke();
  if(lum>0){ c.save(); c.globalAlpha*=.34*lum; c.fillStyle=coul; c.beginPath(); c.moveTo(-20,62); c.lineTo(20,62); c.lineTo(30,88); c.lineTo(-30,88); c.closePath(); c.fill(); c.restore(); } c.fillStyle='#495057'; c.strokeStyle='#ced4da'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-14,20); c.lineTo(14,20); c.lineTo(23,56); c.lineTo(-23,56); c.closePath(); c.fill(); c.stroke(); c.fillStyle=lum>0?coul:'#868e96'; c.beginPath(); c.ellipse(0,57,23,8,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une BARRE de n projecteurs : (x, y) le centre de la barre, pas = l'écart, w = un projecteur */
function barreCa35P(c,x,y,n,pas,w,coul,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.strokeStyle='#f8f9fa'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-n*pas/2,y); c.lineTo(x+n*pas/2,y); c.stroke(); for(let i=0;i<n;i++) spotCa35P(c,x+(i-(n-1)/2)*pas,y+3,w,1,coul); c.restore(); }
/* Une LAMPE (ampoule) : (x, y) le centre du verre, r */
function lampeCa35P(c,x,y,r,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.1,z); c.scale(k,k); c.fillStyle='#868e96'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-r*.42,r*.75,r*.84,r*.6,r*.14); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(-r*.34,-r*.34,r*.24,0,7); c.fill(); c.restore(); }
/* Un CÂBLE enroulé : (x, y) le centre, r */
function boucleCa35P(c,x,y,r,coul,bord){ c.save(); c.strokeStyle=bord; c.lineWidth=r*.62; c.beginPath(); c.arc(x,y,r*.68,0,7); c.stroke(); c.strokeStyle=coul; c.lineWidth=r*.44; c.beginPath(); c.arc(x,y,r*.68,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=r*.07; c.beginPath(); c.arc(x,y,r*.68,0,7); c.stroke(); c.restore(); }
/* Un COFFRE ouvert vu de dessus : (x, y) le centre, w, h ; 8 câbles noirs et 2 rouges, sur deux rangs de 5 ; tN, tR = leurs instants */
function coffreCa35P(c,T,x,y,w,h,tN,tR,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle='#b08968'; c.strokeStyle='#5c3213'; c.lineWidth=6; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill(); c.stroke(); c.fillStyle='#e9d8c3'; c.beginPath(); c.roundRect(-w/2+11,-h/2+11,w-22,h-22,7); c.fill();
  const pw=(w-34)/5, r=Math.min(pw*.4,(h-30)*.21); for(let i=0;i<10;i++){ const g=i%5, l=i<5?-1:1, a=-w/2+17+(g+.5)*pw, b=l*(h-24)*.245; if(g<4){ if(T>=tN) boucleCa35P(c,a,b,r,'#343a40','#000'); } else if(T>=tR) boucleCa35P(c,a,b,r,'#e03131','#7a1212'); } c.restore(); }
/* Ophélie, la régisseuse : tout en noir, casque-micro sur les oreilles */
function ophelieCa35P(c,x,yBas,s,o={}){ persoCa35P(c,x,yBas,s,{haut:'#212529',bas:'#343a40',bottes:'#000',peau:'#f1c27d',cheveux:'#a0522d',coupe:'long',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#ced4da'; c.lineWidth=9; c.beginPath(); c.arc(0,-470,47,Math.PI*1.05,Math.PI*1.95); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#212529'; c.lineWidth=4; for(const k of [-44,44]){ c.beginPath(); c.ellipse(k,-462,11,18,0,0,7); c.fill(); c.stroke(); }
  c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(-42,-448); c.quadraticCurveTo(-36,-426,-14,-432); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-433,6,0,7); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.stroke(); c.restore(); }
/* Le THÉÂTRE : rideau rouge, scène, projecteurs au plafond ; a = l'allumage */
function theatreCa35P(c,a){ c.fillStyle='#14121f'; c.fillRect(-140,-60,1340,860); c.fillStyle='#2a1c3f'; c.fillRect(430,120,640,330); for(let i=0;i<7;i++){ c.fillStyle=i%2?'#a61e1e':'#c92a2a'; c.fillRect(400+i*20,100,20,370); c.fillRect(960+i*20,100,20,370); } c.fillStyle='#8a5a2b'; c.fillRect(390,450,720,46); c.fillStyle='#6b3f17'; c.fillRect(390,484,720,14);
  const C=['#ffe066','#74c0fc','#ffa8d4','#ffe066']; if(a>0) for(let i=0;i<4;i++){ c.save(); c.globalAlpha=.2*a; c.fillStyle=C[i]; const x=585+i*112; c.beginPath(); c.moveTo(x-20,186); c.lineTo(x+20,186); c.lineTo(x+84,452); c.lineTo(x-84,452); c.closePath(); c.fill(); c.restore(); } c.strokeStyle='#adb5bd'; c.lineWidth=10; c.beginPath(); c.moveTo(540,116); c.lineTo(965,116); c.stroke(); for(let i=0;i<4;i++) spotCa35P(c,585+i*112,119,68,a,C[i]); }
/* La TABLE de régie, pleine de boutons : (x, y) le coin, w, h */
function tableCa35P(c,x,y,w,h,T){ c.save(); c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(x+34,y); c.lineTo(x+w-34,y); c.lineTo(x+w,y+h); c.lineTo(x,y+h); c.closePath(); c.fill(); c.stroke(); const C=['#ff6b6b','#ffd43b','#69db7c','#4dabf7'], n=Math.floor((w-90)/44); for(let i=0;i<n;i++){ const a=x+64+i*44; c.fillStyle=C[i%4]; c.beginPath(); c.arc(a,y+32,12,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(a,y+62); c.lineTo(a,y+h-24); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(a-13,y+h-62-((i*37)%38),26,15,4); c.fill(); } c.restore(); }
const JACa35P='#ffe066', BLCa35P='#74c0fc', WHCa35P='#fff9db';

FILMS['priorites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.74, '01-fois-dabord':15.345, '02-pourquoi':10.96, '03-parentheses':15.26, '04-question':17.805, '04b-reponse':13.17, '05-question':22.945, '05b-reponse':18.12, '06-appris':13.41, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['priorites'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Ophélie')-.08, tRe=m0('régisseuse'), tNo=m0('cachée'), tAl=m0('allume'), tSo=m0('lance'), tDe=m0('décors');
  const a6=m1('six'), aP=m1('plus'), a4=m1('quatre'), a5=m1('cinq'), b6=m1('Six',2), bP=m1('plus',2), b4=m1('quatre',2), bF=m1('fois'), b5=m1('cinq',2), tMu=m1('multiplication'), c4=m1('quatre',3), c20=m1('vingt'), d6=m1('Six',3), dP=m1('plus',3), d20=m1('vingt',2), d26=m1('vingt-six');
  const e6=m2('six'), eP=m2('plus'), e4=m2('quatre'), e10=m2('Dix'), eF=m2('fois'), e5=m2('cinq'), e50=m2('cinquante'), tRg=m2('Regarde'), tPas=m2('pas');
  const s3=m3('Trois'), sCh=m3('chacune'), s5=m3('cinq'), s2=m3('deux'), tPa=m3('mets'), p5=m3('cinq',2), pP=m3('plus'), p2=m3('deux',2), tPr=m3('premier'), p7=m3('sept'), q3=m3('Trois',2), qF=m3('fois'), q7=m3('sept',2), q21=m3('vingt');
  const u7=mq1('Sept'), uP=mq1('plus'), u5=mq1('cinq'), v7=mq1('sept',2), vP=mq1('plus',2), v5=mq1('cinq',2), vF=mq1('fois'), v4=mq1('quatre',2), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tM1=mr1('multiplication'), w5=mr1('cinq'), w20=mr1('vingt'), x7=mr1('Sept'), xP=mr1('plus'), x20=mr1('vingt',2), x27=mr1('vingt-sept'), tCo=mr1('commence'), tC5=mr1('cinq',2), tAj=mr1('ajoute'), tTo=mr1('tout');
  const k3=mq2('Trois'), kD=mq2('Dans'), k8=mq2('huit'), k2=mq2('deux'), tQue=mq2('Quel');
  const R2=w=>lettreT('05b-reponse',w), y1=mr2('Un'), y8=mr2('huit'), y2=mr2('deux'), y10=mr2('dix'), z3=mr2('Trois'), zF=mr2('fois'), z10=mr2('dix',2), z30=mr2('trente'), t26=mr2('vingt-six'), tRo=mr2('rouges'), tSe=mr2('seul'), t14=mr2('quatorze'), tNoi=mr2('noirs'), tSe2=mr2('seul',2);
  const tA1=mA('parenthèses'), tA2=mA('multiplications'), tA3=mA('additions'), g6=mA('Six'), gP=mA('plus'), g4=mA('quatre'), gF=mA('fois'), g5=mA('cinq'), g26=mA('vingt-six');
  const rep1=tM1-.6, rep2=y1-.15;
  const plafond=(c,T,t6,t4)=>{ for(let i=0;i<6;i++) if(T>=t6+i*.1) spotCa35P(c,-40+i*104,36,62,1,JACa35P,zoom(T,t6+i*.1,.25)); for(let k=0;k<4;k++) if(T>=t4+k*.22) barreCa35P(c,220,182+k*136,5,104,62,BLCa35P,zoom(T,t4+k*.22,.25)); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa35P(c,T,1,-20,110,['les parenthèses'],tA1,{taille:82,coul:'#74c0fc'}); if(T>=tA1) ecrire(c,'( )',900,110,96,J);
      apprisCa35P(c,T,2,-20,262,['les multiplications'],tA2,{taille:82}); if(T>=tA2) ecrire(c,'×',900,262,110,J);
      apprisCa35P(c,T,3,-20,414,['les additions, les soustractions'],tA3,{taille:66,coul:'#ffa8d4'});
      ligneTA(c,T,520,600,[['6',g6],['+',gP,J],['4',g4],['×',gF,J],['5',g5],['=',g26],['26',g26,OK]],120); }
    else if(T>=rep2){ /* 3 × (8 + 2) = 30 câbles */
      prioriteCA(c,T,205,80,['3','×','(','8','+','2',')'],{taille:84,maxW:540,de:2,a:6,tE:y8,tF:y10-.3,dessous:[['3',z3],['×',zF],['10',y10],['=',z30],['30',z30]],tP:rep2});
      for(let i=0;i<3;i++) coffreCa35P(c,T,12+i*192,376,178,150,0,0); c.save(); if(T>=y1&&T<z3){ c.strokeStyle=J; c.lineWidth=8; c.beginPath(); c.roundRect(-86,292,196,168,18); c.stroke(); } c.restore();
      piegeTA(c,T,'A',-50,520,['3 × 8 + 2 = 26',"rouges d'un seul coffre"],R2('A'),t26,tSe+.5,{taille:46}); piegeTA(c,T,'C',-50,650,['8 + 2 × 3 = 14',"noirs d'un seul coffre"],R2('C'),t14,tSe2+.5,{taille:46}); }
    else if(T>=q2){ /* 3 coffres ouverts, dans chacun 8 noirs et 2 rouges */
      for(let i=0;i<3;i++) if(T>=k3+i*.15) coffreCa35P(c,T,320,122+i*218,350,200,k8,k2,zoom(T,k3+i*.15,.25)); ophelieCa35P(c,12,1000,1,{brasD:[[90,-320],[104,-378]]});
      ligneTA(c,T,20,90,[['3',k3,J]],120); ligneTA(c,T,20,180,[['coffres',k3+.3]],54); ligneTA(c,T,18,296,[['8 noirs',k8]],50); ligneTA(c,T,18,366,[['2 rouges',k2,RG]],50); }
    else if(T>=rep1){ /* 7 + 5 × 4 = 27 */
      prioriteCA(c,T,205,82,['7','+','5','×','4'],{taille:88,maxW:520,de:2,a:4,tE:tM1,tF:w20-.4,dessous:[['7',x7],['+',xP],['20',w20],['=',x27],['27',x27]],tP:rep1});
      for(let i=0;i<7;i++) lampeCa35P(c,-30+i*78,340,25,JACa35P); for(let k=0;k<5;k++){ const x=-28+k*117, f=T>=w5&&T<x7; c.fillStyle=f?'rgba(255,146,43,.45)':'rgba(255,255,255,.16)'; c.beginPath(); c.roundRect(x-52,400,104,112,12); c.fill(); for(let i=0;i<4;i++) lampeCa35P(c,x-23+(i%2)*46,426+Math.floor(i/2)*50,16,BLCa35P); }
      piegeTA(c,T,'B',-50,574,["7 + 5 d'abord"],R1('B'),tCo,tC5+.3,{taille:54}); piegeTA(c,T,'C',-50,668,['7 + 5 + 4 = 16'],R1('C'),tAj,tTo+.3,{taille:54}); }
    else if(T>=q1){ /* 7 lampes, et 5 barres de 4 */
      ligneTA(c,T,205,74,[['7',v7],['+',vP,J],['5',v5],['×',vF,J],['4',v4],['=',tComb],['?',tComb,J]],92,{maxW:530});
      for(let i=0;i<7;i++) if(T>=u7+i*.08) lampeCa35P(c,-30+i*78,190,30,JACa35P,zoom(T,u7+i*.08,.2)); for(let k=0;k<5;k++){ const t=u5+k*.2; if(T<t) continue; const x=k<4?(k%2?370:60):370, y=k<4?312+Math.floor(k/2)*128:568; c.save(); c.globalAlpha=Math.min(1,zoom(T,t,.25)); c.fillStyle='rgba(255,255,255,.18)'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(x-138,y-46,276,102,16); c.fill(); c.stroke(); for(let i=0;i<4;i++) lampeCa35P(c,x-96+i*64,y-4,25,BLCa35P); c.restore(); }
      ophelieCa35P(c,40,1040,1,{brasD:[[90,-320],[104,-378]]}); }
    else if(T>=l3){ /* 3 scènes : 3 × (5 + 2) */
      for(let k=0;k<3;k++){ const t=s3+k*.2; if(T<t) continue; const y=118+k*222; c.save(); c.globalAlpha=Math.min(1,zoom(T,t,.25)); c.fillStyle='#2a1c3f'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(-84,y-94,590,188,14); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(-84,y+66,590,28); c.fillStyle='#c92a2a'; c.fillRect(-80,y-90,34,156); c.fillRect(468,y-90,34,156); c.restore(); for(let i=0;i<7;i++){ const tt=i<5?s5+i*.06:s2+(i-5)*.1; if(T>=tt) lampeCa35P(c,-4+i*72,y-18,28,i<5?WHCa35P:'#339af0',zoom(T,tt,.2)); } }
      prioriteCA(c,T,815,160,['3','×','(','5','+','2',')'],{taille:104,maxW:500,de:2,a:6,tE:tPr-.6,tF:p7-.3,dessous:[['3',q3],['×',qF],['7',p7],['=',q21],['21',q21]],tP:[tPa,tPa+.2,tPa+.6,p5,pP,p2,p2+.15]}); ligneTA(c,T,825,520,[['21',q21,OK],['lampes',q21+.6,OK]],100); et(c,T,tPa+.6,'les parenthèses',825,650,62,ORANGE); }
    else if(T>=l1){ /* le plafond : 6 + 4 × 5 */
      plafond(c,T,a6,a4); if(T<l2){ prioriteCA(c,T,830,170,['6','+','4','×','5'],{taille:116,maxW:500,de:2,a:4,tE:tMu,tF:c20-.3,dessous:[['6',d6],['+',dP],['20',c20],['=',d26],['26',d26]],tP:[b6,bP,b4,bF,b5]}); ligneTA(c,T,845,540,[['26',d26,OK],['projecteurs',d26+.5,OK]],82,{maxW:520}); }
      else { ligneTA(c,T,845,130,[['6',e6],['+',eP,J],['4',e4],['=',e10],['10',e10]],112,{maxW:520}); const X=ligneTA(c,T,845,300,[['10',eF-.2],['×',eF,J],['5',e5],['=',e50],['50',e50,RG]],112,{maxW:520}); barreTA(c,X[0][0]-12,340,X[4][1]+12,260,(T-tPas)/.5,10); ligneTA(c,T,845,490,[['il y en a',tRg]],72); ligneTA(c,T,845,600,[['26, pas 50',tPas,J]],92,{maxW:520}); } }
    else { /* l'accroche : la régie, dans le noir */
      theatreCa35P(c,T>=tAl?Math.min(1,(T-tAl)/.5):0); ophelieCa35P(c,120,760,1.06,{brasD:[[110,-316],[176,-244]],brasG:[[-92,-290],[-30,-228]]}); tableCa35P(c,225,520,560,205,T); if(T>=tSo){ c.save(); c.translate(40,-20); c.strokeStyle='#69db7c'; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(872,600,26+i*24,-.8,.8); c.stroke(); } c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(838,586); c.lineTo(856,586); c.lineTo(880,562); c.lineTo(880,638); c.lineTo(856,614); c.lineTo(838,614); c.closePath(); c.fill(); c.restore(); }
      if(T>=tDe){ const d=Math.min(1,(T-tDe+.6)/1); c.save(); c.translate(760+40*d,452); c.fillStyle='#8a5a2b'; c.fillRect(-11,-60,22,60); c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-96,48,0,7); c.arc(-34,-70,32,0,7); c.arc(34,-70,32,0,7); c.fill(); c.restore(); }
      et(c,T,finTitre+.08,'Ophélie',36,62,56,BLEU); et(c,T,tRe,'régisseuse de théâtre',530,62,56,VERT); et(c,T,tNo,'dans le noir',950,682,50,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`de lampes${NBSP}?`,mq1('lampes',3))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['27','vingt-sept'],['48','quarante-huit'],['16','seize']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`27${NBSP}lampes`,x27)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Quel calcul donne',tQue,mq2('calcul'),mq2('donne')),ph('le nombre',mq2('le'),mq2('nombre')),ph(`de câbles${NBSP}?`,mq2('câbles',3))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['3 × 8 + 2','trois',2],['3 × (8 + 2)','trois',3],['8 + 2 × 3','huit',4]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`30${NBSP}câbles`,z30)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,d26+.8,'6 + 4 × 5<br>= ?');
  return { clips,FIN,titre:"Les projecteurs de la régisseuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
