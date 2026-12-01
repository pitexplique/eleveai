/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 11 : « Le muret de la maçonne » (micro ce1_fraction_additionner), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-ajouter-paysage.json.
   Fatou, la maçonne, monte un mur de 8 rangées égales : lundi trois huitièmes, mardi deux huitièmes. 3 + 2 = 5 ;
   3/8 + 2/8 = 5/8 (le dénominateur ne bouge pas) ; elle défait une rangée : 5/8 − 1/8 = 4/8.
   Questions : un quart plus deux quarts → C (trois quarts) ; quatre cinquièmes moins un cinquième → B (trois cinquièmes).
   ⭐ Fractions EMPILÉES (fractionE, et dans la carte). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Fatou, la maçonne : casque jaune, gilet orange, truelle ; (x, yBas) = les pieds */
function maconneFr11PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#364fc7'; c.lineWidth=17; c.lineCap='round';
  const a=.35+tend*1.1+Math.sin(T*2.2)*.06, hx=38+82*Math.sin(a), hy=-232+82*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill();
  c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(-40,-250,80,100,12); c.fill();
  c.fillStyle='#e9ecef'; c.fillRect(-40,-200,80,10); c.fillRect(-40,-172,80,10);
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-276,10,14,0,0,7); c.ellipse(30,-276,10,14,0,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.arc(0,-300,40,Math.PI,2*Math.PI); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-50,-304,100,12,6); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* la truelle */
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(hx-7,hy-30,14,34,5); c.fill();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(hx,hy-30); c.lineTo(hx-26,hy-62); c.lineTo(hx,hy-104); c.lineTo(hx+26,hy-62); c.closePath(); c.fill(); c.stroke();
  c.restore(); }
/* Le chantier : ciel, sol de terre, l'auge à mortier */
function chantierFr11PE(c,auge=true){ c.fillStyle='#e7f5ff'; c.fillRect(-140,-40,1340,800); c.fillStyle='#d9a066'; c.fillRect(-140,650,1340,110);
  if(auge){ c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(990,590); c.lineTo(1170,590); c.lineTo(1150,650); c.lineTo(1010,650); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(1080,594,86,14,0,0,7); c.fill(); } }
/* Un muret de n rangées égales, de bas en haut ; rangs[i] = couleur de la rangée montée (ou null) ; a(i) = 0..1 sa présence ;
   lu(i) : halo jaune ; (x, y) = le centre ; les rangées vides sont en pointillé (le plan) */
function muretFr11PE(c,x,y,w,h,n,rangs,{a=()=>1,lu=()=>0,dy=()=>0}={}){ const rh=h/n, x0=x-w/2, yb=y+h/2;
  c.save(); c.setLineDash([12,10]); c.strokeStyle='#868e96'; c.lineWidth=4;
  for(let i=0;i<n;i++){ c.strokeRect(x0,yb-(i+1)*rh,w,rh); } c.restore();
  for(let i=0;i<n;i++){ const col=rangs[i], p=Math.min(1,a(i)); if(!col||p<=0) continue; const yy=yb-(i+1)*rh+dy(i);
    if(lu(i)>0){ c.fillStyle=`rgba(255,212,59,${.5*lu(i)})`; c.fillRect(x0-12,yy-6,w+24,rh+12); }
    c.save(); c.globalAlpha=p; c.fillStyle=col; c.fillRect(x0,yy,w,rh);
    c.strokeStyle='#f1f3f5'; c.lineWidth=4; const bw=w/5; for(let k=0;k<=5;k++){ const bx=x0+k*bw+(i%2?bw/2:0); if(bx>x0&&bx<x0+w){ c.beginPath(); c.moveTo(bx,yy); c.lineTo(bx,yy+rh); c.stroke(); } }
    c.strokeStyle='#5c1e0e'; c.lineWidth=6; c.strokeRect(x0,yy,w,rh); c.restore(); } }
/* Une ligne de calcul de fractions EMPILÉES : items = ['f', num, den, tNum, tDen, {coulNum,coulDen}] ou ['s', signe, t, coul] */
function eqFr11PE(c,T,items,x0,y,taille,coul='#212529'){ let x=x0;
  items.forEach(it=>{ if(it[0]==='f'){ const [,n,d,tn,td,o={}]=it, w=Math.max(String(n).length,String(d).length)*taille*.62+taille*.3;
      if(T>=tn) fractionE(c,n,T>=td?d:null,x+w/2,y,taille,{coul,z:zoom(T,tn,.45),coulNum:o.coulNum||null,coulDen:o.coulDen||null}); x+=w+taille*.35; }
    else { const [,s,t]=it; if(T>=t) ecrire(c,s,x+taille*.35,y+taille*.04,taille*1.1*zoom(T,t,.4),it[3]||coul); x+=taille*1.05; } });
  return x; }

FILMS['ajouter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.32,'01-ajouter':7.675,'02-ecrire':6.715,'03-enlever':6.615,'04-question':12.59,'04b-reponse':9.03,
    '05-question':14.125,'05b-reponse':5.3,'06-appris':7.29,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ajouter':1.2,'02-ecrire':1.2,'03-enlever':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,aj,ec,en,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:120px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tFatou0=m0('Fatou'), tMur0=m0('mur'), tHuit0=m0('huit'), tLundi0=m0('Lundi'), tTrois0=m0('trois'), tHuiti0=m0('huitièmes'), tMardi0=m0('Mardi'), tDeux0=m0('deux'), tHuiti0b=m0('huitièmes',2);
  const m1=(w,n=1)=>mot('01-ajouter',w,n), tCombien1=m1('Combien'), tHuiti1=m1('huitièmes'), tCompte1=m1('compte'), tTrois1=m1('Trois'), tPlus1=m1('plus'), tDeux1=m1('deux'), tCinq1=m1('cinq');
  const m2=(w,n=1)=>mot('02-ecrire',w,n), tTrois2=m2('Trois'), tH2a=m2('huitièmes'), tPlus2=m2('plus'), tDeux2=m2('deux'), tH2b=m2('huitièmes',2), tCinq2=m2('cinq'), tH2c=m2('huitièmes',3), tDen2=m2('dénominateur');
  const m3=(w,n=1)=>mot('03-enlever',w,n), tDefait3=m3('défait'), tRangee3=m3('rangée'), tCinq3=m3('Cinq'), tH3a=m3('huitièmes'), tMoins3=m3('moins'), tUn3=m3('un'), tH3b=m3('huitième'), tQuatre3=m3('quatre'), tH3c=m3('huitièmes',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tUnQ1=mq1('Un'), tQuartQ1=mq1('quart'), tPlusQ1=mq1('plus'), tDeuxQ1=mq1('deux'), tQuartsQ1=mq1('quarts');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTrois1r=mr1('trois'), tQuarts1r=mr1('quarts',2), tNum1=mr1('numérateurs'), tDen1=mr1('dénominateurs');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuatreQ2=mq2('Quatre'), tCinqQ2=mq2('cinquièmes'), tMoinsQ2=mq2('moins'), tUnQ2=mq2('un'), tCinqQ2b=mq2('cinquième');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tMoins2=mr2('moins'), tTrois2r=mr2('trois'), tCinq2r=mr2('cinquièmes');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAjouteA=mA('j\'ajoute'), tDenA=mA('dénominateur',2);
  const finTitre=tFatou0-.08;

  const LUNDI='#c2410c', MARDI='#e8590c', ROUGE='#c92a2a';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      eqFr11PE(c,T,[['f',3,8,ap+.1,ap+.1,{coulDen:'#ffa94d'}],['s','+',ap+.1,CRAIE.blanc],['f',2,8,ap+.1,ap+.1,{coulDen:'#ffa94d'}],['s','=',ap+.1,CRAIE.blanc],['f',5,8,ap+.1,ap+.1,{coulDen:'#ffa94d'}]],230,220,96,CRAIE.blanc);
      if(T>=tAjouteA) ecrire(c,'j\'ajoute ou j\'enlève les numérateurs',528,430,56*zoom(T,tAjouteA,.4),CRAIE.ok);
      if(T>=tDenA) ecrire(c,'le dénominateur reste le même',528,550,56*zoom(T,tDenA,.4),'#ffa94d');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 5 rangées, 4 montées, une tombe */
      chantierFr11PE(c,false); const enR=T>=r2;
      const tombe=T>=tMoinsQ2?douxE(entreE(T,tMoinsQ2,tCinqQ2b+.3)):0;
      muretFr11PE(c,230,240,300,400,5,[ROUGE,ROUGE,ROUGE,ROUGE,null],{a:i=>i===3?1-tombe:1,dy:i=>i===3?tombe*60:0,lu:i=>enR&&T>=tTrois2r&&i<3?1:0});
      if(tombe>0&&tombe<1){ c.save(); c.globalAlpha=tombe; c.fillStyle=ROUGE; c.translate(380+tombe*40,500+tombe*60); c.rotate(.35*tombe); c.fillRect(-60,-20,120,40); c.restore(); }
      eqFr11PE(c,T,[['f',4,5,tQuatreQ2,tCinqQ2],['s','−',tMoinsQ2],['f',1,5,tUnQ2,tCinqQ2b],['s','=',enR?tTrois2r:tCinqQ2b+.4],enR?['f',3,5,tTrois2r,tCinq2r]:['s','?',tCinqQ2b+.4,'#e67700']],30,560,76);
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 4 rangées, 1 puis 2 */
      chantierFr11PE(c,false); const enR=T>=r1;
      muretFr11PE(c,230,240,300,400,4,[LUNDI,MARDI,MARDI,null],{a:i=>i===0?entreE(T,tUnQ1,tUnQ1+.3):entreE(T,tDeuxQ1+(i-1)*.2,tDeuxQ1+(i-1)*.2+.3),lu:i=>enR&&T>=tTrois1r&&i<3?1:0});
      const dl=enR&&T>=tDen1?{coulDen:'#e67700'}:{}, nl=enR&&T>=tNum1&&T<tDen1?{coulNum:'#e67700'}:{};
      eqFr11PE(c,T,[['f',1,4,tUnQ1,tQuartQ1,{...nl,...dl}],['s','+',tPlusQ1],['f',2,4,tDeuxQ1,tQuartsQ1,{...nl,...dl}],['s','=',enR?tTrois1r:tQuartsQ1+.4],enR?['f',3,4,tTrois1r,tQuarts1r,{...nl,...dl}]:['s','?',tQuartsQ1+.4,'#e67700']],30,560,76);
      tab.maj(); return; }

    chantierFr11PE(c);
    if(T>=ec){ /* 3/8 + 2/8 = 5/8, puis on défait une rangée : 5/8 − 1/8 = 4/8 */
      const defait=T>=en&&T>=tDefait3?douxE(entreE(T,tDefait3,tRangee3+.4)):0;
      muretFr11PE(c,180,380,260,440,8,[LUNDI,LUNDI,LUNDI,MARDI,MARDI,null,null,null],{a:i=>i===4?1-defait:1,dy:i=>i===4?-defait*50:0});
      if(T<en){ const dl=T>=tDen2?{coulDen:'#e67700'}:{};
        eqFr11PE(c,T,[['f',3,8,tTrois2,tH2a,dl],['s','+',tPlus2],['f',2,8,tDeux2,tH2b,dl],['s','=',tCinq2],['f',5,8,tCinq2,tH2c,dl]],400,360,90);
        if(T>=tDen2){ const zd=zoom(T,tDen2,.4); ecrire(c,'le dénominateur',650,525,50*zd,'#e67700'); ecrire(c,'ne bouge pas !',650,585,50*zd,'#e67700'); } }
      else eqFr11PE(c,T,[['f',5,8,tCinq3,tH3a],['s','−',tMoins3],['f',1,8,tUn3,tH3b],['s','=',tQuatre3],['f',4,8,tQuatre3,tH3c]],400,360,90);
      tab.maj(); return; }

    /* Fatou et le plan du mur : lundi 3 rangées, mardi 2 rangées ; puis on les compte : 3 + 2 = 5 */
    if(T>=tFatou0-.3) maconneFr11PE(c,70,705,1.5,{T,tend:T>=tLundi0&&T<aj?1:0});
    if(T>=tMur0-.3){ const rangs=[LUNDI,LUNDI,LUNDI,MARDI,MARDI,null,null,null];
      const pres=i=>i<3?entreE(T,tTrois0+i*.18,tTrois0+i*.18+.3):(i<5?entreE(T,tDeux0+(i-3)*.18,tDeux0+(i-3)*.18+.3):0);
      muretFr11PE(c,490,370,360,480,8,rangs,{a:pres,lu:i=>(T>=tHuit0&&T<tLundi0)?1:0});
      /* le compte des parts : 1 à 5 sur les rangées montées */
      if(T>=aj&&T>=tCompte1) for(let i=0;i<5;i++){ const t=tCompte1+i*.3; if(T>=t) ecrire(c,String(i+1),490,370+240-(i+.5)*60,52*zoom(T,t,.4),'#ffffff'); } }
    if(T>=tHuit0&&T<tLundi0) ecrire(c,`8${NBSP}rangées`,540,75,56*zoom(T,tHuit0,.4),'#495057');
    const dl=T>=aj&&T>=tHuiti1&&T<tTrois1?'#e67700':null;
    if(T>=tLundi0){ ecrire(c,'lundi',760,520,46*zoom(T,tLundi0,.4),LUNDI); if(T>=tTrois0) fractionE(c,3,T>=tHuiti0?8:null,890,520,64,{coul:'#212529',coulDen:dl,z:zoom(T,tTrois0,.45)}); }
    if(T>=tMardi0){ ecrire(c,'mardi',760,370,46*zoom(T,tMardi0,.4),MARDI); if(T>=tDeux0) fractionE(c,2,T>=tHuiti0b?8:null,890,370,64,{coul:'#212529',coulDen:dl,z:zoom(T,tDeux0,.45)}); }
    if(T>=aj&&T>=tCombien1&&T<tTrois1) ecrire(c,'combien en tout ?',540,75,52*zoom(T,tCombien1,.4),'#495057');
    if(T>=aj) eqFr11PE(c,T,[['s','3',tTrois1],['s','+',tPlus1],['s','2',tDeux1],['s','=',tCinq1],['s','5',tCinq1,'#2b8a3e']],370,75,62);
    tab.maj();
  }

  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Un quart plus deux quarts ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quatre cinquièmes moins un cinquième ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse B !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(3,8),tqa('A'),tqa('huitièmes')],[fracH(2,4),tqa('B'),tqa('quarts',2)],[fracH(3,4),tqa('C'),tqa('quarts',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Un quart plus deux quarts : trois quarts.'),ra('On ajoute les numérateurs, pas les dénominateurs !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracH(5,5),tqb('A'),tqb('cinquièmes',2)],[fracH(3,5),tqb('B'),tqb('cinquièmes',3)],[fracH(4,10),tqb('C'),tqb('dixièmes')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Quatre parts moins une part : trois cinquièmes.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-ecrire')-.3,'J\'ajoute<br>des fractions');
  return { clips,FIN,titre:'Le muret de la maçonne',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,aj,ec,en,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCinq1&&T<en)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
