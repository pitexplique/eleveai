/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 07 : « Les bouquets du fleuriste » (micro ce1_calcul_tables_multiplication), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-tables-mult-paysage.json.
   Quatre bouquets de cinq roses : 4 × 5 = 5, 10, 15, 20 ; la table de 5 ; dans l'autre sens, 5 × 4 = 20 (5 rangées de 4) ; dans 20, 4 fois 5.
   Questions : 6 tricycles de 3 roues → B (18) ; 4 × ? = 28 → A (7). CE1 : « × » écrit, la voix dit « fois ». Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

/* Une rose (la tête) : (x, y) = le centre ; r = le rayon */
function roseE_tm(c,x,y,r,{z=1,lueur=0,coul='#e03131'}={}){ if(z<=0) return; const k=Math.min(1.15,z); r*=k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#7a1010'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,16,16,.75)'; c.lineWidth=Math.max(2,r*.09); c.beginPath(); c.arc(x,y,r*.62,.4,4.6); c.stroke();
  c.beginPath(); c.arc(x+r*.05,y-r*.02,r*.3,2.2,7.4); c.stroke(); }
/* Un bouquet de n roses (4 ou 5) dans un cornet de papier noué d'un ruban : (x, yBas) = la pointe du cornet ; s = l'échelle */
function bouquetRosesE_tm(c,x,yBas,n,s,{z=1,lueur=0,k=0}={}){ if(z<=0) return; const q=s*Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(q,q);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.42*lueur})`; c.beginPath(); c.ellipse(0,-120,112,140,0,0,7); c.fill(); }
  const P=n===5?[[-68,-160],[-34,-184],[0,-194],[34,-184],[68,-160]]:[[-51,-166],[-17,-190],[17,-190],[51,-166]];
  c.strokeStyle='#2f9e44'; c.lineWidth=6; P.forEach(([hx,hy])=>{ c.beginPath(); c.moveTo(0,-30); c.quadraticCurveTo(hx*.3,(hy-30)/2,hx,hy); c.stroke(); });
  c.fillStyle='#51cf66'; [[-34,-120,-.7],[36,-115,.7]].forEach(([lx,ly,a])=>{ c.beginPath(); c.ellipse(lx,ly,16,7,a,0,7); c.fill(); });
  const COUL=['#e03131','#f06595','#c2255c','#ff6b6b','#e64980'];
  P.forEach(([hx,hy],i)=>roseE_tm(c,hx,hy,22,{coul:COUL[(i+k)%5]}));
  c.fillStyle=['#fff3bf','#e7f5ff','#fff0f6','#ebfbee'][k%4]; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-62,-118); c.lineTo(62,-118); c.lineTo(10,0); c.lineTo(-10,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e64980'; c.fillRect(-26,-62,52,14); for(const sx of [-1,1]){ c.beginPath(); c.moveTo(0,-55); c.quadraticCurveTo(sx*40,-84,sx*34,-44); c.closePath(); c.fill(); }
  c.restore(); }
/* Un tricycle de profil, ses trois roues bien visibles : (x, yBas) ; s = l'échelle */
function tricycleE_tm(c,x,yBas,s,coul,{z=1,lueur=0}={}){ if(z<=0) return; const q=s*Math.min(1.12,z);
  c.save(); c.translate(x,yBas); c.scale(q,q);
  const R=[[52,-42,42],[-62,-28,28],[-22,-28,28]];
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; R.forEach(([wx,wy,r])=>{ c.beginPath(); c.arc(wx,wy,r*1.35,0,7); c.fill(); }); }
  c.strokeStyle=coul; c.lineWidth=11; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-62,-28); c.lineTo(-22,-28); c.lineTo(-30,-78); c.stroke();
  c.beginPath(); c.moveTo(-42,-28); c.lineTo(30,-92); c.lineTo(52,-42); c.stroke();
  c.beginPath(); c.moveTo(30,-92); c.lineTo(24,-124); c.stroke();
  c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(24,-124); c.lineTo(4,-130); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-30,-84,26,9,0,0,7); c.fill(); c.lineCap='butt'; c.lineJoin='miter';
  R.forEach(([wx,wy,r])=>{ c.strokeStyle='#212529'; c.lineWidth=r*.28; c.beginPath(); c.arc(wx,wy,r*.86,0,7); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,wy,r*.22,0,7); c.fill(); });
  c.restore(); }

FILMS['tables-mult']=function(outils){
  const DUR={'00-accroche':10.285,'01-paquets':7.26,'02-table':4.785,'03-deux-sens':8.925,'04-question':14.83,'04b-reponse':9.81,
    '05-question':11.635,'05b-reponse':13.06,'06-appris':11.53,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-paquets':1,'02-table':1,'03-deux-sens':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pq,tb,ds,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide=m0("J'aide"), tCinq0=m0('cinq'), tQuatre0=m0('quatre'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-paquets',w,n), tQ1=m1('quatre',2), tF1=m1('fois'), tC1=m1('cinq',2), tN1=[m1('Cinq',3),m1('dix'),m1('quinze'),m1('vingt')];
  const m2=(w,n=1)=>mot('02-table',w,n), tQ2=m2('Quatre'), tF2=m2('fois'), tC2=m2('cinq'), tV2=m2('vingt'), tLa=m2('la'), tTable=m2('table'), tDe2=m2('de'), tC2b=m2('cinq',2);
  const m3=(w,n=1)=>mot('03-deux-sens',w,n), tDans=m3('Dans'), tC3=m3('cinq'), tF3=m3('fois'), tQ3=m3('quatre'), tV3=m3('vingt'),
    tV3b=m3('vingt',2), tCombien3=m3('combien'), tF3b=m3('fois',2), tC3b=m3('cinq',2), tQ3b=m3('Quatre',2), tF3c=m3('fois',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tUn=mq1('Un'), tTroisQ=mq1('trois'), tRouesQ=mq1('roues'), tSixQ=mq1('six');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tSix1=mr1('Six'), tFois1=mr1('fois'), tTrois1=mr1('trois'),
    tN1r=[mr1('Trois',2),mr1('six',2),mr1('neuf'),mr1('douze'),mr1('quinze'),mr1('dix-huit')], tDH=mr1('Dix-huit',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuatreQ2=mq2('Quatre'), tFoisQ2=mq2('fois'), tCombienQ2=mq2('combien'), tEgaleQ2=mq2('égale'), t28Q=mq2('vingt-huit');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tTable2=mr2('table'),
    tN2=[mr2('quatre',2),mr2('huit'),mr2('douze'),mr2('seize'),mr2('vingt'),mr2('vingt-quatre'),mr2('vingt-huit')], tSept2=mr2('Sept'), tFoisS=mr2('fois'),
    tQ2r=mr2('Quatre',3), tF2r=mr2('fois',2), tS2r=mr2('sept',2), t28r=mr2('vingt-huit',2);
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAide-.08;

  /* la boutique : mur, étagère, comptoir ; 4 bouquets de 5 roses sur le comptoir */
  const BX=[210,422,634,846], CPT=560;
  function boutique(c){ c.fillStyle='#4b3b5c'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.06)'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,44,CPT);
    c.fillStyle='#a0522d'; c.fillRect(0,CPT,1056,720-CPT); c.fillStyle='#8a4520'; c.fillRect(0,CPT,1056,16);
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; for(let x=60;x<1056;x+=160){ c.beginPath(); c.moveTo(x,CPT+30); c.lineTo(x,720); c.stroke(); } }
  function bouquets(c,T){ const enPq=T>=pq&&T<ds;
    BX.forEach((x,k)=>{ const t=k?tQuatre0+k*.22:tCinq0; if(T<t) return;
      const lu=enPq&&T>=tN1[k]?.8:((T>=tCinq0&&T<tQuatre0&&k===0)?.6:0);
      bouquetRosesE_tm(c,x,CPT+8,5,1.3,{z:T>=pq?1:zoom(T,t,.4),lueur:lu,k});
      if(enPq&&T>=tN1[k]) rondNombreE(c,['5','10','15','20'][k],x,CPT+82,44,{z:zoom(T,tN1[k],.5),coul:CRAIE.ok});
      else if(T<ds&&(T>=tCinq0&&k===0||T>=tQuatre0)) rondNombreE(c,'5',x,CPT+82,40,{z:zoom(T,k?t:tCinq0,.5)}); }); }

  /* 5 rangées de 4 roses */
  const GX=i=>420+i*110, GY=j=>212+j*92;
  function rangees(c,T){ const cols=T>=tQ3b&&T<ap;
    for(let j=0;j<5;j++) for(let i=0;i<4;i++){ const t=ds+.15+j*.12; if(T<t) continue;
      const lu=cols&&T>=tQ3b+i*.12?.8:0; roseE_tm(c,GX(i),GY(j),34,{z:zoom(T,t,.4),lueur:lu,coul:['#e03131','#f06595','#c2255c','#ff6b6b','#e64980'][(i+j)%5]}); }
    if(T>=tQ3) for(let j=0;j<5;j++) rondNombreE(c,'4',GX(3)+110,GY(j),32,{z:zoom(T,tQ3+j*.08,.5),coul:CRAIE.r1});
    if(T>=tC3b) for(let i=0;i<4;i++) rondNombreE(c,'5',GX(i),GY(4)+78,30,{z:zoom(T,tC3b+i*.08,.5),coul:CRAIE.r0}); }

  /* question 1 : 6 tricycles de 3 roues (2 rangées de 3) */
  const TRX=[135,355], TRY=[290,470,650], TRC=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9','#0c8599'];
  function tricycles(c,T){ const rep=T>=r1;
    for(let k=0;k<6;k++){ const x=TRX[k%2], y=TRY[Math.floor(k/2)], t=k?tSixQ+k*.15:tUn; if(T<t&&!rep) continue;
      const lu=rep?(T>=tN1r[k]&&T<tDH+.8?.8:0):(k===0&&T>=tTroisQ&&T<tSixQ?.8:0);
      tricycleE_tm(c,x+8,y,1.15,TRC[k],{z:rep?1:zoom(T,t,.4),lueur:lu});
      if(rep){ if(T>=tN1r[k]) rondNombreE(c,['3','6','9','12','15','18'][k],x-40,y+30,32,{z:zoom(T,tN1r[k],.5),coul:CRAIE.ok}); }
      else if(T>=tTroisQ&&(k===0||T>=t)) rondNombreE(c,'3',x-40,y+30,30,{z:zoom(T,k?t:tTroisQ,.5)}); }
    if(!rep){ if(T>=tSixQ){ bandeauE(c,250,80,420,104,entreE(T,tSixQ-.2,tSixQ+.1)); ecrire(c,'6 tricycles',250,80,70*zoom(T,tSixQ,.4),CRAIE.blanc); } }
    else { bandeauE(c,250,80,440,104,entreE(T,tSix1-.2,tSix1+.1));
      formuleM(c,T,250,80,['6','×','3','=','18'],[tSix1,tFois1,tTrois1,tN1r[5],tN1r[5]],78,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } }

  /* question 2 : 4 × ? = 28 ; un bouquet de 4 roses, combien de fois pour 28 roses ? */
  function question2(c,T){ const rep=T>=r2;
    bandeauE(c,250,80,460,110,rep?1:entreE(T,tQuatreQ2-.2,tQuatreQ2+.1));
    if(!rep) formuleM(c,T,250,80,['4','×','?','=','28'],[tQuatreQ2,tFoisQ2,tCombienQ2,tEgaleQ2,t28Q],88,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    else formuleM(c,T,250,80,['4','×',T>=tS2r?'7':'?','=','28'],[r2,r2,r2,r2,r2],88,[CRAIE.blanc,CRAIE.jaune,T>=tS2r?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    if(!rep){
      if(T>=tQuatreQ2){ bouquetRosesE_tm(c,130,560,4,1.35,{z:zoom(T,tQuatreQ2,.4)}); rondNombreE(c,'4',130,630,38,{z:zoom(T,tQuatreQ2,.5)}); }
      if(T>=tCombienQ2) ecrire(c,'× ?',345,420,96*zoom(T,tCombienQ2,.5),CRAIE.jaune);
      return; }
    /* la table de 4 défile : 7 bouquets de 4 */
    for(let k=0;k<7;k++){ const x=k<4?70+k*112:126+(k-4)*112, y=k<4?330:560; if(T<tN2[k]) continue;
      bouquetRosesE_tm(c,x,y-34,4,.82,{z:zoom(T,tN2[k],.4),lueur:T>=tSept2&&T<tQ2r?.6:0});
      rondNombreE(c,['4','8','12','16','20','24','28'][k],x,y+14,32,{z:zoom(T,tN2[k],.5),coul:k===6?CRAIE.ok:CRAIE.jaune}); }
    if(T>=tSept2){ bandeauE(c,250,672,170,80,1); ecrire(c,'7 fois',250,672,52*zoom(T,tSept2,.4),CRAIE.ok); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L1=['1.','4','×','5','=','5','+','5','+','5','+','5'], t1=[mA('Quatre'),mA('Quatre'),mA('fois'),mA('cinq'),mA("c'est"),mA('cinq',2),mA('plus'),mA('cinq',3),mA('plus',2),mA('cinq',4),mA('plus',3),mA('cinq',5)];
      formuleM(c,T,528,220,L1,t1,74,L1.map((s,k)=>k===0?CRAIE.jaune:(s==='×'?CRAIE.jaune:CRAIE.blanc)));
      if(T>=mA('Je')){ ecrire(c,'2.',150,370,74*zoom(T,mA('Je'),.4),CRAIE.jaune); ecrire(c,'je récite mes tables',580,370,70*zoom(T,mA('Je'),.12),CRAIE.blanc); }
      const L3=['3.','4','×','5','=','5','×','4'], t3=[mA('Et'),mA('quatre',2),mA('fois',2),mA('cinq',6),mA('pareil'),mA('cinq',7),mA('fois',3),mA('quatre',3)];
      formuleM(c,T,528,520,L3,t3,74,L3.map((s,k)=>k===0||s==='×'?CRAIE.jaune:CRAIE.blanc));
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ tricycles(c,T); tab.maj(); return; }

    boutique(c);
    if(T<ds){ bouquets(c,T);
      if(T<pq){
        if(T>=tCinq0){ bandeauE(c,528,80,640,110,entreE(T,tCinq0-.2,tCinq0+.1)); ecrire(c,'bouquets de 5 roses',528,80,72*zoom(T,tCinq0,.4),CRAIE.blanc); }
        if(T>=tQuatre0){ bandeauE(c,400,200,400,100,entreE(T,tQuatre0-.2,tQuatre0+.1)); ecrire(c,'4 bouquets',400,200,68*zoom(T,tQuatre0,.4),CRAIE.jaune); }
        if(T>=tCombien0) ecrire(c,'?',720,200,120*zoom(T,tCombien0,.5),CRAIE.jaune);
      } else if(T<tb){
        bandeauE(c,528,80,420,110,entreE(T,tQ1-.2,tQ1+.1));
        formuleM(c,T,528,80,['4','×','5'],[tQ1,tF1,tC1],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      } else {
        bandeauE(c,528,80,560,110,1);
        formuleM(c,T,528,80,['4','×','5','=','20'],[tQ2,tF2,tC2,tV2,tV2],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
        if(T>=tLa){ bandeauE(c,528,200,520,100,entreE(T,tLa-.2,tLa+.1));
          formuleM(c,T,528,200,['la','table','de','5'],[tLa,tTable,tDe2,tC2b],70,[CRAIE.jaune,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]); } }
    } else { /* dans l'autre sens : 5 rangées de 4 */
      rangees(c,T);
      bandeauE(c,528,80,560,110,entreE(T,tC3-.2,tC3+.1));
      formuleM(c,T,528,80,['5','×','4','=','20'],[tC3,tF3,tQ3,tV3,tV3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tV3b){ bandeauE(c,165,400,280,100,entreE(T,tV3b-.2,tV3b+.1));
        formuleM(c,T,165,400,['20','=',T>=tQ3b?'4':'?','×','5'],[tV3b,tV3b,tCombien3,tF3b,tC3b],62,[CRAIE.blanc,CRAIE.blanc,T>=tQ3b?CRAIE.ok:CRAIE.jaune,CRAIE.jaune,CRAIE.blanc]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[phraseE('Un tricycle a 3 roues. Combien de roues pour 6 tricycles ?',[tUn,mq1('tricycle'),mq1('a'),tTroisQ,tRouesQ,mq1('Combien'),mq1('de'),mq1('roues',2),mq1('pour'),tSixQ,mq1('tricycles'),mq1('tricycles')])],pause:pause1,
      choix:[['9',tqa('A'),tqa('neuf')],['18',tqa('B'),tqa('dix-huit')],['15',tqa('C'),tqa('quinze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('6 × 3 = 18',[tSix1,tFois1,tTrois1,tN1r[5],tN1r[5]])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[phraseE('4 × ? = 28',[tQuatreQ2,tFoisQ2,tCombienQ2,tEgaleQ2,t28Q])],pause:pause2,
      choix:[['7',tqb('A'),tqb('sept')],['6',tqb('B'),tqb('six')],['24',tqb('C'),tqb('vingt-quatre')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('4 × 7 = 28',[tQ2r,tF2r,tS2r,t28r,t28r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-table')-.4,'La table<br>de 5 :<br>4 × 5 ?');
  return { clips,FIN,titre:'Les bouquets du fleuriste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pq,tb,ds,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tV2&&T<tb+1.5)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
