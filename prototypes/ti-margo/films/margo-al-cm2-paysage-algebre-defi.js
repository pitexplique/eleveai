/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 65 : « Les fruits du barman » (micro algebre_defi), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-algebre-defi-paysage.json.
   1 orange + 1 citron = 300 g ; 3 oranges + 1 citron = 700 g : 2 oranges de plus, 400 g ; orange 200 g, citron 100 g.
   Q1 : 4 pommes + 60 g = 2 pommes + 360 g : A 150 g, B 300 g, C 210 g → A. Q2 : la moitié, puis 15, reste 10 : A 40, B 25, C 50 → C.
   Balance : même dessin qu'au 58. Que des fruits et des jus. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL65P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL65P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL65P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL65P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL65P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL65P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL65P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL65P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL65P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle='#ff7a00'; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle='#e9ff70'; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barreAL65P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) texteAL65P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/texteAL65P(c,txt,0,0,1,'','',false)), l=texteAL65P(c,txt,0,0,t,'','',false); texteAL65P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* La BALANCE à deux plateaux (même dessin au 58 et au 65) : x = le pivot, y = le fléau, L = la demi-longueur, a = l'angle (> 0 : elle penche à droite), w = la largeur d'un plateau, bas = le sol ; renvoie le dessus des deux plateaux [[xG, yG], [xD, yD]] */
function balanceAL65P(c,x,y,L,a,w,bas){ const k=L/300, P=[-1,1].map(s=>[x+s*L*Math.cos(a),y+s*L*Math.sin(a)]); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle='#868e96'; c.strokeStyle='#dee2e6'; c.lineWidth=4; c.beginPath(); c.moveTo(x-20*k,y); c.lineTo(x+20*k,y); c.lineTo(x+34*k,bas-20*k); c.lineTo(x-34*k,bas-20*k); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-110*k,bas-24*k,220*k,24*k,8*k); c.fill(); c.stroke();
  c.strokeStyle='#dee2e6'; c.lineWidth=24*k; c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=15*k; c.stroke();
  const haut=P.map(([px,py])=>{ const h=py-44*k; c.strokeStyle='#868e96'; c.lineWidth=12*k; c.beginPath(); c.moveTo(px,py); c.lineTo(px,h); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.moveTo(px-w/2,h-14*k); c.lineTo(px+w/2,h-14*k); c.lineTo(px+w/2-18*k,h+10*k); c.lineTo(px-w/2+18*k,h+10*k); c.closePath(); c.fill(); c.stroke(); return [px,h-14*k-2]; });
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.arc(x,y,19*k,0,7); c.fill(); c.stroke(); return haut; }
/* Une ORANGE, un CITRON, une POMME : (x, y) = le centre, r = le rayon */
function fruitAL65P(c,q,x,y,r){ c.save(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round'; c.lineWidth=Math.max(2,r*.07); const feuille=(a,b,t)=>{ c.save(); c.translate(a,b); c.rotate(t); c.fillStyle='#51a84b'; c.strokeStyle='#2b6b2a'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(r*.28,-r*.3,r*.62,0); c.quadraticCurveTo(r*.28,r*.24,0,0); c.fill(); c.stroke(); c.restore(); };
  if(q==='orange'){ c.fillStyle='#ff922b'; c.strokeStyle='#b35309'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(179,83,9,.45)'; for(const [a,b] of [[-.45,.3],[-.1,.55],[.35,.4],[.5,0],[.05,.15],[-.6,-.1]]){ c.beginPath(); c.arc(a*r,b*r,r*.05,0,7); c.fill(); } feuille(0,-r*.92,-.25); }
  else if(q==='citron'){ c.fillStyle='#ffe033'; c.strokeStyle='#a68a00'; c.beginPath(); c.moveTo(-r*1.2,0); c.quadraticCurveTo(-r*.95,-r*.12,-r*.82,-r*.36); c.quadraticCurveTo(-r*.4,-r*.84,0,-r*.82); c.quadraticCurveTo(r*.4,-r*.84,r*.82,-r*.36); c.quadraticCurveTo(r*.95,-r*.12,r*1.2,0); c.quadraticCurveTo(r*.95,r*.12,r*.82,r*.36); c.quadraticCurveTo(r*.4,r*.84,0,r*.82); c.quadraticCurveTo(-r*.4,r*.84,-r*.82,r*.36); c.quadraticCurveTo(-r*.95,r*.12,-r*1.2,0); c.fill(); c.stroke(); }
  else { c.fillStyle='#e03131'; c.strokeStyle='#8c1d1d'; c.beginPath(); c.moveTo(0,-r*.72); c.bezierCurveTo(r*.5,-r*1.12,r*1.12,-r*.6,r*.96,r*.1); c.bezierCurveTo(r*.85,r*.75,r*.45,r*1.08,0,r*.9); c.bezierCurveTo(-r*.45,r*1.08,-r*.85,r*.75,-r*.96,r*.1); c.bezierCurveTo(-r*1.12,-r*.6,-r*.5,-r*1.12,0,-r*.72); c.fill(); c.stroke(); c.strokeStyle='#5c3a1a'; c.lineWidth=r*.12; c.beginPath(); c.moveTo(0,-r*.7); c.quadraticCurveTo(r*.02,-r*.95,r*.12,-r*1.14); c.stroke(); c.lineWidth=Math.max(2,r*.06); feuille(r*.1,-r*.92,-.2); }
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-r*.38,-r*.4,r*.2,r*.12,-.7,0,7); c.fill(); c.restore(); }
/* La BALANCE DE CUISINE : (x, y) = le milieu du plateau, w = sa largeur ; txt = ce qui s'affiche */
function cuisineAL65P(c,x,y,w,txt){ c.lineJoin='round'; c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.3,y+26); c.lineTo(x+w*.3,y+26); c.lineTo(x+w*.4,y+166); c.lineTo(x-w*.4,y+166); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f1f3f5'; c.beginPath(); c.roundRect(x-w/2,y,w,26,10); c.fill(); c.stroke(); c.fillStyle='#12321f'; c.beginPath(); c.roundRect(x-112,y+50,224,92,12); c.fill(); c.stroke(); if(txt) ecrire(c,txt,x,y+99,66,'#8ce99a'); }
/* Une MASSE de métal : (x, yBas) = le milieu du bas */
function masseAL65P(c,x,yBas,w,h,txt,t){ c.lineJoin='round'; c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.16,yBas-h*1.24,w*.32,h*.32,6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-w*.42,yBas-h); c.lineTo(x+w*.42,yBas-h); c.lineTo(x+w*.5,yBas); c.lineTo(x-w*.5,yBas); c.closePath(); c.fill(); c.stroke(); if(txt) ecrire(c,txt,x,yBas-h*.45,t,'#fff'); }
/* Un VERRE de jus, droit, avec sa paille et sa rondelle d'orange : (x, yBas) = le milieu du bas */
function jusAL65P(c,x,yBas,h,coul){ const w=h*.52; c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#e03131'; c.lineWidth=h*.06; c.beginPath(); c.moveTo(x-w*.05,yBas-h*.5); c.lineTo(x+w*.3,yBas-h*1.38); c.lineTo(x+w*.6,yBas-h*1.44); c.stroke(); c.fillStyle=coul; c.beginPath(); c.moveTo(x-w*.44,yBas-h*.82); c.lineTo(x+w*.44,yBas-h*.82); c.lineTo(x+w*.36,yBas); c.lineTo(x-w*.36,yBas); c.closePath(); c.fill(); c.fillStyle='rgba(255,255,255,.25)'; c.strokeStyle='#5c7080'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.5,yBas-h); c.lineTo(x+w*.5,yBas-h); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ff922b'; c.strokeStyle='#b35309'; c.lineWidth=3; c.beginPath(); c.arc(x-w*.48,yBas-h*.98,h*.17,0,7); c.fill(); c.stroke(); c.strokeStyle='#ffe3c2'; c.beginPath(); for(let k=0;k<6;k++){ c.moveTo(x-w*.48,yBas-h*.98); c.lineTo(x-w*.48+Math.cos(k*1.047)*h*.13,yBas-h*.98+Math.sin(k*1.047)*h*.13); } c.stroke(); }
/* La CAISSE de bois : (x, yBas) = le milieu du bas ; des oranges dépassent */
function caisseAL65P(c,x,yBas,w,h,txt,t){ for(let k=0;k<5;k++) fruitAL65P(c,'orange',x-w*.36+k*w*.18,yBas-h,w*.1); c.lineJoin='round'; c.fillStyle='#d4a064'; c.strokeStyle='#6b4423'; c.lineWidth=4; for(let j=0;j<3;j++){ c.beginPath(); c.rect(x-w/2,yBas-h+j*h/3+3,w,h/3-6); c.fill(); c.stroke(); } c.fillStyle='#b98249'; for(const s of [-1,1]){ c.beginPath(); c.rect(x+s*(w/2-12)-12,yBas-h,24,h); c.fill(); c.stroke(); } if(txt){ c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x-t*.6,yBas-h*.5-t*.6,t*1.2,t*1.2,10); c.fill(); c.stroke(); ecrire(c,txt,x,yBas-h*.5+t*.05,t,'#c2255c'); } }

FILMS['algebre-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.525, '01-pesees':11.155, '02-comparer':9.655, '03-trouver':13.11, '04-question':23.955, '04b-reponse':19.545, '05-question':22.235, '05b-reponse':15.86, '06-appris':12.88, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['algebre-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XG=205;
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Yacine')-.08, G=NBSP+'g';
  /* les deux plateaux de la question 1 : 4 pommes et 60 g, 2 pommes et 360 g ; u = les 2 pommes de chaque côté qui s'envolent (0 → 1) ; v = ce qui est déjà posé */
  const plateaux=(c,y,bas,u,v=[1,1,1,1])=>{ const P=balanceAL65P(c,205,y,150,0,278,bas), r=34, [g,d]=P, F=(x,yy)=>fruitAL65P(c,'pomme',x,yy,r); c.save(); if(v[0]) for(const k of [0,1]){ F(g[0]-96+k*72,g[1]-r); } c.restore();
    c.save(); c.globalAlpha=1-u; if(v[0]) for(const k of [0,1]) F(g[0]-96+k*72,g[1]-r-70-u*70); if(v[2]) for(const k of [0,1]) F(d[0]-98+k*72,d[1]-r-u*70); c.restore(); if(v[1]) masseAL65P(c,g[0]+82,g[1],92,74,'60'+G,32); if(v[3]) masseAL65P(c,d[0]+78,d[1],116,96,'360'+G,32); };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL65P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL65P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('compare')-.2,'1. je compare : '],[mA("qu'est-ce")-.1,`qu'est-ce qui change${NBSP}?`,ORANGE]],528,150,64,{maxW:1180}); li([[mA("J'enlève")-.1,"2. j'enlève la même chose "],[mA('deux')-.3,'des deux côtés',BLEU]],528,350,64,{maxW:1180}); li([[mA('remonte')-.2,'3. je remonte '],[mA("l'envers")-.2,"à l'envers",VERT]],528,550,64,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : la moitié, puis 15, il en reste 10 ; réponse : 50 */
      ardoise(c);
      if(T<r2){ caisseAL65P(c,XG,212,330,150,'?',74); li([[n2('matin')-.2,'matin : '],[n2('moitié')-.1,'la moitié',ORANGE]],XG,288,54); li([[n2('midi')-.2,'midi : '],[n2('quinze'),'encore 15',ORANGE]],XG,390,54); li([[n2('reste')-.2,'il en reste '],[n2('dix'),'10',BLEU]],XG,492,54); et(n2('Combien'),'au départ : ?',XG,620,62,ROSE,{lueur:1}); }
      else { const t=p2('Dix'), tq=p2('quinze'), tv=p2('vingt-cinq'), tm=p2('moitié'), td=p2('double'), tf=p2('cinquante'), tA=P2('A'), tB=P2('B'); li([[t,'10'],[p2('plus'),' + 15'],[tv,' = 25',BLEU]],XG,66,60); li([[td,'25 × 2'],[tf,' = '],[tf,'50',VERT]],XG,188,70,{lueur:T>=tf&&T<tA?1:0}); barreAL65P(c,-72,328,11.1,[[25,'25',{coul:'#ffe066',vu:T>=tm?1:0}],[15,'15',{coul:'#ffc078',vu:T>=tq?1:0}],[10,'10',{vu:T>=t?1:0}]],{h:92,taille:50}); et(tA,'✗ A : 15 × 2 + 10',XG,478,50,ROUGE); et(tB,['✗ B : la moitié','seulement'],XG,622,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : la balance à plat ; réponse : 150 g */
      ardoise(c);
      if(T<r1){ et(n1('équilibre')-.4,'en équilibre',XG,82,54,VERT); plateaux(c,405,508,0,[T>=n1('quatre')-.2,T>=n1('soixante')-.1,T>=n1('deux')-.2,T>=n1('trois')-.1]); et(n1('Combien'),'1 pomme : ? g',XG,610,66,ROSE,{lueur:1}); }
      else { const t=p1("J'enlève"), t2=p1('Deux',2), td=p1('Donc'), tu=p1('une'), tf=p1('cent',2), tB=P1('B'), tC=P1('C'), e=entreE(T,tB-.9,tB-.2), dy=-318*e; if(e<1){ c.save(); c.globalAlpha=1-e; plateaux(c,222,318,entreE(T,t+.5,t+1.7)); c.restore(); }
        li([[t2,'2 pommes + 60 '],[p1('trois'),'= 360']],XG,392+dy,50); li([[td,'360 − 60'],[p1('trois',2),' = 300',BLEU]],XG,498+dy,56); li([[tu,'300 ÷ 2'],[tf,' = '],[tf,'150'+G,VERT]],XG,614+dy,66,{lueur:T>=tf&&T<tB?1:0}); et(tB,'✗ B : 2 pommes',XG,444,52,ROUGE); et(tC,['✗ C : 60 ajouté,','pas enlevé'],XG,595,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : l'orange, le citron, la vérification */
      ardoise(c); const tf=m3('deux',2), tc=m3('cent'), ts=m3('sept'); li([[m3('Quatre'),'400 ÷ 2'],[tf,' = '],[tf,'200'+G,VERT]],400,120,84); if(T>=m3('orange')-.2) fruitAL65P(c,'orange',960,122,78); li([[m3('Trois'),'300 − 200'],[tc,' = '],[tc,'100'+G,VERT]],400,335,84); if(T>=m3('citron')-.2) fruitAL65P(c,'citron',960,335,72); li([[m3('trois',2),'3 × 200'],[m3('plus'),' + 100'],[ts,' = 700'],[ts+.3,' ✔',VERT]],528,570,94,{lueur:T>=ts?1:0}); tab.maj(); return; }

    if(T>=l2){ /* 02 : les deux pesées l'une sous l'autre, les fruits communs s'effacent */
      ardoise(c); const tc=m2('changé'), td=m2('Deux',2), tf=m2('quatre'), e=entreE(T,tc,tc+.8), X=[0,165,330,490]; c.save(); c.globalAlpha=1-.82*e; for(const y of [110,305]){ fruitAL65P(c,'orange',X[0],y,64); fruitAL65P(c,'citron',X[1],y,60); } c.restore(); if(T>=td){ c.fillStyle='rgba(255,212,59,.32)'; c.beginPath(); c.roundRect(252,226,316,160,24); c.fill(); } for(const k of [2,3]) fruitAL65P(c,'orange',X[k],305,64); et(td,['2 oranges','de plus'],412,110,44,ORANGE);
      et(l2,'300'+G,850,110,84,BLEU); et(l2,'700'+G,850,305,84,BLEU); li([[m2('monte')-.2,'700 − 300'],[tf,' = '],[tf,'400'+G,VERT]],528,560,108,{lueur:T>=tf?1:0}); tab.maj(); return; }

    if(T>=l1){ /* 01 : les deux pesées */
      ardoise(c); const t1=m1('orange'), t2=m1('citron'), t3=m1('Trois',2), t4=m1('citron',2), y=230; cuisineAL65P(c,160,y,360,T>=m1('trois')?'300'+G:''); if(T>=t1-.2) fruitAL65P(c,'orange',90,y-58,58); if(T>=t2-.1) fruitAL65P(c,'citron',228,y-45,55); if(T>=t3-.3){ cuisineAL65P(c,800,y,470,T>=m1('sept')?'700'+G:''); for(let k=0;k<3;k++) if(T>=t3+k*.15) fruitAL65P(c,'orange',626+k*113,y-53,53); if(T>=t4-.1) fruitAL65P(c,'citron',968,y-42,51); }
      et(m1('Combien'),'orange : ? g',190,560,74,ROSE); et(m1('citron',3)-.2,'citron : ? g',810,560,74,ROSE); tab.maj(); return; }

    /* l'accroche : le comptoir, Yacine presse les oranges */
    c.fillStyle='#fff3bf'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffd8a8'; for(let k=0;k<7;k++) c.fillRect(-120+k*200,130,100,400); c.fillStyle='#b98249'; c.strokeStyle='#6b4423'; c.lineWidth=4; c.beginPath(); c.rect(640,264,480,18); c.fill(); c.stroke(); jusAL65P(c,720,262,92,'#ffd43b'); jusAL65P(c,850,262,92,'#ff8787'); jusAL65P(c,980,262,92,'#8ce99a');
    { const py=8*Math.abs(Math.sin(T*3)); persoAL65P(c,330,780,1.1,{peau:'#b07a45',haut:'#ffffff',bas:'#212529',cheveux:'#1c1410',mains:[[-104,-222],[92,-300+py]]}); c.save(); c.translate(330,780-1.1*392); c.fillStyle='#e03131'; c.strokeStyle='#7a1212'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(-34,-18); c.lineTo(-34,20); c.closePath(); c.moveTo(0,0); c.lineTo(34,-18); c.lineTo(34,20); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(0,0,8,0,7); c.fill(); c.stroke(); c.restore();
      c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(372,500,126,46,[8,8,14,14]); c.fill(); c.stroke(); c.beginPath(); c.moveTo(398,500); c.quadraticCurveTo(434,462,470,500); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ff922b'; c.strokeStyle='#b35309'; c.beginPath(); c.arc(434,484+py,40,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#b07a45'; c.beginPath(); c.arc(432,448+py,18,0,7); c.fill(); }
    c.fillStyle='#20a39e'; c.strokeStyle='#0b5f5c'; c.lineWidth=5; c.beginPath(); c.rect(-130,566,1320,170); c.fill(); c.stroke(); c.fillStyle='#e8a33d'; c.beginPath(); c.rect(-130,544,1320,30); c.fill(); c.stroke(); jusAL65P(c,180,543,130,'#ff922b'); for(const [x,q] of [[-60,'orange'],[12,'orange'],[-24,'citron']]) fruitAL65P(c,q,x,q==='citron'?452:508,36); { const u=T>=m0('balance')-.2; cuisineAL65P(c,790,376,300,u?`?${G}`:''); fruitAL65P(c,'orange',740,334,42); fruitAL65P(c,'citron',836,342,40); }
    et(m0('Yacine'),'Yacine',8,72,48,ROSE); et(m0('barman'),'barman',262,72,46,VERT); et(m0('presse'),'il presse',508,72,40,ORANGE); et(m0('invente'),'il invente',752,72,40,ORANGE); et(m0('décore'),'il décore',1000,72,40,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Combien pèse',n1('Combien'),n1('pèse')),ph(`une pomme${NBSP}?`,n1('une'),n1('pomme'))],['150'+G,'300'+G,'210'+G],[ph('300 ÷ 2 = 150',p1('une'),p1('une'),p1('pomme'),p1('cent',2)),ph(`Une pomme${NBSP}: 150${G}`,p1('grammes'))]),
    question('05-question','05b-reponse','C',[ph("Combien d'oranges",n2('Combien'),n2('en',3)),ph(`au départ${NBSP}?`,n2('au'),n2('départ'))],['40','25','50'],[ph('25 × 2 = 50',p2('double')-.2,p2('double'),p2('départ'),p2('cinquante')),ph('50 oranges',p2('oranges'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,m1('Combien')-.2,'Combien pèse<br>une orange&nbsp;?');
  return { clips,FIN,titre:"Les fruits du barman",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
