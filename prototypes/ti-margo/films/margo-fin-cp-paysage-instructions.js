/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 25 : « Les cartes du robot » (micro cp_algo_instruction), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-instructions-paysage.json.
   Le robot sur un tapis quadrillé, tourné vers le haut ; trois cartes lues dans l'ordre : avance de 2 cases, tourne à droite, avance d'1 case.
   Questions : « avance de 3 cases » → C (chemin NON dessiné) ; la pomme 2 cases à droite : suite A (tourne puis avance) → A.
   ⛔ Aucun nombre sur le quadrillage. ⭐ Questions et réponses à gauche (x < 520). Ceinture blanche.
   Dessins locaux : quadrilRpE, caseRpE, emojiRpE, flecheRpE… (repérage) ; robotAlE, robotEtatAlE, carteAlE (algorithmique).
   ============================================================ */
FILMS['instructions']=function(outils){
  const DUR={'00-accroche':8.47,'01-carte1':4.74,'02-carte2':7.63,'03-carte3':4.95,'04-question':13.215,'04b-reponse':6.465,
    '05-question':18.295,'05b-reponse':11.99,'06-appris':9.86,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-carte1':1,'02-carte2':1,'03-carte3':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,k1,k2,k3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte{left:1440px!important;} #carte .tete{font-size:46px!important;padding:4px 16px!important;} #carte .choix{font-size:40px!important;} #carte .q{font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVoici=m0('Voici'), tRobot=m0('robot'), tCartes=m0('cartes'), tOrdre=m0("l'ordre");
  const mk1=(w,n=1)=>mot('01-carte1',w,n), tAv1=mk1('deux'), tUn1=mk1('Un'), tDeux1=mk1('deux',2);
  const mk2=(w,n=1)=>mot('02-carte2',w,n), tTo2=mk2('tourne'), tPivote=mk2('pivote'), tDroite2=mk2('droite',2);
  const mk3=(w,n=1)=>mot('03-carte3',w,n), tAv3=mk3("d'une"), tCase3=mk3('case'), tArrive3=mk3('arrivé');
  const mq1=(w,n=1)=>mot('04-question',w,n), tHautQ=mq1('haut'), tCarteQ=mq1('Carte'), tAvQ=mq1('trois'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCompte1=[mr1('Un'),mr1('deux'),mr1('trois')], tC1b=mr1('C',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tPomme=mq2('pomme'), tSuite=mq2('suite'), tAs=mq2('A'), tAt=mq2('tourne'), tAa=mq2('deux'), tBs=mq2('B'), tBa=mq2('deux',2), tBt=mq2('tourne',2), tCs=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tTo=mr2('tourne'), tAv=mr2('avance'), tPom=mr2('pomme'), tAvec=mr2('Avec'), tMonte=mr2('monte'), tRate=mr2('rate'), tCompte=mr2('compte');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLisA=mA('lis'), tTournerA=mA('Tourner'), tChangeA=mA('change');
  const finTitre=tVoici-.08;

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

  /* ---------- dessins du paquet « algorithmique » ---------- */
  /* LE ROBOT vu d'en haut, centré en (x, y), dans une case de côté s ; ang = où il regarde (haut = -π/2, droite = 0, bas = π/2, gauche = π) */
  function robotAlE(c,x,y,s,ang,{z=1,lueur=0,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.1,z), r=s*.36; c.save(); c.globalAlpha=Math.min(1,a);
    if(lueur>0) lueurCP(c,x,y,s*.6,lueur);
    c.translate(x,y); c.scale(k,k); c.rotate(ang+Math.PI/2);
    c.fillStyle='#343a40'; c.fillRect(-r*1.12,-r*.55,r*.3,r*1.1); c.fillRect(r*.82,-r*.55,r*.3,r*1.1);
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(0,-r*1.35); c.lineTo(r*.45,-r*.72); c.lineTo(-r*.45,-r*.72); c.closePath(); c.fill();
    c.fillStyle='#1c7ed6'; c.fillRect(-r*.55,-r*.6,r*1.1,r*.38);
    c.fillStyle='#fff'; [-1,1].forEach(sx=>{ c.beginPath(); c.arc(sx*r*.27,-r*.41,r*.1,0,7); c.fill(); });
    c.restore(); }
  /* le programme du robot : prog = [[instant, 'a' | 'd' | 'g'], …] (a = avance d'une case, d / g = tourne à droite / à gauche) ;
     renvoie {i, j, ang, vues} à l'instant T (position fractionnaire pendant un mouvement) */
  function robotEtatAlE(T,[i0,j0],ang0,prog,d=.38){ let i=i0, j=j0, ang=ang0; const vues=[];
    for(const [t,o] of prog){ if(T<t) break; const u=douxE(entreE(T,t,t+d));
      if(o==='a'){ const di=Math.round(Math.cos(ang)), dj=Math.round(Math.sin(ang)); if(u>=1){ i+=di; j+=dj; vues.push([i,j]); } else return {i:i+di*u,j:j+dj*u,ang,vues}; }
      else { const da=o==='d'?Math.PI/2:-Math.PI/2; if(u>=1) ang+=da; else return {i,j,ang:ang+da*u,vues}; } }
    return {i,j,ang,vues}; }
  /* une carte d'instruction : txt (une ou deux lignes séparées par « | »), icône 'a' (flèche droite devant), 'd' (virage à droite), 'g' (virage à gauche) ;
     dos = la carte est retournée (bleue, un « ? ») */
  function carteAlE(c,x,y,w,h,txt,{icone='a',dos=false,lueur=0,z=1,taille=30,a=1}={}){ if(z<=0||a<=0) return; const k=Math.min(1.08,z); c.save(); c.globalAlpha=Math.min(1,a);
    c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-10,-10,w+20,h+20,18); c.fill(); }
    c.fillStyle=dos?'#1971c2':'#fff9db'; c.strokeStyle=dos?'#a5d8ff':'#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(0,0,w,h,14); c.fill(); c.stroke();
    if(dos){ ecrire(c,'?',w/2,h/2,h*.6,'#fff'); c.restore(); return; }
    const ix=h*.5, iy=h/2, L=h*.28; c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=h*.08; c.lineCap='round';
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.4); } else { c.moveTo(ix,iy+L); c.lineTo(ix,iy-L*.2); c.quadraticCurveTo(ix,iy-L*.7,ix+(icone==='d'?L*.5:-L*.5),iy-L*.7); } c.stroke();
    c.beginPath(); if(icone==='a'){ c.moveTo(ix,iy-L*1.1); c.lineTo(ix-L*.45,iy-L*.35); c.lineTo(ix+L*.45,iy-L*.35); }
    else { const sx=icone==='d'?1:-1, px=ix+sx*L*.95; c.moveTo(px,iy-L*.7); c.lineTo(px-sx*L*.6,iy-L*1.15); c.lineTo(px-sx*L*.6,iy-L*.25); } c.closePath(); c.fill();
    const lignes=txt.split('|'); lignes.forEach((s,n)=>ecrire(c,s,h*.92,h/2+(n-(lignes.length-1)/2)*taille*1.1,taille,'#343a40','left'));
    c.restore(); }

  /* ---------- la scène ---------- */
  const HAUT=-Math.PI/2, DROITE=0;
  const G={x:430,y:170,s:100,cols:5,rows:5};                         /* l'histoire : le robot en [1, 4] */
  const progH=[[tUn1,'a'],[tDeux1,'a'],[tPivote,'d'],[tCase3,'a']];
  const CH=[[30,170,'avance|de 2 cases','a',tAv1,k1,k2],[30,330,'tourne|à droite','d',tTo2,k2,k3],[30,490,'avance|d\'1 case','a',tAv3,k3,q1]];
  const GQ={x:170,y:178,s:120,cols:3,rows:4};                        /* question 1 (01/12 : agrandie, 4 rangées) : le robot en [1, 3] ; A [1, 1], B [2, 1], C [1, 0] */
  const CQ=[[1,1,'A',tAQ],[2,1,'B',tBQ],[1,0,'C',tCQ]];
  const GP={x:110,y:266,s:100,cols:4,rows:4};   /* 01/12 : agrandie */                         /* question 2 : le robot en [1, 3], la pomme en [3, 3] */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tLisA,'les cartes, dans l\'ordre',170],[tTournerA,'tourner : pivoter sur place',330],[tChangeA,'l\'ordre change le chemin',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(100,y,12,0,7); c.fill(); ecrire(c,s,135,y,58*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* la pomme à droite : quelle suite de cartes ? */
      const enR=T>=r2;
      [[22,tAs,'A',[['tourne|à droite','d',tAt],['avance|de 2','a',tAa]]],[136,tBs,'B',[['avance|de 2','a',tBa],['tourne|à droite','d',tBt]]]].forEach(([y,t,l,cs],k)=>{
        if(T<t) return; const pale=enR&&T>=tAvec&&k===0?0:0, bon=enR&&k===0&&T<tAvec;
        rondNombreE(c,l,40,y+50,34,{z:zoom(T,t,.5),coul:enR&&k===0?CRAIE.ok:CRAIE.jaune});
        cs.forEach(([txt,ic,tc],n)=>carteAlE(c,82+n*228,y,218,100,txt,{icone:ic,dos:T<tc,taille:30,lueur:bon&&n===0&&T>=tTo&&T<tAv?1:(bon&&n===1&&T>=tAv&&T<tPom?1:0)})); });
      quadrilRpE(c,GP,{fond:'#ebfbee',trait:'#2f9e44'});
      const mange=enR&&T>=tPom&&T<tAvec?entreE(T,tPom,tPom+.4):(enR&&T>=tAvec?1:0);
      const [xp,yp]=centreRp(GP,3,3); emojiRpE(c,'🍎',xp,yp,100,{z:zoom(T,tPomme-.15,.4)*(1-mange*(T<tAvec?1:0)),a:T>=tAvec?1:1});
      if(enR&&T<tAvec){ const e=robotEtatAlE(T,[1,3],HAUT,[[tTo,'d'],[tAv,'a'],[tAv+.45,'a']]); e.vues.forEach(([i,j])=>caseRpE(c,GP,i,j,'#ffd43b',.55));
        const [x,y]=centreRp(GP,e.i,e.j); robotAlE(c,x,y,GP.s,e.ang);
        if(mange>0) for(let n=0;n<6;n++){ const a=n*1.05+T*2; etincelle(c,xp+Math.cos(a)*60*mange,yp+Math.sin(a)*55*mange,10,'#ffd43b'); } }
      else if(enR){ const e=robotEtatAlE(T,[1,3],HAUT,[[tMonte,'a'],[tMonte+.45,'a'],[tRate,'d']]); e.vues.forEach(([i,j])=>caseRpE(c,GP,i,j,'#ffc078',.6));
        const [x,y]=centreRp(GP,e.i,e.j); robotAlE(c,x,y,GP.s,e.ang);
        if(T>=tRate+.5) ecrire(c,'raté !',310,700,44*zoom(T,tRate+.5,.4),'#ff8787'); }
      else { const [x,y]=centreRp(GP,1,3); robotAlE(c,x,y,GP.s,HAUT,{z:zoom(T,q2+.2,.4)}); }
      tab.maj(); return; }
    if(T>=q1){ /* une seule carte : avance de 3 cases (chemin NON dessiné) */
      const enR=T>=r1;
      carteAlE(c,170,26,360,125,'avance|de 3 cases',{icone:'a',dos:T<tAvQ,taille:40,z:zoom(T,tCarteQ,.4)});
      quadrilRpE(c,GQ);
      const e=enR?robotEtatAlE(T,[1,3],HAUT,tCompte1.map(t=>[t-.05,'a'])):{i:1,j:3,ang:HAUT,vues:[]};
      e.vues.forEach(([i,j])=>caseRpE(c,GQ,i,j,'#ffd43b',.55));
      CQ.forEach(([i,j,l,t],k)=>{ if(T<t) return; const bon=enR&&T>=tC1b&&k===2, pale=enR&&T>=tC1b&&k!==2;
        if(bon) caseRpE(c,GQ,i,j,'#8ce99a',1);
        const [x,y]=centreRp(GQ,i,j); rondNombreE(c,l,x,y,42,{z:zoom(T,t,.5)*(pale?.8:1),coul:bon?CRAIE.ok:CRAIE.jaune}); });
      if(enR){ const n=e.vues.length; if(n>0&&T<tC1b) { const [,yn]=centreRp(GQ,0,3-n); rondNombreE(c,String(n),GQ.x+GQ.s*3+52,yn,38,{z:zoom(T,tCompte1[n-1],.5)}); } }
      const [x,y]=centreRp(GQ,e.i,e.j); robotAlE(c,x,y,GQ.s,e.ang,{lueur:T>=tHautQ&&!enR?entreE(T,tHautQ,tHautQ+.4)*.6:0});
      tab.maj(); return; }

    /* l'histoire : les trois cartes à gauche, le tapis à droite */
    quadrilRpE(c,G,{z:zoom(T,tVoici,.4)});
    CH.forEach(([x,y,txt,ic,tl,t0,t1],k)=>carteAlE(c,x,y,340,130,txt,{icone:ic,dos:T<tl,taille:36,z:zoom(T,tCartes-.2+k*.15,.4),lueur:T>=t0&&T<t1?entreE(T,t0,t0+.3):0}));
    if(T<k1&&T>=tOrdre) [0,1].forEach(k=>flecheRpE(c,200,300+k*160,200,330+k*160,entreE(T,tOrdre+k*.2,tOrdre+k*.2+.3),CRAIE.jaune,8));
    const e=T>=k1?robotEtatAlE(T,[1,4],HAUT,progH):{i:1,j:4,ang:HAUT,vues:[]};
    e.vues.forEach(([i,j])=>caseRpE(c,G,i,j,'#ffd43b',.55));
    if(T>=k3&&T>=tArrive3){ const [xs,ys]=centreRp(G,2,2); lueurCP(c,xs,ys,70,entreE(T,tArrive3,tArrive3+.4)); }
    if(T>=k1&&T<k2){ const n=[tUn1,tDeux1].filter(t=>T>=t).length; if(n>0){ const [,yn]=centreRp(G,0,4-n); rondNombreE(c,String(n),G.x+G.s*G.cols+45,yn,30,{z:zoom(T,[tUn1,tDeux1][n-1],.5)}); } }
    const [xr,yr]=centreRp(G,e.i,e.j); robotAlE(c,xr,yr,G.s,e.ang,{z:zoom(T,tRobot-.15,.4)});
    if(T>=k3&&T>=tArrive3) emojiRpE(c,'⭐',xr+38,yr-38,70,{z:zoom(T,tArrive3,.5)});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Où'); const phrase1=[qa('Où arrive-t-il ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Quelle'); const phrase2=[qb("Quelle suite de cartes l'y amène ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['',tqa('A'),tqa('A')],['',tqa('B'),tqa('B')],['',tqa('C'),tqa('C')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('Il arrive en C',[mr1('Il'),mr1('arrive'),mr1('en'),tC1b])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['tourne, puis avance',tqb('A'),tqb('deux')],['avance, puis tourne',tqb('B'),tqb('droite',3)],['les deux',tqb('C'),tqb('deux',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE("L'ordre des cartes compte !",[mr2("L'ordre"),mr2('des'),mr2('cartes'),tCompte])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tArrive3+.6,'Les cartes<br>du robot');
  return { clips,FIN,titre:'Les cartes du robot',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,k1,k2,k3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tArrive3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
