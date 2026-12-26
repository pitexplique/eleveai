/* ============================================================
   Série Ti Margo, mesures CE2 — PAYSAGE 10 : « Les relations entre les unités » (micro ce2_masse_relations), 26/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce2-masse-relations-paysage.json, Julie −6), 14 clés.
   Emma, la torréfactrice (chemise crème, tablier de cuir, foulard rouge), grille les grains de café puis les met en paquets.
   Animaux : un moineau sur le rebord de la fenêtre, un chat gris qui dort près du bac à grains.
   Q1 : un demi-kilogramme → C (500 g). Q2 : 2 kg 50 g = 250 g ? → B (non, 2 050 g). Défi : 3 kg en paquets de 500 g → 6 paquets.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture jaune.
   ============================================================ */

const FONCE_MX10='#212529', ROSE_MX10='#c2255c', BLEU_MX10='#1c7ed6', VERT_MX10='#2b8a3e', ORANGE_MX10='#e67700';
const borneMx10=u=>Math.max(0,Math.min(1,u)), lisseMx10=u=>{ u=borneMx10(u); return u*u*(3-2*u); };
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx10(c,parts,x,y,taille,T,coul=FONCE_MX10){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=Math.min(1,zoom(T,t,.35)); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx10(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx10(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx10((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx10(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx10(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx10(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx10(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* L'atelier de torréfaction : un mur crème, une plinthe brune, le plancher ; deco = la fenêtre (le moineau), le torréfacteur, les sacs (le chat) */
function atelierMx10(c,T,{deco=true,grille=0,paquets=0}={}){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(166,94,46,.10)'; c.lineWidth=2; for(let y=40;y<690;y+=50){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-170,672,1396,18); c.fillStyle='#c9a26b'; c.fillRect(-170,690,1396,70);
  if(!deco) return;
  /* la fenêtre et son rebord ; le moineau dessus */
  const fx=345, fy=170, fw=160, fh=160;
  c.fillStyle='#8a5a2b'; c.fillRect(fx-12,fy-12,fw+24,fh+24); c.fillStyle='#a5d8ff'; c.fillRect(fx,fy,fw,fh);
  c.save(); c.beginPath(); c.rect(fx,fy,fw,fh); c.clip(); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(fx+fw*.5,fy+fh,fw*.8,fh*.3,0,Math.PI,2*Math.PI); c.fill(); c.restore();
  c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.stroke();
  c.fillStyle='#6b4a2b'; c.fillRect(fx-22,fy+fh+12,fw+44,14);
  moineauMx10(c,fx+40,fy+fh+12,.9,T);
  /* le torréfacteur : le tambour (il tourne), la trémie, le bac de refroidissement */
  const tx=700, ty=360;
  c.fillStyle='#495057'; c.fillRect(tx-110,ty+60,220,252);
  c.fillStyle='#212529'; c.fillRect(tx-130,672-14,260,14);
  if(grille>0) haloMx10(c,tx,ty,150,120,.5*grille,ty+150);
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.ellipse(tx,ty,130,90,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(tx,ty,64,64,0,0,7); c.fill();
  c.strokeStyle='#ced4da'; c.lineWidth=5; for(let i=0;i<4;i++){ const a=T*1.6+i*Math.PI/2; c.beginPath(); c.moveTo(tx,ty); c.lineTo(tx+56*Math.cos(a),ty+56*Math.sin(a)); c.stroke(); }
  c.fillStyle='#fab005'; c.beginPath(); c.arc(tx,ty,12,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(tx-60,ty-170); c.lineTo(tx+60,ty-170); c.lineTo(tx+18,ty-90); c.lineTo(tx-18,ty-90); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#6f3a12'; c.beginPath(); c.ellipse(tx,ty-166,54,8,0,0,7); c.fill();
  /* le bac rond : les grains tournent */
  const bx=tx+225, by=560;
  c.fillStyle='#495057'; c.fillRect(bx-10,by,20,112); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.ellipse(bx,by,110,30,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#6f3a12'; c.beginPath(); c.ellipse(bx,by-2,94,22,0,0,7); c.fill();
  c.fillStyle='#a0522d'; for(let i=0;i<14;i++){ const a=T*1.1+i*.45, r=24+(i%4)*18; c.beginPath(); c.ellipse(bx+r*Math.cos(a),by-2+r*.22*Math.sin(a),6,4,a,0,7); c.fill(); }
  /* les paquets posés sur l'étagère (autant que « paquets ») */
  c.fillStyle='#a0703c'; c.fillRect(975,250,175,14);
  for(let i=0;i<paquets;i++) paquetMx10(c,1007+i*56,250,44,72); }

/* Un moineau brun posé (pattes sur yBas), tourné vers la droite ; la tête bouge un peu */
function moineauMx10(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const dt=2.5*Math.sin(T*2.1);
  c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,-10); c.lineTo(-6,0); c.moveTo(6,-10); c.lineTo(6,0); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(-22,-24); c.lineTo(-48,-30); c.lineTo(-24,-14); c.closePath(); c.fill();
  c.fillStyle='#c08552'; c.beginPath(); c.ellipse(0,-24,24,16,0,0,7); c.fill();
  c.fillStyle='#e9d8a6'; c.beginPath(); c.ellipse(6,-18,14,9,0,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(-6,-27,14,9,-.2,0,7); c.fill();
  c.fillStyle='#a0703c'; c.beginPath(); c.arc(20+dt,-40,12,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(24+dt,-43,2.4,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(30+dt,-42); c.lineTo(40+dt,-39); c.lineTo(30+dt,-36); c.closePath(); c.fill(); c.restore(); }

/* Un chat gris tigré qui dort, roulé en boule ; (x, yBas) = le milieu du dessous ; il respire */
function chatDortMx10(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const r=1+.03*Math.sin(T*1.6);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(8,-34*r,62,34*r,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=5; for(const dx of [-8,14,36]){ c.beginPath(); c.arc(8+dx,-34*r,26,-1.9,-1.2); c.stroke(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(-46,-30,26,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(-46+sx*8,-50); c.lineTo(-46+sx*22,-66); c.lineTo(-46+sx*24,-42); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#212529'; c.lineWidth=2.5; for(const sx of [-1,1]){ c.beginPath(); c.arc(-46+sx*10,-32,6,.2*Math.PI,.8*Math.PI); c.stroke(); }
  c.fillStyle='#f06595'; c.beginPath(); c.arc(-46,-24,3,0,7); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(66,-20); c.quadraticCurveTo(60,-4,10,-6); c.quadraticCurveTo(-20,-7,-30,-10); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(66,-13); c.quadraticCurveTo(58,2,10,1); c.stroke(); c.lineCap='butt'; c.restore(); }

/* Emma, la torréfactrice : (x, yBas) = les pieds ; s = l'échelle (1 ≈ 340 px de haut) ; flip = tournée vers la gauche.
   Chemise crème, tablier de cuir brun, foulard rouge dans les cheveux. La main droite (côté « montre ») est loin du visage : (104, −196). */
function torrefactriceMx10(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#d4a373', CHEM='#fff3bf';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[104,-196+6*Math.sin(T*2)];
  /* les cheveux bruns en chignon, derrière */
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(-28,-306,20,0,7); c.fill();
  c.strokeStyle=CHEM; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.strokeStyle='#e9d8a6'; c.lineWidth=2; c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke();
  c.fillStyle=CHEM; c.strokeStyle='#e9d8a6'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#8b4513'; c.strokeStyle='#5c2d0e'; c.beginPath(); c.roundRect(-38,-216,76,178,10); c.fill(); c.stroke();
  c.strokeStyle='#8b4513'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-216); c.lineTo(-18,-250); c.moveTo(30,-216); c.lineTo(18,-250); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(-24,-150,48,32,6); c.fill();
  c.fillStyle='#6f3a12'; c.beginPath(); c.ellipse(0,-134,8,11,.4,0,7); c.fill();
  /* la tête, le foulard rouge */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-292,37,Math.PI*1.0,Math.PI*2.0); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-38,-318,76,16,8); c.fill();
  c.beginPath(); c.moveTo(-34,-312); c.lineTo(-52,-300); c.lineTo(-40,-296); c.closePath(); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-282,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#6b3a1e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Un paquet de café en papier kraft, le haut replié, un grain dessiné ; (x, yBas) = le milieu du bas ; w × h */
function paquetMx10(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx10(c,x,yBas-h*.5,w*.8,h*.66,.55*lueur,yBas-4);
  c.fillStyle='#c08552'; c.strokeStyle='#6b4a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h*.86,w,h*.86,4); c.fill(); c.stroke();
  c.fillStyle='#a0703c'; c.beginPath(); c.moveTo(x-w/2,yBas-h*.86); c.lineTo(x-w*.38,yBas-h); c.lineTo(x+w*.38,yBas-h); c.lineTo(x+w/2,yBas-h*.86); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(x-w*.32,yBas-h*.6,w*.64,h*.34,4); c.fill();
  c.fillStyle='#6f3a12'; c.beginPath(); c.ellipse(x,yBas-h*.43,w*.12,h*.1,.5,0,7); c.fill();
  c.strokeStyle='#fff4e6'; c.lineWidth=2; c.beginPath(); c.moveTo(x-w*.06,yBas-h*.5); c.quadraticCurveTo(x,yBas-h*.43,x+w*.05,yBas-h*.36); c.stroke(); }

/* Un sac de grains en jute, ouvert, des grains de café qui dépassent ; (x, yBas) = le milieu du bas ; w × h */
function sacGrainsMx10(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx10(c,x,yBas-h*.5,w*.72,h*.66,.55*lueur,yBas-4);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.44,yBas-h*.9); c.quadraticCurveTo(x-w*.58,yBas-h*.3,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.58,yBas-h*.3,x+w*.44,yBas-h*.9); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#6f3a12'; c.beginPath(); c.ellipse(x,yBas-h*.9,w*.44,h*.07,0,0,7); c.fill();
  c.fillStyle='#a0522d'; for(let k=0;k<7;k++){ c.beginPath(); c.ellipse(x-w*.3+k*w*.1,yBas-h*.92+(k%2)*5,6,4,k,0,7); c.fill(); }
  c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=2; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x-w*.45,yBas-h*.17*k); c.lineTo(x+w*.45,yBas-h*.17*k); c.stroke(); } }

/* Une balance électronique : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balanceMx10(c,x,yBas,s=1,{txt=''}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Le camion de livraison chargé de sacs : (x, yBas) = le sol au milieu ; s = l'échelle (1 ≈ 380 px de long) ; la cabine à droite */
function camionMx10(c,x,yBas,s=1,{lueur=0,rangs=2}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0) haloMx10(c,-30,-110,200,100,.5*lueur,10);
  c.fillStyle='#495057'; c.fillRect(-190,-62,320,16);
  for(let i=0;i<4;i++) for(let j=0;j<rangs;j++) sacGrainsMx10(c,-160+i*68,-62-j*58,70,62);
  c.fillStyle='#2f9e44'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(120,-50); c.lineTo(120,-170); c.lineTo(178,-170); c.lineTo(204,-110); c.lineTo(204,-50); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(134,-160); c.lineTo(172,-160); c.lineTo(192,-114); c.lineTo(134,-114); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(192,-78,12,12,3); c.fill();
  for(const dx of [-140,-60,150]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(dx,-26,26,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(dx,-26,11,0,7); c.fill(); }
  c.restore(); }

/* Une barre de 1 000 g coupée en deux moitiés ; (x0, y) = le coin haut gauche ; w × h ; mi = la moitié gauche en couleur */
function barreMx10(c,x0,y,w,h,{z=1,mi=0,coupe=0}={}){ if(z<=0) return; c.save(); c.translate(x0+w/2,y+h/2); c.scale(Math.min(1.1,z),Math.min(1.1,z)); c.translate(-w/2,-h/2);
  c.fillStyle='#e9d8a6'; c.strokeStyle='#6b4a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(0,0,w,h,10); c.fill(); c.stroke();
  if(mi>0){ c.fillStyle=`rgba(160,82,45,${.85*mi})`; c.beginPath(); c.roundRect(0,0,w/2,h,[10,0,0,10]); c.fill(); }
  if(coupe>0){ c.strokeStyle='#c2255c'; c.lineWidth=6; c.setLineDash([12,8]); c.beginPath(); c.moveTo(w/2,0); c.lineTo(w/2,h*coupe); c.stroke(); c.setLineDash([]); }
  c.restore(); }

/* Le cahier de l'élève : une page lignée, (x, y) = le centre */
function cahierMx10(c,x,y,w,h){ c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let yy=y-h/2+34;yy<y+h/2;yy+=34){ c.beginPath(); c.moveTo(x-w/2+8,yy); c.lineTo(x+w/2-8,yy); c.stroke(); }
  c.strokeStyle='rgba(250,82,82,.6)'; c.beginPath(); c.moveTo(x-w/2+30,y-h/2+4); c.lineTo(x-w/2+30,y+h/2-4); c.stroke(); }

function filmMx10(outils,cfg){
  const {DUR}=cfg, cles=Object.keys(DUR);
  const kQ=cles.filter(k=>/-question$/.test(k)), kR=cles.filter(k=>/b-reponse$/.test(k));
  const kG=cles[0], kD=cles.find(k=>/-defi$/.test(k)), kC=cles.find(k=>/b-correction$/.test(k)), kA=cles.find(k=>/-finale$/.test(k)), kF=cles[cles.length-1];
  const PAUSE=5, apres={};
  cles.forEach(k=>apres[k]=1); apres[kG]=.6; kQ.forEach(k=>apres[k]=8.4); kR.forEach(k=>apres[k]=1.4); apres[kD]=PAUSE+.4; apres[kC]=1.4; apres[kA]=1.4;
  const clips=enchainer(.4,cles,DUR,apres), A=Object.fromEntries(clips), fin=x=>A[x]+DUR[x];
  const CL=(window.CUES||{})[VIDEO]||{};
  const K=(clip,i)=>{ const l=CL[clip]; if(!l||!l[i]) throw new Error(`${clip} : pas de mot n° ${i}`); return A[clip]+l[i][0]; };
  /* une phrase de la carte : chaque mot paraît à l'instant du jeton donné (un seul indice = toute la phrase d'un coup) */
  const ph=(clip,idx,txt)=>{ const w=txt.split(' '), ii=Array.isArray(idx)?idx:[idx], tm=w.map((_,k)=>K(clip,ii[Math.min(k,ii.length-1)])); return [tm[0],tm[tm.length-1],txt,tm]; };
  const S={A,K,fin,ph,cles,garde:A[kG],q1:A[kQ[0]],r1:A[kR[0]],q2:A[kQ[1]],r2:A[kR[1]],de:A[kD],pz:K(kD,CL[kD].findIndex(w=>w[1]==='Mets')),co:A[kC],ap:A[kA],f:A[kF]};
  const FIN=+(S.f+DUR[kF]+1.5).toFixed(2), finTitre=fin(kG)+.3; S.finTitre=finTitre;

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx10():null;
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #legende{left:50%!important;right:auto!important;transform:translateX(-50%);width:max-content;padding:6px 44px!important;} #carte .q{font-size:46px!important;line-height:1.12;} #carte .choix{font-size:40px!important;min-height:84px;} '+
    '#carte .choix.bon{transform:scale(var(--zbonMx,1))!important;}';
  document.head.append(css);

  const L=['A','B','C'];
  const questions=cfg.questions.map((Q,i)=>{ const qc=kQ[i], rc=kR[i], q0=A[qc], r0=A[rc], iM=Q.iMets;
    const choix=Q.choix.map(([s,iL,iT])=>[s,K(qc,iL)-q0,K(qc,iT)-q0]);
    const tB=K(rc,1);
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:Q.bonne,tBon:tB-r0,phrase:Q.phrase(S),
      pause:[ph(qc,[iM,iM+1,iM+2,iM+3],'Mets pause, et choisis\u00a0!')],choix,
      /* un tableau neuf à chaque lecture : short.js efface l'en-tête (« Question ! ») sans vider son cache */ get tete(){ return [[r0+.1,'Réponse '],[tB,L[Q.bonne]+'\u00a0!']]; },reponse:Q.reponse(S),suite:[] }; });
  const groupes=[groupe(S.ap+.05,S.f,12,44,phraseE('Ce que tu as appris',[S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05]))];

  miniPaysageE(outils,cfg.tMini(S),cfg.mini);
  const cuts=[finTitre,...cles.slice(1).map(k=>A[k])];
  return { clips,FIN,titre:cfg.titre,ceinture:cfg.ceinture,finTitre,groupes,finClip:kF,cuts,question:questions[0],questions,
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); cfg.dessiner(tab.c,T,S); tab.maj();
      { const Qb=questions.find(x=>T>=A[x.rc]&&T<x.finR); let zb=1; if(Qb){ const tr=T-A[Qb.rc]; if(tr>=Qb.tBon) zb=1+.05*Math.sin(Math.min(1,(tr-Qb.tBon)/.8)*Math.PI); }
        document.documentElement.style.setProperty('--zbonMx',zb); }
      const dansF=T>=S.f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      /* 25/12, A2 : le pot reste caché derrière le tableau ; la queue de Ti Margo à distance du cadre ; à la fin, sa main n'est plus coupée par le bord */
      if(CLS&&CLS.pot) CLS.pot.visible=!tab.g.visible;
      if(!gros&&!dansF) scene.x-=.3; if(dansF) scene.x+=.28;
      if(toile){ const on=gros&&!window.MINI&&T>=cfg.garde.t0(S); toile.style.display=on?'block':'none';
        if(on){ const g2=toile.getContext('2d'); gardeFondMx10(g2); cfg.garde.dessiner(g2,T,S); } }
      const dansQ=(T>=S.q1&&T<S.r1)||(T>=S.q2&&T<S.r2), dansR=(T>=S.r1&&T<S.r1+2.5)||(T>=S.r2&&T<S.r2+2.5);
      if(T<S.garde+1.4) g.salut(T-S.garde,1.4);
      else if(gros) g.ouvre();
      else if(dansQ) g.reflechit();
      else if(dansR) g.pouce();
      else if(T<S.de) g.montre();
      else if(T<S.pz) g.montre();
      else if(T<S.co) g.reflechit();
      else if(T<S.ap) g.fier();
      else if(T<S.f) g.montre();
      else { T-S.f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
}

FILMS['masse-relations']=function(outils){
  const NB='\u00a0';
  const DUR={"00-garde":9.35,"01-situation":8,"02-mille":13.52,"03-demi":5.255,"04-question":14.53,"04b-reponse":8.51,"05-kg-et-g":9.7,"06-tonne":8.565,
    "07-question":19.61,"07b-reponse":7.86,"08-defi":12.06,"08b-correction":11.075,"09-finale":7.985,"10-abonne":6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, tn=n=>`${n}${NB}t`, mil=n=>`${n}${NB}000`;
  const tombe=(T,t)=>50*(1-lisseMx10((T-t+.25)/.35));

  return filmMx10(outils,{ DUR, titre:'Les relations entre les unités', ceinture:1,
    mini:'1&nbsp;kg 200&nbsp;g,<br>combien de<br>grammes&nbsp;?', tMini:S=>S.A['05-kg-et-g']+9.2,
    /* la garde : « 1 kilogramme 200 grammes, c'est combien de grammes ? » */
    garde:{ t0:S=>S.K('00-garde',9)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      paquetMx10(g,150,290,130,190);
      ligneMx10(g,[[kg(1),k(9),BLEU_MX10],[' '+gr(200),k(11),VERT_MX10]],390,110,40,T);
      if(T>=k(15)) etiquetteME(g,'= ?'+NB+'g',390,215,40,{z:zoom(T,k(15),.45),coul:ORANGE_MX10}); } },
    questions:[
      { bonne:2, iMets:18, choix:[[gr(50),7,8],[gr(200),10,11],[gr(500),14,15]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,5,6],"Un demi-kilogramme, c'est combien de grammes\u00a0?")],
        reponse:S=>[S.ph('04b-reponse',[2,3,4,5,6,7],`La moitié de ${mil(1)}, c'est 500.`),S.ph('04b-reponse',[9,10,11,12],`Un demi-kilogramme, c'est ${gr(500)}.`)] },
      { bonne:1, iMets:32, choix:[['oui',15,16],[`non, c'est ${gr(`2${NB}050`)}`,17,18],[`non, c'est ${gr(`2${NB}500`)}`,24,25]],
        phrase:S=>[S.ph('07-question',[1,2,3],'Un élève écrit\u00a0:'),S.ph('07-question',[4,6],`${kg(2)} ${gr(50)},`),S.ph('07-question',[8,9],`c'est ${gr(250)}.`),S.ph('07-question',[13,14],'A-t-il raison\u00a0?')],
        reponse:S=>[S.ph('07b-reponse',[2,4,5],`${kg(2)}, c'est ${gr(mil(2))}.`),S.ph('07b-reponse',[8,10,11,12],`${mil(2)} + 50\u00a0: ${gr(`2${NB}050`)}.`)] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : 1 kg = 1 000 g ; 1 t = 1 000 kg */
        const k=i=>K('09-finale',i); atelierMx10(c,T,{deco:false});
        ligneMx10(c,[[kg(1),k(5),BLEU_MX10],[' = ',k(7)],[gr(mil(1)),k(8),VERT_MX10]],600,230,80,T);
        ligneMx10(c,[[tn(1),k(10),ORANGE_MX10],[' = ',k(12)],[kg(mil(1)),k(13),BLEU_MX10]],600,370,80,T);
        if(T>=k(8)) for(let i=0;i<4;i++) paquetMx10(c,110+i*68,690,56,90);
        if(T>=k(13)) camionMx10(c,780,690,.9,{rangs:1});
        return; }

      if(T>=S.co){ /* correction : 3 kg = 3 000 g ; 2 paquets pour 1 kg ; 3 kg : 6 paquets */
        atelierMx10(c,T,{deco:false}); bandeauMx10(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('08b-correction',i);
        ligneMx10(c,[[kg(3),k(1),BLEU_MX10],[' = ',k(3)],[gr(mil(3)),k(4),VERT_MX10]],500,150,62,T);
        ligneMx10(c,[['2 paquets',k(9),ROSE_MX10],[' pour ',k(11)],[kg(1),k(12),BLEU_MX10]],500,250,50,T);
        [[200,k(9)],[450,k(15)],[700,k(15)+.3]].forEach(([x,t],j)=>{ if(T<t) return;
          for(const dx of [-35,35]) paquetMx10(c,x+dx,690,64,100,{lueur:T>=k(17)?1:0});
          if(T>=(j?t+.2:k(12))) etiquetteME(c,kg(1),x,524,40,{z:zoom(T,j?t+.2:k(12),.45),coul:BLEU_MX10}); });
        if(T>=k(17)) etiquetteME(c,'6 paquets',450,380,60,{z:zoom(T,k(17),.45),coul:VERT_MX10,lueur:1});
        torrefactriceMx10(c,1040,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : 3 kg de café, des paquets de 500 g ; combien de paquets ? (aucune réponse) */
        atelierMx10(c,T,{deco:false}); bandeauMx10(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('08-defi',i);
        if(T>=k(6)-.2) sacGrainsMx10(c,260,690,230,230);
        ligneMx10(c,[[kg(3),k(6),BLEU_MX10],[' de café',k(9)]],260,405,48,T);
        if(T>=k(13)-.2) paquetMx10(c,620,690,100,150);
        if(T>=k(15)) etiquetteME(c,gr(500),620,480,48,{z:zoom(T,k(15),.45),coul:VERT_MX10});
        if(T>=k(18)) etiquetteME(c,'combien de paquets\u00a0?',440,310,44,{z:zoom(T,k(18),.45),coul:ORANGE_MX10});
        pauseDefiMx10(c,T,S.pz,S.co-.2,170);
        torrefactriceMx10(c,1040,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : le cahier de l'élève : « 2 kg 50 g = 250 g » ; la réponse : 2 kg = 2 000 g ; 2 000 + 50 = 2 050 g */
        atelierMx10(c,T,{deco:false}); const enR=T>=S.r2, q=i=>K('07-question',i), r=i=>K('07b-reponse',i);
        torrefactriceMx10(c,10,700,1.1,{T});
        if(!enR){
          if(T>=q(3)-.2) cahierMx10(c,280,190,420,190);
          ligneMx10(c,[[kg(2),q(4)],[' '+gr(50),q(6)]],295,160,52,T,'#1864ab');
          ligneMx10(c,[['= '+gr(250),q(9)]],295,236,52,T,'#1864ab');
          if(T>=q(13)) rondNombreE(c,'?',290,370,54,{z:zoom(T,q(13),.5),coul:ORANGE_MX10}); }
        else {
          ligneMx10(c,[[kg(2),r(2),BLEU_MX10],[' = ',r(4)],[gr(mil(2)),r(5),VERT_MX10]],290,150,54,T);
          ligneMx10(c,[[mil(2),r(8),VERT_MX10],[' + ',r(10)],['50',r(11),VERT_MX10]],290,250,50,T);
          if(T>=r(12)) etiquetteME(c,'= '+gr(`2${NB}050`),290,355,50,{z:zoom(T,r(12),.45),coul:ROSE_MX10,lueur:1});
          sacGrainsMx10(c,330,690,140,140); }
        return; }

      if(T>=A['06-tonne']){ /* la tonne : 1 t = 1 000 kg ; le camion livre 2 t de grains : 2 000 kg */
        atelierMx10(c,T,{deco:false}); const k=i=>K('06-tonne',i);
        torrefactriceMx10(c,20,700,1.2,{T});
        if(T>=k(0)) ecrire(c,'Même idée pour la tonne',620,55,46*zoom(T,k(0),.4),'#495057');
        ligneMx10(c,[[tn(1),k(5),ORANGE_MX10],[' = ',k(7)],[kg(mil(1)),k(8),BLEU_MX10]],620,150,68,T);
        ligneMx10(c,[[tn(2),k(13),ORANGE_MX10],[' = ',k(17)],[kg(mil(2)),k(17),BLEU_MX10]],620,290,64,T);
        const u=lisseMx10((T-k(11)+.6)/1.3); if(u>0) camionMx10(c,660+620*(1-u),690,1.2,{lueur:T>=k(13)&&T<k(17)?1:0});
        return; }

      if(T>=A['05-kg-et-g']){ /* un sac de 1 kg 200 g : 1 kg = 1 000 g ; 1 000 + 200 = 1 200 g */
        atelierMx10(c,T,{deco:false}); const k=i=>K('05-kg-et-g',i);
        torrefactriceMx10(c,20,700,1.2,{T});
        if(T>=k(1)-.2) sacGrainsMx10(c,420,690,200,210,{lueur:T>=k(1)&&T<k(3)?1:0});
        ligneMx10(c,[[kg(1),k(3),BLEU_MX10],[' '+gr(200),k(5),VERT_MX10]],420,420,52,T);
        ligneMx10(c,[[kg(1),k(8),BLEU_MX10],[' = ',k(10)],[gr(mil(1)),k(11),VERT_MX10]],800,180,56,T);
        ligneMx10(c,[[mil(1),k(13),VERT_MX10],[' + ',k(14)],['200',k(15),VERT_MX10]],800,290,56,T);
        if(T>=k(17)) etiquetteME(c,'= '+gr(`1${NB}200`),800,410,60,{z:zoom(T,k(17),.45),coul:ROSE_MX10,lueur:1});
        return; }

      if(T>=S.r1){ /* réponse 1 : la moitié de 1 000, c'est 500 : un demi-kilogramme = 500 g */
        atelierMx10(c,T,{deco:false}); const r=i=>K('04b-reponse',i);
        torrefactriceMx10(c,10,700,1.1,{T});
        ligneMx10(c,[['la moitié de ',r(3)],[mil(1),r(5),VERT_MX10]],275,150,46,T);
        ligneMx10(c,[['= 500',r(7),ROSE_MX10]],280,240,56,T);
        const yP=balanceMx10(c,320,690,1,{txt:T>=r(12)?gr(500):''});
        paquetMx10(c,320,yP,80,110,{lueur:T>=r(12)?1:0});
        if(T>=r(12)) etiquetteME(c,gr(500),300,390,48,{z:zoom(T,r(12),.45),coul:VERT_MX10});
        return; }

      if(T>=S.q1){ /* question 1 : un demi-kilogramme = ? g */
        atelierMx10(c,T,{deco:false}); const q=i=>K('04-question',i);
        torrefactriceMx10(c,10,700,1.1,{T});
        if(T>=q(2)) etiquetteME(c,'un demi-kilogramme',270,160,44,{z:zoom(T,q(2),.45),coul:BLEU_MX10});
        if(T>=q(6)) ligneMx10(c,[['= ',q(6)],['?',q(6),ORANGE_MX10],[NB+'g',q(6)]],280,270,60,T);
        /* pendant la question : ni balance ni paquet (le paquet venait d'afficher 500 g) */
        return; }

      if(T>=A['03-demi']){ /* un demi-kilogramme : la moitié de 1 000 g, 500 g */
        atelierMx10(c,T,{deco:false}); const k=i=>K('03-demi',i);
        torrefactriceMx10(c,20,700,1.2,{T});
        if(T>=k(1)) ecrire(c,'un demi-kilogramme',630,80,60*zoom(T,k(1),.4),BLEU_MX10);
        barreMx10(c,330,230,600,90,{z:T>=k(4)-.1?zoom(T,k(4)-.1,.4):0,coupe:lisseMx10((T-k(4))/.6),mi:lisseMx10((T-k(8))/.4)});
        if(T>=k(6)) etiquetteME(c,gr(mil(1)),630,170,44,{z:zoom(T,k(6),.45),coul:VERT_MX10});
        if(T>=k(8)) etiquetteME(c,gr(500),480,390,56,{z:zoom(T,k(8),.45),coul:ROSE_MX10});
        if(T>=k(8)-.2){ const yP=balanceMx10(c,800,690,1,{txt:T>=k(8)?gr(500):''}); paquetMx10(c,800,yP,80,110); }
        return; }

      if(T>=A['02-mille']){ /* 1 kg = 1 000 g ; 4 paquets de 250 g : 250, 500, 750, 1 000 sur la balance */
        atelierMx10(c,T,{deco:false}); const k=i=>K('02-mille',i);
        torrefactriceMx10(c,20,700,1.2,{T});
        ligneMx10(c,[[kg(1),k(0),BLEU_MX10],[' = ',k(2)],[gr(mil(1)),k(3),VERT_MX10]],620,60,64,T);
        if(T>=k(7)) etiquetteME(c,'4 paquets de '+gr(250),620,160,46,{z:zoom(T,k(7),.45),coul:VERT_MX10});
        const ti=[k(14),k(17),k(19),k(22)], n=ti.filter(t=>T>=t).length;
        ligneMx10(c,[['250',ti[0]],[', 500',ti[1]],[', 750',ti[2]],[', '+mil(1),ti[3]]],620,265,58,T,ROSE_MX10);
        const yP=balanceMx10(c,640,690,1.4,{txt:['',gr(250),gr(500),gr(750),gr(mil(1))][n]});
        ti.forEach((t,i)=>{ if(T>=t) paquetMx10(c,535+70*i,yP,56,90); }); /* chaque paquet paraît posé, au mot */
        if(T>=k(23)) etiquetteME(c,kg(1)+' de café',640,385,48,{z:zoom(T,k(23),.45),coul:BLEU_MX10,lueur:1});
        return; }

      /* l'atelier d'Emma : le torréfacteur qui grille les grains, le bac où ils tournent, les paquets sur l'étagère ; le moineau, le chat qui dort */
      const k=i=>K('01-situation',i);
      const np=T>=k(14)?Math.min(3,1+Math.floor((T-k(14))/.35)):0;
      atelierMx10(c,T,{grille:T>=k(6)&&T<k(10)+.5?1:0,paquets:np});
      ligneMx10(c,[['Emma',k(1),ROSE_MX10],['\u00a0: torréfactrice',k(4),ORANGE_MX10]],700,60,54,T);
      chatDortMx10(c,1085,690,.9,T);
      torrefactriceMx10(c,130,700,1.6,{T});
    } });
};
