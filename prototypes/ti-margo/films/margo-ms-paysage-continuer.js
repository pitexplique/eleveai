/* MOYENNE SECTION 03 « Le collier d'Engel » (ms_motif_continuer) : dire les couleurs pour continuer.
   Bleue, jaune (× 3) ; puis bleue, jaune, jaune (× 3), la dernière manque. Choix : jaune, rouge, bleue → la jaune, à gauche. */
FILMS['continuer']=function(outils){
  const K=kitMA(outils,{'00-accroche':6.474,'01-regle':13.632,'02-continuer':9.257,'03-question':18.984,'03b-reponse':17.956,'04-jeu':14.968}), {tab,q,r,j,A}=K;
  const BJ=['bleue','jaune'], MO=['bleue','jaune','jaune'], oc=k=>k%3===0?k/3+1:2*Math.floor(k/3)+(k%3);
  const m1=K.m('01-regle'), t1=[0,1,2,3,4,5].map(k=>m1(BJ[k%2],(k>>1)+1)), tB4=m1('bleue',4), tJ4=m1('jaune',4);
  const m2=K.m('02-continuer'), tApJ=m2('jaune'), tMB=m2('mets',1), tApB=m2('bleue',2), tMJ=m2('mets',2);
  const mq=K.m('03-question'), tq=[...Array(8).keys()].map(k=>mq(MO[k%3],oc(k))), tVient=mq('vient');
  const mr=K.m('03b-reponse'), tr=[...Array(9).keys()].map(k=>mr(MO[k%3],oc(k))), tPerle=mr('perle'), tFini=mr('fini'), tEngel=mr('Engel');
  const mj=K.m('04-jeu'), tO=[mj('livre',1),mj('chaussure',1),mj('livre',2),mj('chaussure',2)], tEt=mj('après');

  const fond=(c,fenetre=true)=>{ c.fillStyle='#eef4e4'; c.fillRect(-200,-200,1456,1120); if(!fenetre) return; c.fillStyle='#fff'; c.strokeStyle='#b08450'; c.lineWidth=12; c.beginPath(); c.roundRect(-40,20,330,250,8); c.fill(); c.fillStyle='#a9dcf5'; c.fillRect(-34,26,318,238); c.fillStyle='#cfeeb4'; c.fillRect(-34,200,318,64); c.stroke(); c.beginPath(); c.moveTo(125,20); c.lineTo(125,270); c.stroke(); };
  const table=(c,y)=>{ c.fillStyle='#d8a36c'; c.fillRect(-200,y,1456,900); c.fillStyle='#a9743d'; c.fillRect(-200,y,1456,12); };
  const fil=(c,x0,x1,y)=>{ c.strokeStyle='#6b4a2b'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.lineCap='butt'; };
  const bol=(c,x,y)=>{ c.strokeStyle='#5b6b74'; c.lineWidth=5; c.fillStyle='#8fb6c9'; c.beginPath(); c.ellipse(x,y,130,28,0,0,7); c.fill(); c.stroke(); [[-72,-4,'bleue'],[-26,-14,'jaune'],[24,-12,'bleue'],[70,-4,'jaune'],[-2,4,'jaune']].forEach(([a,b,n])=>perleMA(c,x+a,y+b,28,n)); c.strokeStyle='#5b6b74'; c.lineWidth=5; c.fillStyle='#b9d6e3'; c.beginPath(); c.moveTo(x-130,y); c.quadraticCurveTo(x,y+52,x+130,y); c.quadraticCurveTo(x+104,y+92,x+46,y+96); c.lineTo(x-46,y+96); c.quadraticCurveTo(x-104,y+92,x-130,y); c.fill(); c.stroke(); };
  /* le collier fini, autour du cou d'Engel */
  const collier=(c,x,yb,H)=>{ for(let k=0;k<9;k++){ const a=Math.PI*(.97-.94*k/8); perleMA(c,x+Math.cos(a)*H*.118,yb-H*.535+Math.sin(a)*H*.12,H*.026,MO[k%3]); } };
  const X1=k=>100+k*122, XQ=k=>96+k*108, dit=(T,t)=>lueurMA(T,t,t+.35,.15);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=j){ /* le jeu : un livre, une chaussure… et après ? */
      chambreMA(c,{sol:330}); engelMA(c,900,400,400,T,{ry:-.3,queue:1,salut:T>K.FIN-4.2?1:0},{devant:collier});
      tO.forEach((t,k)=>{ const z=zoom(T,t-.1,.35); if(z<=0) return; const x=100+k*205; k%2?chaussureMA(c,x,555,z*1.15,'#4dabf7'):livreMA(c,x,540,z*1.1,'#e8574b'); });
      if(T>=tEt-.2){ c.save(); haloMA(c,925,545,110,110,.8); c.setLineDash([16,13]); c.strokeStyle='#17452a'; c.lineWidth=7; c.beginPath(); c.roundRect(850,460,150,170,18); c.stroke(); c.restore(); }
      tab.maj(); return; }
    fond(c,T<q||T>=tFini-.5);
    if(T>=q){ const R=T>=r;
      if(R&&T>=tFini-.5){ /* Engel porte son collier */ const u=douxE(entreE(T,tFini-.5,tFini+.2)); engelMA(c,560,716+(1-u)*260,690,T,{content:.8*entreE(T,tEngel-1,tEngel-.4),queue:1},{devant:collier}); tab.maj(); return; }
      table(c,330); fil(c,0,1056,200); const uF=R?(T-tr[8]+.9)/.9:0;
      for(let k=0;k<8;k++){ const t=R?tr[k]:tq[k]; perleMA(c,XQ(k),200,49,MO[k%3],{lueur:dit(T,t),z:bondMA(T,t,.16,.6)}); }
      if(uF<1){ c.save(); haloMA(c,XQ(8),200,84,84,T>=tq[7]?.75:0); c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.arc(XQ(8),200,46,0,7); c.fill(); c.setLineDash([13,10]); c.strokeStyle='#17452a'; c.lineWidth=6; c.stroke(); c.restore(); }
      if(T>=tVient-1) ['jaune','rouge','bleue'].forEach((n,k)=>{ const bon=k===0, l=R?entreE(T,tPerle-.3,tPerle+.3):0; choixMA(c,190+k*338,540,240,236,{lueur:bon?l:0,pale:bon?0:l},cc=>perleMA(cc,0,0,74,n)); });
      if(uF>0){ const p=volMA([190,540],[XQ(8),200],uF,60); perleMA(c,p[0],p[1],74-25*bornMA(uF),'jaune',{lueur:Math.max(dit(T,tr[8]),lueurMA(T,tPerle,tPerle+1))}); }
      tab.maj(); return; }
    /* le premier collier : bleue, jaune… et Engel qui regarde */
    engelMA(c,830,440,440,T,{ry:-.25,regX:.35,regY:-.2,queue:1}); table(c,385); fil(c,0,1056,480);
    const n1=T>=A['01-regle'], n2=T>=A['02-continuer']; bol(c,528,592);
    if(n1) for(let k=0;k<6;k++){ const z=zoom(T,A['01-regle']+.1+k*.12,.3), g=Math.max(dit(T,t1[k]),lueurMA(T,k%2?tJ4:tB4,(k%2?tJ4:tB4)+.5,.2),k===5?lueurMA(T,tApJ,tApJ+.5,.2):0); perleMA(c,X1(k),480,52,BJ[k%2],{lueur:g,z:z*bondMA(T,t1[k],.16,.6)}); }
    if(n2) [[6,tMB,'bleue'],[7,tMJ,'jaune']].forEach(([k,t,n])=>{ const u=(T-t+.2)/1; if(u<=0) return; const p=volMA([528,578],[X1(k),480],u,70); perleMA(c,p[0],p[1],30+22*bornMA(u),n,{lueur:lueurMA(T,t+.6,t+1.6)+(k===6?lueurMA(T,tApB,tApB+.5,.2):0)}); if(u<1.15) mainMA(c,p[0]+8,p[1]+26,.85); });
    tab.maj(); }
  miniMA(tVient+.5,'Quelle perle vient après ?');
  return filmMA(K,{dessiner,tFier:tPerle,cuts:[tFini-.5]}); };
