/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 99 : « Les colliers de la spécialiste des loups » (micro cercle_ensemble_points), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-cercle-disque-paysage.json.
   Livia, spécialiste des loups (bonnet rouge, parka verte, carte, antenne de réception), dans une forêt enneigée ; au loin, un loup gris à collier émetteur la regarde.
   Sur la carte : l'antenne en O, capte jusqu'à 8 km ; les points à 8 km exactement dessinent le cercle (rayon 8 km) ; à 8 km ou moins : le disque.
   Échelle : 8 km = 180 px (Q, R) ou 250 px (leçons) ; chaque loup est posé à sa vraie distance de O. Q1 : Brume 5 km, Orage 10 km, Givre 8 km → C (Givre). Q2 : Neige à 6 km → A (dans le disque).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi99P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi99P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisFi99P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const lisseFi99P=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); }, radFi99P=d=>d*Math.PI/180;
/* La FORÊT ENNEIGÉE : ciel pâle, neige, sapins chargés de neige */
function sapinFi99P(c,x,yBas,h){ c.fillStyle='#5c3a1e'; c.fillRect(x-8,yBas-26,16,26); for(let i=0;i<3;i++){ const w=h*.42*(1-i*.22), y0=yBas-26-i*h*.24; c.fillStyle='#2b6a3e'; c.beginPath(); c.moveTo(x-w,y0); c.lineTo(x,y0-h*.42); c.lineTo(x+w,y0); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x-w*.45,y0-h*.23); c.lineTo(x,y0-h*.42); c.lineTo(x+w*.45,y0-h*.23); c.quadraticCurveTo(x,y0-h*.27,x-w*.45,y0-h*.23); c.fill(); } }
function foretFi99P(c){ c.fillStyle='#dbe4ff'; c.fillRect(-140,-60,1340,600); c.fillStyle='#edf2ff'; c.beginPath(); c.moveTo(-140,430); c.quadraticCurveTo(300,330,620,410); c.quadraticCurveTo(900,350,1200,420); c.lineTo(1200,820); c.lineTo(-140,820); c.closePath(); c.fill();
  for(const [x,y,h] of [[-80,430,220],[40,400,180],[560,420,200],[680,400,160],[1100,430,230],[1000,410,170]]) sapinFi99P(c,x,y,h); c.fillStyle='#f8f9fa'; c.fillRect(-140,470,1340,350); c.fillStyle='rgba(165,216,255,.35)'; c.beginPath(); c.ellipse(500,620,420,40,0,0,7); c.fill(); }
/* Un LOUP GRIS debout, de profil, tête vers la gauche (vers Livia) : (x, yBas), s ; collier émetteur orange avec un petit boîtier */
function loupFi99P(c,T,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const G='#868e96', GF='#495057', CL='#dee2e6';
  c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.moveTo(120,-150); c.quadraticCurveTo(200,-150,210,-80); c.quadraticCurveTo(170,-120,124,-118); c.closePath(); c.fill(); c.stroke();
  for(const [k,d] of [[-70,0],[-40,4],[70,0],[100,4]]){ c.strokeStyle=GF; c.lineWidth=20; c.beginPath(); c.moveTo(k,-120); c.lineTo(k+d,-10); c.stroke(); c.strokeStyle=G; c.lineWidth=14; c.beginPath(); c.moveTo(k,-120); c.lineTo(k+d,-10); c.stroke(); }
  c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.ellipse(20,-150,120,52,0,0,7); c.fill(); c.stroke(); c.fillStyle=CL; c.beginPath(); c.ellipse(10,-120,90,22,0,0,7); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.ellipse(40,-190,80,16,0,0,7); c.fill();
  c.fillStyle=G; c.beginPath(); c.moveTo(-60,-180); c.quadraticCurveTo(-100,-230,-110,-250); c.lineTo(-70,-230); c.quadraticCurveTo(-40,-200,-30,-170); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-90,-270); c.quadraticCurveTo(-140,-276,-196,-246); c.quadraticCurveTo(-200,-232,-186,-228); c.quadraticCurveTo(-140,-226,-100,-216); c.quadraticCurveTo(-70,-232,-90,-270); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=CL; c.beginPath(); c.moveTo(-186,-228); c.quadraticCurveTo(-140,-226,-104,-214); c.lineTo(-130,-236); c.closePath(); c.fill();
  for(const k of [0,26]){ c.fillStyle=G; c.strokeStyle=GF; c.beginPath(); c.moveTo(-104+k,-262); c.lineTo(-96+k,-310); c.lineTo(-76+k,-264); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-196,-242,7,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.ellipse(-138,-256,8,5,-.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-137,-256,3,0,7); c.fill();
  c.strokeStyle='#f76707'; c.lineWidth=12; c.beginPath(); c.moveTo(-96,-224); c.quadraticCurveTo(-74,-200,-58,-206); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-92,-212,26,20,4); c.fill(); c.restore(); }
/* Une TÊTE DE LOUP vue de face (pour la carte) : (x, y) le centre, r ; nom = son nom écrit dessous */
function teteLoupFi99P(c,x,y,r,{z=1,coul='#868e96',nom=null,tn=44,coulNom='#f8f9fa'}={}){ if(z<=0) return; const k=Math.min(1.08,z)*r/40; c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=3;
  for(const sg of [-1,1]){ c.fillStyle=coul; c.beginPath(); c.moveTo(sg*14,-28); c.lineTo(sg*32,-58); c.lineTo(sg*38,-14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(sg*20,-28); c.lineTo(sg*31,-48); c.lineTo(sg*33,-20); c.closePath(); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.moveTo(-40,-14); c.quadraticCurveTo(-40,-40,0,-40); c.quadraticCurveTo(40,-40,40,-14); c.quadraticCurveTo(44,14,22,26); c.lineTo(0,40); c.lineTo(-22,26); c.quadraticCurveTo(-44,14,-40,-14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-16,4); c.quadraticCurveTo(0,-4,16,4); c.lineTo(10,30); c.lineTo(0,38); c.lineTo(-10,30); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,30,8,6,0,0,7); c.fill(); for(const sg of [-1,1]){ c.fillStyle='#fab005'; c.beginPath(); c.ellipse(sg*15,-10,7,5,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*15,-10,3,0,7); c.fill(); }
  c.restore(); if(nom) ecrire(c,nom,x,y+r*1.05+tn*.62,tn*Math.min(1,z),coulNom); }
/* LIVIA, spécialiste des loups : bonnet rouge, parka verte, écharpe ; une antenne de réception levée (main droite), une carte pliée (main gauche) */
function liviaFi99P(c,T,x,yBas,s,{salut=false}={}){ const v=Math.sin(T*7)*14;
  persoFi99P(c,x,yBas,s,{haut:'#2b8a3e',bas:'#343a40',peau:'#c68642',cheveux:'#1a1008',coupe:'long',bonnet:'#c92a2a',foulard:'#fcc419',bottes:'#5c3a1e',brasD:salut?[[100,-360],[128+v,-452]]:[[100,-350],[112,-430]],brasG:[[-96,-300],[-80,-250]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-140,-290,70,90,6); c.fill(); c.stroke(); c.strokeStyle='#40c057'; c.beginPath(); c.moveTo(-130,-270); c.quadraticCurveTo(-110,-250,-80,-262); c.stroke(); c.strokeStyle='#4dabf7'; c.beginPath(); c.moveTo(-134,-226); c.quadraticCurveTo(-104,-240,-76,-222); c.stroke();
  if(!salut){ c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(112,-420); c.lineTo(112,-600); c.stroke(); c.lineWidth=6; for(const [y,w] of [[-590,34],[-560,46],[-530,58],[-500,70]]){ c.beginPath(); c.moveTo(112-w,y); c.lineTo(112+w,y); c.stroke(); }
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-30,-340,60,40,6); c.fill(); c.fillStyle='#69db7c'; c.fillRect(-20,-332,40,14); }
  c.restore(); }
/* Les ONDES du signal, autour de (x, y) */
function ondesFi99P(c,T,x,y,sens=1){ c.save(); c.strokeStyle='#e8590c'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<3;i++){ const r=20+((T*40+i*28)%84), a=1-r/104; c.globalAlpha=Math.max(0,a); c.beginPath(); c.arc(x,y,r,sens>0?-.6:Math.PI-.6,sens>0?.6:Math.PI+.6); c.stroke(); } c.restore(); }
/* L'ANTENNE posée en O sur la carte (vue du dessus : un rond et des branches) */
function antenneFi99P(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.08,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,16,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round';
  for(const a of [0,1,2,3]){ c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a*Math.PI/2+.4)*28,Math.sin(a*Math.PI/2+.4)*28); c.stroke(); } c.fillStyle='#e03131'; c.beginPath(); c.arc(0,0,7,0,7); c.fill(); c.restore(); }
/* La CARTE de la forêt (papier, sapins dessinés) : x, y, w, h */
function carteFi99P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,14); c.fill(); c.fillStyle='#e6f2d9'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.roundRect(x,y,w,h,14); c.clip(); c.strokeStyle='rgba(43,138,62,.22)'; c.lineWidth=3; for(let i=0;i<6;i++){ c.beginPath(); c.ellipse(x+w*.3,y+h*.7,60+i*70,30+i*40,.3,0,7); c.stroke(); }
  c.fillStyle='rgba(43,106,62,.45)'; for(let i=0;i<26;i++){ const px=x+30+(i*137)%(w-60), py=y+30+(i*89)%(h-60); c.beginPath(); c.moveTo(px,py-12); c.lineTo(px+9,py+8); c.lineTo(px-9,py+8); c.closePath(); c.fill(); } c.restore(); }
/* Le DISQUE colorié, puis le CERCLE (le bord) : (x, y), r ; d = coloriage (0 → 1), u = tracé du cercle */
function disqueFi99P(c,x,y,r,d=0,clair=false){ if(!(d>0)) return; c.save(); c.globalAlpha=Math.min(1,d); c.fillStyle=clair?'rgba(255,216,168,.55)':'rgba(255,169,77,.42)'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }
/* Un RAYON : de O vers l'angle a (degrés, sens des maths), longueur r, avec son étiquette */
function rayonFi99P(c,O,a,r,txt,vis=1,lueur=0){ if(!(vis>0)) return; const P=[O[0]+r*Math.cos(radFi99P(a)),O[1]-r*Math.sin(radFi99P(a))]; c.save(); c.globalAlpha=Math.min(1,vis); if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(...O); c.lineTo(...P); c.stroke(); }
  c.strokeStyle='#e8590c'; c.lineWidth=7; c.setLineDash([16,10]); c.beginPath(); c.moveTo(...O); c.lineTo(...P); c.stroke(); c.restore(); if(txt) coteFA(c,...O,...P,txt,{dec:40,taille:42,vis}); return P; }
const posAFi99P=(O,a,r)=>[O[0]+r*Math.cos(radFi99P(a)),O[1]-r*Math.sin(radFi99P(a))];

FILMS['cercle-disque']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.135, '01-distance':11.195, '02-cercle':9.19, '03-disque':9.745, '04-question':19.05, '04b-reponse':13.755, '05-question':16.415, '05b-reponse':14.07, '06-appris':11.865, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['cercle-disque'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:54px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Livia')-.08, tLo=m0('loups'), tCo=m0('collier'), tAn=m0('antenne'), tSi=m0('signal'), tDi=m0('distance');
  const uO=m1('O'), uHu=m1('huit'), uMa=m1('marque'), uHu2=m1('huit',2), uDe=m1('dessinent');
  const vCe=m2('cercle'), vDi=m2('distance'), vCn=m2('centre'), vRa=m2('rayon');
  const wHu=m3('huit'), wMo=m3('moins'), wDe=m3('dedans'), wDq=m3('disque'), wLo=m3('loups');
  const aRa=mq1('rayon'), aHu=mq1('huit'), aBr=mq1('Brume'), aCi=mq1('cinq'), aOr=mq1('Orage'), aDi=mq1('dix'), aGi=mq1('Givre'), aHu2=mq1('huit',2);
  const bGi=mr1('Givre'), bRa=mr1('rayon'), bCe=mr1('cercle'), bBr=mr1('Brume'), bIn=mr1("l'intérieur"), bOr=mr1('Orage'), bEx=mr1("l'extérieur");
  const cNe=mq2('Neige'), cSi=mq2('six'), cOu=mq2('Où');
  const dSi=mr2('Six'), dMo=mr2('moins'), dHu=mr2('huit'), dNe=mr2('Neige'), dPo=mr2('Pour'), dHu2=mr2('huit',2), dJu=mr2('juste'), dDe=mr2('dehors'), dHu3=mr2('huit',3);
  const tA1=mA('Égale'), tA2=mA('Plus'), tA3=mA('Plus',2), rep1=mr1('Réponse')-.12, rep2=mr2('Réponse')-.12;
  const OL=[520,390], RL=250, OQ=[200,300], RQ=180;
  /* les points marqués à 8 km : un toutes les 0,22 s, dans l'ordre d'un tour */
  const nPts=T=>T<uMa?0:Math.min(36,1+Math.floor((T-uMa)/.13));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'je compare la distance au rayon',520,60,50,ORANGE);
      apprisFi99P(c,T,1,-30,200,['égale : sur le cercle'],tA1,{taille:62,coul:'#74c0fc'});
      apprisFi99P(c,T,2,-30,380,['plus petite : à l’intérieur'],tA2,{taille:62});
      apprisFi99P(c,T,3,-30,560,['plus grande : dehors'],tA3,{taille:62,coul:'#ffd43b'});
      const O=[960,420]; disqueFi99P(c,...O,130,1); cercleFA(c,...O,130,{trait:'#f8f9fa',lw:6}); antenneFi99P(c,...O,.8); }
    else if(T>=rep2){ /* 6 < 8 : Neige est dans le disque */
      disqueFi99P(c,...OQ,RQ,1,true); cercleFA(c,...OQ,RQ,{trait:'#f8f9fa',lw:7}); antenneFi99P(c,...OQ); rayonFi99P(c,OQ,270,RQ,`8${NBSP}km`); ecrire(c,'O',OQ[0]+36,OQ[1]+38,44,'#ff8787');
      if(T>=dNe){ const P=posAFi99P(OQ,140,RQ*6/8); teteLoupFi99P(c,...P,26,{z:zoom(T,dNe,.35),coul:'#e9ecef'}); ecrire(c,'Neige',P[0]+82,P[1]+4,40*Math.min(1,zoom(T,dNe,.35)),'#f8f9fa'); }
      ligneTA(c,T,205,545,[['6',dSi],['<',dMo,J],['8',dHu]],96);
      piegeTA(c,T,'B',-54,620,[`sur le cercle${NBSP}: 8${NBSP}km`],dPo,dHu2,dJu+.3,{taille:48});
      piegeTA(c,T,'C',-54,694,[`dehors${NBSP}: plus de 8`],dDe,dHu3,dHu3+.4,{taille:48}); }
    else if(T>=q2){ /* Neige, à 6 km : aucune position dessinée */
      disqueFi99P(c,...OQ,RQ,1,true); cercleFA(c,...OQ,RQ,{trait:'#f8f9fa',lw:7}); antenneFi99P(c,...OQ); rayonFi99P(c,OQ,270,RQ,`8${NBSP}km`); ecrire(c,'O',OQ[0]+36,OQ[1]+38,44,'#ff8787');
      if(T>=cNe){ c.fillStyle='#343a40'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-40,555,420,130,18); c.fill(); c.stroke(); teteLoupFi99P(c,40,612,34,{z:zoom(T,cNe,.35),coul:'#e9ecef'}); ecrire(c,'Neige',190,592,50*Math.min(1,zoom(T,cNe,.35)),'#f8f9fa'); }
      if(T>=cSi) ecrire(c,`à 6${NBSP}km`,200,650,50*Math.min(1,zoom(T,cSi,.35)),'#ffd43b');
      et(c,T,cOu,`où est-elle${NBSP}?`,440,520,44,ORANGE); }
    else if(T>=rep1){ /* chaque loup à sa vraie distance de O */
      cercleFA(c,...OQ,RQ,{trait:'#f8f9fa',lw:7,lueur:T>=bCe&&T<bBr?1:0}); antenneFi99P(c,...OQ); rayonFi99P(c,OQ,270,RQ,`8${NBSP}km`); ecrire(c,'O',OQ[0]+36,OQ[1]+38,44,'#ff8787');
      if(T>=bGi){ const P=posAFi99P(OQ,-25,RQ); teteLoupFi99P(c,...P,30,{z:zoom(T,bGi,.35)}); if(T>=bGi) ecrire(c,'Givre',P[0]+84,P[1],42*Math.min(1,zoom(T,bGi,.35)),'#8ce99a'); }
      if(T>=bBr){ const P=posAFi99P(OQ,160,RQ*5/8); teteLoupFi99P(c,...P,28,{z:zoom(T,bBr,.35),coul:'#ced4da',nom:'Brume',tn:40}); }
      if(T>=bOr){ const P=posAFi99P(OQ,32,RQ*10/8); teteLoupFi99P(c,...P,28,{z:zoom(T,bOr,.35),coul:'#495057'}); ecrire(c,'Orage',P[0],P[1]-54,40*Math.min(1,zoom(T,bOr,.35)),'#f8f9fa'); }
      piegeTA(c,T,'A',-54,620,['Brume : à l’intérieur'],bBr,bIn,bIn+.6,{taille:48});
      piegeTA(c,T,'B',-54,694,['Orage : à l’extérieur'],bOr,bEx,bEx+.6,{taille:48}); }
    else if(T>=q1){ /* le cercle de rayon 8 km ; trois loups et leur distance, sans position */
      cercleFA(c,...OQ,RQ,{trait:'#f8f9fa',lw:7,u:(T-q1-.2)/.8}); antenneFi99P(c,...OQ,zoom(T,q1+.2,.3)); if(T>=q1+.4) ecrire(c,'O',OQ[0]+36,OQ[1]+38,44,'#ff8787'); rayonFi99P(c,OQ,270,RQ,`8${NBSP}km`,zoom(T,aHu,.35));
      for(const [i,nom,coul,tN,tK,km] of [[0,'Brume','#ced4da',aBr,aCi,5],[1,'Orage','#495057',aOr,aDi,10],[2,'Givre','#868e96',aGi,aHu2,8]]){ if(T<tN) continue; const x=-85+i*195;
        c.fillStyle='#343a40'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,538,180,180,16); c.fill(); c.stroke(); teteLoupFi99P(c,x+90,585,30,{z:zoom(T,tN,.35),coul}); ecrire(c,nom,x+90,648,40,'#f8f9fa');
        if(T>=tK) ecrire(c,`${km}${NBSP}km`,x+90,694,42*Math.min(1,zoom(T,tK,.35)),'#ffd43b'); } }
    else if(T>=l3){ /* à 8 km ou moins : le disque */
      carteFi99P(c,140,100,760,590); disqueFi99P(c,...OL,RL,(T-wMo)/.8); cercleFA(c,...OL,RL,{trait:'#1864ab',lw:8}); antenneFi99P(c,...OL); ecrire(c,'O',OL[0]-34,OL[1]+34,48,'#c92a2a');
      if(T>=wHu&&T<wDq) rayonFi99P(c,OL,30,RL,`8${NBSP}km`,zoom(T,wHu,.35));
      if(T<wDq) et(c,T,wMo,`8${NBSP}km ou moins${NBSP}?`,520,55,52,ORANGE); else et(c,T,wDq,`8${NBSP}km ou moins${NBSP}: le disque`,520,55,52,VERT,1);
      if(T>=wLo) for(const [a,f] of [[120,.5],[250,.7],[340,.35]]){ const P=posAFi99P(OL,a,RL*f); teteLoupFi99P(c,...P,26,{z:zoom(T,wLo,.35)}); } }
    else if(T>=l2){ /* les points forment un cercle */
      carteFi99P(c,140,100,760,590); cercleFA(c,...OL,RL,{trait:'#1864ab',lw:8,u:(T-vCe+.1)/.9,depart:0}); antenneFi99P(c,...OL); ecrire(c,'O',OL[0]-34,OL[1]+34,48,'#c92a2a');
      if(T>=vDi) rayonFi99P(c,OL,-30,RL,`8${NBSP}km`,1,T>=vRa?1:0);
      if(T<vDi) et(c,T,vCe,`un cercle${NBSP}!`,520,55,56,VERT,1); else if(T<vRa) et(c,T,vDi,`tous à 8${NBSP}km du centre O`,520,55,52,BLEU); else et(c,T,vRa,`8${NBSP}km : le rayon`,520,55,56,ORANGE,1); }
    else if(T>=l1){ /* l'antenne en O ; les points à 8 km exactement */
      carteFi99P(c,140,100,760,590); antenneFi99P(c,...OL,zoom(T,l1+.2,.35)); if(T>=uO) ecrire(c,'O',OL[0]-34,OL[1]+34,48*Math.min(1,zoom(T,uO,.35)),'#c92a2a');
      const n=nPts(T), aR=T<uMa?0:-(n-1)*10; if(T>=uHu) rayonFi99P(c,OL,aR,RL,`8${NBSP}km`,zoom(T,uHu,.35));
      c.fillStyle='#c92a2a'; for(let i=0;i<n;i++){ const P=posAFi99P(OL,-i*10,RL); c.beginPath(); c.arc(...P,9,0,7); c.fill(); }
      if(T<uHu2) et(c,T,uHu,`elle capte jusqu’à 8${NBSP}km`,520,55,52,BLEU); else if(T<uDe) et(c,T,uHu2,`tous les points à 8${NBSP}km`,520,55,52,ORANGE); else et(c,T,uDe,`regarde ce qu’ils dessinent${NBSP}!`,520,55,52,VERT,1); }
    else { /* l'accroche : la forêt enneigée, Livia, le loup au loin */
      foretFi99P(c); loupFi99P(c,T,860,520,.62); liviaFi99P(c,T,180,700,.82,{salut:T<finTitre+1.6});
      if(T>=tCo){ ondesFi99P(c,T,860-90*.62,520-210*.62,1); }
      if(T>=tSi) ondesFi99P(c,T,180+112*.82,700-600*.82,-1);
      et(c,T,finTitre+.08,'Livia',180,55,56,BLEU); if(T<tCo) et(c,T,m0('étudie'),'spécialiste des loups',640,55,52,VERT); else et(c,T,tCo,'un collier émetteur',820,210,48,ORANGE);
      if(T>=tDi) et(c,T,tDi,`jusqu’à une certaine distance`,640,660,48,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Quel loup est',mq1('Quel'),mq1('loup'),mq1('est')),ph(`sur le cercle${NBSP}?`,mq1('sur'),mq1('le',2),mq1('cercle'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`Brume, à 5${NBSP}km`,'Brume'],[`Orage, à 10${NBSP}km`,'Orage'],[`Givre, à 8${NBSP}km`,'Givre']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('Givre, sur le cercle',bGi,mr1('sur'),mr1('le'),bCe)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Neige est',cNe,mq2('est')),ph(`à 6${NBSP}km${NBSP}: où${NBSP}?`,mq2('à'),cSi,cOu)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Dans le disque','dans'],['Sur le cercle','sur'],['Hors du disque','hors']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('dans le disque',mr2('dans'),mr2('le'),mr2('disque'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,vRa+.6,'Cercle<br>ou disque ?');
  return { clips,FIN,titre:"Les colliers émetteurs des loups",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
