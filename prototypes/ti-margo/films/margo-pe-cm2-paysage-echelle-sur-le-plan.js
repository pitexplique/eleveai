/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 73 : « Les terrains de la géomètre », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-sur-le-plan-paysage.json.
   Fanny : terrain 40 m × 25 m, 1 cm → 10 m : 4 cm × 2,5 cm. Règles : zéro au bord de l'objet, centimètres égaux. Bleu = sur le plan, orange = en vrai.
   Q1 : 600 m, 1 cm → 100 m : A 60, B 500, C 6 cm → C. Q2 : 30 m, 1 cm → 4 m : A 26, B 7,5, C 120 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE73P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE73P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE73P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE73P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE73P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE73P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE73P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePE73P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=textePE73P(c,txt,0,0,taille,'','',false); textePE73P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePE73P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePE73P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePE73P(c,txt,0,0,1,'','',false)), l=textePE73P(c,txt,0,0,t,'','',false); textePE73P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladePE73P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE73P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE73P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function reglePE73P(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE73P(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
/* Une COTE : une double flèche de (x0, y) à (x1, y) et son texte, au-dessus (s = -1) ou en dessous (s = 1) */
function cotePE73P(c,x0,x1,y,txt,coul='#ffc078',taille=50,s=-1){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=6; c.lineCap='butt'; c.beginPath(); c.moveTo(x0+10,y); c.lineTo(x1-10,y); c.moveTo(x0,y-18); c.lineTo(x0,y+18); c.moveTo(x1,y-18); c.lineTo(x1,y+18); c.stroke(); for(const [x,d] of [[x0,1],[x1,-1]]){ c.beginPath(); c.moveTo(x+d*3,y); c.lineTo(x+d*26,y-13); c.lineTo(x+d*26,y+13); c.fill(); } if(txt) ecrire(c,txt,(x0+x1)/2,y+s*taille*.85,taille,coul); }
const BLPE73P='#a5d8ff', ORPE73P='#ffc078';
/* Le TERRAIN vu de dessus et ses quatre piquets */
function terrainPE73P(c,x,y,w,h){ c.fillStyle='#9bd486'; c.strokeStyle='#2b6b2f'; c.lineWidth=5; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); c.strokeStyle='#5fa84c'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<26;k++){ const a=x+w*(.06+((k*37)%89)/100), b=y+h*(.12+((k*53)%79)/100); c.beginPath(); c.moveTo(a-6,b-10); c.lineTo(a,b); c.lineTo(a+6,b-10); c.stroke(); } ['#e03131','#ffd43b','#1c7ed6','#f06595'].forEach((co,k)=>{ c.fillStyle=co; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(x+(k%2)*w,y+(k>1)*h,11,0,7); c.fill(); c.stroke(); }); }
/* L'APPAREIL de visée sur ses trois pieds, (x, yBas) */
function viseePE73P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#d9a566'; c.lineWidth=13; for(const a of [-78,0,78]){ c.beginPath(); c.moveTo(a*.12,-232); c.lineTo(a,0); c.stroke(); } c.fillStyle='#495057'; c.beginPath(); c.roundRect(-34,-250,68,20,5); c.fill(); c.fillStyle='#ffa94d'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(-30,-322,60,74,10); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-52,-304,112,28,8); c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(60,-290,6,14,0,0,7); c.fill(); c.restore(); }
/* Une ROUTE de x0 à x1, axe à y */
function routePE73P(c,x0,x1,y,h=70){ c.fillStyle='#495057'; c.fillRect(x0,y-h/2,x1-x0,h); c.fillStyle='#f8f9fa'; c.fillRect(x0,y-h/2,x1-x0,5); c.fillRect(x0,y+h/2-5,x1-x0,5); for(let k=0;k<9;k++) c.fillRect(x0+(x1-x0)*(k+.25)/9,y-3,(x1-x0)/18,6); }
function voiturePE73P(c,x,y,w,co){ c.fillStyle='#212529'; for(const a of [.22,.78]){ c.beginPath(); c.arc(x+w*a,y,w*.1,0,7); c.fill(); } c.fillStyle=co; c.beginPath(); c.roundRect(x,y-w*.3,w,w*.26,w*.08); c.fill(); c.beginPath(); c.moveTo(x+w*.2,y-w*.28); c.lineTo(x+w*.3,y-w*.5); c.lineTo(x+w*.68,y-w*.5); c.lineTo(x+w*.82,y-w*.28); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(x+w*.33,y-w*.45,w*.14,w*.15); c.fillRect(x+w*.51,y-w*.45,w*.14,w*.15); }
/* Un MUR de briques */
function murPE73P(c,x,y,w,h){ c.fillStyle='#d98a5b'; c.fillRect(x,y,w,h); c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.strokeStyle='#f3d3bd'; c.lineWidth=4; c.beginPath(); const b=h/5; for(let j=0;j<5;j++){ c.moveTo(x,y+j*b); c.lineTo(x+w,y+j*b); for(let i=0;i<=w/(b*2.4)+1;i++){ const X=x+(i+(j%2)*.5)*b*2.4; c.moveTo(X,y+j*b); c.lineTo(X,y+(j+1)*b); } } c.stroke(); c.restore(); c.strokeStyle='#8f4f2a'; c.lineWidth=5; c.strokeRect(x,y,w,h); }

FILMS['echelle-sur-le-plan']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.11,'01-en-vrai':11.13,'02-diviser':10.12,'03-largeur':9.625,'04-question':21.43,'04b-reponse':14.88,'05-question':21.56,'05b-reponse':12.435,'06-appris':11.4,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-en-vrai':1.2,'02-diviser':1.2,'03-largeur':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle-sur-le-plan'];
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
  const m0=M('00-accroche'), m1=M('01-en-vrai'), m2=M('02-diviser'), m3=M('03-largeur'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Fanny')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPE73P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE73P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePE73P(c,T,mA('dessiner'),"1. combien de fois la longueur d'un centimètre ?",-60,75,56,CRAIE.jaune,1200); if(T>=mA('fois')) barrePE73P(c,-30,180,150,[0,1,2,3].map(k=>[1,'10 m',{coul:ORPE73P,vu:T>=mA('fois')+k*.2?1:0}]),{h:84,taille:52}); fo([[mA('représente'),'1 cm',BLEU],[mA('représente'),' → '],[mA('représente'),'10 m',ORANGE]],870,180,58);
      lignePE73P(c,T,mA('divise')-.4,'2. je divise',-60,330,60,CRAIE.jaune); fo([[mA('divise'),'40 ÷ 10 = '],[mA('divise'),'4',BLEU]],700,330,76);
      lignePE73P(c,T,mA('réponds'),'3. je réponds en cm',-60,480,60,CRAIE.jaune); if(T>=mA('centimètres')){ c.fillStyle='#74c0fc'; c.fillRect(-30,555,480,24); reglePE73P(c,-30,582,120,4,66); ecrire(c,'4 cm',610,590,72,BLPE73P); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const u=73, x0=-68; if(!rep){ murPE73P(c,-60,40,530,120); if(T>=n2('trente')) cotePE73P(c,-60,470,200,'30 m en vrai',ORPE73P,52,1); fo([[n2('un',2),'1 cm',BLEU],[n2('représente'),'  →  '],[n2('quatre'),'4 m',ORANGE]],205,385,74); et(n2('Quelle'),['quelle longueur',`sur le plan${NBSP}?`],205,575,56,ROSE,{lueur:1}); }
      else { const t7=p2('sept'), td=p2('divisé'); barrePE73P(c,x0,62,u,[...[0,1,2,3,4,5,6].map(k=>[1,'4 m',{coul:ORPE73P,vu:T>=td+k*.12?1:0}]),[.5,'',{coul:'#ffe066',vu:T>=td+.9?1:0}]],{h:70,taille:34}); if(T>=t7) reglePE73P(c,x0,104,u,7.5,64); fo([[p2('Trente'),'30'],[td,' ÷ '],[p2('quatre'),'4'],[t7,' = 7,5 cm',VERT]],205,262,62,{lueur:T>=t7&&T<t7+1.4?1:0}); et(t7+1.5,'7,5 × 4 = 30 ✔',205,390,56,BLEU); et(p2('soustrait'),'✗ A : 30 − 4',205,520,48,ROUGE); et(p2('multiplie'),'✗ C : 30 × 4',205,630,48,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const u=91, x0=-68; if(!rep){ if(T>=n1('route')){ c.fillStyle='#8ccf7e'; c.fillRect(-92,30,592,170); routePE73P(c,-70,476,125); voiturePE73P(c,-30+((T-n1('route'))*28)%400,128,90,'#e03131'); } if(T>=n1('six')) cotePE73P(c,-70,476,238,'600 m en vrai',ORPE73P,50,1); fo([[n1('un'),'1 cm',BLEU],[n1('représente'),'  →  '],[n1('cent'),'100 m',ORANGE]],205,405,66); et(n1('Quelle'),['quelle longueur',`sur la carte${NBSP}?`],205,580,54,ROSE,{lueur:1}); }
      else { const t6=p1('six',2), tc=p1('six',3); if(T<t6) routePE73P(c,-68,478,75); barrePE73P(c,x0,75,u,[0,1,2,3,4,5].map(k=>[1,'100 m',{coul:ORPE73P,vu:T>=t6+k*.12?1:0}]),{h:80,taille:30}); if(T>=tc) reglePE73P(c,x0,122,u,6,68); fo([[p1('six'),'600'],[t6-.2,' ÷ '],[t6-.2,'100'],[tc,' = 6 cm',VERT]],205,295,60,{lueur:T>=tc&&T<p1('divise')-.3?1:0}); et(p1('divise'),'✗ A : 600 ÷ 10',205,450,48,ROUGE); et(p1('soustrait'),T>=p1('immense')?['✗ B : 600 − 100,','une carte immense !']:'✗ B : 600 − 100',205,590,48,ROUGE); }
    } else if(T>=l3){
      const K=m3, tl=K('vingt-cinq'), t2=K('deux'), tc=K('centimètres'), X=650, Y=95, u=104, p=entreE(T,tc,tc+1); terrainPE73P(c,20,95,512,320); cotePE73P(c,20,532,55,'',ORPE73P,48); ecrire(c,'40 m',276,170,50,'#9c4a00'); if(T>=tl){ c.strokeStyle=c.fillStyle=ORPE73P; c.lineWidth=6; c.beginPath(); c.moveTo(-28,105); c.lineTo(-28,405); c.moveTo(-46,95); c.lineTo(-10,95); c.moveTo(-46,415); c.lineTo(-10,415); c.stroke(); for(const [y,d] of [[97,1],[413,-1]]){ c.beginPath(); c.moveTo(-28,y); c.lineTo(-41,y+d*24); c.lineTo(-15,y+d*24); c.fill(); } } et(tl,'25 m',120,255,50,ORANGE);
      papierPE73P(c,590,35,545,455); c.fillStyle='#e7f5ff'; if(p>=1) c.fillRect(X,Y,4*u,2.5*u); c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); const by=Y+2.5*u, h=2.5*u*Math.min(1,p*2); c.moveTo(X,by); c.lineTo(X+4*u,by); if(p>0){ c.moveTo(X,by); c.lineTo(X,by-h); c.moveTo(X+4*u,by); c.lineTo(X+4*u,by-h); } if(p>.5){ c.moveTo(X,Y); c.lineTo(X+4*u*(p-.5)*2,Y); } c.stroke(); reglePE73P(c,X,by+8,u,4,66); if(p>=1) ecrire(c,'2,5 cm',X+100,Y+150,50,'#1864ab'); if(T>=K('voilà')) ecrire(c,'le plan',X+300,Y+60,48,'#1864ab');
      fo([[K('Vingt-cinq',2),'25'],[K('divisé'),' ÷ '],[K('dix'),'10'],[t2,' = 2,5 cm',VERT]],528,600,100,{lueur:T>=t2?1:0});
    } else if(T>=l2){
      const J=m2, tq=J('quatre'), tc=J('quatre',2), u=130; barrePE73P(c,48,85,240,[0,1,2,3].map(k=>[1,T>=J('dix')?'10 m':'',{coul:ORPE73P,vu:T>=J('dix')+k*.35?1:T>=J('quarante')?.45:0}]),{h:96,taille:64}); if(T>=J('quarante')) accoladePE73P(c,48,1008,142,'40 m en vrai',56,ORPE73P); papierPE73P(c,200,265,656,190); if(T>=tc){ const p=entreE(T,tc,tc+1.2); c.strokeStyle='#1c7ed6'; c.lineWidth=12; c.lineCap='butt'; c.beginPath(); c.moveTo(268,334); c.lineTo(268+4*u*p,334); c.stroke(); reglePE73P(c,268,346,u,4,74); ecrire(c,'4 cm',268+2*u,298,42,'#1864ab'); }
      fo([[J('Quarante',2),'40'],[J('divisé'),' ÷ '],[J('dix',2),'10'],[tq,' = 4'],[tc,' cm',BLEU]],528,590,104,{lueur:T>=tq?1:0});
    } else if(T>=l1){
      const J=m1; terrainPE73P(c,-40,40,608,380); if(T>=J('quarante')) cotePE73P(c,-40,568,460,'40 m en vrai',ORPE73P,56,1); if(T>=J('Sur')){ papierPE73P(c,640,50,480,270); ecrire(c,'le plan de Fanny',880,95,42,'#1864ab'); c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.lineCap='butt'; c.setLineDash([16,13]); c.beginPath(); c.moveTo(690,250); c.lineTo(1070,250); c.stroke(); c.setLineDash([]); ecrire(c,T>=J('Quelle')?'? cm':'?',880,195,66,'#c2255c'); } fo([[J('un'),'1 cm',BLEU],[J('représente'),'  →  '],[J('dix'),'10 m',ORANGE]],872,440,66); et(J('Quelle'),`quelle longueur dessiner${NBSP}?`,528,635,62,ROSE,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#cdeafd'; c.fillRect(-120,0,1300,720); c.fillStyle='#7fc46c'; c.beginPath(); c.moveTo(-120,470); c.quadraticCurveTo(300,390,700,450); c.quadraticCurveTo(950,480,1180,420); c.lineTo(1180,720); c.lineTo(-120,720); c.fill(); c.strokeStyle='#5fa84c'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<40;k++){ const a=-90+(k*97)%1250, b=520+(k*61)%185; c.beginPath(); c.moveTo(a-6,b-12); c.lineTo(a,b); c.lineTo(a+7,b-12); c.stroke(); }
      [['#e03131',640,610],['#ffd43b',790,545],['#1c7ed6',935,640],['#f06595',1075,555]].forEach(([co,x,y],k)=>{ if(T<m0('plante')-.3+k*.25) return; c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f10'; c.lineWidth=3; c.beginPath(); c.moveTo(x-9,y-120); c.lineTo(x+9,y-120); c.lineTo(x+9,y-16); c.lineTo(x,y); c.lineTo(x-9,y-16); c.closePath(); c.fill(); c.stroke(); c.fillStyle=co; c.beginPath(); c.roundRect(x-12,y-150,24,44,5); c.fill(); c.stroke(); });
      viseePE73P(c,430,712,1.18); persoPE73P(c,215,712,1.0,{peau:'#f1c27d',cheveux:'#8a4b1f',coupe:'chignon',haut:'#1c7ed6',bas:'#343a40',bottes:1,gilet:'#ffd43b',bandes:'#f8f9fa',mains:[[-74,-245],[152,-338+4*Math.sin(T*2.5)]]});
      et(m0('Fanny'),'Fanny',30,62,58,BLEU); et(m0('géomètre'),'géomètre',320,62,54,VERT); et(m0('mesure'),'mesurer',420,170,44,ORANGE); et(m0('repères'),'les repères',680,170,44,ROSE); et(m0('plans'),'les plans',955,170,44,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Une route : 600${NBSP}m.`,[n1('Une'),n1('route'),n1('route'),n1('six')]),phraseE(`1 cm → 100${NBSP}m`,[n1('un'),n1('un'),n1('représente'),n1('cent')]),phraseE(`Sur la carte${NBSP}?`,[n1('sur',2),n1('la',2),n1('carte',2)])],['60 cm','500 cm','6 cm'],[phraseE('600 ÷ 100 = 6',[p1('six',2),p1('six',2),p1('six',2),p1('six',3),p1('six',3)])]),
    question('05-question','05b-reponse','B',[phraseE('Un mur : 30 m.',[n2('Un'),n2('mur'),n2('mur'),n2('trente'),n2('trente')]),phraseE('1 cm → 4 m',[n2('un',2),n2('un',2),n2('représente'),n2('quatre'),n2('mètres',2)]),phraseE(`Sur le plan${NBSP}?`,[n2('sur',2),n2('le',2),n2('plan',2)])],['26 cm','7,5 cm','120 cm'],[phraseE('30 ÷ 4 = 7,5',[p2('Trente'),p2('divisé'),p2('quatre'),p2('sept'),p2('sept')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-largeur')-.3,'40 m en vrai&nbsp;:<br>et sur le plan&nbsp;?');
  return { clips,FIN,titre:"Les terrains de la géomètre",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
