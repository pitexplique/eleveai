/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 06 : « Les cartes du jeu » (micro ce1_calcul_tables_addition), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-tables-add-paysage.json.
   Une carte 8 et une carte 7 : je fais dix (8 + 2 = 10, il reste 5 : 10 + 5 = 15) ; 8 + 7 = 15, donc 15 − 7 = 8 et 15 − 8 = 7 ; 8 + ? = 15 → 7.
   Questions : 9 + 6 → B (15) ; 16 − 9 → A (7). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['tables-add']=function(outils){
  const DUR={'00-accroche':7.435,'01-dix':9.04,'02-deux-sens':10.06,'03-trou':7.88,'04-question':11.645,'04b-reponse':7.895,
    '05-question':10.45,'05b-reponse':8.61,'06-appris':7.215,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dix':1,'02-deux-sens':1,'03-trou':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,di,ds,tr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJoue=m0('joue'), t8=m0('huit'), t7=m0('sept'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-dix',w,n), t1Astuce=m1('astuce'), t1Huit=m1('Huit'), t1Plus=m1('plus'), t1Deux=m1('deux'), t1Dix=m1('dix',2), t1Reste=m1('reste'), t1Cinq=m1('cinq'),
    t1Dix2=m1('dix',3), t1Plus2=m1('plus',2), t1Cinq2=m1('cinq',2), t1Quinze=m1('quinze');
  const m2=(w,n=1)=>mot('02-deux-sens',w,n), t2a=[m2('huit'),m2('plus'),m2('sept'),m2('quinze'),m2('quinze')],
    t2b=[m2('quinze',2),m2('moins'),m2('sept',2),m2('huit',2),m2('huit',2)], t2c=[m2('quinze',3),m2('moins',2),m2('huit',3),m2('sept',3),m2('sept',3)];
  const m3=(w,n=1)=>mot('03-trou',w,n), t3=[m3('huit'),m3('plus'),m3('combien'),m3('égale'),m3('quinze')], t3Sept=m3('Sept'), t3Table=m3('table'), t3Sens=m3('sens');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ9=mq1('Neuf'), tQPlus=mq1('plus'), tQ6=mq1('six');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tR9=mr1('Neuf'), tRPlus=mr1('plus'), tRUn=mr1('un'), tRDix=mr1('dix'), tRReste=mr1('reste'), tRCinq=mr1('cinq'), tRDix2=mr1('dix',2), tRPlus2=mr1('plus',2), tRCinq2=mr1('cinq',2), tR15=mr1('quinze');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ16=mq2('Seize'), tQMoins=mq2('moins'), tQ9b=mq2('neuf');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tTable2=mr2('table'), tS9=mr2('neuf'), tSPlus=mr2('plus'), tS7=mr2('sept'), tS16=mr2('seize'), tS16b=mr2('seize',2), tSMoins=mr2('moins'), tS9b=mr2('neuf',2), tS7b=mr2('sept',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tPasse=mA('passe'), tConnais=mA('connais'), tLis=mA('lis');
  const finTitre=tJoue-.08;
  const ROUGE='#e03131', BLEU='#1c7ed6';

  /* une carte à jouer avec son nombre : (x, y) = le centre ; w = la largeur */
  function carte(c,x,y,w,n,{z=1,coul='#c92a2a',lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*1.4; c.save(); c.translate(x,y); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-h/2-14,w+28,h+28,22); c.fill(); }
    c.fillStyle='#fffdf7'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.1); c.fill(); c.stroke();
    ecrire(c,String(n),0,0,w*.62,coul); ecrire(c,String(n),-w*.32,-h*.36,w*.2,coul); ecrire(c,String(n),w*.32,h*.36,w*.2,coul);
 c.restore(); }
  function jeton(c,x,y,r,coul,z=1,lueur=0){ if(z<=0) return; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
    c.fillStyle=coul; c.beginPath(); c.arc(x,y,r*Math.min(1.1,z),0,7); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.28,0,7); c.fill(); }
  /* le cadre de dix : na jetons rouges ; nb jetons bleus dehors (rangée sous le cadre) dont « entrent » vont dans le cadre à tIn ; tRes : les restants s'allument */
  function cadre(c,T,x0,y0,s,na,nb,entrent,tIn,{tRes=1e9,zA=()=>1,zB=()=>1}={}){
    c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=4; c.fillRect(x0,y0,5*s,2*s); c.beginPath();
    for(let i=0;i<=5;i++){ c.moveTo(x0+i*s,y0); c.lineTo(x0+i*s,y0+2*s); } for(let j=0;j<=2;j++){ c.moveTo(x0,y0+j*s); c.lineTo(x0+5*s,y0+j*s); } c.stroke();
    const cell=i=>[x0+(i%5+.5)*s, y0+(Math.floor(i/5)+.5)*s], r=s*.36;
    for(let i=0;i<na;i++){ const [x,y]=cell(i); jeton(c,x,y,r,ROUGE,zA(i)); }
    for(let j=0;j<nb;j++){ const dehors=[x0+2.5*s+(j-(nb-1)/2)*s*1.05, y0+2*s+s*.85]; let [x,y]=dehors;
      if(j<entrent&&T>=tIn){ const u=entreE(T,tIn+j*.15,tIn+j*.15+.5), [cx,cy]=cell(na+j); x+=(cx-x)*u; y+=(cy-y)*u; }
      jeton(c,x,y,r,BLEU,zB(j),j>=entrent&&T>=tRes?.8:0); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tPasse,'1. je passe par 10',CRAIE.blanc],[tConnais,'2. 8 + 7 = 15',CRAIE.r0],[tLis,'3. 15 − 7 = 8 et 15 − 8 = 7',CRAIE.ok]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,140,220+k*140,62*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* question 2 : 16 − 9 */
      const rep=T>=r2;
      formuleE(c,T,240,70,['16','−','9','=','?'],[tQ16,tQMoins,tQ9b,tQ9b,tQ9b],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tQ16) cadre(c,T,60,150,72,10,6,0,1e9,{zA:i=>zoom(T,tQ16+i*.05,.4),zB:j=>zoom(T,tQ16+.5+j*.06,.4)});
      if(!rep){ if(T>=tQ9b) ecrire(c,'?',240,520,120*zoom(T,tQ9b,.5),CRAIE.jaune); }
      else { if(T>=tS9) formuleE(c,T,240,480,['9','+','7','=','16'],[tS9,tSPlus,tS7,tS16,tS16],68,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.blanc]);
        if(T>=tS16b){ bandeauE(c,240,620,440,100,1); formuleE(c,T,240,620,['16','−','9','=','7'],[tS16b,tSMoins,tS9b,tS7b,tS7b],68,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }
      tab.maj(); return; }
    if(T>=q1){ /* question 1 : les cartes 9 et 6 */
      const rep=T>=r1;
      if(T>=tQ9) carte(c,125,170,180,9,{z:zoom(T,tQ9,.4)}); if(T>=tQPlus) ecrire(c,'+',240,170,80,CRAIE.jaune); if(T>=tQ6) carte(c,355,170,180,6,{z:zoom(T,tQ6,.4),coul:'#212529'});
      if(!rep){ if(T>=tQ6+.4) ecrire(c,'?',240,470,130*zoom(T,tQ6+.4,.5),CRAIE.jaune); }
      else { cadre(c,T,60,325,72,9,6,1,tRUn,{tRes:tRReste});
        bandeauE(c,240,650,440,96,entreE(T,tR9-.3,tR9));
        if(T>=tR9&&T<tRDix2) formuleE(c,T,240,650,['9','+','1','=','10'],[tR9,tRPlus,tRUn,tRDix,tRDix],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.jaune]);
        if(T>=tRDix2) formuleE(c,T,240,650,['10','+','5','=','15'],[tRDix2,tRPlus2,tRCinq2,tR15,tR15],64,[CRAIE.jaune,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }
    if(T>=tr){ /* 8 + ? = 15 */
      formuleE(c,T,528,230,['8','+',T>=t3Sept?'7':'?','=','15'],[t3[0],t3[1],T>=t3Sept?t3Sept:t3[2],t3[3],t3[4]],150,[CRAIE.blanc,CRAIE.blanc,T>=t3Sept?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(T>=t3Table){ bandeauE(c,528,520,820,110,zoom(T,t3Table,.4)); ecrire(c,'une table se lit dans les deux sens',528,520,52*zoom(T,t3Table,.4),CRAIE.jaune); }
      tab.maj(); return; }
    if(T>=ds){ /* les deux sens */
      formuleE(c,T,528,140,['8','+','7','=','15'],t2a,110);
      formuleE(c,T,528,340,['15','−','7','=','8'],t2b,110,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.r0]);
      formuleE(c,T,528,540,['15','−','8','=','7'],t2c,110,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.r0]);
      tab.maj(); return; }
    if(T>=di){ /* je fais dix */
      cadre(c,T,228,70,120,8,7,2,t1Deux-.2,{tRes:t1Reste});
      if(T>=t1Huit) formuleE(c,T,280,600,['8','+','2','=','10'],[t1Huit,t1Plus,t1Deux,t1Dix,t1Dix],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.jaune]);
      if(T>=t1Dix2) formuleE(c,T,780,600,['10','+','5','=','15'],[t1Dix2,t1Plus2,t1Cinq2,t1Quinze,t1Quinze],70,[CRAIE.jaune,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      if(T>=t1Cinq&&T<t1Dix2) ecrire(c,'il reste 5',780,600,60*zoom(T,t1Cinq,.4),CRAIE.r0);
      tab.maj(); return; }
    /* le jeu de cartes */
    c.fillStyle='#2b8a3e'; c.fillRect(0,0,1056,720); c.strokeStyle='rgba(255,255,255,.15)'; c.lineWidth=10; c.strokeRect(30,30,996,660);
    if(T>=t8) carte(c,330,360,240,8,{z:zoom(T,t8,.4)});
    if(T>=t7) carte(c,690,360,240,7,{z:zoom(T,t7,.4),coul:'#212529'});
    if(T>=tCombien0){ ecrire(c,'+',510,360,110*zoom(T,tCombien0,.4),CRAIE.jaune); bandeauE(c,510,640,300,90,zoom(T,tCombien0,.4)); ecrire(c,'points : ?',510,640,54*zoom(T,tCombien0,.4),CRAIE.jaune); }
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('9 + 6 ?',[tQ9,tQPlus,tQ6,tQ6])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['14',tqa('A'),tqa('quatorze')],['15',tqa('B'),tqa('quinze')],['13',tqa('C'),tqa('treize')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('9 + 6 = 15',[tR15,tR15,tR15,tR15,tR15])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('16 − 9 ?',[tQ16,tQMoins,tQ9b,tQ9b])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['7',tqb('A'),tqb('sept')],['25',tqb('B'),tqb('vingt-cinq')],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('16 − 9 = 7',[tS7b,tS7b,tS7b,tS7b,tS7b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-dix')-.3,'8 + 7<br>= ?');
  return { clips,FIN,titre:'Les cartes du jeu',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,di,ds,tr,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t3Sept&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
