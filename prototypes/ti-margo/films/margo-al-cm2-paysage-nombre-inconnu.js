/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 60 : « Les valises du réceptionniste », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-nombre-inconnu-paysage.json.
   Kenzo : 3 × x + 6 = 60 → 60 − 6 = 54, 54 ÷ 3 = 18. La lettre x en italique et en violet (« ¤ » dans les textes du tableau), jamais confondue avec « × ».
   Q1 : x + 27 = 63 : A 36, B 90 (63 + 27), C 44 (7 − 3) → A. Q2 : 5 × x + 4 = 64 : A 55, B 60, C 12 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL60P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL60P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL60P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL60P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL60P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL60P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL60P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAL60P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAL60P(c,txt,0,0,taille,'','',false); texteAL60P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barreAL60P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) texteAL60P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/texteAL60P(c,txt,0,0,1,'','',false)), l=texteAL60P(c,txt,0,0,t,'','',false); texteAL60P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladeAL60P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL60P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Un texte centré en (x, y), à la craie */
function centreAL60P(c,s,x,y,taille,coul='#f8f9fa'){ texteAL60P(c,s,x-texteAL60P(c,s,0,0,taille,'','',false)/2,y,taille,coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL60P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une VALISE debout, (x, yBas) = le milieu du bas, w de large ; s = ce qui est écrit dessus (« ¤ » = la lettre x) */
function valiseAL60P(c,x,yBas,w,s,co='#1c7ed6',t=w*.56){ const h=w*1.22, y=yBas-h-w*.06; c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=w*.06; c.beginPath(); c.moveTo(x-w*.17,y); c.lineTo(x-w*.17,y-w*.16); c.lineTo(x+w*.17,y-w*.16); c.lineTo(x+w*.17,y); c.stroke(); c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*w*.33,yBas-w*.06,w*.065,0,7); c.fill(); } c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.13); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.14)'; c.fillRect(x-w*.36,y+3,w*.07,h-6); c.fillRect(x+w*.29,y+3,w*.07,h-6);
  if(s){ t=Math.min(t,w*.8/texteAL60P(c,s,0,0,1,'','',false)); const l=Math.max(w*.62,texteAL60P(c,s,0,0,t,'','',false)+t*.4), b=Math.max(w*.6,t*1.35); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-l/2,y+h/2-b/2,l,b,w*.09); c.fill(); c.stroke(); centreAL60P(c,s,x,y+h/2+(s==='¤'?-t*.08:t*.04),t,'#212529'); } }
/* Un SAC de voyage, (x, yBas) = le milieu du bas */
function sacAL60P(c,x,yBas,w,s){ const h=w*.6, y=yBas-h; c.strokeStyle='#5f3b1c'; c.lineWidth=w*.06; c.beginPath(); c.arc(x,y+w*.03,w*.24,Math.PI,0); c.stroke(); c.fillStyle='#e8590c'; c.strokeStyle='#7a2e05'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.2); c.fill(); c.stroke(); if(s){ const t=w*.25; const l=texteAL60P(c,s,0,0,t,'','',false)+t*.5; c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-l/2,y+h*.5-t*.66,l,t*1.36,6); c.fill(); centreAL60P(c,s,x,y+h*.53,t,'#212529'); } }
/* Le CHARIOT à bagages doré, de x0 à x1, plateau à y */
function bagagesAL60P(c,x0,x1,y,h){ c.strokeStyle='#e0a800'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0,y-h+60); c.quadraticCurveTo(x0,y-h,x0+60,y-h); c.lineTo(x1-60,y-h); c.quadraticCurveTo(x1,y-h,x1,y-h+60); c.lineTo(x1,y); c.stroke(); c.fillStyle='#c92a2a'; c.strokeStyle='#e0a800'; c.lineWidth=6; c.beginPath(); c.roundRect(x0-14,y,x1-x0+28,24,8); c.fill(); c.stroke(); for(const x of [x0+36,x1-36]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y+42,18,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,y+42,7,0,7); c.fill(); } }
/* Un petit bonhomme, (x, yBas) = ses pieds, ≈ 62 px */
function clientAL60P(c,x,yBas,k,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle=['#1c7ed6','#e8590c','#2f9e44','#ae3ec9','#f1c40f','#e64980'][k%6]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=2; c.beginPath(); c.roundRect(-11,-42,22,27,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.fillRect(-9,-16,7,16); c.fillRect(2,-16,7,16); c.fillStyle=['#f1c27d','#8d5524','#e0ac69','#c68642'][k%4]; c.beginPath(); c.arc(0,-52,10,0,7); c.fill(); c.fillStyle=['#3b2314','#1a1008','#a0522d'][k%3]; c.beginPath(); c.arc(0,-54,10.5,Math.PI,0); c.fill(); c.restore(); }
/* L'HÔTEL, (x, yBas) = le milieu du bas */
function hotelAL60P(c,x,yBas,w,h){ c.fillStyle='#f3d9a4'; c.strokeStyle='#7a4f1f'; c.lineWidth=5; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.beginPath(); c.rect(x-w/2-8,yBas-h-18,w+16,52); c.fill(); c.stroke(); ecrire(c,'HÔTEL',x,yBas-h+9,36,'#fff'); c.fillStyle='#a5d8ff'; c.lineWidth=3; for(let j=0;j<2;j++) for(let i=0;i<4;i++){ c.beginPath(); c.rect(x-w*.41+i*w*.22,yBas-h+52+j*52,w*.15,36); c.fill(); c.stroke(); } c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(x-24,yBas-66,48,66,[20,20,0,0]); c.fill(); c.stroke(); }
function savonAL60P(c,x,y,w){ c.fillStyle='#faa2c1'; c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-w*.3,w,w*.6,w*.22); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.3,y-w*.13,w*.6,w*.26,w*.1); c.stroke(); }
/* Une BOÎTE de savons, (x, yBas) ; s = ce qui est écrit dessus */
function boiteAL60P(c,x,yBas,w,s){ const h=w*.82; c.fillStyle='#b2f2bb'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,8); c.fill(); c.stroke(); c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(x-w/2-5,yBas-h-6,w+10,h*.24,6); c.fill(); c.stroke(); if(s) centreAL60P(c,s,x,yBas-h*.37,s==='¤'?w*.6:w*.46,'#212529'); }
/* Une flèche courbe de x0 à x1, au-dessus (s = -1) ou en dessous (s = 1), et son texte */
function sautAL60P(c,x0,x1,y,s,txt,coul,u=1){ const n=Math.round(26*u); if(n<1) return; const P=k=>{ const v=k/26; return [x0+(x1-x0)*v,y+s*4*52*v*(1-v)]; }; c.strokeStyle=c.fillStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); for(let k=0;k<=n;k++){ const p=P(k); k?c.lineTo(...p):c.moveTo(...p); } c.stroke(); if(n===26){ const d=Math.sign(x1-x0); c.beginPath(); c.moveTo(x1+d*6,y-s*8); c.lineTo(x1-d*26,y+s*6); c.lineTo(x1-d*4,y+s*27); c.closePath(); c.fill(); } ecrire(c,txt,(x0+x1)/2,y+s*90,58,coul); }
function nombreBoiteAL60P(c,x,y,s,coul){ c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=7; c.beginPath(); c.roundRect(x-105,y-52,210,104,20); c.fill(); c.stroke(); centreAL60P(c,s,x,y+2,s.length>3?58:74,'#212529'); }
const VALAL60P=['#1c7ed6','#1c7ed6','#1c7ed6'];

FILMS['nombre-inconnu']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.265,'01-inconnu':12.845,'02-remonter':13.22,'03-verifier':9.915,'04-question':21.13,'04b-reponse':13.7,'05-question':21.38,'05b-reponse':14.65,'06-appris':13.71,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-inconnu':1.2,'02-remonter':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['nombre-inconnu'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-inconnu'), m2=M('02-remonter'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Kenzo')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAL60P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL60P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const tp=mA('plus'), tf=mA('fois'); centreAL60P(c,'',0,0,10); ligneAL60P(c,T,mA('nombre'),`1. ¤ : le nombre que je cherche`,-40,85,62,CRAIE.jaune); if(T>=mA("l'appeler")) valiseAL60P(c,1080,165,92,T>=mA('x')?'¤':'?');
      ligneAL60P(c,T,mA('trouver'),"2. je remonte à l'envers",-40,270,62,CRAIE.jaune);
      fo([[mA('contraire'),'+',BLEU],[tp,'  ↔  '],[mA('moins'),'−',ORANGE]],250,405,92); fo([[mA('contraire',2),'×',BLEU],[tf,'  ↔  '],[mA('divisé'),'÷',ORANGE]],806,405,92);
      ligneAL60P(c,T,mA('vérifie')-.2,'3. je vérifie',-40,560,62,CRAIE.jaune); fo([[mA('vérifie'),'3 × 18 + 6 = 60 ✔',VERT]],730,562,62);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t5=n2('cinq'), t4=n2('quatre'); for(let k=0;k<5;k++) if(T>=t5+k*.08) boiteAL60P(c,-19+k*112,140,92,'¤'); et(t5,'5 boîtes pareilles',205,200,44,VERT); for(let k=0;k<4;k++) if(T>=t4+k*.08) savonAL60P(c,-25+k*72,300,62); et(t4,'+ 4 savons',378,300,42,ROSE,{maxW:225}); et(n2('Soixante-quatre'),'64 savons en tout',205,410,52,BLEU); et(n2('Combien'),['combien de savons',`dans une boîte${NBSP}?`],205,580,52,ROSE,{lueur:1}); }
      else { const t12=p2('douze'); fo([[p2('Réponse'),'5 × ¤ + 4 = 64']],205,62,60); fo([[p2('quatre')-.3,'64 − 4'],[p2('soixante'),' = 60',ORANGE]],205,178,60); fo([[p2('Soixante',2),'60'],[p2('divisé'),' ÷ '],[p2('cinq'),'5'],[t12,' = 12',VERT]],205,299,64,{lueur:T>=t12&&T<p2('enlève')-.2?1:0}); for(let k=0;k<5;k++) boiteAL60P(c,5+k*100,465,80,T>=t12?'12':'¤');
        et(p2('enlève'),'✗ A : 64 − 4 − 5',205,563,46,ROUGE); et(p2('donne'),'✗ B : les cinq boîtes',205,656,46,ROUGE,{maxW:570}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const tx=n1('x'), t=n1('Vingt-sept'); hotelAL60P(c,30,300,205,225); if(T>=tx) et(tx,'¤ clients',38,360,46,VERT); if(T>=t) for(let k=0;k<27;k++) if(T>=t+k*.03) clientAL60P(c,178+(k%9)*37,122+Math.floor(k/9)*88,k,1.1); et(t,T>=n1('arrivent')?'27 arrivent':'27',325,360,50,ORANGE); fo([[tx,'¤'],[t,' + 27'],[n1('soixante-trois'),' = 63']],205,492,86); et(n1('Combien'),`combien vaut ¤${NBSP}?`,205,634,54,ROSE,{lueur:1}); }
      else { const t=p1('trente-six'); fo([[p1('soixante-trois'),'63'],[p1('moins'),' − '],[p1('vingt-sept'),'27'],[t,' = 36',VERT]],205,78,66,{lueur:T>=t&&T<p1('ajoute')-.3?1:0}); barreAL60P(c,-70,200,8.7,[[36,T>=t?'36':'¤',{coul:'#ffe066'}],[27,'27']],{h:76}); accoladeAL60P(c,-70,478,247,'63',46); fo([[p1('clients'),'36 + 27 = 63 ✔']],205,405,62);
        et(p1('ajoute'),'✗ B : 63 + 27',205,520,48,ROUGE); et(p1('sept'),T>=p1('treize')?['✗ C : 7 − 3','au lieu de 13 − 7']:'✗ C : 7 − 3',205,630,42,ROUGE); }
    } else if(T>=l3){
      bagagesAL60P(c,40,730,320,290); [0,1,2].forEach(k=>valiseAL60P(c,140+k*165,316,140,T>=m3('dix-huit')?'18 kg':'¤')); sacAL60P(c,638,316,150,'6 kg');
      fo([[m3('trois'),'3'],[m3('fois'),' × '],[m3('dix-huit'),'18'],[m3('cinquante-quatre'),' = 54',VERT]],215,480,72); fo([[m3('Plus'),'54 + '],[m3('six'),'6'],[m3('soixante'),' = 60 ✔',VERT]],830,480,72); et(m3('juste'),"c'est juste !",965,130,50,VERT); fo([[m3('x'),'¤'],[m3('vaut'),' = '],[m3('dix-huit',2),'18',VERT]],528,622,86,{lueur:1});
    } else if(T>=l2){
      const K=m2, te=K("J'enlève"), u=entreE(T,te,te+1), t54=K('cinquante-quatre'), td=K('divisé'), t18=K('dix-huit'), e=26*entreE(T,td,td+.6); bagagesAL60P(c,-50,560,235,215); [0,1,2].forEach(k=>valiseAL60P(c,40+k*(138+e)-e*.4,231,112,T>=t18?'18 kg':'¤')); if(u<1){ c.save(); c.globalAlpha=1-u; sacAL60P(c,482,231-u*90,120,'6 kg'); c.restore(); }
      fo([[K('soixante'),'60'],[K('moins'),' − '],[K('six'),'6'],[t54,' = 54',ORANGE]],880,60,64); et(K('masse'),'3 valises : 54 kg',880,157,42,ORANGE); fo([[K('Cinquante-quatre',2),'54'],[td,' ÷ '],[K('trois',2),'3'],[t18,' = 18',VERT]],880,256,64,{lueur:T>=t18?1:0});
      const X=[105,528,951], y=508; if(T>=K('remonte')){ sautAL60P(c,X[0]+50,X[1]-50,y-66,-1,'× 3','#adb5bd'); sautAL60P(c,X[1]+50,X[2]-50,y-66,-1,'+ 6','#adb5bd'); nombreBoiteAL60P(c,X[0],y,T>=t18?'¤ = 18':'¤','#e599f7'); nombreBoiteAL60P(c,X[1],y,T>=t54?'54':'?','#ffc078'); nombreBoiteAL60P(c,X[2],y,'60','#74c0fc'); if(T>=K('moins')) sautAL60P(c,X[2]-50,X[1]+50,y+66,1,'− 6','#ffa94d',entreE(T,K('moins'),K('moins')+.6)); if(T>=td) sautAL60P(c,X[1]-50,X[0]+50,y+66,1,'÷ 3','#ffa94d',entreE(T,td,td+.6)); }
    } else if(T>=l1){
      const J=m1, tx=J('x'), w=T>=tx?'¤':'?'; bagagesAL60P(c,-40,700,390,340); [0,1,2].forEach(k=>{ if(T>=J('trois')+k*.12) valiseAL60P(c,70+k*176,386,158,w); }); if(T>=J('sac')) sacAL60P(c,606,386,160,T>=J('six')?'6 kg':''); et(J('Soixante'),`60${NBSP}kg en tout`,935,120,54,BLEU,{maxW:400}); et(J('pèse'),['combien pèse',`une valise${NBSP}?`],935,285,52,ROSE); et(tx,'je l\'appelle ¤',935,430,50,VERT,{maxW:400});
      fo([[J('trois'),'3'],[J('pareilles'),' × '],[J('pareilles'),w],[J('six'),' + 6'],[J('Soixante'),' = 60']],528,600,110,{lueur:T>=tx?1:0});
    } else { /* l'accroche */
      c.fillStyle='#ffe3e3'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffc9c9'; for(let k=0;k<8;k++) c.fillRect(-90+k*170,0,60,600); c.fillStyle='#a47148'; c.fillRect(-120,610,1300,110);
      c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f10'; c.lineWidth=5; c.beginPath(); c.roundRect(470,245,290,215,10); c.fill(); c.stroke(); for(let j=0;j<3;j++) for(let i=0;i<5;i++){ const x=500+i*57, y=272+j*66; c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); c.arc(x,y+8,9,0,7); c.moveTo(x,y+17); c.lineTo(x,y+42); c.moveTo(x,y+34); c.lineTo(x+8,y+34); c.moveTo(x,y+41); c.lineTo(x+8,y+41); c.stroke(); }
      const hy=-318+7*Math.sin(T*2.2); persoAL60P(c,205,745,1.03,{peau:'#f1c27d',cheveux:'#1a1008',haut:'#c92a2a',bas:'#212529',mains:[[-84,-255],[158,hy]]}); { const px=205+1.03*158, py=745+1.03*hy; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.arc(px+26,py-26,15,0,7); c.moveTo(px+36,py-15); c.lineTo(px+72,py+24); c.moveTo(px+56,py+8); c.lineTo(px+68,py-5); c.moveTo(px+68,py+20); c.lineTo(px+80,py+8); c.stroke(); } c.fillStyle='#ffd43b'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(205,400+k*42,6,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.moveTo(187,349); c.lineTo(223,349); c.lineTo(205,380); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(189,352); c.lineTo(221,368); c.lineTo(221,352); c.lineTo(189,368); c.fill();
      c.fillStyle='#6b4423'; c.strokeStyle='#3b2314'; c.lineWidth=5; c.beginPath(); c.rect(-130,535,620,190); c.fill(); c.stroke(); c.fillStyle='#d9a566'; c.beginPath(); c.roundRect(-130,508,645,34,8); c.fill(); c.stroke(); [['#1c7ed6',640],['#2f9e44',790],['#ae3ec9',940]].forEach(([co,x],k)=>valiseAL60P(c,x,695,118,'',co)); sacAL60P(c,1085,695,130,'');
      et(m0('Kenzo'),'Kenzo',25,62,58,BLEU); et(m0('réceptionniste'),'réceptionniste',385,62,54,VERT); et(m0('hôtel'),'un hôtel',745,62,50,GRIS); et(m0('clients'),'les clients',420,178,46,ORANGE); et(m0('clés'),'les clés',680,178,46,ROSE); et(m0('valises'),'les valises',945,178,46,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('Il y a 𝑥 clients.',[n1('Il'),n1('y'),n1('a'),n1('x'),n1('clients')]),phraseE('27 arrivent : 63.',[n1('Vingt-sept'),n1('arrivent'),n1('arrivent'),n1('soixante-trois')]),phraseE(`Combien vaut 𝑥${NBSP}?`,[n1('Combien'),n1('vaut'),n1('x',2)])],['36','90','44'],[phraseE('63 − 27 = 36',[p1('soixante-trois'),p1('moins'),p1('vingt-sept'),p1('trente-six'),p1('trente-six')])]),
    question('05-question','05b-reponse','C',[phraseE('5 boîtes + 4 savons :',[n2('cinq'),n2('boîtes'),n2('quatre'),n2('quatre'),n2('savons',2),n2('part')]),phraseE('64 savons.',[n2('Soixante-quatre'),n2('savons',3)]),phraseE(`Dans une boîte${NBSP}?`,[n2('dans'),n2('une'),n2('boîte')])],['55','60','12'],[phraseE('60 ÷ 5 = 12',[p2('Soixante',2),p2('divisé'),p2('cinq'),p2('douze'),p2('douze')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-remonter')-.3,'Combien pèse<br>une valise&nbsp;?');
  return { clips,FIN,titre:"Les valises du réceptionniste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
