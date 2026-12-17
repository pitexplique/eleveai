/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 72 : « Les visites de l'agent immobilier », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-en-vrai-paysage.json.
   Mehdi : jardin de 7 cm, 1 cm → 3 m : 7 × 3 = 21 m. Règles : zéro au bord de l'objet, centimètres égaux. Bleu = sur le plan, orange = en vrai.
   Q1 : 4 cm, 1 cm → 200 m : A 204, B 800, C 50 → B. Q2 : 3,5 cm, 1 cm → 2 m : A 7, B 5,5, C 6 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE72P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE72P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE72P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE72P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE72P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE72P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE72P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePE72P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=textePE72P(c,txt,0,0,taille,'','',false); textePE72P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePE72P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePE72P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePE72P(c,txt,0,0,1,'','',false)), l=textePE72P(c,txt,0,0,t,'','',false); textePE72P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE72P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE72P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function reglePE72P(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE72P(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
/* La FAÇADE d'une maison, w de large, (x, yBas) = le milieu du bas ; plan = dessinée au trait bleu ; su = ce qui est surligné */
function facadePE72P(c,x,yBas,w,plan=0,su=''){ const h=w*.55, L=Math.max(3,w*.012), b=(co,f,k,n=0)=>{ c.fillStyle=plan?'#fff':f; c.strokeStyle=su===k?'#e64980':plan?'#1864ab':co; c.lineWidth=su===k?L*2.6:L; c.fill(); c.stroke(); }; c.lineJoin='round';
  c.beginPath(); c.rect(x-w/2,yBas-h,w,h); b('#8a5a2b','#fbe3b5','murs'); c.beginPath(); c.moveTo(x-w*.55,yBas-h); c.lineTo(x,yBas-h-w*.3); c.lineTo(x+w*.55,yBas-h); c.closePath(); b('#7a1f12','#d9480f','toit');
  c.beginPath(); c.rect(x-w*.085,yBas-w*.34,w*.17,w*.34); b('#3b2314','#8a5a2b','portes'); c.fillStyle=plan?'#1864ab':'#ffd43b'; c.beginPath(); c.arc(x+w*.052,yBas-w*.16,Math.max(2,w*.012),0,7); c.fill();
  for(const d of [-1,1]){ const X=x+d*w*.3, Y=yBas-w*.29; c.beginPath(); c.rect(X-w*.1,Y-w*.09,w*.2,w*.18); b('#495057','#a5d8ff','fenetres'); c.lineWidth=L*.8; c.beginPath(); c.moveTo(X,Y-w*.09); c.lineTo(X,Y+w*.09); c.moveTo(X-w*.1,Y); c.lineTo(X+w*.1,Y); c.stroke(); } }
const BLPE72P='#a5d8ff', ORPE72P='#ffc078';
/* Le JARDIN vu de dessus : le coin haut gauche, w × h */
function jardinPE72P(c,x,y,w,h){ c.fillStyle='#a9dc8f'; c.strokeStyle='#2b6b2f'; c.lineWidth=6; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.ellipse(x+w*.72,y+h*.52,w*.11,h*.28,0,0,7); c.fill(); c.stroke(); for(const [a,b,r] of [[.07,.28,.15],[.16,.74,.17],[.3,.3,.14],[.91,.26,.14],[.9,.76,.16]]){ c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x+w*a,y+h*b,h*r,0,7); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.arc(x+w*a-h*.04,y+h*b-h*.04,h*r*.5,0,7); c.fill(); } c.fillStyle='#c58a4a'; c.strokeStyle='#7a4f1f'; c.beginPath(); c.rect(x+w*.4,y+h*.56,w*.12,h*.26); c.fill(); c.stroke(); }
function ecolePE72P(c,x,yBas,w){ const h=w*.5; c.fillStyle='#ffe8cc'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.rect(x-w/2-6,yBas-h-16,w+12,18); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; for(const k of [-.36,.2]){ c.beginPath(); c.rect(x+k*w,yBas-h*.8,w*.17,h*.4); c.fill(); c.stroke(); } c.fillStyle='#6b4423'; c.beginPath(); c.rect(x-w*.08,yBas-h*.6,w*.16,h*.6); c.fill(); c.stroke(); }
/* La CARTE du quartier : la maison en x0, l'école en x0 + d, sur la route à y */
function cartePE72P(c,x0,d,y,bas){ papierPE72P(c,-92,14,594,bas-14,'#e6f5d8'); c.lineCap='butt'; c.strokeStyle='#fff'; c.lineWidth=26; c.beginPath(); c.moveTo(-90,y); c.lineTo(500,y); c.moveTo(130,16); c.lineTo(130,y); c.moveTo(330,y-100); c.lineTo(330,16); c.stroke(); c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+d,y); c.stroke(); c.fillStyle='#1c7ed6'; for(const X of [x0,x0+d]){ c.beginPath(); c.arc(X,y,11,0,7); c.fill(); } c.fillStyle='#74c69d'; for(const [a,b] of [[60,60],[200,50],[240,100],[400,45]]){ c.beginPath(); c.arc(a,b,17,0,7); c.fill(); } facadePE72P(c,x0+12,y-16,76); ecolePE72P(c,x0+d-12,y-16,96); }
/* Le SALON du plan, de x à x + n × u */
function salonPE72P(c,x,y,u,n,h){ c.fillStyle='#fff3bf'; c.strokeStyle='#1864ab'; c.lineWidth=8; c.beginPath(); c.rect(x,y,n*u,h); c.fill(); c.stroke(); c.lineWidth=3.5; c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+26,y+h-48,150,36,8); c.rect(x+n*u-120,y+18,86,52); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+76,y+h-48); c.lineTo(x+76,y+h-12); c.moveTo(x+126,y+h-48); c.lineTo(x+126,y+h-12); c.stroke(); ecrire(c,'le salon',x+n*u*.36,y+h*.36,48,'#1864ab'); }
function clesPE72P(c,x,y,s,a){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.arc(0,16,20,0,7); c.stroke(); for(const [r,co] of [[-.45,'#ffd43b'],[0,'#ced4da'],[.45,'#e8a33d']]){ c.save(); c.translate(0,34); c.rotate(r); c.strokeStyle=co; c.lineWidth=8; c.beginPath(); c.arc(0,12,10,0,7); c.moveTo(0,22); c.lineTo(0,62); c.moveTo(0,48); c.lineTo(13,48); c.moveTo(0,60); c.lineTo(13,60); c.stroke(); c.restore(); } c.restore(); }

FILMS['echelle-en-vrai']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.5,'01-mesurer':12.47,'02-multiplier':9.1,'03-unite':8.425,'04-question':22.195,'04b-reponse':13.605,'05-question':21.04,'05b-reponse':14.595,'06-appris':11.015,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-mesurer':1.2,'02-multiplier':1.2,'03-unite':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle-en-vrai'];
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
  const m0=M('00-accroche'), m1=M('01-mesurer'), m2=M('02-multiplier'), m3=M('03-unite'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Mehdi')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPE72P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE72P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePE72P(c,T,mA('mesure'),'1. je mesure sur le plan',-60,75,60,CRAIE.jaune); if(T>=mA('plan')){ c.fillStyle='#74c0fc'; c.fillRect(-30,133,420,22); reglePE72P(c,-30,158,140,3,62); ecrire(c,'3 cm',530,150,62,BLPE72P); }
      lignePE72P(c,T,mA('multiplie'),'2. je multiplie par ce que représente 1 cm',-60,312,58,CRAIE.jaune,1205); fo([[mA('représente'),'3'],[mA('représente'),' × '],[mA('centimètre'),'2 m',ORANGE],[mA('centimètre'),' = 6 m',ORANGE]],380,422,70); if(T>=mA('représente')) fo([[mA('représente'),'1 cm',BLEU],[mA('représente'),' → '],[mA('représente'),'2 m',ORANGE]],905,422,56);
      lignePE72P(c,T,mA('réponds'),'3. je réponds avec la bonne unité',-60,565,60,CRAIE.jaune); if(T>=mA('unité')){ ecrire(c,'cm ou m ?',560,655,60,'#f8f9fa'); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const u=140, x0=-40; if(!rep){ papierPE72P(c,-92,14,594,276); salonPE72P(c,x0,40,u,3.5,150); if(T>=n2('mesure')) reglePE72P(c,x0,199,u,3.5,70); fo([[n2('un'),'1 cm',BLEU],[n2('représente'),'  →  '],[n2('deux'),'2 m',ORANGE]],205,370,66); et(n2('trois'),`le salon${NBSP}: 3,5 cm`,205,490,52,BLEU); et(n2('Et'),`et en vrai${NBSP}?`,205,618,56,ROSE,{lueur:1}); }
      else { const t3=p2('Trois'), t6=p2('six'), td=p2('demi-centimètre'), t1=p2('un',2), t7=p2('sept'); reglePE72P(c,x0,26,u,3.5,70); barrePE72P(c,x0,145,u,[[1,'2 m',{coul:ORPE72P,vu:T>=t3?1:0}],[1,'2 m',{coul:ORPE72P,vu:T>=t3+.25?1:0}],[1,'2 m',{coul:ORPE72P,vu:T>=t3+.5?1:0}],[.5,'1 m',{coul:'#ffe066',vu:T>=t1?1:0}]],{h:72,taille:44}); fo([[t3,'3 cm',BLEU],[t6,' → '],[t6,'6 m',ORANGE]],42,252,38); fo([[td,'0,5 cm',BLEU],[t1,' → '],[t1,'1 m',ORANGE]],343,252,36); fo([[t7-.7,'3,5 × 2'],[t7,' = 7 m',VERT]],205,385,74,{lueur:T>=t7&&T<p2('ajoute')-.3?1:0}); et(p2('ajoute'),'✗ B : 3,5 + 2',205,525,48,ROUGE); et(p2('oublie'),'✗ C : le demi-cm oublié',205,635,46,ROUGE,{maxW:560}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const u=110, x0=-15; if(!rep){ cartePE72P(c,x0,4*u,190,310); if(T>=n1('quatre')) reglePE72P(c,x0,212,u,4,68); fo([[n1('un'),'1 cm',BLEU],[n1('représente'),'  →  '],[n1('deux'),'200 m',ORANGE]],205,388,60); et(n1('quatre'),"maison → école : 4 cm",205,500,48,BLEU,{maxW:565}); et(n1('Quelle'),`quelle distance en vrai${NBSP}?`,205,624,48,ROSE,{lueur:1,maxW:505}); }
      else { const t4=p1('Quatre'), t8=p1('huit'); cartePE72P(c,x0,4*u,165,212); barrePE72P(c,x0,270,u,[0,1,2,3].map(k=>[1,'200 m',{coul:ORPE72P,vu:T>=t4+k*.2?1:0}]),{h:70,taille:38}); fo([[t4,'4'],[p1('fois'),' × '],[p1('deux'),'200'],[t8,' = 800 m',VERT]],205,400,62,{lueur:T>=t8&&T<p1('ajoute')-.3?1:0}); et(p1('ajoute'),'✗ A : 200 + 4',205,530,48,ROUGE); et(p1('divise'),T>=p1('cinquante')?'✗ C : 200 ÷ 4 = 50':'✗ C : 200 ÷ 4',205,640,48,ROUGE); }
    } else if(T>=l3){
      const K=m3, tS=K('Sur'), tV=K('En'), col=(x,coul,t,a,b,tb)=>{ if(T<t) return; c.fillStyle='rgba(255,255,255,.08)'; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x,150,540,530,20); c.fill(); c.stroke(); ecrire(c,a,x+270,205,64,coul); if(T>=tb){ ecrire(c,b,x+270,600,52,coul); } }; et(K('Attention'),`attention à l'unité${NBSP}!`,528,70,62,ROSE);
      col(-50,BLPE72P,tS,'sur le plan','en centimètres (cm)',K('centimètres')); col(560,ORPE72P,tV,'en vrai','en mètres (m)',K('mètres')); if(T>=tS){ papierPE72P(c,10,260,420,255); jardinPE72P(c,45,290,350,120); reglePE72P(c,45,416,50,7,56); } if(T>=tV) { c.fillStyle='#8ccf7e'; c.fillRect(580,430,500,85); facadePE72P(c,960,485,200); persoPE72P(c,690,505,.42,{peau:'#e0ac69',haut:'#495057',bas:'#343a40'}); c.fillStyle='#8a5a2b'; c.fillRect(800,400,14,90); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(807,375,44,0,7); c.fill(); }
    } else if(T>=l2){
      const J=m2, t7=J('Sept'), u=154, x0=-11; papierPE72P(c,-60,20,1180,290); jardinPE72P(c,x0,40,7*u,180); reglePE72P(c,x0,228,u,7,72); barrePE72P(c,x0,370,u,[0,1,2,3,4,5,6].map(k=>[1,'3 m',{coul:ORPE72P,vu:T>=(k?t7-.9+k*.2:J('trois'))?1:0}]),{h:84,taille:56});
      fo([[J('Chaque'),'1 cm',BLEU],[J('représente'),'  →  '],[J('trois'),'3 m',ORANGE]],185,530,64); fo([[t7,'7'],[J('fois'),' × '],[J('trois',2),'3'],[J('vingt'),' = 21 m',VERT]],775,520,84,{lueur:T>=J('vingt')?1:0}); et(J('jardin'),T>=J('vingt',2)?'le jardin mesure 21 m':'le jardin mesure…',528,655,52,VERT);
    } else if(T>=l1){
      const J=m1, u=154, x0=-11; papierPE72P(c,-60,20,1180,T>=J('mesure')?330:260); jardinPE72P(c,x0,45,7*u,205); if(T>=J('mesure')) reglePE72P(c,x0,260,u,7,76); et(J('longueur'),['longueur du jardin',`en vrai${NBSP}?`],205,480,52,ROSE); fo([[J('un',2),'1 cm',BLEU],[J('représente'),'  →  '],[J('trois'),'3 m',ORANGE]],825,450,84); et(J('sept'),`sur le plan${NBSP}: 7 cm`,825,620,60,BLEU,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#cdeafd'; c.fillRect(-120,0,1300,720); c.fillStyle='#8ccf7e'; c.fillRect(-120,600,1300,120); facadePE72P(c,760,640,470); { const X=1025; c.fillStyle='#8a5a2b'; c.fillRect(X-7,520,14,150); }
      c.fillStyle='#c92a2a'; c.strokeStyle='#7a1010'; c.lineWidth=4; c.beginPath(); c.roundRect(935,455,180,78,8); c.fill(); c.stroke(); ecrire(c,'À VENDRE',1025,495,33,'#fff');
      const b=Math.sin(T*3), m=[132,-286+6*b]; persoPE72P(c,470,712,.8,{peau:'#8d5524',cheveux:'#1a1008',coupe:'long',haut:'#e8590c',bas:'#343a40'}); persoPE72P(c,610,712,.82,{peau:'#f1c27d',cheveux:'#8a4b1f',haut:'#2f9e44',bas:'#495057'});
      persoPE72P(c,195,712,1.0,{peau:'#c68642',cheveux:'#1a1008',haut:'#1c3f7a',bas:'#212529',mains:[[-78,-245],m]}); c.fillStyle='#fff'; c.beginPath(); c.moveTo(176,328); c.lineTo(214,328); c.lineTo(195,420); c.fill(); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(189,334); c.lineTo(201,334); c.lineTo(205,395); c.lineTo(195,410); c.lineTo(185,395); c.fill(); clesPE72P(c,195+m[0],712+m[1]+4,.95,.12*b); c.fillStyle='#c68642'; c.beginPath(); c.arc(195+m[0],712+m[1],16,0,7); c.fill();
      et(m0('Mehdi'),'Mehdi',28,62,58,BLEU); et(m0('agent'),'agent immobilier',415,62,52,VERT); et(m0('maisons'),'les maisons',370,170,40,ORANGE); et(m0('photos'),'les photos',660,170,40,ROSE); et(m0('logement'),'un logement',945,170,40,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`1 cm → 200${NBSP}m`,[n1('un'),n1('un'),n1('représente'),n1('deux')]),phraseE("L'école est à 4 cm",[n1("L'école"),n1('est'),n1('quatre'),n1('quatre'),n1('centimètres')]),phraseE(`de la maison. En vrai${NBSP}?`,[n1('de'),n1('la',2),n1('maison'),n1('en'),n1('vrai')])],['204\u00a0m','800\u00a0m','50\u00a0m'],[phraseE('4 × 200 = 800',[p1('Quatre'),p1('fois'),p1('deux'),p1('huit'),p1('huit')])]),
    question('05-question','05b-reponse','A',[phraseE('1 cm → 2 m',[n2('un'),n2('un'),n2('représente'),n2('deux'),n2('mètres')]),phraseE('Le salon : 3,5 cm.',[n2('Le',2),n2('salon'),n2('salon'),n2('trois'),n2('centimètres')]),phraseE(`Et en vrai${NBSP}?`,[n2('Et'),n2('en'),n2('vrai')])],['7\u00a0m','5,5\u00a0m','6\u00a0m'],[phraseE('3,5 × 2 = 7',[p2('tout'),p2('tout'),p2('tout'),p2('sept'),p2('sept')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-unite')-.3,'7 cm sur le plan&nbsp;:<br>et en vrai&nbsp;?');
  return { clips,FIN,titre:"Les visites de l'agent immobilier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
