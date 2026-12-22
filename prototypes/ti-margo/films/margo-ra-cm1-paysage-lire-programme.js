/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 109 : « Les dinosaures de la technicienne en robotique » (micro algo_programme), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-lire-programme-paysage.json.
   Louna, technicienne en robotique (salopette bleue, tournevis, tablette), assise sur la patte d'un grand tricératops mécanique (rivets, trappe vissée) dans une fausse jungle.
   Le bloc « quand le drapeau vert est cliqué » lance le programme ; les blocs s'exécutent de haut en bas ; pour corriger, on change un seul bloc (fermer → ouvrir les yeux).
   Q1 : le bloc du drapeau vert → A. Q2 : juste après « jouer le son », le bloc du dessous : dire « J'ai faim ! » → C.
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa109P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa109P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteRa109P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSRa109P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXRa109P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVRa109P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineRa109P(i) */
const mineRa109P=i=>({haut:HAUTSRa109P[(i*3)%7],peau:PEAUXRa109P[(i*2)%5],cheveux:CHEVRa109P[(i*4+1)%5]});
const lerpRa109P=(a,b,f)=>a+(b-a)*f, douxRa109P=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const VERT_BRa109P='#2f9e44', BLBRa109P='#4c6ef5', VIBRa109P='#ae3ec9', SONRa109P='#d6336c', ROUGE_BRa109P='#e03131';
/* Le petit DRAPEAU VERT (icône) : (x, y) le pied du mât, h la hauteur */
function drapeauRa109P(c,x,y,h,{coul='#40c057'}={}){ c.save(); c.strokeStyle='#fff'; c.lineWidth=Math.max(3,h*.08); c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#1b5e20'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y-h); c.quadraticCurveTo(x+h*.3,y-h*1.08,x+h*.62,y-h*.92); c.lineTo(x+h*.62,y-h*.52); c.quadraticCurveTo(x+h*.3,y-h*.68,x,y-h*.58); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le BLOC DÉCLENCHEUR « quand [drapeau] est cliqué », en chapeau (bosse arrondie en haut) : (x, y) le coin haut gauche du corps, w, h ; enCours = lueur ; z = apparition */
function blocDrapeauRa109P(c,x,y,w,h,{enCours=0,z=1,taille=null}={}){ if(z<=0) return; const k=Math.min(1.06,z), t=taille||Math.round(h*.44); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(enCours>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,enCours)})`; c.beginPath(); c.roundRect(-12,-34,w+24,h+46,20); c.fill(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(4,6,w,h,12); c.fill();
  c.fillStyle=VERT_BRa109P; c.beginPath(); c.moveTo(0,12); c.quadraticCurveTo(0,0,12,0); c.quadraticCurveTo(w*.18,-30,w*.4,0); c.lineTo(w-12,0); c.quadraticCurveTo(w,0,w,12); c.lineTo(w,h-12); c.quadraticCurveTo(w,h,w-12,h); c.lineTo(12,h); c.quadraticCurveTo(0,h,0,h-12); c.closePath(); c.fill();
  c.font=`800 ${t}px "Segoe UI"`; const w1=c.measureText('quand').width; ecrire(c,'quand',22,h/2+2,t,'#fff','left'); drapeauRa109P(c,22+w1+18,h/2+t*.55,t*1.1,{coul:'#b2f2bb'}); ecrire(c,'est cliqué',22+w1+18+t*.8,h/2+2,t,'#fff','left');
  c.restore(); }
/* Le TRICÉRATOPS MÉCANIQUE, de profil, tourné vers la droite : (x, yBas), s ; tete = la tête levée (0 → 1) ; yeux = 1 ouverts, 0 fermés ; pas = phase de marche ; dort = « Zzz » */
function triRa109P(c,x,yBas,s,{tete=0,yeux=1,pas=0,dort=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const V='#7d8f69', VF='#3d4a2e', CU='#c0794a', BO='#ced4da';
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=5; c.beginPath(); c.moveTo(-190,-190); c.quadraticCurveTo(-280,-150,-330,-96); c.lineTo(-180,-130); c.closePath(); c.fill(); c.stroke();
  const jam=(lx,ph)=>{ const d=Math.sin(pas*Math.PI*2+ph)*16; c.fillStyle=V; c.beginPath(); c.roundRect(lx-26+d*.3,-110,52,104,18); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; for(const tx of [-16,0,16]){ c.beginPath(); c.arc(lx+tx+d*.3,-6,7,Math.PI,0); c.fill(); } };
  jam(-150,0); jam(70,Math.PI);
  c.fillStyle=V; c.beginPath(); c.ellipse(-50,-160,180,96,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#6a7a58'; c.beginPath(); c.roundRect(-110,-200,120,74,10); c.fill(); c.stroke(); c.fillStyle=BO; for(const [a,b] of [[-100,-190],[0,-190],[-100,-136],[0,-136]]){ c.beginPath(); c.arc(a,b,6,0,7); c.fill(); }
  c.fillStyle=BO; for(let k=0;k<7;k++){ const a=Math.PI*(1.1+k*.12); c.beginPath(); c.arc(-50+Math.cos(a)*168,-160+Math.sin(a)*86,6,0,7); c.fill(); }
  jam(-100,Math.PI); jam(120,0);
  c.save(); c.translate(110,-190); c.rotate(-.4*tete);
  c.fillStyle=CU; c.strokeStyle='#7c4a1c'; c.lineWidth=5; c.beginPath(); c.arc(10,-30,96,Math.PI*.95,Math.PI*1.95); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e8a26a'; for(let k=0;k<6;k++){ const a=Math.PI*(1.05+k*.17); c.beginPath(); c.arc(10+Math.cos(a)*80,-30+Math.sin(a)*80,9,0,7); c.fill(); }
  c.fillStyle=V; c.strokeStyle=VF; c.beginPath(); c.moveTo(-30,20); c.quadraticCurveTo(-20,-60,60,-62); c.quadraticCurveTo(150,-56,190,10); c.quadraticCurveTo(160,40,120,38); c.quadraticCurveTo(40,60,-30,20); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=4; for(const [bx,by,ex,ey] of [[60,-56,140,-150],[100,-54,170,-136]]){ c.beginPath(); c.moveTo(bx-12,by); c.lineTo(ex,ey); c.lineTo(bx+12,by+4); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(150,-20); c.lineTo(178,-62); c.lineTo(168,-12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(170,4); c.quadraticCurveTo(204,12,190,30); c.quadraticCurveTo(176,26,168,16); c.closePath(); c.fill();
  if(yeux>.5){ c.fillStyle='#fff'; c.beginPath(); c.arc(80,-20,17,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(86,-20,8,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(88,-23,3,0,7); c.fill(); }
  else { c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.arc(80,-22,14,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.moveTo(110,22); c.quadraticCurveTo(140,30,166,20); c.stroke(); c.restore();
  if(dort>0){ c.globalAlpha=Math.min(1,dort); for(let k=0;k<3;k++){ const u=((T*.6+k/3)%1); ecrire(c,'z',230+u*60+k*10,-300-u*90,40+k*10,'#e7f5ff'); } c.globalAlpha=1; }
  c.restore(); }
/* Un ROCHER dans la jungle */
function rocherRa109P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-90,0); c.quadraticCurveTo(-100,-90,-20,-110); c.quadraticCurveTo(70,-120,90,-40); c.lineTo(96,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-30,-80,26,12,-.4,0,7); c.fill(); c.restore(); }
/* LOUNA assise (ySiege = le dessus du siège) : chemise orange, salopette bleue, tournevis à la main gauche, tablette dans la droite */
function lounaRa109P(c,x,ySiege,s){ c.save(); c.beginPath(); c.rect(x-220*s,ySiege-700*s,440*s,700*s+6*s); c.clip();
  persoRa109P(c,x,ySiege+205*s,s,{haut:'#f08c00',tablier:'#1864ab',bas:'#1864ab',peau:'#5c3a1e',cheveux:'#1a1008',coupe:'chignon',brasG:[[-92,-290],[-112,-238]],brasD:[[86,-300],[60,-250]]}); c.restore();
  c.save(); c.translate(x,ySiege); c.scale(s,s); c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-56,-12,112,40,14); c.fill(); c.beginPath(); c.roundRect(-52,10,40,120,10); c.roundRect(12,10,40,120,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-62,118,54,26,10); c.roundRect(8,118,54,26,10); c.fill();
  c.save(); c.translate(-112,-238); c.rotate(-.5); c.fillStyle='#fa5252'; c.beginPath(); c.roundRect(-10,-8,34,16,6); c.fill(); c.fillStyle='#adb5bd'; c.fillRect(24,-3,40,6); c.restore();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(30,-290,90,64,8); c.fill(); c.fillStyle='#74c0fc'; c.fillRect(38,-282,74,48); c.fillStyle='#40c057'; c.fillRect(46,-274,30,10); c.fillStyle='#4c6ef5'; c.fillRect(46,-260,44,10); c.restore(); }
/* La FAUSSE JUNGLE : grandes feuilles, palmiers, une barrière de visite */
function jungleRa109P(c){ c.fillStyle='#d3f9d8'; c.fillRect(-140,-60,1340,860); c.fillStyle='#b2f2bb'; for(const [x,y,r] of [[0,250,170],[360,180,140],[1100,220,180]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  for(const x of [-60,1060]){ c.fillStyle='#8c6239'; c.fillRect(x-14,150,28,460); c.fillStyle='#2f9e44'; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.save(); c.translate(x,150); c.rotate(a); c.beginPath(); c.ellipse(70,0,80,20,0,0,7); c.fill(); c.restore(); } }
  c.fillStyle='#a9e34b'; c.fillRect(-140,610,1340,190); c.fillStyle='#37b24d'; for(let x=-120;x<1200;x+=70){ c.beginPath(); c.ellipse(x,612,34,14,0,Math.PI,0); c.fill(); }
  c.strokeStyle='#8c6239'; c.lineWidth=10; c.beginPath(); c.moveTo(-140,690); c.lineTo(1200,690); c.stroke(); for(let x=-120;x<1200;x+=120){ c.beginPath(); c.moveTo(x,650); c.lineTo(x,740); c.stroke(); } }

FILMS['lire-programme']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.165, '01-declencheur':10.175, '02-ordre':13.325, '03-corriger':10.315, '04-question':14.72, '04b-reponse':12.35, '05-question':21.61, '05b-reponse':13.715, '06-appris':10.195, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['lire-programme'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:92px;} #carte .q{font-size:44px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#titre{font-size:48px!important;white-space:nowrap;}'; document.head.append(s2); } /* le titre est long : il tient sur une ligne */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0('Louna')-.08, tMe=m0('mécaniques'), tBo=m0('bougent'), tPe=m0('peur'), tPr=m0('programme');
  const aBl=m1('bloc'), aQu=m1('quand'), aCl=m1('cliqué'), aLa=m1('lance'), aSa=m1('Sans');
  const bHa=m2('haut'), bLe=m2('lève'), bFe=m2('ferme'), bDx=m2('dix'), bAi=m2('Aïe');
  const cRe=m3('relit'), cCh=m3('change'), cRl=m3('relance'), cVo=m3('Voilà');
  const dLa=mq1('lance'), dA=lettreT('04-question','A'), dB=lettreT('04-question','B'), dC=lettreT('04-question','C'), dDx=mq1('dix'), dGr=mq1('grrr');
  const rDr=mr1('drapeau'), rCl=mr1('clique'), rDe=mr1('démarre'), rAv=mr1('Avancer'), rJo=mr1('jouer'), rAc=mr1('actions'), rLa=mr1('lancé');
  const eDr=mq2('Drapeau'), eLe=mq2('Lever'), eJo=mq2('Jouer'), eDi=mq2('Dire'), eJu=mq2('juste');
  const gDs=mr2('dessous'), gDi=mr2('dit'), gLe=mr2('Lever'), gAv=mr2('avant'), gEt=mr2('Et'), gRe=mr2('reste'), gBl=mr2('bloc',2);
  const tA1=mA('Le'), tA2=mA('Les'), tA3=mA('Et');
  const rep1=mr1('Le')-.12, rep2=mr2('Je')-.12;
  /* la leçon : les blocs à gauche (x = −60, w = 560), le tricératops à droite */
  const BX=-60, BW=560, BH=78, YP=i=>190+i*(BH+2);
  /* le doigt qui clique : une main (index vers le bas), bout de l'index en (x, y) */
  const doigt=(c,x,y)=>{ c.save(); c.translate(x,y); c.fillStyle='#e0ac69'; c.strokeStyle='#8d5524'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-120,64,60,20); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-12,-76,22,76,11); c.fill(); c.stroke(); c.restore(); };
  const flash=(c,T,t,x,y)=>{ if(T>=t&&T<t+.6){ const u=(T-t)/.6; c.strokeStyle=`rgba(255,212,59,${1-u})`; c.lineWidth=8; c.beginPath(); c.arc(x,y,30+u*60,0,7); c.stroke(); } };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'lire un programme',520,62,62,ORANGE);
      apprisRa109P(c,T,1,-30,200,['le drapeau vert lance le programme'],tA1,{taille:58,coul:'#8ce99a'});
      apprisRa109P(c,T,2,-30,360,['les blocs : de haut en bas'],tA2,{taille:58,coul:'#74c0fc'});
      apprisRa109P(c,T,3,-30,520,['pour corriger : un bloc à la fois'],tA3,{taille:58,coul:'#ffd43b'});
      if(T>=tA3+.4) triRa109P(c,960,705,.42*Math.min(1,zoom(T,tA3+.4,.35)),{}); }
    else if(T>=rep2){ /* juste en dessous du son : il dit « J'ai faim ! » */
      const L=[['lever la tête',BLBRa109P],[`jouer le son «${NBSP}Grrr${NBSP}!${NBSP}»`,SONRa109P],[`dire «${NBSP}J’ai faim${NBSP}!${NBSP}»`,VIBRa109P]];
      blocDrapeauRa109P(c,-40,170,520,84,{taille:36}); L.forEach(([s,co],i)=>blocRSA(c,-40,256+i*82,520,78,s,{coul:co,taille:36,enCours:(i===1&&T<gDs+.4)||(i===2&&T>=gDs)?1:0}));
      if(T>=gDs){ const u=douxRa109P((T-gDs)/.5), yF=lerpRa109P(256+82+39,256+164+39,u); c.fillStyle=J; c.beginPath(); c.moveTo(-50,yF); c.lineTo(-72,yF-18); c.lineTo(-72,yF+18); c.closePath(); c.fill(); }
      if(T<gDi) et(c,T,gDs,'juste en dessous',215,80,56,VERT); else et(c,T,gDi,`«${NBSP}J’ai faim${NBSP}!${NBSP}»`,215,80,56,VERT,1);
      piegeTA(c,T,'A',-54,590,['le bloc d’avant'],gLe,gLe+.3,gAv+.3,{taille:50}); piegeTA(c,T,'B',-54,675,['il reste un bloc'],gEt,gRe,gBl+.3,{taille:50}); }
    else if(T>=q2){ /* le programme : juste après le son ? */
      blocDrapeauRa109P(c,-40,170,520,84,{taille:36,z:z3(T,eDr)});
      [['lever la tête',BLBRa109P,eLe],[`jouer le son «${NBSP}Grrr${NBSP}!${NBSP}»`,SONRa109P,eJo],[`dire «${NBSP}J’ai faim${NBSP}!${NBSP}»`,VIBRa109P,eDi]].forEach(([s,co,t],i)=>blocRSA(c,-40,256+i*82,520,78,s,{coul:co,taille:36,z:z3(T,t)}));
      triRa109P(c,360,708,.32,{}); if(T>=eJu) et(c,T,eJu,`juste après le son${NBSP}?`,215,80,54,ORANGE); }
    else if(T>=rep1){ /* le drapeau : on clique, tout démarre */
      blocDrapeauRa109P(c,-20,170,500,90,{taille:38,enCours:T>=rDr?1:0}); if(T>=rCl-.3&&T<rCl+.8) doigt(c,150,232); flash(c,T,rCl,150,232);
      triRa109P(c,250,520,.42,{yeux:T>=rCl?1:0,tete:T>=rDe?1:0,dort:T<rCl?1:0,T});
      if(T<rDe) et(c,T,rDr,'le drapeau vert',215,70,56,VERT,1); else et(c,T,rDe,`tout démarre${NBSP}!`,215,70,56,VERT,1);
      piegeTA(c,T,'B',-54,590,['avancer : une action, pas un départ'],rAv,rAv+.2,rAc+.3,{taille:48,maxW:520}); piegeTA(c,T,'C',-54,675,['un son : une action, pas un départ'],rJo,rJo+.2,rAc+.5,{taille:48,maxW:520}); }
    else if(T>=q1){ /* trois blocs séparés : lequel lance le programme ? */
      blocDrapeauRa109P(c,-20,215,500,90,{taille:38,z:z3(T,dA)}); blocRSA(c,40,348,440,80,'avancer de 10 pas',{taille:38,z:z3(T,dDx)}); blocRSA(c,-20,462,500,80,`jouer le son «${NBSP}Grrr${NBSP}!${NBSP}»`,{coul:SONRa109P,taille:38,z:z3(T,dGr)});
      persoRa109P(c,440,714,.3,{haut:'#f08c00',tablier:'#1864ab',bas:'#1864ab',peau:'#5c3a1e',cheveux:'#1a1008',coupe:'chignon'});
      et(c,T,dLa,'quel bloc lance',215,52,48,ORANGE); et(c,T,dLa+.5,`le programme${NBSP}?`,215,140,48,ORANGE); }
    else if(T>=l3){ /* je change un seul bloc, je relance : il voit où il marche */
      blocDrapeauRa109P(c,BX,YP(0)-10,BW,BH+10,{taille:36,enCours:T>=cRl&&T<cRl+.8?1:0});
      blocRSA(c,BX,YP(1),BW,BH,'lever la tête',{taille:38}); const sw=T>=cCh+.6;
      blocRSA(c,BX,YP(2),BW,BH,sw?'ouvrir les yeux':'fermer les yeux',{taille:38,barre:!sw&&T>=cCh?(T-cCh)/.4:0,enCours:sw&&T<cCh+1.6?1:0}); blocRSA(c,BX,YP(3),BW,BH,'avancer de 10 pas',{taille:38});
      if(T>=cRe&&T<cCh){ const u=((T-cRe)/1.6)%1, yF=YP(0)+u*4*(BH+2); c.fillStyle=J; c.beginPath(); c.moveTo(-70,yF); c.lineTo(-92,yF-16); c.lineTo(-92,yF+16); c.closePath(); c.fill(); }
      if(T>=cRl-.3&&T<cRl+.8) doigt(c,150,YP(0)+30); flash(c,T,cRl,150,YP(0)+30);
      const w=T>=cVo?douxRa109P((T-cVo)/1.2):0; rocherRa109P(c,1080,690,1); triRa109P(c,lerpRa109P(700,820,w),690,.62,{tete:1,yeux:1,pas:w*2});
      if(T<cCh) et(c,T,cRe,'je relis chaque bloc',520,70,58,BLEU); else if(T<cRl) et(c,T,cCh,'j’en change un seul',520,70,58,ORANGE); else if(T<cVo) et(c,T,cRl,'je relance',520,70,58,VERT); else if(T<q1-.05) et(c,T,cVo,`il voit où il marche${NBSP}!`,520,70,58,VERT,1); }
    else if(T>=l2){ /* de haut en bas, un par un : il lève la tête, ferme les yeux, avance… aïe ! */
      blocDrapeauRa109P(c,BX,YP(0)-10,BW,BH+10,{taille:36});
      [['lever la tête',bLe],['fermer les yeux',bFe],['avancer de 10 pas',bDx]].forEach(([s,t],i)=>blocRSA(c,BX,YP(i+1),BW,BH,s,{taille:38,z:z3(T,t),enCours:T>=t&&T<t+1.6?1:0}));
      if(T>=bHa&&T<bLe){ const u=douxRa109P((T-bHa)/1), yF=lerpRa109P(YP(0),YP(3)+BH,u); c.fillStyle=J; c.beginPath(); c.moveTo(-70,yF); c.lineTo(-92,yF-16); c.lineTo(-92,yF+16); c.closePath(); c.fill(); }
      const w=T>=bDx?douxRa109P((T-bDx)/1.3):0, choc=T>=bAi&&T<bAi+.5?Math.sin((T-bAi)*40)*6:0; rocherRa109P(c,1080,690,1); triRa109P(c,lerpRa109P(700,880,w)+choc,690,.62,{tete:T>=bLe?1:0,yeux:T>=bFe?0:1,pas:w*2});
      if(T>=bAi) et(c,T,bAi,`aïe${NBSP}!`,1000,330,60,RG,1);
      if(T<bLe) et(c,T,bHa,'de haut en bas, un par un',520,70,58,BLEU); else if(T<bAi) et(c,T,bLe,'chaque bloc à son tour',520,70,58,VERT); else et(c,T,bAi,'il aurait dû garder les yeux ouverts',520,70,54,ORANGE); }
    else if(T>=l1){ /* le bloc déclencheur : quand le drapeau vert est cliqué */
      blocDrapeauRa109P(c,-40,300,560,100,{taille:42,z:z3(T,aQu),enCours:T>=aCl&&T<aSa?1:0}); if(T>=aCl-.3&&T<aCl+.8) doigt(c,180,368); flash(c,T,aCl,180,368);
      const dort=T<aCl||T>=aSa; triRa109P(c,860,690,.62,{yeux:dort?0:1,tete:dort?0:1,dort:dort?1:0,T});
      if(T<aQu) et(c,T,aBl,'un bloc spécial',520,70,58,BLEU); else if(T<aLa) et(c,T,aQu,'quand le drapeau vert est cliqué',520,70,56,VERT); else if(T<aSa) et(c,T,aLa,'il lance le programme',520,70,58,VERT,1); else et(c,T,aSa,'sans lui, le dinosaure dort',520,70,58,ORANGE); }
    else { /* l'accroche : la fausse jungle, le tricératops mécanique, Louna sur sa patte */
      jungleRa109P(c); const cl=(T%3)<.15; triRa109P(c,700,640,1,{tete:T>=tBo?.6+.4*Math.sin(T*3):0,yeux:cl?0:1});
      lounaRa109P(c,560,535,.55);
      if(T>=tPe){ busteRa109P(c,40,580,40,{haut:'#4dabf7',...mineRa109P(1)}); busteRa109P(c,140,600,38,{...mineRa109P(4)}); for(const [bx,by,br,m] of [[40,580,40,1],[140,600,38,4]]){ const kk=br/20; c.save(); c.translate(bx,by); c.scale(kk,kk); c.fillStyle=mineRa109P(m).peau; c.fillRect(-8,7,16,7); c.fillStyle='#5c2d12'; c.beginPath(); c.ellipse(0,10,3.6,4.6,0,0,7); c.fill(); c.restore(); } ecrire(c,'!',40,490,60,RG); ecrire(c,'!',140,512,56,RG); }
      et(c,T,finTitre+.08,'Louna',560,300,52,BLEU);
      if(T<tBo) et(c,T,tMe,'des dinosaures mécaniques',520,62,56,VERT); else if(T<tPe) et(c,T,tBo,'ils bougent, ils rugissent',520,62,56,ORANGE); else if(T<tPr) et(c,T,tPe,'ils font peur aux visiteurs',520,62,56,RG); else et(c,T,tPr,'un programme de blocs emboîtés',520,62,56,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph(`Quel bloc lance le${NBSP}programme${NBSP}?`,mq1('Quel'),mq1('bloc'),dLa,mq1('le'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Quand le drapeau vert est cliqué','drapeau'],['Avancer de 10\u00a0pas','dix'],[`Jouer le son «${NBSP}Grrr${NBSP}!${NBSP}»`,'grrr']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('le drapeau vert',mr1('Le'),rDr,mr1('vert'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Que fait le dinosaure',mq2('Que'),mq2('fait'),mq2('le',2),mq2('dinosaure')),ph(`juste après le son${NBSP}?`,eJu,mq2('après'),mq2('le',3),mq2('son',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Il lève la\u00a0tête','tête',2],['Il ne fait plus\u00a0rien','rien'],[`Il dit «${NBSP}J’ai${NBSP}faim${NBSP}!${NBSP}»`,'faim',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('le bloc juste en dessous',mr2('le'),mr2('bloc'),mr2('juste'),mr2('en'),gDs)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bFe+.8,'Lire un programme<br>par blocs');
  return { clips,FIN,titre:"Les dinosaures de la technicienne en robotique",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
