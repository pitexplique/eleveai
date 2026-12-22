/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 106 : « Le robot de la programmeuse de l'hôpital » (micro algo_instruction), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-instructions-paysage.json.
   Daphné, programmeuse, règle un robot qui apporte les repas dans un hôpital ; un enfant en pyjama et sa peluche koala.
   Une instruction = une seule action ; un programme = des instructions lues de haut en bas.
   Q1 : tourner à droite = changer de direction sans quitter sa case → A. Q2 : la 3e instruction (comptée de haut en bas) = dire « Voilà ton repas ! » → B.
   Blocs : blocRSA (margo-dessins-ce2-espace.js). Le robot vu de dessus regarde où pointe son nez jaune. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa106P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa106P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const lerpRa106P=(a,b,f)=>a+(b-a)*f, douxRa106P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const BLEU_BRa106P='#4c6ef5', VIOLET_BRa106P='#ae3ec9', SARC_BRa106P='#0c8599';
/* Le ROBOT de l'hôpital, de face : (x, yBas) le bas des roues, s ; plateau = il porte un plateau-repas devant lui ; haut 390 × s */
function robotRa106P(c,x,yBas,s,{plateau=false,clin=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,-4,110,14,0,0,7); c.fill();
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-88,-78,176,46,16); c.fill(); c.stroke();
  for(const wx of [-56,56]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(wx,-30,28,0,7); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,-30,10,0,7); c.fill(); }
  c.fillStyle='#e7f5ff'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.roundRect(-82,-246,164,170,30); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,-168,34,0,7); c.fill(); c.fillStyle='#e03131'; c.fillRect(-9,-192,18,48); c.fillRect(-24,-177,48,18);
  c.strokeStyle='#868e96'; c.lineWidth=16;
  if(plateau){ for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*80,-216); c.lineTo(sg*104,-170); c.lineTo(sg*70,-128); c.stroke(); }
    c.fillStyle='#f08c00'; c.strokeStyle='#a35200'; c.lineWidth=4; c.beginPath(); c.roundRect(-118,-140,236,20,8); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.beginPath(); c.ellipse(-44,-150,46,13,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f59f00'; c.beginPath(); c.arc(-44,-158,20,Math.PI,0); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(48,-160,20,0,7); c.fill(); c.strokeStyle='#5c3c00'; c.lineWidth=4; c.beginPath(); c.moveTo(48,-178); c.lineTo(52,-190); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(60,-186,9,5,-.4,0,7); c.fill(); }
  else for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*80,-216); c.lineTo(sg*112,-160); c.lineTo(sg*104,-112); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(sg*104,-108,14,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; c.fillRect(-16,-268,32,24);
  c.fillStyle='#e7f5ff'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.roundRect(-92,-372,184,108,34); c.fill(); c.stroke();
  c.fillStyle='#1b2a41'; c.beginPath(); c.roundRect(-74,-358,148,80,24); c.fill();
  for(const ex of [-32,32]){ c.fillStyle='#66d9e8'; c.beginPath(); if(clin>0&&ex>0) c.ellipse(ex,-322,18,3,0,0,7); else c.arc(ex,-322,18,0,7); c.fill(); if(!(clin>0&&ex>0)){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex+6,-328,6,0,7); c.fill(); } }
  c.strokeStyle='#66d9e8'; c.lineWidth=5; c.beginPath(); c.arc(0,-302,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(0,-372); c.lineTo(0,-404); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-410,12,0,7); c.fill();
  c.restore(); }
/* Le ROBOT VU DE DESSUS : (x, y) le centre, r ; ang = où il regarde (0 = vers la droite, π/2 = vers le bas), son nez jaune pointe là ; z = apparition */
function robotDessusRa106P(c,x,y,r,ang,{z=1}={}){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.translate(x,y); c.rotate(ang);
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.arc(4,6,r,0,7); c.fill();
  c.fillStyle='#e7f5ff'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(r*1.32,0); c.lineTo(r*.82,-r*.3); c.lineTo(r*.82,r*.3); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1b2a41'; c.beginPath(); c.roundRect(r*.2,-r*.55,r*.5,r*1.1,r*.2); c.fill();
  for(const sg of [-1,1]){ c.fillStyle='#66d9e8'; c.beginPath(); c.arc(r*.46,sg*r*.27,r*.15,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.beginPath(); c.arc(-r*.25,0,r*.16,0,7); c.fill(); c.restore(); }
/* Une BULLE de parole, pointe vers (px, py), centrée en (x, y) */
function bulleRa106P(c,x,y,txt,taille,px,py,{z=1,coul='#212529'}={}){ if(z<=0) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*1.1, h=taille*1.7, k=Math.min(1.08,z);
  c.translate(x,y); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.12,h/2-4); c.lineTo((px-x)/k,(py-y)/k); c.lineTo(w*.12,h/2-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.45); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-w*.12+3,h/2-8,w*.24-6,8); ecrire(c,txt,0,3,taille,coul); c.restore(); }
/* Le CARRELAGE vu de dessus : cols × rows cases de côté s, coin haut gauche (x, y) ; lueur = la case (i, j) éclairée */
function solRa106P(c,x,y,s,cols,rows,{lueur=null}={}){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+8,y+8,cols*s,rows*s);
  for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){ c.fillStyle=(i+j)%2?'#d0ebff':'#e7f5ff'; c.fillRect(x+i*s,y+j*s,s,s); }
  if(lueur&&lueur[2]>0){ c.fillStyle=`rgba(255,212,59,${.8*Math.min(1,lueur[2])})`; c.fillRect(x+lueur[0]*s+4,y+lueur[1]*s+4,s-8,s-8); }
  c.strokeStyle='#74c0fc'; c.lineWidth=3; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); } for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); } }
/* L'ORDINATEUR PORTABLE ouvert, vu de dos (le couvercle face à nous, l'autocollant « </> ») : (x, y) le bas du couvercle, s */
function portableRa106P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-92,-4,184,16,6); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-84,-118,168,114,10); c.fill(); c.stroke(); c.fillStyle='#7048e8'; c.beginPath(); c.roundRect(-38,-80,76,40,10); c.fill(); ecrire(c,'</>',0,-59,30,'#fff'); c.restore(); }
/* DAPHNÉ, programmeuse : sweat violet, badge au cou, cheveux longs ; assise (ySiege = le dessus du banc), le portable sur les genoux */
function daphneAssiseRa106P(c,x,ySiege,s){ const HA='#7048e8';
  c.save(); c.beginPath(); c.rect(x-200*s,ySiege-700*s,400*s,700*s+6*s); c.clip();
  persoRa106P(c,x,ySiege+205*s,s,{haut:HA,bas:'#1864ab',peau:'#e0ac69',cheveux:'#6b3f1d',coupe:'long',brasG:[[-88,-300],[-44,-232]],brasD:[[88,-300],[44,-232]]}); c.restore();
  c.save(); c.translate(x,ySiege); c.scale(s,s); c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-56,-12,112,40,14); c.fill(); c.beginPath(); c.roundRect(-52,10,40,130,10); c.roundRect(12,10,40,130,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-62,128,54,26,10); c.roundRect(8,128,54,26,10); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(-22,-198); c.lineTo(0,-150); c.lineTo(22,-198); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-14,-150,28,36,5); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.fillRect(-9,-144,18,10);
  c.restore(); portableRa106P(c,x,ySiege-6*s,.82*s); }
/* DAPHNÉ debout, son portable ouvert à la main */
function daphneDeboutRa106P(c,x,yBas,s){ persoRa106P(c,x,yBas,s,{haut:'#7048e8',bas:'#1864ab',peau:'#e0ac69',cheveux:'#6b3f1d',coupe:'long',brasG:[[-86,-292],[-40,-262]],brasD:[[86,-292],[40,-262]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(-22,-398); c.lineTo(0,-350); c.lineTo(22,-398); c.stroke(); c.restore();
  portableRa106P(c,x,yBas-250*s,.7*s); }
/* L'ENFANT en pyjama rayé qui serre sa peluche KOALA (grandes oreilles rondes, gros nez noir) */
function enfantRa106P(c,x,yBas,s){ persoRa106P(c,x,yBas,s,{haut:'#74c0fc',bas:'#74c0fc',peau:'#8d5524',cheveux:'#1a1008',bottes:'#f783ac',brasG:[[-70,-300],[-20,-282]],brasD:[[70,-300],[22,-282]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=7; for(const yy of [-380,-340,-300,-250,-200,-150,-100,-60]){ c.beginPath(); c.moveTo(-52,yy); c.lineTo(52,yy); c.stroke(); }
  const G='#868e96', GF='#495057'; c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=3; c.beginPath(); c.ellipse(0,-262,44,52,0,0,7); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle=G; c.beginPath(); c.arc(sg*40,-350,26,0,7); c.fill(); c.stroke(); c.fillStyle='#f1f3f5'; c.beginPath(); c.arc(sg*40,-350,14,0,7); c.fill(); }
  c.fillStyle=G; c.beginPath(); c.arc(0,-326,40,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-318,12,17,0,0,7); c.fill(); c.beginPath(); c.arc(-17,-336,5,0,7); c.arc(17,-336,5,0,7); c.fill();
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(-24,-282,15,0,7); c.arc(24,-282,15,0,7); c.fill(); c.restore(); }
/* Le COULOIR de l'hôpital : murs peints de couleurs vives, portes des chambres (une étoile, un cœur, une lune), sol brillant, banc */
function couloirRa106P(c){ c.fillStyle='#fff3bf'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffd8a8'; c.fillRect(-140,430,1340,60);
  for(const [x,y,r,co] of [[40,140,60,'#ffa8a8'],[300,90,40,'#a5d8ff'],[1000,120,70,'#b2f2bb'],[760,70,36,'#d0bfff']]){ c.fillStyle=co; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  for(const [x,co,sy] of [[180,'#4dabf7',0],[700,'#69db7c',1],[1060,'#ff922b',2]]){ c.fillStyle='#868e96'; c.fillRect(x-84,196,168,300); c.fillStyle=co; c.fillRect(x-76,204,152,292); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(x,270,40,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath();
    if(sy===0) for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, r=k%2?11:26; c.lineTo(x+Math.cos(a)*r,272+Math.sin(a)*r); } else if(sy===1){ c.moveTo(x,290); c.bezierCurveTo(x-34,266,x-20,240,x,256); c.bezierCurveTo(x+20,240,x+34,266,x,290); } else { c.arc(x,270,24,0,7); c.fill(); c.fillStyle=co; c.beginPath(); c.arc(x+12,262,22,0,7); }
    c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x+52,370,9,0,7); c.fill(); }
  c.fillStyle='#e9ecef'; c.fillRect(-140,496,1340,300); c.strokeStyle='#ced4da'; c.lineWidth=3; for(let x=-140;x<1200;x+=120){ c.beginPath(); c.moveTo(x,496); c.lineTo(x-60,800); c.stroke(); } c.beginPath(); c.moveTo(-140,600); c.lineTo(1200,600); c.stroke();
  c.fillStyle='#8c6239'; c.strokeStyle='#5c3612'; c.lineWidth=4; c.beginPath(); c.roundRect(-40,520,250,26,8); c.fill(); c.stroke(); c.fillRect(-20,546,20,130); c.fillRect(170,546,20,130); }

FILMS['instructions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.33, '01-instruction':14.3, '02-ordre':9.675, '03-flou':9.695, '04-question':16.17, '04b-reponse':12.67, '05-question':23.01, '05b-reponse':13.825, '06-appris':11.295, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['instructions'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#titre{font-size:52px!important;white-space:nowrap;}'; document.head.append(s2); } /* le titre est long : il tient sur une ligne */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Daphné')-.08, tPr=m0('programme'), tHo=m0('hôpital'), tAp=m0('apporte'), tBj=m0('bonjour'), tDe=m0('devine'), tTo=m0('tout');
  const aIn=m1('instruction'), aAc=m1('action'), aAv=m1("d'une"), aTo=m1('Tourner'), aDi=m1('Dire'), aRo=m1('robot'), aRi=m1('rien');
  const bMi=m2('Mises'), bPr=m2('programme'), bHa=m2('haut'), bOr=m2("l'ordre"), bSa=m2('sauter');
  const cVa=m3('va'), cBo=m3('bouge'), cOu=m3('Où'), cBn=m3('bonne');
  const dCh=mq1('change'), dSa=mq1('sans');
  const rPi=mr1('pivote'), rPl=mr1('place'), rB=lettreT('04b-reponse','B'), rQu=mr1('quitte'), rCa=mr1('case'), rC=lettreT('04b-reponse','C'), rPa=mr1('parle'), rTo=mr1('tourne');
  const eAv=mq2('quatre'), eTo=mq2('Tourner'), eDi=mq2('Dire'), ePo=mq2('Poser'), eTr=mq2('troisième');
  const gUn=mr2('un'), gDe=mr2('deux'), gTr=mr2('trois'), gDi=mr2('dit'), gA=lettreT('05b-reponse','A'), gDx=mr2('deuxième'), gC=lettreT('05b-reponse','C'), gQu=mr2('quatrième'), gDr=mr2('dernière');
  const tA1=mA('Une'), tA2=mA('Un'), tA3=mA('Et');
  const rep1=mr1('Tourner')-.12, rep2=mr2('Je')-.12;
  /* les blocs de la leçon : à gauche, x = −20, largeur 480 ; le sol du robot à droite, 4 × 2 cases de 120 */
  const BX=-20, BW=480, BH=84, S0=[600,250,120];
  const BL=[['avancer de 1 case',BLEU_BRa106P],['tourner à droite',BLEU_BRa106P],[`dire «${NBSP}Bonjour${NBSP}!${NBSP}»`,VIOLET_BRa106P]];
  /* le robot de la leçon : case (0, 0) regardant à droite ; avance d'une case, tourne à droite (vers le bas), dit bonjour ; t = [avancer, tourner, dire] */
  const robotLecon=(c,T,[tv,tt,td])=>{ const [x,y,s]=S0; solRa106P(c,x,y,s,4,2); const f=douxRa106P((T-tv)/.6), g=douxRa106P((T-tt)/.5);
    const X=x+s*(.5+f), Y=y+s*.5; robotDessusRa106P(c,X,Y,40,g*Math.PI/2); if(T>=td) bulleRa106P(c,X+130,Y-120,`Bonjour${NBSP}!`,44,X+30,Y-40,{z:zoom(T,td,.35)}); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'comprendre une instruction',520,62,62,ORANGE);
      apprisRa106P(c,T,1,-30,180,['une instruction :','une action précise'],tA1,{taille:58,coul:'#74c0fc'});
      apprisRa106P(c,T,2,-30,380,['un programme :','des instructions dans l’ordre'],tA2,{taille:58,coul:'#ffd43b'});
      apprisRa106P(c,T,3,-30,580,['je lis de haut en bas'],tA3,{taille:58});
      if(T>=tA3+.3) robotRa106P(c,960,705,.62*Math.min(1,zoom(T,tA3+.3,.35))); }
    else if(T>=rep2){ /* la flèche descend, un, deux, trois : la 3e instruction */
      const E=[['avancer de 4 cases',BLEU_BRa106P],['tourner à gauche',BLEU_BRa106P],[`dire «${NBSP}Voilà ton repas${NBSP}!${NBSP}»`,VIOLET_BRa106P],['poser le plateau',SARC_BRa106P]], tN=[gUn,gDe,gTr];
      E.forEach(([s,co],i)=>{ blocRSA(c,0,170+i*90,500,80,s,{coul:co,taille:32,enCours:(i===2&&T>=gTr)||(i<2&&T>=tN[i]&&T<tN[i]+.45)?1:0}); if(T>=tN[i]){ const z=Math.min(1.08,zoom(T,tN[i],.35)); c.fillStyle='#f5a50a'; c.beginPath(); c.arc(-58,210+i*90,26*z,0,7); c.fill(); ecrire(c,String(i+1),-58,212+i*90,34*z,'#212529'); } });
      if(T<gA) et(c,T,gDi,`«${NBSP}Voilà ton repas${NBSP}!${NBSP}»`,215,75,52,VERT,1);
      else et(c,T,gA,'de haut en bas',215,75,52,VERT);
      piegeTA(c,T,'A',-54,580,['la 2e'],gA,gDx,gDx+.6,{taille:50}); piegeTA(c,T,'C',-54,670,['la 4e, la dernière'],gC,gQu,gDr+.5,{taille:50}); }
    else if(T>=q2){ /* le programme du repas, en quatre blocs */
      const E=[['avancer de 4 cases',BLEU_BRa106P,eAv],['tourner à gauche',BLEU_BRa106P,eTo],[`dire «${NBSP}Voilà ton repas${NBSP}!${NBSP}»`,VIOLET_BRa106P,eDi],['poser le plateau',SARC_BRa106P,ePo]];
      E.forEach(([s,co,t],i)=>blocRSA(c,0,170+i*90,500,80,s,{coul:co,taille:32,z:z3(T,t)}));
      robotRa106P(c,420,712,.36,{plateau:true});
      et(c,T,eTr,`la 3e instruction${NBSP}?`,215,75,56,ORANGE); }
    else if(T>=rep1){ /* le robot pivote sur sa case */
      const g=douxRa106P((T-rPi)/.8); solRa106P(c,65,190,100,3,3,{lueur:[1,1,T>=rPl?1:0]}); robotDessusRa106P(c,215,340,38,g*Math.PI/2);
      if(T>=rPi&&T<rPi+1.2){ c.strokeStyle=J; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.arc(215,340,72,-.3,g*Math.PI/2+.2); c.stroke(); }
      et(c,T,rep1+.12,'il pivote sur place',215,80,56,VERT,1);
      piegeTA(c,T,'B',-54,570,['il quitte sa case'],rB,rQu,rCa+.4,{taille:50}); piegeTA(c,T,'C',-54,665,['il parle seulement'],rC,rPa,rTo+.4,{taille:50}); }
    else if(T>=q1){ /* le robot, de dessus, au milieu de 3 × 3 cases */
      solRa106P(c,65,190,100,3,3); robotDessusRa106P(c,215,340,38,0); daphneDeboutRa106P(c,452,690,.4);
      et(c,T,dCh,'changer de direction',215,52,50,ORANGE); et(c,T,dSa,`sans quitter sa case${NBSP}?`,215,142,50,ORANGE); }
    else if(T>=l3){ /* une instruction floue : le robot ne bouge pas */
      blocRSA(c,BX,300,BW,BH,'va là-bas',{coul:BLEU_BRa106P,taille:40,z:z3(T,cVa)}); const [x,y,s]=S0; solRa106P(c,x,y,s,4,2); robotDessusRa106P(c,x+s*.5,y+s*.5,40,0);
      if(T>=cBo) bulleRa106P(c,x+s*.5+120,y-30,'?',64,x+s*.5+20,y+s*.5-40,{z:zoom(T,cBo,.35),coul:'#e03131'});
      if(T<cOu) et(c,T,cBo,`il ne bouge pas${NBSP}!`,520,70,58,RG); else if(T<cBn) et(c,T,cOu,`où ça, là-bas${NBSP}?`,520,70,58,ORANGE); else et(c,T,cBn,'une bonne instruction est précise',520,70,58,VERT,1); }
    else if(T>=l2){ /* les blocs s'emboîtent : un programme, lu de haut en bas */
      const f=douxRa106P((T-bMi)/1), yb=i=>lerpRa106P(210+i*112,250+i*(BH+2),f); const tx=[bOr,bOr+.7,bOr+1.4];
      BL.forEach(([s,co],i)=>blocRSA(c,BX,yb(i),BW,BH,s,{coul:co,taille:40,enCours:T>=tx[i]&&T<tx[i]+.7?1:0}));
      if(T>=bHa&&T<bOr){ const u=douxRa106P((T-bHa)/.5), yF=lerpRa106P(yb(0),yb(2)+BH,u); c.fillStyle=J; c.beginPath(); c.moveTo(-40,yF); c.lineTo(-62,yF-18); c.lineTo(-62,yF+18); c.closePath(); c.fill(); c.strokeStyle=J; c.lineWidth=7; c.beginPath(); c.moveTo(-52,yb(0)); c.lineTo(-52,yF); c.stroke(); }
      robotLecon(c,T,tx);
      if(T<bHa) et(c,T,bPr,'un programme',520,70,60,ROSE); else if(T<bSa) et(c,T,bHa,'de haut en bas, dans l’ordre',520,70,58,BLEU); else et(c,T,bSa,'sans en sauter une seule',520,70,58,VERT); }
    else if(T>=l1){ /* trois instructions : le robot fait chaque action */
      const tb=[aAv,aTo,aDi]; BL.forEach(([s,co],i)=>blocRSA(c,BX,210+i*112,BW,BH,s,{coul:co,taille:40,z:z3(T,tb[i]),enCours:T>=tb[i]&&T<tb[i]+1.2?1:0}));
      robotLecon(c,T,tb);
      if(T<aAc) et(c,T,aIn,'une instruction',520,70,60,ROSE); else if(T<aRo) et(c,T,aAc,'une seule action',520,70,60,BLEU); else et(c,T,aRo,'exactement ça, et rien d’autre',520,70,58,VERT); }
    else { /* l'accroche : le couloir de l'hôpital */
      couloirRa106P(c); daphneAssiseRa106P(c,85,520,.72); enfantRa106P(c,880,690,.62); robotRa106P(c,520,690,.78,{plateau:T>=tAp,clin:T>=tBj&&T<tBj+.6?1:0});
      if(T>=tBj&&T<tBj+2.6) bulleRa106P(c,700,250,`Bonjour${NBSP}!`,44,585,405,{z:zoom(T,tBj,.35)});
      et(c,T,finTitre+.08,'Daphné',85,650,52,BLEU);
      if(T<tHo) et(c,T,tPr,'elle programme un robot',520,62,56,VERT); else if(T<tAp) et(c,T,tHo,'dans un hôpital',520,62,56,ORANGE); else if(T<tDe) et(c,T,tAp,'il apporte les repas',520,62,56,BLEU); else if(T<tTo) et(c,T,tDe,`il ne devine rien${NBSP}!`,520,62,56,RG); else et(c,T,tTo,`il faut tout lui dire${NBSP}!`,520,62,56,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Quelle instruction',mq1('Quelle'),mq1('instruction')),ph(`change sa direction${NBSP}?`,dCh,mq1('sa'),mq1('direction'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Tourner à droite','tourner'],['Avancer de 3\u00a0cases','trois'],[`Dire${NBSP}«${NBSP}Bonjour${NBSP}!${NBSP}»`,'bonjour']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('il pivote sur place',rPi-.3,rPi,mr1('sur'),rPl)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph(`Quelle est la 3e${NBSP}instruction${NBSP}?`,mq2('Quelle'),mq2('est'),mq2('la'),eTr)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Tourner\u00a0à\u00a0gauche','tourner',2],[`Dire «${NBSP}Voilà ton${NBSP}repas${NBSP}!${NBSP}»`,'repas',2],['Poser le plateau','plateau',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('la 3e instruction',gTr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bOr+.8,'Comprendre<br>une instruction');
  return { clips,FIN,titre:"Le robot de la programmeuse de l'hôpital",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
