/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 15 : « La part de pizza » (micro ps_forme_pareille), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§14). La forme tourne, mais c'est la même forme. « Triangle » n'est jamais dit.
   La table du soir vue d'en haut. Question : où est la même forme que la part de pizza ? → la part de tarte, assiette JAUNE, à droite ;
   la crêpe ronde, assiette bleue, à gauche. 12 s de silence.
   ============================================================ */
FILMS['forme-pareille']=function(outils){
  const DUR={'00-accroche':13.706,'01-question':8.784,'01b-reponse':13.024,'02-jeu':13.849};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tPart=m0('part'), tT1=m0('tourne',1), tT2=m0('tourne',2), tForme=m0('forme');
  const mq=m('01-question'), tPizza=mq('pizza'), tMeme=mq('meme');
  const mr=m('01b-reponse'), tJaune=mr('jaune'), tTourne=mr('tourne'), tMemeR=mr('meme'), tBleue=mr('bleue'), tCrepe=mr('crepe'), tRonde=mr('ronde');
  const mj=m('02-jeu'), tLivre=mj('livre'), tTL=mj('Tourne-le'), tMemeJ=mj('meme'), tBye=mj('bientot');

  function decor(c){ /* le mur du soir et la fenêtre étoilée, en haut */
    c.fillStyle='#ffe3c2'; c.fillRect(0,0,1080,230);
    c.fillStyle='#243b6b'; c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.roundRect(330,20,420,190,14); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(660,90,34,0,7); c.fill(); c.fillStyle='#243b6b'; c.beginPath(); c.arc(676,80,30,0,7); c.fill();
    c.fillStyle='#fff'; for(const [x,y] of [[390,70],[470,140],[540,60],[600,160],[420,180]]){ c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(540,20); c.lineTo(540,210); c.stroke();
    /* la nappe à carreaux, vue d'en haut */
    c.fillStyle='#fff5f5'; c.fillRect(0,230,1080,830);
    c.fillStyle='rgba(224,49,49,.18)'; for(let x=0;x<1080;x+=90) c.fillRect(x,230,45,830); for(let y=230;y<1060;y+=90) c.fillRect(0,y,1080,45);
    c.fillStyle='#c92a2a'; c.fillRect(0,1050,1080,16);
    /* le sol, sous la table */
    const g=c.createLinearGradient(0,1066,0,1920); g.addColorStop(0,'#b97a3e'); g.addColorStop(1,'#8a5a2b'); c.fillStyle=g; c.fillRect(0,1066,1080,854);
    c.strokeStyle='rgba(60,35,15,.3)'; c.lineWidth=4; for(let y=1130;y<1920;y+=80){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }

  /* une assiette vue d'en haut */
  function assiette(c,x,y,R,bord){ ombrePS(c,x+8,y+14,R*1.02,R*1.02,.18); c.fillStyle='#fff'; c.strokeStyle=bord; c.lineWidth=R*.07; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.08)'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R*.72,0,7); c.stroke(); }
  /* LA PART : même forme pour la pizza et la tarte. Repère : le centre ; a = l'angle (0 = pointe en bas). Base 270, hauteur 310. */
  const HB=135, HH=310, pts=[[-HB,-HH/3],[HB,-HH/3],[0,2*HH/3]];
  const partTrace=(x,y,a,k=1)=>c=>{ c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k); pts.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py)); c.closePath(); c.restore(); };
  function part(c,x,y,a,genre,{l=0,z=1}={}){ if(z<=0) return; lueurPS(c,x,y,230,230,l); c.save(); c.globalAlpha=Math.min(1,z); c.lineJoin='round';
    c.beginPath(); partTrace(x,y,a)(c); c.fillStyle=genre==='pizza'?'#ffd8a8':'#f4c06a'; c.fill(); c.strokeStyle=genre==='pizza'?'#c2570c':'#a5631b'; c.lineWidth=7; c.stroke();
    c.save(); c.beginPath(); partTrace(x,y,a)(c); c.clip(); c.translate(x,y); c.rotate(a);
    if(genre==='pizza'){ c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-HB+34,-HH/3+44); c.lineTo(HB-34,-HH/3+44); c.lineTo(0,2*HH/3-40); c.closePath(); c.fill();
      c.fillStyle='#ffe066'; for(const [dx,dy,rx] of [[-40,0,30],[30,30,26],[0,90,22],[50,-30,18]]){ c.beginPath(); c.ellipse(dx,dy,rx,rx*.7,.4,0,7); c.fill(); }
      c.fillStyle='#c92a2a'; for(const [dx,dy] of [[-50,-40],[40,-10],[-5,50],[10,140]]){ c.beginPath(); c.arc(dx,dy,20,0,7); c.fill(); }
      c.fillStyle='#d9a066'; c.fillRect(-HB,-HH/3,2*HB,40); }
    else { c.strokeStyle='rgba(165,99,27,.6)'; c.lineWidth=6; for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(k*32,-HH/3+40); c.quadraticCurveTo(k*32+24,40,k*20,2*HH/3); c.stroke(); }
      c.fillStyle='#d08a32'; c.fillRect(-HB,-HH/3,2*HB,36); }
    c.restore(); c.restore(); }
  /* la crêpe ronde */
  const RC=150;
  function crepe(c,x,y,{l=0}={}){ lueurPS(c,x,y,200,200,l); c.fillStyle='#ffe8a3'; c.strokeStyle='#c99a06'; c.lineWidth=7; c.beginPath(); c.arc(x,y,RC,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(201,154,6,.35)'; for(const [dx,dy,r] of [[-50,-30,22],[40,-50,16],[30,40,26],[-40,60,14],[70,10,12]]){ c.beginPath(); c.arc(x+dx,y+dy,r,0,7); c.fill(); } }

  /* un livre carré, vu de face, qui tourne */
  function livreCarre(c,x,y,a,{l=0,z=1}={}){ if(z<=0) return; const S=330; lueurPS(c,x,y,260,260,l); c.save(); c.globalAlpha=Math.min(1,z); c.translate(x,y); c.rotate(a); c.lineJoin='round';
    c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.roundRect(-S/2+12,-S/2+12,S,S,14); c.fill(); c.stroke();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-S/2,-S/2,S,S,14); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(-S/2+4,-S/2+4,30,S-8);
    c.fillStyle='#ffd43b'; c.beginPath(); for(let k=0;k<10;k++){ const b=k*Math.PI/5-Math.PI/2, rr=k%2?40:90; c.lineTo(20+rr*Math.cos(b),rr*Math.sin(b)); } c.closePath(); c.fill(); c.stroke(); c.restore(); }

  const PZ=[540,430], AB=[270,830], AJ=[810,830];
  const lerp=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]; };
  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tLivre-.6,tLivre), a=Math.PI/2*douxE(entreE(T,tTL-.2,tTL+1.6));
      livreCarre(fond,540,620,a,{l:luPS(T,tMemeJ-.1),z}); }
    else if(T>=q){ const enR=T>=r;
      const rot=enR?douxE(entreE(T,tTourne-.1,tTourne+1)):0, uT=enR?entreE(T,tTourne+.9,tTourne+1.7)*(1-entreE(T,tBleue-1.2,tBleue-.4)):0, uC=enR?entreE(T,tCrepe-.3,tCrepe+.6):0;
      haloPS(fond,c=>c.arc(...AJ,212,0,7),enR?luPS(T,tJaune-.1,tBleue-1):0,{ep:40}); haloPS(fond,c=>c.arc(...AB,212,0,7),enR?luPS(T,tBleue-.1):0,{pale:true});
      assiette(fond,...PZ,215,'#adb5bd'); assiette(fond,...AB,195,'#4dabf7'); assiette(fond,...AJ,195,'#ffd43b');
      part(fond,...PZ,0,'pizza',{l:Math.max(luPS(T,tPizza-.2,tMeme+1),enR?luPS(T,tMemeR-.2,tBleue-1.2):0)});
      crepe(fond,...lerp(AB,PZ,uC),{l:0});
      part(fond,...lerp(AJ,PZ,uT),-Math.PI/2*(1-rot),'tarte',{l:enR?luPS(T,tMemeR-.2,tBleue-1.2):0,z:uT>.02?.92:1}); }
    else { const a=Math.PI/2*douxE(entreE(T,tT1-.2,tT1+1.3))+Math.PI/2*douxE(entreE(T,tT2-.2,tT2+1.3));
      assiette(fond,540,600,300,'#adb5bd'); part(fond,540,600,a,'pizza',{l:Math.max(luPS(T,tPart-.1,tPart+1.3),luPS(T,tForme-.2)),z:entreE(T,tPart-.6,tPart)});
      if(T<acc+3.5) ceinturePS(fond,880,1000,.7); }
    K.nuit(T); }

  miniPSv(tT1+1.5,'Je la tourne :<br>c\'est la <span style="color:#d9480f">même forme</span> !',{y:214,fs:58,x:90,w:900});
  const f=K.film({ titre:'La part de pizza', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) (T>=tT1-.3&&T<tT1+1.3)||(T>=tT2-.3&&T<tT2+1.3)?g.donne():(T>=tForme-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('01-question')?(T<tMeme?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tMemeR-.3&&T<tBleue-.6?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
