/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 15 : « Les marionnettes derrière le rideau » (notion « Composer les nombres »,
   micro gs_compo_decomposer), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-decomposer-paysage.json.
   Victor est marionnettiste : cinq marionnettes, j'en vois trois, deux sont cachées ; cinq, c'est aussi quatre et un.
   Q1 : six marionnettes, j'en vois quatre ? A 2, B 4, C 3 → A. Q2 : huit chapeaux, cinq dans la malle rouge ? A 5, B 3, C 4 → B.
   Le nombre connu est sur le fronton (vert) ; le nombre qui grandit est dans la bulle bleue, à côté des doigts. Ce qui est caché ne se voit jamais avant la réponse.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 470).
   ============================================================ */
FILMS['decomposer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.585,'01-cachees':22.43,'02-ouvrir':14.3,'03-question':18.865,'03b-reponse':19.29,'04-question':19.675,'04b-reponse':21.52,'05-appris':13.135,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-cachees':1.2,'02-ouvrir':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tVic=m0('Victor'), tMar0=m0('marionnettes'), tPar0=m0('parler'), tComb0=m0('combien');
  const m1=m('01-cachees'), t5=m1('cinq'), tFerme=m1('ferme'), tVois=m1('trois'), tCach1=m1('Combien'), tPars=m1('trois',2), t3=m1('Trois',3), t4=m1('quatre'), t5b=m1('cinq',2), tLeve=m1('levé');
  const m2=m('02-ouvrir'), tOuvre=m2('ouvre'), tDeux=m2('Deux'), tC5=m2('Cinq'), tC3=m2('trois'), tC2=m2('deux',2), tSi=m2('si'), tV4=m2('quatre'), tUne=m2('une'), tD5=m2('Cinq',2), tD4=m2('quatre',2), tD1=m2('un');
  const mq1=m('03-question'), t6q=mq1('six'), tVq=mq1('quatre'), tCombQ1=mq1('Combien');
  const mr1=m('03b-reponse'), R1=[mr1('Quatre'),mr1('cinq'),mr1('six')], tOuvR=mr1('Deux'), tS6=mr1('Six',2), tS4=mr1('quatre',2), tS2=mr1('deux',2), tCelles=mr1('Quatre',3), tAvec=mr1('avec'), tTrois=mr1('trois'), tSept=mr1('sept');
  const mq2=m('04-question'), t8q=mq2('huit'), tMalles=mq2('malles'), tRouge=mq2('cinq'), tCombQ2=mq2('Combien');
  const mr2=m('04b-reponse'), R2=[mr2('Cinq'),mr2('six'),mr2('sept'),mr2('huit')], tOuvB=mr2('trois'), tH8=mr2('Huit',2), tH5=mr2('cinq',2), tH3=mr2('trois',2), tCR=mr2('Cinq',3), tAvec2=mr2('avec'), tQ9=mr2('quatre'), tNeuf=mr2('neuf');
  const mA=m('05-appris'), tA1=mA('caché'), tA2=mA('lève'), tA3=mA('nombre'), tA4=mA('Mes');
  const finTitre=m0('chez')-.1;

  /* ---------- dessins locaux (suffixe DE) ---------- */
  function etabliDE(c,yE){ c.fillStyle='#c08552'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-200,yE,1456,26,6); c.fill(); c.stroke(); c.fillStyle='#a9713a'; c.fillRect(-200,yE+26,1456,500); }
  function atelierDE(c,{yE=600,deco=true}={}){ c.fillStyle='#fff3e0'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='#ffe0b2'; c.lineWidth=3; for(let x=-160;x<1240;x+=80){ c.beginPath(); c.moveTo(x,-200); c.lineTo(x,yE); c.stroke(); }
    if(deco){ /* les bouts de tissu et la colle sur une étagère */ c.fillStyle='#a9713a'; c.fillRect(-200,170,470,16); c.fillRect(800,170,500,16); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; [['#4dabf7',30],['#ff8787',104],['#ffd43b',178],['#69db7c',850],['#b197fc',924]].forEach(([k,x])=>{ c.fillStyle=k; c.beginPath(); c.roundRect(x-30,130,60,40,10); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-18,150,9,0,7); c.fill(); });
      c.fillStyle='#fff'; c.beginPath(); c.roundRect(990,116,34,54,6); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(994,116); c.lineTo(1020,116); c.lineTo(1007,90); c.closePath(); c.fill(); c.stroke(); }
    etabliDE(c,yE); }
  const COL=[['#4dabf7','#ffd43b','#f1c27d'],['#f783ac','#845ef7','#8d5524'],['#69db7c','#e8590c','#ffe0bd'],['#ffa94d','#1c7ed6','#c68642'],['#b197fc','#f03e3e','#f1c27d'],['#ffe066','#2f9e44','#8d5524']];
  /* un petit chapeau : (x, yBas) = le bord ; pointu, melon ou couronne */
  function chapeauDE(c,x,yBas,s,k){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle=COL[k%6][1]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); if(k%3===0){ c.moveTo(-30,0); c.lineTo(0,-58); c.lineTo(30,0); c.closePath(); } else if(k%3===1){ c.moveTo(-28,0); c.quadraticCurveTo(-30,-46,0,-46); c.quadraticCurveTo(30,-46,28,0); c.closePath(); } else { c.moveTo(-28,0); c.lineTo(-32,-44); c.lineTo(-14,-22); c.lineTo(0,-50); c.lineTo(14,-22); c.lineTo(32,-44); c.lineTo(28,0); c.closePath(); } c.fill(); c.stroke();
    if(k%3<2){ c.beginPath(); c.ellipse(0,0,40,8,0,0,7); c.fill(); c.stroke(); } if(k%3===0){ c.fillStyle='#fff'; c.beginPath(); c.arc(0,-60,8,0,7); c.fill(); c.stroke(); } c.restore(); }
  /* une marionnette : (x, yBas) = les pieds, ≈ 180 s de haut ; yFil = le haut des fils (rien si null) */
  function marioDE(c,x,yBas,s,k,{l=0,salut=0,T=0,yFil=null}={}){ const [robe,,peau]=COL[k%6]; haloCT(c,x,yBas-88*s,58*s,104*s,l); c.save(); c.translate(x,yBas); c.scale(s,s);
    if(yFil!==null){ const y=(yFil-yBas)/s; c.strokeStyle='rgba(134,142,150,.8)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,y); c.lineTo(0,-170); c.moveTo(-18,y); c.lineTo(-38,-70); c.moveTo(18,y); c.lineTo(salut?40:38,salut?-140:-70); c.stroke(); }
    c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-12,-40); c.lineTo(-13,-6); c.moveTo(12,-40); c.lineTo(13,-6); c.stroke(); c.fillStyle='#343a40'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*16,-4,12,6,0,0,7); c.fill(); }
    const a=salut?Math.sin(T*9)*7:0; c.strokeStyle=robe; c.lineWidth=11; c.beginPath(); c.moveTo(-16,-92); c.lineTo(-38,-66); c.moveTo(16,-92); c.lineTo(salut?40+a:38,salut?-128:-66); c.stroke(); c.lineCap='butt'; c.fillStyle=peau; c.beginPath(); c.arc(-39,-64,7,0,7); c.fill(); c.beginPath(); c.arc(salut?41+a:39,salut?-131:-64,7,0,7); c.fill();
    c.fillStyle=robe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-100); c.lineTo(18,-100); c.lineTo(32,-34); c.lineTo(-32,-34); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; for(const y of [-84,-66,-48]){ c.beginPath(); c.arc(0,y,4,0,7); c.fill(); }
    c.fillStyle=peau; c.beginPath(); c.arc(0,-126,26,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-9,-128,3.5,0,7); c.arc(9,-128,3.5,0,7); c.fill(); c.fillStyle='#f03e3e'; c.beginPath(); c.arc(0,-121,4.5,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-119,11,.3,Math.PI-.3); c.stroke();
    chapeauDE(c,0,-144,.72,k); c.restore(); }
  /* le théâtre de bois : de x0 à x1, scène en yS, haut en yH ; bord = l'abscisse où commence le rideau fermé ; tot = le nombre du fronton */
  function theatreDE(c,T,{x0,x1,yH,yS,xs,ys=null,yM=0,s,bord,tot=0,zT=1,lT=0,lum=()=>0,salut=()=>0}){ const W=x1-x0; c.fillStyle='#4a2c5e'; c.fillRect(x0,yH,W,yS-yH); c.fillStyle='rgba(255,243,191,.16)'; c.beginPath(); c.ellipse(x0+W/2,yS,W*.46,(yS-yH)*.8,0,Math.PI,0); c.fill();
    c.fillStyle='#d4a373'; c.fillRect(x0,yS-12,W,22); if(yM){ c.fillStyle='#b5834f'; c.fillRect(x0,yM,W,16); } xs.forEach((x,i)=>marioDE(c,x,ys?ys[i]:yS-2,s,i,{l:lum(i),salut:salut(i),T:T+i*.3,yFil:ys&&yM&&ys[i]>yM?yM+16:yH}));
    const pan=(a,b)=>{ if(b-a<4) return; c.fillStyle='#e03131'; c.fillRect(a,yH,b-a,yS-yH+6); c.strokeStyle='rgba(120,10,10,.5)'; c.lineWidth=5; const n=Math.max(2,Math.round((b-a)/34)); for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(a+(b-a)*k/n,yH); c.lineTo(a+(b-a)*k/n,yS+6); c.stroke(); } c.fillStyle='#ffd43b'; c.fillRect(a,yS-8,b-a,12); }; pan(x0,x0+W*.03); pan(Math.min(bord,x1-W*.03),x1);
    c.fillStyle='#a61e1e'; const g=Math.round(W/56), w=W/g; for(let k=0;k<g;k++){ c.beginPath(); c.arc(x0+w*(k+.5),yH,w/2,0,Math.PI); c.fill(); }
    c.strokeStyle='#7c4a1e'; c.lineWidth=4; c.fillStyle='#b5834f'; for(const x of [x0-16,x1-4]){ c.beginPath(); c.roundRect(x,yH-12,20,yS-yH+30,5); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(x0-26,yS+8,W+52,26,6); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x0-26,yH+4); c.lineTo(x0-26,yH-18); c.quadraticCurveTo(x0+W/2,yH-190,x1+26,yH-18); c.lineTo(x1+26,yH+4); c.closePath(); c.fill(); c.stroke();
    if(tot) bulleNbGS(c,x0+W/2,yH-50,tot,{r:44,z:zT,lueur:lT,coul:'#2f9e44'}); }
  function victorDE(c,x,yBas,s){ personneGS(c,x,yBas,s,{haut:'#845ef7',tablier:false,chapeau:true,peau:'#f1c27d',bras:1}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e8590c'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-382,76,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-40,-424,80,30,14); c.fill(); c.beginPath(); c.arc(0,-428,9,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(-34,-286); c.lineTo(34,-286); c.lineTo(0,-250); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const mainDE=(c,x,y,s,n,l=0,coul='#1c7ed6')=>mainLeveeE(c,x,y,s,n,coul,{lueur:l});
  /* une malle : (x, yBas), largeur w ; u = 0 fermée → 1 ouverte ; n chapeaux dedans */
  function malleDE(c,x,yBas,w,coul,u,n,{l=0,k0=0}={}){ const h=w*.52, y=yBas-h; haloCT(c,x,yBas-h*.9,w*.6,h*1.3,l); c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.fillStyle=coul;
    if(u>.05){ const H=h*1.36*u; c.beginPath(); c.roundRect(x-w*.47,y-H,w*.94,H+14,[18,18,4,4]); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(x-w*.41,y-H+10,w*.82,H,10); c.fill();
      if(u>=.95){ const av=Math.min(3,n), ar=n-av, z=w/205; for(let i=0;i<ar;i++) chapeauDE(c,x+(i-(ar-1)/2)*72*z,y-76*z,z*.8,k0+i+3); for(let i=0;i<av;i++) chapeauDE(c,x+(i-(av-1)/2)*62*z,y-14*z,z*.8,k0+i); } c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y,w,h,8); c.fill(); c.stroke(); }
    else { c.beginPath(); c.roundRect(x-w/2,y,w,h,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w*.52,y-h*.34,w*1.04,h*.4,[24,24,6,6]); c.fill(); c.stroke(); }
    c.fillStyle='#ffd43b'; c.lineWidth=3; for(const g of [-.34,.34]) c.fillRect(x+g*w-7,y+4,14,h-8); c.beginPath(); c.roundRect(x-15,y+14,30,34,6); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y+30,5,0,7); c.fill(); }

  const X5=[19,177,335,493,651], X6=[84,326,84,326,582,582], Y6=[398,398,674,674,398,674];
  const bulleDE=(c,x,y,n,z,l,r=84)=>bulleNbGS(c,x,y,n,{r,z,lueur:l});
  const grandDE=(c,T,o)=>theatreDE(c,T,{x0:-52,x1:722,yH:160,yS:620,xs:X5,s:1.68,...o});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* le résumé : un seul grand théâtre, trois marionnettes visibles, deux cachées, et les doigts qui montent jusqu'à cinq */
      atelierDE(c,{yE:640,deco:false}); const X=414+308*douxE(entreE(T,tA4+.5,tA4+1.5));
      { grandDE(c,T,{bord:X,tot:5,zT:T>=tA3?Math.min(1.15,zoom(T,tA3,.4)):1,lT:T>=tA3?.9:0,lum:i=>T>=tA4+.8?(i>2?.9:0):T<tA2-.2&&T>=tA1+.8?(i<3?.8:0):0,salut:i=>i>2&&T>=tA4+1.2?1:0});
        if(T>=tA2-.2) mainDE(c,940,590,2.5,T>=tA3-.2?2:T>=tA2+.5?1:0,T>=tA4?.9:0); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2; const gl=enR?douxE(entreE(T,r2,r2+.7)):0, yB=650-150*gl, wM=350-60*gl; atelierDE(c,{yE:yB-4,deco:false});
      const n=enR?nbDitGS(T,R2):0, u=enR?douxE(entreE(T,tOuvB-.5,tOuvB+.2)):0;
      if(T>=t8q) bulleNbGS(c,321,106-32*gl,8,{r:100-38*gl,z:zoom(T,enR&&T>=tH8?tH8:enR?R2[3]:t8q,.4)||1,lueur:enR&&n===4&&T<tCR?1:0,coul:'#2f9e44'});
      if(!enR&&T<tMalles+.5){ const z=1-entreE(T,tMalles,tMalles+.5); if(T>=t8q) for(let i=0;i<8;i++) chapeauDE(c,14+(i%4)*200,i<4?430:640,2.3*z*Math.min(1,zoom(T,t8q+i*.06,.3)),i); }
      else { const l5=enR?(T>=tCR&&T<tAvec2||T>=tH5&&T<tH3?.9:0):(T>=tRouge&&T<tCombQ2?.6:0), l3=enR&&(T>=tH3&&T<tCR||T>=tOuvB&&T<tH8)?.8:0;
        malleDE(c,118,yB,wM,'#e03131',T>=tRouge-.5?1:0,5,{l:l5}); malleDE(c,524,yB,wM,'#1c7ed6',u,3,{l:l3,k0:2}); if(!enR&&T>=tCombQ2) demandeCT(c,536,290,92,Math.min(1.08,zoom(T,tCombQ2,.4))); }
      if(n&&T<tAvec2){ bulleDE(c,118,606,4+n,zoom(T,R2[n-1],.4),n===4?1:0,86); mainDE(c,524,668,1.2,n-1,n>1?.7:0); }
      if(enR&&T>=tAvec2){ if(T>=tNeuf) bulleNbGS(c,118,606,9,{r:86,z:zoom(T,tNeuf,.4),coul:'#868e96'}); if(T>=tQ9-.2) mainDE(c,524,668,1.2,4,0,'#868e96'); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, gl=enR?douxE(entreE(T,r1,r1+.7)):0, ech=1-.33*gl; atelierDE(c,{yE:694-222*gl,deco:false}); const n=enR?nbDitGS(T,R1):0, ouv=enR&&T>=tOuvR;
      const bord=enR?458+258*douxE(entreE(T,tOuvR-.5,tOuvR+.4)):716-258*douxE(entreE(T,tVq-1.6,tVq-.5));
      c.save(); c.translate(316,-6*gl); c.scale(ech,ech); c.translate(-316,0); theatreDE(c,T,{x0:-68,x1:700,yH:140,yS:676,xs:X6,ys:Y6,yM:400,s:1.34,bord,tot:T>=t6q?6:0,zT:zoom(T,enR&&T>=tS6?tS6:t6q,.4),lT:enR&&n===3&&T<tCelles?1:0,
        lum:i=>enR&&T>=tAvec?0:enR&&T>=tCelles?(i<4?.9:0):enR&&T>=tS2?(i>3?.9:0):enR&&T>=tS4?(i<4?.9:0):ouv&&T<tS6?(i>3?.9:0):!enR&&T>=tVq&&T<tVq+1.2&&i<4?.5:0, salut:i=>(!enR&&T<tVq-1.6)||(ouv&&i>3&&T<tS6)?1:0}); c.restore();
      if(!enR&&T>=tCombQ1) demandeCT(c,580,410,92,zoom(T,tCombQ1,.4));
      if(n&&T<tAvec){ bulleDE(c,118,598,3+n,zoom(T,R1[n-1],.4),n===3?1:0,92); mainDE(c,520,662,1.3,n-1,n>1?.7:0); }
      if(enR&&T>=tAvec){ if(T>=tSept) bulleNbGS(c,118,598,7,{r:92,z:zoom(T,tSept,.4),coul:'#868e96'}); if(T>=tTrois-.2) mainDE(c,520,662,1.3,3,0,'#868e96'); }
      tab.maj(); return; }
    if(T>=s2){ atelierDE(c,{yE:640,deco:false}); const X=T<tSi?414+308*douxE(entreE(T,tOuvre-.2,tOuvre+.8)):T<tD5-.5?722-150*douxE(entreE(T,tSi,tSi+.8)):572+150*douxE(entreE(T,tD5-.5,tD5+.3));
      const aut=T>=tSi;
      grandDE(c,T,{bord:X,tot:5,zT:T>=tD5?zoom(T,tD5,.4):T>=tC5?zoom(T,tC5,.4):1,lT:(T>=tC5&&T<tSi)||T>=tD5?.8:0,lum:i=>aut?(T>=tD1?(i===4?.9:0):T>=tD4?(i<4?.9:0):T>=tV4&&T<tUne?(i<4?.5:0):0):T>=tC2?(i>2?.9:0):T>=tC3?(i<3?.9:0):T>=tDeux&&T<tC5?(i>2?.9:0):0,salut:i=>!aut&&i>2&&T>=tOuvre+.5&&T<tC5||aut&&i===4&&T>=tD5?1:0});
      if(!aut){ if(T>=tC3) mainDE(c,866,574,1.65,3,T<tC2?.9:0); if(T>=tC2) mainDE(c,1030,574,1.65,2,.9); }
      else { if(T>=tV4&&T<tD5||T>=tD4) mainDE(c,866,574,1.65,4,T>=tD4&&T<tD1?.9:0); if(T>=tUne&&T<tD5||T>=tD1) mainDE(c,1030,574,1.65,1,.9); }
      tab.maj(); return; }
    if(T>=s1){ atelierDE(c,{yE:640,deco:false}); const X=722-308*douxE(entreE(T,tFerme-.1,tFerme+1.2)), n=T>=t5b?5:T>=t4?4:T>=t3?3:0;
      grandDE(c,T,{bord:X,tot:T>=t5?5:0,zT:zoom(T,t5,.4),lT:n===5?1:0,lum:i=>i<3&&(T>=tVois&&T<tCach1?.8:T>=tPars&&T<t4-.8?.6:0)||0,salut:()=>T<tFerme-.1?1:0});
      if(T>=tCach1&&T<tPars-.3) demandeCT(c,572,392,112,zoom(T,tCach1,.4));
      if(T>=tPars){ bulleDE(c,948,162,n||3,zoom(T,n===5?t5b:n===4?t4:n===3?t3:tPars,.4),n===5?1:0,98); mainDE(c,866,574,1.65,3); mainDE(c,1030,574,1.65,n>3?n-3:0,n>3?(T>=tLeve?1:.7):0); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, Victor, une marionnette à chaque main */
    atelierDE(c,{yE:600}); if(T>=tVic-.3) victorDE(c,528,740,1.15); etabliDE(c,600);
    chapeauDE(c,98,598,2,2); chapeauDE(c,268,598,2,0); chapeauDE(c,880,598,2,1);
    if(T>=tMar0-.4){ const p=T>=tPar0-.3&&T<tPar0+1.6, d=p?Math.sin(T*8)*10:0; for(const g of [0,1]) marioDE(c,g?634:422,598+(g?-d:d)*.6,.98,g,{yFil:440,salut:p?1:0,T}); }
    if(T>=tComb0) demandeCT(c,880,330,104,zoom(T,tComb0,.4));
    tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`🎭 …${NBSP}?`,[tCombQ1,tCombQ1+.6]),pause:phraseCT('✋',[mq1('Montre-le')]),
      choix:[[mainsSvgGS(2),mq1('deux')],[mainsSvgGS(4),mq1('quatre',2)],[mainsSvgGS(3),mq1('trois')]],reponse:phraseCT(`🎭${NBSP}${NBSP}2`,[tOuvR])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`🎩 …${NBSP}?`,[tCombQ2,tCombQ2+.6]),pause:phraseCT('✋',[mq2('Montre-le')]),
      choix:[[mainsSvgGS(5),mq2('cinq',2)],[mainsSvgGS(3),mq2('trois')],[mainsSvgGS(4),mq2('quatre')]],reponse:phraseCT(`🎩${NBSP}${NBSP}3`,[tOuvB])})];
  /* la miniature : trois marionnettes, et le rideau qui cache les autres */
  const marioM=(x,k)=>{ const [r,h,p]=COL[k]; return `<g transform="translate(${x} 440) scale(2)" stroke="#343a40" stroke-width="3"><path d="M0 -150 V-240 M-38 -66 V-240 M38 -66 V-240" stroke="#adb5bd" stroke-width="2"/><path d="M-12 -36 V-4 M12 -36 V-4" stroke-width="9" stroke-linecap="round"/><path d="M-16 -90 L-38 -64 M16 -90 L38 -64" stroke="${r}" stroke-width="12" stroke-linecap="round"/><path d="M-18 -100 H18 L32 -34 H-32 Z" fill="${r}"/><circle cy="-122" r="26" fill="${p}"/><g stroke="none" fill="#212529"><circle cx="-9" cy="-124" r="4"/><circle cx="9" cy="-124" r="4"/></g><path d="M-10 -112 Q0 -102 10 -112" fill="none"/><path d="${['M-22 -141 L0 -184 L22 -141 Z','M-24 -141 Q-24 -176 0 -176 Q24 -176 24 -141 Z','M-22 -141 L-25 -174 L-11 -158 L0 -180 L11 -158 L25 -174 L22 -141 Z'][k]}" fill="${h}"/></g>`; };
  miniPaysageGS(outils,tVois+.6,`Combien sont cachées${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="910" height="437" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#4a2c5e"/><defs><clipPath id="cth"><rect width="1000" height="480" rx="36"/></clipPath></defs><g clip-path="url(#cth)">${[0,1,2].map(i=>marioM(112+i*196,i)).join('')}<rect y="440" width="1000" height="40" fill="#b5834f"/><rect x="636" width="364" height="452" fill="#e03131"/><path d="M696 0 V452 M757 0 V452 M818 0 V452 M879 0 V452 M940 0 V452" stroke="#a61e1e" stroke-width="9"/><rect x="636" y="436" width="364" height="16" fill="#ffd43b"/></g><circle cx="818" cy="226" r="112" fill="#fff" stroke="#c2255c" stroke-width="12"/><text x="818" y="284" font-family="Segoe UI" font-weight="900" font-size="164" text-anchor="middle" fill="#c2255c">?</text></svg></div>`);
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ ; visible à gauche de la carte : x de -95 à 730 */
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les marionnettes derrière le rideau',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
