/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — PAYSAGE 122 : « Les citernes de l'agricultrice » (micro fraction_comparer), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-comparer-paysage.json.
   Nadia, agricultrice : citernes en huitièmes (5/8 > 3/8) ; 1/2 > 1/6 ; 8/8 = 1, 7/8 < 1.
   Q1 1/3 de sac (poules) ou 1/5 (canards) → B les poules ; Q2 plus grand que 1 → A 9/8.
   Citernes pareilles, graduations régulières ; bandes de même longueur. Fractions EMPILÉES. Dessins propres à l'épisode (suffixe FR122P). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR122P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR122P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR122P, sans carton ; réduite pour tenir dans maxW */
function liFR122P(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR122P(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR122P(n,d){ return `<span class="frFR122P"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR122P(){ return `.frFR122P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR122P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR122P span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR122P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR122P(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* UNE CITERNE verticale (x = le milieu, yBas = le sol), w × h, en n parts (graduations régulières), remplie de k parts (k peut être fractionnaire pendant le remplissage) */
function citerneFR122P(c,x,yBas,w,h,n,k,{lueur=0}={}){ const y0=yBas-30-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-18,y0-18,w+36,h+36,26); c.fill(); }
  c.fillStyle='#868e96'; c.fillRect(x-w/2+10,yBas-30,14,30); c.fillRect(x+w/2-24,yBas-30,14,30);
  c.fillStyle='#f1f3f5'; c.beginPath(); c.roundRect(x-w/2,y0,w,h,18); c.fill();
  c.save(); c.beginPath(); c.roundRect(x-w/2,y0,w,h,18); c.clip(); const hk=h*Math.min(k,n)/n; c.fillStyle='#4dabf7'; c.fillRect(x-w/2,y0+h-hk,w,hk); c.restore();
  c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y0,w,h,18); c.stroke();
  c.lineWidth=3; for(let i=1;i<n;i++){ const y=y0+h-i*h/n; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*.3,y); c.moveTo(x+w/2-w*.3,y); c.lineTo(x+w/2,y); c.stroke(); }
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-w*.18,y0-14,w*.36,16,6); c.fill(); }
/* UNE BANDE de longueur L en n parts pareilles, les k premières coloriées */
function bandeFR122P(c,x,y,L,h,n,k,coul,{lueur=0}={}){ bandePartsE(c,x+L/2,y,L,h,n,i=>i<k?1:0,{fond:'#fff4e6',bord:'#7a4a1d',coul,lueur}); }
/* UN SAC de grain */
function sacFR122P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e9c46a'; c.strokeStyle='#8f6a3a'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-60,0); c.quadraticCurveTo(-74,-90,-44,-150); c.lineTo(44,-150); c.quadraticCurveTo(74,-90,60,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-44,-150); c.lineTo(-30,-176); c.lineTo(30,-176); c.lineTo(44,-150); c.fill(); c.stroke(); c.strokeStyle='#c92a2a'; c.lineWidth=6; c.beginPath(); c.moveTo(-42,-152); c.lineTo(42,-152); c.stroke();
  c.fillStyle='#ffe066'; for(const [a,b] of [[-20,-176],[0,-180],[18,-176]]){ c.beginPath(); c.ellipse(a,b,6,4,0,0,7); c.fill(); } c.restore(); }
/* UNE VACHE (pré de l'accroche) */
function vacheFR122P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=3;
  for(const lx of [-50,-30,30,50]){ c.fillRect(lx-6,-60,12,60); c.strokeRect(lx-6,-60,12,60); }
  c.beginPath(); c.ellipse(0,-80,72,38,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-24,-86,18,14,0,0,7); c.ellipse(26,-72,14,11,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(86,-104,26,20,.3,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(100,-96,13,10,.3,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(82,-110,3.5,0,7); c.fill(); c.restore(); }

FILMS['fraction-comparer']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.205,"01-meme-bas":14.045,"02-meme-haut":9.445,"03-un":7.935,"04-question":19.7,"04b-reponse":14.25,"05-question":15.445,"05b-reponse":14.025,"06-appris":12.805,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-meme-bas":1.2,"02-meme-haut":1.2,"03-un":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-comparer'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:52px!important;line-height:1.08;} #carte .q{font-size:46px!important;line-height:1.1;} ${cssFrFR122P()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); }, clair=(c,x0=-120,w=1300)=>{ c.fillStyle='#fff9db'; c.fillRect(x0,0,w,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-meme-bas'), m2=M('02-meme-haut'), m3=M('03-un'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Nadia')-.08;
  const pr=(T,t,d=.8)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR122P(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR122P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); /* ce que tu as appris */
      liFR122P(c,T,mA('Même'),[['1. même nombre en bas : je compare le haut  '],[[5,8]],[' > '],[[3,8]]],-60,180,46,CR);
      liFR122P(c,T,mA('Même',2),[['2. même nombre en haut : plus de parts, plus petites  '],[[1,2]],[' > '],[[1,6]]],-60,330,46,CR);
      liFR122P(c,T,mA('Et'),[['3. haut plus grand que bas : plus que 1  '],[[9,8]],[' > 1']],-60,480,46,CRAIE.jaune);
    } else if(T>=q2){ clair(c); const rep=T>=r2; /* question 2 : plus grand que 1 ? */
      if(!rep){ e(n2('un'),`plus grand que 1${NBSP}?`,195,100,50,ROSE,{lueur:1,maxW:600}); citerneFR122P(c,195,600,170,360,8,8); e(n2('un'),'1 = la citerne pleine',195,650,30,BLEU,{maxW:560}); }
      else { citerneFR122P(c,70,470,150,260,8,8); citerneFR122P(c,320,470,150,260,8,pr(T,p2('plus'),.6),{lueur:0});
        F([[p2('Huit'),[8,8],BLEU],[p2('un'),' = 1']],70,110,34); F([[p2('huitième'),'+ '],[p2('huitième'),[1,8],BLEU]],320,110,34);
        F([[p2('neuf'),[9,8],VERT],[p2('neuf'),' = 1 + '],[p2('neuf'),[1,8],VERT]],195,540,38,{lueur:T>=p2('neuf')?1:0,maxW:600});
        if(T>=lettre('05b-reponse','B')) F([[lettre('05b-reponse','B'),'✗ B : ',ROUGE],[lettre('05b-reponse','B'),[8,9],ROUGE],[lettre('05b-reponse','B'),' < 1',ROUGE]],70,655,30,{maxW:260});
        if(T>=lettre('05b-reponse','C')) F([[lettre('05b-reponse','C'),'✗ C : ',ROUGE],[lettre('05b-reponse','C'),[1,8],ROUGE],[lettre('05b-reponse','C'),' tout petit',ROUGE]],335,655,30,{maxW:250}); }
    } else if(T>=q1){ clair(c); const rep=T>=r1; /* question 1 : 1/3 de sac ou 1/5 de sac */
      if(!rep){ sacFR122P(c,60,330,1); sacFR122P(c,330,330,1);
        F([[n1('tiers'),[1,3],ORANGE],[n1('poules'),' : poules']],60,430,42,{maxW:280}); F([[n1('cinquième'),[1,5],BLEU],[n1('canards'),' : canards']],330,430,42,{maxW:280});
        e(n1('Qui'),`qui en a le plus${NBSP}?`,195,610,46,ROSE,{lueur:1,maxW:600}); e(n1('pareil'),'2 sacs pareils',195,80,44,VERT,{maxW:600}); }
      else { const L=480, x0=-45, k=pr(T,p1('Un'),.6);
        F([[p1('trois'),[1,3],ORANGE],[p1('trois'),' de sac']],195,76,36); bandeFR122P(c,x0,180,L,80,3,k>0?1:0,'#ffa94d',{lueur:T>=p1('tiers')?1:0});
        F([[p1('cinq'),[1,5],BLEU],[p1('cinq'),' de sac']],195,282,36); bandeFR122P(c,x0,388,L,80,5,T>=p1('cinq')?1:0,'#74c0fc');
        F([[p1('tiers'),[1,3],ORANGE],[p1('plus',2),' > '],[p1('cinquième'),[1,5],BLEU]],195,502,36,{lueur:T>=p1('cinquième')?1:0});
        e(lettre('04b-reponse','A'),'✗ A : piégé par le 5',195,598,30,ROUGE,{maxW:560}); e(lettre('04b-reponse','C'),'✗ C : parts pas pareilles',195,660,30,ROUGE,{maxW:560}); }
    } else if(T>=l3){ clair(c); /* 8/8 = 1 ; 7/8 < 1 */
      citerneFR122P(c,250,664,200,420,8,pr(T,m3('Huit'),.8)*8); citerneFR122P(c,790,664,200,420,8,T>=m3('Sept')?pr(T,m3('Sept'),.8)*7:0);
      F([[m3('huitièmes'),[8,8],BLEU],[m3('un'),' = 1']],250,80,48,{lueur:T>=m3('un')?1:0}); e(m3('pleine'),'pleine',520,330,40,BLEU,{maxW:300});
      F([[m3('huitièmes',2),[7,8],BLEU],[m3('moins'),' < 1']],790,80,48,{lueur:T>=m3('moins')?1:0}); e(m3('manque'),'il manque 1 part',520,480,32,ROUGE,{maxW:300});
    } else if(T>=l2){ clair(c); /* 1/2 ou 1/6 ? */
      const L=760, x0=60; bandeFR122P(c,x0,250,L,110,2,T>=m2('demi')?1:0,'#ffa94d'); bandeFR122P(c,x0,470,L,110,6,T>=m2('sixième')?1:0,'#74c0fc');
      F([[m2('demi'),[1,2],ORANGE]],x0+L+120,250,50); F([[m2('sixième'),[1,6],BLEU]],x0+L+120,470,50);
      e(m2('petite'),'plus de parts : parts plus petites',520,96,40,VERT,{maxW:1000});
      F([[m2('demi',2),[1,2],ORANGE],[m2('plus'),' > '],[m2('sixième',2),[1,6],BLEU]],520,640,46,{lueur:T>=m2('sixième',2)?1:0});
    } else if(T>=l1){ clair(c); /* même dénominateur : 5/8 > 3/8 */
      citerneFR122P(c,300,660,190,430,8,pr(T,m1('trois'),.8)*3); citerneFR122P(c,740,660,190,430,8,pr(T,m1('cinq'),.8)*5);
      e(m1('huitièmes'),'2 citernes pareilles, en huitièmes',520,54,38,BLEU,{maxW:1000});
      F([[m1('huitièmes',2),[3,8],BLEU]],80,450,46); F([[m1('huitièmes',3),[5,8],BLEU]],960,450,46);
      F([[m1('cinq',2),[5,8],VERT],[m1('plus',3),' > '],[m1('grand'),[3,8],VERT]],520,170,40,{lueur:T>=m1('grand')?1:0});
    } else { /* l'accroche : la ferme, Nadia, deux citernes, des vaches au pré */
      c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#8ce99a'; c.fillRect(-120,380,1300,340);
      c.fillStyle='#ffe066'; for(let k=0;k<7;k++){ c.fillRect(-100+k*26,250,10,140); } c.fillStyle='#2f9e44'; for(let k=0;k<7;k++){ c.beginPath(); c.ellipse(-95+k*26,300,14,6,.8,0,7); c.fill(); }
      citerneFR122P(c,520,560,130,250,8,6); citerneFR122P(c,700,560,130,250,8,3);
      vacheFR122P(c,930,520,.9); vacheFR122P(c,990,660,.8);
      persoFR122P(c,250,700,.9,{peau:'#8d5524',cheveux:'#1b1b1b',coupe:'queue',coiffe:'casquette',haut:'#fff',bas:'#1864ab',bottes:1,chauss:'#2b8a3e',mains:[[-90,-240],[92,-240]]});
      e(m0('Nadia'),'Nadia',250,60,52,BLEU); e(m0('agricultrice'),'agricultrice',610,140,48,VERT); e(m0('réserves'),`ses réserves d'eau`,610,640,40,ORANGE,{lueur:1,maxW:420});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('1 tiers de sac aux poules,',[n1('un'),n1('tiers'),n1("d'un"),n1('sac'),n1('aux'),n1('poules')]),phraseE('1 cinquième aux canards.',[n1('un',2),n1('cinquième'),n1('aux',2),n1('canards')]),phraseE(`Qui en a le plus${NBSP}?`,[n1('Qui'),n1('en'),n1('a'),n1('le'),n1('plus')])],
      ['les canards, car 5 > 3','les poules','autant'],
      [phraseE(`Coupé en 3${NBSP}: de plus grosses parts.`,[p1('coupé'),p1('en'),p1('trois'),p1('de'),p1('plus'),p1('grosses'),p1('parts')]),phraseE(`1 tiers > 1 cinquième`,[p1('un',2),p1('tiers'),p1('plus',2),p1("qu'un",2),p1('cinquième')])]),
    question('05-question','05b-reponse','A',[phraseE('Une seule est plus grande que 1.',[n2('Une'),n2('seule'),n2('est'),n2('plus'),n2('grande'),n2('que'),n2('un')]),phraseE(`Laquelle${NBSP}?`,[n2('Laquelle')])],
      [frFR122P(9,8),frFR122P(8,9),frFR122P(1,8)],
      [phraseE('8 huitièmes = 1,',[p2('Huit'),p2('huitièmes'),p2('font'),p2('un')]),phraseE(`+ 1${NBSP}huitième${NBSP}:`,[p2('plus'),p2('un',2)]),phraseE(`neuf huitièmes > 1${NBSP}!`,[p2('neuf'),p2('huitièmes',2),p2('plus',2),p2('un',3)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Comparer<br>des fractions');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les citernes de l'agricultrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
