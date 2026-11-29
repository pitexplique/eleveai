/* ============================================================
   Série Suites CM2 — PAYSAGE 01 : « Continuer une suite » (micro cm2_suite_continuer), 29/11/2026.
   Voix : manim/voix/cm2-suite-continuer-paysage.json (validée). Le saut en longueur : 2,25 ; 2,5 ; 2,75 m (+ 0,25) → 3 m,
   les marques dans le sable. En reculant : les plots de la piste d'élan 10 ; 9,5 ; 9 ; 8,5 (− 0,5).
   Questions : 1,25 ; 1,5 ; 1,75… → C (2, pas « 1,100 ») ; 2 000 000 ; 1 800 000 ; 1 600 000… → B (1 400 000). Ceinture orange.
   Relit films/cm2-suite-paysage.js (filmSuiteCE2P, nbF) ; aucun fichier socle n'est modifié.
   ============================================================ */
FILMS['continuer']=function(outils){
  const DUR={'00-accroche':7.855,'01-avancer':11.28,'02-reculer':9.355,'03-question':17.25,'03b-reponse':8.69,'04-question':18.57,'04b-reponse':6.28,'05-appris':7.655,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tSaut:m('00-accroche','saut'), tEssai:m('00-accroche','essai'), tSaute:m('00-accroche','saute'), tQuart:m('00-accroche','quart'),
      tc:[m('01-avancer','Deux'),m('01-avancer','deux',2),m('01-avancer','deux',3)], tAj:m('01-avancer','zéro'), tEns:m('01-avancer','Ensuite'), t3:m('01-avancer','trois'),
      tRec:m('02-reculer','reculant'), tr:[m('02-reculer','Dix'),m('02-reculer','neuf'),m('02-reculer','neuf',2),m('02-reculer','huit')], tEnl:m('02-reculer','zéro'),
      q1:[m('03-question','Un'),m('03-question','un',2),m('03-question','un',3)], q1Ap:m('03-question','après'),
      r1Un:m('03b-reponse','Un'), r1Plus:m('03b-reponse','plus'), r1Z:m('03b-reponse','zéro'), r1:m('03b-reponse','deux'), r1Pas:m('03b-reponse','Pas'), r1Cent:m('03b-reponse','cent'),
      q2:[m('04-question','Deux'),m('04-question','un'),m('04-question','un',2)], q2Ap:m('04-question','après'),
      r2En:m('04b-reponse','enlève'), r2Deux:m('04b-reponse','deux'), r2:m('04b-reponse','un'),
      aEc:m('05-appris',"l'écart"), aDec:m('05-appris','décimaux'), aMil:m('05-appris','millions'), aAtt:m('05-appris','Attention'), aUni:m('05-appris',"l'unité") };
    return K; };

  /* ---- les dessins propres à ce film (préfixe C2P) ---- */
  /* le bac à sable et la planche d'appel ; le ruban gradué sous le sable */
  function sableC2P(c,x1,x2,y,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u);
    c.fillStyle='#e9c46a'; c.strokeStyle='#b08950'; c.lineWidth=4; c.beginPath(); c.roundRect(x1,y,x2-x1,52,14); c.fill(); c.stroke();
    c.fillStyle='rgba(176,137,80,.45)'; for(let k=0;k<26;k++){ const x=x1+30+((k*97)%(x2-x1-60)), yy=y+12+((k*37)%30); c.beginPath(); c.arc(x,yy,3,0,7); c.fill(); }
    c.fillStyle='#f8f9fa'; c.fillRect(x1-74,y+2,62,18); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x1-74,y+2,62,18);
    c.fillStyle='#c2255c'; c.fillRect(x1-250,y+2,176,18);
    c.globalAlpha=1; }
  function rubanC2P(c,x1,x2,y,u=1){ if(u<=0) return; c.globalAlpha=Math.min(1,u); c.fillStyle='#ffd43b'; c.fillRect(x1,y,x2-x1,20);
    c.strokeStyle='#343a40'; c.lineWidth=2; for(let x=x1+11,k=0;x<x2;x+=22,k++){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+(k%5===4?16:8)); c.stroke(); } c.globalAlpha=1; }
  /* le saut : une courbe en pointillé de la planche (x0) à la marque (x1), tracée de u = 0 à 1 */
  function sautC2P(c,x0,x1,y,h,coul,u){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,10]); c.beginPath();
    for(let i=0;i<=30*u;i++){ const v=i/30, x=x0+(x1-x0)*v, yy=y-h*4*v*(1-v); i?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); c.setLineDash([]); }
  /* la marque dans le sable : deux empreintes et un petit fanion de la couleur de l'essai */
  function marqueC2P(c,x,y,coul,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-30,46,56,0,0,7); c.fill(); }
    c.fillStyle='rgba(110,75,40,.75)'; c.beginPath(); c.ellipse(-12,14,9,15,-.2,0,7); c.fill(); c.beginPath(); c.ellipse(12,16,9,15,.2,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(0,10); c.lineTo(0,-78); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(0,-78); c.lineTo(42,-64); c.lineTo(0,-50); c.closePath(); c.fill();
    c.restore(); }
  /* un plot de la piste d'élan */
  function plotC2P(c,x,yBas,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-50,62,70,0,0,7); c.fill(); }
    c.fillStyle='#f76707'; c.strokeStyle='#a33e00'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,0); c.lineTo(-12,-104); c.lineTo(12,-104); c.lineTo(40,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-27,-48); c.lineTo(-19,-76); c.lineTo(19,-76); c.lineTo(27,-48); c.closePath(); c.fill();
    c.fillStyle='#a33e00'; c.fillRect(-50,-6,100,10); c.restore(); }

  const XM=[250,470,690,910], COUL_M=['#4dabf7','#ff922b','#69db7c','#f06595'], YS=390, YC=630;
  const M=['2,25','2,5','2,75','3'];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : l'écart avec des décimaux, avec des millions ; attention en passant l'unité */
      const x1=[260,560,860];
      ['1,5','1,75','2'].forEach((s,i)=>{ if(T>=k.aEc+i*.15) carteN(c,s,x1[i],260,180,96,zoom(T,k.aEc+i*.15,.5),i===2&&T>=k.aUni?{coul:VERT,lueur:pulseS(T,k.aUni)}:{}); });
      for(let i=0;i<2;i++){ const t=k.aDec+i*.25; if(T>=t) arcS(c,x1[i],x1[i+1],206,'+ 0,25',entreE(T,t,t+.4),CRAIE.jaune,36); }
      if(T>=k.aMil){ carteN(c,nbF(2000000),300,430,340,96,zoom(T,k.aMil,.5)); carteN(c,nbF(1800000),800,430,340,96,zoom(T,k.aMil+.2,.5));
        flecheN(c,480,620,430,'',entreE(T,k.aMil+.3,k.aMil+.7),CRAIE.jaune); if(T>=k.aMil+.5) ecrire(c,'− 200'+NBSP+'000',550,358,38*zoom(T,k.aMil+.5,.5),CRAIE.jaune); }
      if(T>=k.aAtt){ ecrire(c,'1,75 + 0,25 = 2',380,610,58*zoom(T,k.aAtt,.5),CRAIE.ok);
        if(T>=k.aUni){ barreS(c,'1,100',840,610,58,entreE(T,k.aUni,k.aUni+.5)); } }
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q===1){ /* question 1 : 1,25 ; 1,5 ; 1,75… le sable et ses marques au-dessus des cartes (x < 520) */
      const xs=[-20,130,280,430], y=470, N=['1,25','1,5','1,75'];
      sableC2P(c,-60,500,250,zoom(T,S.q1+.3,.5));
      k.q1.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,130,90,zoom(T,t,.5)); marqueC2P(c,xs[i],272,COUL_M[i],zoom(T,t,.5)); });
      if(T>=k.q1Ap&&T<k.r1) carteN(c,'?',xs[3],y,130,90,zoom(T,k.q1Ap,.5),{trou:true});
      if(T>=k.r1){ carteN(c,'2',xs[3],y,130,90,zoom(T,k.r1,.5),{coul:VERT,lueur:pulseS(T,k.r1)}); marqueC2P(c,xs[3],272,COUL_M[3],zoom(T,k.r1,.5),pulseS(T,k.r1)); }
      for(let i=0;i<3;i++){ const t=i<2?S.r1+.5+i*.3:k.r1Z; if(T>=t) arcS(c,xs[i],xs[i+1],420,'+ 0,25',entreE(T,t,t+.4),i===2&&T>=k.r1?CRAIE.ok:CRAIE.jaune,30); }
      if(T>=k.r1Pas) barreS(c,'1,100',xs[3]-10,600,54,entreE(T,k.r1Cent,k.r1Cent+.5));
      return; }
    if(q===2){ /* question 2 : les millions, en colonne (x < 520) */
      const x=70, ys=[150,255,360,465], N=[2000000,1800000,1600000];
      k.q2.forEach((t,i)=>{ if(T>=t) carteN(c,nbF(N[i]),x,ys[i],300,84,zoom(T,t,.5)); });
      if(T>=k.q2Ap&&T<k.r2) carteN(c,'?',x,ys[3],300,84,zoom(T,k.q2Ap,.5),{trou:true});
      if(T>=k.r2) carteN(c,nbF(1400000),x,ys[3],300,84,zoom(T,k.r2,.5),{coul:VERT,lueur:pulseS(T,k.r2)});
      for(let i=0;i<3;i++){ const t=k.r2Deux+i*.3; if(T<t) continue; const u=entreE(T,t,t+.4), y1=ys[i]+30, y2=ys[i+1]-30, coul=i===2&&T>=k.r2?CRAIE.ok:CRAIE.jaune;
        c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(245,y1); c.lineTo(245,y1+(y2-y1)*u); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(245,y2+6); c.lineTo(233,y2-10); c.lineTo(257,y2-10); c.closePath(); c.fill(); ecrire(c,'− 200'+NBSP+'000',265,(y1+y2)/2,40,coul,'left'); } }
      return; }
    if(T>=S.c2){ /* en reculant : les plots de la piste d'élan, 10 ; 9,5 ; 9 ; 8,5 (− 0,5) */
      const xs=[170,390,610,830], N=['10','9,5','9','8,5'];
      if(T>=S.c2-.2){ c.fillStyle='#c2255c'; c.fillRect(-60,470,1130,34); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; c.beginPath(); c.moveTo(-60,487); c.lineTo(1070,487); c.stroke();
        sableC2P(c,1070,1240,452,1); }
      xs.forEach((x,i)=>{ const t=k.tr[i]; if(T>=k.tRec+i*.15) plotC2P(c,x,478,zoom(T,k.tRec+i*.15,.4),pulseS(T,t,t+.9));
        if(T>=t) carteN(c,N[i]+NBSP+'m',x,650,170,90,zoom(T,t,.5)); });
      for(let i=0;i<3;i++){ const t=k.tEnl+i*.3; if(T>=t) arcS(c,xs[i],xs[i+1],598,'− 0,5',entreE(T,t,t+.4),CRAIE.jaune,34); }
      return; }
    /* l'accroche et les sauts : le bac à sable, le ruban, les marques 2,25 ; 2,5 ; 2,75 ; 3 m */
    const u=entreE(T,k.tSaut-.2,k.tSaut+.3); sableC2P(c,80,1130,YS,u); rubanC2P(c,80,1130,YS+60,u);
    if(T>=k.tQuart) ecrire(c,'+ ¼ m à chaque essai',600,110,62*zoom(T,k.tQuart,.5),CRAIE.jaune);
    if(T<S.c1){ if(T>=k.tSaute) sautC2P(c,40,XM[0],YS+10,170,COUL_M[0],entreE(T,k.tSaute,k.tSaute+.7)); if(T>=k.tSaute+.7) marqueC2P(c,XM[0],YS+18,COUL_M[0],1); return; }
    const ts=[...k.tc,k.t3];
    for(let i=0;i<4;i++){ const t=ts[i]; if(T<t) continue; const v=entreE(T,t,t+.6), der=ts.filter(x=>T>=x).length-1===i;
      c.globalAlpha=der?1:.45; sautC2P(c,40,XM[i],YS+10,170+i*10,COUL_M[i],v); c.globalAlpha=1;
      if(v>=1) marqueC2P(c,XM[i],YS+18,COUL_M[i],1,pulseS(T,t+.6,t+1.4)); }
    for(let i=0;i<3;i++) if(T>=k.tc[i]) carteN(c,M[i]+NBSP+'m',XM[i],YC,170,90,zoom(T,k.tc[i],.5));
    if(T>=k.tEns&&T<k.t3) carteN(c,'?',XM[3],YC,170,90,zoom(T,k.tEns,.5),{trou:true});
    if(T>=k.t3) carteN(c,'3'+NBSP+'m',XM[3],YC,170,90,zoom(T,k.t3,.5),{coul:VERT,lueur:pulseS(T,k.t3)});
    for(let i=0;i<3;i++){ const t=i<2?k.tAj+i*.3:k.t3; if(T>=t) arcS(c,XM[i],XM[i+1],578,'+ 0,25',entreE(T,t,t+.4),i===2?CRAIE.ok:CRAIE.jaune,34); }
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Continuer une suite', ceinture:2, dessiner,
    mini:'1,25 ; 1,5 ; 1,75…<br>puis 1,100 ?',
    tMini:S=>temps(S).tc[2]+1,
    questions:[
      { choix:['1,100','1,80','2'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE(`1,25${NBSP}; 1,5${NBSP}; 1,75… et après${NBSP}?`,[...k.q1,k.q1Ap-.12,k.q1Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('1,75 + 0,25 = 2',[k.r1Un,k.r1Plus,k.r1Z,k.r1,k.r1]),phraseE(`Pas 1,100${NBSP}!`,[k.r1Pas,k.r1Pas+.25])]; } },
      { choix:['<span class="moyen">1'+NBSP+'500'+NBSP+'000</span>','<span class="moyen">1'+NBSP+'400'+NBSP+'000</span>','<span class="moyen">2'+NBSP+'200'+NBSP+'000</span>'], bonne:1,
        phrase:S=>{ const k=temps(S); return [phraseE(`${nbF(2000000)}${NBSP}; ${nbF(1800000)}${NBSP}; ${nbF(1600000)}… et après${NBSP}?`,[...k.q2,k.q2Ap-.12,k.q2Ap])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE(`− 200${NBSP}000 à chaque fois`,[k.r2En,k.r2Deux,m('04b-reponse','à'),m('04b-reponse','chaque'),m('04b-reponse','fois')]),
          phraseE(`${nbF(1400000)}${NBSP}!`,[k.r2])]; } } ] });
};
