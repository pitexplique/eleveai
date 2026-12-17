/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 26 : « Les plateaux du traiteur » (micro tables_melangees), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-tables-melangees-paysage.json.
   Raphaël, traiteur. 3 × 8 = 8 × 3 = 24 ; 4 × 7 : 7 → 14 → 28 ; 9 × 6 = 60 − 6 = 54.
   Q1 : 8 plateaux de 7 ; A 54, B 56, C 48 → B (40 + 16). Q2 : 36 verrines ; A 4 × 9, B 6 × 7, C 4 × 8 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta26P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa26P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa26P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une BOUCHÉE : (x, y) le centre, r ; type 'tarte', 'feuillete', 'chou', 'quiche', 'verrine' */
function boucheeTa26P(c,x,y,r,type){ c.save(); c.translate(x,y); c.scale(r/20,r/20); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#6b3f17'; c.lineWidth=2.2; const rond=(a,b,q)=>{ c.beginPath(); c.arc(a,b,q,0,7); c.fill(); };
  if(type==='tarte'){ c.fillStyle='#d9a066'; c.beginPath(); for(let i=0;i<=24;i++){ const a=i*Math.PI/12, q=i%2?20:17.5; c.lineTo(Math.cos(a)*q,Math.sin(a)*q); } c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; rond(0,0,13.5); c.fillStyle='#e03131'; for(const [a,b] of [[0,-6],[-6,4],[6,4]]){ rond(a,b,5.4); } c.fillStyle='#69b34c'; rond(0,0,2.6); }
  if(type==='quiche'){ c.fillStyle='#d9a066'; c.beginPath(); c.arc(0,0,20,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; rond(0,0,14.5); c.fillStyle='#2b8a3e'; for(const [a,b] of [[-6,-5],[6,-3],[0,7]]) rond(a,b,2.8); c.fillStyle='#f06595'; for(const [a,b] of [[1,-8],[-7,4],[7,5]]) rond(a,b,2.6); }
  if(type==='chou'){ c.fillStyle='#e8a552'; c.beginPath(); c.arc(-9,6,10.5,0,7); c.arc(9,6,10.5,0,7); c.arc(0,-5,13.5,0,7); c.fill(); c.beginPath(); c.arc(0,-1,18.5,0,7); c.fill(); c.stroke(); c.fillStyle='#6b3f17'; c.beginPath(); c.moveTo(-15,-5); c.quadraticCurveTo(0,-26,15,-5); c.quadraticCurveTo(10,1,5,-5); c.quadraticCurveTo(0,4,-5,-4); c.quadraticCurveTo(-10,2,-15,-5); c.closePath(); c.fill(); }
  if(type==='feuillete'){ c.fillStyle='#e8a552'; c.beginPath(); c.roundRect(-19,-14,38,28,7); c.fill(); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=2.4; for(const k of [-10,0,10]){ c.beginPath(); c.moveTo(k-4,9); c.lineTo(k+4,-9); c.stroke(); } }
  if(type==='verrine'){ c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-14,-18); c.lineTo(14,-18); c.lineTo(10,19); c.lineTo(-10,19); c.closePath(); c.fill(); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(-11,8); c.lineTo(11,8); c.lineTo(10,19); c.lineTo(-10,19); c.closePath(); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(-12.6,-4); c.lineTo(12.6,-4); c.lineTo(11,8); c.lineTo(-11,8); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-14,-18); c.lineTo(14,-18); c.lineTo(10,19); c.lineTo(-10,19); c.closePath(); c.stroke(); }
  c.restore(); }
/* Un PLATEAU : (x, y) le centre, w, h ; n bouchées en 2 rangées (3 si trois) ; jaunes = les n dernières sur fond jaune ; alpha */
function plateauTa26P(c,x,y,w,h,{n=0,type='tarte',z=1,alpha=1,jaunes=0,rangs=2}={}){ if(z<=0||alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); const k=Math.min(1.05,z); c.scale(k,k); const e=Math.max(2.5,w*.012); c.strokeStyle='#868e96'; c.lineWidth=e;
  c.fillStyle='#ced4da'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*w/2-(sg>0?w*.06:0),-h*.17,w*.06,h*.34,w*.025); c.fill(); c.stroke(); }
  c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(-w*.46,-h/2,w*.92,h,h*.2); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-w*.46+e*2.4,-h/2+e*2.4,w*.92-e*4.8,h-e*4.8,h*.15); c.fill();
  const haut=Math.ceil(n/rangs), p=w*.84/Math.max(3,haut), ph=h*.86/rangs, r=Math.min(p*.42,ph*.43); for(let i=0;i<n;i++){ const l=Math.floor(i/haut), nb=Math.min(haut,n-l*haut), px=(i-l*haut-(nb-1)/2)*p, py=(l-(rangs-1)/2)*ph; if(i>=n-jaunes){ c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(px,py,r*1.3,0,7); c.fill(); } boucheeTa26P(c,px,py,r,type); } c.restore(); }
/* Raphaël, le traiteur : veste blanche à boutons, foulard, toque */
function raphaelTa26P(c,x,yBas,s,o={}){ persoTa26P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#343a40',peau:'#f1c27d',cheveux:'#8a4b16',foulard:'#e03131',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#343a40'; for(const sg of [-1,1]) for(const y of [-330,-290,-250]){ c.beginPath(); c.arc(sg*20,y,5.5,0,7); c.fill(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=4; c.fillStyle='#fff'; c.beginPath(); c.moveTo(-38,-500); c.bezierCurveTo(-92,-530,-60,-598,-24,-578); c.bezierCurveTo(-14,-616,36,-612,34,-578); c.bezierCurveTo(74,-590,84,-526,38,-500); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-44,-516,88,32,7); c.fill(); c.stroke(); c.restore(); }
/* La cuisine : carrelage, étagère de casseroles, plan de travail en inox */
function cuisineTa26P(c){ c.fillStyle='#fff9db'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#ffec99'; c.lineWidth=4; for(let x=-99;x<1200;x+=76){ c.beginPath(); c.moveTo(x,100); c.lineTo(x,600); c.stroke(); } for(let y=110;y<600;y+=76){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(520,262,590,14); c.fillRect(545,436,560,12); c.lineJoin='round'; for(const [x,w,h,t] of [[600,104,74,'#c2410c'],[752,124,92,'#adb5bd'],[905,104,66,'#c2410c'],[1035,86,84,'#adb5bd']]){ c.fillStyle=t; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,262-h,w,h,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w/2-6,262-h-9,w+12,12,5); c.fill(); c.stroke(); c.beginPath(); c.arc(x,262-h-13,7,0,7); c.fill(); c.stroke(); } }
/* Le BON DE COMMANDE : (x, y) le centre, w, h */
function bonTa26P(c,x,y,w,h){ c.save(); c.fillStyle='#fffdf5'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,10); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-46,y-h/2-15,92,30,8); c.fill(); c.stroke(); ecrire(c,'commande',x,y-h*.2,44,'#495057'); c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w*.4,y-h*.03); c.lineTo(x+w*.4,y-h*.03); c.stroke(); c.restore(); }

FILMS['tables-melangees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.15, '01-ordre':10.63, '02-astuce-4':7.795, '03-astuce-9':9.78, '04-question':16.03, '04b-reponse':12.39, '05-question':17.05, '05b-reponse':14.745, '06-appris':10.835, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tables-melangees'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Raphaël')-.08, tTra=m0('traiteur'), tMar=m0('mariages'), tFet=m0('fêtes'), tPre=m0('prépare'), tTou=m0('toutes');
  const a3=m1('Trois'), a8=m1('huit'), b3=m1('Trois',2), bF=m1('fois'), b8=m1('huit',2), c8=m1('huit',3), cF=m1('fois',2), c3=m1('trois',3), t24=m1('vingt-quatre'), tCh=m1('choisis');
  const d4=m2('Quatre'), tAv=m2('Avec'), tDb=m2('double'), t14=m2('quatorze'), t28=m2('vingt-huit');
  const e9=m3('Neuf'), eS=m3('six'), eD=m3('dix'), eD2=m3('dix',2), eF=m3('fois'), eS2=m3('six',2), t60=m3('soixante'), eM=m3('moins'), eS3=m3('six',3), t54=m3('cinquante-quatre');
  const t8Q=mq1('Huit'), t7Q=mq1('sept'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tH=mr1('Huit'), tF=mr1('fois'), tC=mr1('cinq'), t40=mr1('quarante'), tP=mr1('plus'), tH2=mr1('huit',2), tF2=mr1('fois',2), tD=mr1('deux'), t16=mr1('seize'), t56=mr1('cinquante-six'), tN=mr1('neuf'), tS=mr1('six'), tH3=mr1('huit',3), tS2=mr1('six',2);
  const t36Q=mq2('trente-six'), tQuel=mq2('Quels');
  const R2=w=>lettreT('05b-reponse',w), f4=mr2('Quatre'), fF=mr2('fois'), f9=mr2('neuf'), t36=mr2('trente-six'), fS=mr2('six'), fS3=mr2('six',3), t42=mr2('quarante-deux'), fQ2=mr2('quatre',2), t32=mr2('trente-deux');
  const tA1=mA('choisis'), tA4=mA('quatre'), tAd=mA('deux'), tA9=mA('neuf'), tAm=mA('moins'), rep1=tH-.12, rep2=f4-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa26P(c,T,1,-20,110,['je choisis l\'ordre','le plus facile'],tA1,{taille:80,coul:'#74c0fc'});
      apprisTa26P(c,T,2,-20,360,[`× 4${NBSP}: deux doubles`],tA4,{taille:84});
      apprisTa26P(c,T,3,-20,540,[`× 9${NBSP}: dix fois,`,'moins une fois'],tA9,{taille:80,coul:'#ffd43b'}); plateauTa26P(c,930,150,330,180,{n:8}); }
    else if(T>=rep2){ /* 4 plateaux de 9 */
      ligneTA(c,T,200,60,[['4',f4],['×',fF,J],['9',f9],['=',t36],['36',t36,OK]],104,{maxW:540});
      for(let i=0;i<4;i++){ const t=f4+i*.12; if(T>=t) plateauTa26P(c,60+(i%2)*286,212+Math.floor(i/2)*172,274,156,{n:9,type:'verrine',z:zoom(T,t,.25)}); }
      piegeTA(c,T,'B',-50,542,['6 × 6 = 36','6 × 7 = 42'],R2('B'),fS,t42,{taille:54});
      piegeTA(c,T,'C',-50,660,[`4 × 8 = 32`],R2('C'),fQ2,t32,{taille:54}); }
    else if(T>=q2){ /* le bon de commande, trois plateaux vides */
      raphaelTa26P(c,32,845,1.2,{brasD:[[106,-296],[112,-372]]}); bonTa26P(c,325,150,310,220); if(T>=t36Q) ecrire(c,'36 verrines',325,195,50*Math.min(1.05,zoom(T,t36Q,.35)),'#d9480f'); for(let i=0;i<3;i++){ const t=tQuel+i*.12; if(T>=t) plateauTa26P(c,330,365+i*128,296,112,{z:zoom(T,t,.25)}); } }
    else if(T>=rep1){ /* 5 + 2 : 40 + 16 */
      ligneTA(c,T,200,48,[['8',tH],['×',tF,J],['5',tC],['=',t40],['40',t40]],88,{maxW:540});
      ligneTA(c,T,200,142,[['8',tH2],['×',tF2,J],['2',tD,'#74c0fc'],['=',t16],['16',t16,'#74c0fc']],88,{maxW:540});
      ligneTA(c,T,200,240,[['40',t56-.4],['+',t56-.3,J],['16',t56-.2,'#74c0fc'],['=',t56],['56',t56,OK]],94,{maxW:540});
      for(let i=0;i<8;i++) plateauTa26P(c,200+(i%4-1.5)*146,344+Math.floor(i/4)*106,134,92,{n:7,type:'quiche',jaunes:T>=tH2?2:0});
      piegeTA(c,T,'A',-50,578,[`9 × 6 = 54`],R1('A'),tN,tS,{taille:56});
      piegeTA(c,T,'C',-50,670,[`8 × 6 = 48`],R1('C'),tH3,tS2,{taille:56}); }
    else if(T>=q1){ /* 8 plateaux de 7 */
      ligneTA(c,T,200,55,[['8',t8Q],['×',t7Q-.2,J],['7',t7Q],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      for(let i=0;i<8;i++){ const t=t8Q+i*.09; if(T>=t) plateauTa26P(c,58+(i%2)*288,180+Math.floor(i/2)*150,276,134,{n:7,type:'quiche',z:zoom(T,t,.25)}); } }
    else if(T>=l3){ /* 10 plateaux, moins un */
      const fin=T>=eM?Math.max(0,1-(T-eM)/.6):1; for(let i=0;i<10;i++){ const t=i<9?e9+i*.07:eD; if(T>=t) plateauTa26P(c,520+(i%5-2)*240,82+Math.floor(i/5)*142,226,126,{n:6,type:'chou',z:zoom(T,t,.25),alpha:i===9?fin:1}); }
      if(T>=eM+.4) ecrire(c,'− 1',1000,224,92,J);
      ligneTA(c,T,520,385,[['9',e9],['×',eS-.2,J],['6',eS],['=',eS+.3],[T>=t54?'54':'?',T>=t54?t54:eS+.3,T>=t54?OK:RG]],112);
      ligneTA(c,T,520,518,[['10',eD2],['×',eF,J],['6',eS2],['=',t60],['60',t60]],112);
      ligneTA(c,T,520,650,[['60',eM-.15],['−',eM,J],['6',eS3,J],['=',t54],['54',t54,OK]],112); }
    else if(T>=l2){ /* 4 plateaux de 7 : deux doubles */
      for(let i=0;i<4;i++){ const t=d4+i*.12; if(T>=t) plateauTa26P(c,520+(i-1.5)*304,105,272,166,{n:7,type:'feuillete',z:zoom(T,t,.25)}); }
      chaineTA(c,T,520,420,[['7',tAv],['14',t14],['28',t28]],{taille:140});
      ligneTA(c,T,520,620,[['4',d4+.4],['×',d4+.6,J],['7',d4+.9],['=',t28],['28',t28,OK]],134); }
    else if(T>=l1){ /* 3 plateaux de 8 */
      for(let i=0;i<3;i++){ const t=a3+i*.12; if(T>=t) plateauTa26P(c,520+(i-1)*400,135,356,218,{n:8,z:zoom(T,t,.25)}); }
      ligneTA(c,T,520,365,[['3',b3],['×',bF,J],['8',b8],['=',c8-.15],['8',c8],['×',cF,J],['3',c3]],134);
      ligneTA(c,T,520,505,[['=',t24-.1],['24',t24,OK]],140); if(T>=tCh) ecrire(c,'je choisis l\'ordre le plus facile',520,645,72,J); }
    else { /* l'accroche : la cuisine */
      cuisineTa26P(c); raphaelTa26P(c,130,815,1.25,{brasG:[[-104,-290],[-70,-236]],brasD:[[100,-300],[150+Math.sin(T*2)*10,-282]]});
      c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=5; c.fillRect(-140,590,1340,260); c.beginPath(); c.moveTo(-140,590); c.lineTo(1200,590); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(-140,592,1340,18);
      plateauTa26P(c,400,515,300,150,{n:8}); boucheeTa26P(c,130+(158+Math.sin(T*2)*10)*1.25,815-296*1.25,27,'tarte');
      if(T>=tPre){ plateauTa26P(c,700,520,220,130,{n:6,type:'chou',z:zoom(T,tPre,.3)}); } if(T>=tPre+.15) plateauTa26P(c,980,520,290,136,{n:9,type:'verrine',z:zoom(T,tPre+.15,.3)}); if(T>=tPre+.3){ plateauTa26P(c,700,375,250,118,{n:7,type:'feuillete',z:zoom(T,tPre+.3,.3)}); plateauTa26P(c,985,386,170,96,{n:4,type:'quiche',z:zoom(T,tPre+.4,.3)}); }
      et(c,T,finTitre+.08,'Raphaël',400,58,62,BLEU); et(c,T,tTra,'traiteur',720,58,62,VERT); if(T<tTou) et(c,T,T>=tFet?tFet:tMar,T>=tFet?'les fêtes':'les mariages',800,662,60,ORANGE); et(c,T,tTou,'toutes les tailles',800,662,60,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de mini-quiches${NBSP}?`,mq1('de',2),mq1('mini-quiches',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['54','cinquante-quatre'],['56','cinquante-six'],['48','quarante-huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`56${NBSP}mini-quiches`,t56)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Quels plateaux',tQuel,mq2('plateaux')),ph(`choisir${NBSP}?`,mq2('choisir'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['4 × 9','quatre'],['6 × 7','six'],['4 × 8','quatre',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`36${NBSP}verrines`,t36)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t28+.8,'Les tables<br>mélangées');
  return { clips,FIN,titre:"Les plateaux du traiteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
