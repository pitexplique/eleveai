/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 06 : « Les défis du ruban » (micro cp_longueur_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-longueur-defi-paysage.json.
   Défi 1 : ruban rouge 8 cm, bleu 5 cm, le rouge dépasse de 3 (8 − 5 = 3). Défi 2 : tracer un trait de 6 cm depuis le 0.
   Questions : ficelle 9 cm, fil 4 cm → A (5 cm de plus) ; un bâton de 1 m et un de 100 cm → B (pareils). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche ; la carte, rétrécie, est tout à droite.
   Dessins locaux du paquet « longueurs » (fille 1) : regleLgE, rubanLgE, repereLgE, crayonLgE, batonLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['longueur-defi']=function(outils){
  const DUR={'00-accroche':6.555,'01-defi1':7.595,'02-ecart':8.13,'03-construire':7.41,'04-question':20.38,'04b-reponse':7.555,
    '05-question':17.765,'05b-reponse':6.94,'06-appris':8.67,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi1':1,'02-ecart':1,'03-construire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,d1,ec,cs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte{left:1440px!important;} #carte .tete{font-size:46px!important;padding:4px 16px!important;} #carte .choix{font-size:42px!important;} #carte .q{font-size:48px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAujourd=m0("Aujourd'hui"), tTrois0=m0('trois'), tRegle0=m0('règle');
  const m1=(w,n=1)=>mot('01-defi1',w,n), tDefi1=m1('Défi'), tRouge1=m1('rouge'), tHuit1=m1('huit'), tBleu1=m1('bleu'), tCinq1=m1('cinq');
  const me=(w,n=1)=>mot('02-ecart',w,n), tDepasse=me('dépasse'), tTroisE=me('trois'), tHuitE=me('Huit'), tMoinsE=me('moins'), tCinqE=me('cinq'), tTroisE2=me('trois',2), tPlusE=me('plus');
  const mcs=(w,n=1)=>mot('03-construire',w,n), tDefi2=mcs('Défi'), tSix1=mcs('six'), tPars=mcs('pars'), tZeroC=mcs('zéro'), tSix2=mcs('six',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tFicelle=mq1('ficelle'), tNeufQ=mq1('neuf'), tFil=mq1('fil'), tQuatreQ=mq1('quatre'), tCombien1=mq1('combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tNeufR=mr1('Neuf'), tMoinsR=mr1('moins'), tQuatreR=mr1('quatre'), tCinqR=mr1('cinq'), tCinqR2=mr1('cinq',2), tPlusR=mr1('plus');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBaton1=mq2('bâton'), tMetreQ=mq2('mètre'), tBaton2=mq2('bâton',2), tCentQ=mq2('cent'), tLequel=mq2('Lequel');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tEgale=mr2('égale'), tPareils=mr2('pareils');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLisA=mA('lis'), tDepasseA=mA('dépasse'), tEcartA=mA("l'écart"), tEgaleA=mA('égale');
  const finTitre=tAujourd-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* LA RÈGLE : x0 = le trait du 0, yH = le bord du haut (celui qui mesure), pas = 1 cm en pixels, n cm.
     Une marge avant le 0 : le 0 n'est pas le bord. lueurs = {k: 0→1} fait briller le nombre k ; nombres(k) = son zoom. */
  function regleLgE(c,x0,yH,pas,{n=10,z=1,lueurs={},nombres=null,bord=0}={}){ if(z<=0) return;
    const h=pas*1.45, m=pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+2*m,h,12); c.fill();
    c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+2*m,h,12); c.fill(); c.stroke();
    if(bord>0){ c.strokeStyle=`rgba(224,49,49,${Math.min(1,bord)})`; c.lineWidth=9; c.beginPath(); c.moveTo(x0-m,yH-6); c.lineTo(x0-m,yH+h+6); c.stroke(); }
    c.strokeStyle='#343a40'; c.lineCap='butt';
    for(let i=0;i<=n*10;i++){ const x=x0+i*pas/10, L=i%10===0?pas*.5:(i%5===0?pas*.33:pas*.2);
      c.lineWidth=i%10===0?4:(i%5===0?3:2); c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
    for(let i=0;i<=n;i++){ const vis=nombres?nombres(i):1; if(vis<=0) continue; const x=x0+i*pas, y=yH+pas*.98, l=Math.min(1,lueurs[i]||0);
      if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,pas*.42,0,7); c.fill(); }
      c.save(); c.translate(x,y); const s=Math.min(1.2,vis)*(1+.22*l); c.scale(s,s);
      c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.5)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
    c.restore(); }
  /* un trait pointillé du bout de l'objet jusqu'au trait de la règle */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  /* le ruban, de xa à xb */
  function rubanLgE(c,xa,xb,yBas,{z=1,h=30,coul='#e64980',bord='#862e9c'}={}){ if(z<=0) return; const k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.rect(xa,y-h/2,xb-xa,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.beginPath(); c.moveTo(xa+4,y); c.lineTo(xb-4,y); c.stroke();
    c.restore(); }
  /* le crayon : la gomme à gauche (xa), la mine à droite (xb), couché sur yBas */
  function crayonLgE(c,xa,xb,yBas,{z=1,h=40,coul='#fcc419',a=1}={}){ if(z<=0||a<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#212529'; c.lineJoin='round';
    const g=Math.min(h*.9,L*.12), b=g*.5, p=Math.min(h*1.3,L*.18);
    c.fillStyle='#faa2c1'; c.beginPath(); c.roundRect(xa,y-h/2,g+6,h,[h*.3,0,0,h*.3]); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(xa+g,y-h/2,b,h); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.rect(xa+g+b,y-h/2,L-g-b-p,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(xa+g+b,y); c.lineTo(xb-p,y); c.stroke(); c.strokeStyle='#212529';
    c.fillStyle='#f4d6a0'; c.beginPath(); c.moveTo(xb-p,y-h/2); c.lineTo(xb,y); c.lineTo(xb-p,y+h/2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(xb-p*.35,y-h*.175); c.lineTo(xb,y); c.lineTo(xb-p*.35,y+h*.175); c.closePath(); c.fill();
    c.restore(); }
  /* une baguette en bois : de xa à xb, centrée sur y */
  function batonLgE(c,xa,xb,y,{h=30,coul='#c08550'}={}){ c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,6); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,61,30,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(xa+10,y-3); c.lineTo(xb-10,y-5); c.moveTo(xa+20,y+6); c.lineTo(xb-30,y+5); c.stroke(); }
  /* le bout qui dépasse : un halo doré de x0 à x1 */
  function depasseLgE(c,x0,x1,y,h,u){ if(u<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,u)})`; c.beginPath(); c.roundRect(x0,y-h/2-8,x1-x0+8,h+16,10); c.fill(); }
  /* un saut entre deux traits, numéroté (compter les cases) */
  function sautLgE(c,xa,xb,y,u,txt,taille=46){ if(u<=0) return; const cx=(xa+xb)/2, rx=(xb-xa)/2;
    c.save(); c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.beginPath(); c.ellipse(cx,y,rx-3,rx*.7,0,Math.PI,Math.PI+Math.PI*Math.min(1,u)); c.stroke(); c.restore();
    if(u>=.6) ecrire(c,txt,cx,y-rx*.7-taille*.55,taille*zoom(u,.6,.5),CRAIE.jaune); }

  const X0=95, PAS=86, YH=380, X=i=>X0+i*PAS;
  const QX0=40, QPAS=66, QYH=380, QN=9, QX=i=>QX0+i*QPAS;   /* 01/12 : règle de 9 cm (au lieu de 10), 1 cm = 66, elle va jusqu'à la carte */
  function bureau(c){ c.fillStyle='#6b4423'; c.fillRect(0,590,1056,130); c.fillStyle='#8a5a2b'; c.fillRect(0,590,1056,14); }
  /* « a − b = c », chaque morceau à son mot */
  function moinsE(c,T,a,b,res,ts,x,y,taille,coul=CRAIE.jaune){ const s=[String(a),' − ',String(b),' = ',String(res)]; c.font=`800 ${taille}px "Segoe UI"`;
    const w=s.map(p=>c.measureText(p).width), tot=w.reduce((p,q)=>p+q,0); let xx=x-tot/2;
    s.forEach((p,k)=>{ const t=[ts[0],ts[1],ts[2],ts[3],ts[3]][k]; if(T>=t) ecrire(c,p,xx+w[k]/2,y,taille,coul); xx+=w[k]; }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      regleLgE(c,170,120,58); rubanLgE(c,170,170+7*58,118,{h:30,coul:'#f03e3e',bord:'#a61e4d'}); rubanLgE(c,170,170+4*58,88,{h:30,coul:'#339af0',bord:'#1864ab'});
      [[tLisA,'je lis la règle à partir du 0',330],[tDepasseA,"ce qui dépasse, c'est l'écart",440],[tEgaleA,'1 m = 100 cm',550]].forEach(([t,s,y],k)=>{
        if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(100,y,12,0,7); c.fill(); ecrire(c,s,135,y,56*zoom(T,t,.4),k===2?CRAIE.ok:CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* un bâton d'un mètre, un bâton de cent centimètres */
      const enR=T>=r2, xb2=enR?110+(30-110)*douxE(entreE(T,r2+.2,r2+1.2)):110;   /* 01/12 : bâtons de 560, épais de 60 */
      if(T>=tBaton1-.2){ batonLgE(c,30,590,270,{h:60}); }
      if(T>=tMetreQ) ecrire(c,'1 m',310,190,76*zoom(T,tMetreQ,.5),CRAIE.jaune);
      if(T>=tBaton2-.2){ batonLgE(c,xb2,xb2+560,450,{h:60,coul:'#e9a23b'}); }
      if(T>=tCentQ) ecrire(c,'100 cm',xb2+280,370,76*zoom(T,tCentQ,.5),CRAIE.jaune);
      if(enR&&T>=r2+1.2){ repereLgE(c,30,210,520,1,CRAIE.blanc); repereLgE(c,590,210,520,entreE(T,r2+1.2,r2+1.6),CRAIE.ok); }
      if(enR&&T>=tEgale) ecrire(c,'1 m = 100 cm',310,620,72*zoom(T,tEgale,.4),CRAIE.ok);
      if(enR&&T>=tPareils) ecrire(c,'pareils',310,100,72*zoom(T,tPareils,.4),CRAIE.ok);
      if(!enR&&T>=tLequel) ecrire(c,'?',555,105,110*zoom(T,tLequel,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* ficelle 9 cm, fil 4 cm */
      bureau(c); const enR=T>=r1, l={};
      if(!enR){ if(T>=tNeufQ) l[9]=entreE(T,tNeufQ,tNeufQ+.3); if(T>=tQuatreQ) l[4]=entreE(T,tQuatreQ,tQuatreQ+.3); }
      regleLgE(c,QX0,QYH,QPAS,{n:QN,lueurs:l});
      if(T>=tFicelle-.2){ c.strokeStyle='#a0522d'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(QX(0)+8,QYH-62); c.lineTo(QX(9)-8,QYH-62); c.stroke(); }
      if(T>=tFil-.2){ c.strokeStyle='#4dabf7'; c.lineWidth=14; c.beginPath(); c.moveTo(QX(0)+7,QYH-20); c.lineTo(QX(4)-7,QYH-20); c.stroke(); }
      if(T>=tNeufQ) ecrire(c,'9 cm',QX(9)-30,QYH-120,56*zoom(T,tNeufQ,.5),'#ffc078');
      if(T>=tQuatreQ) ecrire(c,'4 cm',QX(4)+80,QYH-20,52*zoom(T,tQuatreQ,.5),'#74c0fc');
      if(enR&&T>=tNeufR){ depasseLgE(c,QX(4),QX(9),QYH-62,20,entreE(T,tNeufR,tNeufR+.3)); repereLgE(c,QX(4),QYH-90,QYH+10,entreE(T,tNeufR,tNeufR+.4),CRAIE.ok); }
      if(enR) moinsE(c,T,9,4,5,[tNeufR,tMoinsR,tQuatreR,tCinqR],270,190,66);
      if(enR&&T>=tCinqR2) ecrire(c,'5 cm de plus',270,650,52*zoom(T,tCinqR2,.4),CRAIE.ok);
      if(!enR&&T>=tCombien1) ecrire(c,'?',270,190,100*zoom(T,tCombien1,.5),CRAIE.jaune);
      tab.maj(); return; }

    bureau(c);
    if(T<d1){ /* l'atelier : des rubans, une règle, des ciseaux */
      if(T>=tTrois0) ecrire(c,'3 défis !',528,140,110*zoom(T,tTrois0,.4),CRAIE.jaune);
      rubanLgE(c,120,520,330,{h:40,coul:'#f03e3e',bord:'#a61e4d',z:zoom(T,tAujourd,.4)}); rubanLgE(c,160,420,420,{h:40,coul:'#339af0',bord:'#1864ab',z:zoom(T,tAujourd+.2,.4)});
      c.font='150px "Segoe UI Emoji"'; c.textAlign='center'; c.textBaseline='middle'; if(T>=tAujourd+.4) c.fillText('✂️',800,350);
      if(T>=tRegle0-.2) regleLgE(c,180,480,52,{z:zoom(T,tRegle0-.2,.4)});
      tab.maj(); return; }
    if(T<cs){ /* défi 1 : rouge 8 cm, bleu 5 cm ; l'écart */
      if(T>=tDefi1) ecrire(c,'Défi 1',528,70,64*zoom(T,tDefi1,.4),CRAIE.blanc);
      const l={}; if(T>=tHuit1&&T<ec) l[8]=entreE(T,tHuit1,tHuit1+.3); if(T>=tCinq1&&T<ec) l[5]=entreE(T,tCinq1,tCinq1+.3);
      regleLgE(c,X0,YH,PAS,{lueurs:l});
      if(T>=tRouge1-.2) rubanLgE(c,X(0),X(8),YH-46,{h:40,coul:'#f03e3e',bord:'#a61e4d',z:zoom(T,tRouge1-.2,.4)});
      if(T>=tBleu1-.2) rubanLgE(c,X(0),X(5),YH-2,{h:40,coul:'#339af0',bord:'#1864ab',z:zoom(T,tBleu1-.2,.4)});
      if(T>=tHuit1) ecrire(c,'8 cm',X(8)+95,YH-66,50*zoom(T,tHuit1,.5),'#ffa8a8');
      if(T>=tCinq1) ecrire(c,'5 cm',X(5)+90,YH-22,50*zoom(T,tCinq1,.5),'#74c0fc');
      if(T>=ec&&T>=tDepasse){ depasseLgE(c,X(5),X(8),YH-66,40,entreE(T,tDepasse,tDepasse+.3)); repereLgE(c,X(5),YH-110,YH+10,entreE(T,tDepasse,tDepasse+.4),CRAIE.jaune);
        [0,1,2].forEach(k=>sautLgE(c,X(5+k),X(6+k),YH-100,entreE(T,tTroisE-.3+k*.15,tTroisE+k*.15),String(k+1),40)); }
      if(T>=ec) moinsE(c,T,8,5,3,[tHuitE,tMoinsE,tCinqE,tTroisE2],528,150,84);
      if(T>=ec&&T>=tPlusE) ecrire(c,'3 cm de plus',528,655,60*zoom(T,tPlusE,.4),CRAIE.ok);
      tab.maj(); return; }
    /* défi 2 : tracer un trait de 6 cm */
    if(T>=tDefi2) ecrire(c,'Défi 2',528,70,64*zoom(T,tDefi2,.4),CRAIE.blanc);
    if(T>=tSix1) ecrire(c,'6 cm',528,160,90*zoom(T,tSix1,.5),CRAIE.ok);
    const l={}; if(T>=tZeroC) l[0]=entreE(T,tZeroC,tZeroC+.3); if(T>=tSix2) l[6]=entreE(T,tSix2,tSix2+.3);
    regleLgE(c,X0,YH,PAS,{lueurs:l});
    const u=T>=tPars?douxE(entreE(T,tPars+.2,tSix2)):0, xe=X(0)+(X(6)-X(0))*u;
    if(u>0){ c.strokeStyle='#212529'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(X(0),YH-10); c.lineTo(xe,YH-10); c.stroke(); }
    c.save(); c.translate(xe,YH-12); c.rotate(-.7); crayonLgE(c,-300,0,20,{h:38,coul:'#7950f2'}); c.restore();
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('La'); qa.saute(9); const phrase1=[qa('La ficelle a combien de plus ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Lequel'); const phrase2=[qb('Lequel est le plus long ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5 cm',tqa('A'),tqa('centimètres',3)],['4 cm',tqa('B'),tqa('centimètres',4)],['13 cm',tqa('C'),tqa('centimètres',5)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('5 cm de plus',[tCinqR2,mr1('centimètres'),mr1('de'),tPlusR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[["celui d'un mètre",tqb('A'),tqb('mètre',2)],['ils sont pareils',tqb('B'),tqb('pareils')],['celui de cent centimètres',tqb('C'),tqb('centimètres',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('1 m = 100 cm',[mr2('Un'),mr2('mètre'),tEgale,mr2('cent'),mr2('centimètres')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-ecart')-.4,'Les défis<br>du ruban');
  return { clips,FIN,titre:'Les défis du ruban',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,d1,ec,cs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tPlusE&&T<cs)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
