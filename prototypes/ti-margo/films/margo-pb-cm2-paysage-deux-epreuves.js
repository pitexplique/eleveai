/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — PAYSAGE 57 : « Le tour du magicien », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-deux-epreuves-paysage.json.
   Une pièce puis une carte au hasard (3 dos pareils) : arbre à 2 × 3 = 6 issues ; Pile puis rouge : 1 chance sur 6. Jamais de fraction.
   Q1 : deux lancers, Pile Pile : A 1 sur 4, B 1 sur 2, C 1 sur 3 → A. Q2 : deux paquets 1 à 4, somme 5 : A 1 sur 16, B 4 sur 8, C 4 sur 16 → C (tableau 4 × 4).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe PB57P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB57P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB57P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function lignePB57P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoPB57P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une PIÈCE, (x, y) = le centre ; f = 'Pile', 'Face' ou '?' ; e = son épaisseur apparente quand elle tourne (−1 à 1) */
function piecePB57P(c,x,y,r,f,e=1,lueur=0){ c.save(); c.translate(x,y); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(0,0,r*1.25,0,7); c.fill(); } c.scale(Math.max(.12,Math.abs(e)),1); c.fillStyle=f==='Face'?'#dee2e6':'#ffd43b'; c.strokeStyle=f==='Face'?'#495057':'#a86a00'; c.lineWidth=r*.1; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.lineWidth=r*.04; c.beginPath(); c.arc(0,0,r*.84,0,7); c.stroke(); if(Math.abs(e)>.5) ecrire(c,f,0,r*.05,f==='?'?r*1.1:r*.66,'#212529'); c.restore(); }
/* Une CARTE, (x, y) = le centre, h = 1,4 w ; face = null : le dos (tous pareils) ; sinon [couleur] ou un nombre */
function cartePB57P(c,x,y,w,face=null,{lueur=0,a=0}={}){ const h=w*1.4; c.save(); c.translate(x,y); c.rotate(a); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.7*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h/2-10,w+20,h+20,w*.18); c.fill(); } c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(2.5,w*.035); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.12); c.fill(); c.stroke();
  if(face===null){ c.fillStyle='#5f3dc4'; c.beginPath(); c.roundRect(-w*.41,-h*.43,w*.82,h*.86,w*.08); c.fill(); c.save(); c.clip(); c.strokeStyle='#b197fc'; c.lineWidth=w*.035; c.beginPath(); for(let k=-8;k<9;k++){ c.moveTo(k*w*.18-h/2,-h/2); c.lineTo(k*w*.18+h/2,h/2); c.moveTo(k*w*.18+h/2,-h/2); c.lineTo(k*w*.18-h/2,h/2); } c.stroke(); c.restore(); }
  else if(Array.isArray(face)){ c.fillStyle=face[0]; c.beginPath(); c.roundRect(-w*.36,-h*.38,w*.72,h*.76,w*.08); c.fill(); } else ecrire(c,face,0,h*.03,w*.74,'#17303f'); c.restore(); }
/* Un arc de l'arbre, qui se trace de 0 à 1 */
function branchePB57P(c,x0,y0,x1,y1,u,coul='#f8f9fa',lw=6){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* L'ARBRE pièce puis carte : 2 × 3 chemins réguliers. I = les instants { tronc, P, bP, F, bF } ; o.issues = l'instant où les issues s'écrivent ; o.clair = le chemin éclairé */
const COPB57P=[['rouge','#e03131'],['bleue','#1c7ed6'],['verte','#2f9e44']];
function arbrePB57P(c,T,I,{issues=null,clair=-1,tous=0}={}){ const Y=k=>58+k*93+(k>2?14:0), X=[-50,160,400], yP=Y(1), yF=Y(4), y0=(yP+yF)/2, J='#ffd43b';
  for(const [k,y,ti,tb,n] of [[0,yP,I.P,I.bP,'Pile'],[1,yF,I.F,I.bF,'Face']]){ const cl=clair>=0&&Math.floor(clair/3)===k; branchePB57P(c,X[0]+48,y0,X[1]-52,y,entreE(T,ti-.3,ti+.1),cl?J:'#f8f9fa',cl?13:6); for(let j=0;j<3;j++){ const i=3*k+j, on=i===clair||tous; branchePB57P(c,X[1]+50,y,X[2]-38,Y(i),entreE(T,tb+j*.2,tb+j*.2+.35),on?J:'#f8f9fa',on?11:6); if(T>=tb+j*.2+.3) cartePB57P(c,X[2],Y(i),56,[COPB57P[j][1]],{lueur:on?1:0}); if(issues!==null&&T>=issues+i*.12){ ecrire(c,n+', '+COPB57P[j][0],X[2]+60,Y(i)+2,50,on?J:'#f8f9fa','left'); } } if(T>=ti) piecePB57P(c,X[1],y,48,n,1,cl?1:0); }
  if(T>=I.tronc) piecePB57P(c,X[0],y0,44,'?'); }

FILMS['deux-epreuves']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.2,'01-arbre':15.14,'02-compter':9.74,'03-chance':7.325,'04-question':17.77,'04b-reponse':14.125,'05-question':23.76,'05b-reponse':20.215,'06-appris':12.535,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-arbre':1.2,'02-compter':1.2,'03-chance':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['deux-epreuves'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:47px!important;white-space:nowrap;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-arbre'), m2=M('02-compter'), m3=M('03-chance'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Tiago')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqPB57P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB57P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      lignePB57P(c,T,mA('arbre'),'1. un arbre, ou un tableau',-60,85,62,CRAIE.jaune); lignePB57P(c,T,mA('compte'),'2. je compte toutes les issues',-60,215,62,CRAIE.jaune); lignePB57P(c,T,mA('compte',2),'3. je compte celles que je cherche',-60,345,62,CRAIE.jaune);
      if(T>=mA('exemple')){ ['Pile Pile','Pile Face','Face Pile','Face Face'].forEach((t,k)=>et(mA('exemple')+k*.15,t,45+k*277,480,44,k?GRIS:VERT,{lueur:k?0:1})); et(mA('une'),'Pile Pile : 1 chance sur 4',530,628,66,VERT); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('paquets')-.2) for(let p=0;p<2;p++) for(let k=0;k<4;k++){ const m=['un','deux','trois','quatre'][k], t=m==='deux'?n2('deux',2):n2(m); cartePB57P(c,-60+p*304+k*73,82,64,T>=t?String(k+1):null); } et(n2('paquets'),'paquet 1',49,174,38,BLEU); et(n2('paquets')+.2,'paquet 2',353,174,38,ORANGE);
        if(T>=n2('tire')){ cartePB57P(c,49,295,92); cartePB57P(c,353,295,92); } if(T>=n2('ajoute')) ecrire(c,'+',201,295,96,'#f8f9fa'); et(n2('hasard'),'une carte au hasard dans chacun',206,418,34,GRIS,{maxW:560}); et(n2('cinq'),`somme 5${NBSP}?`,206,530,66,ROSE,{lueur:1}); et(n2('Quelle'),`quelle chance${NBSP}?`,206,655,52,ROSE); }
      else { const tt=p2('tableau'), tc=p2('cases'), t5=p2('Cinq'), tn=p2('Quatre',6), LA=lettre('05b-reponse','A'), m=64, x0=-76, y0=14; if(T>=tt){ for(let i=0;i<5;i++) for(let j=0;j<5;j++){ const x=x0+j*m, y=y0+i*m, te=i===0||j===0, v=i+j, vu=te||T>=p2('quatre')+((i-1)*4+j-1)*.09, on=!te&&v===5&&T>=t5; c.fillStyle=te?(i===0&&j===0?'#495057':'#d0ebff'):on?'#ffd43b':'#fff9db'; c.strokeStyle='#495057'; c.lineWidth=3; c.fillRect(x,y,m,m); c.strokeRect(x,y,m,m); if(i===0&&j===0) ecrire(c,'+',x+m/2,y+m/2+2,44,'#fff'); else if(vu) ecrire(c,te?String(i||j):String(v),x+m/2,y+m/2+3,on?46:38,te?'#1864ab':on?'#c2255c':'#212529'); } }
        [[p2('un',2),'1 + 4'],[p2('deux'),'2 + 3'],[p2('trois',2),'3 + 2'],[p2('quatre',5),'4 + 1']].forEach(([t,s],k)=>et(t,s,390,46+k*80,44,ROSE)); fo([[p2('quatre'),'4 × 4'],[p2('seize'),' = 16 cases',BLEU]],206,384,48); et(tn,'4 chances sur 16',206,492,54,VERT,{lueur:T<LA?1:0}); et(LA-.2,'✗ A : une seule case',206,594,44,ROUGE); et(lettre('05b-reponse','B')-.2,'✗ B : 4 + 4, pas 4 × 4',206,676,44,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const e=T<n1('fois')+.6&&T>=n1('lance')?Math.cos(T*9):1; if(T>=n1('pièce')) piecePB57P(c,60,125,88,'?',e); if(T>=n1('deux')) piecePB57P(c,350,125,88,'?',e); et(n1('pièce'),'lancer 1',60,268,46,GRIS); et(n1('deux'),'lancer 2',350,268,46,GRIS); et(n1('Pile'),'Pile, puis Pile',206,415,66,BLEU); et(n1('Quelle'),`quelle chance${NBSP}?`,206,575,60,ROSE,{lueur:1}); }
      else { const tp=[p1('Pile'),p1('Pile',3),p1('Face',2),p1('Face',3)], t4=p1('quatre'), t1=p1('une'), LB=lettre('04b-reponse','B'), J='#ffd43b', Y=k=>46+k*86, yP=Y(.5), yF=Y(2.5), y0=Y(1.5), on=T>=t1; piecePB57P(c,-58,y0,36,'?'); for(const [k,y,n] of [[0,yP,'Pile'],[1,yF,'Face']]){ const ti=tp[2*k]; branchePB57P(c,-18,y0,52,y,entreE(T,ti-.3,ti),on&&!k?J:'#f8f9fa',on&&!k?11:6); if(T>=ti) piecePB57P(c,93,y,39,n); for(let j=0;j<2;j++){ const i=2*k+j, t=tp[i]; branchePB57P(c,134,y,196,Y(i),entreE(T,t,t+.3),on&&!i?J:'#f8f9fa',on&&!i?11:6); if(T>=t+.2){ piecePB57P(c,236,Y(i),36,j?'Face':'Pile',1,on&&!i?1:0); ecrire(c,n+' '+(j?'Face':'Pile'),294,Y(i)+2,42,on&&!i?J:'#f8f9fa','left'); } } }
        et(t4,'4 issues',206,398,48,BLEU); et(t1,'1 chance sur 4',206,500,56,VERT,{lueur:T<LB?1:0}); et(LB-.2,'✗ B : un seul lancer',206,602,42,ROUGE); et(lettre('04b-reponse','C')-.2,'✗ C : Pile Face = Face Pile',206,680,38,ROUGE,{maxW:560}); }
    } else if(T>=l3){
      arbrePB57P(c,T,{tronc:0,P:0,bP:0,F:0,bF:0},{issues:0,clair:T>=m3('rouge')?0:-1}); et(m3('Pile'),T>=m3('rouge')?'Pile, puis rouge':'Pile, puis…',970,300,50,ROSE,{maxW:355}); et(m3('seul'),T>=m3('six')?'1 chemin sur 6':'1 seul chemin',970,425,50,BLEU,{maxW:355}); fo([[m3('une'),'1 chance'],[m3('sur',2),' sur '],[m3('six',2),'6']],530,645,70,{coul:VERT,lueur:1});
    } else if(T>=l2){
      arbrePB57P(c,T,{tronc:0,P:0,bP:0,F:0,bF:0},{issues:m2('issue'),clair:T>=m2('chemin')&&T<m2('issue')?Math.min(5,Math.floor((T-m2('chemin'))*4.6)):-1,tous:T>=m2('toutes')}); et(m2('issue'),['une issue,','un résultat','possible'],985,300,46,GRIS,{maxW:330}); fo([[m2('Deux'),'2'],[m2('fois'),' × '],[m2('trois'),'3'],[m2('six'),' = 6 issues',VERT]],300,652,70); et(m2('même'),'même chance',890,652,56,ROSE,{lueur:1});
    } else if(T>=l1){
      const td=m1('dessine'); if(T<td){ const tl=m1('lance'), e=T>=tl&&T<m1('Pile')?Math.cos(T*11):1; if(T>=m1('pièce')-.3) piecePB57P(c,150,235,120,T>=m1('Face')?'?':T>=m1('Pile')?'Pile':'?',e); et(m1('pièce'),'1. une pièce',150,445,60,BLEU); fo([[m1('Pile'),'Pile'],[m1('ou'),' ou '],[m1('Face'),'Face']],150,570,60); if(T>=m1('tire')) for(let k=0;k<3;k++) cartePB57P(c,620+k*200,235,160); et(m1('carte'),T>=m1('hasard')?'2. une carte au hasard':'2. une carte',800,445,60,ORANGE); [['rouge',ROUGE],['bleue',BLEU],['verte',VERT]].forEach(([n,k],i)=>et(m1(n),n,580+i*216,570,50,k)); }
      else { arbrePB57P(c,T,{tronc:td,P:m1('Pile',2),bP:m1('trois'),F:m1('Face',2),bF:m1('trois',2)}); et(m1('arbre'),'un arbre',890,120,62,VERT); et(m1('branches'),['Pile :','3 branches'],890,290,54,BLEU,{maxW:430}); et(m1('branches',2),['Face :','3 branches'],890,480,54,ORANGE,{maxW:430}); }
    } else { /* l'accroche */
      c.fillStyle='#4a1a2c'; c.fillRect(-120,0,1300,720); c.fillStyle='#8a5a2b'; c.fillRect(-120,600,1300,120); c.fillStyle='#a9733a'; c.fillRect(-120,596,1300,16); const g=c.createRadialGradient(470,400,60,470,400,430); g.addColorStop(0,'rgba(255,243,191,.55)'); g.addColorStop(1,'rgba(255,243,191,0)'); c.fillStyle=g; c.fillRect(-120,0,1300,720);
      for(const [x,w] of [[-120,170],[1000,180]]) for(let k=0;k<4;k++){ c.fillStyle=k%2?'#c92a2a':'#a51d1d'; c.fillRect(x+k*w/4,0,w/4+1,640); } c.fillStyle='#c92a2a'; c.strokeStyle='#7f1616'; c.lineWidth=4; for(let k=0;k<7;k++){ c.beginPath(); c.arc(-27+k*186,0,94,0,Math.PI); c.fill(); c.stroke(); }
      const u=T-m0('mains'), b=Math.sin(T*2.4), P0=[445,700], S0=1.06, M0=[-118,-250+b*6], M1=[120,-262-b*6]; c.fillStyle='#5f3dc4'; c.strokeStyle='#2b1a66'; c.lineWidth=4; c.beginPath(); c.moveTo(P0[0]-58,P0[1]-395); c.quadraticCurveTo(P0[0]-150,P0[1]-190,P0[0]-128,P0[1]-28); c.lineTo(P0[0]+128,P0[1]-28); c.quadraticCurveTo(P0[0]+150,P0[1]-190,P0[0]+58,P0[1]-395); c.closePath(); c.fill(); c.stroke();
      persoPB57P(c,...P0,S0,{peau:'#a9714b',cheveux:'#1b1209',haut:'#212529',bas:'#212529',chauss:'#000',gants:'#f8f9fa',mains:[M0,M1]}); c.save(); c.translate(...P0); c.scale(S0,S0); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-20,-384); c.lineTo(20,-384); c.lineTo(0,-290); c.closePath(); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(0,-376); c.lineTo(-24,-390); c.lineTo(-24,-362); c.closePath(); c.moveTo(0,-376); c.lineTo(24,-390); c.lineTo(24,-362); c.closePath(); c.fill(); c.fillStyle='#16181b'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-580,84,98,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-480,70,11,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-41,-506,82,15); c.restore();
      { const v=1-entreE(T,m0('vite')-.2,m0('vite')+.3), x=P0[0]+M1[0]*S0, y=P0[1]+M1[1]*S0; if(v>0){ c.fillStyle='#ff922b'; c.strokeStyle='#a33c00'; c.lineWidth=3; c.beginPath(); c.arc(x,y-36,21*v,0,7); c.fill(); c.stroke(); } else if(T<m0('vite')+1.6){ c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(x+26*Math.cos(a),y-36+26*Math.sin(a)); c.lineTo(x+44*Math.cos(a),y-36+44*Math.sin(a)); c.stroke(); } } }
      et(m0('Tiago'),'Tiago',150,180,60,BLEU); et(m0('magicien'),'magicien',145,295,58,VERT); et(m0('mains'),'ses mains vont vite',800,180,52,ORANGE); et(m0('hasard'),['ici : que','du hasard !'],800,480,60,ROSE,{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const phr1=[phraseE('Une pièce, 2 lancers.',[n1('une'),n1('pièce'),n1('deux'),n1('fois')])]; qa.jusque('Quelle'); phr1.push(qa('Quelle chance a-t-il'),qa("d'obtenir deux fois"),qa(`Pile${NBSP}?`));
  const phr2=[phraseE('1 carte dans chaque',[n2('une'),n2('carte'),n2('dans'),n2('chaque')]),phraseE('paquet, puis il ajoute.',[n2('paquet'),n2('et',2),n2('il'),n2('ajoute')])]; qb.jusque('Quelle'); phr2.push(qb('Quelle chance'),qb(`d'obtenir cinq${NBSP}?`));
  const questions=[
    question('04-question','04b-reponse','A',phr1,['1 chance sur 4','1 chance sur 2','1 chance sur 3'],[phraseE('4 issues, 1 seule bonne',[p1('quatre'),p1('issues'),p1('une'),p1('seule'),p1('seule')+.2])]),
    question('05-question','05b-reponse','C',phr2,['1 chance sur 16','4 chances sur 8','4 chances sur 16'],[phraseE('16 cases, 4 fois le 5',[p2('seize'),p2('cases'),p2('quatre',3),p2('fois',2),p2('fois',2)+.1,p2('fois',2)+.2])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter')-.3,'Pile, puis la<br>carte rouge&nbsp;:<br>quelle chance&nbsp;?');
  return { clips,FIN,titre:"Le tour du magicien",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
