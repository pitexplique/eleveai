/* ============================================================
   Série Suites CM2 — PAYSAGE 04 : « L'escape game » (micro cm2_suite_defi), 29/11/2026.
   Voix : manim/voix/cm2-suite-defi-paysage.json (validée). Des portes à code : porte 1 = 3, 7, 11, 15 (+ 4) ; le 10e nombre :
   du 1er au 10e, 9 sauts ; 9 × 4 = 36 ; 3 + 36 = 39 (on ne compte pas un par un), la porte s'ouvre.
   Questions : 2, 5, 8, 11 (+ 3), le 20e → C (59 = 2 + 19 × 3) ; ÷ 2 à chaque fois, le 4e est 12,5 → A (100 : 25, 50, 100).
   Ceinture verte. Relit films/cm2-suite-paysage.js (filmSuiteCE2P, nbF) ; aucun fichier socle n'est modifié.
   ============================================================ */
FILMS['defi']=function(outils){
  const DUR={'00-accroche':7.145,'01-sauts':11.095,'02-calcul':8.83,'03-question':17.63,'03b-reponse':7.54,'04-question':17.78,'04b-reponse':9.04,'05-appris':7.84,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tEsc:m('00-accroche','Escape'), tPorte:m('00-accroche','porte'), tSuite:m('00-accroche','suite'),
      tUn:m('01-sauts','un'), tn:[m('01-sauts','trois'),m('01-sauts','sept'),m('01-sauts','onze'),m('01-sauts','quinze')], tAj:m('01-sauts','quatre'),
      tDix:m('01-sauts','dixième'), tPrem:m('01-sauts','premier'), tDix2:m('01-sauts','dixième',2), tNeuf:m('01-sauts','neuf'),
      cNeuf:m('02-calcul','Neuf'), c36:m('02-calcul','trente-six'), cTrois:m('02-calcul','Trois'), c39:m('02-calcul','trente-neuf'), cCompte:m('02-calcul','compte'),
      q1:[m('03-question','Deux'),m('03-question','cinq'),m('03-question','huit'),m('03-question','onze')], q1Aj:m('03-question','ajoute'), q1Vingt:m('03-question','vingtième'),
      r1Dn:m('03b-reponse','Dix-neuf'), r1Sauts:m('03b-reponse','sauts'), r1Trois:m('03b-reponse','trois'), r157:m('03b-reponse','cinquante-sept'),
      r1Deux:m('03b-reponse','Deux'), r1Plus:m('03b-reponse','plus'), r157b:m('03b-reponse','cinquante-sept',2), r159:m('03b-reponse','cinquante-neuf'),
      q2Div:m('04-question','divise'), q2Deux:m('04-question','deux'), q2Quat:m('04-question','quatrième'), q2Douze:m('04-question','douze'), q2Prem:m('04-question','premier'),
      r2Mul:m('04b-reponse','multipliant'), r2Deux:m('04b-reponse','deux'), r2:[m('04b-reponse','vingt-cinq'),m('04b-reponse','cinquante'),m('04b-reponse','cent')], r2Ouvre:m('04b-reponse',"s'ouvre"),
      aCompte:m('05-appris','compte'), aMoins:m('05-appris','moins'), aRem:m('05-appris','remonter'), aInv:m('05-appris','inverse') };
    return K; };

  /* ---- les dessins propres à ce film (préfixe C2D) ---- */
  /* une porte d'escape game : le cadre, la porte (qui s'ouvre de 0 à 1), son numéro, son cadenas et l'écran du code */
  function porteC2D(c,x,yBas,w,h,{ouvert=0,num='',ecran='',lueur=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-30,-h-40,w+60,h+50,20); c.fill(); }
    c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-w/2-12,-h-12,w+24,h+12,8); c.fill();
    c.fillStyle='#fff3bf'; c.fillRect(-w/2,-h,w,h);
    if(ouvert>0){ c.fillStyle='rgba(255,212,59,.5)'; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(0,-h*.5); c.lineTo(w*.5,-h*(.1+i*.2)); c.lineTo(w*.5,-h*(.18+i*.2)); c.closePath(); c.fill(); } }
    const W=w*(1-.78*douxE(Math.min(1,ouvert)));
    c.fillStyle='#a0522d'; c.strokeStyle='#5c2e0e'; c.lineWidth=4; c.beginPath(); c.rect(-w/2,-h,W,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,46,14,.6)'; c.lineWidth=3; c.strokeRect(-w/2+W*.15,-h*.92,W*.7,h*.36); c.strokeRect(-w/2+W*.15,-h*.48,W*.7,h*.4);
    if(ouvert<.3){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-w/2+W*.85,-h*.5,7,0,7); c.fill();
      /* le boîtier du code */
      c.fillStyle='#212529'; c.beginPath(); c.roundRect(-w*.3,-h*.8,w*.6,h*.2,8); c.fill();
      c.fillStyle='#1f3b2c'; c.fillRect(-w*.25,-h*.77,w*.5,h*.14);
      if(ecran){ c.font='800 100px "Segoe UI"'; const l=c.measureText(ecran).width; ecrire(c,ecran,0,-h*.7+2,Math.min(h*.11,100*w*.42/l),ecran==='?'?CRAIE.jaune:CRAIE.ok); }
      /* le cadenas */
      c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.arc(0,-h*.3,w*.13,Math.PI,0); c.stroke();
      c.fillStyle='#f59f00'; c.strokeStyle='#a66a00'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.2,-h*.3,w*.4,h*.16,6); c.fill(); c.stroke();
      c.fillStyle='#5c3a1e'; c.beginPath(); c.arc(0,-h*.24,4,0,7); c.fill(); }
    if(num){ c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(0,-h-34,26,0,7); c.fill(); c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.stroke(); ecrire(c,num,0,-h-32,36,'#343a40'); }
    c.restore(); }
  /* un cadenas à code (petit boîtier) avec son écran */
  function cadenasC2D(c,x,y,s,ecran,{lueur=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.translate(x,y); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(0,0,110,0,7); c.fill(); }
    c.strokeStyle='#adb5bd'; c.lineWidth=14; c.beginPath(); c.arc(0,-30,48,Math.PI,0); c.stroke();
    c.fillStyle='#f59f00'; c.strokeStyle='#a66a00'; c.lineWidth=4; c.beginPath(); c.roundRect(-75,-32,150,100,14); c.fill(); c.stroke();
    c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(-55,-14,110,56,8); c.fill();
    if(ecran) ecrire(c,ecran,0,16,42,ecran==='?'?CRAIE.jaune:CRAIE.ok);
    c.restore(); }

  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : compter les sauts (un de moins que le rang) ; remonter par l'opération inverse */
      if(T>=k.aCompte) ecrire(c,'1. Aller loin : je compte les sauts',528,210,52*zoom(T,k.aCompte,.5),CRAIE.jaune);
      if(T>=k.aMoins) ecrire(c,'sauts = rang − 1    (10e → 9 sauts)',528,300,48*zoom(T,k.aMoins,.5),CRAIE.blanc);
      if(T>=k.aRem) ecrire(c,"2. Remonter : l'opération inverse",528,450,52*zoom(T,k.aRem,.5),CRAIE.ok);
      if(T>=k.aInv) ecrire(c,'÷ 2  →  × 2          + 4  →  − 4',528,540,48*zoom(T,k.aInv,.5),CRAIE.blanc);
      return; }
    if(T>=S.q2){ /* question 2 : ÷ 2 à chaque fois ; le 4e est 12,5 ; le 1er ? (x < 520) */
      const xs=[-30,100,230,360], y=330, N=['100','50','25'];
      const tr=k.r2;
      for(let i=0;i<3;i++){ const t=tr[2-i]; if(T>=t) carteN(c,N[i],xs[i],y,120,86,zoom(T,t,.5),i===0?{coul:VERT,lueur:pulseS(T,t)}:{}); else carteN(c,'?',xs[i],y,120,86,zoom(T,S.q2+.3+i*.1,.5),{trou:true}); }
      if(T>=k.q2Douze) carteN(c,'12,5',xs[3],y,120,86,zoom(T,k.q2Douze,.5),{lueur:pulseS(T,k.q2Douze,k.q2Douze+1)});
      else carteN(c,'?',xs[3],y,120,86,zoom(T,S.q2+.6,.5),{trou:true});
      for(let i=0;i<4;i++){ const t=i===3?k.q2Quat:(i===0?k.q2Prem:S.q2+.3+i*.1); rangS(c,i+1,xs[i],412,T,t,(i===3&&T>=k.q2Quat)||(i===0&&T>=k.q2Prem)?CRAIE.jaune:CRAIE.blanc,38); }
      for(let i=0;i<3;i++){ const t=k.q2Deux+i*.25; if(T>=t) arcS(c,xs[i],xs[i+1],280,'÷ 2',entreE(T,t,t+.4),CRAIE.jaune,36); }
      for(let i=0;i<3;i++){ const t=tr[i]-.3; if(T>=t) flecheN(c,xs[3-i]-12,xs[2-i]+12,500,'× 2',entreE(T,t,t+.3),CRAIE.ok,36); }
      const ouv=entreE(T,k.r2Ouvre,k.r2Ouvre+.8);
      porteC2D(c,90,710,140,170,{ouvert:ouv,ecran:T>=tr[2]?'100':'?',z:zoom(T,S.q2+.3,.5),lueur:pulseS(T,k.r2Ouvre,k.r2Ouvre+1.4)});
      return; }
    if(T>=S.q1){ /* question 1 : 2, 5, 8, 11 (+ 3)… le 20e ? (x < 520) */
      const xs=[-45,58,161,264], y=330, N=['2','5','8','11'], x20=445;
      k.q1.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,96,80,zoom(T,t,.5)); rangS(c,i+1,xs[i],400,T,t,CRAIE.blanc,36); });
      if(T>=k.q1[3]+.3) ecrire(c,'…',351,y,50,CRAIE.blanc);
      if(T>=k.q1Vingt){ if(T<k.r159) carteN(c,'?',x20,y,110,80,zoom(T,k.q1Vingt,.5),{trou:true}); rangS(c,20,x20,400,T,k.q1Vingt,CRAIE.jaune,36); }
      if(T>=k.r159) carteN(c,'59',x20,y,110,80,zoom(T,k.r159,.5),{coul:VERT,lueur:pulseS(T,k.r159)});
      for(let i=0;i<3;i++){ const t=k.q1Aj+i*.25; if(T>=t) arcS(c,xs[i],xs[i+1],285,'+ 3',entreE(T,t,t+.4),CRAIE.jaune,32); }
      if(T>=k.r1Dn) arcS(c,xs[0],x20,195,'19 sauts',entreE(T,k.r1Dn,k.r1Dn+.6),CRAIE.ok,70);
      if(T>=k.r1Dn) ecrire(c,'19 × 3 = '+(T>=k.r157?'57':''),-60,500,54*zoom(T,k.r1Dn,.5),CRAIE.blanc,'left');
      if(T>=k.r1Deux) ecrire(c,'2 + 57 = '+(T>=k.r159?'59':''),-60,590,54*zoom(T,k.r1Deux,.5),CRAIE.ok,'left');
      cadenasC2D(c,430,580,.75,T>=k.r159?'59':'?',{z:zoom(T,S.q1+.3,.5),lueur:pulseS(T,k.r159,k.r159+1.4)});
      return; }
    if(T<S.c1){ /* l'accroche : trois portes fermées à code */
      if(T>=k.tEsc) ecrire(c,'ESCAPE GAME',528,90,76*zoom(T,k.tEsc,.5),CRAIE.jaune);
      [250,528,806].forEach((x,i)=>{ const t0=k.tEsc+.2+i*.15; if(T>=t0) porteC2D(c,x,620,170,330,{ecran:T>=k.tSuite?'?':'',z:zoom(T,t0,.4),lueur:pulseS(T,k.tPorte+i*.2,k.tPorte+i*.2+1)}); });
      return; }
    /* porte 1 : 3, 7, 11, 15 (+ 4) ; le 10e nombre ; 9 sauts ; 9 × 4 = 36 ; 3 + 36 = 39 */
    const xs=[230,380,530,680], x10=960, y=430, N=['3','7','11','15'], fini=T>=k.c39;
    porteC2D(c,30,620,150,300,{num:T>=k.tUn?'1':'',ecran:fini?'39':'?',ouvert:entreE(T,k.cCompte,k.cCompte+.8),lueur:pulseS(T,k.c39,k.c39+1.5)});
    k.tn.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,124,90,zoom(T,t,.5),{lueur:i===0&&T>=k.tPrem&&T<k.tNeuf+.8?pulseS(T,k.tPrem):0}); rangS(c,i+1,xs[i],505,T,t,i===0&&T>=k.tPrem?CRAIE.jaune:CRAIE.blanc,40); });
    for(let i=0;i<3;i++){ const t=k.tAj+i*.25; if(T>=t) arcS(c,xs[i],xs[i+1],380,'+ 4',entreE(T,t,t+.4),CRAIE.jaune,36); }
    if(T>=k.tDix){ ecrire(c,'…',820,y,70,CRAIE.blanc);
      if(!fini) carteN(c,'?',x10,y,124,90,zoom(T,k.tDix,.5),{trou:true,lueur:T>=k.tDix2&&T<k.tNeuf+.8?pulseS(T,k.tDix2):0});
      else carteN(c,'39',x10,y,124,90,zoom(T,k.c39,.5),{coul:VERT,lueur:pulseS(T,k.c39)});
      rangS(c,10,x10,505,T,k.tDix,CRAIE.jaune,40); }
    if(T>=k.tNeuf) arcS(c,xs[0],x10,300,'9 sauts',entreE(T,k.tNeuf,k.tNeuf+.6),CRAIE.ok,110);
    if(T>=k.cNeuf) ecrire(c,'9 × 4 = '+(T>=k.c36?'36':''),330,620,60*zoom(T,k.cNeuf,.5),CRAIE.blanc,'left');
    if(T>=k.cTrois) ecrire(c,'3 + 36 = '+(fini?'39':''),330,700,60*zoom(T,k.cTrois,.5),CRAIE.ok,'left');
  }

  return filmSuiteCE2P(outils,{ DUR, titre:"L'escape game", ceinture:3, dessiner,
    mini:'2, 5, 8, 11…<br>le 20<sup>e</sup> : 62 ?',
    tMini:S=>temps(S).tn[3]+1,
    questions:[
      { choix:['60','62','59'], bonne:2,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE('2, 5, 8, 11…',k.q1),phraseE('On ajoute 3.',[m('03-question','On'),k.q1Aj,m('03-question','trois')]),
          phraseE(`Le 20e nombre${NBSP}?`,[m('03-question','le'),k.q1Vingt,m('03-question','nombre')])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('19 × 3 = 57',[k.r1Dn,k.r1Sauts,k.r1Trois,k.r157,k.r157]),phraseE('2 + 57 = 59',[k.r1Deux,k.r1Plus,k.r157b,k.r159,k.r159])]; } },
      { choix:['100','50','25'], bonne:0,
        phrase:S=>{ const k=temps(S), m=S.m; return [phraseE('÷ 2 à chaque fois.',[k.q2Div,k.q2Deux,m('04-question','à'),m('04-question','chaque'),m('04-question','fois')]),
          phraseE(`4e${NBSP}: 12,5. 1er${NBSP}?`,[k.q2Quat,k.q2Douze,k.q2Prem])]; },
        reponse:S=>{ const k=temps(S); return [phraseE('× 2 : 25, 50, 100',[k.r2Mul,k.r2Deux,...k.r2])]; } } ] });
};
