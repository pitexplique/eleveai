/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 13 : « Les défis de la pâtissière » (micro ce1_entier_defi), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-defi-paysage.json.
   Mei, la pâtissière, a trois biscuits-chiffres 4, 7, 2 : le plus grand nombre, c'est 742 (le plus grand chiffre aux centaines) ;
   le plus petit, 247.
   Questions : avec 1, 8 et 5, le plus grand nombre → A (851) ; 3 centaines, 0 dizaine, 6 unités → C (306, le zéro garde la place).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ⚠ Dans la question 2, « a » (« le nombre de macarons a trois centaines ») compte comme un « A » : le choix A est le 2e « A ».
   ============================================================ */

/* Mei, la pâtissière : veste blanche, tablier rose, toque ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function patissiereEx13E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#495057'; for(const v of [-225,-195,-165]){ c.beginPath(); c.arc(-14,v,4,0,7); c.arc(14,v,4,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.roundRect(-38,-160,76,115,[4,4,18,18]); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-292,37,Math.PI,2*Math.PI); c.fill(); c.fillRect(-37,-292,12,30); c.fillRect(25,-292,12,30);
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-345,64,38,6); c.fill(); c.stroke();
  for(const u of [-22,0,22]){ c.beginPath(); c.arc(u,-352,22,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un biscuit rond avec un chiffre en chocolat (centre, rayon) */
function biscuitChiffrePEx13E(c,x,y,r,d,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(0,0,r*1.35,0,7); c.fill(); }
  c.fillStyle='#e8a15c'; c.strokeStyle='#a0522d'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(160,82,45,.4)'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r*.8,0,7); c.stroke();
  ecrire(c,d,0,r*.06,r*1.25,'#5c2d0e'); c.restore(); }
/* Le tableau C D U : trois cases (x = le milieu de la case D, y = le milieu des cases) */
function cduPEx13E(c,x,y,{w=130,h=140,lu=[0,0,0]}={}){ const K=['C','D','U'], CO=['#ff8787','#74c0fc','#69db7c'];
  K.forEach((k,i)=>{ const cx=x+(i-1)*w;
    if(lu[i]>0){ c.fillStyle=`rgba(255,212,59,${.45*lu[i]})`; c.beginPath(); c.roundRect(cx-w/2-6,y-h/2-6,w+12,h+12,16); c.fill(); }
    c.fillStyle='rgba(33,37,41,.85)'; c.strokeStyle=CO[i]; c.lineWidth=5; c.beginPath(); c.roundRect(cx-w/2+4,y-h/2,w-8,h,14); c.fill(); c.stroke();
    ecrire(c,k,cx,y-h/2-30,46,CO[i]); }); }
/* La vitrine : trois gâteaux sur une étagère (fond de la pâtisserie) */
function vitrineEx13E(c){ c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720); c.fillStyle='#f3d9fa'; c.fillRect(0,0,1056,30);
  c.fillStyle='#e9c46a'; c.fillRect(0,640,1056,80); c.fillStyle='#d9a066'; c.fillRect(870,570,186,70); c.fillStyle='#b07a45'; c.fillRect(870,566,186,10);
  gateauCraie(c,962,566,170); }
/* un nombre de 3 chiffres dans un rond (le texte tient dans le rond) */
function rond3Ex13E(c,txt,x,y,r,{z=1,coul=CRAIE.ok}={}){ if(z<=0) return; rondNombreE(c,'',x,y,r,{z,coul}); const k=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.scale(k,k); ecrire(c,txt,0,r*.08,r*.85,coul); c.restore(); }

FILMS['defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.255,'01-reflechir':8.16,'02-reponse':5.025,'03-petit':5.995,'04-question':15.775,'04b-reponse':7.19,
    '05-question':18.58,'05b-reponse':9.43,'06-appris':8.06,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-reflechir':1.2,'02-reponse':1.2,'03-petit':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rf,rp,pt,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMei0=m0('Mei'), tDefis0=m0('défis'), tBisc0=m0('biscuits-chiffres'), tQuatre0=m0('quatre'), tSept0=m0('sept'), tDeux0=m0('deux'), tGrand0=m0('grand');
  const m1=(w,n=1)=>mot('01-reflechir',w,n), tCent1=m1('centaines'), tGrand1=m1('grand'), tSept1=m1('sept'), tQuatre1=m1('quatre'), tDeux1=m1('deux');
  const m2=(w,n=1)=>mot('02-reponse',w,n), tSept2=m2('Sept'), tQD2=m2('quarante-deux'), tGrand2=m2('grand');
  const m3=(w,n=1)=>mot('03-petit',w,n), tPetit3=m3('petit'), tPetit3b=m3('petit',2), tDeux3=m3('deux'), tQS3=m3('quarante-sept');
  const mq1=(w,n=1)=>mot('04-question',w,n), tUnQ=mq1('un'), tHuitQ=mq1('huit'), tCinqQ=mq1('cinq'), tGrandQ=mq1('grand');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tHuit1=mr1('huit'), tCinq1=mr1('cinq'), tUn1=mr1('un'), tUn1b=mr1('un',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tMacQ2=mq2('macarons'), tCentQ2=mq2('centaines'), tDizQ2=mq2('dizaine'), tUnitQ2=mq2('unités');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tTrois2=mr2('Trois'), tZero2=mr2('zéro'), tSix2=mr2('six'), tSix2b=mr2('six',2), tZero2b=mr2('zéro',2), tPlace2=mr2('place');
  const mA=(w,n=1)=>mot('06-appris',w,n), tGrandA=mA('grand',2), tCentA=mA('centaines'), tChaqueA=mA('Chaque'), tPlaceA=mA('place');
  const finTitre=tMei0-.08;

  /* les cases C D U de l'explication (grand format) */
  const CX=600, CY=450, CW=170;
  const caseX=i=>CX+(i-1)*CW;
  const BIS=[['4',tQuatre0],['7',tSept0],['2',tDeux0]], BX=i=>420+i*180, BY=230;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tGrandA) ecrire(c,'le plus grand chiffre',528,200,78*zoom(T,tGrandA,.4),'#ffa94d');
      if(T>=tCentA) ecrire(c,'aux centaines',528,290,78*zoom(T,tCentA,.4),'#ffa94d');
      if(T>=tChaqueA) ecrire(c,'chaque chiffre vaut',528,450,78*zoom(T,tChaqueA,.4),CRAIE.ok);
      if(T>=tPlaceA) ecrire(c,'selon sa place',528,540,78*zoom(T,tPlaceA,.4),CRAIE.ok);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la boîte de macarons mystère */
      c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720);
      if(T>=tMacQ2-.3){ const u=zoom(T,tMacQ2-.3,.45); c.save(); c.translate(240,220); c.scale(Math.min(1.05,u),Math.min(1.05,u));
        c.fillStyle='#fcc2d7'; c.strokeStyle='#c2255c'; c.lineWidth=6; c.beginPath(); c.roundRect(-190,-110,380,220,22); c.fill(); c.stroke();
        c.fillStyle='#e64980'; c.fillRect(-14,-110,28,220); c.fillRect(-190,-14,380,28);
        for(const [mx,col] of [[-120,'#b2f2bb'],[120,'#d0bfff']]){ c.fillStyle=col; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.ellipse(mx,-150,46,22,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(mx-44,-154,88,8); }
        c.restore(); }
      const vu=T>=r2&&T>=tSix2b;
      if(T>=tMacQ2){ if(vu) rond3Ex13E(c,'306',240,220,80,{z:zoom(T,tSix2b,.5)}); else rondNombreE(c,'?',240,220,70,{z:zoom(T,tMacQ2,.5),coul:'#e67700'}); }
      if(T<r2){
        if(T>=tCentQ2) ecrire(c,'3 centaines',240,450,58*zoom(T,tCentQ2,.4),'#c92a2a');
        if(T>=tDizQ2) ecrire(c,'0 dizaine',240,540,58*zoom(T,tDizQ2,.4),'#1864ab');
        if(T>=tUnitQ2) ecrire(c,'6 unités',240,630,58*zoom(T,tUnitQ2,.4),'#2b8a3e'); }
      else { const cl=T>=tZero2b?.5+.5*Math.sin((T-tZero2b)*5):0;
        cduPEx13E(c,240,480,{w:142,h:140,lu:[0,cl,0]});
        [['3',tTrois2],['0',tZero2],['6',tSix2]].forEach(([d,t],i)=>{ if(T>=t) ecrire(c,d,240+(i-1)*142,484,100*zoom(T,t,.4),i===1?CRAIE.jaune:CRAIE.blanc); });
        if(T>=tZero2b){ ecrire(c,'le 0 garde',240,598,52*zoom(T,tZero2b,.4),'#d9480f'); if(T>=tPlace2) ecrire(c,'la place',240,670,52*zoom(T,tPlace2,.4),'#d9480f'); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 1, 8, 5 */
      c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720);
      const D=[['1',tUnQ],['8',tHuitQ],['5',tCinqQ]], dest=[2,0,1], tR=[tUn1,tHuit1,tCinq1];
      cduPEx13E(c,240,470,{w:142,h:150});
      D.forEach(([d,t],i)=>{ if(T<t) return; let x=95+i*145, y=230;
        if(T>=r1&&T>=tR[i]-.5){ const u=douxE(entreE(T,tR[i]-.5,tR[i])); x+=(240+(dest[i]-1)*142-x)*u; y+=(470-y)*u; }
        biscuitChiffrePEx13E(c,x,y,68,d,{z:zoom(T,t,.45)}); });
      if(T>=tGrandQ&&T<r1) ecrire(c,'le plus grand ?',245,90,54*zoom(T,tGrandQ,.4),'#d9480f');
      if(T>=r1&&T>=tUn1b){ bandeauE(c,240,640,300,96,1); ecrire(c,'851',240,642,80*zoom(T,tUn1b,.4),CRAIE.ok); }
      tab.maj(); return; }

    /* la pâtisserie : Mei, ses biscuits-chiffres, puis les cases C D U */
    vitrineEx13E(c);
    if(T>=tMei0-.3) patissiereEx13E(c,150,660,1.25,{T,tend:T>=tBisc0?1:0});
    /* chaque biscuit : d'abord en haut, puis dans sa case (le plus grand : 7 4 2 ; le plus petit : 2 4 7) */
    const placeG={'7':0,'4':1,'2':2}, placeP={'2':0,'4':1,'7':2};
    const tG={'7':tSept1,'4':tQuatre1,'2':tDeux1};
    if(T>=rf) cduPEx13E(c,CX,CY,{w:CW,h:170,lu:[T>=tCent1&&T<tSept1+.6?.8:0,0,0]});
    BIS.forEach(([d,t],i)=>{ if(T<t) return; let x=BX(i), y=BY;
      if(T>=rf){ const u=douxE(entreE(T,tG[d]-.5,tG[d])); x+=(caseX(placeG[d])-x)*u; y+=(CY-y)*u; }
      if(T>=pt){ const v=douxE(entreE(T,tPetit3b-.2,tDeux3)); x+=(caseX(placeP[d])-x)*v; y+=(d==='7'?-1:d==='2'?1:0)*150*Math.sin(Math.PI*v); }
      biscuitChiffrePEx13E(c,x,y,72,d,{z:zoom(T,t,.45)}); });
    if(T>=tGrand0&&T<rf) ecrire(c,'le plus grand nombre ?',580,90,62*zoom(T,tGrand0,.4),'#c2255c');
    if(T>=rf&&T<rp&&T>=tGrand1) ecrire(c,'le plus grand chiffre aux centaines',540,90,48*zoom(T,tGrand1,.4),'#c2255c');
    if(T>=rp&&T<pt&&T>=tQD2){ bandeauE(c,CX,610,360,100,1); ecrire(c,'742',CX,612,84*zoom(T,tQD2,.4),CRAIE.ok); }
    if(T>=rp&&T<pt&&T>=tGrand2) ecrire(c,'le plus grand !',580,90,56*zoom(T,tGrand2,.4),'#2b8a3e');
    if(T>=pt&&T>=tPetit3) ecrire(c,'et le plus petit ?',580,90,56*zoom(T,tPetit3,.4),'#1864ab');
    if(T>=pt&&T>=tQS3){ bandeauE(c,CX,610,360,100,1); ecrire(c,'247',CX,612,84*zoom(T,tQS3,.4),'#74c0fc'); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE('Avec 1, 8 et 5,',[mq1('Avec'),tUnQ,tHuitQ,mq1('et'),tCinqQ]),phraseE('quel est le plus grand nombre ?',[mq1('quel'),mq1('est'),mq1('le'),mq1('plus'),tGrandQ,mq1('nombre'),mq1('nombre')])];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const phrase2=[phraseE(`3${NBSP}centaines, 0${NBSP}dizaine, 6${NBSP}unités${NBSP}:`,[tCentQ2,tDizQ2,tUnitQ2]),phraseE('quel est ce nombre ?',[mq2('Quel'),mq2('est'),mq2('ce'),mq2('nombre',2),mq2('nombre',2)])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['851',tqa('A'),tqa('un',2)],['158',tqa('B'),tqa('cinquante-huit')],['581',tqa('C'),tqa('quatre-vingt-un')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE(`8, puis 5, puis 1${NBSP}: 851.`,[tHuit1,mr1('puis'),tCinq1,mr1('puis',2),tUn1,tUn1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['360',tqb('A',2),tqb('soixante')],['36',tqb('B'),tqb('trente-six')],['306',tqb('C'),tqb('six',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`306${NBSP}: le zéro garde la place${NBSP}!`,[tSix2b,mr2('Le'),tZero2b,mr2('garde'),mr2('la'),tPlace2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-reponse')-.3,'Le plus grand<br>nombre ?');
  return { clips,FIN,titre:'Les défis de la pâtissière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,rf,rp,pt,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=rp&&T<pt)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
