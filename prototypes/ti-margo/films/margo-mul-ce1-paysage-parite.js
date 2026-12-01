/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 04 : « Les paires du judo » (micro ce1_nombre_parite), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-parite-paysage.json.
   Au judo, des équipes de deux : 14 enfants = 7 paires, personne seul → pair ; 15 = 7 paires et un tout seul → impair.
   Le chiffre des unités : 0, 2, 4, 6, 8 pair ; 1, 3, 5, 7, 9 impair.
   Questions : quel nombre est pair ? → B (34) ; quel nombre est impair ? → A (53). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

/* Un judoka (kimono blanc, ceinture de couleur) : comme eleveE ; (x, yBas) = entre les pieds ; hauteur ≈ 125 × s */
function judokaE_par(c,x,yBas,s,ceinture,{z=1,k=0,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(Math.min(1.15,z)*s,Math.min(1.15,z)*s);
  lueurE(c,0,-60,48,74,lueur);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#212529'][k%5];
  c.fillStyle=PEAU; c.fillRect(-14,-6,11,6); c.fillRect(3,-6,11,6);
  c.fillStyle='#f8f9fa'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-17,-6); c.lineTo(-15,-44); c.lineTo(15,-44); c.lineTo(17,-6); c.lineTo(3,-6); c.lineTo(0,-30); c.lineTo(-3,-6); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-25,-40); c.lineTo(-21,-86); c.lineTo(21,-86); c.lineTo(25,-40); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.35)'; c.beginPath(); c.moveTo(-12,-86); c.lineTo(6,-52); c.moveTo(12,-86); c.lineTo(0,-64); c.stroke();
  c.fillStyle=ceinture; c.fillRect(-25,-50,50,9); c.fillRect(-6,-44,5,14); c.fillRect(2,-44,5,12);
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-104,19,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(0,-110,19,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-7,-103,2.6,0,7); c.arc(7,-103,2.6,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.arc(0,-98,6,.2,Math.PI-.2); c.stroke(); c.restore(); }

/* Une carte-nombre de la question : la lettre à gauche, le nombre en grand ; une = l'instant où le chiffre des unités s'allume */
function carteNbE_par(c,x,y,lettre,n,{z=1,une=null,T=0,terne=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), w=360*k, h=132*k;
  c.globalAlpha=terne?.45:1;
  c.fillStyle='#fff9db'; c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,22); c.fill(); c.stroke();
  ecrire(c,lettre,x-w/2+52*k,y,62*k,'#868e96');
  const s=String(n); c.font=`800 ${96*k}px "Segoe UI"`; const L=c.measureText(s).width, x0=x+40*k-L/2;
  const wd=c.measureText(s.slice(0,-1)).width, wu=c.measureText(s.slice(-1)).width;
  if(une!=null&&T>=une){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.arc(x0+wd+wu/2,y,58*k*Math.min(1.1,zoom(T,une,.5)),0,7); c.fill(); }
  ecrire(c,s.slice(0,-1),x0+wd/2,y,96*k,'#212529'); ecrire(c,s.slice(-1),x0+wd+wu/2,y,96*k,une!=null&&T>=une?'#c92a2a':'#212529');
  c.globalAlpha=1; }

FILMS['parite']=function(outils){
  const DUR={'00-accroche':7.695,'01-pair':7.035,'02-impair':6.01,'03-unites':12.82,'04-question':10.975,'04b-reponse':5.195,
    '05-question':12.58,'05b-reponse':5.38,'06-appris':9.505,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-pair':1,'02-impair':1,'03-unites':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pr,im,un,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:66px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tProf=m0('prof'), tDeux0=m0('deux'), t14a=m0('quatorze');
  const m1=(w,n=1)=>mot('01-pair',w,n), tFais=m1('paires'), tSept1=m1('Sept'), tPers=m1('personne'), t14p=m1('Quatorze'), tPair1=m1('pair');
  const m2=(w,n=1)=>mot('02-impair',w,n), t15=m2('quinze'), tSept2=m2('sept'), tUn2=m2('un'), t15b=m2('Quinze'), tImp2=m2('impair');
  const m3=(w,n=1)=>mot('03-unites',w,n), tChiffre=m3('chiffre'), tUnites=m3('unités'),
    tP=[m3('Zéro'),m3('deux'),m3('quatre'),m3('six'),m3('huit')], tPairU=m3('pair'), tI=[m3('Un'),m3('trois'),m3('cinq'),m3('sept'),m3('neuf')], tImpU=m3('impair');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuel1=mq1('Quel'), tPairQ1=mq1('pair'), tA1=mq1('A'), t27=mq1('vingt-sept'), tB1=mq1('B'), t34=mq1('trente-quatre'), tC1=mq1('C'), t15q=mq1('quinze');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tRB=mr1('B'), t34r=mr1('Trente-quatre'), tFinit1=mr1('finit'), tPar1=mr1('par'), t4r=mr1('quatre'), tIl1=mr1('il'), tEst1=mr1('est'), tPairR=mr1('pair');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuel2=mq2('Quel'), tImpQ2=mq2('impair'), tA2=mq2('A'), t53=mq2('cinquante-trois'), tB2=mq2('B'), t110=mq2('cent'), tC2=mq2('C'), t68=mq2('soixante-huit');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tRA=mr2('A'), t53r=mr2('Cinquante-trois'), tFinit2=mr2('finit'), tPar2=mr2('par'), t3r=mr2('trois'), tIl2=mr2('il'), tEst2=mr2('est'), tImpR=mr2('impair');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAu-.08;

  /* le dojo : mur de bois clair, tatamis verts et jaunes */
  const YT=420;
  function dojo(c){ c.fillStyle='#e9d8a6'; c.fillRect(0,0,1056,YT);
    c.strokeStyle='rgba(122,74,42,.35)'; c.lineWidth=4; for(let x=0;x<1056;x+=132){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,YT); c.stroke(); }
    c.fillStyle='#7a4a2a'; c.fillRect(0,YT-14,1056,14);
    for(let i=0;i<8;i++) for(let j=0;j<3;j++){ c.fillStyle=(i+j)%2?'#69db7c':'#fcc419'; c.fillRect(i*132,YT+j*100,132,100); }
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; for(let i=0;i<=8;i++){ c.beginPath(); c.moveTo(i*132,YT); c.lineTo(i*132,720); c.stroke(); }
    for(let j=1;j<3;j++){ c.beginPath(); c.moveTo(0,YT+j*100); c.lineTo(1056,YT+j*100); c.stroke(); } }

  /* les enfants : 14 alignés (accroche), puis 7 paires ; le 15e arrive et reste seul */
  const CEI=['#fcc419','#f08c00','#2f9e44','#1c7ed6','#e03131','#ae3ec9','#fab005'];
  const YK=660, SK=1.25, PX=k=>88+k*132;
  const LIGNE=k=>[70+k*66,YK], PAIRE=k=>[PX(Math.floor(k/2))+(k%2?33:-33),YK], SEUL=[1000,YK];
  function enfants(c,T){ const u=douxE(entreE(T,pr+.3,pr+1.2));
    for(let k=0;k<14;k++){ const t=t14a+k*.05; if(T<t) continue; const [x0]=LIGNE(k), [x1]=PAIRE(k), x=x0+(x1-x0)*u;
      if(k%2===0&&T>=tFais&&T<un){ const p=Math.floor(k/2), lu=entreE(T,tFais+p*.08,tFais+p*.08+.3);
        c.strokeStyle=`rgba(255,212,59,${.95*lu})`; c.lineWidth=7; c.beginPath(); c.ellipse(PX(p),YK-80,64,104,0,0,7); c.stroke(); }
      judokaE_par(c,x,YK,SK,CEI[Math.floor(k/2)%7],{k,z:T>=pr?1:zoom(T,t,.35)}); }
    if(T>=t15&&T<un){ const v=douxE(entreE(T,t15,t15+.8)), x=1120+(SEUL[0]-1120)*v;
      judokaE_par(c,x,YK,SK,'#f8f9fa',{k:3,lueur:T>=tUn2&&T<tImp2+.6?.9:0});
      if(T>=tUn2) rondNombreE(c,'1',SEUL[0],YK-196,36,{z:zoom(T,tUn2,.5),coul:CRAIE.faux}); } }

  /* le prof : grand, ceinture noire, à droite pendant l'accroche */
  function prof(c,T){ if(T<tProf) return; judokaE_par(c,930,395,2.3,'#212529',{k:4,z:zoom(T,tProf,.4)}); }

  /* le chiffre des unités : 14 et 15 en haut ; les deux familles de chiffres */
  function unites(c,T){
    for(const [n,x] of [['14',300],['15',760]]){ c.font=`800 120px "Segoe UI"`; const wd=c.measureText(n[0]).width, wu=c.measureText(n[1]).width, L=wd+wu, x0=x-L/2;
      const lu=T>=tChiffre; if(lu){ c.fillStyle='rgba(255,212,59,.35)'; c.beginPath(); c.arc(x0+wd+wu/2,120,74*Math.min(1.1,zoom(T,tChiffre,.5)),0,7); c.fill(); }
      ecrire(c,n[0],x0+wd/2,120,120,CRAIE.blanc); ecrire(c,n[1],x0+wd+wu/2,120,120,lu?CRAIE.jaune:CRAIE.blanc); }
    if(T>=tUnites) ecrire(c,'unités',530,232,64*zoom(T,tUnites,.4),CRAIE.jaune);
    const lig=(ts,ch,y,mot,tm,coul,hi)=>{ bandeauE(c,528,y,1000,130,entreE(T,ts[0]-.2,ts[0]+.1));
      ts.forEach((t,i)=>{ if(T<t) return; const x=120+i*118;
        if(ch[i]===hi){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.arc(x,y,52,0,7); c.stroke(); }
        ecrire(c,ch[i],x,y,96*zoom(T,t,.4),CRAIE.blanc); });
      if(T>=tm) ecrire(c,mot,850,y,90*zoom(T,tm,.4),coul); };
    lig(tP,['0','2','4','6','8'],390,'pair',tPairU,CRAIE.ok,'4');
    lig(tI,['1','3','5','7','9'],580,'impair',tImpU,CRAIE.faux,'5'); }

  /* question 1 : les cartes 27, 34, 15 (à gauche) ; réponse : 34 jetons en 17 paires */
  function question1(c,T){ const rep=T>=r1;
    if(!rep){ if(T>=tPairQ1) bandeauE(c,250,70,420,100,entreE(T,tPairQ1-.2,tPairQ1+.1)); if(T>=tPairQ1) ecrire(c,'pair ?',250,70,76*zoom(T,tPairQ1,.4),CRAIE.ok);
      [[tA1,t27,'A',27,240],[tB1,t34,'B',34,420],[tC1,t15q,'C',15,600]].forEach(([tl,tn,l,n,y])=>{ if(T>=tl) carteNbE_par(c,240,y-20,l,T>=tn?n:'',{z:zoom(T,tl,.4)}); });
      return; }
    carteNbE_par(c,240,110,'B',34,{une:t4r,T});
    if(T>=tPairR){ bandeauE(c,240,232,300,90,1); ecrire(c,'pair',240,232,76*zoom(T,tPairR,.4),CRAIE.ok); }
    for(let p=0;p<17;p++){ const t=t34r+.15+p*.06; if(T<t) continue; const i=p%6, j=Math.floor(p/6), x=60+i*75, y=350+j*112, z=zoom(T,t,.35);
      c.strokeStyle='rgba(255,212,59,.85)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-33,y-52,66,104,30); c.stroke();
      for(const dy of [-25,25]){ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=3; c.beginPath(); c.arc(x,y+dy,20*Math.min(1.1,z),0,7); c.fill(); c.stroke(); } } }

  /* question 2 : les cartes 53, 110, 68 ; réponse : 53 = 5 barres et 3 cubes */
  function question2(c,T){ const rep=T>=r2;
    if(!rep){ if(T>=tImpQ2) bandeauE(c,250,70,420,100,entreE(T,tImpQ2-.2,tImpQ2+.1)); if(T>=tImpQ2) ecrire(c,'impair ?',250,70,76*zoom(T,tImpQ2,.4),CRAIE.faux);
      [[tA2,t53,'A',53,240],[tB2,t110,'B',110,420],[tC2,t68,'C',68,600]].forEach(([tl,tn,l,n,y])=>{ if(T>=tl) carteNbE_par(c,240,y-20,l,T>=tn?n:'',{z:zoom(T,tl,.4)}); });
      return; }
    carteNbE_par(c,240,110,'A',53,{une:t3r,T});
    if(T>=tImpR){ bandeauE(c,240,232,320,90,1); ecrire(c,'impair',240,232,76*zoom(T,tImpR,.4),CRAIE.faux); }
    if(T>=t53r) costumeE(c,30,640,34,5,3,{zb:i=>zoom(T,t53r+.15+i*.1,.4),zu:i=>zoom(T,t53r+.7+i*.1,.4),lu:i=>T>=t3r?.9:0,ligne:3}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      const L=(n,txt,t,y,coul)=>{ if(T<t) return; ecrire(c,n,80,y,70*zoom(T,t,.4),CRAIE.jaune); ecrire(c,txt,140,y,60,coul,'left'); };
      L('1.','pair : des paires, sans reste',mA('Pair'),220,CRAIE.blanc);
      L('2.','impair : un tout seul',mA('Impair'),380,CRAIE.blanc);
      L('3.','je regarde le chiffre des unités',mA('regarde')-.2,540,CRAIE.blanc);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=un){ unites(c,T); tab.maj(); return; }

    dojo(c); if(T<pr) prof(c,T); enfants(c,T);
    if(T<pr){
      if(T>=tDeux0){ bandeauE(c,330,80,520,110,entreE(T,tDeux0-.2,tDeux0+.1)); formuleM(c,T,330,80,['équipes','de','2'],[tDeux0,tDeux0,tDeux0],72,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      if(T>=t14a){ bandeauE(c,330,210,300,110,entreE(T,t14a-.2,t14a+.1)); ecrire(c,'14',330,210,96*zoom(T,t14a,.4),CRAIE.jaune); }
    } else if(T<im){
      bandeauE(c,528,80,560,110,1);
      if(T<t14p) ecrire(c,'14',528,80,96,CRAIE.jaune);
      else formuleM(c,T,528,80,['14',':','pair'],[t14p,t14p,tPair1],92,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
      if(T>=tSept1){ bandeauE(c,528,210,380,100,entreE(T,tSept1-.2,tSept1+.1)); ecrire(c,'7 paires',528,210,76*zoom(T,tSept1,.4),CRAIE.blanc); }
    } else {
      if(T>=t15){ bandeauE(c,528,80,640,110,entreE(T,t15-.2,t15+.1));
        if(T<t15b) ecrire(c,'15 enfants',528,80,84*zoom(T,t15,.4),CRAIE.jaune);
        else formuleM(c,T,528,80,['15',':','impair'],[t15b,t15b,tImp2],92,[CRAIE.jaune,CRAIE.blanc,CRAIE.faux]); }
      if(T>=tSept2){ bandeauE(c,528,210,380,100,entreE(T,tSept2-.2,tSept2+.1)); ecrire(c,'7 paires',528,210,76*zoom(T,tSept2,.4),CRAIE.blanc); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel nombre est pair ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quel nombre est impair ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tRB-r1,
      phrase:phrase1,pause:pause1,
      choix:[['27',tqa('A'),tqa('vingt-sept')],['34',tqa('B'),tqa('trente-quatre')],['15',tqa('C'),tqa('quinze')]],
      tete:[[r1+.1,'Réponse '],[tRB,'B !']],reponse:[phraseE('34 finit par 4 :',[t34r,tFinit1,tPar1,t4r,t4r]),phraseE('il est pair.',[tIl1,tEst1,tPairR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tRA-r2,
      phrase:phrase2,pause:pause2,
      choix:[['53',tqb('A'),tqb('cinquante-trois')],['110',tqb('B'),tqb('dix')],['68',tqb('C'),tqb('soixante-huit')]],
      tete:[[r2+.1,'Réponse '],[tRA,'A !']],reponse:[phraseE('53 finit par 3 :',[t53r,tFinit2,tPar2,t3r,t3r]),phraseE('il est impair.',[tIl2,tEst2,tImpR])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-impair')-.4,'Pair<br>ou<br>impair ?');
  return { clips,FIN,titre:'Les paires du judo',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pr,im,un,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) ((T>=tPair1&&T<im)||(T>=tImp2&&T<un))?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
