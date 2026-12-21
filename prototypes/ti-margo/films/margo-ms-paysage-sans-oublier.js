/* MOYENNE SECTION 06 « Les fleurs du balcon » (ms_quantite_sans_oublier), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §3.
   Je pars d'un bout et je suis la ligne : je n'oublie personne. Six pots en ligne ; l'arrosoir saute d'un pot à l'autre (2e, 5e, 1er, 6e, 3e) :
   la 4e fleur reste la tête baissée. Le lendemain (le soleil a tourné), l'arrosoir part du bout gauche et suit la ligne.
   Question : trois bacs de quatre fleurs, une goutte au-dessus de chaque fleur arrosée ; ROUGE (la 3e sans goutte) à gauche,
   bleu au milieu, jaune à droite → le rouge. Aucun nombre dit. 12 s de silence. */
FILMS['sans-oublier']=function(){
  const K=kitMS({'00-accroche':11.037,'01-desordre':15.802,'02-ligne':26.598,'03-question':14.383,'03b-reponse':19.7,'04-jeu':13.953},
    {balcon:c=>decorBalcon(c,1780),lendemain:c=>decorBalcon(c,150),chambre:c=>chambreMS(c,{sol:600,fenetre:[430,60,300,260]})},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,des,lig]=K.t;
  const m0=K.m('00-accroche'), tSoif0=m0('soif'), tArroser=m0('arroser'), tOublier0=m0('oublier');
  const m1=K.m('01-desordre'), tD=[m1('ici',1),m1('la',1),m1('la-bas'),m1('ici',2),m1('la',2)], tOh=m1('oh'), tCette=m1('cette'), tOubliee=m1('oubliee');
  const m2=K.m('02-ligne'), tSoif2=m2('soif'), tBout=m2('bout'), tLigne=m2('ligne'), tL=[m2('fleur',1),m2('voisine',1),m2('voisine',2),m2('voisine',3),m2('voisine',4),m2('derniere')], tChaque=m2('chaque'), tPers=m2('personne');
  const mq=K.m('03-question'), tBacs=mq('bacs'), tGoutte=mq('goutte'), tQuel=mq('quel'), tSuis=mq('suis');
  const mr=K.m('03b-reponse'), tRougeR=mr('rouge',1), tG=[mr('une',1),mr('une',2),mr('ici'),mr('une',3)], tPas=mr('pas'), tRouge2=mr('rouge',2), tVite=mr('vite'), tEau=mr("d'eau");
  const mj=K.m('04-jeu'), tDoudous=mj('doudous'), tBisou=mj('bisou'), tBye=mj('bientot');

  function decorBalcon(c,soleil){ /* le ciel, les toits de la ville, la rambarde blanche, le carrelage */
    let g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,700);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(soleil,100,62,0,7); c.fill(); nuageMS(c,soleil>960?620:1300,120,.8);
    for(const [x,w,h,k] of [[0,260,300,'#ffd8a8'],[260,300,360,'#ffe8cc'],[560,240,280,'#e6fcf5'],[800,320,340,'#fff3bf'],[1120,260,300,'#ffd8a8'],[1380,300,380,'#e7f5ff'],[1680,240,320,'#ffe8cc']]){
      c.fillStyle=k; c.fillRect(x,560-h,w,h); c.fillStyle='#c2410c'; c.fillRect(x-6,560-h-14,w+12,18); c.fillStyle='#a5d8ff'; for(let yy=560-h+40;yy<520;yy+=90) for(let xx=x+30;xx<x+w-50;xx+=80) c.fillRect(xx,yy,40,50); }
    c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(0,500,1920,28,6); c.fill(); c.stroke();
    for(let x=30;x<1920;x+=70){ c.beginPath(); c.roundRect(x,526,20,170,6); c.fill(); c.stroke(); }
    g=c.createLinearGradient(0,700,0,1080); g.addColorStop(0,'#f4a979'); g.addColorStop(1,'#d9814f'); c.fillStyle=g; c.fillRect(0,696,1920,384);
    c.strokeStyle='rgba(140,60,20,.25)'; c.lineWidth=4; for(const y of [760,850,970]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,700); c.lineTo(x+(x-960)*.25,1080); c.stroke(); } }

  /* un pot de terre, (x, yBas) ; sa fleur : v = 0 la tête baissée, 1 bien droite */
  const PET=['#f06595','#fcc419','#ff6b6b','#cc5de8','#ff922b','#4dabf7'];
  function fleur(c,x,yTop,v,coul,s=1,l=0){ v=Math.max(0,Math.min(1,v)); const hx=x+38*s*(1-v), hy=yTop-(110+95*v)*s;
    c.save(); c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=11*s; c.beginPath(); c.moveTo(x,yTop); c.quadraticCurveTo(x+6*s,yTop-150*s,hx,hy); c.stroke();
    c.fillStyle='#51cf66'; for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*24*s,yTop-58*s,26*s,11*s,d*.5,0,7); c.fill(); } c.restore();
    if(l>0) lueurMS(c,hx,hy,90*s,90*s,l);
    c.save(); c.translate(hx,hy); c.rotate(1.2*(1-v)); c.scale(1,.55+.45*v); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3;
    for(let k=0;k<8;k++){ c.save(); c.rotate(k*Math.PI/4); c.beginPath(); c.ellipse(0,-40*s,19*s,30*s,0,0,7); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.beginPath(); c.arc(0,0,24*s,0,7); c.fill(); c.stroke();
    if(v>.6){ c.fillStyle='#5c3a1e'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*8*s,-4*s,3.5*s,0,7); c.fill(); } c.strokeStyle='#5c3a1e'; c.lineWidth=3*s; c.beginPath(); c.arc(0,2*s,9*s,.3,Math.PI-.3); c.stroke(); } c.restore(); }
  /* une tulipe (question) : étroite, pour que quatre tiennent dans un bac sans se toucher */
  function tulipe(c,x,yTop,v,coul,s=1,l=0){ v=Math.max(0,Math.min(1,v)); const hx=x+12*s*(1-v), hy=yTop-(100+80*v)*s;   /* relecture 7 : la tulipe oubliée se penche moins, elle ne touche plus la tige voisine */
    c.save(); c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=10*s; c.beginPath(); c.moveTo(x,yTop); c.quadraticCurveTo(x+4*s,yTop-120*s,hx,hy); c.stroke();
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x-16*s,yTop-50*s,22*s,9*s,.6,0,7); c.fill(); c.restore();
    if(l>0) lueurMS(c,hx,hy-30*s,70*s,80*s,l);
    c.save(); c.translate(hx,hy); c.rotate(.42*(1-v)); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.lineJoin='round';
    c.beginPath(); c.moveTo(-30*s,-62*s); c.lineTo(-15*s,-42*s); c.lineTo(0,-66*s); c.lineTo(15*s,-42*s); c.lineTo(30*s,-62*s); c.quadraticCurveTo(36*s,0,0,4*s); c.quadraticCurveTo(-36*s,0,-30*s,-62*s); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function pot(c,x,yBas,w=150,h=140,k='#d9480f'){ ombreMS(c,x,yBas+4,w*.7,14); c.save(); c.fillStyle=k; c.strokeStyle='#862e0d'; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.moveTo(x-w/2,yBas-h+26); c.lineTo(x+w/2,yBas-h+26); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-w/2-10,yBas-h,w+20,32,8); c.fill(); c.stroke(); c.restore(); }
  /* l'arrosoir vert : (x, y) = le bout du bec ; verse = 0 → 1 */
  function arrosoir(c,x,y,verse=0,s=1,chute=120){ /* chute : jusqu'où l'eau tombe (relecture 9 : jusqu'à la tête de la fleur) */ c.save(); c.translate(x,y); /* au bout de la ligne, il se retourne : il reste dans l'écran */ c.scale(s*Math.max(-1,Math.min(1,(1650-x)/40)),s);
    if(verse>0){ c.strokeStyle=`rgba(28,126,214,${.95*Math.min(1,verse)})`; c.lineWidth=9; c.lineCap='round'; for(let k=0;k<6;k++){ const o=(k*.17+verse*3)%1; const dx=-26+k*9; c.beginPath(); c.moveTo(dx,18+o*chute); c.lineTo(dx-3,44+o*chute); c.stroke(); } }
    c.rotate(-.35*Math.min(1,verse*3)); c.fillStyle='#40c057'; c.strokeStyle='#1b5e20'; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.moveTo(0,0); c.lineTo(100,60); c.lineTo(112,44); c.lineTo(10,-14); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-4,-2,18,10,-.6,0,7); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(100,10,150,140,22); c.fill(); c.stroke();
    c.lineWidth=12; c.strokeStyle='#1b5e20'; c.beginPath(); c.arc(175,10,58,Math.PI*1.05,Math.PI*1.95); c.stroke(); c.strokeStyle='#40c057'; c.lineWidth=6; c.stroke(); c.restore(); }

  /* les six pots ; la tête de chaque fleur bien droite est à (PX[k], HY) */
  /* relecture 4 : pots plus étroits et plus espacés (ils ne se touchent plus, le dernier loin du bord) ; bacs et tulipes plus grands */
  const PX=[720,925,1130,1335,1540,1745], PB=915, PT=PB-170, HY=PT-205*1.2;
  /* les bacs de la question : ROUGE (3e oubliée), bleu, jaune */
  const BX=[810,1240,1670], BB=905, BW=400, BT=BB-150, OFF=[-144,-48,48,144], GY=BT-352, BC=[['#e03131','#a51111'],['#1c7ed6','#0b4f91'],['#fab005','#b07700']];
  /* ml6 : l'arrosoir au repos est posé sur la rambarde, au-dessus de la 1re fleur penchée, qu'il ne cache plus */
  const repos=[590,350];
  /* où est le bec de l'arrosoir : il vole d'un point à l'autre ; arrose(t) = au-dessus de la fleur, à l'instant t */
  function bec(T,cibles,dep=repos){ let v=0;
    let pos=[...dep]; for(const [t,cx,cy] of cibles){ const u=douxE(entreE(T,t-.7,t-.15)); pos=[pos[0]+(cx-pos[0])*u,pos[1]+(cy-pos[1])*u]; v=Math.max(v,luMS(T,t-.15,t+.75,.2)); }
    return [...pos,v]; }
  const vers=(k,dy=k===5?-120:-85)=>[PX[k]+34,HY-125+dy];   /* ml6 : au bout de la ligne, l'arrosoir retourné passe plus haut que la 5e fleur ; partout, il passe au-dessus de la fleur voisine déjà droite */

  function dessiner(T){
    if(T>=j){ K.debut('chambre'); /* le lit, les doudous en ligne ; un cœur pour chacun au « bisou » */
      fond.fillStyle='#e599f7'; fond.strokeStyle='#862e9c'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(700,520,1180,300,30); fond.fill(); fond.stroke();
      fond.fillStyle='#fff'; fond.beginPath(); fond.roundRect(720,480,1140,90,30); fond.fill(); fond.stroke(); fond.fillStyle='#862e9c'; fond.fillRect(730,820,40,110); fond.fillRect(1810,820,40,110);
      ['ours','lapin','elephant','chat'].forEach((ty,k)=>{ const x=860+k*300, z=entreE(T,tDoudous-.4+k*.2,tDoudous+k*.2); if(z<=0) return; fond.save(); fond.globalAlpha=z; doudouMA(fond,x,575,1.35,ty); fond.restore();
        const h=luMS(T,tBisou+k*.55,tBye); if(h>0){ fond.save(); fond.globalAlpha=h; fond.fillStyle='#f03e3e'; fond.translate(x+95,215-10*h); fond.scale(1.6,1.6); fond.beginPath(); fond.moveTo(0,10); fond.bezierCurveTo(-26,-8,-14,-30,0,-16); fond.bezierCurveTo(14,-30,26,-8,0,10); fond.fill(); fond.restore(); } });
      K.nuit(T); return; }
    if(T>=q){ K.debut('lendemain'); const R=T>=r;
      BX.forEach((x,b)=>{ const [k1,k2]=BC[b]; let lu=0; if(R&&b===0) lu=luMS(T,tRougeR-.3,tRougeR+1.4)*.6+luMS(T,tRouge2-.3)*.9; if(!R&&T>=tBacs-.3) lu=luMS(T,tBacs-.3+b*.3,tBacs+.6+b*.3)*.55;
        if(lu>0) haloMS(fond,cc=>cc.roundRect(x-BW/2,BT,BW,BB-BT,20),lu);
        OFF.forEach((d,k)=>{ const oubli=b===0&&k===2, eau=oubli&&R?entreE(T,tEau,tEau+.6):0, v=oubli?.15+.85*douxE(entreE(T,tEau+.3,tEau+1.1)):1;
          tulipe(fond,x+d,BT+4,v,PET[(k+b*2)%6],1.25,R&&b===0?lueurMA(T,tG[k]-.2,tG[k]+.8)*.8:0);
          /* la goutte au-dessus de la fleur arrosée */
          if(!oubli||eau>0){ const gx=x+d, gy=GY, a=oubli?eau:1, lg=(R&&b===0?lueurMA(T,tG[k]-.2,tG[k]+.8):0)+(!R&&T>=tGoutte-.3?luMS(T,tGoutte-.3,tGoutte+1)*.6:0); if(lg>0) lueurMS(fond,gx,gy,40,40,lg);
            fond.save(); fond.globalAlpha=a; fond.fillStyle='#4dabf7'; fond.strokeStyle='#1864ab'; fond.lineWidth=4; fond.beginPath(); fond.moveTo(gx,gy-40); fond.bezierCurveTo(gx+30,gy-3,gx+27,gy+24,gx,gy+24); fond.bezierCurveTo(gx-27,gy+24,gx-30,gy-3,gx,gy-40); fond.fill(); fond.stroke(); fond.restore(); }
          if(oubli&&R) lueurMS(fond,x+d,GY,56,56,luMS(T,tPas-.3,tVite)*.9*(.7+.3*Math.sin(T*8))); });
        fond.save(); fond.fillStyle=k1; fond.strokeStyle=k2; fond.lineWidth=7; fond.beginPath(); fond.roundRect(x-BW/2,BT,BW,BB-BT,20); fond.fill(); fond.stroke(); fond.fillStyle='rgba(255,255,255,.25)'; fond.fillRect(x-BW/2+12,BT+14,BW-24,16); fond.restore(); ombreMS(fond,x,BB+6,BW*.55,14); });
      if(R){ /* la main qui suit la ligne du bac rouge ; puis l'arrosoir pour la fleur oubliée */
        const z=luMS(T,tG[0]-.8,tG[3]+.9,.3); if(z>0){ const k=Math.min(3,tG.filter(t=>T>=t-.45).length-1), u=k<0?0:k; const x=BX[0]+OFF[Math.max(0,u)], y=BT-150; if(u===0){ dev.save(); dev.translate(2*x,0); dev.scale(-1,1); mainMA(dev,x+10,y,1.05,z); dev.restore(); } else mainMA(dev,x+10,y,1.05,z); }   /* relecture 7 : pour la 1re tulipe la main vient de la droite, elle ne passe plus sur la queue */
        const [bx,by,v]=bec(T,[[tEau-.1,BX[0]+48+20,GY-165]],[BX[0]+400,-160]);   /* ml6 : il arrive d'en haut et verse au-dessus des gouttes, sans les cacher */
        if(T>=tVite-.6) arrosoir(dev,bx,by,v,.68,Math.max(120,(BT-(100+80*(.15+.85*douxE(entreE(T,tEau+.3,tEau+1.1))))*1.25-60-by)/.68-44));   /* plus petit : il ne couvre pas les gouttes du bac bleu */ }
      K.nuit(T); return; }
    const deux=T>=lig; K.debut(deux?'lendemain':'balcon');
    /* chaque fleur : baissée, puis droite quand l'arrosoir passe */
    const arrose=deux?tL.map(t=>t+.2):[tD[2],tD[0],tD[4],null,tD[1],tD[3]].map(t=>t==null?null:t+.2);
    const droite=k=>T<des||arrose[k]==null?0:douxE(entreE(T,arrose[k]+.15,arrose[k]+1));
    PX.forEach((x,k)=>{ const v=droite(k); let l=0;
      if(!deux&&k===3&&T>=tCette-.3) l=luMS(T,tCette-.3,tOubliee+1.2)*.9; if(deux) l=luMS(T,tChaque-.3,tPers+1)*.8+(k===0?luMS(T,tBout-.3,tBout+1.1)*.8:0); if(T<des) l=luMS(T,tSoif0-.3,tSoif0+1)*.5;
      fleur(fond,x,PT,v,PET[k],1.2,l); pot(fond,x,PB,160,170); });
    /* la flèche dorée sous les pots : je pars du bout, je suis la ligne */
    if(deux&&!window.MINI){ const u=douxE(entreE(T,tLigne-.2,tLigne+1.2)), z=1-luMS(T,tPers+1.2); if(u>0&&z>0){ const x0=650, x1=650+(1800-650)*u; fond.save(); fond.globalAlpha=z; fond.strokeStyle='#ffd43b'; fond.shadowColor='#ffc400'; fond.shadowBlur=24; fond.lineWidth=16; fond.lineCap='round'; fond.beginPath(); fond.moveTo(x0,975); fond.lineTo(x1,975); fond.stroke(); fond.beginPath(); fond.moveTo(x1-40,950); fond.lineTo(x1,975); fond.lineTo(x1-40,1000); fond.stroke(); fond.restore(); } }
    const cibles=deux?tL.map((t,k)=>[t,...vers(k)]):(T>=des?[[tD[0],...vers(1)],[tD[1],...vers(4)],[tD[2],...vers(0)],[tD[3],...vers(5)],[tD[4],...vers(2)]]:[]);
    const [bx,by0,v]=bec(T,cibles), by=by0-600*(deux?douxE(entreE(T,tL[5]+1.1,tL[5]+2)):0); const kA=PX.reduce((m,x,k)=>Math.abs(x+34-bx)<Math.abs(PX[m]+34-bx)?k:m,0); arrosoir(dev,bx,by,v,1,Math.max(120,PT-(110+95*droite(kA))*1.2-75-by));   /* ml6 : tout est arrosé, il s'en va par le haut : on voit les six fleurs */
    if(T<acc+4) ceintureMS(fond,1450,70,1);   /* relecture 4 : dans le ciel, au-dessus des toits */
    K.nuit(T); }

  miniMS(tL[4]+.3,'Je suis la ligne :<br>je n’<span style="color:#d9480f">oublie</span> personne !',{x:40,w:1250,y:24,fs:90,bas:20,px:560,pw:1300});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(270); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<des) T<tArroser-.2?g.ouvre():g.montre();
      else if(T<lig) T<tOh-.2?g.donne():(T<tCette-.2?g.oups():(T<tOubliee-.2?g.montre():g.oups()));
      else if(T<q) T<tBout-.3?g.ouvre():(T<tChaque-.3?g.donne():g.fier());
      else if(T<r) T<tSuis-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tPas-.2?g.montre():(T<tRouge2-.2?g.oups():(T<tVite-.2?g.fier():g.donne()));
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
  f.question.rebours=12; return f;
};
