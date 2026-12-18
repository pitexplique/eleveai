/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 79 : « Les allées de la directrice de supermarché », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-droites-defi-paysage.json.
   Nora : dans un défi, je dessine, je code, je regarde. Allées 1 et 3 parallèles à l'allée 2 → parallèles entre elles.
   Q1 : allées 1 et 2 parallèles, passage ⟂ allée 1 : C perpendiculaires → C. Q2 : jus et pains ⟂ au grand passage : B parallèles → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA79P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA79P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA79P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA79P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA79P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA79P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA79P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA79P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA79P(c,txt,0,0,taille,'','',false); texteDA79P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA79P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDA79P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA79P(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* UNE ALLÉE du plan : bande claire horizontale ou verticale autour de sa droite (P → Q), rayons de chaque côté, la droite au milieu */
function alleeDA79P(c,P,Q,{lueur=0,coul='#e8590c',rayons=true,u=1,b=1}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1]), ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, nx=-uy, ny=ux, B=[P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u];
  if(rayons){ c.fillStyle='#c5f6fa'; c.strokeStyle='#1098ad'; c.lineWidth=3; for(const s of [-1,1]){ c.beginPath(); c.moveTo(P[0]+nx*s*36*b,P[1]+ny*s*36*b); c.lineTo(B[0]+nx*s*36*b,B[1]+ny*s*36*b); c.lineTo(B[0]+nx*s*58*b,B[1]+ny*s*58*b); c.lineTo(P[0]+nx*s*58*b,P[1]+ny*s*58*b); c.closePath(); c.fill(); c.stroke(); } }
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.7*lueur})`; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=coul; c.lineWidth=9; c.lineCap='butt'; c.beginPath(); c.moveTo(...P); c.lineTo(...B); c.stroke(); }
/* LE PLAN : papier blanc quadrillé léger */
function planDA79P(c,x,y,w,h){ c.fillStyle='#fff'; c.fillRect(x,y,w,h); c.strokeStyle='#e9ecef'; c.lineWidth=2; for(let i=x+40;i<x+w;i+=40){ c.beginPath(); c.moveTo(i,y); c.lineTo(i,y+h); c.stroke(); } for(let j=y+40;j<y+h;j+=40){ c.beginPath(); c.moveTo(x,j); c.lineTo(x+w,j); c.stroke(); } c.strokeStyle='#adb5bd'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
const nomADA79P=(c,txt,x,y,coul='#1864ab',t=32)=>{ c.save(); c.font=`900 ${t}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='#fff'; c.strokeText(txt,x,y); c.fillStyle=coul; c.fillText(txt,x,y); c.restore(); };

FILMS['droites-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.835,'01-methode':7.095,'02-trois-paralleles':8.395,'03-conclure':7.405,'04-question':20.725,'04b-reponse':14.25,'05-question':19.165,'05b-reponse':15.35,'06-appris':8.9,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-methode':1.2,'02-trois-paralleles':1.2,'03-conclure':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['droites-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:1em;line-height:1.08;} #carte .choix{font-size:44px!important;} #titre{font-size:50px!important;white-space:nowrap;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-methode'), m2=M('02-trois-paralleles'), m3=M('03-conclure'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Nora')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA79P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA79P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA79P(c,T,mA('dessine'),'je dessine et je code',-60,150,56,CRAIE.jaune,930); ligneDA79P(c,T,mA('perpendiculaires'),'deux perpendiculaires à une même droite',-60,330,50,CRAIE.jaune,1000); ligneDA79P(c,T,mA('parallèles'),'→ parallèles entre elles',-60,510,56,CRAIE.jaune,930);
      if(T>=mA('perpendiculaires')){ c.strokeStyle='#74c0fc'; c.lineWidth=7; c.beginPath(); c.moveTo(880,620); c.lineTo(1115,620); c.stroke(); c.strokeStyle='#ffc078'; for(const x of [940,1055]){ c.beginPath(); c.moveTo(x,630); c.lineTo(x,420); c.stroke(); codeFA(c,[x,620],[x+34,620],[x,586],{t:26}); } }
      if(T>=mA('parallèles')) ecartDA79P(c,[948,480],[1047,480],{coul:'#8ce99a',lw:5});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      planDA79P(c,-100,12,600,420); const Y=128, XJ=40, XP=330, B=338;
      alleeDA79P(c,[-75,Y],[475,Y],{coul:'#1c7ed6',b:.76}); nomADA79P(c,'grand passage',200,46,'#1c7ed6',28);
      for(const [x,n,t] of [[XJ,'jus',n2('jus')],[XP,'pains',n2('pains')]]) if(T>=t){ alleeDA79P(c,[x,Y],[x,B],{b:.76}); codeFA(c,[x,Y],[x+50,Y],[x,Y+50],{t:30}); nomADA79P(c,`allée des ${n}`,x,B+42,'#1864ab',28); }
      if(rep&&T>=p2("l'écart")) for(const y of [215,300]) ecartDA79P(c,[XJ+52,y],[XP-52,y],{coul:'#2b8a3e',lw:6});
      if(!rep){ et(n2('Comment'),`et entre elles${NBSP}?`,195,500,50,ROSE,{lueur:1,maxW:528}); }
      else { et(p2('parallèles'),'même écart → parallèles',195,487,42,VERT,{maxW:560}); et(lettre('05b-reponse','A'),'✗ A : sans faire le dessin',195,565,38,ROUGE,{maxW:560}); et(p2('C'),'✗ C : elles ne se coupent jamais',195,655,36,ROUGE,{maxW:560}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      planDA79P(c,-100,12,600,420); const X=150, Y1=128, Y2=288, ty=rep?p1("l'équerre"):1e9, tc=rep?p1('colle'):1e9;
      alleeDA79P(c,[-75,Y1],[475,Y1],{b:.76}); alleeDA79P(c,[-75,Y2],[475,Y2],{b:.76}); nomADA79P(c,'allée 1',-30,Y1-82,'#1864ab',28); nomADA79P(c,'allée 2',-30,Y2+76,'#1864ab',28);
      const bas=rep&&T>=p1('prolonge')?Y1+70+(Y2+70-Y1-70)*lisse(entreE(T,p1('prolonge'),p1('passage')+.5)):Y1+70;
      alleeDA79P(c,[X,34],[X,bas],{rayons:false,coul:'#1c7ed6'}); nomADA79P(c,'grand passage',X+150,46,'#1c7ed6',28);
      codeFA(c,[X,Y1],[X-50,Y1],[X,Y1+50],{t:30});
      if(rep&&T>=ty){ const y=Y1+(Y2-Y1)*lisse(entreE(T,ty,tc)); equerreFA(c,X,y,{a:0,sens:1,L1:170,L2:110,lueurCoin:T>=tc?1:0}); }
      if(rep&&T>=tc) codeFA(c,[X,Y2],[X-50,Y2],[X,Y2+50],{t:30});
      if(!rep){ et(n1('Comment'),`passage et allée 2${NBSP}?`,195,500,46,ROSE,{lueur:1,maxW:528}); }
      else { et(p1('direction'),'même direction que l’allée 1',195,480,38,VERT,{maxW:560}); et(p1('perpendiculaires'),'perpendiculaires',195,590,52,VERT,{lueur:1,maxW:528}); }
    } else if(T>=l3){
      planDA79P(c,-90,30,1240,570); const Ys=[150,320,490], lu=T>=m3("l'allée")?1:0;
      Ys.forEach((y,i)=>{ alleeDA79P(c,[80,y],[760,y],{lueur:i!==1?lu:0}); nomADA79P(c,`allée ${i+1}`,-10,y,'#1864ab',34); });
      if(T>=m3('couperont')) for(const x of [420]) ecartDA79P(c,[x,Ys[0]+8],[x,Ys[2]-8],{coul:'#2b8a3e',lw:6});
      et(m3('parallèles'),'1 et 3 : parallèles entre elles',560,660,42,VERT,{lueur:1});
    } else if(T>=l2){
      planDA79P(c,-90,30,1240,600); const Ys=[150,320,490], tt=[m2('un'),m2('deux'),m2('trois')];
      Ys.forEach((y,i)=>{ if(T>=tt[i]-.3){ alleeDA79P(c,[80,y],[760,y],{u:entreE(T,tt[i]-.3,tt[i]+.4)}); nomADA79P(c,`allée ${i+1}`,-10,y,'#1864ab',34); } });
      if(T>=m2('parallèle')) for(const x of [250,600]) ecartDA79P(c,[x,Ys[0]+8],[x,Ys[1]-8],{coul:'#2b8a3e',lw:6});
      if(T>=m2('parallèle',2)) for(const x of [250,600]) ecartDA79P(c,[x,Ys[1]+8],[x,Ys[2]-8],{coul:'#2b8a3e',lw:6});
      et(m2('parallèle'),['1 et 2 :','même écart'],955,235,40,VERT); if(T>=m2('parallèle',2)) et(m2('parallèle',2),['3 et 2 :','même écart'],955,405,40,VERT);
    } else if(T>=l1){
      planDA79P(c,680,60,460,520);
      ligneDA79P(c,T,m1('défi'),'Défi :',-60,110,64,'#f8f9fa'); ligneDA79P(c,T,m1('dessin'),'1. je dessine',-60,260,60,CRAIE.jaune); ligneDA79P(c,T,m1('code'),'2. je code',-60,410,60,CRAIE.jaune); ligneDA79P(c,T,m1('regarde'),'3. je regarde',-60,560,60,CRAIE.jaune);
      if(T>=m1('dessin')){ const u=entreE(T,m1('dessin'),m1('dessin')+.8); alleeDA79P(c,[710,200],[1110,200],{rayons:false,u}); alleeDA79P(c,[710,420],[1110,420],{rayons:false,u}); alleeDA79P(c,[910,90],[910,550],{rayons:false,u,coul:'#1c7ed6'}); }
      if(T>=m1('code')){ codeFA(c,[910,200],[860,200],[910,250],{t:30}); codeFA(c,[910,420],[860,420],[910,470],{t:30}); }
      if(T>=m1('regarde')){ c.fillStyle='rgba(255,212,59,.35)'; c.fillRect(690,70,440,500); }
    } else { /* l'accroche */
      c.fillStyle='#f1f3f5'; c.fillRect(-120,0,1300,720); c.fillStyle='#dee2e6'; c.fillRect(-120,600,1300,120);
      const cols=['#ff8787','#ffd43b','#69db7c','#74c0fc','#b197fc'];
      for(const x0 of [420,800]){ c.fillStyle='#868e96'; c.fillRect(x0,170,300,430); for(let j=0;j<4;j++){ c.fillStyle='#495057'; c.fillRect(x0,250+j*95,300,10); for(let i=0;i<7;i++){ c.fillStyle=cols[(i+j+(x0>500?2:0))%5]; c.fillRect(x0+10+i*41,195+j*95,32,52); } } }
      const o=lisse(entreE(T,m0('dessine'),m0('dessine')+.8)), px=190, py=712; persoDA79P(c,px,py,.98,{peau:'#c68642',cheveux:'#1a1008',coupe:'queue',gilet:'#2b8a3e',bandes:'#fff',haut:'#fff',bas:'#343a40',mains:[[-80,-290],[80,-290]]});
      planDA79P(c,px-95,py-350,190,120); if(o>0){ c.strokeStyle='#e8590c'; c.lineWidth=4; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(px-80,py-325+k*35); c.lineTo(px-80+160*o,py-325+k*35); c.stroke(); } }
      et(m0('Nora'),'Nora',190,62,58,BLEU); et(m0('directrice'),'directrice de supermarché',740,80,50,VERT); et(m0('plan'),'le nouveau plan',190,170,42,ORANGE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Allées 1 et 2 : parallèles.',[n1('allées'),n1('un'),n1('et'),n1('deux'),n1('deux'),n1('parallèles')]),phraseE('Le grand passage',[n1('grand'),n1('grand'),n1('passage')]),phraseE('perpendiculaire à',[n1('perpendiculaire'),n1('à')]),phraseE(`l'allée${NBSP}1.`,[n1("l'allée")]),phraseE(`Passage et allée 2${NBSP}?`,[n1('passage',2),n1('et',2),n1("l'allée",2),n1('deux',2)])],['parallèles','<span class="deux">on ne peut<br>pas savoir</span>','perpendiculaires'],[phraseE('perpendiculaires',[p1('perpendiculaires')])]),
    question('05-question','05b-reponse','B',[phraseE(`Jus${NBSP}: perpendiculaire`,[n2('jus'),n2('perpendiculaire')]),phraseE('au passage.',[n2('au'),n2('passage')]),phraseE(`Pains${NBSP}: aussi.`,[n2('pains'),n2('aussi')]),phraseE(`Et entre elles${NBSP}?`,[n2('Comment'),n2('entre'),n2('elles')])],['perpendiculaires','parallèles','sécantes'],[phraseE('parallèles',[p2('parallèles')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-conclure')-.3,'Parallèles ou<br>perpendiculaires&nbsp;?');
  return { clips,FIN,titre:"Les allées de la directrice de supermarché",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
