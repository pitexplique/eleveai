/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 18 : « Les moutons des deux prés » (micro cp_calcul_ajouter_deux_nombres), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-deux-nombres-paysage.json.
   Deux prés : 43 moutons (4 troupeaux de dix et 3) et 25 (2 troupeaux et 5). Barres de dix et cubes :
   40 + 20 = 60, 3 + 5 = 8, 60 + 8 = 68.
   Questions : 32 feuilles rouges + 46 jaunes → A (78) ; 51 timbres + 17 → B (68). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['deux-nombres']=function(outils){
  const DUR={'00-accroche':9.8,'01-separer':7.54,'02-unites':3.865,'03-reunir':4.565,'04-question':16.865,'04b-reponse':9.965,
    '05-question':17.23,'05b-reponse':9.5,'06-appris':7.14,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-separer':1,'02-unites':1,'03-reunir':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,se,un,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #titre{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), t43=m0('quarante-trois'), tSecond=m0('second'), t25=m0('vingt-cinq'), tCombien0=m0('Combien');
  const ms=(w,n=1)=>mot('01-separer',w,n), tSepare=ms('sépare'), tDizS=ms('dizaines'), tUniS=ms('unités'), tDizS2=ms('dizaines',2), t40=ms('quarante'), tPlusS=ms('plus'), t20=ms('vingt'), t60=ms('soixante');
  const mu=(w,n=1)=>mot('02-unites',w,n), tUniU=mu('unités'), tTrois=mu('trois'), tPlusU=mu('plus'), tCinq=mu('cinq'), tHuit=mu('huit');
  const mre=(w,n=1)=>mot('03-reunir',w,n), tReunis=mre('réunis'), t60r=mre('soixante'), tPlusR=mre('plus'), tHuitR=mre('huit'), t68=mre('soixante-huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ32=mq1('Trente-deux'), tQRouges=mq1('rouges'), tQ46=mq1('quarante-six'), tQJaunes=mq1('jaunes');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), t30r=mr1('Trente'), tPlus1=mr1('plus'), t40r=mr1('quarante'), t70=mr1('soixante-dix'), tDeux1=mr1('Deux'), tPlus1b=mr1('plus',2), tSix1=mr1('six'), tHuit1=mr1('huit'), t78=mr1('Soixante-dix-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ51=mq2('cinquante'), tQDonne=mq2('donne'), tQ17=mq2('dix-sept');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), t50r=mr2('Cinquante'), tPlus2=mr2('plus'), tDix2=mr2('dix'), t60b=mr2('soixante'), tUn2=mr2('Un'), tPlus2b=mr2('plus',2), tSept2=mr2('sept'), tHuit2=mr2('huit'), t68b=mr2('Soixante-huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDizA=mA('dizaines'), tUniA=mA('unités'), tReunisA=mA('réunis');
  const finTitre=tDans-.08;

  /* un mouton : (x, y) = le centre du corps ; s = l'échelle (≈ 46 px de large à s = 1) */
  function moutonE(c,x,y,s=1,z=1){ if(z<=0) return; s*=Math.min(1.15,z);
    c.fillStyle='#343a40'; for(const dx of [-12,-4,6,13]) c.fillRect(x+dx*s,y+8*s,4*s,14*s);
    c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=1.5;
    for(const [dx,dy,r] of [[-12,0,11],[0,-5,12],[12,0,11],[-5,6,10],[7,6,10],[0,2,12]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x+22*s,y-4*s,8*s,10*s,.3,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(x+24*s,y-7*s,2.2*s,0,7); c.fill(); }
  /* un troupeau de dix (2 rangées de 5) dans un petit enclos de corde : (x0, y0) = le coin haut gauche */
  const TW=256, TH=140;
  function troupeauE(c,x0,y0,{z=1,lueur=0}={}){ if(z<=0) return;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x0-10,y0-10,TW+20,TH+20,22); c.fill(); }
    c.strokeStyle='#e9c46a'; c.lineWidth=4; c.setLineDash([12,7]); c.beginPath(); c.roundRect(x0,y0,TW,TH,18); c.stroke(); c.setLineDash([]);
    for(let k=0;k<10;k++) moutonE(c,x0+26+(k%5)*49,y0+42+Math.floor(k/5)*60,1.08,z); }
  function prairie(c){ c.fillStyle='#2b8a3e'; c.fillRect(0,170,1056,550); c.fillStyle='#37b24d'; for(let k=0;k<40;k++){ const x=(k*137)%1056, y=200+(k*71)%500; c.fillRect(x,y,4,12); c.fillRect(x+6,y+3,4,9); }
    /* la barrière au milieu */
    c.fillStyle='#8a5a2b'; for(let y=170;y<720;y+=110) c.fillRect(518,y,20,70); c.fillRect(522,170,12,550);
    c.fillStyle='#a0703a'; c.fillRect(510,250,36,14); c.fillRect(510,450,36,14); c.fillRect(510,650,36,14); }
  /* pré 1 : 4 troupeaux (2 × 2) et 3 moutons ; pré 2 : 2 troupeaux et 5 moutons */
  const T1=[[4,190],[258,190],[4,350],[258,350]], L1=[[80,580],[180,580],[280,580]];
  const T2=[[545,190],[797,190]], L2=[[600,440],[690,440],[780,440],[870,440],[960,440]];
  function grande(c,T){ prairie(c);
    T1.forEach(([x,y],i)=>troupeauE(c,x,y,{z:zoom(T,t43+i*.12,.4)}));
    L1.forEach(([x,y],i)=>moutonE(c,x,y,1.55,zoom(T,t43+.5+i*.1,.4)));
    if(T>=tSecond){ T2.forEach(([x,y],i)=>troupeauE(c,x,y,{z:zoom(T,tSecond+.2+i*.12,.4)}));
      L2.forEach(([x,y],i)=>moutonE(c,x,y,1.55,zoom(T,t25+i*.1,.4))); }
    if(T>=t43) rondNombreE(c,'43',260,95,52,{z:zoom(T,t43,.5)});
    if(T>=t25) rondNombreE(c,'25',790,95,52,{z:zoom(T,t25,.5)});
    if(T>=tCombien0) ecrire(c,'?',528,95,110*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
  }

  /* 01 → 03 : les barres de dix et les cubes (43 à gauche, 25 à droite) ; les dizaines, puis les unités, puis je réunis */
  function separer(c,T){ const s=38, yB=705;
    const lb=T>=tDizS2&&T<un?.8:(T>=tDizS&&T<tUniS?.8:0), lu=(T>=tUniS&&T<tDizS2)||(T>=tUniU&&T<re)?.8:0;
    costumeE(c,40,yB,s,4,3,{zb:i=>zoom(T,se+.1+i*.08,.4),zu:i=>zoom(T,se+.5+i*.08,.4),lb:()=>lb,lu:()=>lu});
    ecrire(c,'+',500,560,90,CRAIE.jaune);
    costumeE(c,600,yB,s,2,5,{zb:i=>zoom(T,se+.3+i*.08,.4),zu:i=>zoom(T,se+.7+i*.08,.4),lb:()=>lb,lu:()=>lu});
    if(T>=t40){ bandeauE(c,528,60,600,96,entreE(T,t40-.2,t40+.1)); formuleE(c,T,528,60,['40','+','20','=','60'],[t40,tPlusS,t20,t60,t60],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
    if(T>=tTrois){ bandeauE(c,528,165,520,96,entreE(T,tTrois-.2,tTrois+.1)); formuleE(c,T,528,165,['3','+','5','=','8'],[tTrois,tPlusU,tCinq,tHuit,tHuit],80,[CRAIE.r1,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok]); }
    if(T>=t60r){ bandeauE(c,528,270,600,96,entreE(T,t60r-.2,t60r+.1)); formuleE(c,T,528,270,['60','+','8','=','68'],[t60r,tPlusR,tHuitR,t68,t68],80); }
    if(T<tDizS) ecrire(c,'43',230,110,90*zoom(T,se+.1,.4),CRAIE.blanc), ecrire(c,'25',790,110,90*zoom(T,se+.3,.4),CRAIE.blanc);
  }

  /* une feuille d'automne : (x, y) le centre ; L la longueur */
  function feuilleE(c,x,y,L,coul,a=-.5){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2;
    c.beginPath(); c.moveTo(-L/2,0); c.quadraticCurveTo(0,-L*.42,L/2,0); c.quadraticCurveTo(0,L*.42,-L/2,0); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-L/2,0); c.lineTo(L/2,0); c.stroke(); c.restore(); }
  /* les formules de la réponse : trois lignes sous les dessins, à gauche */
  function troisLignes(c,T,L){ L.forEach(([toks,ts,cols],k)=>{ if(T<ts[0]) return; const y=480+k*85;
    bandeauE(c,240,y,450,78,entreE(T,ts[0]-.2,ts[0]+.1)); formuleE(c,T,240,y,toks,ts,58,cols); }); }
  const COLD=[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok], COLU=[CRAIE.r1,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.ok];

  /* question 1 : 32 feuilles rouges et 46 jaunes, en barres et cubes, côte à côte */
  function question1(c,T){ const rep=T>=r1, s=25, yB=410;
    if(!rep) ecrire(c,'32 + 46 = ?',240,50,60*zoom(T,tQ32,.4),CRAIE.blanc);
    const lb=rep&&T>=t30r&&T<tDeux1?.8:0, lu=rep&&T>=tDeux1&&T<t78?.8:0;
    feuilleE(c,40,118,54,'#e03131'); if(T>=tQ32||rep) rondNombreE(c,'32',110,118,34,{z:rep?1:zoom(T,tQ32,.5),coul:CRAIE.blanc});
    costumeE(c,16,yB,s,3,2,{zb:i=>rep?1:zoom(T,tQ32+i*.08,.4),zu:i=>rep?1:zoom(T,tQ32+.3+i*.08,.4),lb:()=>lb,lu:()=>lu});
    if(T>=tQ46||rep){ feuilleE(c,250,118,54,'#fcc419'); rondNombreE(c,'46',320,118,34,{z:rep?1:zoom(T,tQ46,.5),coul:CRAIE.blanc});
      ecrire(c,'+',214,300,64,CRAIE.jaune);
      costumeE(c,238,yB,s,4,6,{zb:i=>rep?1:zoom(T,tQ46+i*.08,.4),zu:i=>rep?1:zoom(T,tQ46+.35+i*.06,.4),ligne:3,lb:()=>lb,lu:()=>lu}); }
    if(rep) troisLignes(c,T,[[['30','+','40','=','70'],[t30r,tPlus1,t40r,t70,t70],COLD],[['2','+','6','=','8'],[tDeux1,tPlus1b,tSix1,tHuit1,tHuit1],COLU],
      [['70','+','8','=','78'],[t78,t78,t78,t78,t78],null]]);
  }

  /* question 2 : l'album, 51 timbres (5 rangées de dix et 1), puis 17 qu'on me donne (1 rangée et 7) */
  function timbreE(c,x,y,coul,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z), w=32*k, h=36*k;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.fillRect(x-w/2-5,y-h/2-5,w+10,h+10); }
    c.fillStyle='#fff'; c.fillRect(x-w/2,y-h/2,w,h); c.fillStyle=coul; c.fillRect(x-w/2+5,y-h/2+5,w-10,h-10);
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x,y,w*.18,0,7); c.fill(); }
  const COUL_T=['#1c7ed6','#e8590c','#2f9e44','#be4bdb','#e03131'];
  function question2(c,T){ const rep=T>=r2, X=36, P=40, Y0=rep?80:120, PY=rep?41:50;
    if(!rep) ecrire(c,'51 + 17 = ?',240,50,60*zoom(T,tQ51,.4),CRAIE.blanc);
    if(T>=tQ51||rep){ c.fillStyle='#f1e3c6'; c.beginPath(); c.roundRect(X-26,Y0-30,P*10+30,PY*6+10,12); c.fill(); }
    const lb=rep&&T>=t50r&&T<tUn2?.8:0, lu=rep&&T>=tUn2&&T<t68b?.8:0;
    for(let n=0;n<51;n++){ const row=Math.floor(n/10), col=n%10; timbreE(c,X+col*P,Y0+row*PY,COUL_T[row%5],rep?1:zoom(T,tQ51+row*.12,.4),row<5?lb:lu); }
    if(T>=tQ51||rep) rondNombreE(c,'51',X+P*10+20,Y0+PY*2,34,{z:rep?1:zoom(T,tQ51,.5),coul:CRAIE.blanc});
    if(T>=tQDonne||rep){ const Y1=Y0+PY*6+(rep?6:14);
      for(let n=0;n<17;n++){ const row=Math.floor(n/10), col=n%10; timbreE(c,X+col*P,Y1+row*PY,'#f08c00',rep?1:zoom(T,tQ17+n*.05,.4),row<1?lb:lu); }
      if(T>=tQ17||rep) rondNombreE(c,'17',X+P*10+20,Y1+PY*.5,34,{z:rep?1:zoom(T,tQ17,.5),coul:CRAIE.ok}); }
    if(rep) troisLignes(c,T,[[['50','+','10','=','60'],[t50r,tPlus2,tDix2,t60b,t60b],COLD],[['1','+','7','=','8'],[tUn2,tPlus2b,tSept2,tHuit2,tHuit2],COLU],
      [['60','+','8','=','68'],[t68b,t68b,t68b,t68b,t68b],null]]);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      barreDixE(c,150,330,26,zoom(T,tDizA,.4)); barreDixE(c,190,330,26,zoom(T,tDizA+.1,.4));
      if(T>=tDizA) ecrire(c,'dizaines avec dizaines',600,210,72*zoom(T,tDizA,.4),CRAIE.jaune);
      cubeUniteE(c,150,470,40,zoom(T,tUniA,.4)); cubeUniteE(c,200,470,40,zoom(T,tUniA+.1,.4));
      if(T>=tUniA) ecrire(c,'unités avec unités',600,440,72*zoom(T,tUniA,.4),CRAIE.r1);
      if(T>=tReunisA){ barreDixE(c,140,690,16,1); cubeUniteE(c,180,690,30,1); } if(T>=tReunisA) ecrire(c,'je réunis',600,640,72*zoom(T,tReunisA,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=se) separer(c,T); else grande(c,T);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('32 + 46 = ?',[tQ32,tQRouges,tQ46,tQJaunes,tQJaunes])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['78',tqa('A'),tqa('soixante-dix-huit')],['98',tqa('B'),tqa('quatre-vingt-dix-huit')],['68',tqa('C'),tqa('soixante-huit')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('32 + 46 = 78',[t30r,tPlus1,t40r,t78,t78])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[phraseE('51 + 17 = ?',[tQ51,tQDonne,tQ17,tQ17,tQ17])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['58',tqb('A'),tqb('cinquante-huit')],['68',tqb('B'),tqb('soixante-huit')],['67',tqb('C'),tqb('soixante-sept')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('51 + 17 = 68',[t50r,tPlus2,tDix2,t68b,t68b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-reunir')-.3,'43 + 25<br>= 68');
  return { clips,FIN,titre:'Les moutons des deux prés',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,se,un,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t68&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
