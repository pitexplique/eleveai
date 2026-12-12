/* ============================================================
   Les dessins de NOËL de Ti Margo (12/12/2026), communs au short et à la paysage « Une bougie en allume une autre ».
   Coordonnées de l'ardoise : 1056 × 720 (la paysage déborde de -120 à 1176 en x). Tout se calcule à partir de T.
   Suffixe N : aucun nom pris ailleurs.
   ============================================================ */

/* Un nombre pseudo-aléatoire fixe, tiré d'un entier (même image à chaque rendu) */
const hasardN=(i)=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };

/* Le ciel de nuit : dégradé bleu nuit, étoiles qui scintillent doucement, lune ; lueur (0 → 1) = la ville qui se rallume */
function cielNoelN(c,T,{lueur=0,lune=1}={}){
  const g=c.createLinearGradient(0,-10,0,620); g.addColorStop(0,'#070d24'); g.addColorStop(.6,'#13234d'); g.addColorStop(1,`rgb(${30+60*lueur},${40+30*lueur},${80-10*lueur})`);
  c.fillStyle=g; c.fillRect(-130,-20,1320,760);
  for(let i=0;i<70;i++){ const x=-110+hasardN(i)*1290, y=hasardN(i+500)*380, a=.35+.45*(.5+.5*Math.sin(T*(1.3+hasardN(i+900)*2)+i));
    c.fillStyle=`rgba(255,250,220,${a})`; c.beginPath(); c.arc(x,y,1.4+hasardN(i+77)*2.2,0,7); c.fill(); }
  if(lune>0){ c.fillStyle=`rgba(255,244,200,${.12*lune})`; c.beginPath(); c.arc(930,110,90,0,7); c.fill();
    c.fillStyle=`rgba(255,246,214,${lune})`; c.beginPath(); c.arc(930,110,52,0,7); c.fill();
    c.fillStyle='#0b1531'; c.beginPath(); c.arc(952,96,46,0,7); c.fill(); } }

/* La neige qui tombe : n flocons, lents, qui dérivent */
function neigeN(c,T,{n=90,vit=1,alpha=.9}={}){
  for(let i=0;i<n;i++){ const v=(22+hasardN(i+40)*30)*vit, r=1.8+hasardN(i+60)*3.4;
    const y=((hasardN(i+20)*780+T*v)%780)-30, x=-120+((hasardN(i)*1300+Math.sin(T*.6+i)*18+1300)%1300);
    c.fillStyle=`rgba(255,255,255,${alpha*(.55+.45*hasardN(i+80))})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }

/* Une flamme de bougie : (x, y) = la base de la flamme, h = sa hauteur ; elle tremble avec T */
function flammeN(c,x,y,h,T,graine=0,{halo=1}={}){ if(h<=0) return;
  const b=Math.sin(T*9+graine)*.08+Math.sin(T*5.3+graine*2)*.06, k=1+Math.sin(T*7+graine)*.06;
  if(halo>0){ const R=h*3.2*halo, g=c.createRadialGradient(x,y-h*.45,0,x,y-h*.45,R);
    g.addColorStop(0,'rgba(255,214,120,.55)'); g.addColorStop(.45,'rgba(255,170,60,.18)'); g.addColorStop(1,'rgba(255,150,40,0)');
    c.fillStyle=g; c.beginPath(); c.arc(x,y-h*.45,R,0,7); c.fill(); }
  const H=h*k, w=h*.32;
  c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(x,y+w*.25); c.bezierCurveTo(x-w*1.1,y-H*.2,x-w*.2+b*h,y-H*.75,x+b*h,y-H);
  c.bezierCurveTo(x+w*.4+b*h,y-H*.7,x+w*1.1,y-H*.2,x,y+w*.25); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(x,y+w*.1); c.bezierCurveTo(x-w*.6,y-H*.15,x+b*h*.6,y-H*.55,x+b*h*.7,y-H*.72);
  c.bezierCurveTo(x+w*.4,y-H*.45,x+w*.6,y-H*.12,x,y+w*.1); c.fill();
  c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x,y-H*.18,w*.18,H*.14,0,0,7); c.fill(); }

/* Une bougie : (x, yBas) = le pied, h = la hauteur de la cire ; allumee (0 → 1) fait grandir la flamme */
function bougieN(c,x,yBas,h,T,{allumee=1,graine=0,coul='#fff4e0'}={}){ const w=h*.3;
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,yBas,w*1.25,w*.35,0,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,w*.18); c.fill();
  c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(x+w*.15,yBas-h,w*.35,h);
  c.fillStyle=coul; c.beginPath(); c.ellipse(x-w*.18,yBas-h+w*.5,w*.14,w*.45,0,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=Math.max(2,h*.025); c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x,yBas-h-h*.1); c.stroke();
  if(allumee>0) flammeN(c,x,yBas-h-h*.08,h*.42*Math.min(1,allumee),T,graine); }

/* LE VILLAGE : 12 maisons, 64 fenêtres. electrique (0 → 1) : lumière jaune ; bougies : combien de fenêtres ont une bougie.
   Les fenêtres à bougie s'allument dans l'ordre de leur distance à la maison de Mamie Rose (la n° 5) : la lumière se propage. */
const MAISONS_N=[ /* [x, largeur, hauteur du mur, couleur, colonnes, rangées] */
  [-110,150,190,'#7b4a3a',2,2],[50,130,240,'#3e5c76',2,3],[190,170,170,'#8c5f3f',3,2],[370,140,260,'#5a4a78',2,3],
  [520,190,200,'#6b4f3a',3,2],[720,150,230,'#2f5d50',2,3],[880,170,180,'#7a3e48',3,2],[1060,120,250,'#4b5d7a',2,3],
  [-60,120,110,'#5c4033',2,1],[300,150,120,'#4a5568',3,1],[640,140,110,'#6d4c41',2,1],[980,160,120,'#55606e',3,1]];
const FENETRES_N=(()=>{ const L=[]; MAISONS_N.forEach(([x,w,h,,nc,nr],m)=>{ const sol=m<8?520:640, pw=w/(nc+1), ph=h/(nr+1);
  for(let j=0;j<nr;j++) for(let i=0;i<nc;i++) L.push({m,x:x+pw*(i+1)-16,y:sol-h+ph*(j+1)-22,w:32,h:44}); }); return L; })();
const ORDRE_N=(()=>{ const s=FENETRES_N.find(f=>f.m===4); return FENETRES_N.map((f,i)=>[i,Math.hypot(f.x-s.x,(f.y-s.y)*1.4)+hasardN(i)*30]).sort((a,b)=>a[1]-b[1]).map(([i])=>i); })();
function villageN(c,T,{electrique=0,bougies=0,neige=1}={}){
  const rang=new Map(ORDRE_N.map((i,k)=>[i,k]));
  const dessinerMaison=(m)=>{ const [x,w,h,coul]=MAISONS_N[m], sol=m<8?520:640;
    c.fillStyle=coul; c.fillRect(x,sol-h,w,h); c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x,sol-h,w,h);
    /* le toit et sa neige */
    c.fillStyle='#3b2a2a'; c.beginPath(); c.moveTo(x-14,sol-h); c.lineTo(x+w/2,sol-h-w*.42); c.lineTo(x+w+14,sol-h); c.closePath(); c.fill();
    c.fillStyle='#e9f1ff'; c.beginPath(); c.moveTo(x-18,sol-h+4); c.lineTo(x+w/2,sol-h-w*.42-6); c.lineTo(x+w+18,sol-h+4); c.lineTo(x+w+6,sol-h-6); c.lineTo(x+w/2,sol-h-w*.42+12); c.lineTo(x-6,sol-h-6); c.closePath(); c.fill();
    FENETRES_N.forEach((f,i)=>{ if(f.m!==m) return; const k=rang.get(i), b=k<bougies;
      c.fillStyle='#0d1530'; c.fillRect(f.x,f.y,f.w,f.h);
      if(electrique>0){ c.fillStyle=`rgba(255,209,102,${electrique})`; c.fillRect(f.x,f.y,f.w,f.h); }
      if(b){ const g=c.createRadialGradient(f.x+f.w/2,f.y+f.h*.6,0,f.x+f.w/2,f.y+f.h*.6,f.w*.9); g.addColorStop(0,'rgba(255,190,90,.95)'); g.addColorStop(1,'rgba(255,140,40,.15)');
        c.fillStyle=g; c.fillRect(f.x,f.y,f.w,f.h); bougieN(c,f.x+f.w/2,f.y+f.h-4,16,T,{graine:i}); }
      c.strokeStyle='#e9ecef'; c.lineWidth=3; c.strokeRect(f.x,f.y,f.w,f.h); c.beginPath(); c.moveTo(f.x+f.w/2,f.y); c.lineTo(f.x+f.w/2,f.y+f.h); c.moveTo(f.x,f.y+f.h/2); c.lineTo(f.x+f.w,f.y+f.h/2); c.stroke(); }); };
  for(let m=0;m<8;m++) dessinerMaison(m);
  c.fillStyle='#dfe9f7'; c.beginPath(); c.moveTo(-130,520); for(let x=-130;x<=1180;x+=40) c.lineTo(x,516+Math.sin(x*.03)*6); c.lineTo(1180,760); c.lineTo(-130,760); c.fill();
  for(let m=8;m<12;m++) dessinerMaison(m);
  c.fillStyle='#eef4fc'; c.beginPath(); c.moveTo(-130,640); for(let x=-130;x<=1180;x+=40) c.lineTo(x,636+Math.sin(x*.05+1)*7); c.lineTo(1180,760); c.lineTo(-130,760); c.fill();
  if(neige) neigeN(c,T); }

/* Le compteur, en haut : un cartouche clair */
function cartoucheN(c,texte,x,y,taille=58,{z=1,coul='#212529',fond='#fff9db'}={}){ if(z<=0) return; etiquetteME(c,texte,x,y,taille*Math.min(1.08,z),{fond,coul,bord:'#e8b04b'}); }

/* INÈS, l'électricienne : casque jaune à lampe, gilet orange à bandes, pantalon bleu foncé, une pince ; (x, yBas) = les pieds */
function inesN(c,x,yBas,s,T,{parle=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#9a6a44';
  c.fillStyle='#1c2e4a'; c.beginPath(); c.roundRect(-38,-210,34,190,8); c.roundRect(4,-210,34,190,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-34,44,34,8); c.roundRect(2,-34,44,34,8); c.fill();
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(-56,-420,112,230,24); c.fill();
  c.fillStyle='#e9ecef'; c.fillRect(-56,-300,112,14); c.fillRect(-56,-250,112,14); c.fillRect(-20,-420,12,120); c.fillRect(8,-420,12,120);
  c.strokeStyle='#f76707'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-395); c.lineTo(-80,-270); c.moveTo(46,-395); c.lineTo(88,-300+Math.sin(T*2)*6); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-266,16,0,7); c.arc(88,-296+Math.sin(T*2)*6,16,0,7); c.fill();
  c.fillStyle='#868e96'; c.save(); c.translate(92,-290+Math.sin(T*2)*6); c.rotate(.5); c.fillRect(-5,-46,10,50); c.fillRect(-14,-60,10,22); c.fillRect(4,-60,10,22); c.restore();
  c.fillStyle=PEAU; c.fillRect(-12,-454,24,36); c.beginPath(); c.arc(0,-486,40,0,7); c.fill();
  c.fillStyle='#1b1b1b'; c.beginPath(); c.ellipse(-34,-470,13,26,.25,0,7); c.ellipse(34,-470,13,26,-.25,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(0,-500,46,Math.PI,0); c.fill(); c.fillRect(-56,-504,112,12);
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(0,-528,10,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-484,5,0,7); c.arc(14,-484,5,0,7); c.fill();
  c.strokeStyle='#5c2b12'; c.lineWidth=4; c.beginPath(); if(parle>0){ c.ellipse(0,-464,9,5+4*Math.abs(Math.sin(T*14)),0,0,7); } else c.arc(0,-468,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

/* Le poteau électrique, la ligne tombée dans la neige ; repare (0 → 1) la remonte */
function poteauN(c,x,T,{repare=0,etincelle=0}={}){ c.fillStyle='#5c3d2e'; c.fillRect(x-12,150,24,380); c.fillRect(x-70,170,140,14);
  c.fillStyle='#adb5bd'; for(const dx of [-58,58]){ c.beginPath(); c.arc(x+dx,166,8,0,7); c.fill(); }
  const yb=520-360*repare;
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-130,190); c.quadraticCurveTo(x-140,215,x-58,166); c.stroke();
  c.beginPath(); c.moveTo(x+58,166); c.quadraticCurveTo(x+150,yb,x+260,yb+(repare>0?0:12)); c.stroke();
  if(etincelle>0&&repare<1) for(let i=0;i<6;i++){ const a=i+T*7; c.strokeStyle=`rgba(255,224,102,${etincelle*(.5+.5*Math.sin(T*20+i))})`; c.lineWidth=3;
    c.beginPath(); c.moveTo(x+260,yb+10); c.lineTo(x+260+Math.cos(a)*22,yb+10+Math.sin(a)*22); c.stroke(); } }

/* Une horloge ronde qui marque minuit, avec « minuit » dessous */
function horlogeN(c,x,y,r,{z=1,mot='minuit'}={}){ if(z<=0) return; r*=Math.min(1.1,z);
  c.fillStyle='#fff9db'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=r*.09; c.stroke();
  c.fillStyle='#495057'; for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.arc(x+Math.sin(a)*r*.8,y-Math.cos(a)*r*.8,r*.06,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineCap='round'; c.lineWidth=r*.1; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-r*.5); c.stroke(); c.lineWidth=r*.06; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-r*.72); c.stroke();
  if(mot) ecrire(c,mot,x,y+r+34,r*.55,'#fff9db'); }

/* La fenêtre de MAMIE ROSE, vue de près : cadre, givre, la pièce, Mamie Rose (chignon blanc, lunettes rondes, châle violet).
   lumiere (0 → 1) : la bougie l'éclaire ; sourire (0 → 1) ; bougies : 0, 1 (celle de Rose) ou 2 (+ celle de Ti Margo, sur le rebord) ; allumeeRose (0 → 1) */
function fenetreRoseN(c,x,y,w,h,T,{lumiere=0,sourire=0,bougies=0,rapproche=1,allumeeRose=1}={}){
  c.save();
  c.fillStyle='#4a3428'; c.fillRect(x-60,y-50,w+120,h+100);
  c.beginPath(); c.rect(x,y,w,h); c.clip();
  c.fillStyle='#0c1228'; c.fillRect(x,y,w,h);
  if(lumiere>0){ const g=c.createRadialGradient(x+w*.55,y+h*.7,10,x+w*.55,y+h*.7,w*.9); g.addColorStop(0,`rgba(255,190,100,${.85*lumiere})`); g.addColorStop(1,`rgba(120,60,20,${.25*lumiere})`); c.fillStyle=g; c.fillRect(x,y,w,h); }
  /* Mamie Rose */
  const cx=x+w*.42, cy=y+h*.5, PEAU=lumiere>0?'#f3c9a0':'#6c7a99', CH=lumiere>0?'#f1f3f5':'#9aa5bf', CHALE=lumiere>0?'#9c36b5':'#463a63';
  c.fillStyle=CHALE; c.beginPath(); c.ellipse(cx,cy+h*.42,w*.3,h*.3,0,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(cx,cy,h*.17,0,7); c.fill();
  c.fillStyle=CH; c.beginPath(); c.arc(cx,cy-h*.08,h*.17,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(cx,cy-h*.25,h*.075,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(cx-h*.065,cy,h*.045,0,7); c.arc(cx+h*.065,cy,h*.045,0,7); c.stroke(); c.beginPath(); c.moveTo(cx-h*.02,cy); c.lineTo(cx+h*.02,cy); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(cx-h*.065,cy,h*.014,0,7); c.arc(cx+h*.065,cy,h*.014,0,7); c.fill();
  c.strokeStyle='#7a2e3a'; c.lineWidth=3.5; c.beginPath();
  if(sourire>0) c.arc(cx,cy+h*.06,h*.05,.15*Math.PI,.85*Math.PI); else { c.moveTo(cx-h*.04,cy+h*.1); c.quadraticCurveTo(cx,cy+h*.08,cx+h*.04,cy+h*.1); } c.stroke();
  if(bougies>=1) bougieN(c,x+w*.62,y+h*.95,h*.22,T,{graine:3,allumee:allumeeRose});
  /* le givre aux coins */
  c.fillStyle='rgba(220,235,255,.35)'; for(const [gx,gy] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){ c.beginPath(); c.arc(gx,gy,w*.22,0,7); c.fill(); }
  c.restore();
  c.strokeStyle='#e9ecef'; c.lineWidth=10; c.strokeRect(x,y,w,h); c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h); c.stroke();
  c.fillStyle='#eef4fc'; c.beginPath(); c.roundRect(x-40,y+h+8,w+80,26,12); c.fill();
  if(bougies>=2) bougieN(c,x+w+46,y+h+8,h*.2*rapproche,T,{graine:7}); }

/* Une rangée de bougies (n allumées), centrée en cx ; une flèche « × 2 » au besoin */
function rangeeBougiesN(c,cx,yBas,n,T,{h=60,pas=48,max=16,z=1}={}){ if(z<=0) return; const k=Math.min(n,max), x0=cx-(k-1)*pas/2;
  for(let i=0;i<k;i++) bougieN(c,x0+i*pas,yBas,h*Math.min(1.08,z),T,{graine:i*3+n}); }
function flecheFoisDeuxN(c,x0,y,x1,{u=1,texte='× 2',coul='#ffd43b'}={}){ if(u<=0) return; u=Math.min(1,u); const xm=x0+(x1-x0)*u;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo((x0+xm)/2,y-50,xm,y); c.stroke();
  if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(x1+6,y+4); c.lineTo(x1-18,y-14); c.lineTo(x1-12,y+14); c.closePath(); c.fill();
    ecrire(c,texte,(x0+x1)/2,y-58,40,coul); } }

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneN(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }

/* Une phrase en belle écriture dorée (cursive), qui apparaît en fondu */
function cursiveN(c,texte,x,y,taille,u=1,coul='255,224,140'){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u);
  c.font=`italic 700 ${taille}px "Segoe Script","Segoe Print","Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  c.shadowColor='rgba(255,190,80,.8)'; c.shadowBlur=18; c.fillStyle=`rgb(${coul})`; c.fillText(texte,x,y); c.restore(); }

/* Un voile sombre (la panne) */
function voileN(c,a){ if(a<=0) return; c.fillStyle=`rgba(3,6,18,${a})`; c.fillRect(-130,-20,1320,760); }

/* Le décor 3D de la nuit autour de Ti Margo : parquet sombre, mur bleu nuit, fenêtre sur la lune, guirlande lumineuse, une bougie sur le bureau */
function poserNuitN(){
  const sol=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshBasicMaterial({color:0x4a3426})); sol.rotation.x=-Math.PI/2; sol.position.y=-.02; scene3d.add(sol);
  for(let i=-12;i<=12;i++){ const l=new THREE.Mesh(new THREE.PlaneGeometry(.04,60),new THREE.MeshBasicMaterial({color:0x3a281d})); l.rotation.x=-Math.PI/2; l.position.set(i*1.1,0,-10); scene3d.add(l); }
  const mur=new THREE.Mesh(new THREE.PlaneGeometry(80,30),new THREE.MeshBasicMaterial({color:0x1d2a52})); mur.position.set(0,15,-4.2); scene3d.add(mur);
  const plinthe=new THREE.Mesh(new THREE.PlaneGeometry(80,.35),new THREE.MeshBasicMaterial({color:0x2b1d14})); plinthe.position.set(0,.17,-4.18); scene3d.add(plinthe);
  const fen=new THREE.Group(); fen.position.set(-5.3,4.6,-4.15); scene3d.add(fen);
  piece(fen,new RoundedBoxGeometry(2.4,2.8,.1,3,.04),toon(0xe9ecef),[0,0,0],CONTOUR_FIN);
  const ciel=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.5),new THREE.MeshBasicMaterial({color:0x0b1531})); ciel.position.z=.06; fen.add(ciel);
  const lune=new THREE.Mesh(new THREE.CircleGeometry(.28,24),new THREE.MeshBasicMaterial({color:0xfff3c4})); lune.position.set(.45,.6,.07); fen.add(lune);
  piece(fen,new THREE.BoxGeometry(.08,2.5,.04),toon(0xe9ecef),[0,0,.08],null); piece(fen,new THREE.BoxGeometry(2.1,.08,.04),toon(0xe9ecef),[0,0,.08],null);
  const ampoules=[]; const COUL=[0xffd43b,0xff6b6b,0x69db7c,0x74c0fc,0xffa94d];
  for(let i=0;i<34;i++){ const x=-11+i*.66, y=7.3-.35*Math.abs(Math.sin(i*.55));
    const a=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),new THREE.MeshBasicMaterial({color:COUL[i%5]})); a.position.set(x,y,-4.1); scene3d.add(a); ampoules.push(a); }
  const bureau=new THREE.Group(); bureau.position.set(-2.6,0,-1.6); scene3d.add(bureau);
  piece(bureau,new RoundedBoxGeometry(1.9,.12,.9,3,.03),toon(0x8a5a2b),[0,1.02,0],CONTOUR_SOMBRE);
  for(const sx of [-1,1]) piece(bureau,new RoundedBoxGeometry(.12,1,.8,2,.02),toon(0x6b4423),[sx*.85,.5,0],CONTOUR_SOMBRE);
  piece(bureau,new THREE.CylinderGeometry(.09,.09,.42,14),toon(0xfff4e0),[.4,1.29,0],CONTOUR_FIN);
  const flamme=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),new THREE.MeshBasicMaterial({color:0xffa94d})); flamme.scale.set(1,1.8,1); flamme.position.set(.4,1.62,0); bureau.add(flamme);
  const halo=new THREE.Mesh(new THREE.CircleGeometry(.38,24),new THREE.MeshBasicMaterial({color:0xffa94d,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false})); halo.position.set(.4,1.62,-.05); bureau.add(halo);
  return {fen,bureau,flamme,halo,ampoules,
    maj(T,{allumee=1,guirlande=1}={}){ flamme.visible=allumee>0; halo.visible=false; const k=1+Math.sin(T*9)*.08; flamme.scale.set(k,1.8*k,k); halo.material.opacity=.3+.08*Math.sin(T*7);
      ampoules.forEach((a,i)=>{ a.visible=guirlande>0; a.scale.setScalar(.85+.25*(.5+.5*Math.sin(T*2.2+i*1.7))); }); } };
}
