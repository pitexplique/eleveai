/* ============================================================
   Série Ti Margo, mesures CE2 — PAYSAGE 12 : « Choisir la bonne unité » (micro ce2_masse_choisir_unite), 26/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce2-masse-choisir-unite-paysage.json, Julie −6), 14 clés.
   Tom, le chauffeur routier (polo bleu, casquette rouge, barbe courte), livre des fruits et du riz aux magasins avec son gros camion.
   Animaux : un merle posé sur l'auvent du magasin, un chien couché sur le trottoir.
   Q1 : un camion → B (la tonne). Q2 : la gomme → A (20 g). Défi : banane 150 g, Tom 80 kg, camion chargé 20 t.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture jaune.
   ============================================================ */

const FONCE_MX12='#212529', ROSE_MX12='#c2255c', BLEU_MX12='#1c7ed6', VERT_MX12='#2b8a3e', ORANGE_MX12='#e67700';
const borneMx12=u=>Math.max(0,Math.min(1,u)), lisseMx12=u=>{ u=borneMx12(u); return u*u*(3-2*u); };
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx12(c,parts,x,y,taille,T,coul=FONCE_MX12){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=Math.min(1,zoom(T,t,.35)); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx12(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx12(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx12((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx12(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx12(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx12(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx12(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* La rue du magasin : le ciel, la façade du magasin (auvent rayé, vitrine de fruits), le trottoir, la route ; deco = le magasin entier */
function rueMx12(c,T,{deco=true,lueurMag=0}={}){ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffffff'; for(const [x,y,r] of [[90,110,36],[1090,95,26]]){ const dx=8*Math.sin(T*.25+x); c.beginPath(); c.ellipse(x+dx,y,r*1.6,r*.55,0,0,7); c.ellipse(x+dx+r*.8,y-r*.25,r,r*.5,0,0,7); c.fill(); }
  c.fillStyle='#ced4da'; c.fillRect(-170,600,1396,40); c.fillStyle='#adb5bd'; c.fillRect(-170,636,1396,6);
  c.fillStyle='#868e96'; c.fillRect(-170,642,1396,120); c.fillStyle='#f8f9fa'; for(let x=-160;x<1226;x+=150) c.fillRect(x,712,80,8);
  if(!deco) return;
  /* le magasin de fruits et légumes (à droite) */
  c.save(); c.translate(680,0); c.scale(.92,1); c.translate(-680,0); /* la boutique un peu plus étroite : rien n'entre dans le cadre du tableau */
  if(lueurMag>0) haloMx12(c,915,420,260,200,.45*lueurMag,600);
  c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=4; c.fillRect(680,250,470,350); c.strokeRect(680,250,470,350);
  c.save(); c.beginPath(); c.rect(665,250,500,60); c.clip(); for(let i=0;i<10;i++){ c.fillStyle=i%2?'#ffffff':'#2f9e44'; c.fillRect(665+i*50,250,50,60); } c.restore();
  c.fillStyle='#2f9e44'; c.beginPath(); for(let i=0;i<10;i++){ c.moveTo(665+i*50,310); c.arc(690+i*50,310,25,0,Math.PI); } c.fill();
  c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(720,370,260,170,6); c.fill(); c.stroke();
  for(let i=0;i<3;i++) cageotMx12(c,770+i*80,540,70,40,['#ff922b','#ffd43b','#e03131'][i]);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(1020,380,100,220,4); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.arc(1100,490,6,0,7); c.fill(); c.restore();
  merleMx12(c,1050,250,.9,T); }

/* Un merle noir posé (pattes sur yBas), tourné vers la gauche ; la tête bouge un peu */
function merleMx12(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const dt=2.5*Math.sin(T*1.8);
  c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,-10); c.lineTo(-6,0); c.moveTo(6,-10); c.lineTo(6,0); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.moveTo(20,-26); c.lineTo(48,-34); c.lineTo(22,-14); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(0,-24,24,15,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(6,-27,14,8,.2,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-20+dt,-40,12,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(-24+dt,-43,3.4,0,7); c.fill(); c.fillStyle='#ffffff'; c.beginPath(); c.arc(-24+dt,-43,1.3,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-30+dt,-42); c.lineTo(-42+dt,-39); c.lineTo(-30+dt,-36); c.closePath(); c.fill(); c.restore(); }

/* Un chien brun couché, la tête sur les pattes, la queue qui remue un peu ; (x, yBas) = le milieu du dessous */
function chienMx12(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const q=.25*Math.sin(T*2.4), r=1+.025*Math.sin(T*1.5);
  c.fillStyle='rgba(0,0,0,.13)'; c.beginPath(); c.ellipse(0,-3,105,10,0,0,7); c.fill();
  c.strokeStyle='#e9c46a'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(80,-30); c.quadraticCurveTo(110,-36+20*q,118,-60+30*q); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f4d58d'; c.strokeStyle='#b08150'; c.lineWidth=3; c.beginPath(); c.ellipse(20,-36*r,72,34*r,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-58,-12,34,11,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-62,-40,32,28,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#c08552'; c.beginPath(); c.ellipse(-44,-46,12,24,.5,0,7); c.fill();
  c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(-86,-32,15,12,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-98,-36,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.arc(-70,-46,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }

/* Tom, le chauffeur routier : (x, yBas) = les pieds ; s = l'échelle (1 ≈ 340 px de haut) ; flip = tourné vers la gauche.
   Polo bleu, jean, casquette rouge, barbe courte. La main droite (côté « montre ») est loin du visage : (104, −196). */
function chauffeurMx12(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#a0673b', POLO='#1971c2';
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[104,-196+6*Math.sin(T*2)];
  c.strokeStyle=POLO; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=POLO; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(-14,-252); c.lineTo(0,-230); c.lineTo(14,-252); c.closePath(); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(-44,-112,88,10); c.fillStyle='#fab005'; c.fillRect(-7,-113,14,12);
  c.fillStyle='#ffffff'; c.beginPath(); c.roundRect(14,-226,20,16,3); c.fill();
  /* la tête : barbe courte, casquette rouge à visière */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-33,-282); c.quadraticCurveTo(-28,-250,0,-250); c.quadraticCurveTo(28,-250,33,-282); c.quadraticCurveTo(20,-264,0,-264); c.quadraticCurveTo(-20,-264,-33,-282); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-300,36,Math.PI,2*Math.PI); c.closePath(); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(4,-306,58,10,5); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Une cagette de fruits : (x, yBas) ; w × h ; coul = les fruits qui dépassent */
function cageotMx12(c,x,yBas,w,h,coul='#ff922b',{lueur=0}={}){
  if(lueur>0) haloMx12(c,x,yBas-h*.7,w*.7,h*.9,.55*lueur,yBas+10);
  c.fillStyle=coul; for(let i=0;i<4;i++){ c.beginPath(); c.arc(x-w*.33+i*w*.22,yBas-h*.95,w*.13,0,7); c.fill(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w/2,yBas-h*.5); c.lineTo(x+w/2,yBas-h*.5); c.stroke(); }

/* Un sac de riz blanc à bande bleue : (x, yBas) ; w × h */
function sacRizMx12(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx12(c,x,yBas-h*.5,w*.72,h*.66,.55*lueur,yBas+10);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w*.42,yBas-h); c.lineTo(x+w*.42,yBas-h); c.quadraticCurveTo(x+w*.56,yBas-h*.4,x+w*.46,yBas); c.lineTo(x-w*.46,yBas); c.quadraticCurveTo(x-w*.56,yBas-h*.4,x-w*.42,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.fillRect(x-w*.48,yBas-h*.52,w*.96,h*.16);
  c.strokeStyle='#868e96'; c.lineWidth=3; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(x-w*.36+k*w*.24,yBas-h); c.lineTo(x-w*.3+k*w*.24,yBas-h-8); c.stroke(); } }

/* Le gros camion de Tom : (x, yBas) = le sol au milieu ; s = l'échelle (1 ≈ 420 px de long) ; la cabine à droite ;
   le plateau porte des cagettes de fruits et des sacs de riz ; lf / lr = les halos des fruits et du riz */
function camionMx12(c,x,yBas,s=1,{lueur=0,lf=0,lr=0,charge=true,hx=1}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0) haloMx12(c,0,-110,250*hx,115,.5*lueur,10);
  c.fillStyle='#495057'; c.fillRect(-210,-66,330,18);
  if(charge) for(let i=0;i<3;i++) cageotMx12(c,-180+i*62,-66,58,46,['#ff922b','#ffd43b','#e03131'][i],{lueur:lf});
  if(charge) for(let i=0;i<2;i++) cageotMx12(c,-149+i*62,-112,58,46,['#e03131','#ff922b'][i],{lueur:lf});
  if(charge){ for(let i=0;i<2;i++) sacRizMx12(c,10+i*62,-66,58,64,{lueur:lr});
  sacRizMx12(c,41,-130,58,60,{lueur:lr}); }
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=4; c.beginPath(); c.moveTo(126,-48); c.lineTo(126,-190); c.lineTo(190,-190); c.lineTo(214,-120); c.lineTo(214,-48); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(140,-178); c.lineTo(182,-178); c.lineTo(200,-124); c.lineTo(140,-124); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(202,-80,12,12,3); c.fill();
  c.fillStyle='#212529'; c.fillRect(120,-58,10,10);
  for(const dx of [-160,-90,170]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(dx,-28,28,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(dx,-28,12,0,7); c.fill(); }
  c.restore(); }

/* Un letchi : (x, y) = le centre ; r = le rayon ; la peau rouge à picots, la queue */
function letchiMx12(c,x,y,r,{lueur=0}={}){
  if(lueur>0) haloMx12(c,x,y,r*1.8,r*1.6,.55*lueur,y+r+8);
  c.strokeStyle='#5c940d'; c.lineWidth=Math.max(2,r*.12); c.beginPath(); c.moveTo(x,y-r); c.quadraticCurveTo(x+r*.2,y-r*1.4,x+r*.5,y-r*1.5); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=Math.max(2,r*.08); c.beginPath(); c.ellipse(x,y,r,r*1.05,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#a61e1e'; for(let i=0;i<12;i++){ const a=i*.9, d=r*(.25+.6*((i*37)%10)/10); c.beginPath(); c.arc(x+d*Math.cos(a),y+d*Math.sin(a),r*.09,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-r*.35,y-r*.4,r*.22,r*.14,-.6,0,7); c.fill(); }

/* Une banane couchée : (x, y) = le centre ; w = la longueur */
function bananeMx12(c,x,y,w,{lueur=0}={}){
  if(lueur>0) haloMx12(c,x,y,w*.62,w*.32,.55*lueur,y+w*.16+8);
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath();
  c.moveTo(x-w/2,y-w*.06); c.quadraticCurveTo(x,y+w*.32,x+w/2,y-w*.1); c.quadraticCurveTo(x,y+w*.12,x-w/2,y-w*.06); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(x-w/2,y-w*.06,w*.025,0,7); c.fill(); c.beginPath(); c.roundRect(x+w/2-4,y-w*.14,w*.06,w*.05,2); c.fill(); }

/* Une gomme rose et bleue : (x, yBas) ; w */
function gommeMx12(c,x,yBas,w,{lueur=0}={}){ const h=w*.42;
  if(lueur>0) haloMx12(c,x,yBas-h/2,w*.75,h*.9,.55*lueur,yBas+8);
  c.fillStyle='#faa2c1'; c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w*.55,h,[6,0,0,6]); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(x+w*.05,yBas-h,w*.45,h,[0,6,6,0]); c.fill(); c.stroke(); }

/* Une brique de lait : (x, yBas) ; w × h */
function briqueLaitMx12(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx12(c,x,yBas-h/2,w*.9,h*.66,.55*lueur,yBas+10);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.rect(x-w/2,yBas-h*.82,w,h*.82); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w/2,yBas-h*.82); c.lineTo(x,yBas-h); c.lineTo(x+w/2,yBas-h*.82); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.fillRect(x-w/2+3,yBas-h*.5,w-6,h*.28);
  c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(x,yBas-h*.36,w*.22,h*.07,0,0,7); c.fill(); }

/* Un cartable rouge : (x, yBas) ; w × h */
function cartableMx12(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx12(c,x,yBas-h/2,w*.72,h*.72,.55*lueur,yBas+10);
  c.strokeStyle='#5c3d1e'; c.lineWidth=7; c.beginPath(); c.arc(x,yBas-h,w*.2,Math.PI,2*Math.PI); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h*.45,[12,12,4,4]); c.fill(); c.stroke();
  c.fillStyle='#fab005'; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(x+sx*w*.22-6,yBas-h*.62,12,18,3); c.fill(); } }

/* Une petite voiture de profil : (x, yBas) = le sol entre les roues ; w = la longueur ; coul */
function voitureMx12(c,x,yBas,w,coul='#4dabf7',fonce='#1864ab'){ const h=w*.36, r=w*.11;
  c.fillStyle=coul; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-r-h*.55,w,h*.55,12); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w*.3,yBas-r-h*.55); c.lineTo(x-w*.18,yBas-r-h); c.lineTo(x+w*.16,yBas-r-h); c.lineTo(x+w*.3,yBas-r-h*.55); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e7f5ff'; c.beginPath(); c.moveTo(x-w*.25,yBas-r-h*.6); c.lineTo(x-w*.16,yBas-r-h*.93); c.lineTo(x-w*.02,yBas-r-h*.93); c.lineTo(x-w*.02,yBas-r-h*.6); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(x+w*.03,yBas-r-h*.6); c.lineTo(x+w*.03,yBas-r-h*.93); c.lineTo(x+w*.14,yBas-r-h*.93); c.lineTo(x+w*.24,yBas-r-h*.6); c.closePath(); c.fill();
  for(const dx of [-w*.3,w*.3]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x+dx,yBas-r,r,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+dx,yBas-r,r*.45,0,7); c.fill(); } }

/* Une balance électronique : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balanceMx12(c,x,yBas,s=1,{txt=''}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Le cahier de l'élève : une page lignée, (x, y) = le centre */
function cahierMx12(c,x,y,w,h){ c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let yy=y-h/2+34;yy<y+h/2;yy+=34){ c.beginPath(); c.moveTo(x-w/2+8,yy); c.lineTo(x+w/2-8,yy); c.stroke(); }
  c.strokeStyle='rgba(250,82,82,.6)'; c.beginPath(); c.moveTo(x-w/2+30,y-h/2+4); c.lineTo(x-w/2+30,y+h/2-4); c.stroke(); }

function filmMx12(outils,cfg){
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

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx12():null;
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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx12(g2); cfg.garde.dessiner(g2,T,S); } }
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

FILMS['masse-choisir-unite']=function(outils){
  const NB='\u00a0';
  const DUR={"00-garde":11.04,"01-situation":8.11,"02-gramme":7.535,"03-kilo":6.59,"04-tonne":6.1,"05-question":13.365,"05b-reponse":5.135,"06-piege":11.37,
    "07-question":15.82,"07b-reponse":8.265,"08-defi":13.525,"08b-correction":10.55,"09-finale":8.54,"10-abonne":6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, tn=n=>`${n}${NB}t`;

  return filmMx12(outils,{ DUR, titre:'Choisir la bonne unité', ceinture:1,
    mini:'Un letchi, un camion&nbsp;:<br>quelle unité&nbsp;?', tMini:S=>S.A['04-tonne']+5.6,
    /* la garde : « Un letchi, un sac de riz, un camion : en grammes, en kilogrammes, ou en tonnes ? » */
    garde:{ t0:S=>S.K('00-garde',8)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      if(T>=k(9)-.2) letchiMx12(g,90,262,26);
      if(T>=k(11)-.2) sacRizMx12(g,225,290,70,80);
      if(T>=k(15)-.2) camionMx12(g,415,290,.55);
      ligneMx12(g,[['grammes',k(17),VERT_MX12],[', kilogrammes',k(19),BLEU_MX12]],280,55,30,T);
      ligneMx12(g,[['ou tonnes\u00a0?',k(22),ORANGE_MX12]],280,105,30,T); } },
    questions:[
      { bonne:1, iMets:16, choix:[['le gramme',7,8],['la tonne',10,11],['le kilogramme',13,14]],
        phrase:S=>[S.ph('05-question',[1,2,3,4,5,6],'Avec quelle unité pèse\u2011t\u2011on un camion\u00a0?')],
        reponse:S=>[S.ph('05b-reponse',[2,3,4,5,6],'Un camion est très\u00a0lourd\u00a0:'),S.ph('05b-reponse',[7,8,9,10,11],'on le pèse en tonnes.')] },
      { bonne:0, iMets:21, choix:[[gr(20),12,13],[kg(20),15,16],[tn(1),18,19]],
        phrase:S=>[S.ph('07-question',[1,2,3,4,5,6,7],`Un élève dit\u00a0: ma gomme pèse ${kg(1)}.`),S.ph('07-question',[9,10,11],"Qu'aurait-il dû dire\u00a0?")],
        reponse:S=>[S.ph('07b-reponse',[2,3,4,5],'Une gomme est légère\u00a0:'),S.ph('07b-reponse',[6,7],`environ ${gr(20)}.`),S.ph('07b-reponse',[9,11,12,13,14,15],`${kg(1)}, c'est une brique de lait\u00a0!`)] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : g pour les légers, kg pour ce qu'on porte, t pour les très lourds */
        const k=i=>K('09-finale',i); rueMx12(c,T,{deco:false});
        ligneMx12(c,[['le gramme',k(6),VERT_MX12],['\u00a0: les objets légers',k(10)]],600,200,46,T);
        ligneMx12(c,[['le kilogramme',k(12),BLEU_MX12],["\u00a0: ce qu'on porte",k(16)]],600,300,46,T);
        ligneMx12(c,[['la tonne',k(18),ORANGE_MX12],['\u00a0: les très lourds',k(22)]],600,400,46,T);
        if(T>=k(6)){ const yP=balanceMx12(c,120,690,.9); letchiMx12(c,120,yP-24,22); }
        if(T>=k(12)) sacRizMx12(c,400,690,60,64);
        if(T>=k(18)) camionMx12(c,870,690,1.3);
        return; }

      if(T>=S.co){ /* correction : la banane 150 g, Tom 80 kg, le camion chargé 20 t */
        rueMx12(c,T,{deco:false}); bandeauMx12(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('08b-correction',i);
        const yP=balanceMx12(c,150,690,.7,{txt:T>=k(3)?gr(150):''}); bananeMx12(c,150,yP-14,70,{lueur:T>=k(2)&&T<k(6)?1:0});
        camionMx12(c,610,690,1.6,{lueur:T>=k(10)?1:0,hx:.8});
        if(T>=k(3)) etiquetteME(c,gr(150),150,520,44,{z:zoom(T,k(3),.45),coul:VERT_MX12,lueur:1});
        if(T>=k(7)) etiquetteME(c,kg(80),1045,420,44,{z:zoom(T,k(7),.45),coul:BLEU_MX12,lueur:1});
        if(T>=k(12)) etiquetteME(c,tn(20),440,364,44,{z:zoom(T,k(12),.45),coul:ORANGE_MX12,lueur:1});
        chauffeurMx12(c,1095,700,.65,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : une banane 150…, Tom 80…, le camion chargé 20… ; quelle unité ? (aucune réponse) */
        rueMx12(c,T,{deco:false}); bandeauMx12(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('08-defi',i);
        const yP=balanceMx12(c,150,690,.7); if(T>=k(7)-.2) bananeMx12(c,150,yP-14,70);
        ligneMx12(c,[['Trouve ',k(4)],["l'unité\u00a0!",k(5)]],528,300,44,T);
        if(T>=k(15)-.2) camionMx12(c,610,690,1.6);
        if(T>=k(9)) etiquetteME(c,'150…\u00a0?',150,520,44,{z:zoom(T,k(9),.45),coul:FONCE_MX12});
        if(T>=k(13)) etiquetteME(c,'80…\u00a0?',1045,420,44,{z:zoom(T,k(13),.45),coul:FONCE_MX12});
        if(T>=k(18)) etiquetteME(c,'20…\u00a0?',440,384,44,{z:zoom(T,k(18),.45),coul:FONCE_MX12});
        pauseDefiMx12(c,T,S.pz,S.co-.2,170);
        chauffeurMx12(c,1095,700,.65,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : « ma gomme pèse 1 kg » ; la réponse : environ 20 g ; 1 kg, c'est une brique de lait */
        rueMx12(c,T,{deco:false}); const enR=T>=S.r2, q=i=>K('07-question',i), r=i=>K('07b-reponse',i);
        chauffeurMx12(c,10,700,1.1,{T});
        const yP=balanceMx12(c,240,690,.6,{txt:enR&&T>=r(7)?gr(20):''});
        if(enR||T>=q(5)-.2) gommeMx12(c,240,yP,36,{lueur:enR&&T>=r(3)&&T<r(7)?1:0});
        if(!enR){
          ligneMx12(c,[['ma gomme\u00a0: ',q(5)],[kg(1),q(7),ORANGE_MX12]],270,200,48,T);
          if(T>=q(11)) rondNombreE(c,'?',270,320,54,{z:zoom(T,q(11),.5),coul:ORANGE_MX12}); }
        else {
          if(T>=r(5)) etiquetteME(c,'légère',270,115,46,{z:zoom(T,r(5),.45),coul:ORANGE_MX12});
          ligneMx12(c,[['environ ',r(6)],[gr(20),r(7),VERT_MX12]],270,225,54,T);
          if(T>=r(9)) etiquetteME(c,kg(1),410,560,40,{z:zoom(T,r(9),.45),coul:BLEU_MX12});
          if(T>=r(13)-.2) briqueLaitMx12(c,410,690,46,84,{lueur:T>=r(13)?1:0}); }
        return; }

      if(T>=A['06-piege']){ /* le piège : « mon cartable pèse 3 t » : trois voitures ! Il fallait 3 kg */
        rueMx12(c,T,{deco:false}); const k=i=>K('06-piege',i);
        chauffeurMx12(c,20,700,.75,{T});
        if(T>=k(0)) etiquetteME(c,'Attention\u00a0!',620,60,46,{z:zoom(T,k(0),.45),coul:'#e03131'});
        if(T>=k(3)-.2) cahierMx12(c,620,190,560,140);
        ligneMx12(c,[['mon cartable\u00a0: ',k(5),'#1864ab'],[tn(3),k(7),ORANGE_MX12]],625,192,50,T,'#1864ab');
        if(T>=k(14)){ const u=lisseMx12((T-k(14))/.4); c.font='800 50px "Segoe UI"'; const wa=c.measureText('mon cartable\u00a0: ').width, wb=c.measureText(tn(3)).width, x0=625-(wa+wb)/2+wa-8;
          c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(x0,216); c.lineTo(x0+(wb+16)*u,168); c.stroke(); }
        if(T>=k(17)) etiquetteME(c,'il fallait '+kg(3),620,325,50,{z:zoom(T,k(17),.45),coul:VERT_MX12,lueur:1});
        if(T>=k(5)-.2) cartableMx12(c,190,690,60,52,{lueur:T>=k(17)?1:0});
        if(T>=k(11)) etiquetteME(c,'= trois voitures\u00a0!',720,500,40,{z:zoom(T,k(11),.45),coul:ORANGE_MX12});
        [[420,'#4dabf7','#1864ab'],[690,'#ff922b','#d9480f'],[960,'#69db7c','#2b8a3e']].forEach(([x,co,fo],i)=>{ if(T>=k(12)+.15*i) voitureMx12(c,x,690,250,co,fo); });
        return; }

      if(T>=S.r1){ /* réponse 1 : un camion est très lourd : en tonnes */
        rueMx12(c,T,{deco:false}); const r=i=>K('05b-reponse',i);
        camionMx12(c,270,690,1.2,{lueur:T>=r(3)&&T<r(7)?1:0,charge:false,hx:.8});
        chauffeurMx12(c,-45,700,.6,{T});
        if(T>=r(5)) etiquetteME(c,'très lourd',280,300,44,{z:zoom(T,r(5),.45),coul:ORANGE_MX12});
        if(T>=r(11)) rondNombreE(c,'t',280,170,56,{z:zoom(T,r(11),.5),coul:'#ffffff',fond:ORANGE_MX12});
        return; }

      if(T>=S.q1){ /* question 1 : un camion : quelle unité ? */
        rueMx12(c,T,{deco:false}); const q=i=>K('05-question',i);
        chauffeurMx12(c,-45,700,.6,{T});
        if(T>=q(6)-.2) camionMx12(c,270,690,1.2,{charge:false});
        if(T>=q(3)) rondNombreE(c,'?',280,250,56,{z:zoom(T,q(3),.5),coul:ORANGE_MX12});
        return; }

      if(T>=A['04-tonne']){ /* un objet très lourd : le camion de Tom, en tonnes : 12 t */
        rueMx12(c,T,{deco:false}); const k=i=>K('04-tonne',i);
        chauffeurMx12(c,-30,700,.8,{T});
        if(T>=k(3)) ecrire(c,'un objet très lourd',640,60,54*zoom(T,k(3),.4),'#495057');
        ligneMx12(c,[['la tonne',k(13),ORANGE_MX12],['\u00a0:\u00a0t',k(13)+.45,ROSE_MX12]],640,150,66,T);
        if(T>=k(7)-.2) camionMx12(c,680,690,2,{lueur:T>=k(7)&&T<k(10)?1:0,charge:false,hx:.9});
        if(T>=k(14)) etiquetteME(c,tn(12),650,290,60,{z:zoom(T,k(14),.45),coul:ORANGE_MX12,lueur:1});
        return; }

      if(T>=A['03-kilo']){ /* un objet qu'on porte : le sac de riz, en kilogrammes : 5 kg */
        rueMx12(c,T,{deco:false}); const k=i=>K('03-kilo',i);
        chauffeurMx12(c,20,700,1.2,{T});
        if(T>=k(4)) ecrire(c,"un objet qu'on porte",640,60,54*zoom(T,k(4),.4),'#495057');
        ligneMx12(c,[['le kilogramme',k(13),BLEU_MX12],['\u00a0:\u00a0kg',k(13)+.45,ROSE_MX12]],640,150,66,T);
        if(T>=k(7)-.2) sacRizMx12(c,560,690,80,85,{lueur:T>=k(7)&&T<k(10)?1:0});
        if(T>=k(14)) etiquetteME(c,kg(5),560,505,60,{z:zoom(T,k(14),.45),coul:BLEU_MX12,lueur:1});
        return; }

      if(T>=A['02-gramme']){ /* un objet léger : le letchi, en grammes : environ 20 g */
        rueMx12(c,T,{deco:false}); const k=i=>K('02-gramme',i);
        chauffeurMx12(c,20,700,1.2,{T});
        if(T>=k(3)) ecrire(c,'un objet léger',640,60,54*zoom(T,k(3),.4),'#495057');
        ligneMx12(c,[['le gramme',k(10),VERT_MX12],['\u00a0:\u00a0g',k(10)+.45,ROSE_MX12]],640,150,66,T);
        const yP=balanceMx12(c,560,690,.9,{txt:T>=k(15)?gr(20):''});
        if(T>=k(6)-.2) letchiMx12(c,560,yP-24,22,{lueur:T>=k(6)&&T<k(9)?1:0});
        ligneMx12(c,[['environ ',k(14)],[gr(20),k(15),VERT_MX12]],560,420,56,T);
        return; }

      /* la rue : le magasin de fruits (le merle sur l'auvent), le camion de Tom chargé de fruits et de riz ; le chien couché sur le trottoir */
      const k=i=>K('01-situation',i);
      rueMx12(c,T,{lueurMag:T>=k(16)?1:0});
      ligneMx12(c,[['Tom',k(1),ROSE_MX12],['\u00a0: chauffeur routier',k(4),BLEU_MX12]],720,60,54,T);
      chienMx12(c,895,640,.75,T);
      camionMx12(c,345,690,1.45,{lueur:T>=k(8)&&T<k(10)?1:0,lf:T>=k(11)&&T<k(13)?1:0,lr:T>=k(14)&&T<k(16)?1:0,hx:.85});
      chauffeurMx12(c,-45,700,.6,{T});
    } });
};
