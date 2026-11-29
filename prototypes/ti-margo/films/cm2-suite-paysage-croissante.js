/* ============================================================
   Série Suites CM2 — PAYSAGE 03 : « Croissante ou décroissante ? » (micro cm2_suite_croissante_decroissante), 29/11/2026.
   Voix : manim/voix/cm2-suite-croissante-paysage.json (validée). Les chronos au 100 m : 15,2 s ; 14,8 ; 14,5
   (décroissante, et pourtant de plus en plus vite !). Croissante : chaque nombre plus grand que le précédent ; une seule
   descente, et elle ne l'est plus (des barres, sans nombre).
   Questions : 0,5 ; 0,45 ; 0,4 ; 0,35 → B (décroissante) ; 3,9 ; 3,99 ; 4 ; 4,1 → A (croissante). Ceinture orange.
   « Ce que tu as appris » : comparer chiffre par chiffre après la virgule (0,50 et 0,45), puis chaque nombre au précédent.
   ============================================================ */
FILMS['croissante']=function(outils){
  const DUR={'00-accroche':10.28,'01-decroissante':7.1,'02-regle':7.905,'03-question':19.805,'03b-reponse':9.58,'04-question':18.65,'04b-reponse':9.14,'05-appris':8.78,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tCent:m('00-accroche','cent'), tc:[m('00-accroche','quinze'),m('00-accroche','quatorze'),m('00-accroche','quatorze',2)], tProg:m('00-accroche','progresse'),
      tDesc:m('01-decroissante','descendent'), tDecr:m('01-decroissante','décroissante'), tPour:m('01-decroissante','pourtant'), tVite:m('01-decroissante','vite'),
      tCr:m('02-regle','Croissante'), tGrand:m('02-regle','grand'), tPrec:m('02-regle','précédent'), tDescente:m('02-regle','descente'), tNest:m('02-regle',"n'est"), tPlusCr:m('02-regle','croissante',2),
      q1:[m('03-question','Zéro'),m('03-question','zéro',2),m('03-question','zéro',3),m('03-question','zéro',4)],
      r1Z:m('03b-reponse','Zéro'), r1P:m('03b-reponse','petit'), r1Z2:m('03b-reponse','zéro',2), r1B:m('03b-reponse','baisse'), r1D:m('03b-reponse','décroissante'),
      q2:[m('04-question','Trois'),m('04-question','trois',2),m('04-question','quatre'),m('04-question','quatre',2)],
      r2T:m('04b-reponse','Trois'), r2Des:m('04b-reponse','dessous'), r2Q:m('04b-reponse','quatre'), r2M:m('04b-reponse','monte'), r2C:m('04b-reponse','croissante'),
      aCh:m('05-appris','chiffre'), aCh2:m('05-appris','chiffre',2), aVir:m('05-appris','virgule'), aComp:m('05-appris','compare'), aPrec:m('05-appris','précédent') };
    return K; };

  /* ---- les dessins propres à ce film (préfixe C2C) ---- */
  /* un chronomètre : le cadran, le bouton, l'écran où s'écrit le temps */
  function chronoC2C(c,x,y,r,txt,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,r*1.25,0,7); c.fill(); }
    c.fillStyle='#868e96'; c.fillRect(-r*.16,-r*1.22,r*.32,r*.26); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-r*.28,-r*1.36,r*.56,r*.2,6); c.fill();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=r*.12; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let i=0;i<12;i++){ const a=i*Math.PI/6; c.beginPath(); c.moveTo(Math.cos(a)*r*.78,Math.sin(a)*r*.78); c.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.9); c.stroke(); }
    c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(-r*.72,-r*.3,r*1.44,r*.6,10); c.fill();
    if(txt){ c.font='800 100px "Segoe UI"'; const l=c.measureText(txt).width; ecrire(c,txt,0,3,Math.min(r*.42,100*r*1.3/l),CRAIE.ok); }
    c.restore(); }
  /* la piste : couloirs rouges, lignes blanches, « 100 m » peint au départ */
  function pisteC2C(c,y,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u); c.fillStyle='#c2255c'; c.fillRect(-110,y,1280,90);
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; for(const yy of [y,y+45,y+90]){ c.beginPath(); c.moveTo(-110,yy); c.lineTo(1170,yy); c.stroke(); }
    c.fillStyle='#f8f9fa'; c.fillRect(1040,y,10,90); c.globalAlpha=1; }
  /* une grande flèche droite de (x1, y1) à (x2, y2), tracée de u = 0 à 1 */
  function flecheC2C(c,x1,y1,x2,y2,coul,u){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1);
    c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x,y); c.stroke();
    if(u>=1){ c.beginPath(); c.moveTo(x2+Math.cos(a)*14,y2+Math.sin(a)*14); c.lineTo(x2-Math.cos(a-.5)*40,y2-Math.sin(a-.5)*40); c.lineTo(x2-Math.cos(a+.5)*40,y2-Math.sin(a+.5)*40); c.closePath(); c.fill(); } }

  const XC=[230,528,826], TC=['15,2 s','14,8 s','14,5 s'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : 0,50 et 0,45 chiffre par chiffre ; puis chaque nombre au précédent */
      const X0=230, PX=[0,46,92,160], L1=['0',',','5','0'], L2=['0',',','4','5'];
      if(T>=S.ap+.3){ const z=zoom(T,S.ap+.3,.5);
        if(T>=k.aCh){ const l=T>=k.aVir?1:pulseS(T,k.aCh); c.fillStyle=`rgba(255,212,59,${.3*Math.max(.6,l)})`; c.beginPath(); c.roundRect(X0+PX[2]-34,150,68,200,14); c.fill(); }
        L1.forEach((s,j)=>ecrire(c,s,X0+PX[j],200,84*z,j===3?CRAIE.gris:(j===2&&T>=k.aVir?CRAIE.ok:CRAIE.blanc)));
        L2.forEach((s,j)=>ecrire(c,s,X0+PX[j],300,84*z,j===2&&T>=k.aVir?CRAIE.faux:CRAIE.blanc)); }
      if(T>=k.aVir) ecrire(c,'0,5 > 0,45',790,250,72*zoom(T,k.aVir,.5),CRAIE.ok);
      if(T>=k.aComp){ const xs=[200,420,640,860], N=['3,9','3,99','4','4,1'];
        N.forEach((s,i)=>carteN(c,s,xs[i],540,140,96,zoom(T,k.aComp+i*.12,.5)));
        for(let i=0;i<3;i++) signeN(c,'<',(xs[i]+xs[i+1])/2,540,T,k.aComp+.5+i*.3,CRAIE.jaune,64);
        if(T>=k.aPrec) for(let i=0;i<3;i++) if(T>=k.aPrec+i*.2) ecrire(c,'✓',(xs[i]+xs[i+1])/2,640,56*zoom(T,k.aPrec+i*.2,.5),CRAIE.ok); }
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q){ /* les questions : 4 cartes, une barre au-dessus de chacune ; les signes à la réponse (x < 520) */
      const xs=[-25,125,275,425], y=470, B=360;
      const N=q===1?['0,5','0,45','0,4','0,35']:['3,9','3,99','4','4,1'], H=q===1?[200,180,160,140]:[120,147,150,180], tq=q===1?k.q1:k.q2;
      tq.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,124,90,zoom(T,t,.5)); barreN(c,xs[i],B,70,H[i],COUL_CUBE[i],zoom(T,t,.5)); });
      if(q===1){ const ts=[k.r1P,k.r1B,k.r1B+.3]; for(let i=0;i<3;i++) signeN(c,'>',(xs[i]+xs[i+1])/2,560,T,ts[i],CRAIE.jaune,60);
        if(T>=k.r1Z) ecrire(c,'0,45 < 0,5',200,650,60*zoom(T,k.r1Z,.5),CRAIE.blanc);
        if(T>=k.r1D) flecheC2C(c,-60,60,450,150,CRAIE.faux,entreE(T,k.r1D,k.r1D+.5)); }
      else { const ts=[k.r2M,k.r2Des,k.r2M+.3]; for(let i=0;i<3;i++) signeN(c,'<',(xs[i]+xs[i+1])/2,560,T,ts[i],CRAIE.jaune,60);
        if(T>=k.r2T) ecrire(c,'3,99 < 4',200,650,60*zoom(T,k.r2T,.5),CRAIE.blanc);
        if(T>=k.r2C) flecheC2C(c,-40,200,450,90,CRAIE.ok,entreE(T,k.r2C,k.r2C+.5)); }
      return; }
    if(T>=S.c2){ /* croissante : chaque barre plus haute que la précédente ; une descente, et elle ne l'est plus */
      const xs=[250,470,690,910], SOL=520, H=[110,170,230,290], dz=douxE(entreE(T,k.tDescente,k.tDescente+.6)), h2=230-150*dz;
      xs.forEach((x,i)=>{ const t0=S.c2+.1+i*.2; if(T<t0) return; barreN(c,x,SOL,110,i===2?h2:H[i],i===2&&dz>0?'#ff8787':COUL_CUBE[i],zoom(T,t0,.5),i===2?pulseS(T,k.tDescente,k.tDescente+1.2):0); });
      for(let i=0;i<3;i++){ const rouge=i===1&&dz>.5; signeN(c,rouge?'>':'<',(xs[i]+xs[i+1])/2,600,T,k.tGrand+i*.25,rouge?CRAIE.faux:CRAIE.jaune,64); }
      if(T<k.tNest){ if(T>=k.tCr) ecrire(c,'croissante',528,100,70*zoom(T,k.tCr,.5),CRAIE.ok); }
      else barreS(c,'croissante',528,100,70,entreE(T,k.tPlusCr,k.tPlusCr+.5));
      return; }
    /* l'accroche et les temps qui descendent : la piste, les trois chronos */
    pisteC2C(c,590,entreE(T,S.finTitre,S.finTitre+.5));
    if(T>=k.tCent) ecrire(c,'100 m',120,635,56*zoom(T,k.tCent,.5),CRAIE.blanc);
    XC.forEach((x,i)=>{ const t=k.tc[i]; if(T>=t-.3) chronoC2C(c,x,300,110,T>=t?TC[i]:'',zoom(T,t-.3,.4),pulseS(T,t,t+1)); });
    if(T>=S.c1){ for(let i=0;i<2;i++) signeN(c,'>',(XC[i]+XC[i+1])/2,300,T,k.tDesc+i*.25,CRAIE.jaune,72);
      if(T>=k.tDecr) ecrire(c,'décroissante',528,490,64*zoom(T,k.tDecr,.5),CRAIE.faux); }
    if(T>=k.tVite){ ecrire(c,'de plus en plus vite !',528,90,62*zoom(T,k.tVite,.5),CRAIE.ok);
      const xr=200+700*douxE(entreE(T,k.tVite,k.tVite+1.4)); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=5; c.lineCap='round';
      for(let j=0;j<3;j++){ c.beginPath(); c.moveTo(xr-150-j*20,612+j*18); c.lineTo(xr-70,612+j*18); c.stroke(); }
      chaussureS(c,xr,665,1,'#4dabf7',1); }
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Croissante ou décroissante ?', ceinture:2, dessiner,
    mini:'0,5 ; 0,45 ; 0,4…<br>croissante ?',
    tMini:S=>temps(S).tc[2]+1,
    questions:[
      { choix:['<span class="moyen">croissante</span>','<span class="moyen">décroissante</span>',`<span class="long">ni l'une<br>ni l'autre</span>`], bonne:1,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`0,5${NBSP}; 0,45${NBSP}; 0,4${NBSP}; 0,35. Cette suite est…`,[...k.q1,m('03-question','Cette'),m('03-question','suite'),m('03-question','est')])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('0,45 < 0,5',[k.r1Z,k.r1P,k.r1Z2]),phraseE('décroissante',[k.r1D])]; } },
      { choix:['<span class="moyen">croissante</span>','<span class="moyen">décroissante</span>',`<span class="long">ni l'une<br>ni l'autre</span>`], bonne:0,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`3,9${NBSP}; 3,99${NBSP}; 4${NBSP}; 4,1. Cette suite est…`,[...k.q2,m('04-question','Cette'),m('04-question','suite'),m('04-question','est')])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('3,99 < 4',[k.r2T,k.r2Des,k.r2Q]),phraseE('croissante',[k.r2C])]; } } ] });
};
