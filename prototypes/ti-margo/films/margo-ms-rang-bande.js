/* MOYENNE SECTION, SHORT 20 « Les casiers de la piscine » (ms_rang_bande), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §3.
   Six casiers (deux rangées de trois), une plaque à chiffre sur chacun, dans l'ordre. Question : la plaque du troisième est tombée ;
   par terre, verte (5) à gauche, orange (1) au milieu, VIOLETTE (3) à droite → la violette. 12 s de silence.
   Les plaques tombées ont des couleurs que les casiers n'ont pas, pour pouvoir les nommer. */
FILMS['rang-bande']=function(outils){
  const LX=[200,540,880], LY=[260,530], LW=300, LH=250, PX=[200,540,880], PY=900;
  const SOL=[['#2f9e44',5],['#f76707',1],['#7950f2',3]];
  const DUR={'00-accroche':18.094,'01-question':12.556,'01b-reponse':11.722,'02-jeu':15.205};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tPiscine=a0('piscine'), tCasiers=a0('casiers'), c0=['un','deux','trois','quatre','cinq','six'].map(w=>a0(w)), tOrdre=a0('lordre');
  const mq=m('01-question'), tTombee=mq('tombee'), tComptine=mq('comptine'), tQuel=mq('quel'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tUnR=mr('un'), tDeuxR=mr('deux',1), tTroisR=mr('trois'), tViolette=mr('violette'), tRemets=mr('remets');
  const mj=m('02-jeu'), tTele=mj('telecommande'), cj=[mj('un',2),mj('deux'),mj('trois')], tOrdreJ=mj('lordre'), tBye=mj('bientot');

  function decor(c){ /* le vestiaire : du carrelage bleu clair au mur, un banc, le sol mouillé */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1080,1000); c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=3; for(let x=0;x<1080;x+=60){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,1000); c.stroke(); } for(let y=0;y<1000;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); }
    c.fillStyle='#a5d8ff'; c.fillRect(0,150,1080,40); c.fillStyle='#4dabf7'; for(let x=20;x<1080;x+=120){ c.beginPath(); c.moveTo(x,170); c.quadraticCurveTo(x+30,150,x+60,170); c.quadraticCurveTo(x+90,190,x+120,170); c.fill(); }
    c.fillStyle='#ced4da'; c.fillRect(0,1000,1080,920); c.strokeStyle='rgba(134,142,150,.4)'; c.lineWidth=3; for(let x=0;x<1080;x+=90){ c.beginPath(); c.moveTo(x,1000); c.lineTo(x,1920); c.stroke(); } for(let y=1000;y<1920;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }
  /* un casier, et sa plaque (n = 0 : plus de plaque, les deux vis seulement) */
  function casier(c,i,{n=i+1,l=0,vide=false,lv=0}={}){ const x=LX[i%3], y=LY[i<3?0:1];
    c.save(); c.fillStyle='#3bc9db'; c.strokeStyle='#0b7285'; c.lineWidth=7; c.beginPath(); c.roundRect(x-LW/2,y,LW,LH,14); c.fill(); c.stroke();
    c.strokeStyle='rgba(11,114,133,.5)'; c.lineWidth=5; for(const d of [0,1,2]){ c.beginPath(); c.moveTo(x-50+d*50,y+LH-60); c.lineTo(x-50+d*50,y+LH-24); c.stroke(); }
    c.fillStyle='#0b7285'; c.beginPath(); c.roundRect(x+LW/2-50,y+LH/2-30,16,60,6); c.fill(); c.restore();
    const py=y+92; if(vide){ if(lv>0) lueurMS(c,x,py,110,100,lv); c.fillStyle='#0b7285'; for(const d of [-50,50]){ c.beginPath(); c.arc(x+d,py,8,0,7); c.fill(); } c.save(); c.setLineDash([14,10]); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.arc(x,py,66,0,7); c.stroke(); c.restore(); return; }
    plaque(c,x,py,'#fff',n,'#1864ab',l); }
  function plaque(c,x,y,coul,n,ch,l=0,pale=0){ if(pale>0) lueurMS(c,x,y,110,110,pale); if(l>0){ lueurMS(c,x,y,120,120,l); haloMS(c,cc=>cc.arc(x,y,72,0,7),l*.9,{ep:18}); }
    c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=7; c.beginPath(); c.arc(x,y,70,0,7); c.fill(); c.stroke(); c.restore(); chiffreCH(c,n,x,y,92,ch,{ep:.18,ombre:false}); }
  const nb=(T,L)=>L.filter(t=>T>=t-.15).length;
  /* relecture 4 : télécommande plus large, touches espacées de 44 px, lueurs qui ne se mélangent plus */
  function telecommande(c,z,T){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.roundRect(250,240,580,780,80); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(540,325,36,0,7); c.fill();
    for(let k=0;k<9;k++){ const x=372+(k%3)*168, y=475+Math.floor(k/3)*175, l=k<3?Math.max(luMS(T,cj[k]-.3,cj[k]+1.2)*1,luMS(T,tOrdreJ-.3,tBye)*.5):0;
      if(l>0){ lueurMS(c,x,y,82,82,l); haloMS(c,cc=>cc.roundRect(x-66,y-66,132,132,30),l*.9,{ep:14}); } c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(x-62,y-62,124,124,28); c.fill(); c.stroke(); chiffreCH(c,k+1,x,y,84,'#212529',{ep:.18,ombre:false}); }
    c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tTele-.4,tTele+.2), zc=entreE(T,tTele-1,tTele-.4);   /* les casiers remplis restent jusqu'à la télécommande (plus de scène vide) */
      if(zc<1){ fond.save(); fond.globalAlpha=1-zc; for(let i=0;i<6;i++) casier(fond,i); fond.restore(); }
      telecommande(fond,z,T); K.nuit(T); return; }
    if(T<q){ for(let i=0;i<6;i++){ const n=nb(T,c0); let l=i<n?(i===n-1&&T<c0[i]+1.2?1:.3):0; if(T>=tOrdre-.3) l=Math.max(l,luMS(T,tOrdre-.3)*.8); casier(fond,i,{l}); }
      if(T<tCasiers+2) ceintureMS(fond,540,880,.7);
      K.nuit(T); return; }
    const R=T>=r, vol=R?douxE(entreE(T,tRemets-.5,tRemets+.5)):0;
    for(let i=0;i<6;i++){ if(i===2&&vol<1){ casier(fond,2,{vide:true,lv:!R?luMS(T,tTombee-.3,tQuel)*.9:luMS(T,tTroisR-.3,tViolette)*1}); continue; }
      let l=0; if(R){ if(i===0) l=luMS(T,tUnR-.3,tDeuxR-.2)*.9; if(i===1) l=luMS(T,tDeuxR-.3,tTroisR-.2)*.9; if(i===2) l=luMS(T,tRemets+.4)*.9; }
      if(i===2) casier(fond,2,{n:3,l:0}); else casier(fond,i,{l}); }
    SOL.forEach(([co,n],i)=>{ let x=PX[i], y=PY, l=0, pale=!R?luMS(T,tQuel-.4)*.6:0; if(R&&i===2){ l=luMS(T,tViolette-.3)*1; x=PX[2]+(LX[2]-PX[2])*vol; y=PY+(LY[0]+92-PY)*vol; }
      plaque(fond,x,y,co,n,'#fff',l,pale); });
    K.nuit(T); }

  miniMSv(tOrdre+.6,'<span style="color:#e8590c">1 2 3</span>… dans l\'ordre',{y:815,fs:72,x:90,w:900});
  const f=K.film({ titre:'Les casiers de la piscine', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tCasiers-.3?g.ouvre():(T<tOrdre-.3?g.montre():g.fier());
      else if(T<r) T<tTombee?g.reflechit():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tViolette-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
