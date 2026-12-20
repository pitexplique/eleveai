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
  ecoute(){ P.gesteD='ouverte'; P.md.set(.84,2.95,.3); P.cd.set(1.12,2.12,.12); P.tetZ=-.13; P.tetY=.1; P.paupiere=-1.1; P.jaw=.09; },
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
const DE_MS={bleu:['#4dabf7','#1864ab','#1c7ed6'],rouge:['#ff6b6b','#c92a2a','#e03131'],jaune:['#ffd43b','#e67700','#fab005'],vert:['#69db7c','#2b8a3e','#40c057'],blanc:['#ffffff','#868e96','#dee2e6']};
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
