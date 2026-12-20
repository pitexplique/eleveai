/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 118 : « La danse de la chorégraphe », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-algo-defi-paysage.json.
   Zoé : lire, jouer pas à pas, chercher l'erreur ; répète 4 fois (2 pas, quart de tour à droite) → un carré ; répète 3 fois → bug.
   Q1 répète 2 fois (3 pas, demi-tour) → A au départ (B 6 pas, C 3 pas) ; Q2 10 sauts → B répète 5 fois, 2 sauts (A 15, C 100).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD118P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD118P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD118P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD118P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD118P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD118P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD118P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD118P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD118P(c,txt,0,0,taille,'','',false); texteAD118P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD118P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD118P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD118P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD118P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD118P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD118P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD118P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD118P(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD118P(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD118P(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD118P(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD118P(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD118P(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* LA SALLE DE DANSE : parquet, miroir, barre */
function salleAD118P(c){ c.fillStyle='#f3d9fa'; c.fillRect(-120,0,1300,720); c.fillStyle='#d0ebff'; c.fillRect(380,106,780,354); c.strokeStyle='#adb5bd'; c.lineWidth=8; c.strokeRect(380,106,780,354); /* corr-3b (20/12) : miroir descendu, « chorégraphe » ne s'y pose plus */
  c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.beginPath(); c.moveTo(380,330); c.lineTo(1160,330); c.stroke(); c.fillStyle='#c08552'; c.fillRect(-120,520,1300,200); c.strokeStyle='#a9744f'; c.lineWidth=3; for(let x=-120;x<1180;x+=90){ c.beginPath(); c.moveTo(x,520); c.lineTo(x,720); c.stroke(); } }

FILMS['algo-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.725,"01-methode":8.305,"02-programme":10.225,"03-bug":7.925,"04-question":18.7,"04b-reponse":13.38,"05-question":21.46,"05b-reponse":12.05,"06-appris":9.16,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-methode":1.2,"02-programme":1.2,"03-bug":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['algo-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;line-height:1.08;} #carte .q{font-size:40px!important;line-height:1.1;margin-bottom:10px;} #carte .tete{font-size:48px;margin-bottom:6px;} #pause{font-size:46px;margin-top:6px;} #rebours{margin:8px 30px 2px;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; /* corr-3 (20/12) : carte resserrée, « Mets pause » et la minuterie restent dans l'image */ document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-methode'), m2=M('02-programme'), m3=M('03-bug'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('chorégraphe')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const VI='#ae3ec9', BLC='#4263eb';
  function repete(c,T,t,x,y,w,txt,lignes,tl){ if(T<t) return; const h=tl*1.6, g=h+tl*.35, n=lignes.length; c.fillStyle=VI; c.fillRect(x,y+h-6,tl*.7,n*g+12); c.beginPath(); c.roundRect(x,y+h+n*g,w*.45,tl*.8,8); c.fill();
    blocAD118P(c,T,t,x,y,w,txt,VI,tl); lignes.forEach(([tt,s],i)=>blocAD118P(c,T,tt,x+tl*.9,y+h+tl*.25+i*g,w-tl*.9,s,BLC,tl)); }
  /* le carré du danseur : coin bas-gauche (x, y), côté a, k côtés tracés (0 → 4) ; renvoie [position, direction] */
  function carre(c,x,y,a,k,coul=ORANGE){ const P=[[x,y],[x,y-a],[x+a,y-a],[x+a,y],[x,y]]; const n=Math.floor(k), fr=k-n, pts=P.slice(0,Math.min(4,n)+1); if(n<4&&fr>0) pts.push([P[n][0]+(P[n+1][0]-P[n][0])*fr,P[n][1]+(P[n+1][1]-P[n][1])*fr]);
    if(k>0) cheminAD118P(c,pts,coul,8,1); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); return [pts[pts.length-1],Math.min(3,n)*Math.PI/2]; }
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD118P(c,T,t,txt,x,y,taille,coul,o), li=(t,txt,y,coul=CR,taille=54)=>ligneAD118P(c,T,t,txt,-60,y,taille,coul,1180);
    if(T>=ap){ /* ce que tu as appris */
      li(mA('pas',2),`je joue le programme pas à pas`,200);
      li(mA('faux'),`résultat faux${NBSP}?`,340);
      li(mA('changer'),`je change un nombre ou l'ordre`,490,CRAIE.jaune);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : 10 sauts */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(T>=n2('dix')) et(n2('dix'),`voulu : 10 sauts`,200,60,50,VERT,{fond:'#fff'});
      repete(c,T,n2('cinq'),-80,125,560,`répète 5 fois`,[[n2('sauts',2),`3 sauts`]],46);
      if(!rep){ if(T>=n2('juste')) et(n2('juste'),[`quel programme`,`est juste${NBSP}?`],200,450,46,ROSE,{lueur:1,maxW:600}); }
      else { if(T>=p2('quinze')) et(p2('quinze'),T>=p2('trop')?`5 × 3 = 15 : trop${NBSP}!`:`5 × 3 = 15`,200,390,50,ROUGE,{fond:'#fff'});
        if(T>=p2('dix')) et(p2('dix'),T>=p2('pile')?`5 × 2 = 10 : pile${NBSP}!`:`5 × 2 = 10`,200,495,52,VERT,{lueur:T>=p2('pile'),fond:'#fff'});
        if(T>=p2('quinze',2)) et(p2('quinze',2),`A : 3 × 5 = 15`,200,590,42,ROUGE,{maxW:600}); if(T>=p2('cent')) et(p2('cent'),`C : 10 × 10 = 100`,200,670,42,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : répète 2 fois (3 pas, demi-tour) */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      repete(c,T,n1('fois'),-60,30,520,`répète 2 fois`,[[n1('avant'),`3 pas en avant`],[n1('demi-tour'),`demi‑tour`]],44);
      const X=i=>-30+i*130, Y=380; c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let i=0;i<=3;i++){ c.beginPath(); c.moveTo(X(i),Y-30); c.lineTo(X(i),Y+70); c.stroke(); } c.fillStyle=VERT; c.beginPath(); c.arc(X(0),Y+20,10,0,7); c.fill();
      if(!rep){ pionAD118P(c,X(0),Y+20,24,Math.PI/2); if(T>=n1('danseur')) et(n1('danseur'),`où finit le danseur${NBSP}?`,200,600,46,ROSE,{lueur:1,maxW:600}); }
      else { const a1=p1('Trois'), b1=p1('avant'), a2=p1('trois',2), b2=p1('revenir'), k1=pr(T,a1,b1-a1+.2), k2=pr(T,a2,b2-a2+.3), d1=pr(T,p1('demi-tour'),.5), d2=pr(T,p1('demi-tour',2),.5);
        if(k1>0) cheminAD118P(c,[[X(0),Y],[X(0)+3*130*k1,Y]],ORANGE,7,1); if(k2>0) cheminAD118P(c,[[X(3),Y+40],[X(3)-3*130*k2,Y+40]],'#e67700',7,1);
        const x=X(0)+3*130*k1-3*130*k2, y=k2>0?Y+40:Y; pionAD118P(c,x,y,24,Math.PI/2+Math.PI*d1+Math.PI*d2);
        if(T>=p1('place')) et(p1('place'),`il est revenu à sa place${NBSP}!`,200,505,40,VERT,{lueur:1,fond:'#fff',maxW:600}); /* corr-3b : les trois étiquettes remontées, C loin du bas */
        if(T>=p1('oublie')) et(p1('oublie'),`B : sans demi‑tour, 6 pas`,200,587,40,ROUGE,{maxW:620}); if(T>=p1('première')) et(p1('première'),`C : arrêté après la 1re fois`,200,655,40,ROUGE,{maxW:620}); }
    } else if(T>=l1){
      if(T<l2){ et(l1,`Un défi d'algorithme`,530,60,46,BLEU); li(m1('programme'),`1. je lis le programme`,200); li(m1('pas',2),`2. je le joue pas à pas`,340); li(m1("l'erreur"),`3. résultat faux → je cherche l'erreur`,480,CRAIE.jaune); }
      else if(T<l3){ repete(c,T,m2('fois'),-60,80,560,`répète 4 fois`,[[m2('avant'),`2 pas en avant`],[m2('droite'),`quart de tour à droite`]],40);
        const a=m2('dessine'), b=m2('carré'), [p,d]=carre(c,720,560,360,pr(T,a,b-a)*4); pionAD118P(c,p[0],p[1],28,d);
        if(T>=m2('place')) et(m2('place'),`il revient à sa place${NBSP}!`,900,660,40,VERT,{lueur:1}); }
      else { repete(c,T,m3('fois'),-60,80,560,`répète 3 fois`,[[m3('fois'),`2 pas en avant`],[m3('fois'),`quart de tour à droite`]],40);
        const a=m3('danseur'), b=m3('coin'), [p,d]=carre(c,720,560,360,pr(T,a,b-a)*3); pionAD118P(c,p[0],p[1],28,d);
        if(T>=m3('côté')){ cheminAD118P(c,[[1080,560],[720,560]],ROUGE,6,pr(T,m3('côté'),.6),1); et(m3('côté'),`il manque un côté`,900,650,38,ROUGE); }
        if(T>=m3('bug')) et(m3('bug'),`bug${NBSP}!`,260,520,64,ROUGE,{lueur:1}); }
    } else { /* l'accroche : la salle de danse */
      salleAD118P(c); c.fillStyle='#fff'; c.fillRect(470,146,360,164); c.strokeStyle='#495057'; c.lineWidth=5; c.strokeRect(470,146,360,164); c.fillStyle='#ae3ec9'; for(let k=0;k<3;k++) c.fillRect(495+(k?30:0),166+k*46,260-k*40,26);
      persoAD118P(c,250,720,.95,{peau:'#e0ac69',cheveux:'#212529',coupe:'chignon',haut:'#f783ac',bas:'#212529',mains:[[-150,-430],[200,-380]]});
      et(m0('Zoé'),'Zoé',250,50,52,BLEU); et(m0('chorégraphe'),'chorégraphe',950,48,44,VERT,{maxW:420});
      if(T>=m0('danses')) et(m0('danses'),'elle invente des danses',830,580,40,'#343a40',{maxW:640});
      if(T>=m0('boucles')) et(m0('boucles'),`des programmes avec des boucles`,700,670,38,ROSE,{maxW:820});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE(`Zoé écrit${NBSP}: répète 2${NBSP}fois, 3${NBSP}pas en avant, puis un${NBSP}demi‑tour.`,[n1('Zoé'),n1('écrit'),n1('répète'),n1('deux'),n1('trois'),n1('en'),n1('avant'),n1('puis'),n1('un')]),phraseE(`Où finit le danseur${NBSP}?`,[n1('Où'),n1('finit'),n1('le'),n1('danseur')])],
      [`à${NBSP}son${NBSP}point de${NBSP}départ`,`6${NBSP}pas devant`,`3${NBSP}pas devant`],
      [phraseE(`3 pas, demi‑tour, 3 pas, demi‑tour${NBSP}:`,[p1('Trois'),p1('pas'),p1('demi-tour'),p1('trois',2),p1('pas',2),p1('demi-tour',2)]),phraseE(`il est revenu à sa place${NBSP}!`,[p1('il'),p1('est'),p1('revenu'),p1('à',2),p1('sa'),p1('place')])]),
    question('05-question','05b-reponse','B',[phraseE(`Zoé veut 10 sauts en tout, mais son programme dit${NBSP}:`,[n2('Zoé'),n2('veut'),n2('dix'),n2('sauts'),n2('en'),n2('tout'),n2('mais'),n2('son'),n2('programme'),n2('dit')]),phraseE(`répète 5 fois, 3 sauts.`,[n2('répète'),n2('cinq'),n2('fois'),n2('trois'),n2('sauts',2)]),phraseE(`Quel programme est juste${NBSP}?`,[n2('Quel'),n2('programme',2),n2('est'),n2('juste')])],
      [`répète${NBSP}3${NBSP}fois, 5${NBSP}sauts`,`répète${NBSP}5${NBSP}fois, 2${NBSP}sauts`,`répète${NBSP}10${NBSP}fois, 10${NBSP}sauts`],
      [phraseE(`5 × 3 = 15 sauts${NBSP}: trop${NBSP}!`,[p2('Cinq'),p2('fois'),p2('trois'),p2('quinze'),p2('quinze'),p2('trop')]),phraseE(`5 × 2 = 10 sauts, pile${NBSP}!`,[p2('cinq',2),p2('fois',2),p2('deux'),p2('dix'),p2('dix'),p2('sauts',2),p2('pile')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Trouve<br>le bug&nbsp;!');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La danse de la chorégraphe",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
