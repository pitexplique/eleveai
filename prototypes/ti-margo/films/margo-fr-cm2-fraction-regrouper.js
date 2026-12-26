/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 127 : « La nageuse » (micro fraction_mixte_regrouper), 26/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-regrouper-short.json.
   2 longueurs + 3/4 de longueur. Q : A 5/4, B 6/4, C 11/4 → C (2 × 4 + 3 = 11).
   Couloirs de même longueur, quarts égaux au pixel. À toi : 3 longueurs et 1/2, combien de demis ? Dessins propres à l'épisode (suffixe FR127). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR127(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR127(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR127, sans carton ; réduite pour tenir dans maxW */
function liFR127(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR127(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR127(n,d){ return `<span class="frFR127"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR127(){ return `.frFR127{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR127 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR127 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR127(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR127(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
const X0FR127=150, LFR127=720; /* le mur de départ, la longueur du bassin */
/* LA PISCINE : l'eau, les lignes d'eau entre les couloirs (centres yc), le mur de départ */
function piscineFR127(c,ys,h){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#4dabf7'; c.fillRect(X0FR127,ys[0]-h/2-14,LFR127,ys[ys.length-1]-ys[0]+h+28);
  c.fillStyle='#ced4da'; c.fillRect(X0FR127-26,ys[0]-h/2-14,26,ys[ys.length-1]-ys[0]+h+28); c.fillRect(X0FR127+LFR127,ys[0]-h/2-14,26,ys[ys.length-1]-ys[0]+h+28);
  for(let k=0;k<=ys.length;k++){ const y=k<ys.length?ys[k]-h/2-7:ys[ys.length-1]+h/2+7; for(let x=X0FR127;x<X0FR127+LFR127;x+=24){ c.fillStyle=((x-X0FR127)/24)%2?'#fff':'#e03131'; c.beginPath(); c.arc(x+12,y,6,0,7); c.fill(); } } }
/* UN COULOIR (centre y) : la nage = flèche jaune de 0 à k longueurs ; n = parts tracées (traits blancs réguliers), nom à droite */
function couloirFR127(c,y,h,k,n,{nom=null,coulNom='#212529',lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.fillRect(X0FR127,y-h/2,LFR127*k,h); }
  if(n>1){ c.strokeStyle='#fff'; c.lineWidth=5; for(let i=1;i<n;i++){ const x=X0FR127+i*LFR127/n; c.beginPath(); c.moveTo(x,y-h/2+6); c.lineTo(x,y+h/2-6); c.stroke(); } }
  if(k>0){ const x1=X0FR127+LFR127*k-6; c.strokeStyle='#ffd43b'; c.fillStyle='#ffd43b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(X0FR127+14,y); c.lineTo(x1-22,y); c.stroke();
    c.beginPath(); c.moveTo(x1,y); c.lineTo(x1-30,y-20); c.lineTo(x1-30,y+20); c.closePath(); c.fill(); }
  if(nom!==null) ecrire(c,nom,X0FR127+LFR127+80,y,46,coulNom); }
/* LA NAGEUSE (tête, bonnet, lunettes, un bras hors de l'eau) */
function nageuseFR127(c,x,y){ c.save(); c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x-60,y+20,70,14,0,0,7); c.fill();
  c.strokeStyle='#e0ac69'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(x-20,y+10); c.quadraticCurveTo(x+30,y-110,x+110,y-30); c.stroke();
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(x-40,y,34,0,7); c.fill();
  c.fillStyle='#f06595'; c.beginPath(); c.arc(x-40,y-6,36,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.fillRect(x-76,y-2,72,6); c.fillStyle='#1971c2'; c.beginPath(); c.ellipse(x-52,y+1,11,8,0,0,7); c.ellipse(x-26,y+1,11,8,0,0,7); c.fill(); c.restore(); }

FILMS['fraction-regrouper']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":5.415,"01-question":17.345,"01b-reponse":13.17,"02-commentaire":8.09,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-regrouper'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; accessoireFR127('chrono'); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:44px!important;line-height:1.08;} ${cssFrFR127()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Cette')-.08, tC=lettre('01b-reponse','C'), tRepC=mc('Réponds');
  const YS=[250,370,490], H=96;
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR127(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR127(c,T,parts,x,y,taille,o);
    if(T<q){ piscineFR127(c,YS,H); nageuseFR127(c,600,370);
      e(m0('nageuse'),'la nageuse',528,90,50,ROSE); e(m0('longueur'),'longueur après longueur',528,640,40,BLEU,{maxW:600});
      tab.maj(); return; }
    if(T<com){ piscineFR127(c,YS,H); const rep=T>=r;
      if(!rep){ couloirFR127(c,YS[0],H,T>=mq('longueurs')?1:0,1); couloirFR127(c,YS[1],H,T>=mq('longueurs')?1:0,1); couloirFR127(c,YS[2],H,T>=mq('quarts')?.75:0,T>=mq('quarts')?4:1);
        F([[mq('deux'),'2 longueurs + '],[mq('quarts'),[3,4],VERT],[mq('longueur'),' de longueur']],528,100,42);
        e(mq('Combien'),`combien de quarts en tout${NBSP}?`,528,630,38,ROSE,{lueur:1,maxW:600}); tab.maj(); return; }
      const t1=mr('quatre'), t2=mr('huit'), t3=mr('trois');
      couloirFR127(c,YS[0],H,1,T>=mr('Une')?4:1,{nom:T>=t1?'4':null,coulNom:BLEU});
      couloirFR127(c,YS[1],H,1,T>=mr('Deux')?4:1,{nom:T>=t2?'4':null,coulNom:BLEU});
      couloirFR127(c,YS[2],H,.75,4,{nom:T>=t3?'3':null,coulNom:VERT,lueur:T>=t3?1:0});
      F([[mr('Deux'),`2${NBSP}×${NBSP}4`],[mr('trois'),' + 3'],[mr('onze'),' = 11']],528,100,42);
      F([[mr('quarts',3),[11,4],VERT],[mr('quarts',3),' en tout']],528,612,40,{lueur:T>=mr('quarts',3)?1:0});
      e(lettre('01b-reponse','A'),'✗ A : 2 + 3',200,690,28,ROUGE,{maxW:300}); e(lettre('01b-reponse','B'),'✗ B : 2 + 4',856,690,28,ROUGE,{maxW:300});
      tab.maj(); return; }
    /* à toi : 3 longueurs et une demie */
    const Y4=[220,330,440,550]; piscineFR127(c,Y4,92); for(let i=0;i<3;i++) couloirFR127(c,Y4[i],92,1,1); couloirFR127(c,Y4[3],92,.5,2);
    e(mc('toi'),`À toi${NBSP}!`,200,64,48,ORANGE);
    F([[mc('trois'),'3 longueurs + '],[mc('demi-longueur'),[1,2],VERT]],640,72,38);
    e(mc('demi-longueurs'),`combien de demi-longueurs${NBSP}?`,528,640,32,ROSE,{lueur:1,maxW:560});
    e(tRepC,`Réponds en commentaire${NBSP}!`,528,700,28,BLEU,{maxW:560});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE('Combien de quarts',[mq('Combien'),mq('de',2),mq('quarts',2)]),phraseE(`de longueur en tout${NBSP}?`,[mq('de',3),mq('longueur',2),mq('en'),mq('tout')])];
  const rep=[phraseE('1 longueur = 4 quarts.',[mr('Une'),mr('longueur'),mr('longueur'),mr('quatre'),mr('quarts')]),phraseE(`8 quarts + 3 = 11 quarts${NBSP}!`,[mr('huit'),mr('quarts',2),mr('Plus'),mr('trois'),mr('onze'),mr('onze'),mr('quarts',3)])];
  poserMiniature(outils,q-.3,`En une seule<br>fraction`,ardoiseMini([['2 longueurs et 3 quarts','#f8f9fa'],['combien de quarts ?','#ffd43b']]));
  return { clips,FIN,titre:'La nageuse',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',[frFR127(5,4),frFR127(6,4),frFR127(11,4)]),
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
