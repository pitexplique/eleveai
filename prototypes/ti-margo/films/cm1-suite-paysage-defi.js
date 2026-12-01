/* ============================================================
   Série Suites CM1 — PAYSAGE 04 : « Randonnée au Piton des Neiges » (micro cm1_suite_defi), 29/11/2026.
   Voix : manim/voix/cm1-suite-defi-paysage.json (validée). Un panneau tous les 500 m (500, 1 000, 1 500 m), le refuge au loin :
   pour aller loin je compte les sauts, pour revenir au début je fais l'opération inverse.
   Questions : le 10e panneau → A (5 000 m) ; × 2 à chaque fois, le 3e est 36, le 1er ? → B (9 : 36 ÷ 2 = 18, 18 ÷ 2 = 9).
   Ceinture orange.
   ============================================================ */
FILMS['defi']=function(outils){
  const DUR={'00-accroche':8.69,'01-plus-loin':9.57,'02-astuce':6.995,'03-question':16.615,'03b-reponse':5.575,'04-question':17.395,'04b-reponse':7.115,'05-appris':7.36,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tRando:m('00-accroche','Randonnée'), tPiton:m('00-accroche','Piton'), tPan:m('00-accroche','panneau'), tCinq:m('00-accroche','cinq'), tRef:m('00-accroche','refuge'), tLoin:m('00-accroche','loin'),
      tn:[m('01-plus-loin','Cinq'),m('01-plus-loin','mille'),m('01-plus-loin','mille',2)], tPrem:m('01-plus-loin','premier'), tAj:m('01-plus-loin','ajoute'), tAj5:m('01-plus-loin','cinq',3),
      aLoin:m('02-astuce','loin'), aComp:m('02-astuce','compte'), aSauts:m('02-astuce','sauts'), aRev:m('02-astuce','revenir'), aDeb:m('02-astuce','début'), aInv:m('02-astuce','inverse'),
      q1:[m('03-question','Cinq'),m('03-question','mille'),m('03-question','mille',2)], q1Le:m('03-question','le'), q1Dix:m('03-question','dixième'), q1Pan:m('03-question','panneau'),
      r1Dix:m('03b-reponse','Dix'), r1Pan:m('03b-reponse','panneaux'), r1C:m('03b-reponse','cinq'), r1:m('03b-reponse','cinq',2),
      q2Mul:m('04-question','multiplie'), q2Deux:m('04-question','deux'), q2Tr:m('04-question','troisième'), q2_36:m('04-question','trente-six'), q2Prem:m('04-question','premier'),
      r2Div:m('04b-reponse','divise'), r2Deux:m('04b-reponse','deux'), r2Pour:m('04b-reponse','pour'), r2Rev:m('04b-reponse','revenir'),
      r2_36:m('04b-reponse','trente-six'), r2_18:m('04b-reponse','dix-huit'), r2_9:m('04b-reponse','neuf'),
      fSauts:m('05-appris','sauts'), fLoin:m('05-appris','loin'), fRev:m('05-appris','revenir'), fInv:m('05-appris',"l'inverse") };
    return K; };

  /* ---- les dessins de la randonnée ---- */
  /* Un panneau de randonnée : un poteau en bois, une planche en forme de flèche (vers la droite), le nombre au feutre.
     (x, yBas) = le pied du poteau ; trou → « ? » en pointillé ; vert → le nombre trouvé */
  function panneauC4(c,s,x,yBas,{h=250,w=200,z=1,lueur=0,trou=false,vert=false}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    const py=-h+48, ph=Math.max(60,w*.44);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.42*lueur})`; c.beginPath(); c.roundRect(-w/2-20,py-ph/2-20,w+52,ph+40,24); c.fill(); }
    c.fillStyle='#8a5a2b'; c.fillRect(-7,-h,14,h);
    const forme=()=>{ c.beginPath(); c.moveTo(-w/2,py-ph/2); c.lineTo(w/2,py-ph/2); c.lineTo(w/2+ph*.38,py); c.lineTo(w/2,py+ph/2); c.lineTo(-w/2,py+ph/2); c.closePath(); };
    if(trou){ c.fillStyle='rgba(255,255,255,.08)'; c.strokeStyle=CRAIE.jaune; c.lineWidth=5; c.setLineDash([10,8]); forme(); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,'?',0,py+3,ph*.75,CRAIE.jaune); }
    else { c.fillStyle=vert?'#d3f9d8':'#e9c46a'; c.strokeStyle=vert?VERT:'#8a5a2b'; c.lineWidth=5; forme(); c.fill(); c.stroke();
      if(s){ c.font='800 100px "Segoe UI"'; const l=c.measureText(s).width, t=Math.min(ph*.66,100*(w-34)/l); ecrire(c,s,0,py+2,t,vert?VERT:'#3b2a14'); } }
    c.restore(); }
  /* Le Piton des Neiges : un grand massif vert, le sommet brun ; un nuage doux */
  function pitonC4(c,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u);
    c.fillStyle='#2f6f3e'; c.beginPath(); c.moveTo(470,640); c.lineTo(640,380); c.lineTo(800,210); c.lineTo(900,150); c.lineTo(1000,220); c.lineTo(1170,400); c.lineTo(1170,640); c.closePath(); c.fill();
    c.fillStyle='#3c8a4e'; c.beginPath(); c.moveTo(560,640); c.lineTo(720,360); c.lineTo(900,150); c.lineTo(820,400); c.lineTo(760,640); c.closePath(); c.fill();
    c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(840,186); c.lineTo(900,150); c.lineTo(958,192); c.lineTo(930,206); c.lineTo(900,190); c.lineTo(868,208); c.closePath(); c.fill();
    nuageS(c,1060,120,1.1); c.restore(); }
  /* Le refuge : une petite case blanche au toit rouge */
  function refugeC4(c,x,y,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,-24,70,0,7); c.fill(); }
    c.fillStyle='#f8f9fa'; c.fillRect(-40,-44,80,44); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-52,-42); c.lineTo(0,-82); c.lineTo(52,-42); c.closePath(); c.fill();
    c.fillStyle='#8a5a2b'; c.fillRect(-10,-28,20,28); c.fillStyle='#74c0fc'; c.fillRect(16,-34,16,14); c.restore(); }

  const XP=[60,330,600], SOL=600, NM=['500'+NBSP+'m','1'+NBSP+'000'+NBSP+'m','1'+NBSP+'500'+NBSP+'m'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : compter les sauts pour aller loin ; l'inverse pour revenir */
      const xs=[180,450,720];
      if(T>=S.ap+.1){ ['500','1'+NBSP+'000','1'+NBSP+'500'].forEach((s,i)=>carteN(c,s,xs[i],260,190,96,zoom(T,S.ap+.1+i*.12,.5)));
        ecrire(c,'…',900,268,70*zoom(T,S.ap+.5,.5),CRAIE.blanc); }
      for(let i=0;i<2;i++){ const t=k.fSauts+i*.25; if(T<t) continue; arcS(c,xs[i],xs[i+1],206,'+500',entreE(T,t,t+.4),CRAIE.jaune,40); etiquette(c,String(i+1),(xs[i]+xs[i+1])/2,260,T,t+.3,CRAIE.blanc,34); }
      if(T>=k.fLoin) ecrire(c,'je compte les sauts',450,370,44*zoom(T,k.fLoin,.5),CRAIE.jaune);
      if(T>=k.fRev){ ['9','18','36'].forEach((s,i)=>carteN(c,s,xs[i],560,190,96,zoom(T,k.fRev+i*.12,.5)));
        for(let i=0;i<2;i++) arcS(c,xs[i],xs[i+1],506,'×2',entreE(T,k.fRev+.3+i*.15,k.fRev+.7+i*.15),CRAIE.jaune,44);
        for(let i=0;i<2;i++){ const t=k.fInv+i*.3; if(T>=t) flecheN(c,xs[2-i]-100,xs[1-i]+100,672,'÷2',entreE(T,t,t+.4),CRAIE.ok,40); } }
      if(T>=k.fInv) ecrire(c,"l'inverse",960,560,52*zoom(T,k.fInv,.5),CRAIE.ok);
      return; }
    if(T>=S.q2){ /* question 2 : × 2 à chaque fois ; le 3e est 36 ; le 1er ? */
      const xs=[20,220,420], yb=560;
      const pl=[[T<k.r2_9,'9',k.r2_9],[T<k.r2_18,'18',k.r2_18],[false,'36',k.q2_36]];
      xs.forEach((x,i)=>{ const [trou,s,t]=pl[i], t0=i===2?k.q2Tr:S.q2+.3+i*.12; if(T<t0) return;
        panneauC4(c,trou?'':s,x,yb,{h:230,w:150,z:i===2&&T>=t?zoom(T,t,.5):zoom(T,t0,.5),trou:i<2&&trou||(i===2&&T<t),vert:i===0&&!trou,lueur:i===0&&!trou?pulseS(T,t):(i===2?pulseS(T,k.q2_36,k.q2_36+1):0)});
        rangS(c,i+1,x,605,T,i===2?k.q2Tr:(i===0?k.q2Prem:S.q2+.3),i===0&&T>=k.q2Prem?CRAIE.jaune:CRAIE.blanc,44); });
      for(let i=0;i<2;i++){ const t=k.q2Mul+i*.3; if(T>=t) arcS(c,xs[i],xs[i+1],284,'×2',entreE(T,t,t+.4),CRAIE.jaune,50); }
      for(let i=0;i<2;i++){ const t=i?k.r2_18+.2:k.r2Div; if(T>=t) flecheN(c,xs[2-i]-40,xs[1-i]+40,680,'÷2',entreE(T,t,t+.4),CRAIE.ok,40); }
      return; }
    if(T>=S.q1){ /* question 1 : 500, 1 000, 1 500… le 10e panneau ? — 10 petits poteaux le long du sentier */
      const xc=[-38,100,238], yc=140, NQ=['500','1'+NBSP+'000','1'+NBSP+'500'];
      k.q1.forEach((t,i)=>{ if(T>=t) carteN(c,NQ[i],xc[i],yc,128,86,zoom(T,t,.5)); });
      if(T>=k.q1[2]+.3) ecrire(c,'…',345,yc+8,60,CRAIE.blanc);
      if(T>=k.q1Dix&&T<k.r1) carteN(c,'?',455,yc,130,86,zoom(T,k.q1Dix,.5),{trou:true});
      if(T>=k.r1) carteN(c,'5'+NBSP+'000',455,yc,130,86,zoom(T,k.r1,.5),{coul:VERT,lueur:pulseS(T,k.r1)});
      const yS=x=>590-(x+90)*.36;
      cheminS(c,[[-110,yS(-110)],[520,yS(520)]],30);
      for(let i=0;i<10;i++){ const x=-75+i*64, y=yS(x), t0=S.q1+.3+i*.08; if(T<t0) continue;
        const dix=i===9, l=dix?pulseS(T,k.q1Dix,k.q1Dix+1.4)+(T>=k.r1?pulseS(T,k.r1):0):(T>=S.r1?pulseS(T,k.r1Dix+i*.12,k.r1Dix+i*.12+.5):0);
        if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.arc(x,y-50,32,0,7); c.fill(); }
        c.fillStyle='#8a5a2b'; c.fillRect(x-5,y-80,10,80); c.fillStyle=dix&&T>=k.r1?'#d3f9d8':'#e9c46a'; c.beginPath(); c.roundRect(x-22,y-84,44,28,6); c.fill();
        if(dix&&T>=k.q1Dix) rangS(c,10,x,y+34,T,k.q1Dix,CRAIE.jaune,36);
        else if(T>=S.r1) rangS(c,i+1,x,y+34,T,k.r1Dix+i*.12,CRAIE.blanc,32); }
      if(T>=k.r1C) ecrire(c,`10 × 500${NBSP}m = 5${NBSP}000${NBSP}m`,215,680,46*zoom(T,k.r1C,.5),CRAIE.ok);
      return; }
    /* l'accroche, plus loin, l'astuce : le Piton des Neiges, le sentier, les panneaux, le refuge au loin */
    pitonC4(c,entreE(T,k.tPiton-.4,k.tPiton+.4));
    if(T>=k.tRef) refugeC4(c,900,232,zoom(T,k.tRef,.5),T<S.c1?pulseS(T,k.tLoin):0);
    c.fillStyle='#6b4a2b'; c.fillRect(-110,SOL,1280,14);
    cheminS(c,[[-110,SOL-4],[700,SOL-4],[830,440],[880,250]],22);
    if(T>=k.tCinq) ecrire(c,`un panneau tous les 500${NBSP}m`,400,64,54*zoom(T,k.tCinq,.5),CRAIE.jaune);
    XP.forEach((x,i)=>{ const t0=k.tPan+i*.15; if(T<t0) return; const plein=T>=k.tn[i];
      const l=plein&&T<k.tn[i]+.8?pulseS(T,k.tn[i]):(i===0&&T>=k.tPrem&&T<S.c2?pulseS(T,k.tPrem,k.tPrem+1.8):0);
      panneauC4(c,plein?NM[i]:'',x,SOL,{z:zoom(T,t0,.4),trou:!plein,lueur:l}); });
    if(T>=k.tPrem&&T<S.c2) rangS(c,1,XP[0],SOL+50,T,k.tPrem,CRAIE.jaune,46);
    for(let i=0;i<2;i++){ const t=k.tAj+i*.3; if(T<t) continue; arcS(c,XP[i],XP[i+1],292,'+500',entreE(T,t,t+.4),CRAIE.jaune,60);
      if(T>=k.aSauts) etiquette(c,String(i+1),(XP[i]+XP[i+1])/2,300,T,k.aSauts+i*.25,CRAIE.blanc,34); }
    if(T>=k.aLoin){ c.fillStyle=CRAIE.jaune; for(let i=0;i<4;i++){ if(T>=k.aLoin+i*.15){ c.beginPath(); c.arc(700+i*45,SOL-30-i*40,7,0,7); c.fill(); } } }
    if(T>=k.aRev){ flecheN(c,XP[1]-20,XP[0]+20,SOL+46,'',entreE(T,k.aRev,k.aRev+.5),CRAIE.ok,40);
      if(T>=k.aInv) ecrire(c,`−500${NBSP}: l'inverse`,XP[0]+135,SOL+92,44*zoom(T,k.aInv,.5),CRAIE.ok); }
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Randonnée au Piton des Neiges', ceinture:2, dessiner,
    mini:'500, 1 000, 1 500…<br>le 10<sup>e</sup> : 4 500 ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tn[2]+.9,
    geste:(g,T,S)=>{ const k=temps(S); if(T>=k.tRef&&T<S.c1){ g.montre(); return true; } return false; },
    questions:[
      { choix:['5'+NBSP+'000','1'+NBSP+'000','4'+NBSP+'500'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE(`500, 1${NBSP}000, 1${NBSP}500…`,k.q1),phraseE(`le 10e panneau${NBSP}?`,[k.q1Le,k.q1Dix,k.q1Pan])]; },
        reponse:S=>{ const k=temps(S); return [phraseE(`10 × 500${NBSP}m =${NBSP}5${NBSP}000${NBSP}m`,[k.r1Dix,k.r1Pan,k.r1C,k.r1])]; } },
      { choix:['18','9','32'], bonne:1,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE(`×${NBSP}2 à chaque fois`,[k.q2Deux,m('04-question','à'),m('04-question','chaque'),m('04-question','fois')]),
          phraseE(`3e${NBSP}: 36. 1er${NBSP}?`,[k.q2Tr,k.q2_36,k.q2Prem])]; },
        reponse:S=>{ const k=temps(S); return [phraseE(`÷${NBSP}2 pour revenir`,[k.r2Deux,k.r2Pour,k.r2Rev]),phraseE('36 → 18 → 9',[k.r2_36,k.r2_36,k.r2_18,k.r2_18,k.r2_9])]; } } ] });
};
