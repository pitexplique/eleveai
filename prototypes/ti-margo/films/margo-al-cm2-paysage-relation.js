/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — PAYSAGE 64 : « Les meubles de la monteuse » (micro algebre_relation), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-relation-paysage.json.
   1, 2, 3 meubles : 50 €, 80 €, 110 € ; prix = 30 × meubles + 20 ; 5 meubles : 170 €.
   Q1 : chaises 1, 2, 6 et vis 4, 8, 24 : A × 4, B + 3, C + 6 → A. Q2 : 8 meubles : A 400 €, B 240 €, C 260 € → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe AL64P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL64P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL64P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL64P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL64P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL64P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL64P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL64P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAL64P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un TABLEAU à deux lignes : (x, y) = le coin en haut à gauche, w0 = la largeur des noms, w = celle d'une colonne, h = la hauteur d'une ligne ; lignes = [['nom', couleur, [[t, 'valeur', couleur?], …]], …] ; renvoie le milieu des colonnes */
function grilleAL64P(c,T,x,y,w0,w,h,t,lignes){ const n=lignes[0][2].length, W=w0+n*w, H=h*lignes.length; c.fillStyle='#fff9db'; c.fillRect(x,y,W,H); lignes.forEach(([nom,coul],j)=>{ c.fillStyle=coul; c.fillRect(x,y+j*h,w0,h); }); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(x,y,W,H); for(let j=1;j<lignes.length;j++){ c.moveTo(x,y+j*h); c.lineTo(x+W,y+j*h); } for(let k=0;k<n;k++){ c.moveTo(x+w0+k*w,y); c.lineTo(x+w0+k*w,y+H); } c.stroke();
  const X=k=>x+w0+(k+.5)*w; lignes.forEach(([nom,coul,vals],j)=>{ const yy=y+(j+.5)*h, q=Math.min(t,(w0-24)/texteAL64P(c,nom,0,0,1,'','',false)); ecrire(c,nom,x+w0/2,yy+q*.04,q,'#212529'); vals.forEach(([a,s,cv='#212529'],k)=>{ if(T>=a){ const r=Math.min(t,(w-16)/texteAL64P(c,s,0,0,1,'','',false)); ecrire(c,s,X(k),yy+r*.04,r*Math.min(1.12,zoom(T,a,.4)),cv); } }); }); return X; }
/* Une ÉTAGÈRE montée : (x, yBas) = le milieu du pied, h = la hauteur */
function etagereAL64P(c,x,yBas,h,vide=0){ const w=h*.62, e=Math.max(3,h*.05); c.lineJoin='round'; c.strokeStyle='#5c3a1a'; c.lineWidth=Math.max(1.5,h*.014); c.fillStyle='#f3dfc1'; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); if(!vide){ const C=['#1c7ed6','#e03131','#2f9e44','#f08c00']; for(let j=0;j<3;j++) for(let k=0;k<4;k++){ if(j===1&&k>1) continue; const hh=h*(.15+.03*((j+k)%3)); c.fillStyle=C[(j*2+k)%4]; c.fillRect(x-w/2+e+w*.06+k*w*.11,yBas-e-j*(h-e)/3-hh,w*.09,hh); } }
  c.fillStyle='#c98f52'; for(const s of [-1,1]){ c.beginPath(); c.rect(x+(s<0?-w/2:w/2-e),yBas-h,e,h); c.fill(); c.stroke(); } for(let j=0;j<4;j++){ c.beginPath(); c.rect(x-w/2,yBas-e-j*(h-e)/3,w,e); c.fill(); c.stroke(); } }
/* Une CHAISE de bois vue de trois quarts : (x, yBas) = le milieu du pied, h = la hauteur */
function siegeAL64P(c,x,yBas,h){ const w=h*.46; c.lineJoin='round'; c.strokeStyle='#5c3a1a'; c.lineWidth=3; c.fillStyle='#c98f52'; const r=(a,b,l,k)=>{ c.beginPath(); c.roundRect(a,b,l,k,3); c.fill(); c.stroke(); }; for(const s of [-1,1]) r(x+s*w*.46-h*.03,yBas-h,h*.06,h); for(const k of [.97,.82,.67]) r(x-w*.46,yBas-h*k,w*.92,h*.08); c.fillStyle='#e0a96d'; c.beginPath(); c.moveTo(x-w*.5,yBas-h*.5); c.lineTo(x+w*.5,yBas-h*.5); c.lineTo(x+w*.64,yBas-h*.37); c.lineTo(x-w*.64,yBas-h*.37); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c98f52'; for(const s of [-1,1]) r(x+s*w*.58-h*.032,yBas-h*.37,h*.064,h*.41); }
/* Une VIS debout, la pointe en bas : (x, y) = le haut, h = la hauteur */
function visAL64P(c,x,y,h){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-h*.2,y); c.lineTo(x+h*.2,y); c.lineTo(x+h*.08,y+h*.2); c.lineTo(x+h*.08,y+h*.8); c.lineTo(x,y+h); c.lineTo(x-h*.08,y+h*.8); c.lineTo(x-h*.08,y+h*.2); c.closePath(); c.fill(); c.stroke(); c.beginPath(); for(let k=0;k<4;k++){ c.moveTo(x-h*.12,y+h*(.36+k*.14)); c.lineTo(x+h*.12,y+h*(.29+k*.14)); } c.stroke(); }
/* Un CARTON ouvert : (x, yBas) = le milieu du bas */
function cartonAL64P(c,x,yBas,w,h){ c.lineJoin='round'; c.strokeStyle='#7a5230'; c.lineWidth=4; c.fillStyle='#b98a5c'; for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*w/2,yBas-h); c.lineTo(x+s*(w/2+w*.2),yBas-h-h*.22); c.lineTo(x+s*(w/2-w*.22),yBas-h-h*.26); c.lineTo(x+s*(w/2-w*.36),yBas-h); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#d4a574'; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(x-w*.07,yBas-h+2,w*.14,h-4); }
/* La VISSEUSE, la pointe à droite : (x, y) = la poignée */
function visseuseAL64P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=3; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-13,-6,26,50,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-22,40,44,20,5); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-30,-40,78,36,9); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(48,-34,20,24,4); c.fill(); c.stroke(); c.beginPath(); c.rect(68,-25,26,6); c.fill(); c.stroke(); c.restore(); }
/* une FLÈCHE courbe, de (x0, y) à (x1, y), qui passe dessous */
function sautAL64P(c,x0,x1,y,coul){ const m=(x0+x1)/2; c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(m,y+64,x1-6,y+8); c.stroke(); c.beginPath(); c.moveTo(x1,y-4); c.lineTo(x1-30,y+6); c.lineTo(x1-8,y+30); c.closePath(); c.fill(); }

FILMS['relation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.8, '01-tableau':9.885, '02-regle':13.59, '03-utiliser':10.645, '04-question':21.295, '04b-reponse':13.005, '05-question':18.775, '05b-reponse':12.565, '06-appris':11.37, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['relation'];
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
  const finTitre=m0('Salomé')-.08, HB='#a5d8ff', HO='#ffd8a8', EUR=NBSP+'€';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL64P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL64P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('cherche')-.2,'1. je cherche une '],[mA('règle'),'règle',VERT],[mA('règle'),' entre les deux nombres']],528,150,74,{maxW:1180}); li([[mA('vérifie')-.2,'2. elle doit marcher '],[mA('chaque')-.1,'partout',ORANGE]],528,350,80,{maxW:1180}); li([[mA('calcule')-.2,'prix = '],[mA('calcule')-.2,'30 × meubles',BLEU],[mA('calcule')-.2,' + 20',ORANGE]],528,560,84,{maxW:1180}); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 30 € par meuble, 20 € de déplacement, 8 meubles ; réponse : 260 € */
      ardoise(c); const huit=(y,h,t)=>{ for(let k=0;k<8;k++) if(T>=t+k*.07) etagereAL64P(c,XG-252+k*72,y,h); };
      if(T<r2){ huit(170,100,n2('Combien')); li([[n2('trente'),'30'+EUR,BLEU],[n2('par'),' par meuble']],XG,262,54); li([[n2('vingt'),'20'+EUR,ORANGE],[n2('déplacement')-.2,' de déplacement']],XG,382,54,{maxW:556}); et(n2('huit')-.05,'8 meubles : ? €',XG,560,66,ROSE,{lueur:1,maxW:530}); }
      else { const tf=p2('deux',2), tA=P2('A'), tB=P2('B'); li([[p2('Trente'),'30 × 8',BLEU],[p2('deux'),' = 240',BLEU]],XG,70,62); li([[p2('plus'),'240'],[p2('vingt')-.1,' + 20',ORANGE],[tf,' = '],[tf,'260'+EUR,VERT]],XG,195,70,{maxW:535,lueur:T>=tf&&T<tA?1:0}); huit(372,96,r2); et(tA,['✗ A : 8 déplacements','au lieu de 1'],XG,478,46,ROUGE); et(tB,['✗ B : déplacement','oublié'],XG,630,46,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : chaises 1, 2, 6 ; vis 4, 8, 24 ; réponse : × 4 */
      ardoise(c); const L=(a,b)=>[['chaises',HB,[[a[0],'1'],[a[1],'2'],[a[2],'6']]],['vis',HO,[[b[0],'4'],[b[1],'8'],[b[2],'24']]]];
      if(T<r1){ if(T>=n1('chaise')-.2) siegeAL64P(c,60,226,200); for(let k=0;k<4;k++) if(T>=n1('quatre')+k*.12) visAL64P(c,210+k*72,90,104); grilleAL64P(c,T,-88,262,206,127,104,62,L([n1('chaise'),n1('Deux'),n1('Six')],[n1('quatre'),n1('huit'),n1('vingt-quatre')])); et(n1('Comment'),'nombre de vis : ?',XG,590,58,ROSE,{lueur:1}); }
      else { const tA=p1('quatre'), V=[[p1('quatre',2),'1 × 4 = 4'],[p1('huit'),'2 × 4 = 8'],[p1('vingt-quatre'),'6 × 4 = 24']]; grilleAL64P(c,T,-88,18,206,127,74,50,L([0,0,0],[0,0,0])); V.forEach(([t,s],k)=>li([[t,s+' '],[t+.2,' ✔',VERT]],XG,222+k*88,50)); et(P1('B'),'✗ B : pour 1 chaise',XG,520,48,ROUGE); et(P1('C'),'✗ C : pour 2 chaises',XG,630,48,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : 5 meubles, 170 € */
      ardoise(c); const t=m3('Cinq'), tf=m3('cent',2); et(m3('règle')-.2,'prix = 30 × meubles + 20',528,75,62,NOIR); for(let k=0;k<5;k++) if(T>=t+k*.1) etagereAL64P(c,238+k*145,322,170); li([[m3('trente'),'30 × 5',BLEU],[m3('cent'),' = 150',BLEU]],528,420,72); li([[m3('Plus'),'150'],[m3('Plus'),' + 20',ORANGE],[tf,' = '],[tf,'170'+EUR,VERT]],528,590,104,{lueur:T>=tf?1:0}); tab.maj(); return; }

    if(T>=l2){ /* 02 : la règle */
      ardoise(c); const X=grilleAL64P(c,T,-32,22,270,283,88,62,[['meubles',HB,[[0,'1'],[0,'2'],[0,'3']]],['prix',HO,[[0,'50'+EUR],[0,'80'+EUR],[0,'110'+EUR]]]]), t=m2('trente'); for(const k of [0,1]) if(T>=t-.2+k*.3){ sautAL64P(c,X(k)+14,X(k+1)-14,208,'#ffa94d'); et(t+k*.3,'+ 30'+EUR,(X(k)+X(k+1))/2,290,48,ORANGE); }
      li([[m2('vingt')-.3,'50 = 30'],[m2('vingt'),' + 20',ORANGE]],160,435,66); et(m2('déplacement'),['20 € : le déplacement,','une seule fois'],762,435,50,ORANGE); li([[m2('prix')-.1,'prix = '],[m2('trente',2),'30 × '],[m2('meubles'),'meubles'],[m2('plus',3),' + '],[m2('vingt',2),'20',ORANGE]],528,620,86,{maxW:1180,lueur:T>=m2('vingt',2)?1:0}); tab.maj(); return; }

    if(T>=l1){ /* 01 : les prix */
      ardoise(c); const t=[m1('Un'),m1('Deux'),m1('Trois')], X=grilleAL64P(c,T,-32,352,270,283,140,84,[['meubles',HB,[[t[0],'1'],[t[1],'2'],[t[2],'3']]],['prix',HO,[[m1('cinquante'),'50'+EUR],[m1('quatre-vingts'),'80'+EUR],[m1('cent'),'110'+EUR]]]]); t.forEach((a,k)=>{ for(let j=0;j<=k;j++) if(T>=a+j*.12) etagereAL64P(c,X(k)+(j-k/2)*88,320,136); }); tab.maj(); return; }

    /* l'accroche : le salon, Salomé visse une étagère */
    c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,590); c.fillStyle='#d9b48a'; c.fillRect(-120,590,1300,130); c.strokeStyle='#b98a5c'; c.lineWidth=4; c.beginPath(); for(let k=0;k<8;k++){ c.moveTo(-120+k*180,590); c.lineTo(-190+k*200,720); } c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.rect(870,180,210,200); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.fillRect(884,194,182,172); c.beginPath(); c.moveTo(975,180); c.lineTo(975,380); c.stroke();
    cartonAL64P(c,60,690,230,130); cartonAL64P(c,975,690,250,140); etagereAL64P(c,620,692,470,1); { const ty=392+Math.sin(T*18)*1.5; persoAL64P(c,330,698,1.04,{peau:'#8d5a35',haut:'#ffd43b',bas:'#5c677d',cheveux:'#140d09',coupe:'chignon',mains:[[-84,-250],[60,-296]]}); c.fillStyle='#4a5468'; c.strokeStyle='#343a40'; c.lineWidth=3; for(const a of [292,337]){ c.beginPath(); c.roundRect(a,572,30,40,4); c.fill(); c.stroke(); } visseuseAL64P(c,392,ty,.95); }
    et(m0('Salomé'),'Salomé',8,72,46,ROSE); et(m0('monteuse'),'monteuse de meubles',342,72,38,VERT); et(m0('cartons')-.4,'les cartons',698,72,38,ORANGE); et(m0('visse'),'elle visse',968,72,40,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','A',[ph('Le nombre de vis,',n1('le'),n1('nombre'),n1('de'),n1('vis',4)),ph("c'est…",n1('vis',4)+.3)],['chaises × 4','chaises + 3','chaises + 6'],[ph('vis = chaises × 4',p1('Fois')),ph('× 4 marche partout',p1('marche'),p1('marche'),p1('marche'),p1('partout'))]),
    question('05-question','05b-reponse','C',[ph('Combien',n2('Combien')),ph(`pour 8 meubles${NBSP}?`,n2('pour'),n2('huit'),n2('meubles'))],['400'+EUR,'240'+EUR,'260'+EUR],[ph('240 + 20 = 260',p2('plus'),p2('plus'),p2('vingt'),p2('deux',2)),ph('260'+EUR,p2('euros'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'50 €, 80 €, 110 €…<br>trouve la règle<br>des prix&nbsp;!');
  return { clips,FIN,titre:"Les meubles de la monteuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
