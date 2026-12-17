/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 68 : « Les sièges de l'hôtesse de l'air » (micro pourcentage_calculer), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-calculer-paysage.json.
   Un avion de 200 sièges, 20 rangs de 10 : 50 % = 100 (10 rangs), 25 % = 50 (5 rangs), 75 % = 150 (15 rangs), 10 % = 20 (2 rangs).
   Q1 : 75 % de 120 repas : A 90, B 30, C 45 → A. Q2 : 10 % de 60 passagers : A 10, B 50, C 6 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE68P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE68P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE68P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE68P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE68P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE68P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE68P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE68P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE68P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* L'AVION vu de dessus : 20 rangs de 10 sièges (5, l'allée, 5) ; coul(r) = la couleur du rang r (0 à 19, à partir du nez) ; n = les parts égales tracées */
function avionPE68P(c,coul,n){ c.fillStyle='#74859a'; c.strokeStyle='#343a40'; c.lineWidth=4; for(const s of [-1,1]){ c.beginPath(); c.moveTo(470,220+s*150); c.lineTo(700,220+s*150); c.lineTo(760,220+s*215); c.lineTo(650,220+s*215); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(20,42); c.lineTo(1102,42); c.quadraticCurveTo(1150,60,1150,220); c.quadraticCurveTo(1150,380,1102,398); c.lineTo(20,398); c.quadraticCurveTo(-98,370,-98,220); c.quadraticCurveTo(-98,70,20,42); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.moveTo(-60,150); c.quadraticCurveTo(-82,220,-60,290); c.lineTo(-38,276); c.quadraticCurveTo(-50,220,-38,164); c.closePath(); c.fill();
  for(let r=0;r<20;r++) for(let k=0;k<10;k++){ const x=36+r*54, y=56+k*30+(k>4?28:0); c.fillStyle=coul(r)||'#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.roundRect(x,y,36,24,6); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.22)'; c.fillRect(x+28,y+3,6,18); }
  if(n){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); for(let k=1;k<n;k++){ const x=27+54*20*k/n; c.moveTo(x,46); c.lineTo(x,394); } c.stroke(); } }
/* Le CHARIOT des repas : (x, yBas) = le milieu du bas, s = l'échelle */
function chariotPE68P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#212529'; for(const a of [-62,62]){ c.beginPath(); c.arc(a,-12,12,0,7); c.fill(); } c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-85,-260,170,238,8); c.fill(); c.stroke(); for(let k=0;k<5;k++){ c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-72,-248+k*44,144,36,5); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(-22,-234+k*44,44,8); } c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-96,-276,192,18,6); c.fill(); c.stroke(); for(const a of [-46,46]){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(a,-284,40,9,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.arc(a,-290,20,Math.PI,0); c.closePath(); c.fill(); } c.restore(); }
/* Un petit AVION de profil : (x, y) = le milieu, s = l'échelle */
function profilPE68P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#1c7ed6'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(165,-30); c.lineTo(232,-120); c.lineTo(262,-120); c.lineTo(238,-14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-190,-44); c.lineTo(170,-44); c.quadraticCurveTo(230,-34,250,-10); c.quadraticCurveTo(190,44,120,44); c.lineTo(-180,44); c.quadraticCurveTo(-262,36,-262,6); c.quadraticCurveTo(-240,-36,-190,-44); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; for(let k=0;k<10;k++){ c.beginPath(); c.roundRect(-160+k*32,-22,18,24,7); c.fill(); } c.beginPath(); c.moveTo(-222,-22); c.lineTo(-186,-26); c.lineTo(-186,-4); c.lineTo(-238,-4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-40,16); c.lineTo(50,16); c.lineTo(110,96); c.lineTo(66,96); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['pourcentage-calculer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.725, '01-moitie':11.445, '02-quart':12.33, '03-dixieme':5.845, '04-question':18.615, '04b-reponse':14.62, '05-question':18.02, '05b-reponse':13.335, '06-appris':14.21, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-calculer'];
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
  const finTitre=m0('Mélanie')-.08, PC=NBSP+'%', B1='#4dabf7', B2='#69db7c', B3='#ffd43b';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE68P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE68P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('Cinquante'),'50'+PC+' : ',BLEU],[mA('divise'),'÷ 2']],528,100,84); li([[mA('Vingt-cinq'),'25'+PC+' : ',BLEU],[mA('divise',2),'÷ 4']],528,272,84); li([[mA('Soixante-quinze'),'75'+PC+' : ',BLEU],[mA('trois'),'3 fois le quart']],528,444,84); li([[mA('dix'),'10'+PC+' : ',BLEU],[mA('divise',3),'÷ 10']],528,616,84); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 10 % de 60 passagers ; réponse : 6 */
      ardoise(c);
      if(T<r2){ profilPE68P(c,XG,150,.95); et(n2('soixante'),'60 passagers',XG,330,66,BLEU); et(n2('Dix'),'10'+PC+" d'enfants",XG,455,66,ORANGE); et(n2('Combien'),"enfants : ?",XG,600,70,ROSE,{lueur:1}); }
      else { const t=p2('dixième'), tf=p2('six'), tA=P2('A'); for(let r=0;r<10;r++) for(let k=0;k<6;k++){ c.fillStyle=r===0&&T>=t?'#ffa94d':'#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-40+r*50,24+k*40,38,32,7); c.fill(); c.stroke(); } li([[p2('soixante'),'60'],[p2('divisé'),' ÷ 10'],[tf,' = '],[tf,'6',VERT]],XG,345,72,{lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : 10 sur 100,','pas sur 60'],XG,492,50,ROUGE); et(P2('B'),'✗ B : 60 − 10',XG,640,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 75 % de 120 repas ; réponse : 90 */
      ardoise(c);
      if(T<r1){ chariotPE68P(c,XG,330,1); et(n1('cent'),'120 repas',XG,400,66,BLEU); et(n1('Soixante-quinze'),['75'+PC+' de plats','chauds'],XG,531,48,ORANGE); et(n1('Combien'),'plats chauds : ?',XG,660,52,ROSE,{lueur:1}); }
      else { const t=p1('quart'), tq=p1('Trois'), tA=P1('B'); for(let k=0;k<4;k++){ c.fillStyle=(k===0&&T>=t)||(k<3&&T>=tq+k*.15)?'#ffa94d':'#ced4da'; c.fillRect(-55+k*130,35,130,105); if(T>=p1('trente')+(k?.15*k:0)) ecrire(c,'30',10+k*130,90,58,'#212529'); } c.strokeStyle='#f8f9fa'; c.lineWidth=6; for(let k=0;k<4;k++) c.strokeRect(-55+k*130,35,130,105);
        li([[p1('cent'),'120'],[p1('cent'),' ÷ 4'],[p1('trente'),' = '],[p1('trente'),'30',BLEU]],XG,225,66); li([[p1('trois',2),'3 × '],[p1('trente',2),'30',BLEU],[p1('quatre-vingt-dix'),' = '],[p1('quatre-vingt-dix'),'90',VERT]],XG,360,72,{lueur:T>=p1('quatre-vingt-dix')&&T<tA?1:0}); et(tA,'✗ B : un seul quart',XG,510,52,ROUGE); et(P1('C'),'✗ C : 120 − 75',XG,635,52,ROUGE); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 : les 200 sièges de l'avion */
      ardoise(c); const N=T>=l3?3:T>=l2?2:1;
      if(N===1){ const t=m1('moitié'); avionPE68P(c,r=>r<10&&T>=t+r*.04?B1:null,T>=t-.1?2:0); if(T<m1('Cinquante',2)-.2){ et(m1('deux'),'200 sièges',270,540,76,BLEU); et(m1('Cinquante'),'50'+PC+' occupés',830,540,68,ORANGE); } else li([[m1('cinquante',2)-.2,'50'+PC+' de 200',BLEU],[m1('deux',2),' = 200'],[m1('divisé'),' ÷ 2'],[m1('cent',3),' = '],[m1('cent',3),'100',VERT]],528,540,86,{maxW:1150,lueur:T>=m1('cent',3)?1:0}); }
      if(N===2){ const t=m2('quart'), t3=m2('trois'); avionPE68P(c,r=>r<5?(T>=t+r*.04?B2:null):r<15&&T>=t3+(r-5)*.04?B2:null,T>=t-.2?4:0); li([[m2('Vingt-cinq'),'25'+PC+' de 200',BLEU],[m2('deux'),' = 200'],[m2('divisé'),' ÷ 4'],[m2('cinquante'),' = '],[m2('cinquante'),'50',VERT]],528,508,76,{maxW:1150}); li([[m2('soixante-quinze'),'75'+PC+' de 200',BLEU],[m2('trois',2),' = 3 × 50'],[m2('cent',3),' = '],[m2('cent',3),'150',VERT]],528,645,76,{maxW:1150,lueur:T>=m2('cent',3)?1:0}); }
      if(N===3){ const t=m3('dixième'); avionPE68P(c,r=>r<2&&T>=t?B3:null,T>=t-.2?10:0); li([[m3('Dix'),'10'+PC+' de 200',BLEU],[m3('deux'),' = 200'],[m3('divisé'),' ÷ 10'],[m3('vingt'),' = '],[m3('vingt'),'20',VERT]],528,540,86,{maxW:1150,lueur:T>=m3('vingt')?1:0}); }
      tab.maj(); return; }

    /* l'accroche : l'allée de l'avion */
    c.fillStyle='#e9f1f8'; c.fillRect(-120,0,1300,720); c.fillStyle='#cfdbe6'; c.fillRect(-120,118,1300,64); c.strokeStyle='#8ea0b2'; c.lineWidth=4; for(let k=0;k<6;k++){ c.beginPath(); c.roundRect(-110+k*220,122,208,56,10); c.stroke(); c.fillStyle='#8ea0b2'; c.fillRect(-26+k*220,158,40,7); } for(let k=0;k<7;k++){ c.fillStyle='#74c0fc'; c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.roundRect(-70+k*180,228,70,96,30); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-35+k*180,296,24,10,0,0,7); c.fill(); } c.fillStyle='#5c6f82'; c.fillRect(-120,640,1300,80);
    const pass=(x,peau,ch,h)=>{ c.fillStyle=h; c.beginPath(); c.roundRect(x-44,474,88,130,26); c.fill(); c.fillStyle=peau; c.beginPath(); c.arc(x,430,38,0,7); c.fill(); c.fillStyle=ch; c.beginPath(); c.arc(x,424,40,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); c.fillStyle='#212529'; for(const a of [-24,0]){ c.beginPath(); c.arc(x+a,432,4.5,0,7); c.fill(); } c.strokeStyle='#5c2d12'; c.lineWidth=3.5; c.beginPath(); c.arc(x-12,442,9,.15*Math.PI,.85*Math.PI); c.stroke(); };
    const siege=(x)=>{ c.fillStyle='#1864ab'; c.strokeStyle='#0b3558'; c.lineWidth=4; c.beginPath(); c.roundRect(x+26,400,52,236,18); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-62,572,130,64,16); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.fillRect(x+30,410,44,30); };
    [[620,'#8d5524','#1c1410','#f08c00'],[840,'#f1c9a5','#d9a441','#2f9e44'],[1060,'#c68642','#3b2314','#e64980']].forEach(([x,p,h,k])=>{ siege(x); pass(x-14,p,h,k); c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-66,566,100,16,8); c.fill(); });
    persoPE68P(c,270,735,1.16,{peau:'#f1c9a5',haut:'#1c4f9c',bas:'#16335f',cheveux:'#a5551f',coupe:'chignon',mains:[[-74,-190],[128,-300-8*Math.sin(T*3)]]}); c.fillStyle='#e03131'; c.strokeStyle='#8f1a1a'; c.lineWidth=3; c.beginPath(); c.moveTo(246,284); c.lineTo(294,284); c.lineTo(282,306); c.lineTo(300,344); c.lineTo(268,312); c.lineTo(252,342); c.lineTo(258,306); c.closePath(); c.fill(); c.stroke();
    et(m0('Mélanie'),'Mélanie',-8,62,38,ROSE); et(m0('hôtesse'),"hôtesse de l'air",262,62,38,VERT); et(m0('accueille'),'elle accueille',553,62,34,ORANGE); et(m0('explique'),'elle explique',818,62,34,ORANGE); et(m0('sert'),'elle sert',1052,62,34,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Combien de plats',n1('Combien'),n1('de'),n1('plats',2)),ph(`chauds${NBSP}?`,n1('chauds',2))],['90','30','45'],[ph('un quart : 30',p1('Un'),p1('quart'),p1('trente')-.1,p1('trente')),ph('3 × 30 = 90',p1('trois',2),p1('fois'),p1('trente',2),p1('quatre-vingt-dix')-.1,p1('quatre-vingt-dix'))]),
    question('05-question','05b-reponse','C',[ph(`Combien d'enfants${NBSP}?`,n2('Combien'),n2("d'enfants"))],['10','50','6'],[ph('60 ÷ 10 = 6',p2('soixante'),p2('divisé'),p2('dix',2),p2('six')-.1,p2('six')),ph('6 enfants',p2('six')+.2,p2('enfants'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'75&nbsp;% de 200&nbsp;:<br>comment calculer&nbsp;?');
  return { clips,FIN,titre:"Les sièges de l'hôtesse de l'air",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
