/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 120 : « Les vitres du laveur de vitres » (micro fraction_representer), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-dessiner-paysage.json.
   Hugo, laveur de vitres : 4 carreaux lavés sur 6 → 4/6 ; dessiner 2/5 (bande en 5 parts pareilles, 2 coloriées) ; parts pas pareilles ≠ quarts.
   Q1 fenêtres (en rangées) A 8 c. 5 lavés, B 11 c. 3 lavés, C 8 c. 3 lavés → C ; Q2 hublots → A (3 parts pareilles, 1 colorée).
   Écart au script (exactitude) : sous A, « ✗ A : 3 sales, pas 3 lavés » (A a 5 lavés sur 8, donc 3 sales) au lieu de « les 5 sales ».
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe FR120P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR120P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR120P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR120P, sans carton ; réduite pour tenir dans maxW */
function liFR120P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR120P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR120P(n,d){ return `<span class="frFR120P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR120P(){ return `.frFR120P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR120P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR120P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR120P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR120P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UN CARREAU : propre (bleu clair, reflet) ou sale (gris-brun, taches) ; (x, y) = le coin haut gauche */
function carreauFR120P(c,x,y,w,h,propre,{lueur=0}={}){ c.fillStyle=propre?'#a5d8ff':'#ced4da'; c.fillRect(x,y,w,h);
  if(propre){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=Math.max(3,w*.06); c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.2,y+h*.55); c.lineTo(x+w*.5,y+h*.2); c.moveTo(x+w*.4,y+h*.7); c.lineTo(x+w*.65,y+h*.4); c.stroke(); }
  else { c.fillStyle='rgba(120,90,60,.45)'; for(const [a,b,r] of [[.3,.3,.1],[.7,.6,.12],[.4,.75,.08],[.75,.25,.07]]){ c.beginPath(); c.arc(x+w*a,y+h*b,Math.min(w,h)*r,0,7); c.fill(); } }
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.fillRect(x,y,w,h); } }
/* UNE FENÊTRE de col × lig carreaux PAREILS ; lave(i) = le carreau i est propre ; (x, y) = le coin haut gauche du cadre ; le cadre a l'épaisseur e */
function fenetreFR120P(c,x,y,col,lig,cw,ch,lave,{e=10,lueur=0}={}){ const W=col*cw+(col+1)*e, H=lig*ch+(lig+1)*e;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(x-16,y-16,W+32,H+32,16); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.rect(x,y,W,H); c.fill(); c.stroke();
  for(let j=0;j<lig;j++) for(let i=0;i<col;i++){ const k=j*col+i; carreauFR120P(c,x+e+i*(cw+e),y+e+j*(ch+e),cw,ch,lave(k)); }
  return {W,H}; }
/* UN HUBLOT rond (cadre gris, vis) partagé en parts ; inegal = angles en degrés ; pris = parts coloriées */
function hublotFR120P(c,x,y,r,n,pris,{inegal=null,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(x,y,r*1.32,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,r*1.16,0,7); c.fill(); c.fillStyle='#495057'; for(let k=0;k<8;k++){ const a=k/8*2*Math.PI; c.beginPath(); c.arc(x+Math.cos(a)*r*1.08,y+Math.sin(a)*r*1.08,4,0,7); c.fill(); }
  disquePartsE(c,x,y,r,n,pris,{fond:'#e7f5ff',bord:'#1c3f7a',coul:'#4dabf7',inegal}); }
/* LA NACELLE suspendue, avec Hugo, son seau et sa raclette */
function nacelleFR120P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-150,-30); c.lineTo(-150,-640); c.moveTo(150,-30); c.lineTo(150,-640); c.stroke();
  persoFR120P(c,0,-8,1,{peau:'#e0ac69',cheveux:'#3b2314',coiffe:'casque',haut:'#1c7ed6',bas:'#343a40',gilet:'#ff922b',mains:[[-100,-250],[120,-330]],
    tenu:c=>{ c.strokeStyle='#212529'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(120,-330); c.lineTo(150,-420); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(110,-440,90,18,6); c.fill(); c.fillStyle='#4dabf7'; c.fillRect(114,-428,82,8); }});
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(-170,-140,340,140,12); c.fill(); c.stroke();
  c.strokeStyle='#e67700'; c.lineWidth=5; for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(-170,-70+k*30); c.lineTo(170,-70+k*30); c.stroke(); }
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(-150,-210); c.lineTo(-74,-210); c.lineTo(-84,-140); c.lineTo(-140,-140); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(-112,-210,38,8,0,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(-112,-216,40,Math.PI,0); c.stroke(); c.restore(); }

FILMS['fraction-dessiner']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.005,"01-carreaux":8.19,"02-dessiner":7.525,"03-pareilles":7.875,"04-question":15.645,"04b-reponse":12.855,"05-question":16.885,"05b-reponse":10.96,"06-appris":11.915,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-carreaux":1.2,"02-dessiner":1.2,"03-pareilles":2.4,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-dessiner'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:44px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR120P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-carreaux'), m2=M('02-dessiner'), m3=M('03-pareilles'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Hugo')-.08;
  const lu=(T,t)=>T>=t?Math.min(1,(T-t)/.4):0;
  /* une rangée de n carreaux pareils (questions) : (x, y) = le coin haut gauche ; largeur totale ≈ 470 */
  const rangee=(c,x,y,n,lav,lueur=0)=>{ const e=7, cw=(470-(n+1)*e)/n; fenetreFR120P(c,x,y,n,1,cw,64,k=>k<lav,{e,lueur}); };
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR120P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR120P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR120P(c,T,mA('coupe'),'1. je coupe en parts pareilles : le nombre du bas',-60,190,48,CR);
      liFR120P(c,T,mA('colorie'),'2. je colorie le nombre du haut',-60,310,48,CR);
      liFR120P(c,T,mA('Et'),'3. parts pas pareilles : pas de fraction',-60,430,48,CRAIE.jaune);
      if(T>=mA('coupe')){ bandePartsE(c,420,600,520,90,5,i=>T>=mA('colorie')&&i<2?1:0,{fond:'#fff4e6',bord:'#7a4a1d',coul:'#ffa94d'}); F([[mA('colorie'),[2,5],'#ffd43b']],830,600,56,{fond:null}); }
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : trois hublots */
      const H=[[20,3,null],[210,3,[60,180,120]],[400,4,null]];
      H.forEach(([x,n,ineg],i)=>{ hublotFR120P(c,x,320,72,n,1,{inegal:ineg,lueur:rep&&i===0?lu(T,p2('Trois')):0}); e(lettre('05-question','ABC'[i]),'ABC'[i],x,455,44,'#212529',{fond:'#fff'}); });
      if(!rep) F([[n2('tiers'),[1,3],ROSE],[n2('tiers'),`${NBSP}?`,ROSE]],200,104,52,{lueur:1});
      else { F([[p2('Trois'),'1 part sur 3 pareilles = '],[p2('tiers'),[1,3],VERT]],200,96,40,{lueur:T>=p2('tiers')?1:0,maxW:600});
        e(lettre('05b-reponse','B'),'✗ B : pas pareilles',150,560,36,ROUGE,{maxW:420}); F([[lettre('05b-reponse','C'),'✗ C : ',ROUGE],[lettre('05b-reponse','C'),[1,4],ROUGE]],380,640,32,{maxW:240}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : trois fenêtres (en rangées de carreaux pareils) */
      const R=[[8,5],[11,3],[8,3]], Y=[170,350,530];
      R.forEach(([n,l],i)=>{ rangee(c,30,Y[i],n,l,rep&&i===2?lu(T,p1('Huit')):0); e(lettre('04-question','ABC'[i]),'ABC'[i],-22,Y[i]+39,44,'#212529',{fond:'#fff'}); });
      if(!rep){ F([[n1('huitièmes'),[3,8],ROSE],[n1('lavés'),` lavés${NBSP}?`,ROSE]],200,80,46,{lueur:1}); }
      else { F([[p1('trois'),'3 lavés sur 8 = '],[p1('huitièmes'),[3,8],VERT]],200,80,42,{lueur:T>=p1('huitièmes')?1:0,maxW:600});
        e(lettre('04b-reponse','A'),'✗ A : 3 sales, pas 3 lavés',265,299,30,ROUGE,{maxW:470}); e(lettre('04b-reponse','B'),'✗ B : 3 + 8 = 11, trop',265,479,30,ROUGE,{maxW:470}); }
    } else if(T>=l3){ clair(c); /* les parts doivent être pareilles */
      if(T>=m3('Quatre')){ hublotFR120P(c,260,330,170,4,0,{inegal:[50,140,70,100]}); }
      if(T>=m3('différentes')){ const u=Math.min(1,(T-m3('différentes'))/.5); c.strokeStyle='#e03131'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(120,190); c.lineTo(120+280*u,190+280*u); c.moveTo(400,190); c.lineTo(400-280*u,190+280*u); c.stroke(); }
      e(m3('pas'),'pas des quarts',260,620,48,ROUGE);
      if(T>=m3('pareilles')){ hublotFR120P(c,800,330,170,4,0); e(m3('pareilles'),'4 parts pareilles',800,620,48,VERT); }
      e(m3('quarts'),'des quarts',800,72,48,BLEU);
    } else if(T>=l2){ clair(c); /* dessiner 2/5 sur une bande */
      F([[m2('cinquièmes'),'dessiner '],[m2('cinquièmes'),[2,5],ORANGE]],528,100,64);
      const x0=78, W=900, y0=290, H=170, tc=m2('cinq'), k=T>=tc?Math.min(4,Math.floor((T-tc)/.25)+1):0;
      bandePartsE(c,528,y0+H/2,W,H,1,i=>0,{fond:'#fff4e6',bord:'#7a4a1d'});
      for(let i=0;i<5;i++){ const p=T>=m2('colorie')+(i)*.3&&i<2?Math.min(1,(T-m2('colorie')-i*.3)/.3):0; if(p>0){ c.fillStyle='#ffa94d'; c.globalAlpha=p; c.fillRect(x0+4+i*W/5,y0+4,W/5-8,H-8); c.globalAlpha=1; } }
      c.save(); c.setLineDash([16,10]); c.strokeStyle='#7a4a1d'; c.lineWidth=6; for(let i=1;i<=k;i++){ c.beginPath(); c.moveTo(x0+i*W/5,y0-16); c.lineTo(x0+i*W/5,y0+H+16); c.stroke(); } c.restore();
      e(m2('pareilles'),'5 parts pareilles',528,570,48,BLEU); e(m2('deux',2),'2 parts coloriées',528,668,48,ORANGE);
    } else if(T>=l1){ clair(c); /* la fenêtre de 6 carreaux pareils : 4 lavés */
      const t4=m1('lavé'), k=T>=t4?Math.min(4,Math.floor((T-t4)/.35)+1):0;
      fenetreFR120P(c,50,110,3,2,180,210,i=>i<k,{e:14});
      e(m1('six'),'6 carreaux pareils',890,150,44,BLEU,{maxW:400}); e(m1('quatre'),'4 lavés',890,300,48,VERT,{maxW:400});
      if(T>=m1('sixièmes')) F([[m1('sixièmes'),[4,6],VERT],[m1('fenêtre',2),' de la fenêtre']],890,470,56,{lueur:1,maxW:400});
    } else { /* l'accroche : la façade, la nacelle, la grande fenêtre */
      c.fillStyle='#e9c46a'; c.fillRect(-120,0,1300,720); c.strokeStyle='rgba(122,74,29,.25)'; c.lineWidth=3; for(let y=60;y<720;y+=60){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
      for(const [x,y] of [[470,30],[800,30],[470,510]]) fenetreFR120P(c,x,y,2,2,110,80,()=>y<100);
      fenetreFR120P(c,470,270,3,2,72,82,k=>k<2,{e:10});
      nacelleFR120P(c,180,690,.78);
      e(m0('Hugo'),'Hugo',180,46,50,BLEU); e(m0('vitres'),'laveur de vitres',960,330,42,VERT,{maxW:320}); e(m0('raclette'),'seau et raclette',960,610,40,ORANGE,{maxW:320});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Quelle fenêtre a',[n1('Quelle'),n1('fenêtre'),n1('a')]),phraseE(`trois huitièmes de lavés${NBSP}?`,[n1('trois'),n1('huitièmes'),n1('de'),n1('lavés')])],
      ['8 carreaux, 5 lavés','11 carreaux, 3 lavés','8 carreaux, 3 lavés'].map(s=>s.replace(/(\d) /g,'$1'+NBSP)),
      [phraseE(`8 carreaux pareils, 3${NBSP}lavés${NBSP}:`,[p1('Huit'),p1('carreaux'),p1('pareils'),p1('trois')]),phraseE('trois huitièmes',[p1('trois',2),p1('huitièmes')])]),
    question('05-question','05b-reponse','A',[phraseE(`Quel hublot montre un tiers${NBSP}?`,[n2('Quel'),n2('hublot'),n2('montre'),n2('un'),n2('tiers')])],
      ['3 parts pareilles, 1 colorée','3 parts pas pareilles, 1 colorée','4 parts pareilles, 1 colorée'].map(s=>s.replace(/, 1 /,', 1'+NBSP)),
      [phraseE(`3 parts pareilles, 1${NBSP}colorée${NBSP}:`,[p2('Trois'),p2('parts'),p2('pareilles'),p2('une')]),phraseE('un tiers',[p2('un'),p2('tiers')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Dessiner<br>une fraction');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Les vitres du laveur de vitres',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
