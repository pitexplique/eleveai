/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 10 : « La cagette de la vendangeuse » (micro decimal_lire), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-lire-decimal-paysage.json.
   Rose pèse sa cagette : 12,375 kg = 12 unités et 375 millièmes ; 9,08 : le 0 garde la place des dixièmes.
   Q1 : 8 unités et 46 millièmes ? A 8,46, B 8,046, C 8,406 → B. Q2 : 15,07 ? A et 7 dixièmes, B et 7 millièmes, C et 7 centièmes → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND10P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND10P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND10P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND10P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND10P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND10P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND10P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND10P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND10P(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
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
function craieLND10P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND10P(c,txt,0,0,taille,'','',false); texteVND10P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND10P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une BALANCE de plateforme : (x, yBas) = le milieu du pied, w = la largeur du plateau ; l'écran affiche txt (rien si null) ; renvoie le haut du plateau */
function balanceND10P(c,x,yBas,w,txt,{taille=w*.2,coul='#8ce99a'}={}){ const h=w*.36; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.42,yBas-h,w*.84,h,14); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-w/2,yBas-h-w*.07,w,w*.09,8); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.82,w*.72,h*.66,10); c.fill();
  if(txt){ const l=texteVND10P(c,txt,0,0,taille,'','',false), k=Math.min(1,w*.66/l); texteVND10P(c,txt,x-l*k/2,yBas-h*.47,taille*k,coul,'#ff8787'); } return yBas-h-w*.07; }
/* Une GRAPPE de raisin, (x, y) = le haut, s = l'échelle (≈ 100 px de haut à s = 1) */
function grappeND10P(c,x,y,s,coul='#7048e8'){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(0,-14); c.lineTo(0,6); c.stroke(); c.strokeStyle='rgba(30,10,70,.55)'; c.lineWidth=2.5;
  [4,5,4,3,2,1].forEach((n,j)=>{ for(let i=0;i<n;i++){ c.fillStyle=coul; c.beginPath(); c.arc((i-(n-1)/2)*19,12+j*15,11,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc((i-(n-1)/2)*19-3,8+j*15,3,0,7); c.fill(); } }); c.restore(); }
/* Une CAGETTE de bois à claire-voie, (x, yBas) ; pleine = les grappes dépassent */
function cagetteND10P(c,x,yBas,w,pleine=1){ const h=w*.34; if(pleine) for(let k=0;k<5;k++) grappeND10P(c,x+(k-2)*w*.18,yBas-h-w*.13+(k%2)*w*.03,w/330,k%2?'#845ef7':'#5f3dc4');
  c.fillStyle='#e0b070'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; for(let j=0;j<3;j++){ c.beginPath(); c.roundRect(x-w/2,yBas-h+j*h*.36,w,h*.28,4); c.fill(); c.stroke(); } for(const d of [-.46,0,.46]){ c.beginPath(); c.roundRect(x+d*w-w*.035,yBas-h-4,w*.07,h+6,4); c.fill(); c.stroke(); } }
/* Un CEP de vigne : tronc, feuilles d'automne, grappes */
function cepND10P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#6b4423'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-16,-70,4,-140); c.stroke(); c.lineWidth=9; c.beginPath(); c.moveTo(-110,-158); c.quadraticCurveTo(0,-128,110,-162); c.stroke();
  for(let k=0;k<15;k++){ const a=Math.sin(k*12.9)*437.5, u=a-Math.floor(a), xx=-118+(k%8)*34, yy=-214+Math.floor(k/8)*46+u*16; c.fillStyle=['#e8590c','#f59f00','#94a13a','#c92a2a'][k%4]; c.strokeStyle='rgba(60,30,0,.4)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(xx,yy-25); for(let j=1;j<=10;j++){ const r=j%2?15:27, t=-Math.PI/2+j*Math.PI/5; c.lineTo(xx+Math.cos(t)*r,yy+Math.sin(t)*r); } c.closePath(); c.fill(); c.stroke(); }
  grappeND10P(c,-70,-146,.8); grappeND10P(c,10,-136,.85,'#5f3dc4'); grappeND10P(c,80,-150,.75); c.restore(); }

FILMS['lire-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.12, '01-lire':13.72, '02-rangs':11.57, '03-zero':10.61, '04-question':21.21, '04b-reponse':15.88, '05-question':19.64, '05b-reponse':16.05, '06-appris':15.05, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['lire-decimal'];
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
  const finTitre=m0('Rose')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND10P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND10P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      craieLND10P(c,T,mA('dixièmes'),'1er rang après la virgule : dixièmes',-60,130,56,'#63e6be'); craieLND10P(c,T,mA('centièmes'),'2e rang : centièmes',-60,215,56,'#e599f7'); craieLND10P(c,T,mA('millièmes'),'3e rang : millièmes',560,215,56,'#ffe066',600);
      li([[mA('Douze'),'12,375'],[mA("c'est"),' = '],[mA('douze',2),'12 unités',BLEU],[mA('et'),' et '],[mA('trois',2),'375 millièmes',ORANGE]],528,395,78,{maxW:1200,lueur:T>=mA('millièmes',2)?1:0});
      et(mA('zéro'),"un 0 garde la place d'un rang vide",528,585,62,ROUGE,{maxW:1180});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 15,07 kg, en unités ; réponse : 15 unités et 7 centièmes */
      ardoise(c);
      if(T<r2){ const t=n2('quinze'); const h=balanceND10P(c,205,600,500,T>=t?`15,07${NBSP}kg`:null,{taille:104}); cagetteND10P(c,205,h,380); et(n2('dire'),`en unités${NBSP}?`,205,125,62,ROSE,{lueur:1}); }
      else { const tz=p2('zéro'), ts=p2('sept'), tb=P2('B'), tm=p2('millièmes');
        tableauND10P(c,T,205,235,106,['d','u','di','ce','mi'],[[r2,'1',0],[r2,'5',1],[r2,'0',2],[r2,'7',3]],{tE:36,lu:{di:T>=tz&&T<ts,ce:T>=ts&&T<P2('A'),mi:T>=tm}});
        li([[p2('Quinze'),'15 unités',BLEU],[p2('et',2),' et '],[p2('sept',2),'7 centièmes',VERT]],205,385,62,{maxW:570,lueur:T>=p2('sept',2)&&T<P2('A')?1:0});
        et(P2('A'),'✗ A : le 0 oublié',205,515,54,ROUGE,{maxW:570}); et(tb,'✗ B : 3e rang, millièmes',205,630,54,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : le carnet du chef de vigne ; réponse : 8,046 */
      ardoise(c);
      if(T<r1){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-60,60,530,330,16); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(let y=125;y<380;y+=52){ c.beginPath(); c.moveTo(-40,y); c.lineTo(450,y); c.stroke(); } c.fillStyle='#e03131'; c.fillRect(-60,60,530,20); c.fillStyle='#495057'; for(let k=0;k<9;k++){ c.beginPath(); c.arc(-25+k*58,70,9,0,7); c.fill(); }
        if(T>=n1('huit')) ecrire(c,'8 unités',205,185,84,BLEU); if(T>=n1('quarante-six')-.2) ecrire(c,'et 46 millièmes',205,307,60,ORANGE);
        cagetteND10P(c,28,640,220); et(n1('Comment'),`en chiffres${NBSP}?`,335,590,44,ROSE,{lueur:1}); }
      else { const t3=p1('trois'), ts=p1('six'), th=p1('Huit'), tA=P1('A'), tC=P1('C');
        tableauND10P(c,T,200,235,138,['u','di','ce','mi'],[[r1,'8',0],[t3,'0',1],[t3,'4',2],[ts,'6',3]],{tE:40,lu:{mi:T>=ts&&T<th}});
        li([[r1,'46 millièmes',ORANGE],[th,' → '],[th,'8,046',VERT]],205,400,66,{maxW:570,lueur:T>=th&&T<tA?1:0});
        et(tA,'✗ A : 46 centièmes',205,525,54,ROUGE,{maxW:570}); et(tC,'✗ C : 406 millièmes',205,635,54,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : 9,08 : le zéro garde la place */
      ardoise(c); const tn=m3('neuf'), tz=m3('zéro',2); const h=balanceND10P(c,110,650,360,T>=tn?`9,08${NBSP}kg`:null,{taille:82}); cagetteND10P(c,110,h,230);
      if(T>=m3('neuf',2)) tableauND10P(c,T,745,300,220,['u','di','ce'],[[m3('neuf',2),'9',0],[m3('neuf',2),'0',1],[m3('huit',2),'8',2]],{tE:46,tV:m3('neuf',2),lu:{di:T>=tz}});
      if(T<tz) li([[m3('neuf',2),'9 unités',BLEU],[m3('et'),' et '],[m3('huit',2),'8 centièmes','#9c36b5']],745,520,66,{maxW:780}); else et(tz,'le 0 garde la place',745,505,62,ROUGE,{lueur:1}); et(m3('aucun'),'aucun dixième',745,630,62,VERT);
      tab.maj(); return; }

    if(T>=l2){ /* 02 : le tableau des rangs */
      ardoise(c); const td=m2('dernier'), tD=m2('Douze');
      et(m2('Trois'),'3 chiffres après la virgule',700,55,52,ORANGE);
      tableauND10P(c,T,528,345,190,['d','u','di','ce','mi'],[[l2-.1,'1',0],[l2-.1,'2',1],[l2-.1,'3',2],[l2-.1,'7',3],[l2-.1,'5',4]],{tE:44,lu:{mi:T>=td&&T<tD,di:T>=m2('Trois')&&T<td,ce:T>=m2('Trois')&&T<td}});
      li([[tD,'12,375'],[m2("c'est"),' = '],[m2('douze',2),'12 unités',BLEU],[m2('et'),' et '],[m2('trois',3),'375 millièmes',ORANGE]],528,590,76,{maxW:1200,lueur:T>=m2('millièmes',2)?1:0});
      tab.maj(); return; }

    if(T>=l1){ /* 01 : la balance affiche 12,375 kg ; la partie entière, la partie décimale */
      ardoise(c); const td=m1('douze'), tA=m1('Avant'), tp=m1('Après'); const h=balanceND10P(c,120,650,390,T>=td?`12,375${NBSP}kg`:null,{taille:78}); cagetteND10P(c,120,h,290);
      if(T>=td){ const a=T>=tA?'#74c0fc':'#f8f9fa', b=T>=tp?'#ffa94d':'#f8f9fa'; if(T>=tA&&T<tp){ c.fillStyle='rgba(116,192,252,.2)'; c.beginPath(); c.roundRect(395,50,235,200,18); c.fill(); } if(T>=tp){ c.fillStyle='rgba(255,169,77,.2)'; c.beginPath(); c.roundRect(690,50,345,200,18); c.fill(); }
        ecrire(c,'12',512,150,180,a); ecrire(c,',',660,150,215,'#ff6b6b'); ecrire(c,'375',862,150,180,b); }
      et(m1('partie'),'la partie entière',560,330,56,BLEU); et(m1('douze',3),`12${NBSP}kg`,560,430,62,BLEU); et(m1('trois',2),'375 millièmes',760,570,76,ORANGE,{lueur:1});
      tab.maj(); return; }

    /* l'accroche : la vigne en automne, Rose et sa cagette */
    c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,400); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1070,90,48,0,7); c.fill(); c.fillStyle='#d9b45b'; c.beginPath(); c.moveTo(-120,330); c.quadraticCurveTo(200,210,560,300); c.quadraticCurveTo(900,230,1180,310); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill();
    c.strokeStyle='#b5762a'; c.lineWidth=9; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(-120,372+k*9); c.quadraticCurveTo(500,330+k*12,1180,352+k*9); c.stroke(); } c.fillStyle='#b98a4b'; c.fillRect(-120,520,1300,200);
    cepND10P(c,10,640,1.35); cepND10P(c,690,600,1.05);
    const d=8*Math.sin(T*3); persoND10P(c,330,706,1.02,{peau:'#e0ac69',haut:'#e64980',bas:'#495057',bottes:1,chauss:'#5c4a2e',coiffe:'paille',coupe:'long',cheveux:'#7a4a1d',gants:'#f1c27d',mains:[[-128,-318+d],[96,-262]]});
    c.save(); c.translate(199,382+d); c.rotate(-2.5); c.strokeStyle='#c92a2a'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(30,-10); c.moveTo(0,8); c.lineTo(30,10); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(30,-10); c.lineTo(56,5); c.moveTo(30,10); c.lineTo(56,-5); c.stroke(); c.restore(); grappeND10P(c,430,452,.75);
    cagetteND10P(c,545,700,215); const h=balanceND10P(c,960,700,270,T>=m0('gramme')?`12,375${NBSP}kg`:null,{taille:54}); cagetteND10P(c,960,h,200);
    et(m0('Rose'),'Rose',345,62,62,ROSE); et(m0('vendangeuse'),'vendangeuse',690,62,58,VERT); et(m0('cagette'),'la cagette',610,548,46,ORANGE); et(m0('balance'),'la balance',960,420,48,BLEU);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[ph('Huit unités et',n1('huit'),n1('unités'),n1('et')),ph('quarante-six millièmes.',n1('quarante-six'),n1('millièmes')),ph('Comment s\'écrit',n1('Comment'),n1("s'écrit")),ph(`ce nombre${NBSP}?`,n1('ce'),n1('nombre'))],['8,46','8,046','8,406'],[ph('8 unités',p1('Huit')),ph('et 46 millièmes',p1('Huit'))]),
    question('05-question','05b-reponse','C',[ph('Comment dire 15,07',n2('Comment'),n2('dire'),n2('dire')),ph(`en unités${NBSP}?`,n2('en'),n2('unités'))],['15 unités et<br>7 dixièmes','15 unités et<br>7 millièmes','15 unités et<br>7 centièmes'],[ph('15,07 : le 7 est',p2('sept')),ph('aux centièmes',p2('centièmes'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-rangs')-.3,'12,375&nbsp;kg&nbsp;:<br>comment<br>le lire&nbsp;?');
  return { clips,FIN,titre:"La cagette de la vendangeuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
