/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 76 : « Les rails du conducteur de tramway », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-paralleles-paysage.json.
   Ousmane : deux rails, toujours le même écart → parallèles ; pour mesurer l'écart, la règle à angle droit avec le rail.
   Q1 : que mesurer ? A l'écart à plusieurs endroits, B la longueur, C la largeur d'un rail → A. Q2 : écart 4 cm à gauche, 3 cm à droite : B non, elles se couperont → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA76P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA76P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA76P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA76P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA76P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA76P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA76P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA76P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA76P(c,txt,0,0,taille,'','',false); texteDA76P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA76P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDA76P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function pointDA76P(c,x,y,nom,{cote=[30,-34],taille=44,r=12,coul='#212529',coulNom='#c92a2a',lueur=0,z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2.6,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.42); c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='rgba(255,255,255,.85)'; c.lineJoin='round'; c.strokeText(nom,x+cote[0],y+cote[1]); c.fillStyle=coulNom; c.fillText(nom,x+cote[0],y+cote[1]); c.restore(); } }
/* UN TRAIT DROIT de P vers Q, de trois genres : 'segment' (s'arrête net en P et en Q, petit trait à chaque extrémité), 'demi' (demi-droite : s'arrête net en P,
   passe par Q et continue de « loin » px après Q, puis « … »), 'droite' (déborde de « loin » px des deux côtés, puis « … » des deux côtés).
   u (0 → 1) = tracé depuis P ; lueur = halo jaune ; bouts:false = sans les « … ». */
function traitDA76P(c,P,Q,genre,{coul='#212529',lw=8,u=1,lueur=0,loin=200,bouts=true}={}){ if(u<=0) return; u=Math.min(1,u);
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L;
  const a=genre==='droite'?[P[0]-ux*loin,P[1]-uy*loin]:P, b=genre==='segment'?Q:[Q[0]+ux*loin,Q[1]+uy*loin];
  const B=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw+20; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(...a); c.lineTo(...B); c.stroke();
  const t=lw*2.3, tic=p=>{ c.beginPath(); c.moveTo(p[0]-uy*t,p[1]+ux*t); c.lineTo(p[0]+uy*t,p[1]-ux*t); c.stroke(); };
  if(genre!=='droite') tic(P); if(genre==='segment'&&u>=1) tic(Q);
  if(bouts&&u>=1){ const pts=genre==='droite'?[[a,-1],[b,1]]:genre==='demi'?[[b,1]]:[]; for(const [p,s] of pts) for(let k=1;k<=3;k++){ c.beginPath(); c.arc(p[0]+s*ux*k*lw*2.2,p[1]+s*uy*k*lw*2.2,lw*.55,0,7); c.fill(); } } }
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA76P(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* LES RAILS vus de dessus, de x0 à x1 : les deux rails aux hauteurs y1 et y2 (traverses en bois, rails en acier) */
function railsDA76P(c,x0,x1,y1,y2,{lueur=0}={}){ c.fillStyle='#a47148'; c.strokeStyle='#6b4423'; c.lineWidth=3; for(let x=x0+20;x<x1-10;x+=62){ if(x<-83||x+30>1139) continue; /* traverses loin du cadre */ c.beginPath(); c.rect(x,y1-34,30,y2-y1+68); c.fill(); c.stroke(); }
  for(const y of [y1,y2]){ if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*lueur})`; c.lineWidth=34; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); }
    c.strokeStyle='#495057'; c.lineWidth=16; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y-3); c.lineTo(x1,y-3); c.stroke(); } }
/* UNE RÈGLE posée debout : le bord gradué à x (graduations vers la droite), de yH à yB */
function regleVDA76P(c,x,yH,yB,{coul='#ffe8a3',bord='#8a6d00',a=0}={}){ c.save(); c.translate(x,yB); c.rotate(a); const h=yB-yH; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.rect(0,-h,58,h); c.fill(); c.stroke();
  c.strokeStyle='#343a40'; c.lineCap='butt'; for(let k=0;k*10<h-6;k++){ c.lineWidth=k%5?2.5:4; c.beginPath(); c.moveTo(0,-k*10-8); c.lineTo(k%5?12:22,-k*10-8); c.stroke(); } c.restore(); }
/* LE TRAMWAY de côté : l'avant (la cabine) à gauche en x, le bas en yBas ; vitre de la cabine percée (le conducteur est dessiné avant) */
function tramDA76P(c,x,yBas){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x+40,yBas-60); c.lineTo(x,yBas-260); c.quadraticCurveTo(x+10,yBas-430,x+120,yBas-440); c.lineTo(x+1200,yBas-440); c.lineTo(x+1200,yBas-60); c.closePath();
  c.moveTo(x+30,yBas-290); c.lineTo(x+60,yBas-410); c.lineTo(x+330,yBas-410); c.lineTo(x+330,yBas-240); c.lineTo(x+40,yBas-240); c.closePath(); c.fill('evenodd'); c.stroke();
  c.fillStyle='#1c7ed6'; c.fillRect(x+20,yBas-200,1180,40); c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=4; for(let k=0;k<4;k++){ c.beginPath(); c.rect(x+380+k*190,yBas-400,150,150); c.fill(); c.stroke(); }
  c.fillStyle='#343a40'; for(const a of [140,520,900]){ c.beginPath(); c.arc(x+a,yBas-50,34,0,7); c.fill(); } }

FILMS['paralleles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.47,'01-ecart':7.92,'02-paralleles':6.715,'03-mesurer':11.255,'04-question':19.225,'04b-reponse':12.785,'05-question':21.89,'05b-reponse':15.47,'06-appris':8.87,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ecart':1.2,'02-paralleles':1.2,'03-mesurer':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['paralleles'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-ecart'), m2=M('02-paralleles'), m3=M('03-mesurer'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Ousmane')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA76P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA76P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA76P(c,T,mA('parallèles'),'parallèles : toujours le même écart',-60,170,56,CRAIE.jaune,940); ligneDA76P(c,T,mA('coupent'),'elles ne se coupent jamais',-60,360,56,CRAIE.jaune,940); ligneDA76P(c,T,mA('mesure'),'je mesure à plusieurs endroits',-60,550,56,CRAIE.jaune,940);
      if(T>=mA('parallèles')){ for(const y of [300,470]) traitDA76P(c,[930,y],[1080,y],'droite',{coul:'#ffc078',lw:8,loin:30,bouts:false}); }
      if(T>=mA('mesure')) for(const x of [915,1005,1095]) ecartDA76P(c,[x,312],[x,458],{coul:'#8ce99a',lw:5});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const XG=-50, XD=80, YH=130, Y=x=>310-45*(x-XG)/130, XC=XG+4*130;   /* feuille à 35 px du cadre gauche (6e tour) */
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.fillRect(-70,80,240,290); c.strokeRect(-70,80,240,290);
      const ligneD=(x0,x1,pt)=>{ c.strokeStyle='#e8590c'; c.lineWidth=8; if(pt) c.setLineDash([16,10]); c.beginPath(); c.moveTo(x0,YH); c.lineTo(x1,YH); c.moveTo(x0,Y(x0)); c.lineTo(x1,Y(x1)); c.stroke(); c.setLineDash([]); };
      ligneD(-70,170,0);
      const cm=(x,txt,t)=>{ if(T<t) return; ecartDA76P(c,[x,YH+10],[x,Y(x)-10],{coul:'#1c7ed6',lw:6}); c.save(); c.translate(x+30,(YH+Y(x))/2); c.rotate(-Math.PI/2); ecrire(c,txt,0,0,38,'#1c7ed6'); c.restore(); };
      cm(XG,'4 cm',n2('quatre')); cm(XD,'3 cm',n2('trois'));
      if(!rep){ et(n2('Sont-elles'),`parallèles${NBSP}?`,215,470,58,ROSE,{lueur:1,maxW:480}); }
      else { if(T>=p2('prolonge')) ligneD(170,170+(XC+20-170)*lisse(entreE(T,p2('prolonge'),p2('couper'))),1); if(T>=p2('couper')) pointDA76P(c,XC,YH,'',{lueur:1});
        et(p2('diminue'),"l'écart diminue",215,425,44,ORANGE,{maxW:480}); et(p2('oublie'),['✗ A : une droite continue','en dehors de la feuille'],215,525,36,ROUGE,{maxW:500}); et(p2('C'),['✗ C : bien droites, elles','se coupent quand même'],215,640,36,ROUGE,{maxW:500}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const Y1=110, Y2=270; c.fillStyle='#868e96'; c.fillRect(-120,0,640,720); railsDA76P(c,-62,500,Y1,Y2,{lueur:!rep&&T>=n1('rails')&&T<n1('Que')?1:0});
      if(!rep){ et(n1('parallèles'),`parallèles${NBSP}?`,215,430,60,ROSE,{lueur:1,maxW:480}); }
      else { if(T>=p1('début')) ecartDA76P(c,[-40,Y1+12],[-40,Y2-12],{coul:'#e8590c',lw:8}); if(T>=p1('loin')) ecartDA76P(c,[440,Y1+12],[440,Y2-12],{coul:'#e8590c',lw:8});
        et(p1('parallèles'),'même écart → parallèles',215,355,44,VERT,{maxW:480});
        if(T>=p1('long')){ c.strokeStyle='#ced4da'; c.lineWidth=12; c.beginPath(); c.moveTo(-60,445); c.lineTo(470,445); c.stroke(); } if(T>=p1('court')){ c.beginPath(); c.moveTo(80,520); c.lineTo(330,520); c.stroke(); }
        et(p1('long'),['✗ B : un long et un court','peuvent être parallèles'],215,630,38,ROUGE,{maxW:480}); }
    } else if(T>=l3){
      const Y1=200, Y2=420; c.fillStyle='#868e96'; c.fillRect(-120,0,1300,720); railsDA76P(c,-120,1180,Y1,Y2);
      if(T>=m3('règle')) regleVDA76P(c,330,Y1-50,Y2+30);
      if(T>=m3('angle')) equerreFA(c,330,Y2,{a:180,sens:-1,L1:240,L2:170,lueurCoin:T<m3('De')?1:0,z:zoom(T,m3('angle'),.4)});
      if(T>=m3('angle')) et(m3('angle'),'angle droit avec le rail',330,560,46,VERT);
      if(T>=m3('travers')){ c.save(); c.globalAlpha=.9; regleVDA76P(c,760,Y1-90,Y2+30,{coul:'#ffc9c9',bord:'#c92a2a',a:.45}); c.restore(); marqueFA(c,1075,560,false,{s:50}); et(m3('travers'),'de travers',850,560,46,ROUGE); }
      if(T>=m3('fausse')) et(m3('fausse'),'mesure fausse !',850,650,46,ROUGE);
    } else if(T>=l2){
      const Y1=230, Y2=450, k=lisse(entreE(T,l2,l2+1.2));
      if(k<1){ c.save(); c.globalAlpha=1-k; railsDA76P(c,-120,1180,Y1,Y2); c.restore(); }
      for(const y of [Y1,Y2]) traitDA76P(c,[150,y],[910,y],'droite',{coul:'#ffc078',lw:10,loin:140,u:k});
      for(const x of [30,530,1030]) ecartDA76P(c,[x,Y1+12],[x,Y2-12],{coul:'#adb5bd',lw:5});
      et(m2('coupent'),'elles ne se coupent jamais',530,90,52,ORANGE); et(m2('parallèles'),'parallèles',530,620,72,VERT,{lueur:1});
    } else if(T>=l1){
      const Y1=230, Y2=450; c.fillStyle='#868e96'; c.fillRect(-120,0,1300,720); railsDA76P(c,-120,1180,Y1,Y2);
      for(const [w,x] of [['début',30],['milieu',530],['loin',1030]]) if(T>=m1(w)){ const z=zoom(T,m1(w),.4); ecartDA76P(c,[x,Y1+12],[x,Y2-12],{coul:'#e8590c',lw:8}); }
      et(m1("d'en"),"vue d'en haut",530,80,50,BLEU); et(m1('même'),'même écart',530,620,62,VERT,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#ced4da'; c.fillRect(-120,640,1300,80);
      for(const y of [656,700]){ c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
      const o=lisse(entreE(T,m0('Ousmane'),m0('Ousmane')+1)); c.save(); c.beginPath(); c.rect(-200,0,1500,560); c.clip(); persoDA76P(c,165,720,.98,{peau:'#8d5524',cheveux:'#1a1008',haut:'#1864ab',bas:'#212529',mains:[[-70,-250],[90-20*o,-300]]}); c.restore();
      tramDA76P(c,0,668); c.fillStyle='rgba(165,216,255,.25)'; c.beginPath(); c.moveTo(30,378); c.lineTo(60,258); c.lineTo(330,258); c.lineTo(330,428); c.lineTo(40,428); c.closePath(); c.fill();
      et(m0('Ousmane'),'Ousmane',175,76,54,BLEU); et(m0('conduit'),'conducteur de tramway',740,76,44,VERT,{maxW:600}); et(m0('rails'),'2 rails tout droits',740,168,42,ORANGE,{lueur:T>=m0('rails')&&T<m0("l'un")+1?1:0});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('2 rails tout droits.',[n1('deux'),n1('rails'),n1('tout'),n1('droits')]),phraseE('Que faut-il mesurer',[n1('Que'),n1('faut-il'),n1('mesurer')]),phraseE("pour savoir s'ils",[n1('pour'),n1('savoir'),n1("s'ils")]),phraseE(`sont parallèles${NBSP}?`,[n1('sont'),n1('parallèles')])],['<span class="deux">l\'écart, à<br>plusieurs endroits</span>','<span class="deux">la longueur<br>des rails</span>','<span class="deux">la largeur<br>d\'un rail</span>'],[phraseE("l'écart, au début",[p1("l'écart"),p1('au'),p1('début')]),phraseE('et plus loin',[p1('puis'),p1('plus'),p1('loin')])]),
    question('05-question','05b-reponse','B',[phraseE(`Écart${NBSP}: 4 cm à gauche,`,[n2("l'écart"),n2('quatre'),n2('centimètres'),n2('à'),n2('gauche')]),phraseE('3 cm à droite.',[n2('trois'),n2('centimètres',2),n2('à',2),n2('droite')]),phraseE(`Sont-elles parallèles${NBSP}?`,[n2('Sont-elles'),n2('parallèles')])],['<span class="deux">oui, elles ne<br>se touchent pas</span>','<span class="deux">non, elles se<br>couperont plus loin</span>','<span class="deux">oui, elles sont<br>bien droites</span>'],[phraseE('elles finissent',[p2('elles'),p2('finissent')]),phraseE('par se couper',[p2('par'),p2('se'),p2('couper')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-paralleles')-.3,'Parallèles&nbsp;?');
  return { clips,FIN,titre:"Les rails du conducteur de tramway",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
