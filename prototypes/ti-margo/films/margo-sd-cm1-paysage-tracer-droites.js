/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 80 : « Les lignes de la traceuse de terrains » (micro droite_tracer), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-tracer-droites-paysage.json.
   Camille, traceuse de terrains (gilet orange, casquette), sa machine à peinture, un hérisson qui laisse des traces de pattes blanches. Leçons sur un plan quadrillé (1 carreau = 40 px = 1 cm) :
   la perpendiculaire à (d) par P (je pose, je glisse, je trace et je code), puis la parallèle à 3 cm (deux perpendiculaires, deux marques à 3 carreaux, la règle les relie).
   Q1 : que faire en premier → A poser l'équerre le long de la droite (B coder : c'est la fin ; C main levée : jamais). Q2 : la ligne rouge, angle droit juste, passe à 60 px de P → C (A oublie une consigne ; B l'angle est bon).
   GÉOMÉTRIE : (d) horizontale, les perpendiculaires verticales (produit scalaire (1,0)·(0,1) = 0) ; l'équerre a son coin EXACTEMENT sur (d), un côté sur (d), l'autre vertical ; les petits carrés sur ces angles droits seulement.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd80P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd80P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd80P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* CAMILLE, traceuse de terrains : GILET orange fluo à bandes grises, jean, CASQUETTE bleue, queue-de-cheval ; o.brasG / o.brasD */
function camilleSd80P(c,x,yBas,s,o={}){ persoSd80P(c,x,yBas,s,{haut:'#f76707',bas:'#1971c2',peau:'#f1c27d',cheveux:'#7c4a1e',coupe:'long',bottes:'#495057',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#dee2e6'; c.fillRect(-62,-336,124,14); c.fillRect(-62,-280,124,14); /* les bandes du gilet */
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(0,-482,45,Math.PI,0); c.closePath(); c.fill(); c.beginPath(); c.ellipse(34,-484,40,9,0,0,7); c.fill(); /* la casquette */
  c.fillStyle='#7c4a1e'; c.beginPath(); c.ellipse(-50,-450,14,30,.3,0,7); c.fill(); c.restore(); }
/* LA MACHINE À PEINTURE : (x, yBas) le bas des roues, s ; le bac de peinture, la buse qui peint au milieu, le guidon vers l'arrière (gauche) ; renvoie [x, y] des poignées */
function machineSd80P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(-50,-60); c.lineTo(-150,-230); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.moveTo(-166,-232); c.lineTo(-134,-228); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-70,-96,140,62,10); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-70,-72,140,12);
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-34,-140,68,46,8); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(0,-140,34,9,0,0,7); c.fill(); c.stroke(); /* le bac de peinture blanche */
  for(const k of [-46,46]){ c.fillStyle='#212529'; c.beginPath(); c.arc(k,-22,22,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(k,-22,8,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(k,-22); c.lineTo(k+16*Math.cos(T*6),-22+16*Math.sin(T*6)); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(-6,-36,12,26); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-8,-10); c.lineTo(8,-10); c.lineTo(12,0); c.lineTo(-12,0); c.closePath(); c.fill(); /* la buse */
  c.restore(); return [x-150*s,yBas-230*s]; }
/* UN HÉRISSON vu de côté, tourné vers la droite : (x, yBas) le bas des pattes, s (longueur ≈ 170 × s) ; piquants bruns, museau pointu crème, truffe noire ; p = le pas */
function herissonSd80P(c,x,yBas,s,p=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#6b4f3a'; for(const [k,ph] of [[-40,0],[-14,Math.PI],[22,0],[46,Math.PI]]){ const d=5*Math.sin(p*12+ph); c.beginPath(); c.roundRect(k+d-6,-22,12,22,5); c.fill(); }
  c.fillStyle='#e9d4b0'; c.beginPath(); c.ellipse(40,-40,40,26,.15,0,7); c.fill(); c.beginPath(); c.moveTo(60,-52); c.quadraticCurveTo(96,-40,102,-30); c.quadraticCurveTo(80,-22,58,-26); c.closePath(); c.fill(); /* la tête et le museau */
  c.fillStyle='#212529'; c.beginPath(); c.arc(102,-31,6,0,7); c.fill(); c.beginPath(); c.arc(62,-46,4.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(63.5,-47.5,1.6,0,7); c.fill();
  c.fillStyle='#d4a373'; c.beginPath(); c.arc(38,-62,9,0,7); c.fill(); /* l'oreille */
  c.fillStyle='#5c3d22'; c.strokeStyle='#3b2314'; c.lineWidth=2; c.beginPath(); c.moveTo(34,-18); c.quadraticCurveTo(30,-96,-30,-92); c.quadraticCurveTo(-80,-86,-76,-18); c.closePath(); c.fill();
  c.fillStyle='#3b2314'; for(let i=0;i<14;i++){ const a=Math.PI*(1.02+.9*i/13), bx=-22+50*Math.cos(a)*1.05, by=-44+46*Math.sin(a); c.beginPath(); c.moveTo(bx-6,by+4); c.lineTo(-22+76*Math.cos(a),-44+70*Math.sin(a)); c.lineTo(bx+6,by+4); c.closePath(); c.fill(); }
  c.fillStyle='#8a6a4a'; for(let i=0;i<10;i++){ const a=Math.PI*(1.1+.8*i/9); c.beginPath(); c.arc(-22+34*Math.cos(a),-40+32*Math.sin(a),4,0,7); c.fill(); }
  c.restore(); }
/* Une TRACE DE PATTE blanche dans l'herbe : (x, y), s */
function patteSd80P(c,x,y,s){ c.save(); c.fillStyle='rgba(248,249,250,.92)'; c.beginPath(); c.ellipse(x,y,9*s,7*s,0,0,7); c.fill(); for(const [a,b] of [[-9,-9],[-3,-12],[3,-12],[9,-9]]){ c.beginPath(); c.arc(x+a*s,y+b*s,2.8*s,0,7); c.fill(); } c.restore(); }
/* LE TERRAIN : ciel, arbres, pelouse rayée, la ligne de touche fraîche (x 80) */
function terrainSd80P(c){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,260);
  c.fillStyle='#2f9e44'; for(let x=-140;x<1220;x+=90){ c.beginPath(); c.arc(x,170,60,0,7); c.fill(); } c.fillStyle='#5c3a1e'; for(let x=-140;x<1220;x+=180) c.fillRect(x-8,180,16,30);
  for(let i=0;i<16;i++){ c.fillStyle=i%2?'#51cf66':'#69db7c'; c.fillRect(-140+i*90,200,90,600); }
  c.fillStyle='#f8f9fa'; c.fillRect(74,200,12,600); }
/* LA TABLE et le PLAN : (x, yHaut) le dessus, w ; vu = règle et équerre posées */
function tableSd80P(c,x,y,w,{plan=0,regle=0,equ=0}={}){ c.save(); c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,y,w,16); c.fillStyle='#5c3a1e'; c.fillRect(x-w/2+14,y+16,12,140); c.fillRect(x+w/2-26,y+16,12,140);
  if(plan>0){ c.globalAlpha=Math.min(1,plan); c.save(); c.translate(x,y-4); c.rotate(-.05); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.fillRect(-w*.42,-60,w*.84,60); c.strokeRect(-w*.42,-60,w*.84,60);
    c.strokeStyle='rgba(116,192,252,.7)'; c.lineWidth=1.5; for(let k=-w*.42;k<w*.42;k+=14){ c.beginPath(); c.moveTo(k,-60); c.lineTo(k,0); c.stroke(); } c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.36,-20); c.lineTo(w*.36,-20); c.moveTo(0,-56); c.lineTo(0,-6); c.stroke(); c.restore(); c.globalAlpha=1; }
  if(regle>0){ c.globalAlpha=Math.min(1,regle); c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=2; c.fillRect(x-w*.46,y-82,w*.62,18); c.strokeRect(x-w*.46,y-82,w*.62,18); c.globalAlpha=1; }
  c.restore(); if(equ>0) equerreFA(c,x+w*.22,y-70,{a:0,sens:1,L1:90,L2:64,z:equ}); }
/* LE PLAN QUADRILLÉ (feuille blanche, carreaux bleus) : x0, y0, w, h, pas = 1 carreau */
function planSd80P(c,x0,y0,w,h,pas=40){ c.save(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.fillRect(x0,y0,w,h); c.strokeRect(x0,y0,w,h);
  c.strokeStyle='rgba(116,192,252,.55)'; c.lineWidth=1.5; for(let x=x0+pas;x<x0+w;x+=pas){ c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+h); c.stroke(); } for(let y=y0+pas;y<y0+h;y+=pas){ c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+w,y); c.stroke(); } c.restore(); }
/* UN TRAIT de P à Q, tracé au fil de u */
function traitSd80P(c,P,Q,{u=1,coul='#212529',lw=6,lueur=0,tirets=false}={}){ if(u<=0) return; u=Math.min(1,u); const B=[P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u]; c.save(); c.lineCap='round';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw+18; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); }
  if(tirets) c.setLineDash([18,12]); c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); c.setLineDash([]); c.restore(); }
/* LA RÈGLE posée à plat, son bord du bas en y, de x1 à x2 (graduations) */
function regleSd80P(c,x1,x2,y,{z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle='rgba(255,236,153,.85)'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(x1,y-46,x2-x1,46); c.fill(); c.stroke();
  c.strokeStyle='#e67700'; c.lineWidth=2; for(let x=x1+10,i=0;x<x2;x+=10,i++){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-(i%4===3?18:9)); c.stroke(); } c.restore(); }
/* UN CRAYON posé à plat : de x1 à x2 en y */
function crayonSd80P(c,x1,x2,y){ c.save(); c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=2; c.beginPath(); c.rect(x1+30,y-11,x2-x1-30,22); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.beginPath(); c.moveTo(x1+30,y-11); c.lineTo(x1,y); c.lineTo(x1+30,y+11); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x1+10,y-4); c.lineTo(x1,y); c.lineTo(x1+10,y+4); c.closePath(); c.fill(); c.fillStyle='#ffa8a8'; c.fillRect(x2-14,y-11,14,22); c.restore(); }
/* Une étape « 1. je pose » : rond numéroté + texte, à gauche en (x, y) */
function etapeSd80P(c,T,t,n,txt,x,y,coul){ if(T<t) return; const z=Math.min(1.08,zoom(T,t,.35)); c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,34*z,0,7); c.fill(); ecrire(c,String(n),x,y+2,44*z,'#212529'); ecrire(c,txt,x+56,y,58*z,coul,'left'); }

FILMS['tracer-droites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.46, '01-poser':9.85, '02-glisser':9.2, '03-parallele':13.425, '04-question':16.75, '04b-reponse':14.625, '05-question':21.535, '05b-reponse':14.95, '06-appris':8.78, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tracer-droites'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:46px!important;line-height:1.06;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), cl=(T,t,d=1.6)=>T<t||T>t+d?0:.55+.45*Math.sin((T-t)*9), lisse=u=>u*u*(3-2*u), HB='#74c0fc', MR='#ff8787', NOIR='#212529', RGE='#c92a2a';
  const finTitre=m0('Camille')-.08, tLi=m0('lignes'), tMa=m0('machine'), tPl=m0('plan'), tRe=m0('règle'), tEq=m0("l'équerre");
  /* 01 : je pose */
  const aPe=m1('perpendiculaire'), aDr=m1('droite'), aD=m1('d'), aP=m1('P'), aUn=m1('Un'), aPo=m1('pose'), aCo=m1('côté'), aDr2=m1('droite',2);
  /* 02 : je glisse, je trace, je code */
  const bDe=m2('Deux'), bGl=m2('glisser'), bTo=m2('toucher'), bP=m2('P'), bTr=m2('Trois'), bTa=m2('trace'), bCo=m2('code'), bCa=m2('carré');
  /* 03 : la parallèle à 3 cm */
  const cPa=m3('parallèle'), c3=m3('trois'), cTr=m3('trace'), cPe=m3('perpendiculaires'), cMa=m3('marque'), c3b=m3('trois',2), cCm=m3('centimètres',2), cRe=m3('relie'), cMq=m3('marques'), cMe=m3('même');
  /* Q1 */
  const qTr=mq1('tracer'), qPe=mq1('perpendiculaire');
  /* R1 */
  const R1=w=>lettreT('04b-reponse',w), rCo=mr1('côté'), rAn=mr1("l'angle"), rCl=mr1('collé'), rDr=mr1('droite'), eB=R1('B'), eAv=mr1('avant'), eFi=mr1('fin'), eC=R1('C'), eMa=mr1('main'), eTo=mr1('tordue');
  /* Q2 */
  const sD=mq2('d'), sP=mq2('P'), sSt=mq2('stagiaire'), sLi=mq2('ligne'), sRo=mq2('rouge');
  /* R2 */
  const R2=w=>lettreT('05b-reponse',w), gAn=mr2("L'angle"), gDr=mr2('droit'), gMa=mr2('mais'), gCo=mr2('côté'), gP=mr2('P'), gGl=mr2('glisser'), gLo=mr2('loin'), gA=R2('A'), gOu=mr2('oublie'), gCs=mr2('consignes'), gB=R2('B'), gVe=mr2('vérifié'), gEq=mr2("l'équerre");
  const tA1=mA('pose'), tA2=mA('glisser'), tA3=mA('trace'), tA4=mA('code');
  /* LEÇONS 1-2 : plan x −80 → 620, y 40 → 680, carreaux de 40 ; (d) : y = 480 ; P = (400, 320), 4 carreaux au-dessus de (d).
     L'équerre : coin sur (d), grand côté VERTICAL (a = 90), petit côté sur (d) vers la droite (sens −1 → a − 90 = 0°) ; elle glisse de x = 120 à x = 400.
     Perpendiculaire tracée : x = 400 ; direction (0, 1) · (1, 0) = 0. */
  const yD=480, PP=[400,320], xE0=120;
  /* LEÇON 3 : (d) y = 600 ; perpendiculaires x = 40 et x = 440 ; marques à 3 carreaux (120 px) : y = 480 ; la parallèle y = 480 (même écart 120 px partout). */
  const yD3=600, X3=[40,440], y3=yD3-3*40;
  /* Q1 / R1 : (d) et P sans nom (la voix ne les dit pas) */
  /* Q2 / R2 : (d) horizontale, la ligne rouge VERTICALE (perpendiculaire exacte) à 60 px de P */
  const Q2D=480, Q2P=[260,240], Q2X=320;
  const R2D=340, R2P=[240,150], R2X=300;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : poser, glisser, tracer et coder */
      et(c,T,ap+.3,'tracer une perpendiculaire',470,52,54,ORANGE);
      apprisSd80P(c,T,1,-30,170,['je pose l’équerre','sur la droite'],tA1,{taille:56,coul:'#ffd43b'});
      apprisSd80P(c,T,2,-30,370,['je glisse','jusqu’au point'],tA2,{taille:56,coul:'#8ce99a'});
      apprisSd80P(c,T,3,-30,570,['je trace','et je code'],tA3,{taille:56,coul:HB});
      const yd=560, P=[880,300], xe=700+(P[0]-700)*lisse(lu(T,tA2,1.2));
      traitSd80P(c,[630,yd],[1110,yd],{coul:'#f8f9fa',lw:6}); ecrire(c,'(d)',1080,yd+40,40,'#ffa8a8');
      pointRD(c,P[0],P[1],{nom:'P',coul:'#f8f9fa',coulNom:'#ffa8a8',r:13,cote:[-3,0],lueur:cl(T,tA2+1)});
      if(T>=tA3) traitSd80P(c,[P[0],620],[P[0],220],{u:lu(T,tA3,.7),coul:HB,lw:6});
      codeFA(c,[P[0],yd],[P[0],P[1]],[1100,yd],{t:30,u:lu(T,tA4,.6)});
      if(T>=tA1&&T<tA4) equerreFA(c,xe,yd,{a:90,sens:-1,L1:300,L2:170,z:zoom(T,tA1,.3),lueurCoin:cl(T,tA1+.4)}); }
    else if(T>=r2){ /* l'angle est droit, mais la ligne passe à côté de P */
      planSd80P(c,20,30,480,400);
      traitSd80P(c,[40,R2D],[480,R2D],{coul:NOIR}); ecrire(c,'(d)',455,R2D+28,34,RGE);
      traitSd80P(c,[R2X,410],[R2X,50],{coul:'#e03131',lw:6}); codeFA(c,[R2X,R2D],[R2X,R2D-100],[R2X+100,R2D],{t:28});
      pointRD(c,R2P[0],R2P[1],{nom:'P',coul:NOIR,r:12,cote:[-3.2,0],lueur:cl(T,gP,2.2)});
      const xe=R2X+(R2P[0]-R2X)*lisse(lu(T,gGl,1)); equerreFA(c,xe,R2D,{a:90,sens:-1,L1:230,L2:150,z:zoom(T,gAn,.3),lueurCoin:cl(T,gDr,1.8)});
      if(T>=gDr&&T<gGl) marqueFA(c,440,250,true,{s:54,u:lu(T,gDr,.5)});
      if(T>=gCo&&T<gGl){ c.save(); c.strokeStyle='#e67700'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(R2P[0]+16,R2P[1]); c.lineTo(R2X-8,R2P[1]); c.stroke(); c.restore(); et(c,T,gCo,'à côté !',120,230,46,ROSE); }
      if(T>=gLo) traitSd80P(c,[R2P[0],410],[R2P[0],50],{u:lu(T,gLo,.6),coul:'#2b8a3e',lw:6,tirets:true});
      piegeTA(c,T,'A',-54,520,['deux consignes','à respecter'],gA,gOu,gCs+.3,{taille:50});
      piegeTA(c,T,'B',-54,650,['l’angle est bon'],gB,gVe,gEq+.3,{taille:52}); }
    else if(T>=q2){ /* la ligne rouge du stagiaire : angle droit, mais à côté de P */
      planSd80P(c,60,40,440,600);
      traitSd80P(c,[80,Q2D],[480,Q2D],{coul:NOIR}); if(T>=sD) ecrire(c,'(d)',450,Q2D+30,38*Math.min(1.08,zoom(T,sD,.35)),RGE);
      if(T>=sP) pointRD(c,Q2P[0],Q2P[1],{nom:'P',coul:NOIR,r:13,cote:[-1.6,-1.6],z:zoom(T,sP,.3)});
      if(T>=sLi){ traitSd80P(c,[Q2X,600],[Q2X,80],{u:lu(T,sLi,.8),coul:'#e03131',lw:6}); codeFA(c,[Q2X,Q2D],[Q2X,Q2D-100],[Q2X+100,Q2D],{t:30,u:lu(T,sLi+.8,.4)}); }
      camilleSd80P(c,-40,700,.6); }
    else if(T>=r1){ /* d'abord : un côté de l'angle droit bien collé à la droite */
      planSd80P(c,20,30,480,400);
      traitSd80P(c,[40,340],[480,340],{coul:NOIR}); pointRD(c,330,150,{coul:NOIR,r:12});
      equerreFA(c,130,340,{a:90,sens:-1,L1:230,L2:170,lueurCoin:cl(T,rAn,2)});
      if(T>=rCl) traitSd80P(c,[130,340],[300,340],{coul:'#ffd43b',lw:5,lueur:cl(T,rCl,2)});
      et(c,T,rCl,'bien collé !',330,395,44,VERT);
      piegeTA(c,T,'B',-54,520,['coder l’angle :','c’est à la fin'],eB,eAv,eFi+.3,{taille:50});
      piegeTA(c,T,'C',-54,650,['main levée :','jamais !'],eC,eMa,eTo+.3,{taille:50}); }
    else if(T>=q1){ /* que faire en premier ? la droite, le point, les outils posés à côté */
      planSd80P(c,80,30,420,440);
      traitSd80P(c,[100,380],[480,380],{coul:NOIR}); pointRD(c,330,200,{coul:NOIR,r:13});
      equerreFA(c,130,690,{a:0,sens:1,L1:160,L2:120}); regleSd80P(c,230,500,556); crayonSd80P(c,300,490,640);
      camilleSd80P(c,-40,700,.6); }
    else if(T>=l3){ /* la parallèle à 3 cm : deux perpendiculaires, deux marques, la règle */
      planSd80P(c,-80,40,700,640);
      traitSd80P(c,[-60,yD3],[600,yD3],{coul:NOIR}); ecrire(c,'(d)',570,yD3+30,38,RGE);
      for(const [i,x] of X3.entries()){ const t=i?cPe:cTr; traitSd80P(c,[x,yD3+60],[x,yD3-260],{u:lu(T,t,.6),coul:'#495057',lw:4}); codeFA(c,[x,yD3],[x,yD3-100],[x+100,yD3],{t:26,u:lu(T,t+.6,.4)}); }
      for(const [i,x] of X3.entries()){ const t=i?c3b:cMa; if(T>=t){ c.save(); c.strokeStyle='#e03131'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x-18,y3); c.lineTo(x+18,y3); c.stroke(); c.restore(); } }
      for(const x of X3) coteFA(c,x,yD3,x,y3,`3${NBSP}cm`,{dec:-68,taille:36,vis:lu(T,cCm,.35),coul:'#c92a2a'});
      if(T>=cRe&&T<cMe+.5) regleSd80P(c,-40,580,y3,{z:lu(T,cRe,.4)});
      if(T>=cMq) traitSd80P(c,[-60,y3],[600,y3],{u:lu(T,cMq,.8),coul:'#1971c2',lw:6});
      ligneTA(c,T,890,140,[['une parallèle',cPa],['à',c3],[`3${NBSP}cm`,c3,'#ffa8a8']],66,{maxW:440});
      et(c,T,cPe,'2 perpendiculaires',890,300,46,ORANGE);
      et(c,T,cMa,`2 marques à 3${NBSP}cm`,890,420,46,ROSE);
      et(c,T,cMe,`même écart partout${NBSP}!`,890,560,40,VERT,1); }
    else if(T>=l1){ /* LEÇONS 1-2 : je pose, je glisse, je trace et je code */
      planSd80P(c,-80,40,700,640);
      traitSd80P(c,[-60,yD],[600,yD],{u:lu(T,aDr,.7),coul:NOIR}); if(T>=aD) ecrire(c,'(d)',570,yD+30,40*Math.min(1.08,zoom(T,aD,.35)),RGE);
      if(T>=aP) pointRD(c,PP[0],PP[1],{nom:'P',coul:NOIR,r:14,cote:[-3,0],z:zoom(T,aP,.3),lueur:cl(T,bTo,2)});
      const xe=T<l2?xE0:xE0+(PP[0]-xE0)*lisse(lu(T,bGl,1.8)), ye=yD-90*(1-lisse(lu(T,aPo,.9)));
      if(T>=bTa) traitSd80P(c,[PP[0],yD+80],[PP[0],PP[1]-130],{u:lu(T,bTa,.8),coul:'#1971c2',lw:6});
      if(T>=aPo&&T<bCo) equerreFA(c,xe,ye,{a:90,sens:-1,L1:260,L2:180,z:zoom(T,aPo,.3),lueurCoin:T<l2?cl(T,aCo,2.2):0});
      if(T>=aDr2&&T<l2) traitSd80P(c,[xE0,yD],[xE0+180,yD],{coul:'#ffd43b',lw:5,lueur:cl(T,aDr2,1.6)});
      codeFA(c,[PP[0],yD],[PP[0],PP[1]],[PP[0]+100,yD],{t:34,u:lu(T,bCo,.7),lueur:cl(T,bCa,1.6)});
      if(T<l2){ ligneTA(c,T,880,90,[['une perpendiculaire',aPe,HB]],58,{maxW:490}); ligneTA(c,T,880,170,[['à',aD],['(d)',aD,'#ffa8a8'],['par',aP],['P',aP,'#ffa8a8']],58,{maxW:490}); }
      etapeSd80P(c,T,aUn,1,'je pose',740,290,'#ffd43b');
      etapeSd80P(c,T,bDe,2,'je glisse',740,420,'#8ce99a');
      etapeSd80P(c,T,bTr,3,'je trace',740,550,HB);
      if(T>=bCo) ecrire(c,'et je code',796,620,48*Math.min(1.08,zoom(T,bCo,.35)),HB,'left'); }
    else { /* l'accroche : le terrain, Camille et sa machine, le hérisson */
      terrainSd80P(c);
      const xm=400+Math.min(Math.max(0,T-.5),11)*30, ym=480;
      c.fillStyle='#f8f9fa'; c.fillRect(-140,ym-8,xm+140,12); /* la ligne fraîche, derrière la buse */
      const xh=-60+Math.min(Math.max(0,T-1.5),10)*38; for(let x=100;x<xh-60;x+=34) patteSd80P(c,x,700+(Math.round(x/34)%2?6:-6),1.1);
      tableSd80P(c,980,450,220,{plan:lu(T,tPl,.5),regle:lu(T,tRe,.5),equ:lu(T,tEq,.5)});
      const [hx,hy]=machineSd80P(c,xm,ym,.85,T);
      camilleSd80P(c,hx-70,500,.8,{brasD:[[82,-318],[70/.8,(hy-500)/.8]]});
      herissonSd80P(c,xh,712,1.05,T);
      et(c,T,finTitre+.08,'Camille',-10,64,58,BLEU); et(c,T,tLi,'les lignes du terrain',900,60,50,VERT);
      et(c,T,tMa,'la machine à peinture',xm+40,560,48,ORANGE); et(c,T,tPl,'le plan',980,250,50,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph(`Que faire en premier${NBSP}?`,mq1('que'),mq1('fait'),mq1('en'),mq1('premier'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Poser l’équerre le long de la droite','pose'],['Coder l’angle droit','code'],['Tracer à main levée','trace']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('Poser l’équerre',rCo,rCo)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Ce tracé est-il juste${NBSP}?`,mq2('Est-ce'),mq2('Est-ce'),mq2('Est-ce'),mq2('juste'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Oui, il est juste','oui'],['Non, l’angle n’est pas droit','non'],['Non, il ne passe pas par P','non',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('Il ne passe pas par P',gCo,gCo,gCo,gCo,gCo,gP)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+5,`Tracer<br>une perpendiculaire`);
  return { clips,FIN,titre:"Les lignes de la traceuse de terrains",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
