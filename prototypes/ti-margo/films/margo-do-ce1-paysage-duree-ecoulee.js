/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 05 : « Le garage de la mécanicienne » (micro ce1_duree_calculer_simple), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-duree-ecoulee-paysage.json.
   Sonia, la mécanicienne (combinaison bleue, clé à la main), note l'heure du début et de la fin : de 14 h à 16 h, je compte
   14 → 15 → 16 : 2 h ; de 10 h à 10 h 15 : 15 min. Questions : pneu 9 h → 9 h 30 → B (30 min, 9 h 30 est l'heure de la fin) ;
   rouge 14 h 30 → 16 h (30 min + 1 h) contre bleue 8 h → 9 h (1 h) → A. Questions et réponses à x < 480. Ceinture blanche.
   ⚠ « à » et « a » comptent pour « A » : 04-question → A,2 ; 05-question → A,4.
   ============================================================ */

/* Le garage : mur gris clair, panneau d'outils, sol de béton ; horloge murale (si horloge) */
function garageDo5PE(c,{outils=true,horloge=null}={}){
  c.fillStyle='#e9ecef'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#dee2e6'; for(let x=-170;x<1230;x+=140) c.fillRect(x,-40,6,620);
  c.fillStyle='#868e96'; c.fillRect(-170,560,1396,200); c.fillStyle='#fab005'; c.fillRect(-170,560,1396,12);
  if(outils){ c.fillStyle='#a0703f'; c.beginPath(); c.roundRect(860,250,280,200,10); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=9; c.lineCap='round';
    for(const [x,h] of [[900,120],[950,90],[1000,130],[1050,100],[1100,80]]){ c.beginPath(); c.moveTo(x,280); c.lineTo(x,280+h); c.stroke(); } }
  if(horloge) horlogeDO(c,1000,120,78,{...horloge,nombres:'quarts',traits:false,coque:'#495057'}); }
/* Une voiture vue de côté ; (x, yBas) = le bas des roues ; coul = la carrosserie */
function voitureDo5PE(c,x,yBas,s=1,coul='#e03131'){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=5;
  c.beginPath(); c.moveTo(-170,-40); c.lineTo(-170,-100); c.quadraticCurveTo(-160,-118,-110,-120); c.lineTo(-70,-178); c.quadraticCurveTo(-60,-190,-40,-190);
  c.lineTo(60,-190); c.quadraticCurveTo(80,-190,95,-175); c.lineTo(140,-120); c.quadraticCurveTo(172,-115,172,-90); c.lineTo(172,-40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.moveTo(-88,-124); c.lineTo(-56,-172); c.lineTo(-8,-172); c.lineTo(-8,-124); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(8,-124); c.lineTo(8,-172); c.lineTo(58,-172); c.lineTo(112,-124); c.closePath(); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(150,-104,20,18,5); c.fill();
  for(const dx of [-105,105]){ c.fillStyle='#212529'; c.beginPath(); c.arc(dx,-36,36,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(dx,-36,15,0,7); c.fill(); }
  c.restore(); }
/* Le pont élévateur : deux colonnes et deux bras, la voiture levée dessus */
function pontDo5PE(c,x,yBras){ c.fillStyle='#e8590c'; for(const dx of [-230,210]) c.fillRect(x+dx,yBras-150,26,720-yBras+150);
  c.fillStyle='#495057'; c.fillRect(x-215,yBras,430,16); }
/* Un pneu (roue de rechange) */
function pneuDo5PE(c,x,y,r){ c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=r*.08; for(let k=0;k<12;k++){ const a=k/12*2*Math.PI; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75); c.lineTo(x+Math.cos(a)*r*.97,y+Math.sin(a)*r*.97); c.stroke(); }
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,y,r*.5,0,7); c.fill(); c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,r*.16,0,7); c.fill();
  c.fillStyle='#495057'; for(let k=0;k<5;k++){ const a=k/5*2*Math.PI; c.beginPath(); c.arc(x+Math.cos(a)*r*.32,y+Math.sin(a)*r*.32,r*.05,0,7); c.fill(); } }
/* Sonia, la mécanicienne : chignon noir, combinaison bleue, une clé plate grise à la main ; (x, yBas) = les pieds */
function soniaDo5PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642', BLEU='#1971c2';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-36,-24,32,24,6); c.roundRect(4,-24,36,24,6); c.fill();
  c.fillStyle=BLEU; c.fillRect(-30,-150,26,128); c.fillRect(4,-150,26,128);
  const hd=[92,-160+6*Math.sin(T*2)];
  c.strokeStyle=BLEU; c.lineWidth=18; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-236); c.lineTo(-64,-176); c.lineTo(-46,-136); c.stroke();
  c.beginPath(); c.moveTo(38,-236); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=BLEU; c.beginPath(); c.roundRect(-44,-256,88,128,16); c.fill(); c.fillRect(-36,-150,72,30);
  c.fillStyle='#1864ab'; c.fillRect(-44,-150,88,12); c.fillStyle='#ffd43b'; c.fillRect(-6,-250,8,98);
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(10,-236,26,20,4); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-300,34,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.arc(0,-336,18,0,7); c.fill();
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-276,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-46,-136,12,0,7); c.fill();
  c.save(); c.translate(hd[0],hd[1]); c.rotate(-.6); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-8,-70,16,90,6); c.fill(); c.stroke();
  c.beginPath(); c.arc(0,-78,20,0,7); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(-7,-104,14,28); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo5PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }
const panneauDo5PE=(c,x,y,w,h)=>{ c.fillStyle='rgba(255,255,255,.88)'; c.beginPath(); c.roundRect(x,y,w,h,26); c.fill(); };

FILMS['duree-ecoulee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.68,'01-debut-fin':4.79,'02-compter':11.965,'03-minutes':6.275,'04-question':16.04,'04b-reponse':9.575,
    '05-question':20.445,'05b-reponse':11.84,'06-appris':7.05,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-debut-fin':1.2,'02-compter':1.4,'03-minutes':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,df,cp,mn,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:78px;line-height:1.05;} #carte .q{font-size:40px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSonia0=m0('Sonia'), tVoit0=m0('voiture'), tDebut0=m0('début'), tFin0=m0('fin');
  const m1=(w,n=1)=>mot('01-debut-fin',w,n), tCommence1=m1('commence'), tQuat1=m1('quatorze'), tFinit1=m1('finit'), tSeize1=m1('seize');
  const m2=(w,n=1)=>mot('02-compter',w,n), tDebut2=m2('début'), tFin2=m2('fin'), tQuinze2=m2('quinze'), tUne2=m2('une'), tQuinzeB2=m2('quinze',2), tUneB2=m2('une',2), tTout2=m2('tout'), tDeux2=m2('deux');
  const m3=(w,n=1)=>mot('03-minutes',w,n), tDix3=m3('dix'), tDixB3=m3('dix',2), tQuinze3=m3('quinze'), tQuinzeB3=m3('quinze',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tPneuQ1=mq1('pneu'), tNeufQ1=mq1('neuf'), tTrenteQ1=mq1('trente'), tCombQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tNeuf1r=mr1('neuf'), tTrente1r=mr1('trente'), tTrenteB1r=mr1('trente',2), tNeufC1r=mr1('Neuf',3), tFin1r=mr1('fin'), tDuree1r=mr1('durée');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRougeQ2=mq2('rouge'), tQuatQ2=mq2('quatorze'), tSeizeQ2=mq2('seize'), tBleueQ2=mq2('bleue'), tHuitQ2=mq2('huit'), tNeufQ2=mq2('neuf');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tQuat2r=mr2('quatorze'), tQuinze2r=mr2('quinze'), tTrenteB2r=mr2('trente',2), tUne2r=mr2('une'), tSeize2r=mr2('seize'),
    tUneB2r=mr2('Une',2), tPlus2r=mr2('plus'), tQune2r=mr2('qu\'une');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCompteA=mA('compte'), tDebutA=mA('début'), tFinA=mA('fin'), tPasseA=mA('passe'), tPileA=mA('pile');
  const finTitre=tSonia0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529', ROUGE='#e03131';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;
  const z=(T,t)=>T>=t?zoom(T,t,.45):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      ligneDo5PE(c,[['je compte du début à la fin',tCompteA,CRAIE.jaune]],528,190,64,T);
      if(T>=tDebutA-.1){ panneauDo5PE(c,60,250,936,200);
        friseDO(c,110,960,330,{taille:54,marques:[{x:190,txt:'début',z:z(T,tDebutA)},{x:528,txt:'heure pile',z:z(T,tPileA),lueur:T>=tPileA?1:0},{x:870,txt:'fin',z:z(T,tFinA)}],
          bonds:[{a:190,b:528,u:entreE(T,tFinA,tFinA+.6)},{a:528,b:870,u:entreE(T,tFinA+.5,tFinA+1.1)}]}); }
      ligneDo5PE(c,[['je passe par l\'heure pile',tPasseA,'#74c0fc']],528,540,64,T);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la rouge 14 h 30 → 16 h, la bleue 8 h → 9 h */
      garageDo5PE(c,{outils:false});
      if(T<r2){
        if(T>=tRougeQ2-.3) voitureDo5PE(c,190,240,1.05,ROUGE);
        if(T>=tQuatQ2-.1){ panneauDo5PE(c,-60,260,500,90); ligneDo5PE(c,[[H(14,30),tQuatQ2,ROSE],[' → ',tSeizeQ2],[H(16),tSeizeQ2,ROSE]],190,306,58,T,FONCE); }
        if(T>=tBleueQ2-.3) voitureDo5PE(c,190,520,1.05,BLEU);
        if(T>=tHuitQ2-.1){ panneauDo5PE(c,-60,540,500,90); ligneDo5PE(c,[[H(8),tHuitQ2,ROSE],[' → ',tNeufQ2],[H(9),tNeufQ2,ROSE]],190,586,58,T,FONCE); } }
      else {
        panneauDo5PE(c,-100,-20,580,640);
        if(T>=tUneB2r) etiquetteME(c,H(1,'30'+NBSP+'min'),190,50,58,{z:zoom(T,tUneB2r,.45),coul:ROUGE,lueur:T>=tPlus2r?1:0});
        friseDO(c,-80,460,270,{taille:48,coul:ROUGE,marques:[{x:-10,txt:H(14,30),z:z(T,tQuat2r)},{x:200,txt:H(15),z:z(T,tQuinze2r)},{x:410,txt:H(16),z:z(T,tSeize2r)}],
          bonds:[{a:-10,b:200,txt:`30${NBSP}min`,u:entreE(T,tTrenteB2r-.1,tTrenteB2r+.6)},{a:200,b:410,txt:`1${NBSP}h`,u:entreE(T,tUne2r,tUne2r+.6)}]});
        if(T>=tQune2r){ friseDO(c,-80,260,500,{taille:48,coul:BLEU,u:entreE(T,tQune2r,tQune2r+.4),marques:[{x:-10,txt:H(8)},{x:200,txt:H(9)}],
          bonds:[{a:-10,b:200,txt:`1${NBSP}h`,u:entreE(T,tQune2r+.2,tQune2r+.8)}]});
          } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Sonia change un pneu de 9 h à 9 h 30 */
      garageDo5PE(c,{outils:false});
      if(T<r1){
        if(T>=tPneuQ1-.3){ soniaDo5PE(c,-20,712,1.8,{T}); pneuDo5PE(c,345,520,130); }
        if(T>=tNeufQ1) etiquetteME(c,`début${NBSP}: ${H(9)}`,240,60,60,{z:zoom(T,tNeufQ1,.45),coul:BLEU});
        if(T>=tTrenteQ1) etiquetteME(c,`fin${NBSP}: ${H(9,30)}`,240,170,60,{z:zoom(T,tTrenteQ1,.45),coul:ROSE});
        if(T>=tCombQ1) rondNombreE(c,'?',420,330,50,{z:zoom(T,tCombQ1,.5),coul:ORANGE}); }
      else {
        panneauDo5PE(c,-100,80,580,330);
        friseDO(c,-80,460,330,{taille:56,marques:[{x:-10,txt:H(9),z:z(T,tNeuf1r)},{x:350,txt:H(9,30),z:z(T,tTrente1r),lueur:T>=tNeufC1r?1:0}],
          bonds:[{a:-10,b:350,txt:`30${NBSP}min`,u:entreE(T,tTrenteB1r-.1,tTrenteB1r+.7)}]});
        if(T>=tFin1r) etiquetteME(c,'l\'heure de la fin',190,470,54,{z:zoom(T,tFin1r,.45),coul:ROSE});
        if(T>=tDuree1r){ etiquetteME(c,`pas la durée${NBSP}!`,190,580,54,{z:zoom(T,tDuree1r,.45),coul:ROUGE}); } }
      tab.maj(); return; }

    if(T>=mn){ /* avec les minutes : de 10 h à 10 h 15 */
      garageDo5PE(c,{outils:false});
      const u=douxE(entreE(T,tDixB3,tQuinze3+.3));
      horlogeDO(c,180,300,190,{h:10,m:15*u,nombres:'tous',secteur:{de:0,a:15,u}});
      panneauDo5PE(c,450,220,690,300);
      friseDO(c,490,1120,440,{taille:58,marques:[{x:580,txt:H(10),z:z(T,tDix3)},{x:1000,txt:H(10,15),z:z(T,tQuinze3)}],
        bonds:[{a:580,b:1000,txt:`15${NBSP}min`,u:entreE(T,tQuinzeB3-.1,tQuinzeB3+.7)}]});
      tab.maj(); return; }

    if(T>=cp){ /* je compte du début à la fin : 14 h, 15 h, 16 h */
      garageDo5PE(c,{outils:false});
      panneauDo5PE(c,-100,130,1240,420);
      friseDO(c,-60,1120,400,{taille:64,marques:[{x:80,txt:H(14),z:z(T,tDebut2)},{x:540,txt:H(15),z:z(T,tQuinze2)},{x:1000,txt:H(16),z:z(T,tFin2)}],
        bonds:[{a:80,b:540,txt:`1${NBSP}h`,u:entreE(T,tUne2-.1,tUne2+.7)},{a:540,b:1000,txt:`1${NBSP}h`,u:entreE(T,tUneB2-.1,tUneB2+.7)}]});
      if(T>=tTout2) ecrire(c,'en tout :',380,610,64*zoom(T,tTout2,.4),FONCE);
      if(T>=tDeux2) etiquetteME(c,H(2),640,610,80,{z:zoom(T,tDeux2,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=df){ /* début : 14 h ; fin : 16 h */
      garageDo5PE(c,{outils:false});
      if(T>=tCommence1-.2) horlogeDO(c,250,290,190,{h:14,m:0,z:zoom(T,tCommence1-.2,.45)});
      if(T>=tQuat1) etiquetteME(c,`début${NBSP}: ${H(14)}`,250,590,62,{z:zoom(T,tQuat1,.45),coul:BLEU});
      if(T>=tFinit1-.2) horlogeDO(c,800,290,190,{h:16,m:0,z:zoom(T,tFinit1-.2,.45)});
      if(T>=tSeize1) etiquetteME(c,`fin${NBSP}: ${H(16)}`,800,590,62,{z:zoom(T,tSeize1,.45),coul:ROSE});
      tab.maj(); return; }

    /* le garage de Sonia : la voiture levée sur le pont, l'horloge au mur */
    garageDo5PE(c,{horloge:{h:14,m:0}});
    pontDo5PE(c,560,330);
    if(T>=tVoit0-.3) voitureDo5PE(c,560,330,1.15,ROUGE);
    if(T>=tDebut0) etiquetteME(c,'début',470,470,58,{z:zoom(T,tDebut0,.45),coul:BLEU});
    if(T>=tFin0) etiquetteME(c,'fin',720,470,58,{z:zoom(T,tFin0,.45),coul:ROSE});
    soniaDo5PE(c,90,700,1.75,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Sonia change un pneu'),qa('de neuf heures'),qa('à neuf heures trente.'),qa(`Combien de temps${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('La voiture rouge :'),qb('de quatorze heures trente'),qb('à seize heures.'),qb('La voiture bleue :'),qb('de huit heures'),qb('à neuf heures.'),
    qb('Quelle réparation a duré'),qb(`le plus longtemps${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`1${NBSP}h`,tqa('A',2),tqa('une')],[`30${NBSP}min`,tqa('B'),tqa('trente',2)],[H(9,30),tqa('C'),tqa('neuf',3)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('De neuf heures'),ra('à neuf heures trente :'),ra('trente minutes.'),ra('Neuf heures trente,'),ra('c\'est l\'heure de la fin,'),ra(`pas la durée${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la rouge',tqb('A',4),tqb('rouge',2)],['la bleue',tqb('B'),tqb('bleue',2)],['pareil',tqb('C'),tqb('pareil')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('La rouge :'),rb('de quatorze heures trente'),rb('à quinze heures,'),rb('trente minutes ;'),rb('puis une heure'),rb('jusqu\'à seize heures.'),
        rb('Une heure trente minutes,'),rb('c\'est plus'),rb('qu\'une heure.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter')-.3,`14${NBSP}h → 16${NBSP}h<br>=<br>2${NBSP}h`);
  return { clips,FIN,titre:'Le garage de la mécanicienne',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,df,cp,mn,q1,r1,q2,r2,ap,f],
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
