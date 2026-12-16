/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 10 : « Les tickets de la coiffeuse » (notion « La comptine des nombres »,
   micro gs_comptine_apres), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-apres-paysage.json.
   Léa est coiffeuse, l'écran appelle les tickets : quatre, cinq… six. On peut partir de douze, et aller jusqu'à trente.
   Q1 : après huit ? A 7, B 10, C 9 → C. Q2 : après dix-neuf ? A 18, B 20, C 21 → B.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres. 
   GRANDS DESSINS (16/12 au soir) : caméra rapprochée pendant les questions (visible : x de -95 à 730).
   ============================================================ */
FILMS['apres']=function(outils){
  const NBSP='\u00A0';
  const DUR={'00-accroche':15.09,'01-apres':13.66,'02-partir':10.48,'03-loin':6.595,'04-question':16.31,'04b-reponse':14.025,
    '05-question':17.185,'05b-reponse':11.795,'06-appris':10.685,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-apres':1.2,'02-partir':1.2,'03-loin':1.4,'04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tLea=m0('Léa'), tCoupe=m0('coupe'), tTicket0=m0('ticket'), tAttend=m0('attend');
  const m1=m('01-apres'), t4=m1('quatre'), t5=m1('cinq'), t6=m1('six'), tDapres=m1("d'après");
  const m2=m('02-partir'), t12=m2('douze'), tTete=m2('tête'), t12b=m2('douze',2), t13=m2('treize'), t14=m2('quatorze'), t15=m2('quinze');
  const m3=m('03-loin'), tLoin=m3('loin'), V3={27:m3('vingt-sept'),28:m3('vingt-huit'),29:m3('vingt-neuf'),30:m3('trente')};
  const mq1=m('04-question'), t8q=mq1('huit'), mr1=m('04b-reponse'), t8r=mr1('huit'), t9r=mr1('neuf'), t9f=mr1('neuf',2), t7r=mr1('sept'), tAv1=mr1("d'avant"), t10r=mr1('dix'), tSaute=mr1('sauté');
  const mq2=m('05-question'), t19q=mq2('dix-neuf'), mr2=m('05b-reponse'), t19r=mr2('dix-neuf'), t20r=mr2('vingt'), t20f=mr2('vingt',2), t18r=mr2('dix-huit'), tAv2=mr2('avant'), t21r=mr2('vingt',3), tEnc=mr2('encore');
  const mA=m('06-appris'), tA1=mA("d'après"), tA2=mA('compte'), tA3=mA('partir');
  const finTitre=m0('chez')-.1;

  /* ---------- dessins locaux (suffixe AP) ---------- */
  function salonAP(c,{sol=600,miroir=true}={}){ c.fillStyle='#ffe3ec'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd0de'; for(let x=-40;x<1100;x+=110) c.fillRect(x,0,55,sol);
    if(miroir){ c.fillStyle='#d0ebff'; c.strokeStyle='#c98a2b'; c.lineWidth=12; c.beginPath(); c.ellipse(880,190,90,130,0,0,7); c.fill(); c.stroke();
      c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=8; c.beginPath(); c.moveTo(840,160); c.lineTo(880,110); c.moveTo(850,210); c.lineTo(920,130); c.stroke(); }
    c.fillStyle='#e9d8c3'; c.fillRect(-200,sol,1456,600); c.fillStyle='#b08968'; c.fillRect(-200,sol,1456,10); }
  /* l'écran d'appel : un boîtier noir, le nombre en orange */
  function ecranAP(c,x,y,w,n,{z=1,lueur=0}={}){ const h=w*.62; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(x-w/2-16,y-h/2-16,w+32,h+32,24); c.fill(); }
    c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,16); c.fill(); c.stroke();
    if(n){ c.fillStyle='#ffa94d'; c.font=`900 ${Math.round(h*.78*Math.min(1.15,z))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,y+5); } }
  function ciseauxAP(c,x,y,s,T){ const a=.28+.2*Math.sin(T*7); c.save(); c.translate(x,y); c.rotate(-.5); c.scale(s,s); c.lineCap='round';
    for(const sg of [-1,1]){ c.save(); c.rotate(sg*a); c.strokeStyle='#adb5bd'; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-62); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.arc(sg*-4,24,13,0,7); c.stroke(); c.beginPath(); c.moveTo(0,0); c.lineTo(0,12); c.stroke(); c.restore(); }
    c.lineCap='butt'; c.restore(); }
  function leaAP(c,x,yBas,s,T,{bras=0}={}){ personneGS(c,x,yBas,s,{haut:'#be4bdb',tablier:false,cheveux:'#7a3b12',peau:'#c68642',bras});
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-34*s,yBas-250*s,68*s,140*s,10); c.fill(); ciseauxAP(c,x+(66+30*bras)*s,yBas-(205+70*bras)*s,s*.8,T); }
  const COUL=['#ffe066','#a5d8ff','#b2f2bb'];
  function ticketAP(c,x,y,w,coul,n='',{z=1,a=0}={}){ if(z<=0) return; const h=w*.6,k=Math.min(1.12,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-w/2,-h/2); c.lineTo(w/2,-h/2); c.lineTo(w/2,-h*.16); c.arc(w/2,0,h*.16,-Math.PI/2,Math.PI/2,true); c.lineTo(w/2,h/2); c.lineTo(-w/2,h/2); c.lineTo(-w/2,h*.16); c.arc(-w/2,0,h*.16,Math.PI/2,-Math.PI/2,true); c.closePath(); c.fill(); c.stroke();
    if(n){ c.fillStyle='#212529'; c.font=`900 ${Math.round(h*.72)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,4); } c.restore(); }
  function borneAP(c,x,yBas){ c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-16,yBas-190,32,190,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-44,yBas-270,88,90,20); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.fillRect(x-24,yBas-212,48,40); c.strokeRect(x-24,yBas-212,48,40); }
  const clients=(c,T,xs,yBas,t)=>xs.forEach((x,i)=>{ const z=zoom(T,t+i*.15,.4); if(T<t+i*.15) return; enfantE(c,x,yBas,1.5*Math.min(1.05,z),{k:i+1,bras:.35}); ticketAP(c,x+74,yBas-158,86,COUL[i%3]); });

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ salonAP(c,{miroir:false});
      /* le nombre d'après : la lumière avance de case en case ; puis elle part du milieu de la bande */
      const w=236, x0=-62, loin=T>=tA3-.5, n=loin?Math.min(5,2+Math.max(0,Math.floor((T-tA3-.2)/.5))):Math.min(5,1+Math.max(0,Math.floor((T-ap-1.8)/.6)));
      bandeCT(c,T,x0,520,1,5,w,{},k=>k===n?1:k<n&&(!loin||k>=2)?.4:0);
      if(n>1&&(!loin||n>2)) flecheCT(c,caseCT(x0,1,w,n-1),caseCT(x0,1,w,n),386,1,{h:70});
      if(loin&&n<=2){ penseeCT(c,caseCT(x0,1,w,2),165,145,'',caseCT(x0,1,w,2),384,{z:zoom(T,tA3-.5,.4)}); ticketAP(c,caseCT(x0,1,w,2),167,150,'#ffe066','',{z:zoom(T,tA3-.4,.4)}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2; salonAP(c,{miroir:false});
      if(!enR){ leaAP(c,60,712,1.35,T,{bras:.5}); ecranAP(c,470,330,430,T>=t19q?19:'',{z:Math.min(1.06,zoom(T,t19q,.4))}); }
      else ecranAP(c,310,146,370,19,{lueur:T<t20r?.7:0});
      if(enR){ const x0=-72,w=153,v={19:t19r,20:t20r,18:t18r,21:tEnc-.6};
        bandeCT(c,T,x0,560,17,21,w,v,k=>k===20&&T>=t20r&&(T<t18r||T>=t21r+2.6)?1:k===18&&T>=t18r&&T<t21r?.6:k===21&&T>=t21r&&T<t21r+2.6?.6:T>=(v[k]??1e9)?.2:0);
        flecheCT(c,caseCT(x0,17,w,19),caseCT(x0,17,w,20),462,entreE(T,t20r-.3,t20r+.3),{h:66}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1; salonAP(c,{miroir:false});
      if(!enR){ leaAP(c,60,712,1.35,T,{bras:.5}); ecranAP(c,470,330,430,T>=t8q?8:'',{z:Math.min(1.06,zoom(T,t8q,.4))}); }
      else ecranAP(c,310,146,370,8,{lueur:T<t9r?.7:0});
      if(enR){ const x0=-72,w=153,v={8:t8r,9:t9r,7:t7r,10:t10r};
        bandeCT(c,T,x0,560,6,10,w,v,k=>k===9&&T>=t9r&&T<t7r?1:k===7&&T>=t7r&&T<t10r?.6:k===10&&T>=t10r?.6:T>=(v[k]??1e9)?.2:0);
        flecheCT(c,caseCT(x0,6,w,8),caseCT(x0,6,w,9),462,T<t7r||T>=t10r?entreE(T,t9r-.3,t9r+.3):0,{h:66});
        if(T>=tAv1-.5&&T<t10r) flecheCT(c,caseCT(x0,6,w,8),caseCT(x0,6,w,7),462,entreE(T,tAv1-.5,tAv1+.1),{coul:'#868e96',h:66});
        if(T>=tSaute-.3) flecheCT(c,caseCT(x0,6,w,8),caseCT(x0,6,w,10),462,entreE(T,tSaute-.3,tSaute+.3),{coul:'#868e96',h:100}); }
      tab.maj(); return; }
    if(T>=s3){ salonAP(c,{miroir:false}); /* la bande défile, puis 27 → 30 */
      const u=douxE(entreE(T,s3+.2,tLoin+.6)), a=10+14*u, i=Math.floor(a), w=170;
      c.save(); c.beginPath(); c.rect(-78,80,1212,240); c.clip(); bandeCT(c,T,-64-(a-i)*w,195,i,Math.min(30,i+8),w,V3); c.restore();
      leaAP(c,528,712,.98,T,{bras:T>=V3[30]?.7:.3}); tab.maj(); return; }
    if(T>=s2){ salonAP(c,{miroir:false});
      ticketAP(c,230,200,350,'#ffe066',T>=t12?12:'',{z:T>=t12?Math.min(1.08,zoom(T,t12,.4)):zoom(T,s2+.1,.4),a:-.08});
      if(T>=t12b-.4) penseeCT(c,730,190,150,T>=t12b?12:'',465,330,{z:zoom(T,t12b-.4,.4)});
      { const w=215,x0=101; bandeCT(c,T,x0,580,12,15,w,{12:tTete,13:t13,14:t14,15:t15}); for(const [k,t] of [[13,t13],[14,t14],[15,t15]]) flecheCT(c,caseCT(x0,12,w,k-1),caseCT(x0,12,w,k),452,entreE(T,t-.3,t+.1),{h:58}); }
      tab.maj(); return; }
    if(T>=s1){ salonAP(c,{sol:500,miroir:false}); const n=T>=t5?5:T>=t4?4:''; ecranAP(c,330,196,460,n,{z:T>=t5?zoom(T,t5,.4):zoom(T,t4,.4)});
      leaAP(c,850,506,1.12,T,{bras:T<t5+1?.7:.2});
      const w=118,x0=-59; bandeCT(c,T,x0,622,1,10,w,{4:t4,5:t5,6:t6}); flecheCT(c,caseCT(x0,1,w,5),caseCT(x0,1,w,6),552,entreE(T,t6-.5,t6),{h:56}); if(T>=tDapres&&Math.sin(T*6)>0) haloCT(c,caseCT(x0,1,w,6),700,60,14,1);
      tab.maj(); return; }
    /* l'accroche : le salon, Léa, la borne, les clients qui attendent */
    salonAP(c); ecranAP(c,330,140,370,''); if(T>=tLea-.1) leaAP(c,880,712,1.35,T,{bras:T>=tCoupe?.6:.2});
    if(T>=tTicket0-.6) borneAP(c,-30,690); if(T>=tAttend) haloCT(c,345,700,360,18,.7); clients(c,T,[100,345,590],700,tTicket0);
    tab.maj(); }

  const questions=[
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT(`8 …${NBSP}?`,[t8q,mq1('après')]),pause:phraseCT('📣',[mq1('Dis')]),
      choix:[[ticketSvgCT(7,'#ffe066'),mq1('sept')],[ticketSvgCT(10,'#a5d8ff'),mq1('dix')],[ticketSvgCT(9,'#b2f2bb'),mq1('neuf')]],reponse:phraseCT('8 → 9',[t8r,t9r,t9r])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:1,phrase:phraseCT(`19 …${NBSP}?`,[t19q,mq2('après')]),pause:phraseCT('📣',[mq2('Compte')]),
      choix:[[ticketSvgCT(18,'#ffe066'),mq2('dix-huit')],[ticketSvgCT(20,'#a5d8ff'),mq2('vingt')],[ticketSvgCT(21,'#b2f2bb'),mq2('vingt',2)]],reponse:phraseCT('19 → 20',[t19r,t20r,t20r])})];
  miniPaysageE(outils,s2+6,`Et après${NBSP}8${NBSP}?<div style="font-size:150px;margin-top:10px">🎟️✂️</div>`);
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ */
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } else scene.cacherOmbre=false; };
  return { clips,FIN,titre:'Les tickets de la coiffeuse',ceinture:0,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,s3,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
