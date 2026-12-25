/* ============================================================
   Série Ti Margo, CP masse — PAYSAGE 02 : « La balance du boulanger » (micro cp_masse_comparer), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-masse-comparer-paysage.json (Julie −6). Remplace la paysage Manim de cp_masse_comparer.
   Karim, le boulanger (toque, veste blanche, tablier), et sa balance à deux plateaux (balanceCal) : le plateau qui descend porte le plus lourd,
   celui qui monte le plus léger, au même niveau = même masse. Les objets se posent un par un et la balance réagit comme une vraie.
   Questions : brioche / sac de farine, le plateau de droite descend → B (le sac) ; tarte / pot de miel, le plateau de gauche monte → C (le miel).
   Deux moineaux sur le rebord de la fenêtre, dehors. Questions à x < 512. Ceinture blanche. Dessins propres : suffixe Cpm2.
   ============================================================ */

/* Karim, le boulanger : toque blanche, veste blanche à boutons, tablier beige fariné ; (x, yBas) = les pieds.
   montre (0 → 1) : il tend le bras droit (à l'écran) vers la balance. */
function karimCpm2(c,x,yBas,s=1,{montre=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hg=[-58,-142], hd=[58+72*montre,-142-78*montre];
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke();
  c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#868e96'; for(const dy of [-232,-206,-180]){ c.beginPath(); c.arc(-14,dy,4,0,7); c.arc(14,dy,4,0,7); c.fill(); }
  c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.beginPath(); c.roundRect(-40,-160,80,120,8); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.75)'; for(const [dx,dy,r] of [[-18,-130,7],[14,-100,9],[-6,-70,6]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.fillStyle='#2b1a0e'; c.beginPath(); c.ellipse(-9,-271,10,4,.2,0,7); c.ellipse(9,-271,10,4,-.2,0,7); c.fill();
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.arc(0,-264,8,.2*Math.PI,.8*Math.PI); c.stroke();
  /* la toque : le bandeau, puis le haut bouffant */
  c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-326,64,22,4); c.fill(); c.stroke();
  for(const [dx,dy,r] of [[-20,-346,24],[20,-346,24],[0,-360,28]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#ffffff'; c.fillRect(-30,-340,60,16);
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Les pains et le reste : (x, yBas) = le bas de l'objet posé */
function bouleCpm2(c,x,yBas,w){ const h=w*.62;
  c.fillStyle='#d98e3a'; c.strokeStyle='#8a4f12'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas); c.bezierCurveTo(x-w/2,yBas-h*1.3,x+w/2,yBas-h*1.3,x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fff3bf'; c.lineWidth=6; c.lineCap='round'; for(const k of [-1,0,1]){ c.beginPath(); c.moveTo(x+k*w*.22-w*.08,yBas-h*.78); c.lineTo(x+k*w*.22+w*.08,yBas-h*.5); c.stroke(); } c.lineCap='butt'; }
function croissantCpm2(c,x,yBas,w){ const y=yBas-w*.2;
  c.fillStyle='#e8a849'; c.strokeStyle='#a8641c'; c.lineWidth=3;
  for(const [k,r] of [[-1,.13],[1,.13],[-.55,.18],[.55,.18],[0,.22]]){ c.beginPath(); c.ellipse(x+k*w*.4,y-(1-Math.abs(k))*w*.08,r*w,r*w*.85,k*.5,0,7); c.fill(); c.stroke(); } }
function baguetteCpm2(c,x,yBas,L){ c.fillStyle='#e8a849'; c.strokeStyle='#a8641c'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-L*.09,L/2,L*.09,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#fff3bf'; c.lineWidth=5; c.lineCap='round'; for(let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(x+i*L*.17-L*.05,yBas-L*.13); c.lineTo(x+i*L*.17+L*.05,yBas-L*.06); c.stroke(); } c.lineCap='butt'; }
function briocheCpm2(c,x,yBas,w){ c.fillStyle='#c8691c'; c.strokeStyle='#7a3b0a'; c.lineWidth=4;
  c.beginPath(); c.ellipse(x,yBas-w*.28,w*.5,w*.3,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(x,yBas-w*.66,w*.2,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-w*.18,yBas-w*.4,w*.12,w*.05,-.4,0,7); c.fill(); }
function sacFarineCpm2(c,x,yBas,w,h){ c.fillStyle='#f1e3c8'; c.strokeStyle='#9c7a3c'; c.lineWidth=4; c.beginPath();
  c.moveTo(x-w*.42,yBas-h*.82); c.quadraticCurveTo(x-w*.56,yBas-h*.4,x-w*.48,yBas-8); c.lineTo(x+w*.48,yBas-8); c.quadraticCurveTo(x+w*.56,yBas-h*.4,x+w*.42,yBas-h*.82);
  c.lineTo(x+w*.2,yBas-h); c.lineTo(x-w*.2,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(x-w*.26,yBas-h*.86,w*.52,h*.06);
  c.fillStyle='#9c7a3c'; c.font=`900 ${Math.round(w*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('FARINE',x,yBas-h*.45); }
function tarteCpm2(c,x,yBas,w){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.ellipse(x,yBas-w*.1,w/2,w*.16,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#c92a2a'; for(let k=0;k<7;k++){ const a=k/7*2*Math.PI; c.beginPath(); c.arc(x+Math.cos(a)*w*.28,yBas-w*.13+Math.sin(a)*w*.08,w*.07,0,7); c.fill(); }
  c.beginPath(); c.arc(x,yBas-w*.13,w*.07,0,7); c.fill(); }
function potMielCpm2(c,x,yBas,w){ const h=w*1.05;
  c.fillStyle='#f08c00'; c.strokeStyle='#a35200'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h*.86,w,h*.86,w*.16); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-w*.62,yBas-h*.8); c.lineTo(x+w*.62,yBas-h*.8); c.lineTo(x+w*.44,yBas-h); c.lineTo(x-w*.44,yBas-h); c.closePath(); c.fill();
  c.fillStyle='#ffffff'; for(let k=0;k<4;k++){ c.fillRect(x-w*.4+k*w*.22,yBas-h*.96,w*.1,w*.08); }
  c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.58,w*.72,h*.28,6); c.fill();
  c.fillStyle='#a35200'; c.font=`900 ${Math.round(w*.22)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('MIEL',x,yBas-h*.44); }
/* Une flèche verticale : sens = 1 vers le bas, -1 vers le haut ; (x, y) = le départ */
function flecheVCpm2(c,x,y,L,sens=1,coul='#e67700'){ const y2=y+sens*L; c.strokeStyle=coul; c.lineWidth=9; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y2-sens*18); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x-20,y2-sens*26); c.lineTo(x+20,y2-sens*26); c.lineTo(x,y2+sens*4); c.closePath(); c.fill(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (petit zoom) à son instant ; [texte, instant, couleur] */
function ligneCpm2(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), esp=taille*.42, tot=ws.reduce((a,b)=>a+b,0)+esp*(parts.length-1); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=Math.min(1.12,zoom(T,t,.35)); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]+esp; }); }
/* Le fournil : le mur crème carrelé, le sol ; fenetre = la fenêtre et les deux moineaux dehors ; etageres = les pains rangés */
function fournilCpm2(c,T,{fenetre=false,etageres=false}={}){
  c.fillStyle='#fbe9c8'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(180,140,80,.18)'; c.lineWidth=2; for(let y=0;y<690;y+=60){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  c.fillStyle='#b08968'; c.fillRect(-170,690,1396,70);
  if(etageres){ for(const y of [150,240]){ c.fillStyle='#8a5a2b'; c.fillRect(330,y,430,14); }
    for(let k=0;k<4;k++) bouleCpm2(c,385+k*105,150,84);
    for(let k=0;k<3;k++) baguetteCpm2(c,400+k*140,240,120); }
  if(fenetre){ const x=870,y=70,w=240,h=230;
    c.fillStyle='#8a5a2b'; c.fillRect(x-14,y-14,w+28,h+28);
    c.fillStyle='#a5d8ff'; c.fillRect(x,y,w,h); c.fillStyle='#8ce99a'; c.fillRect(x,y+h*.7,w,h*.3);
    c.fillStyle='#ced4da'; c.fillRect(x,y+h-26,w,26);
    oiseauE(c,x+70,y+h-26-26,26,{coul:'#a0522d',T,k:0,dir:1}); oiseauE(c,x+170,y+h-26-26,26,{coul:'#8a5a2b',T,k:1.3,dir:-1});
    c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h-26); c.stroke(); } }
/* Le comptoir en bois : de x1 à x2, le dessus en y */
function comptoirCpm2(c,x1,x2,y){ c.fillStyle='#a0522d'; c.fillRect(x1,y,x2-x1,22); c.fillStyle='#c08552'; c.fillRect(x1+10,y+22,x2-x1-20,760-y);
  c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let xx=x1+60;xx<x2-20;xx+=90){ c.beginPath(); c.moveTo(xx,y+30); c.lineTo(xx,760); c.stroke(); } }
/* Les points d'un plateau de balanceCal(x, yBas, s, penche) : sg = -1 à gauche, 1 à droite → [x, y du dessus du plateau] */
const plateauCpm2=(x,yBas,s,penche,sg)=>{ const ang=penche*.16, L=290*s; return [x+sg*Math.cos(ang)*L,yBas-330*s-sg*Math.sin(ang)*L+120*s]; };

/* La balance à 2 plateaux à FILS LONGS (même dessin que balanceCal, mêmes plateaux au même endroit) : le fléau monte de (fil − 120)·s,
   pour passer AU-DESSUS des objets posés au lieu de les traverser ; les fils pendent du bout du fléau jusqu'au plateau */
function balFilsCpm2(c,x,yBas,s=1,{penche=0,gauche=null,droite=null,lueur=0,fil=220}={}){
  const H=(330+fil-120)*s, L=290*s, ang=penche*.16, yAxe=yBas-H;
  if(lueur>0) lueurCP(c,x,yAxe+40*s,360*s,lueur);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-110*s,yBas-26*s,220*s,26*s,10*s); c.fill();
  c.fillStyle='#a0522d'; c.fillRect(x-12*s,yAxe,24*s,H-20*s);
  const bx=Math.cos(ang)*L, by=Math.sin(ang)*L, pl=[];
  [[-1,gauche],[1,droite]].forEach(([sg,f])=>{ const px=x+sg*bx, py=yAxe-sg*by, yP=py+fil*s; pl.push([px,py,yP,f]);
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(px,py); c.lineTo(px-110*s,yP); c.moveTo(px,py); c.lineTo(px+110*s,yP); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(px,yP+6*s,135*s,22*s,0,0,7); c.fill(); c.stroke(); });
  c.strokeStyle='#5c3d1e'; c.lineWidth=14*s; c.lineCap='round'; c.beginPath(); c.moveTo(x-bx,yAxe+by); c.lineTo(x+bx,yAxe-by); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,yAxe,18*s,0,7); c.fill();
  for(const [px,py,yP,f] of pl){ c.fillStyle='#495057'; c.beginPath(); c.arc(px,py,7*s+2,0,7); c.fill(); if(f) f(c,px,yP); } }

FILMS['comparer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.53,'01-balance':8.075,'02-regle':6.63,'03-pareil':6.06,'04-question':19.475,'04b-reponse':6.385,
    '05-question':18.435,'05b-reponse':12.16,'06-appris':7.475,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-balance':1.2,'02-regle':1.2,'03-pareil':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ba,re,pa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;min-height:70px;white-space:nowrap;} #carte .q{font-size:39px!important;line-height:1.12;margin-bottom:22px!important;} html.cpm2R #carte .q{font-size:38px!important;line-height:1.1;margin-bottom:22px!important;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau */

  const m0=(w,n=1)=>mot('00-accroche',w,n), tKarim0=m0('Karim'), tComptoir0=m0('comptoir'), tBal0=m0('balance'), tDeux0=m0('deux'), tComp0=m0('compare'), tDeuxB0=m0('deux',2);
  const m1=(w,n=1)=>mot('01-balance',w,n), tPain1=m1('pain'), tCrois1=m1('croissant'), tDesc1=m1('descend'), tLourd1=m1('lourd');
  const m2=(w,n=1)=>mot('02-regle',w,n), tDesc2=m2('descend'), tLourd2=m2('lourd'), tMonte2=m2('monte'), tLeger2=m2('léger');
  const m3=(w,n=1)=>mot('03-pareil',w,n), tBag3=m3('baguettes'), tNiv3=m3('niveau'), tMasse3=m3('masse');
  const mq1=(w,n=1)=>mot('04-question',w,n), tBrioQ1=mq1('brioche'), tFarQ1=mq1('farine'), tDescQ1=mq1('descend'), tLourdQ1=mq1('lourd');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tLourd1r=mr1('lourd');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTarteQ2=mq2('tarte'), tMielQ2=mq2('miel'), tMonteQ2=mq2('monte'), tLourdQ2=mq2('lourd');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDesc2r=mr2('descend'), tLourd2r=mr2('lourd'), tMonte2r=mr2('monte',2), tLeger2r=mr2('léger');
  const mA=(w,n=1)=>mot('06-appris',w,n), tBalA=mA('balance'), tDescA=mA('descend'), tLourdA=mA('lourd'), tAuA=mA('Au'), tNivA=mA('niveau'), tMasseA=mA('masse');
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  /* la penche de la balance quand on pose les objets un par un : d'abord p1 (au temps t1), puis p2 (au temps t2) */
  const pose2=(T,t1,p1,t2,p2)=>T<t1?0:T<t2?p1*douxE(entreE(T,t1,t1+.6)):p1+(p2-p1)*douxE(entreE(T,t2,t2+.8));

  /* La balance des méthodes (01-03) sur le grand comptoir, Karim à gauche */
  const BX=600, BY=560, BS=.95;
  /* La petite balance des questions sur le petit comptoir (x < 512), Karim à gauche */
  const QX=270, QY=600, QS=.5;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : une balance qui penche, une à niveau */
      fournilCpm2(c,T);
      balFilsCpm2(c,250,470,.62,{penche:1,gauche:(c,x,y)=>bouleCpm2(c,x,y,110),droite:(c,x,y)=>croissantCpm2(c,x,y,90)});
      if(T>=tDescA) ecrire(c,'descend',250,545,52*zoom(T,tDescA,.4),ROSE);
      if(T>=tLourdA) ecrire(c,'= plus lourd',250,620,52*zoom(T,tLourdA,.4),ROSE);
      if(T>=tAuA-.2) balFilsCpm2(c,830,470,.62,{penche:0,gauche:(c,x,y)=>baguetteCpm2(c,x,y,150),droite:(c,x,y)=>baguetteCpm2(c,x,y,150)});
      if(T>=tNivA) ecrire(c,'même niveau',830,545,52*zoom(T,tNivA,.4),BLEU);
      if(T>=tMasseA) ecrire(c,'= même masse',830,620,52*zoom(T,tMasseA,.4),BLEU);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la tarte à gauche, le pot de miel à droite ; le plateau de gauche monte */
      fournilCpm2(c,T); comptoirCpm2(c,60,500,QY); karimCpm2(c,-25,690,.85); const enR=T>=r2;
      const p=pose2(T,tTarteQ2,1,tMielQ2,-1);
      const [gx,gy]=plateauCpm2(QX,QY,QS,p,-1), [dx,dy]=plateauCpm2(QX,QY,QS,p,1);
      if(enR&&T>=tC2) lueurCP(c,dx,dy-34,82,1);
      balFilsCpm2(c,QX,QY,QS,{penche:p,gauche:T>=tTarteQ2-.1?((c,x,y)=>tarteCpm2(c,x,y,100)):null,droite:T>=tMielQ2-.1?((c,x,y)=>potMielCpm2(c,x,y,80)):null,fil:300});
      if(T>=tMonteQ2) flecheVCpm2(c,gx,gy-168,70,-1,BLEU);
      if(!enR){ if(T>=tLourdQ2) rondNombreE(c,'?',QX,110,54,{z:zoom(T,tLourdQ2,.5),coul:ORANGE}); }
      else { if(T>=tDesc2r) flecheVCpm2(c,dx,dy-245,60,1,ROSE);
        if(T>=tLourd2r) etiquetteME(c,'le plus lourd',356,190,38,{z:zoom(T,tLourd2r,.45),coul:ROSE});
        if(T>=tMonte2r) ecrire(c,'monte :',95,118,40*zoom(T,tMonte2r,.4),BLEU);
        if(T>=tLeger2r) ecrire(c,'plus léger',95,176,40*zoom(T,tLeger2r,.4),BLEU); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la brioche à gauche, le sac de farine à droite ; le plateau de droite descend */
      fournilCpm2(c,T); comptoirCpm2(c,60,500,QY); karimCpm2(c,-25,690,.85); const enR=T>=r1;
      const p=pose2(T,tBrioQ1,1,tFarQ1,-1);
      const [dx,dy]=plateauCpm2(QX,QY,QS,p,1);
      if(enR&&T>=tB1) lueurCP(c,dx,dy-46,84,1);
      balFilsCpm2(c,QX,QY,QS,{penche:p,gauche:T>=tBrioQ1-.1?((c,x,y)=>briocheCpm2(c,x,y,112)):null,droite:T>=tFarQ1-.1?((c,x,y)=>sacFarineCpm2(c,x,y,110,106)):null,fil:300});
      if(T>=tDescQ1) flecheVCpm2(c,dx,dy-250,60,1,ORANGE);
      if(!enR){ if(T>=tLourdQ1) rondNombreE(c,'?',QX,110,54,{z:zoom(T,tLourdQ1,.5),coul:ORANGE}); }
      else if(T>=tLourd1r) etiquetteME(c,'le plus lourd',372,190,40,{z:zoom(T,tLourd1r,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=pa){ /* deux baguettes pareilles : les plateaux restent au même niveau */
      fournilCpm2(c,T); comptoirCpm2(c,170,1110,BY); karimCpm2(c,40,690,1.5);
      balFilsCpm2(c,BX,BY,BS,{penche:0,gauche:T>=tBag3-.1?((c,x,y)=>baguetteCpm2(c,x,y,200)):null,droite:T>=tBag3-.1?((c,x,y)=>baguetteCpm2(c,x,y,200)):null});
      if(T>=tNiv3){ const [,yy]=plateauCpm2(BX,BY,BS,0,-1); c.strokeStyle=BLEU; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(200,yy+44); c.lineTo(200+800*entreE(T,tNiv3,tNiv3+.5),yy+44); c.stroke(); c.setLineDash([]); }
      if(T>=tMasse3) etiquetteME(c,'même masse',BX,76,60,{z:zoom(T,tMasse3,.45),coul:BLEU}); /* 25/12 : plus haut, sans halo : il ne touche plus le fléau */
      tab.maj(); return; }

    if(T>=ba){ /* 01 et 02 : le gros pain à gauche, le croissant à droite ; le plateau du pain descend */
      fournilCpm2(c,T); comptoirCpm2(c,170,1110,BY); karimCpm2(c,40,690,1.5);
      const p=T>=re?1:pose2(T,tPain1,1,1e9,1);
      const [gx,gy]=plateauCpm2(BX,BY,BS,p,-1), [dx,dy]=plateauCpm2(BX,BY,BS,p,1);
      balFilsCpm2(c,BX,BY,BS,{penche:p,gauche:T>=tPain1-.1?((c,x,y)=>bouleCpm2(c,x,y,190)):null,droite:T>=tCrois1-.1?((c,x,y)=>croissantCpm2(c,x,y,150)):null});
      if(T<re){ if(T>=tDesc1) flecheVCpm2(c,gx-170,gy-150,100,1,ORANGE); /* à côté du plateau, loin des fils */
        if(T>=tLourd1) etiquetteME(c,'plus lourd',gx,gy+105,54,{z:zoom(T,tLourd1,.45),coul:ROSE}); }
      else { if(T>=tDesc2) flecheVCpm2(c,gx-170,gy-150,100,1,ROSE);
        if(T>=tLourd2) etiquetteME(c,'plus lourd',gx,gy+105,54,{z:zoom(T,tLourd2,.45),coul:ROSE});
        if(T>=tMonte2) flecheVCpm2(c,dx+170,dy-40,100,-1,BLEU);
        if(T>=tLeger2) etiquetteME(c,'plus léger',dx,dy+105,54,{z:zoom(T,tLeger2,.45),coul:BLEU}); }
      tab.maj(); return; }

    /* le fournil de Karim : les pains sur les étagères, la fenêtre et les moineaux, la balance sur le comptoir */
    fournilCpm2(c,T,{fenetre:true,etageres:true});
    comptoirCpm2(c,330,1130,560);
    if(T>=tBal0-.2) balFilsCpm2(c,720,560,.7,{penche:0,fil:120});
    karimCpm2(c,150,690,1.7,{montre:douxE(entreE(T,tComptoir0,tComptoir0+.6))});
    ligneCpm2(c,[['une balance',tBal0,FONCE],['à 2 plateaux',tDeux0,FONCE]],720,630,50,T);
    ligneCpm2(c,[['on compare',tComp0,ROSE],['2 masses',tDeuxB0,ROSE]],545,42,44,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Une brioche à gauche,'),qa('un sac de farine'),qa('à droite.'),qa('Le plateau de droite'),qa('descend.'),qa('Qui est le plus lourd\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Une tarte à gauche,'),qb('un pot de miel'),qb('à droite.'),qb('Le plateau de gauche'),qb('monte.'),qb('Qui est le plus lourd\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse C\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la brioche',tqa('A'),tqa('brioche',2)],['le sac de farine',tqa('B'),tqa('sac',2)],['pareil',tqa('C'),tqa('pareil')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B\u00a0!']],
      reponse:[ra('Le plateau de droite'),ra('descend\u00a0:'),ra('le sac de farine'),ra('est le plus lourd.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la tarte',tqb('A'),tqb('tarte',2)],['pareil',tqb('B'),tqb('pareil')],['le pot de miel',tqb('C'),tqb('pot',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C\u00a0!']],
      reponse:[rb('Le plateau de gauche monte,'),rb('donc celui de droite'),rb('descend.'),rb('Le pot de miel'),rb('est le plus lourd.'),rb('Le plateau qui monte'),rb('porte le plus léger\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-regle')-.3,'Le plateau<br>qui descend<br>porte le plus lourd');
  return { clips,FIN,titre:'La balance du boulanger',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ba,re,pa,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.25; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpm2R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
