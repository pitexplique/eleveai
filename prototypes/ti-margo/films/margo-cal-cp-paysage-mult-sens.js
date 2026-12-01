/* ============================================================
   Série Ti Margo, calcul CP — PAYSAGE 08 : « Les roues des vélos » (micro cp_mult_sens), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-mult-sens-paysage.json.
   Trois vélos, deux roues chacun : trois groupes pareils ; 2 + 2 + 2 = 6 ; 3 fois 2 = 6 (« fois » = des groupes pareils).
   Questions : 4 vases de 3 fleurs → C (3 + 3 + 3 + 3) ; 2 mains de 5 doigts → B (2 fois 5). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Un vélo de profil : (x, yBas) = le milieu, au sol ; r = le rayon des roues ; lueur : les deux roues brillent */
function veloE_ms(c,x,yBas,r,coul,{z=1,lueur=0,T=0}={}){ if(z<=0) return; const k=Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(k,k);
  const ax=-r*1.15, bx=r*1.15, y=-r;
  [ax,bx].forEach(wx=>{ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(wx,y,r*1.28,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=r*.16; c.beginPath(); c.arc(wx,y,r*.92,0,7); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let i=0;i<6;i++){ const a=i*Math.PI/3+T*.0; c.beginPath(); c.moveTo(wx,y); c.lineTo(wx+Math.cos(a)*r*.84,y+Math.sin(a)*r*.84); c.stroke(); }
    c.fillStyle='#495057'; c.beginPath(); c.arc(wx,y,r*.12,0,7); c.fill(); });
  /* le cadre : pédalier au milieu, selle, guidon */
  const px=0, py=y, sx=-r*.45, sy=y-r*1.05, gx=r*.75, gy=y-r*1.15;
  c.strokeStyle=coul; c.lineWidth=r*.15; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(ax,y); c.lineTo(px,py); c.lineTo(sx,sy); c.closePath(); c.stroke();
  c.beginPath(); c.moveTo(px,py); c.lineTo(gx-r*.08,gy+r*.3); c.lineTo(sx,sy); c.stroke();
  c.beginPath(); c.moveTo(bx,y); c.lineTo(gx,gy); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=r*.12; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx-r*.28,gy-r*.12); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(sx-r*.05,sy-r*.12,r*.32,r*.11,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(px,py,r*.18,0,7); c.fill(); c.lineCap='butt'; c.lineJoin='miter';
  c.restore(); }
/* Un vase avec 3 tulipes : (x, yBas) = le bas du vase ; s = l'échelle */
function vaseE_ms(c,x,yBas,s,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=s*Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-62,-250,124,262,30); c.fill(); }
  [[-20,-190,'#ff6b6b'],[0,-218,'#fcc419'],[20,-190,'#cc5de8']].forEach(([hx,hy,cl])=>tulipeE(c,0,-80,hx,hy,cl));
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-22,-92); c.lineTo(22,-92); c.quadraticCurveTo(48,-50,30,0); c.lineTo(-30,0); c.quadraticCurveTo(-48,-50,-22,-92); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-18,-72,8,50);
  c.restore(); }

FILMS['mult-sens']=function(outils){
  const DUR={'00-accroche':7.795,'01-groupes':5.16,'02-addition':3.92,'03-fois':7.505,'04-question':18.275,'04b-reponse':9.145,
    '05-question':15.835,'05b-reponse':8.005,'06-appris':6.79,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-groupes':1,'02-addition':1,'03-fois':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,gr,ad,fo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:58px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTrois0=m0('Trois'), tVelos0=m0('vélos'), tDeux0=m0('deux'), tRoues0=m0('roues'), tCombien0=m0('Combien');
  const mg=(w,n=1)=>mot('01-groupes',w,n), tGroupes=mg('groupes'), tDR=[mg('Deux'),mg('deux',2),mg('deux',3)];
  const ma=(w,n=1)=>mot('02-addition',w,n), tA1=ma('deux'), tAp1=ma('plus'), tA2=ma('deux',2), tAp2=ma('plus',2), tA3=ma('deux',3), tSix=ma('six');
  const mf=(w,n=1)=>mot('03-fois',w,n), tF3=mf('trois'), tFois=mf('fois'), tF2=mf('deux'), tFSix=mf('six'), tFois3=mf('fois',3), tPareils=mf('pareils');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ=mq1('Quatre'), tVases=mq1('vases'), tTroisQ=mq1('trois'), tFleurs=mq1('fleurs');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQ4=mr1('quatre',2), tFois1=mr1('fois'), tTrois1=mr1('trois'),
    tR3=[mr1('trois',2),mr1('trois',3),mr1('trois',4),mr1('trois',5)], tRp=[mr1('plus'),mr1('plus',2),mr1('plus',3)], tDouze=mr1('douze');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ=mq2('Deux'), tMains=mq2('mains'), tCinqQ=mq2('cinq'), tQuel=mq2('Quel');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tGroupes2=mr2('groupes'), tD2=mr2('Deux',2), tFois2=mr2('fois'), tC2=mr2('cinq',2),
    tC3=mr2('cinq',3), tP2=mr2('plus'), tC4=mr2('cinq',4), tDix=mr2('dix');
  const mA=(w,n=1)=>mot('06-appris',w,n), tQuand=mA('Quand'), tTroisA=mA('Trois'), tFoisA=mA('fois',2), tDeuxA=mA('deux'), tPa=[mA('plus'),mA('plus',2)], tDa=[mA('deux',2),mA('deux',3),mA('deux',4)];
  const finTitre=m0('Trois')-.08;

  /* les trois vélos */
  const VX=[190,528,866], VCOUL=['#e03131','#1c7ed6','#f08c00'], VR=78, VSOL=600;
  function rue(c){ c.fillStyle='#74c0fc'; c.fillRect(0,0,1056,VSOL-40); c.fillStyle='#ced4da'; c.fillRect(0,VSOL-40,1056,720-VSOL+40);
    c.fillStyle='#adb5bd'; c.fillRect(0,VSOL,1056,10); }
  function velos(c,T,{petit=false}={}){
    VX.forEach((x,k)=>{ const t=tTrois0+k*.25; if(T<t) return;
      const lu=(T>=tDR[k]&&T<ad)||(T>=tDeux0&&T<tCombien0)?.7:0;
      veloE_ms(c,x,VSOL,VR,VCOUL[k],{z:T>=gr?1:zoom(T,t,.4),lueur:lu});
      /* le groupe de 2 roues entouré */
      if(T>=tDR[k]&&T<ap) entoureE(c,x,VSOL-VR,VR*4.3,VR*2.5,entreE(T,tDR[k],tDR[k]+.6));
      if(T>=tDR[k]&&T<ap) rondNombreE(c,'2',x,VSOL+60,40,{z:zoom(T,tDR[k],.5)}); }); }

  /* question 1 : 4 vases de 3 fleurs */
  const VAX=[75,197,319,441], VAC=['#4dabf7','#ff922b','#51cf66','#cc5de8'], VAS=600;
  function vases(c,T){ c.fillStyle='#8a5a2b'; c.fillRect(20,VAS,470,22);
    VAX.forEach((x,k)=>{ const t=q1+.3+k*.12; if(T<t) return;
      const lu=T>=r1&&T>=tR3[k]&&T<tDouze+.8?.7:0;
      vaseE_ms(c,x,VAS,1.45,VAC[k],{z:T>=r1?1:zoom(T,t,.4),lueur:lu});
      if(T>=tTroisQ) rondNombreE(c,'3',x,VAS+62,34,{z:zoom(T,tTroisQ+k*.1,.5)}); });
    if(T<r1){ if(T>=tQuatreQ) rondNombreE(c,'4',255,70,48,{z:zoom(T,tQuatreQ,.5),coul:CRAIE.blanc}); }
    else {
      if(T>=tQ4) formuleE(c,T,255,60,['4','fois','3'],[tQ4,tFois1,tTrois1],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      if(T>=tR3[0]) formuleE(c,T,270,150,['3','+','3','+','3','+','3','=','12'],[tR3[0],tRp[0],tR3[1],tRp[1],tR3[2],tRp[2],tR3[3],tDouze,tDouze],56); } }

  /* question 2 : deux mains de 5 doigts */
  function mains(c,T){
    [[140,false],[360,true]].forEach(([x,dr],k)=>{ const t=q2+.3+k*.2; if(T<t) return;
      const lu=(T>=r2&&T>=tGroupes2&&T<tD2)||(T>=r2&&T>=[tC3,tC4][k]&&T<tDix+.8)?.7:0;
      c.save(); c.translate(x,640); const z=T>=r2?1:zoom(T,t,.4); c.scale(z,z); mainLeveeE(c,0,0,2.1,5,'#4dabf7',{droite:dr,lueur:lu}); c.restore();
      if(T>=tCinqQ) rondNombreE(c,'5',x,238,36,{z:zoom(T,tCinqQ+k*.15,.5)}); });
    if(T<r2){ if(T>=tDeuxQ) ecrire(c,'2 mains',250,70,64*zoom(T,tDeuxQ,.4),CRAIE.blanc); }
    else {
      if(T>=tD2) formuleE(c,T,250,62,['2','fois','5','=','10'],[tD2,tFois2,tC2,tDix,tDix],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tC3) formuleE(c,T,250,150,['5','+','5','=','10'],[tC3,tP2,tC4,tDix,tDix],66); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : les 3 vélos (petits) ; 3 fois 2 = 2 + 2 + 2 */
      c.save(); c.translate(528,0); c.scale(.8,.8); c.translate(-528,0);
      VX.forEach((x,k)=>veloE_ms(c,x,580,VR,VCOUL[k])); c.restore();
      if(T>=tQuand) ecrire(c,'des groupes pareils : fois',528,170,64*zoom(T,tQuand,.4),CRAIE.jaune);
      if(T>=tTroisA) formuleE(c,T,528,610,['3','fois','2','=','2','+','2','+','2'],[tTroisA,tFoisA,tDeuxA,mA("c'est"),tDa[0],tPa[0],tDa[1],tPa[1],tDa[2]],76,
        [CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      tab.maj(); return; }
    if(T>=q2){ mains(c,T); tab.maj(); return; }
    if(T>=q1){ vases(c,T); tab.maj(); return; }

    rue(c); velos(c,T);
    if(T<gr){
      if(T>=tVelos0){ bandeauE(c,528,80,420,120,entreE(T,tVelos0-.2,tVelos0+.1)); ecrire(c,'3 vélos',528,80,90*zoom(T,tVelos0,.4),CRAIE.blanc); }
      if(T>=tCombien0) ecrire(c,'?',528,250,150*zoom(T,tCombien0,.5),CRAIE.jaune);
    } else if(T<ad){
      if(T>=tGroupes){ bandeauE(c,528,80,760,120,entreE(T,tGroupes-.2,tGroupes+.1)); ecrire(c,'3 groupes pareils',528,80,80*zoom(T,tGroupes,.4),CRAIE.jaune); }
    } else if(T<fo){
      bandeauE(c,528,80,700,120,entreE(T,tA1-.2,tA1+.1));
      formuleE(c,T,528,80,['2','+','2','+','2','=','6'],[tA1,tAp1,tA2,tAp2,tA3,tSix,tSix],96);
    } else {
      bandeauE(c,528,80,640,120,1);
      formuleE(c,T,528,80,['3','fois','2','=','6'],[tF3,tFois,tF2,tFSix,tFSix],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tFois&&T<tFois3){ bandeauE(c,528,230,300,100,1); ecrire(c,'fois',528,230,70*Math.max(1,pop(T,tFois,.9)),CRAIE.jaune); }
      if(T>=tFois3) bandeauE(c,528,230,880,100,1);
      if(T>=tFois3) ecrire(c,'fois = des groupes pareils',528,230,62*zoom(T,tFois3,.4),CRAIE.jaune);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quelle'); const phrase1=[qa('Quelle écriture ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quel'); const phrase2=[qb('Quel calcul ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['4 + 3',tqa('A'),tqa('trois',2)],['3 + 3 + 3',tqa('B'),tqa('trois',5)],['3 + 3 + 3 + 3',tqa('C'),tqa('trois',9)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('4 fois 3 = 12',[tQ4,tFois1,tTrois1,tDouze,tDouze])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2 + 5',tqb('A'),tqb('cinq',2)],['2 fois 5',tqb('B'),tqb('cinq',3)],['5 fois 5',tqb('C'),tqb('cinq',5)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('2 fois 5 = 10',[tD2,tFois2,tC2,tDix,tDix])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-fois')-.6,'3 fois 2,<br>c\'est quoi ?');
  return { clips,FIN,titre:'Les roues des vélos',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,gr,ad,fo,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tFSix&&T<tFois3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
