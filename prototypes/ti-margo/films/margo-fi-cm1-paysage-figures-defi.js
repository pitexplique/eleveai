/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 100 : « Les énigmes du créateur de jeux d'évasion » (micro figure_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-figures-defi-paysage.json.
   Oscar, créateur de jeux d'évasion (gilet bordeaux, lampe frontale), dans une pièce mystérieuse : porte à cadenas, grand coffre, horloge ; un iguane en plâtre garde la porte.
   Énigme 1 : 3 côtés, 1 angle droit → triangle rectangle (on élimine). Énigme 2 : la maison découpée en un carré et un triangle. Énigme 3 : 2 petits rectangles + le grand = 3.
   Q1 : 4 côtés, 4 angles droits, côtés pas tous égaux → B (un rectangle). Q2 : carré et ses deux diagonales : 4 petits + 4 grands → C (8).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi100P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi100P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisFi100P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const lisseFi100P=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
/* La PIÈCE MYSTÉRIEUSE : murs violets en pierre, porte en bois à cadenas, horloge, lumière chaude */
function salleFi100P(c){ c.fillStyle='#3b2f5c'; c.fillRect(-140,-60,1340,880); c.strokeStyle='rgba(255,255,255,.07)'; c.lineWidth=3; for(let y=0;y<520;y+=60) for(let x=-140+(y/60%2)*60;x<1200;x+=120) c.strokeRect(x,y,120,60);
  c.fillStyle='#5c3a1e'; c.fillRect(-140,520,1340,300); c.strokeStyle='#3d2610'; c.lineWidth=3; for(let x=-140;x<1200;x+=90){ c.beginPath(); c.moveTo(x,520); c.lineTo(x-40,820); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#3d2610'; c.lineWidth=6; c.beginPath(); c.roundRect(900,170,190,350,[90,90,0,0]); c.fill(); c.stroke(); c.lineWidth=3; for(const x of [940,995,1050]){ c.beginPath(); c.moveTo(x,200); c.lineTo(x,520); c.stroke(); }
  cadenasFi100P(c,1040,370,1); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.arc(800,160,44,0,7); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(800,160); c.lineTo(800,131); c.moveTo(800,160); c.lineTo(822,171); c.stroke();
  const g=c.createRadialGradient(300,120,10,300,120,320); g.addColorStop(0,'rgba(255,224,102,.35)'); g.addColorStop(1,'rgba(255,224,102,0)'); c.fillStyle=g; c.fillRect(-140,-60,900,700); }
/* Un CADENAS doré : (x, y) le centre du corps, s ; ouvert = l'anse levée */
function cadenasFi100P(c,x,y,s=1,ouvert=0){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#adb5bd'; c.lineWidth=9; c.beginPath(); c.arc(0,-26-20*ouvert,20,Math.PI,0); c.lineTo(20,-12-20*ouvert); c.moveTo(-20,-26-20*ouvert); c.lineTo(-20,-12); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(-30,-16,60,46,8); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(0,4,6,0,7); c.fill(); c.fillRect(-3,4,6,14); c.restore(); }
/* Le GRAND COFFRE de bois cerclé : (x, y) coin haut gauche, w × h ; o = ouverture du couvercle (0 → 1), lueur dorée */
function coffreFi100P(c,x,y,w,h,o=0){ const hc=h*.32; if(o>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,o)})`; c.beginPath(); c.ellipse(x+w/2,y+hc,w*.48,hc*1.5,0,Math.PI,0); c.fill(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#3d2610'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y+hc,w,h-hc,8); c.fill(); c.stroke();
  c.save(); c.translate(x,y+hc); c.scale(1,1-1.6*Math.min(1,o)); c.beginPath(); c.roundRect(0,-hc,w,hc,[hc,hc,4,4]); c.fill(); c.stroke(); c.restore();
  c.fillStyle='#adb5bd'; for(const f of [.12,.84]) c.fillRect(x+w*f,y+hc,w*.06,h-hc); c.fillRect(x,y+hc+(h-hc)*.45,w,8); if(o<.3) cadenasFi100P(c,x+w/2,y+hc+18,.8,0); }
/* L'IGUANE EN PLÂTRE, sur un socle : de profil, tête vers la gauche ; crête sur le dos, fanon sous le cou, longue queue */
function iguaneFi100P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const P='#dee2e6', PF='#868e96';
  c.fillStyle='#adb5bd'; c.strokeStyle=PF; c.lineWidth=4; c.beginPath(); c.rect(-120,-60,240,60); c.fill(); c.stroke();
  c.fillStyle=P; c.beginPath(); c.moveTo(70,-90); c.quadraticCurveTo(180,-80,150,-140); c.quadraticCurveTo(140,-110,90,-112); c.closePath(); c.fill(); c.stroke();
  for(const k of [-70,-30,40,70]){ c.strokeStyle=PF; c.lineWidth=16; c.beginPath(); c.moveTo(k,-96); c.lineTo(k-8,-62); c.stroke(); c.strokeStyle=P; c.lineWidth=10; c.beginPath(); c.moveTo(k,-96); c.lineTo(k-8,-62); c.stroke(); }
  c.fillStyle=P; c.strokeStyle=PF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-108,92,28,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-80,-112); c.quadraticCurveTo(-110,-150,-160,-136); c.quadraticCurveTo(-176,-122,-160,-108); c.quadraticCurveTo(-120,-100,-84,-98); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-120,-104); c.quadraticCurveTo(-118,-70,-96,-96); c.fill(); c.stroke(); c.fillStyle=PF; for(let k=-110;k<60;k+=18){ c.beginPath(); c.moveTo(k,-128-(k<-80?6:0)); c.lineTo(k+7,-148-(k<-80?6:0)); c.lineTo(k+14,-128-(k<-80?6:0)); c.closePath(); c.fill(); }
  c.fillStyle='#495057'; c.beginPath(); c.arc(-140,-126,5,0,7); c.fill(); c.restore(); }
/* OSCAR, créateur de jeux d'évasion : gilet bordeaux, chemise blanche, lampe frontale, une enveloppe d'indice dans la main gauche */
function oscarFi100P(c,T,x,yBas,s,{salut=false}={}){ const v=Math.sin(T*7)*14; persoFi100P(c,x,yBas,s,{haut:'#f8f9fa',tablier:'#862e9c',bas:'#212529',peau:'#8d5524',cheveux:'#1a1008',coupe:'court',brasD:salut?[[100,-360],[128+v,-452]]:[[92,-290],[66,-240]],brasG:[[-96,-300],[-90,-246]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(-42,-486); c.lineTo(42,-486); c.stroke(); c.fillStyle='#fff3bf'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(0,-490,13,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(-140,-270,64,44); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-140,-270); c.lineTo(-108,-246); c.lineTo(-76,-270); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-108,-246,6,0,7); c.fill(); c.restore(); }
/* Une CARTE d'indice (papier jauni) : centre (x, y), texte */
function indiceFi100P(c,T,t,x,y,txt,taille=50){ if(T<t) return; const z=Math.min(1,zoom(T,t,.35)); c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+60; c.restore(); c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-taille*.8,w,taille*1.6,12); c.fill(); c.stroke(); ecrire(c,txt,0,2,taille,'#5c3a1e'); c.restore(); }
/* Une croix rouge sur une figure éliminée */
function croixFi100P(c,x,y,r,u){ if(!(u>0)) return; u=Math.min(1,u); c.save(); c.strokeStyle='#ff6b6b'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x-r+2*r*u,y-r+2*r*u); c.stroke(); if(u>.5){ const f=(u-.5)*2; c.beginPath(); c.moveTo(x+r,y-r); c.lineTo(x+r-2*r*f*1,y-r+2*r*f); c.stroke(); } c.restore(); }
const QDFi100P=[[0,120],[300,120],[300,420],[0,420]], CQFi100P=[150,270];

FILMS['figures-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.41, '01-indices':13.805, '02-decouper':11.465, '03-compter':11.635, '04-question':16.805, '04b-reponse':13.66, '05-question':18.275, '05b-reponse':16.085, '06-appris':10.07, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['figures-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:62px!important;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Oscar')-.08, tJe=m0('jeux'), tEn=m0('enfermés'), tEg=m0('énigmes'), tTu=m0('Tu');
  const uTr=m1('trois'), uEl=m1("J'élimine"), uAn=m1('angle'), uRe=m1('rectangle'), uLi=m1('lis');
  const vCo=m2('compliquée'), vTr=m2('trace'), vDe=m2('découpe'), vCa=m2('carré'), vTi=m2('triangle'), vSi=m2('simple');
  const wCo=m3('combien'), wDe=m3('Deux'), wPe=m3('petits'), wGr=m3('grand'), wTr=m3('Trois'), wCp=m3('compte');
  const aQu=mq1('côtés'), aDr=mq1('droits'), aEg=mq1('égaux'), aQs=mq1('Qui');
  const bQu=mr1('Quatre'), bDr=mr1('droits'), bDi=mr1('différents'), bRe=mr1('rectangle'), bCa=mr1('carré'), bEg=mr1('égaux'), bIn=mr1('indice'), bEl=mr1('élimine'), bOu=mr1("s'ouvre");
  const cCa=mq2('carré'), cDi=mq2('diagonales'), cTr=mq2('triangles'), cPe=mq2('petits'), cGr=mq2('grands');
  const dQu=mr2('Quatre'), dQu2=mr2('quatre',2), dGr=mr2('grands'), dHu=mr2('huit'), dA=mr2('A'), dOu=mr2('oublie'), dGr2=mr2('grands',2), dB=mr2('B'), dSe=mr2('seule'), dDg=mr2('diagonale'), dBr=mr2('Bravo');
  const tA1=mA('Je'), tA2=mA('Je',2), tA3=mA('Et'), rep1=mr1('Réponse')-.12, rep2=mr2('Réponse')-.12;
  /* les 4 petits triangles (centre + 2 sommets voisins) et les 4 grands (une moitié du carré) */
  const PT=[0,1,2,3].map(i=>[CQFi100P,QDFi100P[i],QDFi100P[(i+1)%4]]), GT=[[QDFi100P[0],QDFi100P[1],QDFi100P[2]],[QDFi100P[1],QDFi100P[2],QDFi100P[3]],[QDFi100P[2],QDFi100P[3],QDFi100P[0]],[QDFi100P[3],QDFi100P[0],QDFi100P[1]]];
  const COUL=['rgba(116,192,252,.75)','rgba(140,233,154,.75)','rgba(255,192,120,.75)','rgba(250,162,193,.75)'];
  /* les figures de l'énigme 1 : carré, rectangle, triangle équilatéral, triangle rectangle, losange */
  const FIG=[{p:[[-60,300],[100,300],[100,460],[-60,460]],tri:0},{p:[[160,320],[380,320],[380,450],[160,450]],tri:0},{p:[[440,460],[620,460],[530,304]],tri:1},{p:[[690,460],[860,460],[690,300]],tri:2},{p:[[1000,290],[1080,380],[1000,470],[920,380]],tri:0}];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'les défis des figures',520,60,58,ORANGE);
      apprisFi100P(c,T,1,-30,200,['un indice à la fois : j’élimine'],tA1,{taille:60,coul:'#74c0fc'});
      apprisFi100P(c,T,2,-30,380,['je découpe les figures compliquées'],tA2,{taille:60});
      apprisFi100P(c,T,3,-30,540,['je compte les petites,','puis les grandes'],tA3,{taille:60,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 4 petits, puis 4 grands : 8 */
      const tp=i=>dQu+i*.18, tg=i=>dGr+i*.45, fin=dHu+.3;
      if(T<dGr) PT.forEach((p,i)=>{ if(T>=tp(i)) figureFA(c,p,{coul:COUL[i],trait:'rgba(0,0,0,0)',lw:1,ombre:false,z:zoom(T,tp(i),.3)}); });
      else if(T<fin){ const i=Math.min(3,Math.floor((T-dGr)/.45)); figureFA(c,GT[i],{coul:'rgba(255,212,59,.6)',trait:'#ffd43b',lw:9,ombre:false}); }
      figureFA(c,QDFi100P,{coul:null,trait:'#f8f9fa',lw:8}); c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); c.moveTo(...QDFi100P[0]); c.lineTo(...QDFi100P[2]); c.moveTo(...QDFi100P[1]); c.lineTo(...QDFi100P[3]); c.stroke(); c.restore();
      ligneTA(c,T,150,500,[['4',dQu],['+',dQu2],['4',dQu2],['=',dHu],['8',dHu,OK]],88);
      piegeTA(c,T,'A',-54,595,['les petits seulement'],dA,dOu,dGr2+.3,{taille:48});
      piegeTA(c,T,'B',-54,672,['une seule diagonale'],dB,dSe,dDg+.3,{taille:48});
      if(T>=dBr) et(c,T,dBr,`Bravo, tu es libre${NBSP}!`,200,58,44,VERT,1); }
    else if(T>=q2){ /* un carré et ses deux diagonales */
      figureFA(c,QDFi100P,{coul:'rgba(255,255,255,.08)',trait:'#f8f9fa',lw:8,u:(T-cCa)/.8}); if(T>=cDi){ const u=Math.min(1,(T-cDi)/.6); c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(...QDFi100P[0]); c.lineTo(QDFi100P[0][0]+300*u,QDFi100P[0][1]+300*u); c.moveTo(...QDFi100P[1]); c.lineTo(QDFi100P[1][0]-300*u,QDFi100P[1][1]+300*u); c.stroke(); c.restore(); }
      et(c,T,cTr,`combien de triangles${NBSP}?`,190,510,46,ORANGE); if(T>=cPe) et(c,T,cPe,'petits et grands',150,600,46,BLEU);
      c.fillStyle='#8a5a2b'; c.fillRect(366,420,128,12); oscarFi100P(c,T,430,420,.42); }
    else if(T>=rep1){ /* les indices se cochent : le rectangle ; le coffre s'ouvre */
      coffreFi100P(c,-60,110,300,200,T>=bOu?(T-bOu)/.8:0);
      if(T>=bRe){ const R=[[290,150],[490,150],[490,280],[290,280]]; figureFA(c,R,{coul:'rgba(116,192,252,.35)',trait:'#f8f9fa',lw:7,ombre:false,z:zoom(T,bRe,.35)}); for(let i=0;i<4;i++) codeFA(c,R[i],R[(i+1)%4],R[(i+3)%4],{t:22,u:(T-bRe-.3)/.3}); }
      for(const [t,s,y] of [[bQu,'4 côtés',372],[bDr,'4 angles droits',438],[bDi,'côtés pas tous égaux',504]]){ ecrire(c,s,-10,y,42,'#f8f9fa','left'); marqueFA(c,-52,y,true,{s:44,u:(T-t)/.4,lw:9}); }
      piegeTA(c,T,'A',-54,598,['carré : 4 côtés égaux'],bCa,bEg,bEl+.3,{taille:48});
      piegeTA(c,T,'C',-54,676,['losange : 4 côtés égaux'],mr1('losange'),bEg,bEl+.3,{taille:48}); }
    else if(T>=q1){ /* le coffre et ses trois indices */
      coffreFi100P(c,-60,110,300,200,0);
      for(const [t,s,y] of [[aQu,'4 côtés',360],[aDr,'4 angles droits',420],[aEg,'côtés pas tous égaux',480]]) if(T>=t) ecrire(c,s,-10,y,42*Math.min(1,zoom(T,t,.35)),'#f8f9fa','left');
      if(T>=aQu) for(const y of [360,420,480]){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-52,y,10,0,7); c.fill(); }
      et(c,T,aQs,`qui suis-je${NBSP}?`,150,590,54,ORANGE); c.fillStyle='#8a5a2b'; c.fillRect(392,715,122,10); oscarFi100P(c,T,452,715,.38); }
    else if(T>=l3){ /* combien de rectangles ? 2 petits + le grand */
      const A=[260,200], B=[780,500], M=520;
      if(T>=wDe) figureFA(c,[[A[0],A[1]],[M,A[1]],[M,B[1]],[A[0],B[1]]],{coul:'rgba(116,192,252,.7)',trait:'rgba(0,0,0,0)',lw:1,ombre:false,z:zoom(T,wDe,.3)});
      if(T>=wPe) figureFA(c,[[M,A[1]],[B[0],A[1]],[B[0],B[1]],[M,B[1]]],{coul:'rgba(140,233,154,.7)',trait:'rgba(0,0,0,0)',lw:1,ombre:false,z:zoom(T,wPe,.3)});
      figureFA(c,[[A[0],A[1]],[B[0],A[1]],[B[0],B[1]],[A[0],B[1]]],{coul:null,trait:T>=wGr?'#ff922b':'#f8f9fa',lw:T>=wGr?14:8,lueurCotes:T>=wGr&&T<wTr?{0:1,1:1,2:1,3:1}:{}}); c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(M,A[1]); c.lineTo(M,B[1]); c.stroke(); c.restore();
      et(c,T,wCo,`combien de rectangles${NBSP}?`,520,60,52,ORANGE);
      ligneTA(c,T,520,592,[['2 petits',wDe],['+',wGr],['le grand',wGr],['=',wTr],['3',wTr,OK]],80);
      if(T>=wCp) et(c,T,wCp,'les petits, puis les grands',520,676,44,BLEU); }
    else if(T>=l2){ /* la maison découpée : un carré et un triangle */
      const d=T<vDe?0:40*lisseFi100P((T-vDe)/.8), S=[[390,360],[650,360],[650,620],[390,620]], Tr=[[390,360-d],[650,360-d],[520,170-d]];
      figureFA(c,S,{coul:T>=vDe?'rgba(116,192,252,.7)':'rgba(255,255,255,.12)',trait:'#f8f9fa',lw:8,ombre:false}); figureFA(c,Tr,{coul:T>=vDe?'rgba(255,192,120,.7)':'rgba(255,255,255,.12)',trait:'#f8f9fa',lw:8,ombre:false});
      if(T>=vTr&&T<vDe+.2){ const u=Math.min(1,(T-vTr)/.6); c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=7; c.setLineDash([18,12]); c.beginPath(); c.moveTo(330,360); c.lineTo(330+380*u,360); c.stroke(); c.restore(); }
      if(T>=vCa) ecrire(c,'un carré',520,490,52*Math.min(1,zoom(T,vCa,.35)),'#212529'); if(T>=vTi) ecrire(c,'un triangle',880,250,52*Math.min(1,zoom(T,vTi,.35)),'#ffc078');
      if(T<vSi) et(c,T,vCo,'une figure compliquée',520,60,52,ORANGE); else et(c,T,vSi,`plus simple${NBSP}!`,520,60,56,VERT,1);
      oscarFi100P(c,T,140,700,.62); }
    else if(T>=l1){ /* trois côtés, un angle droit : on élimine */
      indiceFi100P(c,T,uTr,250,140,'3 côtés'); indiceFi100P(c,T,uAn,780,140,'1 angle droit');
      FIG.forEach((f,i)=>{ const out=(T>=uEl+.2*i&&f.tri===0)||(T>=uAn+.4&&f.tri===1), a=out?.3:1, win=f.tri===2&&T>=uRe;
        figureFA(c,f.p,{coul:win?'rgba(140,233,154,.75)':'rgba(116,192,252,.55)',trait:'#f8f9fa',lw:7,ombre:false,alpha:a});
        if(f.tri===2&&T>=uAn) codeFA(c,f.p[0],f.p[1],f.p[2],{t:28,u:(T-uAn)/.4});
        if(out){ const [cx,cy]=centreFA(f.p); croixFi100P(c,cx,cy,46,(T-(f.tri===1?uAn+.4:uEl+.2*i))/.4); } });
      if(T>=uRe) et(c,T,uRe,'le triangle rectangle',780,560,48,VERT,1); if(T>=uLi) et(c,T,uLi,'un indice à la fois',300,660,48,BLEU); }
    else { /* l'accroche : la pièce mystérieuse */
      salleFi100P(c); coffreFi100P(c,380,370,300,200,0); iguaneFi100P(c,790,640,.62); oscarFi100P(c,T,170,700,.82,{salut:T<finTitre+1.6});
      et(c,T,finTitre+.08,'Oscar',170,55,56,BLEU); if(T<tEg) et(c,T,tJe,'des jeux d’évasion',720,55,52,VERT); else if(T<tTu) et(c,T,tEg,'des énigmes pour sortir',720,55,50,ORANGE); else et(c,T,tTu,`Tu viens essayer${NBSP}?`,720,55,52,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Qui',aQs),ph(`suis-je${NBSP}?`,mq1('suis-je'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Un carré','carré'],['Un rectangle','rectangle'],['Un losange','losange']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('le rectangle',mr1('le'),bRe)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien de triangles',mq2('Combien'),mq2('de'),cTr),ph(`en tout${NBSP}?`,mq2('en'),mq2('tout'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['4','quatre',1],['2','deux',2],['8','huit']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('8 triangles',dHu,dHu)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,vDe+1.2,'Défi :<br>les figures');
  return { clips,FIN,titre:"Les énigmes du jeu d'évasion",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
