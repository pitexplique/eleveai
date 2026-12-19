/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 94 : « Les pavillons de la navigatrice », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-proprietes-figures-paysage.json.
   Hana coud des pavillons : losange (4 côtés égaux, diagonales perpendiculaires) ; rectangle (diagonales égales, coupées en leur milieu) ; carré = les deux.
   Q1 deux bandes de 80 cm croisées en leur milieu, pas à angle droit → B rectangle ; Q2 losange de côté 30 cm → A 120 cm de ruban.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP94P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP94P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP94P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP94P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP94P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP94P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP94P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP94P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP94P(c,txt,0,0,taille,'','',false); texteFP94P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP94P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP94P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP94P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP94P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP94P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP94P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP94P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function segFP94P(c,p,q,coul='#212529',lw=6){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }
function tissuFP94P(c,P,fond){ c.fillStyle=fond; c.strokeStyle='#495057'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.stroke(); }
const milFP94P=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];

FILMS['proprietes-figures']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":11.57,"01-losange":10.47,"02-rectangle":7.59,"03-carre":6.325,"04-question":19.27,"04b-reponse":12.465,"05-question":20.59,"05b-reponse":11.255,"06-appris":13.095,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-losange":1.2,"02-rectangle":1.2,"03-carre":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['proprietes-figures'];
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
  const m0=M('00-accroche'), m1=M('01-losange'), m2=M('02-rectangle'), m3=M('03-carre'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Hana')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const LOS=[[380,140],[520,380],[380,620],[240,380]], RECT=[[140,200],[620,200],[620,560],[140,560]], CAR=[[200,200],[560,200],[560,560],[200,560]];
  const C1=[200,360], L1=200, a1=Math.PI/6, B1=[[C1[0]-L1*Math.cos(a1),C1[1]-L1*Math.sin(a1)],[C1[0]+L1*Math.cos(a1),C1[1]+L1*Math.sin(a1)]], B2=[[C1[0]+L1*Math.cos(a1),C1[1]-L1*Math.sin(a1)],[C1[0]-L1*Math.cos(a1),C1[1]+L1*Math.sin(a1)]];
  const QR=[B1[0],B2[0],B1[1],B2[1]], FAN=[[200,160],[310,360],[200,560],[90,360]], BL='#f8f9fa';
  const diag=(c,P,coul=BL,lw=12)=>{ segFP94P(c,P[0],P[2],coul,lw); segFP94P(c,P[1],P[3],coul,lw); };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP94P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP94P(c,T,mA('rectangle'),'rectangle : 4 angles droits, diagonales égales',-60,210,46,CRAIE.jaune,1180);
      ligneFP94P(c,T,mA('losange'),'losange : 4 côtés égaux, diagonales perpendiculaires',-60,360,44,CRAIE.jaune,1180);
      ligneFP94P(c,T,mA('carré'),'carré : tout à la fois !',-60,510,56,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le ruban autour du fanion */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,640,720); tissuFP94P(c,FAN,'#ffa94d');
      FAN.forEach((p,i)=>codeFP94P(c,p,FAN[(i+1)%4],1));
      if(T>=n2('ruban')&&!rep){ c.strokeStyle=`rgba(230,73,128,${.5+.5*Math.sin(T*6)})`; c.lineWidth=5; c.setLineDash([12,8]); c.beginPath(); FAN.map(p=>[200+(p[0]-200)*1.12,360+(p[1]-360)*1.12]).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke(); c.setLineDash([]); }
      if(rep) FAN.forEach((p,i)=>{ if(T>=p2('quatre')+i*.35) segFP94P(c,p,FAN[(i+1)%4],'#e64980',10); });
      if(T>=n2('trente')){ const [x,y]=horsFP94P(FAN[0],FAN[1],[200,360],60); et(n2('trente'),'30 cm',x+16,y,32,ROSE); }
      if(!rep) et(n2('Combien'),`combien de ruban${NBSP}?`,200,70,44,ROSE,{lueur:1,maxW:560});
      else { formuleFP94P(c,T,[[p2('trente'),'30'],[p2('fois'),' × 4'],[p2('cent')-.1,' = '],[p2('cent'),'120 cm',VERT]],200,70,44,{maxW:560});
        et(p2('compte'),'✗ B : 2 côtés seulement',200,612,32,ROUGE,{maxW:600}); et(p2('oublie'),'✗ C : il en oublie un',200,668,32,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : deux bandes croisées */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,640,720);
      if(rep){ tissuFP94P(c,QR,'#74c0fc'); if(T>=p1('rectangle')) QR.forEach((p,i)=>carreFP94P(c,p,QR[(i+1)%4],QR[(i+3)%4],{coul:'#1c7ed6',s:28})); }
      segFP94P(c,...B1,'#f76707',14); segFP94P(c,...B2,'#e64980',14); c.fillStyle='#212529'; c.beginPath(); c.arc(...C1,9,0,7); c.fill();
      [[B1,1],[B2,-1]].forEach(([B,s])=>{ const m=milFP94P(B[0],C1), m2=milFP94P(C1,B[1]); codeFP94P(c,B[0],C1,1,'#212529',34); codeFP94P(c,C1,B[1],1,'#212529',34); });
      if(T>=n1('centimètres')){ et(n1('centimètres'),'80 cm',C1[0]-110,C1[1]-130,30,ORANGE); et(n1('centimètres'),'80 cm',C1[0]+110,C1[1]-130,30,ROSE); }
      if(!rep){ et(n1('Quelle'),`quelle figure${NBSP}?`,200,70,44,ROSE,{lueur:1,maxW:560}); et(n1('angle'),'pas à angle droit',200,620,34,BLEU,{maxW:560}); }
      else { et(p1('milieu'),['diagonales égales,','coupées en leur milieu'],200,70,34,VERT,{lueur:T<p1('Pour')?1:0,maxW:560});
        et(p1('croiser'),'✗ A, C : il faudrait un angle droit',200,668,32,ROUGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720);
      if(T>=l3){ tissuFP94P(c,CAR,'#ff8787'); diag(c,CAR); CAR.forEach((p,i)=>{ carreFP94P(c,p,CAR[(i+1)%4],CAR[(i+3)%4],{s:34}); codeFP94P(c,p,CAR[(i+1)%4],1); });
        carreFP94P(c,[380,380],CAR[0],CAR[1],{s:30,coul:'#212529'});
        et(m3('propriétés'),'toutes ces propriétés',870,200,40,BLEU,{maxW:400}); et(m3('rectangle'),['carré :','rectangle','ET losange'],870,420,50,VERT,{lueur:1,maxW:400}); }
      else if(T>=l2){ tissuFP94P(c,RECT,'#4dabf7'); if(T>=m2('diagonales')){ diag(c,RECT); const M=[380,380]; RECT.forEach(p=>codeFP94P(c,p,M,1,'#e03131',36)); }
        if(T>=m2('milieu')){ const b=Math.sin(T*10)>0&&T<m2('milieu')+1.6; c.fillStyle=b?'#e03131':'#212529'; c.beginPath(); c.arc(380,380,b?13:9,0,7); c.fill(); }
        et(m2('longueur'),['rectangle :','diagonales de','même longueur'],870,260,44,VERT,{lueur:1,maxW:400}); et(m2('milieu'),['se coupent','en leur milieu'],870,500,44,ORANGE,{maxW:400}); }
      else { tissuFP94P(c,LOS,'#ffd43b'); if(T>=m1('quatre')) LOS.forEach((p,i)=>codeFP94P(c,p,LOS[(i+1)%4],1));
        if(T>=m1('bandes')) diag(c,LOS); if(T>=m1('angle')) carreFP94P(c,[380,380],LOS[1],LOS[0],{s:30,coul:'#e03131'});
        et(m1('losange'),['losange :','4 côtés égaux'],870,260,50,VERT,{lueur:1,maxW:400}); et(m1('angle'),['diagonales','perpendiculaires'],870,480,44,ORANGE,{maxW:400}); }
    } else { /* l'accroche : le pont du voilier */
      c.fillStyle='#a5d8ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#1971c2'; c.fillRect(-120,520,1300,200); c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(100,520); c.lineTo(1150,520); c.lineTo(1080,640); c.lineTo(180,640); c.closePath(); c.fill();
      c.fillStyle='#8a5a2b'; c.fillRect(700,60,16,460); c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(708,70); c.lineTo(1100,500); c.stroke();
      if(T>=m0('pavillons')){ const fl=[[(x,y)=>[[x,y-40],[x+30,y],[x,y+40],[x-30,y]],'#ffd43b'],[(x,y)=>[[x-40,y-28],[x+40,y-28],[x+40,y+28],[x-40,y+28]],'#4dabf7'],[(x,y)=>[[x-32,y-32],[x+32,y-32],[x+32,y+32],[x-32,y+32]],'#ff8787']];
        fl.forEach(([P,k],i)=>{ const x=800+i*110, y=200+i*120; tissuFP94P(c,P(x,y),k); }); }
      persoFP94P(c,200,720,.95,{peau:'#f1c27d',cheveux:'#212529',coupe:'chignon',haut:'#fcc419',bas:'#1c3f7a',mains:[[-60,-250],[100,-260]]});
      et(m0('Hana'),'Hana',200,50,52,BLEU); et(m0('navigatrice'),'navigatrice',520,50,48,VERT); et(m0('propriétés'),'les bonnes propriétés',640,662,44,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('2 bandes de 80 cm,',[n1('deux'),n1('bandes'),n1('de'),n1('quatre-vingts'),n1('centimètres')]),phraseE('pas à angle droit.',[n1('pas'),n1('à'),n1('angle'),n1('droit')]),phraseE(`Quelle figure${NBSP}?`,[n1('Quelle'),n1('figure')])],
      ['<span class="deux">un losange</span>','<span class="deux">un rectangle</span>','<span class="deux">un carré</span>'],
      [phraseE('diagonales égales,',[p1('diagonales'),p1('même')]),phraseE('coupées en leur milieu',[p1('coupent'),p1('en'),p1('leur'),p1('milieu')]),phraseE('un rectangle',[p1('un'),p1('rectangle')])]),
    question('05-question','05b-reponse','A',[phraseE(`Côté du losange${NBSP}: 30${NBSP}cm.`,[n2('côté'),n2('ce'),n2('losange'),n2('mesure'),n2('trente'),n2('centimètres')]),phraseE(`Combien de ruban${NBSP}?`,[n2('Combien'),n2('de',2),n2('ruban')])],
      ['<span class="deux">120 cm</span>','<span class="deux">60 cm</span>','<span class="deux">90 cm</span>'],
      [phraseE('30 × 4 = 120 cm',[p2('trente'),p2('fois'),p2('quatre',2),p2('cent')-.1,p2('cent'),p2('centimètres')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Quelle<br>figure&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les pavillons de la navigatrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
