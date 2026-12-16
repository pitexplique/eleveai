/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 06 : « Les croissants de la boulangère » (notion « Comparer des quantités »,
   micro gs_quantite_plus_moins : comparer SANS compter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-plus-paysage.json.
   Nora, boulangère, très tôt le matin. Deux plateaux : un petit peu de croissants (2), beaucoup (9) : mes yeux suffisent.
   Le piège : cinq gros pains bien écartés (le plateau a l'air plein), dix petites chouquettes serrées ; une chouquette devant
   chaque pain : il en reste plein. Q1 : quelle corbeille a le plus de baguettes ? rouge 8, bleue 2, verte 4 → A.
   Q2 : quel sachet a le moins de chouquettes ? vert 6, jaune (le plus grand) 2, rose (petit) 7 → B.
   Aucun nombre n'est dit sur les quantités : aucun chiffre à l'écran. Ceinture blanche. Compte à rebours 10 s.
   Pendant une question, la carte est à droite : on dessine à GAUCHE (x < 470).
   ============================================================ */

FILMS['plus']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':13.375,'01-voir':14.06,'02-moins':8.46,'03-piege':19.015,'04-question':21.425,'04b-reponse':13.15,
    '05-question':18.39,'05b-reponse':13.585,'06-appris':10.865,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-voir':1.2,'02-moins':1.2,'03-piege':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,voi,moi,pie,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBoulangerie0=m0('boulangerie'), tNora0=m0('Nora'), tBoulangere0=m0('boulangère'), tCroissants0=m0('croissants'), tPlus0=m0('plus');
  const m1=(w,k=1)=>mot('01-voir',w,k), tPlateaux1=m1('plateaux'), tIci1=m1('Ici'), tLa1=m1('la'), tPlus1=m1('plus');
  const m2=(w,k=1)=>mot('02-moins',w,k), tMoins2=m2('moins'), tPlusB2=m2('Plus'), tMoinsB2=m2('moins',2), tYeux2=m2('yeux');
  const m3=(w,k=1)=>mot('03-piege',w,k), tIci3=m3('Ici'), tPlein3=m3('plein'), tLa3=m3('la'), tPose3=m3('pose'), tReste3=m3('reste'), tPlus3=m3('plus');
  const mq1=(w,k=1)=>mot('04-question',w,k), tCorbeillesQ1=mq1('corbeilles'), tDansQ1=mq1('Dans'), tBaguettesQ1=mq1('baguettes',2), tMontreQ1=mq1('Montre-la');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tBleue1=mr1('bleue'), tVerte1=mr1('verte'), tRouge1=mr1('rouge',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tSachetsQ2=mq2('sachets'), tDansQ2=mq2('Dans'), tMoinsQ2=mq2('moins'), tMontreQ2=mq2('Montre-le');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tGrand2=mr2('grand'), tPeu2=mr2('peu'), tAutres2=mr2('autres'), tChouq2=mr2('chouquettes',2);
  const mA=(w,k=1)=>mot('06-appris',w,k), tBeaucoupA=mA('beaucoup'), tObjetsA=mA('objets'), tPlaceA=mA('place');
  const finTitre=tBoulangerie0-.1;

  /* ---------- dessins locaux (suffixe PL) ---------- */
  const halo=(c,x,y,rx,ry,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); };
  function boulangeriePL(c,T,{four=true,fenetre=true}={}){ c.fillStyle='#fff3bf'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#f4d58d'; for(let y=0;y<560;y+=60) for(let x=(y/60)%2?-60:0;x<1100;x+=120) c.fillRect(x+4,y+4,112,52);
    if(fenetre){ c.fillStyle='#1b3b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.roundRect(60,60,260,200,10); c.fill(); c.stroke();
      c.fillStyle='#fff3bf'; c.beginPath(); c.arc(250,110,26,0,7); c.fill(); c.fillStyle='#1b3b5a'; c.beginPath(); c.arc(262,104,22,0,7); c.fill();
      c.fillStyle='#ffec99'; for(const [x,y] of [[110,100],[160,180],[290,210],[200,90]]){ c.beginPath(); c.arc(x,y,3,0,7); c.fill(); }
      c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(190,60); c.lineTo(190,260); c.stroke(); }
    if(four){ c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(640,120,330,340,[160,160,10,10]); c.fill();
      c.fillStyle='#7c2d12'; c.beginPath(); c.roundRect(700,250,210,150,[100,100,6,6]); c.fill();
      const l=.6+.25*Math.sin(T*3); c.fillStyle=`rgba(255,146,43,${l})`; c.beginPath(); c.roundRect(720,280,170,120,[80,80,4,4]); c.fill(); }
    c.fillStyle='#b5651d'; c.fillRect(-200,560,1456,600); c.fillStyle='#8b4513'; c.fillRect(-200,560,1456,14); }
  function plateauPL(c,x0,x1,y,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x0-22,y-150,x1-x0+44,190,30); c.fill(); }
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y-14,x1-x0,30,10); c.fill(); c.stroke();
    c.fillStyle='#dee2e6'; c.fillRect(x0+10,y-10,x1-x0-20,8); }
  function painChocoPL(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e8a33d'; c.strokeStyle='#9c5a12'; c.lineWidth=3;
    c.beginPath(); c.roundRect(-46,-26,92,52,14); c.fill(); c.stroke();
    c.fillStyle='#5c2d0a'; c.fillRect(-32,-27,10,6); c.fillRect(22,-27,10,6);
    c.strokeStyle='rgba(156,90,18,.6)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-40,-6); c.lineTo(40,-6); c.moveTo(-40,8); c.lineTo(40,8); c.stroke(); c.restore(); }
  function chouquettePL(c,x,y,r=15,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
    const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#ffe8a1'); g.addColorStop(1,'#d9822b');
    c.fillStyle=g; c.strokeStyle='#9c5a12'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const [dx,dy] of [[-.4,-.4],[.2,-.5],[.45,-.1],[-.1,-.15],[-.5,.1]]){ c.beginPath(); c.arc(x+dx*r,y+dy*r,r*.12,0,7); c.fill(); } }
  /* un tas de croissants posé sur une ligne y : rangées de 4, 3, 2 */
  function tasCroissantsPL(c,x,y,n,L=100,{lueur=0}={}){ const R=n>=7?[4,3,2]:n>=4?[3,2,1]:[n]; let k=0;
    R.forEach((m,rang)=>{ for(let i=0;i<m&&k<n;i++,k++) croissantE(c,x+(i-(m-1)/2)*L*.92,y-L*.22-rang*L*.38,L,{lueur}); }); }
  function corbeillePL(c,x,yBas,w,coul,n,{lueur=0,s=1}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const h=w*.34;
    halo(c,0,-h-40,w*.7,h+70,lueur);
    for(let i=0;i<n;i++){ const dx=(i-(n-1)/2)*Math.min(30,(w*.8)/Math.max(1,n)), a=(i-(n-1)/2)*.05;
      c.save(); c.translate(dx,-h*.4); c.rotate(a); c.fillStyle='#e8a33d'; c.strokeStyle='#9c5a12'; c.lineWidth=3; c.beginPath(); c.roundRect(-11,-150,22,150,11); c.fill(); c.stroke();
      c.strokeStyle='rgba(156,90,18,.7)'; c.lineWidth=2; for(const yy of [-125,-95,-65]){ c.beginPath(); c.moveTo(-8,yy+8); c.lineTo(8,yy-4); c.stroke(); } c.restore(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.4,0); c.lineTo(-w*.4,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-w/2+k*w/4,-h); c.lineTo(-w*.4+k*w*.2,0); c.stroke(); }
    c.restore(); }
  /* un sachet transparent : (x, yBas), largeur w, hauteur h ; coul = son bord et sa bande ; n chouquettes au fond ; a = penché */
  function sachetPL(c,x,yBas,w,h,coul,n,{lueur=0,a=0,lueurC=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a);
    halo(c,0,-h/2,w*.75,h*.62,lueur);
    c.fillStyle='rgba(255,255,255,.55)'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,10); c.fill(); c.stroke();
    const r=15, parRang=Math.max(1,Math.floor((w-14)/(2*r+3)));
    for(let k=0;k<n;k++){ const rang=Math.floor(k/parRang), i=k%parRang, m=Math.min(parRang,n-rang*parRang);
      chouquettePL(c,(i-(m-1)/2)*(2*r+3),-r-6-rang*(2*r-2),r,{lueur:lueurC}); }
    c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2-4,-h-6,w+8,26,8); c.fill();
    c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-w/2+8,-h+30,8,h-50); c.restore(); }

  /* ---------- les scènes ---------- */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois dessins sans texte */
      boulangeriePL(c,T,{four:false,fenetre:false});
      if(T>=tBeaucoupA){ plateauPL(c,50,330,300); tasCroissantsPL(c,190,286,9,70); plateauPL(c,50,330,520); croissantE(c,190,490,70); }
      if(T>=tObjetsA){ plateauPL(c,400,700,420); [470,550,630].forEach(x=>{ painChocoPL(c,x,370,.7); chouquettePL(c,x,412,13); }); chouquettePL(c,680,380,13,{lueur:1}); chouquettePL(c,672,350,13,{lueur:1}); }
      if(T>=tPlaceA) sachetPL(c,880,560,200,330,'#fab005',2,{lueur:.6,lueurC:1});
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pie){ /* 03 : le piège : gros pains écartés, petites chouquettes serrées ; une chouquette devant chaque pain */
      boulangeriePL(c,T,{four:false});
      const PA=[0,1,2,3,4].map(k=>[100+k*85,430]), CH=[[600,440],[632,440],[664,440],[696,440],[616,412],[648,412],[680,412],[632,384],[664,384],[648,356]];
      plateauPL(c,40,500,470,{lueur:T>=tIci3&&T<tPlein3+1?.6:0}); plateauPL(c,560,1020,470,{lueur:T>=tLa3&&T<tPose3?.6:0});
      PA.forEach(([x,y])=>painChocoPL(c,x,y));
      CH.forEach(([x,y],i)=>{ let px=x, py=y;
        if(i<5){ const u=douxE(entreE(T,tPose3+i*.35,tPose3+i*.35+.7)); px=x+(PA[i][0]-x)*u; py=y+(PA[i][1]+40-y)*u - Math.sin(Math.PI*u)*90; }
        chouquettePL(c,px,py,15,{lueur:i>=5&&T>=tReste3?1:(T>=tPlus3?.7:0)}); });
      tab.maj(); return; }
    if(T>=voi){ /* 01-02 : deux plateaux : un petit peu, beaucoup ; plus, moins, sans compter */
      boulangeriePL(c,T,{four:false});
      const lP=T>=tIci1&&T<tLa1+.3?.7:(T>=tMoins2&&T<tPlusB2)||(T>=tMoinsB2&&T<tYeux2)?1:0;
      const lG=(T>=tLa1&&T<moi)||(T>=tPlusB2&&T<tMoinsB2)?(T>=tPlus1&&T<moi?1:.7):0;
      plateauPL(c,50,470,470,{lueur:lP}); plateauPL(c,560,1010,470,{lueur:lG});
      if(T>=tIci1-.3) [[200,456],[320,456]].forEach(([x,y])=>croissantE(c,x,y,100,{z:zoom(T,tIci1-.3,.4)}));
      if(T>=tLa1-.3) tasCroissantsPL(c,785,478,9,100);
      tab.maj(); return; }
    /* l'accroche : la boulangerie, la nuit dehors ; Nora sort une plaque de croissants du four */
    boulangeriePL(c,T);
    if(T>=tNora0){ personneGS(c,560,660,1.05,{haut:'#f8f9fa',tablier:true,cheveux:'#212529',peau:'#c68a5a',bras:.5}); }
    if(T>=tCroissants0){ const u=douxE(entreE(T,tCroissants0-.3,tCroissants0+1)); const x=800-200*u, y=380+20*u;
      c.fillStyle='#868e96'; c.fillRect(x-120,y,240,14); [-80,0,80].forEach(dx=>croissantE(c,x+dx,y-10,80)); }
    tab.maj();
  }
  /* Q1 (x < 470) : trois corbeilles l'une sous l'autre : rouge (beaucoup), bleue (très peu), verte (un peu) */
  const COR=[[230,240,'#e03131',8],[230,465,'#1c7ed6',2],[230,690,'#2f9e44',4]];
  function question1(c,T){ const enR=T>=r1; boulangeriePL(c,T,{four:false,fenetre:false});
    COR.forEach(([x,y,k,n],i)=>{ const l=!enR?0:i===0?(T>=tA1&&T<tBleue1?1:(T>=tRouge1?1:0)):i===1?(T>=tBleue1&&T<tVerte1?.8:0):(T>=tVerte1&&T<tRouge1?.8:0);
      const s=enR&&i===0&&T>=tA1?1+.1*douxE(entreE(T,tA1,tA1+.6)):1;
      corbeillePL(c,x,y,250,k,n,{lueur:l,s}); }); }
  /* Q2 (x < 470) : trois sachets : vert (moyen), jaune (le plus grand, presque vide), rose (petit, plein) */
  const SAC=[[90,650,130,220,'#2f9e44',6],[255,650,170,310,'#fab005',2],[400,650,104,160,'#e64980',7]];
  function question2(c,T){ const enR=T>=r2; boulangeriePL(c,T,{four:false,fenetre:false});
    SAC.forEach(([x,y,w,h,k,n],i)=>{ const jaune=i===1;
      const a=enR&&jaune?-.3*douxE(entreE(T,tPeu2-.2,tPeu2+.6))*(1-entreE(T,tAutres2,tAutres2+.8)):0;
      const l=!enR?0:jaune?(T>=tB2?1:0):(T>=tAutres2&&T<tAutres2+1.6?.6:0);
      sachetPL(c,x,y,w,h,k,n,{lueur:l,a,lueurC:enR&&((jaune&&T>=tPeu2&&T<tAutres2)||T>=tChouq2)?1:0}); }); }

  /* les choix en dessins : corbeilles et sachets de couleur */
  const svgCor=k=>`<svg width="110" height="90" viewBox="0 0 110 90" style="vertical-align:middle"><g fill="#e8a33d" stroke="#9c5a12" stroke-width="2.5"><rect x="34" y="6" width="12" height="60" rx="6" transform="rotate(-8 40 60)"/><rect x="50" y="2" width="12" height="62" rx="6"/><rect x="66" y="6" width="12" height="60" rx="6" transform="rotate(8 72 60)"/></g><path d="M8 46 H102 L90 86 H20 Z" fill="${k}" stroke="#343a40" stroke-width="4"/></svg>`;
  const svgSac=k=>`<svg width="76" height="96" viewBox="0 0 76 96" style="vertical-align:middle"><rect x="8" y="14" width="60" height="78" rx="8" fill="rgba(255,255,255,.7)" stroke="${k}" stroke-width="5"/><rect x="4" y="6" width="68" height="16" rx="6" fill="${k}"/><circle cx="28" cy="78" r="10" fill="#e8a33d" stroke="#9c5a12" stroke-width="2"/><circle cx="48" cy="78" r="10" fill="#e8a33d" stroke="#9c5a12" stroke-width="2"/></svg>`;
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:0,tBon:tA1-r1,
      phrase:[phraseP('🥖 ?',[tDansQ1,tBaguettesQ1])],pause:[phraseP('👀 👉',[tMontreQ1])],
      choix:[[svgCor('#e03131'),tqa('A'),tqa('rouge')],[svgCor('#1c7ed6'),tqa('B'),tqa('bleue')],[svgCor('#2f9e44'),tqa('C'),tqa('verte')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseP('🥖🥖🥖',[tA1+.5,tA1+.5])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:10,bonne:1,tBon:tB2-r2,
      phrase:[phraseP('🛍️ ?',[tDansQ2,tMoinsQ2])],pause:[phraseP('👉',[tMontreQ2])],
      choix:[[svgSac('#2f9e44'),tqb('A'),tqb('vert')],[svgSac('#fab005'),tqb('B'),tqb('jaune')],[svgSac('#e64980'),tqb('C'),tqb('rose')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseP('🛍️ 👀',[tPeu2,tPeu2])],suite:[] }
  ];

  miniPaysageE(outils,voi+8,`Où y en a-t-il<br>le plus${NBSP}?<div style="font-size:150px;margin-top:10px">🥐🥐🥐</div>`);
  return { clips,FIN,titre:'Les croissants de la boulangère',ceinture:0,finTitre,groupes:[],finClip:'07-abonne',
    cuts:[finTitre,voi,moi,pie,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
