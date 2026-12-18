/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 78 : « La marelle de la maîtresse », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-tracer-droites-paysage.json.
   Claire trace à la craie : perpendiculaire (un côté de l'angle droit de l'équerre sur la ligne, glisser jusqu'à E) ; parallèle (règle calée, l'équerre glisse).
   Q1 : perpendiculaire par F au-dessus de la ligne : B un côté sur la ligne, l'autre par F → B. Q2 : la règle ne bouge plus → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA78P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA78P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA78P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA78P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA78P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA78P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA78P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA78P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA78P(c,txt,0,0,taille,'','',false); texteDA78P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA78P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDA78P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* UN POINT en croix et son nom : (x, y) = le point ; nom = la lettre, posée à (x + dx, y + dy) (à l'extérieur de la figure, jamais sur un trait) ; taille ≥ 30 */
function pointDA78P(c,x,y,nom,{cote=[30,-34],taille=44,r=12,coul='#212529',coulNom='#c92a2a',lueur=0,z=1,fond='rgba(255,255,255,.85)'}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2.6,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.42); c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle=fond; c.lineJoin='round'; c.strokeText(nom,x+cote[0],y+cote[1]); c.fillStyle=coulNom; c.fillText(nom,x+cote[0],y+cote[1]); c.restore(); } }
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA78P(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* LA COUR : asphalte */
function courDA78P(c,x,y,w,h){ c.fillStyle='#5c6b7a'; c.fillRect(x,y,w,h); c.fillStyle='rgba(255,255,255,.05)'; for(let i=0;i<90;i++){ c.beginPath(); c.arc(x+(i*137)%w,y+(i*89)%h,3,0,7); c.fill(); } }
/* UN TRAIT DE CRAIE de P à Q (u = tracé) */
function craieTDA78P(c,P,Q,{u=1,coul='#f8f9fa',lw=9}={}){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...P); c.lineTo(P[0]+(Q[0]-P[0])*u,P[1]+(Q[1]-P[1])*u); c.stroke(); }
/* LA GRANDE RÈGLE en bois : un bord le long de la droite qui part de P vers « a » degrés (longueur L), le bois du côté gauche de ce sens (s = 1) ou droit (s = -1) */
function regleBDA78P(c,P,a,L,{l=56,s=1}={}){ const t=-a*Math.PI/180, u=[Math.cos(t),Math.sin(t)], n=[u[1]*s,-u[0]*s], Q=[P[0]+u[0]*L,P[1]+u[1]*L];
  c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.lineTo(Q[0]+n[0]*l,Q[1]+n[1]*l); c.lineTo(P[0]+n[0]*l,P[1]+n[1]*l); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#6b4423'; c.lineWidth=2.5; for(let k=20;k<L-10;k+=20){ const h=k%100===0?20:10, A=[P[0]+u[0]*k,P[1]+u[1]*k]; c.beginPath(); c.moveTo(...A); c.lineTo(A[0]+n[0]*h,A[1]+n[1]*h); c.stroke(); } }
/* UNE MAIN posée (vue de dessus) */
function mainDA78P(c,x,y,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#f1c27d'; c.strokeStyle='#a0703c'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,30,24,0,0,7); c.fill(); c.stroke(); for(const k of [-18,-6,6,18]){ c.beginPath(); c.ellipse(k,-30,6,16,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(-34,-4,14,7,-.6,0,7); c.fill(); c.stroke(); c.restore(); }

FILMS['tracer-droites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.16,'01-perpendiculaire':10.46,'02-caler':7.765,'03-glisser':6.85,'04-question':23.885,'04b-reponse':13.945,'05-question':17.305,'05b-reponse':12.01,'06-appris':10.3,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-perpendiculaire':1.2,'02-caler':1.2,'03-glisser':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['tracer-droites'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;} #carte .choix{font-size:56px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-perpendiculaire'), m2=M('02-caler'), m3=M('03-glisser'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Claire')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA78P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA78P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA78P(c,T,mA('perpendiculaire'),"perpendiculaire : l'équerre sur la ligne",-60,170,54,CRAIE.jaune,960); ligneDA78P(c,T,mA('parallèle'),"parallèle : l'équerre glisse",-60,360,54,CRAIE.jaune,960); ligneDA78P(c,T,mA('règle',2),'la règle ne bouge pas',-60,550,54,CRAIE.jaune,960);
      if(T>=mA('perpendiculaire')){ craieTDA78P(c,[890,250],[1110,250],{lw:6}); equerreFA(c,960,250,{a:0,sens:1,L1:130,L2:90}); }
      if(T>=mA('parallèle')){ craieTDA78P(c,[890,470],[1110,470],{lw:6}); regleBDA78P(c,[960,500],90,140,{s:1,l:30}); equerreFA(c,960,430,{a:0,sens:1,L1:130,L2:70}); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const Y=420, R=[10,Y+40], Ln=420; courDA78P(c,-105,0,610,470); craieTDA78P(c,[-70,Y],[485,Y]);
      const bouge=rep&&T>=p2('bouge'), th=bouge?-14*lisse(entreE(T,p2('bouge'),p2('bouge')+.8)):0, t=-(90+th)*Math.PI/180, u=[Math.cos(t),Math.sin(t)], nr=[-u[1],u[0]];
      regleBDA78P(c,R,90+th,Ln,{s:1}); const g=rep&&T>=p2('glisse')?lisse(entreE(T,p2('glisse'),p2('glisse')+1.2)):0, d=40+170*g, C0=[R[0]+u[0]*d,R[1]+u[1]*d];
      if(rep&&T>=p2('glisse')&&!bouge){ const y2=C0[1]; craieTDA78P(c,[R[0],y2],[485,y2],{u:lisse(entreE(T,p2('glisse')+.6,p2('glisse')+1.6)),coul:'#8ce99a'}); }
      if(bouge){ craieTDA78P(c,[R[0],Y-170],[485,Y-170],{coul:'rgba(140,233,154,.5)'}); const D=nr; craieTDA78P(c,C0,[C0[0]+D[0]*430,C0[1]+D[1]*430],{u:lisse(entreE(T,p2('bouge')+.6,p2('travers'))),coul:'#ff8787'}); }
      equerreFA(c,...C0,{a:th,sens:1,L1:260,L2:170});
      if(rep&&T>=p2('tiens')&&!bouge) mainDA78P(c,R[0]-18,R[1]-340,0);
      if(!rep){ et(n2('que'),`et la règle${NBSP}?`,195,560,52,ROSE,{lueur:1}); }
      else { et(p2('rail'),'la règle sert de rail',210,520,44,VERT,{maxW:500}); et(p2('travers'),['✗ règle qui bouge :','de travers !'],210,625,38,ROUGE,{maxW:500}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const Y=330, F=[200,110], H=[200,Y]; courDA78P(c,-105,0,610,400); craieTDA78P(c,[-70,Y],[485,Y]);
      pointDA78P(c,...F,'F',{cote:[-42,-4],coul:'#fff',coulNom:'#ffd43b',fond:'#1b2a22',taille:52,lueur:!rep&&T>=n1('F')&&T<n1('Le')+1?1:0});
      if(!rep){ et(n1('Comment'),`où mettre l'angle droit${NBSP}?`,205,480,46,ROSE,{lueur:1,maxW:460}); }
      else { equerreFA(c,...H,{a:0,sens:1,L1:280,L2:250,lueurCoin:T>=p1("l'angle")&&T<p1('A')?1:0,z:zoom(T,r1+.1,.4)}); if(T>=p1('ligne')) craieTDA78P(c,F,H,{u:entreE(T,p1('passe'),p1('F')+.4),coul:'#ffd43b'}); if(T>=p1("l'angle")) codeFA(c,H,[H[0]-50,Y],[H[0],Y-50],{t:34});
        et(lettre('04b-reponse','A'),["✗ A : l'angle droit doit","être sur la ligne"],210,520,38,ROUGE,{maxW:500}); et(lettre('04b-reponse','C'),['✗ C : ça ne passe','pas par F'],210,635,38,ROUGE,{maxW:500}); }
    } else if(T>=l3){
      const Y=520, X=400, Y2=280, k=lisse(entreE(T,m3('glisser'),m3('règle')+.4)), yc=Y-(Y-Y2)*k; courDA78P(c,-120,0,1300,720); craieTDA78P(c,[-70,Y],[1130,Y]);
      regleBDA78P(c,[X,Y+90],90,560,{s:1}); if(T>=m3('trace')) craieTDA78P(c,[X,Y2],[1130,Y2],{u:entreE(T,m3('trace'),m3('trace')+1),coul:'#ffd43b'});
      equerreFA(c,X,yc,{a:0,sens:1,L1:320,L2:240,alpha:T>=m3('parallèle')?.5:1});
      if(T>=m3('parallèle')) for(const x of [620,850,1080]) ecartDA78P(c,[x,Y2+14],[x,Y-14],{coul:'#8ce99a',lw:6});
      et(m3('glisser'),"je fais glisser l'équerre",820,90,46,VERT); et(m3('parallèle'),'parallèle à la première !',790,645,46,ORANGE,{lueur:1});
    } else if(T>=l2){
      const Y=520, X=400; courDA78P(c,-120,0,1300,720); craieTDA78P(c,[-70,Y],[1130,Y]);
      if(T>=m2("l'équerre")) equerreFA(c,X,Y,{a:0,sens:1,L1:320,L2:240,z:zoom(T,m2("l'équerre"),.4)});
      if(T>=m2('cale')){ const d=60*(1-lisse(entreE(T,m2('cale'),m2('contre')+.3))); regleBDA78P(c,[X-d,Y+90],90,560,{s:1}); }
      et(m2('parallèle'),'une parallèle',820,90,56,ORANGE); et(m2('cale'),'je cale la règle',820,640,50,VERT);
    } else if(T>=l1){
      const Y=470, E=[600,Y], t0=m1('pose'), tg=m1('glisse'), tE=m1('E'), tt=m1('trace')-.35; courDA78P(c,-120,0,1300,720); craieTDA78P(c,[-70,Y],[1130,Y]);
      pointDA78P(c,...E,'E',{cote:[-34,44],coul:'#fff',coulNom:'#ffd43b',fond:'#1b2a22',taille:52,z:zoom(T,m1('point'),.4),lueur:T>=tE&&T<tt?1:0});
      if(T>=t0){ const x=250+(E[0]-250)*lisse(entreE(T,tg,tE)); equerreFA(c,x,Y,{a:0,sens:1,L1:320,L2:240,lueurCoin:T>=m1("l'angle")&&T<tg?1:0,z:zoom(T,t0,.4)}); }
      if(T>=tt){ craieTDA78P(c,E,[E[0],40],{u:entreE(T,tt,tt+.5),coul:'#ffd43b'}); codeFA(c,E,[E[0]+100,Y],[E[0],Y-100],{t:40,u:entreE(T,tt+.4,tt+.7)}); }
      et(m1('perpendiculaire'),'une perpendiculaire',300,600+40,54,ORANGE); et(m1('ligne'),'un côté sur la ligne',880,640,44,VERT);
    } else { /* l'accroche */
      courDA78P(c,-120,0,1300,720); craieTDA78P(c,[420,560],[1130,560]);
      for(const [x,y] of [[940,280],[1060,280],[1000,400]]){ c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=6; c.strokeRect(x-55,y-55,110,110); }
      regleBDA78P(c,[460,632],0,620,{s:-1}); equerreFA(c,820,622,{a:0,sens:1,L1:280,L2:180,coul:'rgba(233,196,106,.9)',bord:'#8a5a2b'});
      const o=lisse(entreE(T,m0('trace'),m0('trace')+.8)); persoDA78P(c,200,690,.98,{peau:'#e0ac69',cheveux:'#8a5a2b',coupe:'chignon',haut:'#2b8a3e',bas:'#343a40',mains:[[-70,-260],[100+80*o,-250+60*o]]});
      c.fillStyle='#fff'; c.beginPath(); c.roundRect(200+100+80*o-6,690-250+60*o-30,12,36,4); c.fill();
      et(m0('Claire'),'Claire',200,70,58,BLEU); et(m0("d'école"),"maîtresse d'école",590,70,52,VERT); et(m0('marelle'),'une marelle',965,170,46,ORANGE); et(m0('règle'),'règle',380,648,38,BLEU); et(m0('équerre'),'équerre',690,490,38,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('La perpendiculaire',[n1('la'),n1('perpendiculaire')]),phraseE('qui passe par F,',[n1('qui'),n1('passe'),n1('par'),n1('F')]),phraseE('au-dessus de la ligne.',[n1('au-dessus'),n1('de'),n1('la',2),n1('ligne',2)]),phraseE('Où mettre',[n1('Comment'),n1('placer')]),phraseE(`l'angle droit${NBSP}?`,[n1("l'angle"),n1('droit')])],['<span class="deux">son coin sur<br>le point F</span>','<span class="deux">un côté sur la ligne,<br>l\'autre passe par F</span>','<span class="deux">au bout<br>de la ligne</span>'],[phraseE("un côté sur la ligne, l'autre par F",[p1('Un'),p1('côté'),p1('sur'),p1('la'),p1('ligne'),p1("l'autre"),p1('par'),p1('F')])]),
    question('05-question','05b-reponse','A',[phraseE("L'équerre glisse.",[n2("l'équerre"),n2('glisse')]),phraseE(`Et la règle${NBSP}?`,[n2('Et'),n2('la'),n2('règle')])],['<span class="deux">elle ne<br>bouge plus</span>','<span class="deux">elle glisse<br>avec l\'équerre</span>','<span class="deux">je l\'enlève</span>'],[phraseE('elle ne bouge pas',[p2('règle'),p2('tiens'),p2('bien'),p2('fort')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-glisser')-.3,'Tracer une<br>parallèle&nbsp;?');
  return { clips,FIN,titre:"La marelle de la maîtresse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
