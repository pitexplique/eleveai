/* MOYENNE SECTION 02 « Le goûter des doudous » (ms_comparer_autant), plein écran : un verre pour chaque assiette, aucun nombre dit.
   Trois doudous, trois verres ; puis quatre doudous et trois plateaux : rouge 6 verres, bleu 4, jaune 3 → le bleu, au milieu. */
FILMS['autant']=function(){
  const K=kitMS({'00-accroche':11.37,'01-un-pour-un':8.337,'02-autant':8.124,'03-question':17.302,'03b-reponse':16.878,'04-jeu':11.316},{
    gouter:c=>{ chambreMS(c,{sol:640,fenetre:[560,50,340,310],etagere:[1400,236]}); nappe(c,1200,850,690,178); },
    haut:c=>{ chambreMS(c,{sol:400}); nappe(c,1238,500,680,122); },
    cuisine:c=>{ c.fillStyle='#fdf0d5'; c.fillRect(0,0,1920,1080); c.fillStyle='#e8f3ee'; c.fillRect(0,520,1920,560); c.fillStyle='#c8dfd4'; c.fillRect(0,512,1920,14); fenetreMS(c,90,40,370,280); } });
  const {fond,dev,q,r,j}=K, [acc,un,aut]=K.t;
  const m0=K.m('00-accroche'), tDou0=m0('doudous'), tAss0=m0('assiette'), tVerre0=m0('verre'), m1=K.m('01-un-pour-un'), tV=[1,2,3].map(k=>m1('verre',k)), m2=K.m('02-autant'), tReste=m2('reste'), tAutant=m2('autant');
  const mq=K.m('03-question'), tDou=mq('doudou'), tAssQ=mq('assiette'), tEnl=mq('jenlève'), tPlat=mq('plateau');
  const mr=K.m('03b-reponse'), tBleu=mr('bleu'), tUn=mr('Un'), tRouge=mr('rouge'), tTrop=mr('trop'), tJaune=mr('jaune'), tAssez=mr('assez');
  const mj=K.m('04-jeu'), tTable=mj('table'), tVJ=mj('verre'), tBye=mj('bientôt');
  const DD=['ours','lapin','elephant','chat'], X3=[800,1200,1600], H3=[880,1238,1596], X4=[780,1085,1390,1695], PLX=[800,1240,1680], PLY=825;
  const place3=k=>[X3[k]+112,886], place4=(x)=>[x+92,540];

  function nappe(c,x,y,rx,ry){ c.save(); c.fillStyle='#e7f0d8'; c.strokeStyle='#8fae6b'; c.lineWidth=8; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.stroke(); c.setLineDash([22,16]); c.lineWidth=5; c.beginPath(); c.ellipse(x,y,rx-34,ry-22,0,0,7); c.stroke(); c.restore(); }
  /* la petite table basse, devant Ti Margo, et son plateau */
  function tableBasse(c,l){ c.strokeStyle='#7a4a1e'; c.lineWidth=6; c.fillStyle='#c98d4f'; for(const x of [128,438]){ c.beginPath(); c.roundRect(x,850,34,170,6); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(80,822,440,44,14); c.fill(); c.stroke();
    const f=c=>c.roundRect(112,786,376,36,16); haloMS(c,f,l); c.fillStyle='#f0d9b0'; c.strokeStyle='#8a5a2b'; c.beginPath(); f(c); c.fill(); c.stroke(); }

  function dessiner(T){
    if(T>=j){ /* mettre la table : un verre pour chaque personne */
      K.debut('cuisine'); const X=[780,1190,1600];
      [{coul:'#c2557a',peau:'#f1c9a5',chev:'#6b4226',coupe:'long'},{coul:'#4f9a5b',peau:'#8d5a35',chev:'#2a1c14',coupe:'boucles'},{coul:'#d98a2b',peau:'#e0ac7a',chev:'#3a2a20',coupe:'court'}].forEach((o,k)=>personneMS(fond,X[k],800,1.18,o));
      const g=dev.createLinearGradient(0,790,0,1000); g.addColorStop(0,'#d8a468'); g.addColorStop(1,'#e6b97e'); dev.fillStyle=g; dev.fillRect(0,790,1920,210); dev.fillStyle='#b5793f'; dev.fillRect(0,1000,1920,80); dev.fillStyle='#8a5a2b'; dev.fillRect(0,786,1920,7); dev.fillRect(0,998,1920,7);
      X.forEach((x,k)=>{ const z=zoom(T,tTable-.1+k*.15,.4); if(z>0){ ombreMS(dev,x-30,918,150,24); assietteMA(dev,x-30,900,2*Math.min(1.05,z)); } });
      X.forEach((x,k)=>{ const t=tVJ-.1+k*.6, p=volMA([330+k*86,950],[x+146,950],(T-t)/.8,190); lueurMS(dev,p[0],p[1]-62,90,110,lueurMA(T,t+.75,t+1.5)); verreMA(dev,p[0],p[1],1.9); });
      K.nuit(T); return; }
    if(T>=q){ K.debut('haut'); const R=T>=r, gl=douxE(entreE(T,tDou-.4,tDou+.7)), X=DD.map((d,k)=>k<3?H3[k]+(X4[k]-H3[k])*gl:2080+(X4[3]-2080)*gl);
      DD.forEach((d,k)=>{ doudouMA(fond,X[k],462,1.62,d); });
      const manque=R?lueurMA(T,tAssez-1.1,K.fin('03b-reponse')+1.7):0; lueurMS(fond,X4[3]+14,510,170,86,manque);
      X.forEach((x,k)=>{ if(k<3||T>=tAssQ-.3) assietteMA(fond,x-34,516,1.34); if(k<3&&T<tEnl+1){ fond.save(); fond.globalAlpha=1-entreE(T,tEnl,tEnl+.8); verreMA(fond,...place4(x),1.34); fond.restore(); } });
      if(T>=tPlat-.7){ const a=R?1:entreE(T,tPlat-.7,tPlat-.3), P=[['#e8574b',6],['#3f8fe0',4],['#ffc933',3]], vols=[]; fond.save(); fond.globalAlpha=a;
        P.forEach(([co,n],i)=>{ const x=PLX[i], l=!R?0:i===1?lueurMA(T,tBleu,tRouge-.4):i===0?lueurMA(T,tRouge,tTrop+1.2):lueurMA(T,tJaune,tAssez+1.2);
          const f=c=>c.roundRect(x-190,PLY-190,380,380,44); haloMS(fond,f,l,{pale:i!==1,ep:i===1?34:44}); plateauMA(fond,x,PLY,380,380,co);
          const cols=n===4?2:3, deux=n>3;
          for(let v=0;v<n;v++){ const vx=x+(v%cols-(cols-1)/2)*(cols===2?142:118), vy=PLY+70+(deux?(v<cols?-89:89):0);
            /* les verres de CE plateau vont devant les assiettes, puis reviennent : il en reste, ou il en manque */
            if(R&&v<4){ const t0=i===1?tUn+v*.55:(i?tJaune:tRouge)+.05+v*.12, b=i===1?tRouge-.75:i===0?tJaune-.8:1e9;
              const u=Math.min(entreE(T,t0,t0+.75),1-entreE(T,b,b+.6)); if(u>0){ vols.push([volMA([vx,vy],place4(X4[v]),u,50),1.95-.61*douxE(u)]); continue; } }
            verreMA(fond,vx,vy,1.95,{lueur:R&&i===0&&v>=4?lueurMA(T,tTrop-.2,tTrop+1.8):0}); } });
        fond.restore(); vols.forEach(([p,s])=>verreMA(fond,p[0],p[1],s)); }
      if(R&&T>=tAssez-1.1) verreMA(fond,...place4(X4[3]),1.34,{vide:true});   /* la quatrième assiette attend un verre */
      K.nuit(T); return; }
    /* la dînette : trois doudous, trois assiettes, le plateau de verres */
    K.debut('gouter'); const en1=T>=un, en2=T>=aut;
    X3.forEach((x,k)=>{ doudouMA(fond,x,790,2.35*bondMA(T,tDou0+k*.12,.05,.5),DD[k]); lueurMS(fond,x+14,860,230,118,en2?lueurMA(T,tAutant,tAutant+2.8):en1?lueurMA(T,tV[k]+.4,tV[k]+1.6):0); assietteMA(fond,x-46,862,1.95*bondMA(T,tAss0+k*.12,.1,.5)); });
    tableBasse(dev,en2?lueurMA(T,tReste-.3,tReste+1.1):0);
    for(let k=0;k<3;k++){ const n=2-k, u=(T-tV[k]+.35)/1, p=volMA([190+n*110,812],place3(k),u,210); verreMA(dev,p[0],p[1],1.85+.05*bornMA(u),{lueur:T<un?lueurMA(T,tVerre0-.1,tVerre0+1)*.8:0}); }
    if(T<acc+7) ceintureMS(fond,1035,90,.95);
    K.nuit(T); }

  miniMS(aut+6.6,'Un verre pour <span style="color:#d9480f">chaque</span> doudou',{x:60,w:1800,y:18,fs:100,bas:24,px:560,pw:1320});
  return K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); scene.x=X_MS(270); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<un) T<tDou0-.2?g.ouvre():T<tVerre0-.4?g.montre():g.regarde();
      else if(T<aut) tV.some(t=>T>t-.4&&T<t+.9)?g.donne():g.regarde();
      else if(T<q) T<tReste-.4?g.ouvre():T<tAutant-.2?g.regarde():g.fier();
      else if(T<r) T<tDou-.4?g.ouvre():T<tPlat-.6?g.regarde():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tBleu-.2?g.ouvre():T<tUn-.1?g.fier():T<tRouge-.6?g.regarde():g.montre();
      else if(T<tBye-.2) T<tVJ-.2?g.ouvre():g.donne(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
};
