/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 28 : « Les couteaux de l'affûteur », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-5-50-paysage.json.
   Théo : 36 couteaux à 5 €, 36 × 10 = 360, la moitié 180 ; 5 = 10 ÷ 2 ; 14 lames à 50 €, 14 × 100 = 1 400, la moitié 700.
   Q1 : 48 × 5 : A 480, B 53, C 240 → C. Q2 : 1,4 × 50 : A 70, B 140, C 7 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU28P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU28P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU28P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneMU28P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU28P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un COUTEAU de cuisine, pointe à droite, (x, y) = le milieu, ≈ 150 px à s = 1 */
function couteauMU28P(c,x,y,s=1,a=0,{lueur=0}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-84,-24,168,50,20); c.fill(); } c.fillStyle='#dee6ec'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-14); c.lineTo(46,-14); c.quadraticCurveTo(68,-12,76,2); c.quadraticCurveTo(50,17,-18,15); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(-12,10); c.quadraticCurveTo(44,11,66,3); c.stroke();
  c.fillStyle='#5c3317'; c.strokeStyle='#2f1708'; c.beginPath(); c.roundRect(-76,-12,60,22,8); c.fill(); c.stroke(); c.fillStyle='#e9c990'; for(const k of [-62,-46,-30]){ c.beginPath(); c.arc(k,-1,3,0,7); c.fill(); } c.restore(); }
/* Une LAME de tondeuse, (x, y) = son centre, ≈ 180 px à s = 1 */
function lameMU28P(c,x,y,s=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#adb5bd'; c.strokeStyle='#343a40'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-90,-16); c.lineTo(-46,-16); c.lineTo(-30,-11); c.lineTo(90,-11); c.lineTo(90,16); c.lineTo(46,16); c.lineTo(30,11); c.lineTo(-90,11); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(-86,-11); c.lineTo(-50,-11); c.moveTo(50,11); c.lineTo(86,11); c.stroke(); c.fillStyle='#1f3b2c'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(0,0,7,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une PIERRE à aiguiser à deux faces, (x, y) = le centre */
function pierreMU28P(c,x,y,w){ const h=w*.3; c.fillStyle='#c0632f'; c.strokeStyle='#3d2314'; c.lineWidth=Math.max(2,w*.02); c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.03); c.fill(); c.stroke(); c.fillStyle='#8f9aa3'; c.beginPath(); c.roundRect(x-w/2,y-h*.75,w,h*.8,w*.03); c.fill(); c.stroke(); if(w>150){ c.fillStyle='rgba(255,255,255,.35)'; for(let k=0;k<12;k++){ c.beginPath(); c.arc(x-w*.43+(k*71)%(w*.86),y-h*.6+(k*23)%(h*.5),2.4,0,7); c.fill(); } } }
/* La MEULE sur son pied, (x, y) = le centre de la meule ; les étincelles partent vers le bas à droite */
function meuleMU28P(c,x,y,r,T,yBas){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(x-18,y); c.lineTo(x-52,yBas); c.lineTo(x+52,yBas); c.lineTo(x+18,y); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#a3a8ad'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=5; for(let k=0;k<6;k++){ const a=T*9+k*1.05; c.beginPath(); c.arc(x,y,r*.78,a,a+.45); c.stroke(); } c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y,r*.2,0,7); c.fill(); }
function etincellesMU28P(c,x,y,T){ for(let k=0;k<16;k++){ const u=(T*1.7+k*.0625*3.7)%1, a=-.95+(k*.37)%1.5; c.strokeStyle=k%2?`rgba(255,212,59,${1-u})`:`rgba(255,146,43,${1-u})`; c.lineWidth=5; c.lineCap='round'; const R=25+u*135, X=x+Math.cos(a)*R, Y=y+Math.sin(a)*R+u*u*55; c.beginPath(); c.moveTo(X,Y); c.lineTo(X+Math.cos(a)*15,Y+Math.sin(a)*15+u*9); c.stroke(); } }
/* Une BARRE entière dont la moitié se colorie (u de 0 à 1) ; parts = nombre de parts */
function moitieMU28P(c,x,y,w,h,u,{parts=2,coul='#ffd43b'}={}){ c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); if(u>0){ c.fillStyle=coul; c.beginPath(); c.roundRect(x,y,w/2*Math.min(1,u),h,10); c.fill(); } c.strokeStyle='#1c5d99'; c.lineWidth=4; for(let k=1;k<parts;k++){ c.beginPath(); c.moveTo(x+w*k/parts,y); c.lineTo(x+w*k/parts,y+h); c.stroke(); } c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,10); c.stroke(); }

FILMS['multiplier-5-50']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.92,'01-fois5':16.285,'02-pourquoi':7.24,'03-fois50':14.78,'04-question':17.87,'04b-reponse':11.895,'05-question':18.525,'05b-reponse':12.585,'06-appris':11.585,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fois5':1.2,'02-pourquoi':1.2,'03-fois50':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-5-50'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-fois5'), m2=M('02-pourquoi'), m3=M('03-fois50'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Théo')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqMU28P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU28P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneMU28P(c,T,mA('cinq'),'× 5 : × 10, puis la moitié',-30,130,68,CRAIE.jaune); if(T>=mA('moitié')) moitieMU28P(c,-30,185,560,64,entreE(T,mA('moitié'),mA('moitié')+.6),{parts:10});
      ligneMU28P(c,T,mA('cinquante'),'× 50 : × 100, puis la moitié',-30,345,68,CRAIE.jaune); if(T>=mA('moitié',2)) moitieMU28P(c,-30,400,560,64,entreE(T,mA('moitié',2),mA('moitié',2)+.6),{parts:2,coul:'#ffa94d'});
      fo([[mA('Trente-six'),'36'],[mA('fois',5),' × '],[mA('cinq',2),'5'],[mA('cent',2),' = 180',VERT]],528,590,94,{lueur:T>=mA('cent',2)?1:0}); if(T>=mA('Trente-six')){ couteauMU28P(c,0,590,1.15,-.5); couteauMU28P(c,1060,590,1.15,-.5); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      const pierres=(y0,dy,w)=>{ for(let k=0;k<50;k++) pierreMU28P(c,-62+(k%10)*59.5,y0+Math.floor(k/10)*dy,w); };
      if(!rep){ if(T>=n2('pierre')) pierreMU28P(c,30,90,210); et(n2('un'),['1 pierre :','1,4 kg'],355,90,50,BLEU,{maxW:290}); if(T>=n2('cinquante')) pierres(330,44,50); et(n2('cinquante'),'50 pierres',205,240,50,ORANGE);
        if(T>=n2('Combien')) fo([[n2('Combien'),`1,4 × 50 = ?`]],205,640,66,{coul:ROSE,lueur:1}); }
      else { const tc=p2('cent',2), ts=p2('soixante-dix'); pierreMU28P(c,-10,70,150); ecrire(c,'× 50',400,68,62); et(r2,'1,4 kg',185,70,50,BLEU);
        fo([[p2('Un'),'1,4'],[p2('fois'),' × '],[p2('cent'),'100'],[tc,' = 140',ORANGE]],205,190,64); if(T>=tc) moitieMU28P(c,-55,255,520,62,entreE(T,p2('moitié'),p2('moitié')+.6),{parts:2,coul:'#ffd43b'});
        if(T>=p2('moitié')+.4) ecrire(c,T>=ts?'70':'la moitié',75,288,42,'#17303f');
        fo([[p2('moitié'),'140 ÷ 2'],[ts,' = 70 kg',VERT]],205,405,64,{maxW:545,lueur:T>=ts&&T<p2('oublie')?1:0});
        et(p2('oublie'),'✗ B : la moitié oubliée',205,540,46,ROUGE,{maxW:580}); et(p2('multiplie'),'✗ C : × 5, pas × 50',205,640,46,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const lot=(y0,dx,dy,s)=>{ for(let k=0;k<48;k++) couteauMU28P(c,-52+(k%8)*dx,y0+Math.floor(k/8)*dy,s,-.75); };
      if(!rep){ if(T>=n1('quarante-huit')) lot(152,73.5,66,.6); et(n1('quarante-huit'),T>=n1('cinq')?`48 couteaux à 5${NBSP}€`:'48 couteaux',205,65,52,BLEU,{maxW:580}); fo([[n1('Combien'),`48 × 5 = ?`]],205,625,76,{coul:ROSE,lueur:1}); }
      else { const t4=p1('quatre'), t2=p1('deux'); couteauMU28P(c,0,68,1,-.12); ecrire(c,'× 48',385,68,62); et(r1,`5${NBSP}€`,215,68,50,BLEU);
        fo([[p1('Quarante-huit'),'48'],[p1('fois'),' × '],[p1('dix'),'10'],[t4,' = 480',ORANGE]],205,180,66); if(T>=t4) moitieMU28P(c,-55,250,520,66,entreE(T,p1('moitié'),p1('moitié')+.6),{coul:'#ffd43b'}); if(T>=p1('moitié')+.4) ecrire(c,T>=t2?'240':'la moitié',75,285,44,'#17303f');
        fo([[p1('moitié'),'480 ÷ 2'],[t2,` = 240${NBSP}€`,VERT]],205,405,64,{maxW:545,lueur:T>=t2&&T<p1('oublie')?1:0});
        et(p1('oublie'),'✗ A : la moitié oubliée',205,540,46,ROUGE,{maxW:580}); et(p1('ajoute')-.3,'✗ B : 48 + 5',205,640,46,ROUGE); }
    } else if(T>=l3){
      const tL=m3('lame'), tQ=m3('Quatorze'), tM=m3('mille'), t7=m3('sept'), tH=m3('moitié',2);
      if(T<tL-.15){ fo([[m3('cinquante'),'× 50',BLEU],[m3('cent'),' : '],[m3('cent'),'× 100',ORANGE],[m3('puis'),', puis '],[m3('moitié'),'la moitié',VERT]],528,240,84); if(T>=m3('cent')) moitieMU28P(c,128,400,800,130,entreE(T,m3('moitié'),m3('moitié')+.6),{coul:'#ffd43b'}); }
      else { lameMU28P(c,120,90,1.6,.04*Math.sin(T*2)); et(m3('cinquante',2),`1 lame : 50${NBSP}€`,125,200,54,BLEU,{maxW:400}); if(T>=tQ) for(let k=0;k<14;k++) lameMU28P(c,20+(k%2)*205,300+Math.floor(k/2)*60,.98); 
        fo([[tQ,'14 × 50']],760,85,84);
        fo([[m3('quatorze',2)+.35,'14'],[m3('fois',3),' × '],[m3('cent',2),'100'],[tM,` = 1${NBSP}400`,ORANGE]],760,245,80,{maxW:760}); if(T>=tM) moitieMU28P(c,460,330,600,80,entreE(T,tH,tH+.6),{coul:'#ffd43b'}); if(T>=tH+.4) ecrire(c,T>=t7?'700':'la moitié',610,373,50,'#17303f');
        fo([[tH,`1${NBSP}400 ÷ 2`],[t7,` = 700${NBSP}€`,VERT]],760,530,80,{maxW:760,lueur:T>=t7?1:0}); }
    } else if(T>=l2){
      const tc=m2('Cinq'), tm=m2('moitié'), td=m2('dix'); fo([[tc,'5'],[m2("c'est"),' = '],[td,'10'],[td,' ÷ 2',VERT]],528,110,120);
      moitieMU28P(c,8,235,1040,150,entreE(T,tc,tc+.9),{parts:10}); if(T>=tc) for(let k=0;k<5;k++) if(T>=tc+k*.14) ecrire(c,String(k+1),60+k*104,313,66,'#17303f'); if(T>=td) for(let k=5;k<10;k++) ecrire(c,String(k+1),60+k*104,313,66,'#5c7c99');
      fo([[m2('fois'),'× 5',BLEU],[m2('moitié',2),' : la moitié de '],[m2('fois',2),'× 10',ORANGE]],528,540,88,{lueur:T>=m2('dix',2)?1:0});
    } else if(T>=l1){
      const t36=m1('trente-six'), tA=m1('Astuce'), t3=m1('trois'), tH=m1('moitié',2), t8=m1('cent',2); couteauMU28P(c,110,80,1.9,.03*Math.sin(T*2)); et(m1('cinq'),`1 couteau : 5${NBSP}€`,125,195,54,BLEU,{maxW:400});
      if(T>=t36) for(let k=0;k<36;k++) if(T>=t36+k*.015) couteauMU28P(c,-48+(k%6)*66,300+Math.floor(k/6)*70,.6,-.8);
      fo([[m1('trente-six',2),'36'],[m1('fois'),' × '],[m1('cinq',2),'5']],750,80,84);
      fo([[m1('fois',2),'× 10',ORANGE],[m1('puis'),', puis '],[m1('moitié'),'la moitié',VERT]],750,215,62,{lueur:T>=tA&&T<m1('Trente-six',3)?1:0,maxW:760});
      fo([[m1('Trente-six',3),'36'],[m1('fois',3),' × '],[m1('dix',2),'10'],[t3,' = 360',ORANGE]],750,345,78); if(T>=t3) moitieMU28P(c,450,425,600,76,entreE(T,tH,tH+.6),{coul:'#ffd43b'}); if(T>=tH+.4) ecrire(c,T>=t8?'180':'la moitié',600,465,48,'#17303f');
      fo([[tH,'360 ÷ 2'],[t8,` = 180${NBSP}€`,VERT]],750,605,80,{maxW:760,lueur:T>=t8?1:0});
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#f3d9b1'; c.fillRect(-120,120,330,480); c.fillStyle='#c0623a'; c.fillRect(-120,96,345,30); for(const [x,y] of [[-70,190],[70,190],[-70,370],[70,370]]){ c.fillStyle='#7fb2d9'; c.strokeStyle='#fff'; c.lineWidth=6; c.fillRect(x,y,80,110); c.strokeRect(x,y,80,110); } c.fillStyle='#adb5bd'; c.fillRect(-120,590,1300,130); c.fillStyle='#ced4da'; c.fillRect(-120,590,1300,12);
      /* la camionnette-atelier, ouverte sur le côté */
      c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(250,600); c.lineTo(250,190); c.quadraticCurveTo(250,160,280,160); c.lineTo(960,160); c.quadraticCurveTo(1000,160,1030,220); c.lineTo(1085,375); c.lineTo(1140,400); c.lineTo(1140,600); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(253,540,884,26); c.fillStyle='#a5d8ff'; c.lineWidth=5; c.beginPath(); c.moveTo(965,215); c.lineTo(995,215); c.lineTo(1050,375); c.lineTo(965,375); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4a3a2c'; c.beginPath(); c.roundRect(300,215,620,325,10); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.fillRect(303,300,614,14); for(let k=0;k<5;k++) couteauMU28P(c,370+k*62,260,.62,Math.PI/2);
      c.fillStyle='#e9ecef'; c.lineWidth=5; c.beginPath(); c.moveTo(300,215); c.lineTo(920,215); c.lineTo(950,135); c.lineTo(270,135); c.closePath(); c.fill(); c.stroke(); for(const x of [390,1040]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x,605,56,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,605,25,0,7); c.fill(); }
      meuleMU28P(c,770,470,78,T,690); const b=Math.sin(T*3)*5; persoMU28P(c,560,700,1.02,{peau:'#e0ac69',cheveux:'#495057',haut:'#4dabf7',tablier:'#7a4a24',bas:'#343a40',lunettes:1,mains:[[58,-238+b],[118,-262+b]]}); couteauMU28P(c,690,434+b,.95,-.06); etincellesMU28P(c,745,405,T);
      et(m0('Théo'),'Théo',60,62,60,BLEU); et(m0('affûteur'),'affûteur',330,62,56,VERT); et(m0('cuisiniers'),'cuisiniers',620,62,46,ORANGE); et(m0('bouchers'),'bouchers',900,62,46,ORANGE); et(m0('couteaux'),'couteaux',395,176,44,GRIS); et(m0('meule'),'la meule',1000,480,50,ROSE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE(`48 couteaux`,[n1('quarante-huit'),n1('couteaux')]),phraseE(`à 5${NBSP}€ l'un.`,[n1('à'),n1('cinq'),n1("l'un")])]; qa.jusque('Combien'); phr1.push(qa(`Combien d'euros${NBSP}?`));
  const phr2=[phraseE(`1 pierre : 1,4${NBSP}kg.`,[n2('Une'),n2('pierre'),n2('pierre'),n2('un')]),phraseE('50 pierres.',[n2('cinquante'),n2('cinquante')])]; qb.jusque('Combien'); phr2.push(qb(`Combien de kilos${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','C',phr1,['480','53','240'],[phraseE('480 ÷ 2 = 240 €',[p1('moitié'),p1('moitié'),p1('moitié'),p1('deux'),p1('deux'),p1('euros')])]),
    question('05-question','05b-reponse','A',phr2,['70','140','7'],[phraseE('140 ÷ 2 = 70 kg',[p2('moitié'),p2('moitié'),p2('moitié'),p2('soixante-dix'),p2('soixante-dix'),p2('kilos')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-pourquoi')-.3,'× 5&nbsp;:<br>× 10, puis<br>la moitié&nbsp;!');
  return { clips,FIN,titre:"Les couteaux de l'affûteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
