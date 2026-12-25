/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 119 : « Les zèbres » (micro fraction_lire), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-lire-short.json.
   7 zèbres : 3 boivent, 4 broutent. Q : A 3/7, B 3/4, C 7/3 → A. À toi : quelle fraction broute ?
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe FR119). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR119(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR119(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR119, sans carton ; réduite pour tenir dans maxW */
function liFR119(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR119(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR119(n,d){ return `<span class="frFR119"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR119(){ return `.frFR119{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR119 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR119 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR119(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR119(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* La SAVANE : ciel, herbe jaune, un acacia, le point d'eau à gauche */
function savaneFR119(c,T){ c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(995,62,38,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.fillRect(0,330,1056,390); c.fillStyle='#d4a373'; c.beginPath(); c.ellipse(528,332,700,18,0,0,7); c.fill();
  c.fillStyle='#7a4a1d'; c.fillRect(1036,200,12,140); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(1042,200,60,22,0,0,7); c.fill();
  c.fillStyle='#4dabf7'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.ellipse(300,600,280,80,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<5;k++){ const x=110+k*95+10*Math.sin(T*2+k), y=600+(k%2)*28; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-7,x+36,y); c.stroke(); }
  c.fillStyle='#82c91e'; for(const [x,y] of [[640,690],[760,600],[900,700],[1000,610],[700,470],[880,480]]) for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x+k*7,y); c.lineTo(x+k*9,y-26+Math.abs(k)*5); c.lineTo(x+k*7+4,y); c.fill(); } }
/* UN ZÈBRE de profil : (x, yBas) = les sabots, s = 1 → ≈ 190 px de long ; dir = 1 tête à droite ; tete = 'boit' ou 'broute' (tête baissée) ; lueur 0 → 1 */
function zebreFR119(c,x,yBas,s,dir,T,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(10,-90,128,96,0,0,7); c.fill(); }
  const N='#212529', B='#f8f9fa';
  c.strokeStyle=N; c.lineWidth=5; c.beginPath(); c.moveTo(-70,-116); c.quadraticCurveTo(-92,-96,-86,-62); c.stroke(); c.fillStyle=N; c.beginPath(); c.ellipse(-86,-58,6,11,0,0,7); c.fill();
  for(const [lx,ph] of [[-58,0],[-30,1],[30,.5],[58,1.5]]){ c.fillStyle=B; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.roundRect(lx-6,-100,12,96,5); c.fill(); c.stroke();
    c.fillStyle=N; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(lx-6,-78+k*22); c.lineTo(lx+6,-84+k*22); c.lineTo(lx+6,-79+k*22); c.lineTo(lx-6,-73+k*22); c.fill(); } c.beginPath(); c.roundRect(lx-7,-11,14,11,3); c.fill(); }
  c.save(); c.beginPath(); c.ellipse(0,-118,76,40,0,0,7); c.fillStyle=B; c.fill(); c.clip(); c.fillStyle=N;
  for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(k*17-5,-160); c.quadraticCurveTo(k*17+6,-118,k*17-3,-76); c.lineTo(k*17+5,-76); c.quadraticCurveTo(k*17+14,-118,k*17+3,-160); c.fill(); } c.restore();
  c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.ellipse(0,-118,76,40,0,0,7); c.stroke();
  /* le cou qui descend, la tête au ras du sol */
  c.fillStyle=B; c.beginPath(); c.moveTo(48,-146); c.quadraticCurveTo(96,-120,104,-40); c.lineTo(80,-36); c.quadraticCurveTo(70,-100,40,-104); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=N; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(58+k*10,-136+k*24); c.lineTo(78+k*8,-128+k*24); c.lineTo(76+k*8,-120+k*24); c.lineTo(56+k*10,-128+k*24); c.fill(); }
  c.strokeStyle=N; c.lineWidth=9; c.beginPath(); c.moveTo(50,-150); c.quadraticCurveTo(98,-126,106,-60); c.stroke();
  c.fillStyle=B; c.strokeStyle=N; c.lineWidth=3; c.beginPath(); c.ellipse(96,-22,17,26,-.35,0,7); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.ellipse(102,-2,12,9,-.35,0,7); c.fill();
  c.fillStyle=N; c.beginPath(); c.arc(92,-30,3.5,0,7); c.fill();
  c.fillStyle=B; c.beginPath(); c.moveTo(82,-44); c.lineTo(74,-62); c.lineTo(90,-48); c.fill(); c.stroke(); c.restore(); }

FILMS['fraction-lire']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":4.925,"01-question":16.5,"01b-reponse":11.525,"02-commentaire":5.6,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-lire'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; accessoireFR119('jumelles'); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:110px;font-size:54px!important;} ${cssFrFR119()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Regarde')-.08, tA=lettre('01b-reponse','A'), tRepC=mc('Réponds');
  /* 3 zèbres au point d'eau (tête vers l'eau), 4 dans l'herbe (2 au fond, 2 devant) */
  const BOIT=[[100,575,.8,1],[280,575,.8,1],[455,570,.8,1]], BROUTE=[[700,515,.62,1],[900,515,.62,-1],[698,690,.8,1],[930,690,.8,-1]];
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR119(c,T,t,txt,x,y,taille,coul,o); savaneFR119(c,T);
    const enR=T>=r&&T<com, enC=T>=com;
    const lb=enR?Math.min(1,(T-mr('Trois'))/.4):0, lr=enC?Math.min(1,(T-com-.2)/.4):0;
    BROUTE.slice(0,2).forEach(([x,y,s,d])=>zebreFR119(c,x,y,s,d,T,{lueur:Math.max(0,lr)}));
    BOIT.forEach(([x,y,s,d])=>zebreFR119(c,x,y,s,d,T,{lueur:Math.max(0,lb)}));
    BROUTE.slice(2).forEach(([x,y,s,d])=>zebreFR119(c,x,y,s,d,T,{lueur:Math.max(0,lr)}));
    if(T<q){ e(m0('sept'),'7 zèbres',528,62,58,BLEU); e(m0('point'),`le point d'eau`,300,378,44,VERT,{maxW:420}); tab.maj(); return; }
    e(q,'7 zèbres en tout',528,56,52,BLEU);
    if(!enC){ e(mq('boivent'),'3 boivent',300,352,44,VERT); e(mq('broutent'),'4 broutent',820,352,44,ORANGE); }
    if(T<r){ e(mq('Quelle'),`boivent : ?`,300,164,52,ROSE,{lueur:1}); tab.maj(); return; }
    if(enR){ foFR119(c,T,[[mr('Trois'),'3 sur 7 en tout = '],[mr('septièmes'),[3,7],VERT]],300,170,46,{lueur:T>=mr('septièmes')?1:0,maxW:560});
      e(lettre('01b-reponse','B'),['✗ B : 4 =','ceux qui broutent'],770,158,36,ROUGE,{maxW:390});
      e(lettre('01b-reponse','C'),`✗ C : à l'envers`,770,260,36,ROUGE,{maxW:390}); tab.maj(); return; }
    e(mc('toi'),`À toi${NBSP}!`,300,170,56,ORANGE);
    e(mc('broute'),`broutent : ?`,760,170,52,ROSE,{lueur:1});
    e(tRepC,`Réponds en commentaire${NBSP}!`,528,272,46,BLEU,{maxW:760});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE('Trois zèbres boivent.',[mq('Trois'),mq('zèbres'),mq('boivent')]),phraseE(`Quelle fraction du troupeau boit${NBSP}?`,[mq('Quelle'),mq('fraction'),mq('du'),mq('troupeau'),mq('boit')])];
  const rep=[phraseE(`3 zèbres sur 7 en tout${NBSP}:`,[mr('Trois'),mr('zèbres'),mr('sur'),mr('sept'),mr('en'),mr('tout')]),phraseE('trois septièmes',[mr('trois',2),mr('septièmes')])];
  poserMiniature(outils,q-.3,`Lire<br>une fraction`,ardoiseMini([['7 zèbres','#f8f9fa'],['3 boivent : ?','#ffd43b']]));
  return { clips,FIN,titre:'Les zèbres',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',[frFR119(3,7),frFR119(3,4),frFR119(7,3)]),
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
