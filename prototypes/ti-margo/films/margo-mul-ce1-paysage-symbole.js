/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 02 : « Les biscuits de la cantine » (micro ce1_multiplication_symbole), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-symbole-paysage.json.
   Sept plateaux de vingt biscuits : 20 + 20 + … sept fois, c'est long ; plus court avec le signe : 7 × 20 ;
   7 × 2 dizaines = 14 dizaines (barres de dix) ; 7 × 20 = 140.
   Questions : 3 + 3 + 3 + 3 + 3 (5 assiettes de 3 biscuits) → B (5 × 3) ; 4 × 10 (4 paquets de 10) → C (10 + 10 + 10 + 10).
   Dès l'épisode 02 : « × » écrit, la voix dit « fois ». Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formulePms2(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)+(s.length>1&&/^[0-9?]+$/.test(s)?taille*.12:0)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Le cuisinier : veste blanche, pantalon à carreaux, toque ; (x, yBas) = les pieds ; ≈ 400 px de haut à s = 1 */
function cuisinierPms2(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#495057'; c.fillRect(-30,-118,26,100); c.fillRect(4,-118,26,100);
  c.fillStyle='#f8f9fa'; for(let j=0;j<10;j++) for(let i=0;i<6;i++) if((i+j)%2) c.fillRect(-30+i*10-(i>2?0:0)+(i>2?8:0),-118+j*10,9,9);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-50,-268,100,160,22); c.fill(); c.stroke();
  c.fillStyle='#495057'; for(const [u,v] of [[-14,-230],[14,-230],[-14,-195],[14,-195],[-14,-160],[14,-160]]){ c.beginPath(); c.arc(u,v,4,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-26,-266); c.lineTo(26,-266); c.lineTo(0,-238); c.closePath(); c.fill();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#e9ecef'; c.lineWidth=24; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-66,-156); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.beginPath(); c.arc(-68,-146,14,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),14,0,7); c.fill();
  c.fillStyle='#c68642'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.moveTo(-14,-288); c.quadraticCurveTo(-6,-282,0,-288); c.quadraticCurveTo(6,-282,14,-288); c.stroke();
  /* la toque */
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-30,-362,60,30,6); c.fill(); c.stroke();
  c.beginPath(); c.arc(-24,-376,22,0,7); c.arc(0,-392,26,0,7); c.arc(24,-376,22,0,7); c.fill(); c.stroke();
  c.fillRect(-28,-376,56,22);
  c.restore(); }
/* Un plateau de 20 biscuits (4 rangées de 5) : (x, y) = le centre */
function plateauPms2(c,x,y,{z=1,lueur=0,plein=1}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=196, H=152;
  c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-W/2-16,-H/2-16,W+32,H+32,24); c.fill(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,14); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-W/2+8,-H/2+8,W-16,H-16,10); c.fill();
  if(plein>0) for(let j=0;j<4;j++) for(let i=0;i<5;i++){ const n=j*5+i; if(n>=20*plein) continue; biscuitE(c,-72+i*36,-48+j*33,15); }
  c.restore(); }
/* Un paquet de 10 biscuits (fermé, on voit les biscuits par la fenêtre) : (x, y) = le centre */
function paquetPms2(c,T,x,y,{z=1,lueur=0,tDix=null}={}){ if(z<=0) return; const k=Math.min(1.1,z)*1.12, W=190, H=130;
  c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-W/2-16,-H/2-16,W+32,H+32,24); c.fill(); }
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a7a'; c.lineWidth=5; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,16); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(-W/2+14,-H/2+14,W-28,46,10); c.fill();
  for(let i=0;i<5;i++) biscuitE(c,-64+i*32,-H/2+37,14);
  c.restore();
  if(tDix!=null&&T>=tDix) rondNombreE(c,'10',x,y+32,38,{z:zoom(T,tDix,.5)}); }

FILMS['symbole']=function(outils){
  const DUR={'00-accroche':10.545,'01-long':5.12,'02-signe':4.725,'03-resultat':5.86,'04-question':15.53,'04b-reponse':5.375,
    '05-question':14.735,'05b-reponse':8.92,'06-appris':11.145,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-long':1,'02-signe':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,lg,sg,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;} #carte .choix span{white-space:nowrap;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCantine=m0('cantine'), tCuis=m0('cuisinier'), tSept0=m0('sept'), tPlat0=m0('plateaux'), tVingt0=m0('vingt'), tBisc0=m0('biscuits'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-long',w,n), tV1=[m1('Vingt'),m1('vingt',2),m1('vingt',3)], tP1=[m1('plus'),m1('plus',2)], tSept1=m1('sept'), tFois1=m1('fois');
  const m2=(w,n=1)=>mot('02-signe',w,n), tCourt=m2('court'), tAvec=m2('avec'), tSigne=m2('signe'), tFoisS=m2('fois'), tSept2=m2('sept'), tFois2=m2('fois',2), tVingt2=m2('vingt');
  const m3=(w,n=1)=>mot('03-resultat',w,n), tSept3=m3('Sept'), tFois3=m3('fois'), tDeux3=m3('deux'), tDiz3=m3('dizaines'), tQuat=m3('quatorze'), tDiz3b=m3('dizaines',2), tCent=m3('Cent'), tQuar=m3('quarante');
  const mq1=(w,n=1)=>mot('04-question',w,n), tT5=[1,2,3,4,5].map(n=>mq1('trois',n)), tP5=[1,2,3,4].map(n=>mq1('plus',n));
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tRevient=mr1('revient'), tCinq1=mr1('cinq'), tCinq1b=mr1('cinq',2), tFois1b=mr1('fois',2), tTrois1b=mr1('trois',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuatreQ=mq2('quatre'), tFoisQ=mq2('fois'), tDixQ=mq2('dix');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tQuatre2=mr2('Quatre'), tFois2r=mr2('fois'), tDix2=mr2('dix'), tLeDix=mr2('dix',2), tQuatre2b=mr2('quatre',2),
    tN2=[mr2('Dix',3),mr2('vingt'),mr2('trente'),mr2('quarante')];
  const t10=[tLeDix,tLeDix,tLeDix+.15,tLeDix+.15,tLeDix+.3,tLeDix+.3,tLeDix+.45,tLeDix+.45];
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=m0('À')-.08;

  /* la cuisine de la cantine : carrelage, plan de travail ; 7 plateaux (4 + 3) ; le cuisinier à droite */
  const PL=[[120,380],[330,380],[540,380],[750,380],[225,575],[435,575],[645,575]];
  function cuisine(c,T){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
    c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=2; c.beginPath(); for(let x=0;x<=1056;x+=66){ c.moveTo(x,0); c.lineTo(x,250); } for(let y=0;y<=250;y+=66){ c.moveTo(0,y); c.lineTo(1056,y); } c.stroke();
    c.fillStyle='#adb5bd'; c.fillRect(0,250,1056,470); c.fillStyle='#868e96'; c.fillRect(0,250,1056,14);
    if(T>=tCuis&&T<rs) cuisinierPms2(c,968,705,1.15,{z:zoom(T,tCuis,.4),salut:T<tSept0?1:0,T}); }
  const t20=k=>k<3?[tV1[0],tV1[1],tV1[2]][k]:tSept1+(k-3)*.1;   /* le k-ième « 20 » de la longue addition */
  function plateaux(c,T){
    PL.forEach(([x,y],k)=>{ const t=tSept0+k*.12; if(T<t) return;
      const lu=T>=lg&&T<sg&&T>=t20(k)?.7:0;
      plateauPms2(c,x,y,{z:zoom(T,t,.4),lueur:lu,plein:T>=tVingt0?Math.min(1,(T-tVingt0)/.5+.05):0});
      if(T>=tVingt0) rondNombreE(c,'20',x,y-80,32,{z:zoom(T,tVingt0+k*.06,.5),coul:lu?CRAIE.ok:CRAIE.jaune}); }); }

  /* 7 groupes de 2 barres de dix */
  function barres(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    for(let k=0;k<7;k++){ const x=108+k*140, t=rs+.1+k*.1; if(T<t) continue; const lu=T>=tQuat&&T<tCent?.7:0;
      barreDixE(c,x-17,650,28,zoom(T,t,.4),lu); barreDixE(c,x+17,650,28,zoom(T,t,.4),lu); }
    bandeauE(c,528,80,980,100,1);
    formulePms2(c,T,528,80,['7','×','2','dizaines','=','14','dizaines'],[tSept3,tFois3,tDeux3,tDiz3,tQuat,tQuat,tDiz3b],60,
      [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.ok]);
    bandeauE(c,528,196,560,100,1);
    formulePms2(c,T,528,196,['7','×','20','=','140'],[rs,rs,rs,tCent,tCent],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }

  /* question 1 : 5 assiettes de 3 biscuits */
  const AS=[[120,300],[350,300],[120,470],[350,470],[235,640]];
  function assiettes(c,T){ const rep=T>=r1;
    AS.forEach(([x,y],k)=>{ const t=tT5[k]; if(T<t&&!rep) return; const z=rep?1:zoom(T,t,.4);
      const lu=rep&&T>=tRevient+k*.1&&T<tCinq1b+.8?.7:0;
      if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45*lu})`; c.beginPath(); c.ellipse(x,y-22,112,80,0,0,7); c.fill(); }
      assietteCraie(c,x,y,196,z);
      [[-44,-10],[44,-10],[0,-44]].forEach(([dx,dy])=>biscuitE(c,x+dx,y+dy,34,{z}));
      rondNombreE(c,'3',x,y+50,26,{z:rep?1:zoom(T,t,.5)});
      if(rep&&T>=tRevient+k*.1) ecrire(c,String(k+1),x-50,y+50,40*zoom(T,tRevient+k*.1,.4),CRAIE.jaune); });
    bandeauE(c,240,72,470,96,rep?1:entreE(T,tT5[0]-.2,tT5[0]+.1));
    formulePms2(c,T,240,72,['3','+','3','+','3','+','3','+','3'],[tT5[0],tP5[0],tT5[1],tP5[1],tT5[2],tP5[2],tT5[3],tP5[3],tT5[4]],50,
      Array(9).fill(CRAIE.blanc));
    if(rep&&T>=tCinq1b){ bandeauE(c,240,176,300,90,entreE(T,tCinq1b-.2,tCinq1b+.1));
      formulePms2(c,T,240,176,['5','×','3'],[tCinq1b,tFois1b,tTrois1b],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.ok]); } }

  /* question 2 : 4 × 10 ; 4 paquets de 10, puis 4 barres de dix */
  const PQ=[[125,330],[355,330],[125,545],[355,545]];
  function question2(c,T){ const rep=T>=r2;
    bandeauE(c,240,80,340,104,rep?1:entreE(T,tQuatreQ-.2,tQuatreQ+.1));
    formulePms2(c,T,240,80,['4','×','10'],rep?[r2,r2,r2]:[tQuatreQ,tFoisQ,tDixQ],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    if(!rep){ PQ.forEach(([x,y],k)=>{ const t=tQuatreQ+k*.12; if(T<t) return; paquetPms2(c,T,x,y,{z:zoom(T,t,.4),tDix:tDixQ+k*.1}); }); return; }
    for(let k=0;k<4;k++){ const x=75+k*110, lu=T>=tLeDix+k*.15&&T<tQuatre2b+.8?.7:(T>=tN2[k]&&T<tN2[3]+1?.5:0);
      barreDixE(c,x,690,36,zoom(T,r2+.1+k*.1,.4),lu);
      if(T>=tN2[k]) rondNombreE(c,['10','20','30','40'][k],x,288,36,{z:zoom(T,tN2[k],.5),coul:CRAIE.ok}); }
    /* la bonne réponse C écrite : 10 + 10 + 10 + 10 (un « 10 » par barre, quand « le dix revient quatre fois ») */
    bandeauE(c,240,180,462,80,entreE(T,tLeDix-.2,tLeDix+.1));
    formulePms2(c,T,240,180,['=','10','+','10','+','10','+','10'],t10,44,[CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    /* le choix C de la question 2 (« 10 + 10 + 10 + 10 ») est plus long : un peu plus petit, sur une ligne */
    const cC=document.getElementById('cC'); if(cC) cC.style.setProperty('font-size',T>=q2?'46px':'56px','important');
    if(T>=ap){ /* ce que tu as appris */
      if(T>=mA('fois')){ ecrire(c,'1.',150,220,70*zoom(T,mA('fois'),.4),CRAIE.jaune); ecrire(c,'×',280,220,100*zoom(T,mA('fois'),.4),CRAIE.jaune);
        ecrire(c,'se lit « fois »',560,220,70*zoom(T,mA('fois'),.12),CRAIE.blanc); }
      const L2=['2.','5','×','3','=','3','+','3','+','3','+','3','+','3'],
        t2=[mA('Cinq'),mA('Cinq'),mA('fois',2),mA('trois'),mA("c'est"),mA('trois',2),mA('plus'),mA('trois',3),mA('plus',2),mA('trois',4),mA('plus',3),mA('trois',5),mA('plus',4),mA('trois',6)];
      formulePms2(c,T,528,375,L2,t2,64,L2.map((s,k)=>k===0||s==='×'?CRAIE.jaune:CRAIE.blanc));
      if(T>=mA('Et')){ ecrire(c,'3.',150,530,70*zoom(T,mA('Et'),.4),CRAIE.jaune); ecrire(c,"c'est plus court !",560,530,70*zoom(T,mA('Et'),.12),CRAIE.ok); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ assiettes(c,T); tab.maj(); return; }
    if(T>=rs){ barres(c,T); tab.maj(); return; }

    cuisine(c,T); plateaux(c,T);
    const X=430;
    if(T<lg){
      if(T>=tSept0){ bandeauE(c,X,80,800,104,entreE(T,tSept0-.2,tSept0+.1));
        formulePms2(c,T,X,80,['7','plateaux,','20','biscuits'],[tSept0,tPlat0,tVingt0,m0('biscuits')],62,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]); }
      if(T>=tCombien0){ bandeauE(c,X,190,380,90,entreE(T,tCombien0-.2,tCombien0+.1)); formulePms2(c,T,X,190,['?','biscuits'],[tCombien0,m0('biscuits',2)],64,[CRAIE.jaune,CRAIE.jaune]); }
    } else if(T<sg||T<tAvec){
      /* la longue addition, sur toute la largeur ; elle s'efface quand je l'écris plus court */
      const u=T<sg?1:Math.max(0,1-(T-tCourt)/(tAvec-tCourt));
      c.save(); c.globalAlpha=u;
      bandeauE(c,528,80,1040,104,1);
      const toks=['20','+','20','+','20','+','20','+','20','+','20','+','20'], ts=[t20(0),tP1[0],t20(1),tP1[1],t20(2),tSept1,t20(3),t20(3),t20(4),t20(4),t20(5),t20(5),t20(6)];
      formulePms2(c,T,528,80,toks,ts,56,toks.map(()=>CRAIE.blanc));
      if(T>=tSept1){ bandeauE(c,528,190,300,90,1); formulePms2(c,T,528,190,['7','fois'],[tSept1,tFois1],64,[CRAIE.jaune,CRAIE.jaune]); }
      c.restore();
    } else {
      if(T<tSept2){ if(T>=tFoisS){ bandeauE(c,X,190,200,150,1); ecrire(c,'×',X,190,150*Math.max(1,pop(T,tFoisS,.9)),CRAIE.jaune); } }
      else { bandeauE(c,X,80,420,116,entreE(T,tSept2-.2,tSept2+.1));
        formulePms2(c,T,X,80,['7','×','20'],[tSept2,tFois2,tVingt2],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('Comment écrire',[mq1('Comment'),mq1('écrire')]),phraseE('3 + 3 + 3 + 3 + 3 ?',[tT5[0],tP5[0],tT5[1],tP5[1],tT5[2],tP5[2],tT5[3],tP5[3],tT5[4],tT5[4]])],pause:pause1,
      choix:[['3 + 5',tqa('A'),tqa('cinq')],['5 × 3',tqa('B'),tqa('trois',7)],['3 × 3',tqa('C'),tqa('trois',9)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('5 × 3',[tCinq1b,tFois1b,tTrois1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('Que veut dire',[mq2('Que'),mq2('veut'),mq2('dire')]),phraseE('4 × 10 ?',[tQuatreQ,tFoisQ,tDixQ,tDixQ])],pause:pause2,
      choix:[['4 + 10',tqb('A'),tqb('dix',2)],['4 + 4',tqb('B'),tqb('quatre',4)],['10 + 10 + 10 + 10',tqb('C'),tqb('dix',6)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('4 × 10 =',[tQuatre2,tFois2r,tDix2,tLeDix]),phraseE('10 + 10 + 10 + 10',[tLeDix,tLeDix+.15,tLeDix+.15,tLeDix+.3,tLeDix+.3,tLeDix+.45,tLeDix+.45])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-signe')-.3,'7 × 20,<br>c\'est quoi ?');
  return { clips,FIN,titre:'Les biscuits de la cantine',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,lg,sg,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCent&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
