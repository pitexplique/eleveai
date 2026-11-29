/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 05 : « Les passagers du bus » (micro ce1_add_sous_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-add-sous-defi-paysage.json.
   34 passagers ; au premier arrêt, 12 descendent et 8 montent. Étape 1 : 34 − 12 = 22 ; étape 2 : 22 + 8 = 30 ; 30 passagers.
   Questions : 50 tulipes, j'en cueille 15 puis j'en plante 20 → C (55) ; Ana 45 billes, Noé 18 de moins, à eux deux → B (72).
   Ceinture blanche. ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['add-sous-defi']=function(outils){
  const DUR={'00-accroche':11.985,'01-etape1':5.51,'02-etape2':5.3,'03-resultat':6.395,'04-question':19.375,'04b-reponse':8.76,
    '05-question':18.155,'05b-reponse':9.435,'06-appris':7.99,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1,'02-etape2':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,e1,e2,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPrends=m0('prends'), tBus=m0('bus'), t34=m0('trente-quatre'), tArret=m0('arrêt'), t12=m0('douze'), t8=m0('huit'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-etape1',w,n), t1Un=m1('un'), t1Douze=m1('douze'), t1TQ=m1('Trente-quatre'), t1Moins=m1('moins'), t1Douze2=m1('douze',2), t1VD=m1('vingt-deux');
  const m2=(w,n=1)=>mot('02-etape2',w,n), t2Deux=m2('deux'), t2Huit=m2('huit'), t2VD=m2('Vingt-deux'), t2Plus=m2('plus'), t2Huit2=m2('huit',2), t2Trente=m2('trente');
  const m3=(w,n=1)=>mot('03-resultat',w,n), t3Trente=m3('trente'), t3Etape=m3('étape'), t3Ordre=m3("l'ordre");
  const mq1=(w,n=1)=>mot('04-question',w,n), tJardin=mq1('jardin'), tQ50=mq1('cinquante'), tCueille=mq1('cueille'), tQ15=mq1('quinze'), tPlante=mq1('plante'), tQ20=mq1('vingt'), tQCombien=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tR50=mr1('Cinquante'), tRMoins=mr1('moins'), tR15=mr1('quinze'), tR35=mr1('trente-cinq'), tR35b=mr1('Trente-cinq',2), tRPlus=mr1('plus'), tR20=mr1('vingt'), tR55=mr1('cinquante-cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tAna=mq2('Ana'), tQ45=mq2('quarante-cinq'), tNoe=mq2('Noé'), tQ18=mq2('dix-huit'), tMoinsQ=mq2('moins'), tQCombien2=mq2('Combien'), tEux=mq2('eux');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSNoe=mr2('Noé'), tS45=mr2('quarante-cinq'), tSMoins=mr2('moins'), tS18=mr2('dix-huit'), tS27=mr2('vingt-sept'),
    tSEux=mr2('eux'), tS45b=mr2('quarante-cinq',2), tSPlus=mr2('plus'), tS27b=mr2('vingt-sept',2), tS72=mr2('soixante-douze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLis=mA('lis'), tFais=mA('fais'), tVerifie=mA('vérifie');
  const finTitre=tPrends-.08;
  const ROUGE='#ff8787', VERT='#8ce99a';

  /* des têtes aux vitres du bus (n passagers) : le bus de busE, (x, yBas), w */
  function tetes(c,x,yBas,w,n){ const h=w*.42; for(let i=0;i<n;i++){ const xx=x-w*.36+i*(w*.62/Math.max(1,n-1)), yy=yBas-h*.62;
      c.fillStyle=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][i%5]; c.beginPath(); c.arc(xx,yy,w*.028,0,7); c.fill(); } }
  /* une rangée de passagers (petits enfants) : n, à partir de x0, au pas p ; u = 0 → 1 glisse de dx */
  function rangee(c,T,n,x0,p,yBas,s,t0,dx=0,dur=.8){ for(let i=0;i<n;i++){ const u=entreE(T,t0+i*.05,t0+i*.05+dur); if(T<t0) return; enfantE(c,x0+i*p+dx*(1-u),yBas,s,{k:i,T}); } }
  function pastille(c,txt,x,y,coul){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); ecrire(c,txt,x,y+2,46,'#212529'); }
  /* un bocal de billes : (x, yBas), n billes */
  function bocalBilles(c,x,yBas,w,h,n,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    c.fillStyle='rgba(165,216,255,.16)'; c.strokeStyle='#d0ebff'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,26); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-w*.42,-h-26,w*.84,30,8); c.fill();
    const cols=7, r=w/(cols*2.3); for(let i=0;i<n;i++){ const cx=-w/2+r*1.6+(i%cols)*r*2.2+(Math.floor(i/cols)%2)*r*.6, cy=-r*1.4-Math.floor(i/cols)*r*2.05;
      c.fillStyle=['#e64980','#4dabf7','#fcc419','#51cf66','#be4bdb'][i%5]; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); } c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      pastille(c,'1',200,150,CRAIE.r0); ecrire(c,'34 − 12 = 22',250,150,48,CRAIE.blanc,'left');
      pastille(c,'2',650,150,CRAIE.r1); ecrire(c,'22 + 8 = 30',700,150,48,CRAIE.blanc,'left');
      [[tLis,"1. je lis toute l'histoire",CRAIE.blanc],[tFais,'2. une étape à la fois',CRAIE.r0],[tVerifie,'3. ma réponse a-t-elle du sens ?',CRAIE.ok]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,100,330+k*115,52*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* question 2 : les billes d'Ana et de Noé */
      const rep=T>=r2;
      if(T>=tAna){ bocalBilles(c,120,310,170,200,45,{z:zoom(T,tAna,.4)}); ecrire(c,'Ana',120,60,50,CRAIE.r0); }
      if(T>=tQ45) ecrire(c,'45',120,360,58*zoom(T,tQ45,.4),CRAIE.blanc);
      if(T>=tNoe){ bocalBilles(c,350,310,170,200,rep&&T>=tS27?27:0,{z:zoom(T,tNoe,.4)}); ecrire(c,'Noé',350,60,50,CRAIE.r1); }
      if(T>=tQ18&&!(rep&&T>=tS27)) ecrire(c,'18 de moins',350,360,42*zoom(T,tQ18,.4),CRAIE.faux);
      if(rep&&T>=tS27) ecrire(c,'27',350,360,58*zoom(T,tS27,.4),CRAIE.ok);
      if(!rep){ if(T>=tEux){ bandeauE(c,240,470,380,86,zoom(T,tEux,.4)); ecrire(c,'à eux deux : ?',240,470,50*zoom(T,tEux,.4),CRAIE.jaune); } }
      else { if(T>=tS45) formuleE(c,T,240,480,['45','−','18','=','27'],[tS45,tSMoins,tS18,tS27,tS27],56,[CRAIE.blanc,CRAIE.blanc,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
        if(T>=tS45b){ bandeauE(c,240,620,440,96,1); formuleE(c,T,240,620,['45','+','27','=','72'],[tS45b,tSPlus,tS27b,tS72,tS72],60); } }
      tab.maj(); return; }
    if(T>=q1){ /* question 1 : les tulipes */
      const rep=T>=r1;
      c.fillStyle='rgba(81,207,102,.18)'; c.fillRect(0,0,480,720);
      if(T>=tJardin) for(let i=0;i<6;i++) tulipeE(c,50+i*76,240,50+i*76+(i%2?8:-8),130,['#ff6b6b','#fcc419','#e64980','#ff922b','#be4bdb','#ff6b6b'][i],zoom(T,tJardin+i*.06,.4));
      if(T>=tQ50){ bandeauE(c,240,300,330,80,zoom(T,tQ50,.4)); ecrire(c,'50 tulipes',240,300,54*zoom(T,tQ50,.4),CRAIE.blanc); }
      if(T>=tQ15) ecrire(c,"j'en cueille 15",240,385,50*zoom(T,tQ15,.4),ROUGE);
      if(T>=tQ20) ecrire(c,"j'en plante 20",240,460,50*zoom(T,tQ20,.4),VERT);
      if(!rep){ if(T>=tQCombien) ecrire(c,'?',240,590,120*zoom(T,tQCombien,.5),CRAIE.jaune); }
      else { if(T>=tR50){ pastille(c,'1',50,560,CRAIE.r0); formuleE(c,T,270,560,['50','−','15','=','35'],[tR50,tRMoins,tR15,tR35,tR35],56,[CRAIE.blanc,CRAIE.blanc,ROUGE,CRAIE.blanc,CRAIE.ok]); }
        if(T>=tR35b){ pastille(c,'2',50,660,CRAIE.r1); formuleE(c,T,270,660,['35','+','20','=','55'],[tR35b,tRPlus,tR20,tR55,tR55],56,[CRAIE.blanc,CRAIE.blanc,VERT,CRAIE.blanc,CRAIE.ok]); } }
      tab.maj(); return; }
    /* le bus */
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); routeE(c,520);
    if(T<e1){ busE(c,430,540,700,'#fcc419',zoom(T,tBus,.4)); if(T>=t34) tetes(c,430,540,700,12);
      if(T>=t34){ bandeauE(c,430,80,400,90,zoom(T,t34,.4)); ecrire(c,'34 passagers',430,80,58*zoom(T,t34,.4),CRAIE.jaune); }
      if(T>=tArret) arretBusE(c,960,520,300);
      if(T>=t12){ bandeauE(c,250,640,360,80,zoom(T,t12,.4)); ecrire(c,'12 descendent',250,640,48*zoom(T,t12,.4),ROUGE); }
      if(T>=t8){ bandeauE(c,690,640,340,80,zoom(T,t8,.4)); ecrire(c,'8 montent',690,640,48*zoom(T,t8,.4),VERT); }
      if(T>=tCombien0) ecrire(c,'?',960,120,120*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune);
      tab.maj(); return; }
    busE(c,300,300,440,'#fcc419',1); tetes(c,300,300,440,T<e2?9:(T>=t2Huit?10:7));
    if(T<e2){ /* étape 1 : 12 descendent */
      bandeauE(c,770,80,340,96,1); pastille(c,'1',650,80,CRAIE.r0); ecrire(c,'Étape 1',700,80,56,CRAIE.r0,'left');
      if(T>=t1Douze){ rangee(c,T,12,90,75,500,.45,t1Douze,-60); bandeauE(c,850,260,380,86,zoom(T,t1Douze,.4)); ecrire(c,'12 descendent',850,260,44*zoom(T,t1Douze,.4),ROUGE); }
      if(T>=t1TQ){ bandeauE(c,528,640,520,96,1); formuleE(c,T,528,640,['34','−','12','=','22'],[t1TQ,t1Moins,t1Douze2,t1VD,t1VD],66,[CRAIE.blanc,CRAIE.blanc,ROUGE,CRAIE.blanc,CRAIE.ok]); }
    } else if(T<re){ /* étape 2 : 8 montent */
      bandeauE(c,770,80,340,96,1); pastille(c,'2',650,80,CRAIE.r1); ecrire(c,'Étape 2',700,80,56,CRAIE.r1,'left');
      if(T>=t2Huit){ for(let i=0;i<8;i++){ const u=entreE(T,t2Huit+i*.08,t2Huit+i*.08+.9); c.save(); c.globalAlpha=1-u*.85; enfantE(c,560+i*60-u*120,500,.45,{k:i+2,T}); c.restore(); }
        bandeauE(c,860,260,330,86,zoom(T,t2Huit,.4)); ecrire(c,'8 montent',860,260,46*zoom(T,t2Huit,.4),VERT); }
      if(T>=t2VD){ bandeauE(c,528,640,520,96,1); formuleE(c,T,528,640,['22','+','8','=','30'],[t2VD,t2Plus,t2Huit2,t2Trente,t2Trente],66,[CRAIE.blanc,CRAIE.blanc,VERT,CRAIE.blanc,CRAIE.ok]); }
    } else { /* le résultat */
      if(T>=t3Trente){ bandeauE(c,780,200,400,100,zoom(T,t3Trente,.4)); ecrire(c,'30 passagers',780,200,58*zoom(T,t3Trente,.4),CRAIE.ok); }
      if(T>=t3Etape){ pastille(c,'1',300,470,CRAIE.r0); ecrire(c,'34 − 12 = 22',360,470,56*zoom(T,t3Etape,.4),CRAIE.blanc,'left'); }
      if(T>=t3Ordre){ pastille(c,'2',300,590,CRAIE.r1); ecrire(c,'22 + 8 = 30',360,590,56*zoom(T,t3Ordre,.4),CRAIE.blanc,'left'); }
    }
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('Combien de tulipes ?',[tQCombien,tQCombien+.55,tQCombien+.7,tQCombien+.7])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['85',tqa('A'),tqa('quatre-vingt-cinq')],['45',tqa('B'),tqa('quarante-cinq')],['55',tqa('C'),tqa('cinquante-cinq')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('55 tulipes',[tR55,tR55])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[phraseE('À eux deux ?',[tEux-.1,tEux,tEux+.1,tEux+.1])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['63',tqb('A'),tqb('soixante-trois')],['72',tqb('B'),tqb('soixante-douze')],['27',tqb('C'),tqb('vingt-sept')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('45 + 27 = 72',[tS45b,tSPlus,tS27b,tS72,tS72])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-etape2')-.3,'Une étape<br>à la fois');
  return { clips,FIN,titre:'Les passagers du bus',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,e1,e2,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t3Trente&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
