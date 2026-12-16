/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 11 : « La peinture du carrossier » (micro decimal_fraction), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-fraction-decimale-paysage.json.
   Hugo mesure sa peinture : 35/100 mm = 0,35 mm ; sur 10 : 1 chiffre après la virgule, sur 100 : 2, sur 1 000 : 3 ; 245/100 = 2,45.
   Q1 : 4/1000 ? A 0,04, B 0,4, C 0,004 → C. Q2 : 1,06 ? A 106/100, B 16/100, C 106/10 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND11P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND11P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND11P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND11P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND11P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND11P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND11P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND11P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération décimal : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi c d u di ce mi ;
   chif = [[t, 'chiffre', colonne, vers?, t0?, t1?, couleur?], …] (vers = la colonne où il glisse entre t0 et t1) ; tV = la virgule, en rouge, entre unités et dixièmes ;
   lu = {rang: 0 ou 1} éclaire une colonne. Les noms des rangs sont sur deux étages quand les colonnes sont étroites. */
function tableauND11P(c,T,x,y,w,rangs,chif,{tV=0,lu={},tE=42}={}){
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
function craieLND11P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND11P(c,txt,0,0,taille,'','',false); texteVND11P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND11P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une fraction empilée, pour les choix de la carte (HTML) */
function fracHND11P(n,d,k=.86){ return `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:${k}em;margin:2px 6px"><span style="padding:0 8px 2px;border-bottom:5px solid currentColor">${n}</span><span style="padding-top:2px">${d}</span></span>`; }
/* Une PORTIÈRE de voiture, (x, y) = le coin haut gauche de la tôle, s = l'échelle (≈ 430 × 420) ; bosse : cabossée ; vernis : 0 → 1, un reflet brillant */
function portiereND11P(c,x,y,s,coul,{bosse=0,vernis=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#343a40'; c.beginPath(); c.moveTo(20,160); c.lineTo(120,6); c.lineTo(424,6); c.lineTo(424,160); c.closePath(); c.fill(); c.fillStyle='#bfe3ff'; c.beginPath(); c.moveTo(52,152); c.lineTo(134,26); c.lineTo(402,26); c.lineTo(402,152); c.closePath(); c.fill();
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(6,150); c.lineTo(430,150); c.lineTo(430,400); c.quadraticCurveTo(430,418,410,418); c.lineTo(40,418); c.quadraticCurveTo(2,330,6,150); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.28)'; c.lineWidth=5; c.beginPath(); c.moveTo(14,238); c.lineTo(426,226); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(330,176,74,24,12); c.fill();
  if(bosse){ c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(150,315,72,46,.3,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.beginPath(); c.moveTo(96,300); c.lineTo(140,322); c.lineTo(170,296); c.lineTo(206,334); c.stroke(); }
  if(vernis>0){ c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(60,270); c.lineTo(60+330*vernis,258); c.moveTo(90,310); c.lineTo(90+200*vernis,303); c.stroke(); } c.restore(); }
/* La JAUGE d'épaisseur, posée sur la tôle : (x, y) = la pointe ; écran au-dessus */
function jaugeND11P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-12,-36,24,36,6); c.fill(); c.stroke(); c.fillStyle='#f59f00'; c.beginPath(); c.roundRect(-52,-190,104,156,18); c.fill(); c.stroke(); c.fillStyle='#d3f9d8'; c.beginPath(); c.roundRect(-40,-176,80,52,8); c.fill(); c.stroke(); c.fillStyle='#343a40'; for(const [a,b] of [[-22,-96],[22,-96],[0,-64]]){ c.beginPath(); c.arc(a,b,11,0,7); c.fill(); } c.restore(); }
/* Le PISTOLET à peinture : (x, y) = la poignée, il souffle vers la droite si d > 0 */
function pistoletND11P(c,x,y,s,d=1,souffle=0){ c.save(); c.translate(x,y); c.scale(s*d,s); c.strokeStyle='#212529'; c.lineWidth=4; if(souffle){ c.fillStyle='rgba(28,126,214,.28)'; c.beginPath(); c.moveTo(76,-44); c.lineTo(190,-100); c.lineTo(190,14); c.closePath(); c.fill(); } c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-12,-40,26,74,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-22,-58,98,28,10); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-6,-58); c.lineTo(-22,-112); c.lineTo(44,-112); c.lineTo(28,-58); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un carré de 100 cases (une unité) : n cases coloriées, (x, y) = le coin haut gauche */
function centND11P(c,x,y,t,n){ const p=t/10; c.fillStyle='#fff4e6'; c.fillRect(x,y,t,t); c.fillStyle='#74c0fc'; for(let k=0;k<n;k++) c.fillRect(x+Math.floor(k/10)*p,y+(k%10)*p,p,p); c.strokeStyle='rgba(24,100,171,.55)'; c.lineWidth=1.5; c.beginPath(); for(let k=1;k<10;k++){ c.moveTo(x+k*p,y); c.lineTo(x+k*p,y+t); c.moveTo(x,y+k*p); c.lineTo(x+t,y+k*p); } c.stroke(); c.strokeStyle='#1864ab'; c.lineWidth=5; c.strokeRect(x,y,t,t); }

FILMS['fraction-decimale']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.25, '01-couche':8.32, '02-regle':15.87, '03-unite':7.32, '04-question':19.245, '04b-reponse':14.3, '05-question':18.16, '05b-reponse':16.445, '06-appris':16.375, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-decimale'];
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
  const finTitre=m0('Hugo')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND11P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND11P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      craieLND11P(c,T,mA('dix'),'sur 10 : 1 chiffre après la virgule',-40,125,62,'#63e6be'); craieLND11P(c,T,mA('cent'),'sur 100 : 2 chiffres',-40,225,62,'#e599f7'); craieLND11P(c,T,mA('mille'),`sur 1${NBSP}000 : 3 chiffres`,-40,325,62,'#ffe066');
      li([[mA('Trente-cinq'),['35','100']],[mA('zéro'),' = '],[mA('zéro'),'0,35',VERT]],205,545,96,{maxW:560}); li([[mA('Quatre'),['4','1000']],[mA('zéro',2),' = '],[mA('zéro',2),'0,004',VERT]],835,545,96,{maxW:600});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : l'apprêt, 1,06 mm ; réponse : 106/100 */
      ardoise(c);
      if(T<r2){ portiereND11P(c,-40,235,1.1,'#adb5bd',{vernis:T>=n2('couche')?Math.min(1,(T-n2('couche'))/1.2):0}); pistoletND11P(c,60,470,1.15,1,T<n2('un')?1:0); et(n2("d'apprêt"),"l'apprêt",205,40,48,'#495057'); et(n2('un'),`1,06${NBSP}mm`,205,158,86,BLEU,{lueur:1,maxW:400}); if(T>=n2('Quelle')) li([[n2('Quelle'),'1,06 = ?',ROSE]],205,640,72); }
      else { const t2=p2('Deux'), tu=p2('Un'), tB=P2('B'), tC=P2('C');
        tableauND11P(c,T,205,160,180,['u','di','ce'],[[r2,'1',0],[r2,'0',1],[r2,'6',2]],{tE:34,lu:{di:T>=t2&&T<tu,ce:T>=t2&&T<tu}});
        li([[tu,'1,06'],[p2("c'est"),' = '],[p2('cent'),['106','100'],VERT]],205,355,74,{lueur:T>=p2('cent')&&T<tB?1:0});
        li([[tB,'✗ B : '],[p2('oublie'),['16','100']],[p2('oublie'),' = 0,16']],205,512,54,{coul:ROUGE,maxW:570}); li([[tC,'✗ C : '],[p2('cent',2),['106','10']],[p2('dix'),' = 10,6']],205,641,54,{coul:ROUGE,maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : le vernis, 4/1000 mm ; réponse : 0,004 */
      ardoise(c);
      if(T<r1){ portiereND11P(c,-40,235,1.1,'#1c7ed6',{vernis:T>=n1('vernis')?Math.min(1,(T-n1('vernis'))/1.2):0}); jaugeND11P(c,90,520,1.1); et(n1('vernis'),'le vernis',205,38,46,BLEU); li([[n1('quatre'),['4','1000']],[n1('millimètre'),` mm`]],205,160,72,{lueur:1}); if(T>=n1('Quel')) li([[n1('Quel'),['4','1000'],ROSE],[n1('Quel'),' = ?',ROSE]],300,625,62); }
      else { const t3=p1('trois'), z1=p1('Zéro'), z2=p1('zéro',2), t4=p1('quatre'), tz=p1('zéro',3), tA=P1('A'), tB=P1('B');
        tableauND11P(c,T,200,225,138,['u','di','ce','mi'],[[tz,'0',0],[z1,'0',1],[z2,'0',2],[t4,'4',3]],{tE:40,tV:t3,lu:{di:T>=t3&&T<tz,ce:T>=t3&&T<tz,mi:T>=t3&&T<tz}});
        li([[r1,['4','1000']],[tz,' = '],[tz,'0,004',VERT]],205,410,80,{lueur:T>=tz&&T<tA?1:0});
        li([[tA,'✗ A : '],[p1('quatre',3),['4','100']]],58,600,58,{coul:ROUGE,maxW:290}); li([[tB,'✗ B : '],[p1('quatre',4),['4','10']]],368,600,58,{coul:ROUGE,maxW:290}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : 100 centièmes = 1 unité ; 245/100 = 2,45 */
      ardoise(c); const t2=m3('deux'), tC=m3('Cent',2), tu=m3('une'), tf=m3('deux',2);
      for(let j=0;j<3;j++) if(T>=t2+j*.3) centND11P(c,90+j*320,330,235,j<2?100:45);
      if(T>=tu) for(let j=0;j<2;j++) et(tu+j*.2,'1',207+j*320,635,70,BLEU,{lueur:T<tf?1:0});
      if(T<tf) li([[tC,['100','100'],BLEU],[tu,' = 1',BLEU]],830,165,90); li([[t2,['245','100']],[tf,' = '],[tf,'2,45',VERT]],T<tf?280:528,165,T<tf?90:112,{lueur:T>=tf?1:0});
      tab.maj(); return; }

    if(T>=l2){ /* 02 : le dénominateur dit le nombre de chiffres après la virgule */
      ardoise(c); const L=[[m2('dix'),'sur 10 : ',m2('un'),'1 chiffre',['7','10'],'0,7',m2('Sept'),m2('zéro'),'#0b7285'],[m2('cent'),'sur 100 : ',m2('deux'),'2 chiffres',['35','100'],'0,35',m2('deux'),m2('deux'),'#9c36b5'],[m2('mille'),`sur 1${NBSP}000 : `,m2('trois'),'3 chiffres',['125','1000'],'0,125',m2('Cent',2),m2('zéro',2),'#b35c00']];
      if(T<m2('dix')) et(m2('nombre'),['le dénominateur dit le nombre','de chiffres après la virgule'],528,330,66,ORANGE);
      L.forEach(([t,a,tb,b,fr,d,tf,td,cl],j)=>{ const y=125+j*232; li([[t,a],[tb,b,cl]],195,y,62,{maxW:580}); li([[tf,fr],[td,' = '],[td,d,cl]],830,y,92,{maxW:610}); });
      tab.maj(); return; }

    if(T>=l1){ /* 01 : la première couche, 35/100 mm = 0,35 mm */
      ardoise(c); portiereND11P(c,-70,200,1.05,'#1c7ed6'); jaugeND11P(c,150,480,1.15); et(m1('couche'),'la 1re couche',160,90,56,BLEU);
      li([[m1('trente-cinq'),['35','100']],[m1('millimètre'),' mm']],790,225,130,{lueur:T<m1('décimal')?1:0}); li([[m1('zéro'),'= 0,35'],[m1('zéro'),' mm']],790,505,130,{coul:VERT,lueur:1,maxW:700});
      tab.maj(); return; }

    /* l'accroche : l'atelier de carrosserie */
    c.fillStyle='#dee2e6'; c.fillRect(-120,0,1300,560); c.fillStyle='#868e96'; c.fillRect(-120,540,1300,180); c.strokeStyle='#ced4da'; c.lineWidth=5; for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(-60+k*200,0); c.lineTo(-60+k*200,540); c.stroke(); }
    c.fillStyle='#495057'; c.fillRect(-105,330,190,18); for(const [x,cl] of [[-75,'#e03131'],[-20,'#fcc419'],[35,'#2b8a3e']]){ c.fillStyle=cl; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(x-22,272,44,58,5); c.fill(); c.stroke(); }
    c.strokeStyle='#343a40'; c.lineWidth=14; c.beginPath(); c.moveTo(560,700); c.lineTo(620,560); c.moveTo(1010,700); c.lineTo(950,560); c.stroke(); const rep0=T>=m0('repeint'); portiereND11P(c,520,165,1.15,rep0?'#1c7ed6':'#adb5bd',{bosse:rep0?0:1});
    const d=10*Math.sin(T*(rep0?2:6)); persoND11P(c,330,706,1.06,{peau:'#8d5a35',haut:'#f8f9fa',bas:'#f1f3f5',combi:1,coiffe:'casquette',cheveux:'#1c1410',masque:1,gants:'#1c7ed6',mains:[[-82,-244],rep0?[126,-300+d]:[208,-236+d]]});
    if(rep0) pistoletND11P(c,466,384+d,1,1,1); else { c.fillStyle='#e8590c'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(532,432+d,84,30,8); c.fill(); c.stroke(); }
    et(m0('Hugo'),'Hugo',305,72,62,BLEU); et(m0('carrossier'),'carrossier',625,72,58,VERT); if(T>=m0('jauge')){ jaugeND11P(c,800,515,1.15); et(m0('jauge'),'sa jauge : en mm',860,630,56,ORANGE); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[ph('Quatre millièmes :',n1('quatre'),n1('millièmes')),ph('quel nombre',n1('Quel'),n1('nombre')),ph(`décimal${NBSP}?`,n1('décimal'))],['0,04','0,4','0,004'],[ph(`sur 1${NBSP}000 : 3 chiffres`,p1('Sur'),p1('mille'),p1('trois'),p1('trois')),ph('après la virgule',p1('après'),p1('la'),p1('virgule'))]),
    question('05-question','05b-reponse','A',[ph('1,06 : quelle fraction',n2('un'),n2('Quelle'),n2('Quelle'),n2('fraction')),ph(`décimale${NBSP}?`,n2('décimale'))],[fracHND11P(106,100,.8),fracHND11P(16,100,.8),fracHND11P(106,10,.8)],[ph('2 chiffres après la',p2('Deux'),p2('chiffres'),p2('après'),p2('la')),ph('virgule : sur 100',p2('virgule'),p2('centièmes'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-couche')-.3,'Fraction<br>ou décimal&nbsp;?');
  return { clips,FIN,titre:"La peinture du carrossier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
