/* ============================================================
   Série Ti Margo, repérage + droites CE1 — PAYSAGE 10 : « Les piquets de la vigneronne » (micro ce1_droite_alignement_regle), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-alignement-paysage.json.
   Rose, la vigneronne (chapeau de paille, maillet), plante des piquets alignés. Alignés = une même droite passe par tous ;
   on vérifie avec la règle posée sur deux points ; dehors, une ficelle tendue. Questions : le piquet contre la ficelle → C ;
   le groupe aligné → A (B : le point du milieu un peu au-dessus ; C : un triangle). Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* La vigne en pente : ciel, colline, rangs de ceps sur leurs fils */
function vigneRd10PE(c,T,{rangs=true}={}){ const g=c.createLinearGradient(0,-40,0,300); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#fff3bf'); c.fillStyle=g; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1080,70,44,0,7); c.fill();
  c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(-170,330); c.quadraticCurveTo(500,150,1230,260); c.lineTo(1230,760); c.lineTo(-170,760); c.closePath(); c.fill();
  c.fillStyle='#c9a66b'; c.beginPath(); c.moveTo(-170,420); c.quadraticCurveTo(500,280,1230,360); c.lineTo(1230,760); c.lineTo(-170,760); c.closePath(); c.fill();
  if(!rangs) return;
  for(const [y0,s] of [[330,.6],[440,.8],[580,1]]){ c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.moveTo(-170,y0-60*s); c.lineTo(1230,y0-60*s-40); c.stroke();
    for(let x=-150;x<1230;x+=150*s){ const y=y0-(x+170)/1400*40; c.fillStyle='#8a5a2b'; c.fillRect(x-4*s,y-90*s,8*s,90*s);
      c.fillStyle='#2f9e44'; for(const [dx,dy,r] of [[-20,-70,26],[18,-76,24],[0,-96,22]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); }
      c.fillStyle='#7048e8'; c.beginPath(); c.arc(x+8*s,y-52*s,8*s,0,7); c.fill(); } } }
/* Le sol de la vigne vu d'un peu haut (pour les piquets plantés), terre brune à sillons */
function terreRd10PE(c){ c.fillStyle='#c9a66b'; c.fillRect(-170,-40,1396,800); c.strokeStyle='#b08850'; c.lineWidth=3;
  for(let y=0;y<760;y+=46){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1230,y-30); c.stroke(); }
  c.fillStyle='#a07a43'; for(let k=0;k<70;k++){ c.beginPath(); c.arc(-170+(k*211)%1396,(k*97)%760,4,0,7); c.fill(); } }
/* Un piquet de bois planté, sa base (là où il entre dans la terre) en (x, y) ; z = il s'enfonce (0 → 1) */
function piquetRd10PE(c,x,y,{h=150,z=1,lueur=0}={}){ if(z<=0) return; halo_RD(c,x,y-h/2,h*.45,lueur);
  const hh=h*Math.min(1,z); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x+6,y,18,6,0,0,7); c.fill();
  c.fillStyle='#a0703f'; c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.roundRect(x-9,y-hh,18,hh+4,3); c.fill(); c.stroke();
  c.fillStyle='#c08552'; c.beginPath(); c.ellipse(x,y-hh,9,4,0,0,7); c.fill(); }
/* Une ficelle tendue de (x1, y1) à (x2, y2), tracée au fil de u ; un petit piquet d'attache au bout */
function ficelleRd10PE(c,x1,y1,x2,y2,{u=1,lueur=0}={}){ if(u<=0) return; u=Math.min(1,u); const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u;
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.65*Math.min(1,lueur)})`; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  c.strokeStyle='#e03131'; c.lineWidth=2; c.setLineDash([4,8]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke(); c.setLineDash([]); }
/* Une feuille blanche posée sur une table en bois */
function feuilleRd10PE(c){ c.fillStyle='#c08552'; c.fillRect(-170,-40,1396,800); c.strokeStyle='#a0703f'; c.lineWidth=3;
  for(let y=20;y<760;y+=90){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1230,y+10); c.stroke(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(-10,26,1090,690); c.fillStyle='#fffdf5'; c.fillRect(-20,14,1090,690); }
/* Une règle transparente dont le BORD passe par (x1, y1) → (x2, y2) ; le corps est du côté cote (1 = à gauche du sens de marche, à l'écran au-dessus pour un bord qui va vers la droite) ;
   dep = de combien elle dépasse aux deux bouts ; u (0 → 1) : elle se pose (glisse et devient opaque) ; lueurBord éclaire le bord (recopié de regleFgE du CP) */
function regleRd10PE(c,x1,y1,x2,y2,{w=64,cote=1,dep=70,u=1,lueurBord=0}={}){ if(u<=0) return; const v=douxE(Math.min(1,u));
  const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, nx=uy*cote, ny=-ux*cote, off=(1-v)*-60;
  c.save(); c.globalAlpha=v; c.translate(x1-ux*dep+nx*-off,y1-uy*dep+ny*-off); c.transform(ux,uy,nx,ny,0,0);
  const LL=L+2*dep; c.fillStyle='rgba(255,236,153,.72)'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.rect(0,0,LL,w); c.fill(); c.stroke();
  c.strokeStyle='rgba(166,92,0,.85)'; c.lineWidth=2.5; for(let k=0;k*16<LL-4;k++){ const h=k%5===0?w*.38:w*.2; c.beginPath(); c.moveTo(4+k*16,0); c.lineTo(4+k*16,h); c.stroke(); }
  if(lueurBord>0){ c.strokeStyle=`rgba(255,212,59,${lueurBord})`; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(LL,0); c.stroke(); }
  c.restore(); }
/* Rose, la vigneronne : chapeau de paille, chemise rouge à carreaux, salopette bleue, bottes ; un maillet levé ; (x, yBas) = les pieds */
function vigneronneRd10PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#1c3d6e'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-32,-50,30,50,6); c.roundRect(2,-50,30,50,6); c.fill();
  const hd=[96,-214+8*Math.sin(T*2.2)];
  c.strokeStyle='#e03131'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-66,-178); c.lineTo(-40,-142); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(let k=-36;k<44;k+=18){ c.beginPath(); c.moveTo(k,-250); c.lineTo(k,-104); c.stroke(); c.beginPath(); c.moveTo(-42,-236+k+36); c.lineTo(42,-236+k+36); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(-36,-196,72,96,10); c.fill(); c.stroke();
  c.lineWidth=6; c.strokeStyle='#1c7ed6'; c.beginPath(); c.moveTo(-28,-196); c.lineTo(-24,-248); c.moveTo(28,-196); c.lineTo(24,-248); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-284,4,5,0,0,7); c.ellipse(12,-284,4,5,0,0,7); c.fill();
  c.strokeStyle='#3b1d08'; c.lineWidth=3; c.beginPath(); c.arc(0,-270,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-270,9,22,0,0,7); c.ellipse(30,-270,9,22,0,0,7); c.fill();
  /* le chapeau de paille */
  c.fillStyle='#f2c94c'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-306,70,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-34,-346,68,42,[18,18,4,4]); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-34,-318,68,9);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-40,-142,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  /* le maillet */
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(hd[0],hd[1]+16); c.lineTo(hd[0],hd[1]-60); c.stroke();
  c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(hd[0]-30,hd[1]-86,60,32,6); c.fill();
  c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd10PE(c,L,x,y,{ok=0,z=1,r=32}={}){ if(z<=0) return; r*=Math.min(1.15,z); halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
/* Un petit écart qui clignote entre un point et la ligne (en rouge, pointillés) */
function ecartRd10PE(c,x1,y1,x2,y2,T){ const a=.5+.5*Math.sin(T*9); c.save(); c.strokeStyle=`rgba(224,49,49,${.4+.6*a})`; c.lineWidth=5; c.setLineDash([6,6]);
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.restore(); }
/* Le projeté d'un point P sur la droite (A, B) */
const projRd10=(P,A,B)=>{ const dx=B[0]-A[0], dy=B[1]-A[1], t=((P[0]-A[0])*dx+(P[1]-A[1])*dy)/(dx*dx+dy*dy); return [A[0]+dx*t,A[1]+dy*t]; };

FILMS['alignement']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.87,'01-aligne':4.365,'02-regle':13.41,'03-ficelle':8.345,'04-question':12.0,'04b-reponse':9.125,
    '05-question':9.495,'05b-reponse':11.68,'06-appris':9.77,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aligne':1.2,'02-regle':1.2,'03-ficelle':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,al,rg,fi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:44px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRose0=m0('Rose'), tPiq0=m0('piquets'), tAl0=m0('alignés');
  const m1=(w,n=1)=>mot('01-aligne',w,n), tAl1=m1('alignés'), tLigne1=m1('ligne'), tTous1=m1('tous');
  const m2=(w,n=1)=>mot('02-regle',w,n), tPose2=m2('pose'), tPoints2=m2('points'), tTouche2=m2('touche'), tAl2=m2('alignés'), tSinon2=m2('Sinon'), tNon2=m2('non'),
    tOeil2=m2("L'œil"), tRegle2=m2('règle',3);
  const m3=(w,n=1)=>mot('03-ficelle',w,n), tPetite3=m3('petite'), tTend3=m3('tend'), tPiq3=m3('piquets'), tPlante3=m3('plante'), tContre3=m3('contre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTrois1q=mq1('troisième'), tAq=mq1('A'), tBq=mq1('B'), tCq=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1r=mr1('C'), tFic1r=mr1('ficelle'), tAl1r=mr1('alignés'), tA1r=mr1('A'), tEcart1r=mr1('écartés');
  const mq2=(w,n=1)=>mot('05-question',w,n), tGroupe2q=mq2('groupe'), tA2q=mq2('A'), tB2q=mq2('B'), tC2q=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2r=mr2('A'), tRegle2r=mr2('règle'), tB2r=mr2('B'), tDessus2r=mr2('au-dessus'), tC2r=mr2('C'), tTri2r=mr2('triangle');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAlA=mA('alignés'), tDroiteA=mA('droite'), tReglA=mA('règle'), tDeuxA=mA('deux'), tRegardeA=mA('regarde'), tTroisA=mA('troisième');
  const finTitre=tRose0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#e03131', JAUNE='#ffd43b', BLANC='#f8f9fa';

  /* 02 : deux trios, l'un aligné, l'autre pas (le 3e est 34 px sous la droite) */
  const T1=[[60,470],[250,380],[440,290]], T2=[[600,470],[790,380],[980,324]];
  /* 04 : les piquets (bases), la ficelle et les trois places */
  const K1=[60,640], K2=[230,540], dK=[K2[0]-K1[0],K2[1]-K1[1]], FIN_F=[K1[0]+dK[0]*2.3,K1[1]+dK[1]*2.3];
  const QC=[K1[0]+dK[0]*1.95,K1[1]+dK[1]*1.95], QA=[230,370], QB=[420,545], LET=[[230,302],[420,615],[QC[0]-72,QC[1]-6]];
  /* 05 : trois groupes de trois points, en pente douce (05/12 : le point du milieu de B 15 px plus haut, l'écart se voit projeté ; la mini du choix B suit) */
  const GR=[[[110,190],[270,145],[430,100]],[[110,410],[270,330],[430,320]],[[110,640],[270,530],[430,595]]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const R1=[[50,300],[180,250],[310,200]];
      if(T>=tAlA-.2){ R1.forEach(([x,y],k)=>pointRD(c,x,y,{r:18,coul:BLANC,z:zoom(T,tAlA-.2+k*.1,.45)}));
        ecrire(c,'alignés',380,210,62*zoom(T,tAlA,.4),JAUNE,'left'); }
      if(T>=tDroiteA){ segmentRD(c,20,312,340,188,{u:douxE(entreE(T,tDroiteA,tDroiteA+.6)),coul:CRAIE.r0,lw:5,bouts:false}); ecrire(c,'une même droite passe par tous',380,280,40*zoom(T,tDroiteA,.4),BLANC,'left'); }
      const R2=[[50,590],[180,540],[310,490]];
      if(T>=tReglA-.2){ R2.forEach(([x,y],k)=>pointRD(c,x,y,{r:k===2&&T>=tTroisA?22:18,coul:k===2&&T>=tTroisA?JAUNE:BLANC}));
        regleRd10PE(c,...R2[0],...R2[2],{u:entreE(T,tReglA-.2,tDeuxA+.3),dep:30,w:54,cote:-1,lueurBord:T>=tTroisA?.8:0});
        ecrire(c,'la règle sur deux points,',380,500,40*zoom(T,tReglA,.4),BLANC,'left'); }
      if(T>=tRegardeA) ecrire(c,'je regarde le troisième',380,565,40*zoom(T,tRegardeA,.4),JAUNE,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois groupes de points */
      feuilleRd10PE(c); const enR=T>=r2;
      GR.forEach((G,k)=>{ const L='ABC'[k], y=G[0][1];
        lettreRd10PE(c,L,40,y-60+(k===0?20:0),{ok:enR&&k===0&&T>=tA2r?1:0});
        G.forEach(([x,yy],i)=>pointRD(c,x,yy,{r:16,lueur:enR&&k===1&&i===1&&T>=tDessus2r?1:0}));
        const tR=[tRegle2r,tB2r,tC2r][k];
        if(enR&&T>=tR) regleRd10PE(c,...G[0],...G[2],{u:entreE(T,tR,tR+.6),dep:40,w:52,cote:-1,lueurBord:k===0&&T<tB2r?1:0});
        if(enR&&k===1&&T>=tDessus2r){ const p=projRd10(G[1],G[0],G[2]); ecartRd10PE(c,G[1][0],G[1][1]+16,p[0],p[1],T); }
        if(enR&&k===2&&T>=tTri2r){ c.strokeStyle=ROUGE; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(...G[0]); c.lineTo(...G[1]); c.lineTo(...G[2]); c.closePath(); c.stroke(); c.setLineDash([]); }
        });
      if(!enR&&T>=tGroupe2q) rondNombreE(c,'?',480,226,40,{z:zoom(T,tGroupe2q,.5),coul:ORANGE});
      if(enR&&T>=tA2r+.6&&T<tB2r) etiquetteME(c,'alignés',300,250,46,{z:zoom(T,tA2r+.6,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : où planter le troisième piquet ? */
      terreRd10PE(c); const enR=T>=r1;
      ficelleRd10PE(c,...K1,...FIN_F,{lueur:enR&&T>=tFic1r&&T<tA1r?1:0});
      /* 04/12 (relecture HD) : la ficelle est attachée à un caillou (un piquet ici se lisait comme un 3e piquet déjà planté) */
      c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(FIN_F[0]+6,FIN_F[1]+4,22,14,0,0,7); c.fill(); c.stroke();
      piquetRd10PE(c,...K1); piquetRd10PE(c,...K2);
      for(const [P,L,k] of [[QA,'A',0],[QB,'B',1],[QC,'C',2]]){
        const ok=enR&&k===2&&T>=tC1r;
        if(ok) piquetRd10PE(c,...P,{z:entreE(T,tC1r,tC1r+.5),lueur:T<tAl1r+.6?1:0});
        else { c.fillStyle='#5c3d1e'; c.beginPath(); c.ellipse(P[0],P[1],30,12,0,0,7); c.fill(); }
        lettreRd10PE(c,L,...LET[k],{ok:ok?1:0,r:36,z:!enR?zoom(T,[tAq,tBq,tCq][k],.5):1});
        if(enR&&k<2&&T>=tA1r){ const p=projRd10(P,K1,FIN_F); ecartRd10PE(c,...P,...p,T); } }
      if(!enR&&T>=tTrois1q) rondNombreE(c,'?',110,210,48,{z:zoom(T,tTrois1q,.5),coul:ORANGE});
      if(enR&&T>=tAl1r) etiquetteME(c,'alignés',140,690,46,{z:zoom(T,tAl1r,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=fi){ /* la ficelle tendue entre deux piquets, le troisième tout contre */
      terreRd10PE(c);
      const G1=[160,600], G2=[520,420], dG=[G2[0]-G1[0],G2[1]-G1[1]], G3=[G1[0]+dG[0]*1.9,G1[1]+dG[1]*1.9], Gf=[G1[0]+dG[0]*2.3,G1[1]+dG[1]*2.3];
      if(T<tTend3){ c.globalAlpha=.9; regleRd10PE(c,G1[0]+80,G1[1]-40,G1[0]+200,G1[1]-100,{dep:20,w:40}); c.globalAlpha=1;
        if(T>=tPetite3) etiquetteME(c,'trop petite',G1[0]+340,G1[1]+40,50,{z:zoom(T,tPetite3,.45),coul:ROUGE}); }
      ficelleRd10PE(c,...G1,...Gf,{u:douxE(entreE(T,tTend3,tPiq3+.2)),lueur:T>=tContre3?1:0});
      piquetRd10PE(c,...G1,{h:170,lueur:T>=tPiq3&&T<tPlante3?1:0}); piquetRd10PE(c,...G2,{h:170,lueur:T>=tPiq3&&T<tPlante3?1:0});
      if(T>=tPiq3) piquetRd10PE(c,Gf[0],Gf[1],{h:60});
      if(T>=tPlante3) piquetRd10PE(c,...G3,{h:170,z:entreE(T,tPlante3,tContre3),lueur:T>=tContre3?1:0});
      if(T>=tTend3) vigneronneRd10PE(c,30,720,1.25,{T});
      tab.maj(); return; }

    if(T>=rg){ /* la règle : deux trios */
      feuilleRd10PE(c);
      T1.forEach(([x,y],k)=>pointRD(c,x,y,{r:18,lueur:k===2&&T>=tTouche2&&T<tSinon2?1:0}));
      regleRd10PE(c,...T1[0],...T1[2],{u:entreE(T,tPose2,tPoints2+.2),cote:-1,dep:50,lueurBord:T>=tTouche2&&T<tSinon2?1:0});
      if(T>=tAl2) etiquetteME(c,'alignés',250,620,56,{z:zoom(T,tAl2,.45),coul:VERT,lueur:T<tSinon2?1:0});
      if(T>=tSinon2-.4){ T2.forEach(([x,y],k)=>pointRD(c,x,y,{r:18,z:zoom(T,tSinon2-.4+k*.1,.45)}));
        regleRd10PE(c,...T2[0],2*T2[1][0]-T2[0][0],2*T2[1][1]-T2[0][1],{u:entreE(T,tSinon2,tSinon2+.6),cote:1,dep:50,lueurBord:T>=tRegle2?1:0});
        if(T>=tNon2){ const p=projRd10(T2[2],T2[0],T2[1]); ecartRd10PE(c,T2[2][0],T2[2][1]-18,p[0],p[1],T);
          etiquetteME(c,'pas alignés',790,620,56,{z:zoom(T,tNon2,.45),coul:ROUGE}); } }
      if(T>=tOeil2) ecrire(c,'👁',528,90,70*zoom(T,tOeil2,.4),'#212529');
      if(T>=tOeil2&&T<tRegle2) ecrire(c,'?',600,90,70,ORANGE);
      if(T>=tRegle2) ecrire(c,'📏',610,90,64*zoom(T,tRegle2,.4),'#212529');
      tab.maj(); return; }

    if(T>=al){ /* alignés : une même droite passe par tous */
      feuilleRd10PE(c);
      const P=[[200,560],[528,400],[856,240]];
      P.forEach(([x,y],k)=>pointRD(c,x,y,{r:26,z:zoom(T,al+k*.15,.5)}));
      segmentRD(c,P[0][0],P[0][1],P[2][0],P[2][1],{u:douxE(entreE(T,tLigne1,tTous1+.3)),coul:'#1c7ed6',lw:7,droite:true,deb:120});
      if(T>=tAl1) etiquetteME(c,'alignés',300,170,72,{z:zoom(T,tAl1,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* la vigne : Rose, sa botte de piquets */
    vigneRd10PE(c,T);
    if(T>=tPiq0-.3){ const z=Math.min(1,zoom(T,tPiq0-.3,.45)); for(let k=0;k<7;k++){ c.save(); c.translate(760+k*12,690); c.rotate(-.12+k*.04); c.fillStyle='#a0703f'; c.strokeStyle='#5c3d1e'; c.lineWidth=2; c.fillRect(-7,-200*z,14,200*z); c.strokeRect(-7,-200*z,14,200*z); c.restore(); }
      c.fillStyle='#e03131'; c.fillRect(756,580,90,10); }
    if(T>=tAl0) [[500,640],[600,600],[700,560]].forEach(([x,y],k)=>piquetRd10PE(c,x,y,{h:110,z:entreE(T,tAl0+k*.2,tAl0+k*.2+.4)}));
    vigneronneRd10PE(c,250,710,1.6,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Où Rose doit-elle'),qa('planter le troisième'),qa(`piquet, pour qu'il`),qa('soit aligné avec'),qa(`les deux autres${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Dans quel groupe'),qb('les trois points'),qb(`sont-ils alignés${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  /* les choix : un petit dessin de chaque place, ou de chaque groupe */
  const sv=(inner,h=64)=>`<svg width="${h>64?150:210}" height="${h>64?125:112}" viewBox="0 0 120 ${h}" style="vertical-align:middle"><rect width="120" height="${h}" rx="8" fill="#e9d5a8"/>${inner}</svg>`;
  const k1=.25, X1=x=>((x-40)*k1).toFixed(1), Y1=y=>((y-290)*k1+4).toFixed(1);
  const placeSvg=(P,coul)=>sv(`<line x1="${X1(K1[0])}" y1="${Y1(K1[1])}" x2="${X1(FIN_F[0])}" y2="${Y1(FIN_F[1])}" stroke="#fff" stroke-width="3"/>`+
    [K1,K2].map(p=>`<circle cx="${X1(p[0])}" cy="${Y1(p[1])}" r="6" fill="#8a5a2b"/>`).join('')+`<circle cx="${X1(P[0])}" cy="${Y1(P[1])}" r="7" fill="${coul}" stroke="#212529" stroke-width="2"/>`,100);
  const grSvg=G=>sv(G.map(([x,y])=>{ const X=((x-72)*.25).toFixed(1), Y=((y-G[0][1])*.27+46).toFixed(1); return `<path d="M${X-6} ${Y-6}L${+X+6} ${+Y+6}M${+X+6} ${Y-6}L${X-6} ${+Y+6}" stroke="#212529" stroke-width="3.5" stroke-linecap="round"/>`; }).join(''));
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[placeSvg(QA,'#e03131'),tqa('A'),tqa('A')],[placeSvg(QB,'#1c7ed6'),tqa('B'),tqa('B')],[placeSvg(QC,'#2f9e44'),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1r,'C !']],
      reponse:[ra('Le piquet C touche'),ra(`la ficelle tendue${NBSP}:`),ra('les trois sont alignés.'),ra('A et B en sont'),ra('un peu écartés.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[[grSvg(GR[0]),tqb('A'),tqb('A')],[grSvg(GR[1]),tqb('B'),tqb('B')],[grSvg(GR[2]),tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],
      reponse:[rb('La règle touche'),rb('les trois points'),rb('du groupe A.'),rb('Dans le B, le point'),rb('du milieu est'),rb('un peu au-dessus.'),rb('Dans le C,'),rb('ils font un triangle.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-regle')-.6,'Des points<br>alignés&nbsp;?');
  return { clips,FIN,titre:'Les piquets de la vigneronne',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,al,rg,fi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
