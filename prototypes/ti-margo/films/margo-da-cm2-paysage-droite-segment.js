/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 75 : « Les traits de la dessinatrice », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-droite-segment-paysage.json.
   Mei dessine une case de BD : le bord du toit = segment [EF], un rayon du soleil = demi-droite [EF), l'horizon = droite (EF).
   Q1 : le faisceau du phare part de S, passe par T : A droite (ST), B demi-droite [ST), C segment [ST] → B. Q2 : bord de fenêtre de M à N : A (MN), B [MN), C [MN] → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA75P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA75P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA75P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA75P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA75P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA75P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA75P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA75P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA75P(c,txt,0,0,taille,'','',false); texteDA75P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA75P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDA75P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function pointDA75P(c,x,y,nom,{cote=[30,-34],taille=44,r=12,coul='#212529',coulNom='#c92a2a',lueur=0,z=1,fond='rgba(255,255,255,.85)'}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2.6,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.42); c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle=fond; c.lineJoin='round'; c.strokeText(nom,x+cote[0],y+cote[1]); c.fillStyle=coulNom; c.fillText(nom,x+cote[0],y+cote[1]); c.restore(); } }
/* UN TRAIT DROIT de P vers Q, de trois genres : 'segment' (s'arrête net en P et en Q, petit trait à chaque extrémité), 'demi' (demi-droite : s'arrête net en P,
   passe par Q et continue de « loin » px après Q, puis « … »), 'droite' (déborde de « loin » px des deux côtés, puis « … » des deux côtés).
   u (0 → 1) = tracé depuis P ; lueur = halo jaune ; bouts:false = sans les « … ». */
function traitDA75P(c,P,Q,genre,{coul='#212529',lw=8,u=1,lueur=0,loin=200,loinP=loin,bouts=true}={}){ if(u<=0) return; u=Math.min(1,u);
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L;
  const a=genre==='droite'?[P[0]-ux*loinP,P[1]-uy*loinP]:P, b=genre==='segment'?Q:[Q[0]+ux*loin,Q[1]+uy*loin];
  const B=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw+20; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(...a); c.lineTo(...B); c.stroke();
  const t=lw*2.3, tic=p=>{ c.beginPath(); c.moveTo(p[0]-uy*t,p[1]+ux*t); c.lineTo(p[0]+uy*t,p[1]-ux*t); c.stroke(); };
  if(genre!=='droite') tic(P); if(genre==='segment'&&u>=1) tic(Q);
  if(bouts&&u>=1){ const pts=genre==='droite'?[[a,-1],[b,1]]:genre==='demi'?[[b,1]]:[]; for(const [p,s] of pts) for(let k=1;k<=3;k++){ c.beginPath(); c.arc(p[0]+s*ux*k*lw*2.2,p[1]+s*uy*k*lw*2.2,lw*.55,0,7); c.fill(); } } }
/* UNE DOUBLE FLÈCHE d'écart entre P et Q (n'importe quelle direction), et son texte à (tx, ty) s'il y en a un */
function ecartDA75P(c,P,Q,{coul='#ffc078',lw=6,txt='',tx=0,ty=0,taille=44}={}){ const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L, h=Math.min(22,L*.3);
  c.strokeStyle=c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(P[0]+ux*h*.8,P[1]+uy*h*.8); c.lineTo(Q[0]-ux*h*.8,Q[1]-uy*h*.8); c.stroke();
  for(const [p,s] of [[P,1],[Q,-1]]){ c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+s*ux*h-uy*h*.55,p[1]+s*uy*h+ux*h*.55); c.lineTo(p[0]+s*ux*h+uy*h*.55,p[1]+s*uy*h-ux*h*.55); c.fill(); }
  if(txt) ecrire(c,txt,tx,ty,taille,coul); }
/* LA CASE de bande dessinée (880 × 520 à s = 1), coin haut gauche en (ox, oy) : ciel, horizon, maison, soleil ; renvoie p(lx, ly) → le point de la case dans le tableau */
function caseBDDA75P(c,ox,oy,s=1,{lueur=0}={}){ const p=(x,y)=>[ox+x*s,oy+y*s]; c.save(); c.translate(ox,oy); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#d0ebff'; c.fillRect(0,0,880,360); c.fillStyle='#b2f2bb'; c.fillRect(0,360,880,160);
  c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(0,360); c.lineTo(880,360); c.stroke();
  c.fillStyle='#ffd43b'; c.strokeStyle='#f59f00'; c.lineWidth=5; c.beginPath(); c.arc(710,100,48,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffe8cc'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.rect(110,260,240,220); c.fill(); c.stroke();
  c.fillStyle='#fa5252'; c.strokeStyle='#862e2e'; c.beginPath(); c.moveTo(90,260); c.lineTo(230,140); c.lineTo(370,260); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a47148'; c.beginPath(); c.rect(200,370,60,110); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.rect(135,290,55,50); c.rect(270,290,55,50); c.fill(); c.stroke();
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*lueur})`; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(90,260); c.lineTo(230,140); c.moveTo(0,360); c.lineTo(880,360); c.moveTo(748,129); c.lineTo(880,228); c.stroke(); }
  c.strokeStyle='#212529'; c.lineWidth=10; c.strokeRect(0,0,880,520); c.restore(); return p; }
/* LE PHARE dans sa case : la case de (x, y) à (x + w, y + h) ; la lampe en (lx, ly) */
function phareDA75P(c,x,y,w,h,lx,ly){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle='#1c3f7a'; c.fillRect(x,y,w,h); c.fillStyle='#1971c2'; c.fillRect(x,y+h*.72,w,h*.28);
  c.fillStyle='#fff'; for(const [a,b] of [[.62,.12],[.8,.3],[.45,.22],[.92,.1]]){ c.beginPath(); c.arc(x+w*a,y+h*b,3,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(lx-60,y+h); c.lineTo(lx-40,y+h*.78); c.lineTo(lx+40,y+h*.78); c.lineTo(lx+60,y+h); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(lx-34,y+h*.8); c.lineTo(lx-22,ly+26); c.lineTo(lx+22,ly+26); c.lineTo(lx+34,y+h*.8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; for(const k of [.35,.62]){ const yy=ly+26+(y+h*.8-ly-26)*k; c.fillRect(lx-30+k*4,yy,60-k*8,22); }
  c.fillStyle='#ffe066'; c.beginPath(); c.rect(lx-20,ly-18,40,44); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(lx-28,ly-18); c.lineTo(lx,ly-46); c.lineTo(lx+28,ly-18); c.fill(); c.restore();
  c.strokeStyle='#212529'; c.lineWidth=8; c.strokeRect(x,y,w,h); }
/* UN MUR et sa FENÊTRE : le bas de la fenêtre va de (mx, my) à (nx, my) */
function fenetreDA75P(c,mx,nx,my){ c.fillStyle='#e9c46a'; c.fillRect(-78,32,578,366); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let y=72;y<398;y+=40){ c.beginPath(); c.moveTo(-78,y); c.lineTo(500,y); c.stroke(); }
  c.fillStyle='#a5d8ff'; c.strokeStyle='#5c3d1e'; c.lineWidth=8; c.beginPath(); c.rect(mx,my-230,nx-mx,230); c.fill(); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo((mx+nx)/2,my-230); c.lineTo((mx+nx)/2,my); c.moveTo(mx,my-115); c.lineTo(nx,my-115); c.stroke(); }

FILMS['droite-segment']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.075,'01-segment':9.525,'02-demi-droite':8.64,'03-droite':9.135,'04-question':20.615,'04b-reponse':13.34,'05-question':18.18,'05b-reponse':16.815,'06-appris':9.455,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-segment':1.2,'02-demi-droite':1.2,'03-droite':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['droite-segment'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:40px!important;} #carte .choix .gros{font-size:1.5em;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-segment'), m2=M('02-demi-droite'), m3=M('03-droite'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Mei')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA75P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA75P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const D=(y,g,t)=>{ if(T<t) return; const a=[g==='droite'?950:930,y], b=[g==='droite'?1030:1010,y]; traitDA75P(c,g==='segment'?[910,y]:a,g==='segment'?[1090,y]:b,g,{coul:'#ffc078',lw:8,loin:g==='droite'?40:50}); };
      ligneDA75P(c,T,mA('segment'),'segment [EF] : 2 extrémités',-60,170,56,CRAIE.jaune,930); D(250,'segment',mA('segment'));
      ligneDA75P(c,T,mA('demi-droite'),'demi-droite [EF) : 1 origine',-60,360,56,CRAIE.jaune,930); D(440,'demi',mA('demi-droite'));
      ligneDA75P(c,T,mA('droite'),'droite (EF) : sans fin',-60,550,56,CRAIE.jaune,930); D(630,'droite',mA('droite'));
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const M=[60,330], N=[340,330]; fenetreDA75P(c,M[0],N[0],M[1]);
      traitDA75P(c,M,N,'segment',{coul:'#e8590c',lw:12,lueur:!rep&&T>=n2('bord')&&T<n2('Comment')?1:0});
      pointDA75P(c,...M,'M',{cote:[-32,40]}); pointDA75P(c,...N,'N',{cote:[32,40]});
      if(!rep){ et(n2('Comment'),`comment l'écrire${NBSP}?`,215,500,54,ROSE,{lueur:1,maxW:480}); }
      else { const cl=T>=p2('crochet')&&T<p2('ici')+.6||T>=p2('deux')&&T<p2('crochets')+.6, b=cl?.55+.45*Math.sin(T*9):1;
        for(const [x,s] of [[M[0]+34,'['],[N[0]-34,']']]){ if(cl){ c.fillStyle=`rgba(255,212,59,${.55*b})`; c.beginPath(); c.arc(x,268,46,0,7); c.fill(); } ecrire(c,s,x,268,96,'#c92a2a'); }
        et(r2+.1,'[MN]',215,478,68,VERT,{lueur:T<p2('Avec')?1:0}); et(p2('droite'),'✗ A : (MN), une droite',215,580,42,ROUGE,{maxW:480}); et(p2('demi-droite'),'✗ B : [MN), une demi-droite',215,664,40,ROUGE,{maxW:480}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const X=-76, Y=30, W=496, H=280, S=[30,120], Tt=[200,176];
      phareDA75P(c,X,Y,W,H,...S); c.save(); c.beginPath(); c.rect(X,Y,W,H); c.clip(); c.fillStyle='rgba(255,236,153,.45)'; c.beginPath(); c.moveTo(S[0],S[1]-10); c.lineTo(X+W+10,Y+H*.55-60); c.lineTo(X+W+10,Y+H*.55+40); c.lineTo(S[0],S[1]+12); c.fill(); c.restore();
      c.strokeStyle='#212529'; c.lineWidth=8; c.strokeRect(X,Y,W,H);
      traitDA75P(c,S,Tt,'demi',{coul:'#f59f00',lw:10,loin:rep&&T>=p1('continue')?290:250,bouts:rep&&T>=p1('continue'),lueur:rep&&T>=p1('continue')&&T<p1('demi-droite')+1?1:0});
      pointDA75P(c,...S,'S',{cote:[-52,-8],coul:'#fff',coulNom:'#ffd43b',fond:'#1b2a22',taille:52,lueur:rep&&T>=p1('origine')?1:0}); pointDA75P(c,...Tt,'T',{cote:[0,-48],coul:'#fff',coulNom:'#ffd43b',fond:'#1b2a22',taille:52});
      if(!rep){ et(n1("Qu'est-ce"),`qu'est-ce que c'est${NBSP}?`,215,470,46,ROSE,{lueur:1,maxW:480}); }
      else { et(p1('origine'),`une origine${NBSP}: S`,215,375,44,VERT,{maxW:480}); et(p1('demi-droite'),'demi-droite [ST)',215,472,52,VERT,{lueur:T<p1('droite')?1:0,maxW:480}); et(p1('droite'),'✗ A : sans fin des 2 côtés',215,575,42,ROUGE,{maxW:480}); et(p1('segment'),"✗ C : s'arrête en T",215,655,42,ROUGE,{maxW:480}); }
    } else if(T>=l3){
      const p=caseBDDA75P(c,107,32,.96), E=p(440,360), F=p(560,360), tD=m3('droite');
      traitDA75P(c,E,F,'droite',{coul:'#e8590c',lw:12,loin:380,loinP:520,u:entreE(T,m3("l'horizon"),m3('dessin')+.6),lueur:T>=m3('continue')&&T<m3('Je')?1:0,bouts:T>=m3('continue')});
      pointDA75P(c,...E,'E',{cote:[0,-44],z:zoom(T,m3("l'horizon"),.4)}); pointDA75P(c,...F,'F',{cote:[0,-44],z:zoom(T,m3("l'horizon"),.4)});
      if(T<m3('morceau')) et(m3('côtés'),'sans fin des 2 côtés',760,628,52,VERT); et(tD,'droite (EF)',150,628,56,ORANGE,{lueur:T>=tD&&T<m3('Je')?1:0});
      if(T>=m3('morceau')){ c.strokeStyle='#e64980'; c.lineWidth=6; c.setLineDash([16,10]); c.strokeRect(107,32,880*.96,520*.96); c.setLineDash([]); et(m3('morceau'),[`je n'en dessine`,`qu'un morceau`],700,628,44,ROSE); }
    } else if(T>=l2){
      const p=caseBDDA75P(c,107,32,.96), E=p(748,129), F=p(810,175), tD=m2('demi-droite');
      traitDA75P(c,E,F,'demi',{coul:'#e8590c',lw:12,loin:185,u:entreE(T,m2('part'),m2('continue')+.6),lueur:T>=tD?1:0,bouts:T>=m2('continue')});
      pointDA75P(c,...E,'E',{cote:[-30,72],z:zoom(T,m2('E'),.4),lueur:T>=m2('origine')?1:0}); pointDA75P(c,...F,'F',{cote:[37,-50],z:zoom(T,m2('F'),.4)});
      et(tD,'demi-droite [EF)',260,628,60,ORANGE,{lueur:T>=tD&&T<m2('origine')?1:0}); et(m2('origine'),'1 origine : E',740,628,56,VERT);
    } else if(T>=l1){
      const p=caseBDDA75P(c,107,32,.96), E=p(90,260), F=p(230,140), tS=m1('segment');
      traitDA75P(c,E,F,'segment',{coul:'#e8590c',lw:12,u:entreE(T,m1('bord'),m1('bord')+.8),lueur:T>=tS?1:0});
      pointDA75P(c,...E,'E',{cote:[-38,8],z:zoom(T,m1('E'),.4),lueur:T>=m1('E')&&T<m1('E')+1.2?1:0}); pointDA75P(c,...F,'F',{cote:[0,-44],z:zoom(T,m1('F'),.4),lueur:T>=m1('F')&&T<m1('F')+1.2?1:0});
      if(T>=m1('extrémités')){ pointDA75P(c,...E,'',{lueur:1}); pointDA75P(c,...F,'',{lueur:1}); }
      et(tS,'segment [EF]',260,628,60,ORANGE,{lueur:T>=tS&&T<m1('extrémités')?1:0}); et(m1('extrémités'),'2 extrémités',720,628,56,VERT);
      if(T>=m1('mesurer')) ecartDA75P(c,[E[0]-30,E[1]-34],[F[0]-30,F[1]-34],{coul:'#e8590c',lw:5});
    } else { /* l'accroche */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,720); c.fillStyle='#ced4da'; c.fillRect(-120,600,1300,120);
      c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(420,600); c.lineTo(440,560); c.lineTo(1100,560); c.lineTo(1120,600); c.fill(); c.fillRect(470,600,26,88); c.fillRect(1044,600,26,88);
      c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(430,555); c.lineTo(468,122); c.lineTo(1108,122); c.lineTo(1100,555); c.closePath(); c.fill(); c.stroke();
      caseBDDA75P(c,480,150,.68,{lueur:T>=m0('traits')?Math.min(1,(T-m0('traits'))*2):0});
      const o=lisse(entreE(T,m0('Mei'),m0('Mei')+1)); c.save(); c.translate(175,688); c.scale(.94,.94); c.translate(-175,-712); /* Mei un peu plus petite, pieds à 32 du bas */ persoDA75P(c,175,712,1,{peau:'#f1c27d',cheveux:'#111',coupe:'long',haut:'#7048e8',bas:'#343a40',mains:[[-70,-250],[110+150*o,-330-60*o]]});
      c.save(); c.translate(212,262); c.rotate(-1.05); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(-40,-7,72,14); c.fill(); c.stroke(); c.fillStyle='#f8c291'; c.beginPath(); c.moveTo(32,-7); c.lineTo(48,0); c.lineTo(32,7); c.fill(); c.restore();
      c.save(); c.translate(175+110+150*o,712-330-60*o); c.rotate(.5); c.fillStyle='#4dabf7'; c.fillRect(-6,-60,12,60); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-6,0); c.lineTo(0,16); c.lineTo(6,0); c.fill(); c.restore(); c.restore();
      et(m0('Mei'),'Mei',175,70,54,BLEU); et(m0('dessinatrice'),'dessinatrice de BD',175,168,44,VERT); et(m0('traits'),'des traits droits !',760,64,48,ORANGE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('La lumière du phare',[n1('la'),n1('lumière'),n1('lumière'),n1('phare')]),phraseE('part de S, passe par T,',[n1('part'),n1('part'),n1('S'),n1('passe'),n1('par'),n1('T')]),phraseE('et continue sans fin.',[n1('et'),n1('continue'),n1('sans'),n1('fin')]),phraseE(`Qu'est-ce que c'est${NBSP}?`,[n1("Qu'est-ce"),n1('que'),n1("c'est")])],['la droite (ST)','la demi-droite [ST)','le segment [ST]'],[phraseE('la demi-droite [ST)',[p1('demi-droite'),p1('demi-droite'),p1('demi-droite')])]),
    question('05-question','05b-reponse','C',[phraseE('Le bord va de M à N.',[n2('Ce'),n2('bord'),n2('commence'),n2('commence'),n2('M'),n2("s'arrête"),n2('N')]),phraseE(`Comment l'écrire${NBSP}?`,[n2('Comment'),n2("l'écrire")])],['(MN)','[MN)','[MN]'],[phraseE('le segment [MN]',[p2('segment'),p2('segment'),p2('crochets')])])
  ];
  questions[1].choix=questions[1].choix.map((x,i)=>[`<span class="gros">${['(MN)','[MN)','[MN]'][i]}</span>`,x[1],x[2]]);
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-droite')-.3,'Segment,<br>demi-droite<br>ou droite&nbsp;?');
  return { clips,FIN,titre:"Les traits de la dessinatrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
