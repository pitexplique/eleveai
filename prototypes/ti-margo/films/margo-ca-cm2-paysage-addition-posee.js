/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 42 : « Le stade de l'agent d'entretien » (micro calcul_addition_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-addition-posee-paysage.json.
   24 865 + 13 752 = 38 617, posée, retenues en orange.
   Q1 : 6 480 + 2 750 ? A 8 130 (retenues oubliées), B 3 730 (soustraction), C 9 230 → C. Q2 : 3 540 + 285 + 1 060 ? A 4 885, B 4 785 (retenue oubliée), C 7 450 (285 mal aligné) → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA42P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA42P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA42P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA42P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA42P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA42P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA42P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA42P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieCA42P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteCA42P(c,txt,0,0,taille,'','',false); texteCA42P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA42P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,coulCoiffe='#1864ab',gants=null,salopette=0,apres=null,mains=[[-74,-250],[74,-250]]}={}){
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
function poseeCA42P(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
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
/* Une SUITE de calculs au même endroit : chacun remplace le précédent à son premier instant ; liste = [parts, …] (parts comme pour ligneCA42P) */
function suiteCA42P(c,T,liste,x,y,taille,o){ let k=-1; liste.forEach((p,i)=>{ if(T>=p[0][0]) k=i; }); if(k>=0) ligneCA42P(c,T,liste[k],x,y,taille,o); }
/* Un SIÈGE de tribune vu de face : (x, yBas) = le milieu du bas, w = la largeur ; eclat (0 → 1) = il brille, tout propre */
function siegeCA42P(c,x,yBas,w,coul,eclat=0){ c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=Math.max(2,w*.05); c.fillStyle=coul; c.beginPath(); c.roundRect(x-w*.42,yBas-w*.98,w*.84,w*.66,w*.16); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.47,yBas-w*.36,w*.94,w*.24,w*.1); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(x-w*.07,yBas-w*.12,w*.14,w*.12);
  if(eclat>0){ c.save(); c.globalAlpha=eclat; c.strokeStyle='#fff'; c.lineWidth=Math.max(2.5,w*.06); c.lineCap='round'; const X=x+w*.18,Y=yBas-w*.74,q=w*.15; c.beginPath(); c.moveTo(X-q,Y); c.lineTo(X+q,Y); c.moveTo(X,Y-q); c.lineTo(X,Y+q); c.stroke(); c.restore(); } }
/* Les TRIBUNES : n rangs de sièges en gradins, de x0 à x1, le rang du bas posé à yBas ; propre(i, j) = l'éclat d'un siège */
function tribuneCA42P(c,x0,x1,yBas,n,w,propre=()=>0){ const pas=w*1.22, h=w*1.2, N=Math.ceil((x1-x0)/pas); for(let j=n-1;j>=0;j--){ const yb=yBas-j*h; c.fillStyle=j%2?'#ced4da':'#dee2e6'; c.fillRect(x0,yb-h*.12,x1-x0,h*.5); c.fillStyle='#adb5bd'; c.fillRect(x0,yb+h*.04,x1-x0,5); for(let i=0;i<N;i++){ const x=x0+pas*(i+.5); if(x+w*.45<x1) siegeCA42P(c,x,yb,w,j%3===0?'#1c7ed6':j%3===1?'#e03131':'#f08c00',propre(i,j)); } } }
/* Le JET D'EAU, du bout de la lance (x0, y0) au siège (x1, y1), avec les gouttes qui rebondissent */
function jetCA42P(c,x0,y0,x1,y1,T){ c.save(); c.lineCap='round'; const mx=(x0+x1)/2, my=Math.min(y0,y1)-34; for(const [lw,co] of [[26,'rgba(116,192,252,.45)'],[14,'rgba(165,216,255,.8)'],[6,'#fff']]){ c.strokeStyle=co; c.lineWidth=lw; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(mx,my,x1,y1); c.stroke(); }
  for(let k=0;k<16;k++){ const u=(T*.9+k*.137)%1, a=-Math.PI*(.12+.8*((k*.618)%1)), d=26+u*92; c.fillStyle=`rgba(116,192,252,${.95*(1-u)})`; c.beginPath(); c.arc(x1+Math.cos(a)*d,y1+Math.sin(a)*d+u*u*70,8-3*u,0,7); c.fill(); } c.restore(); }
/* GASPARD, agent d'entretien : combinaison bleue, gants, bottes, casquette ; il tient la lance, dont le tuyau part derrière lui ; renvoie le bout de la lance */
function gaspardCA42P(c,x,yBas,s,T){ const b=Math.sin(T*1.4)*8, P=(u,v)=>[x+u*s,yBas+v*s]; c.save(); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#e67700'; c.lineWidth=13*s; c.beginPath(); c.moveTo(...P(52,-236)); c.bezierCurveTo(...P(-40,-150),...P(-170,-60),...P(-260,-14)); c.stroke();
  persoCA42P(c,x,yBas,s,{peau:'#8d5a35',haut:'#228be6',bas:'#1864ab',bottes:1,chauss:'#ffd43b',cheveux:'#1c1410',coiffe:'casquette',coulCoiffe:'#e03131',gants:'#ff922b',mains:[[58,-240],[112,-272+b*.5]],apres:k=>{ k.fillStyle='#e9ff70'; k.fillRect(-61,-296,122,15); } });
  c.strokeStyle='#343a40'; c.lineWidth=12*s; c.beginPath(); c.moveTo(...P(48,-234)); c.lineTo(...P(206,-318+b)); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=15*s; c.beginPath(); c.moveTo(...P(196,-313+b)); c.lineTo(...P(216,-323+b)); c.stroke(); c.fillStyle='#ff922b'; for(const q of [P(58,-240),P(112,-269+b*.5)]){ c.beginPath(); c.arc(...q,20*s,0,7); c.fill(); } c.restore(); return P(224,-327+b); }
/* Une CUVE d'eau transparente : (x, yBas), w, h ; niv = le niveau (0 → 1) ; txt = son étiquette */
function cuveCA42P(c,x,yBas,w,h,niv,txt,T,titre){ c.save(); c.fillStyle='rgba(233,236,239,.16)'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.fill(); c.clip(); const y=yBas-h*niv; c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(x-w/2,yBas+5); for(let k=0;k<=12;k++) c.lineTo(x-w/2+w*k/12,y+Math.sin(T*2+k*.9)*4); c.lineTo(x+w/2,yBas+5); c.closePath(); c.fill(); c.restore(); c.strokeStyle='#e9ecef'; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-w*.2,yBas-h-18,w*.4,16,5); c.fill();
  if(titre) ecrire(c,titre,x,yBas-h-48,42,'#ffd43b'); if(txt){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.45,yBas-h*.62,w*.9,62,10); c.fill(); c.stroke(); ecrire(c,txt,x,yBas-h*.62+33,42,'#1864ab'); } }

FILMS['addition-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.655, '01-poser':14.375, '02-retenues':12.26, '03-fin':8.51, '04-question':21.48, '04b-reponse':21.335, '05-question':23.73, '05b-reponse':22.545, '06-appris':9.615, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['addition-posee'];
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
  const finTitre=m0('Gaspard')-.08, nb=s=>s.replace(/ /g,NBSP), RT='#e8590c';
  /* 24 865 + 13 752, la même posée du début à la fin de la leçon */
  const tQ=m2('Six'), pose1=(c,T)=>poseeCA42P(c,T,474,224,['24865','13752'],{t:122,tNb:[m1('vingt-quatre'),m1('treize')],res:'38617',tRes:{u:m2('sept'),d:m2('un'),c:m2('six',2),m:m3('huit'),dm:m3('trois',2)},ret:[['c',m2('un',2)],['m',m2('un',4)]],
    lum:[[m1('unités'),m1('dizaines')-.1,'u'],[m1('dizaines'),l2,'d'],[m2('Cinq'),tQ-.1,'u'],[tQ,m2('Huit')-.1,'d'],[m2('Huit'),l3,'c'],[m3('Quatre'),m3('Deux')-.1,'m'],[m3('Deux'),m3('Trente-huit')-.1,'dm']]});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA42P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA42P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const G=(t,n,txt,y)=>{ if(T>=t){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-40,y,44,0,7); c.fill(); ecrire(c,n,-40,y+3,56,'#1f3b2c'); } craieCA42P(c,T,t,txt,30,y,62,CRAIE.blanc,1100); };
      G(mA("j'aligne"),'1','j’aligne les unités',110); G(mA('commence')-.2,'2','je commence par la droite',235); G(mA("n'oublie")-.15,'3','je n’oublie pas les retenues',360);
      li([[ap+.1,nb('24 865 + 13 752')],[ap+.1,' = '],[ap+.1,nb('38 617'),VERT]],528,560,92,{lueur:1,maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : trois jours d'eau ; réponse : 4 885 L */
      ardoise(c);
      if(T<r2){ const tt=[n2('trois',2),n2('deux'),n2('mille',2)], q=['3 540 L','285 L','1 060 L'], tc=n2('Combien'); for(let k=0;k<3;k++) cuveCA42P(c,XG+(k-1)*196,500,178,340,T>=tt[k]-.15?[.885,.071,.265][k]*Math.min(1,(T-tt[k]+.15)/.7):0,T>=tt[k]?nb(q[k]):null,T,T>=n2('trois')?nb(`jour ${k+1}`):null);
        li([[tt[0],nb('3 540')],[tt[1],nb(' + 285')],[tt[2],nb(' + 1 060')],[tc,' = ?',ROSE]],XG,618,62,{maxW:556,lueur:T>=tc?1:0}); }
      else { const t5=p2('Cinq'), t4=p2('Quatre'), tc=p2('Cinq',2), tm=p2('Trois'), tf=p2('Quatre',3), tB=P2('B'), tC=P2('C');
        poseeCA42P(c,T,312,143,['3540','285','1060'],{t:76,res:'4885',tRes:{u:t5,d:p2('huit',2),c:p2('huit',3),m:p2('quatre',2)},ret:[['c',p2('un')]],lum:[[t5,t4-.1,'u'],[t4,tc-.1,'d'],[tc,tm-.1,'c'],[tm,tf-.1,'m']]});
        suiteCA42P(c,T,[[[t5,'5 unités']],[[t4,'4 + 8'],[p2('six'),' + 6'],[p2('dix-huit'),' = 18']],[[tc,'5 + 2'],[p2('zéro'),' + 0'],[p2('un',2),' + 1',RT],[p2('huit',3),' = 8']],[[tm,'3'],[p2('un',3),' + 1'],[p2('quatre',2),' = 4']],[[tf,nb('4 885 L'),VERT]]],XG,514,56,{lueur:T>=tf&&T<tB?1:0});
        et(tB,nb('✗ B : retenue oubliée'),XG,611,40,ROUGE,{maxW:590}); et(tC,nb('✗ C : 285 mal aligné'),XG,682,40,ROUGE,{maxW:590}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : tribunes et couloirs ; réponse : 9 230 m² */
      const tc=n1('Combien');
      if(T<tc){ c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); tribuneCA42P(c,-120,700,395,4,58,(i,j)=>i<5?.5+.5*Math.sin(T*2+i*2+j):0); c.fillStyle='#ced4da'; c.fillRect(-120,412,1300,310); c.fillStyle='#868e96'; c.fillRect(-120,412,1300,8);
        c.fillStyle='#495057'; c.beginPath(); c.roundRect(120,518,330,172,14); c.fill(); for(let k=0;k<4;k++){ c.fillStyle=k%2?'#adb5bd':'#f1f3f5'; c.beginPath(); c.moveTo(285-165+k*82,690); c.lineTo(285-165+(k+1)*82,690); c.lineTo(285-58+(k+1)*29,582); c.lineTo(285-58+k*29,582); c.closePath(); c.fill(); } c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(252,536,66,14,7); c.fill(); 
        gaspardCA42P(c,-20,706,.5,T); et(n1('six'),nb('tribunes : 6 480 m²'),XG,60,54,BLEU); if(T>=n1('deux')) et(n1('deux'),nb('couloirs : 2 750 m²'),285,467,44,ORANGE,{maxW:400}); tab.maj(); return; }
      ardoise(c);
      if(T<r1){ et(tc,nb('tribunes : 6 480 m²'),XG,56,48,BLEU); et(tc,nb('couloirs : 2 750 m²'),XG,140,48,ORANGE); const o=poseeCA42P(c,T,350,352,['6480','2750'],{t:88}); ecrire(c,'?',XG+25,o.yRes,96*Math.min(1.15,zoom(T,tc,.5)),'#ff8787'); for(let k=0;k<6;k++) siegeCA42P(c,-60+k*106,704,80,['#1c7ed6','#e03131','#f08c00'][k%3],.5+.5*Math.sin(T*2+k)); }
      else { const t0=p1('Zéro'), t8=p1('Huit'), t4=p1('Quatre'), t6=p1('Six'), tf=p1('Neuf',2), tA=P1('A'), tB=P1('B');
        poseeCA42P(c,T,350,172,['6480','2750'],{t:92,res:'9230',tRes:{u:t0,d:p1('trois'),c:p1('deux'),m:p1('neuf')},ret:[['c',p1('un')],['m',p1('un',3)]],lum:[[t0,t8-.1,'u'],[t8,t4-.1,'d'],[t4,t6-.1,'c'],[t6,tf-.1,'m']]});
        suiteCA42P(c,T,[[[t0,'0 unité']],[[t8,'8'],[p1('cinq'),' + 5'],[p1('treize'),' = 13']],[[t4,'4'],[p1('sept'),' + 7'],[p1('un',2),' + 1',RT],[p1('douze'),' = 12']],[[t6,'6'],[p1('deux',2),' + 2'],[p1('un',4),' + 1',RT],[p1('neuf'),' = 9']],[[tf,nb('9 230 m²'),VERT]]],XG,506,60,{lueur:T>=tf&&T<tA?1:0});
        et(tA,nb('✗ A : retenues oubliées'),XG,606,42,ROUGE,{maxW:590}); et(tB,nb('✗ B : 6 480 − 2 750'),XG,680,42,ROUGE,{maxW:590}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 : la même posée, les calculs à droite */
      ardoise(c); pose1(c,T);
      if(T<l2){ et(l1+.1,nb('samedi :'),860,56,54,BLEU); et(m1('vingt-quatre'),nb('24 865 sièges'),860,162,66,BLEU,{maxW:580}); et(m1('Dimanche'),nb('dimanche :'),860,286,54,ORANGE); et(m1('treize'),nb('13 752 sièges'),860,392,66,ORANGE,{maxW:580});
        if(T<m1('dizaines')) et(m1('unités'),['les unités','sous les unités'],860,560,58,NOIR); else et(m1('dizaines'),['les dizaines','sous les dizaines'],860,560,58,NOIR); }
      else { li([[m2('Cinq'),'5'],[m2('deux'),' + 2'],[m2('sept'),' = 7']],860,90,78); li([[tQ,'6'],[m2('cinq',2),' + 5'],[m2('onze'),' = 11']],860,222,78); li([[m2('Huit'),'8'],[m2('sept',2),' + 7'],[m2('un',3),' + 1',RT],[m2('seize'),' = 16']],860,354,78);
        if(T<l3){ const t=T>=m2('un',4)-.6?m2('un',4)-.45:m2('un',2)-.45; et(t,nb('je retiens 1'),860,500,66,RT); }
        else { li([[m3('Quatre'),'4'],[m3('trois'),' + 3'],[m3('un'),' + 1',RT],[m3('huit'),' = 8']],860,486,78); li([[m3('Deux'),'2'],[m3('un',2),' + 1'],[m3('trois',2),' = 3']],860,618,78); if(T>=m3('Trente-huit')) li([[m3('Trente-huit'),nb('38 617 sièges'),VERT]],250,648,58,{lueur:1,maxW:590}); } }
      tab.maj(); return; }

    /* l'accroche : le stade vide, le matin ; Gaspard lave les sièges au jet */
    c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffe066'; c.beginPath(); c.arc(1060,70,48,0,7); c.fill(); for(const x of [-60,1120]){ c.fillStyle='#868e96'; c.fillRect(x-7,60,14,200); c.fillStyle='#495057'; c.fillRect(x-44,26,88,44); c.fillStyle='#fff9db'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x-28+(k%3)*28,38+Math.floor(k/3)*20,8,0,7); c.fill(); } }
    { const a=.5+.5*Math.sin(T*.55); tribuneCA42P(c,-120,1180,560,5,76,(i,j)=>i>=4&&i<6+a*5?.45+.55*Math.abs(Math.sin(T*2+i*2+j)):0); c.fillStyle='#ced4da'; c.fillRect(-120,580,1300,142); c.fillStyle='#868e96'; c.fillRect(-120,580,1300,8); const [x,y]=gaspardCA42P(c,215,708,1.02,T); jetCA42P(c,x,y,690+a*170,330+a*30,T); }
    et(m0('Gaspard'),'Gaspard',160,58,58,BLEU); et(m0('agent'),"agent d'entretien",650,58,58,VERT); if(T>=m0('lave')) et(m0('lave'),'il lave les tribunes',700,655,60,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph(`Combien en tout${NBSP}?`,n1('Combien'),n1('en'),n1('tout'))],['8 130','3 730','9 230'].map(nb),[ph(nb('6 480 + 2 750')+' =',p1('Neuf',2)),ph(nb('9 230 m²'),p1('mille'))]),
    question('05-question','05b-reponse','A',[ph('Combien de litres',n2('Combien'),n2('en',2)),ph(`en tout${NBSP}?`,n2('en',2),n2('tout'))],['4 885','4 785','7 450'].map(nb),[ph('unités sous unités',p2('unités')),ph(nb('4 885 litres'),p2('Quatre',3))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'24&nbsp;865<br>+ 13&nbsp;752<br>Pose-la&nbsp;!');
  return { clips,FIN,titre:"Le stade de l'agent d'entretien",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
