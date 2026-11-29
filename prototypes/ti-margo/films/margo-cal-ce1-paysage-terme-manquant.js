/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 03 : « Le puzzle » (micro ce1_add_sous_complement), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-terme-manquant-paysage.json.
   Mon puzzle a 50 pièces (10 × 5), j'en ai posé 35 : la barre (le tout 50, une partie 35, l'autre ?) ; j'avance 35 → 40 (5), 40 → 50 (10) ;
   5 + 10 = 15 ; 35 + 15 = 50 ; 50 − 35 = 15.
   Questions : 42 + ? = 60 → C (18) ; le car, 45 − ? = 30 → A (15), le piège 75. Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['terme-manquant']=function(outils){
  const DUR={'00-accroche':9.6,'01-barre':10.17,'02-avancer':10.44,'03-resultat':12.04,'04-question':13.255,'04b-reponse':10.71,
    '05-question':20.605,'05b-reponse':16.105,'06-appris':9.3,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-barre':1,'02-avancer':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ba,av,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tPuzzle=m0('puzzle'), t50=m0('cinquante'), t35=m0('trente-cinq'), tCombien0=m0('Combien');
  const mb=(w,n=1)=>mot('01-barre',w,n), tBarre=mb('barre'), tTout=mb('tout'), tB50=mb('cinquante'), tPartie=mb('partie'), tB35=mb('trente-cinq'), tAutre=mb("L'autre");
  const mv=(w,n=1)=>mot('02-avancer',w,n), tV35=mv('Trente-cinq'), tVPlus=mv('plus'), tVCombien=mv('combien'), tVEgale=mv('égale'), tV50=mv('cinquante'),
    tAvance=mv("J'avance"), tDe35=mv('trente-cinq',2), tA40=mv('quarante'), tCinqV=mv('cinq'), tDe40=mv('quarante',2), tA50=mv('cinquante',2), tDixV=mv('dix');
  const mr=(w,n=1)=>mot('03-resultat',w,n), tCinqR=mr('Cinq'), tPlusR=mr('plus'), tDixR=mr('dix'), tQuinzeR=mr('quinze'), tR35=mr('Trente-cinq'), tPlusR2=mr('plus',2), tQuinzeR2=mr('quinze',2),
    tEgaleR=mr('égale'), tR50=mr('cinquante'), tQuinzeR3=mr('quinze',3), tPieces=mr('pièces'), tR50b=mr('cinquante',2), tMoinsR=mr('moins'), tR35b=mr('trente-cinq',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ42=mq1('Quarante-deux'), tQPlus=mq1('plus'), tQCombien=mq1('combien'), tQEgale=mq1('égale'), tQ60=mq1('soixante');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tDe42=mr1('quarante-deux'), tA50r=mr1('cinquante'), tHuit1=mr1('huit'), tDe50=mr1('cinquante',2), tA60=mr1('soixante'), tDix1=mr1('dix'),
    tHuit1b=mr1('Huit',2), tPlus1=mr1('plus'), tDix1b=mr1('dix',2), tDH1=mr1('dix-huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCar=mq2('car'), tQ45=mq2('quarante-cinq'), tArret=mq2("l'arrêt"), tDesc=mq2('descendent'), tReste2=mq2('reste'), tQ30=mq2('trente'), tQCombien2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tR45=mr2('Quarante-cinq'), tRMoins=mr2('moins'), tRCombien=mr2('combien'), tREgale=mr2('égale'), tR30=mr2('trente'),
    tDe30=mr2('trente',2), tA45=mr2('quarante-cinq',2), tQuinze2=mr2('quinze'), tQuinze2b=mr2('Quinze',2), tSQ2=mr2('Soixante-quinze'), tPiege2=mr2('piège');
  const mA=(w,n=1)=>mot('06-appris',w,n), tChercheA=mA('cherche'), tAvanceA=mA("J'avance"), tVerifie=mA('vérifie');
  const finTitre=tMon-.08;
  const BLEU='rgba(51,154,240,.55)', ORANGE='rgba(253,126,20,.55)';

  /* la barre « tout et parties » : le tout en haut, deux parties en dessous ; pa = la part de la 1re partie (0 → 1) */
  function barreTP(c,x,y,w,h,{tout=null,a=null,b=null,pa=.5,ut=1,ua=1,ub=1,lueurB=0}={}){ const t=h*.6, y2=y+h+14;
    if(ut>0){ c.save(); c.globalAlpha=Math.min(1,ut); c.lineWidth=6; c.strokeStyle=CRAIE.blanc; c.fillStyle='rgba(255,255,255,.1)'; c.beginPath(); c.roundRect(x,y,w,h,10); c.fill(); c.stroke();
      if(tout!=null) ecrire(c,tout,x+w/2,y+h/2+2,t,CRAIE.blanc); c.restore(); }
    const wa=w*pa;
    if(ua>0){ c.save(); c.globalAlpha=Math.min(1,ua); c.lineWidth=6; c.strokeStyle=CRAIE.blanc; c.fillStyle=BLEU; c.beginPath(); c.roundRect(x,y2,wa,h,10); c.fill(); c.stroke();
      if(a!=null) ecrire(c,a,x+wa/2,y2+h/2+2,t,CRAIE.blanc); c.restore(); }
    if(ub>0){ c.save(); c.globalAlpha=Math.min(1,ub); if(lueurB>0){ c.fillStyle=`rgba(255,212,59,${.4*lueurB})`; c.beginPath(); c.roundRect(x+wa-8,y2-8,w-wa+16,h+16,14); c.fill(); }
      c.lineWidth=6; c.strokeStyle=CRAIE.blanc; c.fillStyle=ORANGE; c.beginPath(); c.roundRect(x+wa,y2,w-wa,h,10); c.fill(); c.stroke();
      if(b!=null) ecrire(c,b,x+wa+(w-wa)/2,y2+h/2+2,t,b==='?'?CRAIE.jaune:CRAIE.ok); c.restore(); } }
  /* une piste (droite) : des graduations [valeur, x, couleur] */
  function piste(c,x0,x1,y,pts,taille=50){ c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
    pts.forEach(([v,x,coul])=>{ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); ecrire(c,String(v),x,y+48,taille,coul||CRAIE.blanc); }); }
  /* un bond de xa à xb (dessiné de t0 à t1), son étiquette à tLab */
  function bond(c,T,xa,xb,y,t0,t1,lab,tLab,coul=CRAIE.ok,h=80,taille=56){ if(T<t0) return; const u=entreE(T,t0,t1);
    c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); for(let s=0;s<=24*u;s++){ const v=s/24; c.lineTo(xa+(xb-xa)*v,y-12-h*Math.sin(Math.PI*v)); } c.stroke();
    if(u>=1){ c.fillStyle=coul; c.beginPath(); c.moveTo(xb,y-10); c.lineTo(xb-18,y-34); c.lineTo(xb+6,y-36); c.closePath(); c.fill(); }
    if(T>=tLab) ecrire(c,lab,(xa+xb)/2,y-h-48,taille*zoom(T,tLab,.4),coul); }

  /* le puzzle : 10 × 5 pièces ; les 35 premières posées, les 15 autres en creux */
  const PZ=['#4dabf7','#69db7c','#ffd43b','#ff8787','#b197fc','#ffa94d'];
  function puzzle(c,T,x0,y0,s){ for(let k=0;k<50;k++){ const i=k%10, j=Math.floor(k/10), x=x0+i*s, y=y0+j*s, pose=k<35;
      if(pose){ if(T<t35+k*.02) continue; c.fillStyle=PZ[(i+j*3)%6]; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(x+3,y+3,s-6,s-6,8); c.fill(); c.stroke();
        c.fillStyle=PZ[(i+j*3)%6]; c.beginPath(); c.arc(x+s-3,y+s/2,s*.14,0,7); c.fill(); }
      else { const l=T>=tCombien0?.45+.2*Math.sin(T*3):0; if(l>0){ c.fillStyle=`rgba(255,212,59,${l*.5})`; c.fillRect(x+3,y+3,s-6,s-6); }
        c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.setLineDash([8,7]); c.beginPath(); c.roundRect(x+3,y+3,s-6,s-6,8); c.stroke(); c.setLineDash([]); } } }

  /* l'explication : la barre puis la piste 35 → 40 → 50 */
  const X1=v=>130+(v-35)*52;
  function lecon(c,T){
    if(T<av){ barreTP(c,150,170,750,110,{tout:T>=tB50?'50':null,a:T>=tB35?'35':null,b:T>=tAutre?'?':null,pa:.7,ut:zoom(T,tBarre,.4),ua:entreE(T,tPartie-.2,tPartie+.2),ub:entreE(T,tAutre-.2,tAutre+.2),lueurB:T>=tAutre?.6+.3*Math.sin(T*4):0});
      if(T>=tTout&&T<tPartie) ecrire(c,'le tout',525,90,56,CRAIE.jaune);
      if(T>=tPartie&&T<tAutre) ecrire(c,'une partie',300,520,56,CRAIE.r0);
      if(T>=tAutre) ecrire(c,"l'autre partie",780,520,56,CRAIE.r1);
      return; }
    /* 35 + ? = 50 en haut, la piste en dessous */
    if(T<tCinqR) formuleE(c,T,528,90,['35','+','?','=','50'],[tV35,tVPlus,tVCombien,tVEgale,tV50],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    if(T>=tAvance){ piste(c,80,940,430,[[35,X1(35),CRAIE.r0],[40,X1(40)],[50,X1(50),CRAIE.ok]].filter(([v])=>v===35||(v===40&&T>=tA40-.1)||(v===50&&T>=tA50-.1)),56);
      bond(c,T,X1(35),X1(40),430,tDe35,tA40,'5',tCinqV,CRAIE.ok,90,70);
      bond(c,T,X1(40),X1(50),430,tDe40,tA50,'10',tDixV,CRAIE.ok,110,70); }
    if(T>=re){
      if(T<tR35) formuleE(c,T,528,90,['5','+','10','=','15'],[tCinqR,tPlusR,tDixR,tQuinzeR,tQuinzeR],90,[CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      else if(T<tR50b) formuleE(c,T,528,90,['35','+','15','=','50'],[tR35,tPlusR2,tQuinzeR2,tEgaleR,tR50],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      else formuleE(c,T,528,90,['50','−','35','=','15'],[tR50b,tMoinsR,tR35b,tR35b+.5,tR35b+.5],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tQuinzeR3&&T<tR50b){ bandeauE(c,528,640,420,100,zoom(T,tQuinzeR3,.4)); ecrire(c,'15 pièces',528,640,66*zoom(T,tQuinzeR3,.4),CRAIE.ok); } }
  }

  /* question 1 : 42 + ? = 60, la barre ; la réponse avance sur la piste */
  const X2=v=>60+(v-41)*20;
  function question1(c,T){ const rep=T>=r1;
    formuleE(c,T,240,60,['42','+','?','=','60'],[tQ42,tQPlus,tQCombien,tQEgale,tQ60],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    if(T>=tQ42) barreTP(c,30,130,420,90,{tout:T>=tQ60?'60':null,a:'42',b:rep&&T>=tDH1?'18':'?',pa:.7,ut:zoom(T,tQ42,.4),lueurB:!rep&&T>=tQCombien?.6:0});
    if(!rep){ if(T>=tQCombien) ecrire(c,'?',240,470,130*zoom(T,tQCombien,.5),CRAIE.jaune); return; }
    piste(c,40,460,510,[[42,X2(42),CRAIE.r0],[50,X2(50)],[60,X2(60),CRAIE.ok]].filter(([v])=>v===42||(v===50&&T>=tA50r-.1)||(v===60&&T>=tA60-.1)),50);
    bond(c,T,X2(42),X2(50),510,tDe42,tA50r,'8',tHuit1,CRAIE.ok,55,60);
    bond(c,T,X2(50),X2(60),510,tDe50,tA60,'10',tDix1,CRAIE.ok,70,60);
    if(T>=tHuit1b){ bandeauE(c,240,650,440,96,1); formuleE(c,T,240,650,['8','+','10','=','18'],[tHuit1b,tPlus1,tDix1b,tDH1,tDH1],60,[CRAIE.ok,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]); }
  }
  /* question 2 : le car ; 45 enfants, des enfants descendent, il en reste 30 */
  const X3=v=>70+(v-29)*21;
  function question2(c,T){ const rep=T>=r2;
    if(!rep){
      if(T>=tCar) busE(c,240,340,460,'#fcc419',zoom(T,tCar,.4));
      if(T>=tQ45){ bandeauE(c,250,70,330,90,zoom(T,tQ45,.4)); ecrire(c,'45 enfants',250,70,58*zoom(T,tQ45,.4),CRAIE.jaune); }
      if(T>=tDesc) for(let i=0;i<3;i++) enfantE(c,60+i*90,610-Math.max(0,1-entreE(T,tDesc+i*.3,tDesc+i*.3+.6))*60,.8,{k:i,T});
      if(T>=tArret) ecrire(c,'arrêt',400,400,48*zoom(T,tArret,.4),CRAIE.blanc);
      if(T>=tQ30){ bandeauE(c,392,580,150,80,zoom(T,tQ30,.4)); ecrire(c,'30',392,580,62*zoom(T,tQ30,.4),CRAIE.ok); }
      if(T>=tQCombien2){ bandeauE(c,240,680,440,70,zoom(T,tQCombien2,.4)); formuleE(c,T,240,680,['45','−','?','=','30'],[tQCombien2,tQCombien2,tQCombien2,tQCombien2,tQCombien2],52,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
      return; }
    busE(c,240,270,400,'#fcc419',1);
    formuleE(c,T,240,60,['45','−',T>=tQuinze2b?'15':'?','=','30'],[tR45,tRMoins,T>=tQuinze2b?tQuinze2b:tRCombien,tREgale,tR30],64,[CRAIE.jaune,CRAIE.blanc,T>=tQuinze2b?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
    if(T>=tDe30){ piste(c,50,460,480,[[30,X3(30),CRAIE.ok],[45,X3(45),CRAIE.jaune]].filter(([v])=>v===30||T>=tA45-.1),52);
      bond(c,T,X3(30),X3(45),480,tDe30,tA45,'15',tQuinze2,CRAIE.ok,90,66); }
    if(T>=tSQ2){ bandeauE(c,240,650,300,96,1); croixE(c,240,650,110,entreE(T,tPiege2-.2,tPiege2+.4)); ecrire(c,'75',240,650,70,CRAIE.blanc); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      barreTP(c,200,120,660,80,{tout:'50',a:'35',b:'?',pa:.7});
      [[tChercheA,'1. le tout et les parties',CRAIE.blanc],[tAvanceA,"2. j'avance jusqu'au tout",CRAIE.r0],[tVerifie,'3. je vérifie : 35 + 15 = 50',CRAIE.ok]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,120,400+k*110,52*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ba){ lecon(c,T); tab.maj(); return; }
    c.fillStyle='#5c3d1e'; c.fillRect(0,0,1056,720);
    if(T>=tPuzzle){ c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(340,190,680,360); puzzle(c,T,350,200,66); }
    if(T>=tPuzzle){ const z=zoom(T,tPuzzle,.4); c.save(); c.translate(160,330); c.scale(Math.min(1.1,z),Math.min(1.1,z));
      c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-130,-150,260,300,16); c.fill(); c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(-110,-130,220,150,10); c.fill();
      for(let k=0;k<6;k++){ c.fillStyle=PZ[k]; c.fillRect(-100+(k%3)*68,-120+Math.floor(k/3)*68,60,60); } c.restore(); }
    if(T>=t50) ecrire(c,'50 pièces',160,440,52*zoom(T,t50,.4),CRAIE.blanc);
    if(T>=t35){ bandeauE(c,580,630,320,90,zoom(T,t35,.4)); ecrire(c,'35 posées',580,630,58*zoom(T,t35,.4),CRAIE.ok); }
    if(T>=tCombien0) ecrire(c,'?',870,630,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('42 + ? = 60',[tQ42,tQPlus,tQCombien,tQEgale,tQ60])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['28',tqa('A'),tqa('vingt-huit')],['102',tqa('B'),tqa('cent')],['18',tqa('C'),tqa('dix-huit')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('42 + 18 = 60',[tDH1,tDH1,tDH1,tDH1,tDH1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('Combien sont descendus ?',[tQCombien2,tQCombien2+.5,tQCombien2+.8,tQCombien2+.8])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['15',tqb('A'),tqb('quinze')],['75',tqb('B'),tqb('soixante-quinze')],['25',tqb('C'),tqb('vingt-cinq')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('45 − 15 = 30',[tQuinze2b,tQuinze2b,tQuinze2b,tQuinze2b,tQuinze2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-avancer')-.3,'35 + ?<br>= 50');
  return { clips,FIN,titre:'Le puzzle',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ba,av,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tQuinzeR3&&T<tR50b)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
