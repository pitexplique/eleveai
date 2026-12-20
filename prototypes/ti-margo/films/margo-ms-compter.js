/* MOYENNE SECTION, SHORT 01 « Les chaussures de l'entrée » (ms_quantite_compter), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §2
   (le paysage 01 est le pilote « Les canards du bain »). Je touche chaque chaussure une fois et je la range : le dernier nombre dit, c'est combien.
   En haut le meuble à chaussures (3 + 3 places), au milieu le tapis et six chaussures en vrac ; à la question, trois cartes à points dessous :
   bleue (5) à gauche, ROUGE (6) au milieu, verte (4) à droite → la rouge. Ti Margo un peu plus petit (taille 0,8) pour laisser la place aux cartes. */
FILMS['compter']=function(outils){
  const DUR={'00-accroche':11.747,'01-question':10.859,'01b-reponse':26.209,'02-jeu':14.015};
  const COUL={r:'#fa5252',b:'#4dabf7',g:'#69db7c'}, S=1.35, SR=1.2;
  const V=[[235,690,-.35,'r'],[540,670,.25,'b'],[835,695,-.2,'g'],[330,835,.3,'b'],[640,825,-.25,'g'],[905,835,.15,'r']];
  const BOARD=[400,575], RS=[[260,0],[540,0],[820,0],[260,1],[540,1],[820,1]].map(([x,b])=>[x,BOARD[b]-44*SR]);
  const CX=[190,540,890], CY=1030, CS=170, CARTES=[[5,'bleu'],[6,'rouge'],[4,'vert']];

  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tOh=m0('oh'), tPartout=m0('partout'), tRanger=m0('ranger'), tCompte=m0('compte');
  const mq=m('01-question'), tCombien=mq('combien'), tTouche=mq('touche'), tMontre=mq('montre'), tCarte=mq('carte');
  const mr=m('01b-reponse'), NB=['une','deux','trois','quatre','cinq','six'];
  const dits=NB.map((w,k)=>k?mr(w):mr('une',1)), touche=dits.map((t,k)=>k?mr('encore',k):t-.35), tSix=mr('six',2), tRouge=mr('rouge');
  const mj=m('02-jeu'), tPose=mj('pose'), tRange=mj('range-les'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1080,640); c.fillStyle='rgba(255,208,110,.22)'; for(let x=30;x<1080;x+=130) c.fillRect(x,0,62,640);
    /* le sol de l'entrée : un carrelage clair */
    c.fillStyle='#e9ecef'; c.fillRect(0,640,1080,1280); c.strokeStyle='rgba(134,142,150,.35)'; c.lineWidth=4; for(let y=700;y<1920;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } for(let x=0;x<1080;x+=135){ c.beginPath(); c.moveTo(x,640); c.lineTo(x+(x-540)*.5,1920); c.stroke(); }
    c.fillStyle='#fff'; c.fillRect(0,630,1080,16);
    /* le meuble à chaussures : deux planches, trois places chacune */
    c.fillStyle='#e8c39e'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(100,222,880,380,14); c.fill(); c.stroke();
    c.fillStyle='#f6e1c6'; c.fillRect(124,240,832,140); c.fillRect(124,414,832,140);
    c.fillStyle='#b5793f'; for(const y of BOARD){ c.beginPath(); c.roundRect(110,y,860,22,6); c.fill(); c.stroke(); }
    /* le tapis de l'entrée */
    tapisMS(c,540,765,480,150,'#ffd8a8','#d9480f'); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* une porte, six chaussures en ligne devant */
      fond.fillStyle='#fff3d6'; fond.fillRect(0,0,1080,920); fond.fillStyle='#e9ecef'; fond.fillRect(0,920,1080,1000); fond.fillStyle='#fff'; fond.fillRect(0,910,1080,16);
      fond.fillStyle='#4dabf7'; fond.strokeStyle='#1864ab'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(330,270,420,650,[30,30,0,0]); fond.fill(); fond.stroke(); fond.fillStyle='#ffd43b'; fond.beginPath(); fond.arc(700,620,18,0,7); fond.fill(); fond.stroke();
      ['r','r','b','b','g','g'].forEach((k,i)=>{ const z=entreE(T,tPose+i*.25,tPose+i*.25+.3); if(z<=0) return; const l=luMS(T,tRange+.3+i*.3,tRange+.3+i*.3+.5); fond.save(); fond.globalAlpha=z; if(l>0) lueurMS(fond,128+i*165,980,100,66,l); chaussureMA(fond,128+i*165,990,1.05*bondMA(T,tRange+.3+i*.3,.15,.5),COUL[k]); fond.restore(); });
      K.nuit(T); return; }
    const R=T>=r, n=R?dits.filter(t=>T>=t).length:0;
    /* les chaussures : en vrac sur le tapis ; à la réponse, chacune vole au meuble quand on la touche */
    const P=V.map(([x,y,a,k],i)=>{ const u=R?(T-touche[i]-.15)/.85:0; const [px,py]=volMA([x,y],RS[i],u,160), v=douxE(bornMA(u)); return [px,py,a*(1-v),S+(SR-S)*v,k,u]; });
    P.forEach(([x,y,a,s,k,u],i)=>{ if(u<.05) ombreMS(fond,x,y+60,110,16,.22); let l=R?lueurMA(T,touche[i]-.1,touche[i]+.5)+luMS(T,tSix-.25,tRouge+1.2)*.8:0;
      if(!R&&T>=q) l=luMS(T,tCombien-.2,tCombien+1.6)*.6; if(T<q&&T>=tPartout-.4) l=luMS(T,tPartout-.4,tPartout+.9)*.6;
      if(l>0) lueurMS(fond,x,y-10,120*s/S,80*s/S,l);
      fond.save(); fond.translate(x,y); fond.rotate(a); chaussureMA(fond,0,0,s*(R?bondMA(T,touche[i]-.1,.12,.4):1),COUL[k]); fond.restore(); });
    /* les trois cartes à points, à la question et à la réponse */
    if(T>=q){ const vu=entreE(T,q+.2,q+.8); fond.save(); fond.globalAlpha=vu;
      CARTES.forEach(([nb,co],i)=>{ const bon=i===1; let L=()=>0, lu=0;
        if(!R&&T>=tCarte-.3) lu=luMS(T,tCarte-.3,tCarte+.9)*.5;
        if(R&&bon){ L=k=>k<n?Math.max(.55,lueurMA(T,dits[k]-.1,dits[k]+.6)):0; lu=luMS(T,tRouge-.3); }
        cartePointsMS(fond,CX[i],CY,CS,nb,co,{L,lueur:lu}); }); fond.restore(); }
    if(T<tOh) ceintureMS(fond,540,1010,.7);
    K.nuit(T); }

  miniMSv(q+3.5,'Combien de<br><span style="color:#c92a2a">chaussures</span> ?',{y:236,fs:84,x:110,w:860});
  const f=K.film({ titre:'Les chaussures de l’entrée', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.75; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tPartout+.6?g.oups():(T<tCompte-.2?g.ouvre():g.fier());
      else if(T<r) T<tTouche-.2?g.ouvre():(T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute());
      else if(T<jeu) T<touche[0]-.4?g.ouvre():(T<touche[5]+.8?g.donne():(T<tRouge-.3?g.montre():g.fier()));
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.ecoute(); } });
  f.question.rebours=12; return f;
};
