/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 13 : « Les bougies de la pâtissière » (notion « La comptine des nombres »,
   micro gs_quantite_un_de_plus), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-un-de-plus-paysage.json.
   Rose est pâtissière : cinq bougies et encore une, six ; sept bougies, une de moins, six.
   Q1 : quatre bougies, une de plus ? A 5, B 3, C 6 → A. Q2 : huit bougies, une tombe ? A 9, B 7, C 6 → B.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Grands dessins : pendant une question et sa réponse, la caméra s'approche (tableau visible de x = -103 à 1159) ; la carte
   occupe x > 745 et y < 505.
   ============================================================ */
FILMS['un-de-plus']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.76,'01-plus':11.69,'02-moins':13.535,'03-question':17.815,'03b-reponse':13.02,'04-question':19.18,'04b-reponse':12.845,'05-appris':10.695,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-plus':1.2,'02-moins':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tRose=m0('Rose'), tGat=m0('gâteaux'), tAjoute0=m0('ajoute'), tEnleve0=m0('enlève');
  const m1=m('01-plus'), t5a=m1('cinq'), tAjoute=m1('ajoute'), t5b=m1('cinq',2), t6b=m1('six');
  const m2=m('02-moins'), t7a=m2('sept'), tEnf=m2('enfant'), tEnleve=m2('enlève'), t7b=m2('sept',2), t6c=m2('six',2);
  const mq1=m('03-question'), t4q=mq1('quatre'), tAjQ=mq1('ajoute'), tCombQ1=mq1('Combien');
  const mr1=m('03b-reponse'), t4r=mr1('quatre'), tEncR=mr1('encore'), t5r=mr1('cinq'), t3r=mr1('trois'), t6r=mr1('six');
  const mq2=m('04-question'), t8q=mq2('huit'), tTombe=mq2('tombe'), tCombQ2=mq2('Combien');
  const mr2=m('04b-reponse'), t8r=mr2('huit'), t7r=mr2('sept'), t9r=mr2('neuf'), t6f=mr2('six');
  const mA=m('05-appris'), tPlusA=mA('plus'), tApA=mA("d'après"), tMoinsA=mA('moins'), tAvA=mA("d'avant");
  const finTitre=m0('chez')-.1;

  /* ---------- dessins locaux (suffixe UP) ---------- */
  const comptoirUP=(c,yC)=>{ c.fillStyle='#fff'; c.strokeStyle='#e599b4'; c.lineWidth=5; c.beginPath(); c.roundRect(-200,yC,1456,34,6); c.fill(); c.stroke(); c.fillStyle='#faa2c1'; c.fillRect(-200,yC+34,1456,500); };
  function patisserieUP(c,{yC=560,auvent=true}={}){ c.fillStyle='#fff0f6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffdeeb'; for(let k=0;k<40;k++){ c.beginPath(); c.arc((k*137)%1300-120,(k*89)%yC,14,0,7); c.fill(); }
    if(auvent) for(let k=-1;k<13;k++){ c.fillStyle=k%2?'#fff':'#f783ac'; c.fillRect(k*96-40,-40,96,60); c.beginPath(); c.arc(k*96+8,20,48,0,Math.PI); c.fill(); }
    comptoirUP(c,yC); }
  const CB=['#e03131','#1c7ed6','#2f9e44','#f08c00','#9c36b5','#15aabf','#e64980','#82c91e'];
  let SB=1.7; /* la taille des bougies, scène par scène */
  function bougieUP(c,x,yBas,T,coul,{lueur=0,a=0,feu=true}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(SB,SB); haloCT(c,0,-44,30,62,lueur); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(-9,-66,18,66,4); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(-7,-18); c.lineTo(7,-30); c.moveTo(-7,-42); c.lineTo(7,-54); c.stroke();
    if(feu){ const g=1+.12*Math.sin(T*9+x); c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(0,-82,8,15*g,0,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-79,4,8*g,0,0,7); c.fill(); } c.restore(); }
  /* le gâteau : (x, yBas), largeur w ; rend la hauteur du dessus */
  function gateauUP(c,x,yBas,w,coul='#f783ac'){ const h=w*.22; c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,yBas,w*.57,12,0,0,7); c.fill(); c.fillStyle='#f5d0a9'; c.strokeStyle='#a0612b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,14); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(x-w/2,yBas-h*.55); c.lineTo(x-w/2,yBas-h+10); c.quadraticCurveTo(x-w/2,yBas-h,x-w/2+14,yBas-h); c.lineTo(x+w/2-14,yBas-h); c.quadraticCurveTo(x+w/2,yBas-h,x+w/2,yBas-h+10); c.lineTo(x+w/2,yBas-h*.55);
    const n=6; for(let k=n;k>0;k--){ const a=x-w/2+k*w/n, b=a-w/n; c.quadraticCurveTo((a+b)/2,yBas-h*(k%2?.2:.35),b,yBas-h*.55); } c.closePath(); c.fill(); c.stroke(); return yBas-h+2; }
  const xB=(x,pas,n,i)=>x+(i-(n-1)/2)*pas;
  /* la main de Rose qui tient une bougie par le milieu */
  function mainBougieUP(c,x0,y0,T,coul){ bougieUP(c,x0,y0,T,coul); const x=0, yBas=0; c.save(); c.translate(x0,y0); c.scale(SB,SB); c.fillStyle='#e0a370'; c.strokeStyle='#a0612b'; c.lineWidth=3; c.beginPath(); c.roundRect(x+4,yBas-58,60,34,14); c.fill(); c.stroke(); for(const d of [0,11,22]){ c.beginPath(); c.roundRect(x-14,yBas-58+d,30,11,5); c.fill(); c.stroke(); } c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+58,yBas-62,46,42,8); c.fill(); c.stroke(); c.restore(); }
  /* Rose : blouse blanche, tablier rose, toque */
  function roseUP(c,x,yBas,s,{bras=0}={}){ personneGS(c,x,yBas,s,{haut:'#fff',tablier:false,cheveux:'#8a4b1f',peau:'#e0a370',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f783ac'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-252,72,146,10); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; for(const [dx,dy,r] of [[-28,-424,26],[28,-424,26],[0,-438,30]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,-420,30,0,7); c.fill(); c.beginPath(); c.roundRect(-40,-414,80,40,6); c.fill(); c.stroke(); c.restore(); }
  /* un gâteau au milieu, Rose à droite derrière le comptoir, la bande en bas ; la dernière bougie arrive (ajout) ou s'en va */
  function scene1UP(c,T,{nb,tN,n1,t1,n2,t2,v,xa,xb,ajout}){ const yC=500, pas=ajout?96:86, mv=ajout?tAjoute:tEnleve, u=douxE(entreE(T,mv-.2,mv+1)), b=T>=t2;
    patisserieUP(c,{yC}); SB=1.85; roseUP(c,1062,yC+170,1.2,{bras:0}); comptoirUP(c,yC); const y=gateauUP(c,330,yC,760,ajout?'#f783ac':'#a5d8ff');
    for(let i=0;i<nb;i++){ const x=xB(330,pas,nb,i); if(i<nb-1) bougieUP(c,x,y,T,CB[i%8]);
      else if(ajout){ if(u>=1) bougieUP(c,x,y,T,CB[i],{lueur:T<t2+1.5?.7:0}); else if(T>=mv-.9) mainBougieUP(c,x,y-110*(1-u),T,CB[i]); }
      else if(u<=0) bougieUP(c,x,y,T,CB[i]); else if(u<1) mainBougieUP(c,x,y-130*u,T,CB[i]); }
    if(T>=tN) bulleNbGS(c,ajout?872:886,ajout?170:164,b?n2:n1,{r:ajout?78:72,z:Math.min(1.1,zoom(T,b?t2:tN,.4)),lueur:b?.8:0});
    const w=124,x0=-92; bandeCT(c,T,x0,642,1,10,w,v); flecheCT(c,caseCT(x0,1,w,xa),caseCT(x0,1,w,xb),566,entreE(T,t2-.5,t2),{h:26}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ patisserieUP(c,{yC:430}); SB=1.75; /* un seul grand gâteau à la fois */
      if(T<tMoinsA-.4){ const y=gateauUP(c,528,430,700), u=douxE(entreE(T,tPlusA,tPlusA+.8)); for(let i=0;i<3;i++) bougieUP(c,xB(528,150,4,i),y,T,CB[i]); if(T<tPlusA-.4); else if(u<1) mainBougieUP(c,xB(528,150,4,3),y-90*(1-u),T,CB[3]); else bougieUP(c,xB(528,150,4,3),y,T,CB[3],{lueur:.8}); }
      if(T>=tMoinsA-.4){ const y=gateauUP(c,528,430,700,'#a5d8ff'), u=douxE(entreE(T,tMoinsA,tMoinsA+.8)); for(let i=0;i<3;i++) bougieUP(c,xB(528,150,4,i),y,T,CB[i+4]); if(u<1) mainBougieUP(c,xB(528,150,4,3),y-110*u,T,CB[7]); }
      if(T>=tApA-.3){ const w=150,x0=78, av=T>=tAvA-.3; bandeCT(c,T,x0,604,1,6,w,{},k=>k===(av?2:4)?1:0); flecheCT(c,caseCT(x0,1,w,3),caseCT(x0,1,w,av?2:4),514,av?entreE(T,tAvA-.3,tAvA+.2):entreE(T,tApA-.3,tApA+.2)); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, yC=500, pas=86, tomb=enR?1:entreE(T,tTombe-.3,tTombe+.5), b=enR&&T>=t7r; patisserieUP(c,{yC,auvent:false}); SB=1.7; const y=gateauUP(c,310,yC,740,'#a5d8ff');
      for(let i=0;i<8;i++){ const x=xB(310,pas,8,i); if(i<7||tomb<=0) bougieUP(c,x,y,T,CB[i]); else bougieUP(c,x+30*tomb,y+(yC+30-y)*tomb*tomb,T,CB[i],{a:1.5*tomb,feu:tomb<.3,lueur:enR&&T<t7r?.6:0}); }
      if(T>=t8q) bulleNbGS(c,190,82,b?7:8,{r:68,z:b?Math.min(1.1,zoom(T,t7r,.4)):enR?1:Math.min(1.1,zoom(T,t8q,.4)),lueur:b&&T<t9r?1:0}); if(!enR&&T>=tCombQ2) demandeCT(c,400,82,62,Math.min(1.1,zoom(T,tCombQ2,.4)));
      if(enR){ const w=150,x0=13,v={8:t8r,7:t7r,9:t9r,6:t6f}; bandeCT(c,T,x0,634,6,9,w,v,k=>T>=t6f?(k===6?.7:0):T>=t9r?(k===9?.7:0):T>=t7r?(k===7?1:0):k===8&&T>=t8r?1:0);
        if(T<t9r) flecheCT(c,caseCT(x0,6,w,8),caseCT(x0,6,w,7),546,entreE(T,t7r-.5,t7r),{h:24}); else if(T<t6f) flecheCT(c,caseCT(x0,6,w,8),caseCT(x0,6,w,9),546,entreE(T,t9r,t9r+.5),{coul:'#868e96',h:24}); else flecheCT(c,caseCT(x0,6,w,8),caseCT(x0,6,w,6),546,entreE(T,t6f,t6f+.6),{coul:'#868e96',h:26}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, yC=500, pas=118, u=enR?douxE(entreE(T,tEncR-.2,t5r-.1)):0, b=enR&&T>=t5r; patisserieUP(c,{yC,auvent:false}); SB=1.7; const y=gateauUP(c,300,yC,700);
      for(let i=0;i<4;i++) bougieUP(c,xB(300,pas,5,i),y,T,CB[i]); if(u>=1) bougieUP(c,xB(300,pas,5,4),y,T,CB[4],{lueur:T<t3r?.8:0}); else if(enR||T>=tAjQ-.3) mainBougieUP(c,xB(300,pas,5,4),y-100*(1-u),T,CB[4]);
      if(T>=t4q) bulleNbGS(c,110,82,b?5:4,{r:70,z:b?Math.min(1.1,zoom(T,t5r,.4)):enR?1:Math.min(1.1,zoom(T,t4q,.4)),lueur:b&&T<t3r?1:0}); if(!enR&&T>=tCombQ1) demandeCT(c,310,82,64,Math.min(1.1,zoom(T,tCombQ1,.4)));
      if(enR){ const w=150,x0=3,v={4:t4r,5:t5r,3:t3r,6:t6r}; bandeCT(c,T,x0,634,3,6,w,v,k=>T>=t6r?(k===6?.7:0):T>=t3r?(k===3?.7:0):T>=t5r?(k===5?1:0):k===4&&T>=t4r?1:0);
        if(T<t3r) flecheCT(c,caseCT(x0,3,w,4),caseCT(x0,3,w,5),546,entreE(T,t5r-.5,t5r),{h:24}); else if(T<t6r) flecheCT(c,caseCT(x0,3,w,4),caseCT(x0,3,w,3),546,entreE(T,t3r,t3r+.5),{coul:'#868e96',h:24}); else flecheCT(c,caseCT(x0,3,w,4),caseCT(x0,3,w,6),546,entreE(T,t6r,t6r+.6),{coul:'#868e96',h:26}); }
      tab.maj(); return; }
    if(T>=s2){ scene1UP(c,T,{nb:7,tN:t7a,n1:7,n2:6,t2:t6c,v:{7:t7b,6:t6c},xa:7,xb:6,ajout:false}); if(T>=tEnf&&T<tEnleve-.2) { c.save(); c.translate(882,500); c.scale(1,1); enfantE(c,0,0,Math.min(1.05,zoom(T,tEnf,.4)),{k:3,bras:.7,T}); c.restore(); }; tab.maj(); return; }
    if(T>=s1){ scene1UP(c,T,{nb:6,tN:t5a,n1:5,n2:6,t2:t6b,v:{5:t5b,6:t6b},xa:5,xb:6,ajout:true}); tab.maj(); return; }
    /* l'accroche : la pâtisserie, Rose, deux gâteaux ; on ajoute une bougie, on en enlève une */
    patisserieUP(c,{yC:520}); SB=1.5; if(T>=tRose-.1) roseUP(c,528,640,1.1,{bras:.2}); comptoirUP(c,520);
    if(T>=tGat-.1){ const y1=gateauUP(c,130,520,410), y2=gateauUP(c,876,520,410,'#a5d8ff'), ua=douxE(entreE(T,tAjoute0-.1,tAjoute0+.8)), ue=douxE(entreE(T,tEnleve0-.1,tEnleve0+.8));
      for(let i=0;i<3;i++){ bougieUP(c,xB(130,82,4,i),y1,T,CB[i]); bougieUP(c,xB(876,82,4,i),y2,T,CB[i+4]); }
      if(ua>=1) bougieUP(c,xB(130,82,4,3),y1,T,CB[3]); else if(ua>0) mainBougieUP(c,xB(130,82,4,3),y1-120*(1-ua),T,CB[3]);
      if(ue<=0) bougieUP(c,xB(876,82,4,3),y2,T,CB[7]); else if(ue<1) mainBougieUP(c,xB(876,82,4,3),y2-140*ue,T,CB[7]); }
    tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`🕯️ …${NBSP}?`,[tCombQ1,tCombQ1+.6]),pause:phraseCT('✋',[mq1('Montre-le')]),
      choix:[[mainsSvgGS(5),mq1('cinq')],[mainsSvgGS(3),mq1('trois')],[mainsSvgGS(6),mq1('six')]],reponse:phraseCT('4 → 5',[t4r,t5r,t5r])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`🕯️ …${NBSP}?`,[tCombQ2,tCombQ2+.6]),pause:phraseCT('✋',[mq2('Montre-le')]),
      choix:[[mainsSvgGS(9),mq2('neuf')],[mainsSvgGS(7),mq2('sept')],[mainsSvgGS(6),mq2('six')]],reponse:phraseCT('8 → 7',[t8r,t7r,t7r])})];
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  miniPaysageE(outils,s2+6,`Une bougie<br>de plus${NBSP}!<div style="font-size:150px;margin-top:10px">🎂🕯️</div>`);
  return { clips,FIN,titre:'Les bougies de la pâtissière',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer:(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } /* cadrage rapproché */ } };
};
