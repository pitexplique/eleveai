/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 117 : « Le parcours du moniteur de roller », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-repetition-paysage.json.
   Lucas : répète 4 fois (avance de 5 m, quart de tour à droite) → un carré ; 4 × 5 m = 20 m ; 8 lignes sans boucle, 2 avec.
   Q1 répète 6 fois, avance de 15 m → B 90 m (A 21 : ajoute ; C 75 : 5 fois) ; Q2 carré qui revient au départ → A 4 fois (3 : un côté manque ; 2 : un coin).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD117P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD117P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD117P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD117P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD117P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD117P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD117P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD117P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD117P(c,txt,0,0,taille,'','',false); texteAD117P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD117P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD117P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD117P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD117P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD117P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD117P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD117P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD117P(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD117P(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD117P(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD117P(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD117P(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD117P(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* UN PLOT (cône) orange, pied (x, y) */
function plotAD117P(c,x,y,s){ c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(x-s*.3,y); c.lineTo(x,y-s); c.lineTo(x+s*.3,y); c.closePath(); c.fill(); c.fillStyle='#fff'; c.fillRect(x-s*.17,y-s*.55,s*.34,s*.1); }

FILMS['repetition']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.18,"01-repete":9.0,"02-compter":6.41,"03-court":6.46,"04-question":18.315,"04b-reponse":9.585,"05-question":18.2,"05b-reponse":11.215,"06-appris":9.31,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-repete":1.2,"02-compter":1.2,"03-court":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['repetition'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-repete'), m2=M('02-compter'), m3=M('03-court'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('roller')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const VI='#ae3ec9', BLC='#4263eb';
  /* LE BLOC RÉPÈTE (en C) avec ses lignes dedans : txt = titre, lignes = [[t, texte]], (x, y), largeur w, taille tl */
  function repete(c,T,t,x,y,w,txt,lignes,tl){ if(T<t) return; const h=tl*1.6, g=h+tl*.35, n=lignes.length; c.fillStyle=VI; c.fillRect(x,y+h-6,tl*.7,n*g+12); c.beginPath(); c.roundRect(x,y+h+n*g,w*.45,tl*.8,8); c.fill();
    blocAD117P(c,T,t,x,y,w,txt,VI,tl); lignes.forEach(([tt,s],i)=>blocAD117P(c,T,tt,x+tl*.9,y+h+tl*.25+i*g,w-tl*.9,s,BLC,tl)); }
  /* le carré du parcours : coin (x, y), côté a, tracé jusqu'à k côtés (0 → 4), avec les quarts de tour */
  function carre(c,x,y,a,k,coul=ORANGE,lw=8){ const P=[[x,y+a],[x,y],[x+a,y],[x+a,y+a],[x,y+a]]; if(k<=0) return; const n=Math.floor(k), fr=k-n, pts=P.slice(0,n+1); if(n<4&&fr>0) pts.push([P[n][0]+(P[n+1][0]-P[n][0])*fr,P[n][1]+(P[n+1][1]-P[n][1])*fr]);
    cheminAD117P(c,pts,coul,lw,1); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y+a,9,0,7); c.fill(); }
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD117P(c,T,t,txt,x,y,taille,coul,o), li=(t,txt,y,coul=CR,taille=54)=>ligneAD117P(c,T,t,txt,-60,y,taille,coul,1180);
    if(T>=ap){ /* ce que tu as appris */
      li(mA('fois'),`répète : la même action plusieurs fois`,200);
      li(mA('fois',2),`un carré : répète 4 fois`,340);
      li(mA('droite'),`avance, quart de tour à droite`,490,CRAIE.jaune);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : combien de fois pour un carré */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ repete(c,T,n2('combien'),-90,20,590,`répète ? fois`,[[n2('quatre'),`avance de 4 m`],[n2('droite'),`quart de tour à droite`]],42);
        if(T>=n2('départ')){ c.save(); c.setLineDash([14,12]); c.strokeStyle='#868e96'; c.lineWidth=5; c.strokeRect(110,360,220,220); c.restore(); c.fillStyle=VERT; c.beginPath(); c.arc(110,580,12,0,7); c.fill(); et(n2('départ'),`départ`,110,640,42,VERT); }
        }
      else { [[p2('fois'),4,'4 fois',VERT],[p2('trois'),3,'3 fois',ROUGE],[p2('deux'),2,'2 fois',ROUGE]].forEach(([t,k,lab,co],i)=>{ if(T<t) return; const x=-50+i*200;
          carre(c,x,200,130,Math.min(k,pr(T,t,1)*k),co,7); et(t,lab,x+65,420,44,co,{fond:'#fff'}); });
        if(T>=p2('fois')) et(p2('fois'),`4 côtés → 4 fois`,200,90,42,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p2('côté')) et(p2('côté'),`3 fois : il manque un côté`,200,530,42,ROUGE,{maxW:620}); if(T>=p2('coin')) et(p2('coin'),`2 fois : un seul coin`,200,625,42,ROUGE,{maxW:620}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : répète 6 fois, avance de 15 m */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      repete(c,T,n1('six'),-90,30,580,`répète 6 fois`,[[n1('quinze'),`avance de 15 m`]],46);
      if(!rep){ if(T>=n1('tout')) et(n1('tout'),`en tout : ?`,200,400,50,ROSE,{lueur:1}); }
      else { const a=p1('Six'), b=p1('quinze'), k=pr(T,a,b-a+.3)*6; for(let i=0;i<6;i++){ if(k<=i) break; flecheAD117P(c,-90+i*98,330,-90+(i+1)*98-6,330,i%2?ORANGE:'#e67700',8,Math.min(1,k-i)); c.fillStyle='#343a40'; c.font='800 30px "Segoe UI"'; c.textAlign='center'; c.fillText('15 m',-90+i*98+46,295); }
        if(T>=p1('quatre-vingt-dix')) et(p1('quatre-vingt-dix'),`6 × 15 m = 90 m`,200,430,50,ROSE,{lueur:1,fond:'#fff'});
        if(T>=p1('ajoute')) et(p1('ajoute'),`A : 6 + 15 = 21`,200,550,40,ROUGE,{maxW:600}); if(T>=p1('cinq')) et(p1('cinq'),`C : 5 × 15 = 75`,200,640,40,ROUGE,{maxW:600}); }
    } else if(T>=l1){ /* le programme et le carré ; compter ; programme court */
      if(T<l3){ repete(c,T,T<l2?m1('fois'):l2,-60,60,600,`répète 4 fois`,[[T<l2?m1('mètres'):l2,`avance de 5 m`],[T<l2?m1('droite'):l2,`quart de tour à droite`]],44);
        const a=m1('côtés'), b=m1('carré'), k=T>=l2?4:pr(T,a,b-a)*4; carre(c,720,120,320,k); if(k>0) for(let i=0;i<Math.min(4,Math.ceil(k));i++){ const P=[[655,280],[880,80],[1100,280],[880,482]][i]; /* corr-3 : hors des côtés */ et(a,'5 m',P[0],P[1],32,CR,{fond:'#1f3b2c'}); }
        if(T<l2){ if(T>=b) et(b,`un carré${NBSP}!`,880,590,48,ROSE,{lueur:1}); }
        else { if(T>=m2('cinq')) et(m2('cinq'),T>=m2('vingt')?`4 × 5 m = 20 m`:`4 × 5 m`,260,560,54,ROSE,{lueur:T>=m2('vingt'),maxW:640}); } }
      else { const L=[`avance de 5 m`,`quart de tour à droite`]; if(T>=m3('lignes')) for(let i=0;i<8;i++) blocAD117P(c,T,m3('lignes'),-90,14+i*70,540,L[i%2],BLC,38);
        if(T>=m3('lignes')) et(m3('lignes'),`8 lignes`,180,630,50,ROUGE); /* corr-3b : loin du cadre bas */
        if(T>=m3('Avec')) repete(c,T,m3('Avec'),560,120,560,`répète 4 fois`,[[m3('Avec'),L[0]],[m3('Avec'),L[1]]],40);
        if(T>=m3('suffisent')) et(m3('suffisent'),`2 lignes dedans${NBSP}!`,840,480,44,VERT); }
    } else { /* l'accroche : la place et les plots */
      c.fillStyle='#ced4da'; c.fillRect(-120,0,1300,720); c.fillStyle='#adb5bd'; for(let k=0;k<14;k++) c.fillRect(-120+k*95,0,4,720); c.fillStyle='#74c0fc'; c.fillRect(-120,0,1300,200);
      [[620,560],[820,620],[1020,560],[820,480]].forEach(([x,y])=>plotAD117P(c,x,y,70));
      persoAD117P(c,260,720,.95,{peau:'#f1c27d',cheveux:'#a0522d',coupe:'court',coiffe:null,haut:'#e03131',bas:'#212529',gants:'#212529',mains:[[-74,-250],[160,-360]]});
      c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(260,720-470,58,Math.PI,0); c.fill(); c.fillStyle='#495057'; for(const dx of [-30,30]){ for(let k=0;k<3;k++){ c.beginPath(); c.arc(260+dx+(k-1)*14,712,7,0,7); c.fill(); } }
      et(m0('Lucas'),'Lucas',260,54,50,BLEU); /* corr-3b : loin du cadre haut */ et(m0('roller'),'moniteur de roller',800,70,44,VERT,{maxW:600});
      if(T>=m0('dix')) et(m0('dix'),`10 fois la même consigne${NBSP}?`,800,250,38,'#343a40',{maxW:600});
      if(T>=m0('répète')) et(m0('répète'),`répète${NBSP}!`,800,345,56,VI,{lueur:1}); /* corr-3 : halo au-dessus du plot */
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`Lucas écrit${NBSP}: répète 6 fois, avance de 15${NBSP}m.`,[n1('Lucas'),n1('écrit'),n1('répète'),n1('six'),n1('fois'),n1('avance'),n1('de'),n1('quinze')]),phraseE(`Combien de mètres en${NBSP}tout${NBSP}?`,[n1('Combien'),n1('de',2),n1('mètres'),n1('en')])],
      [`21${NBSP}m`,`90${NBSP}m`,`75${NBSP}m`],
      [phraseE(`6 × 15${NBSP}m = 90${NBSP}m`,[p1('Six'),p1('fois'),p1('quinze'),p1('quatre-vingt-dix'),p1('quatre-vingt-dix')])]),
    question('05-question','05b-reponse','A',[phraseE(`Lucas veut un carré qui revient au départ.`,[n2('Lucas'),n2('veut'),n2('un'),n2('carré'),n2('qui'),n2('revient'),n2('au'),n2('départ')]),
       phraseE(`Répète combien de fois${NBSP}: avance de 4${NBSP}m, quart de tour à droite${NBSP}?`,[n2('répète'),n2('combien'),n2('de'),n2('fois'),n2('avance'),n2('de',2),n2('quatre'),n2('quart'),n2('de',3),n2('tour'),n2('à'),n2('droite')])],
      [`4 fois`,`2 fois`,`3 fois`],
      [phraseE(`Un carré a 4 côtés${NBSP}: il faut 4 fois.`,[p2('Un'),p2('carré'),p2('a',2),p2('quatre'),p2('côtés'),p2('il'),p2('faut'),p2('quatre',2),p2('fois')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Répète&nbsp;!');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le parcours du moniteur de roller",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
