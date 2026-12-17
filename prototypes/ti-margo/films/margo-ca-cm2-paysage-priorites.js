/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 46 : « Le chariot de la femme de chambre », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-priorites-paysage.json.
   Camille : 5 + 3 × 4 = 5 + 12 = 17 ; 3 × (4 + 2) = 3 × 6 = 18 ; sans parenthèses 3 × 4 + 2 = 14. Le calcul à faire d'abord est entouré, son résultat le remplace dessous.
   Q1 : 8 + 5 × 6 : A 38, B 78, C 19 → A. Q2 : (2 + 4) × (3 + 1) : A 15, B 10, C 24 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA46P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA46P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA46P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneCA46P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA46P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
function calculCA46P(c,T,parts,x,y,taille,{sous=null,anneaux=[],lueur=0,maxW=2000,fond='#fff9db'}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; let ws=parts.map(p=>c.measureText(p[1]).width), E=i=>taille*.17*(anneaux.filter(a=>a[1]===i).length+anneaux.filter(a=>a[2]+1===i).length), W=ws.reduce((a,b)=>a+b,0)+taille*.17*anneaux.length*2; const k=Math.min(1,(maxW-taille)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W*=k; }
  let xx=x-W/2; const X=parts.map((p,i)=>{ xx+=E(i); const m=xx+ws[i]/2; xx+=ws[i]; return m; }); if(sous){ const d=sous[1]-X[sous[0]]; X.forEach((m,i)=>X[i]=m+d); } const n=parts.length-1, x0=X[0]-ws[0]/2-E(0), x1=X[n]+ws[n]/2+E(n+1), R=anneaux.map(a=>[X[a[1]]-ws[a[1]]/2,X[a[2]]+ws[a[2]]/2]);
  if(T>=Math.min(...parts.map(p=>p[0]))){ const h=taille*1.6, g=x0-taille*.5, w=x1-x0+taille; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(g-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
    c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(g,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); c.textAlign='center'; c.textBaseline='middle';
    anneaux.forEach((a,i)=>{ if(T<a[0]) return; const u=Math.min(1.1,zoom(T,a[0],.4)), m=(R[i][0]+R[i][1])/2, rw=(R[i][1]-R[i][0])/2+taille*.17; c.fillStyle='#ffe8a3'; c.strokeStyle=a[3]||'#e67700'; c.lineWidth=taille*.075; c.beginPath(); c.roundRect(m-rw*u,y-taille*.65*u,2*rw*u,taille*1.3*u,taille*.5); c.fill(); c.stroke(); });
    parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||'#212529'; c.fillText(p[1],X[i],y+taille*.04); } }); }
  c.restore(); return { X, R:R.map(r=>(r[0]+r[1])/2), bas:y+taille*.8 }; }
/* La flèche qui descend du calcul entouré vers son résultat */
function descenteCA46P(c,T,t,x,y0,y1,coul='#ff922b'){ if(T<t) return; const u=entreE(T,t,t+.35), y=y0+(y1-y0)*u; c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y); c.moveTo(x-14,y-14); c.lineTo(x,y); c.lineTo(x+14,y-14); c.stroke(); c.restore(); }
/* Une PILE de n pièces de linge plié, (x, yBas) = le milieu du bas ; drap = 1 : un drap blanc à liseré violet, sinon une serviette turquoise */
function pileCA46P(c,x,yBas,n,w,{drap=0,lueur=0}={}){ const h=w*.25; c.save(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-w/2-9,yBas-n*h-9,w+18,n*h+18,12); c.fill(); } for(let k=0;k<n;k++){ const y=yBas-(k+1)*h; c.fillStyle=drap?'#ffffff':'#66d9e8'; c.strokeStyle=drap?'#5f3dc4':'#0b7285'; c.lineWidth=Math.max(2.5,w*.032); c.beginPath(); c.roundRect(x-w/2,y,w,h,h*.45); c.fill(); c.stroke(); c.fillStyle=drap?'#b197fc':'#e3fafc'; c.fillRect(x+w*.22,y+c.lineWidth/2,w*.1,h-c.lineWidth); c.beginPath(); c.moveTo(x-w*.4,y+h*.52); c.lineTo(x+w*.12,y+h*.52); c.lineWidth*=.6; c.stroke(); } c.restore(); }
/* Une CHAMBRE : 4 serviettes et nd draps, (x, y) = le coin haut gauche */
function chambreCA46P(c,x,y,w,h,ns,nd,{manque=0,nom=''}={}){ c.fillStyle='#ffe8cc'; c.strokeStyle='#c98f4e'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.stroke(); if(ns) pileCA46P(c,x+w*.29,y+h-14,ns,w*.36); if(nd) pileCA46P(c,x+w*.72,y+h-14,nd,w*.4,{drap:1}); if(manque){ c.strokeStyle='#c92a2a'; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.roundRect(x+w*.53,y+h-14-w*.2,w*.38,w*.2,8); c.stroke(); c.setLineDash([]); ecrire(c,'?',x+w*.72,y+h-12-w*.1,w*.18,'#c92a2a'); } if(nom) ecrire(c,nom,x+w/2,y+26,30,'#7a4f1f'); }
/* Un COUSSIN et une COUVERTURE, (x, y) = le centre */
function coussinCA46P(c,x,y,r,coul='#ff8787'){ c.fillStyle=coul; c.strokeStyle='#862e2e'; c.lineWidth=3; c.lineJoin='round'; c.beginPath(); c.moveTo(x-r,y-r); c.quadraticCurveTo(x,y-r*.7,x+r,y-r); c.quadraticCurveTo(x+r*.72,y,x+r,y+r); c.quadraticCurveTo(x,y+r*.7,x-r,y+r); c.quadraticCurveTo(x-r*.72,y,x-r,y-r); c.closePath(); c.fill(); c.stroke(); }
function couvertureCA46P(c,x,y,w,h){ c.fillStyle='#4dabf7'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,6); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.fillRect(x-w/2+w*.2,y-h/2+2,w*.1,h-4); c.fillRect(x+w*.2,y-h/2+2,w*.1,h-4); }
/* L'HÔTEL de la question 2 : 4 chambres en haut, 2 en bas ; montre(bas ou haut), nc coussins, co couverture ; lueur sur les chambres */
function hotelCA46P(c,x,y,w,h,{bas=0,haut=0,nc=0,co=0,lueur=0}={}){ c.fillStyle='#e9dcc7'; c.strokeStyle='#7a4f1f'; c.lineWidth=6; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); c.fillStyle='#c0392b'; c.fillRect(x-10,y-14,w+20,18); c.beginPath(); c.moveTo(x,y+h/2); c.lineTo(x+w,y+h/2); c.stroke(); const W=w/4, H=h/2;
  for(let e=0;e<2;e++) for(let j=0;j<4;j++){ if(e===1&&(j===1||j===2)){ if(j===1){ c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2c12'; c.lineWidth=4; c.beginPath(); c.roundRect(x+w/2-W*.42,y+H+H*.28,W*.84,H*.72-3,[14,14,0,0]); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+w/2,y+H+H*.28); c.lineTo(x+w/2,y+h-3); c.stroke(); } continue; }
    const on=e?bas:haut, rx=x+j*W+W*.08, ry=y+e*H+H*.1, rw=W*.84, rh=H*.8; c.fillStyle=on?'#fff3bf':'#8a94a0'; c.strokeStyle=on&&lueur?'#f59f00':'#495057'; c.lineWidth=on&&lueur?8:4; c.beginPath(); c.roundRect(rx,ry,rw,rh,8); c.fill(); c.stroke(); if(!on) continue;
    const r=rw*.13; for(let k=0;k<nc;k++) coussinCA46P(c,rx+rw*(.2+k*.3),ry+rh*.32,r); if(co) couvertureCA46P(c,rx+rw/2,ry+rh*.72,rw*.7,rh*.28); } }

FILMS['priorites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.215,'01-fois-dabord':15.755,'02-parentheses':15.36,'03-pourquoi':8.345,'04-question':18.665,'04b-reponse':13.55,'05-question':22.28,'05b-reponse':16.81,'06-appris':12.56,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fois-dabord':1.2,'02-parentheses':1.2,'03-pourquoi':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['priorites'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #titre{font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-fois-dabord'), m2=M('02-parentheses'), m3=M('03-pourquoi'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Camille')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqCA46P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA46P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const pas=(t,y,num,txt)=>ligneCA46P(c,T,t,num+'. '+txt,-60,y,62,CRAIE.jaune), boite=(t,x,y,s,coul)=>{ if(T<t) return; c.fillStyle=coul; c.beginPath(); c.roundRect(x-62,y-50,124,100,18); c.fill(); ecrire(c,s,x,y+3,70,'#17303f'); };
      pas(mA('parenthèses'),115,1,'les parenthèses'); boite(mA('parenthèses'),920,115,'( )','#ffd8a8');
      pas(mA('multiplications'),255,2,'les × et les ÷'); boite(mA('multiplications'),920,255,'×','#a5d8ff'); boite(mA('divisions'),1070,255,'÷','#a5d8ff');
      pas(mA('additions'),395,3,'les + et les −'); boite(mA('additions'),920,395,'+','#b2f2bb'); boite(mA('soustractions'),1070,395,'−','#b2f2bb');
      calculCA46P(c,T,[[mA('Cinq'),'5'],[mA('plus'),' + '],[mA('trois'),'3'],[mA('fois'),' × '],[mA('quatre'),'4'],[mA('dix-sept'),' = 17',VERT]],530,590,104,{anneaux:[[mA('quatre')+.3,2,4]],lueur:T>=mA('dix-sept')?1:0});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const tc=n2('calcul'); hotelCA46P(c,-72,80,556,390,{bas:T>=n2('Deux'),haut:T>=n2('quatre'),nc:T>=n2('trois')?Math.min(3,1+Math.floor((T-n2('trois'))/.15)):0,co:T>=n2('couverture')});
        calculCA46P(c,T,[[tc,'(2 + 4)'],[tc,' × '],[tc,'(3 + 1)'],[n2('Combien'),' = ?',ROSE]],206,590,74,{maxW:570,lueur:1}); }
      else { const t6=p2('six'), t4=p2('quatre',2), t24=p2('vingt-quatre'), tp=p2('parenthèses'); hotelCA46P(c,-27,34,490,170,{bas:1,haut:1,nc:3,co:1,lueur:T>=p2('Deux')&&T<p2('Trois')?1:0});
        const g=calculCA46P(c,T,[[r2,'(2 + 4)'],[r2,' × '],[r2,'(3 + 1)']],214,272,64,{maxW:545,anneaux:[[tp,0,0],[tp+.25,2,2,'#1c7ed6']]}); descenteCA46P(c,T,t6-.3,g.R[0],326,352); descenteCA46P(c,T,t4-.3,g.R[1],326,352,'#4dabf7'); et(t6,'6 chambres',g.R[0],391,40,ORANGE); et(t4,'4 objets',g.R[1],391,40,BLEU);
        calculCA46P(c,T,[[p2('Six',2),'6',ORANGE],[p2('fois'),' × '],[p2('quatre',3),'4',BLEU],[t24,' = 24',VERT]],218,503,66,{lueur:T>=t24&&T<p2('oublie')?1:0});
        et(p2('oublie')-.1,'✗ A : parenthèses oubliées',218,602,40,ROUGE,{maxW:575}); et(p2('ajoute')-.1,'✗ B : tout ajouté',218,675,40,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const tc=n1('huit',2); if(T>=n1('Huit')) for(let k=0;k<8;k++) pileCA46P(c,-54+k*74,110,1,66,{drap:1}); et(n1('draps'),'8 draps',205,175,48,BLEU);
        if(T>=n1('cinq')) for(let k=0;k<5;k++) pileCA46P(c,-36+k*120,420,6,104,{drap:1}); et(n1('piles'),T>=n1('six')?'5 piles de 6':'5 piles',205,485,48,ORANGE);
        calculCA46P(c,T,[[tc,'8'],[n1('plus',2),' + '],[n1('cinq',2),'5'],[n1('fois'),' × '],[n1('six',2),'6'],[n1('Combien'),' = ?',ROSE]],210,617,82,{lueur:1,maxW:540}); }
      else { const t30=p1('trente'), tm=p1('multiplication'); for(let k=0;k<8;k++) pileCA46P(c,-58+(k%4)*58,k<4?88:120,1,50,{drap:1}); ecrire(c,'+',174,96,50,CRAIE.blanc); for(let k=0;k<5;k++) pileCA46P(c,240+k*60,122,6,52,{drap:1,lueur:T>=tm&&T<p1('Huit')?.9:0});
        const g=calculCA46P(c,T,[[r1,'8'],[r1,' + '],[r1,'5'],[r1,' × '],[r1,'6']],145,235,76,{anneaux:[[tm,2,4]]}); descenteCA46P(c,T,t30-.3,g.R[0],308,360);
        calculCA46P(c,T,[[p1('Huit'),'8'],[p1('plus'),' + '],[t30,'30',ORANGE],[p1('trente-huit'),' = 38',VERT]],205,432,76,{sous:[2,g.R[0]],lueur:T>=p1('trente-huit')&&T<p1('commence')?1:0});
        et(p1('commence')-.1,'✗ B : 8 + 5 d\'abord',205,577,46,ROUGE); et(p1('ajoute')-.1,'✗ C : tout ajouté',205,667,46,ROUGE); }
    } else if(T>=l3){
      const ts=m3('Sans'), tq=m3('quatorze'), tb=m3('manquerait'), ta=m3('parenthèses',2);
      et(ts,'sans parenthèses',215,75,54,ORANGE,{maxW:560}); fo([[m3('trois'),'3'],[m3('fois'),' × '],[m3('quatre'),'4'],[m3('plus'),' + '],[m3('deux'),'2'],[tq,' = 14',ROUGE]],215,205,74,{maxW:570});
      if(T>=tq) for(let k=0;k<3;k++) chambreCA46P(c,-70+k*195,350,178,125,4,k?0:2,{manque:k&&T>=tb}); if(T>=tb){ const u=entreE(T,tb,tb+.4); c.strokeStyle='#e03131'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-40,245); c.lineTo(-40+510*u,245-80*u); c.stroke(); } et(m3('draps'),['il manque','des draps !'],215,600,48,ROUGE,{maxW:560});
      et(ta,'avec parenthèses',845,75,54,VERT,{maxW:560}); fo([[ta+.2,'3 × (4 + 2)'],[ta+.2,' = 18',VERT]],845,205,74,{maxW:570,lueur:1}); if(T>=ta+.2) for(let k=0;k<3;k++) chambreCA46P(c,560+k*195,350,178,125,4,2); et(m3('changent'),['les parenthèses','changent tout !'],845,600,48,VERT,{maxW:580});
    } else if(T>=l2){
      const t6=m2('six'), tt=m2('dix-huit'); for(let k=0;k<3;k++) if(T>=m2('trois')+k*.12) chambreCA46P(c,-75,20+k*232,400,216,T>=m2('quatre')?4:0,T>=m2('deux')?2:0); 
      et(m2('quatre'),'4 serviettes et 2 draps par chambre',765,70,46,BLEU,{maxW:760});
      const g=calculCA46P(c,T,[[m2('Trois',2),'3'],[m2('fois'),' × '],[m2('parenthèses'),'('],[m2('quatre',2),'4'],[m2('plus'),' + '],[m2('deux',2),'2'],[m2('parenthèses'),')']],720,230,100,{anneaux:[[m2('parenthèse'),2,6]]}); descenteCA46P(c,T,t6-.3,g.R[0],330,392);
      calculCA46P(c,T,[[m2('Trois',3),'3'],[m2('fois',2),' × '],[t6,'6',ORANGE],[tt,' = 18',VERT]],720,490,100,{sous:[2,g.R[0]],lueur:T>=tt?1:0}); et(m2('pièces'),'18 pièces de linge',750,650,60,VERT);
    } else if(T>=l1){
      const tm=m1('multiplication'), td=m1('douze'), tf=m1('dix-sept'); if(T>=m1('cinq')) for(let k=0;k<5;k++) if(T>=m1('cinq')+k*.07) pileCA46P(c,-52+k*80,125,1,74); et(m1('serviettes'),'5 serviettes',108,200,54,BLEU);
      if(T>=m1('trois')) for(let k=0;k<3;k++) pileCA46P(c,-28+k*136,520,4,122,{lueur:T>=tm&&T<m1('Cinq',3)?1:0}); et(m1('piles'),T>=m1('quatre')?'3 piles de 4':'3 piles',108,605,54,ORANGE);
      const g=calculCA46P(c,T,[[m1('Cinq',2),'5'],[m1('plus',2),' + '],[m1('trois',2),'3'],[m1('fois'),' × '],[m1('quatre',2),'4']],670,140,104,{anneaux:[[tm,2,4]]}); descenteCA46P(c,T,td-.3,g.R[0],238,322);
      calculCA46P(c,T,[[m1('Cinq',3),'5'],[m1('plus',3),' + '],[td,'12',ORANGE],[tf,' = 17',VERT]],670,425,104,{sous:[2,g.R[0]],lueur:T>=tf?1:0}); et(m1('serviettes',2),'17 serviettes',730,610,62,VERT);
    } else { /* l'accroche */
      c.fillStyle='#f3e3c8'; c.fillRect(-120,0,1300,720); c.fillStyle='#e6cfa6'; for(let k=0;k<9;k++) c.fillRect(-110+k*150,0,22,560); c.fillStyle='#c98f4e'; c.fillRect(-120,545,1300,18); c.fillStyle='#a61e4d'; c.fillRect(-120,563,1300,157); c.fillStyle='#e8c468'; c.fillRect(-120,580,1300,7); c.fillRect(-120,690,1300,7);
      /* la chambre, porte ouverte */
      c.fillStyle='#8a5a2b'; c.fillRect(655,118,500,447); c.fillStyle='#d0ebff'; c.fillRect(672,135,466,430); c.fillStyle='#e0ad6b'; c.fillRect(672,480,466,85); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.fillRect(700,165,120,130); c.fillStyle='#74c0fc'; c.fillRect(708,173,104,114); c.strokeRect(700,165,120,130); c.beginPath(); c.moveTo(760,165); c.lineTo(760,295); c.stroke();
      c.strokeStyle='#4a2c12'; c.fillStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(1088,290,32,240,10); c.fill(); c.stroke(); c.fillRect(735,470,360,34); c.strokeRect(735,470,360,34); c.fillRect(745,500,18,40); c.fillRect(1070,500,18,40); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(735,415,352,62,18); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.strokeStyle='#0b3d7a'; c.beginPath(); c.roundRect(728,400,230,80,14); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(985,372,96,52,20); c.fill(); c.stroke();
      /* le chariot de linge et Camille */
      const b=Math.sin(T*2.1), dxp=b*14, X0=165+dxp; c.strokeStyle='#868e96'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(X0-170,300); c.lineTo(X0-170,640); c.moveTo(X0+170,290); c.lineTo(X0+170,640); c.stroke(); c.lineWidth=10; c.beginPath(); c.moveTo(X0+170,330); c.lineTo(X0+232,330); c.stroke(); for(const y of [440,628]){ c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(X0-178,y,356,18,6); c.fill(); c.stroke(); } for(const rx of [X0-140,X0+140]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(rx,664,19,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(rx,664,7,0,7); c.fill(); }
      pileCA46P(c,X0-92,438,5,140); pileCA46P(c,X0+78,438,4,146,{drap:1}); pileCA46P(c,X0-92,626,4,140,{drap:1}); pileCA46P(c,X0+78,626,5,146);
      persoCA46P(c,500+dxp,700,1.06,{peau:'#c68642',cheveux:'#2b1a10',coupe:'chignon',haut:'#3b5bdb',bas:'#343a40',tablier:'#ffffff',mains:[[-98,-346],[-70,-330]]});
      et(m0('Camille'),'Camille',500,62,58,BLEU); et(m0('femme'),'femme de chambre',115,62,48,VERT,{maxW:375}); et(m0('lits'),'un lit bien fait',905,62,52,ORANGE); et(m0('serviettes'),['des serviettes','propres'],105,172,42,BLEU,{maxW:340}); et(m0('chambres'),'une chambre propre',865,655,48,VERT);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('Huit draps, plus',[n1('Huit'),n1('draps'),n1('plus')]),phraseE('5 piles de 6 draps.',[n1('cinq'),n1('piles'),n1('de'),n1('six'),n1('draps',2)])]; qa.jusque('Combien'); phr1.push(qa(`Combien de draps${NBSP}?`));
  const phr2=[phraseE('Dans chaque chambre :',[n2('Dans'),n2('chacune'),n2('chacune'),n2('chacune')]),phraseE('3 coussins,',[n2('trois'),n2('coussins')]),phraseE('1 couverture.',[n2('une'),n2('couverture')])]; qb.jusque('Combien'); phr2.push(qb('Combien d\'objets'),qb(`en tout${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','A',phr1,['38','78','19'],[phraseE('8 + 30 = 38',[p1('Huit'),p1('plus'),p1('trente',2),p1('trente-huit'),p1('trente-huit')])]),
    question('05-question','05b-reponse','C',phr2,['15','10','24'],[phraseE('6 × 4 = 24',[p2('Six',2),p2('fois'),p2('quatre',3),p2('vingt-quatre'),p2('vingt-quatre')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-fois-dabord')-.3,'5 + 3 × 4 :<br>on commence<br>par quoi&nbsp;?');
  return { clips,FIN,titre:"Le chariot de la femme de chambre",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
