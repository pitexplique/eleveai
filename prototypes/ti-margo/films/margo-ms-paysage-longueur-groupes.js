/* MOYENNE SECTION 23 « Les bâtons de la cabane » (ms_longueur_groupes), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §6.
   Entre le court et le long, il y a le moyen : chaque bâton va avec ceux de la même longueur. Les bâtons sont DEBOUT, le bas sur le sol :
   le sol est le même départ pour tous. Trois tas noués d'un ruban : courts (rouge), moyens (jaune), longs (bleu).
   Question : un bâton long ; tas rouge à gauche, jaune au milieu, BLEU à droite → le bleu. 12 s de silence. */
FILMS['longueur-groupes']=function(){
  const SOL=960, TX=[820,1170,1520], TH=[210,350,500], RUB=['#e03131','#fab005','#1c7ed6'], VRAC=[1790,985];
  const K=kitMS({'00-accroche':11.469,'01-trois':15.51,'02-trier':19.767,'03-question':12.578,'03b-reponse':13.499,'04-jeu':14.528},
    {foret:decorForet,cuisine:decorCuisine},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,tro,tri]=K.t;
  const m0=K.m('00-accroche'), tCabane0=m0('cabane'), tBatons0=m0('batons'), tRange0=m0('range');
  const m1=K.m('01-trois'), tCourt1=m1('court'), tLong1=m1('long'), tCelui1=m1('celuici'), tMoyen1=m1('moyen'), tTas1=m1('tas'), tCourts1=m1('courts'), tMoyens1=m1('moyens'), tLongs1=m1('longs');
  const m2=K.m('02-trier'), tri0=[m2('baton'),m2('celuici'),m2('celuici',2)], triVu=[m2('long'),m2('court'),m2('moyen')], triTas=[m2('longs'),m2('courts'),m2('moyens')], tDepart2=m2('depart');
  const mq=K.m('03-question'), tBatonQ=mq('baton'), tLongueur=mq('longueur'), tQuel=mq('quel');
  const mr=K.m('03b-reponse'), tPoseR=mr('pose'), tLongR=mr('long'), tLongsR=mr('longs'), tBleu=mr('bleu'), tCabaneR=mr('cabane');
  const mj=K.m('04-jeu'), tCuill=mj('cuilleres'), tCourtes=mj('courtes'), tMoyennes=mj('moyennes'), tLongues=mj('longues'), tBye=mj('bientot');
  const TRI=[2,0,1];                                                                    /* le tas de chacun des trois bâtons triés */

  /* ---------- décors ---------- */
  function sapin(c,x,y,s,k){ c.fillStyle='#6b4226'; c.fillRect(x-14*s,y-70*s,28*s,70*s); c.fillStyle=k; for(const [w,h,d] of [[170,130,60],[136,120,150],[96,110,230]]){ c.beginPath(); c.moveTo(x-w*s/2,y-d*s+24*s); c.lineTo(x,y-d*s-h*s+24*s); c.lineTo(x+w*s/2,y-d*s+24*s); c.closePath(); c.fill(); } }
  function decorForet(c){ const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#d3f9d8'); g.addColorStop(1,'#ebfbee'); c.fillStyle=g; c.fillRect(0,0,1920,560);
    for(let k=0;k<12;k++) sapin(c,60+k*170,560,1.3+(k%3)*.2,k%2?'#2b8a3e':'#2f9e44');
    const s=c.createLinearGradient(0,540,0,1080); s.addColorStop(0,'#8ce99a'); s.addColorStop(1,'#69db7c'); c.fillStyle=s; c.fillRect(0,540,1920,540);
    c.fillStyle='#a9744a'; c.fillRect(0,SOL+2,1920,8); c.fillStyle='rgba(92,58,30,.25)'; c.fillRect(600,SOL+10,1320,60);
    /* le grand arbre de la cabane, et le début de cabane : trois bâtons appuyés */
    c.fillStyle='#8d5524'; c.fillRect(1820,200,70,760); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(1855,190,170,0,7); c.fill();
  }
  function decorCuisine(c){ chambreMS(c,{sol:640}); c.fillStyle='#fff'; c.fillRect(0,600,1920,40); }

  /* ---------- un bâton debout (x, le bas sur le sol), h = sa longueur ; ruban = la couleur du nœud ---------- */
  function baton(c,x,yBas,h,{ruban=null,l=0,a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); if(l>0){ lueurMS(c,0,-h/2,50,h*.6,l*.8); haloMS(c,cc=>cc.roundRect(-24,-h,48,h,18),l*.9,{ep:16}); }
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.roundRect(-22,-h,44,h,18); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,58,30,.6)'; c.lineWidth=4; for(const k of [.3,.62]){ c.beginPath(); c.ellipse(0,-h*k,11,6,0,0,7); c.stroke(); } c.beginPath(); c.moveTo(20,-h*.46); c.lineTo(42,-h*.53); c.stroke();
    if(ruban){ c.fillStyle=ruban; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-28,-h*.5-17,56,34,8); c.fill(); c.stroke(); c.beginPath(); c.ellipse(34,-h*.5,18,11,.5,0,7); c.fill(); c.stroke(); } c.restore(); }
  /* un tas : n bâtons de la longueur du tas i, serrés ; un ruban autour */
  function tas(c,i,n,{l=0,lr=0,dx=0}={}){ const x=TX[i]+dx, h=TH[i], w=(n-1)*48; if(l>0){ lueurMS(c,x,SOL-h/2,70+w/2,h*.6,l*.8); haloMS(c,cc=>cc.roundRect(x-w/2-30,SOL-h-8,w+60,h+8,20),l*.9,{ep:16}); }
    for(let k=0;k<n;k++) baton(c,x-w/2+k*48,SOL+(k%2)*4,h-(k%2)*6);
    if(n>1){ if(lr>0) lueurMS(c,x,SOL-h*.5,60+w/2,50,lr); c.fillStyle=RUB[i]; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2-30,SOL-h*.5-18,w+60,36,10); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x+w/2+38,SOL-h*.5,22,13,.5,0,7); c.fill(); c.stroke(); }
    else if(n===1) baton(c,x,SOL,h,{ruban:RUB[i]}); }
  function vrac(c,n){ c.save(); c.strokeStyle='#5c3a1e'; c.lineCap='round'; const L=[[-120,-10,.08,260],[-90,8,-.12,380],[-140,-26,.2,200],[-60,-40,-.06,470],[-110,20,.15,330],[-80,-56,-.2,240]];
    L.slice(0,n).forEach(([dx,dy,a,len])=>{ c.save(); c.translate(VRAC[0]+dx,VRAC[1]+dy); c.rotate(a); c.fillStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-len/2,-20,len,40,18); c.fill(); c.stroke(); c.restore(); }); c.restore(); }
  function cuilleres(c,i,z,l){ if(z<=0) return; const x=[760,1180,1640][i], h=[250,390,560][i], co=['#ced4da','#adb5bd','#d9a066'][i], Y=980; c.save(); c.globalAlpha=z; if(l>0) lueurMS(c,x,Y-h/2,190,h*.6,l);
    for(let k=0;k<3;k++){ const xx=x-80+k*80; c.fillStyle=co; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(xx-13,Y-h+70,26,h-70,11); c.fill(); c.stroke(); c.beginPath(); c.ellipse(xx,Y-h+50,32,50,0,0,7); c.fill(); c.stroke(); } c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); const z=entreE(T,tCuill-.5,tCuill+.2); [tCourtes,tMoyennes,tLongues].forEach((t,i)=>cuilleres(fond,i,z,luMS(T,t-.3,t+1.2)*.9)); K.nuit(T); return; }
    K.debut('foret');
    if(T<q){
      if(T<tro){ vrac(fond,6); if(T<acc+4) ceintureMS(fond,1150,720,.7); K.nuit(T); return; }
      /* combien de bâtons ont déjà rejoint chaque tas */
      const n=[0,0,0]; if(T>=tCourt1-.4) n[0]=1; if(T>=tLong1-.4) n[2]=1; if(T>=tCelui1-.2) n[1]=1;
      let restant=3; TRI.forEach((ti,k)=>{ if(T>=tri0[k]-.3) restant=2-k; if(T>=triTas[k]+.5) n[ti]++; });
      vrac(fond,3+restant);
      for(let i=0;i<3;i++){ let l=0; if(T<tri){ if(i===0) l=luMS(T,tCourt1-.3,tLong1-.4)*.8; if(i===2) l=luMS(T,tLong1-.3,tCelui1-.3)*.8; if(i===1) l=luMS(T,tMoyen1-.3,tTas1-.3)*.9;
          if(T>=tTas1-.3) l=Math.max(l,luMS(T,[tCourts1,tMoyens1,tLongs1][i]-.3,[tCourts1,tMoyens1,tLongs1][i]+.9)*.8); }
        else TRI.forEach((ti,k)=>{ if(ti===i) l=Math.max(l,luMS(T,triVu[k]-.3,triTas[k]+.4)*.8); });
        const z=i===1?entreE(T,tCelui1-.4,tCelui1+.2):i===0?entreE(T,tCourt1-.5,tCourt1):entreE(T,tLong1-.5,tLong1); if(z<=0) continue;
        fond.save(); fond.globalAlpha=z; tas(fond,i,n[i],{l}); fond.restore(); }
      /* le bâton qu'on trie : il sort du vrac, se pose à côté du tas (même départ), puis le rejoint */
      TRI.forEach((ti,k)=>{ const t0=tri0[k]; if(T<t0-.3||T>=triTas[k]+.5) return; const h=TH[ti], u=douxE(entreE(T,t0-.2,t0+1.4)), v=douxE(entreE(T,triTas[k]-.4,triTas[k]+.5));
        const bx=TX[ti]+120, x=VRAC[0]-80+(bx-VRAC[0]+80)*u, y=VRAC[1]-30+(SOL-VRAC[1]+30)*u-Math.sin(Math.PI*u)*160, a=(1-u)*1.45;
        baton(fond,x-(bx-TX[ti]-30*n[ti])*v,y,h,{l:luMS(T,triVu[k]-.3,triTas[k])*.9,a}); });
      if(T>=tri&&T<tDepart2+1.5){ const v=luMS(T,tDepart2-.4,tDepart2+1.2); if(v>0){ fond.save(); fond.globalAlpha=v; fond.strokeStyle='#ffd43b'; fond.shadowColor='#ffc400'; fond.shadowBlur=24; fond.lineWidth=12; fond.beginPath(); fond.moveTo(680,SOL+4); fond.lineTo(1700,SOL+4); fond.stroke(); fond.restore(); } }
      K.nuit(T); return; }
    /* la question : trois tas de trois ; le nouveau bâton long, debout près de Ti Margo */
    const R=T>=r, fin=R?douxE(entreE(T,tCabaneR-.5,tCabaneR+.6)):0;
    if(fin<1){ fond.save(); fond.globalAlpha=1-fin;
      for(let i=0;i<3;i++){ const pale=!R&&T>=tQuel-.4?luMS(T,tQuel-.4)*.55:0, l=R&&i===2?luMS(T,tLongR-.3,tCabaneR-.5)*.9:0, lr=R&&i===2?luMS(T,tBleu-.3)*1:0;
        if(pale>0) lueurMS(fond,TX[i],SOL-TH[i]/2,110,TH[i]*.6,pale); tas(fond,i,3,{l,lr}); }
      const u=R?douxE(entreE(T,tPoseR-.3,tPoseR+.9)):0, x=640+(TX[2]+110-640)*u; baton(fond,x,SOL,TH[2],{l:!R?luMS(T,tBatonQ-.3,tQuel)*.8:luMS(T,tLongR-.3,tLongsR+.8)*.9}); fond.restore(); }
    if(fin>0){ fond.save(); fond.globalAlpha=fin; fond.strokeStyle='#5c3a1e'; fond.lineCap='round';
      for(let k=0;k<11;k++){ const xb=950+k*60, h=k<4?400:k<8?470:420; fond.lineWidth=24; fond.strokeStyle='#5c3a1e'; fond.beginPath(); fond.moveTo(xb,SOL); fond.lineTo(1250+(xb-1250)*.12,SOL-h-60); fond.stroke(); fond.lineWidth=16; fond.strokeStyle='#8a5a2b'; fond.stroke(); }
      fond.fillStyle='#3b2410'; fond.beginPath(); fond.moveTo(1180,SOL); fond.lineTo(1250,SOL-190); fond.lineTo(1320,SOL); fond.closePath(); fond.fill();
      /* les trois rubans nouent le haut de la cabane */
      for(const [dy,w,co] of [[430,96,RUB[0]],[396,120,RUB[1]],[362,144,RUB[2]]]){ fond.fillStyle=co; fond.strokeStyle='rgba(0,0,0,.4)'; fond.lineWidth=4; fond.beginPath(); fond.roundRect(1250-w/2,SOL-dy-14,w,28,9); fond.fill(); fond.stroke(); } fond.restore(); }
    K.nuit(T); }

  miniMS(tLongs1+.6,'<span style="color:#e8590c">Court, moyen, long</span>',{x:560,w:1320,y:24,fs:96,bas:830,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<tro) T<tBatons0-.3?g.ouvre():g.montre();
      else if(T<tri) T<tCelui1-.3?g.montre():(T<tMoyen1-.3?g.reflechit():g.fier());
      else if(T<q) T<tDepart2+.5?g.regarde():g.montre();
      else if(T<r) T<tQuel-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tBleu-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
