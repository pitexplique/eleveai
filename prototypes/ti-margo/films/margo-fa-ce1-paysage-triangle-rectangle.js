/* ============================================================
   Série Ti Margo, figures planes + angles CE1 — PAYSAGE 02 : « Les voiles de Gaspard » (micro ce1_figure_triangle_rectangle), 06/12/2026.
   Voix (« on continue » du 06/12) : manim/voix/margo-fa-ce1-triangle-rectangle-paysage.json.
   Gaspard (marinière, tablier de cuir, bonnet de marin, dé de cuir) coud des voiles à la main. Le coin de la voile = le coin d'une feuille :
   un angle droit ; l'équerre colle pile ; un triangle avec un angle droit = un triangle rectangle ; 3 côtés, 1 seul angle droit, les deux autres
   coins plus pointus (l'équerre ne colle pas : on voit le vide). Questions : quelle voile est un triangle rectangle → C (penchée) ;
   combien d'angles droits → A (1). Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* L'atelier au bord de l'eau : mur de planches, grande porte ouverte sur la mer (un petit bateau attend), plancher clair */
function atelierFa2PE(c,T,{porte=true}={}){ c.fillStyle='#e9d8bf'; c.fillRect(-170,-40,1396,560);
  c.strokeStyle='rgba(138,90,43,.22)'; c.lineWidth=3; for(let x=-170;x<1230;x+=74){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,520); c.stroke(); }
  if(porte){ c.fillStyle='#8a5a2b'; c.fillRect(756,40,320,440);
    const g=c.createLinearGradient(0,60,0,470); g.addColorStop(0,'#a5d8ff'); g.addColorStop(.55,'#d0ebff'); g.addColorStop(.56,'#339af0'); g.addColorStop(1,'#1971c2');
    c.fillStyle=g; c.fillRect(776,60,280,420);
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(let k=0;k<5;k++){ const y=320+k*30, x=800+(k*53)%160+Math.sin(T*1.5+k)*8; c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y); c.stroke(); }
    // le petit bateau qui attend : coque rouge, mât, voile blanche en triangle
    const b=Math.sin(T*1.8)*4; c.save(); c.translate(0,b);
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(830,300); c.lineTo(1010,300); c.lineTo(980,338); c.lineTo(860,338); c.closePath(); c.fill();
    c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.beginPath(); c.moveTo(905,300); c.lineTo(905,150); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(912,160); c.lineTo(912,290); c.lineTo(990,290); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle='#d9b38c'; c.fillRect(-170,500,1396,260); c.fillStyle='#b98b5e'; c.fillRect(-170,500,1396,12);
  c.strokeStyle='rgba(92,61,30,.2)'; c.lineWidth=3; for(let y=560;y<760;y+=56){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1230,y); c.stroke(); } }
/* Le fond calme des explications : le mur de planches clair, sans porte, et le plancher */
function fondFa2PE(c){ c.fillStyle='#f4ead9'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(138,90,43,.12)'; c.lineWidth=3; for(let x=-170;x<1230;x+=74){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,760); c.stroke(); } }
/* UNE VOILE (toile orange, coutures) : pts = ses coins ; les options passent à figureFA (lueurCotes, lueurSommets…) ; coul, trait */
function voileFa2PE(c,pts,{coul='#ffa94d',trait='#c2410c',lw=9,couture='rgba(156,54,10,.35)',...o}={}){ const n=pts.length, [gx,gy]=centreFA(pts);
  figureFA(c,pts,{coul,trait,lw,...o,lueurCotes:{},lueurSommets:{},numCotes:{},numSommets:{}});
  // les coutures : des lignes parallèles au côté 0, dans la voile
  const a=pts[0], b=pts[1], L=Math.hypot(b[0]-a[0],b[1]-a[1])||1, ux=(b[0]-a[0])/L, uy=(b[1]-a[1])/L;
  c.save(); c.beginPath(); c.moveTo(...pts[0]); for(let i=1;i<n;i++) c.lineTo(...pts[i]); c.closePath(); c.clip();
  c.strokeStyle=couture; c.lineWidth=3; c.setLineDash([12,8]);
  for(let d=-900;d<900;d+=52){ const px=gx-uy*d, py=gy+ux*d; c.beginPath(); c.moveTo(px-ux*900,py-uy*900); c.lineTo(px+ux*900,py+uy*900); c.stroke(); }
  c.setLineDash([]); c.restore();
  return figureFA(c,pts,{coul:null,trait,lw,...o}); }
/* Gaspard, le voilier : bonnet de marin bleu, barbe, marinière, tablier de cuir, pantalon bleu ; (x, yBas) = les pieds ;
   la main droite tient la grosse aiguille (dé de cuir dans la paume), elle monte et descend quand il coud ; renvoie la pointe de l'aiguille */
function gaspardFa2PE(c,x,yBas,s=1,{T=0,coud=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642', mv=Math.sin(T*7)*16*coud;
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,0,70,12,0,0,7); c.fill();
  c.fillStyle='#1c3d6e'; c.fillRect(-30,-135,24,125); c.fillRect(6,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-18,38,18,6); c.roundRect(2,-18,40,18,6); c.fill();
  // le bras gauche, le long du corps
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(-36,-232); c.lineTo(-50,-170); c.lineTo(-42,-118); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-42,-110,12,0,7); c.fill();
  // la marinière (rayures bleues) et le tablier de cuir
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-254,92,152,16); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.roundRect(-46,-254,92,152,16); c.clip(); c.fillStyle='#1c7ed6'; for(let y=-240;y<-100;y+=20) c.fillRect(-46,y,92,8); c.restore();
  c.fillStyle='#8d5524'; c.strokeStyle='#5c3d1e'; c.beginPath(); c.roundRect(-36,-196,72,150,10); c.fill(); c.stroke();
  c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-196); c.lineTo(-18,-250); c.moveTo(30,-196); c.lineTo(18,-250); c.stroke();
  c.fillStyle='#6b3f17'; c.beginPath(); c.roundRect(-22,-150,44,30,5); c.fill();
  // la tête : barbe, œil, sourire, bonnet de marin
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-290,36,0,7); c.fill();
  c.fillStyle='#4a2c12'; c.beginPath(); c.arc(4,-280,34,.05*Math.PI,.95*Math.PI); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.ellipse(10,-268,14,7,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(14,-296,4,5,0,0,7); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(10,-272,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#1c3d6e'; c.beginPath(); c.arc(0,-306,38,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.fillRect(-40,-312,80,14);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(0,-346,9,0,7); c.fill();
  // le bras droit, tendu vers la voile, la main qui coud (avec le dé de cuir), l'aiguille
  const hx=112, hy=-120+mv;
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.beginPath(); c.moveTo(36,-232); c.lineTo(78,-176); c.lineTo(hx-10,hy-6); c.stroke();
  c.strokeStyle='#1c7ed6'; c.lineWidth=5; for(const [px,py] of [[52,-212],[64,-196]]){ c.beginPath(); c.moveTo(px-8,py+6); c.lineTo(px+8,py-6); c.stroke(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(hx,hy,14,0,7); c.fill();
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(hx+2,hy+4,8,0,7); c.fill();
  c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(hx+4,hy-4); c.lineTo(hx+34,hy+40); c.stroke();
  c.restore(); return [x+(hx+34)*s,yBas+(hy+40)*s]; }
/* Un papier blanc de cahier (la feuille qu'on pose dans le coin) : coin bas-gauche en (x, y), largeur w, hauteur h */
function feuilleFa2PE(c,x,y,w,h,{alpha=1}={}){ c.save(); c.globalAlpha=alpha; c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(x+8,y-h+8,w,h);
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.fillRect(x,y-h,w,h); c.strokeRect(x,y-h,w,h);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=y-h+34;k<y-10;k+=26){ c.beginPath(); c.moveTo(x+6,k); c.lineTo(x+w-6,k); c.stroke(); }
  c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x+40,y-h+4); c.lineTo(x+40,y-4); c.stroke(); c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreFa2PE(c,L,x,y,{ok=0,z=1}={}){ if(z<=0) return; const r=34*Math.min(1.15,z); halo_FA(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
/* Un coin pointu, marqué d'un arc pâle (S = le sommet, vers P et vers Q) */
function arcPointuFa2PE(c,S,P,Q,{r=56,coul='rgba(134,142,150,.55)'}={}){ const a1=Math.atan2(P[1]-S[1],P[0]-S[0]), a2=Math.atan2(Q[1]-S[1],Q[0]-S[0]);
  let d=a2-a1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  c.fillStyle=coul; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,a1,a1+d,d<0); c.closePath(); c.fill(); }

FILMS['triangle-rectangle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.705,'01-coin':6.52,'02-equerre':9.08,'03-un-seul':7.26,'04-question':9.06,'04b-reponse':9.26,
    '05-question':12.33,'05b-reponse':6.44,'06-appris':7.835,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-coin':1.2,'02-equerre':1.2,'03-un-seul':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cn,eq,us,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #cq[style*="64px"]{margin-bottom:30px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tGasp0=m0('Gaspard'), tVoiles0=m0('voiles'), tCoud0=m0('coud'), tBeauc0=m0('Beaucoup'), tTri0=m0('triangles');
  const m1=(w,n=1)=>mot('01-coin',w,n), tCoin1=m1('coin'), tFeuille1=m1('feuille'), tAngle1=m1('angle');
  const m2=(w,n=1)=>mot('02-equerre',w,n), tEq2=m2('équerre'), tColle2=m2('colle'), tUn2=m2('Un'), tTri2=m2('triangle',2);
  const m3=(w,n=1)=>mot('03-un-seul',w,n), tTrois3=m3('trois'), tUn3=m3('un',2), tAutres3=m3('autres'), tPointus3=m3('pointus');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuelle=mq1('Quelle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1r=mr1('C'), tEq1r=mr1("L'équerre"), tColle1r=mr1('colle'), tA1r=mr1('A'), tB1r=mr1('B');
  const mq2=(w,n=1)=>mot('05-question',w,n), tComb=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2r=mr2('A'), tUn2r=mr2('Un'), tCoins2r=mr2('coins');
  const mA=(w,n=1)=>mot('06-appris',w,n), tTriA=mA('triangle'), tTroisA=mA('trois'), tUnA=mA('un',2), tVerifA=mA('vérifie'), tCoinA=mA('coin');
  const finTitre=tGasp0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', JAUNE='#ffd43b', BLANC='#f8f9fa';
  /* la grande voile des explications : angle droit en B (en bas à gauche), A en haut, C à droite */
  const VA=[200,100], VB=[200,650], VC=[700,650], VOILE=[VA,VB,VC];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const P=[[70,260],[70,610],[380,610]];
      if(T>=tTriA-.2){ voileFa2PE(c,P,{z:zoom(T,tTriA-.2,.45),lw:8,lueurSommets:{1:T>=tUnA?1:0},lueurCotes:T>=tTroisA&&T<tUnA?{0:1,1:1,2:1}:{}});
        ecrire(c,'triangle rectangle',450,250,56*zoom(T,tTriA-.2,.4),JAUNE,'left'); }
      if(T>=tTroisA) ecrire(c,'3 côtés',450,350,52*zoom(T,tTroisA,.4),BLANC,'left');
      if(T>=tUnA) ecrire(c,'1 angle droit',450,430,52*zoom(T,tUnA,.4),CRAIE.r1,'left');
      if(T>=tVerifA) ecrire(c,`je vérifie avec l'équerre`,450,530,52*zoom(T,tVerifA,.4),BLANC,'left');
      if(T>=tCoinA-.2) equerreFA(c,70,610,{a:0,sens:1,L1:200,L2:150,z:zoom(T,tCoinA-.2,.45),lueurCoin:1});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : combien d'angles droits ? une voile triangle rectangle */
      fondFa2PE(c); const enR=T>=r2, P=[[80,100],[80,600],[470,600]];
      voileFa2PE(c,P,{lueurSommets:{1:enR&&T>=tUn2r?1:0},lueurCotes:enR&&T>=tUn2r&&T<tCoins2r?{0:.8,1:.8}:{}});
      if(enR&&T>=tCoins2r){ arcPointuFa2PE(c,P[0],P[1],P[2]); arcPointuFa2PE(c,P[2],P[0],P[1]); figureFA(c,P,{coul:null,trait:'#c2410c',lw:9,lueurSommets:{1:1}}); }
      if(enR&&T>=tUn2r) etiquetteME(c,'1 angle droit',262,666,44,{z:zoom(T,tUn2r,.45),coul:ROSE,lueur:T<tCoins2r?1:0});
      if(!enR&&T>=tComb) rondNombreE(c,'?',340,230,54,{z:zoom(T,tComb,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : A pointue, B plate, C triangle rectangle penché */
      fondFa2PE(c); const enR=T>=r1;
      /* trois voiles GRANDES : A haute et pointue, B large au coin très ouvert (penchée), C le triangle rectangle penché */
      const PA=[[52,42],[-48,322],[152,322]], PB=[[198,282],[492,187],[296,141]], PC=triRectPtsFA(150,615,300,215,20);
      voileFa2PE(c,PA); voileFa2PE(c,PB); voileFa2PE(c,PC,{lueurSommets:{0:enR&&T>=tColle1r?1:0}});
      lettreFa2PE(c,'A',52,367,{ok:0}); lettreFa2PE(c,'B',346,305,{ok:0}); lettreFa2PE(c,'C',305,685,{ok:enR&&T>=tC1r?1:0});
      if(enR&&T>=tEq1r-.2) equerreFA(c,PC[0][0],PC[0][1],{a:20,sens:1,L1:200,L2:150,z:zoom(T,tEq1r-.2,.45),lueurCoin:T>=tColle1r?1:0});
      if(enR&&T>=tColle1r) marqueFA(c,60,590,true,{s:56,u:entreE(T,tColle1r,tColle1r+.5)});
      if(enR&&T>=tA1r) marqueFA(c,52,237,false,{s:50,u:entreE(T,tA1r,tA1r+.4)});
      if(enR&&T>=tB1r) marqueFA(c,329,212,false,{s:50,u:entreE(T,tB1r,tB1r+.4)});
      if(!enR&&T>=tQuelle) rondNombreE(c,'?',455,645,46,{z:zoom(T,tQuelle,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=us){ /* un seul angle droit : 3 côtés, 1 angle droit ; l'équerre ne colle pas dans les deux autres coins */
      fondFa2PE(c);
      const l3=T>=tTrois3&&T<tUn3?1:0;
      voileFa2PE(c,VOILE,{lueurCotes:{0:l3,1:l3,2:l3},lueurSommets:{1:T>=tUn3&&T<tAutres3?1:0}});
      if(T>=tTrois3) etiquetteME(c,'3 côtés',760,220,60,{z:zoom(T,tTrois3,.45),coul:ROSE,lueur:l3});
      if(T>=tUn3) etiquetteME(c,'1 angle droit',760,330,60,{z:zoom(T,tUn3,.45),coul:ROSE,lueur:T<tAutres3?1:0});
      if(T>=tAutres3&&T<tPointus3) equerreFA(c,VA[0],VA[1],{a:-90,sens:1,L1:230,L2:170,z:zoom(T,tAutres3,.4)});
      if(T>=tPointus3) equerreFA(c,VC[0],VC[1],{a:180,sens:-1,L1:230,L2:170,z:zoom(T,tPointus3,.4)});
      if(T>=tAutres3+.3) marqueFA(c,VA[0]+70,VA[1]-40,false,{s:50,u:entreE(T,tAutres3+.3,tAutres3+.7)});
      if(T>=tPointus3+.3) marqueFA(c,VC[0]+80,VC[1]-200,false,{s:50,u:entreE(T,tPointus3+.3,tPointus3+.7)});
      tab.maj(); return; }

    if(T>=eq){ /* l'équerre colle pile dans le coin : un triangle avec un angle droit = un triangle rectangle */
      fondFa2PE(c); voileFa2PE(c,VOILE,{lueurSommets:{1:T>=tColle2?1:0}});
      if(T>=tEq2-.3) equerreFA(c,VB[0],VB[1],{a:0,sens:1,L1:320,L2:240,z:zoom(T,tEq2-.3,.45),lueurCoin:T>=tColle2?1:0});
      if(T>=tColle2) marqueFA(c,120,700-80,true,{s:56,u:entreE(T,tColle2,tColle2+.5)});
      if(T>=tUn2) ecrire(c,'un triangle avec un angle droit',715,290,40*zoom(T,tUn2,.4),'#212529');
      if(T>=tTri2) etiquetteME(c,'triangle rectangle',700,180,66,{z:zoom(T,tTri2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=cn){ /* le coin de la voile, comme le coin d'une feuille : un angle droit */
      fondFa2PE(c); voileFa2PE(c,VOILE,{lueurSommets:{1:T>=tCoin1?1:0}});
      if(T>=tFeuille1-.2){ const v=douxE(entreE(T,tFeuille1-.2,tFeuille1+.6)); feuilleFa2PE(c,VB[0]+160*(1-v),VB[1]-160*(1-v),200,260,{alpha:Math.min(1,v*2)});
        if(v>=1) halo_FA(c,VB[0],VB[1],40,1); }
      if(T>=tAngle1) etiquetteME(c,'angle droit',720,240,66,{z:zoom(T,tAngle1,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    /* l'atelier : Gaspard coud une voile à la main ; des voiles en triangle au mur */
    atelierFa2PE(c,T);
    const lT=T>=tTri0?1:0, lV=T>=tVoiles0&&T<tCoud0?.8:0;
    voileFa2PE(c,[[400,90],[400,410],[590,410]],{lw:7,lueurCotes:{0:lT,1:lT,2:lT}});
    voileFa2PE(c,[[690,110],[610,420],[730,420]],{lw:7,coul:'#ffe066',trait:'#e67700',lueurCotes:{0:lT,1:lT,2:lT}});
    const SOL=[[300,548],[300,700],[820,700]];
    voileFa2PE(c,SOL,{lw:7,coul:'#fff4e6',trait:'#adb5bd',couture:'rgba(134,142,150,.4)',lueurCotes:{0:lV,1:lV,2:lV}});
    const coud=T>=tCoud0-.3&&T<tBeauc0?1:0;
    const pt=gaspardFa2PE(c,130,700,1.3,{T,coud});
    // les points de couture déjà faits, le long du bord de la voile, et le fil qui part de l'aiguille
    const nb=Math.floor(6*douxE(entreE(T,tCoud0-.3,tBeauc0)));
    c.strokeStyle='#c92a2a'; c.lineWidth=4; for(let k=0;k<nb;k++){ const y=690-k*24; c.beginPath(); c.moveTo(294,y); c.lineTo(310,y-10); c.stroke(); }
    c.beginPath(); c.moveTo(pt[0],pt[1]); c.quadraticCurveTo(pt[0]+30,pt[1]+60,306,690-Math.max(0,nb-1)*24-10); c.stroke();
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quelle voile est'),qa(`un triangle rectangle${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb(`Combien d'angles`),qb('droits a un'),qb(`triangle rectangle${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const svgTri=pts=>`<svg width="190" height="96" viewBox="0 0 190 96" style="vertical-align:middle"><polygon points="${pts}" fill="#ffa94d" stroke="#c2410c" stroke-width="6" stroke-linejoin="round"/></svg>`;
  const svgA=svgTri('95,6 66,90 124,90'), svgB=svgTri('10,89 180,34 67,7'), svgC=svgTri('62,90 168,52 32,8');
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[svgA,tqa('A'),tqa('A')],[svgB,tqa('B'),tqa('B')],[svgC,tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1r,'C !']],
      reponse:[ra(`L'équerre colle pile`),ra('dans un coin'),ra('de la voile C,'),ra('même penchée.'),ra('Les voiles A et B'),ra(`n'ont pas`),ra(`d'angle droit.`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['1',tqb('A'),tqb('un',2)],['3',tqb('B'),tqb('trois')],['2',tqb('C'),tqb('deux')]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],
      reponse:[rb('Un seul angle droit.'),rb('Les deux autres coins'),rb('sont plus pointus.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-equerre')-.3,'Le triangle<br>rectangle');
  return { clips,FIN,titre:'Les voiles de Gaspard',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cn,eq,us,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.12;  /* 06/12 : fin, le poing gauche de Ti Margo ne touche plus le bord gauche (la fin est un cut : pas de transition) */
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
