/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 114 : « Les éclats de la gardienne de phare », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-suite-logique-paysage.json.
   Eva, gardienne de phare : motif long, court, court ; les longs aux éclats 1, 4, 7 ; 5, 12, 19, 26 (+ 7).
   Q1 10e éclat → B long (3 motifs = 9 éclats ; A = le 9e) ; Q2 3, 7, 11, 15 → C 19 (+ 4).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD114P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD114P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD114P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD114P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD114P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD114P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD114P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD114P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD114P(c,txt,0,0,taille,'','',false); texteAD114P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD114P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD114P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD114P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD114P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD114P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD114P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD114P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD114P(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD114P(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD114P(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD114P(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD114P(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD114P(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* UN ÉCLAT du phare, centre (x, y) : long = barre longue, court = barre courte ; lu = lueur */
function eclatAD114P(c,x,y,long,s=1,lu=1){ const w=(long?120:44)*s, h=30*s; c.save(); if(lu){ c.fillStyle='rgba(255,236,153,.35)'; c.beginPath(); c.roundRect(x-w/2-12*s,y-h/2-12*s,w+24*s,h+24*s,h); c.fill(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); c.restore(); }
/* LE PHARE, pied (x, y), hauteur h ; a = angle du faisceau */
function phareAD114P(c,x,y,h,a){ c.save(); const b=h*.16, t=h*.1; for(let k=0;k<5;k++){ const y0=y-k*h*.16, y1=y0-h*.16, w0=b-(b-t)*k/5, w1=b-(b-t)*(k+1)/5; c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(x-w0,y0); c.lineTo(x+w0,y0); c.lineTo(x+w1,y1); c.lineTo(x-w1,y1); c.fill(); }
  const yl=y-h*.8; c.fillStyle='rgba(255,236,153,.35)'; c.beginPath(); c.moveTo(x,yl-h*.07); c.lineTo(x+Math.cos(a)*h*1.2,yl-h*.07+Math.sin(a)*h*.25-h*.12); c.lineTo(x+Math.cos(a)*h*1.2,yl-h*.07+Math.sin(a)*h*.25+h*.12); c.fill();
  c.fillStyle='#343a40'; c.fillRect(x-t*1.3,yl,t*2.6,h*.03); c.fillStyle='#ffe066'; c.fillRect(x-t,yl-h*.12,t*2,h*.12); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x-t*1.2,yl-h*.12); c.lineTo(x,yl-h*.2); c.lineTo(x+t*1.2,yl-h*.12); c.fill(); c.restore(); }

FILMS['suite-logique']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.21,"01-motif":10.945,"02-rang":7.705,"03-nombres":9.475,"04-question":14.445,"04b-reponse":10.18,"05-question":14.055,"05b-reponse":12.39,"06-appris":8.96,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-motif":1.2,"02-rang":1.2,"03-nombres":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['suite-logique'];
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
  const m0=M('00-accroche'), m1=M('01-motif'), m2=M('02-rang'), m3=M('03-nombres'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('phare')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD114P(c,T,t,txt,x,y,taille,coul,o), li=(t,txt,y,coul=CR,taille=56)=>ligneAD114P(c,T,t,txt,-60,y,taille,coul,1180);
    const num=(s,x,y,taille,coul=CR)=>{ c.fillStyle=coul; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y); };
    if(T>=ap){ /* ce que tu as appris */
      li(mA('règle'),`je trouve le motif ou la règle`,200);
      li(mA('pas',2),`je la continue, pas à pas`,340);
      li(mA('règle',2),`sans changer de règle`,490,CRAIE.jaune);
    } else if(T>=q2){ const rep=T>=r2, xs=[-50,80,210,340,470]; /* question 2 : 3, 7, 11, 15 */
      c.fillStyle='#1f3b2c'; c.fillRect(-120,0,640,720);
      [['3',n2('trois')],['7',n2('sept')],['11',n2('onze')],['15',n2('quinze')]].forEach(([s,t],i)=>{ if(T>=t) num(s,xs[i],260,64); });
      if(!rep){ if(T>=n2('quinze')){ num('…',xs[4],260,64); et(n2('quinze'),`et après${NBSP}?`,200,470,46,ROSE,{lueur:1,maxW:600}); } }
      else { const ts=[p2("j'ajoute"),p2('quatre',2),p2('plus')]; ts.forEach((t,i)=>{ if(T<t) return; flecheAD114P(c,xs[i]+10,190,xs[i+1]-10,190,'#ffa94d',6,pr(T,t,.5)); num('+ 4',(xs[i]+xs[i+1])/2,130,42,'#ffa94d'); });
        if(T>=p2('dix-neuf')){ flecheAD114P(c,xs[3]+10,190,xs[4]-10,190,'#ffa94d',6,1); num('+ 4',(xs[3]+xs[4])/2,130,42,'#ffa94d'); num('19',xs[4],260,64,'#ffd43b'); et(p2('dix-neuf'),`15 + 4 = 19`,200,450,50,ROSE,{lueur:1,fond:'#fff'}); }
        if(T>=p2('règle')) et(p2('règle'),[`A et B :`,`pas la bonne règle`],200,610,42,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : le 10e éclat */
      c.fillStyle='#1f3b2c'; c.fillRect(-120,0,640,720);
      if(!rep){ [[n1('long'),1],[n1('court'),0],[n1('court',2),0]].forEach(([t,L],i)=>{ if(T>=t) eclatAD114P(c,30+i*150,200,L); }); if(T>=n1('court',2)) num('…',470,200,64);
        et(n1('dixième'),`éclat n°${NBSP}10 : ?`,200,430,48,ROSE,{lueur:1,maxW:600}); }
      else { const a=p1('Trois'), b=p1('neuf');
        for(let k=0;k<3;k++){ if(T<a+(b-a)*k/3) continue; const y=95+k*95; num(`${3*k+1} à ${3*k+3}`,-50,y,38,'#adb5bd'); [1,0,0].forEach((L,i)=>eclatAD114P(c,110+i*140,y,L,1,0)); }
        if(T>=b) et(b,`3 motifs = 9 éclats`,200,390,46,'#e67700',{maxW:600});
        if(T>=p1('long')){ num('10',-50,500,38,'#ffd43b'); eclatAD114P(c,110,500,1,1,1); et(p1('long'),`n°${NBSP}10 : long`,340,500,44,ROSE,{lueur:1,fond:'#fff',maxW:300}); }
        if(T>=p1('neuvième')) et(p1('neuvième'),`A : c'est le 9e éclat`,200,630,42,ROUGE,{maxW:600}); }
    } else if(T>=l3){ /* une suite de nombres, + 7 */
      const xs=[60,330,600,870]; et(m3('nombres'),`une suite de nombres`,530,80,46,BLEU,{maxW:1100});
      [['5',m3('cinq')],['12',m3('douze')],['19',m3('dix-neuf')],['26',m3('vingt-six')]].forEach(([s,t],i)=>{ if(T>=t) num(s,xs[i],330,80); }); if(T>=m3('vingt-six')) num('…',1070,330,80);
      if(T>=m3('sept')) for(let i=0;i<3;i++){ flecheAD114P(c,xs[i]+60,250,xs[i+1]-60,250,'#ffa94d',7,pr(T,m3('sept')+i*.25,.4)); num('+ 7',(xs[i]+xs[i+1])/2,190,46,'#ffa94d'); }
      if(T>=m3('sept')) et(m3('sept'),`la règle : + 7`,530,560,52,ROSE,{lueur:1});
    } else if(T>=l2){ /* les rangs : longs en 1, 4, 7 */
      const X=i=>-30+i*135; et(m2('éclats'),`motif de 3 éclats`,530,70,46,BLEU,{maxW:1100});
      for(let i=0;i<9;i++){ eclatAD114P(c,X(i),300,i%3===0,.8,i%3===0); num(String(i+1),X(i),400,40,i%3===0?'#ffd43b':'#adb5bd'); }
      [m2('un'),m2('quatre'),m2('sept')].forEach((t,i)=>{ if(T<t) return; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.arc(X(3*i),400,32,0,7); c.stroke(); });
      if(T>=m2('trois',3)){ for(let i=0;i<2;i++){ flecheAD114P(c,X(3*i)+30,470,X(3*i+3)-30,470,'#ffa94d',6,pr(T,m2('trois',3)+i*.3,.4)); num('+ 3',(X(3*i)+X(3*i+3))/2,520,36,'#ffa94d'); } et(m2('trois',3),`de 3 en 3`,530,630,48,ROSE,{lueur:1}); }
    } else if(T>=l1){ /* le motif long, court, court */
      const X=i=>40+i*170, ts=[m1('long'),m1('court'),m1('court',2),m1('long',2),m1('court',3),m1('court',4)];
      ts.forEach((t,i)=>{ if(T>=t) eclatAD114P(c,X(i),230,i%3===0); });
      if(T>=m1('motif')){ c.strokeStyle='#ffa94d'; c.lineWidth=6; c.beginPath(); c.roundRect(X(0)-90,150,X(2)-X(0)+150,160,20); c.stroke(); }
      if(T>=m1('court',6)) et(m1('court',6),`le motif : long, court, court`,530,430,50,'#e67700',{maxW:1100});
      if(T>=m1('nuit')) et(m1('nuit'),`il se répète toute la nuit`,530,580,46,BLEU,{maxW:1100});
    } else { /* l'accroche : la nuit, en haut du phare */
      c.fillStyle='#0b1e3f'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; for(let k=0;k<40;k++){ c.fillRect((k*263)%1300-120,(k*97)%420,3,3); }
      c.fillStyle='#1c3f7a'; c.fillRect(-120,620,1300,100); phareAD114P(c,850,700,640,-.3+.25*Math.sin(T*1.3));
      persoAD114P(c,260,720,.95,{peau:'#f1c27d',cheveux:'#a0522d',coupe:'chignon',haut:'#1c3f7a',bas:'#343a40',mains:[[-74,-250],[74,-250]]});
      c.strokeStyle='#fff'; c.lineWidth=6; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(220,400+k*36); c.lineTo(300,400+k*36); c.stroke(); }
      et(m0('Eva'),'Eva',260,60,52,BLEU); et(m0('phare'),'gardienne de phare',560,60,40,VERT,{maxW:500});
      if(T>=m0('logique')) et(m0('logique'),'une suite logique',540,560,42,ROSE,{maxW:500});
      if(T>=m0('répète')) et(m0('répète'),'un motif qui se répète',540,650,38,'#343a40',{maxW:500});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`Avec le motif long, court, court,`,[n1('Avec'),n1('le'),n1('motif'),n1('long'),n1('court'),n1('court',2)]),phraseE(`comment est le 10e éclat${NBSP}?`,[n1('comment'),n1('est'),n1('le',2),n1('dixième'),n1('éclat')])],
      [`court`,`long`,`pas d'éclat`],
      [phraseE(`3 motifs = 9 éclats.`,[p1('Trois'),p1('motifs'),p1('font'),p1('neuf'),p1('éclats')]),phraseE(`Le 10e recommence le motif${NBSP}:${NBSP}long${NBSP}!`,[p1('Le'),p1('dixième'),p1('recommence'),p1('le',2),p1('long')])]),
    question('05-question','05b-reponse','C',[phraseE(`Quel nombre vient après 3, 7, 11, 15${NBSP}?`,[n2('Quel'),n2('nombre'),n2('vient'),n2('après'),n2('trois'),n2('sept'),n2('onze'),n2('quinze')])],
      [`18`,`20`,`19`],
      [phraseE(`3 + 4 = 7, 7 + 4 = 11`,[p2('trois'),p2("j'ajoute"),p2('quatre'),p2('sept'),p2('sept'),p2('sept',2),p2('encore'),p2('quatre',2),p2('onze'),p2('onze')]),phraseE(`15 + 4 = 19`,[p2('Quinze'),p2('plus'),p2('quatre',3),p2('dix-neuf'),p2('dix-neuf')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Long, court,<br>court…');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les éclats de la gardienne de phare",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
