/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 87 : « Le pont de la conductrice de pont » (micro angle_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-angles-defi-paysage.json.
   Agathe, conductrice de pont basculant (cabine vitrée, gilet jaune) ; un voilier passe ; un pélican (grand bec à poche) occupe le meilleur poteau.
   La route se lève : angle aigu, puis droit avec l'eau ; baissée, elle prolonge le quai : angle plat. Frise : aigu, droit, obtus, plat.
   Q1 : deux angles droits collés → C (un angle plat). Q2 : M aigu, N obtus, P droit, du plus fermé au plus ouvert → B (M, P, N).
   Questions et réponses à x < 512. Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As87P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs87P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs87P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const radAs87P=d=>d*Math.PI/180, lisseAs87P=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* L'ARC d'un angle de sommet S, de a1 à a2 degrés (sens inverse des aiguilles, 90 = vers le haut) ; u = il se trace */
function arcAs87P(c,S,a1,a2,r,{u=1,coul='#ffd43b',lw=7}={}){ if(!(u>0)) return; u=Math.min(1,u); const b=a1+(a2-a1)*u; c.save();
  c.fillStyle='rgba(255,224,102,.3)'; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,-radAs87P(a1),-radAs87P(b),true); c.closePath(); c.fill();
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.arc(S[0],S[1],r,-radAs87P(a1),-radAs87P(b),true); c.stroke(); c.restore(); }
/* Un ANGLE à la craie : sommet S, côtés vers a1 et a2 (degrés), longueur L ; arc de rayon r ; carré si droit */
function angleCAs87P(c,T,t,S,a1,a2,L,r,{coul='#f8f9fa',carre=false}={}){ if(T<t) return; const u=Math.min(1,(T-t)/.45); c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round';
  for(const a of [a1,a2]){ c.beginPath(); c.moveTo(...S); c.lineTo(S[0]+L*u*Math.cos(radAs87P(a)),S[1]-L*u*Math.sin(radAs87P(a))); c.stroke(); } c.restore();
  if(carre) codeFA(c,S,[S[0]+Math.cos(radAs87P(a1)),S[1]-Math.sin(radAs87P(a1))],[S[0]+Math.cos(radAs87P(a2)),S[1]-Math.sin(radAs87P(a2))],{t:r*.5,u:(T-t-.3)/.4}); else arcAs87P(c,S,a1,a2,r,{u:(T-t-.3)/.4});
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(...S,9,0,7); c.fill(); }
/* Un trait orange qui s'allume, de S vers Q */
function lueurTraitAs87P(c,S,Q,u){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.lineCap='round'; for(const [w,coul] of [[30,'rgba(255,146,43,.35)'],[12,'#ff922b']]){ c.strokeStyle=coul; c.lineWidth=w; c.beginPath(); c.moveTo(...S); c.lineTo(S[0]+(Q[0]-S[0])*u,S[1]+(Q[1]-S[1])*u); c.stroke(); } c.restore(); }
/* Le TABLIER du pont basculant : articulé en Hg, longueur L, levé de b degrés ; la route (dessus) passe par Hg */
function tablierAs87P(c,Hg,L,b,s=1,garde=true){ c.save(); c.translate(...Hg); c.rotate(-radAs87P(b)); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.rect(0,0,L,30*s); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(0,0,L,10*s); c.strokeStyle='#f8f9fa'; c.lineWidth=4*s; c.setLineDash([26*s,22*s]); c.beginPath(); c.moveTo(20*s,5*s); c.lineTo(L-10*s,5*s); c.stroke(); c.setLineDash([]);
  if(garde){ c.strokeStyle='#e03131'; c.lineWidth=4*s; c.beginPath(); c.moveTo(6*s,-34*s); c.lineTo(L-6*s,-34*s); c.stroke(); for(let k=6*s;k<L;k+=38*s){ c.beginPath(); c.moveTo(k,0); c.lineTo(k,-34*s); c.stroke(); } }
  c.restore(); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(Hg[0],Hg[1]+14*s,17*s,0,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(Hg[0],Hg[1]+14*s,6*s,0,7); c.fill(); }
/* Un QUAI de pierre : de x0 à x1, dessus en y, bas en y2 ; la route au-dessus */
function quaiAs87P(c,x0,x1,y,y2){ c.fillStyle='#adb5bd'; c.fillRect(x0,y,x1-x0,y2-y); c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=3; for(let yy=y+30;yy<y2;yy+=30){ c.beginPath(); c.moveTo(x0,yy); c.lineTo(x1,yy); c.stroke(); for(let xx=x0+((yy/30)%2?20:50);xx<x1;xx+=60){ c.beginPath(); c.moveTo(xx,yy-30); c.lineTo(xx,yy); c.stroke(); } }
  c.fillStyle='#495057'; c.fillRect(x0,y,x1-x0,10); }
/* L'EAU du port, vaguelettes animées, à partir de y */
function eauAs87P(c,T,y,x0=-140,x1=1200){ c.fillStyle='#4dabf7'; c.fillRect(x0,y,x1-x0,820-y); c.strokeStyle='#d0ebff'; c.lineWidth=5; c.lineCap='round'; for(let l=0;l<4;l++) for(let i=0;i<9;i++){ const x=x0+((i*160+l*70+T*40)%(x1-x0)), yy=y+26+l*50; c.beginPath(); c.moveTo(x-26,yy); c.quadraticCurveTo(x-13,yy-12,x,yy); c.quadraticCurveTo(x+13,yy-12,x+26,yy); c.stroke(); } }
/* Le VOILIER : (x, yEau) la ligne de flottaison, s ; il tangue */
function voilierAs87P(c,T,x,yE,s){ c.save(); c.translate(x,yE); c.rotate(Math.sin(T*1.6)*.03); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-110,-40); c.lineTo(110,-40); c.lineTo(80,6); c.lineTo(-86,6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-100,-14,190,8);
  c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-40); c.lineTo(0,-300); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(6,-290); c.lineTo(100,-52); c.lineTo(6,-52); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(-6,-270); c.lineTo(-6,-56); c.lineTo(-92,-56); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(0,-300); c.lineTo(34,-290); c.lineTo(0,-280); c.closePath(); c.fill(); c.restore(); }
/* Le PÉLICAN posé, de profil : (x, yBas) les pattes, s, sens = 1 (bec vers la droite) ou -1 ; grand bec orange à poche (largeur ≈ 300 × s, hauteur ≈ 200 × s) */
function pelicanAs87P(c,T,x,yBas,s,sens=1){ c.save(); c.translate(x,yBas); c.scale(s*sens,s); c.lineJoin='round'; c.lineCap='round'; const BL='#f8f9fa', CO='#495057';
  c.strokeStyle='#f08c00'; c.lineWidth=7; for(const k of [-14,10]){ c.beginPath(); c.moveTo(k,-34); c.lineTo(k,-4); c.stroke(); c.beginPath(); c.moveTo(k-12,-2); c.lineTo(k+14,-2); c.stroke(); }
  c.fillStyle=BL; c.strokeStyle=CO; c.lineWidth=3.5; c.beginPath(); c.moveTo(-70,-54); c.lineTo(-104,-40); c.lineTo(-76,-74); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-4,-70,76,44,-.12,0,7); c.fill(); c.stroke();
  c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(-20,-76,58,28,-.2,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-74,-66); c.quadraticCurveTo(-60,-56,-36,-60); c.lineTo(-62,-76); c.closePath(); c.fill();
  c.strokeStyle=CO; c.lineWidth=36; c.beginPath(); c.moveTo(44,-92); c.quadraticCurveTo(76,-120,50,-150); c.quadraticCurveTo(34,-170,56,-182); c.stroke(); c.strokeStyle=BL; c.lineWidth=29; c.beginPath(); c.moveTo(44,-92); c.quadraticCurveTo(76,-120,50,-150); c.quadraticCurveTo(34,-170,56,-182); c.stroke();
  c.fillStyle=BL; c.strokeStyle=CO; c.lineWidth=3.5; c.beginPath(); c.arc(62,-186,25,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(50,-210,16,7,-.5,0,7); c.fill();
  const g=Math.sin(T*1.8)*4; c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.moveTo(78,-176); c.quadraticCurveTo(120,-104+g,190,-150); c.lineTo(214,-176); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(76,-196); c.lineTo(214,-180); c.quadraticCurveTo(222,-174,212,-170); c.lineTo(78,-178); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(68,-192,5.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(70,-194,1.8,0,7); c.fill(); c.restore(); }
/* Le POTEAU d'amarrage en bois : (x, yBas), hauteur h ; le pélican se pose dessus */
function poteauAs87P(c,x,yBas,h){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(x-24,yBas-h,48,h,8); c.fill(); c.stroke(); c.fillStyle='#a0612b'; c.beginPath(); c.ellipse(x,yBas-h,24,8,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(x-26,yBas-h*.4); c.lineTo(x+26,yBas-h*.4); c.stroke(); }
/* AGATHE, conductrice de pont : veste bleu marine, gilet jaune à bandes, casque audio ; salut = la main droite levée qui s'agite */
function agatheAs87P(c,T,x,yBas,s,{salut=false}={}){ const v=Math.sin(T*7)*14; persoAs87P(c,x,yBas,s,{haut:'#1c3f7a',tablier:'#fcc419',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008',coupe:'long',brasD:salut?[[100,-360],[128+v,-452]]:[[92,-290],[66,-240]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#ced4da'; c.fillRect(-44,-300,88,12); c.fillRect(-44,-250,88,12); c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.arc(0,-470,48,Math.PI*1.08,Math.PI*1.92); c.stroke();
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*44-9,-482,18,30,6); c.fill(); } c.lineWidth=4; c.beginPath(); c.moveTo(-44,-460); c.quadraticCurveTo(-40,-428,-14,-436); c.stroke(); c.restore(); }
/* Le PORT (accroche) : ciel, quais, cabine vitrée d'Agathe, pont qui se lève, voilier, pélican sur le poteau */
function portAs87P(c,T,b,xv){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,500); c.fillStyle='#fff'; for(const [a,h] of [[120,90],[620,60],[980,110]]){ c.beginPath(); c.arc(a,h,34,0,7); c.arc(a+40,h-10,40,0,7); c.arc(a+82,h,30,0,7); c.fill(); }
  eauAs87P(c,T,440); quaiAs87P(c,-140,380,420,560); quaiAs87P(c,760,1200,420,560);
  c.fillStyle='#868e96'; c.fillRect(70,330,16,90); c.fillRect(214,330,16,90); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(30,140,240,196,10); c.fill(); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(44,166,212,150,6); c.fill();
  c.save(); c.beginPath(); c.rect(44,166,212,150); c.clip(); agatheAs87P(c,T,150,520,.62,{salut:true}); c.restore(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; c.beginPath(); c.moveTo(70,176); c.lineTo(110,176+40); c.moveTo(214,176); c.lineTo(244,206); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(18,142); c.lineTo(150,96); c.lineTo(282,142); c.closePath(); c.fill();
  voilierAs87P(c,T,xv,665,.7); tablierAs87P(c,[380,420],380,b); poteauAs87P(c,1060,420,92); pelicanAs87P(c,T,1062,328,.62,-1); }
/* Le PONT sur l'ardoise : quai à gauche, eau, quai d'en face ; charnière Hg = [430, 470] ; b = levée (degrés) */
const HGAs87P=[430,470];
function pontAAs87P(c,T,b,{eauTrait=false,garde=true}={}){ eauAs87P(c,T,500,-140,1200); quaiAs87P(c,-100,430,470,600); quaiAs87P(c,822,1200,470,600);
  if(eauTrait){ c.save(); c.strokeStyle='#d0ebff'; c.lineWidth=6; c.setLineDash([18,14]); c.beginPath(); c.moveTo(HGAs87P[0],HGAs87P[1]); c.lineTo(800,HGAs87P[1]); c.stroke(); c.restore(); }
  tablierAs87P(c,HGAs87P,392,b,1,garde); }

FILMS['angles-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.725, '01-leve':11.075, '02-plat':7.74, '03-ordre':9.795, '04-question':16.5, '04b-reponse':12.26, '05-question':21.805, '05b-reponse':13.035, '06-appris':11.41, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['angles-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Agathe')-.08, tBo=m0('bouger'), tRo=m0('route'), tLe=m0('lève'), tAn=m0('angles');
  const uPe=m1('peine'), uEau=m1("l'eau"), uAi=m1('aigu'), uQu=m1('Quand'), uDr=m1('droite'), uDt=m1('droit'), uVo=m1('voilier');
  const vBa=m2('baissé'), vLi=m2('ligne'), vPl=m2('plat'), vRo=m2('route'), vQuai=m2('quai');
  const wFe=m3('fermé'), wOu=m3('ouvert'), wAi=m3('aigu'), wDr=m3('droit'), wOb=m3('obtus'), wPl=m3('plat'), wOr=m3('ordre');
  const aCo=mq1('colle'), aEn=mq1('ensemble');
  const bLe=mr1('Leurs'), bLi=mr1('ligne'), bPl=mr1('plat'), bA=mr1('A'), bPe=mr1('petit'), bIm=mr1('impossible'), bB=mr1('B'), bCo=mr1('compte'), bQu=mr1("qu'un",2);
  const cM=mq2('M'), cAi=mq2('aigu'), cN=mq2('N'), cOb=mq2('obtus'), cP=mq2('P'), cDr=mq2('droit'), cRa=mq2('Range-les'), cFe=mq2('fermé'), cOu=mq2('ouvert');
  const dAi=mr2('Aigu'), dDr=mr2('droit'), dOb=mr2('obtus'), dM=mr2('M'), dP=mr2('P'), dN=mr2('N'), dA=mr2('A'), dAl=mr2("l'alphabet"), dC=mr2('C'), dRa=mr2('range'), dEn=mr2("l'envers");
  const tA1=mA('Aigu'), tA2=mA('Deux'), tA3=mA('Et'), rep1=bLe-.12, rep2=dAi-.12;
  /* la levée du pont : un peu (aigu), puis toute droite */
  const leveeAcc=T=>T<tLe?0:50*lisseAs87P((T-tLe)/2.5), leveeL1=T=>T<uQu?36*lisseAs87P((T-l1)/1.6):36+54*lisseAs87P((T-uQu)/1.1);
  const V1=[250,380], V2=[250,300];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les angles',520,60,62,ORANGE); apprisAs87P(c,T,1,-30,200,['aigu < droit < obtus < plat'],tA1,{taille:62,coul:'#74c0fc'});
      apprisAs87P(c,T,2,-30,380,[`2 angles droits = 1 angle plat`],tA2,{taille:62});
      apprisAs87P(c,T,3,-30,560,['le nom suffit pour comparer'],tA3,{taille:62,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* la frise : M aigu, P droit, N obtus */
      angleCAs87P(c,T,dAi,[-30,250],0,40,150,56); angleCAs87P(c,T,dDr,[170,250],0,90,130,56,{carre:true}); angleCAs87P(c,T,dOb,[390,250],0,135,120,48);
      if(T>=dAi) ecrire(c,'aigu',40,310,46,'#74c0fc'); if(T>=dDr) ecrire(c,'droit',230,310,46,'#74c0fc'); if(T>=dOb) ecrire(c,'obtus',430,310,46,'#74c0fc');
      if(T>=dM) ecrire(c,'M',40,400,76*Math.min(1.08,zoom(T,dM,.35)),'#ffd43b'); if(T>=dP) ecrire(c,'P',230,400,76*Math.min(1.08,zoom(T,dP,.35)),'#ffd43b'); if(T>=dN) ecrire(c,'N',430,400,76*Math.min(1.08,zoom(T,dN,.35)),'#ffd43b');
      piegeTA(c,T,'A',-54,530,['M, N, P : l’ordre','de l’alphabet'],dA,dA+.2,dAl+.3,{taille:50}); piegeTA(c,T,'C',-54,655,['N, P, M : à l’envers'],dC,dRa,dEn+.3,{taille:50}); }
    else if(T>=q2){ /* M : aigu, N : obtus, P : droit — aucun dessin */
      quaiAs87P(c,360,520,700,740); agatheAs87P(c,T,440,700,.52);
      if(T>=cM) ecrire(c,'M',40,150,74,'#ffd43b'); if(T>=cAi) ecrire(c,`:${NBSP}aigu`,90,150,64,CRAIE.blanc,'left');
      if(T>=cN) ecrire(c,'N',40,260,74,'#ffd43b'); if(T>=cOb) ecrire(c,`:${NBSP}obtus`,90,260,64,CRAIE.blanc,'left');
      if(T>=cP) ecrire(c,'P',40,370,74,'#ffd43b'); if(T>=cDr) ecrire(c,`:${NBSP}droit`,90,370,64,CRAIE.blanc,'left');
      if(T>=cFe) ecrire(c,'du plus fermé',150,520,52,'#ffc078'); if(T>=cOu) ecrire(c,`au plus ouvert${NBSP}?`,150,592,52,'#ffc078'); }
    else if(T>=rep1){ /* deux angles droits collés = un angle plat */
      equerreFA(c,V2[0],V2[1],{a:0,sens:1,L1:220,L2:150}); equerreFA(c,V2[0],V2[1],{a:180,sens:-1,L1:220,L2:150});
      codeFA(c,V2,[V2[0]+1,V2[1]],[V2[0],V2[1]-1],{t:30}); codeFA(c,V2,[V2[0]-1,V2[1]],[V2[0],V2[1]-1],{t:30}); c.save(); c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.moveTo(V2[0],V2[1]); c.lineTo(V2[0],V2[1]-32); c.stroke(); c.restore();
      lueurTraitAs87P(c,V2,[V2[0]+220,V2[1]],(T-bLi)/.5); lueurTraitAs87P(c,V2,[V2[0]-220,V2[1]],(T-bLi)/.5);
      if(T>=bPl) arcAs87P(c,V2,0,180,88,{u:(T-bPl)/.6});
      ligneTA(c,T,215,385,[['droit',bPl],['+',bPl,J],['droit',bPl],['=',bPl],['plat',bPl,OK]],64,{maxW:560});
      piegeTA(c,T,'A',-54,515,['aigu : plus petit','qu’un seul angle droit'],bA,bPe,bIm+.3,{taille:48}); piegeTA(c,T,'B',-54,645,['droit : un seul','des deux'],bB,bCo,bQu+.3,{taille:48}); }
    else if(T>=q1){ /* deux équerres, angle droit contre angle droit */
      if(T>=aCo){ const g=1-lisseAs87P((T-aCo)/.8); equerreFA(c,V1[0]+60*g,V1[1],{a:0,sens:1,L1:240,L2:165}); equerreFA(c,V1[0]-60*g,V1[1],{a:180,sens:-1,L1:240,L2:165});
        codeFA(c,[V1[0]+60*g,V1[1]],[V1[0]+60*g+1,V1[1]],[V1[0]+60*g,V1[1]-1],{t:30,u:(T-aCo)/.4}); codeFA(c,[V1[0]-60*g,V1[1]],[V1[0]-60*g-1,V1[1]],[V1[0]-60*g,V1[1]-1],{t:30,u:(T-aCo)/.4}); if(T>=aCo+.4){ c.save(); c.strokeStyle='#e03131'; c.lineWidth=5; for(const sg of [1,-1]){ c.beginPath(); c.moveTo(V1[0]+sg*60*g,V1[1]); c.lineTo(V1[0]+sg*60*g,V1[1]-32); c.stroke(); } c.restore(); } }
      quaiAs87P(c,-20,140,700,740); agatheAs87P(c,T,60,700,.55); et(c,T,aEn,`les deux ensemble${NBSP}: ?`,250,70,52,ORANGE); }
    else if(T>=l3){ /* du plus fermé au plus ouvert */
      angleCAs87P(c,T,wAi,[-60,400],0,40,210,74); angleCAs87P(c,T,wDr,[240,400],0,90,190,74,{carre:true}); angleCAs87P(c,T,wOb,[680,400],0,135,150,58); angleCAs87P(c,T,wPl,[990,400],0,180,120,58);
      if(T>=wAi) ecrire(c,'aigu',40,470,54,'#74c0fc'); if(T>=wDr) ecrire(c,'droit',335,470,54,'#74c0fc'); if(T>=wOb) ecrire(c,'obtus',720,470,54,'#74c0fc'); if(T>=wPl) ecrire(c,'plat',990,470,54,'#74c0fc');
      if(T>=wOr) for(const x of [190,495,850]) ecrire(c,'<',x,300,80*Math.min(1.08,zoom(T,wOr,.35)),'#ffd43b');
      if(T>=wFe){ const u=Math.min(1,(T-wFe)/1); c.save(); c.strokeStyle='#ffc078'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-50,580); c.lineTo(-50+1150*u,580); c.stroke(); if(u>=1){ c.fillStyle='#ffc078'; c.beginPath(); c.moveTo(1120,580); c.lineTo(1090,560); c.lineTo(1090,600); c.closePath(); c.fill(); } c.restore(); }
      et(c,T,wFe,'plus fermé',100,660,52,ROSE); et(c,T,wOu,'plus ouvert',940,660,52,VERT); }
    else if(T>=l2){ /* le pont baissé : la route prolonge le quai, angle plat */
      const b=T<vBa?90:90*(1-lisseAs87P((T-vBa)/.9)); pontAAs87P(c,T,b,{garde:T<vPl}); poteauAs87P(c,1060,470,92); pelicanAs87P(c,T,1062,378,.62,-1);
      lueurTraitAs87P(c,HGAs87P,[-80,HGAs87P[1]],(T-vQuai)/.5); lueurTraitAs87P(c,HGAs87P,[810,HGAs87P[1]],(T-vRo)/.5);
      if(T>=vPl) arcAs87P(c,HGAs87P,0,180,96,{u:(T-vPl)/.6});
      et(c,T,vLi,'une ligne bien droite',430,150,56,BLEU); et(c,T,vPl,'angle plat',430,280,60,VERT,1); }
    else if(T>=l1){ /* la route se lève : aigu, puis droit */
      const b=leveeL1(T), xv=T<uVo?950:950-270*lisseAs87P((T-uVo)/1.6);
      pontAAs87P(c,T,b,{eauTrait:T>=uEau}); poteauAs87P(c,1060,470,92); pelicanAs87P(c,T,1062,378,.62,-1); voilierAs87P(c,T,xv,700,.62);
      if(T<uDt) arcAs87P(c,HGAs87P,0,b,110,{u:T>=uAi?1:0}); else { const K=[HGAs87P[0]+30,HGAs87P[1]]; codeFA(c,K,[K[0]+1,K[1]],[K[0],K[1]-1],{t:46,u:(T-uDt)/.4}); }
      if(T>=uEau) ecrire(c,'l’eau',520,555,50,'#e7f5ff');
      if(T<uDr) et(c,T,uAi,'angle aigu',150,150,58,ORANGE,1); else et(c,T,uDt,'angle droit',150,150,58,VERT,1); }
    else { /* l'accroche : le port */
      const xv=950; portAs87P(c,T,leveeAcc(T),xv);
      et(c,T,finTitre+.08,'Agathe',150,55,56,BLEU); et(c,T,tBo,'conductrice de pont',580,55,50,VERT);
      if(T<tAn) et(c,T,tRo,`la route se lève${NBSP}!`,600,630,50,ORANGE); else et(c,T,tAn,`des angles${NBSP}!`,600,630,54,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Quel angle',mq1('Quel'),mq1('angle')),ph(`forment-ils ensemble${NBSP}?`,mq1('forment-ils'),aEn)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un angle aigu','angle',2],['Un angle droit','angle',3],['Un angle plat','angle',4]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('un angle plat',mr1('un'),mr1('angle'),bPl)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Range-les',cRa),ph('du plus fermé',mq2('du',2),mq2('plus'),cFe),ph(`au plus ouvert${NBSP}!`,mq2('au'),mq2('plus',2),cOu)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['M, N, P','M',2],['M, P, N','M',3],['N, P, M','N',4]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('M, P, N',dM,dP,dN)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,uDt+.6,'Le défi<br>des angles');
  return { clips,FIN,titre:"Le pont de la conductrice de pont",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
