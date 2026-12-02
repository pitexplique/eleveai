/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 06 : « Le jardin du paysagiste » (micro ce1_longueur_references), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-reperes-paysage.json.
   Lucas, le paysagiste, a oublié son mètre dans le camion : il a des repères. Un doigt ≈ 1 cm, un grand pas ≈ 1 m, une porte ≈ 2 m.
   Questions : une main entre deux fleurs → C (10 cm) ; l'allée de 5 grands pas → B (5 m).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ⚠ « À peu près » dans les deux questions : ce « À » compte pour un « A » ; le choix A est le 2e « A ».
   ============================================================ */

const NBp6=' ';
/* Lucas, le paysagiste : chapeau de paille, salopette verte, bottes ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function paysagisteLmp6E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.fillRect(-28,-140,24,100); c.fillRect(4,-140,24,100);
  c.fillStyle='#37b24d'; c.beginPath(); c.roundRect(-34,-62,30,62,[4,4,6,6]); c.roundRect(4,-62,30,62,[4,4,6,6]); c.fill();
  c.strokeStyle='#ffe066'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-36,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05, hx=36+82*Math.sin(a), hy=-235+82*Math.cos(a);
  c.beginPath(); c.moveTo(36,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-146,11,0,7); c.arc(hx,hy,11,0,7); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(-42,-255,84,120,16); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-36,-205,72,75,8); c.fill(); c.fillRect(-30,-255,10,55); c.fillRect(20,-255,10,55);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill();
  c.fillStyle='#7a4a2a'; c.beginPath(); c.arc(0,-296,37,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-318,70,16,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-36,-356,72,40,[18,18,4,4]); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-36,-328,72,9);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-276,12,.2,Math.PI-.2); c.stroke();
  c.restore(); }
/* Le jardin : ciel, haie, pelouse (à partir de yH) */
function jardinLmp6E(c,yH=430){ c.fillStyle='#d0ebff'; c.fillRect(-170,0,1396,720); c.fillStyle='#2f9e44';
  for(let x=-170;x<1240;x+=90){ c.beginPath(); c.arc(x,yH-30,70,Math.PI,0); c.fill(); } c.fillRect(-170,yH-30,1396,30);
  c.fillStyle='#8ce99a'; c.fillRect(-170,yH,1396,720-yH); c.fillStyle='#69db7c'; for(let k=0;k<40;k++){ c.beginPath(); c.ellipse(-150+(k*173)%1380,yH+30+(k*67)%(680-yH),14,5,0,0,7); c.fill(); } }
/* Une fleur : (x, yBas), h, coul */
function fleurLmp6E(c,x,yBas,h,coul='#e64980',{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,yBas-h,h*.4,0,7); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=Math.max(4,h*.05); c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x+h*.12,yBas-h*.4,h*.14,h*.06,-.5,0,7); c.fill();
  c.fillStyle=coul; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.arc(x+Math.cos(a)*h*.16,yBas-h+Math.sin(a)*h*.16,h*.12,0,7); c.fill(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,yBas-h,h*.1,0,7); c.fill(); }
/* Un pot de terre avec une plante : (x, yBas), w */
function potLmp6E(c,x,yBas,w){ c.fillStyle='#2f9e44'; for(const [u,v] of [[-.3,-1.3],[0,-1.6],[.3,-1.3]]){ c.beginPath(); c.ellipse(x+u*w,yBas+v*w*.6,w*.22,w*.4,u,0,7); c.fill(); }
  c.fillStyle='#d9480f'; c.beginPath(); c.moveTo(x-w/2,yBas-w*.7); c.lineTo(x+w/2,yBas-w*.7); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill();
  c.fillStyle='#e8590c'; c.fillRect(x-w*.55,yBas-w*.8,w*1.1,w*.16); }
/* Le camion du paysagiste (vert), avec le mètre ruban oublié sur le siège : (x, yBas), w */
function camionLmp6E(c,x,yBas,w){ const h=w*.55, x0=x-w/2; c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x0,yBas-h*.7,w*.62,h*.55,8); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(x0+w*.62,yBas-h,w*.38,h*.85,[16,16,6,6]); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(x0+w*.68,yBas-h*.9,w*.26,h*.34,8); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#b08900'; c.beginPath(); c.arc(x0+w*.78,yBas-h*.66,w*.05,0,7); c.fill(); c.stroke();
  for(const u of [.2,.8]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x0+w*u,yBas-h*.12,h*.17,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+w*u,yBas-h*.12,h*.07,0,7); c.fill(); } }
/* La cabane de jardin et sa porte : (x0, yBas), porte de hauteur hP */
function cabaneLmp6E(c,x0,yBas,hP,{lueur=0}={}){ const w=hP*.95, H=hP*1.25; c.fillStyle='#a0522d'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.fillRect(x0,yBas-H,w*1.6,H); c.strokeRect(x0,yBas-H,w*1.6,H);
  c.strokeStyle='rgba(92,58,30,.5)'; for(let x=x0+30;x<x0+w*1.6;x+=30){ c.beginPath(); c.moveTo(x,yBas-H); c.lineTo(x,yBas); c.stroke(); }
  c.fillStyle='#862e1c'; c.beginPath(); c.moveTo(x0-30,yBas-H); c.lineTo(x0+w*.8,yBas-H-hP*.45); c.lineTo(x0+w*1.6+30,yBas-H); c.closePath(); c.fill();
  const px=x0+w*.2, pw=w*.55; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.fillRect(px-14,yBas-hP-14,pw+28,hP+14); }
  c.fillStyle='#e9c46a'; c.strokeStyle='#5c3a1e'; c.fillRect(px,yBas-hP,pw,hP); c.strokeRect(px,yBas-hP,pw,hP); c.fillStyle='#495057'; c.beginPath(); c.arc(px+pw*.82,yBas-hP*.5,8,0,7); c.fill();
  return {px,pw}; }
/* Un doigt tendu vers le bas : (x, yBout), w, h */
function doigtLmp6E(c,x,yBout,w,h,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBout); c.scale(k,k);
  c.fillStyle='#f1c27d'; c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,[8,8,w/2,w/2]); c.fill(); c.stroke();
  c.fillStyle='#ffe3e3'; c.strokeStyle='#d6a28a'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.3,-w*.85,w*.6,w*.62,w*.2); c.fill(); c.stroke(); c.restore(); }
/* Une main posée à plat, doigts vers le haut : (x, y) = le centre de la paume, s */
function mainPlatLmp6E(c,x,y,s=1,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=s*Math.min(1.12,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-40,150,190,0,0,7); c.fill(); }
  c.fillStyle='#f1c27d'; c.strokeStyle='#a0522d'; c.lineWidth=4;
  for(const [dx,h,a] of [[-54,110,-.08],[-18,130,-.02],[18,130,.02],[54,110,.08]]){ c.save(); c.translate(dx,-50); c.rotate(a); c.beginPath(); c.roundRect(-17,-h,34,h+26,17); c.fill(); c.stroke(); c.restore(); }
  c.save(); c.translate(-82,20); c.rotate(-.9); c.beginPath(); c.roundRect(-17,-80,34,96,17); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.roundRect(-74,-62,148,150,40); c.fill(); c.stroke(); c.restore(); }
/* Un grand pas : arc pointillé de xa à xb, au-dessus de y */
function pasLmp6E(c,xa,xb,y,h=80,u=1,{lueur=0}={}){ if(u<=0) return; c.save(); c.strokeStyle=lueur>0?'#e03131':'#e8590c'; c.lineWidth=lueur>0?9:6; c.setLineDash([12,9]); c.beginPath();
  const n=24, m=Math.round(n*Math.min(1,u)); for(let k=0;k<=m;k++){ const v=k/n; const xx=xa+(xb-xa)*v, yy=y-h*Math.sin(Math.PI*v); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); c.restore();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(xa,y+14,10,16,0,0,7); c.fill(); if(u>=1){ c.beginPath(); c.ellipse(xb,y+14,10,16,0,0,7); c.fill(); } }
/* Un piquet de bois : (x, yBas), h */
function piquetLmp6E(c,x,yBas,h){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(x-10,yBas-h); c.lineTo(x+10,yBas-h); c.lineTo(x+10,yBas-12); c.lineTo(x,yBas); c.lineTo(x-10,yBas-12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(x-10,yBas-h,20,14); }

FILMS['reperes']=function(outils){
  const DUR={'00-accroche':8.86,'01-doigt':6.87,'02-pas':3.755,'03-porte':3.525,'04-question':15.49,'04b-reponse':8.4,
    '05-question':16.13,'05b-reponse':7.35,'06-appris':10.965,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-doigt':1.2,'02-pas':1.4,'03-porte':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dg,ps,pt,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau, au-dessus de son cadre */
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLucas0=m0('Lucas'), tJardin0=m0('jardin'), tOublie0=m0('oublié'), tCamion0=m0('camion');
  const m1=(w,n=1)=>mot('01-doigt',w,n), tReperes1=m1('repères'), tDoigt1=m1('doigt'), tCm1=m1('centimètre');
  const m2=(w,n=1)=>mot('02-pas',w,n), tGrand2=m2('grand'), tPas2=m2('pas'), tM2=m2('mètre');
  const m3=(w,n=1)=>mot('03-porte',w,n), tPorte3=m3('porte'), tM3=m3('mètres');
  const mq1=(w,n=1)=>mot('04-question',w,n), tMainQ1=mq1('main'), tFleursQ1=mq1('fleurs');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tMain1=mr1('main'), tCm1r=mr1('centimètres'), tUnCm1=mr1('centimètre'), tDoigt1r=mr1('doigt');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCinqQ2=mq2('cinq'), tPasQ2=mq2('pas');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tCinq2=mr2('Cinq'), tPas2b=mr2('pas',2), tM2r=mr2('mètres');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDoigtA=mA('doigt'), tMainA=mA('main'), tPasA=mA('pas'), tPorteA=mA('porte'), tCmA=mA('centimètre'), tDixA=mA('dix'), tMA=mA('mètre'), tDeuxA=mA('deux');
  const finTitre=tLucas0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : mes quatre repères */
      c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
      const X=[105,387,669,951];   /* 3e relecture : rangée centrée sur le tableau (elle était décalée à gauche) */
      [[tDoigtA,tCmA,`1${NBp6}cm`],[tMainA,tDixA,`10${NBp6}cm`],[tPasA,tMA,`1${NBp6}m`],[tPorteA,tDeuxA,`2${NBp6}m`]].forEach(([t,tt,s],i)=>{ if(T<t) return; const x=X[i];
        c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(x-132,90,264,580,28); c.fill(); c.stroke();
        if(i===0) doigtLmp6E(c,x,450,84,280,{z:zz(T,t)});
        if(i===1) mainPlatLmp6E(c,x,350,.76,{z:zz(T,t)});   /* 3e relecture : main réduite, le pouce reste dans la carte */
        if(i===2) pasLmp6E(c,x-110,x+110,420,160);
        if(i===3){ c.fillStyle='#e9c46a'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.fillRect(x-72,140,144,320); c.strokeRect(x-72,140,144,320); c.fillStyle='#495057'; c.beginPath(); c.arc(x+48,310,8,0,7); c.fill(); }
        if(T>=tt) etiquetteME(c,s,x,580,58,{z:zz(T,tt)}); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : l'allée de cinq grands pas */
      jardinLmp6E(c,250); const enR=T>=r2, x0=-80, P=96, y=530;
      c.fillStyle='#e9c46a'; c.fillRect(-170,470,640,110); c.fillStyle='rgba(166,124,46,.4)'; for(let k=0;k<30;k++){ c.beginPath(); c.arc(-160+(k*53)%620,480+(k*37)%90,5,0,7); c.fill(); }
      for(let k=0;k<5;k++){ const t0=tCinqQ2+k*.25, t=tCinq2+k*(tPas2b+.4-tCinq2)/5, on=enR&&T>=t;
        pasLmp6E(c,x0+k*P+6,x0+(k+1)*P-6,y,95,enR?1:entreE(T,t0,t0+.25),{lueur:on?1:0});
        if(on) rondNombreE(c,String(k+1),x0+(k+.5)*P,y+100,34,{z:zz(T,t)}); }
      paysagisteLmp6E(c,x0+5*P+60,660,1.0,{T});
      if(enR&&T>=tM2r){ c.fillStyle='rgba(33,37,41,.86)'; c.beginPath(); c.roundRect(40,40,400,170,30); c.fill(); ecrire(c,'à peu près',240,90,50,CRAIE.blanc); ecrire(c,`5${NBp6}m`,240,160,78*zz(T,tM2r),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : une main entre deux fleurs */
      jardinLmp6E(c,250); const enR=T>=r1;
      c.fillStyle='#8a5a2b'; c.fillRect(-170,560,650,60);
      fleurLmp6E(c,-40,580,270,'#e64980'); fleurLmp6E(c,450,580,270,'#7950f2');
      if(T>=tMainQ1) mainPlatLmp6E(c,220,430,1.05,{z:zz(T,tMainQ1),lueur:enR&&T>=tMain1?1:0});
      if(T>=tFleursQ1){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,650); c.lineTo(450,650); c.stroke(); }
      if(enR&&T>=tCm1r){ c.fillStyle='rgba(33,37,41,.86)'; c.beginPath(); c.roundRect(40,48,400,150,30); c.fill(); ecrire(c,'à peu près',240,90,48,CRAIE.blanc); ecrire(c,`10${NBp6}cm`,240,154,74*zz(T,tCm1r),CRAIE.ok); }
      if(enR&&T>=tDoigt1r){ doigtLmp6E(c,348,535,44,130,{z:zz(T,tDoigt1r)}); etiquetteME(c,`1${NBp6}cm`,348,590,46,{z:zz(T,tDoigt1r)}); }
      tab.maj(); return; }

    if(T>=pt){ /* une porte ≈ 2 m */
      jardinLmp6E(c,520); const {px,pw}=cabaneLmp6E(c,180,640,440,{lueur:T>=tM3?1:0});
      paysagisteLmp6E(c,820,640,1.12,{T,tend:T>=tPorte3?1:0});
      if(T>=tPorte3){ c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.moveTo(px-40,200); c.lineTo(px-40,640); c.stroke(); }
      if(T>=tM3){ bandeauE(c,20,420,250,120,1); ecrire(c,`2${NBp6}m`,20,424,90*zz(T,tM3),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=ps){ /* un grand pas ≈ 1 m */
      jardinLmp6E(c,420);
      { const u=T>=tGrand2?douxE(entreE(T,tGrand2,tPas2+.3)):0; paysagisteLmp6E(c,148+668*u,620-50*Math.sin(Math.PI*u),1.05,{T}); }   /* 2e relecture : Lucas part à gauche du 1er piquet et s'arrête à droite du 2e (pas debout dessus) */
      piquetLmp6E(c,240,620,180); piquetLmp6E(c,720,620,180);
      pasLmp6E(c,240,720,560,170,T>=tGrand2?entreE(T,tGrand2,tPas2+.3):0);
      if(T>=tM2){ bandeauE(c,480,110,300,120,1); ecrire(c,`1${NBp6}m`,480,114,90*zz(T,tM2),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=dg){ /* un doigt ≈ 1 cm, à côté d'une petite pousse */
      jardinLmp6E(c,300); c.fillStyle='#8a5a2b'; c.fillRect(-170,560,1396,160);
      c.strokeStyle='#2b8a3e'; c.lineWidth=12; c.beginPath(); c.moveTo(380,580); c.lineTo(380,430); c.stroke();
      c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(340,440,46,20,-.5,0,7); c.ellipse(420,420,46,20,.5,0,7); c.fill();
      if(T>=tReperes1) etiquetteME(c,'des repères !',780,130,62,{z:zz(T,tReperes1),fond:'#fff4e6'});
      if(T>=tDoigt1){ doigtLmp6E(c,560,580,100,330,{z:zz(T,tDoigt1)}); }
      if(T>=tCm1){ flecheDoubleLm6(c,505,620,615,620); c.fillStyle='rgba(33,37,41,.86)'; c.beginPath(); c.roundRect(680,300,360,170,30); c.fill();
        ecrire(c,'à peu près',860,350,48,CRAIE.blanc); ecrire(c,`1${NBp6}cm`,860,418,78*zz(T,tCm1),CRAIE.ok); }
      tab.maj(); return; }

    /* le jardin : Lucas, ses pots ; son mètre est resté dans le camion */
    jardinLmp6E(c,420);
    for(const [x,w] of [[90,90],[220,70],[330,100]]) potLmp6E(c,x,640,w);
    camionLmp6E(c,900,640,360);
    paysagisteLmp6E(c,560,705,1.4,{T,tend:T>=tOublie0?1:0});
    if(T>=tCamion0) rondNombreE(c,'?',960,300,50,{z:zz(T,tCamion0),coul:'#e8590c'});
    tab.maj();
  }
  function flecheDoubleLm6(c,x1,y,x2){ c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.stroke();
    c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+18,y-12); c.lineTo(x1+18,y+12); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x2,y); c.lineTo(x2-18,y-12); c.lineTo(x2-18,y+12); c.closePath(); c.fill(); }

  /* « un doigt. » paraît d'un bloc : jamais « un » seul au bout d'une ligne */
  const ensembleLmp6=L=>{ const t=L[3][L[3].length-1]; L[3]=L[3].map(()=>t); L[0]=t; return L; };
  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Lucas laisse une main'),qa('entre deux fleurs.'),qa(`À peu près combien${NBp6}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBp6}!`)];
  qb('Question !'); const phrase2=[qb("L'allée fait"),qb('cinq grands pas.'),qb('À peu près combien'),qb(`mesure-t-elle${NBp6}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBp6}!`)];
  ra(`Réponse C${NBp6}!`); const rep1=[ra("Une main, c'est"),ra('à peu près'),ra('dix centimètres.'),ra("Un centimètre, c'est"),ra('seulement un doigt.')];   /* 2e relecture : « un doigt. » ne reste plus seul sur sa ligne */
  rb(`Réponse B${NBp6}!`); const rep2=[rb('Un grand pas,'),rb('un mètre.'),rb(`Cinq grands pas${NBp6}:`),rb('à peu près'),rb('cinq mètres.')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      /* ⚠ « À peu près » : A = le 2e « A » */
      choix:[[`1${NBp6}m`,tqa('A',2),tqa('mètre')],[`1${NBp6}cm`,tqa('B'),tqa('centimètre')],[`10${NBp6}cm`,tqa('C'),tqa('centimètres')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      /* ⚠ « À peu près » : A = le 2e « A » */
      choix:[[`5${NBp6}cm`,tqb('A',2),tqb('centimètres')],[`5${NBp6}m`,tqb('B'),tqb('mètres')],[`50${NBp6}m`,tqb('C'),tqb('mètres',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,4,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-doigt')-.3,'Mes repères<br>de longueur');
  return { clips,FIN,titre:'Le jardin du paysagiste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dg,ps,pt,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e et 3e relectures : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<dg) T>=tOublie0?g.reflechit():g.montre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
