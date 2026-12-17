/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 45 : « Le papier peint de la décoratrice » (micro calcul_decimal_soustraction), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-soustraire-decimaux-paysage.json.
   8,7 − 3,25 = 5,45, posée : virgule sous virgule, zéro ajouté en rouge, rang cassé barré ; vérifiée par 5,45 + 3,25 = 8,70.
   Q1 : 10 − 3,65 ? A 7,45 (rangs cassés, pas diminués), B 7,65 (65 recopié), C 6,35 → C. Q2 : 6,4 − 2,85 ? A 4,45 (colonnes à l'envers), B 3,55, C 3,65 (dixième cassé, pas enlevé) → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA45P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA45P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA45P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA45P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA45P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA45P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA45P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA45P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieCA45P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteCA45P(c,txt,0,0,taille,'','',false); texteCA45P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA45P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,coulCoiffe='#1864ab',gants=null,salopette=0,apres=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle='#ff7a00'; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle='#e9ff70'; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(salopette){ c.fillStyle=bas; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-60,-232,120,58,10); c.fill(); c.beginPath(); c.roundRect(-38,-318,76,100,8); c.fill(); c.stroke(); c.strokeStyle=bas; c.lineWidth=13; c.beginPath(); c.moveTo(-34,-312); c.lineTo(-40,-378); c.moveTo(34,-312); c.lineTo(40,-378); c.stroke(); c.fillStyle='#ffd43b'; for(const a of [-31,31]){ c.beginPath(); c.arc(a,-306,6,0,7); c.fill(); } c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-20,-278,40,34,5); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle=coulCoiffe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(-46,-464); c.quadraticCurveTo(-44,-508,0,-508); c.quadraticCurveTo(44,-508,46,-464); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(14,-464,48,10,0,0,7); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(apres) apres(c); c.restore(); }
/* L'OPÉRATION POSÉE du CM2 (épisodes 42 à 45, même dessin) : + ou −, deux ou trois nombres, entiers (jusqu'aux dizaines de mille) ou décimaux (dixièmes, centièmes).
   (x, y) = le milieu de la colonne des UNITÉS, sur la première ligne ; t = la hauteur des chiffres ; une colonne = 0,8 t, une ligne = 1,15 t.
   nombres = ['24865', '13752'] ou ['12,6', '3,45', '5'] ; tNb = l'instant de chaque nombre ; res, tRes = {u: instant, d: …} : le résultat, chiffre par chiffre ; tV = l'instant de sa virgule (rouge) ;
   zeros = [[ligne, rang, instant], …] : un zéro ajouté, en rouge (avec la virgule si le nombre est entier) ; ret = [[rang, instant], …] : un « 1 » orange au-dessus du rang ;
   cas = [[rang, instant, 'nouveau'], …] : le chiffre du haut est barré, le nouveau au-dessus ('' : barré seulement) ; lum = [[t0, t1, rang], …] : la colonne s'éclaire ; tAl = [t0, t1] : la colonne de la virgule s'éclaire.
   Place : 1,75 t au-dessus de y (en-têtes DM M C D U 1/10 1/100). Renvoie { X, yL, yRes }. */
function poseeCA45P(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
  const PL={dm:-4,m:-3,c:-2,d:-1,u:0,di:1.28,ce:2.28}, EN=['u','d','c','m','dm'], DE=['di','ce'], COL={dm:'#8ce99a',m:CRAIE.r3,c:CRAIE.r2,d:CRAIE.r1,u:CRAIE.r0,di:'#63e6be',ce:'#e599f7'}, ROUGE='#ff6b6b';
  const w=t*.8, pas=t*1.15, X={}; for(const r in PL) X[r]=x+PL[r]*w;
  const rangs=s=>{ const [e,d='']=String(s).split(','), R={}; [...e].reverse().forEach((k,i)=>R[EN[i]]=k); [...d].forEach((k,i)=>R[DE[i]]=k); return R; };
  const N=nombres.map(rangs), R=res?rangs(res):{}, yL=N.map((_,i)=>y+i*pas), n=N.length, yT=yL[n-1]+t*.62, yRes=yT+t*.68;
  const pris=new Set(['u']); [...N,R].forEach(o=>Object.keys(o).forEach(r=>pris.add(r))); zeros.forEach(z=>pris.add(z[1])); const cols=Object.keys(PL).filter(r=>pris.has(r)), dec=cols.includes('di');
  const bande=(xc,l,a)=>{ c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.roundRect(xc-l/2,y-t*1.72,l,yRes+t*.56-y+t*1.72,14); c.fill(); };
  for(const [a,b,r] of lum) if(T>=a&&T<b) bande(X[r],w*.96,.24); if(tAl&&dec&&T>=tAl[0]&&T<tAl[1]) bande(x+w*.64,w*.36,.4);
  for(const r of cols) if(r in {di:1,ce:1}){ const k=t*.3, X0=X[r]; ecrire(c,'1',X0,y-t*1.5,k,COL[r]); ecrire(c,r==='di'?'10':'100',X0,y-t*1.13,k,COL[r]); c.strokeStyle=COL[r]; c.lineWidth=Math.max(3,t*.03); c.beginPath(); c.moveTo(X0-k*.85,y-t*1.32); c.lineTo(X0+k*.85,y-t*1.32); c.stroke(); } else ecrire(c,r.toUpperCase(),X[r],y-t*1.32,t*.42,COL[r]);
  const virg=(yy,coul,k=1)=>ecrire(c,',',x+w*.64,yy+t*.02,t*k,coul);
  N.forEach((o,i)=>{ const a=tNb[i]||0; if(T<a) return; const k=tNb[i]?Math.min(1.08,zoom(T,a,.35)):1; for(const r in o) ecrire(c,o[r],X[r],yL[i],t*k,CRAIE.blanc); if('di' in o) virg(yL[i],CRAIE.blanc,k); });
  for(const [l,r,a] of zeros) if(T>=a){ const k=Math.min(1.25,zoom(T,a,.4)); ecrire(c,'0',X[r],yL[l],t*k,ROUGE); if(r==='di'&&!('di' in N[l])) virg(yL[l],ROUGE,k); }
  const haut={}; for(const k of cas) if(T>=k[1]) haut[k[0]]=k;
  for(const r in haut){ const [,a,v]=haut[r]; c.strokeStyle='#ff8787'; c.lineWidth=Math.max(5,t*.07); c.lineCap='round'; c.beginPath(); c.moveTo(X[r]-t*.27,y+t*.32); c.lineTo(X[r]+t*.27,y-t*.32); c.stroke(); if(v) ecrire(c,v,X[r],y-t*.73,t*(v.length>1?.5:.56)*Math.min(1.25,zoom(T,a,.4)),CRAIE.ret); }
  for(const [r,a] of ret) if(T>=a) ecrire(c,'1',X[r],y-t*.73,t*.56*Math.min(1.25,zoom(T,a,.4)),CRAIE.ret);
  if(T>=(tNb[n-1]||0)){ const xG=X[cols[0]]-w*1.05; ecrire(c,signe,xG,yL[n-1],t*.9,CRAIE.jaune); c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,t*.055); c.lineCap='round'; c.beginPath(); c.moveTo(xG-w*.42,yT); c.lineTo(X[cols[cols.length-1]]+w*.5,yT); c.stroke(); }
  for(const r in R) if(tRes[r]!=null&&T>=tRes[r]) ecrire(c,R[r],X[r],yRes,t*Math.min(1.25,zoom(T,tRes[r],.4)),CRAIE.ok);
  if('di' in R&&tV!=null&&T>=tV) virg(yRes,ROUGE,Math.min(1.25,zoom(T,tV,.4)));
  return { X,yL,yRes }; }
/* Une SUITE de calculs au même endroit : chacun remplace le précédent à son premier instant ; liste = [parts, …] (parts comme pour ligneCA45P) */
function suiteCA45P(c,T,liste,x,y,taille,o){ let k=-1; liste.forEach((p,i)=>{ if(T>=p[0][0]) k=i; }); if(k>=0) ligneCA45P(c,T,liste[k],x,y,taille,o); }
/* Un morceau de PAPIER PEINT à feuilles vertes (ou de tissu à pois : tissu = 1) : (x, y) = en haut à gauche, w × h ; x0 = l'origine du motif */
function papierCA45P(c,x,y,w,h,tissu=0,x0=x){ if(w<=0||h<=0) return; c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle=tissu?'#fcc2d7':'#f4fce3'; c.fillRect(x,y,w,h); const p=58;
  for(let i=Math.floor((x-x0)/p)-1;i*p<x-x0+w+p;i++) for(let j=0;j*p<h+p;j++){ const a=x0+i*p+(j%2?p/2:0)+p*.5, b=y+j*p+p*.45; if(tissu){ c.fillStyle=(i+j)%2?'#ae3ec9':'#e64980'; c.beginPath(); c.arc(a,b,10,0,7); c.fill(); continue; } c.save(); c.translate(a,b); c.rotate((i+j)%2?.7:-.7); c.fillStyle=(i+j)%2?'#2f9e44':'#66a80f'; c.beginPath(); c.moveTo(0,22); c.quadraticCurveTo(-18,0,0,-24); c.quadraticCurveTo(18,0,0,22); c.fill(); c.strokeStyle='#d8f5a2'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,20); c.lineTo(0,-16); c.stroke(); c.restore(); }
  c.restore(); c.strokeStyle=tissu?'#a61e4d':'#5c940d'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* Des CISEAUX ouverts, la pointe vers le haut : (x, y) = la vis, s ; o = l'ouverture */
function ciseauxCA45P(c,x,y,s,o){ c.save(); c.translate(x,y); c.scale(s,s); for(const g of [-1,1]){ c.save(); c.rotate(g*o); c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-8,6); c.lineTo(g*3,-84); c.lineTo(9,6); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e8590c'; c.lineWidth=9; c.beginPath(); c.moveTo(0,4); c.lineTo(-g*8,20); c.stroke(); c.lineWidth=11; c.beginPath(); c.ellipse(-g*14,44,17,25,g*.3,0,7); c.stroke(); c.restore(); } c.fillStyle='#212529'; c.beginPath(); c.arc(0,2,5,0,7); c.fill(); c.restore(); }
/* Une flèche à deux pointes (une longueur) de x1 à x2 */
function coteCA45P(c,x1,x2,y,coul){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=7; c.beginPath(); c.moveTo(x1+16,y); c.lineTo(x2-16,y); c.stroke(); for(const [x,g] of [[x1,1],[x2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+g*24,y-14); c.lineTo(x+g*24,y+14); c.fill(); } }
/* Une LONGUEUR qu'on coupe : le tout de (x, y) à x + L, haut de h ; part = la fraction coupée (à droite) ; u (0 → 1) = la coupe, puis le morceau descend de dy */
function coupeCA45P(c,T,x,y,L,h,part,u,dy){ const r=L*(1-part), k=Math.max(0,(u-.35)/.65); if(u<=0) papierCA45P(c,x,y,L,h); else { papierCA45P(c,x,y,r,h); papierCA45P(c,x+r,y+dy*k,L-r,h,0,x); } if(u>0&&u<.5) ciseauxCA45P(c,x+r,y+h+60-u*2*h,1,.12+.16*Math.abs(Math.sin(T*9))); }
/* Un RIDEAU à pois qui fait des plis : (x, y) = en haut à gauche, w × h ; et sa TRINGLE */
function rideauCA45P(c,x,y,w,h){ papierCA45P(c,x,y,w,h,1); const n=Math.max(3,Math.round(w/36)); for(let i=0;i<n;i++){ const a=x+w*i/n, g=c.createLinearGradient(a,0,a+w/n,0); g.addColorStop(0,'rgba(80,0,40,.32)'); g.addColorStop(.5,'rgba(255,255,255,.15)'); g.addColorStop(1,'rgba(80,0,40,.05)'); c.fillStyle=g; c.fillRect(a,y,w/n,h); } }
function tringleCA45P(c,x1,x2,y){ c.strokeStyle='#b07d48'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke(); c.fillStyle='#7f4f24'; for(const x of [x1,x2]){ c.beginPath(); c.arc(x,y,12,0,7); c.fill(); } }
/* SALOMÉ, décoratrice : salopette, et sa brosse à papier peint dans la main gauche de l'image */
function salomeCA45P(c,x,yBas,s,mains,brosse){ persoCA45P(c,x,yBas,s,{peau:'#c68642',haut:'#ffd43b',bas:'#1864ab',cheveux:'#2b1810',coupe:'chignon',chauss:'#f8f9fa',salopette:1,mains,apres:k=>{ if(!brosse) return; const [bx,by]=mains[0]; k.save(); k.translate(bx-12,by); k.fillStyle='#d9a066'; k.strokeStyle='#7f4f24'; k.lineWidth=3; k.beginPath(); k.roundRect(-12,-52,20,104,6); k.fill(); k.stroke(); k.fillStyle='#495057'; k.fillRect(-27,-49,16,98); k.restore(); k.fillStyle='#c68642'; k.beginPath(); k.arc(bx,by,17,0,7); k.fill(); } }); }

FILMS['soustraire-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.74, '01-aligner':14.49, '02-casser':15.2, '03-verifier':8.925, '04-question':20.55, '04b-reponse':25.76, '05-question':21.92, '05b-reponse':23.73, '06-appris':16.15, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['soustraire-decimaux'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XG=205;
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Salomé')-.08, RT='#e8590c', RZ='#e03131', nb=s=>s.replace(/ /g,NBSP);
  /* 8,7 − 3,25, la même posée du début à la fin de la leçon */
  const pose1=(c,T)=>poseeCA45P(c,T,140,245,['8,7','3,25'],{t:132,signe:'−',tNb:[m1('Je'),m1('Je')],zeros:[[0,'ce',m1('soixante-dix')]],res:'5,45',tRes:{ce:m2('cinq',3),di:m2('quatre'),u:m2('cinq',4)},tV:m2('Huit')-.3,cas:[['di',m2('casse'),''],['di',m2('dixième'),'6'],['ce',m2('dix')-.2,''],['ce',m2('dix'),'10']],
    tAl:[m1('virgule',3),m1('Huit',2)-.1],lum:[[m1('soixante-dix'),m2('casse')-.1,'ce'],[m2('casse')-.1,m2('dix')-.2,'di'],[m2('dix')-.2,m2('Six')-.1,'ce'],[m2('Six')-.1,m2('Huit')-.1,'di'],[m2('Huit')-.1,m2('Il')-.1,'u']]});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA45P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA45P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const G=(t,n,txt,y)=>{ if(T<t) return; if(n){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-40,y,42,0,7); c.fill(); ecrire(c,n,-40,y+3,54,'#1f3b2c'); } craieCA45P(c,T,t,txt,30,y,60,CRAIE.blanc,1100); };
      G(mA('virgule'),'1','la virgule sous la virgule',75); G(mA('zéros')-.4,'2','des zéros si besoin :',190); if(T>=mA('dix')) li([[mA('dix'),'10'],[mA('égale'),' = '],[mA('dix',2),'10'],[mA('zéro'),',0',RZ],[mA('zéro',2),'0',RZ]],850,190,64); G(mA('Si',2),'3','trop petit : je casse le rang d’à côté',305); G(mA('vérifie')-.2,'4','je vérifie par une addition',420);
      li([[ap+.1,'8,7 − 3,25'],[ap+.1,' = '],[ap+.1,'5,45',VERT]],528,595,96,{lueur:1,maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : le rideau ; réponse : 3,55 */
      ardoise(c); const tc=n2('Combien'), X=-85, L=580, part=2.85/6.4, xr=X+L*(1-part);
      if(T<r2){ const ta=n2('six'), tb=n2('coupe'), td=n2('deux'), u=T<tb?0:Math.min(1,(T-tb)/1.1), k=Math.max(0,(u-.35)/.65), w=L*part, y=145+85*k; if(T>=ta) coteCA45P(c,X,X+L,118,'#74c0fc'); et(ta,nb('6,4 m'),XG,58,58,BLEU);
        papierCA45P(c,X,145,u>0?L*(1-part):L,190,1); if(u>0){ if(k>.6){ rideauCA45P(c,xr+30,y,w-30,235); tringleCA45P(c,xr+28,xr+w,y-4); } else papierCA45P(c,xr,y,w,190,1,X); if(u<.5) ciseauxCA45P(c,xr,395-u*260,1,.12+.16*Math.abs(Math.sin(T*9))); }
        if(T>=td) et(td,nb('2,85 m'),xr+14+w/2,522,54,ORANGE); if(T>=tc){ et(tc,nb('? m'),X+L*(1-part)/2,400,60,ROSE); li([[tc,'6,4 − 2,85'],[tc,' = ?',ROSE]],XG,646,66,{lueur:1,maxW:580}); } }
      else { const t1=p2('casse'), tx=p2('dix'), t2=p2('casse',2), tz=p2('treize'), tu=p2('Cinq',4), tf=p2('Trois',2), tA=P2('A'), tC=P2('C');
        poseeCA45P(c,T,158,160,['6,4','2,85'],{t:90,signe:'−',res:'3,55',zeros:[[0,'ce',p2('quarante')]],tRes:{ce:p2('cinq',2),di:p2('cinq',3),u:p2('trois')},tV:tu-.3,cas:[['di',t1,''],['di',p2('dixième'),'3'],['ce',tx-.2,''],['ce',tx,'10'],['u',t2,''],['u',p2('unité'),'5'],['di',tz,'13']],tAl:[r2+.8,t1-.1],lum:[[t1-.1,tx-.2,'di'],[tx-.2,t2-.1,'ce'],[t2-.1,tz-.1,'u'],[tz-.1,tu-.1,'di'],[tu-.1,tf-.1,'u']]});
        suiteCA45P(c,T,[[[p2('Six'),'6,4'],[p2("c'est"),' = '],[p2('six',2),'6,4'],[p2('quarante'),'0',RZ]],[[t1,'je casse 1 dixième',RT]],[[tx,'10'],[p2('cinq'),' − 5'],[p2('cinq',2),' = 5']],[[t2,'je casse 1 unité',RT]],[[tz,'13'],[p2('huit'),' − 8'],[p2('cinq',3),' = 5']],[[tu,'5'],[p2('deux'),' − 2'],[p2('trois'),' = 3']],[[tf,nb('3,55 m'),VERT]]],XG,500,60,{lueur:T>=tf&&T<tA?1:0,maxW:580});
        et(tA,nb('✗ A : colonnes à l’envers'),XG,594,43,ROUGE,{maxW:590}); et(tC,nb('✗ C : dixième cassé, pas enlevé'),XG,676,43,ROUGE,{maxW:566}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : le rouleau neuf ; réponse : 6,35 */
      ardoise(c); const tc=n1('Combien'), X=-85, L=580, part=.365, xr=X+L*(1-part);
      if(T<r1){ const ta=n1('dix'), tb=n1('coupe'), td=n1('trois'), u=T<tb?0:Math.min(1,(T-tb)/1.1); if(T>=ta) coteCA45P(c,X,X+L,122,'#74c0fc'); et(ta,nb('10 m'),XG,60,62,BLEU); coupeCA45P(c,T,X,150,L,150,part,u,170);
        if(T>=td){ coteCA45P(c,xr,X+L,496,'#ffa94d'); et(td,nb('3,65 m'),xr+L*part/2,545,46,ORANGE); } if(T>=tc){ et(tc,nb('? m'),X+L*(1-part)/2,385,64,ROSE); li([[tc,'10 − 3,65'],[tc,' = ?',ROSE]],XG,650,60,{lueur:1,maxW:580}); } }
      else { const t1=p1('casse'), tx=p1('Dix',4), t9=p1('Neuf',3), tu=p1('Neuf',4), tf=p1('Six',3), tA=P1('A'), tB=P1('B');
        poseeCA45P(c,T,194,160,['10','3,65'],{t:90,signe:'−',res:'6,35',zeros:[[0,'di',p1('zéro')],[0,'ce',p1('zéro',2)]],tRes:{ce:p1('cinq',2),di:p1('trois'),u:p1('six',2)},tV:tu-.3,cas:[['d',t1,''],['u',t1,''],['di',t1,''],['ce',t1,''],['u',p1('neuf'),'9'],['di',p1('neuf',2),'9'],['ce',p1('dix',3),'10']],tAl:[p1('virgule'),t1-.1],lum:[[tx-.1,t9-.1,'ce'],[t9-.1,tu-.1,'di'],[tu-.1,tf-.1,'u']]});
        suiteCA45P(c,T,[[[p1('Dix'),'10'],[p1("c'est"),' = '],[p1('dix',2),'10'],[p1('zéro'),',0',RZ],[p1('zéro',2),'0',RZ]],[[t1,'je casse 1 unité',RT]],[[tx,'10'],[p1('cinq'),' − 5'],[p1('cinq',2),' = 5']],[[t9,'9'],[p1('six'),' − 6'],[p1('trois'),' = 3']],[[tu,'9'],[p1('trois',2),' − 3'],[p1('six',2),' = 6']],[[tf,nb('6,35 m'),VERT]]],XG,484,56,{lueur:T>=tf&&T<tA?1:0,maxW:580});
        et(tA,[nb('✗ A : rangs cassés,'),'mais pas diminués'],XG,590,36,ROUGE); et(tB,nb('✗ B : 65 recopié'),XG,682,38,ROUGE); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 */
      ardoise(c); const tj=m1('Je');
      if(T<tj-.15){ const ta=m1('huit'), tb=m1('coupe'), td=m1('trois'), X=-60, L=1170, part=3.25/8.7, u=T<tb?0:Math.min(1,(T-tb)/1.1), xr=X+L*(1-part); if(T>=ta) coteCA45P(c,X,X+L,145,'#74c0fc'); et(ta,nb('8,7 m'),X+L/2,70,76,BLEU); coupeCA45P(c,T,X,185,L,170,part,u,200); if(T>=td){ coteCA45P(c,xr,X+L,585,'#ffa94d'); et(td,nb('3,25 m'),xr+L*part/2,654,66,ORANGE); } if(u>=1) et(tb+1.1,nb('? m'),X+L*(1-part)/2,470,90,ROSE); tab.maj(); return; }
      pose1(c,T);
      if(T<l2){ et(tj,nb('8,7 m − 3,25 m'),810,90,74,BLEU,{maxW:640}); et(m1('virgule',3),'virgule sous virgule',810,230,66,ROUGE,{maxW:640}); if(T>=m1('Huit',2)) li([[m1('Huit',2),'8,7'],[m1("c'est"),' = '],[m1('huit',3),'8,7'],[m1('soixante-dix'),'0',RZ]],810,400,104,{lueur:T>=m1('soixante-dix')?1:0}); papierCA45P(c,510,570,374,100); papierCA45P(c,900,570,224,100,0,510); }
      else if(T<l3){ const t1=m2('casse'); if(T<t1) li([[m2('Zéro'),'0',RZ],[m2('moins'),' − '],[m2('cinq'),'5 ?']],810,300,130,{lueur:1}); else { et(t1,nb('je casse 1 dixième'),810,70,64,RT); li([[m2('dix'),'10 centièmes'],[m2('moins',2),' − '],[m2('cinq',2),'5'],[m2('cinq',3),' = 5']],810,190,64,{maxW:640}); li([[m2('Six'),'6'],[m2('deux'),' − 2'],[m2('quatre'),' = 4']],810,310,72); li([[m2('Huit'),'8'],[m2('trois'),' − 3'],[m2('cinq',4),' = 5']],810,435,72); li([[m2('cinq',5),nb('5,45 m'),VERT]],810,590,100,{lueur:1}); } }
      else { const t5=m3('cinq'), t3=m3('trois'), t8=m3('huit'), X=510, L=600, r=L*5.45/8.7; et(l3+.1,'je vérifie :',810,75,68,ORANGE); if(T>=t5) papierCA45P(c,X,170,r,110); if(T>=t3) papierCA45P(c,X+r+(T<t8?16:0),170,L-r,110,0,X); if(T>=t8) coteCA45P(c,X,X+L,318,'#8ce99a'); li([[t5,'5,45'],[m3('plus'),' + '],[t3,'3,25']],810,418,96); li([[t8,nb('= 8,70 m'),VERT]],745,600,100,{lueur:1}); if(T>=m3('juste')-.1) coche(c,1050,595,.6); }
      tab.maj(); return; }

    /* l'accroche : la chambre en travaux ; les couleurs, le papier peint, les rideaux */
    c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,590); c.fillStyle='#d9a066'; c.fillRect(-120,590,1300,130); c.strokeStyle='#b07d48'; c.lineWidth=3; for(let y=620;y<720;y+=34){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
    { const tc=m0('choisit'), tp=m0('pose'), tr=m0('installe'), u=T<tp-.2?0:Math.min(1,(T-tp+.2)/1), v=T<tr-.1?0:Math.min(1,(T-tr+.1)/.7); papierCA45P(c,-118,0,118,582,0,-118); papierCA45P(c,0,0,118,582,0,-118); papierCA45P(c,118,0,118,582*u,0,-118); if(u>0&&u<1){ c.fillStyle='#d8f5a2'; c.strokeStyle='#5c940d'; c.lineWidth=4; c.beginPath(); c.roundRect(112,582*u-12,130,30,14); c.fill(); c.stroke(); } c.fillStyle='#fff'; c.fillRect(-120,578,1300,16);
      c.fillStyle='#a5d8ff'; c.fillRect(700,270,300,240); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(850,510,150,70,0,Math.PI,0); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(935,325,26,0,7); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=18; c.strokeRect(700,270,300,240); c.beginPath(); c.moveTo(850,270); c.lineTo(850,510); c.stroke(); if(v>0){ rideauCA45P(c,650,244,28+82*v,322); rideauCA45P(c,1050-28-82*v,244,28+82*v,322); } tringleCA45P(c,640,1060,238);
      c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(575,640); c.lineTo(665,640); c.lineTo(655,706); c.lineTo(585,706); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(620,640,45,10,0,0,7); c.fill(); c.stroke();
      const pose=T>=tp-.2&&T<tr-.1, br=-420+240*u+Math.sin(T*7)*10; salomeCA45P(c,T>=tr-.1?470:392,706,1.08,pose?[[-140,br],[74,-250]]:T>=tr-.1?[[-74,-250],[172,-330]]:[[-74,-250],[112,-300]],pose);
      if(T<tp-.2){ const X=392+112*1.08, Y=706-300*1.08; if(T>=tc-.2) for(let k=0;k<5;k++){ c.save(); c.translate(X,Y); c.rotate(-.5+k*.33); c.fillStyle=['#e03131','#ffa94d','#ffd43b','#66a80f','#1c7ed6'][k]; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.roundRect(-17,-118,34,104,6); c.fill(); c.stroke(); c.restore(); } c.fillStyle='#c68642'; c.beginPath(); c.arc(X,Y,18,0,7); c.fill(); } }
    et(m0('Salomé'),'Salomé',390,58,58,BLEU); et(m0('décoratrice'),'décoratrice',770,58,58,VERT); if(T>=m0('installe')) et(m0('installe'),'elle installe les rideaux',845,165,50,ORANGE); else if(T>=m0('pose')) et(m0('pose'),'elle pose le papier peint',805,165,50,ORANGE); else et(m0('choisit'),'elle choisit les couleurs',805,165,50,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Combien de mètres',n1('Combien')),ph(`reste-t-il${NBSP}?`,n1('reste-t-il'))],['7,45','7,65','6,35'],[ph('10 − 3,65 =',p1('Six',3)),ph(nb('6,35 mètres'),p1('trente-cinq'))]),
    question('05-question','05b-reponse','B',[ph('Combien de mètres',n2('Combien')),ph(`reste-t-il${NBSP}?`,n2('reste-t-il'))],['4,45','3,55','3,65'],[ph('6,4 − 2,85 =',p2('Trois',2)),ph(nb('3,55 mètres'),p2('cinquante-cinq'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.2,'8,7 − 3,25&nbsp;?<br>Virgule sous<br>la virgule&nbsp;!');
  return { clips,FIN,titre:"Le papier peint de la décoratrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
