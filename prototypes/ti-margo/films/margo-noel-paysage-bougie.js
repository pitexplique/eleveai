/* ============================================================
   Ti Margo de NOËL — PAYSAGE « Une bougie en allume une autre » (CM2 → 6e, doubler), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-noel-bougie-paysage.json ; script : manim/noel-bougie/SCRIPT.md.
   Nuit de Noël, panne de courant : 1 000 fenêtres éteintes. Ti Margo allume la bougie de Mamie Rose ; chaque minute, chaque bougie en allume une autre.
   Q1 : au bout de 3 minutes ? A 6, B 8, C 4 → B. Q2 : combien de minutes pour 1 000 fenêtres ? A 10, B 1 000, C 100 → A.
   Inès (01-ines) et Mamie Rose (04-donner, 12-rose) ont leur propre voix : leurs instants de mots sont mis à l'échelle (motR).
   Pendant les questions, les dessins restent à gauche (x < 520), la carte est à droite. Ceinture jaune.
   ============================================================ */

FILMS['bougie']=function(outils){
  const NBSP=' ';
  const DUR={'00-nuit':9.295,'01-ines':7.416,'02-noir':5.415,'03-rose':6.395,'04-donner':6.323,'05-garder':8.79,'06-regle':10.405,
    '07-question':13.995,'07b-reponse':15.63,'08-monte':10.55,'09-question':16.465,'09b-reponse':17.22,'10-appris':8.62,
    '11-minuit':6.42,'12-rose':4.077,'13-lecon':9.455,'14-abonne':6.1};
  const clips=enchainer(.6,Object.keys(DUR),DUR,{'00-nuit':1.3,'01-ines':.9,'02-noir':.9,'03-rose':.7,'04-donner':.7,'05-garder':1.1,'06-regle':1.3,
    '07-question':8.4,'07b-reponse':1.5,'08-monte':1.3,'09-question':8.4,'09b-reponse':1.5,'10-appris':1.5,'11-minuit':.9,'12-rose':1.2,'13-lecon':2.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [nu,in_,no,ro,dn,ga,re,q1,r1,mo,q2,r2,ap,mi,ro2,le,f]=clips.map(x=>x[1]), FIN=+(f+DUR['14-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  /* les voix d'Inès et de Mamie Rose : mêmes mots, autre débit → instants remis à l'échelle de la vraie durée */
  const CL=(window.CUES||{})[VIDEO]||{};
  const motR=(clip,w,k=1)=>{ const l=CL[clip], e=DUR[clip]/(l[l.length-1][0]+.55); return A[clip]+(mot(clip,w,k)-A[clip])*e; };

  const deco=poserNuitN(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-nuit',w,k), tLa0=m0('La',2), tMille0=m0('Mille'), tPlus0=m0('plus');
  const tLigne1=motR('01-ines','ligne'), tMinuit1=motR('01-ines','minuit'), tRepare1=motR('01-ines','répare'), tElec1=motR('01-ines','électricienne');
  const m2=(w,k=1)=>mot('02-noir',w,k), tMille2=m2('Mille'), tNoir2=m2('noir'), tBougie2=m2('bougie');
  const m3=(w,k=1)=>mot('03-rose',w,k), tRose3=m3('Mamie'), tFroid3=m3('froid');
  const tFlamme4=motR('04-donner','flamme'), tMoins4=motR('04-donner','moins');
  const m5=(w,k=1)=>mot('05-garder',w,k), tFlamme5=m5('flamme'), tBrule5=m5('brûle'), tUne5=m5('une'), tDeux5=m5('deux');
  const m6=(w,k=1)=>mot('06-regle',w,k), tChaque6=m6('Chaque'), tChaque6b=m6('chaque',2), tVoisin6=m6('voisin'), tUne6=m6('Une',2), tDeux6=m6('deux'), tQuatre6=m6('quatre');
  const mq1=(w,k=1)=>mot('07-question',w,k), tTroisQ=mq1('trois'), tCombienQ=mq1('combien');
  const mr1=(w,k=1)=>mot('07b-reponse',w,k), tB1=mr1('B'), tHuitR=mr1('huit'), tDoubleR=mr1('double'), tDeuxR=mr1('Deux'), tQuatreR=mr1('quatre'),
    tQuatreR2=mr1('Quatre',2), tHuitR2=mr1('huit',2), tSixR=mr1('Six'), tAjouterR=mr1('ajouter'), tPasR=mr1('pas');
  const m8=(w,k=1)=>mot('08-monte',w,k), tSeize=m8('Seize'), tTrente=m8('Trente-deux'), tSoixante=m8('Soixante-quatre'), tRallument=m8('rallument');
  const mq2=(w,k=1)=>mot('09-question',w,k), tMilleQ2=mq2('mille'), tCombienQ2=mq2('combien');
  const mr2=(w,k=1)=>mot('09b-reponse',w,k), tA2=mr2('A'), tDixR2=mr2('dix'), t128=mr2('Cent'), t256=mr2('deux'), t512=mr2('cinq'), tDixieme=mr2('dixième'),
    t1024=mr2('mille'), tPlusR2=mr2('Plus'), tUneR2=mr2('Une'), tFalluR2=mr2('mille',3), tSeizeR2=mr2('seize');
  const mA=(w,k=1)=>mot('10-appris',w,k), tChacunA=mA('chacun'), tDoubleA=mA('double'), tUnA=mA('un'), tDeuxA=mA('deux'), tQuatreA=mA('quatre'), tHuitA=mA('huit'), tGranditA=mA('grandit');
  const m11=(w,k=1)=>mot('11-minuit',w,k), tMinuit11=m11('minuit'), tRevient11=m11('revient'), tPersonne11=m11('personne');
  const mL=(w,k=1)=>mot('13-lecon',w,k), tUneL=mL('Une'), tAllumerL=mL('allumer'), tJoieL=mL('joie'), tCeL=mL('Ce'), tDonnerL=mL('donner');
  const finTitre=tLa0-.08;
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffc078';
  const nuitFond=(c)=>{ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#0a1330'); g.addColorStop(1,'#1b2b55'); c.fillStyle=g; c.fillRect(-130,-20,1320,760); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=le){ /* 13 : la leçon, sur le village qui brille (12/12 HD : sans lune, elle chevauchait « donner ») */
      cielNoelN(c,T,{lueur:.8,lune:0}); villageN(c,T,{electrique:.35,bougies:64});
      c.fillStyle='rgba(5,10,30,.55)'; c.fillRect(-130,40,1320,300);
      if(T<tCeL-.1){ cursiveN(c,'Une flamme ne perd rien',528,110,64,(T-tUneL)/.6); cursiveN(c,'à en allumer une autre.',528,195,64,(T-tAllumerL)/.6);
        cursiveN(c,'La joie non plus.',528,290,58,(T-tJoieL)/.6,'255,200,220'); }
      else { cursiveN(c,'Ce Noël, à qui vas-tu donner',528,140,60,(T-tCeL)/.6); cursiveN(c,`un peu de ta lumière${NBSP}?`,528,240,60,(T-tDonnerL)/.6); }
      tab.maj(); return; }
    if(T>=ro2){ /* 12 : Mamie Rose sourit */
      nuitFond(c); neigeN(c,T,{n:50}); fenetreRoseN(c,300,140,460,400,T,{lumiere:1,sourire:1,bougies:2}); tab.maj(); return; }
    if(T>=mi){ /* 11 : minuit, la lumière revient, les bougies restent */
      const el=douxE(entreE(T,tRevient11-.2,tRevient11+.8));
      cielNoelN(c,T,{lueur:.5+.4*el}); villageN(c,T,{electrique:.75*el,bougies:64});
      horlogeN(c,60,80,52,{z:zoom(T,tMinuit11,.4)});
      tab.maj(); return; }
    if(T>=ap){ /* 10 : ce que tu as appris */
      nuitFond(c); neigeN(c,T,{n:40,alpha:.5});
      ligneN(c,T,528,200,[['chacun donne',tChacunA,B],['à son tour',tChacunA+.4,B]],64);
      ligneN(c,T,528,320,[['on double',tDoubleA,OK],['(× 2)',tDoubleA,OK]],70);
      ligneN(c,T,528,440,[['1',tUnA,J],['→',tDeuxA,B],['2',tDeuxA,J],['→',tQuatreA,B],['4',tQuatreA,J],['→',tHuitA,B],['8',tHuitA,J],['…',tHuitA+.3,J]],76);
      ligneN(c,T,528,580,[['ça grandit',tGranditA,OR],[`très vite${NBSP}!`,tGranditA+.3,OR]],70);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=mo){ /* 08 : 16, 32, 64 : les fenêtres se rallument */
      const n=T>=tSoixante?64:T>=tTrente?32:T>=tSeize?16:8;
      cielNoelN(c,T,{lueur:n/90}); villageN(c,T,{bougies:n});
      const t=T>=tSoixante?tSoixante:T>=tTrente?tTrente:T>=tSeize?tSeize:-1;
      if(t>0) cartoucheN(c,`${n}${NBSP}bougies`,528,60,62,{z:zoom(T,t,.45)});
      tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=re){ /* 06 : la règle, puis 1 → 2 → 4 */
      nuitFond(c); neigeN(c,T,{n:50,alpha:.6});
      if(T>=tChaque6) cartoucheN(c,`Chaque minute${NBSP}:`,528,80,56,{z:zoom(T,tChaque6,.45)});
      ligneN(c,T,528,190,[['chaque bougie',tChaque6b,J],['en allume',tChaque6b+.6,B],['une autre',tVoisin6-.3,B]],58,980);
      const G=[[200,1,tUne6],[528,2,tDeux6],[860,4,tQuatre6]];
      G.forEach(([x,n,t],k)=>{ if(T>=t){ rangeeBougiesN(c,x,520,n,T,{h:90,pas:66,z:zoom(T,t,.4)}); ecrire(c,String(n),x,610,70*Math.min(1.08,zoom(T,t,.4)),J); }
        if(k>0&&T>=t) flecheFoisDeuxN(c,G[k-1][0]+90,400,x-110,{u:(T-t)/.4}); });
      tab.maj(); return; }
    if(T>=ro){ /* 03-05 : la fenêtre de Mamie Rose */
      nuitFond(c); neigeN(c,T,{n:50});
      const al=T>=ga?douxE(entreE(T,tFlamme5-.3,tFlamme5+.5)):0;
      if(T>=tRose3) cartoucheN(c,'Mamie Rose',528,40,46,{z:zoom(T,tRose3,.45)});
      fenetreRoseN(c,300,140,460,400,T,{lumiere:al,sourire:T>=tUne5?1:0,bougies:2,allumeeRose:al});
      if(T>=tUne5) ligneN(c,T,528,650,[[`1${NBSP}bougie`,tUne5,J],['→',tDeux5,B],[`2${NBSP}bougies`,tDeux5,OK]],62);
      tab.maj(); return; }
    if(T>=no){ /* 02 : 1 000 fenêtres dans le noir, une seule bougie */
      cielNoelN(c,T); villageN(c,T,{bougies:0}); voileN(c,.35);
      if(T>=tMille2) cartoucheN(c,`1${NBSP}000 fenêtres`,528,60,58,{z:zoom(T,tMille2,.45)});
      if(T>=tNoir2) ecrire(c,'dans le noir',528,140,48,'#dee2e6');
      if(T>=tBougie2){ bougieN(c,528,690,120,T,{allumee:entreE(T,tBougie2,tBougie2+.5)}); cartoucheN(c,'1',650,560,70,{z:zoom(T,tBougie2,.45)}); }
      tab.maj(); return; }
    if(T>=in_){ /* 01 : Inès répare la ligne ; jusqu'à minuit */
      cielNoelN(c,T); villageN(c,T,{bougies:0}); voileN(c,.3);
      poteauN(c,700,T,{etincelle:T>=tLigne1?1:0});
      inesN(c,470,700,.95,T,{parle:T<fin('01-ines')?1:0});
      if(T>=tMinuit1) horlogeN(c,60,80,52,{z:zoom(T,tMinuit1,.4)});
      if(T>=tElec1) cartoucheN(c,'Inès, électricienne',580,60,50,{z:zoom(T,tElec1,.45)});
      tab.maj(); return; }
    /* 00 : le village de Noël, puis tout s'éteint */
    const el=1-douxE(entreE(T,tPlus0-.1,tPlus0+.25));
    cielNoelN(c,T,{lueur:.4*el}); villageN(c,T,{electrique:el});
    if(T>=tMille0) cartoucheN(c,`1${NBSP}000 fenêtres`,528,60,58,{z:zoom(T,tMille0,.45)});
    tab.maj();
  }
  /* Q1 (à gauche) : une bougie, « au bout de 3 minutes », « ? bougies » ; réponse : 2 × 2 = 4, 4 × 2 = 8 ; 6, c'est + 2 */
  function question1(c,T){ nuitFond(c); neigeN(c,T,{n:30,alpha:.4});
    const enR=T>=r1, cx=215;
    if(!enR){ bougieN(c,cx,520,130,T,{graine:2});
      if(T>=tTroisQ) cartoucheN(c,`au bout de 3${NBSP}minutes`,cx,90,52,{z:zoom(T,tTroisQ,.45)});
      if(T>=tCombienQ) cartoucheN(c,`?${NBSP}bougies`,cx,640,60,{z:zoom(T,tCombienQ,.45)}); return; }
    ligneN(c,T,cx,70,[['on double',tDoubleR,OK],['(× 2)',tDoubleR,OK]],58,600);
    if(T>=tDeuxR){ ligneN(c,T,cx,170,[['2',tDeuxR,J],['×',tDeuxR,B],['2',tDeuxR+.3,J],['=',tQuatreR,B],['4',tQuatreR,OK]],66,600); rangeeBougiesN(c,cx,290,4,T,{h:62,pas:56,z:zoom(T,tQuatreR,.4)}); }
    if(T>=tQuatreR2){ ligneN(c,T,cx,370,[['4',tQuatreR2,J],['×',tQuatreR2,B],['2',tQuatreR2+.3,J],['=',tHuitR2,B],['8',tHuitR2,OK]],66,600); rangeeBougiesN(c,cx,490,8,T,{h:58,pas:52,z:zoom(T,tHuitR2,.4)}); }
    if(T>=tSixR){ ligneN(c,T,cx,580,[['6',tSixR,RG],[':',tAjouterR,RG],['+',tAjouterR,RG],['2',tAjouterR,RG],['à chaque fois',tAjouterR+.3,RG]],52,600);
      ecrire(c,'on ne double pas',cx,660,44*Math.min(1.08,zoom(T,tPasR,.4)),RG); }
    else if(T>=tB1&&T<tDeuxR) ecrire(c,`8${NBSP}bougies`,cx,400,90*Math.min(1.08,zoom(T,tHuitR,.4)),OK);
  }
  /* Q2 (à gauche) : 1 000 fenêtres, ? minutes ; réponse : 128, 256, 512, 1 024 ; 1 024 > 1 000 ; une par une : 1 000 minutes, plus de 16 heures */
  function question2(c,T){ nuitFond(c); neigeN(c,T,{n:30,alpha:.4});
    const enR=T>=r2, cx=215;
    if(!enR){ if(T>=tMilleQ2){ cartoucheN(c,`1${NBSP}000 fenêtres`,cx,90,56,{z:zoom(T,tMilleQ2,.45)});
        for(let i=0;i<40;i++){ const x=cx-260+(i%10)*56, y=200+Math.floor(i/10)*70; c.fillStyle='#0d1530'; c.fillRect(x,y,34,46); c.strokeStyle='#e9ecef'; c.lineWidth=3; c.strokeRect(x,y,34,46); } }
      bougieN(c,cx,640,70,T,{graine:5});
      if(T>=tCombienQ2) cartoucheN(c,`?${NBSP}minutes`,cx+170,590,56,{z:zoom(T,tCombienQ2,.45)}); return; }
    if(T>=tDixR2) cartoucheN(c,`10${NBSP}minutes`,cx,62,56,{z:zoom(T,tDixR2,.45),fond:'#d3f9d8'});
    ligneN(c,T,cx,170,[['128',t128,J],['→',t256,B],['256',t256,J],['→',t512,B],['512',t512,J]],64,600);
    ligneN(c,T,cx,280,[['minute 10',tDixieme,B],[':',t1024,B],[`1${NBSP}024 bougies`,t1024,OK]],56,600);
    ligneN(c,T,cx,390,[[`1${NBSP}024`,tPlusR2,OK],['>',tPlusR2,B],[`1${NBSP}000 fenêtres`,tPlusR2+.3,B]],54,600);
    if(T>=tUneR2){ c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(cx-280,455); c.lineTo(cx+280,455); c.stroke(); }
    ligneN(c,T,cx,520,[['une par une',tUneR2,RG],[':',tFalluR2,RG],[`1${NBSP}000 minutes`,tFalluR2,RG]],52,600);
    ligneN(c,T,cx,620,[['= plus de',tSeizeR2-.2,RG],[`16${NBSP}heures`,tSeizeR2,RG]],52,600);
  }

  /* les questions : le texte de la carte suit les mots dits ; « trois » est écrit 3 */
  const P=(clip,txt,dits)=>{ const ts=dits.map(([w,k])=>mot(clip,w,k||1)); return [ts[0],ts[ts.length-1],txt,ts]; };
  const qa=dit('07-question'), qb=dit('09-question');
  qa(`Question${NBSP}!`);
  const phrase1=[P('07-question','Au bout de 3 minutes,',[['Au'],['bout'],['de'],['trois'],['minutes']]),qa.saute(5),qa('combien de bougies'),qa(`brillent dans le village${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`);
  const phrase2=[P('09-question',`Il y a 1${NBSP}000 fenêtres.`,[['Il'],['y'],['a'],['mille'],['mille'],['fenêtres']]),qb.saute(5),qb('Au bout de combien'),qb('de minutes tout le'),qb(`village brille-t-il${NBSP}?`)] /* 12/12 HD : coupe à la main, « village » restait seul */;
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('07-question',w,k)-q1, tqb=(w,k=1)=>mot('09-question',w,k)-q2;
  const questions=[
    { qc:'07-question',rc:'07b-reponse',finR:fin('07b-reponse')+.8,cpt:fin('07-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1.filter(x=>Array.isArray(x)),pause:pause1,
      choix:[['6',tqa('A'),tqa('six')],['8',tqa('B'),tqa('huit')],['4',tqa('C'),tqa('quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(`8${NBSP}bougies`,[tHuitR,tHuitR+.15])],suite:[] },
    { qc:'09-question',rc:'09b-reponse',finR:fin('09b-reponse')+.8,cpt:fin('09-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2.filter(x=>Array.isArray(x)),pause:pause2,
      choix:[[`10${NBSP}minutes`,tqb('A',2),tqb('dix')],[`1${NBSP}000 minutes`,tqb('B'),tqb('mille',2)],[`100${NBSP}minutes`,tqb('C'),tqb('cent')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`10${NBSP}minutes`,[tDixR2,tDixR2+.15])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,mi-.1,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSoixante+.6,'Une bougie<br>en allume<br>une autre');
  return { clips,FIN,titre:'Une bougie en allume une autre',ceinture:1,finTitre,groupes,finClip:'14-abonne',
    cuts:[finTitre,in_,no,ro,re,q1,r1,mo,q2,r2,ap,mi,ro2,le,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      deco.maj(T,{allumee:T<tPlus0||T>=tBougie2?1:0,guirlande:T<tPlus0||T>=tRevient11?1:0});
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<nu+1.4) g.salut(T-nu,1.4);
      else if(gros) g.ouvre();
      else if(T>=in_&&T<no) g.ouvre();
      else if(T>=no&&T<ro) T>=tBougie2?g.fier():g.oups();
      else if(dansQ) g.reflechit();
      else if(T>=ap&&T<mi) g.montre();
      else if(T>=mi&&T<le) g.fier();
      else if(T>=le&&T<f) g.ouvre();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
