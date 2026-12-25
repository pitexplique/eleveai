/* ============================================================
   Série Ti Margo, FRACTIONS du CM2 (lot 1 « Manim → dessin animé », n° 119-127) — SHORT 123 : « Le marathon » (micro fraction_equivalente), 25/12/2026.
   Voix (« Oui aux quatre » de Frédéric le 25/12) : manim/voix/margo-fr-cm2-fraction-egale-short.json.
   La course en bande : le coureur a fait 2/4, la coureuse 4/8. Q : A au même endroit, B la coureuse (4 > 2), C le coureur → A (2/4 = 4/8 = 1/2).
   Pendant la question, rien n'est colorié (pas de réponse avant la réponse). À toi : 1/2 = ? dixièmes. Bandes de même longueur. Suffixe FR123. Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton */
function foFR123(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etFR123(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche (bilan) ; parts comme foFR123, sans carton ; réduite pour tenir dans maxW */
function liFR123(c,T,t,parts,x,y,taille,coul=CRAIE.blanc,maxW=1180){ if(T<t) return; const z=Math.min(1.06,zoom(T,t,.25)); c.save();
  const P=typeof parts==='string'?[[t,parts]]:parts.map(p=>[t,...p]);
  const larg=tt=>{ let W=0; for(const p of P){ if(Array.isArray(p[1])){ c.font=`800 ${tt*.84}px "Segoe UI"`; W+=Math.max(c.measureText(String(p[1][0])).width,c.measureText(String(p[1][1])).width)+tt*.5; } else { c.font=`800 ${tt}px "Segoe UI"`; W+=c.measureText(p[1]).width; } } return W; };
  const tt=taille*Math.min(1,maxW/larg(taille))*z, W=larg(tt); c.restore(); foFR123(c,T,P,x+W/2,y,tt,{fond:null,coul}); }
/* Une fraction empilée pour les cartes (HTML) */
function frFR123(n,d){ return `<span class="frFR123"><span>${n}</span><span>${d}</span></span>`; }
function cssFrFR123(){ return `.frFR123{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;margin:0 4px;}
  .frFR123 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFR123 span:last-child{padding-top:2px;}`; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFR123(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]],tenu=null}={}){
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
function accessoireFR123(type){ const g=new THREE.Group(), V3=(x,y,z)=>new THREE.Vector3(x,y,z);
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
/* LA ROUTE du marathon */
function routeFR123(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,0,1056,60); c.fillStyle='#ced4da'; c.fillRect(0,60,1056,660);
  c.strokeStyle='#fff'; c.lineWidth=6; c.setLineDash([40,30]); c.beginPath(); c.moveTo(0,380); c.lineTo(1056,380); c.stroke(); c.setLineDash([]); }
/* UN COUREUR de profil (vers la droite) : (x, yBas) = les pieds ; s = 1 → ≈ 120 px ; fille = queue de cheval ; n = le numéro du dossard ; T anime les jambes si court */
function coureurFR123(c,x,yBas,s,T,{fille=0,peau='#e0ac69',maillot='#1c7ed6',n='12',court=1}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const a=court?Math.sin(T*10)*.6:.35; /* à l'arrêt : une jambe devant, une derrière */
  const membre=(x0,y0,ang,L,coul,ep)=>{ c.strokeStyle=coul; c.lineWidth=ep; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+Math.sin(ang)*L,y0+Math.cos(ang)*L); c.stroke(); };
  membre(0,-50,a,50,'#343a40',11); membre(0,-50,-a,50,'#495057',11);
  c.fillStyle=maillot; c.beginPath(); c.roundRect(-16,-104,32,58,10); c.fill();
  c.fillStyle='#fff'; c.fillRect(-12,-90,24,20); c.fillStyle='#212529'; c.font='800 13px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(n,0,-80);
  membre(0,-98,-a*.8+.3,38,peau,9); membre(0,-98,a*.8-.3,38,peau,9);
  c.fillStyle=peau; c.beginPath(); c.arc(4,-120,15,0,7); c.fill();
  c.fillStyle=fille?'#6b3e1f':'#1b1b1b'; c.beginPath(); c.arc(2,-124,15,Math.PI,2*Math.PI); c.fill(); if(fille){ c.strokeStyle='#6b3e1f'; c.lineWidth=7; c.beginPath(); c.moveTo(-12,-126); c.quadraticCurveTo(-26,-118,-24,-104); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(11,-122,2.5,0,7); c.fill(); c.restore(); }
/* LA PISTE en bande de L px en n parts pareilles ; k parts coloriées (peut être fractionnaire) */
function pisteFR123(c,x0,y,L,h,n,k,coul,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x0-14,y-h/2-14,L+28,h+28,16); c.fill(); }
  c.fillStyle='#fff4e6'; c.fillRect(x0,y-h/2,L,h); if(k>0){ c.fillStyle=coul; c.fillRect(x0,y-h/2,L*Math.min(k,n)/n,h); }
  c.strokeStyle='#7a4a1d'; c.lineWidth=5; c.strokeRect(x0,y-h/2,L,h); c.lineWidth=3; for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*L/n,y-h/2); c.lineTo(x0+i*L/n,y+h/2); c.stroke(); } }
/* LE DRAPEAU d'arrivée à damier */
function arriveeFR123(c,x,yBas){ c.fillStyle='#495057'; c.fillRect(x-4,yBas-150,8,150); for(let j=0;j<3;j++) for(let i=0;i<4;i++){ c.fillStyle=(i+j)%2?'#fff':'#212529'; c.fillRect(x+4+i*14,yBas-150+j*14,14,14); } }

FILMS['fraction-egale']=function(outils){
  const NBSP='\u00A0';
  const DUR={"00-accroche":5.99,"01-question":21.87,"01b-reponse":12.895,"02-commentaire":6.815,"03-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['fraction-egale'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; accessoireFR123('bouteille'); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:38px!important;line-height:1.08;} ${cssFrFR123()}`; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Voici')-.08, tA=lettre('01b-reponse','A'), tRepC=mc('Réponds');
  const X0=230, L=720, Y1=330, Y2=590, H=56;
  function dessiner(T){ const c=tab.c; tab.effacer(); const e=(t,txt,x,y,taille,coul,o)=>etFR123(c,T,t,txt,x,y,taille,coul,o), F=(parts,x,y,taille,o)=>foFR123(c,T,parts,x,y,taille,o); routeFR123(c);
    if(T<q){ arriveeFR123(c,980,400); coureurFR123(c,380,380,1.5,T,{n:'12'}); coureurFR123(c,560,600,1.5,T,{fille:1,maillot:'#e64980',n:'27'});
      e(m0('marathon'),'le marathon',528,150,52,BLEU); e(m0('devant'),`lequel est devant${NBSP}?`,528,660,46,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<com){ const rep=T>=r, k=rep?Math.min(1,Math.max(0,(T-mr('Deux'))/1.2)):0;
      pisteFR123(c,X0,Y1,L,H,4,2*k,'#74c0fc',{lueur:rep&&T>=mr('moitié')?1:0}); pisteFR123(c,X0,Y2,L,H,8,4*k,'#faa2c1',{lueur:rep&&T>=mr('moitié')?1:0});
      const xr=X0+L/2*k; coureurFR123(c,xr,Y1-H/2-8,1.1,T,{n:'12',court:k>0&&k<1}); coureurFR123(c,xr,Y2-H/2-8,1.1,T,{fille:1,maillot:'#e64980',n:'27',court:k>0&&k<1});
      arriveeFR123(c,X0+L+30,Y1-H/2); arriveeFR123(c,X0+L+30,Y2-H/2);
      F([[mq('quarts'),[2,4],BLEU]],105,Y1+16,38); F([[mq('huitièmes'),[4,8],ROSE]],105,Y2+16,38);
      e(mq('course'),['le','coureur'],105,Y1-90,30,BLEU,{maxW:160}); e(mq('coureuse'),['la','coureuse'],105,Y2-90,30,ROSE,{maxW:160});
      if(!rep){ e(mq('Qui'),`qui est devant${NBSP}?`,560,70,46,ROSE,{lueur:1}); tab.maj(); return; }
      F([[mr('Deux'),[2,4],BLEU],[mr('huitièmes'),' = '],[mr('huitièmes'),[4,8],ROSE],[mr('moitié'),' = '],[mr('moitié'),[1,2],VERT]],560,70,40,{lueur:T>=mr('moitié')?1:0});
      e(lettre('01b-reponse','B'),'✗ B : seulement le 4',430,668,28,ROUGE,{maxW:320}); e(lettre('01b-reponse','C'),'✗ C : plus de huitièmes',800,668,28,ROUGE,{maxW:340});
      tab.maj(); return; }
    /* à toi : la moitié de la course en dixièmes */
    pisteFR123(c,X0,Y1,L,H,2,1,'#8ce99a'); arriveeFR123(c,X0+L+30,Y1-H/2); coureurFR123(c,X0+L/2,Y1-H/2-8,1.1,T,{n:'12',court:0});
    e(mc('toi'),`À toi${NBSP}!`,560,70,52,ORANGE);
    e(tRepC,`Réponds en commentaire${NBSP}!`,528,652,38,BLEU,{maxW:720});
    F([[mc('moitié'),[1,2],VERT],[mc('course'),' de la course = '],[mc('dixièmes'),['?',10],ROSE]],528,520,50,{lueur:T>=mc('dixièmes')?1:0});
    tab.maj();
  }
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const phraseQ=[phraseE(`2 quarts contre 4${NBSP}huitièmes${NBSP}:`,[mq('deux'),mq('quarts'),mq('quarts'),mq('quatre')]),phraseE(`Qui est devant${NBSP}?`,[mq('Qui'),mq('est'),mq('devant')])];
  const rep=[phraseE(`2 quarts = 4${NBSP}huitièmes${NBSP}:`,[mr('Deux'),mr('quarts'),mr('quarts'),mr('quatre')]),phraseE(`la moitié${NBSP}!`,[mr('la'),mr('moitié')])];
  poserMiniature(outils,q-.3,`Fractions<br>égales`,ardoiseMini([['2 quarts ou 4 huitièmes ?','#f8f9fa'],['qui est devant ?','#ffd43b']]));
  return { clips,FIN,titre:'Le marathon',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['ils sont au même endroit','la coureuse, car 4 > 2','le coureur, car les quarts sont plus grands']),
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
