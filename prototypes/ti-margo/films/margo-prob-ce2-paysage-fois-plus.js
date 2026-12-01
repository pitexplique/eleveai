/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 06 : « Les arbres de la forestière » (micro ce2_probleme_comparaison_multiplicative), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-fois-plus-paysage.json.
   6 chênes, 3 fois plus de sapins : la barre des chênes, trois fois ; 3 × 6 = 18 ; piège : 6 + 3 = 9 (faux).
   Questions : 4 cerfs, 5 fois plus d'oiseaux → C (20) ; Anna 20 pommes de pin = 2 fois plus que moi → B (10) : 20 ÷ 2 = 10.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe6p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Une barre (x0, y ; largeur w, hauteur h) avec son texte */
function barreDe6p(c,x0,y,w,h,txt,{coul='rgba(255,255,255,.12)',bord=CRAIE.blanc,z=1,tc=CRAIE.blanc}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x0+w/2,y+h/2); c.scale(k,k);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,8); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,0,h*.04,h*.62,tc); c.restore(); }
/* Anna, la forestière (≈ 320 px à s = 1) : veste verte, pantalon brun, chapeau, une pelle */
function forestiereDe6p(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(-62,-170); c.lineTo(-62,-10); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-80,-30); c.lineTo(-44,-30); c.lineTo(-50,10); c.lineTo(-74,10); c.closePath(); c.fill();
  c.fillStyle='#5c3d0a'; c.beginPath(); c.roundRect(-34,-14,30,14,6); c.roundRect(4,-14,30,14,6); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(-30,-120,26,108); c.fillRect(4,-120,26,108);
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-250,84,140,20); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.fillRect(-38,-200,76,8);
  c.strokeStyle='#2f9e44'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-235); c.lineTo(-58,-165); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+Math.sin(a+1.6)*80,-235-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(38+Math.sin(a+1.6)*86,-235-Math.cos(a+1.6)*86,11,0,7); c.arc(-60,-162,11,0,7); c.fill();
  c.fillStyle='#f1c27d'; c.fillRect(-10,-268,20,20); c.beginPath(); c.arc(0,-292,36,0,7); c.fill();
  c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(0,-262,40,26,0,0,Math.PI); c.fill(); c.beginPath(); c.ellipse(-34,-276,10,24,0,0,7); c.ellipse(34,-276,10,24,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-292,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-282,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle='#8a6d3b'; c.beginPath(); c.ellipse(0,-318,62,12,0,0,7); c.fill(); c.beginPath(); c.roundRect(-30,-350,60,34,10); c.fill(); c.fillStyle='#2f9e44'; c.fillRect(-30,-328,60,8);
  c.restore(); }
/* Un jeune chêne (x, yBas ; s) */
function cheneDe6p(c,x,yBas,s=1,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-60,60,72,0,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; c.fillRect(-7,-60,14,60); c.fillStyle='#5c940d'; for(const [dx,dy,r] of [[-22,-72,26],[22,-72,26],[0,-98,30],[0,-66,24]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.restore(); }
/* Un cerf (x, yBas ; s) */
function cerfDe6p(c,x,yBas,s=1,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#a0522d'; c.fillRect(-34,-50,8,50); c.fillRect(-18,-50,8,50); c.fillRect(18,-50,8,50); c.fillRect(30,-50,8,50);
  c.beginPath(); c.ellipse(0,-62,46,24,0,0,7); c.fill(); c.beginPath(); c.moveTo(30,-70); c.lineTo(46,-112); c.lineTo(60,-106); c.lineTo(48,-66); c.fill();
  c.beginPath(); c.ellipse(60,-114,18,11,.3,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(62,-117,3,0,7); c.fill();
  c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.moveTo(52,-124); c.lineTo(44,-150); c.moveTo(47,-138); c.lineTo(36,-146); c.moveTo(60,-124); c.lineTo(66,-150); c.moveTo(64,-138); c.lineTo(76,-144); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-46,-66,7,0,7); c.fill(); c.restore(); }
/* Une pomme de pin (centre x, y ; r) */
function pommePinDe6p(c,x,y,r,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=2; c.beginPath(); c.ellipse(0,0,r*.75,r,0,0,7); c.fill(); c.stroke();
  for(let j=-2;j<=2;j++){ c.beginPath(); c.moveTo(-r*.7,j*r*.36); c.quadraticCurveTo(0,j*r*.36+r*.25,r*.7,j*r*.36); c.stroke(); } c.restore(); }

FILMS['fois-plus']=function(outils){
  const DUR={'00-accroche':13.385,'01-dessin':7.425,'02-calcul':3.085,'03-piege':12.07,'04-question':15.885,'04b-reponse':9.425,
    '05-question':17.005,'05b-reponse':12.73,'06-appris':9.385,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dessin':1.2,'02-calcul':1.4,'03-piege':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,ca,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tAnna=m0('Anna'), tSix0=m0('six'), tTrois0=m0('trois'), tSapins0=m0('sapins'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-dessin',w,n), tDessine=m1('dessine'), tChenes1=m1('chênes'), tSapins1=m1('sapins'), tMeme=m1('même'), tTroisFois=m1('trois',1);
  const m2=(w,n=1)=>mot('02-calcul',w,n), t3c=m2('Trois'), tFoisC=m2('fois'), t6c=m2('six'), t18c=m2('dix-huit');
  const m3=(w,n=1)=>mot('03-piege',w,n), tPas=m3('pas'), t6p=m3('Six'), tPlusP=m3('plus',3), t3p=m3('trois',3), t9p=m3('neuf'), tFaux=m3('faux'),
    t3p2=m3('Trois',4), tFoisP=m3('fois',2), t6p2=m3('six',2), t18p=m3('dix-huit'), tJuste=m3('juste');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ=mq1('quatre'), tCinqQ=mq1('cinq'), tOiseauxQ=mq1("d'oiseaux"), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCinqR=mr1('Cinq'), t5r=mr1('cinq',2), tFoisR1=mr1('fois',2), t4r=mr1('quatre'), t20r=mr1('vingt'), tA1=mr1('A');
  const mq2=(w,n=1)=>mot('05-question',w,n), tVingtQ=mq2('vingt'), tDeuxQ=mq2('deux'), tMoiQ=mq2('moi'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tAnnaR=mr2('Anna'), tMoinsR=mr2('moins'), t20r2=mr2('Vingt'), tDiv=mr2('divisé'), t2r2=mr2('deux',2), t10r=mr2('dix'),
    tVerifie=mr2('vérifie'), t2r3=mr2('deux',3), tFoisR2=mr2('fois',2), t10r2=mr2('dix',2), t20r3=mr2('vingt',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tMultiplie=mA('multiplie'), tAjoute=mA("j'ajoute"), tBarres=mA('barres');
  const finTitre=tJe-.08;

  function foret(c,T){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,520,1056,200);
    for(const [x,s] of [[60,1.1],[980,1.2],[880,.9],[160,.8]]) sapinE(c,x,540,s);
    for(let i=0;i<6;i++){ const t=tSix0+i*.12; if(T>=t) cheneDe6p(c,140+i*95,640,1.2,{z:zoom(T,t,.4)}); }
    forestiereDe6p(c,820,690,.95,{T,bras:T>=tAnna&&T<tAnna+1.5?1:0});
  }
  /* la barre des chênes, puis la même barre trois fois pour les sapins */
  const BX=250, BW=230, BH=100;
  function barres(c,T,{tCh,tSa}){
    if(T>=tCh){ ecrire(c,'chênes',BX-25,112,56,CRAIE.blanc,'right'); barreDe6p(c,BX,60,BW,BH,'6',{coul:'rgba(130,201,30,.35)',z:zoom(T,tCh,.4)}); }
    if(T>=tSa) ecrire(c,'sapins',BX-25,252,56,CRAIE.blanc,'right');
    for(let i=0;i<3;i++){ const t=tSa+.3+i*.35; if(T>=t) barreDe6p(c,BX+i*BW,200,BW,BH,'6',{coul:'rgba(32,201,151,.35)',z:zoom(T,t,.4)}); }
  }

  /* question 1 : 4 cerfs ; 5 fois plus d'oiseaux */
  function cerfs(c,T){
    for(let i=0;i<4;i++){ const t=tQuatreQ+i*.12; if(T>=t) cerfDe6p(c,70+i*104,262,1.2,{z:zoom(T,t,.4)}); }
    if(T>=tQuatreQ) pastilleDe6p(c,'4 cerfs',245,42,56,{z:zoom(T,tQuatreQ,.5)});
    if(T>=tCinqQ) pastilleDe6p(c,'5 fois plus d’oiseaux',245,318,50,{z:zoom(T,tCinqQ,.5),coul:CRAIE.ok});
    if(T<r1){ if(T>=tOiseauxQ) for(let i=0;i<4;i++) oiseauE(c,80+i*110,400,44,{coul:['#4dabf7','#ff8787','#fcc419','#da77f2'][i],T,k:i});
      if(T>=tCombienQ1) ecrire(c,'?',240,520,140*zoom(T,tCombienQ1,.5),CRAIE.jaune); }
    else {
      for(let i=0;i<5;i++){ const t=tCinqR+i*.2; if(T>=t) barreDe6p(c,20+i*90,340,86,72,'4',{coul:'rgba(116,192,252,.35)',z:zoom(T,t,.4)}); }
      if(T>=t5r) formuleE(c,T,245,490,['5','×','4','=','20'],[t5r,tFoisR1,t4r,t20r,t20r],86,[CRAIE.ok,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=tA1) ecrire(c,'A : 5 de plus, faux !',245,600,44*zoom(T,tA1,.4),CRAIE.gris);
    }
  }
  /* question 2 : Anna a 20 pommes de pin (2 rangées de 10) ; c'est 2 fois plus que moi */
  function pommesPin(c,T){
    if(T>=tVingtQ){ ecrire(c,'Anna',58,100,42,CRAIE.blanc,'left');
      for(let k=0;k<20;k++){ const t=tVingtQ+k*.03; if(T>=t) pommePinDe6p(c,175+(k%10)*33,72+Math.floor(k/10)*58,17,{z:zoom(T,t,.4)}); } }
    if(T>=tMoiQ){ ecrire(c,'moi',58,215,42,CRAIE.blanc,'left'); ecrire(c,'?',190,218,90,CRAIE.jaune); }
    if(T>=tDeuxQ) pastilleDe6p(c,'2 fois plus que moi',245,305,54,{z:zoom(T,tDeuxQ,.5),coul:CRAIE.ok});
    if(T<r2){ if(T>=tCombienQ2) ecrire(c,'?',240,500,130*zoom(T,tCombienQ2,.5),CRAIE.jaune); }
    else {
      if(T>=tAnnaR){ barreDe6p(c,40,370,400,64,'20',{coul:'rgba(138,90,43,.45)'}); }
      if(T>=tMoinsR){ barreDe6p(c,40,446,200,64,T>=t10r?'10':'?',{coul:'rgba(255,212,59,.25)',tc:CRAIE.jaune}); barreDe6p(c,240,446,200,64,T>=t10r?'10':'?',{coul:'rgba(255,212,59,.25)',tc:CRAIE.jaune}); }
      if(T>=t20r2) formuleE(c,T,245,570,['20','÷','2','=','10'],[t20r2,tDiv,t2r2,t10r,t10r],76,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      if(T>=t2r3){ formuleE(c,T,245,660,['2','×','10','=','20'],[t2r3,tFoisR2,t10r2,t20r3,t20r3],70,[CRAIE.gris,CRAIE.gris,CRAIE.gris,CRAIE.gris,CRAIE.ok]); }
    }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* fois plus → ×, de plus → + */
      if(T>=tMultiplie){ ecrire(c,'3 fois plus → × 3',528,190,82*zoom(T,tMultiplie,.4),CRAIE.ok); for(let i=0;i<3;i++) barreDe6p(c,300+i*150,250,150,50,'',{coul:'rgba(32,201,151,.35)'}); }
      if(T>=tAjoute){ ecrire(c,'3 de plus → + 3',528,410,82*zoom(T,tAjoute,.4),CRAIE.jaune); barreDe6p(c,300,470,150,50,'',{}); barreDe6p(c,450,470,60,50,'',{coul:'rgba(255,212,59,.3)',bord:CRAIE.jaune}); }
      if(T>=tBarres){ const u=entreE(T,tBarres,tBarres+.5); c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.roundRect(286,241,478,70,16); c.roundRect(286,461,238,70,16); c.globalAlpha=u; c.stroke(); c.globalAlpha=1;
        ecrire(c,'je dessine les barres',528,610,52*zoom(T,tBarres,.4),CRAIE.blanc); }
      tab.maj(); return; }
    if(T>=q2){ pommesPin(c,T); tab.maj(); return; }
    if(T>=q1){ cerfs(c,T); tab.maj(); return; }

    if(T<de){ foret(c,T);
      if(T>=tSix0) pastilleDe6p(c,'6 chênes',380,90,90,{z:zoom(T,tSix0,.5)});
      if(T>=tTrois0) pastilleDe6p(c,'3 fois plus de sapins',380,210,90,{z:zoom(T,tTrois0,.5),coul:CRAIE.ok});
      if(T>=tCombien0) ecrire(c,'?',860,140,130*zoom(T,tCombien0,.5),'#e8590c');
      tab.maj(); return; }
    barres(c,T,{tCh:tChenes1,tSa:tSapins1});
    if(T>=de&&T<ca&&T>=tTroisFois) ecrire(c,'3 fois plus',790,110,64*zoom(T,tTroisFois,.4),CRAIE.ok);
    if(T>=ca&&T<pi){ formuleE(c,T,528,390,['3','×','6','=','18'],[t3c,tFoisC,t6c,t18c,t18c],96,[CRAIE.ok,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      for(let k=0;k<18;k++){ const t=t18c+k*.04; if(T>=t) sapinE(c,230+(k%6)*120,520+Math.floor(k/6)*82,.42); } }
    if(T>=pi){
      if(T>=tPas) ecrire(c,'3 fois plus ≠ 3 de plus',528,375,64*zoom(T,tPas,.4),CRAIE.jaune);
      if(T>=t6p){ formuleE(c,T,460,480,['6','+','3','=','9'],[t6p,tPlusP,t3p,t9p,t9p],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.faux]);
        if(T>=tFaux){ const u=entreE(T,tFaux,tFaux+.4); c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.beginPath(); c.moveTo(270,480); c.lineTo(270+380*u,480); c.stroke(); croixE(c,760,480,70,u); } }
      if(T>=t3p2){ formuleE(c,T,460,610,['3','×','6','=','18'],[t3p2,tFoisP,t6p2,t18p,t18p],86,[CRAIE.ok,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
        if(T>=tJuste) ecrire(c,'✓',760,610,96*zoom(T,tJuste,.4),CRAIE.ok); }
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa('Combien d’oiseaux ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien en ai‑je ramassé ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['9',tqa('A'),tqa('neuf')],['4',tqa('B'),tqa('quatre',2)],['20',tqa('C'),tqa('vingt')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('5 × 4 = 20',[t5r,tFoisR1,t4r,t20r,t20r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['40',tqb('A'),tqb('quarante')],['10',tqb('B'),tqb('dix')],['18',tqb('C'),tqb('dix-huit')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('20 ÷ 2 = 10',[t20r2,tDiv,t2r2,t10r,t10r]),phraseE('2 × 10 = 20',[t2r3,tFoisR2,t10r2,t20r3,t20r3])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-calcul'),'Fois<br>plus');
  return { clips,FIN,titre:'Les arbres de la forestière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,ca,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tJuste&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
