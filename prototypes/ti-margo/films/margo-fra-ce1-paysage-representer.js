/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 07 : « Le mur de la peintre » (micro ce1_fraction_representer), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-representer-paysage.json.
   Maya, la peintre, doit peindre trois cinquièmes d'un mur déjà partagé en cinq bandes égales : le dénominateur (5) = les bandes,
   le numérateur (3) = les bandes peintes (une, deux, trois).
   Questions : quel dessin montre deux quarts → B (4 parts, 2 coloriées) ; deux tiers d'une porte en 3 bandes → C (deux).
   ⭐ Fractions EMPILÉES (fractionE). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Maya, la peintre : salopette blanche tachée, casquette, rouleau ; (x, yBas) = les pieds (≈ 360 px à s = 1) ; tend 0 → 1 lève le rouleau */
function peintreFr7PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642';
  c.fillStyle='#f1f3f5'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  /* bras : le gauche au repos, le droit tient le rouleau */
  c.strokeStyle=PEAU; c.lineWidth=16; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-54,-150); c.stroke();
  const a=.5+tend*1.3+Math.sin(T*2.2)*.06, hx=38+86*Math.sin(a), hy=-232+86*Math.cos(a);
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  /* le t-shirt et la salopette */
  c.fillStyle='#ffa94d'; c.beginPath(); c.roundRect(-42,-252,84,110,16); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-200,76,80,8); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-40,-150,80,30,6); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(-30,-252,12,56); c.fillRect(18,-252,12,56);
  for(const [tx,ty,col] of [[-16,-170,'#4dabf7'],[14,-140,'#ff8787'],[-6,-110,'#4dabf7'],[22,-60,'#69db7c']]){ c.fillStyle=col; c.beginPath(); c.arc(tx,ty,6,0,7); c.fill(); }
  /* la tête, les tresses, la casquette */
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-36,-270,10,26,.2,0,7); c.ellipse(36,-270,10,26,-.2,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-296,37,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.roundRect(0,-302,58,12,6); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-273,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le rouleau */
  rouleauFr7PE(c,hx,hy,1);
  c.restore(); }
/* Un rouleau de peintre : (x, y) = la main ; le manche monte, le rouleau bleu en haut */
function rouleauFr7PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(0,8); c.lineTo(0,-70); c.lineTo(30,-70); c.lineTo(30,-86); c.stroke();
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-14,-112,88,34,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-8,0,16,34,6); c.fill(); c.restore(); }
/* Un pot de peinture bleue (x, yBas) */
function potFr7PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-50,-110,100,110,8); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(0,-110,50,14,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-50,-80,100,40,4); c.fill();
  c.strokeStyle='#495057'; c.beginPath(); c.arc(0,-110,54,Math.PI*1.05,Math.PI*1.95); c.stroke(); c.restore(); }
/* La fiche de travail : une feuille punaisée (centre) */
function ficheFr7PE(c,x,y,w,h){ c.save(); c.translate(x,y); c.rotate(.03);
  c.fillStyle='#fffdf5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-h/2+14,9,0,7); c.fill(); c.restore(); }
/* L'atelier : le sol bâché, le mur du fond */
function atelierFr7PE(c){ c.fillStyle='#f8f0e3'; c.fillRect(-140,-40,1340,800); c.fillStyle='#ced4da'; c.fillRect(-140,640,1340,120);
  c.fillStyle='#adb5bd'; for(let i=0;i<8;i++) c.fillRect(-140+i*180,640,4,120); }

FILMS['representer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.965,'01-denominateur':6.92,'02-numerateur':5.97,'03-verifier':3.795,'04-question':8.595,'04b-reponse':5.545,
    '05-question':16.235,'05b-reponse':4.665,'06-appris':9.935,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-denominateur':1.2,'02-numerateur':1.2,'03-verifier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,nu,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaya0=m0('Maya'), tTrois0=m0('trois'), tCinquiemes0=m0('cinquièmes'), tMur0=m0('mur'), tCinq0=m0('cinq'), tEgales0=m0('égales');
  const m1=(w,n=1)=>mot('01-denominateur',w,n), tDen1=m1('dénominateur'), tPartage1=m1('partagé'), tEgales1=m1('égales'), tFait1=m1('fait');
  const m2=(w,n=1)=>mot('02-numerateur',w,n), tNum2=m2('numérateur'), tPeins2=m2('peins'), tUne2=m2('Une'), tDeux2=m2('deux'), tTrois2=m2('trois',3);
  const m3=(w,n=1)=>mot('03-verifier',w,n), tCinquiemes3=m3('cinquièmes');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ1=mq1('deux'), tQuartsQ1=mq1('quarts'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tQuatre1=mr1('Quatre'), tEgales1r=mr1('égales'), tDeux1=mr1('deux'), tColor1=mr1('coloriées'), tQuarts1=mr1('quarts');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPorte2=mq2('porte'), tDeuxQ2=mq2('deux'), tTiersQ2=mq2('tiers'), tTroisQ2=mq2('trois'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDeux2r=mr2('Deux'), tTiers2r=mr2('tiers'), tBandes2r=mr2('bandes'), tSur2r=mr2('sur'), tTrois2r=mr2('trois');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPartageA=mA('partage'), tDenA=mA('dénominateur'), tColorieA=mA('colorie'), tNumA=mA('numérateur');
  const finTitre=tMaya0-.08;

  /* le mur : 5 bandes côte à côte (MX = le centre) ; la fiche 3/5 à droite */
  const MX=560, MY=320, MW=600, MH=430, BL=MW/5;
  const bandeX=i=>MX-MW/2+BL*(i+.5);
  const tPeint=[tUne2,tDeux2,tTrois2];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 1. je partage ; 2. je colorie */
      if(T>=tPartageA){ ecrire(c,'1. je partage',330,210,76*zoom(T,tPartageA,.4),'#ffa94d'); bandePartsE(c,840,240,330,120,5,0,{z:zoom(T,tPartageA,.45),fond:'#fff4e6'}); }
      if(T>=tDenA) ecrire(c,'(le dénominateur)',330,295,52*zoom(T,tDenA,.4),'#ffa94d');
      if(T>=tColorieA){ ecrire(c,'2. je colorie',330,470,76*zoom(T,tColorieA,.4),'#74c0fc');
        bandePartsE(c,840,500,330,120,5,i=>i<3?entreE(T,tColorieA+i*.25,tColorieA+i*.25+.3):0,{z:zoom(T,tColorieA,.45),fond:'#fff4e6',coul:'#4dabf7'}); }
      if(T>=tNumA) ecrire(c,'(le numérateur)',330,555,52*zoom(T,tNumA,.4),'#74c0fc');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la porte en 3 bandes, deux tiers */
      atelierFr7PE(c);
      const zP=zoom(T,tPorte2-.3,.45);
      if(zP>0){ const pris=i=>(T>=r2&&i<2)?entreE(T,tDeux2r+i*.45,tDeux2r+i*.45+.4):0;
        bandePartsE(c,140,370,220,470,3,pris,{vertical:true,fond:'#ffffff',bord:'#7a4a1d',coul:'#4dabf7',z:zP,rayon:8});
        if(zP>=1){ c.fillStyle='#fcc419'; c.strokeStyle='#7a4a1d'; c.lineWidth=3; c.beginPath(); c.arc(220,380,12,0,7); c.fill(); c.stroke(); } }
      if(T>=tDeuxQ2) fractionE(c,2,T>=tTiersQ2?3:null,390,250,96,{coul:'#212529',z:zoom(T,tDeuxQ2,.45),lueur:T>=r2&&T>=tTiers2r&&T<tSur2r?1:0});
      if(T<r2&&T>=tTroisQ2) ecrire(c,`3${NBSP}bandes`,380,470,46*zoom(T,tTroisQ2,.4),'#7a4a1d');
      if(T<r2&&T>=tCombienQ2) rondNombreE(c,'?',390,580,52,{z:zoom(T,tCombienQ2,.5),coul:'#e67700'});
      if(T>=r2&&T>=tSur2r){ bandeauE(c,295,662,440,84,entreE(T,tSur2r-.1,tSur2r+.2)); if(T>=tSur2r+.15) ecrire(c,`2${NBSP}bandes sur 3`,295,664,46*zoom(T,tSur2r+.15,.15),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois dessins en colonne, deux quarts */
      atelierFr7PE(c);
      if(T>=tDeuxQ1) fractionE(c,2,T>=tQuartsQ1?4:null,290,95,62,{coul:'#212529',z:zoom(T,tDeuxQ1,.45)});
      const D=[[4,1],[4,2],[2,2]], tl=[tAq1,tBq1,tCq1], yR=k=>215+k*150, enR=T>=r1;
      D.forEach(([n,k],i)=>{ const z=zoom(T,q1+.3+i*.15,.45); if(z<=0) return;
        const bon=enR&&T>=tB1&&i===1, pale=enR&&T>=tB1&&i!==1;
        c.save(); if(pale) c.globalAlpha=.3;
        bandePartsE(c,290,yR(i),340,110,n,k,{fond:'#ffffff',bord:'#343a40',coul:'#4dabf7',z,lueur:bon?entreE(T,tB1,tB1+.4):0});
        c.restore();
        if(T>=tl[i]) rondNombreE(c,'ABC'[i],40,yR(i),40,{z:zoom(T,tl[i],.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR&&T>=tQuarts1){ bandeauE(c,270,642,340,80,entreE(T,tQuarts1-.1,tQuarts1+.2)); if(T>=tQuarts1+.15) ecrire(c,'deux quarts',270,644,46*zoom(T,tQuarts1+.15,.4),CRAIE.ok); }
      tab.maj(); return; }

    /* l'atelier : Maya, le mur en 5 bandes, la fiche 3/5 */
    atelierFr7PE(c);
    if(T>=tMur0-.4){ const zM=zoom(T,tMur0-.4,.45);
      const lu=(T>=de&&T<nu)?(i=>{ const t0=tPartage1+i*.3; return T>=t0&&T<tFait1+.6?1:0; }):()=>0;
      const pris=i=>(T>=nu&&i<3)?entreE(T,tPeint[i]-.5,tPeint[i]):0;
      bandePartsE(c,MX,MY,MW,MH,5,pris,{fond:'#ffffff',bord:'#adb5bd',coul:'#4dabf7',z:zM,rayon:4});
      /* les bandes s'éclairent une à une (« le mur est partagé en cinq bandes ») */
      if(zM>=1) for(let i=0;i<5;i++) if(lu(i)){ c.fillStyle='rgba(255,212,59,.45)'; c.fillRect(MX-MW/2+BL*i+6,MY-MH/2+6,BL-12,MH-12); }
      /* les numéros des bandes peintes */
      if(T>=nu) tPeint.forEach((t,i)=>{ if(T>=t) ecrire(c,String(i+1),bandeX(i),MY,96*zoom(T,t,.4),'#ffffff'); }); }
    if(T>=tCinq0&&T<de) ecrire(c,`5${NBSP}bandes égales`,MX,MY+MH/2+50,52*zoom(T,tCinq0,.4),'#495057');
    if(T>=tFait1&&T<nu) ecrire(c,'✓',MX,MY+MH/2+50,80*zoom(T,tFait1,.4),'#2b8a3e');
    /* le rouleau suit la bande qu'on peint */
    if(T>=nu&&T<ve){ const k=T<tPeint[0]-.5?-1:(T<tPeint[1]-.5?0:(T<tPeint[2]-.5?1:2)); if(k>=0){ const t0=tPeint[k]-.5, u=entreE(T,t0,tPeint[k]);
      rouleauFr7PE(c,bandeX(k)-30,MY+MH/2-40-u*(MH-120)+Math.sin(u*Math.PI*3)*20,1.2); } }
    if(T>=tMaya0-.3) peintreFr7PE(c,60,690,1.2,{T,tend:T>=tPeins2&&T<ve?1:0});
    potFr7PE(c,960,690,1);
    /* la fiche : 3 en haut, 5 en bas */
    if(T>=tTrois0){ const z=zoom(T,tTrois0,.45), gros=T>=ve;
      if(!gros) ficheFr7PE(c,1000,250,190,260);
      fractionE(c,3,T>=tCinquiemes0?5:null,1000,262,gros?130:88,{coul:'#212529',z,
        coulDen:(T>=de&&T<nu&&T>=tDen1)?'#e67700':null,coulNum:(T>=nu&&T<ve&&T>=tNum2)?'#1971c2':null,
        lueur:gros&&T>=tCinquiemes3?entreE(T,tCinquiemes3,tCinquiemes3+.4):0}); }
    tab.maj();
  }

  /* un dessin dans la carte : une bande en n parts, k coloriées */
  const miniB=(n,k)=>`<svg width="230" height="74" viewBox="0 0 230 74" style="display:block">`+
    Array.from({length:n},(_,i)=>`<rect x="${4+i*222/n}" y="4" width="${222/n}" height="66" fill="${i<k?'#4dabf7':'#fff'}" stroke="#343a40" stroke-width="4"/>`).join('')+`</svg>`;

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel dessin montre deux quarts ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE('Deux tiers',[tDeuxQ2,tTiersQ2]),phraseE('d\'une porte :',[mq2('d\'une'),tPorte2]),qb.jusque('Combien')('Combien de bandes doit-elle peindre ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[miniB(4,1),tqa('A'),tqa('A')],[miniB(4,2),tqa('B'),tqa('B')],[miniB(2,2),tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[phraseE('Quatre parts égales,',[tQuatre1,mr1('parts'),tEgales1r]),phraseE('deux coloriées.',[tDeux1,tColor1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois',2)],['1',tqb('B'),tqb('une')],['2',tqb('C'),tqb('deux',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`Deux tiers${NBSP}: 2${NBSP}bandes sur 3.`,[tDeux2r,tTiers2r,mr2('deux',2),tSur2r,tTrois2r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-verifier')-.3,'Dessiner<br>une fraction');
  return { clips,FIN,titre:'Le mur de la peintre',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,nu,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=ve)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
