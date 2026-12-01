/* ============================================================
   Série Suites CE2 — PAYSAGE 01 : « Continuer une suite » (micro ce2_suite_continuer), 28/11/2026.
   Voix : manim/voix/ce2-suite-continuer-paysage.json (validée). Le tournesol et la toise : 30, 45, 60 cm (+15) → 75.
   La réserve de cahiers : 2 000, 1 800, 1 600 (−200).
   Questions : 1 250, 1 300, 1 350… → A (1 400) ; 5 000, 4 900, 4 800… → C (4 700). Ceinture jaune.
   ============================================================ */
FILMS['continuer']=function(outils){
  const DUR={'00-accroche':6.81,'01-avancer':13.385,'02-reculer':9.03,'03-question':18.725,'03b-reponse':8.685,
    '04-question':17.805,'04b-reponse':5.635,'05-appris':8.275,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tTour:m('00-accroche','tournesol'), tVite:m('00-accroche','vite'), tMes:m('00-accroche','mesure'),
      tc:[m('01-avancer','Trente'),m('01-avancer','quarante-cinq'),m('01-avancer','soixante')], tQuinze:m('01-avancer','quinze'), tGagne:m('01-avancer','quinze',2),
      tEns:m('01-avancer','Ensuite'), t75:m('01-avancer','soixante-quinze'),
      tRes:m('02-reculer','réserve'), tr:[m('02-reculer','deux'),m('02-reculer','mille',2),m('02-reculer','mille',3)], tEnl:m('02-reculer','enlève'),
      q1:[m('03-question','Mille'),m('03-question','mille',2),m('03-question','mille',3)], q1Ap:m('03-question','après'),
      r1Ec:m('03b-reponse',"L'écart"), r1:m('03b-reponse','mille',2),
      q2:[m('04-question','Cinq'),m('04-question','quatre'),m('04-question','quatre',2)], q2Ap:m('04-question','après'),
      r2En:m('04b-reponse','enlève'), r2Ce:m('04b-reponse','cent'), r2:m('04b-reponse','quatre'),
      aEc:m('05-appris',"l'écart"), aVer:m('05-appris','vérifie'), aTous:m('05-appris','tous'), aCont:m('05-appris','continue') };
    return K; };

  const XF=[270,490,710,930], SOL=560, E=5, CM=[30,45,60,75];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : l'écart, je vérifie partout, je continue */
      const xs=[200,420,640,860], y=420;
      ['30','45','60'].forEach((s,i)=>carteN(c,s,xs[i],y,170,110,zoom(T,S.ap+.2+i*.12,.5)));
      if(T<k.aCont) carteN(c,'?',xs[3],y,170,110,zoom(T,S.ap+.56,.5),{trou:true});
      else carteN(c,'75',xs[3],y,170,110,zoom(T,k.aCont,.5),{coul:VERT,lueur:pulseS(T,k.aCont)});
      for(let i=0;i<3;i++){ const t=i===0?k.aEc:k.aTous+(i-1)*.25, t2=i===2?k.aCont:t; if(T>=t2) arcS(c,xs[i],xs[i+1],y-63,'+15',entreE(T,t2,t2+.45),i===2?CRAIE.ok:CRAIE.jaune,50); }
      if(T>=k.aVer) for(let i=0;i<2;i++) if(T>=k.aTous+i*.25) ecrire(c,'✓',(xs[i]+xs[i+1])/2,y+110,62*zoom(T,k.aTous+i*.25,.5),CRAIE.ok);
      if(T>=k.aEc) ecrire(c,"l'écart : +15",528,620,58*zoom(T,k.aEc,.5),CRAIE.jaune);
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q){ /* les questions : 4 cartes, une pile de cahiers au-dessus de chacune (x < 520) */
      const xs=[-20,130,280,430], y=470;
      const N=q===1?['1'+NBSP+'250','1'+NBSP+'300','1'+NBSP+'350']:['5'+NBSP+'000','4'+NBSP+'900','4'+NBSP+'800'];
      const tq=q===1?k.q1:k.q2, tAp=q===1?k.q1Ap:k.q2Ap, tRep=q===1?k.r1:k.r2, rep=q===1?'1'+NBSP+'400':'4'+NBSP+'700';
      const piles=q===1?[5,6,7,8]:[8,7,6,5], tArc=q===1?k.r1Ec:k.r2En, pas=q===1?'+50':'−100';
      tq.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,130,90,zoom(T,t,.5)); pileS(c,xs[i],300,piles[i],110,zoom(T,t,.5),0,18); });
      if(T>=tAp&&T<tRep) carteN(c,'?',xs[3],y,130,90,zoom(T,tAp,.5),{trou:true});
      if(T>=tRep){ carteN(c,rep,xs[3],y,130,90,zoom(T,tRep,.5),{coul:VERT,lueur:pulseS(T,tRep)}); pileS(c,xs[3],300,piles[3],110,zoom(T,tRep,.5),pulseS(T,tRep),18); }
      for(let i=0;i<3;i++){ const t=tArc+i*.3; if(T>=t) arcS(c,xs[i],xs[i+1],417,pas,entreE(T,t,t+.4),i===2&&T>=tRep?CRAIE.ok:CRAIE.jaune,40); }
      return; }
    if(T>=S.c2){ /* la réserve de cahiers : 2 000, 1 800, 1 600 */
      const xs=[230,530,830];
      if(T>=k.tRes-.6){ ecrire(c,'RÉSERVE',528,110,54*zoom(T,k.tRes-.6,.5),CRAIE.gris); etagereS(c,90,970,520); }
      [10,9,8].forEach((n,i)=>{ const t0=k.tRes-.6+i*.15; if(T>=t0) pileS(c,xs[i],520,n,170,zoom(T,t0,.4),pulseS(T,k.tr[i],k.tr[i]+.9),24); });
      ['2'+NBSP+'000','1'+NBSP+'800','1'+NBSP+'600'].forEach((s,i)=>{ if(T>=k.tr[i]) carteN(c,s,xs[i],630,180,100,zoom(T,k.tr[i],.5)); });
      for(let i=0;i<2;i++){ const t=k.tEnl+i*.3; if(T>=t) flecheN(c,xs[i]+98,xs[i+1]-98,630,'−200',entreE(T,t,t+.4),CRAIE.jaune,38); }
      return; }
    /* l'accroche et la suite des semaines : 4 tournesols et la toise */
    toiseS(c,80,SOL,E,75,entreE(T,k.tMes-.2,k.tMes+.3));
    const h0=CM[0]*E*douxE(entreE(T,k.tTour,k.tVite+.4));
    XF.forEach((x,i)=>{ let h;
      if(i===0) h=h0; else if(i<3) h=T>=k.tc[i]?CM[i]*E:0; else h=T>=k.t75?E*(60+15*douxE(entreE(T,k.t75,k.t75+.7))):0;
      if(h<=0) return;
      const yT=SOL-h, l=i===3?pulseS(T,k.t75+.7):(T>=S.c1&&T<k.tc[0]+.9&&i===0?pulseS(T,k.tc[0]):0);
      if(T>=S.c1||i===0&&T>=k.tMes) pointilleS(c,104,x-58,yT);
      tournesolS(c,x,SOL,h,i===0?1:zoom(T,i<3?k.tc[i]:k.t75,.5),l,T); });
    if(T>=S.c1){ const W=124, H=86;
      for(let i=0;i<3;i++) if(T>=k.tc[i]) carteN(c,CM[i]+NBSP+'cm',XF[i],640,W,H,zoom(T,k.tc[i],.5));
      if(T>=k.tEns&&T<k.t75) carteN(c,'?',XF[3],640,W,H,zoom(T,k.tEns,.5),{trou:true});
      if(T>=k.t75) carteN(c,'75'+NBSP+'cm',XF[3],640,W,H,zoom(T,k.t75,.5),{coul:VERT,lueur:pulseS(T,k.t75)});
      const fl=[k.tQuinze,k.tGagne,k.t75];
      for(let i=0;i<3;i++){ const t=fl[i]; if(T>=t) flecheN(c,XF[i]+W/2+6,XF[i+1]-W/2-6,640,'+15',entreE(T,t,t+.4),i===2?CRAIE.ok:CRAIE.jaune,36); } }
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Continuer une suite', ceinture:1, dessiner,
    mini:'30, 45, 60…<br>puis 70 ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tc[2]+1,
    questions:[
      { choix:['1'+NBSP+'400','1'+NBSP+'360','1'+NBSP+'450'], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE(`1${NBSP}250, 1${NBSP}300, 1${NBSP}350… et après${NBSP}?`,[...k.q1,k.q1Ap-.12,k.q1Ap])]; },
        reponse:S=>{ const k=temps(S), m=S.m; const a=m('03b-reponse','Mille'), p=m('03b-reponse','plus'), c3=m('03b-reponse','cinquante',3);
          return [phraseE(`1${NBSP}350 + 50 = 1${NBSP}400`,[a,p,c3,k.r1,k.r1])]; } },
      { choix:['4'+NBSP+'890','5'+NBSP+'100','4'+NBSP+'700'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE(`5${NBSP}000, 4${NBSP}900, 4${NBSP}800… et après${NBSP}?`,[...k.q2,k.q2Ap-.12,k.q2Ap])]; },
        reponse:S=>{ const k=temps(S); return [phraseE(`4${NBSP}800 − 100 = 4${NBSP}700`,[k.r2En,k.r2En,k.r2Ce,k.r2Ce,k.r2])]; } } ] });
};
