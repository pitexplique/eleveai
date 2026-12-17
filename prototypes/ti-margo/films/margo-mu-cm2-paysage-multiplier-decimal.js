/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 25 : « Les filets de l'épicière » (micro multiplication_decimale_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-decimal-paysage.json.
   6 filets de 2,75 kg : 275 × 6 = 1 650 sans la virgule, puis 2 chiffres après la virgule : 16,50 = 16,5 kg.
   Q1 : 3,4 × 8 ? A 272, B 2,72, C 27,2 → C. Q2 : 4,65 × 7 ? A 28,25, B 32,55, C 3,255 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU25P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU25P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU25P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU25P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU25P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU25P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU25P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU25P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La MULTIPLICATION POSÉE, chiffre par chiffre, au rythme de la voix : xU = le milieu de la colonne des unités, y0 = le milieu de la 1re rangée, t = la hauteur des chiffres ;
   els = [[instant, 'signe', colonne (0 = unités, 1 = dizaines…), rangée, {coul, k (échelle), fin (instant où il s'efface), vers (colonne), dy}], …] ; barres = [[instant, rangée sous laquelle elle passe], …] ; n = nombre de colonnes ;
   prises = [[t0, t1, colonne, rangée haute, rangée basse], …] : les chiffres que l'on multiplie s'éclairent */
function poseeMU25P(c,T,xU,y0,t,els,{barres=[],n=4,prises=[]}={}){ const p=t*.76, X=k=>xU-k*p, Y=r=>y0+r*t*1.04;
  for(const [a,b,k,r0,r1] of prises) if(T>=a&&T<b){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(X(k)-p*.5,Y(r0)-t*.5,p,(r1-r0)*t*1.04+t,t*.16); c.fill(); }
  for(const [a,r] of barres) if(T>=a){ const u=Math.min(1,(T-a)/.35); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t*.065); c.lineCap='round'; c.beginPath(); c.moveTo(X(n-1)-p*.5,Y(r)+t*.53); c.lineTo(X(n-1)-p*.5+n*p*u,Y(r)+t*.53); c.stroke(); }
  for(const [a,s,k,r,{coul=CRAIE.blanc,k:e=1,fin=1e9,dy=0}={}] of els) if(T>=a&&T<fin+.5){ c.save(); c.globalAlpha=T<fin?1:Math.max(0,1-(T-fin)/.5); ecrire(c,s,X(k),Y(r)+dy*t,t*e*Math.min(1.25,zoom(T,a,.45)),coul); c.restore(); }
  return {X,Y}; }
/* Les chiffres d'un nombre rangés dans la posée, des unités vers la gauche ; pas = l'écart entre deux chiffres (0 : tous ensemble) */
const nombreMU25P=(t,s,r,o={},pas=0)=>[...s].reverse().map((ch,k)=>[t+k*pas,ch,k,r,o]);
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieMU25P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteMU25P(c,txt,0,0,taille,'','',false); texteMU25P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU25P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une ORANGE, (x, y) = le centre */
function orangeMU25P(c,x,y,r){ c.fillStyle='#ff922b'; c.strokeStyle='#b35309'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(x-r*.35,y-r*.38,r*.2,0,7); c.fill(); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x+r*.1,y-r*.72,r*.15,0,7); c.fill(); }
/* Un FILET d'oranges : (x, yBas) = le milieu du bas, w = la largeur ; txt = son étiquette */
function filetMU25P(c,x,yBas,w,txt=null){ const r=w*.2; for(const [a,b] of [[-.27,-.18],[.02,-.17],[.29,-.19],[-.15,-.45],[.15,-.46],[-.28,-.7],[.02,-.74],[.29,-.69],[0,-.98]]) orangeMU25P(c,x+a*w,yBas+b*w,r); const L=()=>{ c.beginPath(); c.moveTo(x-w*.07,yBas-w*1.36); c.quadraticCurveTo(x-w*.66,yBas-w*.95,x-w*.5,yBas-w*.16); c.quadraticCurveTo(x,yBas+w*.12,x+w*.5,yBas-w*.16); c.quadraticCurveTo(x+w*.66,yBas-w*.95,x+w*.07,yBas-w*1.36); c.closePath(); };
  c.save(); L(); c.clip(); c.strokeStyle='rgba(201,42,42,.6)'; c.lineWidth=Math.max(1.6,w*.012); c.beginPath(); for(let k=-8;k<12;k++){ c.moveTo(x-w+k*w*.17,yBas+w*.1); c.lineTo(x-w+k*w*.17+w*1.1,yBas-w*1.5); c.moveTo(x+w-k*w*.17,yBas+w*.1); c.lineTo(x+w-k*w*.17-w*1.1,yBas-w*1.5); } c.stroke(); c.restore(); c.strokeStyle='#c92a2a'; c.lineWidth=Math.max(2.5,w*.022); L(); c.stroke(); c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(x-w*.12,yBas-w*1.42,w*.24,w*.1,w*.03); c.fill();
  if(txt){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.46,yBas-w*.62,w*.92,w*.32,w*.05); c.fill(); c.stroke(); c.font='800 100px "Segoe UI"'; ecrire(c,txt,x,yBas-w*.45,Math.min(w*.24,w*82/c.measureText(txt).width),'#212529'); } }
/* Un CAGEOT de fruits vu de face : (x, yBas), w = la largeur ; fruits = leur couleur */
function cageotMU25P(c,x,yBas,w,coul,bord,r=17){ const n=Math.floor(w/(r*1.9)); for(let j=0;j<2;j++) for(let i=0;i<n-j;i++){ c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=2.5; c.beginPath(); c.arc(x+(i-(n-j-1)/2)*r*1.9,yBas-w*.3-r*.3-j*r*1.4,r,0,7); c.fill(); c.stroke(); } for(let k=0;k<3;k++){ c.fillStyle=k%2?'#d9a066':'#e3b27a'; c.strokeStyle='#7a4a1d'; c.lineWidth=3.5; c.beginPath(); c.roundRect(x-w/2,yBas-w*.3+k*w*.105,w,w*.09,4); c.fill(); c.stroke(); } c.fillStyle='#c98b4b'; c.fillRect(x-w/2+3,yBas-w*.3,w*.06,w*.3); c.fillRect(x+w/2-w*.06-3,yBas-w*.3,w*.06,w*.3); }
/* Une BALANCE d'épicerie : (x, yBas) ; txt = ce qu'elle affiche */
function balanceMU25P(c,x,yBas,w,txt){ c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w*.34,yBas-w*.4); c.lineTo(x+w*.34,yBas-w*.4); c.lineTo(x+w*.44,yBas); c.lineTo(x-w*.44,yBas); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w/2,yBas-w*.5,w,w*.09,8); c.fill(); c.stroke(); c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(x-w*.28,yBas-w*.31,w*.56,w*.22,6); c.fill(); if(txt) ecrire(c,txt,x,yBas-w*.195,w*.14,'#8ce99a'); }
/* Une paire de CERISES, (x, y) = le haut des queues */
function cerisesMU25P(c,x,y,r){ c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(3,r*.16); c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x-r*.9,y+r*.9,x-r*.9,y+r*2); c.moveTo(x,y); c.quadraticCurveTo(x+r*.9,y+r*.8,x+r*1,y+r*2.2); c.stroke(); for(const [a,b] of [[-.9,2.6],[1,2.8]]){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x+a*r,y+b*r,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(x+a*r-r*.35,y+b*r-r*.35,r*.2,0,7); c.fill(); } }

FILMS['multiplier-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.38, '01-poser':9, '02-sans-virgule':7.04, '03-virgule':10.035, '04-question':18.365, '04b-reponse':15.35, '05-question':23.15, '05b-reponse':17.14, '06-appris':15.875, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-decimal'];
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
  const finTitre=m0('Sarah')-.08, RET={coul:CRAIE.faux,k:.52,dy:.1}, OK={coul:CRAIE.ok}, VG={coul:CRAIE.faux,k:1.15};
  const sarah=(c,x,y,s,mains)=>persoMU25P(c,x,y,s,{peau:'#8d5a35',haut:'#fff3bf',bas:'#364fc7',tablier:'#2f9e44',cheveux:'#1c1410',coupe:'long',mains});
  /* 2,75 × 6 : la même posée pendant toute la leçon (la virgule s'efface, puis revient dans le résultat) */
  const pose275=(c,T)=>{ const t=m1('deux',2), t6=m1('six',2), ts=m2('sans'), tr=m2('mille'), tv=m3('Seize');
    return poseeMU25P(c,T,270,205,132,[...nombreMU25P(t,'275',0),[t,',',1.5,0,{...VG,fin:ts}],[t6-.3,'×',3,1,{coul:CRAIE.jaune}],[t6,'6',0,1],[tr-1.2,'3',1,-1,RET],[tr-.8,'4',2,-1,RET],...nombreMU25P(tr,'1650',2,OK,.22),[tv,',',1.5,2,VG]],{n:4,barres:[[t6+.5,1]],prises:[[m2('deux'),tr+.9,0,1,1]]}); };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU25P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU25P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const G=(t,n,txt,y,coul=CRAIE.blanc)=>{ if(T>=t){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-50,y,44,0,7); c.fill(); ecrire(c,n,-50,y+3,56,'#1f3b2c'); } craieMU25P(c,T,t,txt,20,y,60,coul,1130); };
      G(mA('je'),'1','je calcule sans la virgule',155); G(mA('Puis'),'2','autant de chiffres après la virgule',300); craieMU25P(c,T,mA('que')-.1,'que dans le décimal',20,385,60,CRAIE.blanc);
      li([[mA('Deux'),'2,75 × 6'],[mA('seize'),' = '],[mA('seize'),'16,5',VERT]],528,570,116,{lueur:T>=mA('seize')?1:0}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 7 kg de cerises à 4,65 € le kilo ; réponse : 32,55 € */
      ardoise(c);
      if(T<r2){ const t=n2('cerises'); for(let k=0;k<18;k++) if(T>=t-.3) cerisesMU25P(c,-40+(k%6)*98+(Math.floor(k/6)%2)*18,150+Math.floor(k/6)*70,17); if(T>=t-.3) cageotMU25P(c,XG,505,590,'#e03131','#8f1d1d',25); et(n2('sept'),'7 kg de cerises',XG,65,60,ROUGE); et(n2('quatre'),'4,65 € le kilo',XG,425,56,BLEU); if(T>=n2('Combien')) li([[n2('Combien'),'4,65 × 7 = ?',ROSE]],XG,630,84,{lueur:1}); }
      else { const t=p2('Quatre'), t7=p2('sept'), tr=p2('trois'), tv=p2('Deux'), tf=p2('trente-deux'), tA=P2('A'), tC=P2('C');
        poseeMU25P(c,T,325,213,96,[...nombreMU25P(r2,'465',0),...nombreMU25P(t7,'7',1),[t7-.2,'×',3,1,{coul:CRAIE.jaune}],[p2('retenues')-.2,'3',1,-1,RET],[p2('retenues')+.2,'4',2,-1,RET],...nombreMU25P(tr,'3255',2,OK,.22),[tf,',',1.5,2,VG]],{n:4,barres:[[t7+.4,1]],prises:[[t7,tr+.9,0,1,1]]});
        li([[t,'465 × 7'],[tr,` = 3${NBSP}255`]],XG,42,48); if(T<tA) et(tv,['2 chiffres','après la virgule'],XG,531,46,ROUGE);
        et(tf,'32,55 €',XG,T<tA?660:506,54,VERT,{lueur:T<tA?1:0}); et(tA,'✗ A : retenues oubliées',XG,594,44,ROUGE,{maxW:556}); et(tC,'✗ C : virgule trop tôt',XG,674,44,ROUGE,{maxW:556}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 8 gros filets de 3,4 kg ; réponse : 27,2 */
      ardoise(c);
      if(T<r1){ const t8=n1('huit'); if(T<t8-.1) filetMU25P(c,XG,520,255,T>=n1('trois')?`3,4${NBSP}kg`:null); else for(let k=0;k<8;k++) if(T>=t8-.1+k*.07) filetMU25P(c,-28+(k%4)*155,335+Math.floor(k/4)*205,130,`3,4${NBSP}kg`); li([[n1('gros'),'1 gros filet'],[n1('trois'),' : 3,4 kg']],XG,65,56,{coul:BLEU,maxW:580}); if(T>=t8) li([[t8,'3,4 × 8 = ?',ROSE]],XG,635,84,{lueur:1}); }
      else { const t=p1('Trente-quatre'), tr=p1('deux'), t3=p1('Trois'), tf=p1('vingt-sept'), tA=P1('A'), tB=P1('B'); poseeMU25P(c,T,270,118,100,[...nombreMU25P(t,'34',0),...nombreMU25P(p1('huit'),'8',1),[p1('huit')-.2,'×',2.1,1,{coul:CRAIE.jaune}],[tr-.4,'3',1,-.95,RET],...nombreMU25P(tr,'272',2,OK,.2),[tf,',',.5,2,VG]],{n:3,barres:[[p1('huit')+.4,1]]});
        if(T>=t3&&T<tA){ li([[t3,'3,4 : '],[p1('un'),'1 chiffre',ROUGE]],XG,426,56); et(p1('un'),'après la virgule',XG,524,56,ROUGE); } et(tf,'27,2 kg',XG,T<tA?636:426,T<tA?66:58,VERT,{lueur:T<tA?1:0}); et(tA,'✗ A : virgule oubliée',XG,534,50,ROUGE,{maxW:556}); et(tB,['✗ B : 2 chiffres','après la virgule'],XG,648,44,ROUGE); }
      tab.maj(); return; }

    if(T>=m1('Je')-.15){ /* 01 (fin), 02, 03 : je pose, sans la virgule, puis je la replace */
      ardoise(c); pose275(c,T); const tr=m2('mille'), tv=m3('Seize');
      if(T<l2) li([[m1('deux',2),'2,75 × 6 filets']],860,205,72,{coul:BLEU,maxW:590});
      else if(T<l3){ et(m2('sans'),['sans la virgule'],860,130,66,ORANGE); li([[m2('deux'),'275 × 6'],[tr,' = '],[tr,`1${NBSP}650`,VERT]],860,330,92,{maxW:590,lueur:T>=tr?1:0}); }
      else { li([[m2('deux'),`275 × 6 = 1${NBSP}650`]],860,90,66,{maxW:590}); if(T>=l3) li([[l3+.05,'2,75 : '],[m3('deux',2),'2 chiffres',ROUGE]],852,235,70,{maxW:575}); et(m3('après'),'après la virgule',860,355,66,ROUGE); li([[tv,'16,50'],[m3('seize',2),' = '],[m3('seize',2),'16,5',VERT],[m3('kilos'),' kg',VERT]],852,555,94,{maxW:575,lueur:T>=m3('seize',2)?1:0}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01 : un filet, puis six filets */
      ardoise(c); const t6=m1('Six'); if(T<t6-.1){ filetMU25P(c,528,640,330,T>=m1('deux')?`2,75${NBSP}kg`:null); li([[l1+.1,'1 filet'],[m1('deux'),' : 2,75 kg']],528,90,84,{coul:BLEU}); }
      else { for(let k=0;k<6;k++) if(T>=t6-.1+k*.09) filetMU25P(c,18+k*204,545,176,`2,75${NBSP}kg`); et(t6,'6 filets',528,110,90,ORANGE); if(T>=t6+.5) et(t6+.5,`combien de kilos${NBSP}?`,528,645,60,ROSE); } tab.maj(); return; }

    /* l'accroche : la petite épicerie, Sarah remplit un filet et le pèse */
    c.fillStyle='#fff3d6'; c.fillRect(-120,0,1300,560); c.fillStyle='#d9b27c'; c.fillRect(-120,560,1300,160); for(const y of [300,440]){ c.fillStyle='#a66f3d'; c.fillRect(-120,y,370,16); for(let k=0;k<6;k++){ const x=-92+k*58; c.fillStyle=['#e03131','#1c7ed6','#fcc419','#2f9e44','#e8590c','#7048e8'][(k+(y>300?3:0))%6]; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-20,y-70,40,70,8); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-18,y-48,36,24); } }
    for(let k=0;k<14;k++){ c.fillStyle=k%2?'#2f9e44':'#fff'; c.beginPath(); c.moveTo(-120+k*93,0); c.lineTo(-27+k*93,0); c.lineTo(-27+k*93,22); c.arc(-73.5+k*93,22,46.5,0,Math.PI); c.closePath(); c.fill(); }
    cageotMU25P(c,20,690,250,'#ff922b','#b35309',20); cageotMU25P(c,1030,690,270,'#e03131','#8f1d1d',20); cageotMU25P(c,1030,585,240,'#94d82d','#5c940d',20);
    { const u=.5+.5*Math.sin(T*1.5); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; sarah(c,430,706,1.06,[[-92,-250-u*12],[152,-300]]); c.beginPath(); c.roundRect(560,588,300,120,8); c.fill(); c.stroke(); balanceMU25P(c,710,588,210,null); filetMU25P(c,710,484,118,null); orangeMU25P(c,332,430-u*14,22); }
    et(m0('Sarah'),'Sarah',370,130,62,BLEU); et(m0('épicière'),'épicière',668,130,58,VERT); if(T>=m0('filets')-.2) et(m0('filets')-.2,['des filets',"d'oranges"],1000,235,56,ORANGE); else et(m0('pèse'),['elle pèse','les fruits'],1000,235,56,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Combien pèsent',n1('Combien'),n1('pèsent')),ph(`8 gros filets${NBSP}?`,n1('huit'),n1('gros',2),n1('filets'))],['272','2,72','27,2'],[ph('34 × 8 = 272,',p1('Trente-quatre'),p1('fois'),p1('huit'),p1('deux')),ph('puis la virgule : 27,2',p1('virgule',2),p1('virgule',2),p1('virgule',2),p1('virgule',2),p1('vingt-sept'))]),
    question('05-question','05b-reponse','B',[ph('Combien paie',n2('Combien'),n2('paie-t-il')),ph(`le restaurant${NBSP}?`,n2('le',2),n2('restaurant',2))],['28,25','32,55','3,255'],[ph(`465 × 7 = 3${NBSP}255,`,p2('Quatre'),p2('fois'),p2('sept'),p2('trois')),ph('puis la virgule : 32,55',p2('virgule'),p2('virgule'),p2('virgule'),p2('virgule'),p2('trente-deux'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'2,75 × 6&nbsp;?<br>D’abord sans<br>la virgule&nbsp;!');
  return { clips,FIN,titre:"Les filets de l'épicière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
