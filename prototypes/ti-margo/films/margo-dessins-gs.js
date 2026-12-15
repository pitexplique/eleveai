/* ============================================================
   Dessins communs de la GRANDE SECTION (Ti Margo, 15/12/2026), chargés par films/margo-gs.js et films/margo-gs-paysage.js.
   Règles GS : rien à lire, des dessins et des chiffres ; le nombre qui grandit vit dans UNE bulle (jamais une étiquette
   par objet, BO : éviter le numérotage) ; chaque objet compté est poussé de côté.
   Suffixe GS. Coordonnées de l'ardoise : 1056 × 720.
   ============================================================ */

/* La bulle du nombre : un disque blanc, le chiffre dedans (z = zoom d'apparition, lueur = halo doré) */
function bulleNbGS(c,x,y,n,{r=62,z=1,lueur=0,coul='#1c7ed6'}={}){ if(z<=0||!n) return; const k=Math.min(1.25,z);
  c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,0,r*1.35,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.arc(5,7,r,0,7); c.fill();
  c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=7; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle=coul; c.font=`900 ${Math.round(r*1.25)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,r*.06);
  c.restore(); }

/* Une main qui touche : l'index pointé vers (x, y) (le bout du doigt), venant d'en haut à droite */
function mainToucheGS(c,x,y,s=1,{manche='#ffd43b'}={}){ c.save(); c.translate(x,y); c.rotate(-.42); c.scale(s,s);
  const peau='#f1c27d'; c.fillStyle=peau; c.strokeStyle='#a0612b'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-8,-78,16,82,8); c.fill(); c.stroke();
  for(const dx of [10,22,32]){ c.beginPath(); c.roundRect(dx-7,-92,15,30,7); c.fill(); c.stroke(); }
  c.beginPath(); c.roundRect(-16,-150,58,78,[16,16,14,14]); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-26,-128,14,40,7); c.fill(); c.stroke();
  c.fillStyle=manche; c.strokeStyle='rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(-14,-196,54,50,8); c.fill(); c.stroke(); c.restore(); }

/* Deux mains levées pour n de 1 à 10 : (x, yBas) = le bas du milieu ; une main entière d'abord, puis l'autre */
function mainsGS(c,x,yBas,n,s=1,{manche='#4dabf7',lueur1=0,lueur2=0,doigtLueur=null}={}){
  if(n<=5){ mainLeveeE(c,x,yBas,s,n,manche,{lueur:lueur1}); return; }
  mainLeveeE(c,x-62*s,yBas,s,5,manche,{lueur:lueur1});
  mainLeveeE(c,x+62*s,yBas,s,n-5,manche,{droite:false,lueur:lueur2}); }

/* Les mains en SVG pour les choix de la carte : n doigts levés (une main entière, puis l'autre), suivis du chiffre */
function mainsSvgGS(n,h=74){ const main=(ox,d,sens)=>{ let s=`<g transform="translate(${ox} 0) scale(${sens} 1)">`;
    const D=[[-15,34],[-5,40],[5,37],[15,30]];
    D.forEach(([dx,hh],i)=>{ const up=i+2<=d, L=up?hh:9; s+=`<rect x="${dx-4.5}" y="${46-L}" width="9" height="${L+8}" rx="4.5" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/>`; });
    s+=`<rect x="-20" y="44" width="40" height="36" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/>`;
    s+=`<rect x="-26" y="${d>=1?36:52}" width="9" height="${d>=1?30:16}" rx="4.5" fill="#f1c27d" stroke="#a0612b" stroke-width="2" transform="rotate(${d>=1?-38:-8} -22 66)"/>`;
    s+=`<rect x="-18" y="80" width="36" height="12" rx="4" fill="#4dabf7"/></g>`; return s; };
  const deux=n>5, w=deux?118:62;
  const g=deux?main(30,5,1)+main(88,n-5,-1):main(32,n,1);
  return `<svg width="${Math.round(w*h/94)}" height="${h}" viewBox="0 0 ${w} 94" style="vertical-align:middle">${g}</svg><span style="font-weight:900;margin-left:14px">${n}</span>`; }

/* Un melon : (x, y) = le centre, r = le rayon (vert, rayé) */
function melonGS(c,x,y,r,{lueur=0,alpha=1}={}){ c.save(); c.globalAlpha=alpha;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle='#94d82d'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,r*1.12,r,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(43,138,62,.75)'; c.lineWidth=Math.max(2,r*.09);
  for(const k of [-.6,-.2,.2,.6]){ c.beginPath(); c.ellipse(x+k*r*1.12,y,r*.18,r*.94,0,0,7); c.stroke(); }
  c.fillStyle='#5c940d'; c.fillRect(x-3,y-r-9,6,12); c.restore(); }

/* Une pêche (ou un abricot : abricot = 1) : (x, y) = le centre */
function pecheGS(c,x,y,r,{abricot=0,lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.4,0,7); c.fill(); }
  const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,abricot?'#ffd8a8':'#ffe3e3'); g.addColorStop(1,abricot?'#f76707':'#f06595');
  c.fillStyle=g; c.strokeStyle=abricot?'#c2410c':'#a61e4d'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=2; c.beginPath(); c.arc(x+r*.15,y,r*.8,-1.9,-1.1); c.stroke();
  c.fillStyle='#40c057'; c.beginPath(); c.ellipse(x+r*.25,y-r*.95,r*.32,r*.14,-.5,0,7); c.fill(); }

/* Une cagette en bois vue de face : (x, yBas) = le milieu du bas, w = la largeur */
function cagetteGS(c,x,yBas,w,h=null){ h=h||w*.34; c.fillStyle='#e3b778'; c.strokeStyle='#8a5a2b'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.55)'; c.lineWidth=3; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x-w/2,yBas-h+k*h/3); c.lineTo(x+w/2,yBas-h+k*h/3); c.stroke(); } }

/* Le marché : ciel, auvent rayé, étal (table) ; sansAuvent pour les gros plans */
function marcheGS(c,{auvent=true,yEtal=520,derriere=null}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#ffe8cc'; c.fillRect(-200,yEtal+120,1456,600);
  if(derriere) derriere(c);
  if(auvent){ for(let k=0;k<12;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.fillRect(k*96-40,0,96,70); c.beginPath(); c.arc(k*96+8,70,48,0,Math.PI); c.fill(); } }
  c.fillStyle='#b5651d'; c.strokeStyle='#7c3f0c'; c.lineWidth=5; c.beginPath(); c.roundRect(-20,yEtal,1096,40,6); c.fill(); c.stroke();
  c.fillStyle='#8b4513'; c.fillRect(40,yEtal+40,26,90); c.fillRect(990,yEtal+40,26,90);
  c.fillStyle='#ffd8a8'; c.fillRect(-20,yEtal+40,1096,80); c.strokeStyle='#e8590c'; c.lineWidth=3; c.strokeRect(-20,yEtal+40,1096,80); }

/* Une personne simple (la marchande, la cliente) : (x, yBas) = les pieds ; tablier, chignon ou chapeau */
function personneGS(c,x,yBas,s=1,{haut='#2f9e44',tablier=true,chapeau=false,cheveux='#5c3b1e',peau='#e0a370',bras=0}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-26,-120,20,120); c.fillRect(6,-120,20,120);
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(-42,-290); c.lineTo(42,-290); c.lineTo(56,-110); c.lineTo(-56,-110); c.closePath(); c.fill(); c.stroke();
  if(tablier){ c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(-34,-250,68,140,10); c.fill(); c.stroke(); }
  c.strokeStyle=peau; c.lineWidth=16; c.lineCap='round';
  c.beginPath(); c.moveTo(-40,-280); c.lineTo(-62-30*bras,-190-70*bras); c.stroke(); c.beginPath(); c.moveTo(40,-280); c.lineTo(62+30*bras,-190-70*bras); c.stroke(); c.lineCap='butt';
  c.fillStyle=peau; c.beginPath(); c.arc(0,-335,44,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-348,46,Math.PI*1.05,Math.PI*1.95); c.fill(); if(!chapeau){ c.beginPath(); c.arc(0,-392,20,0,7); c.fill(); }
  if(chapeau){ c.fillStyle='#be4bdb'; c.beginPath(); c.ellipse(0,-372,72,16,0,0,7); c.fill(); c.beginPath(); c.roundRect(-38,-420,76,50,[18,18,4,4]); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(-38,-384,76,10); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-338,5,0,7); c.arc(15,-338,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-324,15,.25,Math.PI-.25); c.stroke();
  c.fillStyle='rgba(255,120,120,.45)'; c.beginPath(); c.arc(-26,-322,8,0,7); c.arc(26,-322,8,0,7); c.fill();
  c.restore(); }

/* Un papillon : (x, y) = le corps, s = la taille, bat (0 → 1) = les ailes qui battent */
function papillonGS(c,x,y,s,coul,{bat=0,lueur=0,alpha=1,a=0}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.rotate(a);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(0,0,s*1.15,0,7); c.fill(); }
  const ouv=1-.6*bat;
  for(const sg of [-1,1]){ c.save(); c.scale(sg*ouv,1);
    c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=3;
    c.beginPath(); c.ellipse(s*.45,-s*.3,s*.5,s*.4,-.5,0,7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(s*.35,s*.3,s*.34,s*.28,.5,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(s*.55,-s*.35,s*.12,0,7); c.fill(); c.restore(); }
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,0,s*.09,s*.42,0,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-2,-s*.38); c.quadraticCurveTo(-s*.15,-s*.62,-s*.25,-s*.66); c.moveTo(2,-s*.38); c.quadraticCurveTo(s*.15,-s*.62,s*.25,-s*.66); c.stroke();
  c.restore(); }

/* Le jardin : ciel, soleil, herbe, un grand buisson de fleurs centré sur (x, y) */
function jardinGS(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,90,54,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-200,560,1456,500); c.fillStyle='#69db7c'; c.fillRect(-200,600,1456,500); }
function buissonGS(c,x,y){ c.fillStyle='#2f9e44';
  for(const [dx,dy,r] of [[-230,40,110],[-120,-20,140],[0,-50,160],[130,-20,140],[240,40,110],[0,60,170]]){ c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); }
  c.fillStyle='#37b24d'; for(const [dx,dy,r] of [[-150,-60,60],[60,-110,70],[180,0,50]]){ c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); }
  const F=[[-260,10,'#f783ac'],[-180,-100,'#fff'],[-60,-150,'#ffa8a8'],[60,-170,'#fff'],[170,-90,'#f783ac'],[260,20,'#fff'],[-100,40,'#ffa8a8'],[100,30,'#fff'],[0,-60,'#f783ac'],[-200,110,'#fff'],[210,120,'#ffa8a8']];
  for(const [dx,dy,k] of F){ c.fillStyle=k; for(let p=0;p<5;p++){ const a=p*1.2566; c.beginPath(); c.arc(x+dx+Math.cos(a)*13,y+dy+Math.sin(a)*13,11,0,7); c.fill(); }
    c.fillStyle='#fab005'; c.beginPath(); c.arc(x+dx,y+dy,8,0,7); c.fill(); } }

/* Compter en touchant et en poussant : pour l'objet k, la main le touche à toucher[k], il arrive à dits[k] (le nombre dit).
   Renvoie, pour l'instant T : u (0 → 1, trajet de l'objet), main (true si la main est sur l'objet) */
function trajetGS(T,k,toucher,dits){ const t0=toucher[k], t1=Math.max(t0+.35,dits[k]+.25);
  return {u:douxE(entreE(T,t0+.12,t1)), main:T>=t0-.05&&T<t0+.5}; }
/* Le dernier nombre dit à l'instant T (0 si rien encore) */
const nbDitGS=(T,dits)=>dits.filter(t=>T>=t).length;
