/* MOYENNE SECTION 03 « Le collier d'Engel » (ms_motif_continuer), plein écran : dire les couleurs pour continuer.
   Le fil est tendu sur le mur, la table est au premier plan. Bleue, jaune (× 3) ; puis bleue, jaune, jaune (× 3), la dernière manque.
   Choix : jaune, rouge, bleue → la jaune, à gauche. Engel est neutre. */
FILMS['continuer']=function(){
  const FEN=[60,40,390,300];
  const K=kitMS({'00-accroche':6.474,'01-regle':13.632,'02-continuer':9.257,'03-question':18.984,'03b-reponse':17.956,'04-jeu':14.968},{
    piece:c=>{ c.fillStyle='#eef4e4'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(255,255,255,.45)'; for(let x=40;x<1920;x+=160) c.fillRect(x,0,80,700); plancherMS(c,700); fenetreMS(c,...FEN); },
    fete:c=>{ c.fillStyle='#eef4e4'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(255,255,255,.45)'; for(let x=40;x<1920;x+=160) c.fillRect(x,0,80,700); plancherMS(c,700); fenetreMS(c,...FEN); tapisMS(c,1120,930,700,120,'#dfeaf5','#7fa8c9'); },
    chambre:c=>{ chambreMS(c,{sol:600,fenetre:[560,60,340,310],etagere:[970,300]}); tapisMS(c,1220,880,690,180); } });
  const {fond,dev,q,r,j}=K, [acc,reg,con]=K.t;
  const BJ=['bleue','jaune'], MO=['bleue','jaune','jaune'], oc=k=>k%3===0?k/3+1:2*Math.floor(k/3)+(k%3);
  const m0=K.m('00-accroche'), tEng0=m0('dEngel'), tPrep=m0('prépare'), m1=K.m('01-regle'), t1=[0,1,2,3,4,5].map(k=>m1(BJ[k%2],(k>>1)+1)), tB4=m1('bleue',4), tJ4=m1('jaune',4);
  const m2=K.m('02-continuer'), tAl=m2('Alors'), tApJ=m2('jaune'), tMB=m2('mets',1), tApB=m2('bleue',2), tMJ=m2('mets',2);
  const mq=K.m('03-question'), tq=[...Array(8).keys()].map(k=>mq(MO[k%3],oc(k))), tVient=mq('vient');
  const mr=K.m('03b-reponse'), tr=[...Array(9).keys()].map(k=>mr(MO[k%3],oc(k))), tPerle=mr('perle'), tFini=mr('fini'), tEngel=mr('Engel');
  const mj=K.m('04-jeu'), tO=[mj('livre',1),mj('chaussure',1),mj('livre',2),mj('chaussure',2)], tEt=mj('après'), tBye=mj('bientôt');
  const tFete=tFini-.6;

  /* le fil, tendu entre deux clous ; pos = la place d'une perle (il pend un peu) */
  const pend=(x,x0,x1,y,f)=>y+f*4*(x-x0)*(x1-x)/((x1-x0)*(x1-x0));
  function fil(c,x0,x1,y,f){ c.strokeStyle='#6b4a2b'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); for(let i=0;i<=30;i++){ const x=x0+(x1-x0)*i/30; i?c.lineTo(x,pend(x,x0,x1,y,f)):c.moveTo(x,y); } c.stroke(); for(const x of [x0,x1]){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); c.stroke(); } }
  const F1=[540,1880,140,64], X1=k=>640+k*163, P1=k=>[X1(k),pend(X1(k),...F1)], FQ=[540,1880,150,60], XQ=k=>636+k*143, PQ=k=>[XQ(k),pend(XQ(k),...FQ)];
  const YT=800;
  function table(c){ const g=c.createLinearGradient(0,YT,0,1000); g.addColorStop(0,'#d8a468'); g.addColorStop(1,'#e6b97e'); c.fillStyle=g; c.fillRect(0,YT,1920,200); c.fillStyle='#b5793f'; c.fillRect(0,1000,1920,80); c.fillStyle='#8a5a2b'; c.fillRect(0,YT-5,1920,7); c.fillRect(0,998,1920,7); c.strokeStyle='rgba(138,90,43,.28)'; c.lineWidth=4; for(const y of [850,900,950]){ c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(600,y+10,1200,y-12,1920,y+4); c.stroke(); } }
  const BOL=[1640,852];
  function bol(c,x,y){ ombreMS(c,x,y+122,190,24); c.save(); c.translate(x,y); c.strokeStyle='#5b6b74'; c.lineWidth=6; c.fillStyle='#8fb6c9'; c.beginPath(); c.ellipse(0,0,180,38,0,0,7); c.fill(); c.stroke(); [[-104,-8,'bleue'],[-38,-22,'jaune'],[36,-18,'bleue'],[104,-8,'jaune'],[0,6,'jaune']].forEach(([a,b,n])=>perleMA(c,a,b,42,n)); c.strokeStyle='#5b6b74'; c.lineWidth=6; c.fillStyle='#b9d6e3'; c.beginPath(); c.moveTo(-180,0); c.quadraticCurveTo(0,70,180,0); c.quadraticCurveTo(146,116,64,126); c.lineTo(-64,126); c.quadraticCurveTo(-146,116,-180,0); c.fill(); c.stroke(); c.restore(); }
  /* une coupelle blanche avec une grosse perle */
  const XC=[800,1210,1620], YC=838;
  function coupelle(c,x,n,{lueur=0,pale=0,vide=false}={}){ const f=c=>c.ellipse(x,YC+92,162,46,0,0,7); ombreMS(c,x,YC+128,190,26); lueurMS(c,x,YC+10,230,190,lueur); c.fillStyle='#fff'; c.strokeStyle='#7c95a5'; c.lineWidth=6; c.beginPath(); f(c); c.fill(); c.stroke(); c.fillStyle='#e4f1f7'; c.beginPath(); c.ellipse(x,YC+86,112,26,0,0,7); c.fill(); if(!vide) perleMA(c,x,YC,104,n); }
  /* le collier fini, autour du cou d'Engel : (x, yPieds), taille */
  const collier=(c,x,yP,tl)=>{ const U=PPU_MS*tl; for(let k=0;k<9;k++){ const a=Math.PI*(.97-.94*k/8); perleMA(c,x+Math.cos(a)*U*.36,yP-U*1.56+Math.sin(a)*U*.36,U*.08,MO[k%3]); } };
  const dit=(T,t)=>lueurMA(T,t,t+.35,.15), engel=creerEngel();
  /* Ti Margo marche derrière la table jusqu'au bol, prend une perle, la lance vers le fil */
  const PAS=[[tAl+.1,tAl+2.5,1440]], PR=[tMB,tMJ];
  const BIG=[1180,985,1.5];

  function dessiner(T){
    if(T>=j){ /* le jeu : un livre, une chaussure… et après ? */
      K.debut('chambre'); const X=k=>720+k*252;
      tO.forEach((t,k)=>{ const z=zoom(T,t-.1,.35); if(z<=0) return; ombreMS(fond,X(k),975,130,20); k%2?chaussureMA(fond,X(k),918,z*1.6,'#4dabf7'):livreMA(fond,X(k),870,z*1.5,'#e8574b'); });
      if(T>=tEt-.2){ fond.save(); lueurMS(fond,X(4),870,150,160,.8); fond.setLineDash([22,17]); fond.strokeStyle='#17452a'; fond.lineWidth=9; fond.beginPath(); fond.roundRect(X(4)-100,755,200,220,24); fond.stroke(); fond.restore(); }
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r;
      if(R&&T>=tFete){ K.debut('fete'); lueurMS(fond,BIG[0],650,470,430,lueurMA(T,tFete+.2,j)*.75); collier(dev,...BIG); K.nuit(T); return; }
      K.debut('piece'); fil(fond,...FQ); table(dev); const uF=R?(T-tr[8]+.95)/.95:0;
      for(let k=0;k<8;k++){ const t=R?tr[k]:tq[k]; perleMA(fond,...PQ(k),66,MO[k%3],{lueur:dit(T,t),z:bondMA(T,t,.16,.6)}); }
      if(uF<1){ fond.save(); lueurMS(fond,...PQ(8),118,118,T>=tq[7]?.75:0); fond.fillStyle='rgba(255,255,255,.9)'; fond.beginPath(); fond.arc(...PQ(8),62,0,7); fond.fill(); fond.setLineDash([17,13]); fond.strokeStyle='#17452a'; fond.lineWidth=7; fond.stroke(); fond.restore(); }
      if(T>=tVient-1) ['jaune','rouge','bleue'].forEach((n,k)=>coupelle(dev,XC[k],n,{vide:k===0&&uF>0}));
      if(uF>0){ const p=volMA([XC[0],YC],PQ(8),uF,80); perleMA(dev,p[0],p[1],104-38*bornMA(uF),'jaune',{lueur:Math.max(dit(T,tr[8]),lueurMA(T,tPerle-.2,tFete))}); }
      K.nuit(T); return; }
    /* le premier collier : bleue, jaune… et Engel qui regarde */
    K.debut('piece'); fil(fond,...F1); table(dev); bol(dev,...BOL);
    for(let k=0;k<6;k++){ const z=zoom(T,tPrep-.2+k*.14,.3), n=T>=reg, g=n?Math.max(dit(T,t1[k]),lueurMA(T,k%2?tJ4:tB4,(k%2?tJ4:tB4)+.5,.2),k===5?lueurMA(T,tApJ,tApJ+.5,.2):0):0; perleMA(fond,...P1(k),76,BJ[k%2],{lueur:g,z:z*(n?bondMA(T,t1[k],.14,.6):1)}); }
    PR.forEach((t,i)=>{ if(T<t-.75) return; const u=(T-t)/.7, [hx,hy]=mainPxMS(), n=BJ[i]; if(u<0) perleMA(dev,hx+4,hy-40,50,n); else { const p=volMA([1640,430],P1(6+i),u,40); perleMA(u<1?dev:fond,p[0],p[1],50+26*bornMA(u),n,{lueur:lueurMA(T,t+.6,t+1.6)+(i===0?lueurMA(T,tApB,tApB+.5,.2):0)}); } });
    if(T<acc+6.4) ceintureMS(fond,1640,360,1.1);
    K.nuit(T); }

  miniMS(tVient+.6,'Quelle perle vient <span style="color:#d9480f">après</span> ?',{x:600,w:1270,y:330,fs:96,bas:20});
  return K.film({ cuts:[q,tFete,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); const aLa=T<q&&marcheMS(T,PAS); scene.x=X_MS(T<q?etapesMS(T,270,PAS):270); scene.ry=T<q?.18+.7*Math.sin(Math.PI*entreE(T,PAS[0][0],PAS[0][1])):.18; dessiner(T);
      engel.racine.visible=T<q||T>=tFete;
      if(T<q) poserEngelMS(engel,900,985,{taille:.95,z:1.1,ry:.1,regX:T<con?-.3:-.2,regY:T<con?.1:.35,queue:1,content:luMS(T,tEng0,reg-.6)});
      else if(T<j) poserEngelMS(engel,BIG[0],BIG[1],{taille:BIG[2],content:luMS(T,tEngel-1,1e9),queue:1});
      else poserEngelMS(engel,1640,730,{taille:.86,z:-1,ry:-.2,queue:1,salut:luMS(T,tBye-.2)});
      engel.maj(T);
      if(aLa) marcher(T,P);
      else if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<reg) T<tPrep-.3?g.ouvre():g.montre();
      else if(T<con) T<t1[0]-.5?g.ecoute():g.montre();
      else if(T<q){ if(T<PAS[0][1]) g.ouvre(); else { const i=PR.findIndex(t=>T<t+.25); if(i<0) g.fier(); else if(T<PR[i]-.6) g.vers(1600,812); else g.vers(1640,470); } }
      else if(T<r) T<tVient-1?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tr[0]-.3?g.ecoute():T<tPerle-.2?g.montre():T<tFete?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit?.(); P.jaw=.4; } } });
};
