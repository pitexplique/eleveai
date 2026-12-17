/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 43 : « Les photos de la photographe » (micro calcul_soustraction_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-soustraction-posee-paysage.json.
   3 542 − 1 218 = 2 324, posée : le chiffre cassé est barré, le nouveau au-dessus.
   Q1 : 4 352 − 1 187 ? A 3 165, B 5 539 (addition), C 3 235 (colonnes à l'envers) → A. Q2 : 2 000 − 648 ? A 2 648 (addition), B 1 352, C 2 462 (rangs cassés, pas diminués) → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA43P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteCA43P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneCA43P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteCA43P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteCA43P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA43P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteCA43P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteCA43P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieCA43P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteCA43P(c,txt,0,0,taille,'','',false); texteCA43P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA43P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,coulCoiffe='#1864ab',gants=null,salopette=0,apres=null,mains=[[-74,-250],[74,-250]]}={}){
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
function poseeCA43P(c,T,x,y,nombres,{t=100,signe='+',tNb=[],res=null,tRes={},tV=null,zeros=[],ret=[],cas=[],lum=[],tAl=null}={}){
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
/* Une SUITE de calculs au même endroit : chacun remplace le précédent à son premier instant ; liste = [parts, …] (parts comme pour ligneCA43P) */
function suiteCA43P(c,T,liste,x,y,taille,o){ let k=-1; liste.forEach((p,i)=>{ if(T>=p[0][0]) k=i; }); if(k>=0) ligneCA43P(c,T,liste[k],x,y,taille,o); }
/* Une PHOTO imprimée : (x, y) = le centre, w = la largeur ; k = le sujet (0 montagne, 1 fleur, 2 chat) ; floue : tout est brouillé ; croix (0 → 1) : on l'efface */
function photoCA43P(c,x,y,w,k=0,{floue=false,croix=0,a=0}={}){ const h=w*.76; c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(2,w*.02); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.04); c.fill(); c.stroke(); c.beginPath(); c.rect(-w*.44,-h*.42,w*.88,h*.84); c.clip();
  const dess=(dx,al)=>{ c.globalAlpha=al; c.save(); c.translate(dx,0); if(k%3===0){ c.fillStyle='#a5d8ff'; c.fillRect(-w,-h,w*2,h*2); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(w*.24,-h*.2,w*.08,0,7); c.fill(); c.fillStyle='#5c7cfa'; c.beginPath(); c.moveTo(-w*.5,h*.45); c.lineTo(-w*.14,-h*.24); c.lineTo(w*.2,h*.45); c.fill(); c.fillStyle='#4263eb'; c.beginPath(); c.moveTo(-w*.08,h*.45); c.lineTo(w*.2,-h*.06); c.lineTo(w*.5,h*.45); c.fill(); }
    else if(k%3===1){ c.fillStyle='#d3f9d8'; c.fillRect(-w,-h,w*2,h*2); c.strokeStyle='#2f9e44'; c.lineWidth=w*.04; c.beginPath(); c.moveTo(0,h*.45); c.lineTo(0,0); c.stroke(); c.fillStyle='#f06595'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(Math.cos(i*1.047)*w*.12,-h*.08+Math.sin(i*1.047)*w*.12,w*.075,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-h*.08,w*.07,0,7); c.fill(); }
    else { c.fillStyle='#ffe8cc'; c.fillRect(-w,-h,w*2,h*2); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-w*.19,-h*.06); c.lineTo(-w*.17,-h*.36); c.lineTo(-w*.02,-h*.18); c.lineTo(w*.02,-h*.18); c.lineTo(w*.17,-h*.36); c.lineTo(w*.19,-h*.06); c.fill(); c.beginPath(); c.arc(0,h*.06,w*.2,0,7); c.fill(); c.fillStyle='#212529'; for(const e of [-.08,.08]){ c.beginPath(); c.arc(e*w,h*.02,w*.026,0,7); c.fill(); } c.fillStyle='#f783ac'; c.beginPath(); c.arc(0,h*.11,w*.022,0,7); c.fill(); } c.restore(); };
  if(floue){ dess(-w*.07,1); dess(w*.07,.5); dess(w*.02,.45); c.globalAlpha=.45; c.fillStyle='#dee2e6'; c.fillRect(-w,-h,w*2,h*2); c.globalAlpha=1; } else dess(0,1); c.globalAlpha=1; c.restore();
  if(croix>0){ c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='#e03131'; c.lineWidth=w*.07; c.lineCap='round'; const q=h*.34*Math.min(1,croix); c.beginPath(); c.moveTo(-q,-q); c.lineTo(q,q); c.moveTo(q,-q); c.lineTo(-q,q); c.stroke(); c.restore(); } }
/* Un APPAREIL PHOTO vu de face : (x, y) = le centre, w ; eclair (0 → 1) = le flash */
function appareilCA43P(c,x,y,w,eclair=0){ if(eclair>0){ c.fillStyle=`rgba(255,255,255,${.8*eclair})`; c.beginPath(); c.arc(x+w*.25,y-w*.2,w*1.5*eclair,0,7); c.fill(); } c.fillStyle='#343a40'; c.strokeStyle='#111'; c.lineWidth=Math.max(2,w*.04); c.beginPath(); c.roundRect(x-w*.22,y-w*.46,w*.36,w*.2,w*.04); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w/2,y-w*.33,w,w*.66,w*.1); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(x-w/2+2,y-w*.33+3,w-4,w*.12); c.fillStyle='#111'; c.beginPath(); c.arc(x,y+w*.04,w*.25,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(x,y+w*.04,w*.17,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.arc(x-w*.06,y-w*.03,w*.05,0,7); c.fill(); c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(x+w*.24,y-w*.28,w*.18,w*.1,w*.02); c.fill(); }
/* Une LAMPE de studio sur son pied : (x, yBas), h ; u = la lumière (0 → 1) */
function lampeCA43P(c,x,yBas,h,u){ c.strokeStyle='#343a40'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas-h*.78); c.lineTo(x,yBas-h*.1); c.moveTo(x-52,yBas); c.lineTo(x,yBas-h*.16); c.lineTo(x+52,yBas); c.stroke(); const yl=yBas-h*.84; c.save(); c.translate(x,yl); c.rotate(.22); if(u>0){ c.fillStyle=`rgba(255,236,153,${.4*u})`; c.beginPath(); c.moveTo(44,-62); c.lineTo(350,-150); c.lineTo(350,150); c.lineTo(44,62); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.moveTo(-46,-20); c.lineTo(34,-66); c.lineTo(34,66); c.lineTo(-46,20); c.closePath(); c.fill(); c.fillStyle=u>.3?'#fff9c4':'#ced4da'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(32,-68,18,136,6); c.fill(); c.stroke(); c.restore(); }
/* Un ÉCRAN où les photos sont triées : (x, yBas) = le pied, w ; n colonnes ; flou(i) dit si la photo i est floue ; croix = l'instant où les floues sont barrées */
function ecranCA43P(c,x,yBas,w,T,{cols=4,rangs=3,flou=()=>false,croix=1e9}={}){ const h=w*.62, y0=yBas-h-w*.12; c.fillStyle='#495057'; c.fillRect(x-w*.05,yBas-w*.13,w*.1,w*.12); c.beginPath(); c.roundRect(x-w*.2,yBas-w*.03,w*.4,w*.035,6); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y0,w,h,14); c.fill(); c.fillStyle='#f1f3f5'; c.fillRect(x-w/2+12,y0+12,w-24,h-24); const pw=(w-24)/cols, phh=(h-24)/rangs, q=Math.min(pw*.88,phh/.76*.88);
  for(let i=0;i<cols*rangs;i++) photoCA43P(c,x-w/2+12+pw*(i%cols+.5),y0+12+phh*(Math.floor(i/cols)+.5),q,i,{floue:flou(i),croix:flou(i)&&T>=croix?(T-croix-(i%4)*.12)/.35:0}); }
/* FATOU, photographe : gilet à poches, appareil autour du cou */
function fatouCA43P(c,x,yBas,s,{mains,eclair=0,vise=false}={}){ persoCA43P(c,x,yBas,s,{peau:'#7b4a2b',haut:'#c2255c',bas:'#343a40',cheveux:'#140d0a',coupe:'chignon',chauss:'#f8f9fa',mains,apres:k=>{ k.fillStyle='rgba(73,80,87,.95)'; k.strokeStyle='#212529'; k.lineWidth=3; for(const g of [-1,1]){ k.beginPath(); k.roundRect(g<0?-60:24,-380,36,190,10); k.fill(); k.stroke(); k.beginPath(); k.roundRect(g<0?-55:29,-250,26,36,5); k.stroke(); } k.strokeStyle='#212529'; k.lineWidth=7; k.beginPath(); if(vise){ k.moveTo(-26,-390); k.quadraticCurveTo(-30,-350,0,-345); k.quadraticCurveTo(30,-350,26,-390); } else { k.moveTo(-26,-388); k.lineTo(-30,-318); k.moveTo(26,-388); k.lineTo(30,-318); } k.stroke(); appareilCA43P(k,0,vise?-432:-298,vise?82:74,eclair);
    if(vise) for(const g of [-1,1]){ k.fillStyle='#7b4a2b'; k.beginPath(); k.arc(g*46,-420,17,0,7); k.fill(); } }}); }
/* La JAUGE de la carte : la part déjà remplie en rose, la place libre en clair ; txt = sur la part remplie, libre = sur la place libre */
function jaugeCA43P(c,x,y,w,h,u,txt=null,libre=null){ c.save(); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.clip(); c.fillStyle='#f783ac'; c.fillRect(x,y,w*u,h); c.restore(); c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,10); c.stroke(); if(txt) ecrire(c,txt,x+w*.162,y+h*.54,h*.6,'#212529'); if(libre) ecrire(c,libre,x+w*.66,y+h*.54,h*.62,'#c2255c'); }
/* Une CARTE MÉMOIRE : (x, y) = le centre, w ; u = la part remplie ; haut = son étiquette, bas = le nombre sur la part remplie */
function carteCA43P(c,x,y,w,u,haut,bas){ const h=w*1.06, X=x-w/2, Y=y-h/2; c.fillStyle='#1864ab'; c.strokeStyle='#e9ecef'; c.lineWidth=7; c.beginPath(); c.moveTo(X+14,Y); c.lineTo(X+w*.72,Y); c.lineTo(X+w,Y+w*.26); c.lineTo(X+w,Y+h-14); c.quadraticCurveTo(X+w,Y+h,X+w-14,Y+h); c.lineTo(X+14,Y+h); c.quadraticCurveTo(X,Y+h,X,Y+h-14); c.lineTo(X,Y+14); c.quadraticCurveTo(X,Y,X+14,Y); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; for(let k=0;k<6;k++){ c.beginPath(); c.roundRect(X+w*(.09+k*.1),Y+w*.05,w*.065,w*.17,4); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(X+w*.08,Y+h*.33,w*.84,h*.23,10); c.fill(); if(haut) ecrire(c,haut,x,Y+h*.45,w*.125,'#1864ab'); jaugeCA43P(c,X+w*.08,Y+h*.66,w*.84,h*.2,u,bas); }

FILMS['soustraction-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.585, '01-poser':12.94, '02-casser':7.82, '03-fin':17.38, '04-question':21.975, '04b-reponse':21.525, '05-question':22.955, '05b-reponse':22.44, '06-appris':10.73, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['soustraction-posee'];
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
  const finTitre=m0('Fatou')-.08, nb=s=>s.replace(/ /g,NBSP), RT='#e8590c';
  /* 3 542 − 1 218, la même posée du début à la fin de la leçon */
  const pose1=(c,T)=>poseeCA43P(c,T,434,227,['3542','1218'],{t:125,signe:'−',res:'2324',tRes:{u:m2('quatre'),d:m3('deux'),c:m3('trois',2),m:m3('deux',3)},cas:[['d',m2('casse'),''],['d',m2('trois'),'3'],['u',m2('douze')-.2,''],['u',m2('douze'),'12']],
    lum:[[m1('Deux',2),l2,'u'],[m2('casse'),m2('deux')-.1,'d'],[m2('deux'),l3,'u'],[l3,m3('Cinq')-.1,'d'],[m3('Cinq'),m3('Trois',3)-.1,'c'],[m3('Trois',3),m3('Il'),'m']]});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA43P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneCA43P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const G=(t,n,txt,y)=>{ if(T<t) return; if(n){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-40,y,44,0,7); c.fill(); ecrire(c,n,-40,y+3,56,'#1f3b2c'); } craieCA43P(c,T,t,txt,30,y,62,CRAIE.blanc,1100); };
      G(mA('Si'),'1','si le chiffre du haut est trop petit,',80); G(mA('je'),null,'je casse le rang d’à côté',165); G(mA('calcule')-.3,'2','jamais une colonne à l’envers',295); G(mA('vérifie')-.2,'3','je vérifie par une addition',425);
      li([[ap+.1,nb('3 542 − 1 218')],[ap+.1,' = '],[ap+.1,nb('2 324'),VERT]],528,600,88,{lueur:1,maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : la carte mémoire ; réponse : 1 352 */
      ardoise(c); const tc=n2('Combien');
      if(T<r2){ const t6=n2('six');
        if(T<tc) carteCA43P(c,XG,350,520,T>=n2('déjà')?.324*Math.min(1,(T-n2('déjà'))/.7):0,T>=n2('deux')?nb('2 000 photos'):null,T>=t6?'648':null);
        else { et(tc,nb('carte : 2 000 photos'),XG,50,46,BLEU); et(tc,nb('déjà prises : 648'),XG,130,46,ROSE); const o=poseeCA43P(c,T,350,346,['2000','648'],{t:88,signe:'−'}); ecrire(c,'?',XG+25,o.yRes,96*Math.min(1.15,zoom(T,tc,.5)),'#ff8787'); jaugeCA43P(c,XG-285,625,570,72,.324,'648',nb('encore ?')); } }
      else { const t1=p2('casse'), t0=p2('Dix',2), t4=p2('Neuf',3), t6=p2('Neuf',4), tf=p2('Mille'), tA=P2('A'), tC=P2('C'), tm=p2('millier');
        poseeCA43P(c,T,350,160,['2000','648'],{t:87,signe:'−',res:'1352',tRes:{u:p2('deux'),d:p2('cinq'),c:p2('trois'),m:tf},cas:[['m',tm,''],['c',tm,''],['d',tm,''],['u',tm,''],['m',p2('un',2),'1'],['c',p2('neuf'),'9'],['d',p2('neuf',2),'9'],['u',p2('dix'),'10']],lum:[[t1,p2('un',2)+.3,'m'],[t0,t4-.1,'u'],[t4,t6-.1,'d'],[t6,tf-.1,'c']]});
        suiteCA43P(c,T,[[[t1,'je casse 1 millier',RT]],[[t0,'10'],[p2('huit'),' − 8'],[p2('deux'),' = 2']],[[t4,'9'],[p2('quatre'),' − 4'],[p2('cinq'),' = 5']],[[t6,'9'],[p2('six'),' − 6'],[p2('trois'),' = 3']],[[tf,nb('1 352 photos'),VERT]]],XG,473,58,{lueur:T>=tf&&T<tA?1:0,maxW:580});
        et(tA,nb('✗ A : 2 000 + 648'),XG,561,43,ROUGE); et(tC,[nb('✗ C : rangs cassés,'),'mais pas diminués'],XG,660,38,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 4 352 photos, 1 187 effacées ; réponse : 3 165 */
      ardoise(c); const tc=n1('Combien');
      if(T<r1){ const te=n1('efface');
        if(T<tc){ et(n1('quatre'),nb('4 352 photos'),XG,62,62,BLEU); ecranCA43P(c,XG,590,560,T,{flou:i=>i%4===1,croix:te}); if(T>=n1('mille',2)) et(n1('mille',2),nb('1 187 effacées'),XG,655,58,ROUGE); }
        else { et(tc,nb('4 352 photos'),XG,50,46,BLEU); et(tc,nb('1 187 effacées'),XG,130,46,ROUGE); const o=poseeCA43P(c,T,350,346,['4352','1187'],{t:88,signe:'−'}); ecrire(c,'?',XG+25,o.yRes,96*Math.min(1.15,zoom(T,tc,.5)),'#ff8787'); for(let k=0;k<5;k++) photoCA43P(c,-30+k*118,660,108,k,{floue:k===1||k===4,croix:k===1||k===4?1:0}); } }
      else { const t1=p1('casse'), t12=p1('douze'), t2=p1('casse',2), t14=p1('quatorze'), td=p1('Deux'), tq=p1('Quatre'), tf=p1('Trois',2), tB=P1('B'), tC=P1('C');
        poseeCA43P(c,T,350,160,['4352','1187'],{t:90,signe:'−',res:'3165',tRes:{u:p1('cinq'),d:p1('six'),c:p1('un',2),m:p1('trois')},cas:[['d',t1,''],['d',p1('dizaine'),'4'],['u',t12-.3,''],['u',t12,'12'],['c',t2,''],['c',p1('centaine'),'2'],['d',t14,'14']],lum:[[t1,t12-.4,'d'],[t12-.4,t2-.1,'u'],[t2,t14-.1,'c'],[t14,td-.1,'d'],[td,tq-.1,'c'],[tq,tf-.1,'m']]});
        suiteCA43P(c,T,[[[t1,'je casse 1 dizaine',RT]],[[t12,'12'],[p1('sept'),' − 7'],[p1('cinq'),' = 5']],[[t2,'je casse 1 centaine',RT]],[[t14,'14'],[p1('huit'),' − 8'],[p1('six'),' = 6']],[[td,'2'],[p1('un'),' − 1'],[p1('un',2),' = 1']],[[tq,'4'],[p1('un',3),' − 1'],[p1('trois'),' = 3']],[[tf,nb('3 165 photos'),VERT]]],XG,500,60,{lueur:T>=tf&&T<tB?1:0,maxW:580});
        et(tB,nb('✗ B : 4 352 + 1 187'),XG,597,44,ROUGE,{maxW:590}); et(tC,nb('✗ C : colonnes à l’envers'),XG,674,44,ROUGE,{maxW:590}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 */
      ardoise(c); const tj=m1('Je');
      if(T<tj-.15){ et(m1('trois'),nb('3 542 photos'),240,75,76,BLEU,{maxW:640}); for(let k=0;k<6;k++) photoCA43P(c,60+(k%3)*180,235+Math.floor(k/3)*150,166,k); if(T>=m1('efface')-.15){ for(let k=0;k<4;k++) photoCA43P(c,790+(k%2)*200,235+Math.floor(k/2)*150,180,k,{floue:true,croix:(T-m1('efface')-k*.15)/.35}); et(m1('mille',2),nb('1 218 floues'),890,75,76,ROUGE,{maxW:560}); } c.strokeStyle='#ffd43b'; c.lineWidth=7; c.setLineDash([16,14]); c.beginPath(); c.moveTo(585,40); c.lineTo(585,460); c.stroke(); c.setLineDash([]); if(T>=m1('floues')) et(m1('floues'),'combien de bonnes photos ?',528,590,66,ROSE); tab.maj(); return; }
      pose1(c,T);
      if(T<l2){ et(tj,nb('3 542 photos'),825,80,62,BLEU); et(tj,nb('1 218 floues'),825,190,62,ROUGE); li([[m1('Deux',2),'2'],[m1('huit'),' − 8 ?']],825,370,110,{lueur:1}); et(m1('Impossible'),nb('impossible !'),825,545,76,ROUGE); }
      else if(T<l3){ et(m2('casse'),nb('je casse 1 dizaine'),825,90,62,RT,{maxW:600}); if(T>=m2('deux')) li([[m2('deux'),'2 unités'],[m2('douze'),' → 12 unités',RT]],825,230,58,{maxW:600}); if(T>=m2('Douze',2)) li([[m2('Douze',2),'12'],[m2('huit'),' − 8'],[m2('quatre'),' = 4',VERT]],825,420,104,{lueur:T>=m2('quatre')?1:0}); }
      else if(T<m3('Je')){ li([[l3-1,'12 − 8 = 4']],825,85,74); li([[m3('Trois'),'3'],[m3('un'),' − 1'],[m3('deux'),' = 2']],825,210,74); li([[m3('Cinq'),'5'],[m3('deux',2),' − 2'],[m3('trois',2),' = 3']],825,335,74); li([[m3('Trois',3),'3'],[m3('un',2),' − 1'],[m3('deux',3),' = 2']],825,460,74); if(T>=m3('deux',4)) li([[m3('deux',4),nb('2 324 photos'),VERT]],825,610,82,{lueur:1,maxW:580}); }
      else { et(m3('vérifie'),'je vérifie :',825,100,70,ORANGE); if(T>=m3('deux',5)) li([[m3('deux',5),nb('2 324')],[m3('plus'),' + '],[m3('mille',3),nb('1 218')]],825,290,86,{maxW:580}); if(T>=m3('trois',6)) li([[m3('trois',6),nb('= 3 542'),VERT]],795,460,100,{lueur:1}); if(T>=m3('quarante-deux')+.2) coche(c,1050,455,.6); }
      tab.maj(); return; }

    /* l'accroche : le studio ; la lumière, la photo, le tri */
    c.fillStyle='#e5dbff'; c.fillRect(-120,0,1300,560); c.fillStyle='#b197fc'; c.fillRect(-120,560,1300,160); c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.moveTo(95,120); c.lineTo(525,120); c.lineTo(525,560); c.quadraticCurveTo(525,640,585,690); c.lineTo(35,690); c.quadraticCurveTo(95,640,95,560); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(80,106,460,20,8); c.fill();
    { const tr=m0('règle'), tp=m0('prend'), tt=m0('trie'), u=T<tr?.25:Math.min(1,.25+(T-tr)/.8), ph1=T>=tp&&T<tt-.25, ec=ph1?Math.max(0,1-Math.abs(T-tp-.5)/.22):0; lampeCA43P(c,-20,690,480,u);
      c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(640,560,500,26,6); c.fill(); c.stroke(); for(const x of [670,1094]){ c.fillRect(x,584,20,110); } ecranCA43P(c,885,560,400,T,{flou:i=>i===2||i===5||i===8,croix:tt});
      fatouCA43P(c,T>=tt-.25?560:330,706,1.03,{vise:ph1,eclair:ec,mains:ph1?[[-46,-410],[46,-410]]:T>=tt-.25?[[-70,-240],[150,-262]]:T>=tr?[[-200,-372+Math.sin(T*2)*7],[70,-250]]:[[-70,-250],[70,-250]]}); }
    et(m0('Fatou'),'Fatou',330,58,58,BLEU); et(m0('photographe'),'photographe',760,58,58,VERT); if(T>=m0('trie')) et(m0('trie'),'elle trie ses photos',885,165,50,ORANGE,{maxW:500}); else if(T>=m0('prend')) et(m0('prend'),'elle prend des photos',885,165,50,ORANGE,{maxW:500}); else et(m0('règle'),'elle règle les lumières',885,165,50,ORANGE,{maxW:500});
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Combien de photos',n1('Combien'),n1('en',2)),ph(`reste-t-il${NBSP}?`,n1('reste-t-il'))],['3 165','5 539','3 235'].map(nb),[ph(nb('4 352 − 1 187')+' =',p1('Trois',2)),ph(nb('3 165 photos'),p1('mille'))]),
    question('05-question','05b-reponse','B',[ph('Combien de photos',n2('Combien'),n2('de'),n2('photos',2)),ph(`encore${NBSP}?`,n2('encore'))],['2 648','1 352','2 462'].map(nb),[ph(nb('2 000 − 648')+' =',p2('Mille')),ph(nb('1 352 photos'),p2('trois',2))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'2&nbsp;000 − 648&nbsp;?<br>Je casse<br>un millier&nbsp;!');
  return { clips,FIN,titre:"Les photos de la photographe",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
