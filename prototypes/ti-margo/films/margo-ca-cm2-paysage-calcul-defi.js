/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 48 : « L'armoire de l'infirmier », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-calcul-defi-paysage.json.
   Damien : 100 pansements, 4 patients × 8 = 32, la trousse 12, 44 utilisés, il en reste 56 ; en une ligne 100 − (4 × 8 + 12) = 56.
   Q1 : 80 gants, 6 par jour pendant 5 jours, 14 donnés : A 44, B 64, C 36 → C. Q2 : 3 flacons à 4,50 €, 2 boîtes à 6 €, billet de 50 € : A 24,50 €, B 39,50 €, C 25,50 € → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA48P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA48P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA48P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneCA48P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA48P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Une ligne de calcul dans un carton ; parts = [[t, 'texte', couleur?], …] ; sous = [k, x] : le morceau k est centré en x (sous le calcul entouré) ; anneaux = [[t, i0, i1, couleur], …] : le calcul à faire d'abord est ENTOURÉ ; renvoie les centres des morceaux et des anneaux */
function calculCA48P(c,T,parts,x,y,taille,{sous=null,anneaux=[],lueur=0,maxW=2000,fond='#fff9db'}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; let ws=parts.map(p=>c.measureText(p[1]).width), E=i=>taille*.17*(anneaux.filter(a=>a[1]===i).length+anneaux.filter(a=>a[2]+1===i).length), W=ws.reduce((a,b)=>a+b,0)+taille*.17*anneaux.length*2; const k=Math.min(1,(maxW-taille)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W*=k; }
  let xx=x-W/2; const X=parts.map((p,i)=>{ xx+=E(i); const m=xx+ws[i]/2; xx+=ws[i]; return m; }); if(sous){ const d=sous[1]-X[sous[0]]; X.forEach((m,i)=>X[i]=m+d); } const n=parts.length-1, x0=X[0]-ws[0]/2-E(0), x1=X[n]+ws[n]/2+E(n+1), R=anneaux.map(a=>[X[a[1]]-ws[a[1]]/2,X[a[2]]+ws[a[2]]/2]);
  if(T>=Math.min(...parts.map(p=>p[0]))){ const h=taille*1.6, g=x0-taille*.5, w=x1-x0+taille; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(g-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
    c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(g,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); c.textAlign='center'; c.textBaseline='middle';
    anneaux.forEach((a,i)=>{ if(T<a[0]) return; const u=Math.min(1.1,zoom(T,a[0],.4)), m=(R[i][0]+R[i][1])/2, rw=(R[i][1]-R[i][0])/2+taille*.17; c.fillStyle='#ffe8a3'; c.strokeStyle=a[3]||'#e67700'; c.lineWidth=taille*.075; c.beginPath(); c.roundRect(m-rw*u,y-taille*.65*u,2*rw*u,taille*1.3*u,taille*.5); c.fill(); c.stroke(); });
    parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||'#212529'; c.fillText(p[1],X[i],y+taille*.04); } }); }
  c.restore(); return { X, R:R.map(r=>(r[0]+r[1])/2), bas:y+taille*.8 }; }
/* La flèche qui descend du calcul entouré vers son résultat */
function descenteCA48P(c,T,t,x,y0,y1,coul='#ff922b'){ if(T<t) return; const u=entreE(T,t,t+.35), y=y0+(y1-y0)*u; c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y); c.moveTo(x-14,y-14); c.lineTo(x,y); c.lineTo(x+14,y-14); c.stroke(); c.restore(); }
/* Un PANSEMENT, (x, y) = le centre, L = sa longueur */
function pansCA48P(c,x,y,L,a=0,coul='#f4c095'){ c.save(); c.translate(x,y); c.rotate(a); const h=L*.4; c.fillStyle=coul; c.strokeStyle='#a0622d'; c.lineWidth=Math.max(1.6,L*.045); c.beginPath(); c.roundRect(-L/2,-h/2,L,h,h/2); c.fill(); c.stroke(); if(L>45||L<38){ c.fillStyle='#fff'; c.fillRect(-L*.17,-h*.36,L*.34,h*.72); } c.restore(); }
/* Une BOÎTE blanche à croix verte, (x, y) = le coin haut gauche */
function boiteCA48P(c,x,y,w,h,txt='',{coul='#2b8a3e'}={}){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.stroke(); c.fillStyle=coul; c.fillRect(x+2,y+h*.78,w-4,h*.22-2); const r=Math.min(w,h)*(txt?.13:.22), X=x+w/2, Y=y+(txt?h*.22:h*.4); c.fillRect(X-r,Y-r*.36,2*r,r*.72); c.fillRect(X-r*.36,Y-r,r*.72,2*r); if(txt) ecrire(c,txt,X,y+h*.56,h*.34,'#212529'); }
/* Un PATIENT assis dans son lit, (x, yBas) = le milieu du bas, 200 × 170 à s = 1 */
function patientCA48P(c,x,yBas,s,k=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const P=['#f1c27d','#8d5524','#e0ac69','#c68642'][k%4], C=['#5c3a1e','#16110d','#adb5bd','#2b1a10'][k%4]; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(-98,-130); c.lineTo(-98,0); c.moveTo(98,-70); c.lineTo(98,0); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-92,-118,56,74,14); c.fill(); c.stroke(); c.fillStyle=['#74c0fc','#b197fc','#8ce99a','#ffa8a8'][k%4]; c.beginPath(); c.roundRect(-56,-96,66,60,18); c.fill(); c.stroke();
  c.fillStyle=P; c.beginPath(); c.arc(-26,-122,31,0,7); c.fill(); c.fillStyle=C; c.beginPath(); c.arc(-26,-126,32,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(-18,-146,-57,-129); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-35,-118,3.6,0,7); c.arc(-15,-118,3.6,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3; c.beginPath(); c.arc(-25,-109,8,.15*Math.PI,.85*Math.PI); c.stroke(); c.fillStyle='#e7f5ff'; c.strokeStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.roundRect(-92,-62,186,46,12); c.fill(); c.stroke(); c.restore(); }
/* Une TROUSSE rouge d'infirmier, (x, y) = le centre, 250 × 170 à s = 1 */
function trousseCA48P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#ff8787'; c.lineWidth=13; c.beginPath(); c.arc(0,-66,42,Math.PI,0); c.stroke(); c.fillStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.roundRect(-120,-70,240,150,22); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,2,44,0,7); c.fill(); c.fillStyle='#e03131'; c.fillRect(-29,-7,58,18); c.fillRect(-9,-27,18,58); c.restore(); }
/* Un GANT de soin, (x, y) = le centre, h = la hauteur */
function gantCA48P(c,x,y,h,coul='#66d9e8'){ c.save(); c.translate(x,y); c.scale(h/100,h/100); c.lineJoin='round'; c.lineCap='round'; for(const [co,e] of [['#0b7285',6],[coul,0]]){ c.strokeStyle=co; c.fillStyle=co; for(const [a,b,w] of [[-19,-40,13],[-6,-47,13],[7,-45,13],[20,-36,12]]){ c.lineWidth=w+e; c.beginPath(); c.moveTo(a*.9,0); c.lineTo(a,b); c.stroke(); } c.lineWidth=13+e; c.beginPath(); c.moveTo(16,18); c.lineTo(38,-8); c.stroke(); c.beginPath(); c.roundRect(-26-e/2,-8-e/2,53+e,56+e,12); c.fill(); } c.fillStyle='#e3fafc'; c.fillRect(-25,36,51,9); c.restore(); }
/* Un FLACON, (x, yBas) = le milieu du bas, 80 × 170 à s = 1 */
function flaconCA48P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#ffd8a8'; c.strokeStyle='#a0522d'; c.lineWidth=5; c.beginPath(); c.moveTo(-17,-132); c.lineTo(17,-132); c.lineTo(17,-116); c.quadraticCurveTo(42,-106,42,-82); c.lineTo(42,-8); c.quadraticCurveTo(42,0,34,0); c.lineTo(-34,0); c.quadraticCurveTo(-42,0,-42,-8); c.lineTo(-42,-82); c.quadraticCurveTo(-42,-106,-17,-116); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.beginPath(); c.roundRect(-24,-164,48,34,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-39,-78,78,48); c.fillStyle='#e03131'; c.fillRect(-15,-58,30,9); c.fillRect(-5,-68,10,29); c.restore(); }
/* Un BILLET, (x, y) = le centre */
function billetCA48P(c,x,y,w,txt,coul='#ffc078'){ const h=w*.52; c.fillStyle=coul; c.strokeStyle='#17303f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; c.strokeRect(x-w/2+10,y-h/2+10,w-20,h-20); ecrire(c,txt,x,y+3,h*.46,'#17303f'); }
/* Les 100 pansements en 10 rangées de 10 : n1 pour les patients, n2 pour la trousse, le reste passe au vert si reste = 1 */
function centCA48P(c,x,y,p,n1,n2,reste=0){ c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-12,y-12,p*10+24,p*10+24,12); c.fill(); c.stroke(); for(let k=0;k<100;k++){ const a=x+(k%10)*p, b=y+Math.floor(k/10)*p, co=k<n1?'#74c0fc':k<n1+n2?'#ff8787':reste?'#8ce99a':'#f4c095'; pansCA48P(c,a+p/2,b+p/2,p*.86,0,co); } }

FILMS['calcul-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.915,'01-lire':9.525,'02-etapes':13.62,'03-une-ligne':7.525,'04-question':20.835,'04b-reponse':16.32,'05-question':22.975,'05b-reponse':20.775,'06-appris':10.355,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-lire':1.2,'02-etapes':1.2,'03-une-ligne':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['calcul-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-lire'), m2=M('02-etapes'), m3=M('03-une-ligne'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Damien')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqCA48P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA48P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneCA48P(c,T,mA('cherche'),"1. je cherche ce qu'on me demande",-60,105,60,CRAIE.jaune); et(mA('demande'),`combien en reste-t-il${NBSP}?`,330,215,52,ROSE);
      ligneCA48P(c,T,mA("J'écris"),"2. j'écris un calcul par étape",-60,345,60,CRAIE.jaune); if(T>=mA('calcul')) for(let k=0;k<3;k++) if(T>=mA('calcul')+k*.35){ const x=100+k*330; c.fillStyle=['#74c0fc','#ffc078','#8ce99a'][k]; c.beginPath(); c.roundRect(x-110,410,220,78,16); c.fill(); ecrire(c,'étape '+(k+1),x,451,46,'#17303f'); if(k) ecrire(c,'→',x-165,449,56,CRAIE.blanc); }
      ligneCA48P(c,T,mA('relis'),'3. je relis la question avant de répondre',-60,590,60,CRAIE.jaune,1170);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const tf=n2('trois'), tb=n2('deux'); if(T>=tf) for(let k=0;k<3;k++) flaconCA48P(c,-40+k*100,225,1.15); et(n2('quatre'),'4,50 € le flacon',60,290,42,BLEU,{maxW:290}); if(T>=tb) for(let k=0;k<2;k++) boiteCA48P(c,250+k*122,90,108,135); et(n2('six'),'6 € la boîte',365,290,42,ORANGE,{maxW:240}); if(T>=n2('billet')) billetCA48P(c,206,435,290,T>=n2('cinquante',2)?'50 €':''); et(n2('Combien'),`combien lui rend-on${NBSP}?`,206,620,52,ROSE,{lueur:1,maxW:575}); }
      else { for(let k=0;k<3;k++) flaconCA48P(c,-60+k*56,108,.58); for(let k=0;k<2;k++) boiteCA48P(c,160+k*70,32,60,76); billetCA48P(c,405,70,140,'50 €'); const tt=p2('vingt-cinq'), t24=p2('vingt-quatre');
        fo([[p2('flacons'),'3 flacons :',BLEU],[p2('treize'),' 13,50 €']],206,180,54); fo([[p2('boîtes'),'2 boîtes :',ORANGE],[p2('douze'),' 12 €']],206,280,54); fo([[p2('En'),'en tout :'],[tt,' 25,50 €',ORANGE]],206,380,54);
        fo([[p2('Cinquante',3),'50'],[p2('moins'),' − '],[p2('vingt-cinq',2),'25,50'],[t24,' = 24,50 €',VERT]],206,497,62,{maxW:575,lueur:T>=t24&&T<p2('compte')?1:0}); et(p2('compte')-.2,'✗ B : un seul de chaque',206,603,42,ROUGE); et(p2('donne')-.2,'✗ C : le prix, pas la monnaie',206,678,42,ROUGE,{maxW:575}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t80=n1('quatre-vingts'), t6=n1('six'), t5=n1('cinq'), td=n1('donne'); if(T>=t80){ boiteCA48P(c,-70,35,190,150,'80',{coul:'#1098ad'}); for(let k=0;k<2;k++) gantCA48P(c,165+k*62,110,105); } et(n1('gants'),'80 gants',385,110,50,BLEU,{maxW:220});
        for(let j=0;j<5;j++){ if(T<(j?t5+j*.1:t6)) continue; const x=-80+j*116; c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,225,106,190,12); c.fill(); c.stroke(); for(let k=0;k<6;k++) gantCA48P(c,x+30+(k%2)*44,262+Math.floor(k/2)*60,54); } et(t6,T>=t5?'6 par jour, pendant 5 jours':'6 par jour',206,470,46,ORANGE,{maxW:575}); et(td,T>=n1('quatorze')?'puis 14 donnés':'puis il en donne…',206,562,46,ROUGE); et(n1('Combien'),`combien en reste-t-il${NBSP}?`,206,660,50,ROSE,{lueur:1,maxW:575}); }
      else { const t30=p1('trente'), t44=p1('quarante-quatre'), t36=p1('trente-six'); for(let j=0;j<5;j++) for(let k=0;k<6;k++) gantCA48P(c,-72+j*68+(k%3)*20,38+Math.floor(k/3)*46,38); ecrire(c,'80 gants',385,62,46,CRAIE.blanc);
        fo([[p1('Cinq'),'5'],[p1('fois'),' × '],[p1('six'),'6'],[t30,' = 30',ORANGE]],206,175,72); fo([[p1('Plus'),'30 + '],[p1('quatorze'),'14'],[t44,' = 44',ORANGE]],206,300,72); fo([[p1('Quatre-vingts'),'80'],[p1('moins'),' − '],[p1('quarante-quatre',2),'44'],[t36,' = 36 gants',VERT]],206,430,72,{maxW:575,lueur:T>=t36&&T<p1('donne')?1:0});
        et(p1('donne')-.2,'✗ A : les gants partis',206,567,46,ROUGE); et(p1('ajoute')-.2,'✗ B : 14 ajoutés',206,662,46,ROUGE); }
    } else if(T>=l3){
      const tp=m3('parenthèses'), g=calculCA48P(c,T,[[m3('cent'),'100'],[m3('moins'),' − '],[tp,'('],[m3('quatre'),'4'],[m3('fois'),' × '],[m3('huit'),'8'],[m3('plus'),' + '],[m3('douze'),'12'],[tp,')'],[m3('Cinquante-six'),' = 56',VERT]],530,190,112,{anneaux:[[tp,2,8]],maxW:1180,lueur:T>=m3('Cinquante-six')?1:0});
      et(m3('seule'),'en une seule ligne',530,55,50,BLEU); const bas=(t,x,f,txt,coul,mw=300)=>{ if(T<t) return; descenteCA48P(c,T,t,x,295,355,{[GRIS]:'#f8f9fa',[BLEU]:'#74c0fc',[ROUGE]:'#ff8787',[VERT]:'#8ce99a'}[coul]); f(); et(t,txt,x,Array.isArray(txt)?640:632,44,coul,{maxW:mw}); };
      bas(m3('cent'),g.X[0],()=>boiteCA48P(c,g.X[0]-75,395,150,165,'100'),'la boîte',GRIS); bas(m3('huit'),g.X[4],()=>{ for(let k=0;k<4;k++) patientCA48P(c,g.X[4]-62+(k%2)*124,467+Math.floor(k/2)*102,.56,k); },'les patients',BLEU); bas(m3('douze'),g.X[7]+12,()=>trousseCA48P(c,g.X[7]+12,490,.75),'la trousse',ROUGE,195); bas(m3('Cinquante-six'),g.X[9]+22,()=>{ for(let k=0;k<8;k++) pansCA48P(c,g.X[9]-16+(k%2)*78,405+Math.floor(k/2)*46,70,0,'#8ce99a'); },['il en','reste 56'],VERT,190);
    } else if(T>=l2){
      const t32=m2('trente-deux'), t44=m2('quarante-quatre'), t56=m2('cinquante-six'); centCA48P(c,-70,105,47,T>=m2('Quatre')?Math.round(32*entreE(T,m2('Quatre'),t32+.3)):0,T>=m2('douze')-.2?Math.round(12*entreE(T,m2('douze')-.2,t44)):0,T>=t56);
      fo([[m2('Quatre'),'4'],[m2('fois'),' × '],[m2('huit'),'8'],[t32,' = 32',BLEU]],800,85,92); et(m2('patients'),'pour les patients',800,200,46,BLEU); fo([[m2('Plus'),'32 + '],[m2('douze'),'12'],[t44,' = 44',ROUGE]],800,325,92); et(m2('utilisés'),'utilisés en tout',800,440,46,ROUGE); fo([[m2('Cent'),'100'],[m2('moins'),' − '],[m2('quarante-quatre',2),'44'],[t56,' = 56',VERT]],800,560,92,{lueur:T>=t56?1:0}); et(t56+.4,'il en reste 56',800,675,46,VERT);
    } else if(T>=l1){
      const tc=m1('cent'), th=m1('huit'), tq=m1('quatre'), td=m1('douze'), tr=m1('Combien'); if(T>=tc) boiteCA48P(c,-70,35,250,185,'100'); et(m1('pansements'),'100 pansements',390,125,56,ORANGE,{maxW:380});
      for(let k=0;k<4;k++){ if(T<(k?tq+k*.1:th)) continue; const x=20+k*185; patientCA48P(c,x,455,.84,k); for(let i=0;i<8;i++) pansCA48P(c,x-60+(i%4)*40,492+Math.floor(i/4)*28,35); } et(th,T>=tq?'4 patients : 8 chacun':'8 pour chacun',300,620,56,BLEU);
      if(T>=td){ trousseCA48P(c,960,330,1.05); for(let i=0;i<12;i++) pansCA48P(c,865+(i%4)*63,452+Math.floor(i/4)*34,54); } et(td,'sa trousse : 12',960,620,54,ROUGE,{maxW:370}); et(tr,`combien en reste-t-il${NBSP}?`,895,125,50,ROSE,{lueur:1,maxW:450});
    } else { /* l'accroche */
      c.fillStyle='#e6f4f1'; c.fillRect(-120,0,1300,720); c.fillStyle='#cfe6e1'; c.fillRect(-120,330,1300,14); c.fillStyle='#b8c9d3'; c.fillRect(-120,590,1300,130); c.strokeStyle='#a3b7c2'; c.lineWidth=3; for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(-60+k*190,590); c.lineTo(-120+k*200,720); c.stroke(); }
      /* l'armoire ouverte, le lit du patient */
      c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.roundRect(700,110,440,525,12); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(716,126,408,493); for(let e=0;e<3;e++){ const y=280+e*160; c.fillStyle='#adb5bd'; c.fillRect(716,y,408,12); } for(let k=0;k<3;k++) boiteCA48P(c,732+k*130,165,112,113,'',{coul:['#2b8a3e','#1c7ed6','#e67700'][k]}); for(let k=0;k<4;k++) flaconCA48P(c,775+k*96,438,.75); for(let k=0;k<3;k++) boiteCA48P(c,732+k*130,485,112,113,'',{coul:'#e03131'}); patientCA48P(c,55,640,1.4,0);
      const b=.5+.5*Math.sin(T*2), hx=112, hy=-318-b*22; persoCA48P(c,470,695,1.08,{peau:'#6b4226',cheveux:'#16110d',haut:'#ffffff',bas:'#74c0fc',chauss:'#f8f9fa',cire:1,mains:[[-96,-260],[hx,hy]]}); boiteCA48P(c,470+hx*1.08-10,695+hy*1.08-62,104,82); pansCA48P(c,470-96*1.08-18,695-260*1.08-2,66,.3); c.fillStyle='#6b4226'; c.beginPath(); c.arc(470+hx*1.08-4,695+hy*1.08,18,0,7); c.fill(); c.fillStyle='#e03131'; c.fillRect(497,383,30,9); c.fillRect(507.5,372,9,31);
      et(m0('Damien'),'Damien',470,72,60,BLEU); et(m0('infirmier'),'infirmier',130,72,58,VERT); et(m0('pansements'),'les pansements',110,345,48,ORANGE,{maxW:360}); et(m0('armoire'),'son armoire',920,52,54,GRIS); et(m0('compte'),'il compte bien !',905,672,50,ROSE,{lueur:1});
      if(T>=m0('piqûres')){ c.save(); c.translate(110,215); c.rotate(-.35); c.fillStyle='#e7f5ff'; c.strokeStyle='#17303f'; c.lineWidth=4; c.beginPath(); c.roundRect(-60,-17,120,34,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.fillRect(-20,-14,77,28); c.beginPath(); c.moveTo(60,0); c.lineTo(112,0); c.moveTo(-60,0); c.lineTo(-98,0); c.moveTo(-98,-17); c.lineTo(-98,17); c.stroke(); c.restore(); }
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('80 gants. 6 par jour',[n1('quatre-vingts'),n1('gants'),n1('six'),n1('par'),n1('jour')]),phraseE('pendant 5 jours,',[n1('pendant'),n1('cinq'),n1('jours')]),phraseE('puis 14 donnés.',[n1('puis'),n1('quatorze'),n1('quatorze')])]; qa.jusque('Combien'); phr1.push(qa(`Combien en reste-t-il${NBSP}?`));
  const phr2=[phraseE('3 flacons à 4,50 €',[n2('trois'),n2('flacons'),n2('à'),n2('quatre'),n2('euros')]),phraseE('et 2 boîtes à 6 €.',[n2('et'),n2('deux'),n2('boîtes'),n2('à',2),n2('six'),n2('euros',2)]),phraseE('Il paie avec 50 €.',[n2('Il',2),n2('paie'),n2('avec'),n2('cinquante',2),n2('euros',3)])]; qb.jusque('Combien'); phr2.push(qb(`Combien lui rend-on${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','C',phr1,['44','64','36'],[phraseE('80 − 44 = 36',[p1('Quatre-vingts'),p1('moins'),p1('quarante-quatre',2),p1('trente-six'),p1('trente-six')])]),
    question('05-question','05b-reponse','A',phr2,['24,50 €','39,50 €','25,50 €'],[phraseE('50 − 25,50 = 24,50 €',[p2('Cinquante',3),p2('moins'),p2('vingt-cinq',2),p2('vingt-quatre'),p2('vingt-quatre'),p2('euros',5)])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-lire')-.3,'Un défi :<br>étape<br>par étape&nbsp;!');
  return { clips,FIN,titre:"L'armoire de l'infirmier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
