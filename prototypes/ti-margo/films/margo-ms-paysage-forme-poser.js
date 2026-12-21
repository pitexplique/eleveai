/* MOYENNE SECTION 33 « Le carreleur » (ms_forme_poser), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §8.
   Si la pièce n'entre pas, je la tourne, et j'essaie encore. Hugo, le carreleur (le métier), à genoux derrière son seau.
   La terrasse vue de dessus, en grands triangles de couleur ; il reste un trou en triangle, pointe en bas. Le carreau orange, pointe en haut,
   n'entre pas ; Ti Margo le tourne, encore un peu : clac ! Question : une terrasse en carrés sur leur pointe, un trou carré sur sa pointe ;
   dessous, un carré bleu posé droit (à gauche), un triangle rouge, un disque jaune → le carré bleu, qui tourne et descend. 12 s de silence. */
FILMS['forme-poser']=function(){
  const LT=220, HT=LT*.866, RT=LT/Math.sqrt(3), X0=400, Y0=170, ZX=[620,1500], ZY=[170,932], HOLE=[1060,Y0+2*HT+HT/3];
  const SQ=190, DQ=SQ*Math.SQRT2, HQ=[1060,475], ZQ=[170,780], CH=[[820,922],[1100,932],[1380,922]];
  const PAL=['#a5d8ff','#b2f2bb','#ffec99'], PAL2=['#fcc2d7','#d0bfff','#fff3bf'], CT=['#ff6b6b','#c92a2a'];
  const K=kitMS({'00-accroche':11.437,'01-essai':9.456,'02-tourner':14.205,'03-question':10.889,'03b-reponse':16.331,'04-jeu':17.17},
    {terrasse:decorTerrasse,terrasse2:decorTerrasse2,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,ess,tou]=K.t;
  const m0=K.m('00-accroche'), tHugo=m0('hugo'), tCarreaux0=m0('carreaux'), tTerrasse0=m0('terrasse'), tTrou0=m0('trou');
  const m1=K.m('01-essai'), tPrends=m1('prends'), tPose1=m1('pose'), tOh=m1('oh'), tEntre1=m1('nentre'), tPointes=m1('pointes'), tDepassent=m1('depassent');
  const m2=K.m('02-tourner'), tChange=m2('change'), tTourne2=m2('tourne'), tEncore2=m2('encore'), tPose2=m2('pose'), tClac2=m2('clac'), tEntre2=m2('entre'), tTourner2=m2('tourner');
  const mq=K.m('03-question'), tTrouQ=mq('trou'), tQuel=mq('quel'), tTourneQ=mq('tourne'), tMontre=mq('montrele');
  const mr=K.m('03b-reponse'), tBleu=mr('bleu'), tTourneR=mr('tourne'), tEncoreR=mr('encore'), tClacR=mr('clac'), tEntreR=mr('entre'), tFinie=mr('finie'), tMerci=mr('merci');
  const mj=K.m('04-jeu'), tTrace=mj('trace'), tFeuille=mj('feuille'), tTourneJ=mj('tourne'), tRepose=mj('repose'), tJuste=mj('juste'), tBye=mj('bientot');

  /* ---------- les carreaux ---------- */
  function triP(cx,cy,R,a){ return [0,1,2].map(k=>{ const t=a-Math.PI/2+k*2*Math.PI/3; return [cx+R*Math.cos(t),cy+R*Math.sin(t)]; }); }
  function carP(cx,cy,h,a){ return [0,1,2,3].map(k=>{ const t=a-3*Math.PI/4+k*Math.PI/2; return [cx+h*Math.SQRT2*Math.cos(t),cy+h*Math.SQRT2*Math.sin(t)]; }); }
  function poly(c,P,rr=8){ const n=P.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; c.moveTo(...mid(P[n-1],P[0])); for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n]; c.arcTo(a[0],a[1],b[0],b[1],rr); } c.closePath(); }
  /* un carreau émaillé : P ses sommets (ou un disque {x,y,r}) */
  function carreau(c,P,coul,bord,{l=0,ombre=0,trace=0}={}){ const forme=cc=>{ if(Array.isArray(P)) poly(cc,P); else cc.arc(P.x,P.y,P.r,0,7); };
    if(ombre>0){ c.save(); c.translate(16*ombre,22*ombre); c.fillStyle='rgba(40,40,30,.28)'; c.beginPath(); forme(c); c.fill(); c.restore(); }
    if(l>0) haloMS(c,forme,l,{ep:22});
    c.save(); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); forme(c); c.fill(); c.stroke();
    c.clip(); c.fillStyle='rgba(255,255,255,.28)'; const [bx,by]=Array.isArray(P)?P[0]:[P.x-P.r*.5,P.y-P.r*.6]; c.beginPath(); c.ellipse(bx,by+30,90,30,-.5,0,7); c.fill(); c.restore(); }
  /* le trou : le lit de ciment gris, bord en pointillés */
  function trou(c,P,l=0){ if(l>0) lueurMS(c,...centre(P),170,170,l*.8); c.save(); c.lineJoin='round'; c.fillStyle='#868e96'; c.beginPath(); poly(c,P,6); c.fill();
    c.fillStyle='rgba(52,58,64,.25)'; for(let k=0;k<14;k++){ const [x,y]=centre(P); c.beginPath(); c.arc(x+((k*53)%120)-60,y+((k*37)%90)-45,5,0,7); c.fill(); }
    c.setLineDash([16,12]); c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); poly(c,P,6); c.stroke(); c.restore(); }
  function centre(P){ return [P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length]; }
  /* une flèche ronde dorée « je tourne » autour de (x, y) */
  function fleche(c,x,y,R,l){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l); c.strokeStyle='#ffd43b'; c.shadowColor='#e67700'; c.shadowBlur=18; c.lineWidth=16; c.lineCap='round';
    const a0=-2.5, a1=-.7; c.beginPath(); c.arc(x,y,R,a0,a1); c.stroke(); const ex=x+R*Math.cos(a1), ey=y+R*Math.sin(a1), t=a1+Math.PI/2;
    c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(ex+Math.cos(t)*34,ey+Math.sin(t)*34); c.lineTo(ex+Math.cos(t+2.3)*30,ey+Math.sin(t+2.3)*30); c.lineTo(ex+Math.cos(t-2.3)*30,ey+Math.sin(t-2.3)*30); c.closePath(); c.fill(); c.restore(); }

  /* ---------- décors ---------- */
  function sol(c){ c.fillStyle='#d8c9a3'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(120,100,60,.18)'; for(let k=0;k<160;k++){ c.beginPath(); c.arc((k*397)%1920,(k*211)%1080,4+k%5,0,7); c.fill(); }
    /* la pelouse autour */ c.fillStyle='#8ce99a'; c.fillRect(0,0,1920,90); c.fillStyle='#69db7c'; for(let x=0;x<1920;x+=60){ c.beginPath(); c.arc(x,90,34,0,Math.PI); c.fill(); } }
  function cadre(c,x0,x1,y0,y1){ c.save(); c.strokeStyle='#adb5bd'; c.lineWidth=22; c.lineJoin='round'; c.beginPath(); c.roundRect(x0-11,y0-11,x1-x0+22,y1-y0+22,14); c.stroke(); c.restore(); }
  function decorTerrasse(c){ sol(c);
    c.save(); c.beginPath(); c.rect(ZX[0],ZY[0],ZX[1]-ZX[0],ZY[1]-ZY[0]); c.clip();
    for(let k=0;k<4;k++) for(let i=-1;i<12;i++){ const haut=(i+k)%2===0, cx=X0+i*LT/2+LT/2, cy=Y0+k*HT+(haut?2*HT/3:HT/3);
      if(k===2&&i===5) continue; const P=triP(cx,cy,RT,haut?0:Math.PI/3), n=((i+2*k)%3+3)%3; carreau(c,P,PAL[n],'#8a6a42'); }
    c.restore(); cadre(c,ZX[0],ZX[1],ZY[0],ZY[1]); }
  function decorTerrasse2(c){ sol(c);
    c.save(); c.beginPath(); c.rect(ZX[0],ZQ[0],ZX[1]-ZX[0],ZQ[1]-ZQ[0]); c.clip();
    for(let a=-5;a<=5;a++) for(let b=-5;b<=5;b++){ if((a+b)%2!==0||(a===0&&b===0)) continue; const P=carP(HQ[0]+a*DQ/2,HQ[1]+b*DQ/2,SQ/2,Math.PI/4), n=((((a+b)/2+(a-b))%3)+3)%3; carreau(c,P,PAL2[n],'#8a6a42'); }
    c.restore(); cadre(c,ZX[0],ZX[1],ZQ[0],ZQ[1]); }
  function decorMaison(c){ chambreMS(c,{sol:700}); }

  /* ml6 : le bras se lève (u : 0 → 1) et finit par un vrai POUCE LEVÉ : quatre doigts repliés, le gros pouce en haut ; S l'épaule, C0 → C1 le coude, M0 → M1 la main */
  function brasPouce(c,u,S,C0,C1,M0,M1,manche,peau,trait){ const v=(a,b)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u], C=v(C0,C1), M=v(M0,M1), dx=C[0]-M[0], dy=C[1]-M[1], d=Math.hypot(dx,dy), P=[M[0]+dx/d*26,M[1]+dy/d*26], N=[M[0]+dx/d*52,M[1]+dy/d*52];
    c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [[trait,36],[peau,27]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...N); c.lineTo(...P); c.stroke(); }
    c.lineCap='round'; for(const [k,w] of [['#2b2b2b',52],[manche,42]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...S); c.lineTo(...C); c.lineTo(...N); c.stroke(); }
    c.translate(...M); c.scale(1.12,1.12); c.fillStyle=peau; c.strokeStyle=trait; c.lineWidth=4.5;
    /* la paume, puis le pouce (large à la base, bout rond, un peu penché), puis les quatre doigts repliés l'un sous l'autre */
    c.beginPath(); c.roundRect(-24,-30,60,64,20); c.fill(); c.stroke();
    const p=douxE(u); c.beginPath(); c.moveTo(33,-8); c.bezierCurveTo(36,-30,24,-44,18,-44-40*p); c.bezierCurveTo(15,-62-40*p,-12,-58-40*p,-9,-40-40*p); c.bezierCurveTo(-6,-34-20*p,-6,-38,-14,-24); c.stroke(); c.lineTo(4,0); c.closePath(); c.fill();
    for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(-38,-27+k*15.5,46-k*2,17,8.5); c.fill(); c.stroke(); } c.restore(); }
  /* Hugo, à genoux derrière son seau de ciment ; pouce levé (0..1) */
  function hugo(c,pouce=0){ personneMS(c,1760,880,.9,{coul:'#f08c00',coupe:'court',chev:'#343a40',peau:'#8d5524',pantalon:'#495057'});
    /* la casquette */ c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=5; c.beginPath(); c.arc(1760,880-.9*352,.9*88,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(1760,880-.9*360,.9*130,.9*22,8); c.fill(); c.stroke();
    /* le seau */ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(1665,870); c.lineTo(1865,870); c.lineTo(1835,1060); c.lineTo(1695,1060); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.beginPath(); c.ellipse(1765,870,100,20,0,0,7); c.fill(); c.stroke();
    /* relecture 4 : ses deux bras, bien visibles : les mains posées sur le bord du seau ; le bras gauche se lève pour le pouce */
    const bras=(sx,sy,hx,hy)=>{ c.save(); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=46; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo((sx+hx)/2+(hx>sx?18:-18),(sy+hy)/2,hx,hy); c.stroke(); c.strokeStyle='#f08c00'; c.lineWidth=38; c.stroke(); c.restore(); };
    const main=(x,y)=>{ c.save(); c.fillStyle='#8d5524'; c.strokeStyle='#4a2c12'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,26,19,0,0,7); c.fill(); c.stroke(); c.restore(); };
    bras(1848,735,1838,846); main(1838,858);
    /* le pouce : le bras gauche se lève, côté terrasse, bien dégagé du corps */
    if(pouce<=0){ bras(1672,735,1690,846); main(1690,858); }
    else brasPouce(c,pouce,[1676,742],[1664,800],[1652,828],[1690,858],[1592,702],'#f08c00','#8d5524','#4a2c12'); }

  /* le carreau orange du début : où est-il, tourné de combien, levé ? */
  const PILE=[1583,970];   /* relecture 4 : la pile remonte (plus collée au bord bas ni au seau) */
  function etatT(T){ let [x,y]=PILE, a=0, h=1, z=entreE(T,tPrends-.4,tPrends);
    const u=douxE(entreE(T,tPrends,tPose1-.4)), sc=.8+.2*u; x+=(HOLE[0]-x)*u; y+=(HOLE[1]-12-y)*u-Math.sin(Math.PI*u)*120;
    const p=douxE(entreE(T,tPose1-.2,tPose1+.5)); h=1-p*.75;                                   /* il descend sur le trou… */
    const s=T<tou?Math.sin(entreE(T,tOh-.1,tOh+.7)*Math.PI*4)*12*(1-entreE(T,tOh-.1,tOh+.7)):0; x+=s; /* …n'entre pas, tremble */
    const lv=douxE(entreE(T,tChange-.6,tChange+.2)); h=Math.max(h,lv);                          /* on le relève */
    a=Math.PI/6*douxE(entreE(T,tTourne2-.1,tTourne2+.8))+Math.PI/6*douxE(entreE(T,tEncore2-.1,tEncore2+.9));
    const d=douxE(entreE(T,tPose2-.2,tClac2)); h=h*(1-d); y=y+12*d;
    return {x,y,a,h,z,sc}; }
  /* le carré bleu de la réponse */
  function etatQ(T){ let [x,y]=CH[0], a=0, h=0; if(T<r) return {x,y,a,h,s:1};
    const u=douxE(entreE(T,tBleu+.3,tTourneR-.2)); x+=(HQ[0]-x)*u; y+=(HQ[1]-16-y)*u-Math.sin(Math.PI*u)*90; h=u;
    a=Math.PI/8*douxE(entreE(T,tTourneR-.1,tTourneR+.8))+Math.PI/8*douxE(entreE(T,tEncoreR-.1,tEncoreR+.9));
    const d=douxE(entreE(T,tClacR-.6,tClacR)); h*=(1-d); y+=16*d; return {x,y,a,h}; }
  /* les trois choix de la question */
  function choix(c,i,{l=0,pale=0,z=1}={}){ if(z<=0) return; const [x,y]=CH[i]; c.save(); c.globalAlpha=z; if(pale>0) lueurMS(c,x,y,170,170,pale);
    if(i===0) carreau(c,carP(x,y,SQ/2,0),'#4dabf7','#1864ab',{l});
    if(i===1) carreau(c,triP(x,y,115,0),'#ff6b6b','#c92a2a',{l});
    if(i===2) carreau(c,{x,y,r:100},'#ffd43b','#e67700',{l}); c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('maison'); const zf=entreE(T,tTrace-.6,tTrace), tr=entreE(T,tTrace-.1,tFeuille), ang=.5*douxE(entreE(T,tTourneJ-.1,tTourneJ+1.1));
      if(zf>0){ fond.save(); fond.globalAlpha=zf; const [fx,fy]=[1150,875]; fond.translate(fx,fy); fond.scale(.8,.8); fond.translate(-fx,-fy);   /* relecture 4 : feuille et livre un peu plus petits, posés sur le sol, plus coupés par le bas */
        fond.save(); fond.translate(fx,fy); fond.rotate(ang); fond.fillStyle='#fff'; fond.strokeStyle='#ced4da'; fond.lineWidth=5; fond.beginPath(); fond.roundRect(-175,-160,350,320,10); fond.fill(); fond.stroke();
        if(tr>0){ fond.setLineDash([18,10]); fond.strokeStyle='#e8590c'; fond.lineWidth=7; fond.beginPath(); const L=4*220*tr; let k=L; const pts=[[-110,-110],[110,-110],[110,110],[-110,110],[-110,-110]]; fond.moveTo(...pts[0]);
          for(let i=1;i<5&&k>0;i++){ const d=Math.min(220,k), [ax,ay]=pts[i-1], [bx,by]=pts[i]; fond.lineTo(ax+(bx-ax)*d/220,ay+(by-ay)*d/220); k-=220; } fond.stroke();
          const lj=luMS(T,tJuste-.4,tBye); if(lj>0){ fond.setLineDash([]); haloMS(fond,cc=>cc.rect(-110,-110,220,220),lj*.9,{ep:18}); } }
        fond.restore();
        /* le livre carré : posé, mis de côté, puis reposé, tourné */
        const ux=douxE(entreE(T,tFeuille+.3,tTourneJ-.3)), ur=douxE(entreE(T,tRepose-.2,tJuste)), bx=fx+(1620-fx)*ux*(1-ur), by=fy-Math.sin(Math.PI*ux)*60*(1-ur)-Math.sin(Math.PI*ur)*60, ba=ang*ur;
        fond.save(); fond.translate(bx,by); fond.rotate(ba); fond.fillStyle='#e03131'; fond.strokeStyle='#8a1c1c'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(-104,-104,208,208,10); fond.fill(); fond.stroke();
        fond.fillStyle='#c92a2a'; fond.fillRect(-104,-104,28,208); fond.fillStyle='#ffd43b'; fond.beginPath(); fond.arc(14,-10,44,0,7); fond.fill(); fond.fillStyle='#fff'; fond.beginPath(); fond.arc(-6,50,20,0,7); fond.arc(40,46,14,0,7); fond.fill(); fond.restore();
        fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ K.debut('terrasse'); const Ph=triP(...HOLE,RT,Math.PI/3), E=etatT(T), fit=T>=tClac2;
      trou(fond,Ph,luMS(T,tTrou0-.4,tPrends)*.9);
      hugo(fond,luMS(T,tClac2-.1,tTourner2-.2));
      /* la pile de carreaux orange, à côté du seau */
      for(let k=2;k>=0;k--) carreau(fond,triP(PILE[0]-k*6,PILE[1]+k*12,RT*.8,0),...CT);
      if(E.z>0){ fond.save(); fond.globalAlpha=E.z; const lP=fit?luMS(T,tClac2-.1,tEntre2+1.4)*.95:luMS(T,tPrends-.2,tPrends+1.2)*.5;
        const P=triP(E.x,E.y,RT*E.sc*(1+.06*E.h),E.a); carreau(fond,P,...CT,{l:lP,ombre:E.h});
        /* les pointes qui dépassent */ const lp=T<tou?luMS(T,tPointes-.3,tDepassent+1.4):0; if(lp>0) for(const [px,py] of P) lueurMS(fond,px,py,46,46,lp);
        fleche(fond,E.x,E.y,RT+48,Math.max(luMS(T,tTourne2-.2,tPose2-.3),luMS(T,tTourner2-.6)));
        if(T>=tClac2-.1&&T<tClac2+.5){ const v=1-entreE(T,tClac2-.1,tClac2+.5); lueurMS(fond,...HOLE,220*(1.2-v*.2),220*(1.2-v*.2),v); }
        fond.restore(); }
      if(T<acc+3.5) ceintureMS(fond,1760,250,.7);
      K.nuit(T); return; }
    /* la question */
    K.debut('terrasse2'); const R=T>=r, Ph=carP(...HQ,SQ/2,Math.PI/4), E=etatQ(T);
    trou(fond,Ph,!R?luMS(T,tTrouQ-.4,tQuel)*.9:0); hugo(fond,R?luMS(T,tMerci-.3):0);
    const zc=entreE(T,tQuel-.5,tQuel+.2), pale=!R&&T>=tQuel+.5?luMS(T,tQuel+.5)*.55:0;
    choix(fond,1,{z:zc,pale}); choix(fond,2,{z:zc,pale});
    if(!R) choix(fond,0,{z:zc,pale});
    else { const P=carP(E.x,E.y,SQ/2*(1+.06*E.h),E.a); carreau(fond,P,'#4dabf7','#1864ab',{l:Math.max(luMS(T,tBleu-.3,tTourneR+.2)*.95,luMS(T,tClacR-.1,tFinie+1)*.95),ombre:E.h});
      fleche(fond,E.x,E.y,SQ/2*1.414+40,luMS(T,tTourneR-.2,tClacR-.6));
      if(T>=tClacR-.1&&T<tClacR+.5){ const v=1-entreE(T,tClacR-.1,tClacR+.5); lueurMS(fond,...HQ,240,240,v); }
    }
    K.nuit(T); }

  miniMS(tTourner2+.3,'Ça n\'entre pas ? Je le <span style="color:#e8590c">tourne</span> !',{x:560,w:1320,y:20,fs:80,bas:14,px:20,pw:1080});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<ess) T<tHugo-.3?g.ouvre():g.montre();
      else if(T<tou) T<tOh-.3?g.montre():T<tPointes-.3?g.reflechit():g.montre();
      else if(T<q) T<tClac2-.3?g.montre():g.fier();
      else if(T<r) T<tQuel-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tBleu-.3?g.regarde():T<tClacR-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
