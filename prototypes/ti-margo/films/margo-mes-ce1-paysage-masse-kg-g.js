/* ============================================================
   Série Ti Margo, mesures CE1 — PAYSAGE 01 : « Le kilogramme et le gramme » (micro ce1_masse_kg_g), 25/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce1-masse-kg-g-paysage.json, Julie −6), 13 clés.
   Jade, la postière (veste bleue à bande jaune, casquette, sacoche), pèse les colis et les lettres sur sa balance de la poste.
   Animaux : un chat roux qui dort sur le comptoir, un pigeon posé sur le rebord de la fenêtre.
   Q1 : « kilogramme » en abrégé → A (kg). Q2 : la lettre pèse 20… → C (20 g). Défi : le vélo 12 kg, la clé 12 g.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture blanche.
   ============================================================ */

const FONCE_MX01='#212529', ROSE_MX01='#c2255c', BLEU_MX01='#1c7ed6', VERT_MX01='#2b8a3e', ORANGE_MX01='#e67700';
const borneMx01=u=>Math.max(0,Math.min(1,u)), lisseMx01=u=>{ u=borneMx01(u); return u*u*(3-2*u); };

/* Le bureau de poste : un mur jaune pâle, une plinthe bleue, le plancher ; deco = la fenêtre et les casiers */
function posteMx01(c,T,{deco=true,comptoir=true}={}){ c.fillStyle='#fff3bf'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffe8a3'; for(let x=-170;x<1230;x+=90) c.fillRect(x,-40,45,800);
  if(comptoir){ c.fillStyle='#1971c2'; c.fillRect(-170,600,1396,14); } c.fillStyle='#c9a26b'; c.fillRect(-170,690,1396,70);
  if(deco){ /* la fenêtre : le ciel, un arbre ; le rebord en bas */
    const fx=360, fy=175, fw=210, fh=180;
    c.fillStyle='#8a5a2b'; c.fillRect(fx-12,fy-12,fw+24,fh+24); c.fillStyle='#a5d8ff'; c.fillRect(fx,fy,fw,fh);
    c.save(); c.beginPath(); c.rect(fx,fy,fw,fh); c.clip(); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(fx+fw*.5,fy+fh,fw*.7,fh*.25,0,Math.PI,2*Math.PI); c.fill();
    c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(fx+60+10*Math.sin(T*.3),fy+45,34,14,0,0,7); c.ellipse(fx+86+10*Math.sin(T*.3),fy+38,24,12,0,0,7); c.fill(); c.restore();
    c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.moveTo(fx+fw/2,fy); c.lineTo(fx+fw/2,fy+fh); c.stroke();
    c.fillStyle='#6b4a2b'; c.fillRect(fx-22,fy+fh+12,fw+44,14);
    pigeonMx01(c,fx+fw*.72,fy+fh+12,.9,T);
    /* les casiers des lettres : 4 × 2 cases, des lettres dans certaines */
    const cx=720, cy=170, cw=100, ch=82;
    c.fillStyle='#8a5a2b'; c.fillRect(cx-10,cy-10,4*cw+20,2*ch+20);
    for(let i=0;i<4;i++) for(let j=0;j<2;j++){ c.fillStyle='#5c3d1e'; c.fillRect(cx+i*cw+4,cy+j*ch+4,cw-8,ch-8);
      if((i+2*j)%3!==1){ c.fillStyle=(i+j)%2?'#ffffff':'#fff9db'; c.save(); c.translate(cx+i*cw+cw/2,cy+j*ch+ch-12); c.rotate(((i*3+j)%3-1)*.08);
        c.fillRect(-32,-38,64,38); c.strokeStyle='#ced4da'; c.lineWidth=2; c.strokeRect(-32,-38,64,38); c.restore(); } } }
  if(comptoir){ /* le comptoir : le dessus gris, la façade bleue à bande jaune, une enveloppe peinte */
    c.fillStyle='#1864ab'; c.fillRect(300,520,900,180); c.fillStyle='#fcc419'; c.fillRect(300,560,900,18);
    c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(290,505,920,20,6); c.fill(); c.stroke();
    c.save(); c.translate(760,640); c.fillStyle='#fff9db'; c.fillRect(-46,-30,92,60); c.strokeStyle='#fcc419'; c.lineWidth=4; c.strokeRect(-46,-30,92,60);
    c.beginPath(); c.moveTo(-46,-30); c.lineTo(0,6); c.lineTo(46,-30); c.stroke(); c.restore(); } }

/* Un pigeon gris posé (pattes sur yBas), tourné vers la gauche ; la tête bouge un peu */
function pigeonMx01(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const dt=3*Math.sin(T*1.7);
  c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.moveTo(-6,-14); c.lineTo(-8,0); c.moveTo(8,-14); c.lineTo(8,0); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(30,-30); c.lineTo(62,-22); c.lineTo(34,-16); c.closePath(); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(4,-32,34,22,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(14,-34,20,12,.2,0,7); c.fill();
  c.fillStyle='#74b816'; c.beginPath(); c.ellipse(-20+dt*.3,-46,12,10,0,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(-26+dt,-62,14,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(-31+dt,-65,3.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-31+dt,-65,1.8,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(-39+dt,-63); c.lineTo(-50+dt,-60); c.lineTo(-39+dt,-57); c.closePath(); c.fill(); c.restore(); }

/* Un chat roux qui dort, roulé en boule, la queue autour ; (x, yBas) = le milieu du dessous ; il respire */
function chatDortMx01(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const r=1+.03*Math.sin(T*1.6);
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0,-2,70,9,0,0,7); c.fill();
  c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.ellipse(8,-34*r,62,34*r,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#e8590c'; c.lineWidth=5; for(const dx of [-8,14,36]){ c.beginPath(); c.arc(8+dx,-34*r,26,-1.9,-1.2); c.stroke(); }
  /* la tête posée à gauche, les yeux fermés */
  c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.arc(-46,-30,26,0,7); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(-46+sx*8,-50); c.lineTo(-46+sx*22,-66); c.lineTo(-46+sx*24,-42); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=2.5; for(const sx of [-1,1]){ c.beginPath(); c.arc(-46+sx*10,-32,6,.2*Math.PI,.8*Math.PI); c.stroke(); }
  c.fillStyle='#f06595'; c.beginPath(); c.arc(-46,-24,3,0,7); c.fill();
  /* la queue qui fait le tour par devant */
  c.strokeStyle='#ff922b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(66,-20); c.quadraticCurveTo(60,-4,10,-6); c.quadraticCurveTo(-20,-7,-30,-10); c.stroke();
  c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.moveTo(66,-13); c.quadraticCurveTo(58,2,10,1); c.stroke(); c.lineCap='butt'; c.restore(); }

/* Jade, la postière : (x, yBas) = les pieds ; s = l'échelle (1 ≈ 340 px de haut) ; flip = tournée vers la gauche.
   La main droite (côté « montre ») est loin du visage : (104, −196) pour une tête en (0, −286), rayon 35. */
function postiereMx01(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#c68642', VESTE='#1971c2';
  c.fillStyle='#1d3557'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[104,-196+6*Math.sin(T*2)];
  /* la sangle de la sacoche, puis la sacoche sur la hanche gauche */
  c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.moveTo(30,-248); c.lineTo(-30,-130); c.stroke();
  c.strokeStyle=VESTE; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=VESTE; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-44,-196,88,14);
  c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(-10,-252); c.lineTo(0,-232); c.lineTo(10,-252); c.closePath(); c.fill();
  c.fillStyle='#a0703c'; c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-58,-142,48,40,8); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-34,-122,6,0,7); c.fill();
  /* la tête : les cheveux noirs en queue de cheval derrière, la casquette bleue à visière */
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-276,16,30,.35,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-292,36,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-38,-332,76,30,[18,18,4,4]); c.fill();
  c.fillStyle='#14427a'; c.beginPath(); c.roundRect(10,-308,52,10,5); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-12,-326,24,16,3); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-282,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* La balance de la poste : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balancePosteMx01(c,x,yBas,s=1,{txt='',lueur=0,taille=1}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  if(lueur>0) haloMx01(c,x,yBas-h/2,w*.62,h*.95,.5*lueur,yBas+10);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s*taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Un colis en carton, scotché, avec son étiquette d'adresse ; (x, yBas) = le milieu du bas */
function colisMx01(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx01(c,x,yBas-h/2,w*.72,h*.72,.55*lueur,yBas+10);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,6); c.fill(); c.stroke();
  c.fillStyle='#c08552'; c.fillRect(x-w*.07,yBas-h,w*.14,h); c.fillRect(x-w/2,yBas-h*.62,w,h*.1);
  c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(x+w*.12,yBas-h*.42,w*.3,h*.26,3); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; for(let k=1;k<=3;k++){ c.beginPath(); c.moveTo(x+w*.15,yBas-h*.42+k*h*.065); c.lineTo(x+w*.39,yBas-h*.42+k*h*.065); c.stroke(); } }

/* Une enveloppe blanche, debout ; (x, y) = le centre ; un timbre rouge en haut à droite */
function lettreMx01(c,x,y,w,h,{lueur=0}={}){
  if(lueur>0) haloMx01(c,x,y,w*.72,h*.85,.55*lueur,y+h/2+10);
  c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,4); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x,y+h*.08); c.lineTo(x+w/2,y-h/2); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(x+w/2-w*.22,y-h/2+h*.1,w*.16,h*.24);
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=0;k<2;k++){ c.beginPath(); c.moveTo(x-w*.3,y+h*.2+k*h*.14); c.lineTo(x+w*.1,y+h*.2+k*h*.14); c.stroke(); } }

/* Une carte postale debout : à gauche, une image (la mer, le soleil) ; à droite, des lignes et un timbre */
function cartePostaleMx01(c,x,y,w,h){ c.fillStyle='#ffffff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,4); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.fillRect(x-w/2+6,y-h/2+6,w*.48,h-12); c.fillStyle='#4dabf7'; c.fillRect(x-w/2+6,y+h*.08,w*.48,h*.42-6);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x-w*.12,y-h*.2,h*.12,0,7); c.fill();
  c.fillStyle='#e03131'; c.fillRect(x+w/2-w*.16,y-h/2+6,w*.11,h*.22);
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x+w*.06,y-h*.02+k*h*.16); c.lineTo(x+w*.42,y-h*.02+k*h*.16); c.stroke(); } }

/* Un vélo rouge, de profil ; (x, yBas) = le sol, entre les roues ; s = l'échelle (1 ≈ 300 px de long) */
function veloMx01(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const r=58, xa=-92, xb=92, y=-r;
  if(lueur>0) haloMx01(c,0,-80,190,110,.5*lueur,10);
  for(const xr of [xa,xb]){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.arc(xr,y,r,0,7); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.moveTo(xr,y); c.lineTo(xr+r*Math.cos(a),y+r*Math.sin(a)); c.stroke(); } }
  const P=[-8,y], S=[-30,-140], H=[62,-142];
  c.strokeStyle='#e03131'; c.lineWidth=10; c.lineJoin='round'; c.beginPath(); c.moveTo(xa,y); c.lineTo(P[0],P[1]); c.lineTo(S[0],S[1]); c.lineTo(xa,y);
  c.moveTo(P[0],P[1]); c.lineTo(H[0],H[1]); c.lineTo(S[0],S[1]); c.moveTo(H[0],H[1]); c.lineTo(xb,y); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=8; c.beginPath(); c.moveTo(S[0],S[1]); c.lineTo(S[0]-6,S[1]-18); c.moveTo(H[0],H[1]); c.lineTo(H[0]+6,H[1]-26); c.lineTo(H[0]-16,H[1]-30); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(S[0]-30,S[1]-28,50,14,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.arc(P[0],P[1],12,0,7); c.fill(); c.restore(); }

/* Une petite clé dorée, couchée ; (x, y) = le centre ; s = l'échelle (1 ≈ 150 px de long) */
function cleMx01(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0) haloMx01(c,0,0,105,55,.5*lueur,40);
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=4;
  c.beginPath(); c.arc(-48,0,28,0,7); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(-48,0,11,0,7); c.fill(); c.stroke();
  c.fillStyle='#fab005'; c.beginPath(); c.rect(-22,-8,96,16); c.fill(); c.stroke();
  c.beginPath(); c.rect(46,8,10,16); c.rect(62,8,10,22); c.fill(); c.stroke(); c.restore(); }

/* Une bouteille d'eau, marquée « L » ; (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 200 px de haut) */
function bouteilleMx01(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(165,216,255,.6)'; c.strokeStyle='#1971c2'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-36,0); c.lineTo(-36,-120); c.quadraticCurveTo(-36,-150,-14,-160); c.lineTo(-14,-180); c.lineTo(14,-180); c.lineTo(14,-160); c.quadraticCurveTo(36,-150,36,-120); c.lineTo(36,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.fillRect(-34,-110,68,108);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-16,-198,32,20,4); c.fill();
  c.fillStyle='#ffffff'; c.beginPath(); c.roundRect(-28,-86,56,44,6); c.fill();
  c.fillStyle='#1971c2'; c.font='900 36px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('L',0,-63); c.restore(); }

/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx01(c,parts,x,y,taille,T,coul=FONCE_MX01){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx01(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx01(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx01((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx01(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx01(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx01(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx01(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* Le film : garde → situation → méthode → Q1 → méthode → Q2 → défi (pause visible, aucun résultat) → correction → appris → fin */
function filmMx01(outils,cfg){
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
  const S={A,K,fin,ph,cles,garde:A[kG],q1:A[kQ[0]],r1:A[kR[0]],q2:A[kQ[1]],r2:A[kR[1]],de:A[kD],pz:fin(kD)+.2,co:A[kC],ap:A[kA],f:A[kF]};
  const FIN=+(S.f+DUR[kF]+1.5).toFixed(2), finTitre=fin(kG)+.3; S.finTitre=finTitre;

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx01():null;
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #carte .q{font-size:46px!important;line-height:1.12;} #carte .choix{font-size:54px!important;min-height:84px;} '+
    '#carte .choix.bon{transform:scale(var(--zbonMx,1))!important;}';
  document.head.append(css);

  const L=['A','B','C'];
  const questions=cfg.questions.map((Q,i)=>{ const qc=kQ[i], rc=kR[i], q0=A[qc], r0=A[rc], iM=Q.iMets;
    const choix=Q.choix.map(([s,iL,iT])=>[s,K(qc,iL)-q0,K(qc,iT)-q0]);
    const tB=K(rc,1);
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:Q.bonne,tBon:tB-r0,phrase:Q.phrase(S),
      pause:[ph(qc,[iM,iM+1,iM+2,iM+3],'Mets pause, et choisis\u00a0!')],choix,
      tete:[[r0+.1,'Réponse '],[tB,L[Q.bonne]+'\u00a0!']],reponse:Q.reponse(S),suite:[] }; });
  const groupes=[groupe(S.ap+.05,S.f,6,52,phraseE('Ce que tu as appris',[S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05,S.ap+.05]))];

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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx01(g2); cfg.garde.dessiner(g2,T,S); } }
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

FILMS['masse-kg-g']=function(outils){
  const NB='\u00a0';
  const DUR={'00-garde':9.205,'01-situation':9.825,'02-kg':8.865,'03-g':7.695,'04-question':12.165,'04b-reponse':5.485,'05-balance':7.97,
    '06-question':13.265,'06b-reponse':8.4,'07-defi':11.22,'07b-correction':7.79,'08-finale':9.56,'09-abonne':6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`;

  return filmMx01(outils,{ DUR, titre:'Le kilogramme et le gramme', ceinture:0,
    mini:'Un colis, une lettre&nbsp;:<br>kg ou g&nbsp;?', tMini:S=>S.A['02-kg']+1,
    /* la garde : « Un colis, une lettre : avec quelle unité les pèse-t-on ? » */
    garde:{ t0:S=>S.K('00-garde',10)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      colisMx01(g,150,290,190,150);
      if(T>=k(12)-.2) lettreMx01(g,390,232,170,115);
      if(T>=k(15)) rondNombreE(g,'?',280,68,40,{z:zoom(T,k(15),.5),coul:ORANGE_MX01}); } },
    questions:[
      { bonne:0, iMets:15, choix:[['kg',6,7],['kl',9,10],['gk',12,13]],
        phrase:S=>[S.ph('04-question',[1,2,3,4,5],'Comment écrit-on «\u00a0kilogramme\u00a0» en abrégé\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,3,4],'Kilogramme s\'écrit kg\u00a0:'),S.ph('04b-reponse',[6,7,8,9],'le k de kilo,'),S.ph('04b-reponse',[10,11,12,13],'le g de gramme.')] },
      { bonne:2, iMets:17, choix:[['20\u00a0L',8,9],[kg(20),11,12],[gr(20),14,15]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,5,6,7],'La lettre de Jade pèse 20… quoi\u00a0?')],
        reponse:S=>[S.ph('06b-reponse',[2,3,4,5,6],'Une lettre est légère\u00a0: 20\u00a0g.'),S.ph('06b-reponse',[8,9,10,11,12,13],'Le litre, lui, mesure une contenance.')] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : kg pour les objets lourds, g pour les objets légers */
        const k=i=>K('08-finale',i); posteMx01(c,T,{deco:false,comptoir:false});
        if(T>=k(6)){ etagereMx01(c,-80,140,350); colisMx01(c,30,350,200,170); }
        ligneMx01(c,[['le kilogramme',k(6),BLEU_MX01],['\u00a0:\u00a0kg',k(7),ROSE_MX01]],620,215,70,T);
        if(T>=k(12)) ecrire(c,'pour les objets lourds',620,315,56*zoom(T,k(12),.4),FONCE_MX01);
        if(T>=k(14)){ etagereMx01(c,-80,140,618); lettreMx01(c,30,560,170,115); }
        ligneMx01(c,[['le gramme',k(14),VERT_MX01],['\u00a0:\u00a0g',k(15),ROSE_MX01]],620,500,70,T);
        if(T>=k(19)) ecrire(c,'pour les objets légers',620,600,56*zoom(T,k(19),.4),FONCE_MX01);
        return; }

      if(T>=S.co){ /* correction : le vélo 12 kg (lourd), la clé 12 g (légère) */
        posteMx01(c,T,{deco:false,comptoir:false}); bandeauMx01(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        veloMx01(c,300,690,1.15,{lueur:T>=k(2)&&T<k(7)?1:0}); cleMx01(c,740,655,1.2,{lueur:T>=k(8)?1:0});
        if(T>=k(4)) etiquetteME(c,'lourd',300,200,50,{z:zoom(T,k(4),.45),coul:ORANGE_MX01});
        if(T>=k(5)) etiquetteME(c,kg(12),300,320,70,{z:zoom(T,k(5),.45),coul:BLEU_MX01,lueur:1});
        if(T>=k(10)) etiquetteME(c,'légère',740,320,50,{z:zoom(T,k(10),.45),coul:ORANGE_MX01});
        if(T>=k(11)) etiquetteME(c,gr(12),740,470,70,{z:zoom(T,k(11),.45),coul:VERT_MX01,lueur:1});
        postiereMx01(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : un vélo, une clé ; 12 kg ? 12 g ? (aucune réponse) */
        posteMx01(c,T,{deco:false,comptoir:false}); bandeauMx01(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        if(T>=k(5)-.2) veloMx01(c,300,690,1.15);
        if(T>=k(8)-.2) cleMx01(c,740,655,1.2);
        if(T>=k(11)) etiquetteME(c,kg(12)+'\u00a0?',540,310,64,{z:zoom(T,k(11),.45),coul:BLEU_MX01});
        if(T>=k(15)) etiquetteME(c,gr(12)+'\u00a0?',540,430,64,{z:zoom(T,k(15),.45),coul:VERT_MX01});
        pauseDefiMx01(c,T,S.pz,S.co-.2,170);
        postiereMx01(c,1055,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : la lettre de Jade sur la balance, « 20 … ? » ; la réponse : 20 g, et le litre (une contenance) */
        posteMx01(c,T,{deco:false,comptoir:false}); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        postiereMx01(c,10,700,1.1,{T});
        const yP=balancePosteMx01(c,240,690,1,{txt:enR&&T>=r(6)?gr(20):(T>=q(6)?'20':''),lueur:0});
        if(T>=q(2)-.2) lettreMx01(c,240,yP-52,150,100,{lueur:!enR&&T>=q(2)&&T<q(4)?1:0});
        if(!enR){ ligneMx01(c,[['20',q(6),ROSE_MX01],['\u00a0…\u00a0?',q(7),ORANGE_MX01]],240,300,96,T); }
        else {
          ligneMx01(c,[['20',S.r2],['\u00a0g',r(6),VERT_MX01]],240,300,96,T,ROSE_MX01);
          if(T>=r(5)) etiquetteME(c,'légère',240,160,50,{z:zoom(T,r(5),.45),coul:ORANGE_MX01});
          if(T>=r(9)-.2) bouteilleMx01(c,410,690,1);
          if(T>=r(13)) ecrire(c,'contenance',300,440,50*zoom(T,r(13),.4),BLEU_MX01); }
        return; }

      if(T>=A['05-balance']){ /* Jade lit sa balance : le paquet 2 kg, la carte postale 5 g ; le chat dort au bout du comptoir */
        posteMx01(c,T,{deco:false}); const k=i=>K('05-balance',i);
        const y1=balancePosteMx01(c,540,505,1,{txt:T>=k(7)?kg(2):'',lueur:T>=k(1)&&T<k(4)?1:0});
        colisMx01(c,540,y1,170,130,{lueur:T>=k(5)&&T<k(7)?1:0});
        const y2=balancePosteMx01(c,870,505,1,{txt:T>=k(13)?gr(5):'',lueur:T>=k(1)&&T<k(4)?1:0});
        if(T>=k(10)-.2) cartePostaleMx01(c,870,y2-50,150,100);
        if(T>=k(7)) etiquetteME(c,kg(2),540,215,70,{z:zoom(T,k(7),.45),coul:BLEU_MX01});
        if(T>=k(13)) etiquetteME(c,gr(5),870,240,70,{z:zoom(T,k(13),.45),coul:VERT_MX01});
        chatDortMx01(c,1080,505,.9,T);
        postiereMx01(c,130,700,1.6,{T});
        return; }

      if(T>=S.r1){ /* réponse 1 : kilogramme → kg : le k de kilo, le g de gramme */
        posteMx01(c,T,{deco:false,comptoir:false}); const r=i=>K('04b-reponse',i);
        postiereMx01(c,10,700,1.1,{T});
        motMx01(c,T,240,190,54,{k:T>=r(7),g:T>=r(11)});
        if(T>=r(4)) ecrire(c,'kg',260,330,120*zoom(T,r(4),.4),ROSE_MX01);
        colisMx01(c,300,690,180,150);
        return; }

      if(T>=S.q1){ /* question 1 : « kilogramme » en abrégé ? */
        posteMx01(c,T,{deco:false,comptoir:false}); const q=i=>K('04-question',i);
        postiereMx01(c,10,700,1.1,{T});
        if(T>=q(3)) motMx01(c,T,240,190,54,{z:zoom(T,q(3),.4)});
        if(T>=q(5)) rondNombreE(c,'?',260,330,54,{z:zoom(T,q(5),.5),coul:ORANGE_MX01});
        colisMx01(c,300,690,180,150);
        return; }

      if(T>=A['03-g']){ /* les objets légers : le gramme, g ; la lettre pèse 20 g */
        posteMx01(c,T,{deco:false,comptoir:false}); const k=i=>K('03-g',i);
        postiereMx01(c,10,700,1.25,{T});
        if(T>=k(3)) ecrire(c,'les objets légers',640,60,58*zoom(T,k(3),.4),'#495057');
        if(T>=k(7)) ecrire(c,'le gramme',640,150,72*zoom(T,k(7),.4),VERT_MX01);
        if(T>=k(10)) rondNombreE(c,'g',960,330,70,{z:zoom(T,k(10),.5),coul:'#ffffff',fond:ROSE_MX01});
        const yP=balancePosteMx01(c,520,690,1.2,{txt:T>=k(14)?gr(20):''});
        lettreMx01(c,520,yP-70,200,135,{lueur:T>=k(12)&&T<k(14)?1:0});
        if(T>=k(14)) etiquetteME(c,gr(20),930,520,72,{z:zoom(T,k(14),.45),coul:VERT_MX01});
        return; }

      if(T>=A['02-kg']){ /* les objets lourds : le kilogramme, kg ; le gros colis pèse 3 kg */
        posteMx01(c,T,{deco:false,comptoir:false}); const k=i=>K('02-kg',i);
        postiereMx01(c,10,700,1.25,{T});
        if(T>=k(3)) ecrire(c,'les objets lourds',640,60,58*zoom(T,k(3),.4),'#495057');
        if(T>=k(7)) ecrire(c,'le kilogramme',640,150,72*zoom(T,k(7),.4),BLEU_MX01);
        if(T>=k(10)) rondNombreE(c,'kg',960,330,70,{z:zoom(T,k(10),.5),coul:'#ffffff',fond:ROSE_MX01});
        const yP=balancePosteMx01(c,520,690,1.2,{txt:T>=k(16)?kg(3):''});
        colisMx01(c,520,yP,250,215,{lueur:T>=k(13)&&T<k(16)?1:0});
        if(T>=k(16)) etiquetteME(c,kg(3),930,520,72,{z:zoom(T,k(16),.45),coul:BLEU_MX01});
        return; }

      /* la poste : Jade, la fenêtre et son pigeon, les casiers, le comptoir, la balance, un colis, une lettre, le chat qui dort */
      const k=i=>K('01-situation',i);
      posteMx01(c,T);
      ligneMx01(c,[['Jade',k(1),ROSE_MX01],['\u00a0: postière',k(4),BLEU_MX01]],640,62,58,T);
      ligneMx01(c,[['le prix dépend',k(16)],['\u00a0de la masse',k(19),ORANGE_MX01]],640,120,46,T,'#495057');
      const yP=balancePosteMx01(c,520,505,1,{});
      colisMx01(c,745,505,170,140,{lueur:T>=k(8)&&T<k(10)?1:0});
      lettreMx01(c,915,455,150,100,{lueur:T>=k(11)&&T<k(12)+.6?1:0});
      chatDortMx01(c,1080,505,.9,T);
      postiereMx01(c,130,700,1.6,{T});
    } });
};

/* « kilogramme » écrit en entier, centré en (x, y) ; k et g en rose quand on les montre */
function motMx01(c,T,x,y,taille,{z=1,k=false,g=false}={}){ const parts=[['k',k],['ilo',false],['g',g],['ramme',false]];
  c.save(); c.translate(x,y); c.scale(z,z); c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=-tot/2;
  parts.forEach(([s,on],i)=>{ if(on){ c.fillStyle='rgba(250,162,193,.45)'; c.beginPath(); c.roundRect(xx-4,-taille*.62,ws[i]+8,taille*1.2,8); c.fill(); }
    ecrire(c,s,xx+ws[i]/2,0,taille*(on?1.12:1),on?ROSE_MX01:FONCE_MX01); xx+=ws[i]; });
  c.restore(); }
