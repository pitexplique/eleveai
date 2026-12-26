/* ============================================================
   Série Ti Margo, mesures CE2 — PAYSAGE 09 : « Les unités de masse » (micro ce2_masse_unites), 26/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce2-masse-unites-paysage.json, Julie −6), 13 clés.
   Rayan, le grutier (casque jaune, gilet orange à bandes, gants), soulève un conteneur avec sa grue et le pose sur un bateau.
   Animaux : une mouette posée sur le toit de la passerelle du bateau, un crabe sur le quai.
   Q1 : la plus petite unité → C (le gramme). Q2 : kilo veut dire → B (1 000). Défi : la vis g, la caisse à outils kg, le bateau t.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture jaune.
   ============================================================ */

const FONCE_MX09='#212529', ROSE_MX09='#c2255c', BLEU_MX09='#1c7ed6', VERT_MX09='#2b8a3e', ORANGE_MX09='#e67700';
const borneMx09=u=>Math.max(0,Math.min(1,u)), lisseMx09=u=>{ u=borneMx09(u); return u*u*(3-2*u); };
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx09(c,parts,x,y,taille,T,coul=FONCE_MX09){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=Math.min(1,zoom(T,t,.35)); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx09(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx09(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx09((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx09(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx09(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx09(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx09(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* Le port : le ciel, la mer (de y = 400 à 600), le quai en béton (à partir de 600, le sol des objets en 690) */
function portMx09(c,T){ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffffff'; for(const [x,y,r] of [[40,42,36],[1010,48,32]]){ const dx=8*Math.sin(T*.25+x); c.beginPath(); c.ellipse(x+dx,y,r*1.6,r*.55,0,0,7); c.ellipse(x+dx+r*.8,y-r*.25,r,r*.5,0,0,7); c.fill(); }
  c.fillStyle='#a5d8ff'; c.fillRect(-170,400,1396,200);
  c.strokeStyle='#74c0fc'; c.lineWidth=3; for(let y=430;y<600;y+=42) for(let x=-160+((y/42)%2)*60;x<1220;x+=120){ const d=6*Math.sin(T*1.2+x*.05); c.beginPath(); c.moveTo(x+d,y); c.quadraticCurveTo(x+d+20,y-8,x+d+40,y); c.stroke(); }
  c.fillStyle='#ced4da'; c.fillRect(-170,600,1396,160); c.fillStyle='#868e96'; c.fillRect(-170,600,1396,12);
  c.fillStyle='#fcc419'; c.fillRect(-170,628,1396,6); }

/* Rayan, le grutier : (x, yBas) = les pieds ; s = l'échelle (1 ≈ 340 px de haut) ; flip = tourné vers la gauche.
   La main droite (côté « montre ») est loin du visage : (104, −196) pour une tête en (0, −286), rayon 35. */
function grutierMx09(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#8d5524', MANCHE='#2b3a55', GANT='#ffd43b';
  c.fillStyle='#2b3a55'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-20,36,20,6); c.roundRect(2,-20,36,20,6); c.fill();
  c.fillStyle='#868e96'; c.fillRect(-38,-6,36,6); c.fillRect(2,-6,36,6);
  const hd=[104,-196+6*Math.sin(T*2)];
  c.strokeStyle=MANCHE; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  /* le gilet orange à deux bandes grises, fermé par une fermeture */
  c.fillStyle='#ff922b'; c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#e9ecef'; c.fillRect(-44,-196,88,12); c.fillRect(-44,-158,88,12);
  c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-246); c.lineTo(0,-104); c.stroke();
  c.fillStyle=MANCHE; c.beginPath(); c.moveTo(-12,-252); c.lineTo(0,-234); c.lineTo(12,-252); c.closePath(); c.fill();
  /* la tête : cheveux noirs courts, le casque jaune à bord */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-290,36,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-302,36,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-46,-306,92,10,5); c.fill(); c.stroke();
  c.fillStyle='#fab005'; c.fillRect(-6,-336,12,32);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-282,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#3b1d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,11,.15*Math.PI,.85*Math.PI); c.stroke();
  /* les gants de travail */
  c.fillStyle=GANT; c.strokeStyle='#e67700'; c.lineWidth=2; c.beginPath(); c.arc(-56,-136,13,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(hd[0],hd[1],13,0,7); c.fill(); c.stroke();
  c.restore(); }

/* Une mouette posée (pattes sur yBas), tournée vers la gauche ; la tête bouge un peu */
function mouetteMx09(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const dt=2.5*Math.sin(T*1.5);
  c.strokeStyle='#f59f00'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,-12); c.lineTo(-6,0); c.moveTo(8,-12); c.lineTo(8,0); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(26,-30); c.lineTo(52,-24); c.lineTo(28,-16); c.closePath(); c.fill();
  c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.ellipse(4,-28,30,17,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(12,-31,20,10,.15,0,7); c.fill();
  c.fillStyle='#ffffff'; c.beginPath(); c.arc(-22+dt,-50,13,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-26+dt,-53,2.4,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(-33+dt,-52); c.lineTo(-48+dt,-49); c.lineTo(-33+dt,-45); c.closePath(); c.fill(); c.restore(); }

/* Un crabe rouge sur le quai : (x, yBas) = le milieu du dessous ; les pinces bougent un peu */
function crabeMx09(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const p=.12*Math.sin(T*2.2);
  c.strokeStyle='#c92a2a'; c.lineWidth=5; c.lineCap='round';
  for(const sx of [-1,1]) for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(sx*20,-16+i*4); c.lineTo(sx*(36+i*6),-14+i*3); c.lineTo(sx*(42+i*6),0); c.stroke(); }
  for(const sx of [-1,1]){ c.save(); c.translate(sx*26,-30); c.rotate(sx*(-.5+p)); c.beginPath(); c.moveTo(0,0); c.lineTo(sx*14,-16); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.ellipse(sx*18,-26,10,13,0,0,7); c.fill(); c.restore(); }
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-22,30,18,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#a61e1e'; c.lineWidth=3; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*8,-38); c.lineTo(sx*10,-50); c.stroke(); }
  c.fillStyle='#ffffff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*10,-53,5,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*10,-53,2.4,0,7); c.fill(); } c.lineCap='butt'; c.restore(); }

/* Un conteneur en tôle ondulée : (x, yBas) = le milieu du bas ; w × h ; la porte à droite (deux barres) */
function conteneurMx09(c,x,yBas,w,h,coul='#e8590c',fonce='#c2410c',{lueur=0,yMax=null}={}){
  if(lueur>0) haloMx09(c,x,yBas-h/2,w*.66,h*.8,.55*lueur,yMax==null?yBas+10:yMax);
  c.fillStyle=coul; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,4); c.fill(); c.stroke();
  c.strokeStyle=fonce; c.lineWidth=2.5; for(let xx=x-w/2+14;xx<x+w/2-30;xx+=14){ c.beginPath(); c.moveTo(xx,yBas-h+6); c.lineTo(xx,yBas-6); c.stroke(); }
  c.lineWidth=4; for(const dx of [-22,-10]){ c.beginPath(); c.moveTo(x+w/2+dx,yBas-h+8); c.lineTo(x+w/2+dx,yBas-8); c.stroke(); }
  c.fillStyle=fonce; c.fillRect(x-w/2,yBas-h,w,7); c.fillRect(x-w/2,yBas-7,w,7); }

/* La grue du port : la tour (x de 360 à 400, du quai à y = 160), la cabine, la flèche (y 150 → 170) de 250 à 1060 ;
   le chariot en tx ; le câble descend jusqu'au crochet en (tx, yC) */
function grueMx09(c,tx,yC){ const J=150;
  c.strokeStyle='#5c3d1e'; c.lineWidth=2; c.beginPath(); c.moveTo(380,110); c.lineTo(260,J); c.moveTo(380,110); c.lineTo(1050,J); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=3;
  c.beginPath(); c.moveTo(366,J); c.lineTo(380,108); c.lineTo(394,J); c.closePath(); c.fill(); c.stroke();
  c.fillRect(250,J,810,20); c.strokeRect(250,J,810,20);
  c.strokeStyle='#e67700'; c.lineWidth=2; for(let x=250;x<1060;x+=30){ c.beginPath(); c.moveTo(x,J+20); c.lineTo(x+15,J); c.lineTo(x+30,J+20); c.stroke(); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(262,J+20,54,44,4); c.fill(); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=3; c.fillRect(360,J+20,40,690-J-20); c.strokeRect(360,J+20,40,690-J-20);
  c.strokeStyle='#e67700'; c.lineWidth=2; for(let y=J+20;y<690;y+=40){ c.beginPath(); c.moveTo(360,y); c.lineTo(400,y+40); c.moveTo(400,y); c.lineTo(360,y+40); c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(340,676,80,14);
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.beginPath(); c.roundRect(400,J+22,56,52,6); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(410,J+30,36,26,4); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(tx-20,J+20,40,14,3); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(tx,J+34); c.lineTo(tx,yC-16); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(tx,yC-8,9,Math.PI*1.1,Math.PI*.6,true); c.stroke(); }

/* Un cargo : (x, yEau) = le milieu de la coque sur l'eau ; la passerelle à droite ; renvoie le pont (y) */
function cargoMx09(c,x,yEau,s=1,{lueur=0,charge=true}={}){ const w=380*s, hc=72*s, yP=yEau-hc*.62;
  if(lueur>0) haloMx09(c,x-6*s,yEau-70*s,w*.5,110*s,.5*lueur,yEau+20*s);
  c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yP); c.lineTo(x+w/2,yP); c.lineTo(x+w/2-30*s,yEau+hc*.38); c.lineTo(x-w/2+22*s,yEau+hc*.38); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-w/2+12*s,yEau+2); c.lineTo(x+w/2-18*s,yEau+2); c.lineTo(x+w/2-30*s,yEau+hc*.38); c.lineTo(x-w/2+22*s,yEau+hc*.38); c.closePath(); c.fill();
  c.fillStyle='#ffffff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x+w/2-86*s,yP-80*s,62*s,80*s,4); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; for(let i=0;i<2;i++){ c.beginPath(); c.roundRect(x+w/2-78*s+i*26*s,yP-66*s,18*s,16*s,3); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(x+w/2-66*s,yP-100*s,14*s,20*s);
  if(charge){ conteneurMx09(c,x-w/2+70*s,yP,100*s,48*s,'#1971c2','#1864ab'); conteneurMx09(c,x-w/2+70*s,yP-48*s,100*s,48*s,'#2f9e44','#2b8a3e'); }
  return yP; }

/* Un trombone couché : (x, y) = le centre ; s = l'échelle (1 ≈ 110 px de long) */
function tromboneMx09(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0) haloMx09(c,0,0,80,34,.55*lueur,10);
  c.strokeStyle='#868e96'; c.lineWidth=6; c.lineCap='round'; c.beginPath();
  c.moveTo(30,-8); c.lineTo(-38,-8); c.arc(-38,4,12,-Math.PI/2,Math.PI/2,true); c.lineTo(46,16); c.arc(46,2,14,Math.PI/2,-Math.PI/2,true); c.lineTo(-24,-12); c.arc(-24,-3,9,-Math.PI/2,Math.PI/2,true); c.lineTo(22,6); c.stroke();
  c.strokeStyle='#dee2e6'; c.lineWidth=2; c.beginPath(); c.moveTo(30,-9); c.lineTo(-38,-9); c.stroke(); c.lineCap='butt'; c.restore(); }

/* Une vis couchée : (x, y) = le centre ; s = l'échelle (1 ≈ 110 px de long) ; la tête à gauche */
function visMx09(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0) haloMx09(c,0,0,82,40,.55*lueur,22);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-9); c.lineTo(46,-6); c.lineTo(60,0); c.lineTo(46,6); c.lineTo(-40,9); c.closePath(); c.fill(); c.stroke();
  c.lineWidth=2.5; for(let xx=-34;xx<48;xx+=10){ c.beginPath(); c.moveTo(xx,-9); c.lineTo(xx+6,9); c.stroke(); }
  c.fillStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-58,-20,20,40,5); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-48,-14); c.lineTo(-48,14); c.stroke(); c.restore(); }

/* Un tabouret en bois : (x, yBas) ; renvoie le dessus */
function tabouretMx09(c,x,yBas,h=150){ c.fillStyle='#a0703c'; c.strokeStyle='#5c3d1e'; c.lineWidth=3;
  for(const dx of [-44,34]){ c.beginPath(); c.rect(x+dx,yBas-h+12,10,h-12); c.fill(); c.stroke(); }
  c.beginPath(); c.rect(x-40,yBas-h*.45,80,8); c.fill(); c.stroke();
  c.fillStyle='#c08552'; c.beginPath(); c.roundRect(x-60,yBas-h,120,14,5); c.fill(); c.stroke(); return yBas-h; }

/* Une caisse à outils rouge : (x, yBas) = le milieu du bas ; w × h ; une poignée, une clé qui dépasse */
function caisseOutilsMx09(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx09(c,x,yBas-h*.6,w*.7,h*.9,.55*lueur,yBas+10);
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(x+w*.18,yBas-h); c.lineTo(x+w*.3,yBas-h-h*.34); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+w*.32,yBas-h-h*.38,9,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(x-w*.2,yBas-h); c.lineTo(x-w*.2,yBas-h-h*.3); c.lineTo(x+w*.08,yBas-h-h*.3); c.lineTo(x+w*.08,yBas-h); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,8); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.fillRect(x-w/2,yBas-h*.62,w,8);
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x-12,yBas-h*.66,24,16,3); c.fill(); }

/* Un sac de jute fermé : (x, yBas) = le milieu du bas ; w × h */
function sacMx09(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx09(c,x,yBas-h*.5,w*.72,h*.66,.55*lueur,yBas+10);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.42,yBas-h*.82); c.quadraticCurveTo(x-w*.56,yBas-h*.3,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.56,yBas-h*.3,x+w*.42,yBas-h*.82); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w*.42,yBas-h*.82); c.lineTo(x-w*.16,yBas-h); c.lineTo(x+w*.16,yBas-h); c.lineTo(x+w*.42,yBas-h*.82); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w*.36,yBas-h*.84); c.lineTo(x+w*.36,yBas-h*.84); c.stroke();
  c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=2; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x-w*.44,yBas-h*.16*k); c.lineTo(x+w*.44,yBas-h*.16*k); c.stroke(); } }

/* Une petite voiture bleue de profil : (x, yBas) = le sol entre les roues ; w = la longueur */
function voitureMx09(c,x,yBas,w,{lueur=0}={}){ const h=w*.36, r=w*.11;
  if(lueur>0) haloMx09(c,x,yBas-h*.7,w*.64,h*.9,.5*lueur,yBas+10);
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-r-h*.55,w,h*.55,14); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w*.3,yBas-r-h*.55); c.lineTo(x-w*.18,yBas-r-h); c.lineTo(x+w*.16,yBas-r-h); c.lineTo(x+w*.3,yBas-r-h*.55); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e7f5ff'; c.beginPath(); c.moveTo(x-w*.25,yBas-r-h*.6); c.lineTo(x-w*.16,yBas-r-h*.93); c.lineTo(x-w*.02,yBas-r-h*.93); c.lineTo(x-w*.02,yBas-r-h*.6); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x+w*.03,yBas-r-h*.6); c.lineTo(x+w*.03,yBas-r-h*.93); c.lineTo(x+w*.14,yBas-r-h*.93); c.lineTo(x+w*.24,yBas-r-h*.6); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x+w/2-14,yBas-r-h*.45,12,12,3); c.fill();
  for(const dx of [-w*.3,w*.3]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x+dx,yBas-r,r,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+dx,yBas-r,r*.45,0,7); c.fill(); } }

/* Une masse marquée en fonte : (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 110 px de haut) */
function poidsMx09(c,x,yBas,s=1,txt='1\u00a0kg'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-58,0); c.lineTo(-46,-82); c.lineTo(46,-82); c.lineTo(58,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-18,-110,36,30,8); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,0,-40); c.restore(); }

/* Une balance électronique : un socle gris, un écran, un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balanceMx09(c,x,yBas,s=1,{txt=''}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* « kilogramme » écrit en entier, centré en (x, y) ; « kilo » surligné en rose quand on le montre */
function motKiloMx09(c,x,y,taille,{z=1,kilo=false}={}){ const parts=[['kilo',kilo],['gramme',false]];
  c.save(); c.translate(x,y); c.scale(z,z); c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=-tot/2;
  parts.forEach(([s,on],i)=>{ if(on){ c.fillStyle='rgba(250,162,193,.45)'; c.beginPath(); c.roundRect(xx-4,-taille*.62,ws[i]+8,taille*1.2,8); c.fill(); }
    ecrire(c,s,xx+ws[i]/2,0,taille,on?ROSE_MX09:FONCE_MX09); xx+=ws[i]; });
  c.restore(); }

/* Une bitte d'amarrage en fonte sur le quai : (x, yBas) ; le dessus en yBas − 40 */
function borneMx09q(c,x,yBas){ c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3;
  c.beginPath(); c.roundRect(x-18,yBas-34,36,34,4); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-26,yBas-42,52,12,5); c.fill(); c.stroke(); }

function filmMx09(outils,cfg){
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

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx09():null;
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #legende{left:50%!important;right:auto!important;transform:translateX(-50%);width:max-content;padding:6px 44px!important;} #carte .q{font-size:46px!important;line-height:1.12;} #carte .choix{font-size:46px!important;min-height:84px;} '+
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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx09(g2); cfg.garde.dessiner(g2,T,S); } }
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

FILMS['masse-unites']=function(outils){
  const NB='\u00a0';
  const DUR={"00-garde":9.66,"01-situation":9.375,"02-trois":13.075,"03-tonne":7.73,"04-question":15.505,"04b-reponse":5.965,"05-kilo":7.85,
    "06-question":12.53,"06b-reponse":7.995,"07-defi":10.84,"07b-correction":9.26,"08-finale":8.725,"09-abonne":6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, tn=n=>`${n}${NB}t`, M1000=`1${NB}000`;

  return filmMx09(outils,{ DUR, titre:'Les unités de masse', ceinture:1,
    mini:'Grammes, kilos<br>ou tonnes&nbsp;?', tMini:S=>S.A['02-trois']+12.6,
    /* la garde : « Un conteneur se pèse-t-il en grammes, en kilogrammes, ou en tonnes ? » */
    garde:{ t0:S=>S.K('00-garde',8)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      conteneurMx09(g,140,290,210,110);
      if(T>=k(13)) etiquetteME(g,'grammes\u00a0?',400,70,28,{z:zoom(T,k(13),.45),coul:VERT_MX09});
      if(T>=k(15)) etiquetteME(g,'kilogrammes\u00a0?',400,150,28,{z:zoom(T,k(15),.45),coul:BLEU_MX09});
      if(T>=k(18)) etiquetteME(g,'tonnes\u00a0?',400,230,28,{z:zoom(T,k(18),.45),coul:ORANGE_MX09}); } },
    questions:[
      { bonne:2, iMets:22, choix:[['le kilogramme',13,14],['la tonne',16,17],['le gramme',19,20]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,5,6],'Le gramme, le\u00a0kilogramme, la\u00a0tonne\u00a0:'),S.ph('04-question',[7,8,9,10,11,12],'quelle est la plus petite unité\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,3,4,5,6,7],'Le gramme est la\u00a0plus\u00a0petite\u00a0:'),S.ph('04b-reponse',[8,9,10,11,12],"c'est la masse d'un trombone.")] },
      { bonne:1, iMets:15, choix:[['10',9,10],[M1000,11,12],['100',13,14]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,5,6,7,8],'Dans le mot kilogramme, que veut dire kilo\u00a0?')],
        reponse:S=>[S.ph('06b-reponse',[2,3,4,5],`Kilo veut dire ${M1000}\u00a0:`),S.ph('06b-reponse',[6,8,9],`1${NB}kg, c'est ${M1000}${NB}g.`),S.ph('06b-reponse',[11,12,14],`Comme 1${NB}km, ${M1000}${NB}m.`)] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : g, kg, t ; kilo = 1 000 */
        const k=i=>K('08-finale',i); portMx09(c,T);
        ligneMx09(c,[['le gramme',k(8),VERT_MX09],['\u00a0:\u00a0g',k(8),ROSE_MX09]],640,200,54,T);
        ligneMx09(c,[['le kilogramme',k(10),BLEU_MX09],['\u00a0:\u00a0kg',k(10),ROSE_MX09]],640,285,54,T);
        ligneMx09(c,[['la tonne',k(12),ORANGE_MX09],['\u00a0:\u00a0t',k(12),ROSE_MX09]],640,370,54,T);
        if(T>=k(13)) etiquetteME(c,`kilo = ${M1000}`,640,490,60,{z:zoom(T,k(13),.45),coul:ROSE_MX09});
        if(T>=k(8)){ const yP=balanceMx09(c,40,690,.9); tromboneMx09(c,40,yP-10,.9); }
        if(T>=k(10)) sacMx09(c,250,690,130,120);
        if(T>=k(12)) conteneurMx09(c,1000,690,250,115);
        return; }

      if(T>=S.co){ /* correction : la vis en g, la caisse à outils en kg, le bateau en t */
        portMx09(c,T); bandeauMx09(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        cargoMx09(c,690,569,1,{lueur:T>=k(12)?1:0});
        const yT=tabouretMx09(c,90,690); visMx09(c,90,yT-11,.5,{lueur:T>=k(2)&&T<k(5)+.6?1:0});
        caisseOutilsMx09(c,370,690,190,110,{lueur:T>=k(6)&&T<k(11)?1:0});
        if(T>=k(4)) rondNombreE(c,'g',90,330,52,{z:zoom(T,k(4),.5),coul:'#ffffff',fond:VERT_MX09});
        if(T>=k(10)) rondNombreE(c,'kg',370,330,52,{z:zoom(T,k(10),.5),coul:'#ffffff',fond:BLEU_MX09});
        if(T>=k(14)) rondNombreE(c,'t',690,330,52,{z:zoom(T,k(14),.5),coul:'#ffffff',fond:ORANGE_MX09});
        grutierMx09(c,1043,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : une vis, une caisse à outils, un bateau ; quelle unité ? (aucune réponse) */
        portMx09(c,T); bandeauMx09(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        if(T>=k(14)-.2) cargoMx09(c,690,569,1);
        const yT=tabouretMx09(c,90,690); if(T>=k(7)-.2) visMx09(c,90,yT-11,.5);
        if(T>=k(11)-.2) caisseOutilsMx09(c,370,690,190,110);
        if(T>=k(16)) for(const x of [90,370,690]) rondNombreE(c,'?',x,330,52,{z:zoom(T,k(16),.5),coul:ORANGE_MX09});
        pauseDefiMx09(c,T,S.pz,S.co-.2,170);
        grutierMx09(c,1043,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : « kilogramme » : que veut dire kilo ? ; la réponse : kilo = 1 000, 1 kg = 1 000 g, 1 km = 1 000 m */
        portMx09(c,T); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        grutierMx09(c,10,700,1.1,{T});
        if(!enR){
          if(T>=q(4)) motKiloMx09(c,280,170,62,{z:zoom(T,q(4),.4),kilo:T>=q(8)});
          if(T>=q(8)) ligneMx09(c,[['kilo',q(8),ROSE_MX09],[' = ',q(8)],['?',q(8),ORANGE_MX09]],280,290,62,T);
          poidsMx09(c,300,690,.55,''); etiquetteME(c,'1'+NB+'kg',300,590,34,{coul:BLEU_MX09}); }
        else {
          ligneMx09(c,[['kilo',r(2),ROSE_MX09],[' = ',r(4)],[M1000,r(5),VERT_MX09]],290,150,56,T);
          ligneMx09(c,[['1'+NB+'kg',r(6),BLEU_MX09],[' = ',r(8)],[M1000+NB+'g',r(9),VERT_MX09]],290,245,46,T);
          ligneMx09(c,[['1'+NB+'km',r(12),BLEU_MX09],[' = ',r(13)],[M1000+NB+'m',r(14),VERT_MX09]],290,335,46,T);
          poidsMx09(c,300,690,.55,''); etiquetteME(c,'1'+NB+'kg',300,590,34,{coul:BLEU_MX09}); }
        return; }

      if(T>=A['05-kilo']){ /* dans kilogramme, il y a kilo ; kilo = 1 000 ; 1 kg = 1 000 g */
        portMx09(c,T); const k=i=>K('05-kilo',i);
        grutierMx09(c,20,700,1.2,{T});
        if(T>=k(1)) motKiloMx09(c,640,110,90,{z:zoom(T,k(1),.4),kilo:T>=k(5)});
        ligneMx09(c,[['kilo',k(6),ROSE_MX09],[' = ',k(8)],[M1000,k(9),VERT_MX09]],640,215,72,T);
        ligneMx09(c,[[`1${NB}kg`,k(10),BLEU_MX09],[' = ',k(12)],[`${M1000}${NB}g`,k(13),BLEU_MX09]],640,310,66,T);
        if(T>=k(10)){ poidsMx09(c,900,690,.55,''); etiquetteME(c,'1'+NB+'kg',900,590,34,{z:zoom(T,k(10),.45),coul:BLEU_MX09}); }
        return; }

      if(T>=S.r1){ /* réponse 1 : le gramme, la plus petite : la masse d'un trombone */
        portMx09(c,T); const r=i=>K('04b-reponse',i);
        grutierMx09(c,10,700,1.1,{T});
        const on=T>=r(3);
        rondNombreE(c,'g',180,150,on?56:46,{coul:'#ffffff',fond:on?VERT_MX09:'rgba(33,37,41,.75)'});
        rondNombreE(c,'kg',300,150,46,{coul:'#ffffff'}); rondNombreE(c,'t',420,150,46,{coul:'#ffffff'});
        if(T>=r(6)) etiquetteME(c,'la plus petite',260,270,44,{z:zoom(T,r(6),.45),coul:VERT_MX09});
        const yP=balanceMx09(c,320,690,1);
        if(T>=r(12)-.2) tromboneMx09(c,320,yP-12,1.2,{lueur:T>=r(12)?1:0});
        if(T>=r(12)) etiquetteME(c,'un trombone',330,390,42,{z:zoom(T,r(12),.45),coul:FONCE_MX09});
        return; }

      if(T>=S.q1){ /* question 1 : g, kg, t : la plus petite ? */
        portMx09(c,T); const q=i=>K('04-question',i);
        grutierMx09(c,10,700,1.1,{T});
        if(T>=q(2)) rondNombreE(c,'g',180,150,46,{z:zoom(T,q(2),.5),coul:'#ffffff'});
        if(T>=q(4)) rondNombreE(c,'kg',300,150,46,{z:zoom(T,q(4),.5),coul:'#ffffff'});
        if(T>=q(6)) rondNombreE(c,'t',420,150,46,{z:zoom(T,q(6),.5),coul:'#ffffff'});
        if(T>=q(11)) rondNombreE(c,'?',300,280,54,{z:zoom(T,q(11),.5),coul:ORANGE_MX09});
                return; }

      if(T>=A['03-tonne']){ /* un conteneur plein : 20 t ; 1 t = 1 000 kg : une petite voiture */
        portMx09(c,T); const k=i=>K('03-tonne',i);
        grutierMx09(c,20,700,.7,{T});
        conteneurMx09(c,400,690,360,230,'#e8590c','#c2410c',{lueur:T>=k(1)&&T<k(4)?1:0});
        if(T>=k(4)) etiquetteME(c,tn(20),400,400,60,{z:zoom(T,k(4),.45),coul:ORANGE_MX09});
        ligneMx09(c,[['1'+NB+'t',k(6),ORANGE_MX09],[' = ',k(8)],[M1000+NB+'kg',k(9),BLEU_MX09]],640,140,76,T);
        if(T>=k(14)-.2) voitureMx09(c,850,690,280,{lueur:T>=k(14)?1:0});
        if(T>=k(14)) etiquetteME(c,tn(1),850,472,56,{z:zoom(T,k(14),.45),coul:ORANGE_MX09});
        return; }

      if(T>=A['02-trois']){ /* trois unités : le gramme g (légers), le kilogramme kg (plus lourds), la tonne t (très lourds) */
        portMx09(c,T); const k=i=>K('02-trois',i);
        grutierMx09(c,20,700,1.15,{T});
        if(T>=k(0)) ecrire(c,'Trois unités de masse',560,55,54*zoom(T,k(0),.4),'#495057');
        const COL=[[330,'le gramme','g','légers',VERT_MX09,5,6,10],[612,'le kilogramme','kg','plus lourds',BLEU_MX09,12,13,18],[894,'la tonne','t','très lourds',ORANGE_MX09,21,22,25]];
        COL.forEach(([x,nom,sym,mot,co,iN,iS,iM])=>{
          if(T>=k(iN)) ecrire(c,nom,x,150,38*zoom(T,k(iN),.4),co);
          if(T>=k(iS)) rondNombreE(c,sym,x,240,46,{z:zoom(T,k(iS),.5),coul:'#ffffff',fond:ROSE_MX09});
          if(T>=k(iM)) etiquetteME(c,mot,x,335,40,{z:zoom(T,k(iM),.45),coul:co}); });
        if(T>=k(9)-.2){ const yP=balanceMx09(c,330,690,.9); tromboneMx09(c,330,yP-12,1.15); }
        if(T>=k(17)-.2) sacMx09(c,612,690,150,160);
        if(T>=k(25)-.2) conteneurMx09(c,900,690,240,120);
        return; }

      /* le port : Rayan, sa grue, le conteneur soulevé et posé sur le cargo ; la mouette sur la passerelle, le crabe sur le quai */
      const k=i=>K('01-situation',i);
      portMx09(c,T);
      ligneMx09(c,[['Rayan',k(1),ROSE_MX09],['\u00a0: grutier',k(4),ORANGE_MX09]],720,55,58,T);
      const yPont=cargoMx09(c,880,575,1,{charge:false});
      borneMx09q(c,1105,690); mouetteMx09(c,1105,650,.8,T);
      /* le trajet du conteneur : il monte (soulève), il glisse à droite, il descend sur le pont (pose) */
      const u1=lisseMx09((T-k(11))/1.4), u2=lisseMx09((T-k(15))/1.6), u3=lisseMx09((T-k(18))/1.4);
      const cx=570+(840-570)*u2, yB=690-(690-340)*u1+(yPont-340)*u3;
      grueMx09(c,cx,yB-115-26);
      if(u1>0){ c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(cx,yB-115-26); c.lineTo(cx-90,yB-115); c.moveTo(cx,yB-115-26); c.lineTo(cx+90,yB-115); c.stroke(); }
      conteneurMx09(c,cx,yB,220,115,'#e8590c','#c2410c',{lueur:T>=k(13)&&T<k(15)?1:0});
      crabeMx09(c,260,690,.9,T);
      grutierMx09(c,60,700,.7,{T});
    } });
};
