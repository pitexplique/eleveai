/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 06 : « Les croissants de la boulangère » (notion « Comparer des quantités »,
   micro gs_quantite_plus_moins : comparer SANS compter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-plus-paysage.json.
   Nora, boulangère, très tôt le matin. Deux plateaux : un petit peu de croissants (2), beaucoup (9) : mes yeux suffisent.
   Le piège : cinq gros pains bien écartés (le plateau a l'air plein), dix petites chouquettes serrées ; une chouquette devant
   chaque pain : il en reste plein. Q1 : quelle corbeille a le plus de baguettes ? rouge 8, bleue 2, verte 4 → A.
   Q2 : quel sachet a le moins de chouquettes ? vert 6, jaune (le plus grand) 2, rose (petit) 7 → B.
   Aucun nombre n'est dit sur les quantités : aucun chiffre à l'écran. Ceinture blanche. Compte à rebours 10 s.
   GRANDS DESSINS (16/12 au soir) : plateaux vus d'en haut, caméra rapprochée pendant les questions (visible : x de -95 à 730).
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
  function boulangeriePL(c,T,{four=true,fenetre=true}={}){ c.fillStyle='#e3effa'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#d2e4f4'; for(let y=0;y<560;y+=60) for(let x=(y/60)%2?-180:-120;x<1100;x+=120) c.fillRect(x+4,y+4,112,52);
    if(fenetre){ c.fillStyle='#1b3b5a'; c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.roundRect(60,60,260,200,10); c.fill(); c.stroke();
      c.fillStyle='#fff3bf'; c.beginPath(); c.arc(250,110,26,0,7); c.fill(); c.fillStyle='#1b3b5a'; c.beginPath(); c.arc(262,104,22,0,7); c.fill();
      c.fillStyle='#ffec99'; for(const [x,y] of [[110,100],[160,180],[290,210],[200,90]]){ c.beginPath(); c.arc(x,y,3,0,7); c.fill(); }
      c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.moveTo(190,60); c.lineTo(190,260); c.stroke(); }
    if(four){ c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(640,120,330,340,[160,160,10,10]); c.fill();
      c.fillStyle='#7c2d12'; c.beginPath(); c.roundRect(700,250,210,150,[100,100,6,6]); c.fill();
      const l=.6+.25*Math.sin(T*3); c.fillStyle=`rgba(255,146,43,${l})`; c.beginPath(); c.roundRect(720,280,170,120,[80,80,4,4]); c.fill(); }
    c.fillStyle='#b5651d'; c.fillRect(-200,560,1456,600); c.fillStyle='#8b4513'; c.fillRect(-200,560,1456,14); }
  /* la table vue d'en haut, et un plateau de four vu d'en haut */
  function tablePL(c){ c.fillStyle='#f3dcc0'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ead0ae'; for(let y=-20;y<760;y+=120) c.fillRect(-200,y,1456,5); }
  function plateauPL(c,x,y,w,h,{lueur=0}={}){ if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${Math.min(1,lueur)})`; c.lineWidth=26; c.beginPath(); c.roundRect(x,y,w,h,34); c.stroke(); }
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,30); c.fill(); c.stroke();
    c.fillStyle='#f1f3f5'; c.beginPath(); c.roundRect(x+14,y+14,w-28,h-28,20); c.fill(); }
  function painChocoPL(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#e8a33d'; c.strokeStyle='#9c5a12'; c.lineWidth=3;
    c.beginPath(); c.roundRect(-46,-26,92,52,14); c.fill(); c.stroke();
    c.fillStyle='#5c2d0a'; c.fillRect(-32,-27,10,6); c.fillRect(22,-27,10,6);
    c.strokeStyle='rgba(156,90,18,.6)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-40,-6); c.lineTo(40,-6); c.moveTo(-40,8); c.lineTo(40,8); c.stroke(); c.restore(); }
  function chouquettePL(c,x,y,r=15,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
    const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#ffe8a1'); g.addColorStop(1,'#d9822b');
    c.fillStyle=g; c.strokeStyle='#9c5a12'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; for(const [dx,dy] of [[-.4,-.4],[.2,-.5],[.45,-.1],[-.1,-.15],[-.5,.1]]){ c.beginPath(); c.arc(x+dx*r,y+dy*r,r*.12,0,7); c.fill(); } }
  /* une lueur en cadre arrondi, dessinée AVANT tous les objets */
  const cadrePL=(c,x,y,w,h,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,l)})`; c.beginPath(); c.roundRect(x,y,w,h,30); c.fill(); };
  function corbeillePL(c,x,yBas,w,coul,n,{s=1}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const h=190;
    for(let i=0;i<n;i++){ const k=i-(n-1)/2; c.save(); c.translate(k*29.5,-h*.5); c.rotate(k*.003); c.fillStyle='#e8a33d'; c.strokeStyle='#9c5a12'; c.lineWidth=3; c.beginPath(); c.roundRect(-11,-410,22,410,11); c.fill(); c.stroke();
      c.strokeStyle='rgba(156,90,18,.75)'; c.lineWidth=3; for(let yy=-380;yy<-110;yy+=45){ c.beginPath(); c.moveTo(-7,yy+9); c.lineTo(7,yy-5); c.stroke(); } c.restore(); }
    c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.42,0); c.lineTo(-w*.42,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=4; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(-w/2+k*w/5,-h+4); c.lineTo(-w*.42+k*w*.168,-4); c.stroke(); }
    for(const v of [.35,.68]){ const d=w*.08*v; c.beginPath(); c.moveTo(-w/2+d+4,-h+h*v); c.lineTo(w/2-d-4,-h+h*v); c.stroke(); }
    c.restore(); }
  /* un sachet transparent : (x, yBas), largeur w, hauteur h ; coul = son bord et sa bande ; n chouquettes au fond ; a = penché */
  function sachetPL(c,x,yBas,w,h,coul,n,{a=0,lueurC=0,r=27}={}){ c.save(); c.translate(x,yBas); c.rotate(a);
    c.fillStyle='rgba(255,255,255,.8)'; c.strokeStyle=coul; c.lineWidth=8; c.beginPath(); c.roundRect(-w/2,-h,w,h,14); c.fill(); c.stroke();
    const parRang=Math.min(3,n), pas=2*r+8;
    for(let k=0;k<n;k++){ const rang=Math.floor(k/parRang), i=k%parRang, m=Math.min(parRang,n-rang*parRang);
      chouquettePL(c,(i-(m-1)/2)*pas,-r-9-rang*pas,r,{lueur:lueurC}); }
    c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2-5,-h-8,w+10,34,10); c.fill();
    c.restore(); }
  /* un croissant dodu ; deux croissants ici, neuf là */
  const grosPL=(c,x,y,L,z)=>{ if(z<=0) return; c.save(); c.translate(x,y); c.scale(1,1.4); croissantE(c,0,0,L,{z:Math.min(1.06,z)}); c.restore(); };
  function deuxPlateauxPL(c,T,{g=0,d=0,ici=-9,la=-9}={}){ tablePL(c); plateauPL(c,-88,50,592,620,{lueur:g}); plateauPL(c,552,50,592,620,{lueur:d});
    if(T>=ici) [-1,1].forEach(k=>grosPL(c,208+k*94,366,136,zoom(T,ici,.4)));
    if(T>=la) for(let k=0;k<9;k++) grosPL(c,848+(k%3-1)*188,172+Math.floor(k/3)*194,136,zoom(T,la+k*.04,.4)); }

  /* ---------- les scènes ---------- */
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois dessins sans texte */
      if(T<tObjetsA-.6) deuxPlateauxPL(c,T,{d:T>=tBeaucoupA&&T<tBeaucoupA+3?1:0});
      else { boulangeriePL(c,T,{four:false,fenetre:false}); const l=T<tPlaceA-.3?1:0;
        if(!l) cadrePL(c,6,42,456,650,1);
        sachetPL(c,234,670,400,590,'#fab005',2,{r:54,lueurC:l}); sachetPL(c,800,670,390,410,'#e64980',7,{r:54,lueurC:l}); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pie){ /* 03 : le piège : gros pains écartés, petites chouquettes serrées ; une chouquette devant chaque pain */
      tablePL(c); plateauPL(c,-88,20,1232,330,{lueur:T>=tIci3&&T<tLa3-.3?1:0}); plateauPL(c,-88,372,1232,330,{lueur:T>=tLa3&&T<tPose3?1:0});
      const PA=[0,1,2,3,4].map(k=>[46+k*241,126]), CH=[0,1,2,3,4,5,6,7,8,9].map(k=>[314+(k%5)*107,k<5?486:592]);
      if(T>=tIci3-.3) PA.forEach(([x,y],k)=>painChocoPL(c,x,y,2.2*Math.min(1.06,zoom(T,tIci3-.3+k*.1,.4))));
      if(T>=tLa3-.3) CH.forEach(([x,y],i)=>{ let px=x, py=y;
        if(i<5){ const u=douxE(entreE(T,tPose3+i*.35,tPose3+i*.35+.7)); px=x+(PA[i][0]-x)*u; py=y+(PA[i][1]+142-y)*u; }
        chouquettePL(c,px,py,46,{lueur:i>=5&&T>=tReste3?1:(T>=tPlus3?.7:0)}); });
      tab.maj(); return; }
    if(T>=voi){ /* 01-02 : deux plateaux : un petit peu, beaucoup ; plus, moins, sans compter */
      const lP=T>=tIci1&&T<tLa1-.3?1:(T>=tMoins2&&T<tPlusB2)||(T>=tMoinsB2&&T<tYeux2)?1:0;
      const lG=(T>=tLa1&&T<moi)||(T>=tPlusB2&&T<tMoinsB2)?1:0;
      deuxPlateauxPL(c,T,{g:lP,d:lG,ici:tIci1-.3,la:tLa1-.3});
      tab.maj(); return; }
    /* l'accroche : la boulangerie, la nuit dehors ; Nora sort une plaque de croissants du four */
    boulangeriePL(c,T);
    if(T>=tNora0){ personneGS(c,430,715,1.35,{haut:'#f8f9fa',tablier:true,cheveux:'#212529',peau:'#c68a5a',bras:.5}); }
    if(T>=tCroissants0){ const u=douxE(entreE(T,tCroissants0-.3,tCroissants0+1)); const x=805-30*u, y=380+90*u;
      c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-215,y,430,20,8); c.fill(); [-136,0,136].forEach(dx=>croissantE(c,x+dx,y-28,118)); }
    tab.maj();
  }
  /* Q1 : trois corbeilles pareilles, côte à côte : rouge (beaucoup), bleue (très peu), verte (un peu) */
  const COR=[[42,'#e03131',8],[309,'#1c7ed6',2],[576,'#2f9e44',4]];
  function question1(c,T){ const enR=T>=r1; boulangeriePL(c,T,{four:false,fenetre:false});
    const L=COR.map((_,i)=>!enR?0:i===0?((T>=tA1&&T<tBleue1)||T>=tRouge1?1:0):i===1?(T>=tBleue1&&T<tVerte1?1:0):(T>=tVerte1&&T<tRouge1?1:0));
    COR.forEach(([x],i)=>cadrePL(c,x-130,145,260,545,L[i]));
    COR.forEach(([x,k,n])=>corbeillePL(c,x,670,236,k,n)); }
  /* Q2 : trois sachets : vert (moyen), jaune (le plus grand, presque vide), rose (petit, plein) */
  const SAC=[[27,214,330,'#2f9e44',6],[315,286,530,'#fab005',2],[595,200,235,'#e64980',7]];
  function question2(c,T){ const enR=T>=r2; boulangeriePL(c,T,{four:false,fenetre:false});
    SAC.forEach(([x,w,h],i)=>{ const l=!enR?0:i===1?(T>=tB2?1:0):(T>=tAutres2&&T<tAutres2+1.6?.8:0); cadrePL(c,x-w/2-15,660-h-22,w+30,h+42,l); });
    SAC.forEach(([x,w,h,k,n],i)=>{ const jaune=i===1;
      const a=enR&&jaune&&T>=tPeu2-.2&&T<tPeu2+1.4?-.035*Math.sin((T-tPeu2+.2)*Math.PI*2.5):0;
      sachetPL(c,x,660,w,h,k,n,{a,lueurC:enR&&((jaune&&T>=tPeu2&&T<tAutres2)||T>=tChouq2)?1:0}); }); }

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

      /* pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ */
      if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; }
      else scene.cacherOmbre=false;

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
