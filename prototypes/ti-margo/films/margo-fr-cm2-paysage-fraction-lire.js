/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 119 : « Les bouquets de la fleuriste » (micro fraction_lire), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-lire-paysage.json.
   Inès, fleuriste : bouquet de 8 fleurs, 3 roses → 3/8 ; dénominateur (en bas, en tout) et numérateur (en haut, ce qu'on regarde) ; demi, tiers, quart.
   Q1 6 fleurs, 5 tulipes → B 5/6 ; Q2 étiquette 2/3 → C deux tiers. Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe FR119P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR119P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR119P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR119P, sans carton ; réduite pour tenir dans maxW */
function liFR119P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR119P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR119P(n,d){ return `<span class="frFR119P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR119P(){ return `.frFR119P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR119P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR119P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR119P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR119P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
  return g; }
/* UNE FLEUR vue de face : type 'rose', 'tulipe', 'marguerite', 'ronde' ; (x, y) = le cœur, r = le rayon ; lueur 0 → 1 */
function fleurFR119P(c,x,y,r,type,coul,{lueur=0}={}){ c.save(); c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.45,0,7); c.fill(); }
  if(type==='marguerite'){ c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=2; for(let k=0;k<10;k++){ const a=k/10*2*Math.PI; c.beginPath(); c.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.42,r*.18,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,r*.34,0,7); c.fill(); }
  else if(type==='tulipe'){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-r*.8,y-r*.7); c.lineTo(x-r*.4,y-r*.2); c.lineTo(x,y-r*.85); c.lineTo(x+r*.4,y-r*.2); c.lineTo(x+r*.8,y-r*.7);
    c.quadraticCurveTo(x+r*.9,y+r*.8,x,y+r*.8); c.quadraticCurveTo(x-r*.9,y+r*.8,x-r*.8,y-r*.7); c.fill(); c.stroke(); }
  else if(type==='rose'){ c.fillStyle=coul; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.lineWidth=3.5; c.beginPath(); for(let a=0;a<4.6*Math.PI;a+=.2){ const rr=r*.85*(1-a/(4.6*Math.PI)); c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.stroke(); }
  else { c.fillStyle=coul; for(let k=0;k<6;k++){ const a=k/6*2*Math.PI; c.beginPath(); c.arc(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55,r*.48,0,7); c.fill(); } c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y,r*.32,0,7); c.fill(); }
  c.restore(); }
/* UN BOUQUET : (x, y) = le haut du papier ; fleurs = [[dx, dy, type, couleur], …] ; lu(i) = lueur de la fleur i ; s = l'échelle */
function bouquetFR119P(c,x,y,s,fleurs,lu=()=>0){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#2f9e44'; c.lineWidth=6; c.lineCap='round'; for(const [dx,dy] of fleurs){ c.beginPath(); c.moveTo(dx,dy); c.quadraticCurveTo(dx*.4,(dy-10)/2,0,40); c.stroke(); }
  c.fillStyle='#69db7c'; for(const [a,b] of [[-70,-30],[66,-36],[-30,-60],[30,-66]]){ c.beginPath(); c.ellipse(a,b,22,9,a>0?-.6:.6,0,7); c.fill(); }
  fleurs.forEach(([dx,dy,t,co],i)=>fleurFR119P(c,dx,dy,30,t,co,{lueur:lu(i)}));
  c.fillStyle='#fff0f6'; c.strokeStyle='#e64980'; c.lineWidth=4; c.beginPath(); c.moveTo(-70,-6); c.lineTo(70,-6); c.lineTo(14,96); c.lineTo(-14,96); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e64980'; c.beginPath(); c.ellipse(-16,22,14,9,0,0,7); c.ellipse(16,22,14,9,0,0,7); c.fill(); c.restore(); }
/* UN VASE avec n fleurs (une rouge, les autres blanches) : (x, yBas) = le fond du vase */
function vaseFR119P(c,x,yBas,n){ const L=Array.from({length:n},(_,i)=>(i-(n-1)/2)*62);
  c.strokeStyle='#2f9e44'; c.lineWidth=6; c.lineCap='round'; L.forEach((dx,i)=>{ c.beginPath(); c.moveTo(x+dx*.25,yBas-120); c.lineTo(x+dx,yBas-210+(i%2)*26); c.stroke(); });
  L.forEach((dx,i)=>fleurFR119P(c,x+dx,yBas-210+(i%2)*26,27,i===0?'rose':'marguerite',i===0?'#e03131':'#fff'));
  c.fillStyle='#74c0fc'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.moveTo(x-46,yBas-130); c.lineTo(x+46,yBas-130); c.lineTo(x+34,yBas); c.lineTo(x-34,yBas); c.closePath(); c.fill(); c.stroke(); }
/* UN POT DE FLEURS (terre cuite) : 3 fleurs, 2 jaunes et 1 rose ; étiquette blanche sur le pot ; lu(i) = lueur de la fleur i */
function potFR119P(c,x,yBas,lu=()=>0){ const F=[[-70,-300,'#fcc419'],[0,-345,'#f783ac'],[70,-300,'#fcc419']];
  c.strokeStyle='#2f9e44'; c.lineWidth=7; c.lineCap='round'; for(const [dx,dy] of F){ c.beginPath(); c.moveTo(x+dx*.2,yBas-150); c.lineTo(x+dx,yBas+dy); c.stroke(); }
  F.forEach(([dx,dy,co],i)=>fleurFR119P(c,x+dx,yBas+dy,32,'ronde',co,{lueur:lu(i)}));
  c.fillStyle='#d9480f'; c.strokeStyle='#862e10'; c.lineWidth=4; c.beginPath(); c.roundRect(x-110,yBas-175,220,34,8); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-96,yBas-141); c.lineTo(x+96,yBas-141); c.lineTo(x+76,yBas); c.lineTo(x-76,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-52,yBas-132,104,118,10); c.fill(); c.stroke(); }
/* UN SEAU de fleurs (boutique) */
function seauFR119P(c,x,yBas,type,coul){ for(let k=0;k<5;k++){ const dx=(k-2)*26, dy=-150-(k%2)*30; c.strokeStyle='#2f9e44'; c.lineWidth=5; c.beginPath(); c.moveTo(x+dx*.3,yBas-60); c.lineTo(x+dx,yBas+dy); c.stroke(); }
  for(let k=0;k<5;k++){ const dx=(k-2)*26, dy=-150-(k%2)*30; fleurFR119P(c,x+dx,yBas+dy,20,type,coul); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-55,yBas-80); c.lineTo(x+55,yBas-80); c.lineTo(x+44,yBas); c.lineTo(x-44,yBas); c.closePath(); c.fill(); c.stroke(); }

FILMS['fraction-lire']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.09,"01-parts":7.595,"02-lire":14.37,"03-noms":11.355,"04-question":18.22,"04b-reponse":11.5,"05-question":18.445,"05b-reponse":11.68,"06-appris":11.22,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-parts":1.2,"02-lire":1.2,"03-noms":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-lire'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR119P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-parts'), m2=M('02-lire'), m3=M('03-noms'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Inès')-.08;
  /* le bouquet de 8 : 3 roses rouges (1, 4, 6) */
  const B8=[[-105,-150,'marguerite','#fff'],[-35,-178,'rose','#e03131'],[35,-178,'ronde','#b197fc'],[105,-150,'tulipe','#ffa94d'],[-142,-78,'rose','#e03131'],[-60,-98,'marguerite','#fff'],[60,-98,'rose','#e03131'],[142,-78,'ronde','#b197fc']];
  const ROSES=[1,4,6];
  /* le bouquet de 6 : 5 tulipes jaunes, 1 marguerite (la 5e) */
  const B6=[[-96,-148,'tulipe','#fcc419'],[0,-176,'tulipe','#fcc419'],[96,-148,'tulipe','#fcc419'],[-126,-70,'tulipe','#fcc419'],[0,-92,'marguerite','#fff'],[126,-70,'tulipe','#fcc419']];
  const lu=(T,t)=>T>=t?Math.min(1,(T-t)/.4):0;
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR119P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR119P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR119P(c,T,mA('bas'),'1. en bas : combien en tout',-60,200,50,CR);
      liFR119P(c,T,mA('haut'),'2. en haut : combien on en prend',-60,320,50,CR);
      liFR119P(c,T,mA('retiens'),'3. demi, tiers, quart, puis cinquième…',-60,440,50,CRAIE.jaune);
      F([[mA('bas'),[3,8],'#ffd43b','#ffc078','#74c0fc'],[mA('bas'),' : trois huitièmes']],528,610,58,{fond:null,coul:CR});
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : l'étiquette du pot */
      c.save(); c.translate(0,-18); c.translate(200,560); c.scale(.85,.85); c.translate(-200,-560); /* pot un peu plus petit : la fleur rose loin de l'étiquette */
      potFR119P(c,200,560,i=>rep&&i!==1?lu(T,p2('Trois')):0);
      if(T>=n2('deux')) ecrire(c,'2',200,458,48,'#212529'); if(T>=n2('haut')){ c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(178,488); c.lineTo(222,488); c.stroke(); } if(T>=n2('trois')) ecrire(c,'3',200,520,48,'#212529');
      c.restore();
      if(!rep){ e(n2("l'étiquette"),`l'étiquette du pot`,200,70,44,BLEU,{maxW:580}); e(n2('Comment'),`comment se lit-elle${NBSP}?`,200,645,40,ROSE,{lueur:1,maxW:600}); }
      else { F([[p2('deux'),[2,3],ROSE],[p2('deux'),' = deux tiers',ROSE]],200,80,44,{lueur:1,maxW:600}); e(p2('Trois'),'3 fleurs, 2 jaunes',200,180,34,VERT,{maxW:520});
        e(lettre('05b-reponse','A'),`✗ A : pas « troisièmes »`,200,590,36,ROUGE,{maxW:600}); e(lettre('05b-reponse','B'),`✗ B : le nom manque`,200,660,36,ROUGE,{maxW:600}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : le bouquet de 6 */
      bouquetFR119P(c,200,400,1,B6,i=>rep&&i!==4?lu(T,p1('tulipes')):0);
      if(!rep){ e(n1('fleurs'),'6 fleurs en tout',200,70,46,BLEU,{maxW:600}); e(n1('marguerite'),`5 tulipes, 1${NBSP}marguerite`,200,576,40,VERT,{maxW:600});
        e(n1('Quelle'),`tulipes : ?`,200,652,44,ROSE,{lueur:1,maxW:600}); }
      else { F([[p1('Cinq'),'5 sur 6 = '],[p1('sixièmes'),[5,6],VERT]],200,96,50,{lueur:T>=p1('sixièmes')?1:0,maxW:600});
        e(lettre('04b-reponse','A'),`✗ A : à l'envers`,200,578,36,ROUGE,{maxW:600}); e(lettre('04b-reponse','C'),`✗ C : 6 fleurs en tout`,200,646,36,ROUGE,{maxW:600}); }
    } else if(T>=l3){ clair(c); /* les noms : demi, tiers, quart */
      [[150,2,'demi',' un demi'],[528,3,'tiers',' un tiers'],[906,4,'quart',' un quart']].forEach(([x,n,w,nom])=>{ vaseFR119P(c,x,400,n); F([[m3(w),[1,n],ROUGE],[m3(w),nom]],x,505,54); });
      const L=[['cinquième','cinquième,'],['sixième',' sixième,'],['septième',' septième,'],['huitième',' huitième…']];
      F(L.map(([w,s])=>[m3(w),s]),528,650,46,{coul:VERT});
    } else if(T>=l2){ clair(c); /* lire : le dénominateur en bas, le numérateur en haut */
      bouquetFR119P(c,250,420,1.1,B8,i=>ROSES.includes(i)&&T>=m2('roses')?1:0);
      const x=640; if(T>=m2('bas')){ c.strokeStyle='#212529'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x-62,380); c.lineTo(x+62,380); c.stroke(); }
      if(T>=m2('huit')) ecrire(c,'8',x,466,120,BLEU); if(T>=m2('trois')) ecrire(c,'3',x,296,120,ROUGE);
      e(m2('tout'),'8 fleurs en tout',930,456,40,BLEU,{maxW:400}); e(m2('dénominateur'),'le dénominateur',930,548,40,BLEU,{maxW:400});
      e(m2('roses'),'3 roses',930,214,40,ROUGE,{maxW:400}); e(m2('numérateur'),'le numérateur',930,306,40,ROUGE,{maxW:400});
      e(m2('lis'),'trois huitièmes',640,660,52,VERT,{lueur:1});
    } else if(T>=l1){ clair(c); /* le bouquet de 8 fleurs, 3 roses */
      bouquetFR119P(c,300,440,1.3,B8,i=>ROSES.includes(i)?lu(T,m1('Trois')):0);
      e(m1('huit'),'8 fleurs',800,130,52,BLEU); e(m1('roses'),'3 roses rouges',800,260,48,ROUGE);
      if(T>=m1('huitièmes')) F([[m1('huitièmes'),[3,8],ROUGE],[m1('huitièmes'),' du bouquet']],800,460,72,{lueur:1});
    } else { /* l'accroche : la boutique de fleurs */
      c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,720); c.fillStyle='#d3f9d8'; c.fillRect(-120,520,1300,200); c.fillStyle='#8f6a3a'; c.fillRect(-120,612,1300,108);
      seauFR119P(c,520,585,'rose','#e03131'); seauFR119P(c,690,585,'tulipe','#fcc419'); seauFR119P(c,860,585,'marguerite','#fff'); seauFR119P(c,1030,585,'ronde','#b197fc');
      persoFR119P(c,150,700,.95,{peau:'#f1c27d',cheveux:'#6b3e1f',coupe:'queue',haut:'#ffe3e3',bas:'#495057',tablier:'#2f9e44',mains:[[-96,-236],[104,-262]],
        tenu:c=>{ c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(-96,-236); c.lineTo(-118,-196); c.moveTo(-96,-236); c.lineTo(-82,-194); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-100,-244,9,0,7); c.fill();
          for(const [dx,dy,co] of [[-20,-60,'#e03131'],[14,-74,'#fcc419'],[44,-56,'#b197fc']]){ c.strokeStyle='#2f9e44'; c.lineWidth=5; c.beginPath(); c.moveTo(104,-262); c.lineTo(104+dx,-262+dy); c.stroke(); fleurFR119P(c,104+dx,-262+dy,18,'ronde',co); } }});
      e(m0('Inès'),'Inès',150,52,52,BLEU); e(m0('fleuriste'),'fleuriste',780,80,52,VERT); e(m0('bouquets'),'des bouquets',780,652,40,ORANGE,{lueur:1});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`6 fleurs${NBSP}: 5 tulipes, 1${NBSP}marguerite.`,[n1('six'),n1('fleurs'),n1('cinq'),n1('tulipes'),n1('une')]),phraseE(`Quelle fraction sont les tulipes${NBSP}?`,[n1('Quelle'),n1('fraction'),n1('sont'),n1('les'),n1('tulipes',2)])],
      [frFR119P(6,5),frFR119P(5,6),frFR119P(5,1)],
      [phraseE(`5 tulipes sur 6 fleurs${NBSP}:`,[p1('Cinq'),p1('tulipes'),p1('sur'),p1('six'),p1('fleurs')]),phraseE('cinq sixièmes',[p1('cinq',2),p1('sixièmes')])]),
    question('05-question','05b-reponse','C',[phraseE('2 en haut, 3 en bas.',[n2('deux'),n2('en'),n2('haut'),n2('trois'),n2('en',2),n2('bas')]),phraseE(`Comment se lit-elle${NBSP}?`,[n2('Comment'),n2('se'),n2('lit-elle')])],
      ['deux troisièmes','deux trois','deux tiers'],
      [phraseE(`3 en bas${NBSP}: des tiers.`,[p2('Trois'),p2('en'),p2('bas'),p2('des'),p2('tiers')]),phraseE('deux tiers',[p2('deux'),p2('tiers',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Lire une<br>fraction');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Les bouquets de la fleuriste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
