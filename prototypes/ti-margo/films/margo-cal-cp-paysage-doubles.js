/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 12 : « Les ailes du papillon » (micro cp_calcul_doubles), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-doubles-paysage.json.
   Un papillon : 4 points sur chaque aile ; 4 + 4 = 8, le double de 4 ; les doubles sur les doigts ; 20 + 20 = 40.
   Questions : domino double six → A (12) ; le double de 30 → B (60). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un grand papillon vu de dessus, posé : (x, y) = le corps ; s = l'échelle ; n = les points sur chaque aile ;
   bat = le battement (0 → 1) ; lueurG / lueurD : une aile s'éclaire ; tG / tD = l'instant où paraissent les points (null : déjà là) */
function papillonE_dbl(c,x,y,s,n,{T=0,bat=0,lueurG=0,lueurD=0,tG=null,tD=null}={}){
  const PTS=[[-.62,-.55],[-.32,-.78],[-.42,.42],[-.68,.2]];
  c.save(); c.translate(x,y); c.scale(s,s);
  [[-1,lueurG,tG],[1,lueurD,tD]].forEach(([sg,lu,t0])=>{ c.save(); c.scale(sg*(1-.25*bat),1);
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.4*lu})`; c.beginPath(); c.ellipse(-150,-20,190,210,0,0,7); c.fill(); }
    c.fillStyle='#ff922b'; c.strokeStyle='#862e1c'; c.lineWidth=6;
    c.beginPath(); c.moveTo(0,-20); c.bezierCurveTo(-60,-260,-320,-250,-280,-90); c.bezierCurveTo(-260,-20,-120,-10,0,-10); c.fill(); c.stroke();
    c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(0,10); c.bezierCurveTo(-120,20,-260,80,-200,190); c.bezierCurveTo(-140,260,-40,150,0,30); c.fill(); c.stroke();
    PTS.slice(0,n).forEach(([a,b],k)=>{ const z=t0==null?1:zoom(T,t0+k*.12,.4); if(z<=0) return;
      c.fillStyle='#212529'; c.beginPath(); c.arc(a*300,b*210,30*Math.min(1.15,z),0,7); c.fill();
      c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(a*300-9,b*210-9,8,0,7); c.fill(); });
    c.restore(); });
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,0,22,120,0,0,7); c.fill();
  c.beginPath(); c.arc(0,-130,26,0,7); c.fill();
  c.strokeStyle='#343a40'; c.lineWidth=5; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*8,-150); c.quadraticCurveTo(sg*40,-220,sg*70,-215); c.stroke(); c.beginPath(); c.arc(sg*70,-215,8,0,7); c.fill(); }
  c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*10,-136,7,0,7); c.fill(); }
  c.restore(); }
/* Une fleur ouverte (posée sous le papillon) */
function fleurOuverteE_dbl(c,x,y,r){ c.fillStyle='#f783ac'; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.ellipse(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.45,r*.55,r*.3,a,0,7); c.fill(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(x,y,r*.45,r*.28,0,0,7); c.fill(); }

FILMS['doubles']=function(outils){
  const DUR={'00-accroche':9.255,'01-double':5.12,'02-liste':11.94,'03-dizaines':9.1,'04-question':13.405,'04b-reponse':7.095,
    '05-question':12.085,'05b-reponse':8.475,'06-appris':8.695,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-double':1,'02-liste':1,'03-dizaines':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,db,li,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRegarde=m0('Regarde'), tPapillon=m0('papillon'), tQuatre0=m0('quatre'), tAutant=m0('autant'), tCombien0=m0('Combien');
  const md=(w,n=1)=>mot('01-double',w,n), tQ1=md('Quatre'), tP1=md('plus'), tQ2=md('quatre',2), tDouble=md('double'), tHuit=md('Huit');
  const ml=(w,n=1)=>mot('02-liste',w,n), tL=[[ml('un'),ml('un',2),ml('deux')],[ml('Deux',2),ml('deux',3),ml('quatre')],[ml('Trois'),ml('trois',2),ml('six')],[ml('Quatre',2),ml('quatre',3),ml('huit')],[ml('Cinq'),ml('cinq',2),ml('dix')]];
  const mz=(w,n=1)=>mot('03-dizaines',w,n), tDizaines=mz('dizaines'), tDeuxB=mz('Deux'), tEncore=mz('encore'), tDeuxB2=mz('deux',2), tQuarante=mz('quarante'), tDoubleZ=mz('double'), tVingt=mz('vingt'), tQuarante2=mz('quarante',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tDomQ=mq1('domino'), tSixQ=mq1('six'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tS1=mr1('Six'), tPl1=mr1('plus'), tS1b=mr1('six',2), tDz1=mr1('douze'), tDb1=mr1('double'), tDz1b=mr1('douze',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tDoubleQ=mq2('double'), tTrenteQ=mq2('trente');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tT2=mr2('Trois'), tT2b=mr2('trois',2), tSixD=mr2('six'), tDb2=mr2('double'), tTr2=mr2('trente'), tSoix=mr2('soixante');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMeme=mA('même'), tDA=mA('double',2), tQA=mA('quatre'), tHA=mA('huit'), tDA2=mA('double',3), tVA=mA('vingt'), tQrA=mA('quarante');
  const finTitre=tRegarde-.08;

  function jardin(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,560,1056,160);
    c.strokeStyle='#2f9e44'; c.lineWidth=10; c.beginPath(); c.moveTo(528,720); c.lineTo(528,520); c.stroke(); fleurOuverteE_dbl(c,528,520,150); }
  /* une rangée de barres de dix (dès x0) ; zb = l'apparition de chacune */
  function barres(c,x0,yBas,n,zb,s=34,lb=()=>0){ costumeE(c,x0,yBas,s,n,0,{zb,lb}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tMeme-.5) ecrire(c,'le même nombre deux fois',528,190,62*zoom(T,tMeme-.5,.4),CRAIE.jaune);
      if(T>=tDA) formuleE(c,T,528,360,['double de 4','=','8'],[tDA,tHA,tHA],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tDA2) formuleE(c,T,528,520,['double de 20','=','40'],[tDA2,tQrA,tQrA],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q2){ /* 3 barres de dix, puis 3 autres : le double de 30 ? */
      const z=i=>zoom(T,q2+.3+i*.12,.4), z2=i=>zoom(T,(T>=r2?tT2b:tTrenteQ)+i*.12,.4);
      barres(c,30,560,3,z,40,()=>T>=r2&&T>=tT2&&T<tT2b?.6:0);
      if(T>=tTrenteQ||T>=r2) barres(c,260,560,3,z2,40,()=>T>=r2&&T>=tT2b&&T<tSixD+.6?.6:0);
      rondNombreE(c,'30',110,620,42,{z:zoom(T,q2+.4,.5)});
      if(T>=tTrenteQ) rondNombreE(c,'30',340,620,42,{z:zoom(T,tTrenteQ,.5)});
      if(T<r2){ if(T>=tDoubleQ){ bandeauE(c,250,90,440,100,1); ecrire(c,'double de 30 ?',250,92,64*zoom(T,tDoubleQ,.4),CRAIE.jaune); } }
      else { bandeauE(c,250,90,440,100,entreE(T,tTr2-.6,tTr2-.3)); formuleE(c,T,250,92,['30','+','30','=','60'],[tTr2-.4,tTr2-.4,tTr2,tSoix,tSoix],70); }
      tab.maj(); return; }
    if(T>=q1){ /* un domino double six */
      dominoCal(c,250,330,440,6,6,{z:zoom(T,q1+.3,.4),lueurA:T>=r1&&T>=tS1&&T<tPl1+.4?.7:0,lueurB:T>=r1&&T>=tS1b&&T<tDz1+.6?.7:0});
      if(T>=tSixQ){ rondNombreE(c,'6',140,500,42,{z:zoom(T,tSixQ,.5)}); rondNombreE(c,'6',360,500,42,{z:zoom(T,tSixQ+.15,.5)}); }
      if(T<r1){ if(T>=tCombien1) ecrire(c,'?',250,120,120*zoom(T,tCombien1,.5),CRAIE.jaune); }
      else { if(T>=tS1) formuleE(c,T,250,620,['6','+','6','=','12'],[tS1,tPl1,tS1b,tDz1,tDz1],76);
        if(T>=tDb1) ecrire(c,'double de 6 = 12',250,120,58*zoom(T,tDb1,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T>=di){ /* 2 barres de dix et encore 2 barres : 20 + 20 = 40 */
      if(T>=tDizaines&&T<tDoubleZ) ecrire(c,'les dizaines',528,90,72*zoom(T,tDizaines,.4),CRAIE.jaune);
      if(T>=tDeuxB) barres(c,200,600,2,i=>zoom(T,tDeuxB+i*.15,.4),36);
      if(T>=tDeuxB2) barres(c,640,600,2,i=>zoom(T,tDeuxB2+i*.15,.4),36);
      if(T>=tDeuxB) rondNombreE(c,'20',270,660,44,{z:zoom(T,tDeuxB,.5)});
      if(T>=tDeuxB2) rondNombreE(c,'20',710,660,44,{z:zoom(T,tDeuxB2,.5)});
      if(T>=tEncore) ecrire(c,'+',490,400,120,CRAIE.blanc);
      if(T>=tQuarante){ bandeauE(c,528,178,600,100,1); formuleE(c,T,528,178,['20','+','20','=','40'],[tQuarante-.3,tQuarante-.3,tQuarante-.3,tQuarante,tQuarante],86); }
      if(T>=tDoubleZ) ecrire(c,'double de 20 = 40',528,90,72*zoom(T,tDoubleZ,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=li){ /* les doubles sur les doigts */
      let cur=-1; tL.forEach(([ta],k)=>{ if(T>=ta) cur=k; });
      if(cur>=0){ const n=cur+1, ta=tL[cur][0], tb=tL[cur][1]; mainLeveeE(c,170,640,1.75,n,'#4dabf7',{droite:false,lueur:T<ta+.6?.5:0}); if(T>=tb) mainLeveeE(c,400,640,1.75,n,'#4dabf7',{lueur:T<tb+.6?.5:0}); }
      tL.forEach(([ta,tb,tc],k)=>{ if(T<ta) return; const y=125+k*118, n=k+1;
        formuleE(c,T,760,y,[String(n),'+',String(n),'=',String(2*n)],[ta,ta,tb,tc,tc],84,[CRAIE.r0,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); });
      tab.maj(); return; }

    jardin(c,T);
    const bat=T<tPapillon?.6+.4*Math.sin(T*9):(T<db?.12*(1+Math.sin(T*2)):0);
    papillonE_dbl(c,528,330,.95,4,{T,bat,tG:tQuatre0,tD:tAutant,lueurG:(T>=tQ1&&T<tP1+.2)?.7:0,lueurD:(T>=tQ2&&T<tQ2+.8)?.7:0});
    if(T<db){ if(T>=tQuatre0) rondNombreE(c,'4',130,330,50,{z:zoom(T,tQuatre0,.5)});
      if(T>=tAutant) rondNombreE(c,'4',926,330,50,{z:zoom(T,tAutant,.5)});
      if(T>=tCombien0) ecrire(c,'?',528,80,110*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else { bandeauE(c,528,75,560,112,entreE(T,tQ1-.2,tQ1+.1)); formuleE(c,T,528,75,['4','+','4','=','8'],[tQ1,tP1,tQ2,tHuit,tHuit],92);
      if(T>=tDouble){ bandeauE(c,528,665,520,90,1); ecrire(c,'double de 4',528,665,66*zoom(T,tDouble,.4),CRAIE.jaune); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de points ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE('Le double de 30 ?',[mq2('Le'),tDoubleQ,mq2('de'),tTrenteQ,tTrenteQ])]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['12',tqa('A'),tqa('douze')],['6',tqa('B'),tqa('six',2)],['11',tqa('C'),tqa('onze')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('6 + 6 = 12',[tS1,tPl1,tS1b,tDz1,tDz1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['32',tqb('A'),tqb('trente-deux')],['60',tqb('B'),tqb('soixante')],['30',tqb('C'),tqb('trente',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('30 + 30 = 60',[tTr2,tTr2,tTr2,tSoix,tSoix])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-double')-.4,'Le double<br>de 4 ?');
  return { clips,FIN,titre:'Les ailes du papillon',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,db,li,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tHuit&&T<li)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
