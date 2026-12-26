/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 127 : « Les planches du menuisier » (micro fraction_mixte_regrouper), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-regrouper-paysage.json.
   Paul, menuisier : 2 planches + 2/3 de planche = 8/3 (2 × 3 + 2 = 8).
   Q1 3 + 1/4 : A 13/4, B 4/4, C 7/4 → A ; Q2 1 + 3/5 : A 4/5, B 8/5, C 3/5 → B.
   Pendant les questions, les planches entières ne sont pas coupées (sinon on compte la réponse). Planches de même longueur, parts égales au pixel.
   Fractions EMPILÉES. Dessins propres à l'épisode (suffixe FR127P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR127P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR127P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR127P, sans carton ; réduite pour tenir dans maxW */
function liFR127P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR127P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR127P(n,d){ return `<span class="frFR127P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR127P(){ return `.frFR127P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR127P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR127P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR127P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR127P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UNE PLANCHE (x = bord gauche, y = le milieu), longueur L d'une planche entière, h ; coupée en n parts, seules les k premières existent (le reste en pointillés) */
function plancheFR127P(c,x,y,L,h,n,k=n,{lueur=0}={}){ const w=L*k/n;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-12,y-h/2-12,w+24,h+24,12); c.fill(); }
  if(k<n){ c.save(); c.setLineDash([10,8]); c.strokeStyle='#adb5bd'; c.lineWidth=3; c.strokeRect(x+w,y-h/2,L-w,h); c.restore(); }
  c.fillStyle='#e0a96d'; c.fillRect(x,y-h/2,w,h); c.strokeStyle='#c08552'; c.lineWidth=2;
  for(const dy of [-.25,.05,.3]){ c.beginPath(); c.moveTo(x+6,y+dy*h); c.bezierCurveTo(x+w*.3,y+dy*h-6,x+w*.6,y+dy*h+6,x+w-6,y+dy*h); c.stroke(); }
  c.strokeStyle='#7f5539'; c.lineWidth=4; for(let i=1;i<k;i++){ c.beginPath(); c.moveTo(x+i*L/n,y-h/2); c.lineTo(x+i*L/n,y+h/2); c.stroke(); } c.lineWidth=4; c.strokeRect(x,y-h/2,w,h); }
/* UNE SCIE (établi de l'accroche) */
function scieFR127P(c,x,y){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+220,y-8); c.lineTo(x+220,y+30); c.lineTo(x,y+30); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); for(let i=0;i<22;i++){ c.lineTo(x+i*10,y+30); c.lineTo(x+i*10+5,y+38); } c.stroke(); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(x-70,y-14,80,56,16); c.fill(); c.stroke(); c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x-52,y,44,26,10); c.fill(); }

FILMS['fraction-regrouper']=function(outils){
  const NBSP='\u00a0', X=`${NBSP}×${NBSP}`;
  const DUR={"00-accroche":6.91,"01-tiers":5.94,"02-couper":10.175,"03-calcul":6.6,"04-question":15.75,"04b-reponse":13.95,"05-question":15.885,"05b-reponse":12,"06-appris":13.105,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-tiers":1.2,"02-couper":1.2,"03-calcul":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-regrouper'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:52px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR127P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-tiers'), m2=M('02-couper'), m3=M('03-calcul'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Paul')-.08;
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR127P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR127P(c,T,parts,x,y,taille,o);
    const nom=(t,txt,x,y,coul,taille=40)=>{ if(T>=t) ecrire(c,txt,x,y,taille,coul); };
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR127P(c,T,mA('Une'),[['1. 1 = '],[[3,3]],[' = '],[[4,4]],[' = '],[[5,5]]],-60,180,46,CR);
      liFR127P(c,T,mA('Je'),`2. entiers${X}bas + haut`,-60,330,46,CR);
      liFR127P(c,T,mA('le',3),'3. le nombre du bas ne change pas',-60,480,46,CRAIE.jaune);
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : 1 + 3/5 */
      const L=380, X0=-10;
      if(!rep){ plancheFR127P(c,X0,230,L,70,1); plancheFR127P(c,X0,350,L,70,5,3);
        F([[n2('Une'),'1 + '],[n2('cinquièmes'),[3,5],VERT]],195,100,46); e(n2('combien'),`combien de cinquièmes${NBSP}?`,195,600,36,ROSE,{lueur:1,maxW:540}); }
      else { plancheFR127P(c,X0,180,L,70,T>=p2('planche')?5:1); plancheFR127P(c,X0,300,L,70,5,3,{lueur:T>=p2('trois')?1:0});
        nom(p2('cinq'),'5',405,180,BLEU); nom(p2('trois'),'3',405,300,VERT);
        F([[p2('Plus'),'5 + 3'],[p2('huit'),' = 8']],195,400,40);
        F([[p2('cinquièmes',2),[8,5],VERT],[p2('cinquièmes',2),' en tout']],195,490,36,{lueur:T>=p2('cinquièmes',2)?1:0});
        e(lettre('05b-reponse','A'),'✗ A : 1 + 3',195,620,28,ROUGE,{maxW:260}); e(lettre('05b-reponse','C'),'✗ C : la planche oubliée',195,672,28,ROUGE,{maxW:540}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : 3 + 1/4 */
      const L=380, X0=-10, Y=[150,250,350,450];
      if(!rep){ for(let j=0;j<3;j++) plancheFR127P(c,X0,Y[j],L,64,1); plancheFR127P(c,X0,Y[3],L,64,4,1);
        F([[n1('trois'),'3 + '],[n1('quart'),[1,4],VERT]],195,60,40); e(n1('Combien'),`combien de quarts${NBSP}?`,195,580,36,ROSE,{lueur:1,maxW:540}); }
      else { const cp=T>=p1('planche'); for(let j=0;j<3;j++) plancheFR127P(c,X0,Y[j]-30,L,60,cp?4:1); plancheFR127P(c,X0,Y[3]-30,L,60,4,1,{lueur:T>=p1('Plus')?1:0});
        for(let j=0;j<3;j++) nom(j?p1('douze'):p1('quatre'),'4',405,Y[j]-30,BLEU); nom(p1('Plus'),'1',405,Y[3]-30,VERT);
        F([[p1('Trois'),`3${X}4`],[p1('douze'),' = 12']],98,522,32);
        if(T>=p1('Plus')) F([[p1('Plus'),'12 + 1'],[p1('treize'),' = 13']],294,522,32);
        F([[p1('quarts',3),[13,4],VERT],[p1('quarts',3),' en tout']],195,604,34,{lueur:T>=p1('quarts',3)?1:0});
        e(lettre('04b-reponse','B'),'✗ B : 3 + 1',80,684,28,ROUGE,{maxW:250}); e(lettre('04b-reponse','C'),'✗ C : 3 + 4',320,684,28,ROUGE,{maxW:250}); }
    } else if(T>=l3){ clair(c); /* le calcul : 2 × 3 + 2 = 8 */
      for(const [y,k] of [[110,3],[200,3],[290,2]]) plancheFR127P(c,280,y,480,60,3,k);
      F([[m3('deux'),'2',BLEU],[m3('fois'),X],[m3('trois'),'3',VERT],[m3('plus'),' + '],[m3('deux',2),'2',ROSE],[m3('huit'),' = 8']],520,430,58);
      e(m3('six'),`2${X}3 = 6`,330,530,32,BLEU,{maxW:300}); e(m3('huit'),'6 + 2 = 8',710,530,32,ROSE,{maxW:300});
      F([[m3('huit',2),[8,3],ROSE],[m3('tiers'),' de planche']],520,636,46,{lueur:T>=m3('tiers')?1:0});
    } else if(T>=l2){ clair(c); /* les planches coupées en tiers */
      const cp=T>=m2('Chaque'); plancheFR127P(c,60,190,660,90,cp?3:1); plancheFR127P(c,60,330,660,90,cp?3:1); plancheFR127P(c,60,470,660,90,3,2,{lueur:T>=m2('Plus')?1:0});
      nom(m2('trois'),'3',820,190,BLEU,52); nom(m2('six'),'3',820,330,BLEU,52); nom(m2('Plus'),'2',820,470,VERT,52);
      e(m2('Combien'),`combien de tiers en tout${NBSP}?`,520,70,40,ROSE,{maxW:900});
      if(T>=m2('six')) e(m2('six'),'6 tiers',960,260,34,BLEU,{maxW:220});
      F([[m2('huit'),'2 + '],[m2('huit'),[2,3],VERT],[m2('huit'),' = '],[m2('huit'),[8,3],ROSE]],520,640,48,{lueur:T>=m2('tiers',5)?1:0});
    } else if(T>=l1){ clair(c); /* 2 planches entières et 2/3 de planche */
      plancheFR127P(c,60,190,660,90,1); plancheFR127P(c,60,330,660,90,1); if(T>=m1('deux',2)) plancheFR127P(c,60,470,660,90,3,2);
      nom(m1('planches'),'1',820,190,BLEU,52); nom(m1('planches'),'1',820,330,BLEU,52); if(T>=m1('tiers')) F([[m1('tiers'),[2,3],VERT]],820,470,44);
      e(m1('étagère'),'pour une étagère',520,70,40,ORANGE,{maxW:700});
      F([[m1('planches'),'2 planches + '],[m1('tiers'),[2,3],VERT],[m1('planche'),' de planche']],520,640,46);
    } else { /* l'accroche : l'atelier, Paul mesure une planche, la scie sur l'établi */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,720); c.fillStyle='#d4a373'; for(let x=-120;x<1180;x+=110) c.fillRect(x,0,8,520);
      c.fillStyle='#b08968'; c.fillRect(-120,520,1300,200);
      c.fillStyle='#7f5539'; c.fillRect(420,440,640,34); c.fillRect(440,474,30,160); c.fillRect(1010,474,30,160);
      plancheFR127P(c,470,420,440,36,1); scieFR127P(c,640,350);
      c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2; c.fillRect(470,398,300,8); c.strokeRect(470,398,300,8);
      persoFR127P(c,250,700,.9,{peau:'#f1c27d',cheveux:'#8d5524',coupe:'court',haut:'#2f9e44',bas:'#1864ab',tablier:'#8f6a3a',mains:[[-80,-250],[130,-280]],
        tenu:cc=>{ cc.fillStyle='rgba(165,216,255,.55)'; cc.strokeStyle='#343a40'; cc.lineWidth=4; cc.beginPath(); cc.roundRect(-40,-466,80,32,12); cc.fill(); cc.stroke(); cc.beginPath(); cc.moveTo(0,-466); cc.lineTo(0,-434); cc.stroke(); }});
      e(m0('Paul'),'Paul',250,60,52,BLEU); e(m0('menuisier'),'menuisier',740,150,48,ORANGE);
      e(m0('tables'),'tables, portes, étagères',740,640,38,VERT,{lueur:1,maxW:520});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('3 planches et 1 quart.',[n1('trois'),n1('planches'),n1('et'),n1('un'),n1('quart')]),phraseE(`Combien de quarts${NBSP}?`,[n1('Combien'),n1('de',2),n1('quarts')])],
      [frFR127P(13,4),frFR127P(4,4),frFR127P(7,4)],
      [phraseE('1 planche = 4 quarts.',[p1('Une'),p1('planche'),p1('planche'),p1('quatre'),p1('quarts')]),phraseE(`12 + 1 = 13 quarts${NBSP}!`,[p1('douze'),p1('Plus'),p1('un'),p1('treize'),p1('treize'),p1('quarts',3)])]),
    question('05-question','05b-reponse','B',[phraseE(`1 planche et 3 cinquièmes${NBSP}:`,[n2('Une'),n2('planche'),n2('et'),n2('trois'),n2('cinquièmes')]),phraseE(`combien de cinquièmes${NBSP}?`,[n2('combien'),n2('de',2),n2('cinquièmes',2)])],
      [frFR127P(4,5),frFR127P(8,5),frFR127P(3,5)],
      [phraseE(`1 planche = 5${NBSP}cinquièmes.`,[p2('Une'),p2('planche'),p2('planche'),p2('cinquièmes')]),phraseE(`5 + 3 = 8 cinquièmes${NBSP}!`,[p2('Plus'),p2('Plus'),p2('trois'),p2('huit'),p2('huit'),p2('cinquièmes',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'En une seule<br>fraction');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Les planches du menuisier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
