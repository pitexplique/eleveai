/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 09 : « Les étages du laveur de vitres » (micro ce1_ordinal_jusqu_cent), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-ordinaux-paysage.json.
   Paul, le laveur de vitres (casquette, salopette, raclette), monte étage par étage dans sa nacelle.
   1ᵉʳ, 2ᵉ, 3ᵉ, 4ᵉ (rangDO, exposant dessiné) ; « deux → deuxième » ; 21 → 21ᵉ ; 100 → 100ᵉ.
   Questions : 4ᵉ étage + 1 étage → A 5ᵉ étage ; une fenêtre marquée « 12ᵉ » → C douzième.
   Zone visible du tableau ≈ x 0 → 1056 ; questions à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* La rue : le ciel, le trottoir */
function rueDo9PE(c){ const g=c.createLinearGradient(0,-40,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,800); c.fillStyle='#ced4da'; c.fillRect(-170,700,1396,60);
  c.fillStyle='rgba(255,255,255,.85)'; for(const [x,y,r] of [[120,90,40],[170,80,52],[230,95,38],[1000,140,34],[960,130,44]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }
/* L'immeuble : centré en x, largeur w, n niveaux (0 = rez-de-chaussée) de hauteur hE, posé sur yBas ;
   lueurs {k: 0→1} : un étage qui s'éclaire ; renvoie yE(k) = le milieu de l'étage k */
function immeubleDo9PE(c,x,yBas,w,n,hE,{lueurs={},fen=3}={}){ const yE=k=>yBas-(k+.5)*hE, yTop=yBas-n*hE;
  c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yTop,w,n*hE); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(x-w/2-12,yTop-16,w+24,18);
  for(let k=0;k<n;k++){ const y=yE(k), l=Math.min(1,lueurs[k]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.75*l})`; c.fillRect(x-w/2+3,y-hE/2+2,w-6,hE-4); }
    c.strokeStyle='rgba(166,124,46,.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,y+hE/2); c.lineTo(x+w/2,y+hE/2); c.stroke();
    if(k===0){ c.fillStyle='#8a5a2b'; c.fillRect(x-hE*.3,y-hE*.4,hE*.6,hE*.9); continue; }
    const fw=Math.min(hE*.6,w/(fen*1.6)); for(let i=0;i<fen;i++){ const fx=x-w/2+(i+.5)*w/fen;
      c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.rect(fx-fw/2,y-hE*.3,fw,hE*.6); c.fill(); c.stroke();
      c.strokeStyle='rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(fx-fw*.3,y-hE*.2); c.lineTo(fx-fw*.05,y-hE*.05); c.stroke(); } }
  return yE; }
/* Paul, le laveur de vitres, dans sa nacelle : (x, y) = le plancher de la nacelle ; yCable = d'où pendent les câbles */
function nacelleDo9PE(c,x,y,s,yCable,T=0){ c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-70*s,yCable); c.lineTo(x-70*s,y-70*s); c.moveTo(x+70*s,yCable); c.lineTo(x+70*s,y-70*s); c.stroke();
  c.save(); c.translate(x,y); c.scale(s,s);
  /* Paul : casquette rouge, salopette bleue, raclette levée */
  const ra=Math.sin(T*2.4)*14;
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-22,-120,44,80,10); c.fill();
  c.strokeStyle='#e0a370'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(18,-110); c.lineTo(44,-150+ra); c.stroke();
  c.fillStyle='#495057'; c.fillRect(38,-176+ra,12,30); c.fillStyle='#212529'; c.fillRect(26,-184+ra,36,10);
  c.fillStyle='#e0a370'; c.beginPath(); c.arc(0,-142,22,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-148,23,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-152,32,7);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-8,-142,3,0,7); c.arc(8,-142,3,0,7); c.fill();
  /* la nacelle et son seau */
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(-80,-60,160,60); c.fill(); c.stroke();
  for(let i=-60;i<=60;i+=30){ c.beginPath(); c.moveTo(i,-60); c.lineTo(i,0); c.stroke(); }
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(42,-82); c.lineTo(70,-82); c.lineTo(66,-60); c.lineTo(46,-60); c.closePath(); c.fill();
  c.restore(); }
/* La grande fenêtre (question 2) : (x, y) = le centre */
function fenetreDo9PE(c,x,y,w,h){ c.fillStyle='#e9c46a'; c.fillRect(x-w/2-30,y-h/2-30,w+60,h+60);
  c.fillStyle='#a5d8ff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x,y-h/2); c.lineTo(x,y+h/2); c.stroke();
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w*.38,y-h*.3); c.lineTo(x-w*.2,y-h*.12); c.moveTo(x+w*.12,y-h*.3); c.lineTo(x+w*.3,y-h*.12); c.stroke(); }
/* Une ligne écrite en morceaux */
function ligneDo9PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['ordinaux']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.405,'01-premier':2.86,'02-ieme':9.55,'03-grands':6.615,'04-question':17.875,'04b-reponse':7.635,
    '05-question':12.28,'05b-reponse':8.385,'06-appris':8.845,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-premier':1.2,'02-ieme':1.2,'03-grands':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pr,ie,gr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPaul0=m0('Paul'), tImm0=m0('immeuble');
  const m1=(w,n=1)=>mot('01-premier',w,n), tPrem1=m1('premier');
  const m2=(w,n=1)=>mot('02-ieme',w,n), tDeux2=m2('deuxième'), tTrois2=m2('troisième'), tQuat2=m2('quatrième'), tIeme2=m2('ième'), tNb2=m2('nombre'), tDeuxN2=m2('deux'), tDeuxB2=m2('deuxième',2);
  const m3=(w,n=1)=>mot('03-grands',w,n), tVingt3=m3('vingt'), tVingtB3=m3('vingt',2), tUnieme3=m3('unième'), tCent3=m3('Cent'), tCentieme3=m3('centième');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatQ1=mq1('quatrième'), tMonteQ1=mq1('monte'), tEtageQ1=mq1('étage',2), tOuQ1=mq1('Où');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCinq1r=mr1('cinquième'), tMonte1r=mr1('monte'), tCinqB1r=mr1('cinquième',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tRangQ2=mq2('rang');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDouze2r=mr2('Douze'), tDouzieme2r=mr2('douzième'), tDeux2r=mr2('deux'), tUn2r=mr2('un');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPremA=mA('premier'), tDeuxA=mA('deuxième'), tTroisA=mA('troisième'), tIemeA=mA('ième');
  const finTitre=tPaul0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  /* l'étage de la nacelle : suit des instants, en glissant doucement */
  const etageA=(T,pas)=>{ let e=pas[0][1]; for(let i=1;i<pas.length;i++){ const [t,v]=pas[i]; if(T>=t-.6) e=pas[i-1][1]+(v-pas[i-1][1])*douxE(entreE(T,t-.6,t)); } return e; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPremA) rangDO(c,1,300,260,110,{coul:CRAIE.blanc,z:zoom(T,tPremA,.45)});
      if(T>=tDeuxA) rangDO(c,2,510,260,110,{coul:CRAIE.blanc,z:zoom(T,tDeuxA,.45)});
      if(T>=tTroisA){ rangDO(c,3,720,260,110,{coul:CRAIE.blanc,z:zoom(T,tTroisA,.45)}); ecrire(c,'…',860,270,100,CRAIE.blanc); }
      if(T>=tIemeA) ecrire(c,'nombre + ième',528,450,90*zoom(T,tIemeA,.4),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la fenêtre marquée 12ᵉ */
      rueDo9PE(c); const enR=T>=r2;
      if(!enR){ fenetreDo9PE(c,247,400,300,330); rangDO(c,12,247,150,96,{carton:true,z:zoom(T,q2+.3,.45)});
        if(T>=tRangQ2) rondNombreE(c,'?',440,150,44,{z:zoom(T,tRangQ2,.5),coul:ORANGE}); }
      else {
        if(T>=tDouze2r) ecrire(c,`12${NBSP}: douze`,247,62,58*zoom(T,tDouze2r,.4),FONCE);
        if(T>=tDouzieme2r) rangDO(c,12,247,152,58,{suite:': douzième',z:zoom(T,tDouzieme2r,.45),lueur:1,coul:ROSE});
        fenetreDo9PE(c,247,370,220,170); rangDO(c,12,247,370,70,{carton:true});
        if(T>=tDeux2r) rangDO(c,2,120,600,72,{carton:true,z:zoom(T,tDeux2r,.45)});
        if(T>=tUn2r) rangDO(c,21,360,600,72,{carton:true,z:zoom(T,tUn2r,.45)}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Paul au 4ᵉ étage, il monte d'un étage */
      rueDo9PE(c); const enR=T>=r1;
      const e=enR?etageA(T,[[0,4],[tMonte1r,5]]):4;
      const lu={}; if(T>=tQuatQ1&&!(enR&&T>=tCinq1r)) lu[4]=1; if(enR&&T>=tCinq1r) lu[5]=1;
      const yE=immeubleDo9PE(c,110,705,360,6,95,{lueurs:lu,fen:3});
      nacelleDo9PE(c,110,705-e*95-8,1.05,705-6*95-16,T);
      if(T>=tQuatQ1) rangDO(c,4,425,yE(4),62,{carton:true,z:zoom(T,tQuatQ1,.45)});
      if(!enR){
        if(T>=tMonteQ1){ const u=entreE(T,tMonteQ1,tEtageQ1); c.strokeStyle=ORANGE; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(338,yE(4)-20); c.lineTo(338,yE(4)-20-70*u); c.stroke();
          if(u>=1){ c.fillStyle=ORANGE; c.beginPath(); c.moveTo(338,yE(5)-14); c.lineTo(320,yE(5)+12); c.lineTo(356,yE(5)+12); c.closePath(); c.fill(); } }
        if(T>=tEtageQ1) etiquetteME(c,'+ 1 étage',240,48,44,{z:zoom(T,tEtageQ1,.45),coul:ORANGE});
        if(T>=tOuQ1) rondNombreE(c,'?',425,yE(5),42,{z:zoom(T,tOuQ1,.5),coul:ORANGE}); }
      else {
        if(T>=tCinq1r) rangDO(c,5,425,yE(5),62,{carton:true,z:zoom(T,tCinq1r,.45),lueur:1});
        if(T>=tCinqB1r){ const zc=zoom(T,tCinqB1r,.45); rangDO(c,5,415,400,60,{z:zc,coul:ROSE}); if(zc>0) ecrire(c,'cinquième',415,470,Math.round(42*Math.min(1.15,zc)),ROSE); } }
      tab.maj(); return; }

    if(T>=gr){ /* les grands nombres : 21 → 21ᵉ, 100 → 100ᵉ ; un très haut immeuble */
      rueDo9PE(c);
      const lu={}; if(T>=tUnieme3) lu[21]=1;
      immeubleDo9PE(c,790,705,250,30,22.6,{lueurs:lu,fen:4});
      if(T>=tUnieme3) rangDO(c,21,985,705-21.5*22.6,52,{carton:true,z:zoom(T,tUnieme3,.45)});
      if(T>=tVingt3) ecrire(c,'21',130,250,90*zoom(T,tVingt3,.4),FONCE);
      if(T>=tVingtB3) ecrire(c,'→',260,250,80*zoom(T,tVingtB3,.4),ORANGE);
      if(T>=tUnieme3) rangDO(c,21,400,250,90,{z:zoom(T,tUnieme3,.45),coul:ROSE});
      if(T>=tCent3) ecrire(c,'100',130,450,90*zoom(T,tCent3,.4),FONCE);
      if(T>=tCentieme3){ ecrire(c,'→',260,450,80,ORANGE); rangDO(c,100,420,450,90,{z:zoom(T,tCentieme3,.45),coul:ROSE}); }
      tab.maj(); return; }

    /* l'immeuble : Paul monte étage par étage (1ᵉʳ, puis 2ᵉ, 3ᵉ, 4ᵉ) */
    rueDo9PE(c);
    const e=T<ie?1:etageA(T,[[0,1],[tDeux2,2],[tTrois2,3],[tQuat2,4]]);
    const lu={}; if(T>=tPrem1) lu[Math.round(e)]=1;
    const yE=immeubleDo9PE(c,660,705,340,6,105,{lueurs:lu});
    nacelleDo9PE(c,660,705-e*105-8,1.1,705-6*105-16,T);
    if(T>=tPrem1) rangDO(c,1,960,yE(1),52,{suite:'étage',carton:true,z:zoom(T,tPrem1,.45)});
    [[2,tDeux2],[3,tTrois2],[4,tQuat2]].forEach(([k,t])=>{ if(T>=t) rangDO(c,k,960,yE(k),52,{suite:'étage',carton:true,z:zoom(T,t,.45)}); });
    if(T>=tIeme2) ecrire(c,'nombre + ième',230,230,54*zoom(T,tIeme2,.4),BLEU);
    ligneDo9PE(c,[['deux',tDeuxN2],[' → ',tDeuxB2,ORANGE],['deuxième',tDeuxB2,ROSE]],230,340,50,T,FONCE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Paul est'),qa('au quatrième étage.'),qa('Il monte d\'un étage.'),qa('Où est-il ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Comment se lit'),qb('ce rang ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5<sup>e</sup> étage',tqa('A'),tqa('étage',3)],['3<sup>e</sup> étage',tqa('B'),tqa('étage',4)],['4<sup>e</sup> étage',tqa('C'),tqa('étage',5)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Après le quatrième'),ra('vient le cinquième.'),ra('Il monte :'),ra('cinquième étage !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['deuxième',tqb('A'),tqb('deuxième')],['vingt et unième',tqb('B'),tqb('unième')],['douzième',tqb('C'),tqb('douzième')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Douze, douzième.'),rb('Le deuxième'),rb('s\'écrit deux,'),rb('et le vingt et unième,'),rb('vingt et un.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-ieme')-.3,'1<sup>er</sup>, 2<sup>e</sup>, 3<sup>e</sup>…<br>quel étage&nbsp;?');
  return { clips,FIN,titre:'Les étages du laveur de vitres',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pr,ie,gr,q1,r1,q2,r2,ap,f],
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
