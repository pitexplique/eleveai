/* MOYENNE SECTION 31 « Le mobile du bébé » (ms_forme_pareille), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §6.
   Une forme qui tourne reste la même forme. La chambre du bébé, le berceau, le mobile (carré rouge, triangle bleu, disque jaune) ;
   gros plan sur le carré qui tourne sur sa pointe (quatre côtés qui s'éclairent), puis sur le triangle qui tourne pointe en bas (trois côtés).
   Question : le triangle vert de Ti Margo ; trois formes orange : carré sur sa pointe à gauche, disque au milieu, TRIANGLE pointe en bas
   à droite → il tourne et vient recouvrir le vert. 12 s de silence. */
FILMS['forme-pareille']=function(){
  const MX=[1150,1450,1750], MY=380, MS=220, GX=1200, GY=500, CX=[800,1240,1680], CY=780, CW=345, VERT=[580,318], SQ=260;
  const K=kitMS({'00-accroche':10.499,'01-carre':23.813,'02-triangle':18.86,'03-question':13.235,'03b-reponse':13.197,'04-jeu':14.766},
    {chambre:decorChambre,chambreQ:decorChambreQ,mur:decorMur,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,car,tri]=K.t;
  const m0=K.m('00-accroche'), tMobile=m0('mobile'), tFormes0=m0('formes'), tTournent=m0('tournent');
  const m1=K.m('01-carre'), tCarre1=m1('carre',1), tTourne1=m1('tourne'), tOh1=m1('oh'), tPointe1=m1('pointe'), tCotes1=m1('cotes',1), c1=[m1('un',1),m1('un',2),m1('un',3),m1('un',4)], tQuatre1=m1('quatre'), tPareils1=m1('pareils'), tMeme1=m1('meme');
  const m2=K.m('02-triangle'), tTri2=m2('triangle',1), tTourne2=m2('tourne'), tPointe2=m2('pointe'), c2=[m2('un',1),m2('un',2),m2('un',3)], tTrois2=m2('trois'), tMeme2=m2('meme',1), tTournee2=m2('tournee');
  const mq=K.m('03-question'), tVerteQ=mq('verte'), tOrange=mq('orange'), tLaquelle=mq('laquelle'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), tCelleci=mr('celleci'), tTourneR=mr('tourne'), tCotesR=mr('cotes'), tPointesR=mr('pointes'), tFormeR=mr('forme'), tTourneeR=mr('tournee');
  const mj=K.m('04-jeu'), tLivre=mj('livre'), tTourneJ=mj('tournele'), tChangeJ=mj('change'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorChambre(c){ chambreMS(c,{sol:790,fenetre:[592,150,380,290]});
    /* le berceau : montants, barreaux, matelas, couverture */
    c.save(); c.lineJoin='round'; c.fillStyle='#fff'; c.strokeStyle='#b08968'; c.lineWidth=7;
    c.beginPath(); c.roundRect(1180,650,600,40,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(1180,880,600,36,10); c.fill(); c.stroke();
    for(const x of [1170,1770]){ c.beginPath(); c.roundRect(x-16,600,40,360,10); c.fill(); c.stroke(); }
    c.fillStyle='#ffd8e4'; c.beginPath(); c.roundRect(1210,800,540,80,20); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(1380,770,370,110,24); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(1290,792,70,34,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(let x=1230;x<1760;x+=56){ c.beginPath(); c.roundRect(x-7,690,14,190,6); c.fill(); c.stroke(); } c.restore();
    /* la tige du mobile, accrochée au plafond */
    c.save(); c.strokeStyle='#b08968'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(1450,0); c.lineTo(1450,150); c.stroke(); c.beginPath(); c.moveTo(1100,150); c.quadraticCurveTo(1450,120,1800,150); c.stroke(); c.restore(); }
  function decorMur(c){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1920;x+=160) c.fillRect(x,0,80,1080);
    const g=c.createRadialGradient(GX,GY,60,GX,GY,620); g.addColorStop(0,'rgba(255,255,255,.85)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(0,0,1920,1080); }
  function decorChambreQ(c){ chambreMS(c,{sol:790,fenetre:[1360,140,380,290]}); }
  function decorMaison(c){ chambreMS(c,{sol:700,fenetre:[1300,150,420,300]}); }

  /* ---------- les formes plates : sommets, dessin, côtés qui s'éclairent ---------- */
  /* n = 3 (triangle, pointe en haut si a = 0), 4 (carré DROIT si a = 0), 0 = disque ; s = le côté (le diamètre pour le disque) */
  function sommets(x,y,n,s,a){ if(n===4){ const R=s/Math.SQRT2; return [0,1,2,3].map(k=>[x+R*Math.cos(a+Math.PI/4+k*Math.PI/2),y+R*Math.sin(a+Math.PI/4+k*Math.PI/2)]); }
    const R=s/Math.sqrt(3); return [0,1,2].map(k=>[x+R*Math.cos(a-Math.PI/2+k*2*Math.PI/3),y+R*Math.sin(a-Math.PI/2+k*2*Math.PI/3)]); }
  const COUL={rouge:['#fa5252','#a51111'],bleu:['#4dabf7','#1864ab'],jaune:['#ffd43b','#c28a00'],vert:['#51cf66','#2b8a3e'],orange:['#ff922b','#c2410c']};
  function forme(c,x,y,n,s,a,coul,{l=0,cotes=[],pointes=0,alpha=1}={}){ const [f,b]=COUL[coul];
    if(l>0) lueurMS(c,x,y,s*.85,s*.85,l);
    c.save(); c.globalAlpha=alpha; c.fillStyle=f; c.strokeStyle=b; c.lineWidth=Math.max(6,s*.03); c.lineJoin='round';
    c.beginPath(); if(n===0) c.arc(x,y,s/2,0,7); else sommets(x,y,n,s,a).forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.arc(x-s*.12,y-s*.12,s*.1,0,7); c.fill(); c.restore();
    if(n){ const P=sommets(x,y,n,s,a); cotes.forEach((lc,k)=>{ if(lc>0) haloMS(c,cc=>{ cc.moveTo(...P[k]); cc.lineTo(...P[(k+1)%n]); },lc,{ep:Math.max(18,s*.07)}); });
      if(pointes>0) P.forEach(([u,v])=>{ lueurMS(c,u,v,s*.14,s*.14,pointes); c.save(); c.fillStyle='#fff'; c.strokeStyle='#e67700'; c.lineWidth=5; c.globalAlpha=Math.min(1,pointes); c.beginPath(); c.arc(u,v,s*.035+6,0,7); c.fill(); c.stroke(); c.restore(); }); } }
  const allume=(T,ti)=>T<ti-.1?0:Math.max(.45,lueurMA(T,ti-.1,ti+.8));
  /* relecture 7 : le fil s'arrête sur la forme, là où la verticale de son centre coupe le bord du haut, à tout angle */
  const attache=(x,y,n,s,a)=>{ if(!n) return y-s/2; const P=sommets(x,y,n,s,a); return Math.min(...P.map(([u,v],k)=>{ const [w,z]=P[(k+1)%n]; return Math.min(u,w)>x+.01||Math.max(u,w)<x-.01?1e9:Math.abs(w-u)<.01?Math.min(v,z):v+(z-v)*Math.min(1,Math.max(0,(x-u)/(w-u))); })); };
  const fil=(c,x,y0,y1)=>{ c.save(); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); c.restore(); };

  function dessiner(T){
    /* relecture 4 : une table basse sur pieds ; le livre debout sur la table bascule sur son coin et se couche sur le côté, toujours posé */
    if(T>=j){ K.debut('maison'); const a=Math.PI/2*douxE(entreE(T,tTourneJ-.1,tTourneJ+1.3)), l=luMS(T,tChangeJ-.3,tBye)*.8, z=entreE(T,tLivre-.5,tLivre+.1);
      if(z>0){ fond.save(); fond.globalAlpha=z; fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=7;
        for(const x of [800,1660]){ fond.beginPath(); fond.roundRect(x,870,36,120,8); fond.fill(); fond.stroke(); }
        fond.beginPath(); fond.roundRect(760,840,960,40,10); fond.fill(); fond.stroke();
        /* relecture 6 : son point le plus bas (coins arrondis de la page et de la couverture, trait compris) est calculé à chaque angle : il touche toujours la table */
        const PX=1324, bas=Math.max(...[[-52,-64],[-60,-72]].flatMap(([u,v])=>[[u+8,v+8],[u+104,v+8],[u+8,v+128],[u+104,v+128]]).map(([u,v])=>(u*2.4-144)*Math.sin(a)+(v*2.4-176)*Math.cos(a)+10.5*2.4)), PY=837-bas, cx=PX+(-144*Math.cos(a)+176*Math.sin(a)), cy=PY+(-144*Math.sin(a)-176*Math.cos(a));
        if(l>0) lueurMS(fond,cx,cy,260,280,l); fond.translate(PX,PY); fond.rotate(a); fond.translate(-144,-176); livreMA(fond,0,0,2.4,'#1c7ed6'); fond.restore(); }
      K.nuit(T); return; }
    if(T<car){ K.debut('chambre');
      [['rouge',4],['bleu',3],['jaune',0]].forEach(([co,n],k)=>{ const x=MX[k], a=Math.sin(T*.7+k*2)*.4, lk=Math.max(luMS(T,tFormes0-.3+k*.2,tTournent+1.4)*.8,luMS(T,tMobile-.3,tMobile+1)*.5);
        fil(fond,x,150,attache(x,MY,n,MS,a)); forme(fond,x,MY,n,MS,a,co,{l:lk}); });
      if(T<acc+4) ceintureMS(fond,1450,1012,.7);
      K.nuit(T); return; }
    if(T<tri){ /* gros plan : le carré rouge */
      K.debut('mur'); const a=Math.PI/4*douxE(entreE(T,tTourne1-.1,tOh1-.2)), cot=[0,1,2,3].map(k=>Math.max(allume(T,c1[k]),luMS(T,tQuatre1-.3,tMeme1+1.4)*.85));
      fil(fond,GX,0,attache(GX,GY,4,SQ*1.45,a));
      forme(fond,GX,GY,4,SQ*1.45,a,'rouge',{l:Math.max(luMS(T,tCarre1-.3,tCarre1+1.4)*.8,luMS(T,tPointe1-.3,tPointe1+1.4)*.7,luMS(T,tMeme1-.3)*.7),cotes:T>=c1[0]-.2?cot:[]});
      K.nuit(T); return; }
    if(T<q){ /* gros plan : le triangle bleu */
      K.debut('mur'); const a=Math.PI*douxE(entreE(T,tTourne2-.1,tPointe2-.2)), cot=[0,1,2].map(k=>Math.max(allume(T,c2[k]),luMS(T,tTrois2-.3,tMeme2+1.4)*.85)), s=SQ*1.75;
      fil(fond,GX,0,attache(GX,GY+40,3,s,a));
      forme(fond,GX,GY+40,3,s,a,'bleu',{l:Math.max(luMS(T,tTri2-.3,tTri2+1.4)*.8,luMS(T,tPointe2-.3,tPointe2+1.4)*.7,luMS(T,tMeme2-.3,tTournee2+2.2)*.7),cotes:T>=c2[0]-.2?cot:[]});
      K.nuit(T); return; }
    /* la question */
    K.debut('chambreQ'); const R=T>=r;
    [0,1,2].forEach(i=>{ const pa=!R?Math.max(luMS(T,tOrange-.3+i*.25,tLaquelle)*.7,luMS(T,tMontre-.4)*.6):0, lu=R&&i===2?luMS(T,tCelleci-.3):0;
      if(pa>0) lueurMS(fond,CX[i],CY,CW*.8,CW*.8,pa); carteMS(fond,CX[i],CY,CW,CW,{lueur:lu}); });
    forme(fond,CX[0],CY,4,205,Math.PI/4,'orange',{}); forme(fond,CX[1],CY,0,230,0,'orange',{});
    /* le triangle vert de Ti Margo, en haut */
    const lv=!R?luMS(T,tVerteQ-.3,tVerteQ+1.6)*.8:0; forme(fond,...VERT,3,260,0,'vert',{l:lv});
    /* le triangle orange : pointe en bas sur sa carte ; à la réponse, il tourne et vient recouvrir le vert */
    { const u=R?douxE(entreE(T,tTourneR-.2,tTourneR+1.8)):0, x=CX[2]+(VERT[0]-CX[2])*u, y=CY-30+(VERT[1]-CY+30)*u-Math.sin(Math.PI*u)*80, a=Math.PI*(1-u);
      const cot=R?[0,1,2].map(()=>luMS(T,tCotesR-.3,tFormeR+1.2)*.85):[], po=R?luMS(T,tPointesR-.3,tFormeR+1.2):0;
      forme(dev,x,y,3,260,a,'orange',{l:R?Math.max(luMS(T,tCelleci-.3,tTourneR)*.7,luMS(T,tFormeR-.3)*.6):0,cotes:cot,pointes:po,alpha:u>=1?.88:1}); }
    K.nuit(T); }

  miniMS(tPareils1+.8,'Tournée,<br><span style="color:#e8590c">c’est la même forme</span> !',{x:600,w:1280,y:10,fs:64,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<car) T<tMobile-.3?g.ouvre():g.montre();
      else if(T<tri) T<tTourne1-.3?g.montre():T<c1[0]-.3?g.reflechit():T<tQuatre1-.3?g.regarde():g.fier();
      else if(T<q) T<tTourne2-.3?g.montre():T<c2[0]-.3?g.reflechit():T<tTrois2-.3?g.regarde():g.fier();
      else if(T<j) g.vers(VERT[0]-10,VERT[1]+112,'poing');   /* il tient son triangle vert, sous la pointe du bas */
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
