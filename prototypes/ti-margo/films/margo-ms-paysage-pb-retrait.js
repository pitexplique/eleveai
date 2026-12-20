/* MOYENNE SECTION 27 « Les kiwis du goûter » (ms_pb_retrait), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §2.
   Quand on en enlève, il y en a moins ; je compte ceux qui restent : cinq kiwis dans la corbeille, Ti Margo en mange deux (deux peaux vides
   sur la table), il en reste trois. Question : six tranches de pastèque dans le plat, on en mange trois ; cartes à points VERTE (3) à gauche,
   orange (4) au milieu, violette (2) à droite → la verte. 12 s de silence. */
FILMS['pb-retrait']=function(){
  /* la corbeille : cinq places ; les deux de droite sont mangées ; les peaux vides devant, sur la table */
  const KX=[830,1035,1240,1445,1650], KY=515, KR=92, PEAU=[[1390,880],[1650,880]], BOUCHE=[330,520];
  /* la question : le plat aux six tranches, les cartes */
  const TX=[775,974,1173,1372,1571,1770], TY=690, TR=84, CX=[800,1240,1680], CY=900, CS=225;   /* relecture 4 : le plat POSÉ sur la table, tranches espacées */
  const K=kitMS({'00-accroche':6.185,'01-cinq':18.427,'02-manges':10.93,'03-reste':15.242,'04-question':12.965,'04b-reponse':18.167,'05-jeu':14.599},
    {cuisine:decorCuisine,salon:decorSalon},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,cinq,manges,reste]=K.t;
  const m0=K.m('00-accroche'), tGouter=m0('gouter'), tKiwis0=m0('kiwis');
  const m1=K.m('01-cinq'), c1=[m1('un'),m1('encore',1),m1('encore',2),m1('encore',3),m1('encore',4)], t5=m1('cinq',2);
  const m2=K.m('02-manges'), tMange=m2('mange'), tEncore2=m2('encore'), tDeux2=m2('deux'), tMoins=m2('moins');
  const m3=K.m('03-reste'), tRestent=m3('restent'), c3=[m3('un'),m3('encore',1),m3('encore',2)], t3=m3('trois',2);
  const mq=K.m('04-question'), tSix=mq('six'), tMangeQ=mq('mange'), tPlatQ=mq('plat'), tCarte=mq('carte');
  const mr=K.m('04b-reponse'), tPlatR=mr('plat'), cR=[mr('une'),mr('encore',1),mr('encore',2)], t3R=mr('trois',2), tVerte=mr('verte');
  const mj=K.m('05-jeu'), tPoseJ=mj('pose'), tEnleve=mj('enleve'), tCombienJ=mj('combien'), tBye=mj('bientot');
  const VOLS=[[tMange-.2,tMange+.8],[tEncore2-.2,tEncore2+.8]];   /* les deux kiwis mangés (places 4 et 3), vers la bouche de Ti Margo */
  const VOLSQ=[0,1,2].map(k=>[tMangeQ-.3+k*.45,tMangeQ+.6+k*.45]);   /* les trois tranches mangées (places 5, 4, 3) */

  /* ---------- décors ---------- */
  function decorCuisine(c){ c.fillStyle='#e6fcf5'; c.fillRect(0,0,1920,640); c.fillStyle='rgba(99,230,190,.16)'; for(let x=0;x<1920;x+=120) for(let y=0;y<640;y+=120) c.fillRect(x+4,y+4,112,112);
    fenetreMS(c,1480,80,340,260);
    /* la table */
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(660,640); c.lineTo(1880,640); c.lineTo(1920,1080); c.lineTo(610,1080); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(138,90,43,.16)'; for(let k=1;k<5;k++) c.fillRect(620,640+k*90,1300,5);
    c.fillStyle='#c5e8d8'; c.fillRect(0,640,660,440); c.fillStyle='rgba(0,0,0,.06)'; for(let y=700;y<1080;y+=80) c.fillRect(0,y,660,4); }
  function decorSalon(c){ chambreMS(c,{sol:640,fenetre:[1460,90,360,280]});
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=8; c.beginPath(); c.roundRect(640,640,1240,60,14); c.fill(); c.stroke(); c.fillStyle='#ffe3c2'; c.beginPath(); c.roundRect(640,600,1240,50,14); c.fill(); c.stroke();
    c.fillStyle='#7c4f24'; for(const x of [700,1800]) c.fillRect(x,700,40,240); }

  /* ---------- les objets ---------- */
  function kiwi(c,x,y,r,l=0){ if(l>0) lueurMS(c,x,y,r*1.6,r*1.5,l); c.save(); c.translate(x,y); c.fillStyle='#8d6e4a'; c.strokeStyle='#5c4630'; c.lineWidth=5;
    c.beginPath(); c.ellipse(0,0,r,r*.8,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(60,40,20,.35)'; for(let k=0;k<16;k++){ const a=k*2.4, d=(k%4+1)/5; c.beginPath(); c.arc(Math.cos(a)*r*.8*d,Math.sin(a)*r*.6*d,3,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-r*.35,-r*.35,r*.3,r*.15,-.4,0,7); c.fill(); c.fillStyle='#5c4630'; c.beginPath(); c.arc(r*.96,0,5,0,7); c.fill(); c.restore(); }
  /* la moitié de peau vide (coupée, mangée à la cuillère) */
  function peau(c,x,y,r,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.translate(x,y); ombreMS(c,0,r*.55,r*1.1,r*.18,.25);
    c.fillStyle='#8d6e4a'; c.strokeStyle='#5c4630'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,r,r*.75,0,0,Math.PI); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f4fce3'; c.strokeStyle='#94d82d'; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,r,r*.28,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* la corbeille plate : derrière, puis devant les kiwis */
  function corbeille(c,devant,l=0){ const x=1240, y=KY+52, w=1080, h=110; c.save(); c.lineJoin='round';
    if(!devant){ c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x,y,w/2,34,0,0,7); c.fill(); c.restore(); return; }
    if(l>0) haloMS(c,cc=>{ cc.moveTo(x-w/2,y); cc.lineTo(x+w/2,y); cc.lineTo(x+w/2-50,y+h); cc.lineTo(x-w/2+50,y+h); cc.closePath(); },l,{ep:22});
    c.fillStyle='#e0b37e'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.lineTo(x+w/2-50,y+h); c.lineTo(x-w/2+50,y+h); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.strokeStyle='rgba(138,90,43,.5)'; c.lineWidth=4; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x-w/2,y+k*h/3); c.lineTo(x+w/2,y+k*h/3); c.stroke(); } for(let k=-8;k<=8;k++){ c.beginPath(); c.moveTo(x+k*w/17,y); c.lineTo(x+k*w/18.5,y+h); c.stroke(); } c.restore();
    c.fillStyle='#c98a4b'; c.beginPath(); c.roundRect(x-w/2-8,y-10,w+16,22,10); c.fill(); c.stroke(); c.restore(); }
  /* une tranche de pastèque debout : (x, y) = le milieu du bas ; ecorce = la tranche mangée, il ne reste que l'écorce */
  function tranche(c,x,y,R,{l=0,ecorce=false}={}){ if(l>0) lueurMS(c,x,y-R*.6,R*1.3,R*1.3,l); c.save(); c.translate(x,y); c.scale(1,1.3); c.lineJoin='round';   /* relecture 4 : tranches plus hautes (plus grandes) */
    if(ecorce){ c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.arc(0,0,R,Math.PI,0); c.arc(0,0,R*.84,0,Math.PI,true); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#e9fac8'; c.beginPath(); c.arc(0,0,R*.84,Math.PI,0); c.arc(0,0,R*.74,0,Math.PI,true); c.closePath(); c.fill(); c.restore(); return; }
    c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=4; c.beginPath(); c.arc(0,0,R,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e9fac8'; c.beginPath(); c.arc(0,0,R*.86,Math.PI,0); c.closePath(); c.fill();
    c.fillStyle='#fa5252'; c.beginPath(); c.arc(0,0,R*.76,Math.PI,0); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const [a,d] of [[-2.5,.5],[-2,.4],[-1.57,.55],[-1.1,.4],[-.6,.5],[-1.57,.25]]){ c.beginPath(); c.ellipse(Math.cos(a)*R*d,Math.sin(a)*R*d,5,8,a+1.57,0,7); c.fill(); }
    c.restore(); }
  function plat(c){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#74c0fc'; c.lineWidth=8; c.beginPath(); c.ellipse(1272,TY+10,600,40,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#a5d8ff'; c.lineWidth=4; c.beginPath(); c.ellipse(1272,TY+10,540,27,0,0,7); c.stroke(); c.restore(); }
  function cuillere(c,x,y,l){ if(l>0) lueurMS(c,x,y,80,190,l); c.save(); c.translate(x,y); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-14,-20,28,190,14); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-90,46,72,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-14,-104,12,26,0,0,7); c.fill(); c.restore(); }
  /* la carte de la main : n doigts (1 = l'index) */
  function carteMain(c,n,l){ if(n<=0) return; carteMS(c,330,150,260,230,{lueur:l}); mainMS(c,330,250,1.15,n,'#51cf66',{lueur:l*.5,index:true}); }
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('cuisine'); const lc=luMS(T,tCombienJ-.3,tBye)*.6;
      [800,1000,1200,1400,1600].forEach((x,k)=>{ const z=entreE(T,tPoseJ-.4+k*.2,tPoseJ+k*.2); if(z<=0) return;
        if(k>=3){ const u=entreE(T,tEnleve-.3+(k-3)*.35,tEnleve+.5+(k-3)*.35); if(u>=1) return; const [a,b]=volMA([x,800],[2050,700],u,140); fond.save(); fond.globalAlpha=Math.min(1,z); cuillere(fond,a,b,0); fond.restore(); return; }
        fond.save(); fond.globalAlpha=Math.min(1,z); cuillere(fond,x,800,lc); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ K.debut('cuisine');
      /* les kiwis : les cinq ; à « mange », celui de droite part vers la bouche ; à « encore », l'autre */
      const mange=[4,3], partis=VOLS.map(([a])=>T>=a);
      corbeille(fond,false);
      for(let k=0;k<5;k++){ const iv=mange.indexOf(k); if(iv>=0&&T>=manges&&partis[iv]) continue;
        let l=0;
        if(T<cinq) l=luMS(T,tKiwis0-.3,tKiwis0+1.4)*.6;
        else if(T<manges){ const n=nb(T,c1); l=k<n?(k===n-1?Math.max(.4,lueurMA(T,c1[k]-.1,c1[k]+.8)):.35):0; if(T>=t5-.3) l=Math.max(l,luMS(T,t5-.3,manges-.6)*.8); }
        else if(T<reste) l=0;
        else { const n=nb(T,c3); l=k<n?(k===n-1?Math.max(.4,lueurMA(T,c3[k]-.1,c3[k]+.8)):.35):0; if(T>=t3-.3) l=Math.max(l,luMS(T,t3-.3)*.8); }
        kiwi(fond,KX[k],KY,KR,l); }
      corbeille(fond,true,T>=manges&&T<reste?luMS(T,tMoins-.3,K.fin('02-manges')+.6)*.9:0);
      /* le kiwi qui part vers la bouche, puis la peau vide sur la table */
      if(T>=manges) VOLS.forEach(([a,b],iv)=>{ const k=mange[iv]; if(T>=a&&T<b){ const u=entreE(T,a,b), [x,y]=volMA([KX[k],KY],BOUCHE,u,120); kiwi(dev,x,y,KR*(1-.55*u)); }
        peau(fond,PEAU[iv][0],PEAU[iv][1],KR,entreE(T,b,b+.4)); });
      /* le doigt qui compte */
      const cpt=T>=cinq&&T<manges?c1:(T>=reste?c3:null);
      if(cpt){ const n=nb(T,cpt); if(n>0&&T<cpt[n-1]+.9) mainMA(dev,KX[n-1]+30,KY-20,1,1); }
      /* la carte de la main : 1 → 5, puis de nouveau 1 → 3 */
      const n=T<cinq?0:(T<manges?nb(T,c1):(T<reste?0:nb(T,c3)));
      carteMain(dev,n,T<manges?luMS(T,t5-.3,t5+1.2):luMS(T,t3-.3,t3+1.4));
      if(T<acc+3.5) ceintureMS(fond,1100,250,.7);
      K.nuit(T); return; }
    /* la question : le plat aux six tranches ; trois sont mangées, leurs écorces restent à leur place sur le plat */
    K.debut('cuisine'); const R=T>=r;
    plat(fond);
    for(let k=0;k<6;k++){ const iv=5-k; if(iv<3){ const [a,b]=VOLSQ[iv]; if(T>=a){ if(T<b){ const u=entreE(T,a,b), [x,y]=volMA([TX[k],TY],BOUCHE,u,140); tranche(dev,x,y,TR*(1-.5*u)); }
          if(T>=b){ fond.save(); fond.globalAlpha=entreE(T,b,b+.4); tranche(fond,TX[k],TY,TR,{ecorce:true}); fond.restore(); } continue; } }
      let l=0; if(!R) l=luMS(T,tSix-.3,tMangeQ-.4)*.7; else if(k<3){ const n=nb(T,cR); l=k<n?(k===n-1?Math.max(.45,lueurMA(T,cR[k]-.1,cR[k]+.8)):.4):0; if(T>=t3R-.3) l=Math.max(l,luMS(T,t3R-.3)*.8); }
      if(!R&&k<3&&T>=tPlatQ-.3) l=Math.max(l,luMS(T,tPlatQ-.3,tCarte-.3)*.7);
      tranche(fond,TX[k],TY,TR,{l}); }
    if(R){ const n=nb(T,cR); if(n>0&&T<cR[n-1]+.9) mainMA(dev,TX[n-1]+30,TY-60,1,1); }
    [['vert',3],['orange',4],['violet',2]].forEach(([co,n],i)=>{ const pa=!R?luMS(T,tCarte-.4)*.6:0, lu=R&&i===0?luMS(T,tVerte-.3):0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(CX[i]-CS*.55,CY-CS*.55,CS*1.1,CS*1.1,CS*.16),pa,{pale:true}); cartePointsMS(fond,CX[i],CY,CS,n,co,{lueur:lu}); });
    K.nuit(T); }

  miniMS(t3+.8,'Combien <span style="color:#e8590c">reste-t-il</span> ?',{x:600,w:1280,y:10,fs:84,bas:830,px:600,pw:1280});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<cinq) T<tGouter-.3?g.ouvre():g.montre();
      else if(T<manges) T<c1[0]-.3?g.reflechit():(T<t5-.2?g.regarde():g.fier());
      else if(T<reste) T<tDeux2-.3?g.donne():(T<tMoins-.3?g.fier():g.montre());
      else if(T<q) T<c3[0]-.3?g.reflechit():(T<t3-.2?g.regarde():g.fier());
      else if(T<r) T<tCarte-.3?g.montre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
