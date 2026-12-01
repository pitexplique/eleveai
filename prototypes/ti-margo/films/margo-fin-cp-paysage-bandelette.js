/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 03 : « La bandelette de papier » (micro cp_longueur_mesurer_unite), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-bandelette-paysage.json.
   La table et le banc ne bougent pas : je reporte ma bandelette bout à bout, sans trou : 4 pour la table, 6 pour le banc.
   Questions : tapis 5, porte 3 → C (le tapis) ; Léo laisse des trous, Inès pose bout à bout → A (Inès). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 520) ; la carte est à droite.
   Dessins locaux du paquet « longueurs » (fille 1) : bandeLgE, tableLgE, repereLgE, emojiLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['bandelette']=function(outils){
  const DUR={'00-accroche':8.825,'01-reporter':11.085,'02-banc':7.375,'03-comparer':4.725,'04-question':17.67,'04b-reponse':7.04,
    '05-question':11.135,'05b-reponse':8.29,'06-appris':8.525,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-reporter':1,'02-banc':1,'03-comparer':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,ba,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLa=m0('La'), tTable0=m0('table'), tBanc0=m0('banc'), tLequel0=m0('Lequel'), tCote=m0('côte');
  const mre=(w,n=1)=>mot('01-reporter',w,n), tBandelette=mre('bandelette'), tPose=mre('pose'), tTrou=mre('trou'), tCompteT=['Un','deux','trois','quatre'].map(w=>mre(w)), tQuatreT=mre('quatre',2);
  const mb=(w,n=1)=>mot('02-banc',w,n), tCompteB=['un','deux','trois','quatre','cinq','six'].map(w=>mb(w)), tSixB=mb('six',2);
  const mco=(w,n=1)=>mot('03-comparer',w,n), tSix3=mco('Six'), tQuatre3=mco('quatre'), tBanc3=mco('banc'), tLong3=mco('long');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTapis=mq1('tapis'), tCinqQ=mq1('cinq'), tPorte=mq1('porte'), tTroisQ=mq1('trois'), tQui1=mq1('Qui');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCinqR=mr1('Cinq'), tTroisR=mr1('trois'), tTapisR=mr1('tapis'), tLongR=mr1('long');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQui2=mq2('Qui'), tInes=mq2('Inès'), tLeo=mq2('Léo');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tInesR=mr2('Inès'), tTrouR=mr2('trou'), tLeoR=mr2('Léo'), tTrousR=mr2('trous'), tTrompe=mr2('trompe');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPoseA=mA('pose'), tTrouA=mA('trou'), tCompteA=mA('compte'), tGrandA=mA('grand'), tLongA=mA('long');
  const finTitre=tLa-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* une bandelette de papier : de xa à xb, centrée sur y ; vertical = de ya à yb, centrée sur x */
  function bandeLgE(c,xa,xb,y,{z=1,h=34,coul='#ffe066',lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.08,z), cx=(xa+xb)/2;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    if(lueur>0){ c.fillStyle=`rgba(140,233,154,${.6*Math.min(1,lueur)})`; c.fillRect(xa-5,y-h/2-7,xb-xa+10,h+14); }
    c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.rect(xa+1,y-h/2,xb-xa-2,h); c.fill(); c.stroke(); c.restore(); }
  function bandeVLgE(c,x,ya,yb,o={}){ c.save(); c.translate(x,(ya+yb)/2); c.rotate(-Math.PI/2); bandeLgE(c,-(yb-ya)/2,(yb-ya)/2,0,o); c.restore(); }
  /* une table (ou un banc) vue de côté : le plateau de xa à xb, le dessus en yH */
  function tableLgE(c,xa,xb,yH,{haut=150,ep=26,coul='#b07a45',z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.06,z), cx=(xa+xb)/2;
    c.save(); c.translate(cx,yH); c.scale(k,k); c.translate(-cx,-yH);
    if(lueur>0) lueurCP(c,cx,yH+haut*.3,(xb-xa)*.36,lueur);
    c.fillStyle='#8a5a2b'; c.strokeStyle='#3b2410'; c.lineWidth=4; for(const x of [xa+18,xb-40]){ c.beginPath(); c.rect(x,yH+ep,22,haut-ep); c.fill(); c.stroke(); }
    c.fillStyle=coul; c.beginPath(); c.roundRect(xa,yH,xb-xa,ep,6); c.fill(); c.stroke(); c.restore(); }
  /* un trait pointillé vertical (le départ commun, ou le bout d'un objet) */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  function emojiLgE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* des bandelettes reportées bout à bout : n posées à partir de x0, chacune de longueur L, la k-ième à l'instant ts[k] ; les nombres dessous */
  function reporterLgE(c,T,x0,y,L,ts,{h=34,yN=null,taille=64}={}){ ts.forEach((t,k)=>{ if(T<t) return; const u=entreE(T,t-.25,t);
      bandeLgE(c,x0+k*L,x0+(k+1)*L,y-(1-u)*60,{h,a:u});
      if(u>=1){ c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(x0+(k+1)*L,y-h/2-12); c.lineTo(x0+(k+1)*L,y+h/2+12); c.stroke(); }
      if(yN!=null) ecrire(c,String(k+1),x0+(k+.5)*L,yN,taille*zoom(T,t,.5),CRAIE.jaune); }); }

  const L=150;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      bandeLgE(c,160,320,120,{h:40}); bandeLgE(c,320,480,120,{h:40}); bandeLgE(c,480,640,120,{h:40});
      [[tPoseA,'je pose la bandelette bout à bout',260],[tTrouA,'sans trou',360],[tCompteA,'je compte',460],[tGrandA,'le plus grand nombre : le plus long',560]].forEach(([t,s,y],k)=>{
        if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(70,y,12,0,7); c.fill(); ecrire(c,s,100,y,52*zoom(T,t,.4),k===3?CRAIE.jaune:CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* Inès bout à bout, Léo avec des trous */
      const enR=T>=r2, LL=80, Y1=170, Y2=400;  /* agrandi le 01/12 (consigne de la mère : dessins des questions plus grands) */
      const lueI=enR&&T>=tInesR?.6+.4*Math.sin((T-tInesR)*8):0, rouge=enR&&T>=tTrousR?.5+.5*Math.sin((T-tTrousR)*9):0;
      c.fillStyle='#868e96'; c.fillRect(120,Y1+34,400,16); c.fillRect(120,Y2+34,400,16);
      for(let k=0;k<5;k++) bandeLgE(c,120+k*LL,120+(k+1)*LL,Y1,{h:60,lueur:lueI>0?lueI:0});
      for(let k=0;k<4;k++){ const x=120+k*(LL+22); bandeLgE(c,x,x+LL,Y2,{h:60}); if(rouge>0&&k<3){ c.fillStyle=`rgba(255,107,107,${rouge})`; c.fillRect(x+LL+2,Y2-32,18,64); } }
      emojiLgE(c,'👧',58,Y1,150); emojiLgE(c,'👦',58,Y2,150);
      if(T>=tInes) ecrire(c,'Inès',320,Y1+88,64*zoom(T,tInes,.4),CRAIE.blanc); if(T>=tLeo) ecrire(c,'Léo',320,Y2+86,64*zoom(T,tLeo,.4),CRAIE.blanc);
      if(T>=mq2('A')) rondNombreE(c,'A',58,58,36,{z:zoom(T,mq2('A'),.5),coul:enR&&T>=tA2?CRAIE.ok:CRAIE.jaune});
      if(T>=mq2('B')) rondNombreE(c,'B',58,290,36,{z:zoom(T,mq2('B'),.5)});
      if(enR&&T>=tTrouR) ecrire(c,'sans trou',320,72,56*zoom(T,tTrouR,.4),CRAIE.ok);
      if(enR&&T>=tTrousR) ecrire(c,'des trous',320,560,56*zoom(T,tTrousR,.4),CRAIE.faux);
      if(!enR&&T>=tQui2) ecrire(c,'?',480,72,100*zoom(T,tQui2,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* le tapis (5 bandelettes) et la porte (3 bandelettes) */
      const enR=T>=r1, LL=86, lu=enR&&T>=tTapisR?entreE(T,tTapisR,tTapisR+.3):0;
      if(T>=tTapis-.2){ if(lu>0) lueurCP(c,20+2.5*LL,150,270,lu);
        c.fillStyle='#e8590c'; c.strokeStyle='#862e09'; c.lineWidth=4; c.beginPath(); c.roundRect(20,85,5*LL,130,12); c.fill(); c.stroke();
        c.strokeStyle='#ffd43b'; c.lineWidth=5; c.strokeRect(38,101,5*LL-36,98);
        reporterLgE(c,T,20,246,LL,[0,1,2,3,4].map(k=>tTapis+.1+k*.08),{h:46}); }
      if(T>=tCinqQ) ecrire(c,'5',20+5*LL+48,150,92*zoom(T,enR&&T>=tCinqR?tCinqR:tCinqQ,.5),CRAIE.jaune);
      if(T>=tPorte-.2){ c.fillStyle='#a0522d'; c.strokeStyle='#3b2410'; c.lineWidth=4; c.beginPath(); c.rect(70,318,150,3*LL); c.fill(); c.stroke();
        c.strokeRect(88,336,114,1.5*LL-26); c.strokeRect(88,318+1.5*LL+8,114,1.5*LL-26); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(202,318+1.5*LL,10,0,7); c.fill();
        for(let k=0;k<3;k++){ const t=tPorte+.1+k*.08; if(T>=t) bandeVLgE(c,268,318+k*LL,318+(k+1)*LL,{h:46}); } }
      if(T>=tTroisQ) ecrire(c,'3',350,318+1.5*LL,92*zoom(T,enR&&T>=tTroisR?tTroisR:tTroisQ,.5),CRAIE.jaune);
      if(enR&&T>=tLongR) ecrire(c,'le plus long',20+2.5*LL,42,52*zoom(T,tLongR,.4),CRAIE.ok);
      if(!enR&&T>=tQui1) ecrire(c,'?',470,440,110*zoom(T,tQui1,.5),CRAIE.jaune);
      tab.maj(); return; }

    if(T<re){ /* la classe : la table et le banc, loin l'un de l'autre */
      c.fillStyle='#fff1c9'; c.fillRect(0,0,1056,440); c.fillStyle='#d9a066'; c.fillRect(0,440,1056,280);
      tableLgE(c,40,40+4*85,330,{haut:170,ep:30,z:zoom(T,tTable0-.2,.4)}); tableLgE(c,480,480+6*85,420,{haut:80,ep:26,coul:'#c08550',z:zoom(T,tBanc0-.2,.4)});
      if(T>=tTable0) ecrire(c,'table',210,270,68*zoom(T,tTable0,.4),'#212529'); if(T>=tBanc0) ecrire(c,'banc',735,360,68*zoom(T,tBanc0,.4),'#212529');
      if(T>=tLequel0) ecrire(c,'?',528,180,110*zoom(T,tLequel0,.5),'#e8590c');
      tab.maj(); return; }
    if(T<ba){ /* la table : 4 bandelettes */
      if(T>=tBandelette) bandeLgE(c,453,453+L,90,{z:zoom(T,tBandelette,.4),h:54});
      if(T>=tBandelette&&T<tQuatreT) ecrire(c,'ma bandelette',528,165,56*zoom(T,tBandelette,.4),CRAIE.blanc);
      tableLgE(c,140,140+4*L,380,{haut:220,ep:30});
      reporterLgE(c,T,140,350,L,tCompteT,{yN:290,h:50});
      if(T>=tTrou) ecrire(c,'bout à bout, sans trou',528,665,60*zoom(T,tTrou,.4),CRAIE.blanc);
      if(T>=tQuatreT) ecrire(c,'4 bandelettes',528,165,64*zoom(T,tQuatreT,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T<co){ /* le banc : 6 bandelettes */
      tableLgE(c,78,78+6*L,470,{haut:120,ep:28,coul:'#c08550'});
      reporterLgE(c,T,78,440,L,tCompteB,{yN:380,h:50});
      if(T>=tSixB) ecrire(c,'6 bandelettes',528,640,64*zoom(T,tSixB,.4),CRAIE.ok);
      tab.maj(); return; }
    /* comparer : table 4, banc 6 */
    const LP=100, lu=T>=tBanc3?entreE(T,tBanc3,tBanc3+.3):0;
    tableLgE(c,100,100+4*LP,230,{haut:130}); reporterLgE(c,T,100,203,LP,[0,0,0,0],{h:40});
    ecrire(c,'table : 4',880,270,68,CRAIE.blanc);
    tableLgE(c,100,100+6*LP,500,{haut:80,ep:22,coul:'#c08550',lueur:lu}); reporterLgE(c,T,100,473,LP,[0,0,0,0,0,0],{h:40});
    ecrire(c,'banc : 6',880,520,68,lu>0?CRAIE.ok:CRAIE.blanc);
    if(T>=tSix3) ecrire(c,"6, c'est plus que 4",400,665,60*zoom(T,tSix3,.4),CRAIE.jaune);
    if(T>=tLong3) ecrire(c,'le plus long',880,600,54*zoom(T,tLong3,.4),CRAIE.ok);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Qui'); const phrase1=[qa('Qui est le plus long ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Qui mesure bien ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la porte',tqa('A'),tqa('porte',2)],['ils sont pareils',tqa('B'),tqa('pareils')],['le tapis',tqa('C'),tqa('tapis',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('Le tapis est le plus long',[mr1('Le'),tTapisR,mr1('est'),mr1('le',2),mr1('plus',2),tLongR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['Inès',tqb('A'),tqb('Inès')],['Léo',tqb('B'),tqb('Léo')],['les deux',tqb('C'),tqb('deux')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('bout à bout, sans trou',[mr2('bout'),mr2('à'),mr2('bout',2),mr2('sans'),tTrouR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-reporter')-.4,'Bout à bout,<br>sans trou');
  return { clips,FIN,titre:'La bandelette de papier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,ba,co,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<re) (T>=tCote-.6?g.oups():g.montre());
      else if(T<q1) (T>=tLong3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
