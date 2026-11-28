/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 11 : « Les quilles du bowling » (micro cp_calcul_complements_10), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-complements-10-paysage.json.
   10 quilles, ma boule en fait tomber 7 : 3 debout ; 7 + 3 = 10, des amis de dix ; la liste ; avec mes doigts (4 baissés, 6 levés).
   Questions : trousse à 10 places, 8 feutres → A (2) ; 5 doigts levés, combien encore pour 10 → C (5). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une quille blanche à deux bandes rouges : (x, yBas) = le bas ; h = la hauteur ; a = l'angle (elle tombe en tournant autour de son pied) */
function quilleE_c10(c,x,yBas,h,{a=0,lueur=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z), w=h*.36;
  c.save(); c.translate(x,yBas); c.rotate(a); c.scale(k,k);
  if(lueur>0) lueurCP(c,0,-h*.5,h*.55,lueur);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-w*.3,0); c.bezierCurveTo(-w*.75,-h*.3,-w*.55,-h*.5,-w*.2,-h*.66); c.bezierCurveTo(-w*.45,-h*.8,-w*.4,-h,0,-h);
  c.bezierCurveTo(w*.4,-h,w*.45,-h*.8,w*.2,-h*.66); c.bezierCurveTo(w*.55,-h*.5,w*.75,-h*.3,w*.3,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-w*.24,-h*.74,w*.48,h*.05); c.fillRect(-w*.24,-h*.66,w*.48,h*.05);
  c.restore(); }
/* Une trousse ouverte à 10 places (2 rangs de 5) ; n feutres rangés ; lueurVides : les places vides s'éclairent */
function trousseE_c10(c,x,y,w,n,{T=0,lueurVides=0,tN=null}={}){ const h=w*.62;
  c.fillStyle='#1971c2'; c.strokeStyle='#0b4a7a'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,26); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(x-w/2+18,y-h/2+18,w-36,h-36,18); c.fill();
  const COUL=['#e03131','#f08c00','#fcc419','#2f9e44','#1c7ed6','#7048e8','#e64980','#212529','#0ca678','#a0522d'];
  for(let i=0;i<10;i++){ const col=i%5, lig=Math.floor(i/5), px=x-w/2+50+col*(w-100)/4, py=y-h/2+60+lig*(h-120);
    const plein=i<n;
    if(!plein){ if(lueurVides>0) lueurCP(c,px,py,46,lueurVides); c.strokeStyle='#74c0fc'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.roundRect(px-20,py-48,40,96,10); c.stroke(); c.setLineDash([]); continue; }
    const z=tN?zoom(T,tN+i*.07,.4):1; if(z<=0) continue;
    c.save(); c.translate(px,py); c.rotate(.0); c.scale(z,z);
    c.fillStyle=COUL[i]; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(-15,-34,30,78,8); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-16,-52,32,22,6); c.fill(); c.restore(); } }

FILMS['complements-10']=function(outils){
  const DUR={'00-accroche':8.895,'01-calcul':7.68,'02-liste':7.045,'03-mains':6.155,'04-question':16.085,'04b-reponse':6.08,
    '05-question':14.41,'05b-reponse':5.805,'06-appris':9.835,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-calcul':1,'02-liste':1,'03-mains':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,li,ma,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tDix0=m0('dix'), tBoule=m0('boule'), tTomber=m0('tomber'), tSept0=m0('sept'), tCombien0=m0('Combien');
  const mc=(w,n=1)=>mot('01-calcul',w,n), tSeptC=mc('Sept'), tTroisC=mc('trois'), tSeptC2=mc('Sept',2), tPlusC=mc('plus'), tTroisC2=mc('trois',2), tDixC=mc('dix'), tAmis=mc('amis');
  const ml=(w,n=1)=>mot('02-liste',w,n), tL=[[ml('un'),ml('neuf')],[ml('deux'),ml('huit')],[ml('trois'),ml('sept')],[ml('quatre'),ml('six')],[ml('cinq'),ml('cinq',2)]];
  const mm=(w,n=1)=>mot('03-mains',w,n), tDoigts=mm('doigts'), tQuatreM=mm('Quatre'), tBaisses=mm('baissés'), tSixM=mm('six'), tLeves=mm('levés');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTrousse=mq1('trousse'), tDixQ=mq1('dix'), tHuitQ=mq1('huit'), tVides=mq1('vides');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tH1=mr1('Huit'), tEt1=mr1('et'), tD1=mr1('deux'), tAmis1=mr1('amis'), tDix1=mr1('dix'), tD1b=mr1('Deux',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tCinqQ=mq2('cinq'), tLevesQ=mq2('levés'), tEncore=mq2('encore'), tDixQ2=mq2('dix');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCinq2=mr2('Cinq'), tEt2=mr2('et'), tCinq2b=mr2('cinq',2), tDix2=mr2('dix'), tMains2=mr2('mains');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAL=[[mA('un'),mA('neuf')],[mA('deux',2),mA('huit')],[mA('trois'),mA('sept')],[mA('quatre'),mA('six')],[mA('cinq'),mA('cinq',2)]], tCoeur=mA('cœur');
  const finTitre=tAu-.08;

  /* la piste : 10 quilles en triangle (4, 3, 2, 1) ; la boule en fait tomber 7, il en reste 3 debout */
  const Q=[[380,330],[490,330],[600,330],[710,330],[435,410],[545,410],[655,410],[490,490],[600,490],[545,570]];
  const DEBOUT=[0,3,6], QH=150;
  const tChoc=tTomber+.1;
  function piste(c){ c.fillStyle='#2b2d52'; c.fillRect(0,0,1056,720);
    c.fillStyle='#e9b87a'; c.beginPath(); c.moveTo(260,250); c.lineTo(800,250); c.lineTo(1000,720); c.lineTo(60,720); c.closePath(); c.fill();
    c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=3; for(let k=1;k<9;k++){ c.beginPath(); c.moveTo(260+k*60,250); c.lineTo(60+k*104,720); c.stroke(); }
    c.fillStyle='#495057'; c.fillRect(200,250,60,470); c.fillRect(800,250,60,470); }
  function quilles(c,T,{lueDebout=0,lueCouchees=0}={}){
    Q.forEach(([x,y],k)=>{ if(T<tDix0+k*.06) return; const debout=DEBOUT.includes(k);
      let a=0; if(!debout&&T>=tChoc){ const u=entreE(T,tChoc+k*.04,tChoc+k*.04+.5); a=(k%2?1:-1)*1.45*u; }
      quilleE_c10(c,x,y,QH,{a,z:T>=ca?1:zoom(T,tDix0+k*.06,.4),lueur:debout?lueDebout:lueCouchees}); }); }
  function boule(c,T){ if(T<tBoule-.2||T>tChoc+1.2) return; const u=entreE(T,tBoule-.2,tChoc);
    const x=545+(1-u)*-40, y=700-u*170, r=70-u*20; c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a7a'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#0b4a7a'; [[-.2,-.3],[.15,-.35],[0,-.05]].forEach(([a,b])=>{ c.beginPath(); c.arc(x+a*r,y+b*r,r*.1,0,7); c.fill(); }); }
  function liste(c,T,ts,y0,pas,taille){ ts.forEach(([ta,tb],k)=>{ if(T<ta) return; const y=y0+k*pas;
    formuleE(c,T,528,y,[String(k+1),'+',String(9-k),'=','10'],[ta,ta,tb,tb+.15,tb+.15],taille,[CRAIE.r0,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ liste(c,T,tAL,170,100,74); if(T>=tCoeur-.4) ecrire(c,'je les sais par cœur !',528,680,56*zoom(T,tCoeur-.4,.4),CRAIE.jaune); tab.maj(); return; }
    if(T>=q2){ /* une main levée (5 doigts) ; combien encore pour 10 ? */
      const u2=T>=r2?entreE(T,tCinq2b-.3,tCinq2b+.3):0;
      mainLeveeE(c,140,660,2.2,5,'#4dabf7',{droite:false,lueur:T>=tLevesQ-.3&&T<tLevesQ+.8?.6:0});
      if(u2>0){ c.globalAlpha=u2; mainLeveeE(c,360,660+(1-u2)*120,2.2,5,'#4dabf7',{lueur:T<tDix2+.8?.6:0}); c.globalAlpha=1; }
      else { c.strokeStyle='rgba(255,212,59,.7)'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.roundRect(270,280,180,390,40); c.stroke(); c.setLineDash([]);
        if(T>=tEncore) ecrire(c,'?',360,470,130*zoom(T,tEncore,.5),CRAIE.jaune); }
      if(T>=tCinqQ) rondNombreE(c,'5',140,230,42,{z:zoom(T,tCinqQ,.5)});
      if(T>=r2&&T>=tCinq2b) rondNombreE(c,'5',360,230,42,{z:zoom(T,tCinq2b,.5),coul:CRAIE.ok});
      bandeauE(c,250,95,440,104,T<r2?(T>=tDixQ2-.3?1:0):entreE(T,tCinq2-.2,tCinq2+.1));
      if(T<r2){ if(T>=tDixQ2) formuleE(c,T,250,95,['5','+','…','=','10'],[tDixQ2,tDixQ2,tDixQ2,tDixQ2,tDixQ2],80,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]); }
      else formuleE(c,T,250,95,['5','+','5','=','10'],[tCinq2,tEt2,tCinq2b,tDix2,tDix2],80);
      tab.maj(); return; }
    if(T>=q1){ /* la trousse à 10 places, 8 feutres */
      trousseE_c10(c,250,380,450,8,{T,tN:T>=r1?null:q1+.3,lueurVides:(T>=tVides&&T<r1)||(T>=r1&&T>=tD1&&T<tD1b+.8)?.8:0});
      if(T>=tDixQ) rondNombreE(c,'10',250,170,46,{z:zoom(T,tDixQ,.5)});
      if(T>=tHuitQ&&T<r1) rondNombreE(c,'8',110,600,42,{z:zoom(T,tHuitQ,.5)});
      if(T>=tVides&&T<r1) ecrire(c,'?',400,600,100*zoom(T,tVides,.5),CRAIE.jaune);
      if(T>=r1&&T>=tH1){ bandeauE(c,250,620,440,100,1); formuleE(c,T,250,620,['8','+','2','=','10'],[tH1,tEt1,tD1,tDix1,tDix1],78,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }

    if(T>=ma){ /* mes dix doigts : 4 baissés, 6 levés */
      mainLeveeE(c,330,640,2.4,5,'#69db7c',{droite:false,lueur:T>=tSixM&&T<tLeves+.8?.5:0});
      mainLeveeE(c,730,640,2.4,T>=tQuatreM-.3?1:5,'#69db7c',{lueur:T>=tQuatreM-.3&&T<tBaisses+.8?.5:0});
      if(T>=tBaisses) ecrire(c,'4 baissés',900,330,54*zoom(T,tBaisses,.4),CRAIE.gris);
      if(T>=tLeves) ecrire(c,'6 levés',528,200,60*zoom(T,tLeves,.4),CRAIE.ok);
      if(T>=tQuatreM){ bandeauE(c,528,95,560,112,entreE(T,tQuatreM-.2,tQuatreM+.1)); formuleE(c,T,528,95,['4','+','6','=','10'],[tQuatreM,tSixM,tSixM,tLeves,tLeves],92,[CRAIE.gris,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }
    if(T>=li){ liste(c,T,tL,130,115,86); tab.maj(); return; }

    piste(c);
    const enCalcul=T>=ca;
    quilles(c,T,{lueDebout:enCalcul&&T>=tTroisC&&T<tAmis+.8?.8:0,lueCouchees:enCalcul&&T>=tSeptC&&T<tTroisC?.6:0});
    boule(c,T);
    if(!enCalcul){
      if(T>=tDix0) rondNombreE(c,'10',110,170,50,{z:zoom(T,tDix0,.5)});
      if(T>=tSept0) rondNombreE(c,'7',950,170,50,{z:zoom(T,tSept0,.5),coul:CRAIE.faux});
      if(T>=tCombien0) ecrire(c,'?',528,120,130*zoom(T,tCombien0,.5),CRAIE.jaune);
    } else {
      if(T>=tSeptC) rondNombreE(c,'7',110,170,50,{z:zoom(T,tSeptC,.5),coul:CRAIE.faux});
      if(T>=tTroisC) rondNombreE(c,'3',950,170,50,{z:zoom(T,tTroisC,.5),coul:CRAIE.ok});
      if(T>=tSeptC2){ bandeauE(c,528,95,560,112,entreE(T,tSeptC2-.2,tSeptC2+.1)); formuleE(c,T,528,95,['7','+','3','=','10'],[tSeptC2,tPlusC,tTroisC2,tDixC,tDixC],92); }
      if(T>=tAmis) { bandeauE(c,528,665,600,90,1); ecrire(c,'des amis de dix',528,665,64*zoom(T,tAmis,.4),CRAIE.jaune); }
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de places vides ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien encore pour en avoir dix ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['2',tqa('A',3),tqa('deux')],['18',tqa('B'),tqa('dix-huit')],['8',tqa('C'),tqa('huit',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('8 + 2 = 10',[tH1,tEt1,tD1,tDix1,tDix1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['10',tqb('A'),tqb('dix',2)],['15',tqb('B'),tqb('quinze')],['5',tqb('C'),tqb('cinq',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('5 + 5 = 10',[tCinq2,tEt2,tCinq2b,tDix2,tDix2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-calcul')-.4,'Les amis<br>de dix');
  return { clips,FIN,titre:'Les quilles du bowling',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,li,ma,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tAmis&&T<li)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
