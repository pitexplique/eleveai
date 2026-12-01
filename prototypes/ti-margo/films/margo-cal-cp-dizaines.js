/* ============================================================
   Série Ti Margo, calcul CP — SHORT 15 : « Les enfants du spectacle » (micro cp_calcul_dizaines_entieres), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-dizaines-short.json.
   Des rangées de 10 sièges : 26 enfants (2 rangées pleines et 6), 40 arrivent (4 rangées). Bonne réponse B (66) ;
   2 dizaines + 4 dizaines = 6 dizaines, et 6 unités. Commentaire : 78 − 20 = ? (barres de dix et cubes). Ceinture blanche.
   ============================================================ */
FILMS['dizaines']=function(outils){
  const DUR={'00-accroche':6.92,'01-question':12.495,'01b-reponse':9.33,'02-commentaire':6.69,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w), tAu=m0('Au'), tVingtSix0=m0('vingt-six'), tAssis=m0('assis'), tQuarante0=m0('Quarante');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tDeux=mr('Deux'), tPlus=mr('plus'), tQuatre=mr('quatre'), tSix=mr('six'), tEt=mr('Et'), tSix2=mr('six',2), tSoixante=mr('Soixante-six');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tSoixanteDix=mc('soixante-dix-huit'), tMoinsC=mc('moins'), tVingtC=mc('vingt'), tDis=mc('Dis-le');
  const finTitre=tAu-.08;

  /* 7 rangées de 10 sièges : les 26 en haut (rangées 0, 1 pleines, 6 dans la rangée 2), les 40 qui arrivent : rangées 3 à 6 */
  const SX=i=>235+i*64, RY=k=>200+k*74;
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e','#d9a066'], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#495057','#e8590c'];
  function siege(c,x,y,lu){ if(lu>0){ c.fillStyle=`rgba(255,212,59,${.35*lu})`; c.fillRect(x-32,y-66,64,70); }
    c.fillStyle='#a61e1e'; c.strokeStyle='#5c0f0f'; c.lineWidth=3; c.beginPath(); c.roundRect(x-26,y-46,52,46,[12,12,4,4]); c.fill(); c.stroke(); }
  function enfant(c,x,y,k,z=1){ if(z<=0) return; const rr=21*Math.min(1.15,z), cy=y-48;
    c.fillStyle=['#ff6b6b','#4dabf7','#51cf66','#fcc419','#cc5de8'][k%5]; c.beginPath(); c.roundRect(x-20,cy+14,40,30,10); c.fill();
    c.fillStyle=PEAU[k%6]; c.beginPath(); c.arc(x,cy,rr,0,7); c.fill();
    c.fillStyle=CHEV[(k*7)%6]; c.beginPath(); c.arc(x,cy-3,rr,Math.PI*1.05,Math.PI*1.95); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(x-7,cy+1,2.8,0,7); c.arc(x+7,cy+1,2.8,0,7); c.fill();
    c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.arc(x,cy+6,7,.3,Math.PI-.3); c.stroke(); }
  /* la rangée k est-elle occupée à l'instant T ? renvoie le nombre d'enfants et le zoom */
  function occupes(T,k){ if(k<=2){ if(T<tVingtSix0) return 0; return k<2?10:6; } return T>=tQuarante0+(k-3)*.25?10:0; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 78 − 20 = ? : 7 barres et 8 cubes, deux barres s'en vont */
      ecrire(c,'78 − 20 = ?',528,95,112*zoom(T,tSoixanteDix,.4),CRAIE.blanc);
      const part=T>=tVingtC?entreE(T,tVingtC,tVingtC+.8):0;
      costumeE(c,170,660,48,7,8,{zb:i=>T>=tSoixanteDix+i*.06?1:0,zu:i=>T>=tSoixanteDix+.4+i*.05?1:0,lb:i=>i>=5&&T>=tMoinsC?.8:0,ligne:4});
      if(part>0) [5,6].forEach(i=>croixE(c,170+24+i*48*1.35,420,64,part));
      tab.maj(); return; }

    /* la scène : le rideau en haut */
    c.fillStyle='#c92a2a'; c.fillRect(0,0,1056,120); c.fillStyle='#a61e1e'; for(let x=0;x<1056;x+=66){ c.fillRect(x,0,22,120); }
    c.fillStyle='#fcc419'; c.fillRect(0,116,1056,10);
    const enRep=T>=r;
    for(let k=0;k<7;k++){ const n=occupes(T,k), y=RY(k);
      const luD=enRep&&((T>=tDeux&&T<tPlus&&k<2)||(T>=tQuatre&&T<tSix&&k>=3)||(T>=tSix&&T<tEt&&k!==2))?.9:0;
      const luU=enRep&&T>=tEt&&k===2?.9:0;
      for(let i=0;i<10;i++){ siege(c,SX(i),y,luD||(luU&&i<6?luU:0));
        if(i<n){ const t0=k<=2?tVingtSix0+k*.15:tQuarante0+(k-3)*.25; let x=SX(i);
          if(k>=3&&T<t0+.6){ x=SX(i)+(1-douxE(entreE(T,t0,t0+.6)))*700; }
          enfant(c,x,y,k*10+i,k<=2?zoom(T,t0,.4):1); } } }
    if(!enRep){
      if(T>=tVingtSix0) rondNombreE(c,'26',100,RY(1)-40,52,{z:zoom(T,tVingtSix0,.5)});
      if(T>=tQuarante0) rondNombreE(c,'40',100,RY(4)+10,52,{z:zoom(T,tQuarante0,.5),coul:CRAIE.ok});
      if(T>=tQCombien) ecrire(c,'?',955,RY(3),150*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      for(let k=0;k<7;k++){ if(k===2){ if(T>=tEt) rondNombreE(c,'6',955,RY(k)-30,32,{z:zoom(T,tSix2,.5),coul:CRAIE.r0}); continue; }
        const t=k<2?tDeux:tQuatre; if(T>=t) rondNombreE(c,'10',955,RY(k)-30,32,{z:zoom(T,t+(k%4)*.08,.5),coul:CRAIE.r1}); }
      if(T>=tDeux){ bandeauE(c,528,62,640,110,entreE(T,tDeux-.2,tDeux+.1));
        formuleE(c,T,528,62,['26','+','40','=','66'],[tDeux,tPlus,tQuatre,tSoixante,tSoixante],92,[CRAIE.blanc,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'enfants en tout ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('26 + 40 = 66',[tDeux,tPlus,tQuatre,tSoixante,tSoixante]);

  poserMiniature(outils,q-.3,'26 + 40<br>= ?',ardoiseMini([['26 enfants','#ffd43b'],['+ 40']]));
  return { clips,FIN,titre:'Les enfants du spectacle',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['30',tq('A'),tq('trente')],['66',tq('B'),tq('soixante-six')],['60',tq('C'),tq('soixante')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tSoixante?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
