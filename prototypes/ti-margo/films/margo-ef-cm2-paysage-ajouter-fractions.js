/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — PAYSAGE 07 : « La grimpe de l'arboriste » (micro fraction_additionner), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-ajouter-fractions-paysage.json.
   Inès grimpe un arbre partagé en 8 parts égales : 1/2 = 4/8, puis 3/8 : 4/8 + 3/8 = 7/8 ; « 1/2 + 3/8 = 4/10 » barré.
   Q1 : 3/4 puis 1/8 : A 4/8, B 4/12, C 7/8 → C (3/4 = 6/8). Q2 : 5/6 − 1/12 : A 4/6, B 9/12, C 4/12 → B (5/6 = 10/12).
   Fractions toujours EMPILÉES. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe EF07P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF07P(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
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
function etiqEF07P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains ; assis = sur un tabouret ; tenue et coiffe en options */
function persoEF07P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,assis=0,harnais=0,gilet=0,mains=[[-74,-250],[74,-250]]}={}){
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
function fracEF07P(n,d){ return `<span class="frEF07P"><span>${n}</span><span>${d}</span></span>`; }
/* Le feuillage d'un platane autour de (x, y) ; r = le rayon du houppier */
function feuillageEF07P(c,x,y,r,T=0){ const d=Math.sin(T*1.2)*r*.02; for(const [a,b,k,co] of [[-.75,.2,.5,'#2f9e44'],[.75,.2,.5,'#2f9e44'],[-.4,-.42,.56,'#37b24d'],[.42,-.4,.56,'#37b24d'],[0,.05,.66,'#40c057'],[-.55,.5,.38,'#37b24d'],[.55,.5,.38,'#37b24d']]){ c.fillStyle=co; c.beginPath(); c.arc(x+a*r+d,y+b*r,k*r,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.16)'; for(let k=0;k<14;k++){ const g=k*2.4, u=r*.85*Math.sqrt(k/14); c.beginPath(); c.ellipse(x+Math.cos(g)*u+d,y+Math.sin(g)*u*.8,r*.09,r*.05,g,0,7); c.fill(); } }
/* L'ARBRE partagé en n parts égales, du pied au sommet : x = le milieu du tronc, yBas = le pied, w × h ; coul(i) = la couleur de la part i (0 = en bas) */
function arbreEF07P(c,x,yBas,w,h,n,coul,T=0,{rF=120,lueur=()=>0}={}){ feuillageEF07P(c,x,yBas-h+rF*.35,rF,T); c.save(); const p=h/n;
  for(let i=0;i<n;i++){ if(lueur(i)>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur(i)})`; c.fillRect(x-w/2-14,yBas-(i+1)*p,w+28,p); } c.fillStyle=coul(i)||'#c9a27a'; c.fillRect(x-w/2,yBas-(i+1)*p,w,p); }
  c.strokeStyle='#5c3a1a'; c.lineWidth=6; c.strokeRect(x-w/2,yBas-h,w,h); c.lineWidth=5; for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x-w/2,yBas-i*p); c.lineTo(x+w/2,yBas-i*p); c.stroke(); }
  c.fillStyle='#5c3a1a'; c.beginPath(); c.roundRect(x-w*.9,yBas-3,w*1.8,12,6); c.fill(); c.restore(); }
/* La petite SCIE courbe d'élagage, (x, y) = le manche */
function scieEF07P(c,x,y,s,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(40,-14); c.quadraticCurveTo(130,-26,196,12); c.lineTo(188,22); for(let k=0;k<9;k++){ const u=188-k*16.4; c.lineTo(u-6,16+Math.sin(k*.36)*-10); c.lineTo(u-14,24-Math.sin(k*.36)*10); } c.lineTo(40,14); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.roundRect(-46,-18,92,36,16); c.fill(); c.stroke(); c.restore(); }
/* INÈS, arboriste-grimpeuse, tenue par ses cordes : (x, yBas) = les pieds */
function inesEF07P(c,x,yBas,s,T,{corde=-20,mains=[[-96,-400],[-78,-300]],scie=1}={}){ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(4,8*s); c.beginPath(); c.moveTo(x,corde); c.lineTo(x,yBas-206*s); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=Math.max(2,3*s); c.setLineDash([10*s,12*s]); c.stroke(); c.restore();
  persoEF07P(c,x,yBas,s,{peau:'#8d5524',haut:'#2f9e44',bas:'#343a40',chauss:'#5c3317',cheveux:'#1c1410',coupe:'long',coiffe:'casque',harnais:1,gants:'#ffd43b',mains}); if(scie) scieEF07P(c,x+62*s,yBas-190*s,.62*s,1.35); }

FILMS['ajouter-fractions']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':10.56,'01-moitie':8.04,'02-ajouter':9.48,'03-denominateur':9.2,'04-question':18.09,'04b-reponse':15.03,'05-question':20.65,'05b-reponse':14.25,'06-appris':14.26,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moitie':1.3,'02-ajouter':1.3,'03-denominateur':1.3,'04-question':8.4,'04b-reponse':1.3,'05-question':8.4,'05b-reponse':1.3,'06-appris':1.3});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:58px!important;min-height:104px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} 
    .frEF07P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.9em;}
    .frEF07P span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF07P span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-moitie',w,k),
    m02=(w,k=1)=>mot('02-ajouter',w,k),
    m03=(w,k=1)=>mot('03-denominateur',w,k),
    m04=(w,k=1)=>mot('04-question',w,k),
    m04b=(w,k=1)=>mot('04b-reponse',w,k),
    m05=(w,k=1)=>mot('05-question',w,k),
    m05b=(w,k=1)=>mot('05b-reponse',w,k),
    m06=(w,k=1)=>mot('06-appris',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF07P(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF07P(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const OR='#ff922b', BL='#4dabf7';
  const finTitre=m00('Inès')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      fo(c,T,[[m06('parts'),'1. des parts de même taille :',CRAIE.jaune]],-30,108,58,{fond:null,gauche:true});
      fo(c,T,[[m06('trois'),[3,4]],[m06("c'est"),' = '],[m06('six'),[6,8],OR]],528,216,64,{fond:null});
      fo(c,T,[[m06("j'ajoute"),"2. j'ajoute les numérateurs :",CRAIE.ok]],-30,338,58,{fond:null,gauche:true});
      fo(c,T,[[m06("j'ajoute"),[6,8],OR],[m06("j'ajoute"),' + '],[m06("j'ajoute"),[1,8],CRAIE.r0],[m06('sept'),' = '],[m06('sept'),[7,8],CRAIE.ok]],528,450,64,{fond:null});
      fo(c,T,[[m06('Le'),"3. le dénominateur ne s'ajoute jamais"]],-30,602,58,{fond:null,gauche:true});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : les branches, 5/6 à couper ; réponse : 10/12 − 1/12 = 9/12 */
      ardoise(c); const enR=T>=r2;
      if(!enR){ c.save(); c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=34; c.beginPath(); c.moveTo(-50,130); c.lineTo(330,96); c.stroke(); c.lineWidth=15; c.beginPath(); c.moveTo(70,118); c.lineTo(130,50); c.moveTo(190,108); c.lineTo(250,166); c.stroke(); c.restore();
        for(const [a,b] of [[130,46],[104,74],[158,58],[254,170],[222,150],[330,92],[350,118]]){ c.fillStyle='#b08d3c'; c.beginPath(); c.ellipse(a,b,20,11,a,0,7); c.fill(); }
        scieEF07P(c,430+14*Math.sin(T*4),60,1,2.75);
        if(T>=m05('cinq')) bandePartsE(c,215,236,540,76,6,5,{coul:'#69db7c',z:zoom(T,m05('cinq'),.3)});
        fo(c,T,[[m05('reste'),'reste : '],[m05('cinq'),[5,6],VERT]],215,372,54);
        fo(c,T,[[m05('coupe'),'coupé avant midi : '],[m05('un'),[1,12],ORANGE]],215,512,50,{maxW:560});
        et(c,T,m05('Quelle'),`que reste-t-il${NBSP}?`,215,644,52,ROSE,{lueur:1}); }
      else { const d=T>=m05b('dix'), mo=T>=m05b('moins'), ote=entreE(T,m05b('un'),m05b('un')+.6);
        bandePartsE(c,215,100,540,110,d?12:6,i=>d?(i<9?1:i===9?1-ote:0):(i<5?1:0),{coul:'#69db7c'});
        if(mo&&ote>0){ const x=-55+45*9.5; c.strokeStyle='#e03131'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-16,62); c.lineTo(x+16,138); c.moveTo(x+16,62); c.lineTo(x-16,138); c.stroke(); }
        fo(c,T,[[m05b('Cinq'),[5,6],VERT],[m05b("c'est"),' = '],[m05b('dix'),[10,12],VERT]],215,255,58);
        fo(c,T,[[m05b('Dix',2),[10,12],VERT],[m05b('moins'),' − '],[m05b('un'),[1,12],ORANGE],[m05b('neuf'),' = '],[m05b('neuf'),[9,12]]],215,420,58,{maxW:560,lueur:T>=m05b('neuf')&&T<m05b('A')?1:0});
        et(c,T,m05b('A'),['✗ A et C : sixièmes','et douzièmes mélangés'],215,600,48,ROUGE,{maxW:560}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : un autre arbre, 3/4 puis 1/8 ; réponse : 6/8 + 1/8 = 7/8 */
      ardoise(c); const enR=T>=r1, huit=enR&&T>=m04b("c'est"), un=enR&&T>=m04b('un');
      const u=enR?.75+.125*entreE(T,m04b('un'),m04b('sept')):.75*douxE(entreE(T,m04('monte'),m04('tronc')+.2)), h=520;
      arbreEF07P(c,0,690,66,h,enR?(huit?8:4):4,i=>enR?(huit?(i<6?OR:i===6&&un?BL:null):(i<3?OR:null)):(i<3&&T>=m04('quarts')?OR:null),T,{rF:92});
      inesEF07P(c,92,690-h*u,.35,T,{scie:0});
      if(!enR){ fo(c,T,[[m04('trois'),[3,4],ORANGE],[m04('tronc'),' du tronc']],350,170,52,{maxW:320});
        fo(c,T,[[m04('puis'),'puis '],[m04('un',2),[1,8],BLEU]],350,340,58,{maxW:320});
        et(c,T,m04('Où'),`où est-elle${NBSP}?`,350,520,50,ROSE,{lueur:1,maxW:310}); }
      else { fo(c,T,[[m04b('Trois'),[3,4],ORANGE],[m04b("c'est"),' = '],[m04b('six'),[6,8],ORANGE]],350,92,56);
        fo(c,T,[[m04b('Six',2),[6,8],ORANGE],[m04b('plus'),' + '],[m04b('un'),[1,8],BLEU],[m04b('sept'),' = '],[m04b('sept'),[7,8]]],346,250,54,{maxW:316,lueur:T>=m04b('sept')&&T<m04b('A')?1:0});
        et(c,T,m04b('A'),['✗ A : quarts','et huitièmes','mélangés'],350,424,44,ROUGE,{maxW:310}); et(c,T,m04b('B'),['✗ B :','dénominateurs','ajoutés'],350,607,44,ROUGE,{maxW:310}); }
      tab.maj(); return; }

    if(T>=s1){ /* 01-03 : l'arbre en 8 parts égales ; la moitié, puis 3/8 ; les dénominateurs ne s'ajoutent pas */
      ardoise(c); const h=520, u=.5*douxE(entreE(T,m01('monte'),m01('moitié')+.4))+.375*douxE(entreE(T,m02('monte'),m02('huitièmes')));
      const mon=T>=m01('moitié'), tr=T>=m02('trois');
      arbreEF07P(c,170,690,86,h,8,i=>i<4&&mon?OR:i>=4&&i<7&&tr?BL:null,T,{rF:130,lueur:i=>T<m01('Inès')&&T>=m01('huit')+i*.12?.5:(T>=m03('huit')&&T<m03('Il')&&i===7?1:0)});
      inesEF07P(c,290,690-h*u,.36,T,{scie:0,mains:[[-150,-400],[-130,-300]]});
      if(T<s2){ et(c,T,m01('huit'),'8 parts égales',730,130,64,BLEU); et(c,T,m01('moitié'),'la moitié',730,270,60,ORANGE);
        fo(c,T,[[m01('un'),[1,2],ORANGE],[m01("c'est"),' = '],[m01('quatre'),[4,8],ORANGE]],730,480,100,{lueur:T>=m01('huitièmes')?1:0}); }
      else if(T<s3){ fo(c,T,[[m02('Quatre'),[4,8],ORANGE],[m02('plus'),' + '],[m02('trois',2),[3,8],BLEU],[m02('sept'),' = '],[m02('sept'),[7,8]]],740,230,92,{lueur:T>=m02('sept')&&T<m02('comme')?1:0});
        for(let k=0;k<7;k++){ const t=k<4?m02('quatre',2)+k*.08:m02('trois',3)+(k-4)*.08; pommeE(c,k<4?450+k*84:850+(k-4)*84,520,34,zoom(T,t,.4)); }
        if(T>=m02('plus',2)) ecrire(c,'+',776,520,80,CRAIE.blanc); }
      else { fo(c,T,[[s3,[1,2],ORANGE],[s3,' + '],[s3,[3,8],BLEU],[s3,' = '],[s3,[4,10],ROUGE]],740,210,92,{barre:m03("n'ajoute")});
        et(c,T,m03('Le'),['le dénominateur dit','la taille des parts :',"il ne s'ajoute pas"],740,520,60,NOIR,{maxW:780,lueur:T>=m03('taille',2)?1:0}); }
      tab.maj(); return; }

    /* l'accroche : le grand platane, Inès et ses cordes, la branche malade */
    c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; for(const [a,b] of [[60,330],[1000,420]]){ c.beginPath(); c.ellipse(a,b,90,28,0,0,7); c.ellipse(a+30,b-22,50,28,0,0,7); c.fill(); }
    feuillageEF07P(c,770,60,330,T);
    c.lineCap='round'; c.strokeStyle='#a07a4f'; c.lineWidth=52; c.beginPath(); c.moveTo(800,300); c.quadraticCurveTo(930,250,1090,150); c.stroke(); c.lineWidth=20; c.beginPath(); c.moveTo(960,240); c.lineTo(1000,330); c.stroke();
    c.fillStyle='#b5651d'; for(const [a,b,g] of [[1000,344,1],[976,320,.3],[1026,318,-.4],[1050,196,.5],[1092,160,0],[1110,130,1]]){ c.beginPath(); c.ellipse(a,b,26,13,g,0,7); c.fill(); }
    c.fillStyle='#c9a27a'; c.strokeStyle='#8a6a45'; c.lineWidth=6; c.beginPath(); c.moveTo(700,-10); c.lineTo(676,730); c.lineTo(880,730); c.lineTo(850,-10); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e6d3b3'; for(const [a,b,r] of [[740,160,26],[800,420,34],[726,560,28],[820,90,20],[760,300,18]]){ c.beginPath(); c.ellipse(a,b,r,r*1.6,.2,0,7); c.fill(); }
    inesEF07P(c,566,690-60*entreE(T,m00('grimpe'),m00('cordes')+.6),.98,T,{mains:[[122,-400+8*Math.sin(T*3)],[132,-290]]});
    et(c,T,m00('Inès'),'Inès',60,80,64,BLEU); et(c,T,m00('arboriste-grimpeuse'),['arboriste-','grimpeuse'],150,220,58,VERT);
    et(c,T,m00('malades'),['branche','malade'],1012,470,50,ORANGE); et(c,T,m00('cordes'),'des cordes',330,470,52,ROUGE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Inès'); const phrase1=[qa('Inès monte trois quarts'),qa('du tronc, puis encore'),qa('un huitième.'),qa(`Où est-elle${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('il'); const phrase2=[qb('Il reste cinq sixièmes'),qb('des branches à couper.'),qb('Inès en coupe'),qb('un douzième.')]; qb.jusque('Quelle'); phrase2.push(qb(`Quelle fraction reste${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:m04b('C')-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracEF07P(4,8),m04('A')-q1,m04('quatre')-q1],[fracEF07P(4,12),m04('B')-q1,m04('quatre',2)-q1],[fracEF07P(7,8),m04('C')-q1,m04('sept')-q1]],
      tete:[[r1+.1,'Réponse '],[m04b('C'),'C !']],reponse:[phraseE('sept huitièmes',[m04b('sept'),m04b('huitièmes',3)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:m05b('B')-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracEF07P(4,6),m05('A',3)-q2,m05('quatre')-q2],[fracEF07P(9,12),m05('B')-q2,m05('neuf')-q2],[fracEF07P(4,12),m05('C')-q2,m05('quatre',2)-q2]],
      tete:[[r2+.1,'Réponse '],[m05b('B'),'B !']],reponse:[phraseE('neuf douzièmes',[m05b('neuf'),m05b('douzièmes',3)])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-ajouter')-.3,'Ajouter<br>des fractions');
  return { clips,FIN,titre:"La grimpe de l'arboriste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
