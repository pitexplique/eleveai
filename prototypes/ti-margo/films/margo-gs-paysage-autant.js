/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 07 : « La table de la cantine » (notion « Comparer des quantités »,
   micro gs_quantite_autant : un pour un, sans compter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-autant-paysage.json.
   Fatou, cuisinière. Une assiette devant chaque enfant : il n'en reste pas, il n'en manque pas : autant.
   Les verres : une place sans verre (moins de verres). Les cuillères : il en reste une dans la main (plus de cuillères).
   Q1 : cinq enfants, six yaourts en vrac → B (un yaourt reste sur le plateau).
   Q2 : huit enfants serrés, sept chaises écartées (la rangée de chaises est plus longue) → A (un enfant reste debout).
   Aucun nombre dit : aucun chiffre. Ceinture jaune. Compte à rebours 10 s.
   Grands dessins : pendant une question et sa réponse, la caméra s'approche (tableau visible de x = -103 à 1159) ; la carte
   occupe x > 745 et y < 505.
   ============================================================ */

FILMS['autant']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.565,'01-un-pour-un':15.41,'02-pas-autant':13.96,'03-question':21.245,'03b-reponse':13.44,
    '04-question':19.355,'04b-reponse':15.885,'05-appris':11.095,'06-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-un-pour-un':1.2,'02-pas-autant':1.4,
    '03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,upu,pas,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['06-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCantine0=m0('cantine'), tFatou0=m0('Fatou'), tCuisiniere0=m0('cuisinière'), tEnfants0=m0('enfants');
  const m1=(w,k=1)=>mot('01-un-pour-un',w,k), tPose1=m1('pose'), tElle1=m1('elle'), tTous1=m1('Tous'), tReste1=m1('reste'), tAutant1=m1('autant');
  const m2=(w,k=1)=>mot('02-pas-autant',w,k), tVerres2=m2('verres'), tOh2=m2('Oh'), tMoins2=m2('moins'), tCuilleres2=m2('cuillères'), tReste2=m2('reste'), tPlus2=m2('plus');
  const mq1=(w,k=1)=>mot('03-question',w,k), tYaourtsQ1=mq1('yaourts'), tYQ1=mq1('Y'), tAutantQ1=mq1('autant'), tRelieQ1=mq1('relie');
  const mr1=(w,k=1)=>mot('03b-reponse',w,k), tB1=mr1('B'), tDonne1=mr1('donne'), tElleR1=mr1('elle'), tReste1R=mr1('reste'), tPlus1R=mr1('plus');
  const mq2=(w,k=1)=>mot('04-question',w,k), tArriventQ2=mq2('arrivent'), tYQ2=mq2('Y'), tAutantQ2=mq2('autant'), tRelieQ2=mq2('relie');
  const mr2=(w,k=1)=>mot('04b-reponse',w,k), tA2=mr2('A'), tAssoit2=mr2('sassoit'), tUn2=mr2('Un'), tPlus2R=mr2('plus'), tRangee2=mr2('rangée'), tCompte2=mr2('compte');
  const mA=(w,k=1)=>mot('05-appris',w,k), tObjetA=mA('objet'), tResteA=mA('reste'), tManqueA=mA('manque'), tAutantA=mA('autant',2);
  const finTitre=tCantine0-.1;

  /* ---------- dessins locaux (suffixe AU) ---------- */
  const halo=(c,x,y,rx,ry,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); };
  function cantineAU(c,{sol=600,marmites=false}={}){ c.fillStyle='#e3fafc'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#c5f6fa'; for(let x=-210;x<1200;x+=70) for(let y=0;y<sol;y+=70) c.fillRect(x+3,y+3,64,64);
    if(marmites){ for(const x of [752,912,1072]){ c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-66,276,132,124,14); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-74,262,148,20,8); c.fill(); c.stroke();
        c.fillStyle='rgba(255,255,255,.8)'; for(const [dx,dy,r] of [[-24,-40,20],[14,-66,27],[-8,-104,22]]){ c.beginPath(); c.arc(x+dx,262+dy,r,0,7); c.fill(); } }
      c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(670,400,600,400,10); c.fill(); c.stroke(); c.fillStyle='#343a40'; for(const x of [752,912,1072]){ c.beginPath(); c.arc(x,452,17,0,7); c.fill(); } c.strokeRect(700,500,420,160); }
    c.fillStyle='#ffe8cc'; c.fillRect(-200,sol,1456,600); c.fillStyle='#ffd8a8'; c.fillRect(-200,sol,1456,10); }
  /* eleveE et chaiseE plafonnent leur taille : on agrandit autour des pieds */
  const eleveG=(c,x,y,s,coul,o)=>{ if(s<=0) return; c.save(); c.translate(x,y); c.scale(s,s); eleveE(c,0,0,1,coul,o); c.restore(); };
  const chaiseG=(c,x,y,s,o)=>{ c.save(); c.translate(x,y); c.scale(s,s); chaiseE(c,0,0,1,o); c.restore(); };
  /* la table vue de face : le plateau à yH, de x0 à x1 */
  function tableAU(c,x0,x1,yH,{h=600,p=100}={}){ c.fillStyle='#f76707'; c.strokeStyle='#a14a00'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,yH+p-10,x1-x0,h,6); c.fill(); c.stroke();
    c.fillStyle='#ffc078'; c.beginPath(); c.roundRect(x0,yH,x1-x0,p,12); c.fill(); c.stroke(); }
  function assietteAU(c,x,y,s=1,{lueur=0}={}){ halo(c,x,y,52*s,22*s,lueur); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,40*s,13*s,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#4dabf7'; c.beginPath(); c.ellipse(x,y,28*s,8*s,0,0,7); c.stroke(); }
  function verreAU(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-22,30,32,lueur);
    c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.moveTo(-14,-44); c.lineTo(14,-44); c.lineTo(11,0); c.lineTo(-11,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function cuillereAU(c,x,y,s=1,{lueur=0,a=0}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); halo(c,0,-10,26,50,lueur);
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-3.5,-6,7,50,3.5); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-18,11,15,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function yaourtAU(c,x,yBas,s=1,{lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); halo(c,0,-22,32,34,lueur);
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-42); c.lineTo(18,-42); c.lineTo(14,0); c.lineTo(-14,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ff8787'; c.fillRect(-16,-30,32,12); c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-21,-48,42,8,3); c.fill(); c.stroke(); c.restore(); }
  function toqueAU(c,x,y,s=1){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(x-34*s,y-22*s,68*s,26*s,4); c.fill(); c.stroke();
    for(const [dx,r] of [[-22,22],[0,28],[22,22]]){ c.beginPath(); c.arc(x+dx*s,y-34*s,r*s,0,7); c.fill(); } }
  const lienAU=(c,a,b,u)=>{ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#e8590c'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(...a); c.lineTo(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u); c.stroke(); c.setLineDash([]); };
  const anneauAU=(c,x,y,r)=>{ c.strokeStyle='#e03131'; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.setLineDash([]); };
  /* une main ouverte (vue de face) qui tient un objet : la main de Ti Margo */
  function mainTientAU(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#f1c27d'; c.strokeStyle='#a0612b'; c.lineWidth=3;
    c.beginPath(); c.roundRect(-30,-10,60,56,16); c.fill(); c.stroke(); for(const dx of [-22,-8,6,20]){ c.beginPath(); c.roundRect(dx-6,-30,13,28,6); c.fill(); c.stroke(); }
    c.fillStyle='#ffd43b'; c.fillRect(-28,44,56,40); c.restore(); }

  /* ---------- les scènes ---------- */
  const KX=[58,290,522,754,986], yTab=450, SB=2.8, COULK=['#e64980','#4dabf7','#40c057','#fab005','#9775fa'];
  /* les assiettes arrivent une à une (de la gauche, où se tient Ti Margo) */
  const tAss=k=>tPose1-.2+k*((tElle1+.6)-(tPose1-.2))/4;
  const ASS=k=>[KX[k],yTab+52];
  function tableEnfants(c,T,{n=5}={}){ KX.slice(0,n).forEach((x,k)=>eleveG(c,x,yTab+38*SB,SB,COULK[k],{k})); tableAU(c,-130,1186,yTab,{p:236}); } /* grand plateau : l'assiette, le verre dessous, la cuillère à côté */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : un enfant et son assiette reliés ; une cuillère en trop ; une place vide */
      cantineAU(c);
      /* un seul grand dessin à la fois */
      const YA0=430, B=(x,k)=>eleveG(c,x,YA0+114,3,COULK[k%5],{k});
      if(T>=tManqueA-.2){ [120,528,936].forEach((x,k)=>B(x,k+2)); tableAU(c,-100,1156,YA0); [120,528].forEach(x=>verreAU(c,x,YA0+98,2.3)); anneauAU(c,936,YA0+54,66); }
      else if(T>=tResteA-.2){ [110,450].forEach((x,k)=>B(x,k+1)); tableAU(c,-100,660,YA0); [110,450].forEach(x=>cuillereAU(c,x,YA0+42,1.7)); mainTientAU(c,900,400,2.4); cuillereAU(c,900,346,3.2,{lueur:1}); }
      else { B(528,0); tableAU(c,308,748,YA0); if(T>=tObjetA) assietteAU(c,528,YA0+56,2.2); lienAU(c,[528,YA0-60],[528,YA0+24],entreE(T,tObjetA,tObjetA+.7)); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=upu){ /* 01-02 : une assiette devant chaque enfant ; les verres (il en manque un) ; les cuillères (il en reste une) */
      cantineAU(c); tableEnfants(c,T);
      const enP=T>=pas;
      KX.forEach((x,k)=>{ const u=douxE(entreE(T,tAss(k),tAss(k)+.8)); if(u<=0) return;
        const [px,py]=[-220+(x+240)*u,yTab-40+90*u-Math.sin(Math.PI*u)*80]; assietteAU(c,px,py,1.75,{lueur:!enP&&T>=tAutant1?1:0});
        if(!enP&&u>=1&&T<tTous1+1.5) lienAU(c,[x,yTab-70],[x+20,yTab+24],entreE(T,tAss(k)+.8,tAss(k)+1.3)); });
      if(enP){ /* les verres : quatre seulement ; la cinquième place s'allume */
        KX.forEach((x,k)=>{ if(k<4&&T>=tVerres2-.3+k*.2) verreAU(c,x+20,yTab+222,2.75,{lueur:T>=tMoins2&&T<tCuilleres2?.7:0}); });
        if(T>=tOh2&&T<tCuilleres2+.3) anneauAU(c,KX[4]+20,yTab+162,66);
        /* les cuillères : une à chacun, il en reste une dans la main */
        KX.forEach((x,k)=>{ if(T>=tCuilleres2-.2+k*.18) cuillereAU(c,x-84,yTab+116,2.2); });
        if(T>=tCuilleres2-.2){ mainTientAU(c,870,146,1.2); cuillereAU(c,870,118,2.2,{lueur:T>=tReste2?1:0}); if(T>=tPlus2) anneauAU(c,870,112,92); } }
      tab.maj(); return; }
    /* l'accroche : la cantine, Fatou et ses marmites, la grande table */
    cantineAU(c,{marmites:true});
    if(T>=tFatou0){ personneGS(c,520,704,1.55,{haut:'#f8f9fa',tablier:true,cheveux:'#212529',peau:'#8d5524',bras:T>=tCuisiniere0&&T<tCuisiniere0+1.6?.6:0}); toqueAU(c,520,172,1.7); }
    if(T>=tEnfants0) [-30,115,260].forEach((x,k)=>eleveG(c,x,470+84,2.2*zoom(T,tEnfants0+k*.15,.4),COULK[k],{k})); tableAU(c,-130,345,470);
    tab.maj();
  }
  /* Q1 (x < 470) : cinq enfants à table ; six yaourts en vrac sur un plateau, en bas */
  const KQ=[-10,148,306,464,622], yT1=250, YA=[[190,572],[352,562],[514,574],[262,694],[424,688],[586,694]];
  function question1(c,T){ const enR=T>=r1; cantineAU(c,{sol:370}); /* la table est posée sur le sol */
    KQ.forEach((x,k)=>eleveG(c,x,yT1+38*2,2,COULK[k],{k})); tableAU(c,-96,708,yT1,{h:60,p:92});
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(96,520,584,188,24); c.fill(); c.stroke();
    YA.forEach(([x,y],i)=>{ let px=x, py=y;
      if(enR&&i<5){ const t0=tDonne1+i*((tElleR1+.5)-tDonne1)/4, u=douxE(entreE(T,t0,t0+.8)); px=x+(KQ[i]-x)*u; py=y+(yT1+82-y)*u; }
      yaourtAU(c,px,py,2.15,{lueur:enR&&i===5&&T>=tReste1R?1:(enR&&T>=tPlus1R&&i===5?1:0)}); });
    if(enR&&T>=tReste1R) anneauAU(c,YA[5][0],YA[5][1]-52,72); }
  /* Q2 (x < 470) : huit enfants serrés en file ; sept chaises écartées le long du mur (la rangée est plus longue) */
  const KF=[0,1,2,3,4,5,6,7].map(k=>[90+k%4*142,k<4?430:214]), CH=[0,1,2,3,4,5,6].map(k=>[-20+k*173,690]);
  function question2(c,T){ const enR=T>=r2; cantineAU(c,{sol:150}); /* le sol monte : les deux rangées d'enfants sont debout dessus */
    CH.forEach(([x,y])=>chaiseG(c,x,y+4,1.58,{coul:'#4dabf7'}));
    const debout=enR&&T>=tUn2;
    if(enR&&T>=tRangee2&&T<tCompte2+1){ c.strokeStyle='#e03131'; c.fillStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,706); c.lineTo(1062,706); c.stroke();
      for(const [x,d] of [[-78,1],[1078,-1]]){ c.beginPath(); c.moveTo(x,706); c.lineTo(x+d*24,694); c.lineTo(x+d*24,718); c.closePath(); c.fill(); } }
    [...KF].reverse().forEach(([x,y],j)=>{ const k=7-j; let px=x, py=y;
      if(enR&&k<7){ const t0=tAssoit2-.3+k*.32, u=douxE(entreE(T,t0+.3,t0+.95)), v=douxE(entreE(T,t0,t0+.45)); px=x+(CH[k][0]-x)*u; py=y+(CH[k][1]+4-y)*v; /* on descend, puis on avance : jamais sous la carte */ }
      eleveG(c,px,py,1.5,COULK[k%5],{k,lueur:debout&&k===7?1:0}); });
    if(debout) anneauAU(c,KF[7][0],KF[7][1]-94,108); }

  /* les choix en dessins */
  const svgEnf=`<svg width="64" height="100" viewBox="0 0 64 100" style="vertical-align:middle"><rect x="20" y="66" width="10" height="32" fill="#1c7ed6"/><rect x="34" y="66" width="10" height="32" fill="#1c7ed6"/><path d="M12 68 L16 30 H48 L52 68 Z" fill="#e64980" stroke="#343a40" stroke-width="2.5"/><circle cx="32" cy="18" r="15" fill="#c68642"/><path d="M17 16 A15 15 0 0 1 47 16 Z" fill="#212529"/><circle cx="26" cy="19" r="2.2" fill="#212529"/><circle cx="38" cy="19" r="2.2" fill="#212529"/></svg>`;
  const svgYao=`<svg width="64" height="90" viewBox="0 0 64 90" style="vertical-align:middle"><path d="M12 18 H52 L46 86 H18 Z" fill="#fff" stroke="#868e96" stroke-width="3"/><rect x="14" y="36" width="36" height="16" fill="#ff8787"/><rect x="6" y="8" width="52" height="12" rx="4" fill="#e9ecef" stroke="#868e96" stroke-width="3"/></svg>`;
  const svgCha=`<svg width="70" height="100" viewBox="0 0 70 100" style="vertical-align:middle"><path d="M18 96 V52 M52 96 V52 M18 52 V6" stroke="#495057" stroke-width="5" stroke-linecap="round"/><rect x="10" y="46" width="52" height="11" rx="4" fill="#4dabf7" stroke="#343a40" stroke-width="2.5"/><rect x="10" y="6" width="18" height="32" rx="4" fill="#4dabf7" stroke="#343a40" stroke-width="2.5"/></svg>`;
  const svgTape=`<svg width="120" height="88" viewBox="0 0 120 88" style="vertical-align:middle"><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M60 4 V16"/><path d="M34 10 L42 20"/><path d="M86 10 L78 20"/></g>`+
    `<g transform="translate(56 50) rotate(-18)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g>`+
    `<g transform="translate(64 50) rotate(18) scale(-1 1)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g></svg>`;
  const tqa=(w,k=1)=>mot('03-question',w,k)-q1, tqb=(w,k=1)=>mot('04-question',w,k)-q2;
  const questions=[
    { qc:'03-question',rc:'03b-reponse',finR:fin('03b-reponse')+.8,cpt:fin('03-question')+.1,rebours:10,bonne:1,tBon:tB1-r1,
      phrase:[phraseP('🧒 🥛 ?',[tYQ1,tAutantQ1])],pause:[phraseP('☝️ 🧒 ➜ 🥛',[tRelieQ1])],
      choix:[[svgEnf,tqa('A',2),tqa('lenfant')],[svgYao,tqa('B'),tqa('yaourt',2)],[svgTape,tqa('C'),tqa('tapent')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseP('🥛 ❗',[tReste1R,tReste1R])],suite:[] },
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:0,tBon:tA2-r2,
      phrase:[phraseP('🧒 🪑 ?',[tYQ2,tAutantQ2])],pause:[phraseP('☝️ 🧒 ➜ 🪑',[tRelieQ2])],
      choix:[[svgEnf,tqb('A',2),tqb('lenfant')],[svgCha,tqb('B'),tqb('chaise',2)],[svgTape,tqb('C'),tqb('tapent')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseP('🧒 🧍',[tUn2,tUn2])],suite:[] }
  ];

  miniPaysageE(outils,upu+9,`Autant${NBSP}?<div style="font-size:150px;margin-top:10px">🧒🍽️</div>`);
  return { clips,FIN,titre:'La table de la cantine',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',
    cuts:[finTitre,upu,pas,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } /* cadrage rapproché */
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
