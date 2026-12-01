/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 26 : « Le robot jardinier » (micro cp_algo_deplacement), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-coder-paysage.json.
   Un potager quadrillé : le robot (parti tourné vers le haut) va chercher l'arrosoir, 3 cases à droite puis 2 en haut ; le code → → → ↑ ↑ s'écrit pas à pas.
   Questions : le hérisson et la pomme (2 à droite, 1 en haut) → B (→ → ↑) ; le code → → → →, l'oiseau avance de combien ? → C (quatre).
   ⛔ Aucun nombre sur le quadrillage. ⭐ Questions et réponses à gauche (x < 520). Ceinture blanche. Flèches DESSINÉES (pas de glyphes).
   Dessins locaux : quadrilRpE, caseRpE, emojiRpE, flecheRpE, cheminRpE… (repérage) ; robotAlE, robotEtatAlE, codeAlE, arrosoirAlE (algorithmique).
   ============================================================ */
FILMS['coder']=function(outils){
  const DUR={'00-accroche':8.75,'01-fleches':7.395,'02-coder':8.24,'03-lire':6.345,'04-question':15.34,'04b-reponse':6.445,
    '05-question':13.325,'05b-reponse':7.12,'06-appris':8.68,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fleches':1,'02-coder':1,'03-lire':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,fl,co,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte{left:1440px!important;} #carte .tete{font-size:46px!important;padding:4px 16px!important;} #carte .choix{font-size:40px!important;} #carte .q{font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tRobot=m0('robot'), tArrosoir=m0("l'arrosoir"), tFleches0=m0('flèches');
  const mf=(w,n=1)=>mot('01-fleches',w,n), tCase=mf('case'), tDir=[mf('droite'),mf('haut'),mf('gauche'),mf('bas')];
  const mco=(w,n=1)=>mot('02-coder',w,n), tTroisC=mco('Trois'), tDeuxC=mco('Deux'), tF=[1,2,3,4,5].map(n=>mco('flèche',n));
  const ml=(w,n=1)=>mot('03-lire',w,n), tCode=ml('code'), tCinq=ml('Cinq');
  const mq1=(w,n=1)=>mot('04-question',w,n), tHer=mq1('hérisson'), tPommeQ=mq1('pomme'), tAQ=mq1('A'), tBQ=mq1('B'), tCQ=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDeuxR=mr1('Deux'), tUneR=mr1('une'), tPommeR=mr1('pomme');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCodeQ2=mq2('code'), tOiseau=mq2("l'oiseau"), tCombien=mq2('combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tUne2=mr2('Une'), tQuatre=mr2('Quatre'), tQuatre2=mr2('quatre',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tCaseA=mA('case'), tDirA=mA('direction'), tOrdreA=mA("l'ordre");
  const finTitre=tMon-.08;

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
  /* un CODE de flèches : dirs = 'ddh…' (d = droite, g = gauche, h = haut, b = bas), à partir de (x, y), une flèche tous les pas ;
     u(k) = apparition de la flèche k (0 → 1), l(k) = lueur de la flèche k */
  function codeAlE(c,x,y,dirs,pas,{u=()=>1,l=()=>0,coul='#ff922b',lw=10}={}){ [...dirs].forEach((d,k)=>{ const v=u(k); if(v<=0) return;
    const cx=x+k*pas+pas/2, h=pas*.36, [dx,dy]={d:[1,0],g:[-1,0],h:[0,-1],b:[0,1]}[d];
    const lu=l(k); if(lu>0) lueurCP(c,cx,y,pas*.5,lu);
    flecheRpE(c,cx-dx*h,y-dy*h,cx+dx*h,y+dy*h,v,coul,lw); }); }
  /* un arrosoir (vu de côté), centré en (x, y) */
  function arrosoirAlE(c,x,y,s,{z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
    c.strokeStyle='#2b8a3e'; c.lineWidth=s*.09; c.lineCap='round'; c.beginPath(); c.moveTo(s*.25,-s*.05); c.lineTo(s*.62,-s*.38); c.stroke();
    c.beginPath(); c.arc(-s*.12,-s*.3,s*.2,Math.PI*1.05,Math.PI*1.95); c.stroke();
    c.fillStyle='#40c057'; c.beginPath(); c.roundRect(-s*.38,-s*.25,s*.62,s*.55,s*.08); c.fill();
    c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(s*.64,-s*.4,s*.08,s*.12,-.8,0,7); c.fill(); c.restore(); }

  /* ---------- la scène ---------- */
  const HAUT=-Math.PI/2;
  const G={x:250,y:110,s:105,cols:6,rows:4};          /* le potager : le robot en [1, 3], l'arrosoir en [4, 1] */
  const prog=[[tF[0]-.45,'d'],[tF[0],'a'],[tF[1],'a'],[tF[2],'a'],[tF[3]-.45,'g'],[tF[3],'a'],[tF[4],'a']];
  const GQ={x:40,y:28,s:125,cols:4,rows:3};   /* 01/12 : agrandi */           /* question 1 : le hérisson en [0, 2], la pomme en [2, 1] */
  const CQ=[['A','hhd',[mq1('haut'),mq1('haut',2),mq1('droite')],472],['B','ddh',[mq1('droite',2),mq1('droite',3),mq1('haut',3)],577],['C','dhh',[mq1('droite',4),mq1('haut',4),mq1('haut',5)],682]];
  const GO={x:40,y:330,s:105,cols:6,rows:1};   /* 01/12 : agrandi */           /* question 2 : l'oiseau en [0, 0] */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tCaseA,'une flèche, une case',170],[tDirA,'la flèche montre la direction',330],[tOrdreA,'les flèches dans l\'ordre',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(100,y,12,0,7); c.fill(); ecrire(c,s,135,y,58*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* le code → → → → : l'oiseau avance de combien de cases ? */
      const enR=T>=r2, sauts=[0,1,2,3].map(k=>tQuatre+k*.32);
      if(T>=tCodeQ2) codeAlE(c,50,180,'dddd',130,{lw:14,u:k=>zoom(T,tCodeQ2+k*.12,.3),l:k=>enR&&T>=sauts[k]?.8:0});
      quadrilRpE(c,GO,{z:zoom(T,tOiseau-.2,.4)});
      const ch=enR?cheminRpE(T,[0,0],sauts.map(t=>[t,1,0]),.28):{i:0,j:0,vues:[]};
      ch.vues.forEach(([i,j])=>caseRpE(c,GO,i,j,'#ffd43b',.6));
      const [xo,yo]=centreRp(GO,ch.i,0); emojiRpE(c,'🐦',xo,yo-Math.abs(Math.sin((ch.i%1)*Math.PI))*30,110,{z:zoom(T,tOiseau-.15,.4),miroir:true});
      if(!enR&&T>=tCombien) ecrire(c,'?',355,545,110*zoom(T,tCombien,.5),CRAIE.jaune);
      if(enR&&T>=tQuatre2) ecrire(c,'4 cases',355,545,72*zoom(T,tQuatre2,.4),CRAIE.ok);
      tab.maj(); return; }
    if(T>=q1){ /* le hérisson et la pomme */
      const enR=T>=r1;
      quadrilRpE(c,GQ);
      const ch=enR?cheminRpE(T,[0,2],[[tDeuxR,1,0],[tDeuxR+.45,1,0],[tUneR,0,-1]]):{i:0,j:2,vues:[]};
      ch.vues.forEach(([i,j])=>caseRpE(c,GQ,i,j,'#ffd43b',.6));
      const mange=enR&&T>=tPommeR?entreE(T,tPommeR,tPommeR+.5):0;
      const [xp,yp]=centreRp(GQ,2,1); emojiRpE(c,'🍎',xp,yp,120,{z:zoom(T,tPommeQ-.15,.4)*(1-mange),a:1-mange});
      const [xh,yh]=centreRp(GQ,ch.i,ch.j); emojiRpE(c,'🦔',xh,yh,118,{z:zoom(T,tHer-.15,.4),miroir:true});
      CQ.forEach(([l,d,ts,y],k)=>{ if(T<ts[0]-.3) return; const bon=enR&&k===1, pale=enR&&T>=tDeuxR&&k!==1;
        rondNombreE(c,l,72,y,36,{z:zoom(T,ts[0]-.3,.5)*(pale?.8:1),coul:bon&&T>=tB1?CRAIE.ok:CRAIE.jaune});
        codeAlE(c,122,y,d,110,{lw:12,u:n=>pale?0:entreE(T,ts[n],ts[n]+.25),l:n=>bon&&T>=[tDeuxR,tDeuxR+.45,tUneR][n]?.7:0}); });
      tab.maj(); return; }

    /* l'histoire : le potager */
    if(T>=fl&&T<co){ /* les quatre flèches, en grand */
      if(T>=tCase) ecrire(c,'une flèche, une case',528,110,58*zoom(T,tCase,.4),CRAIE.blanc);
      [[300,'d',[1,0]],[460,'h',[0,-1]],[620,'g',[-1,0]],[780,'b',[0,1]]].forEach(([x,d,[dx,dy]],k)=>{ const t=tDir[k]; if(T<t) return;
        flecheRpE(c,x-dx*60,380-dy*60,x+dx*60,380+dy*60,entreE(T,t,t+.3),'#ff922b',18); });
      tab.maj(); return; }
    quadrilRpE(c,G,{z:zoom(T,tMon,.4),fond:'#d8f5a2',trait:'#5c940d'});
    const e=T>=co?robotEtatAlE(T,[1,3],HAUT,prog):{i:1,j:3,ang:HAUT,vues:[]};
    e.vues.forEach(([i,j])=>caseRpE(c,G,i,j,'#ffd43b',.55));
    const pris=T>=li&&T>=tCode?entreE(T,tCode,tCode+.5):0;
    const [xa,ya]=centreRp(G,4,1); if(pris<1) arrosoirAlE(c,xa,ya,95,{z:zoom(T,tArrosoir-.15,.4)*(1-pris)});
    const [xr,yr]=centreRp(G,e.i,e.j); robotAlE(c,xr,yr,G.s,e.ang,{z:zoom(T,tRobot-.15,.4),lueur:pris});
    if(pris>0){ arrosoirAlE(c,xr+30,yr-40,70); for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,xr+Math.cos(a)*70*pris,yr+Math.sin(a)*60*pris,10,'#ffd43b'); } }
    /* le code, sous le potager, flèche par flèche */
    if(T>=co){ codeAlE(c,250,650,'dddhh',95,{u:k=>entreE(T,tF[k],tF[k]+.25),l:k=>T>=li&&T<q1&&T>=tCode?.6:0});
      if(T>=tTroisC) rondNombreE(c,'3',250+95*1.5,575,26,{z:zoom(T,tTroisC,.5)});
      if(T>=tDeuxC) rondNombreE(c,'2',250+95*4,575,26,{z:zoom(T,tDeuxC,.5)});
      if(T>=li&&T>=tCinq) ecrire(c,'5 flèches',840,650,48*zoom(T,tCinq,.4),CRAIE.ok); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel code mène le hérisson à la pomme ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb("Avec ce code, l'oiseau avance de combien de cases ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['haut, haut, droite',tqa('A'),tqa('droite')],['droite, droite, haut',tqa('B'),tqa('haut',3)],['droite, haut, haut',tqa('C'),tqa('haut',5)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('droite, droite, haut',[tDeuxR,mr1('droite'),tUneR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['3',tqb('A'),tqb('trois')],['5',tqb('B'),tqb('cinq')],['4',tqb('C'),tqb('quatre')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('4 cases',[tQuatre2,mr2('cases')])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCinq+.6,'Le code<br>en flèches');
  return { clips,FIN,titre:'Le robot jardinier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,fl,co,li,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tCode&&T>=li&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
