/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 20 : « Le canot de la sauveteuse », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-decimaux-defi-paysage.json.
   Indices : entre 2,4 et 2,5 ; 3 chiffres après la virgule, 6 aux centièmes, 1 aux millièmes → 2,461 km.
   Q1 : entre 7,2 et 7,3, plus près de 7,3 ? A 7,28, B 7,22, C 7,38 → A. Q2 : entre 3,9 et 4 ? A 3,09, B 3,95, C 3,5 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND20P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND20P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND20P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND20P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND20P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND20P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND20P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND20P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND20P(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
  const N={c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes',mi:'millièmes'}, K={c:'#faa2c1',d:'#ffc078',u:'#74c0fc',di:'#63e6be',ce:'#e599f7',mi:'#ffe066'};
  const n=rangs.length, h=Math.min(w*1.12,190), x0=x-n*w/2, X=i=>x0+w*(i+.5); c.save(); c.font='800 100px "Segoe UI"'; const tM=w*90/Math.max(...rangs.map(r=>c.measureText(N[r]).width)); if(tM<tE&&tM>=tE*.8) tE=tM; c.font=`800 ${tE}px "Segoe UI"`;
  const etages=Math.max(...rangs.map(r=>c.measureText(N[r]).width))>w*.92?2:1, hE=tE*1.4, haut=y-h/2-hE*etages; c.restore();
  const yN=i=>etages===2&&i%2?y-h/2-hE*1.52:y-h/2-hE*.5, iu=rangs.indexOf('u'); c.save(); c.font=`800 ${tE}px "Segoe UI"`;
  rangs.forEach((r,i)=>{ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0+i*w,y-h/2,w,h); if(lu[r]){ const lg=c.measureText(N[r]).width+16; c.fillStyle='rgba(255,212,59,.34)'; c.fillRect(x0+i*w,y-h/2,w,h); c.beginPath(); c.roundRect(X(i)-lg/2,yN(i)-tE*.62,lg,tE*1.2,9); c.fill(); } }); c.restore();
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y-h/2,n*w,h); c.lineWidth=3.5; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2); c.lineTo(x0+i*w,i===iu+1&&T>=tV?y+h*.1:y+h/2); } c.stroke();
  if(etages===2){ c.lineWidth=3; rangs.forEach((r,i)=>{ if(i%2){ c.strokeStyle=K[r]; c.beginPath(); c.moveTo(X(i),y-h/2-hE*.98); c.lineTo(X(i),y-h/2-5); c.stroke(); } }); }
  rangs.forEach((r,i)=>ecrire(c,N[r],X(i),yN(i),tE,K[r]));
  const td=Math.min(w*.86,h*.84); for(const [t,s,i,v,t0,t1,coul] of chif) if(T>=t){ const q=v==null?0:entreE(T,t0,t1), e=q*q*(3-2*q), xx=X(i)+(v==null?0:(X(v)-X(i))*e); ecrire(c,s,xx,y+h*.03-Math.sin(e*Math.PI)*h*.1,td*Math.min(1.12,zoom(T,t,.4)),coul||K[rangs[i]]); }
  if(T>=tV){ const xv=x0+(iu+1)*w; ecrire(c,',',xv,y+h*.06,td*1.15*Math.min(1.2,zoom(T,tV,.4)),'#ff6b6b'); }
  return {X,haut,bas:y+h/2}; }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieLND20P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND20P(c,txt,0,0,taille,'','',false); texteVND20P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND20P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-42,-110,38,14); c.fillRect(4,-110,38,14); }
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,combi?225:205,28); c.fill(); c.stroke();
  if(combi){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-165); c.stroke(); }
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-61,-290,122,16); c.fillRect(-61,-225,122,16); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='casquette'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='pompier'){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-466,60,12,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-470,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-8,-524,16,50,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-486,10,0,7); c.fill(); }
  if(coiffe==='velo'){ c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-462); c.quadraticCurveTo(-48,-520,0,-522); c.quadraticCurveTo(50,-520,52,-462); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const d of [-24,0,24]){ c.beginPath(); c.moveTo(d*.8,-512); c.lineTo(d*1.3,-472); c.stroke(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  if(masque){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-436,52,32,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-428); c.lineTo(-42,-438); c.moveTo(26,-428); c.lineTo(42,-438); c.stroke(); }
  else { c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); } c.restore(); }
/* Une DROITE graduée en dixièmes, à la craie : de (x0, y) « a » à (x1, y) « b » ; n pas ; mil = [t, '4,5'] : le MILIEU marqué en orange ;
   pts = [[t, part de 0 à 1, 'texte', couleur], …] : un repère au-dessus du trait ; saut = [t, part de départ, part d'arrivée] : l'arc vers le bout le plus proche */
function droiteND20P(c,T,x0,x1,y,a,b,{n=10,mil=null,pts=[],saut=null,taille=58,tb=0}={}){ const X=u=>x0+(x1-x0)*u; c.save(); c.strokeStyle='#f8f9fa'; c.lineCap='round'; c.lineWidth=7; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  for(let i=0;i<=n;i++){ const g=i===0||i===n, h=g?26:13; c.lineWidth=g?7:4; c.beginPath(); c.moveTo(X(i/n),y-h); c.lineTo(X(i/n),y+h); c.stroke(); }
  if(T>=tb){ texteVND20P(c,a,x0-texteVND20P(c,a,0,0,taille,'','',false)/2,y+72,taille,'#74c0fc','#ff6b6b'); texteVND20P(c,b,x1-texteVND20P(c,b,0,0,taille,'','',false)/2,y+72,taille,'#74c0fc','#ff6b6b'); }
  if(mil&&T>=mil[0]){ c.strokeStyle='#ffa94d'; c.lineWidth=9; c.beginPath(); c.moveTo(X(.5),y-30); c.lineTo(X(.5),y+30); c.stroke(); const t=taille*.86*Math.min(1.1,zoom(T,mil[0],.4)); texteVND20P(c,mil[1],X(.5)-texteVND20P(c,mil[1],0,0,t,'','',false)/2,y+72,t,'#ffa94d','#ff6b6b'); }
  if(saut&&T>=saut[0]){ const u=Math.min(1,(T-saut[0])/.9), xa=X(saut[1]), xb=X(saut[2]); c.strokeStyle='#8ce99a'; c.lineWidth=12; c.beginPath(); c.moveTo(xa,y); c.lineTo(xa+(xb-xa)*u,y); c.stroke(); c.fillStyle='#8ce99a'; c.beginPath(); c.arc(xa+(xb-xa)*u,y,13,0,7); c.fill(); }
  for(const [t,u,s,coul] of pts) if(T>=t){ const z=Math.min(1.12,zoom(T,t,.4)), q=taille*z, w=texteVND20P(c,s,0,0,q,'','',false)+q*.6; c.fillStyle=coul; c.beginPath(); c.moveTo(X(u),y-8); c.lineTo(X(u)-17,y-44); c.lineTo(X(u)+17,y-44); c.closePath(); c.fill();
    c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.roundRect(X(u)-w/2,y-46-q*1.36,w,q*1.36,14); c.fill(); c.stroke(); texteVND20P(c,s,X(u)-w/2+q*.3,y-46-q*.65,q,coul); }
  c.restore(); return X; }
/* La MER : y = l'horizon */
function merND20P(c,T,y,ciel='#cfe8fc'){ c.fillStyle=ciel; c.fillRect(-120,0,1300,y); c.fillStyle='#228be6'; c.fillRect(-120,y,1300,720-y); c.strokeStyle='#a5d8ff'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<16;k++){ const X=-90+(k*211)%1230, Y=y+26+(k*67)%Math.max(60,690-y), m=5*Math.sin(T*2+k); c.beginPath(); c.moveTo(X,Y+m); c.quadraticCurveTo(X+18,Y-12+m,X+38,Y+m); c.stroke(); } }
/* Le CANOT de sauvetage orange, de profil vers la droite : (x, yEau), s */
function canotND20P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=5; c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-56,-62); c.lineTo(-44,-124); c.lineTo(34,-124); c.lineTo(58,-62); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-34,-112,32,32,5); c.roundRect(6,-112,28,32,5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-20,-124); c.lineTo(-20,-172); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(-20,-176,9,0,7); c.fill(); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(-142,-64); c.lineTo(160,-68); c.quadraticCurveTo(130,0,92,14); c.lineTo(-118,14); c.quadraticCurveTo(-142,0,-142,-64); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-138,-38,276,12); c.restore(); }
/* Un VOILIER en panne, voile baissée à demi : (x, yEau), s */
function voilierND20P(c,x,y,s,T){ c.save(); c.translate(x,y); c.rotate(.05*Math.sin(T*1.6)); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-30); c.lineTo(0,-190); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(7,-180); c.lineTo(7,-46); c.lineTo(78,-46); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(-7,-160); c.lineTo(-7,-46); c.lineTo(-56,-46); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-90,-30); c.lineTo(96,-30); c.quadraticCurveTo(76,12,50,14); c.lineTo(-60,14); c.quadraticCurveTo(-84,6,-90,-30); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* La RADIO de bord qui grésille : (x, y) = le centre, w */
function radioND20P(c,T,x,y,w,on=1){ const h=w*.56; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(x+w*.38,y-h/2); c.lineTo(x+w*.48,y-h*1.15); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); c.fillStyle='#868e96'; for(let i=0;i<4;i++) c.fillRect(x-w*.42,y-h*.3+i*h*.17,w*.4,h*.07); c.fillStyle='#8ce99a'; c.beginPath(); c.roundRect(x+w*.06,y-h*.34,w*.36,h*.3,5); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(x+w*.16,y+h*.24,w*.05,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x+w*.33,y+h*.24,w*.05,0,7); c.fill(); if(on){ c.strokeStyle='#ffd43b'; c.lineWidth=6; for(let k=1;k<4;k++) if((T*2.5)%4>k-.5){ c.beginPath(); c.arc(x+w*.48,y-h*1.15,k*w*.1,-Math.PI*.5,Math.PI*.1); c.stroke(); } } }

FILMS['decimaux-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.99,'01-indice1':5.615,'02-indice2':8.935,'03-trouver':12.085,'04-question':21.04,'04b-reponse':15.31,'05-question':15.945,'05b-reponse':13.935,'06-appris':13.935,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['decimaux-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;line-height:1.08;min-height:92px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Nina')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND20P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND20P(c,T,parts,x,y,taille,o), R4=['u','di','ce','mi'];
    if(T>=ap){ ardoise(c); craieLND20P(c,T,mA("j'encadre"),"1. j'encadre : entre 2,4 et 2,5",-60,135,64,'#74c0fc'); craieLND20P(c,T,mA('place'),'2. je place chaque chiffre à son rang',-60,270,64,'#63e6be'); craieLND20P(c,T,mA("j'ajoute"),"3. pour intercaler, j'ajoute un 0",-60,405,64,'#ffe066'); li([[mA('trois'),'3,9'],[mA("c'est"),' = '],[mA('trois',2),'3,90',VERT]],528,575,108,{lueur:T>=mA('quatre-vingt-dix')?1:0}); tab.maj(); return; }

    if(T>=q2){ ardoise(c); /* Q2 : entre 3,9 et 4 */
      if(T<r2){ droiteND20P(c,T,20,390,270,'3,9','4',{tb:n2('trois'),taille:78,pts:[[n2('nombre'),.5,'?','#c2255c']]}); et(n2('nombre'),['quel nombre',`est entre les deux${NBSP}?`],205,545,62,ROSE,{lueur:1,maxW:560}); }
      else { const a=P2('A'); li([[p2('Trois'),'3,9'],[p2("c'est"),' = '],[p2('trois',2),'3,90',BLEU]],205,75,76,{maxW:570}); droiteND20P(c,T,10,400,280,'3,90','4',{tb:p2('trois',2),taille:60,pts:[[p2('trois',3),.5,'3,95','#2b8a3e']]}); li([[p2('trois',3),'3,90 < 3,95'],[p2('quatre'),' < 4']],205,466,62,{maxW:570,lueur:T<a&&T>=p2('quatre')?1:0}); et(a,'✗ A : bien plus petit',205,570,50,ROUGE,{maxW:570}); et(P2('C'),'✗ C : avant 3,9',205,666,50,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ ardoise(c); /* Q1 : entre 7,2 et 7,3, plus près de 7,3 */
      if(T<r1){ c.fillStyle='#228be6'; c.beginPath(); c.roundRect(-85,205,580,70,10); c.fill(); canotND20P(c,40,232,.72); voilierND20P(c,400,232,.8,T); et(n1('entre'),['entre 7,2 et 7,3 km',`plus près de 7,3`].slice(0,T>=n1('plus')?2:1),205,390,60,BLEU,{maxW:570}); et(n1('quelle'),`à quelle distance${NBSP}?`,205,600,62,ROSE,{lueur:1,maxW:560}); }
      else { const b=P1('B'); droiteND20P(c,T,0,410,175,'7,2','7,3',{mil:[p1('vingt-cinq'),'7,25'],pts:[[p1('Sept'),.8,'7,28','#2b8a3e']],saut:[p1('près'),.8,1]}); et(p1('après'),'après le milieu',205,335,52,ORANGE,{maxW:570}); li([[p1('près'),'plus près de 7,3',VERT]],205,442,62,{maxW:570,lueur:T<b?1:0}); et(b,'✗ B : plus près de 7,2',205,548,50,ROUGE,{maxW:570}); et(P1('C'),'✗ C : après 7,3',205,650,50,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ ardoise(c); const a=m3('commence'), b=m3('Six'), d=m3('un'), e=m3('deux',4); tableauND20P(c,T,330,270,185,R4,[[a,'2',0],[a,'4',1],[b,'6',2],[d,'1',3]],{tV:a,tE:42,lu:{ce:T>=b&&T<d,mi:T>=d&&T<e}}); ['u','di','ce','mi'].forEach((_,i)=>{ if(T<[a,a,b,d][i]) ecrire(c,'?',330+(i-1.5)*185,275,110,'rgba(248,249,250,.35)'); }); et(m3('Entre'),['entre 2,4','et 2,5'],930,250,62,BLEU,{maxW:400}); li([[e,`2,461${NBSP}km`,VERT]],930,460,96,{maxW:440,lueur:1});
      droiteND20P(c,T,60,620,590,'2,4','2,5',{taille:60,pts:[[e,.61,'2,461','#2b8a3e']]}); if(T>=e) voilierND20P(c,930,665,.62,T); tab.maj(); return; }

    if(T>=l2){ ardoise(c); radioND20P(c,T,30,175,185); et(m2('Indice'),'indice 2',330,95,66,ROSE); et(m2('trois'),'3 chiffres après la virgule',700,225,62,BLEU,{maxW:860}); const a=m2('centièmes'), b=m2('millièmes'); tableauND20P(c,T,528,520,200,R4,[[m2('six'),'6',2],[m2('un'),'1',3]],{tE:44,lu:{ce:T>=a&&T<b,mi:T>=b}}); tab.maj(); return; }

    if(T>=l1){ merND20P(c,T,330); radioND20P(c,T,10,175,185); et(m1('Indice'),'indice 1',330,85,66,ROSE); et(m1('entre'),'entre 2,4 et 2,5 km',655,205,72,BLEU,{maxW:860}); canotND20P(c,20,420,.8); voilierND20P(c,1050,420,.75,T); c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(-60,455,1180,235,16); c.fill(); droiteND20P(c,T,60,996,560,'2,4','2,5',{tb:m1('deux'),taille:84}); if(T>=m1('entre')) ecrire(c,'?',528,633,84,'#ffd43b'); tab.maj(); return; }

    /* l'accroche : le port, Nina, son canot, la radio */
    merND20P(c,T,330); c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(960,120,56,215,4); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(962,178,52,36); c.fillRect(962,256,52,36); c.beginPath(); c.roundRect(950,86,76,40,8); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(800,328,380,34);
    canotND20P(c,690,560+5*Math.sin(T*1.8),1.55); c.fillStyle='#adb5bd'; c.fillRect(-120,600,560,120); c.fillStyle='#ced4da'; c.fillRect(-120,588,560,22); const d=6*Math.sin(T*3); c.strokeStyle='#e8bd84'; c.lineWidth=11; c.beginPath(); c.moveTo(262,372+d); c.quadraticCurveTo(350,500,474,478); c.stroke();
    persoND20P(c,165,690,1.08,{peau:'#8d5524',haut:'#f76707',bas:'#f76707',combi:1,bandes:1,bottes:1,coupe:'chignon',cheveux:'#1a1009',mains:[[-74,-250],[90,-294+d]]}); c.fillStyle='#ffd43b'; c.strokeStyle='#7c5a00'; c.lineWidth=4; for(const X of [104,174]){ c.beginPath(); c.roundRect(X,290,52,140,12); c.fill(); c.stroke(); } c.fillStyle='#212529'; c.fillRect(104,352,122,12); if(T>=m0('radio')) radioND20P(c,T,-5,548,142); et(m0('Nina'),'Nina',8,60,60,ROSE); et(m0('sauveteuse'),'sauveteuse en mer',440,60,60,VERT); et(m0('canot'),'le canot',720,658,50,ORANGE); et(m0('radio'),'la radio',-8,655,38,BLEU); if(T>=m0('voilier')) voilierND20P(c,535,378,.62,T); tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Entre 7,2 et 7,3 km,',n1('entre'),n1('sept'),n1('et'),n1('sept',2),n1('kilomètres')),ph(`plus près de 7,3${NBSP}?`,n1('plus'),n1('près'),n1('de'),n1('sept',3))],['7,28','7,22','7,38'],[ph('7,28 est après',p1('Sept'),p1('est'),p1('après')),ph('le milieu, 7,25',p1('le'),p1('milieu'),p1('sept',3))]),
    question('05-question','05b-reponse','B',[ph('Quel nombre est',n2('Quel'),n2('nombre'),n2('est')),ph(`entre 3,9 et 4${NBSP}?`,n2('entre'),n2('trois'),n2('et'),n2('quatre'))],['3,09','3,95','3,5'],[ph('3,95 est juste',p2('trois',3),p2('est'),p2('juste')),ph('après 3,90',p2('après'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'Entre 2,4 et 2,5&nbsp;:<br>quel nombre<br>mystère&nbsp;?');
  return { clips,FIN,titre:"Le canot de la sauveteuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
