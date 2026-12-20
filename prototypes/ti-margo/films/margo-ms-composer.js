/* MOYENNE SECTION, SHORT 16 « Les voiliers du bassin » (ms_compo_composer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §7.
   Trois voiliers blancs, un rouge arrive : trois et un, quatre. Question : quatre voiliers bleus, un jaune qui s'approche ;
   cartes à points verte (4) à gauche, ORANGE (5) au milieu, violette (6) à droite → l'orange. 12 s de silence. */
FILMS['composer']=function(outils){
  const BX=540, BY=600, WL=690, CX=[200,540,880], CY=945, CS=210;
  const DUR={'00-accroche':13.174,'01-question':12.852,'01b-reponse':21.075,'02-jeu':14.811};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tBassin=a0('bassin'), tTrois0=a0('trois',1), tRouge=a0('rouge'), tArrive=a0('arrive'), tQuatre0=a0('quatre');
  const mq=m('01-question'), tQuatreQ=mq('quatre'), tJauneQ=mq('jaune'), tCombien=mq('combien'), tCarte=mq('carte'), tMontre=mq('montre');
  const mr=m('01b-reponse'), cr=[mr('un',1),mr('encore',1),mr('encore',2),mr('encore',3)], tJauneR=mr('jaune'), t5=mr('cinq',2), tOrange=mr('orange');
  const mj=m('02-jeu'), tTroisJ=mj('trois'), tEncoreJ=mj('encore'), tCombienJ=mj('combien'), tBye=mj('bientot');

  function decor(c){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,420); nuageMS(c,820,170,.7);
    const h=c.createLinearGradient(0,380,0,1920); h.addColorStop(0,'#8ce99a'); h.addColorStop(1,'#51cf66'); c.fillStyle=h; c.fillRect(0,380,1080,1540);
    for(const [x,s] of [[130,1],[960,.9]]){ c.fillStyle='#8d5524'; c.fillRect(x-14*s,250,28*s,150); c.fillStyle='#40c057'; c.beginPath(); c.arc(x,230,80*s,0,7); c.fill(); }
    /* le bassin rond, son rebord de pierre */
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.ellipse(BX,BY,528,222,0,0,7); c.fill(); c.stroke();
    const w=c.createLinearGradient(0,BY-200,0,BY+200); w.addColorStop(0,'#4dabf7'); w.addColorStop(1,'#1c7ed6'); c.fillStyle=w; c.beginPath(); c.ellipse(BX,BY,496,196,0,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; for(const [x,y] of [[300,520],[700,560],[480,760],[860,700],[200,680]]){ c.beginPath(); c.moveTo(x-40,y); c.quadraticCurveTo(x,y-14,x+40,y); c.stroke(); }
    c.fillStyle='#e9c07a'; c.fillRect(0,1660,1080,260); }
  /* un voilier : (x, y) = la ligne de l'eau ; s = la taille */
  function voilier(c,x,y,s,coque,voile,l=0){ if(l>0) lueurMS(c,x,y-80*s,120*s,140*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=5;
    c.beginPath(); c.moveTo(0,-4); c.lineTo(0,-190); c.stroke();
    c.fillStyle=voile; c.beginPath(); c.moveTo(8,-182); c.lineTo(8,-16); c.lineTo(84,-16); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-8,-150); c.lineTo(-8,-16); c.lineTo(-62,-16); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.moveTo(0,-190); c.lineTo(26,-182); c.lineTo(0,-174); c.fill();
    c.fillStyle=coque; c.beginPath(); c.moveTo(-84,-6); c.lineTo(84,-6); c.lineTo(62,30); c.lineTo(-62,30); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const lueurV=(c,x,y,s,l)=>{ if(l>0) lueurMS(c,x,y-80*s,120*s,140*s,l); };
  const bob=(T,k)=>Math.sin(T*2.2+k*1.3)*5;
  function livre(c,x,yBas,coul,l=0){ if(l>0) lueurMS(c,x,yBas-130,70,150,l); c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=5; c.beginPath(); c.roundRect(x-45,yBas-260,90,260,8); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x-30,yBas-200,60,16); c.fillRect(x-30,yBas-60,60,10); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const lj=luMS(T,tCombienJ-.3,tBye)*.5, col=['#e03131','#1c7ed6','#2f9e44','#f08c00','#7048e8'];
      /* relecture 4 : le jeu se passe à la maison, une chambre couvre le parc (l'étagère n'est plus posée devant le bassin) */
      fond.save(); fond.globalAlpha=douxE(entreE(T,jeu-.2,jeu+.6)); fond.fillStyle='#fff3d6'; fond.fillRect(0,0,1080,1120); fond.fillStyle='rgba(255,208,110,.22)'; for(let x=20;x<1080;x+=160) fond.fillRect(x,0,80,1120);
      const pl=fond.createLinearGradient(0,1120,0,1920); pl.addColorStop(0,'#dcae78'); pl.addColorStop(1,'#c99256'); fond.fillStyle=pl; fond.fillRect(0,1120,1080,800); fond.fillStyle='#fff'; fond.fillRect(0,1098,1080,24);
      fond.strokeStyle='rgba(138,90,43,.26)'; fond.lineWidth=4; for(let y=1170,d=60;y<1920;y+=d,d+=20){ fond.beginPath(); fond.moveTo(0,y); fond.lineTo(1080,y); fond.stroke(); }
      fond.fillStyle='#b5793f'; fond.strokeStyle='#7c4f24'; fond.lineWidth=5; for(const x of [200,880]){ fond.beginPath(); fond.moveTo(x-12,1036); fond.lineTo(x+12,1036); fond.lineTo(x+12,1090); fond.closePath(); fond.fill(); fond.stroke(); } fond.restore();
      fond.save(); fond.fillStyle='#c08552'; fond.strokeStyle='#6b4226'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(80,1000,920,36,8); fond.fill(); fond.stroke(); fond.restore();
      for(let k=0;k<5;k++){ const t0=k<3?tTroisJ:tEncoreJ, z=entreE(T,t0-.5+k*.12,t0+k*.12); if(z<=0) continue; fond.save(); fond.globalAlpha=z; livre(fond,260+k*140,1000,col[k],lj); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ const z=entreE(T,tBassin-.4,tBassin+.3), lb=Math.max(luMS(T,tTrois0-.3,tRouge-.4)*.7,luMS(T,tQuatre0-.3)*.6);
      /* relecture 4 : toutes les lueurs d'abord, puis les bateaux (une lueur ne voile plus le bateau voisin) */
      const u=douxE(entreE(T,tRouge-.6,tArrive+1.2)), xr=960+(900-960)*u, yr=560+(WL-560)*u+bob(T,3), sr=.7+.3*u, lr=Math.max(luMS(T,tRouge-.3,tArrive+1.4)*.8,luMS(T,tQuatre0-.3)*.6);
      [250,470,690].forEach((x,k)=>{ fond.save(); fond.globalAlpha=Math.max(.0001,z); lueurV(fond,x,WL+bob(T,k),1,lb); fond.restore(); }); if(T>=tRouge-.6) lueurV(fond,xr,yr,sr,lr);
      [250,470,690].forEach((x,k)=>{ fond.save(); fond.globalAlpha=Math.max(.0001,z); voilier(fond,x,WL+bob(T,k),1,'#fff','#f8f9fa'); fond.restore(); });
      if(T>=tRouge-.6) voilier(fond,xr,yr,sr,'#e03131','#ffc9c9');
      if(T<tBassin+2) ceintureMS(fond,540,300,.7);
      K.nuit(T); return; }
    const R=T>=r;
    const BL=[170,340,510,680].map((x,k)=>{ let l=!R?luMS(T,tQuatreQ-.3,tCombien)*.7:0; if(R&&T>=cr[k]-.1) l=Math.max(.4,lueurMA(T,cr[k]+.2,cr[k]+1.1)); if(R&&T>=t5-.3) l=Math.max(l,luMS(T,t5-.3)*.9); return [x,WL+bob(T,k),l]; });
    const uj=douxE(entreE(T,tJauneQ-.6,tCombien+.8)), xj=960+(880-960)*uj, yj=560+(WL-560)*uj+bob(T,5), sj=.6+.25*uj;
    let lj=!R?luMS(T,tJauneQ-.3,tCombien)*.8:0; if(R) lj=Math.max(T>=tJauneR-.1?Math.max(.4,lueurMA(T,tJauneR+.2,tJauneR+1.1)):0,T>=t5-.3?luMS(T,t5-.3)*.9:0);
    BL.forEach(([x,y,l])=>lueurV(fond,x,y,.85,l)); lueurV(fond,xj,yj,sj,lj);
    BL.forEach(([x,y])=>voilier(fond,x,y,.85,'#1c7ed6','#a5d8ff')); voilier(fond,xj,yj,sj,'#fab005','#fff3bf');
    [['vert',4],['orange',5],['violet',6]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===1?luMS(T,tOrange-.3):0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMSv(tQuatre0+.6,'Trois et un,<br><span style="color:#e8590c">ça fait quatre</span> !',{y:860,fs:64,x:90,w:900});   /* relecture 4 : le titre dans l'herbe vide, sous le bassin (en haut il couvrait les arbres) */
  const f=K.film({ titre:'Les voiliers du bassin', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tTrois0-.3?g.ouvre():(T<tRouge-.3?g.montre():(T<tQuatre0-.3?g.regarde():g.fier()));
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tOrange-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
