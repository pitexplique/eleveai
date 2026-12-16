/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 18 : « Les sièges du steward » (micro table_3), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-3-paysage.json.
   Dylan, steward : les sièges vont par 3. 4 × 3 = 12 ; 7 × 3 = 14 + 7 = 21 (le double, plus encore une fois) ; somme des chiffres 3, 6 ou 9.
   Q1 : 6 rangées de 3 ceintures ; A 12, B 9, C 18 → C. Q2 : 24 plateaux-repas, 3 par rangée ; A 21, B 8, C 9 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta18P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa18P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa18P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un SIÈGE d'avion vu de face : (x, yBas), w la largeur ; ceinture = la ceinture bouclée ; plateau = un plateau-repas posé */
function siegeTa18P(c,x,yBas,w,{coul='#1c7ed6',ceinture=false,plateau=false,lueur=0}={}){ const h=w*1.2; c.save(); c.translate(x,yBas); c.strokeStyle='#1b2a41'; c.lineWidth=Math.max(2,w*.03); c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.75*lueur})`; c.beginPath(); c.roundRect(-w*.54,-h*1.06,w*1.08,h*1.1,w*.16); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.roundRect(-w*.42,-h*.92,w*.84,h*.72,w*.14); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-w*.3,-h,w*.6,h*.2,w*.09); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-w*.44,-h*.34,w*.88,h*.24,w*.1); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.roundRect(-w*.38,-h*.31,w*.76,h*.07,w*.04); c.fill();
  if(ceinture){ c.strokeStyle='#ced4da'; c.lineWidth=w*.1; c.beginPath(); c.moveTo(-w*.38,-h*.44); c.lineTo(w*.38,-h*.44); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#1b2a41'; c.lineWidth=Math.max(1.5,w*.025); c.beginPath(); c.roundRect(-w*.13,-h*.52,w*.26,h*.15,w*.04); c.fill(); c.stroke(); }
  if(plateau) plateauTa18P(c,0,-h*.36,w*.78);
  c.restore(); }
/* Une RANGÉE de 3 sièges, accoudoirs entre eux : (x, yBas) le milieu du bas, w la largeur des trois ; tons = une lueur par siège */
function rangeeTa18P(c,x,yBas,w,{z=1,lueur=0,tons=null,ceinture=false,plateau=false,coul}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.05,z); c.scale(k,k); const s=w/3.3;
  for(let i=0;i<3;i++) siegeTa18P(c,(i-1)*s*1.1,0,s,{coul,ceinture,plateau,lueur:tons?tons[i]:lueur});
  c.fillStyle='#495057'; for(const i of [-1.5,-.5,.5,1.5]){ c.beginPath(); c.roundRect(i*s*1.1-s*.06,-s*.56,s*.12,s*.48,s*.04); c.fill(); } c.restore(); }
/* Un PLATEAU-REPAS vu de côté et d'un peu au-dessus : (x, yBas), w */
function plateauTa18P(c,x,yBas,w){ c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=Math.max(1.5,w*.025); c.beginPath(); c.roundRect(x-w/2,yBas-w*.13,w,w*.13,w*.05); c.fill(); c.stroke();
  c.fillStyle='#f08c00'; c.beginPath(); c.arc(x-w*.18,yBas-w*.13,w*.14,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x+w*.08,yBas-w*.27,w*.13,w*.14,w*.02); c.fill(); c.stroke(); c.fillStyle='#74b816'; c.beginPath(); c.arc(x+w*.34,yBas-w*.19,w*.06,0,7); c.fill(); }
/* Dylan, le steward : uniforme bleu, foulard rouge */
function dylanTa18P(c,x,yBas,s,o={}){ persoTa18P(c,x,yBas,s,{haut:'#1b3a6b',bas:'#14284a',foulard:'#e03131',peau:'#a9714b',cheveux:'#212529',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-48,-346,30,9,3); c.fill(); for(const y of [-310,-270,-232]){ c.beginPath(); c.arc(0,y,5,0,7); c.fill(); } c.restore(); }
/* La cabine : parois claires, hublots, coffres, moquette */
function cabineTa18P(c){ c.fillStyle='#f1f3f5'; c.fillRect(-140,-60,1340,860); c.fillStyle='#dee2e6'; c.fillRect(-140,-60,1340,180); c.strokeStyle='#adb5bd'; c.lineWidth=5; for(let x=-60;x<1200;x+=250){ c.beginPath(); c.roundRect(x,10,236,96,18); c.stroke(); c.fillStyle='#868e96'; c.fillRect(x+100,84,36,9); }
  for(let i=0;i<9;i++){ const x=-40+i*145; c.fillStyle='#74c0fc'; c.strokeStyle='#adb5bd'; c.lineWidth=9; c.beginPath(); c.roundRect(x-32,155,64,92,30); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(x+4,222,18,8,0,0,7); c.fill(); }
  c.fillStyle='#4c6488'; c.fillRect(-140,590,1340,260); c.fillStyle='#6482ad'; c.beginPath(); c.moveTo(620,590); c.lineTo(1060,590); c.lineTo(1160,800); c.lineTo(560,800); c.closePath(); c.fill(); }
/* Le CHARIOT et ses 24 plateaux, en 4 piles de 6 (ni 3 par 3, ni 8 par 8) : (x, yBas), w */
function chariotTa18P(c,x,yBas,w,n=24){ const h=w*.62; c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h*.86,14); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x-w*.44,yBas-h*.88,w*.88,h*.58,10); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+s*w*.38,yBas-w*.045,w*.05,0,7); c.fill(); }
  const p=w*.215; for(let i=0;i<n;i++) plateauTa18P(c,x+(i%4-1.5)*w*.245,yBas-h-Math.floor(i/4)*p*.31,p); return yBas-h-6*p*.31; }

FILMS['table-3']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.09, '01-compter':9.615, '02-astuce':11.38, '03-controle':14.555, '04-question':15.48, '04b-reponse':11.495, '05-question':16.475, '05b-reponse':13.365, '06-appris':9.855, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-3'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Dylan')-.08, tSt=m0('steward'), tVer=m0('vérifie'), tSer=m0('sert'), tSie=m0('sièges'), tTr0=m0('trois');
  const tQuat=m1('Quatre'), tc=[m1('trois',3),m1('six'),m1('neuf'),m1('douze')], tQ2=m1('Quatre',2), tFo1=m1('fois'), tT1=m1('trois',4), tDz=m1('douze',2);
  const tSept=m2('Sept'), tFo2=m2('fois'), tTr2=m2('trois'), tRegle=m2('double'), tPlus2=m2('plus'), tDbl=m2('double',2), tS22=m2('sept',2), t14=m2('quatorze'), tPl2=m2('Plus',2), tS23=m2('sept',3), t21=m2('vingt');
  const t21c=m3('Vingt'), tJad=m3("j'additionne"), tD3=m3('deux'), tPl3=m3('plus'), tU3=m3('trois')-.45, tT3=m3('trois'), t27=m3('Vingt-sept'), tD3b=m3('deux',2), tPl3b=m3('plus',2), tSe3=m3('sept'), tN3=m3('neuf'), tDans=m3('Dans'), tT3b=m3('trois',3), tSi3=m3('six'), tOu3=m3('ou'), tN3b=m3('neuf',2);
  const tSixQ=mq1('six'), tTrQ=mq1('trois'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tLe=mr1('Le'), tS1=mr1('six'), t12=mr1('douze'), tPlR=mr1('plus'), tS1b=mr1('six',2), t18=mr1('dix-huit'), tArr=mr1("s'arrête"), tDb1=mr1('double',2), tAdd=mr1('additionne'), tTrR=mr1('trois');
  const t24Q=mq2('vingt-quatre'), tTrQ2=mq2('trois'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tH=mr2('Huit'), tFoR=mr2('fois'), tTrR2=mr2('trois'), t24=mr2('vingt-quatre'), tH2=mr2('huit',2), tEnl=mr2('enlève'), tTab=mr2('table'), tN9=mr2('neuf'), t27R=mr2('vingt-sept'), tManq=mr2('manquerait');
  const tA1=mA('Fois'), tAp=mA('plus'), tA2=mA('pour'), tA2b=mA("j'additionne"), tA3=mA('trois',2), tA6=mA('six'), tA9=mA('neuf'), rep1=tLe-.12, rep2=tH-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa18P(c,T,1,-20,110,[`fois 3${NBSP}: le double,`,'plus encore une fois'],tA1,{taille:74,coul:'#74c0fc'});
      apprisTa18P(c,T,2,-20,400,['je vérifie avec','la somme des chiffres'],tA2,{taille:74,coul:'#ffd43b'});
      ligneTA(c,T,46,610,[['3,',tA3,OK],['6',tA6,OK],['ou',tA9-.35],['9',tA9,OK]],90,{align:'left'});
      rangeeTa18P(c,960,250,270,{z:zoom(T,tA1,.3)}); }
    else if(T>=rep2){ /* 8 rangées servies */
      ligneTA(c,T,205,70,[['8',tH,OK],['×',tFoR,J],['3',tTrR2],['=',t24],['24',t24]],100,{maxW:540});
      placesTA(8,2,205,308,560,356).forEach(p=>{ const t=rep2+p.i*.2; if(T>=t) rangeeTa18P(c,p.x,p.y+40,222,{z:zoom(T,t,.3),plateau:true}); });
      piegeTA(c,T,'A',-50,548,[`24 − 3 = 21`],R2('A'),tEnl,tTab,{taille:54});
      piegeTA(c,T,'C',-50,653,[`9 × 3 = 27${NBSP}:`,'il manque 3 plateaux'],mr2('Et'),tN9,tManq+.5,{taille:44}); }
    else if(T>=q2){ /* 24 plateaux-repas sur le chariot */
      dylanTa18P(c,395,690,.92,{brasG:[[-96,-300],[-120,-246]]});
      if(T>=t24Q) chariotTa18P(c,100,560,350);
      et(c,T,t24Q,'24 plateaux-repas',205,60,58,ORANGE); et(c,T,tTrQ2,'3 par rangée',112,630,58,BLEU); }
    else if(T>=rep1){ /* le double de 6, plus 6 */
      ligneTA(c,T,205,70,[['2 × 6',tLe],['=',t12],['12',t12]],100,{maxW:540});
      ligneTA(c,T,205,190,[['12',tPlR-.2],['+',tPlR,J],['6',tS1b],['=',t18],['18',t18,OK]],104,{maxW:540});
      placesTA(6,3,205,355,600,230).forEach(p=>rangeeTa18P(c,p.x,p.y+45,172,{ceinture:true,tons:[0,1,2].map(i=>i<2?(T>=t12?.9:0):(T>=tS1b?.9:0)) }));
      piegeTA(c,T,'A',-50,535,['seulement le double'],R1('A'),tArr,tDb1,{taille:48});
      piegeTA(c,T,'B',-50,645,[`6 + 3 = 9`],R1('B'),tAdd,tTrR,{taille:54}); }
    else if(T>=q1){ /* 6 rangées de 3 ceintures */
      ligneTA(c,T,205,62,[['6',tSixQ],['×',tTrQ,J],['3',tTrQ],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      placesTA(6,2,205,400,610,560).forEach(p=>{ const t=tSixQ+p.i*.1; if(T>=t) rangeeTa18P(c,p.x,p.y+74,250,{z:zoom(T,t,.25),ceinture:true}); }); }
    else if(T>=l3){ /* vérifier par la somme des chiffres */
      if(T>=tJad) ecrire(c,`je vérifie${NBSP}: j'additionne les chiffres`,528,66,62,J);
      ligneTA(c,T,528,205,[['21',t21c],['→',tD3,J],['2',tD3],['+',tPl3,J],['1',tU3],['=',tT3],['3',tT3,OK]],124);
      ligneTA(c,T,528,355,[['27',t27],['→',tD3b,J],['2',tD3b],['+',tPl3b,J],['7',tSe3],['=',tN3],['9',tN3,OK]],124);
      if(T>=tDans) ecrire(c,`dans la table de 3, je trouve${NBSP}:`,528,495,62,J);
      ligneTA(c,T,528,618,[['3,',tT3b,OK],['6',tSi3,OK],['ou',tOu3],['9',tN3b,OK],['✔',tN3b+.5,OK]],120); }
    else if(T>=l2){ /* 7 × 3 : deux colonnes de 7, puis encore une */
      for(let i=0;i<7;i++){ const t=tSept+i*.05; if(T>=t) rangeeTa18P(c,70,106+i*100,250,{tons:[0,1,2].map(j=>j<2?(T>=tDbl-.1?.9:0):(T>=tPl2-.1?.9:0))}); }
      ligneTA(c,T,700,95,[['7',tSept],['×',tFo2,J],['3',tTr2],['=',tTr2+.3],[T>=t21?'21':'?',T>=t21?t21:tTr2+.3,T>=t21?OK:RG]],124);
      if(T>=tRegle) ecrire(c,'le double,',700,230,66,J); if(T>=tPlus2) ecrire(c,'plus encore une fois',700,310,66,J);
      ligneTA(c,T,700,450,[['2 × 7',tDbl],['=',t14],['14',t14]],112);
      ligneTA(c,T,700,600,[['14',tPl2],['+',tPl2,J],['7',tS23],['=',t21],['21',t21,OK]],120); }
    else if(T>=l1){ /* 4 rangées : compter de trois en trois */
      const n=tc.filter(t=>T>=t).length;
      for(let i=0;i<4;i++){ const t=tQuat+i*.12; if(T>=t) rangeeTa18P(c,120,172+i*176,370,{z:zoom(T,t,.25),lueur:i===n-1&&T<tQ2?.9:0}); if(T>=tc[i]) ecrire(c,String(3*i+3),400,100+i*176,104*Math.min(1.08,zoom(T,tc[i],.35)),i===3?OK:B); }
      ligneTA(c,T,800,350,[['4',tQ2],['×',tFo1,J],['3',tT1],['=',tDz],['12',tDz,OK]],124,{maxW:560}); }
    else { /* l'accroche : l'allée de l'avion */
      cabineTa18P(c); rangeeTa18P(c,140,470,360); rangeeTa18P(c,135,690,395,{lueur:T>=tSie?.8:0,ceinture:true});
      dylanTa18P(c,700,760,1.06,{brasG:[[-112,-270],[-156,-196]],...(T>=tSer-.2&&T<tSie?{brasD:[[108,-300],[176,-318]]}:{})}); /* la ceinture qu'il vérifie */
      c.strokeStyle='#ced4da'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(380,640); c.quadraticCurveTo(440,650,518,556); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.save(); c.translate(512,562); c.rotate(-.6+Math.sin(T*3)*.08); c.beginPath(); c.roundRect(-30,-21,60,42,8); c.fill(); c.stroke(); c.restore(); c.fillStyle='#a9714b'; c.beginPath(); c.arc(532,548,15,0,7); c.fill();
      if(T>=tSer-.2&&T<tSie) plateauTa18P(c,905,408,190);
      et(c,T,finTitre+.08,'Dylan',520,170,62,BLEU); et(c,T,tSt,'steward',920,170,62,VERT);
      if(T<tSer-.2) et(c,T,tVer,'il vérifie les ceintures',815,680,48,ORANGE); if(T<tSie) et(c,T,tSer-.2,'il sert les repas',900,680,50,ORANGE); et(c,T,tTr0,'3 sièges',935,650,70,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`de ceintures${NBSP}?`,mq1('de',2),mq1('ceintures',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['12','douze'],['9','neuf'],['18','dix-huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`18${NBSP}ceintures`,t18)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de rangées',tComb2,mq2('de'),mq2('rangées')),ph(`peut-il servir${NBSP}?`,mq2('peut-il'),mq2('servir'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['21','vingt'],['8','huit'],['9','neuf']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`8${NBSP}rangées`,tH2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t21+.8,'La table<br>de 3');
  return { clips,FIN,titre:"Les sièges du steward",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
