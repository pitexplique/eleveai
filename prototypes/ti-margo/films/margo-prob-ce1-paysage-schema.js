/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 07 : « Les carreaux du carreleur » (micro ce1_probleme_schema), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-schema-paysage.json.
   Malik pose 48 carreaux, 30 déjà posés : barre « 48 », parts « 30 » et « ? » ; 48 − 30 = 18.
   Questions : 25 blancs + 16 bleus, où va le « ? » → A (sur le tout, 41) ; 60 carreaux, 22 gris, combien de verts → C (60 − 22 = 38).
   Le mur : des rangées de 10 carreaux (au-delà de 20, par dizaines). Questions et réponses à x < 480 (la carte est à droite).
   ============================================================ */

/* Un ouvrier debout (centre du bas x, yBas ; ≈ 330 px à s = 1) : tenue, genouillères, outil dans la main droite */
function ouvrierP7E(c,x,yBas,s=1,{haut='#1c7ed6',bas='#495057',peau='#8d5524',cheveux='#212529',genoux=0,outil=null,bras=0,T=0}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-17,-7,21,10,0,0,7); c.ellipse(17,-7,21,10,0,0,7); c.fill();
  c.fillStyle=bas; c.fillRect(-27,-150,23,142); c.fillRect(4,-150,23,142);
  if(genoux){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(-31,-92,31,30,8); c.roundRect(0,-92,31,30,8); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-42,-262,84,124,18); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(-42,-160,84,10);
  const hx=58+34*bras+4*Math.sin(T*2), hy=-170-60*bras;
  c.strokeStyle=haut; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-246); c.lineTo(-54,-160); c.moveTo(38,-246); c.lineTo(hx,hy); c.stroke();
  c.lineCap='butt'; c.fillStyle=peau; c.beginPath(); c.arc(-54,-154,10,0,7); c.arc(hx,hy,10,0,7); c.fill();
  if(outil) outil(c,hx,hy);
  c.fillStyle=peau; c.fillRect(-9,-280,18,22); c.beginPath(); c.arc(0,-306,35,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-314,36,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-306,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* La truelle (dans la main) */
function truelleP7E(c,x,y){ c.save(); c.translate(x,y); c.rotate(-.5); c.fillStyle='#8a5a2b'; c.fillRect(-5,-34,10,26);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-34); c.lineTo(-22,-70); c.lineTo(0,-96); c.lineTo(22,-70); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un carreau (coin haut gauche x, y ; côté a) : posé (plein) ou à poser (pointillés) */
function carreauP7E(c,x,y,a,coul,{pose=1,z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), m=a*(1-k)/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.fillRect(x-5,y-5,a+10,a+10); }
  if(pose){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.beginPath(); c.roundRect(x+m,y+m,a*k,a*k,4); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x+m+5,y+m+5,a*k*.3,4); }
  else { c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=2.5; c.setLineDash([6,5]); c.strokeRect(x+2,y+2,a-4,a-4); c.setLineDash([]); } }
/* Une part sous la barre (comme barreE) */
function partP7E(c,x0,L,y,h,txt,coul,{taille=60,qLueur=0}={}){ c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=6;
  c.beginPath(); c.roundRect(x0,y,L,h,8); c.fill(); c.stroke();
  if(txt!=null){ const qq=txt==='?'; if(qq&&qLueur>0){ c.fillStyle=`rgba(255,212,59,${.35*qLueur})`; c.beginPath(); c.arc(x0+L/2,y+h/2,h*.6,0,7); c.fill(); }
    ecrire(c,txt,x0+L/2,y+h/2+taille*.05,taille,qq?CRAIE.jaune:CRAIE.blanc); } }

FILMS['schema']=function(outils){
  const DUR={'00-accroche':12.825,'01-barre':5.98,'02-parts':9.44,'03-calcul':7.58,'04-question':18.725,'04b-reponse':9.595,
    '05-question':21.855,'05b-reponse':9.735,'06-appris':10.79,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-barre':1,'02-parts':1,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ba,pa,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tMalik=m0('Malik'), tQuarante0=m0('quarante-huit'), tPose0=m0('posé'), tTrente0=m0('trente'), tCombien0=m0('Combien');
  const mb=(w,n=1)=>mot('01-barre',w,n), tFais=mb('fais'), tBarre=mb('barre'), tQuaranteB=mb('quarante-huit'), tToutB=mb('tout');
  const mp=(w,n=1)=>mot('02-parts',w,n), tPartP=mp('part'), tPoseeP=mp('posée'), tTrenteP=mp('trente'), tPart2=mp('part',2), tReste=mp('reste'), tPointP=mp('point');
  const mc=(w,n=1)=>mot('03-calcul',w,n), tEnleve=mc("j'enlève"), tQuaranteC=mc('Quarante-huit'), tMoinsC=mc('moins'), tTrenteC=mc('trente'), tDixHuitC=mc('dix-huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tVingtCinqQ=mq1('vingt-cinq'), tBlancs=mq1('blancs'), tSeizeQ=mq1('seize'), tBleus=mq1('bleus'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tParts1=mr1('parts'), tTout1=mr1('tout'), tVingtCinq1=mr1('Vingt-cinq'), tPlus1=mr1('plus'), tSeize1=mr1('seize'), tQuarante1=mr1('quarante');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSoixanteQ=mq2('soixante'), tVingtDeuxQ=mq2('Vingt-deux'), tGris=mq2('gris'), tVerts=mq2('verts'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tPart2R=mr2('part'), tSoixante2=mr2('Soixante'), tMoins2=mr2('moins'), tVingtDeux2=mr2('vingt-deux'), tTrenteHuit2=mr2('trente-huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tToutA=mA('tout'), tPartsA=mA('parts'), tPointA=mA('point'), tToutA2=mA('tout',2), tAjouteA=mA("J'ajoute"), tPartA=mA('part'), tEnleveA=mA("J'enlève");
  const finTitre=tJe-.08;
  const lue=(T,a,b)=>T>=a&&T<b?.7:0, brille=T=>.6+.4*Math.sin(T*4);

  /* le grand mur : 48 places en rangées de 10 (la dernière de 8), posé depuis le bas */
  const BLEU='#4dabf7', CREME='#f8f9fa';
  function grandMur(c,T,x0,y0,a,pas,{fini=0,lue30=0,lue18=0,zT=null}={}){
    for(let i=0;i<48;i++){ const rang=4-Math.floor(i/10), col=i%10, x=x0+col*pas, y=y0+rang*pas, pose=i<30||(fini>0&&T>=fini+(i-30)*.04);
      carreauP7E(c,x,y,a,(rang+col)%2?BLEU:'#a5d8ff',{pose,lueur:i<30?lue30:lue18,z:zT==null?1:zoom(T,zT+i*.015,.35)}); } }
  function salle(c,T){
    c.fillStyle='#f1e3c8'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,560,1056,160);
    c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let x=0;x<1056;x+=88){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-40,720); c.stroke(); }
    c.fillStyle='#e9ecef'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(40,450,190,110,[40,40,8,8]); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.beginPath(); c.roundRect(64,430,40,22,6); c.fill(); }

  /* question 1 : 25 blancs (2 rangées de 10 + 5), 16 bleus (10 + 6) */
  function q1Dessin(c,T){ const a=38, pas=42, x0=18;
    for(let i=0;i<25;i++){ const t=tVingtCinqQ+i*.03; if(T<t) continue;
      carreauP7E(c,x0+(i%10)*pas,100+Math.floor(i/10)*pas,a,CREME,{z:T>=r1?1:zoom(T,t,.35),lueur:lue(T,tBlancs-.2,tSeizeQ)}); }
    for(let i=0;i<16;i++){ const t=tSeizeQ+i*.03; if(T<t) continue;
      carreauP7E(c,x0+(i%10)*pas,250+Math.floor(i/10)*pas,a,BLEU,{z:T>=r1?1:zoom(T,t,.35),lueur:lue(T,tBleus-.2,tCombienQ)}); }
    if(T>=tVingtCinqQ) rondNombreE(c,'25',452,142,28,{z:zoom(T,tVingtCinqQ,.5)});
    if(T>=tSeizeQ) rondNombreE(c,'16',452,292,28,{z:zoom(T,tSeizeQ,.5),coul:'#74c0fc'});
    const quarante=T>=r1&&T>=tQuarante1;
    if(T>=tCombienQ){ barreE(c,30,410,440,88,{tout:T>=r1&&T>=tTout1?(quarante?'41':'?'):null,parts:[],taille:62,qLueur:T>=r1&&T>=tTout1&&!quarante?brille(T):0});
      const y2=410+88+18; if(T>=r1&&T>=tParts1&&T<tTout1){ c.fillStyle='rgba(255,212,59,.25)'; c.beginPath(); c.roundRect(18,y2-12,464,112,14); c.fill(); }
      partP7E(c,30,440*25/41,y2,88,'25','rgba(248,249,250,.25)',{taille:62}); partP7E(c,30+440*25/41,440*16/41,y2,88,'16','rgba(77,171,247,.45)',{taille:62}); }
    if(T>=r1&&T>=tVingtCinq1) formuleE(c,T,240,48,['25','+','16','=','41'],[tVingtCinq1,tPlus1,tSeize1,tQuarante1,tQuarante1],62,[CRAIE.blanc,CRAIE.blanc,'#74c0fc',CRAIE.blanc,CRAIE.ok]); }

  /* question 2 : 60 carreaux, 6 rangées de 10 ; 22 gris, 38 verts */
  function q2Dessin(c,T){ const a=32, pas=38, x0=40;
    for(let i=0;i<60;i++){ const t=tSoixanteQ+i*.015; if(T<t) continue; const gris=i<22;
      carreauP7E(c,x0+(i%10)*pas,92+Math.floor(i/10)*pas,a,gris?'#868e96':'#51cf66',{z:T>=r2?1:zoom(T,t,.35),
        lueur:gris?lue(T,tVingtDeuxQ-.2,tVerts-.3):(lue(T,tVerts-.3,tCombienQ2+1)||(T>=r2&&T>=tTrenteHuit2&&T<tTrenteHuit2+1.5?.7:0))}); }
    if(T>=tSoixanteQ){ const trente=T>=r2&&T>=tTrenteHuit2;
      barreE(c,30,410,440,88,{tout:'60',parts:[],taille:62});
      const y2=516; partP7E(c,30,440*22/60,y2,88,T>=tVingtDeuxQ?'22':null,'rgba(134,142,150,.5)',{taille:62});
      partP7E(c,30+440*22/60,440*38/60,y2,88,trente?'38':(T>=tCombienQ2?'?':null),'rgba(81,207,102,.45)',{taille:62,qLueur:T>=tCombienQ2&&!trente?brille(T):0}); }
    if(T>=r2&&T>=tSoixante2) formuleE(c,T,240,48,['60','−','22','=','38'],[tSoixante2,tMoins2,tVingtDeux2,tTrenteHuit2,tTrenteHuit2],62,[CRAIE.blanc,CRAIE.blanc,'#ced4da',CRAIE.blanc,CRAIE.ok]); }

  /* la barre des 48 : x 128, w 800 ; tout 150 → 270, parts 288 → 408 */
  const BX=128, BW=800, BY=150, BH=120;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* le tout en haut, les parts dessous ; « ? » sur le tout : j'ajoute ; sur une part : j'enlève */
      const u=entreE(T,ap+.05,ap+.6); barreE(c,370,130,620,110,{tout:u>=1?'48':null,parts:[],u,taille:76});
      if(T>=tPartsA){ partP7E(c,370,620*30/48,258,110,'30','rgba(77,171,247,.45)',{taille:76});
        partP7E(c,370+620*30/48,620*18/48,258,110,'?','rgba(255,255,255,.12)',{taille:76,qLueur:T>=tPartA?brille(T):0}); }
      if(T>=tToutA) ecrire(c,'le tout',180,185,54*zoom(T,tToutA,.4),CRAIE.jaune);
      if(T>=tPartsA) ecrire(c,'les parts',180,313,54*zoom(T,tPartsA,.4),CRAIE.jaune);
      if(T>=tAjouteA-.2){ const z=zoom(T,tAjouteA-.2,.4); ecrire(c,'« ? » sur le tout :',560,465,54*z,CRAIE.blanc); ecrire(c,"j'ajoute",900,465,58*z,CRAIE.ok); }
      if(T>=tEnleveA-.2){ const z=zoom(T,tEnleveA-.2,.4); ecrire(c,'« ? » sur une part :',560,580,54*z,CRAIE.blanc); ecrire(c,"j'enlève",900,580,58*z,CRAIE.faux); }
      tab.maj(); return; }
    if(T>=q2){ q2Dessin(c,T); tab.maj(); return; }
    if(T>=q1){ q1Dessin(c,T); tab.maj(); return; }

    if(T<ba){ /* la salle de bain : le mur à moitié carrelé, Malik et sa truelle */
      salle(c,T);
      grandMur(c,T,360,110,56,64,{lue30:lue(T,tPose0-.3,tCombien0),lue18:lue(T,tCombien0,ba)});
      if(T>=tMalik-.2) ouvrierP7E(c,170,705,1.55,{haut:'#e8590c',bas:'#364fc7',genoux:1,outil:truelleP7E,bras:.3,T});
      if(T>=tQuarante0) rondNombreE(c,'48',680,60,48,{z:zoom(T,tQuarante0,.5)});
      if(T>=tTrente0) rondNombreE(c,'30',1010,494,40,{z:zoom(T,tTrente0,.5),coul:'#74c0fc'});
      tab.maj(); return; }

    /* le dessin : la barre des 48, puis les parts ; le petit mur dessous */
    const enCalc=T>=ca, dixHuit=enCalc&&T>=tDixHuitC;
    grandMur(c,T,338,505,34,38,{fini:enCalc?tDixHuitC:0,lue30:lue(T,tTrenteP-.2,tPart2),lue18:lue(T,tReste-.2,ca)});
    if(T<tBarre-.2) ecrire(c,'je fais un dessin',528,210,70*zoom(T,tFais,.4),CRAIE.jaune);
    else { barreE(c,BX,BY,BW,BH,{tout:T>=tQuaranteB?'48':null,parts:[],u:entreE(T,tBarre-.2,tQuaranteB),taille:80});
      if(T>=tToutB&&!enCalc) ecrire(c,'le tout',528,100,58*zoom(T,tToutB,.4),CRAIE.jaune); }
    const y2=BY+BH+18;
    if(T>=pa&&T>=tPartP) partP7E(c,BX,BW*30/48,y2,BH,T>=tTrenteP?'30':null,'rgba(77,171,247,.45)',{taille:80});
    if(T>=pa&&T>=tPart2) partP7E(c,BX+BW*30/48,BW*18/48,y2,BH,dixHuit?'18':(T>=tPointP?'?':null),'rgba(255,255,255,.12)',{taille:80,qLueur:(T>=tPointP&&!dixHuit)?brille(T):0});
    if(T>=pa&&T<ca){ if(T>=tPoseeP) ecrire(c,'déjà posés',BX+BW*15/48,y2+BH+30,40,CRAIE.blanc); if(T>=tReste) ecrire(c,'qui reste',BX+BW*39/48,y2+BH+30,40,CRAIE.blanc); }
    if(enCalc&&T>=tEnleve-.3){ c.fillStyle="rgba(33,37,41,.92)"; c.fillRect(BX,40,BW,100);
      if(T<tQuaranteC) ecrire(c,"j'enlève",528,92,66*zoom(T,tEnleve-.3,.4),CRAIE.faux);
      else formuleE(c,T,528,92,['48','−','30','=','18'],[tQuaranteC,tMoinsC,tTrenteC,tDixHuitC,tDixHuitC],80,[CRAIE.blanc,CRAIE.blanc,'#74c0fc',CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien en tout ?')]; phrase1.push(qa('Où je mets le « ? » ?')); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de verts ?')]; phrase2.push(qb('Quel calcul ?')); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['sur le tout',tqa('A'),tqa('tout',2)],['sur une part',tqa('B'),tqa('part')],['nulle part',tqa('C'),tqa('part',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('25 + 16 = 41',[tVingtCinq1,tPlus1,tSeize1,tQuarante1,tQuarante1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['60 + 22',tqb('A'),tqb('vingt-deux',2)],['22 − 60',tqb('B'),tqb('soixante',3)],['60 − 22',tqb('C'),tqb('vingt-deux',4)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('60 − 22 = 38',[tSoixante2,tMoins2,tVingtDeux2,tTrenteHuit2,tTrenteHuit2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-parts')-.4,'Un schéma<br>pour comprendre');
  return { clips,FIN,titre:'Les carreaux du carreleur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ba,pa,ca,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tDixHuitC&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
