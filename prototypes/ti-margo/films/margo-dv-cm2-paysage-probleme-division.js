/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 36 : « Les pneus du garagiste », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-probleme-division-paysage.json.
   148 pneus, 4 par voiture : 148 ÷ 4 = 37 voitures ; « partager », « répartir », « combien de groupes » → ÷.
   Q1 : 960 € les 8 pneus : A 952, B 7 680, C 120 → C. Q2 : 90 pneus, 6 par camion : A 15, B 540, C 84 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV36P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV36P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV36P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV36P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV36P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,gilet=0,rayures=null,teinte="#2b8a3e",mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  if(gilet){ c.fillStyle=gilet; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,190,24); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(-61,-290,122,18); c.fillRect(-61,-245,122,18); c.fillRect(-42,-384,14,94); c.fillRect(28,-384,14,94); c.beginPath(); c.moveTo(0,-382); c.lineTo(0,-197); c.stroke(); }
  if(rayures){ c.fillStyle=rayures; for(let k=-2;k<3;k++) c.fillRect(k*19-4,-304,8,186); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Un PNEU vu de face, (x, y) = le centre, r */
function pneuDV36P(c,x,y,r,{jante='#ced4da'}={}){ c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(1.5,r*.06); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); if(r>24){ c.strokeStyle='#495057'; c.lineWidth=r*.07; for(let k=0;k<16;k++){ const a=k*.3927; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82); c.lineTo(x+Math.cos(a+.08)*r*.96,y+Math.sin(a+.08)*r*.96); c.stroke(); } }
  c.fillStyle=jante; c.strokeStyle='#868e96'; c.lineWidth=Math.max(1.5,r*.05); c.beginPath(); c.arc(x,y,r*.56,0,7); c.fill(); c.stroke(); if(r>24){ c.fillStyle='#868e96'; for(let k=0;k<5;k++){ const a=k*1.2566-1.57; c.beginPath(); c.arc(x+Math.cos(a)*r*.33,y+Math.sin(a)*r*.33,r*.09,0,7); c.fill(); } } c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*.13,0,7); c.fill(); }
/* Une PILE de n pneus couchés, (x, yBas), w */
function pileDV36P(c,x,yBas,w,n){ const h=w*.26; for(let k=0;k<n;k++){ const y=yBas-(k+1)*h; c.fillStyle='#2b3035'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y,w,h,h*.42); c.fill(); c.stroke(); c.strokeStyle='#5c636a'; c.lineWidth=3; for(let j=-5;j<6;j++){ c.beginPath(); c.moveTo(x+j*w*.085-3,y+h*.28); c.lineTo(x+j*w*.085+3,y+h*.72); c.stroke(); } } c.fillStyle='#495057'; c.beginPath(); c.ellipse(x,yBas-n*h+2,w*.36,h*.2,0,0,7); c.fill(); }
/* Une VOITURE de côté, l'avant à droite, (x, yBas) = le bas des roues, w ; roues = 0 : sans roues */
function voitureDV36P(c,x,yBas,w,coul='#e03131',{roues=1}={}){ c.save(); c.translate(x,yBas); c.scale(w/400,w/400); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=6; c.beginPath(); c.moveTo(-196,-42); c.lineTo(-194,-92); c.quadraticCurveTo(-186,-108,-140,-112); c.quadraticCurveTo(-100,-172,-40,-174); c.lineTo(30,-174); c.quadraticCurveTo(76,-166,112,-114); c.quadraticCurveTo(182,-108,194,-80); c.lineTo(196,-42); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(-112,-114); c.quadraticCurveTo(-84,-156,-40,-158); c.lineTo(-16,-158); c.lineTo(-16,-114); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-114); c.lineTo(0,-158); c.lineTo(28,-158); c.quadraticCurveTo(60,-150,86,-114); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(168,-92,24,18,6); c.fill(); c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(8,-98,24,7);
  for(const a of [-112,112]){ c.fillStyle='#212529'; c.beginPath(); c.arc(a,-42,50,Math.PI,0); c.fill(); if(roues) pneuDV36P(c,a,-42,42); } c.restore(); }
/* Un CAMION de côté, la cabine à droite, (x, yBas), w ; 3 roues de chaque côté */
function camionDV36P(c,x,yBas,w,coul='#1971c2'){ c.save(); c.translate(x,yBas); c.scale(w/400,w/400); c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=6; c.fillStyle='#f1f3f5'; c.beginPath(); c.roundRect(-198,-220,282,172,8); c.fill(); c.stroke(); c.fillStyle=coul; c.fillRect(-195,-150,276,26); c.beginPath(); c.moveTo(92,-48); c.lineTo(92,-180); c.lineTo(150,-180); c.quadraticCurveTo(178,-176,192,-112); c.lineTo(197,-48); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(118,-114); c.lineTo(118,-162); c.lineTo(148,-162); c.quadraticCurveTo(164,-158,174,-114); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.fillRect(-198,-54,394,16); for(const a of [-146,-62,140]) pneuDV36P(c,a,-36,36); c.restore(); }
/* Les groupes de 2 × 2 pneus : le groupe g (13 par rangée), serré (e = 0) ou espacé (e = 1) */
function quatreDV36P(c,g,e,cadre){ const L=Math.floor(g/13), i=g%13, pas=76+18*e, x=528+(i-6)*pas+(L===2?pas:0), y=195+L*(80+12*e); if(cadre>0){ c.globalAlpha=cadre; c.fillStyle='rgba(255,192,120,.25)'; c.strokeStyle='#ffc078'; c.lineWidth=4; c.beginPath(); c.roundRect(x-42,y-42,84,84,12); c.fill(); c.stroke(); c.globalAlpha=1; } for(let k=0;k<4;k++) pneuDV36P(c,x+(k%2?19:-19),y+(k<2?-19:19),17); }
/* Une ÉTIQUETTE de prix, (x, y) = le centre */
function prixDV36P(c,x,y,txt,t){ c.save(); c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(txt).width+t*1.3, h=t*1.5; c.fillStyle='#fff'; c.strokeStyle='#c92a2a'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+h*.4,y-h/2); c.lineTo(x+w/2,y-h/2); c.lineTo(x+w/2,y+h/2); c.lineTo(x-w/2+h*.4,y+h/2); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(x-w/2+h*.36,y,h*.09,0,7); c.stroke(); ecrire(c,txt,x+h*.2,y+2,t,'#c92a2a'); c.restore(); }

FILMS['probleme-division']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.215,'01-groupes':14.365,'02-mots':6.615,'03-sens':5.67,'04-question':18.24,'04b-reponse':14.93,'05-question':17.825,'05b-reponse':12.99,'06-appris':10.84,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-groupes':1.2,'02-mots':1.2,'03-sens':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-division'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}#carte .q{font-size:42px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-groupes'), m2=M('02-mots'), m3=M('03-sens'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Malik')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV36P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV36P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDV36P(c,T,mA('Partager'),'partager,',-50,110,60,CRAIE.jaune); ligneDV36P(c,T,mA('répartir'),'répartir,',265,110,60,CRAIE.r0); ligneDV36P(c,T,mA('faire'),'faire des groupes',560,110,60,CRAIE.ok);
      fo([[mA('divise'),'je divise : '],[mA('divise'),'÷',ROSE]],528,250,84);
      ligneDV36P(c,T,mA('vérifie'),'je vérifie par une multiplication',-40,405,62,CRAIE.jaune);
      fo([[mA('trente-sept'),'37'],[mA('fois'),' × '],[mA('quatre'),'4'],[mA('cent'),' = 148 ✔',VERT]],720,570,96,{lueur:T>=mA('cent')?1:0}); if(T>=mA('trente-sept')-.3) voitureDV36P(c,130,650,340);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t9=n2('quatre-vingt-dix'); if(T>=n2('camion')) camionDV36P(c,205,300,320); et(n2('camion'),T>=n2('six')?'1 camion : 6 pneus':'1 camion',205,62,50,BLEU); if(T>=t9){ for(let i=0;i<90;i++) pneuDV36P(c,-67+(i%18)*32,438+Math.floor(i/18)*32,14.5); et(t9,'90 pneus',205,366,48,ORANGE); } et(n2('combien'),`combien de camions${NBSP}?`,205,656,46,ROSE,{lueur:1,maxW:545}); }
      else { const t9=p2('quatre-vingt-dix'), t15=p2('quinze'), tv=p2('Six',3); for(let g=0;g<15;g++) if(T>=p2('groupes')+g*.07){ const x=-27+(g%5)*116, y=170+Math.floor(g/5)*84; c.fillStyle='rgba(255,192,120,.25)'; c.strokeStyle='#ffc078'; c.lineWidth=3.5; c.beginPath(); c.roundRect(x-51,y-36,102,72,10); c.fill(); c.stroke(); for(let k=0;k<6;k++) pneuDV36P(c,x+(k%3-1)*32,y+(k<3?-16:16),14.5); }
        if(T<t9) et(p2('groupes'),T>=p2('six')?'des groupes de 6':'des groupes',205,62,54,ORANGE); fo([[t9,'90'],[p2('divisé'),' ÷ '],[p2('six',2),'6'],[t15,' = 15 camions',VERT]],205,68,56,{maxW:545,lueur:T>=t15&&T<tv?1:0});
        fo([[tv,'6'],[p2('fois'),' × '],[p2('quinze',2),'15'],[p2('quatre-vingt-dix',2),' = 90 ✔',VERT]],205,460,62); et(p2('multiplie')-.2,'✗ B : 90 × 6',205,572,48,ROUGE); et(p2('soustrait')-.2,'✗ C : 90 − 6',205,662,48,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t8=n1('huit'); if(T>=t8) for(let k=0;k<8;k++) pneuDV36P(c,-12+(k%4)*145,245+Math.floor(k/4)*140,62); et(t8,'8 pneus identiques',205,512,50,BLEU,{maxW:580}); if(T>=n1('neuf')) prixDV36P(c,205,95,T>=n1('soixante')?`960${NBSP}€`:'',66); et(n1('Combien'),`1 pneu : ?${NBSP}€`,205,645,62,ROSE,{lueur:1}); }
      else { const t9=p1('neuf'), t1=p1('cent',2), tv=p1('Huit',3); for(let k=0;k<8;k++){ const x=-12+(k%4)*145, y=175+Math.floor(k/4)*145; pneuDV36P(c,x,y,41); if(T>=t1) ecrire(c,`120${NBSP}€`,x,y+68,40,CRAIE.ok); }
        if(T<t9) et(p1('prix'),T>=p1('partagé')?'prix total partagé en 8':'prix total',205,62,50,ORANGE,{maxW:580}); fo([[t9,'960'],[p1('divisé'),' ÷ '],[p1('huit',2),'8'],[t1,` = 120${NBSP}€`,VERT]],205,68,60,{maxW:545,lueur:T>=t1&&T<tv?1:0});
        fo([[tv,'8'],[p1('fois'),' × '],[p1('cent',3),'120'],[p1('neuf',2),' = 960 ✔',VERT]],205,468,60,{maxW:575}); et(p1('soustrait')-.2,'✗ A : 960 − 8',205,570,48,ROUGE); et(p1('multiplie')-.2,'✗ B : 960 × 8',205,664,48,ROUGE); }
    } else if(T>=l3){
      const tp=m3('plus'), ta=m3('ça'); if(T>=tp) for(let k=0;k<6;k++) voitureDV36P(c,690+(k%2)*300,255+Math.floor(k/2)*125,235,['#e03131','#1c7ed6','#f08c00','#2b8a3e','#9c36b5','#0c8599'][k],{roues:0}); if(T>=m3('pneus')) for(let k=0;k<2;k++) pneuDV36P(c,82+k*135,505,54);
      et(tp,'plus de voitures…',840,78,56,ORANGE,{maxW:560}); et(m3('pneus'),'… que de pneus !',150,400,56,ORANGE,{maxW:440});
      fo([[m3('Ajouter'),'148 + 4 '],[m3('Ajouter')+.3,'✘',ROUGE]],150,90,80); fo([[m3('multiplier'),'148 × 4 '],[m3('multiplier')+.3,'✘',ROUGE]],150,255,80);
      if(T<ta+1.1) et(ta,"ça n'a pas de sens !",528,640,68,ROUGE); else fo([[ta+1.1,'148 ÷ 4 '],[ta+1.1,'✔',VERT]],610,626,88,{lueur:1});
    } else if(T>=l2){
      const U=[[m2('partager'),'partager',92,BLEU],[m2('répartir'),'répartir',458,VERT],[m2('combien'),['combien de','groupes ?'],880,ORANGE]]; for(const [t,x,a,k] of U) et(t,x,a,125,68,k,{maxW:420});
      for(let g=0;g<5;g++) if(T>=m2('partager')+g*.35){ const x=90+g*219, y=370; c.fillStyle='rgba(255,192,120,.22)'; c.strokeStyle='#ffc078'; c.lineWidth=5; c.beginPath(); c.roundRect(x-92,y-92,184,184,18); c.fill(); c.stroke(); for(let k=0;k<4;k++) pneuDV36P(c,x+(k%2?42:-42),y+(k<2?-42:42),38); }
      fo([[m2('souvent'),'souvent une division : '],[m2('division'),'÷',ROSE]],528,600,84,{lueur:T>=m2('division')?1:0});
    } else if(T>=l1){
      const t0=m1('cent'), tg=m1('groupes'), t4=m1('quatre',2), td=m1('cent',2), u=entreE(T,tg,tg+.9), e=u*u*(3-2*u);
      if(T>=t0) for(let g=0;g<37;g++) quatreDV36P(c,g,e,entreE(T,t4-.2,t4+.4)); et(t0,T>=m1('pneus')?'148 pneus neufs':'148',215,68,62,BLEU);
      if(T>=t4) et(t4,'des groupes de 4',850,68,60,ORANGE);
      if(T>=m1('voiture')) voitureDV36P(c,-2,662,185); if(T>=m1('voiture')) et(m1('voiture'),T>=m1('quatre')?['1 voiture :','4 pneus']:['1 voiture'],255,600,48,ORANGE);
      if(T<td) et(m1('Combien'),`combien de voitures${NBSP}?`,805,600,52,ROSE,{lueur:1}); fo([[td,'148'],[m1('divisé'),' ÷ '],[m1('quatre',3),'4'],[m1('trente-sept'),' = 37 voitures',VERT]],805,600,70,{maxW:660,lueur:T>=m1('trente-sept')?1:0});
    } else { /* l'accroche */
      c.fillStyle='#e6ebef'; c.fillRect(-120,0,1300,720); c.fillStyle='#d3dae0'; for(let y=40;y<560;y+=58) c.fillRect(-120,y,1300,3); c.fillStyle='#9aa3ab'; c.fillRect(-120,570,1300,150); c.fillStyle='#bfe3ff'; c.strokeStyle='#6c757d'; c.lineWidth=10; c.beginPath(); c.rect(860,330,330,252); c.fill(); c.stroke(); c.fillStyle='#8fb996'; c.fillRect(866,520,320,56);
      camionDV36P(c,1015,590,270);
      c.fillStyle='#e8590c'; c.strokeStyle='#8a3a00'; c.lineWidth=5; for(const x of [440,818]){ c.fillRect(x-17,160,34,470); c.strokeRect(x-17,160,34,470); c.fillRect(x-40,620,80,16); c.strokeRect(x-40,620,80,16); } const ly=405+6*Math.sin(T*.8); voitureDV36P(c,629,ly,330,'#e03131'); c.fillStyle='#495057'; for(const [a,b] of [[440,90],[818,-90]]){ c.beginPath(); c.roundRect(Math.min(a,a+b),ly-22,90,14,4); c.fill(); }
      pileDV36P(c,570,700,130,4); pileDV36P(c,715,700,130,5);
      /* la machine : un pied, un plateau, le pneu posé dessus */
      c.fillStyle='#1971c2'; c.strokeStyle='#0b3d7a'; c.lineWidth=5; c.beginPath(); c.roundRect(-65,540,130,165,10); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(-25,490,50,52,4); c.fill(); c.stroke(); c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(-92,436,184,58,26); c.fill(); c.stroke(); c.strokeStyle='#5c636a'; c.lineWidth=4; for(let j=-7;j<8;j++){ const x=j*11+((T*24)%11)-5; c.beginPath(); c.moveTo(x-3,452); c.lineTo(x+3,478); c.stroke(); } c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(0,437,58,10,0,0,7); c.fill();
      const b=Math.sin(T*2.4)*10; persoDV36P(c,250,712,1.04,{peau:'#8d5524',cheveux:'#1a1008',haut:'#1864ab',salopette:'#1971c2',coiffe:'casquette',teinte:'#1864ab',mains:[[-172,-285+b],[-120,-330+b]]}); c.strokeStyle='#ced4da'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(250-190*1.04,712-268*1.04+b); c.lineTo(250-104*1.04,712-345*1.04+b); c.stroke(); c.fillStyle='#8d5524'; for(const [a,d] of [[-172,-285],[-120,-330]]){ c.beginPath(); c.arc(250+a*1.04,712+(d+b)*1.04,15,0,7); c.fill(); }
      et(m0('Malik'),'Malik',20,75,60,BLEU); et(m0('garagiste'),'garagiste',300,75,56,VERT); et(m0('voitures'),'voitures',629,180,50,ORANGE); et(m0('camions'),'camions',1010,275,50,ORANGE); et(m0('change'),'il change les pneus',805,75,54,ROSE,{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('combien');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('960 € les 8 pneus.',[n1('neuf'),n1('euros'),n1('huit'),n1('huit'),n1('pneus')]),qa('Combien coûte'),qa(`un pneu${NBSP}?`)],['952',`7${NBSP}680`,'120'],[phraseE('960 ÷ 8 = 120 €',[p1('neuf'),p1('divisé'),p1('huit',2),p1('cent',2),p1('cent',2),p1('euros')])]),
    question('05-question','05b-reponse','A',[phraseE('6 pneus par camion.',[n2('six'),n2('pneus'),n2('pneus'),n2('pneus')]),phraseE('90 pneus : combien',[n2('quatre-vingt-dix'),n2('pneus',2),n2('pneus',2),n2('combien')]),phraseE(`de camions${NBSP}?`,[n2('camions'),n2('camions')])],['15','540','84'],[phraseE('90 ÷ 6 = 15 camions',[p2('quatre-vingt-dix'),p2('divisé'),p2('six',2),p2('quinze'),p2('quinze'),p2('camions')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-groupes')-.3,'148 pneus,<br>4 par voiture&nbsp;:<br>je divise&nbsp;?');
  return { clips,FIN,titre:"Les pneus du garagiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
