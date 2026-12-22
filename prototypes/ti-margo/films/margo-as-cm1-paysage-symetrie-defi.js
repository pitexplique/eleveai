/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 92 : « Les livres animés du créateur de livres animés » (micro symetrie_defi), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-symetrie-defi-paysage.json.
   Auguste, créateur de livres animés : il ouvre un livre, un château de papier se dresse avec son dragon ; une souris détale.
   Leçons : le triangle aux trois côtés égaux plié trois fois (3 axes) ; le rectangle plié sur sa diagonale (deux coins dépassent) ; la méthode : essayer tous les plis.
   Q1 : page rectangulaire allongée ; A 4, B 1, C 2 → C (les diagonales dépassent VRAIMENT). Q2 : papier carré ; A 2, B 4, C 1 → B (les diagonales tombent pile).
   Les plis sont calculés : la moitié pliée est la vraie image par la symétrie d'axe le pli. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As92P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs92P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs92P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const rampeAs92P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs92P=u=>u*u*(3-2*u);
/* UN PLI de la figure dessin(c, bouge) sur la droite (A, B) : la partie à gauche du sens A → B se replie sur l'autre ; p de 0 (à plat) à 1 (repliée).
   C'est la vraie symétrie d'axe (A, B) : une partie qui ne tombe pas pile DÉPASSE vraiment. La moitié repliée est un peu transparente. */
function pliLAs92P(c,A,B,dessin,p,{alpha=.72}={}){ p=Math.max(0,Math.min(1,p)); if(p<=0){ dessin(c,false); return; } const th=Math.atan2(B[1]-A[1],B[0]-A[0]), k=Math.cos(Math.PI*p)||1e-3;
  c.save(); c.translate(...A); c.rotate(th); c.beginPath(); c.rect(-1e4,0,2e4,1e4); c.clip(); c.rotate(-th); c.translate(-A[0],-A[1]); dessin(c,false); c.restore();
  c.save(); c.globalAlpha=p>.5?alpha:1; c.translate(...A); c.rotate(th); c.scale(1,k); c.beginPath(); c.rect(-1e4,-1e4,2e4,1e4); c.clip(); c.rotate(-th); c.translate(-A[0],-A[1]); dessin(c,p>.5); c.restore(); }
/* le symétrique du point P par rapport à la droite (A, B) */
function reflAs92P(P,A,B){ const dx=B[0]-A[0], dy=B[1]-A[1], L=dx*dx+dy*dy, t=((P[0]-A[0])*dx+(P[1]-A[1])*dy)/L, F=[A[0]+t*dx,A[1]+t*dy]; return [2*F[0]-P[0],2*F[1]-P[1]]; }
/* un pli dans le temps : il se replie à t0 (montee s), reste replié (tenue s), puis se déplie (descente s) ; tenue = Infinity : il reste replié */
function ptAs92P(T,t0,{montee=.8,tenue=.6,descente=.5}={}){ if(T<t0) return 0; if(T<t0+montee) return douxAs92P((T-t0)/montee); if(T<t0+montee+tenue) return 1; return 1-douxAs92P(rampeAs92P(T,t0+montee+tenue,descente)); }
/* la droite (A, B) prolongée de « e » px de chaque côté, en pointillés */
function axeLAs92P(c,A,B,o={},e=36){ const dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L; axeRSA(c,A[0]-ux*e,A[1]-uy*e,B[0]+ux*e,B[1]+uy*e,o); }
/* UNE FEUILLE : le polygone pts, papier crème ; bouge = la partie repliée, orangée */
function feuilleAs92P(c,pts,bouge=false,coul='#fff9db'){ c.fillStyle=bouge?'#ffc078':coul; c.strokeStyle=bouge?'#d9480f':'#495057'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(...pts[0]); for(const P of pts.slice(1)) c.lineTo(...P); c.closePath(); c.fill(); c.stroke(); }
const rectPAs92P=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const milAs92P=(P,Q)=>[(P[0]+Q[0])/2,(P[1]+Q[1])/2];
/* LE CODE des côtés égaux : un petit trait en travers du milieu de chaque côté */
function codesAs92P(c,pts,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#e03131'; c.lineWidth=6; c.lineCap='round'; for(let i=0;i<pts.length;i++){ const P=pts[i], Q=pts[(i+1)%pts.length], M=milAs92P(P,Q), L=Math.hypot(Q[0]-P[0],Q[1]-P[1]), nx=-(Q[1]-P[1])/L*16, ny=(Q[0]-P[0])/L*16;
  c.beginPath(); c.moveTo(M[0]-nx,M[1]-ny); c.lineTo(M[0]+nx,M[1]+ny); c.stroke(); } c.restore(); }

/* AUGUSTE, créateur de livres animés : gilet vert, chemise claire, lunettes rondes, ciseaux dans la main droite */
function augusteAs92P(c,x,yBas,s,{brasD=[[104,-312],[170,-330]]}={}){ persoAs92P(c,x,yBas,s,{haut:'#2b8a3e',bas:'#495057',tablier:'#f1f3f5',peau:'#e0ac69',cheveux:'#868e96',coupe:'court',brasD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#2b8a3e'; c.fillRect(-44,-360,20,150); c.fillRect(24,-360,20,150); /* le gilet ouvert */
  c.strokeStyle='#212529'; c.lineWidth=4; for(const a of [-14,14]){ c.beginPath(); c.arc(a,-464,13,0,7); c.stroke(); } c.beginPath(); c.moveTo(-1,-464); c.lineTo(1,-464); c.stroke(); /* les lunettes rondes */
  const [mx,my]=brasD[1]; c.save(); c.translate(mx+10,my-10); c.rotate(-.5); c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(62,-10); c.moveTo(0,0); c.lineTo(62,12); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=6; for(const b of [-12,12]){ c.beginPath(); c.ellipse(-14,b,12,8,0,0,7); c.stroke(); } c.restore(); /* les ciseaux */
  c.restore(); }

/* LE CHÂTEAU DE PAPIER du livre animé et son dragon, de face : (x, yBas) le pied, s ; il se dresse quand h va de 0 à 1 (écrasé sur la page à 0) */
function chateauAs92P(c,x,yBas,s,h=1){ if(h<=0) return; c.save(); c.translate(x,yBas); c.scale(s,s*Math.min(1.08,h)); c.lineJoin='round';
  const P='#f8f0e3', T='#8a6d3b'; c.fillStyle=P; c.strokeStyle=T; c.lineWidth=4;
  const tour=(cx,w,ht)=>{ c.fillStyle=P; c.beginPath(); c.rect(cx-w/2,-ht,w,ht); c.fill(); c.stroke(); for(let i=0;i<3;i++){ c.beginPath(); c.rect(cx-w/2+i*w/2.5,-ht-18,w/5,18); c.fill(); c.stroke(); } };
  tour(-110,70,170); tour(110,70,170); c.fillStyle=P; c.beginPath(); c.rect(-80,-130,160,130); c.fill(); c.stroke(); tour(0,90,230);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.moveTo(-28,0); c.lineTo(-28,-50); c.arc(0,-50,28,Math.PI,0); c.lineTo(28,0); c.closePath(); c.fill(); /* la porte */
  c.fillStyle='#495057'; for(const [a,b] of [[-110,-120],[110,-120],[0,-170]]){ c.beginPath(); c.roundRect(a-10,b,20,32,10); c.fill(); } /* les fenêtres */
  for(const a of [-110,110]){ c.strokeStyle=T; c.lineWidth=4; c.beginPath(); c.moveTo(a,-188); c.lineTo(a,-230); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(a,-230); c.lineTo(a+(a<0?-34:34),-220); c.lineTo(a,-210); c.closePath(); c.fill(); } /* les drapeaux, en miroir */
  /* le dragon de papier, ailes déployées, sur la grande tour */
  c.translate(0,-250); c.fillStyle='#2f9e44'; c.strokeStyle='#1b4d2b'; c.lineWidth=4;
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*16,-30); c.lineTo(sg*96,-96); c.lineTo(sg*86,-56); c.lineTo(sg*110,-48); c.lineTo(sg*80,-20); c.lineTo(sg*96,0); c.lineTo(sg*20,-6); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#40c057'; c.beginPath(); c.ellipse(0,-24,24,34,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-70,20,18,0,0,7); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(sg*8,-84); c.lineTo(sg*20,-104); c.lineTo(sg*16,-80); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*8,-72,3.5,0,7); c.fill(); }
  c.restore(); }
/* LA SOURIS, de profil, tête à droite : (x, yBas) les pattes, s ; grandes oreilles rondes roses, museau pointu, moustaches, longue queue fine */
function sourisAs92P(c,x,yBas,s,T=0,court=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const B='#8d6e63', O='#4e342e', p=Math.sin(T*22)*court;
  c.strokeStyle='#f3a5a5'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-20); c.quadraticCurveTo(-90,-30+p*8,-110,-60); c.stroke(); /* la queue */
  c.strokeStyle=O; c.lineWidth=6; for(const [a,d] of [[-24,p],[22,-p]]){ c.beginPath(); c.moveTo(a,-10); c.lineTo(a+d*10,0); c.stroke(); }
  c.fillStyle=B; c.strokeStyle=O; c.lineWidth=4; c.beginPath(); c.ellipse(-4,-28,46,28,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(28,-46); c.quadraticCurveTo(62,-44,78,-26); c.quadraticCurveTo(60,-12,30,-14); c.closePath(); c.fill(); c.stroke(); /* la tête, le museau pointu */
  c.fillStyle='#f06595'; c.beginPath(); c.arc(78,-26,5,0,7); c.fill();
  c.fillStyle=B; c.beginPath(); c.arc(30,-58,18,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(30,-58,10,0,7); c.fill(); /* la grande oreille ronde */
  c.fillStyle='#212529'; c.beginPath(); c.arc(54,-34,4.5,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=2; for(const d of [-6,0,6]){ c.beginPath(); c.moveTo(72,-26); c.lineTo(98,-28+d*1.5); c.stroke(); }
  c.restore(); }
/* LE BUREAU d'Auguste : mur, table, papiers découpés, pile de livres */
function bureauAs92P(c){ c.fillStyle='#fdf2e9'; c.fillRect(-140,-60,1340,860); c.fillStyle='#f4e1cf'; for(let x=-140;x<1200;x+=110) c.fillRect(x,-60,5,640);
  c.fillStyle='#a0703f'; c.fillRect(-140,560,1340,40); c.fillStyle='#7a4e22'; c.fillRect(-140,600,1340,200); }
function papiersAs92P(c){ for(const [x,y,coul,f] of [[400,585,'#4dabf7',0],[960,588,'#f783ac',1],[880,592,'#ffd43b',0]]){ c.fillStyle=coul; c.beginPath(); if(f){ for(let i=0;i<10;i++){ const r=i%2?9:20, a=-Math.PI/2+i*Math.PI/5; c.lineTo(x+r*Math.cos(a),y+r*.55*Math.sin(a)); } } else { c.moveTo(x-22,y+6); c.lineTo(x,y-8); c.lineTo(x+22,y+6); } c.closePath(); c.fill(); } }
function pileAs92P(c){ for(const [y,w,coul] of [[560,110,'#1864ab'],[528,100,'#c92a2a'],[496,104,'#2b8a3e'],[466,94,'#e67700']]){ c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(1062-w/2,y-30,w,30,4); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(1062+w/2-12,y-26,8,22); } }
/* LE LIVRE ANIMÉ ouvert sur la table : la reliure en x ; ouvert (0 → 1) */
function livreAs92P(c,x,ouv){ if(ouv<.5){ c.fillStyle='#862e9c'; c.strokeStyle='#5f3dc4'; c.lineWidth=4; c.beginPath(); c.moveTo(x-200,566); c.lineTo(x+10,560); c.lineTo(x+10,528); c.lineTo(x-180,532); c.closePath(); c.fill(); c.stroke(); return; }
  c.fillStyle='#862e9c'; c.beginPath(); c.moveTo(x-236,572); c.lineTo(x+236,572); c.lineTo(x+214,520); c.lineTo(x-214,520); c.closePath(); c.fill();
  c.fillStyle='#fff9db'; c.strokeStyle='#adb5bd'; c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(x,566); c.lineTo(x+sg*226,566); c.lineTo(x+sg*204,524); c.lineTo(x,528); c.closePath(); c.fill(); c.stroke(); } }

FILMS['symetrie-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.205, '01-triangle':14.375, '02-diagonale':12.45, '03-essayer':9.82, '04-question':12.99, '04b-reponse':15.12, '05-question':13.095, '05b-reponse':13.445, '06-appris':12.6, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['symetrie-defi'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Auguste')-.08, tCr=m0('crée'), tOu=m0("j'ouvre"), tHop=m0('hop'), tPli=m0('pliages'), tSy0=m0('symétrie');
  const tTri=m1('triangle'), tEg=m1('égaux'), tPl1=m1('plie'), tPi1=m1('pile'), tAut=m1('autre'), tPi2=m1('pile',2), tTro=m1('troisième'), tPi3=m1('pile',3), tTrois=m1('Trois',2), tAx1=m1('axes');
  const tRec=m2('rectangle'), tPl2=m2('plie'), tRa=m2('Raté'), tCoi=m2('coins'), tDia=m2('diagonale');
  const tMet=m3('méthode'), tGa=m3('gauche'), tHa=m3('haut'), tDi3=m3('diagonale'), tGar=m3('garde');
  const tCb1=mq1('Combien'), tPa=mq1('page');
  const rGa=mr1('gauche'), rPi=mr1('pile'), rHa=mr1('haut'), rAu=mr1('aussi'), rDe=mr1('Deux'), LA1=lettreT('04b-reponse','A'), rDia=mr1('diagonales'), rDep=mr1('dépassent'), LB1=lettreT('04b-reponse','B'), rPremier=mr1('premier'), rPli=mr1('pli');
  const tCa=mq2('carré'), tCb2=mq2('combien');
  const sDe=mr2('Deux'), sDe2=mr2('deux',2), sDia=mr2('diagonale'), sFo=mr2('fois'), sPi=mr2('pile'), sQu=mr2('Quatre'), LA2=lettreT('05b-reponse','A'), sOu=mr2('oublie'), sDias=mr2('diagonales'), LC2=lettreT('05b-reponse','C'), sSe=mr2('seul'), sPl=mr2('pli');
  const tA1=mA("J'essaie"), tA2=mA('rectangle'), tA3=mA('carré'), rep1=rGa-.3, rep2=sDe-.12;
  /* le triangle aux trois côtés égaux (côté 400) */
  const TRI=[[520,170],[720,516],[320,516]], TPLI=[[TRI[0],milAs92P(TRI[1],TRI[2])],[TRI[1],milAs92P(TRI[2],TRI[0])],[TRI[2],milAs92P(TRI[0],TRI[1])]];
  /* le rectangle des leçons (480 × 240) et sa diagonale */
  const REC=rectPAs92P(280,190,480,240), D1=[REC[0],REC[2]], coinR=reflAs92P(REC[1],...D1);
  /* la page de la question 1 (380 × 190) et le carré de la question 2 (300) */
  const PG=rectPAs92P(20,190,380,190), PGv=[[210,170],[210,400]], PGh=[[0,285],[420,285]], PGd=[PG[0],PG[2]], PGd2=[PG[3],PG[1]], coinP=reflAs92P(PG[1],...PGd);
  const CA=rectPAs92P(60,150,300,300), CAv=[[210,130],[210,470]], CAh=[[40,300],[380,300]], CAd=[CA[0],CA[2]], CAd2=[CA[3],CA[1]];
  /* plusieurs plis à la suite : le pli en cours, sinon la figure à plat */
  const plisDe=(c,T,pts,plis)=>{ const en=plis.find(([A,B,p])=>p>0); if(en) pliLAs92P(c,en[0],en[1],(g,b)=>feuilleAs92P(g,pts,b),en[2]); else feuilleAs92P(c,pts); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'axes de symétrie',520,62,62,ORANGE); apprisAs92P(c,T,1,-30,190,['j’essaie tous les plis'],tA1,{taille:66,coul:'#74c0fc'});
      apprisAs92P(c,T,2,-30,340,[`rectangle${NBSP}: 2 axes`],tA2,{taille:66}); apprisAs92P(c,T,3,-30,520,[`carré${NBSP}: 4 axes`],tA3,{taille:66,coul:'#ffd43b'});
      if(T>=tA2){ const R=rectPAs92P(800,290,220,110); feuilleAs92P(c,R); axeRSA(c,910,274,910,416,{coul:'#2b8a3e',lw:5}); axeRSA(c,784,345,1036,345,{coul:'#2b8a3e',lw:5}); }
      if(T>=tA3){ const Q=rectPAs92P(845,445,150,150); feuilleAs92P(c,Q); for(const [A,B] of [[[920,430],[920,610]],[[830,520],[1010,520]],[[838,438],[1002,602]],[[838,602],[1002,438]]]) axeRSA(c,...A,...B,{coul:'#2b8a3e',lw:5}); } }
    else if(T>=rep2){ /* le carré : quatre plis, tous pile */
      const P=[[CAv[0],CAv[1],ptAs92P(T,sDe-.15,{montee:.45,tenue:.15,descente:.3})],[CAh[0],CAh[1],ptAs92P(T,sDe2-.1,{montee:.45,tenue:.15,descente:.3})],[CAd[0],CAd[1],ptAs92P(T,sDia-.1,{montee:.45,tenue:.2,descente:.3})],[CAd2[0],CAd2[1],ptAs92P(T,sFo-.25,{montee:.45,tenue:.25,descente:.3})]];
      plisDe(c,T,CA,P);
      const vus=[sDe-.15,sDe2-.1,sDia-.1,sFo-.25]; P.forEach(([A,B],i)=>{ if(T>=vus[i]) axeLAs92P(c,A,B,{coul:'#2b8a3e',lw:6,u:rampeAs92P(T,vus[i],.3)},i>1?20:0); });
      if(T>=sPi) marqueFA(c,440,150,true,{s:60,u:rampeAs92P(T,sPi,.4)});
      ligneTA(c,T,205,62,[['2',sDe,CRAIE.blanc],['+',sDe2,CRAIE.jaune],['2',sDe2,CRAIE.blanc],['=',sQu,CRAIE.jaune],['4 axes',sQu,CRAIE.ok]],70,{maxW:470});
      piegeTA(c,T,'A',-54,535,['les diagonales','oubliées'],LA2,sOu,sDias,{taille:48}); piegeTA(c,T,'C',-54,658,['un seul pli','essayé'],LC2,LC2+.3,sPl,{taille:48}); }
    else if(T>=q2){ /* le papier carré */
      if(T>=tCa){ c.save(); const k=Math.min(1.06,zoom(T,tCa,.4)); c.translate(210,300); c.scale(k,k); c.translate(-210,-300); feuilleAs92P(c,CA); c.restore(); }
      et(c,T,tCb2,`combien d’axes${NBSP}?`,205,62,50,ORANGE); }
    else if(T>=rep1){ /* la page : 2 axes ; les diagonales dépassent */
      const P=[[PGv[0],PGv[1],ptAs92P(T,rGa-.2,{montee:.8,tenue:.7,descente:.5})],[PGh[0],PGh[1],ptAs92P(T,rHa-.1,{montee:.7,tenue:.5,descente:.5})],[PGd[0],PGd[1],ptAs92P(T,rDia-.2,{montee:.9,tenue:3.2,descente:.5})]];
      plisDe(c,T,PG,P);
      if(T>=rGa-.2) axeLAs92P(c,...PGv,{coul:'#2b8a3e',lw:6,u:rampeAs92P(T,rGa-.2,.4)},0); if(T>=rHa-.1) axeLAs92P(c,...PGh,{coul:'#2b8a3e',lw:6,u:rampeAs92P(T,rHa-.1,.4)},0);
      if(T>=rDia-.2) axeLAs92P(c,...PGd,{coul:'#e03131',lw:6,u:rampeAs92P(T,rDia-.2,.4)},14);
      if(T>=rPi&&T<rDia-.2) marqueFA(c,450,200,true,{s:56,u:rampeAs92P(T,rPi,.4)});
      if(T>=rDep){ const l=Math.min(1,(T-rDep)/.4)*(P[2][2]>.9?1:0); halo_FA(c,...coinP,32,l); halo_FA(c,...PG[3],32,l); marqueFA(c,450,200,false,{s:56,u:rampeAs92P(T,rDep,.4)}); }
      if(T>=rDe) et(c,T,rDe,'2 axes',205,62,58,OK); else et(c,T,tCb1,`combien d’axes${NBSP}?`,205,62,50,ORANGE);
      piegeTA(c,T,'A',-54,600,['les diagonales','dépassent'],LA1,rDia,rDep,{taille:48}); piegeTA(c,T,'B',-54,684,['un pli oublié'],LB1,rPremier,rPli,{taille:48}); }
    else if(T>=q1){ /* la page rectangulaire, bien allongée */
      if(T>=q1+.1){ c.save(); const k=Math.min(1.06,zoom(T,q1+.1,.4)); c.translate(210,285); c.scale(k,k); c.translate(-210,-285); feuilleAs92P(c,PG); c.restore(); }
      et(c,T,tCb1,`combien d’axes${NBSP}?`,205,62,50,ORANGE); }
    else if(T>=l3){ /* la méthode : essayer tous les plis */
      et(c,T,tMet,'la méthode d’Auguste',520,62,58,BLEU); augusteAs92P(c,900,760,.8,{brasD:[[104,-300],[160,-250]]});
      const ligne=(t,y,txt,trace)=>{ if(T<t) return; const R=rectPAs92P(-50,y-34,96,68); c.save(); const k=Math.min(1.06,zoom(T,t,.35)); c.translate(-2,y); c.scale(k,k); c.translate(2,-y); feuilleAs92P(c,R); axeRSA(c,...trace,{coul:'#2b8a3e',lw:5}); c.restore(); ecrire(c,txt,70,y,54,CRAIE.blanc,'left'); };
      ligne(tGa-.2,190,'plier de gauche à droite',[-2,146,-2,234]); ligne(tHa-.1,320,'plier de haut en bas',[-62,320,58,320]); ligne(tDi3-.1,450,'plier en diagonale',[-50,416,46,484]);
      if(T>=tGar) et(c,T,tGar,'je garde ceux qui tombent pile',520,640,50,OK); }
    else if(T>=l2){ /* le rectangle plié sur sa diagonale : deux coins dépassent */
      if(T>=tRec){ const p=ptAs92P(T,tPl2,{montee:1.2,tenue:99}); if(p>0) pliLAs92P(c,...D1,(g,b)=>feuilleAs92P(g,REC,b),p); else { c.save(); const k=Math.min(1.06,zoom(T,tRec,.4)); c.translate(520,310); c.scale(k,k); c.translate(-520,-310); feuilleAs92P(c,REC); c.restore(); } }
      if(T>=tPl2) axeLAs92P(c,...D1,{coul:'#e03131',lw:7,u:rampeAs92P(T,tPl2,.5)},30);
      if(T>=tRa){ marqueFA(c,900,200,false,{s:90,u:rampeAs92P(T,tRa,.4)}); et(c,T,tRa,'raté',900,320,58,RG); }
      if(T>=tCoi){ const l=Math.min(1,(T-tCoi)/.4); halo_FA(c,...coinR,46,l); halo_FA(c,...REC[3],46,l); et(c,T,tCoi,'deux coins dépassent',520,62,54,RG); } else et(c,T,tRec,'un rectangle',520,62,58,BLEU);
      if(T>=tDia) et(c,T,tDia,'la diagonale : pas un axe',520,670,52,RG); }
    else if(T>=l1){ /* le triangle aux trois côtés égaux : trois plis, trois axes */
      const ts=[tPl1,tAut-.2,tTro-.2], P=TPLI.map(([A,B],i)=>[A,B,ptAs92P(T,ts[i],{montee:i?.7:1,tenue:i?.5:.9,descente:.5})]);
      if(T>=tTri){ if(P.some(x=>x[2]>0)) plisDe(c,T,TRI,P); else { c.save(); const k=Math.min(1.06,zoom(T,tTri,.4)); c.translate(520,400); c.scale(k,k); c.translate(-520,-400); feuilleAs92P(c,TRI); c.restore(); } }
      if(!P.some(x=>x[2]>0)) codesAs92P(c,TRI,rampeAs92P(T,tEg,.4));
      TPLI.forEach(([A,B],i)=>{ if(T>=ts[i]) axeLAs92P(c,A,B,{coul:'#2b8a3e',lw:6,u:rampeAs92P(T,ts[i],.4),lueur:T>=tTrois?1:0},34); });
      for(const [t,x] of [[tPi1,840],[tPi2,940],[tPi3,1040]]) if(T>=t) marqueFA(c,x,300,true,{s:60,u:rampeAs92P(T,t,.4)});
      if(T<tEg) et(c,T,tTri,'un triangle',520,62,58,BLEU); else et(c,T,tEg,'trois côtés égaux',520,62,58,BLEU);
      if(T>=tTrois) et(c,T,tTrois,'3 axes de symétrie',520,660,56,OK); }
    else { /* l'accroche : le bureau */
      bureauAs92P(c); const XL=690, h=T<tHop?0:Math.min(1.06,zoom(T,tHop,.5));
      livreAs92P(c,XL,T>=tOu+.2?1:0); chateauAs92P(c,XL,546,1.15,h);
      const xs=T<tHop?900:Math.min(1010,900+(T-tHop)*240); sourisAs92P(c,xs,560,1.05,T,T>=tHop&&xs<1010?1:0); pileAs92P(c); papiersAs92P(c);
      const g=Math.sin(T*2.4)*6; augusteAs92P(c,190,780,1,{brasD:[[104,-312],[176+g*.4,-330+g]]});
      et(c,T,finTitre+.08,'Auguste',90,62,58,BLEU);
      if(T<tPli) et(c,T,tCr,'créateur de livres animés',230,160,44,VERT); else if(T<tSy0) et(c,T,tPli,'des pliages',230,160,48,ORANGE); else et(c,T,tSy0,'et des axes de symétrie',230,160,44,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien d’axes de symétrie',tCb1,mq1("d'axes"),mq1('de'),mq1('symétrie')),ph(`a cette page${NBSP}?`,mq1('a'),mq1('cette'),tPa)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['4','quatre'],['1','un'],['2','deux']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('2 axes',rDe,mr1('axes'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Ce papier carré, combien',mq2('ce'),mq2('papier'),tCa,tCb2),ph(`d’axes de symétrie${NBSP}?`,mq2("d'axes"),mq2('de'),mq2('symétrie'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['2','deux'],['4','quatre'],['1','un']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('4 axes',sQu,mr2('axes'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+6,'La diagonale<br>du rectangle');
  return { clips,FIN,titre:"Le créateur de livres animés",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
