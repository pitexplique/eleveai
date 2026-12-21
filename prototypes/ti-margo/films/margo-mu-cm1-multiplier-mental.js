/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — SHORT 39 : « Le tir à la corde » (micro multiplication_mental), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-multiplier-mental-short.json.
   12 équipes de 8 enfants : A 96, B 80, C 82 → A (80 + 16). Commentaire : 15 × 8.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Mu39).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoMu39(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauMu39(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu39(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu39=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu39=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu39=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu39(i) */
const mineMu39=i=>({haut:HAUTSMu39[(i*3)%7],peau:PEAUXMu39[(i*2)%5],cheveux:CHEVMu39[(i*4+1)%5]});
/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu39(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
/* Le PRÉ, horizon yS */
function preMu39(c,yS){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#4c9a3f'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(20+i*130,yS,58+(i%3)*12,0,7); c.fill(); } c.fillStyle='#74b84f'; c.fillRect(-50,yS,1160,500); c.fillStyle='#69ad47'; for(let i=0;i<4;i++) c.fillRect(-50,yS+40+i*86,1160,42); }
/* Un ENFANT qui tire, penché en arrière ; sens = -1 (vers la gauche) ou 1 ; (x, yBas), s ; yM = la hauteur de la corde */
function tireurMu39(c,x,yBas,s,sens,coul,m,yM){ c.save(); c.translate(x,yBas); c.scale(-sens*s,s); c.lineCap='round'; c.lineJoin='round'; const h=(yM-yBas)/s;
  c.strokeStyle='#343a40'; c.lineWidth=24; c.beginPath(); c.moveTo(-34,-92); c.lineTo(8,-48); c.lineTo(44,-8); c.moveTo(-34,-92); c.lineTo(-14,-44); c.lineTo(2,-8); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(34,-16,34,16,6); c.roundRect(-8,-16,34,16,6); c.fill();
  c.strokeStyle=coul; c.lineWidth=46; c.beginPath(); c.moveTo(-36,-104); c.lineTo(-58,-160); c.stroke(); c.lineWidth=17; c.beginPath(); c.moveTo(-58,-158); c.lineTo(-22,h+14); c.stroke(); c.strokeStyle=m.peau; c.lineWidth=14; c.beginPath(); c.moveTo(-30,h+18); c.lineTo(10,h); c.stroke(); c.fillStyle=m.peau; c.beginPath(); c.arc(12,h,11,0,7); c.fill();
  c.beginPath(); c.arc(-74,-214,32,0,7); c.fill(); c.fillStyle=m.cheveux; c.beginPath(); c.arc(-78,-219,33,Math.PI*.62,Math.PI*1.86); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-56,-216,4,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.moveTo(-60,-198); c.lineTo(-48,-200); c.stroke(); c.restore(); }
/* La PARTIE : l'équipe jaune de 8 (Ti Margo au bout, à gauche) contre l'équipe bleue, qui sort de l'image ; d = le balancement de la corde */
function partieMu39(c,T,yBas){ const d=Math.sin(T*2.4)*7, yM=yBas-84; c.save(); c.strokeStyle='#c9a227'; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(124+d,yM); c.lineTo(1130,yM); c.stroke(); c.strokeStyle='rgba(90,60,10,.6)'; c.lineWidth=3; for(let x=138;x<1120;x+=20){ c.beginPath(); c.moveTo(x+d,yM+6); c.lineTo(x+8+d,yM-6); c.stroke(); } c.restore();
  for(let i=0;i<7;i++) tireurMu39(c,288+i*76+d,yBas,.72,-1,'#fcc419',mineMu39(i),yM); for(let i=0;i<3;i++) tireurMu39(c,930+i*78+d,yBas,.72,1,'#4dabf7',mineMu39(i+3),yM);
  c.save(); c.translate(826+d,yM); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.roundRect(-9,-13,18,26,5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8,12); c.lineTo(-14,62); c.lineTo(0,50); c.lineTo(14,62); c.lineTo(8,12); c.closePath(); c.fill(); c.stroke(); c.restore();
  margoMu39(c,122+d,yBas,1,{maillot:'#fcc419',guidon:true}); }
/* Une ÉQUIPE : une plaque avec 8 ; (x, y) le centre, w */
function equipeMu39(c,x,y,w,n,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-w*.33,w,w*.66,w*.14); c.fill(); c.stroke(); busteMu39(c,-w*.22,-w*.06,w*.13,{haut:'#fcc419'}); if(n!=='') ecrire(c,String(n),w*.2,2,w*.5,'#fff'); c.restore(); }

FILMS['multiplier-mental']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.435, '01-question':15.42, '01b-reponse':14.52, '02-commentaire':5.305, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplier-mental'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Grand')-.08, tTi=m0('tir'), t8=m0('huit');
  const t12=mq('Douze'), tComb=mq('Combien');
  const tD=mr('Dix'), tDf=mr('fois'), t8a=mr('huit'), t80=mr('quatre-vingts'), t2=mr('Deux'), t2f=mr('fois',2), t8b=mr('huit',2), t16=mr('seize'), t96=mr('Quatre-vingt-seize'), LB=lettreT('01b-reponse','B'), LC=lettreT('01b-reponse','C'), tOu=mr('oublie'), tEq=mr('équipes'), tAj=mr('ajoute'), tLi=mr('lieu');
  const t15=mc('quinze'), t8c=mc('huit');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la corde */
      preMu39(c,330); partieMu39(c,T,640); if(T<t8) et(c,T,tTi,'tir à la corde',528,96,70,ROSE); else et(c,T,t8,'8 enfants par équipe',528,96,72,ORANGE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); for(let i=0;i<15;i++){ const t=t15+i*.05; if(T>=t) equipeMu39(c,128+(i%5)*200,190+Math.floor(i/5)*118,150,T>=t8c?8:'','#1c7ed6',zoom(T,t,.25)); } ligneTA(c,T,528,600,[['15',t15],['×',t8c-.15,J],['8',t8c],['=',t8c+.4],['?',t8c+.5,J]],180); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['12',q],['×',q,J],['8',q],['=',q],['96',q,OK]],140);
      piegeTA(c,T,'B',130,350,['10 équipes seulement'],LB,tOu,tEq+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',130,530,['80 + 2'],LC,tAj,tLi+.3,{taille:92,r:44,maxW:800}); }
    else if(T>=tD-.1){ /* 10 équipes, puis 2 */
      ardoise(c); for(let i=0;i<12;i++) equipeMu39(c,103+(i%6)*170,84+Math.floor(i/6)*118,146,8,i>=10&&T>=t2?'#e67700':'#1c7ed6');
      ligneTA(c,T,528,340,[['10',tD,'#74c0fc'],['×',tDf,J],['8',t8a],['=',t80-.05],['80',t80]],122); ligneTA(c,T,528,478,[['2',t2,'#ffc078'],['×',t2f,J],['8',t8b],['=',t16-.05],['16',t16]],122); ligneTA(c,T,528,630,[['80',t96-.5],['+',t96-.4,J],['16',t96-.3],['=',t96-.05],['96',t96,OK]],140); }
    else { /* 12 équipes de 8 */
      preMu39(c,470); partieMu39(c,T,694); for(let i=0;i<12;i++){ const t=t12+i*.06; if(T>=t) equipeMu39(c,103+(i%6)*170,212+Math.floor(i/6)*118,146,8,'#1c7ed6',zoom(T,t,.25)); }
      bandeauMu39(c,T,[['12',t12],['×',t12+.3,J],['8',t12+.4],['=',tComb],['?',tComb+.1,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph("Combien d'enfants",tComb,mq("d'enfants")),ph(`en tout${NBSP}?`,mq('en'),mq('tout'))],pause:pauseQ,
    choix:[['96','quatre-vingt-seize'],['80','quatre-vingts'],['82','quatre-vingt-deux']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`96${NBSP}enfants`,t96)],suite:[] };
  poserMiniature(outils,q-.3,'12 × 8<br>de tête ?',ardoiseMini([['12 équipes','#ffd43b'],['de 8 enfants'],['12 × 8 = ?']],560,310));
  return { clips,FIN,titre:"Le tir à la corde",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
