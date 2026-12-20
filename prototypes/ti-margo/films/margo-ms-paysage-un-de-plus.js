/* MOYENNE SECTION 15 « Le manège » (ms_quantite_un_de_plus), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §6.
   Un de plus, c'est le nombre que je dis juste après : quatre enfants (sans prénom) sur six chevaux de bois, un arrive (cinq), puis un autre (six).
   La carte de la main lève un doigt à chaque enfant. Question au petit train : trois enfants, un de plus monte ; cartes à points
   verte (5) à gauche, ORANGE (4) au milieu, violette (3) à droite → l'orange. 12 s de silence. */
FILMS['un-de-plus']=function(){
  const HX=[715,915,1115,1315,1515,1715], HY=700, PLAT=860, MC=1220, HABIT=[['#e03131','#f1c27d'],['#1c7ed6','#8d5524'],['#2f9e44','#e0ac69'],['#f08c00','#c68642'],['#c2255c','#f1c27d'],['#7048e8','#5c3a1e']];
  const WX=[880,1090,1300,1510], TRY=620, CX=[800,1240,1680], CY=840, CS=225;
  const K=kitMS({'00-accroche':9.843,'01-quatre':15.328,'02-cinq':16.006,'03-six':15.317,'04-question':15.334,'04b-reponse':13.519,'05-jeu':14.882},
    {fete:decorFete,gare:decorGare,salon:decorSalon},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,quatre,cinq,six]=K.t;
  const m0=K.m('00-accroche'), tManege0=m0('manege'), tChaque0=m0('chaque');
  const m1=K.m('01-quatre'), c1=[m1('un',1),m1('encore',1),m1('encore',2),m1('encore',3)], t4=m1('quatre',2);
  const m2=K.m('02-cinq'), tArrive=m2('arrive'), tMonte=m2('monte'), tPlus2=m2('plus'), t5=m2('cinq',1), tRecompte=m2('recompte'), tApres2=m2('apres'), t5b=m2('cinq',2);
  const m3=K.m('03-six'), tEnfant3=m3('enfant'), tPlus3=m3('plus'), t6=m3('six',1), t6b=m3('six',2), tChaque3=m3('chaque'), tParti=m3('parti');
  const mq=K.m('04-question'), tTrain=mq('train',1), tTrois=mq('trois'), tOhQ=mq('oh'), tPlusQ=mq('plus'), tCombien=mq('combien'), tCarte=mq('carte');
  const mr=K.m('04b-reponse'), tTroisR=mr('trois',1), tEncoreR=mr('encore'), tQuatreR=mr('quatre',1), tOrange=mr('orange'), tTchou=mr('tchou',1);
  const mj=K.m('05-jeu'), tDoudous=mj('doudous'), tAjoute=mj('ajoute'), tCombienJ=mj('combien'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorFete(c){ const g=c.createLinearGradient(0,0,0,940); g.addColorStop(0,'#3b5bdb'); g.addColorStop(1,'#9775fa'); c.fillStyle=g; c.fillRect(0,0,1920,940);
    c.fillStyle='rgba(255,255,255,.8)'; for(let k=0;k<26;k++){ c.beginPath(); c.arc((k*331)%1920,40+(k*97)%220,3,0,7); c.fill(); }
    c.fillStyle='#495057'; c.fillRect(0,920,1920,160); c.fillStyle='#343a40'; c.fillRect(0,920,1920,12);
    /* le manège : le toit rayé, le mât, la plate-forme */
    c.save(); c.lineJoin='round'; /* (20/12, relecture 4) toit plus bas (la phrase de la miniature ne le couvre plus), manège recentré (le cheval de droite loin du bord) */
    for(let k=0;k<12;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(MC,200); c.lineTo(MC-630+k*105,334); c.lineTo(MC-525+k*105,334); c.closePath(); c.fill(); }
    c.strokeStyle='#a61e4d'; c.lineWidth=6; c.beginPath(); c.moveTo(MC,200); c.lineTo(MC-630,334); c.lineTo(MC+630,334); c.closePath(); c.stroke();
    c.fillStyle='#ffd43b'; c.fillRect(MC-630,334,1260,34); c.fillStyle='#fff'; for(let x=MC-600;x<MC+620;x+=60){ c.beginPath(); c.arc(x,351,8,0,7); c.fill(); }
    c.fillStyle='#fab005'; c.beginPath(); c.arc(MC,190,18,0,7); c.fill();
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.ellipse(MC,PLAT+16,620,52,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(MC-634,PLAT+16,1268,28); c.restore(); }
  function decorGare(c){ decorFete(c); c.fillStyle='#4263eb'; c.fillRect(560,60,1360,800); const g=c.createLinearGradient(0,0,0,940); g.addColorStop(0,'#3b5bdb'); g.addColorStop(1,'#9775fa'); c.fillStyle=g; c.fillRect(0,0,1920,920);
    c.fillStyle='rgba(255,255,255,.8)'; for(let k=0;k<26;k++){ c.beginPath(); c.arc((k*331)%1920,40+(k*97)%220,3,0,7); c.fill(); }
    c.fillStyle='#e9ecef'; c.fillRect(610,TRY+30,1310,30); c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.moveTo(610,TRY+34); c.lineTo(1920,TRY+34); c.stroke();
    c.fillStyle='#495057'; c.fillRect(0,920,1920,160); }
  function decorSalon(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,800); c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,800); plancherMS(c,800);
    c.save(); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=8; c.beginPath(); c.roundRect(760,420,1020,260,40); c.fill(); c.stroke(); c.beginPath(); c.roundRect(700,600,1140,180,40); c.fill(); c.stroke();
    for(const x of [690,1800]){ c.beginPath(); c.roundRect(x,520,90,280,40); c.fill(); c.stroke(); } c.fillStyle='#1864ab'; for(const x of [780,1740]) c.fillRect(x,780,30,70); c.restore(); }

  /* ---------- un cheval de bois, de profil (tête à droite) : (x, y) = le milieu du dos ---------- */
  function cheval(c,x,y,k){ c.save(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#6c757d'; c.lineWidth=5;
    c.fillStyle='#fff'; for(const [a,b,ang] of [[-58,30,.5],[-36,30,-.2],[44,30,.35],[66,30,-.5]]){ c.save(); c.translate(a,b); c.rotate(ang); c.beginPath(); c.roundRect(-9,0,18,62,8); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(-9,54,18,10); c.fillStyle='#fff'; c.restore(); }
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,18,92,40,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(60,0); c.quadraticCurveTo(84,-46,96,-74); c.lineTo(128,-58); c.quadraticCurveTo(120,-24,90,22); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(118,-70,36,20,.45,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(112,-78,5,0,7); c.fill();
    c.fillStyle=HABIT[k][0]; c.beginPath(); c.moveTo(80,-60); c.quadraticCurveTo(90,-94,104,-88); c.quadraticCurveTo(96,-50,88,-20); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-88,6); c.quadraticCurveTo(-130,0,-120,60); c.quadraticCurveTo(-104,28,-86,26); c.closePath(); c.fill();
    c.fillStyle='#ffd43b'; c.strokeStyle='#a06a00'; c.beginPath(); c.roundRect(-40,-24,80,26,10); c.fill(); c.stroke(); c.restore(); }
  /* un enfant (sans prénom) : assis sur un dos en (x, y), ou debout (pieds en (x, y)) ; s = la taille */
  function enfant(c,x,y,k,{assis=true,l=0,s=1,pas=0}={}){ const [cl,peau]=HABIT[k], chev=['#212529','#7a4a2a','#343a40','#a0522d'][k%4]; if(l>0) lueurMS(c,x,y-(assis?110:190)*s,95*s,130*s,l);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5;
    if(assis){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-4,-14,30,90,13); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-4,66,44,22,10); c.fill(); c.stroke(); c.translate(0,-10); }
    else for(const d of [-1,1]){ c.save(); c.translate(d*18,-120); c.rotate(d*pas*.4); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-14,0,28,112,12); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-18+d*3,104,40,20,9); c.fill(); c.stroke(); c.restore(); }
    const b=assis?0:-110; c.fillStyle=cl; c.beginPath(); c.roundRect(-46,b-122,92,126,[30,30,10,10]); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(14,b-110,22,74,10); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(28,b-34,12,0,7); c.fill(); c.stroke();
    c.beginPath(); c.arc(0,b-166,44,0,7); c.fill(); c.stroke(); c.fillStyle=chev; c.beginPath(); c.arc(0,b-176,46,Math.PI*1.03,Math.PI*1.97); c.fill();
    c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*15,b-164,5,0,7); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,b-152,14,.25,Math.PI-.25); c.stroke(); c.restore(); }
  /* la carte de la main : n doigts (6 = une main et un doigt) */
  function carteMain(c,n,l,z){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); const w=n>5?380:260; carteMS(c,330,150,w,230,{lueur:l});
    if(n>5){ mainMS(c,260,250,1.15,5,'#51cf66',{lueur:l*.5}); mainMS(c,420,250,1.15,n-5,'#51cf66',{lueur:l*.5,index:true}); } else mainMS(c,330,250,1.15,n,'#51cf66',{lueur:l*.5,index:true}); c.restore(); }
  /* le petit train : la locomotive, quatre wagons ; dx = son avancée */
  function train(c,dx){ c.save(); c.translate(dx,0); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=6;
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(600,TRY-130,200,130,14); c.fill(); c.stroke(); c.beginPath(); c.roundRect(600,TRY-230,110,110,10); c.fill(); c.stroke(); c.fillStyle='#212529'; c.fillRect(740,TRY-200,34,72);
    c.fillStyle='#a5d8ff'; c.fillRect(618,TRY-212,74,56);
    WX.forEach((x,i)=>{ c.fillStyle=['#fab005','#2f9e44','#1c7ed6','#f08c00'][i]; c.beginPath(); c.roundRect(x-90,TRY-90,180,90,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-90,TRY-30); c.lineTo(x-114,TRY-30); c.stroke(); });
    c.fillStyle='#343a40'; for(const x of [640,760,...WX.flatMap(x=>[x-55,x+55])]){ c.beginPath(); c.arc(x,TRY+8,22,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x,TRY+8,8,0,7); c.fill(); c.fillStyle='#343a40'; } c.restore(); }
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('salon'); ['ours','lapin','elephant'].forEach((ty,k)=>{ const z=entreE(T,tDoudous-.5+k*.2,tDoudous+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; doudouMA(fond,880+k*270,640,1.5,ty,{lueur:luMS(T,tCombienJ-.3,tBye)*.5}); fond.restore(); } });
      const u=entreE(T,tAjoute-.3,tAjoute+.9); if(u>0){ const [x,y]=volMA([1900,800],[1690,640],u,120); doudouMA(fond,x,y,1.5,'chat',{lueur:luMS(T,tCombienJ-.3,tBye)*.5}); } K.nuit(T); return; }
    if(T<q){ K.debut('fete'); const tourne=T>=tParti-.3, bob=k=>tourne?Math.sin((T-tParti)*3+k*1.1)*22:0;
      /* qui est assis : 4 au début ; le 5e arrive en courant (« arrive ») et monte (« monte ») ; le 6e de même */
      const arr=[[tArrive-.6,tMonte+.1],[tEnfant3-.8,tPlus3-.3]];
      HX.forEach((x,k)=>{ const y=HY+bob(k); fond.save(); fond.fillStyle='#adb5bd'; fond.fillRect(x-7,368,14,PLAT-368); fond.restore(); cheval(fond,x,y,k);
        let l=0; if(T>=quatre&&T<cinq&&k<4){ const n=nb(T,c1); l=k<n?(k===n-1?Math.max(.4,lueurMA(T,c1[k]-.1,c1[k]+.8)):.35):0; if(T>=t4-.3) l=Math.max(l,luMS(T,t4-.3,cinq-.5)*.8); }
        if(T>=cinq&&T<six&&k===4) l=Math.max(luMS(T,tPlus2-.3,tRecompte),luMS(T,tApres2-.3)*.7); if(T>=six&&k===5) l=Math.max(luMS(T,tPlus3-.3,tChaque3-.3),luMS(T,t6b-.3,tChaque3)*.7);
        if(T>=six&&T>=tChaque3-.3) l=Math.max(l,luMS(T,tChaque3-.3,tParti)*.6);
        if(k<4) enfant(fond,x,y-22,k,{l});
        else { const [ta,tb]=arr[k-4]; if(T>=tb) enfant(fond,x,y-22,k,{l});
          else if(T>=ta){ const u=entreE(T,ta,tb-.5), v=entreE(T,tb-.5,tb), px=1990+(x+20-1990)*douxE(u); if(v<=0) enfant(dev,px,925,k,{assis:false,pas:Math.sin(T*12)*(u<1?1:0),s:.95}); else { const [a,b]=volMA([x+20,925],[x,y-22],v,90); enfant(dev,a,b,k,{assis:v>.6,s:.95}); } } } });
      /* le doigt qui compte, puis la carte de la main */
      if(T>=quatre&&T<cinq){ const n=nb(T,c1); if(n>0&&T<c1[n-1]+.9) mainMA(dev,HX[n-1]-14,HY-120,1,1); }
      const n=T<quatre?0:(T<cinq?nb(T,c1):(T<tPlus2-.1?4:(T<six?5:(T<tPlus3-.1?5:6))));
      carteMain(dev,n,Math.max(luMS(T,t4-.3,t4+1.2),luMS(T,t5-.3,t5+1.2),luMS(T,tApres2-.3,six-2.4),luMS(T,t6-.3,t6+1.2),luMS(T,t6b-.3,t6b+1.2)),T>=quatre?1:0);
      if(T<acc+4) ceintureMS(fond,1500,1010,.7);
      K.nuit(T); return; }
    /* le petit train de la fête */
    K.debut('gare'); const R=T>=r, dx=R?260*douxE(entreE(T,tTchou-.2,tTchou+2)):0;
    train(fond,dx);
    for(let i=0;i<3;i++) enfant(fond,WX[i]+dx,TRY-82,i,{s:.8,l:R?Math.max(luMS(T,tTroisR-.3,tEncoreR)*.8,luMS(T,tQuatreR-.3)*.6):luMS(T,tTrois-.3,tOhQ)*.7});
    /* le 4e : sur le quai, le pied levé ; il monte au « encore un » de la réponse */
    { const v=R?entreE(T,tEncoreR-.2,tEncoreR+.6):0, l=R?luMS(T,tEncoreR-.3)*.8:luMS(T,tPlusQ-.3,tCombien+1)*.7;
      if(v<=0){ enfant(fond,1730,TRY+44,3,{assis:false,s:.8,pas:T>=tPlusQ-.3?.5:0,l}); }
      else { const [a,b]=volMA([1730,TRY+44],[WX[3]+dx,TRY-82],v,110); enfant(fond,a,b,3,{assis:v>.6,s:.8,l}); } }
    [['vert',5],['orange',4],['violet',3]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===1?luMS(T,tOrange-.3):0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }


  miniMS(t5+.5,'Quatre, et <span style="color:#e8590c">un de plus</span> !',{x:600,w:1280,y:10,fs:78,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<quatre) T<tManege0-.3?g.ouvre():g.montre();
      else if(T<cinq) T<c1[0]-.3?g.reflechit():(T<t4-.2?g.regarde():g.fier());
      else if(T<six) T<tPlus2-.3?g.ouvre():(T<tRecompte-.3?g.montre():g.fier());
      else if(T<q) T<tParti-.3?g.montre():g.fier();
      else if(T<r) T<tCarte-.3?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tOrange-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
