/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 16 : « Les étagères de la potière » (notion « Composer les nombres »,
   micro gs_compo_cinq), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-cinq-paysage.json.
   Awa est potière : une étagère pleine, c'est cinq, comme une main ; sept, c'est cinq et deux.
   Q1 : étagère pleine et quatre tasses ? A 8, B 10, C 9 → C. Q2 : huit assiettes, cinq déjà données ? A 3, B 5, C 2 → A.
   L'étagère pleine (cinq places bien visibles) s'allume d'un coup : on ne la recompte pas.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 470).
   ============================================================ */
FILMS['cinq']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.135,'01-pleine':23.485,'02-depasse':17.41,'03-question':20.915,'03b-reponse':25.62,'04-question':20.91,'04b-reponse':24.03,'05-appris':14.315,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-pleine':1.2,'02-depasse':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tAwa=m0('Awa'), tBols=m0('bols'), tTasses=m0('tasses'), tCinq0=m0('cinq');
  const m1=m('01-pleine'), tPlaces=m1('places'), D1=[m1('Un'),m1('deux'),m1('trois'),m1('quatre'),m1('cinq',2)], tPleine=m1("L'étagère"), tC1=m1('cinq',3), tDoigts=m1('doigts');
  const m2=m('02-depasse'), tPose=m2('pose'), tJe=m2("l'étagère"), tSais=m2('cinq'), R2=[m2('Cinq',2),m2('six'),m2('sept')], tS7=m2('Sept',2), tS5=m2('cinq',3), tS2=m2('deux',2), tMains=m2('mains');
  const mq1=m('03-question'), tRange=mq1('range'), tHaut=mq1("L'étagère"), tQ4=mq1('quatre'), tCombQ1=mq1('Combien');
  const mr1=m('03b-reponse'), tEP=mr1("L'étagère"), R1=[mr1('cinq'),mr1('six'),mr1('sept'),mr1('huit'),mr1('neuf')], tN9=mr1('Neuf',2), tN5=mr1('cinq',2), tN4=mr1('quatre'), tDix=mr1('Pour'), tReste=mr1('reste');
  const mq2=m('04-question'), tCuis=mq2('cuisinier'), t8q=mq2('huit'), tDonne=mq2('donne'), tCombQ2=mq2('Combien');
  const mr2=m('04b-reponse'), RA=[mr2('Cinq'),mr2('six'),mr2('sept'),mr2('huit')], tLeve=mr2('trois'), tH8=mr2('huit',2), tH5=mr2('cinq',2), tH3=mr2('trois',2), tAv2=mr2('deux'), tAv7=mr2('sept',2), tAv5=mr2('cinq',3), tAv10=mr2('dix');
  const mA=m('05-appris'), tA5=mA('Cinq'), tAM=mA('main'), tA7=mA('Sept'), tA75=mA('cinq',3), tA72=mA('deux'), tA8=mA('Huit'), tA83=mA('trois');
  const finTitre=m0('dans')-.1;

  /* ---------- dessins locaux (suffixe CI) ---------- */
  function atelierCI(c,{ySol=620,table=false}={}){ c.fillStyle='#fdf0e0'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#f8e3c8'; for(let y=-40;y<ySol;y+=80) for(let x=-200+(y/80%2?60:0);x<1256;x+=120) c.fillRect(x,y,112,3);
    c.fillStyle=table?'#c08552':'#d9b99b'; c.fillRect(-200,ySol,1456,600); c.fillStyle=table?'#7c4a1e':'#b08968'; c.fillRect(-200,ySol,1456,10); }
  const TON=['#e8590c','#1c7ed6','#2f9e44','#e64980','#845ef7'];
  /* (x, yBas) = le dessous de l'objet, r = le demi-diamètre */
  function bolCI(c,x,yBas,r,k,l=0,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(z,z); haloCT(c,0,-r*.5,r*1.3,r*1.1,l); c.fillStyle=TON[k%5]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-r,-r*.95); c.quadraticCurveTo(-r*.9,-r*.1,-r*.4,-r*.1); c.lineTo(-r*.4,0); c.lineTo(r*.4,0); c.lineTo(r*.4,-r*.1); c.quadraticCurveTo(r*.9,-r*.1,r,-r*.95); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(0,-r*.95,r,r*.2,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.beginPath(); c.moveTo(-r*.72,-r*.5); c.quadraticCurveTo(0,-r*.3,r*.72,-r*.5); c.stroke(); c.restore(); }
  function tasseCI(c,x,yBas,r,k,l=0,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(z,z); haloCT(c,0,-r*.75,r*1.3,r*1.2,l); c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=r*.34; c.beginPath(); c.arc(r*.72,-r*.75,r*.36,-1.5,1.5); c.stroke(); c.strokeStyle=TON[k%5]; c.lineWidth=r*.2; c.beginPath(); c.arc(r*.72,-r*.75,r*.36,-1.6,1.6); c.stroke(); c.fillStyle=TON[k%5]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(-r*.72,-r*1.4,r*1.44,r*1.4,[4,4,r*.35,r*.35]); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(0,-r*1.4,r*.72,r*.16,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.8)'; for(const d of [-.36,0,.36]){ c.beginPath(); c.arc(d*r,-r*.62,r*.11,0,7); c.fill(); } c.restore(); }
  /* une étagère à cinq places : planche, quatre petites cloisons, un rond clair par place */
  function etagCI(c,x0,y,pas,h,{l=0,vide=-1,u=0}={}){ const w=pas*5; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*l})`; c.beginPath(); c.roundRect(x0-16,y-h-16,w+32,h+48,18); c.fill(); }
    c.fillStyle='#fffaf2'; c.globalAlpha=l>0?.55:1; c.fillRect(x0,y-h,w,h); c.globalAlpha=1; c.strokeStyle='#8a5a2b'; c.lineWidth=5; for(let k=0;k<=5;k++){ c.beginPath(); c.moveTo(x0+k*pas,y-h*(k%5?.55:1)); c.lineTo(x0+k*pas,y); c.stroke(); }
    for(let k=0;k<5;k++){ c.fillStyle='#ead2b4'; c.beginPath(); c.ellipse(x0+(k+.5)*pas,y-6,pas*.3,6,0,0,7); c.fill(); }
    c.fillStyle='#a9713a'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-12,y,w+24,20,5); c.fill(); c.stroke();
    if(vide>=0&&u>0){ c.save(); c.globalAlpha=u; c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.roundRect(x0+vide*pas+9,y-h+8,pas-18,h-14,14); c.stroke(); c.setLineDash([]); c.restore(); } }
  function assietteCI(c,x,y,r,l=0,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); haloCT(c,0,0,r*1.3,r*1.3,l); c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.arc(3,5,r,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.lineWidth=3; c.strokeStyle='#a5d8ff'; c.beginPath(); c.arc(0,0,r*.62,0,7); c.stroke(); c.fillStyle='#1c7ed6'; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.arc(Math.cos(a)*r*.8,Math.sin(a)*r*.8,r*.06,0,7); c.fill(); } c.restore(); }
  function awaCI(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#e8590c',tablier:false,cheveux:'#1b1208',peau:'#6f4320',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e9c79b'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-256,72,150,10); c.fill(); c.stroke(); c.fillStyle='#b5834f'; for(const [a,b,d] of [[-14,-190,9],[12,-160,12],[-6,-138,7]]){ c.beginPath(); c.arc(a,b,d,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(-46,-372,92,15,6); c.fill(); c.stroke(); for(const g of [-1,1]){ c.fillStyle='#b5834f'; c.beginPath(); c.arc(g*(62+30*bras),-190-70*bras,13,0,7); c.fill(); c.stroke(); } c.restore(); }
  /* le tour : un plateau rond sur son pied, un bol d'argile qui tourne */
  function tourCI(c,x,y,T){ c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-50,y,100,160,10); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,y,112,24,0,0,7); c.fill(); c.stroke(); c.fillStyle='#b5834f'; c.strokeStyle='#7c4a1e'; c.beginPath(); c.moveTo(x-62,y-74); c.quadraticCurveTo(x-56,y-4,x-28,y-2); c.lineTo(x+28,y-2); c.quadraticCurveTo(x+56,y-4,x+62,y-74); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x,y-74,62,14,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(255,232,204,.6)'; c.lineWidth=4; for(const k of [.3,.6]){ const d=Math.sin(T*8+k*5)*18; c.beginPath(); c.moveTo(x-40+d,y-74*k-6); c.lineTo(x+10+d,y-74*k-2); c.stroke(); } }
  function cuisinierCI(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#fff',tablier:false,chapeau:true,peau:'#f1c27d',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; for(const [dx,dy,r] of [[-34,-424,28],[34,-424,28],[0,-440,32]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,-420,32,0,7); c.fill(); c.beginPath(); c.roundRect(-76,-390,152,32,10); c.fillStyle='#fdf0e0'; c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-44,-414,88,48,6); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-26,-290); c.lineTo(26,-290); c.lineTo(0,-262); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#495057'; for(const y of [-236,-200,-164]) for(const g of [-14,14]){ c.beginPath(); c.arc(g,y,4,0,7); c.fill(); } c.restore(); }
  const mainCI=(c,x,y,s,n,l=0,droite=true,coul='#1c7ed6')=>mainLeveeE(c,x,y,s,n,coul,{lueur:l,droite});

  const GX=50, GP=128, PH=292, PB=540;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ atelierCI(c,{ySol:650}); const P=58, rang=(x0,y,n,l)=>{ for(let i=0;i<n;i++) bolCI(c,x0+(i+.5)*P,y-2,22,i,l); };
      if(T>=tA5-.2){ etagCI(c,24,420,P,84,{l:T<tA7?1:0}); rang(24,420,5); bulleNbGS(c,90,200,5,{r:62,z:zoom(T,tA5,.4),lueur:T<tA7?.8:0}); if(T>=tAM-.2) mainCI(c,232,282,1.1,5,T<tA7?.8:0); }
      if(T>=tA7-.3){ etagCI(c,384,420,P,84,{l:T>=tA75&&T<tA72?1:0}); rang(384,420,5); etagCI(c,384,560,P,84); rang(384,560,2,T>=tA72&&T<tA8?.9:0); bulleNbGS(c,529,200,7,{r:70,z:zoom(T,tA7,.4),lueur:T<tA8?.8:0}); }
      if(T>=tA8-.3){ mainCI(c,812,560,1.7,5,T<tA83?.8:0); if(T>=tA83-.2) mainCI(c,980,560,1.7,3,.8,false); else mainCI(c,980,560,1.7,0,0,false); bulleNbGS(c,896,200,8,{r:70,z:zoom(T,tA8,.4),lueur:.8}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, n=enR?nbDitGS(T,RA):0; atelierCI(c,{ySol:300,table:true});
      if(T>=tCuis-.3){ c.save(); c.beginPath(); c.rect(-200,-200,1456,500); c.clip(); cuisinierCI(c,110,410,.8,.2); c.restore(); }
      if(T>=t8q) bulleNbGS(c,300,140,8,{r:72,z:zoom(T,enR&&T>=tH8?tH8:t8q,.4),lueur:enR&&n===4&&T<tAv2?1:0,coul:'#2f9e44'});
      /* les assiettes : une rangée de cinq, puis celles qu'on ajoute */
      const XA=i=>58+(i%5)*88; for(let i=0;i<5;i++) assietteCI(c,XA(i),392,38,enR?(T<RA[1]-.8||T>=tH5&&T<tH3?.8:0):0,enR?1:T>=tDonne-.3+i*.14?zoom(T,tDonne-.3+i*.14,.3):0);
      for(let i=5;i<8;i++){ const t=RA[i-4]-.35; if(enR&&T>=t) assietteCI(c,XA(i),492,38,T>=tAv2?0:T>=tH3||T>=tLeve&&T<tH8?.9:T>=tH8?0:n===i-3?.9:.25,zoom(T,t,.4)); }
      if(!enR&&T>=tCombQ2) demandeCT(c,146,492,44,zoom(T,tCombQ2,.4));
      if(n){ const av=T>=tAv2; mainCI(c,232,682,1.02,5,!av&&(n===1||T>=tH5&&T<tH3)?.8:0,true,av?'#868e96':undefined); mainCI(c,372,682,1.02,T>=tAv5?5:av?2:n-1,!av&&n>1&&!(T>=tH5&&T<tH3)?.8:0,false,av?'#868e96':undefined);
        if(!av) bulleNbGS(c,84,630,4+n,{r:66,z:zoom(T,RA[n-1],.4),lueur:n===4?1:0}); else if(T>=tAv10) bulleNbGS(c,84,630,10,{r:66,z:zoom(T,tAv10,.4),coul:'#868e96'}); else if(T>=tAv7&&T<tAv5) bulleNbGS(c,84,630,7,{r:66,z:zoom(T,tAv7,.4),coul:'#868e96'}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, P=86, x0=20, n=enR?nbDitGS(T,R1):0; atelierCI(c,{ySol:540});
      const lH=enR?(T>=tEP&&T<R1[1]-.8||T>=tN5&&T<tN4?1:T<tN9?.35:0):T>=tHaut&&T<tQ4-1.5?.8:0; etagCI(c,x0,300,P,112,{l:lH});
      const dix=enR&&T>=tDix, cl=dix?.5+.5*Math.sin((T-tDix)*6):0; etagCI(c,x0,486,P,112,{vide:4,u:dix?Math.max(.55,cl):0});
      if(enR||T>=tRange) for(let i=0;i<5;i++) tasseCI(c,x0+(i+.5)*P,296,34,i,0,enR?1:zoom(T,tRange+i*.12,.3));
      if(enR||T>=tQ4-.5) for(let i=0;i<4;i++) tasseCI(c,x0+(i+.5)*P,482,34,i+1,enR?(T>=tDix?0:T>=tN4?.9:T>=tN9?0:n===i+2?.95:n>i+2?.25:0):0,enR?1:zoom(T,tQ4-.5+i*.12,.3));
      if(!enR&&T>=tCombQ1) demandeCT(c,235,100,62,zoom(T,tCombQ1,.4));
      if(n){ bulleNbGS(c,235,96,4+n,{r:74,z:zoom(T,T>=tN9?tN9:R1[n-1],.4),lueur:n===5&&T<tDix?1:0}); mainCI(c,160,676,1.06,5,n===1||T>=tN5&&T<tN4?.8:0); mainCI(c,316,676,1.06,n-1,n>1&&T<tDix&&!(T>=tN5&&T<tN4)?.8:0,false); }
      tab.maj(); return; }
    if(T>=s1){ const deux=T>=s2; atelierCI(c,{ySol:650}); const n=deux?nbDitGS(T,R2):nbDitGS(T,D1);
      const lH=deux?(T>=tJe-.2&&T<R2[1]-.8||T>=tS5&&T<tS2?1:T>=R2[1]-.8&&T<tS7?.35:0):T>=tPleine?1:0; etagCI(c,GX,PH,GP,150,{l:lH}); etagCI(c,GX,PB,GP,150);
      if(!deux&&T>=tPlaces-1.3&&T<D1[0]-1) for(let k=0;k<5;k++){ const l=T>=tPlaces-.7?1:Math.max(0,1-Math.abs(T-(tPlaces-1.3+k*.14))*4); haloCT(c,GX+(k+.5)*GP,PH-60,46,56,l*.9); }
      for(let i=0;i<5;i++){ const t=D1[i]-.5; if(!deux&&T<t) continue; const u=deux?1:douxE(entreE(T,t,D1[i])); bolCI(c,GX+(i+.5)*GP,PH-4-130*(1-u),46,i,!deux&&T<tPleine?(i===n-1?.95:.2):0); }
      if(deux) for(let i=0;i<2;i++){ const t=tPose-.5+i*.35, u=douxE(entreE(T,t,t+.5)); if(T>=t) bolCI(c,GX+(i+.5)*GP,PB-4-110*(1-u),46,i+2,T>=tS2&&T<tMains+3?.9:T>=tS7?0:n===i+2?.95:n>i+2?.25:0); }
      if(!deux){ if(n) bulleNbGS(c,880,150,n,{r:92,z:zoom(T,T>=tC1?tC1:D1[n-1],.4),lueur:n===5?1:0}); if(T>=tDoigts-.6) mainCI(c,880,600,1.8,5,1); }
      else { if(T>=tSais) bulleNbGS(c,880,150,n?4+n:5,{r:92,z:zoom(T,T>=tS7?tS7:n>1?R2[n-1]:tSais,.4),lueur:n===3?1:0}); if(T>=tSais-.2){ mainCI(c,800,560,1.55,5,n===1||T>=tS5&&T<tS2||T>=tMains-.5?.8:0); mainCI(c,968,560,1.55,Math.max(0,n-1),n>1&&!(T>=tS5&&T<tS2)?.8:0,false); } }
      tab.maj(); return; }
    /* l'accroche : l'atelier, les deux étagères vides, Awa et son tour */
    atelierCI(c,{ySol:600}); etagCI(c,600,250,78,100); etagCI(c,600,420,78,100); if(T>=tAwa-.3) awaCI(c,270,700,1.2,.1); tourCI(c,270,560,T);
    c.fillStyle='#8a5a2b'; c.fillRect(640,650,18,200); c.fillRect(1016,650,18,200); c.fillStyle='#a9713a'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(612,640,450,22,6); c.fill(); c.stroke();
    if(T>=tBols-.2){ bolCI(c,680,640,44,1,0,zoom(T,tBols-.2,.4)); bolCI(c,790,640,44,0,0,zoom(T,tBols,.4)); } if(T>=tTasses-.2){ tasseCI(c,895,640,38,2,0,zoom(T,tTasses-.2,.4)); tasseCI(c,990,640,38,4,0,zoom(T,tTasses,.4)); }
    if(T>=tCinq0) bulleNbGS(c,480,160,5,{r:76,z:zoom(T,tCinq0,.4),lueur:.8});
    tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:2,phrase:phraseCT(`☕ …${NBSP}?`,[tCombQ1,tCombQ1+.6]),pause:phraseCT('✋',[mq1('Montre-le')]),
      choix:[[mainsSvgGS(8),mq1('huit')],[mainsSvgGS(10),mq1('dix')],[mainsSvgGS(9),mq1('neuf')]],reponse:phraseCT(`☕${NBSP}${NBSP}9`,[R1[4]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:0,phrase:phraseCT(`🍽️ …${NBSP}?`,[tCombQ2,tCombQ2+.6]),pause:phraseCT('✋',[mq2('Lève')]),
      choix:[[mainsSvgGS(3),mq2('trois')],[mainsSvgGS(5),mq2('cinq',2)],[mainsSvgGS(2),mq2('deux')]],reponse:phraseCT(`🍽️${NBSP}${NBSP}3`,[tLeve])})];
  miniPaysageE(outils,tDoigts+.6,`Compter vite<br>avec 5${NBSP}!<div style="font-size:150px;margin-top:10px">🖐️🥣</div>`);
  return { clips,FIN,titre:'Les étagères de la potière',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer:jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f}) };
};
