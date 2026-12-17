/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 02 : « Les briques du maçon » (notion « Voir et compter jusqu'à 10 »,
   micro gs_quantite_constituer), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-gs-prendre-paysage.json.
   Paul, maçon, veut six briques : on prend en comptant et on s'arrête à six ; trop / pas assez.
   Q1 : sept briques, dans quelle brouette ? rouge 8, bleue 7, verte 6 → B.
   Le voyage unique : compter 5 maçons, garder cinq dans sa tête, rapporter 5 casques ; un casque à chacun.
   Q2 : un verre pour chacun des 6 maçons → C (6). Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Grands dessins : pendant une question et sa réponse, la caméra s'approche (tableau visible de x = -103 à 1159) ; la carte
   occupe x > 745 et y < 505.
   ============================================================ */

FILMS['prendre']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.3,'01-demande':8.965,'02-prendre':23.245,'03-trop':13.49,'04-question':16.63,'04b-reponse':30.565,
    '05-voyage':27.235,'06-donner':9.325,'07-question':20.31,'07b-reponse':30.29,'08-appris':13.095,'09-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-demande':1.2,'02-prendre':1.2,'03-trop':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-voyage':1.2,'06-donner':1.4,'07-question':10.4,'07b-reponse':1.4,'08-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,dem,pri,tro,q1,r1,voy,don,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['09-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const NBf=['une','deux','trois','quatre','cinq','six','sept'], NBm=['un','deux','trois','quatre','cinq','six'];
  const m0=(w,k=1)=>mot('00-accroche',w,k), tChantier0=m0('chantier'), tPaul0=m0('Paul'), tMacon0=m0('maçon'), tBriques0=m0('briques'), tPrendre0=m0('prendre');
  const m1=(w,k=1)=>mot('01-demande',w,k), tSix1=m1('six'), tGarde1=m1('garde');
  const m2=(w,k=1)=>mot('02-prendre',w,k), tPrends2=m2('prends');
  const dits2=NBf.slice(0,6).map((w,k)=>k===0?m2('une',2):m2(w)), touch2=dits2.map((t,k)=>k===0?t-.55:m2('encore',k));
  const tSixP2=m2('six',2), tArrete2=m2('marrete');
  const m3=(w,k=1)=>mot('03-trop',w,k), tTrop3=m3('trop'), tSi3=m3('Si',2), tTrou3=m3('trou'), tAvec3=m3('Avec'), tFini3=m3('fini');
  const mq1=(w,k=1)=>mot('04-question',w,k), tSeptQ1=mq1('sept'), tMontreQ1=mq1('Montre'), tDansQ1=mq1('Dans');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tSeptF1=mr1('sept',2), tRouge1=mr1('rouge'), tVerte1=mr1('verte');
  const dits4=NBf.map((w,k)=>k===0?mr1('une'):mr1(w)), touch4=dits4.map((t,k)=>k===0?t-.55:mr1('encore',k));
  const m5=(w,k=1)=>mot('05-voyage',w,k), tCasque5=m5('casque'), tCabane5=m5('cabane'), tGarde5=m5('garde'), tChercher5=m5('chercher'), tVoyage5=m5('voyage');
  const dits5=NBm.slice(0,5).map(w=>m5(w)), touch5=dits5.map((t,k)=>k===0?t-.55:m5('encore',k));
  const m6=(w,k=1)=>mot('06-donner',w,k), tDonne6=m6('donne'), tSien6=m6('sien'), tPris6=m6('pris');
  const mq2=(w,k=1)=>mot('07-question',w,k), tManger2=mq2('manger'), tVerre2=mq2('verre'), tCombien2=mq2('Combien'), tMontreLe2=mq2('Montre-le');
  const mr2=(w,k=1)=>mot('07b-reponse',w,k), tC2=mr2('C'), tSixF2=mr2('six',2), tVerres2=mr2('verres'), tAvecCinq2=mr2('Avec'), tAvecSept2=mr2('Avec',2), tTropR2=mr2('trop');
  const dits7=NBm.map(w=>mr2(w)), touch7=dits7.map((t,k)=>k===0?t-.55:mr2('encore',k));
  const mA=(w,k=1)=>mot('08-appris',w,k), tGardeA=mA('garde'), tCompteA=mA('compte'), tArreteA=mA('marrete'), tPasA=mA('Pas');
  const finTitre=tChantier0-.1;

  /* ---------- dessins locaux (suffixe PR) ---------- */
  function chantierPR(c,{sol=600,soleil=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    if(soleil){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-35,80,50,0,7); c.fill(); }
    c.fillStyle='#e9c46a'; c.fillRect(-200,sol,1456,500); c.fillStyle='#d4a373'; c.fillRect(-200,sol+40,1456,500); }
  function briquePR(c,x,y,{w=72,h=34,lueur=0,alpha=1,vide=false}={}){ c.save(); c.globalAlpha=alpha;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(x-w/2-10,y-h/2-10,w+20,h+20,10); c.fill(); }
    if(vide){ c.strokeStyle='#868e96'; c.lineWidth=4; c.setLineDash([10,8]); c.strokeRect(x-w/2,y-h/2,w,h); c.setLineDash([]); c.restore(); return; }
    c.fillStyle='#d9480f'; c.strokeStyle='#862e09'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,4); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.22)'; c.fillRect(x-w/2+5,y-h/2+4,w-10,6); c.restore(); }
  /* un mur de briques (rangées pleines) et une rangée du haut à remplir : n posées sur nPlaces */
  function murPR(c,x,yBas,{rangs=4,cols=6,places=6,posees=0,trou=false}={}){ const w=72,h=34;
    for(let r=0;r<rangs;r++) for(let k=0;k<cols;k++){ const dx=(r%2?w/2:0); const bx=x+(k-cols/2+.5)*w+dx-w/4; if(r%2&&k===cols-1) continue; briquePR(c,bx,yBas-h/2-r*h); }
    const yH=yBas-h/2-rangs*h;
    for(let k=0;k<places;k++){ const bx=x+(k-places/2+.5)*w-w/4; if(k<posees) briquePR(c,bx,yH); else if(trou) briquePR(c,bx,yH,{vide:true}); } }
  const enGrand=(c,x,y,s,f)=>{ c.save(); c.translate(x,y); c.scale(s,s); f(); c.restore(); };
  const murG=(c,x,y,s,o)=>enGrand(c,x,y,s,()=>murPR(c,0,0,o)), tasG=(c,x,y,s,o)=>enGrand(c,x,y,s,()=>tasPR(c,0,0,o)), penseeG=(c,x,y,s,n,o)=>enGrand(c,x,y,s,()=>penseePR(c,0,0,n,o));
  function brouettePR(c,x,yBas,coul,{w=260}={}){ c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round';
    c.beginPath(); c.moveTo(x+w*.35,yBas-w*.28); c.lineTo(x+w*.72,yBas-w*.42); c.stroke(); c.lineCap='butt';
    c.fillStyle='#343a40'; c.beginPath(); c.arc(x-w*.28,yBas-w*.1,w*.1,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x-w*.28,yBas-w*.1,w*.04,0,7); c.fill();
    c.fillStyle='#495057'; c.fillRect(x+w*.2,yBas-w*.2,10,w*.2);
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath();
    c.moveTo(x-w*.5,yBas-w*.42); c.lineTo(x+w*.42,yBas-w*.42); c.lineTo(x+w*.3,yBas-w*.18); c.lineTo(x-w*.36,yBas-w*.18); c.closePath(); c.fill(); c.stroke(); }
  /* les places des briques posées dans une brouette : rangées de 4 au-dessus de la caisse */
  const placesBR=(x,yBas,n,{w=260,bw=52,bh=26}={})=>{ const P=[]; for(let k=0;k<n;k++){ const r=Math.floor(k/4), i=k%4;
      P.push([x-w*.04+(i-1.5)*(bw+4), yBas-w*.42-bh/2-r*(bh+2)]); } return P; };
  function tasPR(c,x,yBas,{n=15}={}){ const P=[[0,0],[-76,0],[76,0],[-152,0],[152,0],[-38,-34],[38,-34],[-114,-34],[114,-34],[0,-68],[-76,-68],[76,-68],[-38,-102],[38,-102],[0,-136]];
    P.slice(0,n).forEach(([dx,dy])=>briquePR(c,x+dx,yBas-17+dy)); }
  function casquePR(c,x,yTete,s=1,{lueur=0}={}){ c.save(); c.translate(x,yTete); c.scale(s,s);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(0,-6,62,0,7); c.fill(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(0,0,48,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-60,-6,120,14,7); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.fillRect(-6,-46,12,40); c.restore(); }
  /* une personne de chantier (personneGS) et, si casque, le casque posé sur la tête */
  const tetePR=(yBas,s)=>yBas-335*s-28*s;
  function maconPR(c,x,yBas,s,haut,{casque=true,bras=0,cheveux='#5c3b1e',peau='#e0a370'}={}){ personneGS(c,x,yBas,s,{haut,tablier:false,cheveux,peau,bras}); if(casque) casquePR(c,x,tetePR(yBas,s),s); }
  function verrePR(c,x,y,s=1,{lueur=0,alpha=1}={}){ c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(s,s);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(0,-24,40,0,7); c.fill(); }
    c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-50); c.lineTo(18,-50); c.lineTo(14,0); c.lineTo(-14,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(116,192,252,.8)'; c.fillRect(-15,-28,30,26); c.restore(); }
  function penseePR(c,x,y,n,{z=1,quoi=null}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z);
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5;
    [[-120,130,14],[-90,95,22]].forEach(([dx,dy,r])=>{ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); c.stroke(); });
    c.beginPath(); c.ellipse(0,0,120,82,0,0,7); c.fill(); c.stroke(); c.restore();
    bulleNbGS(c,x-(quoi?40:0),y,n,{r:58,z}); if(quoi) quoi(c,x+60,y); }
  const anneauPR=(c,x,y,r)=>{ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.setLineDash([]); };

  /* ---------- les scènes ---------- */
  const TAS={x:162,y:690}, BRO={x:765,y:690}, GB={w:540,bw:115,bh:54}, BUL=[765,170];
  const BAN=[[-8,1.12,'#1c7ed6'],[162,1,'#f08c00'],[332,1.19,'#2f9e44'],[502,1.05,'#ae3ec9'],[672,1.14,'#e03131']];
  const yBanc=696, CAB={x:985,y:696};
  /* Q2 : six maçons derrière la table (grands et petits), à gauche ; les verres loin, sur l'étagère, sous la carte */
  const TAB=[[-34,.86,'#1c7ed6'],[104,.98,'#f08c00'],[242,.8,'#2f9e44'],[380,.94,'#ae3ec9'],[518,.84,'#e03131'],[656,.92,'#0b7285']], yTa=470;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois dessins sans texte */
      chantierPR(c,{soleil:false});
      if(T>=tGardeA){ penseeG(c,86,210,1.4,6,{z:zoom(T,tGardeA,.45)}); }
      brouettePR(c,500,690,'#1c7ed6',{w:390}); /* la brouette vide attend dès le début */
      if(T>=tCompteA){ const z=zoom(T,tCompteA,.45); placesBR(500,690,6,{w:390,bw:84,bh:40}).forEach(([x,y])=>briquePR(c,x,y,{w:84,h:40})); mainToucheGS(c,440,420,1.1); bulleNbGS(c,520,110,6,{r:84,z}); }
      if(T>=tArreteA) mainLeveeE(c,1000,570,3,5,'#ffd43b',{lueur:T>=tPasA?.6:0});
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=don){ /* 06 : un casque sur chaque tête */
      chantierPR(c,{soleil:false}); bancPR(c);
      BAN.forEach(([x,s,k],i)=>{ const t0=tDonne6+i*(tSien6-tDonne6)/5, u=douxE(entreE(T,t0,t0+.7));
        maconPR(c,x,yBanc,s,k,{casque:false});
        if(u>0) casquePR(c,x,tetePR(yBanc,s)-130*(1-u),s,{lueur:T>=tPris6?.6:0}); });
      maconPR(c,950,700,1.5,'#1c7ed6',{bras:T>=tPris6?.8:0}); /* Paul, content */
      tab.maj(); return; }
    if(T>=voy){ /* 05 : je compte les maçons (ils ne bougent pas), je garde cinq dans ma tête, un seul voyage */
      chantierPR(c,{soleil:false}); bancPR(c);
      cabanePR(c,CAB.x,CAB.y);
      const n=nbDitGS(T,dits5);
      BAN.forEach(([x,s,k],i)=>{ maconPR(c,x,yBanc,s,k,{casque:false});
        if(T>=touch5[i]-.05&&T<touch5[i]+.6) mainToucheGS(c,x,tetePR(yBanc,s)-30,1); });
      if(n&&T<tGarde5) bulleNbGS(c,920,150,n,{r:92,z:zoom(T,dits5[n-1],.45)});
      if(T>=tGarde5) penseeG(c,935,124,1.25,5,{z:Math.min(1.05,zoom(T,tGarde5,.45))});
      if(T>=tChercher5){ const u=douxE(entreE(T,tChercher5,tVoyage5+.6)), x=CAB.x-62-(CAB.x-62-842)*u;
        for(let k=0;k<5;k++) casquePR(c,x,680-k*40,1); }
      else if(T>=tCasque5) for(let k=0;k<5;k++) casquePR(c,CAB.x-62,680-k*40,1,{lueur:T>=tCabane5&&T<tCabane5+1.2?.7:0});
      tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=tro){ /* 03 : trop, pas assez ; puis juste six */
      chantierPR(c);
      if(T<tAvec3){
        /* un seul grand dessin à la fois : la brouette trop pleine, puis le mur troué */
        if(T<tSi3){ brouettePR(c,330,690,'#868e96',{w:620}); placesBR(330,690,8,{w:620,bw:134,bh:62}).forEach(([x,y])=>briquePR(c,x,y,{w:134,h:62}));
          if(T>=tTrop3){ const u=douxE(entreE(T,tTrop3,tTrop3+.8)); briquePR(c,690+146*u,340+316*u*u,{w:134,h:62}); briquePR(c,740+260*u,250+406*u*u,{w:134,h:62}); anneauPR(c,305,372,290); } }
        else { murG(c,528,690,1.9,{posees:4,trou:true}); if(T>=tTrou3) anneauPR(c,767,399,170); }
      } else { murG(c,330,690,1.6,{posees:6}); if(T>=tFini3) bulleNbGS(c,310,210,6,{r:104,lueur:1,z:zoom(T,tFini3,.45)}); maconPR(c,950,700,1.5,'#1c7ed6',{bras:.8}); }
      tab.maj(); return; }
    if(T>=pri){ /* 02 : je prends une brique au tas, je la pose dans la brouette, je compte ; stop à six */
      chantierPR(c); tasG(c,TAS.x,TAS.y,1.4); brouettePR(c,BRO.x,BRO.y,'#1c7ed6',GB);
      const P=placesBR(BRO.x,BRO.y,6,GB);
      P.forEach(([tx,ty],i)=>{ const {u,main}=trajetGS(T,i,touch2,dits2);
        if(u<=0){ if(main) mainToucheGS(c,TAS.x,TAS.y-242,1.1); return; }
        const [px,py]=sautE([TAS.x,TAS.y-236],[tx,ty],u,140); briquePR(c,px,py,{w:GB.bw,h:GB.bh,lueur:T>=tSixP2?1:0}); });
      const n=nbDitGS(T,dits2); if(n) bulleNbGS(c,...BUL,n,{r:104,z:zoom(T,dits2[n-1],.45),lueur:T>=tSixP2?1:0});
      if(T>=tArrete2) mainLeveeE(c,400,386,2,5,'#ffd43b',{lueur:.5});
      tab.maj(); return; }
    if(T>=dem){ /* 01 : Paul demande six briques : une main et un doigt ; le mur et sa rangée de six places */
      chantierPR(c); murG(c,190,690,1.2,{posees:0,trou:true});
      maconPR(c,980,700,1.5,'#1c7ed6');
      if(T>=tSix1){ mainsGS(c,660,600,6,1.75,{manche:'#1c7ed6'}); bulleNbGS(c,660,150,6,{r:96,z:zoom(T,tSix1,.45)}); }
      if(T>=tGarde1) penseeG(c,240,180,1.45,6,{z:Math.min(1.05,zoom(T,tGarde1,.45))});
      tab.maj(); return; }
    /* l'accroche : le chantier, le mur commencé, le tas, les brouettes, Paul */
    chantierPR(c); murG(c,144,690,1.1,{posees:2}); tasG(c,610,690,1.02,{n:12});
    if(T>=tPaul0) maconPR(c,980,700,1.5,'#1c7ed6',{bras:T>=tMacon0&&T<tMacon0+1.6?.6:0});
    if(T>=tBriques0&&T<tPrendre0) briquePR(c,610,420,{w:170,h:80,lueur:1});
    tab.maj();
  }
  function bancPR(c){ c.fillStyle='#8b5a2b'; c.fillRect(-92,yBanc-130,844,28); c.fillRect(-76,yBanc-102,22,102); c.fillRect(714,yBanc-102,22,102); }
  function cabanePR(c,x0,y0){ const x=0, yBas=0; c.save(); c.translate(x0,y0); c.fillStyle='#a0663a'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(x-130,yBas-230,260,230,6); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-160,yBas-226); c.lineTo(x,yBas-330); c.lineTo(x+160,yBas-226); c.closePath(); c.fill();
    c.fillStyle='#5c3317'; c.fillRect(x+20,yBas-150,80,150); c.restore(); }

  /* Q1 (x < 470) : Paul montre sept ; trois grandes brouettes : rouge 8 et verte 6 en haut, bleue 7 en bas */
  const BR3=[[64,284,'#e03131',8],[270,700,'#1c7ed6',7],[490,284,'#2f9e44',6]], BW={w:316,bw:68,bh:34};
  function question1(c,T){ const enR=T>=r1; chantierPR(c,{sol:170,soleil:false}); /* le sol monte : les trois brouettes sont posées dessus */
    let doigt=null; BR3.forEach(([x,y,k,n],b)=>{ brouettePR(c,x,y,k,BW); const P=placesBR(x,y,n,BW);
      P.forEach(([px,py],i)=>{ let l=0;
        if(enR&&b===1){ const {main}=trajetGS(T,i,touch4,dits4); if(T>=dits4[i]) l=T>=tSeptF1?1:.55; if(main) doigt=[px,py-8]; }
        if(enR&&b===0&&i===7&&T>=tRouge1) l=1;
        briquePR(c,px,py,{w:BW.bw,h:BW.bh,lueur:l}); });
      if(enR&&b===2&&T>=tVerte1){ const P8=placesBR(x,y,8,BW); briquePR(c,P8[6][0],P8[6][1],{w:BW.bw,h:BW.bh,vide:true}); anneauPR(c,P8[6][0],P8[6][1],56); }
      if(enR&&b===0&&T>=tRouge1){ anneauPR(c,P[7][0],P[7][1],56); } });
    if(doigt) mainToucheGS(c,...doigt,.85); /* la main par-dessus les briques */
    if(enR){ const n=nbDitGS(T,dits4); if(n) bulleNbGS(c,636,580,n,{r:84,z:Math.min(1.1,zoom(T,dits4[n-1],.45)),lueur:T>=tSeptF1?1:0}); }
  }
  /* Q2 (x < 470) : six maçons autour d'une table ; l'étagère des verres, loin ; la réponse : un verre devant chacun */
  function question2(c,T){ const enR=T>=r2, servi=enR&&T>=tVerres2; chantierPR(c,{sol:560,soleil:false});
    TAB.forEach(([x,s,k])=>maconPR(c,x,yTa+170*s,s,k));
    /* la table, vue de face : le dessus, puis la nappe */
    c.fillStyle='#e8a865'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-96,yTa+110,814,86,8); c.fill(); c.stroke(); c.fillStyle='#ffd8a8'; c.beginPath(); c.roundRect(-96,yTa,814,120,14); c.fill(); c.stroke();
    if(T>=tManger2&&!servi){ /* la marmite du repas */ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(246,yTa+8,130,78,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(236,yTa-8,150,20,8); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(311,yTa-14,9,0,7); c.fill(); }
    if(!servi){ /* l'étagère des verres, loin de la table */ c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; for(const y of [604,696]){ c.beginPath(); c.roundRect(800,y,340,16,4); c.fill(); c.stroke(); for(let k=0;k<4;k++) verrePR(c,848+k*82,y-2,1.3); } }
    if(!enR) return;
    TAB.forEach(([x,s],i)=>{ if(T>=touch7[i]-.05&&T<touch7[i]+.6) mainToucheGS(c,x,tetePR(yTa+170*s,s)-44*s,.62); });
    const n=nbDitGS(T,dits7); if(n&&!servi) bulleNbGS(c,640,62,n,{r:44,z:Math.min(1.1,zoom(T,dits7[n-1],.45)),lueur:T>=tSixF2?1:0});
    if(servi){ TAB.forEach(([x],i)=>{ const y=yTa+104;
        if(T>=tAvecCinq2&&T<tAvecSept2&&i===5){ verrePR(c,x,y,1.8,{alpha:.25}); anneauPR(c,x,y-44,64); return; }
        verrePR(c,x,y,1.8,{lueur:T<tAvecCinq2?zoom(T,tVerres2+i*.25,.3)>0?.6:0:0}); });
      if(T>=tAvecSept2){ verrePR(c,930,668,2,{lueur:.5}); anneauPR(c,930,618,78); }
      bulleNbGS(c,640,62,6,{r:46,lueur:1}); }
  }

  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('07-question',w,k)-q2;
  const svgBR=k=>`<svg width="120" height="80" viewBox="0 0 120 80" style="vertical-align:middle"><path d="M6 22 H104 L92 52 H20 Z" fill="${k}" stroke="#343a40" stroke-width="4"/><circle cx="30" cy="64" r="12" fill="#343a40"/><path d="M96 34 L118 22" stroke="#495057" stroke-width="6" stroke-linecap="round"/></svg>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('7 🧱 ?',[tSeptQ1,tDansQ1,tDansQ1])],pause:[phraseE('✋',[tMontreQ1])],
      choix:[[svgBR('#e03131'),tqa('A'),tqa('rouge')],[svgBR('#1c7ed6'),tqa('B'),tqa('bleue')],[svgBR('#2f9e44'),tqa('C'),tqa('verte')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('7 🧱',[tSeptF1,tSeptF1])],suite:[] },
    { qc:'07-question',rc:'07b-reponse',finR:fin('07b-reponse')+.8,cpt:fin('07-question')+.1,rebours:10,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('🥛 ?',[tVerre2,tCombien2])],pause:[phraseE('✋',[tMontreLe2])],
      choix:[[mainsSvgGS(7),tqb('A'),tqb('sept')],[mainsSvgGS(5),tqb('B'),tqb('cinq')],[mainsSvgGS(6),tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('6 🥛',[tSixF2,tSixF2])],suite:[] }
  ];

  miniPaysageE(outils,pri+8,`Juste six<br>briques${NBSP}!<div style="font-size:150px;margin-top:10px">🧱🧱🧱</div>`);
  return { clips,FIN,titre:'Les briques du maçon',ceinture:0,finTitre,groupes:[],finClip:'09-abonne',
    cuts:[finTitre,dem,pri,tro,q1,r1,voy,don,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(((T>=q1&&T<voy)||(T>=q2&&T<ap))&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } /* cadrage rapproché */
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
