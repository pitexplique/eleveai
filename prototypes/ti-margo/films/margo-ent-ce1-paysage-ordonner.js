/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 11 : « Les cartons de la déménageuse » (micro ce1_entier_ordonner), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-ordonner-paysage.json.
   Sacha, la déménageuse, range ses cartons dans le camion du plus petit au plus grand : 125, 152, 215, 251 (ordre croissant) ;
   je regarde les centaines, puis les dizaines, puis les unités. Pour vider le camion : 251, 215, 152, 125 (ordre décroissant).
   Questions : la file rangée dans l'ordre croissant → B (304, 340, 430) ; décroissant, le premier → A (819).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Sacha, la déménageuse : tee-shirt orange, gants, casquette ; (x, yBas) = les pieds (≈ 330 px à s = 1) */
function demenageuseEx11E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=16; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05, mx=38+82*Math.sin(a), my=-235+82*Math.cos(a); c.beginPath(); c.moveTo(38,-235); c.lineTo(mx,my); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-56,-148,13,0,7); c.arc(mx,my,13,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(-42,-140,84,18);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-292,37,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.ellipse(-36,-262,12,26,.2,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-302,36,Math.PI,0); c.fill(); c.fillRect(0,-306,56,10);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,4.5,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le diable (chariot à deux roues) : (x, yBas) */
function diableEx11E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(-10,-20); c.lineTo(-30,-260); c.moveTo(20,-20); c.lineTo(0,-260); c.moveTo(-40,-262); c.lineTo(10,-262); c.stroke();
  c.lineWidth=6; c.beginPath(); c.moveTo(-14,-10); c.lineTo(60,-10); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(4,-16,18,0,7); c.fill(); c.restore(); }
/* Le camion de déménagement, ouvert à l'arrière (à gauche) : x0 = l'arrière, yBas */
function camionEx11E(c,x0,yBas,w=300){ const h=330;
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,yBas-h-30,w,h,10); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(x0+8,yBas-h-22,w*.6,h-16);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(x0+w,yBas-200,120,170,[10,30,10,10]); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.fillRect(x0+w+50,yBas-185,58,60);
  for(const u of [60,w+60]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x0+u,yBas-24,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+u,yBas-24,12,0,7); c.fill(); } }
/* Un carton fermé (x = milieu, yBas, w, h) ; num = son numéro ; cols = couleurs des chiffres */
function cartonEx11E(c,x,yBas,w,h,num='',{z=1,lueur=0,cols=null,taille=null,a=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas-h/2); c.rotate(a); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-h/2-12,w+24,h+24,14); c.fill(); }
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h/2,w,h); c.fill(); c.stroke();
  c.fillStyle='#c08550'; c.fillRect(-12,-h/2,24,h);
  if(num){ const t=taille||Math.min(h*.5,w*.36); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.42,-t*.62,w*.84,t*1.24,10); c.fill();
    if(cols) motCouleursE(c,[...num].map((d,i)=>[d,cols[i]||'#212529']),0,3,t); else ecrire(c,num,0,3,t,'#212529'); }
  c.restore(); }
/* Une petite plante qui pousse (u de 0 à 1) dans son pot : (x, yBas) */
function planteEx11E(c,x,yBas,u){ c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x-40,yBas-60); c.lineTo(x+40,yBas-60); c.lineTo(x+30,yBas); c.lineTo(x-30,yBas); c.closePath(); c.fill();
  if(u<=0) return; const h=40+120*u; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.beginPath(); c.moveTo(x,yBas-60); c.lineTo(x,yBas-60-h); c.stroke();
  c.fillStyle='#51cf66'; for(let k=0;k<Math.round(1+3*u);k++){ const y=yBas-80-k*36, d=k%2?1:-1; c.beginPath(); c.ellipse(x+d*24,y,24,11,d*.5,0,7); c.fill(); } }

FILMS['ordonner']=function(outils){
  const DUR={'00-accroche':11.225,'01-croissant':6.325,'02-methode':11.02,'03-decroissant':7.32,'04-question':22.245,'04b-reponse':7.925,
    '05-question':15.725,'05b-reponse':8.035,'06-appris':11.37,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-croissant':1.2,'02-methode':1.2,'03-decroissant':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cr,me,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJaide0=m0("J'aide"), tSacha0=m0('Sacha'), tCartons0=m0('cartons'), tNumeros0=m0('numéros'), tCamion0=m0('camion'), tPetit0=m0('petit'), tGrand0=m0('grand');
  const m1=(w,n=1)=>mot('01-croissant',w,n), tGrand1=m1('grand'), tCroissant1=m1('croissant'), tPlante1=m1('plante'), tCroit1=m1('croît'), tGrandit1=m1('grandit');
  const m2=(w,n=1)=>mot('02-methode',w,n), tCent2=m2('centaines'), tDiz2=m2('dizaines'), tUnit2=m2('unités'), tN1=m2('vingt-cinq'), tN2=m2('cinquante-deux'), tN3=m2('quinze'), tN4=m2('un');
  const m3=(w,n=1)=>mot('03-decroissant',w,n), tVider3=m3('vider'), tGrand3=m3('grand'), tPetit3=m3('petit'), tDec3=m3('décroissant');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCroissantQ=mq1('croissant');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tTrois1=mr1('Trois'), tQuatre1=mr1('quatre'), tQuarante1=mr1('quarante'), tTrente1=mr1('trente'), tPetit1=mr1('petit'), tGrand1r=mr1('grand');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDecQ2=mq2('décroissant'), tPremierQ2=mq2('premier'), tAq2=mq2('A'), tDNq2=mq2('dix-neuf'), tBq2=mq2('B'), tQVDHq2=mq2('quatre-vingt-dix-huit'), tCq2=mq2('C'), tQVDHq2b=mq2('quatre-vingt-dix-huit',2);
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tDec2=mr2('Décroissant'), tGrand2=mr2('grand'), tHuit2=mr2('Huit'), tDN2=mr2('dix-neuf'), tCentaines2=mr2('centaines');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCroA=mA('Croissant'), tGrandA=mA('grand'), tDecA=mA('Décroissant'), tPetitA=mA('petit',2), tCentA=mA('centaines'), tDizA=mA('dizaines'), tUnitA=mA('unités');
  const finTitre=tJaide0-.08;

  const SOL=650;
  function rue(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,SOL,1056,70); c.fillStyle='#adb5bd'; c.fillRect(0,SOL,1056,8); }

  /* les quatre cartons : numéro, place en désordre, place croissante */
  const CN=['215','152','251','125'], RANG=[2,1,3,0], XD=[320,490,660,410], YD=[SOL,SOL,SOL,SOL-140], AD=[-.06,.05,-.03,.08];
  const XL=k=>270+k*160, CW=150, CH=135;
  const BLEU='#1864ab', ROUGE='#c92a2a', GRIS='#212529';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCroA) ecrire(c,'croissant :',380,170,64*zoom(T,tCroA,.4),CRAIE.ok,'right');
      if(T>=tGrandA) ecrire(c,'du plus petit au plus grand',400,170,52*zoom(T,tGrandA,.4),CRAIE.ok,'left');
      if(T>=tDecA) ecrire(c,'décroissant :',380,330,64*zoom(T,tDecA,.4),'#ffa94d','right');
      if(T>=tPetitA) ecrire(c,'du plus grand au plus petit',400,330,52*zoom(T,tPetitA,.4),'#ffa94d','left');
      if(T>=tCentA) ecrire(c,'centaines',250,520,60*zoom(T,tCentA,.4),'#74c0fc');
      if(T>=tDizA) ecrire(c,'→ dizaines',560,520,60*zoom(T,tDizA,.4),'#74c0fc');
      if(T>=tUnitA) ecrire(c,'→ unités',850,520,60*zoom(T,tUnitA,.4),'#74c0fc');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois cartons, ordre décroissant, le premier ? */
      rue(c);
      const B=[['819',tDNq2,tAq2],['98',tQVDHq2,tBq2],['198',tQVDHq2b,tCq2]];
      const avance=T>=r2&&T>=tHuit2?douxE(entreE(T,tHuit2-.4,tHuit2+.4)):0;
      B.forEach(([n,t,tl],i)=>{ if(T<t) return; const x=95+i*165, y=SOL-avance*(i===0?110:0);
        cartonEx11E(c,x,y,150,150,n,{z:zoom(T,t,.45),lueur:i===0&&avance>0?.9:0,taille:62,cols:T>=r2&&T>=tCentaines2&&n.length===3?[ROUGE,GRIS,GRIS]:null});
        if(T>=tl) ecrire(c,'ABC'[i],x,SOL+36,46,i===0&&avance>0?'#2b8a3e':BLEU); });
      if(T>=tDecQ2) ecrire(c,'ordre décroissant',240,110,44*zoom(T,tDecQ2,.4),'#d9480f');
      if(T>=tPremierQ2&&T<r2) ecrire(c,'le premier ?',240,190,56*zoom(T,tPremierQ2,.4),'#d9480f');
      if(T>=r2&&T>=tHuit2){ bandeauE(c,240,200,470,92,entreE(T,tHuit2-.2,tHuit2+.1));
        formuleE(c,T,240,200,['819','>','198','>','98'],[tHuit2,tDN2,tDN2,tDN2,tDN2],60,['#69db7c','#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois files de cartons */
      rue(c);
      const F=[[['340',mq1('quarante')],['304',mq1('quatre')],['430',mq1('trente')]],
               [['304',mq1('quatre',3)],['340',mq1('quarante',2)],['430',mq1('trente',2)]],
               [['430',mq1('trente',3)],['340',mq1('quarante',3)],['304',mq1('quatre',6)]]];
      const TL=[mq1('A'),mq1('B'),mq1('C')], YR=[190,350,510];
      const okB=T>=r1&&T>=tTrois1;
      F.forEach((file,i)=>{ if(T<TL[i]) return; const lu=i===1&&okB;
        ecrire(c,'ABC'[i],38,YR[i]-50,54,lu?'#2b8a3e':BLEU);
        file.forEach(([n,t],j)=>{ if(T<t) return; const hh=lu?[86,104,122][j]*entreE(T,tTrois1,tTrois1+.6)+100*(1-entreE(T,tTrois1,tTrois1+.6)):100;
          cartonEx11E(c,140+j*135,YR[i],128,hh*1.15,n,{z:zoom(T,t,.45),lueur:lu?.8:0,taille:50}); }); });
      if(T>=r1&&T>=tTrois1){ bandeauE(c,250,630,470,90,entreE(T,tTrois1-.2,tTrois1+.1));
        formuleE(c,T,250,630,['304','<','340','<','430'],[tQuatre1,tQuatre1,tQuarante1,tTrente1,tTrente1],54,[CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    /* la rue, le camion, Sacha et ses cartons */
    rue(c);
    camionEx11E(c,850,SOL,140);
    if(T>=tSacha0-.3){ diableEx11E(c,140,SOL,1); demenageuseEx11E(c,70,SOL,1.15,{T,tend:T>=tCartons0?1:0}); }
    /* u : 0 = désordre, 1 = file croissante ; v : 1 = file décroissante */
    const u=T>=cr?douxE(entreE(T,cr+.1,tGrand1)):0, v=T>=de?douxE(entreE(T,tGrand3-.3,tPetit3+.3)):0;
    CN.forEach((n,i)=>{ if(T<tCartons0+i*.12) return;
      const xc=XL(RANG[i]), xr=XL(3-RANG[i]), x0=XD[i]+(xc-XD[i])*u, y0=YD[i]+(SOL-YD[i])*u, x=x0+(xr-x0)*v;
      let cols=null, lu=0;
      if(T>=me&&T<de){ const nk=[tN1,tN2,tN3,tN4][RANG[i]];
        if(T>=tCent2&&T<tN1) cols=[ROUGE,T>=tDiz2?BLEU:GRIS,T>=tUnit2?'#2b8a3e':GRIS];
        if(T>=tN1&&T>=nk-.3) lu=entreE(T,nk-.3,nk); }
      cartonEx11E(c,x,y0,CW,CH,T>=tNumeros0?n:'',{z:zoom(T,tCartons0+i*.12,.45),a:AD[i]*(1-u),cols,lueur:lu,taille:62}); });
    if(T>=tGrand0&&T<cr){ ecrire(c,'du plus petit au plus grand',500,120,60*zoom(T,tGrand0,.4),'#1864ab'); }
    if(T>=cr&&T<me){ if(T>=tCroissant1) ecrire(c,'ordre croissant',480,110,72*zoom(T,tCroissant1,.4),'#2b8a3e');
      if(T>=tPlante1) planteEx11E(c,480,400,entreE(T,tCroit1-.3,tGrandit1+.4)); }
    if(T>=me&&T<de){ if(T>=tCent2) ecrire(c,'centaines',200,140,50*zoom(T,tCent2,.4),ROUGE);
      if(T>=tDiz2) ecrire(c,'→ dizaines',500,140,50*zoom(T,tDiz2,.4),BLEU);
      if(T>=tUnit2) ecrire(c,'→ unités',800,140,50*zoom(T,tUnit2,.4),'#2b8a3e');
      if(T>=tN1){ bandeauE(c,490,320,780,100,1); formuleE(c,T,490,320,['125','<','152','<','215','<','251'],[tN1,tN2,tN2,tN3,tN3,tN4,tN4],66,[CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc,'#ffa94d',CRAIE.blanc]); } }
    if(T>=de){ if(T>=tGrand3) ecrire(c,'du plus grand au plus petit',500,120,60*zoom(T,tGrand3,.4),'#d9480f');
      if(T>=tDec3) ecrire(c,'ordre décroissant',480,220,72*zoom(T,tDec3,.4),'#d9480f'); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa("Quelle file est rangée dans l'ordre croissant ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb("Dans l'ordre décroissant, quel carton vient en premier ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['340, 304, 430',tqa('A'),tqa('trente')],['304, 340, 430',tqa('B'),tqa('trente',2)],['430, 340, 304',tqa('C'),tqa('quatre',6)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('304 < 340 < 430',[tQuatre1,tQuatre1,tQuarante1,tTrente1,tTrente1]),phraseE('Du plus petit au plus grand.',[mr1('du'),mr1('plus'),tPetit1,mr1('au'),mr1('plus',2),tGrand1r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['819',tqb('A'),tqb('dix-neuf')],['98',tqb('B'),tqb('quatre-vingt-dix-huit')],['198',tqb('C'),tqb('quatre-vingt-dix-huit',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('Je commence par le plus grand.',[mr2('je'),mr2('commence'),mr2('par'),mr2('le'),mr2('plus'),tGrand2]),phraseE('819 a 8 centaines.',[tDN2,mr2('a',2),mr2('huit',2),tCentaines2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-croissant')-.4,'Du plus petit<br>au plus grand');
  return { clips,FIN,titre:'Les cartons de la déménageuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cr,me,de,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=cr&&T>=tCroissant1&&T<me)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
