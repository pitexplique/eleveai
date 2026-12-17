/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 66 : « Les étiquettes de la vendeuse » (micro pourcentage_comprendre), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-paysage.json.
   Un pull à 60 % de coton : 60 cases sur 100 ; le reste, 40 % de laine ; le pull entier : 100 %.
   Q1 : écharpe à 80 % de soie, laine ? A 80 %, B 20 %, C 100 % → B. Q2 : « 100 % coton » : A tout en coton, B il pèse 100 g, C à moitié en coton → A.
   Grilles de 10 × 10 cases exactes. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE66P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE66P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE66P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE66P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE66P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE66P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE66P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE66P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE66P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* La GRILLE « sur 100 » : 10 × 10 cases EXACTES ; (x, y) = le coin en haut à gauche, b = le côté d'une case ; coul(i) = la couleur de la case i (0 à 99, ligne par ligne ; null : vide) */
function centPE66P(c,x,y,b,coul){ for(let i=0;i<100;i++){ const a=x+(i%10)*b, d=y+Math.floor(i/10)*b, k=coul(i); c.fillStyle=k||'rgba(255,255,255,.1)'; c.fillRect(a,d,b,b); c.strokeStyle='rgba(20,30,40,.55)'; c.lineWidth=Math.max(1.2,b*.045); c.strokeRect(a,d,b,b); } c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.lineJoin='round'; c.strokeRect(x,y,10*b,10*b); }
/* Une ÉTIQUETTE de vêtement, au bout d'un fil : (x, y) = le milieu du haut, w, h ; lignes = [[texte, taille, couleur], …] */
function etiquettePE66P(c,x,y,w,h,lignes){ c.strokeStyle='#adb5bd'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x,y+h*.07); c.quadraticCurveTo(x+16,y-h*.1,x-6,y-h*.2); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w*.3,y); c.lineTo(x+w*.3,y); c.lineTo(x+w/2,y+h*.16); c.lineTo(x+w/2,y+h); c.lineTo(x-w/2,y+h); c.lineTo(x-w/2,y+h*.16); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y+h*.08,h*.035,0,7); c.fill(); lignes.forEach(([s,t,k],i)=>ecrire(c,s,x,y+h*(.16+.84*(i+.5)/lignes.length),t,k)); }
/* Un PULL à plat : (x, y) = le milieu de l'encolure, b = le dixième de la largeur du corps (le corps fait 10 b × 10 b) ; maille = la couleur ; corps = false : sans le corps (une grille le remplace) */
function pullPE66P(c,x,y,b,maille,corps=true){ c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(2.5,b*.1); c.fillStyle=maille; for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*5*b,y); c.lineTo(x+s*7.3*b,y+1.1*b); c.lineTo(x+s*7.9*b,y+8.1*b); c.lineTo(x+s*6.1*b,y+8.3*b); c.lineTo(x+s*5*b,y+3.2*b); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(x+s*7.84*b,y+7.3*b); c.lineTo(x+s*7.9*b,y+8.1*b); c.lineTo(x+s*6.1*b,y+8.3*b); c.lineTo(x+s*5.95*b,y+7.5*b); c.closePath(); c.fill(); c.fillStyle=maille; }
  if(corps){ c.beginPath(); c.rect(x-5*b,y,10*b,10*b); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x-5*b,y+9.1*b,10*b,.9*b); } c.fillStyle=maille; c.beginPath(); c.moveTo(x-2*b,y); c.quadraticCurveTo(x,y-1.5*b,x+2*b,y); c.closePath(); c.fill(); c.stroke(); if(corps){ c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.moveTo(x-1.7*b,y); c.quadraticCurveTo(x,y+1.7*b,x+1.7*b,y); c.closePath(); c.fill(); } }
/* Un pull PLIÉ : (x, yBas) = le milieu du bas */
function pliePE66P(c,x,yBas,w,h,k){ c.fillStyle=k; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,h*.4); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-w*.36,yBas-h*.5); c.lineTo(x+w*.42,yBas-h*.5); c.stroke(); }
/* Une ÉCHARPE : (x, y) = le milieu, w × h, avec ses franges */
function echarpePE66P(c,x,y,w,h){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.lineCap='round'; for(const s of [-1,1]) for(let k=0;k<9;k++){ const yy=y-h/2+h*(k+.5)/9; c.beginPath(); c.moveTo(x+s*w/2,yy); c.lineTo(x+s*(w/2+26),yy+3); c.stroke(); } c.fillStyle='#ff922b'; c.strokeStyle='#8a3d06'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; for(const a of [-.42,-.34,.34,.42]) c.fillRect(x+a*w-7,y-h/2+3,14,h-6); }
/* Un TEE-SHIRT : (x, y) = le milieu de l'encolure, b = le dixième de la largeur */
function teePE66P(c,x,y,b,k){ c.lineJoin='round'; c.fillStyle=k; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x-2*b,y); c.quadraticCurveTo(x,y+2*b,x+2*b,y); c.lineTo(x+4.6*b,y+.5*b); c.lineTo(x+7.4*b,y+3.6*b); c.lineTo(x+5.6*b,y+5*b); c.lineTo(x+4.4*b,y+3.8*b); c.lineTo(x+4.4*b,y+11*b); c.lineTo(x-4.4*b,y+11*b); c.lineTo(x-4.4*b,y+3.8*b); c.lineTo(x-5.6*b,y+5*b); c.lineTo(x-7.4*b,y+3.6*b); c.lineTo(x-4.6*b,y+.5*b); c.closePath(); c.fill(); c.stroke(); }

FILMS['pourcentage']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.48, '01-etiquette':7.41, '02-cent-cases':8.685, '03-reste':10.065, '04-question':19.375, '04b-reponse':12.01, '05-question':17.88, '05b-reponse':12.625, '06-appris':9.795, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage'];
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
  const finTitre=m0('Aminata')-.08, PC=NBSP+'%', COT='#74c0fc', LAI='#ff922b', G='#ced4da';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE66P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE66P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('Pour'),'1. % veut dire : '],[mA('sur'),'sur 100',BLEU]],528,150,84); li([[mA('tout')-.2,'2. le tout : '],[mA('cent',3),'100'+PC,VERT]],528,360,84); li([[mA('reste')-.4,'3. le reste : '],[mA('pars'),'100 − …',ORANGE]],528,570,84); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 100 % coton ; réponse : tout en coton */
      ardoise(c);
      if(T<r2){ teePE66P(c,XG-112,50,24,'#f8f9fa'); etiquettePE66P(c,394,150,208,200,T>=n2('cent')-.1?[['100'+PC,62,'#1c7ed6'],['coton',50,'#212529']]:[]); et(n2("Qu'est-ce"),['ça veut','dire quoi ?'],XG,540,64,ROSE,{lueur:1}); }
      else { const t=p2('Cent'); centPE66P(c,65,22,28,i=>T>=t+i*.012?COT:G); li([[t,'100 sur 100'],[p2('tout')-.1,' = tout',VERT]],XG,380,58,{lueur:T>=p2('tout')&&T<P2('B')?1:0}); et(P2('B'),['✗ B : % n\'est pas','une masse'],XG,512,48,ROUGE); et(P2('C'),'✗ C : la moitié, 50'+PC,XG,650,48,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 80 % de soie, le reste en laine ; réponse : 20 % */
      ardoise(c);
      if(T<r1){ if(T>=n1('écharpe')-.3) echarpePE66P(c,XG,110,500,130); if(T>=n1('quatre-vingts')-.3) etiquettePE66P(c,XG,235,330,210,[['80'+PC+' soie',56,'#1c7ed6'],[T>=n1('laine')-.2?'le reste : laine':'',40,'#d9480f']]); et(n1('Quel'),'laine : ? %',XG,580,74,ROSE,{lueur:1}); }
      else { const t=p1("L'écharpe"), td=p1('moins'), tf=p1('vingt'); centPE66P(c,65,22,28,i=>T<t+i*.008?null:T>=p1('quatre-vingts')?i<80?COT:T>=tf?LAI:G:G); li([[p1('Cent',3),'100'],[p1('quatre-vingts')-.1,' − 80',BLEU],[tf,' = '],[tf,'20'+PC,VERT]],XG,380,60,{lueur:T>=tf&&T<P1('A')?1:0}); et(P1('A'),'✗ A : la soie',XG,515,52,ROUGE); et(P1('C'),"✗ C : toute l'écharpe",XG,635,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l2){ /* 02 et 03 : le pull en 100 cases, 60 en coton, 40 en laine */
      ardoise(c); const R=T>=l3, t=m2('découpe'), ts=m2('soixante'), tl=m3('quarante'), x0=40, y0=150, b=42; pullPE66P(c,x0+5*b,y0,b,'#adb5bd',T<t); if(T>=t) centPE66P(c,x0,y0,b,i=>i<60&&(R||T>=ts+i*.02)?COT:R&&i>=60&&T>=tl+(i-60)*.02?LAI:G);
      if(!R){ et(m2('Pour')-.05,['« pour cent »','= sur 100'],885,130,60,BLEU); et(ts,'60 cases en coton',885,330,50,NOIR); li([[m2('cases',2),'60'+PC],[m2('coton'),' = 60 sur 100',VERT]],885,520,60,{maxW:510,lueur:T>=m2('coton')?1:0}); }
      else { li([[m3('Cent'),'100'],[m3('moins'),' − 60',BLEU],[tl,' = '],[tl,'40',ORANGE]],885,120,70); et(m3('quarante',2),'40'+PC+' de laine',885,310,62,ORANGE); et(m3('toujours')-.2,['tout le pull :','100'+PC],885,540,66,VERT,{lueur:1}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01 : l'étiquette du pull */
      ardoise(c); pullPE66P(c,215,150,39,'#74c0fc'); etiquettePE66P(c,820,130,460,370,T>=m1('soixante')-.1?[['60'+PC,150,'#1c7ed6'],[T>=m1('coton')-.1?'coton':'',100,'#212529']]:[]); et(m1('Que'),'« pour cent » = ?',780,610,74,ROSE,{lueur:1}); tab.maj(); return; }

    /* l'accroche : la boutique de vêtements */
    c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,600); c.fillStyle='#d9b48a'; c.fillRect(-120,580,1300,140); c.strokeStyle='#868e96'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(600,190); c.lineTo(1130,190); c.stroke(); for(let k=0;k<4;k++){ const x=675+k*126; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,192,14,Math.PI*.9,Math.PI*2.4); c.moveTo(x,206); c.lineTo(x,222); c.stroke(); teePE66P(c,x,222,8,['#ff8787','#8ce99a','#ffd43b','#b197fc'][k]); } c.fillStyle='#f8f0e3'; c.strokeStyle='#7a4f24'; c.lineWidth=6; c.beginPath(); c.rect(-100,200,250,300); c.fill(); c.stroke(); for(let j=0;j<2;j++){ for(let k=0;k<3;k++) pliePE66P(c,25,332+j*148-k*34,180,32,['#1c7ed6','#f08c00','#2f9e44','#e64980','#7048e8','#20c997'][j*3+k]); c.fillStyle='#7a4f24'; c.fillRect(-100,334+j*148,250,12); }
    persoPE66P(c,400,760,1.12,{peau:'#6f4426',haut:'#364fc7',bas:'#212529',cheveux:'#1c1410',coupe:'chignon',mains:[[-59,-188-5*Math.sin(T*3)],[59,-188+5*Math.sin(T*3)]]}); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(420,372,42,24,4); c.fill(); c.stroke(); c.fillStyle='#e64980'; c.fillRect(426,382,30,5);
    c.fillStyle='#c98f52'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.rect(170,604,900,130); c.fill(); c.stroke(); c.beginPath(); c.rect(150,580,940,28); c.fill(); c.stroke(); pliePE66P(c,408,579,230,44,'#74c0fc'); c.fillStyle='#6f4426'; for(const s of [-1,1]){ c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(400+s*66,552+6*s*Math.sin(T*3),19,0,7); c.fill(); c.stroke(); } for(let k=0;k<3;k++) pliePE66P(c,800,579-k*40,210,38,['#f08c00','#2f9e44','#e64980'][k]);
    et(m0('Aminata'),'Aminata',25,72,44,ROSE); et(m0('vendeuse'),'vendeuse',262,72,40,VERT); et(m0('range'),'elle range',502,72,36,ORANGE); et(m0('plie'),'elle plie',722,72,36,ORANGE); et(m0('conseille'),'elle conseille',972,72,36,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph('Quel pourcentage',n1('Quel'),n1('pourcentage')),ph(`de laine${NBSP}?`,n1('laine',2)-.2,n1('laine',2))],['80'+PC,'20'+PC,'100'+PC],[ph('100 − 80 = 20',p1('Cent',3),p1('moins'),p1('quatre-vingts'),p1('vingt'),p1('vingt')+.1),ph('20'+PC+' de laine',p1('vingt')+.2,p1('laine'))]),
    question('05-question','05b-reponse','A',[ph(`Que veut dire`,n2("Qu'est-ce")),ph('100'+PC+` coton${NBSP}?`,n2('ça'),n2('ça')+.2)],['tout en coton','il pèse 100'+NBSP+'g','à moitié en coton'],[ph('100 sur 100 = tout',p2('Cent'),p2('sur'),p2('cent',2),p2('tout')),ph('Que du coton !',p2('que'),p2('du'),p2('coton'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  { const s=document.createElement('style'); s.textContent='#carte .choix{font-size:48px!important;}'; document.head.append(s); }
  miniPaysageE(outils,l2-.3,'60&nbsp;%&nbsp;:<br>qu’est-ce que<br>ça veut dire&nbsp;?');
  return { clips,FIN,titre:"Les étiquettes de la vendeuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
