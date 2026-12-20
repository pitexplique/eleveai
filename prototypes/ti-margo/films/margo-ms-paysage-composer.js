/* MOYENNE SECTION 16 « Le bouquet de la maîtresse » (ms_compo_composer), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §7.
   Deux et trois, cinq : Ti Margo cueille deux grosses fleurs rouges (main droite), trois jaunes (main gauche), puis met tout ensemble
   dans le vase et compte tout. Question : seau de quatre fleurs bleues, seau de deux blanches, vase vide ; cartes à points
   VERTE (6) à gauche, orange (5) au milieu, violette (4) à droite → la verte. 12 s de silence. */
FILMS['composer']=function(){
  const RF=66, BED=[[760,'r'],[920,'r'],[1090,'j'],[1240,'j'],[1390,'j']], HY0=560, SOL=940;
  const VX=1610, VY=700, SLOT=[[-150,-360],[-76,-215],[0,-360],[76,-215],[150,-360]];      /* le bouquet dans le vase : ordre de gauche à droite (20/12, relecture 4 : vase plus à gauche, fleurs plus écartées) */
  const QV=1210, QSLOT=[[-165,-330],[-55,-330],[55,-330],[165,-330],[-55,-220],[55,-220]], QB=760, QW=1660, BANC=560;
  const CX=[820,1240,1660], CY=800, CS=200;
  const COUL={r:['#ff6b6b','#c92a2a'],j:['#ffd43b','#e67700'],b:['#74c0fc','#1864ab'],w:['#ffffff','#868e96']};
  const K=kitMS({'00-accroche':8.78,'01-deux':10.346,'02-trois':13.862,'03-ensemble':24.632,'04-question':12.717,'04b-reponse':27.759,'05-jeu':16.447},
    {jardin:decorJardin,banc:decorBanc,cuisine:decorCuisine},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,deux,trois,ens]=K.t;
  const m0=K.m('00-accroche'), tBouquet0=m0('bouquet');
  const m1=K.m('01-deux'), p1=[m1('une',1),m1('encore',1)], t2=m1('deux',2);
  const m2=K.m('02-trois'), p2=[m2('une',1),m2('encore',1),m2('encore',2)], t3=m2('trois',2);
  const m3=K.m('03-ensemble'), tEns=m3('ensemble'), tCombien3=m3('combien'), c3=[m3('une',1),m3('encore',1),m3('encore',2),m3('encore',3),m3('encore',4)], t5=m3('cinq',2);
  const mq=K.m('04-question'), tQuatre=mq('quatre'), tBlanches=mq('blanches'), tCombienQ=mq('combien'), tCarte=mq('carte');
  const mr=K.m('04b-reponse'), cr=[mr('une',1),mr('encore',1),mr('encore',2),mr('encore',3),mr('encore',4),mr('encore',5)], tBlanchesR=mr('blanches'), t6=mr('six',2), tVerte=mr('verte');
  const mj=K.m('05-jeu'), tDeuxJ=mj('deux'), tTroisJ=mj('trois'), tMets=mj('mets'), tCombienJ=mj('combien'), tBye=mj('bientot');
  /* qui va dans quelle main, et à quel instant on cueille chaque fleur du massif */
  const PICK=[p1[0],p1[1],p2[0],p2[1],p2[2]], OFF=[[-42,-125],[42,-142],[-72,-112],[0,-138],[72,-112]], RB=44;
  /* les deux poings, à des places fixes : la droite tient les rouges à côté de la tête, la gauche les jaunes devant le ventre */
  const HR=[470,600], HL=[150,770];

  /* ---------- décors ---------- */
  function ciel(c,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,h); nuageMS(c,330,130,.8); nuageMS(c,1500,110,.65); }   /* (relecture 4) le nuage de gauche hors de la phrase de la miniature */
  function decorJardin(c){ ciel(c,700); const g=c.createLinearGradient(0,640,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,640,1920,440);
    c.fillStyle='#69db7c'; for(const [x,w] of [[0,300],[1880,260]]){ c.beginPath(); c.ellipse(x,650,w,90,0,Math.PI,0); c.fill(); }
    /* le massif de terre */
    c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.roundRect(660,904,820,50,24); c.fill(); c.stroke();
    /* la petite table du jardin */
    c.fillStyle='#e9c07a'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(VX-145,VY,290,28,8); c.fill(); c.stroke();
    for(const x of [VX-120,VX+100]){ c.beginPath(); c.roundRect(x,VY+28,22,SOL-VY-28,6); c.fill(); c.stroke(); } }
  function decorBanc(c){ ciel(c,700); const g=c.createLinearGradient(0,640,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,640,1920,440);
    c.fillStyle='#e9c07a'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(560,BANC,1320,36,10); c.fill(); c.stroke();
    for(const x of [610,1810]){ c.beginPath(); c.roundRect(x,BANC+36,26,SOL-BANC-36,6); c.fill(); c.stroke(); } }
  function decorCuisine(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,840); plancherMS(c,840);
    c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=8; c.beginPath(); c.roundRect(600,420,1260,420,30); c.fill(); c.stroke(); }

  /* ---------- dessins ---------- */
  function tete(c,x,y,r,k,l=0){ const [cl,cf]=COUL[k]; if(l>0) lueurMS(c,x,y,r*1.7,r*1.7,l); c.save(); c.translate(x,y); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=Math.max(3,r*.07);
    for(let p=0;p<6;p++){ c.save(); c.rotate(p*Math.PI/3); c.beginPath(); c.ellipse(0,-r*.55,r*.36,r*.48,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#fab005'; c.strokeStyle='#e67700'; if(k==='j'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33a00'; } c.beginPath(); c.arc(0,0,r*.3,0,7); c.fill(); c.stroke(); c.restore(); }
  function tige(c,x0,y0,x1,y1,w=8){ c.save(); c.strokeStyle='#2f9e44'; c.lineWidth=w; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(x0+(x1-x0)*.2,y0+(y1-y0)*.6,x1,y1); c.stroke(); c.restore(); }
  function feuilles(c,x,y,s=1){ c.save(); c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*34*s,y,36*s,14*s,d*-.5,0,7); c.fill(); c.stroke(); } c.restore(); }
  function vase(c,x,y,s=1,l=0){ if(l>0) haloMS(c,cc=>cc.roundRect(x-70*s,y-170*s,140*s,170*s,30*s),l); c.save(); c.fillStyle='#e599f7'; c.strokeStyle='#862e9c'; c.lineWidth=7; c.beginPath();
    c.moveTo(x-40*s,y-160*s); c.lineTo(x+40*s,y-160*s); c.quadraticCurveTo(x+85*s,y-80*s,x+48*s,y); c.lineTo(x-48*s,y); c.quadraticCurveTo(x-85*s,y-80*s,x-40*s,y-160*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-30*s,y-90*s,10*s,34*s,0,0,7); c.fill(); c.restore(); }
  function seau(c,x,y,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=7; c.beginPath(); c.moveTo(x-80,y-120); c.lineTo(x+80,y-120); c.lineTo(x+62,y); c.lineTo(x-62,y); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x,y-120,80,14,0,0,7); c.stroke(); c.restore(); }
  function cuillere(c,x,y){ c.save(); c.translate(x,y); c.scale(1.4,1.4); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-8,-40,16,170,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-72,26,40,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* la main gauche 3D au pixel (px, py), comme g.vers pour la droite */
  function versG(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1; for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(D_MS-z)/D_MS; mx=((X_MS(px)*k-scene.x)/tl-mz*si)/co; P.mg.set(mx,((2.265+(540-py)/PPU_MS*k)-scene.y)/tl,mz); }
    P.cg.set(-.31+(P.mg.x+.31)*.5-.16,Math.min(2.1,P.mg.y*.5+.75),.2); P.gesteG='poing'; }

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); const u=douxE(entreE(T,tMets-.2,tMets+1)), lj=luMS(T,tCombienJ-.3,tBye)*.5;
      for(let k=0;k<5;k++){ const z=entreE(T,(k<2?tDeuxJ:tTroisJ)-.5+k*.1,(k<2?tDeuxJ:tTroisJ)+k*.1); if(z<=0) continue;
        const x0=k<2?820+k*150:1380+(k-2)*150, x1=930+k*150; fond.save(); fond.globalAlpha=z; if(lj>0) lueurMS(fond,x0+(x1-x0)*u,560,70,150,lj); cuillere(fond,x0+(x1-x0)*u,600); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ K.debut('jardin');
      const dansVase=T>=ens?douxE(entreE(T,tEns-.2,tEns+1.1)):0;
      vase(fond,VX,VY,1,T>=ens?luMS(T,t5-.3)*.5:0);
      BED.forEach(([x,k],i)=>{ feuilles(fond,x,820); const tp=PICK[i], u=T<tp-.2?0:entreE(T,tp-.2,tp+.8);
        if(u<=0){ tige(fond,x,SOL-26,x,HY0); tete(fond,x,HY0,RF,k); return; }
        /* cueillie : elle vole jusqu'à la main (droite pour les rouges, gauche pour les jaunes), puis jusqu'au vase */
        const [hx,hy]=i<2?HR:HL, [ox,oy]=OFF[i], main=[hx+ox,hy+oy];
        const vs=[VX+SLOT[i][0],VY-160+SLOT[i][1]+160];
        let p,rr,pied, c=dev;
        if(dansVase>0){ p=volMA(main,vs,dansVase,120); rr=RB+(58-RB)*dansVase; pied=[hx+(VX-hx)*dansVase,hy+(VY-158-hy)*dansVase]; }
        else { p=volMA([x,HY0],main,u,90); rr=RF+(RB-RF)*douxE(u); pied=u<1?[p[0],p[1]+(SOL-26-HY0)*(1-douxE(u))+110*douxE(u)]:[hx,hy]; }
        if(dansVase>=1) c=fond;
        let l=0;
        if(T<trois) l=T>=t2-.3?luMS(T,t2-.3,trois-.5)*.8:(T<tp+1.4?lueurMA(T,tp+.5,tp+1.4)*.8:0);
        else if(T<ens) l=i>=2?(T>=t3-.3?luMS(T,t3-.3,ens-.5)*.8:(T<tp+1.4?lueurMA(T,tp+.5,tp+1.4)*.8:0)):0;
        else { const n=c3.filter(t=>T>=t-.1).length; if(T>=c3[0]-.1) l=i<n?(i===n-1&&T<c3[i]+.9?1:.4):0; if(T>=t5-.3) l=Math.max(l,luMS(T,t5-.3)*.9); }
        tige(c,pied[0],pied[1],p[0],p[1],8); tete(c,p[0],p[1],rr,k,l); });
      /* le doigt qui compte le bouquet */
      if(T>=ens){ const n=c3.filter(t=>T>=t-.1).length; if(n>0&&T<c3[n-1]+.9&&T<t5-.3){ const [dx,dy]=SLOT[n-1]; mainMA(dev,VX+dx-12,VY+dy+64,.9,1); } }
      if(T<acc+4) ceintureMS(fond,1120,1010,.7);
      K.nuit(T); return; }
    /* la question : le banc du jardin, le seau bleu, le seau blanc, le vase vide ; les cartes dessous */
    K.debut('banc'); const R=T>=r;
    seau(fond,QB,BANC,'#4dabf7'); seau(fond,QW,BANC,'#ced4da'); vase(fond,QV,BANC,1,R?luMS(T,t6-.3)*.5:0);
    const fl=[...[-180,-60,60,180].map(d=>[QB+d,'b']),...[-50,50].map(d=>[QW+d,'w'])];
    fl.forEach(([x,k],i)=>{ const u=R?entreE(T,cr[i]-.3,cr[i]+.6):0, haut=[x,BANC-300-(i%2)*40], bas=[x+(i<4?QB-x:QW-x)*.6,BANC-110];
      const vs=[QV+QSLOT[i][0],BANC+QSLOT[i][1]], p=volMA(haut,vs,u,110), pied=[bas[0]+(QV-bas[0])*douxE(u),bas[1]+(BANC-150-bas[1])*douxE(u)];
      let l=!R?(i<4?luMS(T,tQuatre-.3,tCombienQ)*.7:luMS(T,tBlanches-.6,tCombienQ)*.7):0;
      if(R&&T>=cr[i]-.1) l=Math.max(.4,lueurMA(T,cr[i]+.2,cr[i]+1.1)); if(R&&T>=t6-.3) l=Math.max(l,luMS(T,t6-.3)*.9);
      tige(fond,pied[0],pied[1],p[0],p[1],7); tete(fond,p[0],p[1],46,k,l); });
    [['vert',6],['orange',5],['violet',4]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===0?luMS(T,tVerte-.3):0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMS(t5+.5,'Deux et trois, <span style="color:#e8590c">ça fait cinq</span> !',{x:560,w:1320,y:10,fs:78,bas:12,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<deux) T<tBouquet0-.3?g.ouvre():g.montre();
      else if(T<tEns-.1){ g.vers(HR[0],HR[1],'poing'); versG(P,HL[0],HL[1]); }
      else if(T<q) T<tEns+1.2?g.donne():(T<t5-.3?g.regarde():g.fier());
      else if(T<r) T<tCarte-.3?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
