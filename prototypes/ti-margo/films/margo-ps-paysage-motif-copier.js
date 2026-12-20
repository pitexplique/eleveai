/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 22 : « La guirlande du sapin » (micro ps_motif_copier), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§21, numéro 22 à la suite du lot 2). Je regarde le modèle, une boule après l'autre,
   et je mets la même. Mot nouveau : la même. Aucun nombre dit ni montré.
   Le modèle tendu EN HAUT, le fil de Ti Margo JUSTE DESSOUS, boule sous boule.
   Question : bleue, orange, bleue, … quelle boule je mets ? → l'ORANGE, à gauche ; la bleue, à droite (la boule d'à côté recopiée).
   12 s de silence.
   ============================================================ */
FILMS['motif-copier']=function(outils){
  const DUR={'00-accroche':9.633,'01-regarder':11.91,'02-la-meme':13.686,'03-question':13.131,'03b-reponse':13.192,'04-jeu':15.57};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,reg,mem,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tSapin=m0('sapin'), tMur=m0('mur'), tGuir0=m0('guirlande'), tMeme0=m0('meme');
  const m1=m('01-regarder'), tGuir1=m1('guirlande'), tR1=m1('rouge',1), tR2=m1('rouge',2), tJ1=m1('jaune',1), tJ2=m1('jaune',2);
  const m2=m('02-la-meme'), tR3=m2('rouge',1), tR4=m2('rouge',2), tJ3=m2('jaune',1), tJ4=m2('jaune',2),
    tP=[m2('rouge',3),m2('jaune',3),m2('rouge',4),m2('jaune',4)], tMeme2=m2('meme');
  const mq=m('03-question'), tAutre=mq('autre'), tModele=mq('modele'), tQuelle=mq('quelle');
  const mr=m('03b-reponse'), tDern=mr('derniere'), tOr1=mr('orange',1), tOr2=mr('orange',2), tPr=[mr('bleue',1),mr('orange',3),mr('bleue',2),mr('orange',4)], tMemeR=mr('meme');
  const mj=m('04-jeu'), tCh1=mj('chaussure',1), tLiv=mj('livre'), tCh2=mj('chaussure',2), tMemeJ=mj('meme'), tBye=mj('bientot');

  /* les boules : 4 places, le modèle en haut, le fil de Ti Margo dessous */
  const XS=[790,1020,1250,1480], RB=100, FH=108, FB=398;
  const CY=f=>f+28+RB;                          /* centre d'une boule pendue au fil f */
  const CO={rouge:['#ff6b6b','#c92a2a'],jaune:['#ffe066','#e8a400'],bleue:['#74c0fc','#1864ab'],orange:['#ffa94d','#d9480f'],vert:['#8ce99a','#2b8a3e']};

  function decor(c){ /* le mur du salon, papier peint à rayures douces */
    let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#fff4e6'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1920;x+=96) c.fillRect(x,0,40,780);
    /* le parquet */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b87a3f'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(92,58,30,.25)'; c.lineWidth=4; for(let x=0;x<1920;x+=120){ c.beginPath(); c.moveTo(x,780); c.lineTo(x+(x-960)*.25,1080); c.stroke(); }
    c.fillStyle='#fff'; c.fillRect(0,766,1920,16);
    /* le sapin, tout à droite, dans son pot */
    c.fillStyle='#8a5a2b'; c.fillRect(1745,770,50,70);
    for(const [y0,y1,w] of [[200,460,165],[360,660,205],[520,830,215]]){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=6; c.lineJoin='round';
      c.beginPath(); c.moveTo(1770,y0); c.lineTo(1770+w*.62,y1); c.quadraticCurveTo(1770,y1+30,1770-w*.62,y1); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=6; c.beginPath(); c.moveTo(1700,830); c.lineTo(1840,830); c.lineTo(1820,940); c.lineTo(1720,940); c.closePath(); c.fill(); c.stroke(); }

  /* un fil tendu entre deux clous */
  function fil(c,y){ c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(650,y); c.quadraticCurveTo(1135,y+14,1620,y); c.stroke();
    c.fillStyle='#495057'; for(const x of [650,1620]){ c.beginPath(); c.arc(x,y,12,0,7); c.fill(); } }
  /* une grosse boule de Noël : centre (x, y), couleur, lumière ; attache = le petit crochet vers le fil */
  function boule(c,x,y,co,l=0,{attache=true,s=1}={}){ const R=RB*s; lueurPS(c,x,y,R+46,R+46,l); const [cl,cf]=CO[co];
    if(attache){ c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(x,y-R-26*s); c.lineTo(x,y-R-8*s); c.stroke(); }
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-20*s,y-R-12*s,40*s,22*s,5); c.fill(); c.stroke();
    const g=c.createRadialGradient(x-R*.35,y-R*.35,R*.1,x,y,R); g.addColorStop(0,'#fff'); g.addColorStop(.25,cl); g.addColorStop(1,cf);
    c.fillStyle=g; c.strokeStyle=cf; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); }
  /* la place vide qui brille */
  function place(c,x,y,T){ const p=.55+.45*Math.sin(T*4); haloPS(c,cc=>cc.arc(x,y,RB+6,0,7),.5+.5*p,{ep:20});
    c.save(); c.setLineDash([22,16]); c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.arc(x,y,RB,0,7); c.stroke(); c.restore(); }
  /* le panier de boules, par terre */
  function panier(c,x){ const y=940; ombrePS(c,x,y+4,190,22,.25);
    for(const [dx,dy,co] of [[-90,-150,'rouge'],[0,-170,'jaune'],[90,-150,'bleue'],[-45,-120,'orange'],[50,-115,'rouge']]) boule(c,x+dx,y+dy,co,0,{attache:false,s:.55});
    c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-170,y-140); c.lineTo(x+170,y-140); c.lineTo(x+140,y); c.lineTo(x-140,y); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; for(let k=y-118;k<y;k+=24){ c.beginPath(); c.moveTo(x-170,k); c.lineTo(x+170,k); c.stroke(); } c.restore();
    c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-170,y-140); c.lineTo(x+170,y-140); c.lineTo(x+140,y); c.lineTo(x-140,y); c.closePath(); c.stroke(); }
  const PX=1130, PB=[PX,800];                       /* le panier ; d'où partent les boules */
  /* une boule qui part du panier (ou d'ailleurs) et monte se pendre au fil */
  function vole(c,[x0,y0],[x1,y1],u,co,l=0){ const v=douxE(u); boule(c,x0+(x1-x0)*v,y0+(y1-y0)*v-130*Math.sin(Math.PI*v),co,l,{attache:v>.97}); }
  /* le jeu : une chaussure, un livre */
  function chaussure(c,x,y,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.translate(x,y); c.scale(1.3,1.3); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); c.moveTo(-110,40); c.lineTo(-110,-60); c.quadraticCurveTo(-60,-70,-30,-40); c.quadraticCurveTo(40,-10,100,0); c.quadraticCurveTo(125,10,120,40); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-116,34,242,18); c.strokeRect(-116,34,242,18); c.strokeStyle='#fff'; c.lineWidth=6; for(const k of [-50,-25,0]){ c.beginPath(); c.moveTo(k-12,-38-k*.35); c.lineTo(k+12,-22-k*.35); c.stroke(); } c.restore(); }
  function livre(c,x,y,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.translate(x,y); c.scale(1.35,1.35); c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=7; c.beginPath(); c.roundRect(-85,-105,170,210,10); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(70,-95,14,190); c.fillStyle='#ffe066'; c.beginPath(); c.arc(0,-10,40,0,7); c.fill(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const xs=[810,1130,1450], haut=[[chaussure,tCh1],[livre,tLiv],[chaussure,tCh2]];
      /* ml4 : la file du grand posée sur une étagère (dessus y 480), la copie posée sur le parquet (y 930) ; bas du livre = y + 142, de la chaussure = y + 68 */
      const ES=480, SO=930, yB=(f,b)=>f===livre?b-142:b-68;
      fond.fillStyle='#c98a4b'; fond.strokeStyle='#7c4f30'; fond.lineWidth=6; for(const x of [700,1560]){ fond.beginPath(); fond.moveTo(x-14,ES+26); fond.lineTo(x+14,ES+26); fond.lineTo(x,ES+96); fond.closePath(); fond.fill(); fond.stroke(); }
      fond.beginPath(); fond.roundRect(640,ES,980,28,8); fond.fill(); fond.stroke();
      haut.forEach(([f,t],i)=>f(fond,xs[i],yB(f,ES),entreE(T,t-.6,t)));
      haut.forEach(([f],i)=>{ const z=entreE(T,tMemeJ-.6+i*.25,tMemeJ+i*.25); if(z>0) ombrePS(fond,xs[i],SO+4,150,16,.25*z); f(fond,xs[i],yB(f,SO),z); }); }
    else if(T>=q){ const enR=T>=r, mod=['bleue','orange','bleue','orange'], sien=['bleue','orange','bleue'];
      fil(fond,FH); fil(fond,FB);
      mod.forEach((co,i)=>{ let l=0; if(enR){ l=i===3?luPS(T,tDern-.3,tOr2-.2):0; l=Math.max(l,luPS(T,tPr[i]-.15,tPr[i]+.5)*.9,luPS(T,tMemeR-.3)); }
        else l=luPS(T,tAutre-.2,tAutre+1.4)*.6; boule(fond,XS[i],CY(FH),co,l); });
      sien.forEach((co,i)=>boule(fond,XS[i],CY(FB),co,enR?Math.max(luPS(T,tPr[i]-.15,tPr[i]+.5)*.9,luPS(T,tMemeR-.3)):0));
      /* le plateau des deux choix */
      ombrePS(fond,1135,945,430,24,.28); fond.fillStyle='#ffd8a8'; fond.strokeStyle='#c2570c'; fond.lineWidth=6; fond.beginPath(); fond.roundRect(735,900,800,34,14); fond.fill(); fond.stroke();
      const OR=[930,797], BL=[1340,797], monte=enR?entreE(T,tOr2-.7,tOr2+.1):0;
      if(monte<1) place(fond,XS[3],CY(FB),T);
      boule(fond,BL[0],BL[1],'bleue',0,{attache:false});
      if(monte<=0) boule(fond,OR[0],OR[1],'orange',0,{attache:false});
      else vole(fond,OR,[XS[3],CY(FB)],monte,'orange',Math.max(luPS(T,tOr2-.4),luPS(T,tPr[3]-.15,tPr[3]+.5)*.9)); }
    else { const n1=T>=reg; fil(fond,FH); fil(fond,FB); if(!window.MINI) panier(fond,PX);  /* miniature : sans le panier, la phrase descend sur le plancher */
      const mod=['rouge','jaune','rouge','jaune'], dit=[tR1,tJ1,tR3,tJ3], pose=[tR2,tJ2,tR4,tJ4];
      mod.forEach((co,i)=>{ let l=0; if(!n1) l=luPS(T,tGuir0-.3,tGuir0+1.3)*.7;
        else { l=luPS(T,dit[i]-.25,pose[i]+.6); if(T>=mem) l=Math.max(l,luPS(T,tP[i]-.15,tP[i]+.5)*.9,luPS(T,tMeme2-.3)); }
        boule(fond,XS[i],CY(FH),co,l); });
      if(n1) mod.forEach((co,i)=>{ const u=entreE(T,pose[i]-.8,pose[i]+.05); if(u<=0) return;
        const l=T>=mem?Math.max(luPS(T,tP[i]-.15,tP[i]+.5)*.9,luPS(T,tMeme2-.3)):0; vole(fond,PB,[XS[i],CY(FB)],u,co,l); });
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1450,860,.62); }
    K.nuit(T); }

  miniPS(tMeme2+.5,'Je regarde,<br>et je fais la <span style="color:#d9480f">même</span> !',{y:665,fs:72,x:690,w:900});
  const f=K.film({ titre:'La guirlande du sapin', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<reg) T>=tSapin-.4&&T<tMur-.3?g.montre():(T>=tMur-.3&&T<tMeme0-.4?g.regarde():g.fier());
      else if(T<q){ const pose=[tR2,tJ2,tR4,tJ4]; if(pose.some(t=>T>=t-.9&&T<t+.2)) g.donne(); else if(T>=tMeme2-.3) g.fier(); else g.regarde(); }
      else if(T<r) T<K.fin('03-question')?(T<tQuelle?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tOr2-.9&&T<tOr2+.2?g.donne():(T>=tMemeR-.3?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
