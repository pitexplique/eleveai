/* MOYENNE SECTION, SHORT 10 « Les chiffres dans le sable » (ms_quantite_chiffres), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §7.
   À la plage, Ti Margo trace un grand 1 dans le sable mouillé (le petit trait qui monte, le grand trait qui descend).
   Question : trois chiffres tracés, un seau sous chacun : 3 (seau BLEU) à gauche, 2 (seau rouge) au milieu, 6 (seau jaune) à droite → le 3.
   Une vague efface tout. 12 s de silence. Jeu : un plat de farine, un chiffre tracé au doigt. Chiffres TRACÉS (chiffreCH). */
FILMS['chiffres']=function(outils){
  const DUR={'00-accroche':15.104,'01-question':8.995,'01b-reponse':18.413,'02-jeu':13.344};
  const MER=480;   /* la ligne où la mer touche le sable (avant kitMSv : le décor la lit) */
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tPlage=m0('plage'), tDoigt0=m0('doigt'), tTrace0=m0('trace'), tPetit=m0('petit'), tMonte=m0('monte'), tGrand=m0('grand'), tDescend=m0('descend'), tUn=m0('un',4);
  const mq=m('01-question'), tTrace=mq('trace'), tChiffresQ=mq('chiffres'), tTroisQ=mq('trois'), tMontre=mq('montre-le');
  const mr=m('01b-reponse'), tTrois=mr('trois'), tBleu=mr('bleu'), tRonds=mr('ronds'), tAutre=mr("l'autre"), tRouge=mr('rouge'), tDeux=mr('deux',2), tJaune=mr('jaune'), tSix=mr('six'), tOh=mr('oh'), tVague=mr('vague'), tTout=mr('tout');
  const mj=m('02-jeu'), tVerse=mj('verse'), tFarine=mj('farine'), tPlat=mj('plat'), tTraceJ=mj('trace'), tDoigtJ=mj('doigt'), tBye=mj('bientot');

  function decor(c){ /* la plage : le ciel, la mer, le sable mouillé (plus foncé près de l'eau), le sable sec en bas */
    let g=c.createLinearGradient(0,0,0,330); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,330);
    nuageMS(c,260,150,.8); nuageMS(c,820,110,.6);
    g=c.createLinearGradient(0,330,0,MER); g.addColorStop(0,'#1c7ed6'); g.addColorStop(1,'#66d9e8'); c.fillStyle=g; c.fillRect(0,330,1080,MER-330);
    g=c.createLinearGradient(0,MER,0,1920); g.addColorStop(0,'#d9b47a'); g.addColorStop(.35,'#e9c98f'); g.addColorStop(1,'#f3dca8'); c.fillStyle=g; c.fillRect(0,MER,1080,1920-MER);
    c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(0,MER); for(let x=0;x<=1080;x+=60) c.quadraticCurveTo(x+30,MER+14,x+60,MER); c.lineTo(1080,MER-12); c.lineTo(0,MER-12); c.closePath(); c.fill();
    /* des coquillages, loin des chiffres */
    for(const [x,y,k] of [[70,1520,'#ffc9c9'],[1000,1480,'#fff3bf'],[90,1800,'#e5dbff']]){ c.fillStyle=k; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,24,Math.PI,0); c.closePath(); c.fill(); c.stroke(); } }
  /* un chiffre creusé dans le sable : trait foncé, ombre douce */
  const SABLE='#a8743f';
  function trace(c,n,x,y,h,u=1,{lc={},alpha=1,lumineux=false}={}){ return chiffreCH(c,n,x,y,h,SABLE,{u,lueur:lc,ep:.15,lumineux,alpha}); }
  /* un seau : (x, yBas) ; une anse */
  const SEAU={bleu:['#4dabf7','#1864ab'],rouge:['#ff6b6b','#c92a2a'],jaune:['#ffd43b','#e67700']};
  function seau(c,x,yBas,coul,{lueur=0}={}){ const [cl,cf]=SEAU[coul], w=170, h=150;
    if(lueur>0) haloMS(c,cc=>{ cc.moveTo(x-w/2,yBas-h); cc.lineTo(x+w/2,yBas-h); cc.lineTo(x+w*.38,yBas); cc.lineTo(x-w*.38,yBas); cc.closePath(); },lueur);
    ombreMS(c,x,yBas+4,w*.55,14); c.save(); c.lineJoin='round'; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.arc(x,yBas-h+22,62,Math.PI*1.12,Math.PI*1.88); c.stroke();   /* une anse basse : elle ne monte pas dans le chiffre */
    c.fillStyle=cl; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-w/2-8,yBas-h-10,w+16,24,8); c.fill(); c.stroke(); c.restore(); }
  /* la vague : l'eau monte jusqu'à y = front, avec son écume */
  function vague(c,front){ if(front<=MER) return; c.save(); const g=c.createLinearGradient(0,MER-20,0,front); g.addColorStop(0,'rgba(102,217,232,.95)'); g.addColorStop(1,'rgba(153,233,242,.85)'); c.fillStyle=g;
    c.beginPath(); c.moveTo(0,MER-20); c.lineTo(1080,MER-20); c.lineTo(1080,front); for(let x=1080;x>=0;x-=90) c.quadraticCurveTo(x-45,front+26,x-90,front); c.closePath(); c.fill();
    c.strokeStyle='#fff'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(1080,front); for(let x=1080;x>=0;x-=90) c.quadraticCurveTo(x-45,front+26,x-90,front); c.stroke(); c.restore(); }

  /* la question : trois chiffres, un seau sous chacun */
  const QX=[180,540,900], QY=680, QH=300, QS=[[3,'bleu'],[2,'rouge'],[6,'jaune']], SB=1075;

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* un plat de farine, posé à plat sur la table ; un chiffre tracé au doigt */
      fond.fillStyle='#fff4e6'; fond.fillRect(0,0,1080,640); fond.fillStyle='rgba(255,192,120,.2)'; for(let x=0;x<1080;x+=120) fond.fillRect(x,0,52,640);
      fond.fillStyle='#d9a066'; fond.fillRect(0,640,1080,420); fond.fillStyle='#a9744f'; fond.fillRect(0,1060,1080,50); fond.fillStyle='#c99a63'; fond.fillRect(0,1110,1080,810);
      const v=entreE(T,tVerse-.5,tVerse); if(v>0){ fond.save(); fond.globalAlpha=v; ombreMS(fond,540,1020,440,34);
        fond.save(); fond.translate(540,850); fond.scale(1,.62); fond.fillStyle='#4dabf7'; fond.strokeStyle='#1864ab'; fond.lineWidth=12; fond.beginPath(); fond.roundRect(-430,-270,860,540,70); fond.fill(); fond.stroke();
        const f=entreE(T,tFarine-.3,tFarine+.8); fond.fillStyle='#f8f9fa'; fond.globalAlpha=v*f; fond.beginPath(); fond.roundRect(-390,-230,780,460,50); fond.fill(); fond.globalAlpha=v;
        const u=entreE(T,tTraceJ-.1,tDoigtJ+.4); let b=null; if(u>0) b=chiffreCH(fond,2,0,0,330,'#c8b89a',{u,ep:.15,lumineux:true}); fond.restore(); fond.restore();
        if(b&&u<1) mainMA(dev,540+b[0]+6,850+b[1]*.62+4,1,1); }
      K.nuit(T); return; }
    if(T>=q){ const R=T>=r, w=R?entreE(T,tVague-.6,tVague+1.2):0, ret=R?entreE(T,tTout,tTout+1.2):0, front=MER+(850-MER)*douxE(w)*(1-douxE(ret)), efface=R?douxE(entreE(T,tVague+.4,tVague+1.2)):0;
      QS.forEach(([n,co],i)=>{ const u=R?1:entreE(T,tTrace-.2+i*.45,tTrace+.6+i*.45); let lc={}, lu=0, ls=0;
        if(!R&&T>=tTroisQ-.3) ls=luMS(T,tTroisQ-.3+i*.3,tTroisQ+.6+i*.3)*.45;
        if(R&&i===0){ lc={haut:luMS(T,tRonds-.3,tRouge-.3)+luMS(T,tTrois-.3,tRonds-.3)*.8,bas:luMS(T,tAutre-.3,tRouge-.3)+luMS(T,tTrois-.3,tRonds-.3)*.8}; ls=luMS(T,tBleu-.3,tOh); lu=luMS(T,tTrois-.3,tOh); }
        if(R&&i===1){ lu=luMS(T,tDeux-.3,tJaune-.3); ls=luMS(T,tRouge-.3,tJaune-.3); }
        if(R&&i===2){ lu=luMS(T,tSix-.3,tOh); ls=luMS(T,tJaune-.3,tOh); }
        if(lu>0) lueurMS(fond,QX[i],QY,120,170,lu*.7);
        trace(fond,n,QX[i],QY,QH,u,{lc,alpha:1-efface,lumineux:R&&i===0&&lu>0&&efface<.5});
        seau(fond,QX[i],SB,co,{lueur:ls}); });
      vague(fond,front);
      K.nuit(T); return; }
    /* la plage : le doigt trace un grand 1 */
    const p1=partCH(1,1), u=Math.min(p1,p1*entreE(T,tPetit-.1,tMonte+.4))+(1-p1)*entreE(T,tGrand-.1,tDescend+.5);
    const l=luMS(T,tUn-.3);
    if(l>0) lueurMS(fond,540,750,160,220,l*.8);
    const b=trace(fond,1,540,750,400,u,{lumineux:u<1&&u>0});
    if(b&&T<tDescend+.9&&T>tPetit-.4) mainMA(dev,b[0]+6,b[1]+4,1.2,luMS(T,tPetit-.4,tDescend+.6,.3));
    if(T<tPlage) ceintureMS(fond,190,1250,.6);
    K.nuit(T); }

  miniMSv(r+6.2,'Le <span style="color:#1864ab">trois</span> : deux ronds,<br>l’un sur l’autre !',{y:216,fs:80,x:90,w:900});
  const f=K.film({ titre:'Les chiffres dans le sable', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.8; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tDoigt0-.3?g.ouvre():(T<tUn-.3?g.montre():g.fier());
      else if(T<r) T<tMontre-.2?g.ouvre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tTrois-.2?g.ouvre():(T<tOh-.2?g.montre():g.oups());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
