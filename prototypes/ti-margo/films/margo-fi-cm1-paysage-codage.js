/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 98 : « Les pièces du technicien en impression 3D » (micro figure_codage), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-codage-paysage.json.
   Antonin, technicien en impression 3D (blouse grise, lunettes de protection), surveille une imprimante qui dépose un fil orange couche après couche ; un furet (masque sombre) file avec une petite pièce.
   Codes sur un plan bleu : petit carré = angle droit ; mêmes petits traits = même longueur ; un dessin de travers : je crois le code, pas mes yeux.
   Q1 : petit carré au coin E → A (un angle droit). Q2 : RS = 7 cm, SU = 9 cm, [RS] et [UV] un trait, [SU] deux traits → C (UV = 7 cm).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi98P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi98P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisFi98P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const lisseFi98P=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
const sUFi98P=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
/* Le PLAN BLEU (papier d'atelier quadrillé) : x, y, w, h */
function planFi98P(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x+10,y+12,w,h,14); c.fill(); c.fillStyle='#1c4f8a'; c.strokeStyle='#a5d8ff'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.roundRect(x,y,w,h,14); c.clip(); c.strokeStyle='rgba(165,216,255,.2)'; c.lineWidth=2; for(let xx=x+30;xx<x+w;xx+=30){ c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+h); c.stroke(); } for(let yy=y+30;yy<y+h;yy+=30){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); } c.restore(); }
/* Une PIÈCE dessinée au trait blanc sur le plan : pts ; u = tracé */
function pieceFi98P(c,pts,u=1,coul='#f8f9fa'){ if(!(u>0)) return; figureFA(c,pts,{coul:'rgba(255,255,255,.12)',trait:coul,lw:8,u,ombre:false}); }
/* LES PETITS TRAITS de codage au milieu de [AB] : n traits, u = apparition, lueur = halo */
function traitsFi98P(c,A,B,n,u=1,lueur=0){ if(!(u>0)) return; const m=sUFi98P(A,B,.5), dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), tx=dx/L, ty=dy/L, nx=-ty, ny=tx, k=Math.min(1,u)*20;
  c.save(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(...m,34,0,7); c.fill(); } c.strokeStyle='#ff6b6b'; c.lineWidth=7; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, px=m[0]+tx*o, py=m[1]+ty*o; c.beginPath(); c.moveTo(px-nx*k,py-ny*k); c.lineTo(px+nx*k,py+ny*k); c.stroke(); } c.restore(); }
/* Une LETTRE de sommet, posée à côté du point (décalée de (dx, dy)) */
function lettreFi98P(c,T,t,s,P,dx,dy,taille=50){ if(T<t) return; ecrire(c,s,P[0]+dx,P[1]+dy,taille*Math.min(1,zoom(T,t,.35)),'#ffd43b'); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(...P,9,0,7); c.fill(); }
/* ANTONIN, technicien : blouse grise, lunettes de protection sur le front, gants bleus ; salut = la main levée */
function antoninFi98P(c,T,x,yBas,s,{salut=false}={}){ const v=Math.sin(T*7)*14; persoFi98P(c,x,yBas,s,{haut:'#868e96',tablier:'#ced4da',bas:'#343a40',peau:'#f1c27d',cheveux:'#b5651d',coupe:'court',brasD:salut?[[100,-360],[128+v,-452]]:[[92,-290],[66,-240]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#1c7ed6'; for(const p of (salut?[[-58,-236],[128+v,-452]]:[[-58,-236],[66,-240]])){ c.beginPath(); c.arc(...p,17,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(-42,-490); c.lineTo(42,-490); c.stroke(); c.fillStyle='rgba(165,216,255,.85)'; c.strokeStyle='#343a40'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*20-16,-502,32,24,8); c.fill(); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(-30,-330,26,8); c.fillStyle='#e67700'; c.fillRect(-26,-346,6,18); c.restore(); }
/* L'IMPRIMANTE 3D : cadre, plateau, buse qui va et vient ; la pièce orange grandit couche par couche (n couches) */
function imprimanteFi98P(c,T,x,yBas,w,h,n){ c.fillStyle='#343a40'; c.fillRect(x,yBas-h,16,h); c.fillRect(x+w-16,yBas-h,16,h); c.fillRect(x,yBas-h,w,18); c.fillRect(x-10,yBas-20,w+20,20);
  c.fillStyle='#adb5bd'; c.fillRect(x+40,yBas-46,w-80,14); const L=Math.floor(n), cx=x+w/2, lw=w*.42;
  for(let i=0;i<L;i++){ c.fillStyle=i%2?'#fd7e14':'#ff922b'; const k=i<6?1:1-(i-6)*.09; c.fillRect(cx-lw/2*k,yBas-46-(i+1)*14,lw*k,14); }
  const yb=yBas-46-(L+1)*14-34, xb=cx+Math.sin(T*3.2)*lw*.45; c.fillStyle='#495057'; c.fillRect(x+16,yb-10,w-32,12); c.fillStyle='#212529'; c.beginPath(); c.roundRect(xb-26,yb-24,52,40,6); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(xb-10,yb+16); c.lineTo(xb+10,yb+16); c.lineTo(xb,yb+32); c.closePath(); c.fill(); c.strokeStyle='#fd7e14'; c.lineWidth=5; c.beginPath(); c.moveTo(xb,yb+32); c.lineTo(xb,yb+46); c.stroke();
  c.strokeStyle='#ff922b'; c.lineWidth=4; c.beginPath(); c.moveTo(x+w+20,yBas-h+40); c.quadraticCurveTo(x+w+50,yBas-h+80,xb+20,yb-20); c.stroke(); c.fillStyle='#fd7e14'; c.beginPath(); c.arc(x+w+40,yBas-h+40,34,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.arc(x+w+40,yBas-h+40,10,0,7); c.fill(); }
/* Le FURET, de profil, tête vers la gauche : corps long et souple, masque sombre autour des yeux ; piece = une petite pièce orange dans la gueule */
function furetFi98P(c,T,x,yBas,s,piece=true){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const o=Math.sin(T*14)*6, F='#e9d3a8', B='#6b4f1d';
  c.strokeStyle=B; c.lineWidth=14; for(const [k,p] of [[-60,o],[-30,-o],[70,-o],[100,o]]){ c.beginPath(); c.moveTo(k,-30); c.lineTo(k+p,-4); c.stroke(); }
  c.strokeStyle=B; c.lineWidth=22; c.beginPath(); c.moveTo(120,-44); c.quadraticCurveTo(190,-50,214,-80+o); c.stroke();
  c.fillStyle=F; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.ellipse(20,-48,110,30,0,0,7); c.fill(); c.stroke(); c.fillStyle=B; c.beginPath(); c.ellipse(60,-58,70,18,0,0,7); c.fill();
  c.fillStyle=F; c.beginPath(); c.ellipse(-104,-60,40,28,-.15,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-136,-62); c.lineTo(-160,-52); c.lineTo(-132,-44); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f06595'; c.beginPath(); c.arc(-160,-52,6,0,7); c.fill();
  c.fillStyle=B; c.beginPath(); c.ellipse(-112,-70,26,11,-.15,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-116,-70,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-114,-72,2,0,7); c.fill();
  c.fillStyle=F; c.strokeStyle=B; c.beginPath(); c.arc(-90,-88,11,0,7); c.fill(); c.stroke();
  if(piece){ c.fillStyle='#fd7e14'; c.strokeStyle='#a33a00'; c.lineWidth=3; c.beginPath(); c.roundRect(-176,-58,34,30,4); c.fill(); c.stroke(); }
  c.restore(); }
/* L'ATELIER : mur, étagère de bobines, établi */
function atelierFi98P(c){ c.fillStyle='#e9ecef'; c.fillRect(-140,-60,1340,880); c.fillStyle='#dee2e6'; for(let x=-140;x<1200;x+=120) c.fillRect(x,-60,4,560);
  c.fillStyle='#8a5a2b'; c.fillRect(620,230,420,16); for(const [x,col] of [[660,'#fd7e14'],[730,'#4dabf7'],[800,'#69db7c'],[870,'#f06595'],[940,'#fcc419'],[1000,'#fd7e14']]){ c.fillStyle=col; c.beginPath(); c.arc(x,204,26,0,7); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.arc(x,204,8,0,7); c.fill(); }
  c.fillStyle='#ced4da'; c.fillRect(-140,500,1340,320); c.fillStyle='#a0612b'; c.fillRect(-140,470,1340,36); c.fillStyle='#8a5a2b'; c.fillRect(-140,500,1340,10); }
/* Les points de la pièce RSUV (Q2) et de la pièce au coin E (Q1) */
const RFi98P=[20,360], SFi98P=[230,360], UFi98P=[292,97], VFi98P=[87,142];
const PEFi98P=[[0,480],[300,480],[300,300],[150,170],[0,230]];

FILMS['codage']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':15.7, '01-carre':8.87, '02-traits':10.965, '03-croire':8.55, '04-question':16.075, '04b-reponse':14.085, '05-question':22.825, '05b-reponse':13.85, '06-appris':9.31, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['codage'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:56px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Antonin')-.08, tIm=m0('imprimantes'), tCo=m0('couche'), tFu=m0('furet'), tAu=m0('autre'), tPl=m0('plan');
  const uCo=m1('codes'), uCa=m1('carré'), uAn=m1('angle');
  const vTr=m2('traits'), vLo=m2('longueur'), vT1=m2('trait'), vT2=m2('trait',2), vD1=m2('Deux'), vD2=m2('deux',2);
  const wTr=m3('travers'), wCr=m3('crois'), wYe=m3('yeux');
  const aCa=mq1('carré'), aE=mq1('E'), aCo=mq1('code');
  const bCa=mr1('carré'), bAn=mr1('angle'), bDr=mr1('droit'), bPo=mr1('Pour'), bPe=mr1('petits'), bTr=mr1('traits'), bTo=mr1('trompe'), bCn=mr1('coin'), bPi=mr1('pièce');
  const cCo=mq2('côté'), cSe=mq2('sept'), cS2=mq2('S',2), cNe=mq2('neuf'), cTr=mq2('traits'), cU=mq2('U',2);
  const dCo=mr2('code'), dSe=mr2('sept'), dA=mr2('A'), dDe=mr2('deux'), dTr=mr2('traits'), dB=mr2('B'), dAd=mr2('additionne'), dCt=mr2('côtés');
  const tA1=mA('Le'), tA2=mA('Les'), tA3=mA('Et'), rep1=mr1('Réponse')-.12, rep2=mr2('Réponse')-.12;
  const PLAN=[[300,240],[760,240],[760,520],[300,520]], TRAV=[[330,230],[720,262],[702,572],[300,544]];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le codage',520,60,62,ORANGE);
      apprisFi98P(c,T,1,-30,200,['petit carré : angle droit'],tA1,{taille:62,coul:'#74c0fc'});
      apprisFi98P(c,T,2,-30,380,['mêmes traits : même longueur'],tA2,{taille:62});
      apprisFi98P(c,T,3,-30,560,['je crois le code, pas mes yeux'],tA3,{taille:62,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* même code que RS : UV = 7 cm */
      pieceFi98P(c,[RFi98P,SFi98P,UFi98P,VFi98P]); const l=T>=dCo?.5+.5*Math.sin((T-dCo)*8):0;
      traitsFi98P(c,RFi98P,SFi98P,1,1,T>=dCo&&T<dSe+1?l:0); traitsFi98P(c,SFi98P,UFi98P,2,1,0); traitsFi98P(c,UFi98P,VFi98P,1,1,T>=dCo&&T<dSe+1?l:0);
      for(const [t,s,P,dx,dy] of [[0,'R',RFi98P,-28,34],[0,'S',SFi98P,30,34],[0,'U',UFi98P,36,-22],[0,'V',VFi98P,-34,-26]]) lettreFi98P(c,T,t,s,P,dx,dy);
      ligneTA(c,T,-60,452,[['RS',rep2],['=',rep2],[`7${NBSP}cm`,rep2]],48,{align:'left'});
      ligneTA(c,T,-60,520,[['UV',dCo],['=',dSe],[`7${NBSP}cm`,dSe,OK]],56,{align:'left'});
      piegeTA(c,T,'A',-54,600,['2 traits, pas 1'],dA,dDe,dTr+.3,{taille:48});
      piegeTA(c,T,'B',-54,670,[`7 + 7${NBSP}: on additionne`],dB,dAd,dCt+.3,{taille:48}); }
    else if(T>=q2){ /* la pièce RSUV et ses traits */
      pieceFi98P(c,[RFi98P,SFi98P,UFi98P,VFi98P],(T-cCo+.2)/1);
      if(T>=cCo+.8){ const l=T>=cTr&&T<cTr+1.4?.5+.5*Math.sin((T-cTr)*8):0; traitsFi98P(c,RFi98P,SFi98P,1,(T-cCo-.8)/.3,l); traitsFi98P(c,SFi98P,UFi98P,2,(T-cCo-.8)/.3,l); traitsFi98P(c,UFi98P,VFi98P,1,(T-cCo-.8)/.3,l); }
      lettreFi98P(c,T,cCo+.8,'R',RFi98P,-28,34); lettreFi98P(c,T,cCo+.8,'S',SFi98P,30,34); lettreFi98P(c,T,cCo+.8,'U',UFi98P,36,-22); lettreFi98P(c,T,cCo+.8,'V',VFi98P,-34,-26);
      ligneTA(c,T,-60,452,[['RS',cSe],['=',cSe],[`7${NBSP}cm`,cSe]],48,{align:'left'});
      ligneTA(c,T,-60,522,[['SU',cNe],['=',cNe],[`9${NBSP}cm`,cNe]],48,{align:'left'});
      ligneTA(c,T,-60,598,[['UV',cU],['=',cU],['?',cU+.1,J]],56,{align:'left'});
      c.fillStyle='#8a5a2b'; c.fillRect(372,700,136,14); antoninFi98P(c,T,440,700,.46); }
    else if(T>=rep1){ /* l'équerre entre dans le coin E */
      planFi98P(c,-85,100,450,440); pieceFi98P(c,PEFi98P); codeFA(c,PEFi98P[0],PEFi98P[1],PEFi98P[4],{t:36,lueur:T>=bAn?Math.min(1,(T-bAn)/.4):0}); lettreFi98P(c,T,0,'E',PEFi98P[0],-40,34);
      if(T>=bCa){ const g=1-lisseFi98P((T-bCa)/1); equerreFA(c,PEFi98P[0][0]+60*g,PEFi98P[0][1]-60*g,{a:0,sens:1,L1:200,L2:150,z:zoom(T,bCa,.3),lueurCoin:T>=bDr?1:0}); }
      et(c,T,bAn,`angle droit en E${NBSP}!`,200,55,50,VERT,1);
      piegeTA(c,T,'B',-54,600,['côtés égaux : des traits'],bPo,bPe,bTr+.3,{taille:48});
      piegeTA(c,T,'C',-54,670,['un seul coin est codé'],bTo-.3,bCn,bPi+.3,{taille:48}); }
    else if(T>=q1){ /* la pièce, le petit carré rouge au coin E */
      planFi98P(c,-85,100,450,440); pieceFi98P(c,PEFi98P,(T-q1-.2)/1);
      codeFA(c,PEFi98P[0],PEFi98P[1],PEFi98P[4],{t:36,u:(T-aCa)/.4,lueur:T>=aCa&&T<aCa+1.6?1:0}); lettreFi98P(c,T,aE,'E',PEFi98P[0],-40,34);
      et(c,T,aCo,`ce code${NBSP}: ?`,140,55,50,ORANGE); c.fillStyle='#8a5a2b'; c.fillRect(372,700,136,14); antoninFi98P(c,T,440,700,.46); }
    else if(T>=l3){ /* un plan de travers : je crois le code */
      planFi98P(c,140,110,760,520); pieceFi98P(c,TRAV);
      for(let i=0;i<4;i++){ const A=TRAV[i], B=TRAV[(i+1)%4], Pv=TRAV[(i+3)%4]; traitsFi98P(c,A,B,1,(T-l3-.3)/.3); codeFA(c,A,B,Pv,{t:34,u:(T-l3-.4)/.4}); }
      if(T>=wTr){ et(c,T,wTr,`de travers${NBSP}?`,520,60,52,ROSE); }
      if(T<wYe) et(c,T,wCr,'je crois le code',520,670,52,VERT,1); else et(c,T,wYe,`je crois le code, pas mes yeux${NBSP}!`,520,670,50,VERT,1);
      antoninFi98P(c,T,1020,560,.62); }
    else if(T>=l2){ /* mêmes traits, même longueur */
      planFi98P(c,140,110,760,520); pieceFi98P(c,PLAN);
      const [A,B,C,D]=PLAN, l1=T>=vT1&&T<vD1?1:0, l2=T>=vD1?1:0;
      traitsFi98P(c,A,B,1,(T-vT1)/.3,l1); traitsFi98P(c,D,C,1,(T-vT2)/.3,l1); traitsFi98P(c,B,C,2,(T-vD1)/.3,l2); traitsFi98P(c,A,D,2,(T-vD2)/.3,l2);
      if(T>=vTr&&T<vT1){ traitsFi98P(c,A,B,1,(T-vTr)/.3); }
      et(c,T,vLo,'mêmes traits = même longueur',520,60,52,ORANGE);
      if(T>=vT1){ et(c,T,m2('pareils'),'pareils',530,672,48,VERT); } if(T>=vD1){ et(c,T,m2('pareils',2),'pareils',30,380,44,VERT); }
      antoninFi98P(c,T,1030,600,.62); }
    else if(T>=l1){ /* le petit carré dans le coin : angle droit */
      planFi98P(c,140,110,760,520); pieceFi98P(c,PLAN,(T-l1-.2)/1.2);
      codeFA(c,PLAN[3],PLAN[2],PLAN[0],{t:46,u:(T-uCa)/.4,lueur:T>=uAn?1:0});
      et(c,T,uCo,'des codes',520,60,56,ORANGE); et(c,T,uAn,'angle droit',640,672,52,VERT,1);
      antoninFi98P(c,T,1030,600,.62); }
    else { /* l'accroche : l'atelier, l'imprimante, le furet */
      atelierFi98P(c); imprimanteFi98P(c,T,280,480,320,380,T<tCo?6:6+Math.min(8,(T-tCo)*1.6));
      const xf=T<tFu?1300:1250-900*lisseFi98P((T-tFu)/2.6); if(T>=tFu) furetFi98P(c,T,xf,670,.9,true);
      antoninFi98P(c,T,800,700,.82,{salut:T<finTitre+1.6});
      et(c,T,finTitre+.08,'Antonin',800,55,54,BLEU);
      if(T<tFu) et(c,T,tIm,'imprimante 3D',440,55,50,VERT); if(T>=tCo&&T<tFu) et(c,T,tCo,'couche par couche',440,650,50,ORANGE);
      if(T>=tAu&&T<tPl) et(c,T,tAu,`il en imprime une autre${NBSP}!`,440,650,48,ROSE); if(T>=tPl) et(c,T,tPl,'d’abord : lire le plan',440,650,50,BLEU,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Que veut dire',mq1('Que'),mq1('veut'),mq1('dire')),ph(`ce code${NBSP}?`,mq1('ce'),aCo)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un angle droit','angle'],['Deux côtés égaux','deux'],['Une pièce carrée','pièce']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('un angle droit',mr1('un'),bAn,bDr)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien mesure',mq2('combien'),mq2('mesure',3)),ph(`le côté UV${NBSP}?`,mq2('le',3),mq2('côté',3),cU)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`9${NBSP}cm`,'neuf',2],[`14${NBSP}cm`,'quatorze'],[`7${NBSP}cm`,'sept',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`UV = 7${NBSP}cm`,dCo,dSe,dSe)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,vD2+.8,'Lire<br>les codes');
  return { clips,FIN,titre:"Les pièces du technicien 3D",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
