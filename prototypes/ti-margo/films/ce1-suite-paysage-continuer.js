/* ============================================================
   Série Suites CE1 — PAYSAGE 01 : « Continuer une suite » (micro ce1_suite_continuer), 28/11/2026.
   Voix : manim/voix/ce1-suite-continuer-paysage.json (validée). La salle de spectacle : sièges 397, 398, 399… ma place : 400 !
   À rebours : 402, 401, 400, 399. Questions : 597, 598, 599 → C (600) ; 302, 301, 300 → A (299). Ceinture blanche.
   ============================================================ */
FILMS['continuer']=function(outils){
  const DUR={'00-accroche':9.73,'01-avancer':11.05,'02-reculer':9.04,'03-question':18.98,'03b-reponse':8.2,
    '04-question':16.77,'04b-reponse':5.68,'05-appris':7.34,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tSpec:m('00-accroche','spectacle'), tSiege:m('00-accroche','siège'), tNum:m('00-accroche','numéro'), tPlace:m('00-accroche','place'), t400a:m('00-accroche','quatre'),
      tA:[m('01-avancer','trois',1),m('01-avancer','trois',2),m('01-avancer','trois',3),m('01-avancer','quatre')], tUn:m('01-avancer','Un'), tMa:m('01-avancer','Ma'),
      tRec:m('02-reculer','reculer'), tReb:m('02-reculer','rebours'), tR:[m('02-reculer','quatre',1),m('02-reculer','quatre',2),m('02-reculer','quatre',3),m('02-reculer','trois')],
      q1:[m('03-question','Cinq'),m('03-question','cinq',2),m('03-question','cinq',3)], q1Ap:m('03-question','après'),
      t599r:m('03b-reponse','cinq'), tPlus1:m('03b-reponse','plus'), t600r:m('03b-reponse','six'), tCent1:m('03b-reponse','centaine'),
      q2:[m('04-question','trois',1),m('04-question','trois',2),m('04-question','trois',3)], q2Ap:m('04-question','après'),
      tMoins:m('04b-reponse','moins'), t300r:m('04b-reponse','trois'), t299r:m('04b-reponse','deux'),
      aAj:m('05-appris',"j'ajoute"), aEnl:m('05-appris',"j'enlève"), aAtt:m('05-appris','Attention'), aCent:m('05-appris','centaine') };
    return K; };

  const XS=[228,428,628,828];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : +1 et −1, attention à la centaine */
      const L=[[k.aAj,'+1',['398','399','400'],CRAIE.jaune,[1,2]],[k.aEnl,'−1',['401','400','399'],CRAIE.ret,[1,2]]];
      L.forEach(([t0,pas,N,coul,att],r)=>{ if(T<t0) return; const y=230+r*270, xs=[340,580,820];
        etiquette(c,pas,110,y,T,t0,coul,70);
        N.forEach((s,i)=>caseN(c,s,xs[i],y,180,zoom(T,t0+i*.15,.5),{idx:0,u:att.includes(i)?entreE(T,k.aAtt,k.aAtt+.4):0,lueur:att.includes(i)?pulseS(T,k.aCent):0}));
        sautsN(c,T,xs,y-80,pas,[t0+.3,t0+.5],coul,40,38); });
      if(T>=k.aAtt) for(const [x,y] of [[1000,230],[1000,500]]) etincelle(c,x,y,20+8*Math.sin(T*7+y));
      return; }
    if(T>=S.q2){ /* 302, 301, 300… et après ? (à rebours) */
      const xs=[-25,128,281,434];
      rangN(c,T,xs,420,132,['302','301','300',T>=k.t299r?null:'?'],[...k.q2,k.q2Ap],i=>i===2?{idx:0,u:entreE(T,k.t299r,k.t299r+.4)}:{});
      if(T>=k.t299r) caseN(c,'299',xs[3],420,132,zoom(T,k.t299r,.5),{coul:VERT_C,lueur:pulseS(T,k.t299r),idx:0,u:1});
      sautsN(c,T,xs,345,'−1',[k.q2[1],k.q2[2],k.q2Ap],CRAIE.ret,40,36);
      flecheS(c,200,180,420,-1,CRAIE.ret,entreE(T,k.q2[0],k.q2[0]+.6));
      return; }
    if(T>=S.q1){ /* 597, 598, 599… et après ? */
      const xs=[-25,128,281,434];
      rangN(c,T,xs,420,132,['597','598','599',T>=k.t600r?null:'?'],[...k.q1,k.q1Ap],i=>i===2?{idx:0,u:entreE(T,k.tCent1,k.tCent1+.4)}:{});
      if(T>=k.t600r) caseN(c,'600',xs[3],420,132,zoom(T,k.t600r,.5),{coul:VERT_C,lueur:pulseS(T,k.t600r),idx:0,u:entreE(T,k.tCent1,k.tCent1+.4)});
      sautsN(c,T,xs,345,'+1',[k.q1[1],k.q1[2],k.q1Ap]);
      flecheS(c,200,180,420,1,CRAIE.jaune,entreE(T,k.q1[0],k.q1[0]+.6));
      return; }
    rideauxS(c,1267,1,-105);
    if(T>=S.c2){ /* on recule : 402, 401, 400, 399 */
      flecheS(c,528,125,520,-1,CRAIE.ret,entreE(T,k.tRec,k.tRec+.6));
      if(T>=k.tReb) ecrire(c,'à rebours',528,200,52*zoom(T,k.tReb,.5),CRAIE.ret);
      rangN(c,T,XS,440,170,['402','401','400','399'],k.tR,i=>({lueur:i===2?.5+.3*Math.sin(T*4):pulseS(T,k.tR[i],k.tR[i]+.8)}));
      sautsN(c,T,XS,358,'−1',[k.tR[1]-.3,k.tR[2]-.3,k.tR[3]-.3],CRAIE.ret,44,40);
      if(T>=k.tR[2]) billetS(c,628,600,'400',.62*zoom(T,k.tR[2],.5));
      return; }
    /* l'accroche et 01 : la salle de spectacle, les sièges 397, 398, 399… et le mien, 400 */
    if(T>=k.tSpec) for(const [x,y] of [[150,260],[906,260]]) etincelle(c,x,y,12+5*Math.sin(T*3+x),'rgba(255,236,153,.8)');
    XS.forEach((x,i)=>{ const t0=k.tSiege+i*.15; if(T<t0) return;
      const vu=T>=k.tNum, quatre=i===3, fini=T>=k.tA[3];
      const lu=quatre?(fini?pulseS(T,k.tA[3]):0):(T>=S.c1?pulseS(T,k.tA[i],k.tA[i]+.8):0);
      siegeS(c,x,600,180,vu?(quatre?(fini?'400':''):['397','398','399'][i]):'',{z:zoom(T,t0,.4),lueur:lu,trou:vu&&quatre&&!fini,coul:quatre?VERT_C:'#343a40'}); });
    sautsN(c,T,XS,380,'+1',[k.tA[1]-.3,k.tA[2]-.3,k.tUn]);
    if(T>=k.t400a) billetS(c,528,110,'400',zoom(T,k.t400a,.5),pulseS(T,k.tA[3],k.tA[3]+2.5));
    if(T>=k.tMa) for(const [x,y] of [[720,330],[936,330],[828,250]]) etincelle(c,x,y,18+7*Math.sin(T*7+x));
  }

  return filmSuiteCE1(outils,{ DUR, titre:'Continuer une suite', ceinture:0, dessiner,
    mini:'397, 398, 399…<br>et après ?<div style="color:#e8590c;font-size:120px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tA[2]+.6,
    questions:[
      { choix:['510','590','600'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE('597, 598, 599, ?',[...k.q1,k.q1Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('599 + 1 = 600',[k.t599r,k.t599r,k.t599r,k.t600r,k.t600r])]; } },
      { choix:['299','310','200'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE('302, 301, 300, ?',[...k.q2,k.q2Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('300 − 1 = 299',[k.t300r,k.t300r,k.t300r,k.t299r,k.t299r])]; } } ] });
};
