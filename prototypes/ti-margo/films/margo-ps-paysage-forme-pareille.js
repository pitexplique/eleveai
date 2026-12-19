/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 15 : « L'éponge ronde » (micro ps_forme_pareille), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§14). La couleur change, mais c'est la même forme. Mot nouveau : la forme.
   Question : où est la même forme que le carré jaune d'en haut ? → la forme VERTE, à gauche (un carré) ;
   le rond jaune, à droite, a la même couleur mais pas la même forme. 12 s de silence. « Triangle » n'est jamais dit.
   ============================================================ */
FILMS['forme-pareille']=function(outils){
  const DUR={'00-accroche':6.803,'01-deux-couleurs':11.241,'02-meme-forme':7.803,'03-question':8.611,'03b-reponse':15.002,'04-jeu':11.329};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,deu,mem,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tEp=m0('eponge');
  const m1=m('01-deux-couleurs'), tBleu=m1('bleu',1), tTap1=m1('Tap',1), tRond1=m1('rond',1), tRouge=m1('rouge',1), tTap2=m1('Tap',2), tRond2=m1('rond',2);
  const m2=m('02-meme-forme'), tReg=m2('regarde'), tForme=m2('forme'), tUn=m2('Un'), tR1=m2('rond',1), tR2=m2('rond',2);
  const mq=m('03-question'), tHaut=mq('haut'), tMeme=mq('meme');
  const mr=m('03b-reponse'), tVerte=mr('verte'), tPose=mr('pose'), tMemeR=mr('meme'), tC1=mr('carre',1), tC2=mr('carre',2), tJaune=mr('jaune'), tRondR=mr('rond');
  const mj=m('04-jeu'), tMaison=mj('maison'), tMemeJ=mj('meme'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#e6fcf5'); g.addColorStop(1,'#c3fae8'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    /* des taches de peinture sur le mur de l'atelier */
    for(const [x,y,r,co] of [[120,90,26,'#ffa8a8'],[1640,120,34,'#a5d8ff'],[1820,300,22,'#ffec99'],[1500,60,18,'#b2f2bb'],[400,60,20,'#d0bfff']]){ c.fillStyle=co; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    /* un pot de pinceaux sur l'étagère, à droite */
    c.fillStyle='#a0703f'; c.fillRect(1520,500,360,20);
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.roundRect(1580,410,90,90,10); c.fill(); c.stroke();
    for(const [dx,co] of [[-20,'#e03131'],[0,'#fab005'],[22,'#2f9e44']]){ c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(1625+dx,410); c.lineTo(1625+dx*1.6,330); c.stroke(); c.fillStyle=co; c.beginPath(); c.ellipse(1625+dx*1.6,322,9,16,0,0,7); c.fill(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#c99a06'; c.beginPath(); c.roundRect(1730,430,100,70,10); c.fill(); c.stroke();
    /* le sol de l'atelier */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#ced4da'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(73,80,87,.25)'; c.lineWidth=4; for(let x=0;x<1920;x+=120){ c.beginPath(); c.moveTo(x,780); c.lineTo(x+(x-960)*.3,1080); c.stroke(); }
    c.fillStyle='#868e96'; c.fillRect(0,772,1920,12); }

  /* le grand panneau et sa feuille blanche (debout, face à nous) */
  function panneau(c,[x0,y0,x1,y1]){ c.fillStyle='#c98a4b'; c.strokeStyle='#7c4f30'; c.lineWidth=7; c.beginPath(); c.roundRect(x0-26,y0-26,x1-x0+52,y1-y0+52,16); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.fill(); c.stroke();
    c.fillStyle='#e03131'; for(const x of [x0+20,x1-20]){ c.beginPath(); c.arc(x,y0+18,9,0,7); c.fill(); } }
  const P1=[640,150,1260,610], P2=[600,110,1290,900];
  /* la table et les deux assiettes de peinture */
  function table(c){ ombrePS(c,960,945,500,26,.3); c.fillStyle='#ffa94d'; c.strokeStyle='#c2570c'; c.lineWidth=6; c.lineJoin='round';
    for(const x of [560,1360]){ c.beginPath(); c.roundRect(x-18,720,36,220,8); c.fill(); c.stroke(); }
    c.fillStyle='#ffe8cc'; c.beginPath(); c.roundRect(500,690,920,40,10); c.fill(); c.stroke(); }
  const AB=[900,668], AR=[1200,668];
  function assiettePeinture(c,[x,y],co,l=0){ lueurPS(c,x,y,140,60,l); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,120,30,0,0,7); c.fill(); c.stroke();
    c.fillStyle=co; c.beginPath(); c.ellipse(x,y-2,86,18,0,0,7); c.fill(); }
  /* l'éponge ronde, vue de face : (x, y) le milieu ; tache = la couleur qu'elle a prise */
  function eponge(c,x,y,tache,l=0){ lueurPS(c,x,y,130,130,l); c.save(); c.translate(x,y); c.fillStyle='#ffe066'; c.strokeStyle='#c99a06'; c.lineWidth=6; c.beginPath(); c.arc(0,0,88,0,7); c.fill(); c.stroke();
    if(tache){ c.save(); c.globalAlpha=tache[1]; c.fillStyle=tache[0]; c.beginPath(); c.arc(0,0,82,0,7); c.fill(); c.restore(); }
    c.fillStyle='rgba(201,154,6,.45)'; for(const [dx,dy,r] of [[-30,-24,12],[26,-34,9],[34,22,13],[-22,30,10],[0,0,8],[-50,6,7],[52,-4,7]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); } c.restore(); }
  /* les formes peintes (rond ou carré) ; tr = le chemin pour le halo */
  const rondT=(x,y,R)=>c=>c.arc(x,y,R,0,7), carreT=(x,y,S)=>c=>c.roundRect(x-S/2,y-S/2,S,S,6);
  function forme(c,f,co,a=1){ if(a<=0) return; c.save(); c.globalAlpha=a; c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=4; c.beginPath(); f(c); c.fill(); c.stroke(); c.restore(); }
  const RB=[820,390], RR=[1080,390], R0=96;
  const SH=[945,300], SV=[780,690], RJ=[1110,690], CS=210, RJr=108;
  const lerp=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]; };
  /* le chemin de l'éponge : repos → assiette → feuille → assiette → feuille → repos */
  const E0=[560,560];
  function cheminEponge(T){ const ar=(t,a,b,d=.7)=>[t-d,t,a,b];
    const etapes=[ar(tBleu,E0,[AB[0],AB[1]-40]),ar(tTap1,[AB[0],AB[1]-40],RB),ar(tRouge,RB,[AR[0],AR[1]-40]),ar(tTap2,[AR[0],AR[1]-40],RR),ar(tRond2+.9,RR,E0,.9)];
    let p=E0; for(const [t0,t1,a,b] of etapes){ if(T<t0) return p; if(T<t1) return lerp(a,b,(T-t0)/(t1-t0)); p=b; } return p; }

  /* le jeu : une assiette ronde et un couvercle rond, debout face à nous */
  function assietteJeu(c,x,y,l){ lueurPS(c,x,y,190,190,l); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=10; c.beginPath(); c.arc(x,y,150,0,7); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=6; c.beginPath(); c.arc(x,y,105,0,7); c.stroke(); }
  function couvercleJeu(c,x,y,l){ lueurPS(c,x,y,190,190,l); c.fillStyle='#ff6b6b'; c.strokeStyle='#c92a2a'; c.lineWidth=10; c.beginPath(); c.arc(x,y,150,0,7); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(x-40,y-14,80,28,14); c.fill(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ table(fond); const u=entreE(T,tMemeJ-.4,tMemeJ+.6)*(1-entreE(T,tMemeJ+2,tMemeJ+2.8)), l=luPS(T,tMemeJ+.1,tMemeJ+2);
      const z=entreE(T,tMaison-.6,tMaison); fond.save(); fond.globalAlpha=z; assietteJeu(fond,880,536,l); couvercleJeu(fond,...lerp([1260,536],[880,536],u),l); fond.restore(); }
    else if(T>=q){ const enR=T>=r; panneau(fond,P2);
      const uV=enR?entreE(T,tPose-.4,tPose+.5)*(1-entreE(T,tC2+.7,tC2+1.4)):0, uJ=enR?entreE(T,tJaune-.2,tJaune+.7)*(1-entreE(T,tRondR+.6,tRondR+1.3)):0;
      haloPS(fond,carreT(...SV,CS+30),enR?luPS(T,tVerte-.1,tPose-.4):0,{ep:40}); haloPS(fond,rondT(...RJ,RJr+18),enR?luPS(T,tRondR-.4):0,{pale:true});
      haloPS(fond,carreT(...SH,CS+30),Math.max(luPS(T,tHaut-.1,tMeme+1.6),enR?Math.max(luPS(T,tMemeR-.1,tC1-.3),luPS(T,tC1-.1,tC2+1)):0)*.9);
      forme(fond,carreT(...SH,CS),'#fcc419'); forme(fond,carreT(...SV,CS),'#2f9e44',.18); forme(fond,rondT(...RJ,RJr),'#fcc419',.18);
      forme(fond,rondT(...lerp(RJ,SH,uJ),RJr),'#ffd43b'); forme(fond,carreT(...lerp(SV,SH,uV),CS),'#40c057'); }
    else { panneau(fond,P1); table(fond);
      assiettePeinture(fond,AB,'#1c7ed6',T>=deu&&T<mem?luPS(T,tBleu-.1,tBleu+1):0); assiettePeinture(fond,AR,'#e03131',T>=deu&&T<mem?luPS(T,tRouge-.1,tRouge+1):0);
      const a1=T>=deu?entreE(T,tTap1-.05,tTap1+.15):0, a2=T>=deu?entreE(T,tTap2-.05,tTap2+.15):0;
      const u=T>=mem?entreE(T,tReg-.3,tReg+.7)*(1-entreE(T,tUn-.5,tUn+.3)):0;
      const lB=T>=mem?Math.max(luPS(T,tForme-.2,tUn-.3),luPS(T,tR1-.1,tR2-.2)):luPS(T,tRond1-.1,tRond1+1.3);
      const lR=T>=mem?Math.max(luPS(T,tForme-.2,tUn-.3),luPS(T,tR2-.1)):luPS(T,tRond2-.1,tRond2+1.3);
      haloPS(fond,rondT(...RB,R0+14),lB*.9); forme(fond,rondT(...RB,R0),'#1c7ed6',a1);
      const pR=lerp(RR,RB,u); haloPS(fond,rondT(...pR,R0+14),u>.95?0:lR*.9); forme(fond,rondT(...pR,R0),'#e03131',a2*(u>0?.85:1));
      if(T<mem){ const p=T>=deu?cheminEponge(T):E0, tache=T<tBleu-.1||T<deu?null:(T<tRouge-.1?['#1c7ed6',.75]:['#e03131',.75]);
        eponge(fond,...p,tache,T<deu?luPS(T,tEp-.1,tEp+1.4):0); } }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1700,620,.9);
    K.nuit(T); }

  miniPS(tR2+.3,'La couleur change :<br>c\'est la <span style="color:#d9480f">même forme</span> !',{y:22,fs:72,x:560,w:1300});
  const f=K.film({ titre:'L\'éponge ronde', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<deu) T>=tEp-.3?g.montre():g.ouvre();
      else if(T<mem) [tBleu,tTap1,tRouge,tTap2].some(t=>T>=t-.7&&T<t+.2)?g.donne():g.regarde();
      else if(T<q) T>=tForme-.3?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?(T<tMeme?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tPose-.3&&T<tC2+1?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
