/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 63 : « Les tables du restaurateur » (micro algebre_motif_rang), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-motif-loin-paysage.json.
   Tables carrées collées, vues de dessus : 2 places par table (bleu) + 2 aux bouts (orange) : 4, 6, 8 ; 20 tables : 2 × 20 + 2 = 42.
   Q1 : 10 tables : A 20, B 40, C 22 → C. Q2 : 30 clients, une seule ligne : A 14, B 28, C 15 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL63P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL63P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL63P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL63P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL63P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL63P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL63P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL63P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL63P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une CHAISE vue de dessus : (x, y) = le centre, t = la largeur, a = l'angle (0 : le dossier en haut) */
function chaiseAL63P(c,x,y,t,a,coul){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(1.5,t*.05); c.beginPath(); c.roundRect(-t*.42,-t*.3,t*.84,t*.72,t*.16); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-t*.5,-t*.48,t,t*.26,t*.12); c.fill(); c.stroke(); c.restore(); }
/* n TABLES carrées collées, vues de dessus : (x, y) = le milieu de la ligne, b = le côté ; haut, bas, bouts = la couleur des chaises (null : pas de chaise) ; places = n chaises en haut, n en bas, 2 aux bouts */
function tablesAL63P(c,n,x,y,b,{haut='#dee2e6',bas='#dee2e6',bouts='#dee2e6'}={}){ const x0=x-n*b/2, t=b*.56; for(let k=0;k<n;k++){ if(haut) chaiseAL63P(c,x0+(k+.5)*b,y-b*.78,t,0,haut); if(bas) chaiseAL63P(c,x0+(k+.5)*b,y+b*.78,t,Math.PI,bas); } if(bouts){ chaiseAL63P(c,x0-b*.28,y,t,-Math.PI/2,bouts); chaiseAL63P(c,x0+n*b+b*.28,y,t,Math.PI/2,bouts); }
  for(let k=0;k<n;k++){ c.fillStyle='#c98f52'; c.strokeStyle='#5c3a1a'; c.lineWidth=Math.max(2,b*.035); c.beginPath(); c.rect(x0+k*b,y-b/2,b,b); c.fill(); c.stroke(); if(b>40){ c.fillStyle='#f8f9fa'; for(const s of haut||bas?[-1,1]:[]){ c.beginPath(); c.arc(x0+(k+.5)*b,y+s*b*.26,b*.14,0,7); c.fill(); } } } }
/* Une TABLE vue de côté : (x, yBas) = le milieu, au sol ; l = la largeur, h = la hauteur */
function tableCoteAL63P(c,x,yBas,l,h){ c.strokeStyle='#5c3a1a'; c.lineWidth=4; c.fillStyle='#a9713a'; for(const s of [-1,1]){ c.beginPath(); c.rect(x+s*(l/2-22)-9,yBas-h+10,18,h-10); c.fill(); c.stroke(); } c.fillStyle='#c98f52'; c.beginPath(); c.roundRect(x-l/2,yBas-h-12,l,26,5); c.fill(); c.stroke(); }
/* Une CHAISE vue de côté, s = 1 : le dossier à droite */
function chaiseCoteAL63P(c,x,yBas,h,s,coul){ c.strokeStyle=coul; c.lineWidth=12; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x+s*h*.2,yBas-h); c.lineTo(x+s*h*.18,yBas); c.moveTo(x-s*h*.2,yBas-h*.48); c.lineTo(x-s*h*.2,yBas); c.moveTo(x-s*h*.24,yBas-h*.48); c.lineTo(x+s*h*.2,yBas-h*.48); c.stroke(); }
/* Un PARASOL rayé : (x, yBas) = le pied */
function parasolAL63P(c,x,yBas,h,w){ c.strokeStyle='#868e96'; c.lineWidth=11; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h+8); c.stroke(); c.lineWidth=3; c.strokeStyle='#862e2e'; for(let k=0;k<6;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x-w/2+k*w/6,yBas-h*.74); c.lineTo(x-w/2+(k+1)*w/6,yBas-h*.74); c.closePath(); c.fill(); c.stroke(); } }
/* Un CLIENT : la tête et les épaules, (x, y) = le centre de la tête */
function clientAL63P(c,x,y,r,k){ c.fillStyle=['#1c7ed6','#e03131','#2f9e44','#f08c00','#9c36b5'][k%5]; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-r*1.15,y+r*.85,r*2.3,r*1.1,[r*.8,r*.8,2,2]); c.fill(); c.stroke(); c.fillStyle=['#f1c9a5','#8d5a35','#c98f5e','#5c3a21'][(k*3+Math.floor(k/4))%4]; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle=['#3b2314','#140d09','#7a3e12'][k%3]; c.beginPath(); c.arc(x,y-r*.1,r*1.03,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(x,y-r*.7,x-r,y-r*.12); c.fill(); c.fillStyle='#212529'; for(const s of [-.35,.35]){ c.beginPath(); c.arc(x+s*r,y+r*.1,r*.12,0,7); c.fill(); } }

FILMS['motif-loin']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.75, '01-etapes':10.435, '02-regle':11.565, '03-loin':9.15, '04-question':14.035, '04b-reponse':12.775, '05-question':17.25, '05b-reponse':13.265, '06-appris':11.06, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['motif-loin'];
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
  const finTitre=m0('Rémi')-.08, PT='#4dabf7', BT='#ff922b', G='#dee2e6';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL63P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL63P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('cherche')-.2,'1. ce qui se répète : '],[mA('répète'),'2 par table',BLEU]],528,150,76,{maxW:1180}); li([[mA('ce',2),'2. ce qui ne change pas : '],[mA('change'),'2 aux bouts',ORANGE]],528,350,76,{maxW:1180}); li([[mA('calcule')-.2,'20 tables : '],[mA('deux'),'2 × 20',BLEU],[mA('plus'),' + 2',ORANGE],[mA('quarante-deux'),' = 42',VERT]],528,560,86,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 30 clients, une seule ligne ; réponse : 14 tables */
      ardoise(c);
      if(T<r2){ et(n2('Trente')-.05,'30 clients',XG,62,56,BLEU); for(let k=0;k<30;k++) if(T>=n2('Trente')+k*.03) clientAL63P(c,-52+(k%10)*57,155+Math.floor(k/10)*76,20,k); et(n2('seule')-.2,['une seule ligne,','sans place vide'],XG,445,46,NOIR); et(n2('Combien'),'? tables',XG,610,72,ROSE,{lueur:1}); }
      else { const t=p2("J'enlève"), t1=p2('vingt-huit'), td=p2('Divisé'), tf=p2('quatorze'), tB=P2('B'), tC=P2('C'); li([[t,'30'],[t,' − 2',ORANGE],[t1,' = 28',BLEU]],XG,66,60); li([[td,'28 ÷ 2'],[tf,' = '],[tf,'14',VERT]],XG,186,68,{lueur:T>=tf&&T<tB?1:0}); if(T>=tf) tablesAL63P(c,14,XG,318,36,{haut:PT,bas:PT,bouts:BT}); li([[tf+.9,'2 × 14 + 2 = 30 '],[tf+1.1,'✔',VERT]],XG,432,54); et(tB,'✗ B : pas divisé par 2',XG,562,48,ROUGE); et(tC,'✗ C : 30 ÷ 2',XG,660,48,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 10 tables en ligne ; réponse : 22 places */
      ardoise(c);
      if(T<r1){ et(n1('dix')-.1,'10 tables en ligne',XG,120,60,BLEU); if(T>=n1('colle')-.2) tablesAL63P(c,Math.max(1,Math.min(10,1+Math.floor((T-n1('colle'))/.11))),XG,320,56,{haut:null,bas:null,bouts:null}); et(n1('Combien'),'? places',XG,520,84,ROSE,{lueur:1}); }
      else { const t=p1('Deux'), tv=p1('vingt'), tb=p1('deux',2), tf=p1('vingt-deux'), tA=P1('A'), tB=P1('B'); tablesAL63P(c,10,XG,85,50,{haut:T>=t?PT:G,bas:T>=t?PT:G,bouts:T>=tb-.2?BT:G}); li([[t,'2 × 10',BLEU],[tv,' = 20',BLEU]],XG,216,54); li([[p1('plus'),'2 × 10',BLEU],[p1('plus'),' + 2',ORANGE],[tf,' = '],[tf,'22',VERT]],XG,340,72,{maxW:535,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : les bouts oubliés',XG,480,48,ROUGE); et(tB,['✗ B : 10 × 4,','tables séparées'],XG,618,48,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : 20 tables, sans tout dessiner place par place */
      ardoise(c); const t=m3('Deux'), tq=m3('quarante'), tf=m3('quarante-deux'); et(m3('vingt')-.1,'20 tables',528,85,76,NOIR); if(T>=m3('vingt')-.1) tablesAL63P(c,20,528,262,48,{haut:T>=t?PT:G,bas:T>=t?PT:G,bouts:T>=m3('plus')?BT:G}); li([[t,'2 × 20',BLEU],[tq,' = 40',BLEU]],528,425,66); li([[m3('plus'),'2 × 20',BLEU],[m3('plus'),' + 2',ORANGE],[tf,' = '],[tf,'42',VERT],[m3('places'),' places']],528,590,104,{maxW:1180,lueur:T>=tf?1:0}); tab.maj(); return; }

    if(T>=l2){ /* 02 : comment c'est fait, 2 par table et 2 aux bouts */
      ardoise(c); const th=m2('haut'), tb=m2('bas'), te=m2('deux',2); tablesAL63P(c,3,528,208,146,{haut:T>=th-.1?PT:G,bas:T>=tb-.1?PT:G,bouts:T>=te?BT:G}); et(m2('deux')-.05,'2 par table',250,470,66,BLEU); et(te,'2 aux bouts',806,470,66,ORANGE); li([[m2('deux',3),'2 × 3',BLEU],[m2('plus'),' + 2',ORANGE],[m2('huit'),' = '],[m2('huit'),'8',VERT]],528,622,96,{lueur:T>=m2('huit')?1:0}); tab.maj(); return; }

    if(T>=l1){ /* 01 : 1, 2, 3 tables */
      ardoise(c); [[m1('Une'),m1('quatre'),'1 table',4],[m1('Deux'),m1('six'),'2 tables',6],[m1('Trois'),m1('huit'),'3 tables',8]].forEach(([t,tp,s,n],k)=>{ if(T<t-.2) return; const y=122+k*236; tablesAL63P(c,k+1,130,y,84); li([[t-.1,s+' : '],[tp,n+' places',BLEU]],790,y,72); }); tab.maj(); return; }

    /* l'accroche : la terrasse du restaurant, Rémi pousse une table */
    c.fillStyle='#ffe8cc'; c.fillRect(-120,0,1300,600); c.fillStyle='#ced4da'; c.fillRect(-120,580,1300,140); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); for(let k=0;k<8;k++){ c.moveTo(-120+k*180,580); c.lineTo(-200+k*200,720); } c.moveTo(-120,640); c.lineTo(1180,640); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#7a4f24'; c.lineWidth=12; for(const a of [-70,160]){ c.beginPath(); c.rect(a,250,180,190); c.fill(); c.stroke(); } c.fillStyle='#8d5a2b'; c.beginPath(); c.rect(900,240,170,342); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.rect(925,268,120,120); c.fill(); c.stroke(); c.fillStyle='#e03131'; for(let k=0;k<13;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.roundRect(-120+k*100,150,100,66,[0,0,30,30]); c.fill(); }
    { const e=entreE(T,m0('grand')-.3,m0('groupe')), xt=560+46*e; parasolAL63P(c,750,690,440,400); chaiseCoteAL63P(c,960,690,170,1,'#2f9e44'); tableCoteAL63P(c,790,690,200,130); tableCoteAL63P(c,xt-16,690,200,130); persoAL63P(c,xt-188,696,.92,{peau:'#8d5a35',haut:'#ffffff',bas:'#343a40',tablier:'#212529',cheveux:'#140d09',mains:[[70,-165],[92,-150]]}); chaiseCoteAL63P(c,60,690,170,-1,'#2f9e44'); }
    et(m0('Rémi'),'Rémi',0,72,48,ROSE); et(m0('restaurateur'),'restaurateur',252,72,42,VERT); et(m0('menus')-.2,'les menus',530,72,40,ORANGE); et(m0('salle')-.2,'la salle',770,72,40,ORANGE); et(m0('clients')-.2,'les clients',1012,72,40,ORANGE); et(m0('groupe')-.2,'un grand groupe ce soir',-6+206,190,40,BLEU);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Combien de places',n1('Combien'),n1('Combien')+.2,n1('places',1)),ph(`pour 10 tables${NBSP}?`,n1('places',1)+.2)],['20','40','22'],[ph('2 × 10 + 2 = 22',p1('Deux'),p1('fois'),p1('dix'),p1('plus'),p1('deux',2),p1('vingt-deux')),ph('22 places',p1('places'))]),
    question('05-question','05b-reponse','A',[ph('Combien de tables',n2('Combien'),n2('Combien')+.2,n2('tables')),ph(`pour 30 clients${NBSP}?`,n2('tables')+.2)],['14','28','15'],[ph('28 ÷ 2 = 14',p2('Divisé')-.2,p2('Divisé'),p2('deux',2),p2('quatorze')),ph('14 tables',p2('tables'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,m2('Pour')-.3,'2 par table,<br>2 aux bouts&nbsp;:<br>et 20 tables&nbsp;?');
  return { clips,FIN,titre:"Les tables du restaurateur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
