/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 69 : « Les soldes du brocanteur » (micro pourcentage_probleme), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-probleme-paysage.json.
   Une lampe à 80 €, − 25 % : 80 ÷ 4 = 20 €, puis 80 − 20 = 60 € (l'ancien prix n'est barré qu'à ce moment).
   Q1 : 120 €, − 10 % : A 110 €, B 108 €, C 132 € → B. Q2 : 60 disques, 75 % vendus, il en reste ? A 25, B 45, C 15 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE69P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE69P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE69P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE69P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE69P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE69P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE69P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE69P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE69P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* La LAMPE ancienne : (x, yBas) = le milieu du pied, s = l'échelle (≈ 300 px de haut à s = 1) */
function lampePE69P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#c9972b'; c.strokeStyle='#6b4a0e'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,-22,140,22,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-22,-22); c.bezierCurveTo(-64,-70,-40,-110,-14,-130); c.lineTo(14,-130); c.bezierCurveTo(40,-110,64,-70,22,-22); c.closePath(); c.fill(); c.stroke(); c.fillRect(-8,-170,16,42); c.strokeRect(-8,-170,16,42); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-20,-78,7,22,.2,0,7); c.fill(); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-52,-300); c.lineTo(52,-300); c.lineTo(108,-165); c.lineTo(-108,-165); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.4)'; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(a*70,-298); c.lineTo(a*150,-167); c.stroke(); } c.strokeStyle='#ffd43b'; c.lineWidth=7; for(let k=0;k<11;k++){ c.beginPath(); c.moveTo(-100+k*20,-163); c.lineTo(-100+k*20,-150); c.stroke(); } c.restore(); }
/* Le FAUTEUIL : (x, yBas) = le milieu du bas, s = l'échelle (≈ 260 px de haut à s = 1) */
function fauteuilPE69P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#7a4f24'; for(const a of [-92,72]) c.fillRect(a,-34,20,34); c.fillStyle='#2f7d5b'; c.strokeStyle='#14432f'; c.lineWidth=5; c.beginPath(); c.moveTo(-92,-70); c.lineTo(-92,-200); c.quadraticCurveTo(-80,-262,0,-262); c.quadraticCurveTo(80,-262,92,-200); c.lineTo(92,-70); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; for(const [a,b] of [[-44,-212],[0,-224],[44,-212],[-24,-172],[24,-172]]){ c.beginPath(); c.arc(a,b,6,0,7); c.fill(); } c.fillStyle='#3a9970'; c.beginPath(); c.roundRect(-84,-122,168,50,18); c.fill(); c.stroke(); c.fillStyle='#2f7d5b'; c.beginPath(); c.roundRect(-100,-76,200,46,10); c.fill(); c.stroke(); for(const s1 of [-1,1]){ c.beginPath(); c.roundRect(s1*104-26,-152,52,122,22); c.fill(); c.stroke(); } c.restore(); }
/* Un DISQUE (vinyle) : (x, y) = le centre, r = le rayon */
function vinylePE69P(c,x,y,r,k){ c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(1.5,r*.08); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle=k; c.beginPath(); c.arc(x,y,r*.42,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r*.1,0,7); c.fill(); }
/* Une ÉTIQUETTE de prix : (x, y) = le milieu ; barre = 0 à 1 : le trait rouge qui la barre */
function prixPE69P(c,txt,x,y,w,h,k,barre=0){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2-h*.35,y); c.lineTo(x-w/2,y-h/2); c.lineTo(x+w/2,y-h/2); c.lineTo(x+w/2,y+h/2); c.lineTo(x-w/2,y+h/2); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.arc(x-w/2-h*.06,y,h*.07,0,7); c.fill(); ecrire(c,txt,x+h*.06,y+h*.04,h*.66,k); if(barre>0){ c.strokeStyle='#e03131'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.44,y+h*.34); c.lineTo(x-w*.44+w*.9*barre,y+h*.34-h*.68*barre); c.stroke(); } }

FILMS['pourcentage-probleme']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.325, '01-prix':8.15, '02-reduction':12.265, '03-nouveau-prix':7.81, '04-question':18.665, '04b-reponse':13.675, '05-question':18.54, '05b-reponse':13.49, '06-appris':12.795, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-probleme'];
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
  const finTitre=m0('Thibault')-.08, PC=NBSP+'%', EU=NBSP+'€', LAB=['#e64980','#f08c00','#1c7ed6','#2f9e44'];

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE69P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE69P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA("D'abord"),'1. je calcule '],[mA('pourcentage'),'le pourcentage',BLEU]],528,150,78,{maxW:1150}); li([[mA('prix'),'2. prix baissé : '],[mA("l'enlève"),"j'enlève",ORANGE]],528,360,78,{maxW:1150}); li([[mA('relis')-.2,'3. je relis '],[mA('question')-.1,'la question',VERT]],528,570,78,{maxW:1150}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 60 disques, 75 % vendus ; réponse : il en reste 15 */
      ardoise(c);
      if(T<r2){ for(let k=0;k<9;k++) vinylePE69P(c,50+k*39,120,62,LAB[k%4]); c.fillStyle='#c98f52'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.rect(-40,130,490,150); c.fill(); c.stroke(); for(const y of [180,230]){ c.beginPath(); c.moveTo(-40,y); c.lineTo(450,y); c.stroke(); } et(n2('soixante'),'60 disques',XG,206,62,BLEU); et(n2('soixante-quinze'),'75'+PC+' vendus',XG,410,68,ORANGE); et(n2('Combien'),'il en reste : ?',XG,580,68,ROSE,{lueur:1}); }
      else { const t=p2('reste'), tq=p2('quart'), tf=p2('quinze'), tA=P2('A'); for(let g=0;g<4;g++){ const x=-58+g*134, on=g===3, e=on?0:entreE(T,t+g*.15,t+.6+g*.15); c.save(); c.globalAlpha=1-.72*e; c.fillStyle=on&&T>=tq?'rgba(105,219,124,.55)':'rgba(255,255,255,.14)'; c.strokeStyle=on&&T>=tq?'#8ce99a':'#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(x,24,126,214,14); c.fill(); c.stroke(); for(let k=0;k<15;k++) vinylePE69P(c,x+25+(k%3)*38,50+Math.floor(k/3)*40,17,LAB[g]); c.restore(); }
        li([[p2('vingt-cinq'),'il reste '],[p2('vingt-cinq'),'25'+PC,ORANGE]],XG,292,48); li([[p2('soixante'),'60 ÷ 4'],[tf,' = '],[tf,'15',VERT]],XG,400,62,{lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : 25'+PC+',','pas 25 disques'],XG,522,46,ROUGE); et(P2('B'),'✗ B : les disques vendus',XG,658,44,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 120 €, − 10 % ; réponse : 108 € */
      ardoise(c);
      if(T<r1){ fauteuilPE69P(c,60,345,1.15); if(T>=n1('cent')) prixPE69P(c,'120'+EU,370,130,200,96,'#1c7ed6'); et(n1('dix'),'− 10'+PC,372,280,60,ORANGE); et(n1('Quel'),'nouveau prix : ?',XG,520,62,ROSE,{lueur:1}); }
      else { const tf=p1('cent',4), tA=P1('A'); fauteuilPE69P(c,30,180,.6); prixPE69P(c,'120'+EU,330,100,190,90,'#1c7ed6',entreE(T,tf,tf+.4)); li([[p1('cent',2),'120 ÷ 10'],[p1('douze'),' = '],[p1('douze'),'12'+EU,ORANGE]],XG,255,60,{maxW:540}); li([[p1('cent',3),'120'],[p1('moins'),' − '],[p1('moins'),'12',ORANGE],[tf,' = '],[tf,'108'+EU,VERT]],XG,380,60,{maxW:540,lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : 10'+EU,'au lieu de 10'+PC],XG,512,48,ROUGE); et(P1('C'),'✗ C : ajouté !',XG,650,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 : la lampe à 80 €, − 25 % */
      ardoise(c); const N=T>=l3?3:T>=l2?2:1, tn=m3('soixante'); lampePE69P(c,90,640,1.25);
      if(N===1){ if(T>=m1('quatre-vingts')) prixPE69P(c,'80'+EU,440,200,240,130,'#1c7ed6'); et(m1('vingt-cinq'),'− 25'+PC,850,200,120,ORANGE); et(m1('Quel'),'nouveau prix : ?',720,480,96,ROSE,{lueur:1}); }
      if(N===2){ const t=m2('quart'), tv=m2('vingt'); et(m2('Première'),['étape 1 :','la réduction'].join(' '),720,80,68,NOIR); for(let k=0;k<4;k++){ c.fillStyle=k===3&&T>=t?'#ffa94d':'#a5d8ff'; c.fillRect(360+k*180,160,180,110); if(T>=tv+k*.12) ecrire(c,'20'+EU,450+k*180,218,58,'#212529'); } c.strokeStyle='#f8f9fa'; c.lineWidth=6; if(T>=t-.2) for(let k=0;k<4;k++) c.strokeRect(360+k*180,160,180,110); else c.strokeRect(360,160,720,110); if(T<t-.2) ecrire(c,'80'+EU,720,218,72,'#212529'); li([[m2('vingt-cinq'),'25'+PC+' de 80',BLEU],[m2('quatre-vingts'),' = 80'],[m2('divisé'),' ÷ 4'],[tv,' = '],[tv,'20'+EU,ORANGE]],720,390,74,{maxW:820,lueur:T>=tv&&T<m2('Attention')?1:0}); et(m2('Attention'),'pas encore le nouveau prix !',720,575,56,ROUGE,{lueur:1}); }
      if(N===3){ et(m3('Deuxième'),"étape 2 : j'enlève la réduction",720,80,60,NOIR,{maxW:840}); prixPE69P(c,'80'+EU,470,240,220,118,'#1c7ed6',entreE(T,tn,tn+.4)); et(m3('réduction'),'− 25'+PC,850,240,76,ORANGE); li([[m3('Quatre-vingts'),'80'],[m3('moins'),' − '],[m3('moins'),'20',ORANGE],[tn,' = '],[tn,'60'+EU,VERT]],720,410,86); if(T>=tn){ const z=zoom(T,tn,.4); c.save(); c.translate(720,590); c.scale(z,z); c.translate(-720,-590); prixPE69P(c,'60'+EU,720,590,330,170,'#2b8a3e'); c.restore(); } }
      tab.maj(); return; }

    /* l'accroche : la boutique du brocanteur */
    c.fillStyle='#f3e3c8'; c.fillRect(-120,0,1300,720); c.fillStyle='#a8743f'; c.fillRect(-120,640,1300,80); c.fillStyle='#8a5a2b'; c.fillRect(560,330,600,16); c.fillRect(-120,330,330,16);
    { /* l'horloge */ c.fillStyle='#7a4f24'; c.strokeStyle='#4a2d12'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,150,140,180,[60,60,8,8]); c.fill(); c.stroke(); c.fillStyle='#fff9db'; c.beginPath(); c.arc(0,215,46,0,7); c.fill(); c.stroke(); c.strokeStyle='#212529'; c.beginPath(); c.moveTo(0,215); c.lineTo(0,182); c.moveTo(0,215); c.lineTo(24,226); c.stroke(); c.strokeStyle='#ffd43b'; const a=.35*Math.sin(T*4); c.beginPath(); c.moveTo(0,266); c.lineTo(Math.sin(a)*40,266+Math.cos(a)*40); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(Math.sin(a)*42,266+Math.cos(a)*42,10,0,7); c.fill(); }
    { /* la vieille radio */ c.fillStyle='#b5651d'; c.strokeStyle='#5c2d0c'; c.lineWidth=5; c.beginPath(); c.roundRect(600,210,190,120,24); c.fill(); c.stroke(); c.fillStyle='#f3d9a4'; c.beginPath(); c.arc(655,270,36,0,7); c.fill(); c.stroke(); for(const b of [-14,0,14]){ c.beginPath(); c.moveTo(626,270+b); c.lineTo(684,270+b); c.stroke(); } c.fillStyle='#fff9db'; c.fillRect(706,236,66,26); c.strokeRect(706,236,66,26); for(const a of [720,758]){ c.fillStyle='#212529'; c.beginPath(); c.arc(a,296,11,0,7); c.fill(); } }
    { /* le tableau */ c.fillStyle='#c9972b'; c.strokeStyle='#6b4a0e'; c.lineWidth=4; c.beginPath(); c.rect(850,150,170,130); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.fillRect(868,168,134,94); c.fillStyle='#51a84b'; c.beginPath(); c.moveTo(868,262); c.lineTo(868,236); c.quadraticCurveTo(910,200,950,234); c.quadraticCurveTo(980,216,1002,232); c.lineTo(1002,262); c.closePath(); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(976,190,12,0,7); c.fill(); }
    { /* la bouilloire en cuivre */ c.fillStyle='#d9773b'; c.strokeStyle='#7a3510'; c.lineWidth=5; c.beginPath(); c.arc(1098,290,40,Math.PI*.85,Math.PI*2.15); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(1062,296); c.lineTo(1038,262); c.stroke(); c.beginPath(); c.arc(1098,262,34,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
    fauteuilPE69P(c,960,680,1.1);
    persoPE69P(c,330,760,1.14,{peau:'#8d5524',haut:'#c92a2a',bas:'#343a40',cheveux:'#1c1410',tablier:'#5c7a3a',mains:[[-72,-190],[118+10*Math.sin(T*6),-216+6*Math.cos(T*6)]]}); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(330,232,52,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(370,234,48,11,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#c98f52'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.rect(220,610,470,130); c.fill(); c.stroke(); c.beginPath(); c.rect(200,588,510,26); c.fill(); c.stroke(); lampePE69P(c,560,588,.86); c.fillStyle='#fff3bf'; c.strokeStyle='#adb5bd'; c.lineWidth=3; { const x=474+11*Math.sin(T*6), y=514+7*Math.cos(T*6); c.beginPath(); c.roundRect(x-20,y-18,56,38,12); c.fill(); c.stroke(); }
    et(m0('Thibault'),'Thibault',0,62,40,ROSE); et(m0('brocanteur'),'brocanteur',240,62,40,VERT); et(m0('cherche'),'il cherche',498,62,36,ORANGE); et(m0('nettoie'),'il nettoie',720,62,36,ORANGE); et(m0('revend'),'il revend',930,62,36,ORANGE); et(m0('soldes'),'SOLDES',768,420,34,ROUGE,{lueur:1});
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph('Quel est le',n1('Quel'),n1('est'),n1('le',2)),ph(`nouveau prix${NBSP}?`,n1('nouveau'),n1('prix',2))],['110'+EU,'108'+EU,'132'+EU],[ph('10'+PC+' : 12'+EU,p1('Dix'),p1('douze')-.1,p1('douze')),ph('120 − 12 = 108',p1('cent',3),p1('moins'),p1('douze',2),p1('cent',4)-.1,p1('cent',4))]),
    question('05-question','05b-reponse','C',[ph('Combien de disques',n2('Combien'),n2('de'),n2('disques',2)),ph(`lui reste-t-il${NBSP}?`,n2('lui'),n2('reste-t-il'))],['25','45','15'],[ph('il reste 25'+PC,p2('Il'),p2('reste'),p2('vingt-cinq')),ph('60 ÷ 4 = 15',p2('soixante'),p2('soixante')+.2,p2('soixante')+.3,p2('quinze')-.1,p2('quinze'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'80&nbsp;€, − 25&nbsp;%&nbsp;:<br>quel est le<br>nouveau prix&nbsp;?');
  return { clips,FIN,titre:"Les soldes du brocanteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
