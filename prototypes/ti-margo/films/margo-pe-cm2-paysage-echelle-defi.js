/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 74 : « Les fouilles de l'archéologue », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-defi-paysage.json.
   Idir : 1 cm → 5 m ; 3 cm + 4 cm = 7 cm → 35 m ; vieux plan : 8 m pour 4 cm → 1 cm → 2 m. Bleu = sur le plan, orange = en vrai.
   Q1 : 6 + 4 = 10 cm, 1 cm → 50 m : A 500, B 60, C 300 → A. Q2 : 24 m pour 8 cm : A 16, B 192, C 3 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE74P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE74P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE74P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE74P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE74P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE74P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE74P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePE74P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=textePE74P(c,txt,0,0,taille,'','',false); textePE74P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePE74P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePE74P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePE74P(c,txt,0,0,1,'','',false)), l=textePE74P(c,txt,0,0,t,'','',false); textePE74P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE74P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE74P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une RÈGLE : x = le zéro (posé au bord de l'objet), y = le bord gradué (en haut), u = les px d'un centimètre (tous égaux), n = le nombre de centimètres */
function reglePE74P(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE74P(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
/* La FAÇADE d'une maison, w de large, (x, yBas) = le milieu du bas ; plan = dessinée au trait bleu ; su = ce qui est surligné */
function facadePE74P(c,x,yBas,w,plan=0,su=''){ const h=w*.55, L=Math.max(3,w*.012), b=(co,f,k,n=0)=>{ c.fillStyle=plan?'#fff':f; c.strokeStyle=su===k?'#e64980':plan?'#1864ab':co; c.lineWidth=su===k?L*2.6:L; c.fill(); c.stroke(); }; c.lineJoin='round';
  c.beginPath(); c.rect(x-w/2,yBas-h,w,h); b('#8a5a2b','#fbe3b5','murs'); c.beginPath(); c.moveTo(x-w*.55,yBas-h); c.lineTo(x,yBas-h-w*.3); c.lineTo(x+w*.55,yBas-h); c.closePath(); b('#7a1f12','#d9480f','toit');
  c.beginPath(); c.rect(x-w*.085,yBas-w*.34,w*.17,w*.34); b('#3b2314','#8a5a2b','portes'); c.fillStyle=plan?'#1864ab':'#ffd43b'; c.beginPath(); c.arc(x+w*.052,yBas-w*.16,Math.max(2,w*.012),0,7); c.fill();
  for(const d of [-1,1]){ const X=x+d*w*.3, Y=yBas-w*.29; c.beginPath(); c.rect(X-w*.1,Y-w*.09,w*.2,w*.18); b('#495057','#a5d8ff','fenetres'); c.lineWidth=L*.8; c.beginPath(); c.moveTo(X,Y-w*.09); c.lineTo(X,Y+w*.09); c.moveTo(X-w*.1,Y); c.lineTo(X+w*.1,Y); c.stroke(); } }
/* Une grande FLÈCHE pleine de (x0, y) à (x1, y) */
function flechePE74P(c,x0,x1,y,coul='#ffe066',e=12){ const d=Math.sign(x1-x0); c.strokeStyle=c.fillStyle=coul; c.lineWidth=e; c.lineCap='butt'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1-d*e*2,y); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1-d*e*2.6,y-e*1.7); c.lineTo(x1-d*e*2.6,y+e*1.7); c.fill(); }
const BLPE74P='#a5d8ff', ORPE74P='#ffc078', VIPE74P='#f3e1b6';
/* Le VASE ancien, (x, yBas) */
function vasePE74P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#c8693a'; c.strokeStyle='#6b2f14'; c.lineJoin='round'; for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*26,-128); c.quadraticCurveTo(d*78,-120,d*56,-74); c.lineWidth=10; c.stroke(); } c.lineWidth=5; c.beginPath(); c.moveTo(-26,0); c.quadraticCurveTo(-76,-52,-48,-92); c.quadraticCurveTo(-24,-112,-26,-136); c.lineTo(-38,-150); c.lineTo(38,-150); c.lineTo(26,-136); c.quadraticCurveTo(24,-112,48,-92); c.quadraticCurveTo(76,-52,26,0); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#2b1a10'; c.lineWidth=6; c.beginPath(); for(let k=0;k<=8;k++) c.lineTo(-52+k*13,k%2?-76:-62); c.stroke(); c.beginPath(); c.moveTo(-52,-44); c.lineTo(52,-44); c.stroke(); c.restore(); }
function pierresPE74P(c,x,y,n,m,w,h,dec=.4){ for(let j=0;j<m;j++) for(let i=0;i<n;i++){ const X=x+i*w+(j%2?w*dec:0); c.fillStyle=['#c9b79c','#b8a488','#d6c6ad'][(i*5+j*3)%3]; c.strokeStyle='#7d6b52'; c.lineWidth=3; c.beginPath(); c.roundRect(X,y+j*h,w-3,h-3,9); c.fill(); c.stroke(); } }
/* Les repères du plan */
function tentePE74P(c,x,yBas,w){ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x,yBas-w*.75); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1864ab'; c.beginPath(); c.moveTo(x-w*.12,yBas); c.lineTo(x,yBas-w*.4); c.lineTo(x+w*.12,yBas); c.fill(); }
function puitsPE74P(c,x,yBas,w){ c.fillStyle='#8a5a2b'; c.fillRect(x-w*.4,yBas-w*.8,w*.08,w*.5); c.fillRect(x+w*.32,yBas-w*.8,w*.08,w*.5); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-w*.55,yBas-w*.75); c.lineTo(x,yBas-w*1.05); c.lineTo(x+w*.55,yBas-w*.75); c.fill(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.48,yBas-w*.38,w*.96,w*.38,6); c.fill(); c.stroke(); }
/* Le TEMPLE, de x à x + L, posé à yBas */
function templePE74P(c,x,yBas,L,h){ c.fillStyle='#f1e3c4'; c.strokeStyle='#7a5a2b'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.rect(x,yBas-h*.12,L,h*.12); c.fill(); c.stroke(); for(let k=0;k<7;k++){ c.beginPath(); c.rect(x+L*(.05+k*.1416),yBas-h*.66,L*.05,h*.54); c.fill(); c.stroke(); } c.beginPath(); c.rect(x+L*.02,yBas-h*.76,L*.96,h*.1); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+L*.02,yBas-h*.76); c.lineTo(x+L/2,yBas-h); c.lineTo(x+L*.98,yBas-h*.76); c.closePath(); c.fill(); c.stroke(); }
function traitPE74P(c,x0,x1,y,co){ c.strokeStyle=c.fillStyle=co; c.lineWidth=10; c.lineCap='butt'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); for(const x of [x0,x1]){ c.beginPath(); c.arc(x,y,12,0,7); c.fill(); } }

FILMS['echelle-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.15,'01-deux-sens':11.725,'02-trajet':12.72,'03-trouver-echelle':12.11,'04-question':22.94,'04b-reponse':14.34,'05-question':18.405,'05b-reponse':15.035,'06-appris':11.615,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-deux-sens':1.2,'02-trajet':1.2,'03-trouver-echelle':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle-defi'];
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
  const m0=M('00-accroche'), m1=M('01-deux-sens'), m2=M('02-trajet'), m3=M('03-trouver-echelle'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Idir')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPE74P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE74P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePE74P(c,T,mA('plan'),'1. plan → vrai : je multiplie',-60,95,62,CRAIE.jaune); if(T>=mA('multiplie')) ecrire(c,'×',1050,95,120,ORPE74P);
      lignePE74P(c,T,mA('Du',2),'2. vrai → plan : je divise',-60,270,62,CRAIE.jaune); if(T>=mA('divise')) ecrire(c,'÷',1050,270,120,BLPE74P);
      lignePE74P(c,T,mA("l'échelle"),'3. échelle perdue : je cherche pour 1 cm',-60,445,62,CRAIE.jaune,1150); fo([[mA('un'),'1 cm',BLEU],[mA('un'),'  →  '],[mA('un'),'?',ROSE]],528,590,92);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const u=66, x0=-60; if(!rep){ papierPE74P(c,-92,14,594,290,VIPE74P); templePE74P(c,x0,205,8*u,175); if(T>=n2('huit')) reglePE74P(c,x0,212,u,8,62); et(n2('vingt-quatre'),'24 m en vrai',205,372,52,ORANGE); et(n2('huit'),'8 cm sur le plan',205,483,50,BLEU); fo([[n2('Que'),'1 cm',BLEU],[n2('représente'),'  →  '],[n2('représente'),'?',ROSE]],205,617,72,{lueur:1}); }
      else { const t3=p2('trois'), tp=p2('partage'); papierPE74P(c,-92,14,594,206,VIPE74P); templePE74P(c,x0,142,8*u,118); reglePE74P(c,x0,146,u,8,58); barrePE74P(c,x0,268,u,[0,1,2,3,4,5,6,7].map(k=>[1,T>=t3?'3 m':'?',{coul:ORPE74P,vu:T>=tp+k*.1?1:0}]),{h:62,taille:32}); fo([[p2('vingt-quatre'),'24'],[p2('huit')-.15,' ÷ '],[p2('huit'),'8'],[t3,' = 3']],38,385,42); fo([[p2('un'),'1 cm',BLEU],[p2('représente'),' → '],[t3,'3 m',VERT]],354,385,42,{lueur:T>=t3&&T<p2('soustrait')-.3?1:0}); et(p2('soustrait'),'✗ A : 24 − 8',205,515,48,ROUGE); et(p2('multiplie'),'✗ B : 24 × 8',205,630,48,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const u=54, x0=-65; if(!rep){ papierPE74P(c,-92,14,594,230,'#e6f5d8'); c.fillStyle='#74c69d'; for(const [a,b] of [[-40,70],[60,60],[180,75],[300,55],[440,75]]){ c.beginPath(); c.arc(a,b,24,0,7); c.fill(); } if(T>=n1('chemin')) traitPE74P(c,x0,x0+6*u,130,'#1c7ed6'); if(T>=n1('puis')) traitPE74P(c,x0+6*u,x0+10*u,130,'#ae3ec9'); if(T>=n1('six')) ecrire(c,'6 cm',x0+3*u,185,54,'#1864ab'); if(T>=n1('quatre')) ecrire(c,'4 cm',x0+8*u,185,54,'#862e9c'); fo([[n1('un'),'1 cm',BLEU],[n1('représente'),'  →  '],[n1('cinquante'),'50 m',ORANGE]],205,360,70); et(n1('Quelle'),['quelle distance',`en vrai${NBSP}?`],205,555,60,ROSE,{lueur:1}); }
      else { const t10=p1('dix'), t5=p1('cinq'); papierPE74P(c,-92,14,594,160,'#e6f5d8'); traitPE74P(c,x0,x0+6*u,62,'#1c7ed6'); traitPE74P(c,x0+6*u,x0+10*u,62,'#ae3ec9'); ecrire(c,'6 cm',x0+3*u,120,50,'#1864ab'); ecrire(c,'4 cm',x0+8*u,120,50,'#862e9c'); fo([[p1('Six'),'6'],[p1('plus'),' + '],[p1('quatre'),'4'],[t10,' = 10 cm',BLEU]],205,250,64); fo([[p1('Dix',2),'10'],[p1('fois'),' × '],[p1('cinquante'),'50'],[t5,' = 500 m',VERT]],205,375,60,{lueur:T>=t5&&T<p1('ajoute')-.3?1:0}); et(p1('ajoute'),'✗ B : 10 + 50',205,510,48,ROUGE); et(p1('compte'),'✗ C : les 6 cm seulement',205,625,46,ROUGE,{maxW:560}); }
    } else if(T>=l3){
      const K=m3, u=130, x0=20, t2=K('deux'), tq=K('quatre'); papierPE74P(c,-40,30,640,330,VIPE74P); c.strokeStyle='#c9a96a'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,60); c.lineTo(20,90); c.moveTo(590,330); c.lineTo(540,300); c.stroke(); ecrire(c,'vieux plan',280,78,46,'#7a5a2b'); if(T>=K('mur')) pierresPE74P(c,x0,140,8,2,u/2,38,0); if(T>=tq) reglePE74P(c,x0,226,u,4,74);
      et(K('échelle'),T>=t2?'échelle retrouvée !':`échelle${NBSP}: ?`,875,90,52,T>=t2?VERT:ROSE,{maxW:480}); et(K('huit'),'8 m en vrai',875,215,54,ORANGE); et(tq,'4 cm sur le plan',885,335,46,BLEU,{maxW:470}); barrePE74P(c,x0,430,u,[0,1,2,3].map(k=>[1,'2 m',{coul:ORPE74P,vu:T>=t2+k*.12?1:0}]),{h:78,taille:54});
      fo([[K('Huit',2),'8'],[K('divisé'),' ÷ '],[K('quatre',2),'4'],[t2,' = 2']],225,605,88); fo([[K('un',3),'1 cm',BLEU],[K('représente'),'  →  '],[t2,'2 m',VERT]],830,605,82,{lueur:T>=t2?1:0});
    } else if(T>=l2){
      const J=m2, u=136, x0=52, t3=J('trois'), t4=J('quatre'), t7=J('sept'), t35=J('trente-cinq'), tf=J('fois'); papierPE74P(c,-30,18,1120,350); if(T>=J('tente')) tentePE74P(c,x0,180,96); if(T>=J('puits')) puitsPE74P(c,x0+3*u,180,84); if(T>=J('mur')) pierresPE74P(c,x0+7*u-64,112,3,3,40,24,0); if(T>=J('puits')) traitPE74P(c,x0,x0+3*u,206,'#1c7ed6'); if(T>=J('mur')) traitPE74P(c,x0+3*u,x0+7*u,206,'#ae3ec9'); if(T>=t3){ reglePE74P(c,x0,284,u,7,72); ecrire(c,'3 cm',x0+1.5*u,250,46,'#1864ab'); } if(T>=t4) ecrire(c,'4 cm',x0+5*u,250,46,'#862e9c');
      fo([[t3,'3'],[t4-.3,' + '],[t4,'4'],[t7,' = 7 cm',BLEU]],230,465,74); fo([[tf,'1 cm',BLEU],[tf,'  →  '],[tf,'5 m',ORANGE]],830,465,68); fo([[J('Sept',2),'7'],[tf,' × '],[J('cinq'),'5'],[t35,' = 35 m',VERT]],528,618,96,{lueur:T>=t35?1:0});
    } else if(T>=l1){
      const J=m1; papierPE74P(c,-40,205,330,270,'#e7f5ff'); ecrire(c,'le plan',125,265,60,'#1864ab'); facadePE74P(c,125,450,150,1); c.fillStyle='#ffe8cc'; c.strokeStyle='#d9480f'; c.lineWidth=5; c.beginPath(); c.roundRect(765,205,350,270,16); c.fill(); c.stroke(); ecrire(c,'le vrai',940,262,56,'#d9480f'); facadePE74P(c,940,460,190);
      fo([[J('un'),'1 cm',BLEU],[J('représente'),'  →  '],[J('cinq'),'5 m',ORANGE]],528,88,86); if(T>=J('Du')){ flechePE74P(c,330,725,290,ORPE74P,16); if(T>=J('multiplie')) ecrire(c,T>=J('cinq',2)?'× 5':'×',528,230,84,ORPE74P); } if(T>=J('Du',2)){ flechePE74P(c,725,330,400,BLPE74P,16); if(T>=J('divise')) ecrire(c,T>=J('cinq',3)?'÷ 5':'÷',528,465,84,BLPE74P); } et(J('cinq',2),'plan → vrai : × 5',215,610,54,ORANGE); et(J('cinq',3),'vrai → plan : ÷ 5',835,610,54,BLEU);
    } else { /* l'accroche */
      c.fillStyle='#cdeafd'; c.fillRect(-120,0,1300,720); c.fillStyle='#e2c08a'; c.fillRect(-120,400,1300,320); pierresPE74P(c,420,330,11,3,66,34); c.fillStyle='#b98d55'; c.beginPath(); c.moveTo(560,720); c.lineTo(600,520); c.lineTo(1120,520); c.lineTo(1170,720); c.fill(); c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.moveTo(600,520); c.lineTo(1120,520); c.moveTo(850,520); c.lineTo(850,720); c.stroke(); pierresPE74P(c,900,610,3,2,70,40,0); c.fillStyle='#c8693a'; c.strokeStyle='#6b2f14'; for(const [x,y] of [[680,690],[740,620],[900,570]]){ c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+26,y-12); c.lineTo(x+34,y+8); c.closePath(); c.fill(); c.stroke(); }
      const b=10*Math.sin(T*6); c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f10'; c.lineWidth=4; c.beginPath(); c.rect(340,560,220,24); c.fill(); c.stroke(); c.fillRect(358,584,18,126); c.fillRect(524,584,18,126); vasePE74P(c,450,558,1.05);
      persoPE74P(c,200,712,1.0,{peau:'#a5672f',cheveux:'#1a1008',haut:'#d8c39a',bas:'#6b5b3e',chauss:'#4a2f10',mains:[[-74,-245],[158,-236+b]]}); { const x=358, y=476+b; c.strokeStyle='#8a5a2b'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x-14,y-14); c.lineTo(x+26,y+6); c.stroke(); c.fillStyle='#f1d08a'; c.strokeStyle='#8a5a2b'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x+22,y-6); c.lineTo(x+54,y+6); c.lineTo(x+44,y+26); c.lineTo(x+16,y+12); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#a5672f'; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); }
      c.fillStyle='#b98a4a'; c.strokeStyle='#6b4a1f'; c.lineWidth=4; c.beginPath(); c.ellipse(200,240,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(152,238); c.quadraticCurveTo(156,190,184,192); c.quadraticCurveTo(200,200,216,192); c.quadraticCurveTo(244,190,248,238); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#5f3b1c'; c.fillRect(153,222,94,12);
      et(m0('Idir'),'Idir',0,62,58,BLEU); et(m0('archéologue'),'archéologue',300,62,54,VERT); et(m0('terre'),'la terre',410,170,42,ORANGE); et(m0('vieux'),'de vieux objets',700,170,42,ROSE); et(m0('plan'),'un plan',995,170,42,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE(`1 cm → 50${NBSP}m`,[n1('un'),n1('un'),n1('représente'),n1('cinquante')]),phraseE('6 cm, puis 4 cm.',[n1('six'),n1('centimètres'),n1('puis'),n1('quatre'),n1('centimètres',2)]),phraseE(`En vrai${NBSP}?`,[n1('en'),n1('vrai')])],['500 m','60 m','300 m'],[phraseE('10 × 50 = 500',[p1('Dix',2),p1('fois'),p1('cinquante'),p1('cinq'),p1('cinq')])]),
    question('05-question','05b-reponse','C',[phraseE('Un temple de 24 m :',[n2('Un'),n2('temple'),n2('de'),n2('vingt-quatre'),n2('mètres'),n2('mesure')]),phraseE('8 cm sur le plan.',[n2('huit'),n2('centimètres'),n2('sur'),n2('le'),n2('plan')]),phraseE(`1 cm →${NBSP}?`,[n2('Que'),n2('Que'),n2('représente')])],['16 m','192 m','3 m'],[phraseE('24 ÷ 8 = 3',[p2('vingt-quatre'),p2('huit'),p2('huit'),p2('trois'),p2('trois')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-trouver-echelle')-.3,'Un vieux plan…<br>sans échelle&nbsp;!');
  return { clips,FIN,titre:"Les fouilles de l'archéologue",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
