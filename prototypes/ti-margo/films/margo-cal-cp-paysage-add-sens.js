/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 01 : « Les pommes du verger » (micro cp_add_sens), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-sens-paysage.json.
   4 pommes dans mon panier, mon amie m'en donne 3 : ajouter, c'est réunir ; 4 + 3 = 7.
   Questions : 5 canards nagent, 2 arrivent → B (7) ; 2 billes rouges + 6 bleues, quel calcul → C (2 + 6), puis 6 + 2 = 8 aussi.
   Ceinture blanche. ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['add-sens']=function(outils){
  const DUR={'00-accroche':11.075,'01-reunir':7,'02-signe':4.735,'03-calcul':4.615,'04-question':14.68,'04b-reponse':7.515,
    '05-question':18.34,'05b-reponse':10.53,'06-appris':8.235,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-reunir':.8,'02-signe':.6,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,si,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tPanier0=m0('panier'), tQuatre0=m0('quatre'), tAmie=m0('amie'), tTrois0=m0('trois'), tCombien0=m0('Combien');
  const mR=(w,n=1)=>mot('01-reunir',w,n), tReunir=mR('réunir'), tRejoignent=mR('rejoignent');
  const mS=(w,n=1)=>mot('02-signe',w,n), tSigne=mS('plus'), tQuatreS=mS('Quatre'), tPlusS=mS('plus',2), tTroisS=mS('trois');
  const mC=(w,n=1)=>mot('03-calcul',w,n), tTout=mC('tout'), tSept1=mC('sept'), tQuatreC=mC('Quatre'), tPlusC=mC('plus'), tTroisC=mC('trois'), tSeptC=mC('sept',2), tSept3=mC('sept',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCinqQ=mq1('Cinq'), tDeuxQ=mq1('Deux'), tArrivent=mq1('arrivent'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tRejoint1=mr1('rejoignent'), tCinq1=mr1('Cinq',2), tPlus1=mr1('plus'), tDeux1=mr1('deux',2), tSept1R=mr1('sept');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBocal=mq2('bocal'), tRouges=mq2('rouges'), tSixQ=mq2('six'), tBleues=mq2('bleues'), tQuel=mq2('Quel');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tEcris=mr2("j'écris"), tDeux2=mr2('Deux'), tPlus2=mr2('plus',2), tSix2=mr2('six'), tHuit2=mr2('huit'),
    tSix2b=mr2('six',2), tPlus2b=mr2('plus',3), tDeux2b=mr2('deux',2), tHuit2b=mr2('huit',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tAjouter=mA('Ajouter'), tEcrisA=mA("J'écris"), tDans=mA('Dans');
  const finTitre=tJe-.08;

  /* ---- l'histoire : le panier (4 pommes), mon amie (3 pommes), les 3 rejoignent les 4 ---- */
  const PX=330, PY=660, PW=480;
  const DANS=[[170,420],[280,410],[390,410],[500,420],[225,322],[335,312],[445,322]];
  const AMIE=[790,700], MAINS=[[900,515],[985,515],[942,440]];
  const R=56;
  function decor(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); soleilMatinE(c,960,80,55,1);
    herbeE(c,560); pommierCraie(c,640,560,.62); pommierCraie(c,90,560,.55);
    [[600,330],[690,300],[560,280],[55,330],[120,300]].forEach(([x,y])=>pommeE(c,x,y,20)); }
  function histoire(c,T){
    decor(c,T);
    if(T>=tAmie-.7){ const u=douxE(entreE(T,tAmie-.7,tAmie+.3)); enfantE(c,1150+(AMIE[0]-1150)*u,AMIE[1],1.45,{k:1,bras:.55,T}); }
    panierE(c,PX,PY,PW);
    DANS.forEach(([x,y],k)=>{
      if(k<4){ if(T<tQuatre0+k*.12) return; pommeE(c,x,y,R,T>=re?1:zoom(T,tQuatre0+k*.12,.4),T>=tQuatre0&&T<tQuatre0+.9?.5:0); return; }
      const j=k-4, t=tRejoignent+j*.25; if(T<tAmie-.7) return;
      const u0=douxE(entreE(T,tAmie-.7,tAmie+.3)), dx=(1150-AMIE[0])*(1-u0);
      const p=T<t?[MAINS[j][0]+dx,MAINS[j][1]]:sautE(MAINS[j],[x,y],entreE(T,t,t+.7),150);
      pommeE(c,p[0],p[1],R,1,(T>=tTrois0&&T<tTrois0+.9)||(T>=t&&T<t+1.2)?.6:0); });
    if(T<re){
      if(T>=tQuatre0) rondNombreE(c,'4',PX,PY+20,48,{z:zoom(T,tQuatre0,.5)});
      if(T>=tTrois0) rondNombreE(c,'3',942,330,48,{z:zoom(T,tTrois0,.5),coul:CRAIE.ok});
      if(T>=tCombien0) rondNombreE(c,'?',650,300,70,{z:zoom(T,tCombien0,.5),coul:'#ff922b'}); }
    if(T>=tReunir&&T<si){ bandeauE(c,528,100,420,140,entreE(T,tReunir-.2,tReunir+.1)); ecrire(c,'réunir',528,100,96*zoom(T,tReunir,.4),CRAIE.jaune); }
    if(T>=si){ bandeauE(c,528,100,ca<=T?620:480,150,entreE(T,si,si+.3));
      if(T<ca){ const g=T>=tSigne?1+.35*Math.max(0,Math.sin(Math.min(1,(T-tSigne)/.8)*Math.PI)):1;
        if(T>=tQuatreS) ecrire(c,'4',418,100,120,CRAIE.blanc);
        ecrire(c,'+',528,100,120*g*(T>=tSigne?1:0),CRAIE.jaune);
        if(T>=tTroisS) ecrire(c,'3',638,100,120,CRAIE.blanc); }
      else formuleE(c,T,528,100,['4','+','3','=','7'],[ca,ca,ca,tSeptC,tSeptC],120,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(T>=ca){ DANS.forEach(([x,y],k)=>{ const t=tTout+(tSept1-tTout)*k/7; if(T>=t) rondNombreE(c,String(k+1),x,y,34,{z:zoom(T,t,.5),coul:CRAIE.ok}); });
      if(T>=tSept3){ bandeauE(c,770,275,320,100,entreE(T,tSept3-.2,tSept3+.1)); ecrire(c,'7 pommes',770,275,72*zoom(T,tSept3,.4),CRAIE.ok); } }
  }

  /* ---- question 1 : 5 canards nagent, 2 arrivent en volant (tout à gauche, x < 480) ---- */
  function canardL(c,x,y,r,{z=1,dir=1,vol=0,T=0,k=0,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(dir*Math.min(1.15,z),Math.min(1.15,z));
    lueurCP(c,0,-r*.3,r*1.8,lueur);
    c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=3;
    c.beginPath(); c.moveTo(-r*1.1,-r*.1); c.lineTo(-r*1.55,-r*.55); c.lineTo(-r*1.2,r*.25); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,0,r*1.25,r*.72,0,0,7); c.fill(); c.stroke();
    const a=vol?Math.sin(T*12+k)*.8:0; c.fillStyle='#e9ecef'; c.save(); c.translate(-r*.1,-r*.15); c.rotate(-.2-a); c.beginPath(); c.ellipse(-r*.3,vol?-r*.3:0,r*.65,r*.3,0,0,7); c.fill(); c.stroke(); c.restore();
    c.fillStyle='#fff9db'; c.beginPath(); c.arc(r*.9,-r*.75,r*.52,0,7); c.fill(); c.stroke();
    c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(r*1.48,-r*.68,r*.34,r*.15,.1,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(r*1.03,-r*.88,r*.09,0,7); c.fill();
    c.restore(); }
  const NAGE=[[95,450],[245,450],[395,450],[170,560],[320,560]];
  function canards(c,T){
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,490,720); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(10,375,470,340,40); c.fill();
    c.strokeStyle='rgba(165,216,255,.6)'; c.lineWidth=3; for(let k=0;k<6;k++){ const x=30+((k*97+T*18)%420), y=430+k*45; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-6,x+36,y); c.stroke(); }
    const enR=T>=r1, lueTous=enR&&T>=tCinq1&&T<tSept1R+.8?.6:0;
    NAGE.forEach(([x,y],k)=>{ const t=tCinqQ+k*.12; if(T<t&&!enR) return; canardL(c,x,y+Math.sin(T*2+k)*3,56,{z:enR?1:zoom(T,t,.4),T,k,lueur:lueTous}); });
    [0,1].forEach(j=>{ const t=tDeuxQ+j*.2; if(T<t&&!enR) return;
      let p, vol=1;
      if(!enR){ const u=entreE(T,t,t+1.6); p=[520+(250+j*140-520)*douxE(u),170+j*50+Math.sin(T*3+j)*8]; }
      else { const u=entreE(T,tRejoint1+j*.2,tRejoint1+j*.2+.9); const a=[250+j*140,170+j*50], b=[[170,668],[320,668]][j]; p=sautE(a,b,u,-60); vol=u<1?1:0; }
      canardL(c,p[0],p[1],56,{z:1,dir:enR?1:-1,vol,T,k:j,lueur:enR&&T>=tDeux1&&T<tSept1R+.8?.7:lueTous}); });
    if(!enR){
      if(T>=tCinqQ) rondNombreE(c,'5',440,330,46,{z:zoom(T,tCinqQ,.5)});
      if(T>=tDeuxQ) rondNombreE(c,'2',90,170,46,{z:zoom(T,tDeuxQ,.5),coul:CRAIE.ok});
      if(T>=tCombien1) rondNombreE(c,'?',250,60,48,{z:zoom(T,tCombien1,.5),coul:'#ff922b'}); }
    else if(T>=tCinq1){ bandeauE(c,262,85,400,120,entreE(T,tCinq1-.2,tCinq1+.1)); formuleE(c,T,262,85,['5','+','2','=','7'],[tCinq1,tPlus1,tDeux1,tSept1R,tSept1R],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); }
  }

  /* ---- question 2 : le bocal, 2 billes rouges, 6 bleues tombent dedans ---- */
  const BX=240, BY=680, BW=390, BH=390;
  const PLACES=[[110,628],[203,628],[296,628],[389,628],[110,535],[203,535],[296,535],[389,535]];
  function bocal(c,T){
    c.fillStyle='rgba(165,216,255,.14)'; c.strokeStyle='#d0ebff'; c.lineWidth=6; c.beginPath(); c.roundRect(BX-BW/2,BY-BH,BW,BH,34); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(BX-BW*.4,BY-BH-34,BW*.8,38,10); c.fill();
    const enR=T>=r2;
    PLACES.forEach(([x,y],k)=>{
      if(k<2){ if(T<tRouges-.3+k*.15&&!enR) return; billeE(c,x,y,40,'#e03131',enR?1:zoom(T,tRouges-.3+k*.15,.4)); return; }
      const t=tSixQ+(k-2)*.18; if(T<t&&!enR) return;
      const p=enR?[x,y]:sautE([BX+(k%2?60:-60),150],[x,y],entreE(T,t,t+.6),0);
      billeE(c,p[0],p[1],40,'#1c7ed6',1); });
    if(!enR){
      if(T>=tRouges) rondNombreE(c,'2',110,170,48,{z:zoom(T,tRouges,.5),coul:CRAIE.faux});
      if(T>=tBleues) rondNombreE(c,'6',370,170,48,{z:zoom(T,tBleues,.5),coul:CRAIE.r0});
      if(T>=tQuel) ecrire(c,'?',240,170,120*zoom(T,tQuel,.5),CRAIE.jaune); }
    else {
      if(T>=tDeux2) formuleE(c,T,245,75,['2','+','6','=','8'],[tDeux2,tPlus2,tSix2,tHuit2,tHuit2],92,[CRAIE.faux,CRAIE.jaune,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
      if(T>=tSix2b) formuleE(c,T,245,180,['6','+','2','=','8'],[tSix2b,tPlus2b,tDeux2b,tHuit2b,tHuit2b],92,[CRAIE.r0,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tAjouter,"1. ajouter, c'est réunir",230],[tEcrisA,'2. j’écris +',370],[tDans,'3. 2 + 6 = 6 + 2',510]].forEach(([t,s,y],k)=>{
        if(T>=t) ecrire(c,s,528,y,84*zoom(T,t,.4),k===2?CRAIE.ok:CRAIE.blanc); });
      tab.maj(); return; }
    if(T>=q2){ bocal(c,T); tab.maj(); return; }
    if(T>=q1){ canards(c,T); tab.maj(); return; }
    histoire(c,T); tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de canards en tout ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quel'); const phrase2=[qb('Quel calcul pour toutes les billes ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['7',tqa('B'),tqa('sept')],['5',tqa('C'),tqa('cinq',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('5 + 2 = 7',[tCinq1,tPlus1,tDeux1,tSept1R,tSept1R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6 − 2',tqb('A'),tqb('deux',2)],['2 + 2',tqb('B'),tqb('deux',4)],['2 + 6',tqb('C'),tqb('six',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('2 + 6 = 8',[tDeux2,tPlus2,tSix2,tHuit2,tHuit2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-calcul')-.3,'Ajouter,<br>c’est réunir');
  return { clips,FIN,titre:'Les pommes du verger',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,si,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tSept3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
