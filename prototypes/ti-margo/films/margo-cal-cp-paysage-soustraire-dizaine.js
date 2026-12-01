/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 19 : « Les paquets de crayons » (micro cp_calcul_soustraire_dizaine), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-soustraire-dizaine-paysage.json.
   3 paquets de dix crayons (30) ; j'en prête 4 : j'ouvre un paquet, 10 − 4 = 6 (4 et 6, amis de dix) ;
   2 paquets et 6 crayons : 30 − 4 = 26.
   Questions : 50 biscuits en boîtes de dix, j'en mange 3 → C (47) ; 70 − 8 (7 barres de dix) → B (62). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['soustraire-dizaine']=function(outils){
  const DUR={'00-accroche':9.24,'01-ouvrir':5.59,'02-ami':5.415,'03-calcul':5.975,'04-question':17.325,'04b-reponse':8.495,
    '05-question':13.105,'05b-reponse':7.775,'06-appris':7.425,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ouvrir':1,'02-ami':1,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ou,am,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #titre{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai=m0("J'ai"), tTrois0=m0('trois'), t30=m0('trente'), tPrete=m0('prête'), tQuatre0=m0('quatre'), tCombien0=m0('Combien');
  const mo=(w,n=1)=>mot('01-ouvrir',w,n), tOuvre=mo("J'ouvre"), tDixO=mo('Dix'), tRetire=mo('retire'), tQuatreO=mo('quatre');
  const mm=(w,n=1)=>mot('02-ami',w,n), tDixM=mm('Dix'), tMoinsM=mm('moins'), tQuatreM=mm('quatre'), tSixM=mm('six'), tQuatreM2=mm('Quatre',2), tEtM=mm('et'), tSixM2=mm('six',2), tAmisM=mm('amis'), tDixM2=mm('dix',2);
  const mca=(w,n=1)=>mot('03-calcul',w,n), tDeuxC=mca('deux'), tSixC=mca('six'), t30c=mca('Trente'), tMoinsC=mca('moins'), tQuatreC=mca('quatre'), t26=mca('vingt-six');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ50=mq1('Cinquante'), tQBoites=mq1('boîtes'), tQMange=mq1('mange'), tQTrois=mq1('trois');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tOuvre1=mr1("J'ouvre"), tDix1=mr1('dix'), tMoins1=mr1('moins'), tTrois1=mr1('trois'), tSept1=mr1('sept'), tQuatre1=mr1('Quatre'), tSept1b=mr1('sept',2), t47=mr1('Quarante-sept');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ70=mq2('Soixante-dix'), tQMoins2=mq2('moins'), tQHuit2=mq2('huit');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDix2=mr2('Dix'), tMoins2=mr2('moins'), tHuit2=mr2('huit'), tDeux2=mr2('deux'), tSix2=mr2('Six'), tDeux2b=mr2('deux',2), t62=mr2('Soixante-deux');
  const mA=(w,n=1)=>mot('06-appris',w,n), tRetirerA=mA('retirer'), tOuvreA=mA("j'ouvre"), tAmisA=mA('amis');
  const finTitre=tJai-.08;

  /* un paquet de dix crayons, en grand : k = l'échelle */
  function paquetG(c,x,yBas,k,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(k,k); paquetCrayonsE(c,0,0,170,z,lueur); c.restore(); }
  /* les dix crayons du paquet ouvert, côte à côte : (x0) = le premier ; i ≥ 6 = les 4 prêtés */
  const KP=1.5, YP=650, XP=[150,340], XO=560, HC=250;
  function ouverts(c,T,{lueur6=0}={}){ if(lueur6>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur6})`; c.beginPath(); c.roundRect(XO-30,YP-HC-20,6*48+12,HC+34,18); c.fill(); }
    for(let i=0;i<10;i++){ const x=XO+i*48;
      let u=i>=6?entreE(T,tQuatreO+(i-6)*.15,tQuatreO+(i-6)*.15+.9):0; if(u>=1) continue;
      const p=u>0?sautE([x,YP],[x+180,YP-360],u,-60):[x,YP]; c.globalAlpha=1-u;
      crayonE(c,p[0],p[1],HC,COUL_CRAYON[i],22,zoom(T,tOuvre+.15+i*.04,.4)); c.globalAlpha=1; } }
  function grande(c,T){
    const ouvert=T>=tOuvre, LP=T>=tDeuxC&&T<tSixC?.8:0;
    XP.forEach((x,i)=>paquetG(c,x,YP,KP,{z:zoom(T,tTrois0+i*.12,.4),lueur:LP}));
    if(!ouvert) paquetG(c,XO+215,YP,KP,{z:zoom(T,tTrois0+.24,.4)});
    else ouverts(c,T,{lueur6:(T>=tSixM&&T<tQuatreM2)||(T>=tSixC&&T<t30c)?.8:0});
    if(T<ou){
      if(T>=t30) rondNombreE(c,'30',340,110,52,{z:zoom(T,t30,.5)});
      if(T>=tQuatre0) ecrire(c,'− 4',760,110,110*zoom(T,tQuatre0,.4),CRAIE.faux);
      if(T>=tCombien0) ecrire(c,'?',960,110,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune); }
    else if(T<am){
      if(T>=tDixO) rondNombreE(c,'10',XO+215,110,50,{z:zoom(T,tDixO,.5)});
      if(T>=tQuatreO) ecrire(c,'− 4',XO+410,110,100*zoom(T,tQuatreO,.4),CRAIE.faux); }
    else if(T<ca){
      formuleE(c,T,528,75,['10','−','4','=','6'],[tDixM,tMoinsM,tQuatreM,tSixM,tSixM],96,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
      if(T>=tQuatreM2){ bandeauE(c,528,190,560,100,entreE(T,tQuatreM2-.2,tQuatreM2+.1));
        formuleE(c,T,528,190,['4','+','6','=','10'],[tQuatreM2,tEtM,tSixM2,tAmisM,tDixM2],84,[CRAIE.faux,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); } }
    else { if(T>=tDeuxC) rondNombreE(c,'2',245,190,46,{z:zoom(T,tDeuxC,.5)});
      if(T>=tSixC) rondNombreE(c,'6',XO+120,190,46,{z:zoom(T,tSixC,.5),coul:CRAIE.ok});
      if(T>=t30c) formuleE(c,T,528,75,['30','−','4','=','26'],[t30c,tMoinsC,tQuatreC,t26,t26],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  /* les formules de la réponse : sous les dessins, à gauche */
  function lignes(c,T,L,y0){ L.forEach(([toks,ts,cols],k)=>{ if(T<ts[0]) return; const y=y0+k*90;
    bandeauE(c,240,y,450,80,entreE(T,ts[0]-.2,ts[0]+.1)); formuleE(c,T,240,y,toks,ts,60,cols); }); }

  /* question 1 : 5 boîtes de dix biscuits ; j'en mange 3 ; la réponse ouvre une boîte */
  function boiteBisc(c,x,yBas,{z=1,lueur=0,a=1}={}){ if(z<=0||a<=0) return; const w=84*Math.min(1.15,z), h=170*Math.min(1.15,z); c.globalAlpha=a;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-8,yBas-h-8,w+16,h+16,14); c.fill(); }
    c.fillStyle='#e8590c'; c.strokeStyle='#a33c06'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,10); c.fill(); c.stroke();
    c.fillStyle='#ffe8cc'; c.beginPath(); c.roundRect(x-w/2+8,yBas-h+10,w-16,h*.34,8); c.fill();
    biscuitE(c,x,yBas-h*.33,w*.3); ecrire(c,'10',x,yBas-h+10+h*.17,40,'#a33c06'); c.globalAlpha=1; }
  function question1(c,T){ const rep=T>=r1, yB=300, XB=k=>58+k*92;
    if(!rep) ecrire(c,'50 − 3 = ?',240,52,62*zoom(T,tQ50,.4),CRAIE.blanc);
    const ouv=rep?entreE(T,tOuvre1,tOuvre1+.6):0;
    for(let k=0;k<5;k++) boiteBisc(c,XB(k),yB,{z:rep?1:zoom(T,tQBoites+k*.1,.4),lueur:rep&&k<4&&T>=tQuatre1&&T<t47?.8:0,a:k===4?1-ouv:1});
    if(!rep){ if(T>=tQMange){ ecrire(c,'− 3',100,420,80*zoom(T,tQMange,.4),CRAIE.faux);
        for(let i=0;i<3;i++) biscuitE(c,220+i*90,420,36,{z:zoom(T,tQTrois+i*.12,.4)}); } }
    else { /* la boîte ouverte : 10 biscuits, 3 s'en vont */
      for(let i=0;i<10;i++){ const x=60+(i%5)*88, y=360+Math.floor(i/5)*80, u=i>=7?entreE(T,tTrois1+(i-7)*.15,tTrois1+(i-7)*.15+.7):0; if(u>=1) continue;
        c.globalAlpha=1-u; biscuitE(c,x,y-u*80,32,{z:ouv,lueur:i<7&&T>=tSept1&&T<t47?.7:0}); c.globalAlpha=1; }
      lignes(c,T,[[['10','−','3','=','7'],[tDix1,tMoins1,tTrois1,tSept1,tSept1],[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]],
        [['50','−','3','=','47'],[t47,t47,t47,t47,t47],[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]]],545); }
  }

  /* question 2 : 7 barres de dix ; la réponse casse une barre en 10 cubes, 8 s'en vont */
  function question2(c,T){ const rep=T>=r2, s=36, yB=525;
    if(!rep) ecrire(c,'70 − 8 = ?',240,52,62*zoom(T,tQ70,.4),CRAIE.blanc);
    const casse=rep?entreE(T,tDix2-.3,tDix2+.2):0;
    const L=costumeE(c,22,yB,s,7,0,{zb:i=>i<6?(rep?1:zoom(T,tQ70+i*.08,.4)):(rep?1-casse:zoom(T,tQ70+i*.08,.4)),lb:i=>rep&&i<6&&T>=tSix2&&T<t62?.8:0});
    if(!rep&&T>=tQMoins2) ecrire(c,'− 8',420,600,72*zoom(T,tQMoins2,.4),CRAIE.faux);
    if(rep&&casse>0){ const x=L.xb[6];
      for(let i=0;i<10;i++){ const u=i>=2?entreE(T,tHuit2+(i-2)*.08,tHuit2+(i-2)*.08+.8):0; if(u>=1) continue;
        const p=sautE([x,yB-i*s*1.12],[x+120,yB-i*s*1.12-200],u,-40); cubeUniteE(c,p[0],p[1],s,casse*(1-u),i<2&&T>=tDeux2b&&T<t62?.8:0); } }
    if(rep) lignes(c,T,[[['10','−','8','=','2'],[tDix2,tMoins2,tHuit2,tDeux2,tDeux2],[CRAIE.jaune,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]],
      [['70','−','8','=','62'],[t62,t62,t62,t62,t62],[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]]],588);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tRetirerA) formuleE(c,T,600,210,['30','−','4','=','26'],[tRetirerA,tRetirerA,tRetirerA,tRetirerA,tRetirerA],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
      if(T>=tOuvreA){ paquetG(c,170,560,1.1,{z:zoom(T,tOuvreA,.4)}); ecrire(c,"j'ouvre un paquet de dix",680,420,58*zoom(T,tOuvreA,.4),CRAIE.jaune); }
      if(T>=tAmisA) formuleE(c,T,640,580,['4','+','6','=','10'],[tAmisA,tAmisA,tAmisA,tAmisA,tAmisA],76,[CRAIE.faux,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    grande(c,T); tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('50 − 3 = ?',[tQ50,tQMange,tQTrois,tQTrois,tQTrois])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['53',tqa('A'),tqa('cinquante-trois')],['20',tqa('B'),tqa('vingt')],['47',tqa('C'),tqa('quarante-sept')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('50 − 3 = 47',[tDix1,tMoins1,tTrois1,t47,t47])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[phraseE('70 − 8 = ?',[tQ70,tQMoins2,tQHuit2,tQHuit2,tQHuit2])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['68',tqb('A'),tqb('soixante-huit')],['62',tqb('B'),tqb('soixante-deux')],['72',tqb('C'),tqb('soixante-douze')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('70 − 8 = 62',[tDix2,tMoins2,tHuit2,t62,t62])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-calcul')-.3,'30 − 4<br>= 26');
  return { clips,FIN,titre:'Les paquets de crayons',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ou,am,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t26&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
