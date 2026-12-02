/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 03 : « Les tuyaux du plombier » (micro ce1_longueur_choisir_unite), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-choisir-unite-paysage.json.
   Hugo, le plombier : une petite vis tient sur une règle (cm), un tuyau aussi long que la pièce (m), la route du magasin en camionnette (km).
   Questions : le long couloir → C (le mètre) ; le petit joint dans sa main → A (le centimètre).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp3=' ';
/* Hugo, le plombier : salopette bleue, tee-shirt rouge, casquette, clé à molette ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function plombierLmp3E(c,x,yBas,s=1,{T=0,tend=0,cle=true}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#1864ab'; c.fillRect(-28,-140,24,130); c.fillRect(4,-140,24,130);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-36,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05, hx=36+82*Math.sin(a), hy=-235+82*Math.cos(a);
  c.beginPath(); c.moveTo(36,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-146,11,0,7); c.arc(hx,hy,11,0,7); c.fill();
  if(cle){ c.strokeStyle='#868e96'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+8,hy+58); c.stroke(); c.lineCap='butt';
    c.fillStyle='#868e96'; c.beginPath(); c.arc(hx+9,hy+70,16,0,7); c.fill(); c.fillStyle='#fff'; c.fillRect(hx+3,hy+72,12,16); }
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-42,-255,84,120,16); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-36,-200,72,70,8); c.fill(); c.fillRect(-30,-255,10,60); c.fillRect(20,-255,10,60);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-25,-200,5,0,7); c.arc(25,-200,5,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-302,37,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-306,58,11);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-276,12,.2,Math.PI-.2); c.stroke();
  c.restore(); }
/* La caisse à outils rouge : (x, yBas), w */
function caisseOutilsLmp3E(c,x,yBas,w){ const h=w*.45; c.fillStyle='#e03131'; c.strokeStyle='#862e1c'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,10); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(x-w*.22,yBas-h); c.lineTo(x-w*.22,yBas-h-30); c.lineTo(x+w*.22,yBas-h-30); c.lineTo(x+w*.22,yBas-h); c.stroke();
  c.fillStyle='#adb5bd'; c.fillRect(x-w/2,yBas-h*.62,w,8); }
/* Une vis : de xa (la tête) à xb (la pointe), son milieu en y, h = la largeur de la tête */
function visLmp3E(c,xa,xb,y,h,{lueur=0}={}){ const L=xb-xa;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(xa-12,y-h/2-12,L+24,h+24,h/2); c.fill(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(xa,y-h/2,h*.32,h,4); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(xa+h*.32,y-h*.22); c.lineTo(xb-h*.4,y-h*.22); c.lineTo(xb,y); c.lineTo(xb-h*.4,y+h*.22); c.lineTo(xa+h*.32,y+h*.22); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=2.5; for(let x=xa+h*.45;x<xb-h*.35;x+=h*.2){ c.beginPath(); c.moveTo(x,y-h*.22); c.lineTo(x+h*.1,y+h*.22); c.stroke(); } }
/* Un tuyau gris couché de xa à xb, son milieu en y */
function tuyauLmp3E(c,xa,xb,y,h=34,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(xa-14,y-h/2-14,xb-xa+28,h+28,h); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,h/2); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(xa+10,y-h*.3,xb-xa-20,h*.18); c.fillStyle='#868e96'; for(const x of [xa+6,xb-18]) c.fillRect(x,y-h/2-4,12,h+8); }
/* La camionnette blanche du plombier : (x, yBas), w */
function camionnetteLmp3E(c,x,yBas,w,{T=0}={}){ const h=w*.5, x0=x-w/2; c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x0,yBas-h,w*.7,h*.82,10); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x0+w*.7,yBas-h*.82); c.lineTo(x0+w*.7,yBas-h*.18); c.lineTo(x0+w,yBas-h*.18); c.lineTo(x0+w,yBas-h*.45); c.lineTo(x0+w*.86,yBas-h*.82); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(x0+w*.74,yBas-h*.76); c.lineTo(x0+w*.84,yBas-h*.76); c.lineTo(x0+w*.95,yBas-h*.48); c.lineTo(x0+w*.74,yBas-h*.48); c.closePath(); c.fill();
  c.fillStyle='#1971c2'; c.fillRect(x0+w*.06,yBas-h*.55,w*.58,h*.16);
  for(const u of [.2,.82]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x0+w*u,yBas-h*.12,h*.17,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+w*u,yBas-h*.12,h*.07,0,7); c.fill(); } }
/* Une main ouverte, paume vers nous : (x, y) = le centre de la paume, s */
function mainOuverteLmp3E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f1c27d'; c.strokeStyle='#a0522d'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-36,60,72,140,20); c.fill(); c.stroke();
  for(const [dx,h,a] of [[-66,130,-.12],[-22,160,-.03],[22,160,.03],[64,130,.12]]){ c.save(); c.translate(dx,-60); c.rotate(a); c.beginPath(); c.roundRect(-20,-h,40,h+30,20); c.fill(); c.stroke(); c.restore(); }
  c.save(); c.translate(-95,30); c.rotate(-.9); c.beginPath(); c.roundRect(-20,-100,40,120,20); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.ellipse(0,0,100,95,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un joint rond (anneau noir) : (x, y), r */
function jointLmp3E(c,x,y,r,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(x,y,r*1.7,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=r*.55; c.beginPath(); c.arc(x,y,r*.72,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=r*.12; c.beginPath(); c.arc(x,y,r*.85,3.6,4.6); c.stroke(); }
/* Un grand pas : un arc pointillé de xa à xb */
function pasLmp3E(c,xa,xb,y,h=60,u=1){ if(u<=0) return; c.save(); c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([10,8]); c.beginPath();
  const n=20, m=Math.round(n*Math.min(1,u)); for(let k=0;k<=m;k++){ const v=k/n; const xx=xa+(xb-xa)*v, yy=y-h*Math.sin(Math.PI*v); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); c.restore(); }
/* Une salle de bains en travaux : carrelage, sol, fenêtre (camionnette dehors) */
function salleBainsLmp3E(c,{fenetre=true}={}){ c.fillStyle='#e3fafc'; c.fillRect(-170,0,1396,720); c.strokeStyle='#c5f6fa'; c.lineWidth=3;
  for(let x=-170;x<1226;x+=70){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,560); c.stroke(); } for(let y=0;y<560;y+=70){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  c.fillStyle='#ced4da'; c.fillRect(-170,560,1396,160); c.fillStyle='#adb5bd'; c.fillRect(-170,560,1396,10);
  if(fenetre){ c.fillStyle='#d0ebff'; c.strokeStyle='#f8f9fa'; c.lineWidth=14; c.fillRect(380,70,300,200); c.strokeRect(380,70,300,200);
    c.fillStyle='#8ce99a'; c.fillRect(387,210,286,53); camionnetteLmp3E(c,530,250,190); } }

/* Le LONG couloir, vu EN PERSPECTIVE (point de fuite VX3, VY3) : z = la profondeur (1 devant, ZF3 au fond) ; X = l'écart au milieu, h = la hauteur au-dessus du sol.
   Il tient dans la zone visible des questions (x -100 à 535). Plusieurs portes de chaque côté : on voit qu'il est long. */
const VX3=230, VY3=300, ZF3=7, XG3=-340, XD3=310;
const ptLmp3=(X,z,h=0)=>[VX3+X/z, VY3+(400-h)/z];
function couloirLmp3E(c){ const P=ptLmp3, poly=(pts,coul,bord)=>{ c.fillStyle=coul; c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); if(bord){ c.strokeStyle=bord; c.lineWidth=3; c.stroke(); } };
  c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
  poly([P(XG3,.9),P(XD3,.9),P(XD3,ZF3),P(XG3,ZF3)],'#d9a066');
  c.strokeStyle='rgba(122,62,14,.3)'; c.lineWidth=3; for(const X of [-250,-160,-70,20,110,200]){ const [a,b]=P(X,.9), [d,e]=P(X,ZF3); c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); }
  poly([P(XG3,.9),P(XG3,.9,700),P(XG3,ZF3,700),P(XG3,ZF3)],'#ffe8cc','#e8a849');
  poly([P(XD3,.9),P(XD3,.9,700),P(XD3,ZF3,700),P(XD3,ZF3)],'#ffd8a8','#e8a849');
  poly([P(XG3,ZF3),P(XG3,ZF3,700),P(XD3,ZF3,700),P(XD3,ZF3)],'#fff4e6','#e8a849');
  for(const z of [1.8,3.4,5.2]){ const [x,y]=P(-15,z,690); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x,y,60/z,16/z,0,0,7); c.fill(); }
  const porte=(X,z1,z2)=>{ poly([P(X,z1),P(X,z1,520),P(X,z2,520),P(X,z2)],'#a0522d','#5c3a1e'); const [x,y]=P(X,z1+(z2-z1)*.8,250); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,Math.max(3,14/z1),0,7); c.fill(); };
  for(const [z1,z2] of [[1.5,2.05],[2.9,3.35],[4.3,4.65],[5.6,5.85]]) porte(XG3,z1,z2);
  for(const [z1,z2] of [[2.2,2.75],[3.7,4.1],[5.0,5.3],[6.2,6.4]]) porte(XD3,z1,z2); }
/* Le mètre ruban de Hugo, déroulé sur le sol du devant (z = 1,12) vers le fond, jusqu'à u (0 à 1) ; un trait par mètre (6 m) */
const ZM3=[0,1,2,3,4,5,6].map(k=>1.12+k*(ZF3-1.12)/6);
function rubanLmp3E(c,u,{lueur=0}={}){ if(u<=0) return; const zE=1.12+(ZF3-1.12)*Math.min(1,u), X=-120, W=34, P=ptLmp3;
  const pts=[P(X-W,1.12),P(X+W,1.12),P(X+W,zE),P(X-W,zE)];
  if(lueur>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${.8*lueur})`; c.lineWidth=26; c.lineJoin='round'; c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.stroke(); c.restore(); }
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); pts.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#212529'; for(const z of ZM3) if(z<=zE){ const [a,b]=P(X-W,z), [d,e]=P(X+W,z); c.lineWidth=Math.max(2,7/z); c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); } }
/* Un grand pas sur le sol du couloir, de za à zb (arc pointillé + empreinte au bout) */
/* 2e relecture : pas plus GRANDS (trait plus épais, arc plus haut, empreinte plus large, cerclée d'orange) */
function pasCouloirLmp3E(c,za,zb,u){ if(u<=0) return; const X=110, n=24, m=Math.round(n*Math.min(1,u)), zm=(za+zb)/2; c.save(); c.strokeStyle='#e8590c'; c.lineWidth=Math.max(7,22/zm); c.setLineDash([16,10]); c.beginPath();
  for(let k=0;k<=m;k++){ const v=k/n, z=za+(zb-za)*v, [x,y]=ptLmp3(X,z,230*Math.sin(Math.PI*v)); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); c.restore();
  if(u>=1){ const [x,y]=ptLmp3(X,zb); c.fillStyle='#495057'; c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,Math.max(16,62/zb),Math.max(9,30/zb),0,0,7); c.fill(); c.stroke(); } }

FILMS['choisir-unite']=function(outils){
  const DUR={'00-accroche':9.865,'01-cm':4.85,'02-m':4.4,'03-km':6.54,'04-question':16.18,'04b-reponse':5.79,
    '05-question':13.34,'05b-reponse':5.05,'06-appris':10.215,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-cm':1.4,'02-m':1.4,'03-km':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cm,mm,km,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#carte .q{font-size:48px!important;} #carte .choix{font-size:52px!important;min-height:84px;white-space:nowrap;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tHugo0=m0('Hugo'), tSalle0=m0('salle'), tMesure0=m0('mesure'), tUnite0=m0('unité');
  const m1=(w,n=1)=>mot('01-cm',w,n), tVis1=m1('vis'), tRegle1=m1('règle'), tCm1=m1('centimètres');
  const m2=(w,n=1)=>mot('02-m',w,n), tTuyau2=m2('tuyau'), tPiece2=m2('pièce'), tM2=m2('mètres');
  const m3=(w,n=1)=>mot('03-km',w,n), tMagasin3=m3('magasin'), tCamion3=m3('camionnette'), tKm3=m3('kilomètres');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCouloirQ1=mq1('couloir');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tGrands1=mr1('grands'), tPas1=mr1('pas'), tSix1=mr1('six'), tM1=mr1('mètres');
  const mq2=(w,n=1)=>mot('05-question',w,n), tJointQ2=mq2('joint'), tMainQ2=mq2('main');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRegle2=mr2('règle'), tDeux2=mr2('deux'), tCm2=mr2('centimètres');
  const mA=(w,n=1)=>mot('06-appris',w,n), tRegleA=mA('règle'), tCmA=mA('centimètre'), tPieceA=mA('pièce'), tMA=mA('mètre'), tVoitureA=mA('voiture'), tKmA=mA('kilomètre');
  const finTitre=Math.max(tHugo0-.08,3); /* le titre et la ceinture restent au moins 3 s */
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois cases */
      c.fillStyle='#fff9db'; c.fillRect(-170,0,1396,720);
      const X=[180,528,876];
      X.forEach((x,i)=>{ const t=[tRegleA,tPieceA,tVoitureA][i]; if(T<t) return;
        c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(x-166,90,332,600,30); c.fill(); c.stroke();
        if(i===0) regleME(c,x-96,290,64,{n:3,z:zz(T,t)});   /* 3e relecture : règle un peu réduite (elle touchait les deux bords de la carte), centrée, chiffres encore lisibles */
        if(i===1){ c.fillStyle='#e3fafc'; c.fillRect(x-140,150,280,280); c.fillStyle='#ced4da'; c.fillRect(x-140,380,280,50); c.strokeStyle='#495057'; c.lineWidth=5; c.strokeRect(x-140,150,280,280);
          c.fillStyle='#8a5a2b'; c.fillRect(x+30,220,70,160); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+88,305,7,0,7); c.fill(); }
        if(i===2) camionnetteLmp3E(c,x,420,260);
        const tt=[tCmA,tMA,tKmA][i]; if(T>=tt) ecrire(c,['cm','m','km'][i],x,580,140*zz(T,tt),'#c92a2a'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le petit joint dans la main d'Hugo */
      c.fillStyle='#e3fafc'; c.fillRect(-170,0,1396,720);
      const enR=T>=r2&&T>=tRegle2;
      if(!enR){ mainOuverteLmp3E(c,240,420,1.25); jointLmp3E(c,240,420,44,{lueur:T>=tJointQ2&&T<r2?1:0}); }
      else { const P=110, x0=70; regleME(c,x0,380,P,{n:3,z:zz(T,tRegle2),cases:T>=tCm2?[[0,2,entreE(T,tCm2,tCm2+.5)]]:[]});
        jointLmp3E(c,x0+P,315,P*1.0); repereME(c,x0,250,380); repereME(c,x0+2*P,250,380);
        if(T>=tDeux2){ bandeauE(c,240,120,300,110,1); ecrire(c,`2${NBp3}cm`,240,124,80*zz(T,tDeux2),CRAIE.ok); } }
      if(T<r2&&T>=tMainQ2) rondNombreE(c,'?',420,90,46,{z:zz(T,tMainQ2),coul:'#e8590c'});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le long couloir, Hugo au bout avec son mètre ruban */
      couloirLmp3E(c);
      const enR=T>=r1, lu=enR&&T>=tSix1;
      /* le mètre ruban se déroule jusqu'au fond quand la voix dit « couloir » ; Hugo, devant à gauche, tient le boîtier */
      rubanLmp3E(c,T>=tCouloirQ1?douxE(entreE(T,tCouloirQ1,tCouloirQ1+1.4)):0,{lueur:lu?1:0});
      plombierLmp3E(c,30,705,1.15,{T,cle:false});
      const [xr,yr]=ptLmp3(-120,1.12); c.fillStyle='#fcc419'; c.fillRect(xr-14,555,28,yr-555);
      c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(xr-34,505,68,64,12); c.fill(); c.stroke();
      c.fillStyle='#e67700'; c.beginPath(); c.arc(xr,537,14,0,7); c.fill();
      if(enR){ for(let k=0;k<6;k++){ const t=tGrands1+k*(tPas1+.6-tGrands1)/6; pasCouloirLmp3E(c,ZM3[k],ZM3[k+1],entreE(T,t,t+.25)); } }
      if(lu){ bandeauE(c,230,80,300,110,1); ecrire(c,`6${NBp3}m`,230,84,80*zz(T,tSix1),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=km){ /* le kilomètre : la camionnette sur la route du magasin */
      c.fillStyle='#d0ebff'; c.fillRect(-170,0,1396,720); c.fillStyle='#8ce99a'; c.fillRect(-170,380,1396,340);
      c.fillStyle='#868e96'; c.fillRect(-170,470,1396,150); c.fillStyle='#f8f9fa'; for(let x=-160;x<1226;x+=150) c.fillRect(x,538,80,12);
      c.fillStyle='#ffe8cc'; c.strokeStyle='#495057'; c.lineWidth=4; c.fillRect(820,220,300,250); c.strokeRect(820,220,300,250);
      c.fillStyle='#1971c2'; c.fillRect(820,220,300,60); ecrire(c,'magasin',970,252,44,'#fff');
      c.fillStyle='#a5d8ff'; c.fillRect(850,310,100,90); c.fillStyle='#8a5a2b'; c.fillRect(990,340,90,130);
      const u=douxE(entreE(T,tCamion3-.2,fin('03-km')+.8));
      if(T>=tCamion3-.2) camionnetteLmp3E(c,100+500*u,600,260);
      if(T>=tKm3){ bandeauE(c,400,110,300,120,1); ecrire(c,`8${NBp3}km`,400,114,88*zz(T,tKm3),CRAIE.ok);
        etiquetteME(c,'il faut une voiture : km',400,300,54,{z:zz(T,tKm3),fond:'#fff4e6'}); }
      tab.maj(); return; }

    if(T>=mm){ /* le mètre : le tuyau aussi long que la pièce */
      salleBainsLmp3E(c,{fenetre:false});
      c.fillStyle='#868e96'; c.fillRect(-40,0,40,720); c.fillRect(1100,0,40,720);
      const u=douxE(entreE(T,tTuyau2,tTuyau2+1));
      tuyauLmp3E(c,0,1100*u,600,40,{lueur:T>=tM2?1:0});
      if(T>=tPiece2){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.setLineDash([16,10]); c.beginPath(); c.moveTo(0,520); c.lineTo(1100,520); c.stroke(); c.setLineDash([]); }
      if(T>=tM2){ bandeauE(c,528,110,300,120,1); ecrire(c,`3${NBp3}m`,528,114,88,CRAIE.ok);
        etiquetteME(c,'grand comme une pièce : m',528,300,54,{z:zz(T,tM2),fond:'#fff4e6'}); }
      tab.maj(); return; }

    if(T>=cm){ /* le centimètre : la petite vis tient sur une règle */
      c.fillStyle='#e3fafc'; c.fillRect(-170,0,1396,720);
      const P=150, x0=230;
      if(T>=tRegle1) regleME(c,x0,400,P,{n:4,z:zz(T,tRegle1),cases:T>=tCm1?[[0,2,entreE(T,tCm1,tCm1+.5)]]:[]});
      if(T>=tVis1){ visLmp3E(c,x0,x0+2*P,340,80); }
      if(T>=tRegle1){ repereME(c,x0,290,400); repereME(c,x0+2*P,290,400); }
      if(T>=tCm1){ etiquetteME(c,`2${NBp3}cm`,x0+P,170,70,{z:zz(T,tCm1)}); etiquetteME(c,'tient sur une règle : cm',528,660,54,{z:zz(T,tCm1),fond:'#fff4e6'}); }
      tab.maj(); return; }

    /* la salle de bains en travaux : Hugo, sa caisse, le tuyau, la vis */
    salleBainsLmp3E(c);
    tuyauLmp3E(c,0,520,640,34);
    caisseOutilsLmp3E(c,210,600,190);
    plombierLmp3E(c,860,705,1.4,{T,tend:T>=tMesure0?1:0});
    if(T>=tMesure0) visLmp3E(c,1000,1070,400,30);
    if(T>=tUnite0){ etiquetteME(c,'cm ?',140,380,56,{z:zz(T,tUnite0)}); etiquetteME(c,'m ?',360,380,56,{z:zz(T,tUnite0+.15)}); etiquetteME(c,'km ?',580,380,56,{z:zz(T,tUnite0+.3)}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Hugo mesure'),qa('le long couloir'),qa('de la maison.'),qa('Quelle unité'),qa(`choisit-il${NBp3}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBp3}!`)];
  qb('Question !'); const phrase2=[qb('Et ce petit joint,'),qb(`dans sa main${NBp3}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBp3}!`)];
  ra(`Réponse C${NBp3}!`); const rep1=[ra('Un couloir,'),ra("c'est plusieurs"),ra(`grands pas${NBp3}:`),ra('six mètres.')];
  rb(`Réponse A${NBp3}!`); const rep2=[rb(`Il tient sur une règle${NBp3}:`),rb('deux centimètres.')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le centimètre',tqa('A'),tqa('centimètre')],['le kilomètre',tqa('B'),tqa('kilomètre')],['le mètre',tqa('C'),tqa('mètre')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le centimètre',tqb('A'),tqb('centimètre')],['le mètre',tqb('B'),tqb('mètre')],['le kilomètre',tqb('C'),tqb('kilomètre')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('00-accroche')-.3,'Quelle<br>unité ?');
  return { clips,FIN,titre:'Les tuyaux du plombier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cm,mm,km,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e et 3e relectures : 30 px d'air avant la case A, sur la carte de question ET de réponse */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      /* la bonne réponse grossit un peu (1,05 au plus, au lieu de 1,14) : elle reste dans la carte */
      { const Qb=questions.find(q=>T>=A[q.rc]&&T<q.finR); let zb=1; if(Qb){ const tr=T-A[Qb.rc]; if(tr>=Qb.tBon) zb=1+.05*Math.sin(Math.min(1,(tr-Qb.tBon)/.8)*Math.PI); }
        document.documentElement.style.setProperty('--zbon',zb); }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<cm) T>=tUnite0?g.reflechit():g.montre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
