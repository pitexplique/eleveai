/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 06 : « Les seaux de la vachère » (micro fraction_encadrer), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-encadrer-fraction-paysage.json.
   Maud : 4 seaux = 1 bidon ; 17 seaux = 17/4 de bidon : 17 ÷ 4 = 4, reste 1 ; 17/4 = 4 + 1/4 ; 4 < 17/4 < 5 (droite graduée en quarts).
   Q1 : 23/4 : A 23 et 24, B 5 et 6, C 6 et 7 → B. Q2 : 9/2 : A 4 et 5, B 9 et 10, C 2 et 3 → A.
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF06P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF06P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45); if(gauche) x+=W/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke();
        if(p[5]&&T>=p[5]){ c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(5,taille*.08); c.beginPath(); c.arc(xm,y+t*.66,t*.62,0,7); c.stroke(); } }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  if(T>=barre){ const u=Math.min(1,(T-barre)/.4), a=x-w/2+10, b=y+h*.3; c.strokeStyle='#e03131'; c.lineWidth=Math.max(7,taille*.13); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(w-20)*u,b-h*.6*u); c.stroke(); }
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqEF06P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains ; assis = sur un tabouret ; tenue et coiffe en options */
function persoEF06P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,assis=0,harnais=0,gilet=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(assis) c.translate(0,104);
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  const hj=assis?86:186, yj=assis?-190:-200, xj=assis?22:0;
  if(assis){ c.fillStyle='#a0703c'; c.strokeStyle='#5c3a1a'; c.lineWidth=4; c.beginPath(); c.roundRect(-60,-186,120,18,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-44,-168); c.lineTo(-50,-104); c.moveTo(44,-168); c.lineTo(50,-104); c.lineWidth=10; c.stroke(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42-xj,yj,38+xj,hj,14); c.roundRect(4,yj,38+xj,hj,14); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); if(assis){ c.roundRect(-72,-104-hb*.5,50,hb*.5,9); c.roundRect(22,-104-hb*.5,50,hb*.5,9); } else { c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); } c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(gilet){ c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-58,-378,50,186,10); c.roundRect(8,-378,50,186,10); c.fill(); c.fillStyle='#f1f3f5'; c.fillRect(-58,-290,50,15); c.fillRect(8,-290,50,15); c.fillRect(-58,-242,50,15); c.fillRect(8,-242,50,15); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-58,-206); c.lineTo(58,-206); c.moveTo(-38,-206); c.lineTo(-38,-376); c.moveTo(38,-206); c.lineTo(38,-376); c.moveTo(-40,-200); c.lineTo(-24,-158); c.moveTo(40,-200); c.lineTo(24,-158); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(0,-206,11,0,7); c.fill(); c.stroke(); }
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
  if(coiffe==='casque'){ c.fillStyle='#f08c00'; c.strokeStyle='#a85b00'; c.lineWidth=3; c.beginPath(); c.moveTo(-50,-466); c.quadraticCurveTo(-50,-522,0,-522); c.quadraticCurveTo(50,-522,50,-466); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-56,-472,112,12,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18,-518); c.lineTo(-18,-476); c.moveTo(18,-518); c.lineTo(18,-476); c.stroke(); c.beginPath(); c.moveTo(-44,-462); c.lineTo(-30,-412); c.moveTo(44,-462); c.lineTo(30,-412); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une VACHE de côté, la tête à gauche : (x, yBas) = le milieu entre les pattes ; ≈ 480 × 330 px à s = 1 */
function vacheEF06P(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=5;
  c.save(); c.translate(206,-262); c.rotate(.12*Math.sin(T*2)); c.lineWidth=11; c.strokeStyle='#e9ecef'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(44,40,34,140); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(34,152,11,24,0,0,7); c.fill(); c.restore();
  c.fillStyle='#dee2e6'; for(const px of [-110,170]){ c.beginPath(); c.roundRect(px-17,-130,34,124,8); c.fill(); c.stroke(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.ellipse(98,-112,50,32,0,0,7); c.fill(); c.stroke(); for(const px of [76,98,120]){ c.beginPath(); c.roundRect(px-6,-92,12,26,6); c.fill(); c.stroke(); }
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-205,-290,420,178,70); c.fill(); c.stroke();
  c.save(); c.clip(); c.fillStyle='#343a40'; for(const [a,b,r1,r2,g] of [[-90,-262,62,42,.3],[60,-240,70,50,-.3],[170,-150,52,40,.4],[-30,-130,44,26,0]]){ c.beginPath(); c.ellipse(a,b,r1,r2,g,0,7); c.fill(); } c.restore();
  c.beginPath(); c.roundRect(-205,-290,420,178,70); c.stroke();
  c.fillStyle='#fff'; for(const px of [-150,196]){ c.beginPath(); c.roundRect(px-17,-140,34,134,8); c.fill(); c.stroke(); } c.fillStyle='#343a40'; for(const px of [-150,-110,170,196]){ c.beginPath(); c.roundRect(px-18,-18,36,18,5); c.fill(); }
  c.save(); c.translate(-236,-278+4*Math.sin(T*1.6));
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(46,-38,30,14,.3,0,7); c.fill(); c.beginPath(); c.ellipse(-48,-38,30,14,-.3,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-42,-62,84,124,36); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(20,-24,20,26,.2,0,7); c.fill();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,48,46,28,0,0,7); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(-16,46,5,0,7); c.arc(16,46,5,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-18,-14,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(20,-14,8,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(20,-14,5,0,7); c.fill(); c.restore();
  c.restore(); }
/* Un SEAU de lait : (x, yBas) = le milieu du fond, w = la largeur du haut ; plein de 0 à 1 */
function seauEF06P(c,x,yBas,w,plein=1,{lueur=0}={}){ const h=w*.86, b=w*.36; c.save(); c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-w*.62,yBas-h-w*.4,w*1.24,h+w*.48,w*.16); c.fill(); }
  c.strokeStyle='#868e96'; c.lineWidth=Math.max(3,w*.05); c.beginPath(); c.ellipse(x,yBas-h,w*.46,w*.34,0,Math.PI,0); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-b,yBas); c.lineTo(x+b,yBas); c.lineTo(x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(x-w*.36,yBas-h*.8); c.lineTo(x-w*.27,yBas-h*.1); c.lineTo(x-w*.14,yBas-h*.1); c.lineTo(x-w*.2,yBas-h*.8); c.closePath(); c.fill();
  c.fillStyle=plein>.5?'#fff':'#495057'; c.strokeStyle='#495057'; c.beginPath(); c.ellipse(x,yBas-h,w/2,w*.13,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un BIDON à lait partagé en n parts : (x, yBas) = le milieu du fond, w × h ; niveau de 0 à 1 */
function bidonEF06P(c,x,yBas,w,h,niveau=0,n=4,{lueur=0}={}){ c.save(); c.lineJoin='round'; const hc=h*.8, lw=Math.max(3,w*.045);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w*.62,yBas-h-w*.1,w*1.24,h+w*.2,w*.16); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=lw; c.beginPath(); c.roundRect(x-w*.3,yBas-h,w*.6,h*.24,w*.06); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.36,yBas-h,w*.72,h*.08,w*.03); c.fill(); c.stroke();
  c.fillStyle='#5c6770'; c.beginPath(); c.roundRect(x-w/2,yBas-hc,w,hc,w*.14); c.fill(); c.save(); c.clip(); c.fillStyle='#fff'; c.fillRect(x-w/2,yBas-hc*niveau,w,hc*niveau); c.restore();
  c.strokeStyle='#ff922b'; c.lineWidth=lw; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x-w/2,yBas-hc*k/n); c.lineTo(x+w/2,yBas-hc*k/n); c.stroke(); }
  c.strokeStyle='#343a40'; c.lineWidth=lw*1.3; c.beginPath(); c.roundRect(x-w/2,yBas-hc,w,hc,w*.14); c.stroke(); c.restore(); }
/* Un grand POT de lait (un demi-bidon) */
function potEF06P(c,x,yBas,w){ const h=w*1.15; c.save(); c.lineJoin='round'; c.fillStyle='#e9f5ff'; c.strokeStyle='#4c6ef5'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h*.84,w,h*.84,w*.2); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-w/2+6,yBas-h*.66,w-12,h*.66-6,w*.16); c.fill(); c.fillStyle='#4c6ef5'; c.beginPath(); c.roundRect(x-w*.4,yBas-h,w*.8,h*.2,6); c.fill(); c.stroke(); c.restore(); }
/* L'étable : planches, paille, lucarne du petit matin */
function etableEF06P(c){ c.fillStyle='#a9713f'; c.fillRect(-120,0,1300,720); c.strokeStyle='rgba(74,42,15,.45)'; c.lineWidth=4; for(let x=-120;x<1180;x+=86){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,560); c.stroke(); }
  c.fillStyle='#ffe8a3'; c.strokeStyle='#5c3a1a'; c.lineWidth=12; c.beginPath(); c.roundRect(-40,40,210,170,10); c.fill(); c.stroke(); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(65,170,44,Math.PI,0); c.fill(); c.lineWidth=7; c.beginPath(); c.moveTo(65,44); c.lineTo(65,206); c.stroke();
  c.fillStyle='#e9c46a'; c.fillRect(-120,560,1300,160); c.strokeStyle='#c99a2e'; c.lineWidth=4; for(let k=0;k<60;k++){ const x=-110+(k*211)%1270, y=574+(k*47)%130; c.beginPath(); c.moveTo(x,y); c.lineTo(x+22,y-7+(k%3)*6); c.stroke(); } }

FILMS['encadrer-fraction']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':9.75,'01-fraction':7.92,'02-bidons':12.91,'03-encadrer':12.09,'04-question':18.22,'04b-reponse':15.88,'05-question':19.25,'05b-reponse':12.96,'06-appris':12.97,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fraction':1.3,'02-bidons':1.3,'03-encadrer':1.3,'04-question':8.4,'04b-reponse':1.3,'05-question':8.4,'05b-reponse':1.3,'06-appris':1.3});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:58px!important;min-height:104px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} 
    .frEF06P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frEF06P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF06P span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-fraction',w,k),
    m02=(w,k=1)=>mot('02-bidons',w,k),
    m03=(w,k=1)=>mot('03-encadrer',w,k),
    m04=(w,k=1)=>mot('04-question',w,k),
    m04b=(w,k=1)=>mot('04b-reponse',w,k),
    m05=(w,k=1)=>mot('05-question',w,k),
    m05b=(w,k=1)=>mot('05b-reponse',w,k),
    m06=(w,k=1)=>mot('06-appris',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF06P(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF06P(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };

  const finTitre=m00('Maud')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      fo(c,T,[[m06('numérateur'),'numérateur',CRAIE.r1],[m06('par'),' ÷ '],[m06('dénominateur'),'dénominateur',CRAIE.r0]],528,118,58,{fond:null});
      fo(c,T,[[m06('dix-sept'),[17,4],null,CRAIE.r1,CRAIE.r0],[m06('dix-sept'),' : '],[m06('dix-sept'),'17',CRAIE.r1],[m06('divisé'),' ÷ '],[m06('quatre'),'4',CRAIE.r0],[m06('quatre',2),' = 4, '],[m06('reste'),'reste 1',CRAIE.jaune]],528,255,66,{fond:null});
      fo(c,T,[[m06('Dix-sept',2),[17,4]],[m06('Dix-sept',2),' = 4 + '],[m06('Dix-sept',2),[1,4],CRAIE.jaune]],528,425,66,{fond:null});
      fo(c,T,[[m06('entre',2),'4',VERT],[m06('entre',2),' < '],[m06('entre',2),[17,4]],[m06('cinq'),' < '],[m06('cinq'),'5',VERT]],528,605,66,{lueur:T>=m06('cinq')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 9 grands pots d'un demi-bidon ; réponse : 9 ÷ 2 = 4, reste 1 */
      ardoise(c);
      if(T<r2){ const n=Math.floor(9*entreE(T,m05('remplit')+.1,m05('neuf')+.3)+.001); for(let k=0;k<n;k++) potEF06P(c,k<5?-10+k*112:46+(k-5)*112,k<5?118:240,86);
        fo(c,T,[[m05('pots'),'1 pot = '],[m05("d'un"),[1,2]],[m05("d'un"),' bidon']],215,322,50,{maxW:570});
        fo(c,T,[[m05('neuf'),'9 pots'],[m05('neuf',2),' = '],[m05('neuf',2),[9,2],null,ORANGE,BLEU],[m05('demis'),' de bidon']],215,468,50,{maxW:570});
        et(c,T,m05('Entre'),`entre quels entiers${NBSP}?`,215,624,50,ROSE,{lueur:1,maxW:560}); }
      else { const v=entreE(T,m05b('quatre',2),m05b('demi')+.4)*4.5; for(let k=0;k<5;k++) bidonEF06P(c,-5+k*110,182,90,150,Math.max(0,Math.min(1,v-k)),2);
        if(T<m05b('B')){ fo(c,T,[[m05b('Neuf'),'9'],[m05b('divisé'),' ÷ 2'],[m05b('quatre'),' = 4, '],[m05b('reste'),'reste 1',ORANGE]],215,260,54,{maxW:570});
          fo(c,T,[[m05b('neuf',2),[9,2]],[m05b('quatre',2),' = 4'],[m05b('demi'),' + '],[m05b('demi'),[1,2],ORANGE]],215,400,56,{maxW:570}); }
        const y=T<m05b('B')?570:300; fo(c,T,[[m05b('demi')+.5,'4',VERT],[m05b('demi')+.5,' < '],[m05b('demi')+.5,[9,2]],[m05b('demi')+.5,' < '],[m05b('demi')+.5,'5',VERT]],215,y,58,{lueur:1,maxW:540});
        et(c,T,m05b('B'),['✗ B : 9 demis,','pas 9 bidons'],215,466,46,ROUGE,{maxW:560});
        et(c,T,m05b('C'),['✗ C : le 2 est','le dénominateur'],215,624,46,ROUGE,{maxW:560}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 23 seaux ; réponse : 23 ÷ 4 = 5, reste 3 */
      ardoise(c);
      if(T<r1){ const n=Math.floor(23*entreE(T,m04('remplit'),m04('seaux')+.3)+.001); for(let k=0;k<n;k++) seauEF06P(c,-18+(k%6)*93,112+Math.floor(k/6)*103,74);
        fo(c,T,[[m04('vingt-trois'),'23 seaux'],[m04('vingt-trois',2),' = '],[m04('vingt-trois',2),[23,4],null,ORANGE,BLEU],[m04('bidon'),' de bidon']],215,508,50,{maxW:570});
        et(c,T,m04('Entre'),`entre quels entiers${NBSP}?`,215,642,50,ROSE,{lueur:1,maxW:560}); }
      else { const v=entreE(T,m04b('cinq',2),m04b('quarts')+.3)*5.75; for(let k=0;k<6;k++) bidonEF06P(c,-20+k*94,170,78,140,Math.max(0,Math.min(1,v-k)),4);
        if(T<m04b('A')){ fo(c,T,[[m04b('Vingt-trois'),'23'],[m04b('divisé'),' ÷ 4'],[m04b('cinq'),' = 5, '],[m04b('reste'),'reste 3',ORANGE]],215,250,54,{maxW:570});
          fo(c,T,[[m04b('cinq',2),[23,4]],[m04b('cinq',2),' = 5'],[m04b('trois',2),' + '],[m04b('trois',2),[3,4],ORANGE]],215,392,56,{maxW:570}); }
        const y=T<m04b('A')?568:288, t=m04b('quarts')+.5; fo(c,T,[[t,'5',VERT],[t,' < '],[t,[23,4]],[t,' < '],[t,'6',VERT]],215,y,58,{lueur:1,maxW:540});
        et(c,T,m04b('A'),['✗ A : des seaux,','pas des bidons'],215,448,46,ROUGE,{maxW:560});
        et(c,T,m04b('C'),`✗ C : 6 bidons = 24 seaux`,215,574,46,ROUGE,{maxW:560}); et(c,T,m04b('vingt-quatre'),"23, c'est moins",215,660,44,ROUGE,{maxW:560}); }
      tab.maj(); return; }

    if(T>=s3){ /* 03 : la droite graduée en quarts, de 0 à 6 */
      ardoise(c); const L={}; for(let k=0;k<=6;k++) L[k*4]=String(k); const e=T>=m03('entre')?1:0;
      droiteNA(c,T,-10,1066,330,24,{ecrits:L,taille:58,pasLueur:i=>i>=16&&i<20?e*.8:0,lueurs:{16:e,20:T>=m03('cinq')?1:0}});
      const x=-10+1076*17/24; if(T>=m03('dix-sept')){ c.save(); c.strokeStyle='#ff922b'; c.lineWidth=7; c.beginPath(); c.moveTo(x,212); c.lineTo(x,330); c.stroke(); c.fillStyle='#ff922b'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,330,15,0,7); c.fill(); c.stroke(); c.restore();
        fo(c,T,[[m03('dix-sept'),[17,4],ORANGE]],x,120,74); }
      et(c,T,m03('plus'),'plus de 4 bidons',290,480,50,BLEU); et(c,T,m03('pas'),'pas encore 5 bidons',800,480,50,ORANGE);
      fo(c,T,[[m03('Quatre',3),'4',VERT],[m03('plus',2),' < '],[m03('dix-sept',2),[17,4]],[m03('plus',3),' < '],[m03('cinq',3),'5',VERT]],528,624,60,{lueur:T>=m03('cinq',3)?1:0});
      tab.maj(); return; }

    if(T>=s1){ /* 01-02 : 17 seaux ; on les vide quatre par quatre dans des bidons */
      ardoise(c); const b2=T>=s2, dy=b2?[126,228]:[352,470], w=b2?80:90;
      const n=b2?17:Math.floor(17*entreE(T,m01('rempli'),m01('seaux')+.3)+.001);
      for(let k=0;k<n;k++){ const bl=Math.floor(k/4), tv=s2+.5+bl*.55+(k%4)*.12, vide=b2&&k<16&&T>=tv; seauEF06P(c,70+115*Math.floor(k/2),dy[k%2],w,vide?0:1,{lueur:b2&&k===16&&T>=m02('reste')&&T<m02('Dix-sept')?1:0}); }
      if(!b2){ fo(c,T,[[m01('seau'),'1 seau'],[m01("c'est"),' = '],[m01('quart'),[1,4],ORANGE],[m01('bidon'),' de bidon']],528,112,64);
        fo(c,T,[[m01('dix-sept'),'17 seaux'],[m01('dix-sept',2),' = '],[m01('dix-sept',2),[17,4],ORANGE],[m01('bidon',2),' de bidon']],528,600,64,{lueur:T>=m01('bidon',2)?1:0}); }
      else { for(let b=0;b<4;b++){ const t=s2+.5+b*.55, nv=[0,1,2,3].filter(k=>T>=t+k*.12+.1).length/4; bidonEF06P(c,70+115*(2*b+.5),438,140,188,nv,4); }
        et(c,T,m02('reste'),['il reste','1 seau'],1010,338,46,ORANGE);
        fo(c,T,[[m02('Dix-sept'),'17'],[m02('divisé'),' ÷ 4'],[m02('quatre',5),' = 4, '],[m02('reste',2),'reste 1',ORANGE]],528,502,60);
        fo(c,T,[[m02('Dix-sept',2),[17,4]],[m02("c'est"),' = '],[m02('quatre',6),'4'],[m02('plus'),' + '],[m02('quart'),[1,4],ORANGE]],528,640,56,{lueur:T>=m02('quart')?1:0}); }
      tab.maj(); return; }

    /* l'accroche : l'étable au petit matin ; Maud trait une vache ; 4 seaux = 1 bidon */
    etableEF06P(c); vacheEF06P(c,440,650,1.12,T);
    const j=Math.sin(T*6)*9, lait=T>=m00('trait')&&T<m00('Il')+.5;
    if(lait){ c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.moveTo(528,580+j*.4); c.lineTo(528,632); c.moveTo(556,580-j*.4); c.lineTo(556,632); c.stroke(); }
    persoEF06P(c,720,716,.98,{peau:'#e8b98a',haut:'#e8590c',salopette:'#1c5fb8',bottes:1,chauss:'#2b8a3e',cheveux:'#5c3317',coupe:'chignon',assis:1,mains:[[-190,-222+j],[-164,-226-j]]});
    seauEF06P(c,542,712,104,1);
    bidonEF06P(c,920,690,110,180,0,1); bidonEF06P(c,1050,690,110,180,0,1);
    et(c,T,m00('Maud'),'Maud',690,66,60,BLEU); et(c,T,m00('vachère'),'vachère',970,66,56,VERT);
    if(T>=m00('quatre')){ fo(c,T,[[m00('quatre'),'4 seaux de lait'],[m00('remplir'),' = '],[m00('bidon'),'1 bidon']],815,180,50,{lueur:T>=m00('bidon')?1:0}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Maud'); const phrase1=[qa('Maud remplit'),qa('vingt-trois seaux :'),qa('vingt-trois quarts'),qa('de bidon.'),qa(`Entre quels entiers${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Maud'); const phrase2=[qb('Maud remplit de grands'),qb("pots d'un demi-bidon."),qb('Elle en remplit neuf :'),qb('neuf demis.'),qb(`Entre quels entiers${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:m04b('B')-r1,
      phrase:phrase1,pause:pause1,
      choix:[['23 et 24',m04('A')-q1,m04('vingt-trois',3)-q1],['5 et 6',m04('B')-q1,m04('cinq')-q1],['6 et 7',m04('C')-q1,m04('six',2)-q1]],
      tete:[[r1+.1,'Réponse '],[m04b('B'),'B !']],reponse:[phraseE('entre 5 et 6',Array(4).fill(m04b('quarts')+.5))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:m05b('A')-r2,
      phrase:phrase2,pause:pause2,
      choix:[['4 et 5',m05('A')-q2,m05('quatre')-q2],['9 et 10',m05('B')-q2,m05('neuf',3)-q2],['2 et 3',m05('C')-q2,m05('deux')-q2]],
      tete:[[r2+.1,'Réponse '],[m05b('A'),'A !']],reponse:[phraseE('entre 4 et 5',Array(4).fill(m05b('demi')+.5))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-encadrer')-.3,'Encadrer<br>une fraction');
  return { clips,FIN,titre:"Les seaux de la vachère",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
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
