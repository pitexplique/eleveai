/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 69 : « Les voyages du pilote d'avion pompier » (micro duree_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-durees-defi-paysage.json.
   Tristan, pilote d'avion pompier (casque blanc, lunettes ; avion rouge et jaune). 35 + 40 = 75 min = 1 h 15 min ; 1 h 40 min = 100 min < 110 min ; 3 × 15 = 45 min.
   Q1 : départ 13 h 30, 6 voyages de 20 min → B 15 h 30 (A : un seul voyage ; C : 120 min lu 1 h 20). Frise du temps (friseDO) sur un panneau clair.
   Q2 : rouge 16 h 10 + 45 min = 16 h 55 ; bleu 15 h 55 + 1 h 05 = 17 h 00 ; jaune 16 h 25 + 25 min = 16 h 50 → C (le jaune).
   Trois avions de trois couleurs franches (rouge, bleu, jaune). Barres de durée à l'échelle (une case = 5 min). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd69P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd69P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un AVION POMPIER de profil (bombardier d'eau), nez à droite : centre (x, y), s ; coul = la carlingue, bande = la bande et les moteurs ; T fait tourner les hélices ; pilote = la tête casquée dans le cockpit. Longueur 450 × s */
function avionPd69P(c,x,y,s,{coul='#e03131',bande='#ffd43b',T=0,pilote=true,ang=0}={}){ c.save(); c.translate(x,y); c.rotate(ang); c.scale(s,s); c.lineJoin='round';
  c.fillStyle=coul; c.beginPath(); c.moveTo(-178,-14); c.lineTo(-222,-118); c.lineTo(-180,-118); c.lineTo(-120,-30); c.closePath(); c.fill();
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(-190,-34,46,9,0,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.moveTo(-205,-12); c.quadraticCurveTo(-60,-54,150,-44); c.quadraticCurveTo(222,-38,224,0); c.quadraticCurveTo(212,36,130,40); c.lineTo(-120,26); c.quadraticCurveTo(-196,18,-205,-12); c.closePath(); c.fill();
  c.fillStyle=bande; c.beginPath(); c.moveTo(-190,-4); c.quadraticCurveTo(0,-18,214,-6); c.lineTo(216,8); c.quadraticCurveTo(0,0,-186,8); c.closePath(); c.fill();
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.moveTo(-120,26); c.lineTo(130,40); c.quadraticCurveTo(196,36,212,16); c.lineTo(-150,18); c.closePath(); c.fill();
  c.fillStyle='#a5d8ff'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(112,-30); c.quadraticCurveTo(134,-94,192,-62); c.quadraticCurveTo(214,-42,208,-16); c.lineTo(114,-16); c.closePath(); c.fill(); c.stroke();
  if(pilote){ c.fillStyle='#5c7080'; c.beginPath(); c.roundRect(138,-30,46,16,6); c.fill(); c.fillStyle='#c68642'; c.beginPath(); c.arc(160,-46,17,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.arc(160,-50,19,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffa94d'; c.strokeStyle='#212529'; c.lineWidth=2.5; for(const k of [151,169]){ c.beginPath(); c.arc(k,-58,6.5,0,7); c.fill(); c.stroke(); } c.fillStyle='#212529'; c.beginPath(); c.arc(166,-44,2.2,0,7); c.fill(); }
  c.fillStyle='#495057'; for(const k of [-40,30,90]){ c.beginPath(); c.arc(k,-22,7,0,7); c.fill(); }
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-70,-76,190,14,6); c.fill();
  c.fillStyle=bande; c.beginPath(); c.ellipse(40,-70,46,15,0,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.arc(86,-70,6,0,7); c.fill();
  c.fillStyle='rgba(134,142,150,.55)'; c.beginPath(); c.ellipse(90,-70,5,36*(.55+.45*Math.abs(Math.sin(T*25))),0,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-60,-56,10,8,0,0,7); c.fill(); c.restore(); }
/* TRISTAN, le pilote : combinaison grise, casque blanc, lunettes relevées sur le casque. Hauteur 540 × s */
function tristanPd69P(c,x,yBas,s){ persoPd69P(c,x,yBas,s,{haut:'#5c7080',bas:'#4a5a68',bottes:'#212529',peau:'#c68642',cheveux:'#3b2314',brasD:[[96,-300],[70,-240]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,48,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.fillRect(-48,-486,96,10); c.fillStyle='#ffa94d'; c.strokeStyle='#212529'; c.lineWidth=4; for(const k of [-17,17]){ c.beginPath(); c.arc(k,-506,15,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-58,-372,40,24,5); c.fill(); c.restore(); }
/* Un CANARD qui nage : (x, yEau) la ligne de l'eau, s, sens */
function canardPd69P(c,x,y,s,sens=1){ c.save(); c.translate(x,y); c.scale(sens*s,s); c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(0,-10,34,18,0,0,7); c.fill(); c.fillStyle='#5d4037'; c.beginPath(); c.moveTo(-30,-14); c.lineTo(-46,-26); c.lineTo(-34,-6); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(14,-30,10,6); c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(22,-38,13,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(32,-40); c.lineTo(48,-35); c.lineTo(32,-31); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(25,-41,2.5,0,7); c.fill();
  c.fillStyle='rgba(77,171,247,.9)'; c.fillRect(-50,-2,100,14); c.restore(); }
/* Le LAC entre les collines ; feu = une fumée lointaine sur la colline de droite (0 → 1) */
function lacPd69P(c,T,feu=0){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860);
  if(feu>0){ c.save(); c.globalAlpha=Math.min(1,feu); for(let k=0;k<6;k++){ const yy=360-k*45-((T*30)%45)+(k===5?50:0); c.fillStyle=`rgba(134,142,150,${.55-k*.07})`; c.beginPath(); c.arc(900+Math.sin(T+k)*14+k*10,yy,30+k*8,0,7); c.fill(); }
    c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(870,360); c.quadraticCurveTo(890,300,902,340); c.quadraticCurveTo(914,290,934,360); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle='#69a84f'; for(const [a,h,w] of [[-60,260,380],[380,200,420],[1000,240,360]]){ c.beginPath(); c.moveTo(a-w,500); c.quadraticCurveTo(a,500-h*2,a+w,500); c.closePath(); c.fill(); }
  c.fillStyle='#2f6b3a'; for(const [a,b] of [[-120,420],[-40,400],[40,430],[880,410],[960,380],[1060,400],[1120,430],[420,440],[500,430]]){ c.beginPath(); c.moveTo(a-22,b+40); c.lineTo(a,b-30); c.lineTo(a+22,b+40); c.closePath(); c.fill(); }
  c.fillStyle='#4dabf7'; c.fillRect(-140,480,1340,320); c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4; c.lineCap='round'; for(const [a,b] of [[100,560],[420,620],[760,540],[260,690],[980,660]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+70,b); c.stroke(); } }
/* Un PANNEAU clair pour la frise du temps */
function panneauPd69P(c,x,y,w,h){ c.save(); c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.stroke(); c.restore(); }
/* Une BARRE DE DURÉE : une case = 5 min, longueur minutes × ppm ; coul = couleur des cases (ou fonction du n° de case) ; u = elle se trace (0 → 1) */
function barrePd69P(c,x,y,minutes,ppm,h,{coul='#74c0fc',u=1,lueur=0}={}){ if(u<=0) return; const w=minutes*ppm*Math.min(1,u), fw=5*ppm; c.save();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-10,y-h/2-10,w+20,h+20,12); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y-h/2,w,h,6); c.fill();
  for(let i=0;i<minutes/5;i++){ const fx=x+i*fw; if(fx+fw>x+w+.5) break; c.fillStyle=typeof coul==='function'?coul(i):coul; c.fillRect(fx+2,y-h*.36,fw-4,h*.72); }
  c.restore(); }
/* Une ACCOLADE sous un morceau, de x0 à x1, depuis la hauteur y, et son texte */
function accoladePd69P(c,x0,x1,y,txt,coul,taille=48,z=1){ if(z<=0) return; const m=(x0+x1)/2; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x0+4,y+14); c.lineTo(x1-4,y+14); c.lineTo(x1-4,y); c.moveTo(m,y+14); c.lineTo(m,y+26); c.stroke(); c.restore();
  if(txt) ecrire(c,txt,m,y+26+taille*.62,taille*Math.min(1.08,z),coul); }

FILMS['durees-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.325, '01-ajouter':10.97, '02-comparer':14.765, '03-quart':8.9, '04-question':20.635, '04b-reponse':14.96, '05-question':25.245, '05b-reponse':18.155, '06-appris':10.675, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['durees-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const U=s=>s.split(' ').join(NBSP), BLC='#74c0fc', ORC='#ffc078', JAC='#ffe066', VIC='#b197fc';
  const AV={rouge:{coul:'#e03131',bande:'#f8f9fa'},bleu:{coul:'#1c7ed6',bande:'#f8f9fa'},jaune:{coul:'#fcc419',bande:'#495057'}};
  const finTitre=m0('Tristan')-.08, tPi=m0('pilote'), tRe=m0('remplit'), tVe=m0('verse'), tFe=m0('feux'), tPr=m0('protéger'), tCh=m0('Chaque');
  const a35=m1('trente-cinq'), aPu=m1('puis'), a40=m1('quarante'), a75=m1('Soixante-quinze'), aEc=m1('échange'), a60=m1('soixante'), aH=m1('heure'), aH2=m1('heure',2), a15=m1('quinze');
  const bMa=m2('matin'), bH=m2('heure'), b40=m2('quarante'), bSo=m2('soir'), b110=m2('cent'), bLe=m2('Lequel'), bMe=m2('Même'), b60=m2('soixante'), bP=m2('plus',2), b40b=m2('quarante',2), b100=m2('cent',2), bSo2=m2('soir',2), bLo=m2('long',2);
  const cQu=m3('quart'), c15=m3('quinze'), c3=m3('Trois'), cPa=m3('pauses'), c3b=m3('Trois',2), cF=m3('fois'), c15b=m3('quinze',2), c45=m3('quarante-cinq');
  const qPa=mq1('part'), q13=mq1('treize'), q6=mq1('six'), qVo=mq1('voyages'), q20=mq1('vingt'), qQu=mq1('quelle'), qFi=mq1('finit-il');
  const R1=w=>lettreT('04b-reponse',w), d6=mr1('Six'), dF=mr1('fois'), d20=mr1('vingt'), d120=mr1('cent'), d2=mr1('deux'), d13=mr1('Treize'), dP=mr1('plus'), d2b=mr1('deux',2), d15=mr1('quinze'), dA=R1('A'), dCo=mr1('compte'), dVo=mr1('voyage'), dC=R1('C'), dLi=mr1('lit'), dV4=mr1('vingt',4);
  const eRo=mq2('rouge'), e16=mq2('seize'), e10=mq2('dix'), e45=mq2('quarante-cinq'), eBl=mq2('bleu'), e15=mq2('quinze'), e55=mq2('cinquante-cinq'), eUn=mq2('une'), e5=mq2('cinq'), eJa=mq2('jaune'), e16b=mq2('seize',2), e25=mq2('vingt-cinq'), e25b=mq2('vingt-cinq',2), eQui=mq2('Qui'), eRen=mq2('rentre'), ePr=mq2('premier');
  const R2=w=>lettreT('05b-reponse',w), fRo=mr2('rouge'), f1655=mr2('cinquante-cinq'), fBl=mr2('bleu'), f17=mr2('dix-sept'), fJa=mr2('jaune'), f1650=mr2('cinquante'), fPr=mr2('premier'), fA=R2('A'), fAr=mr2('arrive'), fTa=mr2('tard'), fB=R2('B'), fPa=mr2('part'), fLo=mr2('long');
  const tA1=mA('Avant'), tA2=mA('Dès'), tA3=mA('Et'), rep1=d6-.12, rep2=fRo-.12;
  const zz=(T,t)=>T>=t?zoom(T,t,.3):0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le défi des durées',520,62,60,ORANGE);
      apprisPd69P(c,T,1,-30,190,['même unité','avant de comparer'],tA1,{taille:64,coul:'#74c0fc'});
      apprisPd69P(c,T,2,-30,370,[`60${NBSP}min${NBSP}: je les échange`,`contre 1${NBSP}h`],tA2,{taille:64});
      apprisPd69P(c,T,3,-30,550,['je calcule chaque',`heure d’arrivée${NBSP}!`],tA3,{taille:64,coul:'#ffd43b'});
      if(T>=tA3) avionPd69P(c,920,600,.42,{...AV.rouge,bande:'#ffd43b',T}); }
    else if(T>=rep2){ /* les heures d'arrivée, sur la frise */
      const lig=[['rouge',fRo,f1655,'16 h 55',.62],['bleu',fBl,f17,'17 h 00',.62],['jaune',fJa,f1650,'16 h 50',1]];
      lig.forEach(([n,t,t2,h],i)=>{ if(T<t) return; const y=62+i*96; avionPd69P(c,-20,y+8,.2*Math.min(1.08,zoom(T,t,.3)),{...AV[n],T,pilote:false}); ligneTA(c,T,70,y,[[`${n}${NBSP}:`,t,n==='rouge'?'#ff8787':n==='bleu'?BLC:JAC],[U(h),t2,n==='jaune'&&T>=fPr?OK:B]],64,{align:'left',maxW:420}); });
      if(T>=fPr){ c.save(); c.strokeStyle=OK; c.lineWidth=5; c.beginPath(); c.roundRect(-92,206,606,84,16); c.stroke(); c.restore(); }
      if(T>=fRo){ panneauPd69P(c,-92,318,600,176); const X=m=>15+(m-50)*40, mq=[];
        for(const [n,t,m,h] of [['jaune',fJa+.3,50,'16 h 50'],['rouge',f1655+.3,55,'16 h 55'],['bleu',f17+.3,60,'17 h 00']]) if(T>=t){ mq.push({x:X(m),txt:U(h),z:zz(T,t),lueur:n==='jaune'&&T>=fPr?1:0}); avionPd69P(c,X(m),360,.16*Math.min(1.08,zoom(T,t,.3)),{...AV[n],T,pilote:false}); }
        friseDO(c,-50,488,410,{marques:mq,taille:36}); }
      piegeTA(c,T,'A',-54,565,[U('5 min trop tard')],fA,fAr,fTa+.3,{taille:52}); piegeTA(c,T,'B',-54,665,['parti le premier,','rentré le dernier'],fB,fPa,fLo+.3,{taille:48}); }
    else if(T>=q2){ /* trois avions, trois couleurs */
      const lig=[['rouge',eRo,e16,'16 h 10',e45,'45 min'],['bleu',eBl,e15,'15 h 55',eUn,'1 h 05'],['jaune',eJa,e16b,'16 h 25',e25b,'25 min']];
      lig.forEach(([n,t,t1,h,t2,d],i)=>{ if(T<t) return; const y=105+i*160; avionPd69P(c,0,y+10,.3*Math.min(1.08,zoom(T,t,.3)),{...AV[n],T});
        ecrire(c,n,0,y-62,40,n==='rouge'?'#ff8787':n==='bleu'?BLC:JAC);
        ligneTA(c,T,110,y-28,[['part à',t1,'#ced4da'],[U(h),t1]],58,{align:'left',maxW:410}); ligneTA(c,T,110,y+42,[['vol de',t2,'#ced4da'],[U(d),t2]],58,{align:'left',maxW:410}); });
      tristanPd69P(c,-30,708,.38); }
    else if(T>=rep1){ /* 6 × 20 = 120 min = 2 h ; la frise de 13 h 30 à 15 h 30 */
      ligneTA(c,T,215,58,[['6',d6],['×',dF,J],['20',d20],['=',d120-.05],[U('120 min'),d120]],84,{maxW:600});
      ligneTA(c,T,215,150,[[U('120 min'),d2],['=',d2],[U('2 h'),d2,OK]],84,{maxW:600});
      panneauPd69P(c,-88,196,600,150); const X=m=>40+m*380/120, bonds=[], mq=[{x:X(0),txt:U('13 h 30'),z:zz(T,d13)}];
      for(let i=0;i<6;i++){ const t=d6+i*.14; if(T>=t) bonds.push({a:X(i*20),b:X(i*20+20),u:(T-t)/.3,coul:i%2?'#e8590c':'#f08c00'}); }
      if(T>=d15) mq.push({x:X(120),txt:U('15 h 30'),z:zz(T,d15),lueur:1});
      friseDO(c,10,480,262,{marques:mq,bonds,taille:38});
      ligneTA(c,T,215,400,[[U('13 h 30'),d13],['+',dP,J],[U('2 h'),d2b]],84,{maxW:600}); ligneTA(c,T,215,488,[['=',d15-.05],[U('15 h 30'),d15,OK]],92,{maxW:600});
      piegeTA(c,T,'A',-54,568,['un seul voyage'],dA,dCo,dVo+.3,{taille:52}); piegeTA(c,T,'C',-54,668,[U('120 min, ce n’est'),U('pas 1 h 20 !')],dC,dLi,dV4+.3,{taille:44}); }
    else if(T>=q1){ /* départ 13 h 30, 6 voyages de 20 min */
      ligneTA(c,T,215,66,[[`départ${NBSP}:`,qPa,BLC],[U('13 h 30'),q13]],84,{maxW:600});
      ligneTA(c,T,215,166,[['6',q6],['voyages',qVo,'#ced4da']],84,{maxW:600}); ligneTA(c,T,215,262,[['de',q20,'#ced4da'],[U('20 min'),q20]],84,{maxW:600});
      ligneTA(c,T,215,358,[[`fin${NBSP}:`,qQu,ORC],['?',qFi,J]],84,{maxW:600});
      for(let i=0;i<6;i++){ const t=q6+i*.1; if(T>=t) avionPd69P(c,215+(i-2.5)*96,452,.21*Math.min(1.08,zoom(T,t,.3)),{...AV.rouge,bande:'#ffd43b',T,pilote:false}); }
      tristanPd69P(c,40,705,.4); avionPd69P(c,330,610,.36,{...AV.rouge,bande:'#ffd43b',T}); }
    else if(T>=l3){ /* un quart d'heure = 15 min ; 3 pauses = 45 min */
      ligneTA(c,T,520,72,[['un quart d’heure',cQu],['=',c15-.05],[U('15 min'),c15]],84,{maxW:1150});
      const mn=T<c3b?15*Math.min(1,(T-cQu)/.8):15+30*Math.min(1,(T-c3b)/1.2);
      horlogeDO(c,300,410,180,{nh:0,nm:mn/5,vis:{h:0},secteur:{de:0,a:mn,coul:'rgba(255,169,77,.75)'},nb:T>=c15?{3:1,...(T>=c45?{9:1}:{})}:{}});
      et(c,T,c3,'3 pauses',820,220,58,BLEU);
      ligneTA(c,T,820,360,[['3',c3b],['×',cF,J],['15',c15b]],100); ligneTA(c,T,820,490,[['=',c45-.05],[U('45 min'),c45,OK]],100); }
    else if(T>=l2){ /* le vol du matin, le vol du soir : même unité */
      ligneTA(c,T,520,70,[[`matin${NBSP}:`,bMa,JAC],[U('1 h 40 min'),bH]],80,{maxW:1150});
      ligneTA(c,T,520,170,[[`soir${NBSP}:`,bSo,VIC],[U('110 min'),b110]],80,{maxW:1150});
      const ppm=7, x0=150;
      if(T>=bMa){ ecrire(c,'matin',40,330,46,JAC); barrePd69P(c,x0,330,100,ppm,64,{coul:i=>i<12?BLC:ORC,u:T<bH?0:1}); if(T>=bH) accoladePd69P(c,x0,x0+60*ppm,270,'',BLC,48,1); }
      if(T>=bH&&T<b60) { ecrire(c,U('1 h'),x0+30*ppm,258,44,BLC); } if(T>=b40) ecrire(c,'40',x0+80*ppm,258,44,ORC);
      if(T>=bSo){ ecrire(c,'soir',40,430,46,VIC); barrePd69P(c,x0,430,110,ppm,64,{coul:'#d0bfff',u:(T-b110)/.5,lueur:T>=bSo2?1:0}); }
      if(T>=b60) ecrire(c,'60',x0+30*ppm,258,44*Math.min(1.08,zoom(T,b60,.3)),BLC);
      if(T>=b100) accoladePd69P(c,x0,x0+100*ppm,364,'',OK);
      if(T>=bMe&&T<b60) et(c,T,bMe,'même unité d’abord',520,545,54,ORANGE);
      ligneTA(c,T,520,545,[['60',b60],['+',bP,J],['40',b40b],['=',b100-.05],[U('100 min'),b100]],84,{maxW:1150});
      if(T>=bSo2) ligneTA(c,T,520,652,[[U('100 min'),bSo2],['<',bSo2,J],[U('110 min'),bSo2,OK]],92); }
    else if(T>=l1){ /* 35 min + 40 min = 75 min = 1 h 15 min */
      ligneTA(c,T,520,70,[[U('35 min'),a35],['+',aPu,J],[U('40 min'),a40],['=',a75-.05],[U('75 min'),a75]],84,{maxW:1150});
      ligneTA(c,T,520,170,[['75',aEc],['−',a60,J],['60',a60],['=',a15-.05],['15',a15]],84);
      const ppm=8, x0=520-75*ppm/2;
      barrePd69P(c,x0,290,35,ppm,68,{coul:ORC,u:(T-a35)/.4}); barrePd69P(c,x0+35*ppm,290,40,ppm,68,{coul:JAC,u:(T-a40)/.4});
      if(T>=a35+.3) accoladePd69P(c,x0,x0+35*ppm,330,U('35 min'),ORC,46); if(T>=a40+.3) accoladePd69P(c,x0+35*ppm,x0+75*ppm,330,U('40 min'),JAC,46);
      if(T>=aEc){ barrePd69P(c,x0,480,60,ppm,68,{coul:BLC,u:(T-aEc)/.4}); barrePd69P(c,x0+60*ppm,480,15,ppm,68,{coul:ORC,u:(T-a60-.3)/.3}); }
      if(T>=aH) accoladePd69P(c,x0,x0+60*ppm,520,U('1 h'),BLC,48,zoom(T,aH,.3)); if(T>=a15) accoladePd69P(c,x0+60*ppm,x0+75*ppm,520,'15',ORC,48,zoom(T,a15,.3));
      if(T>=aH2) ligneTA(c,T,520,668,[[U('1 h'),aH2,OK],[U('15 min'),a15,OK]],96); }
    else { /* l'accroche : l'avion rase le lac */
      const v=Math.max(0,Math.min(1,(T-tVe)/2.4)), vv=v*v*(3-2*v); const eteint=Math.max(0,Math.min(1,(T-tVe-2.4)/2.2)), allume=T>=tVe-.6?Math.min(1,(T-tVe+.6)/.8):0; lacPd69P(c,T,allume*(1-.85*eteint));
      if(allume>0){ const fl=allume*(1-eteint); if(fl>.02){ c.save(); for(const [fx,fh,ph] of [[868,70,0],[900,100,1.7],[934,64,3.1]]){ const hh=fh*fl*(1+.12*Math.sin(T*9+ph)); c.fillStyle='#ff6b00'; c.beginPath(); c.moveTo(fx-26*fl,430); c.quadraticCurveTo(fx-24*fl,430-hh*.6,fx+4*Math.sin(T*7+ph),430-hh); c.quadraticCurveTo(fx+26*fl,430-hh*.5,fx+26*fl,430); c.closePath(); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(fx-12*fl,430); c.quadraticCurveTo(fx-10*fl,430-hh*.35,fx+2*Math.sin(T*8+ph),430-hh*.55); c.quadraticCurveTo(fx+12*fl,430-hh*.3,fx+12*fl,430); c.closePath(); c.fill(); } c.restore(); } }
      const u=Math.max(0,Math.min(1,(T-acc-.5)/(tVe-acc-.5))), xa=-200+640*u+420*vv, ya=468-215*vv;
      for(let k=0;k<10;k++){ const d=((T*3+k*.37)%1); c.fillStyle=`rgba(255,255,255,${.8*(1-d)})`; c.beginPath(); c.arc(xa-120-d*160+Math.sin(k*7)*20,ya+30-d*40*Math.abs(Math.sin(k*3)),8+k%3*4,0,7); c.fill(); }
      if(v>.6){ const w=Math.min(1,(v-.6)/.4)*(1-Math.max(0,Math.min(1,(T-tVe-5.2)/.6))); if(w>0){ c.save(); c.strokeStyle='rgba(77,171,247,.8)'; c.lineCap='round'; c.lineWidth=13; for(let k=0;k<9;k++){ const x=xa-12+k*14, d=((T*2.2+k*.31)%1); c.beginPath(); c.moveTo(x,ya+36+d*20*w); c.lineTo(x-4,ya+36+(96+d*40)*w); c.stroke(); } c.restore(); } }
      avionPd69P(c,xa,ya,1.15,{coul:'#e03131',bande:'#ffd43b',T});
      for(const [x0,y0,s] of [[760,600,1,1],[860,630,.9,1],[700,680,1.1,-1]]){ const fuite=Math.max(0,xa-(x0-380)); canardPd69P(c,x0+Math.min(220,fuite*.5),y0+Math.min(40,fuite*.1),s,1); }
      if(T<tVe) et(c,T,finTitre+.08,'Tristan',Math.max(40,Math.min(1000,xa+180)),318,56,BLEU);
      if(T<tRe) et(c,T,tPi,'pilote d’avion pompier',520,70,58,ROSE); else if(T<tVe) et(c,T,tRe,'il remplit son réservoir',520,70,56,BLEU); else if(T<tCh) et(c,T,tVe,'puis il verse l’eau sur les feux',520,70,54,ORANGE); else et(c,T,tCh,`chaque minute compte${NBSP}!`,520,70,58,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`À quelle heure finit-il${NBSP}?`,qQu,qQu,mq1('heure'),qFi)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`13${NBSP}h${NBSP}50`,'treize',2],[`15${NBSP}h${NBSP}30`,'quinze'],[`14${NBSP}h${NBSP}50`,'quatorze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`15${NBSP}h${NBSP}30`,d15)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Qui rentre le premier${NBSP}?`,eQui,eRen,eRen,ePr)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Le rouge','rouge',2],['Le bleu','bleu',2],['Le jaune','jaune',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('Le jaune',fJa,fJa)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+5,'Le défi<br>des durées');
  return { clips,FIN,titre:"Les voyages du pilote d'avion pompier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
