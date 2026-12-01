/* ============================================================
   Série Suites CM2 — SHORT 01 : « Le compte à rebours » (micro continuer), 29/11/2026.
   Voix : manim/voix/cm2-suite-continuer-short.json (validée). La fusée compte en dixièmes de seconde : 1 ; 0,9 ; 0,8…
   Et après ? A (0,7 : on enlève un dixième). Commentaire : 100 000, 250 000, 400 000… et après ? Ceinture orange.
   ⭐ Carte à droite sous l'ardoise, Ti Margo petit à gauche pendant la question (filmSuiteS).
   ============================================================ */
/* La fusée sur son pas de tir : (x, yBas) = le bas des ailerons ; feu (0 → 1) allume les flammes ; T les fait danser doucement */
function fuseeC2(c,x,yBas,s=1,feu=0,T=0,lueur=0){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.ellipse(0,-170,110,200,0,0,7); c.fill(); }
  /* les flammes */
  if(feu>0){ const f=Math.min(1,feu), v=1+.08*Math.sin(T*9)+.05*Math.sin(T*13);
    c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(-30,0); c.quadraticCurveTo(-26,60*f*v,0,110*f*v); c.quadraticCurveTo(26,60*f*v,30,0); c.closePath(); c.fill();
    c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(-17,0); c.quadraticCurveTo(-14,40*f*v,0,70*f*v); c.quadraticCurveTo(14,40*f*v,17,0); c.closePath(); c.fill(); }
  /* la tuyère */
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-24,-18); c.lineTo(24,-18); c.lineTo(32,4); c.lineTo(-32,4); c.closePath(); c.fill(); c.stroke();
  /* les ailerons */
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4;
  for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*40,-110); c.lineTo(d*84,-10); c.lineTo(d*84,8); c.lineTo(d*40,-24); c.closePath(); c.fill(); c.stroke(); }
  /* le corps */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-18); c.lineTo(-44,-230); c.quadraticCurveTo(-40,-300,0,-340); c.quadraticCurveTo(40,-300,44,-230); c.lineTo(44,-18); c.closePath(); c.fill(); c.stroke();
  /* le nez rouge */
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-31,-282); c.quadraticCurveTo(-22,-318,0,-340); c.quadraticCurveTo(22,-318,31,-282); c.closePath(); c.fill();
  /* le hublot */
  c.fillStyle='#74c0fc'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.arc(0,-200,22,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-7,-207,7,4,-.6,0,7); c.fill();
  /* une bande bleue */
  c.fillStyle='#1c7ed6'; c.fillRect(-44,-110,88,16);
  c.restore(); }
/* La tour de lancement : (x, yBas), h la hauteur */
function tourC2(c,x,yBas,h){ c.strokeStyle='#adb5bd'; c.lineWidth=5;
  for(const d of [-18,18]){ c.beginPath(); c.moveTo(x+d,yBas); c.lineTo(x+d,yBas-h); c.stroke(); }
  c.lineWidth=3; for(let y=yBas;y>yBas-h+20;y-=40){ c.beginPath(); c.moveTo(x-18,y); c.lineTo(x+18,y-40); c.moveTo(x+18,y); c.lineTo(x-18,y-40); c.stroke(); }
  c.lineWidth=6; for(const y of [yBas-h*.35,yBas-h*.7]){ c.beginPath(); c.moveTo(x-18,y); c.lineTo(x-58,y); c.stroke(); } }
/* La fumée au sol (petits nuages qui grossissent doucement) */
function fumeeC2(c,x,y,u,T){ if(u<=0) return; c.fillStyle=`rgba(233,236,239,${.75*Math.min(1,u)})`;
  for(const [dx,r] of [[-90,26],[-50,34],[0,30],[50,34],[92,26]]){ c.beginPath(); c.arc(x+dx*(.7+.3*u),y-4+3*Math.sin(T*2+dx),r*(.6+.4*u),0,7); c.fill(); } }
/* L'écran du compte à rebours : le nombre en grand, « s » pour secondes */
function ecranC2(c,x,y,w,h,s,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-18,-h/2-18,w+36,h+36,30); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(-10,h/2,20,40); c.fillRect(-60,h/2+36,120,12);
  c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,24); c.fill(); c.stroke();
  c.fillStyle='#160b0b'; c.beginPath(); c.roundRect(-w/2+16,-h/2+16,w-32,h-32,14); c.fill();
  ecrire(c,'COMPTE À REBOURS',0,-h/2+42,24,'#ffa8a8');
  if(s){ c.font='800 100px "Segoe UI"'; const l=c.measureText(s).width, t=Math.min(h*.5,100*(w-130)/l), L=l*t/100;
    ecrire(c,s,-14,h*.1,t,'#ff6b6b'); ecrire(c,'s',-14+L/2+52,h*.16,54,'#ffa8a8'); }
  c.restore(); }

FILMS['continuer']=function(outils){
  const DUR={'00-accroche':9.13,'01-question':12.725,'01b-reponse':7.24,'02-commentaire':8.58,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tFus:m('00-accroche','fusée'), tDix:m('00-accroche','dixièmes'),
      tn:[m('00-accroche','Un'),m('00-accroche','zéro'),m('00-accroche','zéro',2)],
      tEt:m('01-question','Et'), tAp:m('01-question','après'),
      rEnl:m('01b-reponse','enlève'), rUn:m('01b-reponse','un'), r07:m('01b-reponse','zéro'), rDec:m('01b-reponse','Décollage'),
      cn:[m('02-commentaire','cent'),m('02-commentaire','deux'),m('02-commentaire','quatre')], cAp:m('02-commentaire','après'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XS=[180,420,660,900], YC=600, V=['1','0,9','0,8'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi du commentaire : 100 000, 250 000, 400 000… et après ? */
      const xs=[153,403,653,903], y=450;
      ['100'+NBSP+'000','250'+NBSP+'000','400'+NBSP+'000'].forEach((s,i)=>{ if(T>=k.cn[i]) carteN(c,s,xs[i],y,230,130,zoom(T,k.cn[i],.5)); });
      if(T>=k.cAp) carteN(c,'?',xs[3],y,230,130,zoom(T,k.cAp,.5),{trou:true,lueur:pulseS(T,k.cAp)});
      if(T>=S.com+.1) aGrandS(c,528,330,zoom(T,S.com+.1,.5),()=>{ c.fillStyle='#495057'; c.fillRect(428,330,200,12); fuseeC2(c,528,314,.72,0,T); });
      if(T>=k.cAp) ecrire(c,'Et après ?',528,595,64*zoom(T,k.cAp,.5),CRAIE.jaune);
      if(T>=k.cRep) for(const [x,y2] of [[150,620],[906,620],[150,200],[906,200]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    /* le pas de tir : la tour, la fusée, le sol */
    const feu=T>=k.rDec?douxE(entreE(T,k.rDec,k.rDec+.6)):0;
    if(T>=k.tFus){ const z=zoom(T,k.tFus,.5);
      aGrandS(c,820,400,z,()=>{ c.fillStyle='#495057'; c.fillRect(680,400,280,14); tourC2(c,935,400,290); fuseeC2(c,820,382,.9,.62*feu,T); fumeeC2(c,820,400,feu,T); }); }
    /* l'écran : le nombre dit */
    let s='', l=0;
    k.tn.forEach((t,i)=>{ if(T>=t){ s=V[i]; l=pulseS(T,t,t+.8); } });
    if(T>=k.tAp) s='?'; if(T>=k.r07){ s='0,7'; l=pulseS(T,k.r07,k.r07+1.5); }
    if(T>=k.tDix) ecranC2(c,320,230,420,250,s,zoom(T,k.tDix,.5),l);
    /* les cartes : 1 ; 0,9 ; 0,8 ; ? → 0,7 */
    k.tn.forEach((t,i)=>{ if(T>=t) carteN(c,V[i],XS[i],YC,190,100,zoom(T,t,.5)); });
    if(T>=k.tAp&&T<k.r07) carteN(c,'?',XS[3],YC,190,100,zoom(T,k.tAp,.5),{trou:true});
    if(T>=k.r07) carteN(c,'0,7',XS[3],YC,190,100,zoom(T,k.r07,.5),{coul:VERT,lueur:pulseS(T,k.r07)});
    for(let i=0;i<3;i++){ const t=k.rUn+i*.25;
      if(T>=t) arcS(c,XS[i],XS[i+1],YC-56,'−'+NBSP+'0,1',entreE(T,t,t+.4),i===2&&T>=k.r07?CRAIE.ok:CRAIE.jaune,40); }
    if(T>=k.rDec) for(const [x,y] of [[640,120],[1000,140],[560,400]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'Le compte à rebours', ceinture:2, dessiner,
    choix:['0,7','0,99','0,6'], bonne:0,
    phrase:S=>{ const k=temps(S); return [phraseE(`1${NBSP};${NBSP}0,9${NBSP};${NBSP}0,8… Et après${NBSP}?`,[k.tEt,k.tEt,k.tAp])]; },
    reponse:S=>{ const k=temps(S); return [phraseE(`0,8 − 0,1 = 0,7`,[k.rEnl,k.rEnl,k.rUn,k.r07,k.r07])]; },
    mini:S=>{ const k=temps(S); return [k.tn[2]+.9,`1 ; 0,9 ; 0,8…<br>puis 0,99 ?`,[['1  0,9  0,8','#ffd43b'],['?','#8ce99a']]]; } });
};
