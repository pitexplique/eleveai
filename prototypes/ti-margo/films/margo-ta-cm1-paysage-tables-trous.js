/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 27 : « Les chaises de la projectionniste » (micro tables_trous), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-tables-trous-paysage.json.
   Anouk, projectionniste. ? × 6 = 24 → 4 ; 24 ÷ 6 = 4 ; 5 × ? = 35 et ? × 5 = 35 → 7.
   Q1 : ? × 8 = 56 ; A 48, B 6, C 7 → C. Q2 : 4 × ? = 36 ; A 32, B 9, C 40 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta27P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa27P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa27P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une CHAISE pliante, vue de trois quarts : (x, yBas) le milieu des pieds, h la hauteur */
function chaiseTa27P(c,x,yBas,h,coul='#e03131',z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,-96); c.lineTo(22,0); c.moveTo(26,-44); c.lineTo(-22,0); c.moveTo(-24,-96); c.lineTo(8,-100); c.stroke(); c.beginPath(); c.moveTo(8,-100); c.lineTo(24,-62); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-27,-99); c.lineTo(9,-103); c.lineTo(22,-70); c.lineTo(-14,-64); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-14,-52); c.lineTo(24,-57); c.lineTo(38,-43); c.lineTo(-4,-37); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une chaise PLIÉE, à plat dans la pile : (x, y) le centre, w, h */
function plieeTa27P(c,x,y,w,h,coul){ c.save(); c.lineCap='round'; c.strokeStyle='#ced4da'; c.lineWidth=h*.3; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.stroke(); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(1.6,h*.1); c.beginPath(); c.roundRect(x-w*.42,y-h*.42,w*.38,h*.84,h*.3); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x+w*.04,y-h*.42,w*.32,h*.84,h*.3); c.fill(); c.stroke(); c.restore(); }
/* Une chaise dépliée, vue de FACE : (x, y) le centre, w, h ; pour les grandes rangées */
function faceTa27P(c,x,y,w,h,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.lineCap='round'; c.strokeStyle='#ced4da'; c.lineWidth=w*.07; c.beginPath(); c.moveTo(-w*.4,h*.1); c.lineTo(-w*.4,h*.5); c.moveTo(w*.4,h*.1); c.lineTo(w*.4,h*.5); c.stroke(); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=2.2; c.beginPath(); c.roundRect(-w*.42,-h*.5,w*.84,h*.42,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-w*.5,h*.02,w,h*.22,5); c.fill(); c.stroke(); c.restore(); }
const ROUGETa27P=['#e03131','#f03e3e','#c92a2a'];
/* Anouk, la projectionniste : gilet bleu nuit, casquette */
function anoukTa27P(c,x,yBas,s,o={}){ persoTa27P(c,x,yBas,s,{haut:'#3bc9db',bas:'#495057',peau:'#c68642',cheveux:'#2b1404',coupe:'long',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#f5a50a'; c.strokeStyle='#8a5a00'; c.lineWidth=4; c.beginPath(); c.arc(0,-480,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-489,84,16,8); c.fill(); c.stroke(); c.restore(); }
/* Le PROJECTEUR sur son pied : (x, yBas), s ; allume = le faisceau part vers la droite */
function projecteurTa27P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#adb5bd'; c.lineWidth=12; c.beginPath(); c.moveTo(0,-150); c.lineTo(-58,0); c.moveTo(0,-150); c.lineTo(0,-4); c.moveTo(0,-150); c.lineTo(58,0); c.stroke(); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(-78,-236,150,90,14); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(70,-216,36,50,8); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(106,-191,8,21,0,0,7); c.fill(); c.stroke();
  for(const [a,b,r] of [[-40,-268,36],[38,-262,30]]){ c.fillStyle='#868e96'; c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; for(let i=0;i<5;i++){ const g=i*1.257; c.beginPath(); c.arc(a+Math.cos(g)*r*.56,b+Math.sin(g)*r*.56,r*.19,0,7); c.fill(); } } c.restore(); }
/* Le PARC, un soir d'été : ciel du soir, étoiles, arbres, pelouse */
function parcTa27P(c){ c.fillStyle='#1b2a5c'; c.fillRect(-140,-60,1340,860); c.fillStyle='#34437a'; c.fillRect(-140,300,1340,260); c.fillStyle='#fff3bf'; for(let i=0;i<24;i++){ c.beginPath(); c.arc(-90+(i*197)%1220,14+(i*83)%270,2+i%3,0,7); c.fill(); }
  for(const [x,r] of [[-60,120],[80,90],[1090,130],[985,84]]){ c.fillStyle='#5c3213'; c.fillRect(x-12,390,24,170); c.fillStyle='#1f5c3a'; c.beginPath(); c.arc(x,370,r,0,7); c.arc(x-r*.6,420,r*.7,0,7); c.arc(x+r*.6,420,r*.7,0,7); c.fill(); } c.fillStyle='#2f7d4a'; c.fillRect(-140,540,1340,330); }
/* Le GRAND ÉCRAN : (x, yBas), w, h */
function ecranTa27P(c,x,yBas,w,h,lum){ c.save(); c.strokeStyle='#adb5bd'; c.lineWidth=13; c.beginPath(); c.moveTo(x-w*.4,yBas); c.lineTo(x-w*.4,yBas-60); c.moveTo(x+w*.4,yBas); c.lineTo(x+w*.4,yBas-60); c.stroke(); c.fillStyle=lum?'#fffdf0':'#e9ecef'; c.strokeStyle='#212529'; c.lineWidth=12; c.beginPath(); c.roundRect(x-w/2,yBas-60-h,w,h,10); c.fill(); c.stroke(); c.restore(); }
/* Une GUIRLANDE de 9 ampoules de x0 à x1, creux d ; a = allumage (0 à 1) ; nb ampoules visibles */
function guirlandeTa27P(c,x0,x1,y,d,a,k0=0,r=19){ c.save(); const P=u=>[x0+(x1-x0)*u,y+4*d*u*(1-u)]; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); for(let i=0;i<=30;i++){ const [a1,b1]=P(i/30); c.lineTo(a1,b1); } c.stroke(); const C=['#ffd43b','#ff8787','#74c0fc','#8ce99a','#ffc078'];
  for(let i=0;i<9;i++){ const [px,py]=P((i+.5)/9); if(a>0){ c.fillStyle=`rgba(255,243,191,${.42*a})`; c.beginPath(); c.arc(px,py+r*1.05,r*1.5,0,7); c.fill(); } c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(px-r*.42,py-3,r*.84,r*.5,3); c.fill(); c.stroke(); c.fillStyle=a>0?C[(i+k0)%5]:'#868e96'; c.strokeStyle='#212529'; c.beginPath(); c.arc(px,py+r*1.15,r*.82,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Une guirlande ENROULÉE, éteinte : (x, y), r ; aucune ampoule à compter */
function rouleauTa27P(c,x,y,r,coul){ c.save(); c.lineCap='round'; for(const q of [1,.8,.6]){ c.strokeStyle='#212529'; c.lineWidth=r*.17; c.beginPath(); c.ellipse(x,y,r*q,r*q,0,0,7); c.stroke(); c.strokeStyle=coul; c.lineWidth=r*.1; c.beginPath(); c.ellipse(x,y,r*q,r*q,0,0,7); c.stroke(); } c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(x-r*.2,y-r*1.26,r*.4,r*.44,5); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(x-r*.09,y-r*1.28); c.lineTo(x-r*.09,y-r*1.46); c.moveTo(x+r*.09,y-r*1.28); c.lineTo(x+r*.09,y-r*1.46); c.stroke(); c.restore(); }
/* Un calcul À TROU, centré en cx : parts comme ligneTA ; la part n° i est une case jaune avec « ? », puis le nombre n à tN */
function trouTa27P(c,T,cx,y,parts,i,n,tN,taille,{maxW=1000}={}){ c.save(); c.font='800 100px "Segoe UI"'; let L=parts.map(([s],j)=>j===i?.92:c.measureText(s).width/100), W=L.reduce((a,b)=>a+b,0)+.28*(parts.length-1); const t=Math.min(taille,maxW/W); let x=cx-W*t/2;
  parts.forEach(([s,t0,coul],j)=>{ const m=x+L[j]*t/2; x+=(L[j]+.28)*t; if(T<t0) return; if(j!==i){ ecrire(c,s,m,y,t*Math.min(1.08,zoom(T,t0,.35)),coul||CRAIE.blanc); return; }
    const w=t*.92, h=t*1.04; c.fillStyle='rgba(255,212,59,.16)'; c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.roundRect(m-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); ecrire(c,T>=tN?n:'?',m,y,t*.94*Math.min(1.06,zoom(T,T>=tN?tN:t0,.35)),T>=tN?CRAIE.ok:'#ffd43b'); }); c.restore(); }

FILMS['tables-trous']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.615, '01-trou':14.17, '02-division':6.745, '03-place':12.095, '04-question':16.14, '04b-reponse':13.4, '05-question':16.86, '05b-reponse':14.765, '06-appris':9.455, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tables-trous'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Anouk')-.08, tPro=m0('projectionniste'), tEcr=m0("l'écran"), tIm=m0("l'image"), tSoir=m0('Ce'), tRan=m0('ranger');
  const t24=m1('Vingt-quatre'), tPar=m1('par'), tComL=m1('Combien'), tFo1=m1('fois'), tS1=m1('six',2), t24b=m1('vingt-quatre',2), tc=[m1('six',3),m1('douze'),m1('dix-huit'),m1('vingt-quatre',3)], tQ=m1('Quatre'), tQ2=m1('quatre',2);
  const tCac=m2('caché'), tDiv=m2('division'), d24=m2('vingt-quatre'), dD=m2('divisé'), d6=m2('six'), d4=m2('quatre');
  const tDev=m3('devant'), tDer=m3('derrière'), tC5=m3('Cinq'), tC5b=m3('Cinq',2), tS7=m3('sept'), tEt7=m3('sept',2), tPare=m3('pareil');
  const t56Q=mq1('cinquante-six'), t8Q=mq1('huit'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tS=mr1('Sept'), tF=mr1('fois'), tH=mr1('huit'), t56=mr1('cinquante-six'), tS2=mr1('sept',2), tEnl=mr1('enlève'), tLieu=mr1('lieu'), tEt=mr1('Et'), tSix=mr1('six'), t48=mr1('quarante-huit');
  const t4Q=mq2('Quatre'), t36Q=mq2('trente-six'), tComb2=mq2('Combien'), tAmp=mq2("d'ampoules");
  const R2=w=>lettreT('05b-reponse',w), tQR=mr2('Quatre'), tFR=mr2('fois'), tN=mr2('neuf'), t36=mr2('trente-six'), tN2=mr2('neuf',2), tSou=mr2('soustraction'), tAdd=mr2('addition'), tMul=mr2('multiplication');
  const tA1=mA('récite'), tA2=mA('divise'), tA3=mA('vérifie'), tA7=mA('sept'), tA8=mA('huit'), tA56=mA('cinquante-six'), rep1=tS-.12, rep2=tQR-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le nombre caché',520,66,66,ORANGE); apprisTa27P(c,T,1,-20,215,['je récite la table'],tA1,{taille:84,coul:'#74c0fc'});
      apprisTa27P(c,T,2,-20,390,[`ou je divise${NBSP}: 56 ÷ 8 = 7`],tA2,{taille:80});
      apprisTa27P(c,T,3,-20,565,[`je vérifie${NBSP}:`],tA3,{taille:80,coul:'#ffd43b'}); ligneTA(c,T,560,568,[['7',tA7],['×',tA7+.2,J],['8',tA8],['=',tA56],['56',tA56,OK]],96,{align:'left',maxW:560}); }
    else if(T>=rep2){ /* 4 guirlandes de 9 ampoules, allumées */
      trouTa27P(c,T,200,66,[['4',rep2],['×',tFR,J],['9',tFR+.1],['=',t36],['36',t36]],2,'9',tN,104,{maxW:540});
      for(let i=0;i<4;i++) guirlandeTa27P(c,-84,484,156+i*88,24,T>=tN2+i*.15||T>=tN+i*.1?1:0,i);
      piegeTA(c,T,'A',-50,566,[`36 − 4 = 32`],R2('A'),tSou-.5,tSou+.2,{taille:56});
      piegeTA(c,T,'C',-50,662,[`36 + 4 = 40`],R2('C'),tAdd-.4,tAdd+.2,{taille:56}); }
    else if(T>=q2){ /* 4 guirlandes éteintes, dans un carton */
      if(T>=tAmp-.2) trouTa27P(c,T,200,66,[['4',tAmp-.2],['×',tAmp-.1,J],['9',tAmp],['=',tAmp+.1],['36',tAmp+.2]],2,'9',1e9,98,{maxW:520}); 
      for(let i=0;i<4;i++){ const t=t4Q+i*.12; if(T>=t) rouleauTa27P(c,82+i*118,258-(i%2)*26,54*zoom(T,t,.25),['#f5a50a','#1c7ed6','#2b8a3e','#e03131'][i]); }
      c.fillStyle='#d9a066'; c.strokeStyle='#6b3f17'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.roundRect(8,276,480,170,8); c.fill(); c.stroke(); et(c,T,t36Q,'36 ampoules',250,362,58,ORANGE);
      anoukTa27P(c,-2,1010,1,{brasD:[[96,-330],[116,-388]]}); et(c,T,tAmp+.6,`? par guirlande`,324,600,42,BLEU); }
    else if(T>=rep1){ /* 7 rangées de 8 */
      trouTa27P(c,T,200,64,[['7',rep1],['×',tF,J],['8',tH],['=',t56],['56',t56]],0,'7',tS,98,{maxW:540});
      ligneTA(c,T,200,168,[['56',tS2-.5],['÷',tS2-.4,J],['8',tS2-.3],['=',tS2],['7',tS2,OK]],90,{maxW:540});
      for(let i=0;i<7;i++){ if(T<tS+i*.16) continue; c.fillStyle='rgba(255,255,255,.15)'; c.beginPath(); c.roundRect(-90,217+i*48,578,42,10); c.fill(); for(let j=0;j<8;j++) faceTa27P(c,-54+j*72.5,239+i*48,50,34,ROUGETa27P[i%2],zoom(T,tS+i*.16+j*.02,.2)); }
      piegeTA(c,T,'A',-50,600,[`56 − 8 = 48`],R1('A'),tEnl,tLieu,{taille:56});
      piegeTA(c,T,'B',-50,680,[`6 × 8 = 48`],tEt,tSix,t48,{taille:56}); }
    else if(T>=q1){ /* 56 chaises pliées en tas : 14, 15, 13, 14 */
      if(T>=tComb) trouTa27P(c,T,200,66,[['7',tComb],['×',tComb+.1,J],['8',tComb+.2],['=',tComb+.3],['56',tComb+.4]],0,'7',1e9,98,{maxW:520});
      if(T>=t56Q) [14,15,13,14].forEach((n,p)=>{ for(let i=0;i<n;i++) if(T>=t56Q+i*.03) plieeTa27P(c,-12+p*141,402-i*17.6,126,16,ROUGETa27P[(i+p)%3]); }); c.fillStyle='#2f7d4a'; c.fillRect(-92,412,584,14);
      anoukTa27P(c,-2,985,.98,{brasD:[[100,-330],[118,-392]]}); et(c,T,t56Q+.3,'56 chaises',328,482,56,ORANGE); et(c,T,t8Q,'8 par rangée',328,600,45,BLEU); }
    else if(T>=l3){ /* le trou devant, ou derrière */
      trouTa27P(c,T,660,190,[['7',tDev],['×',tDev+.1,J],['5',tDev+.2],['=',tDev+.3],['35',tDev+.4]],0,'7',tEt7,150,{maxW:760}); et(c,T,tDev,'devant',70,190,62,BLEU);
      trouTa27P(c,T,660,450,[['5',tDer],['×',tDer+.1,J],['7',tDer+.2],['=',tDer+.3],['35',tDer+.4]],2,'7',tS7,150,{maxW:760}); et(c,T,tDer,'derrière',75,450,62,VERT);
      if(T>=tPare) ecrire(c,`7 × 5 = 5 × 7${NBSP}: c'est pareil`,520,645,76,J); }
    else if(T>=l2){ /* chercher le nombre caché = diviser */
      trouTa27P(c,T,520,150,[['4',l2],['×',l2,J],['6',l2],['=',l2],['24',l2]],0,'4',d4,150);
      if(T>=tDiv){ c.save(); c.strokeStyle=J; c.fillStyle=J; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(520,258); c.lineTo(520,325); c.stroke(); c.beginPath(); c.moveTo(520,362); c.lineTo(492,320); c.lineTo(548,320); c.closePath(); c.fill(); c.restore(); }
      ligneTA(c,T,520,450,[['24',d24],['÷',dD,J],['6',d6],['=',d4],['4',d4,OK]],150); et(c,T,tDiv,'une division',520,628,68,BLEU); }
    else if(T>=l1){ /* 24 chaises, 4 rangées de 6 */
      et(c,T,t24,'24 chaises',855,70,64,ORANGE); if(T>=tFo1-.2) trouTa27P(c,T,855,225,[['4',tFo1-.2],['×',tFo1,J],['6',tS1],['=',t24b-.1],['24',t24b]],0,'4',tQ,104,{maxW:470});
      if(T<tc[0]-.1){ for(let i=0;i<24;i++){ const t=t24+i*.025; if(T>=t) plieeTa27P(c,100+(i%2)*240,565-Math.floor(i/2)*36,212,32,ROUGETa27P[i%3]); } }
      else for(let i=0;i<4;i++) for(let j=0;j<6;j++){ const t=tc[i]-.1+j*.04; if(T>=t) chaiseTa27P(c,-50+j*86,162+i*172,134,ROUGETa27P[i%3],zoom(T,t,.2)); if(T>=tc[i]&&j===5) ecrire(c,String(6*i+6),514,100+i*172,88*Math.min(1.08,zoom(T,tc[i],.3)),i===3?OK:B); }
      ligneTA(c,T,850,425,[['4',tQ2,OK],['rangées',tQ2+.3]],100,{maxW:460}); ligneTA(c,T,850,555,[['de 6',tQ2+.5]],100); }
    else { /* l'accroche : le cinéma en plein air */
      parcTa27P(c); const lum=T>=tIm; ecranTa27P(c,780,585,560,330,lum); if(lum){ c.fillStyle='rgba(255,243,191,.25)'; c.beginPath(); c.moveTo(420,470); c.lineTo(506,200); c.lineTo(506,520); c.closePath(); c.fill(); c.fillStyle='#74c0fc'; c.fillRect(512,207,536,306); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(920,290,42,0,7); c.fill(); c.fillStyle='#339af0'; c.fillRect(512,420,536,93); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(690,418); c.lineTo(850,418); c.lineTo(820,460); c.lineTo(716,460); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(766,270); c.lineTo(766,408); c.lineTo(850,408); c.closePath(); c.fill(); }
      projecteurTa27P(c,310,690,1.15); anoukTa27P(c,90,745,1.12,{brasD:[[98,-330],[132,-352]]}); for(let i=0;i<9;i++) plieeTa27P(c,1008,700-i*17,224,16,ROUGETa27P[i%3]);
      et(c,T,finTitre+.08,'Anouk',110,62,62,BLEU); et(c,T,tPro,'projectionniste',535,62,62,VERT); if(T<tRan) et(c,T,T>=tSoir?tSoir:tEcr,T>=tSoir?'cinéma en plein air':"l'écran, l'image",620,658,48,ORANGE); et(c,T,tRan,'les chaises à ranger',652,658,42,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`de rangées${NBSP}?`,mq1('de',2),mq1('rangées',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['48','quarante-huit'],['6','six'],['7','sept']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`7${NBSP}rangées`,tS2)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien d\'ampoules',tComb2,tAmp),ph(`sur chacune${NBSP}?`,mq2('sur'),mq2('chacune'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['32','trente-deux'],['9','neuf'],['40','quarante']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`9${NBSP}ampoules`,tN2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,d4+.8,'Les tables<br>à trous');
  return { clips,FIN,titre:"Les chaises de la projectionniste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
