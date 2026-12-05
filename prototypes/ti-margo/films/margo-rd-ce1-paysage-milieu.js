/* ============================================================
   Série Ti Margo, repérage + droites CE1 — PAYSAGE 12 : « Les cahiers de la relieuse » (micro ce1_droite_milieu), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-milieu-paysage.json.
   Léa, la relieuse (feuilles, fil, grosse aiguille, presse), plie les feuilles en deux, pile au milieu. Le milieu coupe un segment en deux morceaux
   de même longueur ; on le trouve en pliant, un bout pile sur l'autre ; 8 cm → 4 + 4. Questions : le bon pliage → A ; bande de 10 cm → 5 cm (C).
   Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* L'atelier de reliure : mur vert d'eau, étagère de livres, table */
function atelierRd12PE(c){ c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800); c.fillStyle='#c3fae8'; for(let x=-170;x<1230;x+=84) c.fillRect(x,-40,30,700);
  c.fillStyle='#8a5a2b'; c.fillRect(560,150,520,18); const cols=['#e03131','#1c7ed6','#2f9e44','#fab005','#7048e8','#e8590c','#0c8599'];
  for(let k=0;k<17;k++){ const h=80+(k*37)%40; c.fillStyle=cols[k%7]; c.fillRect(575+k*29,150-h,24,h); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(578+k*29,150-h+14,18,5); }
  c.fillStyle='#a0703f'; c.fillRect(-170,640,1396,120); }
/* La presse à relier : deux planches, une grosse vis, une manivelle */
function presseRd12PE(c,x,yBas){ c.fillStyle='#6b4423'; c.fillRect(x-90,yBas-40,180,40); c.fillRect(x-90,yBas-150,180,30);
  c.fillStyle='#f8f9fa'; c.fillRect(x-80,yBas-120,160,80); c.strokeStyle='#ced4da'; c.lineWidth=2; for(let y=yBas-115;y<yBas-40;y+=8){ c.beginPath(); c.moveTo(x-80,y); c.lineTo(x+80,y); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(x-8,yBas-230,16,82); c.fillStyle='#495057'; c.fillRect(x-60,yBas-236,120,12); c.beginPath(); c.arc(x-60,yBas-230,10,0,7); c.arc(x+60,yBas-230,10,0,7); c.fill(); }
/* Une bobine de fil et sa grosse aiguille */
function bobineRd12PE(c,x,yBas){ c.fillStyle='#c08552'; c.fillRect(x-30,yBas-12,60,12); c.fillRect(x-30,yBas-80,60,12); c.fillStyle='#e64980'; c.fillRect(x-24,yBas-68,48,56);
  c.strokeStyle='#c2255c'; c.lineWidth=2; for(let y=yBas-64;y<yBas-12;y+=6){ c.beginPath(); c.moveTo(x-24,y); c.lineTo(x+24,y+3); c.stroke(); }
  c.strokeStyle='#e64980'; c.lineWidth=3; c.beginPath(); c.moveTo(x+24,yBas-40); c.quadraticCurveTo(x+80,yBas-10,x+120,yBas-30); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x+110,yBas-20); c.lineTo(x+190,yBas-50); c.stroke(); }
/* Une feuille posée à plat (x1 → x2, y = le milieu, h = la hauteur), dont la moitié GAUCHE se rabat sur la droite (u : 0 → 1) ;
   pli : le pli marqué (pointillés) ; coul = la couleur ; renvoie rien */
function feuillePlieeRd12PE(c,x1,x2,y,h,u=0,{coul='#fffdf5',bord='#adb5bd',pli=false,lueurPli=0}={}){ const xp=(x1+x2)/2, L=xp-x1, k=Math.cos(Math.PI*Math.min(1,Math.max(0,u)));
  c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(xp+8,y-h/2+10,x2-xp,h);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.fillRect(xp,y-h/2,x2-xp,h); c.strokeRect(xp,y-h/2,x2-xp,h);
  const xe=xp-L*k; c.fillStyle=k>=0?coul:'#e9ecef'; c.fillRect(Math.min(xp,xe),y-h/2-(k<0?7:0),Math.abs(xp-xe),h); c.strokeRect(Math.min(xp,xe),y-h/2-(k<0?7:0),Math.abs(xp-xe),h);
  if(pli&&u<=0.001){ halo_RD(c,xp,y,h*.7,lueurPli); c.strokeStyle='#495057'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(xp,y-h/2); c.lineTo(xp,y+h/2); c.stroke(); c.setLineDash([]); }
  return xe; }
/* Une bande pliée vue de dessus (pour les choix) : le pli à gauche (xf), la couche du dessous jusqu'à xf+L1 (bout B), celle du dessus jusqu'à xf+L2 (bout A) */
function bandePlieeRd12PE(c,xf,y,L1,L2,{h=56,T=0,ok=0,defaut=0}={}){
  c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.roundRect(xf,y-h/2+10,L1,h,[16,0,0,16]); c.fill(); c.stroke();
  c.fillStyle='#ffe8cc'; c.beginPath(); c.roundRect(xf,y-h/2-6,L2,h,[16,0,0,16]); c.fill(); c.stroke();
  if(ok){ halo_RD(c,xf+L1,y+2,40,1); }
  if(defaut){ const a=.45+.55*(.5+.5*Math.sin(T*9)), x=xf+Math.min(L1,L2); c.strokeStyle=`rgba(224,49,49,${a})`; c.lineWidth=6; c.beginPath(); c.roundRect(x-4,y-h/2-14,Math.abs(L1-L2)+12,h+32,8); c.stroke(); } }
/* Léa, la relieuse : cheveux longs bruns, blouse violette, tablier gris, lunettes rondes ; (x, yBas) = les pieds ; une feuille dans la main */
function relieuseRd12PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#862e9c'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.fillStyle='#6b3410'; c.beginPath(); c.roundRect(-44,-310,88,120,30); c.fill();
  const hd=[98,-206+6*Math.sin(T*2)];
  c.strokeStyle='#9c36b5'; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-68,-176); c.lineTo(-42,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#9c36b5'; c.strokeStyle='#5f3dc4'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.beginPath(); c.roundRect(-36,-210,72,170,10); c.fill(); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#6b3410'; c.beginPath(); c.arc(0,-296,37,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-13,-284,10,0,7); c.moveTo(23,-284); c.arc(13,-284,10,0,7); c.moveTo(-3,-284); c.lineTo(3,-284); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-284,3.5,0,7); c.arc(13,-284,3.5,0,7); c.fill();
  c.strokeStyle='#7c2d12'; c.lineWidth=3; c.beginPath(); c.arc(0,-266,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-42,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Un calcul qui s'écrit morceau par morceau, au mot dit : parts = [[texte, instant], …], centré en (x, y) */
function calculRd12PE(c,parts,x,y,taille,coul,T){ c.font=`800 ${taille}px "Segoe UI"`; const ws=parts.map(([s])=>c.measureText(s).width), W=ws.reduce((a,b)=>a+b,0);
  let xx=x-W/2; parts.forEach(([s,t],k)=>{ if(T>=t){ c.save(); const z=zoom(T,t,.4), cx=xx+ws[k]/2; c.translate(cx,y); c.scale(z,z); ecrire(c,s,0,0,taille,coul); c.restore(); } xx+=ws[k]; }); }
/* Une lettre de choix dans un rond blanc (ok = vert) */
function lettreRd12PE(c,L,x,y,{ok=0,r=32}={}){ halo_RD(c,x,y,r*1.6,ok);
  c.fillStyle=ok?'#2f9e44':'#fff'; c.strokeStyle='#17452a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,L,x,y+2,r*1.25,ok?'#fff':'#17452a'); }

FILMS['milieu']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.43,'01-milieu':4.56,'02-plier':7.675,'03-mesure':8.685,'04-question':8.605,'04b-reponse':9.48,
    '05-question':17.235,'05b-reponse':7.365,'06-appris':8.33,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-milieu':1.2,'02-plier':1.2,'03-mesure':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mi,pl,me,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLea0=m0('Léa'), tCah0=m0('cahiers'), tPlie0=m0('plie'), tMil0=m0('milieu');
  const m1=(w,n=1)=>mot('01-milieu',w,n), tMil1=m1('milieu'), tDeux1=m1('deux'), tMeme1=m1('même');
  const m2=(w,n=1)=>mot('02-plier',w,n), tPlie2=m2('plie'), tA2=m2('A'), tB2=m2('B'), tPli2=m2('pli'), tTombe2=m2('tombe'), tMil2=m2('milieu');
  const m3=(w,n=1)=>mot('03-mesure',w,n), tHuit3=m3('huit'), tQuatre3=m3('quatre'), tQ2=m3('quatre',2), tPlus3=m3('plus'), tQ3=m3('quatre',3), tHuit23=m3('huit',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tPliageQ=mq1('pliage');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1r=mr1('A'), tPile1r=mr1('pile'), tB1r=mr1('B'), tDep1r=mr1('dépasse');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDixQ=mq2('dix'), tComb=mq2('combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2r=mr2('C'), tCinq1=mr2('Cinq'), tPlus2=mr2('plus'), tCinq2=mr2('cinq',2), tDix2=mr2('dix'), tCinq3=mr2('cinq',3);
  const mA=(w,n=1)=>mot('06-appris',w,n), tMilA=mA('milieu'), tDeuxA=mA('deux'), tMemeA=mA('même'), tPlieA=mA('plie'), tBoutA=mA('bout'), tAutreA=mA("l'autre");
  const finTitre=tLea0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#e03131', JAUNE='#ffd43b', BLANC='#f8f9fa', BLEU='#1c7ed6';
  const XA=130, XB=930, XM=530, YS=360;

  /* le segment sur sa bande de papier, ses deux moitiés colorées (u) */
  function bande(c,{moities=0,pointMil=0,lueurMil=0}={}){ c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(XA-50+8,YS-60+10,XB-XA+100,120);
    c.fillStyle='#fff3bf'; c.strokeStyle='#e8a849'; c.lineWidth=3; c.fillRect(XA-50,YS-60,XB-XA+100,120); c.strokeRect(XA-50,YS-60,XB-XA+100,120);
    if(moities>0){ c.globalAlpha=Math.min(1,moities); segmentRD(c,XA,YS,XM,YS,{coul:BLEU,lw:12,bouts:false}); segmentRD(c,XM,YS,XB,YS,{coul:BLEU,lw:12,bouts:false}); c.globalAlpha=1; }
    else segmentRD(c,XA,YS,XB,YS,{coul:'#212529',lw:8});
    pointRD(c,XA,YS,{r:18,nom:'A',taille:56,cote:[-1.3,-2.3]}); pointRD(c,XB,YS,{r:18,nom:'B',taille:56,cote:[-.4,-2.3]});
    if(pointMil>0) pointRD(c,XM,YS,{r:20,coul:ROUGE,z:pointMil,lueur:lueurMil}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tMilA-.2){ segmentRD(c,40,250,320,250,{coul:BLANC,lw:8}); pointRD(c,180,250,{r:16,coul:JAUNE});
        ecrire(c,'le milieu :',380,215,56*zoom(T,tMilA-.2,.4),JAUNE,'left'); }
      if(T>=tDeuxA){ segmentRD(c,40,250,180,250,{coul:CRAIE.r0,lw:8,bouts:false}); segmentRD(c,180,250,320,250,{coul:CRAIE.r0,lw:8,bouts:false}); pointRD(c,180,250,{r:16,coul:JAUNE});
        ecrire(c,'2 morceaux',380,285,46*zoom(T,tDeuxA,.4),BLANC,'left'); }
      if(T>=tMemeA) ecrire(c,'de même longueur',652,285,46*zoom(T,tMemeA,.4),BLANC,'left');
      if(T>=tPlieA-.2){ const u=entreE(T,tPlieA,tAutreA); feuillePlieeRd12PE(c,40,320,520,70,u,{coul:'#ffe8cc',bord:'#d9480f'});
        ecrire(c,'je plie :',380,485,56*zoom(T,tPlieA-.2,.4),CRAIE.r2,'left'); }
      if(T>=tBoutA) ecrire(c,`un bout pile sur l'autre`,380,555,46*zoom(T,tBoutA,.4),BLANC,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : une bande de 10 cm pliée en deux */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      if(T>=tDixQ) etiquetteME(c,`10${NBSP}cm`,260,160,72,{z:zoom(T,tDixQ,.45),coul:ROSE});
      feuillePlieeRd12PE(c,40,480,330,90,0,{coul:'#ffd8a8',bord:'#d9480f',pli:true,lueurPli:enR&&T>=tCinq3?1:0});
      c.strokeStyle='#212529'; c.lineWidth=4; for(const x of [40,480]){ c.beginPath(); c.moveTo(x,270); c.lineTo(x,390); c.stroke(); }
      if(!enR&&T>=tComb){ rondNombreE(c,'?',150,460,42,{z:zoom(T,tComb,.5),coul:ORANGE}); rondNombreE(c,'?',370,460,42,{z:zoom(T,tComb,.5),coul:ORANGE}); }
      if(enR){ if(T>=tCinq1) etiquetteME(c,`5${NBSP}cm`,150,460,50,{z:zoom(T,tCinq1,.45),coul:BLEU}); if(T>=tCinq2) etiquetteME(c,`5${NBSP}cm`,370,460,50,{z:zoom(T,tCinq2,.45),coul:BLEU});
        calculRd12PE(c,[['5',tCinq1],[' + ',tPlus2],['5',tCinq2],[' = 10',tDix2]],260,580,64,'#212529',T); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois bandes pliées */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      /* 04/12 (relecture HD) : bandes plus grandes, bouts qui dépassent bien visibles, plus de lettres sur les bandes ; « dépasse » sous B ET sous C */
      [[150,330,330],[360,330,400],[570,400,330]].forEach(([y,L1,L2],k)=>{
        lettreRd12PE(c,'ABC'[k],36,y,{ok:enR&&k===0&&T>=tA1r?1:0});
        bandePlieeRd12PE(c,96,y,L1,L2,{h:76,T,ok:enR&&k===0&&T>=tPile1r&&T<tB1r,defaut:enR&&k>0&&T>=tB1r});
        /* 05/12 (2e relecture HD) : « dépasse » À DROITE de la partie qui dépasse (B et C), plus entre deux bandes */
        if(enR&&k>0&&T>=tDep1r) ecrire(c,'dépasse',96+Math.max(L1,L2)+30,y+2,48*zoom(T,tDep1r,.4),ROUGE,'left'); });
      if(!enR&&T>=tPliageQ) rondNombreE(c,'?',470,40,36,{z:zoom(T,tPliageQ,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=me){ /* 8 cm : 4 cm de chaque côté du milieu */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
      bande(c,{moities:1,pointMil:1});
      if(T>=tHuit3) etiquetteME(c,`8${NBSP}cm`,XM,150,76,{z:zoom(T,tHuit3,.45),coul:ROSE});
      if(T>=tQuatre3){ etiquetteME(c,`4${NBSP}cm`,(XA+XM)/2,480,58,{z:zoom(T,tQuatre3,.45),coul:BLEU}); etiquetteME(c,`4${NBSP}cm`,(XM+XB)/2,480,58,{z:zoom(T,tQuatre3+.1,.45),coul:BLEU}); }
      calculRd12PE(c,[['4',tQ2],[' + ',tPlus3],['4',tQ3],[' = 8',tHuit23]],XM,620,76,'#212529',T);
      tab.maj(); return; }

    if(T>=pl){ /* plier : le bout A vient pile sur le bout B */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
      const u=T<tPli2?douxE(entreE(T,tPlie2,tB2+.1)):1-douxE(entreE(T,tPli2,tTombe2+.3));
      const H=120; feuillePlieeRd12PE(c,XA-50,XB+50,YS,H,u,{coul:'#fff3bf',bord:'#e8a849',pli:true,lueurPli:T>=tMil2?1:0});
      if(u<.02){ bande(c,{pointMil:T>=tMil2?zoom(T,tMil2,.5):0,lueurMil:T>=tMil2?1:0});
        if(T>=tPli2){ c.strokeStyle='#495057'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(XM,YS-60); c.lineTo(XM,YS+60); c.stroke(); c.setLineDash([]); } }
      else { pointRD(c,XB,YS,{r:18,nom:'B',taille:56,cote:[-.4,-2.3],lueur:T>=tB2&&T<tPli2?1:0});
        const xa=XM-(XM-XA)*Math.cos(Math.PI*u); pointRD(c,xa,YS-(u>.5?7:0),{r:18,nom:'A',taille:56,cote:[-1.3,-2.3],lueur:T>=tA2&&T<tPli2?1:0}); }
      if(T>=tMil2) etiquetteME(c,'le milieu',XM,140,66,{z:zoom(T,tMil2,.45),coul:ROSE,lueur:1});
      if(T>=tB2&&T<tPli2) etiquetteME(c,'pile',XB-80,560,60,{z:zoom(T,tB2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=mi){ /* le milieu : deux morceaux de la même longueur */
      c.fillStyle='#e6fcf5'; c.fillRect(-170,-40,1396,800);
      bande(c,{moities:T>=tDeux1?entreE(T,tDeux1,tDeux1+.3):0,pointMil:T>=tMil1?zoom(T,tMil1,.5):0,lueurMil:T>=tMil1&&T<tDeux1?1:0});
      if(T>=tMil1) etiquetteME(c,'le milieu',XM,150,66,{z:zoom(T,tMil1,.45),coul:ROSE});
      if(T>=tMeme1) etiquetteME(c,'même longueur',XM,560,62,{z:zoom(T,tMeme1,.45),coul:BLEU,lueur:1});
      tab.maj(); return; }

    /* l'atelier : Léa plie une grande feuille */
    atelierRd12PE(c);
    c.fillStyle='#8a5a2b'; c.fillRect(330,500,900,30); c.fillStyle='#6b4423'; c.fillRect(360,530,26,110); c.fillRect(1100,530,26,110);
    for(let k=0;k<5;k++){ c.fillStyle='#fffdf5'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.fillRect(400,488-k*10,150,10); c.strokeRect(400,488-k*10,150,10); }
    presseRd12PE(c,1020,500); bobineRd12PE(c,620,500);
    if(T>=tCah0-.2){ const u=T>=tPlie0?entreE(T,tPlie0,tMil0+.2):0; feuillePlieeRd12PE(c,560,860,440,90,u,{coul:'#fffdf5'}); }
    relieuseRd12PE(c,190,710,1.6,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel pliage'),qa(`trouve le milieu${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Léa plie une bande'),qb('de dix centimètres.'),qb('À combien de chaque'),qb(`bout est le milieu${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const sv=(L1,L2)=>`<svg width="200" height="74" viewBox="0 0 130 48" style="vertical-align:middle"><rect x="6" y="16" width="${L1}" height="24" rx="6" fill="#ffd8a8" stroke="#d9480f" stroke-width="2"/><rect x="6" y="8" width="${L2}" height="24" rx="6" fill="#ffe8cc" stroke="#d9480f" stroke-width="2"/></svg>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1r-r1,
      phrase:phrase1,pause:pause1,
      choix:[[sv(100,100),tqa('A'),tqa('A')],[sv(100,118),tqa('B'),tqa('B')],[sv(118,100),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tA1r,'A !']],
      reponse:[ra('Les deux bouts sont'),ra(`pile l'un sur l'autre :`),ra('le pli est au milieu.'),ra('Sur la B et sur la C,'),ra('un bout dépasse.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`10${NBSP}cm`,tqb('A'),tqb('centimètres',2)],[`2${NBSP}cm`,tqb('B'),tqb('centimètres',3)],[`5${NBSP}cm`,tqb('C'),tqb('centimètres',4)]],
      tete:[[r2+.1,'Réponse '],[tC2r,'C !']],
      reponse:[rb(`Cinq plus cinq, dix${NBSP}:`),rb('le milieu est'),rb('à cinq centimètres'),rb('de chaque bout.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-milieu')-.3,'Le milieu<br>par pliage');
  return { clips,FIN,titre:'Les cahiers de la relieuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mi,pl,me,q1,r1,q2,r2,ap,f],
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
