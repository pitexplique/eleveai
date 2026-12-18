/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 71 : « Le plan de la cheffe de chantier », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-paysage.json.
   Soraya : 1 cm → 2 m ; le mur de 3 cm mesure 6 m. Règles : zéro au bord de l'objet, centimètres égaux. Bleu = sur le plan, orange = en vrai.
   Q1 : couloir de 5 cm : A 10 m, B 7 m, C 10 cm → A. Q2 : 1 cm → 5 m, la phrase vraie → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE71P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE71P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE71P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE71P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE71P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE71P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE71P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePE71P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=textePE71P(c,txt,0,0,taille,'','',false); textePE71P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePE71P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePE71P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePE71P(c,txt,0,0,1,'','',false)), l=textePE71P(c,txt,0,0,t,'','',false); textePE71P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE71P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE71P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function reglePE71P(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE71P(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
/* La FAÇADE d'une maison, w de large, (x, yBas) = le milieu du bas ; plan = dessinée au trait bleu ; su = ce qui est surligné */
function facadePE71P(c,x,yBas,w,plan=0,su=''){ const h=w*.55, L=Math.max(3,w*.012), b=(co,f,k,n=0)=>{ c.fillStyle=plan?'#fff':f; c.strokeStyle=su===k?'#e64980':plan?'#1864ab':co; c.lineWidth=su===k?L*2.6:L; c.fill(); c.stroke(); }; c.lineJoin='round';
  c.beginPath(); c.rect(x-w/2,yBas-h,w,h); b('#8a5a2b','#fbe3b5','murs'); c.beginPath(); c.moveTo(x-w*.55,yBas-h); c.lineTo(x,yBas-h-w*.3); c.lineTo(x+w*.55,yBas-h); c.closePath(); b('#7a1f12','#d9480f','toit');
  c.beginPath(); c.rect(x-w*.085,yBas-w*.34,w*.17,w*.34); b('#3b2314','#8a5a2b','portes'); c.fillStyle=plan?'#1864ab':'#ffd43b'; c.beginPath(); c.arc(x+w*.052,yBas-w*.16,Math.max(2,w*.012),0,7); c.fill();
  for(const d of [-1,1]){ const X=x+d*w*.3, Y=yBas-w*.29; c.beginPath(); c.rect(X-w*.1,Y-w*.09,w*.2,w*.18); b('#495057','#a5d8ff','fenetres'); c.lineWidth=L*.8; c.beginPath(); c.moveTo(X,Y-w*.09); c.lineTo(X,Y+w*.09); c.moveTo(X-w*.1,Y); c.lineTo(X+w*.1,Y); c.stroke(); } }
/* Une grande FLÈCHE pleine de (x0, y) à (x1, y) */
function flechePE71P(c,x0,x1,y,coul='#ffe066',e=12){ const d=Math.sign(x1-x0); c.strokeStyle=c.fillStyle=coul; c.lineWidth=e; c.lineCap='butt'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1-d*e*2,y); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1-d*e*2.6,y-e*1.7); c.lineTo(x1-d*e*2.6,y+e*1.7); c.fill(); }
const BLPE71P='#a5d8ff', ORPE71P='#ffc078';
/* La maison EN CONSTRUCTION, (x, yBas) = le milieu du bas, avec son échafaudage */
function chantierPE71P(c,x,yBas,w){ const h=w*.5; c.fillStyle='#d98a5b'; c.strokeStyle='#8f4f2a'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-h); c.lineTo(x-w*.12,yBas-h); c.lineTo(x-w*.12,yBas-h*.8); c.lineTo(x+w*.2,yBas-h*.8); c.lineTo(x+w*.2,yBas-h*.62); c.lineTo(x+w/2,yBas-h*.62); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle='#f0c8ac'; c.beginPath(); for(let j=1;j<10;j++){ const y=yBas-j*h/9; c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); for(let i=0;i<12;i++){ const X=x-w/2+(i+(j%2)*.5)*w/11; c.moveTo(X,y); c.lineTo(X,y+h/9); } } c.stroke(); c.restore(); c.fillStyle='#495057'; c.fillRect(x-w*.36,yBas-h*.7,w*.16,h*.3); c.fillRect(x+w*.02,yBas-h*.55,w*.14,h*.55);
  c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); for(const a of [.24,.42,.6]){ c.moveTo(x+w*a,yBas); c.lineTo(x+w*a,yBas-h*1.15); } c.stroke(); c.strokeStyle='#b97a45'; c.lineWidth=12; c.beginPath(); for(const b of [.4,.8]){ c.moveTo(x+w*.2,yBas-h*b); c.lineTo(x+w*.64,yBas-h*b); } c.stroke(); }
/* Le couloir du plan (vu de dessus), de x à x + n × u, y = le haut du couloir */
function couloirPE71P(c,x,y,u,n,haut){ c.fillStyle='#fff3bf'; c.fillRect(x,y,n*u,66); c.strokeStyle='#1864ab'; c.lineWidth=8; c.lineCap='butt'; c.beginPath(); c.moveTo(x,y-haut); c.lineTo(x+n*u,y-haut); c.moveTo(x,y-haut-4); c.lineTo(x,y+70); c.moveTo(x+n*u,y-haut-4); c.lineTo(x+n*u,y+70); c.moveTo(x,y+66); c.lineTo(x+n*u,y+66); const p=n*u/3; for(const k of [1,2]){ c.moveTo(x+k*p,y-haut); c.lineTo(x+k*p,y); } for(const k of [0,1,2]){ c.moveTo(x+k*p,y); c.lineTo(x+k*p+p*.36,y); c.moveTo(x+k*p+p*.68,y); c.lineTo(x+(k+1)*p,y); } c.stroke(); c.lineWidth=3; if(haut>60) for(const k of [0,1,2]){ const a=x+k*p+p*.36; c.beginPath(); c.moveTo(a,y); c.lineTo(a,y-p*.32); c.quadraticCurveTo(a+p*.28,y-p*.3,a+p*.32,y); c.stroke(); } ecrire(c,'le couloir',x+n*u/2,y+34,44,'#1864ab'); }
/* Un IMMEUBLE, (x, yBas), w de large ; plan = au trait bleu */
function immeublePE71P(c,x,yBas,w,h,plan){ c.lineJoin='round'; c.fillStyle=plan?'#fff':'#b197fc'; c.strokeStyle=plan?'#1864ab':'#4c3a8a'; c.lineWidth=plan?4:5; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); const n=5; c.fillStyle=plan?'#fff':'#fff3bf'; c.lineWidth=plan?2.5:3; for(let j=0;j<n;j++) for(let i=0;i<3;i++){ if(j===0&&i===1) continue; c.beginPath(); c.rect(x-w*.38+i*w*.28,yBas-h*(j+.82)/n,w*.2,h*.11); c.fill(); c.stroke(); } c.beginPath(); c.rect(x-w*.1,yBas-h*.15,w*.2,h*.15); c.fill(); c.stroke(); }

FILMS['echelle']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.02,'01-echelle':12.155,'02-mur':12.505,'03-pareil':9.005,'04-question':19.75,'04b-reponse':14.635,'05-question':23.105,'05b-reponse':11.16,'06-appris':12.425,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-echelle':1.2,'02-mur':1.2,'03-pareil':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-echelle'), m2=M('02-mur'), m3=M('03-pareil'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Soraya')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPE71P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE71P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const tu=mA("l'unité",1); if(T>=mA('plan')){ papierPE71P(c,735,40,150,165); facadePE71P(c,810,170,96,1); } if(T>=mA('réalité')){ facadePE71P(c,1030,205,200); }
      lignePE71P(c,T,mA('plan'),'un plan : en plus petit',-60,125,58,'#f8f9fa'); lignePE71P(c,T,mA("L'échelle"),'1. 1 cm du plan → une longueur en vrai',-60,300,58,CRAIE.jaune,1200);
      lignePE71P(c,T,mA('Tout'),'2. tout est rapetissé pareil',-60,425,58,CRAIE.jaune); lignePE71P(c,T,mA('attention'),"3. attention à l'unité !",-60,550,58,CRAIE.jaune); if(T>=mA('attention')){ ecrire(c,'cm',760,550,68,BLPE71P); ecrire(c,'ou',860,550,46,'#f8f9fa'); ecrire(c,'m ?',970,550,68,ORPE71P); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ papierPE71P(c,-60,25,530,330); immeublePE71P(c,90,315,150,265,1); if(T>=n2("l'échelle")){ c.strokeStyle='#1c7ed6'; c.lineWidth=7; c.beginPath(); c.moveTo(285,250); c.lineTo(375,250); c.moveTo(285,235); c.lineTo(285,265); c.moveTo(375,235); c.lineTo(375,265); c.stroke(); } if(T>=n2('centimètre')) ecrire(c,'1 cm',330,200,48,BLEU); fo([[n2('un',2),'1 cm',BLEU],[n2('représente'),'  →  '],[n2('cinq'),'5 m',ORANGE]],205,450,78); et(n2('Quelle'),['quelle phrase',`est vraie${NBSP}?`],205,612,52,ROSE,{lueur:1}); }
      else { const t1=p2('Petit'), t2=p2('grand'); if(T>=t1){ papierPE71P(c,-65,55,170,245); immeublePE71P(c,20,275,90,160,1); } if(T>=t2){ flechePE71P(c,125,235,190); immeublePE71P(c,375,300,155,276,0); } et(t1,`plan${NBSP}: 1 cm`,38,375,40,BLEU); et(t2,`en vrai${NBSP}: 5 m`,358,375,40,ORANGE); et(p2('taille'),["✗ A : l'échelle","ne dit pas ça"],205,505,44,ROUGE); et(p2("l'envers"),"✗ C : à l'envers !",205,640,48,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const u=104, x0=-55; if(!rep){ papierPE71P(c,-92,14,594,332); couloirPE71P(c,x0,165,u,5,120); if(T>=n1('mesure')) reglePE71P(c,x0,240,u,5,66); fo([[n1('un'),'1 cm',BLEU],[n1('représente'),'  →  '],[n1('deux'),'2 m',ORANGE]],205,415,66); et(n1('cinq'),`le couloir${NBSP}: 5 cm`,205,525,50,BLEU); et(n1('Et'),`et en vrai${NBSP}?`,205,637,54,ROSE,{lueur:1}); }
      else { const tf=p1('fois'), t10=p1('dix'); papierPE71P(c,-92,14,594,190); couloirPE71P(c,x0,48,u,5,10); reglePE71P(c,x0,124,u,5,66); barrePE71P(c,x0,255,u,[0,1,2,3,4].map(k=>[1,'2 m',{coul:ORPE71P,vu:T>=p1('cinq',2)+k*.25?1:0}]),{h:70,taille:46}); fo([[p1('cinq',2),'5'],[tf,' × '],[p1('deux'),'2'],[t10,' = 10 m',VERT]],205,388,74,{lueur:T>=t10&&T<p1('ajoute')-.3?1:0}); et(p1('ajoute'),'✗ B : 5 + 2',205,520,48,ROUGE); et(p1("d'unité"),'✗ C : des m, pas des cm !',205,630,46,ROUGE,{maxW:560}); }
    } else if(T>=l3){
      const K=m3, su=T>=K('fenêtres')?'fenetres':T>=K('portes')?'portes':T>=K('murs')?'murs':''; papierPE71P(c,-50,60,420,400); facadePE71P(c,160,385,270,1,T<K('ressemble')?su:''); facadePE71P(c,785,545,560,0,T<K('ressemble')?su:''); ecrire(c,'sur le plan',160,505,50,BLPE71P); ecrire(c,'en vrai',1010,60,54,ORPE71P); et(K('murs'),'les murs',60,630,52,ROSE); et(K('portes'),'les portes',390,630,52,ROSE); et(K('fenêtres'),'les fenêtres',770,630,52,ROSE);
    } else if(T>=l2){
      const J=m2, u=150, x0=30, A2=[J('Un'),J('Deux'),J('Trois',2)], V2=[J('deux'),J('quatre'),J('six')]; papierPE71P(c,-30,18,570,496); facadePE71P(c,x0+1.5*u,428,3*u,1,T>=J('mur')&&T<A2[0]?'murs':''); if(T>=J('mesure')) reglePE71P(c,x0,436,u,3,68); et(J('trois'),`le mur${NBSP}: 3 cm`,850,85,56,BLEU); barrePE71P(c,x0,566,u,[0,1,2].map(k=>[1,'2 m',{coul:ORPE71P,vu:T>=V2[k]?1:0}]),{h:76,taille:56}); [['1 cm','2 m'],['2 cm','4 m'],['3 cm','6 m']].forEach(([a,b],k)=>fo([[A2[k],a,BLEU],[A2[k],'  →  '],[V2[k],b,ORANGE]],850,235+k*150,k===2?80:72,{lueur:k===2&&T>=V2[2]?1:0})); if(T>=V2[2]) ecrire(c,'6 m en vrai',x0+1.5*u,652,56,ORPE71P);
    } else if(T>=l1){
      const J=m1, tp=J('dessinée'); if(T<tp){ papierPE71P(c,815,210,200,270); ecrire(c,'la feuille',915,540,50,BLPE71P); facadePE71P(c,320,560,600,0); et(J('pas'),'✗ trop grande !',870,110,56,ROUGE); } else { facadePE71P(c,185,400,420,0); ecrire(c,'en vrai',185,458,50,ORPE71P); papierPE71P(c,610,30,470,370); facadePE71P(c,845,290,240,1); ecrire(c,'sur le plan',845,458,50,BLPE71P); if(T>=J("L'échelle")){ c.strokeStyle='#1c7ed6'; c.lineWidth=7; c.lineCap='butt'; c.beginPath(); c.moveTo(725,345); c.lineTo(805,345); c.moveTo(725,331); c.lineTo(725,359); c.moveTo(805,331); c.lineTo(805,359); c.stroke(); ecrire(c,'1 cm',875,347,44,BLEU); } }
      fo([[J('un'),'1 cm',BLEU],[J('représente'),'  →  '],[J('deux'),'2 m',ORANGE]],528,600,112,{lueur:T>=J('deux')?1:0});
    } else { /* l'accroche */
      c.fillStyle='#cdeafd'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; for(const [x,y] of [[470,310],[515,295],[560,314]]){ c.beginPath(); c.arc(x,y,28,0,7); c.fill(); } c.fillStyle='#d8b27a'; c.fillRect(-120,590,1300,130); chantierPE71P(c,800,615,480);
      const o=lisse(entreE(T,m0('Soraya'),m0('Soraya')+1)), d=45+80*o, px=215, py=712; persoPE71P(c,px,py,.99,{peau:'#c68642',cheveux:'#1a1008',coupe:'queue',coiffe:'casque',gilet:1,haut:'#1c7ed6',bas:'#343a40',mains:[[-d,-262],[d,-262]]}); papierPE71P(c,px-d*.99,py-268,2*d*.99,150); if(o>.9) facadePE71P(c,px,py-138,112,1); c.fillStyle='#c68642'; for(const s of [-1,1]){ c.beginPath(); c.arc(px+s*d*.99,py-255,15,0,7); c.fill(); }
      et(m0('Soraya'),'Soraya',35,62,58,BLEU); et(m0('cheffe'),'cheffe de chantier',445,62,52,VERT); et(m0('plans'),'les plans',440,170,42,ORANGE); et(m0('équipes'),'les équipes',710,170,42,ROSE); et(m0('sécurité'),'la sécurité',980,170,42,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('1 cm → 2 m',[n1('un'),n1('un'),n1('représente'),n1('deux'),n1('mètres')]),phraseE('Un couloir : 5 cm.',[n1('Un',2),n1('couloir'),n1('couloir'),n1('cinq'),n1('cinq')]),phraseE(`Et en vrai${NBSP}?`,[n1('Et'),n1('en'),n1('vrai')])],['10\u00a0m','7\u00a0m','10\u00a0cm'],[phraseE('5 × 2 = 10',[p1('cinq',2),p1('fois'),p1('deux'),p1('dix'),p1('dix')])]),
    question('05-question','05b-reponse','B',[phraseE('1 cm → 5 m',[n2('un',2),n2('un',2),n2('représente'),n2('cinq'),n2('mètres')]),phraseE('Quelle phrase',[n2('Quelle'),n2('phrase')]),phraseE(`est vraie${NBSP}?`,[n2('est'),n2('vraie')])],['<span class="deux">le plan<br>mesure 5 m</span>','<span class="deux">1 cm sur le plan,<br>5 m en vrai</span>','<span class="deux">1 cm en vrai,<br>5 m sur le plan</span>'],[phraseE('plan : 1 cm, vrai : 5 m',[p2('plan'),p2('plan'),p2('plan'),p2('plan'),p2('vrai'),p2('vrai'),p2('vrai'),p2('vrai')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-pareil')-.3,'1 cm sur le plan&nbsp;:<br>et en vrai&nbsp;?');
  return { clips,FIN,titre:"Le plan de la cheffe de chantier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
