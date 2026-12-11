/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 06 : « Les balises de la baliseuse »
   (micro ce2_entier_droite), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-droite-paysage.json.
   Maëlle, baliseuse de sentiers, peint des marques jaunes sur les arbres ; sur sa carte, le sentier est une droite graduée.
   De 2 000 à 3 000 en 10 pas : un pas vaut 100 ; je compte les traits : 2 100, 2 200, 2 300 (la balise).
   Q1 : un refuge au 7e trait : A 2 700, B 7 000, C 2 007 → A. Q2 : de 4 000 à 5 000 en 5 pas, un pas vaut : A 500, B 100, C 200 → C.
   Seules les graduations dites sont écrites. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na06P).
   ============================================================ */

/* MAËLLE, la baliseuse : gilet orange, sac à dos, pinceau et pot de peinture jaune ; ≈ 440 px à s = 1 */
function maelleNa06P(c,x,yBas,s=1,{T=0,peint=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-50,-26,48,26,8); c.roundRect(2,-26,48,26,8); c.fill();
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(30,-370,50,140,14); c.fill();
  c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(-58,-380,116,200,28); c.fill(); c.fillStyle='#ffe066'; c.fillRect(-58,-300,116,14);
  const d=peint*14*Math.sin(T*6);
  c.strokeStyle='#ff922b'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-54,-362); c.lineTo(-100,-300+d); c.stroke(); c.beginPath(); c.moveTo(54,-362); c.lineTo(70,-280); c.stroke(); c.lineCap='butt';
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(52,-280,40,46,6); c.fill(); c.fillStyle='#fcc419'; c.fillRect(54,-280,36,10);
  c.save(); c.translate(-100,-300+d); c.rotate(-1.3); c.fillStyle='#8a5a2b'; c.fillRect(-4,-50,8,50); c.fillStyle='#fcc419'; c.fillRect(-7,-66,14,18); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-100,-300+d,13,0,7); c.arc(70,-276,13,0,7); c.fill();
  c.fillRect(-14,-410,28,34); c.beginPath(); c.arc(0,-446,42,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(0,-456,44,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(40,-430,12,40,.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-448,5,0,7); c.arc(14,-448,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-428,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La forêt : troncs, sentier, la marque jaune sur un tronc (u 0 → 1) */
function foretNa06P(c,u=0){ c.fillStyle='#d3f9d8'; c.fillRect(-120,0,1300,720); c.fillStyle='#b2f2bb'; c.fillRect(-120,520,1300,200);
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(380,720); c.quadraticCurveTo(520,600,620,520); c.lineTo(700,520); c.quadraticCurveTo(640,620,640,720); c.closePath(); c.fill();
  for(const [x,w] of [[-40,70],[180,90],[560,60],[1080,80]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,0,w,560); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,-20,150,0,7); c.fill(); }
  if(u>0){ c.fillStyle='#fcc419'; c.fillRect(180-30,300,60*Math.min(1,u),26); } }
/* Un petit refuge ou une balise au-dessus d'un trait : (x, yLigne) */
function refugeNa06P(c,x,y,s=1){ c.save(); c.translate(x,y-34); c.scale(s,s); c.fillStyle='#a0703c'; c.fillRect(-26,-34,52,34); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-34,-34); c.lineTo(0,-62); c.lineTo(34,-34); c.closePath(); c.fill(); c.fillStyle='#5c3d1e'; c.fillRect(-8,-22,16,22); c.restore(); }
function baliseNa06P(c,x,y,u=1){ c.save(); c.translate(x,y-30); c.scale(u,u); c.fillStyle='#8a5a2b'; c.fillRect(-6,-70,12,70); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(-28,-100,56,36,6); c.fill(); c.stroke(); c.restore(); }

FILMS['droite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.64,'01-pas':6.94,'02-compter':8.495,'03-astuce':6.27,'04-question':16.76,'04b-reponse':7.305,
    '05-question':16.18,'05b-reponse':12.13,'06-appris':8.285,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pas':1.2,'02-compter':1.2,'03-astuce':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,co,as,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaelle0=m0('Maëlle'), tBalis0=m0('baliseuse'), tMarques0=m0('marques'), tCarte0=m0('carte'), tDroite0=m0('droite');
  const m1=(w,n=1)=>mot('01-pas',w,n), tDeux1=m1('deux'), tTrois1=m1('trois'), tDix1=m1('dix'), tDix1b=m1('Dix',2), tMille1=m1('mille',3), tCent1=m1('cent',2);
  const m2=(w,n=1)=>mot('02-compter',w,n), tTraits2=m2('traits'), tD1=m2('deux'), tD2=m2('deux',2), tD3=m2('deux',4), tBalise2=m2('balise'), tD4=m2('deux',5);
  const m3=(w,n=1)=>mot('03-astuce',w,n), tAbord3=m3("d'abord"), tEnsuite3=m3('Ensuite');
  const mq1=(w,n=1)=>mot('04-question',w,n), tDroiteQ=mq1('droite'), tRefugeQ=mq1('refuge'), tTraitQ=mq1('trait');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCent1r=mr1('cent'), tSept1=mr1('Sept'), tApres1=mr1('après'), tDeux1r=mr1('deux',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tCarteQ2=mq2('carte'), tQuatreQ2=mq2('quatre'), tCinqQ2=mq2('cinq',2), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tEssaie=mr2("J'essaie"), tQ1=mr2('quatre'), tQ2=mr2('quatre',2), tQ4=mr2('quatre',4), tQ5=mr2('quatre',5), tCinq2=mr2('cinq'), tPile=mr2('pile');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPasA=mA('pas'), tTraitsA=mA('traits'), tTraitA=mA('trait'), tPlusA=mA('plus',2);
  const finTitre=tMaelle0-.08;
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const lab=(c,T,t,txt,x,y,tt=40,coul=CRAIE.jaune)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul); };

  /* La droite des questions : à gauche de la carte (−60 → 500), puis sur toute la largeur quand la carte s'en va ;
     les nombres des bouts sont SOUS les bouts, calés vers l'intérieur, pour laisser toute la place à la droite */
  const large06=(T,tF)=>{ const u=Math.max(0,Math.min(1,(T-tF)/.5)); return [-60+u*100,490+u*490]; };
  const bouts06=(c,xs,n,y,a,b,t)=>{ ecrire(c,a,xs(0)-30,y+22+t*.75,t,CRAIE.blanc,'left'); ecrire(c,b,xs(n)+30,y+22+t*.75,t,CRAIE.blanc,'right'); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,'left'); };
      L(tPasA,"1. d'abord, je trouve le pas",90,150,CRAIE.jaune,54);
      L(tTraitsA,'2. puis je compte les traits',90,290,CRAIE.jaune,54);
      L(tTraitA,'un trait de plus',150,450,CRAIE.blanc,54); L(tPlusA,'= un pas de plus',190,560,CRAIE.ok,54);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : de 4 000 à 5 000 en 5 pas ; réponse : j'essaie 200 */
      ardoise(c); const rep=T>=r2;
      if(T>=tCarteQ2) etiquetteME(c,'une autre carte',215,80,56,{z:zoom(T,tCarteQ2,.45),coul:BLEU});
      const ec={}; if(T>=tQuatreQ2) ec[0]=N('4 000'); if(T>=tCinqQ2) ec[5]=N('5 000');
      const [g2,d2]=large06(T,fin('05b-reponse')+.8), xs=droiteNA(c,T,g2,d2,370,5,{ecrits:{0:' ',5:' '},taille:62,lueurs:rep&&T>=tCinq2?{5:1}:{},pasLueur:rep?(i=>T>=[tQ1,tQ2,tQ4,tQ5,tCinq2][i]?.8:0):(i=>T>=mq2('pas')?.5:0)});
      bouts06(c,xs,5,370,ec[0]||'',ec[5]||'',64);
      if(!rep&&T>=tCombienQ2) etiquetteME(c,`1 pas = ?`,215,570,62,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      if(rep){ if(T>=tEssaie) etiquetteME(c,`1 pas = 200${NBSP}?`,215,592,58,{z:zoom(T,tEssaie,.45),coul:'#e67700'});
        [[tQ1,'4 200',1],[tQ2,'4 400',2],[tQ4,'4 600',3],[tQ5,'4 800',4]].forEach(([t,s,i])=>lab(c,T,t,N(s),xs(i),i%2?292:212,56));
        if(T>=tPile) etiquetteME(c,`pile${NBSP}!`,232,474,50,{z:zoom(T,tPile,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : un refuge au 7e trait ; réponse : 7 pas de 100 après 2 000 */
      ardoise(c); const rep=T>=r1;
      const [g1,d1]=large06(T,fin('04b-reponse')+.8), xs=droiteNA(c,T,g1,d1,380,10,{ecrits:{0:' ',10:' '},taille:62,lueurs:{7:T>=tRefugeQ?1:0},pasLueur:rep?(i=>i<7&&T>=tSept1+(tApres1+.6-tSept1)*i/7?.8:0):null});
      bouts06(c,xs,10,380,N('2 000'),N('3 000'),64);
      if(T>=tRefugeQ) refugeNa06P(c,xs(7),rep?380:300,1.5);
      if(!rep&&T>=tTraitQ){ for(let i=1;i<=7;i++) if(T>=tTraitQ+i*.08) ecrire(c,String(i),xs(i),322,62,'#dee2e6'); }
      if(!rep&&T>=tDroiteQ) etiquetteME(c,'la même droite',215,100,56,{z:zoom(T,tDroiteQ,.45),coul:BLEU});
      if(rep){ if(T>=tCent1r) etiquetteME(c,'1 pas = 100',215,100,60,{z:zoom(T,tCent1r,.45),coul:'#e67700'});
        if(T>=tSept1) ecrire(c,'7 pas',xs(3.5),290,64*zoom(T,tSept1,.4),CRAIE.jaune);
        if(T>=tDeux1r) etiquetteME(c,N('2 700 m'),xs(7)-40,570,64,{z:zoom(T,tDeux1r,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    if(T>=as){ /* 03 : ma méthode */
      ardoise(c);
      if(T>=tAbord3) ecrire(c,'1. je trouve le pas',100,250,64*zoom(T,tAbord3,.4),CRAIE.jaune,'left');
      if(T>=tEnsuite3) ecrire(c,'2. je compte les traits',100,420,64*zoom(T,tEnsuite3,.4),CRAIE.ok,'left');
      tab.maj(); return; }

    if(T>=pa){ /* 01-02 : de 2 000 à 3 000 en 10 pas ; un pas vaut 100 ; je compte les traits */
      ardoise(c); const ec={}; if(T>=tDeux1) ec[0]=N('2 000'); if(T>=tTrois1) ec[10]=N('3 000');
      const enC=T>=co, k=enC?[tD1,tD2,tD3].filter(t=>T>=t).length:0;
      const xs=droiteNA(c,T,0,1040,380,10,{ecrits:ec,taille:64,lueurs:enC&&k?{[k]:1}:{},
        pasLueur:enC?(i=>i<k?.8:0):(i=>T>=tDix1+i*.12&&T<tCent1+2?.7:0)});
      if(!enC){ if(T>=tMille1) etiquetteME(c,'10 pas de 100 = '+N('1 000'),510,130,62,{z:zoom(T,tMille1,.45),coul:BLEU});
        if(T>=tCent1) etiquetteME(c,'1 pas = 100',510,590,66,{z:zoom(T,tCent1,.45),coul:'#e67700',lueur:1}); }
      else { [[tD1,'2 100',1],[tD2,'2 200',2],[tD3,'2 300',3]].forEach(([t,s,i])=>lab(c,T,t,N(s),xs(i),i===2?480:560,60));
        if(T>=tD1&&T<tBalise2){ const xi=xs(Math.max(1,k)); c.fillStyle=CRAIE.jaune; c.beginPath(); c.moveTo(xi,350); c.lineTo(xi-18,305); c.lineTo(xi+18,305); c.closePath(); c.fill(); }
        if(T>=tBalise2) baliseNa06P(c,xs(3),340,zoom(T,tBalise2,.4));
        if(T>=tD4) etiquetteME(c,N('2 300 m'),xs(3)+300,600,64,{z:zoom(T,tD4,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : la forêt ; Maëlle peint une marque jaune ; sa carte, une droite graduée */
    foretNa06P(c,entreE(T,tMarques0,tMarques0+1));
    maelleNa06P(c,330,690,1,{T,peint:T<tCarte0?1:0});
    if(T>=tMaelle0) etiquetteME(c,'Maëlle',760,180,56,{z:zoom(T,tMaelle0,.45),coul:BLEU});
    if(T>=tBalis0) etiquetteME(c,'baliseuse',760,270,50,{z:zoom(T,tBalis0,.45),coul:VERT});
    if(T>=tCarte0){ const z=zoom(T,tCarte0,.4); c.save(); c.fillStyle='#fff3bf'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(560,330,530,290,14); c.fill(); c.stroke(); c.restore();
      if(T>=tDroite0){ c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(590,480); c.lineTo(1060,480); c.stroke(); for(let i=0;i<=10;i++){ c.beginPath(); c.moveTo(605+i*44,462); c.lineTo(605+i*44,498); c.stroke(); }
        etiquetteME(c,'une droite graduée',825,565,48,{z:zoom(T,tDroite0,.45),coul:ROSE}); }
      etiquetteME(c,'sa carte',825,385,50,{z,coul:'#495057'}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('un'); const phrase1=[qa('un refuge est au'),qa('septième trait.'),qa(`À combien de mètres${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb(`Combien vaut un pas${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  /* deux morceaux sur UNE ligne de la carte (pas de nombre seul sur sa ligne) */
  const lie06=(a,b)=>[a[0],b[1],a[2]+' '+b[2],a[3].concat(b[3])];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[N('2 700'),tqa('A'),tqa('cents')],[N('7 000'),tqa('B'),tqa('mille',2)],[N('2 007'),tqa('C'),tqa('sept',3)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Un pas vaut cent.'),ra('Sept pas après'),lie06(phraseE(N('2 000')+NBSP+':',[mr1('deux')]),phraseE(N('2 700')+NBSP+'m.',[tDeux1r]))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['500',tqb('A'),tqb('cents')],['100',tqb('B'),tqb('cent')],['200',tqb('C'),tqb('cents',2)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb(`J'essaie deux cents${NBSP}:`),phraseE([N('4 200,'),N('4 400,'),N('4 600,'),N('4 800,'),N('5 000.')].join(' '),[tQ1,tQ2,tQ4,tQ5,tCinq2]),rb.saute(18)&&rb(`Cinq pas, pile${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter')-.2,'Placer un<br>nombre sur<br>une droite');
  return { clips,FIN,titre:'Les balises de la baliseuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,co,as,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tD4&&T<as)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
