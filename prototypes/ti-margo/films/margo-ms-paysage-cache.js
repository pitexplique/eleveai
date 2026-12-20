/* MOYENNE SECTION 36 « Le rang du potager » (ms_motif_cache), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §3.
   Pour trouver ce qui manque, je dis le motif depuis le début. Le rang : salade, tomate, salade, tomate, un trou, tomate → une salade.
   Question : le rang de fleurs rose, rose, blanche, rose, un trou, blanche ; trois pots : blanche à gauche, ROSE au milieu,
   bleue à droite → la rose. 12 s de silence. Ti Margo seul. */
FILMS['cache']=function(){
  const XR=k=>520+k*252, YR=1010, XF=k=>565+k*247, YF=600, XC=[820,1260,1700], YPOT=1010, ST=1.2, SS=1.05;
  const FL={rose:['#f783ac','#c2255c'],blanche:['#ffffff','#868e96'],bleue:['#4dabf7','#1864ab']};
  const RANG=['salade','tomate','salade','tomate',null,'tomate'], FLEURS=['rose','rose','blanche','rose',null,'blanche'], POTS=['blanche','rose','bleue'];
  const K=kitMS({'00-accroche':10.536,'01-dire':9.751,'02-trouver':17.634,'03-question':16.852,'03b-reponse':12.859,'04-jeu':19.338},
    {potager:c=>potager(c,false),fleurs:c=>potager(c,true),chambre:c=>{ chambreMS(c,{sol:600,fenetre:[560,60,340,310],etagere:[1380,300]}); tapisMS(c,1250,900,700,130); }},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,dire,trouv]=K.t;
  const m0=K.m('00-accroche'), tJardine=m0('jardine'), tRang0=m0('rang'), tTrou0=m0('trou'), tIci0=m0('ici');
  const m1=K.m('01-dire'), t1=[m1('salade',1),m1('tomate',1),m1('salade',2),m1('tomate',2)], tIci1=m1('ici');
  const m2=K.m('02-trouver'), tTom2=m2('tomate',1), tVient=m2('salade',1), tPlante2=m2('salade',2), t2=[...Array(6).keys()].map(k=>m2(k%2?'tomate':'salade',(k>>1)+(k%2?2:3))), tBon=m2('bon');
  const mq=K.m('03-question'), tVoici=mq('voici'), tq=[mq('rose',1),mq('rose',2),mq('blanche'),mq('rose',3)], tQuelle=mq('quelle'), tTrouQ=mq('trou'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), tr=[mr('rose',1),mr('rose',2),mr('blanche',1),mr('rose',3),mr('rose',4),mr('blanche',2)], tRoseR=mr('rose',5), tPlanteR=mr('plante');
  const mj=K.m('04-jeu'), tO=[mj('chaussure',1),mj('chaussette',1),mj('chaussure',2),mj('chaussette',2)], tEnleve=mj('enleve'), tManque=mj('manque'), tBye=mj('bientot');

  /* ---------- le potager : le ciel, la haie, l'herbe, la planche de terre (haute pour les fleurs, basse pour les légumes) ---------- */
  function potager(c,fleurs){ const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,560);
    nuageMS(c,430,140,.9); nuageMS(c,1250,100,.75); c.fillStyle='#ffe066'; c.beginPath(); c.arc(130,100,58,0,7); c.fill();
    c.fillStyle='#2f9e44'; for(let x=-40;x<1980;x+=110){ c.beginPath(); c.arc(x,(fleurs?420:540),90,Math.PI,0); c.fill(); }
    const h=c.createLinearGradient(0,400,0,1080); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.fillRect(0,fleurs?410:530,1920,700);
    const [y0,y1]=fleurs?[490,632]:[930,1075]; c.save(); c.fillStyle='#8d5b34'; c.strokeStyle='#5c3a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(fleurs?400:370,y0,1700,y1-y0,18); c.fill(); c.stroke();
    c.strokeStyle='rgba(60,35,15,.35)'; c.lineWidth=5; for(let y=y0+30;y<y1-10;y+=36){ c.beginPath(); c.moveTo(fleurs?430:400,y); c.bezierCurveTo(1100,y+8,1500,y-8,1920,y+4); c.stroke(); } c.restore(); }
  /* une salade : (x, y) = le pied */
  function salade(c,x,y,s=1,l=0){ if(l>0){ lueurMS(c,x,y-60*s,130*s,110*s,l*.9); haloMS(c,cc=>cc.ellipse(x,y-58*s,104*s,78*s,0,0,7),l,{ep:20}); } c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=5;
    for(const [a,b,rx,ry,co] of [[-62,-50,46,40,'#69db7c'],[62,-50,46,40,'#69db7c'],[0,-88,52,44,'#8ce99a'],[-34,-34,50,38,'#8ce99a'],[34,-34,50,38,'#8ce99a'],[0,-50,42,40,'#b2f2bb']]){ c.fillStyle=co; c.beginPath(); c.ellipse(a,b,rx,ry,0,0,7); c.fill(); c.stroke(); }
    c.strokeStyle='rgba(43,138,62,.6)'; c.lineWidth=3; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(0,-20); c.lineTo(Math.sin(a)*60,-20-Math.cos(a)*70); c.stroke(); } c.restore(); }
  /* un plant de tomate sur son tuteur : (x, y) = le pied */
  function tomate(c,X,Y,l=0,s=ST){ if(l>0){ lueurMS(c,X,Y-160*s,130*s,200*s,l*.9); haloMS(c,cc=>cc.roundRect(X-98*s,Y-336*s,196*s,346*s,40),l,{ep:20}); } c.save(); c.translate(X,Y); c.scale(s,s); const x=0, y=0; c.lineJoin='round'; c.lineCap='round';
    c.fillStyle='#b07d4f'; c.strokeStyle='#6b4226'; c.lineWidth=5; c.beginPath(); c.roundRect(x-8,y-320,16,330,6); c.fill(); c.stroke();
    c.strokeStyle='#2b8a3e'; c.lineWidth=10; c.beginPath(); c.moveTo(x+4,y); c.bezierCurveTo(x+30,y-100,x-30,y-180,x+6,y-290); c.stroke();
    c.lineWidth=7; for(const [a,b,d] of [[-1,-90,1],[1,-150,1],[-1,-210,1],[1,-260,1]]){ c.beginPath(); c.moveTo(x+4,y+b+20); c.quadraticCurveTo(x+a*40,y+b,x+a*66,y+b-6); c.stroke(); }
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const [a,b] of [[-66,-96],[66,-156],[-66,-216],[62,-266],[0,-300]]){ c.beginPath(); c.ellipse(x+a,y+b,30,17,a<0?-.4:.4,0,7); c.fill(); c.stroke(); }
    for(const [a,b] of [[-42,-130],[44,-196],[-30,-250]]){ c.fillStyle='#e03131'; c.strokeStyle='#a51d1d'; c.lineWidth=4; c.beginPath(); c.arc(x+a,y+b,30,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x+a-10,y+b-10,8,0,7); c.fill();
      c.fillStyle='#2b8a3e'; c.beginPath(); for(let i=0;i<5;i++){ const t=-Math.PI/2+i*2*Math.PI/5; c.lineTo(x+a+Math.cos(t)*14,y+b-28+Math.sin(t)*7); c.lineTo(x+a+Math.cos(t+.6)*5,y+b-28+Math.sin(t+.6)*3); } c.fill(); } c.restore(); }
  /* le trou dans la terre, et la place qui brille (pointillés) */
  function trou(c,x,y,l=0,pa=0){ if(pa>0) lueurMS(c,x,y-50,120,110,pa*.6); if(l>0) lueurMS(c,x,y-50,140,120,l*.9); c.save(); c.fillStyle='#a47148'; c.beginPath(); c.ellipse(x,y-4,80,26,0,0,7); c.fill();
    c.fillStyle='#3d2614'; c.beginPath(); c.ellipse(x,y,60,19,0,0,7); c.fill(); if(l>0){ c.globalAlpha=Math.min(1,l); c.setLineDash([16,12]); c.strokeStyle='#17452a'; c.lineWidth=7; c.beginPath(); c.ellipse(x,y-50,98,92,0,0,7); c.stroke(); } c.restore(); }
  /* une grosse fleur sur sa tige : (x, y) = le pied ; h = la tige */
  function fleur(c,x,y,nom,{l=0,h=180,s=1}={}){ const [co,tr]=FL[nom], hy=y-h; if(l>0){ lueurMS(c,x,hy,100*s,100*s,l*.9); haloMS(c,cc=>cc.arc(x,hy,74*s,0,7),l,{ep:18}); } c.save(); c.lineJoin='round';
    c.strokeStyle='#2b8a3e'; c.lineWidth=9; c.beginPath(); c.moveTo(x,y); c.lineTo(x,hy); c.stroke(); c.fillStyle='#51cf66'; c.lineWidth=4; for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*26,y-h*.4,26,12,d*-.5,0,7); c.fill(); c.stroke(); }
    c.translate(x,hy); c.scale(s,s); c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.beginPath(); c.ellipse(Math.cos(a)*38,Math.sin(a)*38,30,22,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.beginPath(); c.arc(0,0,24,0,7); c.fill(); c.stroke(); c.restore(); }
  /* un pot de fleur (le choix) : (x, y) = le bas */
  function pot(c,x,y,{pa=0,l=0}={}){ if(pa>0) lueurMS(c,x,y-150,150,190,pa*.6); if(l>0){ lueurMS(c,x,y-150,170,210,l*.9); haloMS(c,cc=>cc.roundRect(x-120,y-300,240,320,40),l,{ep:22}); }
    ombreMS(c,x,y+6,100,16); c.save(); c.fillStyle='#e8590c'; c.strokeStyle='#a33d07'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(x-70,y-110); c.lineTo(x-54,y); c.lineTo(x+54,y); c.lineTo(x+70,y-110); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-82,y-134,164,30,8); c.fill(); c.stroke(); c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(x,y-132,70,10,0,0,7); c.fill(); c.restore(); }
  /* les objets du jeu */
  function chaussette(c,x,yBas,s,coul){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=6;
    c.beginPath(); c.moveTo(-34,-190); c.lineTo(26,-190); c.lineTo(26,-60); c.quadraticCurveTo(70,-58,70,-24); c.quadraticCurveTo(70,0,40,0); c.lineTo(-14,0); c.quadraticCurveTo(-34,0,-34,-24); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-32,-186,56,30); c.restore(); }

  const dit=(T,t)=>lueurMA(T,t,t+.45,.15);
  const vol2=T=>entreE(T,tPlante2-.6,tPlante2+.3), MAIN=[430,640], volR=T=>entreE(T,tPlanteR-.5,tPlanteR+.4);

  function dessiner(T){
    if(T>=j){ /* le jeu : chaussure, chaussette, chaussure, chaussette… un grand en enlève une */
      K.debut('chambre'); const X=k=>740+k*262, Y=1000;
      tO.forEach((t,k)=>{ const z=zoom(T,t-.1,.35); if(z<=0) return; const parti=k===2?douxE(entreE(T,tEnleve-.2,tEnleve+.5)):0;
        if(parti<1){ fond.save(); fond.globalAlpha=1-parti; ombreMS(fond,X(k),Y,110,18); fond.translate(X(k),Y); fond.scale(z,z); fond.translate(-X(k),-Y);
          k%2?chaussette(fond,X(k)-14,Y,1.55,'#f06595'):chaussureMA(fond,X(k),Y-92,2.05,'#4dabf7'); fond.restore(); } });
      if(T>=tEnleve+.3){ fond.save(); lueurMS(fond,X(2),Y-145,190,200,luMS(T,tManque-.3)*.85); fond.setLineDash([22,17]); fond.strokeStyle='#17452a'; fond.lineWidth=9; fond.beginPath(); fond.roundRect(X(2)-150,Y-300,300,310,26); fond.stroke(); fond.restore(); }
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r; K.debut('fleurs'); const uR=R?volR(T):0;
      FLEURS.forEach((n,k)=>{ const z=zoom(T,tVoici-.3+k*.1,.3); if(z<=0) return;
        if(!n){ let l=!R?luMS(T,tTrouQ-.3)*.9:Math.max(dit(T,tr[4])*.9,luMS(T,tr[4]+.3,tPlanteR-.3)*.7); if(uR<1) trou(fond,XF(k),YF,l); return; }
        let l=!R?dit(T,tq[k<4?k:0])*(k<4?1:0):dit(T,tr[k]); if(R&&uR>=1) l=Math.max(l,luMS(T,tPlanteR+.6+(k>2?.6:0))*.8);
        fond.save(); fond.translate(XF(k),YF); fond.scale(z,z); fond.translate(-XF(k),-YF); fleur(fond,XF(k),YF,n,{l,h:190,s:1.15}); fond.restore(); });
      if(uR>=1) fleur(fond,XF(4),YF,'rose',{l:luMS(T,tPlanteR+.4)*.9,h:190,s:1.15});
      if(T>=tQuelle-.4) POTS.forEach((n,i)=>{ const z=zoom(T,tQuelle-.3+i*.15,.35), pa=!R?luMS(T,tMontre-.3):0, l=R&&i===1?luMS(T,tRoseR-.3,tPlanteR+.6):0;
        dev.save(); dev.translate(XC[i],YPOT); dev.scale(z,z); dev.translate(-XC[i],-YPOT); pot(dev,XC[i],YPOT,{pa,l}); if(!(i===1&&uR>0)) fleur(dev,XC[i],YPOT-130,n,{h:110,s:1.1}); dev.restore(); });
      if(uR>0&&uR<1){ const p=volMA([XC[1],YPOT-130],[XF(4),YF],douxE(uR),160); fleur(dev,p[0],p[1],'rose',{h:110+80*douxE(uR),s:1.1+.05*douxE(uR),l:.6}); }
      K.nuit(T); return; }
    K.debut('potager'); const u2=T>=trouv?vol2(T):0;
    RANG.forEach((n,k)=>{ const z=zoom(T,tRang0-.3+k*.14,.3); if(z<=0) return;
      if(!n){ let l=0; if(T<dire) l=Math.max(luMS(T,tTrou0-.3,tTrou0+1.6),luMS(T,tIci0-.4,dire+1))*.9; else if(T<trouv) l=luMS(T,tIci1-.3); else l=u2>0?0:luMS(T,trouv-.3)*.9;
        if(u2<1) trou(fond,XR(k),YR,l); else salade(fond,XR(k),YR,SS,Math.max(luMS(T,tPlante2+.1,tPlante2+1.4)*.9,dit(T,t2[4]),luMS(T,tBon-.3)*.8)); return; }
      let l=0; if(T>=dire&&T<trouv&&k<4) l=dit(T,t1[k]); if(T>=trouv){ l=Math.max(dit(T,t2[k]),luMS(T,tBon-.3)*.8); if(k===3) l=Math.max(l,lueurMA(T,tTom2-.1,tTom2+.6,.2)); }
      fond.save(); fond.translate(XR(k),YR); fond.scale(z,z); fond.translate(-XR(k),-YR); n==='salade'?salade(fond,XR(k),YR,SS,l):tomate(fond,XR(k),YR,l); fond.restore(); });
    if(T>=tVient-.3&&T<tPlante2+.4){ const [hx,hy]=mainPxMS(), z=zoom(T,tVient-.3,.4), lv=luMS(T,tVient-.1)*.8; if(u2<=0) salade(dev,hx+10,hy+20,.72*z,lv); else if(u2<1){ const p=volMA([hx+10,hy+20],[XR(4),YR],douxE(u2),170); salade(dev,p[0],p[1],.72+(SS-.72)*douxE(u2),.6); } }
    if(T<acc+6.4) ceintureMS(fond,1680,230,1.05);
    K.nuit(T); }

  miniMS(tIci0+.6,'Qu’est-ce qui <span style="color:#d9480f">manque</span> ?',{x:640,w:1200,y:24,fs:96,bas:790,px:640,pw:1200});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); scene.x=X_MS(225); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<dire) T<tTrou0-.3?g.ouvre():T<tIci0-.4?g.montre():g.reflechit();
      else if(T<trouv) T<t1[0]-.3?g.ouvre():g.montre();
      else if(T<q) T<tVient-.4?g.montre():T<tPlante2+.4?g.vers(...MAIN):T<tBon-.3?g.montre():g.fier();
      else if(T<r) T<tVoici-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tr[0]-.3?g.ecoute():T<tRoseR-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.reflechit(); P.jaw=.35; } } });
  f.question.rebours=12; return f;
};
