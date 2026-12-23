/* Série TI MARGO, MOYENNE SECTION (4 ans, 16/12/2026) : les PAYSAGES, rien à lire. Script : manim/SCRIPTS-maternelle-pilote.md
   (« Go pour les voix » de Frédéric le 16/12), voix manim/voix/margo-ms-<ép>-paysage.json (Julie, débit −18 ; les instants aussi :
   ⚠ ne pas relancer scripts/ti-margo-cues.py, qui a −6 écrit en dur).
   Cadre PLEIN ÉCRAN (Frédéric, 16/12 : « Plein écran partout »), le même que la petite section (films/margo-ps-paysage.js, recopié ici, suffixe MS) :
   une toile 2D derrière (fond), Ti Margo et Engel en 3D, une toile 2D devant (dev). Coordonnées = les pixels de l'écran 1920 × 1080 ;
   le sol de Ti Margo est à y = SOL_MS. Trois choix dessinés, 10 s de vrai silence, halo doré, fin qui s'assombrit.
   Les objets (canards, doudous, perles, manteaux…) viennent de films/margo-dessins-maternelle.js (suffixe MA), agrandis.
   Films : films/margo-ms-paysage-<épisode>.js. */
(function(){ for(const f of ["films/cp-entier-paysage.js","films/margo-dessins-ce1.js","engel.js","films/margo-dessins-maternelle.js"]){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })();

const SOL_MS=940, PPU_MS=176.6, D_MS=8.4;             /* le sol en pixels ; pixels par unité 3D au plan z = 0 ; distance de la caméra */
const X_MS=px=>(px-960)/PPU_MS, H_MS=px=>px/PPU_MS;   /* pixels → unités 3D (abscisse ; hauteur) */

/* Le cadre d'un film : clips, instants, deux toiles. decors = { nom : c => … } ; K.debut(nom) repeint le décor choisi. */
function kitMS(DUR,decors,apres={}){   /* apres (20/12, lot 1) : le calme après une scène, ex. {'03-question':12.4} pour 12 s de silence */
  const noms=Object.keys(DUR), qc=noms.find(n=>n.endsWith('question')), rc=noms.find(n=>n.endsWith('reponse')), dernier=noms[noms.length-1];
  const clips=enchainer(.8,noms,DUR,Object.assign(Object.fromEntries(noms.map(n=>[n,n===qc?10.4:2])),apres)), A=Object.fromEntries(clips), {mot}=voixDe(A);
  const css=document.createElement('style'); css.textContent='#titre,#echelle,#carte,#fin,#panneau,#legende{display:none!important;}'; document.head.append(css);
  const toile=z=>{ const cv=document.createElement('canvas'); cv.width=1920; cv.height=1080; cv.style.zIndex=z; document.body.append(cv); return cv.getContext('2d'); };
  const fond=toile(1), dev=toile(4), peints={};
  for(const n in decors){ const cd=document.createElement('canvas'); cd.width=1920; cd.height=1080; decors[n](cd.getContext('2d')); peints[n]=cd; }
  const tFin=A[dernier]+DUR[dernier], FIN=+(tFin+2.6).toFixed(2), tNuit=tFin-.9;
  return { clips,A,FIN,fond,dev,m:clip=>(w,k=1)=>mot(clip,w,k),t:clips.map(x=>x[1]),fin:x=>A[x]+DUR[x],q:A[qc],r:A[rc],j:A[dernier],finQ:A[qc]+DUR[qc],
    debut(n){ for(const c of [fond,dev]){ c.setTransform(1,0,0,1,0,0); c.globalAlpha=1; c.clearRect(0,0,1920,1080); } fond.drawImage(peints[n],0,0); },
    nuit(T){ if(window.MINI) return; const u=douxE(entreE(T,tNuit,FIN-.3)); if(u>0){ dev.fillStyle=`rgba(16,24,48,${.94*u})`; dev.fillRect(0,0,1920,1080); } },
    film:o=>Object.assign({ clips,FIN,titre:'',ceinture:0,finTitre:-1,groupes:[],finClip:dernier,
      question:{qc,rc,finR:A[rc]+DUR[rc]+.5,cpt:A[qc]+DUR[qc],rebours:10,bonne:0,tBon:1,phrase:[],pause:[],choix:[['',0,0],['',0,0],['',0,0]],tete:[],reponse:[],suite:[]} },o) }; }
/* Le seul plan du film : il ne bouge jamais */
function camMS(cam){ cam.x=0; cam.y=2.265; cam.d=D_MS; cam.e=.04; }

/* Les gestes : main à l'oreille (elle attend la réponse), paume levée, main tendue, et la main qui va à un point de l'écran */
function gestesMS(P,T){ return Object.assign(gestes(P,T),{
  /* 23/12 (Frédéric) : la main À CÔTÉ de la tête, au niveau de l'oreille, à plus de 40 px de la tête et de l'œil, l'autre main baissée (avant : paume collée à l'œil) */
  ecoute(){ P.gesteD='ouverte'; P.md.set(1.3,2.84,-.12); P.cd.set(1.2,2.02,-.05); P.tourneD=.3; P.mg.set(-.42,1.52,.36); P.cg.set(-.64,1.78,.06); P.tetZ=-.2; P.tetY=.1; P.paupiere=-1.1; P.jaw=.09; },
  donne(){ P.gesteD='ouverte'; P.md.set(1.2,2.0,.5); P.cd.set(.86,1.62,.2); P.tetY=.3; P.regY=.3; },
  regarde(){ P.gesteD='ouverte'; P.md.set(.98,1.95,.45); P.cd.set(.8,1.58,.16); P.tetY=.34; P.regY=.32; },
  /* la main 3D au pixel (px, py) */
  vers(px,py,geste='poing'){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=1; for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_MS-z)/D_MS; mx=((X_MS(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((2.265+(540-py)/PPU_MS*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD=geste; P.tetY=.3; P.regY=.3; },
  /* le bras 3D se range contre le corps : c'est brasMS, sur la toile de devant, qui le remplace */
  range(){ P.md.set(.2,2.06,-.05); P.cd.set(.25,2.16,-.02); mainD.g.scale.setScalar(.001); P.tetY=.3; P.regX=.3; P.regY=.3; P.tetX=.12; } }); }
/* où est la main droite de Ti Margo, en pixels */
function mainPxMS(){ const v=mainD.g.getWorldPosition(new THREE.Vector3()).project(camera); return [(v.x+1)*960,(1-v.y)*540]; }
/* Le bras droit, peint par-dessus le décor de devant (Ti Margo se penche sur la baignoire) : de l'épaule au bout du doigt en (x, y) */
function brasMS(c,x,y){ const tl=scene.taille, sx=960+PPU_MS*(scene.x+tl*.31), sy=SOL_MS-PPU_MS*(scene.y+tl*2.24), a=.95, wx=x-Math.cos(a)*74, wy=y-Math.sin(a)*74, ex=Math.max(sx+70,(sx+wx)/2+46), ey=(sy+wy)/2-34;
  c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [['#14602a',37],['#8fc71e',30]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(ex,ey,wx,wy); c.stroke(); }
  c.fillStyle='#2f9a3a'; for(const [u,d] of [[.25,-5],[.45,6],[.62,-4],[.8,5]]){ const v=1-u; c.beginPath(); c.arc(v*v*sx+2*u*v*ex+u*u*wx+d,v*v*sy+2*u*v*ey+u*u*wy+d*.5,4.2,0,7); c.fill(); }
  c.translate(x,y); c.rotate(a); c.fillStyle='#8fc71e'; c.strokeStyle='#14602a'; c.lineWidth=4; const rr=(...p)=>{ c.beginPath(); c.roundRect(...p); c.fill(); c.stroke(); };
  rr(-60,-31,40,18,9); rr(-58,-9,60,18,9); c.beginPath(); c.ellipse(-70,0,27,25,0,0,7); c.fill(); c.stroke(); for(const d of [-2,12]) rr(-62,d+2,24,15,7); c.restore(); }
/* le bras entre deux gestes : au repos devant elle, puis il va toucher chaque point P[k] à l'instant t[k], et revient ; jamais de bras qui disparaît */
function brasToucheMS(c,T,t,P){ const tl=scene.taille, rx=960+PPU_MS*(scene.x+tl*.31)+128, ry=SOL_MS-PPU_MS*(scene.y+tl*2.24)+92; let x=rx, y=ry; t.forEach((tk,k)=>{ const u=douxE(entreE(T,tk-.42,tk-.08))*(1-douxE(entreE(T,tk+.3,tk+.62))); x+=(P[k][0]-rx)*u; y+=(P[k][1]-ry)*u; }); brasMS(c,x,y); }
/* va d'étape en étape : L = [[départ, arrivée, valeur], …] */
const etapesMS=(T,v0,L)=>{ let v=v0; for(const [a,b,w] of L) v+=(w-v)*douxE(entreE(T,a,b)); return v; };
/* marche-t-on en ce moment ? */
const marcheMS=(T,L)=>L.some(([a,b])=>T>a+.08&&T<b-.08);

/* ---------- halo doré, lumière pâle, ceinture (cadre PS) ---------- */
function haloMS(c,chemin,l,{pale=false,ep=30}={}){ if(l<=0) return; const k=Math.min(1,l); c.save(); c.globalAlpha=k*(pale?.75:1);
  c.shadowColor=pale?'#ffffff':'#ffc400'; c.shadowBlur=pale?34:60; c.strokeStyle=pale?'#ffffff':'#ffd43b'; c.lineWidth=pale?ep*.55:ep; c.lineJoin='round';
  c.beginPath(); chemin(c); c.stroke(); if(!pale) c.stroke(); c.restore(); }
function lueurMS(c,x,y,rx,ry,l){ if(l<=0) return; const k=Math.min(1,l); c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.35,0,0,1);
  g.addColorStop(0,`rgba(255,212,59,${.95*k})`); g.addColorStop(.6,`rgba(255,212,59,${.6*k})`); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
/* monte en fondu à t, redescend à t2 (s'il est donné) */
const luMS=(T,t,t2=1e9,d=.5)=>douxE(entreE(T,t,t+d))*(1-douxE(entreE(T,t2,t2+d)));
function ceintureMS(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#39424e'; c.lineWidth=5; c.lineJoin='round';
  for(const a of [-.42,.42]){ c.save(); c.rotate(a); c.beginPath(); c.roundRect(-13,0,26,82,4); c.fill(); c.stroke(); c.restore(); }
  c.beginPath(); c.roundRect(-110,-18,220,36,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-21,-26,42,52,9); c.fill(); c.stroke(); c.restore(); }
function ombreMS(c,x,y,rx,ry=rx*.2,a=.26){ c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.2,0,0,1); g.addColorStop(0,`rgba(40,40,30,${a})`); g.addColorStop(1,'rgba(40,40,30,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
const nuageMS=(c,x,y,s,coul='#fff')=>{ c.fillStyle=coul; for(const [dx,dy,r] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); };
/* un panneau de choix : blanc, arrondi, centré en (x, y) */
function carteMS(c,x,y,w,h,{lueur=0,pale=0}={}){ const f=c=>c.roundRect(x-w/2,y-h/2,w,h,36); haloMS(c,f,lueur); haloMS(c,f,pale,{pale:true}); c.save(); c.fillStyle='#fffdf7'; c.strokeStyle='#8a6a42'; c.lineWidth=8; c.beginPath(); f(c); c.fill(); c.stroke(); c.restore(); }

/* ---------- les lieux ---------- */
function fenetreMS(c,x,y,w,h){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=7; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke(); c.beginPath(); c.rect(x+24,y+24,w-48,h-48); c.clip(); c.fillStyle='#bfe6fb'; c.fillRect(x,y,w,h); nuageMS(c,x+w*.55,y+h*.36,w/560); c.fillStyle='#8fd07f'; for(const [k,r] of [[.3,.5],[.75,.4]]){ c.beginPath(); c.ellipse(x+w*k,y+h-20,w*r,h*.2,0,Math.PI,0); c.fill(); } c.fillStyle='#fff'; c.fillRect(x+w/2-8,y,16,h); c.restore(); }
/* un sol en planches, à partir de y = sol */
function plancherMS(c,sol,clair='#dcae78',sombre='#c99256'){ const g=c.createLinearGradient(0,sol,0,1080); g.addColorStop(0,clair); g.addColorStop(1,sombre); c.fillStyle=g; c.fillRect(0,sol,1920,1080-sol); c.fillStyle='#fff'; c.fillRect(0,sol-22,1920,24); c.strokeStyle='rgba(138,90,43,.26)'; c.lineWidth=4; let y=sol+40, d=56; while(y<1080){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); y+=d; d+=18; } }
function tapisMS(c,x,y,rx,ry,k='#f0d9c4',b='#c27a5c'){ c.save(); c.fillStyle=k; c.strokeStyle=b; c.lineWidth=10; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke(); c.globalAlpha=.6; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,rx-48,ry-20,0,0,7); c.stroke(); c.restore(); }
/* la chambre d'enfant : papier rayé, fenêtre, étagère aux jouets */
function chambreMS(c,{sol=600,fenetre=null,etagere=null}={}){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1920,sol); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1920;x+=160) c.fillRect(x,0,80,sol); plancherMS(c,sol);
  if(fenetre) fenetreMS(c,...fenetre);
  if(etagere){ const [x,y]=etagere; c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,430,24,6); c.fill(); c.stroke(); cubeMA(c,x+62,y-41,76,'#8cc7a1'); cubeMA(c,x+144,y-41,76,'#e9a37c'); cubeMA(c,x+103,y-119,76,'#8fb6e0'); for(const [k,h,q] of [[0,120,'#d98b8b'],[1,138,'#7fa8c9'],[2,112,'#e3c068'],[3,130,'#9cbf8a']]){ c.fillStyle=q; c.strokeStyle='#5b4a3a'; c.lineWidth=4; c.beginPath(); c.roundRect(x+250+k*38,y-h-2,36,h,5); c.fill(); c.stroke(); } } }

/* Une personne, dessinée en grand : (x, yBas) = le bas du buste ; buste ≈ 470 px à s = 1. assis : jambes pliées devant le canapé, pieds à +240.
   coupe : court, long, chignon, boucles. Pas de prénom, pas de rôle. */
function personneMS(c,x,yBas,s,{peau='#e8b48c',chev='#5a3a22',coul='#4c78a8',coupe='court',assis=false,content=true,pantalon='#44566c'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const trait='#6b432a';
  const E=(a,b,rx,ry,f,t=trait,r=0)=>{ c.fillStyle=f; c.strokeStyle=t; c.lineWidth=5; c.beginPath(); c.ellipse(a,b,rx,ry,r,0,7); c.fill(); if(t) c.stroke(); };
  if(coupe==='long'){ c.fillStyle=chev; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=5; c.beginPath(); c.roundRect(-104,-420,208,280,[104,104,40,40]); c.fill(); c.stroke(); }
  if(coupe==='chignon') E(0,-438,46,40,chev,'rgba(0,0,0,.4)');
  if(assis){ for(const d of [-1,1]){ for(const [k,w] of [['rgba(0,0,0,.55)',74],[pantalon,64]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(d*44,-20); c.lineTo(d*62,36); c.lineTo(d*62,200); c.stroke(); } E(d*70,236,50,24,'#e9e4da','#5b4a3a'); } }
  /* le buste, les bras posés */
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,-206); c.bezierCurveTo(-104,-196,-118,-160,-122,14); c.lineTo(122,14); c.bezierCurveTo(118,-160,104,-196,40,-206); c.closePath(); c.fill(); c.stroke();
  for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*80,-110); c.lineTo(d*84,-22); c.stroke(); E(d*70,0,30,20,peau); }
  c.fillStyle=peau; c.fillRect(-27,-236,54,40); c.strokeStyle=trait; c.lineWidth=5; c.beginPath(); c.arc(0,-208,30,.15,Math.PI-.15); c.fill(); c.stroke();
  for(const d of [-1,1]) E(d*90,-314,17,23,peau); E(0,-318,90,96,peau);
  /* les cheveux */
  c.fillStyle=chev; c.strokeStyle='rgba(0,0,0,.4)'; if(coupe==='boucles'){ for(const [a,b,r] of [[-84,-352,32],[-58,-394,38],[-8,-414,42],[44,-402,38],[80,-360,32]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } }
  c.beginPath(); c.moveTo(-88,-330); c.bezierCurveTo(-104,-450,104,-450,88,-330); c.bezierCurveTo(62,-386,-24,-374,-88,-330); c.closePath(); c.fill(); if(coupe!=='boucles') c.stroke();
  /* le visage */
  for(const d of [-1,1]){ c.fillStyle='rgba(235,110,90,.28)'; c.beginPath(); c.arc(d*54,-286,17,0,7); c.fill(); c.strokeStyle='#2b2b33'; c.fillStyle='#2b2b33'; c.lineWidth=6; c.beginPath(); if(content) { c.arc(d*34,-318,12,Math.PI*1.1,Math.PI*1.9); c.stroke(); } else { c.arc(d*34,-320,8,0,7); c.fill(); } }
  c.strokeStyle=trait; c.lineWidth=5; c.beginPath(); c.arc(0,-302,9,.3,Math.PI-.3); c.stroke(); c.strokeStyle='#7a2f25'; c.lineWidth=6; c.beginPath(); c.arc(0,-284,28,.3,Math.PI-.3); c.stroke(); c.restore(); }

/* Engel : (px, py) = les pieds en pixels, z = l'avancée vers nous */
function poserEngelMS(e,px,py,o={}){ const z=o.z||0, k=(D_MS-z)/D_MS; Object.assign(e.pose,{x:X_MS(px)*k,y:2.265+(540-py)/PPU_MS*k,ySol:2.265+(540-py)/PPU_MS*k},o); }

/* La miniature : une image du film, une phrase pour l'adulte, « Moyenne section · Dessin animé » */
function miniMS(t,html,{x=640,w=1240,y=30,fs=100,bas=44,px=x,pw=w}={}){ window.tiMargoMiniature=()=>{ window.MINI=true; window.tiMargo.aller(t);
  const pose=(txt,css)=>{ const d=document.createElement('div'); d.className='cv'; d.innerHTML=txt; d.style.cssText=css; document.body.append(d); };
  pose(html,`left:${x}px;width:${w}px;top:${y}px;z-index:6;font-size:${fs}px;line-height:1.08;text-align:center;background:#fff;border:8px solid #17452a;border-radius:40px;padding:14px 20px 20px;box-sizing:border-box;`);
  pose('Moyenne section · Dessin animé',`left:${px}px;width:${pw}px;bottom:${bas}px;box-sizing:border-box;text-align:center;font-size:62px;line-height:1.1;background:#17452a;color:#fff;border-radius:999px;padding:10px 0 14px;z-index:6;`); }; }

/* ---------- lot 1 (20/12) : les points d'un dé, un gros dé, une carte à points ---------- */
/* les places des n points (1 → 6) dans un carré de côté s centré en (x, y) ; 4 et 6 = la colonne de gauche, puis celle de droite ; 5 : le milieu est le n° 2 */
function posPointsMS(x,y,s,n){ const a=s*.29, P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[-1,1],[1,-1],[1,1]],5:[[-1,-1],[-1,1],[0,0],[1,-1],[1,1]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]}[n]; return P.map(([i,j])=>[x+i*a,y+j*a]); }
/* des points ronds : L(k) = la lumière du point k (0 → 1) */
function pointsMS(c,x,y,s,n,{pt='#fff',bord='#343a40',L=()=>0}={}){ const r=s*.095; posPointsMS(x,y,s,n).forEach(([a,b],k)=>{ const l=L(k); if(l>0) lueurMS(c,a,b,r*2.4,r*2.4,l); c.save(); c.translate(a,b); c.scale(1+.18*Math.min(1,l),1+.18*Math.min(1,l)); c.fillStyle=pt; c.strokeStyle=bord; c.lineWidth=Math.max(3,s*.018); c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.restore(); }); }
const DE_MS={bleu:['#4dabf7','#1864ab','#1c7ed6'],rouge:['#ff6b6b','#c92a2a','#e03131'],jaune:['#ffd43b','#e67700','#fab005'],vert:['#69db7c','#2b8a3e','#40c057'],blanc:['#ffffff','#868e96','#dee2e6'],orange:['#ffa94d','#d9480f','#fd7e14'],violet:['#b197fc','#5f3dc4','#7950f2'],rose:['#faa2c1','#c2255c','#e64980']};  /* orange, violet, rose : lot 2 (20/12) */
/* un gros dé en mousse : (x, y) = le centre de la face, s = son côté ; a = l'angle (il roule) ; n = 0 : face sans point */
function deMS(c,x,y,s,coul,n,{a=0,L=()=>0,lueur=0,pt}={}){ const [cl,cf,cm]=DE_MS[coul], e=s*.2; if(lueur>0) lueurMS(c,x,y,s*.95,s*.95,lueur);
  c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.lineWidth=Math.max(4,s*.025); c.strokeStyle=cf;
  c.fillStyle=cm; c.beginPath(); c.moveTo(-s/2,-s/2); c.lineTo(-s/2+e,-s/2-e*.8); c.lineTo(s/2+e,-s/2-e*.8); c.lineTo(s/2+e,s/2-e*.8); c.lineTo(s/2,s/2); c.lineTo(s/2,-s/2); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(s/2,-s/2); c.lineTo(s/2+e,-s/2-e*.8); c.stroke();
  c.fillStyle=cl; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,s*.14); c.fill(); c.stroke();
  if(n) pointsMS(c,0,0,s,n,{pt:pt||(coul==='blanc'?'#343a40':'#fff'),bord:coul==='blanc'?'#343a40':cf,L}); c.restore(); }
/* une carte à points (comme sur un dé), (x, y) = son centre */
function cartePointsMS(c,x,y,s,n,coul,{L=()=>0,lueur=0,allumes=n}={}){ const [cl,cf]=DE_MS[coul]; if(lueur>0) haloMS(c,cc=>cc.roundRect(x-s*.55,y-s*.55,s*1.1,s*1.1,s*.16),lueur);
  c.save(); c.fillStyle='#fff'; c.strokeStyle=cf; c.lineWidth=Math.max(6,s*.04); c.beginPath(); c.roundRect(x-s*.55,y-s*.55,s*1.1,s*1.1,s*.16); c.fill(); c.stroke(); c.restore();
  posPointsMS(x,y,s,n).forEach(([a,b],k)=>{ const l=L(k), r=s*.1; if(l>0) lueurMS(c,a,b,r*2.4,r*2.4,l); c.fillStyle=k<allumes?cl:'#f1f3f5'; c.strokeStyle=k<allumes?cf:'#ced4da'; c.lineWidth=Math.max(3,s*.02); c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); }); }

/* ---------- lot 1 (20/12) : les chiffres TRACÉS en traits, recopiés de films/margo-gs-paysage-chiffres.js (les mêmes que la GS) ----------
   chiffreCH(c, n, x, y, h, couleur, {u, lueur:{nom du trait: 0 → 1}, ep}) ; 5 = « ventre » + « chapeau », 3 = « haut » + « bas », 6 = « tige » + « ventre » */
const arcCH=(cx,cy,rx,ry,a0,a1,n=30)=>Array.from({length:n+1},(_,k)=>{ const a=a0+(a1-a0)*k/n; return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]; });
function traitsCH(n){ const P=Math.PI;
  switch(n){
    case 0: return [{nom:'rond',p:arcCH(0,0,.27,.5,-P/2,-P/2-2*P)}];
    case 1: return [{nom:'petit',p:[[-.19,-.28],[.06,-.5]]},{nom:'tige',p:[[.06,-.5],[.06,.5]]}];
    case 2: return [{nom:'haut',p:[...arcCH(0,-.22,.26,.27,P*1.08,P*2.25),[-.27,.5]]},{nom:'bas',p:[[-.27,.5],[.3,.5]]}];
    case 3: return [{nom:'haut',p:arcCH(0,-.25,.23,.25,-2.6,P/2)},{nom:'bas',p:arcCH(0,.25,.27,.25,-P/2,2.6)}];
    case 4: return [{nom:'coin',p:[[.13,-.5],[-.3,.17],[.33,.17]]},{nom:'tige',p:[[.13,-.5],[.13,.5]]}];
    case 5: return [{nom:'ventre',p:[[-.2,-.5],[-.22,0],...arcCH(0,.19,.27,.29,-2.5,2.55)]},{nom:'chapeau',p:[[-.2,-.5],[.28,-.5]]}];
    case 6: return [{nom:'tige',p:arcCH(.22,.2,.48,.69,-1.72,-P)},{nom:'ventre',p:arcCH(0,.22,.26,.27,P,-P,40)}];
    case 7: return [{nom:'plat',p:[[-.28,-.5],[.3,-.5]]},{nom:'descend',p:[[.3,-.5],[-.06,.5]]}];
    case 8: return [{nom:'haut',p:arcCH(0,-.27,.2,.23,P/2,P/2+2*P,36)},{nom:'bas',p:arcCH(0,.23,.26,.27,-P/2,-P/2+2*P,40)}];
    case 9: return traitsCH(6).reverse().map(t=>({nom:t.nom==='ventre'?'tete':'tige',p:t.p.map(([x,y])=>[-x,-y]).reverse()}));
  } return []; }
const lgCH=p=>{ let s=0; for(let i=1;i<p.length;i++) s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]); return s; };
/* Les traits d'un nombre de 1 à 10 (10 = un 1 et un 0 côte à côte), décalés */
function traitsNbCH(n){ if(n!==10) return traitsCH(n).map(t=>({...t,lu:t.nom}));
  return [...traitsCH(1).map(t=>({...t,lu:'un',p:t.p.map(([x,y])=>[x-.34,y])})),...traitsCH(0).map(t=>({...t,lu:'zero',p:t.p.map(([x,y])=>[x+.3,y])}))]; }
/* La part de la longueur faite après les k premiers traits */
function partCH(n,k){ const T=traitsNbCH(n), L=T.reduce((s,t)=>s+lgCH(t.p),0); return T.slice(0,k).reduce((s,t)=>s+lgCH(t.p),0)/L; }
function cheminCH(c,p,reste){ c.beginPath(); c.moveTo(...p[0]); let bout=p[0];
  for(let i=1;i<p.length&&reste>0;i++){ const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
    if(d<=reste){ c.lineTo(...p[i]); bout=p[i]; reste-=d; } else { const v=reste/d; bout=[p[i-1][0]+(p[i][0]-p[i-1][0])*v,p[i-1][1]+(p[i][1]-p[i-1][1])*v]; c.lineTo(...bout); reste=0; } }
  return bout; }
/* Dessine le nombre n (1 → 10) centré sur (x, y), de hauteur h. u (0 → 1) = la part tracée ; lueur = {nom du trait : 0 → 1} ;
   lumineux = un halo doré sous le trait (le doigt qui trace dans l'air). Renvoie le bout du trait (pour y poser le doigt). */
function chiffreCH(c,n,x,y,h,coul,{u=1,z=1,lueur={},ep=.14,lumineux=false,ombre=true,alpha=1}={}){
  if(z<=0||u<=0) return null; const k=Math.min(1.3,z), s=k*h;
  const T=traitsNbCH(n), L=T.reduce((a,t)=>a+lgCH(t.p),0);
  c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  /* les halos des parties allumées (la boucle, le trait plat…) */
  T.forEach(t=>{ const a=lueur[t.lu]||0; if(a<=0) return; c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,a)})`; c.lineWidth=ep*2.3; cheminCH(c,t.p,9); c.stroke(); });
  if(lueur.ouvert>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur.ouvert)})`; c.beginPath(); c.ellipse(-.2,0,.17,.27,0,0,7); c.fill(); }
  const passe=(fn)=>{ let reste=u*L, bout=null; for(const t of T){ if(reste<=0) break; const l=lgCH(t.p); bout=cheminCH(c,t.p,reste); fn(); reste-=l; } return bout; };
  if(lumineux){ c.strokeStyle='rgba(255,212,59,.55)'; c.lineWidth=ep*2.4; passe(()=>c.stroke()); }
  if(ombre){ c.save(); c.translate(.025,.035); c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=ep; passe(()=>c.stroke()); c.restore(); }
  c.strokeStyle=coul; c.lineWidth=ep; const bout=passe(()=>c.stroke());
  c.restore(); return bout?[x+bout[0]*s,y+bout[1]*s]:null; }

/* ---------- lot 1 (20/12) : la main de mainDoigtsMA (margo-dessins-maternelle.js), avec en plus index = true : UN doigt levé = l'INDEX
   (le pouce seul se lisait mal : « un poing », vu sur les planches du film « doigts »). Sans index, c'est exactement mainDoigtsMA. ---------- */
function mainMS(c,x,yBas,s,n,manche='#4dabf7',{droite=true,lueur=0,index=false}={}){ if(!(index&&n===1)) return mainDoigtsMA(c,x,yBas,s,n,manche,{droite,lueur});
  haloMA(c,x,yBas-78*s,95*s,110*s,lueur); c.save(); c.translate(x,yBas); c.scale(droite?s:-s,s); c.lineJoin='round'; c.strokeStyle='#8a4f22'; c.lineWidth=4; const peau='#f1c27d';
  c.fillStyle=manche; c.beginPath(); c.roundRect(-28,-14,56,44,9); c.fill(); c.stroke();
  const D=[[-27,-70,-.36,72],[-9,-78,-.11,82],[11,-77,.13,78],[29,-66,.4,62]]; c.fillStyle=peau;
  { const [dx,dy,a,h]=D[0]; c.save(); c.translate(dx,dy); c.rotate(a); c.beginPath(); c.roundRect(-10,-h+8,20,h+12,10); c.fill(); c.stroke(); c.restore(); }
  c.beginPath(); c.roundRect(-40,-86,80,80,[24,24,28,28]); c.fill(); c.stroke();
  c.lineWidth=3; D.forEach(([dx,dy],i)=>{ if(i===0) return; c.beginPath(); c.roundRect(dx-9,-84,18,32,9); c.fillStyle='#e6b06a'; c.fill(); c.stroke(); });
  c.fillStyle=peau; c.lineWidth=4; c.beginPath(); c.ellipse(-30,-30,13,22,-.5,0,7); c.fill(); c.stroke(); c.restore(); }

/* ---------- lot 3 (20/12) : un enfant debout DE PROFIL, en grand (≈ 380 px à s = 1) : (x, yBas) = les pieds ; dir = 1 regarde à droite, −1 à gauche.
   coul = le tee-shirt ou le manteau ; bonnet = sa couleur (ou rien) ; pas = il marche ; glace = il tient un cornet ; l = la lueur ---------- */
function enfantMS(c,x,yBas,s,{coul='#e03131',bonnet=null,dir=-1,l=0,pas=0,T=0,k=0,pantalon='#3b5bdb',glace=0,maillot=false}={}){
  if(l>0) lueurMS(c,x,yBas-190*s,150*s,230*s,l);
  const PEAU=['#f1c27d','#8d5524','#e0ac69','#c68642','#f5d0a9'][k%5], CHEV=['#7a4a2a','#212529','#a0522d','#343a40','#c98a1a'][k%5], ph=pas?Math.sin(T*9+k*1.3):0;
  c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  /* les jambes : celle de derrière plus sombre */
  [[-ph,true],[ph,false]].forEach(([sw,der])=>{ c.save(); c.translate(0,-120); c.rotate(sw*.4); c.fillStyle=maillot?PEAU:pantalon; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-19,0,38,106,14); c.fill(); c.stroke(); c.fillStyle=maillot?'#fff':'#343a40'; c.strokeStyle='#343a40'; c.beginPath(); c.ellipse(12,108,32,15,0,0,7); c.fill(); c.stroke();
    if(der){ c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(-19,0,38,106,14); c.fill(); } c.restore(); });
  if(maillot){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-44,-150,88,40,10); c.fill(); }
  /* le buste */
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6; c.beginPath(); c.roundRect(-46,-248,92,142,[32,32,14,14]); c.fill(); c.stroke();
  /* la tête : le nez d'abord (la tête le recouvre à moitié), l'oreille, l'œil, la joue, le sourire */
  c.fillStyle=PEAU; c.strokeStyle='#6b432a'; c.lineWidth=5; c.beginPath(); c.ellipse(58,-292,13,11,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-302,60,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-12,-298,12,17,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(235,110,90,.35)'; c.beginPath(); c.arc(26,-280,13,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(32,-310,7.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(34,-312,2.5,0,7); c.fill();
  c.strokeStyle='#7a2f25'; c.lineWidth=5; c.beginPath(); c.arc(36,-282,13,.25,1.5); c.stroke();
  if(bonnet){ c.fillStyle=bonnet; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.beginPath(); c.arc(0,-314,64,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-68,-330,136,30,13); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; for(const d of [-36,-12,12,36]){ c.beginPath(); c.moveTo(d,-326); c.lineTo(d,-304); c.stroke(); }
    c.fillStyle='#fff'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.arc(-6,-382,21,0,7); c.fill(); c.stroke(); }
  else { c.fillStyle=CHEV; c.beginPath(); c.arc(0,-304,63,Math.PI*.82,Math.PI*1.92); c.quadraticCurveTo(14,-328,-18,-300); c.quadraticCurveTo(-40,-282,-58,-270); c.closePath(); c.fill(); }
  /* le bras de devant : le long du corps, ou levé avec un cornet */
  const hx=glace?50:24, hy=glace?-186:-138; c.strokeStyle=coul; c.lineWidth=28; c.beginPath(); c.moveTo(4,-228); c.quadraticCurveTo(14,-170,hx,hy); c.stroke();
  c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(-10,-222); c.quadraticCurveTo(0,-170,hx-12,hy+4); c.stroke();
  if(glace) glaceMS(c,hx+6,hy-22,1);
  c.fillStyle=PEAU; c.strokeStyle='#6b432a'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy,15,0,7); c.fill(); c.stroke(); c.restore(); }
/* un cornet de glace : (x, y) = le haut du cornet */
function glaceMS(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#e9b872'; c.strokeStyle='#a0682e'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-24,0); c.lineTo(24,0); c.lineTo(0,62); c.closePath(); c.fill(); c.stroke(); c.lineWidth=2; for(const d of [-10,4]){ c.beginPath(); c.moveTo(d,0); c.lineTo(d+14,26); c.stroke(); }
  c.fillStyle='#ffa8c5'; c.strokeStyle='#d6336c'; c.lineWidth=4; c.beginPath(); c.arc(0,-14,27,Math.PI*.9,Math.PI*2.1); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-8,-24,6,0,7); c.fill(); c.restore(); }
