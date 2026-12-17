/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 56 : « L'enquête de la policière », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-probleme-defi-paysage.json.
   La plaque : entre 400 et 500, impair et multiple de 5, somme des chiffres 12 → 435, chiffre après chiffre. Parking vu de dessus : 2 et 4 roues se comptent.
   Q1 : 12 véhicules, 34 roues, motos : A 5, B 17, C 7 → C (5 voitures + 7 motos). Q2 : 600 € pour 3 bijoux, collier = 2 montres : A 200, B 300, C 150 → B (4 parts de 150). Barre de la fille E.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB56P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB56P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB56P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePB56P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB56P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB56P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePB56P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePB56P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePB56P(c,txt,0,0,1,'','',false)), l=textePB56P(c,txt,0,0,t,'','',false); textePB56P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladePB56P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* La CASQUETTE et l'insigne de la police, par-dessus perso : mêmes (x, yBas, s) */
function policePB56P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#16305e'; c.strokeStyle='#0b1a36'; c.lineWidth=3; c.beginPath(); c.moveTo(-44,-474); c.lineTo(-56,-512); c.quadraticCurveTo(0,-540,56,-512); c.lineTo(44,-474); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-482,92,13,5); c.fill(); c.beginPath(); c.ellipse(0,-468,40,9,0,0,7); c.fill(); c.fillStyle='#ffd43b'; c.strokeStyle='#a86a00'; c.beginPath(); c.arc(0,-502,11,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-46,-336,92,30,5); c.fill(); ecrire(c,'POLICE',0,-320,23,'#16305e'); c.fillStyle='#212529'; c.fillRect(-60,-206,120,17); c.fillStyle='#ffd43b'; c.fillRect(-11,-206,22,17); c.restore(); }
/* La LOUPE, (x, y) = le centre du verre, r = son rayon ; l'autre bout du manche en (x + dx, y + dy) */
function loupePB56P(c,x,y,r,dx,dy){ const d=Math.hypot(dx,dy); c.strokeStyle='#5c3a1e'; c.lineWidth=r*.3; c.lineCap='round'; c.beginPath(); c.moveTo(x+dx*r/d,y+dy*r/d); c.lineTo(x+dx,y+dy); c.stroke(); c.fillStyle='rgba(210,240,255,.55)'; c.strokeStyle='#343a40'; c.lineWidth=r*.17; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=r*.1; c.beginPath(); c.arc(x,y,r*.7,3.5,4.6); c.stroke(); }
/* La PLAQUE, (x, y) = le centre, 440 × 130 à s = 1 ; ch = les trois chiffres ou « ? » ; coul = leurs couleurs */
function plaquePB56P(c,x,y,s,ch,coul=[]){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.roundRect(-220,-65,440,130,16); c.fill(); c.stroke(); c.fillStyle='#1c4fa8'; c.fillRect(-212,-57,38,114); c.fillRect(174,-57,38,114); ch.forEach((t,i)=>{ const a=-108+i*108; c.fillStyle=t==='?'?'#f1f3f5':'#fff3bf'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(a-45,-49,90,98,10); c.fill(); c.stroke(); ecrire(c,t,a,4,82,t==='?'?'#868e96':coul[i]||'#212529'); }); c.restore(); }
/* Une VOITURE vue de dessus (ses 4 roues se voient), (x, y) = le centre, w × .56 w */
function voiturePB56P(c,x,y,w,coul='#4dabf7',lueur=0){ const h=w*.5; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-w*.56,y-h*.72,w*1.12,h*1.44,8); c.fill(); } c.fillStyle='#111'; for(const a of [-.3,.3]) for(const b of [-1,1]){ c.beginPath(); c.roundRect(x+a*w-w*.1,y+b*h*.5-h*.11,w*.2,h*.22,w*.03); c.fill(); } c.fillStyle=coul; c.strokeStyle='#17303f'; c.lineWidth=Math.max(2,w*.018); c.beginPath(); c.roundRect(x-w/2,y-h*.46,w,h*.92,w*.13); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(x+w*.14,y-h*.35,w*.12,h*.7,w*.03); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.34,y-h*.33,w*.09,h*.66,w*.03); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.roundRect(x-w*.22,y-h*.33,w*.33,h*.66,w*.04); c.fill(); c.fillStyle='#fff3bf'; for(const b of [-.3,.3]) c.fillRect(x+w*.43,y+b*h-h*.07,w*.05,h*.14); }
/* Une MOTO vue de dessus (ses 2 roues se voient), (x, y) = le centre, longueur w */
function motoPB56P(c,x,y,w,coul='#e03131',lueur=0){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-w*.56,y-w*.31,w*1.12,w*.62,8); c.fill(); } c.fillStyle='#111'; c.strokeStyle='#adb5bd'; c.lineWidth=Math.max(1.5,w*.016); for(const k of [-1,1]){ c.beginPath(); c.roundRect(x+k*w*.36-w*.14,y-w*.065,w*.28,w*.13,w*.05); c.fill(); c.stroke(); } c.strokeStyle='#ced4da'; c.lineWidth=w*.045; c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.1,y-w*.24); c.lineTo(x+w*.19,y); c.lineTo(x+w*.1,y+w*.24); c.stroke(); c.fillStyle=coul; c.strokeStyle='#17303f'; c.lineWidth=Math.max(2,w*.02); c.beginPath(); c.ellipse(x+w*.07,y,w*.17,w*.11,0,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w*.27,y-w*.075,w*.26,w*.15,w*.06); c.fill(); c.stroke(); }
/* Les trois BIJOUX, (x, y) = le centre, ≈ 120 × 130 à s = 1 */
function montrePB56P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#a5673f'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; for(const k of [-1,1]){ c.beginPath(); c.roundRect(-20,k>0?30:-70,40,40,7); c.fill(); c.stroke(); } c.fillStyle='#ffd43b'; c.strokeStyle='#a86a00'; c.lineWidth=5; c.beginPath(); c.arc(0,0,44,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,33,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(28*Math.cos(a),28*Math.sin(a)); c.lineTo(30*Math.cos(a),30*Math.sin(a)); c.stroke(); } c.beginPath(); c.moveTo(-9,-13); c.lineTo(0,0); c.lineTo(15,-13); c.stroke(); c.restore(); }
function baguePB56P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#a86a00'; c.lineWidth=17; c.beginPath(); c.arc(0,22,39,0,7); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=10; c.stroke(); c.fillStyle='#99e9f2'; c.strokeStyle='#0b7285'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-48); c.lineTo(-17,-66); c.lineTo(17,-66); c.lineTo(30,-48); c.lineTo(0,-14); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-48); c.lineTo(30,-48); c.moveTo(-10,-48); c.lineTo(0,-14); c.lineTo(10,-48); c.stroke(); c.restore(); }
function collierPB56P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let k=0;k<15;k++){ const a=Math.PI*(-.16+1.32*k/14), q=k===7?13:9; c.fillStyle='#fff'; c.beginPath(); c.arc(58*Math.cos(a),-22+62*Math.sin(a),q,0,7); c.fill(); c.stroke(); } c.fillStyle='#e03131'; c.strokeStyle='#7f1616'; c.lineWidth=4; c.beginPath(); c.moveTo(0,48); c.lineTo(17,66); c.lineTo(0,88); c.lineTo(-17,66); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['probleme-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.435,'01-indices':13,'02-un-par-un':13.96,'03-trouver':12.27,'04-question':20.385,'04b-reponse':17.705,'05-question':22.205,'05b-reponse':18.155,'06-appris':9.825,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-indices':1.2,'02-un-par-un':1.2,'03-trouver':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-defi'];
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
  const m0=M('00-accroche'), m1=M('01-indices'), m2=M('02-un-par-un'), m3=M('03-trouver'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Alice')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPB56P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB56P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePB56P(c,T,mA('prends'),'1. je prends un indice à la fois',-60,100,62,CRAIE.jaune); if(T>=mA('indice')) plaquePB56P(c,245,213,.95,['4','?','5'],[BLEU,'',ORANGE]);
      lignePB56P(c,T,mA('essai'),'2. je fais un essai, ou un dessin',-60,345,62,CRAIE.jaune); if(T>=mA('dessin')) barrePB56P(c,20,450,115,[[1,'150'],[1,'150'],[1,'150',{coul:'#ffe066'}],[1,'150',{coul:'#ffe066'}]],{h:66});
      lignePB56P(c,T,mA('vérifie'),'3. je vérifie TOUS les indices',-60,560,62,CRAIE.jaune); for(let k=0;k<3;k++) et(mA('tous')+k*.3,'✔ indice '+(k+1),90+k*320,657,48,VERT);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('bijoux')-.2){ montrePB56P(c,10,92,1.08); baguePB56P(c,200,92,1.08); collierPB56P(c,395,82,1.08); } et(n2('six'),'600 € en tout',206,232,54,BLEU); et(n2('bague'),'la bague = la montre',206,345,46,GRIS,{maxW:560}); et(n2('collier'),'le collier = 2 montres',206,445,46,GRIS,{maxW:560}); et(n2('Combien'),['quel prix pour',`le collier${NBSP}?`],206,600,56,ROSE,{lueur:1}); }
      else { const t150=p2('cinquante'), t300=p2('trois'), b=T>=t150?'150':'?', J='#ffe066', LA=lettre('05b-reponse','A'); if(T>=p2('montre')) montrePB56P(c,25,55,.62); if(T>=p2('bague')) baguePB56P(c,145,55,.62); if(T>=p2('collier')) collierPB56P(c,325,48,.62); barrePB56P(c,-35,152,120,[[1,b,{vu:T>=p2('Une')?1:0}],[1,b,{vu:T>=p2('une',2)?1:0}],[1,b,{coul:J,vu:T>=p2('deux')?1:0}],[1,b,{coul:J,vu:T>=p2('deux')?1:0}]],{h:66}); if(T>=p2('quatre')) accoladePB56P(c,-35,445,195,T>=p2('Six')?'4 parts : 600 €':'4 parts égales',44);
        fo([[p2('Six'),'600'],[p2('divisé'),' ÷ '],[p2('quatre',2),'4'],[t150,' = 150 €',ORANGE]],206,344,58); fo([[p2('Deux',2),'2 × 150'],[t300,' = 300 €',VERT]],206,464,60,{lueur:T>=t300&&T<LA?1:0}); et(LA-.2,'✗ A : 600 ÷ 3',206,578,46,ROUGE); et(lettre('05b-reponse','C')-.2,'✗ C : la montre',206,668,46,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const P=T0=>{ c.fillStyle='#6c757d'; c.fillRect(-120,0,720,T0); };
      if(!rep){ P(172); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); for(const a of [-88,206,500]){ c.moveTo(a,18); c.lineTo(a,154); } c.stroke(); if(T>=n1('motos')) motoPB56P(c,59,86,205); if(T>=n1('voitures')) voiturePB56P(c,353,86,225); et(n1('roues'),'2 roues',59,226,50,ROUGE); et(n1('roues',2),'4 roues',353,226,50,BLEU);
        et(n1('véhicules'),'12 véhicules en tout',206,345,52,GRIS); et(n1('trente-quatre'),'34 roues en tout',206,448,52,ORANGE); et(n1('Combien'),`combien de motos${NBSP}?`,206,592,54,ROSE,{lueur:1,maxW:535}); }
      else { P(166); const tc=p1('cinq'), LA=lettre('04b-reponse','A'); c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); for(let k=0;k<7;k++){ c.moveTo(-88+k*98,6); c.lineTo(-88+k*98,158); } c.moveTo(-88,82); c.lineTo(500,82); c.stroke(); if(T>=p1('Douze')) for(let k=0;k<12;k++){ const x=-39+(k%6)*98, y=44+Math.floor(k/6)*77; if(k<5&&T>=tc+k*.12) voiturePB56P(c,x,y,80,'#4dabf7'); else motoPB56P(c,x,y,78,'#e03131',T>=p1('sept')&&T<LA?1:0); }
        fo([[p1('Douze'),'12 motos : '],[p1('vingt-quatre'),'24 roues',ORANGE]],206,215,50); fo([[p1('manque'),'34 − 24'],[p1('dix'),' = 10',ORANGE]],206,306,50); fo([[p1('deux'),'10 ÷ 2'],[tc,' = 5 voitures',BLEU]],206,397,50); fo([[p1('Douze',2),'12 − 5'],[p1('sept'),' = 7 motos',VERT]],206,502,54,{lueur:T>=p1('sept')&&T<LA?1:0}); et(LA-.2,'✗ A : les voitures',206,607,42,ROUGE); et(lettre('04b-reponse','B')-.2,'✗ B : 34 ÷ 2',206,683,40,ROUGE); }
    } else if(T>=l3){
      const t9=m3('neuf'), t3=m3('trois'), tn=m3('quatre',2), tv=m3('chaque'); plaquePB56P(c,530,105,1.35,['4',T>=tn?'3':'?','5'],[BLEU,VERT,ORANGE]); fo([[m3('Quatre'),'4',BLEU],[m3('plus'),' + '],[m3('cinq'),'5',ORANGE],[t9,' = 9']],170,290,78); fo([[m3('douze'),'12 − 9'],[t3,' = 3',VERT]],170,430,78); et(tn,'le nombre : 435',190,580,58,VERT,{lueur:1});
      if(T>=m3('vérifie')) ['entre 400 et 500','impair, multiple de 5','4 + 3 + 5 = 12'].forEach((t,k)=>et(tv+k*.35,'✔ '+t,800,290+k*135,52,VERT,{maxW:640}));
    } else if(T>=l2){
      const t4=m2('quatre',2), t0=m2('zéro'), ti=m2('impair'), t5=m2('cinq',4); plaquePB56P(c,330,120,1.5,[T>=t4?'4':'?','?',T>=t5?'5':'?'],[BLEU,'',ORANGE]); if(T>=t0) for(const [k,t] of [[0,'0'],[1,'5']]) if(T>=(k?m2('cinq',3):t0)){ const x=850+k*170; c.fillStyle=k&&T>=ti?'#b2f2bb':'#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-60,55,120,130,16); c.fill(); c.stroke(); ecrire(c,t,x,125,92,k?ORANGE:'#212529'); if(!k&&T>=ti){ c.strokeStyle='#e03131'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x-46,172); c.lineTo(x+46,68); c.stroke(); } }
      fo([[m2('Entre'),'entre 400 et 500',GRIS],[m2('commence'),' : commence par '],[t4,'4',BLEU]],530,305,60,{maxW:1060}); fo([[m2('Multiple'),'multiple de 5',GRIS],[m2('finit'),' : finit par '],[t0,'0 ou 5',ORANGE]],530,450,60,{maxW:1060}); fo([[ti,'impair',GRIS],[m2('finit',2),' : finit par '],[t5,'5',ORANGE]],530,595,60,{maxW:1060});
    } else if(T>=l1){
      plaquePB56P(c,530,135,1.5,['?','?','?']); et(m1('entre'),T>=m1('cinq')?'1. entre 400 et 500':'1. entre 400…',530,330,66,BLEU); et(m1('impair'),T>=m1('multiple')?'2. impair, multiple de 5':'2. impair',530,470,66,ORANGE); et(m1('somme'),T>=m1('douze')?'3. somme des chiffres : 12':'3. somme des chiffres',530,610,66,VERT);
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,500); for(const [x,w,h,k] of [[-120,230,330,'#ffd8a8'],[120,250,390,'#eebefa'],[380,250,300,'#c5f6fa'],[640,270,360,'#ffec99'],[920,260,310,'#ffc9c9']]){ c.fillStyle=k; c.strokeStyle='#6b5b4b'; c.lineWidth=4; c.fillRect(x,470-h,w,h); c.strokeRect(x,470-h,w,h); c.fillStyle='#a5d8ff'; for(let a=0;a<2;a++) for(let b=0;b<2;b++){ c.beginPath(); c.rect(x+w*.14+a*w*.44,470-h+34+b*112,w*.26,66); c.fill(); c.stroke(); } c.fillStyle='#8a5a2b'; c.fillRect(x+w*.4,392,w*.2,78); }
      c.fillStyle='#ced4da'; c.fillRect(-120,470,1300,50); c.fillStyle='#868e96'; c.fillRect(-120,515,1300,205); c.save(); c.setLineDash([14,9]); c.strokeStyle='#343a40'; c.lineWidth=17; for(const y of [552,612]){ c.beginPath(); c.moveTo(490,y); c.bezierCurveTo(700,y-6,850,y+18,1175,y-34); c.stroke(); } c.restore();
      const b=Math.sin(T*1.5); persoPB56P(c,290,700,1.08,{peau:'#f1c27d',cheveux:'#7a3e12',coupe:'chignon',haut:'#1c3f7a',bas:'#16305e',chauss:'#111',mains:[[-84,-262],[118,-215+b*5]]}); policePB56P(c,290,700,1.08); c.save(); c.translate(290-84*1.08,700-262*1.08); c.rotate(-.15); c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-44,60,78,5); c.fill(); c.stroke(); c.lineWidth=3; c.beginPath(); for(let k=0;k<4;k++){ c.moveTo(-36,-26+k*15); c.lineTo(4,-26+k*15); } c.stroke(); c.restore();
      loupePB56P(c,560+b*10,580,54,(290+118*1.08)-(560+b*10),(700+(-215+b*5)*1.08)-580);
      et(m0('Alice'),'Alice',15,62,60,BLEU); et(m0('policière'),'policière',290,62,58,VERT); et(m0('indices'),'des indices',905,675,46,ORANGE); et(m0('enquêtes'),'une enquête',690,62,50,GRIS); et(m0('voiture'),["une voiture",'a disparu !'],815,210,62,ROSE,{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('12 véhicules, 34 roues :',[n1('douze'),n1('véhicules'),n1('trente-quatre'),n1('roues',3),n1('roues',3)]),phraseE('motos et voitures.',[n1('roues',3)+.2,n1('roues',3)+.3,n1('roues',3)+.4])]; qa.jusque('Combien'); phr1.push(qa(`Combien de motos${NBSP}?`));
  const phr2=[phraseE('3 bijoux, 600 € en tout.',[n2('trois'),n2('bijoux'),n2('six'),n2('euros'),n2('en'),n2('tout')])]; qb.jusque('Combien'); phr2.push(qb('Combien vaut'),qb(`le collier${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','C',phr1,['5','17','7'],[phraseE('5 voitures et 7 motos',[p1('cinq'),p1('voitures'),p1('sept')-.2,p1('sept'),p1('motos',2)])]),
    question('05-question','05b-reponse','B',phr2,['200 €','300 €','150 €'],[phraseE('2 × 150 = 300 €',[p2('Deux',2),p2('Deux',2)+.1,p2('parts',2),p2('trois'),p2('trois')+.1,p2('euros')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-indices')-.3,'Trouve le<br>nombre de<br>la plaque&nbsp;!');
  return { clips,FIN,titre:"L'enquête de la policière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
