/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 17 : « Le pont du camionneur », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-comparer-decimaux-paysage.json.
   Pont : 3,5 t au plus ; chargement : 3,45 t. Aux dixièmes, 4 < 5 : 3,45 < 3,5, il passe. 3,5 = 3,50.
   Q1 : la plus lourde, 0,305 t ou 0,35 t ? A 0,35, B 0,305, C pareil → A. Q2 : 12,7 ? 12,69, A <, B >, C = → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND17P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND17P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND17P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND17P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND17P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND17P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND17P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND17P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieLND17P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND17P(c,txt,0,0,taille,'','',false); texteVND17P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND17P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-42,-110,38,14); c.fillRect(4,-110,38,14); }
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,combi?225:205,28); c.fill(); c.stroke();
  if(combi){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-165); c.stroke(); }
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-61,-290,122,16); c.fillRect(-61,-225,122,16); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='casquette'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='pompier'){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-466,60,12,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-470,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-8,-524,16,50,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-486,10,0,7); c.fill(); }
  if(coiffe==='velo'){ c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-462); c.quadraticCurveTo(-48,-520,0,-522); c.quadraticCurveTo(50,-520,52,-462); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const d of [-24,0,24]){ c.beginPath(); c.moveTo(d*.8,-512); c.lineTo(d*1.3,-472); c.stroke(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  if(masque){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-436,52,32,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-428); c.lineTo(-42,-438); c.moveTo(26,-428); c.lineTo(42,-438); c.stroke(); }
  else { c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); } c.restore(); }
/* Des nombres décimaux l'un SOUS l'autre, virgule sous virgule : xv = l'abscisse de la virgule, y = la première ligne ; lignes = [[t, 'unités', 'décimales', 'zéros ajoutés', tz, couleur?], …]
   (les zéros ajoutés, en couleur douce, paraissent à tz) ; lu = [[t0, t1, rang], …] : la colonne éclairée (−1 = unités, 0 = dixièmes, 1 = centièmes, 2 = millièmes) */
function aligneND17P(c,T,xv,y,taille,lignes,{lu=[],pas=taille*1.2,y2=y}={}){ const w=taille*.6, v=taille*.34, X=r=>r<0?xv-v/2+(r+.5)*w:xv+v/2+(r+.5)*w; const n=lignes.length;
  for(const [t0,t1,r] of lu) if(T>=t0&&T<t1){ c.fillStyle='rgba(255,212,59,.34)'; c.beginPath(); c.roundRect(X(r)-w*.52,y-pas*.5,w*1.04,pas*n,12); c.fill(); }
  lignes.forEach(([t,u,d,z,tz,coul='#f8f9fa'],i)=>{ if(T<t) return; const yy=y+i*pas; [...u].forEach((ch,k)=>ecrire(c,ch,X(k-u.length),yy,taille,coul)); ecrire(c,',',xv,yy+taille*.03,taille*1.22,'#ff6b6b'); [...d].forEach((ch,k)=>ecrire(c,ch,X(k),yy,taille,coul));
    if(z&&T>=tz) [...z].forEach((ch,k)=>ecrire(c,ch,X(d.length+k),yy,taille*Math.min(1.15,zoom(T,tz,.4)),'#96b8a6')); }); }
/* Le CAMION à plateau, de profil, tourné vers la droite : (x, yBas) = le milieu des roues, s ; chargé de palettes sanglées */
function camionND17P(c,x,yBas,s,{palettes=3,tour=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle='#212529';
  for(let k=0;k<palettes;k++){ const a=-250+k*112; c.fillStyle='#c8956c'; c.fillRect(a,-98,102,10); c.fillStyle=['#e0b070','#d9a066','#e8bd84'][k%3]; c.beginPath(); c.roundRect(a+2,-184,98,86,5); c.fill(); c.stroke(); c.save(); c.strokeStyle='#e8590c'; c.lineWidth=8; c.beginPath(); c.moveTo(a+51,-184); c.lineTo(a+51,-88); c.stroke(); c.restore(); }
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-268,-86,370,24,5); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(106,-62); c.lineTo(106,-206); c.quadraticCurveTo(108,-218,122,-218); c.lineTo(186,-218); c.quadraticCurveTo(204,-216,212,-190); c.lineTo(232,-126); c.lineTo(252,-112); c.lineTo(252,-42); c.lineTo(106,-42); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(146,-198); c.lineTo(188,-198); c.lineTo(212,-128); c.lineTo(146,-128); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(234,-86,18,22,5); c.fill();
  for(const X of [-196,-120,182]){ c.fillStyle='#212529'; c.beginPath(); c.arc(X,-34,36,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(X,-34,18,0,7); c.fill(); c.fillStyle='#495057'; for(let j=0;j<4;j++){ const t=tour+j*Math.PI/2; c.beginPath(); c.arc(X+Math.cos(t)*10,-34+Math.sin(t)*10,3.5,0,7); c.fill(); } } c.restore(); }
/* Le PANNEAU rond à bord rouge : « 3,5 t » ; (x, yBas) = le pied */
function panneauND17P(c,x,yBas,r,txt){ c.fillStyle='#868e96'; c.fillRect(x-7,yBas-r*2.6,14,r*2.6); c.fillStyle='#e03131'; c.beginPath(); c.arc(x,yBas-r*2.6,r,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,yBas-r*2.6,r*.79,0,7); c.fill(); if(txt){ const t=r*.62, l=texteVND17P(c,txt,0,0,t,'','',false); texteVND17P(c,txt,x-l/2,yBas-r*2.6,t,'#212529'); } }
/* Le petit PONT de pierre sur la rivière, entre x0 et x1 ; y = la route */
function pontND17P(c,x0,x1,y,bas,T){ const m=(x0+x1)/2; c.fillStyle='#74c0fc'; c.fillRect(x0+14,y+10,x1-x0-28,bas-y); c.strokeStyle='#d0ebff'; c.lineWidth=6; for(let k=0;k<3;k++){ const X=x0+50+k*(x1-x0-130)/2+8*Math.sin(T*2+k); c.beginPath(); c.moveTo(X,bas-26-k%2*26); c.quadraticCurveTo(X+18,bas-38-k%2*26,X+38,bas-26-k%2*26); c.stroke(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.lineTo(x1,bas-20); c.lineTo(x1-34,bas-20); c.quadraticCurveTo(m,y-20,x0+34,bas-20); c.lineTo(x0,bas-20); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=3; for(let X=x0+30;X<x1-10;X+=46){ c.beginPath(); c.moveTo(X,y+3); c.lineTo(X,y+22); c.stroke(); } }
/* Une grosse CAISSE de bois marquée d'un poids : (x, yBas), w */
function caisseND17P(c,x,yBas,w,txt,lueur=0){ const h=w*.74; if(lueur){ c.fillStyle='rgba(255,212,59,.5)'; c.beginPath(); c.roundRect(x-w/2-14,yBas-h-14,w+28,h+28,16); c.fill(); } c.fillStyle='#e0b070'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,6); c.fill(); c.stroke(); c.lineWidth=3; for(const u of [.22,.78]){ c.beginPath(); c.moveTo(x-w/2,yBas-h*u); c.lineTo(x+w/2,yBas-h*u); c.stroke(); } if(txt){ let t=w*.25; const l=texteVND17P(c,txt,0,0,t,'','',false); t*=Math.min(1,w*.88/l); texteVND17P(c,txt,x-Math.min(l,w*.88)/2,yBas-h/2,t,'#212529'); } }

FILMS['comparer-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.71,'01-comparer':10.32,'02-rangs':14.06,'03-zero':10.53,'04-question':20.36,'04b-reponse':15.77,'05-question':14.95,'05b-reponse':15.91,'06-appris':14.78,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['comparer-decimaux'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;line-height:1.08;min-height:92px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Marc')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND17P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND17P(c,T,parts,x,y,taille,o), al=(xv,y,taille,l,o)=>aligneND17P(c,T,xv,y,taille,l,o);
    if(T>=ap){ ardoise(c); craieLND17P(c,T,mA('compare'),"1. la partie entière d'abord",-60,120,62,'#74c0fc'); craieLND17P(c,T,mA('dixièmes'),'2. puis rang par rang :',-60,230,62,'#63e6be'); craieLND17P(c,T,mA('dixièmes'),'dixièmes,',10,325,62,'#63e6be'); craieLND17P(c,T,mA('centièmes'),'centièmes,',330,325,62,'#e599f7'); craieLND17P(c,T,mA('millièmes'),'millièmes',690,325,62,'#ffe066');
      li([[mA('Trois'),'3,5'],[mA("c'est"),' = '],[mA('trois',2),'3,50',VERT]],528,465,100,{lueur:T>=mA('cinquante')?1:0}); et(mA('nombre'),'le nombre de chiffres ne compte pas',528,620,58,ROUGE,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ ardoise(c); /* Q2 : 12,7 ? 12,69 */
      if(T<r2){ li([[n2('douze'),'12,7'],[n2('signe'),' ? ',ROSE],[n2('douze',2),'12,69']],205,180,112,{maxW:570}); et(n2('signe'),`quel signe${NBSP}?`,205,335,64,ROSE,{lueur:1}); camionND17P(c,205,650,.92); }
      else { const d=p2('dixièmes'), s=p2('sept'), g=p2('grand'), a=P2('A'); al(210,150,130,[[r2,'12','7','0',r2+.9],[r2,'12','69']],{lu:[[d,a,0]]}); li([[s,'dixièmes : ','#087f5b'],[s,'7'],[g,' > '],[p2('six'),'6']],205,345,58,{maxW:570}); li([[p2('douze'),'12,7'],[p2('plus',2),' > ',VERT],[p2('douze',2),'12,69']],205,465,84,{maxW:570,lueur:T<a&&T>=p2('douze',2)?1:0}); et(a,['✗ A : 69 et 7 lus','comme des entiers'],205,617,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ ardoise(c); /* Q1 : 0,305 t ou 0,35 t ? */
      if(T<r1){ caisseND17P(c,60,440,262,T>=n1('zéro')?`0,305${NBSP}t`:null); caisseND17P(c,350,440,262,T>=n1('zéro',2)?`0,35${NBSP}t`:null); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-100,444,610,22,8); c.fill(); et(n1('plus'),`la plus lourde${NBSP}?`,205,580,66,ROSE,{lueur:1,maxW:560}); }
      else { const d=p1('dixièmes'), ce=p1('centièmes'), z=p1('Zéro',2), b=P1('B'); al(120,145,130,[[r1,'0','35','0',r1+.9],[r1,'0','305']],{lu:[[d,ce,0],[ce,b,1]]}); li([[d,'dixièmes : ','#087f5b'],[p1('trois'),'3 = 3']],205,342,56,{maxW:570}); if(T>=ce) li([[ce,'centièmes : ','#9c36b5'],[p1('cinq'),'5'],[p1('zéro'),' > '],[p1('zéro'),'0']],205,342,56,{maxW:570}); li([[z,'0,35'],[p1('plus'),' > ',VERT],[p1('lourd'),'0,305']],205,465,84,{maxW:570,lueur:T<b&&T>=p1('lourd')?1:0}); et(b,['✗ B : plus de chiffres,','mais plus léger'],205,617,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ ardoise(c); li([[m3('trois'),'3,5'],[m3("c'est"),' = '],[m3('trois',2),'3,50',VERT]],528,150,130,{lueur:T>=m3('cinquante')&&T<m3('nombre')?1:0}); al(430,335,130,[[m3('trois',2),'3','5','0',m3('cinquante')],[m3('cinquante'),'3','45']],{}); li([[m3('cinquante')+.3,'50'],[m3('cinquante')+.3,' > ',VERT],[m3('cinquante')+.3,'45']],900,410,104); et(m3('zéro'),'un zéro à la fin ne change rien',528,620,62,ROUGE,{maxW:1180}); tab.maj(); return; }

    if(T>=l2){ ardoise(c); const u=m2('unités'), t=m2('trois'), d=m2('dixièmes'), q=m2('Quatre',2), n=m2('trois',2), pas=m2('passe'); al(60,170,165,[[l2,'3','45'],[l2,'3','5']],{lu:[[u,d,-1],[d,n,0]]}); li([[u,'unités : ',BLEU],[t,'3 = 3']],770,110,74,{maxW:800}); li([[d,'dixièmes : ','#087f5b'],[m2('quatre'),'4'],[q,' < ',ROUGE],[m2('cinq'),'5']],770,245,74,{maxW:800}); li([[n,'3,45'],[m2('petit',2),' < ',ROUGE],[m2('trois',3),'3,5']],770,390,96,{maxW:800,lueur:T>=m2('trois',3)?1:0});
      c.fillStyle='#495057'; c.fillRect(-120,648,1300,14); pontND17P(c,430,730,648,720,T); const av=entreE(T,pas-1.2,pas+1.6); camionND17P(c,130+av*650,648,.62,{tour:av*14}); if(T>=pas) et(pas,`il passe${NBSP}!`,av<.6?860:320,545,64,VERT,{lueur:1}); tab.maj(); return; }

    if(T>=l1){ ardoise(c); camionND17P(c,150,650,.98); panneauND17P(c,1050,690,92,`3,5${NBSP}t`);
      const a=m1('trois'); if(T>=a){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,60,470,270,12); c.fill(); c.stroke(); ecrire(c,'chargement',165,125,56,'#495057'); const w=texteVND17P(c,`3,45${NBSP}t`,0,0,130,'','',false); texteVND17P(c,`3,45${NBSP}t`,165-w/2,235,130,'#212529'); } et(m1('Peut-il'),`il passe${NBSP}?`,745,120,72,ROSE,{lueur:T<m1('compare')?1:0}); li([[m1('trois',2),'3,45'],[m1('trois',2),'  ?  ',ROSE],[m1('trois',3),'3,5']],680,290,110,{maxW:530}); tab.maj(); return; }

    /* l'accroche : la petite route, Marc sangle ses palettes, le vieux pont */
    c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,480); c.fillStyle='#a3cf7a'; c.beginPath(); c.moveTo(-120,380); c.quadraticCurveTo(300,270,700,370); c.quadraticCurveTo(950,310,1180,360); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill(); for(const [x,y,s] of [[-70,400,1.1],[620,405,.9],[1140,400,1]]) sapinE(c,x,y,s);
    c.fillStyle='#868e96'; c.fillRect(-120,575,1300,62); c.strokeStyle='#fff'; c.lineWidth=5; c.setLineDash([40,34]); c.beginPath(); c.moveTo(-120,606); c.lineTo(780,606); c.stroke(); c.setLineDash([]); pontND17P(c,800,1110,576,730,T); camionND17P(c,350,600,1.12); const d=6*Math.sin(T*3.4);
    persoND17P(c,-10,712,.98,{peau:'#8d5524',haut:'#fab005',bas:'#364fc7',bandes:1,gants:'#fff3bf',chauss:'#5c4a2e',mains:[[-82,-232],[92,-330+d]]}); c.strokeStyle='#e8590c'; c.lineWidth=9; c.beginPath(); c.moveTo(80,388+d); c.lineTo(128,398); c.stroke();
    panneauND17P(c,740,575,72,T>=m0('trois')?`3,5${NBSP}t`:null); et(m0('Marc'),'Marc',-10,70,66,ROSE); et(m0('camionneur'),'camionneur',330,70,62,VERT); et(m0('palettes'),'les palettes',330,300,50,ORANGE); et(m0('pont'),'le pont',985,480,54,BLEU); et(m0('trois'),'3,5 t au plus',960,270,58,ROUGE,{maxW:400}); tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Quelle caisse est',n1('Laquelle')),ph(`la plus lourde${NBSP}?`,n1('la'),n1('plus'),n1('lourde'))],['0,35','0,305','pareil'],[ph('0,35 est plus lourd',p1('Zéro',2),p1('est'),p1('plus'),p1('lourd'))]),
    question('05-question','05b-reponse','B',[ph('Quel signe entre',n2('Quel'),n2('signe'),n2('entre')),ph(`12,7 et 12,69${NBSP}?`,n2('douze'),n2('et'),n2('douze',2))],['&lt;','&gt;','='],[ph('12,7 est plus grand',p2('douze'),p2('est',2),p2('plus',2),p2('grand',2)),ph('que 12,69',p2('que',2),p2('douze',2))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'3,45 t ou 3,5 t&nbsp;:<br>quel est le plus<br>lourd&nbsp;?');
  return { clips,FIN,titre:"Le pont du camionneur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
