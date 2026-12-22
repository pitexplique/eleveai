/* ============================================================
   Série Ti Margo, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 81 : « Les rues de l'urbaniste » (micro droite_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-droites-defi-paysage.json.
   Kenza, urbaniste (veste violette, crayon rouge), une maquette de quartier, une famille de canards en plastique sur le petit pont.
   Leçons : l'avenue (horizontale) et la rue des Lilas (verticale) : produit scalaire (1, 0)·(0, −1) = 0, petit carré juste ; le chemin des canards : même direction (1, 0), même écart ;
   la ruelle à 50° : l'équerre (coin au croisement, côtés à 180° et 90°) laisse un trou de 40° avec la ruelle.
   Q1 : Lilas et Roses toutes deux perpendiculaires à l'avenue → B parallèles (les deux de direction (0, −1)). Q2 : 3 h, 9 h, 2 h → C (2 h : 60°, l'équerre laisse un trou de 30°) ;
   3 h : aiguilles à 0° et 90°, 9 h : à 180° et 90° (produit scalaire nul) : l'équerre rentre pile.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Sd81P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd81P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd81P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* KENZA, l'urbaniste : veste violette, chignon ; dessine = true : elle trace sur la table (main gauche basse, crayon vers le bas) ; sinon le crayon rouge levé dans la main droite */
function kenzaSd81P(c,x,yBas,s,{dessine=false}={}){ const o=dessine?{brasG:[[-104,-300],[-168,-262]]}:{brasD:[[100,-330],[116,-420]]};
  persoSd81P(c,x,yBas,s,{haut:'#7048e8',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon',bottes:'#5c3a1e',foulard:'#ffd43b',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; const [a,b,d,e]=dessine?[-160,-276,-190,-200]:[116,-404,116,-500];
  c.strokeStyle='#c92a2a'; c.lineWidth=16; c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke();
  const L=Math.hypot(d-a,e-b), ux=(d-a)/L, uy=(e-b)/L; c.fillStyle='#f4d6a0'; c.beginPath(); c.moveTo(d+uy*8,e-ux*8); c.lineTo(d+ux*22,e+uy*22); c.lineTo(d-uy*8,e+ux*8); c.closePath(); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.arc(d+ux*18,e+uy*18,4,0,7); c.fill(); c.restore(); }
/* Un CANARD EN PLASTIQUE jaune : (x, y) le bas du corps, s, sens 1 = tourné vers la droite. Largeur ≈ 80 × s. */
function canardSd81P(c,x,y,s,sens=1){ c.save(); c.translate(x,y); c.scale(sens*s,s); c.lineJoin='round';
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-26); c.quadraticCurveTo(-46,-44,-30,-36); c.quadraticCurveTo(-10,-30,10,-28); c.quadraticCurveTo(40,-30,36,-8); c.quadraticCurveTo(30,4,0,4); c.quadraticCurveTo(-36,4,-40,-26); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(18,-46,19,0,7); c.fill(); c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.ellipse(40,-42,13,6,.1,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(24,-50,3.4,0,7); c.fill(); c.strokeStyle='#e8a10a'; c.lineWidth=3; c.beginPath(); c.moveTo(-14,-22); c.quadraticCurveTo(2,-10,16,-20); c.stroke(); c.restore(); }
/* Une ROUTE vue d'en haut, de (x1, y1) à (x2, y2), largeur w ; son AXE (la droite du dessin) en tirets blancs ; coul = le bitume */
function routeSd81P(c,x1,y1,x2,y2,{w=76,coul='#868e96',u=1,axe='#f8f9fa'}={}){ if(u<=0) return; u=Math.min(1,u); const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u; c.lineCap='butt';
  c.strokeStyle='#495057'; c.lineWidth=w+8; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); c.strokeStyle=coul; c.lineWidth=w; c.stroke();
  c.save(); c.setLineDash([22,16]); c.strokeStyle=axe; c.lineWidth=5; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); c.restore(); }
/* Une VOITURE vue d'en haut : (x, y) le centre, angle a (radians, 0 = vers la droite) */
function voitureSd81P(c,x,y,a,coul){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-17,68,34,10); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(6,-13,16,26,4); c.fill(); c.beginPath(); c.roundRect(-24,-12,12,24,4); c.fill(); c.fillStyle='#ffe066'; c.fillRect(30,-14,4,7); c.fillRect(30,7,4,7); c.restore(); }
/* LE PLAN du quartier (fond vert clair) : rectangle de (x0, y0) à (x1, y1), quelques arbres sur les bords */
function planSd81P(c,x0,y0,x1,y1,arbres=[]){ c.fillStyle='#d3f9d8'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,14); c.fill(); c.stroke();
  for(const [x,y,r] of arbres){ c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.arc(x+5,y+6,r,0,7); c.fill(); c.fillStyle='#51cf66'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.45,0,7); c.fill(); } }
/* LA MAQUETTE sur la table (accroche) : le bureau, la table, l'avenue, la rue, le parc, la place, l'étang et son petit pont ; p = la traversée des canards (0 → 1) ; tr = le trait rouge de Kenza (0 → 1) */
function maquetteSd81P(c,T,p,tr){ c.fillStyle='#e7f5ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d0ebff'; for(let x=-140;x<1200;x+=110) c.fillRect(x,-60,8,460);
  c.fillStyle='#fff'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.rect(30,60,300,190); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(30+k*50,60); c.lineTo(30+k*50,250); c.moveTo(30,60+k*32); c.lineTo(330,60+k*32); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-130,650,1040,34); for(const x of [-100,840]) c.fillRect(x,684,40,60);
  c.fillStyle='#b2f2bb'; c.strokeStyle='#6b3f1d'; c.lineWidth=8; c.beginPath(); c.rect(-120,360,1020,292); c.fill(); c.stroke();
  routeSd81P(c,-116,560,896,560,{w:56}); routeSd81P(c,120,364,120,648,{w:44});
  c.fillStyle='#ced4da'; c.fillRect(640,592,170,56); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(725,620,18,0,7); c.fill();
  for(const [x,y,w,h,m,t] of [[-60,470,50,34,'#ffd8a8','#c92a2a'],[10,470,46,40,'#d0bfff','#1864ab'],[210,616,52,30,'#ffec99','#2b8a3e'],[280,616,46,30,'#ffc9c9','#1864ab'],[-70,624,50,26,'#a5d8ff','#c92a2a']]){
    c.fillStyle=m; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2.5; c.beginPath(); c.rect(x,y-h,w,h); c.fill(); c.stroke(); c.fillStyle=t; c.beginPath(); c.moveTo(x-5,y-h); c.lineTo(x+w/2,y-h-w*.45); c.lineTo(x+w+5,y-h); c.closePath(); c.fill(); }
  for(const [x,y,r] of [[700,400,24],[760,420,28],[820,398,22],[730,470,22],[810,480,26]]){ c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.45,0,7); c.fill(); }
  c.fillStyle='#4dabf7'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.ellipse(430,450,190,62,0,0,7); c.fill(); c.stroke();
  /* le pont en arc : de x 300 à 560, sommet 40 px plus haut */
  const py=x=>450-40*Math.sin(Math.PI*(x-300)/260); c.strokeStyle='#8a4b1f'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); for(let x=300;x<=560;x+=10) x===300?c.moveTo(x,py(x)):c.lineTo(x,py(x)); c.stroke();
  c.strokeStyle='#c47a2c'; c.lineWidth=4; c.beginPath(); for(let x=300;x<=560;x+=10) x===300?c.moveTo(x,py(x)-14):c.lineTo(x,py(x)-14); c.stroke();
  /* la famille de canards traverse le pont */
  for(const [dx,s] of [[0,1.35],[-62,.82],[-112,.82],[-160,.82]]){ const x=400+220*p+dx; canardSd81P(c,x,(x>=300&&x<=560?py(x):452)-6,s,1); }
  if(tr>0){ c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(630,524); c.lineTo(630+170*tr,524); c.stroke(); } }
/* UNE HORLOGE avec l'équerre posée au centre : a, sens comme equerreFA ; trou = [de, à] en degrés (secteur rouge, le vide entre l'aiguille et l'équerre) */
function horlogeEqSd81P(c,x,y,r,h,{eq=null,trou=null,code=0}={}){ horlogeDO(c,x,y,r,{h,m:0,coque:'#495057'});
  if(eq&&eq.z>0) equerreFA(c,x,y,{a:eq.a,sens:eq.sens,L1:r*.95,L2:r*.78,z:eq.z,alpha:.92});
  if(trou&&trou.u>0){ c.fillStyle=`rgba(224,49,49,${.5*Math.min(1,trou.u)})`; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.7,-trou.a*Math.PI/180,-trou.de*Math.PI/180); c.closePath(); c.fill(); }
  if(code>0){ const [a1,a2]=code===1?[0,90]:[180,90]; codeFA(c,[x,y],[x+Math.cos(a1*Math.PI/180),y-Math.sin(a1*Math.PI/180)],[x+Math.cos(a2*Math.PI/180),y-Math.sin(a2*Math.PI/180)],{t:r*.24,lw:4}); } }

FILMS['droites-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.32, '01-croisees':9.39, '02-cote-a-cote':8.68, '03-ni-ni':12.47, '04-question':20.14, '04b-reponse':16.1, '05-question':17.65, '05b-reponse':12.815, '06-appris':13.35, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['droites-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:48px!important;line-height:1.08;min-height:0!important;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), eas=u=>u*u*(3-2*u), JA='#ffd43b';
  const finTitre=m0('Kenza')-.08, tUr=m0('urbaniste'), tDs=m0('dessine'), tRu=m0('rues'), tPc=m0('parcs'), tPl=m0('places'), tCa=m0('canards');
  /* 01 : l'avenue et la rue des Lilas, perpendiculaires */
  const aAv=m1("L'avenue"), aLi=m1('Lilas'), aCr=m1('croisent'), aDr=m1('droit'), aPe=m1('perpendiculaires'), aCa=m1('carrefour'), aVo=m1('voitures');
  /* 02 : le chemin des canards, parallèle */
  const bCh=m2('chemin'), bCa=m2('canards'), bMe=m2('même'), bDi=m2('distance'), bPa=m2('parallèles'), bJa=m2('jamais');
  /* 03 : la ruelle en biais */
  const cRu=m3('ruelle'), cBi=m3('biais'), cCo=m3('coupent'), cPa=m3('parallèles'), cPas=m3('pas',2), cDr=m3('droit'), cPe=m3('perpendiculaires'), cNi=m3('Ni');
  /* Q1 */
  const dLi=mq1('Lilas'), dPe=mq1('perpendiculaire'), dRo=mq1('Roses'), dAu=mq1('aussi'), dCo=mq1('Comment');
  /* R1 */
  const eMo=mr1('montent'), eEc=mr1("l'écart"), eCh=mr1('change'), ePa=mr1('parallèles'), eA=lettreT('04b-reponse','A'), eCf=mr1('confond'), eEl=mr1('elles',4), eC=lettreT('04b-reponse','C'), eVe=mr1('vérifie'), eEc2=mr1("l'écart",2);
  /* Q2 */
  const f3=mq2('trois'), f9=mq2('neuf'), f2=mq2('deux',2);
  /* R2 */
  const gEq=mr2("l'équerre"), gRe=mr2('rentre'), gAn=mr2('angle'), gDr=mr2('droit'), g2=mr2('deux'), gNe=mr2('ne'), gPa=mr2('pas'), gPe=mr2('perpendiculaires');
  const tA1=mA('coupent'), tA2=mA('angle'), tA3=mA('ni');
  /* Leçons : la ruelle à 50° passe par S = (520, 470) */
  const RU=50*Math.PI/180, ru=(d)=>[520+d*Math.cos(RU),470-d*Math.sin(RU)];
  const horloges=(c,T,o={})=>{ /* 3 h et 9 h en haut, 2 h en bas ; rayon 100 */
    const H=[[55,195,3,f3,`3${NBSP}h${NBSP}00`,55,48],[320,195,9,f9,`9${NBSP}h${NBSP}00`,320,48],[190,480,2,f2,`2${NBSP}h${NBSP}00`,410,440]];
    H.forEach(([x,y,h,t,s,ex,ey],i)=>{ if(T<t) return; horlogeEqSd81P(c,x,y,100,h,o[i]||{}); et(c,T,t,s,ex,ey,44,BLEU); }); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'parallèles ou perpendiculaires',470,52,54,ORANGE);
      apprisSd81P(c,T,1,-30,150,[`se coupent-elles${NBSP}?`,`jamais${NBSP}: parallèles`],tA1,{taille:56,coul:'#ffa94d'});
      apprisSd81P(c,T,2,-30,350,[`angle droit${NBSP}:`,'perpendiculaires'],tA2,{taille:56,coul:'#74c0fc'});
      apprisSd81P(c,T,3,-30,550,['ou ni l’un,','ni l’autre'],tA3,{taille:56,coul:'#ff8787'});
      if(T>=tA1+1.2){ for(const y of [150,230]) routeSd81P(c,780,y,1110,y,{w:34,u:lu(T,tA1+1.2,.6)}); }
      if(T>=tA2){ routeSd81P(c,790,400,1110,400,{w:34,u:lu(T,tA2,.5)}); routeSd81P(c,950,310,950,490,{w:34,u:lu(T,tA2,.5)}); if(T>=tA2+.6) codeFA(c,[950,400],[951,400],[950,399],{t:30,lw:4}); }
      if(T>=tA3){ routeSd81P(c,790,610,1110,610,{w:34,u:lu(T,tA3,.5)}); const d=110; routeSd81P(c,950-d*Math.cos(RU),610+d*Math.sin(RU),950+d*Math.cos(RU),610-d*Math.sin(RU),{w:34,u:lu(T,tA3+.2,.5)}); } }
    else if(T>=r2){ /* l'équerre sur chaque cadran */
      horloges(c,T,{0:{eq:{a:0,sens:1,z:lu(T,gEq,.4)},code:T>=gDr?1:0},1:{eq:{a:180,sens:-1,z:lu(T,gRe,.4)},code:T>=gDr?2:0},2:{eq:{a:30,sens:1,z:lu(T,g2,.4)},trou:{de:90,a:120,u:lu(T,gNe,.5)}}});
      if(T>=gPe) marqueFA(c,410,535,true,{s:50,u:lu(T,gPe,.4)});
      piegeTA(c,T,'A',-54,616,[`3${NBSP}h${NBSP}: angle droit`],gEq,gAn,gDr+.3,{taille:44});
      piegeTA(c,T,'B',-54,692,[`9${NBSP}h${NBSP}: angle droit`],gRe,gAn,gDr+.3,{taille:44}); }
    else if(T>=q2){ /* l'horloge de la place : 3 h, 9 h, 2 h */
      kenzaSd81P(c,5,712,.42);
      horloges(c,T); }
    else if(T>=r1){ /* les deux rues : même écart en haut et en bas */
      planSd81P(c,-90,90,380,392,[[180,150,22],[180,250,20]]);
      routeSd81P(c,-90,340,380,340,{w:60}); routeSd81P(c,60,100,60,310,{w:50}); routeSd81P(c,300,100,300,310,{w:50});
      codeFA(c,[60,340],[61,340],[60,339],{t:30,lw:4}); codeFA(c,[300,340],[301,340],[300,339],{t:30,lw:4});
      for(const [t,y] of [[eEc,140],[eCh,270]]) if(T>=t){ const u=lu(T,t,.4), m=180, h=120*u; c.strokeStyle=JA; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(m-h,y); c.lineTo(m+h,y); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(72,y-13); c.lineTo(60,y); c.lineTo(72,y+13); c.moveTo(288,y-13); c.lineTo(300,y); c.lineTo(288,y+13); c.stroke(); } }
      et(c,T,ePa,'parallèles',250,45,54,VERT,1);
      piegeTA(c,T,'A',-54,470,['avec l’avenue,','pas entre elles'],eA,eCf,eEl+.3,{taille:48});
      piegeTA(c,T,'C',-54,620,['l’écart ne','change pas'],eC,eVe,eEc2+.3,{taille:48}); }
    else if(T>=q1){ /* la rue des Lilas, puis la rue des Roses, perpendiculaires à l'avenue */
      planSd81P(c,-90,110,380,620,[[180,180,24],[180,420,22]]);
      routeSd81P(c,-90,560,380,560,{w:66}); if(T>=dLi) routeSd81P(c,60,120,60,527,{w:52,u:lu(T,dLi,.6)}); if(T>=dRo) routeSd81P(c,300,120,300,527,{w:52,u:lu(T,dRo,.6)});
      if(T>=dPe) codeFA(c,[60,560],[61,560],[60,559],{t:32,lw:4,u:lu(T,dPe,.5)}); if(T>=dAu) codeFA(c,[300,560],[301,560],[300,559],{t:32,lw:4,u:lu(T,dAu,.5)});
      et(c,T,dLi,'Lilas',60,70,48,ROSE); et(c,T,dRo,'Roses',300,70,48,ROSE); et(c,T,q1+.2,'l’avenue',150,665,48,BLEU);
      if(T>=dCo) ecrire(c,'?',180,330,110*Math.min(1.08,zoom(T,dCo,.35)),JA);
      kenzaSd81P(c,450,700,.45); }
    else if(T>=l3){ /* la ruelle en biais : ni parallèle, ni perpendiculaire */
      planSd81P(c,-90,110,1130,705,[[120,200,30],[900,620,30],[1060,560,26]]);
      routeSd81P(c,-90,470,1130,470,{w:76});
      const [x1,y1]=ru(-300), [x2,y2]=ru(470); if(T>=cRu) routeSd81P(c,x1,y1,x2,y2,{w:60,u:lu(T,cRu,1)});
      if(T>=cCo){ c.fillStyle=`rgba(255,212,59,${.6*lu(T,cCo)})`; c.beginPath(); c.arc(520,470,44,0,7); c.fill(); }
      if(T>=cPas) equerreFA(c,520,470,{a:180,sens:-1,L1:300,L2:230,z:lu(T,cPas,.45),alpha:.95}); /* coin au croisement : côtés vers 180° (avenue) et 90° ; la ruelle à 50° : trou de 40° */
      if(T>=cDr){ c.fillStyle=`rgba(224,49,49,${.55*lu(T,cDr,.5)})`; c.beginPath(); c.moveTo(520,470); c.arc(520,470,150,-Math.PI/2,-RU); c.closePath(); c.fill(); }
      et(c,T,cPa,'pas parallèles',190,180,54,ROSE); et(c,T,cPe,'pas perpendiculaires',800,630,54,ROSE); et(c,T,cNi,'ni l’un, ni l’autre !',320,58,58,ORANGE,1); }
    else if(T>=l2){ /* le chemin des canards, parallèle à l'avenue */
      planSd81P(c,-90,110,1130,705,[[180,370,26],[620,380,30],[960,390,26],[400,640,26]]);
      routeSd81P(c,-90,520,1130,520,{w:80}); routeSd81P(c,-90,250,1130,250,{w:42,coul:'#d9a066',axe:'#8a5a2b'});
      for(const [i,x] of [[0,60],[1,430],[2,800]]){ const t=bMe+i*.3; if(T<t) continue; const u=lu(T,t,.4), m=385, h=135*u; c.strokeStyle=JA; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,m-h); c.lineTo(x,m+h); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(x-13,262); c.lineTo(x,250); c.lineTo(x+13,262); c.moveTo(x-13,508); c.lineTo(x,520); c.lineTo(x+13,508); c.stroke(); } et(c,T,bDi+i*.3,'même écart',x+170,385,48,ORANGE); }
      if(T>=bCa) for(const [dx,s] of [[0,1],[-70,.62],[-120,.62],[-170,.62]]){ const x=-40+(T-bCa)*95+dx; if(x>-60&&x<1100) canardSd81P(c,x,264,s*1.15,1); }
      et(c,T,bCh,'le chemin des canards',520,170,52,VERT); et(c,T,l2+.2,'l’avenue',100,640,48,BLEU);
      et(c,T,bPa,'parallèles',520,60,62,VERT,1); et(c,T,bJa,'jamais de croisement',640,640,52,ROSE); }
    else if(T>=l1){ /* l'avenue et la rue des Lilas : perpendiculaires */
      planSd81P(c,-90,110,1130,705,[[150,220,30],[700,600,30],[160,620,26],[1060,240,26]]);
      routeSd81P(c,-90,470,1130,470,{w:80}); if(T>=aLi-.3) routeSd81P(c,420,114,420,700,{w:64,u:lu(T,aLi-.3,.7)});
      if(T>=aDr) codeFA(c,[420,470],[421,470],[420,469],{t:44,lw:6,u:lu(T,aDr,.5)}); /* (1, 0)·(0, −1) = 0 */
      if(T>=aCa){ c.fillStyle=`rgba(255,212,59,${.45*lu(T,aCa)})`; c.beginPath(); c.arc(420,470,70,0,7); c.fill(); if(T>=aDr) codeFA(c,[420,470],[421,470],[420,469],{t:44,lw:6}); }
      if(T>=aVo-.8){ const v=eas(lu(T,aVo-.8,1.6)); voitureSd81P(c,-60+(320-(-60))*v,492,0,'#e03131'); voitureSd81P(c,400,130+(370-130)*v,Math.PI/2,'#1c7ed6'); }
      et(c,T,aAv,'l’avenue',900,385,52,BLEU); et(c,T,aLi,'rue des Lilas',700,200,52,ROSE); et(c,T,aPe,'perpendiculaires',520,60,62,VERT,1); }
    else { /* l'accroche : la maquette du quartier */
      maquetteSd81P(c,T,lu(T,tCa-4.5,6.5),lu(T,tDs,2.5));
      kenzaSd81P(c,980,714,.95,{dessine:true});
      et(c,T,finTitre+.08,'Kenza',960,70,58,BLEU); et(c,T,tUr,'urbaniste',960,160,54,VERT);
      et(c,T,tRu,'les rues',60,300,52,ORANGE); et(c,T,tPc,'les parcs',345,300,52,VERT); et(c,T,tPl,'les places',680,300,52,ROSE);
      et(c,T,tCa,'les canards',570,200,52,ORANGE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Comment sont ces deux rues,',dCo,mq1('sont'),mq1('ces'),mq1('deux'),mq1('rues')),ph(`l’une par rapport à l’autre${NBSP}?`,mq1("l'une"),mq1('par'),mq1('rapport'),mq1('à',2),mq1("l'autre"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Perpendiculaires','perpendiculaires'],['Parallèles','parallèles'],['Ni l’un ni l’autre','ni']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`Parallèles${NBSP}!`,ePa)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('À quelle heure ses deux aiguilles',mq2('À'),mq2('quelle'),mq2('heure'),mq2('ses'),mq2('deux'),mq2('aiguilles')),ph(`ne sont-elles pas perpendiculaires${NBSP}?`,mq2('ne'),mq2('sont-elles'),mq2('pas'),mq2('perpendiculaires'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`À 3${NBSP}h`,'trois'],[`À 9${NBSP}h`,'neuf'],[`À 2${NBSP}h`,'deux',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`À 2${NBSP}h`,mr2('À',2),g2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l3+10,'Parallèles ou<br>perpendiculaires&nbsp;?');
  return { clips,FIN,titre:"Les rues de l'urbaniste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
