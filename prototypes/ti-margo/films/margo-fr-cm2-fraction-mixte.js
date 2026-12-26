/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 126 : « L'éléphant et les pastèques » (micro fraction_mixte_ecrire), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-mixte-short.json.
   Une pastèque = 3 tiers ; l'éléphant mange 8/3. Q : A 8 pastèques, B 2 pastèques et 2/3, C 3 pastèques → B (8 ÷ 3 = 2, reste 2).
   Pendant la question, les 8 tranches sont en ligne (pas encore rangées). À toi : 10/4 de pomme. Tranches = tiers exacts (120°).
   Dessins propres à l'épisode (suffixe FR126). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR126(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR126(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR126, sans carton ; réduite pour tenir dans maxW */
function liFR126(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR126(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR126(n,d){ return `<span class="frFR126"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR126(){ return `.frFR126{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR126 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR126 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR126(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR126(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UNE TRANCHE de pastèque = un tiers de disque : (x, y) = la pointe (le centre du disque), R, a = angle du milieu de la tranche */
function trancheFR126(c,x,y,R,a){ const d=Math.PI/3; c.save(); c.lineJoin='round';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a-d,a+d); c.closePath(); c.fill();
  c.fillStyle='#f5f5dc'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R*.9,a-d,a+d); c.closePath(); c.fill();
  c.fillStyle='#ff6b6b'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R*.84,a-d,a+d); c.closePath(); c.fill();
  c.fillStyle='#212529'; for(const [k,u] of [[.5,-.45],[.5,.45],[.66,0],[.32,0]]){ const b=a+u*d; c.beginPath(); c.ellipse(x+Math.cos(b)*R*k,y+Math.sin(b)*R*k,4,6.5,b,0,7); c.fill(); }
  c.strokeStyle='#1b4d2b'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a-d,a+d); c.closePath(); c.stroke(); c.restore(); }
/* UN QUART de pomme : (x, y) = la pointe, R, a = angle du milieu */
function quartFR126(c,x,y,R,a){ const d=Math.PI/4; c.save(); c.lineJoin='round'; c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a-d,a+d); c.closePath(); c.fill();
  c.fillStyle='#fff9db'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R*.8,a-d,a+d); c.closePath(); c.fill();
  c.fillStyle='#5c3d1e'; for(const [u,k] of [[-.32,.42],[.32,.42]]){ const b=a+u; c.beginPath(); c.ellipse(x+Math.cos(b)*R*k,y+Math.sin(b)*R*k,3.5,6.5,b,0,7); c.fill(); }
  c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a-d,a+d); c.closePath(); c.stroke(); c.restore(); }
/* UNE POMME entière (x, y = centre, R) : rouge, queue et feuille */
function pommeFR126(c,x,y,R){ c.save(); c.lineJoin='round'; c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3;
  c.beginPath(); c.moveTo(x,y-R*.7); c.bezierCurveTo(x+R*.9,y-R*1.15,x+R*1.25,y+R*.2,x+R*.45,y+R*.95); c.quadraticCurveTo(x,y+R*.8,x-R*.45,y+R*.95);
  c.bezierCurveTo(x-R*1.25,y+R*.2,x-R*.9,y-R*1.15,x,y-R*.7); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-R*.7); c.lineTo(x+R*.08,y-R*1.1); c.stroke();
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=2; c.beginPath(); c.ellipse(x+R*.32,y-R*1.0,R*.26,R*.12,-.5,0,7); c.fill(); c.stroke(); c.restore(); }
/* L'ÉLÉPHANT de profil, tourné vers la gauche (x, yBas), s ≈ 1 → 330 px de long */
function elephantFR126(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); const G='#adb5bd', F='#495057'; c.fillStyle=G; c.strokeStyle=F; c.lineWidth=4; c.lineJoin='round';
  for(const lx of [-80,-30,60,110]){ c.beginPath(); c.roundRect(lx-22,-130,44,130,10); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(20,-170,150,92,0,0,7); c.fill(); c.stroke();
  c.lineWidth=5; c.beginPath(); c.moveTo(168,-190); c.quadraticCurveTo(196,-150,182,-110); c.stroke();
  c.lineWidth=4; c.beginPath(); c.arc(-140,-200,70,0,7); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(-112,-200,46,62,.15,0,7); c.fill(); c.stroke();
  c.fillStyle=G; c.lineWidth=30; c.strokeStyle=F; c.lineCap='round'; c.beginPath(); c.moveTo(-196,-180); c.quadraticCurveTo(-236,-110,-212,-50); c.stroke(); c.strokeStyle=G; c.lineWidth=22; c.stroke();
  c.fillStyle='#fff'; c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.moveTo(-190,-160); c.quadraticCurveTo(-200,-130,-222,-128); c.lineTo(-208,-150); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-160,-222,7,0,7); c.fill(); c.restore(); }

FILMS['fraction-mixte']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":4.985,"01-question":19.515,"01b-reponse":16.685,"02-commentaire":11.205,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-mixte'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; accessoireFR126('barriere'); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:56px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:40px!important;line-height:1.08;} ${cssFrFR126()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Au')-.08, tB=lettre('01b-reponse','B'), tRepC=mc('Réponds');
  const R=62, UP=-Math.PI/2, lisse=u=>u<0?0:u>1?1:u*u*(3-2*u);
  /* tranche i (0 → 7) : en ligne, puis rangée (groupes de 3 en pastèques entières, les 2 dernières à part) */
  const ligne=i=>[108+i*120,470,UP], range=i=>{ const g=Math.floor(i/3); if(g<2) return [210+g*270,420,UP+(i%3)*2*Math.PI/3]; return [760+(i-6)*130,450,UP]; };
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR126(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR126(c,T,parts,x,y,taille,o);
    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,520,1056,200);
    if(T<q){ /* l'accroche : l'éléphant devant son tas de tranches, la barrière devant */
      for(const [x,y,a] of [[190,600,UP],[300,600,UP],[245,560,UP+.3],[140,640,UP-.2],[350,640,UP+.2]]) trancheFR126(c,x,y,58,a);
      elephantFR126(c,720,626,1.05);
      c.fillStyle='#8f6a3a'; c.strokeStyle='#5c4320'; c.lineWidth=3; for(const y of [655,690]){ c.fillRect(0,y,1056,16); c.strokeRect(-2,y,1060,16); } for(let x=40;x<1056;x+=160){ c.fillRect(x,630,18,90); c.strokeRect(x,630,18,90); }
      e(m0('parc'),'au parc animalier',528,80,48,VERT); e(m0('pastèques'),'il adore les pastèques',528,190,38,ROSE,{maxW:560});
      tab.maj(); return; }
    if(T<com){ const rep=T>=r;
      if(!rep){ if(T>=mq('Chaque')){ for(let j=0;j<3;j++) trancheFR126(c,170,200,R,UP+j*2*Math.PI/3); F([[mq('pastèque'),'1 pastèque = '],[mq('tiers'),'3 tiers',VERT]],560,200,40); }
        if(T>=mq('huit')) for(let i=0;i<8;i++) trancheFR126(c,...ligne(i).slice(0,2),R,UP);
        F([[mq("L'éléphant"),"l'éléphant mange "],[mq('huit'),[8,3],ROSE]],528,610,40);
        e(mq('Combien'),`combien de pastèques${NBSP}?`,528,64,40,ROSE,{lueur:1,maxW:560}); tab.maj(); return; }
      const u=lisse((T-mr('pastèque'))/.9);
      for(let i=0;i<8;i++){ const [x0,y0,a0]=ligne(i), [x1,y1,a1]=range(i); trancheFR126(c,x0+(x1-x0)*u,y0+(y1-y0)*u,R,a0+(a1-a0)*u); }
      if(u>=1){ e(mr('pastèque'),'1',210,530,32,VERT); e(mr('pastèque'),'1',480,530,32,VERT); }
      if(T>=mr('tiers',2)) F([[mr('tiers',2),[2,3],ROSE]],825,546,30,{fond:'#fff9db'});
      F([[mr('divisé'),`8${NBSP}÷${NBSP}3`],[mr('deux'),`${NBSP}=${NBSP}2`],[mr('reste'),', reste '],[mr('deux',2),'2']],528,610,38);
      F([[mr('deux',3),[8,3],ROSE],[mr('deux',3),' = 2 + '],[mr('tiers',2),[2,3],ROSE]],528,90,42,{lueur:T>=mr('tiers',2)?1:0});
      e(lettre('01b-reponse','A'),'✗ A : 8 tiers, pas 8 pastèques',290,676,28,ROUGE,{maxW:440}); e(lettre('01b-reponse','C'),'✗ C : ce serait 9 tiers',800,676,28,ROUGE,{maxW:380});
      tab.maj(); return; }
    /* à toi : 10 quarts de pomme */
    for(let i=0;i<10;i++){ const x=128+(i%5)*200, y=i<5?330:500; quartFR126(c,x,y,70,UP); }
    if(T>=mc('pommes')) pommeFR126(c,128,172,36);
    e(mc('toi'),`À toi${NBSP}!`,528,64,52,ORANGE);
    F([[mc('pommes'),'1 pomme = '],[mc('quarts'),'4 quarts',VERT],[mc('dix'),' ; il mange '],[mc('dix'),[10,4],ROSE]],528,166,36,{maxW:1000});
    e(mc('Combien'),`combien de pommes${NBSP}?`,528,600,34,ROSE,{lueur:1,maxW:560});
    e(tRepC,`Réponds en commentaire${NBSP}!`,528,672,32,BLEU,{maxW:560});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE('Il mange 8 tiers.',[mq('mange'),mq('mange'),mq('huit'),mq('tiers',2)]),phraseE(`Combien de pastèques${NBSP}?`,[mq('Combien'),mq('de'),mq('pastèques')])];
  const rep=[phraseE('3 tiers font 1 pastèque.',[mr('Trois'),mr('tiers'),mr('font'),mr('une'),mr('pastèque')]),phraseE(`8${NBSP}÷${NBSP}3 = 2, reste 2.`,[mr('Huit'),mr('deux'),mr('deux'),mr('reste'),mr('deux',2)])];
  poserMiniature(outils,q-.3,`Entiers et<br>fraction`,ardoiseMini([['8 tiers de pastèque','#f8f9fa'],['combien de pastèques ?','#ffd43b']]));
  return { clips,FIN,titre:"L'éléphant et les pastèques",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['8 pastèques',`2 pastèques et ${frFR126(2,3)}`,'3 pastèques']),
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
