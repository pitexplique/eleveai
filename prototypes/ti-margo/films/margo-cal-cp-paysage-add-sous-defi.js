/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 09 : « Les défis de la ferme » (micro cp_add_sous_defi), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-sous-defi-paysage.json.
   10 poussins, 4 vont dormir : 10 − 4 = 6 ; je vérifie : 6 + 4 = 10 ; ça augmente ou ça diminue ?
   Questions : 7 vaches, 3 rentrent, 2 sortent → A (8) ; 12 + 5 = 17, alors 17 − 5 → C (12). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un poussin jaune (x, y = le centre du corps ; r = le rayon) */
function poussinE_asd(c,x,y,r,{z=1,lueur=0,T=0,k=0,dir=1}={}){ if(z<=0) return; const s=Math.min(1.15,z);
  c.save(); c.translate(x,y+Math.abs(Math.sin(T*5+k))*-4); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,0,-r*.3,r*1.6,lueur);
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,0,r,r*.88,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(r*.55,-r*.8,r*.6,0,7); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(-r*.2,0,r*.45,r*.3,-.4,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(r*.75,-r*.92,r*.1,0,7); c.fill();
  c.fillStyle='#f76707'; c.beginPath(); c.moveTo(r*1.08,-r*.85); c.lineTo(r*1.4,-r*.72); c.lineTo(r*1.08,-r*.6); c.closePath(); c.fill();
  c.strokeStyle='#f76707'; c.lineWidth=3; c.beginPath(); c.moveTo(-r*.2,r*.85); c.lineTo(-r*.25,r*1.15); c.moveTo(r*.2,r*.85); c.lineTo(r*.2,r*1.15); c.stroke();
  c.restore(); }
/* Le poulailler (x = le milieu, yBas = le sol, w = la largeur) : une maison de bois, la porte ouverte */
function poulaillerE_asd(c,x,yBas,w){ const h=w*.7;
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-w*.6,yBas-h); c.lineTo(x,yBas-h-w*.42); c.lineTo(x+w*.6,yBas-h); c.closePath(); c.fill();
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=3; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x-w/2,yBas-h+k*h/5); c.lineTo(x+w/2,yBas-h+k*h/5); c.stroke(); }
  c.fillStyle='#3b2412'; c.beginPath(); c.roundRect(x-w*.2,yBas-h*.62,w*.4,h*.62,[w*.2,w*.2,0,0]); c.fill(); }
/* Une tête de vache, de face (x, y = le centre ; r = le rayon) */
function vacheE_asd(c,x,y,r,{z=1,lueur=0,terne=0,k=0}={}){ if(z<=0) return; const s=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.scale(s,s); c.globalAlpha=terne?.3:1;
  if(lueur>0) lueurCP(c,0,0,r*1.5,lueur);
  c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=3;
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*r*1.02,-r*.35,r*.42,r*.2,sx*.4,0,7); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(sx*r*.45,-r*.75); c.lineTo(sx*r*.7,-r*1.15); c.lineTo(sx*r*.72,-r*.7); c.closePath(); c.fill(); c.fillStyle='#f1f3f5'; }
  c.beginPath(); c.ellipse(0,0,r*.82,r*.95,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-r*.38+k%3*r*.25,-r*.45,r*.28,r*.2,.5,0,7); c.fill();
  c.beginPath(); c.arc(-r*.3,-r*.12,r*.1,0,7); c.arc(r*.3,-r*.12,r*.1,0,7); c.fill();
  c.fillStyle='#ffc9c9'; c.strokeStyle='#e64980'; c.beginPath(); c.ellipse(0,r*.5,r*.6,r*.38,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#c2255c'; c.beginPath(); c.arc(-r*.22,r*.5,r*.08,0,7); c.arc(r*.22,r*.5,r*.08,0,7); c.fill();
  c.globalAlpha=1; c.restore(); }
/* Un œuf de couleur (brun ou blanc) */
function oeufCoulE_asd(c,x,y,h,coul,bord,{z=1,lueur=0}={}){ if(z<=0) return; h*=Math.min(1.15,z); lueurCP(c,x,y,h*.8,lueur);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,h*.38,h*.5,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-h*.12,y-h*.18,h*.07,h*.12,-.3,0,7); c.fill(); }

FILMS['add-sous-defi']=function(outils){
  const DUR={'00-accroche':7.485,'01-defi':9.5,'02-verifier':7.845,'03-astuce':5.195,'04-question':18.56,'04b-reponse':6.745,
    '05-question':15.98,'05b-reponse':9.28,'06-appris':8.655,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1,'02-verifier':1,'03-astuce':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,ve,ast,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCest=m0("C'est"), tDefis0=m0('défis'), tPlus0=m0('plus'), tMoins0=m0('moins');
  const md=(w,n=1)=>mot('01-defi',w,n), tDix=md('Dix'), tQuatreD=md('Quatre'), tDormir=md('dormir'), tDix2=md('dix',2), tMoinsD=md('moins'), tQ2=md('quatre',2), tSixD=md('six');
  const mv=(w,n=1)=>mot('02-verifier',w,n), tPlusV0=mv('plus'), tSixV=mv('Six'), tPlusV=mv('plus',2), tQuatreV=mv('quatre'), tDixV=mv('dix'), tLe=mv('Le'), tEns=mv('ensemble');
  const ms=(w,n=1)=>mot('03-astuce',w,n), tAug=ms('augmente'), tDim=ms('diminue');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSeptQ=mq1('sept'), tTroisQ=mq1('Trois'), tPre=mq1('pré'), tDeuxQ=mq1('deux'), tSortent=mq1('sortent'), tCombien1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tSept1=mr1('Sept'), tPlus1=mr1('plus'), tTrois1=mr1('trois'), tDix1=mr1('dix'), tDix1b=mr1('Dix',2), tMoins1=mr1('moins'), tDeux1=mr1('deux'), tHuit1=mr1('huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDouzeQ=mq2('Douze'), tPlusQ=mq2('plus'), tCinqQ=mq2('cinq'), tEgale=mq2('égale'), tDSQ=mq2('dix-sept'), tDSQ2=mq2('dix-sept',2), tMoinsQ=mq2('moins'), tCinqQ2=mq2('cinq',2), tCombien2=mq2('combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tEnleve=mr2("J'enlève"), tCinq2=mr2('cinq'), tAjoutes=mr2('ajoutés'), tRetrouve=mr2('retrouve'), tDouze2=mr2('douze'), tPas=mr2('Pas');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAugA=mA('augmente'), tDefait=mA('défait'), tVerifie=mA('vérifie');
  const finTitre=tCest-.08;

  /* la ferme : le pré, le poulailler à droite ; 10 poussins en 2 rangs ; les 4 de droite vont dormir */
  const PX=[170,290,410,530,650,170,290,410,530,650], PY=[450,450,450,450,450,590,590,590,590,590];
  const DORMENT=[4,9,3,8], POUL=[880,600];
  const tDort=j=>tDormir+j*.3;
  function ferme(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,330); soleilMatinE(c,120,90,55,1); herbeE(c,330);
    poulaillerE_asd(c,POUL[0],POUL[1],260);
    c.strokeStyle='#8a5a2b'; c.lineWidth=7; for(let x=20;x<1056;x+=90){ c.beginPath(); c.moveTo(x,690); c.lineTo(x,640); c.stroke(); }
    c.beginPath(); c.moveTo(0,655); c.lineTo(1056,655); c.stroke(); }
  function poussins(c,T){ const retour=T>=tSixV;
    PX.forEach((x,k)=>{ if(T<tDix+k*.07) return; const j=DORMENT.indexOf(k);
      let px=x, py=PY[k], vu=true, dir=1;
      if(j>=0&&T>=tDort(j)){ let u=entreE(T,tDort(j),tDort(j)+.9);
        if(retour) u=1-entreE(T,tSixV+j*.25,tSixV+j*.25+.9);
        px=x+(POUL[0]-x)*u; py=PY[k]+(POUL[1]-40-PY[k])*u; vu=u<.97; dir=retour?-1:1; }
      if(!vu) return;
      const lu=(T>=tSixD-.1&&T<ve&&j<0)?.6:((retour&&j>=0&&T<tDixV+.8)?.6:0);
      poussinE_asd(c,px,py,54,{z:zoom(T,tDix+k*.07,.4),lueur:lu,T,k,dir}); }); }

  /* question 1 : l'étable, 7 vaches ; 3 rentrent du pré ; 2 sortent */
  const VC=[[90,250],[200,250],[310,250],[420,250],[90,380],[200,380],[310,380],[420,380],[145,510],[255,510]];
  const RENTRENT=[7,8,9], SORTENT=[8,9];
  function etable(c,T){ c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(10,170); c.lineTo(255,60); c.lineTo(500,170); c.closePath(); c.fill();
    c.fillStyle='#5c3d1e'; c.fillRect(20,170,470,420); c.fillStyle='#e9b87a'; c.fillRect(20,560,470,30);
    VC.forEach(([x,y],k)=>{ const ent=RENTRENT.indexOf(k), sort=SORTENT.indexOf(k);
      let t=ent>=0?tTroisQ+ent*.25:q1+.3+k*.08; if(T<t) return;
      let px=x, py=y, terne=0;
      if(ent>=0&&T<r1){ const u=entreE(T,t,t+.6); px=x-260*(1-u); }
      if(sort>=0&&T>=(T<r1?tDeuxQ:tMoins1)+sort*.25){ const t2=(T<r1?tDeuxQ:tMoins1)+sort*.25, u=entreE(T,t2,t2+.7); py=y+200*u; terne=u>.9?1:0; }
      const lu=T>=r1&&T>=tTrois1&&T<tDix1+.6&&ent>=0?.7:0;
      if(py<640) vacheE_asd(c,px,py,52,{z:zoom(T,t,.4),lueur:lu,terne,k}); });
    if(T<r1){
      if(T>=tSeptQ) rondNombreE(c,'7',255,125,40,{z:zoom(T,tSeptQ,.5)});
      if(T>=tTroisQ) ecrire(c,'+ 3',90,640,64*zoom(T,tTroisQ,.4),CRAIE.ok);
      if(T>=tDeuxQ) ecrire(c,'− 2',255,640,64*zoom(T,tDeuxQ,.4),CRAIE.faux);
      if(T>=tCombien1) ecrire(c,'?',420,640,90*zoom(T,tCombien1,.5),CRAIE.jaune);
    } else {
      if(T>=tSept1) bandeauE(c,255,640,470,90,entreE(T,tSept1-.25,tSept1));
      if(T<tDix1b) formuleE(c,T,255,640,['7','+','3','=','10'],[tSept1,tPlus1,tTrois1,tDix1,tDix1],72);
      else formuleE(c,T,255,640,['10','−','2','=','8'],[tDix1b,tMoins1,tDeux1,tHuit1,tHuit1],72);
    } }

  /* question 2 : le panier, 12 œufs bruns et 5 blancs */
  const OB=[]; for(let i=0;i<12;i++) OB.push([70+(i%6)*72,300+Math.floor(i/6)*92]);
  const OW=[]; for(let i=0;i<5;i++) OW.push([106+i*72,484]);
  function oeufs(c,T){ const sortis=T>=r2;
    OB.forEach(([x,y],i)=>{ const t=q2+.3+i*.04; if(T<t) return; oeufCoulE_asd(c,x,y,78,'#c68642','#7a4a2a',{z:zoom(T,t,.4),lueur:sortis&&T>=tRetrouve&&T<tPas?.6:0}); });
    OW.forEach(([x,y],i)=>{ const t=q2+.9+i*.06; if(T<t) return; let py=y, z=zoom(T,t,.4);
      if(sortis&&T>=tEnleve+i*.15){ const u=entreE(T,tEnleve+i*.15,tEnleve+i*.15+.6); py=y-330*u; if(u>=1) return; }
      oeufCoulE_asd(c,x,py,78,'#fff9db','#adb5bd',{z,lueur:sortis&&T<tEnleve+1?.6:0}); });
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(25,540); c.lineTo(485,540); c.lineTo(445,620); c.lineTo(65,620); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.arc(255,540,230,Math.PI,0); c.stroke();
    if(T<r2){
      if(T>=tDouzeQ){ bandeauE(c,255,90,460,96,entreE(T,tDouzeQ-.2,tDouzeQ+.1)); formuleE(c,T,255,90,['12','+','5','=','17'],[tDouzeQ,tPlusQ,tCinqQ,tEgale,tDSQ],70); }
      if(T>=tDSQ2){ bandeauE(c,255,200,460,96,entreE(T,tDSQ2-.2,tDSQ2+.1)); formuleE(c,T,255,200,['17','−','5','=','?'],[tDSQ2,tMoinsQ,tCinqQ2,tCombien2,tCombien2],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
    } else {
      bandeauE(c,255,90,460,96,1); formuleE(c,T,255,90,['12','+','5','=','17'],[0,0,0,0,0],70);
      bandeauE(c,255,200,460,96,1); formuleE(c,T,255,200,['17','−','5','=','12'],[r2,r2,tCinq2,tDouze2,tDouze2],70);
    } }

  function fleche(c,x,y0,y1,coul){ c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); c.lineCap='butt';
    const d=Math.sign(y1-y0); c.beginPath(); c.moveTo(x-50,y1); c.lineTo(x+50,y1); c.lineTo(x,y1+d*60); c.closePath(); c.fill(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      [[ap,'1. ça augmente ou ça diminue ?',230],[tDefait-.4,'2. le moins défait le plus',360],[tVerifie,'3. je vérifie',490]].forEach(([t,s,y],k)=>{
        if(T>=t) ecrire(c,s,528,y,60*zoom(T,t,.4),k===2?CRAIE.ok:CRAIE.blanc); });
      tab.maj(); return; }
    if(T>=q2){ oeufs(c,T); tab.maj(); return; }
    if(T>=q1){ etable(c,T); tab.maj(); return; }
    if(T>=ast){ /* ça augmente ? ça diminue ? */
      if(T>=ast+.1){ const z=zoom(T,ast+.1,.4); fleche(c,270,560,240,CRAIE.ok); ecrire(c,'+',270,640,120*z,CRAIE.ok); fleche(c,790,200,520,CRAIE.faux); ecrire(c,'−',790,640,120*z,CRAIE.faux); }
      if(T>=tAug-.2) ecrire(c,'ça augmente ?',270,130,60*zoom(T,tAug-.2,.4),CRAIE.ok);
      if(T>=tDim-.2) ecrire(c,'ça diminue ?',790,130,60*zoom(T,tDim-.2,.4),CRAIE.faux);
      tab.maj(); return; }

    ferme(c,T);
    if(T<de){ /* le panneau des défis */
      c.fillStyle='#8a5a2b'; c.fillRect(522,330,14,330);
      if(T>=tDefis0){ const z=zoom(T,tDefis0,.4); c.save(); c.translate(529,250); c.scale(z,z); c.fillStyle='#fff3bf'; c.strokeStyle='#8a5a2b'; c.lineWidth=8;
        c.beginPath(); c.roundRect(-210,-80,420,160,24); c.fill(); c.stroke(); ecrire(c,'Défis',0,4,110,'#c92a2a'); c.restore(); }
      if(T>=tPlus0) ecrire(c,'+',240,420,170*zoom(T,tPlus0,.4),CRAIE.ok);
      if(T>=tMoins0) ecrire(c,'−',820,420,170*zoom(T,tMoins0,.4),'#e03131');
      tab.maj(); return; }
    poussins(c,T);
    if(T>=tDix&&T<ve) rondNombreE(c,'10',62,520,50,{z:zoom(T,tDix,.5)});
    if(T>=tDix2){ bandeauE(c,528,80,560,112,entreE(T,tDix2-.2,tDix2+.1)); formuleE(c,T,528,80,['10','−','4','=','6'],[tDix2,tMoinsD,tQ2,tSixD,tSixD],90); }
    if(T>=ve&&T>=tSixV){ bandeauE(c,528,200,560,112,entreE(T,tSixV-.2,tSixV+.1)); formuleE(c,T,528,200,['6','+','4','=','10'],[tSixV,tPlusV,tQuatreV,tDixV,tDixV],90); }
    if(T>=tLe){ c.strokeStyle=CRAIE.jaune; c.lineWidth=7; const u=entreE(T,tLe,tEns+.3); c.beginPath(); c.arc(820,140,90,-Math.PI/2,-Math.PI/2+u*Math.PI*2); c.stroke(); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa("Combien de vaches dans l'étable ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Alors'); qb.saute(1); const phrase2=[phraseE('17 − 5, combien ?',[tDSQ2,tMoinsQ,tCinqQ2,tCombien2,tCombien2])]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['12',tqa('B'),tqa('douze')],['2',tqa('C'),tqa('deux',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('7 + 3 = 10',[tSept1,tPlus1,tTrois1,tDix1,tDix1]),phraseE('10 − 2 = 8',[tDix1b,tMoins1,tDeux1,tHuit1,tHuit1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['22',tqb('A'),tqb('vingt-deux')],['5',tqb('B'),tqb('cinq',3)],['12',tqb('C'),tqb('douze',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('17 − 5 = 12',[tEnleve,tEnleve,tCinq2,tDouze2,tDouze2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-verifier')-.4,'Plus ou<br>moins ?');
  return { clips,FIN,titre:'Les défis de la ferme',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,ve,ast,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<ast) (T>=tDixV&&T<ast)?g.fier():g.montre();
      else if(T<q1) g.reflechit();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
