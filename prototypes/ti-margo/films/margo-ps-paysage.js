/* Série TI MARGO, PETITE SECTION (3 ans, 16/12/2026) : les PAYSAGES (pas de short). Voix : manim/SCRIPTS-maternelle-pilote.md (PS-01 → PS-04),
   manim/voix/margo-ps-<ép>-paysage.json, Julie, débit −18 (⚠ instants des mots à −18 : ne pas relancer scripts/ti-margo-cues.py, qui a −6 écrit en dur).
   Le cadre PS : PAS d'ardoise ni de carte. Un décor plein écran : une toile 2D derrière Ti Margo (fond), Ti Margo et Engel en 3D,
   une toile 2D devant (devant). Coordonnées = les pixels de l'écran 1920 × 1080 ; le sol de Ti Margo est à y = SOL_PS.
   Rien à lire, deux choix, 10 s de vrai silence, halo doré, fin « on éteint l'écran » qui s'assombrit. Suffixe PS.
   Films : films/margo-ps-paysage-<épisode>.js. */
(function(){ for(const f of ["films/cp-entier-paysage.js","engel.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();

const SOL_PS=940, PPU_PS=176.6;                       /* le sol en pixels ; pixels par unité 3D au plan z = 0 */
const X_PS=px=>(px-960)/PPU_PS, H_PS=px=>px/PPU_PS;   /* pixels → unités 3D (abscisse ; hauteur) */

/* Le cadre d'un film : clips, instants, deux toiles, rien à lire. apres = le calme après chaque scène (2 s ; 10,4 s après la question). */
function kitPS(outils,DUR,{qc,rc,decor,apres={}}){
  const noms=Object.keys(DUR), clips=enchainer(.8,noms,DUR,Object.assign(Object.fromEntries(noms.map(n=>[n,n===qc?10.4:2])),apres));
  const A=Object.fromEntries(clips), {mot}=voixDe(A), dernier=noms[noms.length-1];
  const css=document.createElement('style'); css.textContent='#titre,#echelle,#carte,#fin,#panneau,#legende{display:none!important;}'; document.head.append(css);
  const toile=z=>{ const cv=document.createElement('canvas'); cv.width=1920; cv.height=1080; cv.style.zIndex=z; document.body.append(cv); return cv.getContext('2d'); };
  const fond=toile(1), dev=toile(4);
  /* le décor ne bouge pas : peint une fois, recopié à chaque image */
  const cd=document.createElement('canvas'); cd.width=1920; cd.height=1080; decor(cd.getContext('2d'));
  const tFin=A[dernier]+DUR[dernier], FIN=+(tFin+2.6).toFixed(2), tNuit=tFin-.9;
  return { clips,A,FIN,fond,dev,m:clip=>(w,k=1)=>mot(clip,w,k),t:clips.map(x=>x[1]),fin:x=>A[x]+DUR[x],
    debut(){ fond.clearRect(0,0,1920,1080); dev.clearRect(0,0,1920,1080); fond.drawImage(cd,0,0); },
    /* la fin : l'écran s'assombrit doucement, par-dessus tout */
    nuit(T){ const u=douxE(entreE(T,tNuit,FIN-.3)); if(u>0){ dev.fillStyle=`rgba(16,24,48,${.94*u})`; dev.fillRect(0,0,1920,1080); } },
    film:o=>Object.assign({ clips,FIN,ceinture:0,finTitre:-1,groupes:[],finClip:dernier,
      question:{qc,rc,finR:A[rc]+DUR[rc]+.5,cpt:A[qc]+DUR[qc],rebours:10,bonne:0,tBon:1,phrase:[],pause:[],choix:[['',0,0],['',0,0],['',0,0]],tete:[],reponse:[],suite:[]} },o) }; }
/* Le seul plan du film : il ne bouge jamais */
function camPS(cam){ cam.x=0; cam.y=2.265; cam.d=8.4; cam.e=.04; }

/* Les gestes : main à l'oreille (elle attend la réponse), paume levée (stop), main tendue (donne) */
function gestesPS(P,T){ return Object.assign(gestes(P,T),{
  /* 23/12 (Frédéric) : la main À CÔTÉ de la tête, au niveau de l'oreille, à plus de 40 px de la tête et de l'œil, l'autre main baissée (avant : paume collée à l'œil) */
  ecoute(){ P.gesteD='ouverte'; P.md.set(1.3,2.84,-.12); P.cd.set(1.2,2.02,-.05); P.tourneD=.3; P.mg.set(-.42,1.52,.36); P.cg.set(-.64,1.78,.06); P.tetZ=-.2; P.tetY=.1; P.paupiere=-1.1; P.jaw=.09; },
  stop(){ P.gesteD='ouverte'; P.md.set(.82,2.72,.75); P.cd.set(.86,1.95,.3); P.paupiere=-1.2; },
  donne(){ P.gesteD='ouverte'; P.md.set(1.2,2.0,.5); P.cd.set(.86,1.62,.2); P.tetY=.3; P.regY=.3; },
  regarde(){ P.gesteD='ouverte'; P.md.set(.98,1.95,.45); P.cd.set(.8,1.58,.16); P.tetY=.34; P.regY=.32; } }); }

/* ---------- halo doré, lumière pâle, ceinture ---------- */
/* chemin(c) trace la forme ; l = 0 → 1 ; pale = la lumière calme de l'autre choix : un trait blanc dans un halo bleu doux
   (19/12 : le blanc seul ne se voyait pas sur la neige ni sur un mur crème) */
function haloPS(c,chemin,l,{pale=false,ep=30}={}){ if(l<=0) return; const k=Math.min(1,l); c.save(); c.lineJoin='round';
  if(pale){ c.globalAlpha=k*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.8)'; c.lineWidth=ep*.9;
    c.beginPath(); chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffffff'; c.lineWidth=ep*.38; c.beginPath(); chemin(c); c.stroke(); c.restore(); return; }
  c.globalAlpha=k; c.shadowColor='#ffc400'; c.shadowBlur=60; c.strokeStyle='#ffd43b'; c.lineWidth=ep;
  c.beginPath(); chemin(c); c.stroke(); c.stroke(); c.restore(); }
/* un halo rond et flou derrière un objet */
function lueurPS(c,x,y,rx,ry,l){ if(l<=0) return; const k=Math.min(1,l); c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.35,0,0,1);
  g.addColorStop(0,`rgba(255,212,59,${.95*k})`); g.addColorStop(.6,`rgba(255,212,59,${.6*k})`); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
/* monte en fondu à t, redescend à t2 (s'il est donné) */
const luPS=(T,t,t2=1e9,d=.5)=>douxE(entreE(T,t,t+d))*(1-douxE(entreE(T,t2,t2+d)));
/* la ceinture blanche, une couleur, sans légende */
function ceinturePS(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#39424e'; c.lineWidth=5; c.lineJoin='round';
  for(const a of [-.42,.42]){ c.save(); c.rotate(a); c.beginPath(); c.roundRect(-13,0,26,82,4); c.fill(); c.stroke(); c.restore(); }
  c.beginPath(); c.roundRect(-110,-18,220,36,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-21,-26,42,52,9); c.fill(); c.stroke(); c.restore(); }
/* une ombre douce au sol */
function ombrePS(c,x,y,rx,ry=rx*.2,a=.2){ c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.2,0,0,1); g.addColorStop(0,`rgba(40,40,30,${a})`); g.addColorStop(1,'rgba(40,40,30,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
const nuagePS=(c,x,y,s,coul='#fff')=>{ c.fillStyle=coul; for(const [dx,dy,r] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); };

/* La miniature : une image du film, sans son texte de question, avec une phrase pour l'adulte et « Dessin animé » */
function miniPS(t,html,{x=690,w=1180,y=56,fs=112}={}){ window.tiMargoMiniature=()=>{ window.MINI=true; window.tiMargo.aller(t);
  const pose=(txt,css)=>{ const d=document.createElement('div'); d.className='cv'; d.innerHTML=txt; d.style.cssText=css; document.body.append(d); };
  pose(html,`left:${x}px;width:${w}px;top:${y}px;z-index:6;font-size:${fs}px;line-height:1.08;text-align:center;background:#fff;border:8px solid #17452a;border-radius:40px;padding:18px 20px 24px;box-sizing:border-box;`);
  pose('Dessin animé','left:60px;bottom:14px;width:430px;box-sizing:border-box;text-align:center;font-size:52px;line-height:1.1;background:#17452a;color:#fff;border-radius:999px;padding:6px 0 10px;z-index:6;'); }; }
