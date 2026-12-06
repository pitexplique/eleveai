/* ============================================================
   Série Algorithmique 6e (série « 6e fin », lot 5, 06/12/2026) : les 6 shorts en dessin animé (ceinture blanche).
   sequence 01, deplacement 02, repetition 03, lire 04, figure 05, defi 06 (voix : manim/voix/6e-algo-<ep>-short.json).
   Les paysages (films/6e-algo-paysage.js) relisent CE fichier : ses outils servent aux deux formats.
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé »).
   Chaque film vit dans son fichier, films/6e-algo-<épisode>.js (paysage : 6e-algo-paysage-<épisode>.js) :
   ⛔ un dessin propre à un film va dans le fichier du film, pas ici.
   ⛔⛔ Règles du lot : chaque instruction S'ALLUME quand le lutin (le robot, la machine) l'exécute ; la trace se dessine
   en même temps ; « tourner de 90° » se VOIT (le robot pivote sur place, sans avancer) ; N / E / S / O lisibles (rose des
   vents) ; un carré programmé se FERME vraiment. Les blocs : gros texte, couleurs franches (mouvement bleu, contrôle orange,
   événement jaune, « dire » violet), forme de pièce de puzzle À NOUS (pas la copie des visuels de Scratch).
   Directions : un angle en degrés, 0 = nord (vers le haut de l'ardoise), 90 = est, 180 = sud, 270 = ouest.
   Ardoise : 1056 × 720 (x vers la droite, y vers le bas).
   ============================================================ */
const AG_MVT='#2f7de1', AG_CTRL='#f08c00', AG_EVT='#fab005', AG_DIRE='#8b5cf6', AG_LUM='#fff3bf',
      AG_TRACE='#ff922b', AG_OK='#8ce99a', AG_FAUX='#ff8787', AG_SOL='#3a4a40';
const AG_COUL={mvt:AG_MVT,ctrl:AG_CTRL,evt:AG_EVT,dire:AG_DIRE};
const AG_NBSP=' ';

/* ── craie (recopiés de films/6e-quadri.js : la page ne charge qu'un fichier de série) ── */
const borne01=x=>Math.max(0,Math.min(1,x));
const lisse01=x=>{ x=borne01(x); return x*x*(3-2*x); };
function segCraie(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=8){ if(u<=0) return; u=Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*u,y1+(y2-y1)*u); c.stroke(); }
/* Une étiquette sur fond d'ardoise (lisible par-dessus un dessin) */
function etiqCraie(c,s,x,y,taille,coul,fond='#1f3b2c'){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24;
  c.fillStyle=fond; c.beginPath(); c.roundRect(x-w/2,y-taille*.62,w,taille*1.24,12); c.fill(); ecrire(c,s,x,y,taille,coul); }
/* Un texte qui s'écrit au fil de la voix : étapes [[instant, texte], …] ; centré sur sa forme finale */
function meProg(c,etapes,T,x,y,taille,coul){ let s=''; for(const [t,e] of etapes) if(T>=t) s=e; if(!s) return;
  c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(etapes[etapes.length-1][1]).width; ecrire(c,s,x-W/2,y,taille,coul,'left'); }
/* Une flèche à la craie de (x1,y1) à (x2,y2), tracée de u = 0 à 1 */
function flecheCraie(c,x1,y1,x2,y2,u=1,coul=CRAIE.blanc,lw=8,p=22){ if(u<=0) return; u=Math.min(1,u);
  const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1); segCraie(c,x1,y1,x,y,1,coul,lw);
  c.fillStyle=coul; c.beginPath(); c.moveTo(x+Math.cos(a)*p*.4,y+Math.sin(a)*p*.4); c.lineTo(x-Math.cos(a-.5)*p,y-Math.sin(a-.5)*p); c.lineTo(x-Math.cos(a+.5)*p,y-Math.sin(a+.5)*p); c.closePath(); c.fill(); }
/* Un texte barré d'un trait rouge fin (lisible), le trait se trace en 0,4 s à partir de tB */
function agTexteBarre(c,T,tB,s,x,y,taille=56,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=AG_FAUX; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
/* Une coche verte / une croix rouge (taille s = demi-côté) */
function agCoche(c,x,y,s=22,coul=AG_OK){ c.strokeStyle=coul; c.lineWidth=s*.38; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(x-s,y); c.lineTo(x-s*.25,y+s*.75); c.lineTo(x+s,y-s*.8); c.stroke(); }
function agCroix(c,x,y,s=22,coul=AG_FAUX,u=1){ c.strokeStyle=coul; c.lineWidth=s*.38; c.lineCap='round'; c.beginPath();
  c.moveTo(x-s,y-s); c.lineTo(x-s+2*s*Math.min(1,u*2),y-s+2*s*Math.min(1,u*2));
  if(u>.5){ const v=(u-.5)*2; c.moveTo(x+s,y-s); c.lineTo(x+s-2*s*v,y-s+2*s*v); } c.stroke(); }

/* ── les blocs d'instructions ── */
/* Un bloc : coin haut-gauche (x, y), largeur w, hauteur h ; k = 'mvt' | 'ctrl' | 'evt' | 'dire' ;
   lum (0 → 1) : il s'ALLUME (bord clair épais, halo, il grossit un peu) ; fait : une petite coche à droite ;
   la forme : une encoche en haut (où se pose le bloc d'au-dessus), un tenon en bas (sous le bloc). */
function agFormeBloc(c,x,y,w,h,r=12,haut=true,bas=true){ const e=34, ew=34, ed=10;
  c.beginPath(); c.moveTo(x+r,y);
  if(haut){ c.lineTo(x+e,y); c.lineTo(x+e+8,y+ed); c.lineTo(x+e+ew-8,y+ed); c.lineTo(x+e+ew,y); }
  c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  if(bas){ c.lineTo(x+e+ew,y+h); c.lineTo(x+e+ew-8,y+h+ed); c.lineTo(x+e+8,y+h+ed); c.lineTo(x+e,y+h); }
  c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
function agBloc(c,x,y,w,h,txt,k='mvt',{lum=0,fait=false,taille=Math.round(h*.52),op=1,barre=false}={}){
  const coul=AG_COUL[k]||k, z=1+.06*Math.sin(borne01(lum)*Math.PI)*(lum<1?1:0);
  c.save(); c.globalAlpha=op; c.translate(x+w/2,y+h/2); c.scale(z,z); c.translate(-x-w/2,-y-h/2);
  if(lum>0){ c.shadowColor=AG_LUM; c.shadowBlur=34*borne01(lum*3); }
  agFormeBloc(c,x,y,w,h); c.fillStyle=coul; c.fill(); c.shadowBlur=0;
  c.strokeStyle=lum>0?AG_LUM:'rgba(0,0,0,.35)'; c.lineWidth=lum>0?7:3; c.stroke();
  ecrire(c,txt,x+22,y+h/2+2,taille,k==='evt'?'#2b2000':'#ffffff','left');
  if(fait){ c.restore(); c.save(); agCoche(c,x+w+34,y+h/2,18,AG_OK); }   /* la coche DEHORS, à droite (elle ne couvre jamais le texte) */
  if(barre){ c.strokeStyle=AG_FAUX; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x+10,y+h/2); c.lineTo(x+w-10,y+h/2); c.stroke(); }
  c.restore(); }
/* Le drapeau vert (mât + drapeau qui flotte), pied en (x, y), hauteur s */
function agDrapeau(c,x,y,s=44,T=0){ c.strokeStyle='#e9ecef'; c.lineWidth=s*.1; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-s); c.stroke();
  const o=Math.sin(T*5)*s*.06; c.fillStyle='#40c057'; c.beginPath(); c.moveTo(x,y-s); c.quadraticCurveTo(x+s*.35,y-s*1.08+o,x+s*.7,y-s*.92);
  c.lineTo(x+s*.7,y-s*.5); c.quadraticCurveTo(x+s*.35,y-s*.62-o,x,y-s*.48); c.closePath(); c.fill(); c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.stroke(); }
/* Le bloc de départ « quand on clique sur 🏁 » (événement, jaune, dessus arrondi) */
function agChapeau(c,x,y,w,h,{lum=0,T=0,taille=Math.round(h*.42),txt='quand on clique sur'}={}){
  c.save(); if(lum>0){ c.shadowColor=AG_LUM; c.shadowBlur=34*borne01(lum*3); }
  c.beginPath(); c.moveTo(x,y+h*.35); c.quadraticCurveTo(x+w*.18,y-h*.25,x+w*.42,y+h*.12); c.lineTo(x+w-12,y+h*.12); c.quadraticCurveTo(x+w,y+h*.12,x+w,y+h*.3);
  c.lineTo(x+w,y+h-12); c.quadraticCurveTo(x+w,y+h,x+w-12,y+h); c.lineTo(x+68,y+h); c.lineTo(x+60,y+h+10); c.lineTo(x+42,y+h+10); c.lineTo(x+34,y+h);
  c.lineTo(x+12,y+h); c.quadraticCurveTo(x,y+h,x,y+h-12); c.closePath(); c.fillStyle=AG_EVT; c.fill(); c.shadowBlur=0;
  c.strokeStyle=lum>0?AG_LUM:'rgba(0,0,0,.35)'; c.lineWidth=lum>0?7:3; c.stroke(); c.restore();
  /* drapeau à 26 px après le mot « sur » ; si le bloc est trop court, le texte rétrécit pour que le drapeau reste dedans */
  c.font=`800 ${taille}px "Segoe UI"`; const tw=c.measureText(txt).width, place=w-20-26-16;
  if(tw+taille*.91>place) taille=Math.floor(taille*place/(tw+taille*.91));
  ecrire(c,txt,x+20,y+h*.6,taille,'#2b2000','left'); c.font=`800 ${taille}px "Segoe UI"`;
  agDrapeau(c,x+46+c.measureText(txt).width,y+h*.6+taille*.5,taille*1.3,T); }
/* Un programme : une pile de blocs à partir du coin (x, y).
   items = [{t:'avancer de 10 pas', k:'mvt', id}, {t:'répéter 4 fois', k:'ctrl', id, corps:[…]}] ;
   o = { w, h (hauteur d'un bloc), drapeau (le chapeau en tête), lum(id) → 0…1, fait(id) → bool, op(id) → 0…1,
         barre(id) → bool, taille, T } ; renvoie { [id]: {x, y, w, h} } (la place de chaque bloc, pour y poser une annotation).
   Le bloc « répéter » est un C orange : son corps est décalé de 44 px vers la droite. */
function agProgramme(c,x,y,items,o={}){ const {w=520,h=72,drapeau=false,T=0}=o, lum=o.lum||(()=>0), fait=o.fait||(()=>false),
    op=o.op||(()=>1), barre=o.barre||(()=>false), taille=o.taille||Math.round(h*.5), pos={}; let yy=y;
  if(drapeau){ if(op('drapeau')>0){ c.save(); c.globalAlpha=op('drapeau'); agChapeau(c,x,yy,w,h,{lum:lum('drapeau'),T,taille:Math.min(Math.round(taille*.84),Math.round((w-90)/10.5))}); c.restore(); }
    pos.drapeau={x,y:yy,w,h}; yy+=h; }
  const poser=(liste,xx,ww)=>{ for(const it of liste){ const id=it.id??it.t;
    if(it.corps){ const hc=Math.max(1,it.corps.length)*h, a=op(id);
      if(a>0){ c.save(); c.globalAlpha=a; const l=lum(id);
        if(l>0){ c.shadowColor=AG_LUM; c.shadowBlur=34*borne01(l*3); }
        c.beginPath(); /* le C : la tête, le bras gauche, le pied */
        agFormeBloc(c,xx,yy,ww,h+hc+h*.55,12,true,true); c.fillStyle=AG_CTRL; c.fill(); c.shadowBlur=0;
        c.strokeStyle=l>0?AG_LUM:'rgba(0,0,0,.35)'; c.lineWidth=l>0?7:3; c.stroke();
        c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(xx+44,yy+h,ww-44+2,hc,6); c.fill();
        c.restore(); c.save(); c.globalAlpha=a; ecrire(c,it.t,xx+22,yy+h/2+2,taille,'#ffffff','left');
        if(it.tour) etiqCraie(c,it.tour,xx+ww-70,yy+h/2+2,Math.round(taille*.8),'#fff3bf','#7a4500'); c.restore(); }
      pos[id]={x:xx,y:yy,w:ww,h,hc}; yy+=h; poser(it.corps,xx+44,ww-44); yy+=h*.55; continue; }
    if(op(id)>0) agBloc(c,xx,yy,ww,h,it.t,it.k||'mvt',{lum:lum(id),fait:fait(id),taille,op:op(id),barre:barre(id)});
    pos[id]={x:xx,y:yy,w:ww,h}; yy+=h; } };
  poser(items,x,w); pos.fin=yy; return pos; }
/* L'allumage d'un bloc pendant [t0, t1] : monte en 0,25 s, reste allumé, s'éteint en 0,3 s après t1 */
const agLumiere=(T,t0,t1)=>T<t0?0:T<t1?Math.min(1,(T-t0)/.25):Math.max(0,1-(T-t1)/.3);
/* Numéro d'ordre (un rond blanc et son chiffre) */
function agNumero(c,x,y,n,z=1,coul=CRAIE.blanc,fond='#1f3b2c'){ if(z<=0) return; c.fillStyle=fond; c.beginPath(); c.arc(x,y,30*z,0,7); c.fill();
  c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,String(n),x,y+2,40*z,coul); }
/* Une bulle de parole (« Bonjour ! ») dont la pointe touche (x, y) ; elle s'ouvre avec z ; cote = part de la bulle à gauche de la pointe */
function agBulle(c,x,y,txt,z=1,taille=40,fond='#ffffff',coul='#212529',cote=.3){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+40, h=taille*1.5;
  c.fillStyle=fond; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-w*cote,-h-34,w,h,20); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-6,-36); c.lineTo(0,0); c.lineTo(16,-36); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-6,-35); c.lineTo(0,0); c.lineTo(16,-35); c.stroke();
  ecrire(c,txt,-w*cote+w/2,-h/2-34,taille,coul); c.restore(); }

/* ── la grille, le lutin, le robot ── */
/* Le sol quadrillé : ncol × nrang cases de côté s, coin haut-gauche (x, y) ; G.centre(col, rang) → [x, y] */
function agGrille(x,y,ncol,nrang,s){ return {x,y,ncol,nrang,s,centre:(i,j)=>[x+(i+.5)*s,y+(j+.5)*s]}; }
function agSol(c,G,{fond=AG_SOL,trait='rgba(255,255,255,.3)',bord=CRAIE.blanc,op=1}={}){ if(op<=0) return; const {x,y,ncol,nrang,s}=G; c.save(); c.globalAlpha=op;
  c.fillStyle=fond; c.fillRect(x,y,ncol*s,nrang*s); c.strokeStyle=trait; c.lineWidth=3; c.beginPath();
  for(let i=1;i<ncol;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+nrang*s); } for(let j=1;j<nrang;j++){ c.moveTo(x,y+j*s); c.lineTo(x+ncol*s,y+j*s); } c.stroke();
  c.strokeStyle=bord; c.lineWidth=5; c.strokeRect(x,y,ncol*s,nrang*s); c.restore(); }
/* Une case mise en valeur (cadre jaune épais) */
function agCaseVue(c,G,i,j,coul=CRAIE.jaune,lw=8){ const {x,y,s}=G; c.strokeStyle=coul; c.lineWidth=lw; c.strokeRect(x+i*G.s+lw/2,y+j*s+lw/2,s-lw,s-lw); }
/* Le vecteur d'un pas dans la direction d (0 nord, 90 est…) */
const agPas=d=>{ const a=d*Math.PI/180; return [Math.round(Math.sin(a)*1e6)/1e6,-Math.round(Math.cos(a)*1e6)/1e6]; };
/* ⛔⛔ L'EXÉCUTION d'un programme de déplacement, minutée sur la voix.
   e0 = {x, y, d} (en cases, ou en pas : l'unité est celle des étapes) ;
   etapes = [{t, du, av:n} (avancer de n), {t, du, rot:+90} (tourner de 90° à droite ; −90 à gauche), {t} (rien : dire…)] ;
   renvoie {x, y, d, trace:[[x,y],…] (le chemin parcouru jusqu'à T), k (rang de l'étape en cours ou −1), fini (étapes finies)}.
   Pendant une rotation, x et y NE BOUGENT PAS (le robot pivote sur place). */
function agExecuter(e0,etapes,T){ let x=e0.x, y=e0.y, d=e0.d; const tr=[[x,y]]; let k=-1, fini=0;
  for(let i=0;i<etapes.length;i++){ const E=etapes[i]; if(T<E.t) break; const u=lisse01((T-E.t)/Math.max(.05,E.du||.6));
    if(u<1) k=i; else fini=i+1;
    if(E.av){ const [px,py]=agPas(d); x+=px*E.av*u; y+=py*E.av*u; tr.push([x,y]); }
    else if(E.rot){ d+=E.rot*u; } }
  return {x,y,d,trace:tr,k,fini}; }
/* La trace (le stylo) : les points de agExecuter, en coordonnées de l'ardoise par f([x,y]) → [X,Y] */
function agTrace(c,trace,f,coul=AG_TRACE,lw=12){ if(trace.length<2) return; c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); trace.forEach((p,i)=>{ const [X,Y]=f(p); i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.stroke(); }
/* Le robot vu de dessus, centré en (x, y), tourné vers d ; s = côté (≈ 0,8 case) ; colis : une caisse sur le dos.
   Le DEVANT se lit tout de suite : deux yeux et une grosse flèche jaune. */
function agRobot(c,x,y,d,s=60,{colis=false,coul='#ced4da',bande='#1c7ed6',outil=null}={}){ c.save(); c.translate(x,y); c.rotate(d*Math.PI/180);
  c.fillStyle='#212529'; for(const sx of [-1,1]) { c.beginPath(); c.roundRect(sx*s*.5-(sx>0?0:s*.14),-s*.36,s*.14,s*.72,4); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-s*.42,-s*.42,s*.84,s*.84,s*.16); c.fill(); c.stroke();
  c.fillStyle=bande; c.fillRect(-s*.42,s*.08,s*.84,s*.12);
  if(colis){ c.fillStyle='#c8945a'; c.strokeStyle='#7a5230'; c.lineWidth=3; c.beginPath(); c.roundRect(-s*.26,-s*.06,s*.52,s*.4,4); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0,-s*.06); c.lineTo(0,s*.34); c.stroke(); }
  if(outil) outil(c,s);
  c.fillStyle=CRAIE.jaune; c.strokeStyle='#5c4400'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-s*.78); c.lineTo(s*.26,-s*.44); c.lineTo(-s*.26,-s*.44); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*s*.17,-s*.24,s*.1,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*s*.17,-s*.27,s*.05,0,7); c.fill(); }
  c.restore(); }
/* Le lutin : un petit margouillat vu de dessus, tourné vers d (0 = vers le haut, 90 = vers la droite), longueur ≈ 2,2 s */
function agLutin(c,x,y,d,s=40,T=0,coul='#69db7c'){ c.save(); c.translate(x,y); c.rotate(d*Math.PI/180);
  const p=Math.sin(T*9)*.25; c.strokeStyle=coul; c.lineCap='round'; c.lineWidth=s*.22;
  c.beginPath(); c.moveTo(0,s*.5); c.quadraticCurveTo(s*.4,s*1.1,0,s*1.55); c.stroke();
  for(const [sy,sx] of [[-.3,-1],[-.3,1],[.35,-1],[.35,1]]){ c.beginPath(); c.moveTo(sx*s*.2,sy*s); c.lineTo(sx*s*.62,sy*s+(sy<0?-1:1)*s*(.18+p*sx*.3)); c.stroke(); }
  c.fillStyle=coul; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,s*.32,s*.62,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-s*.78,s*.3,s*.34,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*s*.17,-s*.88,s*.12,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*s*.17,-s*.92,s*.06,0,7); c.fill(); }
  c.restore(); }
/* La rose des vents : N en haut, E à droite, S en bas, O à gauche ; actif = la lettre mise en valeur (jaune, plus grosse) ;
   d (facultatif) : une aiguille vers cette direction */
function agRose(c,x,y,r=80,{actif='',d=null,op=1}={}){ if(op<=0) return; c.save(); c.globalAlpha=op;
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.stroke();
  c.fillStyle='#dee2e6'; for(let k=0;k<4;k++){ const a=k*Math.PI/2; c.beginPath(); c.moveTo(x+Math.sin(a)*r*.62,y-Math.cos(a)*r*.62);
    c.lineTo(x+Math.sin(a+.5)*r*.16,y-Math.cos(a+.5)*r*.16); c.lineTo(x+Math.sin(a-.5)*r*.16,y-Math.cos(a-.5)*r*.16); c.closePath(); c.fill(); }
  if(d!==null){ const a=d*Math.PI/180; flecheCraie(c,x,y,x+Math.sin(a)*r*.62,y-Math.cos(a)*r*.62,1,CRAIE.jaune,9,24); }
  [['N',0],['E',90],['S',180],['O',270]].forEach(([L,a])=>{ const on=L===actif, rr=r+(on?40:32), t=on?56:44;
    const X=x+Math.sin(a*Math.PI/180)*rr, Y=y-Math.cos(a*Math.PI/180)*rr; if(on) etiqCraie(c,L,X,Y,t,CRAIE.jaune,'#3d3200'); else ecrire(c,L,X,Y,t,CRAIE.blanc); });
  c.restore(); }
/* Un quart de tour à droite (flèche courbe autour de (x, y), de la direction d0 à d0 + 90), tracé de u = 0 à 1 */
function agArcTour(c,x,y,r,d0,dd=90,u=1,coul=CRAIE.jaune,lw=8){ if(u<=0) return; const a0=(d0-90)*Math.PI/180, a1=a0+dd*Math.PI/180*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,a0,a1,dd<0); c.stroke();
  const px=x+Math.cos(a1)*r, py=y+Math.sin(a1)*r, t=a1+(dd<0?-1:1)*Math.PI/2; c.fillStyle=coul; c.beginPath();
  c.moveTo(px+Math.cos(t)*16,py+Math.sin(t)*16); c.lineTo(px-Math.cos(t)*4+Math.cos(t+Math.PI/2)*14,py-Math.sin(t)*4+Math.sin(t+Math.PI/2)*14);
  c.lineTo(px-Math.cos(t)*4-Math.cos(t+Math.PI/2)*14,py-Math.sin(t)*4-Math.sin(t+Math.PI/2)*14); c.closePath(); c.fill(); }

/* ── pour les épisodes suivants (03 répétition, 04 lire, 05 figure) ── */
/* L'ascenseur : la cage (n étages, hauteur h par étage, bas en (x, yBas)), la cabine à l'étage e (décimal pendant le trajet) */
function agAscenseur(c,x,yBas,n,h,e,{w=150,lum=-1}={}){ c.fillStyle='#343a40'; c.fillRect(x-w/2-12,yBas-n*h-8,w+24,n*h+16);
  for(let k=0;k<n;k++){ const y=yBas-(k+1)*h; c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.stroke();
    ecrire(c,String(k),x-w/2-46,yBas-k*h-h/2,Math.min(40,h*.6),k===lum?CRAIE.jaune:CRAIE.blanc); }
  const yc=yBas-e*h; c.fillStyle='#adb5bd'; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2+8,yc-h+6,w-16,h-12,8); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x,yc-h+10); c.lineTo(x,yc-10); c.stroke(); }
/* Le robot planteur : le robot, une trémie de graines verte sur le dos */
function agPlanteur(c,x,y,d,s=60){ agRobot(c,x,y,d,s,{bande:'#2b8a3e',outil:(c,s)=>{ c.fillStyle='#8d6e3f'; c.strokeStyle='#5c4400'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-s*.24,-s*.02); c.lineTo(s*.24,-s*.02); c.lineTo(s*.12,s*.32); c.lineTo(-s*.12,s*.32); c.closePath(); c.fill(); c.stroke(); }}); }
/* Une graine plantée (z : 0 → 1, elle sort de terre) */
function agGraine(c,x,y,z=1){ if(z<=0) return; c.fillStyle='#8d6e3f'; c.beginPath(); c.ellipse(x,y,14*z,9*z,0,0,7); c.fill();
  if(z>.5){ const v=(z-.5)*2; c.strokeStyle='#51cf66'; c.lineWidth=5; c.beginPath(); c.moveTo(x,y-4); c.lineTo(x,y-4-26*v); c.stroke();
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x-9*v,y-26*v,9*v,5*v,-.5,0,7); c.ellipse(x+9*v,y-26*v,9*v,5*v,.5,0,7); c.fill(); } }
/* La machine à peinture (marquage au sol) : le robot, un rouleau blanc à l'arrière */
function agMachine(c,x,y,d,s=60){ agRobot(c,x,y,d,s,{coul:'#ffd43b',bande:'#e8590c',outil:(c,s)=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-s*.36,s*.42,s*.72,s*.16,6); c.fill(); c.stroke(); }}); }

/* ── le personnage du métier (recopié de qdPerso, films/6e-quadri-paysage.js) ──
   (x, yBas) = les pieds, s = l'échelle (1 → 360 px de haut) ; o = { peau, cheveux, coiffure ('court' | 'chignon' | 'long' |
   'queue' | 'boucles'), haut, bas, tablier, chaussures, bras ('bas' | 'leve' | 'montre'), T, outil(c, xMain, yMain), tete(c) } */
function agPerso(c,x,yBas,s=1,o={}){ const {peau='#c68e5a',cheveux='#212529',coiffure='court',haut='#4dabf7',bas='#343a40',tablier=null,
    chaussures='#212529',bras='bas',T=0,outil=null,tete=null,devant=null}=o;
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle=bas; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle=chaussures; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  if(coiffure==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-40,-306,80,96,22); c.fill(); }
  const b=Math.sin(T*2)*6, hd=bras==='leve'?[70,-330+b]:bras==='montre'?[110,-215+b]:[48,-140+b*.3];
  c.strokeStyle=haut; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-62,-180); c.lineTo(-44,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); if(bras==='bas') c.lineTo(52,-185); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(-36,-212,72,172,10); c.fill(); c.stroke(); }
  if(devant) devant(c);
  c.fillStyle=peau; c.fillRect(-9,-262,18,14); c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-296,37,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill();
  if(coiffure==='chignon'){ c.beginPath(); c.arc(0,-330,20,0,7); c.fill(); }
  if(coiffure==='queue'){ c.beginPath(); c.ellipse(36,-292,12,30,-.4,0,7); c.fill(); }
  if(coiffure==='boucles'){ for(let k=0;k<7;k++){ const a=Math.PI*(1.05+k*.15); c.beginPath(); c.arc(Math.cos(a)*36,-292+Math.sin(a)*36,14,0,7); c.fill(); } }
  if(coiffure==='long'){ c.fillRect(-40,-300,12,70); c.fillRect(28,-300,12,70); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-283,4,5,0,0,7); c.ellipse(12,-283,4,5,0,0,7); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-268,10,.15*Math.PI,.85*Math.PI); c.stroke();
  if(tete) tete(c);
  c.fillStyle=peau; c.beginPath(); c.arc(-44,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  if(outil) outil(c,hd[0],hd[1]);
  c.restore(); }

/* ── la fin des shorts et les légendes (recopiés du lot 4) ── */
/* 26/11, Frédéric : la fin des shorts comme celle des paysages, « Entraîne-toi sur eleveai.fr ou sur YouTube @eleveai974 » */
function finShortAg(){ agInsecables(); const css=document.createElement('style');
  css.textContent='#f3,#f4,#f5,#f6{display:none!important;} #fin #f5c{font-size:64px;}'; document.head.append(css);
  const f=document.getElementById('fin'), a=document.createElement('div'), b=document.createElement('div');
  a.className='geste'; a.id='f4c'; a.innerHTML='<span>ou sur YouTube</span>'; b.className='chaine'; b.id='f5c'; b.textContent='@eleveai974';
  f.append(a,b); }
function majFinAg(T,t4,t5){ const a=document.getElementById('f4c'), b=document.getElementById('f5c'); if(!a) return;
  a.style.visibility=T>=t4?'':'hidden'; b.style.visibility=T>=t5?'':'hidden'; }
/* Espace insécable après un nombre dans les légendes et la carte (« 10 pas » ne se coupe pas).
   ⚠ AG_NBSP est un VRAI insécable : une espace ordinaire ici ferait tourner le MutationObserver sans fin (piège du lot 4). */
function agInsecables(){ const re=/^(\d+([,.]\d+)?°?|[÷×+−=]) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+AG_NBSP; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }
/* Jamais de bandeau de sous-titre VIDE (défaut du lot 4) : une légende de suiteDe commence AU premier mot,
   la légende d'avant reste affichée jusque-là. */
function agSansVide(gs){ const t0=g=>{ const p=g.phrases[0]; return (p&&p[3]&&p[3][0]!=null)?p[3][0]:p?p[0]:g.de; };
  for(const g of gs){ const t=t0(g); if(t>g.de){ for(const h of gs) if(h!==g&&Math.abs(h.a-g.de)<1e-6) h.a=t; g.de=t; } } return gs; }
