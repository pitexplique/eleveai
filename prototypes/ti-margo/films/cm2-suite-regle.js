/* ============================================================
   Série Suites CM2 — SHORT 02 : « L'énigme du détective » (micro regle), 29/11/2026.
   Voix : manim/voix/cm2-suite-regle-short.json (validée). Énigme du jour : 2, 5, 11, 23, une règle cachée en deux étapes.
   Quelle est la règle ? B (doubler, puis ajouter 1) : 2 × 2 + 1 = 5, 5 × 2 + 1 = 11. Commentaire : 1, 4, 9, 16… Ceinture verte.
   ⭐ Carte à droite sous l'ardoise, Ti Margo petit à gauche pendant la question (filmSuiteS).
   ============================================================ */
/* La loupe du détective : (x, y) = le centre du verre, r le rayon ; s = un texte dans le verre (« ? ») ; lueur l'entoure d'or */
function loupeC2(c,x,y,r,z=1,s='',lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.arc(0,0,r+26,0,7); c.fill(); }
  /* le manche */
  c.save(); c.rotate(Math.PI/4); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1a'; c.lineWidth=4;
  c.beginPath(); c.roundRect(r+4,-r*.17,r*1.15,r*.34,r*.15); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.fillRect(r-6,-r*.2,16,r*.4); c.restore();
  /* le verre */
  c.fillStyle='rgba(165,216,255,.18)'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  c.strokeStyle='#e9c46a'; c.lineWidth=r*.16; c.beginPath(); c.arc(0,0,r,0,7); c.stroke();
  c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r+r*.08,0,7); c.stroke();
  c.strokeStyle='rgba(255,255,255,.65)'; c.lineWidth=r*.07; c.lineCap='round'; c.beginPath(); c.arc(0,0,r*.72,3.6,4.4); c.stroke();
  if(s) ecrire(c,s,0,4,r*1.1,CRAIE.jaune);
  c.restore(); }
/* Une ligne de calcul écrite morceau par morceau : morceaux [[texte, instant]] centrés sur x */
function calculC2(c,T,x,y,taille,morceaux,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const esp=taille*.28, ws=morceaux.map(([s])=>c.measureText(s).width), tot=ws.reduce((a,b)=>a+b,0)+esp*(ws.length-1); let xx=x-tot/2;
  morceaux.forEach(([s,t,co],i)=>{ if(T>=t) ecrire(c,s,xx+ws[i]/2,y,taille*zoom(T,t,.4),co||coul); xx+=ws[i]+esp; }); }

FILMS['regle']=function(outils){
  const DUR={'00-accroche':8.635,'01-question':13.74,'01b-reponse':10.225,'02-commentaire':8.12,'03-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m, R='01b-reponse';
    K={ tEn:m('00-accroche','Énigme'), tn:[m('00-accroche','deux'),m('00-accroche','cinq'),m('00-accroche','onze'),m('00-accroche','vingt-trois')],
      tRegle:m('00-accroche','règle'), tDeuxE:m('00-accroche','deux',2),
      tQ:m('01-question','Quelle'), tR:m('01-question','règle'),
      r1:[m(R,'deux'),m(R,'fois'),m(R,'deux',2),m(R,'plus'),m(R,'un'),m(R,'cinq')],
      r2:[m(R,'cinq',2),m(R,'fois',2),m(R,'deux',3),m(R,'plus',2),m(R,'un',2),m(R,'onze')], rBravo:m(R,'Bravo'),
      cn:[m('02-commentaire','un'),m('02-commentaire','quatre'),m('02-commentaire','neuf'),m('02-commentaire','seize')], cQ:m('02-commentaire','Quel'), cRep:m('02-commentaire','Réponds') };
    return K; };

  const XS=[180,420,660,900], YC=290, N=['2','5','11','23'], REG=`×${NBSP}2${NBSP}+${NBSP}1`;
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.com){ /* le défi : 1, 4, 9, 16… quel nombre vient après ? */
      const xs=[128,328,528,728,928], y=380;
      ['1','4','9','16'].forEach((s,i)=>{ if(T>=k.cn[i]) carteN(c,s,xs[i],y,170,140,zoom(T,k.cn[i],.5)); });
      if(T>=k.cQ) carteN(c,'?',xs[4],y,170,140,zoom(T,k.cQ,.5),{trou:true,lueur:pulseS(T,k.cQ)});
      if(T>=k.cQ) ecrire(c,'Quel nombre vient après ?',528,170,54*zoom(T,k.cQ,.5),CRAIE.jaune);
      if(T>=S.com+.1) loupeC2(c,500,560,58,zoom(T,S.com+.1,.5));
      if(T>=k.cRep) for(const [x,y2] of [[120,580],[936,580],[120,170],[936,170]]) etincelle(c,x,y2,18+7*Math.sin(T*6+x));
      return; }
    if(T>=k.tEn) ecrire(c,'Énigme du jour',528,74,60*zoom(T,k.tEn,.5),CRAIE.jaune);
    /* les cartes : 2, 5, 11, 23 */
    k.tn.forEach((t,i)=>{ if(T>=t) carteN(c,N[i],XS[i],YC,180,120,zoom(T,t,.5),{lueur:pulseS(T,t,t+.8)}); });
    /* les sauts : « ? » (règle cachée), puis « × 2 + 1 » trouvé à la réponse */
    const tBon=[k.r1[5],k.r2[5],k.rBravo];
    for(let i=0;i<3;i++){
      if(T>=tBon[i]) arcS(c,XS[i],XS[i+1],YC-66,REG,entreE(T,tBon[i],tBon[i]+.4),CRAIE.ok,40);
      else if(T>=k.tRegle) arcS(c,XS[i],XS[i+1],YC-66,'?',entreE(T,k.tRegle+i*.2,k.tRegle+i*.2+.4),CRAIE.gris,40); }
    /* la loupe : elle passe sur les nombres, puis garde le secret (« ? ») */
    if(T<S.r){
      if(T>=k.tEn&&T<k.tRegle){ const u=douxE(entreE(T,k.tEn,k.tRegle)); loupeC2(c,140+780*u,YC+150,70,zoom(T,k.tEn,.5)); }
      else if(T>=k.tRegle){ const u=douxE(entreE(T,k.tRegle,k.tRegle+.8)); loupeC2(c,920-392*u,YC+160,70+6*u,1,u>.9?'?':'',T>=S.q?pulseS(T,k.tR,k.tR+1.2):0); }
      if(T>=k.tDeuxE&&T<S.q) ecrire(c,`une règle en 2 étapes`,528,612,50*zoom(T,k.tDeuxE,.5),CRAIE.blanc); }
    else { /* la réponse : 2 × 2 + 1 = 5, puis 5 × 2 + 1 = 11 */
      const G=CRAIE.ok, J=CRAIE.jaune;
      calculC2(c,T,528,450,72,[['2',k.r1[0]],['×',k.r1[1],J],['2',k.r1[2]],['+',k.r1[3],J],['1',k.r1[4]],['=',k.r1[5]],['5',k.r1[5],G]]);
      calculC2(c,T,528,570,72,[['5',k.r2[0]],['×',k.r2[1],J],['2',k.r2[2]],['+',k.r2[3],J],['1',k.r2[4]],['=',k.r2[5]],['11',k.r2[5],G]]);
      loupeC2(c,930,560,58,1);
      if(T>=k.rBravo) for(const [x,y] of [[120,450],[120,600],[940,70],[800,660]]) etincelle(c,x,y,18+7*Math.sin(T*6+x)); }
  }

  return filmSuiteS(outils,{ DUR, titre:"L'énigme du détective", ceinture:3, dessiner,
    choix:['ajouter 3','<span class="moyenC2">doubler, puis ajouter 1</span>','<span class="moyenC2" style="font-size:.86em">multiplier par 3</span>'], bonne:1,
    phrase:S=>{ const k=temps(S); return [phraseE(`2, 5, 11, 23${NBSP}: quelle${NBSP}règle${NBSP}?`,[k.tQ,k.tQ,k.tQ,k.tQ,k.tR])]; },
    reponse:S=>{ const k=temps(S); return [phraseE(`2 × 2 + 1 = 5`,[...k.r1.slice(0,5),k.r1[5],k.r1[5]]),phraseE(`5 × 2 + 1 = 11`,[...k.r2.slice(0,5),k.r2[5],k.r2[5]])]; },
    mini:S=>{ const k=temps(S); return [k.tn[3]+1,'2, 5, 11, 23…<br>la règle : + 3 ?',[['2  5  11  23','#ffd43b'],['?','#8ce99a']]]; } });
};
/* Les choix longs de la carte (« doubler, puis ajouter 1 ») tiennent sur une ligne */
(function(){ const css=document.createElement('style'); css.textContent='#carte .choix .moyenC2{font-size:.72em;white-space:nowrap;}'; document.head.append(css); })();
