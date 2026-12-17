/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 51 : « Les lunettes de l'opticienne » (micro probleme_plusieurs_etapes), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-probleme-plusieurs-etapes-paysage.json.
   Awa : 5 présentoirs de 24 lunettes, 38 vendues ; la question cachée : 5 × 24 = 120 ; puis 120 − 38 = 82.
   Q1 : 4 cartons de 15 étuis et 25 étuis dans un sac : A 85, B 60, C 160 → A. Q2 : 3 paires à 45 €, 200 € donnés : A 135 €, B 155 €, C 65 € → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB51P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB51P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePB51P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePB51P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePB51P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB51P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePB51P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePB51P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB51P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function barrePB51P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePB51P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePB51P(c,txt,0,0,1,'','',false)), l=textePB51P(c,txt,0,0,t,'','',false); textePB51P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladePB51P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
const CMPB51P=['#e03131','#1c7ed6','#f08c00','#2f9e44','#9c36b5','#212529'];
/* Une paire de LUNETTES de face, (x, y) = le centre, w = la largeur */
function lunettesPB51P(c,x,y,w,coul){ const r=w*.2; c.strokeStyle=coul; c.lineWidth=Math.max(2.5,w*.065); c.lineCap='round'; for(const s of [-1,1]){ c.fillStyle='rgba(231,245,255,.95)'; c.beginPath(); c.roundRect(x+s*w*.25-r,y-r*.8,r*2,r*1.6,r*.6); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+s*(w*.25+r),y-r*.4); c.lineTo(x+s*w*.5,y-r*.75); c.stroke(); } c.beginPath(); c.arc(x,y-r*.1,w*.055,Math.PI,0); c.stroke(); }
/* Un PRÉSENTOIR de 24 lunettes (6 rangées de 4) : (x, y) = le haut au milieu, w = la largeur */
function presentoirPB51P(c,x,y,w,d=0){ const h=w*1.22; c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(2,w*.018); c.beginPath(); c.roundRect(x-w*.06,y+h,w*.12,w*.14,2); c.fill(); c.beginPath(); c.roundRect(x-w*.32,y+h+w*.12,w*.64,w*.05,3); c.fill(); c.stroke(); c.fillStyle='#fffdf5'; c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.05); c.fill(); c.stroke(); for(let k=0;k<24;k++) lunettesPB51P(c,x+(k%4-1.5)*w*.235,y+h*(.1+Math.floor(k/4)*.16),w*.195,CMPB51P[(k*5+d+Math.floor(k/4))%6]); }
/* Un CARTON d'étuis, (x, y) = le centre */
function cartonPB51P(c,x,y,w,txt,t=w*.36){ const h=w*.66; c.lineJoin='round'; c.strokeStyle='#7a4f24'; c.lineWidth=3; c.fillStyle='#b9854e'; c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x-w*.42,y-h*.7); c.lineTo(x+w*.42,y-h*.7); c.lineTo(x+w/2,y-h/2); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d9a566'; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.fill(); c.stroke(); ecrire(c,txt,x,y+t*.05,t,'#4a2c0a'); }
/* Un SAC en papier, (x, y) = le centre */
function sacPB51P(c,x,y,w,txt){ const h=w*1.02; c.strokeStyle='#862e9c'; c.lineWidth=6; c.beginPath(); c.arc(x,y-h*.46,w*.2,Math.PI,0); c.stroke(); c.fillStyle='#da77f2'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.46,y-h*.46); c.lineTo(x+w*.46,y-h*.46); c.lineTo(x+w*.5,y+h*.5); c.lineTo(x-w*.5,y+h*.5); c.closePath(); c.fill(); c.stroke(); ecrire(c,txt,x,y+h*.06,w*.46,'#3b0a4a'); }
/* Une PERSONNE qui regarde par une bulle : le nuage de la question cachée, (x, y) = le centre */
function bullePB51P(c,x,y,w,h){ c.fillStyle='#fff'; c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h*.42); c.fill(); c.stroke(); for(const [a,b,r] of [[-w*.5-6,h*.5+10,17],[-w*.5-38,h*.5+42,10]]){ c.beginPath(); c.arc(x+a,y+b,r,0,7); c.fill(); c.stroke(); } }
/* Un BILLET de banque, (x, y) = le centre */
function billetPB51P(c,x,y,w,txt){ const h=w*.52; c.fillStyle='#ffe8a3'; c.strokeStyle='#a67c00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke(); c.lineWidth=2; c.beginPath(); c.roundRect(x-w/2+9,y-h/2+9,w-18,h-18,5); c.stroke(); ecrire(c,txt,x,y+h*.04,h*.5,'#7a5900'); }

FILMS['probleme-plusieurs-etapes']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.99, '01-lire':8.845, '02-cachee':10.28, '03-finir':8.07, '04-question':18.975, '04b-reponse':13.94, '05-question':20.72, '05b-reponse':14.92, '06-appris':10.675, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-plusieurs-etapes'];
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
  const finTitre=m0('Awa')-.08, CH='#ffe066', EC='#ffc078', EUR=NBSP+'€';
  const awa=(c,x,y,s,mains)=>persoPB51P(c,x,y,s,{peau:'#5c3a21',haut:'#12b886',bas:'#343a40',cheveux:'#140d09',coupe:'chignon',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB51P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePB51P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('cherche'),'1. '],[mA('cherche'),'je cherche la '],[mA('question'),'question cachée',ROSE]],528,150,76,{maxW:1180}); li([[mA('Une'),'2. une étape'],[mA('un')-.1,', un calcul',BLEU]],528,360,84); li([[mA('relis')-.2,'3. je relis '],[mA('question',2)-.2,'la question',VERT]],528,570,84); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 3 paires à 45 €, 200 € donnés ; réponse : 65 € */
      ardoise(c);
      if(T<r2){ const t=n2('trois'), td=n2('deux'); for(let k=0;k<3;k++) if(T>=t+k*.15){ lunettesPB51P(c,15+k*190,80,158,CMPB51P[k]); et(n2('quarante-cinq')+k*.12,'45'+EUR,15+k*190,185,50,BLEU); } if(T>=td-.2) billetPB51P(c,XG,345,290,'200'+EUR); et(n2('donne')-.1,'la famille donne',XG,478,50,ORANGE); et(n2('Combien'),'à rendre : ?'+EUR,XG,610,64,ROSE,{lueur:1}); }
      else { const t=p2('Trois'), t1=p2('cent'), td=p2('Deux'), tf=p2('soixante-cinq'), tA=P2('A'), tB=P2('B'); if(T>=t1-.1) barrePB51P(c,-35,92,2.4,[[135,'135'+EUR,{coul:T>=td?'#74c0fc':CH}],[65,T>=tf?'65'+EUR:'?',{coul:CH,vu:T>=td?1:0}]],{h:66,nom:T>=td?`200${EUR} donnés`:'à payer',tn:40});
        li([[t,'3 × 45'],[t1,' = '],[t1,'135'+EUR,BLEU]],XG,212,66,{maxW:535}); li([[td,'200 − 135'],[tf,' = '],[tf,'65'+EUR,VERT]],XG,346,66,{maxW:535,lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : le prix,','pas la monnaie'],XG,490,48,ROUGE); et(tB,'✗ B : une seule paire',XG,632,48,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 4 cartons de 15 étuis, et 25 dans un sac ; réponse : 85 */
      ardoise(c); const e=T>=r1, t=e?r1-9:n1('quatre'), t5=e?r1-9:n1('quinze'), ts=e?r1-9:n1('vingt-cinq'); 
      if(!e){ for(let k=0;k<4;k++) if(T>=t+k*.12) cartonPB51P(c,k%2?205:25,90+Math.floor(k/2)*130,150,T>=t5?'15':''); if(T>=ts-.2) sacPB51P(c,405,160,150,'25'); et(t,'4 cartons de 15 étuis',XG,350,50,BLEU,{maxW:556}); et(ts,'et 25 étuis dans un sac',XG,465,48,'#862e9c',{maxW:556}); et(n1('Combien'),'en tout : ?',XG,610,66,ROSE,{lueur:1}); }
      else { const a=p1('Quatre'), b=p1('soixante'), d=p1('vingt-cinq')-.5, f1=p1('quatre-vingt-cinq'), tB=P1('B'), tC=P1('C'); for(let k=0;k<4;k++) cartonPB51P(c,-32+k*104,80,90,'15'); if(T>=d-.1) sacPB51P(c,420,75,96,'25');
        li([[a,'4 × 15'],[b,' = '],[b,'60',BLEU]],XG,200,70); li([[d,'60 + 25'],[f1,' = '],[f1,'85',VERT]],XG,334,74,{lueur:T>=f1&&T<tB?1:0}); et(tB,'✗ B : le sac oublié',XG,462,50,ROUGE); et(tC,['✗ C : 4 sacs','au lieu de 1'],XG,608,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : 120 − 38 = 82 */
      ardoise(c); const t=m3('cent'), tm=m3('moins')-.1, tf=m3('quatre-vingt-deux'), tr=m3('reste'); if(T>=t-.3) barrePB51P(c,48,210,8,T>=tm?[[38,'38'],[82,T>=tf?'82':'?',{coul:CH}]]:[[120,'120']],{h:120,nom:'120 lunettes au début',taille:72,tn:52}); if(T>=tm) accoladePB51P(c,48,352,284,'vendues',46,'#f8f9fa'); if(T>=tr) accoladePB51P(c,352,1008,284,'il en reste',46);
      li([[t,'120'],[tm,' − '],[m3('trente-huit'),'38'],[tf,' = '],[tf,'82',VERT]],528,465,104,{lueur:T>=tf&&T<tr?1:0}); li([[tr-.2,'Il reste '],[m3('quatre-vingt-deux',2),'82 lunettes',VERT],[m3('lunettes'),'.']],528,630,76); tab.maj(); return; }

    if(T>=l2){ /* 02 : la question cachée */
      ardoise(c); const t=m2('question')-.4, tq=m2('combien'), t5=m2('Cinq'), tf=m2('cent'); for(let k=0;k<5;k++) presentoirPB51P(c,50+k*239,24,150,k);
      if(T>=t){ bullePB51P(c,560,335,940,130); ecrire(c,T>=tq?'question cachée : combien au début ?':'question cachée…',560,338,T>=tq?46:58,'#c2255c'); } li([[t5,'5 × 24'],[tf,' = '],[tf,'120',VERT]],528,512,104,{lueur:T>=tf?1:0}); et(tf+.6,'120 lunettes au début',528,658,48,BLEU); tab.maj(); return; }

    if(T>=l1){ /* 01 : le problème */
      ardoise(c); const t=m1('cinq'), t24=m1('vingt-quatre'), tv=m1('trente-huit'); for(let k=0;k<5;k++) if(T>=t+k*.12) presentoirPB51P(c,20+k*254,28,206,k); li([[t,'5 présentoirs'],[t24-.2,' de '],[t24,'24 lunettes']],528,395,74,{coul:BLEU}); et(tv,'38 vendues',528,520,66,ORANGE); et(m1('Combien'),'combien en reste-t-il ?',528,645,66,ROSE,{lueur:1}); tab.maj(); return; }

    /* l'accroche : le magasin de lunettes, Awa règle une monture */
    c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,570); c.fillStyle='#d0bfa5'; c.fillRect(-120,570,1300,150); for(let j=0;j<3;j++){ c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(640,150+j*122,500,92,10); c.fill(); c.stroke(); for(let k=0;k<4;k++) lunettesPB51P(c,708+k*122,198+j*122,96,CMPB51P[(k+j*2)%6]); }
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,170,190,290,10); c.fill(); c.stroke(); [['E',84],['F P',58],['T O Z',42],['L P E D',30]].forEach(([s,t],k)=>ecrire(c,s,25,[225,302,364,418][k],t,'#212529'));
    const u=.5+.5*Math.sin(T*5); awa(c,380,720,1.04,[[-58,-232],[84,-222]]); c.fillStyle='#a66f3d'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.roundRect(-90,560,1250,44,8); c.fill(); c.stroke(); c.fillRect(-60,604,34,116); c.fillRect(1090,604,34,116);
    lunettesPB51P(c,352,492,128,'#e03131'); { c.save(); c.translate(424,484); c.rotate(-.5+u*.12); c.fillStyle='#f08c00'; c.strokeStyle='#7a4600'; c.lineWidth=3; c.beginPath(); c.roundRect(18,-9,52,18,7); c.fill(); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(18,0); c.lineTo(-18,0); c.stroke(); c.restore(); } for(const [x,k] of [[640,1],[800,3],[960,4]]) lunettesPB51P(c,x,538,104,CMPB51P[k]);
    et(m0('Awa'),'Awa',-12,76,54,BLEU); et(m0('opticienne'),'opticienne',235,76,48,VERT); et(m0('taille'),'les verres',525,76,36,ORANGE); et(m0('montures')-.2,'les montures',772,76,36,ORANGE); et(m0('voir')-.4,'bien voir !',1030,76,36,ROSE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph("Combien d'étuis",n1('Combien'),n1("d'étuis")),ph(`en tout${NBSP}?`,n1('tout')-.2,n1('tout'))],['85','60','160'],[ph('4 × 15 = 60',p1('Quatre'),p1('fois'),p1('quinze'),p1('soixante')),ph('60 + 25 = 85',p1('vingt-cinq')-.5,p1('vingt-cinq')-.3,p1('vingt-cinq'),p1('quatre-vingt-cinq'))]),
    question('05-question','05b-reponse','C',[ph('Combien Awa',n2('Combien'),n2('Awa')),ph(`lui rend-elle${NBSP}?`,n2('lui'),n2('rend-elle'))],['135'+EUR,'155'+EUR,'65'+EUR],[ph('3 × 45 = 135',p2('Trois'),p2('fois'),p2('quarante-cinq'),p2('cent')),ph('200 − 135 = 65',p2('Deux'),p2('moins'),p2('cent',2),p2('soixante-cinq'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'Plusieurs<br>étapes&nbsp;: par où<br>commencer&nbsp;?');
  return { clips,FIN,titre:"Les lunettes de l'opticienne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
