/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — PAYSAGE 70 : « Le sondage de l'enquêtrice » (micro pourcentage_defi), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-defi-paysage.json.
   200 personnes : voiture 50 %, bus 25 %, vélo 100 − 75 = 25 %, donc 200 ÷ 4 = 50 personnes.
   Q1 : 30 sur 50 : A 30 %, B 80 %, C 60 % → C (× 2). Q2 : 20 personnes = 25 % : A 80, B 5, C 45 → A (4 × 20).
   Disque exact (50 / 25 / 25). Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PE70P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE70P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE70P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE70P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE70P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE70P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE70P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE70P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPE70P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une PART de disque, de a à b (en tours, à partir du haut, dans le sens des aiguilles) */
function partPE70P(c,x,y,r,a,b,k){ c.fillStyle=k; c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a*2*Math.PI-Math.PI/2,b*2*Math.PI-Math.PI/2); c.closePath(); c.fill(); c.stroke(); }
/* Une petite PERSONNE : (x, yBas), h = la hauteur */
function pionPE70P(c,x,yBas,h,k){ c.fillStyle=k; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=2; c.beginPath(); c.roundRect(x-h*.24,yBas-h*.6,h*.48,h*.6,[h*.22,h*.22,4,4]); c.fill(); c.stroke(); c.beginPath(); c.arc(x,yBas-h*.78,h*.2,0,7); c.fill(); c.stroke(); }
/* Un petit VÉLO : (x, y) = le milieu, r = le rayon d'une roue */
function veloPE70P(c,x,y,r,k){ c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(2.5,r*.16); c.lineCap='round'; c.lineJoin='round'; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*r*1.35,y+r*.35,r,0,7); c.stroke(); } c.strokeStyle=k; c.lineWidth=Math.max(3,r*.22); c.beginPath(); c.moveTo(x-r*1.35,y+r*.35); c.lineTo(x-r*.5,y-r*.75); c.lineTo(x+r*.95,y-r*.75); c.lineTo(x,y+r*.35); c.closePath(); c.moveTo(x-r*.5,y-r*.75); c.lineTo(x,y+r*.35); c.moveTo(x+r*1.35,y+r*.35); c.lineTo(x+r*.85,y-r*1.1); c.lineTo(x+r*1.2,y-r*1.2); c.moveTo(x-r*.6,y-r*.75); c.lineTo(x-r*.6,y-r*1.05); c.moveTo(x-r*.95,y-r*1.08); c.lineTo(x-r*.3,y-r*1.08); c.stroke(); }
/* « a sur b » devient « A sur B », une flèche « × k » sur CHAQUE nombre ; (x, y) = le milieu ; ts = [a et b, B, la flèche de droite, la flèche de gauche, A] */
function doublePE70P(c,T,x,y,a,b,A,B,k,ts,maj=0){ const l=150, h=88, P=(t,s,X,Y,q)=>{ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(X-l/2,Y-h/2,l,h,16); c.fill(); c.stroke(); if(T>=t) ecrire(c,s,X,Y+4,66*Math.min(1.12,zoom(T,t,.4)),q); }; const y1=y-84, y2=y+84; if(maj){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-l-52,y2-h/2-14,2*l+104,h+28,22); c.fill(); } P(ts[0],a,x-120,y1,'#1c7ed6'); P(ts[0],b,x+120,y1,'#212529'); P(ts[4],A,x-120,y2,'#2b8a3e'); P(ts[1],B,x+120,y2,'#212529'); ecrire(c,'sur',x,y1+2,38,'#f8f9fa'); ecrire(c,'sur',x,y2+2,38,'#f8f9fa');
  for(const [s,t] of [[1,ts[2]],[-1,ts[3]]]) if(T>=t){ const X=x+s*202; c.strokeStyle='#ffa94d'; c.fillStyle='#ffa94d'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(X,y1+6); c.quadraticCurveTo(X+s*44,y,X+s*8,y2-12); c.stroke(); c.beginPath(); c.moveTo(X-s*4,y2+4); c.lineTo(X+s*2,y2-26); c.lineTo(X+s*26,y2-12); c.closePath(); c.fill(); ecrire(c,'× '+k,X-s*28,y+2,44,'#ffd8a8'); } }

FILMS['pourcentage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.55, '01-disque':13.305, '02-reste':10.67, '03-nombre':8.305, '04-question':18.585, '04b-reponse':16.33, '05-question':20.6, '05b-reponse':17.055, '06-appris':12.76, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-defi'];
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
  const finTitre=m0('Leïla')-.08, PC=NBSP+'%', V='#ff8787', BU='#74c0fc', VE='#69db7c';
  const disque=(x,y,r,tv,tb,tl,tp)=>{ if(T0<tv) partPE70P(C0,x,y,r,0,.9999,'#ced4da'); else { partPE70P(C0,x,y,r,0,.5,V); partPE70P(C0,x,y,r,.5,.75,T0>=tb?BU:'#ced4da'); partPE70P(C0,x,y,r,.75,1,T0>=tl?VE:'#ced4da'); if(T0<tb){ C0.fillStyle='#ced4da'; C0.beginPath(); C0.moveTo(x,y); C0.arc(x,y,r-3,Math.PI/2+.02,Math.PI*1.5-.02); C0.closePath(); C0.fill(); } const q=r/240, N='#212529'; ecrire(C0,'voiture',x+r*.5,y-30*q,52*q,N); ecrire(C0,'50'+PC,x+r*.5,y+36*q,66*q,N); if(T0>=tb){ ecrire(C0,'bus',x-r*.4,y+r*.28,56*q,N); ecrire(C0,'25'+PC,x-r*.4,y+r*.56,60*q,N); } if(T0>=tl){ ecrire(C0,'vélo',x-r*.4,y-r*.54,56*q,N); ecrire(C0,T0>=tp?'25'+PC:'?',x-r*.4,y-r*.26,60*q,T0>=tp?'#1b6e33':'#c2255c'); } } };
  let C0=null, T0=0;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE70P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE70P(c,T,parts,x,y,taille,o);
    C0=c; T0=T;
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('tout')-.2,'1. le tout : '],[mA('cent'),'100'+PC,VERT]],528,150,80); li([[mA('cherche')-.1,'2. je cherche combien '],[mA('sur'),'sur 100',BLEU]],528,360,80,{maxW:1150}); li([[mA('connais'),'3. 25'+PC+' connu → le tout : '],[mA('multiplie'),'× 4',ORANGE]],528,570,80,{maxW:1150}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 20 personnes = 25 % ; réponse : 80 */
      ardoise(c);
      if(T<r2){ const x=XG, y=205, R=172; c.setLineDash([16,14]); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.setLineDash([]); partPE70P(c,x,y,R,0,.25,'#ffa94d'); if(T>=n2('vingt')) { ecrire(c,'20',x+R*.44,y-R*.46,66,'#212529'); } et(n2('vingt'),'non : 20 personnes',XG,440,52,BLEU); et(n2('vingt-cinq'),'25'+PC+' du total',XG,540,52,ORANGE); et(n2('Combien'),'en tout : ?',XG,648,58,ROSE,{lueur:1}); }
      else { const x=XG, y=158, R=136, t=p2('quart'), t4=p2('quatre'), tf=p2('quatre-vingts'), tB=P2('B'); for(let k=0;k<4;k++){ const on=k===0?T>=r2:T>=t4+k*.25; partPE70P(c,x,y,R,k/4,(k+1)/4,on?'#ffa94d':'rgba(255,255,255,.12)'); if(on) ecrire(c,'20',x+(k<2?1:-1)*R*.46,y+(k===0||k===3?-1:1)*R*.44,58,'#212529'); } et(t,'un quart',425,60,36,ORANGE); li([[p2('quatre',2),'4 × '],[p2('vingt',2),'20',ORANGE],[tf,' = '],[tf,'80',VERT]],XG,375,74,{lueur:T>=tf&&T<tB?1:0}); et(tB,'✗ B : 20 ÷ 4',XG,515,54,ROUGE); et(P2('C'),'✗ C : 20 + 25',XG,640,54,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 30 sur 50 ; réponse : 60 % */
      ardoise(c);
      if(T<r1){ const tt=n1('Trente'); for(let k=0;k<50;k++) pionPE70P(c,-38+(k%10)*54,88+Math.floor(k/10)*66,60,k<30&&T>=tt?'#8ce99a':'#ced4da'); et(n1('cinquante'),'50 personnes',XG,425,54,BLEU); et(tt,'30 préfèrent le thé',XG,530,50,VERT); et(n1('Quel'),'? % pour le thé',XG,645,58,ROSE,{lueur:1}); }
      else { const t6=p1('soixante'), tp=p1('soixante',2), tA=P1('A'); doublePE70P(c,T,XG,150,'30','50','60','100',2,[r1,p1('cent'),p1('double')-.1,p1('double')+.3,t6],T>=t6&&T<tA?1:0); et(tp,'60'+PC,XG,368,74,VERT,{lueur:T<tA?1:0}); et(tA,['✗ A : 30 sur 100 ?','Non, sur 50'],XG,500,48,ROUGE); et(P1('B'),'✗ B : 50 + 30',XG,645,52,ROUGE); }
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02, 03 : le disque des réponses */
      ardoise(c); const N=T>=l3?3:T>=l2?2:1;
      if(N===1){ disque(270,360,310,m1('Cinquante'),m1('Vingt-cinq'),m1('vélo'),1e9); et(m1('deux'),'200 personnes',880,150,66,BLEU); et(m1('travail')-.5,['comment allez-vous','au travail ?'],880,360,52,NOIR); et(m1('tous'),['et tous',"les autres…"],880,570,60,VERT); }
      if(N===2){ const tp=m2('vingt-cinq',2); disque(270,360,310,0,0,0,tp); et(m2('entier')-.2,'le disque : 100'+PC,880,120,58,BLEU); li([[m2('Cinquante'),'50'],[m2('plus'),' + '],[m2('vingt-cinq'),'25'],[m2('soixante-quinze'),' = '],[m2('soixante-quinze'),'75',ORANGE]],880,320,80,{maxW:540}); li([[m2('Il'),'100 − '],[m2('Il'),'75',ORANGE],[tp,' = '],[tp,'25'+PC,VERT]],880,520,80,{maxW:540,lueur:T>=tp?1:0}); }
      if(N===3){ const tf=m3('cinquante'); disque(150,250,230,0,0,0,0); for(let k=0;k<50;k++){ const a=470+(k%10)*70, b=70+Math.floor(k/10)*82; if(T>=tf+k*.02) veloPE70P(c,a,b,13,'#69db7c'); } if(T<tf) et(m3('vélo'),'à vélo : ? personnes',790,250,62,ROSE,{lueur:1}); li([[m3('quart')-.1,'un quart de 200',BLEU],[m3('deux',2),' = 200'],[m3('divisé'),' ÷ 4'],[tf,' = '],[tf,'50',VERT]],528,590,86,{maxW:1150,lueur:T>=tf?1:0}); }
      tab.maj(); return; }

    /* l'accroche : la rue */
    c.fillStyle='#cfe8ff'; c.fillRect(-120,0,1300,720); [[-110,200,210,'#ffd8a8'],[110,150,230,'#f3b7a0'],[560,170,220,'#c3e6c0'],[790,120,200,'#ffe8a3'],[1000,190,190,'#d8c6f2']].forEach(([x,y,w,k])=>{ c.fillStyle=k; c.strokeStyle='#7d8790'; c.lineWidth=4; c.beginPath(); c.rect(x,y,w,470); c.fill(); c.stroke(); for(let a=0;a<3;a++) for(let b=0;b<4;b++){ c.fillStyle='#eaf6ff'; c.beginPath(); c.rect(x+24+a*(w-72)/2,y+30+b*88,28,44); c.fill(); c.stroke(); } }); c.fillStyle='#adb5bd'; c.fillRect(-120,620,1300,100); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-120,622); c.lineTo(1180,622); c.stroke();
    persoPE70P(c,290,705,1.12,{peau:'#b97a4a',haut:'#2f9e44',bas:'#364fc7',cheveux:'#1c1410',coupe:'long',mains:[[-20,-236],[96,-232]]}); c.save(); c.translate(335,705-1.12*250); c.rotate(-.12); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-52,-36,104,72,9); c.fill(); c.fillStyle='#d0ebff'; c.fillRect(-43,-28,86,56); c.fillStyle='#1c7ed6'; for(let k=0;k<3;k++) c.fillRect(-34,-19+k*17,30+((k*23+T*10)%34),8); c.restore();
    persoPE70P(c,760,705,1.16,{peau:'#f1c9a5',haut:'#e8590c',bas:'#495057',cheveux:'#adb5bd',mains:[[-104,-268-6*Math.sin(T*3)],[74,-190]]}); [[480,255,44],[548,180,34],[610,262,30]].forEach(([x,y,r],k)=>{ if(T>=m0('questions')+k*.15){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,y+Math.sin(T*2+k)*5,r,0,7); c.fill(); c.stroke(); ecrire(c,'?',x,y+3+Math.sin(T*2+k)*5,r*1.4,'#c2255c'); } });
    et(m0('Leïla'),'Leïla',0,62,46,ROSE); et(m0('enquêtrice'),'enquêtrice',222,62,42,VERT); et(m0('prépare'),'elle prépare',490,62,33,ORANGE); et(m0('interroge'),'elle interroge',752,62,34,ORANGE); et(m0('compte'),'elle compte',1018,62,34,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph(`Quel pourcentage${NBSP}?`,n1('Quel'),n1('pourcentage'))],['30'+PC,'80'+PC,'60'+PC],[ph('30 sur 50',p1('trente'),p1('sur'),p1('cinquante')),ph('= 60 sur 100',p1("c'est"),p1('soixante'),p1('sur',2),p1('cent',2))]),
    question('05-question','05b-reponse','A',[ph('Combien de',n2('Combien'),n2('de',2)),ph(`personnes en tout${NBSP}?`,n2('personnes',3),n2('en'),n2('tout'))],['80','5','45'],[ph('4 × 20 = 80',p2('quatre',2),p2('fois'),p2('vingt',2),p2('quatre-vingts')-.1,p2('quatre-vingts')),ph('80 personnes',p2('quatre-vingts')+.2,p2('personnes',2))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'Quel pourcentage<br>va à vélo&nbsp;?');
  return { clips,FIN,titre:"Le sondage de l'enquêtrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
