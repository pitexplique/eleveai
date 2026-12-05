/* ============================================================
   Série Ti Margo, repérage + droites CE1 — PAYSAGE 11 : « Les cadres de l'encadreur » (micro ce1_droite_segment_tracer), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-tracer-paysage.json.
   Yanis, l'encadreur (crayon sur l'oreille, grande règle), trace avant de couper. Deux points ; la règle contre les deux ; le crayon le long du bord ;
   une longueur : le 0 sur le départ. Questions : 9 cm → sur le 9 (C) ; le segment bien tracé → B (A tordu, C dépasse).
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier : mur crème, baguettes de bois rangées, des tableaux dans leurs cadres, l'établi */
function atelierRd11PE(c){ c.fillStyle='#fff4e6'; c.fillRect(-170,-40,1396,800); c.fillStyle='#ffe8cc'; for(let x=-170;x<1230;x+=90) c.fillRect(x,-40,40,700);
  c.fillStyle='#a0703f'; c.fillRect(-170,640,1396,120);
  for(const [x,y,w,h,co,fond] of [[430,60,190,140,'#c08552','#74c0fc'],[660,40,150,190,'#e9a23b','#ffc9c9'],[850,80,210,150,'#5c3d1e','#b2f2bb']]){
    c.fillStyle=co; c.fillRect(x,y,w,h); c.fillStyle=fond; c.fillRect(x+16,y+16,w-32,h-32);
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(x+w*.35,y+h*.4,14,0,7); c.fill(); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.moveTo(x+16,y+h-16); c.lineTo(x+w*.5,y+h*.45); c.lineTo(x+w-16,y+h-16); c.fill(); }
  for(let k=0;k<6;k++){ c.save(); c.translate(1100+k*16,640); c.rotate(-.18+k*.03); c.fillStyle=['#8a5a2b','#e9a23b','#5c3d1e'][k%3]; c.fillRect(-8,-420,16,420); c.restore(); } }
/* Un grand carton beige posé sur l'établi (fond des explications) */
function cartonRd11PE(c){ c.fillStyle='#a0703f'; c.fillRect(-170,-40,1396,800); c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(-10,28,1090,690); c.fillStyle='#f3e3c3'; c.fillRect(-20,16,1090,690); }
/* Un crayon couché, pointe en (x, y), incliné de a (recopié de crayonFgE du CP) */
function crayonRd11PE(c,x,y,s=1,a=-.6){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(0,0); c.lineTo(26,-11); c.lineTo(26,11); c.closePath(); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(0,0); c.lineTo(9,-4); c.lineTo(9,4); c.closePath(); c.fill();
  c.fillStyle='#fab005'; c.strokeStyle='#a86b00'; c.lineWidth=2.5; c.beginPath(); c.rect(26,-11,130,22); c.fill(); c.stroke();
  c.fillStyle='#ff8787'; c.beginPath(); c.roundRect(156,-11,22,22,[0,6,6,0]); c.fill(); c.restore(); }
/* Une règle transparente posée en biais, BORD par (x1, y1) → (x2, y2) (recopié de regleFgE du CP) */
function regleBiaisRd11PE(c,x1,y1,x2,y2,{w=70,cote=1,dep=70,u=1,lueurBord=0}={}){ if(u<=0) return; const v=douxE(Math.min(1,u));
  const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, nx=uy*cote, ny=-ux*cote, off=(1-v)*-60;
  c.save(); c.globalAlpha=v; c.translate(x1-ux*dep+nx*-off,y1-uy*dep+ny*-off); c.transform(ux,uy,nx,ny,0,0);
  const LL=L+2*dep; c.fillStyle='rgba(255,236,153,.75)'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.rect(0,0,LL,w); c.fill(); c.stroke();
  c.strokeStyle='rgba(166,92,0,.85)'; c.lineWidth=2.5; for(let k=0;k*16<LL-4;k++){ const h=k%5===0?w*.38:w*.2; c.beginPath(); c.moveTo(4+k*16,0); c.lineTo(4+k*16,h); c.stroke(); }
  if(lueurBord>0){ c.strokeStyle=`rgba(255,212,59,${lueurBord})`; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(LL,0); c.stroke(); }
  c.restore(); }
/* Une main posée à plat (qui tient la règle) */
function mainRd11PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#c68e5a'; c.strokeStyle='#8d5524'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,0,46,36,-.3,0,7); c.fill(); c.stroke();
  for(const [dx,dy,a] of [[-40,-34,-.9],[-14,-48,-.3],[14,-48,.1],[38,-36,.5]]){ c.beginPath(); c.ellipse(dx,dy,11,24,a,0,7); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(52,8,10,22,1.2,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une règle graduée à plat, avec de GROS nombres (taille), x0 = le zéro (regleRD du lot 5, nombres agrandis) ; renvoie x(cm) */
function regleGrosRd11PE(c,x0,yH,pas,{n=10,taille=30,lueurs={},cases=[]}={}){ const X=v=>x0+v*pas, h=Math.max(pas*1.45,taille*2.2), m=pas*.6;
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+m+pas*.6,h,12); c.fill();
  c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+m+pas*.6,h,12); c.fill(); c.stroke();
  for(const [a,b,u] of cases){ const w=(b-a)*pas*Math.max(0,Math.min(1,u??1)); if(w>0){ c.fillStyle='rgba(255,212,59,.6)'; c.fillRect(X(a),yH+3,w,h-6); } }
  c.strokeStyle='#343a40'; for(let i=0;i<=n*2;i++){ const x=x0+i*pas/2, L=i%2===0?h*.32:h*.18; c.lineWidth=i%2===0?4:2.5; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
  for(let i=0;i<=n;i++){ const l=Math.min(1,lueurs[i]||0), x=X(i), y=yH+h*.68; halo_RD(c,x,y,taille*.75,l*.9);
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(taille*(1+.2*l))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),x,y); }
  return X; }
/* Yanis, l'encadreur : cheveux courts noirs, chemise bleue, grand tablier brun, crayon sur l'oreille ; il tient une grande règle debout ; (x, yBas) = les pieds */
function encadreurRd11PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0ac69';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  const hd=[92,-200+5*Math.sin(T*2)];
  /* la grande règle debout */
  c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.roundRect(hd[0]+8,-330,34,330,6); c.fill(); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=2; for(let y=-320;y<-6;y+=16){ c.beginPath(); c.moveTo(hd[0]+8,y); c.lineTo(hd[0]+(y%80===0?26:18),y); c.stroke(); }
  c.strokeStyle='#4dabf7'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-68,-176); c.lineTo(-42,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-215,76,180,10); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-24,-160,48,32,5); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill(); c.beginPath(); c.ellipse(33,-284,7,11,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-296,36,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(-12,-282,4,5,0,0,7); c.ellipse(12,-282,4,5,0,0,7); c.fill();
  c.strokeStyle='#7c4a12'; c.lineWidth=3; c.beginPath(); c.arc(0,-268,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le crayon sur l'oreille */
  c.save(); c.translate(30,-300); c.rotate(.5); c.fillStyle='#fab005'; c.fillRect(0,-5,46,10); c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(46,-5); c.lineTo(58,0); c.lineTo(46,5); c.fill(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-42,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd11PE(c,L,x,y,{ok=0,r=32}={}){ halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }
/* Ce qui clignote en rouge (un défaut) */
const clignoteRd11=T=>.45+.55*(.5+.5*Math.sin(T*9));

FILMS['tracer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.535,'01-deux-points':5.845,'02-regle':8.115,'03-longueur':10.04,'04-question':20.01,'04b-reponse':8.07,
    '05-question':9.43,'05b-reponse':9.15,'06-appris':10.28,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-deux-points':1.2,'02-regle':1.2,'03-longueur':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dp,rg,lg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tYanis0=m0('Yanis'), tCadres0=m0('cadres'), tTrace0=m0('trace'), tSeg0=m0('segments');
  const m1=(w,n=1)=>mot('01-deux-points',w,n), tDeux1=m1('deux'), tDep1=m1('départ'), tArr1=m1("l'arrivée");
  const m2=(w,n=1)=>mot('02-regle',w,n), tPose2=m2('pose'), tPoints2=m2('points'), tTiens2=m2('tiens'), tCrayon2=m2('crayon'), tBord2=m2('bord'), tA2=m2('A'), tB2=m2('B');
  const m3=(w,n=1)=>mot('03-longueur',w,n), tSix3=m3('six'), tZero3=m3('zéro'), tA3=m3('A'), tMarque3=m3('marque'), tSixB3=m3('six',2), tTrace3=m3('trace');
  const mq1=(w,n=1)=>mot('04-question',w,n), tNeufQ=mq1('neuf'), tZeroQ=mq1('zéro'), tGradQ=mq1('graduation');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1r=mr1('C'), tZero1r=mr1('zéro'), tNeuf1r=mr1('neuf'), tNeufC1r=mr1('neuf',3), tCm1r=mr1('centimètres');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTrace2q=mq2('tracé');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2r=mr2('B'), tPile2r=mr2('pile'), tA2r=mr2('A',2), tTordu=mr2('tordu'), tC2r=mr2('C'), tDep2r=mr2('dépasse');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDeuxA=mA('deux'), tRegleA=mA('règle'), tCrayonA=mA('crayon'), tLongA=mA('longueur'), tZeroA=mA('zéro'), tDepA=mA('départ');
  const finTitre=tYanis0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', ROUGE='#e03131', VERT='#2b8a3e', JAUNE='#ffd43b', BLANC='#f8f9fa', PT='#c92a2a';
  const PA=[200,470], PB=[860,290];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const ys=[200,330,460,600];
      if(T>=tDeuxA-.2){ pointRD(c,90,ys[0],{r:16,coul:BLANC}); pointRD(c,270,ys[0],{r:16,coul:BLANC}); ecrire(c,'2 points',360,ys[0],52*zoom(T,tDeuxA-.2,.4),JAUNE,'left'); }
      if(T>=tRegleA-.2){ c.fillStyle='rgba(255,236,153,.85)'; c.fillRect(60,ys[1]-36,240,40); pointRD(c,90,ys[1]-36,{r:14,coul:BLANC}); pointRD(c,270,ys[1]-36,{r:14,coul:BLANC});
        ecrire(c,'la règle contre les deux',360,ys[1],46*zoom(T,tRegleA-.2,.4),BLANC,'left'); }
      if(T>=tCrayonA-.2){ c.fillStyle='rgba(255,236,153,.85)'; c.fillRect(60,ys[2],240,40); segmentRD(c,70,ys[2]-4,290,ys[2]-4,{coul:BLANC,lw:5,u:entreE(T,tCrayonA,tCrayonA+.8)});
        crayonRd11PE(c,70+220*entreE(T,tCrayonA,tCrayonA+.8),ys[2]-6,.7,-.8); ecrire(c,'le crayon le long du bord',360,ys[2],46*zoom(T,tCrayonA-.2,.4),BLANC,'left'); }
      if(T>=tLongA-.2){ regleGrosRd11PE(c,100,ys[3]-30,40,{n:4,taille:24,lueurs:{0:T>=tZeroA?1:0}}); pointRD(c,100,ys[3]-30,{r:12,coul:'#ff8787'});
        ecrire(c,'une longueur :',360,ys[3]-10,46*zoom(T,tLongA-.2,.4),CRAIE.r2,'left');
        if(T>=tZeroA) ecrire(c,'le 0 sur le départ',360,ys[3]+48,46*zoom(T,tZeroA,.4),JAUNE,'left'); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois segments de A à B */
      cartonRd11PE(c); const enR=T>=r2;
      [150,370,590].forEach((y,k)=>{ const x1=140, x2=460;
        lettreRd11PE(c,'ABC'[k],40,y,{ok:enR&&k===1&&T>=tB2r?1:0});
        c.strokeStyle='#212529'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
        if(k===0){ c.moveTo(x1,y); c.lineTo(265,y); c.quadraticCurveTo(300,y-38,335,y-6); c.lineTo(x2,y-2); }
        else if(k===1){ c.moveTo(x1,y); c.lineTo(x2,y); }
        else { c.moveTo(x1-55,y); c.lineTo(x2+40,y); }
        c.stroke();
        if(enR&&k===1&&T>=tPile2r&&T<tA2r){ halo_RD(c,x1,y,34,1); halo_RD(c,x2,y,34,1); segmentRD(c,x1,y,x2,y,{coul:'#212529',lw:7,lueur:1}); }
        if(enR&&k===0&&T>=tA2r){ c.strokeStyle=`rgba(224,49,49,${clignoteRd11(T)})`; c.lineWidth=6; c.beginPath(); c.ellipse(300,y-14,55,38,0,0,7); c.stroke(); }
        if(enR&&k===2&&T>=tC2r){ c.strokeStyle=`rgba(224,49,49,${clignoteRd11(T)})`; c.lineWidth=12; c.beginPath(); c.moveTo(x1-55,y); c.lineTo(x1-8,y); c.moveTo(x2+8,y); c.lineTo(x2+40,y); c.stroke(); }
        pointRD(c,x1,y,{r:16,coul:PT,nom:'A',taille:34,cote:[-.6,-2.4]}); pointRD(c,x2,y,{r:16,coul:PT,nom:'B',taille:34,cote:[-.6,-2.4]}); });
      if(enR&&T>=tTordu) ecrire(c,'tordu',300,240,40*zoom(T,tTordu,.4),ROUGE);
      if(enR&&T>=tDep2r) ecrire(c,'dépasse',300,670,40*zoom(T,tDep2r,.4),ROUGE);
      if(!enR&&T>=tTrace2q) rondNombreE(c,'?',470,40,36,{z:zoom(T,tTrace2q,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 9 cm, le 0 sur A */
      cartonRd11PE(c); const enR=T>=r1, P=46, x0=28, yH=330; /* 04/12 (relecture HD) : règle 0-10 aussi grande que la place le permet (x < 512), chiffres agrandis */
      if(T>=tNeufQ) etiquetteME(c,`9${NBSP}cm`,250,140,80,{z:zoom(T,tNeufQ,.45),coul:ROSE,lueur:enR&&T>=tCm1r?1:0});
      const X=regleGrosRd11PE(c,x0,yH,P,{n:10,taille:44,lueurs:{0:(!enR&&T>=tZeroQ)||(enR&&T>=tZero1r&&T<tNeuf1r)?1:0,9:enR&&T>=tNeuf1r?1:0},cases:enR?[[0,9,entreE(T,tZero1r,tNeuf1r)]]:[]});
      pointRD(c,x0,yH,{r:16,coul:PT,nom:'A',taille:44,cote:[-.4,-2.2]});
      if(enR&&T>=tNeuf1r) pointRD(c,X(9),yH,{r:16,coul:PT,nom:'B',taille:44,cote:[-.4,-2.2],z:zoom(T,tNeuf1r,.5)});
      if(enR&&T>=tNeufC1r) segmentRD(c,x0,yH-4,X(9),yH-4,{coul:PT,lw:6,u:entreE(T,tNeufC1r,tNeufC1r+.6)});
      if(!enR&&T>=tGradQ) rondNombreE(c,'?',250,560,52,{z:zoom(T,tGradQ,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=lg){ /* une longueur : 6 cm, le 0 sur A, B sur le 6 */
      cartonRd11PE(c); const P=110, x0=160, yH=380;
      if(T>=tSix3) etiquetteME(c,`6${NBSP}cm`,528,130,84,{z:zoom(T,tSix3,.45),coul:ROSE,lueur:1});
      const X=regleGrosRd11PE(c,x0,yH,P,{n:7,taille:50,lueurs:{0:T>=tZero3&&T<tMarque3?1:0,6:T>=tSixB3?1:0}});
      pointRD(c,x0,yH,{r:22,coul:PT,nom:T>=tA3?'A':null,taille:60,cote:[-.4,-2]});
      if(T>=tMarque3) pointRD(c,X(6),yH,{r:22,coul:PT,nom:T>=tMarque3+.4?'B':null,taille:60,cote:[-.4,-2],z:zoom(T,tMarque3,.5)});
      if(T>=tTrace3){ const u=entreE(T,tTrace3,tTrace3+1); segmentRD(c,x0,yH-4,X(6*u),yH-4,{coul:PT,lw:8,bouts:u>=1}); if(u<1) crayonRd11PE(c,X(6*u),yH-6,1,-.8); }
      tab.maj(); return; }

    if(T>=rg){ /* la règle contre les deux points, le crayon glisse le long du bord */
      cartonRd11PE(c);
      regleBiaisRd11PE(c,...PA,...PB,{u:entreE(T,tPose2,tPoints2+.2),cote:-1,w:90,lueurBord:T>=tBord2&&T<tA2?1:0});
      if(T>=tTiens2) mainRd11PE(c,(PA[0]+PB[0])/2+40,(PA[1]+PB[1])/2+90,1);
      const u=douxE(entreE(T,tCrayon2+.2,tB2+.3));
      if(u>0) segmentRD(c,...PA,PA[0]+(PB[0]-PA[0])*u,PA[1]+(PB[1]-PA[1])*u,{coul:'#212529',lw:7,bouts:false});
      /* 05/12 (2e relecture HD) : le crayon se lève AVANT B (u < 0,9) et les points (avec leurs lettres) sont dessinés PAR-DESSUS : B jamais couvert */
      if(u>0&&u<.9) crayonRd11PE(c,PA[0]+(PB[0]-PA[0])*u,PA[1]+(PB[1]-PA[1])*u-2,1.1,-1.2);
      pointRD(c,...PA,{r:20,coul:PT,nom:'A',taille:60,cote:[-1.5,-1.6],lueur:T>=tA2&&T<tB2?1:0}); pointRD(c,...PB,{r:20,coul:PT,nom:'B',taille:60,cote:[-.6,-2],lueur:T>=tB2?1:0});
      tab.maj(); return; }

    if(T>=dp){ /* deux points : le départ, l'arrivée */
      cartonRd11PE(c);
      if(T>=tDeux1) etiquetteME(c,'2 points',528,120,80,{z:zoom(T,tDeux1,.45),coul:ROSE});
      if(T>=tDeux1) pointRD(c,...PA,{r:24,coul:PT,nom:'A',taille:64,cote:[-1.5,-1.6],z:zoom(T,tDeux1,.5),lueur:T>=tDep1&&T<tArr1?1:0});
      if(T>=tDeux1+.15) pointRD(c,...PB,{r:24,coul:PT,nom:'B',taille:64,cote:[-.6,-2],z:zoom(T,tDeux1+.15,.5),lueur:T>=tArr1?1:0});
      if(T>=tDep1) ecrire(c,'départ',PA[0],PA[1]+80,54*zoom(T,tDep1,.4),VERT);
      if(T>=tArr1) ecrire(c,'arrivée',PB[0],PB[1]+80,54*zoom(T,tArr1,.4),'#1864ab');
      tab.maj(); return; }

    /* l'atelier : Yanis et ses cadres, une baguette sur l'établi */
    atelierRd11PE(c);
    c.fillStyle='#8a5a2b'; c.fillRect(380,520,700,30); c.fillStyle='#6b4423'; c.fillRect(400,550,26,100); c.fillRect(1030,550,26,100);
    c.fillStyle='#e9a23b'; c.strokeStyle='#a86b00'; c.lineWidth=3; c.fillRect(440,488,560,32); c.strokeRect(440,488,560,32);
    if(T>=tCadres0&&T<tTrace0) for(const [x,y,w,h] of [[430,60,190,140],[660,40,150,190],[850,80,210,150]]){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=10; c.strokeRect(x-6,y-6,w+12,h+12); }
    if(T>=tTrace0){ const u=entreE(T,tTrace0,tSeg0+.6); segmentRD(c,520,500,520+380*u,500,{coul:'#212529',lw:5,bouts:u>=1}); if(u<1) crayonRd11PE(c,520+380*u,498,1,-1); }
    encadreurRd11PE(c,200,710,1.6,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Yanis trace'),qa('un segment'),qa('de neuf centimètres.'),qa('Le zéro de sa règle'),qa('est sur le point A.'),qa('Sur quelle graduation'),qa(`marque-t-il B${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Quel segment'),qb('est bien tracé,'),qb(`de A à B${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse B !');
  const sv=inner=>`<svg width="230" height="71" viewBox="0 0 130 40" style="vertical-align:middle">${inner}</svg>`;
  const X=(x,y)=>`<path d="M${x-7} ${y-7}L${x+7} ${y+7}M${x+7} ${y-7}L${x-7} ${y+7}" stroke="#c92a2a" stroke-width="4" stroke-linecap="round"/>`;
  const segA=sv(`<path d="M20 22L55 22Q65 8 75 20L110 21" stroke="#212529" stroke-width="5" fill="none"/>${X(20,22)}${X(110,22)}`);
  const segB=sv(`<line x1="20" y1="22" x2="110" y2="22" stroke="#212529" stroke-width="5"/>${X(20,22)}${X(110,22)}`);
  const segC=sv(`<line x1="3" y1="22" x2="127" y2="22" stroke="#212529" stroke-width="5"/>${X(20,22)}${X(110,22)}`);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[['sur le 10',tqa('A',2),tqa('dix')],['sur le 8',tqa('B',2),tqa('huit')],['sur le 9',tqa('C'),tqa('neuf',2)]],
      tete:[[r1+.1,'Réponse '],[tC1r,'C !']],
      reponse:[ra('Le zéro au départ,'),ra(`et B sur le neuf${NBSP}:`),ra('de zéro à neuf,'),ra('il y a neuf centimètres.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[[segA,tqb('A',2),tqb('A',2)],[segB,tqb('B',2),tqb('B',2)],[segC,tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tB2r,'B !']],
      reponse:[rb('Il est droit,'),rb('et il s\'arrête'),rb('pile sur A et sur B.'),rb('Le A est tordu.'),rb('Le C dépasse.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-regle')-.3,'Tracer<br>un segment');
  return { clips,FIN,titre:'Les cadres de l\'encadreur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dp,rg,lg,q1,r1,q2,r2,ap,f],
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
