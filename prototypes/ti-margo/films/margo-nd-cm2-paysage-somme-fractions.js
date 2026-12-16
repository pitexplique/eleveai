/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 12 : « Les chariots de la blanchisseuse » (micro decimal_somme_fractions), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-somme-fractions-paysage.json.
   Anaïs pèse ses chariots : 35,78 = 35 + 7/10 + 8/100 ; 12,405 = 12 + 4/10 + 5/1000 (le 0 ne s'écrit pas dans la somme).
   Q1 : 14,07 ? A 14 + 7/100, B 14 + 7/10, C 14 + 7/1000 → A. Q2 : 6 + 3/10 + 2/100 + 5/1000 ? A 6,523, B 6,325, C 6,352 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND12P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND12P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND12P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND12P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND12P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND12P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND12P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND12P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND12P(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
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
function craieLND12P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND12P(c,txt,0,0,taille,'','',false); texteVND12P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND12P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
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
function balanceND12P(c,x,yBas,w,txt,{taille=w*.2,coul='#8ce99a'}={}){ const h=w*.36; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.42,yBas-h,w*.84,h,14); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-w/2,yBas-h-w*.07,w,w*.09,8); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.82,w*.72,h*.66,10); c.fill();
  if(txt){ const l=texteVND12P(c,txt,0,0,taille,'','',false), k=Math.min(1,w*.66/l); texteVND12P(c,txt,x-l*k/2,yBas-h*.47,taille*k,coul,'#ff8787'); } return yBas-h-w*.07; }
/* Une fraction empilée, pour les choix de la carte (HTML) */
function fracHND12P(n,d,k=.86){ return `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:${k}em;margin:2px 6px"><span style="padding:0 8px 2px;border-bottom:5px solid currentColor">${n}</span><span style="padding-top:2px">${d}</span></span>`; }
/* Un CHARIOT de linge à roulettes, (x, yBas) = le sol, w = la largeur ; piles de draps pliés ; coul = les couleurs des draps */
function chariotND12P(c,x,yBas,w,coul=['#fff','#d0ebff','#fff','#ffe3e3']){ const h=w*.5; c.save(); c.translate(x,yBas); c.lineJoin='round'; c.strokeStyle='#868e96'; c.lineWidth=4; for(const sg of [-1,1]) coul.forEach((cl,k)=>{ c.fillStyle=cl; c.beginPath(); c.roundRect(sg*w*.22-w*.18,-h*1.02-w*.02-(k+1)*w*.085,w*.36,w*.085,w*.03); c.fill(); c.stroke(); });
  c.fillStyle='#74a9d8'; c.strokeStyle='#1c4f80'; c.lineWidth=5; c.beginPath(); c.moveTo(-w*.47,-h); c.lineTo(w*.47,-h); c.lineTo(w*.42,-w*.1); c.lineTo(-w*.42,-w*.1); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-w*.5,-h-w*.02,w,w*.06,6); c.fill(); c.stroke(); c.lineWidth=8; c.beginPath(); c.moveTo(w*.49,-h); c.lineTo(w*.58,-h*1.35); c.stroke(); c.fillStyle='#343a40'; for(const sg of [-.34,.34]){ c.beginPath(); c.arc(sg*w,-w*.05,w*.05,0,7); c.fill(); } c.restore(); }
/* La MACHINE à repasser les draps : deux gros rouleaux, un drap blanc en sort */
function machineND12P(c,x,y,T){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,440,360,20); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x+26,y+24,388,70,12); c.fill(); for(const [k,cl] of [[0,'#51cf66'],[1,'#ffd43b'],[2,'#ff6b6b']]){ c.fillStyle=cl; c.beginPath(); c.arc(x+66+k*52,y+59,15,0,7); c.fill(); }
  for(const [a,b] of [[0,160],[0,262]]){ c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(x+20+a,y+b-42,400,84,42); c.fill(); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let k=0;k<6;k++){ const u=((k*64+T*30)%384); c.beginPath(); c.moveTo(x+30+u,y+b-36); c.lineTo(x+22+u,y+b+36); c.stroke(); } c.strokeStyle='#495057'; c.lineWidth=6; } }
/* Un CARNET ouvert : (x, y) = le coin haut gauche */
function carnetND12P(c,x,y,w,h){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,16); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(x+3,y+3,w-6,20); c.fillStyle='#343a40'; for(let k=0;k<9;k++){ c.beginPath(); c.arc(x+w*(k+.5)/9,y+12,8,0,7); c.fill(); } }
/* Une FLÈCHE à la craie vers le bas, u de 0 à 1 */
function flecheND12P(c,x,y0,y1,u,coul){ if(u<=0) return; u=Math.min(1,u); const y=y0+(y1-y0)*u; c.strokeStyle=c.fillStyle=coul; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y-18); c.stroke(); c.beginPath(); c.moveTo(x,y); c.lineTo(x-17,y-26); c.lineTo(x+17,y-26); c.closePath(); c.fill(); }

FILMS['somme-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.145, '01-decouper':10.38, '02-rangs':6.1, '03-zero':13.015, '04-question':20.23, '04b-reponse':11.27, '05-question':22.63, '05b-reponse':13.515, '06-appris':16.78, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['somme-fractions'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:108px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Anaïs')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND12P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND12P(c,T,parts,x,y,taille,o);
    const DI='#0b7285', CE='#9c36b5', MI='#b35c00';
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      li([[mA('Trente-cinq'),'35,78'],[mA("c'est"),' = '],[mA('trente-cinq',2),'35',BLEU],[mA('plus'),' + '],[mA('sept'),['7','10'],DI],[mA('plus',2),' + '],[mA('huit'),['8','100'],CE]],528,200,96,{maxW:1180,lueur:T>=mA('huit')?1:0});
      craieLND12P(c,T,mA('dixièmes'),'1er rang après la virgule : dixièmes',-40,385,56,'#63e6be'); craieLND12P(c,T,mA('centièmes'),'2e rang : centièmes',-40,475,56,'#e599f7',540); craieLND12P(c,T,mA('millièmes'),'3e rang : millièmes',555,475,56,'#ffe066',540);
      et(mA('zéro'),"un 0 ne s'écrit pas dans la somme",528,610,62,ROUGE,{maxW:1180});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 6 + 3/10 + 2/100 + 5/1000 ; réponse : 6,325 */
      ardoise(c);
      if(T<r2){ carnetND12P(c,-80,60,580,330); li([[n2('six'),'6',BLEU],[n2('plus'),' + '],[n2('trois'),['3','10'],DI],[n2('plus',2),' +']],120,155,64,{fond:'#fff'}); if(T>=n2('deux')) li([[n2('deux'),['2','100'],CE],[n2('plus',3),' + '],[n2('cinq'),['5','1000'],MI]],225,305,64,{fond:'#fff'}); chariotND12P(c,60,670,220); if(T>=n2('Quel')) et(n2('Quel'),['quel','nombre'+NBSP+'?'],355,560,52,ROSE,{lueur:1}); }
      else { const t3=p2('Trois'), t2=p2('deux'), t5=p2('cinq'), tf=p2('six'), tA=P2('A'), tC=P2('C');
        tableauND12P(c,T,200,225,138,['u','di','ce','mi'],[[r2,'6',0],[t3,'3',1],[t2,'2',2],[t5,'5',3]],{tE:40,lu:{di:T>=t3&&T<t2,ce:T>=t2&&T<t5,mi:T>=t5&&T<tf}});
        et(tf,'6,325',205,385,88,VERT,{lueur:T<tA?1:0}); et(tA,"✗ A : lu à l'envers",205,510,54,ROUGE,{maxW:570}); et(tC,['✗ C : centièmes et','millièmes échangés'],205,634,50,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : un chariot de serviettes, 14,07 kg ; réponse : 14 + 7/100 */
      ardoise(c);
      if(T<r1){ const h=balanceND12P(c,205,600,500,T>=n1('quatorze')?`14,07${NBSP}kg`:null,{taille:104}); chariotND12P(c,190,h,290,['#ffd8a8','#fff3bf','#ffd8a8','#fff3bf']); if(T>=n1('serviettes')) et(n1('serviettes'),'des serviettes',205,90,54,ORANGE,{maxW:560}); }
      else { const tz=p1('zéro'), ts=p1('sept'), tq=p1('quatorze'), tB=P1('B'), tC=P1('C');
        tableauND12P(c,T,200,225,138,['d','u','di','ce'],[[r1,'1',0],[r1,'4',1],[r1,'0',2],[r1,'7',3]],{tE:40,lu:{di:T>=tz&&T<ts,ce:T>=ts&&T<tq}});
        li([[tq,'14,07 = '],[tq,'14',BLEU],[p1('plus'),' + '],[p1('sept',2),['7','100'],CE]],205,412,78,{maxW:570,lueur:T>=tq&&T<tB?1:0}); et(tB,'✗ B : 7 aux dixièmes',205,555,52,ROUGE,{maxW:570}); et(tC,'✗ C : 7 aux millièmes',205,655,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : 12,405 : le zéro des centièmes ne s'écrit pas dans la somme */
      ardoise(c); const t1=m3('douze'), tz=m3('zéro',2), K=T>=t1; if(K) tableauND12P(c,T,700,235,168,['d','u','di','ce','mi'],[[t1,'1',0],[t1,'2',1],[t1,'4',2],[t1,'0',3],[t1,'5',4]],{tE:44,tV:t1,lu:{ce:T>=tz}});
      chariotND12P(c,90,335,235,['#fff','#e5dbff','#fff','#e5dbff']); if(K) et(t1,`12,405${NBSP}kg`,92,68,52,BLEU);
      li([[t1,'12,405'],[m3('Douze',2),' = '],[m3('Douze',2),'12',BLEU],[m3('plus'),' + '],[m3('quatre',2),['4','10'],DI],[m3('plus',2),' + '],[m3('cinq',2),['5','1000'],MI]],528,450,96,{maxW:1180});
      et(tz,"0 centième : on ne l'écrit pas",528,635,62,ROUGE,{lueur:1});
      tab.maj(); return; }

    if(T>=l2){ /* 02 : chaque chiffre devient une fraction */
      ardoise(c); const t1=m2('premier'), t2=m2('deuxième'), td=m2('dixièmes'), tc=m2('centièmes'); const {X,bas}=tableauND12P(c,T,528,245,215,['d','u','di','ce'],[[l2-.1,'3',0],[l2-.1,'5',1],[l2-.1,'7',2],[l2-.1,'8',3]],{tE:46,lu:{di:T>=t1&&T<t2,ce:T>=t2}});
      flecheND12P(c,X(2),bas+18,bas+108,(T-td+.5)/.5,'#63e6be'); flecheND12P(c,X(3),bas+18,bas+108,(T-tc+.5)/.5,'#e599f7'); if(T>=td) fractionE(c,'7','10',X(2),580,104,{coul:'#63e6be',z:zoom(T,td,.4)}); if(T>=tc) fractionE(c,'8','100',X(3)+20,580,104,{coul:'#e599f7',z:zoom(T,tc,.4)});
      et(td,'7 dixièmes',280,560,62,DI); et(tc,'8 centièmes',280,665,62,CE);
      tab.maj(); return; }

    if(T>=l1){ /* 01 : 35,78 kg = 35 + 7/10 + 8/100 */
      ardoise(c); const t=m1('trente-cinq'); const h=balanceND12P(c,130,640,400,T>=t?`35,78${NBSP}kg`:null,{taille:84}); chariotND12P(c,120,h,260);
      et(t,'35,78',750,150,130,NOIR); li([[m1('découpe'),'= '],[m1('trente-cinq',2),'35',BLEU],[m1('plus'),' + '],[m1('sept'),['7','10'],DI],[m1('plus',2),' + '],[m1('huit'),['8','100'],CE]],750,430,118,{maxW:800,lueur:T>=m1('huit')?1:0});
      tab.maj(); return; }

    /* l'accroche : la blanchisserie */
    c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,560); c.fillStyle='#ced4da'; c.fillRect(-120,540,1300,180); c.strokeStyle='#d0ebff'; c.lineWidth=4; for(let k=0;k<11;k++){ c.beginPath(); c.moveTo(-120+k*130,0); c.lineTo(-120+k*130,540); c.stroke(); }
    machineND12P(c,-100,200,T); const d=12*Math.sin(T*2.2);
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; persoND12P(c,520,706,1.06,{peau:'#b07a4a',haut:'#63a4e0',bas:'#e9ecef',chauss:'#fff',coupe:'chignon',cheveux:'#2b1a10',tablier:'#fff',gants:'#ffd8a8',mains:[[-112,-290+d],[112,-290-d]]});
    c.fillStyle='#fff'; c.strokeStyle='#74a9d8'; c.lineWidth=5; c.beginPath(); c.moveTo(402,402+d); c.quadraticCurveTo(520,440,638,402-d); c.lineTo(626,566-d); c.quadraticCurveTo(520,598,414,566+d); c.closePath(); c.fill(); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(408,484+d); c.quadraticCurveTo(520,516,632,484-d); c.stroke();
    const h=balanceND12P(c,925,700,330,null); chariotND12P(c,915,h,230);
    et(m0('Anaïs'),'Anaïs',520,70,62,ROSE); et(m0('blanchisseuse'),'blanchisseuse',870,70,58,BLEU); et(m0('lave'),'elle lave',70,90,54,VERT); et(m0('plie'),'elle plie',70,625,54,VERT); et(m0('pèse'),'elle pèse',925,255,54,ORANGE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','A',[ph('14,07 : quelle somme',n1('quatorze'),n1('Quelle'),n1('Quelle'),n1('somme')),ph(`est égale${NBSP}?`,n1('est'),n1('égale'))],[`14 + ${fracHND12P(7,100)}`,`14 + ${fracHND12P(7,10)}`,`14 + ${fracHND12P(7,1000)}`],[ph('le 7 est',p1('sept')),ph('aux centièmes',p1('centièmes'))]),
    question('05-question','05b-reponse','B',[ph('Cette somme :',n2('Quel')),ph(`quel nombre${NBSP}?`,n2('Quel'),n2('nombre'))],['6,523','6,325','6,352'],[ph('3 dixièmes,',p2('Trois'),p2('dixièmes')),ph('2 centièmes,',p2('deux'),p2('centièmes')),ph('5 millièmes',p2('cinq'),p2('millièmes'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-decouper')-.3,'35,78&nbsp;kg<br>en somme de<br>fractions&nbsp;?');
  return { clips,FIN,titre:"Les chariots de la blanchisseuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
