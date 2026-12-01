/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 12 : « La chasse au trésor » (micro cp_reperage_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-reperage-defi-paysage.json.
   Un quadrillage NU sur le sable : le pirate, le palmier, le coffre caché derrière le palmier.
   Indice 1 : derrière le palmier ; indice 2 : 2 cases vers la droite, puis 3 cases vers le haut.
   Questions : 4 coquillages rose, blanc, bleu, jaune, lequel est entre le blanc et le jaune ? → A (le bleu) ;
   le chat, 1 case vers la droite puis 2 vers le haut (chemin NON dessiné) → B. Ceinture blanche.
   ⛔ Aucun nombre sur le quadrillage. ⭐ Questions et réponses à gauche (x < 520).
   Dessins locaux du paquet « repérage » (fille 1) : quadrilRpE, caseRpE, emojiRpE, cheminRpE, flecheRpE, flecheCaseRpE, persoRpE, coquilleRpE.
   ============================================================ */
FILMS['reperage-defi']=function(outils){
  const DUR={'00-accroche':5.935,'01-indice1':3.84,'02-indice2':5.88,'03-trouve':4.395,'04-question':12.83,'04b-reponse':5.365,
    '05-question':12.415,'05b-reponse':6.38,'06-appris':10.59,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-indice1':1,'02-indice2':1,'03-trouve':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,i1,i2,tr,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tUne=m0('Une'), tTresor0=m0('trésor'), tReperer=m0('repérer');
  const mi1=(w,n=1)=>mot('01-indice1',w,n), tCoffre1=mi1('coffre'), tDerriere1=mi1('derrière'), tPalmier1=mi1('palmier');
  const mi2=(w,n=1)=>mot('02-indice2',w,n), tPirate=mi2('pirate'), tDeux=mi2('deux'), tTrois=mi2('trois');
  const mt=(w,n=1)=>mot('03-trouve',w,n), tArrive=mt('arrive'), tTresor=mt('trésor');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCoq=mq1('coquillage'), tBlancQ=mq1('blanc'), tJauneQ=mq1('jaune'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tBleuR=mr1('bleu'), tBlancR=mr1('blanc'), tJauneR=mr1('jaune');
  const mq2=(w,n=1)=>mot('05-question',w,n), tChat=mq2('chat'), tUneQ=mq2('une'), tDeuxQ=mq2('deux'), tA2=mq2('A'), tB2=mq2('B'), tC2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2r=mr2('B'), tUneR=mr2('Une'), tDeuxR=mr2('deux'), tB2b=mr2('B',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tPlaceA=mA('place'), tCheminA=mA('chemin'), tVerifA=mA('vérifie');
  const finTitre=tUne-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  /* LE QUADRILLAGE NU : G = {x, y, s, cols, rows} (coin haut-gauche, côté d'une case). Aucun nombre, aucune lettre sur les bords. */
  function quadrilRpE(c,G,{z=1,fond='#d3f9d8',trait='#2b8a3e'}={}){ if(z<=0) return; const {x,y,s,cols,rows}=G, k=Math.min(1.06,z), cx=x+cols*s/2, cy=y+rows*s/2;
    c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,cols*s,rows*s); c.fillStyle=fond; c.fillRect(x,y,cols*s,rows*s);
    c.strokeStyle=trait; c.lineWidth=4; c.beginPath();
    for(let i=0;i<=cols;i++){ c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); } for(let j=0;j<=rows;j++){ c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); } c.stroke();
    c.restore(); }
  const centreRp=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(j+.5)*G.s];
  /* une case teintée (i = colonne depuis la gauche, j = ligne depuis le haut) */
  function caseRpE(c,G,i,j,coul,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle=coul; c.fillRect(G.x+i*G.s+3,G.y+j*G.s+3,G.s-6,G.s-6); c.restore(); }
  /* un animal ou un objet (emoji), centré en (x, y) ; miroir = tourné vers la droite */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  /* une flèche de (x1, y1) à (x2, y2), tracée jusqu'à u */
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  /* un trajet case par case : depart [i, j], pas = [[instant, di, dj], …] ; renvoie la position (fractionnaire) et les cases déjà atteintes */
  function cheminRpE(T,depart,pas,d=.38){ let [i,j]=depart; const vues=[];
    for(const [t,di,dj] of pas){ if(T<t) break; const u=douxE(entreE(T,t,t+d)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,vues}; }
    return {i,j,vues}; }
  /* une petite flèche dans une case (le code du chemin) */
  function flecheCaseRpE(c,G,i,j,dir,u=1,coul='#e8590c'){ if(u<=0) return; const [x,y]=centreRp(G,i,j), d=G.s*.3, [dx,dy]={d:[1,0],g:[-1,0],h:[0,-1],b:[0,1]}[dir];
    flecheRpE(c,x-dx*d,y-dy*d,x+dx*d,y+dy*d,u,coul,8); }

  function persoRpE(c,x,yBas,s,{gecko=false,dos=false,peau='#f1c27d',habit='#4dabf7',cheveux='#3b2314',mains={},lueurG=0,lueurD=0,z=1}={}){ if(z<=0) return;
    const k=Math.min(1.06,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    const vert='#51cf66', corps=gecko?vert:habit, tete=gecko?vert:peau;
    const mg=mains.g||[-.55,-.62], md=mains.d||[.55,-.62];
    if(gecko&&dos){ c.strokeStyle='#40c057'; c.lineWidth=s*.16; c.lineCap='round'; c.beginPath(); c.moveTo(0,-s*.35); c.quadraticCurveTo(s*.6,-s*.05,s*.75,-s*.45); c.stroke(); }
    c.fillStyle=gecko?'#2f9e44':'#343a40'; c.fillRect(-s*.26,-s*.6,s*.18,s*.6); c.fillRect(s*.08,-s*.6,s*.18,s*.6);
    c.fillStyle=corps; c.beginPath(); c.ellipse(0,-s*.92,s*.36,s*.46,0,0,7); c.fill();
    if(gecko&&dos){ c.fillStyle='#1971c2'; c.beginPath(); c.ellipse(0,-s*.95,s*.27,s*.33,0,0,7); c.fill(); }
    [[mg,-1,lueurG],[md,1,lueurD]].forEach(([[hx,hy],cote,l])=>{ const ex=cote*s*.3, ey=-s*1.18;
      c.strokeStyle=corps; c.lineWidth=s*.16; c.lineCap='round'; c.beginPath(); c.moveTo(ex,ey); c.lineTo(hx*s,hy*s); c.stroke();
      if(l>0) lueurCP(c,hx*s,hy*s,s*.3,l);
      c.fillStyle=tete; c.beginPath(); c.arc(hx*s,hy*s,s*.11,0,7); c.fill(); });
    c.fillStyle=tete; c.beginPath(); c.arc(0,-s*1.62,s*.36,0,7); c.fill();
    if(gecko){ [-1,1].forEach(sx=>{ c.fillStyle=vert; c.beginPath(); c.arc(sx*s*.2,-s*1.92,s*.14,0,7); c.fill();
        if(!dos){ c.fillStyle='#fff'; c.beginPath(); c.arc(sx*s*.2,-s*1.92,s*.1,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(sx*s*.2,-s*1.9,s*.05,0,7); c.fill(); } }); }
    else { c.fillStyle=cheveux; c.beginPath(); if(dos) c.arc(0,-s*1.64,s*.37,0,7); else c.arc(0,-s*1.72,s*.37,Math.PI*1.02,Math.PI*1.98); c.fill(); }
    if(!dos){ c.fillStyle='#212529'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*s*.13,-s*1.62,s*.045,0,7); c.fill(); });
      c.strokeStyle='#212529'; c.lineWidth=s*.035; c.beginPath(); c.arc(0,-s*1.52,s*.13,.2*Math.PI,.8*Math.PI); c.stroke(); }
    c.restore(); }
  /* un pirate en jouet : le personnage, avec un foulard rouge et un bandeau sur l'œil */
  function pirateRpE(c,x,yBas,s,o={}){ persoRpE(c,x,yBas,s,{habit:'#343a40',cheveux:'#e03131',...o});
    c.save(); c.fillStyle='#212529'; c.beginPath(); c.arc(x+s*.13,yBas-s*1.62,s*.09,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=s*.03;
    c.beginPath(); c.moveTo(x-s*.33,yBas-s*1.78); c.lineTo(x+s*.33,yBas-s*1.55); c.stroke(); c.restore(); }
  /* un coquillage (éventail), centré en (x, y) */
  function coquilleRpE(c,x,y,r,coul,{lueur=0}={}){ if(lueur>0) lueurCP(c,x,y,r*1.5,lueur);
    c.save(); c.translate(x,y); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=3;
    c.beginPath(); c.moveTo(0,r*.75); c.arc(0,r*.75,r*1.4,-Math.PI*.82,-Math.PI*.18); c.closePath(); c.fill(); c.stroke();
    for(let k=1;k<5;k++){ const a=-Math.PI*.82+k*Math.PI*.64/5; c.beginPath(); c.moveTo(0,r*.75); c.lineTo(Math.cos(a)*r*1.4,r*.75+Math.sin(a)*r*1.4); c.stroke(); }
    c.fillStyle=coul; c.fillRect(-r*.25,r*.6,r*.5,r*.3); c.strokeRect(-r*.25,r*.6,r*.5,r*.3); c.restore(); }

  /* ---------- la scène ---------- */
  const G={x:220,y:150,s:100,cols:6,rows:5};      /* le pirate en [1, 4], le palmier en [3, 2], le coffre en [3, 1] */
  const pasP=[[tDeux,1,0],[tDeux+.45,1,0],[tTrois,0,-1],[tTrois+.45,0,-1],[tTrois+.9,0,-1]];
  const GQ={x:25,y:175,s:125,cols:4,rows:4};   /* 01/12 : quadrillage agrandi (4 × 4, cases de 125) */       /* question 2 : le chat en [1, 3] ; A [1, 1], B [2, 1], C [2, 2] */
  const CQ=[[1,1,'A',tA2],[2,1,'B',tB2],[2,2,'C',tC2]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tPlaceA,'les mots de la place',170],[tCheminA,'le chemin, case par case',330],[tVerifA,'je vérifie à la fin',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(120,y,12,0,7); c.fill(); ecrire(c,s,155,y,60*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* le chat : où arrive-t-il ? (chemin NON dessiné) */
      const enR=T>=r2;
      if(T>=tUneQ) ecrire(c,'1 case vers la droite,',12,50,41*zoom(T,tUneQ,.4),CRAIE.blanc,'left');
      if(T>=tDeuxQ) ecrire(c,'puis 2 cases vers le haut',12,108,41*zoom(T,tDeuxQ,.4),CRAIE.blanc,'left');
      quadrilRpE(c,GQ,{fond:'#fff3bf',trait:'#e67700'});
      const ch=enR?cheminRpE(T,[1,3],[[tUneR,1,0],[tDeuxR,0,-1],[tDeuxR+.45,0,-1]]):{i:1,j:3,vues:[]};
      ch.vues.forEach(([i,j])=>caseRpE(c,GQ,i,j,'#ffd43b',.6));
      CQ.forEach(([i,j,l,t],k)=>{ if(T<t) return; const bon=enR&&T>=tB2b&&k===1, pale=enR&&T>=tB2b&&k!==1;
        if(bon) caseRpE(c,GQ,i,j,'#8ce99a',1);
        const [x,y]=centreRp(GQ,i,j); rondNombreE(c,l,x,y,42,{z:zoom(T,t,.5)*(pale?.8:1),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      const [xt,yt]=centreRp(GQ,ch.i,ch.j), assis=enR&&T>=tB2b; emojiRpE(c,'🐈',xt,yt+(assis?34:0),assis?118:165,{z:zoom(T,tChat-.15,.4)});
      tab.maj(); return; }
    if(T>=q1){ /* les coquillages : rose, blanc, bleu, jaune */
      const enR=T>=r1, K=[[70,'#f783ac','B',tBQ],[202,'#f8f9fa','C',tCQ],[334,'#4dabf7','A',tAQ],[466,'#ffd43b','',0]];
      c.fillStyle='#ffe8a1'; c.fillRect(8,470,530,100);
      K.forEach(([x,co,l,t],k)=>{ const bon=enR&&k===2&&T>=tBleuR;
        coquilleRpE(c,x,400,54,co,{lueur:bon?entreE(T,tBleuR,tBleuR+.4):0});
        if(!enR&&l&&T>=t) rondNombreE(c,l,x,615,40,{z:zoom(T,t,.5)}); });
      if(enR){ rondNombreE(c,'A',334,615,40,{coul:CRAIE.ok});
        if(T>=tBlancR) flecheRpE(c,300,290,235,290,entreE(T,tBlancR,tBlancR+.3),CRAIE.jaune,8);
        if(T>=tJauneR) flecheRpE(c,370,290,435,290,entreE(T,tJauneR,tJauneR+.3),CRAIE.jaune,8); }
      else { if(T>=tBlancQ){ ecrire(c,'entre le blanc',270,140,58*zoom(T,tBlancQ,.4),CRAIE.blanc); ecrire(c,'et le jaune',270,210,58*zoom(T,tBlancQ,.4),CRAIE.blanc); } }
      tab.maj(); return; }

    /* l'histoire : la chasse au trésor */
    c.fillStyle='#ffe8a1'; c.fillRect(185,132,686,540);   /* 01/12 : le sable commence sous les phrases (« puis 3 cases… » était blanc sur sable) */
    quadrilRpE(c,G,{z:zoom(T,tUne,.4),fond:'#fff3bf',trait:'#e67700'});
    const [xc,yc]=centreRp(G,3,1), [xp,yp]=centreRp(G,3,2);
    const ouvre=T>=tr&&T>=tTresor?entreE(T,tTresor,tTresor+.5):0;
    emojiRpE(c,'🧰',xc+24,yc+8,120,{z:zoom(T,tUne+.3,.4)*(1-ouvre)});
    if(ouvre>0){ emojiRpE(c,'💰',xc,yc,140,{z:ouvre}); for(let k=0;k<7;k++){ const a=k*.9+T*2; etincelle(c,xc+Math.cos(a)*80*ouvre,yc+Math.sin(a)*70*ouvre,12,'#ffd43b'); } }
    const lp=T>=i1&&T<i2&&T>=tPalmier1?entreE(T,tPalmier1,tPalmier1+.4):0; if(lp>0) lueurCP(c,xp,yp-30,95,lp);
    emojiRpE(c,'🌴',xp,yp-30,200,{z:zoom(T,tUne+.2,.4)});
    const ch=T>=i2?cheminRpE(T,[1,4],pasP):{i:1,j:4,vues:[]};
    ch.vues.forEach(([i,j])=>{ if(!(i===3&&j<=2)) caseRpE(c,G,i,j,'#ffd43b',.6); });
    const [xx,yy]=centreRp(G,ch.i,ch.j); pirateRpE(c,xx-(ch.i===3&&ch.j===1?32:0),yy+G.s*.45,G.s*.66,{z:zoom(T,tUne+.4,.4)});
    if(T>=i1&&T<i2&&T>=tCoffre1) ecrire(c,'Le coffre est derrière le palmier.',528,75,54*zoom(T,tCoffre1,.4),CRAIE.blanc);
    if(T>=i2&&T<tr){ if(T>=tDeux) ecrire(c,'2 cases vers la droite,',528,40,48*zoom(T,tDeux,.4),CRAIE.blanc);
      if(T>=tTrois) ecrire(c,'puis 3 cases vers le haut',528,98,48*zoom(T,tTrois,.4),CRAIE.blanc); }
    if(T>=tr&&T>=mt('derrière')&&T<tTresor) ecrire(c,'derrière le palmier',528,75,60*zoom(T,mt('derrière'),.4),CRAIE.jaune);
    if(T>=tTresor) ecrire(c,'Le trésor !',528,75,68*zoom(T,tTresor,.4),CRAIE.ok);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel coquillage est entre le blanc et le jaune ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Où'); const phrase2=[qb('Où arrive-t-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le bleu',tqa('A'),tqa('bleu')],['le rose',tqa('B'),tqa('rose')],['le blanc',tqa('C'),tqa('blanc',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('le bleu',[mr1('Le'),tBleuR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tqb('A'),tqb('A')],['',tqb('B'),tqb('B')],['',tqb('C'),tqb('C')]],
      tete:[[r2+.1,'Réponse '],[tB2r,'B !']],reponse:[phraseE('Il arrive en B',[mr2('Il'),mr2('arrive'),mr2('en'),tB2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tTresor+.6,'La chasse<br>au trésor');
  return { clips,FIN,titre:'La chasse au trésor',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,i1,i2,tr,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tTresor&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
