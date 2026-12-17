/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 44 : « La balance du vétérinaire » (micro calcul_decimal_addition), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-ajouter-decimaux-paysage.json.
   3,75 + 1,8 = 5,55, posée : virgule sous virgule, zéro ajouté en rouge, 10 dixièmes = 1 unité.
   Q1 : 2,45 + 0,7 ? A 2,52 (mal aligné), B 3,15, C 2,115 (retenue oubliée) → B. Q2 : 12,6 + 3,45 + 5 ? A 21,05, B 16,1 (5 rangé dans les centièmes), C 20,05 (retenue oubliée) → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA44P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA44P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA44P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA44P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA44P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA44P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA44P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA44P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieCA44P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteCA44P(c,txt,0,0,taille,'','',false); texteCA44P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA44P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,coulCoiffe='#1864ab',gants=null,salopette=0,apres=null,mains=[[-74,-250],[74,-250]]}={}){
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
function poseeCA44P(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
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
/* Une SUITE de calculs au même endroit : chacun remplace le précédent à son premier instant ; liste = [parts, …] (parts comme pour ligneCA44P) */
function suiteCA44P(c,T,liste,x,y,taille,o){ let k=-1; liste.forEach((p,i)=>{ if(T>=p[0][0]) k=i; }); if(k>=0) ligneCA44P(c,T,liste[k],x,y,taille,o); }
/* Le chiot assis : (x, yBas) = sous ses pattes ; s l'échelle ; T fait remuer la queue doucement */
function chiotCA44P(c,x,yBas,s=1,T=0,z=1){ if(z<=0) return; s*=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const brun='#c08552', fonce='#7f4f24', clair='#f3d9b1';
  /* la queue */
  c.save(); c.translate(48,-40); c.rotate(-.6+.35*Math.sin(T*3)); c.strokeStyle=brun; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(30,-20,34,-56); c.stroke(); c.restore();
  /* le corps assis et les pattes */
  c.fillStyle=brun; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.ellipse(0,-58,58,62,0,0,7); c.fill(); c.stroke();
  c.fillStyle=clair; c.beginPath(); c.ellipse(-4,-50,30,40,0,0,7); c.fill();
  c.fillStyle=brun; for(const d of [-26,22]){ c.beginPath(); c.roundRect(d-12,-40,26,40,12); c.fill(); c.stroke(); }
  c.fillStyle=clair; for(const d of [-26,22]){ c.beginPath(); c.ellipse(d+1,-4,16,9,0,0,7); c.fill(); }
  /* la tête */
  c.save(); c.translate(0,-140); c.rotate(.06*Math.sin(T*1.3));
  c.fillStyle=fonce; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*44,6,18,38,d*.35,0,7); c.fill(); }
  c.fillStyle=brun; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.arc(0,0,46,0,7); c.fill(); c.stroke();
  c.fillStyle=clair; c.beginPath(); c.ellipse(0,20,26,20,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,10,9,7,0,0,7); c.fill();
  for(const d of [-1,1]){ c.beginPath(); c.arc(d*18,-10,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*18+2,-12,2.5,0,7); c.fill(); c.fillStyle='#212529'; }
  c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(4,34,8,10,0,0,Math.PI); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-7,24,7,.2,Math.PI-.4); c.stroke(); c.beginPath(); c.arc(7,24,7,.4,Math.PI-.2); c.stroke();
  c.restore();
  /* le collier rouge */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-34,-108,68,12,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-94,7,0,7); c.fill();
  c.restore(); }
/* Un CHATON roux assis : (x, yBas) = sous ses pattes, ≈ 180 px de haut à s = 1 */
function chatonCA44P(c,x,yBas,s,T){ const R='#f4a259', F='#b5651d'; c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=F; c.lineWidth=20; c.beginPath(); c.moveTo(38,-14); c.quadraticCurveTo(98,-8,88+Math.sin(T*2)*8,-76); c.stroke(); c.strokeStyle=R; c.lineWidth=13; c.stroke();
  c.fillStyle=R; c.strokeStyle=F; c.lineWidth=4; c.beginPath(); c.ellipse(0,-50,46,54,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,-44,23,35,0,0,7); c.fill();
  for(const d of [-18,18]){ c.fillStyle=R; c.beginPath(); c.roundRect(d-10,-34,20,32,9); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(d,-5,13,7,0,0,7); c.fill(); }
  c.translate(0,-122); c.rotate(.05*Math.sin(T*1.5)); for(const d of [-1,1]){ c.fillStyle=R; c.beginPath(); c.moveTo(d*44,-8); c.lineTo(d*40,-62); c.lineTo(d*8,-38); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(d*36,-24); c.lineTo(d*36,-48); c.lineTo(d*19,-36); c.closePath(); c.fill(); }
  c.fillStyle=R; c.beginPath(); c.ellipse(0,0,47,41,0,0,7); c.fill(); c.stroke(); c.strokeStyle=F; c.lineWidth=5; for(const d of [-12,0,12]){ c.beginPath(); c.moveTo(d,-36); c.lineTo(d*.8,-22); c.stroke(); }
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,17,22,14,0,0,7); c.fill(); for(const d of [-1,1]){ c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(d*19,-4,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(d*19,-4,4,8,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*19+3,-8,2.5,0,7); c.fill(); c.strokeStyle='#8d4a12'; c.lineWidth=2.5; for(const e of [-5,4]){ c.beginPath(); c.moveTo(d*24,14+e*.4); c.lineTo(d*58,10+e*1.6); c.stroke(); } }
  c.fillStyle='#f06595'; c.beginPath(); c.moveTo(-6,8); c.lineTo(6,8); c.lineTo(0,15); c.closePath(); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3; c.beginPath(); c.arc(-6,16,6,.1,Math.PI-.3); c.stroke(); c.beginPath(); c.arc(6,16,6,.3,Math.PI-.1); c.stroke(); c.restore(); }
/* La BALANCE du cabinet : (x, yBas), w ; le plateau est à yBas − w × 0,3 ; txt = ce qu'affiche l'écran */
function balanceCA44P(c,x,yBas,w,txt){ c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.42,yBas-w*.25,w*.84,w*.25,12); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-w/2,yBas-w*.3,w,w*.07,8); c.fill(); c.stroke(); c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(x-w*.32,yBas-w*.2,w*.64,w*.165,6); c.fill(); if(txt) ecrire(c,txt,x,yBas-w*.112,w*.14,'#8ce99a'); }
/* OUSMANE, vétérinaire : blouse verte, stéthoscope */
function ousmaneCA44P(c,x,yBas,s,mains){ persoCA44P(c,x,yBas,s,{peau:'#6b3f22',haut:'#2f9e44',bas:'#2b8a3e',cheveux:'#140d0a',chauss:'#f8f9fa',mains,apres:k=>{ k.lineCap='round'; k.strokeStyle='#212529'; k.lineWidth=7; k.beginPath(); k.moveTo(-26,-392); k.quadraticCurveTo(-34,-318,0,-312); k.quadraticCurveTo(34,-318,26,-392); k.moveTo(0,-312); k.quadraticCurveTo(2,-280,24,-272); k.stroke(); k.fillStyle='#ced4da'; k.strokeStyle='#495057'; k.lineWidth=4; k.beginPath(); k.arc(28,-262,14,0,7); k.fill(); k.stroke(); k.strokeStyle='rgba(0,0,0,.35)'; k.lineWidth=3; k.beginPath(); k.roundRect(-48,-262,34,32,5); k.stroke(); } }); }
/* Un SAC de croquettes couché : (x, y) = le centre, w × h ; txt sur son étiquette */
function sacCA44P(c,x,y,w,h,coul,txt){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,y-h*.42); c.quadraticCurveTo(x,y-h*.56,x+w/2,y-h*.42); c.quadraticCurveTo(x+w*.47,y,x+w/2,y+h*.42); c.quadraticCurveTo(x,y+h*.54,x-w/2,y+h*.42); c.quadraticCurveTo(x-w*.47,y,x-w/2,y-h*.42); c.closePath(); c.fill(); c.stroke(); for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*w*.45,y-h*.4); c.lineTo(x+g*w*.45,y+h*.4); c.stroke(); }
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-w*.36,y-h*.36,w*.6,h*.72,10); c.fill(); c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.arc(x+w*.345,y,h*.23,0,7); c.fill(); c.fillStyle='#8d5524'; for(const [a,b,r] of [[0,.06,.1],[-.11,-.03,.045],[-.045,-.11,.045],[.045,-.11,.045],[.11,-.03,.045]]){ c.beginPath(); c.arc(x+w*.345+a*h,y+b*h,r*h,0,7); c.fill(); }
  if(txt){ const q=h*.58, l=texteCA44P(c,txt,0,0,q,'','',false); texteCA44P(c,txt,x-w*.06-l/2,y+h*.02,q,'#212529'); } }
/* Dix DIXIÈMES côte à côte, qui se soudent en une UNITÉ : (x, y) = en haut à gauche, L × h ; n = combien sont là ; u (0 → 1) = la soudure */
function dixiemesCA44P(c,x,y,L,h,n,u){ const w=L/10; for(let i=0;i<n;i++){ const g=8*(1-u); c.fillStyle='#63e6be'; c.strokeStyle='#087f5b'; c.lineWidth=4; c.beginPath(); c.roundRect(x+i*w+g/2,y,w-g,h,6*(1-u)); c.fill(); if(u<1) c.stroke(); } if(u>0){ c.globalAlpha=u; c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,L,h,12); c.fill(); c.stroke(); c.globalAlpha=1; } }

FILMS['ajouter-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.29, '01-aligner':14.23, '02-calculer':13.655, '03-pourquoi':8.355, '04-question':20.725, '04b-reponse':21.455, '05-question':21.96, '05b-reponse':25.935, '06-appris':12.575, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ajouter-decimaux'];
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
  const finTitre=m0('Ousmane')-.08, nb=s=>s.replace(/ /g,NBSP), RT='#e8590c', RZ='#e03131', tC5=m2('cinq',2);
  /* 3,75 + 1,8, la même posée du début à la fin de la leçon */
  const pose1=(c,T)=>poseeCA44P(c,T,140,245,['3,75','1,8'],{t:132,tNb:[m1('Je'),m1('Je')],zeros:[[1,'ce',m1('quatre-vingts')]],res:'5,55',tRes:{ce:m2('Cinq'),di:tC5,u:m2('cinq',3)},tV:m2('Trois')-.3,ret:[['u',m2('retiens')]],
    tAl:[m1('virgule',3),m1('un',2)-.1],lum:[[m1('quatre-vingts'),m2('Sept')-.1,'ce'],[m2('Sept')-.1,m2('retiens')-.1,'di'],[m2('retiens')-.1,m2('cinq',4)-.1,'u']]});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA44P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA44P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const G=(t,n,txt,y)=>{ if(T<t) return; if(n){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-40,y,44,0,7); c.fill(); ecrire(c,n,-40,y+3,56,'#1f3b2c'); } craieCA44P(c,T,t,txt,30,y,64,CRAIE.blanc,1100); };
      G(mA('virgule'),'1','la virgule sous la virgule',90); G(mA('zéros')-.4,'2','des zéros si besoin :',215); if(T>=mA('un')) li([[mA('un'),'1,8'],[mA('égale'),' = '],[mA('un',2),'1,8'],[mA('quatre-vingts'),'0',RZ]],875,215,66); G(mA('dix'),'3','10 dixièmes = 1 unité',340);
      li([[ap+.1,'3,75 + 1,8'],[ap+.1,' = '],[ap+.1,'5,55',VERT]],528,550,100,{lueur:1,maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : les trois sacs ; réponse : 21,05 */
      ardoise(c); const tc=n2('Combien');
      if(T<r2){ const ta=n2('douze'), tb=n2('trois',2), td=n2('cinq');
        c.fillStyle='#2f5b43'; c.fillRect(-105,640,617,70); ousmaneCA44P(c,XG,712,1.12,[[-112,-118],[112,-118]]);
        sacCA44P(c,XG,540,400,92,'#e8590c',T>=ta?nb('12,6 kg'):null); sacCA44P(c,XG,450,370,88,'#1c7ed6',T>=tb?nb('3,45 kg'):null); sacCA44P(c,XG,364,330,84,'#ae3ec9',T>=td?nb('5 kg'):null);
        for(const g of [-1,1]){ c.fillStyle='#6b3f22'; c.beginPath(); c.roundRect(XG+g*125-24,566,48,30,14); c.fill(); } if(T>=tc) li([[tc,'12,6 + 3,45 + 5'],[tc,' = ?',ROSE]],XG,66,64,{lueur:1,maxW:552}); }
      else { const tz=p2('zéro'), tz2=p2('zéro',2), t5=p2('Cinq',3), t6=p2('Six'), tu=p2('Deux'), td=p2('un',5), tf=p2('Vingt'), tB=P2('B'), tC=P2('C');
        poseeCA44P(c,T,197,138,['12,6','3,45','5'],{t:77,res:'21,05',zeros:[[2,'di',tz],[2,'ce',tz2],[0,'ce',tz2]],tRes:{ce:t5,di:p2('zéro',3),u:p2('un',3),d:p2('deux',2)},tV:tu-.3,ret:[['u',p2('retiens')],['d',p2('retiens',2)]],tAl:[p2('virgule'),t5-.1],lum:[[t5,t6-.1,'ce'],[t6,p2('retiens')-.1,'di'],[p2('retiens')-.1,p2('retiens',2)-.1,'u'],[p2('retiens',2)-.1,tf-.1,'d']]});
        suiteCA44P(c,T,[[[p2('Cinq'),'5'],[p2("c'est"),' = '],[p2('cinq',2),'5'],[tz,',0',RZ],[tz2,'0',RZ]],[[t5,'5 centièmes']],[[t6,'6'],[p2('quatre'),' + 4'],[p2('dix'),' = 10 dixièmes']],[[tu,'2'],[p2('trois'),' + 3'],[p2('cinq',4),' + 5'],[p2('un',2),' + 1',RT],[p2('onze'),' = 11']],[[td,'1'],[p2('un',6),' + 1',RT],[p2('deux',2),' = 2']],[[tf,nb('21,05 kg'),VERT]]],XG,512,60,{lueur:T>=tf&&T<tB?1:0,maxW:580});
        et(tB,nb('✗ B : 5 rangé dans les centièmes'),XG,603,42,ROUGE,{maxW:566}); et(tC,nb('✗ C : retenue oubliée'),XG,680,42,ROUGE,{maxW:590}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : le chaton ; réponse : 3,15 */
      ardoise(c); const tc=n1('Combien');
      if(T<r1){ const a=n1('deux'), b=n1('zéro'), g=T<b?0:Math.min(1,(T-b)/.8); balanceCA44P(c,XG,540,400,T>=a&&T<n1('Il')?nb('2,45 kg'):T>=n1('Il')?nb('? kg'):null); chatonCA44P(c,XG,420,1.4+.22*g,T);
        if(T<tc){ et(a,nb('2,45 kg'),62,62,58,BLEU); et(b,nb('+ 0,7 kg'),XG,625,74,ORANGE); } else li([[tc,'2,45 + 0,7'],[tc,' = ?',ROSE]],XG,625,80,{lueur:1,maxW:552}); }
      else { const t5=p1('Cinq'), t4=p1('Quatre'), tu=p1('Deux'), tf=p1('Trois',2), tA=P1('A'), tC=P1('C');
        poseeCA44P(c,T,158,160,['2,45','0,7'],{t:90,res:'3,15',zeros:[[1,'ce',p1('soixante-dix')]],tRes:{ce:t5,di:p1('un'),u:p1('trois')},tV:tu-.3,ret:[['u',p1('retiens')]],tAl:[r1+.8,t5-.1],lum:[[t5,t4-.1,'ce'],[t4,p1('retiens')-.1,'di'],[p1('retiens')-.1,tf-.1,'u']]});
        suiteCA44P(c,T,[[[p1('Zéro'),'0,7'],[p1("c'est"),' = '],[p1('zéro',2),'0,7'],[p1('soixante-dix'),'0',RZ]],[[t5,'5 centièmes']],[[t4,'4'],[p1('sept',2),' + 7'],[p1('onze'),' = 11 dixièmes']],[[tu,'2'],[p1('un',2),' + 1',RT],[p1('trois'),' = 3']],[[tf,nb('3,15 kg'),VERT]]],XG,500,62,{lueur:T>=tf&&T<tA?1:0,maxW:580});
        et(tA,nb('✗ A : chiffres mal alignés'),XG,597,44,ROUGE,{maxW:590}); et(tC,nb('✗ C : retenue oubliée'),XG,676,44,ROUGE,{maxW:590}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 */
      ardoise(c); const tj=m1('Je');
      if(T<tj-.15){ const b=m1('Il'); et(l1+.1,'le mois dernier',190,58,52,NOIR); balanceCA44P(c,190,600,330,T>=m1('trois')?nb('3,75 kg'):null); chiotCA44P(c,190,501,1.45,T); et(m1('trois'),nb('3,75 kg'),190,658,66,BLEU);
        if(T>=b){ et(b,'aujourd’hui',860,58,52,NOIR); balanceCA44P(c,860,600,330,nb('? kg')); chiotCA44P(c,860,501,1.9,T,Math.min(1,(T-b)/.3)); const u=Math.min(1,(T-b)/.6); c.strokeStyle='#ffd43b'; c.fillStyle='#ffd43b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(410,400); c.lineTo(410+190*u,400); c.stroke(); c.beginPath(); c.moveTo(410+222*u,400); c.lineTo(410+188*u,378); c.lineTo(410+188*u,422); c.fill(); et(m1('un'),nb('+ 1,8 kg'),516,290,66,ORANGE); } tab.maj(); return; }
      const o=pose1(c,T);
      if(T<l2){ et(tj,nb('3,75 kg + 1,8 kg'),810,90,74,BLEU,{maxW:640}); et(m1('virgule',3),'virgule sous virgule',810,240,66,ROUGE,{maxW:640}); if(T>=m1('un',2)) li([[m1('un',2),'1,8'],[m1("c'est"),' = '],[m1('un',3),'1,8'],[m1('quatre-vingts'),'0',RZ]],810,430,104,{lueur:T>=m1('quatre-vingts')?1:0}); else chiotCA44P(c,810,600,1.3,T); }
      else if(T<l3){ li([[m2('Cinq'),'5 centièmes']],810,75,74); li([[m2('Sept'),'7'],[m2('huit'),' + 8'],[m2('quinze'),' = 15 dixièmes']],810,200,74,{maxW:640}); li([[m2("j'écris"),'j’écris 5,'],[m2('retiens'),' je retiens 1',RT]],810,325,66,{maxW:640}); li([[m2('Trois'),'3'],[m2('un'),' + 1'],[m2('un',2),' + 1',RT],[m2('cinq',3),' = 5']],810,450,74); li([[m2('cinq',4),nb('5,55 kg'),VERT]],810,605,100,{lueur:1}); }
      else { const td=m3('dix'), tu=m3('unité',2), tp=m3('passe'); et(l3+.1,'pourquoi 1 unité ?',810,75,66,ORANGE); dixiemesCA44P(c,510,190,600,120,T<td-.3?0:Math.min(10,1+Math.floor((T-td+.3)/.07)),T<tu-.1?0:Math.min(1,(T-tu+.1)/.5)); if(T>=tu+.3) ecrire(c,nb('1 unité'),810,253,70,'#5c3a00'); li([[td,'10 dixièmes'],[tu-.4,' = '],[tu,'1 unité',RT]],810,410,74,{maxW:640,lueur:T>=tu?1:0}); et(m3('retenue'),['la retenue passe','au-dessus de la virgule'],810,590,52,RT,{maxW:640});
        if(T>=tp){ const u=Math.min(1,(T-tp)/.7), X0=o.X.di-6, X1=o.X.u+46, yy=245-132*.73; c.strokeStyle='#ffa94d'; c.fillStyle='#ffa94d'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(X0,yy+16); c.quadraticCurveTo((X0+X1)/2+8,yy-34*u,X0+(X1-X0)*u,yy+4); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(X1-14,yy+10); c.lineTo(X1+14,yy-14); c.lineTo(X1+18,yy+18); c.fill(); } } }
      tab.maj(); return; }

    /* l'accroche : le cabinet ; il tient le chiot, puis le pose sur la balance ; le flacon de médicament */
    c.fillStyle='#e3fafc'; c.fillRect(-120,0,1300,560); c.fillStyle='#96f2d7'; c.fillRect(-120,380,1300,180); c.fillStyle='#ced4da'; c.fillRect(-120,560,1300,160); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let x=-60;x<1180;x+=130){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-40,720); c.stroke(); }
    c.fillStyle='#fff'; c.strokeStyle='#74b816'; c.lineWidth=6; c.beginPath(); c.roundRect(-70,130,190,220,12); c.fill(); c.stroke(); c.fillStyle='#e8590c'; for(const [a,b,r] of [[0,30,38],[-48,-12,18],[-19,-42,18],[19,-42,18],[48,-12,18]]){ c.beginPath(); c.arc(25+a,240+b,r,0,7); c.fill(); }
    { const tp=m0('pèse'), td=m0('donner'), u=T<tp-.3?0:Math.min(1,(T-tp+.3)/.6); c.fillStyle='#868e96'; const OX=370+105*u, DX=560+180*u, DY=470-3*u-30*Math.sin(Math.PI*u), hm=(a,b)=>[(DX+a-OX)/1.06,(DY+b-706)/1.06]; c.fillRect(560,560,26,150); c.fillRect(1040,560,26,150); balanceCA44P(c,740,548,270,T>=tp+.5?nb('kg'):null);
      ousmaneCA44P(c,OX,706,1.06,T>=td?[[-70,-250],[118,-262]]:T>=tp+.5?[[-70,-250],hm(-66,-40)]:[hm(-54,-24),hm(46,-24)]); c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(525,548,575,26,8); c.fill(); c.stroke();
      chiotCA44P(c,DX,DY,.98,T); if(T<tp+.5) for(const d of [-54,46]){ c.fillStyle='#6b3f22'; c.beginPath(); c.arc(DX+d,DY-24,18,0,7); c.fill(); }
      const fl=(x,y)=>{ c.fillStyle='#ffa94d'; c.strokeStyle='#a33c05'; c.lineWidth=4; c.beginPath(); c.roundRect(x-26,y-72,52,72,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-22,y-50,44,34); c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(x-10,y-33); c.lineTo(x+10,y-33); c.moveTo(x,y-43); c.lineTo(x,y-23); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-20,y-90,40,20,5); c.fill(); c.stroke(); }; if(T<td) fl(1015,548); else { fl(OX+126*1.06,706-244*1.06); c.fillStyle='#6b3f22'; c.beginPath(); c.arc(OX+118*1.06-16,706-262*1.06,17,0,7); c.fill(); } }
    et(m0('Ousmane'),'Ousmane',300,58,58,BLEU); et(m0('vétérinaire'),'vétérinaire',730,58,58,VERT); if(T>=m0('donner')) et(m0('donner'),'la bonne dose de médicament',850,165,48,ORANGE,{maxW:570}); else if(T>=m0('pèse')) et(m0('pèse'),'il pèse chaque chiot',840,165,50,ORANGE); else et(m0('soigne'),'il soigne les animaux',840,165,50,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph(`Combien pèse-t-il${NBSP}?`,n1('Combien'),n1('pèse-t-il'))],['2,52','3,15','2,115'],[ph('2,45 + 0,7 =',p1('Trois',2)),ph(nb('3,15 kilos'),p1('quinze'))]),
    question('05-question','05b-reponse','A',[ph('Combien de kilos',n2('Combien')),ph(`en tout${NBSP}?`,n2('en'),n2('tout'))],['21,05','16,1','20,05'],[ph('12,6 + 3,45 + 5 =',p2('Vingt')),ph(nb('21,05 kilos'),p2('zéro',4))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.2,'3,75 + 1,8&nbsp;?<br>Virgule sous<br>la virgule&nbsp;!');
  return { clips,FIN,titre:"La balance du vétérinaire",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
