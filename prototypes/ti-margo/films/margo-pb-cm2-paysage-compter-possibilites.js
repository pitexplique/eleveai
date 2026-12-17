/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 53 : « Les couleurs de la maquilleuse », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-compter-possibilites-paysage.json.
   Olivia : 3 couleurs pour les yeux, 2 pour les lèvres : tableau, 3 × 2 = 6 ; arbre, 2 + 2 + 2 = 3 × 2.
   Q1 : 4 perruques, 5 chapeaux : A 20, B 9, C 40 → A. Q2 : 3 masques, 2 capes, 4 paires de bottes : A 9, B 24, C 6 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB53P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB53P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB53P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePB53P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB53P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
const YEUXPB53P=[['bleu','#1c7ed6'],['vert','#2f9e44'],['doré','#e0a100']], LEVPB53P=[['rouge','#e03131'],['rose','#f06595']];
/* Le visage d'une FÉE : (x, y) = le centre, r = le rayon ; yeux, lev = les couleurs (null = pas maquillé) */
function feePB53P(c,x,y,r,yeux,lev){ c.save(); c.translate(x,y); c.scale(r/100,r/100); c.lineJoin='round'; c.lineCap='round'; c.fillStyle='#8a4b1f'; c.beginPath(); c.ellipse(0,-4,104,104,0,Math.PI,0); c.lineTo(104,62); c.quadraticCurveTo(84,82,70,50); c.lineTo(-70,50); c.quadraticCurveTo(-84,82,-104,62); c.closePath(); c.fill(); c.fillStyle='#f6cfa4'; c.strokeStyle='#b07a48'; c.lineWidth=4; c.beginPath(); c.ellipse(0,10,78,86,0,0,7); c.fill(); c.stroke(); c.fillStyle='#8a4b1f'; c.beginPath(); c.moveTo(-76,-2); c.quadraticCurveTo(-60,-84,0,-82); c.quadraticCurveTo(60,-84,76,-2); c.quadraticCurveTo(36,-48,0,-46); c.quadraticCurveTo(-36,-48,-76,-2); c.fill();
  for(const s of [-1,1]){ if(yeux){ c.fillStyle=yeux; c.beginPath(); c.ellipse(s*32,-4,30,24,0,Math.PI,0); c.quadraticCurveTo(s*32,8,s*32-30,-4); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.ellipse(s*32,6,19,13,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(s*32,6,9,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(s*32,10,21,Math.PI*1.12,Math.PI*1.88); c.stroke(); }
  c.fillStyle=lev||'#d89a78'; c.beginPath(); c.moveTo(-32,54); c.quadraticCurveTo(-14,38,0,48); c.quadraticCurveTo(14,38,32,54); c.quadraticCurveTo(0,86,-32,54); c.fill(); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-32,54); c.quadraticCurveTo(0,62,32,54); c.stroke(); c.restore(); }
/* Une PERRUQUE de couleur, (x, y) = le haut du front ; un CHAPEAU n° k posé au même point */
function perruquePB53P(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-52,62); for(const [a,b] of [[-70,40],[-72,8],[-58,-22],[-30,-40],[0,-46],[30,-40],[58,-22],[72,8],[70,40]]) c.quadraticCurveTo(a*1.13,b-12,a,b); c.quadraticCurveTo(72,66,52,62); c.quadraticCurveTo(50,8,0,4); c.quadraticCurveTo(-50,8,-52,62); c.closePath(); c.fill(); c.stroke(); c.restore(); }
function chapeauPB53P(c,x,y,s,k){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#212529'; c.lineWidth=4; c.lineJoin='round'; const bord=(w,col)=>{ c.fillStyle=col; c.beginPath(); c.ellipse(0,0,w,11,0,0,7); c.fill(); c.stroke(); };
  if(k===0){ bord(66,'#343a40'); c.beginPath(); c.roundRect(-36,-66,72,66,5); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-34,-18,68,13); }
  if(k===1){ bord(74,'#9775fa'); c.beginPath(); c.moveTo(-40,-2); c.lineTo(6,-92); c.lineTo(40,-2); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(2,-34,8,0,7); c.fill(); }
  if(k===2){ c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(-46,4); c.lineTo(-52,-52); c.lineTo(-24,-26); c.lineTo(0,-64); c.lineTo(24,-26); c.lineTo(52,-52); c.lineTo(46,4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-14,7,0,7); c.fill(); }
  if(k===3){ c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(-48,0); c.quadraticCurveTo(-44,-58,0,-58); c.quadraticCurveTo(44,-58,48,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(6,-8); c.quadraticCurveTo(60,-18,88,2); c.quadraticCurveTo(50,10,6,4); c.closePath(); c.fill(); c.stroke(); }
  if(k===4){ bord(78,'#e8b878'); c.beginPath(); c.moveTo(-38,-2); c.quadraticCurveTo(-36,-54,0,-46); c.quadraticCurveTo(36,-54,38,-2); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8a4b1f'; c.fillRect(-37,-15,74,10); } c.restore(); }
/* Une TÊTE avec sa perruque et son chapeau, (x, y) = le centre du visage */
function tetePB53P(c,x,y,s,coul,k){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f1c27d'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.arc(0,14,44,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-15,12,6,0,7); c.arc(15,12,6,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.beginPath(); c.arc(0,24,14,.15*Math.PI,.85*Math.PI); c.stroke(); perruquePB53P(c,0,-14,.86,coul); chapeauPB53P(c,0,-38,.74,k); c.restore(); }
/* MASQUE n° k, CAPE, paire de BOTTES : (x, y) = le centre */
function masquePB53P(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-60,-22); c.quadraticCurveTo(-30,-34,0,-18); c.quadraticCurveTo(30,-34,60,-22); c.quadraticCurveTo(60,30,26,28); c.quadraticCurveTo(8,26,0,10); c.quadraticCurveTo(-8,26,-26,28); c.quadraticCurveTo(-60,30,-60,-22); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; for(const k of [-28,28]){ c.beginPath(); c.ellipse(k,-1,14,9,k<0?.2:-.2,0,7); c.fill(); c.stroke(); } c.restore(); }
function capePB53P(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-24,-52); c.quadraticCurveTo(0,-38,24,-52); c.quadraticCurveTo(38,0,60,48); c.quadraticCurveTo(40,38,30,54); c.quadraticCurveTo(14,40,0,54); c.quadraticCurveTo(-14,40,-30,54); c.quadraticCurveTo(-40,38,-60,48); c.quadraticCurveTo(-38,0,-24,-52); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-44,8,0,7); c.fill(); c.stroke(); c.restore(); }
function bottesPB53P(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=s<.4?7:4; c.lineJoin='round'; for(const d of [-46,8]){ c.beginPath(); c.moveTo(d,-46); c.lineTo(d+28,-46); c.lineTo(d+28,14); c.quadraticCurveTo(d+50,18,d+48,42); c.lineTo(d,42); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
const PERPB53P=['#e03131','#1c7ed6','#f08c00','#ae3ec9'], MASPB53P=['#e03131','#2f9e44','#4263eb'], CAPPB53P=['#c92a2a','#1971c2'], BOTPB53P=['#e8590c','#1c7ed6','#f1c40f','#7048e8'];
/* Le TABLEAU des fées : lignes = les yeux, colonnes = les lèvres ; quand(i, j) = l'instant de la case, tl, tc = les instants des lignes et des colonnes ; lig = la ligne éclairée */
function tableauPB53P(c,T,tg,tl,tc,quand,lig=-1){ const x0=-70, y0=40, l=230, w=235, e=100, h=175; if(T>=tg){ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0,y0,l+2*w,e+3*h); }
  if(lig>=0){ c.fillStyle='rgba(255,212,59,.35)'; c.fillRect(x0,y0+e+lig*h,l+2*w,h); }
  YEUXPB53P.forEach(([n,co],i)=>{ if(T<tl[i]) return; const y=y0+e+(i+.5)*h; c.fillStyle=co; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x0+18,y-38,l-36,76,18); c.fill(); c.stroke(); ecrire(c,n,x0+l/2,y+2,50,'#fff'); });
  LEVPB53P.forEach(([n,co],j)=>{ if(T<tc[j]) return; const x=x0+l+(j+.5)*w; c.fillStyle=co; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x-95,y0+14,190,72,18); c.fill(); c.stroke(); ecrire(c,n,x,y0+52,50,'#fff'); });
  for(let i=0;i<3;i++) for(let j=0;j<2;j++) if(T>=quand(i,j)) feePB53P(c,x0+l+(j+.5)*w,y0+e+(i+.5)*h,74*Math.min(1,zoom(T,quand(i,j),.3)),YEUXPB53P[i][1],LEVPB53P[j][1]);
  if(T>=tg){ c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); for(let i=0;i<=4;i++){ const y=i?y0+e+(i-1)*h:y0; c.moveTo(x0,y); c.lineTo(x0+l+2*w,y); } for(const x of [x0,x0+l,x0+l+w,x0+l+2*w]){ c.moveTo(x,y0); c.lineTo(x,y0+e+3*h); } c.stroke(); } }
/* Une BRANCHE d'arbre, de haut en bas ou de gauche à droite */
function branchePB53P(c,x1,y1,x2,y2,e=6,co='#f8f9fa'){ c.strokeStyle=co; c.lineWidth=e; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }

FILMS['compter-possibilites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.065,'01-tableau':12.575,'02-multiplier':8.735,'03-pourquoi':10.355,'04-question':18.725,'04b-reponse':11.885,'05-question':20.345,'05b-reponse':12.97,'06-appris':10.21,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-multiplier':1.2,'03-pourquoi':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['compter-possibilites'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-tableau'), m2=M('02-multiplier'), m3=M('03-pourquoi'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Olivia')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPB53P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB53P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const tT=mA('tableau'), tA=mA('arbre'), tC=mA('choix'), tX=mA('multiplie'); lignePB53P(c,T,tT,'un tableau ou un arbre',-30,90,64,CRAIE.jaune);
      if(T>=tT){ const x=150, y=160, w=72, h=50; c.fillStyle='rgba(255,255,255,.1)'; c.fillRect(x,y,3*w,4*h); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); for(let i=0;i<5;i++){ c.moveTo(x,y+i*h); c.lineTo(x+3*w,y+i*h); } for(let j=0;j<4;j++){ c.moveTo(x+j*w,y); c.lineTo(x+j*w,y+4*h); } c.stroke(); for(let i=0;i<3;i++){ c.fillStyle=YEUXPB53P[i][1]; c.fillRect(x+16,y+h*(i+1)+13,40,24); for(let j=0;j<2;j++) ecrire(c,'✔',x+w*(j+1.5),y+h*(i+1.5)+2,34,CRAIE.ok); } for(let j=0;j<2;j++){ c.fillStyle=LEVPB53P[j][1]; c.fillRect(x+w*(j+1)+16,y+13,40,24); } }
      if(T>=tA) for(let i=0;i<3;i++){ const yy=185+i*75; branchePB53P(c,620,260,750,yy); for(let j=0;j<2;j++){ branchePB53P(c,750,yy,880,yy-18+j*36,5); c.fillStyle=LEVPB53P[j][1]; c.beginPath(); c.arc(890,yy-18+j*36,13,0,7); c.fill(); } c.fillStyle=YEUXPB53P[i][1]; c.beginPath(); c.arc(750,yy,20,0,7); c.fill(); }
      if(T>=tA){ c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(620,260,14,0,7); c.fill(); }
      lignePB53P(c,T,tC,'un choix, PUIS un autre :',-30,465,64,CRAIE.jaune); if(T>=tX-.1) lignePB53P(c,T,tX-.1,'je multiplie',845,465,58,CRAIE.ok,275);
      fo([[tX,'3'],[tX,' × '],[tX,'2'],[tX+.4,' = 6',VERT]],528,610,92,{lueur:1});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const tm=n2('masques'), tc2=n2('capes'), tb=n2('bottes'); if(!rep){ if(T>=n2('trois')) for(let k=0;k<3;k++) masquePB53P(c,-40+k*118,90,.84,MASPB53P[k]); et(n2('trois'),'3 masques',385,90,44,BLEU,{maxW:212}); if(T>=n2('deux')) for(let k=0;k<2;k++) capePB53P(c,15+k*130,235,.95,CAPPB53P[k]); et(n2('deux'),'2 capes',385,235,44,VERT,{maxW:212});
        if(T>=n2('quatre')) for(let k=0;k<4;k++) bottesPB53P(c,-58+k*84,385,.68,BOTPB53P[k]); et(n2('quatre'),['4 paires','de bottes'],385,385,42,ORANGE,{maxW:212});
        et(n2('prend')+.2,'un objet de chaque sorte',205,515,46,BLEU,{maxW:575}); et(n2('Combien'),`combien de costumes${NBSP}?`,205,630,48,ROSE,{lueur:1,maxW:540}); }
      else { const t3=p2('Trois'), td=p2('deux'), t4=p2('quatre'), X=205, xm=i=>X+(i-1)*196, xc=(i,j)=>xm(i)+(j-.5)*98, xb=(i,j,k)=>xc(i,j)+(k-1.5)*23.5; 
        for(let i=0;i<3;i++){ if(T>=t3) branchePB53P(c,X,22,xm(i),78); for(let j=0;j<2;j++){ if(T>=td) branchePB53P(c,xm(i),95,xc(i,j),185,5); if(T>=t4+i*.12) for(let k=0;k<4;k++) branchePB53P(c,xc(i,j),215,xb(i,j,k),292,3); } }
        for(let i=0;i<3;i++){ if(T>=t3) masquePB53P(c,xm(i),86,.62,MASPB53P[i]); for(let j=0;j<2;j++){ if(T>=td) capePB53P(c,xc(i,j),200,.5,CAPPB53P[j]); if(T>=t4+i*.12) for(let k=0;k<4;k++) bottesPB53P(c,xb(i,j,k),302,.2,BOTPB53P[k]); } }
        fo([[t3,'3'],[p2('fois'),' × '],[td,'2'],[p2('six'),' = 6',ORANGE]],205,374,58); fo([[p2('six',2),'6'],[p2('fois',2),' × '],[p2('quatre',2),'4'],[p2('vingt-quatre'),' = 24',VERT]],205,493,66,{lueur:T>=p2('vingt-quatre')&&T<p2('A')?1:0});
        et(p2('ajoute'),'✗ A : 3 + 2 + 4',205,604,42,ROUGE); et(p2('oublie')-.2,'✗ C : bottes oubliées',205,678,42,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ if(T>=n1('quatre')) for(let k=0;k<4;k++) perruquePB53P(c,-5+k*140,85,.88,PERPB53P[k]); et(n1('quatre'),'4 perruques',205,195,50,BLEU); if(T>=n1('cinq')) for(let k=0;k<5;k++) chapeauPB53P(c,-35+k*119,345,.64,k); et(n1('cinq'),'5 chapeaux',205,415,50,ORANGE);
        et(n1('une'),'une perruque ET un chapeau',205,530,44,VERT,{maxW:575}); et(n1('Combien'),`combien de têtes${NBSP}?`,205,640,50,ROSE,{lueur:1}); }
      else { const x0=-90, y0=15, l=90, w=100, e=78, h=86, t1=p1('cinq'), tq=p1('Quatre'); if(T>=p1('chaque')){ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0,y0,l+5*w,e+4*h); for(let i=0;i<4;i++) perruquePB53P(c,x0+l/2,y0+e+(i+.5)*h-6,.46,PERPB53P[i]); }
        if(T>=t1) for(let k=0;k<5;k++) chapeauPB53P(c,x0+l+(k+.5)*w,y0+63,.55,k);
        for(let i=0;i<4;i++) for(let k=0;k<5;k++) if(T>=(i?tq-.35+i*.4:t1+.15)+k*.08) tetePB53P(c,x0+l+(k+.5)*w,y0+e+(i+.5)*h+12,.45,PERPB53P[i],k);
        if(T>=p1('chaque')){ c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); for(let i=0;i<=5;i++){ const y=i?y0+e+(i-1)*h:y0; c.moveTo(x0,y); c.lineTo(x0+l+5*w,y); } for(let k=0;k<=6;k++){ const x=k?x0+l+(k-1)*w:x0; c.moveTo(x,y0); c.lineTo(x,y0+e+4*h); } c.stroke(); }
        fo([[tq,'4'],[p1('fois'),' × '],[p1('cinq',2),'5'],[p1('vingt'),' = 20',VERT]],205,508,68,{lueur:T>=p1('vingt')&&T<p1('B')?1:0}); et(p1('ajoute')-.2,'✗ B : 4 + 5',205,604,42,ROUGE); et(p1('compte'),'✗ C : tout compté 2 fois',205,680,40,ROUGE,{maxW:560}); }
    } else if(T>=l3){
      const t1=m3('couleur'), t2=m3('deux'), tp=[m3('deux',2),m3('deux',3),m3('deux',4)]; if(T>=t1-.8){ for(let i=0;i<3;i++){ const y=130+i*230; branchePB53P(c,-55,360,130,y,8); } c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(-55,360,20,0,7); c.fill(); }
      YEUXPB53P.forEach(([n,co],i)=>{ const y=130+i*230, te=t1-.4+i*.25; if(T>=t2+i*.15) for(let j=0;j<2;j++){ const yy=y+(j?55:-55); branchePB53P(c,210,y,420,yy,7,LEVPB53P[j][1]); feePB53P(c,475,yy,50,co,LEVPB53P[j][1]); } if(T>=te){ c.fillStyle=co; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(75,y-40,175,80,18); c.fill(); c.stroke(); ecrire(c,n,162,y+2,50,'#fff'); } if(T>=tp[i]) ecrire(c,'2',585,y,92,CRAIE.jaune); });
      et(m3('chaque'),['pour chaque couleur',`des yeux :`],890,105,46,BLEU,{maxW:500}); et(m3('choix')-.2,['2 choix pour','les lèvres'],890,255,50,ROSE);
      fo([[tp[0],'2'],[m3('plus'),' + '],[tp[1],'2'],[m3('plus',2),' + '],[tp[2],'2']],890,430,84); fo([[m3("c'est"),'= '],[m3('trois'),'3'],[m3('fois'),' × '],[m3('deux',5),'2']],890,590,92,{lueur:T>=m3('deux',5)?1:0});
    } else if(T>=l2){
      const tl=m2('lignes'), t6=m2('six'); tableauPB53P(c,T,l2,[l2,l2,l2],[l2,l2],()=>l2-1,T>=tl&&T<m2('Trois',2)?Math.min(2,Math.floor((T-tl)/.45)):-1);
      et(m2('case')-.2,['1 case =','1 maquillage'],905,118,50,BLEU); et(m2('Trois'),['3 lignes','de 2 cases'],905,282,54,ORANGE); fo([[m2('Trois',2),'3'],[m2('fois'),' × '],[m2('deux',2),'2'],[t6,' = 6',VERT]],905,456,90,{lueur:T>=t6?1:0}); et(m2('maquillages'),['maquillages','différents'],905,630,50,VERT);
    } else if(T>=l1){
      const tg=m1('tableau'); tableauPB53P(c,T,tg-.3,[m1('bleu'),m1('vert'),m1('doré')],[m1('rouge'),m1('rose')],(i,j)=>tg+.25+(i*2+j)*.22);
      et(m1('trois'),['3 couleurs','pour les yeux'],910,130,54,BLEU); et(m1('deux'),['2 couleurs','pour les lèvres'],910,310,54,ROSE); et(m1('Combien'),['combien de',`maquillages${NBSP}?`],910,500,56,ORANGE,{lueur:1}); et(tg,'un tableau',910,645,54,VERT);
    } else { /* l'accroche */
      c.fillStyle='#ffe3e3'; c.fillRect(-120,0,1300,720); c.fillStyle='#b5835a'; c.fillRect(-120,600,1300,120); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-70,95,400,400,24); c.fill(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(-30,135,320,320,14); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=10; c.beginPath(); c.moveTo(10,300); c.lineTo(130,170); c.moveTo(60,330); c.lineTo(160,220); c.stroke();
      for(let k=0;k<20;k++){ const q4=Math.floor(k/5), u=(k%5)/5, p=[[-50+360*u,115],[310,115+360*u],[310-360*u,475],[-50,475-360*u]][q4]; c.fillStyle=`rgba(255,236,153,${.35+.15*Math.sin(T*2+k)})`; c.beginPath(); c.arc(p[0],p[1],24,0,7); c.fill(); c.fillStyle='#fff3bf'; c.strokeStyle='#e0a100'; c.lineWidth=3; c.beginPath(); c.arc(p[0],p[1],13,0,7); c.fill(); c.stroke(); }
      c.fillStyle='#7a4f1f'; c.fillRect(-100,515,460,26); c.fillRect(-85,541,20,110); c.fillRect(325,541,20,110); for(const [x,co] of [[-60,'#1c7ed6'],[5,'#2f9e44'],[70,'#f1c40f']]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-27,494,54,21,5); c.fill(); c.fillStyle=co; c.beginPath(); c.ellipse(x,497,19,7,0,0,7); c.fill(); } for(const [x,co] of [[150,'#e03131'],[195,'#f06595']]){ c.fillStyle='#495057'; c.fillRect(x-9,478,18,37); c.fillStyle=co; c.beginPath(); c.moveTo(x-7,478); c.lineTo(x-7,460); c.lineTo(x+7,452); c.lineTo(x+7,478); c.fill(); }
      const s=1.0, xa=490, ya=700; persoPB53P(c,xa,ya,s,{peau:'#ff922b',cheveux:'#e8590c',haut:'#ff922b',bas:'#e8590c',mains:[[-72,-235],[72,-235]]}); c.save(); c.translate(xa,ya); c.scale(s,s); c.fillStyle='#ff922b'; c.strokeStyle='#212529'; c.lineWidth=4; for(const d of [-1,1]){ c.beginPath(); c.arc(d*31,-489,15,0,7); c.fill(); c.stroke(); } c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-427,24,16,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-7,-438); c.lineTo(7,-438); c.lineTo(0,-429); c.fill(); c.lineWidth=4; c.beginPath(); c.arc(0,-427,10,.15*Math.PI,.85*Math.PI); c.stroke(); c.lineCap='round'; c.lineWidth=6; for(const d of [-1,1]) for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(d*41,-458+k*15); c.lineTo(d*26,-454+k*13); c.stroke(); } for(const k of [-12,0,12]){ c.beginPath(); c.moveTo(k,-489); c.lineTo(k*.8,-473); c.stroke(); } c.lineWidth=9; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-58,-345+k*40); c.lineTo(-30,-338+k*40); c.moveTo(58,-345+k*40); c.lineTo(30,-338+k*40); c.stroke(); } c.restore();
      const px=-190+8*Math.sin(T*4), py=-418+6*Math.cos(T*4); persoPB53P(c,745,700,1.04,{peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon',haut:'#f8f9fa',tablier:'#ae3ec9',bas:'#343a40',mains:[[px+24,py+14],[86,-245]]}); { const X=745+(px+24)*1.04, Y=700+(py+14)*1.04; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(X+20,Y+8); c.lineTo(X-22,Y-9); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.moveTo(X-24,Y-10); c.lineTo(X-36,Y-15); c.stroke(); }
      et(m0('Olivia'),'Olivia',565,62,58,BLEU); et(m0('maquilleuse'),'maquilleuse',900,62,54,VERT); et(m0('pinceaux'),'pinceaux',1010,200,48,ROSE); et(m0('tigres'),'tigres',1010,325,50,ORANGE); et(m0('fées'),'fées',1010,435,50,ROSE); et(m0('monstres'),'monstres',1010,545,50,VERT);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('1 perruque',[n1('une'),n1('perruque')]),phraseE('ET 1 chapeau.',[n1('et',2),n1('un'),n1('chapeau')]),phraseE('Combien de têtes',[n1('Combien'),n1('de'),n1('têtes')]),phraseE(`différentes${NBSP}?`,[n1('différentes')])],['20','9','40'],[phraseE('4 × 5 = 20',[p1('Quatre'),p1('fois'),p1('cinq',2),p1('vingt'),p1('vingt')])]),
    question('05-question','05b-reponse','B',[phraseE('1 objet de chaque.',[n2('un',2),n2('objet'),n2('de',2),n2('chaque')]),phraseE('Combien de costumes',[n2('Combien'),n2('de',3),n2('costumes')]),phraseE(`différents${NBSP}?`,[n2('différents')])],['9','24','6'],[phraseE('6 × 4 = 24',[p2('six',2),p2('fois',2),p2('quatre',2),p2('vingt-quatre'),p2('vingt-quatre')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-multiplier')-.3,'Combien de<br>maquillages<br>différents&nbsp;?');
  return { clips,FIN,titre:"Les couleurs de la maquilleuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
