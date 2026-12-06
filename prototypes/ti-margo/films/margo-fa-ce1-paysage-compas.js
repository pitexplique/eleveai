/* ============================================================
   Série Ti Margo, figures planes + angles CE1 (lot 6) — PAYSAGE 09 : « Les tonneaux du tonnelier » (micro ce1_figure_compas), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-compas-paysage.json.
   Victor, le tonnelier (tablier de cuir, casquette, maillet), trace le fond rond d'un tonneau sur une planche avec un grand compas de bois.
   Le compas : deux branches, la pointe qui pique, la mine qui dessine ; je pique au centre, je tourne sans bouger la pointe et sans changer l'écartement ;
   tous les points du cercle sont à la même distance du centre (3 cm, l'écartement du compas).
   Q1 : où piquer la pointe ? A au centre, B sur le cercle, C n'importe où → A. Q2 : compas écarté de 4 cm, cercle de centre O, B sur le cercle ;
   de O jusqu'à B ? A 8 cm, B 2 cm, C 4 cm → C. Pas de « rayon » ni de « diamètre » ; pas de crochets.
   Dessins communs : compasFA, cercleFA (tracé au fil de la voix), coteFA. Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier : le mur en planches claires, le sol */
function atelierFa9PE(c){ c.fillStyle='#ecd5ae'; c.fillRect(-170,-40,1396,540);
  c.strokeStyle='rgba(138,90,43,.25)'; c.lineWidth=3; for(let x=-170;x<1226;x+=70){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,500); c.stroke(); }
  c.fillStyle='#9c6b3f'; c.fillRect(-170,500,1396,300); c.fillStyle='#86592f'; c.fillRect(-170,500,1396,12);
  c.strokeStyle='rgba(60,35,15,.25)'; c.lineWidth=3; for(let y=550;y<800;y+=50){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); } }
/* Les cercles de fer accrochés au mur (3 anneaux sur un clou) */
function cerclesFerFa9PE(c,x,y){ c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,7,0,7); c.fill();
  [[0,78,70],[10,92,82],[-8,66,60]].forEach(([dx,ry,rx])=>{ c.strokeStyle='#343a40'; c.lineWidth=11; c.beginPath(); c.ellipse(x+dx,y+ry,rx,ry*.92,0,0,7); c.stroke();
    c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=3; c.beginPath(); c.ellipse(x+dx,y+ry,rx-3,ry*.92-3,0,Math.PI*1.1,Math.PI*1.6); c.stroke(); }); }
/* Les planches courbées (douelles) posées contre le mur */
function douellesFa9PE(c,x,yBas){ ['#c08552','#b5763a','#ca8a50','#a5703f'].forEach((cl,k)=>{ const bx=x+k*34;
  c.fillStyle=cl; c.beginPath(); c.moveTo(bx,yBas); c.quadraticCurveTo(bx-30,yBas-150,bx+8,yBas-300); c.lineTo(bx+40,yBas-300); c.quadraticCurveTo(bx+2,yBas-150,bx+32,yBas); c.closePath(); c.fill();
  c.strokeStyle='rgba(60,35,15,.4)'; c.lineWidth=2.5; c.stroke(); }); }
/* UN TONNEAU debout : (cx, yBas) = milieu du bas ; w × h ; le dessus (le FOND rond) est une ellipse ; lueurFond l'éclaire ; lueur = halo de tout le tonneau */
function tonneauFa9PE(c,cx,yBas,w,h,{lueurFond=0,lueur=0}={}){ const yH=yBas-h, rx=w*.42, ry=w*.13;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(cx,yBas-h/2,w*.68,h*.62,0,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(cx+10,yBas+4,rx*1.05,ry,0,0,7); c.fill();
  const corps=()=>{ c.beginPath(); c.moveTo(cx-rx,yBas); c.quadraticCurveTo(cx-w*.6,yBas-h/2,cx-rx,yH); c.lineTo(cx+rx,yH); c.quadraticCurveTo(cx+w*.6,yBas-h/2,cx+rx,yBas); c.closePath(); };
  corps(); c.fillStyle='#b5763a'; c.fill();
  c.save(); corps(); c.clip(); c.strokeStyle='rgba(60,35,15,.35)'; c.lineWidth=3;
  for(let k=-3;k<=3;k++){ const xx=cx+k*w*.13; c.beginPath(); c.moveTo(xx*.98+cx*.02,yBas); c.quadraticCurveTo(cx+k*w*.17,yBas-h/2,xx*.98+cx*.02,yH); c.stroke(); }
  c.fillStyle='rgba(255,255,255,.12)'; c.fillRect(cx-w*.3,yH,w*.12,h);
  for(const f of [.12,.3,.7,.88]){ const yy=yBas-h*f, bulge=1-Math.pow((f-.5)*2,2)*.3; c.fillStyle='#343a40'; c.fillRect(cx-w*.6,yy-9,w*1.2,18);
    c.fillStyle='rgba(255,255,255,.18)'; c.fillRect(cx-w*.6,yy-9,w*1.2,4); void bulge; }
  c.restore();
  /* le fond rond (dessus) */
  if(lueurFond>0){ c.fillStyle=`rgba(255,212,59,${.8*Math.min(1,lueurFond)})`; c.beginPath(); c.ellipse(cx,yH,rx+16,ry+14,0,0,7); c.fill(); }
  c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(cx,yH,rx,ry,0,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=7; c.stroke();
  c.strokeStyle='rgba(90,50,20,.35)'; c.lineWidth=2; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(cx+k*rx*.36,yH-ry*.9*Math.sqrt(1-Math.pow(k*.36,2))); c.lineTo(cx+k*rx*.36,yH+ry*.9*Math.sqrt(1-Math.pow(k*.36,2))); c.stroke(); } }
/* L'établi (plateau en haut à yT) et la grande planche posée debout dessus : x, y, w, h */
function etabliFa9PE(c,x0,x1,yT,yBas){ c.fillStyle='#8a5a2b'; c.fillRect(x0+16,yT+20,24,yBas-yT-20); c.fillRect(x1-40,yT+20,24,yBas-yT-20);
  c.fillStyle='#7a4e24'; c.fillRect(x0+16,yBas-80,x1-x0-32,16);
  c.fillStyle='#a5703f'; c.fillRect(x0,yT,x1-x0,24); c.fillStyle='#c08552'; c.fillRect(x0,yT,x1-x0,8); }
function plancheFa9PE(c,x,y,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-20,y-20,w+40,h+40,22); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+9,y+10,w,h); c.fillStyle='#f3dcb5'; c.fillRect(x,y,w,h);
  c.strokeStyle='rgba(166,112,63,.35)'; c.lineWidth=2.5; for(let k=1;k<6;k++){ const yy=y+k*h/6; c.beginPath(); c.moveTo(x,yy); c.bezierCurveTo(x+w*.3,yy-8,x+w*.7,yy+10,x+w,yy-2); c.stroke(); }
  c.strokeStyle='#c08552'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* Le fond calme des explications et des questions : l'établi sombre, une grande planche claire */
function fondFa9PE(c){ c.fillStyle='#7a4e24'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(40,20,5,.25)'; c.lineWidth=3; for(let y=-20;y<760;y+=56){ c.beginPath(); c.moveTo(-170,y); c.quadraticCurveTo(528,y+12,1226,y); c.stroke(); }
  plancheFa9PE(c,-40,0,1120,680); }
/* VICTOR, le tonnelier, debout, tourné vers la gauche : casquette, barbe, chemise bleue, tablier de CUIR, maillet dans la main droite ;
   main = [x, y] où va sa main gauche (le haut du compas) */
function victorFa9PE(c,x,yBas,{main=null,T=0,s=1}={}){ const PEAU='#c68642';
  c.save(); c.translate(x,yBas); c.scale(s,s);
  /* jambes, chaussures */
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-50,-230,44,222,14); c.roundRect(6,-230,44,222,14); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.roundRect(-62,-24,58,26,10); c.roundRect(2,-24,58,26,10); c.fill();
  /* le corps : chemise, tablier de cuir */
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-74,-440,148,236,38); c.fill();
  c.fillStyle='#8b5a2b'; c.beginPath(); c.roundRect(-60,-390,120,300,14); c.fill(); c.fillStyle='#6f4518'; c.fillRect(-40,-260,80,44);
  c.strokeStyle='#6f4518'; c.lineWidth=8; c.beginPath(); c.moveTo(-50,-388); c.lineTo(-32,-434); c.moveTo(50,-388); c.lineTo(32,-434); c.stroke();
  c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=3; c.setLineDash([8,8]); c.strokeRect(-52,-382,104,284); c.setLineDash([]);
  /* bras droit (de son côté droit = à droite de l'image) : le maillet */
  const b=Math.sin(T*2)*3;
  c.strokeStyle='#4dabf7'; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(58,-410); c.lineTo(84,-320); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=24; c.beginPath(); c.moveTo(84,-320); c.lineTo(82,-246+b); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(76,-250+b,12,120); c.fillStyle='#a5703f'; c.beginPath(); c.roundRect(52,-146+b,60,40,8); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(82,-246+b,16,0,7); c.fill();
  /* la tête : casquette, barbe */
  c.fillStyle=PEAU; c.fillRect(-16,-470,32,36); c.beginPath(); c.arc(-4,-506,50,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(-4,-496,48,.1*Math.PI,.9*Math.PI); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(-8,-494,24,11,0,0,7); c.fill();
  c.strokeStyle='#5c2e0e'; c.lineWidth=4; c.beginPath(); c.arc(-10,-494,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-26,-514,6,0,7); c.arc(12,-514,6,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(-4,-532,50,Math.PI,2*Math.PI); c.fill(); c.fillRect(-70,-536,72,12);
  c.restore();
  /* bras gauche : vers le compas */
  if(main){ const S=[x-58*s,yBas-410*s], [hx,hy]=main, mx=(S[0]+hx)/2, my=(S[1]+hy)/2+50;
    c.strokeStyle='#4dabf7'; c.lineWidth=30; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...S); c.lineTo(mx,my); c.stroke();
    c.strokeStyle=PEAU; c.lineWidth=24; c.beginPath(); c.moveTo(mx,my); c.lineTo(hx,hy); c.stroke();
    c.fillStyle=PEAU; c.beginPath(); c.arc(hx,hy,18,0,7); c.fill(); } }
/* Un point marqué sur la planche (rouge) avec son halo */
function pointFa9PE(c,x,y,{v=1,lueur=0,coul='#c92a2a',r=12}={}){ if(!(v>0)) return; halo_FA(c,x,y,r*2.8,lueur); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r*Math.min(1.1,v),0,7); c.fill(); }
/* Un trait du centre vers un point (u = tracé) */
function traitFa9PE(c,A,B,u,{coul='#e67700',lw=8,pointille=false,lueur=0}={}){ if(!(u>0)) return; u=Math.min(1,u); const P=[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];
  c.save(); c.lineCap='round';
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=lw+18; c.beginPath(); c.moveTo(...A); c.lineTo(...P); c.stroke(); }
  if(pointille) c.setLineDash([16,12]); c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(...A); c.lineTo(...P); c.stroke(); c.restore(); }

FILMS['compas']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.115,'01-compas':5.93,'02-tracer':9.425,'03-meme-distance':7.34,'04-question':13.92,'04b-reponse':6.375,
    '05-question':22.93,'05b-reponse':9.385,'06-appris':10.735,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compas':1.2,'02-tracer':1.2,'03-meme-distance':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,tr,md,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local (comme aux épisodes 01, 03, 05, 06, 08) : zone visible ≈ x −10..1040, y 20..640 */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:42px!important;line-height:1.05;} body.repFa9P #carte .q{margin-bottom:36px;} body.repFa9P2 #carte .q{font-size:40px!important;} #carte .ligne{display:block;} body.qFa9P2 #carte .q{font-size:36px!important;margin-bottom:30px;} body.qFa9P2 #carte .choix{font-size:44px!important;min-height:62px;}'; /* 06/12 18 h 45 : carte question Q2 plus basse (bas ≤ 1030 avec « Mets pause ») */ document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVictor0=m0('Victor'), tTonnelier0=m0('tonnelier'), tTonneaux0=m0('tonneaux'), tPour0=m0('Pour'), tFond0=m0('fond'),
    tTrace0=m0('trace'), tGrand0=m0('grand'), tCompas0=m0('compas');
  const m1=(w,n=1)=>mot('01-compas',w,n), tCompas1=m1('compas'), tBranches1=m1('branches'), tPointe1=m1('pointe'), tPique1=m1('pique'), tMine1=m1('mine'), tDessine1=m1('dessine');
  const m2=(w,n=1)=>mot('02-tracer',w,n), tPique2=m2('pique'), tCentre2=m2('centre'), tTourne2=m2('tourne'), tSans2=m2('sans'), tSans22=m2('sans',2), tEcart2=m2("l'écartement");
  const m3=(w,n=1)=>mot('03-meme-distance',w,n), tPoints3=m3('points'), tCercle3=m3('cercle'), tMeme3=m3('même'), tTrois3=m3('trois'), tComme3=m3('comme'), tEcart3=m3("l'écartement");
  const mq1=(w,n=1)=>mot('04-question',w,n), tPointeQ1=mq1('pointe'), tAQ1=mq1('A'), tBQ1=mq1('B'), tCQ1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tPointe1R=mr1('pointe'), tCentre1R=mr1('centre'), tEt1R=mr1('et'), tBouge1R=mr1('bouge'), tTrace1R=mr1('tracé');
  const mq2=(w,n=1)=>mot('05-question',w,n), tEcarteQ2=mq2('écarte'), tQuatreQ2=mq2('quatre'), tTraceQ2=mq2('trace'), tOQ2=mq2('O'), tBQ2=mq2('B'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tB2=mr2('B'), tCercle2=mr2('cercle'), tMeme2=mr2('même'), tMine2=mr2('mine'), tQuatre2=mr2('Quatre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPiqueA=mA('pique'), tCentreA=mA('centre'), tTourneA=mA('tourne'), tEcartA=mA("l'écartement"), tTousA=mA('Tous'), tMemeA=mA('même');
  const finTitre=tVictor0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a', VERT='#2b8a3e';
  const pol=(cx,cy,e,a)=>[cx+Math.cos(a*Math.PI/180)*e,cy-Math.sin(a*Math.PI/180)*e];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const icone=(t,y,k)=>{ if(T<t) return; const z=zoom(T,t,.4); c.save(); c.translate(80,y); c.scale(z,z);
        c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=5; c.beginPath(); c.arc(0,0,46,0,7); c.stroke();
        c.fillStyle='#ff6b6b'; c.beginPath(); c.arc(0,0,8,0,7); c.fill();
        if(k===1){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(46,0); c.stroke();
          c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(23,-60); c.lineTo(46,0); c.stroke(); }
        if(k===2){ c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.lineCap='round'; for(const a of [30,150,260]){ const [x,yy]=pol(0,0,46,a); c.beginPath(); c.moveTo(0,0); c.lineTo(x,yy); c.stroke(); } }
        c.restore(); };
      icone(tPiqueA,250,0); icone(tTourneA,410,1); icone(tTousA,560,2);
      if(T>=tPiqueA) ecrire(c,'je pique la pointe',190,225,50*zoom(T,tPiqueA,.4),CRAIE.blanc,'left');
      if(T>=tCentreA) ecrire(c,'au centre',190,290,50*zoom(T,tCentreA,.4),CRAIE.jaune,'left');
      if(T>=tTourneA) ecrire(c,'je tourne sans changer',190,385,50*zoom(T,tTourneA,.4),CRAIE.blanc,'left');
      if(T>=tEcartA) ecrire(c,`l'écartement`,190,450,50*zoom(T,tEcartA,.4),CRAIE.jaune,'left');
      if(T>=tTousA) ecrire(c,`tous les points${NBSP}:`,190,535,50*zoom(T,tTousA,.4),CRAIE.blanc,'left');
      if(T>=tMemeA) ecrire(c,'même distance du centre',190,600,50*zoom(T,tMemeA,.4),CRAIE.jaune,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : compas écarté de 4 cm, cercle de centre O, B sur le cercle ; de O jusqu'à B ? */
      fondFa9PE(c); const enR=T>=r2, O=[270,385], E=175, aB=30, B=pol(...O,E,aB);
      /* le grand compas : il s'écarte (4 cm), puis il trace ; ensuite il laisse la place au petit compas d'en haut */
      const uC=enR?1:entreE(T,tTraceQ2,tOQ2+.2);
      if(enR||T>=tTraceQ2) cercleFA(c,...O,E,{trait:'#1864ab',lw:8,u:uC,depart:0,centre:enR||T>=tOQ2,nomCentre:'O',taille:46,
        lueur:enR&&T>=tCercle2&&T<tMeme2?1:0,lueurCentre:enR&&T>=tMeme2&&T<tMine2?1:0});
      if(!enR){ const al=T<tOQ2+.4?1:1-entreE(T,tOQ2+.4,tOQ2+.9);
        if(T>=tEcarteQ2&&al>0){ c.save(); c.globalAlpha=al; compasFA(c,...O,E,{a:360*uC,h:130,z:zoom(T,tEcarteQ2,.45)});
          c.restore(); } }
      /* le petit compas d'en haut, avec son écartement de 4 cm (la donnée reste écrite) */
      const tPetit=tOQ2+.5;
      if(enR||T>=tPetit){ const z=enR?1:zoom(T,tPetit,.45); compasFA(c,24,180,120,{a:0,h:80,z}); }
      /* « 4 cm » : écrit au mot « quatre », il RESTE à sa place pendant le tracé, puis glisse jusqu'au petit compas */
      if(enR||T>=tQuatreQ2){ const g=enR?1:douxE(entreE(T,tOQ2+.4,tOQ2+.9)), L=(a,b)=>a+(b-a)*g;
        coteFA(c,L(O[0],24),L(O[1],180),L(O[0]+E,144),180*g+O[1]*(1-g),`4${NBSP}cm`,{dec:L(-46,-40),taille:L(44,40),vis:enR||T>=tOQ2?1:zoom(T,tQuatreQ2,.45),coul:ROSE}); }
      if(enR||T>=tBQ2){ pointFa9PE(c,...B,{v:enR?1:zoom(T,tBQ2,.4),lueur:enR&&T>=tB2&&T<tCercle2?1:0});
        const [lx,ly]=pol(...O,E+44,aB); rondNombreE(c,'B',lx,ly,30,{z:enR?1:zoom(T,tBQ2,.45),coul:ROUGE,fond:'rgba(255,255,255,.95)'}); }
      if(!enR){ if(T>=tCombienQ2){ traitFa9PE(c,O,B,entreE(T,tCombienQ2,tCombienQ2+.6),{pointille:true});
          const [mx,my]=[(O[0]+B[0])/2,(O[1]+B[1])/2]; rondNombreE(c,'?',mx-30,my-48,36,{z:zoom(T,tCombienQ2+.4,.5),coul:ORANGE}); }
        tab.maj(); return; }
      /* la réponse : le compas se repose, la pointe en O, la mine tombe pile sur B ; 4 cm */
      if(T>=tMeme2){ c.save(); c.globalAlpha=.95; compasFA(c,...O,E,{a:aB,h:130,z:zoom(T,tMeme2,.45),lueurMine:T>=tMine2?1:0}); c.restore(); }
      if(T>=tQuatre2){ traitFa9PE(c,O,B,1,{coul:ROSE,lw:7,lueur:1}); coteFA(c,...O,...pol(...O,E-80,aB),`4${NBSP}cm`,{dec:-92,taille:46,vis:zoom(T,tQuatre2,.45),coul:ROSE,lueur:1}); }
      if(T>=tMeme2) etiquetteME(c,'même distance',270,610,38,{z:zoom(T,tMeme2,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : une planche, un cercle à tracer (pointillés), son centre marqué ; A au centre, B sur le cercle, C n'importe où */
      fondFa9PE(c); const enR=T>=r1, O=[275,347], E=190, PB=pol(...O,E,45), PC=[190,272];
      const zq=enR?1:zoom(T,q1+.2,.45);
      if(zq>0){ c.save(); c.globalAlpha=Math.min(1,zq); c.setLineDash([14,12]); c.strokeStyle='rgba(73,80,87,.6)'; c.lineWidth=5; c.beginPath(); c.arc(...O,E,0,7); c.stroke(); c.restore();
        c.fillStyle='#212529'; c.beginPath(); c.arc(...O,10*Math.min(1,zq),0,7); c.fill(); }
      const uC=enR?entreE(T,tEt1R,tTrace1R+.5):0;
      if(enR) cercleFA(c,...O,E,{trait:'#1864ab',lw:9,u:uC,depart:0,centre:true,lueurCentre:T>=tCentre1R?1:0});
      /* les trois endroits */
      const lettre=(l,P,t,dx,dy,k)=>{ if(T<t&&!enR) return; const v=enR?1:zoom(T,t,.45), bon=k===0, gris=enR&&!bon;
        c.save(); if(gris) c.globalAlpha=1-.6*entreE(T,tA1,tA1+.4);
        if(k>0) pointFa9PE(c,...P,{v,r:10,coul:'#e8590c'});
        rondNombreE(c,l,P[0]+dx,P[1]+dy,36,{z:v,coul:enR&&bon?VERT:'#e8590c',fond:'rgba(255,255,255,.95)'}); c.restore(); };
      lettre('A',O,tAQ1,-48,48,0); lettre('B',PB,tBQ1,44,-36,1); lettre('C',PC,tCQ1,30,-42,2);
      if(enR&&T>=tPointe1R){ const K=compasFA(c,...O,E,{a:360*uC,h:115,z:zoom(T,tPointe1R,.45),lueurPointe:T>=tCentre1R?1:0}); void K; }
      if(!enR){ if(T>=tPointeQ1) rondNombreE(c,'?',450,120,42,{z:zoom(T,tPointeQ1,.5),coul:ORANGE}); tab.maj(); return; }
      if(T>=tCentre1R&&T<tBouge1R) etiquetteME(c,'au centre',275,610,42,{z:zoom(T,tCentre1R,.45),coul:VERT});
      if(T>=tBouge1R) etiquetteME(c,'elle ne bouge plus',275,610,40,{z:zoom(T,tBouge1R,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=md){ /* tous les points du cercle : même distance du centre, 3 cm, comme l'écartement du compas */
      fondFa9PE(c); const O=[520,390], E=200, ANG=[30,150,262], PTS=ANG.map(a=>pol(...O,E,a));
      cercleFA(c,...O,E,{trait:'#1864ab',lw:9,centre:true,lueur:T>=tCercle3&&T<tMeme3?1:0,lueurCentre:T>=tMeme3&&T<tTrois3?1:0});
      PTS.forEach((P,k)=>{ const tk=tPoints3+k*.18; if(T>=tk) pointFa9PE(c,...P,{v:zoom(T,tk,.4)}); });
      PTS.forEach((P,k)=>{ const tk=tMeme3+k*.25; if(T>=tk) traitFa9PE(c,O,P,entreE(T,tk,tk+.5),{lueur:k===0&&T>=tEcart3?1:0}); });
      if(T>=tEcart3){ c.save(); c.globalAlpha=.92; compasFA(c,...O,E,{a:ANG[0],h:120,z:zoom(T,tEcart3,.45)}); c.restore(); }
      PTS.forEach((P,k)=>{ const tk=tTrois3+k*.12; if(T>=tk) coteFA(c,...O,...P,`3${NBSP}cm`,{dec:-46,taille:42,vis:zoom(T,tk,.45),coul:ROSE}); });
      if(T>=tMeme3) etiquetteME(c,'même distance du centre',520,125,46,{z:zoom(T,tMeme3,.45),coul:VERT});
      if(T>=tComme3){ etiquetteME(c,`l'écartement`,850,548,38,{z:zoom(T,tComme3,.45),coul:ORANGE}); etiquetteME(c,'du compas',850,600,38,{z:zoom(T,tComme3,.45),coul:ORANGE}); }
      tab.maj(); return; }

    if(T>=tr){ /* je pique la pointe (le centre), puis je tourne doucement : la mine dessine le cercle, l'écartement ne change pas */
      fondFa9PE(c); const O=[520,420], E=190;
      const u=entreE(T,tTourne2,tEcart2+1.1), a=360*u;
      cercleFA(c,...O,E,{trait:'#1864ab',lw:9,u,depart:0,centre:T>=tCentre2-.1,lueurCentre:T>=tCentre2&&T<tTourne2?1:0});
      if(T>=tEcart2){ const M=pol(...O,E,a); traitFa9PE(c,O,M,1,{coul:ORANGE,lw:8,lueur:1}); }
      if(T>=tCentre2) etiquetteME(c,'le centre',O[0],O[1]+62,40,{z:zoom(T,tCentre2,.45),coul:ROUGE});
      compasFA(c,...O,E,{a,h:140,z:zoom(T,tr+.1,.45),lueurPointe:(T>=tPique2&&T<tCentre2)||(T>=tSans2&&T<tSans22)?1:0,lueurMine:T>=tTourne2&&T<tSans2?1:0});
      if(T>=tTourne2&&T<tSans2) etiquetteME(c,'je tourne',150,130,46,{z:zoom(T,tTourne2,.45),coul:BLEU});
      if(T>=tSans2){ etiquetteME(c,'sans bouger',172,130,44,{z:zoom(T,tSans2,.45),coul:ROUGE}); etiquetteME(c,'la pointe',172,200,44,{z:zoom(T,tSans2+.3,.45),coul:ROUGE}); }
      if(T>=tSans22){ etiquetteME(c,'sans changer',860,130,44,{z:zoom(T,tSans22,.45),coul:ORANGE}); etiquetteME(c,`l'écartement`,860,200,44,{z:zoom(T,tEcart2,.45),coul:ORANGE}); }
      tab.maj(); return; }

    if(T>=cp){ /* le compas en grand : deux branches, la pointe qui pique, la mine qui dessine */
      fondFa9PE(c); const Pp=[230,450], E=560, H=330, Mm=[Pp[0]+E,Pp[1]], tx=(Pp[0]+Mm[0])/2, ty=Pp[1]-H;
      if(T>=tBranches1&&T<tPointe1){ const v=.85*Math.min(1,entreE(T,tBranches1,tBranches1+.3)); c.strokeStyle=`rgba(255,212,59,${v})`; c.lineWidth=44; c.lineCap='round';
        c.beginPath(); c.moveTo(tx,ty); c.lineTo(...Pp); c.moveTo(tx,ty); c.lineTo(...Mm); c.stroke(); }
      if(T>=tDessine1) cercleFA(c,...Pp,E,{trait:'#343a40',lw:6,depart:0,u:.055*entreE(T,tDessine1,tDessine1+.9)});
      compasFA(c,...Pp,E,{a:0,h:H,z:zoom(T,cp+.1,.45),lueurPointe:T>=tPointe1&&T<tMine1?1:0,lueurMine:T>=tMine1?1:0});
      if(T>=tBranches1) etiquetteME(c,'2 branches',760,110,46,{z:zoom(T,tBranches1,.45),coul:'#495057'});
      if(T>=tPointe1) etiquetteME(c,'la pointe',Pp[0],Pp[1]+70,48,{z:zoom(T,tPointe1,.45),coul:ROUGE});
      if(T>=tPique1) etiquetteME(c,'qui pique',Pp[0],Pp[1]+140,40,{z:zoom(T,tPique1,.45),coul:'#495057'});
      if(T>=tMine1) etiquetteME(c,'la mine',Mm[0],Mm[1]+70,48,{z:zoom(T,tMine1,.45),coul:BLEU});
      if(T>=tDessine1) etiquetteME(c,'qui dessine',Mm[0],Mm[1]+140,40,{z:zoom(T,tDessine1,.45),coul:'#495057'});
      void tCompas1; tab.maj(); return; }

    /* l'accroche : l'atelier ; les cercles de fer au mur, les planches courbées, l'établi et la planche ; Victor trace le fond rond au grand compas ; un tonneau */
    atelierFa9PE(c);
    cerclesFerFa9PE(c,90,110); douellesFa9PE(c,10,610);
    etabliFa9PE(c,180,580,440,610);
    plancheFa9PE(c,205,150,360,295,{lueur:0});
    tonneauFa9PE(c,945,610,190,250,{lueurFond:T>=tFond0&&T<tTrace0?1:0,lueur:T>=tTonneaux0&&T<tPour0?1:0});
    const O=[385,305], E=118, u=entreE(T,tTrace0,tCompas0+.7), a=360*u;
    cercleFA(c,...O,E,{trait:'#343a40',lw:6,u,depart:0});
    const K=compasFA(c,...O,E,{a,h:85,lueurMine:T>=tTrace0&&T<tCompas0+.7?.8:0});
    victorFa9PE(c,735,610,{main:[K.tx+6,K.ty-22],T,s:.86});
    if(T>=tVictor0) etiquetteME(c,'Victor',900,125,48,{z:zoom(T,tVictor0,.45),coul:BLEU});
    if(T>=tTonnelier0) etiquetteME(c,'tonnelier',900,195,44,{z:zoom(T,tTonnelier0,.45),coul:'#8a5a2b'});
    if(T>=tFond0) etiquetteME(c,'le fond rond',924,296,32,{z:zoom(T,tFond0,.45),coul:ORANGE});
    if(T>=tGrand0) etiquetteME(c,'un grand compas',380,535,42,{z:zoom(T,tGrand0,.45),coul:'#495057'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Où Victor doit-il'),qa('piquer la pointe'),qa(`du compas${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Victor écarte son compas'),qb('de quatre centimètres,'),qb('et trace un cercle'),qb('de centre O.'),qb('Le point B'),qb('est sur le cercle.'),
    qb('Combien y a-t-il'),qb(`de O jusqu'à B${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['au centre',tqa('A'),tqa('centre')],['sur le cercle',tqa('B'),tqa('cercle')],[`n'importe où`,tqa('C'),tqa('où',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('La pointe va au centre,'),ra('et elle ne bouge plus'),ra('pendant tout le tracé.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`8${NBSP}cm`,tqb('A'),tqb('huit')],[`2${NBSP}cm`,tqb('B',3),tqb('deux')],[`4${NBSP}cm`,tqb('C'),tqb('quatre',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb(`B est sur le cercle${NBSP}:`),rb('il est à la même'),rb('distance du centre'),rb('que la mine du compas.'),rb('Quatre centimètres.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  const sv=`<svg width="400" height="250" viewBox="0 0 400 250" style="vertical-align:middle"><rect width="400" height="250" rx="16" fill="#f3dcb5"/>`+
    `<circle cx="150" cy="150" r="88" fill="none" stroke="#1864ab" stroke-width="9"/><circle cx="150" cy="150" r="8" fill="#212529"/>`+
    `<line x1="150" y1="150" x2="194" y2="40" stroke="#495057" stroke-width="10" stroke-linecap="round"/><line x1="194" y1="40" x2="238" y2="150" stroke="#495057" stroke-width="10" stroke-linecap="round"/>`+
    `<line x1="225" y1="118" x2="238" y2="150" stroke="#fab005" stroke-width="12" stroke-linecap="round"/><circle cx="194" cy="40" r="11" fill="#343a40"/></svg>`;
  miniPaysageE(outils,fin('02-tracer')-.3,`Tracer un cercle<br>${sv}`);
  return { clips,FIN,titre:'Les tonneaux du tonnelier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,tr,md,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repFa9P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); document.body?.classList?.toggle('repFa9P2',T>=r2&&T<ap); document.body?.classList?.toggle('qFa9P2',T>=q2&&T<r2); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
