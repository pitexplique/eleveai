/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 28 : « La plume du perroquet » (micro ps_couleur_reconnaitre), 23/12/2026.
   Script : manim/SCRIPTS-ti-margo-maternelle-complements.md (§28, short). Chaque couleur a un nom.
   Un grand perroquet sur une branche : corps et tête ROUGES, ailes BLEUES, longue queue JAUNE ; chaque couleur
   s'allume (et grandit un peu) quand elle est dite. Pas de crayon pour Ti Margo (film des couleurs).
   Question : deux grosses plumes tombées (elles tombent pendant la pause) → EN HAUT une jaune posée sur la branche,
   EN BAS une bleue dans l'herbe (la bonne). Le perroquet penche la tête d'un côté puis de l'autre. 12 s de silence.
   Réponse : la plume bleue s'allume au mot « plume » ; le perroquet descend, la ramasse avec son bec, remonte sur sa branche.
   « L'autre plume est jaune » : lumière pâle sur la jaune. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit, sans jeu.
   ============================================================ */
FILMS['couleur-reconnaitre']=function(outils){
  const DUR={'00-accroche':9.955,'01-question':10.169,'01b-reponse':11.209,'02-fin':3.484};
  /* constantes lues par le décor : AVANT kitPSv */
  const BR=800, SP=1.2;                                   /* le dessus de la branche ; la taille du perroquet */
  const PERCHE=[565,BR+2], PJ=[290,BR-24,-.04], PB=[915,1300,-.12], LPL=260;   /* le perroquet perché ; plume jaune (à gauche sur la branche) ; plume bleue (x, y, angle), à droite dans l'herbe */
  const XM=230;                                           /* Ti Margo, en bas à gauche */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,fin]=K.t;
  const m0=m('00-accroche'), tRegarde=m0('regarde'), tPerroquet=m0('perroquet'), tPlumes=m0('plumes'), tCouleurs=m0('couleurs'), tC=[m0('rouge'),m0('bleu'),m0('jaune')];
  const mq=m('01-question'), tToi=mq('toi'), tCherche=mq('cherche'), tBleueQ=mq('bleue',1), tOu=mq('ou'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tCest=mr('cest'), tPlumeR=mr('plume',1), tHerbe=mr('lherbe'), tBleueR=mr('bleue'), tCiel=mr('ciel'), tLautre=mr('lautre'), tJauneR=mr('jaune'), tSoleil=mr('soleil');
  const mf=m('02-fin'), tBye=mf('bientot');

  /* ---------- le décor : la forêt claire, le tronc, la branche, la prairie ---------- */
  function decor(c){ const g=c.createLinearGradient(0,0,0,940); g.addColorStop(0,'#e3fafc'); g.addColorStop(1,'#ebfbee'); c.fillStyle=g; c.fillRect(0,0,1080,940);
    /* les feuillages du fond, très doux */
    c.fillStyle='#c3fae8'; for(const [x,y,rr] of [[260,120,150],[520,60,130],[820,140,170],[1040,320,120],[660,860,120],[980,860,110]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    /* la prairie */
    const h=c.createLinearGradient(0,930,0,1920); h.addColorStop(0,'#b2f2bb'); h.addColorStop(1,'#69db7c'); c.fillStyle=h; c.beginPath(); c.moveTo(0,950); c.quadraticCurveTo(540,900,1080,940); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    c.strokeStyle='#40c057'; c.lineWidth=7; c.lineCap='round'; for(const [x,y] of [[90,1820],[560,1780],[980,1700],[1010,1430],[140,1000],[620,1290],[930,1480]]){ for(const d of [-14,0,14]){ c.beginPath(); c.moveTo(x+d,y); c.quadraticCurveTo(x+d*1.6,y-30,x+d*2.2,y-50); c.stroke(); } }
    /* le tronc et la branche */
    c.lineJoin='round'; c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.moveTo(-10,0); c.lineTo(110,0); c.quadraticCurveTo(96,500,130,960); c.lineTo(-10,960); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(60,35,15,.35)'; c.lineWidth=5; for(const x of [30,70]){ c.beginPath(); c.moveTo(x,60); c.quadraticCurveTo(x-8,500,x+6,930); c.stroke(); }
    c.fillStyle='#9c6b3c'; c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.moveTo(80,BR-6); c.quadraticCurveTo(500,BR-12,990,BR+4); c.quadraticCurveTo(1004,BR+16,990,BR+28); c.quadraticCurveTo(500,BR+40,80,BR+62); c.closePath(); c.fill(); c.stroke();
    /* trois feuilles au bout de la branche */
    c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; for(const [x,y,a] of [[1010,BR-20,-.6],[1020,BR+40,.5],[960,BR+60,1.2]]){ c.save(); c.translate(x,y); c.rotate(a); c.beginPath(); c.ellipse(0,0,46,20,0,0,7); c.fill(); c.stroke(); c.restore(); } }

  /* ---------- une grosse plume : centre (x, y), angle a ; l = halo doré, pa = lumière pâle ---------- */
  const COUL={bleue:['#1c7ed6','#0b4f8a','#a5d8ff'],jaune:['#ffd43b','#c99700','#fff3bf']};
  const vane=(c,L)=>{ const W=L*.17; c.moveTo(-L*.38,0); c.bezierCurveTo(-L*.2,-W*1.3,L*.3,-W*1.1,L*.5,-2); c.bezierCurveTo(L*.3,W*1.1,-L*.2,W*1.3,-L*.38,0); c.closePath(); };
  function plume(c,x,y,a,nom,{L=LPL,l=0,pa=0,z=1}={}){ if(z<=0) return; const [co,tr,ra]=COUL[nom]; c.save(); c.translate(x,y); c.rotate(a); c.globalAlpha*=z;
    if(l>0){ lueurPS(c,0,0,L*.75,L*.4,l*.8); haloPS(c,cc=>vane(cc,L),l,{ep:24}); }
    if(pa>0) haloPS(c,cc=>vane(cc,L),pa,{pale:true,ep:22});
    c.lineJoin='round'; c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=5; c.beginPath(); vane(c,L); c.fill(); c.stroke();
    c.save(); c.beginPath(); vane(c,L); c.clip(); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=4; for(let k=-3;k<=4;k++){ const px=k*L*.09; c.beginPath(); c.moveTo(px,0); c.lineTo(px+L*.08,-L*.2); c.moveTo(px,0); c.lineTo(px+L*.08,L*.2); c.stroke(); } c.restore();
    c.strokeStyle=ra; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-L*.5,0); c.lineTo(L*.46,0); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(-L*.5,0); c.lineTo(-L*.38,0); c.stroke(); c.restore(); }

  /* ---------- le perroquet : (x, y) = ses pattes ; phi = il se penche ; tete = il penche la tête ; aile 0 repliée → 1 battante ;
     queue = l'angle de la queue (0 pendante) ; kR, kB, kJ = la couleur dite grandit ; lR, lB, lJ = sa lueur ; bec = la plume tenue ---------- */
  function perroquet(c,x,y,{phi=0,tete=0,aile=0,queue=0,kR=1,kB=1,kJ=1,lR=0,lB=0,lJ=0,T=0,bec=null,lBec=0,haut=0}={}){
    c.save(); c.translate(x,y); c.rotate(phi); c.scale(SP,SP); c.lineJoin='round'; c.lineCap='round';
    const zoomA=(k,cx,cy,f)=>{ c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy); f(); c.restore(); };
    const QB=[-12,-70];
    /* la queue : trois longues plumes jaunes */
    zoomA(kJ,QB[0],QB[1],()=>{ c.save(); c.translate(...QB); c.rotate(queue); for(const [da,L] of [[.16,210],[-.14,220],[0,262]]){ c.save(); c.rotate(da); const fq=cc=>{ cc.moveTo(-14,0); cc.quadraticCurveTo(-22,L*.6,0,L); cc.quadraticCurveTo(22,L*.6,14,0); cc.closePath(); }; if(lJ>0) haloPS(c,fq,lJ,{ep:22}); c.fillStyle='#ffd43b'; c.strokeStyle='#c99700'; c.lineWidth=5;
      c.beginPath(); c.moveTo(-14,0); c.quadraticCurveTo(-22,L*.6,0,L); c.quadraticCurveTo(22,L*.6,14,0); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff3bf'; c.lineWidth=4; c.beginPath(); c.moveTo(0,6); c.lineTo(0,L-14); c.stroke(); c.restore(); } c.restore(); });
    /* les pattes */
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; for(const d of [-24,22]){ c.beginPath(); c.roundRect(d-8,-30,16,30,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(d+6,-2,20,9,0,0,7); c.fill(); c.stroke(); }
    /* l'aile du fond : levée de l'autre côté quand il vole, derrière le corps et la tête (les deux ailes font un V) ;
       seulement tête bien baissée : tête droite, sa pointe dépassait du crâne comme une corne */
    if(haut>0) zoomA(kB,-30,-170,()=>{ c.save(); c.globalAlpha*=Math.min(1,haut*1.5)*Math.max(0,Math.min(1,(tete-1.05)/.25)); c.translate(-22,-262); c.rotate(3.8-.15*Math.sin(T*18)); c.fillStyle='#1971c2'; c.strokeStyle='#0b4f8a'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,10); c.quadraticCurveTo(-60,120,-6,232); c.quadraticCurveTo(50,130,44,8); c.quadraticCurveTo(0,-14,-40,10); c.closePath(); c.fill(); c.stroke(); c.restore(); });
    /* le corps et la tête : rouges */
    zoomA(kR,0,-220,()=>{ if(lR>0) haloPS(c,cc=>{ cc.ellipse(0,-170,100,148,-.12,0,7); cc.moveTo(100,-345); cc.arc(18,-345,82,0,7); },lR,{ep:26}); c.fillStyle='#e03131'; c.strokeStyle='#a51d1d'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-170,100,148,-.12,0,7); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(30,-200,30,70,-.2,0,7); c.fill();
      c.save(); c.translate(10,-275); c.rotate(tete); c.translate(-10,275);
      c.fillStyle='#e03131'; c.strokeStyle='#a51d1d'; c.lineWidth=6; c.beginPath(); c.arc(18,-345,82,0,7); c.fill(); c.stroke();
      c.fillStyle='#fff'; c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.ellipse(52,-352,36,30,0,0,7); c.fill(); c.stroke();
      c.fillStyle='#212529'; c.beginPath(); c.arc(54,-356,13,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(58,-360,4,0,7); c.fill();
      /* la plume tenue : SOUS le bec, sans halo (le halo teintait le perroquet) */
      if(bec!==null) plume(c,150+LPL/SP*.42*Math.cos(bec),-318+LPL/SP*.42*Math.sin(bec),bec,'bleue',{L:LPL/SP,l:0});
      /* le bec crochu : le haut ivoire, le bas noir */
      c.fillStyle='#343a40'; c.beginPath(); c.moveTo(86,-318); c.quadraticCurveTo(118,-306,126,-318); c.quadraticCurveTo(108,-292,90,-298); c.closePath(); c.fill();
      c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(84,-382); c.quadraticCurveTo(156,-380,150,-314); c.quadraticCurveTo(140,-332,128,-322); c.quadraticCurveTo(110,-312,86,-314); c.closePath(); c.fill(); c.stroke();
      c.restore(); });
    /* l'aile bleue : repliée sur le flanc, ou qui bat */
    zoomA(kB,-30,-170,()=>{ const rw=.22+aile*(1.6+.8*Math.sin(T*16)), rw2=rw+(2.55+.15*Math.sin(T*18)-rw)*haut;   /* haut : l'aile bat levée EN BIAIS, loin de Ti Margo */ c.save(); c.translate(-22,-262); c.rotate(rw2);
      if(lB>0) haloPS(c,cc=>{ cc.moveTo(-40,10); cc.quadraticCurveTo(-60,120,-6,232); cc.quadraticCurveTo(50,130,44,8); cc.quadraticCurveTo(0,-14,-40,10); cc.closePath(); },lB,{ep:24});
      c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=6; c.beginPath(); c.moveTo(-40,10); c.quadraticCurveTo(-60,120,-6,232); c.quadraticCurveTo(50,130,44,8); c.quadraticCurveTo(0,-14,-40,10); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=5; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(-28+k*24,60); c.quadraticCurveTo(-24+k*20,140,-10+k*12,200-k*20); c.stroke(); } c.restore(); });
    c.restore(); }

  /* ---------- le vol de la réponse ---------- */
  /* il quitte d'abord la branche (il monte, tout droit), puis il descend en se penchant un peu et baisse la tête vers la plume ;
     il la prend par le tuyau, le bec vers le bas : la plume part devant, sous sa tête, loin de son œil, puis elle pend ; la queue suit le corps */
  const PHI=.3, TETE=1.4, KQ=-1.33;
  const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
  const becLoc=(()=>{ const h=rot([140,-43],TETE); return rot([10+h[0],-275+h[1]],PHI).map(v=>v*SP); })();   /* la pointe du bec, tête baissée, corps penché */
  const PRISE=[PB[0]-.42*LPL*Math.cos(PB[2]),PB[1]-.42*LPL*Math.sin(PB[2])];   /* le tuyau de la plume, que le bec attrape */
  const VOL=[PRISE[0]-becLoc[0],PRISE[1]-becLoc[1]];                 /* ses pattes quand il tient la plume en volant */
  const LEVE=[PERCHE[0]+20,PERCHE[1]-80];                             /* il s'élève au-dessus de la branche */
  const V0=[tHerbe+.3,tHerbe+.65], V1=[V0[1],tHerbe+1.45], PE=[V1[1],V1[1]+.45,V1[1]+.8], V2=[V1[1]+.8,V1[1]+2.0];   /* décolle ; descend ; prend la plume ; remonte */
  const W_PEND=1.45;                                                  /* la plume pend du bec, une fois perché */
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  function ouPerroquet(T){ /* → {x, y, phi, tete, aile, queue, tient, w = l'angle de la plume tenue} */
    const base={x:PERCHE[0],y:PERCHE[1],phi:0,tete:0,aile:0,queue:0,tient:false,w:W_PEND};
    if(T<r||T<V0[0]) return base;
    if(T<V0[1]){ const u=douxE(entreE(T,V0[0],V0[1])), [x,y]=lerp(PERCHE,LEVE,u); return {...base,x,y,aile:1}; }
    if(T<V1[1]){ const u=douxE(entreE(T,V1[0],V1[1])), [x,y]=lerp(LEVE,VOL,u), ph=PHI*douxE(Math.min(1,u*1.4));
      return {haut:1,x:x+40*Math.sin(Math.PI*u),y,phi:ph,tete:TETE*douxE(Math.max(0,(u-.3)/.7)),aile:1,queue:KQ*ph,tient:false,w:PB[2]}; }
    if(T<PE[2]) return {haut:1,x:VOL[0],y:VOL[1]+5*Math.sin((T-PE[0])*12),phi:PHI,tete:TETE,aile:1,queue:KQ*PHI,tient:T>=PE[1],w:PB[2]};
    if(T<V2[1]){ const u=douxE(entreE(T,V2[0],V2[1])), x=VOL[0]+(PERCHE[0]-VOL[0])*douxE(Math.max(0,(u-.45)/.55)), y=VOL[1]+(PERCHE[1]-VOL[1])*douxE(Math.min(1,u/.7));   /* il remonte d'abord tout droit, loin de Ti Margo, puis rentre vers la branche */
      return {haut:u<.75?1:Math.max(0,(.95-u)/.2),x,y,phi:PHI*(1-u),tete:TETE*(1-u),aile:u<.9?1:0,queue:KQ*PHI*(1-u),tient:true,w:PB[2]+(W_PEND-PB[2])*Math.min(1,u*1.8)}; }
    return {...base,tient:true}; }

  /* les deux plumes tombent pendant la pause, avant la question */
  const CHUTE=[K.fin('00-accroche')+.15,q+.2];
  function chute(T,dep,arr,i){ const u=entreE(T,CHUTE[0]+i*.12,CHUTE[1]); if(u>=1) return arr; const e=douxE(u);
    return [dep[0]+(arr[0]-dep[0])*e+Math.sin(u*9+i)*40*(1-u),dep[1]+(arr[1]-dep[1])*e,arr[2]+Math.sin(u*7+i*2)*.5*(1-u)]; }

  function dessiner(T){ K.debut();
    if(T<acc+3.5) ceinturePS(fond,860,300,.6);
    const R=T>=r, p=ouPerroquet(T);
    /* les plumes tombées */
    if(T>=CHUTE[0]){ const zJ=entreE(T,CHUTE[0],CHUTE[0]+.3);
      const pJ=chute(T,[520,560],PJ,0), pB=chute(T,[800,935],PB,1);   /* la bleue part SOUS la branche, à droite du perroquet : elle ne traverse ni la branche ni ses pattes */
      const paleQ=!R?luPS(T,tOu-.2,tMontre+1.1)*.5:0;
      plume(fond,pJ[0],pJ[1],pJ[2],'jaune',{z:zJ,pa:R?luPS(T,tLautre-.2,tSoleil+1.4)*.9:paleQ});
      if(!(R&&p.tient)) plume(fond,pB[0],pB[1],pB[2],'bleue',{z:zJ,pa:paleQ,l:R?luPS(T,tPlumeR-.25)*(1-entreE(T,V1[0],PE[0])):0}); }
    /* le perroquet : la tête penchée d'un côté puis de l'autre pendant la question */
    const tete=T>=tCherche-.2&&T<r?.22*Math.sin((T-tCherche)*1.6)*douxE(entreE(T,tCherche-.2,tCherche+.4)):(T>=r&&T<r+1?.22*Math.sin((T-tCherche)*1.6)*(1-entreE(T,r,r+1)):0);
    const k=t=>1+.18*Math.sin(Math.PI*entreE(T,t-.15,t+.55)), lu=t=>luPS(T,t-.15,t+1.1);
    const aileA=T<r?.5*Math.max(0,Math.sin(Math.PI*entreE(T,tPlumes-.2,tCouleurs+.6))):0;
    perroquet(dev,p.x,p.y,{phi:p.phi,tete:tete+p.tete,aile:Math.max(p.aile,aileA),haut:p.haut||0,queue:p.queue,T,
      kR:k(tC[0]),kB:k(tC[1]),kJ:k(tC[2]),lR:luPS(T,tC[0]-.15,tC[1]-.35,.25),lB:luPS(T,tC[1]-.15,tC[2]-.35,.25),lJ:luPS(T,tC[2]-.15,tC[2]+.9,.3),
      bec:p.tient?p.w-p.phi-tete-p.tete:null});
    K.nuit(T); }

  miniPSv(acc+9.9,'<span style="color:#e03131">Rouge</span>,<br><span style="color:#1c7ed6">bleu</span>,<br><span style="color:#e8a400">jaune</span> !',{y:1110,fs:76,x:665,w:385});
  const f=K.film({ titre:'La plume du perroquet', cuts:[],
    jouer(P,T,cam){ const g=gestesPS(P,T);
      /* gestes LOCAUX : la main reste à plus de 40 px de la tête (coucou, montrer, pouce) ; le coucou commun touchait presque l'œil */
      g.salut=(t,d=1.4)=>{ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.42,2.1+.55*e,.3); P.cd.set(1.08,1.82,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.25*e; };
      g.montre=()=>{ P.gesteD='index'; P.md.set(1.32,2.62+Math.sin(T*3)*.04,.42); P.cd.set(1.0,1.9,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; };
      g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.3,2.35+Math.sin(T*4)*.05,.45); P.cd.set(.95,1.75,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; };
      camPSv(cam); scene.sansCrayon=true; scene.taille=1; scene.y=0; dessiner(T); placerV(XM,.15);
      if(window.MINI){ g.fier(); return; }
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tRegarde-.3&&T<tPlumes-.3?g.montre():(T>=tC[0]-.3?g.montre():g.ouvre());
      else if(T<r) T<K.fin('01-question')?(T<tToi+.6?g.ouvre():g.regarde()):(g.regarde(),P.tetZ=-.13,P.paupiere=-1.1);
      else if(T<fin) T<tCest-.3?g.ouvre():(T<V0[0]?g.montre():(T<V2[1]?g.regarde():g.fier()));
      else T<tBye-.2?g.fier():g.salut(T-tBye+.2,3.4); } });
  f.question.rebours=12; return f;
};
