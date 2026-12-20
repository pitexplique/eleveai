/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 29 : « Les cerises du merle » (notion « Partager et grouper »,
   micro gs_pb_groupement), 20/12/2026. Voix (« Go voix 66-74 et GS 24-31 » du 16/12) : manim/voix/margo-gs-groupement-short.json.
   Trois branches bien séparées, trois cerises sur chacune : combien ? A 9, B 3, C 6 → A. On compte branche après branche.
   Le merle s'envole avec une cerise APRÈS le compte. Parents : trois assiettes, deux biscuits dans chacune.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['groupement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.51,'01-question':18.79,'01b-reponse':21.715,'02-commentaire':12.345,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tMures=m0('mûres'), tMerle0=m0('merle'), tVite=m0('Vite');
  const mq=m('01-question'), t3b=mq('trois'), tChaque=mq('chaque'), t3c=mq('trois',2), tComb=mq('Combien'), tCompte=mq('Compte');
  const mr=m('01b-reponse'), tTrois=mr('Trois'), tEnc2=mr('trois',2), tEnc3=mr('trois',3), D=[mr('quatre'),mr('cinq'),mr('six'),mr('sept'),mr('huit'),mr('neuf')], tN9=mr('Neuf',2), tF3=mr('Trois',4), tF6=mr('six',2), tOub=mr('oublié'), tHe=mr('Hé'), tMerleR=mr('merle');
  const mc=m('02-commentaire'), t3a=mc('trois'), t2a=mc('deux'), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=m0('Le')-.4, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe ME) ---------- */
  const YB=k=>176+k*196, XC=j=>330+j*160, RC=34;   /* trois branches ; trois cerises par branche */
  function cielME(c){ const g=c.createLinearGradient(0,-200,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(560,52,44,0,7); c.fill(); c.fillStyle='#8ce99a'; c.fillRect(-200,690,1456,400); c.fillStyle='#69db7c'; c.fillRect(-200,720,1456,400); }
  /* le tronc à gauche, trois branches horizontales bien séparées (l[k] = la lueur de la branche k, pointille = la branche oubliée) */
  function arbreME(c,l=[0,0,0]){ c.fillStyle='#7c4a1e'; c.strokeStyle='#4a2a10'; c.lineWidth=5; c.beginPath(); c.moveTo(30,720); c.lineTo(60,60); c.lineTo(130,60); c.lineTo(150,720); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#2f9e44'; for(const [x,y,rr] of [[40,40,90],[150,20,80],[90,-30,90]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
    for(let k=0;k<3;k++){ const y=YB(k); if(l[k]>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l[k])})`; c.beginPath(); c.roundRect(150,y-60,640,150,40); c.fill(); }
      c.strokeStyle='#7c4a1e'; c.lineCap='round'; c.lineWidth=26; c.beginPath(); c.moveTo(110,y+14); c.quadraticCurveTo(420,y-14,760,y); c.stroke();
      c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; for(const x of [240,405,565,735]){ c.beginPath(); c.ellipse(x,y-22,30,13,-.4,0,7); c.fill(); c.stroke(); } c.lineCap='butt'; } }
  /* une cerise qui pend sous la branche ; (x, y) = le haut de la queue */
  function ceriseME(c,x,y,{l=0,z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=1.22*Math.min(1.15,z); c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k);
    haloCT(c,4,56,RC*1.55,RC*1.55,l); c.strokeStyle='#5c940d'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(12,14,6,26); c.stroke();
    const g=c.createRadialGradient(-10,46,4,4,56,RC); g.addColorStop(0,'#ff8787'); g.addColorStop(1,'#c92a2a'); c.fillStyle=g; c.strokeStyle='#7d1414'; c.lineWidth=3; c.beginPath(); c.arc(4,56,RC,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(-8,44,6,10,.5,0,7); c.fill(); c.restore(); }
  /* le merle noir au bec jaune : (x, y) = les pattes ; vol = il vole (ailes ouvertes), cerise = il en tient une */
  function merleME(c,x,y,s,{vol=0,T=0,cerise=false,dir=1}={}){ c.save(); c.translate(x,y); c.scale(s*dir,s);
    if(!vol){ c.strokeStyle='#e8a400'; c.lineWidth=4; c.beginPath(); c.moveTo(-6,-14); c.lineTo(-6,0); c.moveTo(6,-14); c.lineTo(6,0); c.stroke(); }
    c.fillStyle='#212529'; c.strokeStyle='#000'; c.lineWidth=2; c.beginPath(); c.moveTo(-30,-36); c.lineTo(-78,-58); c.lineTo(-70,-30); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(0,-40,38,26,-.15,0,7); c.fill(); c.beginPath(); c.arc(32,-66,20,0,7); c.fill();
    c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(48,-70); c.lineTo(70,-64); c.lineTo(48,-58); c.closePath(); c.fill(); c.strokeStyle='#fcc419'; c.lineWidth=3; c.beginPath(); c.arc(36,-70,6,0,7); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(37,-70,3,0,7); c.fill();
    c.fillStyle='#343a40'; if(vol){ const b=Math.sin(T*14)*30; c.beginPath(); c.moveTo(-14,-46); c.quadraticCurveTo(-30,-100-b,-60,-110-b); c.quadraticCurveTo(-20,-70,10,-44); c.closePath(); c.fill(); } else { c.beginPath(); c.ellipse(-8,-42,28,14,-.25,0,7); c.fill(); }
    if(cerise){ c.strokeStyle='#5c940d'; c.lineWidth=3; c.beginPath(); c.moveTo(66,-62); c.lineTo(70,-40); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(72,-28,14,0,7); c.fill(); }
    c.restore(); }
  function assietteME(c,x,y,l=0){ haloCT(c,x,y,170,86,l); c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(x+5,y+10,152,62,0,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.beginPath(); c.ellipse(x,y,152,62,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,106,42,0,0,7); c.stroke(); }
  const CPT=[940,170,80], GRISP=[920,560,62];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,300); const XA=i=>200+i*330;
      for(let i=0;i<3;i++){ const z=zoom(T,com+.1+i*.15,.35); if(z<=0) continue; assietteME(c,XA(i),510,T>=t3a&&T<t2a-.3?.7:0); for(const g of [-1,1]) biscuitE(c,XA(i)+g*62,498,50,{z:zoom(T,t2a-.4+i*.12,.35),lueur:T>=t2a&&T<tComC-.3?.7:0}); }
      if(T>=t3a) bulleNbGS(c,200,170,3,{r:70,z:zoom(T,t3a,.4),coul:'#e8590c'}); if(T>=t2a) bulleNbGS(c,530,170,2,{r:70,z:zoom(T,t2a,.4)});
      if(T>=tComC) demandeCT(c,860,170,86,zoom(T,tComC,.4)); tab.maj(); return; }
    cielME(c); const enR=T>=r;
    /* lueur des branches : la question les montre ; la réponse les allume l'une après l'autre */
    const lb=[0,1,2].map(k=>enR?(k===0&&(T>=tTrois-.15&&T<tEnc2-.3||T>=tF3-.1&&T<tF6-.3)||k===1&&T>=tEnc2-.15&&T<tEnc3-.3||k===2&&T>=tEnc3-.15&&T<tN9+.6?.9:0):(T>=t3b-.1&&T<tChaque-.3?.6:0));
    arbreME(c,lb);
    /* le merle vole jusqu'à la branche du haut, puis repart avec une cerise à la fin */
    const ar=douxE(entreE(T,tMerle0-1.4,tMerle0+.1)), dep=enR?douxE(entreE(T,tHe-.2,tMerleR+1.4)):0, prise=enR&&T>=tHe-.2;
    for(let k=0;k<3;k++) for(let j=0;j<3;j++){ const n=k*3+j+1, z=T<q?(T>=tMures-.6?zoom(T,tMures-.6+(k*3+j)*.08,.3):0):1;
      if(prise&&k===0&&j===2) continue;
      const l=enR?(n<=3?(T>=tTrois-.15&&T<tEnc2-.3?.9:0):(T>=D[n-4]-.12&&T<D[n-4]+.6?1:0)):(T>=t3c-.1&&T<tComb-.3?.6:0);
      ceriseME(c,XC(j),YB(k)+4,{z,l}); }
    if(ar>0){ const x=1100+(740-1100)*ar+(dep>0?40*dep:0), y=YB(0)-6-150*(1-ar)-(dep>0?430*dep:0); merleME(c,x,y,1.15,{vol:ar<1||dep>0,T,cerise:prise,dir:dep>0?1:-1}); }
    if(enR&&T>=tOub-.2){ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([16,12]); c.beginPath(); c.roundRect(156,YB(2)-56,628,148,36); c.stroke(); c.setLineDash([]); }
    if(!enR&&T>=tComb) demandeCT(c,CPT[0],CPT[1],CPT[2],zoom(T,tComb,.4));
    if(enR){ const n=T>=tTrois?3+nbDitGS(T,D):0; if(n) bulleNbGS(c,CPT[0],CPT[1],n,{r:CPT[2],z:zoom(T,n===9&&T>=tN9?tN9:n===3?tTrois:D[n-4],.4),lueur:n===9&&T>=tN9-.1&&T<tF3-.3?1:0});
      if(T>=tF6) bulleNbGS(c,GRISP[0],GRISP[1],6,{r:GRISP[2],z:zoom(T,tF6,.4),coul:GRIS}); else if(T>=tF3) bulleNbGS(c,GRISP[0],GRISP[1],3,{r:GRISP[2],z:zoom(T,tF3,.4),coul:GRIS}); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🍒 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('👉',[tCompte]),
    choix:[[mainsSvgGS(9),mq('neuf')],[mainsSvgGS(3),mq('trois',3)],[mainsSvgGS(6),mq('six')]],reponse:phraseCT(`🍒${NBSP}${NBSP}9`,[D[5]])});
  const ceM=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0 Q12 14 6 26" stroke="#5c940d" stroke-width="6" fill="none"/><circle cx="4" cy="58" r="34" fill="#e03131" stroke="#7d1414" stroke-width="4"/><ellipse cx="-8" cy="44" rx="6" ry="10" fill="rgba(255,255,255,.65)"/></g>`;
  let br=''; for(let k=0;k<3;k++){ const y=40+k*160; br+=`<path d="M90 ${y+14} Q420 ${y-14} 900 ${y}" stroke="#7c4a1e" stroke-width="26" stroke-linecap="round" fill="none"/>`; for(let j=0;j<3;j++) br+=ceM(330+j*200,y+4); }
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><defs><linearGradient id="gme" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#e7f5ff"/></linearGradient></defs><rect width="1000" height="536" rx="40" fill="url(#gme)"/><path d="M20 536 L50 0 H120 L140 536 Z" fill="#7c4a1e"/>${br}</svg>`;
  miniShortGS(outils,q-.3,`Combien de cerises${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les cerises du merle',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:D[5],tEcrivez}) };
};
