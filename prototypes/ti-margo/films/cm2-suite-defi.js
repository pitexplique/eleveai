/* ============================================================
   Série Suites CM2 — SHORT 04 : « La feuille pliée » (micro defi), 29/11/2026.
   Voix : manim/voix/cm2-suite-defi-short.json (validée). Je plie une feuille en deux : 1 couche, 2, 4, 8… et dix pliages ?
   B (1 024) : 2, 4, 8, 16, 32, 64, 128, 256, 512, 1 024, chacun écrit quand il est dit. Commentaire : onze pliages ? Ceinture verte.
   ⭐ Carte à droite sous l'ardoise, Ti Margo petit à gauche pendant la question (filmSuiteS).
   ============================================================ */
/* La feuille vue de dessus après n pliages (chaque pliage la coupe en deux, une fois en largeur, une fois en hauteur).
   (x, y) = le coin fixe (en haut à gauche) ; W × H la feuille dépliée ; u (0 → 1) : le rabat du dernier pliage se replie. */
function feuilleC2(c,x,y,W,H,n,u=1){ const dims=k=>[W/2**Math.ceil(k/2),H/2**Math.floor(k/2)];
  const [w,h]=dims(n), papier=(px,py,pw,ph,coul)=>{ c.fillStyle=coul; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(px,py,pw,ph,4); c.fill(); c.stroke(); };
  papier(x,y,w,h,'#f8f9fa');
  /* des lignes de cahier, pour qu'on voie bien que c'est une feuille */
  c.strokeStyle='rgba(116,192,252,.6)'; c.lineWidth=2; for(let yy=y+22;yy<y+h-8;yy+=22){ c.beginPath(); c.moveTo(x+8,yy); c.lineTo(x+w-8,yy); c.stroke(); }
  /* le rabat qui se replie (il part du côté droit ou du bas, et vient sur la moitié gardée) */
  if(n>0&&u<1){ const v=Math.cos(Math.PI*u/1); if(n%2===1){ const fw=w*Math.abs(v); papier(v>=0?x+w:x+w-fw,y,fw,h,v>=0?'#f8f9fa':'#e9ecef'); }
    else { const fh=h*Math.abs(v); papier(x,v>=0?y+h:y+h-fh,w,fh,v>=0?'#f8f9fa':'#e9ecef'); } }
  /* les plis déjà faits : des traits fins */
  if(n>0) { c.strokeStyle='rgba(134,142,150,.7)'; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.roundRect(x+5,y+5,w-10,h-10,3); c.stroke(); c.setLineDash([]); } }
/* La pile de couches vue de côté : n couches (au plus 48 traits dessinés), hauteur h, largeur w ; (x, yBas) = le milieu du bas */
function pileCouchesC2(c,x,yBas,w,h,n,lueur=0){ if(n<1) return;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,yBas-h-14,w+28,h+28,12); c.fill(); }
  const L=Math.min(n,48), pas=h/L;
  for(let i=0;i<L;i++){ c.fillStyle=i%2?'#f1f3f5':'#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=1.5; const e=Math.max(2,pas*.72);
    c.beginPath(); c.roundRect(x-w/2,yBas-(i+1)*pas+(pas-e)/2,w,e,Math.min(4,e/2)); c.fill(); c.stroke(); } }

FILMS['defi']=function(outils){
  const DUR={'00-accroche':9.07,'01-question':11.555,'01b-reponse':13.115,'02-commentaire':6.06,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m, R='01b-reponse', C='02-commentaire';
    K={ tPlie:m('00-accroche','plie'), tFeuille:m('00-accroche','feuille'),
      ta:[m('00-accroche','Une'),m('00-accroche','deux',2),m('00-accroche','quatre'),m('00-accroche','huit')], tDix:m('00-accroche','dix'),
      qComb:m('01-question','Combien'), qDe:m('01-question','de'), qCou:m('01-question','couches'), qApr:m('01-question','après'), qDix:m('01-question','dix'), qPli:m('01-question','pliages'),
      rOn:m(R,'On'), rDouble:m(R,'double'), rDix:m(R,'dix'), rFois:m(R,'fois'),
      rn:[m(R,'deux'),m(R,'quatre'),m(R,'huit'),m(R,'seize'),m(R,'trente-deux'),m(R,'soixante-quatre'),m(R,'cent'),m(R,'deux',2),m(R,'cinq'),m(R,'mille')],
      cComb:m(C,'combien'), cOnze:m(C,'onze'), cRep:m(C,'Réponds') };
    return K; };

  const N=[1,2,4,8], XS=[180,420,660,900], YC=545;
  const RN=['2','4','8','16','32','64','128','256','512','1'+NBSP+'024'], RX=[130,330,530,730,930], RY=[200,330];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : combien de couches après onze pliages ? */
      if(T>=k.cComb) ecrire(c,'Combien de couches',528,110,64*zoom(T,k.cComb,.5),CRAIE.blanc);
      if(T>=k.cOnze) ecrire(c,'après 11 pliages ?',528,200,72*zoom(T,k.cOnze,.5),CRAIE.jaune);
      if(T>=S.com+.1){ pileCouchesC2(c,380,560,300,190,48); carteN(c,'?',770,465,200,130,zoom(T,S.com+.1,.5),{trou:true,lueur:pulseS(T,k.cOnze)}); }
      if(T>=k.cRep) for(const [x,y2] of [[120,560],[936,330],[90,110],[966,110]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    if(T<S.r){
      /* la feuille : elle se plie à chaque nombre dit (2, 4, 8) */
      let n=0, u=1; for(let i=1;i<4;i++) if(T>=k.ta[i]){ n=i; u=douxE(entreE(T,k.ta[i],k.ta[i]+.6)); }
      if(T>=k.tFeuille){ const w=320/2**Math.ceil(n/2), h=240/2**Math.floor(n/2); aGrandS(c,270,250,zoom(T,k.tFeuille,.5),()=>feuilleC2(c,270-w/2,250-h/2,320,240,n,u)); }
      /* la pile vue de côté : 1, 2, 4, 8 couches */
      if(T>=k.ta[0]){ pileCouchesC2(c,790,370,260,Math.max(14,N[n]*16),N[n],T>=S.q?pulseS(T,k.qCou,k.qCou+1):0);
        ecrire(c,N[n]===1?'1 couche':N[n]+' couches',790,370-Math.max(14,N[n]*16)-36,40,CRAIE.gris); }
      /* les cartes : 1, 2, 4, 8 */
      k.ta.forEach((t,i)=>{ if(T>=t) carteN(c,String(N[i]),XS[i],YC,170,100,zoom(T,t,.5),{lueur:pulseS(T,t,t+.8)}); });
      for(let i=0;i<3;i++){ const t=k.ta[i+1]; if(T>=t) arcS(c,XS[i],XS[i+1],YC-56,'×'+NBSP+'2',entreE(T,t-.1,t+.3),CRAIE.jaune,36); }
      if(T>=k.tDix){ const t=T>=S.q?k.qDix:k.tDix; ecrire(c,'10 pliages ?',528,60,58*zoom(T,k.tDix,.5),CRAIE.jaune);
        if(T>=S.q) for(const [x,y] of [[300,60],[756,60]]) etincelle(c,x,y,12+5*Math.sin(T*5+x)*(T>=t)); }
      return; }
    /* la réponse : on double 10 fois, chaque nombre écrit quand il est dit */
    if(T>=k.rOn) ecrire(c,'On double 10 fois',528,74,60*zoom(T,k.rOn,.5),CRAIE.jaune);
    k.rn.forEach((t,i)=>{ if(T>=t){ const der=i===9; carteN(c,RN[i],RX[i%5],RY[Math.floor(i/5)],180,100,zoom(T,t,.5),{coul:der?VERT:'#343a40',lueur:der?pulseS(T,t):pulseS(T,t,t+.6)}); } });
    /* la pile grandit avec les pliages */
    let p=0; k.rn.forEach((t,i)=>{ if(T>=t) p=i+1; });
    if(p){ const h=20+p*17; pileCouchesC2(c,440,640,320,h,2**p,p===10?pulseS(T,k.rn[9]):0);
      ecrire(c,RN[p-1]+(p===10?' couches !':' couches'),800,640-h/2,46,p===10?CRAIE.ok:CRAIE.blanc); }
    if(T>=k.rn[9]) for(const [x,y] of [[60,74],[996,74],[996,560]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'La feuille pliée', ceinture:3, dessiner,
    choix:['20','1'+NBSP+'024','100'], bonne:1,
    phrase:S=>{ const k=temps(S); return [phraseE(`Combien de couches après 10 pliages${NBSP}?`,[k.qComb,k.qDe,k.qCou,k.qApr,k.qDix,k.qPli])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('On double 10 fois :',[k.rOn,k.rDouble,k.rDix,k.rFois]),phraseE(`1${NBSP}024${NBSP}!`,[k.rn[9]])]; },
    mini:S=>{ const k=temps(S); return [k.tDix+.5,'1, 2, 4, 8…<br>10 pliages : 20 ?',[['1  2  4  8','#ffd43b'],['10 pliages ?','#8ce99a']]]; } });
};
