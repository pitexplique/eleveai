/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 08 : « Les boutons de la couturière » (micro ce1_probleme_reponse), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-reponse-paysage.json.
   Yasmine a 40 boutons (4 rangées de 10), elle en coud 15 sur une veste : 40 − 15 = 25 ; « 25… quoi ? 25 boutons » ;
   la phrase « Il lui reste 25 boutons. » reprend les mots de la question.
   Questions : ruban de 80 cm, 30 utilisés → B (« Il reste 50 cm de ruban. ») ; robe 30 € + foulard 8 € → A (« Elle paie 38 €. »).
   Questions et réponses à x < 480 (la carte est à droite).
   ============================================================ */

/* La couturière debout (centre du bas x, yBas ; ≈ 340 px à s = 1) : chignon, mètre ruban autour du cou */
function couturiereP8E(c,x,yBas,s=1,{haut='#e64980',bas='#343a40',peau='#c68642',T=0}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-17,-7,20,10,0,0,7); c.ellipse(17,-7,20,10,0,0,7); c.fill();
  c.fillStyle=bas; c.fillRect(-26,-150,22,142); c.fillRect(4,-150,22,142);
  c.fillStyle=haut; c.beginPath(); c.roundRect(-42,-262,84,124,18); c.fill();
  c.strokeStyle=haut; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-246); c.lineTo(-54,-160); c.moveTo(38,-246); c.lineTo(62+4*Math.sin(T*2),-176); c.stroke();
  c.lineCap='butt'; c.fillStyle=peau; c.beginPath(); c.arc(-54,-154,10,0,7); c.arc(62+4*Math.sin(T*2),-170,10,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-30,-262,12,96,4); c.roundRect(18,-262,12,110,4); c.fill();
  c.fillStyle='#212529'; for(let i=0;i<6;i++){ c.fillRect(-30,-250+i*15,6,2); c.fillRect(18,-250+i*16,6,2); }
  c.fillStyle=peau; c.fillRect(-9,-280,18,22); c.beginPath(); c.arc(0,-306,35,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-314,37,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-350,20,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-306,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Un bouton rond à 4 trous (centre x, y ; rayon r) */
function boutonP8E(c,x,y,r,coul,{z=1,lueur=0}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.2)'; c.beginPath(); c.arc(x,y,r*.72,0,7); c.stroke();
  c.fillStyle='rgba(0,0,0,.45)'; for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.beginPath(); c.arc(x+u*r*.25,y+v*r*.25,r*.12,0,7); c.fill(); } }
/* La veste sur un mannequin (centre x, y du haut, largeur w) */
function vesteP8E(c,x,y,w){ const h=w*1.25; c.fillStyle='#8a5a2b'; c.fillRect(x-6,y+h,12,90); c.fillRect(x-60,y+h+84,120,12);
  c.fillStyle='#364fc7'; c.strokeStyle='#1c2f8f'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w*.22,y); c.lineTo(x-w/2,y+w*.18); c.lineTo(x-w/2,y+h); c.lineTo(x+w/2,y+h); c.lineTo(x+w/2,y+w*.18); c.lineTo(x+w*.22,y); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#1c2f8f'; c.beginPath(); c.moveTo(x,y+w*.12); c.lineTo(x,y+h); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x-w*.22,y); c.lineTo(x,y+w*.3); c.lineTo(x+w*.22,y); c.closePath(); c.fill(); }
/* La machine à coudre (x = gauche, yBas) */
function machineP8E(c,x,yBas,s=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(0,-30,260,30,6); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(170,-170,60,145,14); c.fill(); c.stroke(); c.beginPath(); c.roundRect(30,-170,200,46,18); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(40,-130,26,60,6); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(53,-70); c.lineTo(53,-48+6*Math.sin(T*10)); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(200,-186,16,0,7); c.fill(); c.restore(); }
/* Une bobine de fil */
function bobineP8E(c,x,yBas,coul){ c.fillStyle='#c08550'; c.fillRect(x-22,yBas-8,44,8); c.fillRect(x-22,yBas-60,44,8); c.fillStyle=coul; c.fillRect(x-16,yBas-52,32,44); }
/* Une phrase mot par mot : mots = [[texte, instant, souligné à partir de (ou 0)]] ; centrée en x */
function phraseMotsP8E(c,T,mots,x,y,taille,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  const ws=mots.map(([m])=>c.measureText(m).width), L=ws.reduce((a,b)=>a+b,0)+esp*(mots.length-1); let xx=x-L/2;
  mots.forEach(([m,t,s],i)=>{ if(T>=t){ ecrire(c,m,xx,y,taille*Math.min(1,zoom(T,t,.3)),coul,'left');
      if(s&&T>=s){ c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.beginPath(); c.moveTo(xx,y+taille*.62); c.lineTo(xx+ws[i]*Math.min(1,(T-s)/.3),y+taille*.62); c.stroke(); } }
    xx+=ws[i]+esp; }); }

FILMS['reponse']=function(outils){
  const DUR={'00-accroche':12.645,'01-calcul':4.885,'02-unite':7.365,'03-phrase':7.84,'04-question':22.185,'04b-reponse':9.315,
    '05-question':20.72,'05b-reponse':8.235,'06-appris':7.375,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-calcul':1,'02-unite':1,'03-phrase':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ca,un,ph,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tYasmine=m0('Yasmine'), tQuarante0=m0('quarante'), tCoud=m0('coud'), tQuinze0=m0('quinze'), tVeste=m0('veste'), tCombien0=m0('Combien');
  const mc=(w,n=1)=>mot('01-calcul',w,n), tQuaranteC=mc('Quarante'), tMoinsC=mc('moins'), tQuinzeC=mc('quinze'), tVingtCinqC=mc('vingt-cinq');
  const mu=(w,n=1)=>mot('02-unite',w,n), tQuoi=mu('quoi'), tVC3=mu('Vingt-cinq',3), tBoutonsU=mu('boutons'), tSeul=mu('seul');
  const mp=(w,n=1)=>mot('03-phrase',w,n), tPhraseP=mp('phrase'), tMots=mp('mots'), tQuestionP=mp('question'), tIl=mp('Il'), tLui=mp('lui'), tReste=mp('reste'), tVCP=mp('vingt-cinq'), tBoutonsP=mp('boutons');
  const mq1=(w,n=1)=>mot('04-question',w,n), tRuban=mq1('ruban'), tQV=mq1('quatre-vingts'), tCm=mq1('centimètres'), tUtilise=mq1('utilise'), tTrenteQ=mq1('trente');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tQV1=mr1('Quatre-vingts'), tMoins1=mr1('moins'), tTrente1=mr1('trente'), tCinquante1=mr1('cinquante'), tMesure=mr1('mesure'), tCm1=mr1('centimètres');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRobe=mq2('robe'), tTrenteQ2=mq2('trente'), tFoulard=mq2('foulard'), tHuitQ2=mq2('huit'), tCliente=mq2('cliente');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tTrente2=mr2('Trente'), tPlus2=mr2('plus'), tHuit2=mr2('huit'), tTH2=mr2('trente-huit'), tPhrase2=mr2('phrase'), tUnite2=mr2('unité'), tEuros2=mr2('euros');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCalculA=mA('calcul'), tPhraseA=mA('phrase'), tMotsA=mA('mots'), tUniteA=mA("l'unité");
  const finTitre=tJe-.08;
  const lue=(T,a,b)=>T>=a&&T<b?.7:0;

  /* la boîte de 40 boutons : 4 rangées de 10 ; les 15 derniers (rangée 4 + 5 de la rangée 3) vont sur la veste */
  const COUL_B=['#f03e3e','#fab005','#37b24d','#1c7ed6'];
  const posBoite=i=>[352+(i%10)*44,392+Math.floor(i/10)*44];
  const posVeste=j=>[856+(j%3-1)*44,200+Math.floor(j/3)*52];
  function atelier(c,T,{boiteSeule=0}={}){
    c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720); c.fillStyle='#c08550'; c.fillRect(0,600,1056,120);
    c.fillStyle='#8a5a2b'; c.fillRect(300,560,500,22); c.fillRect(320,582,18,120); c.fillRect(762,582,18,120);
    c.fillStyle='#8a5a2b'; c.fillRect(330,110,280,14); ['#e64980','#4dabf7','#fcc419','#51cf66','#845ef7'].forEach((k,i)=>bobineP8E(c,360+i*55,110,k));
    machineP8E(c,520,560,.9,T); vesteP8E(c,856,150,230);
    c.fillStyle='#e9c46a'; c.strokeStyle='#a67c2e'; c.lineWidth=5; c.beginPath(); c.roundRect(322,362,460,180,14); c.fill(); c.stroke(); }
  function boutons(c,T,{tRetire=null,lue25=0,lue15=0}={}){
    for(let i=0;i<40;i++){ const t=tQuarante0+i*.02; if(T<t) continue; const part=i>=25, j=i-25;
      let [x,y]=posBoite(i);
      if(part&&tRetire!=null&&T>=tRetire){ const u=douxE(entreE(T,tRetire+j*.06,tRetire+j*.06+.7)), [vx,vy]=posVeste(j); x+=(vx-x)*u; y+=(vy-y)*u; }
      boutonP8E(c,x,y,17,COUL_B[(i*7)%4],{z:T>=ca?1:zoom(T,t,.3),lueur:part?lue15:lue25}); } }

  /* question 1 : la règle de 0 à 80 cm (x 40 → 460), le ruban rose ; on coupe 30 cm */
  const RX=40, RW=420, cmX=v=>RX+v*RW/80;
  function q1Dessin(c,T){
    c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=3; c.fillRect(RX-12,340,RW+24,80); c.strokeRect(RX-12,340,RW+24,80);
    c.strokeStyle='#5c3d0a'; c.lineWidth=2; for(let v=0;v<=80;v+=5){ c.beginPath(); c.moveTo(cmX(v),340); c.lineTo(cmX(v),v%10?358:374); c.stroke(); }
    for(const v of [0,30,80]) ecrire(c,String(v),cmX(v),400,32,'#5c3d0a');
    if(T>=tRuban){ const z=zoom(T,tRuban,.4), coupe=T>=tTrenteQ, dy=coupe?douxE(entreE(T,tTrenteQ,tTrenteQ+.8))*190:0;
      c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=3;
      c.globalAlpha=Math.min(1,z); c.fillRect(cmX(30),250,cmX(80)-cmX(30),80); c.strokeRect(cmX(30),250,cmX(80)-cmX(30),80);
      c.fillRect(cmX(0),250+dy,cmX(30)-cmX(0),80); c.strokeRect(cmX(0),250+dy,cmX(30)-cmX(0),80); c.globalAlpha=1;
      if(coupe){ ecrire(c,'30 cm',cmX(15),250+dy+120,52,CRAIE.blanc); c.strokeStyle=CRAIE.blanc; c.setLineDash([8,6]); c.lineWidth=4; c.beginPath(); c.moveTo(cmX(30),226); c.lineTo(cmX(30),340); c.stroke(); c.setLineDash([]); }
      const lu50=T>=r1&&T>=tCinquante1; if(lu50){ c.fillStyle='rgba(255,212,59,.3)'; c.fillRect(cmX(30)-6,244,cmX(80)-cmX(30)+12,92); } }
    if(T>=tCm) ecrire(c,'80 cm',cmX(40),190,66*zoom(T,tCm,.4),CRAIE.jaune);
    if(T>=r1&&T>=tCm1){ c.strokeStyle=CRAIE.ok; c.lineWidth=5; c.beginPath(); c.moveTo(cmX(30),436); c.lineTo(cmX(30),456); c.lineTo(cmX(80),456); c.lineTo(cmX(80),436); c.stroke();
      ecrire(c,'50 cm',cmX(55),505,66*zoom(T,tCm1,.4),CRAIE.ok); }
    if(T>=r1&&T>=tQV1) formuleE(c,T,250,80,['80','−','30','=','50'],[tQV1,tMoins1,tTrente1,tCinquante1,tCinquante1],66,[CRAIE.blanc,CRAIE.blanc,'#f783ac',CRAIE.blanc,CRAIE.ok]); }

  /* question 2 : la robe 30 €, le foulard 8 € */
  function robeP8(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#be4bdb'; c.strokeStyle='#862e9c'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-34,-230); c.lineTo(34,-230); c.lineTo(44,-160); c.lineTo(90,0); c.lineTo(-90,0); c.lineTo(-44,-160); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-44,-168,88,12); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-230); c.lineTo(0,-262); c.lineTo(26,-230); c.stroke(); c.restore(); }
  function foulardP8(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#20c997'; c.strokeStyle='#087f5b'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-80,-60); c.lineTo(80,-60); c.lineTo(0,70); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const [u,v] of [[-40,-35],[0,-35],[40,-35],[-20,0],[20,0],[0,35]]){ c.beginPath(); c.arc(u,v,7,0,7); c.fill(); } c.restore(); }
  function q2Dessin(c,T){
    if(T>=tRobe){ const z=zoom(T,tRobe,.4); robeP8(c,130,470,1.3*z); }
    if(T>=tTrenteQ2) prixE(c,'30 €',130,70,66,{z:zoom(T,tTrenteQ2,.4)});
    if(T>=tFoulard) foulardP8(c,360,290,1.45*zoom(T,tFoulard,.4));
    if(T>=tHuitQ2) prixE(c,'8 €',360,70,66,{z:zoom(T,tHuitQ2,.4)});
    if(T>=r2&&T>=tTrente2) formuleE(c,T,245,545,['30','+','8','=','38'],[tTrente2,tPlus2,tHuit2,tTH2,tTH2],66,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=r2&&T>=tPhrase2){ ecrire(c,'Elle paie 38 €.',245,650,64*zoom(T,tPhrase2,.4),CRAIE.blanc);
      if(T>=tEuros2-.2){ c.font='800 64px "Segoe UI"'; const w=c.measureText('Elle paie 38 €.').width, we=c.measureText('€.').width; entoureE(c,245+w/2-we*.62,650,64,76,entreE(T,tEuros2-.2,tEuros2+.4)); } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* la méthode */
      const L=[[tCalculA,'1.','je calcule',170],[tPhraseA,'2.','une phrase qui reprend',320],[tMotsA,'','la question',400],[tUniteA,'3.',"l'unité",550]];
      L.forEach(([t,n,txt,y],i)=>{ if(T<t) return; const z=Math.min(1,zoom(T,t,.4)); ecrire(c,n,150,y,70*z,CRAIE.jaune); ecrire(c,txt,200,y,60*z,CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ q2Dessin(c,T); tab.maj(); return; }
    if(T>=q1){ q1Dessin(c,T); tab.maj(); return; }

    if(T>=ph){ /* la question reprise, puis la phrase réponse */
      if(T>=tQuestionP-.4) phraseMotsP8E(c,T,[['Combien',tQuestionP-.4],['de',tQuestionP-.4],['boutons',tQuestionP-.4,tMots],['lui',tQuestionP-.4,tMots],['reste-t-il ?',tQuestionP-.4,tMots]],528,190,64,CRAIE.blanc);
      phraseMotsP8E(c,T,[['Il',tIl],['lui',tLui,tLui],['reste',tReste,tReste],['25',tVCP],['boutons.',tBoutonsP,tBoutonsP]],528,430,84,CRAIE.ok);
      if(T>=tPhraseP&&T<tIl) ecrire(c,'une phrase',528,430,70*zoom(T,tPhraseP,.4),CRAIE.jaune);
      tab.maj(); return; }

    /* l'atelier : la boîte de 40, 15 sur la veste, il en reste 25 */
    atelier(c,T); couturiereP8E(c,160,705,1.5,{T});
    boutons(c,T,{tRetire:tVeste-.3,lue25:lue(T,tCombien0,ca)||lue(T,tBoutonsU-.1,tSeul+1)||(T>=ca&&T>=tVingtCinqC&&T<un?.6:0),lue15:lue(T,tQuinze0,tVeste+.6)});
    if(T<ca){ if(T>=tQuarante0) rondNombreE(c,'40',552,300,46,{z:zoom(T,tQuarante0,.5)});
      if(T>=tQuinze0) rondNombreE(c,'15',856,90,46,{z:zoom(T,tQuinze0,.5),coul:'#74c0fc'});
      if(T>=tCombien0) rondNombreE(c,'?',740,300,46,{z:zoom(T,tCombien0,.5)}); }
    if(T>=ca&&T<un){ bandeauE(c,528,66,640,116,entreE(T,ca,ca+.3));
      if(T>=tQuaranteC) formuleE(c,T,528,66,['40','−','15','=','25'],[tQuaranteC,tMoinsC,tQuinzeC,tVingtCinqC,tVingtCinqC],90,[CRAIE.blanc,CRAIE.blanc,'#74c0fc',CRAIE.blanc,CRAIE.ok]); }
    if(T>=un){ bandeauE(c,528,66,640,116,1);
      const bt=T>=tBoutonsU; ecrire(c,bt?'25 boutons':(T>=tQuoi?'25 … quoi ?':'25'),528,70,(bt?84:80)*(bt?zoom(T,tBoutonsU,.4):1),bt?CRAIE.ok:CRAIE.jaune); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quelle'); const phrase1=[qa('Quelle est la bonne réponse ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quelle'); const phrase2=[qb('Quelle est la bonne réponse ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['Il reste 50 rubans.',tqa('A'),tqa('rubans')],['Il reste 50 cm de ruban.',tqa('B'),tqa('ruban',2)],['Elle a utilisé 50 cm.',tqa('C'),tqa('centimètres',3)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('80 − 30 = 50',[tQV1,tMoins1,tTrente1,tCinquante1,tCinquante1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['Elle paie 38 €.',tqb('A'),tqb('euros',3)],['38.',tqb('B'),tqb('trente-huit',2)],['Elle paie 38 robes.',tqb('C'),tqb('robes')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('30 + 8 = 38',[tTrente2,tPlus2,tHuit2,tTH2,tTH2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tBoutonsP+.6,'Une phrase<br>avec l\'unité');
  return { clips,FIN,titre:'Les boutons de la couturière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ca,un,ph,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tBoutonsP&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
