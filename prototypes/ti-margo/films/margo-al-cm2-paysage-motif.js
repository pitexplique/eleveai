/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 62 : « La vitrine de la commerçante » (micro algebre_motif), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-motif-paysage.json.
   Un L de boîtes : 3, 5, 7, puis 9 et 11 (+ 2 à chaque étape). Ce qui s'ajoute est en jaune.
   Q1 : étoiles en croix 5, 9, 13 : A 26, B 14, C 17 → C (+ 4). Q2 : escalier de cubes 1, 3, 6 : A 10, B 9, C 12 → A (+ 2, + 3, + 4).
   L'étape 4 n'est jamais dessinée pendant la question. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL62P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL62P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL62P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL62P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL62P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL62P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL62P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL62P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL62P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une BOÎTE cadeau carrée : (x, y) = le coin en haut à gauche, b = le côté ; ruban clair */
function boiteAL62P(c,x,y,b,coul,ech=1){ c.save(); c.translate(x+b/2,y+b/2); c.scale(ech,ech); const r=b/2-2; c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(2,b*.04); c.beginPath(); c.roundRect(-r,-r,2*r,2*r,b*.08); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.fillRect(-b*.07,-r+2,b*.14,2*r-4); c.fillRect(-r+2,-b*.07,2*r-4,b*.14); c.beginPath(); c.arc(0,0,b*.13,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un CUBE de bois : mêmes repères */
function cubeAL62P(c,x,y,b,coul,ech=1){ c.save(); c.translate(x+b/2,y+b/2); c.scale(ech,ech); const r=b/2-2; c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=Math.max(2.5,b*.045); c.beginPath(); c.roundRect(-r,-r,2*r,2*r,b*.1); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.6)'; c.beginPath(); c.roundRect(-r*.66,-r*.66,r*1.32,r*1.32,b*.06); c.stroke(); c.restore(); }
/* Une ÉTOILE à cinq branches, (x, y) = le centre, r = le rayon */
function etoileAL62P(c,x,y,r,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=Math.max(2,r*.1); c.lineJoin='round'; c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, q=k%2?r*.47:r; c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } c.closePath(); c.fill(); c.stroke(); }
/* Un NOUNOURS assis, (x, yBas) = le bas, h = la hauteur */
function oursAL62P(c,x,yBas,h){ const s=h/100; c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#b07a45'; c.strokeStyle='#6b4423'; c.lineWidth=3; const rond=(a,b,r,q=r)=>{ c.beginPath(); c.ellipse(a,b,r,q,0,0,7); c.fill(); c.stroke(); }; rond(-17,-88,9); rond(17,-88,9); rond(-27,-42,9,15); rond(27,-42,9,15); rond(0,-32,25,29); rond(-19,-9,13,9); rond(19,-9,13,9); rond(0,-70,24,21); c.fillStyle='#e8c79a'; c.beginPath(); c.ellipse(0,-62,10,8,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,-30,14,17,0,0,7); c.fill(); c.fillStyle='#212529'; for(const [a,b,r] of [[-9,-74,3],[9,-74,3],[0,-65,3.5]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } c.restore(); }
/* Un BALLON à trois couleurs */
function ballonAL62P(c,x,y,r){ c.lineWidth=3; c.strokeStyle='#343a40'; for(let k=0;k<6;k++){ c.fillStyle=['#e03131','#f8f9fa','#1c7ed6','#f8f9fa','#fab005','#f8f9fa'][k]; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,k*Math.PI/3-.3,(k+1)*Math.PI/3-.3); c.closePath(); c.fill(); } c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); }
/* L'ESCABEAU : (x, yBas) = le pied, h = la hauteur de la marche du haut */
function escabeauAL62P(c,x,yBas,h){ c.lineCap='round'; c.strokeStyle='#868e96'; c.lineWidth=12; c.beginPath(); c.moveTo(x-52,yBas-h); c.lineTo(x-84,yBas); c.moveTo(x+52,yBas-h); c.lineTo(x+84,yBas); c.stroke(); c.fillStyle='#fab005'; c.strokeStyle='#495057'; c.lineWidth=3; for(const [k,w] of [[1,132],[.5,152]]){ c.beginPath(); c.roundRect(x-w/2,yBas-h*k-8,w,18,5); c.fill(); c.stroke(); } }
/* une FLÈCHE droite vers la droite */
function flecheAL62P(c,x0,x1,y,coul){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1-18,y); c.stroke(); c.beginPath(); c.moveTo(x1,y); c.lineTo(x1-24,y-16); c.lineTo(x1-24,y+16); c.closePath(); c.fill(); }

FILMS['motif']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.645, '01-etapes':10.11, '02-regle':9.065, '03-continuer':9.31, '04-question':22.345, '04b-reponse':12.415, '05-question':22.605, '05b-reponse':13.07, '06-appris':11.74, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['motif'];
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
  const finTitre=m0('Manon')-.08, B0='#4dabf7', NEUF='#ffd43b';
  /* le L de l'étape n (2n + 1 boîtes) : x = la gauche, yBas = le bas, b = le côté ; haut / bout = la couleur de la dernière boîte en haut, au bout ; vu = combien de boîtes sont posées */
  const el=(c,n,x,yBas,b,{haut=B0,bout=B0,vu=99}={})=>{ const l=[[0,0]]; for(let k=1;k<=n;k++) l.push([0,k],[k,0]); l.forEach(([i,j],m)=>{ if(m<vu) boiteAL62P(c,x+i*b,yBas-(j+1)*b,b,j===n?haut:i===n?bout:B0); }); };
  /* la croix de l'étape n (4n + 1 étoiles) : p = le pas ; neuf = la couleur des quatre bouts */
  const croix=(c,n,x,y,p,neuf='#ffa94d',u=1)=>{ etoileAL62P(c,x,y,p*.55,'#ffa94d'); for(let k=1;k<=n;k++) for(const [a,b] of [[0,-1],[1,0],[0,1],[-1,0]]) etoileAL62P(c,x+a*k*p,y+b*k*p,p*.55*(k===n?u:1),k===n?neuf:'#ffa94d'); };
  /* l'escalier de l'étape n : la colonne k a k cubes ; coul(k) = sa couleur */
  const escalier=(c,n,x,yBas,b,coul)=>{ for(let k=1;k<=n;k++) for(let j=0;j<k;j++) cubeAL62P(c,x+(k-1)*b,yBas-(j+1)*b,b,coul(k)); };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL62P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL62P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('regarde')-.2,'1. je dessine les étapes']],528,150,84); li([[mA("s'ajoute")-.3,"2. qu'est-ce qui "],[mA("s'ajoute"),"s'ajoute",ORANGE],[mA("s'ajoute"),`${NBSP}?`]],528,360,84); li([[mA('trouve')-.2,'3. je continue avec la '],[mA('règle'),'même règle',VERT]],528,570,84,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : l'escalier 1, 3, 6 ; réponse : 10 */
      ardoise(c);
      if(T<r2){ const E=[[n2('un',2),n2('un',3),'1 cube'],[n2('deux'),n2('trois'),'3 cubes'],[n2('trois',2),n2('six'),'6 cubes']]; E.forEach(([t,tn,s],k)=>{ const x=[-2,190,385][k]; if(T>=t-.2) escalier(c,k+1,x-(k+1)*34,268,68,()=>'#63e6be'); et(t,'étape '+(k+1),x,322,38,NOIR); et(tn,s,x,396,38,BLEU); }); et(n2('Combien'),'étape 4 : ? cubes',XG,565,62,ROSE,{lueur:1}); }
      else { const t2=p2('deux'), t3=p2('trois'), t4=p2('quatre'), td=p2('Six'), tf=p2('dix'), tB=P2('B'), tC=P2('C'), b=74, C=['#63e6be','#74c0fc','#ffa94d',NEUF]; escalier(c,T>=t4?4:3,57,366,b,k=>(k===2&&T>=t2)||(k===3&&T>=t3)||k===4?C[k-1]:C[0]); [[t2,2],[t3,3],[t4,4]].forEach(([t,k])=>{ if(T>=t) ecrire(c,'+ '+k,57+(k-.5)*b-7,366-k*b-30,40*Math.min(1.2,zoom(T,t,.4)),C[k-1]); });
        li([[td,'6 + 4'],[tf,' = '],[tf,'10',VERT]],XG,446,78,{maxW:535,lueur:T>=tf&&T<tB?1:0}); et(tB,'✗ B : encore + 3',XG,568,50,ROUGE); et(tC,'✗ C : 6 × 2',XG,666,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : les étoiles en croix 5, 9, 13 ; réponse : 17 */
      ardoise(c);
      if(T<r1){ const p=40; [[n1('un'),n1('cinq'),1,'5',40,118,40,262],[n1('deux'),n1('neuf'),2,'9',340,118,340,262],[n1('trois'),n1('treize'),3,'13',45,458,62,646]].forEach(([t,tn,n,s,x,y,xl,yl])=>{ if(T>=t-.2) croix(c,n,x,y,p); li([[t,`étape ${n} : `],[tn,s,BLEU]],xl,yl,42); }); et(n1('Combien'),'étape 4 : ?',348,458,44,ROSE,{lueur:1}); }
      else { const t=p1('Une'), tq=p1('quatre'), td=p1('Treize'), tf=p1('dix-sept'), tA=P1('A'), tB=P1('B'), p=38; croix(c,3,XG,188,p); if(T>=t) croix(c,4,XG,188,p,NEUF,Math.min(1.15,zoom(T,t,.5))); et(r1+.1,'étape 4',14,62,42,NOIR); et(tq,'+ 4',405,62,58,ORANGE);
        li([[td,'13 + 4'],[tf,' = '],[tf,'17',VERT]],XG,437,78,{maxW:535,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : 13 × 2',XG,562,50,ROUGE); et(tB,'✗ B : 13 + 1',XG,662,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : étape 4, 9 boîtes ; étape 5, 11 boîtes */
      ardoise(c); const b=72; [[m3('quatre'),m3('sept'),m3('neuf'),4,7,9,15],[m3('cinq'),m3('neuf',2),m3('onze'),5,9,11,650]].forEach(([t,td,tf,n,a,s,x],k)=>{ if(T<t-.2) return; const neuf=T>=td+.3; el(c,n,x,470,b,{haut:NEUF,bout:NEUF,vu:neuf?99:2*n-1}); li([[t,`étape ${n} : `],[td,a+' + 2'],[tf,' = '],[tf,String(s),VERT]],[208,850][k],600,62,{maxW:566,lueur:T>=tf&&(k||T<m3('cinq'))?1:0}); }); tab.maj(); return; }

    if(T>=l1){ /* 01 et 02 : les trois L, puis ce qui change */
      ardoise(c); const b=94, X=[-50,262,680], R2=T>=l2, th=R2?m2('haut')-.2:1e9, tb=R2?m2('bout')-.2:1e9, te=R2?m2('chaque'):1e9, E=[[m1('un',2),m1('trois'),3],[m1('deux'),m1('cinq'),5],[m1('trois',2),m1('sept'),7]];
      E.forEach(([t,tn,s],k)=>{ if(T<t-.2) return; const n=k+1; el(c,n,X[k],462,b,{haut:k&&T>=th?NEUF:B0,bout:k&&T>=tb?NEUF:B0,vu:(T-t+.2)/.1}); const xl=Math.max(50,X[k]+(n+1)*b/2); et(t,'étape '+n,xl,530,50,NOIR); et(tn,s+' boîtes',xl,630,56,BLEU); });
      if(R2) [[82,178,252],[508,604,672]].forEach(([x,a,z],k)=>{ if(T>=te+k*.2+.3) flecheAL62P(c,a,z,150,NEUF); et(te+k*.2,'+ 2',x,150,66,ORANGE,{lueur:T>=m2("j'ajoute")?1:0}); });
      tab.maj(); return; }

    /* l'accroche : la boutique de jouets, Manon empile des boîtes */
    c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,590); c.fillStyle='#d9a066'; c.fillRect(-120,590,1300,130); c.strokeStyle='#b07a45'; c.lineWidth=4; c.beginPath(); for(let k=0;k<8;k++){ c.moveTo(-120+k*180,590); c.lineTo(-190+k*200,720); } c.stroke();
    c.fillStyle='#d0ebff'; c.strokeStyle='#e8590c'; c.lineWidth=14; c.beginPath(); c.rect(520,140,626,480); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(930,150); c.lineTo(1010,150); c.lineTo(860,610); c.lineTo(780,610); c.closePath(); c.fill(); c.fillStyle='#e8590c'; c.fillRect(506,604,654,26);
    { const CB=['#1c7ed6','#e03131','#2f9e44','#f08c00','#9c36b5'], P=[[0,0],[1,0],[2,0],[3,0],[0,1],[0,2],[0,3]], n=5+Math.floor(Math.min(1.99,Math.max(0,T-m0('décore'))*2.2)); P.slice(0,n).forEach(([i,j],k)=>boiteAL62P(c,565+i*96,600-(j+1)*96,96,CB[k%5])); }
    oursAL62P(c,792,502,150); ballonAL62P(c,1050,546,56); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(-100,330,300,16); c.fill(); c.stroke(); ballonAL62P(c,-40,288,40); oursAL62P(c,70,330,110); boiteAL62P(c,130,268,60,'#2f9e44');
    escabeauAL62P(c,375,700,130); persoAL62P(c,375,562,.86,{peau:'#c68642',haut:'#e64980',bas:'#364fc7',tablier:'#fff3bf',cheveux:'#2b1a10',coupe:'queue',mains:[[-92,-205],[118,-282]]}); boiteAL62P(c,462,292,64,'#f08c00');
    et(m0('Manon'),'Manon',0,66,42,ROSE); et(m0('commerçante'),'commerçante',243,66,38,VERT); et(m0('commande')-.1,'elle commande',526,66,31,ORANGE); et(m0('décore')-.1,'elle décore',762,66,31,ORANGE); et(m0('conseille')-.1,'elle conseille',982,66,31,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph("Combien d'étoiles",n1('Combien'),n1('Combien')+.3),ph(`à l'étape 4${NBSP}?`,n1('à'),n1("l'étape"),n1('quatre'))],['26','14','17'],[ph('13 + 4 = 17',p1('Treize'),p1('plus',3),p1('quatre',2),p1('dix-sept')),ph('17 étoiles',p1('dix-sept')+.4)]),
    question('05-question','05b-reponse','A',[ph('Combien de cubes',n2('Combien'),n2('Combien')+.3),ph(`à l'étape 4${NBSP}?`,n2('à'),n2("l'étape"),n2('quatre'))],['10','9','12'],[ph('6 + 4 = 10',p2('Six'),p2('plus',2),p2('quatre',2),p2('dix')),ph('10 cubes',p2('cubes'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'3, 5, 7…<br>combien de boîtes<br>à l’étape 5&nbsp;?');
  return { clips,FIN,titre:"La vitrine de la commerçante",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
