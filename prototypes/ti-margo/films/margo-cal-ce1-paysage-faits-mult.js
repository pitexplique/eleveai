/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 08 : « Les sachets du pâtissier » (micro ce1_calcul_faits_multiplicatifs), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-faits-mult-paysage.json.
   Quatre sachets de 25 biscuits : 25, 50, 75, 100. Doubles par cœur : 25 → 50, 45 → 90, 300 → 600 ; moitiés : 50 → 25, 600 → 300.
   Questions : le double de 35 (3 barres et 5 cubes, deux fois) → B (70) ; 3 sachets de 25 → C (75). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un sachet de biscuits (papier kraft, fenêtre transparente, étiquette) : (x, yBas) ; w = la largeur */
function sachetE_fm(c,x,yBas,w,{z=1,lueur=0,txt='25'}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*1.35;
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.68,-h-w*.3,w*1.36,h+w*.45,26); c.fill(); }
  c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(w/2,0); c.lineTo(w*.46,-h); c.lineTo(-w*.46,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#b5835a'; c.fillRect(-w*.46,-h,w*.92,w*.14);
  c.fillStyle='#fff8e7'; c.beginPath(); c.roundRect(-w*.32,-h*.78,w*.64,h*.38,10); c.fill(); c.stroke();
  [[-.17,-.66],[.05,-.68],[.2,-.56],[-.05,-.52],[-.2,-.5]].forEach(([a,b])=>{ c.fillStyle='#c98a3c'; c.beginPath(); c.arc(w*a,h*b,w*.09,0,7); c.fill();
    c.fillStyle='#6b3e1b'; c.beginPath(); c.arc(w*a+3,h*b-2,2.5,0,7); c.fill(); });
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.3,-h*.32,w*.6,h*.24,10); c.fill(); c.stroke();
  ecrire(c,txt,0,-h*.2,w*.24,'#c92a2a'); c.restore(); }

FILMS['faits-mult']=function(outils){
  const DUR={'00-accroche':11.4,'01-compter25':9.71,'02-doubles':13.18,'03-moities':7.46,'04-question':13.01,'04b-reponse':10.955,
    '05-question':15.63,'05b-reponse':8.125,'06-appris':8.38,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compter25':1,'02-doubles':1,'03-moities':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cp,db,mo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide=m0("J'aide"), t25_0=m0('vingt-cinq'), tQuatre0=m0('quatre'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-compter25',w,n), tDe1=m1('de'), tV1=m1('vingt-cinq'), tEn1=m1('en'), tV1b=m1('vingt-cinq',2),
    tN1=[m1('vingt-cinq',3),m1('cinquante'),m1('soixante-quinze'),m1('cent')], tQ1=m1('Quatre'), tS1=m1('sachets'), tC1=m1('cent',2), tB1=m1('biscuits');
  const m2=(w,n=1)=>mot('02-doubles',w,n), tDoubles=m2('doubles'), tPar=m2('par'), tCoeur=m2('cœur');
  const L2=[[m2('double'),m2('de'),m2('vingt-cinq'),m2('cinquante')],[m2('double',2),m2('de',2),m2('quarante-cinq'),m2('quatre-vingt-dix')],[m2('double',3),m2('de',3),m2('trois'),m2('six')]];
  const m3=(w,n=1)=>mot('03-moities',w,n), tMoities=m3('moitiés');
  const L3=[[m3('moitié'),m3('de'),m3('cinquante'),m3('vingt-cinq')],[m3('moitié',2),m3('de',2),m3('six'),m3('trois')]];
  const mq1=(w,n=1)=>mot('04-question',w,n), tDoubleQ=mq1('double'), tDeQ=mq1('de'), t35Q=mq1('trente-cinq');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1r=mr1('B'), tDb1=mr1('double'), tDe1r=mr1('de'), t30=mr1('trente'), t60=mr1('soixante'),
    tDb2=mr1('double',2), tDe2r=mr1('de',2), t5=mr1('cinq'), t10=mr1('dix'), t60b=mr1('Soixante',2), tPlus=mr1('plus'), t10b=mr1('dix',2), t70=mr1('soixante-dix');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ=mq2('Trois'), tSachetsQ=mq2('sachets'), t25Q=mq2('vingt-cinq'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tN2=[mr2('Vingt-cinq'),mr2('cinquante'),mr2('soixante-quinze')], t75b=mr2('Soixante-quinze',2);
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAide-.08;

  /* la pâtisserie : mur rose, comptoir ; 4 sachets de 25 */
  const SX=[210,422,634,846], CPT=590;
  function patisserie(c){ c.fillStyle='#6b2f4a'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.07)'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,44,CPT);
    c.fillStyle='#f8f0e3'; c.fillRect(0,CPT,1056,720-CPT); c.fillStyle='#e9d8bf'; c.fillRect(0,CPT,1056,14); }
  function sachets(c,T){ const enCp=T>=cp;
    SX.forEach((x,k)=>{ const t=k?tQuatre0+k*.2:t25_0; if(T<t) return;
      sachetE_fm(c,x,CPT+6,200,{z:enCp?1:zoom(T,t,.4),lueur:enCp&&T>=tN1[k]&&T<tC1+.8?.8:0});
      if(enCp&&T>=tN1[k]){ const o={z:zoom(T,tN1[k],.5),coul:CRAIE.ok}; if(k===3) rond3(c,'100',x,CPT+64,56,o); else rondNombreE(c,['25','50','75'][k],x,CPT+64,52,o); } }); }

  /* les ardoises des doubles et des moitiés */
  function ligne(c,T,y,mot1,a,b,ts,taille=78){ bandeauE(c,528,y,760,112,entreE(T,ts[0]-.2,ts[0]+.1));
    formuleM(c,T,528,y,[mot1,'de',a,'=',b],[ts[0],ts[1],ts[2],ts[3],ts[3]],taille,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }

  /* question 1 : le double de 35 ; 3 barres et 5 cubes, deux fois */
  const S1=25, RY=[385,645];
  function question1(c,T){ const rep=T>=r1;
    RY.forEach((y,g)=>{ const t=tDoubleQ+g*.3;
      costumeE(c,40,y,S1,3,5,{ligne:5,zb:i=>rep?1:zoom(T,t+i*.08,.4),zu:i=>rep?1:zoom(T,t+.3+i*.06,.4),
        lb:()=>rep&&T>=t30&&T<tDb2?.8:0,lu:()=>rep&&T>=t5&&T<t60b?.8:0});
      if(!rep&&T>=t35Q) rondNombreE(c,'35',400,y-110,44,{z:zoom(T,t35Q+g*.2,.5)}); });
    if(rep){ if(T>=t60) rondNombreE(c,'60',400,250,46,{z:zoom(T,t60,.5),coul:CRAIE.r1});
      if(T>=t10) rondNombreE(c,'10',400,490,46,{z:zoom(T,t10,.5),coul:CRAIE.r0}); }
    bandeauE(c,260,80,520,104,rep?1:entreE(T,tDoubleQ-.2,tDoubleQ+.1));
    if(!rep) formuleM(c,T,250,80,['double','de','35','=','?'],[tDoubleQ,tDeQ,t35Q,t35Q+.4,t35Q+.4],56,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    else if(T<tDb1) formuleM(c,T,250,80,['double','de','35','=','?'],[r1,r1,r1,r1,r1],52,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    else if(T<tDb2) formuleM(c,T,250,80,['double','de','30','=','60'],[tDb1,tDe1r,t30,t60,t60],52,[CRAIE.jaune,CRAIE.jaune,CRAIE.r1,CRAIE.blanc,CRAIE.r1]);
    else if(T<t60b) formuleM(c,T,250,80,['double','de','5','=','10'],[tDb2,tDe2r,t5,t10,t10],52,[CRAIE.jaune,CRAIE.jaune,CRAIE.r0,CRAIE.blanc,CRAIE.r0]);
    else formuleM(c,T,250,80,['60','+','10','=','70'],[t60b,tPlus,t10b,t70,t70],64,[CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }

  /* pastille à 3 chiffres : le nombre tient dans le rond */
  function rond3(c,txt,x,y,r,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z);
    c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='rgba(33,37,41,.75)'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    ecrire(c,txt,0,r*.06,r*.9,coul); c.restore(); }
  /* question 2 : 3 sachets de 25 */
  function question2(c,T){ const rep=T>=r2;
    [[110,380],[340,380],[225,700]].forEach(([x,y],k)=>{ const t=tTroisQ+k*.2; if(T<t&&!rep) return;
      sachetE_fm(c,x,y,150,{z:rep?1:zoom(T,t,.4),lueur:rep&&T>=tN2[k]&&T<t75b+.8?.8:0});
      if(rep&&T>=tN2[k]) rondNombreE(c,['25','50','75'][k],x+(k===2?140:0),y+(k===2?-100:52),46,{z:zoom(T,tN2[k],.5),coul:CRAIE.ok}); });
    if(!rep){ if(T>=tTroisQ){ bandeauE(c,250,80,420,100,entreE(T,tTroisQ-.2,tTroisQ+.1)); ecrire(c,'3 sachets',250,80,66*zoom(T,tTroisQ,.4),CRAIE.blanc); }
      if(T>=tCombienQ2) ecrire(c,'?',400,600,110*zoom(T,tCombienQ2,.5),CRAIE.jaune); }
    else if(T>=t75b){ bandeauE(c,250,80,460,100,entreE(T,t75b-.2,t75b+.1)); ecrire(c,'75 biscuits',250,80,64*zoom(T,t75b,.4),CRAIE.ok); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[['1.','je compte','de 25 en 25',mA('Je'),mA('de')],['2.','je connais des doubles','par cœur',mA('Je',2),mA('par')],['3.','et les moitiés','qui vont avec',mA('Et'),mA('qui')]];
      L.forEach(([n,a,b,t,t2],k)=>{ if(T<t) return; const y=160+k*182; ecrire(c,n,84,y,66*zoom(T,t,.4),CRAIE.jaune); ecrire(c,a,128,y,64*zoom(T,t,.12),CRAIE.jaune,'left');
        if(T>=t2) ecrire(c,b,128,y+76,58*zoom(T,t2,.12),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }

    if(T<db){ patisserie(c); sachets(c,T);
      if(T<cp){
        if(T>=t25_0){ bandeauE(c,528,80,560,110,entreE(T,t25_0-.2,t25_0+.1)); ecrire(c,'25 biscuits',528,80,78*zoom(T,t25_0,.4),CRAIE.blanc); }
        if(T>=tQuatre0){ bandeauE(c,400,200,400,100,entreE(T,tQuatre0-.2,tQuatre0+.1)); ecrire(c,'4 sachets',400,200,68*zoom(T,tQuatre0,.4),CRAIE.jaune); }
        if(T>=tCombien0) ecrire(c,'?',700,200,120*zoom(T,tCombien0,.5),CRAIE.jaune);
      } else {
        bandeauE(c,528,80,560,110,entreE(T,tDe1-.2,tDe1+.1));
        formuleM(c,T,528,80,['de','25','en','25'],[tDe1,tV1,tEn1,tV1b],86,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
        if(T>=tQ1){ bandeauE(c,528,200,700,100,entreE(T,tQ1-.2,tQ1+.1));
          formuleM(c,T,528,200,['4','sachets',':','100','biscuits'],[tQ1,tS1,tC1,tC1,tB1],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc]); } }
      tab.maj(); return; }
    if(T<mo){ /* les doubles par cœur */
      if(T>=tDoubles){ ecrire(c,'des doubles par cœur',528,80,70*zoom(T,tDoubles,.4),CRAIE.jaune); }
      L2.forEach((ts,k)=>{ if(T>=ts[0]-.2) ligne(c,T,240+k*160,'double',['25','45','300'][k],['50','90','600'][k],ts); });
    } else { /* les moitiés */
      if(T>=tMoities) ecrire(c,'les moitiés',528,80,74*zoom(T,tMoities,.4),CRAIE.jaune);
      L3.forEach((ts,k)=>{ if(T>=ts[0]-.2) ligne(c,T,270+k*190,'moitié',['50','600'][k],['25','300'][k],ts); }); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1r-r1,
      phrase:[phraseE('Le double de 35 ?',[mq1('Le'),tDoubleQ,tDeQ,t35Q,t35Q])],pause:pause1,
      choix:[['60',tqa('A'),tqa('soixante')],['70',tqa('B'),tqa('soixante-dix')],['37',tqa('C'),tqa('trente-sept')]],
      tete:[[r1+.1,'Réponse '],[tB1r,'B !']],reponse:[phraseE('60 + 10 = 70',[t60b,tPlus,t10b,t70,t70])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[phraseE('3 sachets de 25 biscuits. Combien de biscuits ?',[tTroisQ,tSachetsQ,mq2('de'),t25Q,mq2('biscuits'),tCombienQ2,mq2('de',2),mq2('biscuits',2),mq2('biscuits',2)])],pause:pause2,
      choix:[['50',tqb('A'),tqb('cinquante')],['28',tqb('B'),tqb('vingt-huit')],['75',tqb('C'),tqb('soixante-quinze')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('25, 50, 75',tN2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-compter25')-.4,'25, 50,<br>75, 100 :<br>par cœur !');
  return { clips,FIN,titre:'Les sachets du pâtissier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cp,db,mo,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tC1&&T<db)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
