/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 23 : « La route du goudronneur » (micro multiplication_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplication-posee-paysage.json.
   Bastien couvre 136 m par jour pendant 24 jours : 136 × 24 posé, 544 + 2 720 = 3 264 (retenues et 0 de la 2e ligne en rouge).
   Q1 : 215 × 13 ? A 2 795, B 645, C 860 → A. Q2 : 307 × 6 ? A 1 802, B 1 842, C 222 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU23P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU23P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU23P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU23P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU23P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU23P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU23P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU23P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La MULTIPLICATION POSÉE, chiffre par chiffre, au rythme de la voix : xU = le milieu de la colonne des unités, y0 = le milieu de la 1re rangée, t = la hauteur des chiffres ;
   els = [[instant, 'signe', colonne (0 = unités, 1 = dizaines…), rangée, {coul, k (échelle), fin (instant où il s'efface), vers (colonne), dy}], …] ; barres = [[instant, rangée sous laquelle elle passe], …] ; n = nombre de colonnes ;
   prises = [[t0, t1, colonne, rangée haute, rangée basse], …] : les chiffres que l'on multiplie s'éclairent */
function poseeMU23P(c,T,xU,y0,t,els,{barres=[],n=4,prises=[]}={}){ const p=t*.76, X=k=>xU-k*p, Y=r=>y0+r*t*1.04;
  for(const [a,b,k,r0,r1] of prises) if(T>=a&&T<b){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(X(k)-p*.5,Y(r0)-t*.5,p,(r1-r0)*t*1.04+t,t*.16); c.fill(); }
  for(const [a,r] of barres) if(T>=a){ const u=Math.min(1,(T-a)/.35); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t*.065); c.lineCap='round'; c.beginPath(); c.moveTo(X(n-1)-p*.5,Y(r)+t*.53); c.lineTo(X(n-1)-p*.5+n*p*u,Y(r)+t*.53); c.stroke(); }
  for(const [a,s,k,r,{coul=CRAIE.blanc,k:e=1,fin=1e9,dy=0}={}] of els) if(T>=a&&T<fin+.5){ c.save(); c.globalAlpha=T<fin?1:Math.max(0,1-(T-fin)/.5); ecrire(c,s,X(k),Y(r)+dy*t,t*e*Math.min(1.25,zoom(T,a,.45)),coul); c.restore(); }
  return {X,Y}; }
/* Les chiffres d'un nombre rangés dans la posée, des unités vers la gauche ; pas = l'écart entre deux chiffres (0 : tous ensemble) */
const nombreMU23P=(t,s,r,o={},pas=0)=>[...s].reverse().map((ch,k)=>[t+k*pas,ch,k,r,o]);
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieMU23P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteMU23P(c,txt,0,0,taille,'','',false); texteMU23P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU23P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* La CHAUSSÉE en perspective plate : pierres claires à droite, enrobé noir tout neuf à gauche jusqu'à xF ; (y, h) = la bande */
function routeMU23P(c,x0,x1,y,h,xF,ligne=0){ c.fillStyle='#b9aa92'; c.fillRect(x0,y,x1-x0,h); c.fillStyle='#8d7f69'; for(let k=0;k<150;k++){ const a=Math.sin(k*12.99)*43758.5, b=Math.sin(k*78.2)*12345.6; c.beginPath(); c.arc(x0+(a-Math.floor(a))*(x1-x0),y+(b-Math.floor(b))*h,4+k%4,0,7); c.fill(); } c.fillStyle='#2b2d31'; c.fillRect(x0,y,xF-x0,h); c.fillStyle='#45484e'; for(let k=0;k<120;k++){ const a=Math.sin(k*31.7)*9758.5, b=Math.sin(k*5.2)*52345.6; c.beginPath(); c.arc(x0+(a-Math.floor(a))*(xF-x0),y+(b-Math.floor(b))*h,2.5,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.fillRect(x0,y,x1-x0,6); if(ligne){ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=9; c.setLineDash([56,44]); c.beginPath(); c.moveTo(x0+20,y+h/2); c.lineTo(xF-10,y+h/2); c.stroke(); c.restore(); } }
/* De la VAPEUR qui monte de l'enrobé */
function vapeurMU23P(c,x,y,T,n=5){ for(let k=0;k<n;k++){ const u=(T*.35+k*.21)%1; c.fillStyle=`rgba(255,255,255,${.5*(1-u)})`; c.beginPath(); c.arc(x+k*34+Math.sin(T*2+k)*9,y-u*120,14+u*20,0,7); c.fill(); } }
/* La MACHINE qui pose l'enrobé (le finisseur) : (x, yBas) = le milieu du bas, ≈ 360 px de large à s = 1 */
function machineMU23P(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=5; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-110,-66,250,66,33); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(-76+k*61,-33,19,0,7); c.fill(); c.stroke(); } c.fillStyle='#ffb700'; c.beginPath(); c.moveTo(-120,-74); c.lineTo(-120,-160); c.lineTo(40,-160); c.lineTo(62,-120); c.lineTo(190,-120); c.lineTo(170,-74); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#2b2d31'; c.beginPath(); c.moveTo(66,-126); c.quadraticCurveTo(126,-190,186,-126); c.closePath(); c.fill(); c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.moveTo(-96,-160); c.lineTo(-96,-270); c.moveTo(14,-160); c.lineTo(14,-270); c.stroke(); c.fillStyle='#ffb700'; c.lineWidth=5; c.beginPath(); c.roundRect(-118,-288,156,24,8); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-196,-50,84,40,6); c.fill(); c.stroke(); c.restore(); }
/* Un CÔNE de chantier */
function coneMU23P(c,x,yBas,h){ c.fillStyle='#ff6b00'; c.beginPath(); c.moveTo(x-h*.07,yBas-h); c.lineTo(x+h*.07,yBas-h); c.lineTo(x+h*.26,yBas-h*.1); c.lineTo(x-h*.26,yBas-h*.1); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-h*.135,yBas-h*.68); c.lineTo(x+h*.135,yBas-h*.68); c.lineTo(x+h*.18,yBas-h*.46); c.lineTo(x-h*.18,yBas-h*.46); c.closePath(); c.fill(); c.fillStyle='#d9480f'; c.beginPath(); c.roundRect(x-h*.36,yBas-h*.12,h*.72,h*.12,4); c.fill(); }
/* Une COUR d'école toute neuve, avec sa marelle et son panier : (x, y) = le coin haut gauche */
function courMU23P(c,x,y,w,h,txt,z=1){ if(z<=0) return; c.fillStyle='#3a3d43'; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=3; const q=h*.13; for(let k=0;k<4;k++){ if(k%2) for(const d of [-.5,.5]) c.strokeRect(x+w*.22+d*q-q/2,y+h*.95-(k+1)*q-6,q,q); else c.strokeRect(x+w*.22-q/2,y+h*.95-(k+1)*q-6,q,q); } c.strokeStyle='#74c0fc'; c.lineWidth=4; c.beginPath(); c.arc(x+w*.74,y+h*.72,h*.17,0,7); c.stroke(); if(txt) ecrire(c,txt,x+w/2,y+h*.27,w*.235,'#f8f9fa'); }

FILMS['multiplication-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.55, '01-poser':10.065, '02-ligne1':7.585, '03-ligne2':13.13, '04-question':20.93, '04b-reponse':17.82, '05-question':19.165, '05b-reponse':19.54, '06-appris':14.405, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplication-posee'];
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
  const finTitre=m0('Bastien')-.08, RG={coul:CRAIE.faux}, RET={coul:CRAIE.faux,k:.52,dy:.1}, OK={coul:CRAIE.ok};
  const bastien=(c,x,y,s,mains)=>persoMU23P(c,x,y,s,{peau:'#c68642',haut:'#1c5fa8',bas:'#343a40',gilet:1,chauss:'#5c3a1e',coiffe:'casque',cheveux:'#1c1410',gants:'#f0c36a',mains});
  /* 136 × 24, la même posée du début à la fin de la leçon */
  const pose136=(c,T)=>{ const tp=m1('cent'), t24=m1('vingt-quatre',2), tr=m2('retenues'), t4=m2('Cinq'), tz=m3('zéro'), t2=m3('deux',3), ts=m3("J'additionne"), tf=m3('trois');
    const F={fin:tz-.2}, els=[...nombreMU23P(tp,'136',0),...nombreMU23P(t24,'24',1),[t24-.4,'×',3,1,{coul:CRAIE.jaune}],[tr,'2',1,-1,{...RET,...F}],[tr+.25,'1',2,-1,{...RET,...F}],...nombreMU23P(t4,'544',2,{coul:CRAIE.r1},.22),[tz,'0',0,3,RG],[t2-.35,'1',1,-1,RET],...[...'272'].reverse().map((ch,k)=>[t2+k*.22,ch,k+1,3,{coul:CRAIE.r0}]),[ts,'+',3.95,3,{coul:CRAIE.jaune,k:.85}],[tf-.2,'1',3,2,RET],...nombreMU23P(tf,'3264',4,OK,.22)];
    return poseeMU23P(c,T,270,148,112,els,{n:4,barres:[[t24+.5,1],[ts,3]],prises:[[m2('cent'),t4+.9,0,1,1],[m3('deux'),t2+.9,1,1,1]]}); };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU23P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU23P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const G=(t,n,txt,y)=>{ if(T>=t){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-50,y,44,0,7); c.fill(); ecrire(c,n,-50,y+3,56,'#1f3b2c'); } craieMU23P(c,T,t,txt,20,y,60,CRAIE.blanc,1130); };
      G(mA("j'aligne"),'1','les unités sous les unités',150); G(mA('Une',2),'2','une ligne par chiffre du bas,',300); craieMU23P(c,T,mA('retenues')-.3,'avec les retenues',20,385,60,CRAIE.faux); G(mA('dizaines')-.4,'3',`pour les dizaines, d'abord un${NBSP.repeat(3)}0`,540); if(T>=mA('zéro')){ const u=Math.min(1,(T-mA('zéro'))/.4); c.strokeStyle='#ff8787'; c.lineWidth=7; c.beginPath(); c.arc(20+texteMU23P(c,`pour les dizaines, d'abord un${NBSP.repeat(3)}0`,0,0,60,'','',false)-18,540,40*u,0,7); c.stroke(); }
      et(mA('puis'),"puis j'additionne les lignes",528,655,56,VERT); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 6 cours d'école de 307 m² ; réponse : 1 842 */
      ardoise(c);
      if(T<r2){ const t3=n2('trois'); for(let k=0;k<6;k++) if(T>=n2('six')-.2+k*.08) courMU23P(c,-92+(k%3)*201,130+Math.floor(k/3)*205,188,190,T>=t3?`307${NBSP}m²`:null); et(n2('six'),"6 cours d'école",XG,65,58,BLEU); if(T>=n2('Combien')) li([[n2('Combien'),'307 × 6 = ?',ROSE]],XG,630,88,{lueur:1}); }
      else { const a=p2('Six'), b=p2('Six',2), d=p2('Six',3), e=p2('Mille'), tA=P2('A'), tC=P2('C');
        poseeMU23P(c,T,325,248,104,[...nombreMU23P(r2,'307',0),...nombreMU23P(r2,'6',1),[r2,'×',3,1,{coul:CRAIE.jaune}],[p2('retiens')+.35,'4',1,-1,RET],[p2('pose')+.3,'2',0,2,OK],[p2('quatre',2),'4',1,2,OK],[p2('dix-huit'),'8',2,2,OK],[p2('dix-huit')+.25,'1',3,2,OK]],{n:4,barres:[[r2,1]],prises:[[a,b-.1,0,0,1],[b,d-.1,0,1,1],[b,d-.1,1,0,0],[d,e-.1,0,1,1],[d,e-.1,2,0,0]]});
        if(T<b-.1) li([[a,'6 × 7'],[p2('quarante-deux'),' = 42']],XG,62,60); else if(T<d-.1) li([[b,'6 × 0'],[p2('zéro',2),' = 0, '],[p2('plus'),'0 + 4',ROUGE],[p2('quatre',2),' = 4']],XG,62,56,{maxW:580}); else if(T<e-.1) li([[d,'6 × 3'],[p2('dix-huit'),' = 18']],XG,62,60); else et(e,`1${NBSP}842 m²`,XG,62,66,VERT,{lueur:T<tA?1:0});
        et(tA,'✗ A : la retenue oubliée',XG,585,50,ROUGE,{maxW:556}); et(tC,'✗ C : le 0 sauté',XG,672,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 215 m par jour, 13 jours ; réponse : 2 795 */
      ardoise(c);
      if(T<r1){ routeMU23P(c,-112,516,360,170,150+Math.min(1,(T-q1)/14)*90,1); vapeurMU23P(c,60,360,T,5); machineMU23P(c,355,500,.82,T); et(n1('deux'),'215 m par jour',XG,75,62,BLEU); et(n1('treize'),'13 jours',XG,185,58,ORANGE); if(T>=n1('Combien')) li([[n1('Combien'),'215 × 13 = ?',ROSE]],XG,630,86,{lueur:1,maxW:570}); }
      else { const t=p1('Deux'), t6=p1('six'), tz=p1('zéro'), t2=p1('deux',2), tr=p1('deux',3), ts=p1('tout')-.2, tf=p1('deux',4), tB=P1('B'), tC=P1('C');
        poseeMU23P(c,T,320,178,78,[...nombreMU23P(r1,'215',0),...nombreMU23P(r1,'13',1),[r1,'×',3,1,{coul:CRAIE.jaune}],[t6-.4,'1',1,-1,{...RET,fin:tz-.2}],...nombreMU23P(t6,'645',2,{coul:CRAIE.r1},.2),[tz,'0',0,3,RG],...[...'215'].reverse().map((ch,k)=>[tr+k*.2,ch,k+1,3,{coul:CRAIE.r0}]),[ts,'+',3.95,3,{coul:CRAIE.jaune,k:.85}],...nombreMU23P(tf,'2795',4,OK,.2)],{n:4,barres:[[r1,1],[ts,3]],prises:[[t,tz-.2,0,1,1],[t2,ts-.1,1,1,1]]});
        if(T<tz) li([[t,'215 × 3'],[t6,' = 645']],XG,44,52,{coul:ORANGE}); else if(T<tf) li([[t2,'215 × 10'],[tr,` = 2${NBSP}150`]],XG,44,52,{coul:BLEU,maxW:580}); else et(tf,`2${NBSP}795 m`,XG,44,52,VERT,{lueur:T<tB?1:0});
        et(tB,'✗ B : une seule ligne',XG,586,48,ROUGE,{maxW:556}); et(tC,'✗ C : le 0 oublié',XG,675,48,ROUGE); }
      tab.maj(); return; }

    if(T>=m1('Je')-.15){ /* 01 (fin), 02, 03 : la multiplication posée */
      ardoise(c); pose136(c,T); const t2=m3('deux',3), ts=m3("J'additionne"), tf=m3('trois');
      if(T<l2) et(m1('unités'),['les unités','sous les unités'],850,200,64,BLEU);
      else { et(l2+.05,'1re ligne',850,80,56,ORANGE); li([[m2('cent'),'136 × 4'],[m2('Cinq'),' = 544']],850,200,76,{coul:ORANGE,maxW:600}); if(T<l3) et(m2('retenues'),'les retenues',850,330,56,ROUGE);
        et(l3+.05,'2e ligne',850,330,56,BLEU); if(T<m3('Cent')) { et(m3('dizaines')-.35,'2 dizaines',850,450,60,BLEU); et(m3('zéro'),"d'abord un 0",850,570,60,ROUGE); } else li([[m3('Cent'),'136 × 20'],[t2,` = 2${NBSP}720`]],850,450,76,{coul:BLEU,maxW:600});
        if(T>=ts) li([[ts,`544 + 2${NBSP}720`],[tf,' = '],[tf,`3${NBSP}264`,VERT]],850,600,72,{maxW:600,lueur:T>=tf?1:0}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01 : le chantier dure 24 jours */
      c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,330); c.fillStyle='#8fca6a'; c.fillRect(-120,320,1300,400); routeMU23P(c,-120,1180,420,210,-40+Math.min(1,(T-l1)/4)*430,1); vapeurMU23P(c,180,430,T,6); machineMU23P(c,640,590,1.2,T); for(const x of [880,990,1100]) coneMU23P(c,x,410,90);
      et(m1('vingt-quatre'),'24 jours',160,110,80,ORANGE,{lueur:1}); et(m1('Combien'),`combien de mètres${NBSP}?`,815,110,58,ROSE); tab.maj(); return; }

    /* l'accroche : la route en travaux, Bastien au râteau derrière la machine */
    c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,360); c.fillStyle='#a8d98a'; c.beginPath(); c.moveTo(-120,330); c.quadraticCurveTo(200,230,520,320); c.quadraticCurveTo(860,240,1180,320); c.lineTo(1180,460); c.lineTo(-120,460); c.fill(); c.fillStyle='#8fca6a'; c.fillRect(-120,430,1300,290);
    routeMU23P(c,-120,1180,500,210,760,0); for(const x of [40,200]) coneMU23P(c,x-100,490,96); machineMU23P(c,860,650,1.35,T); vapeurMU23P(c,470,600,T,7);
    { const d=Math.sin(T*1.6)*16; c.strokeStyle='#c98f4d'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(250,420); c.lineTo(500+d,660); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=12; c.beginPath(); c.moveTo(462+d,676); c.lineTo(546+d,652); c.stroke(); bastien(c,255,700,1.02,[[-18,-250],[96+d*.3,-180]]); }
    et(m0('Bastien'),'Bastien',45,75,62,BLEU); et(m0('goudronneur'),'goudronneur',470,75,58,VERT); if(T<m0('Chaque')) et(m0("l'enrobé"),"l'enrobé tout chaud",850,190,52,ORANGE); else et(m0('cent'),'136 m par jour',850,190,62,ORANGE,{lueur:1});
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Combien',n1('Combien')),ph(`de mètres${NBSP}?`,n1('de'),n1('mètres',2))],[`2${NBSP}795`,'645','860'],[ph('215 × 13',p1('Deux'),p1('fois'),p1('trois')),ph(`= 2${NBSP}795`,p1('deux',4))]),
    question('05-question','05b-reponse','B',[ph('Combien de mètres',n2('Combien'),n2('de',2),n2('mètres',2)),ph(`carrés en tout${NBSP}?`,n2('carrés',2),n2('en'),n2('tout'))],[`1${NBSP}802`,`1${NBSP}842`,'222'],[ph('307 × 6',p2('Six'),p2('fois'),p2('sept')),ph(`= 1${NBSP}842`,p2('Mille'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'Je pose une<br>multiplication&nbsp;:<br>136 × 24');
  return { clips,FIN,titre:"La route du goudronneur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
