/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 59 : « Les rayons du magasinier », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-completer-egalite-paysage.json.
   Noé : 45 + ? = 70 → 70 − 45 = 25 ; 36 + 14 = 20 + ? → 50 = 20 + 30.
   Q1 : 6 × ? = 84 : A 78 (84 − 6), B 504 (84 × 6), C 14 → C. Q2 : 52 + 18 = 40 + ? : A 70, B 30, C 110 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL59P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL59P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL59P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL59P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL59P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL59P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL59P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAL59P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAL59P(c,txt,0,0,taille,'','',false); texteAL59P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barreAL59P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) texteAL59P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/texteAL59P(c,txt,0,0,1,'','',false)), l=texteAL59P(c,txt,0,0,t,'','',false); texteAL59P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL59P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL59P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un petit CARTON, (x, y) = coin haut gauche, place w × h */
function cartonAL59P(c,x,y,w,h,co='#d9a566'){ const m=Math.max(2,w*.07); c.fillStyle=co; c.strokeStyle='#7a4f1f'; c.lineWidth=Math.max(2,w*.05); c.beginPath(); c.rect(x+m,y+h*.16,w-2*m,h*.84-2); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x+w*.42,y+h*.16+1,w*.16,h*.3); }
/* Une ÉTAGÈRE de n × m places, (x, y) = coin haut gauche, une place = w × h ; f(k) = la couleur du carton k (rangé depuis le bas, de gauche à droite) ou null si la place est vide */
function etagereAL59P(c,x,y,n,m,w,h,f){ c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x,y,n*w,m*h); for(let k=0;k<n*m;k++){ const a=x+(k%n)*w, b=y+(m-1-Math.floor(k/n))*h, co=f(k); if(co) cartonAL59P(c,a,b,w,h,co); else if(co!==0){ c.strokeStyle='rgba(255,255,255,.22)'; c.lineWidth=2; c.setLineDash([5,5]); c.strokeRect(a+w*.12,b+h*.2,w*.76,h*.74); c.setLineDash([]); } }
  c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(4,h*.08); c.lineCap='round'; c.beginPath(); for(let j=1;j<=m;j++){ c.moveTo(x-4,y+j*h); c.lineTo(x+n*w+4,y+j*h); } c.stroke(); c.strokeStyle='#ff922b'; c.beginPath(); for(const X of [x-5,x+n*w+5]){ c.moveTo(X,y-4); c.lineTo(X,y+m*h+8); } c.stroke(); }
const CAAL59P='#d9a566', CBAL59P='#ffe08a', CCAL59P='#8ce99a';
/* Le CHARIOT élévateur, tourné vers la droite : (x, y) = le sol sous la roue arrière ; avant = ce qui passe devant le conducteur */
function chariotAL59P(c,x,y,T,avant){ c.lineJoin='round'; c.lineCap='round'; if(!avant){ c.strokeStyle='#343a40'; c.lineWidth=12; c.beginPath(); c.moveTo(x-45,y-160); c.lineTo(x-25,y-395); c.lineTo(x+190,y-395); c.lineTo(x+225,y-160); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-45,y-408,255,18,8); c.fill(); return; }
  c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.moveTo(x+185,y-160); c.lineTo(x+150,y-218); c.stroke(); c.lineWidth=11; c.beginPath(); c.moveTo(x+132,y-206); c.lineTo(x+166,y-232); c.stroke(); c.fillStyle='#f59f00'; c.strokeStyle='#8a5a00'; c.lineWidth=5; c.beginPath(); c.moveTo(x-80,y-40); c.lineTo(x-80,y-170); c.quadraticCurveTo(x-78,y-188,x-50,y-188); c.lineTo(x+60,y-160); c.lineTo(x+245,y-160); c.lineTo(x+245,y-40); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#212529'; for(let k=0;k<4;k++) c.fillRect(x+80+k*38,y-72,20,14);
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.rect(x+256,y-455,16,430); c.rect(x+282,y-455,16,430); c.fill(); c.stroke(); const f=y-95+8*Math.sin(T*1.6); c.fillStyle='#212529'; c.fillRect(x+252,f-62,52,74); c.fillRect(x+300,f,165,14); for(const [a,b] of [[308,0],[384,0],[346,-66]]){ c.fillStyle='#d9a566'; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.rect(x+a,f-66+b,74,64); c.fill(); c.stroke(); c.fillStyle='#f3dcae'; c.fillRect(x+a+30,f-64+b,14,24); }
  for(const [a,r] of [[0,44],[200,50]]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+a,y-r,r,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x+a,y-r,r*.45,0,7); c.fill(); } }

FILMS['completer-egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.51,'01-trou':10.185,'02-contraire':12.505,'03-deux-cotes':13.98,'04-question':20.035,'04b-reponse':13.55,'05-question':16.035,'05b-reponse':13.71,'06-appris':12.775,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-trou':1.2,'02-contraire':1.2,'03-deux-cotes':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['completer-egalite'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:64px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-trou'), m2=M('02-contraire'), m3=M('03-deux-cotes'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Noé')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAL59P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL59P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAL59P(c,T,mA('calcule'),'1. je calcule le côté complet',-40,75,60,CRAIE.jaune); fo([[mA('côté'),'36 + 14',BLEU],[mA('côté'),' = 20 + ?'],[mA('complet'),'   →   50',BLEU]],528,185,60);
      ligneAL59P(c,T,mA('cherche'),"2. je cherche ce qui manque",-40,315,60,CRAIE.jaune); fo([[mA("l'opération"),'50 − 20 = ',ORANGE],[mA('contraire'),'30',VERT]],528,425,60);
      ligneAL59P(c,T,mA('vérifie'),'3. je vérifie',-40,548,60,CRAIE.jaune); fo([[mA('autant'),'36 + 14 = 20 + 30 ✔',VERT]],528,650,60);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const u=7.8, bar=(y1,y2,h,s)=>{ if(T>=(rep?0:n2('cinquante-deux'))) barreAL59P(c,-70,y1,u,[[52,'52'],[18,'18',{coul:'#a5d8ff',vu:rep||T>=n2('dix-huit')?1:0}]],{h,nom:'allée 1',tn:38}); if(T>=(rep?0:n2('quarante'))) barreAL59P(c,-70,y2,u,[[40,'40'],[30,s,{coul:'#ffe066',vu:rep||T>=n2('combien')?1:0}]],{h,nom:'allée 2',tn:38}); };
      if(!rep){ bar(125,290,92,'?'); fo([[n2('cinquante-deux'),'52'],[n2('plus'),' + '],[n2('dix-huit'),'18'],[n2('égale'),' = '],[n2('quarante'),'40'],[n2('plus',2),' + '],[n2('combien'),'?',ROSE]],205,435,66); et(n2('combien'),`40 plus combien${NBSP}?`,205,590,54,ROSE,{lueur:1}); }
      else { const t3=p2('trente'); bar(86,218,66,T>=t3?'30':'?'); fo([[p2('gauche'),'52 + 18'],[p2('soixante-dix'),' = 70',BLEU]],205,318,54); fo([[p2('Soixante-dix',2),'70'],[p2('moins'),' − '],[p2('quarante'),'40'],[t3,' = 30',VERT]],205,414,54); fo([[t3+.5,'52 + 18 = 40 + 30']],205,517,56,{coul:VERT,lueur:T<p2('donne')-.2?1:0});
        et(p2('oublie')-.3,'✗ A : le 40 oublié',205,612,40,ROUGE); et(p2('ajoute'),'✗ C : tout ajouté',205,682,40,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t=n1('six'); et(n1('quatre-vingt-quatre'),'84 cartons',205,52,52,BLEU); for(let k=0;k<6;k++) if(T>=t+k*.08){ const x=-72+(k%3)*195, y=110+Math.floor(k/3)*130; etagereAL59P(c,x,y,1,2,164,50,()=>0); ecrire(c,'?',x+82,y+50,72,CRAIE.jaune); } et(n1('autant'),'autant sur chacune',205,402,46,VERT); fo([[n1('Six',2),'6'],[n1('fois'),' × '],[n1('combien'),'?',ROSE],[n1('égale'),' = '],[n1('quatre-vingt-quatre',2),'84']],205,560,96,{lueur:1}); }
      else { const t=p1('quatorze'); for(let k=0;k<6;k++) etagereAL59P(c,-76+(k%3)*195,14+Math.floor(k/3)*92,7,2,24.5,34,i=>T>=t+i*.04?CAAL59P:null); et(p1('contraire'),T>=p1('divisé')?'le contraire de × 6 : ÷ 6':'le contraire de × 6',205,236,44,BLEU,{maxW:560}); fo([[p1('Quatre-vingt-quatre'),'84'],[p1('divisé',2),' ÷ '],[p1('six',3),'6'],[t,' = 14',VERT]],205,352,68,{lueur:T>=t&&T<p1('soustrait')-.2?1:0}); fo([[p1('cartons'),'6 × 14 = 84 ✔']],205,470,56);
        et(p1('soustrait'),'✗ A : 84 − 6',205,577,48,ROUGE); et(p1('multiplie'),'✗ B : 84 × 6',205,665,48,ROUGE); }
    } else if(T>=l3){
      const tc=m3('cinquante'), tr=m3('trente'), tf=m3('trente-six'); fo([[tf,'36',BLEU],[m3('plus'),' + '],[m3('quatorze'),'14',BLEU],[m3('égale'),' = '],[m3('vingt'),'20',ORANGE],[m3('plus',2),' + '],[m3('combien'),T>=tr?'30':`${NBSP}?${NBSP}`,T>=tr?VERT:ROSE]],528,75,84);
      if(T>=m3('deux')){ etagereAL59P(c,-60,165,10,5,46,60,k=>T>=tf&&k<36?CAAL59P:T>=m3('quatorze')&&k>=36?CBAL59P:null); etagereAL59P(c,656,165,10,5,46,60,k=>T>=m3('vingt')&&k<20?CAAL59P:T>=tr+(k-20)*.015&&k>=20?CCAL59P:null); if(T>=m3('combien')&&T<tr) ecrire(c,'?',886,255,130,CRAIE.jaune); if(T>=m3('autant')) ecrire(c,'=',528,320,150,CRAIE.jaune); }
      fo([[m3('complet'),'36 + 14'],[tc,' = 50',VERT]],170,580,66,{coul:BLEU,lueur:T>=tc&&T<tr?1:0}); fo([[m3('Vingt',2),'20'],[m3('plus',3),' + '],[tr,'30'],[m3('cinquante',2),' = 50',VERT]],886,580,66,{coul:ORANGE,lueur:T>=m3('cinquante',2)?1:0});
    } else if(T>=l2){
      const K=m2, tv=K('vingt-cinq'); etagereAL59P(c,-55,70,10,7,54,82,k=>k<45?CAAL59P:T>=tv+(k-45)*.02?CCAL59P:null); et(K("l'opération"),"l'opération contraire",840,110,52,ROSE,{maxW:590}); fo([[K('soixante-dix'),'70'],[K('moins'),' − '],[K('quarante-cinq'),'45'],[tv,' = 25',VERT]],840,255,82,{lueur:T>=tv&&T<K('vérifie')?1:0}); et(K('vérifie'),'je vérifie',840,420,52,BLEU); fo([[K('quarante-cinq',2),'45'],[K('plus'),' + '],[K('vingt-cinq',2),'25',VERT],[K('soixante-dix',2),' = 70 ✔']],840,555,78,{lueur:T>=K('soixante-dix',2)?1:0,maxW:590});
    } else if(T>=l1){
      const J=m1; etagereAL59P(c,-55,70,10,7,54,82,k=>T>=J('Quarante-cinq')+k*.012&&k<45?CAAL59P:null); et(J('soixante-dix'),'70 places',840,120,64,BLEU); et(J('Quarante-cinq'),'45 cartons rangés',840,255,60,ORANGE,{maxW:590}); fo([[J('Quarante-cinq',2),'45'],[J('plus'),' + '],[J('combien'),'?',ROSE],[J('égale'),' = '],[J('soixante-dix',2),'70']],840,470,104,{lueur:T>=J('soixante-dix',2)?1:0,maxW:590});
    } else { /* l'accroche */
      c.fillStyle='#e9ecef'; c.fillRect(-120,0,1300,720); c.fillStyle='#dee2e6'; for(let k=0;k<7;k++) c.fillRect(-120+k*200,0,90,600); c.fillStyle='#ced4da'; c.fillRect(-120,640,1300,80);
      etagereAL59P(c,808,250,4,4,82,95,k=>[CAAL59P,CBAL59P,CAAL59P,'#e8b98a'][(k*3)%4]); chariotAL59P(c,180,690,T,0); c.save(); c.beginPath(); c.rect(0,200,600,360); c.clip(); persoAL59P(c,255,700,.7,{peau:'#a5672f',cheveux:'#1a1008',haut:'#1c7ed6',bas:'#343a40',gilet:'#ff7a00',coiffe:'casque',mains:[[-60,-260],[110,-345]]}); c.restore(); chariotAL59P(c,180,690,T,1);
      et(m0('Noé'),'Noé',20,62,58,BLEU); et(m0('magasinier'),'magasinier',300,62,54,VERT); et(m0('camions'),'les camions',120,175,46,ORANGE); et(m0('cartons'),'les cartons',560,175,46,ROSE); et(m0('commandes'),'les commandes',960,175,46,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('84 cartons,',[n1('quatre-vingt-quatre'),n1('cartons')]),phraseE('6 étagères pareilles.',[n1('six'),n1('étagères'),n1('autant')]),phraseE(`6 × ? = 84`,[n1('Six',2),n1('fois'),n1('combien'),n1('égale'),n1('quatre-vingt-quatre',2)])],['78','504','14'],[phraseE('84 ÷ 6 = 14',[p1('Quatre-vingt-quatre'),p1('divisé',2),p1('six',3),p1('quatorze'),p1('quatorze')])]),
    question('05-question','05b-reponse','B',[phraseE('Autant dans',[n2('Autant'),n2('dans')]),phraseE('les deux allées.',[n2('deux'),n2('deux'),n2('allées')]),phraseE('52 + 18 = 40 + ?',[n2('cinquante-deux'),n2('plus'),n2('dix-huit'),n2('égale'),n2('quarante'),n2('plus',2),n2('combien')])],['70','30','110'],[phraseE('70 − 40 = 30',[p2('Soixante-dix',2),p2('moins'),p2('quarante'),p2('trente'),p2('trente')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-contraire')-.3,'45 + ? = 70');
  return { clips,FIN,titre:"Les rayons du magasinier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
