/* MOYENNE SECTION, SHORT 15 « La tour de cubes » (ms_quantite_un_de_plus), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §6.
   Trois cubes, et un de plus : quatre. Question : la tour violette de Ti Margo (4) et un cube tenu au-dessus ; tours verte (4) à gauche,
   rouge (6) au milieu, JAUNE (5) à droite → la jaune (le cube posé, les deux tours arrivent à la même hauteur). 12 s de silence. */
FILMS['un-de-plus']=function(outils){
  const BASE=1000, S=124, TX=[150,420,660,900], TOURS=[['#7950f2',4],['#40c057',4],['#fa5252',6],['#fcc419',5]];
  const DUR={'00-accroche':15.08,'01-question':11.28,'01b-reponse':11.528,'02-jeu':14.6};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tTour=m0('tour'), tTrois=m0('trois',1), tPose=m0('pose'), tEncore=m0('encore'), tQuatre=m0('quatre',1), tApres=m0('apres'), tQuatre2=m0('quatre',2);
  const mq=m('01-question'), tQuatreQ=mq('quatre'), tPoseQ=mq('pose'), tQuelle=mq('quelle'), tMontre=mq('montrela');
  const mr=m('01b-reponse'), tEncoreR=mr('encore'), tCinq=mr('cinq',1), tCinq2=mr('cinq',2), tJaune=mr('jaune');
  const mj=m('02-jeu'), tEmpile=mj('empile'), tPoseJ=mj('pose'), tCombien=mj('combien'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(116,192,252,.18)'; for(let x=0;x<1080;x+=120) c.fillRect(x,0,52,BASE);
    c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(0,BASE,1080,40,8); c.fill(); c.stroke();
    const g=c.createLinearGradient(0,BASE+40,0,1920); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#f4a261'); c.fillStyle=g; c.fillRect(0,BASE+40,1080,880);
    c.fillStyle='rgba(255,255,255,.35)'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(180+k*150,1500+(k%2)*60,40,0,7); c.fill(); } }
  /* une tour de n cubes posée sur l'étagère ; lum(k) = la lumière du cube k (0 = en bas) */
  const yC=(k,s=S)=>BASE-s/2-k*(s+3);
  function tour(c,x,n,coul,{s=S,lum=()=>0,lueur=0}={}){ if(lueur>0) haloMS(c,cc=>cc.roundRect(x-s/2-10,yC(n-1,s)-s/2-10,s+20,n*(s+3)+14,18),lueur);
    for(let k=0;k<n;k++){ const l=lum(k); if(l>0) lueurMS(c,x,yC(k,s),s*.85,s*.85,l); } for(let k=0;k<n;k++) cubeMA(c,x,yC(k,s),s,coul); }   /* toutes les lueurs d'abord : aucune ne voile un cube */

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tEmpile-.4,tEmpile+.2), u=entreE(T,tPoseJ-.4,tPoseJ+.6), [x5,y5]=volMA([880,yC(4,150)-250],[540,yC(4,150)],u,80); if(u>0) lueurMS(fond,x5,y5,120,120,luMS(T,tCombien-.3,tBye)*.5);
      if(z>0){ fond.save(); fond.globalAlpha=z; tour(fond,540,4,'#fd7e14',{s:150,lum:()=>luMS(T,tCombien-.3,tBye)*.5}); fond.restore(); }
      if(u>0){ cubeMA(fond,x5,y5,150,'#fd7e14'); if(u<1) mainMA(dev,x5+40,y5-81,1,1); }
      K.nuit(T); return; }
    if(T<q){ /* la tour de trois gros cubes, puis le quatrième */
      const s=window.MINI?150:170, z=entreE(T,tTour-.4,tTour+.2); if(z<=0){ K.nuit(T); return; }
      const u=entreE(T,tPose-.2,tEncore+.2), [x4,y4]=volMA([880,yC(3,s)-240],[540,yC(3,s)],u,60); if(T>=tPose-.2) lueurMS(fond,x4,y4,s*.9,s*.9,Math.max(luMS(T,tEncore-.3,tEncore+1)*.9,luMS(T,tQuatre-.3,tQuatre+1.4)*.6,luMS(T,tQuatre2-.3)*.5));
      fond.save(); fond.globalAlpha=z; tour(fond,540,3,'#7950f2',{s,lum:k=>Math.max(luMS(T,tTrois-.3,tPose-.3)*.7,luMS(T,tQuatre-.3,tQuatre+1.4)*.6,luMS(T,tQuatre2-.3)*.5)}); fond.restore();
      if(T>=tPose-.2){ cubeMA(fond,x4,y4,s,'#7950f2'); if(u<1) mainMA(dev,x4+40,y4-s/2-6,1,1); }
      if(T<tTour+2) ceintureMS(fond,540,300,.7);
      K.nuit(T); return; }
    const R=T>=r;
    /* le halo de la tour violette (cinq cubes) se peint AVANT les tours, pour ne pas voiler les cubes (relecture 4) */
    if(R) haloMS(fond,cc=>cc.roundRect(TX[0]-S/2-10,yC(4)-S/2-10,S+20,5*(S+3)+14,18),luMS(T,tJaune-.3));
    /* le cube de plus, tenu au-dessus de la tour violette ; il se pose au « encore un » ; sa lueur passe sous les tours (ne voile pas le cube du dessous) */
    const u=R?entreE(T,tEncoreR-.3,tEncoreR+.4):0, y=yC(4)-100*(1-douxE(u)), l=R?Math.max(luMS(T,tEncoreR-.3,tCinq+1.2),luMS(T,tJaune-.3)*.8):luMS(T,tPoseQ-.3,tQuelle)*.7;
    lueurMS(fond,TX[0],y,S*.85,S*.85,l);
    TOURS.forEach(([co,n],i)=>{ const lu=R&&(i===3)?luMS(T,tJaune-.3):0, pa=!R&&i>0?luMS(T,tQuelle-.3+i*.25)*.7:0;
      if(pa>0) haloMS(fond,cc=>cc.roundRect(TX[i]-S/2-10,yC(n-1)-S/2-10,S+20,n*(S+3)+14,18),pa,{pale:true});
      tour(fond,TX[i],n,co,{lueur:lu,lum:i===0?(k=>luMS(T,tQuatreQ-.3,tQuatreQ+1.2)*.6):()=>0}); });
    cubeMA(fond,TX[0],y,S,'#7950f2'); if(u<1) mainMA(dev,TX[0]+36,y-S/2-6,.9,1);
    if(R&&T>=tCinq2-.3){ fond.save(); fond.strokeStyle='#f59f00'; fond.lineWidth=8; fond.setLineDash([22,14]); fond.globalAlpha=luMS(T,tCinq2-.3); const yP=yC(4)-S/2-8; fond.beginPath(); fond.moveTo(TX[0]-70,yP); fond.lineTo(TX[2]-S/2-16,yP); fond.moveTo(TX[2]+S/2+16,yP); fond.lineTo(TX[3]+70,yP); fond.stroke(); fond.restore(); }
    K.nuit(T); }

  miniMSv(tEncore+.9,'Trois, et <span style="color:#7950f2">un de plus</span> !',{y:220,fs:82,x:90,w:900});
  const f=K.film({ titre:'La tour de cubes', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tPose-.3?g.montre():(T<tQuatre-.3?g.donne():g.fier());
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tJaune-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
