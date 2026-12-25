/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 123 : « Les gâteaux du pâtissier » (micro fraction_equivalente), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-egale-paysage.json.
   Julien, pâtissier : trois gâteaux carrés pareils coupés en 2, 4, 8 ; il sert 1/2, 2/4, 4/8 (toujours la moitié gauche) → fractions égales ; × 2 en haut et en bas.
   Q1 = 3/4 ? → C 6/8 ; Q2 1/3 = ? sixièmes → B 2/6. Gâteaux de même taille, parts égales au pixel. Fractions EMPILÉES. Suffixe FR123P. Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR123P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR123P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR123P, sans carton ; réduite pour tenir dans maxW */
function liFR123P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR123P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR123P(n,d){ return `<span class="frFR123P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR123P(){ return `.frFR123P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR123P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR123P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR123P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR123P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UN GÂTEAU CARRÉ vu de dessus : centre (x, y), côté S, en col × lig parts pareilles ; servi(i, j) → 0..1 (la part est servie : framboise) ; lueur 0 → 1 */
function gateauFR123P(c,x,y,S,col,lig,servi=()=>0,{lueur=0,sec=null}={}){ const x0=x-S/2, y0=y-S/2, w=S/col, h=S/lig;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x0-18,y0-18,S+36,S+36,22); c.fill(); }
  c.fillStyle='#7a4a1d'; c.beginPath(); c.roundRect(x0-6,y0-6,S+12,S+12,14); c.fill(); c.fillStyle='#ffe8cc'; c.fillRect(x0,y0,S,S);
  for(let j=0;j<lig;j++) for(let i=0;i<col;i++){ const p=servi(i,j); if(p>0){ c.globalAlpha=Math.min(1,p); c.fillStyle='#f06595'; c.fillRect(x0+i*w,y0+j*h,w,h); c.globalAlpha=1; } }
  c.fillStyle='rgba(255,255,255,.75)'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x0+S*(.15+.14*k),y0+S*.08,S*.025,0,7); c.fill(); }
  c.strokeStyle='#5c2d12'; c.lineWidth=4; for(let i=1;i<col;i++){ c.beginPath(); c.moveTo(x0+i*w,y0); c.lineTo(x0+i*w,y0+S); c.stroke(); } for(let j=1;j<lig;j++){ c.beginPath(); c.moveTo(x0,y0+j*h); c.lineTo(x0+S,y0+j*h); c.stroke(); }
  if(sec){ c.save(); c.setLineDash([10,8]); c.strokeStyle='#e8590c'; c.lineWidth=4; sec(c,x0,y0,w,h); c.restore(); } }
/* UNE FLÈCHE courbe « × 2 » de (x1) à (x2), au-dessus (haut = 1) ou au-dessous */
function flecheFR123P(c,x1,x2,y,haut,coul){ const s=haut?-1:1, ym=y+s*60; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo((x1+x2)/2,ym,x2,y); c.stroke();
  const a=Math.atan2(y-ym,x2-(x1+x2)/2); c.fillStyle=coul; c.beginPath(); c.moveTo(x2,y); c.lineTo(x2-18*Math.cos(a-.45),y-18*Math.sin(a-.45)); c.lineTo(x2-18*Math.cos(a+.45),y-18*Math.sin(a+.45)); c.fill(); }

FILMS['fraction-egale']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":6.52,"01-couper":9.79,"02-pareil":8.58,"03-fois":9.96,"04-question":16.985,"04b-reponse":13.59,"05-question":14.255,"05b-reponse":15.16,"06-appris":13.57,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-couper":1.2,"02-pareil":1.2,"03-fois":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-egale'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:60px!important;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR123P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-couper'), m2=M('02-pareil'), m3=M('03-fois'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Julien')-.08;
  const pr=(T,t,d=.5)=>Math.max(0,Math.min(1,(T-t)/d));
  const comptoir=c=>{ c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,720); c.fillStyle='#e599f7'; for(let k=0;k<14;k++) c.fillRect(-120+k*100,0,50,500); c.fillStyle='#c0a080'; c.fillRect(-120,500,1300,220); c.fillStyle='#8f6a3a'; c.fillRect(-120,500,1300,24); };
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR123P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR123P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR123P(c,T,mA('Des'),'1. même quantité, écritures différentes',-60,180,50,CR);
      liFR123P(c,T,mA('multiplie'),'2. × le même nombre en haut et en bas',-60,310,50,CR);
      liFR123P(c,T,mA('Un'),[['3. '],[[1,2]],[' = '],[[2,4]],[' = '],[[4,8]]],-60,460,56,CRAIE.jaune);
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : 1/3 = ? sixièmes */
      const k=rep?pr(T,p2('coupe'),.4):0;
      gateauFR123P(c,195,330,260,1,rep&&T>=p2('coupe')?6:3,(i,j)=>rep&&T>=p2('coupe')?(j<2?1:0):(j<1?1:0),{lueur:rep&&T>=p2('sixièmes')?1:0});
      if(!rep){ F([[n2('tiers'),[1,3],ORANGE],[n2('combien'),' = '],[n2('sixièmes'),['?',6],ROSE]],195,96,46,{lueur:T>=n2('sixièmes')?1:0}); }
      else { F([[p2('un'),'1 × 2 = 2']],70,96,32); F([[p2('six'),'3 × 2 = 6']],330,96,32);
        F([[p2('sixièmes'),[1,3],ORANGE],[p2('sixièmes'),' = '],[p2('sixièmes'),[2,6],VERT]],195,540,42,{lueur:T>=p2('sixièmes')?1:0});
        e(lettre('05b-reponse','A'),['✗ A : la moitié'],80,652,28,ROUGE,{maxW:290}); e(lettre('05b-reponse','C'),'✗ C : trop petit',330,652,28,ROUGE,{maxW:260}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : = 3/4 ? */
      const huit=rep&&T>=p1('huit');
      gateauFR123P(c,195,330,260,huit?4:2,2,(i,j)=>huit?((j*4+i)<6?1:0):((j*2+i)<3?1:0),{lueur:rep&&T>=p1('huitièmes')?1:0});
      if(!rep){ F([[n1('quarts'),[3,4],ORANGE],[n1('quarts'),' servis']],195,96,46); F([[n1('égale'),'= '],[n1('quarts',2),[3,4],ROSE],[n1('quarts',2),`${NBSP}?`,ROSE]],195,560,46,{lueur:1}); }
      else { F([[p1('Trois'),'3 × 2 = '],[p1('six'),'6']],70,96,34); F([[p1('quatre'),'4 × 2 = '],[p1('huit'),'8']],330,96,34);
        F([[p1('huitièmes'),[3,4],ORANGE],[p1('huitièmes'),' = '],[p1('huitièmes'),[6,8],VERT]],195,540,42,{lueur:T>=p1('huitièmes')?1:0});
        e(lettre('04b-reponse','A'),['✗ A : × 2','en bas seulement'],70,646,26,ROUGE,{maxW:290}); e(lettre('04b-reponse','B'),['✗ B : + 1 ne','marche pas'],330,646,26,ROUGE,{maxW:260}); }
    } else if(T>=l3){ clair(c); /* le truc : × 2 en haut et en bas */
      const X=[140,520,900], Y=360;
      F([[l3,[1,2],ORANGE]],X[0],Y,110,{fond:null});
      if(T>=m3('haut')) { flecheFR123P(c,X[0]+50,X[1]-50,Y-90,1,BLEU); ecrire(c,'× 2',(X[0]+X[1])/2,Y-180,46,BLEU); }
      if(T>=m3('bas')) { flecheFR123P(c,X[0]+50,X[1]-50,Y+90,0,BLEU); ecrire(c,'× 2',(X[0]+X[1])/2,Y+180,46,BLEU); }
      if(T>=m3('deux',2)) ecrire(c,'2',X[1],Y-0.6*110*.84,110*.84,VERT); if(T>=m3('quatre')){ ecrire(c,'4',X[1],Y+.68*110*.84,110*.84,VERT); }
      if(T>=m3('deux',2)){ c.strokeStyle=VERT; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(X[1]-40,Y); c.lineTo(X[1]+40,Y); c.stroke(); }
      const t2=m3('quarts')+.4; if(T>=t2){ flecheFR123P(c,X[1]+50,X[2]-50,Y-90,1,ORANGE); ecrire(c,'× 2',(X[1]+X[2])/2,Y-180,46,ORANGE); flecheFR123P(c,X[1]+50,X[2]-50,Y+90,0,ORANGE); ecrire(c,'× 2',(X[1]+X[2])/2,Y+180,46,ORANGE); }
      if(T>=t2+.6) F([[t2+.6,[4,8],ROSE]],X[2],Y,110,{fond:null});
      e(m3('quarts'),'deux quarts',X[1],650,44,VERT,{lueur:1});
    } else if(T>=l2){ clair(c); /* les trois parts servies : même taille */
      const S=280, X=[180,520,860], YG=310;
      [[2,1,[1,2]],[2,2,[2,4]],[4,2,[4,8]]].forEach(([col,lig,fr],k)=>{ const tt=[m2('demi'),m2('quarts'),m2('huitièmes')][k];
        /* la moitié servie seule : halo, gâteau coupé net PUIS son bord marron à droite */
        c.save(); c.translate(X[k]+S/4,0);
        if(T>=m2('égales')){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.roundRect(-S/2-18,YG-S/2-18,S/2+36,S+36,22); c.fill(); }
        c.save(); c.beginPath(); c.rect(-S/2-12,0,S/2+12,720); c.clip(); gateauFR123P(c,0,YG,S,col,lig,(i,j)=>i<col/2?1:0); c.restore();
        c.fillStyle='#7a4a1d'; c.fillRect(0,YG-S/2-6,6,S+12); c.restore();
        F([[tt,fr,ROSE]],X[k],520,42); });
      e(m2('quantité'),'la même quantité de gâteau',520,80,46,BLEU,{maxW:900});
      if(T>=m2('égales')) F([[m2('égales'),[1,2],ROSE],[m2('égales'),' = '],[m2('égales'),[2,4],ROSE],[m2('égales'),' = '],[m2('égales'),[4,8],ROSE]],520,644,32,{lueur:1});
    } else if(T>=l1){ clair(c); /* couper en 2, 4, 8 ; servir 1/2, 2/4, 4/8 */
      const S=270, X=[180,520,860], tc=[m1('deux'),m1('quatre'),m1('huit')], ts=[m1('demi'),m1('quarts'),m1('huitièmes')], CO=[[2,1],[2,2],[4,2]];
      CO.forEach(([col,lig],k)=>{ const cu=T>=tc[k]; gateauFR123P(c,X[k],320,S,cu?col:1,cu?lig:1,(i,j)=>T>=ts[k]&&i<col/2?pr(T,ts[k],.4):0);
        F([[ts[k],[[1,2],[2,4],[4,8]][k],ROSE]],X[k],560,50); });
      e(m1('premier'),'3 gâteaux pareils',520,84,44,BLEU,{maxW:900});
    } else { comptoir(c); /* l'accroche : la pâtisserie, Julien et trois gâteaux */
      persoFR123P(c,150,700,.92,{peau:'#f1c27d',cheveux:'#3b2314',coiffe:'toque',haut:'#fff',bas:'#495057',tablier:'#ffc9c9',mains:[[-88,-250],[96,-250]]});
      gateauFR123P(c,470,600,150,1,1); gateauFR123P(c,700,600,150,1,1); gateauFR123P(c,930,600,150,1,1);
      e(m0('Julien'),'Julien',150,52,52,BLEU); e(m0('pâtissier'),'pâtissier',700,120,52,VERT); e(m0('gâteaux'),'des gâteaux',700,440,44,ORANGE,{lueur:1});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Julien sert 3 quarts.',[n1('Julien'),n1('sert'),n1('trois'),n1('quarts')]),phraseE(`Quelle fraction est égale à 3 quarts${NBSP}?`,[n1('Quelle'),n1('fraction'),n1('est'),n1('égale'),n1('à'),n1('trois',2),n1('quarts',2)])],
      [frFR123P(3,8),frFR123P(4,5),frFR123P(6,8)],
      [phraseE('3 × 2 = 6, 4 × 2 = 8 :'.replace(' :',NBSP+':'),[p1('Trois'),p1('fois'),p1('deux'),p1('six'),p1('six'),p1('quatre'),p1('fois',2),p1('deux',2),p1('huit'),p1('huit')]),phraseE('six huitièmes',[p1('six',2),p1('huitièmes')])]),
    question('05-question','05b-reponse','B',[phraseE(`1 tiers, c'est combien de sixièmes${NBSP}?`,[n2('Un'),n2('tiers'),n2("c'est"),n2('combien'),n2('de',2),n2('sixièmes')])],
      [frFR123P(3,6),frFR123P(2,6),frFR123P(1,6)],
      [phraseE(`Je coupe chaque part en 2${NBSP}:`,[p2('je'),p2('coupe'),p2('chaque'),p2('part'),p2('en'),p2('deux')]),phraseE('deux sixièmes',[p2('deux',3),p2('sixièmes')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Fractions<br>égales');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:'Les gâteaux du pâtissier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
