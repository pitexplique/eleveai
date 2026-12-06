/* ============================================================
   Série Algèbre 6e (série « 6e fin », lot 5, 06/12/2026) : les 4 SHORTS en dessin animé (ceinture blanche),
   et les outils de craie relus par les 4 PAYSAGES (films/6e-algebre-paysage.js).
   Épisodes : barres 01, inconnues 02, motif 03, defi 04 (voix manim/voix/6e-algebre-<ep>[-short].json).
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-algebre-<épisode>.js (short) et films/6e-algebre-paysage-<épisode>.js.
   ⛔⛔ En 6e, AUCUNE lettre ni équation : on DESSINE la relation. Les barres ont des longueurs JUSTES (une barre « double »
   est deux fois plus longue ; l'écart de 12 sur 48 a la bonne proportion) : alEchelle(k) fixe les pixels par unité.
   Code couleur : la barre inconnue bleue, l'écart (ce qui dépasse) orange hachuré, l'accolade du total jaune,
   le juste vert, le faux rouge. Division écrite « ÷ » (dite « divisé par » : alPh fait le lien pour les légendes).
   ⛔ Un dessin propre à un seul film va dans le fichier du film, pas ici.
   ============================================================ */
const AL_BAR='#4dabf7', AL_BAR_T='#a5d8ff', AL_ECART='#ff922b', AL_TOTAL='#ffd43b', AL_OK='#8ce99a', AL_FAUX='#ff8787', AL_BLANC='#f8f9fa';

/* La fin des shorts (comme les paysages) : « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 » (recopie de finShortQd) */
function finShortAl(){ alInsecables(); const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
function majFinAl(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }
/* Espace insécable après un nombre ou un signe dans les légendes et la carte (« 48 kilos », « 36 ÷ 2 » ne se coupent pas).
   ⛔ L'insécable est écrit ' ' (le lot 4 l'avait perdu : espace ordinaire → MutationObserver en boucle, contrôle gelé). */
function alInsecables(){ const re=/^(\d+([,.]\d+)?|[÷×+−=]) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+' '; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }
/* Jamais de bandeau de sous-titre VIDE (défaut du lot 4) : une légende de suiteDe paraît 0,08 s avant son premier mot ;
   elle commence AU premier mot, et la légende d'avant reste affichée jusque-là. */
function alSansVide(gs){ const t0=g=>{ const p=g.phrases[0]; return (p&&p[3]&&p[3][0]!=null)?p[3][0]:p?p[0]:g.de; };
  for(const g of gs){ const t=t0(g); if(t>g.de){ for(const h of gs) if(h!==g&&Math.abs(h.a-g.de)<1e-6) h.a=t; g.de=t; } } return gs; }
/* Un fragment dit où « ÷ » est dit « divisé par » : d = dit(clip) ; alPh(d,'36 ÷ 2, 18.') → [t0, t1, texte, instants] */
function alPh(d,txt){ const ws=txt.split(' '), sp=[], n=[];
  for(const w of ws){ if(w==='÷'){ sp.push('divisé','par'); n.push(2); } else { sp.push(w); n.push(1); } }
  const r=d(sp.join(' ')), tm=[]; let i=0; for(const k of n){ tm.push(r[3][i]); i+=k; } return [r[0],r[1],txt,tm]; }

const borne01=x=>Math.max(0,Math.min(1,x));
/* Un segment à la craie tracé de u = 0 à 1 */
function segCraie(c,x1,y1,x2,y2,u=1,coul=AL_BLANC,lw=8){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); }
/* Une étiquette sur fond d'ardoise (lisible par-dessus un dessin) */
function etiqCraie(c,s,x,y,taille,coul,fond='#1f3b2c'){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24;
  c.fillStyle=fond; c.beginPath(); c.roundRect(x-w/2,y-taille*.62,w,taille*1.24,12); c.fill(); ecrire(c,s,x,y,taille,coul); }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; posé à gauche de sa forme finale centrée en x */
function alProg(c,etapes,T,x,y,taille,coul=AL_BLANC){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
/* Un texte BARRÉ, lisible : un trait rouge fin au milieu (la grosse croix rendait le mot illisible au lot 4) */
function alBarreTrait(c,T,tB,x,y,w){ if(T<tB) return; const u=borne01((T-tB)/.4);
  c.strokeStyle=AL_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function alTexteBarre(c,T,tB,s,x,y,taille=56,coul=AL_BLANC){ ecrire(c,s,x,y,taille,coul); c.font=`800 ${taille}px "Segoe UI"`;
  alBarreTrait(c,T,tB,x,y,c.measureText(s).width+24); }
/* Apparition douce : 0 avant t, 1 après t + d */
const alAp=(T,t,d=.5)=>T>=t?borne01((T-t)/d):0;
const alZ=(T,t)=>T>=t?zoom(T,t,.4):0;

/* ── Les barres ── (x, y) = coin haut gauche ; w = longueur (k × valeur : longueurs proportionnelles), h = épaisseur */
/* Une barre pleine qui se trace de gauche à droite (u), avec son texte au centre */
function alBarre(c,x,y,w,h,{u=1,coul=AL_BAR,op=.45,txt='',taille=50,txtCoul=AL_BLANC,alpha=1,lw=6}={}){
  if(u<=0||alpha<=0) return; const W=w*Math.min(1,u); c.save(); c.globalAlpha=alpha;
  c.fillStyle=coul; c.globalAlpha=alpha*op; c.beginPath(); c.roundRect(x,y,W,h,8); c.fill();
  c.globalAlpha=alpha; c.strokeStyle=coul; c.lineWidth=lw; c.lineJoin='round'; c.beginPath(); c.roundRect(x,y,W,h,8); c.stroke();
  if(txt&&u>=1) ecrire(c,txt,x+w/2,y+h/2+2,taille,txtCoul); c.restore(); }
/* Le morceau d'ÉCART : orange, hachuré ; alpha < 1 quand on le retire (il s'efface) */
function alEcart(c,x,y,w,h,{u=1,alpha=1,txt='',taille=48,coul=AL_ECART}={}){
  if(u<=0||alpha<=0) return; const W=w*Math.min(1,u); c.save(); c.globalAlpha=alpha;
  c.beginPath(); c.roundRect(x,y,W,h,8); c.save(); c.clip(); c.strokeStyle=coul; c.lineWidth=5; c.globalAlpha=alpha*.75;
  for(let d=-h;d<W+h;d+=22){ c.beginPath(); c.moveTo(x+d,y+h); c.lineTo(x+d+h,y); c.stroke(); } c.restore();
  c.globalAlpha=alpha; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,h,8); c.stroke();
  if(txt&&u>=1) etiqCraie(c,txt,x+w/2,y+h/2+2,taille,coul); c.restore(); }
/* Une barre coupée en n parts ÉGALES (même longueur, même couleur), chacune avec son texte (txts[i]) */
function alParts(c,x,y,w,h,n,{u=1,coul=AL_BAR,txts=[],taille=48,txtCoul=AL_BLANC,uSep=1,alpha=1}={}){
  if(u<=0) return; alBarre(c,x,y,w,h,{u,coul,alpha});
  if(u<1) return; c.save(); c.globalAlpha=alpha; const p=w/n;
  for(let i=1;i<n;i++) segCraie(c,x+p*i,y,x+p*i,y+h*Math.min(1,uSep),1,coul,6);
  txts.forEach((s,i)=>{ if(s) ecrire(c,s,x+p*i+p/2,y+h/2+2,taille,txtCoul); }); c.restore(); }
/* L'accolade HORIZONTALE sous (dir 1) ou sur (dir −1) le segment [x1, x2] à la hauteur y, avec le total au milieu */
function alAccolade(c,x1,x2,y,{dir=1,u=1,txt='',taille=52,coul=AL_TOTAL,h=26,ecart=44}={}){ if(u<=0) return;
  const m=(x1+x2)/2, e=h*dir; c.save(); c.globalAlpha=Math.min(1,u*1.5); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo(x1,y+e,x1+h,y+e); c.lineTo(m-h,y+e); c.quadraticCurveTo(m,y+e,m,y+e*2);
  c.moveTo(x2,y); c.quadraticCurveTo(x2,y+e,x2-h,y+e); c.lineTo(m+h,y+e); c.quadraticCurveTo(m,y+e,m,y+e*2); c.stroke(); c.restore();
  if(txt&&u>=1) ecrire(c,txt,m,y+e*2+dir*ecart,taille,coul); }
/* L'accolade VERTICALE à droite (x) de [y1, y2], le total écrit à sa droite (aligné à gauche) */
function alAccoladeV(c,x,y1,y2,{u=1,txt='',taille=52,coul=AL_TOTAL,w=24,ecart=18,txt2=''}={}){ if(u<=0) return;
  const m=(y1+y2)/2; c.save(); c.globalAlpha=Math.min(1,u*1.5); c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x,y1); c.quadraticCurveTo(x+w,y1,x+w,y1+w); c.lineTo(x+w,m-w); c.quadraticCurveTo(x+w,m,x+w*2,m);
  c.moveTo(x,y2); c.quadraticCurveTo(x+w,y2,x+w,y2-w); c.lineTo(x+w,m+w); c.quadraticCurveTo(x+w,m,x+w*2,m); c.stroke(); c.restore();
  if(txt&&u>=1){ if(txt2){ ecrire(c,txt,x+w*2+ecart,m-taille*.6,taille,coul,'left'); ecrire(c,txt2,x+w*2+ecart,m+taille*.6,taille*.8,coul,'left'); }
    else ecrire(c,txt,x+w*2+ecart,m,taille,coul,'left'); } }
/* ⛔⛔ Contrôle des longueurs : chaque barre doit valoir k × sa valeur (1 %) ; écrit « BARRE FAUSSE » dans la console */
function alVerifier(k,liste,nom=''){ let ok=true; for(const [w,v,s] of liste){ if(Math.abs(w-k*v)>Math.max(1,k*v*.01)){ console.error('BARRE FAUSSE',nom,s||'',w,k*v); ok=false; } } return ok; }

/* ── Petits dessins de la vie (réutilisés par les shorts et les paysages) ── */
/* Une ruche (caisses empilées, toit, entrée) : (x, yBas) = le milieu du bas ; w × h */
function alRuche(c,x,yBas,w,h,coul='#f59f00'){ const n=Math.max(2,Math.round(h/70)), hc=(h-30)/n;
  c.fillStyle='#495057'; c.fillRect(x-w/2-6,yBas-12,w+12,12);
  for(let i=0;i<n;i++){ const y=yBas-12-hc*(i+1); c.fillStyle=i%2?coul:'#fab005'; c.strokeStyle='#7c4a03'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y,w,hc-4,6); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x-w/2+10,y+hc*.35,w-20,6); }
  const yt=yBas-12-hc*n; c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2-14,yt); c.lineTo(x+w/2+14,yt); c.lineTo(x+w/2,yt-26); c.lineTo(x-w/2,yt-26); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.18,yBas-12-hc+hc*.55,w*.36,12,6); c.fill(); }
/* Une abeille (corps rayé, ailes) en (x, y), taille s */
function alAbeille(c,x,y,s=1,T=0){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='rgba(255,255,255,.75)'; const b=Math.sin(T*40)*.35; c.beginPath(); c.ellipse(-4,-12,9,14,-.5+b,0,7); c.ellipse(6,-12,9,14,.5-b,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(0,0,16,11,0,0,7); c.fill(); c.fillStyle='#212529'; c.fillRect(-5,-10,4,20); c.fillRect(4,-10,4,20);
  c.beginPath(); c.arc(16,-1,5,0,7); c.fill(); c.restore(); }
/* Un pot de miel : (x, yBas) = le milieu du bas ; rempli à r (0 → 1) */
function alPot(c,x,yBas,w,h,r=1,etiq=''){ c.fillStyle='rgba(255,255,255,.15)'; c.strokeStyle='#e9ecef'; c.lineWidth=5;
  c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.fill();
  c.save(); c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.clip(); c.fillStyle='#f59f00'; c.fillRect(x-w/2,yBas-h*r,w,h*r); c.restore();
  c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(x-w/2-8,yBas-h-28,w+16,30,8); c.fill();
  if(etiq){ const t=Math.min(34,w*.26); c.font=`800 ${t}px "Segoe UI"`; const we=c.measureText(etiq).width+20; c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x-we/2,yBas-h/2-t*.7,we,t*1.4,8); c.fill(); ecrire(c,etiq,x,yBas-h/2,t,'#5c3d00'); } }

/* Les fruits du primeur (épisode inconnues) : centre (x, y), taille s (1 → ≈ 90 px de haut) ; alpha pour les retirer */
function alFruit(c,type,x,y,s=1,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(s,s); c.lineWidth=4; c.lineJoin='round';
  if(type==='ananas'){ c.fillStyle='#2f9e44'; for(const a of [-.5,-.2,.15,.45]){ c.beginPath(); c.moveTo(0,-24); c.quadraticCurveTo(a*40,-60,a*60,-68); c.quadraticCurveTo(a*20,-44,6,-22); c.fill(); }
    c.fillStyle='#f59f00'; c.strokeStyle='#a35f00'; c.beginPath(); c.ellipse(0,12,28,38,0,0,7); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='#a35f00'; c.lineWidth=2.5; for(let d=-80;d<80;d+=14){ c.beginPath(); c.moveTo(d-40,-30); c.lineTo(d+40,60); c.moveTo(d+40,-30); c.lineTo(d-40,60); c.stroke(); } c.restore(); }
  else if(type==='melon'){ c.fillStyle='#d8f5a2'; c.strokeStyle='#5c940d'; c.beginPath(); c.ellipse(0,4,40,36,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#82c91e'; c.lineWidth=3; for(const k of [-24,-8,8,24]){ c.beginPath(); c.ellipse(k*.5,4,Math.abs(k)*.9+4,35,0,0,7); c.stroke(); } }
  else if(type==='mangue'){ const g=c.createLinearGradient(-30,0,30,0); g.addColorStop(0,'#fd7e14'); g.addColorStop(1,'#e03131'); c.fillStyle=g; c.strokeStyle='#a61e4d';
    c.beginPath(); c.ellipse(0,4,40,30,-.35,0,7); c.fill(); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(26,-26,12,6,-.6,0,7); c.fill(); }
  else if(type==='citron'){ c.fillStyle='#ffe066'; c.strokeStyle='#e8a400'; c.beginPath(); c.ellipse(0,4,32,24,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(32,4,7,6,0,0,7); c.ellipse(-32,4,7,6,0,0,7); c.fill(); c.stroke(); }
  else if(type==='kiwi'){ c.fillStyle='#8c6239'; c.strokeStyle='#5c3d1e'; c.beginPath(); c.ellipse(0,4,34,26,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#94d82d'; c.beginPath(); c.ellipse(10,4,18,16,0,0,7); c.fill(); c.fillStyle='#212529'; for(let a=0;a<6.2;a+=.8){ c.beginPath(); c.arc(10+Math.cos(a)*9,4+Math.sin(a)*8,2.2,0,7); c.fill(); } }
  else if(type==='pomme'){ c.fillStyle='#e03131'; c.strokeStyle='#962020'; c.beginPath(); c.arc(-12,6,26,0,7); c.arc(12,6,26,0,7); c.fill(); c.stroke();
    c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-16); c.lineTo(4,-34); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(16,-30,12,6,-.4,0,7); c.fill(); }
  else if(type==='avocat'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#14521f'; c.beginPath(); c.moveTo(0,-38); c.bezierCurveTo(22,-38,20,-6,30,14); c.bezierCurveTo(40,44,-40,44,-30,14); c.bezierCurveTo(-20,-6,-22,-38,0,-38); c.fill(); c.stroke();
    c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(0,14,18,20,0,0,7); c.fill(); c.fillStyle='#8c6239'; c.beginPath(); c.arc(0,18,10,0,7); c.fill(); }
  c.restore(); }
/* Une étiquette de prix (carton jaune percé, ficelle) centrée en (x, y) */
function alPrix(c,s,x,y,taille=44,{coul='#212529',fond='#fff3bf',alpha=1}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+44, h=taille*1.3;
  c.fillStyle=fond; c.strokeStyle='#a16207'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x+w/2-14,y-h/2); c.lineTo(x+w/2,y); c.lineTo(x+w/2-14,y+h/2); c.lineTo(x-w/2,y+h/2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1f3b2c'; c.beginPath(); c.arc(x+w/2-16,y,5,0,7); c.fill(); c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x-6,y+2); c.restore(); }
/* Un ticket de caisse (papier blanc, bas en dents de scie) : coin haut gauche (x, y), w × h */
function alTicket(c,x,y,w,h,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3;
  c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y); c.lineTo(x+w,y+h); const n=Math.max(4,Math.round(w/30)), p=w/n;
  for(let i=n;i>0;i--){ c.lineTo(x+p*(i-.5),y+h-12); c.lineTo(x+p*(i-1),y+h); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

/* ── Le motif d'allumettes (épisodes motif et defi) ── */
/* Une allumette de (x1, y1) à (x2, y2), tracée de u = 0 à 1 : bois clair, tête rouge au bout */
function alAllumette(c,x1,y1,x2,y2,u=1,coul='#ffe8cc'){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u;
  c.strokeStyle='#7c4a03'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x,y); c.stroke();
  c.strokeStyle=coul; c.lineWidth=7; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x,y); c.stroke();
  if(u>=1){ c.fillStyle='#e03131'; c.beginPath(); c.ellipse(x2,y2,9,9,0,0,7); c.fill(); } }
/* Une rangée de n maisons en allumettes (carré + toit) collées : (x, yBas) = le bas gauche, s = le côté ;
   la 1re maison a 6 allumettes, chaque suivante 5 (elle partage le mur de gauche) ; uDer = tracé de la dernière */
function alMaisons(c,x,yBas,n,s=90,uDer=1,coulNeuve=null){ for(let i=0;i<n;i++){ const x0=x+i*s, u=i===n-1?uDer:1, co=(i===n-1&&coulNeuve)?coulNeuve:'#ffe8cc';
    const segs=[]; if(i===0) segs.push([x0,yBas,x0,yBas-s]);
    segs.push([x0,yBas,x0+s,yBas],[x0+s,yBas,x0+s,yBas-s],[x0,yBas-s,x0+s,yBas-s],[x0,yBas-s,x0+s/2,yBas-s*1.6],[x0+s,yBas-s,x0+s/2,yBas-s*1.6]);
    const k=u*segs.length; segs.forEach((sg,j)=>alAllumette(c,...sg,borne01(k-j),co)); } }
const alNbAllumettes=n=>n<=0?0:6+5*(n-1);

/* ── Les chocolats et leurs boîtes (épisode defi, short et paysage ; ajoutés le 06/12, passage 2) ── */
/* Un chocolat (carré arrondi brun, une volute de craie) : centre (x, y), côté s ; z = taille d'apparition ; coul = enrobage */
function alChocolat(c,x,y,s=34,z=1,coul='#8c5a2b'){ if(z<=0) return; const w=s*Math.min(1.25,z); c.save(); c.translate(x,y);
  c.fillStyle=coul; c.strokeStyle='#3b2412'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-w/2,w,w,w*.22); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,236,210,.75)'; c.lineWidth=Math.max(2,w*.08); c.beginPath(); c.moveTo(-w*.28,w*.05); c.quadraticCurveTo(-w*.1,-w*.25,0,0); c.quadraticCurveTo(w*.1,w*.25,w*.28,-w*.05); c.stroke(); c.restore(); }
/* Une boîte de chocolats vue de face (couvercle, ruban doré, carton d'étiquette) : (x, yBas) = le milieu du bas, w × h ; etiq écrite sur le carton */
function alBoite(c,x,yBas,w,h,{etiq='',coul='#c92a2a',alpha=1,taille=0}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  const y=yBas-h; c.fillStyle=coul; c.strokeStyle='#5c1111'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y+h*.18,w,h*.82,10); c.fill(); c.stroke();
  c.fillStyle='#a51d1d'; c.beginPath(); c.roundRect(x-w/2-8,y,w+16,h*.22,10); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(x-9,y,18,h); c.beginPath(); c.ellipse(x-20,y-8,20,11,-.4,0,7); c.ellipse(x+20,y-8,20,11,.4,0,7); c.fill();
  if(etiq){ const t=taille||Math.min(40,w*.2); c.font=`800 ${t}px "Segoe UI"`; const we=c.measureText(etiq).width+26;
    c.fillStyle='#fff9db'; c.strokeStyle='#a16207'; c.lineWidth=3; c.beginPath(); c.roundRect(x-we/2,y+h*.58-t*.7,we,t*1.4,8); c.fill(); c.stroke(); ecrire(c,etiq,x,y+h*.58,t,'#5c3d00'); }
  c.restore(); }
