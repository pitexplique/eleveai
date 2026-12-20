/* MOYENNE SECTION 20 « Les dalles du jardin » (ms_rang_bande), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §3.
   Sur le chemin, les chiffres sont rangés dans l'ordre de la comptine ; pour trouver celui qui manque, je dis la comptine.
   Ti Margo peint 1, 2, 3 ; Engel dort sur la quatrième dalle ; 5, 6 ; Engel s'en va ; « après trois, je dis quatre ».
   Question : 1 2 3 4 _ 6 vers la cabane ; cartons rouge (2) à gauche, BLEU (5) au milieu, jaune (4) à droite → le bleu. 12 s de silence.
   Seul film du lot avec des chiffres écrits : chacun apparaît quand il est dit. */
FILMS['rang-bande']=function(){
  const DX=[700,918,1136,1354,1572,1790], DY=925, DW=186, DH=160;   /* (20/12, relecture 4) les dalles loin de la queue et du bord droit */
  const QX=[680,875,1070,1265,1460,1655], QY=650, QW=175, QH=145, CX=[800,1150,1500], CY=900, CART=[['#e03131',2],['#1c7ed6',5],['#fab005',4]];
  const K=kitMS({'00-accroche':10.701,'01-ordre':14.998,'02-manque':17.976,'03-question':14.714,'03b-reponse':17.612,'04-jeu':17.49},
    {jardin:decorJardin,cabane:decorCabane,chambre:decorChambre},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,ord,man]=K.t;
  const m0=K.m('00-accroche'), tDalles=m0('dalles'), tPeins0=m0('peins'), tOrdre0=m0('lordre');
  const m1=K.m('01-ordre'), tUn1=m1('un'), tDeux1=m1('deux'), tTrois1=m1('trois'), tEngel1=m1('engel'), tLoin=m1('loin'), tCinq1=m1('cinq'), tSix1=m1('six');
  const m2=K.m('02-manque'), tReveil=m2('reveille'), tVide=m2('vide'), tManque=m2('manque'), c2=[m2('un'),m2('deux'),m2('trois',1)], tQuatre2=m2('quatre',1), tPeins2=m2('peins');
  const mq=K.m('03-question'), tChemin=mq('chemin'), tManqueQ=mq('manque'), tQuel=mq('quel'), tCarton=mq('carton');
  const mr=K.m('03b-reponse'), cr=[mr('un'),mr('deux'),mr('trois'),mr('quatre',1)], tCinqR1=mr('cinq',1), tSixR=mr('six'), tCinqR2=mr('cinq',2), tCartonR=mr('carton'), tBleu=mr('bleu');
  const mj=K.m('04-jeu'), tFeuilles=mj('feuilles'), tOrdreJ=mj('lordre'), tSaute=mj('saute'), tBye=mj('bientot');
  /* l'instant où chaque chiffre est peint sur le premier chemin */
  const PEINT=[tUn1,tDeux1,tTrois1,tPeins2+.1,tCinq1,tSix1];

  /* ---------- décors ---------- */
  function ciel(c,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,h); }
  function pelouse(c,y){ const g=c.createLinearGradient(0,y,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,y,1920,1080-y);
    c.strokeStyle='#40c057'; c.lineWidth=4; for(let k=0;k<34;k++){ const x=30+(k*233)%1880, yy=y+60+(k*97)%(1000-y); c.beginPath(); c.moveTo(x-8,yy-12); c.lineTo(x,yy); c.lineTo(x+8,yy-12); c.stroke(); } }
  function fleurs(c,L){ for(const [x,y,k] of L){ c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+50); c.stroke(); c.fillStyle=k; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+Math.cos(a*1.26)*14,y+Math.sin(a*1.26)*14,11,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); } }
  function haie(c,y){ c.fillStyle='#2f9e44'; for(let x=0;x<1960;x+=90){ c.beginPath(); c.arc(x,y,70,Math.PI,0); c.fill(); } c.fillRect(0,y,1920,40); }
  function decorJardin(c){ ciel(c,520); nuageMS(c,800,120,.7); nuageMS(c,1500,255,.5); haie(c,520); pelouse(c,550); fleurs(c,[[620,600,'#f783ac'],[1875,600,'#ffa94d'],[1200,595,'#b197fc'],[780,610,'#f783ac'],[1500,600,'#74c0fc']]);   /* (relecture 4) nuage et fleurs hors des bandeaux de la miniature */
    /* le pot de peinture blanche, posé dans l'herbe */
    c.save(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(395,968,100,90,10); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(445,970,50,15,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(445,970,49,Math.PI,0); c.stroke(); c.restore(); }
  function decorCabane(c){ ciel(c,470); nuageMS(c,900,110,.6); haie(c,470); pelouse(c,500);
    /* la cabane de jardin, au bout du chemin */
    c.save(); c.lineJoin='round'; /* (20/12, relecture 4) la cabane entière dans l'image, au-dessus du bout du chemin */
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(1765,400,120,200,6); c.fill(); c.stroke();
    c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(1742,410); c.lineTo(1825,300); c.lineTo(1900,410); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(1795,470,60,130,6); c.fill(); c.stroke(); c.restore(); fleurs(c,[[1500,505,'#ffa94d'],[1830,800,'#f783ac']]); }
  function decorChambre(c){ chambreMS(c,{sol:600,fenetre:[1450,110,360,280]}); }

  /* ---------- une dalle de pierre ; n = son chiffre (u = la part peinte) ---------- */
  function dalle(c,x,y,w,h,{n=0,u=1,l=0,pale=0,pinceau=false}={}){ if(pale>0) haloMS(c,cc=>cc.roundRect(x-w/2,y-h/2,w,h,30),pale,{pale:true}); if(l>0){ lueurMS(c,x,y,w*.75,h*.8,l*.8); haloMS(c,cc=>cc.roundRect(x-w/2,y-h/2,w,h,30),l*.9,{ep:20}); }
    c.save(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-w/2,y-h/2+10,w,h,30); c.fill(); c.fillStyle='#7c858d'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,30); c.fill(); c.stroke();
    c.fillStyle='rgba(73,80,87,.35)'; for(const [a,b,rr] of [[-.3,-.2,9],[.32,.25,7],[.1,-.3,5]]){ c.beginPath(); c.arc(x+a*w,y+b*h,rr,0,7); c.fill(); } c.restore();
    if(n&&u>0){ const bout=chiffreCH(c,n,x,y,h*.74,'#fff',{u,ep:.17}); if(pinceau&&u<1&&bout) pinceauMS(c,...bout); } }
  function pinceauMS(c,x,y){ c.save(); c.translate(x,y); c.rotate(-.7); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-16,11,20,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.fillRect(-9,-50,18,22); c.strokeRect(-9,-50,18,22); c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-7,-150,14,102,6); c.fill(); c.stroke(); c.restore(); }
  /* Engel endormi en boule (blanc, contour ardoise, oreilles et nez vert nature, yeux fermés) ; (x, y) = le bas */
  function engelDort(c,x,y,T,l=0){ if(l>0) lueurMS(c,x,y-60,140,100,l); c.save(); c.translate(x,y); c.lineJoin='round'; const res=1+Math.sin(T*1.8)*.025;
    c.scale(1,res); c.fillStyle='#fff'; c.strokeStyle='#5c6f8a'; c.lineWidth=6;
    c.beginPath(); c.ellipse(0,-58,112,62,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(96,-30); c.quadraticCurveTo(70,6,-40,-6); c.quadraticCurveTo(-80,-10,-60,-26); c.stroke();
    for(const [a,b] of [[-62,-104],[-20,-118],[30,-114],[74,-96]]){ c.beginPath(); c.arc(a,b,20,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
    c.save(); c.translate(-70,-62); for(const d of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(d*30-10,-34); c.lineTo(d*44,-76); c.lineTo(d*44+16,-28); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#69a84f'; c.beginPath(); c.moveTo(d*32-2,-38); c.lineTo(d*42,-64); c.lineTo(d*44+8,-34); c.closePath(); c.fill(); }
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,0,58,48,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#3b4a63'; c.lineWidth=4; for(const d of [-1,1]){ c.beginPath(); c.arc(d*20,-4,11,.2,Math.PI-.2); c.stroke(); }
    c.fillStyle='#69a84f'; c.beginPath(); c.ellipse(0,12,8,6,0,0,7); c.fill(); c.restore();
    c.fillStyle='#5c6f8a'; c.font='bold 44px sans-serif'; const z=(T*.7)%1; c.globalAlpha=1-z; c.fillText('z',-40+z*30,-150-z*60); c.restore(); }
  /* un carton coloré, un chiffre découpé dedans */
  function carton(c,x,y,coul,n,{l=0,pale=0,a=1}={}){ if(pale>0) haloMS(c,cc=>cc.roundRect(x-115,y-100,230,200,26),pale,{pale:true}); if(l>0) lueurMS(c,x,y,150,140,l);
    c.save(); c.globalAlpha=a; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=7; c.beginPath(); c.roundRect(x-115,y-100,230,200,26); c.fill(); c.stroke(); chiffreCH(c,n,x,y,150,'#5c3a1e',{ep:.2,ombre:false}); c.restore(); }
  const nb=(T,L)=>L.filter(t=>T>=t-.15).length;

  function dessiner(T){
    if(T>=j){ K.debut('chambre');
      for(let k=0;k<6;k++){ const z=entreE(T,tFeuilles-.6+k*.18,tFeuilles+k*.18); if(z<=0) continue; const x=720+k*215, saut=tSaute+k*.35, l=Math.max(luMS(T,tOrdreJ-.3+k*.12,tOrdreJ+.7+k*.12)*.6,luMS(T,saut-.1,saut+.35,.2)*.9);
        if(l>0) lueurMS(fond,x,860,120,90,l); fond.save(); fond.globalAlpha=z; fond.fillStyle='#fff'; fond.strokeStyle='#adb5bd'; fond.lineWidth=5; fond.beginPath(); fond.roundRect(x-85,800,170,124,8); fond.fill(); fond.stroke();
        chiffreCH(fond,k+1,x,862,96,'#343a40',{ep:.16,ombre:false}); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ K.debut('jardin');
      for(let i=0;i<6;i++){ const t0=PEINT[i], u=entreE(T,t0-.05,t0+.85); let l=0;
        if(T<ord) l=luMS(T,tDalles-.3,tPeins0)*.45;
        else if(T<man){ if(i<3||i>3) l=T>=t0-.1&&T<t0+1.2?.9:0; if(i===4&&T>=tLoin-.4&&T<tCinq1) l=luMS(T,tLoin-.4)*.5; }
        else { if(i===3) l=Math.max(luMS(T,tVide-.3,tManque+.6)*.9,luMS(T,tQuatre2-.3)*1); if(i<3){ const n=nb(T,c2); if(i<n) l=i===n-1&&T<c2[i]+1.1?1:.35; if(T>=tQuatre2-.3) l=.35; } }
        dalle(fond,DX[i],DY,DW,DH,{n:i+1,u,l,pinceau:true}); }
      /* Engel : en boule sur la quatrième dalle, puis debout, et il s'en va */
      const ev=entreE(T,tReveil-.1,tReveil+.6);
      if(ev<1) engelDort(fond,DX[3],DY+44,T,luMS(T,tEngel1-.3,tLoin)*.8);
      if(ev>0){ const w=douxE(entreE(T,tReveil+.9,tReveil+2.8)), x=DX[3]+(2080-DX[3])*w; fond.save(); fond.globalAlpha=Math.min(ev,1-entreE(T,tReveil+2.3,tReveil+2.8)); if(fond.globalAlpha>0) engelMA(fond,x,DY+50,300,T,{ry:w>0?1.2:.3,saut:w>0?Math.abs(Math.sin(T*9))*.15:0}); fond.restore(); }
      if(T>=man&&T<tQuatre2+.8){ const n=nb(T,c2); if(n>0&&T<c2[n-1]+1.1) mainMA(dev,DX[n-1]+30,DY-40,1,1); }
      if(T<acc+4) ceintureMS(fond,1200,1010,.7);
      K.nuit(T); return; }
    /* le chemin de la cabane : 1 2 3 4 _ 6 */
    K.debut('cabane'); const R=T>=r, pose=R?douxE(entreE(T,tCartonR-.2,tBleu+.5)):0, peint=R?entreE(T,tBleu+.5,tBleu+1.3):0;
    for(let i=0;i<6;i++){ let l=0; if(R){ if(i<4){ const n=nb(T,cr); if(i<n) l=i===n-1&&T<cr[i]+1.1?1:.35; } if(i===4) l=Math.max(luMS(T,tCinqR1-.3,tSixR-.3)*.9,luMS(T,tCinqR2-.3)*1); if(i===5) l=luMS(T,tSixR-.3,tCinqR2-.3)*.9; }
      else if(i===4) l=luMS(T,tManqueQ-.3,tQuel)*.7;
      dalle(fond,QX[i],QY,QW,QH,{n:i===4?(peint>0?5:0):i+1,u:i===4?peint:1,l}); }
    CART.forEach(([co,n],i)=>{ let x=CX[i], y=CY, a=1, l=0, pale=!R?luMS(T,tQuel-.4)*.6:0;
      if(R&&i===1){ l=luMS(T,tCartonR-.4)*1; x=CX[1]+(QX[4]-CX[1])*pose; y=CY+(QY-CY)*pose; a=1-entreE(T,tBleu+1.3,tBleu+1.9); }
      if(a>0) carton(fond,x,y,co,n,{l,pale,a}); });
    K.nuit(T); }

  miniMS(tPeins2+1.4,'<span style="color:#e8590c">1 2 3 4 5 6</span> dans l\'ordre',{x:560,w:1320,y:24,fs:96,bas:290,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<ord) T<tDalles-.3?g.ouvre():(T<tPeins0-.3?g.montre():g.fier());
      else if(T<man) T<tEngel1-.3?g.regarde():(T<tLoin-.3?g.reflechit():g.regarde());
      else if(T<q) T<tVide-.3?g.regarde():(T<c2[0]-.3?g.reflechit():(T<tPeins2-.3?g.montre():g.fier()));
      else if(T<r) T<tQuel-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tCartonR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
