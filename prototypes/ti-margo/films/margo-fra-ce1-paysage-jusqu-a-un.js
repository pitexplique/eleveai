/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 08 : « La meule de la fromagère » (micro ce1_fraction_inferieure_1), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-jusqu-a-un-paysage.json.
   Agathe, la fromagère, coupe une meule en 8 parts égales : elle en vend 5 (cinq huitièmes, il en reste), puis les 8 :
   huit huitièmes égale un. Cinq huitièmes est plus petit que un : le haut est plus petit que le bas.
   Questions : quelle fraction est égale à un → C (quatre quarts) ; 4 parts vendues sur 6 → A (quatre sixièmes).
   ⭐ Fractions EMPILÉES (fractionE, et dans la carte). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Agathe, la fromagère : blouse blanche, tablier vert, charlotte ; elle tient un fil à couper ; (x, yBas) = les pieds */
function fromagereFr8PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.lineCap='round';
  const a=.35+tend*.9+Math.sin(T*2)*.05, hx=40+80*Math.sin(a), hy=-232+80*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-58,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-254,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-36,-190,72,100,[4,4,16,16]); c.fill();
  c.fillStyle='#ffffff'; c.beginPath(); c.roundRect(-14,-160,28,20,4); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#a5d8ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-312,42,24,0,Math.PI,2*Math.PI); c.fill(); c.stroke();
  c.fillStyle='#8d5524'; c.fillRect(-36,-306,10,26); c.fillRect(26,-306,10,26);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-276,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le fil à couper : deux poignées de bois et le fil tendu */
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(hx-8,hy-14,16,28,5); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+30,hy-90); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(hx+22,hy-104,16,28,5); c.fill();
  c.restore(); }
/* La fromagerie : des étagères de bois avec des meules vues de côté */
function fromagerieFr8PE(c,etagere=true){ c.fillStyle='#fff9db'; c.fillRect(-140,-40,1340,800); c.fillStyle='#d9a066'; c.fillRect(-140,650,1340,110);
  if(etagere) for(const y of [92]){ c.fillStyle='#a0522d'; c.fillRect(770,y,420,14);
    for(let i=0;i<3;i++){ const x=830+i*105; c.fillStyle='#ffe066'; c.strokeStyle='#e8a317'; c.lineWidth=4; c.beginPath(); c.roundRect(x-44,y-48,88,48,14); c.fill(); c.stroke(); } } }
/* Le panier du client (x, yBas) ; n petites parts dedans */
function panierFr8PE(c,x,yBas,n,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-130,yBas-170,260,180,30); c.fill(); }
  for(let i=0;i<n;i++){ const px=x-84+(i%4)*56, py=yBas-96-Math.floor(i/4)*36; c.fillStyle='#ffe066'; c.strokeStyle='#e8a317'; c.lineWidth=3;
    c.beginPath(); c.moveTo(px-24,py+16); c.lineTo(px+24,py+16); c.lineTo(px,py-24); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='#c98a4b'; c.strokeStyle='#7a4a1d'; c.lineWidth=5; c.beginPath(); c.moveTo(x-120,yBas-90); c.lineTo(x+120,yBas-90); c.lineTo(x+96,yBas); c.lineTo(x-96,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#7a4a1d'; c.lineWidth=7; c.beginPath(); c.arc(x,yBas-90,100,Math.PI,2*Math.PI); c.stroke();
  c.strokeStyle='rgba(122,74,29,.5)'; c.lineWidth=3; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-120+k*6,yBas-90+k*22); c.lineTo(x+120-k*6,yBas-90+k*22); c.stroke(); } }

FILMS['jusqu-a-un']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.3,'01-lire':5.41,'02-tout':7.005,'03-plus-petit':8.605,'04-question':12.45,'04b-reponse':6.075,
    '05-question':12.99,'05b-reponse':5.895,'06-appris':7.7,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-lire':1.2,'02-tout':1.2,'03-plus-petit':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,li,to,pp,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:120px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAgathe0=m0('Agathe'), tMeule0=m0('meule'), tHuit0=m0('huit');
  const m1=(w,n=1)=>mot('01-lire',w,n), tVend1=m1('vend'), tCinq1=m1('cinq'), tParts1=m1('parts'), tCinq1b=m1('cinq',2), tHuit1=m1('huitièmes'), tReste1=m1('reste');
  const m2=(w,n=1)=>mot('02-tout',w,n), tHuit2=m2('huit'), tParts2=m2('parts'), tHuit2b=m2('huit',2), tHuitiemes2=m2('huitièmes'), tEntiere2=m2('entière'), tEgale2=m2('égale'), tUn2=m2('un');
  const m3=(w,n=1)=>mot('03-plus-petit',w,n), tCinq3=m3('Cinq'), tMoins3=m3('moins'), tEntiere3=m3('entière'), tHaut3=m3('haut'), tBas3=m3('bas'), tPetite3=m3('petite'), tUn3=m3('un');
  const mq1=(w,n=1)=>mot('04-question',w,n), tEgaleQ1=mq1('égale'), tUnQ1=mq1('un'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tQuatre1=mr1('Quatre'), tQuarts1=mr1('quarts'), tToutes1=mr1('toutes'), tUn1=mr1('un'), tTout1=mr1('tout');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMeuleQ2=mq2('meule'), tVendueQ2=mq2('vendue');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSix2=mr2('Six'), tEgales2=mr2('égales'), tQuatre2=mr2('quatre'), tVendues2=mr2('vendues'), tQuatre2b=mr2('quatre',2), tSixiemes2=mr2('sixièmes');
  const mA=(w,n=1)=>mot('06-appris',w,n), tToutesA=mA('Toutes'), tUnA=mA('un'), tHautA=mA('haut'), tBasA=mA('bas'), tPetiteA=mA('petite'), tUnA2=mA('un',2);
  const finTitre=tAgathe0-.08;

  const FROM={fond:'#fff3bf',bord:'#e8a317',coul:'#ffa94d'};
  /* la grande meule : MX, MY, rayon MR ; une part i se vend pendant « elle vend cinq parts » (puis les trois autres) */
  const MX=520, MY=390, MR=230;
  const vendue=(T,i)=>{ if(T<li) return 0; if(i<5) return entreE(T,tCinq1+i*.12,tCinq1+i*.12+.3); return T>=to?entreE(T,tHuit2+(i-5)*.12,tHuit2+(i-5)*.12+.3):0; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 8/8 = 1 ; 5/8 < 1 */
      if(T>=tToutesA){ disquePartsE(c,860,230,105,8,8,{...FROM,z:zoom(T,tToutesA,.45)}); fractionE(c,8,8,330,230,84,{z:zoom(T,tToutesA,.45),coul:'#ffa94d'}); }
      if(T>=tUnA) ecrire(c,`=${NBSP}1`,500,230,96*zoom(T,tUnA,.4),'#ffa94d');
      if(T>=tHautA){ disquePartsE(c,860,500,105,8,5,{...FROM,z:zoom(T,tHautA,.45)});
        fractionE(c,5,8,330,500,84,{z:zoom(T,tHautA,.45),coul:CRAIE.ok,coulNum:'#ffd43b',coulDen:T>=tBasA?'#74c0fc':null}); }
      if(T>=tUnA2) ecrire(c,`<${NBSP}1`,500,500,96*zoom(T,tUnA2,.4),CRAIE.ok);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : une meule en 6 parts, 4 vendues */
      fromagerieFr8PE(c);
      const zM=zoom(T,tMeuleQ2-.3,.45), cl=T>=r2&&T>=tVendues2?.5+.5*Math.sin((T-tVendues2)*6):0;
      if(zM>0) disquePartsE(c,205,235,160,6,i=>i<4?1:0,{...FROM,z:zM,lueur:cl});
      if(T>=r2&&T>=tSix2) ecrire(c,`6${NBSP}parts égales`,235,472,58*zoom(T,tSix2,.2),'#7a4a1d');
      if(T>=r2&&T>=tQuatre2) ecrire(c,`4${NBSP}vendues`,235,548,58*zoom(T,tQuatre2,.2),'#d9480f');
      if(T>=r2&&T>=tQuatre2b) fractionE(c,4,T>=tSixiemes2?6:null,445,235,80,{coul:'#212529',z:zoom(T,tQuatre2b,.25)});
      if(T<r2&&T>=tVendueQ2) rondNombreE(c,'?',445,235,52,{z:zoom(T,tVendueQ2,.5),coul:'#e67700'});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois meules en 4, en colonne */
      fromagerieFr8PE(c);
      if(T>=tUnQ1) ecrire(c,`=${NBSP}1${NBSP}?`,220,60,62*zoom(T,tUnQ1,.4),'#d9480f');
      const P=[3,2,4], tl=[tAq1,tBq1,tCq1], yM=k=>200+k*200, enR=T>=r1;
      P.forEach((k,i)=>{ const z=zoom(T,q1+.3+i*.15,.45); if(z<=0) return;
        const bon=enR&&T>=tC1&&i===2, pale=enR&&T>=tC1&&i!==2;
        c.save(); if(pale) c.globalAlpha=.3;
        disquePartsE(c,220,yM(i),88,4,k,{...FROM,z,lueur:bon?entreE(T,tC1,tC1+.4):0}); c.restore();
        if(T>=tl[i]) rondNombreE(c,'ABC'[i],60,yM(i),38,{z:zoom(T,tl[i],.5),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR&&T>=tQuatre1){ fractionE(c,4,T>=tQuarts1?4:null,370,yM(2),52,{coul:'#212529',z:zoom(T,tQuatre1,.45)});
        if(T>=tUn1) ecrire(c,`=${NBSP}1`,445,yM(2),50*zoom(T,tUn1,.4),'#2b8a3e'); }
      tab.maj(); return; }

    if(T>=pp){ /* 5/8 plus petit que la meule entière */
      fromagerieFr8PE(c,false);
      disquePartsE(c,250,290,170,8,i=>i<5?1:0,{...FROM,coul:'#ffa94d'});
      fractionE(c,5,8,250,560,70,{coul:'#212529',coulNum:T>=tHaut3?'#e8590c':null,coulDen:T>=tBas3?'#1971c2':null});
      if(T>=tEntiere3-.3){ disquePartsE(c,800,290,170,8,8,{...FROM,z:zoom(T,tEntiere3-.3,.45)}); ecrire(c,'1',800,560,96*zoom(T,tEntiere3,.4),'#212529'); }
      if(T>=tMoins3) ecrire(c,'<',525,560,110*zoom(T,tMoins3,.4),'#e8590c');
      if(T>=tPetite3){ bandeauE(c,525,668,480,80,entreE(T,tPetite3-.1,tPetite3+.2)); if(T>=tUn3) ecrire(c,`plus petit que 1`,525,670,48*zoom(T,tUn3,.4),'#ffd43b'); }
      tab.maj(); return; }

    /* la fromagerie : Agathe, la grande meule en 8, le panier du client */
    fromagerieFr8PE(c);
    if(T>=tAgathe0-.3) fromagereFr8PE(c,30,700,1.2,{T,tend:T>=tMeule0&&T<li?1:0});
    if(T>=tMeule0-.3){ const z=zoom(T,tMeule0-.3,.45), reste=T>=tReste1&&T<to?entreE(T,tReste1,tReste1+.3):0;
      disquePartsE(c,MX,MY,MR,8,i=>vendue(T,i),{...FROM,z,lueur:(T>=tHuit0&&T<li)?.7:0,ecarte:i=>.35*vendue(T,i)});
      if(reste>0){ c.save(); c.globalAlpha=.5*reste; c.fillStyle='#ffd43b'; let a0=-Math.PI/2+5*Math.PI/4; c.beginPath(); c.moveTo(MX,MY); c.arc(MX,MY,MR,a0,a0+3*Math.PI/4); c.closePath(); c.fill(); c.restore(); } }
    if(T>=tHuit0&&T<li) ecrire(c,`8${NBSP}parts égales`,MX,85,58*zoom(T,tHuit0,.4),'#7a4a1d');
    const nPanier=T<li?0:(T<to?Math.round(5*entreE(T,tCinq1,tParts1+.3)):5+Math.round(3*entreE(T,tHuit2,tParts2+.3)));
    if(T>=li) panierFr8PE(c,960,690,nPanier,{lueur:T>=tEntiere2&&T<pp?1:0});
    if(T>=li&&T>=tCinq1b){ const tout=T>=to&&T>=tHuit2b;
      fractionE(c,tout?8:5,(tout?T>=tHuitiemes2:T>=tHuit1)?8:null,815,330,96,{coul:'#212529',z:zoom(T,tout?tHuit2b:tCinq1b,.45)});
      if(T>=to&&T>=tUn2) ecrire(c,`=${NBSP}1`,945,330,96*zoom(T,tUn2,.4),'#2b8a3e'); }
    tab.maj();
  }

  /* une fraction EMPILÉE dans la carte */
  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[phraseE(`Quelle fraction est égale à${NBSP}1${NBSP}?`,[mq1('Quelle'),mq1('fraction'),mq1('est'),tEgaleQ1,tUnQ1])];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quelle part de la meule est vendue ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(3,4),tqa('A',2),tqa('quarts')],[fracH(1,2),tqa('B'),tqa('demi')],[fracH(4,4),tqa('C'),tqa('quarts',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[phraseE(`Quatre quarts${NBSP}: toutes les parts.`,[tQuatre1,tQuarts1,tToutes1,mr1('les'),mr1('parts')]),phraseE('C\'est un tout.',[mr1('C\'est'),tUn1,tTout1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracH(4,6),tqb('A'),tqb('sixièmes')],[fracH(6,4),tqb('B'),tqb('quarts')],[fracH(2,6),tqb('C'),tqb('sixièmes',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[phraseE(`6${NBSP}parts égales, 4${NBSP}vendues${NBSP}:`,[tSix2,tEgales2,tQuatre2]),phraseE('quatre sixièmes.',[tQuatre2b,tSixiemes2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-tout')-.3,'Toutes les parts,<br>c\'est un !');
  return { clips,FIN,titre:'La meule de la fromagère',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,li,to,pp,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tEntiere2&&T<pp)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
