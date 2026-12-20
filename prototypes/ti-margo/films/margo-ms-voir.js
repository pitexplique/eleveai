/* MOYENNE SECTION, SHORT 05 « La coccinelle du potager » (ms_quantite_voir), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §1.
   Trois points sur une aile, trois sur l'autre : six, d'un coup d'œil. Question : trois coccinelles sur leurs feuilles,
   rouge (2 et 2) à gauche, orange (3 et 2) au milieu, JAUNE (3 et 3) à droite → la jaune. 12 s de silence. */
FILMS['voir']=function(outils){
  const DUR={'00-accroche':15.094,'01-question':11.963,'01b-reponse':9.296,'02-jeu':12.844};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tChut=m0('chut'), tProm=m0('promene'), tAile1=m0('trois',1), tAile2=m0('trois',2), tEt=m0('trois',3), tSix=m0('six');
  const mq=m('01-question'), tVoici=mq('voici'), tMontre=mq('montre-la');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tT1=mr('trois',1), tT2=mr('encore'), tSixR=mr('six');
  const mj=m('02-jeu'), tLeve=mj('leve'), tTT=mj('trois',2), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,600);
    nuageMS(c,260,300,.8); nuageMS(c,820,250,.6);
    /* la barrière du potager */
    c.fillStyle='#c08552'; c.strokeStyle='#7c4f24'; c.lineWidth=5; c.fillRect(0,470,1080,22); c.fillRect(0,530,1080,22); for(let x=20;x<1080;x+=90){ c.beginPath(); c.moveTo(x,600); c.lineTo(x,440); c.lineTo(x+26,420); c.lineTo(x+52,440); c.lineTo(x+52,600); c.closePath(); c.fill(); c.stroke(); }
    /* la terre, des rangs de petites pousses */
    g=c.createLinearGradient(0,600,0,1920); g.addColorStop(0,'#a9744f'); g.addColorStop(1,'#7a4f2e'); c.fillStyle=g; c.fillRect(0,600,1080,1320);
    c.strokeStyle='rgba(60,35,15,.25)'; c.lineWidth=8; for(const y of [660,1180,1420,1640,1860]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.fillStyle='#69db7c'; for(const y of [650,1170,1410]) for(let x=40;x<1080;x+=110){ c.beginPath(); c.ellipse(x-10,y-14,10,22,-.5,0,7); c.ellipse(x+10,y-14,10,22,.5,0,7); c.fill(); } }

  /* une grande feuille de salade, (x, y) = son centre */
  function feuille(c,x,y,w,h,l=0){ if(l>0) lueurMS(c,x,y,w*.62,h*.6,l); c.save(); c.translate(x,y); c.fillStyle='#8ce99a'; c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); const N=18; for(let i=0;i<=N;i++){ const a=i/N*2*Math.PI, rr=1+.06*Math.sin(a*9); const px=Math.cos(a)*w/2*rr, py=Math.sin(a)*h/2*rr; i?c.lineTo(px,py):c.moveTo(px,py); } c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(43,138,62,.55)'; c.lineWidth=6; c.beginPath(); c.moveTo(0,h*.46); c.lineTo(0,-h*.42); for(const k of [-.25,0,.25]){ c.moveTo(0,h*k); c.lineTo(-w*.3,h*(k-.18)); c.moveTo(0,h*k); c.lineTo(w*.3,h*(k-.18)); } c.stroke(); c.restore(); }
  /* une coccinelle vue de dessus, la tête en haut : (x, y) = le centre du dos ; nG, nD = les points de chaque aile ; LG, LD = la lumière d'une aile */
  const PTS={2:[[.5,-.25],[.45,.42]],3:[[.42,-.38],[.62,.08],[.38,.5]]};
  const CO={rouge:['#fa5252','#a51111'],orange:['#ff922b','#c2410c'],jaune:['#ffd43b','#b08000']};
  function cocci(c,x,y,w,coul,nG,nD,{LG=0,LD=0,lueur=0,pas=0,a=0}={}){ const rx=w/2, ry=w*.56, [cl,cf]=CO[coul]; if(lueur>0) haloMS(c,cc=>cc.ellipse(x,y,rx+14,ry+14,a,0,7),lueur);
    c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.lineCap='round';
    /* les pattes : elles bougent quand elle marche */
    c.strokeStyle='#212529'; c.lineWidth=w*.035; for(const d of [-1,1]) for(const [k,yy] of [[0,-.4],[1,0],[2,.4]]){ const b=Math.sin(pas*9+k*2+(d>0?Math.PI:0))*.12; c.beginPath(); c.moveTo(d*rx*.8,ry*yy); c.lineTo(d*rx*1.18,ry*(yy+b-.1)); c.stroke(); }
    /* la tête, les antennes */
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-ry*.92,rx*.5,ry*.36,0,0,7); c.fill(); c.lineWidth=w*.025; c.strokeStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*rx*.15,-ry*1.18); c.quadraticCurveTo(d*rx*.3,-ry*1.5,d*rx*.45,-ry*1.48); c.stroke(); }
    c.fillStyle='#fff'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*rx*.24,-ry*1.02,w*.05,0,7); c.fill(); }
    /* les deux ailes */
    for(const [d,n,L] of [[-1,nG,LG],[1,nD,LD]]){ c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=w*.025; c.beginPath(); c.ellipse(0,ry*.05,rx,ry*.92,0,d<0?Math.PI/2:-Math.PI/2,d<0?Math.PI*1.5:Math.PI/2); c.closePath(); c.fill(); c.stroke();
      if(L>0){ c.clip(); c.fillStyle=`rgba(255,236,153,${.3*Math.min(1,L)})`; c.fillRect(d<0?-rx:0,-ry,rx,ry*2); } c.restore();
      PTS[n].forEach(([px,py])=>{ const X=d*px*rx, Y=py*ry; if(L>0) lueurMS(c,X,Y,w*.15,w*.15,L*.8); c.fillStyle='#212529'; c.beginPath(); c.arc(X,Y,w*.085*(1+.15*Math.min(1,L)),0,7); c.fill(); }); }
    c.strokeStyle='#212529'; c.lineWidth=w*.03; c.beginPath(); c.moveTo(0,-ry*.62); c.lineTo(0,ry*.96); c.stroke(); c.restore(); }

  const QX=[188,540,892], QY=740, QC=[['rouge',2,2],['orange',3,2],['jaune',3,3]];

  function dessiner(T){ K.debut();
    if(T>=jeu){ fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,1920); fond.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) fond.fillRect(x,0,52,1920);
      /* relecture 4 : les deux poings sont là dès le début du jeu (plus d'écran vide), les doigts se lèvent au « lève » ; mains écartées, les pouces ne se touchent plus */
      const v=entreE(T,jeu+.2,jeu+.8), n=T>=tLeve-.1?3:0, l=luMS(T,tTT-.25,tBye-.5); if(v>0){ fond.save(); fond.globalAlpha=v; mainDoigtsMA(fond,830,960,3,n,'#f783ac',{lueur:l}); mainDoigtsMA(fond,250,960,3,n,'#4dabf7',{droite:false,lueur:l}); fond.restore(); }
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r;
      QC.forEach(([coul,g,d],i)=>{ const lv=!R&&T<tVoici+2?luMS(T,tVoici-.2+i*.35,tVoici+.5+i*.35)*.6:0; feuille(fond,QX[i],QY,300,440,lv);
        const bon=i===2&&R; cocci(fond,QX[i],QY,230,coul,g,d,{lueur:bon?luMS(T,tJaune-.25):0,LG:bon?Math.max(luMS(T,tT1-.2),luMS(T,tSixR-.2,tSixR+.9)):0,LD:bon?Math.max(luMS(T,tT2-.2),luMS(T,tSixR-.2,tSixR+.9)):0}); });
      K.nuit(T); return; }
    /* la grande feuille ; la coccinelle arrive en marchant, s'arrête au milieu */
    feuille(fond,540,700,860,660);   /* relecture 4 : un peu plus bas, le titre de la miniature ne la couvre plus */
    const u=entreE(T,tChut+.2,tAile1-.4), x=300+(540-300)*douxE(u), y=820+(690-820)*douxE(u), a=-.55*(1-douxE(u))+.08*Math.sin(u*Math.PI*3)*(1-u);
    cocci(fond,x,y,380,'rouge',3,3,{pas:u<1&&u>0?T:0,a,LG:Math.max(luMS(T,tAile1-.25,tAile2-.3),luMS(T,tEt-.2)),LD:Math.max(luMS(T,tAile2-.25,tEt-.3),luMS(T,tEt-.2)),lueur:luMS(T,tSix-.2)});
    if(T<tChut) ceintureMS(fond,880,1050,.7);
    K.nuit(T); }

  miniMSv(tSix+.3,'Six, <span style="color:#c92a2a">d’un coup d’œil</span> !',{y:216,fs:74,x:50,w:980});
  const f=K.film({ titre:'La coccinelle du potager', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tProm?g.oups():(T<tAile1-.3?g.regarde():(T<tSix-.3?g.montre():g.fier()));
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tJaune-.2?g.ouvre():(T<tSixR-.2?g.montre():g.fier());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
