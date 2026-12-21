/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 28 : « Les pots de miel de l'apicultrice » (notion « Ajouter et enlever »,
   micro gs_pb_ecart), 20/12/2026. Voix (« Go voix 66-74 et GS 24-31 » du 16/12) : manim/voix/margo-gs-ecart-paysage.json.
   Zoé est apicultrice, son frère Malo l'aide. Deux rangées de pots, l'une sous l'autre, qui partent du MÊME bord :
   un pot de Malo en face d'un pot de Zoé ; ceux qui restent tout seuls, ce sont ceux qu'il y a de plus.
   Q1 : Zoé huit, Malo cinq, combien de plus ? A 8, B 3, C 5 → B. Q2 : Malo quatre, Zoé trois de plus (caisse fermée) ? A 7, B 3, C 4 → A.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : caméra proche, dessins à gauche de la carte (x < 730).
   ============================================================ */
FILMS['ecart']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':15.925,'01-face':13.795,'02-moins':11.405,'03-question':19.525,'03b-reponse':21.125,'04-question':19.575,'04b-reponse':22.18,'05-appris':9.16,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-face':1.2,'02-moins':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tZoe2=m0('Zoé',2), tAb=m0('abeilles'), tMiel=m0('miel'), tMalo0=m0('Malo'), tPots0=m0('pots');
  const m1=m('01-face'), t6=m1('six'), tMalo1=m1('Malo'), t4=m1('quatre'), tMets=m1('mets'), tFace=m1('face'), tZoeF=m1('Zoé',2), tD1=m1('deux'), tD2=m1('deux',2);
  const m2=m('02-moins'), tManque=m2('manque'), tDm=m2('deux'), tDm2=m2('deux',2), tPl2=m2('plus'), tMo2=m2('moins',2), tMemes=m2('mêmes');
  const mq1=m('03-question'), tZq1=mq1('Zoé'), t8q=mq1('huit'), tMq1=mq1('Malo'), t5q=mq1('cinq'), tComb1=mq1('Combien');
  const mr1=m('03b-reponse'), tMetsR=mr1('mets'), tFaceR=mr1('face'), tSeulsR=mr1('seuls'), R1=[mr1('Un'),mr1('deux'),mr1('trois')], tTrois2=mr1('trois',2), tHuitR=mr1('Huit'), tCinqR=mr1('cinq');
  const mq2=m('04-question'), tMq2=mq2('Malo'), t4q2=mq2('quatre'), tZq2=mq2('Zoé'), t3q2=mq2('trois'), tComb2=mq2('Combien'), t4tete=mq2('quatre',2), tTete=mq2('tête');
  const mr2=m('04b-reponse'), t4r=mr2('quatre'), tComme=mr2('Malo'), tEnc3=mr2('trois'), tQ=mr2('quatre',2), R2=[mr2('cinq'),mr2('six'),mr2('sept')], tSept2=mr2('sept',2), tTroisF=mr2('trois',2), tQuatreF=mr2('quatre',3);
  const mA=m('05-appris'), tFaceA=mA('face'), tSeulsA=mA('seuls'), tPlusA=mA('plus');
  const finTitre=tZoe2-.3;

  /* ---------- dessins locaux (suffixe EC) ---------- */
  function prairieEC(c,{sol=600,soleil=false}={}){ const g=c.createLinearGradient(0,-200,0,sol); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
    if(soleil){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1090,80,52,0,7); c.fill(); }
    for(const [x,r,k] of [[60,360,'#b2f2bb'],[560,420,'#c3fae8'],[1120,360,'#b2f2bb']]){ c.fillStyle=k; c.beginPath(); c.ellipse(x,sol,r,r*.42,0,Math.PI,0); c.fill(); }
    c.fillStyle='#8ce99a'; c.fillRect(-200,sol,1456,700); c.fillStyle='#69db7c'; c.fillRect(-200,sol+60,1456,700);
    for(let k=0;k<30;k++){ const x=-180+((k*137)%1420), y=sol+14+((k*53)%110); c.fillStyle=['#fff','#f783ac','#ffd43b','#b197fc'][k%4]; for(let p=0;p<5;p++){ const a=p*1.2566; c.beginPath(); c.arc(x+Math.cos(a)*7,y+Math.sin(a)*7,6,0,7); c.fill(); } c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } }
  /* un pot de miel : (cx, yBas) = le milieu du dessous, w = la largeur ; saut = il bondit quand on le compte */
  /* le halo d'un pot : son contour, à peine plus grand que lui ; il ne touche ni le halo voisin, ni la planche */
  function haloPotEC(c,cx,yBas,w,h,m,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,l)})`; c.beginPath(); c.roundRect(cx-w/2-m,yBas-h-m,w+2*m,h+m,[w*.24+m,w*.24+m,8,8]); c.fill(); }
  function potEC(c,cx,yBas,w,{l=0,saut=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z), h=w*1.25; haloPotEC(c,cx,yBas-saut,w,h,w*.1,l);
    c.save(); c.translate(cx,yBas-saut); c.scale(k,k); const lw=Math.max(3,w*.045);
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,saut+2,w*.5,w*.07,0,0,7); c.fill();
    const g=c.createLinearGradient(-w/2,0,w/2,0); g.addColorStop(0,'#ffa94d'); g.addColorStop(.45,'#ffcd4d'); g.addColorStop(1,'#e8890c');
    c.fillStyle=g; c.strokeStyle='#9c5d00'; c.lineWidth=lw; c.beginPath(); c.roundRect(-w/2,-h*.8,w,h*.8,w*.2); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.roundRect(-w*.36,-h*.7,w*.1,h*.48,w*.05); c.fill();
    c.fillStyle='#fff9db'; c.strokeStyle='#c98a00'; c.lineWidth=lw*.6; c.beginPath(); c.ellipse(w*.06,-h*.4,w*.27,h*.15,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#f08c00'; c.lineWidth=lw*.7; c.beginPath(); for(let p=0;p<6;p++){ const a=p*Math.PI/3; c[p?'lineTo':'moveTo'](w*.06+Math.cos(a)*w*.1,-h*.4+Math.sin(a)*w*.1); } c.closePath(); c.stroke();
    c.fillStyle='#ffc34d'; c.strokeStyle='#9c5d00'; c.lineWidth=lw; c.beginPath(); c.roundRect(-w*.38,-h*.9,w*.76,h*.12,3); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; for(let p=-2;p<=2;p++){ c.beginPath(); c.arc(p*w*.18,-h*.88,w*.1,0,Math.PI); c.fill(); }
    c.beginPath(); c.roundRect(-w*.47,-h*1.0,w*.94,h*.13,w*.06); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const p of [-.28,0,.28]){ c.beginPath(); c.arc(p*w,-h*.935,w*.035,0,7); c.fill(); } c.restore(); }
  /* une place vide en pointillé (un pot qui manque) */
  function videEC(c,cx,yBas,w,{l=0,z=1}={}){ if(z<=0) return; const h=w*1.25; haloPotEC(c,cx,yBas,w,h,14,l); c.save(); c.translate(cx,yBas); c.scale(Math.min(1.12,z),Math.min(1.12,z));
    c.fillStyle='rgba(255,255,255,.45)'; c.strokeStyle='#e8590c'; c.lineWidth=Math.max(4,w*.05); c.setLineDash([w*.13,w*.1]); c.beginPath(); c.roundRect(-w/2,-h,w,h,w*.2); c.fill(); c.stroke(); c.setLineDash([]); c.restore(); }
  /* le trait qui relie un pot du bas à un pot du haut : il pousse vers le haut (u de 0 à 1) */
  function traitEC(c,x,yHaut,yBas,u){ if(u<=0) return; const y=yBas+(yHaut-yBas)*Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,y); c.stroke(); c.lineCap='butt';
    c.fillStyle='#e8590c'; c.beginPath(); c.arc(x,yBas,8,0,7); c.fill(); if(u>=1){ c.beginPath(); c.arc(x,yHaut,8,0,7); c.fill(); } }
  /* le présentoir : deux planches l'une sous l'autre */
  function presentoirEC(c,x0,x1,yH,yB,ep=24){ c.fillStyle='#8b4513'; c.strokeStyle='#5c2d0a'; c.lineWidth=4; for(const x of [x0+26,x1-26]){ c.beginPath(); c.rect(x-11,yH,22,900); c.fill(); c.stroke(); }
    for(const y of [yH,yB]){ c.fillStyle='#c0803e'; c.beginPath(); c.roundRect(x0,y,x1-x0,ep,5); c.fill(); c.stroke(); c.fillStyle='#d9a066'; c.fillRect(x0+3,y+3,x1-x0-6,ep*.3); } }
  /* la tête de Zoé (chapeau à voile) ou de Malo (casquette), dans un médaillon ; (x, y) = le centre de la tête */
  function teteEC(c,x,y,R,qui,{medaillon=false,l=0}={}){ const zoe=qui==='zoe';
    if(medaillon){ haloCT(c,x,y,R*1.55+12,R*1.55+12,l*1.4); c.fillStyle=zoe?'#fff9db':'#e7f5ff'; c.strokeStyle=zoe?'#f08c00':'#1c7ed6'; c.lineWidth=7; c.beginPath(); c.arc(x,y,R*1.55,0,7); c.fill(); c.stroke(); c.save(); c.beginPath(); c.arc(x,y,R*1.55-3,0,7); c.clip(); }
    const peau=zoe?'#f1c27d':'#8d5524';
    /* ses cheveux longs : une mèche de chaque côté du visage, rien sous le menton (sinon on dirait une barbe) */
    if(zoe){ c.fillStyle='#7a4a2a'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(x+g*R*.94,y+R*.12,R*.26,R*.86,-g*.06,0,7); c.fill(); } }
    if(medaillon){ c.fillStyle=zoe?'#f8f9fa':'#1c7ed6'; c.beginPath(); c.ellipse(x,y+R*1.9,R*1.3,R*.9,0,0,7); c.fill(); }
    c.fillStyle=peau; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    if(!zoe){ c.fillStyle='#1b1208'; c.beginPath(); c.arc(x,y-R*.12,R*1.03,Math.PI*1.08,Math.PI*1.92); c.fill(); }
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(x+g*R*.34,y-R*.04,R*.11,0,7); c.fill(); }
    c.strokeStyle='#c92a2a'; c.lineWidth=Math.max(2.5,R*.08); c.beginPath(); c.arc(x,y+R*.22,R*.36,.25,Math.PI-.25); c.stroke();
    c.fillStyle='rgba(255,120,120,.4)'; for(const g of [-1,1]){ c.beginPath(); c.arc(x+g*R*.58,y+R*.26,R*.15,0,7); c.fill(); }
    if(zoe){ /* le chapeau d'apicultrice et son voile fin */
      c.fillStyle='rgba(255,255,255,.28)'; c.strokeStyle='rgba(73,80,87,.45)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-R*1.42,y-R*.55); c.lineTo(x-R*1.2,y+R*1.15); c.quadraticCurveTo(x,y+R*1.45,x+R*1.2,y+R*1.15); c.lineTo(x+R*1.42,y-R*.55); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='rgba(73,80,87,.16)'; c.lineWidth=1.5; for(let k=-5;k<=5;k++){ c.beginPath(); c.moveTo(x+k*R*.26,y-R*.5); c.lineTo(x+k*R*.22,y+R*1.3); c.stroke(); }
      c.fillStyle='#f1e3c6'; c.strokeStyle='#a68a5b'; c.lineWidth=3; c.beginPath(); c.roundRect(x-R*.72,y-R*1.4,R*1.44,R*.92,[R*.5,R*.5,4,4]); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(x,y-R*.55,R*1.48,R*.26,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(x-R*.72,y-R*.78,R*1.44,R*.14); }
    else { c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4d8f'; c.lineWidth=3; c.beginPath(); c.arc(x,y-R*.32,R*1.02,Math.PI,0); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(x+R*.82,y-R*.36,R*.66,R*.16,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y-R*1.32,R*.14,0,7); c.fill(); }
    if(medaillon) c.restore(); }
  /* une personne entière (Zoé ou Malo) : (x, yBas) = les pieds ; marche = il marche ; objet(hx, hy) dessine ce qu'elle tient au bout du bras levé */
  function gensEC(c,x,yBas,s,qui,{bras=0,T=0,marche=0,caisse=false,objet=null}={}){ const zoe=qui==='zoe', haut=zoe?'#f8f9fa':'#1c7ed6', peau=zoe?'#f1c27d':'#8d5524', pas=marche?Math.sin(T*9)*12:0, dy=marche?-Math.abs(Math.sin(T*9))*6:0;
    c.save(); c.translate(x,yBas+dy*s); c.scale(s,s);
    c.fillStyle=zoe?'#dee2e6':'#495057'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.rect(-26+pas,-120,20,112); c.rect(6-pas,-120,20,112); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-32+pas,-12,30,12,5); c.roundRect(2-pas,-12,30,12,5); c.fill();
    c.fillStyle=haut; c.beginPath(); c.moveTo(-42,-290); c.lineTo(42,-290); c.lineTo(54,-112); c.lineTo(-54,-112); c.closePath(); c.fill(); c.stroke();
    if(zoe){ c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-286); c.lineTo(0,-116); c.stroke(); }
    const gant=zoe?'#ffe066':peau;
    if(caisse){ /* les deux bras tiennent la caisse devant lui */ c.strokeStyle=haut; c.lineWidth=18; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*40,-280); c.lineTo(g*62,-178); c.stroke(); } c.lineCap='butt'; }
    else { c.lineCap='round'; for(const [st,lw] of [['rgba(0,0,0,.35)',24],[haut,18]]){ c.strokeStyle=st; c.lineWidth=lw; c.beginPath(); c.moveTo(-40,-280); c.lineTo(-60,-180); c.stroke(); c.beginPath(); c.moveTo(40,-280); c.lineTo(62+30*bras,-190-80*bras); c.stroke(); } c.lineCap='butt';
      c.fillStyle=gant; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.arc(-60,-176,12,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(62+30*bras,-186-80*bras,12,0,7); c.fill(); c.stroke(); }
    c.restore(); teteEC(c,x,yBas+(dy-335)*s,44*s,qui);
    if(caisse){ const cy=yBas+(dy-150)*s, cw=170*s; for(let i=0;i<3;i++) potEC(c,x+(i-1)*cw*.33,cy-cw*.12,cw*.25); cagetteGS(c,x,cy+cw*.12,cw,cw*.3); c.fillStyle=peau; for(const g of [-1,1]){ c.beginPath(); c.arc(x+g*62*s,cy-cw*.06,11*s,0,7); c.fill(); } }
    if(objet) objet(x+(62+30*bras)*s,yBas+(dy-200-80*bras)*s); }
  /* une ruche de couleur : trois caisses empilées, un toit, un trou d'entrée */
  function rucheEC(c,x,yBas,w,coul){ const h=w*.36; c.fillStyle='#8b4513'; c.fillRect(x-w*.42,yBas-w*.18,w*.1,w*.18); c.fillRect(x+w*.32,yBas-w*.18,w*.1,w*.18);
    for(let k=0;k<3;k++){ const y=yBas-w*.18-(k+1)*h; c.fillStyle=k%2?coul:'#fff'; c.globalAlpha=1; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y,w,h,4); c.fill(); c.stroke(); if(k%2===0){ c.fillStyle=coul; c.globalAlpha=.55; c.fillRect(x-w/2+3,y+3,w-6,h-6); c.globalAlpha=1; } }
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w*.22,yBas-w*.18-h*.32,w*.44,h*.16,4); c.fill();
    const yt=yBas-w*.18-3*h; c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(x-w*.62,yt); c.lineTo(x,yt-w*.32); c.lineTo(x+w*.62,yt); c.closePath(); c.fill(); c.stroke(); }
  function abeilleEC(c,x,y,s,T,k=0){ c.save(); c.translate(x,y); c.scale(s,s); const b=Math.sin(T*40+k)*.5;
    c.fillStyle='rgba(255,255,255,.8)'; c.strokeStyle='rgba(73,80,87,.6)'; c.lineWidth=2; for(const g of [-1,1]){ c.save(); c.rotate(g*(.5+b*.4)); c.beginPath(); c.ellipse(g*6,-22,10,18,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#fcc419'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,0,24,16,0,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.ellipse(0,0,24,16,0,0,7); c.clip(); c.fillStyle='#212529'; for(const dx of [-12,0]) c.fillRect(dx-3,-18,7,36); c.restore();
    c.fillStyle='#212529'; c.beginPath(); c.arc(22,-3,10,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(25,-5,3.5,0,7); c.fill(); c.restore(); }
  /* la caisse fermée de Zoé (u = elle s'ouvre : le couvercle monte, la caisse s'efface) */
  function caisseEC(c,x0,x1,yBas,h,u=0){ if(u>=1) return; c.save(); c.globalAlpha=1-Math.max(0,(u-.35)/.65); const dy=-20*douxE(Math.min(1,u*1.6));
    c.fillStyle='#d9a066'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,yBas-h,x1-x0,h,8); c.fill(); c.stroke();
    c.strokeStyle='rgba(124,74,30,.6)'; c.lineWidth=4; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x0,yBas-h+k*h/3); c.lineTo(x1,yBas-h+k*h/3); c.stroke(); }
    c.lineWidth=7; for(const x of [x0+24,x1-24]){ c.beginPath(); c.moveTo(x,yBas-h); c.lineTo(x,yBas); c.stroke(); }
    c.fillStyle='#c0803e'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0-10,yBas-h-22+dy,x1-x0+20,24,6); c.fill(); c.stroke(); c.restore(); }

  /* ---------- mise en place ----------
     Scènes (caméra normale) : têtes à gauche, pots de x 174 à 1036, planches à y 330 et 630.
     Questions (caméra proche, visible x de -95 à 730) : têtes à x -40, pots de x 24 à 698, planches à y 330 et 640. */
  const XS=i=>258+i*140, WS=100, YSH=330, YSB=630, HX=84, HZ=255, HM=560, RS=46;
  const XQ=i=>86+i*87, WQ=66, YQH=330, YQB=640, QX=-24, QZ=282, QM=592, RQ=32, CPT=[582,102,56];
  const totaux=(c,T,nz,tz,nm,tm,{x,yz,ym,r},lz=0,lm=0)=>{ if(nz&&T>=tz) bulleNbGS(c,x,yz,nz,{r,z:Math.min(1.06,zoom(T,tz,.4)),lueur:lz,coul:'#e8590c'}); if(nm&&T>=tm) bulleNbGS(c,x,ym,nm,{r,z:Math.min(1.06,zoom(T,tm,.4)),lueur:lm}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* trois dessins : face à face ; les pots seuls allumés ; une caisse qui s'ouvre */ prairieEC(c,{sol:640});
      const P=[[8,'face'],[363,'seuls'],[718,'caisse']], lp=[T<tSeulsA-.4?1:0,T>=tSeulsA-.3&&T<tPlusA-.2?1:0,T>=tPlusA-.2?1:0];
      P.forEach(([x,k],j)=>{ c.fillStyle='#fff'; c.strokeStyle=lp[j]>0?'#fcc419':'#495057'; c.lineWidth=lp[j]>0?16:6; c.beginPath(); c.roundRect(x,150,330,524,26); c.fill(); c.stroke();
        c.fillStyle='#c0803e'; c.fillRect(x+16,396,298,16); c.fillRect(x+16,636,298,16); const X=i=>x+65+i*100;
        if(k==='caisse'){ /* la caisse ouverte : le couvercle penché derrière, trois pots qui dépassent */
          c.save(); c.translate(x+40,590); c.rotate(-.5); c.fillStyle='#c0803e'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(0,-22,250,24,6); c.fill(); c.stroke(); c.restore();
          for(let i=0;i<3;i++) potEC(c,X(i),630,78,{l:T>=tPlusA-.2?.8:0});
          c.fillStyle='#d9a066'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x+24,594,282,42,8); c.fill(); c.stroke(); c.lineWidth=7; for(const xx of [x+48,x+282]){ c.beginPath(); c.moveTo(xx,594); c.lineTo(xx,636); c.stroke(); } return; }
        for(let i=0;i<3;i++) potEC(c,X(i),396,78,{l:k==='seuls'&&i===2&&T>=tSeulsA-.3?1:0}); for(let i=0;i<2;i++){ potEC(c,X(i),636,78); traitEC(c,X(i),406,524,1); } });
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, n=enR?nbDitGS(T,R2):0, ouv=enR?entreE(T,r2+.2,r2+1.4):0; prairieEC(c,{sol:520}); presentoirEC(c,-150,1400,YQH,YQB);
      teteEC(c,QX,QZ,RQ,'zoe',{medaillon:true,l:T>=tZq2&&T<tComb2-.3&&!enR?.8:0}); teteEC(c,QX,QM,RQ,'malo',{medaillon:true,l:!enR&&T>=tMq2&&T<tZq2-.3||enR&&(T>=tComme-.2&&T<tEnc3-.3||T>=tQuatreF-.1)?.8:0});
      for(let i=0;i<4;i++) potEC(c,XQ(i),YQB,WQ,{z:enR?1:zoom(T,tMq2-.2+i*.12,.3),l:enR&&(T>=tComme-.2&&T<tEnc3-.3||T>=tQuatreF-.1)?.8:0});
      if(enR&&ouv>.35){ /* la caisse s'ouvre : sept pots, qui paraissent quand elle s'efface */ c.save(); c.globalAlpha=Math.min(1,(ouv-.35)/.5); for(let i=0;i<7;i++){ const dit=i>=4&&T>=R2[i-4]-.1, l=i<4?(T>=t4r-.2&&T<tEnc3-.3||T>=tQ-.1&&T<R2[0]-.3?.9:0):(T>=tEnc3-.1&&T<tQ-.3?.7:dit?(n===i-3&&T<tSept2-.2?1:.35):0)+(T>=tTroisF-.1&&T<tQuatreF-.3?.6:0);
          potEC(c,XQ(i),YQH,WQ,{l:Math.min(1,l),saut:i>=4?14*Math.max(0,Math.sin(Math.PI*entreE(T,R2[i-4]-.15,R2[i-4]+.35))):0}); }
        c.restore(); }
      if(enR){ for(let i=0;i<4;i++) traitEC(c,XQ(i),YQH+10,YQB-WQ*1.25-8,douxE(entreE(T,t4r-.1+i*.18,t4r+.3+i*.18))); }
      caisseEC(c,58,690,YQH,118,ouv);
      if(T>=t3q2&&ouv<1){ c.save(); c.globalAlpha=1-ouv; bulleNbGS(c,470,262,3,{r:44,z:zoom(T,t3q2,.4),coul:'#e8590c',lueur:!enR&&T<tComb2-.3?.8:0}); c.restore(); }
      totaux(c,T,0,0,4,t4q2,{x:QX,yz:153,ym:463,r:42});
      /* quatre dans ma tête : une copie du 4 de Malo s'envole dans la pensée */
      if(T>=t4tete){ const u=enR?1:douxE(entreE(T,tTete-.9,tTete)), P=[212,84,72,-20,60]; if(u<1) bulleNbGS(c,QX+(P[0]-QX)*u,463+(P[1]-463)*u-60*Math.sin(Math.PI*u),4,{r:42,lueur:.9});
        else penseeCT(c,P[0],P[1],P[2],4,P[3],P[4],{z:enR?1+.12*Math.max(0,1-Math.abs(T-tQ-.3)*3):zoom(T,tTete,.35)}); }
      if(!enR&&T>=tComb2) demandeCT(c,CPT[0],CPT[1],CPT[2],zoom(T,tComb2,.4));
      if(n) bulleNbGS(c,CPT[0],CPT[1],4+n,{r:CPT[2],z:zoom(T,T>=tSept2?tSept2:R2[n-1],.4),lueur:n===3&&T>=tSept2-.1&&T<tTroisF-.2?1:0});
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, n=enR?nbDitGS(T,R1):0; prairieEC(c,{sol:520}); presentoirEC(c,-150,1400,YQH,YQB);
      const lZ=enR&&T>=tHuitR-.1&&T<tCinqR-.3, lM=enR&&T>=tCinqR-.1;
      teteEC(c,QX,QZ,RQ,'zoe',{medaillon:true,l:lZ||!enR&&T>=tZq1&&T<tMq1-.3?.8:0}); teteEC(c,QX,QM,RQ,'malo',{medaillon:true,l:lM||!enR&&T>=tMq1&&T<tComb1-.3?.8:0});
      for(let i=0;i<8;i++){ const seul=i>=5, k=i-5, l=lZ?.7:!enR||!seul?0:T>=R1[k]-.1?(n===k+1&&T<tTrois2+1?1:.45):T>=tSeulsR-.2?.5:0;
        potEC(c,XQ(i),YQH,WQ,{z:enR?1:zoom(T,tZq1-.3+i*.1,.3),l,saut:seul&&enR?14*Math.max(0,Math.sin(Math.PI*entreE(T,R1[k]-.15,R1[k]+.35))):0}); }
      for(let i=0;i<5;i++){ potEC(c,XQ(i),YQB,WQ,{z:enR?1:zoom(T,tMq1-.2+i*.1,.3),l:lM?.7:0}); if(enR) traitEC(c,XQ(i),YQH+10,YQB-WQ*1.25-8,douxE(entreE(T,tMetsR-.1+i*.2,tMetsR+.3+i*.2))); }
      totaux(c,T,8,t8q,5,t5q,{x:QX,yz:153,ym:463,r:42},lZ?1:0,lM?1:0);
      if(!enR&&T>=tComb1) demandeCT(c,CPT[0],CPT[1],CPT[2],zoom(T,tComb1,.4));
      if(n) bulleNbGS(c,CPT[0],CPT[1],n,{r:CPT[2],z:zoom(T,T>=tTrois2?tTrois2:R1[n-1],.4),lueur:n===3&&T>=tTrois2-.1&&T<tHuitR-.2?1:0});
      tab.maj(); return; }
    /* les scènes : le présentoir de Zoé, six pots en haut, ceux de Malo en bas */
    prairieEC(c,{sol:520}); presentoirEC(c,182,1090,YSH,YSB);
    const enS2=T>=s2, al=enS2?1:douxE(entreE(T,tMets-.1,tFace+.4)), XM=i=>(254+i*138)*(1-al)+XS(i)*al;
    const deuxH=enS2?(T>=tPl2-.1&&T<tMemes+1.6?.9:0):(T>=tD1-.2?(T<tD2+1.2?1:.5):0), deuxB=enS2&&T>=tManque-.2?(T<tDm2+1.2||T>=tMo2-.1&&T<tMemes+1.6?.9:.35):0;
    teteEC(c,HX,HZ,RS,'zoe',{medaillon:true,l:!enS2&&T>=s1&&T<t6+.8?.8:0}); teteEC(c,HX,HM,RS,'malo',{medaillon:true,l:!enS2&&T>=tMalo1-.1&&T<t4+.8?.8:0});
    for(let i=0;i<6;i++) potEC(c,XS(i),YSH,WS,{z:enS2?1:zoom(T,s1+.05+i*.1,.3),l:i>=4?deuxH:0});
    for(let i=0;i<4;i++){ potEC(c,XM(i),YSB,WS,{z:enS2?1:zoom(T,tMalo1-.2+i*.12,.3)}); traitEC(c,XS(i),YSH+12,YSB-WS*1.25-10,enS2?1:douxE(entreE(T,tFace+.3+i*.25,tFace+.7+i*.25))); }
    if(enS2) for(let i=4;i<6;i++) videEC(c,XS(i),YSB,WS,{z:zoom(T,tManque-.2+(i-4)*.15,.4),l:deuxB});
    if(enS2&&T>=tMemes-.2){ c.strokeStyle='#e8590c'; c.lineWidth=8; c.setLineDash([18,12]); c.globalAlpha=Math.min(1,(T-tMemes+.2)*3); c.beginPath(); c.roundRect(XS(4)-WS*.5-22,YSH-WS*1.25-22,XS(5)-XS(4)+WS+44,YSB-YSH+WS*1.25+44,30); c.stroke(); c.setLineDash([]); c.globalAlpha=1; }
    totaux(c,T,6,t6,4,t4,{x:HX,yz:102,ym:410,r:50});
    if(!enS2&&T>=tD1) bulleNbGS(c,(XS(4)+XS(5))/2,94,2,{r:55,z:zoom(T,tD1,.4),lueur:T>=tD2-.1?1:0,coul:'#e8590c'});
    if(enS2&&T>=tDm) bulleNbGS(c,(XS(4)+XS(5))/2,424,2,{r:42,z:zoom(T,T>=tDm2?tDm2:tDm,.4),lueur:T>=tDm2-.1&&T<tDm2+1.2||T>=tMemes-.1?1:0,coul:'#e8590c'});
    if(T>=s1){ tab.maj(); return; }
    /* l'accroche : la prairie en fleurs, les ruches, les abeilles ; Zoé et son frère Malo qui porte des pots */
    { const c2=c; tab.effacer(); prairieEC(c2,{sol:600,soleil:true}); [[290,'#74c0fc'],[470,'#ffd43b'],[650,'#f783ac']].forEach(([x,k])=>rucheEC(c2,x,600,140,k));
      const nb=T>=tAb-.3?7:2; for(let k=0;k<nb;k++){ const z=k<2?1:Math.min(1,zoom(T,tAb-.3+(k-2)*.1,.4)); if(z<=0) continue; abeilleEC(c2,540+190*Math.sin(T*.7+k*.9),290+110*Math.sin(T*1.2+k*1.7),1.1*z,T,k); }
      const lev=T>=tMiel-.5?douxE(entreE(T,tMiel-.5,tMiel)):0; gensEC(c2,915,668,1.22,'zoe',{bras:lev,objet:lev>0?(hx,hy)=>potEC(c2,hx+6,hy+20,74,{l:T>=tMiel&&T<tMiel+1.4?.8:0}):null});
      const u=douxE(entreE(T,tMalo0-1.4,tMalo0+.2)); if(u>0) gensEC(c2,-160+320*u,680,1.06,'malo',{caisse:true,T,marche:u<1?1:0}); }
    tab.maj(); }

  const E=`…${NBSP}?`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:1,phrase:phraseCT(`🍯 ${E}`,[tComb1,tComb1+.6]),pause:phraseCT('👉',[mq1('Montre')]),
      choix:[[mainsSvgGS(8),mq1('huit',2)],[mainsSvgGS(3),mq1('trois')],[mainsSvgGS(5),mq1('cinq',2)]],reponse:phraseCT(`🍯${NBSP}${NBSP}3`,[R1[2]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:0,phrase:phraseCT(`🍯 ${E}`,[tComb2,tComb2+.6]),pause:phraseCT('💭',[tTete]),
      choix:[[mainsSvgGS(7),mq2('sept')],[mainsSvgGS(3),mq2('trois',2)],[mainsSvgGS(4),mq2('quatre',3)]],reponse:phraseCT(`🍯${NBSP}${NBSP}7`,[R2[2]])})];
  /* la miniature : six pots en haut, quatre en bas, en face ; aucune réponse de question */
  const potM=(x,y,w)=>{ const h=w*1.25; return `<g transform="translate(${x} ${y})" stroke="#9c5d00" stroke-width="5"><rect x="${-w/2}" y="${-h*.8}" width="${w}" height="${h*.8}" rx="${w*.2}" fill="#ffb938"/><rect x="${-w*.36}" y="${-h*.7}" width="${w*.1}" height="${h*.48}" rx="4" fill="rgba(255,255,255,.55)" stroke="none"/><ellipse cx="${w*.06}" cy="${-h*.4}" rx="${w*.27}" ry="${h*.15}" fill="#fff9db" stroke="#c98a00" stroke-width="3"/><rect x="${-w*.47}" y="${-h}" width="${w*.94}" height="${h*.14}" rx="6" fill="#e03131" stroke="#8f1d1d"/></g>`; };
  let miniS=''; for(let i=0;i<6;i++) miniS+=potM(150+i*150,214,110); for(let i=0;i<4;i++) miniS+=`<path d="M${150+i*150} 300 V228" stroke="#e8590c" stroke-width="9" stroke-linecap="round"/>`+potM(150+i*150,444,110);
  miniPaysageGS(outils,s2-.8,`Combien de${NBSP}plus${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="480" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#d0ebff"/><rect x="40" y="214" width="920" height="22" rx="6" fill="#c0803e" stroke="#5c2d0a" stroke-width="4"/><rect x="40" y="444" width="920" height="22" rx="6" fill="#c0803e" stroke="#5c2d0a" stroke-width="4"/>${miniS}</svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:"Les pots de miel de l'apicultrice",ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
