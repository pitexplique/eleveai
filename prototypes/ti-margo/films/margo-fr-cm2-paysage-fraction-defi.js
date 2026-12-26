/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 125 : « Les murs du peintre en bâtiment » (micro fraction_defi), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-defi-paysage.json.
   Karim, peintre : deux murs pareils, 3/4 et 5/8 ; astuce 3/4 = 6/8 > 5/8.
   Q1 2/3 ou 4/6 d'un mur pareil : A Karim, B autant, C la collègue (4 > 2) → B ; Q2 pots 1/4 bleu, 3/8 blanc : A le bleu, B autant, C le blanc → C.
   Pendant les questions, rien n'est colorié (sinon la réponse se voit). Murs et pots pareils, bandes égales au pixel. Fractions EMPILÉES.
   Dessins propres à l'épisode (suffixe FR125P). Ceinture JAUNE.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR125P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR125P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR125P, sans carton ; réduite pour tenir dans maxW */
function liFR125P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR125P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR125P(n,d){ return `<span class="frFR125P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR125P(){ return `.frFR125P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR125P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR125P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR125P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR125P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UN MUR (x, y = coin haut gauche), w × h, en n bandes verticales pareilles, k peintes depuis la gauche (k fractionnaire pendant la peinture) ; gros traits toutes les g bandes */
function murFR125P(c,x,y,w,h,n,k,{coul='#74c0fc',g=1,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-16,y-16,w+32,h+32,14); c.fill(); }
  c.fillStyle='#f1f3f5'; c.fillRect(x,y,w,h); c.fillStyle=coul; c.fillRect(x,y,w*Math.min(k,n)/n,h);
  c.strokeStyle='#495057'; for(let i=1;i<n;i++){ c.lineWidth=i%g===0?6:2.5; c.beginPath(); c.moveTo(x+i*w/n,y); c.lineTo(x+i*w/n,y+h); c.stroke(); }
  c.lineWidth=5; c.strokeStyle='#343a40'; c.strokeRect(x,y,w,h); c.fillStyle='#adb5bd'; c.fillRect(x-10,y+h,w+20,12); }
/* UN POT de peinture (x = le milieu, yBas), w × h ; fermé (couvercle, une coulure de sa couleur) ou ouvert : le niveau k/n, graduations régulières (gros traits toutes les g) */
function potFR125P(c,x,yBas,w,h,coul,{ouvert=0,k=0,n=8,g=1,lueur=0}={}){ const y0=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-18,y0-34,w+36,h+52,20); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y0,w,h,12); c.fill(); c.stroke();
  if(ouvert){ const m=14, yi=y0+m, hi=h-2*m; c.fillStyle='#8f9aa5'; c.fillRect(x-w/2+m,yi,w-2*m,hi); c.fillStyle=coul; c.fillRect(x-w/2+m,yi+hi*(1-k/n),w-2*m,hi*k/n); if(k>0){ c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2+m,yi+hi*(1-k/n)); c.lineTo(x+w/2-m,yi+hi*(1-k/n)); c.stroke(); }
    c.strokeStyle='#fab005'; for(let i=1;i<n;i++){ c.lineWidth=i%g===0?6:3; const y=yi+hi-i*hi/n; c.beginPath(); c.moveTo(x-w/2+m,y); c.lineTo(x-w/2+m+(i%g===0?44:28),y); c.stroke(); } }
  else { c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-w/2-8,y0-22,w+16,26,8); c.fill(); c.stroke(); c.fillStyle=coul; c.strokeStyle='#868e96'; c.lineWidth=2;
    c.beginPath(); c.moveTo(x-w*.3,y0+4); c.lineTo(x-w*.3,y0+70); c.arc(x-w*.3+12,y0+70,12,Math.PI,0,true); c.lineTo(x-w*.3+24,y0+4); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-w*.36,y0+h*.45,w*.72,h*.3,10); c.fill(); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y0,w*.45,Math.PI*1.1,Math.PI*1.9); c.stroke(); }

FILMS['fraction-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.475,"01-defi":6.445,"02-murs":11.9,"03-astuce":12.085,"04-question":19.96,"04b-reponse":14.185,"05-question":19.09,"05b-reponse":15.895,"06-appris":13.48,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-defi":1.2,"02-murs":1.2,"03-astuce":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:46px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR125P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-defi'), m2=M('02-murs'), m3=M('03-astuce'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Karim')-.08;
  const pr=(T,t,d=.8)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR125P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR125P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR125P(c,T,mA('même'),'1. même nombre en bas : je compare le haut',-60,180,46,CR);
      liFR125P(c,T,mA('Si'),[['2. sinon, je recoupe : '],[[3,4]],[' = '],[[6,8]]],-60,330,46,CR);
      liFR125P(c,T,mA('Ensuite'),'3. puis je compare',-60,480,46,CRAIE.jaune);
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : les deux pots */
      if(!rep){ potFR125P(c,70,470,160,230,'#4dabf7'); potFR125P(c,320,470,160,230,'#f8f9fa');
        e(n2('pareil'),'2 pots pareils',195,56,40,VERT,{maxW:560});
        F([[n2('quart'),[1,4],BLEU],[n2('bleu'),' de bleu']],70,160,34,{maxW:240}); F([[n2('huitièmes'),[3,8],BLEU],[n2('blanc'),' de blanc']],320,160,34,{maxW:240});
        e(n2('Quel'),`quel pot contient le plus${NBSP}?`,195,600,38,ROSE,{lueur:1,maxW:560}); }
      else { potFR125P(c,70,440,160,250,'#4dabf7',{ouvert:1,k:2,n:8,g:2}); potFR125P(c,320,440,160,250,'#f8f9fa',{ouvert:1,k:3,n:8,lueur:T>=p2('gagne')?1:0});
        F([[p2('quart'),[1,4],BLEU],[p2('deux'),' = '],[p2('huitièmes'),[2,8],BLEU]],70,100,32,{maxW:240}); F([[p2('Trois'),[3,8],BLEU],[p2('Trois'),' de blanc']],320,100,32,{maxW:240});
        F([[p2('plus'),[2,8],BLEU],[p2('plus'),' < '],[p2('plus'),[3,8],BLEU]],195,530,38,{lueur:T>=p2('plus')?1:0});
        e(lettre('05b-reponse','A'),"✗ A : il n'y a qu'un quart",195,620,28,ROUGE,{maxW:540}); e(lettre('05b-reponse','B'),'✗ B : pas transformé',195,680,28,ROUGE,{maxW:540}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : 2/3 ou 4/6 d'un mur pareil */
      const W=380, H=120, X=5;
      if(!rep){ murFR125P(c,X,150,W,H,1,0); murFR125P(c,X,390,W,H,1,0);
        F([[n1('Karim'),`Karim${NBSP}: `],[n1('tiers'),[2,3],BLEU]],195,80,34); F([[n1('collègue'),`sa collègue${NBSP}: `],[n1('sixièmes'),[4,6],VERT]],195,320,34);
        e(n1('Qui'),`qui a peint le plus${NBSP}?`,195,610,40,ROSE,{lueur:1,maxW:560}); }
      else { const coupe=T>=p1('coupe');
        murFR125P(c,X,150,W,H,coupe?6:3,coupe?4:2,{g:coupe?2:1,lueur:T>=p1('autant')?1:0}); murFR125P(c,X,390,W,H,6,4,{coul:'#8ce99a',lueur:T>=p1('autant')?1:0});
        F([[p1('Deux'),`Karim${NBSP}: `],[p1('Deux'),[2,3],BLEU],[p1('quatre'),' = '],[p1('sixièmes'),[4,6],BLEU]],195,80,34); F([[p1('Deux'),`sa collègue${NBSP}: `],[p1('Deux'),[4,6],VERT]],195,320,34);
        e(p1('autant'),`autant${NBSP}!`,195,560,40,VERT,{lueur:1,maxW:540});
        e(lettre('04b-reponse','C'),'✗ C : piégé par le 4',195,620,28,ROUGE,{maxW:540}); e(lettre('04b-reponse','A'),'✗ A : pas les mêmes parts',195,674,28,ROUGE,{maxW:540}); }
    } else if(T>=l3){ clair(c); /* astuce : 3/4 = 6/8 */
      const coupe=T>=m3('coupe');
      murFR125P(c,80,180,400,280,coupe?8:4,coupe?6:3,{g:coupe?2:1,lueur:T>=m3('premier')?1:0}); murFR125P(c,560,180,400,280,8,5);
      e(m3('Astuce'),`Astuce${NBSP}: je recoupe chaque quart en 2`,520,90,40,VERT,{maxW:1000});
      F([[m3('Trois'),[3,4],BLEU],[m3('six'),' = '],[m3('huitièmes'),[6,8],BLEU]],280,560,44); F([[m3('cinq'),[5,8],BLEU]],760,560,44);
      F([[m3('Six'),[6,8],BLEU],[m3('plus'),' > '],[m3('cinq'),[5,8],BLEU]],520,664,40,{lueur:T>=m3('premier')?1:0});
    } else if(T>=l2){ clair(c); /* les deux murs : 3/4 et 5/8 */
      murFR125P(c,80,180,400,280,T>=m2('quatre')?4:1,T>=m2('peint')?pr(T,m2('peint'),1.2)*3:0); murFR125P(c,560,180,400,280,T>=m2('huit')?8:1,T>=m2('cinq')?pr(T,m2('cinq'),1.2)*5:0);
      e(m2('premier'),'mur 1 : 4 bandes',280,96,38,BLEU,{maxW:440}); e(m2('deuxième'),'mur 2 : 8 bandes',760,96,38,BLEU,{maxW:440});
      F([[m2('trois'),[3,4],BLEU],[m2('quarts'),' peints']],280,560,44); F([[m2('cinq'),[5,8],BLEU],[m2('huitièmes'),' peints']],760,560,44);
      e(m2('Quel'),`quel mur est le plus avancé${NBSP}?`,520,670,38,ROSE,{lueur:1,maxW:900});
    } else if(T>=l1){ clair(c); /* le grand défi */
      e(m1('défi'),`Le grand défi des fractions${NBSP}!`,520,120,58,ORANGE,{lueur:1,maxW:1000});
      murFR125P(c,90,270,380,240,1,0); murFR125P(c,570,270,380,240,1,0);
      e(m1('pareils'),'2 murs pareils',520,640,44,VERT,{maxW:600});
    } else { /* l'accroche : l'appartement vide, Karim devant un mur, rouleau à la main */
      c.fillStyle='#f8f0e3'; c.fillRect(-120,0,1300,720); c.fillStyle='#74c0fc'; c.fillRect(560,40,400,520); c.fillStyle='#f8f0e3'; c.fillRect(800,40,160,520);
      c.strokeStyle='#ced4da'; c.lineWidth=4; c.strokeRect(560,40,400,520);
      c.fillStyle='#b08968'; c.fillRect(-120,560,1300,160); c.fillStyle='#868e96'; c.fillRect(-120,556,1300,10);
      potFR125P(c,470,690,110,120,'#4dabf7');
      persoFR125P(c,260,700,.9,{peau:'#c68642',cheveux:'#1b1b1b',coupe:'court',haut:'#f8f9fa',bas:'#f8f9fa',chauss:'#495057',coiffe:'casquette',mains:[[-80,-250],[100,-300]],
        tenu:cc=>{ for(const [x,y,co] of [[-30,-330,'#4dabf7'],[22,-260,'#ffa94d'],[-20,-120,'#4dabf7'],[28,-60,'#f06595']]){ cc.fillStyle=co; cc.beginPath(); cc.arc(x,y,9,0,7); cc.fill(); }
          cc.strokeStyle='#495057'; cc.lineWidth=8; cc.lineCap='round'; cc.beginPath(); cc.moveTo(100,-300); cc.lineTo(130,-400); cc.lineTo(170,-410); cc.stroke();
          cc.fillStyle='#4dabf7'; cc.strokeStyle='#1971c2'; cc.lineWidth=3; cc.beginPath(); cc.roundRect(150,-470,44,110,12); cc.fill(); cc.stroke(); }});
      e(m0('Karim'),'Karim',260,60,52,BLEU); e(m0('peintre'),'peintre en bâtiment',680,620,44,ORANGE,{maxW:560});
      e(m0('couleurs'),'murs, couleurs, maisons',680,690,32,VERT,{lueur:1,maxW:520});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`Karim${NBSP}: 2 tiers,`,[n1('Karim'),n1('deux'),n1('tiers')]),phraseE(`sa collègue${NBSP}: 4 sixièmes.`,[n1('Sa'),n1('collègue'),n1('quatre'),n1('sixièmes')]),phraseE(`Qui a peint le plus${NBSP}?`,[n1('Qui'),n1('a',2),n1('peint',2),n1('le'),n1('plus')])],
      ['Karim','autant',`la collègue, car 4${NBSP}>${NBSP}2`],
      [phraseE(`2 tiers = 4 sixièmes${NBSP}:`,[p1('Deux'),p1('tiers'),p1('deux',2),p1('quatre'),p1('sixièmes')]),phraseE(`ils ont peint autant${NBSP}!`,[p1('Ils'),p1('ont'),p1('peint'),p1('autant')])]),
    question('05-question','05b-reponse','C',[phraseE('1 quart de bleu,',[n2('un'),n2('quart'),n2('de'),n2('bleu')]),phraseE('3 huitièmes de blanc.',[n2('trois'),n2('huitièmes'),n2('de',2),n2('blanc')]),phraseE(`Quel pot contient le plus${NBSP}?`,[n2('Quel'),n2('pot',3),n2('contient'),n2('le'),n2('plus')])],
      ['le bleu : quarts plus gros','autant','le blanc'],
      [phraseE('1 quart = 2 huitièmes.',[p2('Un'),p2('quart'),p2("c'est"),p2('deux'),p2('huitièmes')]),phraseE(`3 huitièmes, c'est plus${NBSP}!`,[p2('Trois'),p2('huitièmes',2),p2("c'est",2),p2('plus')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Défi<br>fractions');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Les murs du peintre en bâtiment',ceinture:1,finTitre,groupes,finClip:'07-abonne',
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
