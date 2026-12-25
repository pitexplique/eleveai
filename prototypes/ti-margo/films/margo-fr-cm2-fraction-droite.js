/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 121 : « La grenouille » (micro fraction_droite), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-droite-short.json.
   La mare de 0 (un bord) à 1 (l'autre bord) en 4 parts pareilles, un nénuphar à chaque trait ; 3 sauts d'une part → C 3/4 (A 1/3, B 3/3).
   À toi : encore combien de sauts jusqu'à 1 ? Traits régulièrement espacés (204 px). Dessins propres à l'épisode (suffixe FR121). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR121(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR121(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR121, sans carton ; réduite pour tenir dans maxW */
function liFR121(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR121(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR121(n,d){ return `<span class="frFR121"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR121(){ return `.frFR121{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR121 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR121 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR121(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR121(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* LA MARE : les deux bords (herbe), l'eau, des roseaux */
function mareFR121(c,T,X0,X1){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,300,1056,420);
  c.fillStyle='#4dabf7'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.moveTo(X0,330); c.lineTo(X1,330); c.quadraticCurveTo(X1+30,505,X1,680); c.lineTo(X0,680); c.quadraticCurveTo(X0-30,505,X0,330); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let k=0;k<6;k++){ const x=X0+60+k*140+12*Math.sin(T*2+k), y=380+(k%3)*80; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+20,y-8,x+40,y); c.stroke(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.lineCap='round'; for(const x of [30,60,1000,1030]){ c.beginPath(); c.moveTo(x,690); c.lineTo(x+6,560); c.stroke(); c.fillStyle='#7a4a1d'; c.beginPath(); c.ellipse(x+6,556,8,22,0,0,7); c.fill(); } }
/* UN NÉNUPHAR : disque vert échancré, (x, y) = le centre */
function nenupharFR121(c,x,y,r){ c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,-.25,2*Math.PI-.55); c.closePath(); c.fill(); c.stroke(); }
/* LA GRENOUILLE assise, (x, y) = le dessous ; s ≈ 1 → 90 px de large */
function grenouilleFR121(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#82c91e'; c.strokeStyle='#2b8a3e'; c.lineWidth=3;
  c.beginPath(); c.ellipse(-30,-12,22,14,0,0,7); c.ellipse(30,-12,22,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-30,40,28,0,0,7); c.fill(); c.stroke();
  for(const ex of [-18,18]){ c.fillStyle='#82c91e'; c.beginPath(); c.arc(ex,-58,13,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,-59,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(ex+1,-59,4,0,7); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.arc(0,-34,14,.15*Math.PI,.85*Math.PI); c.stroke(); c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(0,-22,20,10,0,0,7); c.fill(); c.restore(); }

FILMS['fraction-droite']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":6.285,"01-question":19.075,"01b-reponse":10.395,"02-commentaire":7.67,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-droite'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; accessoireFR121('rocher'); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:110px;font-size:54px!important;} ${cssFrFR121()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Cette')-.08, tC=lettre('01b-reponse','C'), tRepC=mc('Réponds');
  const X0=180, X1=876, Y=470, xs=i=>X0+(X1-X0)*i/4;
  /* un saut : arc pointillé de la part i à i + 1 ; u = 0 → 1 tracé */
  const arc=(c,i,u,coul='#e8590c')=>{ if(u<=0) return; c.save(); c.setLineDash([12,9]); c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); const a=xs(i), b=xs(i+1);
    for(let k=0;k<=24*Math.min(1,u);k++){ const t=k/24; c.lineTo(a+(b-a)*t,Y-34-110*Math.sin(Math.PI*t)); } c.stroke(); c.restore(); };
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR121(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR121(c,T,parts,x,y,taille,o); mareFR121(c,T,X0-70,X1+70);
    const vu=T>=q;
    for(let i=1;i<4;i++) nenupharFR121(c,xs(i),Y,44);
    if(vu){ c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0,Y); c.lineTo(X1,Y); c.stroke();
      for(let i=0;i<=4;i++){ c.lineWidth=i%4?5:8; c.beginPath(); c.moveTo(xs(i),Y-18); c.lineTo(xs(i),Y+18); c.stroke(); }
      e(q,'0',X0,560,46,'#212529',{fond:'#fff'}); e(q,'1',X1,560,46,'#212529',{fond:'#fff'}); }
    /* où est la grenouille : au bord (0), puis elle saute pendant la réponse */
    let gx=X0, gy=Y-6;
    if(T>=r&&T<com){ const t0=mr('Trois'); for(let i=0;i<3;i++){ const u=Math.min(1,Math.max(0,(T-t0-i*.7)/.6)); arc(c,i,u>0?1:0,'#f08c00'); if(u>0&&u<1){ gx=xs(i)+(xs(i+1)-xs(i))*u; gy=Y-6-110*Math.sin(Math.PI*u); } else if(u>=1){ gx=xs(i+1); gy=Y-6; } } }
    if(T>=com){ gx=xs(3); gy=Y-6; }
    if(T<q){ grenouilleFR121(c,gx,gy,1); e(m0('mare'),'la mare',528,200,52,BLEU); e(m0('nénuphar'),'des nénuphars',528,625,46,VERT); tab.maj(); return; }
    if(T<r){ for(let i=0;i<3;i++) arc(c,i,T>=mq('trois')?Math.min(1,(T-mq('trois')-i*.4)/.4):0); grenouilleFR121(c,gx,gy,1);
      e(mq('pareilles'),'4 parts pareilles',528,70,48,BLEU); e(mq('sauts'),`3 sauts d'une part`,528,190,44,ORANGE); e(mq('Où'),`où arrive-t-elle${NBSP}?`,528,625,44,ROSE,{lueur:1}); tab.maj(); return; }
    grenouilleFR121(c,gx,gy,1);
    if(T<com){ F([[mr('Trois'),'3 parts sur 4 = '],[mr('quarts'),[3,4],VERT]],528,86,48,{lueur:T>=mr('quarts')?1:0});
      if(T>=mr('quarts')) F([[mr('quarts'),[3,4],VERT]],xs(3),582,32,{});
      e(lettre('01b-reponse','A'),['✗ A et B : des tiers ?','non, des quarts'],300,226,34,ROUGE,{maxW:540}); tab.maj(); return; }
    e(mc('toi'),`À toi${NBSP}!`,528,80,56,ORANGE);
    e(mc('encore'),`encore combien de sauts`,528,178,44,ROSE,{lueur:1}); e(mc('un'),`jusqu'à 1${NBSP}?`,528,625,44,ROSE,{lueur:1});
    e(tRepC,`Réponds en commentaire${NBSP}!`,528,276,40,BLEU,{maxW:720});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE('4 parts pareilles, 3 sauts.',[mq('quatre'),mq('parts'),mq('pareilles'),mq('trois'),mq('sauts')]),phraseE(`Où arrive-t-elle${NBSP}?`,[mq('Où'),mq('arrive-t-elle')])];
  const rep=[phraseE(`3 parts sur 4${NBSP}:`,[mr('Trois'),mr('part'),mr('sur'),mr('quatre')]),phraseE('trois quarts',[mr('trois',2),mr('quarts')])];
  poserMiniature(outils,q-.3,`Fraction sur<br>une droite`,ardoiseMini([['0 … 1 en 4 parts','#f8f9fa'],['3 sauts : où ?','#ffd43b']]));
  return { clips,FIN,titre:'La grenouille',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',[frFR121(1,3),frFR121(3,3),frFR121(3,4)]),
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
