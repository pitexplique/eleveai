/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 06 : « Les cadenas du serrurier » (micro ce1_entier_valeur_position), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-position-paysage.json.
   Chez Tom, le serrurier : un gros cadenas à code « 2 4 7 ». Les places c d u s'allument depuis la droite ; le 4 vaut 4 dizaines = 40 ;
   23 et 32 : les mêmes chiffres, pas à la même place (2 barres + 3 cubes, 3 barres + 2 cubes).
   Questions : dans 518, le 5 → C (500) ; dans 362, le chiffre des dizaines → B (le 6).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un cadenas à code : (x, y) = le centre du corps ; w ; chiffres ; zc[i] zoom de chaque chiffre ; lu[i] lueur ; rond[i] chiffre entouré ;
   cdu : lettres c d u sous le cadenas (cduZ[i] : zoom de chaque lettre, cduLu[i] : lueur) ; mots : écrire « centaines / dizaines / unités » */
function cadenasPos6pE(c,x,y,w,chiffres,{zc=[1,1,1],lu=[0,0,0],rond=[0,0,0],cdu=false,cduZ=[1,1,1],cduLu=[0,0,0],coulCh=[]}={}){
  const h=w*.62, pas=w*.29, ha=w*.3, n=chiffres.length, K=n===3?'cdu':'du', KC=n===3?[CRAIE.r2,CRAIE.r1,CRAIE.r0]:[CRAIE.r1,CRAIE.r0];
  c.strokeStyle='#adb5bd'; c.lineWidth=w*.07; c.beginPath(); c.moveTo(x-w*.3,y-h/2); c.lineTo(x-w*.3,y-h/2-ha+w*.3); c.arc(x,y-h/2-ha+w*.3,w*.3,Math.PI,0); c.lineTo(x+w*.3,y-h/2); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,w*.1); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x-w*.44,y-h*.42,w*.88,h*.08);
  for(let i=0;i<n;i++){ const cx=x+(i-(n-1)/2)*pas, mw=w*.23, mh=h*.64;
    if(lu[i]>0){ c.fillStyle=`rgba(255,255,255,${.75*lu[i]})`; c.beginPath(); c.roundRect(cx-mw/2-10,y-mh/2-10,mw+20,mh+20,14); c.fill(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(cx-mw/2,y-mh/2,mw,mh,10); c.fill(); c.stroke();
    c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=2; for(const dy of [-mh*.36,mh*.36]){ c.beginPath(); c.moveTo(cx-mw/2+6,y+dy); c.lineTo(cx+mw/2-6,y+dy); c.stroke(); }
    if((zc[i]??1)>0) ecrire(c,chiffres[i],cx,y+3,mh*.62*Math.min(1.12,zc[i]??1),coulCh[i]||'#212529');
    if(rond[i]>0){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.ellipse(cx,y,mw*.78*Math.min(1,rond[i]),mh*.64*Math.min(1,rond[i]),0,0,7); c.stroke(); }
    if(cdu&&(cduZ[i]??1)>0){ const l=cduLu[i]||0, yy=y+h/2+w*.13;
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.45*l})`; c.beginPath(); c.arc(cx,yy,w*.12,0,7); c.fill(); }
      ecrire(c,K[i],cx,yy,w*.2*Math.min(1.1,cduZ[i]),KC[i]); } } }
/* Tom, le serrurier : tablier de cuir ; (x, yBas) = les pieds */
function tomPos6pE(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-30,-120,24,120); c.fillRect(6,-120,24,120);
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-42,-235,84,125,18); c.fill();
  c.fillStyle='#8b5a2b'; c.beginPath(); c.roundRect(-34,-200,68,120,10); c.fill(); c.fillStyle='#6b4423'; c.fillRect(-20,-165,40,24);
  c.strokeStyle='#74c0fc'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-220); c.lineTo(-62,-150); c.moveTo(38,-220); c.lineTo(70,-170); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(-62,-146,12,0,7); c.arc(70,-166,12,0,7); c.fill();
  c.beginPath(); c.arc(0,-278,40,0,7); c.fill();
  c.fillStyle='#5c3d0a'; c.beginPath(); c.arc(0,-292,40,Math.PI*1.05,-.05); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-276,5,0,7); c.arc(14,-276,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-266,14,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Une clé suspendue : (x, y) = le crochet ; s ; coul */
function clePos6pE(c,x,y,s,coul){ c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+10*s); c.stroke();
  c.strokeStyle=coul; c.lineWidth=8*s; c.beginPath(); c.arc(x,y+26*s,15*s,0,7); c.stroke();
  c.beginPath(); c.moveTo(x,y+41*s); c.lineTo(x,y+92*s); c.moveTo(x,y+78*s); c.lineTo(x+14*s,y+78*s); c.moveTo(x,y+90*s); c.lineTo(x+10*s,y+90*s); c.stroke(); }

FILMS['position']=function(outils){
  const DUR={'00-accroche':10.925,'01-places':7.77,'02-valeur':6.925,'03-echange':8.91,'04-question':13.365,'04b-reponse':7.81,
    '05-question':14.33,'05b-reponse':9.03,'06-appris':7.71,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-places':1,'02-valeur':1,'03-echange':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pl,va,ch,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tTom0=m0('Tom'), tCadenas0=m0('cadenas'), tDeux0=m0('deux'), tQS0=m0('quarante-sept'), tChaque0=m0('chaque'), tChiffre0=m0('chiffre');
  const m1=(w,n=1)=>mot('01-places',w,n), tPlace1=m1('place'), tDroite1=m1('droite'), tUnites1=m1('unités'), tDizaines1=m1('dizaines'), tCentaines1=m1('centaines');
  const m2=(w,n=1)=>mot('02-valeur',w,n), tQuatre2=m2('quatre'), tDizaines2=m2('dizaines'), tQuatre2b=m2('quatre',2), tDizaines2b=m2('dizaines',2), tQuarante2=m2('quarante'), tPas2=m2('pas'), tQuatre2c=m2('quatre',3);
  const m3=(w,n=1)=>mot('03-echange',w,n), tVT3=m3('vingt-trois'), tTD3=m3('trente-deux'), tChiffres3=m3('chiffres'), tPlace3=m3('place'), tNombre3=m3('nombre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCinqQ=mq1('cinq'), tDHQ=mq1('dix-huit'), tCinqQ2=mq1('cinq',2);
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCentaines1r=mr1('centaines'), tCinq1b=mr1('cinq',2), tCentaines1b=mr1('centaines',2), tCinq1c=mr1('cinq',3), tCents1=mr1('cents');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ2=mq2('trois'), tSDQ2=mq2('soixante-deux'), tDizainesQ2=mq2('dizaines');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDroite2=mr2('droite'), tDeux2=mr2('deux'), tUnites2=mr2('unités'), tSix2=mr2('six'), tDizaines2r=mr2('dizaines'), tSix2b=mr2('six',2), tVaut2=mr2('vaut'), tSoixante2=mr2('soixante');
  const mA=(w,n=1)=>mot('06-appris',w,n), tChiffreA=mA('chiffre'), tCombienA=mA('combien'), tPlaceA=mA('place'), tVautA=mA('vaut'), tUnitesA=mA('unités'), tDizainesA=mA('dizaines'), tCentainesA=mA('centaines');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0, lis=(t0,t1,T)=>T>=t0&&T<t1?1:0;

  function boutique(c,T){
    c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,600,1056,120);
    c.fillStyle='#a9714b'; c.fillRect(30,40,430,250); c.fillStyle='#c98b4f'; c.fillRect(40,50,410,230);
    const CL=['#fab005','#adb5bd','#e67700','#868e96','#fcc419'];
    for(let j=0;j<2;j++) for(let i=0;i<6;i++){ c.fillStyle='#495057'; c.beginPath(); c.arc(80+i*66,70+j*110,5,0,7); c.fill(); clePos6pE(c,80+i*66,70+j*110,.85,CL[(i+j*3)%5]); }
    c.fillStyle='#8a5a3b'; c.fillRect(0,560,1056,50);
    if(T>=tTom0-.3) tomPos6pE(c,250,640,1.15);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      cadenasPos6pE(c,528,250,400,'247',{cdu:true,cduZ:[zz(T,tCentainesA),zz(T,tDizainesA),zz(T,tUnitesA)]});
      if(T>=tChiffreA) ecrire(c,'le chiffre →',380,560,60*zoom(T,tChiffreA,.4),CRAIE.blanc);
      if(T>=tCombienA) ecrire(c,'combien',720,560,60*zoom(T,tCombienA,.4),CRAIE.jaune);
      if(T>=tPlaceA) ecrire(c,'sa place →',380,660,60*zoom(T,tPlaceA,.4),CRAIE.blanc);
      if(T>=tVautA) ecrire(c,"ce qu'il vaut",740,660,60*zoom(T,tVautA,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q2){ /* 362 : quel chiffre aux dizaines ? */
      const rep=T>=r2;
      cadenasPos6pE(c,240,260,400,'362',{zc:[zz(T,tTroisQ2),zz(T,tSDQ2),zz(T,tSDQ2)],cdu:rep&&T>=tDroite2,
        cduZ:[0,zz(T,tDizaines2r),zz(T,tUnites2)],cduLu:[0,lis(tDizaines2r,tSix2b,T),lis(tUnites2,tSix2,T)],
        lu:[0,rep&&T>=tSix2?1:0,rep&&lis(tDeux2,tSix2,T)],coulCh:['#212529',rep&&T>=tSix2?'#e8590c':'#212529','#212529']});
      if(!rep&&T>=tDizainesQ2) ecrire(c,'les dizaines ?',240,520,60*zoom(T,tDizainesQ2,.4),'#ffa94d');
      if(rep&&T>=tDroite2&&T<tSix2b) ecrire(c,'← je pars de la droite',240,580,44*zoom(T,tDroite2,.4),CRAIE.jaune);
      if(rep&&T>=tSix2b){ bandeauE(c,240,640,440,96,entreE(T,tSix2b-.2,tSix2b+.1)); ecrire(c,'le 6 vaut',190,640,56,CRAIE.blanc);
        if(T>=tSoixante2) ecrire(c,'60',380,640,66*zoom(T,tSoixante2,.4),CRAIE.ok); }
      tab.maj(); return; }
    if(T>=q1){ /* 518 : que vaut le 5 ? */
      const rep=T>=r1;
      cadenasPos6pE(c,240,230,360,'518',{zc:[zz(T,tCinqQ),zz(T,tDHQ),zz(T,tDHQ)],rond:[T>=tCinqQ2?zoom(T,tCinqQ2,.5):0,0,0],
        cdu:rep&&T>=tCentaines1r-.3,cduLu:[rep&&T>=tCentaines1r?1:0,0,0],lu:[rep&&T>=tCentaines1r?1:0,0,0],coulCh:[rep?'#e8590c':'#212529']});
      if(!rep&&T>=tCinqQ2) ecrire(c,'le 5 vaut ?',240,470,64*zoom(T,tCinqQ2,.4),'#ffa94d');
      if(rep&&T>=tCinq1b) for(let k=0;k<5;k++){ const t=tCinq1b+k*.12; if(T>=t) plaqueCentE(c,52+k*94,550,8.8,zoom(T,t,.35),T>=tCents1?.5:0); }
      if(rep&&T>=tCentaines1b){ bandeauE(c,240,620,470,96,entreE(T,tCentaines1b-.2,tCentaines1b+.1)); ecrire(c,'5 centaines',170,620,52,CRAIE.r2);
        if(T>=tCinq1c){ ecrire(c,'=',345,620,56,CRAIE.blanc); ecrire(c,'500',420,620,62*zoom(T,tCinq1c,.4),CRAIE.ok); } }
      tab.maj(); return; }
    if(T>=ch){ /* 23 et 32 */
      cadenasPos6pE(c,270,230,280,'23',{zc:[zz(T,tVT3),zz(T,tVT3)],lu:[lis(tChiffres3,tPlace3,T),lis(tChiffres3,tPlace3,T)]});
      cadenasPos6pE(c,790,230,280,'32',{zc:[zz(T,tTD3),zz(T,tTD3)],lu:[lis(tChiffres3,tPlace3,T),lis(tChiffres3,tPlace3,T)]});
      if(T>=tVT3){ for(let k=0;k<2;k++) barreDixE(c,170+k*60,640,34,zoom(T,tVT3+k*.1,.35)); for(let k=0;k<3;k++) cubeUniteE(c,300+k*50,640,34,zoom(T,tVT3+.3+k*.1,.35)); }
      if(T>=tTD3){ for(let k=0;k<3;k++) barreDixE(c,670+k*60,640,34,zoom(T,tTD3+k*.1,.35)); for(let k=0;k<2;k++) cubeUniteE(c,860+k*50,640,34,zoom(T,tTD3+.3+k*.1,.35)); }
      if(T>=tNombre3) ecrire(c,'pas le même nombre !',528,692,58*zoom(T,tNombre3,.4),'#ffa94d');
      tab.maj(); return; }
    if(T>=va){ /* le 4 vaut 4 dizaines = 40 */
      cadenasPos6pE(c,528,280,420,'247',{cdu:true,cduLu:[0,1,0],lu:[0,T>=tQuatre2?1:0,0],coulCh:['#212529',T>=tQuatre2?'#e8590c':'#212529']});
      for(let k=0;k<4;k++){ const t=tQuatre2b+k*.12; if(T>=t) barreDixE(c,90+k*56,705,26,zoom(T,t,.35),T>=tQuarante2?.5:0); }
      if(T>=tQuatre2b){ bandeauE(c,690,580,560,96,entreE(T,tQuatre2b-.2,tQuatre2b+.1)); ecrire(c,'4 dizaines',620,580,62,CRAIE.r1);
        if(T>=tQuarante2){ ecrire(c,'=',800,580,62,CRAIE.blanc); ecrire(c,'40',890,580,72*zoom(T,tQuarante2,.4),CRAIE.ok); } }
      if(T>=tPas2){ ecrire(c,'pas 4 !',690,680,64*zoom(T,tPas2,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T>=pl){ /* les places, depuis la droite */
      cadenasPos6pE(c,528,300,460,'247',{cdu:true,cduZ:[zz(T,tCentaines1),zz(T,tDizaines1),zz(T,tUnites1)],
        cduLu:[lis(tCentaines1,pl+99,T),lis(tDizaines1,tCentaines1,T),lis(tUnites1,tDizaines1,T)],lu:[lis(tCentaines1,pl+99,T),lis(tDizaines1,tCentaines1,T),lis(tUnites1,tDizaines1,T)]});
      if(T>=tDroite1&&T<tUnites1){ c.strokeStyle=CRAIE.jaune; c.lineWidth=8; c.beginPath(); c.moveTo(960,640); c.lineTo(700,640); c.stroke(); ecrire(c,'droite',960,600,40,CRAIE.jaune); }
      const motP=T>=tCentaines1?['c : centaines',CRAIE.r2,tCentaines1]:T>=tDizaines1?['d : dizaines',CRAIE.r1,tDizaines1]:T>=tUnites1?['u : unités',CRAIE.r0,tUnites1]:null;
      if(motP) ecrire(c,motP[0],528,655,76*zoom(T,motP[2],.4),motP[1]);
      tab.maj(); return; }

    /* la boutique du serrurier */
    boutique(c,T);
    if(T>=tCadenas0) cadenasPos6pE(c,770,300,420,'247',{zc:[zz(T,tDeux0),zz(T,tQS0),zz(T,tQS0)],lu:T>=tChiffre0?[.6,.6,.6]:[0,0,0]});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('Dans 518, que vaut le 5 ?',[mq1('Dans'),tDHQ,mq1('que'),mq1('vaut'),mq1('le'),tCinqQ2,tCinqQ2])]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE('Dans 362, quel chiffre est à la place des dizaines ?',[mq2('Dans'),tSDQ2,mq2('quel'),mq2('chiffre'),mq2('est'),mq2('à'),mq2('la'),mq2('place'),mq2('des'),tDizainesQ2,tDizainesQ2])]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['50',tqa('A'),tqa('cinquante')],['5',tqa('B'),tqa('cinq',3)],['500',tqa('C'),tqa('cents')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('5 centaines = 500',[tCinq1b,tCentaines1b,tCinq1c,tCents1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le 2',tqb('A'),tqb('deux')],['le 6',tqb('B'),tqb('six')],['le 3',tqb('C'),tqb('trois',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('le 6 vaut 60',[tSix2b,tSix2b,tVaut2,tSoixante2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-valeur')-.4,'La place<br>du chiffre');
  return { clips,FIN,titre:'Les cadenas du serrurier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pl,va,ch,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=va&&T<ch)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
