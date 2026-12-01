/* ============================================================
   Série Suites CM2 — SHORT 03 : « Le chiot sur la balance » (micro croissante), 29/11/2026.
   Voix : manim/voix/cm2-suite-croissante-short.json (validée). Le chiot pesé chaque mois : 1,2 kg ; 1,8 ; 2,5… puis 2,3
   (oups, il a joué au foot !). Cette suite est… C (ni l'une ni l'autre). Commentaire : invente une suite décroissante
   avec des nombres à virgule. Ceinture orange.
   ⭐ Carte à droite sous l'ardoise, Ti Margo petit à gauche pendant la question (filmSuiteS).
   ============================================================ */
/* Le chiot assis : (x, yBas) = sous ses pattes ; s l'échelle ; T fait remuer la queue doucement */
function chiotC2(c,x,yBas,s=1,T=0,z=1){ if(z<=0) return; s*=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(s,s);
  const brun='#c08552', fonce='#7f4f24', clair='#f3d9b1';
  /* la queue */
  c.save(); c.translate(48,-40); c.rotate(-.6+.35*Math.sin(T*3)); c.strokeStyle=brun; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(30,-20,34,-56); c.stroke(); c.restore();
  /* le corps assis et les pattes */
  c.fillStyle=brun; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.ellipse(0,-58,58,62,0,0,7); c.fill(); c.stroke();
  c.fillStyle=clair; c.beginPath(); c.ellipse(-4,-50,30,40,0,0,7); c.fill();
  c.fillStyle=brun; for(const d of [-26,22]){ c.beginPath(); c.roundRect(d-12,-40,26,40,12); c.fill(); c.stroke(); }
  c.fillStyle=clair; for(const d of [-26,22]){ c.beginPath(); c.ellipse(d+1,-4,16,9,0,0,7); c.fill(); }
  /* la tête */
  c.save(); c.translate(0,-140); c.rotate(.06*Math.sin(T*1.3));
  c.fillStyle=fonce; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*44,6,18,38,d*.35,0,7); c.fill(); }
  c.fillStyle=brun; c.strokeStyle=fonce; c.lineWidth=4; c.beginPath(); c.arc(0,0,46,0,7); c.fill(); c.stroke();
  c.fillStyle=clair; c.beginPath(); c.ellipse(0,20,26,20,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,10,9,7,0,0,7); c.fill();
  for(const d of [-1,1]){ c.beginPath(); c.arc(d*18,-10,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*18+2,-12,2.5,0,7); c.fill(); c.fillStyle='#212529'; }
  c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(4,34,8,10,0,0,Math.PI); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-7,24,7,.2,Math.PI-.4); c.stroke(); c.beginPath(); c.arc(7,24,7,.4,Math.PI-.2); c.stroke();
  c.restore();
  /* le collier rouge */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-34,-108,68,12,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-94,7,0,7); c.fill();
  c.restore(); }
/* La balance : un plateau, l'écran devant avec le poids ; (x, yHaut) = le dessus du plateau ; lueur sur l'écran */
function balanceC2(c,x,yHaut,w,s,lueur=0,coulTxt='#8ce99a'){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4;
  c.beginPath(); c.roundRect(x-w/2,yHaut,w,26,10); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-w/2+14,yHaut+26,w-28,52,10); c.fill(); c.stroke();
  const ew=w*.6, eh=40; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-ew/2-10,yHaut+32-6,ew+20,eh+12,12); c.fill(); }
  c.fillStyle='#1b2a1f'; c.beginPath(); c.roundRect(x-ew/2,yHaut+32,ew,eh,8); c.fill();
  if(s) ecrire(c,s,x,yHaut+32+eh/2+2,36,coulTxt); }
/* Le ballon de foot : (x, y) le centre, r le rayon, a la rotation */
function footC2(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; const pent=(px,py,rr)=>{ c.beginPath(); for(let i=0;i<5;i++){ const t=-Math.PI/2+i*2*Math.PI/5; c.lineTo(px+Math.cos(t)*rr,py+Math.sin(t)*rr); } c.closePath(); c.fill(); };
  pent(0,0,r*.32); for(let i=0;i<5;i++){ const t=-Math.PI/2+i*2*Math.PI/5; pent(Math.cos(t)*r*.82,Math.sin(t)*r*.82,r*.2); }
  c.restore(); }
/* Une flèche droite (de (x1,y1) à (x2,y2)) tracée de u = 0 à 1 */
function flecheDroiteC2(c,x1,y1,x2,y2,u,coul,ep=8){ if(u<=0) return; u=Math.min(1,u); const xe=x1+(x2-x1)*u, ye=y1+(y2-y1)*u;
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=ep; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe,ye); c.stroke();
  if(u>=1){ const a=Math.atan2(y2-y1,x2-x1); c.beginPath(); c.moveTo(x2+Math.cos(a)*8,y2+Math.sin(a)*8); c.lineTo(x2-Math.cos(a-.5)*26,y2-Math.sin(a-.5)*26); c.lineTo(x2-Math.cos(a+.5)*26,y2-Math.sin(a+.5)*26); c.closePath(); c.fill(); } }

FILMS['croissante']=function(outils){
  const DUR={'00-accroche':11.83,'01-question':18.11,'01b-reponse':7.415,'02-commentaire':7.11,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m, R='01b-reponse', C='02-commentaire';
    K={ tChiot:m('00-accroche','chiot'), tMois:m('00-accroche','mois'),
      ta:[m('00-accroche','un'),m('00-accroche','un',2),m('00-accroche','deux',2),m('00-accroche','deux',3)], tPuis:m('00-accroche','puis'),
      tOups:m('00-accroche','Oups'), tFoot:m('00-accroche','foot'),
      q:[m('01-question','Un'),m('01-question','un',2),m('01-question','deux',2),m('01-question','deux',3)],
      qCette:m('01-question','Cette'), qSuite:m('01-question','suite'), qEst:m('01-question','est'),
      rUne:m(R,'Une'), rSeule:m(R,'seule'), rDesc:m(R,'descente'), rCr:m(R,'croissante'),
      rNi:[m(R,'Ni'),m(R,"l'une"),m(R,'ni',2),m(R,"l'autre")],
      cInv:m(C,'invente'), cDec:m(C,'décroissante'), cVirg:m(C,'virgule'), cEcris:m(C,'Écris-la') };
    return K; };

  const P=[1.2,1.8,2.5,2.3], PS=['1,2','1,8','2,5','2,3'];
  const XS=[180,420,660,900], YC=525, XB=[620,715,810,905], YB=410, HB=v=>v*115;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : invente une suite décroissante avec des nombres à virgule */
      if(T>=k.cInv) ecrire(c,'Invente une suite',528,110,58*zoom(T,k.cInv,.5),CRAIE.blanc);
      if(T>=k.cDec) ecrire(c,'décroissante',528,190,70*zoom(T,k.cDec,.5),CRAIE.r0);
      if(T>=k.cVirg) ecrire(c,'avec des nombres à virgule',528,270,50*zoom(T,k.cVirg,.5),CRAIE.jaune);
      const xs=[180,420,660,900], y=420;
      for(let i=0;i<4;i++){ const t=k.cDec+.15*i; if(T>=t) carteN(c,'?',xs[i],y,170,110,zoom(T,t,.5),{trou:true,lueur:T>=k.cEcris?pulseS(T,k.cEcris,1e9,i):0}); }
      for(let i=0;i<3;i++) signeN(c,'>',(xs[i]+xs[i+1])/2,y,T,k.cDec+.6+i*.15,CRAIE.r0,56);
      if(T>=k.cEcris) for(const [x,y2] of [[80,110],[976,110],[80,560],[976,560]]) etincelle(c,x,y2,16+7*Math.sin(T*6+x));
      return; }
    /* le poids affiché : celui du dernier nombre dit */
    let i0=-1; k.ta.forEach((t,i)=>{ if(T>=t) i0=i; });
    if(T>=S.q&&T<S.r) k.q.forEach((t,i)=>{ if(T>=t) i0=i; });
    const lb=i0>=0?pulseS(T,(T>=S.q&&T<S.r?k.q:k.ta)[i0],(T>=S.q&&T<S.r?k.q:k.ta)[i0]+.8):0;
    /* la balance et le chiot (il grandit un peu avec son poids) */
    if(T>=k.tChiot){ const z=zoom(T,k.tChiot,.5);
      aGrandS(c,280,360,z,()=>{ balanceC2(c,280,360,340,i0>=0?PS[i0]+NBSP+'kg':'',lb,i0===3?'#ffa94d':'#8ce99a');
        chiotC2(c,280,360,.98+.3*(i0>=0?(P[i0]-1.2)/1.3:0),T); }); }
    /* le ballon de foot : il roule jusqu'au chiot */
    if(T>=k.tOups){ const u=douxE(entreE(T,k.tOups,k.tFoot+.4)); footC2(c,70+u*430,404,34*Math.min(1,zoom(T,k.tOups,.5)),u*7); }
    /* le graphique : une barre par mois */
    if(T>=k.tMois){ c.globalAlpha=entreE(T,k.tMois,k.tMois+.4); c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.moveTo(565,YB); c.lineTo(960,YB); c.stroke(); c.globalAlpha=1; }
    k.ta.forEach((t,i)=>{ if(T>=t) barreN(c,XB[i],YB,64,HB(P[i]),i===3?'#ff922b':'#4dabf7',entreE(T,t,t+.5)/1,lb&&i===i0?lb:0); });
    if(T>=k.rDesc) flecheDroiteC2(c,XB[2]+6,YB-HB(P[2])-30,XB[3]+6,YB-HB(P[3])-30,entreE(T,k.rDesc,k.rDesc+.5),CRAIE.faux,7);
    /* les cartes : 1,2 kg ; 1,8 ; 2,5 ; 2,3 */
    if(T>=k.ta[0]&&T<S.r) ecrire(c,'en kg',XS[0],YC+74,30*zoom(T,k.ta[0],.5),CRAIE.gris);
    k.ta.forEach((t,i)=>{ if(T>=t) carteN(c,PS[i],XS[i],YC,170,100,zoom(T,t,.5),{lueur:T>=S.q&&T<S.r?pulseS(T,k.q[i],k.q[i]+.8):0,coul:i===3&&T>=k.rDesc?'#c92a2a':'#343a40'}); });
    /* la réponse : « < », « < », puis « > » : une descente */
    if(T>=S.r){ for(let i=0;i<2;i++) signeN(c,'<',(XS[i]+XS[i+1])/2,YC,T,k.rUne+i*.2,CRAIE.ok,52);
      signeN(c,'>',(XS[2]+XS[3])/2,YC,T,k.rDesc,CRAIE.faux,60);
      if(T>=k.rCr) barreS(c,'croissante',270,630,64,entreE(T,k.rCr+.2,k.rCr+.7));
      if(T>=k.rNi[0]) ecrire(c,"ni l'une ni l'autre !",740,630,50*zoom(T,k.rNi[0],.5),CRAIE.jaune);
      if(T>=k.rNi[3]) for(const [x,y] of [[540,120],[990,90],[528,450]]) etincelle(c,x,y,16+6*Math.sin(T*6+x)); }
  }

  return filmSuiteS(outils,{ DUR, titre:'Le chiot sur la balance', ceinture:2, dessiner,
    choix:['croissante','décroissante',`<span style="font-size:.82em">ni l'une ni l'autre</span>`], bonne:2,
    phrase:S=>{ const k=temps(S); return [phraseE(`1,2${NBSP}; 1,8${NBSP}; 2,5${NBSP}; 2,3. Cette${NBSP}suite${NBSP}est…`,[...k.q,k.qCette])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('Une seule descente :',[k.rUne,k.rSeule,k.rDesc]),phraseE("ni l'une ni l'autre !",k.rNi)]; },
    mini:S=>{ const k=temps(S); return [k.ta[3]+.6,'1,2 ; 1,8 ; 2,5 ; 2,3…<br>croissante ?',[['1,2  1,8  2,5  2,3','#ffd43b'],['?','#8ce99a']]]; } });
};
