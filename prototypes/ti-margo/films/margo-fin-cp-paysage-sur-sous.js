/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 07 : « Le chat de la chambre » (micro cp_reperage_vocabulaire), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-sur-sous-paysage.json.
   Le chat se cache dans la chambre : sur le lit, sous la table, entre deux coussins, devant la chaise, derrière le rideau.
   Questions : qui est sous l'étagère ? → C (la balle) ; Lina, Tom, Awa en rang, qui est entre les deux autres ? → A (Tom). Ceinture blanche.
   ⭐ Questions et réponses à gauche (x < 520).
   Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, flecheRpE, litRpE, tableRpE, chaiseRpE, coussinRpE, rideauRpE, etagereRpE.
   ============================================================ */
FILMS['sur-sous']=function(outils){
  const DUR={'00-accroche':6.06,'01-sur-sous':5.35,'02-entre':4.26,'03-devant-derriere':6.49,'04-question':11.875,'04b-reponse':6.925,
    '05-question':14.47,'05b-reponse':6.965,'06-appris':10.175,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-sur-sous':1,'02-entre':1,'03-devant-derriere':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ss,en,dd,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tChat=m0('chat'), tChambre=m0('chambre');
  const ms=(w,n=1)=>mot('01-sur-sous',w,n), tSur=ms('sur'), tLit=ms('lit'), tHop=ms('Hop'), tSous=ms('sous'), tTable=ms('table');
  const me=(w,n=1)=>mot('02-entre',w,n), tEntre=me('entre'), tCoussins=me('coussins'), tCote=me('côté');
  const md=(w,n=1)=>mot('03-devant-derriere',w,n), tDevant=md('devant'), tEt=md('Et'), tDerriere=md('derrière'), tQueue=md('queue');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQui1=mq1('Qui'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tBalleR=mr1('balle'), tSousR=mr1('sous');
  const mq2=(w,n=1)=>mot('05-question',w,n), tLinaQ=mq2('Lina'), tTomQ=mq2('Tom'), tAwaQ=mq2('Awa'), tQui2=mq2('Qui'), tA2=mq2('A'), tB2=mq2('B'), tC2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2r=mr2('A'), tTomR=mr2('Tom'), tLinaR=mr2('Lina'), tAwaR=mr2('Awa'), tEntreR=mr2('entre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSurA=mA('Sur'), tSousA=mA('Sous'), tEntreA=mA('Entre'), tDevantA=mA('devant');
  const finTitre=tMon-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  /* un lit vu de face : pieds en yBas, largeur w ; renvoie le haut du matelas */
  function litRpE(c,x,yBas,w){ const h=w*.45;
    c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,yBas-h*1.15,w*.07,h*1.15); c.fillRect(x+w/2-w*.07,yBas-h*.7,w*.07,h*.7);
    c.fillStyle='#4dabf7'; c.fillRect(x-w/2+w*.05,yBas-h*.62,w*.9,h*.32); c.fillStyle='#f1f3f5'; c.fillRect(x-w/2+w*.05,yBas-h*.72,w*.9,h*.12);
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(x-w*.32,yBas-h*.8,w*.11,h*.1,0,0,7); c.fill(); return yBas-h*.72; }
  /* une table : pieds en yBas, plateau de largeur w et de hauteur h */
  function tableRpE(c,x,yBas,w,h){ c.fillStyle='#a0522d'; c.fillRect(x-w/2,yBas-h,w,h*.1); c.fillStyle='#8a4521';
    c.fillRect(x-w/2+w*.05,yBas-h*.9,w*.06,h*.9); c.fillRect(x+w/2-w*.11,yBas-h*.9,w*.06,h*.9); }
  /* une chaise vue de côté, tournée vers la droite (le devant à droite) */
  function chaiseRpE(c,x,yBas,s){ c.fillStyle='#e8590c'; c.fillRect(x-s*.5,yBas-s*1.6,s*.1,s*1.6); c.fillRect(x-s*.5,yBas-s*.8,s,s*.1);
    c.fillRect(x+s*.4,yBas-s*.8,s*.1,s*.8); c.fillRect(x-s*.5,yBas-s*1.6,s*.1,s*.25); }
  /* un coussin */
  function coussinRpE(c,x,y,w,coul){ c.fillStyle=coul; c.beginPath(); c.ellipse(x,y,w/2,w*.32,0,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=4; c.stroke(); }
  /* un rideau qui tombe du haut (yHaut) jusqu'au sol (yBas), largeur w */
  function rideauRpE(c,x,yHaut,yBas,w){ c.fillStyle='#8a5a2b'; c.fillRect(x-w/2-20,yHaut-10,w+40,12);
    const n=5; for(let i=0;i<n;i++){ c.fillStyle=i%2?'#c2255c':'#e64980'; c.fillRect(x-w/2+i*w/n,yHaut,w/n+1,yBas-yHaut); } }
  /* une étagère murale : planche de largeur w à la hauteur y */
  function etagereRpE(c,x,y,w){ c.fillStyle='#a0522d'; c.fillRect(x-w/2,y,w,18); c.fillStyle='#8a4521';
    [[-1],[1]].forEach(([s])=>{ c.beginPath(); c.moveTo(x+s*w*.35,y+18); c.lineTo(x+s*w*.35,y+70); c.lineTo(x+s*w*.35-s*40,y+18); c.closePath(); c.fill(); }); }
  const sol=(c,y)=>{ c.fillStyle='#c98b4d'; c.fillRect(20,y,1016,720-y-20); c.fillStyle='#a8703a'; c.fillRect(20,y,1016,8); };
  const motE=(c,T,t,s,x,y,taille=64,coul=CRAIE.jaune)=>{ if(T>=t) ecrire(c,s,x,y,taille*zoom(T,t,.4),coul); };

  /* ---------- la scène ---------- */
  const SOL=640;
  /* où est le chat ? (x, y du centre de l'emoji, taille) selon le moment */
  const posChat=T=>{
    if(T<ss) return [180+620*entreE(T,tChat,acc+DUR['00-accroche']),SOL-80,180];
    if(T<tHop) return [220,yLit-68,180];
    if(T<en) { const u=douxE(entreE(T,tHop,tSous-.1)); return [220+(600-220)*u,yLit-68+(SOL-80-yLit+68)*u,180]; }
    return null; };
  let yLit=0;
  function chambre(c,T,z){ sol(c,SOL); c.save(); const k=Math.min(1.06,z); c.translate(528,400); c.scale(k,k); c.translate(-528,-400);
    yLit=litRpE(c,220,SOL,380); tableRpE(c,600,SOL,320,240); chaiseRpE(c,900,SOL,190); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tSurA,'sur et sous',170],[tEntreA,'entre : au milieu de deux',330],[tDevantA,'devant et derrière',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(90,y,12,0,7); c.fill(); ecrire(c,s,125,y,62*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* Lina, Tom, Awa en rang (de gauche à droite) */
      const enR=T>=r2, K=[[100,'👧','Lina',tLinaQ,tLinaR],[260,'👦🏽','Tom',tTomQ,tTomR],[420,'👧🏾','Awa',tAwaQ,tAwaR]];
      sol(c,560);
      K.forEach(([x,e,n,t,tr],k)=>{ const bon=enR&&k===1&&T>=tTomR; if(bon) lueurCP(c,x,400,110,entreE(T,tTomR,tTomR+.4));
        emojiRpE(c,e,x,410,210,{z:zoom(T,t-.15,.4)}); if(T>=t) ecrire(c,n,x,615,56*zoom(T,t,.4),bon?CRAIE.ok:CRAIE.blanc); });
      if(enR){ if(T>=tLinaR) flecheRpE(c,225,300,140,300,entreE(T,tLinaR,tLinaR+.3),CRAIE.jaune,9);
        if(T>=tAwaR) flecheRpE(c,295,300,380,300,entreE(T,tAwaR,tAwaR+.3),CRAIE.jaune,9);
        motE(c,T,tEntreR,'entre',260,200,70); }
      else { if(T>=tQui2) ecrire(c,'?',260,150,110*zoom(T,tQui2,.5),CRAIE.jaune);
        [[260,tA2,'A'],[100,tB2,'B'],[420,tC2,'C']].forEach(([x,t,l])=>{ if(T>=t) rondNombreE(c,l,x,265,34,{z:zoom(T,t,.5)}); }); }
      tab.maj(); return; }
    if(T>=q1){ /* l'étagère : l'ours sur, la balle sous, la poupée à côté */
      const enR=T>=r1; sol(c,600); etagereRpE(c,200,320,280);
      emojiRpE(c,'🧸',200,228,190); emojiRpE(c,'🪆',450,505,190);
      if(enR&&T>=tBalleR) lueurCP(c,200,520,115,entreE(T,tBalleR,tBalleR+.4));
      emojiRpE(c,'⚽',200,525,160);
      if(!enR){ if(T>=tQui1) ecrire(c,'?',430,150,110*zoom(T,tQui1,.5),CRAIE.jaune);
        [[450,375,'A',tAQ],[70,220,'B',tBQ],[70,525,'C',tCQ]].forEach(([x,y,l,t])=>{ if(T>=t) rondNombreE(c,l,x,y,34,{z:zoom(T,t,.5)}); }); }
      else { rondNombreE(c,'C',70,525,34,{coul:CRAIE.ok}); motE(c,T,tSousR,'sous',200,410,70); }
      tab.maj(); return; }
    if(T>=dd){ /* devant la chaise, puis derrière le rideau */
      sol(c,SOL);
      if(T<tEt+.2){ chaiseRpE(c,420,SOL,190); emojiRpE(c,'🐈',610,SOL-85,190,{miroir:true}); motE(c,T,tDevant,'devant',528,120,72); }
      else { emojiRpE(c,'🐈',528,SOL-70,140); rideauRpE(c,528,90,SOL,360);
        const q=T>=tQueue?entreE(T,tQueue,tQueue+.4):Math.min(1,entreE(T,tEt+.2,tEt+.8));
        c.save(); c.strokeStyle='#e8590c'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(708,SOL-20); c.quadraticCurveTo(708+70*q,SOL-30,708+90*q,SOL-110*q-20); c.stroke(); c.restore();
        motE(c,T,tDerriere,'derrière',300,160,72); }
      tab.maj(); return; }
    if(T>=en){ /* entre les deux coussins */
      sol(c,SOL); litRpE(c,528,SOL,700);
      const yC=SOL-700*.45*.72-48; coussinRpE(c,330,yC,200,'#fcc419'); coussinRpE(c,726,yC,200,'#fcc419');
      emojiRpE(c,'🐈',528,yC-20,180);
      motE(c,T,tEntre,'entre',528,120,72);
      if(T>=tCote){ flecheRpE(c,440,yC-90,360,yC-90,entreE(T,tCote,tCote+.3)); flecheRpE(c,616,yC-90,696,yC-90,entreE(T,tCote,tCote+.3)); }
      tab.maj(); return; }

    /* l'accroche, puis sur le lit et sous la table */
    chambre(c,T,zoom(T,tMon,.4));
    const p=posChat(T); if(p) emojiRpE(c,'🐈',p[0],p[1],p[2],{z:zoom(T,tChat-.15,.4),miroir:T<ss});
    if(T>=ss&&T<tHop) motE(c,T,tSur,'sur',220,140,80);
    if(T>=tSous) motE(c,T,tSous,'sous',600,140,80);
    if(T<ss&&T>=tChambre+.6) ecrire(c,'?',528,110,100*zoom(T,tChambre+.6,.5),CRAIE.jaune);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa("Qui est sous l'étagère ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Qui'); const phrase2=[qb('Qui est entre les deux autres ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la poupée',tqa('A'),tqa('poupée')],["l'ours",tqa('B'),tqa("l'ours")],['la balle',tqa('C'),tqa('balle')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE("sous l'étagère",[tSousR,mr1("l'étagère",2)])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['Tom',tqb('A'),tqb('Tom',2)],['Lina',tqb('B'),tqb('Lina',2)],['Awa',tqb('C'),tqb('Awa',2)]],
      tete:[[r2+.1,'Réponse '],[tA2r,'A !']],reponse:[phraseE('Tom est entre les deux',[tTomR,mr2('est'),tEntreR,mr2('les'),mr2('deux')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSous+.6,'Sur, sous,<br>entre…');
  return { clips,FIN,titre:'Le chat de la chambre',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ss,en,dd,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tQueue&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
