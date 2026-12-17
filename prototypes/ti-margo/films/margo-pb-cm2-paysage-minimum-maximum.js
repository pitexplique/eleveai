/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 55 : « L'enclos de l'éleveur », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-minimum-maximum-paysage.json.
   24 m de grillage : longueur + largeur = 12 m ; 1 × 11 = 11, 2 × 10 = 20, 3 × 9 = 27, 4 × 8 = 32, 5 × 7 = 35, 6 × 6 = 36 m², le maximum. Rectangles à l'échelle, même tour.
   Q1 : 12 m², le moins de grillage : A 16 m, B 14 m, C 26 m → B (3 × 4). Q2 : 13 bottes, 7 € l'une, 30 € les 5 : A 81 €, B 91 €, C 90 € → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB55P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB55P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB55P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePB55P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB55P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Une CHÈVRE de profil, (x, yBas) = le milieu des sabots, ≈ 190 × 190 à s = 1 ; dir = 1 : elle regarde à droite */
function chevrePB55P(c,x,yBas,s=1,{dir=1,coul='#f8f9fa',cornes=1,t=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s); c.lineCap='round'; c.lineJoin='round'; const b='#6b5b4b';
  for(const [px,f] of [[-44,'#d5cfc6'],[40,'#d5cfc6'],[-58,coul],[26,coul]]){ c.strokeStyle=b; c.lineWidth=19; c.beginPath(); c.moveTo(px,-62); c.lineTo(px,-9); c.stroke(); c.strokeStyle=f; c.lineWidth=13; c.stroke(); c.fillStyle='#4a3b2c'; c.fillRect(px-9,-12,18,12); }
  c.strokeStyle=b; c.lineWidth=4; c.fillStyle=coul; c.beginPath(); c.moveTo(-72,-104); c.quadraticCurveTo(-92,-122,-90,-138); c.quadraticCurveTo(-72,-134,-60,-116); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-12,-88,68,36,0,0,7); c.fill(); c.stroke(); if(cornes) c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(-34,-54,15,11,0,0,7); c.fill();
  c.save(); c.translate(52,-112); c.rotate(Math.sin(t*1.6)*.05); c.fillStyle=coul; c.beginPath(); c.moveTo(-22,12); c.lineTo(8,-44); c.lineTo(34,-28); c.lineTo(8,32); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-22,12); c.lineTo(8,-44); c.moveTo(34,-28); c.lineTo(8,32); c.stroke();
  if(cornes){ c.strokeStyle='#8a7355'; c.lineWidth=9; c.beginPath(); c.moveTo(16,-60); c.quadraticCurveTo(8,-92,-18,-92); c.stroke(); c.beginPath(); c.moveTo(28,-60); c.quadraticCurveTo(24,-96,0,-104); c.stroke(); c.strokeStyle=b; c.lineWidth=4; }
  c.beginPath(); c.moveTo(6,-60); c.quadraticCurveTo(38,-72,62,-34); c.quadraticCurveTo(64,-18,48,-18); c.quadraticCurveTo(22,-18,6,-34); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-46,20,9,.5,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(34,-18); c.lineTo(38,6); c.lineTo(46,-18); c.closePath(); c.fillStyle='#ced4da'; c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(30,-46,5,0,7); c.fill(); c.beginPath(); c.arc(59,-30,3.5,0,7); c.fill(); c.restore(); c.restore(); }
/* Un ENCLOS vu de dessus : herbe, carrés de 1 m (u px), grillage et piquets ; (x, y) = le coin haut gauche */
function enclosPB55P(c,x,y,nx,ny,u,{lueur=0,cases=1,haut='#8a5a2b'}={}){ const w=nx*u,h=ny*u; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.75*lueur})`; c.beginPath(); c.roundRect(x-16,y-16,w+32,h+32,12); c.fill(); } c.fillStyle='#8fd16f'; c.fillRect(x,y,w,h); if(cases){ c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2.5; c.beginPath(); for(let i=1;i<nx;i++){ c.moveTo(x+i*u,y); c.lineTo(x+i*u,y+h); } for(let j=1;j<ny;j++){ c.moveTo(x,y+j*u); c.lineTo(x+w,y+j*u); } c.stroke(); } c.strokeStyle=haut; c.lineWidth=7; c.strokeRect(x,y,w,h); c.fillStyle='#5c3a1e'; for(const [a,b] of [[0,0],[w,0],[0,h],[w,h]]){ c.beginPath(); c.arc(x+a,y+b,8,0,7); c.fill(); } }
/* Une BOTTE de foin ronde-carrée, (x, yBas) = le milieu du bas, w × .66 w */
function bottePB55P(c,x,yBas,w){ const h=w*.66; c.fillStyle='#f2c94c'; c.strokeStyle='#a37417'; c.lineWidth=3.5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,w*.08); c.fill(); c.stroke(); c.strokeStyle='#d9a52b'; c.lineWidth=2.5; c.beginPath(); for(let k=0;k<9;k++){ const a=x-w*.42+k*w*.1, b=yBas-h*(.2+((k*5)%7)*.1); c.moveTo(a,b); c.lineTo(a+w*.09,b-h*.09); } c.stroke(); c.strokeStyle='#c92a2a'; c.lineWidth=Math.max(3,w*.045); for(const k of [-.22,.22]){ c.beginPath(); c.moveTo(x+k*w,yBas-h); c.lineTo(x+k*w,yBas); c.stroke(); } }
/* Un rouleau de GRILLAGE, (x, yBas) = le milieu du bas, 90 × 130 à s = 1 */
function rouleauPB55P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#b7c7bd'; c.strokeStyle='#4f6357'; c.lineWidth=4; c.beginPath(); c.roundRect(-45,-122,90,118,8); c.fill(); c.stroke(); c.save(); c.clip(); c.lineWidth=2.5; c.beginPath(); for(let k=-8;k<9;k++){ c.moveTo(k*18-60,-130); c.lineTo(k*18+70,0); c.moveTo(k*18+60,-130); c.lineTo(k*18-70,0); } c.stroke(); c.restore(); c.fillStyle='#dfe9e2'; c.beginPath(); c.ellipse(0,-122,45,14,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-122,22,6,0,0,7); c.stroke(); c.restore(); }
/* Le PRÉ : ciel, collines, herbe */
function prePB55P(c,yH=360){ c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,yH+40); c.fillStyle='#a9dd8d'; for(const [x,r] of [[60,330],[520,400],[1000,350]]){ c.beginPath(); c.arc(x,yH+r*.72,r,0,7); c.fill(); } c.fillStyle='#8fd16f'; c.fillRect(-120,yH+10,1300,720-yH); c.strokeStyle='#6cb84e'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<40;k++){ const x=-100+(k*211)%1270, y=yH+50+(k*97)%(300); c.beginPath(); c.moveTo(x,y); c.lineTo(x-5,y-14); c.moveTo(x,y); c.lineTo(x+6,y-13); c.stroke(); } }

FILMS['minimum-maximum']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.315,'01-chercher':12.955,'02-essais':14.645,'03-maximum':12.27,'04-question':20.455,'04b-reponse':17.905,'05-question':22.005,'05b-reponse':15.02,'06-appris':10.77,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chercher':1.2,'02-essais':1.2,'03-maximum':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['minimum-maximum'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-chercher'), m2=M('02-essais'), m3=M('03-maximum'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Gabriel')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPB55P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB55P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePB55P(c,T,mA("j'essaie"),"1. j'essaie dans l'ordre",-60,105,62,CRAIE.jaune); for(let k=0;k<4;k++) et(mA("j'essaie")+.5+k*.35,['1 × 11','2 × 10','3 × 9','4 × 8'][k],45+k*270,215,50,BLEU);
      lignePB55P(c,T,mA('note'),'2. je note dans un tableau',-60,335,62,CRAIE.jaune); for(let k=0;k<4;k++) et(mA('tableau')+k*.2,['11 m²','20 m²','27 m²','32 m²'][k],45+k*270,445,50,GRIS);
      lignePB55P(c,T,mA('compare'),'3. je compare TOUS les résultats',-60,560,62,CRAIE.jaune); et(mA('avant'),'puis je choisis',530,665,50,VERT);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('Une')) bottePB55P(c,-5,150,150); et(n2('sept'),'7 €',-5,212,56,ORANGE); if(T>=n2('lot')) for(const [x,y] of [[245,150],[355,150],[465,150],[300,78],[410,78]]) bottePB55P(c,x,y,106); et(n2('trente'),'30 € les 5',338,212,56,ORANGE);
        et(n2('bottes'),T>=n2('treize')?'13 bottes':'une botte ou un lot',206,390,T>=n2('treize')?76:50,BLEU); et(n2('Combien'),['prix total,',`au minimum${NBSP}?`],206,570,60,ROSE,{lueur:1}); }
      else { const t60=p2('soixante'), t21=p2('vingt'), t81=p2('quatre-vingt-un'); if(T>=p2('lots')) for(let l=0;l<2;l++){ for(const [x,y] of [[0,104],[70,104],[140,104],[35,56],[105,56]]) bottePB55P(c,x-45+l*225,y,68); } if(T>=p2('bottes')) for(let k=0;k<3;k++) bottePB55P(c,443,72+k*0-(k-.4)*46+56,64);
        fo([[p2('Deux'),'2 lots : '],[t60,'60 €',ORANGE]],206,178,58); fo([[p2('Trois'),'3 bottes : '],[t21,'21 €',ORANGE]],206,286,58); fo([[p2('tout'),'60 + 21'],[t81,' = 81 €',VERT]],206,410,66,{lueur:T>=t81&&T<lettre('05b-reponse','B')?1:0}); et(lettre('05b-reponse','B')-.2,'✗ B : 13 bottes à 7 €',206,545,46,ROUGE); et(lettre('05b-reponse','C')-.2,'✗ C : 2 bottes de trop',206,645,46,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ c.fillStyle='#8fd16f'; c.fillRect(-120,170,700,70); if(T>=n1('chevreaux')-.2){ chevrePB55P(c,-12,226,.8,{cornes:0,t:T}); chevrePB55P(c,180,232,.8,{cornes:0,coul:'#c9965f',t:T+1}); } if(T>=n1('grillage')) rouleauPB55P(c,400,232,1.35); else if(T>=n1('chevreaux')-.2) chevrePB55P(c,400,226,.8,{cornes:0,dir:-1,t:T+2});
        et(n1('enclos'),T>=n1('douze')?'un enclos de 12 m²':'un enclos',206,320,56,BLEU); et(n1('côtés'),'côtés en mètres entiers',206,438,46,ORANGE,{maxW:560}); et(n1('Combien'),['le moins',`de grillage${NBSP}?`],206,592,58,ROSE,{lueur:1}); }
      else { const u=36, t1=p1('vingt-six'), t2=p1('seize'), t3=p1('quatorze'), tm=p1('minimum'), L=T>=tm&&T<lettre('04b-reponse','A')?1:0; if(T>=p1('Un')) enclosPB55P(c,-10,30,12,1,u); fo([[p1('Un'),'1 × 12 : '],[t1,'26 m',ORANGE]],206,122,50); if(T>=p1('Deux')) enclosPB55P(c,-80,196,6,2,u); fo([[p1('Deux'),'2 × 6 : '],[t2,'16 m',ORANGE]],340,232,50,{maxW:310}); if(T>=p1('Trois')) enclosPB55P(c,-80,322,4,3,u,{lueur:L}); fo([[p1('Trois'),'3 × 4 : '],[t3,'14 m',VERT]],340,374,50,{maxW:310}); et(tm,'minimum : 14 m',206,494,54,VERT,{lueur:L}); et(lettre('04b-reponse','A')-.2,"✗ A : l'enclos 2 × 6",206,594,44,ROUGE); et(lettre('04b-reponse','C')-.2,"✗ C : l'enclos 1 × 12",206,676,44,ROUGE); }
    } else if(T>=l3){
      const t35=m3('trente-cinq'), t36=m3('trente-six'), tm=m3('maximum'), u=47, L=T>=tm?1:0; if(T>=m3('Cinq')) enclosPB55P(c,-60,60,7,5,u); fo([[m3('Cinq'),'5'],[m3('fois'),' × '],[m3('sept'),'7'],[t35,' = 35 m²',ORANGE]],640,177,84); if(T>=m3('Six')) enclosPB55P(c,-60,385,6,6,u,{lueur:L}); fo([[m3('Six'),'6'],[m3('fois',2),' × '],[m3('six',2),'6'],[t36,' = 36 m²',VERT]],640,396,84); et(tm,T>=m3('trente-six',2)?'maximum : 36 m²':'le maximum',640,541,68,VERT,{lueur:1}); et(m3('carré'),'un carré !',400,672,54,ROSE);
    } else if(T>=l2){
      const u=40, x0=-85, Y=[92,185,313,481], H=['1 × 11','2 × 10','3 × 9','4 × 8'], R=['11 m²','20 m²','27 m²','32 m²'], B=[70,158,290,456,662], ti=['Un','Deux','Trois','Quatre'], tr=['onze','vingt','vingt-sept','trente-deux'], kr=[2,1,1,1];
      c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(420,8,480,B[4]-8,14); c.fill(); c.stroke(); c.lineWidth=3; c.beginPath(); for(let k=0;k<4;k++){ c.moveTo(420,B[k]); c.lineTo(900,B[k]); } c.moveTo(668,8); c.lineTo(668,B[4]); c.stroke(); ecrire(c,'côtés',544,41,42,GRIS); ecrire(c,'surface',784,41,42,GRIS);
      for(let k=0;k<4;k++){ const a=m2(ti[k]), b=m2(tr[k],kr[k]), y=(B[k]+B[k+1])/2; if(T>=a){ enclosPB55P(c,x0,Y[k],11-k,k+1,u); ecrire(c,H[k],544,y+3,60*Math.min(1.1,zoom(T,a,.4)),BLEU); } if(T>=b) ecrire(c,R[k],784,y+3,60*Math.min(1.1,zoom(T,b,.4)),ORANGE); }
      et(m2('grandit'),['ça','grandit !'],1030,330,40,VERT); if(T>=m2('grandit')){ c.strokeStyle='#8ce99a'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(1030,430); c.lineTo(1030,600); c.moveTo(1002,570); c.lineTo(1030,600); c.lineTo(1058,570); c.stroke(); }
    } else if(T>=l1){
      const tl=m1('longueur'), tg=m1('largeur'), tt=m1('tour'), td=m1('douze'), tv=m1('plus'), tr=m1('rectangulaire'), L=m1('La'); if(T<tr){ rouleauPB55P(c,100,520,2.6); chevrePB55P(c,700,620,1.6,{t:T}); } else { enclosPB55P(c,-40,215,8,4,66,{cases:0}); chevrePB55P(c,140,420,.8,{t:T}); chevrePB55P(c,330,445,.8,{dir:-1,coul:'#c9965f',t:T+1}); }
      c.lineCap='round'; c.lineWidth=15; if(T>=tl){ c.strokeStyle='#ffa94d'; c.beginPath(); c.moveTo(-40,215); c.lineTo(488,215); c.stroke(); ecrire(c,'longueur',224,172,54,'#ffc078'); } if(T>=tg){ c.strokeStyle='#74c0fc'; c.beginPath(); c.moveTo(488,215); c.lineTo(488,479); c.stroke(); ecrire(c,'largeur',625,350,54,'#a5d8ff'); }
      et(m1('vingt-quatre'),'24 m de grillage',T<tr?700:170,T<tr?120:62,58,BLEU); if(T>=tv) et(tv,['la plus grande',`surface${NBSP}?`],890,130,58,ROSE,{maxW:440}); fo([[m1('moitié'),'la moitié du tour',GRIS]],890,490,54,{maxW:470}); fo([[tl,'longueur',ORANGE],[m1('plus',2),' + '],[tg,'largeur',BLEU],[td,' = 12 m',VERT]],530,625,76,{maxW:1000,lueur:T>=td?1:0});
    } else { /* l'accroche */
      prePB55P(c); const b=.5+.5*Math.sin(T*3); c.strokeStyle='#8a5a2b'; c.lineCap='round'; for(let k=0;k<4;k++){ const x=640+k*165; c.lineWidth=20; c.beginPath(); c.moveTo(x,425); c.lineTo(x,555); c.stroke(); } c.strokeStyle='#a9733a'; c.lineWidth=12; for(const y of [455,510]){ c.beginPath(); c.moveTo(640,y); c.lineTo(1135,y); c.stroke(); }
      chevrePB55P(c,735,560,1,{dir:-1,coul:'#c9965f',t:T+1}); chevrePB55P(c,640,700,1.25,{dir:-1,t:T}); chevrePB55P(c,925,700,1.25,{dir:-1,coul:'#e9dcc9',t:T+2}); rouleauPB55P(c,-30,690,1.2);
      c.strokeStyle='#8a5a2b'; c.lineWidth=24; c.beginPath(); c.moveTo(375,500+(1-b)*4); c.lineTo(375,690); c.stroke(); const hx=110, hy=-270-b*70; persoPB55P(c,215,690,1.05,{peau:'#8d5a34',cheveux:'#2b1a10',haut:'#e8590c',bas:'#1864ab',chauss:'#2b8a3e',bottes:1,coiffe:'paille',mains:[[-78,-240],[hx,hy]]});
      c.save(); c.translate(215+hx*1.05,690+hy*1.05); c.rotate(-.12); c.strokeStyle='#a9733a'; c.lineWidth=12; c.beginPath(); c.moveTo(-14,0); c.lineTo(50,0); c.stroke(); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(34,-34,44,62,6); c.fill(); c.stroke(); c.restore();
      et(m0('Gabriel'),'Gabriel',215,62,60,BLEU); et(m0('éleveur'),'éleveur de chèvres',720,62,56,VERT); et(m0('nourrit'),'il les nourrit',560,175,48,ORANGE); et(m0('trait'),'il les trait',930,175,48,GRIS); et(m0('enclos'),'il construit leurs enclos',800,288,50,ROSE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('Un enclos de 12 m²,',[n1('un'),n1('enclos'),n1('de'),n1('douze'),n1('mètres')]),phraseE('côtés en mètres entiers.',[n1('côtés'),n1('en'),n1('mètres',2),n1('entiers')])]; qa.jusque('Combien'); phr1.push(qa('Combien de grillage,'),qa(`au minimum${NBSP}?`));
  const phr2=[phraseE('7 € la botte, 30 € les 5.',[n2('sept'),n2('euros'),n2('euros'),n2('euros')+.1,n2('trente'),n2('euros',2),n2('euros',2),n2('euros',2)+.1]),phraseE('Gabriel veut 13 bottes.',[n2('Gabriel'),n2('veut'),n2('treize'),n2('bottes',2)])]; qb.jusque('Combien'); phr2.push(qb('Combien paie-t-il,'),qb(`au minimum${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','B',phr1,['16 m','14 m','26 m'],[phraseE('3 × 4 : 14 m de tour',[p1('Trois'),p1('sur',3),p1('quatre'),p1('quatre')+.1,p1('quatorze'),p1('mètres',3),p1('mètres',3)+.1,p1('mètres',3)+.2])]),
    question('05-question','05b-reponse','A',phr2,['81 €','91 €','90 €'],[phraseE('60 + 21 = 81 €',[p2('tout'),p2('tout')+.15,p2('tout')+.3,p2('quatre-vingt-un'),p2('quatre-vingt-un')+.1,p2('euros',3)])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,A['02-essais']+DUR['02-essais']-.3,'24 m de<br>grillage : la<br>plus grande<br>surface&nbsp;?');
  return { clips,FIN,titre:"L'enclos de l'éleveur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
