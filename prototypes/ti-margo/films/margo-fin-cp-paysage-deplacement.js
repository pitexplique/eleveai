/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 10 : « Le chemin de la tortue » (micro cp_reperage_deplacement), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-deplacement-paysage.json.
   Quadrillage NU : la tortue va à sa salade, 3 cases vers la droite puis 2 cases vers le haut ; « → → → ↑ ↑ ».
   Questions : 2 vers la droite puis 1 vers le haut, où arrive-t-elle ? → C (chemin NON dessiné) ;
   le chemin du poussin (dessiné, 4 vers le haut) → B. Ceinture blanche.
   ⛔ Aucun nombre sur le quadrillage : le compteur est hors des cases. ⭐ Questions et réponses à gauche (x < 520).
   Dessins locaux du paquet « repérage » (fille 1) : quadrilRpE, caseRpE, emojiRpE, cheminRpE, flecheRpE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['deplacement']=function(outils){
  const DUR={'00-accroche':7.425,'01-droite':4.63,'02-haut':5.47,'03-dire':4.82,'04-question':13,'04b-reponse':6.525,
    '05-question':14.235,'05b-reponse':5.68,'06-appris':9.785,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-droite':1,'02-haut':1,'03-dire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dr,ha,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:44px!important;} #carte .q{font-size:50px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa=m0('Ma'), tTortue=m0('tortue'), tSalade=m0('salade'), tCase=m0('case');
  const md=(w,n=1)=>mot('01-droite',w,n), tTroisD=md('trois'), tDroiteD=md('droite'), tCompteD=[md('une'),md('deux'),md('trois',2)];
  const mh=(w,n=1)=>mot('02-haut',w,n), tDeuxH=mh('deux'), tHautH=mh('haut'), tCompteH=[mh('une'),mh('deux',2)], tArrive=mh('arrive');
  const mdi=(w,n=1)=>mot('03-dire',w,n), tChemin3=mdi('chemin'), tTrois3=mdi('trois'), tDeux3=mdi('deux');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDeuxQ=mq1('deux'), tUneQ=mq1("d'une"), tOuQ=mq1('Où'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tDeuxR=mr1('Deux'), tUnR=mr1('un'), tC1b=mr1('C',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tPoussin=mq2('poussin');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tCompte2=[mr2('Un'),mr2('deux'),mr2('trois'),mr2('quatre')], tQuatre2=mr2('quatre',2), tHaut2=mr2('haut');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCompteA=mA('compte'), tDirA=mA('direction'), tDrA=mA('droite'), tGaA=mA('gauche'), tHaA=mA('haut'), tBaA=mA('bas'), tEtapeA=mA('étape');
  const finTitre=tMa-.08;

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

  /* ---------- la scène ---------- */
  const G={x:164,y:100,s:104,cols:7,rows:5};           /* l'histoire : la tortue en [1, 4], la salade en [4, 2] */
  const pasT=[...tCompteD.map(t=>[t-.05,1,0]),...tCompteH.map(t=>[t-.05,0,-1])];
  const GQ={x:25,y:175,s:125,cols:4,rows:4};   /* 01/12 : agrandi (consigne de la mère) */            /* question 1 : la tortue en [0, 3] ; A [2, 3], B [1, 1], C [2, 2] */
  const CQ=[[2,3,'A',tAQ],[1,1,'B',tBQ],[2,2,'C',tCQ]];
  const GP={x:80,y:30,s:104,cols:3,rows:6};   /* 01/12 : agrandi */            /* question 2 : le poussin en [1, 5], le nid en [1, 1] */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tCompteA,'je compte les cases',190],[tDirA,'je dis la direction',330],[tEtapeA,'étape par étape',590]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(170,y,12,0,7); c.fill(); ecrire(c,s,205,y,60*zoom(T,t,.4),CRAIE.blanc,'left'); });
      [[tDrA,1,0],[tGaA,-1,0],[tHaA,0,-1],[tBaA,0,1]].forEach(([t,dx,dy],k)=>{ const x=300+k*150; if(T>=t) flecheRpE(c,x-dx*45,455-dy*45,x+dx*45,455+dy*45,entreE(T,t,t+.25),CRAIE.jaune,12); });
      tab.maj(); return; }
    if(T>=q2){ /* le poussin : le chemin est dessiné, 4 cases vers le haut */
      quadrilRpE(c,GP); const enR=T>=r2;
      const n=enR?tCompte2.filter(t=>T>=t).length:0;
      for(let k=0;k<n;k++) caseRpE(c,GP,1,4-k,'#ffd43b',.85);
      const [xa,ya]=centreRp(GP,1,5), [xb,yb]=centreRp(GP,1,1);
      flecheRpE(c,xa+30,ya-20,xb+30,yb+30,entreE(T,tPoussin,tPoussin+.8),'#e8590c',9);
      emojiRpE(c,'🪺',xb,yb,130,{z:zoom(T,tPoussin-.3,.4)}); emojiRpE(c,'🐥',xa,ya,130,{z:zoom(T,tPoussin-.3,.4)});
      if(n>0&&T<tHaut2+.6){ const [,yn]=centreRp(GP,1,5-n); rondNombreE(c,String(n),GP.x+GP.s*3+62,yn,42,{z:zoom(T,tCompte2[n-1],.5)}); }
      if(!enR&&T>=mq2('Quel')) ecrire(c,'?',445,110,110*zoom(T,mq2('Quel'),.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* la tortue : où arrive-t-elle ? (chemin NON dessiné) */
      const enR=T>=r1;
      if(T>=tDeuxQ) ecrire(c,'2 cases vers la droite,',15,50,44*zoom(T,tDeuxQ,.4),CRAIE.blanc,'left');
      if(T>=tUneQ) ecrire(c,'puis 1 case vers le haut',15,110,44*zoom(T,tUneQ,.4),CRAIE.blanc,'left');
      quadrilRpE(c,GQ);
      const ch=enR?cheminRpE(T,[0,3],[[tDeuxR,1,0],[tDeuxR+.45,1,0],[tUnR,0,-1]]):{i:0,j:3,vues:[]};
      ch.vues.forEach(([i,j])=>caseRpE(c,GQ,i,j,'#ffd43b',.6));
      CQ.forEach(([i,j,l,t],k)=>{ if(T<t) return; const bon=enR&&T>=tC1b&&k===2, pale=enR&&T>=tC1b&&k!==2;
        if(bon) caseRpE(c,GQ,i,j,'#8ce99a',1);
        const [x,y]=centreRp(GQ,i,j); rondNombreE(c,l,x,y,42,{z:zoom(T,t,.5)*(pale?.8:1),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      const [xt,yt]=centreRp(GQ,ch.i,ch.j); emojiRpE(c,'🐢',xt,yt+(enR&&T>=tC1b?32:0),enR&&T>=tC1b?105:132,{miroir:true});
      tab.maj(); return; }

    /* l'histoire */
    quadrilRpE(c,G,{z:zoom(T,tMa,.4)});
    const ch=T>=dr?cheminRpE(T,[1,4],pasT):{i:1,j:4,vues:[]};
    ch.vues.forEach(([i,j],k)=>caseRpE(c,G,i,j,k<3?'#ffd43b':'#ffc078',.7));
    const arrivee=T>=tArrive&&T<ap?entreE(T,tArrive,tArrive+.4):0;
    const [xs,ys]=centreRp(G,4,2); if(arrivee>0) lueurCP(c,xs,ys,70,arrivee);
    if(T>=di){ /* le code du chemin, case par case */
      [0,1,2].forEach(k=>flecheCaseRpE(c,G,1+k,4,'d',entreE(T,tTrois3+k*.18,tTrois3+k*.18+.3)));
      [0,1].forEach(k=>flecheCaseRpE(c,G,4,4-k,'h',entreE(T,tDeux3+k*.18,tDeux3+k*.18+.3)));
      [0,1,2].forEach(k=>{ const t=tTrois3+k*.18; if(T>=t) flecheRpE(c,270+k*95,672,330+k*95,672,entreE(T,t,t+.25),'#ff922b',10); });
      [0,1].forEach(k=>{ const t=tDeux3+k*.18; if(T>=t) flecheRpE(c,600+k*95,702,600+k*95,642,entreE(T,t,t+.25),'#ff922b',10); }); }
    emojiRpE(c,'🥬',xs,ys,(ch.i===4&&ch.j===2)?105:150,{z:zoom(T,tSalade-.15,.4)});
    const [xt,yt]=centreRp(G,ch.i,ch.j), surS=ch.i===4&&ch.j===2;
    emojiRpE(c,'🐢',xt-(surS?22:0),yt+(surS?18:0),surS?115:150,{z:zoom(T,tTortue-.15,.4),miroir:true});
    /* le compteur, AU-DESSUS du quadrillage (vers la droite) ou à sa DROITE (vers le haut) */
    if(T>=dr&&T<ha){ const n=tCompteD.filter(t=>T>=t).length; if(n>0){ const [xn]=centreRp(G,1+n,0); rondNombreE(c,String(n),xn,G.y-48,36,{z:zoom(T,tCompteD[n-1],.5)}); }
      if(T>=tTroisD) ecrire(c,'3 cases vers la droite',500,672,52*zoom(T,tTroisD,.4),CRAIE.blanc), flecheRpE(c,790,672,860,672,1,'#ff922b',10); }
    if(T>=ha&&T<di){ const n=tCompteH.filter(t=>T>=t).length; if(n>0){ const [,yn]=centreRp(G,0,4-n); rondNombreE(c,String(n),G.x+G.s*G.cols+50,yn,36,{z:zoom(T,tCompteH[n-1],.5)}); }
      if(T>=tDeuxH) ecrire(c,'2 cases vers le haut',500,672,52*zoom(T,tDeuxH,.4),CRAIE.blanc), flecheRpE(c,780,700,780,640,1,'#ff922b',10); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Où'); const phrase1=[qa('Où arrive-t-elle ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quel'); const phrase2=[qb('Quel est le chemin du poussin ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['',tqa('A'),tqa('A')],['',tqa('B'),tqa('B')],['',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('Elle arrive en C',[mr1('Elle'),mr1('arrive'),mr1('en'),tC1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3 cases vers le haut',tqb('A'),tqb('haut')],['4 cases vers le haut',tqb('B'),tqb('haut',2)],['4 cases vers la droite',tqb('C'),tqb('droite')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('4 cases vers le haut',[tQuatre2,mr2('cases'),mr2('vers'),mr2('le'),tHaut2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-dire')-.4,'Le chemin<br>case par case');
  return { clips,FIN,titre:'Le chemin de la tortue',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dr,ha,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tArrive&&T<di)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
