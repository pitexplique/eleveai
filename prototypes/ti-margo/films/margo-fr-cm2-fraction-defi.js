/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 125 : « Le chat et le chien » (micro fraction_defi), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-defi-short.json.
   Un chat dort environ 2/3 de la journée, un chien environ 1/2. Q : A le chat, B le chien, C autant → A (2/3 = 4/6 > 3/6 = 1/2).
   Pendant la question, les journées ne sont PAS coloriées (sinon la réponse se voit). Bandes de même longueur, parts égales au pixel.
   À toi : 1 journée = 24 h, combien d'heures dort le chien ? Dessins propres à l'épisode (suffixe FR125). Ceinture JAUNE.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR125(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR125(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR125, sans carton ; réduite pour tenir dans maxW */
function liFR125(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR125(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR125(n,d){ return `<span class="frFR125"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR125(){ return `.frFR125{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR125 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR125 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR125(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR125(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* LE SALON de l'accroche */
function salonFR125(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,440,1056,280);
  c.strokeStyle='#d4a373'; c.lineWidth=3; for(let x=-40;x<1100;x+=120){ c.beginPath(); c.moveTo(x,440); c.lineTo(x+60,720); c.stroke(); }
  c.fillStyle='#a5d8ff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(430,120,200,170,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(530,120); c.lineTo(530,290); c.moveTo(430,205); c.lineTo(630,205); c.stroke(); }
/* UN CHAT roulé en boule, endormi (x, y = le centre), s ≈ 1 → 170 px de large */
function chatFR125(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); const O='#f08c00', F='#a25a00'; c.lineWidth=3; c.strokeStyle=F;
  c.fillStyle=O; c.beginPath(); c.ellipse(0,0,84,52,0,0,7); c.fill(); c.stroke();
  c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.arc(8,8,62,.2*Math.PI,.85*Math.PI); c.stroke(); c.strokeStyle=O; c.lineWidth=11; c.stroke();
  c.strokeStyle=F; c.lineWidth=3; c.fillStyle=O; c.beginPath(); c.arc(-56,-10,38,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(-56+sx*14,-42); c.lineTo(-56+sx*32,-66); c.lineTo(-56+sx*36,-30); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#212529'; c.lineWidth=3; for(const sx of [-1,1]){ c.beginPath(); c.arc(-56+sx*14,-12,7,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle='#e64980'; c.beginPath(); c.arc(-56,0,4,0,7); c.fill(); c.restore(); }
/* UN CHIEN couché, endormi, tête posée sur les pattes (x, yBas), s ≈ 1 → 220 px de large */
function chienFR125(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); const B='#c08552', F='#6f4518'; c.lineWidth=3; c.strokeStyle=F; c.fillStyle=B;
  c.beginPath(); c.ellipse(20,-48,96,44,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-110,-24,90,22,11); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-82,-56,44,36,0,0,7); c.fill(); c.stroke();
  c.fillStyle=F; c.beginPath(); c.ellipse(-60,-50,16,30,.3,0,7); c.fill();
  c.fillStyle='#e9c39b'; c.beginPath(); c.ellipse(-118,-46,22,16,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-134,-50,7,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-90,-66,7,.15*Math.PI,.85*Math.PI); c.stroke();
  c.strokeStyle=F; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(112,-52); c.quadraticCurveTo(150,-40,140,-10); c.stroke(); c.restore(); }
/* LE PANIER du chien et LE COUSSIN du chat */
function panierFR125(c,x,y){ c.fillStyle='#8f6a3a'; c.strokeStyle='#5c4320'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,170,46,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(x,y-6,140,30,0,0,7); c.fill(); }
function coussinFR125(c,x,y){ c.fillStyle='#748ffc'; c.strokeStyle='#4263eb'; c.lineWidth=4; c.beginPath(); c.roundRect(x-130,y-34,260,68,30); c.fill(); c.stroke(); }
/* UNE JOURNÉE en bande (x = le bord gauche, y = le milieu), L × h, en n parts pareilles, k coloriées ; gros traits toutes les g parts */
function journeeFR125(c,x,y,L,h,n,k,coul,{g=1,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-14,y-h/2-14,L+28,h+28,16); c.fill(); }
  c.fillStyle='#fff'; c.fillRect(x,y-h/2,L,h); c.fillStyle=coul; for(let i=0;i<k;i++) c.fillRect(x+i*L/n,y-h/2,L/n,h);
  c.strokeStyle='#343a40'; for(let i=1;i<n;i++){ c.lineWidth=i%g===0?6:3; c.beginPath(); c.moveTo(x+i*L/n,y-h/2); c.lineTo(x+i*L/n,y+h/2); c.stroke(); }
  c.lineWidth=5; c.strokeRect(x,y-h/2,L,h); }

FILMS['fraction-defi']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":5.625,"01-question":17.725,"01b-reponse":14.065,"02-commentaire":7.95,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-defi'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:44px!important;line-height:1.08;} ${cssFrFR125()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Chut')-.08, tA=lettre('01b-reponse','A'), tRepC=mc('Réponds');
  const XB=250, LB=720, Y1=230, Y2=470, HB=90;
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR125(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR125(c,T,parts,x,y,taille,o);
    if(T<q){ salonFR125(c); coussinFR125(c,260,520); chatFR125(c,260,462,1); panierFR125(c,780,540); chienFR125(c,800,540,1);
      e(m0('Chut'),'Chut…',528,70,54,ROSE); e(m0('dorment'),'ils dorment encore',528,360,38,BLEU,{maxW:520});
      tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
    chatFR125(c,125,Y1,.72); chienFR125(c,132,Y2+60,.74);
    if(T<com){ const rep=T>=r;
      if(!rep){ journeeFR125(c,XB,Y1,LB,HB,1,0,'#74c0fc'); journeeFR125(c,XB,Y2,LB,HB,1,0,'#ffa94d');
        F([[mq('environ'),'environ '],[mq('deux'),[2,3],BLEU],[mq('journée'),' de la journée']],XB+LB/2,Y1-112,38);
        F([[mq('environ',2),'environ '],[mq('moitié'),[1,2],ORANGE],[mq('moitié'),' de la journée']],XB+LB/2,Y2-112,38);
        e(mq('Lequel'),`qui dort le plus${NBSP}?`,528,640,40,ROSE,{lueur:1,maxW:520}); tab.maj(); return; }
      const k1=T>=mr('sixièmes')?4:0, k2=T>=mr('sixièmes',2)?3:0;
      journeeFR125(c,XB,Y1,LB,HB,T>=mr('Deux')?6:3,k1,'#74c0fc',{g:2,lueur:T>=mr('chat')?1:0}); journeeFR125(c,XB,Y2,LB,HB,T>=mr('moitié')?6:2,k2,'#ffa94d',{g:3});
      F([[mr('Deux'),[2,3],BLEU],[mr('quatre'),' = '],[mr('sixièmes'),[4,6],BLEU]],XB+LB/2,Y1-112,40);
      F([[mr('moitié'),[1,2],ORANGE],[mr('trois'),' = '],[mr('sixièmes',2),[3,6],ORANGE]],XB+LB/2,Y2-112,40);
      F([[mr('chat'),[4,6],BLEU],[mr('plus'),' > '],[mr('plus'),[3,6],ORANGE]],260,636,36,{lueur:T>=mr('plus')?1:0});
      e(lettre('01b-reponse','B'),'✗ B : le chien dort moins',740,604,28,ROUGE,{maxW:440}); e(lettre('01b-reponse','C'),'✗ C : pas autant',740,668,28,ROUGE,{maxW:440});
      tab.maj(); return; }
    /* à toi : 24 heures */
    chienFR125(c,132,Y2+60,.74);
    journeeFR125(c,XB,Y2,LB,HB,1,0,'#ffa94d');
    e(mc('toi'),`À toi${NBSP}!`,528,64,52,ORANGE);
    e(tRepC,`Réponds en commentaire${NBSP}!`,528,640,36,BLEU,{maxW:560});
    F([[mc('journée'),'1 journée = '],[mc('vingt-quatre'),`24${NBSP}h`,VERT]],XB+LB/2,Y1-40,42);
    F([[mc('chien'),'le chien : '],[mc('chien'),[1,2],ORANGE],[mc('chien'),' de la journée']],XB+LB/2,Y2-112,36);
    e(mc('Combien'),`combien d'heures${NBSP}?`,XB+LB/2,Y2+110,34,ROSE,{lueur:1,maxW:520});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE(`Lequel dort le plus${NBSP}?`,[mq('Lequel'),mq('dort',2),mq('le'),mq('plus')])];
  const rep=[phraseE('2 tiers = 4 sixièmes,',[mr('Deux'),mr('tiers'),mr("c'est"),mr('quatre'),mr('sixièmes')]),phraseE('la moitié = 3 sixièmes.',[mr('La'),mr('moitié'),mr('trois'),mr('trois'),mr('sixièmes',2)])];
  poserMiniature(outils,q-.3,`Défi<br>fractions`,ardoiseMini([['2 tiers ou 1 demi ?','#f8f9fa'],['qui dort le plus ?','#ffd43b']]));
  return { clips,FIN,titre:'Le chat et le chien',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['le chat','le chien','autant']),
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
