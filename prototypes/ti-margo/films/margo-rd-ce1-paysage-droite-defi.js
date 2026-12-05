/* ============================================================
   Série Ti Margo, repérage + droites CE1 — PAYSAGE 13 : « Le portail du soudeur » (micro ce1_droite_defi), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-droite-defi-paysage.json.
   Marius, le soudeur (masque relevé, gants épais), assemble un portail en barres de fer. Par 2 points : 1 seule droite ; par 1 point : beaucoup ;
   le fer ne se plie pas : on mesure, 80 cm → 40 + 40. Questions : milieu à 30 cm → 60 cm (B) ; 3 trous pas alignés → 3 barres (A).
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier de métal : murs gris, établi, la lueur orangée du poste à souder */
function atelierRd13PE(c,{lueur=false}={}){ c.fillStyle='#495057'; c.fillRect(-170,-40,1396,800); c.fillStyle='#545b62'; for(let x=-170;x<1230;x+=120) c.fillRect(x,-40,6,700);
  c.fillStyle='#343a40'; c.fillRect(-170,640,1396,120);
  /* 04/12 : lueur plus petite et à gauche (la carte la coupait) ; 05/12 (2e relecture HD) : SEULEMENT pendant la scène du soudeur (après, c'était une tache sans source) */
  /* 05/12 (HD 2e passe) : la lueur est centrée sur les ÉTINCELLES (là où il soude), et s'éteint avec elles */
  if(lueur){ const k=lueur===true?1:Math.max(0,lueur); if(k>0){ const g=c.createRadialGradient(700,350,10,700,350,190); g.addColorStop(0,`rgba(255,146,43,${.22*k})`); g.addColorStop(1,'rgba(255,146,43,0)');
    c.fillStyle=g; c.beginPath(); c.arc(700,350,190,0,7); c.fill(); } } }
/* Le portail en barres de fer : cadre, barreaux, une barre en travers ; (x, y) = le coin haut gauche */
function portailRd13PE(c,x,y,w,h,{n=7}={}){ c.strokeStyle='#212529'; c.lineWidth=16; c.lineCap='square'; c.strokeRect(x,y,w,h);
  c.lineWidth=10; for(let k=1;k<n;k++){ const xx=x+k*w/n; c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+h); c.stroke(); }
  c.lineWidth=12; c.beginPath(); c.moveTo(x,y+h*.5); c.lineTo(x+w,y+h*.5); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(x+4,y+4); c.lineTo(x+w-4,y+4); c.stroke(); }
/* Des étincelles autour de (x, y), au fil de T */
function etincellesRd13PE(c,x,y,T,n=16){ for(let k=0;k<n;k++){ const a=k*2.4+T*7, d=((T*90+k*37)%70)+8, l=8+((k*13)%10);
  c.strokeStyle=['#ffd43b','#ff922b','#fff3bf'][k%3]; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d); c.lineTo(x+Math.cos(a)*(d+l),y+Math.sin(a)*(d+l)); c.stroke(); }
  halo_RD(c,x,y,26,1); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); }
/* Une barre de fer couchée de x1 à x2 (y = le milieu) */
function barreRd13PE(c,x1,x2,y,{h=40,lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.fillRect(x1-10,y-h/2-10,x2-x1+20,h+20); }
  const g=c.createLinearGradient(0,y-h/2,0,y+h/2); g.addColorStop(0,'#ced4da'); g.addColorStop(.5,'#868e96'); g.addColorStop(1,'#495057');
  c.fillStyle=g; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(x1,y-h/2,x2-x1,h,4); c.fill(); c.stroke(); }
/* Une barre de fer de (x1, y1) à (x2, y2), posée au fil de u */
function barreBiaisRd13PE(c,x1,y1,x2,y2,u=1,lw=22){ if(u<=0) return; u=Math.min(1,u); const X=x1+(x2-x1)*u, Y=y1+(y2-y1)*u;
  c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=lw+6; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=lw; c.beginPath(); c.moveTo(x1,y1); c.lineTo(X,Y); c.stroke();
  c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; c.beginPath(); c.moveTo(x1,y1-4); c.lineTo(X,Y-4); c.stroke(); }
/* Une accolade sous (ou sur) un morceau, de x1 à x2 au niveau y ; sens = 1 vers le bas */
function accoladeRd13PE(c,x1,x2,y,{sens=1,coul='#1c7ed6',u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round';
  const m=(x1+x2)/2, d=18*sens; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo(x1,y+d,x1+20,y+d); c.lineTo(m-16,y+d); c.quadraticCurveTo(m,y+d,m,y+d*1.8);
  c.quadraticCurveTo(m,y+d,m+16,y+d); c.lineTo(x2-20,y+d); c.quadraticCurveTo(x2,y+d,x2,y); c.stroke(); c.restore(); }
/* Une règle transparente posée en biais, BORD par (x1, y1) → (x2, y2) ; rot = un angle autour de (px, py) */
function regleRd13PE(c,x1,y1,x2,y2,{w=70,cote=1,dep=110,u=1,rot=0,px=null,py=null,lueurBord=0}={}){ if(u<=0) return; const v=douxE(Math.min(1,u));
  const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, nx=uy*cote, ny=-ux*cote, off=(1-v)*-60, cx=px??(x1+x2)/2, cy=py??(y1+y2)/2;
  c.save(); c.translate(cx,cy); c.rotate(rot); c.translate(-cx,-cy); c.globalAlpha=v; c.translate(x1-ux*dep+nx*-off,y1-uy*dep+ny*-off); c.transform(ux,uy,nx,ny,0,0);
  const LL=L+2*dep; c.fillStyle='rgba(255,236,153,.72)'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.rect(0,0,LL,w); c.fill(); c.stroke();
  c.strokeStyle='rgba(166,92,0,.85)'; c.lineWidth=2.5; for(let k=0;k*16<LL-4;k++){ const h=k%5===0?w*.38:w*.2; c.beginPath(); c.moveTo(4+k*16,0); c.lineTo(4+k*16,h); c.stroke(); }
  if(lueurBord>0){ c.strokeStyle=`rgba(255,212,59,${lueurBord})`; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(LL,0); c.stroke(); }
  c.restore(); }
/* Une croix rouge (« impossible ») */
function nonRd13PE(c,x,y,r=30,z=1){ if(z<=0) return; r*=Math.min(1.2,z); c.fillStyle='#fff'; c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.arc(x,y,r*1.3,0,7); c.fill(); c.stroke();
  c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-r*.6,y-r*.6); c.lineTo(x+r*.6,y+r*.6); c.moveTo(x+r*.6,y-r*.6); c.lineTo(x-r*.6,y+r*.6); c.stroke(); }
/* Un calcul qui s'écrit morceau par morceau, au mot dit : parts = [[texte, instant], …], centré en (x, y) */
function calculRd13PE(c,parts,x,y,taille,coul,T){ c.font=`800 ${taille}px "Segoe UI"`; const ws=parts.map(([s])=>c.measureText(s).width), W=ws.reduce((a,b)=>a+b,0);
  let xx=x-W/2; parts.forEach(([s,t],k)=>{ if(T>=t){ c.save(); const z=zoom(T,t,.4), cx=xx+ws[k]/2; c.translate(cx,y); c.scale(z,z); ecrire(c,s,0,0,taille,coul); c.restore(); } xx+=ws[k]; }); }
/* Marius, le soudeur : masque de soudeur relevé sur le front, bleu de travail, tablier de cuir, gros gants ; (x, yBas) = les pieds ; une baguette à souder */
function soudeurRd13PE(c,x,yBas,s=1,{T=0,pointe=null,u=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#1864ab'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-38,-20,36,20,6); c.roundRect(2,-20,36,20,6); c.fill();
  const hd=[100,-206+5*Math.sin(T*2)];
  c.strokeStyle='#1c7ed6'; c.lineWidth=18; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-68,-176); c.lineTo(-44,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-252,92,150,16); c.fill(); c.stroke();
  c.fillStyle='#7c4a12'; c.strokeStyle='#4a2c0a'; c.beginPath(); c.roundRect(-38,-212,76,190,10); c.fill(); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-282,4,5,0,0,7); c.ellipse(12,-282,4,5,0,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-14,-266); c.quadraticCurveTo(0,-272,14,-266); c.stroke();
  c.strokeStyle='#3b1d08'; c.lineWidth=3; c.beginPath(); c.arc(0,-260,8,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le masque relevé */
  c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-352,84,50,[20,20,8,8]); c.fill(); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-22,-340,44,16,4); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-36,-306); c.lineTo(-38,-286); c.moveTo(36,-306); c.lineTo(38,-286); c.stroke();
  /* les gros gants */
  c.fillStyle='#a0703f'; c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-60,-158,34,40,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(hd[0]-17,hd[1]-20,34,40,10); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(hd[0]+10,hd[1]-10);
  /* 05/12 (HD 3e passe) : pointe = [x, y] du tableau (les étincelles) ; u = 1 la baguette va jusqu'à elles, u = 0 elle reprend sa longueur courte */
  { let ex=hd[0]+70, ey=hd[1]+50; if(pointe&&u>0){ const px=(pointe[0]-x)/s, py=(pointe[1]-yBas)/s; ex+=(px-ex)*u; ey+=(py-ey)*u; } c.lineTo(ex,ey); } c.stroke();
  c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd13PE(c,L,x,y,{ok=0,r=32}={}){ halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }

FILMS['droite-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.725,'01-une-droite':9.475,'02-un-point':5.975,'03-milieu':14.705,'04-question':19.225,'04b-reponse':8.185,
    '05-question':18.535,'05b-reponse':11.48,'06-appris':10.46,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-une-droite':1.2,'02-un-point':1.2,'03-milieu':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ud,up,mi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=cadrePaysageE(); /* 05/12 (HD 4e passe) : la plante du décor, cachée par le tableau, laissait voir son pot rouge (comme au 04) */
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMarius0=m0('Marius'), tBarres0=m0('barres'), tPortail0=m0('portail'), tDefis0=m0('défis');
  const m1=(w,n=1)=>mot('01-une-droite',w,n), tDeux1=m1('deux'), tTrace1=m1('trace'), tDroite1=m1('droite'), tRegle1=m1('règle'), tPoints1=m1('points',2), tElle1=m1('elle'), tBouger1=m1('bouger'), tSeule1=m1('seule');
  const m2=(w,n=1)=>mot('02-un-point',w,n), tUn2=m2('un'), tRegle2=m2('règle'), tTourner2=m2('tourner'), tBeau2=m2('beaucoup'), tDroites2=m2('droites');
  const m3=(w,n=1)=>mot('03-milieu',w,n), tPlie3=m3('plie'), tMil3=m3('milieu'), tMesure3=m3('mesure'), tQv3=m3('quatre-vingts'), tMilB3=m3('milieu',2), tQ1=m3('quarante'), tQ2=m3('quarante',2), tPlus3=m3('plus'), tQ3=m3('quarante',3), tQv23=m3('quatre-vingts',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tMarqueQ=mq1('marque'), tTrenteQ=mq1('trente'), tCombQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1r=mr1('B'), tMorc1r=mr1('morceaux'), tT1=mr1('trente'), tPlus1r=mr1('plus'), tT2=mr1('trente',2), tSoix1r=mr1('soixante');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTrous2q=mq2('trous'), tPas2q=mq2('pas'), tComb2q=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2r=mr2('A'), tUne1=mr2('Une'), tUne2=mr2('une',2), tUne3=mr2('une',3), tTrois2r=mr2('trois'), tTri2r=mr2('triangle');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDeuxA=mA('deux'), tSeuleA=mA('seule'), tMilA=mA('milieu'), tDeuxB=mA('deux',2), tTroisA=mA('trois'), tTroisB=mA('trois',2);
  const finTitre=tMarius0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#e03131', JAUNE='#ffd43b', BLANC='#f8f9fa', BLEU='#1c7ed6', PT='#c92a2a';
  const papier=()=>{ const c=tab.c; c.fillStyle='#868e96'; c.fillRect(-170,-40,1396,800); c.fillStyle='#fffdf5'; c.fillRect(-20,14,1090,690); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tDeuxA-.2){ pointRD(c,60,230,{r:14,coul:BLANC}); pointRD(c,300,160,{r:14,coul:BLANC});
        ecrire(c,'2 points :',380,175,52*zoom(T,tDeuxA-.2,.4),JAUNE,'left'); }
      if(T>=tSeuleA){ segmentRD(c,60,230,300,160,{coul:CRAIE.r0,lw:5,droite:true,deb:30,u:entreE(T,tSeuleA,tSeuleA+.5)}); ecrire(c,'1 seule droite',380,235,46*zoom(T,tSeuleA,.4),BLANC,'left'); }
      if(T>=tMilA-.2){ segmentRD(c,40,390,180,390,{coul:CRAIE.r2,lw:7,bouts:false}); segmentRD(c,180,390,320,390,{coul:CRAIE.r2,lw:7,bouts:false});
        pointRD(c,40,390,{r:12,coul:BLANC}); pointRD(c,320,390,{r:12,coul:BLANC}); pointRD(c,180,390,{r:14,coul:JAUNE});
        ecrire(c,'le milieu :',380,360,52*zoom(T,tMilA-.2,.4),JAUNE,'left'); }
      if(T>=tDeuxB) ecrire(c,'2 morceaux égaux',380,420,46*zoom(T,tDeuxB,.4),BLANC,'left');
      if(T>=tTroisA-.2){ const P=[[60,640],[300,640],[180,520]]; P.forEach(([x,y])=>pointRD(c,x,y,{r:12,coul:BLANC}));
        ecrire(c,'3 points pas alignés :',380,540,52*zoom(T,tTroisA-.2,.4),JAUNE,'left');
        if(T>=tTroisB){ c.strokeStyle=CRAIE.r0; c.lineWidth=5; c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.lineTo(...P[2]); c.closePath(); c.stroke();
          ecrire(c,'3 segments',380,605,46*zoom(T,tTroisB,.4),BLANC,'left'); } }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois trous pas alignés */
      atelierRd13PE(c); const enR=T>=r2;
      c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(30,110,460,520,18); c.fill(); c.stroke();
      const H=[[120,530],[400,510],[250,200]];
      const B=[[0,1,tUne1],[1,2,tUne2],[2,0,tUne3]];
      if(enR) B.forEach(([i,j,t],k)=>{ if(T>=t){ barreBiaisRd13PE(c,...H[i],...H[j],entreE(T,t,t+.8),20);
        const mx=(H[i][0]+H[j][0])/2, my=(H[i][1]+H[j][1])/2, cx=257, cy=413, d=Math.hypot(mx-cx,my-cy);
        rondNombreE(c,String(k+1),mx+(mx-cx)/d*60,my+(my-cy)/d*60,34,{z:zoom(T,t+.3,.5),coul:JAUNE}); } });
      H.forEach(([x,y])=>{ c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=4; c.stroke(); });
      if(!enR&&T>=tComb2q) rondNombreE(c,'?',260,400,50,{z:zoom(T,tComb2q,.5),coul:ORANGE});
      if(enR&&T>=tTrois2r) etiquetteME(c,'3 segments',260,672,48,{z:zoom(T,tTrois2r,.45),coul:ROSE,lueur:T<tTri2r?1:0});
      if(enR&&T>=tTri2r) etiquetteME(c,'un triangle',260,50,50,{z:zoom(T,tTri2r,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le milieu à 30 cm d'un bout */
      atelierRd13PE(c); const enR=T>=r1, x1=40, x2=480, xm=260, y=360;
      barreRd13PE(c,x1,xm,y,{lueur:enR&&T>=tMorc1r?1:0}); barreRd13PE(c,xm,x2,y,{lueur:enR&&T>=tMorc1r?1:0});
      c.strokeStyle='#fff'; c.lineWidth=7; c.lineCap='round'; if(T>=tMarqueQ){ c.beginPath(); c.moveTo(xm,y-36); c.lineTo(xm,y+36); c.stroke(); }
      if(T>=tTrenteQ){ accoladeRd13PE(c,x1,xm,y-34,{sens:-1,coul:JAUNE}); etiquetteME(c,`30${NBSP}cm`,(x1+xm)/2,y-120,54,{z:zoom(T,tTrenteQ,.45),coul:BLEU}); }
      if(enR&&T>=tT2){ accoladeRd13PE(c,xm,x2,y-34,{sens:-1,coul:JAUNE}); etiquetteME(c,`30${NBSP}cm`,(xm+x2)/2,y-120,54,{z:zoom(T,tT2,.45),coul:BLEU}); }
      if(T>=tCombQ){ accoladeRd13PE(c,x1,x2,y+34,{sens:1,coul:'#ffa8a8'});
        if(!enR||T<tSoix1r) rondNombreE(c,'?',(x1+x2)/2,y+120,44,{z:zoom(T,tCombQ,.5),coul:ORANGE});
        else etiquetteME(c,`60${NBSP}cm`,(x1+x2)/2,y+125,58,{z:zoom(T,tSoix1r,.45),coul:ROSE,lueur:1}); }
      if(enR) calculRd13PE(c,[['30',tT1],[' + ',tPlus1r],['30',tT2],[' = 60',tSoix1r]],260,620,64,BLANC,T);
      tab.maj(); return; }

    if(T>=mi){ /* le fer ne se plie pas : Marius mesure */
      atelierRd13PE(c); const x1=80, x2=980, xm=530, y=380;
      if(T>=tPlie3) etiquetteME(c,'le fer ne se plie pas',528,70,54,{z:zoom(T,tPlie3,.45),coul:'#212529'});
      if(T>=tMesure3) etiquetteME(c,'Marius mesure',528,165,54,{z:zoom(T,tMesure3,.45),coul:BLEU});
      barreRd13PE(c,x1,x2,y,{h:50});
      if(T>=tMesure3){ const u=douxE(entreE(T,tMesure3,tMesure3+1)); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2; c.fillRect(x1,y+30,(x2-x1)*u,40); c.strokeRect(x1,y+30,(x2-x1)*u,40);
        c.strokeStyle='#212529'; for(let k=0;k<=80;k++){ const x=x1+k*(x2-x1)/80; if(x>x1+(x2-x1)*u) break; c.lineWidth=k%10?1.5:3; c.beginPath(); c.moveTo(x,y+30); c.lineTo(x,y+30+(k%10?10:20)); c.stroke(); } }
      if(T>=tQv3) etiquetteME(c,`80${NBSP}cm`,xm,265,60,{z:zoom(T,tQv3,.45),coul:ROSE});
      if(T>=tMilB3){ c.strokeStyle='#fff'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(xm,y-40); c.lineTo(xm,y+40); c.stroke(); halo_RD(c,xm,y,40,T<tQ1?1:0); }
      if(T>=tQ1){ accoladeRd13PE(c,x1,xm,y+80,{coul:JAUNE}); accoladeRd13PE(c,xm,x2,y+80,{coul:JAUNE});
        etiquetteME(c,`40${NBSP}cm`,(x1+xm)/2,y+160,52,{z:zoom(T,tQ1,.45),coul:BLEU}); etiquetteME(c,`40${NBSP}cm`,(xm+x2)/2,y+160,52,{z:zoom(T,tQ1+.1,.45),coul:BLEU}); }
      calculRd13PE(c,[['40',tQ2],[' + ',tPlus3],['40',tQ3],[' = 80',tQv23]],xm,665,60,BLANC,T);
      tab.maj(); return; }

    if(T>=up){ /* par un seul point : la règle tourne, beaucoup de droites */
      papier(); const P=[528,380];
      const ang=-.5+2.6*douxE(entreE(T,tRegle2,tDroites2+.2));
      for(let k=0;k<6;k++){ const a=-.5+k*.45; if(ang>=a+.05) { const ux=Math.cos(a), uy=Math.sin(a); segmentRD(c,P[0]-ux*300,P[1]-uy*300,P[0]+ux*300,P[1]+uy*300,{coul:BLEU,lw:5,bouts:false}); } }
      if(T>=tRegle2) regleRd13PE(c,P[0]-Math.cos(ang)*200,P[1]-Math.sin(ang)*200,P[0]+Math.cos(ang)*200,P[1]+Math.sin(ang)*200,{u:entreE(T,tRegle2,tRegle2+.5),cote:-1,w:60,dep:60});
      pointRD(c,...P,{r:22,coul:PT,lueur:T>=tUn2&&T<tRegle2?1:0});
      if(T>=tUn2) etiquetteME(c,'1 point :',260,90,60,{z:zoom(T,tUn2,.45),coul:ROSE});
      if(T>=tBeau2) etiquetteME(c,'beaucoup de droites',700,90,60,{z:zoom(T,tBeau2,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }

    if(T>=ud){ /* par deux points : une seule droite */
      papier(); const P1=[260,500], P2=[800,300];
      if(T>=tDroite1) segmentRD(c,...P1,...P2,{u:douxE(entreE(T,tTrace1,tDroite1+.4)),coul:BLEU,lw:6,droite:true,deb:120});
      const essai=T>=tElle1&&T<tSeule1-.4?Math.sin((T-tElle1)*14)*.035*(1-entreE(T,tBouger1+.4,tSeule1-.4)):0;
      if(T>=tRegle1) regleRd13PE(c,...P1,...P2,{u:entreE(T,tRegle1,tPoints1),cote:-1,rot:essai,lueurBord:T>=tPoints1&&T<tElle1?1:0});
      pointRD(c,...P1,{r:22,coul:PT,lueur:T>=tDeux1&&T<tTrace1?1:0}); pointRD(c,...P2,{r:22,coul:PT,lueur:T>=tDeux1&&T<tTrace1?1:0});
      if(T>=tBouger1&&T<tSeule1) nonRd13PE(c,900,520,34,zoom(T,tBouger1,.5));
      if(T>=tDeux1) etiquetteME(c,'2 points :',250,100,60,{z:zoom(T,tDeux1,.45),coul:ROSE});
      if(T>=tSeule1) etiquetteME(c,'1 seule droite',640,100,60,{z:zoom(T,tSeule1,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }

    /* l'atelier : Marius soude le portail */
    atelierRd13PE(c,{lueur:1-entreE(T,tDefis0-.3,tDefis0)});
    portailRd13PE(c,460,150,560,400);
    c.fillStyle='#6b4423'; c.fillRect(380,600,700,26);
    if(T>=tBarres0-.2) for(let k=0;k<4;k++) barreRd13PE(c,420+k*8,1000-k*8,630-k*22,{h:16});
    if(T<tDefis0-.3) etincellesRd13PE(c,460+3*560/7,350,T); /* 05/12 (HD 4e passe) : les étincelles s'éteignent dès que la baguette se retire */
    if(T>=tDefis0) rondNombreE(c,'?',740,350,60,{z:zoom(T,tDefis0,.5),coul:ORANGE});
    soudeurRd13PE(c,220,710,1.6,{T,pointe:[460+3*560/7,350],u:1-entreE(T,tDefis0-.3,tDefis0)}); /* 05/12 : la baguette touche les étincelles, puis se rétracte avant le « ? » */
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Marius marque'),qa("le milieu d'une barre,"),qa('à trente centimètres'),qa("d'un bout."),qa('Combien mesure'),qa(`toute la barre${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Marius a percé trois'),qb('trous, pas alignés.'),qb('Il relie chaque trou'),qb('à chacun des autres'),qb('par une barre.'),qb(`Combien de barres${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`30${NBSP}cm`,tqa('A'),tqa('centimètres',2)],[`60${NBSP}cm`,tqa('B'),tqa('centimètres',3)],[`15${NBSP}cm`,tqa('C'),tqa('centimètres',4)]],
      tete:[[r1+.1,'Réponse '],[tB1r,'B !']],
      reponse:[ra('Le milieu coupe'),ra('la barre en deux'),ra(`morceaux pareils${NBSP}:`),ra('trente plus trente,'),ra('soixante centimètres.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois',2)],['2',tqb('B'),tqb('deux')],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],
      reponse:[rb('Une barre du premier'),rb('au deuxième trou,'),rb('une du deuxième'),rb('au troisième,'),rb('une du troisième'),rb(`au premier${NBSP}:`),rb('trois segments.'),rb('Ils forment'),rb(`un triangle${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-une-droite')-.3,'Défi&nbsp;:<br>droites et<br>segments');
  return { clips,FIN,titre:'Le portail du soudeur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ud,up,mi,q1,r1,q2,r2,ap,f],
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
