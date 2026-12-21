/* MOYENNE SECTION 30 « Les pommes des poneys » (ms_pb_partage), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §5.
   Je donne un par un, chacun son tour ; à la fin, c'est pareil pour chacun. Le poney-club d'Emma : Caramel le roux, Nuage le blanc,
   la tête par-dessus la barrière ; six pommes dans le seau, données une à une ; trois chacun.
   Question : deux lapins, trois images de leurs quatre carottes : cadre rouge (3 et 1) à gauche, bleu (1 et 3) au milieu,
   JAUNE (2 et 2) à droite → la jaune. 12 s de silence. */
FILMS['pb-partage']=function(){
  const PX=[1000,1520], PY=390, AX=[[880,1020,1160],[1380,1520,1660]], AY=885, AR=54, SEAU=[692,945];
  const FX=[790,1240,1690], FY=812, FW=420, FH=320, FC=['#e03131','#1c7ed6','#fab005'], FN=[[3,1],[1,3],[2,2]];
  const K=kitMS({'00-accroche':15.905,'01-un-par-un':19.582,'02-pareil':22.638,'03-question':14.086,'03b-reponse':14.806,'04-jeu':16.329},
    {club:decorClub,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,un,par]=K.t;
  const m0=K.m('00-accroche'), tEmma=m0('emma'), tPoneys=m0('poneys'), tCaramel0=m0('caramel'), tNuage0=m0('nuage'), tSix0=m0('six'), tPareil0=m0('pareil');
  const m1=K.m('01-un-par-un'), tG=[3,4,5,6,7,8].map(k=>m1('une',k)), tA=[m1('caramel',1),m1('nuage',1),m1('caramel',2),m1('nuage',2),m1('caramel',3),m1('nuage',3)], tVide=m1('vide');
  const m2=K.m('02-pareil'), tPar2=m2('pareil',1), tC2=m2('caramel'), tN2=m2('nuage'), tU=[1,2,3,4,5,6].map(k=>m2('une',k)), tTroisC=m2('trois',1), tTroisN=m2('trois',2), tChacun2=m2('chacun'), tPar2b=m2('pareil',2);
  const mq=K.m('03-question'), tCarQ=mq('carottes'), tLapQ=mq('lapins'), tImgQ=mq('images'), tPareilQ=mq('pareil'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), tJaune=mr('jaune'), tD1=mr('deux',1), tD2=mr('deux',2), tPareilR=mr('pareil'), tAutres=mr('autres'), tPlus=mr('plus');
  const mj=K.m('04-jeu'), tCuil=mj('cuilleres'), tDoudous=mj('doudous'), tUne1=mj('une',1), tUne2=mj('une',2), tPareilJ=mj('pareil'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorClub(c){ const g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,640);
    nuageMS(c,820,120,.7); nuageMS(c,1500,90,.55);
    c.fillStyle='#a9e34b'; c.beginPath(); c.ellipse(700,560,700,150,0,Math.PI,0); c.fill(); c.beginPath(); c.ellipse(1600,580,600,130,0,Math.PI,0); c.fill();
    const h=c.createLinearGradient(0,560,0,1080); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.fillRect(0,560,1920,520);
    c.fillStyle='rgba(43,138,62,.35)'; for(let k=0;k<40;k++){ const x=(k*277)%1920, y=700+(k*131)%360; c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y-22); c.lineTo(x+12,y); c.fill(); }
    barriere(c);
    /* le chemin de terre devant */
    c.fillStyle='rgba(201,154,98,.55)'; c.beginPath(); c.ellipse(1260,915,760,90,0,0,7); c.fill(); }
  /* la barrière en bois blanc ; x0, x1 : la part à repeindre (devant le cou d'un poney) */
  function barriere(c,x0=600,x1=1940){ c.save(); c.beginPath(); c.rect(x0,0,x1-x0,1080); c.clip(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5;
    for(let x=640;x<1960;x+=300){ c.beginPath(); c.roundRect(x-18,420,36,300,6); c.fill(); c.stroke(); }
    for(const y of [460,570]){ c.beginPath(); c.roundRect(600,y,1340,34,8); c.fill(); c.stroke(); } c.restore(); }
  function decorMaison(c){ chambreMS(c,{sol:700,fenetre:[1260,140,420,300]}); }

  /* Emma, qui soigne les poneys : le buste, derrière la barrière, à droite */
  /* relecture 4 : Emma entière (jambes jusqu'à l'herbe), debout derrière la barrière, plus coupée par le bord droit */
  function emma(c,l=0){ const x=1780, yb=560, s=.62; if(l>0) lueurMS(c,x,yb-200,150,230,l*.7);
    c.save(); c.lineCap='round'; for(const d of [-1,1]){ for(const [k,w] of [['rgba(0,0,0,.55)',46],['#44566c',38]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x+d*30,yb); c.lineTo(x+d*32,700); c.stroke(); }
      c.fillStyle='#5b4a3a'; c.beginPath(); c.ellipse(x+d*38,708,34,15,0,0,7); c.fill(); } c.restore();
    personneMS(c,x,yb,s,{coul:'#2b8a3e',peau:'#f1c27d',chev:'#c98a1a',coupe:'long'}); barriere(c,1650,1940); }
  /* un poney, la tête par-dessus la barrière (de face) : robe, crinière */
  function poney(c,x,robe,crin,trait,l=0,mange=0){ const y=PY; if(l>0) lueurMS(c,x,y+30,190,230,l);
    c.save(); c.lineJoin='round'; c.lineWidth=6; c.strokeStyle=trait;
    /* relecture 6 : les pattes de devant, jusqu'à l'herbe */
    for(const d of [-1,1]){ c.fillStyle=robe; c.beginPath(); c.roundRect(x+d*40-24,620,48,86,8); c.fill(); c.stroke(); c.fillStyle='#5b4a3a'; c.beginPath(); c.roundRect(x+d*40-27,696,54,24,8); c.fill(); c.stroke(); }
    c.fillStyle=robe; c.beginPath(); c.moveTo(x-78,y+60); c.lineTo(x-92,640); c.lineTo(x+92,640); c.lineTo(x+78,y+60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=crin; for(const d of [-1,1]){ c.beginPath(); c.moveTo(x+d*70,y-40); c.quadraticCurveTo(x+d*120,y+80,x+d*96,630); c.lineTo(x+d*80,630); c.quadraticCurveTo(x+d*92,y+80,x+d*56,y-20); c.closePath(); c.fill(); }
    barriere(c,x-130,x+130);
    for(const d of [-1,1]){ c.fillStyle=robe; c.beginPath(); c.moveTo(x+d*30,y-100); c.lineTo(x+d*62,y-170); c.lineTo(x+d*74,y-86); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(x+d*42,y-104); c.lineTo(x+d*60,y-146); c.lineTo(x+d*66,y-98); c.closePath(); c.fill(); }
    c.fillStyle=robe; c.beginPath(); c.ellipse(x,y,86,116,0,0,7); c.fill(); c.stroke();
    c.fillStyle=robe===PONEY.n[0]?'#e9ecef':'#f3d9b8'; c.beginPath(); c.ellipse(x,y+92+mange*4,70,52,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#495057'; for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*24,y+96,9,13,0,0,7); c.fill(); }
    c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,y+112,22,.35,Math.PI-.35); c.stroke();
    c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*44,y-14,13,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x+d*44+4,y-18,4,0,7); c.fill(); c.fillStyle='#212529'; }
    c.fillStyle=crin; c.beginPath(); c.moveTo(x-46,y-100); c.quadraticCurveTo(x-20,y-150,x+10,y-118); c.quadraticCurveTo(x+40,y-150,x+46,y-96); c.quadraticCurveTo(x+10,y-60,x-46,y-100); c.fill();
    c.restore(); }
  const PONEY={c:['#d9823b','#7a3e12','#7a3e12'],n:['#f8f9fa','#ced4da','#868e96']};
  /* le seau : il lui reste n pommes */
  const tasSeau=[[-48,-10],[0,-10],[48,-10],[-24,-48],[24,-48],[0,-86]];
  function seau(c,n,l=0){ const [x,y]=SEAU; if(l>0) lueurMS(c,x,y-130,160,150,l);
    for(let k=0;k<n;k++) pommeE(c,x+tasSeau[k][0],y-120+tasSeau[k][1],30);
    c.save(); c.lineJoin='round'; c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath(); c.moveTo(x-84,y-130); c.lineTo(x+84,y-130); c.lineTo(x+62,y); c.lineTo(x-62,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(x-60,y-110,22,96); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,y-130,84,Math.PI*1.05,Math.PI*1.95); c.stroke(); c.restore(); }

  /* ---------- la question : lapins, carottes ---------- */
  function carotte(c,x,yBas,h,l=0){ if(l>0) lueurMS(c,x,yBas-h*.5,h*.34,h*.62,l); c.save(); c.translate(x,yBas); const w=h*.32, haut=-h*.78;
    c.fillStyle='#2f9e44'; for(const a of [-.45,0,.45]){ c.save(); c.translate(0,haut); c.rotate(a); c.beginPath(); c.ellipse(0,-h*.12,w*.16,h*.14,0,0,7); c.fill(); c.restore(); }
    c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,haut); c.quadraticCurveTo(0,haut-w*.25,w/2,haut); c.lineTo(0,0); c.closePath(); c.fill(); c.stroke();
    c.lineWidth=3; for(const v of [.3,.5,.7]){ c.beginPath(); c.moveTo(-w*.5*(1-v)+2,haut*(1-v)); c.lineTo(-w*.5*(1-v)+w*.18,haut*(1-v)); c.stroke(); } c.restore(); }
  const LAP=[['#f1f3f5','#868e96'],['#c9a27e','#7a5534']];
  function lapin(c,x,yBas,s,k,dir,l=0){ const [P,B]=LAP[k]; if(l>0) lueurMS(c,x,yBas-110*s,140*s,170*s,l); c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.fillStyle=P; c.strokeStyle=B; c.lineWidth=4;
    c.beginPath(); c.arc(-70,-55,22,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(-10,-70,75,70,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(40,-8,32,14,0,0,7); c.fill(); c.stroke();
    for(const [dx,a] of [[30,-.25],[58,.12]]){ c.save(); c.translate(dx,-190); c.rotate(a); c.fillStyle=P; c.beginPath(); c.ellipse(0,-55,17,58,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,-55,8,42,0,0,7); c.fill(); c.restore(); }
    c.fillStyle=P; c.beginPath(); c.ellipse(52,-160,52,44,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(68,-170,7,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.arc(100,-156,7,0,7); c.fill(); c.restore(); }
  /* une petite tête de lapin (pour dire à qui sont les carottes) */
  function tete(c,x,y,k){ const [P,B]=LAP[k]; c.save(); c.fillStyle=P; c.strokeStyle=B; c.lineWidth=4; for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*13,y-40,9,26,d*.15,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(x,y,32,27,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*12,y-4,4.5,0,7); c.fill(); } c.fillStyle='#ff8787'; c.beginPath(); c.arc(x,y+8,5,0,7); c.fill(); c.restore(); }
  /* une image : cadre de couleur, deux côtés (le lapin blanc à gauche, le brun à droite), leurs carottes ; lg = lumières des deux tas */
  function image(c,i,{lueur=0,pale=0,lg=[0,0]}={}){ const x=FX[i], y=FY, f=cc=>cc.roundRect(x-FW/2,y-FH/2,FW,FH,26);
    if(lueur>0){ lueurMS(c,x,y,FW*.7,FH*.75,lueur*.8); haloMS(c,f,lueur); } if(pale>0) haloMS(c,f,pale,{pale:true});
    c.save(); c.fillStyle='#fffdf7'; c.strokeStyle=FC[i]; c.lineWidth=16; c.beginPath(); f(c); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=4; c.setLineDash([12,10]); c.beginPath(); c.moveTo(x,y-FH/2+24); c.lineTo(x,y+FH/2-24); c.stroke(); c.restore();
    [-1,1].forEach((d,k)=>{ const gx=x+d*100, n=FN[i][k]; tete(c,gx,y-82,k); for(let a=0;a<n;a++) carotte(c,gx+(a-(n-1)/2)*58  /* relecture 6 : les carottes ne se touchent plus */,y+122,124,lg[k]); }); }

  function dessiner(T){
    if(T>=j){ K.debut('maison'); const lp=luMS(T,tPareilJ-.3,tBye)*.7;
      [['ours',780],['lapin',1620]].forEach(([ty,x],k)=>{ const z=entreE(T,tDoudous-.5+k*.2,tDoudous+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; doudouMA(fond,x,880,1.6,ty,{lueur:lp*.6}); fond.restore(); } });
      /* six grandes cuillères debout sur la table basse ; une pour l'ours, une pour le lapin, posées devant eux */
      /* relecture 4 : les six cuillères attendent dans un pot posé sur la table ; les deux données se couchent par terre devant chaque doudou */
      const zc=entreE(T,tCuil-.5,tCuil+.1); if(zc>0){ fond.save(); fond.globalAlpha=zc; fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=6; for(const x of [1024,1352]){ fond.beginPath(); fond.roundRect(x,880,24,80,6); fond.fill(); fond.stroke(); } fond.beginPath(); fond.roundRect(1000,860,400,30,8); fond.fill(); fond.stroke(); fond.restore();
        const cuil=(k,pot)=>{ const u=k===0?entreE(T,tUne1-.2,tUne1+.5):k===1?entreE(T,tUne2-.2,tUne2+.5):0; if(pot!==(u<=0)) return;
          const src=[1200+(k-2.5)*34,850], a0=(k-2.5)*.115,  /* relecture 7 : les six manches entrent dans le pot */ dst=k===0?[640,1010]:[1470,1010], [x,y]=u>0?volMA(src,dst,u,140):src, a=a0+(Math.PI/2-a0)*u, l=k<2&&u>=1?lp:0;
          fond.save(); fond.globalAlpha=zc; if(l>0) lueurMS(fond,x+(u>=1?130:0),y-(u>=1?0:110),u>=1?170:60,u>=1?70:130,l); fond.translate(x,y); fond.rotate(a); fond.scale(1.3,1.3); fond.fillStyle='#ced4da'; fond.strokeStyle='#495057'; fond.lineWidth=4;
          fond.beginPath(); fond.roundRect(-7,-150,14,150,7); fond.fill(); fond.stroke(); fond.beginPath(); fond.ellipse(0,-164,20,28,0,0,7); fond.fill(); fond.stroke(); fond.restore(); };
        for(let k=0;k<6;k++) cuil(k,true);
        fond.save(); fond.globalAlpha=zc; fond.fillStyle='#f08c00'; fond.strokeStyle='#a85d00'; fond.lineWidth=6; fond.beginPath(); fond.moveTo(1070,740); fond.lineTo(1330,740); fond.lineTo(1310,858); fond.lineTo(1090,858); fond.closePath(); fond.fill(); fond.stroke();
        fond.fillStyle='rgba(255,255,255,.3)'; fond.fillRect(1095,752,24,94); fond.restore();
        for(let k=0;k<6;k++) cuil(k,false); }
      K.nuit(T); return; }
    if(T<q){ K.debut('club');
      const lEmma=luMS(T,tEmma-.3,tPoneys+1);
      /* les pommes données : i pair → Caramel, impair → Nuage ; elles volent du seau à leur place */
      const vol=k=>T<un?0:T<par?entreE(T,tG[k]-.15,tA[k]+.15):1, partis=[0,1,2,3,4,5].filter(k=>vol(k)>0).length;
      /* lumières : 02, une à une */
      const lp=(k)=>{ if(T<par) return T>=un&&vol(k)>=1?luMS(T,tA[k]+.1,tA[k]+1.2)*.8:0; const p=k%2, s=k>>1, ti=tU[p*3+s];
        let v=T>=ti-.1?Math.max(.4,lueurMA(T,ti-.1,ti+.8)):0; v=Math.max(v,luMS(T,[tTroisC,tTroisN][p]-.3,[tTroisC,tTroisN][p]+1.2)*.9,luMS(T,tChacun2-.6)*.85); return v; };
      const lPon=p=>T<un?luMS(T,[tCaramel0,tNuage0][p]-.3,[tCaramel0,tNuage0][p]+1.4):T<par?0:luMS(T,[tC2,tN2][p]-.3,[tC2,tN2][p]+1.4)*.8;
      poney(fond,PX[0],...PONEY.c,lPon(0)); poney(fond,PX[1],...PONEY.n,lPon(1)); emma(fond,lEmma);
      const zs=entreE(T,tSix0-1.2,tSix0-.4); if(T<un){ if(zs>0){ fond.save(); fond.globalAlpha=zs; seau(fond,6,luMS(T,tSix0-.3,tPareil0)); fond.restore(); } }
      else seau(fond,6-partis,T<par?luMS(T,tVide-.3,tVide+1.2)*.6:0);
      for(let k=0;k<6;k++){ const u=vol(k); if(u<=0) continue; const p=k%2, s=k>>1, src=[SEAU[0]+tasSeau[5-k][0],SEAU[1]-120+tasSeau[5-k][1]], dst=[AX[p][s],AY];
        const [x,y]=volMA(src,dst,u,200); pommeE(fond,x,y,u<1?30+(AR-30)*u:AR,1,lp(k)); }
      if(T<acc+4) ceintureMS(fond,1240,1012,.7);
      K.nuit(T); return; }
    /* la question */
    K.debut('club'); emma(fond); const R=T>=r;
    lapin(fond,1000,630,1.25,0,1,R?luMS(T,tD1-.3,tD2-.3)*.7:luMS(T,tLapQ-.3,tLapQ+1.2)*.7);
    lapin(fond,1480,630,1.25,1,-1,R?luMS(T,tD2-.3,tPareilR+.8)*.7:luMS(T,tLapQ-.1,tLapQ+1.2)*.7);
    [0,1,2].forEach(i=>{ let lueur=0, pale=0, lg=[0,0];
      if(!R){ pale=luMS(T,tImgQ-.4+i*.25,tPareilQ)*.7; if(T>=tPareilQ) pale=luMS(T,tMontre-.4)*.6; if(T<tImgQ) lg=[luMS(T,tCarQ-.3,tCarQ+1.4)*.6,luMS(T,tCarQ-.3,tCarQ+1.4)*.6]; }
      else if(i===2){ lueur=luMS(T,tJaune-.3); lg=[luMS(T,tD1-.3,tPareilR+1)*.95,luMS(T,tD2-.3,tPareilR+1)*.95]; }
      else { const ta=tAutres-.2+i*.8; pale=luMS(T,ta,tPlus+1.4)*.6; const gros=FN[i][0]>FN[i][1]?0:1; lg[gros]=luMS(T,tPlus-.3,tPlus+1.6)*.9; }
      image(fond,i,{lueur,pale,lg}); });
    K.nuit(T); }

  miniMS(tChacun2+.6,'Une pour toi, une pour toi :<br><span style="color:#e8590c">pareil pour chacun</span> !',{x:600,w:1280,y:10,fs:66,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<un) T<tEmma-.3?g.ouvre():T<tSix0-.3?g.montre():g.fier();
      else if(T<par){ const k=tG.findIndex((t,i)=>T>=t-.3&&T<tA[i]+.4); k>=0?g.donne():T<tVide-.3?g.regarde():g.fier(); }
      else if(T<q) T<tChacun2-.3?g.regarde():g.fier();
      else if(T<r) T<tMontre-.3?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tJaune-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
