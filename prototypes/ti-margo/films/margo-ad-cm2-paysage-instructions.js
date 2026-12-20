/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 113 : « L'échauffement du professeur de sport », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-instructions-paysage.json.
   Liam, professeur de sport : instructions numérotées, l'ordre compte ; 4 + 6 = 10, 10 × 2 = 20.
   Q1 5 × 3 − 4 → C 11 (B 3 : désordre ; A 27 : ajoute 4) ; Q2 quadrillage, ↑ 2, quart de tour à droite, 1 → A en E (F à gauche, G désordre).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD113P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD113P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD113P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD113P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD113P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD113P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD113P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD113P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD113P(c,txt,0,0,taille,'','',false); texteAD113P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD113P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD113P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD113P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD113P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD113P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD113P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD113P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD113P(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD113P(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD113P(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD113P(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD113P(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD113P(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* LE PLOT (cône) d'entraînement, pied sur y */
function plotAD113P(c,x,y,s,coul='#fa5252'){ c.fillStyle=coul; c.beginPath(); c.moveTo(x-s*.35,y-s*.1); c.lineTo(x,y-s); c.lineTo(x+s*.35,y-s*.1); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.fillRect(x-s*.2,y-s*.55,s*.4,s*.1); c.fillStyle=coul; c.fillRect(x-s*.5,y-s*.12,s,s*.12); }

FILMS['instructions']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.755,"01-instructions":7.69,"02-ordre":7.175,"03-nombres":9.47,"04-question":17.1,"04b-reponse":18.07,"05-question":17.875,"05b-reponse":14.105,"06-appris":8.945,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-instructions":1.2,"02-ordre":1.2,"03-nombres":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['instructions'];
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
  const m0=M('00-accroche'), m1=M('01-instructions'), m2=M('02-ordre'), m3=M('03-nombres'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('sport')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const K=96, X0=-50, Y0=29, /* relecture 4 (20/12) : cases plus grandes (5 colonnes, lignes 1 à 4 seulement), lettres E F G lisibles */ cx=i=>X0+i*K+K/2, cy=j=>Y0+j*K+K/2;
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD113P(c,T,t,txt,x,y,taille,coul,o), li=(t,txt,y,coul=CR,taille=54)=>ligneAD113P(c,T,t,txt,-60,y,taille,coul,1180);
    if(T>=ap){ /* ce que tu as appris */
      li(mA('clair'),`une instruction : un ordre clair`,200,CR,56);
      li(mA("l'ordre"),`une par une, dans l'ordre`,340,CR,56);
      li(mA('résultat'),`l'ordre change → le résultat change`,490,CRAIE.jaune,56);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le quadrillage, ↑ 2, quart de tour à droite, → 1 */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); grilleAD113P(c,X0,Y0+K,5,4,K);
      for(const [L,i,j] of [['E',3,2],['F',1,2],['G',4,3]]){ caseAD113P(c,X0,Y0,K,i,j,'#ffd8a8'); c.fillStyle='#5f3dc4'; c.font='800 30px "Segoe UI"'; c.textAlign='left'; c.textBaseline='top'; c.fillText(L,X0+i*K+7,Y0+j*K+5); } /* corr-3b : E à 11 px de la tête du jeton */ /* corr-3 (20/12) : lettre plus petite, dans le coin, loin du jeton posé au centre */
      if(!rep){ pionAD113P(c,cx(2),cy(4),22,0); et(n2('haut'),`je regarde vers le haut`,200,80,40,BLEU,{maxW:600});
        et(n2('deux'),`avance de 2`,200,562,32,VERT,{maxW:600}); et(n2('droite'),`tourne à droite`,200,621,32,VERT,{maxW:600}); et(n2('carreau'),`avance de 1`,200,680,32,VERT,{maxW:600}); } /* corr-3b : étiquettes séparées, loin du cadre bas */
      else { const a1=p2('Deux'), b1=p2('haut'), a2=p2('quart'), b2=p2('droite'), a3=p2('puis'), b3=p2('carreau');
        if(T>=p2('gauche')) cheminAD113P(c,[[cx(2),cy(2)],[cx(1),cy(2)]],'#7048e8',6,pr(T,p2('gauche'),.8),1); /* corr-3b : part du virage, sa pointe ne dépasse plus sous le tracé orange */
        if(T>=p2('désordre')) cheminAD113P(c,[[cx(2),cy(3)],[cx(4),cy(3)]],ROUGE,6,pr(T,p2('désordre'),.8),1);
        const k1=pr(T,a1,b1-a1), k3=pr(T,a3,b3-a3); cheminAD113P(c,[[cx(2),cy(4)],[cx(2),cy(4)-2*K*k1]],ORANGE,9,k1>0?1:0); if(k3>0) cheminAD113P(c,[[cx(2),cy(2)],[cx(2)+K*k3,cy(2)]],ORANGE,9,1);
        pionAD113P(c,cx(2)+K*k3,cy(4)-2*K*k1,22,Math.PI/2*pr(T,a2,b2-a2));
        if(T>=p2('E')) et(p2('E'),`j'arrive en E`,200,68,40,ROSE,{lueur:1,fond:'#fff',maxW:600}); else et(r2+.1,`↑ 2, quart de tour à droite, → 1`,200,80,34,BLEU,{maxW:600});
        if(T>=p2('gauche')) et(p2('gauche'),`F : quart de tour à gauche`,200,590,36,'#7048e8',{maxW:620});
        if(T>=p2('désordre')) et(p2('désordre'),`G : 1 puis 2, dans le désordre`,200,670,36,ROUGE,{maxW:620}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : 5, × 3, − 4 */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ et(n1('cinq'),'Pars de 5.',200,150,50,'#212529',{fond:'#fff'}); et(n1('trois'),'Multiplie par 3.',200,270,50,'#212529',{fond:'#fff',maxW:600}); et(n1('quatre'),'Enlève 4.',200,390,50,'#212529',{fond:'#fff'});
        et(n1('Quel'),`quel nombre${NBSP}?`,200,560,46,ROSE,{lueur:1,maxW:600}); }
      else { et(r1+.1,`5, × 3, − 4`,200,70,40,BLEU,{maxW:600}); et(p1('quinze'),`5 × 3 = 15`,200,190,50,VERT,{fond:'#fff'}); et(p1('onze'),`15 − 4 = 11`,200,310,50,VERT,{fond:'#fff',lueur:1});
        if(T>=p1('désordre')) et(p1('désordre'),[`B : 5 − 4 = 1,`,`puis 1 × 3 = 3`],200,480,40,ROUGE,{maxW:600});
        if(T>=p1('ajouté')) et(p1('ajouté'),[`A : 5 + 4 = 9,`,`puis 9 × 3 = 27`],200,630,40,ROUGE,{maxW:600}); }
    } else if(T>=l3){ /* les nombres : 4, + 6, × 2 */
      li(m3('quatre'),`Pars de 4.`,160); li(m3('six'),`Ajoute 6.`,300); li(m3('deux'),`Multiplie par 2.`,440);
      if(T>=m3('dix')) ligneAD113P(c,T,m3('dix'),`4 + 6 = 10`,640,300,54,CRAIE.jaune,520); if(T>=m3('vingt')) ligneAD113P(c,T,m3('vingt'),`10 × 2 = 20`,640,440,54,CRAIE.jaune,520);
      et(m3('nombres'),`Liam joue avec les nombres`,530,600,44,BLEU,{maxW:1100});
    } else if(T>=l1){ /* les instructions numérotées, puis dans le désordre */
      const des=T>=l2&&T>=m2("l'ordre"); const Lg=des?[[`1. Reviens en marchant.`,ORANGE],[`2. Fais 5 sauts.`,CR],[`3. Cours jusqu'au plot rouge.`,ORANGE]]:[[`1. Cours jusqu'au plot rouge.`,CR],[`2. Fais 5 sauts.`,CR],[`3. Reviens en marchant.`,CR]];
      const tl=T>=l2?[l2,l2,l2]:[m1('suis'),m1('par'),m1("l'ordre")]; Lg.forEach(([s,co],i)=>li(des?m2("l'ordre"):tl[i],s,170+i*110,co,52));
      if(T<l2){ et(m1('clair'),`une instruction = un ordre clair`,530,60,44,BLEU,{maxW:1150});
        c.strokeStyle=CR; c.lineWidth=4; c.beginPath(); c.moveTo(40,560); c.lineTo(40,700); c.stroke(); plotAD113P(c,900,690,110);
        flecheAD113P(c,60,600,860,600,'#69db7c',8,pr(T,m1('suis'),1));
        if(T>=m1('par')) et(m1('par'),`5 sauts`,1050,600,34,'#e8590c'); flecheAD113P(c,860,670,60,670,'#74c0fc',7,pr(T,m1("l'ordre"),1),1); }
      else { if(T>=m2('revenir')) et(m2('revenir'),`revenir avant d'être parti${NBSP}?`,530,550,46,ROSE,{maxW:1100});
        if(T>=m2('impossible')){ et(m2('impossible'),`impossible${NBSP}!`,530,648,52,ROUGE,{lueur:1}); } }
    } else { /* l'accroche : le gymnase */
      c.fillStyle='#ffe8cc'; c.fillRect(-120,0,1300,520); c.fillStyle='#d9a066'; c.fillRect(-120,520,1300,200); c.strokeStyle='#b07d3e'; c.lineWidth=3; for(let x=-120;x<1180;x+=110){ c.beginPath(); c.moveTo(x,520); c.lineTo(x-60,720); c.stroke(); }
      c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-120,640); c.lineTo(1180,640); c.stroke();
      c.fillStyle='#fff'; c.fillRect(600,150,460,300); c.strokeStyle='#495057'; c.lineWidth=8; c.strokeRect(600,150,460,300);
      c.fillStyle='#868e96'; for(let i=0;i<3;i++){ c.font='800 40px "Segoe UI"'; c.textAlign='left'; c.textBaseline='middle'; c.fillText(`${i+1}.`,630,215+i*85); c.fillRect(690,205+i*85,320-i*60,14); }
      persoAD113P(c,260,720,.95,{peau:'#c68642',cheveux:'#212529',coupe:'court',haut:'#1c7ed6',bas:'#1c7ed6',chauss:'#fff',mains:[[-74,-250],[200,-420]]});
      c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(232,380); c.lineTo(260,420); c.lineTo(288,380); c.stroke(); c.fillRect(248,418,28,18);
      et(m0('Liam'),'Liam',260,60,52,BLEU); et(m0('sport'),'professeur de sport',830,70,44,VERT,{maxW:600});
      if(T>=m0('instructions')) et(m0('instructions'),'des instructions',830,500,40,'#343a40',{maxW:500});
      if(T>=m0("l'ordre")) et(m0("l'ordre"),`dans l'ordre${NBSP}!`,830,590,44,ROSE,{maxW:500});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Pars de 5. Multiplie par 3. Enlève 4.`,[n1('Pars'),n1('de'),n1('cinq'),n1('Multiplie'),n1('par'),n1('trois'),n1('Enlève'),n1('quatre')]),phraseE(`Quel nombre trouves‑tu${NBSP}?`,[n1('Quel'),n1('nombre'),n1('trouves-tu')])],
      [`27`,`3`,`11`],
      [phraseE(`5 × 3 = 15`,[p1('Cinq'),p1('fois'),p1('trois'),p1('quinze'),p1('quinze')]),phraseE(`15 − 4 = 11`,[p1('Moins'),p1('Moins'),p1('quatre'),p1('onze'),p1('onze')])]),
    question('05-question','05b-reponse','A',[phraseE(`Je regarde vers le haut.`,[n2('Je'),n2('regarde'),n2('vers'),n2('le'),n2('haut')]),phraseE(`J'avance de 2 carreaux, je tourne à droite,`,[n2("J'avance"),n2('de'),n2('deux'),n2('carreaux'),n2('je',2),n2('tourne'),n2('à'),n2('droite')]),
       phraseE(`et j'avance d'un${NBSP}carreau.`,[n2('et'),n2("j'avance",2),n2("d'un")]),phraseE(`Où suis‑je${NBSP}?`,[n2('Où'),n2('suis-je')])],
      [`en E`,`en F`,`en G`],
      [phraseE(`↑ 2 carreaux, quart de tour à droite,`,[p2('Deux'),p2('Deux'),p2('carreaux'),p2('quart'),p2('de'),p2('tour'),p2('à',2),p2('droite')]),phraseE(`puis → 1 carreau, j'arrive en E.`,[p2('puis'),p2('puis'),p2('carreau'),p2('carreau'),p2("j'arrive"),p2('en'),p2('E')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Dans<br>l\'ordre&nbsp;!');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"L'échauffement du professeur de sport",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
