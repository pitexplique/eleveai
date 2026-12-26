/* ============================================================
   Série Ti Margo, mesures CE2 — PAYSAGE 11 : « Comparer des masses » (micro ce2_masse_comparer), 26/12/2026.
   Remplace le paysage Manim de novembre ; voix validées (manim/voix/ce2-masse-comparer-paysage.json, Julie −6), 13 clés.
   Anaïs, la fromagère (blouse blanche, tablier rayé bleu, calot), coupe des parts de fromage et les pèse.
   Animaux : une vache qui broute dans le pré, vue par la fenêtre ; une souris assise devant son trou, dans la plinthe.
   Q1 : 1 kg contre 1 000 g sur la balance → B (rien ne bouge). Q2 : 1 kg de plumes ou de cailloux → C (c'est pareil).
   Défi : 2 kg, 1 500 g, 800 g du plus léger au plus lourd → 800 g, 1 500 g, 2 kg.
   Pendant une question, on dessine à GAUCHE (x < 480) : la carte est à droite. Ceinture jaune.
   ============================================================ */

const FONCE_MX11='#212529', ROSE_MX11='#c2255c', BLEU_MX11='#1c7ed6', VERT_MX11='#2b8a3e', ORANGE_MX11='#e67700';
const borneMx11=u=>Math.max(0,Math.min(1,u)), lisseMx11=u=>{ u=borneMx11(u); return u*u*(3-2*u); };
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneMx11(c,parts,x,y,taille,T,coul=FONCE_MX11){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=Math.min(1,zoom(T,t,.35)); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

/* Le bandeau du haut (« À toi de jouer ! », « Correction ») */
function bandeauMx11(c,T,t0,txt,{fond='#3d3200',coul='#ffd43b'}={}){ if(T<t0) return; const z=Math.min(1.15,zoom(T,t0,.4));
  c.font=`800 ${60*z}px "Segoe UI"`; const w=c.measureText(txt).width+60;
  c.fillStyle=fond; c.beginPath(); c.roundRect(528-w/2,12,w,88*z,24); c.fill(); c.strokeStyle=coul; c.lineWidth=5; c.stroke(); ecrire(c,txt,528,12+44*z,56*z,coul); }
/* La pause du défi : « Mets pause, et cherche ! » et une barre qui se vide pendant le silence [t0, t1] */
function pauseDefiMx11(c,T,t0,t1,y){ if(T<t0||T>=t1) return; const u=borneMx11((T-t0)/Math.max(.1,t1-t0));
  etiquetteME(c,'⏸ Mets pause, et cherche\u00a0!',528,y,46,{fond:'#3d3200',coul:'#ffd43b',bord:'#ffd43b'});
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(228,y+56,600,26,13); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(228,y+56,600*(1-u),26,13); c.fill(); }

/* Un halo jaune (25/12, A2) : l'ellipse remonte et s'arrête à yMax (le sol, 10 px sous l'objet) au lieu de descendre jusqu'au bas du tableau */
function haloMx11(c,x,y,rx,ry,a,yMax){ if(y+ry>yMax){ const haut=y-ry; ry=Math.max(12,(yMax-haut)/2); y=haut+ry; }
  c.fillStyle=`rgba(255,212,59,${a})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* Une étagère murale en bois (le dessus en y, de x0 à x1) et ses deux équerres : rien ne flotte dans « Ce que tu as appris » */
function etagereMx11(c,x0,x1,y){ c.fillStyle='#8a5a2b'; for(const xx of [x0+18,x1-30]){ c.beginPath(); c.moveTo(xx,y+14); c.lineTo(xx+12,y+14); c.lineTo(xx+12,y+46); c.closePath(); c.fill(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,14,4); c.fill(); c.stroke(); }

/* La carte de la garde (25/12, A2) : une toile HTML à droite de Ti Margo pendant le gros plan du titre ; ce que dit la voix s'y dessine au mot près */
function gardeToileMx11(){ const cv=document.createElement('canvas'); cv.width=560; cv.height=340; cv.className='cv';
  cv.style.cssText='left:1320px;top:330px;width:560px;height:340px;z-index:4;display:none;pointer-events:none;'; document.body.append(cv); return cv; }
function gardeFondMx11(g){ g.clearRect(0,0,560,340); g.fillStyle='#ffffff'; g.strokeStyle='#17452a'; g.lineWidth=8; g.beginPath(); g.roundRect(4,4,552,332,34); g.fill(); g.stroke();
  g.fillStyle='#c08552'; g.strokeStyle='#8a5a2b'; g.lineWidth=3; g.beginPath(); g.roundRect(30,290,500,14,5); g.fill(); g.stroke(); }

/* La fromagerie : un mur crème carrelé, la plinthe, le plancher ; deco = la fenêtre (la vache au pré), l'étagère des meules, le comptoir ; le trou de la souris */
function fromagerieMx11(c,T,{deco=true}={}){ c.fillStyle='#fff9db'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(201,162,107,.25)'; c.lineWidth=2; for(let y=20;y<680;y+=60){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  for(let y=20;y<680;y+=60) for(let x=-170+((y/60)%2)*40;x<1226;x+=80){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+60); c.stroke(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-170,672,1396,18); c.fillStyle='#c9a26b'; c.fillRect(-170,690,1396,70);
  if(!deco) return;
  /* la fenêtre : le pré, la vache qui broute */
  const fx=360, fy=160, fw=200, fh=170;
  c.fillStyle='#8a5a2b'; c.fillRect(fx-12,fy-12,fw+24,fh+24); c.fillStyle='#a5d8ff'; c.fillRect(fx,fy,fw,fh);
  c.save(); c.beginPath(); c.rect(fx,fy,fw,fh); c.clip(); c.fillStyle='#8ce99a'; c.fillRect(fx,fy+fh*.55,fw,fh*.45);
  c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(fx+fw*.3,fy+fh*.58,fw*.5,fh*.12,0,Math.PI,2*Math.PI); c.fill();
  vacheMx11(c,fx+fw*.55,fy+fh*.92,.55,T); c.restore();
  c.fillStyle='#6b4a2b'; c.fillRect(fx-22,fy+fh+12,fw+44,14);
  /* l'étagère des meules, en haut à droite */
  c.fillStyle='#a0703c'; c.fillRect(760,270,390,16); c.fillStyle='#8a5a2b'; for(const x of [790,1110]) c.fillRect(x,286,12,34);
  meuleMx11(c,840,270,120,70); meuleMx11(c,975,270,130,76,'#ffe066'); meuleMx11(c,1095,270,90,60);
  /* le comptoir : le dessus en bois, la vitrine */
  c.fillStyle='#e9ecef'; c.fillRect(380,520,820,180); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let x=380;x<1200;x+=137){ c.beginPath(); c.moveTo(x,525); c.lineTo(x,700); c.stroke(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(370,505,840,20,6); c.fill(); c.stroke();
  /* le trou de la souris dans la plinthe */
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(238,690); c.lineTo(238,664); c.arc(260,664,22,Math.PI,2*Math.PI); c.lineTo(282,690); c.closePath(); c.fill(); }

/* Une vache noire et blanche qui broute, tournée vers la gauche ; (x, yBas) = les sabots */
function vacheMx11(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const b=4*Math.sin(T*.9);
  c.fillStyle='#ffffff'; c.strokeStyle='#495057'; c.lineWidth=3;
  for(const dx of [-50,-28,40,62]){ c.fillRect(dx-7,-50,14,50); c.strokeRect(dx-7,-50,14,50); }
  c.beginPath(); c.roundRect(-70,-118,150,72,30); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-10,-96,26,18,.3,0,7); c.ellipse(44,-78,20,14,0,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(78,-104); c.quadraticCurveTo(96,-80,88,-58); c.stroke();
  c.fillStyle='#ffffff'; c.lineWidth=3; c.beginPath(); c.ellipse(-92,-50+b,24,30,.5,0,7); c.fill(); c.stroke();
  c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(-104,-30+b,14,10,.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-94,-62+b,3,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(-110,-6,24,6,0,0,7); c.fill(); c.restore(); }

/* Une petite souris grise assise devant son trou, le museau qui bouge ; (x, yBas) */
function sourisMx11(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const m=1.5*Math.sin(T*6);
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(16,-6); c.quadraticCurveTo(44,0,40,-22); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.ellipse(4,-18,20,18,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-16,-34,14,12,-.3,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; for(const [ox,oy] of [[-10,-48],[-24,-44]]){ c.beginPath(); c.arc(ox,oy,7,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-20,-36,2.2,0,7); c.fill(); c.fillStyle='#f06595'; c.beginPath(); c.arc(-30+m*.3,-31,2.6,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=1; for(const d of [-3,0,3]){ c.beginPath(); c.moveTo(-28,-31); c.lineTo(-40,-31+d+m); c.stroke(); } c.restore(); }

/* Anaïs, la fromagère : (x, yBas) = les pieds ; s = l'échelle (1 ≈ 340 px de haut) ; flip = tournée vers la gauche.
   Blouse blanche, tablier rayé bleu, calot blanc, tresse noire. La main droite (côté « montre ») est loin du visage : (104, −196). */
function fromagereMx11(c,x,yBas,s=1,{T=0,flip=false}={}){ c.save(); c.translate(x,yBas); c.scale(flip?-s:s,s);
  const PEAU='#e0ac69', BLOUSE='#f8f9fa';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill(); c.stroke();
  const hd=[104,-196+6*Math.sin(T*2)];
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-250,11,30,.2,0,7); c.fill();
  c.strokeStyle=BLOUSE; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-56,-136); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke();
  c.fillStyle=BLOUSE; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,160,16); c.fill(); c.stroke();
  /* le tablier rayé */
  c.save(); c.beginPath(); c.roundRect(-38,-214,76,180,10); c.clip(); c.fillStyle='#d0ebff'; c.fillRect(-40,-216,80,184);
  c.fillStyle='#1c7ed6'; for(let xx=-38;xx<40;xx+=16) c.fillRect(xx,-216,7,184); c.restore();
  c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-214,76,180,10); c.stroke();
  c.lineWidth=5; c.beginPath(); c.moveTo(-30,-214); c.lineTo(-18,-250); c.moveTo(30,-214); c.lineTo(18,-250); c.stroke();
  /* la tête : cheveux noirs, calot blanc */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-292,36,Math.PI*1.0,Math.PI*2.0); c.fill();
  c.fillStyle='#ffffff'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.roundRect(-34,-334,68,24,[12,12,3,3]); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-282,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#7a4a1e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-136,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }

/* Une meule de fromage entière (vue de côté) : (x, yBas) = le milieu du bas ; w × h */
function meuleMx11(c,x,yBas,w,h,coul='#ffd43b',{lueur=0}={}){
  if(lueur>0) haloMx11(c,x,yBas-h/2,w*.7,h*.6,.55*lueur,yBas-4);
  c.fillStyle='#f08c00'; c.beginPath(); c.ellipse(x,yBas-h*.18,w/2,h*.18,0,0,7); c.fill();
  c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(x-w/2,yBas-h*.82,w,h*.64); c.fill();
  c.beginPath(); c.moveTo(x-w/2,yBas-h*.82); c.lineTo(x-w/2,yBas-h*.18); c.moveTo(x+w/2,yBas-h*.82); c.lineTo(x+w/2,yBas-h*.18); c.stroke();
  c.beginPath(); c.ellipse(x,yBas-h*.18,w/2,h*.18,0,0,Math.PI); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x,yBas-h*.82,w/2,h*.18,0,0,7); c.fill(); c.stroke(); }

/* Une part de fromage en pointe, trouée : (x, yBas) = le milieu du bas ; w × h */
function partMx11(c,x,yBas,w,h,{lueur=0,coul='#ffd43b'}={}){
  if(lueur>0) haloMx11(c,x,yBas-h/2,w*.62,h*.6,.55*lueur,yBas-4);
  const g=x-w/2; c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=4; c.lineJoin='round'; c.beginPath();
  c.moveTo(g,yBas); c.lineTo(g+w,yBas); c.lineTo(g+w,yBas-h); c.lineTo(g,yBas-h*.38); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f08c00'; c.fillRect(g+w-8,yBas-h+4,6,h-6);
  c.fillStyle='#fab005'; for(const [u,v,r] of [[.25,.2,.09],[.6,.32,.12],[.8,.62,.08],[.45,.55,.06]]){ c.beginPath(); c.arc(g+w*u,yBas-h*v,Math.min(w,h)*r,0,7); c.fill(); } }

/* Un bloc de fromage à croûte grise (pavé) : (x, yBas) ; w × h */
function blocMx11(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx11(c,x,yBas-h/2,w*.7,h*.6,.55*lueur,yBas-4);
  c.fillStyle='#fff3bf'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,10); c.fill(); c.stroke();
  c.fillStyle='rgba(134,142,150,.35)'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x-w*.35+k*w*.14,yBas-h*.25-(k%2)*h*.3,4,0,7); c.fill(); } }

/* Un sac rempli de plumes blanches (gros, léger) : (x, yBas) ; w × h */
function sacPlumesMx11(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx11(c,x,yBas-h/2,w*.72,h*.66,.55*lueur,yBas-4);
  for(const [dx,a] of [[-.25,-.5],[0,0],[.22,.45]]){ c.save(); c.translate(x+dx*w,yBas-h*.9); c.rotate(a); c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=2;
    c.beginPath(); c.ellipse(0,-22,9,26,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,4); c.lineTo(0,-46); c.stroke(); c.restore(); }
  c.fillStyle='#e7f5ff'; c.strokeStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.4,yBas-h*.86); c.quadraticCurveTo(x-w*.58,yBas-h*.3,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.58,yBas-h*.3,x+w*.4,yBas-h*.86); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(x,yBas-h*.86,w*.4,h*.07,0,0,7); c.fill(); c.stroke(); }

/* Un petit sac de toile rempli de cailloux gris (petit, lourd) : (x, yBas) ; w × h */
function sacCaillouxMx11(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0) haloMx11(c,x,yBas-h/2,w*.75,h*.7,.55*lueur,yBas-4);
  c.fillStyle='#c08552'; c.strokeStyle='#6b4a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.42,yBas-h*.82); c.quadraticCurveTo(x-w*.56,yBas-h*.3,x-w*.46,yBas); c.lineTo(x+w*.46,yBas); c.quadraticCurveTo(x+w*.56,yBas-h*.3,x+w*.42,yBas-h*.82); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=2; for(const [u,r] of [[-.24,.13],[0,.16],[.24,.12],[-.1,.1],[.13,.11]]){ c.beginPath(); c.ellipse(x+u*w,yBas-h*(.86+(r>.12?.02:.1)),w*r,w*r*.75,0,0,7); c.fill(); c.stroke(); } }

/* Une balance électronique : un socle gris, un écran (texte vert), un plateau ; (x, yBas) = le milieu du bas ; renvoie le dessus du plateau */
function balanceMx11(c,x,yBas,s=1,{txt=''}={}){ const w=220*s, h=70*s, yP=yBas-h-22*s;
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12*s); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.78,w*.72,h*.56,6*s); c.fill();
  if(txt){ c.fillStyle='#69db7c'; c.font=`800 ${Math.round(30*s)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,yBas-h*.5); }
  c.fillStyle='#868e96'; c.fillRect(x-10*s,yP+8*s,20*s,14*s);
  c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.46,yP,w*.92,10*s,4*s); c.fill(); c.stroke();
  return yP; }

/* Une masse marquée en fonte : (x, yBas) = le milieu du bas ; s = l'échelle (1 ≈ 110 px de haut) */
function poidsMx11(c,x,yBas,s=1,txt='1\u00a0kg'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-58,0); c.lineTo(-46,-82); c.lineTo(46,-82); c.lineTo(58,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-18,-110,36,30,8); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.font='900 30px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,0,-40); c.restore(); }

/* L'étal : une planche sur deux tréteaux ; le dessus en y, de x0 à x1, posé au sol (690) */
function etalMx11(c,x0,x1,y){ c.strokeStyle='#8a5a2b'; c.lineWidth=10; for(const xx of [x0+60,x1-60]){ c.beginPath(); c.moveTo(xx-40,690); c.lineTo(xx,y+10); c.lineTo(xx+40,690); c.stroke(); }
  c.fillStyle='#c08552'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x0,y,x1-x0,18,5); c.fill(); c.stroke(); }

function filmMx11(outils,cfg){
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

  const CLS=poserClasse(); const tab=cadrePaysageE(); const toile=cfg.garde?gardeToileMx11():null;
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #legende{left:50%!important;right:auto!important;transform:translateX(-50%);width:max-content;padding:6px 44px!important;} #carte .q{font-size:40px!important;line-height:1.1;} #carte .choix{font-size:40px!important;min-height:76px;} '+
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
        if(on){ const g2=toile.getContext('2d'); gardeFondMx11(g2); cfg.garde.dessiner(g2,T,S); } }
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

FILMS['masse-comparer']=function(outils){
  const NB='\u00a0';
  const DUR={"00-garde":9.19,"01-situation":12.295,"02-meme-unite":15.665,"03-convertir":13.62,"04-question":18.45,"04b-reponse":7.21,"05-piege":10.815,
    "06-question":15.615,"06b-reponse":8.34,"07-defi":13.885,"07b-correction":13.56,"08-finale":10.435,"09-abonne":6.1};
  const kg=n=>`${n}${NB}kg`, gr=n=>`${n}${NB}g`, mil=n=>`${n}${NB}000`, G1500=`1${NB}500${NB}g`;

  return filmMx11(outils,{ DUR, titre:'Comparer des masses', ceinture:1,
    mini:'Le plus lourd&nbsp;:<br>1&nbsp;kg ou 900&nbsp;g&nbsp;?', tMini:S=>S.A['03-convertir']+13,
    /* la garde : « Qu'est-ce qui est le plus lourd : 1 kilogramme, ou 900 grammes ? » */
    garde:{ t0:S=>S.K('00-garde',7)-.2, dessiner(g,T,S){ const k=i=>S.K('00-garde',i);
      partMx11(g,140,290,170,120); partMx11(g,420,290,170,120,{coul:'#ffe066'});
      if(T>=k(12)) rondNombreE(g,'?',280,200,36,{z:zoom(T,k(12),.5),coul:ORANGE_MX11});
      if(T>=k(13)) etiquetteME(g,kg(1),140,110,34,{z:zoom(T,k(13),.45),coul:BLEU_MX11});
      if(T>=k(16)) etiquetteME(g,gr(900),420,110,34,{z:zoom(T,k(16),.45),coul:VERT_MX11}); } },
    questions:[
      { bonne:1, iMets:28, choix:[['les grammes descendent',16,17],['rien ne bouge',20,21],['le kilogramme descend',24,25]],
        phrase:S=>[S.ph('04-question',[1,2,3,4],'Balance à deux plateaux\u00a0:'),S.ph('04-question',[5,7,8],`${kg(1)} d'un côté,`),S.ph('04-question',[9,11,12],`${gr(mil(1))} de l'autre.`),S.ph('04-question',[13,14,15],'Que se passe-t-il\u00a0?')],
        reponse:S=>[S.ph('04b-reponse',[2,4,5],`${kg(1)}, c'est ${gr(mil(1))}.`),S.ph('04b-reponse',[7,8],'Même masse\u00a0:'),S.ph('04b-reponse',[9,10,11,12,13,14],'les plateaux restent au même niveau.')] },
      { bonne:2, iMets:25, choix:[['les plumes',16,17],['les cailloux',19,20],["c'est pareil",22,23]],
        phrase:S=>[S.ph('06-question',[1,2,3,4,5,6],"Qu'est-ce qui est le plus lourd\u00a0:"),S.ph('06-question',[7,9,10],`${kg(1)} de plumes,`),S.ph('06-question',[11,12,14,15],`ou ${kg(1)} de cailloux\u00a0?`)],
        reponse:S=>[S.ph('06b-reponse',[2,4,5],`${kg(1)}, c'est ${kg(1)}\u00a0!`),S.ph('06b-reponse',[7,8,9,10,11,12],'Les plumes prennent plus de place,'),S.ph('06b-reponse',[13,14,15,16,17,18],'mais elles ont la même masse.')] } ],

    dessiner(c,T,S){ const K=S.K, A=S.A;
      if(T>=S.ap){ /* ce que tu as appris : la même unité, puis on compare les nombres ; la taille ne dit pas la masse */
        const k=i=>K('08-finale',i); fromagerieMx11(c,T,{deco:false});
        ligneMx11(c,[['1. ',k(10),ROSE_MX11],['la même unité',k(13),BLEU_MX11]],600,200,54,T);
        ligneMx11(c,[['2. ',k(15),ROSE_MX11],['on compare les nombres',k(17),VERT_MX11]],600,300,54,T);
        if(T>=k(20)) etiquetteME(c,'la taille ne dit pas la masse',600,410,46,{z:zoom(T,k(20),.45),coul:ORANGE_MX11});
        if(T>=k(22)){ sacPlumesMx11(c,250,690,190,150); sacCaillouxMx11(c,950,690,110,100);
          etiquetteME(c,kg(1),430,622,36,{coul:BLEU_MX11}); ecrire(c,'=',620,622,64,FONCE_MX11); etiquetteME(c,kg(1),810,622,36,{coul:BLEU_MX11}); }
        return; }

      if(T>=S.co){ /* correction : tout en grammes ; 2 kg = 2 000 g ; 800 g < 1 500 g < 2 kg */
        fromagerieMx11(c,T,{deco:false}); bandeauMx11(c,T,S.co,'Correction',{fond:'#0b3d1e',coul:'#8ce99a'});
        const k=i=>K('07b-correction',i);
        ligneMx11(c,[['tout en grammes',k(3),BLEU_MX11]],440,150,50,T);
        ligneMx11(c,[[kg(2),k(6),BLEU_MX11],[' = ',k(8)],[gr(mil(2)),k(9),VERT_MX11]],440,240,56,T);
        etalMx11(c,40,840,560);
        if(T<k(12)-.1){ /* l'ordre de départ, comme dans le défi */
          meuleMx11(c,180,560,170,100); blocMx11(c,430,560,150,95); partMx11(c,680,560,150,100);
          etiquetteME(c,kg(2),180,405,42,{coul:BLEU_MX11}); etiquetteME(c,G1500,430,405,42,{coul:VERT_MX11}); etiquetteME(c,gr(800),680,405,42,{coul:VERT_MX11});
          if(T>=k(9)) etiquetteME(c,'= '+gr(mil(2)),180,321,40,{z:zoom(T,k(9),.45),coul:VERT_MX11}); }
        else { /* rangés : du plus léger au plus lourd */
          if(T>=k(12)) etiquetteME(c,'du plus léger au plus lourd',440,322,40,{z:zoom(T,k(12),.45),coul:ORANGE_MX11});
          if(T>=k(18)-.2){ partMx11(c,180,560,150,100,{lueur:T>=k(18)&&T<k(21)?1:0}); etiquetteME(c,gr(800),180,405,42,{z:zoom(T,k(18),.45),coul:VERT_MX11}); }
          if(T>=k(21)) ecrire(c,'<',293,405,56*zoom(T,k(21),.4),ROSE_MX11);
          if(T>=k(22)-.2){ blocMx11(c,430,560,150,95,{lueur:T>=k(22)&&T<k(26)?1:0}); etiquetteME(c,G1500,430,405,42,{z:zoom(T,k(22),.45),coul:VERT_MX11}); }
          if(T>=k(26)) ecrire(c,'<',562,405,56*zoom(T,k(26),.4),ROSE_MX11);
          if(T>=k(27)-.2){ meuleMx11(c,680,560,170,100,'#ffd43b',{lueur:T>=k(27)?1:0}); etiquetteME(c,kg(2),680,405,42,{z:zoom(T,k(27),.45),coul:BLEU_MX11}); } }
        fromagereMx11(c,1065,700,1.15,{T,flip:true});
        return; }

      if(T>=S.de){ /* le défi : trois fromages, 2 kg, 1 500 g, 800 g ; dans quel ordre ? (aucune réponse) */
        fromagerieMx11(c,T,{deco:false}); bandeauMx11(c,T,S.de,'À toi de jouer\u00a0!');
        const k=i=>K('07-defi',i);
        etalMx11(c,40,840,560);
        if(T>=k(7)-.2){ meuleMx11(c,180,560,170,100); blocMx11(c,430,560,150,95); partMx11(c,680,560,150,100); }
        if(T>=k(14)) etiquetteME(c,kg(2),180,415,42,{z:zoom(T,k(14),.45),coul:BLEU_MX11});
        if(T>=k(16)) etiquetteME(c,G1500,430,415,42,{z:zoom(T,k(16),.45),coul:VERT_MX11});
        if(T>=k(21)) etiquetteME(c,gr(800),680,415,42,{z:zoom(T,k(21),.45),coul:VERT_MX11});
        if(T>=k(10)) etiquetteME(c,'du plus léger au plus lourd\u00a0?',440,310,40,{z:zoom(T,k(10),.45),coul:ORANGE_MX11});
        pauseDefiMx11(c,T,S.pz,S.co-.2,170);
        fromagereMx11(c,1065,700,1.15,{T,flip:true});
        return; }

      if(T>=S.q2){ /* question 2 : 1 kg de plumes, 1 kg de cailloux ; la réponse : 1 kg = 1 kg, les plumes prennent plus de place */
        fromagerieMx11(c,T,{deco:false}); const enR=T>=S.r2, q=i=>K('06-question',i), r=i=>K('06b-reponse',i);
        fromagereMx11(c,10,700,1.1,{T});
        if(enR||T>=q(10)-.2) sacPlumesMx11(c,250,690,170,190,{lueur:enR&&T>=r(8)&&T<r(13)?1:0});
        if(enR||T>=q(15)-.2) sacCaillouxMx11(c,440,690,110,110);
        if(enR||T>=q(10)) etiquetteME(c,kg(1),250,420,40,{z:enR?1:zoom(T,q(10),.45),coul:BLEU_MX11});
        if(enR||T>=q(15)) etiquetteME(c,kg(1),440,520,40,{z:enR?1:zoom(T,q(15),.45),coul:BLEU_MX11});
        if(!enR){ if(T>=q(6)) rondNombreE(c,'?',330,190,54,{z:zoom(T,q(6),.5),coul:ORANGE_MX11}); }
        else {
          ligneMx11(c,[[kg(1),r(2),BLEU_MX11],[' = ',r(4)],[kg(1),r(5),BLEU_MX11]],300,170,56,T);
          if(T>=r(17)) etiquetteME(c,'même masse',300,258,40,{z:zoom(T,r(17),.45),coul:VERT_MX11});
          if(T>=r(10)) etiquetteME(c,'plus de place',250,340,36,{z:zoom(T,r(10),.45),coul:ORANGE_MX11}); }
        return; }

      if(T>=A['05-piege']){ /* le piège : 900 > 1 ? Mais 1 kg = 1 000 g : on compare avec la même unité */
        fromagerieMx11(c,T,{deco:false}); const k=i=>K('05-piege',i);
        fromagereMx11(c,20,700,1.2,{T});
        if(T>=k(0)) etiquetteME(c,'Attention au piège\u00a0!',620,60,46,{z:zoom(T,k(0),.45),coul:'#e03131'});
        ligneMx11(c,[['900',k(3),VERT_MX11],[' > ',k(6)],['1',k(9),BLEU_MX11]],620,170,72,T);
        if(T>=k(10)){ const u=lisseMx11((T-k(10))/.4); c.strokeStyle='#e03131'; c.lineWidth=8; c.beginPath(); c.moveTo(500,200); c.lineTo(500+240*u,140); c.stroke(); }
        ligneMx11(c,[[kg(1),k(11),BLEU_MX11],[' = ',k(13)],[gr(mil(1)),k(14),VERT_MX11]],620,290,64,T);
        if(T>=k(17)) etiquetteME(c,'on compare avec la même unité',620,415,44,{z:zoom(T,k(17),.45),coul:ORANGE_MX11});
        partMx11(c,450,690,150,110,{coul:'#ffe066'}); meuleMx11(c,820,690,170,110);
        etiquetteME(c,gr(900),450,535,36,{coul:VERT_MX11}); etiquetteME(c,kg(1),820,535,36,{coul:BLEU_MX11});
        return; }

      if(T>=S.r1){ /* réponse 1 : 1 kg = 1 000 g : même masse, les plateaux restent au même niveau */
        fromagerieMx11(c,T,{deco:false}); const r=i=>K('04b-reponse',i);
        fromagereMx11(c,10,700,1.1,{T});
        etagereMx11(c,120,470,380);
        const surP=T>=r(5)-.2; /* les deux objets passent sur les plateaux ENSEMBLE : un seul plateau chargé devrait pencher */
        balanceCal(c,285,380,.42,{penche:0,gauche:(c,x,y)=>{ if(surP) poidsMx11(c,x,y,.38); },droite:(c,x,y)=>{ if(surP) blocMx11(c,x,y,72,40); }});
        if(!surP){ poidsMx11(c,200,690,.8); etiquetteME(c,kg(1),200,560,36,{coul:BLEU_MX11}); blocMx11(c,390,690,110,75); etiquetteME(c,gr(mil(1)),390,560,36,{coul:VERT_MX11}); }
        if(T>=r(5)) etiquetteME(c,kg(1),163,190,40,{z:zoom(T,r(5),.45),coul:BLEU_MX11});
        if(T>=r(5)) etiquetteME(c,gr(mil(1)),407,190,40,{z:zoom(T,r(5),.45),coul:VERT_MX11});
        if(T>=r(7)) etiquetteME(c,'même masse',285,100,42,{z:zoom(T,r(7),.45),coul:ORANGE_MX11});
        if(T>=r(13)){ const u=lisseMx11((T-r(13))/.5); c.strokeStyle='#e8590c'; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.moveTo(95,302); c.lineTo(95+380*u,302); c.stroke(); c.setLineDash([]); }
        return; }

      if(T>=S.q1){ /* question 1 : une balance vide ; 1 kg d'un côté, 1 000 g de l'autre ; que se passe-t-il ? */
        fromagerieMx11(c,T,{deco:false}); const q=i=>K('04-question',i);
        fromagereMx11(c,10,700,1.1,{T});
        etagereMx11(c,120,470,380);
        if(T>=q(1)-.2) balanceCal(c,285,380,.42,{penche:0});
        if(T>=q(5)-.2) poidsMx11(c,200,690,.8);
        if(T>=q(5)) etiquetteME(c,kg(1),200,560,36,{z:zoom(T,q(5),.45),coul:BLEU_MX11});
        if(T>=q(9)-.2) blocMx11(c,390,690,110,75);
        if(T>=q(9)) etiquetteME(c,gr(mil(1)),390,560,36,{z:zoom(T,q(9),.45),coul:VERT_MX11});
        if(T>=q(15)) rondNombreE(c,'?',285,150,46,{z:zoom(T,q(15),.5),coul:ORANGE_MX11});
        return; }

      if(T>=A['03-convertir']){ /* deux unités : d'abord la même ; 1 kg = 1 000 g ; 1 000 > 900 : le morceau de 1 kg est le plus lourd */
        fromagerieMx11(c,T,{deco:false}); const k=i=>K('03-convertir',i);
        fromagereMx11(c,20,700,1.2,{T});
        ligneMx11(c,[['deux unités',k(1),ORANGE_MX11],[' → la même unité',k(7),BLEU_MX11]],620,55,44,T);
        ligneMx11(c,[[kg(1),k(9),BLEU_MX11],[' = ',k(11)],[gr(mil(1)),k(12),VERT_MX11]],620,145,60,T);
        ligneMx11(c,[[mil(1),k(16),VERT_MX11],[' > ',k(20)],['900',k(18),VERT_MX11]],620,240,60,T);
        const y1=balanceMx11(c,420,690,1.1,{txt:T>=k(12)?gr(mil(1)):kg(1)}); meuleMx11(c,420,y1,150,120,'#ffd43b',{lueur:T>=k(27)?1:0});
        const y2=balanceMx11(c,800,690,1.1,{txt:gr(900)}); partMx11(c,800,y2,150,110,{coul:'#ffe066'});
        etiquetteME(c,kg(1),420,410,44,{coul:BLEU_MX11}); etiquetteME(c,gr(900),800,410,44,{coul:VERT_MX11});
        if(T>=k(27)) etiquetteME(c,'le plus lourd\u00a0!',420,320,40,{z:zoom(T,k(27),.45),coul:ROSE_MX11});
        return; }

      if(T>=A['02-meme-unite']){ /* même unité : 300 g et 450 g ; 450 > 300 : la part de 450 g est la plus lourde */
        fromagerieMx11(c,T,{deco:false}); const k=i=>K('02-meme-unite',i);
        fromagereMx11(c,20,700,1.2,{T});
        ligneMx11(c,[['même unité',k(2),BLEU_MX11],['\u00a0: facile\u00a0!',k(5)]],620,60,50,T);
        ligneMx11(c,[['450',k(19),VERT_MX11],[' > ',k(23)],['300',k(26),VERT_MX11]],620,170,72,T);
        const y1=balanceMx11(c,420,690,1.1,{txt:T>=k(9)?gr(300):''}); if(T>=k(7)-.2) partMx11(c,420,y1,120,90);
        const y2=balanceMx11(c,800,690,1.1,{txt:T>=k(15)?gr(450):''}); if(T>=k(13)-.2) partMx11(c,800,y2,160,120,{lueur:T>=k(37)?1:0});
        if(T>=k(9)) etiquetteME(c,gr(300),420,390,48,{z:zoom(T,k(9),.45),coul:VERT_MX11});
        if(T>=k(15)) etiquetteME(c,gr(450),800,390,48,{z:zoom(T,k(15),.45),coul:VERT_MX11});
        if(T>=k(37)) etiquetteME(c,'la plus lourde',800,280,44,{z:zoom(T,k(37),.45),coul:ROSE_MX11});
        return; }

      /* la fromagerie d'Anaïs : la vache au pré par la fenêtre, les meules, le comptoir ; elle coupe une part et la pèse ; la souris près de son trou */
      const k=i=>K('01-situation',i);
      fromagerieMx11(c,T);
      ligneMx11(c,[['Anaïs',k(1),ROSE_MX11],['\u00a0: fromagère',k(4),ORANGE_MX11]],720,60,54,T);
      ligneMx11(c,[[kg(1),k(21),BLEU_MX11],[' ou ',k(23)],[gr(900),k(24),VERT_MX11],['\u00a0?',k(24),ORANGE_MX11]],800,145,50,T);
      meuleMx11(c,560,505,170,100);
      if(T>=k(6)&&T<k(8)+.3){ const u=lisseMx11((T-k(6))/.5); c.strokeStyle='#c2255c'; c.lineWidth=5; c.setLineDash([10,7]); c.beginPath(); c.moveTo(610,405); c.lineTo(610,405+100*u); c.stroke(); c.setLineDash([]); }
      const yB=balanceMx11(c,920,505,.9);
      /* la part glisse sur le comptoir depuis la meule ; à « pèse », elle s'efface du comptoir et paraît posée sur le plateau (elle ne vole jamais) */
      if(T>=k(8)){ const u0=lisseMx11((T-k(8))/.4), dis=lisseMx11((T-k(13))/.3), app=lisseMx11((T-k(13)-.3)/.35);
        if(dis<1){ c.save(); c.globalAlpha=1-dis; partMx11(c,690+(1-u0)*(-40),505,80,70,{lueur:T>=k(10)&&T<k(13)?1:0}); c.restore(); }
        if(app>0){ c.save(); c.globalAlpha=app; partMx11(c,920,yB,80,70); c.restore(); } }
      sourisMx11(c,318,690,.8,T);
      fromagereMx11(c,130,700,1.6,{T});
    } });
};
