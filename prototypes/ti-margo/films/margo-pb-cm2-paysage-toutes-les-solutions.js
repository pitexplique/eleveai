/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 54 : « Les équipes de l'animatrice », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-toutes-les-solutions-paysage.json.
   Nour : 22 enfants en équipes de 4 ou de 6 → essais 0, 1, 2, 3, 4 équipes de 6 : 2 solutions (1 de 6 + 4 de 4 ; 3 de 6 + 1 de 4).
   Q1 : rectangles de 24 m², côtés entiers : A 8, B 3, C 4 → C. Q2 : 30 bouteilles en packs de 4 et de 6 : A 3, B 2, C 4 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB54P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB54P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB54P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePB54P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB54P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
const TEEPB54P=['#1c7ed6','#e8590c','#2f9e44','#ae3ec9','#f1c40f','#e64980'], PEAPB54P=['#f1c27d','#8d5524','#e0ac69','#c68642'], CHEPB54P=['#3b2314','#1a1008','#a0522d','#1a1008'];
/* Un ENFANT debout, (x, yBas) = ses pieds, ≈ 150 px à s = 1 ; foul = la couleur de son foulard */
function enfantPB54P(c,x,yBas,s,k,{foul=null,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const p=PEAPB54P[k%4], t=TEEPB54P[k%6]; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-18,-52,15,50,5); c.roundRect(3,-52,15,50,5); c.fill(); c.strokeStyle=p; c.lineWidth=11; c.beginPath(); c.moveTo(-22,-90); c.lineTo(-33,-58); c.moveTo(22,-90); c.lineTo(bras?44:33,bras?-112:-58); c.stroke(); c.fillStyle=t; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(-25,-102,50,56,13); c.fill(); c.stroke();
  c.fillStyle=p; c.beginPath(); c.arc(0,-124,25,0,7); c.fill(); c.fillStyle=CHEPB54P[(k*3)%4]; c.beginPath(); c.arc(0,-128,26,Math.PI,0); c.quadraticCurveTo(4,-146,-26,-128); c.fill(); if(k%2){ c.beginPath(); c.arc(-26,-124,9,0,7); c.arc(26,-124,9,0,7); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-121,3.5,0,7); c.arc(9,-121,3.5,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2.5; c.beginPath(); c.arc(0,-115,8,.15*Math.PI,.85*Math.PI); c.stroke();
  if(foul){ c.fillStyle=foul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-21,-102); c.lineTo(21,-102); c.lineTo(0,-76); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
function tentePB54P(c,x,y,w,co){ c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x,y-w*.62); c.lineTo(x+w/2,y); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.45)'; c.beginPath(); c.moveTo(x-w*.12,y); c.lineTo(x,y-w*.42); c.lineTo(x+w*.12,y); c.closePath(); c.fill(); }
/* Le TABLEAU DES ESSAIS : les n premières lignes, chacune avec ses instants [équipes de 6, reste, équipes de 4 ou « trop », marque] */
function essaisPB54P(c,T,L){ const X=[-70,255,525,935,1130], y0=32, e=84, h=94, col=['équipes de 6','il reste','équipes de 4','']; c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(X[0],y0,X[4]-X[0],e+5*h); col.forEach((s,i)=>{ if(s) ecrire(c,s,(X[i]+X[i+1])/2,y0+e/2+2,44,i===0?'#ffc078':i===2?'#74c0fc':'#f8f9fa'); });
  L.forEach(([a,r,q,ok],i)=>{ const y=y0+e+(i+.5)*h; if(T>=ok[0]){ c.fillStyle=ok[1]?'rgba(140,233,154,.22)':'rgba(255,135,135,.16)'; c.fillRect(X[0],y-h/2,X[4]-X[0],h); } if(T>=a[0]) ecrire(c,a[1],(X[0]+X[1])/2,y+2,62,'#ffc078'); if(T>=r[0]) ecrire(c,r[1],(X[1]+X[2])/2,y+2,62,'#f8f9fa'); if(q&&T>=q[0]) ecrire(c,q[1],(X[2]+X[3])/2,y+2,q[1].length>6?50:62,q[2]||'#74c0fc'); if(T>=ok[0]) ecrire(c,ok[1]?'✔':'✗',(X[3]+X[4])/2,y+2,72*Math.min(1.1,zoom(T,ok[0],.3)),ok[1]?CRAIE.ok:'#ff8787'); });
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); for(let i=0;i<=6;i++){ const y=i?y0+e+(i-1)*h:y0; c.moveTo(X[0],y); c.lineTo(X[4],y); } for(const x of X){ c.moveTo(x,y0); c.lineTo(x,y0+e+5*h); } c.stroke(); }
/* Un RECTANGLE de a × b mètres quadrillé, (x, y) = coin haut gauche, u = 1 mètre */
function rectPB54P(c,x,y,a,b,u,co){ c.fillStyle=co; c.fillRect(x,y,b*u,a*u); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2; c.beginPath(); for(let k=1;k<b;k++){ c.moveTo(x+k*u,y); c.lineTo(x+k*u,y+a*u); } for(let k=1;k<a;k++){ c.moveTo(x,y+k*u); c.lineTo(x+b*u,y+k*u); } c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x,y,b*u,a*u); }
/* Une BOUTEILLE d'eau, (x, yBas) ; un PACK vu de dessus : n = 4 (2 × 2) ou 6 (3 × 2) bouteilles, (x, y) = coin haut gauche, d = la place d'une bouteille */
function bouteillePB54P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#a5d8ff'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-18,0); c.lineTo(-18,-62); c.quadraticCurveTo(-16,-80,-7,-84); c.lineTo(-7,-94); c.lineTo(7,-94); c.lineTo(7,-84); c.quadraticCurveTo(16,-80,18,-62); c.lineTo(18,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(-9,-105,18,12); c.fillStyle='#fff'; c.fillRect(-16,-48,32,24); c.restore(); }
function packPB54P(c,x,y,n,d){ const k=n/2; c.fillStyle=n===6?'#ffc078':'#b2f2bb'; c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.roundRect(x,y,k*d+6,2*d+6,7); c.fill(); c.stroke(); for(let i=0;i<n;i++){ const X=x+3+(i%k+.5)*d, Y=y+3+(Math.floor(i/k)+.5)*d; c.fillStyle='#d0ebff'; c.strokeStyle='#1864ab'; c.lineWidth=2.5; c.beginPath(); c.arc(X,Y,d*.42,0,7); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(X,Y,d*.19,0,7); c.fill(); } return k*d+6; }

FILMS['toutes-les-solutions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.75,'01-chercher':11.285,'02-essais':13.78,'03-arret':16.705,'04-question':19.6,'04b-reponse':15.24,'05-question':17.605,'05b-reponse':18.365,'06-appris':10.475,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chercher':1.2,'02-essais':1.2,'03-arret':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['toutes-les-solutions'];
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
  const m0=M('00-accroche'), m1=M('01-chercher'), m2=M('02-essais'), m3=M('03-arret'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Nour')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPB54P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB54P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePB54P(c,T,mA("j'essaie"),"1. j'essaie dans l'ordre :",-30,110,64,CRAIE.jaune); [['0',mA('zéro')],['1',mA('un')],['2',mA('deux')],['3',mA('trois')],['…',mA('trois')+.5]].forEach(([s,t],k)=>{ if(T>=t) ecrire(c,s,60+k*130,225,88,CRAIE.blanc); });
      lignePB54P(c,T,mA('note'),'2. je note ce qui marche',-30,365,64,CRAIE.jaune); if(T>=mA('marche')) ecrire(c,'✔',880,362,92,CRAIE.ok);
      lignePB54P(c,T,mA("m'arrête"),"3. je m'arrête quand c'est trop",-30,540,64,CRAIE.jaune); if(T>=mA('trop')) ecrire(c,'✗',1075,538,92,'#ff8787');
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t3=n2('trente'); if(T>=t3) for(let k=0;k<30;k++) bouteillePB54P(c,-70+(k%10)*61,118+Math.floor(k/10)*102,.82); et(t3,'30 bouteilles',205,375,46,BLEU);
        if(T>=n2('quatre')) packPB54P(c,-32,425,4,42); et(n2('quatre'),'pack de 4',24,562,38,VERT); if(T>=n2('six')) packPB54P(c,328,425,6,42); et(n2('six'),'pack de 6',394,562,38,ORANGE); et(n2('deux'),'ou les deux',195,470,38,GRIS);
        et(n2('Combien'),`combien de solutions${NBSP}?`,205,658,44,ROSE,{lueur:1,maxW:560}); }
      else { const d=28, sol=(t6,n6,t4,n4,y)=>{ let x=-88; if(T>=t6) for(let k=0;k<n6;k++){ packPB54P(c,x,y,6,d); x+=3*d+12; } else x+=n6*(3*d+12); x+=4; if(n4&&T>=t4) for(let k=0;k<n4;k++){ packPB54P(c,x,y,4,d); x+=2*d+12; } };
        sol(p2('Un'),1,p2('six',2),6,20); fo([[p2('Un'),'1 pack de 6',ORANGE],[p2('et'),' + '],[p2('six',2),'6 packs de 4',VERT]],205,117,38); sol(p2('Trois'),3,p2('trois',2),3,172); fo([[p2('Trois'),'3 packs de 6',ORANGE],[p2('et',2),' + '],[p2('trois',2),'3 packs de 4',VERT]],205,269,38); sol(p2('cinq'),5,0,0,324); fo([[p2('cinq'),'5 packs de 6',ORANGE]],205,421,38);
        et(p2('trois',3),'3 solutions',205,512,46,BLEU,{lueur:T<p2('B')?1:0}); et(p2('oublie'),'✗ B : 5 packs de 6 oubliés',205,600,38,ROUGE,{maxW:570}); et(p2('essai'),'✗ C : un essai pas juste',205,672,36,ROUGE,{maxW:570}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t=n1('terrain'); if(T>=t){ c.fillStyle='#69b85a'; c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.rect(-15,95,440,235); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=5; for(let k=0;k<7;k++){ c.beginPath(); c.moveTo(20+k*62,110); c.lineTo(20+k*62,315); c.stroke(); } if(T>=n1('vingt-quatre')) ecrire(c,`24${NBSP}m²`,205,215,96,'#fff'); if(T>=n1('côtés')){ ecrire(c,'?',205,55,64,CRAIE.jaune); ecrire(c,'?',466,212,64,CRAIE.jaune); } }
        et(n1('nombres'),['côtés : des nombres','entiers de mètres'],205,440,46,BLEU); et(n1('Combien'),['combien de',`rectangles${NBSP}?`],205,610,52,ROSE,{lueur:1}); }
      else { const u=23.6, x=-80; [[1,24,20,p1('un'),'#4dabf7',205,82],[2,12,120,p1('deux'),'#ffa94d',345,143],[3,8,210,p1('trois'),'#69db7c',345,245],[4,6,325,p1('quatre'),'#da77f2',345,372]].forEach(([a,b,y,t,co,lx,ly],i)=>{ if(T<t) return; rectPB54P(c,x,y,a,b,u,co); const tb=[p1('vingt-quatre'),p1('douze'),p1('huit'),p1('six')][i]; ecrire(c,`${a} ×`+(T>=tb?` ${b}`:''),lx,ly,52,CRAIE.blanc); });
        et(p1('quatre',2),'4 rectangles',205,505,58,VERT,{lueur:T<p1('A')?1:0}); et(p1('compte'),'✗ A : 4 × 6 et 6 × 4, le même',205,600,40,ROUGE,{maxW:575}); et(p1('oublie'),'✗ B : 1 × 24 oublié',205,674,40,ROUGE); }
    } else if(T>=l3){
      const K=m3; essaisPB54P(c,T,[[[0,'0'],[0,'22'],null,[0,0]],[[0,'1'],[0,'16'],[0,'4'],[0,1]],[[K('Deux'),'2'],[K('dix'),'10'],null,[K('pas')-.4,0]],[[K('Trois'),'3'],[K('quatre'),'4'],[K('une'),'1'],[K('marche'),1]],[[K('quatre',3),'4'],[K('trop')+.2,'—'],[K('vingt-quatre'),'24 : trop !','#ff8787'],[K('trop'),0]]]);
      et(K('deux',2),'2 solutions',528,654,52,VERT,{lueur:1});
    } else if(T>=l2){
      const J=m2; essaisPB54P(c,T,[[[J('Zéro'),'0'],[J('vingt-deux'),'22'],null,[J('pas'),0]],[[J('Une'),'1'],[J('seize'),'16'],[J('quatre',2),'4'],[J('marche'),1]]]); et(J("J'essaie"),"j'essaie dans l'ordre : 0, 1, 2…",528,654,50,BLEU);
    } else if(T>=l1){
      const tv=m1('vingt-deux'); if(T>=tv) for(let k=0;k<22;k++) if(T>=tv+k*.02) enfantPB54P(c,-55+(k%11)*80,190+Math.floor(k/11)*165,.96,k); et(tv,'22 enfants',985,175,56,BLEU);
      const eq=(t,n,x,lab,co)=>{ if(T<t) return; c.fillStyle='rgba(255,255,255,.1)'; c.strokeStyle=co; c.lineWidth=5; c.beginPath(); c.roundRect(x,395,n*62+26,118,16); c.fill(); c.stroke(); for(let k=0;k<n;k++) enfantPB54P(c,x+44+k*62,503,.68,k+2); };
      eq(m1('quatre'),4,-60,'',"#74c0fc"); et(m1('quatre'),'équipe de 4',77,570,48,BLEU); eq(m1('six'),6,330,'',"#ffc078"); et(m1('ou'),'ou',272,455,44,GRIS); et(m1('six'),'équipe de 6',530,570,48,ORANGE);
      et(m1('Personne'),['personne','tout seul'],960,455,50,ROSE); et(m1('toutes'),'je cherche toutes les solutions',528,667,46,VERT,{lueur:T>=m1('toutes')?0:0});
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; for(const [x,y] of [[400,150],[455,135],[510,152]]){ c.beginPath(); c.arc(x,y,30,0,7); c.fill(); } c.fillStyle='#2b8a3e'; for(let k=0;k<9;k++){ c.beginPath(); c.arc(-90+k*155,330,80,0,7); c.fill(); } c.fillStyle='#8ccf7e'; c.fillRect(-120,330,1300,390); tentePB54P(c,30,415,250,'#f59f00'); tentePB54P(c,985,425,260,'#e8590c');
      const tn=m0('forme'), ph=Math.sin(T*2.2); [0,1,2,3].forEach(k=>enfantPB54P(c,560+k*125,655+(k%2)*18,1.32,k+1,{foul:['#e03131','#1c7ed6','#e03131','#1c7ed6'][k],bras:k===0?1:0}));
      const hx=122, hy=-268+10*ph; persoPB54P(c,330,700,1.04,{peau:'#c68642',cheveux:'#1a1008',coupe:'long',coiffe:'casquette',haut:'#ffd43b',bas:'#1864ab',mains:[[-80,-232],[hx,hy]]}); c.save(); c.translate(330,700); c.scale(1.04,1.04); c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(-24,-385); c.lineTo(0,-312); c.lineTo(24,-385); c.stroke(); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(-3,-300,13,0,7); c.rect(0,-312,22,11); c.fill(); c.stroke(); for(const [x,y,co] of [[hx+2,hy+12,'#e03131'],[-82,-222,'#1c7ed6']]){ c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.4)'; c.beginPath(); c.moveTo(x-25,y); c.lineTo(x+25,y); c.lineTo(x,y+38); c.closePath(); c.fill(); c.stroke(); } c.restore();
      et(m0('Nour'),'Nour',140,62,58,BLEU); et(m0('animatrice'),'animatrice',430,62,54,VERT); et(m0('centre'),'centre de vacances',860,62,50,GRIS); et(m0('jeux'),'des jeux',690,180,48,ROSE); et(m0('équipes'),'des équipes',690,285,48,ORANGE); et(m0('goûters'),'des goûters',690,390,48,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Terrain de 24${NBSP}m².`,[n1('terrain'),n1('de'),n1('vingt-quatre')]),phraseE('Côtés entiers.',[n1('côtés'),n1('entiers')]),phraseE('Combien de',[n1('Combien'),n1('de',3)]),phraseE(`rectangles${NBSP}?`,[n1('rectangles')])],['8','3','4'],[phraseE('4 rectangles',[p1('quatre',2),p1('rectangles')])]),
    question('05-question','05b-reponse','A',[phraseE('30 bouteilles.',[n2('trente'),n2('bouteilles')]),phraseE('Packs de 4, de 6,',[n2('packs'),n2('de'),n2('quatre'),n2('de',2),n2('six')]),phraseE('ou les deux.',[n2('ou'),n2('les'),n2('deux')]),phraseE('Combien de',[n2('Combien'),n2('de',3)]),phraseE(`solutions${NBSP}?`,[n2('solutions')])],['3','2','4'],[phraseE('3 solutions',[p2('trois',3),p2('solutions')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-chercher')-.3,'22 enfants,<br>équipes de 4<br>ou de 6&nbsp;?');
  return { clips,FIN,titre:"Les équipes de l'animatrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
