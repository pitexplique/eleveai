/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 30 : « Les passagers de la capitaine de ferry » (micro calcul_addition_posee), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-addition-posee-paysage.json.
   Maëlys, capitaine de ferry. 467 + 385 = 852 ; 10 unités = 1 dizaine (dix cubes deviennent une barre).
   Q1 : 1 278 + 645 ; A 1 813, B 1 923, C 633 → B. Q2 : 158 + 74 + 209 ; A 431, B 321, C 441 → C (retenue 2).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca30P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa30P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa30P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une petite VOITURE de côté, l'avant à droite : (x, yBas), w */
function autoCa30P(c,x,yBas,w,coul){ c.save(); c.translate(x,yBas); const k=w/200; c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=5; c.fillStyle=coul; c.beginPath(); c.moveTo(-96,-18); c.lineTo(-96,-56); c.lineTo(-62,-62); c.lineTo(-38,-98); c.lineTo(26,-98); c.lineTo(56,-62); c.quadraticCurveTo(96,-58,97,-40); c.lineTo(97,-18); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-50,-62); c.lineTo(-31,-89); c.lineTo(-8,-89); c.lineTo(-8,-62); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(2,-62); c.lineTo(2,-89); c.lineTo(22,-89); c.lineTo(43,-62); c.closePath(); c.fill(); c.stroke();
  for(const rx of [-55,55]){ c.fillStyle='#212529'; c.beginPath(); c.arc(rx,-19,20,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(rx,-19,10,0,7); c.fill(); } c.restore(); }
/* Un deux-roues : moto = true, sinon un vélo */
function deuxRouesCa30P(c,x,yBas,w,moto){ c.save(); c.translate(x,yBas); const k=w/200; c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; const R=moto?33:37; for(const rx of [-58,58]){ c.strokeStyle=moto?'#868e96':'#ced4da'; c.lineWidth=moto?14:6; c.beginPath(); c.arc(rx,-R-4,R-4,0,7); c.stroke(); c.lineWidth=2; for(let i=0;i<4;i++){ const a=i*Math.PI/4; c.beginPath(); c.moveTo(rx-Math.cos(a)*(R-6),-R-4-Math.sin(a)*(R-6)); c.lineTo(rx+Math.cos(a)*(R-6),-R-4+Math.sin(a)*(R-6)); c.stroke(); } }
  if(moto){ c.strokeStyle='#ced4da'; c.lineWidth=9; c.beginPath(); c.moveTo(58,-37); c.lineTo(34,-104); c.lineTo(16,-110); c.moveTo(-58,-37); c.lineTo(-14,-46); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#5c0f0f'; c.lineWidth=4; c.beginPath(); c.moveTo(-74,-84); c.lineTo(-22,-76); c.quadraticCurveTo(4,-104,38,-88); c.lineTo(26,-48); c.lineTo(-24,-34); c.lineTo(-38,-60); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-76,-92,62,15,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(-10,-34); c.lineTo(-74,-26); c.stroke(); }
  else { c.strokeStyle='#37b24d'; c.lineWidth=8; c.beginPath(); c.moveTo(-58,-41); c.lineTo(-24,-94); c.lineTo(34,-94); c.lineTo(-6,-41); c.closePath(); c.moveTo(-6,-41); c.lineTo(-28,-104); c.moveTo(58,-41); c.lineTo(32,-112); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.beginPath(); c.moveTo(-42,-106); c.lineTo(-14,-106); c.moveTo(32,-112); c.lineTo(50,-116); c.stroke(); } c.restore(); }
/* Le FERRY vu de côté, l'avant à gauche : (x, yBas) le milieu de la ligne d'eau, w ; ouvert = l'avant levé, la rampe posée */
function ferryCa30P(c,x,yBas,w,{ouvert=false}={}){ c.save(); c.translate(x,yBas); const k=w/600; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#1b2a41'; c.lineWidth=5;
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-170,-236,400,70,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-230,-172,480,62,8); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(100,-236); c.lineTo(112,-300); c.lineTo(176,-300); c.lineTo(184,-236); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(109,-280,71,14);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-196,-236); c.lineTo(-180,-288); c.lineTo(-30,-288); c.lineTo(-30,-236); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(-178,-246); c.lineTo(-169,-276); c.lineTo(-44,-276); c.lineTo(-44,-246); c.closePath(); c.fill(); c.stroke();
  for(let i=0;i<9;i++){ c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-148+i*41,-216,25,28,5); c.fill(); c.beginPath(); c.arc(-198+i*50,-141,12,0,7); c.fill(); c.lineWidth=3; c.stroke(); } c.lineWidth=5;
  c.fillStyle='#1c5fa8'; c.beginPath(); c.moveTo(-290,-112); c.lineTo(290,-112); c.lineTo(272,0); c.lineTo(-258,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-276,-82,558,12);
  if(ouvert){ c.fillStyle='#212529'; c.beginPath(); c.moveTo(-291,-110); c.lineTo(-196,-110); c.lineTo(-196,-10); c.lineTo(-261,-10); c.closePath(); c.fill(); c.fillStyle='#1c5fa8'; c.beginPath(); c.moveTo(-290,-112); c.lineTo(-340,-178); c.lineTo(-296,-196); c.lineTo(-224,-118); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-210,-12); c.lineTo(-400,-12); c.lineTo(-400,2); c.lineTo(-210,2); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
/* La casquette blanche de capitaine sur persoCa30P */
function maelysCa30P(c,x,yBas,s,o={}){ persoCa30P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#1b2a41',peau:'#a8683a',cheveux:'#2b1404',coupe:'long',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-398); c.lineTo(0,-200); c.stroke(); for(const y of [-350,-310,-270]) for(const sg of [-1,1]){ c.fillStyle='#f5b50a'; c.beginPath(); c.arc(sg*17,y,6,0,7); c.fill(); } for(const sg of [-1,1]){ c.fillStyle='#1b2a41'; c.beginPath(); c.roundRect(sg*47-17,-404,34,13,4); c.fill(); c.fillStyle='#f5b50a'; c.fillRect(sg*47-12,-400,24,4); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-44,-498); c.quadraticCurveTo(-70,-530,-40,-540); c.quadraticCurveTo(0,-552,40,-540); c.quadraticCurveTo(70,-530,44,-498); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1b2a41'; c.fillRect(-45,-505,90,17); c.beginPath(); c.ellipse(0,-487,48,9,0,0,7); c.fill(); c.fillStyle='#f5b50a'; c.beginPath(); c.arc(0,-514,9,0,7); c.fill(); c.restore(); }
/* Maëlys au POSTE DE PILOTAGE, dans un grand rond */
function pilotageCa30P(c,x,y,r){ c.save(); c.beginPath(); c.arc(x,y,r,0,7); c.save(); c.clip(); c.fillStyle='#a5d8ff'; c.fillRect(x-r,y-r,2*r,2*r); c.fillStyle='#1c7ed6'; c.fillRect(x-r,y+r*.06,2*r,r); c.fillStyle='#495057'; for(const dx of [-.62,.62]) c.fillRect(x+dx*r-7,y-r,14,2*r); const s=r/185; maelysCa30P(c,x,y+s*415,s,{brasG:[[-92,-290],[-58,-262]],brasD:[[92,-290],[58,-262]]}); c.fillStyle='#5c3213'; c.fillRect(x-r,y+r*.86,2*r,r*.3);
  c.strokeStyle='#8a5a2b'; c.lineWidth=13*s; c.beginPath(); c.arc(x,y+152*s,62*s,0,7); c.stroke(); c.lineWidth=8*s; for(let i=0;i<4;i++){ const a=i*Math.PI/4; c.beginPath(); c.moveTo(x-Math.cos(a)*80*s,y+152*s-Math.sin(a)*80*s); c.lineTo(x+Math.cos(a)*80*s,y+152*s+Math.sin(a)*80*s); c.stroke(); } c.restore(); c.strokeStyle='#f5a50a'; c.lineWidth=9; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
/* Une BARRE de n cubes : (x, y) le centre, q le côté d'un cube, pas entre deux cubes ; rot */
function cubesCa30P(c,x,y,n,q,pas,coul,bord,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=Math.max(2,q*.07); for(let i=0;i<n;i++){ c.beginPath(); c.roundRect((i-(n-1)/2)*pas-q/2,-q/2,q,q,q*.1); c.fill(); c.stroke(); } c.restore(); }

FILMS['addition-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.98, '01-poser':14.23, '02-retenues':15.06, '03-pourquoi':8.975, '04-question':20.64, '04b-reponse':20.36, '05-question':20.32, '05b-reponse':21.35, '06-appris':10.2, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['addition-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Maëlys')-.08, tCa=m0('capitaine'), tTr=m0('transporte'), tVo=m0('voitures'), tCo=m0('compte');
  const t467=m1('Quatre'), tMa=m1('soixante-sept'), t385=m1('trois'), tSo=m1('quatre-vingt-cinq'), tPo=m1('pose'), tU1=m1('unités'), tU2=m1('unités',2), t7=m1('Sept'), t5=m1('cinq'), t12=m1('douze'), t2=m1('deux'), tR1=m1('retiens');
  const d6=m2('six'), d8=m2('huit'), d1=m2('un'), d15=m2('quinze'), d5=m2('cinq'), dR=m2('retiens'), c4=m2('quatre'), c3=m2('trois'), c1=m2('un',2), c8=m2('huit',2), c852=m2('Huit',3), tPa=m2('passagers');
  const p10=m3('Dix'), pU=m3('unités'), pF=m3('font'), p1=m3('une'), pD=m3('dizaine'), pA=m3('cette'), pV=m3('va'), pAu=m3('autres');
  const tSa=mq1('Samedi'), t1278=mq1('mille'), tDi=mq1('Dimanche'), t645=mq1('six'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), a8=mr1('Huit'), a5=mr1('cinq'), a13=mr1('treize'), a3=mr1('trois'), aR1=mr1('un'), a7=mr1('Sept'), a4=mr1('quatre'), a1=mr1('un',2), a12=mr1('douze'), a2=mr1('deux'), aR2=mr1('un',3), b2=mr1('Deux',2), b6=mr1('six'), b1=mr1('un',4), b9=mr1('neuf'), bM=mr1('un',5), bT=mr1('Mille'), tOu=mr1('oublie'), tRe=mr1('retenues'), tSou=mr1('soustrait');
  const t158=mq2('cent'), tVoQ=mq2('voitures'), t74=mq2('soixante-quatorze'), t209=mq2('deux'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), e8=mr2('Huit'), e4=mr2('quatre'), e9=mr2('neuf'), e21=mr2('vingt'), eU=mr2('un',2), eR=mr2('deux'), f5=mr2('Cinq'), f7=mr2('sept'), f0=mr2('zéro'), f2=mr2('deux',2), f14=mr2('quatorze'), f4=mr2('quatre',2), fR=mr2('un',3), g1=mr2('Un',4), g2=mr2('deux',3), g1b=mr2('un',5), g4=mr2('quatre',3), g441=mr2('Quatre',4), hR=mr2('retient'), hL=mr2('deux',4), hO=mr2('oublie'), hT=mr2('retenues');
  const tA1=mA('pose'), tA1b=mA('sous')-.1, tA2=mA('commence'), tA2b=mA('droite')-.2, tA3=mA('dix')-.1, tA3b=mA('retenue')-.3, rep1=a8-.12, rep2=e8-.12, D=CRAIE.r1, U=CRAIE.r0, C=CRAIE.r2, RT=CRAIE.ret;
  const dans=(T,a,b)=>T>=a&&T<b?1:0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa30P(c,T,1,-20,78,['les unités',T>=tA1b?'sous les unités':''],tA1,{taille:74,coul:'#74c0fc'}); apprisCa30P(c,T,2,-20,310,['je commence',T>=tA2b?'par la droite':''],tA2,{taille:74}); apprisCa30P(c,T,3,-20,542,[`10 unités = 1 dizaine${NBSP}:`,T>=tA3b?'je retiens':''],tA3,{taille:74,coul:'#ffd43b'});
      poseeCA(c,T,1040,130,['467','385'],{taille:104,res:'852',tRes:{u:0,d:0,c:0},retenues:[{r:'d',t:0},{r:'c',t:0}],lueurs:{u:T>=tA2?1:0}}); }
    else if(T>=rep2){ /* trois nombres, retenue 2 */
      poseeCA(c,T,330,97,['158','74','209'],{taille:84,res:'441',tRes:{u:eU,d:f4,c:g4},retenues:[{r:'d',t:eR,v:2},{r:'c',t:fR}],lueurs:{u:dans(T,e8,f5-.1),d:dans(T,f5-.1,g1-.1),c:dans(T,g1-.1,g441-.1)}});
      if(T<f5-.1) ligneTA(c,T,200,496,[['8',e8],['+',e8+.3,J],['4',e4],['+',e4+.3,J],['9',e9],['=',e21],['21',e21,U]],88,{maxW:560}); else if(T<g1-.1) ligneTA(c,T,200,496,[['5',f5],['+',f5+.3,J],['7',f7],['+',f7+.3,J],['0',f0],['+',f0+.3,J],['2',f2,RT],['=',f14],['14',f14,D]],80,{maxW:570}); else if(T<g441-.1) ligneTA(c,T,200,496,[['1',g1],['+',g1+.1,J],['2',g2],['+',g2+.2,J],['1',g1b,RT],['=',g4],['4',g4,C]],88,{maxW:560}); else ligneTA(c,T,200,496,[['441',g441,OK],['véhicules',g441+.2]],88,{maxW:560});
      piegeTA(c,T,'A',-50,590,[`431${NBSP}: retenue 1, pas 2`],R2('A'),hR,hL+.2,{taille:50,maxW:490}); piegeTA(c,T,'B',-50,676,[`321${NBSP}: retenues oubliées`],R2('B'),hO,hT+.4,{taille:50,maxW:490}); }
    else if(T>=q2){ /* voitures, motos, vélos, en ligne */
      if(T<t158-.2){ c.fillStyle='#1c7ed6'; c.fillRect(-99,486,604,60); ferryCa30P(c,200,502,470); }
      if(T>=t158-.2) autoCa30P(c,-8,140,160,'#1c7ed6'); et(c,T,t158,'158 voitures',300,95,52,BLEU); if(T>=t74-.2) deuxRouesCa30P(c,-8,325,165,true); et(c,T,t74,'74 motos',300,270,52,'#c92a2a'); if(T>=t209-.2) deuxRouesCa30P(c,-8,500,165,false); et(c,T,t209,'209 vélos',300,445,52,VERT);
      if(T>=tComb2) ligneTA(c,T,200,630,[['158',tComb2],['+',tComb2+.1,J],['74',tComb2+.1],['+',tComb2+.2,J],['209',tComb2+.2],['=',tComb2+.3],['?',tComb2+.3,RG]],80,{maxW:570}); }
    else if(T>=rep1){ /* 1 278 + 645 = 1 923 */
      poseeCA(c,T,390,104,['1278','645'],{taille:96,res:'1923',tRes:{u:a3,d:a2,c:b9,m:bM},retenues:[{r:'d',t:aR1},{r:'c',t:aR2}],lueurs:{u:dans(T,a8,a7-.1),d:dans(T,a7-.1,b2-.1),c:dans(T,b2-.1,bM-.1),m:dans(T,bM-.1,bT-.1)}});
      if(T<a7-.1) ligneTA(c,T,200,460,[['8',a8],['+',a8+.3,J],['5',a5],['=',a13],['13',a13,U]],98,{maxW:540}); else if(T<b2-.1) ligneTA(c,T,200,460,[['7',a7],['+',a7+.3,J],['4',a4],['+',a4+.3,J],['1',a1,RT],['=',a12],['12',a12,D]],98,{maxW:560}); else if(T<bM-.1) ligneTA(c,T,200,460,[['2',b2],['+',b2+.2,J],['6',b6],['+',b6+.3,J],['1',b1,RT],['=',b9],['9',b9,C]],98,{maxW:560}); else if(T<bT-.1) ligneTA(c,T,200,460,[['1',bM,CRAIE.r3],['millier',bM+.1,CRAIE.r3]],98); else ligneTA(c,T,200,460,[[`1${NBSP}923`,bT,OK],['passagers',bT+.3]],84,{maxW:570});
      piegeTA(c,T,'A',-50,572,[`1${NBSP}813${NBSP}: retenues oubliées`],R1('A'),tOu,tRe+.4,{taille:50,maxW:490}); piegeTA(c,T,'C',-50,668,[`1${NBSP}278 − 645 = 633`],R1('C'),tSou,tSou+.4,{taille:54,maxW:490}); }
    else if(T>=q1){ /* 1 278 + 645, posée, sans résultat */
      et(c,T,t1278,`samedi${NBSP}: 1${NBSP}278`,200,46,50,BLEU); et(c,T,t645,`dimanche${NBSP}: 645`,200,133,50,ORANGE); const o=poseeCA(c,T,375,246,['1278','645'],{taille:100,tNb:[t1278+.3,t645+.3]}); if(T>=tComb) ecrire(c,'?',235,o.yRes,104*Math.min(1.06,zoom(T,tComb,.35)),RG); c.fillStyle='#1c7ed6'; c.fillRect(-99,686,604,60); ferryCa30P(c,200,700,262); }
    else if(T>=l3){ /* dix cubes deviennent une barre, qui rejoint les dizaines */
      ligneTA(c,T,520,75,[['10 unités',p10,U],['=',pF],['1 dizaine',pD,D]],122); const s=Math.max(0,Math.min(1,(T-pF)/.7)), e=s*s*(3-2*s), v=Math.max(0,Math.min(1,(T-pV)/1.1)), w=v*v*(3-2*v);
      if(T<p10) ecrire(c,`la retenue${NBSP}?`,520,330,150*Math.min(1.06,zoom(T,l3+.1,.4)),RT);
      if(T>=p10){ const n=Math.min(10,1+Math.floor((T-p10)/.06)), q=70-w*44, pas=q*(1.45-.45*e); cubesCa30P(c,520+w*460,215+w*245,n,q,pas,T>=pD?'#ff922b':'#4dabf7',T>=pD?'#7a3a00':'#0b4f8a',w*Math.PI/2); }
      if(T>=pA){ for(let i=0;i<6;i++) cubesCa30P(c,10+i*46,460,10,26,26,'#ffc078','#8a5200',Math.PI/2); for(let i=0;i<8;i++) cubesCa30P(c,440+i*46,460,10,26,26,'#ffc078','#8a5200',Math.PI/2); et(c,T,pA,'6 dizaines',125,655,56,ORANGE); et(c,T,pA,'8 dizaines',601,655,56,ORANGE); ecrire(c,'+',360,460,100,J); if(v>=1){ ecrire(c,'+',870,460,100,J); et(c,T,pV+1.1,'la retenue',975,655,50,'#c92a2a',1); } } }
    else if(T>=l1){ /* 467 + 385 = 852 */
      poseeCA(c,T,350,160,['467','385'],{taille:142,tNb:[tPo,tPo+.5],res:'852',tRes:{u:t2,d:d5,c:c8},retenues:[{r:'d',t:tR1},{r:'c',t:dR}],lueurs:{u:dans(T,tU1,d6-.6),d:dans(T,d6-.6,c4-.6),c:dans(T,c4-.6,c852-.1)}});
      if(T<d6-.6){ et(c,T,t467,`matin${NBSP}: 467`,800,75,74,BLEU); et(c,T,t385,`soir${NBSP}: 385`,800,205,74,ORANGE); ligneTA(c,T,800,365,[['7',t7],['+',t7+.3,J],['5',t5],['=',t12],['12',t12,U]],126); }
      else { ligneTA(c,T,800,105,[['6',d6],['+',d6+.3,J],['8',d8],['+',d8+.5,J],['1',d1,RT],['=',d15],['15',d15,D]],118,{maxW:640}); ligneTA(c,T,800,245,[['4',c4],['+',c4+.3,J],['3',c3],['+',c3+.5,J],['1',c1,RT],['=',c8],['8',c8,C]],118,{maxW:640}); ligneTA(c,T,800,385,[['852',c852,OK],['passagers',tPa]],112,{maxW:640}); }
      c.fillStyle='#1c7ed6'; c.fillRect(480,684,670,60); ferryCa30P(c,800,700,440); }
    else { /* l'accroche : le port */
      c.fillStyle='#cfeafd'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; for(const [x,y] of [[180,190],[470,185]]) for(const [dx,dy,r] of [[0,0,28],[34,-12,36],[70,0,26]]){ c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); } c.fillStyle='#1c7ed6'; c.fillRect(-140,560,1340,300); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; c.lineCap='round'; for(let i=0;i<12;i++){ const x=(i*233+T*14)%1300-100, y=620+(i*47)%100; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-8,x+36,y); c.stroke(); }
      ferryCa30P(c,560,602,700,{ouvert:true}); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-160,590,300,220,6); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; for(let i=0;i<4;i++) c.fillRect(-88+i*58,596,34,8);
      const u=((T-tVo+20)*.22)%1; c.save(); c.beginPath(); c.rect(-140,0,445,800); c.clip(); for(let i=0;i<3;i++){ const p=T>=tVo-.2?(T-tVo+.2)*42:0; autoCa30P(c,40-i*142+((p+0)%142)+(p>0?0:0),588,122,['#e03131','#f5b50a','#37b24d'][(i+Math.floor(p/142)*2)%3]); } c.restore();
      pilotageCa30P(c,950,320,172); et(c,T,finTitre+.08,'Maëlys',55,62,62,BLEU); et(c,T,tCa,'capitaine de ferry',525,62,62,VERT); et(c,T,tTr,T>=tVo?'passagers et voitures':'passagers',560,672,54,ORANGE); et(c,T,tCo,'? passagers',950,580,46,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`en tout${NBSP}?`,mq1('en'),mq1('tout'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`1${NBSP}813`,'mille',2],[`1${NBSP}923`,'mille',3],['633','six',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`1${NBSP}923 passagers`,bT)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien',tComb2),ph(`de véhicules${NBSP}?`,mq2('de'),mq2('véhicules'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['431','quatre'],['321','trois'],['441','quatre',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`441${NBSP}véhicules`,g441)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tPa+.5,'Poser<br>une addition');
  return { clips,FIN,titre:"Les passagers de la capitaine de ferry",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
