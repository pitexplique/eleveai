/* ============================================================
   Série Suites CE1 — PAYSAGE 03 : « De 10 en 10, de 100 en 100 » (micro ce1_suite_10_100), 28/11/2026.
   Voix : manim/voix/ce1-suite-dix-cent-paysage.json (validée). 347 autocollants + une planche de 10 chaque jour : 347, 357, 367
   (le chiffre des dizaines change). Le camion livre des cartons de 100 : 200, 300, 400 (le chiffre des centaines change).
   Questions : 387, 397 → A (407) ; 250, 350, 450 → B (550). Ceinture jaune.
   ============================================================ */
FILMS['dix-cent']=function(outils){
  const DUR={'00-accroche':7.93,'01-dix':9.9,'02-cent':10.54,'03-question':18.41,'03b-reponse':8.54,
    '04-question':19.71,'04b-reponse':6.25,'05-appris':7.64,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ t347a:m('00-accroche','trois'), tAuto:m('00-accroche','autocollants'), tMamie:m('00-accroche','Mamie'), tPlanche:m('00-accroche','planche'), tDixA:m('00-accroche','dix'),
      tD:[m('01-dix','trois',1),m('01-dix','trois',2),m('01-dix','trois',3)], tDiz:m('01-dix','dizaines'),
      tCam:m('02-cent','camion'), tCart:m('02-cent','cartons'), tCentB:m('02-cent','cent',1), tC:[m('02-cent','deux'),m('02-cent','trois'),m('02-cent','quatre')], tCen:m('02-cent','centaines'),
      q1:[m('03-question','trois',1),m('03-question','trois',2)], q1Ap:m('03-question','après'),
      r1Dix:m('03b-reponse','Dix'), r1Plus:m('03b-reponse','plus'), r1a:m('03b-reponse','trois'), r1b:m('03b-reponse','quatre'), r1Cen:m('03b-reponse','centaine'),
      q2:[m('04-question','deux'),m('04-question','trois'),m('04-question','quatre',1)], q2Ap:m('04-question','après'),
      r2Cent:m('04b-reponse','Cent'), r2Plus:m('04b-reponse','plus'), r2a:m('04b-reponse','quatre'), r2b:m('04b-reponse','cinq'),
      aDix:m('05-appris','dix'), aDiz:m('05-appris','dizaines'), aCent:m('05-appris','cent'), aCen:m('05-appris','centaines') };
    return K; };

  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : de 10 en 10 (les dizaines), de 100 en 100 (les centaines) */
      const L=[[k.aDix,k.aDiz,'+10',['347','357','367'],1,(y,z)=>plancheS(c,110,y,.5,z)],[k.aCent,k.aCen,'+100',['200','300','400'],0,(y,z)=>cartonS(c,110,y,.85,z)]];
      L.forEach(([t0,tc,pas,N,idx,icone],r)=>{ if(T<t0) return; const y=250+r*270, xs=[340,580,820];
        icone(y,zoom(T,t0,.5));
        N.forEach((s,i)=>caseN(c,s,xs[i],y,180,zoom(T,t0+i*.15,.5),{idx,u:entreE(T,tc,tc+.4)}));
        sautsN(c,T,xs,y-80,pas,[t0+.3,t0+.5],CRAIE.jaune,40,38); });
      return; }
    if(T>=S.q2){ /* 250, 350, 450… et après ? (de 100 en 100) */
      const xs=[-25,128,281,434], y=440;
      rangN(c,T,xs,y,132,['250','350','450',T>=k.r2b?null:'?'],[...k.q2,k.q2Ap],i=>i===2?{idx:0,u:entreE(T,k.r2b,k.r2b+.4)}:{});
      if(T>=k.r2b) caseN(c,'550',xs[3],y,132,zoom(T,k.r2b,.5),{coul:VERT_C,lueur:pulseS(T,k.r2b),idx:0,u:1});
      sautsN(c,T,xs,y-72,'+100',[k.q2[1],k.q2[2],k.q2Ap],CRAIE.jaune,40,36);
      [[0,k.q2[1]],[1,k.q2[2]],[2,k.q2Ap]].forEach(([i,t])=>{ if(T>=t) cartonS(c,(xs[i]+xs[i+1])/2,205,.62,zoom(T,t,.5)); });
      return; }
    if(T>=S.q1){ /* 387, 397… et après ? (de 10 en 10) */
      const xs=[0,200,400], y=440;
      rangN(c,T,xs,y,170,['387','397',T>=k.r1b?null:'?'],[...k.q1,k.q1Ap],i=>({idx:1,u:i<2?entreE(T,k.q1[1],k.q1[1]+.4):0}));
      if(T>=k.r1b) caseN(c,'407',xs[2],y,170,zoom(T,k.r1b,.5),{coul:VERT_C,lueur:pulseS(T,k.r1b),idx:0,u:entreE(T,k.r1Cen,k.r1Cen+.4)});
      sautsN(c,T,xs,y-82,'+10',[k.q1[1],k.q1Ap],CRAIE.jaune,44,40);
      [[0,k.q1[1]],[1,k.q1Ap]].forEach(([i,t])=>{ if(T>=t) plancheS(c,(xs[i]+xs[i+1])/2,200,.42,zoom(T,t,.5)); });
      return; }
    if(T>=S.c2){ /* le camion et les cartons de 100 : 200, 300, 400 */
      const xc=-250+410*douxE(entreE(T,k.tCam-.2,k.tCam+1.2));
      camionS(c,xc,705,1,T,T<k.tCam+1.2?1:0);
      if(T>=k.tCart&&T<k.tC[0]) cartonS(c,410,640,1,zoom(T,k.tCart,.5),pulseS(T,k.tCentB,k.tCentB+1.2));
      const xs=[450,690,930];
      k.tC.forEach((t,i)=>{ if(T<t) return; for(let j=0;j<i+2;j++) cartonS(c,xs[i],648-j*94,1,zoom(T,t+j*.06,.4)); });
      rangN(c,T,xs,180,180,['200','300','400'],k.tC,()=>({idx:0,u:entreE(T,k.tCen,k.tCen+.4)}));
      sautsN(c,T,xs,100,'+100',[k.tC[1]-.25,k.tC[2]-.25],CRAIE.jaune,40,40);
      return; }
    if(T>=S.c1){ /* de 10 en 10 : 347, 357, 367 */
      const xs=[250,528,806], y=450;
      rangN(c,T,xs,y,230,['347','357','367'],k.tD,i=>({idx:1,u:entreE(T,k.tDiz,k.tDiz+.4),lueur:pulseS(T,k.tD[i],k.tD[i]+.8)}));
      sautsN(c,T,xs,y-100,'+10',[k.tD[1]-.3,k.tD[2]-.3],CRAIE.jaune,50,48);
      [0,1].forEach(i=>{ const t=k.tD[i+1]-.3; if(T>=t) plancheS(c,(xs[i]+xs[i+1])/2,150,.55,zoom(T,t,.5)); });
      return; }
    /* l'accroche : mon album de 347 autocollants ; Mamie m'offre une planche de 10 */
    if(T>=k.tAuto-.3){ const z=zoom(T,k.tAuto-.3,.5); aGrandS(c,300,290,z,()=>{
      c.fillStyle='#9c36b5'; c.strokeStyle='#5f1d73'; c.lineWidth=6; c.beginPath(); c.roundRect(140,150,320,280,18); c.fill(); c.stroke();
      c.fillStyle='#fff'; c.beginPath(); c.roundRect(165,172,270,236,12); c.fill();
      const C=['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#da77f2']; for(let i=0;i<20;i++) etincelle(c,195+(i%5)*52,205+Math.floor(i/5)*55,20,C[(i*3)%5]); }); }
    if(T>=k.t347a) caseN(c,'347',300,560,240,zoom(T,k.t347a,.5));
    if(T>=k.tPlanche){ const v=douxE(entreE(T,k.tPlanche,k.tPlanche+.7)); plancheS(c,760+300*(1-v),300,1.3,1,pulseS(T,k.tDixA,k.tDixA+1.4)); }
    if(T>=k.tMamie) for(const [x,y] of [[640,140],[880,140]]){ c.fillStyle='#ff8787'; c.beginPath(); c.moveTo(x,y+14); c.bezierCurveTo(x-30,y-10,x-14,y-32,x,y-16); c.bezierCurveTo(x+14,y-32,x+30,y-10,x,y+14); c.fill(); }
    if(T>=k.tDixA) etiquette(c,'10',760,500,T,k.tDixA,CRAIE.jaune,72);
  }

  return filmSuiteCE1(outils,{ DUR, titre:'De 10 en 10, de 100 en 100', ceinture:1, dessiner,
    mini:'347, 357, 367…<br>et après ?<div style="color:#e8590c;font-size:120px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tD[2]+.6,
    questions:[
      { choix:['407','398','497'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE('387, 397, ?',[...k.q1,k.q1Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('397 + 10 = 407',[k.r1a,k.r1a,k.r1a,k.r1b,k.r1b])]; } },
      { choix:['460','550','451'], bonne:1,
        phrase:S=>{ const k=temps(S); return [phraseE('250, 350, 450, ?',[...k.q2,k.q2Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('450 + 100 = 550',[k.r2a,k.r2a,k.r2a,k.r2b,k.r2b])]; } } ] });
};
