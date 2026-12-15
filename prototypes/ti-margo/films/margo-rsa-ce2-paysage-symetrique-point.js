/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 80 : « Les œillets du bottier » (micro ce2_symetrie_construire), 15/12/2026.
   Voix : manim/voix/margo-rsa-ce2-symetrique-point-paysage.json.
   Hugo, bottier (tablier de cuir), perce les œillets d'une chaussure avec un emporte-pièce et un maillet ; formes de bois sur l'étagère.
   Leçon : je compte les carreaux jusqu'à l'axe (1, 2, 3), je reporte 3 carreaux de l'autre côté, sur la même ligne ; axe vertical : même hauteur.
   Q1 : un œillet à 2 carreaux à gauche de l'axe ; trois points A (4 carreaux), B (une ligne plus bas), C (2 carreaux, même ligne) → C.
   Q2 : un œillet et son reflet à 6 carreaux l'un de l'autre ; à combien de l'axe ? A 3, B 12, C 6 → A (6 = 3 + 3).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Hg80P.
   ============================================================ */

/* Une étiquette à plusieurs lignes (lignes centrées) */
function etiquetteLignesHg80P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* L'atelier du bottier : mur chaud, étagère avec les formes de bois */
function atelierHg80PE(c,etagere=true){ c.fillStyle='#f4e4cf'; c.fillRect(-100,-100,1260,820); c.fillStyle='#a47148'; c.fillRect(-100,600,1260,120);
  if(etagere){ c.fillStyle='#7f5539'; c.fillRect(-100,96,1260,14); } }
/* Une forme de bois (chaussure stylisée), vue de côté : (x, y) = bas gauche, w */
function formeHg80P(c,x,y,w=110){ c.fillStyle='#c9a06b'; c.strokeStyle='#7f5539'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y); c.quadraticCurveTo(x+w,y-w*.32,x+w*.55,y-w*.36); c.lineTo(x+w*.25,y-w*.6); c.lineTo(x,y-w*.6); c.closePath(); c.fill(); c.stroke(); }
/* Le patron de la chaussure (vue de dessus, symétrique) : centre x = cx, de y0 à y0 + h, largeur w ; coutures pointillées */
function patronHg80P(c,cx,y0,w,h,{alpha=1}={}){ c.save(); c.globalAlpha=alpha; const W=w/2;
  const trace=(d)=>{ c.beginPath(); c.moveTo(cx,y0+d); c.bezierCurveTo(cx+W*1.1-d,y0+d,cx+W-d,y0+h*.4,cx+W-d,y0+h*.62); c.bezierCurveTo(cx+W-d,y0+h-d,cx+W*.3,y0+h-d,cx,y0+h-d);
    c.bezierCurveTo(cx-W*.3,y0+h-d,cx-W+d,y0+h-d,cx-W+d,y0+h*.62); c.bezierCurveTo(cx-W+d,y0+h*.4,cx-W*1.1+d,y0+d,cx,y0+d); c.closePath(); };
  c.fillStyle='rgba(0,0,0,.16)'; c.save(); c.translate(6,8); trace(0); c.fill(); c.restore();
  c.fillStyle='#d9a066'; c.strokeStyle='#7f5539'; c.lineWidth=6; trace(0); c.fill(); c.stroke();
  c.strokeStyle='#fff3bf'; c.lineWidth=3; c.setLineDash([10,8]); trace(16); c.stroke(); c.setLineDash([]); c.restore(); }
/* Un œillet (anneau de métal) */
function oeilletHg80(c,x,y,{r=14,lueur=0,alpha=1,coul='#495057'}={}){ haloRSA(c,x,y,r*2.4,lueur); c.save(); c.globalAlpha=alpha; c.fillStyle='#ced4da'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#3d2b1f'; c.beginPath(); c.arc(x,y,r*.45,0,7); c.fill(); c.restore(); }
/* HUGO, le bottier : tablier de cuir, chemise à carreaux, maillet à la main ; (x, yBas), s */
function hugoHg80PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#3d2b1f'; c.beginPath(); c.roundRect(-50,-34,44,34,8); c.roundRect(6,-34,44,34,8); c.fill();
  c.fillStyle='#495057'; c.fillRect(-46,-220,38,190); c.fillRect(8,-220,38,190);
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-64,-420,128,230,26); c.fill(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let k=-48;k<64;k+=28){ c.beginPath(); c.moveTo(k,-420); c.lineTo(k,-190); c.stroke(); }
  c.fillStyle='#8b5a2b'; c.beginPath(); c.roundRect(-54,-370,108,250,16); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,-372); c.lineTo(-60,-420); c.moveTo(40,-372); c.lineTo(60,-420); c.stroke();
  const lv=Math.max(0,Math.sin(T*5))*.5; c.strokeStyle='#c92a2a'; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-56,-395); c.lineTo(-104,-320); c.lineTo(-90,-250); c.stroke(); c.beginPath(); c.moveTo(56,-395); c.lineTo(110,-330); c.lineTo(150,-380); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-90,-248,17,0,7); c.arc(152,-384,17,0,7); c.fill();
  c.save(); c.translate(152,-384); c.rotate(-.6-lv); c.fillStyle='#8a5a2b'; c.fillRect(-5,-80,10,80); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-104,60,30,8); c.fill(); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-13,-450,26,34); c.beginPath(); c.arc(0,-488,46,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-500,48,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-486,5.5,0,7); c.arc(16,-486,5.5,0,7); c.fill();
  c.strokeStyle='#3b2410'; c.lineWidth=4; c.beginPath(); c.arc(0,-470,13,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function hugoBusteHg80P(c,x,y,s){ c.save(); c.beginPath(); c.rect(x-90*s,y-80*s,152*s,160*s); c.clip(); hugoHg80PE(c,x,y+470*s,s); c.restore(); }
/* Les carreaux comptés le long d'une ligne : de i0 vers i1 sur la ligne j ; n allumés ; numéros au-dessus */
function compteHg80(c,R,i0,i1,j,n,{coul='#fab005',taille=40,dy=-30}={}){ const sg=Math.sign(i1-i0), m=Math.abs(i1-i0);
  for(let k=0;k<m;k++){ const u=Math.max(0,Math.min(1,n-k)); if(u<=0) continue; const [xa,y]=R.xy(i0+sg*k,j), [xb]=R.xy(i0+sg*(k+1),j);
    c.globalAlpha=u; c.strokeStyle=coul; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(xa+sg*9,y); c.lineTo(xb-sg*9,y); c.stroke();
    texteRSA(c,String(k+1),(xa+xb)/2,y+dy,taille,'#d9480f'); c.globalAlpha=1; } }

FILMS['symetrique-point']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.86,'01-axe':7.785,'02-compter':11.005,'03-hauteur':6.435,'04-question':12.16,'04b-reponse':14.945,
    '05-question':16.28,'05b-reponse':15.765,'06-appris':9.195,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-axe':1.2,'02-compter':1.2,'03-hauteur':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ax,co,ha,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:44px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tHugo0=m0('Hugo'), tBott0=m0('bottier'), tCuir0=m0('cuir'), tOeil0=m0('œillets'), tSym0=m0('symétriques');
  const m1=(w,k=1)=>mot('01-axe',w,k), tPatron1=m1('patron'), tAxe1=m1("l'axe"), tMilieu1=m1('milieu'), tGauche1=m1('gauche'), tDroite1=m1('droite');
  const m2=(w,k=1)=>mot('02-compter',w,k), tCompte2=m2('compte'), tUn2=m2('un'), tDeux2=m2('deux'), tTrois2=m2('trois'), tReporte2=m2('reporte'), tTroisR2=m2('trois',2), tLigne2=m2('ligne');
  const m3=(w,k=1)=>mot('03-hauteur',w,k), tVert3=m3('vertical'), tDroite3=m3('droite'), tHaut3=m3('hauteur');
  const mq1=(w,k=1)=>mot('04-question',w,k), tDeuxQ1=mq1('deux'), tGaucheQ1=mq1('gauche'), tRefletQ1=mq1('reflet');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDeux1=mr1('Deux'), tDeuxB1=mr1('deux',2), tLigne1=mr1('ligne'), tQuatre1=mr1('quatre'), tBas1=mr1('bas');
  const mq2=(w,k=1)=>mot('05-question',w,k), tSixQ2=mq2('six'), tAxeQ2=mq2("l'axe");
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tMilieu2=mr2('milieu'), tSix2=mr2('six'), tTroisA2=mr2('trois'), tPlus2=mr2('plus'), tTroisB2=mr2('trois',2),
    tTroisC2=mr2('trois',3), tDist2=mr2('distance'), tDouze2=mr2('douze'), tDouble2=mr2('double');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCompteA=mA('compte'), tReporteA=mA('reporte'), tLigneA=mA('ligne');
  const finTitre=tHugo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', VIOLET='#7048e8';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le patron sur quadrillage : 10 × 7 carreaux, axe sur la colonne 5 ; œillets de gauche sur la colonne 2 (3 carreaux de l'axe) */
  const G={x:248,y:130,s:56,cols:10,rows:7}, AXI=5, OEIL=[5,4,3,2];
  const fond=c=>{ atelierHg80PE(c,false); const R=quadrillageRSA(c,G,{nombres:false,depart:0,lw:2}); patronHg80P(c,528,G.y+14,420,G.rows*G.s-28,{alpha:.9}); return R; };
  const axeG=(c,o={})=>axeRSA(c,G.x+AXI*G.s,G.y-28,G.x+AXI*G.s,G.y+G.rows*G.s+28,o);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCompteA) ecrire(c,"je compte jusqu'à l'axe",528,250,62,OR);
      if(T>=tReporteA) ecrire(c,"je reporte de l'autre côté",528,400,62,BL);
      if(T>=tLigneA) ecrire(c,'sur la même ligne',528,550,66,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ax){ const R=fond(c);
      if(T<co){ /* 01 : l'axe au milieu ; les œillets de gauche, leurs reflets à droite */
        axeG(c,{u:entreE(T,tAxe1,tAxe1+.6),lueur:T>=tMilieu1&&T<tGauche1?1:0});
        OEIL.forEach(j=>{ const [x,y]=R.xy(2,j); oeilletHg80(c,x,y,{lueur:T>=tGauche1&&T<tDroite1?1:0}); });
        if(T>=tDroite1) OEIL.forEach(j=>{ const [x,y]=R.xy(8,j); oeilletHg80(c,x,y,{alpha:douxE(entreE(T,tDroite1,tDroite1+.5)),coul:ROUGE}); });
        if(T>=tAxe1) etiquetteME(c,T>=tMilieu1?"l'axe, au milieu":"l'axe",528,60,56,{z:zoom(T,tAxe1,.45),coul:ROUGE});
        if(T>=tGauche1) etiquetteME(c,'à gauche',190,650,52,{z:zoom(T,tGauche1,.45),coul:BLEU});
        if(T>=tDroite1) etiquetteME(c,'son reflet à droite',800,650,52,{z:zoom(T,tDroite1,.45),coul:ROUGE});
        tab.maj(); return; }
      axeG(c); OEIL.forEach(j=>{ const [x,y]=R.xy(2,j); oeilletHg80(c,x,y,{lueur:j===4?1:0}); });
      const [px,py]=R.xy(2,4), [qx]=R.xy(8,4);
      if(T<ha){ /* 02 : je compte 1, 2, 3 jusqu'à l'axe ; je reporte 3 de l'autre côté, même ligne */
        const nG=(T>=tUn2?1:0)+(T>=tDeux2?1:0)+(T>=tTrois2?1:0), nD=T>=tTroisR2?(T-tTroisR2)/.3:0;
        compteHg80(c,R,2,5,4,nG); compteHg80(c,R,5,8,4,nD);
        if(T>=tLigne2) oeilletHg80(c,qx,py,{coul:ROUGE,lueur:1,alpha:douxE(entreE(T,tLigne2,tLigne2+.4))});
        if(T>=tCompte2) etiquetteME(c,T>=tReporte2?"je reporte de l'autre côté":"je compte jusqu'à l'axe",528,60,52,{z:zoom(T,T>=tReporte2?tReporte2:tCompte2,.45),coul:T>=tReporte2?VERT:ORANGE});
        if(T>=tTroisR2) etiquetteME(c,T>=tLigne2?`3 carreaux${NBSP}│${NBSP}3 carreaux, même ligne`:`3 carreaux${NBSP}│${NBSP}3 carreaux`,528,650,46,{z:zoom(T,tTroisR2,.45),coul:BLEU,lueur:T>=tLigne2?1:0});
        tab.maj(); return; }
      /* 03 : axe vertical, la gauche va à droite, même hauteur */
      oeilletHg80(c,qx,py,{coul:ROUGE,lueur:T>=tHaut3?1:0});
      if(T>=tDroite3) flecheRD(c,px+20,py,qx-20,py,{u:entreE(T,tDroite3,tDroite3+.6),coul:'#e8590c',lw:7});
      if(T>=tHaut3){ c.save(); c.strokeStyle='rgba(28,126,214,.7)'; c.lineWidth=4; c.setLineDash([12,8]); c.beginPath(); c.moveTo(G.x-20,py); c.lineTo(G.x+G.cols*G.s+20,py); c.stroke(); c.restore(); }
      if(T>=tVert3) etiquetteME(c,T>=tDroite3?`axe vertical${NBSP}: la gauche va à droite`:'axe vertical',528,60,48,{z:zoom(T,tVert3,.45),coul:ROUGE});
      if(T>=tHaut3) etiquetteME(c,'même hauteur',528,650,58,{z:zoom(T,tHaut3,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }
    /* l'accroche : l'atelier, les formes de bois, la chaussure et ses œillets, Hugo au maillet */
    atelierHg80PE(c); for(let k=0;k<4;k++) formeHg80P(c,40+k*150,96,120);
    c.fillStyle='#7f5539'; c.fillRect(40,500,620,26); c.fillStyle='#5c3d1e'; c.fillRect(70,526,24,60); c.fillRect(606,526,24,60);
    patronHg80P(c,350,190,260,300);
    [[0,250],[0,300],[0,350],[0,400]].forEach(([,y])=>{ oeilletHg80(c,300,y,{r:11,lueur:T>=tOeil0?1:0}); oeilletHg80(c,400,y,{r:11,lueur:T>=tOeil0?1:0}); });
    hugoHg80PE(c,860,640,.9,{T});
    if(T>=tHugo0) etiquetteME(c,T>=tBott0?'Hugo, bottier':'Hugo',880,50,48,{z:zoom(T,tHugo0,.45),coul:BLEU});
    if(T>=tCuir0) etiquetteME(c,'en cuir',620,400,50,{z:zoom(T,tCuir0,.45),coul:'#8a5a2b'});
    if(T>=tOeil0) etiquetteME(c,T>=tSym0?'des œillets symétriques':'des œillets',350,650,50,{z:zoom(T,tOeil0,.45),coul:ROSE,lueur:T>=tSym0?1:0});
    tab.maj();
  }
  /* Q1 (x < 512) : un œillet à 2 carreaux à gauche ; A (4 carreaux), B (une ligne plus bas), C (2 carreaux, même ligne) */
  function question1(c,T){ const enR=T>=r1, G1={x:-40,y:156,s:60,cols:9,rows:5};
    atelierHg80PE(c,false); hugoBusteHg80P(c,-24,66,.75);
    const R=quadrillageRSA(c,G1,{nombres:false,depart:0,lw:2}), [xa,ya]=R.xy(4,5), [,yb]=R.xy(4,0);
    axeRSA(c,xa,ya-12,xa,yb+12,{u:1});
    const [px,py]=R.xy(2,2), PT={A:R.xy(8,2),B:R.xy(6,1),C:R.xy(6,2)};
    oeilletHg80(c,px,py,{r:13,lueur:1});
    const tL={A:mq1('A',3),B:mq1('B'),C:mq1('C')}, coulL={A:VIOLET,B:VIOLET,C:VIOLET};
    if(enR&&T>=tLigne1) coulL.C=VERT;
    ['A','B','C'].forEach(L=>{ if(T<tL[L]) return; const [x,y]=PT[L], perce=enR&&L==='C'&&T>=tLigne1;
      if(perce) oeilletHg80(c,x,y,{r:13,coul:ROUGE,lueur:1}); else { c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); c.stroke(); }
      choixSurDessinRSA(c,L,x,y,{cote:L==='B'?[30,26]:(L==='C'?[34,-34]:[0,-38]),r:22,coul:coulL[L],lueur:perce?1:0}); });
    if(!enR){
      if(T>=tDeuxQ1) compteHg80(c,R,2,4,2,(T-tDeuxQ1)/.3,{taille:42,dy:-38});
      if(T>=tGaucheQ1) etiquetteME(c,"à 2 carreaux de l'axe",290,64,40,{z:zoom(T,tGaucheQ1,.45),coul:ORANGE});
      if(T>=tRefletQ1) etiquetteME(c,`son reflet${NBSP}?`,256,542,54,{z:zoom(T,tRefletQ1,.45),coul:ROSE,lueur:1});
      return; }
    compteHg80(c,R,2,4,2,(T-tDeux1)/.3,{taille:42,dy:-38});
    if(T>=tDeuxB1) compteHg80(c,R,4,6,2,(T-tDeuxB1)/.3,{taille:42,dy:-38});
    if(T>=tDeuxB1&&T<tQuatre1) etiquetteME(c,'2 carreaux, même ligne',256,542,44,{z:zoom(T,tDeuxB1,.45),coul:VERT,lueur:T>=tLigne1?1:0});
    if(T>=tQuatre1) etiquetteME(c,`✗ A${NBSP}: 4 carreaux, trop loin`,256,548,38,{z:zoom(T,tQuatre1,.45),coul:ROUGE});
    if(T>=tBas1) etiquetteME(c,`✗ B${NBSP}: une ligne plus bas`,256,642,38,{z:zoom(T,tBas1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : un œillet et son reflet à 6 carreaux ; l'axe au milieu, sans nombre */
  function question2(c,T){ const enR=T>=r2, G2={x:-30,y:250,s:66,cols:8,rows:3};
    atelierHg80PE(c,false); hugoBusteHg80P(c,-24,66,.75);
    const R=quadrillageRSA(c,G2,{nombres:false,depart:0,lw:2}), [xa,ya]=R.xy(4,3), [,yb]=R.xy(4,0);
    axeRSA(c,xa,ya-12,xa,yb+12,{u:1,lueur:enR&&T>=tMilieu2&&T<tSix2?1:0});
    const [px,py]=R.xy(1,1), [qx]=R.xy(7,1);
    oeilletHg80(c,px,py,{r:13}); oeilletHg80(c,qx,py,{r:13,coul:ROUGE});
    /* la flèche des 6 carreaux, au-dessus ; en réponse, ses deux moitiés */
    const yF=py-G2.s;
    if(!enR||T<tTroisA2){ flecheRD(c,px,yF,qx,yF,{u:T>=tSixQ2?entreE(T,tSixQ2,tSixQ2+.5):0,coul:'#e8590c',lw:6}); flecheRD(c,qx,yF,px,yF,{u:T>=tSixQ2?entreE(T,tSixQ2,tSixQ2+.5):0,coul:'#e8590c',lw:6}); }
    else { flecheRD(c,xa,yF,px,yF,{u:1,coul:'#1c7ed6',lw:7}); flecheRD(c,xa,yF,qx,yF,{u:entreE(T,tTroisB2,tTroisB2+.4),coul:'#1c7ed6',lw:7}); }
    if(!enR){
      if(T>=tSixQ2) etiquetteME(c,'6 carreaux',256,G2.y-60,44,{z:zoom(T,tSixQ2,.45),coul:ORANGE});
      if(T>=tAxeQ2) etiquetteME(c,`de l'axe${NBSP}?`,256,520,54,{z:zoom(T,tAxeQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tTroisA2) texteRSA(c,'3',(px+xa)/2,yF-34,44,'#1864ab');
    if(T>=tTroisB2) texteRSA(c,'3',(qx+xa)/2,yF-34,44,'#1864ab');
    if(T>=tSix2){ const s=T>=tTroisB2?'6 = 3 + 3':(T>=tPlus2?'6 = 3 +':(T>=tTroisA2?'6 = 3':'6')); ecrire(c,s,256,512,72,VERT); }
    if(T>=tDist2) etiquetteME(c,`✗ C${NBSP}: 6, entre les 2 points`,256,594,36,{z:zoom(T,tDist2,.45),coul:ROUGE});
    if(T>=tDouze2) etiquetteME(c,T>=tDouble2?`✗ B${NBSP}: 12, le double`:`✗ B${NBSP}: 12`,256,664,36,{z:zoom(T,tDouze2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Cet œillet est'),qa('à deux carreaux'),qa("à gauche de l'axe."),qa('Où Hugo perce-t-il'),qa(`son reflet${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Un œillet et son reflet'),qb('sont à six carreaux'),qb("l'un de l'autre."),qb('À combien de carreaux'),qb(`de l'axe est l'œillet${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le point A',tqa('A',3),tqa('A',3)+.4],['le point B',tqa('B'),tqa('B')+.4],['le point C',tqa('C'),tqa('C')+.4]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('2 carreaux, même ligne',[tDeuxB1,mr1('carreaux',2),mr1('même'),tLigne1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A',3),tqb('trois')],['12',tqb('B'),tqb('douze')],['6',tqb('C'),tqb('six',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('3 carreaux',[tTroisC2,mr2('carreaux')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,co+5,"Le symétrique<br>d'un point");
  return { clips,FIN,titre:'Les œillets du bottier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ax,co,ha,q1,r1,q2,r2,ap,f],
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
