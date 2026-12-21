/* ============================================================
   Cadre et dessins communs de la MATERNELLE (petite et moyenne section, Ti Margo, 16/12/2026).
   Chargé par films/margo-ms-paysage.js et films/margo-ps-paysage.js. Suffixe MA. Ardoise 1056 × 720 (visible de x = -105 à 1161).
   Règles (manim/SCRIPTS-maternelle-pilote.md) : RIEN À LIRE (ni titre, ni lettre, ni chiffre, ni « Question ! », ni écran de fin) ;
   la carte question du socle est cachée : les choix sont DESSINÉS sur l'ardoise ; 10 s de silence après la question, rien ne bouge,
   Ti Margo tend l'oreille ; jamais de croix ni de rouge d'erreur ; l'écran s'assombrit à la fin.
   ============================================================ */

/* Le cadre d'un film. DUR = durées des WAV (le dernier clip est le jeu sans écran). */
function kitMA(outils,DUR,pause=10){ const noms=Object.keys(DUR), qc=noms.find(n=>n.endsWith('question')), rc=noms.find(n=>n.endsWith('reponse')), jeu=noms[noms.length-1];
  const apres={}; noms.forEach(n=>{ apres[n]=n===qc?pause:2; }); apres[jeu]=0;
  const clips=enchainer(.5,noms,DUR,apres), A=Object.fromEntries(clips), {mot}=voixDe(A);
  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none';
  const css=document.createElement('style');
  css.textContent='#titre,#carte,#fin,#legende,#nomCeinture{display:none!important;} #echelle{top:24px!important;} #voileMA{position:fixed;inset:0;z-index:20;background:#0b1a2b;opacity:0;pointer-events:none;}';
  document.head.append(css);
  const voile=document.createElement('div'); voile.id='voileMA'; document.body.append(voile);
  const fin=n=>A[n]+DUR[n];
  return {clips,A,DUR,tab,mot,voile,qc,rc,jeu,fin,q:A[qc],r:A[rc],j:A[jeu],silence:fin(qc),m:n=>(w,k=1)=>mot(n,w,k),FIN:+(fin(jeu)+3.2).toFixed(2)}; }

/* Le film : dessiner(T) remplit l'ardoise ; tFier = l'instant où la bonne réponse est dite ; tGros = la fin du gros plan */
function filmMA(K,{dessiner,tFier,tGros=1.9,cuts=[]}){ const {clips,A,tab,voile,qc,rc,jeu,q,r,j,silence,FIN}=K;
  return { clips,FIN,titre:'',ceinture:0,finTitre:tGros,groupes:[],finClip:jeu,cuts:[tGros,q,r,j,...cuts].sort((a,b)=>a-b),
    question:{qc,rc,finR:r+.1,cpt:silence,rebours:10,bonne:0,tBon:0,phrase:[],pause:[],reponse:[],suite:[],tete:[],choix:[['',0,0],['',0,0],['',0,0]]},
    jouer(P,T,cam){ const g=gestes(P,T), M=window.MINI, gros=T<tGros&&!M; dessiner(T);
      tab.g.visible=!gros; camPaysageE(cam,{gros,fin:false}); if(M) cam.y+=.45;
      voile.style.opacity=M?0:.82*douxE(entreE(T,FIN-2.6,FIN-.3));
      if(T<2) g.salut(T-.3,1.6);
      else if(T<silence+.2) g.montre();
      else if(T<r){ /* Ti Margo tend l'oreille : la main ouverte près de la tête, sans bouger */ const u=douxE(entreE(T,silence+.2,silence+.8)); P.gesteD='ouverte';
        P.md.set(1.02-.04*u,2.5+.12*u,.4); P.cd.set(1.12,1.95,.05); P.tetZ=-.17*u; P.regX=.1; P.regY=0; P.paupiere=-1.1; }
      else if(T<j) (T>=tFier&&T<tFier+3.5)?g.fier():g.montre();
      else if(T<FIN-4.2) g.montre(); else g.salut(T-(FIN-4.2),3.4);
      if(M){ P.jaw=.62; g.fier(); } } }; }

/* La miniature (pour les parents : elle, elle s'écrit) : l'ardoise à l'instant t, Ti Margo qui lève le pouce, le titre en haut, « Moyenne section · Dessin animé » en bas */
function miniMA(t,titre,classe='Moyenne section'){ window.tiMargoMiniature=()=>{ window.MINI=true; window.tiMargo.aller(t);
  document.getElementById('echelle').style.display='none';
  const bloc=(html,st)=>{ const d=document.createElement('div'); d.className='cv'; d.innerHTML=html; d.style.cssText=st; document.body.append(d); };
  bloc(titre,'left:40px;right:40px;top:22px;z-index:21;font-size:112px;line-height:1.05;text-align:center;background:#fff;color:#17452a;border:8px solid #17452a;border-radius:40px;padding:12px 20px;');
  bloc(classe+' · Dessin animé','left:560px;right:60px;bottom:44px;z-index:21;text-align:center;font-size:76px;background:#17452a;color:#fff;border-radius:999px;padding:14px 0;'); }; }

/* ---------- petits outils ---------- */
function haloMA(c,x,y,rx,ry,l){ if(l<=0) return; l=Math.min(1,l); const g=c.createRadialGradient(0,0,.35,0,0,1); g.addColorStop(0,`rgba(255,200,40,${.95*l})`); g.addColorStop(.7,`rgba(255,212,59,${.6*l})`); g.addColorStop(1,'rgba(255,212,59,0)');
  c.save(); c.translate(x,y); c.scale(rx*1.15,ry*1.15); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
/* 1 pendant [a, b], avec une montée et une descente douces */
const lueurMA=(T,a,b,d=.35)=>Math.min(entreE(T,a,a+d),1-entreE(T,b,b+d));
/* grossit un peu quand on en parle */
const bondMA=(T,t,k=.18,d=.7)=>T<t||T>t+d?1:1+k*Math.sin(Math.PI*(T-t)/d);
/* va de A à B en arc */
const volMA=([x0,y0],[x1,y1],u,h=90)=>{ u=douxE(Math.max(0,Math.min(1,u))); return [x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(Math.PI*u)*h]; };
const bornMA=u=>Math.max(0,Math.min(1,u));
/* la main verte de Ti Margo, qui montre : main OUVERTE (Frédéric, 21/12 : un seul doigt levé ressemblait à un geste grossier).
   Le bout des doigts du milieu en (x, y), le bras vient d'en bas à gauche */
function mainMA(c,x,y,s=1,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.translate(x,y); c.rotate(.5); c.scale(s,s); c.fillStyle='#6cc24a'; c.strokeStyle='#14602a'; c.lineWidth=4; c.lineJoin='round';
  const doigt=(px,py,h,a,l=21)=>{ c.save(); c.translate(px,py); c.rotate(a); c.beginPath(); c.roundRect(-l/2,-h,l,h,10); c.fill(); c.stroke(); c.restore(); };
  c.beginPath(); c.roundRect(-22,86,44,110,18); c.fill(); c.stroke();
  doigt(-22,64,56,-.3); doigt(25,64,54,.3); doigt(-7,60,66,-.1); doigt(9,60,65,.1); doigt(-26,94,50,-1.05);
  c.beginPath(); c.roundRect(-36,44,72,64,26); c.fill(); c.stroke(); c.restore(); }
/* un cadre de choix : blanc, qui s'éclaire (lueur) ou pâlit (pale) */
function choixMA(c,x,y,w,h,{lueur=0,pale=0,coul='#17452a',fond='#fff'}={},dedans=()=>{}){ haloMA(c,x,y,w*.72,h*.8,lueur); c.save(); c.translate(x,y); const k=1+.05*lueur; c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.roundRect(-w/2+5,-h/2+8,w,h,28); c.fill();
  c.fillStyle=fond; c.strokeStyle=lueur>.3?'#f5a50a':coul; c.lineWidth=lueur>.3?11:6; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,28); c.fill(); c.stroke(); dedans(c); if(pale>0){ c.fillStyle=`rgba(236,238,240,${.68*pale})`; c.beginPath(); c.roundRect(-w/2-4,-h/2-4,w+8,h+8,30); c.fill(); } c.restore(); }

/* ---------- Engel (engel.js), rendu dans sa petite scène puis posé sur l'ardoise, les pieds en (x, yBas), H = la hauteur du carré ---------- */
const ENGELMA={};
function engelMA(c,x,yBas,H,T,pose={},{lueur=0,devant=null}={}){ const E=ENGELMA;
  if(!E.r){ E.s=new THREE.Scene(); E.s.add(new THREE.AmbientLight(0xffffff,1.25)); const a=new THREE.DirectionalLight(0xfffbe8,2.1); a.position.set(-2.5,5,5); E.s.add(a); const b=new THREE.DirectionalLight(0xbfe6ff,.5); b.position.set(3,2,-4); E.s.add(b);
    E.r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}); E.r.setPixelRatio(1); E.r.setSize(700,700); E.r.outputColorSpace=renderer.outputColorSpace; E.r.toneMapping=renderer.toneMapping;
    E.c=new THREE.OrthographicCamera(-1.5,1.5,2.95,-.05,.1,50); E.c.position.set(0,0,12); E.c.lookAt(0,0,0); E.e=creerEngel({parent:E.s}); }
  Object.assign(E.e.pose,pose); E.e.maj(T); E.r.render(E.s,E.c);
  haloMA(c,x,yBas-H*.45,H*.5,H*.55,lueur); c.drawImage(E.r.domElement,x-H/2,yBas-H,H,H); if(devant) devant(c,x,yBas,H); }

/* ---------- les contenants en deux morceaux : le fond, puis le devant par-dessus ce qui est dedans ---------- */
function panierMA(c,x,yBas,w,part){ const h=w*.52; c.save(); c.translate(x,yBas); c.strokeStyle='#8a5a2b'; c.lineWidth=5;
  if(part==='fond'){ c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,-h,w/2,w*.1,0,0,7); c.fill(); c.stroke(); }
  else { c.fillStyle='#e0b37e'; c.beginPath(); c.moveTo(-w/2,-h); c.quadraticCurveTo(0,-h+w*.2,w/2,-h); c.lineTo(w*.4,-10); c.quadraticCurveTo(0,w*.07,-w*.4,-10); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(138,90,43,.5)'; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-w/2,-h+k*h*.28); c.quadraticCurveTo(0,-h+w*.2+k*h*.22,w/2,-h+k*h*.28); c.stroke(); }
    for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(k*w*.115,-h); c.lineTo(k*w*.094,20); c.stroke(); } c.restore(); }
  c.restore(); }
function cartonMA(c,x,yBas,w,part,{h=w*.6}={}){ c.save(); c.translate(x,yBas); c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.lineJoin='round';
  const poly=(p,f)=>{ c.fillStyle=f; c.beginPath(); p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.closePath(); c.fill(); c.stroke(); };
  if(part==='fond'){ poly([[-w*.42,-h-w*.16],[w*.42,-h-w*.16],[w*.36,-h-w*.3],[-w*.36,-h-w*.3]],'#d9a468'); poly([[-w*.42,-h-w*.16],[w*.42,-h-w*.16],[w/2,-h],[-w/2,-h]],'#8d6437'); }
  else { poly([[-w/2,-h],[w/2,-h],[w/2,0],[-w/2,0]],'#d9a468'); poly([[-w/2,-h],[-w*.42,-h-w*.16],[-w*.62,-h-w*.06],[-w*.66,-h+w*.06]],'#e8bc85'); poly([[w/2,-h],[w*.42,-h-w*.16],[w*.62,-h-w*.06],[w*.66,-h+w*.06]],'#e8bc85');
    c.fillStyle='rgba(255,243,200,.7)'; c.fillRect(-w*.05,-h+3,w*.1,h*.4); }
  c.restore(); }

/* ---------- la salle de bain et les jouets du bain ---------- */
function canardMA(c,x,y,s=1,{lueur=0,dir=1}={}){ haloMA(c,x,y-20*s,78*s,66*s,lueur); c.save(); c.translate(x,y); c.scale(s*dir,s); c.fillStyle='#ffd43b'; c.strokeStyle='#b7791f'; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.moveTo(-58,-22); c.quadraticCurveTo(-44,-8,-26,-16); c.quadraticCurveTo(4,-30,26,-18); c.quadraticCurveTo(54,-4,38,16); c.quadraticCurveTo(28,30,-6,30); c.quadraticCurveTo(-52,30,-58,-22); c.fill(); c.stroke();
  c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(50,-52); c.quadraticCurveTo(78,-52,74,-42); c.quadraticCurveTo(68,-32,48,-36); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(28,-46,27,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc01f'; c.beginPath(); c.ellipse(-12,2,22,12,.15,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(37,-52,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(38.5,-54,1.8,0,7); c.fill(); c.restore(); }
function bateauMA(c,x,y,s=1,coul='#e03131',{lueur=0}={}){ haloMA(c,x,y-10*s,82*s,74*s,lueur); c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#343a40'; c.lineWidth=4; c.lineJoin='round';
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-24,-28,48,30,5); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; for(const dx of [-11,11]){ c.beginPath(); c.arc(dx,-13,6,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-8,-54,17,28,3); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(-56,0); c.lineTo(58,0); c.quadraticCurveTo(50,32,30,34); c.lineTo(-32,34); c.quadraticCurveTo(-50,28,-56,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* la baignoire vue d'un peu au-dessus : on voit le fond ; (x, y) = le centre de l'ouverture */
function baignoireMA(c,x,y,w,h){ c.save(); c.translate(x,y); c.strokeStyle='#868e96'; c.lineWidth=6;
  for(const dx of [-.3,.3]){ c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(dx*w-16,h*.62,32,h*.22,10); c.fill(); c.stroke(); }
  c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-w/2,0); c.bezierCurveTo(-w*.48,h*.6,-w*.4,h*.74,-w*.28,h*.74); c.lineTo(w*.28,h*.74); c.bezierCurveTo(w*.4,h*.74,w*.48,h*.6,w/2,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.46); c.fill(); c.stroke();
  c.fillStyle='#dbeefa'; c.beginPath(); c.roundRect(-w/2+26,-h/2+24,w-52,h-48,h*.36); c.fill(); c.strokeStyle='#b6cfe0'; c.lineWidth=4; c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(w*.41,0,9,0,7); c.fill(); c.restore(); }
function salleDeBainMA(c){ c.fillStyle='#e3f6fb'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='#c3e6ef'; c.lineWidth=4; for(let x=-200;x<1256;x+=96){ c.beginPath(); c.moveTo(x,-200); c.lineTo(x,470); c.stroke(); } for(let y=-10;y<470;y+=96){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
  c.fillStyle='#f3e3c8'; c.fillRect(-200,470,1456,600); c.fillStyle='#d8c19a'; c.fillRect(-200,470,1456,9); }

/* ---------- la chambre, les doudous, la dînette ---------- */
function chambreMA(c,{sol=470}={}){ c.fillStyle='#fff3d6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='rgba(255,212,120,.22)'; for(let x=-190;x<1256;x+=76) c.fillRect(x,-200,36,sol+200);
  c.fillStyle='#d8a36c'; c.fillRect(-200,sol,1456,700); c.fillStyle='#9c6b3c'; c.fillRect(-200,sol,1456,10); }
/* un doudou assis, de face ; type : ours, lapin, elephant, chat */
function doudouMA(c,x,yBas,s,type,{lueur=0}={}){ haloMA(c,x,yBas-95*s,100*s,120*s,lueur); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineWidth=4; c.lineJoin='round';
  const [P,B,V]={ours:['#c98d55','#7a4a1e','#f3d9b8'],lapin:['#f5ede4','#9a8a78','#ffffff'],elephant:['#a9bfd3','#587189','#d6e3ee'],chat:['#b4b8c0','#62666f','#e9ebee']}[type]; c.strokeStyle=B;
  const E=(dx,dy,rx,ry,f,a=0)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(dx,dy,rx,ry,a,0,7); c.fill(); c.stroke(); };
  if(type==='ours') for(const d of [-1,1]){ E(d*42,-168,19,19,P); E(d*42,-168,9,9,V); }
  if(type==='lapin') for(const d of [-1,1]){ E(d*22,-206,15,48,P,d*.14); E(d*22,-204,6,32,'#f7c6cf',d*.14); }
  if(type==='elephant') for(const d of [-1,1]){ E(d*62,-128,36,42,P,d*.2); E(d*62,-126,21,27,V,d*.2); }
  if(type==='chat') for(const d of [-1,1]){ c.fillStyle=P; c.beginPath(); c.moveTo(d*14,-166); c.lineTo(d*48,-198); c.lineTo(d*54,-140); c.closePath(); c.fill(); c.stroke(); }
  E(0,-46,52,52,P); E(0,-40,31,34,V); for(const d of [-1,1]){ E(d*54,-60,16,28,P,d*-.5); E(d*36,-9,26,17,P); }
  E(0,-130,56,50,P);
  if(type==='elephant'){ c.lineWidth=30; c.lineCap='round'; c.strokeStyle=B; c.beginPath(); c.moveTo(0,-118); c.quadraticCurveTo(0,-76,16,-72); c.stroke(); c.lineWidth=23; c.strokeStyle=P; c.stroke(); c.lineCap='butt'; }
  else { E(0,-114,21,16,V); c.fillStyle='#3b2a20'; c.beginPath(); c.ellipse(0,-121,7,5,0,0,7); c.fill(); c.strokeStyle='#3b2a20'; c.lineWidth=3; c.beginPath(); c.arc(0,-114,8,.3,Math.PI-.3); c.stroke(); }
  for(const d of [-1,1]){ c.fillStyle='#212529'; c.beginPath(); c.arc(d*23,-138,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*23+2,-140,2,0,7); c.fill(); }
  c.restore(); }
function assietteMA(c,x,y,s=1,{lueur=0}={}){ haloMA(c,x,y,78*s,38*s,lueur); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#7c95a5'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,60,22,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e4f1f7'; c.strokeStyle='#9fc3d3'; c.beginPath(); c.ellipse(0,-2,39,12,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* un verre d'eau ; vide = juste la place (pointillés) */
function verreMA(c,x,yBas,s=1,{lueur=0,vide=false}={}){ haloMA(c,x,yBas-32*s,44*s,56*s,lueur); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineWidth=4; c.lineJoin='round';
  const t=()=>{ c.beginPath(); c.moveTo(-22,-66); c.lineTo(22,-66); c.lineTo(17,0); c.lineTo(-17,0); c.closePath(); };
  if(vide){ c.setLineDash([9,7]); c.strokeStyle='#17452a'; c.lineWidth=6; t(); c.stroke(); c.restore(); return; }
  t(); c.fillStyle='rgba(255,255,255,.92)'; c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(-19.6,-42); c.lineTo(19.6,-42); c.lineTo(16.5,-2); c.lineTo(-16.5,-2); c.closePath(); c.fill(); t(); c.strokeStyle='#1864ab'; c.stroke(); c.restore(); }
function plateauMA(c,x,y,w,h,coul){ c.save(); c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x-w/2+5,y-h/2+9,w,h,30); c.fill(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,30); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.roundRect(x-w/2+17,y-h/2+17,w-34,h-34,20); c.fill(); c.restore(); }
function nappeMA(c,x,y,rx,ry){ c.save(); c.fillStyle='#e7f0d8'; c.strokeStyle='#8fae6b'; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke(); c.setLineDash([16,12]); c.lineWidth=4; c.beginPath(); c.ellipse(x,y,rx-22,ry-16,0,0,7); c.stroke(); c.restore(); }

/* ---------- perles, manteaux ---------- */
const PERLEMA={bleue:'#2f7fd0',jaune:'#ffc21a',rouge:'#e2483d'};
function perleMA(c,x,y,r,nom,{lueur=0,z=1}={}){ if(z<=0) return; haloMA(c,x,y,r*1.6,r*1.6,lueur); r*=z; const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#fff'); g.addColorStop(.35,PERLEMA[nom]); g.addColorStop(1,PERLEMA[nom]); c.fillStyle=g; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=Math.min(4,r*.12); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }
function crochetMA(c,x,y,{lueur=0}={}){ haloMA(c,x,y+14,78,78,lueur); c.save(); c.strokeStyle='#495057'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+22); c.arc(x+13,y+22,13,Math.PI,.2,true); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); c.restore(); }
/* un manteau pendu : (x, y) = la boucle */
function manteauMA(c,x,y,s,coul,{lueur=0}={}){ haloMA(c,x,y+115*s,110*s,150*s,lueur); c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='rgba(30,30,40,.75)'; c.lineWidth=5; c.lineJoin='round';
  for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*34,26); c.quadraticCurveTo(d*80,50,d*82,158); c.lineTo(d*52,162); c.lineTo(d*46,90); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.moveTo(-34,22); c.quadraticCurveTo(0,40,34,22); c.quadraticCurveTo(58,120,62,206); c.quadraticCurveTo(0,224,-62,206); c.quadraticCurveTo(-58,120,-34,22); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,22,36,20,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0,24,22,10,0,0,7); c.fill();
  c.beginPath(); c.moveTo(0,42); c.lineTo(0,214); c.stroke(); c.fillStyle='#fff'; c.lineWidth=3; for(const yy of [78,116,154]){ c.beginPath(); c.arc(13,yy,7,0,7); c.fill(); c.stroke(); }
  for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*20,170); c.lineTo(d*46,166); c.stroke(); } c.restore(); }
function echarpeMA(c,x,y,s,{lueur=0}={}){ haloMA(c,x,y+90*s,70*s,120*s,lueur); c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#4a2470'; c.lineWidth=4; c.lineJoin='round';
  for(const [x0,x1,h] of [[2,34,178],[-32,0,150]]){ c.fillStyle='#9b5fd0'; c.beginPath(); c.moveTo((x0+x1)/2*.3-10,0); c.lineTo((x0+x1)/2*.3+10,0); c.lineTo(x1,40); c.lineTo(x1,h); c.lineTo(x0,h); c.lineTo(x0,40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f3e8fd'; for(const yy of [60,104]) c.fillRect(x0+2,yy,x1-x0-4,15); c.beginPath(); for(let k=0;k<5;k++){ const xx=x0+3+k*(x1-x0-6)/4; c.moveTo(xx,h); c.lineTo(xx,h+15); } c.stroke(); }
  c.restore(); }

/* ---------- les objets des jeux sans écran ---------- */
function coussinMA(c,x,y,w,coul,{lueur=0}={}){ haloMA(c,x,y,w*.75,w*.6,lueur); c.save(); c.translate(x,y); const a=w/2,b=w*.38; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-a,-b); c.quadraticCurveTo(0,-b+18,a,-b); c.quadraticCurveTo(a-16,0,a,b); c.quadraticCurveTo(0,b-14,-a,b); c.quadraticCurveTo(-a+16,0,-a,-b); c.fill(); c.stroke(); c.restore(); }
function livreMA(c,x,y,s=1,coul='#e03131'){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineJoin='round'; c.fillStyle='#fff'; c.beginPath(); c.roundRect(-52,-64,112,136,8); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(-60,-72,112,136,8); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(-58,-70,16,132); c.fillStyle='#ffe066'; c.beginPath(); c.arc(6,-8,27,0,7); c.fill(); c.stroke(); c.restore(); }
function chaussureMA(c,x,y,s=1,coul='#4dabf7'){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineJoin='round'; c.fillStyle=coul; c.beginPath(); c.moveTo(-64,-44); c.lineTo(-14,-44); c.quadraticCurveTo(2,-12,40,-8); c.quadraticCurveTo(74,0,70,30); c.lineTo(-64,30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-70,26,146,18,9); c.fill(); c.stroke(); c.strokeStyle='#fff'; for(const [a,b] of [[-6,-28],[10,-14]]){ c.beginPath(); c.moveTo(a-12,b+8); c.lineTo(a+12,b-6); c.stroke(); } c.restore(); }
function balleMA(c,x,y,r){ c.save(); c.translate(x,y); c.strokeStyle='#343a40'; c.lineWidth=4; c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); ['#e03131','#ffd43b','#2f7fd0'].forEach((k,i)=>{ c.fillStyle=k; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r,i*2.094,i*2.094+1.05); c.closePath(); c.fill(); }); c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); c.restore(); }
function cubeMA(c,x,y,s,coul){ c.save(); c.translate(x,y); c.strokeStyle='#343a40'; c.lineWidth=4; c.lineJoin='round'; c.fillStyle=coul; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-s*.34,-s*.34,s*.22,s*.22); c.restore(); }

/* Une main bien ouverte, doigts ÉCARTÉS (4 et 5 se distinguent d'un coup d'œil) ; (x, yBas) = le poignet ; n doigts levés, pouce d'abord ;
   un doigt baissé est replié sur la paume. Hauteur ≈ 175 × s. */
function mainDoigtsMA(c,x,yBas,s,n,manche='#4dabf7',{droite=true,lueur=0}={}){ haloMA(c,x,yBas-78*s,95*s,110*s,lueur); c.save(); c.translate(x,yBas); c.scale(droite?s:-s,s); c.lineJoin='round';
  c.strokeStyle='#8a4f22'; c.lineWidth=4; const peau='#f1c27d';
  c.fillStyle=manche; c.beginPath(); c.roundRect(-28,-14,56,44,9); c.fill(); c.stroke();
  const D=[[-27,-70,-.36,72],[-9,-78,-.11,82],[11,-77,.13,78],[29,-66,.4,62]]; c.fillStyle=peau;
  D.forEach(([dx,dy,a,h],i)=>{ if(i+2>n) return; c.save(); c.translate(dx,dy); c.rotate(a); c.beginPath(); c.roundRect(-10,-h+8,20,h+12,10); c.fill(); c.stroke(); c.restore(); });
  if(n>=1){ c.save(); c.translate(-30,-36); c.rotate(-1.0); c.beginPath(); c.roundRect(-10,-54,20,66,10); c.fill(); c.stroke(); c.restore(); }
  c.beginPath(); c.roundRect(-40,-86,80,80,[24,24,28,28]); c.fill(); c.stroke();
  c.lineWidth=3; D.forEach(([dx,dy],i)=>{ if(i+2<=n) return; c.beginPath(); c.roundRect(dx-9,-84,18,32,9); c.fillStyle='#e6b06a'; c.fill(); c.stroke(); });
  c.restore(); }
/* une personne debout, à la taille voulue (eleveE limite l'échelle : on agrandit la toile) */
function personneMA(c,x,yBas,s,coul,k,{lueur=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*z,s*z); eleveE(c,0,0,1,coul,{k,lueur}); c.restore(); }
