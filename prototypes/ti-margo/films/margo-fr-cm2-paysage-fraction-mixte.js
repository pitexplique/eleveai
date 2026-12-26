/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 126 : « Les bobines de l'électricienne » (micro fraction_mixte_ecrire), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-mixte-paysage.json.
   Mélanie, électricienne : 1 bobine = 4 quarts ; 9/4 = 2 + 1/4 (9 ÷ 4 = 2, reste 1).
   Q1 7/3 : A 1 + 4/3, B 3 + 1/3, C 2 + 1/3 → C ; Q2 11/5 : A 2 + 1/5, B 1 + 1/5, C 2 + 1/11 → A.
   Pendant les questions, les morceaux sont en ligne (pas encore rangés). Morceaux = secteurs exacts (360°/n). Fractions EMPILÉES.
   Dessins propres à l'épisode (suffixe FR126P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR126P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR126P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR126P, sans carton ; réduite pour tenir dans maxW */
function liFR126P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR126P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR126P(n,d){ return `<span class="frFR126P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR126P(){ return `.frFR126P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR126P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR126P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR126P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR126P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
    piece(g,new THREE.CylinderGeometry(.17,.17,.12,22),j,[-.62,.06,.32],CONTOUR_FIN).rotation.x=Math.PI/2; piece(g,new THREE.CylinderGeometry(.06,.06,.13,14),n,[-.62,.06,.33],null).rotation.x=Math.PI/2;
    piece(g,new THREE.BoxGeometry(.7,.012,.06),toon(0xffe066),[-1.0,.008,.32],CONTOUR_FIN); }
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
/* UN MORCEAU de bobine = un secteur de 360°/n : (x, y) = la pointe (le centre de la bobine), R, a = angle du milieu */
function morceauFR126P(c,x,y,R,a,n){ const d=Math.PI/n; c.save(); c.lineJoin='round';
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a-d,a+d); c.closePath(); c.fill();
  c.strokeStyle='#ffa94d'; c.lineWidth=2; for(const k of [.55,.7,.85]){ c.beginPath(); c.arc(x,y,R*k,a-d+.04,a+d-.04); c.stroke(); }
  c.fillStyle='#d4a373'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R*.36,a-d,a+d); c.closePath(); c.fill();
  c.strokeStyle='#7a2e05'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a-d,a+d); c.closePath(); c.stroke(); c.restore(); }
/* UNE BOBINE entière, coupée en n (n = 1 : pas de coupe) */
function bobineFR126P(c,x,y,R,n,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,R+16,0,7); c.fill(); }
  if(n>1){ for(let j=0;j<n;j++) morceauFR126P(c,x,y,R,-Math.PI/2+Math.PI/n+j*2*Math.PI/n,n); return; }
  c.fillStyle='#e8590c'; c.strokeStyle='#7a2e05'; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
  c.strokeStyle='#ffa94d'; c.lineWidth=2; for(const k of [.55,.7,.85]){ c.beginPath(); c.arc(x,y,R*k,0,7); c.stroke(); }
  c.fillStyle='#d4a373'; c.beginPath(); c.arc(x,y,R*.36,0,7); c.fill(); c.strokeStyle='#7a2e05'; c.lineWidth=3; c.stroke(); }

FILMS['fraction-mixte']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":7.24,"01-quarts":9.495,"02-regrouper":11.29,"03-division":7.87,"04-question":19.39,"04b-reponse":16.18,"05-question":15.12,"05b-reponse":14.84,"06-appris":11.98,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-quarts":1.2,"02-regrouper":1.2,"03-division":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-mixte'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:50px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR126P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-quarts'), m2=M('02-regrouper'), m3=M('03-division'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Mélanie')-.08;
  const pr=(T,t,d=.8)=>Math.max(0,Math.min(1,(T-t)/d)), lisse=u=>u<=0?0:u>=1?1:u*u*(3-2*u), UP=-Math.PI/2;
  /* N morceaux d'une bobine en n : en ligne (ligne(i) = [x, y]), puis rangés (u de 0 à 1) en bobines entières aux centres G, le reste aux places Rs */
  function morceaux(c,N,n,R,ligne,G,Rs,u){ const pleines=Math.floor(N/n);
    for(let i=0;i<N;i++){ const [x0,y0]=ligne(i), g=Math.floor(i/n); let x1,y1,a1;
      if(!u){ morceauFR126P(c,x0,y0,R,UP,n); continue; }
      if(g<pleines){ [x1,y1]=G[g]; a1=UP+(i%n)*2*Math.PI/n+(n%2?0:Math.PI/n); } else { [x1,y1]=Rs[i-pleines*n]; a1=UP; }
      let a0=UP; if(a1-a0>Math.PI) a1-=2*Math.PI; morceauFR126P(c,x0+(x1-x0)*u,y0+(y1-y0)*u,R,a0+(a1-a0)*u,n); } }
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR126P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR126P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR126P(c,T,mA('Quatre'),[['1. '],[[4,4]],[' = 1,   '],[[3,3]],[' = 1']],-60,180,46,CR);
      liFR126P(c,T,mA('Je'),[[`2. haut${NBSP}÷${NBSP}bas : le quotient donne les entiers`]],-60,330,46,CR);
      liFR126P(c,T,mA('reste'),'3. le reste donne le morceau',-60,480,46,CRAIE.jaune);
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : 11 cinquièmes */
      const ligne=i=>[-10+(i%6)*84,i<6?330:470];
      if(!rep){ F([[n2('onze'),[11,5],ROSE],[n2('bobine'),' de bobine']],195,90,44); if(T>=n2('cinquièmes')) morceaux(c,11,5,56,ligne,[],[],0);
        e(n2('Et'),`1 bobine = 5 cinquièmes`,195,630,34,BLEU,{maxW:540}); }
      else { const u=lisse((T-p2('un'))/.9); morceaux(c,11,5,64,ligne,[[30,200],[200,200]],[[350,224]],u);
        if(u>=1){ e(p2('un'),'1',30,300,30,VERT); e(p2('un'),'1',200,300,30,VERT); }
        F([[p2('divisé'),`11${NBSP}÷${NBSP}5`],[p2('deux'),' = 2'],[p2('reste'),', reste '],[p2('un',2),'1']],195,390,38);
        F([[p2('deux',2),[11,5],ROSE],[p2('deux',2),' = 2 + '],[p2('cinquième'),[1,5],ROSE]],195,480,36,{lueur:T>=p2('cinquième')?1:0});
        if(T>=p2('cinquième')) F([[p2('cinquième'),[1,5],ROSE]],350,300,26);
        e(lettre('05b-reponse','B'),'✗ B : une bobine oubliée',195,590,28,ROUGE,{maxW:540}); e(lettre('05b-reponse','C'),'✗ C : ce sont des cinquièmes',195,652,28,ROUGE,{maxW:540}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : 7 tiers */
      const ligne=i=>[10+(i%4)*120,i<4?330:480];
      if(!rep){ F([[n1('sept'),[7,3],ROSE],[n1('bobine'),' de bobine']],195,90,44); if(T>=n1('tiers')) morceaux(c,7,3,64,ligne,[],[],0);
        e(n1('Combien'),`bobines entières${NBSP}? morceau${NBSP}?`,195,640,34,ROSE,{lueur:1,maxW:540}); }
      else { const u=lisse((T-p1('bobine'))/.9); morceaux(c,7,3,70,ligne,[[40,200],[210,200]],[[360,232]],u);
        if(u>=1){ e(p1('bobine'),'1',40,300,30,VERT); e(p1('bobine'),'1',210,300,30,VERT); }
        F([[p1('divisé'),`7${NBSP}÷${NBSP}3`],[p1('deux'),' = 2'],[p1('reste'),', reste '],[p1('un'),'1']],195,390,38);
        F([[p1('deux',2),[7,3],ROSE],[p1('deux',2),' = 2 + '],[p1('tiers',2),[1,3],ROSE]],195,480,36,{lueur:T>=p1('tiers',2)?1:0});
        if(T>=p1('tiers',2)) F([[p1('tiers',2),[1,3],ROSE]],360,300,26);
        if(T>=lettre('04b-reponse','A')) F([[lettre('04b-reponse','A'),'✗ A : ',ROUGE],[lettre('04b-reponse','A'),[4,3],ROUGE],[lettre('04b-reponse','A'),' > 1',ROUGE]],195,590,28,{maxW:540});
        e(lettre('04b-reponse','B'),'✗ B : 3 = le nombre de parts',195,660,28,ROUGE,{maxW:540}); }
    } else if(T>=l3){ clair(c); /* le calcul : 9 ÷ 4 */
      for(const x of [120,330]) bobineFR126P(c,x,200,90,4); morceauFR126P(c,520,236,90,UP,4);
      F([[m3('neuf'),`9${NBSP}÷${NBSP}4`],[m3('deux'),' = '],[m3('deux'),'2',VERT],[m3('reste'),', reste '],[m3('un'),'1',ROSE]],520,410,52);
      e(m3('bobines'),'2 bobines entières',300,520,34,VERT,{maxW:500}); e(m3('quart'),'1 morceau',760,520,34,ROSE,{maxW:400});
      F([[m3('deux',2),[9,4],BLEU],[m3('deux',2),' = 2 + '],[m3('quart'),[1,4],ROSE]],520,632,44,{lueur:T>=m3('quart')?1:0});
    } else if(T>=l2){ clair(c); /* les quarts se rangent par 4 */
      const u=lisse((T-m2('fais'))/1); morceaux(c,9,4,72,i=>[75+i*110,560],[[200,300],[480,300]],[[760,340]],u);
      e(m2('bobine'),'4 quarts = 1 bobine',520,80,40,BLEU,{maxW:800});
      if(u>=1){ e(m2('bobines'),'1',200,420,32,VERT); e(m2('bobines'),'1',480,420,32,VERT); }
      F([[m2('deux',2),`2${NBSP}×${NBSP}4`],[m2('huit'),' = 8']],860,180,40);
      if(T>=m2('quart')) F([[m2('quart'),[1,4],ROSE]],760,440,30);
      F([[m2('deux',3),[9,4],BLEU],[m2('deux',3),' = 2 + '],[m2('quart',2),[1,4],ROSE]],520,660,44,{lueur:T>=m2('quart',2)?1:0});
    } else if(T>=l1){ clair(c); /* 1 bobine = 1, en quarts ; 9 quarts */
      bobineFR126P(c,200,240,110,T>=m1('coupe')?4:1); e(m1('un'),'1 bobine = 1',200,410,38,BLEU,{maxW:400});
      if(T>=m1('quarts')) e(m1('quarts'),'coupée en 4 quarts',620,150,40,VERT,{maxW:600});
      if(T>=m1('neuf')) for(let i=0;i<9;i++) morceauFR126P(c,75+i*110,600,72,UP,4);
      F([[m1('quarts',2),[9,4],ROSE],[m1('quarts',2),' de bobine']],680,330,52,{lueur:T>=m1('quarts',2)?1:0});
    } else { /* l'accroche : la maison en travaux, Mélanie déroule le câble */
      c.fillStyle='#f1f3f5'; c.fillRect(-120,0,1300,720); c.fillStyle='#dee2e6'; for(let x=-120;x<1180;x+=90) for(let y=0;y<540;y+=50) c.fillRect(x+((y/50)%2)*45,y,86,46);
      c.fillStyle='#ced4da'; c.fillRect(-120,540,1300,180);
      c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(760,260,70,100,10); c.fill(); c.stroke(); c.beginPath(); c.arc(780,310,7,0,7); c.arc(810,310,7,0,7); c.fillStyle='#495057'; c.fill();
      c.fillStyle='#8f6a3a'; c.strokeStyle='#5c4320'; c.lineWidth=5; c.beginPath(); c.arc(560,520,150,0,7); c.fill(); c.stroke();
      c.fillStyle='#e8590c'; c.beginPath(); c.arc(560,520,118,0,7); c.fill(); c.strokeStyle='#ffa94d'; c.lineWidth=2; for(const r of [70,85,100,112]){ c.beginPath(); c.arc(560,520,r,0,7); c.stroke(); }
      c.fillStyle='#d4a373'; c.beginPath(); c.arc(560,520,52,0,7); c.fill(); c.strokeStyle='#5c4320'; c.lineWidth=4; c.stroke();
      c.strokeStyle='#e8590c'; c.lineWidth=8; c.beginPath(); c.moveTo(560,402); c.quadraticCurveTo(450,380,360,470); c.stroke();
      persoFR126P(c,270,700,.9,{peau:'#8d5524',cheveux:'#1b1b1b',coupe:'queue',coiffe:'casque',haut:'#1864ab',bas:'#343a40',gants:'#ffd43b',mains:[[-80,-250],[100,-260]]});
      e(m0('Mélanie'),'Mélanie',270,60,52,BLEU); e(m0('électricienne'),'électricienne',700,120,48,ORANGE);
      e(m0('prises'),'prises, lampes, câbles',700,660,38,VERT,{lueur:1,maxW:520});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Mélanie a utilisé 7 tiers.',[n1('Mélanie'),n1('a'),n1('utilisé'),n1('sept'),n1('tiers')]),phraseE('Combien de bobines entières,',[n1('Combien'),n1('de',2),n1('bobines'),n1('entières')]),phraseE(`et quel morceau${NBSP}?`,[n1('et'),n1('quel'),n1('morceau')])],
      [`1 + ${frFR126P(4,3)}`,`3 + ${frFR126P(1,3)}`,`2 + ${frFR126P(1,3)}`],
      [phraseE('3 tiers font 1 bobine.',[p1('Trois'),p1('tiers'),p1('font'),p1('une'),p1('bobine')]),phraseE(`7${NBSP}÷${NBSP}3 = 2, reste 1.`,[p1('Sept'),p1('deux'),p1('deux'),p1('reste'),p1('un')])]),
    question('05-question','05b-reponse','A',[phraseE('Et 11 cinquièmes',[n2('Et'),n2('onze'),n2('cinquièmes')]),phraseE(`de bobine${NBSP}?`,[n2('de'),n2('bobine')])],
      [`2 + ${frFR126P(1,5)}`,`1 + ${frFR126P(1,5)}`,`2 + ${frFR126P(1,11)}`],
      [phraseE('5 cinquièmes font 1.',[p2('Cinq'),p2('cinquièmes'),p2('font'),p2('un')]),phraseE(`11${NBSP}÷${NBSP}5 = 2, reste 1.`,[p2('Onze'),p2('deux'),p2('deux'),p2('reste'),p2('un',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Entiers et<br>fraction');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les bobines de l'électricienne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
