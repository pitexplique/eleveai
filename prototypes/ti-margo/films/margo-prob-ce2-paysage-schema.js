/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 08 : « Les confitures de Léna » (micro ce2_probleme_schema_barre), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-schema-paysage.json.
   180 pots : 60 d'abricot, 50 de fraise, ? de prune. Le schéma : le tout 180 en haut, trois parts dessous ;
   60 + 50 = 110, puis 180 − 110 = 70.
   Questions : 3 cartons de 40, trois parts pareilles → C (3 × 40 = 120) ; 100 pots, 65 vendus : le « ? » sur une part → A (100 − 65 = 35).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe8p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
/* Une case de schéma (x0, y ; w × h) avec son texte ; u = elle pousse de gauche à droite ; lueur = halo doré */
function caseDe8p(c,x0,y,w,h,txt,{coul='rgba(255,255,255,.12)',tc=CRAIE.blanc,u=1,lueur=0,taille=null}={}){ if(u<=0) return; const W=w*Math.min(1,u);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x0-8,y-8,W+16,h+16,14); c.fill(); }
  c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,W,h,8); c.fill(); c.stroke();
  if(u>=1&&txt) ecrire(c,txt,x0+w/2,y+h/2+h*.04,taille||h*.62,tc); }
/* Un pot de confiture (x, yBas ; w ; couleur de la confiture) */
function potDe8p(c,x,yBas,w,coul,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*1.2; c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='rgba(255,255,255,.55)'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.roundRect(-w/2,-h,w,h,w*.18); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2+3,-h*.78,w-6,h*.78-3,w*.15); c.fill();
  c.fillStyle='#fff'; c.fillRect(-w*.32,-h*.55,w*.64,h*.3);
  c.fillStyle='#e03131'; c.fillRect(-w*.55,-h-w*.22,w*.1+w,w*.24); c.fillStyle='#fff'; for(let i=0;i<4;i++) c.fillRect(-w*.5+i*w*.27,-h-w*.22,w*.13,w*.24);
  c.restore(); }
/* Léna, qui fait de la confiture (≈ 320 px à s = 1) : tablier blanc taché d'abricot, foulard */
function lenaDe8p(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-34,-14,30,14,6); c.roundRect(4,-14,30,14,6); c.fill();
  c.fillStyle='#1864ab'; c.fillRect(-30,-120,26,108); c.fillRect(4,-120,26,108);
  c.fillStyle='#20c997'; c.beginPath(); c.roundRect(-42,-250,84,140,20); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-36,-210,72,170,10); c.fill();
  c.fillStyle='#ff922b'; for(const [u,v,r] of [[-12,-150,9],[14,-112,7],[-4,-80,6]]){ c.beginPath(); c.arc(u,v,r,0,7); c.fill(); }
  c.strokeStyle='#20c997'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-235); c.lineTo(-58,-165); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+Math.sin(a+1.6)*80,-235-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.beginPath(); c.arc(38+Math.sin(a+1.6)*86,-235-Math.cos(a+1.6)*86,11,0,7); c.arc(-60,-162,11,0,7); c.fill();
  c.fillStyle='#c68642'; c.fillRect(-10,-268,20,20); c.beginPath(); c.arc(0,-292,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-30,-280,13,30,0,0,7); c.ellipse(30,-280,13,30,0,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.arc(0,-300,38,Math.PI*1.05,Math.PI*1.95); c.fill(); c.beginPath(); c.moveTo(30,-312); c.lineTo(58,-300); c.lineTo(36,-292); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-290,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-281,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Un carton de pots (x, yBas ; w), étiquette n */
function cartonPotsDe8p(c,x,yBas,w,n,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.75; c.save(); c.translate(x,yBas); c.scale(k,k);
  for(let i=0;i<4;i++) potDe8p(c,-w*.33+i*w*.22,-h+8,w*.18,'#ff922b');
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h,w,h,6); c.fill(); c.stroke();
  ecrire(c,n,0,-h/2+3,h*.5,'#5c3d0a'); c.restore(); }

FILMS['schema']=function(outils){
  const DUR={'00-accroche':15.8,'01-barre':5.79,'02-parts':6.045,'03-calcul':10.365,'04-question':22.04,'04b-reponse':7.945,
    '05-question':19.885,'05b-reponse':10.33,'06-appris':10.12,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-barre':1.2,'02-parts':1.2,'03-calcul':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ba,pa,ca,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tLena=m0('Léna'), t180=m0('cent'), tAbricot=m0('abricot'), tFraise=m0('fraise'), tPrune=m0('prune'), t60_0=m0('Soixante'), t50_0=m0('cinquante'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-barre',w,n), tSchema=m1('schéma'), tGrande=m1('grande'), tTout1=m1('tout'), t180_1=m1('cent');
  const m2=(w,n=1)=>mot('02-parts',w,n), tTrois2=m2('trois'), t60_2=m2('soixante'), t50_2=m2('cinquante'), tPoint2=m2('point');
  const m3=(w,n=1)=>mot('03-calcul',w,n), tAjoute=m3("J'ajoute"), t60_3=m3('Soixante'), tPlus3=m3('plus'), t50_3=m3('cinquante'), t110_3=m3('cent'),
    t180_3=m3('cent',2), tMoins3=m3('moins'), t110_3b=m3('cent',3), t70_3=m3('soixante-dix');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTroisQ=mq1('trois'), t40Q=mq1('quarante'), tSchemaQ=mq1('schéma'), tPareillesQ=mq1('pareilles'), tCalculQ=mq1('calcul');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tMultiplie=mr1('multiplie'), t3r=mr1('Trois',2), tFoisR=mr1('fois'), t40r=mr1('quarante'), t120r=mr1('cent');
  const mq2=(w,n=1)=>mot('05-question',w,n), t100Q=mq2('cent'), t65Q=mq2('soixante-cinq'), tOuQ=mq2('Où');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tTout2=mr2('tout'), t100r=mr2('cent'), tCherche=mr2('cherche'), tPart2=mr2('part'), t100rb=mr2('Cent',2), tMoins2=mr2('moins'), t65r=mr2('soixante-cinq'), t35r=mr2('trente-cinq');
  const mA=(w,n=1)=>mot('06-appris',w,n), tToutA=mA('tout'), tPartsA=mA('parts'), tInterroA=mA("d'interrogation"), tPareillesA=mA('pareilles'), tMultiplieA=mA('multiplie');
  const finTitre=tJe-.08;

  const COUL={ab:'rgba(255,146,43,.45)',fr:'rgba(240,62,62,.45)',pr:'rgba(156,54,181,.5)'};
  /* le grand schéma : le tout 180, trois parts 60, 50, ? (→ 70) */
  const X0=80, W=900, H=110, Y1=140, Y2=Y1+H+18, W60=W*60/180, W50=W*50/180;
  function grandSchema(c,T,{tTout,tP=-1,t60=-1,t50=-1,tQ=-1,t70=-1,lueurQ=0}){
    if(T>=tTout) caseDe8p(c,X0,Y1,W,H,'180',{u:entreE(T,tTout,tTout+.6)});
    if(tP>=0&&T>=tP){ const u=entreE(T,tP,tP+.6);
      caseDe8p(c,X0,Y2,W60,H,t60>=0&&T>=t60?'60':'',{coul:COUL.ab,u});
      caseDe8p(c,X0+W60,Y2,W50,H,t50>=0&&T>=t50?'50':'',{coul:COUL.fr,u});
      const rep=t70>=0&&T>=t70; caseDe8p(c,X0+W60+W50,Y2,W-W60-W50,H,rep?'70':(tQ>=0&&T>=tQ?'?':''),{coul:COUL.pr,u,tc:rep?CRAIE.ok:CRAIE.jaune,lueur:lueurQ});
      if(u>=1){ ecrire(c,'abricot',X0+W60/2,Y2+H+40,40,'#ffc078'); ecrire(c,'fraise',X0+W60+W50/2,Y2+H+40,40,'#ffa8a8'); ecrire(c,'prune',X0+W60+W50+(W-W60-W50)/2,Y2+H+40,40,'#e599f7'); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* le tout en haut, les parts dessous ; le « ? » ; des parts pareilles : je multiplie */
      grandSchema(c,T,{tTout:tToutA,tP:tPartsA,t60:tPartsA,t50:tPartsA,tQ:tPartsA,lueurQ:T>=tInterroA&&T<tPareillesA?1:0});
      if(T>=tPareillesA){ const u=entreE(T,tPareillesA,tPareillesA+.5); for(let i=0;i<3;i++) caseDe8p(c,230+i*150,500,150,80,'',{coul:'rgba(116,192,252,.3)',u});
        if(T>=tMultiplieA) ecrire(c,'→ ×',800,540,80*zoom(T,tMultiplieA,.4),CRAIE.ok); }
      tab.maj(); return; }
    if(T>=q2){ /* 100 pots, 65 vendus ; où va le « ? » */
      for(let i=0;i<10;i++){ const t=t100Q+i*.05; if(T>=t) cartonPotsDe8p(c,52+(i%5)*92,90+Math.floor(i/5)*84,80,'10',{z:zoom(T,t,.4)}); }
      if(T>=t100Q) pastilleDe8p(c,'100 pots',130,262,54,{z:zoom(T,t100Q,.5)});
      if(T>=t65Q) pastilleDe8p(c,'65 vendus',362,262,54,{z:zoom(T,t65Q,.5),coul:'#ff8787'});
      const yb=310, w65=420*65/100;
      if(T>=tOuQ){ const u=entreE(T,tOuQ,tOuQ+.5);
        caseDe8p(c,30,yb,420,84,T>=r2&&T>=t100r?'100':'',{u});
        caseDe8p(c,30,yb+100,w65,84,T>=r2&&T>=tPart2?'65':'',{u,coul:'rgba(240,62,62,.35)'});
        const rep=T>=r2&&T>=t35r; caseDe8p(c,30+w65,yb+100,420-w65,84,rep?'35':(T>=r2&&T>=tPart2?'?':''),{u,coul:'rgba(255,212,59,.2)',tc:rep?CRAIE.ok:CRAIE.jaune,lueur:T>=r2&&T>=tCherche&&T<t35r?1:0}); }
      if(T<r2){ if(T>=tOuQ) ecrire(c,'? : où ?',240,600,80*zoom(T,tOuQ,.5),CRAIE.jaune); }
      else if(T>=t100rb) formuleE(c,T,245,600,['100','−','65','=','35'],[t100rb,tMoins2,t65r,t35r,t35r],80,[CRAIE.blanc,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q1){ /* 3 cartons de 40 ; le tout « ? », trois parts pareilles de 40 */
      for(let i=0;i<3;i++){ const t=tTroisQ+i*.15; if(T>=t) cartonPotsDe8p(c,95+i*150,210,130,T>=t40Q?'40':'',{z:zoom(T,t,.4)}); }
      if(T>=tSchemaQ){ const u=entreE(T,tSchemaQ,tSchemaQ+.6), rep=T>=r1&&T>=t120r;
        caseDe8p(c,20,260,450,84,rep?'120':'?',{u,tc:rep?CRAIE.ok:CRAIE.jaune});
        for(let i=0;i<3;i++) caseDe8p(c,20+i*150,362,150,84,T>=tPareillesQ?'40':'',{u,coul:'rgba(255,146,43,.4)'}); }
      if(T>=r1&&T>=tMultiplie) ecrire(c,'je multiplie',245,490,54*zoom(T,tMultiplie,.4),CRAIE.ok);
      else if(T>=tPareillesQ) ecrire(c,'3 parts pareilles',245,490,50*zoom(T,tPareillesQ,.4),CRAIE.blanc);
      if(T<r1){ if(T>=tCalculQ) ecrire(c,'quel calcul ?',245,600,64*zoom(T,tCalculQ,.5),CRAIE.jaune); }
      else {
        if(T>=t3r) formuleE(c,T,245,600,['3','×','40','=','120'],[t3r,tFoisR,t40r,t120r,t120r],84,[CRAIE.blanc,CRAIE.blanc,'#ffc078',CRAIE.blanc,CRAIE.ok]);
      }
      tab.maj(); return; }

    if(T<ba){ /* l'atelier : étagères de pots par 10, une bassine en cuivre, Léna */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#e9ecef'; c.fillRect(0,600,1056,120);
      const CJ=['#ff922b','#f03e3e','#9c36b5'];
      for(let r=0;r<3;r++){ c.fillStyle='#a0522d'; c.fillRect(40,300+r*100,600,14); for(let i=0;i<10;i++){ const t=t180+(r*10+i)*.03; if(T>=t) potDe8p(c,72+i*58,300+r*100,44,CJ[r],{z:zoom(T,t,.4)}); } }
      c.fillStyle='#d9480f'; c.strokeStyle='#a33a0a'; c.lineWidth=5; c.beginPath(); c.ellipse(560,610,120,26,0,0,7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(440,610); c.quadraticCurveTo(560,700,680,610); c.fill(); c.stroke(); c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(560,610,104,18,0,0,7); c.fill();
      lenaDe8p(c,820,690,.95,{T,bras:T>=tLena&&T<tLena+1.5?1:0});
      if(T>=t180) pastilleDe8p(c,'180 pots',200,90,80,{z:zoom(T,t180,.5)});
      if(T>=t60_0) pastilleDe8p(c,'60',400,90,80,{z:zoom(T,t60_0,.5),coul:'#ffc078'});
      if(T>=t50_0) pastilleDe8p(c,'50',530,90,80,{z:zoom(T,t50_0,.5),coul:'#ffa8a8'});
      if(T>=tCombien0) pastilleDe8p(c,'?',650,90,80,{z:zoom(T,tCombien0,.5),coul:'#e599f7'});
      tab.maj(); return; }

    grandSchema(c,T,{tTout:t180_1,tP:pa,t60:t60_2,t50:t50_2,tQ:tPoint2,t70:T>=ca?t70_3:-1,lueurQ:T>=ca&&T>=t180_3&&T<t70_3?1:0});
    if(T>=ba&&T<pa&&T>=tTout1) ecrire(c,'le tout',528,Y1-40,52*zoom(T,tTout1,.4),CRAIE.jaune);
    if(T>=ca){
      if(T>=t60_3) formuleE(c,T,528,540,['60','+','50','=','110'],[t60_3,tPlus3,t50_3,t110_3,t110_3],86,['#ffc078',CRAIE.blanc,'#ffa8a8',CRAIE.blanc,CRAIE.jaune]);
      if(T>=t180_3) formuleE(c,T,528,650,['180','−','110','=','70'],[t180_3,tMoins3,t110_3b,t70_3,t70_3],86,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Quel'); const phrase1=[qa('Quel calcul ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Où'); const phrase2=[qb('Où je mets le point d’interrogation ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['40 + 3',tqa('A'),tqa('trois',3)],['40 − 3',tqa('B'),tqa('trois',4)],['3 × 40',tqa('C'),tqa('quarante',5)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('3 × 40 = 120',[t3r,tFoisR,t40r,t120r,t120r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['sur une part',tqb('A',2),tqb('part')],['sur le tout',tqb('B'),tqb('tout')],['nulle part',tqb('C'),tqb('part',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('100 − 65 = 35',[t100rb,tMoins2,t65r,t35r,t35r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-calcul'),'Le schéma<br>en barres');
  return { clips,FIN,titre:'Les confitures de Léna',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
      else if(T<q1) (T>=t70_3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
