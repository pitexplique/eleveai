/* MOYENNE SECTION, SHORT 33 « La boîte à formes » (ms_forme_poser), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §8.
   Sur le tapis de jeu, une grosse boîte à formes vue de dessus, trois trous : un disque, un carré droit, un triangle.
   La pièce triangle verte, pointe en bas, bute sur le trou ; Ti Margo la tourne, encore un peu : toc ! elle entre.
   Question : une pièce carrée violette, sur sa pointe → le trou carré du milieu (elle tourne, se redresse, tombe). */
FILMS['forme-poser']=function(outils){
  const LID=[160,280,760,760], HY=790, HD=[285,HY], HC=[540,HY], HT=[795,HY+12], RD=105, HC2=100, RT=122, HAUT=470;
  const DUR={'00-accroche':13.929,'01-question':10.976,'01b-reponse':10.584,'02-jeu':13.836};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tBoite=a0('boite'), tPiece0=a0('piece'), tEntre0=a0('nentre'), tTourne0=a0('tourne'), tEncore0=a0('encore'), tToc0=a0('toc'), tEntre0b=a0('entre');
  const mq=m('01-question'), tPieceQ=mq('piece'), tQuel=mq('quel'), tTourneQ=mq('tourne'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tTourneR=mr('tourne'), tEncoreR=mr('encore'), tTocR=mr('toc'), tEntreR=mr('entre'), tMilieu=mr('milieu');
  const mj=m('02-jeu'), tBoiteJ=mj('boite'), tCouv=mj('couvercle'), tNentreJ=mj('nentre'), tTourneJ=mj('tournele'), tBye=mj('bientot');

  function decor(c){ /* le mur, le grand tapis de jeu bleu à étoiles */
    c.fillStyle='#fff9db'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(250,176,5,.1)'; for(let x=30;x<1080;x+=120) c.fillRect(x,0,60,1920);
    c.fillStyle='#d0ebff'; c.strokeStyle='#74c0fc'; c.lineWidth=10; c.beginPath(); c.roundRect(20,220,1040,1260,60); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.7)'; for(let k=0;k<22;k++){ const x=60+(k*193)%960, y=250+(k*331)%1200; c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?7:16; c.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a)); } c.closePath(); c.fill(); }
    const g=c.createLinearGradient(0,1500,0,1920); g.addColorStop(0,'#dcae78'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,1500,1080,420); }

  const triP=(cx,cy,R,a)=>[0,1,2].map(k=>{ const t=a-Math.PI/2+k*2*Math.PI/3; return [cx+R*Math.cos(t),cy+R*Math.sin(t)]; });
  const carP=(cx,cy,h,a)=>[0,1,2,3].map(k=>{ const t=a-3*Math.PI/4+k*Math.PI/2; return [cx+h*Math.SQRT2*Math.cos(t),cy+h*Math.SQRT2*Math.sin(t)]; });
  function poly(c,P,rr=10){ const n=P.length, mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]; c.moveTo(...mid(P[n-1],P[0])); for(let i=0;i<n;i++){ const a=P[i], b=P[(i+1)%n]; c.arcTo(a[0],a[1],b[0],b[1],rr); } c.closePath(); }
  const forme=P=>cc=>{ if(Array.isArray(P)) poly(cc,P); else cc.arc(P.x,P.y,P.r,0,7); };
  /* le couvercle de la boîte et ses trois trous ; lh = [lueur pâle, lueur dorée] par trou */
  function boite(c,{pale=[0,0,0],or=[0,0,0],lb=0}={}){ const [x,y,w,h]=LID; if(lb>0) lueurMS(c,x+w/2,y+h/2,w*.65,h*.65,lb);
    c.save(); c.fillStyle='#e9b872'; c.strokeStyle='#a0682e'; c.lineWidth=10; c.beginPath(); c.roundRect(x,y,w,h,40); c.fill(); c.stroke();
    c.strokeStyle='rgba(160,104,46,.25)'; c.lineWidth=5; for(let k=1;k<8;k++){ c.beginPath(); c.moveTo(x+20,y+k*h/8); c.bezierCurveTo(x+w*.3,y+k*h/8-14,x+w*.7,y+k*h/8+14,x+w-20,y+k*h/8); c.stroke(); } c.restore();
    [{x:HD[0],y:HD[1],r:RD},carP(...HC,HC2,0),triP(...HT,RT,0)].forEach((P,i)=>{ const ch=forme(P); if(pale[i]>0){ const [cx,cy]=[HD,HC,HT][i]; lueurMS(c,cx,cy,170,170,pale[i]); }
      haloMS(c,ch,or[i],{ep:24}); c.save(); c.fillStyle='#4a2c12'; c.strokeStyle='#2b1a0a'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); ch(c); c.fill(); c.stroke();
      c.clip(); c.fillStyle='rgba(0,0,0,.35)'; c.translate(10,14); c.beginPath(); ch(c); c.rect(-2000,-2000,5000,5000); c.fill('evenodd'); c.restore(); }); }
  /* une pièce de bois peinte ; ombre = levée ; ent = elle s'enfonce dans le trou (0 → 1) */
  function piece(c,P,coul,bord,{l=0,ombre=0,ent=0}={}){ if(ent>=1) return; const ch=forme(P); c.save(); c.globalAlpha*=1-ent;
    if(ombre>0){ c.save(); c.translate(18*ombre,24*ombre); c.fillStyle='rgba(40,30,20,.3)'; c.beginPath(); ch(c); c.fill(); c.restore(); }
    if(l>0) haloMS(c,ch,l,{ep:20});
    c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7; c.beginPath(); ch(c); c.fill(); c.stroke(); c.clip(); c.fillStyle='rgba(255,255,255,.3)'; const [bx,by]=Array.isArray(P)?P[0]:[P.x,P.y-P.r]; c.beginPath(); c.ellipse(bx,by+36,80,26,-.4,0,7); c.fill(); c.restore(); }
  function fleche(c,x,y,R,l){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l); c.strokeStyle='#ffd43b'; c.shadowColor='#e67700'; c.shadowBlur=18; c.lineWidth=16; c.lineCap='round';
    const a0=-2.5, a1=-.7; c.beginPath(); c.arc(x,y,R,a0,a1); c.stroke(); const ex=x+R*Math.cos(a1), ey=y+R*Math.sin(a1), t=a1+Math.PI/2;
    c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(ex+Math.cos(t)*34,ey+Math.sin(t)*34); c.lineTo(ex+Math.cos(t+2.3)*30,ey+Math.sin(t+2.3)*30); c.lineTo(ex+Math.cos(t-2.3)*30,ey+Math.sin(t-2.3)*30); c.closePath(); c.fill(); c.restore(); }
  /* le flash « toc ! » */
  const toc=(c,x,y,T,t)=>{ if(T>=t-.1&&T<t+.5){ const v=1-entreE(T,t-.1,t+.5); lueurMS(c,x,y,200,200,v); } };

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tBoiteJ-.5,tBoiteJ+.1); if(z>0){ fond.save(); fond.globalAlpha=z;
        /* une boîte carrée ouverte, vue de dessus, et son couvercle tourné */
        fond.fillStyle='#e64980'; fond.strokeStyle='#a61e4d'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(330,450,420,420,16); fond.fill(); fond.stroke();
        fond.fillStyle='#c2255c'; fond.beginPath(); fond.roundRect(360,480,360,360,10); fond.fill();
        const zc=entreE(T,tCouv-.5,tCouv+.1), a=.5*(1-douxE(entreE(T,tTourneJ-.1,tTourneJ+1))), d=douxE(entreE(T,tTourneJ+.9,tTourneJ+1.5)), sh=Math.sin(entreE(T,tNentreJ-.2,tNentreJ+.6)*Math.PI*4)*12*(1-entreE(T,tNentreJ-.2,tNentreJ+.6));
        if(zc>0){ fond.globalAlpha=z*zc; const cx=540+60*(1-d)+sh, cy=640-40*(1-d), P=carP(cx,cy,224,a);
          piece(fond,P,'#ffd43b','#e67700',{ombre:1-d,l:luMS(T,tTourneJ+1.4,tBye)*.9}); fond.fillStyle='#e67700'; fond.beginPath(); fond.arc(cx,cy,34,0,7); fond.fill();
          fleche(fond,cx,cy,350,luMS(T,tTourneJ-.3,tTourneJ+1.2)); }
        fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ boite(fond,{or:[0,0,luMS(T,tEntre0b-.4)*.95],lb:luMS(T,tBoite-.3,tBoite+1.4)*.5});
      /* la pièce triangle verte : elle arrive, bute (pointe en bas), tourne, tombe */
      const z=entreE(T,tPiece0-.4,tPiece0+.1); if(z>0){ const u=douxE(entreE(T,tPiece0,tEntre0-.2)), y=HAUT+(HT[1]-HAUT)*u, sh=Math.sin(entreE(T,tEntre0-.1,tEntre0+.7)*Math.PI*4)*12*(1-entreE(T,tEntre0-.1,tEntre0+.7));
        const a=Math.PI/3+Math.PI/6*douxE(entreE(T,tTourne0-.1,tTourne0+.8))+Math.PI/6*douxE(entreE(T,tEncore0-.1,tEncore0+.9)), ent=entreE(T,tToc0-.2,tToc0+.3);
        fond.save(); fond.globalAlpha=z; piece(fond,triP(HT[0]+sh,y,RT*(1.06-.06*ent),a),'#51cf66','#2b8a3e',{ombre:1-ent,ent:ent*.999,l:luMS(T,tPiece0-.2,tPiece0+1)*.5});
        fleche(fond,HT[0],y,RT+46,luMS(T,tTourne0-.2,tToc0-.5)); fond.restore(); toc(fond,...HT,T,tToc0); }
      if(T<tBoite+1) ceintureMS(fond,540,HAUT,.7);
      K.nuit(T); return; }
    /* la question : la pièce carrée violette, sur sa pointe */
    const R=T>=r, pale=!R?luMS(T,tQuel-.4)*.55:0;
    boite(fond,{pale:[pale,pale,pale],or:[0,R?luMS(T,tEntreR-.4)*.95:0,0]});
    const z=entreE(T,tPieceQ-.4,tPieceQ+.2); if(z>0){ let a=Math.PI/4, y=HAUT, ent=0;
      if(R){ a=Math.PI/4-Math.PI/8*douxE(entreE(T,tTourneR-.1,tTourneR+.8))-Math.PI/8*douxE(entreE(T,tEncoreR-.1,tEncoreR+.9)); y=HAUT+(HC[1]-HAUT)*douxE(entreE(T,tEncoreR+.9,tTocR-.2)); ent=entreE(T,tTocR-.2,tTocR+.3); }
      fond.save(); fond.globalAlpha=z; piece(fond,carP(HC[0],y,HC2*(1.06-.06*ent),a),'#9775fa','#5f3dc4',{ombre:1-ent,ent:ent*.999,l:!R?Math.max(luMS(T,tPieceQ-.3,tPieceQ+1.4)*.6,0):0});
      fleche(fond,HC[0],y,HC2*1.42+44,R?luMS(T,tTourneR-.2,tTocR-.6):luMS(T,tTourneQ-.3,tTourneQ+1.4)); fond.restore(); toc(fond,...HC,T,tTocR); }
    K.nuit(T); }

  miniMSv(tToc0-.35,'Je <span style="color:#e8590c">tourne</span>, et ça entre !',{y:215,fs:64,x:90,w:900});
  const f=K.film({ titre:'La boîte à formes', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tEntre0-.3?g.montre():T<tTourne0-.3?g.reflechit():T<tToc0-.3?g.montre():g.fier();
      else if(T<r) T<tPieceQ-.3?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tTocR-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
