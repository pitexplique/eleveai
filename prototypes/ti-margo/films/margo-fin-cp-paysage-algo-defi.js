/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 28 : « Le défi du robot » (micro cp_algo_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-algo-defi-paysage.json.
   Un tapis quadrillé : le robot (tourné vers le haut), la flaque juste au-dessus, le drapeau 2 cases à droite puis 3 en haut.
   Le code → → ↑ ↑ ↑ contourne la flaque (5 flèches).
   Questions : le chien et sa balle (1 à droite, 2 en haut) → A (→ ↑ ↑) ; le code → → → ↑ s'arrête sous le drapeau, il manque ↑ → B.
   ⛔ Aucun nombre sur le quadrillage. ⭐ Questions et réponses à gauche (x < 520). Ceinture blanche. Flèches DESSINÉES.
   Dessins locaux : quadrilRpE, caseRpE, emojiRpE, flecheRpE, cheminRpE… (repérage) ; robotAlE, robotEtatAlE, codeAlE (algorithmique).
   ============================================================ */
FILMS['algo-defi']=function(outils){
  const DUR={'00-accroche':5.78,'01-chemin':6.96,'02-code':6.55,'03-compter':4.16,'04-question':15.625,'04b-reponse':6.415,
    '05-question':20.115,'05b-reponse':7.095,'06-appris':8.64,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chemin':1,'02-code':1,'03-compter':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ch_,co,cp,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte{left:1440px!important;} #carte .tete{font-size:46px!important;padding:4px 16px!important;} #carte .choix{font-size:40px!important;} #carte .q{font-size:41px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDefi=m0('Défi'), tRobot=m0('robot'), tDrapeau=m0('drapeau'), tFlaque=m0('flaque');
  const mch=(w,n=1)=>mot('01-chemin',w,n), tMonte=mch('monte'), tTombe=mch('tombe'), tDroite1=mch('droite');
  const mco=(w,n=1)=>mot('02-code',w,n), tDeux=mco('deux'), tTrois=mco('trois'), tEvite=mco('évite');
  const mcp=(w,n=1)=>mot('03-compter',w,n), tCinq=mcp('Cinq'), tSimple=mcp('simple');
  const mq1=(w,n=1)=>mot('04-question',w,n), tChien=mq1('chien'), tBalleQ=mq1('balle');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tUneR=mr1('Une'), tDeuxR=mr1('deux'), tBalleR=mr1('balle');
  const mq2=(w,n=1)=>mot('05-question',w,n), tRobot2=mq2('robot'), tS2=[mq2('droite'),mq2('droite',2),mq2('droite',3),mq2('haut')], tSous=mq2('sous'), tQue=mq2('Que');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tAjoute=mr2("J'ajoute"), tHautR=mr2('haut',2), tGagne=mr2('gagné');
  const mA=(w,n=1)=>mot('06-appris',w,n), tObsA=mA('obstacles'), tCodeA=mA("J'écris"), tVerifA=mA('vérifier');
  const finTitre=tDefi-.08;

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
  const G={x:330,y:100,s:100,cols:6,rows:5};          /* le robot en [1, 4], la flaque en [1, 3], le drapeau en [3, 1] */
  const prog=[[tDeux-.4,'d'],[tDeux,'a'],[tDeux+.4,'a'],[tTrois-.35,'g'],[tTrois,'a'],[tTrois+.4,'a'],[tTrois+.8,'a']];
  const tFl=[tDeux,tDeux+.4,tTrois,tTrois+.4,tTrois+.8];
  const GQ={x:40,y:26,s:130,cols:3,rows:3};   /* 01/12 : agrandi, les codes dessous plus grands */           /* question 1 : le chien en [0, 2], la balle en [1, 0] */
  const CQ=[['A','dhh',[mq1('droite'),mq1('haut'),mq1('haut',2)],474],['B','hdd',[mq1('haut',3),mq1('droite',2),mq1('droite',3)],579],['C','ddh',[mq1('droite',4),mq1('droite',5),mq1('haut',4)],684]];
  const G2={x:40,y:200,s:125,cols:4,rows:3};   /* 01/12 : agrandi */          /* question 2 : le robot en [0, 2], le drapeau en [3, 0] */
  const prog2=[[tS2[0]-.4,'d'],[tS2[0],'a'],[tS2[1],'a'],[tS2[2],'a'],[tS2[3]-.35,'g'],[tS2[3],'a']];
  function flaque(c,x,y,s){ c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(x,y,s*.42,s*.3,0,0,7); c.fill(); c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(x-s*.1,y-s*.06,s*.16,s*.08,0,0,7); c.fill(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=[[tObsA,'je regarde les obstacles',170],[tCodeA,'j\'écris le code dans l\'ordre',330],[tVerifA,'je vérifie en suivant le code',490]];
      L.forEach(([t,s,y])=>{ if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(90,y,12,0,7); c.fill(); ecrire(c,s,125,y,56*zoom(T,t,.4),CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* le code → → → ↑ s'arrête sous le drapeau : que manque-t-il ? */
      const enR=T>=r2;
      codeAlE(c,50,105,enR&&T>=tAjoute?'dddhh':'dddh',110,{u:k=>k<4?entreE(T,tS2[k],tS2[k]+.25):entreE(T,tAjoute+.3,tAjoute+.6),l:k=>k===4&&T>=tAjoute?entreE(T,tAjoute+.3,tAjoute+.7):0,coul:'#e8590c',lw:13});
      quadrilRpE(c,G2);
      const pr=enR?[...prog2.map(([t,o])=>[t-99,o]),[tHautR,'a']]:prog2;
      const e=robotEtatAlE(T,[0,2],HAUT,pr); e.vues.forEach(([i,j])=>caseRpE(c,G2,i,j,'#ffd43b',.55));
      const [xd,yd]=centreRp(G2,3,0); emojiRpE(c,'🚩',xd,yd,115);
      const gagne=enR&&T>=tGagne?entreE(T,tGagne,tGagne+.5):0;
      const [xr,yr]=centreRp(G2,e.i,e.j); robotAlE(c,xr,yr,G2.s,e.ang,{z:zoom(T,tRobot2-.15,.4),lueur:gagne});
      if(gagne>0) for(let k=0;k<6;k++){ const a=k*1.05+T*2; etincelle(c,xd+Math.cos(a)*70*gagne,yd+Math.sin(a)*60*gagne,10,'#ffd43b'); }
      if(!enR&&T>=tQue) ecrire(c,'?',290,650,100*zoom(T,tQue,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* le chien et sa balle */
      const enR=T>=r1;
      quadrilRpE(c,GQ);
      const ch=enR?cheminRpE(T,[0,2],[[tUneR,1,0],[tDeuxR,0,-1],[tDeuxR+.45,0,-1]]):{i:0,j:2,vues:[]};
      ch.vues.forEach(([i,j])=>caseRpE(c,GQ,i,j,'#ffd43b',.6));
      const pris=enR&&T>=tBalleR?entreE(T,tBalleR,tBalleR+.5):0;
      const [xb,yb]=centreRp(GQ,1,0); emojiRpE(c,'⚽',xb,yb,115,{z:zoom(T,tBalleQ-.15,.4)*(1-pris),a:1-pris});
      const [xc,yc]=centreRp(GQ,ch.i,ch.j); emojiRpE(c,'🐕',xc,yc,122,{z:zoom(T,tChien-.15,.4),miroir:true});
      CQ.forEach(([l,d,ts,y],k)=>{ if(T<ts[0]-.3) return; const bon=enR&&k===0, pale=enR&&T>=tUneR&&k!==0;
        rondNombreE(c,l,72,y,38,{z:zoom(T,ts[0]-.3,.5)*(pale?.8:1),coul:bon&&T>=tA1?CRAIE.ok:CRAIE.jaune});
        codeAlE(c,122,y,d,110,{lw:12,u:n=>pale?0:entreE(T,ts[n],ts[n]+.25),l:n=>bon&&T>=[tUneR,tDeuxR,tDeuxR+.45][n]?.7:0}); });
      tab.maj(); return; }

    /* l'histoire : le défi */
    quadrilRpE(c,G,{z:zoom(T,tDefi,.4)});
    const [xf,yf]=centreRp(G,1,3); if(T>=tFlaque-.2) flaque(c,xf,yf,G.s*zoom(T,tFlaque-.2,.4));
    if(T>=ch_&&T<co&&T>=tTombe){ c.save(); c.strokeStyle='#ff6b6b'; c.lineWidth=12; c.lineCap='round'; const u=entreE(T,tTombe,tTombe+.3), d=34*u;
      c.beginPath(); c.moveTo(xf-d,yf-d); c.lineTo(xf+d,yf+d); c.moveTo(xf+d,yf-d); c.lineTo(xf-d,yf+d); c.stroke(); c.restore(); }
    if(T>=ch_&&T<co&&T>=tMonte){ const [x0,y0]=centreRp(G,1,4); flecheRpE(c,x0-30,y0-20,x0-30,yf+10,entreE(T,tMonte,tMonte+.4),'#ff8787',8); }
    if(T>=ch_&&T<co&&T>=tDroite1){ const [x0,y0]=centreRp(G,1,4); flecheRpE(c,x0+30,y0,x0+150,y0,entreE(T,tDroite1,tDroite1+.3),'#ff922b',10); }
    const [xd,yd]=centreRp(G,3,1); emojiRpE(c,'🚩',xd,yd,140,{z:zoom(T,tDrapeau-.15,.4)});
    const e=T>=co?robotEtatAlE(T,[1,4],HAUT,prog):{i:1,j:4,ang:HAUT,vues:[]};
    e.vues.forEach(([i,j])=>caseRpE(c,G,i,j,'#ffd43b',.55));
    const ok=T>=co&&T>=tEvite?entreE(T,tEvite,tEvite+.5):0;
    const [xr,yr]=centreRp(G,e.i,e.j); robotAlE(c,xr,yr,G.s,e.ang,{z:zoom(T,tRobot-.15,.4),lueur:ok});
    if(T>=co){ codeAlE(c,330,668,'ddhhh',95,{u:k=>entreE(T,tFl[k],tFl[k]+.25),l:k=>T>=cp&&T>=tCinq?.6:0,coul:'#e8590c',lw:11});
      if(T>=tDeux) rondNombreE(c,'2',330+95,624,20,{z:zoom(T,tDeux,.5)});
      if(T>=tTrois) rondNombreE(c,'3',330+95*3.5,624,20,{z:zoom(T,tTrois,.5)});
      if(T>=cp&&T>=tCinq) ecrire(c,'5 flèches',940,668,46*zoom(T,tCinq,.4),CRAIE.ok); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel code mène le chien à sa balle ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Que'); const phrase2=[qb('Que manque-t-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['droite, haut, haut',tqa('A'),tqa('haut',2)],['haut, droite, droite',tqa('B'),tqa('droite',3)],['droite, droite, haut',tqa('C'),tqa('haut',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('droite, haut, haut',[tUneR,tDeuxR,mr1('haut')])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['une flèche droite',tqb('A'),tqb('droite',4)],['une flèche haut',tqb('B'),tqb('haut',2)],['rien, le code est bon',tqb('C'),tqb('bon')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('une flèche haut',[mr2('une',2),mr2('flèche'),tHautR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSimple+.4,'Le défi<br>du robot');
  return { clips,FIN,titre:'Le défi du robot',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ch_,co,cp,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tEvite&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
