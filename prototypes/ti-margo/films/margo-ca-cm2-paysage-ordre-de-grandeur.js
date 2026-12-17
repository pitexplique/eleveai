/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — PAYSAGE 47 : « Les briques de l'ouvrier », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-ordre-de-grandeur-paysage.json.
   Mathis : 398 + 205 → 400 + 200, environ 600 ; 4 × 298 → 4 × 300, environ 1 200 ; la calculatrice dit 11 920 : impossible, puis 1 192 : possible.
   Q1 : 6 palettes de 412 briques : A 240, B 2 400, C 400 → B. Q2 : 4 sacs de 24,8 kg : A 992, B 9,92, C 99,2 → C. Toujours « ≈ » ou « environ » entre un nombre et son arrondi.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe CA47P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA47P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA47P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneCA47P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoCA47P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Un MUR de briques en quinconce, (x, yBas) = le coin bas gauche ; nr rangs, nc briques par rang ; u = la part montée */
function murCA47P(c,x,yBas,w,nr,nc,u=1,coul='#d9603b'){ const W=w/nc, H=W*.46, tot=nr*nc; let k=0; c.save(); c.beginPath(); c.rect(x,yBas-nr*H-6,w,nr*H+8); c.clip(); c.lineWidth=4; for(let r=0;r<nr;r++) for(let j=0;j<nc+(r%2);j++){ if(k++>=u*(tot+Math.floor(nr/2))) break; const bx=x+j*W-(r%2?W/2:0), by=yBas-(r+1)*H; c.fillStyle='#ced4da'; c.fillRect(bx,by,W,H); c.fillStyle=(r*3+j*5)%4===0?'#c34f2c':(r+j)%3===0?'#e57a55':coul; c.strokeStyle='#7a2e14'; c.lineWidth=2.5; c.beginPath(); c.roundRect(bx+3,by+3,W-6,H-6,4); c.fill(); c.stroke(); } c.restore(); return yBas-nr*H; }
/* Une PALETTE de briques empilées, (x, yBas) = le milieu du bas */
function paletteCA47P(c,x,yBas,w,{lueur=0}={}){ const W=w/4, H=W*.5; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-9,yBas-5*H-22,w+18,5*H+31,12); c.fill(); } for(let r=0;r<5;r++) for(let j=0;j<4;j++){ c.fillStyle=(r+j*2)%3?'#d9603b':'#e57a55'; c.strokeStyle='#7a2e14'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-w/2+j*W+1.5,yBas-14-(r+1)*H,W-3,H-2,4); c.fill(); c.stroke(); } c.fillStyle='#e0ad6b'; c.strokeStyle='#7a4f1f'; c.fillRect(x-w/2-3,yBas-14,w+6,7); for(const k of [-.46,-.06,.34]) c.fillRect(x+k*w,yBas-8,w*.12,9); }
/* Un SAC de ciment, (x, yBas) = le milieu du bas, 150 × 190 à s = 1 */
function sacCA47P(c,x,yBas,s=1,txt='',{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-88,-202,176,212,24); c.fill(); } c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-66,-188); c.lineTo(66,-188); c.quadraticCurveTo(60,-170,70,-150); c.quadraticCurveTo(82,-70,72,0); c.lineTo(-72,0); c.quadraticCurveTo(-82,-70,-70,-150); c.quadraticCurveTo(-60,-170,-66,-188); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(-72,-152,144,42); ecrire(c,'CIMENT',0,-130,33,'#fff'); if(txt){ ecrire(c,txt,0,-66,50,'#17303f'); ecrire(c,'kg',0,-24,34,'#17303f'); } c.restore(); }
/* La CALCULATRICE, (x, y) = le centre, 330 × 470 à s = 1 ; barre de 0 à 1 */
function calcuCA47P(c,x,y,s,txt,{barre=0,bon=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.roundRect(-175,-240,350,480,28); c.fill(); c.stroke(); c.fillStyle=bon?'#b2f2bb':'#d8f5e0'; c.strokeStyle='#17303f'; c.lineWidth=5; c.beginPath(); c.roundRect(-150,-214,300,120,12); c.fill(); c.stroke(); if(txt) ecrire(c,txt,132,-150,84,'#17303f','right'); if(barre>0){ c.strokeStyle='#e03131'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(-138,-112); c.lineTo(-138+276*barre,-112-84*barre); c.stroke(); } const L=['7','8','9','÷','4','5','6','×','1','2','3','−','0',',','=','+']; L.forEach((t,i)=>{ const bx=-150+(i%4)*77, by=-70+Math.floor(i/4)*74; c.fillStyle=(i%4===3)?'#ff922b':t==='='?'#51cf66':'#f1f3f5'; c.beginPath(); c.roundRect(bx,by,69,62,12); c.fill(); ecrire(c,t,bx+34.5,by+33,40,'#212529'); }); c.restore(); }

FILMS['ordre-de-grandeur']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.885,'01-estimer':11.415,'02-multiplier':9.645,'03-controler':15.615,'04-question':17.62,'04b-reponse':13.07,'05-question':21.025,'05b-reponse':16.875,'06-appris':11.4,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-estimer':1.2,'02-multiplier':1.2,'03-controler':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ordre-de-grandeur'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} .rien{}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-estimer'), m2=M('02-multiplier'), m3=M('03-controler'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Mathis')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqCA47P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA47P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneCA47P(c,T,mA('prends'),'1. je prends des nombres ronds',-60,105,62,CRAIE.jaune); if(T>=mA('ronds')) fo([[mA('ronds'),'398',BLEU],[mA('ronds')+.3,' ≈ '],[mA('ronds')+.5,'400',VERT]],230,215,66);
      ligneCA47P(c,T,mA('calcule'),'2. je calcule de tête',-60,335,62,CRAIE.jaune); fo([[mA('tête'),'400 + 200'],[mA('tête')+.5,' = 600',VERT]],330,445,66);
      ligneCA47P(c,T,mA('compare'),'3. je compare avec le résultat',-60,560,62,CRAIE.jaune); et(mA('loin'),'trop loin ? il y a une erreur !',640,662,54,ROUGE);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('Quatre')) for(let k=0;k<4;k++) if(T>=n2('Quatre')+k*.1) sacCA47P(c,-5+k*142,250,.87,T>=n2('vingt-quatre')?'24,8':''); et(n2('sacs'),T>=n2('vingt-quatre')?'4 sacs de 24,8 kg':'4 sacs de ciment',206,325,54,BLEU,{maxW:575}); et(n2('Sans'),'sans poser !',206,450,54,ORANGE); et(n2('quel'),['quel résultat',`est possible${NBSP}?`],206,600,54,ROSE,{lueur:1}); }
      else { const t25=p2('vingt-cinq'), t100=p2('cent'), t99=p2('Quatre-vingt-dix-neuf'); for(let k=0;k<4;k++) sacCA47P(c,15+k*127,145,.64,'24,8');
        fo([[p2('Vingt-quatre'),'24,8',BLEU],[p2('presque'),' ≈ '],[t25,'25',VERT]],206,225,70); fo([[p2('Quatre'),'4'],[p2('fois'),' × '],[p2('vingt-cinq',2),'25'],[t100,' = 100',ORANGE]],206,352,76);
        fo([[t99,'99,2 kg',VERT],[p2('tout'),' ≈ 100 kg']],210,482,68,{maxW:540,lueur:T>=p2('tout')&&T<p2('beaucoup')?1:0}); et(p2('beaucoup')-.2,'✗ A : beaucoup trop',206,600,44,ROUGE); et(p2('moins')-.2,"✗ B : moins qu'un seul sac",206,676,44,ROUGE,{maxW:575}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ if(T>=n1('six')) for(let k=0;k<6;k++) if(T>=n1('six')+k*.08) paletteCA47P(c,10+(k%3)*196,T>0?170+Math.floor(k/3)*172:0,168); et(n1('palettes'),T>=n1('quatre')?'6 palettes de 412 briques':'6 palettes',206,425,48,BLEU,{maxW:575}); et(n1('Combien'),['combien de briques,',`à peu près${NBSP}?`],210,590,50,ROSE,{lueur:1,maxW:540}); }
      else { for(let k=0;k<6;k++) paletteCA47P(c,-40+k*98,100,86); fo([[p1('Quatre'),'412',BLEU],[p1('presque'),' ≈ '],[p1('quatre',2),'400',VERT]],206,190,74);
        fo([[p1('Six'),'6'],[p1('fois'),' × '],[p1('quatre',3),'400'],[p1('deux'),' = 2 400',ORANGE]],206,325,74,{maxW:575}); et(p1('environ'),'environ 2 400 briques',210,452,50,VERT,{lueur:T<p1('oublie')?1:0,maxW:535});
        et(p1('oublie')-.1,'✗ A : un zéro oublié',206,577,46,ROUGE); et(p1('compte')-.2,'✗ C : une seule palette',206,667,46,ROUGE); }
    } else if(T>=l3){
      const t1=m3('onze'), ti=m3('Impossible'), te=m3('environ'), tr=m3('recommence'), t2=m3('mille',3), tp=m3('possible'); 
      calcuCA47P(c,130,345,1.2,T>=t2?'1 192':T>=tr?'0':T>=t1?'11 920':'',{barre:T<tr?entreE(T,ti,ti+.4):0,bon:T>=tp}); et(m3('Mathis'),'4 × 298',760,85,72,BLEU); if(T<t2) et(ti,'impossible !',760,370,84,ROUGE,{lueur:1}); et(te,"j'attends environ 1 200",760,220,58,ORANGE,{maxW:760}); if(T<tr) et(m3('mal'),'il a mal tapé',760,540,62,GRIS); if(T>=t2) fo([[t2,'1 192',VERT],[t2+.9,' ≈ 1 200']],760,390,92); et(tp,'✔ possible !',760,570,84,VERT,{lueur:1});
    } else if(T>=l2){
      const t3=m2('trois'), tm=m2('mille'); if(T>=m2('Quatre')) for(let k=0;k<4;k++) if(T>=m2('Quatre')+k*.12) murCA47P(c,-80+(k%2)*235,330+Math.floor(k/2)*290,215,9,4,1); et(m2('murs'),T>=m2('deux')?'4 murs de 298 briques':'4 murs',790,90,62,BLEU,{maxW:680});
      fo([[m2("C'est"),'298',BLEU],[m2('presque'),' ≈ '],[t3,'300',VERT]],790,245,96); fo([[m2('Quatre',2),'4'],[m2('fois'),' × '],[m2('trois',2),'300'],[tm,' = 1 200',ORANGE]],790,425,96,{maxW:680}); et(m2('briques',2),'environ 1 200 briques',790,600,62,VERT,{lueur:1,maxW:660});
    } else if(T>=l1){
      const t3=m1('trois'), t2=m1('deux'), t4=m1('Quatre'), tf=m1('six'); if(T>=m1('mur')) murCA47P(c,-80,430,420,11,7,entreE(T,m1('mur')-.3,m1('mur')+1)); et(t3,'398 briques',130,510,60,BLEU); if(T>=m1('autre')) murCA47P(c,405,430,245,9,4,entreE(T,m1('autre')-.3,m1('autre')+.8)); et(t2,'205 briques',530,510,60,ORANGE,{maxW:330}); 
      et(m1('Combien'),[`combien,`,`à peu près${NBSP}?`],910,140,62,ROSE); if(T>=t4){ fo([[t4,'398 ≈ 400',BLEU]],910,310,60,{maxW:440}); fo([[m1('deux',2),'205 ≈ 200',ORANGE]],910,425,60,{maxW:440}); } fo([[t4,'400'],[m1('plus'),' + '],[m1('deux',2),'200'],[tf,' = 600',VERT]],205,635,84,{maxW:570}); et(m1('briques',2),'environ 600 briques',850,635,56,VERT,{lueur:1,maxW:520});
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#d8c3a0'; c.fillRect(-120,590,1300,130); c.strokeStyle='#f59f00'; c.lineWidth=14; c.beginPath(); c.moveTo(1010,590); c.lineTo(1010,116); c.moveTo(730,132); c.lineTo(1160,132); c.stroke(); c.lineWidth=5; for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(1003,590-k*50); c.lineTo(1017,540-k*50); c.stroke(); } c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(790,132); c.lineTo(790,178); c.stroke(); c.fillStyle='#868e96'; c.fillRect(755,178,70,30);
      const b=.5+.5*Math.sin(T*2.2), yM=murCA47P(c,480,610,560,9,7,.86); sacCA47P(c,-12,640,1); c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(80,565); c.lineTo(205,565); c.lineTo(188,645); c.lineTo(97,645); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(142,565,60,15,0,0,7); c.fill(); c.stroke();
      const hx=112, hy=-330-b*34; persoCA47P(c,345,690,1.08,{peau:'#f1c27d',cheveux:'#5c3a1e',haut:'#ffe066',bas:'#1864ab',chauss:'#5c3a1e',coiffe:'casque',gants:'#e8590c',mains:[[-84,-262],[hx,hy]]}); c.save(); c.translate(345,690); c.scale(1.08,1.08); c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=2; for(const y of [-300,-240]){ c.fillRect(-60,y,120,16); } c.fillRect(-42,-384,14,200); c.fillRect(28,-384,14,200); c.restore();
      c.fillStyle='#e57a55'; c.strokeStyle='#7a2e14'; c.lineWidth=4; c.beginPath(); c.roundRect(345+hx*1.08-12,690+hy*1.08-44,82,38,5); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(345-84*1.08-6,690-262*1.08+10); c.lineTo(345-84*1.08-58,690-262*1.08+42); c.lineTo(345-84*1.08+6,690-262*1.08+54); c.closePath(); c.fill(); c.stroke();
      et(m0('Mathis'),'Mathis',345,72,60,BLEU); et(m0('ouvrier'),'ouvrier',50,72,58,VERT); et(m0('chantier'),'un chantier',930,54,50,GRIS); et(m0('briques'),'les briques',765,264,50,ORANGE); et(m0('ciment'),'le ciment',42,395,46,GRIS); et(m0('murs'),'il monte les murs',790,670,50,ROSE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('6 palettes',[n1('six'),n1('palettes')]),phraseE('de 412 briques.',[n1('de'),n1('quatre'),n1('briques')])]; qa.jusque('Combien'); phr1.push(qa('Combien de briques,'),qa(`à peu près${NBSP}?`));
  const phr2=[phraseE('4 sacs de ciment',[n2('Quatre'),n2('sacs'),n2('de'),n2('ciment')]),phraseE('de 24,8 kg.',[n2('de',2),n2('vingt-quatre'),n2('kilos')]),phraseE('Sans poser,',[n2('Sans'),n2('poser')])]; qb.jusque('quel'); phr2.push(qb('quel résultat'),qb(`est possible${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','B',phr1,['240','2 400','400'],[phraseE('6 × 400 = 2 400',[p1('Six'),p1('fois'),p1('quatre',3),p1('deux'),p1('deux')])]),
    question('05-question','05b-reponse','C',phr2,['992 kg','9,92 kg','99,2 kg'],[phraseE('4 × 25 = 100',[p2('Quatre'),p2('fois'),p2('vingt-cinq',2),p2('cent'),p2('cent')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-estimer')-.3,'398 + 205 :<br>environ<br>combien&nbsp;?');
  return { clips,FIN,titre:"Les briques de l'ouvrier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
