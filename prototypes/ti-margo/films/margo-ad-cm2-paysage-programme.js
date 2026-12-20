/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 116 : « La machine de la directrice de cinéma », 19/12/2026 (mère n° 21).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-programme-paysage.json.
   Mathilde : si âge < 12 ans alors 5 € sinon 8 € ; Léo 9 ans → 5 €, papa 40 ans → 8 € ; « pour chaque personne de la file ».
   Q1 Inès 12 ans → C 8 € (12 n'est pas < 12 ; B 13 € additionne) ; Q2 7 ans, 10 ans, adulte → B 18 € (A 21, C 24).
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD116P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD116P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD116P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD116P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD116P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD116P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD116P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD116P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD116P(c,txt,0,0,taille,'','',false); texteAD116P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD116P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD116P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD116P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD116P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD116P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD116P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD116P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* ALGORITHMIQUE (commun fin du lot 12, mère n° 21) : quadrillage, flèches, pion de Ti Margo, blocs de programme */
/* QUADRILLAGE de n colonnes × m lignes, coin haut-gauche (x0, y0), carreau k ; fond = couleur du fond (null = aucun) */
function grilleAD116P(c,x0,y0,n,m,k,{trait='#adb5bd',fond='#fff',lw=3}={}){ c.save(); if(fond){ c.fillStyle=fond; c.fillRect(x0,y0,n*k,m*k); } c.strokeStyle=trait; c.lineWidth=lw;
  for(let i=0;i<=n;i++){ c.beginPath(); c.moveTo(x0+i*k,y0); c.lineTo(x0+i*k,y0+m*k); c.stroke(); } for(let j=0;j<=m;j++){ c.beginPath(); c.moveTo(x0,y0+j*k); c.lineTo(x0+n*k,y0+j*k); c.stroke(); } c.restore(); }
/* UNE CASE colorée en entier (colonne i, ligne j, depuis 0) */
function caseAD116P(c,x0,y0,k,i,j,coul,a=.85){ c.save(); c.globalAlpha=a; c.fillStyle=coul; c.fillRect(x0+i*k+3,y0+j*k+3,k-6,k-6); c.restore(); }
/* UNE FLÈCHE de (x1, y1) à (x2, y2), tracée jusqu'à la fraction p ; pt = pointillés */
function flecheAD116P(c,x1,y1,x2,y2,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0) return; p=Math.min(1,p); const x=x1+(x2-x1)*p, y=y1+(y2-y1)*p, a=Math.atan2(y-y1,x-x1), t=lw*2.6; c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  if(pt) c.setLineDash([lw*1.6,lw*1.4]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*t*.6,y-Math.sin(a)*t*.6); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(x,y); c.lineTo(x-Math.cos(a-.45)*t,y-Math.sin(a-.45)*t); c.lineTo(x-Math.cos(a+.45)*t,y-Math.sin(a+.45)*t); c.closePath(); c.fill(); c.restore(); }
/* UN CHEMIN de points [[x,y],…], tracé jusqu'à la fraction p de sa longueur, flèche au bout */
function cheminAD116P(c,P,coul='#e8590c',lw=8,p=1,pt=0){ if(p<=0||P.length<2) return; const L=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); L.push(d); tot+=d; }
  let reste=tot*Math.min(1,p); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round'; if(pt) c.setLineDash([lw*1.6,lw*1.4]);
  let fin=P[0], av=P[0]; c.beginPath(); c.moveTo(...P[0]);
  for(let i=1;i<P.length&&reste>0;i++){ const u=Math.min(1,reste/L[i-1]); av=fin; fin=[P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u]; c.lineTo(...fin); reste-=L[i-1]; if(u<1) av=P[i-1]; else av=P[i-1]; }
  c.stroke(); c.setLineDash([]); const a=Math.atan2(fin[1]-av[1],fin[0]-av[0]), t=lw*2.6; c.fillStyle=coul; c.beginPath(); c.moveTo(fin[0]+Math.cos(a)*t*.5,fin[1]+Math.sin(a)*t*.5);
  c.lineTo(fin[0]-Math.cos(a-.5)*t,fin[1]-Math.sin(a-.5)*t); c.lineTo(fin[0]-Math.cos(a+.5)*t,fin[1]-Math.sin(a+.5)*t); c.closePath(); c.fill(); c.restore(); }
/* LE PION DE TI MARGO vu d'en haut : tête verte, deux yeux, un nez qui montre où il regarde ; dir = angle (0 = vers le haut, π/2 = vers la droite) */
function pionAD116P(c,x,y,r,dir=0){ c.save(); c.translate(x,y); c.rotate(dir); c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.12;
  c.beginPath(); c.moveTo(0,-r*1.25); c.lineTo(r*.45,-r*.75); c.lineTo(-r*.45,-r*.75); c.closePath(); c.fillStyle='#2b8a3e'; c.fill();
  c.fillStyle='#7cc242'; c.beginPath(); c.arc(0,0,r*.85,0,7); c.fill(); c.stroke();
  for(const ex of [-.35,.35]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex*r,-r*.3,r*.26,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex*r,-r*.38,r*.13,0,7); c.fill(); }
  c.restore(); }
/* UN BLOC DE PROGRAMME (façon Scratch) : rectangle arrondi coloré, texte blanc à gauche ; renvoie sa hauteur */
function blocAD116P(c,T,t,x,y,w,txt,coul='#4263eb',taille=40){ if(T<t) return; c.save(); const h=taille*1.6; c.globalAlpha=Math.min(1,(T-t)/.3); c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w,h,taille*.3); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+taille*.6,y+h-6,taille*1.2,6); c.fillStyle='#fff'; c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  let tl=taille; while(c.measureText(txt).width>w-taille*.8&&tl>14){ tl-=1; c.font=`800 ${tl}px "Segoe UI"`; } c.fillText(txt,x+taille*.4,y+h/2+2); c.restore(); }

/* LA MACHINE À BILLETS, pied (x, y) */
function machineAD116P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-110,-420,220,420,18); c.fill();
  c.fillStyle='#74c0fc'; c.fillRect(-80,-390,160,110); c.fillStyle='#fff'; c.font='800 34px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('BILLETS',0,-335);
  c.fillStyle='#212529'; c.fillRect(-60,-230,120,14); c.fillStyle='#fff9db'; c.fillRect(-40,-218,80,60); c.fillStyle='#ffd43b'; for(let k=0;k<3;k++) c.fillRect(-70+k*50,-130,40,30); c.restore(); }

FILMS['programme']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.885,"01-programme":9.7,"02-tester":10.485,"03-chaque":3.92,"04-question":14.185,"04b-reponse":12.405,"05-question":18.32,"05b-reponse":17.365,"06-appris":9.405,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-programme":1.2,"02-tester":1.2,"03-chaque":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['programme'];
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
  const m0=M('00-accroche'), m1=M('01-programme'), m2=M('02-tester'), m3=M('03-chaque'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('cinéma')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const OR='#f08c00', BLC='#4263eb', VI='#ae3ec9';
  /* le programme en blocs, coin (x, y), taille tl ; ts = instants [si, alors, 5 €, sinon, 8 €] ; lu = [lueur du si/alors, lueur du sinon] */
  function prog(c,T,x,y,tl,ts,lu=[0,0]){ const h=tl*1.6, g=h+Math.max(tl*.45,30), /* corr-3b : 14 px entre les halos */ wS=tl*8.2, wA=tl*3.4, wP=tl*6.2, d=tl*1.5;
    const L=(on,xx,yy,w)=>{ if(!on) return; c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.roundRect(xx-8,yy-8,w+16,h+16,14); c.fill(); };
    L(lu[0],x,y,wS+wA+tl*.3); L(lu[0],x+d,y+g,wP); L(lu[1],x,y+2*g,wA); L(lu[1],x+d,y+3*g,wP);
    blocAD116P(c,T,ts[0],x,y,wS,`si âge < 12 ans`,OR,tl); blocAD116P(c,T,ts[1],x+wS+tl*.3,y,wA,`alors`,OR,tl);
    blocAD116P(c,T,ts[2],x+d,y+g,wP,`prix = 5 €`,BLC,tl); blocAD116P(c,T,ts[3],x,y+2*g,wA,`sinon`,OR,tl); blocAD116P(c,T,ts[4],x+d,y+3*g,wP,`prix = 8 €`,BLC,tl); }
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD116P(c,T,t,txt,x,y,taille,coul,o), li=(t,txt,y,coul=CR,taille=54)=>ligneAD116P(c,T,t,txt,-60,y,taille,coul,1180);
    const P0=[l1,l1,l1,l1,l1];
    if(T>=ap){ /* ce que tu as appris */
      li(mA('choisit'),`si … alors … sinon : le programme choisit`,200);
      li(mA('vraie'),`condition vraie → la 1re action`,340);
      li(mA("l'autre"),`sinon → l'autre action`,490,CRAIE.jaune);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : la famille */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      const fam=[[20,'#e0ac69',.44,'7 ans',n2('sept'),'5 €',p2('chacun')],[200,'#8d5524',.49,'10 ans',n2('dix'),'5 €',p2('chacun')],[390,'#f1c27d',.58,'adulte',n2('adulte'),'8 €',p2('huit')]];
      fam.forEach(([x,pe,s,lab,t,pri,tp])=>{ if(T<t) return; personnage(c,x,630,s,pe); et(t,lab,x,676,38,BLEU,{maxW:170}); if(rep&&T>=tp) et(tp,pri,x,278,36,VERT,{fond:'#fff'}); }); /* corr-3b : étiquettes sous les pieds, loin du cadre bas */
      if(!rep){ prog(c,T,-75,15,34,[q2,q2,q2,q2,q2]); if(T>=n2('tout')) et(n2('tout'),`en tout${NBSP}?`,360,250,48,ROSE,{lueur:1}); }
      else { if(T>=p2('dix-huit')) et(p2('dix-huit'),`5 € + 5 € + 8 € = 18 €`,200,55,44,ROSE,{lueur:1,fond:'#fff',maxW:600}); /* corr-3b : pile 18 €, A, C, prix espacée de 16 px */
        if(T>=p2('enfant')) et(p2('enfant'),`A : 5 € + 8 € + 8 € = 21 €`,200,142,36,ROUGE,{maxW:620}); if(T>=p2('monde')) et(p2('monde'),`C : 8 € + 8 € + 8 € = 24 €`,200,210,36,ROUGE,{maxW:620}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : Inès, 12 ans */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      prog(c,T,-75,20,40,[q1,q1,q1,q1,q1],[0,rep&&T>=p1('sinon')]);
      if(!rep){ personnage(c,400,710,.56,'#c68642'); et(n1('pile'),`Inès : 12 ans`,110,450,50,BLEU,{fond:'#fff'}); if(T>=n1('paie-t-elle')) et(n1('paie-t-elle'),`prix : ?`,110,570,52,ROSE,{lueur:1}); }
      else { et(p1('douze'),`12 < 12${NBSP}?`,60,430,52,BLEU,{fond:'#fff'}); if(T>=p1("n'est")) et(p1("n'est"),`non${NBSP}!`,320,430,52,ROUGE,{fond:'#fff'});
        if(T>=p1('huit')) et(p1('huit'),`sinon → 8 €`,200,535,54,ROSE,{lueur:1,fond:'#fff'});
        if(T>=p1('additionne')) et(p1('additionne'),[`B : 5 € + 8 € = 13 €,`,`mais un seul prix${NBSP}!`],200,645,40,ROUGE,{maxW:620}); }
    } else if(T>=l1){ /* le programme ; tester ; pour chaque personne */
      if(T<l2){ prog(c,T,60,120,46,[m1('douze'),m1('alors'),m1('cinq'),m1('Sinon'),m1('huit')]); et(m1('programme'),`son programme`,530,50,46,BLEU); }
      else if(T<l3){ prog(c,T,40,26,42,P0, /* corr-3b : lueur du haut loin du cadre */[T>=m2('cinq'),T>=m2('sinon')]);
        const L1=T>=m2('cinq')?`Léo, 9 ans : 9 < 12 → 5 €`:T>=m2('douze')?`Léo, 9 ans : 9 < 12`:`Léo, 9 ans`, L2=T>=m2('huit')?`son papa, 40 ans : sinon → 8 €`:`son papa, 40 ans`;
        li(m2('ans'),L1,470,CR,54); li(m2('quarante'),L2,600,CRAIE.jaune,54); }
      else { c.fillStyle=VI; c.globalAlpha=Math.min(1,(T-m3('chaque'))/.3); if(T>=m3('chaque')){ c.beginPath(); c.roundRect(-40,20,800,80,14); c.fill(); c.fillRect(-40,20,34,500); c.beginPath(); c.roundRect(-40,500,330,44,10); c.fill(); }
        c.globalAlpha=1; if(T>=m3('chaque')){ c.fillStyle='#fff'; c.font='800 46px "Segoe UI"'; c.textAlign='left'; c.textBaseline='middle'; c.fillText('pour chaque personne de la file',-10,62); }
        prog(c,T,20,120,42,P0);
        if(T>=m3('file')) for(let k=0;k<4;k++) personnage(c,760+k*105,710,.5+(k%2)*.07,['#e0ac69','#8d5524','#f1c27d','#c68642','#e0ac69'][k]); } /* corr-3 (20/12) : file décalée à gauche, le bras de la 4e personne ne touche plus le cadre droit */
    } else { /* l'accroche : le hall du cinéma */
      c.fillStyle='#5c0a0a'; c.fillRect(-120,0,1300,720); c.fillStyle='#343a40'; c.fillRect(-120,600,1300,120);
      [['#ffd43b',420],['#74c0fc',560],['#69db7c',700]].forEach(([co,x])=>{ c.fillStyle='#212529'; c.fillRect(x-58,80,116,170); c.fillStyle=co; c.fillRect(x-50,88,100,154); });
      machineAD116P(c,930,640,1); persoAD116P(c,250,720,.95,{peau:'#8d5524',cheveux:'#212529',coupe:'long',haut:'#c2255c',bas:'#212529',mains:[[-74,-250],[150,-330]]});
      et(m0('Mathilde'),'Mathilde',195,60,50,BLEU); /* corr-3b : loin de l'affiche jaune */ et(m0('cinéma'),'directrice de cinéma',560,330,40,VERT,{maxW:420});
      if(T>=m0('billets')) et(m0('billets'),'la machine à billets',930,170,34,'#343a40',{maxW:300});
      if(T>=m0('change')) et(m0('change'),`selon l'âge, le prix change`,565,660,40,ROSE,{maxW:470}); /* corr-3b : entre les jambes de Mathilde et la machine */
    }
    tab.maj();
  }
  /* un personnage simple pour la file et la famille */
  function personnage(c,x,y,s,peau){ persoAD116P(c,x,y,s,{peau,cheveux:'#3b2314',haut:['#1c7ed6','#2b8a3e','#e8590c','#7048e8'][Math.round(x)%4],bas:'#495057'}); }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Inès a 12 ans pile.`,[n1('Inès'),n1('a'),n1('douze'),n1('ans'),n1('pile')]),phraseE(`Combien paie‑t‑elle${NBSP}?`,[n1('Combien'),n1('paie-t-elle')])],
      [`5${NBSP}€`,`13${NBSP}€`,`8${NBSP}€`],
      [phraseE(`12 n'est pas plus petit que 12,`,[p1('douze',2),p1("n'est"),p1('pas'),p1('plus'),p1('petit'),p1('que'),p1('douze',3)]),phraseE(`c'est le sinon${NBSP}: 8${NBSP}€.`,[p1("c'est"),p1('le'),p1('huit')])]),
    question('05-question','05b-reponse','B',[phraseE(`Une famille arrive${NBSP}:`,[n2('Une'),n2('famille'),n2('arrive')]),phraseE(`2 enfants de 7 ans et de 10 ans, et un adulte.`,[n2('deux'),n2('enfants'),n2('de'),n2('sept'),n2('ans'),n2('et'),n2('de',2),n2('dix'),n2('ans',2),n2('et',2),n2('un'),n2('adulte')]),
       phraseE(`Combien paie‑t‑elle en${NBSP}tout${NBSP}?`,[n2('Combien'),n2('paie-t-elle'),n2('en')])],
      [`21${NBSP}€`,`18${NBSP}€`,`24${NBSP}€`],
      [phraseE(`Enfants${NBSP}: 5${NBSP}€ chacun, adulte${NBSP}: 8${NBSP}€.`,[p2('cinq'),p2('chacun'),p2('huit')]),phraseE(`5${NBSP}€ + 5${NBSP}€ + 8${NBSP}€ = 18${NBSP}€`,[p2('cinq',2),p2('plus'),p2('cinq',3),p2('plus',2),p2('huit',2),p2('dix-huit'),p2('dix-huit')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Si…<br>alors…<br>sinon');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La machine de la directrice de cinéma",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
