/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 121 : « Le sentier de la garde forestière » (micro fraction_droite), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-droite-paysage.json.
   Léa, garde forestière : le sentier de 0 (départ) à 1 (la cabane, 1 km) devient une droite graduée ; 3 panneaux → quarts ; je compte les parts, pas les traits.
   Q1 5 parts, banc au 2e trait → A 2/5 ; Q2 sentier jusqu'à 2 en tiers, 4/3 → B (juste après 1, au premier trait).
   Graduations régulières (calculées), 0, 1 (et 2) nommés. Fractions EMPILÉES. Dessins propres à l'épisode (suffixe FR121P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR121P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR121P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR121P, sans carton ; réduite pour tenir dans maxW */
function liFR121P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR121P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR121P(n,d){ return `<span class="frFR121P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR121P(){ return `.frFR121P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR121P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR121P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR121P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR121P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UNE DROITE GRADUÉE de x0 à x1 en n parts pareilles ; nombres = {i: '0'} écrits sous les traits ; parts(i) = lueur de la part i ; renvoie xDe(i) */
function droiteFR121P(c,x0,x1,y,n,{nombres={},parts=()=>0,coul='#212529',taille=44}={}){ const xs=i=>x0+(x1-x0)*i/n;
  for(let i=0;i<n;i++){ const l=parts(i); if(l>0){ c.strokeStyle=`rgba(255,146,43,${.9*Math.min(1,l)})`; c.lineWidth=18; c.lineCap='butt'; c.beginPath(); c.moveTo(xs(i),y); c.lineTo(xs(i+1),y); c.stroke(); } }
  c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0-24,y); c.lineTo(x1+24,y); c.stroke();
  for(let i=0;i<=n;i++){ const fort=i in nombres; c.lineWidth=fort?8:5; c.beginPath(); c.moveTo(xs(i),y-(fort?24:18)); c.lineTo(xs(i),y+(fort?24:18)); c.stroke(); }
  for(const [i,s] of Object.entries(nombres)) ecrire(c,s,xs(+i),y+62,taille,coul);
  return xs; }
/* UN SAPIN */
function sapinFR121P(c,x,yBas,s){ c.fillStyle='#7a4a1d'; c.fillRect(x-9*s,yBas-40*s,18*s,40*s); c.fillStyle='#2b8a3e'; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x-(70-k*14)*s,yBas-(36+k*50)*s); c.lineTo(x,yBas-(120+k*50)*s); c.lineTo(x+(70-k*14)*s,yBas-(36+k*50)*s); c.closePath(); c.fill(); } }
/* UN PETIT PANNEAU de bois sur un piquet, (x, yBas) = le pied */
function panneauFR121P(c,x,yBas,s=1){ c.fillStyle='#8f6a3a'; c.fillRect(x-5*s,yBas-90*s,10*s,90*s); c.fillStyle='#e9c46a'; c.strokeStyle='#7a4a1d'; c.lineWidth=3; c.beginPath(); c.roundRect(x-30*s,yBas-110*s,60*s,36*s,6); c.fill(); c.stroke(); }
/* LA CABANE */
function cabaneFR121P(c,x,yBas){ c.fillStyle='#a0522d'; c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.rect(x-70,yBas-110,140,110); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-90,yBas-110); c.lineTo(x,yBas-180); c.lineTo(x+90,yBas-110); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#5c2d12'; c.fillRect(x-20,yBas-64,40,64); c.fillStyle='#ffe066'; c.fillRect(x+30,yBas-90,28,26); }
/* UN BANC */
function bancFR121P(c,x,y){ c.fillStyle='#8f6a3a'; c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.roundRect(x-44,y-58,88,12,4); c.roundRect(x-44,y-38,88,12,4); c.fill(); c.stroke(); c.fillRect(x-38,y-26,8,26); c.fillRect(x+30,y-26,8,26); }

FILMS['fraction-droite']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.145,"01-droite":8.76,"02-quarts":10.025,"03-compter":7.735,"04-question":18.865,"04b-reponse":12.795,"05-question":18.055,"05b-reponse":13.83,"06-appris":10.995,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-droite":1.2,"02-quarts":1.2,"03-compter":2.4,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-droite'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:48px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR121P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-droite'), m2=M('02-quarts'), m3=M('03-compter'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Léa')-.08;
  const pr=(T,t,d=.5)=>Math.max(0,Math.min(1,(T-t)/d));
  const foret=(c,trou=null)=>{ c.fillStyle='#e6fcf5'; c.fillRect(-120,0,1300,720); for(let k=0;k<11;k++){ const x=-90+k*125; if(trou&&Math.abs(x-trou[0])<trou[1]) continue; sapinFR121P(c,x,250,.9); } /* une clairière sous chaque étiquette */ c.fillStyle='#b2f2bb'; c.fillRect(-120,250,1300,470); };
  const point=(c,x,y,coul='#e03131')=>{ c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); c.stroke(); };
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR121P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR121P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR121P(c,T,mA('Entre'),'1. entre 0 et 1 : autant de parts que le nombre du bas',-60,170,46,CR);
      liFR121P(c,T,mA('compte'),'2. je compte les parts depuis 0',-60,290,46,CR);
      liFR121P(c,T,mA('trois'),[[`3. `],[[3,3]],[' = 1,  '],[[4,4]],[' = 1']],-60,430,52,CRAIE.jaune);
      if(T>=mA('Entre')){ const xs=droiteFR121P(c,200,860,610,4,{nombres:{0:'0',4:'1'},coul:CR,taille:40,parts:i=>T>=mA('compte')+i*.3?1:0}); }
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : jusqu'à 2, en tiers ; où est 4/3 ? */
      const xs=droiteFR121P(c,-60,450,330,6,{nombres:{0:'0',3:'1',6:'2'},parts:i=>rep?(i<3?pr(T,p2('Trois')):(i===3?pr(T,p2('Encore')):0)):0});
      if(!rep){ e(n2('kilomètres'),`jusqu'à 2 km, en tiers`,195,90,40,BLEU,{maxW:600}); F([[n2('quatre'),[4,3],ROSE],[n2('tiers',2),`${NBSP}?`,ROSE]],195,560,50,{lueur:1}); }
      else { F([[p2('Trois'),[3,3],ORANGE],[p2('un'),' = 1',ORANGE]],xs(3),180,42);
        if(T>=p2('Encore')) F([[p2('Encore'),'+ '],[p2('Encore'),[1,3]]],xs(3.5),484,32,{fond:'#fff'});
        if(T>=p2('premier')){ point(c,xs(4),330); F([[p2('premier'),[4,3],VERT]],xs(4)+70,250,36,{lueur:1}); }
        e(lettre('05b-reponse','A'),'✗ A : ne dépasse pas 1',195,562,32,ROUGE,{maxW:560}); F([[lettre('05b-reponse','C'),`✗ C : 4 n'est pas `,ROUGE],[lettre('05b-reponse','C'),[4,3],ROUGE]],195,640,30,{maxW:560}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : 5 parts, le banc au 2e trait */
      const xs=droiteFR121P(c,-60,450,360,5,{nombres:{0:'0',5:'1'},parts:i=>rep&&i<2?pr(T,p1('deux')+i*.25,.3):0});
      if(T>=n1('banc')) bancFR121P(c,xs(2),326);
      if(!rep){ e(n1('pareilles'),'5 parts pareilles',195,90,44,BLEU,{maxW:600}); e(n1('trait'),'le banc : 2e trait',195,200,40,ORANGE,{maxW:600}); e(n1('quelle'),`quelle fraction${NBSP}?`,195,580,44,ROSE,{lueur:1,maxW:600}); }
      else { F([[p1('deux'),'2 parts sur 5 = '],[p1('cinquièmes'),[2,5],VERT]],195,110,44,{lueur:T>=p1('cinquièmes')?1:0,maxW:600});
        e(lettre('04b-reponse','B'),['✗ B : 4 traits,','mais 5 parts'],195,548,34,ROUGE,{maxW:560}); e(lettre('04b-reponse','C'),`✗ C : à l'envers`,195,650,34,ROUGE,{maxW:560}); }
    } else if(T>=l3){ clair(c); /* compter les parts, pas les traits */
      const xs=droiteFR121P(c,100,940,400,4,{nombres:{0:'0',4:'1'},parts:i=>i<3?pr(T,m3('compte')+i*.35,.3):0});
      for(let i=0;i<3;i++) if(T>=m3('compte')+i*.35) ecrire(c,String(i+1),(xs(i)+xs(i+1))/2,330,56,ORANGE);
      if(T>=m3('parts')){ point(c,xs(3),400); F([[m3('parts'),[3,4],'#e03131']],xs(3),500,46); }
      F([[m3('placer'),'placer '],[m3('quarts'),[3,4]]],520,90,54);
      e(m3('compte',2),'je compte les parts, pas les traits',520,640,44,VERT,{lueur:1});
    } else if(T>=l2){ foret(c,[520,250]); /* 3 panneaux : le sentier en 4 parts pareilles */
      const xs=droiteFR121P(c,100,940,440,4,{nombres:{0:'0',4:'1'}});
      for(let i=1;i<4;i++) if(T>=m2('plante')+(i-1)*.35) panneauFR121P(c,xs(i),420,.9);
      e(m2('pareilles'),'4 parts pareilles',520,80,48,BLEU);
      [[1,m2('quart')],[2,m2('quarts')],[3,m2('quarts',2)]].forEach(([i,t])=>{ if(T>=t) F([[t,[i,4],ORANGE]],xs(i),600,44); });
      cabaneFR121P(c,1030,676);
    } else if(T>=l1){ foret(c); /* le sentier devient une droite graduée */
      const k=pr(T,m1('dessine'),.8);
      c.fillStyle='#d4a373'; c.beginPath(); c.roundRect(60,420,920,44,22); c.fill();
      if(k>0){ c.globalAlpha=k; droiteFR121P(c,100,940,442,1,{nombres:{}}); c.globalAlpha=1; }
      if(T>=m1('zéro')) ecrire(c,'0',100,520,56,'#212529'); if(T>=m1('un')) ecrire(c,'1',940,520,56,'#212529');
      e(m1('départ'),'départ',100,360,40,BLEU); cabaneFR121P(c,940,404); e(m1('kilomètre'),'1 km',520,360,48,ORANGE);
      e(m1('graduée'),'une droite graduée',520,640,48,VERT,{lueur:1});
    } else { foret(c,[250,130]); /* l'accroche : Léa plante un petit panneau au bord du sentier */
      c.fillStyle='#d4a373'; c.beginPath(); c.moveTo(-120,620); c.quadraticCurveTo(500,520,1180,600); c.lineTo(1180,680); c.quadraticCurveTo(500,600,-120,700); c.fill();
      persoFR121P(c,250,660,.9,{peau:'#c68642',cheveux:'#1b1b1b',coupe:'queue',coiffe:'chapeau',haut:'#e6fcf5',bas:'#5c4320',bottes:1,gilet:'#2b8a3e',bandes:'#2b8a3e',mains:[[90,-200],[120,-180]]});
      panneauFR121P(c,380,640,1.1);
      e(m0('Léa'),'Léa',250,90,52,BLEU); e(m0('forestière'),'garde forestière',780,330,46,VERT); e(m0('sentiers'),'les sentiers',780,460,44,ORANGE,{lueur:1});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('5 parts pareilles, un banc au 2e trait.',[n1('cinq'),n1('parts'),n1('pareilles'),n1('Un',2),n1('banc'),n1('au'),n1('deuxième'),n1('trait')]),phraseE(`À quelle fraction${NBSP}?`,[n1('quelle'),n1('quelle'),n1('fraction')])],
      [frFR121P(2,5),frFR121P(2,4),frFR121P(5,2)],
      [phraseE(`2 parts sur 5${NBSP}:`,[p1('deux'),p1('parts'),p1('sur'),p1('cinq')]),phraseE('deux cinquièmes',[p1('deux',2),p1('cinquièmes')])]),
    question('05-question','05b-reponse','B',[phraseE('Jusqu\'à 2, coupé en tiers.',[n2("jusqu'à"),n2('deux'),n2('coupé'),n2('en'),n2('tiers')]),phraseE(`Où est 4 tiers${NBSP}?`,[n2('Où'),n2('est'),n2('quatre'),n2('tiers',2)])],
      ['avant 1','juste après 1, au premier trait','sur 4'],
      [phraseE(`3 tiers = 1.`,[p2('Trois'),p2('tiers'),p2("c'est"),p2('un')]),phraseE('Encore 1 tiers :'.replace(' :',NBSP+':'),[p2('Encore'),p2('un',2),p2('tiers',2)]),phraseE('juste après 1',[p2('juste'),p2('après'),p2('un',3)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Fraction sur<br>une droite');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Le sentier de la garde forestière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
