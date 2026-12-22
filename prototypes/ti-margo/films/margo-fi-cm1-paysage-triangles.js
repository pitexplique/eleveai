/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 93 : « Les ailes de la fabricante de deltaplanes » (micro figure_triangle), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-triangles-paysage.json.
   Lison, fabricante de deltaplanes (mètre ruban autour du cou, pelote d'épingles au poignet), dans son hangar ; une buse plane dehors.
   Leçons : isocèle (deux côtés codés d'un même trait), équilatéral (trois côtés codés), rectangle (petit carré).
   Q1 : aile 5 m, 5 m, 8 m, à l'échelle (50 px par mètre), aucun angle droit → B (isocèle). Q2 : renfort 3, 4, 5 m (70 px par mètre), petit carré → C (rectangle).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi93P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi93P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisFi93P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Les PETITS TRAITS du codage : n traits identiques au milieu du côté A → B, perpendiculaires ; u (0 → 1) = apparition ; lueur = halo */
function traitsFi93P(c,A,B,n,{u=1,coul='#c92a2a',L=44,lw=9,lueur=0}={}){ if(!(u>0)) return; const k=Math.min(1.15,u), dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  if(lueur>0) halo_FA(c,mx,my,L*1.2+n*8,lueur); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, cx=mx+ux*o, cy=my+uy*o; c.beginPath(); c.moveTo(cx-nx*L/2*k,cy-ny*L/2*k); c.lineTo(cx+nx*L/2*k,cy+ny*L/2*k); c.stroke(); } c.restore(); }
/* Une rotation des points autour de (cx, cy), de a degrés */
const tourneFi93P=(pts,cx,cy,a)=>{ const t=a*Math.PI/180, co=Math.cos(t), si=Math.sin(t); return pts.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co]); };
const easeFi93P=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
/* LISON, fabricante de deltaplanes : combinaison bleue, tablier de toile, mètre ruban jaune autour du cou, pelote d'épingles rouge au poignet gauche */
function lisonFi93P(c,x,yBas,s,{brasD=null,brasG=null}={}){ const G=brasG||[[-90,-292],[-70,-236]];
  persoFi93P(c,x,yBas,s,{haut:'#1c7ed6',bas:'#1864ab',tablier:'#e9d8a6',bottes:'#495057',peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon',brasG:G,brasD:brasD||[[92,-290],[66,-238]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#fab005'; c.lineWidth=9; c.beginPath(); c.moveTo(-30,-404); c.quadraticCurveTo(-36,-360,-30,-300); c.moveTo(30,-404); c.quadraticCurveTo(36,-360,30,-300); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=2; for(const sg of [-1,1]) for(let y=-394;y<-306;y+=14){ c.beginPath(); c.moveTo(sg*33-4,y); c.lineTo(sg*33+4,y); c.stroke(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.arc(G[1][0],G[1][1]-24,16,0,7); c.fill(); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=2.5; for(const a of [-.6,0,.6]){ c.beginPath(); c.moveTo(G[1][0]+Math.sin(a)*10,G[1][1]-24-Math.cos(a)*10); c.lineTo(G[1][0]+Math.sin(a)*24,G[1][1]-24-Math.cos(a)*24); c.stroke(); }
  c.restore(); }
/* Une AILE DE DELTAPLANE vue du dessous : N le nez, G et D les bouts des ailes ; la quille du nez vers l'arrière, des lattes */
function aileFi93P(c,N,G,D,coul,{bord='#495057'}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const Q=[(G[0]+D[0])/2,(G[1]+D[1])/2];
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.moveTo(...N); c.lineTo(...G); c.quadraticCurveTo((G[0]+Q[0])/2,(G[1]+Q[1])/2-14,Q[0],Q[1]); c.quadraticCurveTo((D[0]+Q[0])/2,(D[1]+Q[1])/2-14,D[0],D[1]); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; for(const f of [.3,.6]){ for(const P of [G,D]){ const a=[N[0]+(P[0]-N[0])*f,N[1]+(P[1]-N[1])*f]; c.beginPath(); c.moveTo(...a); c.lineTo(a[0]+(Q[0]-N[0])*.35,a[1]+(Q[1]-N[1])*.35); c.stroke(); } }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(...N); c.lineTo(Q[0],Q[1]+8); c.stroke(); c.restore(); }
/* LA BUSE en vol plané, vue de dessous : (x, y) le corps ; ailes larges et droites, « doigts » sombres au bout, bande claire, queue en éventail rayée, bec crochu jaune */
function buseFi93P(c,x,y,s,{batt=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const BR='#7a4a21', BF='#4a2c12', CL='#e9d8a6';
  for(const sg of [-1,1]){ c.save(); c.scale(sg,1); c.rotate(-batt*.12);
    c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.moveTo(10,-14); c.quadraticCurveTo(90,-34,170,-24); c.lineTo(178,-6); c.lineTo(172,10); c.lineTo(166,20); c.quadraticCurveTo(90,26,12,14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=CL; c.beginPath(); c.moveTo(40,-6); c.quadraticCurveTo(100,-14,150,-10); c.lineTo(148,4); c.quadraticCurveTo(100,4,40,8); c.closePath(); c.fill();
    c.strokeStyle=BF; c.lineWidth=6; c.lineCap='round'; for(const [a,b] of [[170,-22],[178,-8],[174,6],[166,18]]){ c.beginPath(); c.moveTo(a-6,b); c.lineTo(a+16,b+(b-0)*.15); c.stroke(); }
    c.restore(); }
  c.fillStyle=BR; c.strokeStyle=BF; c.lineWidth=3; c.beginPath(); c.moveTo(-14,26); c.lineTo(-30,78); c.quadraticCurveTo(0,90,30,78); c.lineTo(14,26); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=BF; c.lineWidth=3; for(const yy of [46,60,72]){ c.beginPath(); c.moveTo(-22-(yy-46)*.3,yy); c.lineTo(22+(yy-46)*.3,yy); c.stroke(); }
  c.fillStyle=CL; c.strokeStyle=BF; c.beginPath(); c.ellipse(0,4,18,34,0,0,7); c.fill(); c.stroke(); c.fillStyle=BR; c.beginPath(); c.ellipse(0,18,14,10,0,0,7); c.fill();
  c.fillStyle=BR; c.beginPath(); c.arc(0,-34,15,0,7); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-5,-46); c.quadraticCurveTo(0,-62,6,-50); c.lineTo(2,-44); c.closePath(); c.fill();
  c.restore(); }
/* LE HANGAR de Lison : murs en planches, ailes suspendues, grande porte ouverte sur la colline où plane la buse, la grande table */
function hangarFi93P(c,T){ c.fillStyle='#f1e3c6'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#d9c29b'; c.lineWidth=3; for(let x=-120;x<1200;x+=70){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,600); c.stroke(); }
  c.fillStyle='#8a6d3b'; c.fillRect(-140,0,1340,22);
  c.fillStyle='#a5d8ff'; c.fillRect(780,60,360,500); c.fillStyle='#d0ebff'; c.beginPath(); c.arc(1000,120,30,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(780,560); c.quadraticCurveTo(900,360,1140,420); c.lineTo(1140,560); c.closePath(); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.moveTo(780,560); c.quadraticCurveTo(980,470,1140,500); c.lineTo(1140,560); c.closePath(); c.fill();
  c.strokeStyle='#6b3f1d'; c.lineWidth=14; c.strokeRect(780,60,360,500);
  buseFi93P(c,960+60*Math.sin(T*.5),230+10*Math.sin(T*1.1),.82,{batt:Math.sin(T*.9)*.3});
  for(const [x,y,co,a] of [[90,60,'#e03131',0],[330,90,'#fab005',.08],[570,60,'#20c997',-.06]]){ c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,22); c.lineTo(x,y+4); c.stroke();
    c.save(); c.translate(x,y); c.rotate(a+.03*Math.sin(T*1.3+x)); aileFi93P(c,[0,0],[-110,110],[110,110],co); c.restore(); }
  c.fillStyle='#adb5bd'; c.fillRect(-140,600,1340,200); c.fillStyle='#ced4da'; for(let x=-120;x<1200;x+=140) c.fillRect(x,600,4,200);
  c.fillStyle='#8a5a2b'; c.fillRect(150,544,560,22); c.fillRect(170,566,18,90); c.fillRect(672,566,18,90);
  aileFi93P(c,[430,462],[190,548],[680,548],'#ff922b'); }

FILMS['triangles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.37, '01-isocele':9.52, '02-equilateral':8.35, '03-rectangle':8.07, '04-question':21.435, '04b-reponse':15.045, '05-question':18.165, '05b-reponse':12.1, '06-appris':13.515, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['triangles'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0, l01=(T,a,b)=>T>=a&&T<b?1:0;
  const finTitre=m0('Lison')-.08, tDe=m0('deltaplanes'), tMo=m0('moteur'), tBu=m0('buse'), tTr=m0('triangles');
  const aDe=m1('deux'), aLo=m1('longueur'), aIs=m1('isocèle'), aPe=m1('petits'), aMe=m1('mêmes'), aLo2=m1('longueur',2);
  const bTr=m2('trois'), bEg=m2('égaux'), bEq=m2('équilatéral'), bVi=m2('visage'), bCo=m2('côtés',2);
  const cAn=m3('angle'), cDr=m3('droit'), cRe=m3('rectangle'), cRe2=m3('rectangle',2);
  const dAi=mq1('aile'), dC1=mq1('cinq'), dC2=mq1('cinq',2), dHu=mq1('huit'), dAu=mq1('Aucun'), dQu=mq1('Quel');
  const eDe=mr1('Deux'), eEg=mr1('égaux'), eC1=mr1('cinq'), eEt=mr1('et'), eC2=mr1('cinq',2), eIs=mr1('isocèle'), ePo=mr1('Pour'), eHu=mr1('huit'), eDi=mr1('différent'), eEt2=mr1('Et'), eRe=mr1('rectangle'), eDr=mr1('droit');
  const fRe=mq2('renfort'), fTr=mq2('trois'), fQa=mq2('quatre'), fCi=mq2('cinq'), fCa=mq2('carré'), fQu=mq2('Quel');
  const gPe=mr2('petit'), gDr=mr2('droit'), gRe=mr2('rectangle'), gSe=mr2('Ses'), gDi=mr2('différents'), gIs=mr2('isocèle'), gEq=mr2('équilatéral');
  const tA1=mA('Deux'), tA2=mA('Trois'), tA3=mA('Un'), tA4=mA('quelconque');
  /* les figures des leçons (px) */
  const ISO=[[520,150],[330,600],[710,600]], EQ=[[520,219],[300,600],[740,600]], GEQ=[520,473], RE=[[330,620],[330,290],[760,620]];
  /* Q1 : l'aile, 50 px par mètre : 5 m, 5 m, 8 m (hauteur 3 m) ; ordre du tour : bout gauche, nez, bout droit */
  const W1=[[15,330],[215,180],[415,330]];
  /* Q2 : le renfort, 70 px par mètre : 3 m (vertical), 4 m (horizontal), 5 m ; ordre : coin droit R, haut V, bout H */
  const R2=[[140,350],[140,140],[420,350]];
  const cote=(c,P,i,txt,v,o={})=>coteFA(c,P[i][0],P[i][1],P[(i+1)%3][0],P[(i+1)%3][1],txt,Object.assign({dec:58,taille:50,vis:v},o));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisFi93P(c,T,1,-30,195,[`2 côtés égaux${NBSP}: isocèle`],tA1,{taille:62,coul:'#74c0fc'});
      apprisFi93P(c,T,2,-30,345,[`3 côtés égaux${NBSP}: équilatéral`],tA2,{taille:62});
      apprisFi93P(c,T,3,-30,495,[`1 angle droit${NBSP}: rectangle`],tA3,{taille:62,coul:'#ffd43b'});
      et(c,T,tA4,`sinon${NBSP}: un triangle quelconque`,520,650,56,ORANGE); }
    else if(T>=r2){ /* le petit carré : un angle droit, c'est un triangle rectangle */
      figureFA(c,R2,{coul:'rgba(173,181,189,.22)',trait:'#ced4da',lw:12});
      const bl=T>=gPe&&T<gDr+.8?.5+.5*Math.sin((T-gPe)*12):0; codeFA(c,R2[0],R2[1],R2[2],{t:40,lueur:bl});
      cote(c,R2,0,`3${NBSP}m`,1,{dec:64}); cote(c,R2,1,`5${NBSP}m`,1); cote(c,R2,2,`4${NBSP}m`,1);
      et(c,T,gRe,'rectangle',215,505,58,VERT,1);
      piegeTA(c,T,'A',-36,605,['3, 4, 5 : tous différents'],(gDi)-.5,gDi,gIs+.3,{taille:50,maxW:470}); piegeTA(c,T,'B',-36,692,['pas 3 côtés égaux'],(gEq)-.5,gEq,gEq+.3,{taille:50,maxW:470}); }
    else if(T>=q2){ /* le renfort : 3 m, 4 m, 5 m et un petit carré */
      figureFA(c,R2,{coul:'rgba(173,181,189,.22)',trait:'#ced4da',lw:12,u:(T-fRe)/.8});
      cote(c,R2,0,`3${NBSP}m`,z3(T,fTr),{dec:64}); cote(c,R2,2,`4${NBSP}m`,z3(T,fQa)); cote(c,R2,1,`5${NBSP}m`,z3(T,fCi));
      codeFA(c,R2[0],R2[1],R2[2],{t:40,u:(T-fCa)/.5});
      lisonFi93P(c,62,715,.4); et(c,T,fQu,`le nom${NBSP}: ?`,330,620,56,ORANGE); }
    else if(T>=r1){ /* 5 = 5 : deux côtés égaux, isocèle */
      ligneTA(c,T,215,80,[[`5${NBSP}m`,eC1,J],['=',eEt,J],[`5${NBSP}m`,eC2,J]],84,{maxW:470});
      aileFi93P(c,W1[1],W1[0],W1[2],'#ff922b');
      figureFA(c,W1,{coul:null,trait:'#f8f9fa',lw:6,lueurCotes:{0:l01(T,eDe,eIs+.8),1:l01(T,eDe,eIs+.8)}});
      if(T>=eHu&&T<eDi+.8){ c.save(); c.strokeStyle='rgba(255,135,135,.8)'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(...W1[2]); c.lineTo(...W1[0]); c.stroke(); c.restore(); }
      traitsFi93P(c,W1[0],W1[1],1,{u:z3(T,eEg)}); traitsFi93P(c,W1[1],W1[2],1,{u:z3(T,eEg)});
      cote(c,W1,0,`5${NBSP}m`,1); cote(c,W1,1,`5${NBSP}m`,1); cote(c,W1,2,`8${NBSP}m`,1);
      et(c,T,eIs,'isocèle',215,477,54,VERT,1);
      piegeTA(c,T,'A',-36,580,['8 est différent'],(eHu)-.5,eHu,eDi+.3,{taille:50,maxW:470}); piegeTA(c,T,'C',-36,676,['aucun angle droit'],(eRe)-.5,eRe,eDr+.3,{taille:50,maxW:470}); }
    else if(T>=q1){ /* l'aile vue du dessus : 5 m, 5 m, 8 m, aucun angle droit */
      if(T>=dAi){ c.save(); c.globalAlpha=Math.min(1,(T-dAi)/.5); aileFi93P(c,W1[1],W1[0],W1[2],'#ff922b'); c.restore(); }
      figureFA(c,W1,{coul:null,trait:'#f8f9fa',lw:6,u:(T-dAi)/.8,lueurCotes:{0:l01(T,dC1,dC1+.8),1:l01(T,dC2,dC2+.8),2:l01(T,dHu,dHu+.8)}});
      cote(c,W1,0,`5${NBSP}m`,z3(T,dC1)); cote(c,W1,1,`5${NBSP}m`,z3(T,dC2)); cote(c,W1,2,`8${NBSP}m`,z3(T,dHu));
      et(c,T,dAu,'aucun angle droit',265,464,48,RG);
      lisonFi93P(c,30,715,.4); et(c,T,dQu,`le nom${NBSP}: ?`,330,620,56,ORANGE); }
    else if(T>=l3){ /* un angle droit : triangle rectangle */
      figureFA(c,RE,{coul:'#ffd8a8',trait:'#e67700',lw:9,u:(T-l3)/.8});
      codeFA(c,RE[0],RE[1],RE[2],{t:48,u:(T-cDr)/.5,lueur:T>=cRe2&&T<cRe2+1?1:0});
      if(T>=cAn&&T<cRe+.6) halo_FA(c,RE[0][0]+30,RE[0][1]-30,70,1);
      et(c,T,cRe,`1 angle droit${NBSP}: rectangle`,520,66,58,VERT,1); }
    else if(T>=l2){ /* trois côtés égaux : équilatéral ; il tourne d'un tiers de tour, il a le même visage */
      const a=120*easeFi93P((T-bVi)/(bCo+.4-bVi)), P=tourneFi93P(EQ,GEQ[0],GEQ[1],a), ec=T>=bTr&&T<bEq+.8?1:0;
      figureFA(c,P,{coul:'#c5f6fa',trait:'#0c8599',lw:9,u:(T-l2)/.8,lueurCotes:{0:ec,1:ec,2:ec}});
      for(let i=0;i<3;i++) traitsFi93P(c,P[i],P[(i+1)%3],2,{u:z3(T,bEg)});
      et(c,T,bEq,`3 côtés égaux${NBSP}: équilatéral`,520,66,58,VERT,1); }
    else if(T>=l1){ /* deux côtés égaux : isocèle ; les petits traits */
      const ec=T>=aDe&&T<aLo+.8?1:0, lt=T>=aMe&&T<aLo2+.8?1:0;
      figureFA(c,ISO,{coul:'#ffd8a8',trait:'#e67700',lw:9,u:(T-l1)/.8,lueurCotes:{0:ec,2:ec}});
      traitsFi93P(c,ISO[0],ISO[1],1,{u:z3(T,aPe),lueur:lt}); traitsFi93P(c,ISO[2],ISO[0],1,{u:z3(T,aPe),lueur:lt});
      et(c,T,aIs,`2 côtés égaux${NBSP}: isocèle`,520,66,58,VERT,1);
      if(T>=aMe) et(c,T,aMe,`mêmes traits${NBSP}= même longueur`,520,660,52,ORANGE); }
    else { /* l'accroche : le hangar, les ailes, la buse */
      hangarFi93P(c,T); lisonFi93P(c,52,690,.62,{brasD:[[98,-300],[142,-252]]});
      c.save(); c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.moveTo(52+142*.62,690-252*.62); c.quadraticCurveTo(170,520,215,540); c.stroke(); c.restore();
      if(T>=tTr) for(const [x,y] of [[90,60],[330,90],[570,60]]) halo_FA(c,x,y+70,90,.6+.4*Math.sin((T-tTr)*8));
      et(c,T,finTitre+.08,'Lison',60,320,58,BLEU);
      if(T<tMo) et(c,T,tDe,'des deltaplanes',430,300,54,ORANGE); else if(T<tBu) et(c,T,tMo,'sans moteur',430,300,54,ORANGE); else if(T<tTr) et(c,T,tBu,'la buse',960,330,54,BLEU); else et(c,T,tTr,`des triangles${NBSP}!`,430,300,58,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Quel est ce triangle${NBSP}?`,dQu,Math.max(dQu+.15,mq1('est')),mq1('ce'),mq1('triangle',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Équilatéral','équilatéral'],['Isocèle','isocèle'],['Rectangle','rectangle']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`deux côtés égaux${NBSP}: isocèle`,eDe,mr1('côtés'),eEg,eIs)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph(`Quel est ce triangle${NBSP}?`,fQu,Math.max(fQu+.15,mq2('est')),mq2('ce'),mq2('triangle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Isocèle','isocèle'],['Équilatéral','équilatéral'],['Rectangle','rectangle']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`un angle droit${NBSP}: rectangle`,mr2('un'),mr2('angle'),gDr,gRe)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bEq+1,'Les<br>triangles');
  return { clips,FIN,titre:"Les ailes de la fabricante de deltaplanes",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
