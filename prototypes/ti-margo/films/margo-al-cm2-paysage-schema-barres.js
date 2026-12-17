/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 61 : « Les plans de l'architecte », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-schema-barres-paysage.json.
   Paula : 110 = 64 + 46 ; terrasse 1 part, jardin 3 parts, 160 m² ensemble → 160 ÷ 4 = 40, 3 × 40 = 120. Barres proportionnelles (même dessin qu'au lot 6).
   Q1 : 280 = 4 classes + 60 : A 70, B 55, C 220 → B. Q2 : 90 m à eux deux, 10 m de plus : A 40, B 50, C 45 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL61P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL61P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL61P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL61P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL61P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL61P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL61P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAL61P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAL61P(c,txt,0,0,taille,'','',false); texteAL61P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barreAL61P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) texteAL61P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/texteAL61P(c,txt,0,0,1,'','',false)), l=texteAL61P(c,txt,0,0,t,'','',false); texteAL61P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladeAL61P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL61P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL61P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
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
const JAAL61P='#ffe066', ORAL61P='#ffc078', VEAL61P='#8ce99a';
/* Une MAISON à un étage, (x, yBas) = le milieu du bas, w de large ; haut, bas = les textes des deux niveaux */
function maisonAL61P(c,x,yBas,w,haut,bas,tt=40){ const h=w*.42; c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=5; c.fillStyle='#74c0fc'; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle=JAAL61P; c.beginPath(); c.rect(x-w*.36,yBas-2*h,w*.72,h); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-w*.44,yBas-2*h); c.lineTo(x,yBas-2*h-w*.3); c.lineTo(x+w*.44,yBas-2*h); c.closePath(); c.fill(); c.stroke(); [[haut,yBas-1.5*h],[bas,yBas-.5*h]].forEach(([l,y])=>l.forEach((s,i)=>ecrire(c,s,x,y+(i-(l.length-1)/2)*tt*1.1,tt,'#212529'))); }
/* Un IMMEUBLE, h de haut */
function immeubleAL61P(c,x,yBas,w,h,co){ c.fillStyle=co; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); const n=Math.round(h/42); c.fillStyle='#fff3bf'; for(let j=0;j<n;j++) for(let i=0;i<3;i++) c.fillRect(x-w*.36+i*w*.27,yBas-h+12+j*(h-14)/n,w*.17,(h-14)/n-16); }
/* L'ÉCOLE */
function ecoleAL61P(c,x,yBas,w){ const h=w*.2; c.fillStyle='#ffe8cc'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x-w/2-10,yBas-h); c.lineTo(x-w/2+20,yBas-h-28); c.lineTo(x+w/2-20,yBas-h-28); c.lineTo(x+w/2+10,yBas-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; for(const k of [-.42,-.28,.16,.3]){ c.beginPath(); c.rect(x+k*w,yBas-h*.78,w*.1,h*.42); c.fill(); c.stroke(); } c.fillStyle='#6b4423'; c.beginPath(); c.rect(x-w*.06,yBas-h*.75,w*.12,h*.75); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-64,yBas-h-38,128,38,6); c.fill(); c.stroke(); ecrire(c,'ÉCOLE',x,yBas-h-18,28,'#212529'); }

FILMS['schema-barres']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.95,'01-parties':14.355,'02-fois':12.45,'03-calculer':13.47,'04-question':23.175,'04b-reponse':13.045,'05-question':22.695,'05b-reponse':17.54,'06-appris':14.29,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-parties':1.2,'02-fois':1.2,'03-calculer':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['schema-barres'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:60px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-parties'), m2=M('02-fois'), m3=M('03-calculer'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Paula')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAL61P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL61P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAL61P(c,T,mA('tout'),'1. un tout et ses morceaux',-40,62,58,CRAIE.jaune); if(T>=mA('tout')) barreAL61P(c,30,132,9,[[110,'']],{h:44}); if(T>=mA('morceaux')) barreAL61P(c,30,180,9,[[64,''],[46,'?',{coul:JAAL61P}]],{h:44,taille:38});
      ligneAL61P(c,T,mA('Trois'),'2. trois fois plus : 3 barres pareilles',-40,285,58,CRAIE.jaune); if(T>=mA('Trois')) barreAL61P(c,30,353,240,[[1,'',{coul:JAAL61P}]],{h:44}); if(T>=mA('trois',2)) barreAL61P(c,30,405,240,[[1,'',{coul:VEAL61P}],[1,'',{coul:VEAL61P}],[1,'',{coul:VEAL61P}]],{h:44});
      ligneAL61P(c,T,mA('Dix'),'3. 10 de plus : un bout qui dépasse',-40,512,58,CRAIE.jaune); if(T>=mA('Dix')) barreAL61P(c,30,580,14,[[40,'']],{h:44}); if(T>=mA('plus',2)) barreAL61P(c,30,632,14,[[40,''],[10,'10',{coul:ORAL61P}]],{h:44,taille:38}); if(T>=mA('calculer')) ecrire(c,'✔',1000,610,110,CRAIE.ok);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const u=9.3, x0=-68;
      if(!rep){ const tp=n2('petit'), tg=n2('grand'), t10=n2('dix'); if(T>=n2('immeubles')){ immeubleAL61P(c,95,205,110,160,'#a5d8ff'); immeubleAL61P(c,315,205,110,200-8,'#b197fc'); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.moveTo(-70,207); c.lineTo(480,207); c.stroke(); } if(T>=tg){ barreAL61P(c,x0,305,u,[[40,'?',{coul:JAAL61P}]],{h:62,nom:'le petit',tn:36}); barreAL61P(c,x0,425,u,[[40,'?',{coul:JAAL61P}],[10,`10${NBSP}m`,{coul:ORAL61P,vu:T>=t10?1:0}]],{h:62,nom:'le grand',tn:36}); } et(n2('quatre-vingt-dix'),`90${NBSP}m à eux deux`,205,530,48,BLEU); et(n2('Combien'),`combien mesure le petit${NBSP}?`,205,645,46,ROSE,{lueur:1,maxW:540}); }
      else { const te=p2("J'enlève"), t80=p2('quatre-vingts'), t4=p2('quarante'), t5=p2('cinquante'), v=T>=t5?1:1-entreE(T,te+.3,te+1), s=T>=t4?`40${NBSP}m`:'?'; barreAL61P(c,x0,82,u,[[40,s,{coul:JAAL61P}]],{h:56,nom:'le petit',tn:34}); barreAL61P(c,x0,188,u,[[40,s,{coul:JAAL61P}],[10,`10${NBSP}m`,{coul:ORAL61P,vu:v}]],{h:56,nom:'le grand',tn:34}); fo([[te,'90 − 10'],[t80,' = 80',ORANGE]],205,278,52); fo([[p2('Deux'),'80 ÷ 2'],[t4,' = 40',VERT]],205,380,52,{lueur:T>=t4&&T<t5-1.5?1:0}); fo([[p2('petit'),'petit : 40'],[p2('grand'),'   grand : ',ORANGE],[t5,'50',ORANGE]],205,484,50,{maxW:565,coul:VERT});
        et(p2('donne'),'✗ B : le grand',205,588,42,ROUGE); et(p2('coupe'),'✗ C : 90 ÷ 2',205,668,42,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const b=(y,pt,s)=>{ const t4=rep?0:n1('quatre'), tc=rep?0:n1('cantine'); barreAL61P(c,-75,y,2,[...[0,1,2,3].map(k=>[55,s,{coul:JAAL61P,vu:T>=t4+k*.12?1:0}]),[60,`60${NBSP}m²`,{coul:ORAL61P,pointille:pt,vu:T>=tc?1:0}]],{h:80,taille:48}); };
      if(!rep){ if(T>=n1('école')) ecoleAL61P(c,205,155,400); b(228,0,'?'); if(T>=n1('deux')) accoladeAL61P(c,-75,485,276,`280${NBSP}m²`,52); et(n1('classes'),'4 classes pareilles',205,430,48,VERT); et(n1('cantine'),T>=n1('soixante')?`cantine : 60${NBSP}m²`:'cantine',205,525,48,ORANGE); et(n1('Combien'),`combien mesure une classe${NBSP}?`,205,642,44,ROSE,{lueur:1,maxW:540}); }
      else { const te=p1("J'enlève"), t55=p1('cinquante-cinq'), t2=p1('deux'); b(62,T>=te+.3?1:0,T>=t55?'55':'?'); accoladeAL61P(c,-75,T>=te+.3?365:485,108,T>=t2?`220${NBSP}m²`:T>=te+.3?'?':`280${NBSP}m²`,48); fo([[te,'280 − 60'],[t2,' = 220',ORANGE]],205,270,62); fo([[p1('Divisé'),'220 ÷ '],[p1('quatre'),'4'],[t55,` = 55${NBSP}m²`,VERT]],205,395,62,{lueur:T>=t55&&T<p1('oublie')-.2?1:0});
        et(p1('oublie'),'✗ A : la cantine oubliée',205,530,44,ROUGE,{maxW:565}); et(p1('quatre',2)-.3,'✗ C : les 4 classes',205,630,44,ROUGE); }
    } else if(T>=l3){
      const K=m3, t4=K('quarante'), t12=K('cent',2), s=T>=t4?'40':'?'; barreAL61P(c,30,95,200,[[1,s,{coul:JAAL61P}]],{h:82,nom:'la terrasse',tn:40}); barreAL61P(c,30,235,200,[0,1,2].map(()=>[1,s,{coul:VEAL61P}]),{h:82,nom:'le jardin',tn:40}); et(0,['160 m²','ensemble'],920,175,56,BLEU);
      fo([[K('Cent'),'160'],[K('divisé'),' ÷ '],[K('quatre'),'4'],[t4,' = 40',ORANGE]],250,368,70); et(K('terrasse'),'la terrasse : 40 m²',825,368,52,ORANGE); fo([[K('Trois'),'3'],[K('fois'),' × '],[K('quarante',2),'40'],[t12,' = 120',VERT]],250,498,70); et(K('jardin'),'le jardin : 120 m²',825,498,52,VERT); fo([[K('Quarante',3),'40'],[K('plus'),' + '],[K('cent',3),'120'],[K('cent',4),' = 160'],[K('juste'),' ✔',VERT]],528,635,74,{lueur:T>=K('juste')?1:0});
    } else if(T>=l2){
      const J=m2, tb=J('barre'), tj=J('barres'); if(T<tb){ if(T>=J('jardin')){ c.fillStyle='#69b85a'; c.strokeStyle='#2b6b2f'; c.lineWidth=6; c.beginPath(); c.rect(-40,90,660,220); c.fill(); c.stroke(); for(let k=0;k<3;k++){ const x=20+k*220; c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(x+50,200,46,0,7); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.arc(x+40,190,24,0,7); c.fill(); } } if(T>=J('terrasse')){ c.fillStyle='#d9a566'; c.strokeStyle='#7a4f1f'; c.lineWidth=6; c.beginPath(); c.rect(720,90,220,220); c.fill(); c.stroke(); c.lineWidth=3; c.beginPath(); for(let k=1;k<5;k++){ c.moveTo(720,90+k*44); c.lineTo(940,90+k*44); } c.stroke(); } et(J('jardin'),'le jardin',290,385,54,VERT); et(J('terrasse'),'la terrasse',830,385,54,ORANGE); et(J('fois'),'3 fois plus grand',290,490,52,BLEU); et(J('cent'),`ensemble : 160${NBSP}m²`,528,625,60,ROSE); }
      else { barreAL61P(c,30,130,200,[[1,'?',{coul:JAAL61P}]],{h:100,nom:'la terrasse',tn:44}); if(T>=tj-.3) barreAL61P(c,30,310,200,[0,1,2].map(k=>[1,'?',{coul:VEAL61P,vu:T>=tj-.3+k*.25?1:0}]),{h:100,nom:'le jardin',tn:44}); et(tb,['160 m²','ensemble'],920,220,58,BLEU); et(J('quatre'),'4 parts égales',528,535,84,VERT,{lueur:1}); }
    } else if(T>=l1){
      const H=m1, t46=H('quarante-six'), t64=H('soixante-quatre'), td=H('dessine'); if(T>=H('maison')) maisonAL61P(c,80,390,300,T>=H('reste')?["à l'étage",T>=t46?'46 m²':'?']:[],T>=t64?['en bas','64 m²']:[]); et(H('cent'),'110 m²',80,450,50,BLEU);
      if(T>=H('tout')-.4) barreAL61P(c,330,150,7.2,[[110,'110 m²']],{h:100,taille:60,nom:'la maison',tn:44}); if(T>=H('deux')) barreAL61P(c,330,270,7.2,[[64,'64 m²',{coul:'#a5d8ff'}],[46,T>=t46?'46 m²':'?',{coul:JAAL61P}]],{h:100,taille:56}); if(T>=H('morceaux')){ ecrire(c,'en bas',560,358,46,CRAIE.blanc); ecrire(c,"à l'étage",956,358,46,CRAIE.jaune); }
      fo([[H('Cent',2),'110'],[H('moins'),' − '],[H('soixante-quatre',2),'64'],[t46,' = 46',VERT]],528,600,98,{lueur:T>=t46?1:0});
    } else { /* l'accroche */
      c.fillStyle='#f1f3f5'; c.fillRect(-120,0,1300,720); c.fillStyle='#d0ebff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.rect(560,230,200,170); c.rect(780,230,200,170); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; c.fillRect(-120,640,1300,80);
      const ph=Math.sin(T*2.4); persoAL61P(c,215,715,1.02,{peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon',haut:'#2f9e44',bas:'#343a40',mains:[[40,-222],[168+12*ph,-232-5*ph]]});
      c.fillStyle='#a47148'; c.strokeStyle='#5f3b1c'; c.lineWidth=5; c.fillRect(230,540,26,160); c.fillRect(1090,540,26,160); c.beginPath(); c.roundRect(190,520,970,30,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(300,518); c.lineTo(345,455); c.lineTo(760,455); c.lineTo(745,518); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath(); c.moveTo(420,508); c.lineTo(445,465); c.lineTo(690,465); c.lineTo(680,508); c.closePath(); c.moveTo(548,508); c.lineTo(560,465); c.moveTo(555,486); c.lineTo(685,486); c.stroke();
      { const px=215+1.02*(168+12*ph), py=715+1.02*(-232-5*ph); c.save(); c.translate(px,py); c.rotate(.55); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d00'; c.lineWidth=3; c.beginPath(); c.rect(-30,-7,66,14); c.fill(); c.stroke(); c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(36,-7); c.lineTo(54,0); c.lineTo(36,7); c.fill(); c.restore(); c.fillStyle='#8d5524'; c.beginPath(); c.arc(px,py,16,0,7); c.fill(); c.fillStyle='#ffa94d'; c.strokeStyle='#a34f00'; c.beginPath(); c.rect(235,496,230,17); c.fill(); c.stroke(); for(let k=1;k<15;k++){ c.beginPath(); c.moveTo(235+k*15.3,496); c.lineTo(235+k*15.3,496+(k%5?6:11)); c.stroke(); } } maisonAL61P(c,945,518,175,[],[]);
      et(m0('Paula'),'Paula',20,62,58,BLEU); et(m0('architecte'),'architecte',295,62,54,VERT); et(m0('familles'),'les familles',455,170,42,ORANGE); et(m0('plans'),'les plans',722,170,42,ROSE); et(m0('travaux'),'les travaux',993,170,42,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('4 classes pareilles',[n1('quatre'),n1('classes'),n1('pareilles')]),phraseE(`et une cantine : 60${NBSP}m².`,[n1('et'),n1('une',2),n1('cantine'),n1('cantine'),n1('soixante')]),phraseE(`Une classe${NBSP}?`,[n1('une',3),n1('classe')])],['70 m²','55 m²','220 m²'],[phraseE(`220 ÷ 4 = 55`,[p1('Divisé'),p1('Divisé'),p1('quatre'),p1('cinquante-cinq'),p1('cinquante-cinq')])]),
    question('05-question','05b-reponse','A',[phraseE(`90${NBSP}m à eux deux.`,[n2('quatre-vingt-dix'),n2('mètres'),n2('mètres'),n2('mètres')]),phraseE(`Le grand : 10${NBSP}m de plus.`,[n2('Le'),n2('grand'),n2('grand'),n2('dix'),n2('de'),n2('plus')]),phraseE(`Le petit${NBSP}?`,[n2('le',3),n2('petit',2)])],['40 m','50 m','45 m'],[phraseE('80 ÷ 2 = 40',[p2('Deux'),p2('Deux'),p2('Deux'),p2('quarante'),p2('quarante')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-calculer')-.3,'3 fois plus&nbsp;:<br>quel schéma&nbsp;?');
  return { clips,FIN,titre:"Les plans de l'architecte",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
