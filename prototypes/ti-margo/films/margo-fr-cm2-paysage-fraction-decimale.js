/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 124 : « Les flacons de la parfumeuse » (micro fraction_decimale), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-decimale-paysage.json.
   Sarah, parfumeuse : flacon de 1 L en dixièmes (3/10), un dixième zoomé en 10 (7/100) ; 10, 100, 1 000 en bas ; 3/10 = 0,3 ; 7/100 = 0,07.
   Q1 fraction décimale ? A 45/100, B 4/5, C 10/3 → A ; Q2 3/10 = ? centièmes : A 3/100, B 13/100, C 30/100 → C.
   Graduations régulières, parts égales au pixel. Fractions EMPILÉES. Dessins propres à l'épisode (suffixe FR124P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR124P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke(); }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etFR124P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR124P, sans carton ; réduite pour tenir dans maxW */
function liFR124P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR124P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR124P(n,d){ return `<span class="frFR124P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR124P(){ return `.frFR124P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR124P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR124P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR124P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-520,80,48,8); c.fill(); c.stroke(); for(const a of [-26,0,26]){ c.beginPath(); c.arc(a,-524,24,0,7); c.fill(); c.stroke(); } c.fillRect(-38,-512,76,36); }
  if(coiffe==='casquette'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.arc(0,-462,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-468,74,12,6); c.fill(); c.stroke(); }
  if(coiffe==='chapeau'){ c.fillStyle='#8f6a3a'; c.strokeStyle='#5c4320'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-474,78,14,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-38,-526,76,54,14); c.fill(); c.stroke(); c.fillStyle='#2b8a3e'; c.fillRect(-38,-490,76,10); }
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke();
  if(tenu) tenu(c); c.restore(); }
/* L'accessoire de Ti Margo (3D, colonne « Image » du script) : 'jumelles' (autour du cou), 'gilet' (de sauvetage), 'rocher' et 'souche' (derrière lui),
   'bouteille' (d'eau, posée à ses pieds) ; petit, loin de la bouche et des yeux ; posé une fois, il le garde tout le film */
function accessoireFR124P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  if(type==='jumelles'){ tronc.add(g); const noir=toon(0x343a40), verre=toon(0x74c0fc), gris=toon(0x868e96); /* suspendues : deux tubes verticaux, gros objectifs en bas */
    for(const s of [-1,1]){ piece(g,new THREE.CylinderGeometry(.068,.088,.26,18),noir,[s*.095,.86,.32],CONTOUR_FIN);
      piece(g,new THREE.CylinderGeometry(.093,.093,.05,18),gris,[s*.095,.72,.32],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.05,.06,.06,14),gris,[s*.095,1.01,.31],CONTOUR_FIN);
      piece(g,new THREE.SphereGeometry(.07,14,10).scale(1,.25,1),verre,[s*.095,.695,.32],null);
      new Tube(g,()=>.017,noir,{seg:12,rad:6,trait:null}).maj([V3(s*.15,1.0,.3),V3(s*.2,1.08,.2),V3(s*.15,1.12,.06)]); }
    piece(g,new THREE.BoxGeometry(.08,.2,.07),noir,[0,.88,.33],null); }
  if(type==='gilet'){ tronc.add(g); const or=toon(0xff7a00), fonce=toon(0x343a40);
    piece(g,ell(.405,.47,.355),or,[0,.7,.0],CONTOUR_SOMBRE);
    const s=piece(g,new THREE.TorusGeometry(.4,.022,8,40),fonce,[0,.48,0],null); s.rotation.x=Math.PI/2; s.scale.set(1.02,.9,1);
    piece(g,new THREE.BoxGeometry(.1,.07,.04),toon(0xadb5bd),[0,.48,.335],CONTOUR_FIN); }
  if(type==='rocher'){ racine.add(g); const m=piece(g,new THREE.DodecahedronGeometry(.62,1),toon(0x868e96),[.05,.42,-.78],CONTOUR_SOMBRE); m.scale.set(1.25,.68,.8); }
  if(type==='souche'){ racine.add(g); const b=toon(0x8d5a2b);
    piece(g,new THREE.CylinderGeometry(.5,.6,.85,24),b,[.05,.425,-.8],CONTOUR_SOMBRE); piece(g,new THREE.CylinderGeometry(.47,.47,.02,24),toon(0xe8c08a),[.05,.855,-.8],null);
    piece(g,new THREE.TorusGeometry(.26,.015,6,30),b,[.05,.87,-.8],null).rotation.x=Math.PI/2; }
  if(type==='bouteille'){ racine.add(g); const v=toon(0x74c0fc,{transparent:true,opacity:.85});
    piece(g,new THREE.CylinderGeometry(.13,.13,.46,18),v,[-.62,.23,.3],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.07,.12,.1,18),v,[-.62,.51,.3],CONTOUR_FIN);
    piece(g,new THREE.CylinderGeometry(.065,.065,.07,14),toon(0x1c7ed6),[-.62,.59,.3],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.135,.135,.14,18),toon(0xffffff),[-.62,.25,.3],null); }
  if(type==='ruban'){ racine.add(g); const j=toon(0xfab005), n=toon(0x343a40); /* mètre ruban posé à ses pieds, le ruban déroulé au sol */
    piece(g,new THREE.CylinderGeometry(.2,.2,.14,22),j,[.74,.2,.45],CONTOUR_FIN).rotation.x=Math.PI/2; piece(g,new THREE.CylinderGeometry(.07,.07,.15,14),n,[.74,.2,.46],null).rotation.x=Math.PI/2;
    piece(g,new THREE.BoxGeometry(.6,.014,.08),toon(0xffe066),[1.07,.008,.45],CONTOUR_FIN); }
  if(type==='flacon'){ racine.add(g); const v=toon(0xf783ac,{transparent:true,opacity:.85});
    piece(g,new THREE.SphereGeometry(.16,18,14).scale(1,1.15,.8),v,[-.62,.18,.3],CONTOUR_FIN); piece(g,new THREE.CylinderGeometry(.045,.05,.1,12),toon(0xffd43b),[-.62,.39,.3],CONTOUR_FIN); }
  if(type==='barriere'){ racine.add(g); const b=toon(0x8f6a3a); /* une barrière de bois, derrière lui */
    for(const x of [-.9,.95]) piece(g,new THREE.BoxGeometry(.12,1.0,.12),b,[x,.5,-.75],CONTOUR_SOMBRE);
    for(const y of [.45,.82]) piece(g,new THREE.BoxGeometry(2.0,.1,.06),b,[.02,y,-.72],CONTOUR_SOMBRE); }
  if(type==='chrono'){ tronc.add(g); const n=toon(0x343a40), V3=(x,y,z)=>new THREE.Vector3(x,y,z); /* chronomètre pendu au cou, cadran tourné vers nous */
    const b=piece(g,new THREE.CylinderGeometry(.11,.11,.05,24),toon(0xadb5bd),[0,.8,.34],CONTOUR_FIN); b.rotation.x=Math.PI/2;
    const v=piece(g,new THREE.CylinderGeometry(.085,.085,.052,24),toon(0xffffff),[0,.8,.345],null); v.rotation.x=Math.PI/2;
    piece(g,new THREE.BoxGeometry(.012,.07,.01),n,[0,.825,.375],null); piece(g,new THREE.CylinderGeometry(.03,.03,.05,12),n,[0,.93,.34],CONTOUR_FIN);
    for(const s of [-1,1]) new Tube(g,()=>.012,toon(0x1c7ed6),{seg:12,rad:6,trait:null}).maj([V3(0,.95,.33),V3(s*.12,1.06,.24),V3(s*.15,1.12,.06)]); }
  return g; }
/* UN FLACON gradué (x = le milieu, yBas = le fond), w × h pour le corps, n parts, rempli de k parts (k peut être fractionnaire) ; vis = la part à éclairer */
function flaconFR124P(c,x,yBas,w,h,n,k,{lueur=0,vis=-1,lv=0,bouchon=1}={}){ const y0=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-18,y0-70,w+36,h+88,28); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.17,y0-46,w*.34,52,8); c.fill(); c.stroke();
  if(bouchon){ c.fillStyle='#e599f7'; c.beginPath(); c.roundRect(x-w*.22,y0-68,w*.44,26,8); c.fill(); c.stroke(); }
  c.fillStyle='rgba(231,245,255,.9)'; c.beginPath(); c.roundRect(x-w/2,y0,w,h,22); c.fill();
  c.save(); c.beginPath(); c.roundRect(x-w/2,y0,w,h,22); c.clip(); const hk=h*Math.min(k,n)/n; c.fillStyle='#f783ac'; c.fillRect(x-w/2,yBas-hk,w,hk);
  c.restore(); if(vis>=0&&lv>0){ c.save(); c.globalAlpha=Math.min(1,lv); c.strokeStyle='#f59f00'; c.lineWidth=6; c.strokeRect(x-w/2+4,yBas-(vis+1)*h/n,w-8,h/n-3); c.restore(); }
  c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y0,w,h,22); c.stroke();
  c.lineWidth=3; for(let i=1;i<n;i++){ const y=yBas-i*h/n; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*.28,y); c.moveTo(x+w/2-w*.28,y); c.lineTo(x+w/2,y); c.stroke(); } }
/* UNE BANDE horizontale (x = bord gauche, y = milieu), L × h, en n parts pareilles, k coloriées */
function bandeFR124P(c,x,y,L,h,n,k,coul,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.fillRect(x-10,y-h/2-10,L+20,h+20); }
  c.fillStyle='#fff'; c.fillRect(x,y-h/2,L,h); c.fillStyle=coul; c.fillRect(x,y-h/2,L*Math.min(k,n)/n,h);
  c.strokeStyle='#343a40'; c.lineWidth=2.5; for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x+i*L/n,y-h/2); c.lineTo(x+i*L/n,y+h/2); c.stroke(); } c.lineWidth=4; c.strokeRect(x,y-h/2,L,h); }
/* DES FLEURS dans un vase (sur la table) */
function vaseFR124P(c,x,yBas,coul){ c.strokeStyle='#2f9e44'; c.lineWidth=5; for(const dx of [-26,0,26]){ c.beginPath(); c.moveTo(x,yBas-60); c.lineTo(x+dx,yBas-140-Math.abs(dx)); c.stroke(); }
  for(const dx of [-26,0,26]){ const fx=x+dx, fy=yBas-140-Math.abs(dx); c.fillStyle=coul; for(let k=0;k<5;k++){ const a=k*Math.PI*2/5; c.beginPath(); c.arc(fx+Math.cos(a)*12,fy+Math.sin(a)*12,10,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(fx,fy,8,0,7); c.fill(); }
  c.fillStyle='#74c0fc'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.moveTo(x-30,yBas); c.lineTo(x-38,yBas-64); c.lineTo(x+38,yBas-64); c.lineTo(x+30,yBas); c.closePath(); c.fill(); c.stroke(); }

FILMS['fraction-decimale']=function(outils){
  const NBSP='\u00a0', MILLE='1\u00a0000';
  const DUR={"00-accroche":7.92,"01-dixiemes":8.245,"02-centiemes":8.38,"03-decimale":12.54,"04-question":16.84,"04b-reponse":11.775,"05-question":16.88,"05b-reponse":12.96,"06-appris":13.095,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-dixiemes":1.2,"02-centiemes":1.2,"03-decimale":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-decimale'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:52px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR124P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-dixiemes'), m2=M('02-centiemes'), m3=M('03-decimale'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Sarah')-.08;
  const pr=(T,t,d=.8)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR124P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR124P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR124P(c,T,mA('Dix'),`1. 10, 100, ${MILLE} en bas : fraction décimale`,-60,180,46,CR);
      liFR124P(c,T,mA('Un'),[['2. '],[[1,10]],[' = '],[[10,100]]],-60,330,46,CR);
      liFR124P(c,T,mA('Et'),[['3. '],[[3,10]],[' = 0,3   et   '],[[7,100]],[' = 0,07']],-60,480,46,CRAIE.jaune);
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : 3/10 = ? centièmes */
      if(!rep){ flaconFR124P(c,195,640,190,400,10,3); F([[n2('trois'),[3,10],ROSE],[n2('Combien'),' = '],[n2('centièmes'),['?',100],BLEU]],195,90,44,{lueur:T>=n2('centièmes')?1:0}); }
      else { flaconFR124P(c,30,430,110,270,10,3);
        for(let j=0;j<3;j++){ const y=380-j*70; bandeFR124P(c,140,y,250,50,T>=p2('dix')?10:1,T>=p2('centièmes')?10:0,'#f783ac'); if(T>=p2('centièmes')) ecrire(c,'10',415,y,32,BLEU); }
        F([[p2('trois'),`3${NBSP}×${NBSP}10`],[p2('trente'),' = 30']],265,90,40);
        F([[p2('dixièmes'),[3,10],ROSE],[p2('trente'),' = '],[p2('centièmes',2),[30,100],VERT]],195,500,40,{lueur:T>=p2('centièmes',2)?1:0});
        e(lettre('05b-reponse','A'),'✗ A : 10 fois moins',195,604,30,ROUGE,{maxW:540});
        e(lettre('05b-reponse','B'),`✗ B : + 10 au lieu de${NBSP}×${NBSP}10`,195,668,30,ROUGE,{maxW:540}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : laquelle est décimale ? */
      if(!rep){ flaconFR124P(c,195,620,170,330,10,6); e(n1('décimale'),`fraction décimale${NBSP}?`,195,120,48,ROSE,{lueur:1,maxW:560}); }
      else { const rang=[[150,[45,100],'A','100 en bas',VERT,lettre('04b-reponse','A')],[350,[4,5],'B','5 en bas',ROUGE,lettre('04b-reponse','B')],[550,[10,3],'C','10 est en haut',ROUGE,lettre('04b-reponse','C')]];
        for(const [y,fr,L,txt,co,t] of rang){ if(T<t) continue; const dA=L==='A'&&T>=p1('cent'), hC=L==='C'&&T>=p1('haut');
          F([[t,L+' : '],[t,fr,null,hC?ROUGE:null,dA?VERT:null]],38,y,56,{lueur:dA?1:0});
          e(t,(L==='A'?'✓ ':'✗ ')+txt,300,y,30,co,{maxW:270}); }
      }
    } else if(T>=l3){ clair(c); /* 10, 100, 1 000 en bas */
      F([[m3('dix'),['…',10],BLEU],[m3('cent'),'     '],[m3('cent'),['…',100],BLEU],[m3('mille'),'     '],[m3('mille'),['…',MILLE],BLEU]],520,150,54);
      e(m3('décimale'),`en bas 10, 100 ou ${MILLE} : fraction décimale`,520,300,40,VERT,{maxW:1000,lueur:1});
      F([[m3('Trois'),[3,10],ROSE],[m3('zéro'),' = 0,3']],520,450,52,{lueur:T>=m3('trois')?1:0});
      F([[m3('Sept'),[7,100],ROSE],[m3('zéro',2),' = 0,07']],520,610,52,{lueur:T>=m3('sept')?1:0});
    } else if(T>=l2){ clair(c); /* un dixième zoomé, recoupé en 10 : les centièmes */
      const lv=pr(T,m2('chaque'),.5), k=T>=m2('Sept')?.7*pr(T,m2('Sept'),.8):0;
      flaconFR124P(c,180,680,180,440,10,k,{vis:0,lv});
      c.save(); c.setLineDash([10,8]); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(270,636); c.lineTo(420,320); c.moveTo(270,680); c.lineTo(420,440); c.stroke(); c.restore();
      bandeFR124P(c,420,380,580,120,T>=m2('cent')?10:1,T>=m2('Sept')?7*pr(T,m2('Sept'),.8):0,'#f783ac',{lueur:lv*(T<m2('Sept')?1:0)});
      e(m2('cent'),'1 L = 100 petites parts',710,90,40,BLEU,{maxW:600});
      F([[m2('centième'),'1 petite part = '],[m2('centième'),[1,100],BLEU]],710,210,40);
      F([[m2('centièmes'),[7,100],ROSE],[m2('centièmes'),' de litre']],710,560,48,{lueur:T>=m2('centièmes')?1:0});
    } else if(T>=l1){ clair(c); /* 1 L en dixièmes : 3/10 */
      flaconFR124P(c,330,680,220,460,10,pr(T,m1('remplit'),1.4)*3);
      e(m1('litre'),'1 L',330,120,44,BLEU); e(m1('dix'),'10 parts pareilles',760,180,42,VERT,{maxW:560});
      F([[m1('trois'),[3,10],ROSE],[m1('litre',2),' de litre']],760,380,56,{lueur:T>=m1('dixièmes')?1:0});
      e(m1('dixièmes'),'trois dixièmes',760,540,42,ROSE,{maxW:560});
    } else { /* l'accroche : l'atelier, Sarah verse dans le grand flacon */
      c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffe3e3'; c.fillRect(-120,0,1300,40);
      c.fillStyle='#d0ebff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(760,70,300,220,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(910,70); c.lineTo(910,290); c.stroke();
      c.fillStyle='#b08968'; c.fillRect(-120,560,1300,30); c.fillStyle='#7f5539'; c.fillRect(-120,590,1300,130);
      vaseFR124P(c,760,560,'#f06595'); vaseFR124P(c,900,560,'#845ef7');
      flaconFR124P(c,505,560,150,180,10,1+pr(T,m0('mélange'),3)*2,{bouchon:0}); c.strokeStyle='#f783ac'; c.lineWidth=6; c.beginPath(); c.moveTo(503,342); c.lineTo(505,520); c.stroke();
      persoFR124P(c,330,700,.9,{peau:'#f1c27d',cheveux:'#6f4518',coupe:'long',haut:'#fff',bas:'#495057',mains:[[-80,-250],[110,-430]],
        tenu:cc=>{ cc.fillStyle='#e599f7'; cc.strokeStyle='#862e9c'; cc.lineWidth=4; cc.save(); cc.translate(130,-450); cc.rotate(2.2); cc.beginPath(); cc.roundRect(-22,-50,44,70,10); cc.fill(); cc.stroke(); cc.fillRect(-9,-70,18,22); cc.restore(); }});
      e(m0('Sarah'),'Sarah',330,60,52,ROSE); e(m0('parfumeuse'),'parfumeuse',560,150,48,BLEU);
      e(m0('fleurs'),'fleurs, fruits, épices',620,650,40,VERT,{lueur:1,maxW:520});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('Une seule est une fraction décimale.',[n1('Une'),n1('seule'),n1('est'),n1('une',2),n1('fraction'),n1('décimale')]),phraseE(`Laquelle${NBSP}?`,[n1('Laquelle')])],
      [frFR124P(45,100),frFR124P(4,5),frFR124P(10,3)],
      [phraseE(`En bas, 100${NBSP}:`,[p1('En'),p1('bas'),p1('cent')]),phraseE('fraction décimale.',[p1('fraction'),p1('décimale')])]),
    question('05-question','05b-reponse','C',[phraseE('Sarah verse 3 dixièmes de litre.',[n2('Sarah'),n2('verse'),n2('trois'),n2('dixièmes'),n2('de'),n2('litre')]),phraseE(`Combien de centièmes${NBSP}?`,[n2('Combien'),n2('de',2),n2('centièmes')])],
      [frFR124P(3,100),frFR124P(13,100),frFR124P(30,100)],
      [phraseE(`1 dixième = 10${NBSP}centièmes,`,[p2('Chaque'),p2('dixième'),p2('contient'),p2('centièmes')]),phraseE(`3 dixièmes = 30${NBSP}centièmes.`,[p2('trois'),p2('dixièmes'),p2("c'est"),p2('centièmes',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Fraction<br>décimale');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Les flacons de la parfumeuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
