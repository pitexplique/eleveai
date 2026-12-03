/* ============================================================
   « Comment obtenir une lumière blanche ? » (CM1, fractions du disque, 03/12/2026) : la PAYSAGE en dessin animé (ceinture jaune).
   Voix validées par Frédéric le 03/12 (« Go, valide ») : manim/voix/cm1-fraction-disque-lumiere.json. Relit films/cm1-lumiere.js (le short :
   disque de Newton fdlDisque, les six amis fdlAmi, fdlFraction empilée), qui relit ce2-suite-paysage.js (cadre des paysages, Ti Margo à gauche).
   La fête de toutes les fêtes : six amis, six couleurs, toutes à égalité. 1/6 = 2/12 = 3/18 : chaque couleur garde la même place → blanc.
   Le rouge prend 4 parts sur 12 : plus de place pour le vert → pas blanc. Message IMPLICITE, aucun discours.
   Questions : 04 → C (un sixième), 09 → A (deux parts). 8 s de compte à rebours. Pendant les questions, on dessine à GAUCHE (x < 480).
   ============================================================ */
(function(){ const x=new XMLHttpRequest(); x.open('GET','films/cm1-lumiere.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

FILMS['disque']=function(outils){
  const DUR={'00-garde':3.02,'01-fete':10.555,'02-disque':10.78,'03-tourne':9.835,'04-question':17.095,'04b-reponse':5.455,'05-douze':12.08,
    '06-dix-huit':8.61,'07-egales':9.025,'08-trop':8.75,'09-question':17.17,'09b-reponse':5.925,'10-finale':17.3,'10b-accroche':5.99,'11-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-garde':.6,'01-fete':1,'02-disque':1,'03-tourne':1.2,'04-question':8.4,'04b-reponse':1.4,
    '05-douze':1,'06-dix-huit':1,'07-egales':1.2,'08-trop':1.2,'09-question':8.4,'09b-reponse':1.4,'10-finale':1.2,'10b-accroche':1.2},.6);
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [gar,fet,dis,tou,q1,r1,dou,dix,ega,tro,q2,r2,ap,acr,f]=clips.map(x=>x[1]), FIN=+(f+DUR['11-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE(); finCourteS(true);
  outils.panneau.style.display='none'; cssCartes(); fdlCssFractions();
  { const css=document.createElement('style'); css.textContent='#titre{text-wrap:balance;} #carte .q{font-size:48px!important;} #carte .choix{font-size:58px!important;min-height:92px;white-space:nowrap;} #carte .choix .frE{font-size:.98em;margin:-12px 0;} #carte .choix.bon{transform:scale(var(--zbon,1))!important;}'; document.head.append(css); }

  const M=(clip)=>(w,n=1)=>mot(clip,w,n);
  const m1=M('01-fete'), tFete=m1('fête'), tSix1=m1('Six'), tApportent=m1('apportent'), tNoms=FDL_NOMS.map(n=>m1(n));
  const m2=M('02-disque'), tDecoupe=m2('découpe'), tSix2=m2('six'), tColorie2=m2('colorie'), tPart2=m2('part'), tUne2=m2('Une'), tSixieme2=m2('sixième');
  const m3=M('03-tourne'), tTourner3=m3('tourner'), tVite3=m3('vite'), tYeux3=m3('yeux'), tBlanc3=m3('blanc'), tToutes3=m3('Toutes'), tEnsemble3=m3('ensemble'), tLumiere3=m3('lumière');
  const mq1=M('04-question'), tSix4=mq1('six'), tVerte4=mq1('verte'), tQuelle4=mq1('Quelle');
  const mr1=M('04b-reponse'), tC=mr1('C'), tUne4b=mr1('Une'), tSixieme4b=mr1('sixième');
  const m5=M('05-douze'), tDouze5=m5('douze'), tColorie5=m5('colorie'), tDeux5=m5('Deux'), tDouziemes5=m5('douzièmes'), tTourne5=m5('tourne'), tBlanc5=m5('blanc');
  const m6=M('06-dix-huit'), tDix6=m6('dix-huit'), tColorie6=m6('colorie'), tTrois6=m6('trois'), tDixiemes6=m6('dix-huitièmes'), tTourne6=m6('tourne'), tBlanc6=m6('blanc');
  const m7=M('07-egales'), tF7=[m7('sixième'),m7('douzièmes'),m7('dix-huitièmes')], tFractions7=m7('fractions'), tEgales7=m7('égales'), tMeme7=m7('même');
  const m8=M('08-trop'), tRouge8=m8('rouge'), tQuatre8=m8('quatre'), tReste8=m8('reste'), tPlace8=m8('place'), tVert8=m8('vert'), tTourne8=m8('tourne'), tPas8=m8('pas');
  const mq2=M('09-question'), tDouze9=mq2('douze'), tBleu9=mq2('bleu'), tSixieme9=mq2('sixième');
  const mr2=M('09b-reponse'), tA9=mr2('A'), tDeux9=mr2('Deux'), tDouziemes9=mr2('douzièmes'), tSixieme9b=mr2('sixième');
  const mA=M('10-finale'), tFraction10=mA('fraction'), tColoriees=mA('coloriées'), tEgales10=mA('égales'), tF10=[mA('sixième'),mA('douzièmes'),mA('dix-huitièmes')],
        tMeme10=mA('même'), tBlanc10=mA('blanc');
  const mB=M('10b-accroche'), tToutesB=mB('toutes');
  const finTitre=fin('00-garde')+.3;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const X=330, Y=360, R=255, XR=850;   /* le disque à gauche, ce qu'on écrit à droite */
  const XQ=170, YQ=470, RQ=200;          /* pendant les questions : à gauche (x < 480) */
  const remplir=(T,n,t0,d)=>T<t0?0:Math.min(n,Math.floor(n*fdlU(T,t0,d))+1);
  /* Le disque raté : le rouge prend 4 parts sur 12 ; orange, jaune, bleu, violet 2 chacun ; pas de vert */
  const RATE=['#ff6b6b','#ff6b6b','#ff6b6b','#ff6b6b',FDL_COUL[1],FDL_COUL[1],FDL_COUL[2],FDL_COUL[2],FDL_COUL[4],FDL_COUL[4],FDL_COUL[5],FDL_COUL[5]];
  const XA=[-10,200,410,620,830,1040];   /* les six amis */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=acr){ /* À La Réunion : l'arc-en-ciel, le disque blanc, les six amis côte à côte */
      for(let k=0;k<6;k++){ c.strokeStyle=FDL_COUL[k]; c.lineWidth=15; c.beginPath(); c.arc(528,400,230-k*15,Math.PI,2*Math.PI); c.stroke(); }
      fdlHalo(c,1,528,330,100); fdlDisque(c,fdlParts(12),528,330,100,{voile:'#fff',alpha:1});
      XA.forEach((x,k)=>fdlAmi(c,x,715,1.2,k,{T,leve:T>=tToutesB?.15+.1*Math.sin(T*3+k):0}));
      return; }
    if(T>=ap){ /* ce que tu as appris (le titre occupe le haut : on dessine sous y ≈ 120) */
      fdlDisque(c,['#ff6b6b',null,null,null,null,null],130,300,150,{z:zz(T,tFraction10)});
      if(T>=tColoriees){ const z=zz(T,tColoriees); ecrire(c,'parts coloriées',620,230,62*z,FDL_COUL[0]); }
      if(T>=tEgales10){ const z=zz(T,tEgales10); c.strokeStyle=CRAIE.blanc; c.lineWidth=7; c.beginPath(); c.moveTo(390,300); c.lineTo(850,300); c.stroke();
        ecrire(c,'parts égales',620,370,62*z,CRAIE.blanc); }
      const XF=[200,460,720];
      XF.forEach((x,i)=>{ if(T>=tF10[i]) fdlFraction(c,i+1,6*(i+1),x,585,80,{z:zz(T,tF10[i]),lueur:T>=tMeme10?.7+.3*Math.sin(T*4+i):0}); });
      if(T>=tF10[1]) ecrire(c,'=',330,590,70,CRAIE.blanc); if(T>=tF10[2]) ecrire(c,'=',590,590,70,CRAIE.blanc);
      if(T>=tBlanc10) fdlTourne(c,T,fdlParts(6),tBlanc10-.4,990,560,105,{tBlanc:tBlanc10+.6});
      return; }
    if(T>=q2){ /* question 2 : 12 parts égales ; combien de parts pour le bleu, un sixième ? (à gauche) */
      const nb=T>=r2&&T>=tDeux9?remplir(T,2,tDeux9,.5):0;
      fdlDisque(c,fdlParts(12,0).map((_,i)=>i>=8&&i<8+nb?FDL_COUL[4]:null),XQ,YQ,RQ,{z:zz(T,q2+.1)});
      if(T>=tDouze9) ecrire(c,`12${NBf}parts égales`,XQ+60,50,50*zz(T,tDouze9),CRAIE.blanc);
      if(T>=tBleu9) fdlCrayon(c,470,YQ+150,130,FDL_COUL[4],{z:zz(T,tBleu9)});
      if(T<r2&&T>=tSixieme9){ ecrire(c,'le bleu :',XQ-30,165,48*zz(T,tSixieme9),FDL_COUL[4]); fdlFraction(c,1,6,XQ+150,165,56,{z:zz(T,tSixieme9),coul:FDL_COUL[4]}); }
      if(T>=r2&&T>=tDouziemes9) fdlFraction(c,2,12,XQ-60,165,56,{z:zz(T,tDouziemes9)});
      if(T>=r2&&T>=tSixieme9b){ ecrire(c,'=',XQ+50,165,56,CRAIE.blanc); fdlFraction(c,1,6,XQ+150,165,56,{z:zz(T,tSixieme9b),coul:CRAIE.ok}); }
      return; }
    if(T>=tro){ /* trop de rouge : plus de place pour le vert → pas blanc */
      const nb=T<tQuatre8?0:T<tReste8?remplir(T,4,tQuatre8,.8):4+remplir(T,8,tReste8,.8), couls=RATE.map((h,i)=>i<nb?h:null);
      if(T<tTourne8) fdlDisque(c,couls,X,Y,R); else fdlTourne(c,T,RATE,tTourne8,X,Y,R,{blanc:false});
      if(T>=tQuatre8) ecrire(c,`4${NBf}parts sur 12`,XR,100,64*zz(T,tQuatre8),FDL_COUL[0]);
      if(T>=tPlace8&&T<tPas8){ const z=zz(T,tPlace8); ecrire(c,'Plus de place',XR-20,250,52*z,CRAIE.faux); ecrire(c,'pour le vert',XR-20,320,52*z,CRAIE.faux); }
      if(T>=tVert8){ fdlAmi(c,1030,710,1.3,3,{T,triste:true,z:zz(T,tVert8)}); ecrire(c,'?',1030,370,80*zz(T,tVert8),CRAIE.jaune); }
      if(T>=tPas8) ecrire(c,'Pas blanc.',XR-60,300,74*zz(T,tPas8),CRAIE.faux);
      return; }
    if(T>=ega){ /* 1/6 = 2/12 = 3/18 : des fractions égales ; chaque couleur garde la même place */
      const XD=[130,530,930];
      [6,12,18].forEach((n,i)=>{ fdlDisque(c,fdlParts(n),XD[i],300,170,{z:i?zz(T,tF7[i-1]+.3):1,lueur:T>=tMeme7?(j=>j<n/6?.6+.4*Math.sin(T*5):0):null});
        if(T>=tF7[i]) fdlFraction(c,i+1,n,XD[i],590,66,{z:zz(T,tF7[i])}); });
      if(T>=tEgales7){ const z=zz(T,tEgales7); ecrire(c,'=',330,590,72*z,CRAIE.jaune); ecrire(c,'=',730,590,72*z,CRAIE.jaune); }
      if(T>=tFractions7) ecrire(c,'des fractions égales',530,60,56*zz(T,tFractions7),CRAIE.jaune);
      return; }
    if(T>=dix){ /* 18 parts égales : chacun colorie 3 parts → 3/18 ; encore blanc */
      if(T<tTourne6) fdlDisque(c,fdlParts(18,remplir(T,18,tColorie6,1.4)),X,Y,R,{z:zz(T,dix+.1)});
      else fdlTourne(c,T,fdlParts(18),tTourne6,X,Y,R,{tBlanc:tBlanc6});
      if(T>=tDix6){ const z=zz(T,tDix6); ecrire(c,`18${NBf}parts égales`,XR,100,60*z,CRAIE.blanc); }
      if(T>=tTrois6) ecrire(c,`3${NBf}parts chacun`,XR,200,56*zz(T,tTrois6),CRAIE.jaune);
      if(T>=tDixiemes6) fdlFraction(c,3,18,XR,390,96,{z:zz(T,tDixiemes6)});
      if(T>=tBlanc6) ecrire(c,'Encore blanc !',XR,620,64*zz(T,tBlanc6),'#fff');
      return; }
    if(T>=dou){ /* 12 parts égales : chacun colorie 2 parts → 2/12 ; toujours blanc */
      if(T<tTourne5) fdlDisque(c,fdlParts(12,remplir(T,12,tColorie5,1.4)),X,Y,R,{z:zz(T,dou+.1),lueur:T>=tDeux5?(i=>i<2?.6+.4*Math.sin(T*5):0):null});
      else fdlTourne(c,T,fdlParts(12),tTourne5,X,Y,R,{tBlanc:tBlanc5});
      if(T>=tDouze5){ const z=zz(T,tDouze5); ecrire(c,`12${NBf}parts égales`,XR,100,60*z,CRAIE.blanc); }
      if(T>=tDeux5) ecrire(c,`2${NBf}parts sur 12`,XR,200,56*zz(T,tDeux5),FDL_COUL[0]);
      if(T>=tDouziemes5) fdlFraction(c,2,12,XR,390,96,{z:zz(T,tDouziemes5)});
      if(T>=tBlanc5) ecrire(c,'Toujours blanc !',XR,620,64*zz(T,tBlanc5),'#fff');
      return; }
    if(T>=q1){ /* question 1 : 6 parts égales, une verte (à gauche) */
      fdlDisque(c,[null,null,null,FDL_COUL[3],null,null],XQ,YQ,RQ,{z:zz(T,q1+.1),lueur:T>=tVerte4?(i=>i===3?.6+.4*Math.sin(T*5):0):null});
      if(T>=tSix4) ecrire(c,`6${NBf}parts égales`,XQ+60,50,50*zz(T,tSix4),CRAIE.blanc);
      if(T<r1&&T>=tQuelle4) ecrire(c,'?',XQ+RQ*.6*Math.cos(Math.PI*2/3),YQ+RQ*.6*Math.sin(Math.PI*2/3),80*zz(T,tQuelle4),CRAIE.jaune);
      if(T>=r1&&T>=tSixieme4b) fdlFraction(c,1,6,XQ+60,165,56,{z:zz(T,tSixieme4b),coul:CRAIE.ok});
      return; }
    if(T>=tou){ /* le disque tourne très vite : nos yeux mélangent, il paraît blanc */
      fdlTourne(c,T,fdlParts(6),tTourner3,X,Y,R,{tBlanc:tBlanc3});
      if(T>=tVite3) ecrire(c,'très vite !',XR,90,60*zz(T,tVite3),CRAIE.jaune);
      if(T>=tYeux3){ c.font='80px "Segoe UI Emoji"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('👀',XR,200); }
      if(T>=tBlanc3) ecrire(c,'blanc !',XR,310,84*zz(T,tBlanc3),'#fff');
      if(T>=tToutes3) ecrire(c,'Toutes les couleurs',XR,440,54*zz(T,tToutes3),CRAIE.blanc);
      if(T>=tEnsemble3) ecrire(c,'ensemble :',XR,520,54*zz(T,tEnsemble3),CRAIE.ok);
      if(T>=tLumiere3) ecrire(c,'la lumière blanche',XR,610,56*zz(T,tLumiere3),'#fff');
      return; }
    if(T>=dis){ /* la maîtresse découpe 6 parts égales ; chaque ami colorie une part ; une part sur six : un sixième */
      const nb=remplir(T,6,tColorie2,tPart2+.3-tColorie2), cut=fdlU(T,tDecoupe,1.2);
      if(T<tDecoupe) fdlDisque(c,[null],X,Y,R,{z:zz(T,dis+.1)});
      else { fdlDisque(c,fdlParts(6,nb),X,Y,R,{lueur:T>=tUne2?(i=>i===0?.6+.4*Math.sin(T*5):0):null});
        if(cut<1){ c.fillStyle=FDL_VIDE; c.beginPath(); c.arc(X,Y,R-3,-Math.PI/2+cut*2*Math.PI,-Math.PI/2+2*Math.PI); c.lineTo(X,Y); c.fill(); } }
      if(T>=tSix2) ecrire(c,`6${NBf}parts égales`,XR,100,60*zz(T,tSix2),CRAIE.blanc);
      if(T>=tUne2) ecrire(c,`1${NBf}part sur 6`,XR,210,58*zz(T,tUne2),FDL_COUL[0]);
      if(T>=tSixieme2){ fdlFraction(c,1,6,XR,410,110,{z:zz(T,tSixieme2),coul:FDL_COUL[0]}); ecrire(c,'un sixième',XR,610,56*zz(T,tSixieme2),CRAIE.blanc); }
      return; }
    /* la fête de toutes les fêtes : la guirlande, six amis, chacun une couleur */
    if(T>=fet){ fdlGuirlande(c,-90,1150,30,T>=tFete?fdlU(T,tFete,1):0);
      XA.forEach((x,k)=>{ if(T<tSix1) return; const vu=T>=tNoms[k];
        fdlAmi(c,x,700,1.5,k,{coul:vu,T,leve:vu?Math.min(1,(T-tNoms[k])/.4)*.9:0,z:zz(T,tSix1+k*.08)});
        if(vu) ecrire(c,FDL_NOMS[k],x,290,48*zz(T,tNoms[k]),FDL_COUL[k]); }); }
  }

  const qa=dit('04-question'), qb=dit('09-question'), ra=dit('04b-reponse'), rb=dit('09b-reponse');
  qa('Question !'); qa.jusque('Quelle'); const phrase1=[qa('Quelle fraction'),qa('du disque'),qa('est verte ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de parts'),qb('faut-il au bleu'),qb('pour avoir un sixième'),qb('du disque ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  ra('Réponse C !'); const rep1=[ra('Une part sur six'),ra('parts égales :'),ra('un sixième.')];
  rb('Réponse A !'); const rep2=[rb('Deux parts sur douze,'),rb('deux douzièmes :'),rb("c'est un sixième.")];
  const tqa=(w,n=1)=>mq1(w,n)-q1, tqb=(w,n=1)=>mq2(w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fdlFrH(1,2),tqa('A'),tqa('demi')],['6',tqa('B'),tqa('six',2)],[fdlFrH(1,6),tqa('C'),tqa('sixième')]],
      tete:[[r1+.1,'Réponse '],[tC,'C !']],reponse:rep1,suite:[] },
    { qc:'09-question',rc:'09b-reponse',finR:fin('09b-reponse')+.8,cpt:fin('09-question')+.1,rebours:8,bonne:0,tBon:tA9-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`2${NBf}parts`,tqb('A'),tqb('parts',3)],[`6${NBf}parts`,tqb('B'),tqb('parts',4)],[`1${NBf}part`,tqb('C'),tqb('part')]],
      tete:[[r2+.1,'Réponse '],[tA9,'A !']],reponse:rep2,suite:[] }
  ];
  const db=dit('10b-accroche');
  const groupes=[groupe(ap+.05,acr,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05])),
    groupe(acr+.05,f,30,50,db('À La Réunion,'),db('toutes les couleurs se mélangent :'),db('ensemble, elles font la lumière blanche.'))];

  miniPaysageE(outils,tBlanc3+1,'Comment<br>obtenir une<br>lumière<br>blanche ?');
  return { clips,FIN,titre:'Comment obtenir une lumière blanche ?',ceinture:1,finTitre,groupes,finClip:'11-abonne',
    cuts:[finTitre,dis,tou,q1,r1,dou,dix,ega,tro,q2,r2,ap,acr,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); tab.effacer(); dessiner(T); tab.maj();
      /* 30 px d'air avant la case A, sur la carte de question ET de réponse (comme les longueurs CE1) */
      { const Qr=questions.find(x=>T>=A[x.qc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      /* la bonne réponse grossit un peu (1,05 au plus) : elle reste dans la carte */
      { const Qb=questions.find(x=>T>=A[x.rc]&&T<x.finR); let zb=1; if(Qb){ const tr=T-A[Qb.rc]; if(tr>=Qb.tBon) zb=1+.05*Math.sin(Math.min(1,(tr-Qb.tBon)/.8)*Math.PI); }
        document.documentElement.style.setProperty('--zbon',zb); }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<gar+1.4) g.salut(T-gar,1.4);
      else if(gros) g.ouvre();
      else if(T<dis) g.ouvre();
      else if(T<tou) g.montre();
      else if(T<q1){ T<tBlanc3?g.montre():g.fier(); }
      else if(dansQ) g.reflechit();
      else if(T<dou) g.pouce();
      else if(T<tro){ T>=tBlanc5&&T<dix||T>=tBlanc6&&T<ega?g.fier():g.montre(); }
      else if(T<q2){ T<tVert8?g.montre():g.oups(); }
      else if(T<ap) g.pouce();
      else if(T<acr) g.montre();
      else if(T<f) g.ouvre();
      else { T-f<2.35?g.ouvre():g.fier(); }

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
