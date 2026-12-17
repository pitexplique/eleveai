/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 50 : « Les étagères du pharmacien » (micro probleme_une_etape), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-probleme-une-etape-paysage.json.
   Basile range 168 brosses à dents par 12 : je lis, je dessine une barre, je calcule (168 ÷ 12 = 14), je vérifie (14 × 12 = 168), je réponds.
   Q1 : 750 mL, 3 fois plus que le petit : A 747, B 2 250, C 250 → C. Q2 : 48 clients le matin, 4 fois plus l'après-midi : A 52, B 192, C 12 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB50P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB50P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePB50P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePB50P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePB50P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB50P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePB50P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePB50P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB50P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePB50P(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePB50P(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePB50P(c,txt,0,0,1,'','',false)), l=textePB50P(c,txt,0,0,t,'','',false); textePB50P(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladePB50P(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* Une BROSSE À DENTS debout, (x, y) = le haut, h = la hauteur */
function brossePB50P(c,x,y,h,coul){ const w=h*.07; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=Math.max(1.5,h*.01); c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.5); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+w*.35,y+h*.02,w*1.1,h*.2,3); c.fill(); c.stroke(); c.strokeStyle='#74c0fc'; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x+w*.5,y+h*.02+k*h*.05); c.lineTo(x+w*1.35,y+h*.02+k*h*.05); c.stroke(); } }
/* Une BOÎTE blanche à bande verte, (x, y) = le centre ; txt = ce qu'elle contient */
function boitePB50P(c,x,y,w,h,txt,coul='#2f9e44'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,6); c.fill(); c.stroke(); c.fillStyle=coul; c.fillRect(x-w/2+2,y-h/2+3,w-4,h*.2); if(txt) ecrire(c,txt,x,y+h*.13,Math.min(h*.5,w*.5),'#1864ab'); }
/* Un FLACON de savon à pompe, (x, yBas) = le pied, h = la hauteur totale, txt = ce qui est écrit dessus */
function flaconPB50P(c,x,yBas,h,txt,coul,t){ const w=h*.52; c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=4; c.fillStyle='#dee2e6'; c.beginPath(); c.rect(x-w*.07,yBas-h*.94,w*.14,h*.2); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.42,yBas-h,w*.58,h*.07,5); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.2,yBas-h*.78,w*.4,h*.08,4); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2,yBas-h*.7,w,h*.7,[w*.24,w*.24,w*.08,w*.08]); c.fill(); c.stroke(); c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x-w*.45,yBas-h*.47,w*.9,h*.3,6); c.fill(); c.stroke(); ecrire(c,txt,x,yBas-h*.31,t,'#1864ab'); }
/* Un SOLEIL */
function soleilPB50P(c,x,y,r){ c.strokeStyle='#fab005'; c.lineWidth=r*.18; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*Math.PI/5; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25); c.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6); c.stroke(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
/* La CROIX verte de la pharmacie, (x, y) = le centre */
function croixPB50P(c,x,y,r){ c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e2a'; c.lineWidth=4; c.beginPath(); c.moveTo(x-r*.34,y-r); c.lineTo(x+r*.34,y-r); c.lineTo(x+r*.34,y-r*.34); c.lineTo(x+r,y-r*.34); c.lineTo(x+r,y+r*.34); c.lineTo(x+r*.34,y+r*.34); c.lineTo(x+r*.34,y+r); c.lineTo(x-r*.34,y+r); c.lineTo(x-r*.34,y+r*.34); c.lineTo(x-r,y+r*.34); c.lineTo(x-r,y-r*.34); c.lineTo(x-r*.34,y-r*.34); c.closePath(); c.fill(); c.stroke(); }

FILMS['probleme-une-etape']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.75, '01-lire':12.555, '02-schema':12.405, '03-verifier':9.575, '04-question':21.215, '04b-reponse':15.43, '05-question':19.6, '05b-reponse':14.945, '06-appris':10.65, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-une-etape'];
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
  const finTitre=m0('Basile')-.08, CH='#ffe066', CB=['#1c7ed6','#e03131','#2f9e44','#f76707'];
  const basile=(c,x,y,s,mains)=>persoPB50P(c,x,y,s,{peau:'#6f4426',haut:'#ffffff',bas:'#1864ab',cheveux:'#1c1410',mains});
  /* le soulignement jaune et le rond rose qui se tracent à partir de t */
  const trait=(c,T,t,x,y,w)=>{ if(T<t) return; c.strokeStyle='#f08c00'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*entreE(T,t,t+.6),y); c.stroke(); };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB50P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePB50P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); li([[mA('cherche'),'1. '],[mA('sais'),'ce que je sais',BLEU],[mA('demande')-.4,', ce que je cherche',ROSE]],528,150,74,{maxW:1180}); li([[mA('dessin')-.2,'2. un dessin'],[mA('calcul')-.2,', un calcul']],528,360,84); li([[mA('vérifie'),'3. je vérifie'],[mA('réponds'),' et je réponds',VERT]],528,570,84); tab.maj(); return; }

    if(T>=q2){ /* Q2 : 48 clients le matin, 4 fois plus l'après-midi ; réponse : 192 */
      ardoise(c);
      if(T<r2){ c.fillStyle='#e6fcf5'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-70,22,550,338,16); c.fill(); c.stroke(); soleilPB50P(c,14,100,34); croixPB50P(c,400,96,40); c.save(); c.beginPath(); c.rect(-66,24,542,300); c.clip(); basile(c,205,392,.72,[[-96,-150],[96,-150]]); c.restore(); c.strokeStyle='#868e96'; c.lineWidth=4; c.fillStyle='#b98a5c'; c.strokeStyle='#6b4423'; c.beginPath(); c.roundRect(-67,288,544,69,[0,0,14,14]); c.fill(); c.stroke(); for(const [a,k] of [[40,0],[110,1],[330,2],[400,3]]) boitePB50P(c,a,262,56,50,'',CB[k]);
        li([[n2('matin')-.2,'matin : '],[n2('quarante-huit'),'48 clients',BLEU]],XG,422,54); li([[n2("L'après-midi"),'après-midi : '],[n2('quatre'),'4 fois plus',ORANGE]],XG,533,54,{maxW:556}); et(n2('Combien'),'? clients',XG,646,60,ROSE,{lueur:1}); }
      else { const t=p2('quatre'), tm=p2('quarante-huit')-.5, tf=p2('cent'), tA=P2('A'), tC=lettre('05b-reponse','Et C'); barrePB50P(c,-35,92,2.5,[[48,'48']],{h:66,nom:'matin',tn:40}); if(T>=t) barrePB50P(c,-35,222,2.5,[0,1,2,3].map(k=>[48,'48',{coul:CH,vu:T>=t+k*.18?1:0}]),{h:66,nom:'après-midi',tn:40});
        li([[p2('quatre',2)-.1,'4 × 48'],[tf,' = '],[tf,'192',VERT]],XG,342,78,{maxW:535,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : 4 de plus',XG,482,54,ROUGE); et(tC,'✗ C : 4 fois moins',XG,612,54,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : le grand flacon, 750 mL, 3 fois plus que le petit ; réponse : 250 mL */
      ardoise(c);
      if(T<r1){ flaconPB50P(c,75,420,390,T>=n1('sept')?`750${NBSP}mL`:'','#74c0fc',46); if(T>=n1('petit')-.3) flaconPB50P(c,370,420,270,'?','#b2f2bb',70); li([[n1('trois')-.1,'3 fois plus',ORANGE],[n1('petit')-.3,' que le petit']],XG,505,56,{maxW:556}); et(n1('Combien'),'le petit : ? mL',XG,630,60,ROSE,{lueur:1}); }
      else { const t=p1('grand'), t3=p1('trois'), td=p1('Sept'), tf=p1('deux'), tA=P1('A'), tB=P1('B'), v=T>=tf?'250':'?'; if(T>=t) barrePB50P(c,-35,92,.64,T>=t3?[0,1,2].map(()=>[250,v,{coul:CH}]):[[750,'750']],{h:66,nom:`grand : 750${NBSP}mL`,tn:40}); if(T>=t3) barrePB50P(c,-35,222,.64,[[250,v,{coul:CH}]],{h:66,nom:'petit',tn:40});
        li([[td,'750 ÷ 3'],[tf,' = '],[tf,'250',VERT],[tf+.8,` mL`]],XG,342,72,{maxW:535,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : 3 de moins',XG,478,54,ROUGE); et(tB,['✗ B : le petit','plus grand !'],XG,626,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : je vérifie, je réponds */
      ardoise(c); const t=m3('quatorze'), tf=m3('cent'), tr=m3('Je',2); li([[t,'14 × 12'],[tf,' = 168'],[m3('juste')-.1,'  ✔',VERT]],528,115,104,{lueur:T>=m3('juste')&&T<tr?1:0}); for(let k=0;k<14;k++) if(T>=l3+.3+k*.07) boitePB50P(c,-7+k*82.3,345,74,104,'12'); et(tr,'je réponds :',85,600,52,BLEU); li([[m3('remplit')-.2,'Il remplit '],[m3('quatorze',2),'14 boîtes',VERT],[m3('boîtes'),'.']],712,600,74);
      tab.maj(); return; }

    if(T>=l2){ /* 02 : la barre de 168, coupée en morceaux de 12 */
      ardoise(c); const t=m2('barre'), t1=m2('cent'), tc=m2('coupée'), td=m2('divise'), tf=m2('quatorze'), u=6.66, n=T>=tc?Math.min(14,1+Math.floor((T-tc)/.11)):0;
      if(T>=t-.2){ barrePB50P(c,-32,225,u,[[168,n||T<t1?'':'168']],{h:120,taille:84}); if(n) barrePB50P(c,-32,225,u,Array.from({length:n},()=>[12,'12',{coul:CH}]),{h:120,taille:46}); if(n) accoladePB50P(c,-32,1087,148,'168 brosses à dents',52,'#f8f9fa',-1); }
      et(m2('Combien'),'combien de morceaux ?',528,375,60,ROSE); li([[td,'168 ÷ 12'],[tf,' = '],[tf,'14',VERT]],528,545,124,{lueur:T>=tf?1:0}); tab.maj(); return; }

    if(T>=l1){ /* 01 : ce que je sais, ce que je cherche */
      ardoise(c); const t=m1('cent'), t12=m1('douze'), tq=m1('Combien'), ts=m1('souligne'), te=m1("j'entoure"); et(t,'168 brosses à dents',270,110,66,NOIR); et(t12-.1,'12 par boîte',270,290,66,NOIR); et(tq,'Combien de boîtes ?',270,500,58,NOIR); trait(c,T,ts,270,143,600); trait(c,T,ts+.5,270,323,370);
      if(T>=te){ c.strokeStyle='#ff6b9d'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.ellipse(270,500,342,84,0,-2.6,-2.6+Math.PI*2*entreE(T,te,te+.8)); c.stroke(); }
      et(m1('sais')-.1,'ce que je sais',870,90,54,ORANGE); et(m1('cherche')-.1,'ce que je cherche',870,630,54,ROSE); if(T>=t12-.3){ for(let k=0;k<12;k++) if(T>=t12-.3+k*.07) brossePB50P(c,704+k*29,205,240,CB[k%4]); c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(680,350,384,170,10); c.fill(); c.stroke(); c.fillStyle='#2f9e44'; c.fillRect(683,364,378,26); ecrire(c,'12',872,460,96,'#1864ab'); }
      tab.maj(); return; }

    /* l'accroche : la pharmacie, Basile range des boîtes */
    c.fillStyle='#eafaf1'; c.fillRect(-120,0,1300,570); c.fillStyle='#ced4da'; c.fillRect(-120,570,1300,150); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); for(let k=0;k<8;k++){ c.moveTo(-120+k*180,570); c.lineTo(-200+k*200,720); } c.stroke(); croixPB50P(c,20,300,78);
    c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.rect(560,150,580,470); c.fill(); c.stroke(); for(let j=0;j<3;j++){ c.fillStyle='#f1f3f5'; c.fillRect(578,166+j*150,544,132); const n=j===1?Math.min(7,3+Math.floor(Math.max(0,T-m0('range'))*3)):7; for(let k=0;k<n;k++) boitePB50P(c,617+k*77.5,250+j*150,66,k%2?92:76,'',CB[(k+j)%4]); c.fillStyle='#adb5bd'; c.fillRect(566,296+j*150,568,14); }
    basile(c,360,695,1.04,[[-95,-230],[172,-318]]); croixPB50P(c,392,400,13); boitePB50P(c,540,352,66,78,'','#e03131');
    et(m0('Basile'),'Basile',15,72,54,BLEU); et(m0('pharmacien'),'pharmacien',306,72,48,VERT); et(m0('prépare'),'il prépare',588,72,38,ORANGE); et(m0('explique'),'il explique',824,72,38,ORANGE); et(m0('range'),'il range',1048,72,38,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Combien contient',n1('Combien'),n1('contient',2)),ph(`le petit${NBSP}?`,n1('petit',2)-.2,n1('petit',2))],[`747${NBSP}mL`,`2${NBSP}250${NBSP}mL`,`250${NBSP}mL`],[ph('750 ÷ 3 = 250',p1('Sept'),p1('divisé'),p1('trois',2),p1('deux')),ph(`Le petit${NBSP}: 250${NBSP}mL`,p1('millilitres'))]),
    question('05-question','05b-reponse','B',[ph('Combien de clients',n2('Combien'),n2('de'),n2('clients',2)),ph(`l'après-midi${NBSP}?`,n2("l'après-midi",2))],['52','192','12'],[ph('4 × 48 = 192',p2('quatre',2),p2('fois',2),p2('quarante-huit'),p2('cent')),ph('192 clients',p2('clients'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'168 par 12&nbsp;:<br>combien de<br>boîtes&nbsp;?');
  return { clips,FIN,titre:"Les étagères du pharmacien",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
