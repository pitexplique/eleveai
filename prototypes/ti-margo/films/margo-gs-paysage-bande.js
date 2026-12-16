/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 22 : « Les carreaux de la carreleuse » (notion « Le rang », micro gs_rang_bande),
   16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-bande-paysage.json.
   Nadia est carreleuse ; un chemin de 1 à 10 (exception voulue : les chiffres du chemin restent affichés).
   Q1 : le carreau qui manque entre 7 et 9 ? A 8, B 6, C 9 → A. Q2 : où va le carreau 5 ? 1, 2, rouge, 4, bleue, 6, 7, verte, 9, 10 ; A rouge, B bleue, C verte → B.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 520).
   ============================================================ */
FILMS['bande']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.68,'01-chemin':12.515,'02-trou':15.28,'03-question':20.385,'03b-reponse':13.86,'04-question':26.28,'04b-reponse':17.25,'05-appris':11.895,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-chemin':1.2,'02-trou':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const NB=['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
  const m0=m('00-accroche'), tNad=m0('Nadia'), tPose0=m0('pose'), tChem0=m0('chemin');
  const m1=m('01-chemin'), D1=NB.map(w=>m1(w)), tPlace1=m1('place');
  const m2=m('02-trou'), tManq=m2('manque'), tSix=m2('six'), tApr=m2('après'), tSept=m2('sept'), tHuit2=m2('huit'), tPose2=m2('pose'), tS2=m2('sept',3);
  const mq1=m('03-question'), L1=[1,2,3,4,5,6,7,0,9,10], D3=L1.map(n=>n?mq1(NB[n-1]):mq1('trou')), tQuelQ=mq1('manque');
  const mr1=m('03b-reponse'), t7=mr1('sept'), tAp7=mr1('Après'), t8=mr1('huit'), t8b=mr1('huit',2), tTrou=mr1('trou',2), t6=mr1('Six'), t9=mr1('neuf');
  const mq2=m('04-question'), L2=[1,2,'r',4,'b',6,7,'v',9,10], D4=L2.map(n=>typeof n==='number'?mq2(NB[n-1]):mq2({r:'rouge',b:'bleue',v:'verte'}[n])), tNadQ=mq2('Nadia'), t5q=mq2('cinq'), tOu=mq2('Où');
  const mr2=m('04b-reponse'), t5=mr2('Cinq'), t4r=mr2('quatre'), t6r=mr2('six'), tBl=mr2('bleue'), tRo=mr2('rouge'), t2r=mr2('deux'), t3r=mr2('trois'), tVe=mr2('verte'), t7r=mr2('sept'), t8r=mr2('huit'), tFini=mr2('fini');
  const mA=m('05-appris'), tA1=mA('bande'), tA2=mA('manque'), tA3=mA('avant'), tA4=mA('dis'), tA5=mA("d'après");
  const finTitre=m0('cour')-.1;

  /* ---------- dessins locaux (suffixe BA) ---------- */
  const PL={r:'#e03131',b:'#1c7ed6',v:'#2f9e44'};
  function courBA(c){ c.fillStyle='#dee2e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#b8bfc6'; for(let k=0;k<70;k++){ c.beginPath(); c.arc(-100+(k*97)%1260,(k*131)%720,5,0,7); c.fill(); } c.fillStyle='#69db7c'; for(let x=-110;x<1170;x+=70){ c.beginPath(); c.arc(x,-4,44,0,7); c.fill(); } }
  /* un carreau : (x, y) = le centre, w = le côté ; n = le chiffre (ou rien) */
  function carreauBA(c,x,y,w,n,{z=1,lueur=0,coul=null,h=w,pair=0}={}){ if(z<=0) return; if(lueur>0){ c.fillStyle=`rgba(255,192,0,${.9*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-9,y-h/2-9,w+18,h+18,12); c.fill(); }
    c.save(); c.translate(x,y); c.scale(Math.min(1.15,z),Math.min(1.15,z)); c.fillStyle=coul||(pair?'#ffec99':'#fff9db'); c.strokeStyle='#845ef7'; if(!coul) c.strokeStyle='#8a5a2b'; else c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,w*.045); c.beginPath(); c.roundRect(-w/2+3,-h/2+3,w-6,h-6,w*.1); c.fill(); c.stroke();
    if(n){ c.fillStyle='#17452a'; c.font=`900 ${Math.round(w*(h>w?(n>9?.68:.96):n>9?.58:.72))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,3); } c.restore(); }
  /* la place vide : le sable, un bord en pointillés */
  function videBA(c,x,y,w,h=w){ c.fillStyle='#c9a36b'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2+3,y-h/2+3,w-6,h-6,w*.1); c.fill(); c.setLineDash([9,7]); c.stroke(); c.setLineDash([]); }
  /* Ti Margo en petit, qui marche sur le chemin */
  function piedsBA(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const V='#74b816', B='#2b5a0a'; /* un petit Ti Margo entier ; (x, y) = le bas de ses pieds */
    c.lineCap='round'; for(const [l,k] of [[17,B],[10,V]]){ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); c.moveTo(-18,-42); c.bezierCurveTo(-46,-22,-72,-40,-64,-62); c.bezierCurveTo(-58,-76,-42,-68,-48,-56); c.stroke(); }
    c.fillStyle=V; c.strokeStyle=B; c.lineWidth=3.5; for(const g of [-1,1]){ c.beginPath(); c.roundRect(g*14-7,-40,14,34,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(g*16+2,-6,17,7,0,0,7); c.fill(); c.stroke(); }
    for(const g of [-1,1]) for(const [l,k] of [[14,B],[8,V]]){ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); c.moveTo(g*20,-76); c.lineTo(g*36,-60); c.stroke(); }
    c.strokeStyle=B; c.lineWidth=3.5; c.beginPath(); c.ellipse(0,-60,25,34,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-56,14,25,0,0,7); c.fill();
    c.fillStyle=V; c.beginPath(); c.ellipse(0,-112,38,27,0,0,7); c.fill(); c.stroke(); for(const g of [-1,1]){ c.fillStyle=V; c.beginPath(); c.arc(g*20,-134,16,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(g*20,-134,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(g*20+3,-132,5.5,0,7); c.fill(); }
    c.strokeStyle='#5c1a0a'; c.lineWidth=4; c.beginPath(); c.arc(0,-114,17,.35,Math.PI-.35); c.stroke(); c.restore(); }
  function marcheBA(T,D){ const n=nbDitGS(T,D), a=n?PG(n):[4,330], yS=y=>y-G*.46; if(n>=D.length) return [a[0],yS(a[1])]; const u=entreE(T,D[n]-.32,D[n]), b=PG(n+1), y0=n?yS(a[1]):a[1]; return [a[0]+(b[0]-a[0])*u,y0+(yS(b[1])-y0)*u-Math.sin(Math.PI*u)*14]; }
  /* Nadia : casquette, genouillères, truelle */
  function nadiaBA(c,x,yBas,s,bras=.3){ personneGS(c,x,yBas,s,{haut:'#0ca678',tablier:false,cheveux:'#212529',peau:'#c68642',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-30,-230,60,128,8); c.fill(); c.stroke(); c.fillStyle='#fab005'; for(const g of [-16,16]){ c.beginPath(); c.roundRect(g-15,-76,30,30,9); c.fill(); c.stroke(); } c.fillStyle='#fab005'; c.beginPath(); c.arc(0,-358,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(20,-364,56,11,5); c.fill(); c.stroke();
    c.save(); c.translate(62+30*bras,-190-70*bras); c.rotate(.5); c.fillStyle='#8a5a2b'; c.fillRect(-6,-22,12,34); c.fillStyle='#dee2e6'; c.beginPath(); c.moveTo(-22,-22); c.lineTo(22,-22); c.lineTo(0,-70); c.closePath(); c.fill(); c.stroke(); c.restore(); c.restore(); }
  /* grands carreaux : deux rangs de cinq, lus de gauche à droite comme une page ; n = 1 à 10 ; yq = les deux hauteurs pendant une question */
  const G=200, PG=n=>[236+((n-1)%5)*205,n<6?262:616], w=156, HQ=200, PQ=(n,yq)=>[-12+((n-1)%5)*162,yq[n<6?0:1]], Y1=[200,540], Y2=[330,596];
  /* la suite du chemin : du 5 au 6, un trait de craie passe entre les deux rangs */
  const lienBA=(c,xa,xb,y,l)=>{ c.strokeStyle='#868e96'; c.lineWidth=l; c.setLineDash([l*2.2,l*2]); c.lineCap='round'; c.beginPath(); c.moveTo(xa,y-l*2); c.lineTo(xb,y+l*2); c.stroke(); c.setLineDash([]); c.lineCap='butt'; };
  const grand=(c,n,o)=>carreauBA(c,...PG(n),G,n,{pair:n%2===0,...o});
  const clig=T=>.45+.55*Math.abs(Math.sin(T*5));

  function dessiner(T){ const c=tab.c; tab.effacer(); courBA(c);
    if(T>=ap){ /* on marche ; un trou ; le carreau se pose */
      const trou=T>=tA2-.5, pose=douxE(entreE(T,tA4+.2,tA5)), [x5,y5]=PG(5), [x4]=PG(4); lienBA(c,1060,236,438,5); for(let n=1;n<=10;n++){ if(n===5&&trou) videBA(c,x5,y5,G); else grand(c,n,{lueur:trou&&n===4&&T>=tA3-.3?1:0}); }
      if(trou&&T>=tA4) carreauBA(c,x5,y5-130*(1-pose),G,5,{lueur:pose>=1?1:0}); else if(trou) demandeCT(c,x5,y5,70,zoom(T,tA2-.5,.4)); if(trou&&T>=tA3) flecheCT(c,x4,x5-40,y5-G/2-8,entreE(T,tA3+.2,tA4));
      if(!trou){ const D=NB.map((_,i)=>tA1-.4+i*.3), [x,y]=marcheBA(T,D); piedsBA(c,x,y,1.02); } tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, P=i=>PQ(i+1,Y2); /* 1, 2, rouge, 4, bleue, 6, 7, verte, 9, 10 */
      lienBA(c,636,-12,463,4);
      const va=(t,i,n)=>{ const u=douxE(entreE(T,t-.5,t+.3)), [x,y]=P(i); if(T>=t-.5) carreauBA(c,x,y-(i>4?30:90)*(1-u),w,n,{h:HQ,lueur:u>=1&&T<t+2?1:0}); return u; };
      L2.forEach((n,i)=>{ const num=typeof n==='number', [x,y]=P(i); let l=0; if(enR) l=T<tRo-.3?(n===4&&T>=t4r-.1?1:n===6&&T>=t6r-.1?1:0):T<tVe-.3?(n===2&&T>=t2r-.1?1:0):T<tFini-.6?(n===7&&T>=t7r-.1?1:0):0; if(T>=tFini-.4) l=T>=tFini-.4+i*.1?.5:0;
        if(!enR&&T<D4[i]) videBA(c,x,y,w,HQ); else carreauBA(c,x,y,w,num?n:'',{h:HQ,coul:num?null:PL[n],pair:i%2,z:enR?1:zoom(T,D4[i],.3),lueur:enR?(n==='r'&&T>=tRo-.2&&T<t3r-.5?1:n==='v'&&T>=tVe-.2&&T<t8r-.5?1:l):0}); });
      const X5=330, Y5=112, C5=184; if(!enR||T<tBl-.5){ if(T>=t5q||enR) carreauBA(c,X5,Y5,C5,5,{z:enR?1:zoom(T,t5q,.4),lueur:(!enR&&T<tOu)||(enR&&T>=t5&&T<t4r)?1:0}); if(!enR&&T>=tOu) demandeCT(c,130,Y5,78,zoom(T,tOu,.4)); }
      else { const u=douxE(entreE(T,tBl-.5,tBl+.4)), [x,y]=P(4); carreauBA(c,X5+(x-X5)*u,Y5+(y-Y5)*u,C5+(w-C5)*u,5,{h:C5+(HQ-C5)*u,lueur:T<tRo-.3||T>=tFini-.4?1:0}); if(T>=t3r-.5) va(t3r,2,3); if(T>=t8r-.5) va(t8r,7,8); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, u=douxE(entreE(T,t8b-.1,tTrou+.2)), P=i=>PQ(i+1,Y1), H1=236, [x8,y8]=P(7); lienBA(c,636,-12,370,4);
      L1.forEach((n,i)=>{ const [x,y]=P(i); if(!n||(!enR&&T<D3[i])){ videBA(c,x,y,w,H1); return; } let l=0; if(enR){ if(n===7&&T>=t7-.2&&T<t8b-.2) l=1; if((n===6&&T>=t6)||(n===9&&T>=t9)) l=clig(T); } else if(T<D3[9]+.6&&nbDitGS(T,D3)===i+1) l=.8; carreauBA(c,x,y,w,n,{h:H1,pair:i%2,z:enR?1:zoom(T,D3[i],.3),lueur:l}); });
      if(!enR&&T>=D3[7]) demandeCT(c,x8,y8,66,zoom(T,D3[7],.4));
      if(enR){ if(T>=t8) carreauBA(c,x8,y8-84*(1-u),w,8,{h:H1,z:zoom(T,t8,.4),lueur:T<t6?1:.5}); if(T>=tAp7&&T<t8b) flecheCT(c,P(6)[0],x8,y8-H1/2-8,entreE(T,tAp7+.2,t8-.1),{h:30}); }
      tab.maj(); return; }
    if(T>=s2){ const u=douxE(entreE(T,tPose2,tS2+.1)), [x7,y7]=PG(7); nadiaBA(c,-14,706,1.16,T>=tSept?.5:.2); lienBA(c,1060,236,438,5); for(let n=1;n<=10;n++){ if(n===7) videBA(c,x7,y7,G); else grand(c,n,{lueur:n===6&&T>=tSix-.1&&T<tHuit2-.2?1:n===8&&T>=tHuit2&&T<tPose2?1:0}); }
      if(T>=tManq&&T<tSept) demandeCT(c,x7,y7,70,zoom(T,tManq,.4)); if(T>=tSept) carreauBA(c,x7,y7-130*(1-u),G,7,{z:zoom(T,tSept,.4),lueur:T<tSept+1||u>=1?1:0}); if(T>=tApr&&T<tPose2) flecheCT(c,PG(6)[0],x7,y7-G/2-8,entreE(T,tApr+.2,tSept-.1),{h:36}); tab.maj(); return; }
    if(T>=s1){ const n=nbDitGS(T,D1); lienBA(c,1060,236,438,5); for(let k=1;k<=10;k++) carreauBA(c,...PG(k),G,T>=D1[k-1]?k:'',{pair:k%2===0,lueur:T>=tPlace1-.6?(Math.floor((T-tPlace1+.6)/.16)===k-1?1:0):k===n?1:0,z:1}); const [x,y]=marcheBA(T,D1); piedsBA(c,x,y,1.02); tab.maj(); return; }
    /* l'accroche : Nadia pose les carreaux, sans chiffre encore */
    const np=T>=tPose0?Math.min(10,1+Math.floor((T-tPose0)/.42)):0; for(let k=1;k<=10;k++){ if(k<=np) carreauBA(c,...PG(k),G,'',{pair:k%2===0,z:zoom(T,tPose0+(k-1)*.42,.3),lueur:T>=tChem0?.5:0}); else videBA(c,...PG(k),G); } if(T>=tNad-.4) nadiaBA(c,-14,706,1.16,T>=tPose0?.1+.4*Math.abs(Math.sin(T*3)):.2); tab.maj(); }

  const carSvg=(n,coul='#fff9db')=>nbSvgCT(`<rect x="6" y="5" width="84" height="82" rx="9" fill="${coul}" stroke="#8a5a2b" stroke-width="6"/>`,n,48,66,96,92,'#17452a');
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`7 ▢ 9${NBSP}?`,[D3[6],D3[7],D3[8]]),pause:phraseCT('📣',[mq1('Dis')]),
      choix:[[carSvg(8),mq1('huit')],[carSvg(6),mq1('six',2)],[carSvg(9),mq1('neuf',2)]],reponse:phraseCT('7 → 8',[t7,t8,t8])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`5 👉 …${NBSP}?`,[t5q,tOu,tOu+.5]),pause:phraseCT('👉',[mq2('Montre')]),
      choix:[[carSvg('',PL.r),mq2('rouge',2)],[carSvg('',PL.b),mq2('bleue',2)],[carSvg('',PL.v),mq2('verte',2)]],reponse:phraseCT('5 → 🟦',[t5,tBl,tBl])})];
  miniPaysageGS(outils,s1-.4,`Quel${NBSP}carreau manque${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="380" viewBox="0 0 1000 380"><rect width="1000" height="380" rx="36" fill="#dee2e6"/><rect x="36" y="72" width="214" height="236" rx="22" fill="#fff9db" stroke="#8a5a2b" stroke-width="10"/><text x="143" y="252" font-family="Segoe UI" font-weight="900" font-size="180" fill="#17452a" text-anchor="middle">1</text><rect x="274" y="72" width="214" height="236" rx="22" fill="#ffec99" stroke="#8a5a2b" stroke-width="10"/><text x="381" y="252" font-family="Segoe UI" font-weight="900" font-size="180" fill="#17452a" text-anchor="middle">2</text><rect x="750" y="72" width="214" height="236" rx="22" fill="#ffec99" stroke="#8a5a2b" stroke-width="10"/><text x="857" y="252" font-family="Segoe UI" font-weight="900" font-size="180" fill="#17452a" text-anchor="middle">4</text><rect x="512" y="72" width="214" height="236" rx="22" fill="#c9a26b" stroke="#8a5a2b" stroke-width="8" stroke-dasharray="20 14"/><circle cx="619" cy="190" r="84" fill="#fff" stroke="#c2255c" stroke-width="12"/><text x="619" y="236" font-family="Segoe UI" font-weight="900" font-size="130" fill="#c2255c" text-anchor="middle">?</text></svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  /* question et réponse : la caméra s'approche, le tableau remplit l'écran (x de -95 à 725 à gauche de la carte), Ti Margo est hors champ */
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les carreaux de la carreleuse',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
