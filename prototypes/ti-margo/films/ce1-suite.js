/* ============================================================
   Série SUITES DE NOMBRES CE1 : dessins animés en short (ce1-suite) ET en paysage (ce1-suite-paysage, qui relit ce fichier).
   Notion du coach : suite_nombre (4 micros : continuer, trouver le pas, de 10 en 10 / de 100 en 100, défi). Nombres ≤ 1 000.
   28/11/2026, voix validées par Frédéric. D'un seul trait depuis la série CP (films/cp-suite.js, relu ici SANS y toucher :
   caseS, arcS, barreS, flecheS, aGrandS, pulseS, lettreS, finCourteS…) et films/cp-entier.js (etiquette, etincelle, entreE…).
   ⛔ Chaque nombre dit est écrit ; dessins calmes ; pendant une question, rien ne bouge sur l'ardoise.
   Les dessins sont pensés pour l'ardoise du short (1056 × 720) ; la paysage les agrandit ×1,25.
   ============================================================ */
if(typeof caseS!=='function'){ (function(){ const x=new XMLHttpRequest(); x.open('GET','films/cp-suite.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })(); }

const ORANGE_C='#e8590c', VERT_C='#2b8a3e';
/* La taille d'un nombre qui tient dans une largeur w (chiffres Segoe UI 800 ≈ 0,58 em) */
const tailleN=(s,w,h)=>Math.min(h*.6,(w*.84)/(Math.max(2,s.length)*.58));
/* Un nombre écrit chiffre par chiffre : cols[i] = la couleur du i-ème chiffre (sinon coul) ; gros[i] = son agrandissement */
function chiffresS(c,s,x,y,taille,coul='#343a40',cols={},gros={}){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=[...s].map(ch=>c.measureText(ch).width), W=ws.reduce((a,b)=>a+b,0); let x0=x-W/2;
  [...s].forEach((ch,i)=>{ ecrire(c,ch,x0+ws[i]/2,y,taille*(1+(gros[i]||0)),cols[i]||coul); x0+=ws[i]; }); }
/* Une carte nombre (comme caseS) dont on peut colorer un chiffre : idx = le rang du chiffre (0 = à gauche), u = 0 → 1 */
function caseN(c,s,x,y,w=150,z=1,{trou=false,lueur=0,coul='#343a40',idx=-1,u=0,h=w*.8,fond}={}){ if(z<=0) return;
  if(trou||idx<0){ caseS(c,s,x,y,w,z,{trou,lueur,coul,h,taille:tailleN(s,w,h),fond}); return; }
  caseS(c,'',x,y,w,z,{lueur,h,fond}); const k=Math.min(1.2,z);
  chiffresS(c,s,x,y+3,tailleN(s,w,h)*k,coul,u>0?{[idx]:ORANGE_C}:{},{[idx]:.18*Math.min(1,u)}); }
/* Une rangée de cartes : N = les textes (null = rien, '?' = trou), ts = leurs instants, o(k) = les options de la k-ième */
function rangN(c,T,xs,y,w,N,ts,o=()=>({})){ N.forEach((s,k)=>{ if(s===null||T<ts[k]) return; caseN(c,s==='?'?'':s,xs[k],y,w,zoom(T,ts[k],.5),{trou:s==='?',...o(k)}); }); }
/* Des sauts entre cartes voisines : txt, à partir des instants ts[k] (k → k+1) */
function sautsN(c,T,xs,y,txt,ts,coul=CRAIE.jaune,h=46,lettre=40){ ts.forEach((t,k)=>{ if(t===null||T<t) return;
  const tx=typeof txt==='function'?txt(k):txt; arcS(c,xs[k]+18,xs[k+1]-18,y,'',entreE(T,t,t+.4),coul,h);
  if(T>=t+.2&&tx) ecrire(c,tx,(xs[k]+xs[k+1])/2,y-h-26,lettre*zoom(T,t+.2,.5),coul); }); }

/* ---- CONTINUER : la salle de spectacle ---- */
/* Un siège de spectacle (velours rouge) et sa plaque numérotée : (x, yBas) = le bas des pieds, w = la largeur */
function siegeS(c,x,yBas,w,num,{z=1,lueur=0,coul='#343a40',trou=false,idx=-1,u=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w*1.15;
  c.save(); c.translate(x,yBas-h/2); c.scale(k,k); c.translate(-x,-(yBas-h/2));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.42*lueur})`; c.beginPath(); c.roundRect(x-w/2-20,yBas-h-20,w+40,h+30,34); c.fill(); }
  c.fillStyle='#343a40'; for(const s of [-1,1]) c.fillRect(x+s*w*.34-7,yBas-h*.16,14,h*.16);          /* les pieds */
  c.fillStyle='#c92a2a'; c.strokeStyle='#7a1414'; c.lineWidth=5;
  c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h*.7,[34,34,10,10]); c.fill(); c.stroke();                  /* le dossier */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-w/2-8,yBas-h*.36,w+16,h*.2,16); c.fill(); c.stroke(); /* l'assise */
  c.fillStyle='#5c1a1a'; for(const s of [-1,1]){ c.beginPath(); c.roundRect(x+s*(w/2+4)-10,yBas-h*.5,20,h*.3,8); c.fill(); }
  c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=4; for(const v of [-.18,.18]){ c.beginPath(); c.moveTo(x+v*w,yBas-h*.92); c.lineTo(x+v*w,yBas-h*.44); c.stroke(); }
  /* la plaque dorée */
  const pw=w*.8, ph=h*.34, py=yBas-h*.76;
  if(trou){ c.fillStyle='rgba(255,255,255,.08)'; c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.setLineDash([12,9]); c.beginPath(); c.roundRect(x-pw/2,py-ph/2,pw,ph,12); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,'?',x,py+3,ph*.75,CRAIE.jaune); }
  else { c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=5; c.beginPath(); c.roundRect(x-pw/2,py-ph/2,pw,ph,12); c.fill(); c.stroke();
    if(num) chiffresS(c,num,x,py+3,tailleN(num,pw,ph),coul,u>0?{[idx]:ORANGE_C}:{},{[idx]:.15*Math.min(1,u)}); }
  c.restore(); }
/* Les rideaux rouges de la scène, à gauche et à droite, et leur lambrequin */
function rideauxS(c,W=1056,u=1,xg=0){ if(u<=0) return; const l=78*Math.min(1,u); c.save(); c.translate(xg,0);
  for(const s of [0,1]){ const x0=s?W-l:0; c.fillStyle='#a51111'; c.fillRect(x0,0,l,720);
    c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=5; for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(x0+i*l/4,0); c.quadraticCurveTo(x0+i*l/4+(s?-8:8),360,x0+i*l/4,720); c.stroke(); } }
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(0,0); c.lineTo(W,0); c.lineTo(W,34);
  for(let i=12;i>=0;i--){ const x=W*i/12; c.quadraticCurveTo(x+W/24,58,x,34); } c.closePath(); c.fill();
  c.fillStyle='#fcc419'; for(let i=0;i<12;i++){ c.beginPath(); c.arc(W*(i+.5)/12,52,6,0,7); c.fill(); } c.restore(); }
/* Un billet de spectacle : (x, y) = le centre ; num en grand */
function billetS(c,x,y,num,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z), w=250*k, h=104*k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,24); c.fill(); }
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke();
  c.fillStyle='#1f3b2c'; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*w/2,y,h*.18,0,7); c.fill(); }
  c.strokeStyle='#e67700'; c.lineWidth=3; c.setLineDash([7,7]); c.beginPath(); c.moveTo(x-w*.22,y-h/2+8); c.lineTo(x-w*.22,y+h/2-8); c.stroke(); c.setLineDash([]);
  etincelle(c,x-w*.36,y,h*.22,'#e67700'); ecrire(c,num,x+w*.12,y+3,h*.62,'#343a40'); }

/* ---- CONTINUER (short) : le robot qui compte ---- */
/* Le robot : (x, yBas) ; ecran = ce qu'affiche son écran ; bloque (0 → 1) : il tremble, voyant rouge ; danse (0 → 1) : bras en l'air */
function robotS(c,x,yBas,s=1,{ecran='',bloque=0,danse=0,T=0,coulEcran='#8ce99a'}={}){ c.save();
  const dx=bloque>0?4*Math.sin(T*40)*bloque:0, dy=danse>0?-14*Math.abs(Math.sin(T*5))*danse:0, r=danse>0?.12*Math.sin(T*5)*danse:0;
  c.translate(x+dx,yBas+dy); c.rotate(r); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-58,-60,34,60); c.fillRect(24,-60,34,60);                                  /* les jambes */
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-70,-14,54,18,8); c.roundRect(16,-14,54,18,8); c.fill();
  const bras=(sx)=>{ const a=danse>0?sx*(-2.3+.3*Math.sin(T*6+sx))*danse+sx*(1-danse)*.25:sx*.25; c.save(); c.translate(sx*92,-210); c.rotate(a);
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-14,0,28,110,12); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,118,18,0,7); c.fill(); c.restore(); };
  bras(-1); bras(1);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(-92,-250,184,196,22); c.fill(); c.stroke(); /* le corps */
  c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(-74,-226,148,96,14); c.fill();                            /* l'écran */
  if(ecran) ecrire(c,ecran,0,-176,Math.min(62,128/(Math.max(2,ecran.length)*.58)),coulEcran);
  for(let i=0;i<3;i++){ c.fillStyle=['#ff6b6b','#ffd43b','#69db7c'][i]; c.beginPath(); c.arc(-40+i*40,-92,11,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(-70,-372,140,112,26); c.fill(); c.stroke();   /* la tête */
  c.fillStyle='#fff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*32,-318,20,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*32+(bloque>0?0:4),-316,9,0,7); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); if(danse>0){ c.arc(0,-292,22,.2,Math.PI-.2); } else { c.moveTo(-24,-283); c.lineTo(24,-283); } c.stroke();
  c.beginPath(); c.moveTo(0,-372); c.lineTo(0,-410); c.stroke();                                                        /* l'antenne */
  const voy=bloque>0?(Math.sin(T*12)>0?'#ff6b6b':'#862e2e'):'#ffd43b'; c.fillStyle=voy; c.beginPath(); c.arc(0,-418,14,0,7); c.fill();
  c.restore(); }

/* ---- LE PAS : le kangourou sur la règle géante ---- */
/* La règle : de la valeur v0 (en x1) à v1 (en x2) ; un trait par unité, un grand trait et le nombre tous les 5 */
function regleS(c,x1,x2,y,v0,v1){ const X=v=>x1+(x2-x1)*(v-v0)/(v1-v0);
  c.fillStyle='#ffd43b'; c.strokeStyle='#b08900'; c.lineWidth=5; c.beginPath(); c.roundRect(x1-30,y,x2-x1+60,92,10); c.fill(); c.stroke();
  c.strokeStyle='#5c4400'; for(let v=v0;v<=v1;v++){ const g=v%5===0; c.lineWidth=g?5:3; c.beginPath(); c.moveTo(X(v),y); c.lineTo(X(v),y+(g?40:20)); c.stroke(); }
  for(let v=v0;v<=v1;v++) if(v%5===0) ecrire(c,String(v),X(v),y+68,40,'#5c4400');
  return X; }
/* Le kangourou de profil (tourné vers la droite) : (x, yBas) = ses pieds ; s l'échelle ; pli (0 → 1) : il se ramasse avant de sauter */
function kangourouS(c,x,yBas,s=1,pli=0){ c.save(); c.translate(x,yBas); c.scale(s,s*(1-.12*pli));
  const brun='#c07a3c', fonce='#7f4a1d';
  c.fillStyle=brun; c.strokeStyle=fonce; c.lineWidth=4;
  c.beginPath(); c.moveTo(-30,-40); c.quadraticCurveTo(-110,-20,-150,10); c.quadraticCurveTo(-100,-10,-24,-18); c.fill(); c.stroke();  /* la queue */
  c.beginPath(); c.ellipse(-2,-62,40,26,-.2,0,7); c.fill(); c.stroke();                                                         /* la cuisse */
  c.beginPath(); c.moveTo(-10,-40); c.lineTo(46,-6); c.lineTo(52,2); c.lineTo(-14,2); c.closePath(); c.fill(); c.stroke();       /* le pied */
  c.beginPath(); c.ellipse(4,-118,40,62,.25,0,7); c.fill(); c.stroke();                                                         /* le corps */
  c.fillStyle='#e6b98a'; c.beginPath(); c.ellipse(20,-108,20,40,.25,0,7); c.fill();                                            /* le ventre */
  c.fillStyle=brun; c.beginPath(); c.moveTo(30,-140); c.lineTo(56,-110); c.lineTo(50,-104); c.lineTo(24,-128); c.fill(); c.stroke(); /* le bras */
  c.beginPath(); c.ellipse(36,-192,28,22,.3,0,7); c.fill(); c.stroke();                                                        /* la tête */
  c.beginPath(); c.ellipse(64,-180,20,12,.35,0,7); c.fill(); c.stroke();                                                       /* le museau */
  c.beginPath(); c.ellipse(20,-224,9,24,-.3,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(36,-226,9,24,.05,0,7); c.fill(); c.stroke(); /* les oreilles */
  c.fillStyle='#212529'; c.beginPath(); c.arc(46,-196,5,0,7); c.fill(); c.beginPath(); c.arc(80,-178,4,0,7); c.fill();
  c.restore(); }

/* ---- LE PAS (short) : la grenouille et les nénuphars ---- */
function nenupharS(c,x,y,r,num,{z=1,lueur=0,coul='#ffffff',trou=false}={}){ if(z<=0) return; r*=Math.min(1.2,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(x,y,r*1.35,r*.62,0,0,7); c.fill(); }
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,r*1.12,r*.44,0,.25,Math.PI*2-.05); c.lineTo(x,y); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=3; for(const a of [.9,1.8,2.7,3.6,4.5]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.4); c.stroke(); }
  if(trou) ecrire(c,'?',x,y+4,r*.8,CRAIE.jaune); else if(num) ecrire(c,num,x,y+4,r*(num.length>2?.62:.8),coul); }
/* La grenouille, assise : (x, yBas) ; saut (0 → 1) : pattes étirées en l'air */
function grenouilleS(c,x,yBas,s=1,saut=0,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const v='#69db7c', f='#2b8a3e'; c.fillStyle=v; c.strokeStyle=f; c.lineWidth=4;
  if(saut>.2){ for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*34,18,14,36,sx*.5,0,7); c.fill(); c.stroke(); } }
  else for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*42,-14,30,18,sx*.3,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(0,-40,52,40,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#d3f9d8'; c.beginPath(); c.ellipse(0,-28,30,22,0,0,7); c.fill();
  c.fillStyle=v; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-80,17,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#fff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-82,10,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*26,-82,5,0,7); c.fill(); }
  c.strokeStyle=f; c.lineWidth=4; c.beginPath(); c.arc(0,-50,22,.3,Math.PI-.3); c.stroke();
  c.restore(); }
/* L'eau de la mare : une bande bleue avec des vaguelettes */
function mareS(c,y,h,T){ c.fillStyle='#1c7ed6'; c.globalAlpha=.55; c.beginPath(); c.roundRect(20,y,1016,h,40); c.fill(); c.globalAlpha=1;
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(let i=0;i<7;i++){ const x=80+i*140+10*Math.sin(T+i), yy=y+30+(i%3)*(h-60)/2; c.beginPath(); c.moveTo(x,yy); c.quadraticCurveTo(x+20,yy-8,x+40,yy); c.stroke(); } }

/* ---- DE 10 EN 10, DE 100 EN 100 : autocollants, cartons, ascenseur ---- */
/* Une planche de 10 autocollants étoiles (2 rangées de 5) : (x, y) = le centre */
function plancheS(c,x,y,s=1,z=1,lueur=0){ if(z<=0) return; s*=Math.min(1.2,z); c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-140,-80,280,160,26); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-124,-64,248,128,14); c.fill(); c.stroke();
  const C=['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#da77f2'];
  for(let i=0;i<10;i++){ const cx=-96+(i%5)*48, cy=-28+Math.floor(i/5)*56; etincelle(c,cx,cy,22,C[i%5]); }
  c.restore(); }
/* Un carton de 100 bouteilles : (x, y) = le centre ; « 100 » écrit dessus */
function cartonS(c,x,y,s=1,z=1,lueur=0){ if(z<=0) return; s*=Math.min(1.2,z); c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-74,-62,148,124,20); c.fill(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(-62,-46,124,92,6); c.fill(); c.stroke();
  c.strokeStyle='#8a5a2b'; c.beginPath(); c.moveTo(-62,-26); c.lineTo(62,-26); c.stroke();
  for(let i=0;i<5;i++){ c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-50+i*22,-62,12,30,4); c.fill(); c.fillStyle='#1864ab'; c.fillRect(-48+i*22,-68,8,8); }
  ecrire(c,'100',0,12,44,'#5c2e0e'); c.restore(); }
/* Le camion de livraison (vers la droite) : (x, yBas) */
function camionS(c,x,yBas,s=1,T=0,roule=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#1971c2'; c.strokeStyle='#0b3d6e'; c.lineWidth=5; c.beginPath(); c.roundRect(-170,-170,220,130,10); c.fill(); c.stroke(); /* la caisse */
  ecrire(c,'100',-60,-104,54,'#fff');
  c.fillStyle='#fab005'; c.strokeStyle='#a36a00'; c.beginPath(); c.moveTo(56,-40); c.lineTo(56,-130); c.lineTo(116,-130); c.lineTo(150,-80); c.lineTo(150,-40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(70,-120); c.lineTo(110,-120); c.lineTo(134,-84); c.lineTo(70,-84); c.closePath(); c.fill();
  for(const u of [-120,0,110]){ c.fillStyle='#212529'; c.beginPath(); c.arc(u,-34,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(u,-34,11,0,7); c.fill();
    if(roule>0){ c.strokeStyle='#495057'; c.lineWidth=4; const a=T*8; c.beginPath(); c.moveTo(u+Math.cos(a)*22,-34+Math.sin(a)*22); c.lineTo(u-Math.cos(a)*22,-34-Math.sin(a)*22); c.stroke(); } }
  c.restore(); }
/* L'immeuble et sa cage d'ascenseur : x = le milieu, de yBas à yHaut ; cabine à la hauteur yc */
function immeubleS(c,x,yBas,yHaut,w,yc,lueur=0){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yHaut,w,yBas-yHaut,10); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; for(let y=yHaut+30;y<yBas-40;y+=60) for(const s of [-1,1]){ c.globalAlpha=.6; c.fillRect(x+s*w*.33-14,y,28,32); c.globalAlpha=1; }
  c.fillStyle='#212529'; c.fillRect(x-w*.18,yHaut+12,w*.36,yBas-yHaut-12);              /* la cage */
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(x,yHaut+12); c.lineTo(x,yc-40); c.stroke(); /* le câble */
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w*.2-12,yc-52,w*.4+24,104,16); c.fill(); }
  c.fillStyle='#f08c00'; c.strokeStyle='#a35a00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.16,yc-40,w*.32,80,8); c.fill(); c.stroke();
  c.fillStyle='#ffe8cc'; c.fillRect(x-w*.1,yc-28,w*.2,40); }

/* ---- DÉFI : coureurs à dossard, plante qui double, intrus ---- */
/* Un coureur de face : (x, yBas) ; num = son dossard ('' : dossard blanc, '?' : trou) ; T fait courir sur place */
function coureurS(c,x,yBas,s,maillot,num,{T=0,court=1,lueur=0,coul='#343a40',sansDossard=false,trou=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const p=court*Math.sin(T*9+x*.03);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-140,92,150,0,0,7); c.fill(); }
  c.strokeStyle='#8d5524'; c.lineWidth=16; c.lineCap='round';
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*16,-90); c.lineTo(sx*20,-46+sx*p*10); c.lineTo(sx*18,-6+sx*p*6); c.stroke(); }  /* les jambes */
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-36,-104,72,30,10); c.fill();                       /* le short */
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*40,-200); c.lineTo(sx*62,-150-sx*p*14); c.lineTo(sx*52,-112-sx*p*10); c.stroke(); } /* les bras */
  c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-44,-214,88,116,18); c.fill(); c.stroke();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(0,-246,32,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-262,30,Math.PI,0); c.fill();
  c.fillStyle='#fff'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*11,-246,5,0,7); c.fill(); }
  c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(0,-238,11,.3,Math.PI-.3); c.stroke();
  if(!sansDossard){ /* le dossard */
    if(trou){ c.fillStyle='rgba(255,255,255,.15)'; c.strokeStyle=CRAIE.jaune; c.lineWidth=4; c.setLineDash([9,7]); c.beginPath(); c.roundRect(-40,-196,80,62,8); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,'?',0,-163,46,CRAIE.jaune); }
    else { c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-196,80,62,8); c.fill(); c.stroke(); if(num) ecrire(c,num,0,-163,tailleN(num,80,62)*.98,coul); } }
  c.restore(); }
/* Un dossard seul qui s'envole : (x, y), angle a */
function dossardVoleS(c,x,y,a,num,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-40,-31,80,62,8); c.fill(); c.stroke(); ecrire(c,num,0,2,tailleN(num,80,62)*.98,'#343a40'); c.restore(); }
/* Le vent : des traits blancs qui filent */
function ventS(c,T,u=1,x0=0,x1=1056,y0=60,y1=300){ if(u<=0) return; c.strokeStyle=`rgba(248,249,250,${.6*Math.min(1,u)})`; c.lineWidth=5; c.lineCap='round';
  for(let i=0;i<6;i++){ const y=y0+(y1-y0)*i/5, x=x0+((T*420+i*190)%(x1-x0)); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+50,y-14,x+110,y); c.stroke(); } }
/* La piste du stade : une bande ocre et ses couloirs */
function pisteS(c,y,h=110){ c.fillStyle='#c2553a'; c.fillRect(0,y,1056,h); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4; for(let i=1;i<3;i++){ c.beginPath(); c.moveTo(0,y+h*i/3); c.lineTo(1056,y+h*i/3); c.stroke(); } }
/* Une plante en pot avec n feuilles : (x, yBas) ; s l'échelle */
function planteS(c,x,yBas,n,s=1,z=1,lueur=0){ if(z<=0) return; s*=Math.min(1.2,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-120,95,130,0,0,7); c.fill(); }
  const h=60+Math.min(150,n*9);
  c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-50); c.lineTo(0,-50-h); c.stroke();
  for(let i=0;i<n;i++){ const sx=i%2?1:-1, y=-58-(h-12)*(Math.floor(i/2)+.5)/Math.ceil(n/2), l=n>16?22:(n>8?28:34);
    c.fillStyle=i%3===0?'#51cf66':'#40c057'; c.save(); c.translate(0,y); c.rotate(sx*(.9+(i%4)*.12)); c.beginPath(); c.ellipse(0,-l*.55,l*.32,l*.6,0,0,7); c.fill(); c.restore(); }
  c.fillStyle='#e8590c'; c.strokeStyle='#a33d07'; c.lineWidth=4; c.beginPath(); c.moveTo(-46,-56); c.lineTo(46,-56); c.lineTo(34,0); c.lineTo(-34,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c94a08'; c.fillRect(-50,-62,100,14); c.restore(); }
/* Une loupe : (x, y) = le centre du verre */
function loupeS(c,x,y,r=60){ c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x+r*.7,y+r*.7); c.lineTo(x+r*1.5,y+r*1.5); c.stroke();
  c.fillStyle='rgba(165,216,255,.25)'; c.strokeStyle='#adb5bd'; c.lineWidth=10; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }
/* Une pastille ronde numérotée (1, 2, 3) */
function pastilleS(c,s,x,y,r,coul,z=1){ if(z<=0) return; r*=Math.min(1.2,z); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); ecrire(c,s,x,y+2,r*1.15,'#1f3b2c'); }
/* Les mêmes sauts, mais SOUS les cartes (arcs retournés) ; le texte en dessous */
function sautsBasN(c,T,xs,y,txt,ts,coul=CRAIE.jaune,h=40,lettre=40){ ts.forEach((t,k)=>{ if(t===null||T<t) return;
  c.save(); c.translate(0,2*y); c.scale(1,-1); arcS(c,xs[k]+18,xs[k+1]-18,y,'',entreE(T,t,t+.4),coul,h); c.restore();
  const tx=typeof txt==='function'?txt(k):txt; if(T>=t+.2&&tx) ecrire(c,tx,(xs[k]+xs[k+1])/2,y+h+30,lettre*zoom(T,t+.2,.5),coul); }); }
/* Une pilule (« +10 », « −100 », « ×2 ») : le texte dans un ovale à sa taille */
function piluleS(c,txt,x,y,T,t0,coul=CRAIE.jaune,taille=50){ if(T<t0) return; const k=zoom(T,t0,.5), t=taille*k; c.font=`800 ${t}px "Segoe UI"`;
  const w=c.measureText(txt).width+t*.9, h=t*1.35; c.fillStyle='rgba(31,59,44,.85)'; c.strokeStyle=coul; c.lineWidth=4;
  c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,x,y+2,t,coul); }

/* ---- Le SHORT (1080 × 1920), même plan que les shorts CP (cp-suite-avant.js) : accroche → question (8 s) → réponse → « À toi » → fin.
   ⭐ La question se joue SUR l'ardoise ; la carte est à droite sous l'ardoise (carteCoteE), Ti Margo petit à gauche (tiMargoCoteE).
   cfg = { DUR, titre, ceinture, dessiner(c,T,S), choix, bonne, phrase(S), reponse(S), mini(S) → [t, html, lignes de l'ardoise] } ---- */
function filmShortCE1(outils,cfg){
  const {DUR}=cfg;
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot,marque}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finCourteS();
  const S={A,m:mot,acc,q,r,com,f}, finTitre=marque('00-accroche',1)-.08;
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const L=['A','B','C'], l=L.map(x=>lettreS(A,'01-question',x)), lR=lettreS(A,'01b-reponse',L[cfg.bonne]).t;
  const [tm,html,lignes]=cfg.mini(S); poserMiniature(outils,tm,html,ardoiseMini(lignes));
  const tRep=mot('02-commentaire','Réponds');
  return { clips,FIN,titre:cfg.titre,ceinture:cfg.ceinture||0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:cfg.bonne,tBon:lR-r,
      phrase:cfg.phrase(S),pause:pauseQ,choix:cfg.choix.map((s,k)=>[s,l[k].t-q,l[k].apres-q]),
      tete:[[r+.1,'Réponse '],[lR,L[cfg.bonne]+' !']],reponse:cfg.reponse(S),suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); cfg.dessiner(tab.c,T,S); tab.maj();
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<com) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.fier();
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
}
