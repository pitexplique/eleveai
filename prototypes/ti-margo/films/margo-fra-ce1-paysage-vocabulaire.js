/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 06 : « La fenêtre du vitrier » (micro ce1_fraction_vocabulaire), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-vocabulaire-paysage.json.
   Adam, le vitrier, a posé 3 carreaux sur une fenêtre de 4 : trois quarts (3 en haut, 4 en bas).
   En bas, le DÉNOMINATEUR : en combien de parts égales on partage ; en haut, le NUMÉRATEUR : combien de parts on prend.
   Questions : le dénominateur de deux cinquièmes → A (5) ; le numérateur de trois huitièmes → C (3).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp6=' ';
/* Adam, le vitrier : combinaison grise, gants épais orange, ventouse ; (x, yBas) = les pieds (≈ 330 px à s = 1) */
function vitrierFp6E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05, hx=38+82*Math.sin(a), hy=-235+82*Math.cos(a); c.beginPath(); c.moveTo(38,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#ff922b'; c.beginPath(); c.arc(-56,-146,15,0,7); c.arc(hx,hy,15,0,7); c.fill();
  /* la ventouse */
  c.fillStyle='#495057'; c.fillRect(hx-5,hy-34,10,26); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(hx,hy-38,24,10,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-42,-190,84,10);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-294,37,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c1d1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une fenêtre de cols × rangs carreaux égaux : (x, y) = le centre, w × h ; pose = nombre de carreaux posés (ligne par ligne) ;
   lu = fonction i → 0..1 (lueur d'un carreau) */
function fenetreFp6(c,x,y,w,h,cols,rangs,pose,{lu=()=>0,z=1,T=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); w*=k; h*=k;
  const x0=x-w/2, y0=y-h/2, cw=w/cols, ch=h/rangs;
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-18,y0-18,w+36,h+36,8); c.fill(); c.stroke();
  for(let j=0;j<rangs;j++) for(let i=0;i<cols;i++){ const n=j*cols+i, px=x0+i*cw+6, py=y0+j*ch+6, pw=cw-12, ph=ch-12;
    if(n<pose){ c.fillStyle='#a5d8ff'; c.fillRect(px,py,pw,ph); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=Math.max(4,pw*.05);
      c.beginPath(); c.moveTo(px+pw*.18,py+ph*.55); c.lineTo(px+pw*.5,py+ph*.18); c.moveTo(px+pw*.4,py+ph*.8); c.lineTo(px+pw*.82,py+ph*.36); c.stroke(); }
    else { c.fillStyle='#343a40'; c.fillRect(px,py,pw,ph); }
    const l=lu(n); if(l>0){ c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=10; c.strokeRect(px+5,py+5,pw-10,ph-10); }
    c.strokeStyle='#ced4da'; c.lineWidth=12; c.strokeRect(x0+i*cw,y0+j*ch,cw,ch); } }

FILMS['vocabulaire']=function(outils){
  const DUR={'00-accroche':10.425,'01-fraction':6.375,'02-denominateur':7.775,'03-numerateur':6.37,'04-question':12.89,'04b-reponse':6.375,
    '05-question':12.645,'05b-reponse':6.27,'06-appris':8.865,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fraction':1.2,'02-denominateur':1.2,'03-numerateur':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,fr,de,nu,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAdam0=m0('Adam'), tPose0=m0('pose'), tFenetre0=m0('fenêtre'), tQuatre0=m0('quatre'), tPose0b=m0('posé'), tTrois0=m0('trois');
  const m1=(w,n=1)=>mot('01-fraction',w,n), tQuarts1=m1('quarts'), tTrois1=m1('trois',2), tQuatre1=m1('quatre');
  const m2=(w,n=1)=>mot('02-denominateur',w,n), tBas2=m2('bas'), tDen2=m2('dénominateur'), tParts2=m2('parts'), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-numerateur',w,n), tHaut3=m3('haut'), tNum3=m3('numérateur'), tPrend3=m3('prend'), tTrois3=m3('trois');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ1=mq1('deux'), tCinqQ1=mq1('cinquièmes'), tDenQ1=mq1('dénominateur');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tDen1=mr1('dénominateur'), tBas1=mr1('bas'), tCinq1=mr1('cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ2=mq2('trois'), tHuitQ2=mq2('huitièmes'), tNumQ2=mq2('numérateur');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tNum2=mr2('numérateur'), tHaut2=mr2('haut'), tTrois2=mr2('trois');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDenA=mA('dénominateur'), tNumA=mA('numérateur');
  const finTitre=tAdam0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const cl=(T,t)=>T>=t?.55+.45*Math.sin((T-t)*6):0;
  /* une fraction dans sa boîte ; luH / luB : le haut / le bas s'éclaire */
  const fracBoite=(c,x,y,num,den,{taille=110,luH=0,luB=0,z=1}={})=>{ const w=taille*2.1;
    c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(x-w/2,y-taille*1.75,w,taille*3.5,taille*.3); c.fill();
    if(luH>0){ c.fillStyle=`rgba(255,212,59,${.45*luH})`; c.beginPath(); c.roundRect(x-w/2+8,y-taille*1.6,w-16,taille*1.45,taille*.2); c.fill(); }
    if(luB>0){ c.fillStyle=`rgba(116,192,252,${.5*luB})`; c.beginPath(); c.roundRect(x-w/2+8,y+taille*.15,w-16,taille*1.45,taille*.2); c.fill(); }
    fractionE(c,num,den,x,y,taille,{coul:CRAIE.blanc,coulNum:CRAIE.jaune,coulDen:'#74c0fc',z}); };
  const facade=c=>{ c.fillStyle='#fff4e6'; c.fillRect(-170,0,1396,720); c.fillStyle='#e9ecef';
    for(let j=0;j<9;j++) for(let i=0;i<9;i++){ c.fillStyle=(i+j)%2?'#f8e1c4':'#fbead4'; c.fillRect(i*120+(j%2)*60-60,j*80,118,78); }
    c.fillStyle='#adb5bd'; c.fillRect(-170,650,1396,70); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 3 sur 4, numérateur en haut, dénominateur en bas */
      facade(c); fracBoite(c,360,360,3,4,{taille:120,luH:cl(T,tNumA)*(T>=tNumA?1:0),luB:T>=tDenA&&T<tNumA?cl(T,tDenA):0});
      if(T>=tDenA) ecrire(c,'dénominateur',740,445,62*zz(T,tDenA),'#1864ab');
      if(T>=tNumA) ecrire(c,'numérateur',740,275,62*zz(T,tNumA),'#e67700');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois huitièmes : quel est le numérateur ? */
      facade(c);
      fenetreFp6(c,240,450,400,230,4,2,T>=tHuitQ2?3:0,{lu:i=>T>=r2&&T>=tTrois2&&i<3?1:0});
      if(T>=tTroisQ2) fracBoite(c,240,165,3,T>=tHuitQ2?8:null,{taille:72,luH:T>=r2&&T>=tHaut2?cl(T,tHaut2):0});
      if(T>=r2&&T>=tNum2){ bandeauE(c,240,630,380,80,1); ecrire(c,'numérateur',240,632,48*zz(T,tNum2),'#ffa94d'); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : deux cinquièmes : quel est le dénominateur ? */
      facade(c);
      fenetreFp6(c,240,450,420,190,5,1,T>=tCinqQ1?2:0,{lu:i=>T>=r1&&T>=tCinq1?1:0});
      if(T>=tDeuxQ1) fracBoite(c,240,165,2,T>=tCinqQ1?5:null,{taille:72,luB:T>=r1&&T>=tBas1?cl(T,tBas1):0});
      if(T>=r1&&T>=tDen1){ bandeauE(c,240,630,400,80,1); ecrire(c,'dénominateur',240,632,48*zz(T,tDen1),'#74c0fc'); }
      tab.maj(); return; }

    /* la fenêtre de 4 carreaux, 3 posés (de l'accroche à l'explication) */
    facade(c);
    const pose=T>=fr?3:(T>=tTrois0?3:0);
    const expl=T>=fr;
    if(!expl){
      if(T>=tAdam0-.3) vitrierFp6E(c,150,705,1.6,{T,tend:T>=tPose0?1:0});
      if(T>=tFenetre0) fenetreFp6(c,640,330,420,420,2,2,pose,{z:zz(T,tFenetre0)});
      if(T>=tQuatre0) rondNombreE(c,'4',920,90,50,{z:zz(T,tQuatre0)});
      if(T>=tTrois0) rondNombreE(c,'3',360,120,50,{z:zz(T,tTrois0),coul:CRAIE.ok});
      tab.maj(); return; }
    const luF=i=>(T>=de&&T<nu&&T>=tParts2)?1:(T>=nu&&T>=tPrend3&&i<3?1:0);
    fenetreFp6(c,300,350,420,420,2,2,3,{lu:luF});
    const luB=T>=de&&T<nu&&T>=tBas2?cl(T,tBas2):0, luH=T>=nu&&T>=tHaut3?cl(T,tHaut3):0;
    if(T>=tTrois1) fracBoite(c,760,330,3,T>=tQuatre1?4:null,{taille:100,luB,luH});
    if(T<de&&T>=tQuarts1&&T<tTrois1){ bandeauE(c,760,330,380,110,1); ecrire(c,'trois quarts',760,332,58*zz(T,tQuarts1),'#ffa94d'); }
    if(T>=fr&&T<de&&T>=tTrois1) ecrire(c,'en haut',985,250,50,'#e67700');
    if(T>=fr&&T<de&&T>=tQuatre1) ecrire(c,'en bas',985,420,50,'#1864ab');
    if(T>=de&&T<nu&&T>=tDen2){ bandeauE(c,760,640,440,90,1); ecrire(c,'dénominateur',760,642,56*zz(T,tDen2),'#74c0fc'); }
    if(T>=de&&T<nu&&T>=tQuatre2) rondNombreE(c,'4',300,620,44,{z:zz(T,tQuatre2)});
    if(T>=nu&&T>=tNum3){ bandeauE(c,760,640,440,90,1); ecrire(c,'numérateur',760,642,56*zz(T,tNum3),'#ffd43b'); }
    if(T>=nu&&T>=tTrois3) rondNombreE(c,'3',300,620,44,{z:zz(T,tTrois3),coul:CRAIE.ok});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Dans deux cinquièmes,'),qa('quel est le dénominateur ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Dans trois huitièmes,'),qb('quel est le numérateur ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  ra('Réponse A !'); const rep1=[ra(`Le dénominateur, c'est le nombre du bas${NBp6}:`),phraseE(`5${NBp6}parts égales.`,[tCinq1,mr1('égales')])];
  rb('Réponse C !'); const rep2=[rb(`Le numérateur, c'est le nombre du haut${NBp6}:`),phraseE(`on prend 3${NBp6}parts.`,[mr2('on'),mr2('prend'),tTrois2])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5',tqa('A'),tqa('cinq')],['2',tqa('B'),tqa('deux',2)],['7',tqa('C'),tqa('sept')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',tqb('A'),tqb('huit')],['11',tqb('B'),tqb('onze')],['3',tqb('C'),tqb('trois',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-numerateur')-.3,'Numérateur,<br>dénominateur');
  return { clips,FIN,titre:'La fenêtre du vitrier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,fr,de,nu,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
