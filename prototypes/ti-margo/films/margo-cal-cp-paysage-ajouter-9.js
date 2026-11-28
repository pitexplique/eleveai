/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 17 : « Les marrons de l'automne » (micro cp_calcul_ajouter_9), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-ajouter-9-paysage.json.
   15 marrons (un plateau de dix et 5), j'en trouve 9 : + 9 = + 10 − 1 ; 15 + 10 = 25, 25 − 1 = 24.
   Questions : 32 + 9 → C (41) ; 26 + 9, d'abord… → A (26 + 10). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['ajouter-9']=function(outils){
  const DUR={'00-accroche':8,'01-astuce':7.165,'02-plus10':2.87,'03-moins1':6.235,'04-question':12.42,'04b-reponse':7.37,
    '05-question':15.545,'05b-reponse':7.72,'06-appris':4.395,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-astuce':1,'02-plus10':1,'03-moins1':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,as,p10,m1,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:54px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai=m0("J'ai"), t15=m0('quinze'), tNeuf0=m0('neuf'), tCombien0=m0('Combien');
  const ma=(w,n=1)=>mot('01-astuce',w,n), tAjouter=ma('Ajouter'), tLong=ma('long'), tAstuce=ma('astuce'), tDixA=ma('dix'), tRetireA=ma('retire'), tUnA=ma('un');
  const mp=(w,n=1)=>mot('02-plus10',w,n), t15p=mp('Quinze'), tPlusP=mp('plus'), tDixP=mp('dix'), t25p=mp('vingt-cinq');
  const mm=(w,n=1)=>mot('03-moins1',w,n), tRetireM=mm('retire'), tUnM=mm('un'), t24m=mm('vingt-quatre'), t15m=mm('Quinze'), tPlusM=mm('plus'), tNeufM=mm('neuf'), t24m2=mm('vingt-quatre',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ32=mq1('Trente-deux'), tQPlus1=mq1('plus'), tQNeuf1=mq1('neuf');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), t32r=mr1('Trente-deux'), tPlus1=mr1('plus'), tDix1=mr1('dix'), t42=mr1('quarante-deux'), tMoins1=mr1('Moins'), tUn1=mr1('un'), t41=mr1('quarante');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ26=mq2('vingt-six'), tQPlus2=mq2('plus'), tQNeuf2=mq2('neuf');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), t26r=mr2('Vingt-six'), tPlus2=mr2('plus'), tDix2=mr2('dix'), t36=mr2('trente-six'), tMoins2=mr2('moins'), tUn2=mr2('un'), t35=mr2('trente-cinq');
  const mA=w=>mot('06-appris',w), tNeufA=mA('neuf'), tDixAp=mA('dix'), tUnAp=mA('un');
  const finTitre=tJai-.08;

  /* un marron : (x, y) = le centre ; r = le rayon */
  function marronE(c,x,y,r,{z=1,lueur=0,a=0}={}){ if(z<=0) return; r*=Math.min(1.2,z); if(lueur>0) lueurCP(c,x,y,r*1.6,lueur);
    c.save(); c.translate(x,y); c.rotate(a);
    c.fillStyle='#7f3b08'; c.strokeStyle='#4a2004'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-r); c.quadraticCurveTo(r*1.1,-r*.6,r,r*.35); c.quadraticCurveTo(r*.6,r,0,r); c.quadraticCurveTo(-r*.6,r,-r,r*.35); c.quadraticCurveTo(-r*1.1,-r*.6,0,-r); c.fill(); c.stroke();
    c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(0,r*.62,r*.62,r*.3,0,0,7); c.fill();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-r*.35,-r*.3,r*.18,r*.3,.4,0,7); c.fill(); c.restore(); }
  /* un plateau de 10 marrons : (x0, y) = le bord gauche, le milieu ; pas entre deux marrons */
  function plateauE(c,x0,y,pas,{z=1,lueur=0}={}){ if(z<=0) return;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x0-18,y-pas*.75,pas*10+36,pas*1.5,20); c.fill(); }
    c.fillStyle='#c29a6b'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-8,y-pas*.6,pas*10+16,pas*1.2,14); c.fill(); c.stroke();
    for(let i=0;i<10;i++) marronE(c,x0+pas*(i+.5),y,pas*.4,{z}); }
  function feuillesE(c,T){ const C=['#e8590c','#f08c00','#c92a2a','#fab005'];
    for(let k=0;k<14;k++){ const x=(k*97+T*30*(k%3+1))%1100-20, y=((k*53)+T*40*(1+k%2))%600; c.save(); c.translate(x,y); c.rotate(T*(k%2?1:-1)+k);
      c.fillStyle=C[k%4]; c.beginPath(); c.ellipse(0,0,16,8,0,0,7); c.fill(); c.restore(); } }

  /* la grande scène : 1 plateau + 5 marrons ; les 9 trouvés à droite ; un 2e plateau arrive ; un marron roule */
  const PAS=80, X0=90, YP=[290,410], YL=560;
  function grande(c,T){
    c.fillStyle='#5c3d1e'; c.fillRect(0,640,1056,80); if(T<as) feuillesE(c,T);
    if(T>=t15) plateauE(c,X0,YP[0],PAS,{z:T>=as?1:zoom(T,t15,.4),lueur:T>=t15p&&T<tPlusP?.7:0});
    for(let i=0;i<5;i++){ if(T<t15+.3+i*.08) continue; let x=X0+PAS*(i+.5), y=YL, a=0, al=1;
      if(i===4&&T>=tUnM){ const u=entreE(T,tUnM,tUnM+1.2); x+=u*560; a=u*12; al=1-Math.max(0,u-.7)/.3; }
      if(al>0){ c.globalAlpha=al; marronE(c,x,y,PAS*.42,{z:T>=as?1:zoom(T,t15+.3+i*.08,.4),a,lueur:T>=t24m&&T<t15m&&i<4?.7:0}); c.globalAlpha=1; } }
    if(T<as&&T>=tNeuf0) for(let i=0;i<9;i++) marronE(c,810+(i%3)*72,470+Math.floor(i/3)*70,30,{z:zoom(T,tNeuf0+i*.06,.4)});
    if(T>=tDixP){ const u=entreE(T,tDixP-.4,tDixP+.3); plateauE(c,X0+(1-douxE(u))*800,YP[1],PAS,{lueur:T<t25p+.6?.8:0}); }
    if(T<as){
      if(T>=t15) rondNombreE(c,'15',X0+PAS*10+70,YP[0],46,{z:zoom(T,t15,.5)});
      if(T>=tNeuf0) rondNombreE(c,'9',882,380,42,{z:zoom(T,tNeuf0,.5),coul:CRAIE.ok});
      if(T>=tCombien0) ecrire(c,'?',640,520,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else if(T<p10){
      if(T>=tLong) ecrire(c,'+ 9',300,110,96*zoom(T,tLong,.4),CRAIE.jaune);
      if(T>=tDixA) ecrire(c,'= + 10',600,110,96*zoom(T,tDixA,.4),CRAIE.ok);
      if(T>=tUnA) ecrire(c,'− 1',880,110,96*zoom(T,tUnA,.4),CRAIE.faux); }
    else if(T<m1) formuleE(c,T,528,110,['15','+','10','=','25'],[t15p,tPlusP,tDixP,t25p,t25p],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
    else { formuleE(c,T,528,80,['25','−','1','=','24'],[m1,tRetireM,tUnM,t24m,t24m],80,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
      if(T>=t15m){ bandeauE(c,528,185,560,100,entreE(T,t15m-.2,t15m+.1)); formuleE(c,T,528,185,['15','+','9','=','24'],[t15m,tPlusM,tNeufM,t24m2,t24m2],84); } }
  }

  /* les questions : barres de dix et cubes à gauche, les 9 cubes à côté ; la réponse : une barre arrive, un cube s'en va */
  function qBarres(c,T,{b,u,rep,t0,t9,tD,tU,f1,f2,titre}){
    if(!rep) ecrire(c,titre,250,70,66*zoom(T,t0,.4),CRAIE.blanc);
    const arr=rep?entreE(T,tD,tD+.6):0, part=rep?entreE(T,tU,tU+.7):0;
    const L=costumeE(c,40,500,40,b+1,u,{zb:i=>i<b?(rep?1:zoom(T,t0+i*.08,.4)):(rep&&arr>=1?1:0),zu:i=>i===u-1&&rep&&T>=tU?0:(rep?1:zoom(T,t0+.3+i*.06,.4)),ligne:3,
      lb:i=>i===b&&rep&&T<f2[1][0]?.8:0});
    if(rep&&arr>0&&arr<1) barreDixE(c,L.xb[b]+(1-douxE(arr))*500,500,40,1,.8);
    if(rep&&part>0&&part<1){ const p=sautE([L.xu[u-1],500],[470,120],part,-100); cubeUniteE(c,p[0],p[1],40,1-part); }
    /* les 9 cubes : en question seulement */
    if(!rep&&T>=t9){ ecrire(c,'+',345,330,80,CRAIE.jaune); for(let i=0;i<9;i++) cubeUniteE(c,375+(i%3)*44,500-Math.floor(i/3)*46,38,zoom(T,t9+i*.05,.4)); }
    if(rep){ bandeauE(c,250,590,470,84,entreE(T,f1[1][0]-.2,f1[1][0]+.1)); formuleE(c,T,250,590,f1[0],f1[1],58,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(T>=f2[1][0]){ bandeauE(c,250,680,470,84,1); formuleE(c,T,250,680,f2[0],f2[1],58,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ if(T>=tNeufA) ecrire(c,'+ 9',240,250,130*zoom(T,tNeufA,.4),CRAIE.jaune);
      if(T>=tDixAp) ecrire(c,'= + 10',650,250,130*zoom(T,tDixAp,.4),CRAIE.ok);
      if(T>=tUnAp) ecrire(c,'− 1',880,250,130*zoom(T,tUnAp,.4),CRAIE.faux);
      if(T>=ap+.3) formuleE(c,T,528,480,['15','+','9','=','24'],[ap+.3,ap+.3,ap+.3,ap+.3,ap+.3],90);
      tab.maj(); return; }
    if(T>=q2){ qBarres(c,T,{b:2,u:6,rep:T>=r2,t0:tQ26,t9:tQNeuf2,tD:tDix2,tU:tUn2,titre:'26 + 9',
      f1:[['26','+','10','=','36'],[t26r,tPlus2,tDix2,t36,t36]],f2:[['36','−','1','=','35'],[tMoins2,tMoins2,tUn2,t35,t35]]}); tab.maj(); return; }
    if(T>=q1){ qBarres(c,T,{b:3,u:2,rep:T>=r1,t0:tQ32,t9:tQNeuf1,tD:tDix1,tU:tUn1,titre:'32 + 9 = ?',
      f1:[['32','+','10','=','42'],[t32r,tPlus1,tDix1,t42,t42]],f2:[['42','−','1','=','41'],[tMoins1,tMoins1,tUn1,t41,t41]]}); tab.maj(); return; }
    grande(c,T); tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('32 + 9 = ?',[tQ32,tQPlus1,tQNeuf1,tQNeuf1,tQNeuf1])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['42',tqa('A'),tqa('quarante-deux')],['31',tqa('B'),tqa('un')],['41',tqa('C'),tqa('un',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('32 + 9 = 41',[t32r,tPlus1,tDix1,t41,t41])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE("26 + 9 : d'abord…",[tQ26,tQPlus2,tQNeuf2,mq2("d'abord")])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['26 + 10',tqb('A'),tqb('dix')],['26 − 9',tqb('B'),tqb('neuf',2)],['26 + 1',tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('26 + 10 = 36',[t26r,tPlus2,tDix2,t36,t36]),phraseE('36 − 1 = 35',[tMoins2,tMoins2,tUn2,t35,t35])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-astuce')-.3,'+ 9<br>= + 10 − 1');
  return { clips,FIN,titre:"Les marrons de l'automne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,as,p10,m1,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t24m2&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
