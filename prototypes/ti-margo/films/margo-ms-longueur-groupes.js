/* MOYENNE SECTION, SHORT 23 « Les crayons » (ms_longueur_groupes), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §6.
   Trois pots sur la table : rouge (crayons courts), jaune (moyens), bleu (longs). Ti Margo tient un crayon tout usé (main 3D au pixel MAIN).
   Question : pot ROUGE à gauche, jaune au milieu, bleu à droite → le rouge ; réponse : il se pose à côté d'un crayon du pot rouge, même longueur. */
FILMS['longueur-groupes']=function(outils){
  const PX=[170,560,900], PB=1040, PH=240, LC=[150,280,400], MAIN=[705,1225], TABLE=890, POSE=1085, XC=[340,392];   /* relecture 4 : pots plus bas (titre de la miniature), comparaison dans le passage entre pot rouge et pot jaune */
  const POT=[['#e03131','#a61e1e'],['#fab005','#e67700'],['#1c7ed6','#1864ab']], CR=[['#2f9e44','#7950f2','#f76707'],['#e64980','#20c997','#1c7ed6'],['#fab005','#e03131','#2f9e44']];
  const DUR={'00-accroche':11.529,'01-question':12.583,'01b-reponse':8.963,'02-jeu':14.165};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tCrayons0=a0('crayons'), tRouge0=a0('rouge'), tJaune0=a0('jaune'), tBleu0=a0('bleu');
  const mq=m('01-question'), tUse=mq('use'), tLongueur=mq('longueur'), tQuel=mq('quel');
  const mr=m('01b-reponse'), tCourt=mr('court'), tComme=mr('comme'), tRougeR=mr('rouge'), tHop=mr('hop'), tRougeR2=mr('rouge',2);
  const mj=m('02-jeu'), tCrayonsJ=mj('crayons'), tCourtsJ=mj('courts'), tLongsJ=mj('longs'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#e3fafc'; c.fillRect(0,0,1080,TABLE); c.fillStyle='rgba(21,170,191,.08)'; for(let y=0;y<TABLE;y+=80) c.fillRect(0,y,1080,40);
    /* un dessin d'enfant punaisé au mur */
    c.save(); c.translate(540,320); c.rotate(.06); c.scale(.8,.8); c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.fillRect(-120,-90,240,180); c.strokeRect(-120,-90,240,180);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(60,-30,30,0,7); c.fill(); c.fillStyle='#e8590c'; c.fillRect(-80,0,80,60); c.beginPath(); c.moveTo(-90,0); c.lineTo(-40,-50); c.lineTo(10,0); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-90,8,0,7); c.fill(); c.restore();
    /* la table */
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.fillRect(0,TABLE,1080,1030); c.beginPath(); c.moveTo(0,TABLE); c.lineTo(1080,TABLE); c.stroke();
    c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=4; for(let y=TABLE+70;y<1920;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }
  /* un gros crayon debout : (x, yBas) = le bout du bas, L = sa longueur (la pointe en haut) ; a = penché */
  function crayon(c,x,yBas,L,coul,{a=0,l=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); if(l>0){ lueurMS(c,0,-L/2,46,L*.6,l*.8); haloMS(c,cc=>cc.roundRect(-26,-L,52,L,12),l*.9,{ep:14}); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.beginPath(); c.roundRect(-22,-L+58,44,L-58,5); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-8,-L+62,10,L-68);
    c.fillStyle='#f4d58d'; c.beginPath(); c.moveTo(-22,-L+58); c.lineTo(22,-L+58); c.lineTo(0,-L); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(-8,-L+18); c.lineTo(8,-L+18); c.lineTo(0,-L); c.closePath(); c.fill(); c.restore(); }
  /* un pot : le dos, les crayons (le bas au fond du pot : même départ), puis le devant */
  function pot(c,i,{l=0,lc=0,n=3,xs=null,cols=null}={}){ const x=PX[i], [k,f]=POT[i]; xs=xs||[-60,0,60]; cols=cols||CR[i]; if(l>0){ lueurMS(c,x,PB-PH,200,260,l*.8); haloMS(c,cc=>cc.roundRect(x-115,PB-PH,230,PH,28),l*.9,{ep:18}); }
    for(let j=0;j<n;j++) crayon(c,x+xs[j],PB-24,PH-24+LC[i],cols[j],{a:(n===4?j-1.5:j-1)*.07,l:lc});
    c.save(); c.fillStyle=k; c.strokeStyle=f; c.lineWidth=7; c.beginPath(); c.moveTo(x-115,PB-PH); c.lineTo(x+115,PB-PH); c.lineTo(x+100,PB); c.lineTo(x-100,PB); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(x-76,PB-PH+30,32,PH-62); c.restore(); }

  function dessiner(T){ K.debut();
    if(window.MINI){ /* miniature : le dessin punaisé passerait sous le titre, on le cache (mur nu) */ fond.fillStyle='#e3fafc'; fond.fillRect(400,200,280,240); fond.fillStyle='rgba(21,170,191,.08)'; for(let y=240;y<440;y+=80) fond.fillRect(400,y,280,40); }
    if(T>=jeu){ const G=[[tCourtsJ,0,[140,235,330],'courts'],[tLongsJ,2,[720,820,920],'longs']];
      for(const [t,i,X] of G){ const z=entreE(T,tCrayonsJ-.6,tCrayonsJ+.1), l=luMS(T,t-.3,t+1.4)*.9; if(z<=0) continue; fond.save(); fond.globalAlpha=z; if(l>0) lueurMS(fond,X[1],PB-40-(PH-24+LC[i])/2,170,(PH-24+LC[i])*.6,l);
        X.forEach((x,j)=>crayon(fond,x,PB-40,PH-24+LC[i],CR[i][j],{a:-.05+j*.05})); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ for(let i=0;i<3;i++){ const t=[tRouge0,tJaune0,tBleu0][i], z=entreE(T,tCrayons0-.4+i*.2,tCrayons0+.3+i*.2); if(z<=0) continue; fond.save(); fond.globalAlpha=z; pot(fond,i,{lc:luMS(T,t-.3,t+1.3)*.9}); fond.restore(); }
      if(T<tCrayons0-.3) ceintureMS(fond,540,620,.7);
      K.nuit(T); return; }
    const R=T>=r, sort=R?douxE(entreE(T,tComme-.2,tComme+.8)):0, rentre=R?douxE(entreE(T,tHop-.1,tHop+.8)):0;
    /* le crayon usé : dans la main de Ti Margo (penché vers la droite, sous les pots), puis debout dans le passage à côté d'un crayon du pot rouge ;
       à « Hop », les deux rentrent DANS le pot rouge, qui a alors quatre crayons */
    const Lu=PH-24+LC[0], v=R?douxE(entreE(T,tCourt-.3,tCourt+.7)):0, X4=[-72,-24,24,72];
    const lr=luMS(T,tComme-.3,tHop)*.8, lu=!R?luMS(T,tUse-.3,tQuel)*.8:luMS(T,tCourt-.3,tHop)*.9;
    if(rentre>0&&rentre<1){ const lift=Math.sin(Math.PI*rentre)*150;
      crayon(fond,XC[0]+(PX[0]+X4[2]-XC[0])*rentre,POSE+(PB-24-POSE)*rentre-lift,Lu,CR[0][2],{l:lr});
      crayon(fond,XC[1]+(PX[0]+X4[3]-XC[1])*rentre,POSE+(PB-24-POSE)*rentre-lift,Lu,'#7048e8',{l:lu}); }
    for(let i=0;i<3;i++){ const pale=!R?luMS(T,tQuel-.4)*.55:0; if(pale>0) lueurMS(fond,PX[i],PB-PH,200,240,pale);
      const o={l:R&&i===0?luMS(T,tRougeR-.3)*.9:0};
      if(i===0&&sort>0){ if(rentre<1){ o.n=2; o.xs=[-60+(X4[0]+60)*rentre,X4[1]*rentre]; } else { o.n=4; o.xs=X4; o.cols=[...CR[0],'#7048e8']; } }
      pot(fond,i,o); }
    if(sort>0&&rentre<=0){ const xa=PX[0]+60+(XC[0]-PX[0]-60)*sort, ya=PB-24+(POSE-PB+24)*sort-Math.sin(Math.PI*sort)*80; crayon(dev,xa,ya,Lu,CR[0][2],{l:lr}); }
    if(rentre<=0){ const x0=MAIN[0], y0=MAIN[1]+50; crayon(dev,x0+(XC[1]-x0)*v,y0+(POSE-y0)*v,Lu,'#7048e8',{a:(1-v)*1.0,l:lu}); }
    if(R&&v>=1&&T<tHop){ const lv=luMS(T,tComme+.6,tHop); if(lv>0){ dev.save(); dev.globalAlpha=lv; dev.setLineDash([14,10]); dev.strokeStyle='#e8590c'; dev.lineWidth=6; dev.beginPath(); dev.moveTo(300,POSE-Lu); dev.lineTo(440,POSE-Lu); dev.stroke(); dev.beginPath(); dev.moveTo(300,POSE+2); dev.lineTo(440,POSE+2); dev.stroke(); dev.restore(); } }
    K.nuit(T); }

  function versV(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry), cy=(SOL_V-960)/PPU_V; let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_V-z)/D_V; mx=((X_V(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((cy+(960-py)/PPU_V*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.gesteD='poing'; P.tetY=.3; P.regY=.3; }
  miniMSv(tBleu0+.6,'<span style="color:#e8590c">Courts, moyens, longs</span>',{y:215,fs:70,x:90,w:900});
  const f=K.film({ titre:'Les crayons', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tRouge0-.3?g.ouvre():(T<tBleu0+.8?g.montre():g.fier());
      else if(T<r){ g.fier(); versV(P,...MAIN); }
      else if(T<jeu){ if(T<tCourt-.3){ g.fier(); versV(P,...MAIN); } else T<tRougeR-.3?g.regarde():g.fier(); }
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
