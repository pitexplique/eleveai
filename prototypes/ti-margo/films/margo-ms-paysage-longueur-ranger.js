/* MOYENNE SECTION 24 « L'escalier de livres » (ms_longueur_ranger), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §7.
   Pour ranger, je prends toujours le plus petit de ceux qui restent : à la fin, ça monte comme un escalier. Léon, le bibliothécaire (le métier),
   derrière son bureau ; six livres tombés par terre montent un à un sur l'étagère basse. Question : étagère JAUNE à gauche (bien rangée),
   bleue au milieu (un grand livre au début), rouge à droite (le quatrième trop petit) → la jaune. 12 s de silence. */
FILMS['longueur-ranger']=function(){
  const H=[130,181,232,283,334,385], CO=['#e03131','#f08c00','#2f9e44','#1c7ed6','#7048e8','#c2255c'], W=78, PL=760, SX=k=>760+k*120;
  /* relecture 7 : livres un peu moins hauts : l'escalier doré passe sous la planche du fond ; ceux du bas remontent de 10 px */
  /* par terre : [cx, cy, angle] de chaque livre (par taille) ; deux rangs, le second devant */
  const SOLV=[[1080,965,.04],[790,1020,-.03],[1320,965,-.05],[840,965,.03],[1520,1020,.04],[1120,1020,-.02]];
  const K=kitMS({'00-accroche':12.015,'01-plus-petit':13.437,'02-suite':11.988,'03-escalier':9.172,'04-question':13.308,'04b-reponse':17.695,'05-jeu':15.707},
    {biblio:decorBiblio,maison:decorMaison},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,pp,su,esc]=K.t;
  const m0=K.m('00-accroche'), tLeon=m0('leon'), tTombes=m0('tombes'), tRange0=m0('range');
  const m1=K.m('01-plus-petit'), tPetit1=m1('petit'), tVoici1=m1('voici'), tPose1=m1('pose'), tRestent1=m1('restent'), tPose1b=m1('pose',2);
  const m2=K.m('02-suite'), tPetit2=m2('petit'), tRestent2=m2('restent'), tEnc=m2('encore'), tEnc2=m2('encore',2), tVoici2=m2('voici'), tGrand2=m2('grand'), tBout=m2('bout');
  const m3=K.m('03-escalier'), tMonte3=m3('monte'), tEsc3=m3('escalier'), tMarche3=m3('marche'), tRanges3=m3('ranges');
  const mq=K.m('04-question'), tTrois=mq('trois'), tQuel=mq('quelle'), tMontre=mq('montrela');
  const mr=K.m('04b-reponse'), tJaune=mr('jaune'), tMarcheR=mr('marche'), tBleue=mr('bleue'), tDebut=mr('debut'), tRouge=mr('rouge'), tTrop=mr('trop');
  const mj=K.m('05-jeu'), tCinq=mj('cinq'), tPetitJ=mj('petit'), tEscJ=mj('escalier'), tBye=mj('bientot');
  /* le départ et l'arrivée de chaque livre sur l'étagère ; la lueur « je cherche » avant */
  const MV=[[tVoici1-.2,tPose1+.6],[tPose1b-.9,tPose1b+.4],[tRestent2-.6,tRestent2+.8],[tEnc-.2,tEnc+1.1],[tEnc2-.2,tEnc2+1.1],[tVoici2-.1,tBout+.2]];
  const CHERCHE=[tPetit1-.3,tRestent1-.7,tPetit2-.3,tEnc-.5,tEnc2-.5,tGrand2-.6];

  /* ---------- décors ---------- */
  function hautes(c){ /* le haut des grandes bibliothèques du fond, pâles */ c.save(); c.globalAlpha=.45; c.fillStyle='#b5793f'; c.fillRect(0,40,1920,300);
    const pal=['#e599a6','#9cc8e8','#f5c46b','#a9d8a4','#c5b3e6','#f0a479'];
    for(let rg=0;rg<2;rg++){ const yb=180+rg*150; c.fillStyle='#7c4f24'; c.fillRect(0,yb,1920,16); for(let x=20,k=0;x<1890;k++){ const w=30+(k*7)%22, h=90+(k*13)%40; c.fillStyle=pal[k%6]; c.fillRect(x,yb-h,w,h); x+=w+6; } } c.restore(); }
  function decorBiblio(c){ c.fillStyle='#f3eadb'; c.fillRect(0,0,1920,700); hautes(c); c.fillStyle='#e7d7bd'; c.fillRect(0,600,1920,100); plancherMS(c,700); }
  function decorMaison(c){ chambreMS(c,{sol:700,fenetre:null}); }

  /* ---------- un livre : (cx, cy) son centre, h sa hauteur, a l'angle (π/2 = couché) ---------- */
  function livre(c,cx,cy,h,coul,{a=0,l=0,w=W}={}){ c.save(); c.translate(cx,cy); c.rotate(a);
    if(l>0){ lueurMS(c,0,0,w*.9+30,h*.62+20,l*.8); haloMS(c,cc=>cc.roundRect(-w/2-4,-h/2-4,w+8,h+8,10),l*.9,{ep:16}); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,8); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.75)'; for(const y of [-h/2+18,h/2-30]) c.fillRect(-w/2+6,y,w-12,10);
    c.fillStyle='#fff8e1'; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; const e=Math.min(70,h*.3); c.beginPath(); c.roundRect(-w/2+12,-e/2,w-24,e,5); c.fill(); c.stroke(); c.restore(); }
  /* un livre debout, le bas sur yBas */
  const debout=(c,x,yBas,h,coul,o={})=>livre(c,x,yBas-h/2,h,coul,o);
  /* l'étagère basse du début, en bois */
  function meuble(c){ c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=6; c.beginPath(); c.roundRect(670,PL,780,170,8); c.fill(); c.stroke();
    c.fillStyle='#9a6532'; c.beginPath(); c.roundRect(690,PL+40,350,110,6); c.roundRect(1080,PL+40,350,110,6); c.fill(); c.stroke(); c.fillStyle='#7c4f24'; c.fillRect(670,PL-6,780,14); }
  /* ml6 : le bras se lève (u : 0 → 1) et finit par un vrai POUCE LEVÉ : quatre doigts repliés, le gros pouce en haut ; S l'épaule, C0 → C1 le coude, M0 → M1 la main */
  function brasPouce(c,u,S,C0,C1,M0,M1,manche,peau,trait){ const v=(a,b)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u], C=v(C0,C1), M=v(M0,M1), dx=C[0]-M[0], dy=C[1]-M[1], d=Math.hypot(dx,dy), P=[M[0]+dx/d*26,M[1]+dy/d*26], N=[M[0]+dx/d*52,M[1]+dy/d*52];
    c.save(); c.lineCap='round'; c.lineJoin='round'; for(const [k,w] of [[trait,36],[peau,27]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...N); c.lineTo(...P); c.stroke(); }
    c.lineCap='round'; for(const [k,w] of [['#2b2b2b',52],[manche,42]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...S); c.lineTo(...C); c.lineTo(...N); c.stroke(); }
    c.translate(...M); c.scale(1.12,1.12); c.fillStyle=peau; c.strokeStyle=trait; c.lineWidth=4.5;
    /* la paume, puis le pouce (large à la base, bout rond, un peu penché), puis les quatre doigts repliés l'un sous l'autre */
    c.beginPath(); c.roundRect(-24,-30,60,64,20); c.fill(); c.stroke();
    const p=douxE(u); c.beginPath(); c.moveTo(33,-8); c.bezierCurveTo(36,-30,24,-44,18,-44-40*p); c.bezierCurveTo(15,-62-40*p,-12,-58-40*p,-9,-40-40*p); c.bezierCurveTo(-6,-34-20*p,-6,-38,-14,-24); c.stroke(); c.lineTo(4,0); c.closePath(); c.fill();
    for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(-38,-27+k*15.5,46-k*2,17,8.5); c.fill(); c.stroke(); } c.restore(); }
  /* Léon, derrière le bureau de prêt ; pouce levé (0..1) */
  function leon(c,pouce=0){ personneMS(c,1690,840,1,{coul:'#2b8a3e',coupe:'court',chev:'#495057',peau:'#c68642',pantalon:'#343a40'});
    if(pouce>0) brasPouce(c,pouce,[1602,686],[1592,770],[1578,758],[1590,850],[1494,650],'#2b8a3e','#c68642','#6b432a');
    c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; c.beginPath(); c.roundRect(1498,800,380,150,8); c.fill(); c.stroke(); c.fillStyle='#a0522d'; c.fillRect(1498,800,380,20);
    debout(c,1778,800,90,'#ffd43b',{w:60}); debout(c,1838,800,70,'#74c0fc',{w:50}); }
  /* une étagère de la question : colonne i, couleur, hauteurs des cinq livres ; l = lueur sur le meuble, lk = [livre, lueur] */
  const QX=[840,1250,1660], QE=[['#ffd43b','#c9a100'],['#1c7ed6','#1864ab'],['#e03131','#a61e1e']], QH=[[110,160,210,260,310],[310,110,160,210,260],[110,160,210,140,310]];
  const QC=[['#2f9e44','#e64980','#1c7ed6','#f08c00','#7048e8'],['#c2255c','#f08c00','#2f9e44','#7048e8','#e03131'],['#1c7ed6','#2f9e44','#e64980','#fab005','#7048e8']];
  function etagere(c,i,{pale=0,l=0,lk=null,esc=0}={}){ const x=QX[i], [k,f]=QE[i], yb=820;
    if(pale>0) lueurMS(c,x,yb-150,230,240,pale); if(l>0) haloMS(c,cc=>cc.roundRect(x-196,yb-380,392,520,20),l,{ep:22});
    c.fillStyle=k; c.strokeStyle=f; c.lineWidth=7; c.beginPath(); c.roundRect(x-190,yb-370,24,500,6); c.roundRect(x+166,yb-370,24,500,6); c.roundRect(x-190,yb,380,26,6); c.roundRect(x-190,yb+104,380,26,6); c.roundRect(x-190,yb-370,380,22,6); c.fill(); c.stroke();
    QH[i].forEach((h,n)=>{ const lv=lk&&lk[0]===n?lk[1]:esc>0?luMS(esc,n*.45,n*.45+1.6)*.9:0; debout(c,x-136+n*68,yb,h,QC[i][n],{w:56,l:lv}); }); }

  function dessiner(T){
    if(T>=j){ K.debut('maison'); const z=entreE(T,tCinq-.6,tCinq+.1);
      if(z>0){ fond.save(); fond.globalAlpha=z; for(let n=0;n<5;n++){ const lv=Math.max(luMS(T,tPetitJ-.3+n*.25,tPetitJ+1.6+n*.25)*.7,luMS(T,tEscJ-.3,tEscJ+1.6)*.9); debout(fond,880+n*130,960,[130,190,250,310,370][n],CO[n],{w:84,l:lv}); } fond.restore(); }
      K.nuit(T); return; }
    K.debut('biblio');
    if(T<q){
      leon(fond,T>=esc?luMS(T,tRanges3-.3):0); meuble(fond);
      /* les livres : par terre, en route, ou debout sur l'étagère */
      for(let k=0;k<6;k++){ const [a0,a1]=MV[k], u=Math.max(0,Math.min(1,(T-a0)/(a1-a0))), [cx,cy,ag]=SOLV[k], x1=SX(k), y1=PL-H[k]/2;
        let l=luMS(T,CHERCHE[k],a1+.3)*.85; if(T>=esc){ l=Math.max(l,luMS(T,tMarche3-.3+k*.32,tMarche3+1.2+k*.32)*.9); }
        if(T>=acc&&T<pp&&T>=tRange0-.3) l=Math.max(l,luMS(T,tRange0-.3,tRange0+2.4)*.35);
        const tombe=T<tTombes+.6?douxE(entreE(T,tTombes-.5,tTombes+.3)):1, bond=Math.sin(Math.PI*Math.min(1,Math.max(0,(T-tTombes+.5)/.8)))*30;
        if(u<=0){ livre(fond,cx,cy-(1-tombe)*0-bond*(k%2),H[k],CO[k],{a:Math.PI/2+ag,l}); continue; }
        /* relecture 9 : couché, il glisse devant le meuble jusque sous sa place ; il se redresse (le haut penche à droite, du côté vide) ; puis il monte tout droit : jamais devant un livre rangé, ni devant Léon */
        const ph=(d,f)=>douxE(Math.max(0,Math.min(1,(u-d)/(f-d)))), a=(Math.PI/2+ag)*(1-ph(.42,.78)), tient=H[k]/2*Math.abs(Math.cos(a))+W/2*Math.abs(Math.sin(a)), v0=ph(0,.25);
        const x=cx+(x1-cx)*ph(.06,.55)-(k===5?30*Math.sin(2*Math.min(a,Math.PI/2)):0), y=u<.25?cy+(920-tient-cy)*v0:920-tient-160*ph(.74,1); livre(u<1?dev:fond,x,y,H[k],CO[k],{a,l}); }
      /* l'escalier : le trait doré qui monte de haut en haut */
      if(T>=esc){ const v=luMS(T,tMonte3-.3,tRanges3+.6), p=entreE(T,tMonte3-.2,tEsc3+.6); if(v>0){ fond.save(); fond.globalAlpha=v; fond.strokeStyle='#ffd43b'; fond.shadowColor='#ffc400'; fond.shadowBlur=24; fond.lineWidth=12; fond.lineJoin='round'; fond.lineCap='round';
        fond.beginPath(); for(let k=0;k<6;k++){ /* contremarches bien droites, au milieu de l'espace entre deux livres */ const xa=SX(k)-(k?60:45), xb=SX(k)+(k<5?60:45), y=PL-H[k]-14; if(k/6>p) break; if(k===0) fond.moveTo(xa,y); else fond.lineTo(xa,y); fond.lineTo(xb,y); } fond.stroke(); fond.restore(); } }
      if(T<acc+3.5) ceintureMS(fond,1060,470,.7);
      K.nuit(T); return; }
    /* la question : trois étagères de cinq livres */
    const R=T>=r, z=entreE(T,tTrois-.5,tTrois+.2);
    for(let i=0;i<3;i++){ const pale=!R&&T>=tQuel-.4?luMS(T,tQuel-.4)*.55:0; fond.save(); fond.globalAlpha=z;
      if(!R) etagere(fond,i,{pale});
      else if(i===0) etagere(fond,0,{l:luMS(T,tJaune-.3,tBleue-.4)*.9,esc:T>=tMarcheR-.6?T-tMarcheR+.6:0});
      else if(i===1) etagere(fond,1,{lk:[0,luMS(T,tDebut-.6,tRouge-.4)*.95]});
      else etagere(fond,2,{lk:[3,luMS(T,tTrop-.5)*.95]});
      fond.restore(); }
    K.nuit(T); }

  miniMS(tRanges3+.3,'<span style="color:#e8590c">Du plus petit au plus grand</span>',{x:560,w:1320,y:24,fs:84,bas:830,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.y=0; scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<pp) T<tLeon-.3?g.ouvre():g.montre();
      else if(T<esc){ let mv=false; for(const [a,b] of MV) if(T>a-.2&&T<b) mv=true; mv?g.montre():g.reflechit(); }
      else if(T<q) T<tRanges3-.3?g.montre():g.fier();
      else if(T<r) T<tQuel-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tJaune-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
