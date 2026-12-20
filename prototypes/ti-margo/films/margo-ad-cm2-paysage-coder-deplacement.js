/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 115 : « Le robot du pilote sur Mars », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-coder-deplacement-paysage.json.
   Malo pilote un robot sur Mars : une flèche = un carreau ; → → → ↑ ↑ jusqu'au caillou ; cratère → ↑ ↑ → → →.
   Q1 rocher E (4 à droite, 1 en bas) → A → → → → ↓ ; Q2 ↑ ↑ → ↓ → C 1 en haut, 1 à droite.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD115P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD115P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD115P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD115P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD115P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD115P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD115P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD115P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD115P(c,txt,0,0,taille,'','',false); texteAD115P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD115P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD115P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD115P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD115P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD115P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD115P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD115P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD115P(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD115P(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD115P(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD115P(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD115P(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD115P(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* LE ROBOT de Mars vu de face, centre (x, y), taille s (≈ 70 px à s = 1) */
function robotAD115P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#495057'; for(const dx of [-24,24]){ c.beginPath(); c.arc(dx,24,12,0,7); c.fill(); }
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-32,-22,64,44,8); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(-12,-2,8,0,7); c.arc(12,-2,8,0,7); c.fill(); c.strokeStyle='#495057'; c.beginPath(); c.moveTo(0,-22); c.lineTo(0,-40); c.stroke(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(0,-42,6,0,7); c.fill(); c.restore(); }
/* LA BASE (petit dôme), le CAILLOU / ROCHER, le CRATÈRE, centrés en (x, y), taille k (un carreau) */
function baseAD115P(c,x,y,k){ c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y+k*.25,k*.38,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(x-k*.06,y-k*.42,k*.04,k*.3); c.fillRect(x-k*.02,y-k*.42,k*.18,k*.1); }
function rocherAD115P(c,x,y,k,coul='#6b4226'){ c.fillStyle=coul; c.beginPath(); c.moveTo(x-k*.36,y+k*.28); c.lineTo(x-k*.28,y-k*.12); c.lineTo(x-k*.05,y-k*.3); c.lineTo(x+k*.25,y-k*.18); c.lineTo(x+k*.36,y+k*.28); c.closePath(); c.fill(); }
function cratereAD115P(c,x,y,k){ c.fillStyle='#7a2e0e'; c.beginPath(); c.ellipse(x,y,k*.44,k*.36,0,0,7); c.fill(); c.fillStyle='#4a1a06'; c.beginPath(); c.ellipse(x,y+k*.04,k*.3,k*.22,0,0,7); c.fill(); }

FILMS['coder-deplacement']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.39,"01-fleches":6.295,"02-coder":7.03,"03-obstacle":9.155,"04-question":18.92,"04b-reponse":11.635,"05-question":21.03,"05b-reponse":14.25,"06-appris":9.215,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-fleches":1.2,"02-coder":1.2,"03-obstacle":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['coder-deplacement'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;line-height:1.08;} #carte .q{font-size:40px!important;line-height:1.1;margin-bottom:10px;} #carte .tete{font-size:48px;margin-bottom:6px;} #pause{font-size:46px;margin-top:6px;} #rebours{margin:8px 30px 2px;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; /* corr-3 (20/12) : carte resserrée, « et choisis ! » reste dans l'image */ document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-fleches'), m2=M('02-coder'), m3=M('03-obstacle'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Mars')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const MARS={trait:'#a0522d',fond:'#e8a87c',lw:3};
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD115P(c,T,t,txt,x,y,taille,coul,o), cartes=(L,xc,y,taille,coul,gap=14)=>{ /* corr-3b (20/12) : cartes du code à écart égal */ const w=L.map(([,s])=>texteAD115P(c,s,0,0,taille,'','',false)+taille*.8), tot=w.reduce((a,b)=>a+b,0)+gap*(L.length-1); let x=xc-tot/2; L.forEach(([t,s],i)=>{ et(t,s,x+w[i]/2,y,taille,coul); x+=w[i]+gap; }); }, li=(t,txt,y,coul=CR,taille=56)=>ligneAD115P(c,T,t,txt,-60,y,taille,coul,1180);
    if(T>=ap){ /* ce que tu as appris */
      li(mA('carreau'),`une flèche = un carreau`,200);
      li(mA("l'ordre"),`j'écris les flèches dans l'ordre`,340);
      li(mA('flèche',3),`je lis le code flèche par flèche`,490,CRAIE.jaune);
    } else if(T>=q1){ /* les deux questions : quadrillage 7 × 4, carreau 80 */
      const K=80, X0=-80, Y0=170, cx=i=>X0+i*K+K/2, cy=j=>Y0+j*K+K/2; c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); grilleAD115P(c,X0,Y0,7,4,K,MARS);
      if(T<q2){ const rep=T>=r1; baseAD115P(c,cx(1),cy(1),K); rocherAD115P(c,cx(5),cy(2),K); c.fillStyle='#fff'; c.font='800 40px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('E',cx(5),cy(2)+10);
        if(!rep){ robotAD115P(c,cx(1),cy(1)-10,.85); et(n1('code'),[`quel code jusqu'au`,`rocher E${NBSP}?`],200,80,40,ROSE,{lueur:1,maxW:600}); }
        else { const a1=p1('Quatre'), b1=p1('droite'), a2=p1('puis'), b2=p1('bas'), k1=pr(T,a1,b1-a1+.2), k2=pr(T,a2,b2-a2+.2);
          if(T>=p1('tôt')) cheminAD115P(c,[[cx(1),cy(1)],[cx(4),cy(1)],[cx(4),cy(2)]],ROUGE,5,pr(T,p1('tôt'),.8),1);
          if(k1>0) cheminAD115P(c,[[cx(1),cy(1)],[cx(1)+4*K*k1,cy(1)]],ORANGE,8,1); if(k2>0) cheminAD115P(c,[[cx(5),cy(1)],[cx(5),cy(1)+K*k2]],ORANGE,8,1);
          robotAD115P(c,cx(1)+4*K*k1,cy(1)+K*k2-10,.85);
          if(T>=p1('touche')) et(p1('touche'),`le robot touche le rocher${NBSP}!`,200,80,38,VERT,{lueur:1,fond:'#fff',maxW:600}); else et(r1+.1,`→ → → → ↓`,200,80,44,ORANGE);
          if(T>=p1('tôt')) et(p1('tôt'),`B : un carreau trop tôt`,200,560,40,ROUGE,{maxW:600});
          if(T>=p1('directions')) et(p1('directions'),`C : ↓ et → inversées`,200,645,40,ROUGE,{maxW:600}); }
      } else { const rep=T>=r2, b=[1,3]; baseAD115P(c,cx(1),cy(3),K);
        if(!rep){ robotAD115P(c,cx(1),cy(3)-10,.85); cartes([[n2('haut'),'↑'],[n2('haut',2),'↑'],[n2('droite'),'→'],[n2('bas'),'↓']],200,80,52,ORANGE);
          et(n2('arrive-t-il'),`où arrive‑t‑il${NBSP}?`,200,600,42,ROSE,{lueur:1,maxW:600}); }
        else { const s1=[p2('Deux'),p2('haut')], s2=[p2('un'),p2('droite')], s3=[p2('un',2),p2('bas')], k1=pr(T,s1[0],s1[1]-s1[0]+.2), k2=pr(T,s2[0],s2[1]-s2[0]+.2), k3=pr(T,s3[0],s3[1]-s3[0]+.2);
          if(k1>0) cheminAD115P(c,[[cx(1),cy(3)],[cx(1),cy(3)-2*K*k1]],ORANGE,8,1); if(k2>0) cheminAD115P(c,[[cx(1),cy(1)],[cx(1)+K*k2,cy(1)]],ORANGE,8,1); if(k3>0) cheminAD115P(c,[[cx(2),cy(1)],[cx(2),cy(1)+K*k3]],ORANGE,8,1);
          robotAD115P(c,cx(1)+K*k2,cy(3)-2*K*k1+K*k3-10,.85);
          cartes([[s1[0],'↑'],[s1[0]+.3,'↑'],[s2[1],'→'],[s3[1],'↓']],200,80,52,ORANGE);
          if(T>=p2('final')) et(p2('final'),`1 en haut, 1 à droite`,200,540,42,ROSE,{lueur:1,fond:'#fff',maxW:600});
          if(T>=p2('oublie')) et(p2('oublie'),[`A oublie`,`la flèche ↓`],50,640,38,ROUGE,{maxW:300}); if(T>=p2('compte')) et(p2('compte'),[`B compte ↓`,`vers le haut`],350,640,38,ROUGE,{maxW:300}); }
      }
    } else if(T>=l1){ /* le sol de Mars quadrillé, 8 × 5, carreau 90 */
      const K=90, X0=150, Y0=160, cx=i=>X0+i*K+K/2, cy=j=>Y0+j*K+K/2; c.fillStyle='#c0703f'; c.fillRect(-120,0,1300,720); grilleAD115P(c,X0,Y0,8,5,K,MARS);
      if(T<l2){ const R=[3,2]; robotAD115P(c,cx(3),cy(2),1); et(m1('carreau'),`1 flèche = 1 carreau`,530,80,46,'#212529',{maxW:1100});
        [[m1('droite'),1,0,'→ droite'],[m1('haut'),0,-1,'↑ haut'],[m1('gauche'),-1,0,'← gauche'],[m1('bas'),0,1,'↓ bas']].forEach(([t,dx,dy,s],i)=>{ if(T<t) return; flecheAD115P(c,cx(3)+dx*40,cy(2)+dy*40,cx(3)+dx*K*.95,cy(2)+dy*K*.95,ORANGE,8,pr(T,t,.4)); et(t,s,1030,240+i*100,44,'#212529',{maxW:270}); });
      } else if(T<l3){ baseAD115P(c,cx(1),cy(3),K); rocherAD115P(c,cx(4),cy(1),K,'#868e96'); et(l2,`le caillou`,cx(4),cy(1)-75,30,'#212529');
        const a1=m2('droite'), b1=m2('fois'), a2=m2('haut'), b2=m2('fois',2), k1=pr(T,a1,b1-a1+.2), k2=pr(T,a2,b2-a2+.2);
        if(k1>0) cheminAD115P(c,[[cx(1),cy(3)],[cx(1)+3*K*k1,cy(3)]],ORANGE,8,1); if(k2>0) cheminAD115P(c,[[cx(4),cy(3)],[cx(4),cy(3)-2*K*k2]],ORANGE,8,1);
        robotAD115P(c,cx(1)+3*K*k1,cy(3)-2*K*k2-12,1);
        if(T>=m2('trois')) et(m2('trois'),`→ → →`,380,80,52,ORANGE); if(T>=m2('deux')) et(m2('deux'),`↑ ↑`,640,80,52,ORANGE);
      } else { baseAD115P(c,cx(1),cy(3),K); rocherAD115P(c,cx(4),cy(1),K,'#868e96'); cratereAD115P(c,cx(3),cy(3),K);
        if(T>=m3('bloque')){ cheminAD115P(c,[[cx(1),cy(3)],[cx(3),cy(3)]],'#fa5252',6,1,1); c.strokeStyle=ROUGE; c.lineWidth=10; c.beginPath(); c.moveTo(cx(3)-30,cy(3)-30); c.lineTo(cx(3)+30,cy(3)+30); c.moveTo(cx(3)+30,cy(3)-30); c.lineTo(cx(3)-30,cy(3)+30); c.stroke(); }
        const a=m3("J'écris"), b=m3('haut'), k=pr(T,a,b-a+1); if(k>0) cheminAD115P(c,[[cx(1),cy(3)],[cx(1),cy(1)],[cx(4),cy(1)]],VERT,8,k);
        if(T>=m3('haut')) et(m3('haut'),`↑ ↑ → → →`,530,80,52,VERT); else if(T>=m3('bloque')) et(m3('bloque'),`un cratère${NBSP}!`,530,80,46,ROUGE);
        if(T>=m3('codes')) et(m3('codes'),`il y a plusieurs bons codes${NBSP}!`,530,668,40,'#212529',{maxW:1000}); }
    } else { /* l'accroche : la salle de contrôle */
      c.fillStyle='#212529'; c.fillRect(-120,0,1300,720); c.fillStyle='#343a40'; c.fillRect(-120,560,1300,160);
      c.fillStyle='#000'; c.fillRect(470,90,640,400); c.fillStyle='#c0703f'; c.fillRect(485,105,610,370); c.fillStyle='#e8a87c'; c.fillRect(485,300,610,175); c.fillStyle='#f4a261'; c.beginPath(); c.arc(1000,170,40,0,7); c.fill();
      robotAD115P(c,700+40*Math.sin(T*.8),390,1.6);
      persoAD115P(c,220,720,.95,{peau:'#e0ac69',cheveux:'#3b2314',coupe:'court',haut:'#495057',bas:'#212529',mains:[[90,-300],[150,-300]]});
      c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.arc(220,720-470,70,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.lineWidth=5; c.beginPath(); c.moveTo(165,720-450); c.quadraticCurveTo(170,720-390,205,720-385); c.stroke();
      c.fillStyle='#495057'; c.fillRect(120,560,380,40);
      et(m0('Malo'),'Malo',220,60,52,BLEU); et(m0('robot'),'pilote de robot',780,40,40,VERT,{maxW:600}); if(T>=m0('Mars')) et(m0('Mars'),'Mars',580,150,40,ROUGE);
      if(T>=m0('déplacement')) et(m0('déplacement'),'un code de déplacement',790,560,40,'#343a40',{maxW:600});
      if(T>=m0('flèche',2)) et(m0('flèche',2),`flèche par flèche`,790,650,40,ROSE,{maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE(`Quel code mène le robot jusqu'au rocher E${NBSP}?`,[n1('Quel'),n1('code'),n1('mène'),n1('le'),n1('robot'),n1("jusqu'au"),n1('rocher'),n1('E')])],
      [`→ → → → ↓`,`→ → → ↓`,`↓ ↓ ↓ ↓ →`],
      [phraseE(`4 carreaux${NBSP}→ puis 1${NBSP}carreau${NBSP}↓`,[p1('Quatre'),p1('carreaux'),p1('puis'),p1('un')])]),
    question('05-question','05b-reponse','C',[phraseE(`Le robot part de sa base et suit le code ↑ ↑ → ↓.`,[n2('Le'),n2('robot'),n2('part'),n2('de'),n2('sa'),n2('base'),n2('et'),n2('suit'),n2('le',2),n2('code'),n2('haut'),n2('haut',2),n2('droite'),n2('bas')]),phraseE(`Où arrive‑t‑il${NBSP}?`,[n2('Où'),n2('arrive-t-il')])],
      [`2${NBSP}en${NBSP}haut, 1${NBSP}à${NBSP}droite`,`3${NBSP}en${NBSP}haut, 1${NBSP}à${NBSP}droite`,`1${NBSP}en${NBSP}haut, 1${NBSP}à${NBSP}droite`],
      [phraseE(`↑ ↑ → ↓`,[p2('Deux'),p2('haut'),p2('droite'),p2('bas')]),phraseE(`au final${NBSP}: 1${NBSP}en${NBSP}haut et 1${NBSP}à${NBSP}droite`,[p2('Au'),p2('final'),p2('un',3),p2('et'),p2('un',4)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'→ ↑ ← ↓');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le robot du pilote sur Mars",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
