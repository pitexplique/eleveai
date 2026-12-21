/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 24 : « Les feuilles d'automne » (notion « Résoudre des problèmes »,
   micro gs_pb_reunion), 20/12/2026. Voix (« Go » du 16/12) : manim/voix/margo-gs-reunion-short.json.
   Trois feuilles rouges, quatre jaunes, une marron : combien en tout ? A 7, B 8, C 4 → B. Parents : deux crayons, deux gommes, une règle.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['reunion']=function(outils){
  const NBSP=' ';
  /* ---------- couleurs et places (avant le kit : les décors les lisent) ---------- */
  const COUL={rouge:'#e03131',jaune:'#fcc419',marron:'#9c5b2a'}, BORD={rouge:'#7d1414',jaune:'#8f6a00',marron:'#4e2a0e'}, GRIS='#868e96';
  /* par terre, bien séparées : trois rouges en haut, la marron à part, quatre jaunes en bas */
  const POS=[[150,330,'rouge',-.35],[330,330,'rouge',.2],[510,330,'rouge',-.15],[150,560,'jaune',.3],[330,560,'jaune',-.2],[510,560,'jaune',.12],[690,560,'jaune',-.3],[880,330,'marron',.25]];
  const BU=[700,118,80], SOLQ=215;

  const DUR={'00-accroche':8.455,'01-question':18.175,'01b-reponse':23.575,'02-commentaire':11.195,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tVent=m0('vent'), tTombent=m0('tombent'), tRamasse=m0('ramasse');
  const mq=m('01-question'), tR=mq('trois'), tJ=mq('quatre'), tM=mq('une'), tComb=mq('Combien'), tMontre=mq('Montre-le');
  const mr=m('01b-reponse'), tTroisR=mr('Trois'), D=[mr('quatre'),mr('cinq'),mr('six'),mr('sept')], tMarron=mr('marron'), tHuit=mr('huit'),
    tSeptF=mr('Sept',2), tQuatreF=mr('quatre',2), tSeules=mr('seules');
  const mc=m('02-commentaire'), tCr=mc('deux'), tGo=mc('deux',2), tRe=mc('une'), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tVent-.4;

  /* ---------- dessins locaux (suffixe RE) ---------- */
  /* une feuille : (x, y) = le milieu, a = la pente ; nervures ; ombre = oubliée */
  function feuilleRE(c,x,y,s,k,{l=0,a=0,ombre=0}={}){ haloCT(c,x,y,82*s,100*s,l); /* ml6 : halos plus étroits, ils ne se touchent plus */ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(8,12,56,80,0,0,7); c.fill();
    c.fillStyle=COUL[k]; c.strokeStyle=BORD[k]; c.lineWidth=5; c.beginPath(); c.moveTo(0,-86);
    c.bezierCurveTo(30,-70,40,-52,50,-38); c.lineTo(66,-40); c.bezierCurveTo(60,-18,62,0,58,10); c.lineTo(70,18); c.bezierCurveTo(48,46,26,62,0,72);
    c.bezierCurveTo(-26,62,-48,46,-70,18); c.lineTo(-58,10); c.bezierCurveTo(-62,0,-60,-18,-66,-40); c.lineTo(-50,-38); c.bezierCurveTo(-40,-52,-30,-70,0,-86); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle=BORD[k]; c.lineWidth=4; c.beginPath(); c.moveTo(0,-70); c.lineTo(0,100); c.stroke(); c.lineWidth=3; for(const y0 of [-40,-8,24]){ c.beginPath(); c.moveTo(0,y0+16); c.lineTo(38,y0-8); c.moveTo(0,y0+16); c.lineTo(-38,y0-8); c.stroke(); }
    c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(-24,-30,9,22,.4,0,7); c.fill();
    if(ombre>0){ c.fillStyle=`rgba(37,38,51,${.6*Math.min(1,ombre)})`; c.beginPath(); c.ellipse(0,-4,74,84,0,0,7); c.fill(); }
    c.restore(); }
  function oublieRE(c,x,y,r){ c.save(); c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }
  const croixRE=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  /* la forêt d'automne : yS = le haut du sol */
  function foretRE(c,yS,T=0,vent=0){ const g=c.createLinearGradient(0,-200,0,yS); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#fff4e6'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
    for(const [x,w,h,k] of [[-40,70,yS+200,'#e8590c'],[980,80,yS+200,'#f08c00']]){ c.fillStyle='#7a4a2a'; c.fillRect(x,-200,w,h); c.fillStyle=k; for(const [dx,dy,rr] of [[-30,-60,90],[60,-90,80],[20,10,70]]){ c.beginPath(); c.arc(x+w/2+dx,dy+60,rr,0,7); c.fill(); } }
    if(vent>0){ c.strokeStyle=`rgba(255,255,255,${.8*vent})`; c.lineWidth=6; c.lineCap='round'; for(const [y,d] of [[150,0],[260,.4],[360,.8]]){ const x=((T*260+d*500)%1400)-300; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+90,y-30,x+180,y); c.quadraticCurveTo(x+230,y+24,x+260,y-6); c.stroke(); } c.lineCap='butt'; }
    c.fillStyle='#d9a066'; c.fillRect(-200,yS,1456,1000); c.fillStyle='#c98b50'; c.fillRect(-200,yS,1456,10);
    c.fillStyle='rgba(156,91,42,.35)'; for(let k=0;k<26;k++){ c.beginPath(); c.ellipse(-20+k*44,yS+30+((k*53)%(700-yS)),12,6,k,0,7); c.fill(); } }
  /* les objets des parents */
  function crayonRE(c,x,y,w,coul){ c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-22,w-70,44,6); c.fill(); c.stroke();
    c.fillStyle='#f1c27d'; c.beginPath(); c.moveTo(x+w-70,y-22); c.lineTo(x+w,y); c.lineTo(x+w-70,y+22); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x+w-22,y-7); c.lineTo(x+w,y); c.lineTo(x+w-22,y+7); c.closePath(); c.fill();
    c.fillStyle='#ff8fab'; c.beginPath(); c.roundRect(x-26,y-22,30,44,8); c.fill(); c.stroke(); }
  function gommeRE(c,x,y){ c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-62,y-36,124,72,14); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(x-18,y-36,80,72,[0,14,14,0]); c.fill(); c.stroke(); }
  function regleRE(c,x,y,w){ c.fillStyle='#ffe066'; c.strokeStyle='#8f6a00'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-32,w,64,8); c.fill(); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=3; for(let k=0;k*24<w-30;k++){ c.beginPath(); c.moveTo(x+16+k*24,y-32); c.lineTo(x+16+k*24,y-32+(k%2?14:26)); c.stroke(); } }
  /* le bouquet de la fin : les tiges ensemble */
  const BQ=i=>{ const a=-1.4+i*.4; return [528+Math.sin(a)*330,690-Math.cos(a)*330,a]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,400); const z=t=>T>=t?Math.min(1.1,zoom(T,t,.35)):0;
      const l=(a,b)=>T>=a-.1&&T<b-.2?.8:0;
      if(T>=tCr-.2){ haloCT(c,250,530,250,120,l(tCr,tGo)); c.save(); c.translate(70,0); crayonRE(c,0,475,420,'#e03131'); crayonRE(c,0,585,420,'#1c7ed6'); c.restore(); }
      if(T>=tGo-.2){ haloCT(c,770,505,220,100,l(tGo,tRe)); c.save(); c.translate(680,505); c.scale(1.35,1.35); gommeRE(c,0,0); c.restore(); c.save(); c.translate(880,505); c.scale(1.35,1.35); gommeRE(c,0,0); c.restore(); }
      if(T>=tRe-.2){ haloCT(c,790,640,240,80,l(tRe,tComC)); regleRE(c,580,640,420); }
      if(T>=tComC) demandeCT(c,528,200,100,zoom(T,tComC,.4)); tab.maj(); return; }
    if(T<q){ foretRE(c,560,T,entreE(T,tVent-.3,tVent+.4)); /* les feuilles tombent en tournant */
      for(let k=0;k<9;k++){ const kk=['rouge','jaune','marron'][k%3], v=70+(k%4)*18, y=((T*v+k*131)%820)-110, x=60+k*112+Math.sin(T*1.6+k)*40; feuilleRE(c,x,y,.55,kk,{a:Math.sin(T*2+k)*.9}); }
      [[200,640,'rouge',.4],[420,660,'jaune',-.3],[690,645,'marron',.6],[860,670,'jaune',.2]].forEach(([x,y,k,a])=>feuilleRE(c,x,y,.6,k,{a,l:T>=tRamasse-.1?.6:0}));
      tab.maj(); return; }
    foretRE(c,SOLQ,T,0); const enR=T>=r, n=enR?nbDitGS(T,D):0;
    let val=0, gris=false, lum=()=>0, omb=()=>0, bq=0;
    if(!enR) lum=i=>i<3?(T>=tR-.1&&T<tJ-.1?.9:0):i<7?(T>=tJ-.1&&T<tM-.2?.9:0):(T>=tM-.1&&T<tComb-.2?.9:0);
    else if(T<tHuit){ val=T<tTroisR?0:3+n; lum=i=>i<3?(T>=tTroisR-.1?(T<D[0]-.7?1:.35):0):i<7?(i-3===n-1?(T>=tMarron-.2?.35:1):i-3<n-1?.35:0):(T>=tMarron-.1?1:0); }
    else if(T<tSeptF){ val=8; lum=()=>.9; }
    else if(T<tQuatreF){ val=7; gris=true; lum=i=>i<7?.7:0; omb=i=>i===7?1:0; }
    else { val=4; gris=true; lum=i=>i>=3&&i<7?.9:0; bq=douxE(entreE(T,tSeules+.5,tSeules+1.8)); }
    POS.forEach(([x,y,k,a],i)=>{ if(bq>0){ const [X,Y,A]=BQ(i); feuilleRE(c,x+(X-x)*bq,y+(Y-y)*bq,.95-.1*bq,k,{a:a+(A-a)*bq,l:bq>=1?0:lum(i)*(1-bq)}); } else feuilleRE(c,x,y,.95,k,{a,l:lum(i),ombre:omb(i)}); });
    if(bq>=1){ c.strokeStyle='#7a4a2a'; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<8;i++){ const [X,Y,A]=BQ(i); c.beginPath(); c.moveTo(X-Math.sin(A)*90,Y+Math.cos(A)*90); c.lineTo(528,690); c.stroke(); } c.lineCap='butt'; c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.ellipse(528,668,30,16,0,0,7); c.fill(); c.stroke(); }
    if(enR&&T>=tSeptF&&T<tQuatreF) oublieRE(c,POS[7][0],POS[7][1],100);
    if(!enR&&T>=tComb) demandeCT(c,...BU,zoom(T,tComb,.4));
    if(val&&bq<=0){ const t0=gris?(val===7?tSeptF:tQuatreF):(val===3?tTroisR:val===8?tHuit:D[val-4]); c.save(); c.globalAlpha=1-bq; bulleNbGS(c,BU[0],BU[1],val,{r:BU[2],z:zoom(T,t0,.4),lueur:val===8?1:0,coul:gris?GRIS:'#1c7ed6'}); if(gris) croixRE(c,BU[0],BU[1],50,zoom(T,t0+.5,.4)); c.restore(); }
    if(enR&&val&&bq<=0){ c.save(); c.globalAlpha=1-bq; mainsCT(c,918,656,val,.88,gris?GRIS:'#1c7ed6'); c.restore(); } else if(!enR&&T>=tMontre-.2) mainsCT(c,918,656,0,.88);
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:com,phrase:phraseCT(`🍁 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[tMontre]),
    choix:[[mainsSvgGS(7),mq('sept')],[mainsSvgGS(8),mq('huit')],[mainsSvgGS(4),mq('quatre',2)]],reponse:phraseCT(`🍁${NBSP}${NBSP}8`,[tHuit])});
  const fe=(x,y,k,a)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(1.05)"><path d="M0 -86 C30 -70 40 -52 50 -38 L66 -40 C60 -18 62 0 58 10 L70 18 C48 46 26 62 0 72 C-26 62 -48 46 -70 18 L-58 10 C-62 0 -60 -18 -66 -40 L-50 -38 C-40 -52 -30 -70 0 -86 Z" fill="${COUL[k]}" stroke="${BORD[k]}" stroke-width="6"/><path d="M0 -70 V100 M0 -24 L38 -48 M0 -24 L-38 -48 M0 8 L38 -16 M0 8 L-38 -16 M0 40 L38 16 M0 40 L-38 16" stroke="${BORD[k]}" stroke-width="4" fill="none"/></g>`;
  const miniD=`<svg width="1000" height="536" viewBox="0 0 1000 536"><rect width="1000" height="536" rx="40" fill="#d9a066"/><path d="M40 0 H960 A40 40 0 0 1 1000 40 V70 H0 V40 A40 40 0 0 1 40 0 Z" fill="#ffd8a8"/>${[[110,170,'rouge',-20],[292,170,'rouge',12],[474,170,'rouge',-8],[110,400,'jaune',16],[292,400,'jaune',-12],[474,400,'jaune',8],[656,400,'jaune',-18],[870,280,'marron',14]].map(a=>fe(...a)).join('')}</svg>`;
  miniShortGS(outils,q-.3,`Combien de feuilles${NBSP}?`,miniD);
  return { clips,FIN,titre:"Les feuilles d'automne",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tHuit,tEcrivez}) };
};
