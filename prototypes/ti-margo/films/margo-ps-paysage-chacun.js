/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 10 : « Le bus » (micro ps_comparer_chacun), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§9). Un siège pour chacun ; s'il reste quelqu'un debout, il n'y a pas assez de sièges.
   Mot nouveau : chacun. Aucun nombre n'est dit. Passagers sans nom (une dame au chapeau, un monsieur, une petite fille, un facteur…).
   Question : dans quel bus chacun a un siège ? → le bus JAUNE, à gauche. 12 s de silence.
   ============================================================ */
FILMS['chacun']=function(outils){
  const DUR={'00-accroche':8.089,'01-chacun':10.747,'02-debout':14.104,'03-question':10.323,'03b-reponse':14.322,'04-jeu':13.258};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {FIN,fond,dev,m}=K, [acc,ch,de,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tOh=m0('Oh'), tSieges=m0('sièges');
  const m1=m('01-chacun'), t1=[m1('dame'),m1('monsieur'),m1('fille')], tCh1=m1('Chacun');
  const m2=m('02-debout'), tBus2=m2('bus'), t2=[m2('facteur'),m2('dame')], tGar=m2('garçon'), tPlus=m2('Plus'), tDeb=m2('debout');
  const mq=m('03-question'), tReg=mq('Regarde'), tJq=mq('jaune'), tVq=mq('vert');
  const mr=m('03b-reponse'), tJ=mr('jaune'), tr=[mr('dame',1),mr('monsieur')], tChR=mr('Chacun'), tVert=mr('vert'), tDebR=mr('debout');
  const mj=m('04-jeu'), tCous=mj('coussin',1), tChaise=mj('chaise'), tChac=mj('chacune'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    nuagePS(c,420,120,1.1,'#f8fbff'); nuagePS(c,1500,90,1.2,'#eef6fc');
    /* les maisons au fond, pâles */
    for(const [x,w,h,co] of [[0,360,420,'#ffd8a8'],[380,300,500,'#d0bfff'],[700,380,380,'#b2f2bb'],[1100,320,460,'#ffc9c9'],[1440,480,400,'#ffec99']]){ c.fillStyle=co; c.fillRect(x,760-h,w,h);
      c.fillStyle='rgba(255,255,255,.7)'; for(let wx=x+40;wx<x+w-60;wx+=110) for(let wy=760-h+50;wy<700;wy+=120) c.fillRect(wx,wy,60,70); }
    /* le trottoir et la route */
    c.fillStyle='#ced4da'; c.fillRect(0,760,1920,60); c.fillStyle='#adb5bd'; c.fillRect(0,815,1920,10);
    g=c.createLinearGradient(0,825,0,1080); g.addColorStop(0,'#6c757d'); g.addColorStop(1,'#495057'); c.fillStyle=g; c.fillRect(0,825,1920,255);
    c.fillStyle='#f8f9fa'; for(let x=40;x<1920;x+=260) c.fillRect(x,1010,150,16);
    /* l'arrêt de bus : le poteau, le panneau (un dessin de bus), le banc */
    c.fillStyle='#868e96'; c.fillRect(548,330,16,500); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=5; c.beginPath(); c.roundRect(486,260,140,110,18); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.roundRect(506,288,100,48,10); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(516,296,24,18); c.fillRect(548,296,24,18); c.fillRect(580,296,18,18); c.fillStyle='#fff'; for(const x of [524,588]){ c.beginPath(); c.arc(x,342,10,0,7); c.fill(); } }

  /* un passager : tête en (x, y), rayon R ; debout = tout le corps */
  const LOOK={chapeau:['#f1c27d','#e64980','#7a4a2a'],monsieur:['#c68642','#495057','#212529'],fille:['#e0ac69','#f783ac','#7a4a2a'],facteur:['#8d5524','#1c7ed6','#212529'],dame:['#f1c27d','#40c057','#212529'],garcon:['#c68642','#fd7e14','#343a40'],dame2:['#8d5524','#7950f2','#212529']};
  function passagerPS(c,x,y,R,type,debout=false){ const [peau,coul,chev]=LOOK[type]; c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3;
    if(debout){ c.fillStyle='#1c3d7a'; c.fillRect(x-R*.75,y+R*3.7,R*.6,R*2.6); c.fillRect(x+R*.15,y+R*3.7,R*.6,R*2.6); }
    c.fillStyle=coul; c.beginPath(); c.roundRect(x-R*1.25,y+R*.85,R*2.5,R*3.1,[R*.9,R*.9,R*.3,R*.3]); c.fill(); c.stroke();
    if(type==='facteur'){ c.strokeStyle='#ffd43b'; c.lineWidth=R*.22; c.beginPath(); c.moveTo(x-R*1,y+R*1); c.lineTo(x+R*1,y+R*3.4); c.stroke(); c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; }
    if(type==='garcon'){ c.fillStyle='rgba(255,255,255,.6)'; for(let k=0;k<3;k++) c.fillRect(x-R*1.2,y+R*(1.5+k*.8),R*2.4,R*.25); }
    /* un bras levé (debout, il tient la barre) */
    if(debout){ c.strokeStyle=coul; c.lineWidth=R*.5; c.lineCap='round'; c.beginPath(); c.moveTo(x+R*.9,y+R*1.3); c.lineTo(x+R*1.5,y-R*1.2); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(x+R*1.5,y-R*1.3,R*.3,0,7); c.fill(); }
    if(type==='chapeau'||type==='dame'||type==='dame2'||type==='fille'){ c.fillStyle=chev; c.beginPath(); c.ellipse(x,y+R*.4,R*1.15,R*1.3,0,Math.PI,0); c.lineTo(x+R*1.15,y+R*1.2); c.lineTo(x-R*1.15,y+R*1.2); c.closePath(); c.fill(); }
    c.fillStyle=peau; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
    c.fillStyle=chev; if(type==='monsieur'||type==='garcon'||type==='facteur'){ c.beginPath(); c.arc(x,y-R*.15,R*1.02,Math.PI*1.05,Math.PI*1.95); c.fill(); } else { c.beginPath(); c.arc(x,y-R*.2,R*1.02,Math.PI,Math.PI*2); c.fill(); }
    if(type==='fille') for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*R*1.25,y-R*.1,R*.38,0,7); c.fill(); }
    c.fillStyle='#212529'; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*R*.38,y,R*.12,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=Math.max(2,R*.08); c.beginPath(); c.arc(x,y+R*.25,R*.35,.3,Math.PI-.3); c.stroke();
    if(type==='monsieur'){ c.fillStyle='#212529'; c.beginPath(); c.ellipse(x,y+R*.42,R*.32,R*.1,0,0,7); c.fill(); }
    if(type==='chapeau'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y-R*.75,R*1.55,R*.3,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-R*.8,y-R*1.6,R*1.6,R*.9,R*.3); c.fill(); c.stroke(); }
    if(type==='facteur'){ c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(x-R*1,y-R*1.2,R*2,R*.7,R*.3); c.fill(); c.beginPath(); c.ellipse(x+R*.6,y-R*.55,R*.9,R*.18,0,0,7); c.fill(); } }

  /* un bus vu de côté : (x, yBas) le coin gauche en bas ; places = [{siege, p (type), z, debout, l}] ; ww, wh = une vitre */
  function busW(n,ww){ return n*(ww+16)+110; }
  const busTrace=(x,yBas,n,ww,wh)=>c=>c.roundRect(x-14,yBas-wh-250,busW(n,ww)+28,wh+250,48);
  function busPS(c,x,yBas,coul,bord,places,{ww=300,wh=280,rk=.15}={}){ const n=places.length, W=busW(n,ww), H=wh+200, yT=yBas-H-30;
    ombrePS(c,x+W/2,yBas+6,W*.55,26,.35); c.lineJoin='round';
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=8; c.beginPath(); c.roundRect(x,yT,W,H,40); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x+10,yT+wh+80,W-20,22);
    /* le pare-brise et le phare, à droite (l'avant) */
    c.fillStyle='#d0ebff'; c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); c.roundRect(x+W-80,yT+30,60,wh*.8,[10,24,10,10]); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x+W-30,yT+H-50,16,0,7); c.fill(); c.stroke();
    places.forEach((P,i)=>{ const wx=x+24+i*(ww+16), wy=yT+30; c.save(); c.beginPath(); c.roundRect(wx,wy,ww,wh,18); c.clip();
      c.fillStyle='#e7f5ff'; c.fillRect(wx,wy,ww,wh); if(P.l) lueurPS(c,wx+ww/2,wy+wh*.55,ww*.6,wh*.6,P.l);
      if(P.debout){ c.fillStyle='#adb5bd'; c.fillRect(wx+ww*.78,wy,10,wh); }
      if(P.siege){ c.fillStyle='#5f3dc4'; c.strokeStyle='#3b2391'; c.lineWidth=4; c.beginPath(); c.roundRect(wx+ww*.18,wy+wh*.42,ww*.64,wh*.7,16); c.fill(); c.stroke(); }
      if(P.p&&P.z>0){ c.globalAlpha=Math.min(1,P.z); const R=ww*rk, dy=(1-douxE(Math.min(1,P.z)))*wh*.5; passagerPS(c,wx+ww*(P.debout?.5:.5),wy+wh*(P.debout?.27:.4)+dy,R,P.p,P.debout); }
      c.restore(); c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); c.roundRect(wx,wy,ww,wh,18); c.stroke(); });
    for(const wx of [x+150,x+W-190]){ c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.arc(wx,yBas-24,56,0,7); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,yBas-24,20,0,7); c.fill(); } }

  /* une chaise de côté et son coussin (le jeu) */
  function chaisePS(c,x,yBas,coussin,l){ ombrePS(c,x,yBas,150,20,.3); c.fillStyle='#c98b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.lineJoin='round';
    for(const dx of [-110,90]){ c.beginPath(); c.roundRect(x+dx,yBas-220,20,220,6); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(x+90,yBas-520,22,320,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-130,yBas-240,262,34,10); c.fill(); c.stroke();
    if(coussin>0){ const k=douxE(Math.min(1,coussin)); lueurPS(c,x-10,yBas-290,180,110,l); c.save(); c.globalAlpha=Math.min(1,coussin*1.6); c.translate(0,-220*(1-k));
      c.fillStyle='#ff8787'; c.strokeStyle='#c92a2a'; c.lineWidth=7; c.beginPath(); c.roundRect(x-140,yBas-310,250,72,30); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.arc(x-15,yBas-274,12,0,7); c.fill(); c.restore(); } }

  const XB=640, YB=890;
  function dessiner(T){ K.debut();
    if(T>=jeu){ [880,1250,1620].forEach((x,i)=>{ const t=tCous-.9+i*.55; chaisePS(fond,x,960,entreE(T,t,t+.5),Math.max(luPS(T,t+.4,t+1.4),luPS(T,tChac-.2))); }); }
    else if(T>=q){ const enR=T>=r, z=i=>entreE(T,tReg-.4+i*.15,tReg+.2+i*.15);
      const ly=i=>enR?Math.max(luPS(T,tr[i]-.2,tChR-.3),luPS(T,tChR-.1,tVert-.3)):0;
      haloPS(fond,busTrace(530,900,2,170,270),enR?luPS(T,tChR-.1):0,{ep:34}); haloPS(fond,busTrace(1042,900,4,170,270),enR?luPS(T,tVert-.1):0,{pale:true});
      busPS(fond,530,900,'#ffd43b','#c99a06',[{siege:1,p:'chapeau',z:z(0),l:ly(0)},{siege:1,p:'monsieur',z:z(1),l:ly(1)}],{ww:170,wh:270,rk:.21});
      busPS(fond,1042,900,'#69db7c','#2b8a3e',[{siege:1,p:'facteur',z:z(2)},{siege:1,p:'fille',z:z(3)},{siege:1,p:'garcon',z:z(4)},{siege:0,debout:1,p:'dame2',z:z(5),l:enR?luPS(T,tDebR-.6):0}],{ww:170,wh:270,rk:.21}); }
    else if(T>=de){ const sortie=douxE(entreE(T,de,de+1.1)), arrivee=1-douxE(entreE(T,de+.5,tBus2));
      if(sortie<1) busPS(fond,XB+1400*sortie,YB,'#4dabf7','#1864ab',[0,1,2].map(i=>({siege:1,p:['chapeau','monsieur','fille'][i],z:1})));
      const lg=Math.max(luPS(T,tGar-.2,tPlus-.3),luPS(T,tDeb-.3));
      busPS(fond,XB+1400*arrivee,YB,'#ff6b6b','#c92a2a',[{siege:1,p:'facteur',z:entreE(T,t2[0]-.7,t2[0]),l:luPS(T,t2[0]-.1,t2[0]+1.3)},{siege:1,p:'dame',z:entreE(T,t2[1]-.7,t2[1]),l:luPS(T,t2[1]-.1,t2[1]+1.3)},{siege:0,debout:1,p:'garcon',z:entreE(T,tGar-.9,tGar-.1),l:lg}]); }
    else { const arr=1-douxE(entreE(T,tOh-1.6,tOh+.2)), ls=luPS(T,tSieges-.2,ch-.5);
      const pl=[0,1,2].map(i=>({siege:1,p:['chapeau','monsieur','fille'][i],z:T>=ch?entreE(T,t1[i]-.7,t1[i]):0,l:T>=ch?Math.max(luPS(T,t1[i]-.1,t1[i]+1.3),luPS(T,tCh1-.1)):ls}));
      if(T>=tOh-1.6) busPS(fond,XB+1400*arr,YB,'#4dabf7','#1864ab',pl); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(tCh1+.5,'Un siège<br>pour <span style="color:#d9480f">chacun</span> !',{y:22,fs:74,x:1080,w:800});
  const f=K.film({ titre:'Le bus', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(T>=q&&T<jeu?165:300); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<ch) T>=tOh?g.ouvre():g.montre();
      else if(T<de) T>=tCh1?g.fier():g.montre();
      else if(T<q) T>=tPlus&&T<tDeb?g.ouvre():g.montre();
      else if(T<r) T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tChR&&T<tVert?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
