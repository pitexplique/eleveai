/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 96 : « Le jeu vidéo des figures cachées », 19/12/2026 (mère n° 16).
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-figures-defi-paysage.json.
   Naël crée un jeu : lire les codes, vérifier les propriétés, compter sans oublier ; rectangle coupé par une diagonale ; carré et ses 2 diagonales.
   Q1 triangles dans le carré coupé par ses 2 diagonales → C 8 (4 petits + 4 grands) ; Q2 diagonales égales et perpendiculaires → B un carré.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP96P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP96P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP96P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP96P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP96P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP96P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP96P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP96P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP96P(c,txt,0,0,taille,'','',false); texteFP96P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP96P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP96P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP96P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP96P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP96P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP96P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP96P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function segFP96P(c,p,q,coul='#212529',lw=6){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.lineCap='butt'; }
function figFP96P(c,P,{fond=null,trait='#495057',lw=6}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }

FILMS['figures-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.915,"01-methode":7.565,"02-exemple":8.81,"03-grands":10.73,"04-question":15.525,"04b-reponse":11.04,"05-question":20.125,"05b-reponse":12.945,"06-appris":8.475,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-methode":1.2,"02-exemple":1.2,"03-grands":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['figures-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-methode'), m2=M('02-exemple'), m3=M('03-grands'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Naël')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const RECT=[[140,200],[620,200],[620,560],[140,560]], CAR=[[200,200],[560,200],[560,560],[200,560]], CC=[380,380];
  const CQ=[[30,170],[370,170],[370,510],[30,510]], OQ=[200,340], TONS=['#ffd43b','#74c0fc','#ff8787','#8ce99a'];
  const petits=(Q,O)=>Q.map((p,i)=>[p,Q[(i+1)%4],O]);
  const grandsDe=Q=>[[Q[0],Q[1],Q[2]],[Q[1],Q[2],Q[3]],[Q[2],Q[3],Q[0]],[Q[3],Q[0],Q[1]]];
  const centre=P=>P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]);
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP96P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP96P(c,T,mA('codes'),'1. je lis les codes',-60,200,54,CRAIE.jaune,1180);
      ligneFP96P(c,T,mA('propriétés'),'2. je vérifie toutes les propriétés',-60,350,52,CRAIE.jaune,1180);
      ligneFP96P(c,T,mA('compte'),'3. je compte les petites figures… et les grandes !',-60,500,46,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : la devinette des diagonales */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,640,720); const S=[[40,340],[200,180],[360,340],[200,500]];
      if(rep) figFP96P(c,S,{fond:'#ffc9c9',trait:'#c92a2a',lw:8}); else S.forEach((p,i)=>{ c.setLineDash([14,12]); segFP96P(c,p,S[(i+1)%4],'#adb5bd',4); c.setLineDash([]); });
      segFP96P(c,S[0],S[2],'#1c7ed6',8); segFP96P(c,S[1],S[3],'#1c7ed6',8);
      S.forEach(p=>codeFP96P(c,p,OQ,1,'#212529',30)); carreFP96P(c,OQ,S[2],S[1],{s:28,coul:'#e03131'});
      if(!rep){ et(n2('Qui'),`qui suis-je${NBSP}?`,200,70,46,ROSE,{lueur:1,maxW:560}); et(n2('longueur'),'diagonales : même longueur',200,600,32,BLEU,{maxW:600}); if(T>=n2('angle')) et(n2('angle'),'et à angle droit',200,656,32,BLEU,{maxW:600}); }
      else { et(p2('rectangle'),'même longueur → rectangle',200,600,32,BLEU,{maxW:600}); et(p2('losange'),'perpendiculaires → losange',200,656,32,ORANGE,{maxW:600});
        et(p2('carré'),'les deux : un carré !',200,70,44,VERT,{lueur:1,maxW:560}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : combien de triangles ? */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,640,720); const PT=petits(CQ,OQ);
      if(rep&&T>=p1('Quatre')) PT.forEach((P,i)=>{ figFP96P(c,P,{fond:TONS[i],trait:null}); const g=centre(P); if(T<p1('grands')) et(p1('Quatre'),String(i+1),g[0],g[1],32,'#212529'); });
      figFP96P(c,CQ,{trait:'#212529',lw:7}); segFP96P(c,CQ[0],CQ[2],'#212529',6); segFP96P(c,CQ[1],CQ[3],'#212529',6);
      if(rep&&T>=p1('grands')){ const i=Math.floor((T-p1('grands'))/.7)%4; figFP96P(c,grandsDe(CQ)[i],{trait:'#e64980',lw:14}); }
      if(!rep) et(n1('combien'),`combien de triangles${NBSP}?`,200,70,44,ROSE,{lueur:1,maxW:560});
      else { formuleFP96P(c,T,[[p1('Quatre'),'4 petits'],[p1('grands'),' + 4 grands'],[p1('huit'),' = 8',VERT]],200,70,40,{maxW:600});
        et(p1('oublie'),'✗ B : oublie les grands',200,600,32,ROUGE,{maxW:600}); et(p1('oublie',2),'✗ A : en oublie deux',200,656,32,ROUGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720);
      if(T>=l3){ const PT=petits(CAR,CC);
        if(T>=m3('quatre')) PT.forEach((P,i)=>{ figFP96P(c,P,{fond:TONS[i],trait:null}); const g=centre(P); et(m3('quatre'),String(i+1),g[0],g[1],36,'#212529'); });
        figFP96P(c,CAR,{trait:'#212529',lw:7}); segFP96P(c,CAR[0],CAR[2],'#212529',6); segFP96P(c,CAR[1],CAR[3],'#212529',6);
        if(T>=m3('grands')) figFP96P(c,[CAR[0],CAR[1],CAR[2]],{trait:T<m3('grands')+2.4&&Math.sin(T*9)<0?'#f783ac':'#e64980',lw:14});
        et(m3('quatre'),'4 petits triangles',900,260,48,VERT,{lueur:T<m3('grands')?1:0,maxW:420}); et(m3('grands'),['et des grands :','2 petits collés'],900,470,46,ROSE,{lueur:1,maxW:420}); }
      else if(T>=l2){ const T1=[RECT[3],RECT[0],RECT[1]], T2=[RECT[3],RECT[2],RECT[1]];
        if(T>=m2('deux')){ figFP96P(c,T1,{fond:'#ffe066',trait:null}); figFP96P(c,T2,{fond:'#a5d8ff',trait:null}); }
        figFP96P(c,RECT,{trait:'#212529',lw:7}); if(T>=m2('diagonale')) segFP96P(c,RECT[3],RECT[1],'#e64980',8);
        if(T>=m2('droit')){ carreFP96P(c,RECT[0],RECT[1],RECT[3],{s:36,coul:'#e03131'}); carreFP96P(c,RECT[2],RECT[3],RECT[1],{s:36,coul:'#e03131'}); }
        et(m2('diagonale'),'une diagonale',900,200,46,ROSE,{maxW:420}); et(m2('deux'),'2 triangles',900,350,50,VERT,{lueur:1,maxW:420}); et(m2('droit'),['chacun :','un angle droit'],900,520,44,ORANGE,{maxW:420}); }
      else { et(m1('codes'),'1. je lis les codes',530,200,54,VERT,{maxW:1200}); et(m1('vérifie'),'2. je vérifie chaque propriété',530,360,54,BLEU,{maxW:1200}); et(m1('compte'),'3. je compte sans rien oublier',530,520,54,ORANGE,{lueur:1,maxW:1200}); }
    } else { /* l'accroche : l'écran du jeu de Naël */
      c.fillStyle='#2b2d42'; c.fillRect(-120,0,1300,720); c.fillStyle='#343a40'; c.fillRect(560,120,560,400); c.fillStyle='#0b7285'; c.fillRect(580,140,520,360);
      if(T>=m0('cache')){ const a=.5+.5*Math.sin(T*3); c.globalAlpha=.35+.65*a; figFP96P(c,[[660,440],[760,260],[860,440]],{trait:'#ffd43b',lw:6}); figFP96P(c,[[900,200],[1040,200],[1040,340],[900,340]],{trait:'#f783ac',lw:6}); c.strokeStyle='#8ce99a'; c.lineWidth=6; c.beginPath(); c.arc(980,420,50,0,7); c.stroke(); c.globalAlpha=1; }
      c.fillStyle='#495057'; c.fillRect(820,520,40,60); c.fillRect(760,580,160,16);
      persoFP96P(c,200,720,.95,{peau:'#c68642',cheveux:'#3b2a1a',haut:'#40c057',bas:'#343a40',mains:[[-50,-250],[90,-250]]});
      et(m0('Naël'),'Naël',200,50,52,BLEU); et(m0('jeux'),'crée des jeux vidéo',560,50,46,VERT,{maxW:700}); et(m0('trouver'),'trouve les figures !',640,662,46,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Carré coupé par',[n1('carré'),n1('coupé'),n1('par')]),phraseE('ses 2 diagonales :',[n1('ses'),n1('deux'),n1('diagonales'),n1('diagonales')]),phraseE(`combien de triangles${NBSP}?`,[n1('combien'),n1('de'),n1('triangles')])],
      ['<span class="deux">6</span>','<span class="deux">4</span>','<span class="deux">8</span>'],
      [phraseE('4 petits, 4 grands :',[p1('Quatre'),p1('petits'),p1('quatre',2),p1('grands'),p1('grands')]),phraseE('8 en tout',[p1('huit'),p1('en'),p1('tout')])]),
    question('05-question','05b-reponse','B',[phraseE('Diagonales égales',[n2('diagonales'),n2('même')]),phraseE('et à angle droit.',[n2('et'),n2('à'),n2('angle'),n2('droit')]),phraseE(`Qui suis-je${NBSP}?`,[n2('Qui'),n2('suis-je')])],
      ['<span class="deux">un losange</span>','<span class="deux">un carré</span>','<span class="deux">un rectangle</span>'],
      [phraseE('les deux à la fois :',[p2('Les'),p2('deux'),p2('à'),p2('la'),p2('fois'),p2('fois')]),phraseE('un carré',[p2('carré')-.3,p2('carré')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Combien de<br>triangles&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le jeu vidéo des figures cachées",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
