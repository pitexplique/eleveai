/* ============================================================
   Série Ti Margo, périmètre, données, solides et droites CM1 (lot 8 de la fin du CM1) — PAYSAGE 79 : « Les tableaux de l'accrocheur de musée » (micro droite_perpendiculaire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-perpendiculaires-paysage.json.
   Gaspard, accrocheur de musée (veste bleue, gants blancs, équerre dans la poche) ; un tableau peint d'un tigre.
   Leçons : fil à plomb (vertical) et étagère (horizontale) : l'équerre rentre, petit carré ; deux barres à 10° et 125° : l'équerre laisse un trou de 25° ; le tableau penche, ses coins restent droits.
   Q1 : barres à 30° et 120° avec un petit carré → C oui, angle droit (A et B : la position ne compte pas). Q2 : un fil vertical, un fil horizontal sur le quadrillage, qui ne se touchent pas → A prolongés, angle droit (B : il faut prolonger ; C : des parallèles ne se coupent jamais).
   Géométrie vérifiée au calcul : chaque petit carré (codeFA) est posé entre deux directions de produit scalaire nul (voir les commentaires). Ceinture blanche. Dessins propres à l'épisode (suffixe Sd79P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoSd79P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisSd79P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const easeSd79P=u=>u*u*(3-2*u), ROUGESd79P='#c92a2a';
const dirSd79P=a=>[Math.cos(a*Math.PI/180),-Math.sin(a*Math.PI/180)]; /* direction à l'écran d'un angle en degrés (sens inverse des aiguilles, y vers le bas) */
/* GASPARD, accrocheur de musée : veste bleue, GANTS BLANCS, une équerre qui dépasse de la poche ; brasG / brasD comme persoSd79P */
function gaspardSd79P(c,x,yBas,s,{brasG=null,brasD=null}={}){ const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  persoSd79P(c,x,yBas,s,{haut:'#364fc7',bas:'#343a40',peau:'#8d5524',cheveux:'#1a1008',coupe:'court',bottes:'#212529',brasG:G,brasD:D});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  gantsSd79P(c,G,D);
  c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(52,-318); c.lineTo(52,-430); c.lineTo(-4,-318); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(42,-338); c.lineTo(42,-392); c.lineTo(16,-338); c.closePath(); c.stroke();
  c.fillStyle='#283a9e'; c.beginPath(); c.roundRect(4,-330,50,40,6); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-14,-404); c.lineTo(0,-380); c.lineTo(14,-404); c.closePath(); c.fill(); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-6,-398,12,44,4); c.fill();
  c.restore(); }
/* les GANTS BLANCS (dans le repère de gaspardSd79P) : au bout de chaque bras [coude, main] */
function gantsSd79P(c,G,D){ c.lineCap='round'; for(const [co,ma] of [G,D]){ const dx=ma[0]-co[0], dy=ma[1]-co[1], L=Math.hypot(dx,dy)||1; c.strokeStyle='#f8f9fa'; c.lineWidth=22; c.beginPath(); c.moveTo(ma[0]-dx/L*26,ma[1]-dy/L*26); c.lineTo(ma[0],ma[1]); c.stroke();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.beginPath(); c.arc(ma[0],ma[1],18,0,7); c.fill(); c.stroke(); } }
/* LE TABLEAU DU TIGRE : centre (cx, cy), w × h, tourné de « rot » degrés (sens inverse des aiguilles) ; cadre doré, jungle verte, tête de tigre (rayures noires, joues blanches, yeux jaunes) */
function tableauTigreSd79P(c,cx,cy,w,h,rot=0){ c.save(); c.translate(cx,cy); c.rotate(-rot*Math.PI/180); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#2f9e44'; c.fillRect(-w/2,-h/2,w,h); c.fillStyle='#51cf66'; for(const [x,y,a] of [[-.38,-.3,.6],[.36,-.32,-.5],[-.4,.3,-.4],[.4,.3,.5],[0,-.42,0]]){ c.beginPath(); c.ellipse(x*w,y*h,w*.12,h*.05,a,0,7); c.fill(); }
  const k=h*.34; c.save(); c.scale(k,k); c.strokeStyle='#212529'; c.lineWidth=.04;
  for(const sg of [-1,1]){ c.fillStyle='#f76707'; c.beginPath(); c.arc(sg*.66,-.74,.28,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(sg*.66,-.74,.15,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(sg*.66,-.72,.07,0,7); c.fill(); }
  c.fillStyle='#f76707'; c.beginPath(); c.ellipse(0,0,1,.9,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*.4,.38,.42,.32,0,0,7); c.fill(); c.beginPath(); c.ellipse(sg*.38,-.36,.18,.08,0,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const [x,y,a,l] of [[0,-.78,0,.28],[-.2,-.72,.25,.22],[.2,-.72,-.25,.22]]){ c.save(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(-.06,0); c.lineTo(0,l); c.lineTo(.06,0); c.closePath(); c.fill(); c.restore(); }
  for(const sg of [-1,1]) for(const [y,l] of [[-.1,.34],[.12,.3]]){ c.beginPath(); c.moveTo(sg*1,y-.06); c.lineTo(sg*(1-l),y); c.lineTo(sg*1,y+.06); c.closePath(); c.fill(); }
  for(const sg of [-1,1]){ c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(sg*.36,-.16,.15,.11,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(sg*.36,-.16,.04,.1,0,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(-.12,.2); c.lineTo(.12,.2); c.lineTo(0,.34); c.closePath(); c.fill();
  c.lineWidth=.05; c.beginPath(); c.moveTo(0,.34); c.lineTo(0,.46); c.moveTo(0,.46); c.quadraticCurveTo(-.12,.56,-.22,.48); c.moveTo(0,.46); c.quadraticCurveTo(.12,.56,.22,.48); c.stroke();
  c.restore();
  c.strokeStyle='#c9a227'; c.lineWidth=18; c.strokeRect(-w/2-9,-h/2-9,w+18,h+18); c.strokeStyle='#8a6d1b'; c.lineWidth=3; c.strokeRect(-w/2,-h/2,w,h); c.strokeRect(-w/2-18,-h/2-18,w+36,h+36);
  c.restore(); }
/* Un tableau de mer (décor) : (x, y) coin haut gauche, w × h */
function tableauMerSd79P(c,x,y,w,h){ c.fillStyle='#a5d8ff'; c.fillRect(x,y,w,h); c.fillStyle='#1c7ed6'; c.fillRect(x,y+h*.6,w,h*.4); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w*.72,y+h*.3,h*.13,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(x+w*.3,y+h*.58); c.lineTo(x+w*.3,y+h*.22); c.lineTo(x+w*.48,y+h*.58); c.closePath(); c.fill(); c.fillStyle='#862e9c'; c.fillRect(x+w*.2,y+h*.6,w*.3,h*.06);
  c.strokeStyle='#c9a227'; c.lineWidth=14; c.strokeRect(x-7,y-7,w+14,h+14); }
/* LA SALLE DU MUSÉE : mur crème, plinthe, parquet, deux tableaux, un cordon rouge */
function museeSd79P(c){ c.fillStyle='#efe0c4'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d8c3a0'; c.fillRect(-140,540,1340,20); c.fillStyle='#b08968'; c.fillRect(-140,560,1340,240);
  c.strokeStyle='rgba(90,60,30,.35)'; c.lineWidth=3; for(let x=-140;x<1200;x+=110){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-60,800); c.stroke(); }
  tableauMerSd79P(c,-60,110,250,180);
  c.fillStyle='#ffe066'; c.fillRect(260,120,150,200); c.fillStyle='#e64980'; c.beginPath(); c.arc(335,200,46,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.fillRect(331,240,8,70); c.strokeStyle='#c9a227'; c.lineWidth=14; c.strokeRect(253,113,164,214);
  c.fillStyle='#868e96'; for(const x of [-40,330]){ c.fillRect(x-6,500,12,80); c.beginPath(); c.arc(x,496,11,0,7); c.fill(); c.fillRect(x-26,576,52,10); }
  c.strokeStyle='#c92a2a'; c.lineWidth=10; c.beginPath(); c.moveTo(-40,502); c.quadraticCurveTo(145,560,330,502); c.stroke(); }
/* LE FIL À PLOMB : un fil vertical de (x, y0) à (x, y1), son poids en laiton en bas */
function filPlombSd79P(c,x,y0,y1,lueur=0){ if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.7*Math.min(1,lueur)})`; c.lineWidth=22; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); }
  c.strokeStyle='#dee2e6'; c.lineWidth=6; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke();
  c.fillStyle='#f08c00'; c.strokeStyle='#862e00'; c.lineWidth=3; c.beginPath(); c.moveTo(x-20,y1); c.lineTo(x+20,y1); c.lineTo(x+16,y1+20); c.lineTo(x,y1+48); c.lineTo(x-16,y1+20); c.closePath(); c.fill(); c.stroke(); }
/* UNE BARRE (tasseau de bois) de longueur 2L centrée en S, dans la direction « a » degrés */
function barreSd79P(c,S,a,L,{coul='#d9a066',bord='#8a5a2b',lw=18,lueur=0}={}){ const [ux,uy]=dirSd79P(a), A=[S[0]-ux*L,S[1]-uy*L], B=[S[0]+ux*L,S[1]+uy*L]; c.save(); c.lineCap='round';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.7*Math.min(1,lueur)})`; c.lineWidth=lw+20; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=bord; c.lineWidth=lw; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.strokeStyle=coul; c.lineWidth=lw-7; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.restore(); }
/* UN FIL tendu de A à B (couleur), deux punaises aux bouts ; lueur */
function filSd79P(c,A,B,coul,lueur=0){ c.save(); c.lineCap='round'; if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=28; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=9; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.fillStyle='#343a40'; for(const p of [A,B]){ c.beginPath(); c.arc(p[0],p[1],9,0,7); c.fill(); } c.restore(); }
/* Un prolongement en pointillés de A vers B, tracé au fil de u */
function prolongeSd79P(c,A,B,u,coul){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.setLineDash([14,12]); c.beginPath(); c.moveTo(...A); c.lineTo(A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u); c.stroke(); c.restore(); }

FILMS['perpendiculaires']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.28, '01-angle-droit':14.31, '02-pas-droit':10.195, '03-penchees':8.32, '04-question':19.9, '04b-reponse':13.495, '05-question':23.68, '05b-reponse':13.81, '06-appris':9.25, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['perpendiculaires'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:48px!important;line-height:1.08;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), JA='#ffd43b';
  const finTitre=m0('Gaspard')-.08, tTa=m0('tableaux'), tGa=m0('gants'), tEq=m0('équerre');
  /* 01 : fil à plomb (x = 420) et étagère (dessus à y = 420) : directions (0, 1) et (1, 0), produit scalaire 0 → angle droit en (420, 420) */
  const aFi=m1('fil'), aEt=m1('étagère'), aCr=m1('croisent'), aGl=m1('glisse'), aRe=m1('rentre'), aDr=m1('droit'), aPe=m1('perpendiculaires'), aMo=m1('montre'), aCa=m1('carré');
  /* 02 : barres à 10° et 125° (115°, pas droit) ; l'équerre posée sur la barre à 10° : son petit côté à 100°, le trou fait 25° */
  const bBa=m2('barres'), bCr=m2('croisent'), bEq=m2("l'équerre"), bRe=m2('rentre'), bBi=m2('bien'), bDr=m2('droit'), bPe=m2('perpendiculaires');
  /* 03 : le tableau penche ; ses coins restent des angles droits (codes posés entre deux côtés du rectangle tourné) */
  const cTa=m3('tableau'), cPn=m3('penche'), cBo=m3('bords'), cPe=m3('perpendiculaires'), cAn=m3("l'angle"), cTo=m3('tourné');
  /* Q1 : barres à 30° et 120° : (cos 30, sin 30)·(cos 120, sin 120) = cos 90° = 0 → le petit carré est juste */
  const dBa=mq1('barres'), dPe=mq1('penchées'), dCa=mq1('carré');
  /* R1 */
  const R1=w=>lettreT('04b-reponse',w), rep1=mr1('Le')-.12, eCa=mr1('carré'), eMo=mr1('montre'), eDr=mr1('droit'), ePe=mr1('perpendiculaires'), eA=R1('A'), eB=R1('B'), eCo=mr1('compte'), eAn=mr1("l'angle");
  /* Q2 : quadrillage 7 × 9 de 54 px en (96, 90) ; fil rouge vertical colonne 1 (x = 150) de la ligne 1 à 5 ; fil bleu horizontal ligne 8 (y = 522) de la colonne 3 à 6 : ils ne se touchent pas */
  const fFi=mq2('fils'), fTo=mq2('touchent'), fMo=mq2('monte'), fQu=mq2('quadrillage');
  /* R2 : même dessin en 46 px en (90, 30) ; prolongés, ils se coupent en (136, 398) : directions (0, 1) et (1, 0) → angle droit */
  const R2=w=>lettreT('05b-reponse',w), rep2=mr2('Je')-.12, gPr=mr2('prolonge'), gCr=mr2('croisent'), gDr=mr2('droit'), gB=R2('B'), gOu=mr2('oublie'), gFi=mr2('fin'),
    gC=A['05b-reponse']+window.CUES['perpendiculaires']['05b-reponse'].filter(x=>x[1]==='Et C')[1][0], gTr=mr2('trompe'), gJa=mr2('jamais');
  const tA1=mA('Deux'), tA2=mA('vérifie'), tA3=mA('penchées');
  const Q2G={x:96,y:90,s:54,cols:7,rows:9}, R2G={x:90,y:30,s:46,cols:7,rows:9};
  const filsDe=G=>{ const X=i=>G.x+i*G.s, Y=j=>G.y+j*G.s; return {rA:[X(1),Y(1)],rB:[X(1),Y(5)],bA:[X(3),Y(8)],bB:[X(6),Y(8)],I:[X(1),Y(8)],X,Y}; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'droites perpendiculaires',470,52,58,ORANGE);
      apprisSd79P(c,T,1,-30,140,['perpendiculaires :','un angle droit'],tA1,{taille:58,coul:'#ff8787'});
      apprisSd79P(c,T,2,-30,340,['je vérifie','avec l’équerre'],tA2,{taille:58,coul:'#74c0fc'});
      apprisSd79P(c,T,3,-30,540,['même penchées,','même prolongées'],tA3,{taille:58,coul:'#ffd43b'});
      const r=-25*easeSd79P(lu(T,tA3,1.2)), S=[935,380]; /* deux droites à r et r + 90 degrés : produit scalaire nul */
      for(const [a,col] of [[r,'#ffd43b'],[r+90,'#74c0fc']]){ const [ux,uy]=dirSd79P(a); c.strokeStyle=col; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(S[0]-ux*175,S[1]-uy*175); c.lineTo(S[0]+ux*175,S[1]+uy*175); c.stroke(); }
      const [ax,ay]=dirSd79P(r), [bx,by]=dirSd79P(r+90);
      if(T>=tA2&&T<tA3){ const u=1-easeSd79P(lu(T,tA2,.8)); equerreFA(c,S[0]+80*u,S[1]-80*u,{a:r,sens:1,L1:160,L2:120}); }
      else codeFA(c,S,[S[0]+ax*100,S[1]+ay*100],[S[0]+bx*100,S[1]+by*100],{t:40,lueur:T<tA2?lu(T,tA1):0}); }
    else if(T>=rep2){ /* prolongés, ils se coupent en angle droit */
      const F=filsDe(R2G), u=easeSd79P(lu(T,gPr,1.2));
      quadrillageRD(c,R2G,{lettres:false,nombres:false});
      prolongeSd79P(c,F.rB,[F.X(1),F.Y(9)],u,'#e03131'); prolongeSd79P(c,F.rA,[F.X(1),F.Y(0)],u,'#e03131');
      prolongeSd79P(c,F.bA,[F.X(0),F.Y(8)],u,'#1c7ed6'); prolongeSd79P(c,F.bB,[F.X(7),F.Y(8)],u,'#1c7ed6');
      filSd79P(c,F.rA,F.rB,'#e03131'); filSd79P(c,F.bA,F.bB,'#1c7ed6');
      if(T>=gCr){ c.fillStyle=`rgba(255,212,59,${.6*lu(T,gCr)})`; c.beginPath(); c.arc(...F.I,26,0,7); c.fill(); }
      codeFA(c,F.I,[F.I[0],F.I[1]-60],[F.I[0]+60,F.I[1]],{t:30,u:lu(T,gDr,.5)}); /* (0, −1)·(1, 0) = 0 */
      piegeTA(c,T,'B',-54,505,['il faut prolonger'],gB,gOu,gFi+.3,{taille:50,maxW:480});
      piegeTA(c,T,'C',-54,650,['des parallèles ne','se coupent jamais'],gC,gTr,gJa+.3,{taille:50,maxW:560}); }
    else if(T>=q2){ /* deux fils qui ne se touchent pas, sur le quadrillage */
      const F=filsDe(Q2G);
      gaspardSd79P(c,8,700,.55);
      quadrillageRD(c,Q2G,{lettres:false,nombres:false});
      if(T>=fQu){ c.strokeStyle=`rgba(255,212,59,${.75*lu(T,fQu)})`; c.lineWidth=16; c.beginPath(); c.moveTo(F.X(2),F.Y(8)); c.lineTo(F.X(7),F.Y(8)); c.stroke(); } /* la ligne du quadrillage que suit le fil bleu */
      filSd79P(c,F.rA,F.rB,'#e03131',T>=fMo&&T<fQu?lu(T,fMo):0); filSd79P(c,F.bA,F.bB,'#1c7ed6',lu(T,fQu)); }
    else if(T>=rep1){ /* l'équerre penchée rentre : angle droit */
      const S=[240,235];
      barreSd79P(c,S,30,170); barreSd79P(c,S,120,170);
      codeFA(c,S,[S[0]+dirSd79P(30)[0]*80,S[1]+dirSd79P(30)[1]*80],[S[0]+dirSd79P(120)[0]*80,S[1]+dirSd79P(120)[1]*80],{t:38,lueur:(T<eMo?lu(T,eCa):0)+(T>=eAn?lu(T,eAn):0)}); /* 30° et 120° : produit scalaire nul */
      if(T>=eMo){ const u=1-easeSd79P(lu(T,eMo,.75)), [bx,by]=dirSd79P(75); equerreFA(c,S[0]+bx*120*u,S[1]+by*120*u,{a:30,sens:1,L1:185,L2:135,lueurCoin:lu(T,eDr),alpha:T>=eA?.55:1}); }
      et(c,T,ePe,'perpendiculaires',250,405,52,VERT);
      piegeTA(c,T,'A',-54,515,['penchées ?','l’angle seul compte'],eA,eCo,eAn+.3,{taille:46,maxW:480});
      piegeTA(c,T,'B',-54,655,['pas verticales ?','l’angle seul compte'],eB,eCo,eAn+.3,{taille:46,maxW:480}); }
    else if(T>=q1){ /* deux barres penchées, un petit carré au croisement */
      const S=[290,380];
      gaspardSd79P(c,30,700,.55);
      barreSd79P(c,S,30,220,{lueur:T>=dBa&&T<dCa?lu(T,dPe):0}); barreSd79P(c,S,120,220,{lueur:T>=dBa&&T<dCa?lu(T,dPe):0});
      codeFA(c,S,[S[0]+dirSd79P(30)[0]*80,S[1]+dirSd79P(30)[1]*80],[S[0]+dirSd79P(120)[0]*80,S[1]+dirSd79P(120)[1]*80],{t:40,u:lu(T,dCa,.5),lueur:lu(T,dCa)-lu(T,dCa+1.5)}); /* 30° et 120° : cos 90° = 0 */ }
    else if(T>=l3){ /* le tableau penche : ses coins restent droits */
      const rot=-14*easeSd79P(lu(T,cPn,1))-12*easeSd79P(lu(T,cTo,1.2)), C=[360,360], w=420, h=300;
      tableauTigreSd79P(c,C[0],C[1],w,h,rot);
      const [ux,uy]=dirSd79P(rot), [vx,vy]=dirSd79P(rot+90), K=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[C[0]+ux*i*w/2-vx*j*h/2,C[1]+uy*i*w/2-vy*j*h/2]);
      if(T>=cBo) K.forEach((S,i)=>codeFA(c,S,K[(i+1)%4],K[(i+3)%4],{t:42,u:lu(T,cPe,.5),lueur:T>=cAn?lu(T,cAn):0})); /* côtés du rectangle : u = dir(rot), v = dir(rot + 90), u·v = 0 */
      et(c,T,cPe,'perpendiculaires',880,200,54,VERT);
      et(c,T,cAn,'l’angle droit',880,470,52,ROSE); et(c,T,cTo,'tourne avec lui',880,560,52,ROSE); }
    else if(T>=l2){ /* deux barres de travers : l'équerre laisse un trou */
      const S=[380,400];
      barreSd79P(c,S,10,330,{lueur:T<bEq?lu(T,bBa):0}); barreSd79P(c,S,125,330,{lueur:T<bEq?lu(T,bBa):0}); /* 125 − 10 = 115° : pas un angle droit */
      if(T>=bRe){ const l=lu(T,bRe,.5); c.fillStyle=`rgba(255,107,107,${.55*l})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],230,-125*Math.PI/180,-100*Math.PI/180); c.closePath(); c.fill(); }
      if(T>=bEq){ const u=1-easeSd79P(lu(T,bEq,.6)), [bx,by]=dirSd79P(55); equerreFA(c,S[0]+bx*150*u,S[1]+by*150*u,{a:10,sens:1,L1:300,L2:210}); }
      et(c,T,bBi,'un trou',260,120,50,ROUGESd79P);
      if(T>=bDr){ marqueFA(c,830,112,false,{u:lu(T,bDr,.5)}); et(c,T,bDr,'pas un angle droit',830,215,50,ROSE); }
      et(c,T,bPe,'pas perpendiculaires',840,560,50,ROSE,1); }
    else if(T>=l1){ /* fil à plomb et étagère : angle droit */
      c.fillStyle='#8a5a2b'; c.fillRect(-120,18,1300,12);
      c.save(); if(T>=aEt){ c.fillStyle=`rgba(255,212,59,${.6*lu(T,aEt)*(T<aCr+.6?1:0)})`; c.fillRect(-80,404,1080,52); } c.restore();
      c.fillStyle='#a0632b'; c.fillRect(-60,420,1040,22); c.fillStyle='#6b3f1d'; for(const x of [40,880]){ c.beginPath(); c.moveTo(x,442); c.lineTo(x+40,442); c.lineTo(x,500); c.closePath(); c.fill(); }
      c.fillStyle='#fab005'; c.fillRect(840,360,40,60); c.fillStyle='#4dabf7'; c.beginPath(); c.arc(930,385,35,0,7); c.fill(); c.fillRect(915,400,30,20);
      filPlombSd79P(c,420,30,640,T>=aFi&&T<aEt?lu(T,aFi):0); /* fil (0, 1), étagère (1, 0) : produit scalaire 0 */
      if(T>=aGl&&T<aCa){ const u=1-easeSd79P(lu(T,aGl,Math.max(.4,aRe-aGl))), o=easeSd79P(lu(T,aMo,.8)); c.save(); c.globalAlpha=1-o; equerreFA(c,420+130*u+200*o,420-130*u-200*o,{a:0,sens:1,L1:330,L2:230,lueurCoin:lu(T,aRe)}); c.restore(); }
      codeFA(c,[420,420],[420,300],[540,420],{t:48,u:lu(T,aCa,.5),lueur:lu(T,aCa)});
      et(c,T,aFi,'le fil',520,90,52,BLEU); et(c,T,aEt,'l’étagère',160,520,52,ORANGE);
      et(c,T,aDr,'un angle droit',850,250,54,ROSE); et(c,T,aPe,'perpendiculaires',820,580,54,VERT,1); }
    else { /* l'accroche : la salle du musée */
      museeSd79P(c);
      const bG=[[-115,-300],[-140,-220]], bD=[[115,-300],[140,-220]];
      gaspardSd79P(c,700,700,1,{brasG:bG,brasD:bD});
      tableauTigreSd79P(c,700,480,262,176,0); /* il le tient à deux mains, par les côtés du cadre */
      c.save(); c.translate(700,700); gantsSd79P(c,bG,bD); c.restore();
      et(c,T,finTitre+.08,'Gaspard',700,80,58,BLEU);
      et(c,T,tTa,'les tableaux',190,385,52,ORANGE);
      et(c,T,tGa,'des gants',1000,565,52,VERT);
      et(c,T,tEq,'son équerre',975,250,50,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Sont-elles',mq1('Sont-elles')),ph(`perpendiculaires${NBSP}?`,mq1('perpendiculaires'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Non, elles sont penchées','non'],['Non, aucune n’est verticale','non',2],['Oui, elles font un angle droit','oui']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('Perpendiculaires,',ePe),ph('même penchées',mr1('même'),mr1('penchées'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Sont-ils sur des droites',mq2('Sont-ils'),mq2('sur'),mq2('des'),mq2('droites')),ph(`perpendiculaires${NBSP}?`,mq2('perpendiculaires'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Oui, prolongés, ils font un angle droit','oui'],['Non, ils ne se touchent pas','non'],['Non, ils sont parallèles','non',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('Ils se croisent',mr2('ils'),mr2('se'),gCr),ph('en angle droit',mr2('en'),mr2('angle'),gDr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l1+8.5,'Droites<br>perpendiculaires');
  return { clips,FIN,titre:"Les tableaux de l'accrocheur de musée",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
