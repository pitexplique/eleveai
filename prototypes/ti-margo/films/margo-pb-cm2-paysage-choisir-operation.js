/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 49 : « Les livres de la libraire » (micro probleme_choisir_operation), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-choisir-operation-paysage.json.
   Iris choisit l'opération : réunir 125 + 75, enlever 200 − 48, groupes pareils 12 × 24, partager 96 ÷ 8 ; piège : 20 atlas, 5 de plus que de dictionnaires, 20 − 5 = 15.
   Q1 : 360 marque-pages par 15 : A 360 × 15, B 360 ÷ 15, C 360 − 15 → B (24). Q2 : un roman 12 €, 4 € de moins qu'une BD : A 12 + 4, B 12 − 4, C 12 × 4 → A (16 €).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB49P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB49P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePB49P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePB49P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePB49P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB49P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePB49P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePB49P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB49P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function barrePB49P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePB49P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePB49P(c,txt,0,0,1,'','',false)), l=textePB49P(c,txt,0,0,t,'','',false); textePB49P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
const COULPB49P=['#e03131','#1c7ed6','#fcc419','#2f9e44','#9c36b5','#f76707','#15aabf'];
/* Un CARTON fermé ou ouvert, (x, y) = le centre de la face, w = la largeur ; txt = une ou deux lignes */
function cartonPB49P(c,x,y,w,txt,{ouvert=0,t=w*.3}={}){ const h=w*.68; c.lineJoin='round'; c.strokeStyle='#7a4f24'; c.lineWidth=Math.max(2,w*.018); c.fillStyle='#b9854e'; c.beginPath(); if(ouvert){ c.moveTo(x-w/2,y-h/2); c.lineTo(x-w*.64,y-h*.74); c.lineTo(x-w*.3,y-h*.74); c.lineTo(x-w*.16,y-h/2); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x+w/2,y-h/2); c.lineTo(x+w*.64,y-h*.74); c.lineTo(x+w*.3,y-h*.74); c.lineTo(x+w*.16,y-h/2); c.closePath(); } else { c.moveTo(x-w/2,y-h/2); c.lineTo(x-w*.42,y-h*.68); c.lineTo(x+w*.42,y-h*.68); c.lineTo(x+w/2,y-h/2); c.closePath(); } c.fill(); c.stroke();
  c.fillStyle='#d9a566'; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.fill(); c.stroke(); const l=[].concat(txt||[]); l.forEach((s,i)=>ecrire(c,s,x,y+(i-(l.length-1)/2)*t*1.12+t*.04,t,'#4a2c0a')); }
/* n LIVRES debout sur une planche : (x, yBas) = le coin bas gauche, e = l'épaisseur d'un livre, h = la hauteur du plus grand */
function livresPB49P(c,x,yBas,n,e,h,d=0){ for(let k=0;k<n;k++){ const hh=h*(.8+.2*((k*5+d*3)%7)/6); c.fillStyle=COULPB49P[(k*3+d)%7]; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=Math.max(1.5,e*.09); c.beginPath(); c.rect(x+k*e,yBas-hh,e*.94,hh); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.fillRect(x+k*e+e*.2,yBas-hh*.8,e*.54,hh*.12); } }
/* Un LIVRE de face, (x, y) = le centre */
function livrePB49P(c,x,y,w,h,coul,l){ c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2+10,y-h/2+9,w,h,8); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,8); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x-w/2+3,y-h/2+3,w*.1,h-6); ecrire(c,l,x+w*.05,y-h*.3,w*.19,'#fff'); }
/* Un MARQUE-PAGE : (x, y) = le haut */
function marquePB49P(c,x,y,w,h,coul){ c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y+w*.4); c.quadraticCurveTo(x+w*.5,y-w*.7,x+w*.1,y-w*1.1); c.stroke(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2; c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.2); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y+w*.42,w*.15,0,7); c.fill(); }
/* Un PAQUET de 15 marque-pages, (x, y) = le centre */
function paquetPB49P(c,x,y,w,h,k){ for(const d of [-.28,0,.28]) marquePB49P(c,x+d*w,y-h/2,w*.3,h,COULPB49P[(k+Math.round(d*4)+7)%7]); c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-w/2,y-h*.14,w,h*.5,6); c.fill(); c.stroke(); ecrire(c,'15',x,y+h*.12,h*.42,'#1864ab'); }

FILMS['choisir-operation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.76, '01-reunir-enlever':12.05, '02-groupes':10.38, '03-piege':16.265, '04-question':23.035, '04b-reponse':14.53, '05-question':19.365, '05b-reponse':14.25, '06-appris':17.32, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['choisir-operation'];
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
  const finTitre=m0('Iris')-.08, EC='#ffc078', CH='#ffe066', EUR=NBSP+'€';
  const iris=(c,x,y,s,mains)=>persoPB49P(c,x,y,s,{peau:'#f1c9a5',haut:'#f8f9fa',bas:'#343a40',tablier:'#1c7ed6',cheveux:'#7a3e12',coupe:'long',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB49P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePB49P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('Réunir'),'réunir'],[mA('addition'),' : '],[mA('addition'),'+',BLEU]],528,82,72); li([[mA('Enlever'),'enlever'],[mA('comparer'),' ou comparer'],[mA('soustraction'),' : '],[mA('soustraction'),'−',ROUGE]],528,212,72);
      li([[mA('groupes'),'groupes pareils'],[mA('multiplication'),' : '],[mA('multiplication'),'×',VERT]],528,342,72); li([[mA('Partager'),'partager'],[mA('faire'),', faire des paquets'],[mA('division'),' : '],[mA('division'),'÷',ORANGE]],528,472,72,{maxW:1180});
      li([[mA('méfie'),'mots pièges',ROSE],[mA('dessin'),' : je fais un dessin !']],528,622,72,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : un roman coûte 12 €, 4 € de moins qu'une BD ; réponse : 12 + 4 */
      ardoise(c);
      if(T<r2){ const t=n2('roman'), tb=n2('BD'); if(T>=t-.3) livrePB49P(c,60,165,190,250,'#1c7ed6','ROMAN'); if(T>=tb-.2) livrePB49P(c,350,165,190,250,'#e03131','BD');
        et(n2('douze'),'12'+EUR,60,375,64,BLEU); et(n2('prix')-.1,'?'+EUR,350,375,64,ROSE,{lueur:1}); li([[n2('quatre'),'4'+EUR],[n2('moins')-.2,' de moins',ORANGE],[tb-.2," qu'une BD"]],XG,540,56,{maxW:556}); }
      else { const tr=p2('roman'), tb=p2('BD'), t=p2('Douze'), tf=p2('seize'), tB=P2('B'), tC=P2('C'); if(T>=tr) barrePB49P(c,-35,92,30,[[12,'12'+EUR]],{h:66,nom:'roman',tn:40}); if(T>=tb) barrePB49P(c,-35,222,30,[[12,'12'+EUR],[4,'4'+EUR,{coul:EC}]],{h:66,nom:'BD',tn:40});
        li([[t,'12 + 4'],[tf,' = '],[tf,'16'+EUR,VERT]],XG,342,74,{maxW:535,lueur:T>=tf&&T<tB?1:0}); et(tB,['✗ B : piégé par','« de moins »'],XG,490,50,ROUGE); et(tC,'✗ C : 4 fois plus',XG,636,52,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 360 marque-pages, 15 par paquet ; réponse : 360 ÷ 15 = 24 paquets */
      ardoise(c);
      if(T<r1){ const tq=n1('quinze'); et(n1('trois'),'360 marque-pages',XG,75,58,BLEU,{maxW:556}); if(T>=tq-.6) for(let k=0;k<15;k++) if(T>=tq-.6+k*.07) marquePB49P(c,-47+k*36,195,29,190,COULPB49P[k%7]); et(tq,'15 par paquet',XG,470,58,VERT); et(n1('nombre'),'combien de paquets ?',XG,615,54,ROSE,{lueur:1,maxW:535}); }
      else { const t=p1('combien'), tv=p1('Vingt-quatre'), tA=P1('A'), tC=P1('C'); for(let k=0;k<24;k++) if(T>=t+k*.09) paquetPB49P(c,-47+(k%8)*72,64+Math.floor(k/8)*84,58,56,k);
        li([[p1('divise')-.4,'360 ÷ 15'],[tv,' = '],[tv,'24',VERT]],XG,335,76,{maxW:535,lueur:T>=tv&&T<tA?1:0}); et(tA,['✗ A : 360 paquets','de 15 !'],XG,482,50,ROUGE); et(tC,['✗ C : un seul','paquet enlevé'],XG,632,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : le piège, 20 atlas : 5 de plus que de dictionnaires */
      ardoise(c); const t=m3('vingt'), t5=m3('cinq'), td=m3('dictionnaires',2)-.2, tv=m3('Vingt',2), tf=m3('quinze');
      et(l3+.2,'Attention au piège !',528,210,96,ROUGE,{}); if(T>=t-.3){ ardoise(c); li([[t,'20 atlas'],[t5,' : 5'],[m3('plus')-.15,' de plus',ORANGE],[m3('dictionnaires')-.4,' que de dictionnaires']],528,66,60,{maxW:1180}); barrePB49P(c,78,218,45,[[20,'20']],{nom:'atlas'}); }
      if(T>=td) barrePB49P(c,78,374,45,[[15,T>=tf?'15':'?',{coul:CH}],[5,'5',{pointille:1}]],{nom:'dictionnaires'});
      li([[tv,'20 − 5'],[tf,' = '],[tf,'15',VERT]],528,512,84,{lueur:T>=tf&&T<tf+2?1:0}); et(m3('mot')-.1,'« plus » ne veut pas toujours dire + !',528,645,58,ROSE,{maxW:1180});
      tab.maj(); return; }

    if(T>=l2){ /* 02 : des groupes pareils × ; partager ÷ */
      ardoise(c); const t=m2('Douze'), t24=m2('vingt-quatre'), tp=m2('Quatre-vingt-seize'), t8=m2('huit'); for(let k=0;k<12;k++) if(T>=t+k*.07) cartonPB49P(c,-30+(k%6)*96,105+Math.floor(k/6)*112,82,T>=t24?'24':'',{t:38});
      li([[t,'12'],[m2('groupes')-.1,' × '],[t24,'24']],XG+5,400,104); et(m2('groupes'),'groupes pareils',XG+5,565,62,BLEU); et(m2('multiplie'),'je multiplie',XG+5,665,54,VERT);
      if(T>=tp) for(let k=0;k<8;k++){ const x=k%2?872:598, y=100+Math.floor(k/2)*74; if(T>=t8-.1+k*.05||T>=t8+.6){ c.fillStyle='#b98a5c'; c.strokeStyle='#6b4423'; c.lineWidth=3; c.beginPath(); c.rect(x-8,y,262,10); c.fill(); c.stroke(); livresPB49P(c,x+2,y,12,20,50,k); } }
      li([[tp,'96'],[t8,' ÷ '],[t8,'8']],858,425,104); et(m2('partager'),'à partager',858,565,62,BLEU); et(m2('divise'),'je divise',858,665,54,VERT);
      tab.maj(); return; }

    if(T>=l1){ /* 01 : réunir +, enlever − */
      ardoise(c); const t=m1('Cent'), t2=m1('soixante-quinze'), tr=m1('réunis'), td=m1('Deux'), tv=m1('quarante-huit'), u=entreE(T,tr,tr+.8), e=u*u*(3-2*u);
      if(T>=t) cartonPB49P(c,270+e*125,140,236,['125','BD'],{t:68}); if(T>=t2) cartonPB49P(c,786-e*125,140,236,['75','romans'],{t:60}); et(tr,'je réunis',95,340,56,BLEU); li([[t,'125'],[m1("j'additionne"),' + '],[t2,'75'],[td,' = '],[td,'200',VERT]],690,340,96);
      et(m1("j'enlève"),"j'enlève",95,560,56,ROUGE); li([[td+.9,'200'],[m1('soustrais'),' − '],[tv,'48']],560,560,96); if(T>=tv){ cartonPB49P(c,1000,560,190,['48','vendus'],{t:48}); } tab.maj(); return; }

    /* l'accroche : la librairie, Iris ouvre un carton et range les livres */
    c.fillStyle='#fff4e0'; c.fillRect(-120,0,1300,570); c.fillStyle='#c89b6d'; c.fillRect(-120,570,1300,150); c.strokeStyle='#a87b4f'; c.lineWidth=4; c.beginPath(); for(let k=1;k<4;k++){ c.moveTo(-120,570+k*40); c.lineTo(1180,570+k*40); } c.stroke();
    c.fillStyle='#8a5a33'; c.strokeStyle='#5c3a1c'; c.lineWidth=6; c.beginPath(); c.rect(560,130,570,480); c.fill(); c.stroke(); for(let j=0;j<3;j++){ c.fillStyle='#5c3a1c'; c.fillRect(580,150+j*150,530,130); livresPB49P(c,586,280+j*150,j===1?Math.min(17,11+Math.floor(Math.max(0,T-m0('range'))*3)):17,30.6,112,j*2); c.fillStyle='#a87346'; c.fillRect(566,280+j*150,558,16); }
    iris(c,360,690,1.02,[[-120,-215],[170,-330]]); livrePB49P(c,537,338,58,80,'#e03131',''); cartonPB49P(c,110,560,270,['LIVRES'],{ouvert:1,t:54}); c.fillStyle='#c89b6d';
    et(m0('Iris'),'Iris',15,72,62,BLEU); et(m0('libraire'),'libraire',255,72,56,VERT); et(m0('ouvre'),'elle ouvre les cartons',88,285,36,ORANGE,{maxW:335}); et(m0('range'),'elle range',672,66,44,ORANGE); et(m0('conseille'),'elle conseille',980,66,44,ORANGE); et(m0('calcule')-.2,['et elle','calcule !'],28,400,44,ROSE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph('Quel calcul donne',n1('Quel'),n1('calcul'),n1('donne')),ph('le nombre',n1('nombre')-.2,n1('nombre')),ph(`de paquets${NBSP}?`,n1('paquets',2)-.2,n1('paquets',2))],[`360${NBSP}×${NBSP}15`,`360${NBSP}÷${NBSP}15`,`360${NBSP}−${NBSP}15`],[ph('360 ÷ 15 = 24',p1('divise')-.4,p1('divise')-.4,p1('divise')-.4,p1('Vingt-quatre')),ph('24 paquets',p1('Vingt-quatre'))]),
    question('05-question','05b-reponse','A',[ph('Quel calcul donne',n2('Quel'),n2('calcul'),n2('donne')),ph('le prix',n2('prix')-.2,n2('prix')),ph(`de la BD${NBSP}?`,n2('BD',2)-.3,n2('BD',2)-.2,n2('BD',2))],[`12${NBSP}+${NBSP}4`,`12${NBSP}−${NBSP}4`,`12${NBSP}×${NBSP}4`],[ph('12 + 4 = 16',p2('Douze'),p2('plus',2),p2('quatre'),p2('seize')),ph(`La BD${NBSP}: 16${EUR}`,p2('seize'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'Quelle<br>opération&nbsp;?<br>+ − × ÷');
  return { clips,FIN,titre:"Les livres de la libraire",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
