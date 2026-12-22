/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 77 : « Les rayons du technicien lumière » (micro droite_reconnaitre), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-droite-segment-paysage.json.
   Nolan, technicien lumière (casque, lampe frontale), une salle de concert, un papillon de nuit dans un rayon violet. Leçons : le fil entre deux crochets A et B = segment [AB] ;
   le rayon de la lampe A qui passe par B et sort de l'écran = demi-droite [AB) ; la ligne qui traverse tout l'écran = droite (AB).
   Q1 : le laser part de S et sort par le haut de l'écran → B demi-droite (A segment : deux bouts ; C droite : aucun bout). Q2 : câble de M à N → C [MN] (A (MN) droite ; B [MN) demi-droite).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd77P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd77P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd77P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* NOLAN, technicien lumière : tee-shirt gris « staff », pantalon noir, ceinture à outils, CASQUE rouge sur les oreilles, LAMPE FRONTALE allumée ; o.brasG / o.brasD */
function nolanSd77P(c,x,yBas,s,o={}){ persoSd77P(c,x,yBas,s,{haut:'#868e96',bas:'#343a40',peau:'#e0ac69',cheveux:'#3b2314',bottes:'#212529',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='#212529'; c.fillRect(-62,-222,124,20); c.fillStyle='#ffd43b'; c.fillRect(-12,-224,24,24); c.fillStyle='#495057'; c.fillRect(30,-216,22,46); c.fillRect(-52,-216,20,40); /* ceinture à outils */
  c.fillStyle='#f8f9fa'; c.font='800 22px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('STAFF',0,-330);
  c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.arc(0,-470,50,Math.PI*1.08,Math.PI*1.92); c.stroke(); /* l'arceau du casque */
  c.fillStyle='#e03131'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*44,-462,12,20,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(-40,-492); c.lineTo(40,-492); c.stroke(); /* la sangle de la lampe frontale */
  c.fillStyle='rgba(255,236,153,.4)'; c.beginPath(); c.arc(0,-493,24,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-15,-504,30,22,5); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(0,-493,8,0,7); c.fill();
  c.restore(); }
/* Un PAPILLON DE NUIT : (x, y) le centre, s (envergure ≈ 150 × s) ; b = le battement (0 → 1). Ailes brun-gris, bande sombre, un œil sur chaque aile, antennes en plumes. */
function papillonSd77P(c,x,y,s,b){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const k=.55+.45*Math.abs(Math.cos(b*Math.PI));
  for(const sg of [-1,1]){ c.save(); c.scale(sg*k,1);
    c.fillStyle='#a07a55'; c.strokeStyle='#5c3d22'; c.lineWidth=2.5; c.beginPath(); c.moveTo(4,-6); c.lineTo(76,-34); c.quadraticCurveTo(86,-6,62,10); c.lineTo(6,6); c.closePath(); c.fill(); c.stroke(); /* aile de devant */
    c.fillStyle='#c4a07a'; c.beginPath(); c.moveTo(4,4); c.quadraticCurveTo(52,10,48,40); c.quadraticCurveTo(22,46,4,16); c.closePath(); c.fill(); c.stroke(); /* aile de derrière */
    c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.moveTo(30,-22); c.quadraticCurveTo(40,-6,30,8); c.stroke(); /* la bande sombre */
    c.fillStyle='#fff4e6'; c.beginPath(); c.arc(56,-14,8,0,7); c.fill(); c.fillStyle='#3b2314'; c.beginPath(); c.arc(56,-14,4.5,0,7); c.fill(); /* l'œil */
    c.restore(); }
  c.fillStyle='#8a6a4a'; c.strokeStyle='#5c3d22'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,4,8,26,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#b08a62'; c.beginPath(); c.arc(0,-24,9,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-4,-27,2.4,0,7); c.arc(4,-27,2.4,0,7); c.fill();
  c.strokeStyle='#5c3d22'; c.lineWidth=2.5; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*3,-31); c.quadraticCurveTo(sg*14,-52,sg*24,-58); c.stroke();
    for(let i=1;i<=4;i++){ const px=sg*(3+i*5), py=-31-i*6.5; c.beginPath(); c.moveTo(px,py); c.lineTo(px+sg*6,py+3); c.moveTo(px,py); c.lineTo(px-sg*2,py-6); c.stroke(); } }
  c.restore(); }
/* Un PROJECTEUR suspendu ou posé : (x, y) le pivot, a = la direction du faisceau (radians, canvas), coul = sa lumière */
function projoSd77P(c,x,y,a,coul){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#343a40'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-24,70,48,10); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(38,-30,14,60,4); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.ellipse(52,0,6,24,0,0,7); c.fill(); c.restore(); }
/* Un FAISCEAU en cône : du point (x, y), vers a, longueur L, demi-ouverture o, couleur rgba */
function coneSd77P(c,x,y,a,L,o,coul){ c.save(); c.fillStyle=coul; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a-o)*L,y+Math.sin(a-o)*L); c.lineTo(x+Math.cos(a+o)*L,y+Math.sin(a+o)*L); c.closePath(); c.fill(); c.restore(); }
/* Un RAYON LUMINEUX (laser) de P à Q, tracé au fil de u ; lueur = halo jaune autour */
function rayonSd77P(c,P,Q,{u=1,coul='#69db7c',lw=8,lueur=0}={}){ if(u<=0) return; u=Math.min(1,u); const B=[P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u]; c.save(); c.lineCap='round';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.lineWidth=lw+26; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=coul; c.globalAlpha=.35; c.lineWidth=lw*2.6; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); c.globalAlpha=1; c.lineWidth=lw; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); c.restore(); }
/* LA SALLE DE CONCERT dans le noir : le pont de projecteurs, les faisceaux, la scène ; T = l'instant (le papillon), tLa = l'arrivée des lasers */
function salleSd77P(c,T,tLa){ c.fillStyle='#160c2b'; c.fillRect(-140,-60,1340,860);
  c.fillStyle='#24123f'; for(let x=-140;x<1200;x+=120) c.fillRect(x,96,60,470); /* les plis du rideau du fond */
  c.fillStyle='#4a3324'; c.fillRect(-140,560,1340,240); c.fillStyle='#6b4a34'; c.fillRect(-140,560,1340,16);
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-140,40); c.lineTo(1200,40); c.moveTo(-140,80); c.lineTo(1200,80); for(let x=-140;x<1200;x+=40){ c.moveTo(x,40); c.lineTo(x+20,80); c.lineTo(x+40,40); } c.stroke(); /* le pont */
  const PJ=[[20,Math.PI*.62,'rgba(116,192,252,.22)','#74c0fc'],[280,Math.PI*.5,'rgba(177,151,252,.34)','#b197fc'],[540,Math.PI*.4,'rgba(255,169,77,.2)','#ffa94d']];
  for(const [x,a,cf] of PJ) coneSd77P(c,x,112,a,560,.17,cf);
  for(const [x,a,,cp] of PJ){ c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(x,80); c.lineTo(x,104); c.stroke(); projoSd77P(c,x,112,a,cp); }
  if(T>=tLa){ const u=Math.min(1,(T-tLa)/.6); for(const [qx,coul] of [[180,'#69db7c'],[420,'#ff6b6b'],[700,'#69db7c']]) rayonSd77P(c,[440,560],[qx,-10],{u,coul,lw:5}); }
  c.fillStyle='#212529'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(400,530,80,36,6); c.fill(); c.stroke(); c.fillStyle='#69db7c'; c.beginPath(); c.arc(440,534,6,0,7); c.fill(); /* la boîte à lasers */
  for(const [x,h] of [[-80,150],[1110,150]]){ c.fillStyle='#212529'; c.strokeStyle='#495057'; c.beginPath(); c.rect(x-50,560-h,100,h); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.arc(x,560-h*.62,30,0,7); c.arc(x,560-h*.22,18,0,7); c.fill(); } /* les enceintes */
  const px=280+Math.sin(T*1.3)*40, py=330+Math.sin(T*2.1)*30; papillonSd77P(c,px,py,1.05,T*2.4); }
/* Un CROCHET vissé dans le mur : la plaque au-dessus, le crochet finit en (x, y) */
function crochetSd77P(c,x,y,lueur=0){ c.save(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y-26,46,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(x,y-52,14,0,7); c.fill(); c.stroke();
  c.strokeStyle='#ced4da'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,y-52); c.lineTo(x,y-14); c.arc(x+12,y-14,12,Math.PI,Math.PI*.1,true); c.stroke(); c.restore(); }
/* Le MUR de briques des leçons (x0 → x1, y0 → y1), sombre pour garder l'ardoise lisible */
function murSd77P(c,x0,y0,x1,y1){ c.save(); c.fillStyle='#4a2f2a'; c.fillRect(x0,y0,x1-x0,y1-y0); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3;
  for(let y=y0,i=0;y<y1;y+=40,i++){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); for(let x=x0+(i%2?40:0);x<x1;x+=80){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,Math.min(y1,y+40)); c.stroke(); } } c.restore(); }
/* Une NOTATION ([AB], [AB), (AB)) : parts = [[caractère, t, lueur], …] ; crochets et parenthèses en orange, lettres en blanc ; chaque caractère paraît à son t */
function notaSd77P(c,T,x,y,taille,parts){ if(T<parts[0][1]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(([s])=>c.measureText(s).width+(('[]()'.includes(s))?taille*.06:0)), W=w.reduce((a,b)=>a+b,0); let xx=x-W/2;
  parts.forEach(([s,t,l=0],i)=>{ const br='[]()'.includes(s); if(T>=t){ if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.arc(xx+w[i]/2,y,taille*.5,0,7); c.fill(); }
    ecrire(c,s,xx+w[i]/2,y,taille*Math.min(1.08,zoom(T,t,.35)),br?'#ffa94d':CRAIE.blanc); } xx+=w[i]; }); c.restore(); }
/* Un POTEAU de bois : le haut en (x, y), jusqu'en bas yb ; l'isolateur blanc au sommet */
function poteauSd77P(c,x,y,yb){ c.save(); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.rect(x-12,y,24,yb-y); c.fill(); c.stroke(); c.fillRect(x-34,y+18,68,12);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-9,y-16,18,22,5); c.fill(); c.restore(); }
/* La BOÎTE À LASER posée au sol, la sortie du rayon en (x, y) */
function boiteLaserSd77P(c,x,y){ c.save(); c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(x-50,y,100,46,8); c.fill(); c.stroke(); c.fillStyle='#69db7c'; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); c.restore(); }
/* Des ÉTOILES dans le ciel (x0 → x1, y0 → y1) */
function etoilesSd77P(c,T,x0,x1,y0,y1){ for(let i=0;i<14;i++){ const x=x0+(i*137)%(x1-x0), y=y0+(i*89)%(y1-y0), a=.5+.5*Math.sin(T*3+i); c.fillStyle=`rgba(255,244,200,${.35+.55*a})`; c.beginPath(); c.arc(x,y,2.5+(i%3),0,7); c.fill(); } }

FILMS['droite-segment']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.755, '01-segment':10.84, '02-demi-droite':13.54, '03-droite':9.4, '04-question':16.97, '04b-reponse':13.0, '05-question':19.265, '05b-reponse':15.94, '06-appris':11.07, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['droite-segment'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:56px!important;line-height:1.08;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), cl=(T,t,d=1.6)=>T<t||T>t+d?0:.55+.45*Math.sin((T-t)*9), HB='#74c0fc', MR='#ff8787', LAS='#69db7c', JAU='#ffd43b';
  const finTitre=m0('Nolan')-.08, tTe=m0('technicien'), tPr=m0('projecteurs'), tLa=m0('lasers'), tLi=m0('lignes');
  /* 01 : le fil entre deux crochets = segment [AB] */
  const aFil=m1('fil'), aA=m1('A'), aB=m1('B'), aDe=m1('début'), aFi=m1('fin'), aSeg=m1('segment'), aEc=m1("l'écris"), aCr=m1('crochets',2), aMu=m1('mur');
  /* 02 : le rayon de la lampe A = demi-droite [AB) */
  const bRa=m2('rayon'), bA=m2('A'), bB=m2('B'), bCo=m2('continue'), bSe=m2('seul'), bDd=m2('demi-droite'), bCr=m2('crochet'), bCm=m2('commence'), bPa=m2('parenthèse'), bCo2=m2('continue',2);
  /* 03 : la ligne sans bout = droite (AB) */
  const cLi=m3('ligne'), cCo=m3('continue'), cAu=m3('aucun'), cDr=m3('droite'), cEc=m3("l'écris"), cPa=m3('parenthèses');
  /* Q1 : le laser part de S */
  const qLa=mq1('laser'), qPa=mq1('part'), qS=mq1('S'), qFi=mq1('file');
  /* R1 */
  const rCo=mr1('commence'), rS=mr1('S'), rCt=mr1('continue'), rSe=mr1('seul'), rDd=mr1('demi-droite'), rSeg=mr1('segment'), rBo=mr1('bouts'), rDr=mr1('droite'), rAu=mr1('aucun');
  /* Q2 : le câble de M à N */
  const sCa=mq2('câble'), sM=mq2('M'), sN=mq2('N'), sAr=mq2("s'arrête");
  /* R2 */
  const R2=w=>lettreT('05b-reponse',w), gCa=mr2('câble'), gM=mr2('M'), gN=mr2('N'), gBo=mr2('bouts'), gCr=mr2('crochets'), gSeg=mr2('segment'), gA=R2('A'), gDr=mr2('droite'), gCot=mr2('côtés'), gB=R2('B'), gDd=mr2('demi-droite'), gCo=mr2('côté');
  const tA1=mA('segment'), tA2=mA('demi-droite'), tA3=mA('droite'), tCr=mA('crochet');
  /* les figures fixes (coordonnées du tableau) */
  const FA=[40,330], FB=[500,330]; /* 01 : les deux crochets */
  const LA=[60,560], LB=[400,420]; /* 02 : la lampe A, B ; le rayon file jusqu'au bord droit */
  const LE=[1160,LA[1]+(LB[1]-LA[1])/(LB[0]-LA[0])*(1160-LA[0])]; /* même direction que [AB] : il sort vraiment par le bord droit */
  const DA=[180,400], DB=[520,360], dpt=x=>[x,DA[1]+(DB[1]-DA[1])/(DB[0]-DA[0])*(x-DA[0])]; /* 03 : la droite, d'un bord à l'autre */
  const S1=[120,600], H1=[440,-20]; /* Q1 : le laser part de S et sort par le HAUT de l'écran (x < 512) */
  const S2=[-20,380], H2=[200,-20]; /* R1 : le même laser, plus petit */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'segment, demi-droite, droite',470,52,54,ORANGE);
      apprisSd77P(c,T,1,-30,170,['segment [AB]','deux bouts'],tA1,{taille:58,coul:'#ffd43b'});
      apprisSd77P(c,T,2,-30,370,['demi-droite [AB)','un seul bout'],tA2,{taille:58,coul:LAS});
      apprisSd77P(c,T,3,-30,570,['droite (AB)','aucun bout'],tA3,{taille:58,coul:HB});
      const lc=cl(T,tCr,2.4);
      if(T>=tA1){ segmentRD(c,640,190,1040,190,{u:lu(T,tA1,.6),coul:'#ffd43b',lw:8,lueur:0,bouts:false}); for(const x of [640,1040]) pointRD(c,x,190,{coul:'#ffd43b',r:14,lueur:lc}); }
      if(T>=tA2){ rayonSd77P(c,[640,390],[1040,390],{u:lu(T,tA2,.6),coul:LAS,lw:7}); pointRD(c,640,390,{coul:LAS,r:14,lueur:lc}); if(T>=tA2+.6) for(let k=1;k<=3;k++){ c.fillStyle=LAS; c.beginPath(); c.arc(1040+k*14,390,4.5,0,7); c.fill(); } }
      if(T>=tA3){ rayonSd77P(c,[660,590],[1040,590],{u:lu(T,tA3,.6),coul:HB,lw:7}); if(T>=tA3+.6) for(const [x,sg] of [[660,-1],[1040,1]]) for(let k=1;k<=3;k++){ c.fillStyle=HB; c.beginPath(); c.arc(x+sg*k*14,590,4.5,0,7); c.fill(); } } }
    else if(T>=r2){ /* le câble s'arrête en M et en N : [MN], un segment */
      const M=[60,110], N=[440,110];
      poteauSd77P(c,M[0],M[1],230); poteauSd77P(c,N[0],N[1],230);
      c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(...M); c.lineTo(...N); c.stroke(); c.restore();
      pointRD(c,M[0],M[1],{nom:'M',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[-1.6,-2.2],lueur:Math.max(cl(T,gM),cl(T,gBo))}); pointRD(c,N[0],N[1],{nom:'N',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[1.4,-2.2],lueur:Math.max(cl(T,gN),cl(T,gBo))});
      et(c,T,gBo,'deux bouts',250,185,50,VERT);
      notaSd77P(c,T,230,290,100,[['[',gCr,cl(T,gCr)],['M',gCr],['N',gCr],[']',gCr,cl(T,gCr)]]);
      et(c,T,gSeg,'un segment',230,385,52,BLEU);
      piegeTA(c,T,'A',-54,510,['(MN) : sans fin','des deux côtés'],gA,gDr,gCot+.3,{taille:50});
      piegeTA(c,T,'B',-54,640,['[MN) : sans fin','d’un seul côté'],gB,gDd,gCo+.3,{taille:50}); }
    else if(T>=q2){ /* le câble tendu entre les poteaux M et N */
      const M=[110,330], N=[450,330];
      etoilesSd77P(c,T,-80,500,20,260);
      poteauSd77P(c,M[0],M[1],680); poteauSd77P(c,N[0],N[1],680);
      c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(...M); c.lineTo(...N); c.stroke(); c.restore();
      if(T>=sM) pointRD(c,M[0],M[1],{nom:'M',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[-1.6,-2.2],z:zoom(T,sM,.3)});
      if(T>=sN) pointRD(c,N[0],N[1],{nom:'N',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[1.4,-2.2],z:zoom(T,sN,.3)});
      nolanSd77P(c,-30,700,.6,{brasD:[[96,-320],[80,-420]]});
      et(c,T,sCa,'le câble',280,250,52,ORANGE); }
    else if(T>=r1){ /* il commence en S, il continue sans fin : une demi-droite */
      etoilesSd77P(c,T,-80,500,20,300);
      rayonSd77P(c,S2,H2,{coul:LAS,lw:8,lueur:T>=rCt&&T<rCt+1.2?.5+.5*Math.sin((T-rCt)*8):0});
      boiteLaserSd77P(c,S2[0],S2[1]); pointRD(c,S2[0],S2[1],{nom:'S',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[-2.1,-2],lueur:Math.max(cl(T,rCo),cl(T,rS),cl(T,rSe))});
      et(c,T,rSe,'un seul bout',330,200,52,VERT);
      et(c,T,rDd,'une demi-droite',300,310,52,BLEU);
      piegeTA(c,T,'A',-54,520,['un segment :','deux bouts'],rSeg,rSeg,rBo+.3,{taille:50});
      piegeTA(c,T,'C',-54,650,['une droite :','aucun bout'],rDr,rDr,rAu+.3,{taille:50}); }
    else if(T>=q1){ /* le laser part de S et file dans le ciel */
      etoilesSd77P(c,T,-80,500,20,420);
      rayonSd77P(c,S1,H1,{u:lu(T,qPa,1.2),coul:LAS,lw:8});
      boiteLaserSd77P(c,S1[0],S1[1]);
      if(T>=qS) pointRD(c,S1[0],S1[1],{nom:'S',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[-2.1,-2],z:zoom(T,qS,.3)});
      nolanSd77P(c,-20,700,.6,{brasD:[[90,-300],[130,-250]]}); }
    else if(T>=l3){ /* la droite (AB) : d'un bord à l'autre, aucun bout */
      rayonSd77P(c,dpt(-130),dpt(1170),{u:lu(T,cLi,1),coul:HB,lw:8,lueur:Math.max(cl(T,cAu,1.8),0)});
      if(T>=cAu){ const g=cl(T,cAu,1.8); if(g>0) for(const x of [-99,1139]){ c.fillStyle=`rgba(255,212,59,${.5*g})`; c.beginPath(); c.arc(x,dpt(x)[1],60,0,7); c.fill(); } }
      if(T>=cEc){ pointRD(c,DA[0],DA[1],{nom:'A',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[0,2.2],z:zoom(T,cEc,.3)}); pointRD(c,DB[0],DB[1],{nom:'B',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[0,2.2],z:zoom(T,cEc,.3)}); }
      et(c,T,cAu,'aucun bout',330,180,56,VERT);
      et(c,T,cDr,'droite',820,180,62,BLEU);
      notaSd77P(c,T,820,560,116,[['(',cPa,cl(T,cPa)],['A',cEc],['B',cEc],[')',cPa,cl(T,cPa)]]); }
    else if(T>=l2){ /* la demi-droite [AB) : de la lampe A, par B, jusqu'au bord */
      rayonSd77P(c,LA,LE,{u:lu(T,bRa,1.4),coul:LAS,lw:8,lueur:T>=bCo2&&T<bCo2+1.6?.5+.5*Math.sin((T-bCo2)*8):0});
      { const a=Math.atan2(LB[1]-LA[1],LB[0]-LA[0]); c.save(); c.translate(LA[0],LA[1]); c.scale(1.5,1.5); projoSd77P(c,-52*Math.cos(a),-52*Math.sin(a),a,LAS); c.restore(); }
      if(T>=bA) pointRD(c,LA[0],LA[1],{nom:'A',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[1.2,2.6],z:zoom(T,bA,.3),lueur:Math.max(cl(T,bSe),cl(T,bCm))});
      if(T>=bB) pointRD(c,LB[0],LB[1],{nom:'B',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[.4,2.8],z:zoom(T,bB,.3)});
      et(c,T,bSe,'un seul bout',300,668,54,VERT);
      et(c,T,bDd,'demi-droite',840,370,62,BLEU);
      notaSd77P(c,T,840,550,116,[['[',bCr,cl(T,bCm,2)],['A',bCr],['B',bCr],[')',bPa,cl(T,bCo2,2)]]); }
    else if(T>=l1){ /* le segment [AB] : le fil entre deux crochets */
      murSd77P(c,-99,150,620,520);
      crochetSd77P(c,FA[0],FA[1],cl(T,aMu,2)); crochetSd77P(c,FB[0],FB[1],cl(T,aMu,2));
      if(T>=aFil){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=8; c.lineCap='round'; const u=lu(T,aFil,.8); c.beginPath(); c.moveTo(...FA); c.lineTo(FA[0]+(FB[0]-FA[0])*u,FA[1]); c.stroke(); c.restore(); }
      if(T>=aA) pointRD(c,FA[0],FA[1],{nom:'A',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[0,3.2],z:zoom(T,aA,.3),lueur:cl(T,aDe)});
      if(T>=aB) pointRD(c,FB[0],FB[1],{nom:'B',coul:'#f8f9fa',coulNom:'#ffa94d',cote:[0,3.2],z:zoom(T,aB,.3),lueur:cl(T,aFi)});
      et(c,T,aDe,'début',FA[0]+40,470,50,VERT); et(c,T,aFi,'fin',FB[0]-20,470,50,ROSE);
      et(c,T,aSeg,'segment',860,200,62,BLEU);
      notaSd77P(c,T,860,420,124,[['[',aEc,cl(T,aCr)],['A',aEc],['B',aEc],[']',aEc,cl(T,aCr)]]); }
    else { /* l'accroche : la salle de concert */
      salleSd77P(c,T,tLa);
      projoSd77P(c,1060,380,-Math.PI*.78,'#ffe066'); c.save(); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(1060,390); c.lineTo(1030,560); c.moveTo(1060,390); c.lineTo(1090,560); c.moveTo(1060,390); c.lineTo(1060,560); c.stroke(); c.restore();
      nolanSd77P(c,880,700,1,{brasD:[[110,-330],[160,-300]]});
      et(c,T,finTitre+.08,'Nolan',880,120,58,BLEU); et(c,T,tTe,'technicien lumière',880,650,50,VERT);
      et(c,T,tPr,'les projecteurs',300,170,50,ORANGE); et(c,T,tLa,'les rayons lasers',440,470,50,ROSE);
      et(c,T,tLi,'des lignes de lumière',300,650,50,BLEU,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Qu’est-ce que c’est${NBSP}?`,mq1("Qu'est-ce"),mq1('que'),mq1("c'est"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un segment','segment'],['Une demi-droite','demi-droite'],['Une droite','droite']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('Une demi-droite',rDd)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Comment l’écrire${NBSP}?`,mq2('Comment'),mq2("l'écrire"))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['(MN)','parenthèses'],['[MN)','crochet'],['[MN]','crochets']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('[MN]',gCr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+9,`Segment,<br>demi-droite<br>ou droite${NBSP}?`);
  return { clips,FIN,titre:"Les rayons du technicien lumière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
