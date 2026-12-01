/* ============================================================
   Série Suites CM1 — SHORT 03 : « Le thermomètre fou » (micro cm1 suite croissante / décroissante), 29/11/2026.
   Voix : manim/voix/cm1-suite-croissante-short.json (validée). Le thermomètre fait le yo-yo : 5 °C, 9, 7, 11.
   Cette suite est… B (ni l'une ni l'autre). Commentaire : invente une suite décroissante de 5 nombres. Ceinture jaune.
   ⭐ Le thermomètre à gauche, la courbe des températures à droite (même échelle), les cartes en bas, sous chaque point.
   ============================================================ */
/* Le thermomètre fou : tube de yH (haut) à yB (bas), bulbe sous yB ; temp = la hauteur du liquide (en °C) ; yT(t) = l'ordonnée de t °C.
   Il a deux yeux sur le bulbe qui roulent (fou), et une bouche en vague. */
function thermoC1(c,x,yH,yB,temp,yT,T=0,z=1,lueur=0){ if(z<=0) return; c.save(); const k=Math.min(1.12,z); c.translate(x,(yH+yB)/2); c.scale(k,k); c.translate(-x,-(yH+yB)/2);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-50,yT(temp)-30,100,yB-yT(temp)+110,40); c.fill(); }
  /* le tube */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.roundRect(x-30,yH,60,yB-yH+20,30); c.fill(); c.stroke();
  /* les graduations (tous les 1 °C, plus longues tous les 5 °C) */
  for(let t=0;t<=12;t++){ const y=yT(t); c.strokeStyle='#495057'; c.lineWidth=t%5?2:4; c.beginPath(); c.moveTo(x+30,y); c.lineTo(x+30+(t%5?12:24),y); c.stroke(); }
  /* le liquide */
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-16,yT(temp),32,yB-yT(temp)+30,14); c.fill();
  /* le bulbe et son visage */
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=5; c.beginPath(); c.arc(x,yB+46,58,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ const a=T*4*s; c.fillStyle='#fff'; c.beginPath(); c.arc(x+s*22,yB+34,16,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(x+s*22+Math.cos(a)*6,yB+34+Math.sin(a)*6,7,0,7); c.fill(); }
  c.strokeStyle='#fff'; c.lineWidth=4; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=12;i++){ const px=x-22+i*3.7, py=yB+68+3*Math.sin(i*1.3+T*6); i?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
  c.restore(); }
/* Un yo-yo suspendu à sa ficelle (x, yAttache) ; il descend et remonte (u de 0 à 1) */
function yoyoC1(c,x,y0,T,u=1){ if(u<=0) return; const y=y0+40+70*(.5+.5*Math.sin(T*3.2));
  c.globalAlpha=Math.min(1,u); c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y); c.stroke();
  c.fillStyle='#7048e8'; c.strokeStyle='#3b1f9e'; c.lineWidth=4; c.beginPath(); c.arc(x,y+28,30,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y+28,10,0,7); c.fill(); c.globalAlpha=1; }

FILMS['croissante']=function(outils){
  const DUR={'00-accroche':9.07,'01-question':15.8,'01b-reponse':8.345,'02-commentaire':6.615,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tTh:m('00-accroche','thermomètre'), tFou:m('00-accroche','fou'), tYo:m('00-accroche','yo-yo'),
      ta:[m('00-accroche','Cinq'),m('00-accroche','neuf'),m('00-accroche','sept'),m('00-accroche','onze')],
      q:[m('01-question','Cinq'),m('01-question','neuf'),m('01-question','sept'),m('01-question','onze')],
      qCette:m('01-question','Cette'), qSuite:m('01-question','suite'), qEst:m('01-question','est'),
      rCa:[1,2,3].map(n=>m('01b-reponse','ça',n)), rMo:m('01b-reponse','monte'), rDe:m('01b-reponse','descend'), rRe:m('01b-reponse','remonte'),
      rNi:m('01b-reponse','ni'), rCr:m('01b-reponse','croissante'), rNi2:m('01b-reponse','ni',2), rDec:m('01b-reponse','décroissante'),
      cInv:m('02-commentaire','invente'), cDec:m('02-commentaire','décroissante'), cCinq:m('02-commentaire','cinq'), cEcr:m('02-commentaire','Écris-la') };
    return K; };

  const TE=[5,9,7,11], YB=470, yT=t=>YB-t*34, XT=110, XP=[330,535,740,945], YC=630;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : invente une suite décroissante de 5 nombres */
      if(T>=k.cInv) ecrire(c,'Invente une suite',528,110,72*zoom(T,k.cInv,.5),CRAIE.blanc);
      if(T>=k.cDec) ecrire(c,'décroissante',528,200,80*zoom(T,k.cDec,.5),CRAIE.r0);
      if(T>=k.cCinq) ecrire(c,'de 5 nombres',528,290,64*zoom(T,k.cCinq,.5),CRAIE.jaune);
      const xs=[128,328,528,728,928], y=470;
      xs.forEach((x,i)=>{ const t=k.cCinq+.2+i*.15; if(T>=t) carteN(c,'?',x,y,140,120,zoom(T,t,.5),{trou:true}); });
      for(let i=0;i<4;i++) signeN(c,'>',(xs[i]+xs[i+1])/2,y,T,k.cCinq+.9+i*.12,CRAIE.r0,56);
      if(T>=k.cEcr){ ecrire(c,'?',528,620,72*zoom(T,k.cEcr,.5),CRAIE.jaune); for(const [x,y2] of [[120,620],[940,620]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x)); }
      return; }
    /* la température affichée : elle glisse d'une valeur à la suivante (comme un yo-yo) */
    let te=0; TE.forEach((v,i)=>{ const t=k.ta[i], p=i?TE[i-1]:0; if(T>=t-.35) te=p+(v-p)*douxE(entreE(T,t-.35,t+.2)); });
    if(T>=k.tTh){ const z=zoom(T,k.tTh,.5); thermoC1(c,XT,40,YB,T<k.ta[0]-.35?2+1.5*Math.sin(T*5):te,yT,T>=k.tFou?T:0,z);
      ecrire(c,'°C',XT,22,30,CRAIE.blanc); }
    /* la courbe : un point par température dite, relié au précédent ; des pointillés jusqu'au thermomètre */
    const seg=[[k.rMo,CRAIE.ok],[k.rDe,CRAIE.faux],[k.rRe,CRAIE.ok]];
    TE.forEach((v,i)=>{ const t=k.ta[i]; if(T<t) return; const x=XP[i], y=yT(v);
      if(T<S.r) pointilleS(c,XT+50,x-16,y,'rgba(255,255,255,.35)');
      if(i){ const u=douxE(entreE(T,t,t+.4)), x0=XP[i-1], y0=yT(TE[i-1]), [ts,coul]=seg[i-1], on=T>=ts&&T<S.com;
        c.strokeStyle=on?coul:CRAIE.jaune; c.lineWidth=on?12:8; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x-x0)*u,y0+(y-y0)*u); c.stroke();
        if(on){ const mx=(x0+x)/2, my=(y0+y)/2; const [dx,dy]=[[-60,-40],[-40,56],[-60,-40]][i-1]; ecrire(c,['monte','descend','remonte'][i-1],mx+dx,my+dy,40*zoom(T,ts,.5),coul); } }
      const lu=T>=S.q&&T<S.r?pulseS(T,k.q[i],k.q[i]+.8):pulseS(T,t,t+.8);
      if(lu>0){ c.fillStyle=`rgba(255,212,59,${.45*lu})`; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); }
      c.fillStyle=CRAIE.jaune; c.beginPath(); c.arc(x,y,17*zoom(T,t,.5),0,7); c.fill(); });
    if(T>=k.tYo&&T<S.q) yoyoC1(c,1015,30,T,entreE(T,k.tYo,k.tYo+.3));
    /* les cartes : 5 °C, 9 °C, 7 °C, 11 °C ; à la réponse, les signes < > < entre elles */
    TE.forEach((v,i)=>{ const t=k.ta[i]; if(T>=t) carteN(c,v+NBSP+'°C',XP[i],YC,145,90,zoom(T,t,.5),{lueur:T>=S.q&&T<S.r?pulseS(T,k.q[i],k.q[i]+.8):0}); });
    ['<','>','<'].forEach((s,i)=>signeN(c,s,(XP[i]+XP[i+1])/2,YC,T<S.com?T:-1,seg[i][0],seg[i][1],52));
    if(T>=k.rDec) for(const [x,y] of [[300,560],[1000,560],[650,40]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
  }

  return filmSuiteS(outils,{ DUR, titre:'Le thermomètre fou', ceinture:1, dessiner,
    choix:['croissante',`<span style="font-size:.82em">ni l'une ni l'autre</span>`,'décroissante'], bonne:1,
    phrase:S=>{ const k=temps(S); return [phraseE('5, 9, 7, 11. Cette suite est…',[...k.q,k.qCette,k.qSuite,k.qEst])]; },
    reponse:S=>{ const k=temps(S); return [phraseE('5 < 9 > 7 < 11',[k.rCa[0],k.rMo,k.rMo,k.rDe,k.rDe,k.rRe,k.rRe]),
      phraseE(`Ni croissante, ni${NBSP}décroissante${NBSP}!`,[k.rNi,k.rCr,k.rNi2])]; },
    mini:S=>{ const k=temps(S); return [k.ta[3]+.8,'5, 9, 7, 11…<br>croissante ?'+PARI,[['5 9 7 11','#ffd43b'],['?','#8ce99a']]]; } });
};
