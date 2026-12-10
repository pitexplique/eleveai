/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 20 : « Les clous de la tapissière » (micro ce2_multiplication_defi), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-defi-paysage.json.
   Sarah, tapissière : un fauteuil = 4 côtés de 15 clous → 4 × 15 = 60 ; six fauteuils → 6 × 60 = 360. Un défi en deux étapes.
   Q1 : 3 boîtes de 100 clous, 4 fauteuils de 60 clous ; combien en reste-t-il ? A 240, B 60, C 540 → B (300 − 240 = 60 ; 240 = les clous utilisés, barré).
   Q2 : chaise 32 clous, tabouret 18 clous ; 3 chaises et 2 tabourets. A 132, B 50, C 96 → A (96 + 36 = 132).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md20P).
   ============================================================ */

/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd20PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }
/* Un trait rouge HORIZONTAL qui barre un seul nombre : (x, y) son centre, w sa largeur, u (0 → 1) */
function barreMd20PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }
/* Un clou doré vu de face */
function clouMd20PE(c,x,y,r){ c.fillStyle='#f59f00'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.45,0,7); c.fill(); }
/* Un FAUTEUIL vu de face : (x, y) = le centre du dossier, w = largeur du dossier.
   clous (0 → 1) : la part des clous posés sur le tour du dossier (4 côtés de nCote clous) ; cotes : lueur par côté [haut, droite, bas, gauche] */
function fauteuilMd20PE(c,x,y,w,{z=1,clous=0,nCote=15,lueur=0,tissu='#c2255c'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  const h=w*.86;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.85,-h*.68,w*1.7,h*1.75,30); c.fill(); }
  /* pieds */
  c.fillStyle='#5c3a1a'; for(const sx of [-1,1]){ c.beginPath(); c.roundRect(sx*w*.62-w*.05,h*.78,w*.1,h*.24,6); c.fill(); }
  /* assise */
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-w*.72,h*.5,w*1.44,h*.32,14); c.fill();
  c.fillStyle=tissu; c.beginPath(); c.roundRect(-w*.6,h*.4,w*1.2,h*.26,16); c.fill();
  /* accoudoirs */
  for(const sx of [-1,1]){ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(sx*w*.62-w*.13,-h*.05,w*.26,h*.86,16); c.fill();
    c.fillStyle=tissu; c.beginPath(); c.roundRect(sx*w*.62-w*.1,-h*.02,w*.2,h*.2,12); c.fill(); }
  /* dossier : cadre en bois, tissu tendu */
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-w/2-w*.05,-h/2-w*.05,w*1.1,h+w*.1,22); c.fill();
  c.fillStyle=tissu; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,16); c.fill();
  c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=3; for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(-w/2+w*i/4,-h/2+8); c.lineTo(-w/2+w*i/4,h/2-8); c.stroke(); }
  /* les clous : haut (gauche → droite), droite (haut → bas), bas (droite → gauche), gauche (bas → haut) */
  const n=Math.round(4*nCote*Math.min(1,clous)), m=w*.035, r=Math.max(3,w*.022);
  for(let i=0;i<n;i++){ const s=Math.floor(i/nCote), j=i%nCote, u=(j+.5)/nCote; let px,py;
    if(s===0){ px=-w/2+m+(w-2*m)*u; py=-h/2+m; } else if(s===1){ px=w/2-m; py=-h/2+m+(h-2*m)*u; }
    else if(s===2){ px=w/2-m-(w-2*m)*u; py=h/2-m; } else { px=-w/2+m; py=h/2-m-(h-2*m)*u; }
    clouMd20PE(c,px,py,r); }
  c.restore(); }
/* Une chaise vue de face (dossier droit) : (x, yBas), h ; un tabouret : 3 pieds, assise ronde */
function chaiseMd20PE(c,x,yBas,h,{z=1,tissu='#1c7ed6'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.5;
  c.fillStyle='#8a5a2b'; for(const sx of [-1,1]) c.fillRect(sx*w*.42-w*.06,-h,w*.12,h);
  c.fillStyle=tissu; c.beginPath(); c.roundRect(-w*.4,-h*.98,w*.8,h*.42,10); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-w*.58,-h*.5,w*1.16,h*.1,6); c.fill();
  c.fillStyle=tissu; c.beginPath(); c.roundRect(-w*.54,-h*.56,w*1.08,h*.09,8); c.fill();
  for(const sx of [-1,1]) { c.fillStyle='#5c3a1a'; c.fillRect(sx*w*.48-w*.05,-h*.42,w*.1,h*.42); }
  c.restore(); }
function tabouretMd20PE(c,x,yBas,h,{z=1,tissu='#2b8a3e'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k); const w=h*.8;
  c.strokeStyle='#5c3a1a'; c.lineWidth=Math.max(5,h*.07); c.lineCap='round';
  c.beginPath(); c.moveTo(-w*.18,-h*.78); c.lineTo(-w*.42,0); c.moveTo(w*.18,-h*.78); c.lineTo(w*.42,0); c.moveTo(0,-h*.78); c.lineTo(0,-h*.05); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,-h*.8,w*.5,h*.1,0,0,7); c.fill();
  c.fillStyle=tissu; c.beginPath(); c.ellipse(0,-h*.88,w*.46,h*.12,0,0,7); c.fill();
  c.restore(); }
/* Une boîte de clous : (x, y) le centre, w ; txt écrit dessus */
function boiteMd20PE(c,x,y,w,txt,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); const h=w*.72;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.62,-h*.66,w*1.24,h*1.32,18); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,12); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(-w/2,-h/2,w,h*.16);
  for(let i=0;i<5;i++) clouMd20PE(c,-w*.36+i*w*.18,-h/2-w*.04,w*.05);
  ecrire(c,txt,0,h*.1,w*.34,'#212529'); c.restore(); }
/* SARAH, la tapissière : tablier, chignon ; un petit marteau à la main droite ; frappe (−1 → 1) */
function sarahMd20PE(c,x,yBas,s=1,{frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-40,44,40,8); c.roundRect(2,-40,44,40,8); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  /* le tablier, avec sa poche à clous */
  c.fillStyle='#5f3dc4'; c.beginPath(); c.roundRect(-44,-390,88,260,14); c.fill(); c.fillStyle='#4527a0'; c.beginPath(); c.roundRect(-30,-260,60,44,8); c.fill();
  for(let i=0;i<3;i++) clouMd20PE(c,-14+i*14,-262,5);
  /* le marteau, main droite (côté gauche de l'image) */
  const a=frappe*.25; c.save(); c.translate(-86,-330); c.rotate(-.5+a);
  c.strokeStyle='#8a5a2b'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(0,10); c.lineTo(0,-110); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-30,-132,60,26,6); c.fill(); c.restore();
  c.strokeStyle='#fab005'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-84,-330); c.moveTo(40,-400); c.lineTo(60,-280); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-326,15,0,7); c.arc(62,-272,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#3b1f0e'; c.beginPath(); c.arc(0,-504,44,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-552,22,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'atelier : mur, établi au fond, rouleaux de tissu, plancher */
function atelierMd20PE(c){ c.fillStyle='#f3e3c3'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#c08a55'; c.fillRect(-120,560,1300,220); c.strokeStyle='rgba(92,58,26,.35)'; c.lineWidth=3; for(const y of [610,660,710]){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); }
  for(const [x,coul] of [[40,'#e64980'],[100,'#4dabf7'],[160,'#69db7c']]){ c.fillStyle=coul; c.beginPath(); c.roundRect(x-26,250,52,310,22); c.fill(); c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(x-26,250,12,310); } }

FILMS['fois-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.92,'01-un-fauteuil':6.55,'02-tous':5.8,'03-etapes':5.475,'04-question':19.98,'04b-reponse':15.59,
    '05-question':20.08,'05b-reponse':12.185,'06-appris':9.495,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-un-fauteuil':1.0,'02-tous':1.0,'03-etapes':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,un,to,et,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tSarah0=m0('Sarah'), tTap0=m0('tapissière'), tFaut0=m0('fauteuils'), tClous0=m0('clous'), tDores0=m0('dorés');
  const m1=(w,k=1)=>mot('01-un-fauteuil',w,k), tUn1=m1('Un'), tQuatre1=m1('quatre'), tCotes1=m1('côtés'), tQuinze1=m1('quinze'), tQuatre1b=m1('Quatre',2), tFois1=m1('fois'), tQuinze1b=m1('quinze',2), t60_1=m1('soixante');
  const m2=(w,k=1)=>mot('02-tous',w,k), tSix2=m2('six'), tSix2b=m2('six',2), tFois2=m2('fois'), t60_2=m2('soixante'), t360=m2('trois');
  const m3=(w,k=1)=>mot('03-etapes',w,k), tDefi3=m3('défi'), tSeul3=m3('seul'), tTous3=m3('tous');
  const mq1=(w,k=1)=>mot('04-question',w,k), tTroisQ=mq1('trois'), tBoitesQ=mq1('boîtes'), tCentQ=mq1('cent'), tQuatreQ=mq1('quatre'), tFautQ=mq1('fauteuils'), t60Q=mq1('soixante'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tT1=mr1('Trois'), tF1=mr1('fois'), tC1=mr1('cent'), t300=mr1('trois',2),
    tQ1=mr1('Quatre'), tF1b=mr1('fois',2), tS1=mr1('soixante'), t240=mr1('deux'), tT1c=mr1('Trois',3), tMoins1=mr1('moins'), t240b=mr1('deux',2), t60r=mr1('soixante',2),
    t240c=mr1('Deux',3), tUtil=mr1('utilisés');
  const mq2=(w,k=1)=>mot('05-question',w,k), tChaiseQ=mq2('chaise'), t32Q=mq2('trente-deux'), tTabQ=mq2('tabouret'), t18Q=mq2('dix-huit'), tTroisQ2=mq2('trois'), tChaisesQ=mq2('chaises'), tDeuxQ2=mq2('deux'), tTabsQ=mq2('tabourets'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tT2=mr2('Trois'), tF2=mr2('fois'), t32=mr2('trente-deux'), t96=mr2('quatre-vingt-seize'),
    tD2=mr2('Deux'), tF2b=mr2('fois',2), t18=mr2('dix-huit'), t36=mr2('trente-six'), t96b=mr2('Quatre-vingt-seize',2), tPlus2=mr2('plus'), t36b=mr2('trente-six',2), t132=mr2('cent');
  const mA=(w,k=1)=>mot('06-appris',w,k), tDecoupeA=mA('découpe'), tMultA=mA('multiplication'), tRelisA=mA('relis');
  const finTitre=tSarah0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', OR='#f59f00';

  /* 01 : un fauteuil, 4 côtés de 15 clous ; 4 × 15 = 60 */
  function unFauteuil(c,T){
    fauteuilMd20PE(c,300,300,300,{z:zoom(T,tUn1,.4),clous:entreE(T,tQuatre1,tQuinze1+.6)});
    if(T>=tQuinze1){ const z=zoom(T,tQuinze1,.45);
      etiquetteME(c,'15',300,95,50,{z,coul:OR}); etiquetteME(c,'15',530,300,50,{z,coul:OR});
      etiquetteME(c,'15',70,300,50,{z,coul:OR}); }
    if(T>=tCotes1&&T<tQuatre1b) etiquetteME(c,'4 côtés',800,200,62,{z:zoom(T,tCotes1,.45),coul:ORANGE});
    formuleMd20PE(c,T,800,400,['4','×','15','=','60'],[tQuatre1b,tFois1,tQuinze1b,t60_1,t60_1],80,[CRAIE.blanc,CRAIE.jaune,OR,CRAIE.blanc,CRAIE.ok]);
    if(T>=t60_1+.3) etiquetteME(c,'60 clous',800,540,58,{z:zoom(T,t60_1+.3,.45),coul:VERT,lueur:1});
  }
  /* 02 : six fauteuils ; 6 × 60 = 360 */
  function tous(c,T){
    for(let i=0;i<6;i++){ const t=tSix2+i*.12, x=110+i*167; if(T<t) continue;
      fauteuilMd20PE(c,x,230,112,{z:zoom(T,t,.4),clous:1,nCote:8,tissu:['#c2255c','#1c7ed6','#2b8a3e','#e8590c','#7048e8','#0c8599'][i]});
      if(T>=tFois2) ecrire(c,'60',x,375,52,OR); }
    formuleMd20PE(c,T,528,560,['6','×','60','=','360'],[tSix2b,tFois2,t60_2,t360,t360],100,[CRAIE.blanc,CRAIE.jaune,OR,CRAIE.blanc,CRAIE.ok]);
  }
  /* 03 : un défi en deux étapes */
  function etapes(c,T){
    if(T>=tDefi3) etiquetteME(c,'un défi en 2 étapes',528,90,66,{z:zoom(T,tDefi3,.45),coul:ORANGE});
    if(T>=tSeul3){ const z=zoom(T,tSeul3,.4); c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(60,190,936,200,26); c.fill();
      ecrire(c,'1.',140,290,84*Math.min(1.05,z),CRAIE.jaune); fauteuilMd20PE(c,300,270,120,{z,clous:1,nCote:8}); ecrire(c,'un fauteuil',650,290,74*Math.min(1.05,z),CRAIE.blanc); }
    if(T>=tTous3){ const z=zoom(T,tTous3,.4); c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(60,420,936,200,26); c.fill();
      ecrire(c,'2.',140,520,84*Math.min(1.05,z),CRAIE.jaune); ecrire(c,'tous les fauteuils',600,520,74*Math.min(1.05,z),CRAIE.blanc); }
  }

  /* Q1 : 3 boîtes de 100 clous, 4 fauteuils de 60 clous ; combien en reste-t-il ? 300 − 240 = 60 */
  function question1(c,T){ const enR=T>=r1;
    if(!enR){
      [100,250,400].forEach((x,i)=>{ const t=tTroisQ+i*.12; if(T>=t) boiteMd20PE(c,x,160,135,'100',{z:zoom(T,t,.4)}); });
      [85,200,315,430].forEach((x,i)=>{ const t=tQuatreQ+i*.12; if(T<t) return; fauteuilMd20PE(c,x,400,82,{z:zoom(T,t,.4),clous:1,nCote:6});
        if(T>=t60Q) ecrire(c,'60',x,520,50,OR); });
      if(T>=tCombienQ) etiquetteME(c,`il en reste combien${NBSP}?`,256,640,46,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    formuleMd20PE(c,T,256,120,['3','×','100','=','300'],[tT1,tF1,tC1,t300,t300],66,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
    formuleMd20PE(c,T,256,250,['4','×','60','=','240'],[tQ1,tF1b,tS1,t240,t240],66,[CRAIE.blanc,CRAIE.jaune,OR,CRAIE.blanc,CRAIE.blanc]);
    formuleMd20PE(c,T,256,380,['300','−','240','=','60'],[tT1c,tMoins1,t240b,t60r,t60r],66,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=t60r+.3) etiquetteME(c,'il reste 60 clous',256,490,48,{z:zoom(T,t60r+.3,.45),coul:VERT,lueur:1});
    if(T>=t240c){ const X=formuleMd20PE(c,T,110,620,['240'],[t240c],66,[CRAIE.faux]);
      if(T>=tUtil) etiquetteME(c,'clous utilisés',375,620,44,{z:zoom(T,tUtil,.45),coul:'#c92a2a'});
      barreMd20PE(c,X[0],620,130,entreE(T,tUtil+.3,tUtil+.8)); }
  }
  /* Q2 : chaise 32, tabouret 18 ; 3 chaises et 2 tabourets ; 96 + 36 = 132 */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){
      if(T>=tChaiseQ) chaiseMd20PE(c,120,330,210,{z:zoom(T,tChaiseQ,.4)});
      if(T>=t32Q) etiquetteME(c,'32 clous',120,70,48,{z:zoom(T,t32Q,.45),coul:OR});
      if(T>=tTabQ) tabouretMd20PE(c,380,330,180,{z:zoom(T,tTabQ,.4)});
      if(T>=t18Q) etiquetteME(c,'18 clous',380,70,48,{z:zoom(T,t18Q,.45),coul:OR});
      if(T>=tTroisQ2) etiquetteME(c,'3 chaises',118,420,40,{z:zoom(T,tTroisQ2,.45),coul:'#1c7ed6'});
      if(T>=tChaisesQ) [50,140,230].forEach((x,i)=>chaiseMd20PE(c,x,600,130,{z:zoom(T,tChaisesQ+i*.1,.4)}));
      if(T>=tDeuxQ2) etiquetteME(c,'2 tabourets',405,420,40,{z:zoom(T,tDeuxQ2,.45),coul:VERT});
      if(T>=tTabsQ) [345,445].forEach((x,i)=>tabouretMd20PE(c,x,600,115,{z:zoom(T,tTabsQ+i*.1,.4)}));
      if(T>=tCombienQ2) etiquetteME(c,`combien de clous${NBSP}?`,256,670,46,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    formuleMd20PE(c,T,256,150,['3','×','32','=','96'],[tT2,tF2,t32,t96,t96],72,[CRAIE.blanc,CRAIE.jaune,OR,CRAIE.blanc,CRAIE.blanc]);
    if(T>=t96) ecrire(c,'les chaises',256,238,52,'#74c0fc');
    formuleMd20PE(c,T,256,340,['2','×','18','=','36'],[tD2,tF2b,t18,t36,t36],72,[CRAIE.blanc,CRAIE.jaune,OR,CRAIE.blanc,CRAIE.blanc]);
    if(T>=t36) ecrire(c,'les tabourets',256,428,52,'#8ce99a');
    formuleMd20PE(c,T,256,540,['96','+','36','=','132'],[t96b,tPlus2,t36b,t132,t132],72,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=t132+.6) etiquetteME(c,'132 clous',256,650,50,{z:zoom(T,t132+.6,.45),coul:VERT,lueur:1});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tDecoupeA,'je découpe en étapes','#74c0fc'],[tMultA,'une multiplication par étape','#ffd43b'],[tRelisA,'à la fin : je relis la question','#8ce99a']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s.replace(' :',NBSP+':'),0,220+k*140,64*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=et){ etapes(c,T); tab.maj(); return; }
    if(T>=to){ tous(c,T); tab.maj(); return; }
    if(T>=un){ unFauteuil(c,T); tab.maj(); return; }
    /* l'accroche : l'atelier, Sarah plante des clous dorés tout autour du fauteuil */
    atelierMd20PE(c);
    fauteuilMd20PE(c,470,380,260,{z:T>=tFaut0?zoom(T,tFaut0,.4):1,clous:entreE(T,tClous0-.4,tDores0+.8)});
    sarahMd20PE(c,860,700,.95,{frappe:Math.sin(T*6)});
    if(T>=tSarah0&&T<tFaut0) etiquetteME(c,'Sarah',600,90,62,{z:zoom(T,tSarah0,.45),coul:'#5f3dc4'});
    if(T>=tTap0&&T<tFaut0) etiquetteME(c,'tapissière',600,195,56,{z:zoom(T,tTap0,.45),coul:ORANGE});
    if(T>=tClous0) etiquetteME(c,'clous dorés',470,70,58,{z:zoom(T,tClous0,.45),coul:OR});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien de clous'),qa(`lui reste-t-il${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[phraseE('3 chaises, 2 tabourets.',[tTroisQ2,tChaisesQ,tDeuxQ2,tTabsQ]),qb(`Combien de clous${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['240',tqa('A'),tqa('quarante')],['60',tqa('B'),tqa('soixante',2)],['540',tqa('C'),tqa('quarante',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('300 − 240 = 60',[tT1c,tMoins1,t240b,t60r,t60r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['132',tqb('A'),tqb('trente-deux',2)],['50',tqb('B'),tqb('cinquante')],['96',tqb('C'),tqb('quatre-vingt-seize')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('96 + 36 = 132',[t96b,tPlus2,t36b,t132,t132])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t60_1+.8,'Défi&nbsp;:<br>la multiplication');
  return { clips,FIN,titre:'Les clous de la tapissière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,un,to,et,q1,r1,q2,r2,ap,f],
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
