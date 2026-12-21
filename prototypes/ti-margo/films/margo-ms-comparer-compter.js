/* MOYENNE SECTION, SHORT 12 « Les cagettes du marché » (ms_comparer_compter), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §3.
   C'est presque pareil : pour savoir, je compte. Cagettes : CITRONS (4) à gauche, oranges (6) au milieu, pommes (5) à droite.
   Question : où y en a-t-il le moins ? → les citrons. Chaque fruit s'allume avant que le nombre soit dit. 12 s de silence. */
FILMS['comparer-compter']=function(outils){
  const ETAL=900, QX=[178,540,902], QF=[['citron',4],['orange',6],['pomme',5]];
  const DUR={'00-accroche':13.081,'01-question':9.394,'01b-reponse':13.905,'02-jeu':13.479};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tMarche=m0('marche'), tFr=[m0('citrons'),m0('oranges'),m0('pommes')], tPareil=m0('pareil'), tCompte=m0('compte');
  const mq=m('01-question'), tCagette=mq('cagette'), tMoinsQ=mq('moins'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tNb=[mr('quatre',1),mr('six'),mr('cinq')], tMots=[mr('citrons',1),mr('oranges'),mr('pommes')], tQ2=mr('quatre',2), tMoinsR=mr('moins');
  const mj=m('02-jeu'), tPommes=mj('pommes'), tBananes=mj('bananes'), tMoinsJ=mj('moins'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,760); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,780);
    c.fillStyle='#e9ecef'; c.fillRect(0,780,1080,1140); c.strokeStyle='rgba(73,80,87,.18)'; c.lineWidth=4; for(let y=820;y<1920;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    /* le store rayé de l'étal, ses poteaux, la table */
    for(let k=0;k<9;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.fillRect(k*120,240,120,110); c.beginPath(); c.arc(k*120+60,350,60,0,Math.PI); c.fill(); }
    c.fillStyle='#8a5a2b'; for(const x of [0,1062]) c.fillRect(x,350,18,560);   /* relecture 4 : les poteaux au bord, les cagettes ne les touchent plus */
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(0,ETAL,1080,44,8); c.fill(); c.stroke();
    c.fillStyle='#a9744f'; c.beginPath(); c.rect(30,ETAL+44,1020,300); c.fill(); c.stroke(); }

  /* les fruits : (x, y) = le centre, r = le rayon */
  function fruit(c,x,y,r,type,l=0){ if(l>0) lueurMS(c,x,y,r*1.7,r*1.7,l); c.save(); c.translate(x,y); c.lineWidth=4; c.lineJoin='round';
    if(type==='citron'){ c.fillStyle='#fcc419'; c.strokeStyle='#d9480f'; c.beginPath(); c.moveTo(-r*1.12,0); c.quadraticCurveTo(-r*.9,-r*.95,0,-r*.86); c.quadraticCurveTo(r*.9,-r*.95,r*1.12,0); c.quadraticCurveTo(r*.9,r*.95,0,r*.86); c.quadraticCurveTo(-r*.9,r*.95,-r*1.12,0); c.fill(); c.stroke(); }
    else if(type==='orange'){ c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(194,65,12,.35)'; for(const [a,b] of [[-.3,-.2],[.2,.1],[-.1,.4],[.35,-.35]]){ c.beginPath(); c.arc(a*r,b*r,2.5,0,7); c.fill(); }
      c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(r*.2,-r*.95,r*.3,r*.13,-.4,0,7); c.fill(); }
    else if(type==='pomme'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.moveTo(0,-r*.7); c.bezierCurveTo(r*1.25,-r*1.25,r*1.2,r*.95,0,r*.95); c.bezierCurveTo(-r*1.2,r*.95,-r*1.25,-r*1.25,0,-r*.7); c.fill(); c.stroke();
      c.strokeStyle='#6b4226'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-r*.7); c.lineTo(r*.12,-r*1.05); c.stroke(); c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(r*.36,-r*.98,r*.26,r*.12,-.3,0,7); c.fill(); }
    else { c.rotate(-.25); c.fillStyle='#ffd43b'; c.strokeStyle='#b08000'; c.beginPath(); c.moveTo(-r*1.5,-r*.4); c.quadraticCurveTo(0,r*1.1,r*1.5,-r*.4); c.quadraticCurveTo(0,r*.35,-r*1.5,-r*.4); c.fill(); c.stroke(); c.fillStyle='#6b4226'; c.beginPath(); c.arc(-r*1.5,-r*.4,5,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-r*.35,-r*.3,r*.2,r*.12,-.6,0,7); c.fill(); c.restore(); }
  /* le tas de n fruits sur une cagette : rangées 3, 2, 1 (4 = 3 + 1) */
  const TAS={4:[[-1,0],[0,0],[1,0],[-.5,-1]],5:[[-1,0],[0,0],[1,0],[-.5,-1],[.5,-1]],6:[[-1,0],[0,0],[1,0],[-.5,-1],[.5,-1],[0,-2]]};
  function cagette(c,x,type,n,{lueur=0,pale=0,L=()=>0,z=1}={}){ if(z<=0) return; const w=290, h=130, y0=ETAL-h, r=42, dy={citron:61,orange:73,pomme:78}[type];   /* relecture 6 : le fruit du haut est posé dans le creux, ceux du bas sont espacés */   /* relecture 4 : cagettes moins larges, à 30 px des bords et 70 px l'une de l'autre */
    c.save(); c.globalAlpha=Math.min(1,z); const ch=cc=>cc.roundRect(x-w/2-4,y0-290,w+8,h+300,26); haloMS(c,ch,lueur); haloMS(c,ch,pale,{pale:true});
    TAS[n].forEach(([i,j],k)=>fruit(c,x+i*100,y0-r+6+j*dy,r*(type==='citron'?.9:1),type,L(k)));
    c.fillStyle='#e9c07a'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; for(let k=0;k<3;k++){ c.beginPath(); c.roundRect(x-w/2,y0+k*44,w,34,6); c.fill(); c.stroke(); }
    c.fillStyle='#c99256'; for(const d of [-1,1]){ c.beginPath(); c.roundRect(x+d*(w/2-12)-12,y0-6,24,h+6,5); c.fill(); c.stroke(); } c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* la corbeille de la maison : des pommes et des bananes */
      for(let k=0;k<3;k++){ const z=entreE(T,tPommes-.4+k*.2,tPommes+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; fruit(fond,180+k*150,ETAL-58,56,'pomme',0); fond.restore(); } }
      for(let k=0;k<2;k++){ const z=entreE(T,tBananes-.4+k*.2,tBananes+k*.2); if(z>0){ fond.save(); fond.globalAlpha=z; fruit(fond,700+k*220,ETAL-50,62,'banane',luMS(T,tMoinsJ-.3,tBye)); fond.restore(); } }
      lueurMS(fond,370,ETAL-50,230,90,luMS(T,tPommes-.3,tBananes)*.5);
      K.nuit(T); return; }
    const R=T>=r;
    QF.forEach(([ty,n],i)=>{ let lu=0, pa=0, L=()=>0, z=1;
      if(T<q){ z=entreE(T,tFr[i]-.5,tFr[i]+.1); pa=Math.max(luMS(T,tFr[i]-.3,tFr[i]+.9)*.6,luMS(T,tPareil-.4,tCompte+.6)*.8); }
      else if(!R) pa=luMS(T,tCagette-.3+i*.3,tCagette+.8+i*.3)*.7+luMS(T,tMoinsQ-.3)*.5;
      else { const d=i===0?.85:(tNb[i]-tMots[i-1]-.5)/n, t0=i===0?r+.6:tMots[i-1]+.2;
        L=k=>Math.max(lueurMA(T,t0+k*d,tNb[i]+1.2),i===0?luMS(T,tQ2-.3)*.8:0); if(i===0) lu=luMS(T,tQ2-.3); }
      cagette(fond,QX[i],ty,n,{lueur:lu,pale:pa,L,z}); });
    if(T<Math.min(tMarche+2,tFr[1]-.6)) ceintureMS(fond,540,500,.8);   /* relecture 4 : dans la zone sûre, sur le ciel libre */
    K.nuit(T); }

  miniMSv(tCagette-.35,   /* relecture 6 : la question, aucune cagette allumée */ 'Où y en a-t-il<br>le <span style="color:#e8590c">moins</span> ?',{y:220,fs:82,x:90,w:900});
  const f=K.film({ titre:'Les cagettes du marché', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(T>=jeu?540:420,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tFr[0]-.3?g.ouvre():(T<tPareil-.3?g.montre():g.reflechit());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tQ2-.3?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
