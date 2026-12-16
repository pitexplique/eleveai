/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 08 : « Les shampoings de la toiletteuse » (micro fraction_produit_entier), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-fois-fraction-paysage.json.
   Jade : 2/5 de flacon par gros chien ; 3 chiens : 2/5 + 2/5 + 2/5 = 3 × 2/5 = 6/5 = 1 + 1/5. Le dénominateur ne bouge pas (entouré).
   Q1 : 5 × 3/8 : A 15/8, B 15/40, C 8/8 → A. Q2 : 4 × 2/5 : A 6/5, B 8/20, C 8/5 → C.
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF08P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF08P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
        if(p[5]&&T>=p[5]){ c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(5,taille*.08); c.beginPath(); c.arc(xm,y+t*.685,t*.57,0,7); c.stroke(); } }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  if(T>=barre){ const u=Math.min(1,(T-barre)/.4), a=x-w/2+10, b=y+h*.3; c.strokeStyle='#e03131'; c.lineWidth=Math.max(7,taille*.13); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(w-20)*u,b-h*.6*u); c.stroke(); }
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqEF08P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains ; assis = sur un tabouret ; tenue et coiffe en options */
function persoEF08P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,assis=0,harnais=0,gilet=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une fraction empilée pour la carte (HTML) */
function fracEF08P(n,d){ return `<span class="frEF08P"><span>${n}</span><span>${d}</span></span>`; }
/* Un FLACON de shampoing partagé en n parts égales : (x, yBas) = le milieu du fond ; pris(i) de 0 à 1, i = 0 en bas (le shampoing utilisé, en violet) */
function flaconEF08P(c,x,yBas,w,h,n,pris,{coul='#9775fa',lueur=0}={}){ const hc=h*.8, p=hc/n; c.save(); c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w*.62,yBas-h-8,w*1.24,h+18,w*.2); c.fill(); }
  c.fillStyle='#e64980'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,w*.035); c.beginPath(); c.roundRect(x-w*.1,yBas-h*.93,w*.2,h*.14,3); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.36,yBas-h,w*.52,h*.08,5); c.fill(); c.stroke();
  c.fillStyle='#f3f0ff'; c.beginPath(); c.roundRect(x-w/2,yBas-hc,w,hc,w*.14); c.fill(); c.save(); c.clip(); for(let i=0;i<n;i++){ const u=Math.max(0,Math.min(1,pris(i))); if(u>0){ c.fillStyle=coul; c.fillRect(x-w/2,yBas-p*(i+u),w,p*u+.5); } } c.restore();
  c.lineWidth=Math.max(3,w*.035); for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x-w/2,yBas-p*i); c.lineTo(x+w/2,yBas-p*i); c.stroke(); } c.lineWidth=Math.max(4,w*.05); c.beginPath(); c.roundRect(x-w/2,yBas-hc,w,hc,w*.14); c.stroke(); c.restore(); }
/* Une TÊTE d'animal de face, (x, y) = le milieu, r = le rayon : 'gros' (grand chien brun), 'caniche' (boucles), 'chat' (poils longs) */
function teteEF08P(c,x,y,r,sorte,coul){ c.save(); c.translate(x,y); c.scale(r/100,r/100); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=5;
  if(sorte==='gros'){ c.fillStyle='#7a4a1d'; for(const g of [-1,1]){ c.save(); c.translate(g*80,-40); c.rotate(-g*.25); c.beginPath(); c.ellipse(0,44,30,66,0,0,7); c.fill(); c.stroke(); c.restore(); } c.fillStyle=coul||'#c98f4e'; c.beginPath(); c.roundRect(-78,-92,156,168,70); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.beginPath(); c.ellipse(0,36,52,44,0,0,7); c.fill(); }
  if(sorte==='caniche'){ c.fillStyle=coul||'#f8f9fa'; for(const g of [-1,1]) for(const [a,b,k] of [[84,-20,30],[92,20,32],[84,58,28]]){ c.beginPath(); c.arc(g*a,b,k,0,7); c.fill(); c.stroke(); } for(const [a,b,k] of [[-44,-84,34],[44,-84,34],[0,-104,40]]){ c.beginPath(); c.arc(a,b,k,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,0,66,78,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,36,38,34,0,0,7); c.fill(); c.lineWidth=3; c.stroke(); c.lineWidth=5; }
  if(sorte==='chat'){ c.fillStyle=coul||'#ced4da'; c.beginPath(); for(let k=0;k<=36;k++){ const g=k*Math.PI/18, u=k%2?104:84; c.lineTo(Math.cos(g)*u,Math.sin(g)*u*.92+8); } c.closePath(); c.fill(); c.stroke(); for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*22,-70); c.lineTo(g*66,-116); c.lineTo(g*78,-46); c.closePath(); c.fill(); c.stroke(); c.save(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(g*40,-70); c.lineTo(g*62,-98); c.lineTo(g*68,-56); c.closePath(); c.fill(); c.restore(); }
    c.beginPath(); c.ellipse(0,0,74,66,0,0,7); c.fill(); c.lineWidth=3; for(const g of [-1,1]) for(const d of [-8,6,20]){ c.beginPath(); c.moveTo(g*26,24+d*.4); c.lineTo(g*88,18+d); c.stroke(); } }
  c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*28,-22,10,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*28+3,-26,3.5,0,7); c.fill(); }
  c.fillStyle=sorte==='chat'?'#f783ac':'#212529'; c.beginPath(); c.ellipse(0,16,sorte==='chat'?9:16,sorte==='chat'?7:12,0,0,7); c.fill(); c.lineWidth=4; c.beginPath(); c.moveTo(0,26); c.quadraticCurveTo(-6,44,-22,40); c.moveTo(0,26); c.quadraticCurveTo(6,44,22,40); c.stroke(); c.restore(); }
/* Le salon de toilettage : carrelage, étagère de flacons */
function salonEF08P(c){ c.fillStyle='#e3fafc'; c.fillRect(-120,0,1300,720); c.strokeStyle='#c5f6fa'; c.lineWidth=4; for(let x=-120;x<1180;x+=80){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,600); c.stroke(); } for(let y=40;y<600;y+=80){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); } c.fillStyle='#b9c7cf'; c.fillRect(-120,600,1300,120);
  c.fillStyle='#b07a45'; c.strokeStyle='#5c3a1a'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,560,400,20,6); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(-40,580,16,130); c.fillRect(284,580,16,130); }

FILMS['fois-fraction']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':10.62,'01-repeter':8.55,'02-produit':13,'03-plus-dun':5.39,'04-question':20.09,'04b-reponse':14.21,'05-question':18.86,'05b-reponse':12.65,'06-appris':12.8,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-repeter':1.3,'02-produit':1.3,'03-plus-dun':1.3,'04-question':8.4,'04b-reponse':1.3,'05-question':8.4,'05b-reponse':1.3,'06-appris':1.3});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:58px!important;min-height:104px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} 
    .frEF08P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frEF08P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF08P span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-repeter',w,k),
    m02=(w,k=1)=>mot('02-produit',w,k),
    m03=(w,k=1)=>mot('03-plus-dun',w,k),
    m04=(w,k=1)=>mot('04-question',w,k),
    m04b=(w,k=1)=>mot('04b-reponse',w,k),
    m05=(w,k=1)=>mot('05-question',w,k),
    m05b=(w,k=1)=>mot('05b-reponse',w,k),
    m06=(w,k=1)=>mot('06-appris',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF08P(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF08P(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const VIO='#7048e8';
  const finTitre=m00('Jade')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const t3=m06('Trois');
      fo(c,T,[[m06('Multiplier'),'3 × '],[m06('Multiplier'),[2,5],CRAIE.r1],[m06("l'ajouter"),' = '],[m06("l'ajouter"),[2,5],CRAIE.r1],[m06('plusieurs'),' + '],[m06('plusieurs'),[2,5],CRAIE.r1],[m06('fois'),' + '],[m06('fois'),[2,5],CRAIE.r1]],528,160,80,{fond:null});
      fo(c,T,[[t3,'3 × ',CRAIE.r1],[m06('deux'),[2,5],CRAIE.blanc,CRAIE.r1,CRAIE.r0],[m06('six'),' = '],[m06('six'),[6,5],CRAIE.blanc,CRAIE.r1,CRAIE.r0,m06('dénominateur')]],528,360,80,{fond:null});
      fo(c,T,[[m06('multiplie'),'je multiplie le numérateur',CRAIE.r1]],528,512,62,{fond:null});
      fo(c,T,[[m06('dénominateur'),'le dénominateur ne bouge pas',CRAIE.r0]],528,620,62,{fond:null});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 4 chats, 2/5 chacun ; réponse : 8/5 */
      ardoise(c); const CO=['#ced4da','#ffc078','#f8f9fa','#a08a70'];
      if(T<r2){ for(let k=0;k<4;k++) if(T>=m05('quatre')+k*.15) teteEF08P(c,90+(k%2)*250,104+Math.floor(k/2)*196,84*Math.min(1,zoom(T,m05('quatre')+k*.15,.3)),'chat',CO[k]);
        fo(c,T,[[m05('deux'),[2,5],VIO],[m05('flacon'),' de flacon'],[m05('chacun'),' chacun']],215,478,54,{maxW:560});
        et(c,T,m05('Combien'),`combien de flacons${NBSP}?`,215,632,52,ROSE,{lueur:1,maxW:550}); }
      else { for(let k=0;k<4;k++){ teteEF08P(c,-27+k*145,112,34,'chat',CO[k]); flaconEF08P(c,50+k*145,186,60,170,5,i=>i<2?entreE(T,m05b('Quatre')+k*.25,m05b('Quatre')+k*.25+.4):0); }
        fo(c,T,[[m05b('Quatre'),'4 × ',ORANGE],[m05b('deux'),[2,5],null,ORANGE,BLEU],[m05b('huit'),' = '],[m05b('huit',2),[8,5],null,ORANGE,BLEU,m05b('dénominateur')]],215,310,74,{maxW:560,lueur:T>=m05b('huit',2)&&T<m05b('A')?1:0});
        et(c,T,m05b('A'),'✗ A : 4 + 2',215,462,50,ROUGE); et(c,T,m05b('B'),['✗ B : dénominateur','multiplié'],215,602,50,ROUGE,{maxW:560}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 5 caniches, 3/8 chacun ; réponse : 15/8 */
      ardoise(c); const CO=['#f8f9fa','#ced4da','#ffd8a8','#f8f9fa','#a08a70'];
      if(T<r1){ const n=T>=m04('cinq')?5:T>=m04('caniche')?1:0; for(let k=0;k<n;k++){ const t=k?m04('cinq')+(k-1)*.12:m04('caniche'); teteEF08P(c,k<3?20+k*195:118+(k-3)*195,k<3?104:282,62*Math.min(1,zoom(T,t,.3)),'caniche',CO[k]); }
        fo(c,T,[[m04('caniche'),'1 caniche : '],[m04('trois'),[3,8],VIO],[m04('flacon'),' de flacon']],215,434,50,{maxW:570});
        et(c,T,m04('cinq'),'5 caniches',215,550,50,BLEU);
        et(c,T,m04('Combien'),`combien de flacons${NBSP}?`,215,652,50,ROSE,{lueur:1,maxW:550}); }
      else { const t=m04b('Cinq'); for(let k=0;k<5;k++) flaconEF08P(c,-9+k*112,178,72,162,8,i=>i<3?entreE(T,t+k*.2,t+k*.2+.4):0);
        fo(c,T,[[t,[3,8],VIO],[t+.2,' + '],[t+.2,[3,8],VIO],[t+.4,' + '],[t+.4,[3,8],VIO],[t+.6,' + '],[t+.6,[3,8],VIO],[t+.8,' + '],[t+.8,[3,8],VIO]],215,256,50,{maxW:570});
        fo(c,T,[[m04b('cinq',2),'5 × ',ORANGE],[m04b('trois',2),[3,8],null,ORANGE,BLEU],[m04b('quinze'),' = '],[m04b('quinze'),[15,8],null,ORANGE,BLEU,m04b('toujours')]],215,402,60,{maxW:560,lueur:T>=m04b('Quinze',2)&&T<m04b('B')?1:0});
        et(c,T,m04b('B'),['✗ B : dénominateur','multiplié'],215,547,46,ROUGE,{maxW:560}); et(c,T,m04b('C'),'✗ C : 3 + 5',215,660,46,ROUGE); }
      tab.maj(); return; }

    if(T>=s3){ /* 03 : 6/5, c'est un flacon entier et 1/5 du suivant */
      ardoise(c); const a=entreE(T,m03('un'),m03('entier')+.2)*5, b=entreE(T,m03('un',2),m03('cinquième')+.4);
      flaconEF08P(c,435,490,170,440,5,i=>a-i); flaconEF08P(c,640,490,170,440,5,i=>i?0:b);
      et(c,T,m03('flacon'),['un flacon','entier'],130,290,56,VIO); et(c,T,m03('cinquième'),['un cinquième','du suivant'],945,290,50,VIO);
      fo(c,T,[[m03('Six'),[6,5]],[m03("c'est"),' = '],[m03('un'),'1'],[m03('plus'),' + '],[m03('un',2),[1,5],ORANGE]],528,612,72,{lueur:T>=m03('cinquième')?1:0});
      tab.maj(); return; }

    if(T>=s2){ /* 02 : le produit, le dénominateur ne bouge pas */
      ardoise(c); const td=m02('dénominateur');
      fo(c,T,[[m02('Trois'),'3 × ',ORANGE],[m02('deux'),[2,5],null,ORANGE,BLEU,td],[m02("c'est"),' = '],[m02('six'),[6,5],null,ORANGE,BLEU,td]],528,180,122);
      fo(c,T,[[m02('numérateur'),'le numérateur : '],[m02('trois',2),'3'],[m02('fois',2),' × '],[m02('deux',2),'2'],[m02('six',2),' = 6']],528,430,66,{coul:ORANGE,lueur:T>=m02('six',2)&&T<td?1:0});
      et(c,T,td,'le dénominateur ne bouge pas : 5',528,592,62,BLEU,{lueur:T>=m02('bouge')?1:0});
      tab.maj(); return; }

    if(T>=s1){ /* 01 : 3 gros chiens, 2/5 + 2/5 + 2/5 */
      ardoise(c); const CO=['#c98f4e','#e9ecef','#8d6e63'], td=[m01('Deux'),m01('deux',2),m01('deux',3)];
      for(let k=0;k<3;k++){ const x=170+k*358; if(T>=m01('trois')+k*.2) teteEF08P(c,x-82,190,86*Math.min(1,zoom(T,m01('trois')+k*.2,.3)),'gros',CO[k]); if(T>=m01('chiens')) flaconEF08P(c,x+92,318,112,268,5,i=>i<2?entreE(T,td[k]+i*.25,td[k]+i*.25+.35):0); }
      fo(c,T,[[td[0],[2,5],VIO],[m01('plus'),' + '],[td[1],[2,5],VIO],[m01('plus',2),' + '],[td[2],[2,5],VIO],[m01('six'),' = '],[m01('six'),[6,5]],[m01('flacon'),' de flacon']],528,520,92,{maxW:1080,lueur:T>=m01('flacon')?1:0});
      tab.maj(); return; }

    /* l'accroche : le salon, Jade lave un gros chien dans la baignoire */
    salonEF08P(c); for(let k=0;k<4;k++) flaconEF08P(c,-20+k*98,557,66,170,5,()=>1,{coul:['#9775fa','#f783ac','#63e6be','#ffd43b'][k]});
    c.fillStyle='#c98f4e'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(800,400,210,200,70); c.fill(); c.stroke(); teteEF08P(c,905,336+3*Math.sin(T*2),112,'gros');
    persoEF08P(c,585,712,.94,{peau:'#f1c8a5',haut:'#f783ac',bas:'#495057',tablier:'#1098ad',cheveux:'#a5501c',coupe:'chignon',gants:'#ffd43b',mains:[[198,-268+8*Math.sin(T*5)],[226,-214-8*Math.sin(T*5)]]});
    c.fillStyle='#fff'; c.strokeStyle='#74909c'; c.lineWidth=6; c.beginPath(); c.moveTo(706,540); c.lineTo(1120,540); c.quadraticCurveTo(1112,688,1050,690); c.lineTo(776,690); c.quadraticCurveTo(712,688,706,540); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(694,524,438,26,13); c.fill(); c.stroke();
    for(let k=0;k<13;k++){ c.fillStyle='#fff'; c.strokeStyle='#c5f6fa'; c.lineWidth=3; c.beginPath(); c.arc(726+k*31,518-((k*37)%22)+3*Math.sin(T*2+k),24+(k%3)*6,0,7); c.fill(); c.stroke(); }
    et(c,T,m00('Jade'),'Jade',40,70,62,BLEU); et(c,T,m00('toiletteuse'),'toiletteuse',330,70,58,VERT);
    fo(c,T,[[m00('gros'),'1 gros chien : '],[m00('deux'),[2,5],VIO],[m00("d'un"),' de flacon']],235,205,50,{maxW:620,lueur:T>=m00('flacon')?1:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Pour un caniche, Jade'),qa('utilise trois huitièmes'),qa('de flacon. Elle lave'),qa('cinq caniches.'),qa(`Combien de flacons${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('quatre'); const phrase2=[qb('Quatre chats à poils'),qb('longs, avec deux'),qb('cinquièmes de flacon'),qb('chacun.'),qb(`Combien de flacons${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:m04b('A')-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracEF08P(15,8),m04('A')-q1,m04('quinze')-q1],[fracEF08P(15,40),m04('B')-q1,m04('quinze',2)-q1],[fracEF08P(8,8),m04('C')-q1,m04('huit')-q1]],
      tete:[[r1+.1,'Réponse '],[m04b('A'),'A !']],reponse:[phraseE('quinze huitièmes',[m04b('Quinze',2),m04b('huitièmes',3)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:m05b('C')-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracEF08P(6,5),m05('A',2)-q2,m05('six')-q2],[fracEF08P(8,20),m05('B')-q2,m05('huit')-q2],[fracEF08P(8,5),m05('C')-q2,m05('huit',2)-q2]],
      tete:[[r2+.1,'Réponse '],[m05b('C'),'C !']],reponse:[phraseE('huit cinquièmes',[m05b('huit',2),m05b('cinquièmes')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-produit')-.3,'Multiplier<br>une fraction');
  return { clips,FIN,titre:"Les shampoings de la toiletteuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
