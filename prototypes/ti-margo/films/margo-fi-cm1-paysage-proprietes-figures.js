/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — PAYSAGE 96 : « Les timbres du dessinateur de timbres » (micro figure_propriete), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-proprietes-figures-paysage.json.
   Arthur, dessinateur de timbres (béret, blouse, lunettes-loupe), peint un martin-pêcheur sur un timbre minuscule ; des timbres rectangle, losange, carré, dentelés.
   Leçons : rectangle (4 angles droits, côtés opposés égaux : 4 cm en haut, 4 cm en face), losange (4 côtés égaux), carré (les deux).
   Q1 : quelle phrase est toujours vraie pour un rectangle ? → B (4 angles droits ; l'équerre entre dans les 4 coins). Q2 : losange de côté 3 cm (70 px par cm), bord doré sur les 4 côtés → A (4 × 3 = 12 cm).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Fi96P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoFi96P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisFi96P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
function traitsFi96P(c,A,B,n,{u=1,coul='#c92a2a',L=44,lw=9,lueur=0}={}){ if(!(u>0)) return; const k=Math.min(1.15,u), dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  if(lueur>0) halo_FA(c,mx,my,L*1.2+n*8,lueur); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, cx=mx+ux*o, cy=my+uy*o; c.beginPath(); c.moveTo(cx-nx*L/2*k,cy-ny*L/2*k); c.lineTo(cx+nx*L/2*k,cy+ny*L/2*k); c.stroke(); } c.restore(); }
const tourneFi96P=(pts,cx,cy,a)=>{ const t=a*Math.PI/180, co=Math.cos(t), si=Math.sin(t); return pts.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si,cy+(x-cx)*si+(y-cy)*co]); };
function coinsFi96P(c,P,{u=1,t=34,lueur=0}={}){ for(let i=0;i<4;i++) codeFA(c,P[i],P[(i+3)%4],P[(i+1)%4],{t,u,lueur}); }
/* Un TIMBRE dentelé : P les sommets (bord du papier), fond = couleur de ce qui est derrière (pour les dents), image = dessin(c) clippé dans la marge intérieure */
function timbreFi96P(c,P,{fond='#1f3b2c',papier='#fff9db',cadre='#74c0fc',image=null,dent=12}={}){ const n=P.length, g=[P.reduce((a,p)=>a+p[0],0)/n,P.reduce((a,p)=>a+p[1],0)/n];
  const chemin=Q=>{ c.beginPath(); c.moveTo(...Q[0]); for(const q of Q.slice(1)) c.lineTo(...q); c.closePath(); };
  c.save(); c.fillStyle='rgba(0,0,0,.25)'; c.translate(6,7); chemin(P); c.fill(); c.restore();
  c.fillStyle=papier; chemin(P); c.fill();
  const I=P.map(p=>[g[0]+(p[0]-g[0])*.84,g[1]+(p[1]-g[1])*.84]); c.fillStyle=cadre; chemin(I); c.fill(); if(image){ c.save(); chemin(I); c.clip(); image(c,g); c.restore(); }
  c.fillStyle=fond; for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n], L=Math.hypot(b[0]-a[0],b[1]-a[1]), m=Math.max(2,Math.round(L/(dent*2.6))); for(let k=1;k<m;k++){ const f=k/m; c.beginPath(); c.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,dent/2,0,7); c.fill(); } } }
/* LE MARTIN-PÊCHEUR posé : (x, y) le corps, s ; dos bleu vif, poitrine orange, gorge blanche, long bec en poignard */
function martinFi96P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#1971c2'; c.beginPath(); c.moveTo(-30,10); c.lineTo(-74,40); c.lineTo(-64,48); c.lineTo(-22,24); c.closePath(); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(0,0,36,26,-.3,0,7); c.fill(); c.fillStyle='#f76707'; c.beginPath(); c.ellipse(8,10,24,18,-.3,0,7); c.fill();
  c.fillStyle='#22b8cf'; c.beginPath(); c.ellipse(-8,-6,24,12,-.4,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(26,-26,18,0,7); c.fill(); c.fillStyle='#f76707'; c.beginPath(); c.ellipse(24,-20,8,5,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(34,-14,6,5,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(38,-30); c.lineTo(84,-22); c.lineTo(40,-18); c.closePath(); c.fill(); c.beginPath(); c.arc(30,-30,3.5,0,7); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(2,24); c.lineTo(0,36); c.moveTo(12,22); c.lineTo(12,36); c.stroke(); c.restore(); }
/* les images des timbres */
const imgMartinFi96P=(c,g)=>{ c.fillStyle='#a5d8ff'; c.fillRect(g[0]-400,g[1]-400,800,800); c.fillStyle='#74c0fc'; c.fillRect(g[0]-400,g[1]+40,800,400); c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.moveTo(g[0]-300,g[1]+60); c.lineTo(g[0]+200,g[1]+20); c.stroke(); martinFi96P(c,g[0]-20,g[1]-8,1.6); };
const imgFleurFi96P=(c,g)=>{ c.fillStyle='#d3f9d8'; c.fillRect(g[0]-400,g[1]-400,800,800); c.strokeStyle='#2f9e44'; c.lineWidth=8; c.beginPath(); c.moveTo(g[0],g[1]+200); c.lineTo(g[0],g[1]); c.stroke(); c.fillStyle='#f06595'; for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.beginPath(); c.ellipse(g[0]+Math.cos(a)*34,g[1]-30+Math.sin(a)*34,26,16,a,0,7); c.fill(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(g[0],g[1]-30,20,0,7); c.fill(); };
const imgBateauFi96P=(c,g)=>{ c.fillStyle='#e7f5ff'; c.fillRect(g[0]-400,g[1]-400,800,800); c.fillStyle='#1c7ed6'; c.fillRect(g[0]-400,g[1]+40,800,400); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(g[0]-80,g[1]+20); c.lineTo(g[0]+80,g[1]+20); c.lineTo(g[0]+56,g[1]+56); c.lineTo(g[0]-56,g[1]+56); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(g[0]-4,g[1]+14); c.lineTo(g[0]-4,g[1]-90); c.lineTo(g[0]-70,g[1]+14); c.closePath(); c.fill(); c.beginPath(); c.moveTo(g[0]+4,g[1]+14); c.lineTo(g[0]+4,g[1]-70); c.lineTo(g[0]+56,g[1]+14); c.closePath(); c.fill(); };
/* ARTHUR, dessinateur de timbres : béret rouge, blouse grise tachée de peinture, lunettes-loupe ; pinceau fin à la main droite */
function arthurFi96P(c,x,yBas,s,{brasD=null}={}){ const D=brasD||[[92,-290],[66,-238]];
  persoFi96P(c,x,yBas,s,{haut:'#868e96',bas:'#343a40',bottes:'#212529',peau:'#e0ac69',cheveux:'#adb5bd',coupe:'court',brasD:D});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  for(const [a,b,co] of [[-30,-330,'#f06595'],[20,-300,'#4dabf7'],[-10,-260,'#fab005']]){ c.fillStyle=co; c.beginPath(); c.arc(a,b,8,0,7); c.fill(); }
  c.fillStyle='#c92a2a'; c.beginPath(); c.ellipse(-4,-506,52,18,-.15,0,7); c.fill(); c.beginPath(); c.arc(-4,-522,6,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.fillStyle='rgba(165,216,255,.6)'; for(const sx of [-15,15]){ c.beginPath(); c.arc(sx,-464,13,0,7); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(-2,-464); c.lineTo(2,-464); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(D[1][0],D[1][1]); c.lineTo(D[1][0]+40,D[1][1]+30); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(D[1][0]+40,D[1][1]+30); c.lineTo(D[1][0]+50,D[1][1]+38); c.stroke(); c.restore(); }
/* LE BUREAU d'Arthur : mur, lampe, pot de pinceaux, grande loupe au-dessus du timbre */
function bureauFi96P(c,T){ c.fillStyle='#e6fcf5'; c.fillRect(-140,-60,1340,860); c.fillStyle='#c3fae8'; for(let x=-100;x<1200;x+=160) c.fillRect(x,-60,60,560);
  c.fillStyle='#8a5a2b'; c.fillRect(-140,500,1340,40); c.fillStyle='#a0522d'; c.fillRect(-140,540,1340,260);
  c.fillStyle='#495057'; c.fillRect(980,300,26,200); c.beginPath(); c.moveTo(930,300); c.lineTo(1056,300); c.lineTo(1020,240); c.lineTo(966,240); c.closePath(); c.fill(); c.fillStyle='rgba(255,236,153,.35)'; c.beginPath(); c.moveTo(940,300); c.lineTo(1050,300); c.lineTo(1120,500); c.lineTo(860,500); c.closePath(); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(760,400,70,100,10); c.fill(); for(const [dx,co] of [[-14,'#f03e3e'],[0,'#fab005'],[14,'#2f9e44']]){ c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(795+dx,400); c.lineTo(795+dx*2.2,320); c.stroke(); c.fillStyle=co; c.beginPath(); c.arc(795+dx*2.2,320,6,0,7); c.fill(); } }

FILMS['proprietes-figures']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.71, '01-rectangle':9.59, '02-losange':6.93, '03-carre':8.275, '04-question':15.615, '04b-reponse':12.5, '05-question':21.115, '05b-reponse':11.03, '06-appris':9.875, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['proprietes-figures'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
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
  const finTitre=m0('Arthur')-.08, tTi=m0('timbres'), tOi=m0('oiseaux'), tFl=m0('fleurs'), tBa=m0('bateaux'), tPe=m0('petit'), tRe=m0('rectangulaires');
  const aDr=m1('droits'), aOp=m1('opposés'), aEg=m1('égaux'), aQu=m1('quatre',2), aFa=m1('face'), aAu=m1('aussi');
  const bQu=m2('quatre'), bEg=m2('égaux'), bSe=m2('seul'), bCo=m2('côté'), bQ2=m2('quatre',2);
  const cCa=m3('carré'), cDr=m3('droits'), cRe=m3('rectangle'), cEg=m3('égaux'), cLo=m3('losange'), cCh=m3('champion');
  const dRe=mq1('rectangle'), dQu=mq1('quelle');
  const eQu=mr1('quatre'), eDr=mr1('droits'), eCh=mr1('chaque'), eCo=mr1('coin'), eQ2=mr1('Quatre'), eSe=mr1('seulement'), eCa=mr1('carré'), eN=mr1("n'a"), eSl=mr1('seul'), eCo2=mr1('coin',2);
  const fTr=mq2('trois'), fDo=mq2('doré'), fCo=mq2('côtés'), fQu=mq2('Quelle');
  const gLe=mr2('Les'), gEg=mr2('égaux'), gQu=mr2('quatre',2), gFo=mr2('fois'), gTr=mr2('trois'), gDz=mr2('douze'), gDo=mr2('dore'), gCo=mr2('côté'), gNe=mr2("n'en"), gDe=mr2('deux');
  const tA1=mA('Le'), tA2=mA('Le',2), tA3=mA('carré');
  /* les timbres des leçons : rectangle 4 cm × 3 cm à 120 px par cm */
  const REC=[[280,200],[760,200],[760,560],[280,560]];
  const LOS=[[260,400],[520,220],[780,400],[520,580]];
  const CAR=[[340,210],[700,210],[700,570],[340,570]];
  /* Q1 : un timbre rectangle */
  const RQ=[[40,160],[390,160],[390,400],[40,400]];
  /* Q2 : losange de côté 3 cm à 70 px par cm : demi-diagonales 185 et 100 (côté √(185² + 100²) ≈ 210 px) */
  const LQ=[[45,300],[230,200],[415,300],[230,400]];
  const cote=(c,P,i,txt,v,o={})=>coteFA(c,P[i][0],P[i][1],P[(i+1)%P.length][0],P[(i+1)%P.length][1],txt,Object.assign({dec:50,taille:50,vis:v},o));
  const dore=(c,P,u,coul='#fcc419')=>{ if(!(u>0)) return; c.save(); c.strokeStyle=coul; c.lineWidth=14; c.lineCap='round'; c.lineJoin='round'; let r=Math.min(4,u*4); c.beginPath(); c.moveTo(...P[0]);
    for(let i=0;i<4&&r>0;i++){ const a=P[i], b=P[(i+1)%4], f=Math.min(1,r); c.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f); r-=1; } c.stroke(); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisFi96P(c,T,1,-30,170,[`rectangle${NBSP}: 4 angles droits,`,'côtés opposés égaux'],tA1,{taille:58,coul:'#74c0fc'});
      apprisFi96P(c,T,2,-30,400,[`losange${NBSP}: 4 côtés égaux`],tA2,{taille:58});
      apprisFi96P(c,T,3,-30,540,[`carré${NBSP}: tout à la fois`],tA3,{taille:58,coul:'#ffd43b'}); }
    else if(T>=r2){ /* 4 × 3 = 12 : les quatre côtés se dorent */
      ligneTA(c,T,215,80,[['4',gQu,J],['×',gFo,J],['3',gTr,J],['=',gDz,J],[`12${NBSP}cm`,gDz,J]],84,{maxW:470});
      timbreFi96P(c,LQ,{image:imgFleurFi96P}); dore(c,LQ,(T-gLe)/(gEg-gLe)); for(let i=0;i<4;i++) traitsFi96P(c,LQ[i],LQ[(i+1)%4],1);
      cote(c,LQ,0,`3${NBSP}cm`,1,{dec:68,taille:46}); for(const i of [1,2,3]) cote(c,LQ,i,`3${NBSP}cm`,z3(T,gEg-.3+i*.12),{dec:68,taille:46});
      piegeTA(c,T,'B',-36,560,['un seul côté'],(gCo)-.5,gCo,gCo+.6,{taille:50,maxW:470}); piegeTA(c,T,'C',-36,650,['deux côtés'],(gDe)-.5,gDe,gDe+.6,{taille:50,maxW:470}); }
    else if(T>=q2){ /* un losange : un côté de 3 cm ; le bord doré */
      timbreFi96P(c,LQ,{image:imgFleurFi96P}); dore(c,LQ,(T-fDo)/(fCo+.3-fDo)); for(let i=0;i<4;i++) traitsFi96P(c,LQ[i],LQ[(i+1)%4],1,{u:z3(T,fCo)});
      cote(c,LQ,0,`3${NBSP}cm`,z3(T,fTr),{dec:68,taille:46}); for(const i of [1,2,3]) cote(c,LQ,i,'?',z3(T,fCo),{dec:68,taille:46});
      arthurFi96P(c,468,715,.38); et(c,T,fQu,`le doré${NBSP}: ?`,185,560,56,ORANGE); }
    else if(T>=r1){ /* l'équerre entre dans les 4 coins */
      timbreFi96P(c,RQ,{image:imgBateauFi96P}); const tc=[eQu,eQu+.5,eCh,eCo];
      for(let i=0;i<4;i++){ if(T>=tc[i]) codeFA(c,RQ[i],RQ[(i+3)%4],RQ[(i+1)%4],{t:30}); }
      let k=0; while(k<3&&T>=tc[k+1]) k++; if(T>=tc[0]&&T<eCo+.9){ const P=RQ[k], A=[[0,-1],[-1,0]], s=[[1,1],[-1,1],[-1,-1],[1,-1]][k];
        equerreFA(c,P[0],P[1],{a:s[0]>0?0:180,sens:s[0]*s[1]>0?-1:1,L1:150,L2:100,alpha:.9}); }
      et(c,T,eDr,'4 angles droits',215,470,58,VERT,1);
      piegeTA(c,T,'A',-36,590,['si c’est un carré'],(eSe)-.5,eSe,eCa+.4,{taille:50,maxW:470}); piegeTA(c,T,'C',-36,675,['1 coin sur 4'],(eSl)-.5,eSl,eCo2+.3,{taille:50,maxW:470}); }
    else if(T>=q1){ /* un timbre rectangle : quelle phrase est toujours vraie ? */
      timbreFi96P(c,RQ,{image:imgBateauFi96P}); et(c,T,dRe,'un rectangle',215,470,56,BLEU);
      arthurFi96P(c,468,715,.38); et(c,T,dQu,'toujours vraie ?',185,570,56,ORANGE); }
    else if(T>=l3){ /* le carré : les angles droits du rectangle, les côtés égaux du losange */
      timbreFi96P(c,CAR,{image:imgMartinFi96P}); coinsFi96P(c,CAR,{t:40,u:(T-cDr)/.5,lueur:l01(T,cDr,cRe+.8)});
      for(let i=0;i<4;i++) traitsFi96P(c,CAR[i],CAR[(i+1)%4],1,{u:z3(T,cEg),lueur:l01(T,cEg,cLo+.8)});
      if(T<q1-.08){ et(c,T,cRe,'comme le rectangle',520,66,54,BLEU); et(c,T,cLo,'comme le losange',520,662,54,ORANGE);
      if(T>=cCh) et(c,T,cCh,`un champion${NBSP}!`,965,390,50,VERT,1); } }
    else if(T>=l2){ /* le losange : 4 côtés égaux ; je mesure un seul côté */
      timbreFi96P(c,LOS,{image:imgFleurFi96P}); const ec=l01(T,bQu,bEg+.8), e2=l01(T,bQ2,bQ2+1);
      if(ec||e2){ c.save(); c.strokeStyle='rgba(255,212,59,.8)'; c.lineWidth=20; c.lineJoin='round'; c.beginPath(); c.moveTo(...LOS[0]); for(const p of LOS.slice(1)) c.lineTo(...p); c.closePath(); c.stroke(); c.restore(); }
      if(T>=bSe&&!e2){ c.save(); c.strokeStyle='rgba(255,135,135,.9)'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(...LOS[0]); c.lineTo(...LOS[1]); c.stroke(); c.restore(); }
      for(let i=0;i<4;i++) traitsFi96P(c,LOS[i],LOS[(i+1)%4],1,{u:z3(T,bEg)});
      et(c,T,bEg,'4 côtés égaux',520,66,58,VERT,1); et(c,T,bCo,'1 côté mesuré = les 4 connus',520,662,52,ORANGE); }
    else if(T>=l1){ /* le rectangle : 4 angles droits, côtés opposés égaux ; 4 cm en face */
      timbreFi96P(c,REC,{image:imgBateauFi96P}); coinsFi96P(c,REC,{t:40,u:(T-aDr)/.5});
      const op=T>=aOp&&T<aEg+1.2; if(op){ c.save(); c.lineCap='round'; for(const [A,B,co] of [[REC[0],REC[1],'rgba(255,212,59,.85)'],[REC[3],REC[2],'rgba(255,212,59,.85)'],[REC[1],REC[2],'rgba(116,192,252,.85)'],[REC[0],REC[3],'rgba(116,192,252,.85)']]){ c.strokeStyle=co; c.lineWidth=20; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); } c.restore(); }
      cote(c,REC,0,`4${NBSP}cm`,z3(T,aQu)); cote(c,REC,2,`4${NBSP}cm`,z3(T,aFa),{lueur:l01(T,aFa,aAu+.8)});
      et(c,T,aEg,'côtés opposés égaux',520,60,52,VERT,1); }
    else { /* l'accroche : le bureau, la loupe, le martin-pêcheur en tout petit */
      bureauFi96P(c,T); arthurFi96P(c,120,700,.62,{brasD:[[100,-300],[150,-250]]});
      timbreFi96P(c,[[200,478],[236,478],[236,500],[200,500]],{fond:'#8a5a2b',image:imgMartinFi96P,dent:4});
      c.save(); c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(470,430); c.lineTo(560,480); c.stroke(); c.fillStyle='rgba(231,245,255,.4)'; c.strokeStyle='#343a40'; c.lineWidth=12; c.beginPath(); c.arc(420,300,150,0,7); c.fill(); c.stroke();
      c.beginPath(); c.arc(420,300,144,0,7); c.clip(); timbreFi96P(c,[[310,210],[530,210],[530,390],[310,390]],{fond:'#e6fcf5',image:imgMartinFi96P}); c.restore();
      if(T>=tRe){ timbreFi96P(c,[[620,470],[690,430],[760,470],[690,510]],{fond:'#8a5a2b',image:imgFleurFi96P,dent:6}); timbreFi96P(c,[[860,500],[930,420],[1000,500]],{fond:'#8a5a2b',image:imgBateauFi96P,dent:6}); }
      et(c,T,finTitre+.08,'Arthur',110,150,58,BLEU);
      if(T<tOi) et(c,T,tTi,'des timbres',800,150,58,ORANGE); else if(T<tFl) et(c,T,tOi,'des oiseaux',800,150,58,BLEU); else if(T<tBa) et(c,T,tFl,'des fleurs',800,150,58,ROSE); else if(T<tPe) et(c,T,tBa,'des bateaux',800,150,58,BLEU); else if(T<tRe) et(c,T,tPe,'en tout petit',800,150,58,ORANGE); else et(c,T,tRe,'pas toujours rectangulaires',760,150,46,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Quelle phrase est toujours vraie${NBSP}?`,dQu,mq1('phrase'),Math.max(mq1('phrase')+.15,mq1('est')),mq1('toujours'),mq1('vraie'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Ses 4 côtés sont égaux','côtés'],['Il a 4 angles droits','angles'],['Il a un seul angle droit','seul']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph('toujours 4 angles droits',mr1('toujours'),eQu,mr1('angles'),eDr)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Quelle longueur de doré${NBSP}?`,fQu,mq2('longueur'),mq2('de',2),mq2('doré',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`12${NBSP}cm`,'douze'],[`3${NBSP}cm`,'trois',2],[`6${NBSP}cm`,'six']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`4 × 3 = 12${NBSP}cm`,gQu,gFo,gTr,gDz,gDz)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,cCh+.5,'Les propriétés<br>des figures');
  return { clips,FIN,titre:"Les timbres du dessinateur de timbres",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
