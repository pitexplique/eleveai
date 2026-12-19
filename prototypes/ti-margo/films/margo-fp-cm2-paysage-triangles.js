/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 88 : « Le pont de l'ingénieure », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-triangles-paysage.json.
   Léna, ingénieure : isocèle (2 petits traits), équilatéral (3 petits traits), rectangle (petit carré).
   Q1 4 m, 4 m, 4 m → A équilatéral ; Q2 angle droit et deux côtés de 3 m → B rectangle et isocèle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP88P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP88P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP88P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP88P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP88P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP88P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP88P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP88P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP88P(c,txt,0,0,taille,'','',false); texteFP88P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP88P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP88P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP88P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* UNE POUTRE de métal de p à q (deux traits, rivets aux bouts) ; coul = couleur d'éclairage, sinon acier */
function poutreFP88P(c,p,q,{coul=null,lw=20}={}){ c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=lw+6; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke();
  c.strokeStyle=coul||'#868e96'; c.lineWidth=lw; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.fillStyle='#495057'; for(const r of [p,q]){ c.beginPath(); c.arc(...r,lw*.35,0,7); c.fill(); } }
/* UN TRIANGLE de poutres P (3 sommets), un côté i éclairé si eclaire(i) renvoie une couleur */
function triFP88P(c,P,eclaire=()=>null,{fond='rgba(255,236,153,.35)',lw=20}={}){ c.fillStyle=fond; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); P.forEach((p,i)=>poutreFP88P(c,p,P[(i+1)%3],{coul:eclaire(i),lw})); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP88P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP88P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP88P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP88P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];

FILMS['triangles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.315,'01-isocele':7.23,'02-equilateral':4.98,'03-rectangle':6.2,'04-question':18.73,'04b-reponse':13.185,'05-question':19.4,'05b-reponse':14.42,'06-appris':12.76,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-isocele':1.2,'02-equilateral':1.2,'03-rectangle':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['triangles'];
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
  const m0=M('00-accroche'), m1=M('01-isocele'), m2=M('02-equilateral'), m3=M('03-rectangle'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Léna')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  /* les triangles, justes : isocèle (côtés 0 et 2 égaux), équilatéral, rectangle en R3[0] ; Q1 équilatéral 4 m ; Q2 rectangle isocèle 3 m */
  const ISO=[[130,580],[380,170],[630,580]], EQ=polyFP88P(3,380,420,250), R3=[[150,580],[150,250],[700,580]];
  const Q1=polyFP88P(3,200,410,185), Q2=[[70,500],[70,200],[370,500]];

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP88P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP88P(c,T,mA('Isocèle'),'isocèle : 2 côtés égaux',-60,190,58,CRAIE.jaune,1180);
      ligneFP88P(c,T,mA('Équilatéral'),'équilatéral : 3 côtés égaux',-60,320,58,CRAIE.jaune,1180);
      ligneFP88P(c,T,mA('Rectangle'),'rectangle : 1 angle droit',-60,450,58,CRAIE.jaune,1180);
      ligneFP88P(c,T,mA('peut'),'rectangle ET isocèle : possible !',-60,590,52,CR,1180);
    } else if(T>=q2){ const rep=T>=r2, C=ctrFP88P(Q2); /* question 2 : rectangle et isocèle */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,640,720);
      triFP88P(c,Q2,i=>rep&&i===1&&T>=p2('troisième')?'#ffa94d':rep&&i!==1&&T>=p2('deux')?'#f783ac':null,{lw:16});
      const kc=rep&&T>=p2('angle')&&T<p2('donc')+.8?(.5+.5*Math.sin(T*9)>.5?'#e03131':BLEU):BLEU; carreFP88P(c,Q2[0],Q2[1],Q2[2],{coul:kc,s:40});
      if(rep&&T>=p2('deux')){ codeFP88P(c,Q2[0],Q2[1],2); codeFP88P(c,Q2[0],Q2[2],2); }
      if(T>=n2('mètres')){ for(const k of [1,2]){ const [x,y]=horsFP88P(Q2[0],Q2[k],C,60); et(n2('mètres'),'3 m',x,y,40,ROSE); } }
      if(!rep){ et(n2('angle'),'1 angle droit',220,90,46,BLEU,{maxW:560}); }
      else { et(p2('rectangle'),'1 angle droit : rectangle',220,70,38,VERT,{maxW:560}); et(p2('isocèle'),'2 côtés égaux : isocèle',220,140,38,VERT,{maxW:560});
        if(T>=p2('long')){ const [x,y]=horsFP88P(Q2[1],Q2[2],C,60); et(p2('long'),'plus long',x+20,y,36,ORANGE); }
        et(p2('oublie'),'✗ C oublie les côtés égaux',200,612,34,ROUGE,{maxW:580}); et(p2('troisième'),'✗ A : le 3e côté est plus long',200,668,34,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1, C=ctrFP88P(Q1); /* question 1 : 4 m, 4 m, 4 m */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,640,720);
      triFP88P(c,Q1,i=>rep&&T>=p1('trois')?'#f783ac':(!rep?clig(T,[n1('quatre'),n1('quatre',2),n1('quatre',3)][(i+2)%3]):null),{lw:16});
      for(let i=0;i<3;i++){ const t=[n1('mètres'),n1('mètres',2),n1('mètres',3)][(i+2)%3]; if(T>=t){ const [x,y]=horsFP88P(Q1[i],Q1[(i+1)%3],C,64); et(t,'4 m',x,y,40,ROSE); } }
      if(rep&&T>=p1('trois')) for(let i=0;i<3;i++) codeFP88P(c,Q1[i],Q1[(i+1)%3],3);
      if(!rep) et(n1('poutres'),'3 poutres',200,90,46,BLEU,{maxW:560});
      else { et(p1('équilatéral'),'3 côtés égaux : équilatéral',200,90,40,VERT,{lueur:T<p1('il',2)?1:0,maxW:560});
        et(p1('pas'),'✗ B : pas de petit carré',200,612,34,ROUGE,{maxW:580}); et(p1('sans'),'✗ C : quelconque = sans côtés égaux',200,668,32,ROUGE,{maxW:600}); }
    } else if(T>=l1){ /* la leçon : un triangle à la fois */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720);
      if(T>=l3){ triFP88P(c,R3,()=>null); if(T>=m3('carré')) carreFP88P(c,R3[0],R3[1],R3[2],{coul:clig(T,m3('carré'))||BLEU,s:48});
        et(m3('rectangle'),['rectangle :','1 angle droit'],870,360,54,VERT,{lueur:1,maxW:380}); }
      else if(T>=l2){ triFP88P(c,EQ,i=>T>=m2('trois')&&T<m2('il')?'#f783ac':null); if(T>=m2('même')) for(let i=0;i<3;i++) codeFP88P(c,EQ[i],EQ[(i+1)%3],3);
        et(m2('équilatéral'),['équilatéral :','3 côtés égaux'],870,360,54,VERT,{lueur:1,maxW:380}); }
      else { triFP88P(c,ISO,i=>i!==2&&T>=m1('deux')&&T<m1('On')?'#f783ac':null); if(T>=m1('trait')){ codeFP88P(c,ISO[0],ISO[1],1); codeFP88P(c,ISO[1],ISO[2],1); }
        et(m1('isocèle'),['isocèle :','2 côtés égaux'],870,360,54,VERT,{lueur:1,maxW:380}); }
    } else { /* l'accroche : le pont au-dessus de la rivière */
      const gr=c.createLinearGradient(0,0,0,460); gr.addColorStop(0,'#74c0fc'); gr.addColorStop(1,'#d0ebff'); c.fillStyle=gr; c.fillRect(-120,0,1300,720);
      c.fillStyle='#1971c2'; c.fillRect(-120,470,1300,250); c.fillStyle='#a9e34b'; c.fillRect(-120,560,330,160); c.fillStyle='#8ce99a'; c.fillRect(1100,470,80,250);
      c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let i=0;i<6;i++){ const y=520+i*30, x=300+((i*170+T*40)%800); c.beginPath(); c.moveTo(x,y); c.lineTo(x+70,y); c.stroke(); }
      const bas=[0,1,2,3,4,5,6].map(k=>[230+k*150,430]), haut=[0,1,2,3,4,5].map(k=>[305+k*150,280]), on=T>=m0('triangles');
      c.fillStyle='#495057'; c.fillRect(200,430,980,26);
      for(let k=0;k<6;k++){ const P=[bas[k],haut[k],bas[k+1]]; if(on){ c.fillStyle=`rgba(255,212,59,${.35+.25*Math.sin(T*6+k)})`; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); } }
      for(let k=0;k<6;k++){ poutreFP88P(c,bas[k],haut[k],{lw:14}); poutreFP88P(c,haut[k],bas[k+1],{lw:14}); if(k<5) poutreFP88P(c,haut[k],haut[k+1],{lw:14}); }
      persoFP88P(c,40,720,.92,{peau:'#8d5524',cheveux:'#1a1008',coupe:'queue',haut:'#e8590c',bas:'#1c3f7a',coiffe:'casque',gilet:1,mains:[[-66,-250],[80,-300]]});
      c.save(); c.translate(-30,720-.92*250); c.rotate(-.5); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(-14,-70,28,140,10); c.fill(); c.stroke(); c.restore();
      et(m0('Léna'),'Léna',40,48,52,BLEU); et(m0('ingénieure'),'ingénieure',360,48,48,VERT); et(m0('triangles'),'plein de triangles !',700,650,50,ORANGE,{lueur:1,maxW:700});
    }
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[phraseE('4 m, 4 m, 4 m.',[n1('quatre'),n1('mètres'),n1('quatre',2),n1('mètres',2),n1('quatre',3),n1('mètres',3)]),phraseE(`Comment est ce triangle${NBSP}?`,[n1('Comment'),n1('est'),n1('ce',2),n1('triangle',2)])],
      ['<span class="deux">équilatéral</span>','<span class="deux">rectangle</span>','<span class="deux">quelconque</span>'],
      [phraseE('3 côtés égaux :',[p1('trois'),p1('côtés'),p1('même')]),phraseE('il est équilatéral',[p1('il'),p1('est'),p1('équilatéral')])]),
    question('05-question','05b-reponse','B',[phraseE('1 angle droit,',[n2('un'),n2('angle'),n2('droit')]),phraseE('2 côtés de 3 m.',[n2('deux'),n2('côtés'),n2('de'),n2('trois'),n2('mètres')]),phraseE(`Comment est-il${NBSP}?`,[n2('Comment'),n2('est-il')])],
      ['<span class="deux">équilatéral</span>','<span class="deux">rectangle<br>et isocèle</span>','<span class="deux">rectangle<br>seulement</span>'],
      [phraseE('1 angle droit',[p2('un'),p2('angle'),p2('droit')]),phraseE('et 2 côtés égaux',[p2('Et'),p2('deux'),p2('côtés'),p2('même')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('00-accroche')-.3,'Comment est<br>ce triangle&nbsp;?');
  return { clips,FIN,titre:"Le pont de l'ingénieure",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
