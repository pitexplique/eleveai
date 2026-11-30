/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 02 : « Les plants du pépiniériste » (micro ce2_probleme_une_etape), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-une-etape-paysage.json.
   Théo a 150 plants (15 plateaux de 10) : 90 citronniers, les autres orangers. Barre « 150 », parts « 90 » et « ? » ;
   150 − 90 = 60 ; je vérifie : 90 + 60 = 150.
   Questions : 75 + 48 → A (123) ; 200 pots, 130 pleins → B (70).
   Questions et réponses à x < 480 (la carte est à droite).
   ============================================================ */

/* Le pépiniériste (centre du bas x, yBas ; ≈ 340 px à s = 1) : tablier vert, casquette, arrosoir */
function pepinieristeP2E(c,x,yBas,s=1,{T=0,peau='#e0ac69'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#5c3d0a'; c.beginPath(); c.ellipse(-17,-7,21,10,0,0,7); c.ellipse(17,-7,21,10,0,0,7); c.fill();
  c.fillStyle='#495057'; c.fillRect(-27,-150,23,142); c.fillRect(4,-150,23,142);
  c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(-42,-262,84,124,18); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-36,-230,72,150,10); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-14,-190,28,22,4); c.fill();
  const hx=62+3*Math.sin(T*2), hy=-176;
  c.strokeStyle='#ff922b'; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-246); c.lineTo(-54,-160); c.moveTo(38,-246); c.lineTo(hx,hy); c.stroke();
  c.lineCap='butt'; c.fillStyle=peau; c.beginPath(); c.arc(-54,-154,10,0,7); c.arc(hx,hy,10,0,7); c.fill();
  /* l'arrosoir */
  c.save(); c.translate(hx+10,hy+40); c.fillStyle='#4dabf7'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.roundRect(-20,-30,64,54,8); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(44,0); c.lineTo(90,-34); c.lineTo(96,-26); c.lineTo(44,14); c.closePath(); c.fill(); c.stroke();
  c.lineWidth=6; c.beginPath(); c.arc(12,-30,20,Math.PI,0); c.stroke(); c.restore();
  c.fillStyle=peau; c.fillRect(-9,-280,18,22); c.beginPath(); c.arc(0,-306,35,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-304,4.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-294,13,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(0,-318,36,Math.PI,0); c.fill(); c.fillRect(0,-322,58,10);
  c.restore(); }
/* Un plateau de 10 petits plants en pots (centre x, y ; w) ; fruit = couleur des fruits ; pleins/vides pour les pots */
function plateauP2E(c,x,y,w,fruit,{z=1,lueur=0,n=10}={}){ if(z<=0) return; zk(c,x,y,z); const h=w*.46, p=w/5;
  lueurE(c,0,0,w*.62,h*.8,lueur);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,6); c.fill();
  for(let i=0;i<n;i++){ const px=-w/2+p/2+(i%5)*p, py=-h/4+Math.floor(i/5)*h/2;
    c.fillStyle='#c2410c'; c.beginPath(); c.arc(px,py,p*.36,0,7); c.fill();
    if(fruit){ c.fillStyle='#2f9e44'; c.beginPath(); c.arc(px,py-p*.1,p*.32,0,7); c.fill(); c.fillStyle=fruit; c.beginPath(); c.arc(px+p*.12,py-p*.12,p*.12,0,7); c.fill(); } }
  c.restore(); }
/* Un pot de terre (centre x, yBas ; h) plein ou vide */
function potP2E(c,x,yBas,h,plein){ const w=h*.9; c.fillStyle='#d9480f'; c.strokeStyle='#a33608'; c.lineWidth=2;
  c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.35,yBas); c.lineTo(x-w*.35,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=plein?'#5c3d0a':'#1a1a1a'; c.beginPath(); c.ellipse(x,yBas-h,w/2,h*.14,0,0,7); c.fill(); }
function partP2E(c,x0,L,y,h,txt,coul,{taille=70,qLueur=0}={}){ c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=6;
  c.beginPath(); c.roundRect(x0,y,L,h,8); c.fill(); c.stroke();
  if(txt!=null){ const qq=txt==='?'; if(qq&&qLueur>0){ c.fillStyle=`rgba(255,212,59,${.35*qLueur})`; c.beginPath(); c.arc(x0+L/2,y+h/2,h*.6,0,7); c.fill(); }
    ecrire(c,txt,x0+L/2,y+h/2+taille*.05,taille,qq?CRAIE.jaune:CRAIE.blanc); } }

FILMS['une-etape']=function(outils){
  /* 30/11 : rond à 3 chiffres (« 150 », « 112 », « 125 ») : le texte débordait du rond → texte plus petit */
  const rondNombreP=(c,txt,x,y,r=38,{z=1,coul=CRAIE.jaune,fond='rgba(33,37,41,.75)'}={})=>{ if(String(txt).length<3) return rondNombreE(c,txt,x,y,r,{z,coul,fond}); if(z<=0) return; const k=Math.min(1.15,z);
    c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle=fond; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    ecrire(c,txt,0,r*.06,r*.92,coul); c.restore(); };
  const DUR={'00-accroche':14.245,'01-schema':9.04,'02-calcul':7.235,'03-verifier':7.265,'04-question':17.115,'04b-reponse':9.135,
    '05-question':19.125,'05b-reponse':7.74,'06-appris':11.08,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-schema':1,'02-calcul':1,'03-verifier':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,sc,ca,ve,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tTheo=m0('Théo'), tCent0=m0('cent'), tCitronniers0=m0('citronniers'), tOrangers0=m0('orangers'), tQD0=m0('Quatre-vingt-dix'), tCombien0=m0('Combien');
  const ms=(w,n=1)=>mot('01-schema',w,n), tToutS=ms('tout'), tCentS=ms('cent'), tPartS=ms('part'), tQDS=ms('quatre-vingt-dix'), tAutre=ms("L'autre"), tCherche=ms('cherche');
  const mc=(w,n=1)=>mot('02-calcul',w,n), tEnleve=mc("j'enlève"), tCentC=mc('Cent'), tMoinsC=mc('moins'), tQDC=mc('quatre-vingt-dix'), tSoixanteC=mc('soixante');
  const mv=(w,n=1)=>mot('03-verifier',w,n), tQDV=mv('quatre-vingt-dix'), tPlusV=mv('plus'), tSoixanteV=mv('soixante'), tCentV=mv('cent'), tRefont=mv('refont');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSQQ=mq1('soixante-quinze'), tSamedi=mq1('samedi'), tQHQ=mq1('quarante-huit'), tDimanche=mq1('dimanche'), tCombienQ=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tTout1=mr1('tout'), tSQ1=mr1('Soixante-quinze'), tPlus1=mr1('plus'), tQH1=mr1('quarante-huit'), tCent1=mr1('cent');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ=mq2('deux'), tCentTQ=mq2('Cent'), tTerre=mq2('terre'), tCombienQ2=mq2('Combien'), tVides=mq2('vides');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tPart2=mr2('part'), tDeux2=mr2('Deux'), tMoins2=mr2('moins'), tCent2=mr2('cent'), tSD2=mr2('soixante-dix');
  const mA=(w,n=1)=>mot('06-appris',w,n), tToutA=mA('tout'), tAjouteA=mA("J'ajoute"), tPartA=mA('part'), tEnleveA=mA("J'enlève"), tVerifieA=mA('vérifie');
  const finTitre=tJe-.08;
  const brille=T=>.6+.4*Math.sin(T*4), lue=(T,a,b)=>T>=a&&T<b?.7:0;
  const CITRON='#ffd43b', ORANGE='#ff922b';

  /* la barre des 150 (x 128, w 800) ; les 15 plateaux en petit dessous */
  function barre150(c,T,{tout=true,deux=true,txt2='?',qL=0,lue2=0,y0=150}={}){
    barreE(c,128,y0,800,120,{tout:tout?'150':null,parts:[],taille:80});
    partP2E(c,128,800*90/150,y0+138,120,deux?'90':null,'rgba(255,212,59,.35)',{taille:80});
    if(lue2){ c.fillStyle='rgba(255,212,59,.25)'; c.beginPath(); c.roundRect(128+800*90/150-8,y0+130,800*60/150+16,136,14); c.fill(); }
    if(txt2!==null) partP2E(c,128+800*90/150,800*60/150,y0+138,120,txt2,'rgba(255,146,43,.35)',{taille:80,qLueur:qL}); }
  function plateaux(c,T,x0,y0,w,pas,pasY,{zT=null,lueC=0,lueO=0}={}){
    for(let k=0;k<15;k++){ const ci=k<9, x=x0+(k%5)*pas, y=y0+Math.floor(k/5)*pasY;
      plateauP2E(c,x,y,w,ci?CITRON:ORANGE,{z:zT==null?1:zoom(T,zT+k*.05,.35),lueur:ci?lueC:lueO}); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ const u=entreE(T,ap+.05,ap+.6);
      barreE(c,370,110,620,110,{tout:u>=1?'150':null,parts:[],u,taille:76});
      if(T>=tToutA){ partP2E(c,370,620*90/150,238,110,'90','rgba(255,212,59,.35)',{taille:76}); partP2E(c,370+620*90/150,620*60/150,238,110,'?','rgba(255,146,43,.35)',{taille:76,qLueur:T>=tPartA?brille(T):0}); }
      ecrire(c,'le tout',180,165,52,CRAIE.jaune); if(T>=tToutA) ecrire(c,'les parts',180,293,52,CRAIE.jaune);
      if(T>=tAjouteA-.3){ const z=Math.min(1,zoom(T,tAjouteA-.3,.4)); ecrire(c,'je cherche le tout :',560,430,50*z,CRAIE.blanc); ecrire(c,"j'ajoute",910,430,56*z,CRAIE.ok); }
      if(T>=tEnleveA-.3){ const z=Math.min(1,zoom(T,tEnleveA-.3,.4)); ecrire(c,'je cherche une part :',528,530,50*z,CRAIE.blanc); ecrire(c,"j'enlève",910,530,56*z,CRAIE.faux); }
      if(T>=tVerifieA) ecrire(c,'je vérifie : les parts refont le tout',528,640,52*Math.min(1,zoom(T,tVerifieA,.4)),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q2){ /* la serre : 200 pots, 130 pleins */
      c.strokeStyle='rgba(208,235,255,.8)'; c.lineWidth=5; c.beginPath(); c.moveTo(30,360); c.lineTo(30,170); c.quadraticCurveTo(250,40,470,170); c.lineTo(470,360); c.stroke();
      for(const x of [110,190,270,350,430]){ c.beginPath(); c.moveTo(x,360); c.lineTo(x,x<250?120+(250-x)*.3:120+(x-250)*.3); c.stroke(); }
      if(T>=tDeuxQ) for(let i=0;i<10;i++){ const plein=i<6&&T>=tCentTQ; potP2E(c,60+(i%5)*95,250+Math.floor(i/5)*90,56,plein); }
      if(T>=tDeuxQ){ const sd=T>=r2&&T>=tSD2; barreE(c,30,400,440,88,{tout:'200',parts:[],taille:60});
        partP2E(c,30,440*130/200,506,88,T>=tCentTQ?'130':null,'rgba(92,61,10,.6)',{taille:60});
        partP2E(c,30+440*130/200,440*70/200,506,88,sd?'70':(T>=tCombienQ2?'?':null),'rgba(255,255,255,.12)',{taille:60,qLueur:T>=tCombienQ2&&!sd?brille(T):0}); }
      if(T>=tTerre) ecrire(c,'pleins',30+440*65/200,620,36,CRAIE.blanc);
      if(T>=tVides) ecrire(c,'vides',30+440*165/200,620,36,CRAIE.blanc);
      if(T>=r2&&T>=tDeux2) formuleE(c,T,240,60,['200','−','130','= ','70'],[tDeux2,tMoins2,tCent2,tSD2,tSD2],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q1){ /* samedi 75, dimanche 48 : des plateaux de 10 */
      for(let k=0;k<8;k++){ const t=tSQQ+k*.06; if(T>=t) plateauP2E(c,75+(k%4)*112,128+Math.floor(k/4)*66,100,CITRON,{n:k<7?10:5,z:zoom(T,t,.35)}); }
      for(let k=0;k<5;k++){ const t=tQHQ+k*.06; if(T>=t) plateauP2E(c,75+(k%4)*112,292+Math.floor(k/4)*66,100,ORANGE,{n:k<4?10:8,z:zoom(T,t,.35)}); }
      if(T>=tSamedi) ecrire(c,'samedi',250,64,46,CRAIE.blanc);
      if(T>=tDimanche) ecrire(c,'dimanche',340,360,44,CRAIE.blanc);
      const cent=T>=r1&&T>=tCent1;
      if(T>=tSQQ){ barreE(c,30,410,440,88,{tout:T>=tCombienQ?(cent?'123':'?'):null,parts:[],taille:60,qLueur:T>=tCombienQ&&!cent?brille(T):0});
        partP2E(c,30,440*75/123,516,88,'75','rgba(255,212,59,.35)',{taille:60}); if(T>=tQHQ) partP2E(c,30+440*75/123,440*48/123,516,88,'48','rgba(255,146,43,.35)',{taille:60}); }
      if(T>=r1&&T>=tSQ1) formuleE(c,T,240,660,['75','+','48','= ','123'],[tSQ1,tPlus1,tQH1,tCent1,tCent1],58,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }

    if(T>=sc){ /* le schéma, le calcul, la vérification */
      const soix=T>=ca&&T>=tSoixanteC;
      plateaux(c,T,248,500,120,140,72,{lueC:lue(T,tQDS-.2,tAutre),lueO:lue(T,tAutre,ca)||(soix&&T<ve?.6:0)});
      barre150(c,T,{tout:T>=tCentS,deux:T>=tQDS,txt2:T<tAutre?null:(T<tCherche?'':(soix?'60':'?')),qL:T>=tCherche&&!soix?brille(T):0,lue2:T>=tAutre&&T<ca?1:0});
      if(T<ca&&T>=tToutS) ecrire(c,'le tout',528,100,52,CRAIE.jaune);
      if(T>=ca&&T<ve&&T>=tEnleve-.3){ c.fillStyle='rgba(33,37,41,.92)'; c.fillRect(128,40,800,100);
        if(T<tCentC) ecrire(c,"j'enlève",528,92,66*Math.min(1,zoom(T,tEnleve-.3,.4)),CRAIE.faux);
        else formuleE(c,T,528,92,['150','−','90','= ','60'],[tCentC,tMoinsC,tQDC,tSoixanteC,tSoixanteC],80,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
      if(T>=ve&&T>=tQDV-.3){ c.fillStyle='rgba(33,37,41,.92)'; c.fillRect(128,40,800,100);
        if(T>=tQDV) formuleE(c,T,528,92,['90','+','60','= ','150'],[tQDV,tPlusV,tSoixanteV,tCentV,tCentV],80,[CRAIE.jaune,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]);
        if(T>=tRefont) ecrire(c,'✔',870,92,80,CRAIE.ok); }
      tab.maj(); return; }

    /* la pépinière */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,420,1056,300);
    c.fillStyle='#8a5a2b'; for(let i=0;i<3;i++) c.fillRect(330,262+i*130,700,14);
    if(T>=tTheo-.3) pepinieristeP2E(c,170,705,1.45,{T});
    plateaux(c,T,410,230,124,150,130,{zT:tCent0,lueC:lue(T,tCitronniers0-.2,tOrangers0)||lue(T,tQD0,tCombien0),lueO:lue(T,tOrangers0-.2,tQD0)||lue(T,tCombien0,sc)});
    if(T>=tCent0) rondNombreP(c,'150',700,80,52,{z:zoom(T,tCent0,.5)});
    if(T>=tQD0) rondNombreP(c,'90',420,80,44,{z:zoom(T,tQD0,.5),coul:CITRON});
    if(T>=tCombien0) rondNombreP(c,'?',980,80,44,{z:zoom(T,tCombien0,.5),coul:ORANGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien de plants en tout ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de pots sont vides ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['123',tqa('A'),tqa('vingt-trois')],['27',tqa('B'),tqa('vingt-sept')],['113',tqa('C'),tqa('treize')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('75 + 48 = 123',[tSQ1,tPlus1,tQH1,tCent1,tCent1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['330',tqb('A'),tqb('trente',2)],['70',tqb('B'),tqb('soixante-dix')],['170',tqb('C'),tqb('soixante-dix',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('200 − 130 = 70',[tDeux2,tMoins2,tCent2,tSD2,tSD2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCherche+.6,'Le tout<br>et les parts');
  return { clips,FIN,titre:'Les plants du pépiniériste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,sc,ca,ve,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tSoixanteC)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
