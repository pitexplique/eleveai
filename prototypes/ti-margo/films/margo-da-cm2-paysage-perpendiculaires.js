/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 77 : « Les rues du livreur de pizzas », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-perpendiculaires-paysage.json.
   Théo : sécantes = elles se coupent ; perpendiculaires = elles se coupent à angle droit (l'équerre colle, sommet contre sommet) ; 1 coin droit → les 4.
   Q1 : l'équerre ne colle pas (25° de jour) : C sécantes, mais pas perpendiculaires → C. Q2 : rues penchées (30° et 120°), l'équerre colle : A oui → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DA77P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA77P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA77P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA77P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA77P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA77P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA77P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDA77P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteDA77P(c,txt,0,0,taille,'','',false); texteDA77P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA77P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDA77P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function pointDA77P(c,x,y,nom,{cote=[30,-34],taille=44,r=12,coul='#212529',coulNom='#c92a2a',lueur=0,z=1,fond='rgba(255,255,255,.85)'}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2.6,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.42); c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle=fond; c.lineJoin='round'; c.strokeText(nom,x+cote[0],y+cote[1]); c.fillStyle=coulNom; c.fillText(nom,x+cote[0],y+cote[1]); c.restore(); } }
const radDA77P=d=>d*Math.PI/180, dirDA77P=d=>[Math.cos(radDA77P(d)),-Math.sin(radDA77P(d))];
/* DES RUES qui passent toutes par le carrefour C, aux angles angs (degrés, sens inverse des aiguilles) ; lignes = les droites du milieu (orange), lueur = halo des lignes */
function ruesDA77P(c,C,angs,{L=1400,larg=66,lignes=0,lueur=0,noms=null}={}){ const [x,y]=C; c.lineCap='butt';
  for(const a of angs){ const [dx,dy]=dirDA77P(a); c.strokeStyle='#adb5bd'; c.lineWidth=larg; c.beginPath(); c.moveTo(x-dx*L,y-dy*L); c.lineTo(x+dx*L,y+dy*L); c.stroke(); }
  for(const a of angs){ const [dx,dy]=dirDA77P(a); c.strokeStyle='#fff'; c.lineWidth=4; c.setLineDash([22,16]); c.beginPath(); c.moveTo(x-dx*L,y-dy*L); c.lineTo(x+dx*L,y+dy*L); c.stroke(); c.setLineDash([]); }
  if(lignes>0) for(const a of angs){ const [dx,dy]=dirDA77P(a); if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*lueur})`; c.lineWidth=28; c.beginPath(); c.moveTo(x-dx*L,y-dy*L); c.lineTo(x+dx*L,y+dy*L); c.stroke(); }
    c.globalAlpha=Math.min(1,lignes); c.strokeStyle='#e8590c'; c.lineWidth=8; c.beginPath(); c.moveTo(x-dx*L,y-dy*L); c.lineTo(x+dx*L,y+dy*L); c.stroke(); c.globalAlpha=1; } }
/* LE QUARTIER : fond d'îlots verts et de toits */
function quartierDA77P(c,x,y,w,h,trous=[]){ c.fillStyle='#d3f9d8'; c.fillRect(x,y,w,h); c.fillStyle='#ffd8a8'; const libre=(a,b,l,m)=>a>=-83&&a+l<=1139&&!trous.some(([x0,y0,x1,y1])=>a<x1&&a+l>x0&&b<y1&&b+m>y0); /* trous = zones des cartes, sans toits dessous */
  for(let i=0;i*140<w;i++) for(let j=0;j*140<h;j++){ const a=x+i*140, b=y+j*140; if(libre(a+30,b+30,46,40)) c.fillRect(a+30,b+30,46,40); if(libre(a+86,b+80,40,46)) c.fillRect(a+86,b+80,40,46); } }
/* LE COIN entre les directions a1 et a2 au carrefour C : secteur jaune */
function coinDA77P(c,C,a1,a2,r=90,l=1){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.65*Math.min(1,l)})`; c.beginPath(); c.moveTo(...C); c.arc(C[0],C[1],r,-radDA77P(a1),-radDA77P(a2),true); c.closePath(); c.fill(); }
/* LE SCOOTER de livraison, (x, yBas) = le milieu du bas */
function scooterDA77P(c,x,yBas){ c.fillStyle='#343a40'; for(const a of [-150,150]){ c.beginPath(); c.arc(x+a,yBas-48,48,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+a,yBas-48,18,0,7); c.fill(); c.fillStyle='#343a40'; }
  c.fillStyle='#e03131'; c.strokeStyle='#862e2e'; c.lineWidth=4; c.beginPath(); c.moveTo(x-190,yBas-90); c.quadraticCurveTo(x-180,yBas-190,x-60,yBas-180); c.lineTo(x+90,yBas-110); c.lineTo(x+150,yBas-280); c.lineTo(x+180,yBas-280); c.lineTo(x+200,yBas-90); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-170,yBas-215,150,28,10); c.fill(); c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(x+165,yBas-280); c.lineTo(x+120,yBas-320); c.stroke();
  c.fillStyle='#fff3bf'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.rect(x-200,yBas-330,150,112); c.fill(); c.stroke(); ecrire(c,'PIZZA',x-125,yBas-274,34,'#c92a2a'); }

FILMS['perpendiculaires']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.18,'01-secantes':4.355,'02-perpendiculaires':8.305,'03-quatre-coins':8.525,'04-question':19.305,'04b-reponse':12.785,'05-question':19.825,'05b-reponse':10.655,'06-appris':8.61,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-secantes':1.2,'02-perpendiculaires':1.2,'03-quatre-coins':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['perpendiculaires'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:39px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:1em;line-height:1.08;} #carte .choix{font-size:40px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-secantes'), m2=M('02-perpendiculaires'), m3=M('03-quatre-coins'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Théo')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDA77P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA77P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA77P(c,T,mA('sécantes'),'sécantes : elles se coupent',-60,170,56,CRAIE.jaune,930); ligneDA77P(c,T,mA('perpendiculaires'),'perpendiculaires : à angle droit',-60,360,56,CRAIE.jaune,930); ligneDA77P(c,T,mA('penchées'),'même penchées !',-60,550,56,CRAIE.jaune,930);
      const D=(C,a1,a2,t,cd)=>{ if(T<t) return; for(const a of [a1,a2]){ const [dx,dy]=dirDA77P(a); c.strokeStyle='#ffc078'; c.lineWidth=7; c.beginPath(); c.moveTo(C[0]-dx*80,C[1]-dy*80); c.lineTo(C[0]+dx*80,C[1]+dy*80); c.stroke(); } if(cd){ const [ax,ay]=dirDA77P(a1), [bx,by]=dirDA77P(a2); codeFA(c,C,[C[0]+ax*50,C[1]+ay*50],[C[0]+bx*50,C[1]+by*50],{t:26}); } };
      D([1040,190],20,140,mA('sécantes'),0); D([1040,380],0,90,mA('perpendiculaires'),1); D([1040,570],35,125,mA('penchées'),1);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const C=[200,220], k=rep?lisse(entreE(T,p2('tourne'),p2('changé'))):0, r0=30*(1-k);
      c.save(); c.beginPath(); c.rect(-78,30,578,370); c.clip(); quartierDA77P(c,-78,30,578,370); ruesDA77P(c,C,[r0,r0+90],{lignes:1,larg:56}); c.restore(); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(-78,30,578,370); /* plan loin du cadre (relecture 18/12) */
      if(!rep||T<p2('tourne')) equerreFA(c,...C,{a:r0,sens:1,L1:240,L2:180,lueurCoin:!rep&&T>=n2('colle')?1:0});
      if(rep){ const [ax,ay]=dirDA77P(r0), [bx,by]=dirDA77P(r0+90); codeFA(c,C,[C[0]+ax*100,C[1]+ay*100],[C[0]+bx*100,C[1]+by*100],{t:44}); }
      if(!rep){ et(n2('Sont-elles'),`perpendiculaires${NBSP}?`,215,500,52,ROSE,{lueur:1,maxW:480}); }
      else { et(p2('changé'),"l'angle droit n'a pas changé",215,480,42,VERT,{maxW:480}); et(p2('perpendiculaires'),['perpendiculaires,','même penchées !'],215,600,42,VERT,{lueur:1,maxW:480}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const C=[150,260], aM=115, dM=dirDA77P(aM), pM=[C[0]+dM[0]*166+dM[1]*68,C[1]+dM[1]*166-dM[0]*68]; c.save(); c.beginPath(); c.rect(-78,30,578,370); c.clip(); quartierDA77P(c,-78,30,578,370,[[pM[0]-110,pM[1]-110,pM[0]+110,pM[1]+110],[280,290,480,335]]); ruesDA77P(c,C,[0,aM],{lignes:1,larg:56}); c.restore(); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(-78,30,578,370); /* plan loin du cadre ; pas de toits sous les noms des rues */
      equerreFA(c,...C,{a:0,sens:1,L1:300,L2:200});
      const nm=(t,txt,x,y,a)=>{ if(T<t) return; c.save(); c.translate(x,y); c.rotate(a); ecrire(c,txt,0,0,26,'#1864ab'); c.restore(); }; if(T>=n1('Stade')) ecrire(c,'rue du Stade',380,312,30,'#1864ab'); nm(n1('Marché'),'rue du Marché',...pM,-radDA77P(aM)); /* le long de la rue, à 68 px de son axe : hors de la chaussée */
      if(!rep){ if(T>=n1('pas')) coinDA77P(c,C,90,aM,200,.8+.2*Math.sin(T*6)); et(n1('Comment'),`comment sont ces rues${NBSP}?`,215,500,46,ROSE,{lueur:1,maxW:480}); }
      else { if(T>=p1('coupent')) pointDA77P(c,...C,'',{coul:'#212529',lueur:.6+.4*Math.sin(T*8)}); if(T>=p1("l'angle")) coinDA77P(c,C,90,aM,200,1);
        et(p1('sécantes'),'sécantes : elles se coupent',215,448,40,VERT,{maxW:480}); et(p1('perpendiculaires'),['pas perpendiculaires :','il reste un jour'],215,553,38,VERT,{maxW:480}); et(p1('parallèles'),'✗ B : ne se coupent jamais',215,656,40,ROUGE,{maxW:480}); }
    } else if(T>=l3){
      const C=[530,330], A=[[0,90],[90,180],[180,270],[270,360]], t4=m3('quatre'); quartierDA77P(c,-120,0,1300,720,[[-100,520,480,700],[520,30,1140,150]]); ruesDA77P(c,C,[0,90],{lignes:1});
      coinDA77P(c,C,0,90,110,T>=m3('coin')?1:0); A.slice(1).forEach(([a,b],i)=>coinDA77P(c,C,a,b,110,T>=t4+.3*i?1:0));
      const cs=T>=m3('carré'); codeFA(c,C,[C[0]+100,C[1]],[C[0],C[1]-100],{t:44}); if(!cs&&T>=m3('droits')){ codeFA(c,C,[C[0]-100,C[1]],[C[0],C[1]-100],{t:44}); codeFA(c,C,[C[0]-100,C[1]],[C[0],C[1]+100],{t:44}); codeFA(c,C,[C[0]+100,C[1]],[C[0],C[1]+100],{t:44}); }
      et(m3('droits'),['1 angle droit','→ les 4 sont droits'],190,600,48,VERT,{lueur:T<m3('Un')?1:0}); et(m3('carré'),'un seul petit carré suffit',845,90,44,ROSE,{maxW:480});
    } else if(T>=l2){
      const C=[530,330], t0=m2('équerre'), tc=m2('colle'), tD=m2('droit'); quartierDA77P(c,-120,0,1300,720,[[-100,520,480,700],[700,450,1050,590]]); ruesDA77P(c,C,[0,90],{lignes:1});
      if(T>=t0){ const g=1-lisse(entreE(T,t0,tc+.3)); equerreFA(c,C[0]+90*g,C[1]-90*g,{a:0,sens:1,L1:300,L2:220,lueurCoin:T>=tc&&T<tD+.6?1:0,alpha:T<tD+.8?1:.35}); }
      if(T>=tD) codeFA(c,C,[C[0]+100,C[1]],[C[0],C[1]-100],{t:44,u:entreE(T,tD,tD+.5)});
      et(tD,'angle droit',870,520,50,VERT); et(m2('perpendiculaires'),['perpendiculaires :','à angle droit'],205,600,46,VERT,{lueur:1});
    } else if(T>=l1){
      const C=[530,330]; quartierDA77P(c,-120,0,1300,720,[[540,490,1140,710]]); ruesDA77P(c,C,[0,58],{lignes:lisse(entreE(T,m1('droites'),m1('droites')+.6))});
      pointDA77P(c,...C,'',{coul:'#fff',lueur:T>=m1('point')?(.6+.4*Math.sin(T*8)):0});
      et(m1('sécantes'),['sécantes :','elles se coupent'],840,600,54,VERT,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#ced4da'; c.fillRect(-120,600,1300,120);
      scooterDA77P(c,820,640);
      const o=lisse(entreE(T,m0('plan'),m0('plan')+.8)), px=170, py=712; c.save(); c.translate(px,688); c.scale(.94,.94); c.translate(-px,-py); /* Théo un peu plus petit, pieds à 32 du bas */ persoDA77P(c,px,py,.98,{peau:'#f1c27d',cheveux:'#6b3a10',haut:'#c92a2a',bas:'#1864ab',mains:[[-90,-300],[90,-300]]});
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.save(); c.translate(px,py-300); c.fillRect(-100,-60,200,120); c.strokeRect(-100,-60,200,120); if(o>.5){ c.beginPath(); c.rect(-100,-60,200,120); c.clip(); ruesDA77P(c,[0,0],[0,90],{L:200,larg:16}); } c.restore(); c.restore();
      
      et(m0('Théo'),'Théo',170,76,54,BLEU); et(m0('livreur'),'livreur de pizzas',760,90,52,VERT); et(m0('droites'),'des rues = des droites',760,200,46,ORANGE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Les rues se coupent,',[n1('La'),n1('rue'),n1('se'),n1('coupent')]),phraseE("mais l'équerre ne colle pas.",[n1('mais'),n1("l'équerre"),n1('ne'),n1('colle'),n1('pas')]),phraseE(`Comment sont ces 2 rues${NBSP}?`,[n1('Comment'),n1('sont'),n1('ces'),n1('deux'),n1('rues')])],['perpendiculaires','parallèles','<span class="deux">sécantes, mais pas<br>perpendiculaires</span>'],[phraseE('Elles sont sécantes,',[p1('elles',2),p1('sont'),p1('sécantes')]),phraseE('pas perpendiculaires',[p1('pas'),p1('perpendiculaires')])]),
    question('05-question','05b-reponse','A',[phraseE(`2 rues penchées${NBSP};`,[n2('deux'),n2('rues'),n2('penchées')]),phraseE("l'équerre colle.",[n2("l'équerre"),n2('colle')]),phraseE(`Perpendiculaires${NBSP}?`,[n2('perpendiculaires')])],['<span class="deux">oui, l\'angle<br>est droit</span>','<span class="deux">non, elles<br>sont penchées</span>','<span class="deux">non, l\'une devrait<br>être couchée</span>'],[phraseE("l'angle droit",[p2("l'angle"),p2('droit')]),phraseE("n'a pas changé",[p2("n'a"),p2('pas'),p2('changé')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-perpendiculaires')-.3,'Perpendiculaires&nbsp;?');
  return { clips,FIN,titre:"Les rues du livreur de pizzas",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
